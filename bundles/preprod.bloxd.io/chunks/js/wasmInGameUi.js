export const id = 86;
export const ids = [86];
export const modules = {
  41725: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      evaluateInGameUi: () => OE
    });
    const uE = [() => XE(41732)];
    async function OE(EE) {
      for (const XE of uE) await EE(), XE();
      await EE();
      const mE = XE(41734).b;
      return await EE(), {
        InGameUi: mE,
        LobbyLeaderboard: XE(42297).b,
        JoinWaitPrewarm: XE(42308).c
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);