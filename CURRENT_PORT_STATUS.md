# Current EDuke32 JavaScript port status — December 22, 2026

The original Build engine renders a raw E1L1 scene in Chromium through readable JavaScript. **Original `app_main`, game menus and playable simulation have not been verified. A playable `dist/index.html` has not been produced.** The strict release gate continues to reject delivery.

The December 17 entry probe lowers `app_main` and reports 22 direct unresolved references, down from 26 on December 13. The configuration writer and three console callbacks have gained original JavaScript providers. The bounded 18-query probe still leaves transitive dependencies unresolved. [Current application link probe](reports/dec17-app-main-link.json)

## Sprite and console rendering

The original `rotatesprite_`, `dorotatesprite`, `dukeConsolePrintChar`, `dukeConsolePrintString`, and `dukeConsolePrintCursor` now link with verified tile storage and callable identities. The linker selects the original OSD `ClockTicks` class factory already used by the global clocks, and the refreshed sprite renderer passed in Chromium. It changed 234 indexed pixels for an upright sprite and 164 for a rotated sprite, respected the clip bounds and left pixels unchanged for two invisible draws. The console probe also passed after the original byte-buffer membership check in `OSD_GetShadePal` began comparing verified LP64 data addresses. The character, string and visible cursor changed 52, 105 and 80 indexed pixels respectively. [Sprite renderer probe](work/verify_original_rotated_sprite_frame.py) · [Console browser evidence](reports/dec16-original-console-sprite-frame.json)

Compiler regressions for ABI-backed boolean fields and array-row decay into variadic calls passed, preparing the menu input and console command registration paths. The original controller native oracle now passes 27 sequential cases and 648 values. The original nine-axis array and private 20-byte input state have now been migrated in place using current Clang layouts and one original initializer each. Chromium verification awaits controller function linkage. [Controller storage proof](reports/dec22-controller-storage.json)

Seven newly linked original menu tables passed Chromium tests for all 463 entries, including two- and three-dimensional record arrays, zero initialization and write-through at the original 48-byte stride. Original VM logging and source SDL audio callback fixtures also pass. [Menu table browser evidence](reports/dec22-original-expanded-menu-tables.json)

The latest VM compiler retry lowers the original event wrappers and discovers the original CON interpreter. Strict fragment linking rejects the two vector specialization factories used by the original dummy sprite and actor storage. The event/deletion cycle and the interpreter’s 84 direct unresolved references remain open. [Grouped recovery commands](work/dec22-vm-direct-dependency-commands.json) [Current VM frontier](factory-output/source-first/browser-classic/reports/frontier-source_duke3d_src_gameexec.cpp.json)

Original `G_DoInterpolations` and classic `G_InterpolateLights` now link. Their geometry-only browser probe passed 72 native C++ state snapshots, including nested interpolation restoration. Conveyor interpolation still requires the original vector-specialization constructor contracts. [Interpolation browser evidence](reports/dec17-original-actor-interpolation.json)

## Locale selection

The seven original locale functions now run through the production browser modules. Five native C++ state comparisons matched in Node and Chromium, including UTF-8 lookup, key pointer identity through map growth, and mapping replacement. The browser C ABI returns `strdup` allocations as bounded pointers into the original heap. The original `CONFIG_WriteSetup(1)` startup call also links and saved seven original configuration values which the original settings parser read back in Node and Chromium. [Original locale parity test](work/verify_original_locale.py) · [Configuration write test](work/verify_original_setup_write.py)

## Audio completion queue

The original `S_Callback` now runs in Chromium. All 300 native C++ comparisons matched the queue contents, including wraparound, music callback rejection, and 64-bit argument narrowing. Both original atomic indexes retain one address each. Audio startup and playback still require their original mixer and driver providers. [Original audio callback parity](reports/dec15-original-sound-queue.json)

## Menu input and level pointer storage

Chromium executed original `Menu_Open`. It set the menu flag, preserved all other player bytes, and cleared the pressed key. The original 7 × 64 level-name array now uses one contiguous LP64 allocation. Native parity and a browser read of the original storage verified row aliases, zero initialization, and pointer identity. [Menu input](reports/dec04-original-menu-open.json) [Native array parity](reports/dec04-menu-pointer-array-parity.json)

Clang now attests inferred enum storage against the original translation unit and target options, including enums first used by dependencies discovered later in the compile. The native regression passed 256 short-enum cases and checked adjacent bytes in both original record arguments. `Menu_Init` lowers and exposes unresolved menu entries and helpers. `Menu_Change` also lowers and still needs its menu lookup, transition helpers and state providers. [Menu initialization probe](reports/dec07-menu-init-enum-frontier.json) [Menu transition probe](reports/dec07-menu-change-enum-frontier.json)

Chromium verified the original logo-flags callback with default and CON-defined values. The three original new-game link arrays now use contiguous storage verified by Clang and share bytes with their indexed record views. Chromium checked zero initialization, signed link IDs, unsigned animation values, field offsets and row aliasing for all three ranks. The strict release check still fails because the offline original game page is missing. [Browser menu storage](reports/dec07-original-menu-link-storage.json) [Storage migration](reports/dec07-menu-link-storage.json) [Release gate](reports/dec13-current-gameplay-gate.json)

A refreshed December 22 `npm run audit:active-imports` passes and resolves 30,442 imports and re-exports across 303 active modules. This checks the emitted JavaScript graph. Original startup closure is reported separately. [Active module audit](reports/dec13-active-browser-imports.json)

The original engine allocator and `enginePreInit` passed a fresh Chromium run, including all 65,532 divider records. The current focused compiler probe lowers both original menu entry points and identifies 36 direct unresolved providers for `Menu_Init` and eight for `Menu_Change` under that query budget. Static source relocations now accept Clang-proven enum indices into original arrays. The 1,026-value native parity test covers pointer identity and writes through the shared label rows. [Engine startup](reports/dec07-engine-startup.json) [Menu compiler probe](reports/dec07-menus-current-frontier.json) [Static relocation regression](tests/source_factory/verify_sourcefirst_static_relocations.py)

The original renderer also loaded E1L1 from the supplied GRP and rendered a 640 × 480 frame in Chromium with zero page errors. The probe starts the Build engine directly at the map coordinates. [E1L1 render trace](reports/dec13-original-e1l1-render-summary.json)

The compiler now discovers the original header methods needed by static aggregate tables, including records whose fields use inferred enum storage. Four private menu records now have Clang-verified byte layouts and share the existing address factories in their original translation unit. Chromium checked each initial value and wrote through the private address to the original record. The linker verified that these addresses stay within their owning translation unit. [Storage migration](reports/dec13-menu-private-address-storage.json) [Chromium results](reports/dec13-original-menu-private-addresses.json) [Native static table test](tests/source_factory/verify_sourcefirst_header_record_project.py)

The original cheat-menu records, pointer table, enter-cheat entry and header class now link. Chromium verified 21 original label and link addresses, the initial pointer-table contents and 126 calls to the original entry layout methods. [Strict link results](reports/dec13-menu-entries-link.json) [Chromium table results](reports/dec13-original-cheat-menu-entries.json)

The next `Menu_Init` attempt reported 28 unresolved references and three additional rejected private addresses used by its entry templates. The compiler can now share a private record containing fixed pointer arrays across fragments of its original unit. Native and Chromium agreed in 256 cases, and the linker rejected foreign units and overlapping or malformed layouts. [Menu initialization probe](reports/dec13-menu-init-link.json) [Private pointer-array parity](reports/dec13-private-pointer-array-parity.json)

The three private addresses from that retry are now available, along with the shareware episode link. Chromium verified the two episode IDs and their animation fields, the shareware link, and both original keyboard pointer slots. The keyboard template still uses its original initializer and allocation. [Episode address migration](reports/dec13-episode-private-address-storage.json) [Keyboard address proof](reports/dec13-keyboard-template-private-address.json) [Chromium results](reports/dec13-original-cheat-menu-entries.json)

The subsequent strict link installed seven original definitions. Chromium verified the four template pointers and the initial bytes and native strides of all 80 episode, keyboard and chat-macro entries. The same link still reports 27 unresolved references for `Menu_Init`. [Current menu link](reports/dec13-menu-init-current-link.json) [Chromium table verification](reports/dec13-original-menu-initialization-tables.json)

The first `ReadSaveGameHeaders` probe lowered the public function and stopped inside `ReadSaveGameHeaders_Internal` at Clang's selected `menusave_t::operator=`. The compiler now supports Clang-proven trivial assignment into existing pointer-free records. It copies the original member spans and the full storage of nested unions without invoking constructors. Node and Chromium each matched 256 native runs for this case. [Save-header link probe](reports/dec13-save-headers-link.json) [Native and browser regression](tests/source_factory/verify_sourcefirst_scoped_packed_assignment.py)

Chromium then reached the original save enumeration and exposed a method dispatch failure on an indexed record. The compiler now uses the Clang-selected method when an array subscript borrows an existing native record. The native comparison exercises the indexed method call and the following assignment together. [Native and browser regression](tests/source_factory/verify_sourcefirst_scoped_packed_assignment.py)

The original `ReadSaveGameHeaders` now links and executes in Chromium. The browser test verified enumeration of an empty filesystem, then read two current-format headers through the original filesystem calls and checked the resulting original 296-byte save-menu records. Gameplay save and load still require a playable application build. [Save-header link](reports/dec13-save-headers-method-link.json) [Browser save enumeration](reports/dec13-original-save-headers-browser.json)

## December 4 startup logging and sound cache

The December 4 `app_main` probe reported 27 direct unresolved references, down from 29. Chromium ran the original `engineSetLogFile`, replaced the existing engine callback, applied its original verbosity cutoff, and verified both the VFS log and original console text. The original `cacheAllSounds` read `PISTOL.VOC` and `KICKHIT.VOC` byte-for-byte from the supplied GRP and retained the original cached pointers on a second pass. [Startup probe](reports/dec04-app-main-after-log-and-sound.json) [Logging evidence](reports/dec04-original-engine-log-file.json) [Sound cache evidence](reports/dec04-original-sound-cache.json) [Remaining sound startup dependencies](reports/dec04-sound-startup-frontier.json)

Clang's original MIDI retry labels now lower to a structured JavaScript loop that preserves the branch-entry effects. The lexical jump regression compared 8,192 values with the native fixture in both Node and Chromium. Original `MUSIC_Init` now lowers and still awaits the MIDI driver dispatch and selected driver state. [Native parity](reports/dec04-retry-branch-parity.json) [Music startup dependencies](reports/dec04-music-init-retry-frontier.json)

## December 4 CON and player state

The compiler follows Clang's selected C `time` declaration and keeps its signed 64-bit output in the original stack object for `localtime`. The original `G_GetTimeDate` now links and returns all eight fields in Chromium. The same probe ran both user-map selectors on separate game and menu state, exercised both space-sector checks, and verified the original player's kill count, inventory priority and palette changes in their original storage. [Chromium results](reports/dec04-original-gameexec-player.json) [Reproduction test](work/verify_original_gameexec_player.py)

A fresh 18-query compile lowers `app_main` and finds 29 direct unresolved references, down from 31 after linking `G_SetupCheats` and `gameHandleEvents`. The remaining direct references include configuration, CON event dispatch, menus, room drawing, audio startup and saves. The dependency query budget was exhausted, so transitive blockers extend beyond this list. The strict browser check still fails because the original game HTML is absent. [Startup probe](reports/dec04-current-app-main-frontier.json) [Gameplay gate](reports/dec04-current-gameplay-gate.json)

The current build again ran original engine initialization, loaded E1L1 and rendered the original 640 × 480 room frame in Chromium with zero page errors. The renderer probe enters the engine directly at the map start. [Engine and rendering trace](reports/dec04-e1l1-component-evidence.json)

The locale providers used by configuration and menus still require Clang's `value_type` layout for the original C++ map iterators and pointer aliasing for `LocaleCharWrapper_t`. The launcher handoff now includes the evidence linked from this status page and skips obsolete private-storage backups during import traversal. [Locale provider probe](reports/dec04-locale-provider-frontier.json)

## December 4 SDL event pump and timer

The original resize record now has a private address export. The upgrade checks both compiler-emitted constructor variants and retains the existing address factory, object and bytes. The original `G_SetupCheats` also links and passed execution checks for the Duke, NAM and WWII GI branches. [Resize ownership proof](reports/dec04-sdl-resize-storage.json) [Original cheat setup](reports/dec04-original-cheat-setup.json)

The browser C adapter now returns the named quotient and remainder fields used by the original timer. After this correction, Chromium ran the original event pump with an empty queue. The compiler now recovers the byte layout of the original SDL event union, including the signed and unsigned enum fields in its nested records. The SDL adapter can write into bounded source storage. [Strict release check](reports/dec04-canonical-release-acceptance.json)

The original `gameHandleEvents` now runs in Chromium. The probe verified the pending-key check, the original Build A-key press and release, and the resize from an 801 × 601 event to an 800 × 600 window. The existing resize record retained its identity and was cleared after the mode change. The browser keeps its borrowed SDL surface and format valid while replacing the pixel buffer. No page errors were observed. `app_main`, the original menu, CON gameplay and `dist/index.html` remain open. [Chromium event trace](reports/dec04-sdl-event-pump-verified.json) [Game event linkage](reports/dec04-original-game-event-wrapper.json)

## December 3 startup and release checks

The original `P_SetupMiscInputSettings` and `PrintBuildInfo` now link and execute. The player routine writes only the expected three fields on the original player record. The logger reads the live timestamp from the original `rev.cpp`. The compiler now emits unique JavaScript identifiers for specialized C++ operator templates, with 600 native comparison cases passing. The LP64 POSIX adapter takes the original `timespec` lvalue and the original `idle` routine passes its Node timing checks. [Build information linkage](reports/dec03-original-build-info-link.json) [Input settings and timing test](work/verify_original_player_input_setup.mjs)

The fresh original `app_main` compile lowered the entry and identified 31 direct unresolved dependencies, down from 38 in the December 2 probe. The original community callback now links and dispatches through its original function pointer when enabled. The compiler now shares private byte records decorated by a proved template prototype. The regression passed 256 native comparisons in both Node and Chromium. The original SDL event pump still needs a verified private address for its resize record. A fresh compile exposes that address, but the saved owner uses an older aggregate runtime and the exact-byte upgrade rejected it. [Private storage parity](reports/dec03-private-template-storage-parity.json) The player reset routines both need the original CON event dispatcher. [Startup dependencies](reports/dec03-current-app-main-frontier.json) [SDL event dependencies](reports/dec03-sdl-handleevents-frontier.json) [Community callback link](reports/dec03-original-community-callback.json) [Player reset dependencies](reports/dec03-player-reset-vm-dependencies.json)

Chromium executed original engine startup, mounted the supplied GRP, loaded E1L1, and presented a 640 × 480 room frame with 97 colors and zero page errors. This probe calls the original engine directly. The release gates now read the configured classic-browser build and its reports by default. Startup closure, a complete current link, original gameplay, and the offline deliverable remain open. [Chromium frame trace](reports/dec03-original-e1l1-frame.json) [Classic browser release check](reports/dec03-canonical-release-acceptance.json)

## December 2 packed sprite interpolation storage

The compiler now runs the selected original constructors for packed static arrays in their owning bytes on first use. Delegating constructors preserve the receiver, and calls on the original packed subobject no longer impose standalone alignment. The installed EDuke32 sprite constructor placed and initialized `ClockTicks` at byte 36 of the original 52-byte record. The native-versus-Node and Chromium regression suite passed for full, filtered, and indirect compilation. Reproduce the original constructor check with `node work/verify_original_sprite_static_constructors.mjs`. [Chromium engine startup](reports/dec02-engine-after-packed-sprite-constructors.json)

The original renderer recompile advances past static array construction. It still stops at the later aggregate assignment in `dorotatesprite`, so `rotatesprite_` remains unlinked. Original menu-to-gameplay startup has yet to pass the release gate. [Renderer dependencies](reports/dec02-rotatesprite-after-packed-construction.json) [Release check](reports/dec02-release-after-packed-sprite-constructors.json)

## December 2 game startup providers

The current JavaScript checkpoint links and executes four more original functions called by `app_main`: sound lock cleanup and console width, height, and background clearing. The local checks covered both sound lock tables, 1,536 dimension cases, and exact framebuffer bounds. Chromium still passes original Build startup. [Runtime evidence](reports/dec02-browser-engine-after-console-callbacks.json)

The console text callbacks need `rotatesprite_`. The original renderer reaches a packed, function-static array in `dorotatesprite` whose nested `ClockTicks` class needs original layout, construction, and assignment semantics. The strict release gate still fails on unresolved startup and gameplay. [Renderer dependencies](reports/dec02-original-rotatesprite-frontier.json) [Release check](reports/dec02-release-after-console-callbacks.json)

## December 1 sound-first startup

Chromium still executes original Build startup without page errors. The sound-first import now constructs the original save state before the menu module has evaluated. The original save constructor and reset, four compiler regressions, and ten runtime tests passed. [Chromium startup](reports/dec01-browser-engine-after-menu-save-cycle.json) [Compiler regressions](reports/dec01-menu-save-cycle-regressions.json)

The original mixer stop path still requires verified VoiceNode layout and async task ownership, plus its lock wrappers. Sound cleanup also requires the original C++ atomic counter. The strict release check continues to fail before a playable browser build exists. [Mixer dependencies](reports/dec01-original-mixer-kill-frontier.json) [Release checks](reports/dec01-release-after-save-cycle.json)

## December 1 original actor storage

The original VM recompile accepts the actor array import. It continues to reject two header factories because the installed original `vec2<int>` and `vec3<int>` providers lack or differ from the method instantiations required by this translation unit. The event body also references original actor deletion and the Loguru error-context type and formatter. Both event entry points remain unlinked. [Original VM probe](reports/dec01-original-vm-event-frontier.json)

The original Build startup passed again in Chromium with no page errors. [Current engine startup](reports/dec01-browser-engine-after-player-lookup.json)

The compiler now attaches a consumer's original methods to a typed view of the owner's array bytes, with Clang dimensions, type, and nested layout checked before linking. Six targeted compiler regressions passed. The original 16,384-element actor array also passed a live check of its overlapping vector fields, original compiled addition, and pointer identity. [Compiler regressions](reports/dec01-shared-array-regressions.json) · [Original actor check](reports/dec01-original-actor-method-view.json) · [Release checks](reports/dec01-release-acceptance.json)

The original sprite deletion probe installed its event-presence check, shared deletion guard, and tracer class. Runtime checks covered all 164 event slots. The probe originally needed `A_FindPlayer`, `S_StopEnvSound`, and `VM_ExecuteEvent`. [Sprite deletion dependencies](reports/dec01-original-actor-deletion-frontier.json)

The original `A_FindPlayer` now links from the sector translation unit. Its single-player path passed 256 distance cases and accepted a null output pointer. The remaining known sprite deletion dependencies are `S_StopEnvSound` and `VM_ExecuteEvent`. [Player lookup linkage](reports/dec01-original-player-lookup-frontier.json) · [Runtime checks](reports/dec01-original-player-lookup-runtime.json)

## November 30 VM event snapshots

The compiler now copies a trivially copyable pointer-union record into nested native-layout storage and restores it to the original shared pointer slot. The save-and-restore fixture and the original union initializer fixture match native C++ in Node and Chromium. Seven focused compiler regressions passed across snapshot, union, and authored-copy cases. [Snapshot regressions](reports/nov30-vm-snapshot-regressions.json) · [Copy safety regressions](reports/nov30-copy-safety-regressions.json)

The original VM event body now lowers through its snapshot. The bounded probe still rejects three imports involving actor storage and vector factories. It also reports unresolved dependencies for actor deletion, the original Loguru error-context type and formatter, and the VM interpreter. The original Build startup passed again in Chromium. The strict release gate remains closed. [Original VM event probe](reports/nov30-original-vm-event-frontier.json) · [Engine startup](reports/nov30-engine-after-vm-copy.json) · [Release checks](reports/nov30-vm-copy-release-acceptance.json)

## November 25 VM state and original input

The compiler now initializes local records with an anonymous pointer union in the physical Clang field order. Both pointer names share the original slot, and the selected field must match Clang's type and declaration. The original joystick button, hat, and clear functions are installed. They matched 960 native C++ values separately in Node and Chromium. [Compiler regressions](reports/nov25-vm-pointer-union-regressions.json) · [Joystick parity](reports/nov25-original-joystick-parity.json)

The original `I_CheckAllInput` and `I_ClearAllInput` now link and pass browser checks for the keyboard queue, mouse buttons, and joystick buttons. The original Build startup also passes on these exact module bytes. The VM event entry proceeds past its pointer-union initializer and still fails during the byte-backed event state snapshot. The original event wrappers remain unlinked. [Input link](reports/nov25-original-combined-input-link.json) · [Verified engine startup](reports/nov25-engine-after-original-input.json) · [VM event frontier](reports/nov25-vm-event-after-union.json)

## November 25 startup callables and CON compiler

The original CON value parser now reads decimal and hexadecimal literals into live script storage in Chromium. The same test verifies original allocation relocation, four writer modes, bitmap flags, and the shared script cursor. Exact callable identities allow the parser to reuse the existing writer and allocator fragments. A separate original exit probe still blocks on the end screens, configuration and sound shutdown, and CON event execution. [Chromium script test](reports/nov25-con-script-writers-runtime.json) · [Exit dependencies](reports/nov25-original-exit-current.json)

The original startup module now has exact Clang identities for eight previously emitted private functions, including `G_Cleanup`, `G_FatalEngineInitError`, and the original allocation wrappers. The attestation verifies the archived producer and preserves the active JavaScript bytes. The original wrappers passed 128 allocation, reallocation, and cleanup cases in Node, preserving 8,256 bytes. The bounded CON probe lowers both `C_Compile` and `C_ParseCommand` and still requires original parser, configuration, and game exit providers. [Startup identities](reports/nov25-original-startup-callables.json) · [Runtime smoke test](reports/nov25-startup-helper-execution.json) · [CON frontier](reports/nov25-original-con-compiler-frontier.json)

The 18-query entry probe lowers the original `app_main` and `G_Startup`. It reports 39 direct unresolved names for the entry. The original fatal-error callback and allocator teardown now resolve inside that probe. `G_CompileScripts` has three direct unresolved names in the same run, `C_Compile`, `G_GameExit`, and `VM_OnEvent`. [Entry frontier](reports/nov25-entry-after-attestation.json) · [Strict release status](reports/nov25-current-release-acceptance.json)

The active modules also gained verified identities for the original CON parser and post-load palette callbacks. Four original token classifiers matched 1,280 native Clang outcomes in both Node and Chromium. Across successive 22-query probes, the direct unresolved names for `C_ParseCommand` dropped from 32 to six and those for `C_Compile` from 12 to three. The latest `C_Compile` dependencies are `C_ParseCommand`, `G_GameExit`, and `Gv_Init`. [Current CON frontier](reports/nov25-con-current-writer-frontier.json) · [Classifier parity](reports/nov25-original-con-token-classification.json)

The fragment installer and audit now detect the same native header storage under different JavaScript names. Three historical engine copies were consolidated through live re-exports, and the new CON duplicate was removed. The active partial graph passes both the duplicate-storage audit and the import audit. [Engine storage repair](reports/nov25-engine-header-storage-aliases.json) · [Address identity check](reports/nov25-engine-header-alias-runtime.json)

## November 24 original entry lowering checkpoint

The original game module imports directly in Chromium. The compiler now reconnects the Clang-selected `ClockTicks::operator int` conversion used by `app_main` and resolves static forward declarations through Clang's redeclaration chain. The latest 16-query diagnostic lowers the original entry and leaves **40 direct unresolved names**, down from 42 in the earlier probe. The original logging callback and game-button registration execute directly in Node. `G_Startup` awaits the original CON and error-handling dependencies. The strict release check still requires linked startup, game menus, playable simulation and the offline page. [Entry frontier](reports/nov24-app-main-private-redeclarations.json) · [Startup frontier](reports/nov24-original-entry-frontier.json) · [Helper execution](reports/nov24-original-entry-helper-execution.json)

## November 24 save descriptor startup checkpoint

The compiler now emits Clang-proven numeric extents for direct, type-derived array calls in static initializers. The original save descriptor uses its native 2,048-element count and retains its deferred pointer to `g_origins`. The address runtime now forms the address of typed scalar storage without reading the uninitialized value of `g_deleteQueueSize`. Sector-first Chromium loading passes and verifies both original descriptor addresses. Fresh engine startup also passes with no page exceptions. The original game, globals and savegame modules can each load first in a fresh Node runtime. [Native extent](reports/nov24-original-save-array-extent.json) · [Start order and tag checks](reports/nov24-original-sector-tags.json) · [Engine startup](reports/nov24-engine-after-save-initialization.json)

## November 24 storage and sector checkpoint

The active module audit now finds zero duplicate source storage and zero invalid imports. The original engine constant keeps a single address cell. Recompiling the original `G_Util_PtrToIdx2` replaced a historical savegame shard with a single active function and preserved its native relocation behavior across 40,960 compared words. The original player timer cell is linked. Four sector helpers link, with 4,096 native/Chromium values checked for the two sector tag queries. [Relocation parity](reports/nov24-original-script-relocation-full-parity.json) · [Sector parity](reports/nov24-original-sector-tags.json)

The latest completed bounded VM probe measured 89 unresolved names and two ABI rejections affecting four candidates before the timer and sector installs. The timer lowers but remains behind `G_UpdateScreenArea` and `videoCaptureScreen`. The normal engine-first browser startup test passes on the active modules. The two early reads exposed by sector-first import were fixed in the newer checkpoint above. [VM frontier](reports/nov24-vm-current-frontier.json) · [Timer frontier](reports/nov24-original-game-timer-frontier.json) · [Current engine verification](reports/nov24-current-engine-after-storage.json)

## November 24 scalar writer and angle helper

The active component includes the original `VM_SetStruct` and `G_GetAngleDelta`. Chromium matched the native C++ source on 768 scalar writes and 2,049 angle deltas. The writer test checks every byte, including adjacent bytes that must stay intact. The compiler also normalizes the switch expression and labels to their Clang integer types, including in recovered resume dispatches. Four targeted regressions pass. [Original function results](reports/nov24-original-vm-leaves.json) · [Compiler regressions](reports/nov24-switch-discriminant-regressions.json)

The bounded VM probe after installing both helpers reports **91 unresolved names**, down from 93. Its two rejected imports still require an actor alias and nested prototype proof and a compatible vec3 factory. It was measured before the subsequent scalar field compiler fix, which passes six targeted regressions. The original game entry point is still absent. [VM diagnostic](reports/nov24-vm-provider-frontier.json) · [Field and pointer regressions](reports/nov24-cast-field-regressions.json)

Opaque pointer casts used directly for scalar member access now preserve the original field offset through anonymous unions and structs. The compiler keeps the original object extent and alignment checks. Original `P_GetP`, `A_CheckEnemySprite` and the enemy tile flag helper link. Chromium matched native C++ on 512 original sprite queries, and all seven field and pointer regressions passed. [Sprite queries](reports/nov24-original-sprite-queries.json) · [Regressions](reports/nov24-anonymous-cast-regressions.json)

## November 23 shared-provider and integer-semantics checkpoint

Nineteen existing original helpers now have verified same-TU callable contracts; together with the ten CON operators, 29 calls bind through original Clang identity and implementation bytes. Typed readers were recompiled after fixing native 64-bit switch labels emitted as JavaScript Numbers. Shared constant lowering now substitutes only Clang-proven non-ODR integral uses; address and volatile uses retain storage dependencies.

- **13/13 targeted regressions pass**, including 3,072 native/Node and 3,072 Chromium constant values, and 4,096 native/Node and 4,096 Chromium switch values. [Results](reports/nov23-header-value-regressions.json)
- Original math/random and allocation wrappers pass **5,120 native/Chromium values** with zero allocation leaks. Allocation failure behavior is outside this successful-allocation test. [Results](reports/nov23-original-bulk-vm-helpers.json)
- Original array-size/value and scalar readers pass **588 native/Chromium values**, covering six array storage modes, both strides and six scalar modes. [Results](reports/nov23-original-vm-array-access.json)
- The same bounded VM probe now has **93 unresolved names and two ABI-rejected imports affecting five candidate definitions**. Thirteen original tile constants become native constant values. Original `A_Dodge` lowers but remains ABI-blocked; it is not counted as linked. [Frontier](reports/nov23-vm-provider-frontier.json)

The actor provider already has contiguous native storage. Its remaining mismatch is nested vector prototype requirements, not a missing actor buffer. Preserve storage; prove the actual consumer operations and required original vector methods before relaxing any projection contract. The separate vec3 factory also remains rejected. The prior checkpoint below is retained as history.

## November 23 compiler checkpoint

TU-private callable reuse is now implemented through Clang-selected mangling/type, original body/offset and full preprocessor fingerprints. Imports verify the exact defining implementation bytes and same-TU ownership. Ten targeted linker/compiler regressions pass, including 1,536 native/Node/Chromium values for mixed public/private overloads, shared statics, callback identity and separate TU state. All ten original CON arithmetic/division operators now bind in original VM callsites, reducing the same bounded probe from 136 to 126 unresolved references. No JavaScript implementation bytes changed. [Regression evidence](reports/nov23-tu-callable-regressions.json) · [Original callsite proof](reports/nov23-vm-tu-callable-closure.json)

The source control-flow pass now recognizes terminal case/default-label suffixes that break out of the same original switch. Eight targeted regressions pass, including 4,608 native/full/filtered Node/Chromium comparisons and rejection of nested-control/entered-storage transfers. Goto-local declarations now use the same JavaScript-safe spelling as their references, fixing the original C++ local named `var`. [Regression evidence](reports/nov23-switch-break-regressions.json)

Original `Gv_DivVar` is linked and passes **783 native/Chromium divisions / 3,132 checked values** across global, per-player, per-actor, int32, int16 and Q16 storage. Original `enginePreInit` initializes the divider tables. Defined nonzero division inputs are tested; full VM execution is not claimed. The existing nine arithmetic helpers still pass all 1,512 mutations after integration. [Division evidence](reports/nov23-original-con-division.json)

A newline-only header-witness mismatch from the previous checkpoint was repaired by reconstructing the exact previously attested CRLF bytes and matching the unchanged recorded SHA-256. Ownership/ABI checks remain enabled. Git already preserves raw bytes. [Restoration evidence](reports/nov23-header-witness-restoration.json)

## Verified current checkpoint

- **13/13 targeted compiler/linker regressions pass** on the latest November 23 compiler. The preceding TU-callable checkpoint passed 10/10 on its recorded inputs. The earlier switch checkpoint passed 8/8 tests and the November 19 checkpoint passed 20/20 under their recorded inputs; a new complete historical-suite run is not claimed. [Current results](reports/nov23-header-value-regressions.json) · [Earlier results](reports/nov19-final-shared-regressions.json)
- The original nine CON arithmetic helpers execute in Chromium and match **1,512 native mutations / 6,048 checked values** across global, per-player, per-actor, int32, int16, Q16 and raw-Q16 storage. The original 32-byte game-variable storage is checked. This is function-level verification; complete VM byte-storage parity and CON execution are not claimed. [Evidence](reports/nov19-original-con-variable-operators.json)
- The original fixed-point implementation unit links with 29 definitions and no blockers in that unit. Eight arithmetic/saturation functions match **4,192 native/Chromium values**. Original integer-to-fixed conversion separately matches 519 cases. [Arithmetic](reports/nov19-original-fix16-arithmetic.json) · [Conversion](reports/nov19-original-fix16-integer-conversion.json)
- The November 23 source modules run original allocator/engine initialization, GRP recognition/loading, ART/MAP loading, palettes, room/mask drawing, font initialization and presentation. The full renderer rerun has zero page exceptions and reproduces the E1L1 capture below. Its evidence records actual module/runtime hashes. [Current rendering proof](reports/nov23-original-text-startup-frame.json)
- Original font initialization checks 1,536 mapping entries and six pointer identities; the original text parser matches 105 native cases. Original user-map lookup matches native C++ in 36 Chromium cases with the original 2,036-byte user_defs layout. [User-map query](reports/nov19-original-user-map-query.json)

![Original JavaScript Build renderer; raw E1L1 engine test, not gameplay](reports/evidence/nov23-original-text-startup.png)

## Implemented shared fixes

Authored copy/move operations invoke the original Clang-selected constructor bodies, preserving side effects, moved-from mutation and independent objects. Verified integer addresses can expose existing scalar class storage and original methods without running constructors. These borrowed views require exact native layouts, retain bounds checks, and do not authorize aggregate copying or unproven pointer-owning classes.

Incremental recovery reuses unchanged immutable header arrays, primitive constants and typedef constants after exact initializer/helper checks. Function refresh can preserve the original storage, untouched helpers and verified class factories; retained definitions that capture a replaced function are rejected. Targeted header selection avoids compiling unrelated inline bodies. Exact declaration joins retain body/type/overload checks while excluding source callers that cannot match.

## Open issues and next work

The earlier component audit had **zero invalid imports, 46 ambiguous ownership groups and two source units with duplicate-storage findings**. Both duplicate storage findings are repaired in the checkpoint above. These component results do not establish whole-program linkage. [Machine-readable issues and repair approach](reports/nov23-continuation-frontier.json)

1. Completed November 23: original `Gv_DivVar` same-switch control flow, JavaScript-safe local declarations, linking and native/Chromium division verification. Continue with shared ownership and VM closure below.
2. Roll out the verified TU-callable contract to remaining provider candidates. Refresh original functions with exact source/implementation proofs; handle immutable constants and template ODR identities separately. Do not add name-only aliases or duplicate state.
3. Resolve the original vec2/vec3 factory method/layout contracts. A real emitted provider must supply every required original method; anonymous-union/native-alias proofs must remain strict.
4. Repair existing duplicate header storage in engine.cpp and savegame.cpp, preserving one original address/cell and actual source initializers. The exact duplicates are in the issue report.
5. Refresh and close original `app_main` startup: script compilation, configuration/exit chains, menus and game state. Then integrate original yielding simulation, rendering, controls, audio/music, progression and saves.
6. Verify all selected units under one current compiler revision, the native game comparison, 60 seconds of actual gameplay and the self-contained offline player.

The classic profile selects **111 native units** and excludes desktop dialogs, enhanced rendering, multiplayer and optional codecs. All selected units were parsed previously; only 69 units currently have partial browser modules. This is not uniform current-revision JavaScript completion. Historical 156-unit inventories and export totals use different configurations/counting methods.

The latest November 23 VM probe passes source lowering but still has **93 unresolved names and two ABI-rejected imports affecting five candidate definitions**. The preceding 126-name provider inventory is historical; 29 current call bindings now verify. Prioritize original-provider refresh and exact constant identities before reimplementing existing helpers. This is a 32-query diagnostic, not a comprehensive whole-program count. The acceptance report still contains stale 113-unit attempt evidence with two excluded allocator units; configuration/build provenance must be reconciled. [Current VM frontier](reports/nov23-vm-provider-frontier.json) · [Strict acceptance](reports/nov23-current-release-acceptance.json)

Use [CONTINUE_HERE.md](CONTINUE_HERE.md) for exact commands and implementation locations. Preserve readable original game/Build JavaScript. Native WASM is permitted only for the approved low-level platform/audio utilities. No substitute engine, fake boot, success stubs or emulation. Verification stays local; checkpoint pushes use [skip ci]. Never publish GRPs, SDKs, caches or asset-bearing HTML.
