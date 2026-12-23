export const id = 87;
export const ids = [87];
export const modules = {
  42707: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      InGameUi: () => iV.b,
      JoinWaitPrewarm: () => lV.e,
      LobbyLeaderboard: () => fV.d,
      loadCharacterCustomisationUI: () => kV.loadCharacterCustomisationUI,
      loadCharacterPreview: () => kV.loadCharacterPreview,
      loadGameAheadOfCode: () => kV.loadGameAheadOfCode,
      matchmakeAndPlay: () => kV.matchmakeAndPlay,
      matchmakeForAhead: () => kV.matchmakeForAhead,
      setUpGame: () => kV.setUpGame
    });
    var kV = FV(42085),
      iV = FV(42156),
      lV = FV(42699),
      fV = FV(42686)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);