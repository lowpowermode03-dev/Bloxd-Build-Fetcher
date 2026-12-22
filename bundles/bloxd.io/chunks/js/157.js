export const id = 157;
export const ids = [157];
export const modules = {
  8023: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      g: () => ck
    });
    var Qk = Gk(1439),
      hk = Gk(1958);
    async function ck(kk, mk) {
      try {
        return await hk.b.getGame(kk, mk, !0)
      } catch (Gk) {
        if ((0, hk.f)(Gk)) throw Gk;
        return console.error("Failed to get game, asking again", Gk), await hk.b.getGame(kk, mk, !0)
      }
    }
    async function xk(kk) {
      const mk = await fetch(`${Qk.clientSideServerUrls.s3Url}/${kk}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === mk.status || 403 === mk.status) return null;
      if (!mk.ok) throw new Error(`Failed to download the texture pack (${mk.status})`);
      return await mk.json()
    }
  },
  44377: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      gamePackSource: () => hk
    });
    var Qk = Gk(8023);

    function hk(kk) {
      return {
        packKey: async mk => (await (0, Qk.g)(kk, mk)).customTexturePackKey,
        fetchPack: Qk.e
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);