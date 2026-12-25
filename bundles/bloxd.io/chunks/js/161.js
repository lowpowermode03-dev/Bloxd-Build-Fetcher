export const id = 161;
export const ids = [161];
export const modules = {
  8299: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Nt
    });
    var kt = Bt(1465),
      St = Bt(1960);
    async function Nt(tt, rt) {
      try {
        return await St.e.getGame(tt, rt, !0)
      } catch (Bt) {
        if ((0, St.i)(Bt)) throw Bt;
        return console.error("Failed to get game, asking again", Bt), await St.e.getGame(tt, rt, !0)
      }
    }
    async function gt(tt) {
      const rt = await fetch(`${kt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === rt.status || 403 === rt.status) return null;
      if (!rt.ok) throw new Error(`Failed to download the texture pack (${rt.status})`);
      return await rt.json()
    }
  },
  44392: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      gamePackSource: () => St
    });
    var kt = Bt(8299);

    function St(tt) {
      return {
        packKey: async rt => (await (0, kt.e)(tt, rt)).customTexturePackKey,
        fetchPack: kt.c
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);