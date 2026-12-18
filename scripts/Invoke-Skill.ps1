<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-whitepaper-industry-report.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-whitepaper-industry-report'
)

$ErrorActionPreference = 'Stop'
$SkillId = '411'
$SkillSlug = 'doc-whitepaper-industry-report'
$RepoUrl = 'https://github.com/vbc-official/doc-whitepaper-industry-report.git'

$RequiredInputs = @(
    @{ Field = 'Topic & Central Thesis'; Detail = 'The industry problem, technical shift, or research question and the core takeaway.' },
    @{ Field = 'Target Reader'; Detail = 'Decision-maker persona (e.g., CTOs, CISOs, RevOps leaders) and their technical sophistication.' },
    @{ Field = 'Data, Sources & Benchmarks'; Detail = 'Survey findings, internal telemetry, cited studies, or architectural evaluations.' },
    @{ Field = 'Desired Length & CTA'; Detail = 'Target word count (typically 2,000-4,500 words) and appropriate non-pushy next step.' }
)
$Checklist = @(
    'Complete whitepaper draft with Executive Abstract, Methodology, 3-4 Analytical Sections, Actionable Framework, and References.',
    'All statistics paired with source, year, and scope.',
    'Vendor/product content confined to <= 10% at the close.',
    'Visual exhibit specs and scannable callout boxes included.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Structuring Authoritative Industry Whitepapers and Research Reports'
            Category = 'Technical & Business Writing'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
