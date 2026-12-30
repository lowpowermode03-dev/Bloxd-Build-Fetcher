export const id = 161;
export const ids = [161];
export const modules = {
  8799: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      h: () => Am
    });
    var dm = Um(1478),
      xm = Um(1988);
    async function Am(mm, Hm) {
      try {
        return await xm.d.getGame(mm, Hm, !0)
      } catch (Um) {
        if ((0, xm.g)(Um)) throw Um;
        return console.error("Failed to get game, asking again", Um), await xm.d.getGame(mm, Hm, !0)
      }
    }
    async function Dm(mm) {
      const Hm = await fetch(`${dm.clientSideServerUrls.s3Url}/${mm}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Hm.status || 403 === Hm.status) return null;
      if (!Hm.ok) throw new Error(`Failed to download the texture pack (${Hm.status})`);
      return await Hm.json()
    }
  },
  45191: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      gamePackSource: () => xm
    });
    var dm = Um(8799);

    function xm(mm) {
      return {
        packKey: async Hm => (await (0, dm.h)(mm, Hm)).customTexturePackKey,
        fetchPack: dm.e
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);