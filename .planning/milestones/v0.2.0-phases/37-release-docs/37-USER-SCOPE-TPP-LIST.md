# User-scope files that name the retired green-step skill

Searched on 2026-12-19 with `rg -n -o -uu` for the pattern `tddux:tddux-tpp|tddux-tpp`, printing only the path, the
line and the matched phrase. Searched under `~/.claude/`: `CLAUDE.md`, `RTK.md`, `pstack-models.md`,
`settings.json`, `settings.local.json`, `keybindings.json` and the folders `.claude`, `agents`, `commands`, `hooks`,
`references`, `skills`, `mods`, `dev-mods`, `scripts`, `tools`, `research`, `plans` and `ponytail-modes` (those that
exist; `.git` and `node_modules` skipped), plus the Markdown files in every `projects/*/memory/` folder. Not
searched: `plugins/` (installed plugin copies that a plugin update refreshes, not Lars's own files; 243 files there
name the old skill), `gsd-core/` and `disabled-gsd-skills*` (GSD's own install), and transcripts, caches, backups,
file history, `node_modules` and `.git` (records and generated files, not instructions Lars maintains). Each of the
two runs searched a control file outside `~/.claude` holding the phrase `tddux:tddux-tpp`; both runs exited 0 and
both controls hit, so the search worked and the rows below are the full set for that scope.

Result: 15 lines in 6 files.

| Path | Line | Matched phrase | Names the green step | Kind |
|------|------|----------------|----------------------|------|
| `~/.claude/skills/lars-mode-hooks/context/session-start.md` | 16 | `tddux:tddux-tpp` | yes | session routing text |
| `~/.claude/skills/lars-mode-hooks/context/subagent-start.md` | 15 | `tddux:tddux-tpp` | yes | subagent routing text |
| `~/.claude/skills/lars-mode/SKILL.md` | 147 | `tddux:tddux-tpp` | yes | skill routing entry |
| `~/.claude/skills/lars-mode/references/test-first.md` | 10 | `tddux:tddux-tpp` | yes | cycle routing |
| `~/.claude/skills/lars-mode/references/test-first.md` | 17 | `tddux-tpp` | yes | red-step done criterion |
| `~/.claude/skills/lars-mode/references/test-first.md` | 23 | `tddux-tpp` | yes | green-step done criterion |
| `~/.claude/skills/lars-mode/references/test-first.md` | 33 | `tddux-tpp` | yes | skill loading rule |
| `~/.claude/skills/lars-mode/references/test-first.md` | 125 | `tddux-tpp` | no | measurement history note |
| `~/.claude/skills/lars-mode/references/test-first.md` | 170 | `tddux-tpp` | yes | run count note |
| `~/.claude/skills/lars-mode/references/test-first.md` | 191 | `tddux-tpp` | yes | expected Skill calls |
| `~/.claude/skills/lars-mode/references/test-first.md` | 200 | `tddux-tpp` | yes | call order check |
| `~/.claude/skills/lars-mode/references/test-first.md` | 213 | `tddux-tpp` | yes | batched-cycle rule |
| `~/.claude/skills/lars-mode/references/test-first.md` | 228 | `tddux-tpp` | no | grounding history note |
| `~/.claude/plans/plan-a-new-user-scope-whimsical-harbor.md` | 196 | `tddux-tpp` | yes | plan step routing |
| `~/.claude/projects/D--projects-github-LayZeeDK-lz-engineering-claude-plugins/memory/lz-tdd-marketplace-plugin-disabled-here.md` | 22 | `tddux-tpp` | yes | working-copy skill path |

The two `lars-mode-hooks/context/` files are among the hits. They feed the routing text that every session
(`session-start.md`) and every subagent (`subagent-start.md`) receives, so after the 0.2.0 upgrade they are the
entries most likely to send a green step to the removed command (Claude's inference from their names and their
role in the hook, not measured). The memory entry names the working-copy folder of the green-step skill in this
repository, which 0.2.0 renames to `tddux-green`.

No file under `~/.claude` was edited by this search: every listed file was hashed at search time and checked
again at the end of the plan. Changing these files is Lars's call, outside this repository.
