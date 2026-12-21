export const id = 77;
export const ids = [77];
export const modules = {
  54835: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      startPageTexturePackFeed: () => lE
    });
    var uE = XE(1547),
      OE = XE(51),
      pE = XE(54824);

    function lE(EE, mE) {
      const XE = new pE.e({
        store: OE.e,
        warn: EE,
        oneShot: mE,
        fetchLatest: async EE => {
          const mE = await fetch(`${uE.clientSideServerUrls.texturePackUrl}/${EE}.json`, {
            cache: "reload"
          });
          if (!mE.ok) throw new Error(`fetching texture pack ${EE} answered HTTP ${mE.status}`);
          return await mE.json()
        }
      });
      return (0, pE.g)(XE), XE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);