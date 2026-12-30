export const id = 79;
export const ids = [79];
export const modules = {
  56155: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      startPageTexturePackFeed: () => XK
    });
    var pK = iK(1505),
      aK = iK(36),
      AK = iK(56144);

    function XK(KK, wK) {
      const iK = new AK.d({
        store: aK.c,
        warn: KK,
        oneShot: wK,
        fetchLatest: async KK => {
          const wK = await fetch(`${pK.clientSideServerUrls.texturePackUrl}/${KK}.json`, {
            cache: "reload"
          });
          if (!wK.ok) throw new Error(`fetching texture pack ${KK} answered HTTP ${wK.status}`);
          return await wK.json()
        }
      });
      return (0, AK.e)(iK), iK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);