<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-patent-prior-art-landscape.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-patent-prior-art-landscape'
)

$ErrorActionPreference = 'Stop'
$SkillId = '467'
$SkillSlug = 'res-patent-prior-art-landscape'
$RepoUrl = 'https://github.com/vbc-official/res-patent-prior-art-landscape.git'

$RequiredInputs = @(
    @{ Field = 'Invention or Tech Concept'; Detail = 'Core technical problem, mechanism, architecture, and distinguishing features.' },
    @{ Field = 'Search Objective'; Detail = 'Novelty/patentability pre-screen, competitor landscape mapping, or white-space discovery.' },
    @{ Field = 'Relevant Domains & Jurisdictions'; Detail = 'Technical fields and key geographies (USPTO, EPO, WIPO/PCT, CNIPA, JPO).' },
    @{ Field = 'Known Seed References'; Detail = 'Any known competitor patents, key inventors, or foundational papers.' }
)
$Checklist = @(
    'Decomposed technical element list and Boolean/CPC search string log.',
    'Annotated prior-art relevance table with publication numbers and status.',
    'Element-by-element novelty comparison matrix.',
    'Landscape summary (top assignees, white spaces) with attorney handoff disclaimer.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Structured Patent and Prior-Art Landscape Searching for R&D'
            Category = 'Research, Learning & Critical Thinking'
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
