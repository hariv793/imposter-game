$port = 8080
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $port)
$listener.Start()
Write-Host "TCP Web Server running on port $port... Access via http://172.24.252.98:8080/"

$rootDir = $PSScriptRoot

while ($true) {
    try {
        $client = $listener.AcceptTcpClient()
        $stream = $client.GetStream()
        $reader = [System.IO.StreamReader]::new($stream)
        $requestLine = $reader.ReadLine()
        
        if ($null -ne $requestLine) {
            $parts = $requestLine.Split(' ')
            $path = $parts[1].TrimStart('/')
            if ([string]::IsNullOrWhiteSpace($path)) {
                $path = "index.html"
            }
            
            $filePath = Join-Path $rootDir $path
            if (-not (Test-Path $filePath -PathType Leaf)) {
                $filePath = Join-Path $rootDir "index.html"
            }
            
            $contentType = "text/html"
            if ($filePath.EndsWith(".js")) { $contentType = "text/javascript" }
            elseif ($filePath.EndsWith(".css")) { $contentType = "text/css" }
            
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $header = "HTTP/1.1 200 OK`r`nContent-Type: $contentType`r`nContent-Length: $($bytes.Length)`r`nAccess-Control-Allow-Origin: *`r`nConnection: close`r`n`r`n"
            $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
            
            $stream.Write($headerBytes, 0, $headerBytes.Length)
            $stream.Write($bytes, 0, $bytes.Length)
        }
        $client.Close()
    } catch {
        # continue loop
    }
}
