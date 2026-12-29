# Windows / VS Code instructions

1. Extract the ZIP and open the **migitio-voice-agent** folder in VS Code.
2. Open PowerShell terminal. Run `git --version`. If missing in VS Code, restart VS Code or run `$env:Path += ";C:\Program Files\Git\cmd"`.
3. Run `git config --global user.name "Ranjit Kumar"` and `git config --global user.email "YOUR_GITHUB_EMAIL"` (replace email).
4. Run `./UPLOAD_TO_GITHUB.ps1`. If PowerShell blocks scripts, use Git commands manually rather than changing system policy.
5. If GitHub rejects push due to existing commits, do not force-push. Merge safely first.

Repo: https://github.com/Riguveda2003/MIGitio
