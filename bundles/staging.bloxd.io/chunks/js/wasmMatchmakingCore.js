export const id = 89;
export const ids = [89];
export const modules = {
  39699: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      e: () => CZ,
      h: () => gZ,
      j: () => vZ
    });
    var aZ = QZ(74),
      sZ = QZ(6058),
      GZ = QZ(20),
      pZ = QZ(2637),
      yZ = QZ(1743),
      rZ = QZ(1768),
      NZ = QZ(1900);

    function gZ() {
      const [ZZ, fZ] = (0, aZ.useState)(yZ.w);
      return (0, aZ.useEffect)((() => {
        const ZZ = () => {
          fZ((0, yZ.w)())
        };
        return ZZ(), (0, rZ.f)(ZZ)
      }), []), ZZ
    }

    function IZ() {
      return null === (0, yZ.w)() && GZ.e.get("clientEscMenuOptions").showChat
    }

    function CZ() {
      return (0, GZ.p)(["clientEscMenuOptions"]), gZ(), IZ()
    }

    function KZ(ZZ) {
      pZ.gameBridge.send("setServerCookie", {
        key: sZ.c,
        value: String(ZZ)
      })
    }

    function vZ() {
      const ZZ = !CZ();
      (0, aZ.useEffect)((() => {
        KZ(ZZ)
      }), [ZZ]), (0, NZ.i)("gameConnectionResumed", (() => {
        KZ(ZZ)
      }))
    }
  },
  42749: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      h: () => pZ,
      i: () => rZ,
      l: () => NZ
    });
    let aZ = 0;
    const sZ = new Set;

    function GZ() {
      for (const ZZ of [...sZ]) ZZ()
    }

    function pZ(ZZ) {
      let fZ = !0;
      aZ++, 1 === aZ && GZ();
      const QZ = () => {
        fZ && (fZ = !1, null === ZZ || void 0 === ZZ || ZZ.removeEventListener("abort", QZ), aZ--, 0 === aZ && GZ())
      };
      return null !== ZZ && void 0 !== ZZ && ZZ.aborted ? QZ() : null === ZZ || void 0 === ZZ || ZZ.addEventListener("abort", QZ, {
        once: !0
      }), QZ
    }

    function yZ(ZZ, fZ) {
      const QZ = pZ(fZ);
      return ZZ.then(QZ, QZ), ZZ
    }

    function rZ() {
      return aZ > 0
    }

    function NZ(ZZ) {
      return sZ.add(ZZ), () => {
        sZ.delete(ZZ)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);