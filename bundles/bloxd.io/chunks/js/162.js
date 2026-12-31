export const id = 162;
export const ids = [162];
export const modules = {
  8878: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      f: () => XU
    });
    var EU = aU(1577),
      cU = aU(2056);
    async function XU(UU, pU) {
      try {
        return await cU.e.getGame(UU, pU, !0)
      } catch (aU) {
        if ((0, cU.i)(aU)) throw aU;
        return console.error("Failed to get game, asking again", aU), await cU.e.getGame(UU, pU, !0)
      }
    }
    async function dU(UU) {
      const pU = await fetch(`${EU.clientSideServerUrls.s3Url}/${UU}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === pU.status || 403 === pU.status) return null;
      if (!pU.ok) throw new Error(`Failed to download the texture pack (${pU.status})`);
      return await pU.json()
    }
  },
  45390: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      gamePackSource: () => cU
    });
    var EU = aU(8878);

    function cU(UU) {
      return {
        packKey: async pU => (await (0, EU.f)(UU, pU)).customTexturePackKey,
        fetchPack: EU.b
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);