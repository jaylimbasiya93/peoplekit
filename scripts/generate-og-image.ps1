Add-Type -AssemblyName System.Drawing
$width = 1200
$height = 630
$bmp = New-Object System.Drawing.Bitmap($width, $height)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# Background gradient
$rect = New-Object System.Drawing.Rectangle(0, 0, $width, $height)
$brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect,
    [System.Drawing.Color]::FromArgb(238, 242, 255),
    [System.Drawing.Color]::FromArgb(240, 253, 250),
    45.0
)
$g.FillRectangle($brush, $rect)

# Decorative circles
$circleBrush1 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(100, 224, 231, 255))
$g.FillEllipse($circleBrush1, 80, -40, 360, 360)
$circleBrush2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(80, 204, 251, 241))
$g.FillEllipse($circleBrush2, 900, 320, 400, 400)

# Card container
$cardRect = New-Object System.Drawing.Rectangle(120, 100, 960, 430)
$cardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 255))
$cardPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(226, 232, 240), 3)

# Draw rounded card
$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$radius = 32
$d = $radius * 2
$x = $cardRect.X; $y = $cardRect.Y; $w = $cardRect.Width; $h = $cardRect.Height
$path.AddArc($x, $y, $d, $d, 180, 90)
$path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
$path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
$path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
$path.CloseFigure()
$g.FillPath($cardBrush, $path)
$g.DrawPath($cardPen, $path)

# Badge: FREE HR & PAYROLL CALCULATORS
$badgeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(238, 242, 255))
$badgePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(199, 210, 254), 1)
$g.FillRectangle($badgeBrush, 180, 150, 380, 42)
$g.DrawRectangle($badgePen, 180, 150, 380, 42)

$badgeFont = New-Object System.Drawing.Font('Arial', 13, [System.Drawing.FontStyle]::Bold)
$badgeTextBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(79, 70, 229))
$g.DrawString('FREE HR & PAYROLL CALCULATORS', $badgeFont, $badgeTextBrush, 195, 162)

# Title: PeopleKit
$titleFont = New-Object System.Drawing.Font('Segoe UI', 46, [System.Drawing.FontStyle]::Bold)
$titleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(15, 23, 42))
$g.DrawString('PeopleKit', $titleFont, $titleBrush, 175, 208)

# Tagline
$tagFont = New-Object System.Drawing.Font('Segoe UI', 24, [System.Drawing.FontStyle]::Regular)
$tagBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(71, 85, 105))
$g.DrawString('NPS · Gratuity · EPF · Salary Increment · Notice Period', $tagFont, $tagBrush, 180, 295)

# Subtitle
$subFont = New-Object System.Drawing.Font('Segoe UI', 18, [System.Drawing.FontStyle]::Regular)
$subBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(100, 116, 139))
$g.DrawString('Fast, accurate, private in-browser tools with no signup required.', $subFont, $subBrush, 180, 355)

# Domain Pill
$pillBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(79, 70, 229))
$g.FillRectangle($pillBrush, 180, 420, 260, 48)
$pillFont = New-Object System.Drawing.Font('Segoe UI', 15, [System.Drawing.FontStyle]::Bold)
$pillTextBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$g.DrawString('www.peoplekit.work', $pillFont, $pillTextBrush, 210, 432)

$outPath = Join-Path (Get-Location) 'public\og-default.png'
$bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()
Write-Host "Generated PNG at $outPath"
