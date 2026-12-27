export const id = 78;
export const ids = [78];
export const modules = {
  55976: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      startPageTexturePackFeed: () => pZ
    });
    var aZ = QZ(1514),
      sZ = QZ(34),
      GZ = QZ(55969);

    function pZ(ZZ, fZ) {
      const QZ = new GZ.d({
        store: sZ.g,
        warn: ZZ,
        oneShot: fZ,
        fetchLatest: async ZZ => {
          const fZ = await fetch(`${aZ.clientSideServerUrls.texturePackUrl}/${ZZ}.json`, {
            cache: "reload"
          });
          if (!fZ.ok) throw new Error(`fetching texture pack ${ZZ} answered HTTP ${fZ.status}`);
          return await fZ.json()
        }
      });
      return (0, GZ.e)(QZ), QZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);