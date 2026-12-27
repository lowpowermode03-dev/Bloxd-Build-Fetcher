export const id = 88;
export const ids = [88];
export const modules = {
  43265: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      InGameUi: () => sZ.c,
      JoinWaitPrewarm: () => GZ.d,
      LobbyLeaderboard: () => pZ.d,
      loadCharacterCustomisationUI: () => aZ.loadCharacterCustomisationUI,
      loadCharacterPreview: () => aZ.loadCharacterPreview,
      loadGameAheadOfCode: () => aZ.loadGameAheadOfCode,
      matchmakeAndPlay: () => aZ.matchmakeAndPlay,
      matchmakeForAhead: () => aZ.matchmakeForAhead,
      setUpGame: () => aZ.setUpGame
    });
    var aZ = QZ(42718),
      sZ = QZ(42784),
      GZ = QZ(43261),
      pZ = QZ(43242)
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);