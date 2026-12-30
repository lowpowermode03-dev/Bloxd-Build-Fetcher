export const id = 162;
export const ids = [162];
export const modules = {
  8782: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      i: () => kD
    });
    var cD = aD(1530),
      mD = aD(2062);
    async function kD(DD, ED) {
      try {
        return await mD.b.getGame(DD, ED, !0)
      } catch (aD) {
        if ((0, mD.c)(aD)) throw aD;
        return console.error("Failed to get game, asking again", aD), await mD.b.getGame(DD, ED, !0)
      }
    }
    async function TD(DD) {
      const ED = await fetch(`${cD.clientSideServerUrls.s3Url}/${DD}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ED.status || 403 === ED.status) return null;
      if (!ED.ok) throw new Error(`Failed to download the texture pack (${ED.status})`);
      return await ED.json()
    }
  },
  45230: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      gamePackSource: () => mD
    });
    var cD = aD(8782);

    function mD(DD) {
      return {
        packKey: async ED => (await (0, cD.i)(DD, ED)).customTexturePackKey,
        fetchPack: cD.e
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);