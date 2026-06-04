# CMYK — a high-contrast theme for Zed

A dark, maximum-contrast theme built on a CMYK colour model. The three print
primaries carry the three most important code roles; everything else is a
support colour or neutral text. No italics — colour and weight do the work.

> Magenta = structure · Cyan = callables · Yellow = literals · Key = near-black

## The system

| CMYK | Hex | Code role |
|---|---|---|
| **Magenta** | `#FF2E97` | keywords, control flow, storage, tags, titles |
| **Cyan** | `#38BDF8` | functions, methods, constructors, attributes |
| **Yellow** | `#FFB020` | strings, literals |
| **Key** | `#0A0A0F` | editor background |

Support colours (from the same palette): violet `#B06CF7` (types, namespaces,
enums), green `#22CC88` (numbers, constants, booleans), red `#FF3B3B`
(errors, deletions). Text is `#E8E0F0`; comments `#7D7694`.

Derived from the author's nix `palette.nix` and Obsidian setup for a
consistent look across editor, terminal, and notes.

## Install

### Local (immediate)

Copy or symlink the theme into Zed's themes directory:

```sh
ln -sf "$PWD/themes/cmyk.json" ~/.config/zed/themes/cmyk.json
```

Then pick it: `cmd/ctrl-shift-p` -> `theme selector: toggle` -> **CMYK**.

### As a dev extension

`cmd/ctrl-shift-p` -> `zed: install dev extension` -> select this repo's root.

### From the registry

Not yet published. (Structure is registry-ready.)

## Notes

- **Fonts are not set by themes.** Zed controls the editor font via
  `settings.json`, not here. Set `JetBrainsMono Nerd Font` there if you want
  it to match.
- v1 is a single max-contrast variant. A softer dark-family variant is
  planned.

## License

MIT — see [LICENSE](LICENSE).
