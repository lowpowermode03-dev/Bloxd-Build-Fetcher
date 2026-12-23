export const id = 347;
export const ids = [347];
export const modules = {
  44347: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      iconPackKib: () => MV,
      loadIconPack: () => yV,
      packedBlockTexture: () => dV,
      packedItemSprite: () => XV
    });
    let kV = null,
      iV = null,
      lV = null;
    const fV = new Map,
      KV = new Set;

    function yV() {
      const VV = "static/media/iconpack.edc28d1e9c454a49.bin";
      return lV ??= (async () => {
        const GV = await fetch(`${FV.p}${VV}`, {
          priority: "low"
        });
        if (!GV.ok) throw new Error(`HTTP ${GV.status}`);
        const lV = await GV.blob(),
          fV = new DataView(await lV.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          KV = JSON.parse(await lV.slice(4, 4 + fV).text());
        let yV = 4 + fV;
        const IV = VV => {
            const GV = new Map;
            for (const [FV, kV] of VV) GV.set(FV, {
              start: yV,
              end: yV + kV
            }), yV += kV;
            return GV
          },
          dV = IV(KV.blocks),
          XV = IV(KV.items);
        if (yV !== lV.size) throw new Error(`its header lists ${yV} bytes of its ${lV.size}`);
        return kV = lV, iV = {
          blocks: dV,
          items: XV
        }, !0
      })().catch((VV => (lV = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", VV), !1))), lV
    }

    function IV(VV, GV, FV) {
      if (null === FV) return null;
      const lV = `${VV}/${GV}`;
      if (null === kV || null === iV) return KV.add(lV), FV;
      const yV = fV.get(lV);
      if (void 0 !== yV) return yV;
      const IV = iV[VV].get(GV);
      if (void 0 === IV || KV.has(lV)) return FV;
      const dV = URL.createObjectURL(kV.slice(IV.start, IV.end, "image/png"));
      return fV.set(lV, dV), dV
    }

    function dV(VV, GV) {
      return IV("blocks", VV, GV)
    }

    function XV(VV, GV) {
      return IV("items", VV, GV)
    }

    function MV() {
      return null === kV ? 0 : Math.round(kV.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);