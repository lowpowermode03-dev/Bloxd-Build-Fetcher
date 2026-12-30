export const id = 89;
export const ids = [89];
export const modules = {
  43139: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      InGameUi: () => Xm.b,
      JoinWaitPrewarm: () => Om.b,
      LobbyLeaderboard: () => nm.b,
      loadCharacterCustomisationUI: () => am.loadCharacterCustomisationUI,
      loadCharacterPreview: () => am.loadCharacterPreview,
      loadGameAheadOfCode: () => am.loadGameAheadOfCode,
      matchmakeAndPlay: () => am.matchmakeAndPlay,
      matchmakeForAhead: () => am.matchmakeForAhead,
      setUpGame: () => am.setUpGame
    });
    var am = Qm(42569),
      Xm = Qm(42647),
      Om = Qm(43133),
      nm = Qm(43106)
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);