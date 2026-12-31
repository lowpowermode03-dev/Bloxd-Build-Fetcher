export const id = 79;
export const ids = [79];
export const modules = {
  56640: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      startPageTexturePackFeed: () => dU
    });
    var EU = aU(1577),
      cU = aU(43),
      XU = aU(56634);

    function dU(UU, pU) {
      const aU = new XU.c({
        store: cU.f,
        warn: UU,
        oneShot: pU,
        fetchLatest: async UU => {
          const pU = await fetch(`${EU.clientSideServerUrls.texturePackUrl}/${UU}.json`, {
            cache: "reload"
          });
          if (!pU.ok) throw new Error(`fetching texture pack ${UU} answered HTTP ${pU.status}`);
          return await pU.json()
        }
      });
      return (0, XU.f)(aU), aU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);