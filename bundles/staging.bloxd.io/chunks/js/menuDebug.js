export const id = 57;
export const ids = [57];
export const modules = {
  8154: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      startMenuDebug: () => gZ
    });
    var aZ = QZ(23),
      sZ = QZ(2637),
      GZ = QZ(2275),
      pZ = QZ(1381),
      yZ = QZ(1364),
      rZ = QZ(8158);

    function NZ(ZZ, fZ) {
      try {
        return ZZ()
      } catch {
        return fZ
      }
    }

    function gZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const fZ = ZZ.document,
        QZ = (0, rZ.c)({
          log: ZZ => {
            (0, GZ.i)("menu", ZZ)
          },
          now: () => ZZ.performance.now(),
          page: () => ({
            locked: null !== fZ.pointerLockElement,
            hidden: "hidden" === fZ.visibilityState,
            focused: fZ.hasFocus()
          }),
          chestOpen: () => NZ((() => null !== sZ.gameBridge.latest("inventory").chest), !1),
          alive: () => NZ((() => sZ.gameBridge.latest("localPlayerAlive")), !0),
          everythingMenu: () => (0, rZ.g)(yZ.f.stack()),
          inGameMenu: () => (0, pZ.x)(yZ.f.stack()),
          defer: ZZ => {
            queueMicrotask(ZZ)
          }
        });
      return ZZ.addEventListener("keydown", (ZZ => {
        const fZ = ZZ.repeat ? null : (0, rZ.i)(ZZ);
        null !== fZ && QZ.signal(fZ)
      }), {
        capture: !0,
        passive: !0
      }), ZZ.addEventListener("pointerdown", (() => {
        QZ.signal(null === fZ.pointerLockElement ? "click" : "playClick")
      }), {
        capture: !0,
        passive: !0
      }), ZZ.addEventListener("blur", (() => {
        QZ.signal("blur")
      })), fZ.addEventListener("pointerlockchange", (() => {
        null === fZ.pointerLockElement && QZ.signal("lockLost")
      })), fZ.addEventListener("fullscreenchange", (() => {
        null === fZ.fullscreenElement && QZ.signal("fullscreenExit")
      })), fZ.addEventListener("visibilitychange", (() => {
        "hidden" === fZ.visibilityState && QZ.signal("hidden")
      })), aZ.l.subscribe("appManagerUpdated|menuStack", (ZZ => {
        QZ.everythingMenuChanged((0, rZ.g)(ZZ)), QZ.inGameMenuChanged((0, pZ.x)(ZZ))
      })), sZ.gameBridge.subscribe("chestToggled", (ZZ => {
        QZ.chestToggled(ZZ)
      })), sZ.gameBridge.subscribe("localPlayerAliveSet", (ZZ => {
        ZZ || QZ.signal("death")
      })), QZ
    }
  },
  8158: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ,
      g: () => NZ,
      i: () => KZ
    });
    var aZ = QZ(7364),
      sZ = QZ(1381);
    const GZ = 300,
      pZ = 2e3,
      yZ = 500,
      rZ = 40;

    function NZ(ZZ) {
      const fZ = ZZ.findLast((ZZ => "dialog" !== ZZ.kind));
      return void 0 === fZ ? null : (0, sZ.w)(fZ)
    }

    function gZ(ZZ) {
      const fZ = (null !== ZZ && void 0 !== ZZ ? ZZ : "").trim().replace(/[\s=,:]+/g, ".").slice(0, rZ);
      return "" === fZ ? "-" : fZ
    }

    function IZ(ZZ) {
      return ZZ ? "1" : "0"
    }

    function CZ(ZZ) {
      const fZ = new Map;
      let QZ = 0,
        aZ = ZZ.everythingMenu(),
        sZ = ZZ.inGameMenu(),
        rZ = "inventory" === sZ && ZZ.chestOpen(),
        NZ = null,
        CZ = !1;
      const KZ = aZ => {
        ZZ.defer((() => {
          (fZ => {
            if (!CZ) {
              if (QZ === GZ) return CZ = !0, void ZZ.log(`menu line cap reached: ${GZ} lines logged this page load`);
              QZ++, ZZ.log(fZ)
            }
          })(`${aZ} ${function(ZZ,fZ){const QZ=[...ZZ].filter((ZZ=>{let[,QZ]=ZZ;return fZ-QZ<=pZ})).sort(((ZZ,fZ)=>fZ[1]-ZZ[1])).map((ZZ=>{let[QZ,aZ]=ZZ;return`
            $ {
              QZ
            }: $ {
              Math.max(0, Math.round(fZ - aZ))
            }
            `}));return QZ.length>0?`
            recent = $ {
              QZ.join(",")
            }
            `:"via=programmatic"}(fZ,ZZ.now())} ${(()=>{const fZ=ZZ.page();return`locked=${IZ(fZ.locked)} hidden=${IZ(fZ.hidden)} focus=${IZ(fZ.focused)}`})()}`)
        }))
      };
      return {
        signal: QZ => {
          fZ.set(QZ, ZZ.now())
        },
        everythingMenuChanged: ZZ => {
          const fZ = aZ;
          aZ = ZZ, null === fZ && null !== ZZ ? KZ(`menu open name=${gZ(ZZ)}`) : null !== fZ && null === ZZ && KZ(`menu close name=${gZ(fZ)}`)
        },
        inGameMenuChanged: fZ => {
          const QZ = sZ;
          if (sZ = fZ, "inventory" === fZ) return void(rZ = ZZ.chestOpen() || null !== NZ && ZZ.now() - NZ <= yZ);
          const aZ = "inventory" === QZ && (rZ || ZZ.chestOpen());
          rZ = !1, aZ && KZ(`chest close to=${gZ(fZ)} menu=${gZ(ZZ.everythingMenu())} alive=${IZ(ZZ.alive())}`)
        },
        chestToggled: QZ => {
          if (!QZ) return void fZ.set("serverClose", ZZ.now());
          NZ = ZZ.now();
          KZ(`chest open again=${IZ("inventory"===sZ)}`)
        }
      }
    }

    function KZ(ZZ) {
      return "Escape" === ZZ.key ? "escape" : (0, aZ.g)(ZZ.target) ? null : "Tab" === ZZ.key ? "tab" : "key"
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);