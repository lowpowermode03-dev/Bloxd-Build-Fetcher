export const id = 87;
export const ids = [87];
export const modules = {
  42821: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      InGameUi: () => VF.b,
      JoinWaitPrewarm: () => UF.b,
      LobbyLeaderboard: () => ZF.e,
      loadCharacterCustomisationUI: () => EF.loadCharacterCustomisationUI,
      loadCharacterPreview: () => EF.loadCharacterPreview,
      loadGameAheadOfCode: () => EF.loadGameAheadOfCode,
      matchmakeAndPlay: () => EF.matchmakeAndPlay,
      matchmakeForAhead: () => EF.matchmakeForAhead,
      setUpGame: () => EF.setUpGame
    });
    var EF = yF(42192),
      VF = yF(42250),
      UF = yF(42819),
      ZF = yF(42806)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);