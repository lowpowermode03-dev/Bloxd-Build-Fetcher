export const id = 87;
export const ids = [87];
export const modules = {
  42741: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      InGameUi: () => hk.e,
      JoinWaitPrewarm: () => ck.d,
      LobbyLeaderboard: () => xk.b,
      loadCharacterCustomisationUI: () => Qk.loadCharacterCustomisationUI,
      loadCharacterPreview: () => Qk.loadCharacterPreview,
      loadGameAheadOfCode: () => Qk.loadGameAheadOfCode,
      matchmakeAndPlay: () => Qk.matchmakeAndPlay,
      matchmakeForAhead: () => Qk.matchmakeForAhead,
      setUpGame: () => Qk.setUpGame
    });
    var Qk = Gk(42067),
      hk = Gk(42120),
      ck = Gk(42738),
      xk = Gk(42719)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);