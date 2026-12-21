export const id = 156;
export const ids = [156];
export const modules = {
  8074: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      h: () => pE
    });
    var uE = XE(1547),
      OE = XE(2032);
    async function pE(EE, mE) {
      try {
        return await OE.b.getGame(EE, mE, !0)
      } catch (XE) {
        if ((0, OE.c)(XE)) throw XE;
        return console.error("Failed to get game, asking again", XE), await OE.b.getGame(EE, mE, !0)
      }
    }
    async function lE(EE) {
      const mE = await fetch(`${uE.clientSideServerUrls.s3Url}/${EE}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === mE.status || 403 === mE.status) return null;
      if (!mE.ok) throw new Error(`Failed to download the texture pack (${mE.status})`);
      return await mE.json()
    }
  },
  43936: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      gamePackSource: () => OE
    });
    var uE = XE(8074);

    function OE(EE) {
      return {
        packKey: async mE => (await (0, uE.h)(EE, mE)).customTexturePackKey,
        fetchPack: uE.d
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);