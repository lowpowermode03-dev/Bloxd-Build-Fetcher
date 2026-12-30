export const id = 161;
export const ids = [161];
export const modules = {
  8845: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      f: () => AK
    });
    var pK = iK(1505),
      aK = iK(2018);
    async function AK(KK, wK) {
      try {
        return await aK.e.getGame(KK, wK, !0)
      } catch (iK) {
        if ((0, aK.f)(iK)) throw iK;
        return console.error("Failed to get game, asking again", iK), await aK.e.getGame(KK, wK, !0)
      }
    }
    async function XK(KK) {
      const wK = await fetch(`${pK.clientSideServerUrls.s3Url}/${KK}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === wK.status || 403 === wK.status) return null;
      if (!wK.ok) throw new Error(`Failed to download the texture pack (${wK.status})`);
      return await wK.json()
    }
  },
  44878: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      gamePackSource: () => aK
    });
    var pK = iK(8845);

    function aK(KK) {
      return {
        packKey: async wK => (await (0, pK.f)(KK, wK)).customTexturePackKey,
        fetchPack: pK.b
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);