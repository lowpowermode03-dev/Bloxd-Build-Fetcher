export const id = 77;
export const ids = [77];
export const modules = {
  55396: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      startPageTexturePackFeed: () => xk
    });
    var Qk = Gk(1439),
      hk = Gk(39),
      ck = Gk(55384);

    function xk(kk, mk) {
      const Gk = new ck.c({
        store: hk.f,
        warn: kk,
        oneShot: mk,
        fetchLatest: async kk => {
          const mk = await fetch(`${Qk.clientSideServerUrls.texturePackUrl}/${kk}.json`, {
            cache: "reload"
          });
          if (!mk.ok) throw new Error(`fetching texture pack ${kk} answered HTTP ${mk.status}`);
          return await mk.json()
        }
      });
      return (0, ck.g)(Gk), Gk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);