export const id = 343;
export const ids = [343];
export const modules = {
  43925: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      iconPackKib: () => cE,
      loadIconPack: () => DE,
      packedBlockTexture: () => CE,
      packedItemSprite: () => IE
    });
    let uE = null,
      OE = null,
      pE = null;
    const lE = new Map,
      UE = new Set;

    function DE() {
      const EE = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return pE ??= (async () => {
        const mE = await fetch(`${XE.p}${EE}`, {
          priority: "low"
        });
        if (!mE.ok) throw new Error(`HTTP ${mE.status}`);
        const pE = await mE.blob(),
          lE = new DataView(await pE.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          UE = JSON.parse(await pE.slice(4, 4 + lE).text());
        let DE = 4 + lE;
        const qE = EE => {
            const mE = new Map;
            for (const [XE, uE] of EE) mE.set(XE, {
              start: DE,
              end: DE + uE
            }), DE += uE;
            return mE
          },
          CE = qE(UE.blocks),
          IE = qE(UE.items);
        if (DE !== pE.size) throw new Error(`its header lists ${DE} bytes of its ${pE.size}`);
        return uE = pE, OE = {
          blocks: CE,
          items: IE
        }, !0
      })().catch((EE => (pE = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", EE), !1))), pE
    }

    function qE(EE, mE, XE) {
      if (null === XE) return null;
      const pE = `${EE}/${mE}`;
      if (null === uE || null === OE) return UE.add(pE), XE;
      const DE = lE.get(pE);
      if (void 0 !== DE) return DE;
      const qE = OE[EE].get(mE);
      if (void 0 === qE || UE.has(pE)) return XE;
      const CE = URL.createObjectURL(uE.slice(qE.start, qE.end, "image/png"));
      return lE.set(pE, CE), CE
    }

    function CE(EE, mE) {
      return qE("blocks", EE, mE)
    }

    function IE(EE, mE) {
      return qE("items", EE, mE)
    }

    function cE() {
      return null === uE ? 0 : Math.round(uE.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);