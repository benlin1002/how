$word = New-Object -ComObject Word.Application
$doc = $word.Documents.Open('C:\Users\pkgm2\Desktop\how\6下課課教案-第05單元.doc')
$text = $doc.Content.Text
$text | Out-File -FilePath 'C:\Users\pkgm2\Desktop\how\lesson_content.txt' -Encoding utf8
$doc.Close()
$word.Quit()
