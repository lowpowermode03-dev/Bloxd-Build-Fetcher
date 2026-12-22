export const id = 348;
export const ids = [348];
export const modules = {
  44461: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      iconPackKib: () => AF,
      loadIconPack: () => uF,
      packedBlockTexture: () => NF,
      packedItemSprite: () => rF
    });
    let EF = null,
      VF = null,
      UF = null;
    const ZF = new Map,
      pF = new Set;

    function uF() {
      const FF = "static/media/iconpack.9b4697e6c1340f86.bin";
      return UF ??= (async () => {
        const LF = await fetch(`${yF.p}${FF}`, {
          priority: "low"
        });
        if (!LF.ok) throw new Error(`HTTP ${LF.status}`);
        const UF = await LF.blob(),
          ZF = new DataView(await UF.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          pF = JSON.parse(await UF.slice(4, 4 + ZF).text());
        let uF = 4 + ZF;
        const HF = FF => {
            const LF = new Map;
            for (const [yF, EF] of FF) LF.set(yF, {
              start: uF,
              end: uF + EF
            }), uF += EF;
            return LF
          },
          NF = HF(pF.blocks),
          rF = HF(pF.items);
        if (uF !== UF.size) throw new Error(`its header lists ${uF} bytes of its ${UF.size}`);
        return EF = UF, VF = {
          blocks: NF,
          items: rF
        }, !0
      })().catch((FF => (UF = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", FF), !1))), UF
    }

    function HF(FF, LF, yF) {
      if (null === yF) return null;
      const UF = `${FF}/${LF}`;
      if (null === EF || null === VF) return pF.add(UF), yF;
      const uF = ZF.get(UF);
      if (void 0 !== uF) return uF;
      const HF = VF[FF].get(LF);
      if (void 0 === HF || pF.has(UF)) return yF;
      const NF = URL.createObjectURL(EF.slice(HF.start, HF.end, "image/png"));
      return ZF.set(UF, NF), NF
    }

    function NF(FF, LF) {
      return HF("blocks", FF, LF)
    }

    function rF(FF, LF) {
      return HF("items", FF, LF)
    }

    function AF() {
      return null === EF ? 0 : Math.round(EF.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);