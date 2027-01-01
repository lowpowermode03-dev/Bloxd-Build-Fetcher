export const id = 276;
export const ids = [275, 276];
export const modules = {
  55266: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      CharacterPreview: () => aC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(6490),
      yC = zC(830),
      kC = zC(5500),
      GC = zC(3857),
      vC = zC(40123),
      pC = zC(6441),
      nC = zC(119),
      MC = zC(42316),
      NC = zC(3872),
      iC = zC(1707),
      tC = zC(3849),
      JC = zC(3863),
      fC = zC(39660),
      UC = zC(1449);

    function SC(CC, FC, zC, IC) {
      let {
        framing: wC,
        owner: cC
      } = zC;
      try {
        (0, iC.logClientErrorFromEveryPage)(FC, {
          site: "characterPreview",
          step: CC,
          framing: wC,
          owner: cC,
          client: vC.h.client(),
          ...null === IC || void 0 === IC ? void 0 : IC()
        })
      } catch (gC) {
        console.warn("Failed to log the character preview's failure", gC)
      }
    }

    function PC(CC, FC) {
      var zC, IC;
      const wC = FC ? Promise.resolve(null === (zC = CC.untilNametagSet) || void 0 === zC ? void 0 : zC.call(CC)).then((() => {
        var FC;
        return null === (FC = CC.untilShown) || void 0 === FC ? void 0 : FC.call(CC)
      })) : null === (IC = CC.untilShown) || void 0 === IC ? void 0 : IC.call(CC);
      return wC ? new Promise((CC => {
        const FC = setTimeout(CC, 1e4);
        wC.finally((() => {
          clearTimeout(FC), CC()
        }))
      })) : Promise.resolve()
    }
    const WC = new Set;

    function VC(CC, FC, zC, IC, wC) {
      WC.has(zC.owner) || (WC.add(zC.owner), SC("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), zC, (() => {
        var FC;
        return {
          ...null === (FC = CC.drawWaitState) || void 0 === FC ? void 0 : FC.call(CC),
          ...(0, fC.deviceLogFields)()
        }
      }))), IC(!1), FC.then((CC => {
        CC && wC()
      }))
    }
    const aC = (0, cC.memo)((0, cC.forwardRef)((function(CC, FC) {
      let {
        onReady: zC,
        onDrawn: IC,
        onLateDrawn: iC,
        onSetupFailed: fC,
        owner: WC = "other",
        framing: aC = "player",
        forcedCosmetics: HC,
        Wk: RC,
        emotePlaySeq: OC,
        turntableFromYaw: bC = null,
        openingTurn: xC = 0,
        nametag: ZC,
        loadingCover: EC = !0,
        loadingOutfit: QC,
        loadingAwaits: DC,
        zoom: uC,
        still: qC = !1,
        OF: dC = !1
      } = CC;
      const hC = (0, cC.useRef)(null),
        {
          width: TC,
          height: BC
        } = (0, gC.e)(hC),
        XC = dC && !(0, nC.isMobile)() && "desktop" === (0, nC.getPlatformType)() ? MC.d : void 0,
        mC = (0, cC.useRef)(null),
        LC = (0, cC.useRef)({}),
        lC = (0, cC.useRef)({}),
        [eC, sC] = (0, cC.useState)(0),
        jC = (0, cC.useRef)(0),
        KC = eC > 0,
        YC = (0, cC.useRef)(zC);
      YC.current = zC;
      const rC = (0, cC.useRef)(IC);
      rC.current = IC;
      const AC = (0, cC.useRef)(iC);
      AC.current = iC;
      const oC = (0, cC.useRef)(fC);
      oC.current = fC;
      const CF = (0, cC.useRef)(null),
        FF = (0, cC.useRef)(!1),
        zF = (0, cC.useRef)(ZC);
      zF.current = ZC;
      const IF = (0, cC.useRef)(xC),
        wF = (0, cC.useRef)(uC);
      wF.current = uC;
      const cF = (0, cC.useRef)(uC),
        gF = (0, cC.useRef)(0),
        yF = (0, cC.useRef)(DC);
      yF.current = DC;
      const kF = (0, cC.useRef)(!1),
        [GF, vF] = (0, cC.useState)(!0),
        pF = (0, cC.useRef)(!0),
        nF = (0, cC.useCallback)((CC => {
          pF.current = CC, vF(CC)
        }), []),
        MF = EC && GF,
        [NF, iF] = (0, cC.useState)(MF),
        [tF, JF] = (0, cC.useState)(!1);
      NF !== MF && (iF(MF), JF(!MF && EC));
      const fF = (0, cC.useCallback)((() => {
          JF(!1)
        }), []),
        [UF, SF] = (0, cC.useState)(),
        PF = Object.keys(LC.current).length > 0 ? LC.current : null !== QC && void 0 !== QC ? QC : {},
        WF = null !== UF && void 0 !== UF ? UF : (0, JC.q)(PF, HC),
        VF = (0, cC.useRef)({
          framing: aC,
          owner: WC
        }),
        aF = (0, cC.useCallback)((() => {
          const CC = mC.current,
            FC = Boolean(rC.current) && !FF.current,
            zC = pF.current;
          if (!CC || !FC && !zC || !kF.current || "outfit" === yF.current) return;
          const IC = {};
          CF.current = IC, queueMicrotask((() => {
            if (CF.current !== IC) return;
            zC && mC.current === CC && SF((0, JC.q)(LC.current, lC.current));
            const wC = Promise.all(yC.r.map((FC => CC.untilDrawn(FC)))),
              cC = wC.then((() => PC(CC, "nametag" === yF.current))).then((() => {
                var FC;
                return !(null !== (FC = CC.cantDraw) && void 0 !== FC && FC.call(CC))
              }), (FC => (console.error("Failed to draw the character preview", FC), mC.current === CC && CF.current === IC && CC.isReady() && SC("draw", FC, VF.current), !1))),
              gC = new Promise((CC => {
                setTimeout((() => {
                  CC("capped")
                }), 1e4)
              })),
              kC = wC.then((() => "ended"), (() => "ended"));
            Promise.race([kC, gC]).then((CC => "capped" === CC ? CC : cC)).then((wC => {
              if (mC.current !== CC || CF.current !== IC) return;
              zC && pF.current && nF(!1);
              const gC = rC.current;
              FC && !FF.current && gC && (FF.current = !0, "capped" === wC ? VC(CC, cC, VF.current, gC, (() => {
                var FC;
                mC.current === CC && CF.current === IC && CC.isReady() && (null === (FC = AC.current) || void 0 === FC || FC.call(AC))
              })) : gC(wC))
            }))
          }))
        }), [nF]);
      return (0, cC.useImperativeHandle)(FC, (() => {
        const CC = (CC, FC) => {
          var zC;
          (LC.current[CC] = FC, null !== HC && void 0 !== HC && HC[CC]) || (null === (zC = mC.current) || void 0 === zC || zC.setCosmetic(CC, FC), aF())
        };
        return {
          updateCosmetic: CC,
          setAllCosmetics(FC) {
            for (const IC of yC.r) {
              var zC;
              CC(IC, null !== (zC = FC[IC]) && void 0 !== zC ? zC : (0, kC.c)(IC))
            }
          },
          isReady() {
            var CC, FC;
            return null !== (CC = null === (FC = mC.current) || void 0 === FC ? void 0 : FC.isReady()) && void 0 !== CC && CC
          },
          resetCamera() {
            var CC;
            null === (CC = mC.current) || void 0 === CC || CC.resetCamera()
          },
          setOrbit(CC) {
            var FC;
            null === (FC = mC.current) || void 0 === FC || FC.setOrbit(CC)
          },
          turnCamera(CC) {
            var FC;
            const zC = GC.c[aC];
            null === (FC = mC.current) || void 0 === FC || FC.setOrbit({
              ...zC,
              yaw: zC.yaw + CC
            })
          },
          async ensureReadyForCapture(CC) {
            var FC;
            await (null === (FC = mC.current) || void 0 === FC ? void 0 : FC.untilDrawn(CC))
          },
          getDevTools() {
            var CC;
            return null !== (CC = mC.current) && void 0 !== CC && CC.isReady() ? mC.current.dev : null
          },
          hideNametag() {
            var CC;
            return gF.current++, null === (CC = mC.current) || void 0 === CC || CC.setNametag(null), () => {
              var CC, FC;
              (gF.current--, 0 === gF.current) && (null === (CC = mC.current) || void 0 === CC || CC.setNametag(null !== (FC = zF.current) && void 0 !== FC ? FC : null))
            }
          }
        }
      }), [HC, aC, aF]), (0, cC.useEffect)((() => {
        const CC = pC.e.register(WC);
        let FC = !0;
        return (() => {
          const CC = vC.h.openCharacter(hC.current, aC);
          mC.current = CC, lC.current = {}, sC(0), CC.ready.then((() => {
            if (FC && mC.current === CC) {
              if (jC.current++, sC(jC.current), cF.current = wF.current, void 0 !== wF.current && CC.setZoom(wF.current), 0 !== IF.current) {
                const FC = GC.c[aC];
                CC.setOrbit({
                  ...FC,
                  yaw: FC.yaw + IF.current
                })
              }
              YC.current()
            }
          })).catch((zC => {
            var IC;
            (console.error("Failed to set up the character preview", zC), FC && mC.current === CC) && (nF(!1), SC("setup", zC, VF.current), null === (IC = oC.current) || void 0 === IC || IC.call(oC))
          }))
        })(), () => {
          FC = !1, CC();
          mC.current.close(), mC.current = null
        }
      }), []), (0, cC.useEffect)((() => {
        mC.current.setStill(qC)
      }), [qC]), (0, cC.useEffect)((() => {
        TC <= 0 || BC <= 0 || mC.current.resize(TC, BC, XC)
      }), [TC, BC, XC]), (0, cC.useEffect)((() => {
        if (!KC || cF.current === uC) return;
        cF.current = uC;
        const CC = mC.current;
        void 0 === uC ? (CC.resetCamera(), CC.setOrbit(GC.c[aC])) : CC.setZoom(uC)
      }), [uC, KC, aC]), (0, cC.useEffect)((() => {
        if (0 === eC) return;
        const CC = lC.current;
        for (const FC of yC.r) {
          const zC = null === HC || void 0 === HC ? void 0 : HC[FC],
            IC = CC[FC];
          zC && zC !== IC ? mC.current.setCosmetic(FC, zC) : !zC && IC && LC.current[FC] && mC.current.setCosmetic(FC, LC.current[FC])
        }
        lC.current = {
          ...HC
        }, kF.current = !0, aF()
      }), [HC, eC, aF]), (0, cC.useEffect)((() => {
        KC && mC.current.playEmote(null !== RC && void 0 !== RC ? RC : null)
      }), [RC, OC, KC]), (0, cC.useEffect)((() => {
        KC && mC.current.showScene(dC)
      }), [dC, KC]), (0, cC.useEffect)((() => {
        KC && 0 === gF.current && mC.current.setNametag(null !== ZC && void 0 !== ZC ? ZC : null)
      }), [ZC, KC]), (0, cC.useEffect)((() => {
        if (!tF) return;
        const CC = window.setTimeout(fF, 500);
        return () => {
          window.clearTimeout(CC)
        }
      }), [tF, fF]), (0, cC.useEffect)((() => {
        if (!KC || null === bC || MF) return;
        const CC = mC.current,
          {
            pitch: FC,
            radius: zC
          } = GC.c[aC];
        if (CC.setOrbit({
            yaw: (0, JC.n)(bC),
            pitch: FC,
            radius: zC
          }), (0, NC.b)()) return () => {
          mC.current === CC && CC.resetCamera()
        };
        const IC = performance.now();
        let wC = 0;
        const cC = gC => {
          mC.current === CC && (CC.setOrbit({
            yaw: bC + (gC - IC) / 6e3 * 2 * Math.PI,
            pitch: FC,
            radius: zC
          }), wC = requestAnimationFrame(cC))
        };
        return wC = requestAnimationFrame(cC), () => {
          cancelAnimationFrame(wC), mC.current === CC && CC.resetCamera()
        }
      }), [KC, bC, MF]), (0, UC.jsx)("div", {
        className: wC()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: MF
        }),
        ref: hC,
        children: (MF || tF) && (0, UC.jsx)(tC.f, {
          framing: aC,
          OF: dC,
          turntableFromYaw: bC,
          openingTurn: IF.current,
          zoom: uC,
          outfit: WF,
          leaving: !MF,
          onGone: fF
        })
      })
    })))
  },
  39660: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      deviceLogFields: () => gC
    });
    var IC = zC(3348),
      wC = zC(1031);

    function cC(CC) {
      return "number" === typeof CC && Number.isFinite(CC) && CC > 0 ? String(CC) : "unknown"
    }

    function gC() {
      var CC;
      return {
        gpu: null !== (CC = (0, wC.z)()) && void 0 !== CC ? CC : "unknown",
        deviceMemory: cC((0, IC.u)()),
        cores: cC(navigator.hardwareConcurrency)
      }
    }
  },
  40126: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      d: () => GC
    });
    var IC = zC(2124),
      wC = zC(3857);

    function cC(CC) {
      var FC;
      return {
        ...wC.c.store,
        yaw: wC.c.store.yaw + (null !== (FC = IC.c[CC].previewYaw) && void 0 !== FC ? FC : 0)
      }
    }

    function gC(CC, FC) {
      CC instanceof Promise ? CC.then(FC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : FC(CC)
    }
    class yC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var FC;
        this.view = CC, null === (FC = this.opened) || void 0 === FC || FC.show(CC)
      }
      resize(CC, FC) {
        var zC;
        this.size = {
          width: CC,
          height: FC
        }, null === (zC = this.opened) || void 0 === zC || zC.resize(CC, FC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class kC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), gC(CC, (CC => {
          if (this.closed) CC.close();
          else {
            this.opened = CC, null !== this.size && CC.resize(...this.size);
            for (const [FC, zC] of this.cosmetics) CC.setCosmetic(FC, zC);
            null !== this.armour && CC.setArmour(this.armour), this.still && CC.setStill(!0), this.sceneShown && CC.showScene(!0), this.parked && CC.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, FC) {
        var zC;
        this.cosmetics.set(CC, FC), null === (zC = this.opened) || void 0 === zC || zC.setCosmetic(CC, FC)
      }
      setNametag(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setNametag(CC)
      }
      async untilNametagSet() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilNametagSet) || void 0 === FC ? void 0 : FC.call(CC))
      }
      playEmote(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.playEmote(CC)
      }
      setArmour(CC) {
        var FC;
        this.armour = CC, null === (FC = this.opened) || void 0 === FC || FC.setArmour(CC)
      }
      showScene(CC) {
        var FC;
        this.sceneShown = CC, null === (FC = this.opened) || void 0 === FC || FC.showScene(CC)
      }
      setParked(CC) {
        var FC;
        this.parked = CC, null === (FC = this.opened) || void 0 === FC || FC.setParked(CC)
      }
      setStill(CC) {
        var FC;
        this.still = CC, null === (FC = this.opened) || void 0 === FC || FC.setStill(CC)
      }
      setOrbit(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      setZoom(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setZoom(CC)
      }
      async untilDrawn(CC) {
        var FC;
        await this.ready, await (null === (FC = this.opened) || void 0 === FC ? void 0 : FC.untilDrawn(CC))
      }
      async untilShown() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilShown) || void 0 === FC ? void 0 : FC.call(CC))
      }
      lastShown() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.lastShown()) && void 0 !== CC ? CC : null
      }
      drawWaitState() {
        var CC, FC, zC;
        return null === this.opened ? {
          opened: "false"
        } : null !== (CC = null === (FC = (zC = this.opened).drawWaitState) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : {}
      }
      cantDraw() {
        var CC, FC, zC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC || null === (zC = FC.cantDraw) || void 0 === zC ? void 0 : zC.call(FC)) && void 0 !== CC && CC
      }
      resize() {
        for (var CC, FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        this.size = zC, null === (CC = this.opened) || void 0 === CC || CC.resize(...zC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const GC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(CC) {
        return new yC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new yC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new yC(this.current().openMobLineup(CC))
      }
      client() {
        return this.current().client
      }
      openCharacter(CC, FC) {
        return new kC(this.current().openCharacter(CC, FC))
      }
    }
  },
  40123: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC.c,
      f: () => cC,
      h: () => IC.d
    });
    var IC = zC(40126);
    class wC {
      constructor() {
        this.client = "wasm"
      }
      open(CC) {
        return zC.e(236).then((() => zC(14047))).then((CC => CC.loadWasmPreviews())).then((() => {
          const FC = IC.d.hostNow();
          if (FC === this) throw new Error("the wasm client's previews set no host");
          return CC(FC)
        }))
      }
      openMob(CC) {
        return this.open((FC => FC.openMob(CC)))
      }
      openPet(CC) {
        return this.open((FC => FC.openPet(CC)))
      }
      openMobLineup(CC) {
        return this.open((FC => FC.openMobLineup(CC)))
      }
      openCharacter(CC, FC) {
        return this.open((zC => zC.openCharacter(CC, FC)))
      }
    }

    function cC(CC) {
      return IC.d.openMobLineup(CC)
    }
    IC.d.setDefaultHost((() => new wC))
  },
  42316: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC,
      d: () => wC,
      f: () => gC
    });
    const IC = 4e5,
      wC = 16e5,
      cC = 2;

    function gC(CC, FC, zC) {
      let [wC, gC] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [CC, FC], yC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : IC, kC = Math.min(Number.isFinite(zC) && zC > 0 ? zC : 1, cC);
      const GC = Math.max(0, wC, CC) * Math.max(0, gC, FC) * kC * kC;
      return GC > yC && (kC *= Math.sqrt(yC / GC)), [Math.max(1, Math.floor(Math.max(0, CC) * kC)), Math.max(1, Math.floor(Math.max(0, FC) * kC))]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);