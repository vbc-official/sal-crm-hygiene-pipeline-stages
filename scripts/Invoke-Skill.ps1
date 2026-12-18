<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-crm-hygiene-pipeline-stages.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-crm-hygiene-pipeline-stages'
)

$ErrorActionPreference = 'Stop'
$SkillId = '359'
$SkillSlug = 'sal-crm-hygiene-pipeline-stages'
$RepoUrl = 'https://github.com/vbc-official/sal-crm-hygiene-pipeline-stages.git'

$RequiredInputs = @(
    @{ Field = 'Current CRM Stage Definitions'; Detail = 'Existing stage names, probabilities, and average age per stage.' },
    @{ Field = 'Historical Conversion & Cycle Data'; Detail = 'Stage-to-stage conversion rates and median days to close.' },
    @{ Field = 'Qualification Framework'; Detail = 'Required deal fields (e.g., MEDDPICC elements, target close date, amount).' },
    @{ Field = 'Forecasting Cadence'; Detail = 'Weekly forecast categories and executive reporting requirements.' }
)
$Checklist = @(
    'Pipeline stage architecture table with buyer-exit criteria and stage probabilities.',
    'CRM validation rules and mandatory field configuration list.',
    'Forecast category rubric (Commit vs. Best Case vs. Pipeline).',
    'Weekly pipeline hygiene dashboard flagging past-due dates and missing next steps.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Enforcing Verifiable Buyer-Exit Criteria in CRM Pipeline Stages'
            Category = 'Sales, CRM & Customer Success'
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
