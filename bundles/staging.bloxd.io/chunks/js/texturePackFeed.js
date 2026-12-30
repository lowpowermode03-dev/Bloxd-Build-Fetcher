export const id = 79;
export const ids = [79];
export const modules = {
  56364: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      startPageTexturePackFeed: () => TD
    });
    var cD = aD(1530),
      mD = aD(44),
      kD = aD(56348);

    function TD(DD, ED) {
      const aD = new kD.b({
        store: mD.d,
        warn: DD,
        oneShot: ED,
        fetchLatest: async DD => {
          const ED = await fetch(`${cD.clientSideServerUrls.texturePackUrl}/${DD}.json`, {
            cache: "reload"
          });
          if (!ED.ok) throw new Error(`fetching texture pack ${DD} answered HTTP ${ED.status}`);
          return await ED.json()
        }
      });
      return (0, kD.f)(aD), aD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);