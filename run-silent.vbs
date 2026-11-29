Set WshShell = CreateObject("WScript.Shell")
' Run proxy.js silently (window style 0 = Hidden)
WshShell.Run "node ""D:\Games\Insights Capture V3\proxy.js""", 0, False
' Launch Insights Capture with proxy flags
WshShell.Run """D:\Games\Insights Capture V3\Insights Capture.exe"" --proxy-server=""127.0.0.1:8080"" --proxy-bypass-list=""*.insights.gg,localhost,127.0.0.1""", 1, False
