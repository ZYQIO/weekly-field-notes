[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$Title,

    [Parameter(Mandatory = $true)]
    [string]$Summary,

    [string]$Date = (Get-Date -Format "yyyy-MM-dd"),

    [string]$Week = ("{0} W{1}" -f (Get-Date).Year, [System.Globalization.ISOWeek]::GetWeekOfYear((Get-Date))),

    [string]$Slug = "",

    [string[]]$Tags = @("weekly")
)

$ErrorActionPreference = "Stop"

$scriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$repoRoot = Split-Path -Parent $scriptRoot
$postsDir = Join-Path $repoRoot "docs\posts"
$dataPath = Join-Path $repoRoot "docs\data\posts.json"

if ([string]::IsNullOrWhiteSpace($Slug)) {
    $safeTitle = ($Title.ToLowerInvariant() -replace "[^a-z0-9]+", "-").Trim("-")
    $Slug = "{0}-{1}" -f ($Date -replace "-", ""), $safeTitle
}

$postPath = Join-Path $postsDir "$Slug.html"
if (Test-Path $postPath) {
    throw "Post already exists: $postPath"
}

$html = @"
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>$Title</title>
  <meta name="description" content="$Summary">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Noto+Serif+SC:wght@500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/styles.css">
</head>
<body>
  <article class="post-shell">
    <a class="back-link" href="../index.html">返回首页</a>

    <header class="post-header">
      <p class="post-meta">$Week · $Date</p>
      <h1>$Title</h1>
      <p class="post-lead">$Summary</p>
    </header>

    <div class="post-content">
      <section>
        <h2>这周做了什么</h2>
        <p>在这里概括这一周最关键的推进，尽量让未来的自己三分钟内就能恢复上下文。</p>
      </section>

      <section>
        <h2>仓库回看</h2>
        <ul>
          <li>优先写 1 到 3 个本周最值得回看的公开仓库、模块或实验。</li>
          <li>说明为什么现在值得记住，以及下次大概率会在什么场景下再回来翻它。</li>
        </ul>
      </section>

      <section>
        <h2>工具与配置</h2>
        <ul>
          <li>记录本周做过的配置变化和工具选择。</li>
          <li>如果有副作用，也顺手写下来。</li>
        </ul>
      </section>

      <section>
        <h2>公开边界检查</h2>
        <ul>
          <li>确认这一期没有放私有仓库清单、敏感路径、账号信息或内部细节。</li>
          <li>如果某段内容更适合私有沉淀，就把它留在 `personal-dev-notes` 里。</li>
        </ul>
      </section>

      <section>
        <h2>下周动作</h2>
        <ul>
          <li>列出 2 到 4 个可以直接执行的动作。</li>
        </ul>
      </section>
    </div>
  </article>
</body>
</html>
"@

$existing = @()
if (Test-Path $dataPath) {
    $existing = @(Get-Content $dataPath -Raw -Encoding UTF8 | ConvertFrom-Json)
}

$entry = [pscustomobject]@{
    slug    = $Slug
    title   = $Title
    date    = $Date
    week    = $Week
    summary = $Summary
    tags    = @($Tags)
    url     = "./posts/$Slug.html"
}

$updated = @($entry) + @($existing)

Set-Content -Path $postPath -Value $html -Encoding UTF8
$updated | ConvertTo-Json -Depth 5 | Set-Content -Path $dataPath -Encoding UTF8

Write-Output "Created:"
Write-Output "  $postPath"
Write-Output "Updated:"
Write-Output "  $dataPath"
