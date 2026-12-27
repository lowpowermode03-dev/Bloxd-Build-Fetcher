export const id = 348;
export const ids = [348];
export const modules = {
  44908: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      iconPackKib: () => CZ,
      loadIconPack: () => rZ,
      packedBlockTexture: () => gZ,
      packedItemSprite: () => IZ
    });
    let aZ = null,
      sZ = null,
      GZ = null;
    const pZ = new Map,
      yZ = new Set;

    function rZ() {
      const ZZ = "static/media/iconpack.edc28d1e9c454a49.bin";
      return GZ ??= (async () => {
        const fZ = await fetch(`${QZ.p}${ZZ}`, {
          priority: "low"
        });
        if (!fZ.ok) throw new Error(`HTTP ${fZ.status}`);
        const GZ = await fZ.blob(),
          pZ = new DataView(await GZ.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          yZ = JSON.parse(await GZ.slice(4, 4 + pZ).text());
        let rZ = 4 + pZ;
        const NZ = ZZ => {
            const fZ = new Map;
            for (const [QZ, aZ] of ZZ) fZ.set(QZ, {
              start: rZ,
              end: rZ + aZ
            }), rZ += aZ;
            return fZ
          },
          gZ = NZ(yZ.blocks),
          IZ = NZ(yZ.items);
        if (rZ !== GZ.size) throw new Error(`its header lists ${rZ} bytes of its ${GZ.size}`);
        return aZ = GZ, sZ = {
          blocks: gZ,
          items: IZ
        }, !0
      })().catch((ZZ => (GZ = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ZZ), !1))), GZ
    }

    function NZ(ZZ, fZ, QZ) {
      if (null === QZ) return null;
      const GZ = `${ZZ}/${fZ}`;
      if (null === aZ || null === sZ) return yZ.add(GZ), QZ;
      const rZ = pZ.get(GZ);
      if (void 0 !== rZ) return rZ;
      const NZ = sZ[ZZ].get(fZ);
      if (void 0 === NZ || yZ.has(GZ)) return QZ;
      const gZ = URL.createObjectURL(aZ.slice(NZ.start, NZ.end, "image/png"));
      return pZ.set(GZ, gZ), gZ
    }

    function gZ(ZZ, fZ) {
      return NZ("blocks", ZZ, fZ)
    }

    function IZ(ZZ, fZ) {
      return NZ("items", ZZ, fZ)
    }

    function CZ() {
      return null === aZ ? 0 : Math.round(aZ.size / 1024)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);