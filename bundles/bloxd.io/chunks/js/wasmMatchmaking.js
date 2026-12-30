export const id = 89;
export const ids = [89];
export const modules = {
  43164: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      InGameUi: () => aK.e,
      JoinWaitPrewarm: () => AK.d,
      LobbyLeaderboard: () => XK.b,
      loadCharacterCustomisationUI: () => pK.loadCharacterCustomisationUI,
      loadCharacterPreview: () => pK.loadCharacterPreview,
      loadGameAheadOfCode: () => pK.loadGameAheadOfCode,
      matchmakeAndPlay: () => pK.matchmakeAndPlay,
      matchmakeForAhead: () => pK.matchmakeForAhead,
      setUpGame: () => pK.setUpGame
    });
    var pK = iK(42644),
      aK = iK(42717),
      AK = iK(43155),
      XK = iK(43143)
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);