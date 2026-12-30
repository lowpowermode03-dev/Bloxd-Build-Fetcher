export const id = 89;
export const ids = [89];
export const modules = {
  43492: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      InGameUi: () => xm.d,
      JoinWaitPrewarm: () => Am.e,
      LobbyLeaderboard: () => Dm.c,
      loadCharacterCustomisationUI: () => dm.loadCharacterCustomisationUI,
      loadCharacterPreview: () => dm.loadCharacterPreview,
      loadGameAheadOfCode: () => dm.loadGameAheadOfCode,
      matchmakeAndPlay: () => dm.matchmakeAndPlay,
      matchmakeForAhead: () => dm.matchmakeForAhead,
      setUpGame: () => dm.setUpGame
    });
    var dm = Um(43011),
      xm = Um(43062),
      Am = Um(43489),
      Dm = Um(43473)
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);