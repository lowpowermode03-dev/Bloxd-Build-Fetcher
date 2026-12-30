export const id = 161;
export const ids = [161];
export const modules = {
  8724: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      f: () => ow
    });
    var sw = xw(1584),
      Kw = xw(2100);
    async function ow(ww, dw) {
      try {
        return await Kw.d.getGame(ww, dw, !0)
      } catch (xw) {
        if ((0, Kw.g)(xw)) throw xw;
        return console.error("Failed to get game, asking again", xw), await Kw.d.getGame(ww, dw, !0)
      }
    }
    async function vw(ww) {
      const dw = await fetch(`${sw.clientSideServerUrls.s3Url}/${ww}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === dw.status || 403 === dw.status) return null;
      if (!dw.ok) throw new Error(`Failed to download the texture pack (${dw.status})`);
      return await dw.json()
    }
  },
  44920: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      gamePackSource: () => Kw
    });
    var sw = xw(8724);

    function Kw(ww) {
      return {
        packKey: async dw => (await (0, sw.f)(ww, dw)).customTexturePackKey,
        fetchPack: sw.e
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);