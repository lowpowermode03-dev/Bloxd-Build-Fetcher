export const id = 275;
export const ids = [274, 275];
export const modules = {
  55444: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      CharacterPreview: () => MD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(6387),
      vD = aD(727),
      nD = aD(5382),
      sD = aD(3814),
      ID = aD(40156),
      uD = aD(6348),
      yD = aD(104),
      SD = aD(42346),
      CD = aD(3836),
      FD = aD(1665),
      jD = aD(3805),
      VD = aD(3820),
      eD = aD(39712),
      bD = aD(1435);

    function WD(DD, ED, aD, cD) {
      let {
        framing: mD,
        owner: kD
      } = aD;
      try {
        (0, FD.logClientErrorFromEveryPage)(ED, {
          site: "characterPreview",
          step: DD,
          framing: mD,
          owner: kD,
          client: ID.j.client(),
          ...null === cD || void 0 === cD ? void 0 : cD()
        })
      } catch (TD) {
        console.warn("Failed to log the character preview's failure", TD)
      }
    }
    const wD = new Set;
    const MD = (0, kD.memo)((0, kD.forwardRef)((function(DD, ED) {
      let {
        onReady: aD,
        onDrawn: cD,
        onLateDrawn: FD,
        onSetupFailed: MD,
        owner: AD = "other",
        framing: PD = "player",
        forcedCosmetics: ND,
        nn: GD,
        emotePlaySeq: tD,
        turntableFromYaw: KD = null,
        openingTurn: HD = 0,
        nametag: QD,
        loadingCover: rD = !0,
        loadingOutfit: qD,
        zoom: BD,
        still: JD = !1,
        Ny: RD = !1
      } = DD;
      const XD = (0, kD.useRef)(null),
        {
          width: oD,
          height: LD
        } = (0, TD.b)(XD),
        xD = RD && !(0, yD.isMobile)() && "desktop" === (0, yD.getPlatformType)() ? SD.f : void 0,
        iD = (0, kD.useRef)(null),
        zD = (0, kD.useRef)({}),
        fD = (0, kD.useRef)({}),
        [lD, hD] = (0, kD.useState)(0),
        YD = (0, kD.useRef)(0),
        UD = lD > 0,
        pD = (0, kD.useRef)(aD);
      pD.current = aD;
      const gD = (0, kD.useRef)(cD);
      gD.current = cD;
      const ZD = (0, kD.useRef)(FD);
      ZD.current = FD;
      const OD = (0, kD.useRef)(MD);
      OD.current = MD;
      const dD = (0, kD.useRef)(null),
        DE = (0, kD.useRef)(!1),
        EE = (0, kD.useRef)(QD);
      EE.current = QD;
      const aE = (0, kD.useRef)(HD),
        cE = (0, kD.useRef)(BD);
      cE.current = BD;
      const mE = (0, kD.useRef)(BD),
        kE = (0, kD.useRef)(0),
        TE = (0, kD.useRef)(!1),
        [vE, nE] = (0, kD.useState)(!0),
        sE = (0, kD.useRef)(!0),
        IE = (0, kD.useCallback)((DD => {
          sE.current = DD, nE(DD)
        }), []),
        uE = rD && vE,
        [yE, SE] = (0, kD.useState)(uE),
        [CE, FE] = (0, kD.useState)(!1);
      yE !== uE && (SE(uE), FE(!uE && rD));
      const jE = (0, kD.useCallback)((() => {
          FE(!1)
        }), []),
        [VE, eE] = (0, kD.useState)(),
        bE = Object.keys(zD.current).length > 0 ? zD.current : null !== qD && void 0 !== qD ? qD : {},
        WE = null !== VE && void 0 !== VE ? VE : (0, VD.w)(bE, ND),
        wE = (0, kD.useRef)({
          framing: PD,
          owner: AD
        }),
        ME = (0, kD.useCallback)((() => {
          const DD = iD.current,
            ED = Boolean(gD.current) && !DE.current,
            aD = sE.current;
          if (!DD || !ED && !aD || !TE.current) return;
          const cD = {};
          dD.current = cD, queueMicrotask((() => {
            if (dD.current !== cD) return;
            aD && iD.current === DD && eE((0, VD.w)(zD.current, fD.current));
            const mD = Promise.all(vD.t.map((ED => DD.untilDrawn(ED)))),
              kD = mD.then((() => function(DD) {
                var ED;
                const aD = null === (ED = DD.untilShown) || void 0 === ED ? void 0 : ED.call(DD);
                return aD ? new Promise((DD => {
                  const ED = setTimeout(DD, 1e4);
                  aD.finally((() => {
                    clearTimeout(ED), DD()
                  }))
                })) : Promise.resolve()
              }(DD))).then((() => {
                var ED;
                return !(null !== (ED = DD.cantDraw) && void 0 !== ED && ED.call(DD))
              }), (ED => (console.error("Failed to draw the character preview", ED), iD.current === DD && dD.current === cD && DD.isReady() && WD("draw", ED, wE.current), !1))),
              TD = new Promise((DD => {
                setTimeout((() => {
                  DD("capped")
                }), 1e4)
              })),
              nD = mD.then((() => "ended"), (() => "ended"));
            Promise.race([nD, TD]).then((DD => "capped" === DD ? DD : kD)).then((mD => {
              if (iD.current !== DD || dD.current !== cD) return;
              aD && sE.current && IE(!1);
              const TD = gD.current;
              ED && !DE.current && TD && (DE.current = !0, "capped" === mD ? function(DD, ED, aD, cD, mD) {
                wD.has(aD.owner) || (wD.add(aD.owner), WD("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), aD, (() => {
                  var ED;
                  return {
                    ...null === (ED = DD.drawWaitState) || void 0 === ED ? void 0 : ED.call(DD),
                    ...(0, eD.deviceLogFields)()
                  }
                }))), cD(!1), ED.then((DD => {
                  DD && mD()
                }))
              }(DD, kD, wE.current, TD, (() => {
                var ED;
                iD.current === DD && dD.current === cD && DD.isReady() && (null === (ED = ZD.current) || void 0 === ED || ED.call(ZD))
              })) : TD(mD))
            }))
          }))
        }), [IE]);
      return (0, kD.useImperativeHandle)(ED, (() => {
        const DD = (DD, ED) => {
          var aD;
          (zD.current[DD] = ED, null !== ND && void 0 !== ND && ND[DD]) || (null === (aD = iD.current) || void 0 === aD || aD.setCosmetic(DD, ED), ME())
        };
        return {
          updateCosmetic: DD,
          setAllCosmetics(ED) {
            for (const cD of vD.t) {
              var aD;
              DD(cD, null !== (aD = ED[cD]) && void 0 !== aD ? aD : (0, nD.c)(cD))
            }
          },
          isReady() {
            var DD, ED;
            return null !== (DD = null === (ED = iD.current) || void 0 === ED ? void 0 : ED.isReady()) && void 0 !== DD && DD
          },
          resetCamera() {
            var DD;
            null === (DD = iD.current) || void 0 === DD || DD.resetCamera()
          },
          setOrbit(DD) {
            var ED;
            null === (ED = iD.current) || void 0 === ED || ED.setOrbit(DD)
          },
          turnCamera(DD) {
            var ED;
            const aD = sD.d[PD];
            null === (ED = iD.current) || void 0 === ED || ED.setOrbit({
              ...aD,
              yaw: aD.yaw + DD
            })
          },
          async ensureReadyForCapture(DD) {
            var ED;
            await (null === (ED = iD.current) || void 0 === ED ? void 0 : ED.untilDrawn(DD))
          },
          getDevTools() {
            var DD;
            return null !== (DD = iD.current) && void 0 !== DD && DD.isReady() ? iD.current.dev : null
          },
          hideNametag() {
            var DD;
            return kE.current++, null === (DD = iD.current) || void 0 === DD || DD.setNametag(null), () => {
              var DD, ED;
              (kE.current--, 0 === kE.current) && (null === (DD = iD.current) || void 0 === DD || DD.setNametag(null !== (ED = EE.current) && void 0 !== ED ? ED : null))
            }
          }
        }
      }), [ND, PD, ME]), (0, kD.useEffect)((() => {
        const DD = uD.c.register(AD);
        let ED = !0;
        return (() => {
          const DD = ID.j.openCharacter(XD.current, PD);
          iD.current = DD, fD.current = {}, hD(0), DD.ready.then((() => {
            if (ED && iD.current === DD) {
              if (YD.current++, hD(YD.current), mE.current = cE.current, void 0 !== cE.current && DD.setZoom(cE.current), 0 !== aE.current) {
                const ED = sD.d[PD];
                DD.setOrbit({
                  ...ED,
                  yaw: ED.yaw + aE.current
                })
              }
              pD.current()
            }
          })).catch((aD => {
            var cD;
            (console.error("Failed to set up the character preview", aD), ED && iD.current === DD) && (IE(!1), WD("setup", aD, wE.current), null === (cD = OD.current) || void 0 === cD || cD.call(OD))
          }))
        })(), () => {
          ED = !1, DD();
          iD.current.close(), iD.current = null
        }
      }), []), (0, kD.useEffect)((() => {
        iD.current.setStill(JD)
      }), [JD]), (0, kD.useEffect)((() => {
        oD <= 0 || LD <= 0 || iD.current.resize(oD, LD, xD)
      }), [oD, LD, xD]), (0, kD.useEffect)((() => {
        if (!UD || mE.current === BD) return;
        mE.current = BD;
        const DD = iD.current;
        void 0 === BD ? (DD.resetCamera(), DD.setOrbit(sD.d[PD])) : DD.setZoom(BD)
      }), [BD, UD, PD]), (0, kD.useEffect)((() => {
        if (0 === lD) return;
        const DD = fD.current;
        for (const ED of vD.t) {
          const aD = null === ND || void 0 === ND ? void 0 : ND[ED],
            cD = DD[ED];
          aD && aD !== cD ? iD.current.setCosmetic(ED, aD) : !aD && cD && zD.current[ED] && iD.current.setCosmetic(ED, zD.current[ED])
        }
        fD.current = {
          ...ND
        }, TE.current = !0, ME()
      }), [ND, lD, ME]), (0, kD.useEffect)((() => {
        UD && iD.current.playEmote(null !== GD && void 0 !== GD ? GD : null)
      }), [GD, tD, UD]), (0, kD.useEffect)((() => {
        UD && iD.current.showScene(RD)
      }), [RD, UD]), (0, kD.useEffect)((() => {
        UD && 0 === kE.current && iD.current.setNametag(null !== QD && void 0 !== QD ? QD : null)
      }), [QD, UD]), (0, kD.useEffect)((() => {
        if (!CE) return;
        const DD = window.setTimeout(jE, 500);
        return () => {
          window.clearTimeout(DD)
        }
      }), [CE, jE]), (0, kD.useEffect)((() => {
        if (!UD || null === KD || uE) return;
        const DD = iD.current,
          {
            pitch: ED,
            radius: aD
          } = sD.d[PD];
        if (DD.setOrbit({
            yaw: (0, VD.p)(KD),
            pitch: ED,
            radius: aD
          }), (0, CD.e)()) return () => {
          iD.current === DD && DD.resetCamera()
        };
        const cD = performance.now();
        let mD = 0;
        const kD = TD => {
          iD.current === DD && (DD.setOrbit({
            yaw: KD + (TD - cD) / 6e3 * 2 * Math.PI,
            pitch: ED,
            radius: aD
          }), mD = requestAnimationFrame(kD))
        };
        return mD = requestAnimationFrame(kD), () => {
          cancelAnimationFrame(mD), iD.current === DD && DD.resetCamera()
        }
      }), [UD, KD, uE]), (0, bD.jsx)("div", {
        className: mD()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: uE
        }),
        ref: XD,
        children: (uE || CE) && (0, bD.jsx)(jD.f, {
          framing: PD,
          Ny: RD,
          turntableFromYaw: KD,
          openingTurn: aE.current,
          zoom: BD,
          outfit: WE,
          leaving: !uE,
          onGone: jE
        })
      })
    })))
  },
  39712: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      deviceLogFields: () => TD
    });
    var cD = aD(3295),
      mD = aD(925);

    function kD(DD) {
      return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? String(DD) : "unknown"
    }

    function TD() {
      var DD;
      return {
        gpu: null !== (DD = (0, mD.w)()) && void 0 !== DD ? DD : "unknown",
        deviceMemory: kD((0, cD.w)()),
        cores: kD(navigator.hardwareConcurrency)
      }
    }
  },
  40160: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => sD
    });
    var cD = aD(2134),
      mD = aD(3814);

    function kD(DD) {
      var ED;
      return {
        ...mD.d.store,
        yaw: mD.d.store.yaw + (null !== (ED = cD.d[DD].previewYaw) && void 0 !== ED ? ED : 0)
      }
    }

    function TD(DD, ED) {
      DD instanceof Promise ? DD.then(ED).catch((DD => {
        console.error("Couldn't open the preview", DD)
      })) : ED(DD)
    }
    class vD {
      constructor(DD) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, TD(DD, (DD => {
          this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
        }))
      }
      show(DD) {
        var ED;
        this.view = DD, null === (ED = this.opened) || void 0 === ED || ED.show(DD)
      }
      resize(DD, ED) {
        var aD;
        this.size = {
          width: DD,
          height: ED
        }, null === (aD = this.opened) || void 0 === aD || aD.resize(DD, ED)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    class nD {
      constructor(DD) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), TD(DD, (DD => {
          if (this.closed) DD.close();
          else {
            this.opened = DD, null !== this.size && DD.resize(...this.size);
            for (const [ED, aD] of this.cosmetics) DD.setCosmetic(ED, aD);
            null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.sceneShown && DD.showScene(!0), this.parked && DD.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var DD, ED;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED ? void 0 : ED.isReady()) && void 0 !== DD && DD
      }
      setCosmetic(DD, ED) {
        var aD;
        this.cosmetics.set(DD, ED), null === (aD = this.opened) || void 0 === aD || aD.setCosmetic(DD, ED)
      }
      setNametag(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setNametag(DD)
      }
      playEmote(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.playEmote(DD)
      }
      setArmour(DD) {
        var ED;
        this.armour = DD, null === (ED = this.opened) || void 0 === ED || ED.setArmour(DD)
      }
      showScene(DD) {
        var ED;
        this.sceneShown = DD, null === (ED = this.opened) || void 0 === ED || ED.showScene(DD)
      }
      setParked(DD) {
        var ED;
        this.parked = DD, null === (ED = this.opened) || void 0 === ED || ED.setParked(DD)
      }
      setStill(DD) {
        var ED;
        this.still = DD, null === (ED = this.opened) || void 0 === ED || ED.setStill(DD)
      }
      setOrbit(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setOrbit(DD)
      }
      resetCamera() {
        var DD;
        null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
      }
      setZoom(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setZoom(DD)
      }
      async untilDrawn(DD) {
        var ED;
        await this.ready, await (null === (ED = this.opened) || void 0 === ED ? void 0 : ED.untilDrawn(DD))
      }
      async untilShown() {
        var DD, ED;
        await this.ready, await (null === (DD = this.opened) || void 0 === DD || null === (ED = DD.untilShown) || void 0 === ED ? void 0 : ED.call(DD))
      }
      lastShown() {
        var DD, ED;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED ? void 0 : ED.lastShown()) && void 0 !== DD ? DD : null
      }
      drawWaitState() {
        var DD, ED, aD;
        return null === this.opened ? {
          opened: "false"
        } : null !== (DD = null === (ED = (aD = this.opened).drawWaitState) || void 0 === ED ? void 0 : ED.call(aD)) && void 0 !== DD ? DD : {}
      }
      cantDraw() {
        var DD, ED, aD;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED || null === (aD = ED.cantDraw) || void 0 === aD ? void 0 : aD.call(ED)) && void 0 !== DD && DD
      }
      resize() {
        for (var DD, ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        this.size = aD, null === (DD = this.opened) || void 0 === DD || DD.resize(...aD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    const sD = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(DD) {
        this.host = DD
      }
      setDefaultHost(DD) {
        this.makeDefault = DD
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
      openMob(DD) {
        return new vD(this.current().openMob(DD))
      }
      openPet(DD) {
        return new vD(this.current().openPet(DD))
      }
      openMobLineup(DD) {
        return new vD(this.current().openMobLineup(DD))
      }
      client() {
        return this.current().client
      }
      openCharacter(DD, ED) {
        return new nD(this.current().openCharacter(DD, ED))
      }
    }
  },
  40156: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD.d,
      h: () => kD,
      j: () => cD.f
    });
    var cD = aD(40160);
    class mD {
      constructor() {
        this.client = "wasm"
      }
      open(DD) {
        return aD.e(235).then((() => aD(13866))).then((DD => DD.loadWasmPreviews())).then((() => {
          const ED = cD.f.hostNow();
          if (ED === this) throw new Error("the wasm client's previews set no host");
          return DD(ED)
        }))
      }
      openMob(DD) {
        return this.open((ED => ED.openMob(DD)))
      }
      openPet(DD) {
        return this.open((ED => ED.openPet(DD)))
      }
      openMobLineup(DD) {
        return this.open((ED => ED.openMobLineup(DD)))
      }
      openCharacter(DD, ED) {
        return this.open((aD => aD.openCharacter(DD, ED)))
      }
    }

    function kD(DD) {
      return cD.f.openMobLineup(DD)
    }
    cD.f.setDefaultHost((() => new mD))
  },
  42346: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      f: () => mD,
      h: () => TD
    });
    const cD = 4e5,
      mD = 16e5,
      kD = 2;

    function TD(DD, ED, aD) {
      let [mD, TD] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [DD, ED], vD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cD, nD = Math.min(Number.isFinite(aD) && aD > 0 ? aD : 1, kD);
      const sD = Math.max(0, mD, DD) * Math.max(0, TD, ED) * nD * nD;
      return sD > vD && (nD *= Math.sqrt(vD / sD)), [Math.max(1, Math.floor(Math.max(0, DD) * nD)), Math.max(1, Math.floor(Math.max(0, ED) * nD))]
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);