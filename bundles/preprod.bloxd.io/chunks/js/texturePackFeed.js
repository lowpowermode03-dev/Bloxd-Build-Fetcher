export const id = 79;
export const ids = [79];
export const modules = {
  56095: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      startPageTexturePackFeed: () => Oh
    });
    var xh = Bh(1473),
      Vh = Bh(34),
      kh = Bh(56090);

    function Oh(hh, bh) {
      const Bh = new kh.b({
        store: Vh.c,
        warn: hh,
        oneShot: bh,
        fetchLatest: async hh => {
          const bh = await fetch(`${xh.clientSideServerUrls.texturePackUrl}/${hh}.json`, {
            cache: "reload"
          });
          if (!bh.ok) throw new Error(`fetching texture pack ${hh} answered HTTP ${bh.status}`);
          return await bh.json()
        }
      });
      return (0, kh.d)(Bh), Bh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);