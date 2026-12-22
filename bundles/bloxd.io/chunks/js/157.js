export const id = 157;
export const ids = [157];
export const modules = {
  7992: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF,
      f: () => UF
    });
    var EF = yF(1484),
      VF = yF(1984);
    async function UF(FF, LF) {
      try {
        return await VF.b.getGame(FF, LF, !0)
      } catch (yF) {
        if ((0, VF.c)(yF)) throw yF;
        return console.error("Failed to get game, asking again", yF), await VF.b.getGame(FF, LF, !0)
      }
    }
    async function ZF(FF) {
      const LF = await fetch(`${EF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === LF.status || 403 === LF.status) return null;
      if (!LF.ok) throw new Error(`Failed to download the texture pack (${LF.status})`);
      return await LF.json()
    }
  },
  44473: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      gamePackSource: () => VF
    });
    var EF = yF(7992);

    function VF(FF) {
      return {
        packKey: async LF => (await (0, EF.f)(FF, LF)).customTexturePackKey,
        fetchPack: EF.e
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);