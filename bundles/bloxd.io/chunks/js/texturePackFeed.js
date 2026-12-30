export const id = 79;
export const ids = [79];
export const modules = {
  55973: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      startPageTexturePackFeed: () => vw
    });
    var sw = xw(1584),
      Kw = xw(30),
      ow = xw(55964);

    function vw(ww, dw) {
      const xw = new ow.e({
        store: Kw.h,
        warn: ww,
        oneShot: dw,
        fetchLatest: async ww => {
          const dw = await fetch(`${sw.clientSideServerUrls.texturePackUrl}/${ww}.json`, {
            cache: "reload"
          });
          if (!dw.ok) throw new Error(`fetching texture pack ${ww} answered HTTP ${dw.status}`);
          return await dw.json()
        }
      });
      return (0, ow.g)(xw), xw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);