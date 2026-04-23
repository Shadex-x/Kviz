$inputPath = "C:\Users\Aleksa\.gemini\antigravity\brain\0387b0a9-e645-481c-8341-ecd45c6f032d\kviz_pitanja.md"
$outputPath = "C:\Users\Aleksa\.gemini\antigravity\scratch\kviz-sajt\questions.js"

$utf8NoBom = New-Object System.Text.UTF8Encoding($False)

$content = [System.IO.File]::ReadAllText($inputPath, $utf8NoBom)
$pattern = '(?s)\*\*(\d+)\.\s+(.*?)\*\*\s+a\)\s+(.*?)\s+b\)\s+(.*?)\s+c\)\s+(.*?)\s+d\)\s+(.*?)\s+\*\*Tačan odgovor:\*\*\s+([a-d])'

$matches = [regex]::Matches($content, $pattern)
$result = "const allQuestions = ["

foreach ($m in $matches) {
    $q = $m.Groups[2].Value.Trim() -replace '[\r\n]+', ' ' -replace '"', '\"'
    $a = $m.Groups[3].Value.Trim() -replace '"', '\"'
    $b = $m.Groups[4].Value.Trim() -replace '"', '\"'
    $c = $m.Groups[5].Value.Trim() -replace '"', '\"'
    $d = $m.Groups[6].Value.Trim() -replace '"', '\"'
    $ans = $m.Groups[7].Value.Trim()
    
    $result += "`n  { q: `"$q`", o: { a: `"$a`", b: `"$b`", c: `"$c`", d: `"$d`" }, a: `"$ans`" },"
}

$result += "`n];"
[System.IO.File]::WriteAllText($outputPath, $result, $utf8NoBom)
Write-Host "Extracted" $matches.Count "questions."
