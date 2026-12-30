export const id = 353;
export const ids = [353];
export const modules = {
  45219: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      iconPackKib: () => yD,
      loadIconPack: () => nD,
      packedBlockTexture: () => ID,
      packedItemSprite: () => uD
    });
    let cD = null,
      mD = null,
      kD = null;
    const TD = new Map,
      vD = new Set;

    function nD() {
      const DD = "static/media/iconpack.edc28d1e9c454a49.bin";
      return kD ??= (async () => {
        const ED = await fetch(`${aD.p}${DD}`, {
          priority: "low"
        });
        if (!ED.ok) throw new Error(`HTTP ${ED.status}`);
        const kD = await ED.blob(),
          TD = new DataView(await kD.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          vD = JSON.parse(await kD.slice(4, 4 + TD).text());
        let nD = 4 + TD;
        const sD = DD => {
            const ED = new Map;
            for (const [aD, cD] of DD) ED.set(aD, {
              start: nD,
              end: nD + cD
            }), nD += cD;
            return ED
          },
          ID = sD(vD.blocks),
          uD = sD(vD.items);
        if (nD !== kD.size) throw new Error(`its header lists ${nD} bytes of its ${kD.size}`);
        return cD = kD, mD = {
          blocks: ID,
          items: uD
        }, !0
      })().catch((DD => (kD = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", DD), !1))), kD
    }

    function sD(DD, ED, aD) {
      if (null === aD) return null;
      const kD = `${DD}/${ED}`;
      if (null === cD || null === mD) return vD.add(kD), aD;
      const nD = TD.get(kD);
      if (void 0 !== nD) return nD;
      const sD = mD[DD].get(ED);
      if (void 0 === sD || vD.has(kD)) return aD;
      const ID = URL.createObjectURL(cD.slice(sD.start, sD.end, "image/png"));
      return TD.set(kD, ID), ID
    }

    function ID(DD, ED) {
      return sD("blocks", DD, ED)
    }

    function uD(DD, ED) {
      return sD("items", DD, ED)
    }

    function yD() {
      return null === cD ? 0 : Math.round(cD.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);