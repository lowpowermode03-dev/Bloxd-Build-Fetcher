export const id = 108;
export const ids = [108];
export const modules = {
  8229: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      e: () => NZ,
      f: () => vZ,
      h: () => IZ
    });
    var aZ = QZ(7369),
      sZ = QZ(8191),
      GZ = QZ(4719);
    const pZ = [{
        id: "shop",
        key: ".TouchInventoryKey.ShopKey",
        x: "--touch-shop-onscreen-x",
        y: "--touch-shop-onscreen-y",
        on: "--touch-shop-onscreen-on"
      }, {
        id: "bag",
        key: ".TouchInventoryKey.BagKey",
        x: "--touch-bag-onscreen-x",
        y: "--touch-bag-onscreen-y",
        on: null
      }],
      yZ = ".HotBarContainer.Touch .TouchInventoryKeys";

    function rZ(ZZ) {
      return pZ.find((fZ => ZZ.matches(fZ.key)))
    }

    function NZ(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = rZ(ZZ)) || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : null
    }

    function gZ(ZZ) {
      const fZ = ZZ.getBoundingClientRect(),
        QZ = function(ZZ) {
          var fZ;
          const QZ = rZ(ZZ),
            aZ = null === (fZ = ZZ.parentElement) || void 0 === fZ ? void 0 : fZ.style;
          return QZ && aZ ? {
            x: parseFloat(aZ.getPropertyValue(QZ.x)) || 0,
            y: parseFloat(aZ.getPropertyValue(QZ.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(ZZ);
      return {
        left: fZ.left - QZ.x,
        top: fZ.top - QZ.y,
        right: fZ.right - QZ.x,
        bottom: fZ.bottom - QZ.y,
        width: fZ.width,
        height: fZ.height,
        move: QZ
      }
    }

    function IZ(ZZ, fZ) {
      return ZZ.classList.contains((0, GZ.I)(fZ))
    }

    function CZ(ZZ, fZ) {
      return ["hotbar", "inventory", fZ].some((fZ => ZZ.classList.contains((0, GZ.I)(fZ)) || "" !== ZZ.style.getPropertyValue((0, GZ.R)(fZ))))
    }

    function KZ(ZZ) {
      return Math.abs(ZZ) < 1 ? 0 : Math.round(ZZ)
    }

    function vZ(ZZ) {
      var fZ, QZ;
      let GZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ZZ) {
        var fZ;
        const QZ = ZZ.defaultView;
        if (!QZ || !ZZ.body) return null;
        let aZ = uZ.get(ZZ);
        null !== (fZ = aZ) && void 0 !== fZ && fZ.isConnected || (aZ = ZZ.createElement("div"), aZ.setAttribute("aria-hidden", "true"), aZ.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", ZZ.body.appendChild(aZ), uZ.set(ZZ, aZ));
        const sZ = aZ.getBoundingClientRect();
        if (sZ.width <= 0 || sZ.height <= 0) return null;
        return {
          top: sZ.top,
          right: QZ.innerWidth - sZ.right,
          bottom: QZ.innerHeight - sZ.bottom,
          left: sZ.left
        }
      }(ZZ);
      const rZ = ZZ.querySelector(yZ),
        NZ = ZZ.defaultView;
      if (!rZ || !NZ || null === GZ || rZ.classList.contains("InventoryOpen") || rZ.closest(".TouchInventoryOpen") || rZ.querySelector("[data-pressing]")) return;
      const vZ = aZ.b.heldHudSize(),
        qZ = (0, sZ.z)(null !== (fZ = null === vZ || void 0 === vZ ? void 0 : vZ.width) && void 0 !== fZ ? fZ : NZ.innerWidth, null !== (QZ = null === vZ || void 0 === vZ ? void 0 : vZ.height) && void 0 !== QZ ? QZ : NZ.innerHeight, GZ),
        zZ = pZ.map((fZ => {
          var QZ;
          const aZ = rZ.querySelector(fZ.key),
            sZ = aZ ? gZ(aZ) : null;
          return {
            vars: fZ,
            was: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.move) && void 0 !== QZ ? QZ : {
              x: 0,
              y: 0
            },
            box: sZ && sZ.width > 0 && sZ.height > 0 ? sZ : null,
            placed: CZ(ZZ.documentElement, fZ.id),
            ownMove: IZ(ZZ.documentElement, fZ.id)
          }
        })),
        [hZ, oZ] = zZ,
        nZ = hZ.box && oZ.box && !hZ.ownMove && !oZ.ownMove && (hZ.placed || oZ.placed) && hZ.box.left < oZ.box.right && oZ.box.left < hZ.box.right ? (0, sZ.E)([hZ.box, oZ.box]) : null;
      for (const {
          vars: aZ,
          was: pZ,
          box: yZ,
          placed: gZ
        }
        of zZ) {
        let ZZ = {
          x: 0,
          y: 0
        };
        if (gZ && !yZ) continue;
        const fZ = null !== nZ && void 0 !== nZ ? nZ : gZ ? yZ : null;
        if (fZ) {
          const QZ = (0, sZ.D)(fZ, qZ);
          ZZ = {
            x: KZ(QZ.x),
            y: KZ(QZ.y)
          }
        }
        ZZ.x === pZ.x && ZZ.y === pZ.y || (0 === ZZ.x && 0 === ZZ.y ? (rZ.style.removeProperty(aZ.x), rZ.style.removeProperty(aZ.y), aZ.on && rZ.style.removeProperty(aZ.on)) : (rZ.style.setProperty(aZ.x, `${ZZ.x}px`), rZ.style.setProperty(aZ.y, `${ZZ.y}px`), aZ.on && rZ.style.setProperty(aZ.on, "1")))
      }
    }
    const uZ = new WeakMap
  },
  8222: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => bZ,
      D: () => AZ,
      F: () => gZ,
      b: () => sZ,
      c: () => GZ,
      e: () => qZ,
      f: () => yZ,
      g: () => pZ,
      i: () => nZ,
      j: () => IZ,
      l: () => cZ,
      m: () => rZ,
      p: () => oZ,
      q: () => uZ,
      r: () => KZ,
      v: () => NZ,
      y: () => vZ
    });
    var aZ = QZ(8197);
    const sZ = 6,
      GZ = 4,
      pZ = ["HudMove-inventory", "HudLocked-inventory"],
      yZ = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function rZ(ZZ) {
      return ZZ.contains("TouchHotbar") && !ZZ.contains("TouchHotbarKeysAbove") && !pZ.some((fZ => ZZ.contains(fZ)))
    }

    function NZ(ZZ) {
      let {
        left: fZ,
        right: QZ,
        height: aZ,
        rowTop: pZ,
        besideBottom: yZ,
        obstacles: rZ
      } = ZZ;
      const NZ = rZ.filter((ZZ => ZZ.left < QZ + sZ && ZZ.right > fZ - sZ));
      let gZ = yZ;
      for (let sZ = 0; sZ <= NZ.length; sZ++) {
        const ZZ = NZ.filter((ZZ => ZZ.top < gZ + GZ && ZZ.bottom > gZ - aZ - GZ));
        if (0 === ZZ.length) break;
        gZ = Math.min(...ZZ.map((ZZ => ZZ.top))) - GZ
      }
      return gZ === yZ ? null : Math.ceil(pZ - gZ)
    }

    function gZ(ZZ) {
      let {
        start: fZ,
        end: QZ,
        width: aZ,
        zoneRight: GZ
      } = ZZ;
      const pZ = Math.max(0, Math.floor(QZ - fZ - aZ));
      return null === GZ ? 0 : Math.min(pZ, Math.max(0, Math.ceil(GZ + sZ - fZ)))
    }

    function IZ(ZZ) {
      var fZ;
      const QZ = ZZ.querySelector(".JoystickZone"),
        aZ = null === QZ || void 0 === QZ ? void 0 : QZ.getBoundingClientRect();
      if (!QZ || !aZ || 0 === aZ.width) return null;
      const sZ = null === (fZ = QZ.parentElement) || void 0 === fZ ? void 0 : fZ.getBoundingClientRect();
      return sZ && sZ.width > 0 ? Math.min(aZ.right, sZ.left + sZ.width * CZ) : aZ.right
    }
    const CZ = .35;

    function KZ(ZZ) {
      return Array.from(ZZ.children).filter((ZZ => !ZZ.classList.contains("HotBarRow")))
    }

    function vZ(ZZ, fZ, QZ, aZ) {
      let sZ = ZZ;
      for (let GZ = 0; GZ < fZ.length; GZ++) {
        const ZZ = QZ(sZ),
          GZ = fZ.filter((fZ => fZ.left < ZZ.right && fZ.right > ZZ.left && fZ.top < ZZ.bottom && fZ.bottom > ZZ.top));
        if (0 === GZ.length) break;
        sZ = aZ(Math.min(...GZ.map((ZZ => ZZ.top))))
      }
      return sZ
    }

    function uZ(ZZ) {
      return function(ZZ) {
        const fZ = [],
          QZ = (ZZ, aZ) => {
            const sZ = ZZ.getBoundingClientRect();
            if (sZ.width > 0 && sZ.height > 0) fZ.push(ZZ);
            else if (aZ < 2)
              for (const fZ of Array.from(ZZ.children)) QZ(fZ, aZ + 1)
          };
        for (const aZ of ZZ) QZ(aZ, 0);
        return fZ
      }(KZ(ZZ).flatMap((ZZ => ZZ.classList.contains("AuraBarWrapper") ? [] : ZZ.classList.contains("BottomScreenStatBarList") ? Array.from(ZZ.children) : [ZZ]))).filter((ZZ => !ZZ.matches(qZ)))
    }
    const qZ = "[data-over-keys]",
      zZ = 8;

    function hZ(ZZ, fZ, QZ) {
      const aZ = (ZZ.top + ZZ.bottom) / 2;
      let sZ = ZZ.bottom;
      for (let pZ = 0; pZ <= fZ.length; pZ++) {
        const QZ = sZ - (ZZ.bottom - ZZ.top),
          GZ = fZ.filter((fZ => fZ.left < ZZ.right && fZ.right > ZZ.left && fZ.top < sZ + zZ && fZ.bottom > QZ));
        if (0 === GZ.length) break;
        const pZ = GZ.reduce(((ZZ, fZ) => fZ.top < ZZ.top ? fZ : ZZ));
        if (pZ.top < aZ && pZ.bottom < ZZ.bottom) return 0;
        sZ = pZ.top - zZ
      }
      const GZ = Math.ceil(ZZ.bottom - sZ);
      return ZZ.top - GZ < QZ ? 0 : GZ
    }

    function oZ(ZZ) {
      const fZ = ZZ.querySelector(".BottomMiddleElements"),
        QZ = fZ ? Array.from(fZ.querySelectorAll(qZ)) : [];
      if (0 === QZ.length || ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const sZ = Array.from(ZZ.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(aZ.f).filter((ZZ => null !== ZZ));
      for (const aZ of QZ) {
        const ZZ = aZ.getBoundingClientRect(),
          fZ = parseFloat(aZ.style.getPropertyValue("--over-keys-lift")) || 0,
          QZ = ZZ.width > 0 ? hZ({
            left: ZZ.left,
            top: ZZ.top + fZ,
            right: ZZ.right,
            bottom: ZZ.bottom + fZ
          }, sZ, 0) : 0;
        QZ !== fZ && (0 === QZ ? aZ.style.removeProperty("--over-keys-lift") : aZ.style.setProperty("--over-keys-lift", `${QZ}px`))
      }
    }

    function nZ(ZZ, fZ) {
      var QZ;
      const aZ = null === (QZ = ZZ.querySelector(":scope > .AuraBarWrapper")) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect();
      return (aZ && aZ.height > 0 ? aZ.top : fZ) - GZ
    }
    const JZ = ".BottomScreenMessage, [data-passing-over-row]";

    function cZ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = ZZ => ZZ.map((ZZ => ZZ.getBoundingClientRect())),
        pZ = NZ({
          ...QZ,
          obstacles: GZ(QZ.obstacles.filter((ZZ => !ZZ.matches(JZ))))
        }),
        yZ = fZ.ownerDocument.defaultView,
        rZ = `${null===yZ||void 0===yZ?void 0:yZ.innerWidth}x${null===yZ||void 0===yZ?void 0:yZ.innerHeight}:${aZ}:${Math.round(QZ.rowTop)}`,
        gZ = ZZ.get(fZ),
        IZ = (null === gZ || void 0 === gZ ? void 0 : gZ.at) === rZ ? (CZ = gZ.rise, KZ = pZ, null === CZ ? KZ : null === KZ ? CZ : Math.max(CZ, KZ)) : pZ;
      var CZ, KZ;
      const vZ = NZ({
        ...QZ,
        besideBottom: null === IZ ? QZ.besideBottom : QZ.rowTop - IZ,
        obstacles: GZ(QZ.obstacles)
      });
      return sZ && ZZ.set(fZ, {
        at: rZ,
        rise: IZ
      }), null !== vZ && void 0 !== vZ ? vZ : IZ
    }

    function bZ(ZZ, fZ, QZ, aZ) {
      var sZ;
      return (null === fZ || void 0 === fZ ? void 0 : fZ.shift) !== QZ.shift && ZZ.style.setProperty(aZ.shift, `${QZ.shift}px`), (null === fZ || void 0 === fZ ? void 0 : fZ.rise) !== QZ.rise && AZ(ZZ, aZ.riseClass, aZ.rise, QZ.rise), (null !== (sZ = null === fZ || void 0 === fZ ? void 0 : fZ.shift) && void 0 !== sZ ? sZ : 0) !== QZ.shift
    }

    function AZ(ZZ, fZ, QZ, aZ) {
      ZZ.classList.toggle(fZ, null !== aZ), null === aZ ? ZZ.style.removeProperty(QZ) : ZZ.style.setProperty(QZ, `${aZ}px`)
    }
  },
  8238: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ
    });
    var aZ = QZ(8222),
      sZ = QZ(4719),
      GZ = QZ(1415),
      pZ = QZ(8229);
    const yZ = new WeakMap,
      rZ = new WeakMap,
      NZ = new WeakMap,
      gZ = 1.9;

    function IZ(ZZ) {
      CZ(ZZ) && CZ(ZZ)
    }

    function CZ(ZZ) {
      var fZ, QZ, IZ;
      const CZ = ZZ.documentElement,
        KZ = CZ.classList;
      if (!KZ.contains("TouchHotbar") || !KZ.contains("TouchHotbarKeysAbove") || aZ.g.some((ZZ => KZ.contains(ZZ))) || !1 !== (null === (fZ = ZZ.defaultView) || void 0 === fZ || null === (QZ = fZ.matchMedia) || void 0 === QZ ? void 0 : QZ.call(fZ, GZ.g).matches)) return !1;
      const vZ = ZZ.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        uZ = null === vZ || void 0 === vZ ? void 0 : vZ.closest(".BottomMiddleElements"),
        qZ = null === vZ || void 0 === vZ ? void 0 : vZ.parentElement,
        zZ = null === qZ || void 0 === qZ ? void 0 : qZ.querySelector(".HotBarGameItemsContainer");
      if (!vZ || !uZ || !qZ || !zZ || uZ.classList.contains("TouchInventoryOpen") || vZ.querySelector("[data-pressing]")) return !1;
      const hZ = function(ZZ, fZ) {
          const QZ = ZZ.getBoundingClientRect();
          if (0 === QZ.width) return null;
          const aZ = [QZ, ...Array.from(ZZ.children).filter((ZZ => {
            const QZ = (0, pZ.e)(ZZ);
            return null !== QZ && !(0, pZ.h)(fZ, QZ)
          })).map((ZZ => (0, pZ.d)(ZZ))).filter((ZZ => ZZ.width > 0))];
          return {
            left: Math.min(...aZ.map((ZZ => ZZ.left))),
            top: Math.min(...aZ.map((ZZ => ZZ.top))),
            right: Math.max(...aZ.map((ZZ => ZZ.right))),
            bottom: Math.max(...aZ.map((ZZ => ZZ.bottom)))
          }
        }(vZ, CZ),
        oZ = rZ.get(uZ),
        nZ = {
          shift: 0,
          rise: null
        };
      let JZ = 0;
      if (hZ) {
        var cZ;
        const fZ = zZ.getBoundingClientRect(),
          QZ = hZ.right - hZ.left,
          GZ = hZ.bottom - hZ.top;
        nZ.shift = (0, aZ.F)({
          start: fZ.left,
          end: fZ.right,
          width: QZ,
          zoneRight: (0, aZ.j)(ZZ)
        });
        const rZ = qZ.getBoundingClientRect().top,
          NZ = (0, aZ.i)(uZ, rZ),
          IZ = (0, aZ.q)(uZ).filter((ZZ => !ZZ.classList.contains("BottomScreenMessage"))),
          KZ = fZ.left + nZ.shift;
        if (nZ.rise = (0, aZ.l)(yZ, uZ, {
            left: KZ,
            right: KZ + QZ,
            height: GZ,
            rowTop: rZ,
            besideBottom: NZ,
            obstacles: IZ
          }, `${Math.round(fZ.left)}+${nZ.shift}:${Math.round(QZ)}x${Math.round(GZ)}`, (null !== (cZ = null === oZ || void 0 === oZ ? void 0 : oZ.shift) && void 0 !== cZ ? cZ : 0) === nZ.shift), (0, pZ.h)(CZ, "shop") || (0, pZ.h)(CZ, "bag")) {
          const fZ = gZ * (0, sZ.Z)(ZZ),
            QZ = null !== nZ.rise ? rZ - nZ.rise : rZ - aZ.c - (vZ.classList.contains("NoAuraBar") ? 0 : fZ);
          JZ = Math.round(rZ - aZ.c - fZ - QZ)
        }
      }
      return rZ.set(uZ, nZ), (null !== (IZ = NZ.get(uZ)) && void 0 !== IZ ? IZ : 0) !== JZ && (0 === JZ ? uZ.style.removeProperty("--touch-keys-above-moved-drop") : uZ.style.setProperty("--touch-keys-above-moved-drop", `${JZ}px`), NZ.set(uZ, JZ)), (0, aZ.A)(uZ, oZ, nZ, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  8185: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => SZ,
      h: () => cZ
    });
    var aZ = QZ(8191),
      sZ = QZ(8197),
      GZ = QZ(1415),
      pZ = QZ(8222),
      yZ = QZ(8229);
    const rZ = 6;
    var NZ = QZ(8238);
    const gZ = 8,
      IZ = 10,
      CZ = 6.5;

    function KZ(ZZ) {
      var fZ, QZ, aZ, GZ;
      const yZ = ZZ.querySelector(".BottomMiddleElements"),
        rZ = null === yZ || void 0 === yZ || null === (fZ = yZ.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === fZ ? void 0 : fZ.getBoundingClientRect();
      if (!yZ || !rZ || 0 === rZ.width || yZ.classList.contains("TouchInventoryOpen")) return;
      const NZ = null === (QZ = yZ.querySelector(":scope > .AuraBarWrapper")) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect(),
        KZ = parseFloat(null !== (aZ = null === (GZ = ZZ.defaultView) || void 0 === GZ ? void 0 : GZ.getComputedStyle(ZZ.documentElement).fontSize) && void 0 !== aZ ? aZ : "") || 16,
        vZ = [...(0, pZ.q)(yZ), ...Array.from(yZ.querySelectorAll(pZ.e)), ...Array.from(yZ.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((ZZ => ZZ.classList.contains("TouchInventoryKey") ? (0, sZ.f)(ZZ) : ZZ.getBoundingClientRect())).filter((ZZ => null !== ZZ && ZZ.right > ZZ.left && ZZ.bottom > ZZ.top)),
        uZ = NZ && NZ.height > 0 ? null : function(ZZ) {
          let {
            slotsLeft: fZ,
            slotsRight: QZ,
            slotsTop: aZ,
            reach: sZ,
            minRoom: GZ,
            boxes: pZ
          } = ZZ, yZ = QZ + gZ;
          for (const NZ of pZ) NZ.left < QZ && NZ.right > fZ && NZ.top < aZ && NZ.bottom > aZ - sZ && (yZ = Math.min(yZ, NZ.left));
          const rZ = Math.floor(yZ - gZ - fZ);
          return rZ >= GZ ? rZ : null
        }({
          slotsLeft: rZ.left,
          slotsRight: rZ.right,
          slotsTop: rZ.top,
          reach: CZ * KZ,
          minRoom: IZ * KZ,
          boxes: vZ
        }),
        qZ = null === uZ ? "" : `${uZ}px`;
      yZ.style.getPropertyValue("--selected-name-room") !== qZ && (0, pZ.D)(yZ, "NameOverSlots", "--selected-name-room", uZ)
    }
    var vZ = QZ(8247);

    function uZ(ZZ) {
      var fZ, QZ, aZ, sZ;
      let GZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fZ => (0, pZ.v)({
        ...ZZ,
        ...fZ
      });
      if (ZZ.shopMoved) return {
        overSlots: !0,
        shift: (0, pZ.F)({
          start: ZZ.slotsLeft,
          end: ZZ.slotsRight,
          width: ZZ.width,
          zoneRight: ZZ.zoneRight
        }),
        rise: null
      };
      const yZ = null !== (fZ = ZZ.endLift) && void 0 !== fZ ? fZ : 0,
        rZ = Math.min(null !== (QZ = ZZ.roomWidth) && void 0 !== QZ ? QZ : ZZ.width, ZZ.width),
        NZ = Math.min(null !== (aZ = ZZ.roomHeight) && void 0 !== aZ ? aZ : ZZ.height, ZZ.height),
        gZ = yZ > 0 || rZ !== ZZ.width || NZ !== ZZ.height,
        IZ = {
          left: ZZ.endRight - rZ,
          right: ZZ.endRight,
          height: NZ,
          besideBottom: ZZ.endBottom,
          judge: gZ
        },
        CZ = function(ZZ, fZ, QZ, aZ) {
          const sZ = pZ.b;
          return hZ(ZZ, fZ, QZ, aZ, ZZ.touchKeys, sZ, (ZZ => ({
            left: fZ.left - sZ,
            top: ZZ - fZ.height - sZ,
            right: fZ.right + sZ,
            bottom: ZZ + sZ
          })))
        }(ZZ, IZ, GZ(IZ), GZ);
      if (!gZ) return {
        overSlots: !1,
        shift: 0,
        rise: qZ(ZZ, zZ(ZZ, IZ, CZ, GZ))
      };
      const KZ = ZZ.endBottom - yZ,
        vZ = null === CZ ? KZ : Math.min(KZ, ZZ.rowTop - CZ),
        uZ = {
          left: ZZ.endRight - ZZ.width,
          right: ZZ.endRight,
          height: ZZ.height,
          besideBottom: vZ
        },
        oZ = vZ === KZ ? GZ(uZ) : null !== (sZ = GZ(uZ)) && void 0 !== sZ ? sZ : Math.ceil(ZZ.rowTop - vZ);
      return {
        overSlots: !1,
        shift: 0,
        rise: qZ(ZZ, zZ(ZZ, uZ, oZ, GZ))
      }
    }

    function qZ(ZZ, fZ) {
      return null === fZ ? null : Math.min(fZ, Math.max(0, Math.floor(ZZ.rowTop - ZZ.height)))
    }

    function zZ(ZZ, fZ, QZ, aZ) {
      var sZ;
      const GZ = fZ.right - Math.max(ZZ.width, oZ);
      return hZ(ZZ, fZ, QZ, aZ, null !== (sZ = ZZ.keyFaces) && void 0 !== sZ ? sZ : [], pZ.c, (QZ => ({
        left: GZ,
        top: QZ - Math.max(ZZ.height, oZ),
        right: fZ.right,
        bottom: QZ
      })))
    }

    function hZ(ZZ, fZ, QZ, aZ, sZ, GZ, yZ) {
      return (0, pZ.y)(QZ, sZ, (QZ => yZ(null === QZ ? fZ.besideBottom : ZZ.rowTop - QZ)), (QZ => {
        var sZ;
        const pZ = QZ - GZ;
        return null !== (sZ = aZ({
          ...fZ,
          besideBottom: pZ,
          judge: !0
        })) && void 0 !== sZ ? sZ : Math.ceil(ZZ.rowTop - pZ)
      }))
    }
    const oZ = 36,
      nZ = new WeakMap,
      JZ = new WeakMap;

    function cZ(ZZ) {
      let {
        inGame: fZ = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      bZ(ZZ) && bZ(ZZ), (0, NZ.e)(ZZ), (0, vZ.o)(ZZ), fZ && (0, yZ.f)(ZZ), (0, pZ.p)(ZZ), KZ(ZZ)
    }

    function bZ(ZZ) {
      var fZ, QZ;
      const sZ = ZZ.documentElement.classList,
        NZ = (0, yZ.h)(ZZ.documentElement, "shop"),
        gZ = ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        IZ = null === gZ || void 0 === gZ ? void 0 : gZ.parentElement,
        CZ = null === gZ || void 0 === gZ ? void 0 : gZ.closest(".BottomMiddleElements"),
        KZ = null === CZ || void 0 === CZ ? void 0 : CZ.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!gZ || !IZ || !CZ || !KZ || CZ.classList.contains("TouchInventoryOpen")) return !1;
      const vZ = nZ.get(CZ);
      if (function(ZZ, fZ) {
          var QZ;
          return !(!ZZ.contains("TouchHotbar") || !ZZ.contains("TouchHotbarBagOnly")) && (pZ.g.some((fZ => ZZ.contains(fZ))) || ZZ.contains("HudMove-shop") && !0 === (null === fZ || void 0 === fZ || null === (QZ = fZ.matchMedia) || void 0 === QZ ? void 0 : QZ.call(fZ, GZ.g).matches))
        }(sZ, ZZ.defaultView)) return AZ(CZ, vZ, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, pZ.m)(sZ) || NZ && (null === (fZ = ZZ.defaultView) || void 0 === fZ || null === (QZ = fZ.matchMedia) || void 0 === QZ || !QZ.call(fZ, GZ.d).matches)) return !1;
      const qZ = gZ.getBoundingClientRect(),
        zZ = function(ZZ) {
          const fZ = ZZ.querySelector(".BagKey"),
            QZ = fZ.offsetHeight;
          if (0 === QZ) return null;
          const aZ = ZZ.getBoundingClientRect(),
            sZ = Math.max(0, fZ.getBoundingClientRect().height - QZ);
          return {
            right: aZ.right,
            bottom: aZ.bottom - QZ - rZ,
            lift: sZ
          }
        }(IZ);
      if (0 === qZ.width || null === zZ) return !1;
      const hZ = KZ.getBoundingClientRect(),
        oZ = IZ.getBoundingClientRect().top,
        cZ = (0, pZ.q)(CZ),
        bZ = uZ({
          slotsLeft: hZ.left,
          slotsRight: hZ.right,
          width: qZ.width,
          height: qZ.height,
          roomWidth: gZ.offsetWidth || qZ.width,
          roomHeight: gZ.offsetHeight || qZ.height,
          zoneRight: (0, pZ.j)(ZZ),
          rowTop: oZ,
          obstacles: [],
          endRight: zZ.right,
          endBottom: zZ.bottom,
          endLift: zZ.lift,
          touchKeys: (0, aZ.q)(ZZ.querySelectorAll(SZ)),
          keyFaces: WZ(ZZ),
          shopMoved: NZ
        }, (ZZ => {
          var fZ, QZ;
          return (0, pZ.l)(JZ, CZ, {
            ...ZZ,
            rowTop: oZ,
            obstacles: cZ
          }, `end ${Math.round(zZ.bottom-ZZ.besideBottom)}:${Math.round(ZZ.right-ZZ.left)}x${Math.round(ZZ.height)}`, !(null !== (fZ = ZZ.judge) && void 0 !== fZ && fZ) && !(null !== (QZ = null === vZ || void 0 === vZ ? void 0 : vZ.overSlots) && void 0 !== QZ && QZ))
        }));
      return AZ(CZ, vZ, bZ)
    }

    function AZ(ZZ, fZ, QZ) {
      var aZ;
      nZ.set(ZZ, QZ), (null === fZ || void 0 === fZ ? void 0 : fZ.overSlots) !== QZ.overSlots && ZZ.classList.toggle("ShopOverSlots", QZ.overSlots);
      return (0, pZ.A)(ZZ, fZ, QZ, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (aZ = null === fZ || void 0 === fZ ? void 0 : fZ.overSlots) && void 0 !== aZ && aZ) !== QZ.overSlots
    }

    function WZ(ZZ) {
      return Array.from(ZZ.querySelectorAll(SZ)).flatMap((ZZ => {
        const fZ = ZZ.firstElementChild ? (0, sZ.b)(ZZ) : null;
        return fZ && fZ.right > fZ.left && fZ.bottom > fZ.top ? [fZ] : []
      }))
    }
    const SZ = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  8247: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => hZ,
      f: () => oZ,
      i: () => uZ,
      k: () => qZ,
      o: () => JZ,
      q: () => nZ
    });
    var aZ = QZ(8191),
      sZ = QZ(8222),
      GZ = QZ(8229),
      pZ = QZ(1415),
      yZ = QZ(7345),
      rZ = QZ(8147);
    const NZ = 36;

    function gZ(ZZ) {
      return {
        box: ZZ,
        gap: rZ.b.minGap
      }
    }
    const IZ = new WeakMap,
      CZ = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function KZ(ZZ, fZ) {
      var QZ;
      const aZ = `${fZ.x},${fZ.y}`;
      if ((null !== (QZ = IZ.get(ZZ)) && void 0 !== QZ ? QZ : "0,0") !== aZ) {
        IZ.set(ZZ, aZ);
        for (const [QZ, sZ] of [
            [CZ[0], 0 === fZ.x ? "" : `${fZ.x}px`],
            [CZ[1], 0 === fZ.y ? "" : `${fZ.y}px`],
            [CZ[2], "0,0" === aZ ? "" : "1"]
          ]) "" === sZ ? ZZ.style.removeProperty(QZ) : ZZ.style.setProperty(QZ, sZ)
      }
    }
    const vZ = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      uZ = ".LeftCentre",
      qZ = `${uZ} .CustomIcon`,
      zZ = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      hZ = ".InGameHeaderAndChat",
      oZ = `${hZ} > .Chat`;

    function nZ(ZZ) {
      const {
        classList: fZ,
        style: QZ
      } = ZZ, aZ = fZ.contains("Resting") || fZ.contains("AutorunHome");
      return [fZ.contains("Resting"), aZ, QZ.display, QZ.width, aZ ? QZ.transform : "" !== QZ.transform].join("|")
    }

    function JZ(ZZ) {
      var fZ;
      const QZ = ZZ.documentElement.classList,
        rZ = ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        IZ = null === rZ || void 0 === rZ ? void 0 : rZ.closest(".BottomMiddleElements"),
        CZ = null !== IZ && void 0 !== IZ ? IZ : ZZ.querySelector(".BottomMiddleElements"),
        uZ = ZZ.defaultView,
        hZ = (0, GZ.h)(ZZ.documentElement, "shop"),
        oZ = (0, sZ.m)(QZ) && !hZ;
      if (!rZ || !IZ || !uZ || !QZ.contains("TouchHotbar") || hZ || !oZ && (!QZ.contains("TouchHotbarKeysAbove") || !0 !== (null === (fZ = uZ.matchMedia) || void 0 === fZ ? void 0 : fZ.call(uZ, pZ.g).matches)) || "hidden" === getComputedStyle(rZ).visibility) return void(CZ && KZ(CZ, {
        x: 0,
        y: 0
      }));
      if (rZ.closest(".InventoryOpen") || ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const nZ = function(ZZ, fZ) {
        const QZ = ZZ.querySelector(".JoystickZone .Joystick"),
          sZ = null === QZ || void 0 === QZ ? void 0 : QZ.closest(".JoystickZone");
        if (!QZ || !sZ) return null;
        const GZ = QZ.classList.contains("Resting"),
          pZ = GZ && ZZ.documentElement.classList.contains(yZ.d),
          rZ = function(ZZ) {
            let {
              resting: fZ,
              shown: QZ,
              placed: aZ
            } = ZZ;
            return fZ ? QZ ? "drawn" : "none" : QZ ? aZ ? "hold" : "drawn" : "placeholder"
          }({
            resting: GZ || QZ.classList.contains("AutorunHome"),
            shown: !pZ && "none" !== fZ.getComputedStyle(QZ).display,
            placed: "" !== QZ.style.transform
          });
        if ("hold" === rZ || "none" === rZ) return "hold" === rZ ? "hold" : null;
        const NZ = sZ.getBoundingClientRect();
        if (0 === NZ.width || 0 === NZ.height) return null;
        const gZ = "drawn" === rZ && (GZ || QZ.classList.contains("AutorunHome")) ? function(ZZ, fZ) {
          const QZ = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(ZZ.style.transform),
            aZ = parseFloat(ZZ.style.width);
          if (!QZ || !(aZ > 0)) return null;
          const sZ = fZ.left + Number(QZ[1]),
            GZ = fZ.top + Number(QZ[2]);
          return {
            left: sZ,
            top: GZ,
            right: sZ + aZ,
            bottom: GZ + aZ
          }
        }(QZ, NZ) : null;
        if (gZ) return gZ;
        if ("drawn" === rZ) {
          var IZ;
          const ZZ = (null !== (IZ = QZ.querySelector(".JoystickBase")) && void 0 !== IZ ? IZ : QZ).getBoundingClientRect();
          return ZZ.width > 0 ? (0, aZ.h)(ZZ) : null
        }
        const CZ = parseFloat(QZ.style.width);
        if (!(CZ > 0)) return null;
        const KZ = NZ.left + .15 * fZ.innerWidth,
          vZ = NZ.top + .5 * fZ.innerHeight;
        return {
          left: KZ,
          top: vZ,
          right: KZ + CZ,
          bottom: vZ + CZ
        }
      }(ZZ, uZ);
      if ("hold" === nZ) return;
      KZ(IZ, {
        x: 0,
        y: 0
      });
      const JZ = (0, GZ.d)(rZ);
      if (0 === JZ.width) return;
      const cZ = {
          left: Math.min(JZ.left, JZ.right - NZ),
          top: Math.min(JZ.top, JZ.bottom - NZ),
          right: JZ.right,
          bottom: JZ.bottom
        },
        bZ = ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        AZ = bZ && "hidden" !== getComputedStyle(bZ).visibility ? (0, GZ.d)(bZ) : null,
        WZ = AZ && AZ.width > 0 && AZ.height > 0 ? [{
          left: AZ.left,
          top: Math.min(AZ.top, AZ.bottom - NZ),
          right: Math.max(AZ.right, AZ.left + NZ),
          bottom: AZ.bottom
        }] : [],
        SZ = oZ ? (0, sZ.q)(IZ) : [],
        LZ = (0, aZ.q)([...ZZ.querySelectorAll(vZ), ...SZ]),
        eZ = {
          left: 0,
          top: 0,
          right: uZ.innerWidth,
          bottom: uZ.innerHeight
        };
      if (oZ) return void KZ(IZ, function(ZZ, fZ, QZ, GZ) {
        if (!fZ || !(0, aZ.k)(ZZ, (0, aZ.u)(fZ, sZ.b), 0)) return {
          x: 0,
          y: 0
        };
        const pZ = (0, sZ.y)(Math.floor(fZ.top - sZ.b - ZZ.bottom), GZ, (fZ => ({
          left: ZZ.left,
          top: ZZ.top + fZ,
          right: ZZ.right,
          bottom: ZZ.bottom + fZ
        })), (fZ => Math.floor(fZ - sZ.b - ZZ.bottom)));
        return ZZ.top + pZ >= QZ.top ? {
          x: 0,
          y: pZ
        } : {
          x: 0,
          y: 0
        }
      }(cZ, nZ, eZ, WZ.concat(LZ)));
      var MZ;
      KZ(IZ, function(ZZ, fZ, QZ, sZ, GZ) {
        var pZ, yZ, rZ;
        const NZ = fZ.map((ZZ => {
            let {
              box: fZ,
              gap: QZ
            } = ZZ;
            return (0, aZ.u)(fZ, QZ)
          })),
          gZ = fZ => ({
            left: ZZ.left + fZ.x,
            top: ZZ.top + fZ.y,
            right: ZZ.right + fZ.x,
            bottom: ZZ.bottom + fZ.y
          }),
          IZ = (ZZ, fZ) => !ZZ.some((ZZ => (0, aZ.k)(gZ(fZ), ZZ, 0)));
        if (IZ(NZ, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const CZ = NZ.flatMap((fZ => [{
            x: 0,
            y: fZ.top - ZZ.bottom
          }, {
            x: 0,
            y: fZ.bottom - ZZ.top
          }, {
            x: fZ.left - ZZ.right,
            y: 0
          }, {
            x: fZ.right - ZZ.left,
            y: 0
          }])).sort(((ZZ, fZ) => Math.abs(ZZ.x) + Math.abs(ZZ.y) - (Math.abs(fZ.x) + Math.abs(fZ.y)))),
          KZ = ZZ => {
            const fZ = gZ(ZZ);
            return fZ.left >= QZ.left && fZ.top >= QZ.top && fZ.right <= QZ.right && fZ.bottom <= QZ.bottom
          },
          vZ = null !== (pZ = null !== (yZ = null !== (rZ = CZ.find((ZZ => IZ(NZ, ZZ) && KZ(ZZ) && IZ(sZ, ZZ) && IZ(GZ, ZZ)))) && void 0 !== rZ ? rZ : CZ.find((ZZ => IZ(NZ, ZZ) && KZ(ZZ) && IZ(sZ, ZZ)))) && void 0 !== yZ ? yZ : CZ.find(KZ)) && void 0 !== pZ ? pZ : CZ[0];
        return {
          x: Math.round(vZ.x),
          y: Math.round(vZ.y)
        }
      }(cZ, (nZ ? [(MZ = nZ, {
        box: MZ,
        gap: sZ.b
      })] : []).concat((0, aZ.q)(ZZ.querySelectorAll(qZ)).map(gZ)), eZ, WZ, LZ.concat((0, aZ.q)(ZZ.querySelectorAll(zZ)))))
    }
  },
  8251: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => CZ,
      f: () => KZ,
      j: () => vZ,
      l: () => oZ
    });
    var aZ = QZ(74),
      sZ = QZ(20),
      GZ = QZ(7369),
      pZ = QZ(1167),
      yZ = QZ(1415),
      rZ = QZ(1900),
      NZ = QZ(4579),
      gZ = QZ(4645),
      IZ = QZ(4719);
    const CZ = "--touch-hotbar-ends-spare";

    function KZ(ZZ, fZ) {
      return parseFloat(getComputedStyle(ZZ.documentElement).getPropertyValue(fZ))
    }

    function vZ(ZZ) {
      var fZ, QZ;
      if (KZ(ZZ, CZ) >= 0) return "ends";
      const aZ = ZZ.defaultView;
      return (!0 === (null === aZ || void 0 === aZ || null === (fZ = aZ.matchMedia) || void 0 === fZ ? void 0 : fZ.call(aZ, yZ.d).matches) || !0 === (null === aZ || void 0 === aZ || null === (QZ = aZ.matchMedia) || void 0 === QZ ? void 0 : QZ.call(aZ, yZ.g).matches)) && !ZZ.documentElement.classList.contains(IZ.k) && KZ(ZZ, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, uZ, , qZ] = IZ.O, zZ = new WeakMap;

    function hZ(ZZ) {
      var fZ;
      const QZ = GZ.b.isHeld(),
        aZ = (0, gZ.s)(),
        rZ = null !== (fZ = zZ.get(aZ)) && void 0 !== fZ ? fZ : new Map,
        NZ = function() {
          const {
            left: ZZ,
            right: fZ
          } = sZ.e.get("notchSize"), {
            style: QZ,
            classList: aZ
          } = document.documentElement;
          return [...(0, pZ.f)(((ZZ, fZ) => [ZZ, (0, yZ.i)(ZZ, fZ), (0, yZ.p)(ZZ, fZ)])), sZ.e.get("isTouchScreen"), Math.min(ZZ, fZ), Math.max(ZZ, fZ), QZ.getPropertyValue("--ui-size"), QZ.getPropertyValue(qZ), QZ.getPropertyValue(uZ), aZ.contains(IZ.k)].join("|")
        }(),
        hZ = rZ.get(NZ);
      if (void 0 !== hZ && ("ends" !== hZ.place || hZ.join === ZZ)) return hZ.place;
      const oZ = vZ(document);
      return void 0 !== hZ ? (hZ.join = ZZ, QZ || "bagOnly" !== oZ || (hZ.place = oZ), hZ.place) : (QZ || Number.isNaN(KZ(document, CZ)) || zZ.set(aZ, rZ.set(NZ, {
        place: oZ,
        join: ZZ
      })), oZ)
    }

    function oZ() {
      const ZZ = (0, pZ.o)(((ZZ, fZ) => `${ZZ}:${(0,yZ.i)(ZZ,fZ)?"portrait":"landscape"}`)),
        {
          left: fZ,
          right: QZ
        } = (0, sZ.p)(["notchSize"]).notchSize,
        gZ = (0, NZ.k)(),
        [CZ, KZ] = (0, aZ.useState)((() => hZ(gZ))),
        vZ = (0, aZ.useCallback)((() => {
          GZ.b.heldHudSize() || KZ(hZ(gZ))
        }), [gZ]);
      return (0, aZ.useLayoutEffect)(vZ, [vZ, ZZ, fZ, QZ]), (0, rZ.i)(IZ.f, vZ), (0, aZ.useEffect)((() => GZ.b.onRelease(vZ)), [vZ]), CZ
    }
  },
  8197: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => CZ,
      f: () => IZ,
      i: () => uZ
    });
    var aZ = QZ(74),
      sZ = QZ(23),
      GZ = QZ(8191),
      pZ = QZ(4719),
      yZ = QZ(8204),
      rZ = QZ(8208),
      NZ = QZ(6829);

    function gZ(ZZ) {
      const fZ = ZZ.getBoundingClientRect();
      return fZ.width > 0 && fZ.height > 0 ? (0, GZ.h)(fZ) : null
    }

    function IZ(ZZ) {
      if (ZZ.classList.contains("TouchInventoryKey") && ZZ.classList.contains("Hidden")) return null;
      const fZ = ZZ.ownerDocument.documentElement.classList,
        QZ = ZZ.classList.contains("ShopKey") ? "HudHide-shop" : ZZ.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== QZ && (fZ.contains(QZ) || fZ.contains("HudHide-inventory")) ? null : gZ(ZZ)
    }

    function CZ(ZZ) {
      const fZ = gZ(ZZ),
        QZ = ZZ.firstElementChild;
      if (null === fZ) return null;
      const {
        x: aZ,
        y: sZ
      } = (0, GZ.b)(fZ), pZ = QZ.offsetWidth / 2, yZ = QZ.offsetHeight / 2;
      return {
        left: aZ - pZ,
        top: sZ - yZ,
        right: aZ + pZ,
        bottom: sZ + yZ
      }
    }
    const KZ = `.TouchInventoryKey, .TouchSprintKey, ${pZ.d}`;

    function vZ(ZZ, fZ) {
      const QZ = fZ.map((fZ => {
        const QZ = ZZ.ownerDocument.createElement("div");
        return QZ.className = `TouchSlotProbe TouchSlot${fZ}`, {
          slot: fZ,
          probe: QZ
        }
      }));
      ZZ.append(...QZ.map((ZZ => {
        let {
          probe: fZ
        } = ZZ;
        return fZ
      })));
      try {
        const aZ = QZ.map((ZZ => {
          let {
            slot: fZ,
            probe: QZ
          } = ZZ;
          return {
            slot: fZ,
            face: gZ(QZ)
          }
        }));
        if (aZ.every((ZZ => {
            let {
              face: fZ
            } = ZZ;
            return null === fZ
          }))) return null;
        const sZ = [...ZZ.querySelectorAll(":scope > .TouchKeyHit")].filter((ZZ => ZZ.classList.contains("BoostKey") || !fZ.some((fZ => ZZ.classList.contains(`TouchSlot${fZ}`))))).map(CZ),
          pZ = [...ZZ.ownerDocument.querySelectorAll(KZ)].map(IZ);
        return function(ZZ, fZ) {
          const QZ = [...fZ],
            aZ = [],
            sZ = [];
          for (const {
              face: yZ,
              slot: NZ
            }
            of ZZ) null !== yZ && (QZ.some((ZZ => (0, GZ.k)(yZ, ZZ, rZ.e))) ? sZ.push(NZ) : (aZ.push(NZ), QZ.push(yZ)));
          const pZ = [...aZ, ...sZ];
          return ZZ.map((ZZ => {
            let {
              slot: fZ,
              face: QZ
            } = ZZ;
            return null === QZ ? fZ : pZ.shift()
          }))
        }(aZ, [...sZ, ...pZ].filter((ZZ => null !== ZZ)))
      } finally {
        for (const {
            probe: ZZ
          }
          of QZ) ZZ.remove()
      }
    }

    function uZ(ZZ, fZ) {
      const [QZ, GZ] = (0, aZ.useState)((() => (0, yZ.j)(ZZ)));
      return (0, aZ.useLayoutEffect)((() => {
        var QZ;
        const aZ = fZ.current;
        if (!aZ) return;
        const rZ = (0, yZ.j)(ZZ),
          gZ = () => {
            const ZZ = vZ(aZ, rZ);
            GZ((fZ => {
              const QZ = null !== ZZ && void 0 !== ZZ ? ZZ : fZ.length === rZ.length ? fZ : rZ;
              return QZ.join() === fZ.join() ? fZ : QZ
            }))
          };
        gZ(), window.addEventListener("resize", gZ);
        const IZ = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(gZ);
        null === IZ || void 0 === IZ || IZ.observe(null !== (QZ = aZ.closest(".BottomRightElements")) && void 0 !== QZ ? QZ : aZ);
        const CZ = [(0, sZ.p)(pZ.f, gZ), (0, sZ.p)(NZ.c, gZ), (0, sZ.p)(pZ.w, gZ)];
        return () => {
          window.removeEventListener("resize", gZ), null === IZ || void 0 === IZ || IZ.disconnect();
          for (const ZZ of CZ) ZZ()
        }
      }), [ZZ, fZ]), QZ.length === (0, yZ.j)(ZZ).length ? QZ : (0, yZ.j)(ZZ)
    }
  },
  8191: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      D: () => qZ,
      E: () => GZ,
      b: () => sZ,
      e: () => NZ,
      h: () => aZ,
      j: () => zZ,
      k: () => uZ,
      n: () => CZ,
      o: () => pZ,
      q: () => rZ,
      s: () => KZ,
      u: () => yZ,
      w: () => gZ,
      x: () => vZ,
      z: () => IZ
    });
    const aZ = ZZ => ({
      left: ZZ.left,
      top: ZZ.top,
      right: ZZ.right,
      bottom: ZZ.bottom
    });

    function sZ(ZZ) {
      return {
        x: (ZZ.left + ZZ.right) / 2,
        y: (ZZ.top + ZZ.bottom) / 2
      }
    }

    function GZ(ZZ) {
      return 0 === ZZ.length ? null : ZZ.reduce(((ZZ, fZ) => ({
        left: Math.min(ZZ.left, fZ.left),
        top: Math.min(ZZ.top, fZ.top),
        right: Math.max(ZZ.right, fZ.right),
        bottom: Math.max(ZZ.bottom, fZ.bottom)
      })))
    }

    function pZ(ZZ, fZ) {
      const QZ = Math.max(0, (fZ - (ZZ.right - ZZ.left)) / 2),
        aZ = Math.max(0, (fZ - (ZZ.bottom - ZZ.top)) / 2);
      return {
        left: ZZ.left - QZ,
        top: ZZ.top - aZ,
        right: ZZ.right + QZ,
        bottom: ZZ.bottom + aZ
      }
    }

    function yZ(ZZ, fZ) {
      return {
        left: ZZ.left - fZ,
        top: ZZ.top - fZ,
        right: ZZ.right + fZ,
        bottom: ZZ.bottom + fZ
      }
    }

    function rZ(ZZ) {
      return Array.from(ZZ).flatMap((ZZ => {
        const fZ = ZZ.getBoundingClientRect();
        return fZ.width > 0 && fZ.height > 0 ? [aZ(fZ)] : []
      }))
    }

    function NZ(ZZ, fZ) {
      return fZ.x >= ZZ.left && fZ.x <= ZZ.right && fZ.y >= ZZ.top && fZ.y <= ZZ.bottom
    }

    function gZ(ZZ, fZ, QZ) {
      let aZ = null,
        GZ = 1 / 0;
      for (const {
          id: sZ,
          box: pZ
        }
        of fZ) {
        const fZ = (pZ.right - pZ.left) * (pZ.bottom - pZ.top);
        NZ(pZ, ZZ) && fZ < GZ && (GZ = fZ, aZ = sZ)
      }
      if (null !== aZ) return aZ;
      let yZ = 1 / 0;
      for (const {
          id: rZ,
          box: gZ
        }
        of fZ) {
        if (!NZ(pZ(gZ, QZ), ZZ)) continue;
        const fZ = sZ(gZ),
          GZ = Math.hypot(ZZ.x - fZ.x, ZZ.y - fZ.y);
        GZ < yZ && (yZ = GZ, aZ = rZ)
      }
      return aZ
    }

    function IZ(ZZ, fZ, QZ) {
      return {
        left: QZ.left,
        top: QZ.top,
        right: ZZ - QZ.right,
        bottom: fZ - QZ.bottom
      }
    }

    function CZ(ZZ, fZ, QZ, aZ) {
      const sZ = (ZZ, fZ, QZ) => Math.max(Math.min(fZ, 0), Math.min(Math.max(QZ, 0), ZZ));
      return {
        x: sZ(fZ, aZ.left - ZZ.left, aZ.right - ZZ.right),
        y: sZ(QZ, aZ.top - ZZ.top, aZ.bottom - ZZ.bottom)
      }
    }

    function KZ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = ZZ.dx * aZ + fZ,
        pZ = ZZ.dy * sZ + QZ,
        yZ = ZZ => Math.max(-1, Math.min(1, ZZ));
      return {
        dx: yZ(GZ / aZ),
        dy: yZ(pZ / sZ)
      }
    }

    function vZ(ZZ, fZ, QZ, aZ) {
      return fZ <= 0 || QZ <= 0 ? 1 : Math.max(.05, Math.min(1, ZZ / fZ, aZ / QZ))
    }

    function uZ(ZZ, fZ, QZ) {
      return Math.min(ZZ.right, fZ.right) - Math.max(ZZ.left, fZ.left) > QZ && Math.min(ZZ.bottom, fZ.bottom) - Math.max(ZZ.top, fZ.top) > QZ
    }

    function qZ(ZZ, fZ) {
      const QZ = (ZZ, fZ, QZ, aZ) => fZ - ZZ > aZ - QZ ? QZ - ZZ > fZ - aZ ? aZ - fZ : QZ - ZZ : ZZ < QZ ? QZ - ZZ : fZ > aZ ? aZ - fZ : 0;
      return {
        x: QZ(ZZ.left, ZZ.right, fZ.left, fZ.right),
        y: QZ(ZZ.top, ZZ.bottom, fZ.top, fZ.bottom)
      }
    }

    function zZ(ZZ, fZ, QZ) {
      return uZ(ZZ, {
        left: 0,
        top: 0,
        right: fZ,
        bottom: QZ
      }, 0)
    }
  },
  8217: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => qZ,
      F: () => uZ,
      e: () => IZ,
      i: () => SZ,
      m: () => WZ,
      n: () => CZ,
      r: () => hZ,
      t: () => vZ,
      v: () => AZ,
      w: () => eZ,
      x: () => LZ,
      y: () => KZ,
      z: () => zZ
    });
    var aZ = QZ(8191),
      sZ = QZ(4645);
    const GZ = {
        sprint: "joystick",
        quickChat: "chat",
        jump: "cluster",
        crouch: "cluster",
        attack: "cluster",
        use: "cluster",
        extra: "cluster",
        game: "cluster",
        zoom: "cluster",
        drop: "cluster",
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(sZ.L.map((ZZ => [ZZ, "menu"])))
      },
      pZ = {
        ...GZ,
        ...Object.fromEntries(sZ.Z.map((ZZ => [ZZ, "menuRow"])))
      },
      yZ = ["menuRow", "menuChat", "social"],
      rZ = sZ.E.filter((ZZ => !yZ.includes(ZZ))),
      NZ = rZ.filter((ZZ => !(0, sZ.S)(ZZ, !0) && "chat" !== ZZ && "quickChat" !== ZZ)).flatMap((ZZ => "menu" === ZZ ? ["menuRow", ...sZ.Z] : [ZZ])),
      gZ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = fZ ? pZ : GZ;
        return (fZ ? NZ : rZ).filter((fZ => QZ[fZ] === ZZ))
      },
      IZ = new Set(gZ("cluster")),
      CZ = new Set(gZ("inventory")),
      KZ = ZZ => "inventory" === ZZ || CZ.has(ZZ),
      vZ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = (fZ ? pZ : GZ)[ZZ];
        return void 0 === QZ ? [] : [QZ, ...vZ(QZ, fZ)]
      },
      uZ = function(ZZ) {
        return [ZZ, ...vZ(ZZ, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      qZ = (ZZ, fZ, QZ) => "bag" === ZZ && fZ ? QZ("inventory") ? ["inventory"] : QZ("shop") ? [ZZ, "shop"] : [ZZ] : [ZZ],
      zZ = (ZZ, fZ, QZ, sZ) => {
        const GZ = ZZ => {
          const GZ = fZ[ZZ],
            {
              x: pZ,
              y: yZ
            } = GZ && sZ(ZZ) ? (0, aZ.D)(GZ, QZ) : {
              x: 0,
              y: 0
            };
          return GZ && {
            left: GZ.left + pZ,
            top: GZ.top + yZ,
            right: GZ.right + pZ,
            bottom: GZ.bottom + yZ
          }
        };
        return ZZ.flatMap((ZZ => {
          const pZ = fZ[ZZ];
          if ("inventory" !== ZZ || !pZ || pZ.right - pZ.left <= QZ.right - QZ.left && pZ.bottom - pZ.top <= QZ.bottom - QZ.top) return [ZZ];
          const [yZ, rZ] = [GZ("shop"), GZ("bag")];
          return yZ && rZ && !(0, aZ.k)(yZ, rZ, 0) ? ["shop", "bag"].filter(sZ) : [ZZ]
        }))
      },
      hZ = new Map([
        ["cluster", IZ],
        ["inventory", CZ]
      ]),
      oZ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: ZZ,
          label: `hudLayout:${ZZ}`,
          ...sZ.C[ZZ],
          parent: (fZ ? pZ : GZ)[ZZ]
        }
      },
      nZ = ["cluster"],
      JZ = ZZ => {
        const fZ = ZZ ? pZ : GZ,
          QZ = fZ => [fZ, ...gZ(fZ, ZZ).flatMap(QZ)],
          aZ = [...nZ, ...(ZZ ? NZ : rZ).filter((ZZ => !nZ.includes(ZZ) && !fZ[ZZ]))];
        return aZ.flatMap(QZ).map((fZ => oZ(fZ, ZZ)))
      },
      cZ = JZ(!1),
      bZ = JZ(!0),
      AZ = ZZ => ZZ ? bZ : cZ,
      WZ = Object.fromEntries(sZ.E.map((ZZ => [ZZ, oZ(ZZ)]))),
      SZ = "data-hud-el";

    function LZ(ZZ, fZ, QZ, aZ) {
      const sZ = QZ(function(ZZ, fZ) {
          return "attack" !== ZZ || fZ ? WZ[ZZ].label : "hudLayout:attackContext"
        }(ZZ, fZ)),
        GZ = aZ[ZZ];
      return GZ ? QZ("hudLayout:slotWithKey", {
        slot: sZ,
        key: GZ
      }) : sZ
    }

    function eZ(ZZ, fZ, QZ, aZ) {
      return ZZ.map((ZZ => LZ(ZZ, fZ, QZ, aZ))).join(", ")
    }
  },
  8204: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => sZ,
      i: () => aZ,
      j: () => GZ,
      k: () => IZ,
      l: () => rZ,
      m: () => gZ,
      p: () => NZ,
      t: () => yZ
    });
    const aZ = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      sZ = {
        J: "jump",
        C: "crouch",
        A: "attack",
        P: "attack",
        U: "use",
        X: "extra",
        G: "game",
        Z: "zoom",
        D: "drop"
      };

    function GZ(ZZ) {
      return ZZ ? ["X"] : ["P", "X"]
    }
    const pZ = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function yZ(ZZ) {
      const fZ = ZZ.querySelector(".InGameUi .TouchComponentsButtons");
      if (!fZ) return pZ;
      const QZ = {},
        sZ = {};
      for (const pZ of aZ) {
        const ZZ = fZ.querySelector(`.TouchSlot${pZ} > .TouchKey`);
        if (ZZ) {
          var GZ, yZ;
          QZ[pZ] = ZZ.cloneNode(!0);
          const fZ = (null !== (GZ = null === (yZ = ZZ.querySelector(".TouchKeyLabel")) || void 0 === yZ ? void 0 : yZ.textContent) && void 0 !== GZ ? GZ : "").split(/\s+/).filter((ZZ => !/[\d\xd7]/.test(ZZ))).join(" ");
          fZ && (sZ[pZ] = fZ)
        }
      }
      const rZ = fZ => {
          const QZ = ZZ.querySelector(`.InGameUi ${fZ}`);
          return null !== QZ && !QZ.classList.contains("Hidden")
        },
        NZ = [...ZZ.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ZZ => ZZ.cloneNode(!0)));
      return {
        faces: Object.keys(QZ).length > 0 ? QZ : null,
        names: sZ,
        shop: rZ(".TouchInventoryKey.ShopKey"),
        bag: rZ(".TouchInventoryKey.BagKey"),
        sprint: rZ(".TouchSprintHit"),
        items: NZ.length > 0 ? NZ : null
      }
    }

    function rZ(ZZ, fZ) {
      const {
        faces: QZ
      } = ZZ;
      return null === QZ || aZ.some((ZZ => sZ[ZZ] === fZ && void 0 !== QZ[ZZ]))
    }

    function NZ(ZZ, fZ) {
      const QZ = {};
      for (const aZ of [...GZ(fZ), "G"]) {
        const fZ = ZZ.names[aZ];
        fZ && (QZ[sZ[aZ]] = fZ)
      }
      return QZ
    }

    function gZ(ZZ, fZ) {
      const {
        faces: QZ
      } = ZZ;
      if (null === QZ) return [];
      const aZ = new Set(Object.keys(QZ).map((ZZ => sZ[ZZ])));
      return GZ(fZ).filter((ZZ => !aZ.has(sZ[ZZ])))
    }

    function IZ(ZZ, fZ) {
      ZZ.replaceChildren(...[...fZ.childNodes].map((ZZ => ZZ.cloneNode(!0))))
    }
  },
  8208: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      h: () => gZ
    });
    var aZ = QZ(8191),
      sZ = QZ(8217),
      GZ = QZ(4645),
      pZ = QZ(4707);
    const yZ = 2,
      rZ = new Set(["effects"]),
      NZ = (ZZ, fZ, QZ, aZ) => {
        const yZ = (0, sZ.t)(fZ, aZ).includes(ZZ) ? ZZ : (0, sZ.t)(ZZ, aZ).includes(fZ) ? fZ : null;
        if (null === yZ || "joystick" === yZ || "chat" === yZ) return !1;
        const rZ = yZ === ZZ ? fZ : ZZ;
        if ((0, GZ.V)(yZ)) return (0, pZ.t)(rZ, QZ.hudElements[rZ], aZ);
        if ("hotbar" !== yZ || !(0, sZ.y)(rZ)) return !0;
        if ((0, GZ.O)(QZ.hudElements[rZ]) || (0, GZ.O)(QZ.hudElements.inventory)) return !1;
        return !(QZ.hudLocked.includes(rZ) || QZ.hudLocked.includes("inventory")) || (0, GZ.N)(QZ.hudElements.hotbar)
      };

    function gZ(ZZ, fZ, QZ) {
      let pZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const gZ = ZZ => (0, sZ.F)(ZZ, pZ).some((ZZ => (0, GZ.y)(QZ.hudElements, ZZ)));
      if (gZ(ZZ) || rZ.has(ZZ)) return [];
      const IZ = ZZ => {
          var fZ, aZ;
          return "shop" === ZZ && 1 !== (null !== (fZ = null === (aZ = QZ.hudElements.bag) || void 0 === aZ ? void 0 : aZ[2]) && void 0 !== fZ ? fZ : 1) || (0, sZ.F)(ZZ, pZ).some((ZZ => void 0 !== QZ.hudElements[ZZ]))
        },
        CZ = sZ.r.get(ZZ),
        KZ = fZ.filter((fZ => {
          let {
            id: QZ
          } = fZ;
          return CZ ? CZ.has(QZ) && !gZ(QZ) : QZ === ZZ
        })),
        vZ = new Set;
      for (const sZ of fZ) sZ.id === ZZ || null !== CZ && void 0 !== CZ && CZ.has(sZ.id) || vZ.has(sZ.id) || gZ(sZ.id) || rZ.has(sZ.id) || KZ.some((ZZ => {
        let {
          id: fZ,
          box: GZ
        } = ZZ;
        return !NZ(fZ, sZ.id, QZ, pZ) && (IZ(fZ) || IZ(sZ.id)) && (0, aZ.k)(GZ, sZ.box, yZ)
      })) && vZ.add(sZ.id);
      return [...vZ]
    }
  },
  8147: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);