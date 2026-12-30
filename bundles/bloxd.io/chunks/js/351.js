export const id = 351;
export const ids = [351];
export const modules = {
  44905: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      iconPackKib: () => bw,
      loadIconPack: () => Ww,
      packedBlockTexture: () => Cw,
      packedItemSprite: () => Hw
    });
    let sw = null,
      Kw = null,
      ow = null;
    const vw = new Map,
      Ow = new Set;

    function Ww() {
      const ww = "static/media/iconpack.edc28d1e9c454a49.bin";
      return ow ??= (async () => {
        const dw = await fetch(`${xw.p}${ww}`, {
          priority: "low"
        });
        if (!dw.ok) throw new Error(`HTTP ${dw.status}`);
        const ow = await dw.blob(),
          vw = new DataView(await ow.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Ow = JSON.parse(await ow.slice(4, 4 + vw).text());
        let Ww = 4 + vw;
        const Sw = ww => {
            const dw = new Map;
            for (const [xw, sw] of ww) dw.set(xw, {
              start: Ww,
              end: Ww + sw
            }), Ww += sw;
            return dw
          },
          Cw = Sw(Ow.blocks),
          Hw = Sw(Ow.items);
        if (Ww !== ow.size) throw new Error(`its header lists ${Ww} bytes of its ${ow.size}`);
        return sw = ow, Kw = {
          blocks: Cw,
          items: Hw
        }, !0
      })().catch((ww => (ow = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ww), !1))), ow
    }

    function Sw(ww, dw, xw) {
      if (null === xw) return null;
      const ow = `${ww}/${dw}`;
      if (null === sw || null === Kw) return Ow.add(ow), xw;
      const Ww = vw.get(ow);
      if (void 0 !== Ww) return Ww;
      const Sw = Kw[ww].get(dw);
      if (void 0 === Sw || Ow.has(ow)) return xw;
      const Cw = URL.createObjectURL(sw.slice(Sw.start, Sw.end, "image/png"));
      return vw.set(ow, Cw), Cw
    }

    function Cw(ww, dw) {
      return Sw("blocks", ww, dw)
    }

    function Hw(ww, dw) {
      return Sw("items", ww, dw)
    }

    function bw() {
      return null === sw ? 0 : Math.round(sw.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);