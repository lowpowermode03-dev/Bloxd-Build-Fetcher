export const id = 351;
export const ids = [351];
export const modules = {
  45182: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      iconPackKib: () => bm,
      loadIconPack: () => Pm,
      packedBlockTexture: () => Fm,
      packedItemSprite: () => hm
    });
    let dm = null,
      xm = null,
      Am = null;
    const Dm = new Map,
      Bm = new Set;

    function Pm() {
      const mm = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Am ??= (async () => {
        const Hm = await fetch(`${Um.p}${mm}`, {
          priority: "low"
        });
        if (!Hm.ok) throw new Error(`HTTP ${Hm.status}`);
        const Am = await Hm.blob(),
          Dm = new DataView(await Am.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Bm = JSON.parse(await Am.slice(4, 4 + Dm).text());
        let Pm = 4 + Dm;
        const Lm = mm => {
            const Hm = new Map;
            for (const [Um, dm] of mm) Hm.set(Um, {
              start: Pm,
              end: Pm + dm
            }), Pm += dm;
            return Hm
          },
          Fm = Lm(Bm.blocks),
          hm = Lm(Bm.items);
        if (Pm !== Am.size) throw new Error(`its header lists ${Pm} bytes of its ${Am.size}`);
        return dm = Am, xm = {
          blocks: Fm,
          items: hm
        }, !0
      })().catch((mm => (Am = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", mm), !1))), Am
    }

    function Lm(mm, Hm, Um) {
      if (null === Um) return null;
      const Am = `${mm}/${Hm}`;
      if (null === dm || null === xm) return Bm.add(Am), Um;
      const Pm = Dm.get(Am);
      if (void 0 !== Pm) return Pm;
      const Lm = xm[mm].get(Hm);
      if (void 0 === Lm || Bm.has(Am)) return Um;
      const Fm = URL.createObjectURL(dm.slice(Lm.start, Lm.end, "image/png"));
      return Dm.set(Am, Fm), Fm
    }

    function Fm(mm, Hm) {
      return Lm("blocks", mm, Hm)
    }

    function hm(mm, Hm) {
      return Lm("items", mm, Hm)
    }

    function bm() {
      return null === dm ? 0 : Math.round(dm.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);