export const id = 88;
export const ids = [88];
export const modules = {
  42781: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      InGameUi: () => St.c,
      JoinWaitPrewarm: () => Nt.d,
      LobbyLeaderboard: () => gt.b,
      loadCharacterCustomisationUI: () => kt.loadCharacterCustomisationUI,
      loadCharacterPreview: () => kt.loadCharacterPreview,
      loadGameAheadOfCode: () => kt.loadGameAheadOfCode,
      matchmakeAndPlay: () => kt.matchmakeAndPlay,
      matchmakeForAhead: () => kt.matchmakeForAhead,
      setUpGame: () => kt.setUpGame
    });
    var kt = Bt(42269),
      St = Bt(42332),
      Nt = Bt(42778),
      gt = Bt(42765)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);