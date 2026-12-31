# Demo

Games to play in the browser: **https://kibantony.github.io/demo/**

GitHub Pages serves this repository as it is, from the root of `main`. There is no build step, and a push is live a minute or two later.

| | |
|---|---|
| `index.html` | the page where you pick a game |
| `irgendwo/` | the built game, at [/demo/irgendwo/](https://kibantony.github.io/demo/irgendwo/) |
| `jedentag/` | the built game, at [/demo/jedentag/](https://kibantony.github.io/demo/jedentag/) |
| `update-irgendwo.mjs` | puts a new build of Irgendwo into `irgendwo/` |
| `art/` | each game's poster and logo, and the link preview picture |

## Update Irgendwo
Run `npm run build` in the game's own repository, then `node update-irgendwo.mjs <path to its dist folder>` here, then commit and push. The script replaces everything in `irgendwo/` and stores the model files compressed, about 120 MB in place of 440. Each update adds what changed in them to this repository for good, and GitHub Pages allows a site of 1 GB and about 100 GB of downloads a month.

## Update Jedentag
Run `npx tsc --noEmit && npx vite build --base=./` in the game's own repository, replace everything in `jedentag/` here with the contents of its `dist/`, then commit and push.

## Add a game
1. Put the built game in its own folder, with an `index.html`. Its files must load from relative paths (in Vite, `base: './'`).
2. Put a landscape picture in `art/<game>/`.
3. In `index.html`, copy the `<li>` block and change the link, picture, name and text. The name can be plain text in place of a logo. Drop `data-needs="webgpu"` if the game doesn't use WebGPU.

One game fills the screen, and more share it side by side.

This repository is public, so only built games belong here. The font is Archivo, under the [SIL Open Font License](fonts/OFL.txt).
