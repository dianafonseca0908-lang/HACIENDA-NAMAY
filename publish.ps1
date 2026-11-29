param([string]$style, [string]$node, [string]$msg)
# Convierte la panoramica PNG a JPG de alta calidad y la sube a GitHub
Add-Type -AssemblyName System.Drawing
$repo = "C:\Users\Usuario\HACIENDA-NAMAY"
$png = Join-Path $repo "pano\$style\${node}_360.png"
$jpg = [IO.Path]::ChangeExtension($png, '.jpg')
$img = [Drawing.Image]::FromFile($png)
$enc = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$p = New-Object Drawing.Imaging.EncoderParameters 1
$p.Param[0] = New-Object Drawing.Imaging.EncoderParameter([Drawing.Imaging.Encoder]::Quality, [long]95)
$img.Save($jpg, $enc, $p); $img.Dispose()
Set-Location $repo
git add -A
git -c user.name="Diana Fonseca" -c user.email="dianafonseca0908-lang@users.noreply.github.com" commit -q -m "$msg`n`nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push 2>&1 | Select-Object -Last 1
