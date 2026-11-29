Set WshShell = CreateObject("WScript.Shell")
Set FSO = CreateObject("Scripting.FileSystemObject")
currentDir = FSO.GetParentFolderName(WScript.ScriptFullName)

' Run proxy.js silently from the script directory
WshShell.Run "node """ & currentDir & "\proxy.js""", 0, False

' Launch Insights Capture executable relative to the script directory
WshShell.Run """" & currentDir & "\Insights Capture.exe"" --proxy-server=""127.0.0.1:8080"" --proxy-bypass-list=""*.insights.gg,localhost,127.0.0.1""", 1, False
