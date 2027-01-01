export const id = 79;
export const ids = [79];
export const modules = {
  56180: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      startPageTexturePackFeed: () => gC
    });
    var IC = zC(1558),
      wC = zC(53),
      cC = zC(56168);

    function gC(CC, FC) {
      const zC = new cC.e({
        store: wC.h,
        warn: CC,
        oneShot: FC,
        fetchLatest: async CC => {
          const FC = await fetch(`${IC.clientSideServerUrls.texturePackUrl}/${CC}.json`, {
            cache: "reload"
          });
          if (!FC.ok) throw new Error(`fetching texture pack ${CC} answered HTTP ${FC.status}`);
          return await FC.json()
        }
      });
      return (0, cC.h)(zC), zC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);