export const id = 87;
export const ids = [87];
export const modules = {
  42312: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      InGameUi: () => OE.b,
      JoinWaitPrewarm: () => pE.c,
      LobbyLeaderboard: () => lE.b,
      loadCharacterCustomisationUI: () => uE.loadCharacterCustomisationUI,
      loadCharacterPreview: () => uE.loadCharacterPreview,
      loadGameAheadOfCode: () => uE.loadGameAheadOfCode,
      matchmakeAndPlay: () => uE.matchmakeAndPlay,
      matchmakeForAhead: () => uE.matchmakeForAhead,
      setUpGame: () => uE.setUpGame
    });
    var uE = XE(41672),
      OE = XE(41734),
      pE = XE(42308),
      lE = XE(42297)
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);