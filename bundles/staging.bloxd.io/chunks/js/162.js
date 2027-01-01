export const id = 162;
export const ids = [162];
export const modules = {
  8921: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      i: () => cC
    });
    var IC = zC(1558),
      wC = zC(2052);
    async function cC(CC, FC) {
      try {
        return await wC.d.getGame(CC, FC, !0)
      } catch (zC) {
        if ((0, wC.e)(zC)) throw zC;
        return console.error("Failed to get game, asking again", zC), await wC.d.getGame(CC, FC, !0)
      }
    }
    async function gC(CC) {
      const FC = await fetch(`${IC.clientSideServerUrls.s3Url}/${CC}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === FC.status || 403 === FC.status) return null;
      if (!FC.ok) throw new Error(`Failed to download the texture pack (${FC.status})`);
      return await FC.json()
    }
  },
  45152: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      gamePackSource: () => wC
    });
    var IC = zC(8921);

    function wC(CC) {
      return {
        packKey: async FC => (await (0, IC.i)(CC, FC)).customTexturePackKey,
        fetchPack: IC.e
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);