Place the profile image at `src/assets/profile.jpg`.

Recommended download commands (try in project root):

PowerShell (Windows):

```powershell
Invoke-WebRequest -Uri "https://drive.google.com/uc?export=download&id=1l5E_zueYFauzwIVciOeN738d9FECwXBz" -OutFile "src/assets/profile.jpg"
```

curl (cross-platform):

```bash
curl -L -o src/assets/profile.jpg "https://drive.google.com/uc?export=download&id=1l5E_zueYFauzwIVciOeN738d9FECwXBz"
```

If the direct download fails (Google Drive sometimes shows a confirmation page for large files), download via your browser and put the file at `src/assets/profile.jpg`.
