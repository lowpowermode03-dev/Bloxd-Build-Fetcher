export const id = 79;
export const ids = [79];
export const modules = {
  56199: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      startPageTexturePackFeed: () => Dm
    });
    var dm = Um(1478),
      xm = Um(25),
      Am = Um(56190);

    function Dm(mm, Hm) {
      const Um = new Am.d({
        store: xm.e,
        warn: mm,
        oneShot: Hm,
        fetchLatest: async mm => {
          const Hm = await fetch(`${dm.clientSideServerUrls.texturePackUrl}/${mm}.json`, {
            cache: "reload"
          });
          if (!Hm.ok) throw new Error(`fetching texture pack ${mm} answered HTTP ${Hm.status}`);
          return await Hm.json()
        }
      });
      return (0, Am.g)(Um), Um
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);