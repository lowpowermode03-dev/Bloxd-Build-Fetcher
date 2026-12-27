export const id = 47;
export const ids = [47];
export const modules = {
  8254: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => NZ,
      f: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(23),
      GZ = QZ(6823),
      pZ = QZ(6829);

    function yZ(ZZ, fZ, QZ) {
      (0, aZ.useLayoutEffect)((() => {
        const aZ = document.documentElement.classList;
        return ZZ && (aZ.add("TouchHotbar"), aZ.toggle("TouchHotbarKeysAbove", "above" === fZ), aZ.toggle("TouchHotbarBagOnly", "bagOnly" === fZ), aZ.toggle("TouchHotbarHasBag", QZ)), (0, GZ.j)(), sZ.l.jI(pZ.c), () => {
          aZ.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, GZ.j)(), (0, pZ.l)()
        }
      }), [ZZ, fZ, QZ])
    }

    function rZ(ZZ) {
      const fZ = ZZ.documentElement.classList;
      return fZ.contains("TouchHotbar") ? fZ.contains("TouchHotbarKeysAbove") ? "above" : fZ.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function NZ(ZZ, fZ, QZ) {
      (0, aZ.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", fZ), sZ.l.jI(pZ.c), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [fZ]), (0, aZ.useLayoutEffect)((() => {
        const fZ = ZZ.current.closest(".BottomMiddleElements");
        return fZ.classList.toggle("TouchInventoryOpen", QZ), () => {
          fZ.classList.remove("TouchInventoryOpen")
        }
      }), [ZZ, QZ])
    }
  },
  8176: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      MAX_LINES: () => gZ,
      TICK_MS: () => NZ,
      startHudPlaceDebug: () => vZ
    });
    var aZ = QZ(20),
      sZ = QZ(4719),
      GZ = QZ(8185),
      pZ = QZ(8251),
      yZ = QZ(8254),
      rZ = QZ(2275);
    const NZ = 500,
      gZ = 200,
      IZ = 3;

    function CZ(ZZ) {
      const fZ = ZZ.createElement("div");
      fZ.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", ZZ.body.appendChild(fZ);
      const QZ = fZ.getBoundingClientRect().width;
      return fZ.remove(), QZ
    }

    function KZ(ZZ) {
      const fZ = ZZ.defaultView;
      if (null === fZ) return null;
      const QZ = aZ.e.get("deathScreenShown"),
        rZ = (0, yZ.f)(ZZ),
        NZ = function(ZZ, fZ) {
          const QZ = new Map;
          for (const sZ of ZZ.querySelectorAll(`${GZ.d}, .TouchInventoryKey`)) {
            const {
              left: ZZ,
              top: GZ,
              width: pZ,
              height: yZ
            } = sZ.getBoundingClientRect(), rZ = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(sZ.className);
            var aZ;
            pZ > 0 && null !== rZ && "hidden" !== fZ.getComputedStyle(sZ).visibility && QZ.set(null !== (aZ = rZ[1]) && void 0 !== aZ ? aZ : rZ[2], [Math.round(ZZ + pZ / 2), Math.round(GZ + yZ / 2), Math.round(pZ)])
          }
          return QZ
        }(ZZ, fZ);
      if (QZ ? null === rZ && 0 === NZ.size : 0 === NZ.size || null !== ZZ.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: gZ,
        innerHeight: IZ
      } = fZ;
      return {
        inputs: `win=${gZ}x${IZ} notch=${(0,sZ.U)(aZ.e.get("notchSize"),gZ,IZ).map((ZZ=>Math.round(ZZ))).join(",")} place=${null!==rZ&&void 0!==rZ?rZ:"none"} fits=${(0,pZ.j)(ZZ)} spare=${(0,pZ.f)(ZZ,pZ.d).toFixed(1)} unit=${CZ(ZZ).toFixed(1)} dead=${QZ?"yes":"no"}`,
        keys: NZ
      }
    }

    function vZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        fZ = null;
      const QZ = new Map;
      let aZ = 0;
      const sZ = setInterval((() => {
        const GZ = KZ(ZZ);
        if (null === GZ) return;
        const pZ = [...GZ.keys],
          yZ = pZ.some((ZZ => {
            let [fZ, aZ] = ZZ;
            return function(ZZ, fZ) {
              return void 0 === ZZ || fZ.some(((fZ, QZ) => Math.abs(fZ - ZZ[QZ]) >= IZ))
            }(QZ.get(fZ), aZ)
          }));
        if (GZ.inputs === fZ && !yZ) return;
        fZ = GZ.inputs;
        for (const [ZZ, fZ] of pZ) QZ.set(ZZ, fZ);
        const NZ = pZ.map((ZZ => {
          let [fZ, QZ] = ZZ;
          return `${fZ}:${QZ.join(",")}`
        }));
        aZ++, (0, rZ.i)("hudplace", `${GZ.inputs} keys=${NZ.join(" ")||"none"}${aZ===gZ?" (last line this page)":""}`), aZ === gZ && clearInterval(sZ)
      }), NZ);
      return () => {
        clearInterval(sZ)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);