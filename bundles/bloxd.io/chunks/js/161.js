export const id = 161;
export const ids = [161];
export const modules = {
  8588: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      e: () => kh
    });
    var xh = Bh(1473),
      Vh = Bh(1965);
    async function kh(hh, bh) {
      try {
        return await Vh.c.getGame(hh, bh, !0)
      } catch (Bh) {
        if ((0, Vh.f)(Bh)) throw Bh;
        return console.error("Failed to get game, asking again", Bh), await Vh.c.getGame(hh, bh, !0)
      }
    }
    async function Oh(hh) {
      const bh = await fetch(`${xh.clientSideServerUrls.s3Url}/${hh}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === bh.status || 403 === bh.status) return null;
      if (!bh.ok) throw new Error(`Failed to download the texture pack (${bh.status})`);
      return await bh.json()
    }
  },
  44861: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      gamePackSource: () => Vh
    });
    var xh = Bh(8588);

    function Vh(hh) {
      return {
        packKey: async bh => (await (0, xh.e)(hh, bh)).customTexturePackKey,
        fetchPack: xh.b
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);