export const id = 89;
export const ids = [89];
export const modules = {
  43481: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      InGameUi: () => mD.e,
      JoinWaitPrewarm: () => kD.b,
      LobbyLeaderboard: () => TD.d,
      loadCharacterCustomisationUI: () => cD.loadCharacterCustomisationUI,
      loadCharacterPreview: () => cD.loadCharacterPreview,
      loadGameAheadOfCode: () => cD.loadGameAheadOfCode,
      matchmakeAndPlay: () => cD.matchmakeAndPlay,
      matchmakeForAhead: () => cD.matchmakeForAhead,
      setUpGame: () => cD.setUpGame
    });
    var cD = aD(42957),
      mD = aD(43016),
      kD = aD(43477),
      TD = aD(43465)
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);