export const id = 351;
export const ids = [351];
export const modules = {
  44871: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      iconPackKib: () => vK,
      loadIconPack: () => rK,
      packedBlockTexture: () => WK,
      packedItemSprite: () => UK
    });
    let pK = null,
      aK = null,
      AK = null;
    const XK = new Map,
      VK = new Set;

    function rK() {
      const KK = "static/media/iconpack.edc28d1e9c454a49.bin";
      return AK ??= (async () => {
        const wK = await fetch(`${iK.p}${KK}`, {
          priority: "low"
        });
        if (!wK.ok) throw new Error(`HTTP ${wK.status}`);
        const AK = await wK.blob(),
          XK = new DataView(await AK.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          VK = JSON.parse(await AK.slice(4, 4 + XK).text());
        let rK = 4 + XK;
        const QK = KK => {
            const wK = new Map;
            for (const [iK, pK] of KK) wK.set(iK, {
              start: rK,
              end: rK + pK
            }), rK += pK;
            return wK
          },
          WK = QK(VK.blocks),
          UK = QK(VK.items);
        if (rK !== AK.size) throw new Error(`its header lists ${rK} bytes of its ${AK.size}`);
        return pK = AK, aK = {
          blocks: WK,
          items: UK
        }, !0
      })().catch((KK => (AK = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", KK), !1))), AK
    }

    function QK(KK, wK, iK) {
      if (null === iK) return null;
      const AK = `${KK}/${wK}`;
      if (null === pK || null === aK) return VK.add(AK), iK;
      const rK = XK.get(AK);
      if (void 0 !== rK) return rK;
      const QK = aK[KK].get(wK);
      if (void 0 === QK || VK.has(AK)) return iK;
      const WK = URL.createObjectURL(pK.slice(QK.start, QK.end, "image/png"));
      return XK.set(AK, WK), WK
    }

    function WK(KK, wK) {
      return QK("blocks", KK, wK)
    }

    function UK(KK, wK) {
      return QK("items", KK, wK)
    }

    function vK() {
      return null === pK ? 0 : Math.round(pK.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);