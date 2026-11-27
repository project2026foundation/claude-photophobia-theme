# Photophobia theme for Claude

A low-glare theme for the Claude desktop app, for people with light sensitivity. It swaps the bright white page for a warm gray taupe (`#c3bbab`), with pure black text at about 11:1 contrast. Links and buttons use darkened blue, red, green and purple accents.

The page is as dark as the Claude app accepts. The app refuses a theme when any of its text falls under its contrast minimum, and the app's fixed colored labels fade as the page gets darker. For more dimming, use macOS's Reduce White Point (System Settings → Accessibility → Display) or lower the display brightness.

## Install

At the prompt of a terminal session:

```
/plugin install photophobia --marketplace project2026foundation/claude-photophobia-theme
```

Answer `y` to add the marketplace, then press Enter to pick the user scope.

From a shell:

```bash
claude plugin install photophobia --marketplace project2026foundation/claude-photophobia-theme
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `project2026foundation/claude-photophobia-theme`, then Add plugin.

## Changing the colors

The colors are at the top of [`hooks/register.ts`](hooks/register.ts): `PAGE`, `CARD` and `PANEL` for the background, and the text colors in `anchors`. `hooks/make-colors.js` is Claude's color helper; leave it as it is.
