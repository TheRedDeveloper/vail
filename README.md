<p align="center">
  <a href="https://vail.cc.cd/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="static/logo.svg" />
      <source media="(prefers-color-scheme: light)" srcset="static/logo-light.svg" />
      <img alt="VAIL" src="static/logo.svg" height="80" />
    </picture>
  </a>
</p>

<p align="center"><strong>Vision · Audio · Input · Language</strong></p>

<p align="center">
  A short accessibility tag for games, software, and interactive things. A VAIL tag shows what something needs from your sight, hearing, physical input, and language.
</p>

<p align="center">
  <a href="https://vail.cc.cd/"><strong>vail.cc.cd</strong></a> ·
  <a href="https://vail.cc.cd/browse">Browse tags</a> ·
  <a href="https://vail.cc.cd/quiz">Create your own</a> ·
  <a href="https://vail.cc.cd/en/w#V1*:A0:I-m/k/t:L-*(64)"><code>V1*:A0:I-m/k/t:L-*(64)</code></a>
</p>

## Demands

- **Vision (`V`)**: How much sight is needed, from blind-playable to busy visuals.
- **Audio (`A`)**: How much hearing is needed, from silent-friendly to sound-based cues.
- **Input (`I`)**: How fast or complex the controls are, plus supported devices.
- **Language (`L`)**: How complex the language is and which languages are included.

## Scale

|  | Level | Description |
| :---: | --- | --- |
| `0` | **Unnecessary** | Not needed for the full experience; nothing is lost without it (e.g. `A0` silent or fully captioned, `L0` no words). |
| `1` | **Optional** | Adds meaning, atmosphere, or feel, but works fully without it (e.g. music in `A1`, visuals in `V1`). |
| `-` | **Low** | Very light need: big UI, relaxed pace, or short simple labels. |
|     | **Standard** | Normal everyday expectations for software or games. |
| `!` | **Heavy** | High demand: strict timers, required sound cues, tiny UI, or heavy language. |
| `*` | **Assisted** | Add to any level when built-in accessibility options are included. |

## Input Device Codes (`I`)

Together = AND (`mk`), slash = OR (`m/t`).
- `m` Mouse
- `k` Keyboard
- `t` Touch
- `p` Pen
- `g` Gamepad
- `w` Wheel
- `n` Motion
- `b` Body
- `c` Camera
- `v` Voice
- `s` Switch
- `o` Other

## Language Codes (`L`)

Two-letter language codes follow the `L` level.

- `0`: No words (no code)
- `1–3`: Codes joined with `/` (e.g. `Len/de`)
- `4+`: Total count in parens (e.g. `L(12)`)