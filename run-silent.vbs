Set WshShell = CreateObject("WScript.Shell")
Set FSO = CreateObject("Scripting.FileSystemObject")
scriptDir = FSO.GetParentFolderName(WScript.ScriptFullName)

' Run proxy.js silently from the persistent script directory
WshShell.Run "node """ & scriptDir & "\proxy.js""", 0, False

' Launch Insights Capture from its install location
WshShell.Run """D:\Games\Insights Capture V3\Insights Capture.exe"" --proxy-server=""127.0.0.1:8080"" --proxy-bypass-list=""*.insights.gg,localhost,127.0.0.1""", 1, False
