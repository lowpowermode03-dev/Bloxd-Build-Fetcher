export const id = 78;
export const ids = [78];
export const modules = {
  55444: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      startPageTexturePackFeed: () => gt
    });
    var kt = Bt(1465),
      St = Bt(31),
      Nt = Bt(55433);

    function gt(tt, rt) {
      const Bt = new Nt.d({
        store: St.e,
        warn: tt,
        oneShot: rt,
        fetchLatest: async tt => {
          const rt = await fetch(`${kt.clientSideServerUrls.texturePackUrl}/${tt}.json`, {
            cache: "reload"
          });
          if (!rt.ok) throw new Error(`fetching texture pack ${tt} answered HTTP ${rt.status}`);
          return await rt.json()
        }
      });
      return (0, Nt.f)(Bt), Bt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);