export const id = 79;
export const ids = [79];
export const modules = {
  55951: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      startPageTexturePackFeed: () => nm
    });
    var am = Qm(1485),
      Xm = Qm(32),
      Om = Qm(55940);

    function nm(mm, xm) {
      const Qm = new Om.d({
        store: Xm.e,
        warn: mm,
        oneShot: xm,
        fetchLatest: async mm => {
          const xm = await fetch(`${am.clientSideServerUrls.texturePackUrl}/${mm}.json`, {
            cache: "reload"
          });
          if (!xm.ok) throw new Error(`fetching texture pack ${mm} answered HTTP ${xm.status}`);
          return await xm.json()
        }
      });
      return (0, Om.h)(Qm), Qm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);