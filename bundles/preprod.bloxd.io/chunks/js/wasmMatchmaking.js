export const id = 89;
export const ids = [89];
export const modules = {
  43710: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      InGameUi: () => cU.c,
      JoinWaitPrewarm: () => XU.d,
      LobbyLeaderboard: () => dU.e,
      loadCharacterCustomisationUI: () => EU.loadCharacterCustomisationUI,
      loadCharacterPreview: () => EU.loadCharacterPreview,
      loadGameAheadOfCode: () => EU.loadGameAheadOfCode,
      matchmakeAndPlay: () => EU.matchmakeAndPlay,
      matchmakeForAhead: () => EU.matchmakeForAhead,
      setUpGame: () => EU.setUpGame
    });
    var EU = aU(43214),
      cU = aU(43273),
      XU = aU(43708),
      dU = aU(43683)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);