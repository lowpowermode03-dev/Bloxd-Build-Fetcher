export const id = 89;
export const ids = [89];
export const modules = {
  43208: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      InGameUi: () => Kw.c,
      JoinWaitPrewarm: () => ow.c,
      LobbyLeaderboard: () => vw.d,
      loadCharacterCustomisationUI: () => sw.loadCharacterCustomisationUI,
      loadCharacterPreview: () => sw.loadCharacterPreview,
      loadGameAheadOfCode: () => sw.loadGameAheadOfCode,
      matchmakeAndPlay: () => sw.matchmakeAndPlay,
      matchmakeForAhead: () => sw.matchmakeForAhead,
      setUpGame: () => sw.setUpGame
    });
    var sw = xw(42727),
      Kw = xw(42789),
      ow = xw(43205),
      vw = xw(43187)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);