export const id = 89;
export const ids = [89];
export const modules = {
  43468: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      InGameUi: () => wC.d,
      JoinWaitPrewarm: () => cC.d,
      LobbyLeaderboard: () => gC.e,
      loadCharacterCustomisationUI: () => IC.loadCharacterCustomisationUI,
      loadCharacterPreview: () => IC.loadCharacterPreview,
      loadGameAheadOfCode: () => IC.loadGameAheadOfCode,
      matchmakeAndPlay: () => IC.matchmakeAndPlay,
      matchmakeForAhead: () => IC.matchmakeForAhead,
      setUpGame: () => IC.setUpGame
    });
    var IC = zC(42945),
      wC = zC(43014),
      cC = zC(43461),
      gC = zC(43440)
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);