export const id = 160;
export const ids = [160];
export const modules = {
  8580: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => GZ
    });
    var aZ = QZ(1514),
      sZ = QZ(1957);
    async function GZ(ZZ, fZ) {
      try {
        return await sZ.c.getGame(ZZ, fZ, !0)
      } catch (QZ) {
        if ((0, sZ.e)(QZ)) throw QZ;
        return console.error("Failed to get game, asking again", QZ), await sZ.c.getGame(ZZ, fZ, !0)
      }
    }
    async function pZ(ZZ) {
      const fZ = await fetch(`${aZ.clientSideServerUrls.s3Url}/${ZZ}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === fZ.status || 403 === fZ.status) return null;
      if (!fZ.ok) throw new Error(`Failed to download the texture pack (${fZ.status})`);
      return await fZ.json()
    }
  },
  44920: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      gamePackSource: () => sZ
    });
    var aZ = QZ(8580);

    function sZ(ZZ) {
      return {
        packKey: async fZ => (await (0, aZ.f)(ZZ, fZ)).customTexturePackKey,
        fetchPack: aZ.d
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);