# spike: high-contrast CMYK theme for Zed

> Build a professional, publish-ready Zed theme extension whose syntax system is driven by a CMYK colour model — Magenta / Cyan / Yellow foreground roles on a near-black Key background — sourced from the user's existing nix palette and Obsidian vault.

**Status:** spike (local). Intended repo: `zed-cmyk` (public), to be created at handoff.
**Feeds:** `/task-it` -> `/plan-it` -> `/do-it`

---

## Problem

One sentence: *There is no Zed theme that matches the user's established high-contrast CMYK-on-black identity (nix `palette.nix` + Obsidian Minimal/`#ff00e3`), so the editor is visually out of sync with the rest of the environment.*

The user has a consistent visual language across their system:
- **nix** `~/nixos-config/home/palette.nix` — the canonical source of truth
- **Obsidian** Minimal theme, dark, hot-magenta accent `#ff00e3`, JetBrainsMono Nerd Font

Zed currently uses a stock theme, breaking that consistency.

---

## Source palette (`palette.nix` = source of truth)

| Role (nix) | Hex | CMYK reading |
|---|---|---|
| `void` | `#0A0A0F` | **K** — base background |
| `deep` | `#141420` | K — elevated surfaces |
| `border` | `#2E2E44` | K — borders/separators |
| `fg-dim` | `#B0A8C0` | low-emphasis text |
| `fg` | `#E8E0F0` | primary text |
| `accent` | `#FF2E97` | **M** — magenta |
| `accent2` | `#B06CF7` | violet (support) |
| `red` | `#FF3B3B` | red (support) |
| `green` | `#22CC88` | green (support) |
| `yellow` | `#FFB020` | **Y** — yellow |
| `blue` | `#38BDF8` | **C** — cyan-leaning blue |
| `bright-*` | red/green/yellow/blue | emphasis + ANSI bright |

The three CMY primaries (`accent` M, `blue` C, `yellow` Y) on `void` (K) already form the high-contrast triad. This spike formalises how they map to code.

---

## Decisions (locked)

| Question | Answer |
|---|---|
| Variants | **Dark only**, single **max-contrast** theme for v1. Dark *family* (softer `deep`-based variant) deferred to a follow-up. |
| Distribution | **Publish-ready extension structure** AND **immediate local use** — both, since the scaffolding is cheap. Submission to the Zed registry deferred. |
| CMYK rigor | **Role-driven** — C/M/Y deliberately assigned to semantic token families. |
| Styling | **High contrast, restrained. No italics.** Colour carries emphasis. |

---

## Proposed approach — role-driven CMYK mapping

> Magenta = structure, Cyan = callables, Yellow = literals. Everything else is support colour or neutral text.

### Syntax roles

| Token family | Colour | Hex | Rationale |
|---|---|---|---|
| keyword, control flow, storage, modifier | **Magenta (M)** | `#FF2E97` | structural skeleton, loudest |
| function, method, constructor | **Cyan (C)** | `#38BDF8` | callables |
| string, char, escape | **Yellow (Y)** | `#FFB020` | literals |
| type, class, interface, namespace, enum | violet | `#B06CF7` | distinct from M/C/Y, reads "declarative" |
| constant, number, boolean, enum member | green | `#22CC88` | fixed values |
| variable, identifier, property | fg | `#E8E0F0` | neutral primary |
| comment, comment.doc | fg-dim | `#B0A8C0` | de-emphasised, **no italic** |
| operator, punctuation, delimiter | fg-dim | `#B0A8C0` | quiet glue |
| invalid, deprecated, error token | red | `#FF3B3B` | alarm |
| markup tag | magenta `#FF2E97` / attribute cyan `#38BDF8` | | HTML/JSX/markdown |

### UI / editor

| Surface | Colour |
|---|---|
| `editor.background` | `void #0A0A0F` |
| panels, tab bar, terminal, sidebar (`*.background`) | `deep #141420` |
| `border*` | `#2E2E44` |
| `text`, `editor.foreground` | `fg #E8E0F0` |
| `text.muted`, `editor.line_number` | `fg-dim #B0A8C0` |
| `accent`, cursor, active line number, selection-match | `accent #FF2E97` (M) |
| `players[]` (collab cursors) | accent, blue, yellow, green, accent2 |

### Diagnostics / git

| State | Colour |
|---|---|
| error / deleted | `red #FF3B3B` |
| warning / modified | `yellow #FFB020` |
| info / hint | `blue #38BDF8` |
| success / created / added | `green #22CC88` |

### Terminal ANSI (16)

Palette lacks a distinct cyan *and* blue, so:
- ANSI **blue** -> `accent2 #B06CF7` (violet reads "blue")
- ANSI **cyan** -> `blue #38BDF8` (the cyan-leaning one)
- ANSI **magenta** -> `accent #FF2E97`
- black/red/green/yellow -> `void`/`red`/`green`/`yellow`
- bright.* -> `bright-*` palette where present; derive bright magenta/cyan otherwise

*(Exact UI key names to be taken from the live schema during implementation — see below.)*

---

## Target structure

```
zed-cmyk/
  extension.toml          # id, name, version, schema_version, authors
  themes/
    cmyk.json             # theme family: name + author + themes[ {appearance:"dark"} ]
  LICENSE                 # MIT (publish-ready)
  README.md               # install + CMYK system docs + screenshots
```

- Theme JSON validates against `https://zed.dev/schema/themes/v0.2.0.json`.
- Top-level: `name`, `author`, `themes[]`. Each theme: `name`, `appearance`, `style{}` (UI keys + nested `syntax{}` + `players[]`).
- **Immediate local use:** symlink/copy `themes/cmyk.json` -> `~/.config/zed/themes/`, or `zed: install dev extension` pointed at the repo. Either makes it live without registry submission.

---

## Research notes / findings

- Zed theme extensions are pure data — no Rust, no build step. Scaffolding cost is near-zero, so "publish-ready" and "use immediately" are not a trade-off.
- **Fonts are out of theme scope.** Zed themes cannot set the editor font; JetBrainsMono Nerd Font is a `settings.json` concern, not this repo. Noted so nobody tries to bake it into the theme.
- The Obsidian highlight aesthetic (bold, letter-spaced, on `--text-highlight-bg`) does **not** translate to Zed — Zed syntax styles support `color`, `font_weight`, `font_style` only. Capture the *spirit* (bold emphasis via weight, no italics) not the literal CSS.
- The exhaustive list of UI keys and syntax captures should be pulled from the schema + Zed's default `one.json` during implementation rather than hand-listed here.

---

## Scope

### In (v1)
- [ ] Single max-contrast dark theme `CMYK`
- [ ] Full coverage: syntax, editor/UI surfaces, diagnostics, git, terminal ANSI, players
- [ ] Extension scaffolding: `extension.toml`, `themes/cmyk.json`, `LICENSE`, `README.md`
- [ ] Local immediate-use path documented and working
- [ ] Schema-valid against `v0.2.0`

### Out (v1)
- Light variant
- Dark *family* / softer variants (deferred follow-up)
- Actual submission to `zed-industries/extensions`
- Italics or font-family styling

---

## Acceptance criteria

Each item is one observable, testable behaviour:

- [ ] `themes/cmyk.json` validates against `zed.dev/schema/themes/v0.2.0.json` with no errors
- [ ] Theme appears in Zed's theme picker as `CMYK`
- [ ] `editor.background` renders as `#0A0A0F`; panels/terminal/tab bar as `#141420`
- [ ] In a sample file (3+ languages: e.g. Rust, TS, Nix): keywords are magenta, functions cyan, strings yellow
- [ ] Types are violet; numbers/constants/booleans green; comments `#B0A8C0`
- [ ] No token uses `font_style: "italic"` anywhere in the JSON
- [ ] Cursor, active line number, and selection-match use accent `#FF2E97`
- [ ] Diagnostics: error red, warning yellow, info/hint blue, success green
- [ ] All 16 terminal ANSI colours are defined and visually distinguishable from each other
- [ ] Theme is usable in a live Zed instance via local install (no registry needed)
- [ ] `README.md` documents both install methods and the CMYK role system; `LICENSE` present

---

## Open questions / blockers

None blocking. Resolved during the session:
- Repo creation deferred (user chose local spike first); intended name `zed-cmyk`, public.
- Font handling clarified as out of scope (settings, not theme).

---

## Next steps

1. `/task-it` — decompose into demo-able tickets (suggested: scaffolding+local-install, syntax mapping, UI/diagnostics/terminal, README+LICENSE+polish).
2. or `/plan-it` — go straight to an execution plan for a single-PR build.
