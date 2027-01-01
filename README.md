# EDuke32 readable JavaScript port

[December 30 startup handoff](HANDOFF_2026-12-30.md) and [latest offline Chromium trace](reports/browser-entry-run.json).

This project translates original EDuke32 game/Build C/C++ source into readable JavaScript and connects it to browser services. The first target is classic single-player gameplay. Original game/Build code stays JavaScript; approved low-level platform/audio utilities may use WASM.

**The JavaScript launcher now loads E1L1 from the menu in offline Chromium.** The [verified browser run](https://github.com/NullNRG/eduke32-readable-js/commit/0f24bbd) followed New Game, L.A. Meltdown and Let's Rock. All 325 sectors, 1,975 walls, 644 sprites and player start fields matched the GRP. Player preparation now completes. The [latest offline run](reports/browser-entry-run.json) completed G_SpawnAllSprites and prelevel on E1L1. Warp elevator alignment also returned. The 398-module build returned from map caching using the original Space shortcut, closed the menu, reset input and reached the first G_DrawRooms call. The renderer binding was added after that build. The world has not rendered and there is no verified playable dist/index.html.

To reproduce locally, follow the [startup instructions](HANDOFF_2026-12-30.md#reproduce). The generated test page at `work/browser-entry/index.html` takes a privately supplied GRP. Its startup trace is separate from the engine preview below.

- Original E1L1 GRP/ART/MAP loading, palettes, room/mask rendering, font initialization and presentation execute in Chromium with zero page exceptions.
- Chromium has executed the original keyboard and resize handler, CON date and space-sector helpers, and the player inventory and palette routines. The original CON arithmetic and division helpers pass native comparison tests.
- The current `app_main` probe leaves 27 direct references unresolved, including startup, CON events, menus, drawing, audio and saves. [Startup dependency report](reports/dec04-app-main-after-log-and-sound.json)

[Current status and evidence](CURRENT_PORT_STATUS.md) · [Continuation commands](CONTINUE_HERE.md) · [Release tracker](https://github.com/NullNRG/eduke32-readable-js/issues/2)

![Original JavaScript Build renderer, E1L1 map capture](reports/evidence/nov24-original-text-startup.png)

[Renderer evidence](reports/nov24-original-text-startup-frame.json) records the module hashes and browser trace. Run `npm run serve:project` and open the engine preview to load a local GRP and MAP.

## Build and development

Install dependencies and configure Clang using [BUILD_PORTABILITY.md](BUILD_PORTABILITY.md).
Then use:

```sh
npm ci
npm run serve:project
npm run verify:engine-startup
npm run recover:app-main
npm run compile:game
npm run test:recovery
```

The strict game build currently fails incomplete-game acceptance. The active
browser profile selects 111 original Make units and excludes desktop dialogs,
GTK, enhanced renderers, multiplayer, mimalloc, optional external codecs and ALSA.
GNU Make is required for source selection. Compilation and recovery share this
configuration and select the original GenericAllocator backend. Read
[BROWSER_SERVICES.md](BROWSER_SERVICES.md) for the pinned native-services SDK.
Original engine pre-initialization passes; original game startup and playable output
remain unfinished. Open `launch-project.cmd` on the configured Windows host or
visit http://127.0.0.1:8765/ after starting the service. The root launcher provides
an interactive original engine diagnostic, targeted app_main recovery, build,
test, acceptance, cleanup and private continuation packaging actions. Its Play
control requires gameplay evidence matching the exact built HTML. The launcher
is a local development interface; it is not a hosted playable game.

## Assets and publication

Game data is not included in this public repository. Supply your own `DUKE3D.GRP`
locally. Do not commit GRP archives or generated HTML containing embedded game data.
The public player will load a local GRP; local offline builds may embed it.

The original source archives and license notices are preserved. Downloaded
compilers, raw AST caches, old builds and large generated databases are excluded.
`python tools/project_workspace.py package --public` creates a source-only archive;
the existing private continuation package can include local game data.

GitHub Actions currently runs basic source/runtime checks. Deployment is disabled
until original startup, menu, level rendering and controlled gameplay pass.

Original dynamic-name initialization also executes in Node and Chromium, with 2,311 native comparison rows. Use `npm run serve:project -- --port 8766` to select an alternate launcher port. Full game startup and gameplay remain incomplete.
