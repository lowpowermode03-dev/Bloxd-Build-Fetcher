export const id = 348;
export const ids = [348];
export const modules = {
  44315: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      iconPackKib: () => TI,
      loadIconPack: () => fI,
      packedBlockTexture: () => uI,
      packedItemSprite: () => yI
    });
    let AI = null,
      XI = null,
      aI = null;
    const KI = new Map,
      SI = new Set;

    function fI() {
      const II = "static/media/iconpack.9b4697e6c1340f86.bin";
      return aI ??= (async () => {
        const LI = await fetch(`${eI.p}${II}`, {
          priority: "low"
        });
        if (!LI.ok) throw new Error(`HTTP ${LI.status}`);
        const aI = await LI.blob(),
          KI = new DataView(await aI.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          SI = JSON.parse(await aI.slice(4, 4 + KI).text());
        let fI = 4 + KI;
        const GI = II => {
            const LI = new Map;
            for (const [eI, AI] of II) LI.set(eI, {
              start: fI,
              end: fI + AI
            }), fI += AI;
            return LI
          },
          uI = GI(SI.blocks),
          yI = GI(SI.items);
        if (fI !== aI.size) throw new Error(`its header lists ${fI} bytes of its ${aI.size}`);
        return AI = aI, XI = {
          blocks: uI,
          items: yI
        }, !0
      })().catch((II => (aI = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", II), !1))), aI
    }

    function GI(II, LI, eI) {
      if (null === eI) return null;
      const aI = `${II}/${LI}`;
      if (null === AI || null === XI) return SI.add(aI), eI;
      const fI = KI.get(aI);
      if (void 0 !== fI) return fI;
      const GI = XI[II].get(LI);
      if (void 0 === GI || SI.has(aI)) return eI;
      const uI = URL.createObjectURL(AI.slice(GI.start, GI.end, "image/png"));
      return KI.set(aI, uI), uI
    }

    function uI(II, LI) {
      return GI("blocks", II, LI)
    }

    function yI(II, LI) {
      return GI("items", II, LI)
    }

    function TI() {
      return null === AI ? 0 : Math.round(AI.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);