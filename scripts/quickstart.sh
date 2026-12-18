#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="467"
SKILL_SLUG="res-patent-prior-art-landscape"
REPO_URL="https://github.com/vbc-official/res-patent-prior-art-landscape.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Invention or Tech Concept" "Core technical problem, mechanism, architecture, and distinguishing features."
  printf '  - %s: %s\n' "Search Objective" "Novelty/patentability pre-screen, competitor landscape mapping, or white-space discovery."
  printf '  - %s: %s\n' "Relevant Domains & Jurisdictions" "Technical fields and key geographies (USPTO, EPO, WIPO/PCT, CNIPA, JPO)."
  printf '  - %s: %s\n' "Known Seed References" "Any known competitor patents, key inventors, or foundational papers."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Decomposed technical element list and Boolean/CPC search string log."
  printf '%s\n' "2. [ ] Annotated prior-art relevance table with publication numbers and status."
  printf '%s\n' "3. [ ] Element-by-element novelty comparison matrix."
  printf '%s\n' "4. [ ] Landscape summary (top assignees, white spaces) with attorney handoff disclaimer."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
