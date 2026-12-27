export const id = 79;
export const ids = [79];
export const modules = {
  40063: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      announceStoredTexturePack: () => sZ.c,
      takeOneShotTexturePack: () => aZ.i
    });
    var aZ = QZ(40068),
      sZ = QZ(40074)
  },
  40074: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      g: () => GZ
    });
    var aZ = QZ(6689);

    function sZ() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ZZ = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const fZ = new BroadcastChannel(aZ.i);
        fZ.postMessage({
          stored: ZZ
        }), fZ.close()
      } catch {
        return null
      }
      return ZZ
    }

    function GZ(ZZ) {
      const fZ = "object" === typeof ZZ && null !== ZZ ? ZZ.stored : null;
      return "string" === typeof fZ ? fZ : null
    }
  },
  40068: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      e: () => sZ,
      i: () => GZ
    });
    var aZ = QZ(6689);
    async function sZ(ZZ, fZ, QZ) {
      let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const GZ = pZ(await ZZ.getItem(aZ.d, fZ));
      if (null === GZ || sZ()) return null;
      const yZ = await ZZ.getItem(aZ.h, fZ);
      return sZ() ? null : (await async function(ZZ) {
        await Promise.all([ZZ.removeItem(aZ.d), ZZ.removeItem(aZ.h)])
      }(ZZ).catch(QZ), {
        pack: GZ,
        source: "string" === typeof yZ ? yZ : null
      })
    }

    function GZ(ZZ) {
      return (0, aZ.t)() ? Promise.resolve(null) : sZ(ZZ, !1, (ZZ => {
        console.error("Error removing temporary texture pack: ", ZZ)
      }), aZ.t)
    }

    function pZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ) return null;
      const fZ = ZZ.metaData;
      return "object" !== typeof fZ || null === fZ || "string" !== typeof fZ.id ? null : ZZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);