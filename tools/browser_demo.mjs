// demo.cpp G_PlaybackDemo, single-player path when G_OpenDemoRead finds no EDM.
// Keep the RECHECK loop and use the actual menu state in g_player.
export async function G_PlaybackDemo(api) {
  const {cells:c,screen,player,menu,background,demo,controls}=api;
  const modeMenu=1,modeDemo=2,modeGame=4;
  demo.Demo_SetAllClocks(0);
  if (c.ready2send().value) return 0;
  if (!c.g_demo_playFirstFlag().value) c.g_demo_profile().value=0;
  const ud=c.ud().value;
  recheck: for (;;) {
    if (c.g_demo_playFirstFlag().value) c.g_demo_playFirstFlag().value=0;
    else if (c.g_demo_exitAfter().value) return api.exit();
    const index=c.myconnectindex().value;
    const ps=player(index);
    c.pub().value=c.pus().value=1;
    screen.renderFlushPerms();
    if (c.g_netServer().value || ud.multimode>=2) throw Error('Multiplayer menu not linked');
    if (demo.G_OpenDemoRead(c.g_whichDemo().value)) throw Error('Recorded demo playback requires snapshot simulation');
    ud.recstat=0;
    ps.gm &= ~modeDemo;
    if (c.g_whichDemo().value>1) {
      c.g_whichDemo().value=1;
      continue recheck;
    }
    await screen.fadepal(0,0,0,0,252,28);
    screen.P_SetGamePalette(ps,0,1);
    background.G_DrawBackground();
    await menu.M_DisplayMenus();
    await screen.videoNextPage();
    await screen.fadepal(0,0,0,252,0,-28);
    ud.reccnt=0;
    screen.FX_StopAllSounds(true);
    screen.S_ClearSoundLocks();
    controls.Menu_Open(index);
    c.ready2send().value=0;
    screen.I_ClearAllInput();
    for (;;) {
      if (screen.engineFPSLimit(!!(ps.gm&modeMenu))) {
        menu.handleLocalMenuKeys();
        background.G_DrawBackground();
        if (ps.gm&modeMenu) await menu.M_DisplayMenus();
        if (ps.fta) throw Error('G_PrintGameQuotes requires the message renderer');
        if (ud.last_camsprite!==ud.camerasprite) ud.last_camsprite=ud.camerasprite;
        await screen.videoNextPage();
        if (ps.gm&modeMenu && api.presented) await api.presented();
      }
      await screen.gameHandleEvents();
      if (player(index).gm===modeGame) return 0;
    }
  }
}
