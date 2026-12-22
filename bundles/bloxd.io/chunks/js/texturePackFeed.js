export const id = 77;
export const ids = [77];
export const modules = {
  55525: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      startPageTexturePackFeed: () => KI
    });
    var AI = eI(1451),
      XI = eI(42),
      aI = eI(55518);

    function KI(II, LI) {
      const eI = new aI.e({
        store: XI.d,
        warn: II,
        oneShot: LI,
        fetchLatest: async II => {
          const LI = await fetch(`${AI.clientSideServerUrls.texturePackUrl}/${II}.json`, {
            cache: "reload"
          });
          if (!LI.ok) throw new Error(`fetching texture pack ${II} answered HTTP ${LI.status}`);
          return await LI.json()
        }
      });
      return (0, aI.f)(eI), eI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);