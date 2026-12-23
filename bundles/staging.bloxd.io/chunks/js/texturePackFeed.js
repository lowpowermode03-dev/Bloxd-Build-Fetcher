export const id = 77;
export const ids = [77];
export const modules = {
  55278: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      startPageTexturePackFeed: () => fV
    });
    var kV = FV(1572),
      iV = FV(36),
      lV = FV(55270);

    function fV(VV, GV) {
      const FV = new lV.c({
        store: iV.g,
        warn: VV,
        oneShot: GV,
        fetchLatest: async VV => {
          const GV = await fetch(`${kV.clientSideServerUrls.texturePackUrl}/${VV}.json`, {
            cache: "reload"
          });
          if (!GV.ok) throw new Error(`fetching texture pack ${VV} answered HTTP ${GV.status}`);
          return await GV.json()
        }
      });
      return (0, lV.f)(FV), FV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);