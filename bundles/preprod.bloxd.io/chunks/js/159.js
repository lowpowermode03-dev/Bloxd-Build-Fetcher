export const id = 159;
export const ids = [159];
export const modules = {
  8101: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      c: () => lV
    });
    var kV = FV(1572),
      iV = FV(2019);
    async function lV(VV, GV) {
      try {
        return await iV.e.getGame(VV, GV, !0)
      } catch (FV) {
        if ((0, iV.f)(FV)) throw FV;
        return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
      }
    }
    async function fV(VV) {
      const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === GV.status || 403 === GV.status) return null;
      if (!GV.ok) throw new Error(`Failed to download the texture pack (${GV.status})`);
      return await GV.json()
    }
  },
  44358: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      gamePackSource: () => iV
    });
    var kV = FV(8101);

    function iV(VV) {
      return {
        packKey: async GV => (await (0, kV.c)(VV, GV)).customTexturePackKey,
        fetchPack: kV.b
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);