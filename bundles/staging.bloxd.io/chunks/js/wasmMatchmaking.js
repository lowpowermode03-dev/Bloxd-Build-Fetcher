export const id = 88;
export const ids = [88];
export const modules = {
  42701: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      InGameUi: () => Ri.e,
      JoinWaitPrewarm: () => Wi.d,
      LobbyLeaderboard: () => mi.c,
      loadCharacterCustomisationUI: () => ei.loadCharacterCustomisationUI,
      loadCharacterPreview: () => ei.loadCharacterPreview,
      loadGameAheadOfCode: () => ei.loadGameAheadOfCode,
      matchmakeAndPlay: () => ei.matchmakeAndPlay,
      matchmakeForAhead: () => ei.matchmakeForAhead,
      setUpGame: () => ei.setUpGame
    });
    var ei = Ui(42182),
      Ri = Ui(42255),
      Wi = Ui(42697),
      mi = Ui(42676)
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);