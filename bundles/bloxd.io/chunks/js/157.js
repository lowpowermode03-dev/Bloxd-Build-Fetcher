export const id = 157;
export const ids = [157];
export const modules = {
  7897: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      h: () => aI
    });
    var AI = eI(1451),
      XI = eI(1905);
    async function aI(II, LI) {
      try {
        return await XI.b.getGame(II, LI, !0)
      } catch (eI) {
        if ((0, XI.c)(eI)) throw eI;
        return console.error("Failed to get game, asking again", eI), await XI.b.getGame(II, LI, !0)
      }
    }
    async function KI(II) {
      const LI = await fetch(`${AI.clientSideServerUrls.s3Url}/${II}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === LI.status || 403 === LI.status) return null;
      if (!LI.ok) throw new Error(`Failed to download the texture pack (${LI.status})`);
      return await LI.json()
    }
  },
  44331: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      gamePackSource: () => XI
    });
    var AI = eI(7897);

    function XI(II) {
      return {
        packKey: async LI => (await (0, AI.h)(II, LI)).customTexturePackKey,
        fetchPack: AI.e
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);