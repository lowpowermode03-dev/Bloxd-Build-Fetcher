export const id = 355;
export const ids = [355];
export const modules = {
  45379: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      iconPackKib: () => AU,
      loadIconPack: () => sU,
      packedBlockTexture: () => DU,
      packedItemSprite: () => vU
    });
    let EU = null,
      cU = null,
      XU = null;
    const dU = new Map,
      HU = new Set;

    function sU() {
      const UU = "static/media/iconpack.edc28d1e9c454a49.bin";
      return XU ??= (async () => {
        const pU = await fetch(`${aU.p}${UU}`, {
          priority: "low"
        });
        if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
        const XU = await pU.blob(),
          dU = new DataView(await XU.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          HU = JSON.parse(await XU.slice(4, 4 + dU).text());
        let sU = 4 + dU;
        const hU = UU => {
            const pU = new Map;
            for (const [aU, EU] of UU) pU.set(aU, {
              start: sU,
              end: sU + EU
            }), sU += EU;
            return pU
          },
          DU = hU(HU.blocks),
          vU = hU(HU.items);
        if (sU !== XU.size) throw new Error(`its header lists ${sU} bytes of its ${XU.size}`);
        return EU = XU, cU = {
          blocks: DU,
          items: vU
        }, !0
      })().catch((UU => (XU = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", UU), !1))), XU
    }

    function hU(UU, pU, aU) {
      if (null === aU) return null;
      const XU = `${UU}/${pU}`;
      if (null === EU || null === cU) return HU.add(XU), aU;
      const sU = dU.get(XU);
      if (void 0 !== sU) return sU;
      const hU = cU[UU].get(pU);
      if (void 0 === hU || HU.has(XU)) return aU;
      const DU = URL.createObjectURL(EU.slice(hU.start, hU.end, "image/png"));
      return dU.set(XU, DU), DU
    }

    function DU(UU, pU) {
      return hU("blocks", UU, pU)
    }

    function vU(UU, pU) {
      return hU("items", UU, pU)
    }

    function AU() {
      return null === EU ? 0 : Math.round(EU.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);