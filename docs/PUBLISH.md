# Maintain droleba/Take-One

The repository is https://github.com/droleba/Take-One. Use a public repository for public asset downloads. In Settings → Pages choose GitHub Actions as the build source. Push to main to trigger validation and deployment. The target URL is https://droleba.github.io/Take-One/.

Use GitHub CLI with a login authorized for this repository. Run these PowerShell commands from the project directory.

```powershell
$repo = "droleba/Take-One"
$env:GITHUB_REPOSITORY = $repo
gh auth status
gh run list --repo $repo --workflow pages.yml
gh api "repos/$repo/pages" --jq .html_url
```

Confirm a green deployment before sharing the URL. Keep GitHub Issues enabled. Check the direct documentation and download URLs. If the 3.2.1 release already exists, skip its creation and follow the future releases section for a new version.

## Publish the Windows binaries

Place the three existing files in your Windows Downloads folder. Verify the package contents, third-party redistribution requirements including corresponding FFmpeg source, and Windows behavior before public distribution. The Electron packages contain readable app code in resources/app. Only distribute packages approved for public use. These files are intentionally outside the website repository.

Run in the same session. This creates a draft and checks the exact bytes first.

```powershell
$files = @()
foreach ($line in Get-Content docs/3.2.1.md) {
  if ($line -match '^([0-9a-f]{64})  (TakeOne-.*)$') {
    $expected = $Matches[1]
    $path = Join-Path "$HOME/Downloads" $Matches[2]
    if ((Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash -ne $expected) { throw "Wrong file $path" }
    $files += $path
  }
}
if ($files.Count -ne 3) { throw 'Expected three packages' }
gh release create v3.2.1 @files --repo $repo --draft --title "Take One 3.2.1" --notes-file docs/3.2.1.md --target main
if ($LASTEXITCODE -ne 0) { throw 'Check for a duplicate tag or failed upload' }
gh release view v3.2.1 --repo $repo --json assets,isDraft
```

Review the draft, then publish and mark it latest.

```powershell
gh release edit v3.2.1 --repo $repo --draft=false --latest
gh api "repos/$repo/releases/latest" --jq '.assets[] | [.name,.size,.browser_download_url]'
```

Refresh the website. Check the filenames, sizes, dates, links and a downloaded checksum. If you only want the installer, upload the full setup alone and remove references to other files from the notes first.

## Future releases

Use a stable tag vX.Y.Z and mark it Latest. Upload TakeOne-Setup-X.Y.Z-x64.exe or .msi. Optional assets are TakeOne-Portable-X.Y.Z-x64.zip, TakeOne-Windows-x64.zip and TakeOne-Update-X.Y.Z-x64.exe. Use plain-text notes with headings for new features, improvements, fixes and known issues. The site displays notes as text. No deployment is needed for new downloads. Review the static user guide, screenshots and version-specific checksums separately for each release.
