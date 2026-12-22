export const id = 269;
export const ids = [268, 269];
export const modules = {
  54529: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      CharacterPreview: () => MF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(5726),
      pF = yF(727),
      uF = yF(4598),
      HF = yF(4483),
      NF = yF(39377),
      rF = yF(5678),
      AF = yF(4492),
      CF = yF(1616),
      JF = yF(4474),
      GF = yF(4485),
      eF = yF(38912),
      bF = yF(1343);

    function vF(FF, LF, yF, EF) {
      let {
        framing: VF,
        owner: UF
      } = yF;
      try {
        (0, CF.logClientErrorFromEveryPage)(LF, {
          site: "characterPreview",
          step: FF,
          framing: VF,
          owner: UF,
          client: NF.g.client(),
          ...null === EF || void 0 === EF ? void 0 : EF()
        })
      } catch (ZF) {
        console.warn("Failed to log the character preview's failure", ZF)
      }
    }
    const QF = new Set;
    const MF = (0, UF.memo)((0, UF.forwardRef)((function(FF, LF) {
      let {
        onReady: yF,
        onDrawn: EF,
        onLateDrawn: CF,
        onSetupFailed: MF,
        owner: wF = "other",
        framing: aF = "player",
        forcedCosmetics: RF,
        ur: qF,
        emotePlaySeq: gF,
        turntableFromYaw: fF = null,
        nametag: tF,
        loadingCover: XF = !0,
        loadingOutfit: kF,
        zoom: PF,
        still: nF = !1,
        OF: IF = !1
      } = FF;
      const DF = (0, UF.useRef)(null),
        {
          width: WF,
          height: KF
        } = (0, ZF.b)(DF),
        cF = (0, UF.useRef)(null),
        mF = (0, UF.useRef)({}),
        hF = (0, UF.useRef)({}),
        [zF, BF] = (0, UF.useState)(0),
        oF = (0, UF.useRef)(0),
        sF = zF > 0,
        SF = (0, UF.useRef)(yF);
      SF.current = yF;
      const lF = (0, UF.useRef)(EF);
      lF.current = EF;
      const OF = (0, UF.useRef)(CF);
      OF.current = CF;
      const jF = (0, UF.useRef)(MF);
      jF.current = MF;
      const YF = (0, UF.useRef)(null),
        xF = (0, UF.useRef)(!1),
        TF = (0, UF.useRef)(tF);
      TF.current = tF;
      const iF = (0, UF.useRef)(PF);
      iF.current = PF;
      const dF = (0, UF.useRef)(PF),
        FL = (0, UF.useRef)(0),
        LL = (0, UF.useRef)(!1),
        [yL, EL] = (0, UF.useState)(!0),
        VL = (0, UF.useRef)(!0),
        UL = (0, UF.useCallback)((FF => {
          VL.current = FF, EL(FF)
        }), []),
        ZL = XF && yL,
        [pL, uL] = (0, UF.useState)(ZL),
        [HL, NL] = (0, UF.useState)(!1);
      pL !== ZL && (uL(ZL), NL(!ZL && XF));
      const rL = (0, UF.useCallback)((() => {
          NL(!1)
        }), []),
        [AL, CL] = (0, UF.useState)(),
        JL = Object.keys(mF.current).length > 0 ? mF.current : null !== kF && void 0 !== kF ? kF : {},
        GL = null !== AL && void 0 !== AL ? AL : (0, GF.t)(JL, RF),
        eL = (0, UF.useRef)({
          framing: aF,
          owner: wF
        }),
        bL = (0, UF.useCallback)((() => {
          const FF = cF.current,
            LF = Boolean(lF.current) && !xF.current,
            yF = VL.current;
          if (!FF || !LF && !yF || !LL.current) return;
          const EF = {};
          YF.current = EF, queueMicrotask((() => {
            if (YF.current !== EF) return;
            yF && cF.current === FF && CL((0, GF.t)(mF.current, hF.current));
            const VF = Promise.all(pF.r.map((LF => FF.untilDrawn(LF)))),
              UF = VF.then((() => function(FF) {
                var LF;
                const yF = null === (LF = FF.untilShown) || void 0 === LF ? void 0 : LF.call(FF);
                return yF ? new Promise((FF => {
                  const LF = setTimeout(FF, 1e4);
                  yF.finally((() => {
                    clearTimeout(LF), FF()
                  }))
                })) : Promise.resolve()
              }(FF))).then((() => {
                var LF;
                return !(null !== (LF = FF.cantDraw) && void 0 !== LF && LF.call(FF))
              }), (LF => (console.error("Failed to draw the character preview", LF), cF.current === FF && YF.current === EF && FF.isReady() && vF("draw", LF, eL.current), !1))),
              ZF = new Promise((FF => {
                setTimeout((() => {
                  FF("capped")
                }), 1e4)
              })),
              uF = VF.then((() => "ended"), (() => "ended"));
            Promise.race([uF, ZF]).then((FF => "capped" === FF ? FF : UF)).then((VF => {
              if (cF.current !== FF || YF.current !== EF) return;
              yF && VL.current && UL(!1);
              const ZF = lF.current;
              LF && !xF.current && ZF && (xF.current = !0, "capped" === VF ? function(FF, LF, yF, EF, VF) {
                QF.has(yF.owner) || (QF.add(yF.owner), vF("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), yF, (() => {
                  var LF;
                  return {
                    ...null === (LF = FF.drawWaitState) || void 0 === LF ? void 0 : LF.call(FF),
                    ...(0, eF.deviceLogFields)()
                  }
                }))), EF(!1), LF.then((FF => {
                  FF && VF()
                }))
              }(FF, UF, eL.current, ZF, (() => {
                var LF;
                cF.current === FF && YF.current === EF && FF.isReady() && (null === (LF = OF.current) || void 0 === LF || LF.call(OF))
              })) : ZF(VF))
            }))
          }))
        }), [UL]);
      return (0, UF.useImperativeHandle)(LF, (() => {
        const FF = (FF, LF) => {
          var yF;
          (mF.current[FF] = LF, null !== RF && void 0 !== RF && RF[FF]) || (null === (yF = cF.current) || void 0 === yF || yF.setCosmetic(FF, LF), bL())
        };
        return {
          updateCosmetic: FF,
          setAllCosmetics(LF) {
            for (const EF of pF.r) {
              var yF;
              FF(EF, null !== (yF = LF[EF]) && void 0 !== yF ? yF : (0, uF.c)(EF))
            }
          },
          isReady() {
            var FF, LF;
            return null !== (FF = null === (LF = cF.current) || void 0 === LF ? void 0 : LF.isReady()) && void 0 !== FF && FF
          },
          resetCamera() {
            var FF;
            null === (FF = cF.current) || void 0 === FF || FF.resetCamera()
          },
          setOrbit(FF) {
            var LF;
            null === (LF = cF.current) || void 0 === LF || LF.setOrbit(FF)
          },
          turnCamera(FF) {
            var LF;
            const yF = HF.c[aF];
            null === (LF = cF.current) || void 0 === LF || LF.setOrbit({
              ...yF,
              yaw: yF.yaw + FF
            })
          },
          async ensureReadyForCapture(FF) {
            var LF;
            await (null === (LF = cF.current) || void 0 === LF ? void 0 : LF.untilDrawn(FF))
          },
          getDevTools() {
            var FF;
            return null !== (FF = cF.current) && void 0 !== FF && FF.isReady() ? cF.current.dev : null
          },
          hideNametag() {
            var FF;
            return FL.current++, null === (FF = cF.current) || void 0 === FF || FF.setNametag(null), () => {
              var FF, LF;
              (FL.current--, 0 === FL.current) && (null === (FF = cF.current) || void 0 === FF || FF.setNametag(null !== (LF = TF.current) && void 0 !== LF ? LF : null))
            }
          }
        }
      }), [RF, aF, bL]), (0, UF.useEffect)((() => {
        const FF = rF.b.register(wF);
        let LF = !0;
        return (() => {
          const FF = NF.g.openCharacter(DF.current, aF);
          cF.current = FF, hF.current = {}, BF(0), FF.ready.then((() => {
            LF && cF.current === FF && (oF.current++, BF(oF.current), dF.current = iF.current, void 0 !== iF.current && FF.setZoom(iF.current), SF.current())
          })).catch((yF => {
            var EF;
            (console.error("Failed to set up the character preview", yF), LF && cF.current === FF) && (UL(!1), vF("setup", yF, eL.current), null === (EF = jF.current) || void 0 === EF || EF.call(jF))
          }))
        })(), () => {
          LF = !1, FF();
          cF.current.close(), cF.current = null
        }
      }), []), (0, UF.useEffect)((() => {
        cF.current.setStill(nF)
      }), [nF]), (0, UF.useEffect)((() => {
        WF <= 0 || KF <= 0 || cF.current.resize(WF, KF)
      }), [WF, KF]), (0, UF.useEffect)((() => {
        if (!sF || dF.current === PF) return;
        dF.current = PF;
        const FF = cF.current;
        void 0 === PF ? (FF.resetCamera(), FF.setOrbit(HF.c[aF])) : FF.setZoom(PF)
      }), [PF, sF, aF]), (0, UF.useEffect)((() => {
        if (0 === zF) return;
        const FF = hF.current;
        for (const LF of pF.r) {
          const yF = null === RF || void 0 === RF ? void 0 : RF[LF],
            EF = FF[LF];
          yF && yF !== EF ? cF.current.setCosmetic(LF, yF) : !yF && EF && mF.current[LF] && cF.current.setCosmetic(LF, mF.current[LF])
        }
        hF.current = {
          ...RF
        }, LL.current = !0, bL()
      }), [RF, zF, bL]), (0, UF.useEffect)((() => {
        sF && cF.current.playEmote(null !== qF && void 0 !== qF ? qF : null)
      }), [qF, gF, sF]), (0, UF.useEffect)((() => {
        sF && cF.current.showScene(IF)
      }), [IF, sF]), (0, UF.useEffect)((() => {
        sF && 0 === FL.current && cF.current.setNametag(null !== tF && void 0 !== tF ? tF : null)
      }), [tF, sF]), (0, UF.useEffect)((() => {
        if (!HL) return;
        const FF = window.setTimeout(rL, 500);
        return () => {
          window.clearTimeout(FF)
        }
      }), [HL, rL]), (0, UF.useEffect)((() => {
        if (!sF || null === fF || ZL) return;
        const FF = cF.current,
          {
            pitch: LF,
            radius: yF
          } = HF.c[aF];
        if (FF.setOrbit({
            yaw: (0, GF.m)(fF),
            pitch: LF,
            radius: yF
          }), (0, AF.b)()) return () => {
          cF.current === FF && FF.resetCamera()
        };
        const EF = performance.now();
        let VF = 0;
        const UF = ZF => {
          cF.current === FF && (FF.setOrbit({
            yaw: fF + (ZF - EF) / 6e3 * 2 * Math.PI,
            pitch: LF,
            radius: yF
          }), VF = requestAnimationFrame(UF))
        };
        return VF = requestAnimationFrame(UF), () => {
          cancelAnimationFrame(VF), cF.current === FF && FF.resetCamera()
        }
      }), [sF, fF, ZL]), (0, bF.jsx)("div", {
        className: VF()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: ZL
        }),
        ref: DF,
        children: (ZL || HL) && (0, bF.jsx)(JF.d, {
          framing: aF,
          turntableFromYaw: fF,
          zoom: PF,
          outfit: GL,
          leaving: !ZL,
          onGone: rL
        })
      })
    })))
  },
  38912: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      deviceLogFields: () => ZF
    });
    var EF = yF(3127),
      VF = yF(909);

    function UF(FF) {
      return "number" === typeof FF && Number.isFinite(FF) && FF > 0 ? String(FF) : "unknown"
    }

    function ZF() {
      var FF;
      return {
        gpu: null !== (FF = (0, VF.C)()) && void 0 !== FF ? FF : "unknown",
        deviceMemory: UF((0, EF.q)()),
        cores: UF(navigator.hardwareConcurrency)
      }
    }
  },
  39380: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      g: () => HF
    });
    var EF = yF(2063),
      VF = yF(4483);

    function UF(FF) {
      var LF;
      return {
        ...VF.c.store,
        yaw: VF.c.store.yaw + (null !== (LF = EF.b[FF].previewYaw) && void 0 !== LF ? LF : 0)
      }
    }

    function ZF(FF, LF) {
      FF instanceof Promise ? FF.then(LF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : LF(FF)
    }
    class pF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, ZF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var LF;
        this.view = FF, null === (LF = this.opened) || void 0 === LF || LF.show(FF)
      }
      resize(FF, LF) {
        var yF;
        this.size = {
          width: FF,
          height: LF
        }, null === (yF = this.opened) || void 0 === yF || yF.resize(FF, LF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class uF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), ZF(FF, (FF => {
          if (this.closed) FF.close();
          else {
            this.opened = FF, null !== this.size && FF.resize(...this.size);
            for (const [LF, yF] of this.cosmetics) FF.setCosmetic(LF, yF);
            null !== this.armour && FF.setArmour(this.armour), this.still && FF.setStill(!0), this.sceneShown && FF.showScene(!0), this.parked && FF.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, LF;
        return null !== (FF = null === (LF = this.opened) || void 0 === LF ? void 0 : LF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, LF) {
        var yF;
        this.cosmetics.set(FF, LF), null === (yF = this.opened) || void 0 === yF || yF.setCosmetic(FF, LF)
      }
      setNametag(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setNametag(FF)
      }
      playEmote(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.playEmote(FF)
      }
      setArmour(FF) {
        var LF;
        this.armour = FF, null === (LF = this.opened) || void 0 === LF || LF.setArmour(FF)
      }
      showScene(FF) {
        var LF;
        this.sceneShown = FF, null === (LF = this.opened) || void 0 === LF || LF.showScene(FF)
      }
      setParked(FF) {
        var LF;
        this.parked = FF, null === (LF = this.opened) || void 0 === LF || LF.setParked(FF)
      }
      setStill(FF) {
        var LF;
        this.still = FF, null === (LF = this.opened) || void 0 === LF || LF.setStill(FF)
      }
      setOrbit(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      setZoom(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setZoom(FF)
      }
      async untilDrawn(FF) {
        var LF;
        await this.ready, await (null === (LF = this.opened) || void 0 === LF ? void 0 : LF.untilDrawn(FF))
      }
      async untilShown() {
        var FF, LF;
        await this.ready, await (null === (FF = this.opened) || void 0 === FF || null === (LF = FF.untilShown) || void 0 === LF ? void 0 : LF.call(FF))
      }
      drawWaitState() {
        var FF, LF, yF;
        return null === this.opened ? {
          opened: "false"
        } : null !== (FF = null === (LF = (yF = this.opened).drawWaitState) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : {}
      }
      cantDraw() {
        var FF, LF, yF;
        return null !== (FF = null === (LF = this.opened) || void 0 === LF || null === (yF = LF.cantDraw) || void 0 === yF ? void 0 : yF.call(LF)) && void 0 !== FF && FF
      }
      resize() {
        for (var FF, LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        this.size = yF, null === (FF = this.opened) || void 0 === FF || FF.resize(...yF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const HF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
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
      openMob(FF) {
        return new pF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new pF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new pF(this.current().openMobLineup(FF))
      }
      client() {
        return this.current().client
      }
      openCharacter(FF, LF) {
        return new uF(this.current().openCharacter(FF, LF))
      }
    }
  },
  39377: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF.d,
      f: () => UF,
      g: () => EF.g
    });
    var EF = yF(39380);
    class VF {
      constructor() {
        this.client = "wasm"
      }
      open(FF) {
        return yF.e(228).then((() => yF(13093))).then((FF => FF.loadWasmPreviews())).then((() => {
          const LF = EF.g.hostNow();
          if (LF === this) throw new Error("the wasm client's previews set no host");
          return FF(LF)
        }))
      }
      openMob(FF) {
        return this.open((LF => LF.openMob(FF)))
      }
      openPet(FF) {
        return this.open((LF => LF.openPet(FF)))
      }
      openMobLineup(FF) {
        return this.open((LF => LF.openMobLineup(FF)))
      }
      openCharacter(FF, LF) {
        return this.open((yF => yF.openCharacter(FF, LF)))
      }
    }

    function UF(FF) {
      return EF.g.openMobLineup(FF)
    }
    EF.g.setDefaultHost((() => new VF))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);