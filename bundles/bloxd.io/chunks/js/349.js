export const id = 349;
export const ids = [349];
export const modules = {
  44378: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      iconPackKib: () => nt,
      loadIconPack: () => Yt,
      packedBlockTexture: () => dt,
      packedItemSprite: () => xt
    });
    let kt = null,
      St = null,
      Nt = null;
    const gt = new Map,
      Lt = new Set;

    function Yt() {
      const tt = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Nt ??= (async () => {
        const rt = await fetch(`${Bt.p}${tt}`, {
          priority: "low"
        });
        if (!rt.ok) throw new Error(`HTTP ${rt.status}`);
        const Nt = await rt.blob(),
          gt = new DataView(await Nt.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Lt = JSON.parse(await Nt.slice(4, 4 + gt).text());
        let Yt = 4 + gt;
        const Dt = tt => {
            const rt = new Map;
            for (const [Bt, kt] of tt) rt.set(Bt, {
              start: Yt,
              end: Yt + kt
            }), Yt += kt;
            return rt
          },
          dt = Dt(Lt.blocks),
          xt = Dt(Lt.items);
        if (Yt !== Nt.size) throw new Error(`its header lists ${Yt} bytes of its ${Nt.size}`);
        return kt = Nt, St = {
          blocks: dt,
          items: xt
        }, !0
      })().catch((tt => (Nt = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", tt), !1))), Nt
    }

    function Dt(tt, rt, Bt) {
      if (null === Bt) return null;
      const Nt = `${tt}/${rt}`;
      if (null === kt || null === St) return Lt.add(Nt), Bt;
      const Yt = gt.get(Nt);
      if (void 0 !== Yt) return Yt;
      const Dt = St[tt].get(rt);
      if (void 0 === Dt || Lt.has(Nt)) return Bt;
      const dt = URL.createObjectURL(kt.slice(Dt.start, Dt.end, "image/png"));
      return gt.set(Nt, dt), dt
    }

    function dt(tt, rt) {
      return Dt("blocks", tt, rt)
    }

    function xt(tt, rt) {
      return Dt("items", tt, rt)
    }

    function nt() {
      return null === kt ? 0 : Math.round(kt.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);