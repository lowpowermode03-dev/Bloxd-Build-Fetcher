export const id = 87;
export const ids = [87];
export const modules = {
  42725: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      InGameUi: () => XI.b,
      JoinWaitPrewarm: () => aI.e,
      LobbyLeaderboard: () => KI.d,
      loadCharacterCustomisationUI: () => AI.loadCharacterCustomisationUI,
      loadCharacterPreview: () => AI.loadCharacterPreview,
      loadGameAheadOfCode: () => AI.loadGameAheadOfCode,
      matchmakeAndPlay: () => AI.matchmakeAndPlay,
      matchmakeForAhead: () => AI.matchmakeForAhead,
      setUpGame: () => AI.setUpGame
    });
    var AI = eI(42074),
      XI = eI(42131),
      aI = eI(42720),
      KI = eI(42704)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);