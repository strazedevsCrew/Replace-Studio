param(
  [switch]$BuildOnly,
  [switch]$UseExistingBuild,
  [switch]$SkipLocalUpdateHint
)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

# Always fetch the current official model catalog, including existing-build retries.
# Missing models or an unavailable/changed source must stop publication.
& node.exe .\check-model-freshness.cjs
if ($LASTEXITCODE -ne 0) { throw 'Die aktuelle OpenAI-Modellpruefung ist fehlgeschlagen. Update gestoppt.' }

$owner = 'strazedevsCrew'
$repository = 'Replace-Studio'
$api = "https://api.github.com/repos/$owner/$repository"

$packageVersion = [version](Get-Content -LiteralPath 'package.json' -Raw | ConvertFrom-Json).version
$notes = Get-Content -LiteralPath 'release-notes.json' -Raw -Encoding UTF8 | ConvertFrom-Json
$expectedVersion = if ($UseExistingBuild) { $packageVersion.ToString() } else { '{0}.{1}.{2}' -f $packageVersion.Major, $packageVersion.Minor, ($packageVersion.Build + 1) }
if ($notes.version -ne $expectedVersion -or -not $notes.title -or -not $notes.intro -or -not $notes.sections.Count -or $notes.date -notmatch '^\d{4}-\d{2}-\d{2}$') {
  throw "Bitte release-notes.json mit den aktuellen Aenderungen fuer Version $expectedVersion ausfuellen."
}
foreach ($section in $notes.sections) {
  if (-not $section.title -or -not $section.text) { throw 'Jeder Neuigkeiten-Abschnitt braucht einen Titel und Text.' }
}

# Keep every release bundled, including versions skipped by the user.
$history = Get-Content -LiteralPath 'release-history.json' -Raw -Encoding UTF8 | ConvertFrom-Json
if ($UseExistingBuild) {
  if (($history[0] | ConvertTo-Json -Depth 10) -cne ($notes | ConvertTo-Json -Depth 10)) {
    throw 'Release history does not match the existing build notes.'
  }
} else {
  $history = @($notes) + @($history | Where-Object { $_.version -ne $notes.version })
  $historyJson = ConvertTo-Json -InputObject $history -Depth 10
  [IO.File]::WriteAllText((Join-Path $PSScriptRoot 'release-history.json'), $historyJson, (New-Object Text.UTF8Encoding($false)))
  & npm.cmd version patch --no-git-tag-version
  if ($LASTEXITCODE -ne 0) { throw 'Die Versionsnummer konnte nicht erhöht werden.' }
  & npm.cmd run dist -- --win --x64 --publish never
  if ($LASTEXITCODE -ne 0) { throw 'Der Windows-Build ist fehlgeschlagen.' }
}

$version = (Get-Content -LiteralPath 'package.json' -Raw | ConvertFrom-Json).version
$tag = "v$version"
$installer = Join-Path $PSScriptRoot "dist/Code-Studio-Setup-$version.exe"
$blockmap = "$installer.blockmap"
$manifest = Join-Path $PSScriptRoot 'dist/latest.yml'
foreach ($file in @($installer, $blockmap, $manifest)) {
  if (-not (Test-Path -LiteralPath $file -PathType Leaf)) { throw "Release-Datei fehlt: $file" }
}

$manifestText = Get-Content -LiteralPath $manifest -Raw
if ($manifestText -notmatch "(?m)^version: $([regex]::Escape($version))\s*$" -or
    $manifestText -notmatch "(?m)^path: Code-Studio-Setup-$([regex]::Escape($version))\.exe\s*$") {
  throw 'latest.yml gehört nicht zur aktuellen Version.'
}
$expectedHash = [regex]::Match($manifestText, '(?m)^sha512: (\S+)\s*$').Groups[1].Value
$hashAlgorithm = [Security.Cryptography.SHA512]::Create()
$installerStream = [IO.File]::OpenRead($installer)
try { $actualHash = [Convert]::ToBase64String($hashAlgorithm.ComputeHash($installerStream)) }
finally { $installerStream.Dispose(); $hashAlgorithm.Dispose() }
if ($expectedHash -ne $actualHash) { throw 'Die Prüfsumme des Installers stimmt nicht mit latest.yml überein.' }

if ($BuildOnly) { return }

if (-not ('ReplaceStudioWindowsCredential' -as [type])) {
  Add-Type @'
using System;
using System.Runtime.InteropServices;
public static class ReplaceStudioWindowsCredential {
  [StructLayout(LayoutKind.Sequential, CharSet=CharSet.Unicode)]
  public struct Credential {
    public uint Flags; public uint Type; public IntPtr TargetName; public IntPtr Comment;
    public System.Runtime.InteropServices.ComTypes.FILETIME LastWritten;
    public uint CredentialBlobSize; public IntPtr CredentialBlob;
    public uint Persist; public uint AttributeCount; public IntPtr Attributes;
    public IntPtr TargetAlias; public IntPtr UserName;
  }
  [DllImport("advapi32.dll", EntryPoint="CredReadW", CharSet=CharSet.Unicode, SetLastError=true)]
  public static extern bool Read(string target, uint type, uint flags, out IntPtr ptr);
  [DllImport("advapi32.dll")] public static extern void CredFree(IntPtr ptr);
}
'@
}

$token = $env:GH_TOKEN
if (-not $token) {
  $credentialPtr = [IntPtr]::Zero
  $target = "GitHub - https://api.github.com/$owner"
  if (-not [ReplaceStudioWindowsCredential]::Read($target, 1, 0, [ref]$credentialPtr)) {
    throw 'Keine GitHub-Anmeldung gefunden. In GitHub Desktop anmelden oder GH_TOKEN für diesen Prozess setzen.'
  }
  try {
    $credential = [Runtime.InteropServices.Marshal]::PtrToStructure($credentialPtr, [type][ReplaceStudioWindowsCredential+Credential])
    $bytes = New-Object byte[] $credential.CredentialBlobSize
    [Runtime.InteropServices.Marshal]::Copy($credential.CredentialBlob, $bytes, 0, $bytes.Length)
    $token = [Text.Encoding]::UTF8.GetString($bytes)
  } finally {
    [ReplaceStudioWindowsCredential]::CredFree($credentialPtr)
  }
}

$headers = @{
  Authorization = "Bearer $token"
  Accept = 'application/vnd.github+json'
  'User-Agent' = 'Code-Studio-Update-Publisher'
  'X-GitHub-Api-Version' = '2022-11-28'
}

$repoInfo = Invoke-RestMethod -Uri $api -Headers $headers
if (-not $repoInfo.permissions.push) { throw 'Das GitHub-Konto darf in diesem Repository keine Releases veröffentlichen.' }
try {
  $existing = Invoke-RestMethod -Uri "$api/releases/tags/$tag" -Headers $headers
  throw "Das Release $tag existiert bereits: $($existing.html_url)"
} catch {
  if ($_.Exception.Response.StatusCode -ne [Net.HttpStatusCode]::NotFound) { throw }
}

$releaseText = "## $($notes.title)`n`n$($notes.intro)`n`n" + (($notes.sections | ForEach-Object { "### $($_.title)`n`n$($_.text)" }) -join "`n`n")
$body = @{ tag_name = $tag; target_commitish = $repoInfo.default_branch; name = $tag; body = $releaseText; draft = $true; prerelease = $false; generate_release_notes = $false } | ConvertTo-Json
$release = Invoke-RestMethod -Method Post -Uri "$api/releases" -Headers $headers -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($body))
try {
  foreach ($file in @($installer, $manifest, $blockmap)) {
    $name = [uri]::EscapeDataString([IO.Path]::GetFileName($file))
    $uploadUrl = "https://uploads.github.com/repos/$owner/$repository/releases/$($release.id)/assets?name=$name"
    Invoke-RestMethod -Method Post -Uri $uploadUrl -Headers $headers -ContentType 'application/octet-stream' -InFile $file | Out-Null
    Write-Output "Hochgeladen: $([IO.Path]::GetFileName($file))"
  }
  $published = Invoke-RestMethod -Method Patch -Uri "$api/releases/$($release.id)" -Headers $headers -ContentType 'application/json' -Body '{"draft":false}'
  Write-Output "Release: $($published.html_url)"
  Write-Output "Download: https://github.com/$owner/$repository/releases/download/$tag/$([IO.Path]::GetFileName($installer))"
  try {
    if (-not $SkipLocalUpdateHint) {
    foreach ($appDataName in @('Replace Studio', 'Yekeez', 'Prgrammer', 'Programmer')) {
      $appDataDir = Join-Path $env:APPDATA $appDataName
      if ($appDataName -eq 'Replace Studio' -or (Test-Path -LiteralPath $appDataDir)) {
        [IO.Directory]::CreateDirectory($appDataDir) | Out-Null
        $marker = Join-Path $appDataDir 'published-update.json'
        @{ version = $version; publishedAt = [DateTime]::UtcNow.ToString('o') } | ConvertTo-Json -Compress | Set-Content -LiteralPath $marker -Encoding UTF8
      }
    }
    }
  } catch {
    Write-Warning "Lokaler Update-Hinweis fehlgeschlagen: $($_.Exception.Message)"
  }
} catch {
  Write-Warning "Der Entwurf $tag wurde erstellt, aber nicht veröffentlicht: $($release.html_url)"
  throw
}
