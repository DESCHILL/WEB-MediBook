$ErrorActionPreference = 'Stop'
$project_root = Split-Path $PSScriptRoot -Parent
$result_path = Join-Path $project_root 'local_data/unit_test_results.xml'
[xml]$results = Get-Content -LiteralPath $result_path -Raw
$cases = @($results.SelectNodes('//testcase'))
$rows = foreach ($case in $cases) {
    $status = if ($case.SelectSingleNode('failure') -or $case.SelectSingleNode('error')) { 'FAIL' } elseif ($case.SelectSingleNode('skipped')) { 'SKIP' } else { 'PASS' }
    $name = [System.Net.WebUtility]::HtmlEncode($case.GetAttribute('name'))
    "<tr><td class='$status'>$status</td><td>$name</td><td>$($case.GetAttribute('time'))</td></tr>"
}
$pass = @($cases | Where-Object { -not $_.SelectSingleNode('failure') -and -not $_.SelectSingleNode('error') -and -not $_.SelectSingleNode('skipped') }).Count
$skip = @($cases | Where-Object { $_.SelectSingleNode('skipped') }).Count
$fail = $cases.Count - $pass - $skip
$report = @"
<!doctype html><html lang='vi'><meta charset='utf-8'><title>MediBook — Kết quả kiểm thử</title>
<style>body{font:17px Arial;max-width:1150px;margin:40px auto;line-height:1.6;color:#202638}h1{color:#643b9f}table{border-collapse:collapse;width:100%}td,th{padding:12px;border:1px solid #ddd;text-align:left}.PASS{color:green;font-weight:bold}.SKIP{color:#946200}.FAIL{color:red}header{background:#f1ebfa;padding:24px;border-radius:12px}</style>
<header><h1>MediBook — Kết quả kiểm thử thực tế</h1><p>Thời điểm xuất: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss zzz')</p><h2>$pass PASS · $fail FAIL · $skip SKIP</h2></header>
<h2>Sản phẩm bàn giao kiểm thử</h2><p>Bảng dưới được đọc trực tiếp từ kết quả Node Test Runner, không nhập trạng thái thủ công. Bao gồm unit test logic và kiểm thử API với dữ liệu giả lập. Các test SQL bị SKIP chưa được xác minh trong lần chạy này.</p>
<p>Lệnh chạy: <code>node --test backend/tests/*_test.js</code>. File bằng chứng máy đọc: <a href='unit_test_results.xml'>JUnit XML</a>. Nhật ký: <a href='unit_test_results.txt'>Test log</a>.</p>
<h2>Cách trình bày test case RBAC</h2><p>Đầu vào: request chưa đăng nhập → kỳ vọng 401. Request vai trò bệnh nhân/bác sĩ vào quyền quản lý lịch → kỳ vọng 403. Request ADMIN có quyền → kỳ vọng gọi next. Assert so sánh kết quả thực tế và kỳ vọng; sai thì test FAIL.</p>
<table><thead><tr><th>Kết quả</th><th>Test case được thực thi</th><th>Giây</th></tr></thead><tbody>$($rows -join "`n")</tbody></table>
<p>Source: backend/tests/rbac_test.js, auth_test.js, appointment_test.js và các file *_test.js. PASS chứng minh các tình huống đã kiểm thử đạt kỳ vọng; không có nghĩa mọi tình huống của website đều đã được kiểm thử.</p></html>
"@
[System.IO.File]::WriteAllText((Join-Path $project_root 'local_data/unit_test_report.html'), $report, [System.Text.UTF8Encoding]::new($false))
Write-Output "Báo cáo: $project_root/local_data/unit_test_report.html ($pass PASS, $fail FAIL, $skip SKIP)"
