export const id = 355;
export const ids = [355];
export const modules = {
  45141: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      iconPackKib: () => nC,
      loadIconPack: () => kC,
      packedBlockTexture: () => vC,
      packedItemSprite: () => pC
    });
    let IC = null,
      wC = null,
      cC = null;
    const gC = new Map,
      yC = new Set;

    function kC() {
      const CC = "static/media/iconpack.edc28d1e9c454a49.bin";
      return cC ??= (async () => {
        const FC = await fetch(`${zC.p}${CC}`, {
          priority: "low"
        });
        if (!FC.ok) throw new Error(`HTTP ${FC.status}`);
        const cC = await FC.blob(),
          gC = new DataView(await cC.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          yC = JSON.parse(await cC.slice(4, 4 + gC).text());
        let kC = 4 + gC;
        const GC = CC => {
            const FC = new Map;
            for (const [zC, IC] of CC) FC.set(zC, {
              start: kC,
              end: kC + IC
            }), kC += IC;
            return FC
          },
          vC = GC(yC.blocks),
          pC = GC(yC.items);
        if (kC !== cC.size) throw new Error(`its header lists ${kC} bytes of its ${cC.size}`);
        return IC = cC, wC = {
          blocks: vC,
          items: pC
        }, !0
      })().catch((CC => (cC = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", CC), !1))), cC
    }

    function GC(CC, FC, zC) {
      if (null === zC) return null;
      const cC = `${CC}/${FC}`;
      if (null === IC || null === wC) return yC.add(cC), zC;
      const kC = gC.get(cC);
      if (void 0 !== kC) return kC;
      const GC = wC[CC].get(FC);
      if (void 0 === GC || yC.has(cC)) return zC;
      const vC = URL.createObjectURL(IC.slice(GC.start, GC.end, "image/png"));
      return gC.set(cC, vC), vC
    }

    function vC(CC, FC) {
      return GC("blocks", CC, FC)
    }

    function pC(CC, FC) {
      return GC("items", CC, FC)
    }

    function nC() {
      return null === IC ? 0 : Math.round(IC.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);