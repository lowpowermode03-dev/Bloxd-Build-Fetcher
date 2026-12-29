export const id = 89;
export const ids = [89];
export const modules = {
  43163: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      InGameUi: () => Vh.b,
      JoinWaitPrewarm: () => kh.b,
      LobbyLeaderboard: () => Oh.e,
      loadCharacterCustomisationUI: () => xh.loadCharacterCustomisationUI,
      loadCharacterPreview: () => xh.loadCharacterPreview,
      loadGameAheadOfCode: () => xh.loadGameAheadOfCode,
      matchmakeAndPlay: () => xh.matchmakeAndPlay,
      matchmakeForAhead: () => xh.matchmakeForAhead,
      setUpGame: () => xh.setUpGame
    });
    var xh = Bh(42689),
      Vh = Bh(42744),
      kh = Bh(43159),
      Oh = Bh(43144)
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);