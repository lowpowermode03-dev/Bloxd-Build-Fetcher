export const id = 162;
export const ids = [162];
export const modules = {
  8734: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      h: () => Om
    });
    var am = Qm(1485),
      Xm = Qm(1994);
    async function Om(mm, xm) {
      try {
        return await Xm.b.getGame(mm, xm, !0)
      } catch (Qm) {
        if ((0, Xm.c)(Qm)) throw Qm;
        return console.error("Failed to get game, asking again", Qm), await Xm.b.getGame(mm, xm, !0)
      }
    }
    async function nm(mm) {
      const xm = await fetch(`${am.clientSideServerUrls.s3Url}/${mm}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === xm.status || 403 === xm.status) return null;
      if (!xm.ok) throw new Error(`Failed to download the texture pack (${xm.status})`);
      return await xm.json()
    }
  },
  44803: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      gamePackSource: () => Xm
    });
    var am = Qm(8734);

    function Xm(mm) {
      return {
        packKey: async xm => (await (0, am.h)(mm, xm)).customTexturePackKey,
        fetchPack: am.e
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);