export const id = 351;
export const ids = [351];
export const modules = {
  44847: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      iconPackKib: () => Wh,
      loadIconPack: () => Zh,
      packedBlockTexture: () => nh,
      packedItemSprite: () => oh
    });
    let xh = null,
      Vh = null,
      kh = null;
    const Oh = new Map,
      vh = new Set;

    function Zh() {
      const hh = "static/media/iconpack.edc28d1e9c454a49.bin";
      return kh ??= (async () => {
        const bh = await fetch(`${Bh.p}${hh}`, {
          priority: "low"
        });
        if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
        const kh = await bh.blob(),
          Oh = new DataView(await kh.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          vh = JSON.parse(await kh.slice(4, 4 + Oh).text());
        let Zh = 4 + Oh;
        const Rh = hh => {
            const bh = new Map;
            for (const [Bh, xh] of hh) bh.set(Bh, {
              start: Zh,
              end: Zh + xh
            }), Zh += xh;
            return bh
          },
          nh = Rh(vh.blocks),
          oh = Rh(vh.items);
        if (Zh !== kh.size) throw new Error(`its header lists ${Zh} bytes of its ${kh.size}`);
        return xh = kh, Vh = {
          blocks: nh,
          items: oh
        }, !0
      })().catch((hh => (kh = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", hh), !1))), kh
    }

    function Rh(hh, bh, Bh) {
      if (null === Bh) return null;
      const kh = `${hh}/${bh}`;
      if (null === xh || null === Vh) return vh.add(kh), Bh;
      const Zh = Oh.get(kh);
      if (void 0 !== Zh) return Zh;
      const Rh = Vh[hh].get(bh);
      if (void 0 === Rh || vh.has(kh)) return Bh;
      const nh = URL.createObjectURL(xh.slice(Rh.start, Rh.end, "image/png"));
      return Oh.set(kh, nh), nh
    }

    function nh(hh, bh) {
      return Rh("blocks", hh, bh)
    }

    function oh(hh, bh) {
      return Rh("items", hh, bh)
    }

    function Wh() {
      return null === xh ? 0 : Math.round(xh.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);