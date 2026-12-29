Set-Location $PSScriptRoot
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { $env:Path += ';C:\Program Files\Git\cmd' }
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw 'Git not available' }
if (-not (git config --global user.email)) { throw 'Configure your GitHub email first' }
if (-not (Test-Path .git)) { git init }
git add .
git commit -m 'Add Migitio starter project'
git branch -M main
if (git remote get-url origin 2>$null) { git remote set-url origin https://github.com/Riguveda2003/MIGitio.git } else { git remote add origin https://github.com/Riguveda2003/MIGitio.git }
git push -u origin main
# If rejected, do not force push; resolve existing remote history first.
