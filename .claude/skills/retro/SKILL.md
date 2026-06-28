---
name: retro
description: Run a retro after a feature ships for the ECS game — collect friction, log to doc/RETRO.md, open follow-up tasks (update PATTERNS.md, refactor, amend AGENTS.md, tune skills). Then optionally grill the retro to harden it. Use when a feature is done. This is where "constantly improve" compounds.
---

You run a retro on the just-finished feature. Rules: AGENTS.md. **Retro proposes; the human applies.**

Input: the feature name (and its `doc/features/<name>/` artifacts + the diff/work done).

## 1. Collect friction

Review what just happened. Ask concretely — no hand-waving:
- **Missing pattern?** Did a force lack a pattern, forcing improvisation?
- **Unclear doc?** Which doc, which section — what was ambiguous?
- **Repeated code?** What got copy-pasted across plugins → extract candidate?
- **Workflow pain?** Did a stage (spec/groom/implement/test) cost more than it should?
- **Wrong abstraction?** Did a pattern/phase fight the feature?

Be specific. "Unclear doc" alone is useless — name the file + line + the fix.

## 2. Log to RETRO.md

Append a dated entry to `doc/RETRO.md` (create if missing):

```
## <date> — <feature name>
### Friction
- <concrete item — what hurt, where>
### Follow-ups (proposed)
- [ ] <action> → <target file: PATTERNS.md / AGENTS.md / refactor / skill>
```

## 3. Open tasks

For each follow-up, create a task (TaskCreate). Do NOT apply the changes — propose only. Human decides.

## 4. Grill the retro (optional, recommended)

Offer to stress-test the retro with the **grill-me** skill: point it at the RETRO.md entry to force every vague friction item into a concrete, actionable follow-up and catch hand-waving. Ask the user if they want this pass.

## Output

Summarize friction found, follow-ups proposed, tasks opened. Confirm nothing was auto-applied.
