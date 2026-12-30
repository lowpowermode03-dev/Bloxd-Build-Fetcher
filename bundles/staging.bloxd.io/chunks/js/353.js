export const id = 353;
export const ids = [353];
export const modules = {
  44795: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      iconPackKib: () => em,
      loadIconPack: () => Ym,
      packedBlockTexture: () => Km,
      packedItemSprite: () => ym
    });
    let am = null,
      Xm = null,
      Om = null;
    const nm = new Map,
      gm = new Set;

    function Ym() {
      const mm = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Om ??= (async () => {
        const xm = await fetch(`${Qm.p}${mm}`, {
          priority: "low"
        });
        if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
        const Om = await xm.blob(),
          nm = new DataView(await Om.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          gm = JSON.parse(await Om.slice(4, 4 + nm).text());
        let Ym = 4 + nm;
        const cm = mm => {
            const xm = new Map;
            for (const [Qm, am] of mm) xm.set(Qm, {
              start: Ym,
              end: Ym + am
            }), Ym += am;
            return xm
          },
          Km = cm(gm.blocks),
          ym = cm(gm.items);
        if (Ym !== Om.size) throw new Error(`its header lists ${Ym} bytes of its ${Om.size}`);
        return am = Om, Xm = {
          blocks: Km,
          items: ym
        }, !0
      })().catch((mm => (Om = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", mm), !1))), Om
    }

    function cm(mm, xm, Qm) {
      if (null === Qm) return null;
      const Om = `${mm}/${xm}`;
      if (null === am || null === Xm) return gm.add(Om), Qm;
      const Ym = nm.get(Om);
      if (void 0 !== Ym) return Ym;
      const cm = Xm[mm].get(xm);
      if (void 0 === cm || gm.has(Om)) return Qm;
      const Km = URL.createObjectURL(am.slice(cm.start, cm.end, "image/png"));
      return nm.set(Om, Km), Km
    }

    function Km(mm, xm) {
      return cm("blocks", mm, xm)
    }

    function ym(mm, xm) {
      return cm("items", mm, xm)
    }

    function em() {
      return null === am ? 0 : Math.round(am.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);