# SERVIDOR WEB LOCAL AUTONOMO EN POWERSHELL
# Estudio Juridico - Marco Zarate
# Levanta el sitio localmente y provee la API para guardar cambios.

# Dynamic Port Selection
$PortsToTry = @(8080, 8081, 8082, 8085, 3000, 5000)
$Listener = New-Object System.Net.HttpListener
$PortSelected = $null

foreach ($Port in $PortsToTry) {
    try {
        $Listener.Prefixes.Clear()
        $Listener.Prefixes.Add("http://localhost:$Port/")
        $Listener.Start()
        $PortSelected = $Port
        break # Exito, salir del loop
    }
    catch {
        # Puerto ocupado, intentar el siguiente
        continue
    }
}

if ($null -eq $PortSelected) {
    Write-Error "No se pudo levantar el servidor en ninguno de los puertos de prueba: $($PortsToTry -join ', ')."
    Exit
}

Write-Host "=================================================================" -ForegroundColor Yellow
Write-Host "  ESTUDIO JURIDICO MARCO ZARATE - SERVIDOR LOCAL ACTIVO" -ForegroundColor Yellow
Write-Host "=================================================================" -ForegroundColor Yellow
Write-Host "  Sitio Web:        http://localhost:$PortSelected/" -ForegroundColor Green
Write-Host "  Administracion:    http://localhost:$PortSelected/admin.html" -ForegroundColor Cyan
Write-Host "=================================================================" -ForegroundColor Yellow
Write-Host "  * Para apagar el servidor, cierre esta ventana o presione Ctrl+C *" -ForegroundColor DarkGray
Write-Host ""

$CurrentDir = Get-Location

# Loop principal para procesar peticiones
while ($Listener.IsListening) {
    try {
        $Context = $Listener.GetContext()
        $Request = $Context.Request
        $Response = $Context.Response

        $UrlPath = $Request.Url.LocalPath
        $Method = $Request.HttpMethod
        $Time = Get-Date -Format "HH:mm:ss"

        # Ruta fisica del archivo solicitado
        $FilePath = ""
        $ContentType = "text/html; charset=utf-8"

        # 1. API: ESTADO DEL SERVIDOR (/api/status)
        if ($UrlPath -eq "/api/status" -and $Method -eq "GET") {
            $Response.StatusCode = 200
            $Response.ContentType = "application/json"
            $ResponseBody = '{"status":"online"}'
            $Buffer = [System.Text.Encoding]::UTF8.GetBytes($ResponseBody)
            $Response.ContentLength64 = $Buffer.Length
            $Response.OutputStream.Write($Buffer, 0, $Buffer.Length)
            $Response.OutputStream.Close()
            Write-Host "[$Time] $Method $UrlPath - 200 OK (API Status Check)" -ForegroundColor DarkGray
            continue
        }

        # 2. API: GUARDAR CAMBIOS (/api/save)
        if ($UrlPath -eq "/api/save" -and $Method -eq "POST") {
            # Leer el cuerpo del POST (JSON actualizado)
            $Reader = New-Object System.IO.StreamReader($Request.InputStream, [System.Text.Encoding]::UTF8)
            $PostBody = $Reader.ReadToEnd()
            $Reader.Close()

            if ([string]::IsNullOrEmpty($PostBody)) {
                $Response.StatusCode = 400
                $Response.Close()
                Write-Host "[$Time] $Method $UrlPath - 400 Bad Request (Empty Body)" -ForegroundColor Red
                continue
            }

            # Guardar el contenido en el archivo js/data.js estructurado
            $DataFilePath = Join-Path $CurrentDir "js\data.js"
            $JavascriptContent = "// Estudio Juridico Premium - Marco Zarate (Base de Datos Local Dinamica)`r`nwindow.STUDIO_DATA = " + $PostBody + ";"

            try {
                [System.IO.File]::WriteAllText($DataFilePath, $JavascriptContent, [System.Text.Encoding]::UTF8)
                
                $Response.StatusCode = 200
                $Response.ContentType = "application/json"
                $ResponseBody = '{"success":true,"message":"Data saved successfully"}'
                $Buffer = [System.Text.Encoding]::UTF8.GetBytes($ResponseBody)
                $Response.ContentLength64 = $Buffer.Length
                $Response.OutputStream.Write($Buffer, 0, $Buffer.Length)
                $Response.OutputStream.Close()
                
                Write-Host "[$Time] $Method $UrlPath - 200 OK (Base de datos local js/data.js ACTUALIZADA con exito)" -ForegroundColor Green
            }
            catch {
                $Response.StatusCode = 500
                $Response.Close()
                Write-Host "[$Time] $Method $UrlPath - 500 Internal Server Error (Error al escribir en disco: $_)" -ForegroundColor Red
            }
            continue
        }

        # 3. RUTAS ESTATICAS GENERALES
        if ($UrlPath -eq "/" -or $UrlPath -eq "/index.html") {
            $FilePath = Join-Path $CurrentDir "index.html"
            $ContentType = "text/html; charset=utf-8"
        }
        elseif ($UrlPath -eq "/admin" -or $UrlPath -eq "/admin.html") {
            $FilePath = Join-Path $CurrentDir "admin.html"
            $ContentType = "text/html; charset=utf-8"
        }
        elseif ($UrlPath -eq "/css/style.css") {
            $FilePath = Join-Path $CurrentDir "css\style.css"
            $ContentType = "text/css; charset=utf-8"
        }
        elseif ($UrlPath -eq "/js/data.js") {
            $FilePath = Join-Path $CurrentDir "js\data.js"
            $ContentType = "application/javascript; charset=utf-8"
        }
        elseif ($UrlPath -eq "/js/app.js") {
            $FilePath = Join-Path $CurrentDir "js\app.js"
            $ContentType = "application/javascript; charset=utf-8"
        }
        elseif ($UrlPath -eq "/img/profile.jpg") {
            $FilePath = Join-Path $CurrentDir "img\profile.jpg"
            $ContentType = "image/jpeg"
        }
        else {
            # Intentar resolver archivo de forma generica dentro del directorio de trabajo
            $CleanPath = $UrlPath.Replace("/", "\").TrimStart("\")
            $FilePath = Join-Path $CurrentDir $CleanPath
            
            # Content Types genericos
            if ($FilePath.EndsWith(".html")) { $ContentType = "text/html; charset=utf-8" }
            elseif ($FilePath.EndsWith(".css")) { $ContentType = "text/css; charset=utf-8" }
            elseif ($FilePath.EndsWith(".js")) { $ContentType = "application/javascript; charset=utf-8" }
            elseif ($FilePath.EndsWith(".jpg") -or $FilePath.EndsWith(".jpeg")) { $ContentType = "image/jpeg" }
            elseif ($FilePath.EndsWith(".png")) { $ContentType = "image/png" }
            elseif ($FilePath.EndsWith(".svg")) { $ContentType = "image/svg+xml; charset=utf-8" }
        }

        # Verificar existencia fisica del archivo
        if ([System.IO.File]::Exists($FilePath)) {
            $Response.StatusCode = 200
            $Response.ContentType = $ContentType

            # Leer archivo de forma binaria segura para imagenes y texto
            $Bytes = [System.IO.File]::ReadAllBytes($FilePath)
            $Response.ContentLength64 = $Bytes.Length
            $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
            $Response.OutputStream.Close()

            Write-Host "[$Time] $Method $UrlPath - 200 OK" -ForegroundColor Gray
        }
        else {
            $Response.StatusCode = 404
            $Response.ContentType = "text/plain; charset=utf-8"
            $ResponseBody = "404 Not Found - El archivo solicitado no existe."
            $Buffer = [System.Text.Encoding]::UTF8.GetBytes($ResponseBody)
            $Response.ContentLength64 = $Buffer.Length
            $Response.OutputStream.Write($Buffer, 0, $Buffer.Length)
            $Response.OutputStream.Close()

            Write-Host "[$Time] $Method $UrlPath - 404 Not Found" -ForegroundColor Yellow
        }
    }
    catch {
        Write-Host "Error al procesar peticion: $_" -ForegroundColor Red
    }
}
