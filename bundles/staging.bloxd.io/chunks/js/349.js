export const id = 349;
export const ids = [349];
export const modules = {
  44327: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      iconPackKib: () => Pi,
      loadIconPack: () => Gi,
      packedBlockTexture: () => vi,
      packedItemSprite: () => Si
    });
    let ei = null,
      Ri = null,
      Wi = null;
    const mi = new Map,
      li = new Set;

    function Gi() {
      const ii = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Wi ??= (async () => {
        const ui = await fetch(`${Ui.p}${ii}`, {
          priority: "low"
        });
        if (!ui.ok) throw new Error(`HTTP ${ui.status}`);
        const Wi = await ui.blob(),
          mi = new DataView(await Wi.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          li = JSON.parse(await Wi.slice(4, 4 + mi).text());
        let Gi = 4 + mi;
        const Ii = ii => {
            const ui = new Map;
            for (const [Ui, ei] of ii) ui.set(Ui, {
              start: Gi,
              end: Gi + ei
            }), Gi += ei;
            return ui
          },
          vi = Ii(li.blocks),
          Si = Ii(li.items);
        if (Gi !== Wi.size) throw new Error(`its header lists ${Gi} bytes of its ${Wi.size}`);
        return ei = Wi, Ri = {
          blocks: vi,
          items: Si
        }, !0
      })().catch((ii => (Wi = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ii), !1))), Wi
    }

    function Ii(ii, ui, Ui) {
      if (null === Ui) return null;
      const Wi = `${ii}/${ui}`;
      if (null === ei || null === Ri) return li.add(Wi), Ui;
      const Gi = mi.get(Wi);
      if (void 0 !== Gi) return Gi;
      const Ii = Ri[ii].get(ui);
      if (void 0 === Ii || li.has(Wi)) return Ui;
      const vi = URL.createObjectURL(ei.slice(Ii.start, Ii.end, "image/png"));
      return mi.set(Wi, vi), vi
    }

    function vi(ii, ui) {
      return Ii("blocks", ii, ui)
    }

    function Si(ii, ui) {
      return Ii("items", ii, ui)
    }

    function Pi() {
      return null === ei ? 0 : Math.round(ei.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);