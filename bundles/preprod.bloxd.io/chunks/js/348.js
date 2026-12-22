export const id = 348;
export const ids = [348];
export const modules = {
  44373: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      iconPackKib: () => Mk,
      loadIconPack: () => Jk,
      packedBlockTexture: () => Zk,
      packedItemSprite: () => jk
    });
    let Qk = null,
      hk = null,
      ck = null;
    const xk = new Map,
      Hk = new Set;

    function Jk() {
      const kk = "static/media/iconpack.9b4697e6c1340f86.bin";
      return ck ??= (async () => {
        const mk = await fetch(`${Gk.p}${kk}`, {
          priority: "low"
        });
        if (!mk.ok) throw new Error(`HTTP ${mk.status}`);
        const ck = await mk.blob(),
          xk = new DataView(await ck.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Hk = JSON.parse(await ck.slice(4, 4 + xk).text());
        let Jk = 4 + xk;
        const dk = kk => {
            const mk = new Map;
            for (const [Gk, Qk] of kk) mk.set(Gk, {
              start: Jk,
              end: Jk + Qk
            }), Jk += Qk;
            return mk
          },
          Zk = dk(Hk.blocks),
          jk = dk(Hk.items);
        if (Jk !== ck.size) throw new Error(`its header lists ${Jk} bytes of its ${ck.size}`);
        return Qk = ck, hk = {
          blocks: Zk,
          items: jk
        }, !0
      })().catch((kk => (ck = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", kk), !1))), ck
    }

    function dk(kk, mk, Gk) {
      if (null === Gk) return null;
      const ck = `${kk}/${mk}`;
      if (null === Qk || null === hk) return Hk.add(ck), Gk;
      const Jk = xk.get(ck);
      if (void 0 !== Jk) return Jk;
      const dk = hk[kk].get(mk);
      if (void 0 === dk || Hk.has(ck)) return Gk;
      const Zk = URL.createObjectURL(Qk.slice(dk.start, dk.end, "image/png"));
      return xk.set(ck, Zk), Zk
    }

    function Zk(kk, mk) {
      return dk("blocks", kk, mk)
    }

    function jk(kk, mk) {
      return dk("items", kk, mk)
    }

    function Mk() {
      return null === Qk ? 0 : Math.round(Qk.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);