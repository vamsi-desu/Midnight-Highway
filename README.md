# Midnight Highway V2

An endless arcade driving game built with JavaScript, HTML Canvas and Web Audio. Dodge traffic on Ocean Drive and see how far you can travel with three lives.

## Play locally

Open `index.html` in a modern browser. Keep `game.js` beside it. No installation, dependencies or build step required.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Steer | Left / Right or A / D | Swipe horizontally or tap the arrows |
| Nitro | Hold Space | Hold the lightning button |
| Pause or resume | P | Tap pause or Resume |

Acceleration is automatic. Release nitro to recharge. The minimap shows approaching vehicles. Each collision costs a life. Unlock Glacier at 500 m and Solar at 1,500 m in a single run. Best distance and car selection are stored locally when browser storage is available.

Tap HD to switch to Eco mode for lower rendering resolution and fewer effects. The game can also switch automatically when rendering slows down.

## Publish with GitHub Pages

Place index.html, game.js and README.md in the repository root. In Settings → Pages, select Deploy from a branch, choose main and / (root), then save. Open the published URL shown in Pages when deployment finishes.

## Source

- `index.html` contains the game interface and responsive styles.
- `game.js` handles drawing, input, audio, traffic, scoring and collision detection.
