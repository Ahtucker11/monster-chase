# Monster Chase!

Open `index.html` directly in a browser. Pick Enchanted Forest, Candy Land or Monster City. The monster runs by itself.

- Jump over rocks with Space, W or ↑. Tap again for a double jump.
- Hold S or ↓ to duck under trees. Use Jump and Hold to duck on a phone.
- Pause with P, Escape or the Pause button. A hit restarts your run while the laser keeps its progress.
- Use 1, 2 or 3 at the title screen to choose a course, or C to customize the monster.

Finish a course to bank your coins. Buy colors, hats, shoes, eyes and mouths in Customize. Your coins and choices stay in this browser when storage is available.

## Optional browser check

The game has no build step or runtime dependencies. To run the browser test with Node 22 and Google Chrome installed, use these commands in this folder.

```sh
npm install --no-save --no-package-lock playwright
node --test tests/play.cjs
```

For a manual check, try landscape and portrait, switch tabs during play, resume, then go back to the menu and start again.
