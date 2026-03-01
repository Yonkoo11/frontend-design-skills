# Frontend Design Skills

Three Claude Code skills for building and polishing frontend interfaces.

## Install

```bash
npx skills add Yonkoo11/frontend-design-skills
```

## Skills

### `/frontend-design`

Create new UIs from scratch. Always generates **3 wildly different proposals** with full UX architecture, DNA design codes, and banned-defaults enforcement.

Modes:
- `/frontend-design new` - Build new UI from scratch
- `/frontend-design revamp` - Total redesign
- `/frontend-design polish` - Production polish pass
- `/frontend-design qa` - Quality gate check
- `/frontend-design flow` - UX architecture only

### `/ui-revamp`

Transform existing UIs into polished interfaces. Runs a 4-phase process: audit, plan, implement, validate. Applies principles from Emil Kowalski, Rauno Freiberg, Steve Schoger, and Sara Soueidan.

Includes automated audit scripts and report templates.

### `/design`

Orchestrator that chains the above skills in the correct order:

```
Phase 0: Pre-flight     → Load config, check prerequisites
Phase 1: State Design   → Data architecture
Phase 2: Creative       → 3 proposals via /frontend-design
Phase 3: Selection      → User picks winner
Phase 4: Production     → Polish via /ui-revamp
Phase 5: Final QA       → Ship gate via /frontend-design qa
```

Supports `--skip-state`, `--polish-only`, and `--qa-only` flags. Tracks progress in `ai/design-progress.md` so you can resume across sessions.

## Optional Config

Create `~/.claude/style.config.md` for personalized design output:

```markdown
# Style Config

## Brand Words
[your brand personality words]

## Color Preferences
[preferred and anti colors]

## Motion Philosophy
[your approach to animation]

## Signature Elements
[distinctive design elements you prefer]

## Anti-Patterns
[things to avoid beyond skill defaults]
```

## License

See `frontend-design/LICENSE.txt` for terms.
