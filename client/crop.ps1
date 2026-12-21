Add-Type -AssemblyName System.Drawing
$imgPath = "c:\Users\SAGAR\OneDrive\Desktop\projects\aurea-cafe\client\src\assets\decoration__1_-removebg-preview.png"
$outPath = "c:\Users\SAGAR\OneDrive\Desktop\projects\aurea-cafe\client\src\assets\decoration-cropped.png"

$img = [System.Drawing.Bitmap]::FromFile($imgPath)
$minX = $img.Width
$minY = $img.Height
$maxX = 0
$maxY = 0

for ($y = 0; $y -lt $img.Height; $y++) {
    for ($x = 0; $x -lt $img.Width; $x++) {
        $c = $img.GetPixel($x, $y)
        if ($c.A -gt 10) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

$w = $maxX - $minX + 1
$h = $maxY - $minY + 1
Write-Host "Cropped dimensions: X=$minX, Y=$minY, W=$w, H=$h"

$rect = [System.Drawing.Rectangle]::FromLTRB($minX, $minY, $maxX + 1, $maxY + 1)
$cropped = $img.Clone($rect, $img.PixelFormat)
$img.Dispose()
$cropped.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$cropped.Dispose()
Write-Host "Successfully saved cropped image to $outPath"
