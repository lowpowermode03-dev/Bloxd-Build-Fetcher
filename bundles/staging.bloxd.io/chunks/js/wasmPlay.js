export const id = 89;
export const ids = [88, 89];
export const modules = {
  44116: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      e: () => VF
    });
    const EF = "The world isn't loaded, so no blocks can be seen.",
      VF = "The world isn't loaded, so nothing in it can be seen."
  },
  42799: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      e: () => ZF,
      g: () => AF,
      i: () => NF,
      m: () => HF,
      n: () => uF
    });
    var EF = yF(70),
      VF = yF(894);
    const UF = {
      frame: FF => {
        const LF = requestAnimationFrame((() => {
          FF()
        }));
        return () => {
          cancelAnimationFrame(LF)
        }
      },
      afterFrame: FF => {
        const LF = setTimeout(FF, 0);
        return () => {
          clearTimeout(LF)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class ZF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VF.i,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UF,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = FF, this.page = LF, this.onHiddenMount = yF, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (FF(), () => {}) : (LF ? this.waiting.unshift(FF) : this.waiting.push(FF), this.schedule(), () => {
          const LF = this.waiting.indexOf(FF);
          LF >= 0 && (this.waiting.splice(LF, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(FF) {
        this.finishing = !0, this.allMounted.length = 0;
        const LF = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? FF() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(LF))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? LF() : this.page.afterFrame(LF)
      }
      whenAllMounted(FF) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (FF(), () => {}) : (this.allMounted.push(FF), () => {
          const LF = this.allMounted.indexOf(FF);
          LF >= 0 && this.allMounted.splice(LF, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const LF = performance.now();
        for (; this.waiting.length > 0 && FF() && (this.mountNext(), !(performance.now() - LF >= 30)););
      }
      mountWhile(FF) {
        for (; this.waiting.length > 0 && FF();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((FF => {
          this.cancelIdle = null, this.mountForTask((() => FF.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const FF = this.waiting.shift(),
          LF = !this.shown,
          yF = performance.now();
        try {
          FF()
        } finally {
          LF && this.onHiddenMount(performance.now() - yF), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const FF of this.allMounted.splice(0)) FF()
        }
      }
      stop() {
        var FF, LF, yF;
        null === (FF = this.cancelIdle) || void 0 === FF || FF.call(this), this.cancelIdle = null, null === (LF = this.cancelFrame) || void 0 === LF || LF.call(this), this.cancelFrame = null, null === (yF = this.cancelAfterFrame) || void 0 === yF || yF.call(this), this.cancelAfterFrame = null
      }
    }
    let pF = null;

    function uF(FF) {
      return pF = FF, () => {
        pF === FF && (pF = null)
      }
    }

    function HF() {
      var FF;
      null === (FF = pF) || void 0 === FF || FF.hurry()
    }

    function NF(FF) {
      null !== pF ? pF.finish(FF) : FF()
    }
    const rF = (0, EF.createContext)(null);

    function AF(FF) {
      let {
        children: LF,
        first: yF = !1
      } = FF;
      const VF = (0, EF.useContext)(rF),
        [UF, ZF] = (0, EF.useState)(null === VF);
      return (0, EF.useEffect)((() => {
        if (!UF && null !== VF) return VF.request((() => {
          ZF(!0)
        }), yF)
      }), [yF, UF, VF]), UF ? (0, EF.createElement)(EF.Fragment, null, LF) : null
    }
  },
  39167: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => rF,
      h: () => AF,
      k: () => NF,
      o: () => JF
    });
    var EF = yF(70),
      VF = yF(5628),
      UF = yF(15),
      ZF = yF(2639),
      pF = yF(1750),
      uF = yF(1780),
      HF = yF(1920);

    function NF() {
      const [FF, LF] = (0, EF.useState)(pF.A);
      return (0, EF.useEffect)((() => {
        const FF = () => {
          LF((0, pF.A)())
        };
        return FF(), (0, uF.h)(FF)
      }), []), FF
    }

    function rF() {
      return null === (0, pF.A)() && UF.b.get("clientEscMenuOptions").showChat
    }

    function AF() {
      return (0, UF.k)(["clientEscMenuOptions"]), NF(), rF()
    }

    function CF(FF) {
      ZF.gameBridge.send("setServerCookie", {
        key: VF.d,
        value: String(FF)
      })
    }

    function JF() {
      const FF = !AF();
      (0, EF.useEffect)((() => {
        CF(FF)
      }), [FF]), (0, HF.f)("gameConnectionResumed", (() => {
        CF(FF)
      }))
    }
  },
  7561: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF
    });
    var EF = yF(15),
      VF = yF(22),
      UF = yF(1591),
      ZF = yF(1669);
    const pF = 3e4,
      uF = 1e3;

    function HF() {
      return "visible" === document.visibilityState && "inGame" === EF.b.get("gameState") && (0, UF.B)()
    }

    function NF(FF, LF) {
      (0, ZF.s)() || function(FF, LF, yF) {
        let EF = 0;
        const VF = setInterval((() => {
          LF() && (EF += uF, EF >= FF && (clearInterval(VF), yF()))
        }), uF)
      }(pF, HF, (() => {
        LF().then((() => {
          FF(`saved for the player after ${pF/1e3} s of play`), (0, ZF.G)(), VF.j.Hr("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  12905: (FF, LF, yF) => {
    function EF(FF, LF) {
      return 0 === FF.length ? 0 : FF[Math.min(FF.length - 1, Math.floor(LF * FF.length))]
    }

    function VF(FF) {
      return FF.toFixed(1)
    }
    yF.d(LF, {
      b: () => VF,
      f: () => EF
    })
  },
  39111: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    const EF = new Set(["chunkBorders"])
  },
  42555: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      e: () => EF
    });
    const EF = 3,
      VF = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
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
  44196: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      reportLowDroppedToClassic: () => CF,
      reportShaderPackCouldntRun: () => rF,
      reportShaderPackFailedInGame: () => AF,
      reportShaderPackSession: () => JF
    });
    var EF = yF(683),
      VF = yF(865),
      UF = yF(1973),
      ZF = yF(2426),
      pF = yF(1984),
      uF = yF(42209),
      HF = yF(1153),
      NF = yF(42202);

    function rF(FF) {
      (0, ZF.reportClientError)("matchmake_failed", FF, EF.q[EF.q.SHADER_PACK])
    }

    function AF() {
      rF("shaderPack:failedToCompile"), NF.shaderPackPage.loadActivePreset().then((async FF => {
        if (null !== FF && void 0 !== FF && FF.presetCopy) {
          const {
            turnOffFailedPreset: LF
          } = await yF.e(197).then((() => yF(10326)));
          await LF(FF.presetCopy)
        } else if (null !== FF && void 0 !== FF && FF.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: FF
          } = await Promise.resolve().then((() => yF(5848)));
          FF()
        }
      })).catch((FF => {
        console.error("Failed to turn off the shader pack preset", FF)
      }))
    }

    function CF() {
      rF("shaderPack:lowDroppedToClassic"), NF.shaderPackPage.loadActivePreset().then((async FF => {
        if (null !== FF && void 0 !== FF && FF.presetCopy) {
          const {
            turnOffFailedPreset: LF
          } = await yF.e(197).then((() => yF(10326)));
          await LF(FF.presetCopy)
        } else if (null !== FF && void 0 !== FF && FF.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: FF
          } = await Promise.resolve().then((() => yF(5848)));
          FF()
        }
      })).catch((FF => {
        console.error("Failed to turn off the Low WebGL2 dropped", FF)
      }))
    }
    async function JF(FF, LF) {
      var yF;
      const EF = null === (yF = await NF.shaderPackPage.preload()) || void 0 === yF ? void 0 : yF.listing,
        ZF = (0, uF.c)();
      EF && null !== ZF && await pF.b.reportShaderPackSession(FF, {
        packId: EF.packId,
        sourceHash: EF.sourceHash,
        game: (0, UF.h)(LF, VF.C, "other"),
        playSessionId: ZF,
        visitSessionId: (0, HF.getVisitSessionId)()
      })
    }
  },
  42255: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      c: () => UF
    });
    let EF = [];

    function VF(FF) {
      EF.push(FF)
    }

    function UF() {
      for (let LF = 0; LF < EF.length; LF++) try {
        EF[LF]()
      } catch (FF) {
        console.error("Error in a game reset callback:", FF)
      }
      EF = []
    }
  },
  13125: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      e: () => ZF,
      h: () => pF,
      j: () => UF
    });
    let EF = Promise.resolve(),
      VF = !1;

    function UF(FF) {
      EF = FF, VF = !1;
      const LF = () => {
        EF === FF && (VF = !1)
      };
      FF.then(LF, LF)
    }

    function ZF() {
      return EF
    }

    function pF() {
      VF = !0
    }

    function uF() {
      return VF
    }
  },
  42215: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      d: () => ZF,
      g: () => uF,
      h: () => HF
    });
    let EF = 0;
    const VF = new Set;

    function UF() {
      for (const FF of [...VF]) FF()
    }

    function ZF(FF) {
      let LF = !0;
      EF++, 1 === EF && UF();
      const yF = () => {
        LF && (LF = !1, null === FF || void 0 === FF || FF.removeEventListener("abort", yF), EF--, 0 === EF && UF())
      };
      return null !== FF && void 0 !== FF && FF.aborted ? yF() : null === FF || void 0 === FF || FF.addEventListener("abort", yF, {
        once: !0
      }), yF
    }

    function pF(FF, LF) {
      const yF = ZF(LF);
      return FF.then(yF, yF), FF
    }

    function uF() {
      return EF > 0
    }

    function HF(FF) {
      return VF.add(FF), () => {
        VF.delete(FF)
      }
    }
  },
  42213: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      f: () => ZF,
      h: () => uF
    });
    var EF = yF(42215);
    let VF = 0;
    const UF = new Set;

    function ZF(FF) {
      VF++;
      const LF = (0, EF.d)(),
        yF = () => {
          if (LF(), VF--, 0 === VF)
            for (const FF of [...UF]) FF()
        };
      return FF.then(yF, yF), FF
    }

    function pF() {
      return VF > 0
    }

    function uF(FF) {
      return new Promise((LF => {
        let yF = !1;
        const EF = () => {
            yF || (yF = !0, clearTimeout(ZF), UF.delete(EF), setTimeout(LF, 0))
          },
          ZF = setTimeout(EF, FF);
        0 !== VF ? UF.add(EF) : EF()
      }))
    }
  },
  42197: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      g: () => UF
    });
    const EF = 2;

    function VF(FF) {
      var LF;
      return !0 !== (null === FF || void 0 === FF ? void 0 : FF.saveData) && !/2g$/.test(null !== (LF = null === FF || void 0 === FF ? void 0 : FF.effectiveType) && void 0 !== LF ? LF : "")
    }

    function UF() {
      return VF(navigator.connection)
    }

    function ZF(FF) {
      return function(FF, LF, yF) {
        return void 0 !== FF && VF(FF) && "cellular" !== FF.type && (yF || void 0 !== LF && LF > 0 && LF <= EF)
      }(navigator.connection, navigator.hardwareConcurrency, FF)
    }
  },
  10470: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      d: () => VF
    });
    let EF = null;

    function VF(FF) {
      EF = FF
    }

    function UF(FF) {
      return null !== EF && EF(FF)
    }
  },
  44202: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => AF,
      f: () => NF
    });
    var EF = yF(870),
      VF = yF(2509),
      UF = yF(1494),
      ZF = yF(13076);
    const pF = [250, 500, 1e3, 2e3, 1250],
      uF = 406;

    function HF(FF) {
      if ("object" !== typeof FF || null === FF) return !1;
      const {
        code: LF,
        message: yF
      } = FF, VF = EF.e.duplicateLobbyNameError;
      return (LF === VF.code || LF === uF) && (yF === VF.text || yF === VF.text + EF.n)
    }
    async function NF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VF.b;
      for (let VF = 0;; VF++) {
        let ZF;
        (0, UF.y)(LF);
        try {
          return await FF()
        } catch (EF) {
          if (ZF = pF[VF], void 0 === ZF || !HF(EF)) throw EF
        }
        await yF(ZF, LF)
      }
    }
    const rF = new Set([EF.e.duplicateLobbyNameError.code, EF.e.lobbyCantBeCreated.code, EF.e.roomDisposedEarlyError.code, EF.e.roomDisposedLateError.code, EF.e.serverRoomLimitReached.code]);

    function AF(FF) {
      if (HF(FF)) return !0;
      const LF = (0, ZF.i)(FF);
      return "number" === typeof LF && rF.has(LF)
    }
  },
  44266: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(909),
      VF = yF(104);
    const UF = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function ZF() {
      return "undefined" !== typeof window && (FF = (0, VF.isMobile)(), LF = (0, EF.e)(), FF && null !== LF && UF.has(LF));
      var FF, LF
    }
  },
  13071: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      f: () => uF
    });
    var EF = yF(439);

    function VF(FF) {
      if (!FF.startsWith("{")) return FF;
      let LF;
      try {
        LF = JSON.parse(FF)
      } catch {
        return FF
      }
      return function(FF) {
        if (null === (0, EF.ud)(FF)) return !1;
        const {
          params: LF
        } = FF;
        return void 0 === LF || "object" === typeof LF && null !== LF && Object.values(LF).every((FF => "string" === typeof FF))
      }(LF) ? LF : FF
    }
    var UF = yF(1469),
      ZF = yF(1516);

    function pF(FF) {
      return (0, UF.A)(ZF.f.get().getCurrentLanguageCode(), FF.translationKey, FF.params)
    }

    function uF(FF) {
      const LF = VF(FF);
      return "string" === typeof LF ? LF : pF(LF)
    }

    function HF(FF) {
      const LF = VF(FF);
      return "string" === typeof LF ? LF : pF({
        translationKey: "moderation:kicked",
        params: {
          reason: pF(LF)
        }
      })
    }
  },
  42206: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => tF,
      e: () => XF
    });
    var EF = yF(713),
      VF = yF(144),
      UF = yF(970),
      ZF = yF(5628),
      pF = yF(705),
      uF = yF(3869),
      HF = yF(439),
      NF = yF(716),
      rF = yF(2484),
      AF = yF(1620),
      CF = yF(6966),
      JF = yF(104),
      GF = yF(784),
      eF = yF(2378),
      bF = yF(736),
      vF = yF(42209),
      QF = yF(36),
      MF = yF(1153),
      wF = yF(2191),
      aF = yF(973),
      RF = yF(41806),
      qF = yF(1765),
      gF = yF(39167),
      fF = yF(2250);

    function tF() {
      var FF, LF;
      return [...null !== (FF = navigator.languages) && void 0 !== FF ? FF : [null !== (LF = navigator.language) && void 0 !== LF ? LF : "none"], "En-Gb"]
    }

    function XF(FF, LF, yF, XF, kF) {
      const PF = (0, EF.e)(LF) ? (0, EF.k)(LF) : null,
        nF = FF.isLoggedIn() && void 0 !== (0, VF.b)(UF.o, GF.siteUsed) ? (0, aF.h)() : null,
        {
          review: IF
        } = (0, qF.b)(),
        DF = {
          cookies: (0, eF.getAllCookiesForGameNameWithVariation)(LF),
          isMobile: (0, JF.isMobile)(),
          isUsingCustomGameTexturePack: null !== PF && kF(PF),
          generalCookies: {
            joinDiscord: !!QF.g.getItem("DiscordPressed"),
            newGo: CF.c,
            ...(0, wF.f)(FF.getMetricsCookies()),
            trafficCode: XF,
            compliance: JF.compliance,
            [ZF.d]: String(!(0, gF.d)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, JF.getBrowserName)(),
            version: (0, JF.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, JF.getPlatformType)(),
            deviceType: (0, bF.c)()
          },
          isLoggedIn: FF.isLoggedIn(),
          lobbyName: yF,
          languages: tF(),
          version: pF.d,
          siteUsed: GF.siteUsed,
          subsiteUsed: GF.subsiteUsed,
          playSessionId: (0, vF.g)(LF),
          visitSessionId: (0, MF.getVisitSessionId)(),
          clientReason: rF.p.reason,
          budgetBasis: (0, RF.f)(),
          utcOffsetMinutes: (0, uF.k)(),
          inputClass: (0, fF.b)(),
          ...null !== AF.p && {
            diagClaim: AF.p.claimId
          },
          ...null !== nF && {
            webGpuLoss: nF
          },
          ...null !== IF && {
            review: IF
          }
        };
      return null !== PF && (0, HF.rc)(PF) ? (DF.lobbyName = (0, EF.d)(PF, (0, EF.h)(LF), yF), {
        roomName: `classic_${NF.g}`,
        joinOptions: DF
      }) : {
        roomName: LF,
        joinOptions: DF
      }
    }
  },
  12898: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      f: () => VF
    });
    let EF = null;

    function VF() {
      EF = performance.now()
    }

    function UF() {
      return EF
    }
  },
  39208: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      c: () => UF,
      f: () => ZF
    });
    var EF = yF(39052);
    let VF = null;

    function UF(FF) {
      VF = null === FF ? null : {
        ...FF
      }
    }

    function ZF(FF) {
      return null === VF ? FF : {
        horizontal: Math.min(FF.horizontal, VF.horizontal),
        vertical: Math.min(FF.vertical, VF.vertical)
      }
    }

    function pF(FF) {
      const [LF, yF] = (0, EF.d)(FF);
      return null === VF ? [LF, yF] : [Math.max(FF[0], Math.min(LF, VF.horizontal)), Math.max(FF[1], Math.min(yF, VF.vertical))]
    }
  },
  7739: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => fF,
      G: () => tF,
      H: () => XF,
      J: () => vF,
      K: () => ZF,
      N: () => pF,
      O: () => gF,
      e: () => qF,
      g: () => MF,
      h: () => PF,
      k: () => kF,
      o: () => bF,
      r: () => aF,
      u: () => QF,
      y: () => wF
    });
    var EF = yF(7747);
    const VF = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let UF = VF;

    function ZF(FF) {
      UF = null !== FF && void 0 !== FF ? FF : VF
    }

    function pF() {
      return UF
    }
    const uF = new Set,
      HF = new Set;
    let NF = -1;
    const rF = new Set,
      AF = new Set;
    let CF = 0,
      JF = 0;
    const GF = new Set,
      eF = new Set;

    function bF(FF) {
      return uF.add(FF), () => {
        uF.delete(FF)
      }
    }

    function vF(FF, LF) {
      for (const EF of uF) try {
        EF(FF)
      } catch (yF) {
        LF(yF)
      }
    }

    function QF(FF) {
      return HF.add(FF), () => {
        HF.delete(FF)
      }
    }

    function MF(FF, LF) {
      const yF = NF < 0 ? 0 : FF - NF;
      NF = FF;
      for (const VF of HF) try {
        VF(yF)
      } catch (EF) {
        LF(EF)
      }
    }

    function wF(FF) {
      return rF.add(FF), () => {
        rF.delete(FF)
      }
    }

    function aF(FF) {
      return AF.add(FF), () => {
        AF.delete(FF)
      }
    }
    let RF = 0;

    function qF(FF) {
      RF += FF
    }

    function gF() {
      const FF = RF;
      return RF = 0, FF
    }

    function fF(FF) {
      return GF.add(FF), () => {
        GF.delete(FF)
      }
    }

    function tF(FF) {
      return eF.add(FF), () => {
        eF.delete(FF)
      }
    }

    function XF() {
      CF = 0, JF = 0, NF = -1
    }

    function kF(FF, LF) {
      if ("paced" === FF) return JF += LF, null;
      if ("drawn" !== FF && "skipped" !== FF) return null;
      const yF = LF + JF;
      return JF = 0, yF
    }

    function PF(FF, LF, yF, VF) {
      const UF = (0, EF.i)(LF),
        ZF = FF > 0 ? performance.now() : 0;
      for (let EF = 0; EF < FF; EF++)
        for (const FF of GF) try {
          FF()
        } catch (pF) {
          VF(pF)
        }
      if (FF > 0 && qF(performance.now() - ZF), null !== yF) {
        for (const FF of rF) try {
          FF(yF)
        } catch (pF) {
          VF(pF)
        }
        CF += yF
      }
      if ("drawn" === LF) {
        const FF = CF;
        CF = 0;
        for (const LF of AF) try {
          LF(FF)
        } catch (pF) {
          VF(pF)
        }
      }
      for (const EF of eF) try {
        EF(FF, UF)
      } catch (pF) {
        VF(pF)
      }
    }
  },
  44113: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF
    });
    var EF = yF(44116),
      VF = yF(42555);

    function UF(FF) {
      return {
        current: () => FF,
        watch: () => () => {}
      }
    }

    function ZF() {}
    const pF = Object.freeze([0, 0, 0]),
      uF = {
        states: {
          health: UF({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: UF({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: UF({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: UF({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: UF({}),
          creativeVisibility: UF({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: UF(null),
          heldItemAim: UF({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: UF(!1),
          gliderBoostFuel: UF(0),
          flight: UF({
            canFly: !1,
            flying: !1
          }),
          crafting: UF({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: UF({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: UF({}),
          fullInventory: UF(!1),
          crosshairTarget: UF({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: UF(!0),
          freeCamera: UF({
            allowed: !1,
            movesFly: !1
          }),
          replay: UF(null),
          replayEdits: UF(null),
          replayRecorder: UF(VF.b),
          replayVideoExporting: UF(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: ZF,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: ZF,
          setInventoryOpen: ZF,
          changeIronChestPasskey: ZF,
          dragReplayCamera: ZF,
          applyTemporaryThirdPerson: ZF,
          holdEmoteWheel: ZF,
          recordFlyingMiddleText: ZF,
          focusCrafting: ZF,
          craftRecipe: () => ({
            xZ: 0,
            ku: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: ZF,
          setShopOpen: ZF,
          buyShopItem: ZF,
          saveBedwarsQuickBuy: ZF,
          setLobbyPromoShown: ZF,
          lobbyManage: ZF,
          sendChatMessage: () => !1,
          ignorePlayer: ZF,
          reportPlayer: ZF,
          reportWorldCodeChat: ZF,
          requestDiscordReportKey: ZF,
          reportLobbyOrGame: ZF,
          playEmote: ZF,
          updateMyCosmetic: ZF,
          writeOnBoard: ZF,
          writeBook: ZF,
          writeNameTag: ZF,
          setCustomLobbyBlock: ZF,
          openIronChest: ZF,
          sendCodeCollab: ZF,
          clickCodeBlock: ZF,
          bindCustomButtonKeys: ZF,
          pressCustomButton: ZF,
          moveReplayFreecam: ZF,
          holdReplayFreecamVertical: ZF,
          respawn: ZF,
          wakeUp: ZF,
          requestLeaderboard: ZF,
          completeTask: ZF,
          setServerCookie: ZF,
          achievementRequest: ZF,
          answerUiRequest: ZF,
          chooseRewardedAd: ZF,
          answerCreatorPurchase: ZF,
          setCameraZoom: ZF,
          setFreeCameraMovesFly: ZF,
          setBlockHighlight: ZF,
          setCrosshairInteractPrompt: ZF,
          setLookSensitivity: ZF,
          replayAction: ZF,
          setReplayPlaying: ZF,
          seekReplay: ZF,
          setReplayCameraMode: ZF,
          syncReplayCameraMode: ZF,
          setReplayCameraKeyframe: ZF,
          moveReplayCameraKeyframe: ZF,
          deleteReplayCameraKeyframes: ZF,
          setReplayPlaybackMark: ZF,
          playReplayFromStart: ZF,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: ZF,
          exportReplayVideo: ZF,
          toggleRecording: ZF,
          saveClip: ZF,
          setRecorderPrefs: ZF,
          setReplayViewerOpen: ZF
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => EF.b,
          worldCodeAiGameState: () => EF.e
        },
        lookups: {
          localPos: () => pF,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  42573: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => UF
    });
    var EF = yF(41762);
    let VF = null;

    function UF(FF) {
      VF = FF
    }

    function ZF() {
      const FF = VF;
      if (void 0 === (null === FF || void 0 === FF ? void 0 : FF.Rx)) return null;
      if ((0, EF.k)(FF)) return !1;
      try {
        return FF.Rx()
      } catch (LF) {
        return (0, EF.o)(FF, LF), !1
      }
    }
  },
  7774: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      f: () => UF,
      g: () => ZF,
      j: () => EF,
      m: () => pF
    });
    const EF = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      VF = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      UF = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenSettingsPage: [],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      ZF = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      pF = [16]
  },
  44124: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      e: () => UF,
      i: () => VF
    });
    let EF = null;

    function VF(FF) {
      EF = FF
    }

    function UF(FF) {
      EF === FF && (EF = null)
    }

    function ZF() {
      var FF;
      null === (FF = EF) || void 0 === FF || FF()
    }
  },
  43951: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(4195),
      VF = yF(4200);

    function UF() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function ZF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UF;
      (0, VF.r)(EF.g.PointerLock, EF.j.Releasing, 0, 0, 0), FF()
    }
  },
  42425: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => CF,
      e: () => AF,
      f: () => GF,
      g: () => MF,
      k: () => rF
    });
    var EF = yF(15),
      VF = yF(4195),
      UF = yF(4200),
      ZF = yF(4203),
      pF = yF(4380),
      uF = yF(22);
    let HF = !1;
    const NF = [0, 0];

    function rF(FF, LF) {
      if (HF = 0 !== FF || 0 !== LF, (0, ZF.e)() && HF) return !1;
      const yF = (0, UF.r)(VF.g.Joystick, 0, FF, LF, 0);
      return yF && (NF[0] = FF, NF[1] = LF), yF
    }

    function AF() {
      return HF
    }
    const CF = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function JF(FF) {
      return FF.classList.contains("TouchKeyHit") && eF() ? null : FF.firstElementChild
    }

    function GF(FF) {
      return FF.classList.contains("TouchKeyHit") && !FF.classList.contains("CanvasZone") ? {
        whole: !eF(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: bF(JF(FF))
      }
    }

    function eF() {
      return document.documentElement.classList.contains(pF.k)
    }

    function bF(FF) {
      return !(FF instanceof HTMLElement) || FF.offsetWidth <= 0 || FF.offsetHeight <= 0 ? null : {
        width: FF.offsetWidth,
        height: FF.offsetHeight
      }
    }

    function vF(FF, LF) {
      const yF = FF => Math.min(65535, Math.round(4 * FF));
      return (yF(FF) | yF(LF) << 16) >>> 0
    }

    function QF(FF) {
      return {
        x: FF.left + FF.width / 2,
        y: FF.top + FF.height / 2,
        radius: Math.min(FF.width, FF.height) / 2
      }
    }
    const MF = new class {
      constructor(FF) {
        this.write = FF, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        LF ? this.elements.set(FF, {
          element: LF,
          hidden: yF
        }) : this.elements.delete(FF), this.measureOne(FF)
      }
      measure() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = FF.left, this.canvasTop = FF.top;
        for (const LF of this.elements.keys()) this.measureOne(LF)
      }
      hitZone(FF, LF) {
        let yF = null,
          EF = 1;
        for (const VF of this.elements.keys()) {
          const UF = this.shown(VF);
          if (!UF) continue;
          const {
            rect: ZF,
            element: pF
          } = UF, uF = QF(ZF), HF = Math.max(0, ZF.width / 2 - uF.radius), NF = Math.max(0, ZF.height / 2 - uF.radius), rF = Math.max(0, Math.abs(FF - uF.x) - HF), AF = Math.max(0, Math.abs(LF - uF.y) - NF), CF = pF.firstElementChild;
          let GF = Math.hypot(rF, AF) / uF.radius;
          const eF = bF(JF(pF));
          eF && (GF = Math.min(GF, Math.max(2 * Math.abs(FF - uF.x) / eF.width, 2 * Math.abs(LF - uF.y) / eF.height))), GF < EF && (yF = {
            code: VF,
            element: pF,
            key: CF,
            ...uF
          }, EF = GF)
        }
        return yF
      }
      measureOne(FF) {
        const LF = this.shown(FF);
        if (!LF) return void this.write(VF.g.TouchZone, FF, 0, 0, 0);
        const {
          rect: yF,
          element: EF
        } = LF, UF = QF(yF);
        this.write(VF.g.TouchZone, FF, UF.x - this.canvasLeft, UF.y - this.canvasTop, vF(yF.width, yF.height));
        const ZF = bF(JF(EF));
        this.write(VF.g.TouchZone, 256 | FF, 0, 0, ZF ? vF(ZF.width, ZF.height) : 0)
      }
      shown(FF) {
        const LF = this.elements.get(FF),
          yF = EF.b.get("worldPanelHud");
        if (!LF || LF.hidden || "none" === yF) return null;
        const VF = LF.element.getBoundingClientRect();
        return VF.width <= 0 || VF.height <= 0 ? null : {
          rect: VF,
          element: LF.element
        }
      }
    }(UF.r);
    (0, uF.l)(pF.f, (() => {
      MF.measure()
    }))
  },
  7639: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      c: () => ZF,
      e: () => HF
    });
    var EF = yF(4195),
      VF = yF(4200);
    const UF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function ZF(FF) {
      return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !UF.has(FF.type))
    }

    function pF(FF) {
      let LF = null;
      const yF = yF => {
          const VF = ZF(yF);
          VF !== LF && (LF = VF, FF(EF.g.UiCapture, EF.s.Keyboard, 0, 0, VF ? EF.s.Keyboard : 0))
        },
        VF = FF => {
          yF(FF.target)
        },
        UF = FF => {
          yF(FF.relatedTarget)
        },
        pF = () => {
          yF(document.activeElement)
        },
        uF = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", VF, uF), document.addEventListener("focusout", UF, uF), document.addEventListener("keydown", pF, uF), yF(document.activeElement), () => {
        document.removeEventListener("focusin", VF, uF), document.removeEventListener("focusout", UF, uF), document.removeEventListener("keydown", pF, uF)
      }
    }
    const uF = new Map;

    function HF(FF, LF) {
      var yF;
      let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      uF.set(EF, (null !== (yF = uF.get(EF)) && void 0 !== yF ? yF : 0) & ~FF | LF & FF);
      let UF = 0;
      for (const VF of uF.values()) UF |= VF;
      return (0, VF.z)(FF, UF & FF)
    }
  },
  44210: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => bF,
      h: () => vF
    });
    var EF = yF(44213),
      VF = yF(2340),
      UF = yF(870),
      ZF = yF(2309),
      pF = yF(2478),
      uF = yF(1484),
      HF = yF(784),
      NF = yF(1379);
    async function rF(FF, LF) {
      const {
        "3PSIDMCPP": yF
      } = await (0, NF.postJsonWithMetricsCookiesAndJsonResponse)(`${uF.clientSideServerUrls.indexUrl}/index/app-attestation`, LF, {
        retries: 0
      }, FF.getMetricsCookies());
      FF.setAppAttestedAuthJwt(yF)
    }
    async function AF(FF) {
      if ("mobileAndroid" === HF.siteUsed && await async function(FF) {
          try {
            return await rF(FF, {
              trafficCode: await FF.getTrafficCode()
            }), !0
          } catch (LF) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", LF), !1
          }
        }(FF)) return !0;
      try {
        const {
          token: LF
        } = await (0, pF.d)();
        return await rF(FF, {
          appCheckToken: LF
        }), !0
      } catch (LF) {
        return LF instanceof VF.b && "failed" === LF.code ? (console.warn("The app couldn't get an App Check token:", LF), FF.markAppAttestationTried()) : console.error("Failed to attest the app:", LF), !1
      }
    }
    async function CF(FF, LF) {
      return function(FF) {
        return "object" === typeof FF && null !== FF && FF.code === UF.e.VpnIp.code
      }(LF) && function(FF) {
        return ZF.appBridge.supports("appCheck") && FF.isLoggedIn() && !FF.hasTriedAppAttestation()
      }(FF) && await AF(FF)
    }
    var JF = yF(42206),
      GF = yF(41740),
      eF = yF(41926);
    const bF = EF.b.timeForPlayerToConnect - 1e4;
    async function vF(FF, LF, yF, EF) {
      let VF;
      try {
        VF = await FF.getTrafficCode()
      } catch (NF) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", NF), new eF.y(NF)
      }
      const {
        gameNameWithVariation: UF,
        lobbyName: ZF
      } = LF, pF = () => {
        const LF = (0, JF.e)(FF, UF, ZF, VF, (FF => {
          var LF;
          return null !== (LF = null === yF || void 0 === yF ? void 0 : yF.isUsingCustomGameTexturePack(FF)) && void 0 !== LF && LF
        }));
        LF.joinOptions.wasmClient = !0;
        const pF = (0, GF.N)();
        return null !== pF && (LF.joinOptions.renderBackend = pF), LF.joinOptions.joinAdHold = EF, LF
      }, {
        roomName: uF,
        joinOptions: HF
      } = pF();
      return {
        endpoint: LF.endpoint,
        roomName: uF,
        joinOptions: HF,
        session: {
          gameNameWithVariation: UF,
          lobbyName: ZF,
          playerDbId: FF.whamm
        },
        optionsAfterRefusal: async LF => await CF(FF, LF) ? pF().joinOptions : null
      }
    }
  },
  44370: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => JF,
      i: () => AF,
      j: () => rF,
      n: () => CF
    });
    var EF = yF(6004),
      VF = yF(39208),
      UF = yF(5974),
      ZF = yF(44258),
      pF = yF(41970);
    let uF = null,
      HF = null,
      NF = null;

    function rF(FF) {
      uF = FF, HF = null
    }

    function AF() {
      var FF, LF;
      return null !== (FF = null === (LF = uF) || void 0 === LF ? void 0 : LF.footprint()) && void 0 !== FF ? FF : null
    }

    function CF() {
      var FF;
      uF = null, HF = null, null === (FF = NF) || void 0 === FF || FF.sessionStopped()
    }

    function JF() {
      return NF ??= new pF.e((0, UF.l)(), {
        gc: () => {
          const FF = (0, EF.c)();
          return null === FF ? null : {
            full30s: FF.fullGcs30s(),
            high: null !== FF.highEpisode()
          }
        },
        resetBaseline: () => {
          HF = null
        },
        markBaseline: () => {
          HF ??= AF()
        },
        headroomBytes: () => {
          const FF = AF();
          return null === FF || null === HF ? null : HF + (0, UF.i)() - FF
        },
        sheds: () => {
          var FF, LF;
          return null !== (FF = null === (LF = uF) || void 0 === LF ? void 0 : LF.sheds()) && void 0 !== FF ? FF : 0
        },
        reachable: VF.f
      }, {
        now: () => performance.now(),
        after: (FF, LF) => {
          const yF = setTimeout(LF, FF);
          return () => {
            clearTimeout(yF)
          }
        }
      }, (() => {
        const FF = (0, ZF.f)();
        null !== FF && (0, ZF.l)(FF)
      }), (FF => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${FF}`)
      })), NF
    }
  },
  8041: (FF, LF, yF) => {
    function EF(FF, LF) {
      return ZF(FF, LF)
    }

    function VF(FF, LF) {
      return ZF(UF(FF), UF(LF))
    }

    function UF(FF) {
      var LF, yF, EF, VF, UF;
      return {
        textureOverrides: null !== (LF = FF.textureOverrides) && void 0 !== LF ? LF : {},
        modelOverrides: null !== (yF = FF.modelOverrides) && void 0 !== yF ? yF : {},
        skyBoxes: null !== (EF = FF.skyBoxes) && void 0 !== EF ? EF : {},
        customCss: null !== (VF = FF.customCss) && void 0 !== VF ? VF : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (UF = FF.animations) && void 0 !== UF ? UF : {}
      }
    }

    function ZF(FF, LF) {
      if (FF === LF) return !0;
      if ("object" !== typeof FF || "object" !== typeof LF || null === FF || null === LF || Array.isArray(FF) !== Array.isArray(LF)) return !1;
      const yF = FF,
        EF = LF,
        VF = Object.keys(yF);
      return VF.length === Object.keys(EF).length && VF.every((FF => Object.prototype.hasOwnProperty.call(EF, FF) && ZF(yF[FF], EF[FF])))
    }
    yF.d(LF, {
      b: () => VF,
      d: () => EF
    })
  },
  44249: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => aF,
      f: () => MF,
      i: () => GF,
      k: () => JF
    });
    var EF = yF(2509),
      VF = yF(1494),
      UF = yF(44202),
      ZF = yF(9539),
      pF = yF(41939),
      uF = yF(41926);
    const HF = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      NF = 3,
      rF = [500, 1500];

    function AF(FF) {
      const LF = new URL(FF);
      return {
        secure: "https:" === LF.protocol || "wss:" === LF.protocol,
        host: LF.host,
        pathname: LF.pathname.replace(/\/+$/, ""),
        search: LF.searchParams.toString()
      }
    }

    function CF(FF, LF, yF) {
      const {
        secure: EF,
        host: VF,
        pathname: UF,
        search: ZF
      } = AF(FF);
      return `${EF?"https":"http"}://${VF}${UF}/matchmake/${LF}/${encodeURIComponent(yF)}${ZF?`?${ZF}`:""}`
    }

    function JF(FF, LF) {
      var yF;
      const EF = null !== (yF = LF.protocol) && void 0 !== yF ? yF : "ws";
      if ("ws" !== EF) throw new Error(`seat reservation asks for the ${EF} transport`);
      const {
        secure: VF,
        host: UF,
        pathname: ZF,
        search: pF
      } = AF(FF), uF = new URLSearchParams(pF);
      uF.append("sessionId", LF.sessionId), LF.reconnectionToken && uF.append("reconnectionToken", LF.reconnectionToken);
      return `${VF?"wss":"ws"}://${LF.room.publicAddress||`${UF}${ZF}`}/${LF.room.processId}/${LF.room.roomId}?${uF.toString()}`
    }
    async function GF(FF, LF, yF) {
      var pF;
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const AF = null !== (pF = HF.sleep) && void 0 !== pF ? pF : EF.b,
        JF = new VF.e(HF.signal),
        GF = new ZF.c((() => {
          (0, VF.k)(JF.controller, new ZF.g("seat"))
        })),
        {
          signal: QF
        } = JF;
      try {
        const EF = await (0, UF.f)((() => async function(FF, LF, yF, EF) {
          var UF;
          const {
            signal: ZF,
            sleep: pF
          } = EF, HF = CF(FF, "joinOrCreate", LF), AF = JSON.stringify(yF);
          let JF = null;
          for (let CF = 0; CF < NF; CF++) {
            var GF;
            if (CF > 0) await pF(null !== (GF = rF[CF - 1]) && void 0 !== GF ? GF : 1500, ZF);
            let FF;
            (0, VF.y)(ZF);
            try {
              FF = await bF(HF, AF, EF)
            } catch (QF) {
              (0, VF.y)(ZF), JF = eF(QF);
              continue
            }
            const {
              response: LF,
              answer: yF,
              refusal: UF,
              lost: NF
            } = FF;
            if (null === NF) {
              if (null !== UF) throw vF(UF, yF);
              if (LF.ok && null !== yF && RF(yF)) return yF;
              JF = new uF.x(`seat request answered HTTP ${LF.status}${null===yF?" without JSON":" without a seat"}`, !1, void 0, LF.status)
            } else JF = eF(NF.error)
          }
          throw null !== (UF = JF) && void 0 !== UF ? UF : new uF.x("seat request made no attempt", !1)
        }(FF, LF, yF, {
          ...HF,
          signal: QF,
          sleep: AF
        })), QF, AF);
        return GF.answered(), EF
      } finally {
        GF.stop(), JF.unfollow()
      }
    }

    function eF(FF) {
      return new uF.x(FF instanceof Error ? FF.message : String(FF), !0, FF)
    }
    async function bF(FF, LF, yF) {
      var EF;
      const {
        signal: UF
      } = yF, ZF = null !== (EF = yF.fetch) && void 0 !== EF ? EF : fetch, pF = await ZF(FF, {
        method: "POST",
        headers: {
          ...HF,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: LF,
        credentials: "include",
        signal: UF
      }), {
        answer: uF,
        lost: NF
      } = await async function(FF) {
        try {
          const LF = await FF.json();
          return {
            answer: "object" === typeof LF && null !== LF ? LF : null,
            lost: null
          }
        } catch (LF) {
          return {
            answer: null,
            lost: LF instanceof SyntaxError ? null : {
              error: LF
            }
          }
        }
      }(pF), rF = null !== uF && "string" === typeof uF.error ? uF.error : null;
      var AF;
      null !== rF && (null === (AF = yF.onRefusal) || void 0 === AF || AF.call(yF));
      return (0, VF.y)(UF), {
        response: pF,
        answer: uF,
        refusal: rF,
        lost: NF
      }
    }

    function vF(FF, LF) {
      return new uF.n(FF, "number" === typeof(null === LF || void 0 === LF ? void 0 : LF.code) ? LF.code : 0, (0, pF.k)(FF).text)
    }
    class QF extends Error {
      constructor(FF, LF) {
        super(FF), this.code = LF, this.name = "SeatHttpError"
      }
    }
    async function MF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: VF,
        answer: UF,
        refusal: ZF,
        lost: pF
      } = await bF(CF(FF, "reconnect", LF), JSON.stringify({
        reconnectionToken: yF
      }), EF);
      if (null !== pF) throw pF.error;
      if (!VF.ok) {
        const FF = null !== UF && "number" === typeof UF.code && 0 !== UF.code ? UF.code : VF.status;
        throw new QF(`the seat's reconnect was refused: ${null!==ZF&&void 0!==ZF?ZF:`HTTP ${VF.status}`}`, FF)
      }
      if (null !== ZF) throw vF(ZF, UF);
      if (null === UF || !RF(UF)) throw new Error("the seat's reconnect answered " + (null === UF ? "without JSON" : "without a seat"));
      return {
        ...UF,
        reconnectionToken: yF
      }
    }
    const wF = 10;

    function aF(FF) {
      if (FF.byteLength < 2 || FF[0] !== wF) return null;
      const LF = 2 + FF[1];
      return LF > FF.byteLength ? null : (new TextDecoder).decode(FF.subarray(2, LF))
    }

    function RF(FF) {
      const LF = FF.room;
      return "string" === typeof FF.sessionId && "object" === typeof LF && null !== LF && "string" === typeof LF.roomId && "string" === typeof LF.processId && "string" === typeof LF.name
    }
  },
  8032: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      f: () => pF
    });
    var EF = yF(3029),
      VF = yF(8041);
    let UF = null;

    function ZF(FF) {
      UF = {
        pack: FF.metaData.id === EF.e ? null : FF
      }
    }

    function pF(FF) {
      return !(null === UF || !(0, VF.d)(UF.pack, FF)) && (UF = null, !0)
    }
  },
  41634: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    const EF = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44381: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      f: () => EF
    });
    const EF = "bloxd-wasm-joined",
      VF = "bloxd-wasm-first-view"
  },
  44186: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      followPageUiPack: () => kG,
      loadGameAheadOfCode: () => UC,
      packForGame: () => XG,
      playWasmGame: () => sG,
      prefetchWasmPreviews: () => YA,
      setGamePackConfirm: () => bJ,
      startWasmPlay: () => WG,
      startWasmPreviews: () => jA
    });
    var EF = yF(870),
      VF = yF(1512),
      UF = yF(683),
      ZF = yF(44193),
      pF = yF(2639),
      uF = yF(22),
      HF = yF(6948),
      NF = yF(7286),
      rF = yF(1750),
      AF = yF(2349),
      CF = yF(1765),
      JF = yF(10157),
      GF = yF(1609),
      eF = yF(13125),
      bF = yF(865),
      vF = yF(1616),
      QF = yF(6814),
      MF = yF(2498),
      wF = yF(5779);
    let aF = null,
      RF = null,
      qF = null,
      gF = !1,
      fF = "previews",
      tF = null,
      XF = !1,
      kF = 0,
      PF = null,
      nF = 0;

    function IF(FF) {
      fF = FF
    }

    function DF(FF) {
      var LF;
      const yF = FF instanceof Error ? FF.name : null;
      return null !== (LF = bF.g.find((FF => FF === yF))) && void 0 !== LF ? LF : "other"
    }

    function WF() {
      aF ??= performance.now()
    }

    function KF() {
      cF(null === tF || "ok" === tF ? "stopped" : tF)
    }

    function cF(FF) {
      var LF;
      const yF = PF;
      if (null === yF) return;
      PF = null;
      const EF = performance.now();
      (0, vF.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (LF = RF) && void 0 !== LF ? LF : yF) - yF)),
        bootMs: Math.round(EF - yF),
        recycles: kF
      }, {
        outcome: FF,
        deviceMemory: (0, QF.j)()
      })
    }

    function mF(FF) {
      RF ??= performance.now(), tF = FF, nF > 0 && hF()
    }

    function hF() {
      null !== RF && null !== tF && (0, GF.Q)("wasm_loaded", RF, `${tF}:${(0,QF.j)()}`)
    }
    const zF = {
      ready: () => {
        MF.e.markAdmissionAwaited()
      },
      adEnded: () => {
        MF.e.markJoinAdEnded()
      },
      admitted: () => {
        MF.e.markAdmitted()
      }
    };
    var BF = yF(44196),
      oF = yF(430),
      sF = yF(784),
      SF = yF(36);
    var lF = yF(42209),
      OF = yF(1984),
      jF = yF(44202),
      YF = yF(13076),
      xF = yF(9539),
      TF = yF(42962),
      iF = yF(2669),
      dF = yF(7739),
      FL = yF(41917),
      LL = yF(44113),
      yL = yF(44061);
    const EL = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        answerCreatorPurchase: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        playReplayFromStart: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        saveBedwarsQuickBuy: !0,
        setLobbyPromoShown: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function VL(FF) {
      const LF = {
        ...LL.b[FF]
      };
      for (const yF of Object.keys(EL[FF])) delete LF[yF];
      return LF
    }

    function UL() {
      var FF, LF;
      return null === (FF = null === (LF = (0, FL.h)()) || void 0 === LF ? void 0 : LF.localPlayerAlive()) || void 0 === FF || FF
    }

    function ZL() {
      var FF, LF;
      return null !== (FF = null === (LF = (0, FL.h)()) || void 0 === LF ? void 0 : LF.localDeaths()) && void 0 !== FF ? FF : null
    }
    const pL = {
        current: UL,
        watch: FF => {
          let LF = UL(),
            yF = ZL();
          return (0, dF.C)((() => {
            const EF = UL(),
              VF = ZL(),
              UF = null !== VF && null !== yF && VF !== yF;
            yF = VF, UF ? (LF || FF(!0), FF(!1), EF && FF(!0), LF = EF) : EF !== LF && (LF = EF, FF(EF))
          }))
        }
      },
      uL = {
        states: {
          ...VL("states"),
          localPlayerAlive: pL
        },
        events: {
          ...VL("events"),
          localPlayerAliveSet: {
            watch: pL.watch
          }
        },
        commands: {
          ...VL("commands"),
          respawn: () => {
            var FF;
            null === (FF = (0, FL.h)()) || void 0 === FF || FF.respawn()
          },
          playEmote: FF => {
            var LF;
            null === (LF = (0, FL.h)()) || void 0 === LF || LF.send(yL.d.PlayEmote, (0, yL.N)({
              ur: FF
            }))
          },
          applyTemporaryThirdPerson: FF => {
            var LF;
            let {
              durationMs: yF
            } = FF;
            null === (LF = (0, FL.h)()) || void 0 === LF || LF.thirdPersonFor(yF)
          },
          bindCustomButtonKeys: FF => {
            var LF;
            null === (LF = (0, FL.h)()) || void 0 === LF || LF.bindCustomButtonKeys(FF)
          },
          pressCustomButton: FF => {
            let {
              id: LF,
              down: yF
            } = FF;
            const EF = (0, FL.h)();
            !0 === (null === EF || void 0 === EF ? void 0 : EF.pressCustomButton(LF, yF)) && yF && EF.predictSpectatorSwitch(LF, iF.c.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: FF => {
            const LF = (0, yL.X)({
                jp: FF
              }),
              yF = () => {
                const FF = (0, FL.h)();
                return !(null !== FF && void 0 !== FF && FF.isSessionLive) || FF.send(yL.d.StopSleeping, LF)
              };
            if (!yF()) {
              const FF = (0, dF.C)((() => {
                yF() && FF()
              }))
            }
          },
          setCameraZoom: FF => {
            var LF;
            null === (LF = (0, FL.h)()) || void 0 === LF || LF.setCameraZoom(FF)
          }
        },
        queries: VL("queries"),
        lookups: {
          ...VL("lookups"),
          cameraZoom: () => {
            var FF, LF;
            return null !== (FF = null === (LF = (0, FL.h)()) || void 0 === LF ? void 0 : LF.cameraZoom()) && void 0 !== FF ? FF : 0
          }
        }
      };
    var HL = yF(41939),
      NL = yF(7225),
      rL = yF(41926),
      AL = yF(41931),
      CL = yF(44210),
      JL = yF(1521),
      GL = yF(113),
      eL = yF(6966),
      bL = yF(3394),
      vL = yF(1427);
    const QL = {
      MZ: () => (0, JL.g)(),
      inbuiltOverwritten: () => eL.g,
      reflectApplyHit: () => vL.b,
      definerHit: () => GL.currentUrl.c,
      emitReplaced: () => (0, uF.d)(),
      confirmMesh: () => (0, bL.e)(),
      confirmMeshHitStack: () => (0, bL.f)()
    };
    var ML = yF(41943),
      wL = yF(44221);
    var aL = yF(15),
      RL = yF(2648),
      qL = yF(2611),
      gL = yF(2689),
      fL = yF(1469),
      tL = yF(1516),
      XL = yF(41715);

    function kL() {
      return tL.f.get().getCurrentLanguageCode()
    }

    function PL(FF) {
      const LF = () => {
        FF({
          translate: (FF, LF) => (0, fL.x)(kL(), FF, LF),
          keyBindingText: FF => {
            const LF = (0, qL.r)(FF, aL.b.get("isTouchScreen"));
            return null !== LF ? (0, fL.A)(kL(), LF.translationKey, LF.params) : (0, qL.n)((0, qL.p)(FF))
          },
          socialBadge: gL.l,
          hiddenNames: RL.d.shown,
          loadsFontRest: (0, XL.d)(kL())
        })
      };
      let yF = !1;
      const EF = () => {
        const FF = kL();
        (0, fL.n)(FF).then((() => {
          yF || FF !== kL() || LF()
        }))
      };
      let VF = (0, gL.p)();
      LF(), EF();
      const UF = [(0, tL.j)((() => {
        LF(), EF()
      })), (0, uF.l)("customBindingsChanged", LF), (0, uF.l)("appManagerUpdated|isTouchScreen", LF), (0, gL.e)((() => {
        const FF = (0, gL.p)();
        FF !== VF && (VF = FF, LF())
      })), RL.d.subscribe(LF)];
      return () => {
        yF = !0;
        for (const FF of UF) FF()
      }
    }
    var nL = yF(1477),
      IL = yF(43951),
      DL = yF(42002);
    const WL = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Turn on hardware acceleration in your browser\u2019s settings, or try another browser.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still off. Turn on hardware acceleration in your browser\u2019s settings, then restart your browser.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: nL.wasmScreens
    };
    let KL = null;

    function cL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === KL ? function(FF) {
        var LF, yF;
        let EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [VF, UF] = FF.split(":"), ZF = null !== (LF = null === (yF = WL[VF]) || void 0 === yF ? void 0 : yF[UF]) && void 0 !== LF ? LF : FF;
        return ZF.replace(/\{\{(\w+)\}\}/g, ((FF, LF) => {
          var yF;
          return null !== (yF = EF[LF]) && void 0 !== yF ? yF : FF
        }))
      }(FF, LF) : KL(FF, LF)
    }

    function mL(FF, LF) {
      (0, IL.c)();
      const yF = document.createElement("div");
      yF.setAttribute("role", "alertdialog"), yF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const EF = document.createElement("div");
      EF.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const VF = document.createElement("h2");
      VF.textContent = cL(FF.title);
      const UF = document.createElement("p");
      if (UF.textContent = cL(FF.help, FF.helpValues), UF.style.whiteSpace = "pre-line", EF.append(VF, UF), FF.discordLink) {
        const FF = document.createElement("a");
        FF.href = DL.b, FF.target = "_blank", FF.rel = "noreferrer", FF.style.color = "#8ab4ff", FF.textContent = cL("wasmScreens:reportOnDiscord"), EF.append(FF)
      }
      const ZF = document.createElement("div");
      return ZF.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", EF.append(ZF), yF.append(EF), document.body.append(yF), new Promise((EF => {
        const VF = FF => {
            null === LF || void 0 === LF || LF.removeEventListener("abort", UF), yF.remove(), EF(FF)
          },
          UF = () => {
            VF(!1)
          };
        null === LF || void 0 === LF || LF.addEventListener("abort", UF, {
          once: !0
        });
        const pF = (FF, LF) => {
          const yF = document.createElement("button");
          yF.textContent = cL(FF), yF.style.cssText = "padding:0.5rem 1.25rem;font:inherit", yF.addEventListener("click", (() => {
            VF(LF)
          })), ZF.append(yF)
        };
        null !== FF.cancel && pF(FF.cancel, !1), pF(FF.confirm, !0)
      }))
    }
    var hL = yF(13071),
      zL = yF(705),
      BL = yF(713),
      oL = yF(2674),
      sL = yF(3363),
      SL = yF(44183),
      lL = yF(3371);
    const OL = ["none", "idle", "now"];

    function jL() {
      const FF = () => (0, sL.z)();
      return {
        memoryBytes: () => (0, sL.p)().buffer.byteLength,
        reserveUpFront: LF => FF().qA(LF),
        reserveAhead: LF => FF().RA(LF),
        setCeiling: LF => {
          FF().gA(LF)
        },
        lowWater: () => OL[FF().aA()] ?? "none",
        stats: () => function(FF) {
          const LF = new Uint32Array((0, sL.p)().buffer, FF, 17),
            yF = FF => LF[FF] ?? 0,
            EF = FF => ({
              upFront: yF(FF),
              ahead: yF(FF + 1),
              onDemandInFrame: yF(FF + 2),
              onDemand: yF(FF + 3)
            });
          return {
            memoryBytes: yF(0),
            initialBytes: yF(1),
            liveBytes: yF(2),
            peakLiveBytes: yF(3),
            headroomBytes: yF(4),
            unusedBytes: yF(5),
            ceilingBytes: yF(6),
            reservesRefused: yF(7),
            grows: EF(8),
            grownBytes: EF(12),
            allocationsRefused: yF(16)
          }
        }(FF().fA()),
        takeBallast: () => FF().tA(),
        takePressure: () => FF().XA()
      }
    }
    var YL = yF(7578),
      xL = yF(6043);
    var TL = yF(44138),
      iL = yF(1620),
      dL = yF(2484),
      Fy = yF(1626),
      Ly = yF(5810),
      yy = yF(42255),
      Ey = yF(42213),
      Vy = yF(42215),
      Uy = yF(761);
    var Zy = yF(6279);
    let py = null;
    var uy = yF(1484),
      Hy = yF(1494),
      Ny = yF(2509),
      ry = yF(6824),
      Ay = yF(6923),
      Cy = yF(6427),
      Jy = yF(65),
      Gy = yF(967),
      ey = yF(2486),
      by = yF(965),
      vy = yF(12898),
      Qy = yF(952),
      My = yF(44224),
      wy = yF(7747),
      ay = yF(42573),
      Ry = yF(6838),
      qy = yF(5922);
    const gy = "webGpuHiddenKillRetry",
      fy = 144e5;
    var ty = yF(44226);

    function Xy(FF) {
      let {
        surface: LF,
        backend: yF
      } = FF;
      const EF = (VF = LF.width, UF = LF.height, Math.max(0, VF) * Math.max(0, UF) * 8);
      var VF, UF;
      if ("webgl" !== yF && "webgl1" !== yF) return EF;
      try {
        var ZF;
        const FF = LF,
          EF = "webgl" === yF ? FF.getContext("webgl2") : FF.getContext("webgl");
        null === EF || void 0 === EF || null === (ZF = EF.getExtension("WEBGL_lose_context")) || void 0 === ZF || ZF.loseContext()
      } catch {}
      return EF
    }
    var ky = yF(6846);

    function Py(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var yF;
        const EF = LF(),
          VF = FF ? EF.getContext("webgl") : EF.getContext("webgl2");
        return null !== VF && (null === (yF = VF.getExtension("WEBGL_lose_context")) || void 0 === yF || yF.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var ny = yF(44168),
      Iy = yF(42197);
    const Dy = (Wy = function(FF) {
      const LF = new URLSearchParams(FF).get("wasmFill");
      return "any" === LF || "cores" === LF ? LF : null
    }("undefined" === typeof window ? "" : window.location.search), Ky = Uy.e.wasm_fill_any_cores_v1, null !== Wy ? "any" === Wy : "any_cores" === Ky);
    var Wy, Ky;
    const cy = "[bloxd-wasm-client]",
      my = [6e4, 12e4];
    let hy, zy = null;

    function By(FF, LF) {
      clearTimeout(hy), zy = FF;
      const yF = (FF, EF, VF) => {
        hy = setTimeout((() => {
          const {
            due: VF,
            filledBefore: UF
          } = (0, ny.e)(), ZF = function(FF, LF, yF) {
            if (!(0, Iy.c)(Dy)) return "gate";
            const EF = FF.joined();
            return null === EF ? "no-game" : EF !== zy ? "other-game" : FF.halted() ? "halted" : LF > 0 ? null : yF > 0 ? "filled-before" : "none-listed"
          }(LF, VF, UF);
          if ((0, vF.logClientMeasurement)("wasm_cache_fill", {
              due: VF,
              filledBefore: UF,
              atS: EF / 1e3
            }, {
              result: null !== ZF && void 0 !== ZF ? ZF : "filling"
            }), null === ZF) {
            console.info(`${cy} wasm cache fill: downloading ${VF} module(s) for the HTTP cache, ${EF/1e3} s after playable`);
            const FF = performance.now();
            return void(0, ny.f)().then((LF => {
              let {
                downloaded: yF,
                failed: EF
              } = LF;
              const VF = (0, ny.e)().due,
                UF = Math.round(performance.now() - FF),
                ZF = EF > 0 ? "failed" : VF > 0 ? "left" : "filled";
              (0, vF.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: yF,
                failed: EF,
                left: VF,
                ms: UF
              }, {
                result: ZF
              }), console.info(`${cy} wasm cache fill ${ZF}: ${yF} downloaded, ${EF} failed, ${VF} still due, ${UF} ms`)
            }))
          }
          const pF = "gate" === ZF ? void 0 : my[FF + 1],
            uF = `${cy} wasm cache fill skipped: ${ZF}, ${EF/1e3} s after playable, ${`${VF} module(s) due, ${UF} filled before`}${void 0===pF?"":"; checking again later"}`;
          "none-listed" === ZF || "filled-before" === ZF ? console.info(uF) : "gate" !== ZF && console.warn(uF), void 0 !== pF && yF(FF + 1, pF, pF - EF)
        }), VF)
      };
      yF(0, my[0], my[0])
    }
    var oy = yF(41859),
      sy = yF(1059);
    const Sy = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var ly = yF(44230);
    class Oy {
      constructor(FF, LF, yF) {
        this.showView = FF, this.holdForAd = LF, this.render = yF
      }
      pointerUnlockRequestsChanged() {
        (0, My.I)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, My.x)())
        }]
      }
      setGameViewShown(FF) {
        this.showView(FF)
      }
      setGameView(FF) {
        (0, ly.i)(FF)
      }
      videoAdHold(FF, LF) {
        this.holdForAd(FF, LF)
      }
      gameRender() {
        return this.render()
      }
    }
    class jy {
      leave(FF) {
        ! function(FF) {
          if (null !== (0, CF.b)().websocketUrl) try {
            (0, dF.N)().leaveGame(FF)
          } finally {
            (0, CF.x)({
              websocketUrl: null
            })
          }
        }(FF)
      }
      isReplay() {
        return !1
      }
    }
    class Yy {
      constructor(FF) {
        this.workMs = FF
      }
      watchFrameStarts(FF) {
        return (0, dF.u)(FF)
      }
      watchFrames(FF) {
        return (0, dF.r)(FF)
      }
      watchTicks(FF) {
        return (0, dF.C)(FF)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var xy = yF(42013),
      Ty = yF(1768),
      iy = yF(44236);

    function dy(FF) {
      return FF >= 0 ? Math.min(1, FF) : 0
    }

    function FE(FF, LF) {
      const {
        fade: yF
      } = FF;
      return null === yF || LF - yF.at >= yF.ms ? FF.volume : yF.from + (FF.volume - yF.from) * Math.max(0, (LF - yF.at) / yF.ms)
    }

    function LE(FF) {
      const LF = Object.entries(FF),
        yF = new Uint32Array(LF.length);
      let EF = 0;
      for (const [ZF, [, pF]] of LF.entries()) yF[ZF] = pF.length, EF += pF.length;
      const VF = new Float64Array(3 * EF);
      let UF = 0;
      for (const [, ZF] of LF)
        for (const FF of ZF) VF.set(FF, UF), UF += 3;
      return {
        blocks: LF.map((FF => {
          let [LF] = FF;
          return LF
        })).join("\0"),
        counts: yF,
        values: VF
      }
    }
    class yE {
      constructor(FF, LF) {
        this.core = FF, this.warn = LF, this.latest = 0
      }
      async feed() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EE;
        const LF = ++this.latest;
        let yF;
        try {
          yF = await FF()
        } catch (EF) {
          return void(this.core.isStopped || LF !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", EF))
        }
        LF === this.latest && (this.core.setBlockColours(yF) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function EE() {
      return LE((await yF.e(9).then((() => yF(39554)))).averageColors)
    }
    var VE = yF(7751),
      UE = yF(7760),
      ZE = yF(41883),
      pE = yF(6252),
      uE = yF(42007),
      HE = yF(41837),
      NE = yF(693),
      rE = yF(9823),
      AE = yF(691),
      CE = yF(439),
      JE = yF(41762);
    const GE = [3e4, 12e4, 3e5];
    class eE extends Error {}
    const bE = {
      mobTypes: NE.l,
      vehicleTypes: rE.b,
      mobAiStates: NE.k,
      playerPoses: AE.i
    };
    var vE = yF(41748),
      QE = yF(41771),
      ME = yF(41795);

    function wE(FF) {
      return String(Math.max(0, Math.round(FF)))
    }
    var aE = yF(41876),
      RE = yF(44238),
      qE = yF(1212),
      gE = yF(10470),
      fE = yF(44241),
      tE = yF(44245),
      XE = yF(3416),
      kE = yF(1591);
    const PE = "Reconnecting";
    class nE {
      constructor(FF) {
        this.hooks = FF, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = FF => {
          FF.persisted || this.leave()
        }, this.controller = new XE.c((LF => FF.reconnect(LF)), {
          isSessionLive: () => !this.ended && FF.isLive(),
          onPhaseChanged: FF => {
            this.onPhaseChanged(FF)
          },
          onReconnected: LF => {
            FF.onReconnected(LF)
          },
          onGaveUp: LF => {
            !this.ended && FF.isLive() && FF.onGaveUp(this.sessionBased, LF)
          }
        })
      }
      onInitialInfo(FF, LF) {
        this.graceMs = FF, this.sessionBased = LF
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(FF) {
        this.ended || this.controller.onConnectionLost(FF, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const FF = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          LF = this.controller.heldToken;
        this.end(), FF && "" !== LF && this.hooks.releaseSeat(LF)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(FF) {
        const LF = (0, XE.N)(FF);
        LF !== this.stopped && (this.stopped = LF, this.hooks.freeze(LF));
        const yF = "frozen" === FF || "resuming" === FF && this.frozen;
        yF && !this.frozen ? (0, kE.x)(PE, {
          overridesPause: !0
        }) : !yF && this.frozen && (0, kE.v)(PE), this.frozen = yF, this.setListening("connected" !== FF), uF.j.Hr(XE.G, yF ? "frozen" : FF)
      }
      setListening(FF) {
        FF !== this.listening && (this.listening = FF, FF ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var IE = yF(7639),
      DE = yF(4195);
    const WE = DE.s.KeysDisabled | DE.s.LookFrozen | DE.s.ClicksSuppressed,
      KE = XE.g;
    var cE = (0, tE.b)("resumingConn");
    class mE {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = FF, this.now = LF, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, cE, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new nE({
          reconnect: FF => this.reconnect(FF),
          isLive: () => FF.isLive(),
          onReconnected: LF => {
            this.landed = LF, FF.onReconnected(LF), this.landIfResumed()
          },
          onGaveUp: (LF, yF) => {
            this.abortAttempt(), FF.onGaveUp(LF, yF)
          },
          freeze: LF => {
            FF.fW(LF), (0, IE.e)(WE, LF ? WE : 0, "reconnectFreeze")
          },
          releaseSeat: FF => {
            this.releaseSeat(FF)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, fE.e)(this, cE)[cE]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(FF) {
        let {
          conn: LF,
          graceMs: yF,
          sessionBased: EF,
          replayOffer: VF
        } = FF;
        this.session.onInitialInfo(yF, EF), this.isResuming() && (this.initialInfoConn = LF, this.initialInfoOffer = VF, this.landIfResumed())
      }
      onResumeComplete(FF) {
        0 !== FF && (FF === (0, fE.e)(this, cE)[cE] ? ((0, fE.e)(this, cE)[cE] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = FF))
      }
      onDropped(FF) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, fE.e)(this, cE)[cE] = 0, this.session.onConnectionLost(FF)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, fE.e)(this, cE)[cE] = 0, this.session.end()
      }
      reconnect(FF) {
        const LF = this.attempt;
        if (null !== LF && this.awaitingJoinRoom(LF)) return LF.result;
        this.abortAttempt();
        const yF = new AbortController,
          EF = this.drops,
          VF = {
            attachedAt: null
          },
          UF = this.shell.reconnect(FF, yF.signal, (() => {
            VF.attachedAt = this.now()
          })).then((FF => {
            if (this.clearAttempt(ZF), this.drops !== EF) throw new Error("the resumed room dropped before its attempt settled");
            return FF
          }), (FF => {
            throw this.clearAttempt(ZF), FF
          })),
          ZF = {
            abort: yF,
            socket: VF,
            result: UF
          };
        return this.attempt = ZF, UF
      }
      clearAttempt(FF) {
        this.attempt === FF && (this.attempt = null)
      }
      abortAttempt() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const LF = this.attempt;
        this.attempt = null, null === LF || void 0 === LF || LF.abort.abort(FF)
      }
      awaitingJoinRoom(FF) {
        const LF = FF.socket.attachedAt;
        return null !== LF && this.now() - LF < KE
      }
      releaseSeat(FF) {
        const LF = this.attempt,
          yF = null !== LF && this.awaitingJoinRoom(LF);
        this.abortAttempt(new rL.t), yF || this.shell.releaseSeat(FF)
      }
      landIfResumed() {
        const FF = this.landed;
        if (null !== FF && FF.conn === this.initialInfoConn) {
          const LF = this.initialInfoOffer && this.completedEarlyConn !== FF.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !LF) return void this.session.onResumed();
          (0, fE.e)(this, cE)[cE] = FF.conn, this.session.onResuming()
        }
      }
    }
    class hE {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = FF, this.now = LF, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var FF;
          const LF = this.now(),
            yF = LF - this.lastCheckAt <= 2e3;
          this.lastCheckAt = LF;
          const EF = "visible" === document.visibilityState;
          !EF || yF && this.wasVisible || (this.resumedAt = LF), this.wasVisible = EF, EF && null !== (FF = Sy.serverSilenceExcused) && void 0 !== FF && FF.call(Sy) ? this.lastHeardAt = LF : EF && LF - this.lastHeardAt > 12e3 && LF - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = LF(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var zE = yF(44249);
    var BE = yF(41814),
      oE = yF(41806),
      sE = yF(3029),
      SE = yF(2589),
      lE = yF(6657),
      OE = yF(41842),
      jE = yF(8032);

    function YE(FF) {
      let {
        pack: LF,
        gameSource: yF
      } = FF;
      if (null !== yF && "" !== yF) return `game:${yF}`;
      if (null === LF) return "default";
      const {
        id: EF,
        version: VF
      } = LF.metaData;
      if (EF !== sE.n.CUSTOM) return `${EF}@${VF}`;
      const UF = [];
      for (const ZF of [LF.textureOverrides, LF.modelOverrides, LF.animations])
        for (const [FF, LF] of Object.entries(null !== ZF && void 0 !== ZF ? ZF : {})) UF.push(`${FF}:${LF.length}`);
      return `${EF}:${(0,SE.m)(UF.join())}`
    }
    var xE = yF(6907),
      TE = yF(6263),
      iE = yF(44258),
      dE = yF(1149),
      FV = yF(6270),
      LV = yF(104),
      yV = yF(6004),
      EV = yF(5937),
      VV = yF(5987),
      UV = yF(5958),
      ZV = yF(42202),
      pV = yF(6957),
      uV = yF(44266);
    const HV = Object.values(VE.p).reduce(((FF, LF) => FF | LF), 0);

    function NV(FF) {
      let {
        flagOn: LF,
        forced: yF,
        gpuOff: EF,
        mobile: VF,
        preset: UF,
        debug: ZF = !1,
        tier: pF = null,
        armB: uF = !1
      } = FF;
      if (!(null !== yF && void 0 !== yF ? yF : LF && !EF)) return 0;
      let HF;
      if (null === pF) {
        if (HF = function(FF, LF) {
            return FF || "low" === LF ? VE.t.Low : "high" === LF || "ultra" === LF ? VE.t.High : VE.t.Default
          }(VF, UF), HF === VE.t.Low && !ZF) return 0
      } else HF = rV[pF];
      const NF = (ZF ? VE.f : 0) | (uF ? VE.e : 0);
      return (HV | HF << VE.h | NF) >>> 0
    }
    const rV = {
      low: VE.t.Low,
      default: VE.t.Default,
      high: VE.t.High
    };
    var AV = yF(39208),
      CV = yF(6662),
      JV = yF(41906),
      GV = yF(41900),
      eV = yF(41913);
    const bV = UE.V.ChunkRequested | UE.V.ChunkStored | UE.V.MeshLanded | UE.V.PlayerChunk | UE.V.WorldgenQueued | UE.V.WorldgenGenerated;
    var vV = yF(6416),
      QV = yF(42799),
      MV = yF(4200),
      wV = yF(2172),
      aV = yF(2269),
      RV = yF(1877),
      qV = yF(5405),
      gV = yF(736),
      fV = yF(815);
    const tV = 5,
      XV = 1e4,
      kV = 150,
      PV = kV + 10;
    let nV, IV = [],
      DV = 0,
      WV = !1;

    function KV(FF, LF) {
      WV || (WV = !0, document.addEventListener("pointerlockchange", (() => {
        DV++
      })));
      const yF = DV,
        EF = performance.now();
      clearTimeout(nV), nV = setTimeout((() => {
        const VF = performance.now();
        VF - EF > 2 * kV || !FF() || ! function(FF) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && DV === FF && !(0, AF.g)()
        }(yF) || (IV = IV.filter((FF => VF - FF < XV)), IV.length >= tV || (IV.push(VF), window.focus(), LF()))
      }), kV)
    }
    var cV = yF(2384);

    function mV(FF) {
      const LF = FF instanceof Element && FF !== document.body && FF !== document.documentElement && !(0, aV.q)(FF) && !FF.closest("#root");
      return {
        editable: (0, cV.g)(FF),
        outsideView: LF
      }
    }
    var hV = yF(1167),
      zV = yF(4203),
      BV = yF(7774),
      oV = yF(6423);
    const sV = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((FF => `[role='${FF}']:not([aria-disabled='true'])`))].join(", ");
    class SV {
      constructor(FF) {
        this.ask = FF, this.askTimer = void 0, this.askFrame = 0, this.onPointer = FF => {
          (0, My.u)() && "mouse" === FF.pointerType && ("pointercancel" === FF.type ? this.end(!1) : "pointerup" !== FF.type && 0 !== FF.buttons || this.end(!0))
        }
      }
      press(FF) {
        this.end(!1);
        const LF = function(FF) {
          return FF instanceof Element && (null !== FF.closest(sV) || "pointer" === getComputedStyle(FF).cursor)
        }(FF);
        return LF && (0, My.T)(!0), LF
      }
      end(FF) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, My.u)() && ((0, My.T)(!1), FF && ((0, oV.e)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var lV = yF(1669),
      OV = yF(44273),
      jV = yF(7155);
    const YV = 1e3 / 72;
    class xV {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(FF, LF, yF) {
        if (null !== this.fell) return null;
        if (!yF) return this.leftPlay(), null;
        const EF = this.lastMs;
        if (this.lastMs = FF, null === EF) return null;
        const VF = FF - EF;
        if (!(VF > 0) || VF > 5e3) return this.leftPlay(), this.lastMs = FF, null;
        this.started = !0, this.playMs += VF, this.sinceEnteredMs += VF, this.windowMs += VF, this.intervals.push(VF);
        const UF = VF > jV.d,
          ZF = "drawn" !== LF;
        return this.late += UF ? 1 : 0, this.undrawn += ZF ? 1 : 0, this.hitches += UF || ZF ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const FF = this.intervals.length,
          LF = TV(this.intervals),
          yF = this.late / FF,
          EF = this.undrawn / FF,
          VF = LF <= 20 && this.hitches / FF >= .2,
          UF = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), UF ? (this.badInRow = VF ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: LF,
          lateShare: yF,
          undrawnShare: EF
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function TV(FF) {
      var LF;
      const yF = [...FF].sort(((FF, LF) => FF - LF));
      return null !== (LF = yF[yF.length >> 1]) && void 0 !== LF ? LF : Number.NaN
    }
    const iV = 1e3,
      dV = {
        look: 1 / 0,
        press: 1 / 0
      };
    let FU = null,
      LU = !1;

    function yU(FF, LF) {
      if (!LU) return;
      null !== FU && FU[LF ? "lookStamps" : "pressStamps"]++;
      const yF = LF ? "look" : "press";
      FF < dV[yF] && (dV[yF] = FF)
    }

    function EU(FF, LF, yF, EF) {
      if ("mid_frames" !== LF) return FF;
      const {
        parts: VF,
        overridden: UF
      } = (0, UV.i)();
      if (!VF.has("transfer")) return console.info(`[mid frames] parts ${[...VF].join(",")||"none"}: no transfer`), FF;
      UF && console.info(`[mid frames] parts ${[...VF].join(",")}`);
      const ZF = yF ? EF ? function() {
        var FF;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const LF = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === LF || void 0 === LF || null === (FF = LF.getExtension("WEBGL_lose_context")) || void 0 === FF || FF.loseContext(), null !== LF
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== ZF ? (console.info(`[mid frames] none this session: ${ZF}`), FF) : FF.transferControlToOffscreen()
    }
    class VU {
      constructor() {
        this.element = null
      }
      set(FF) {
        if (FF === (null !== this.element)) return;
        var LF;
        if (!FF) return null === (LF = this.element) || void 0 === LF || LF.remove(), void(this.element = null);
        const yF = document.createElement("div");
        yF.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(yF), yF.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = yF
      }
    }
    class UU {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = FF, this.sumMs = 0, this.count = 0
      }
      add(FF) {
        this.sumMs += FF, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * FF) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class ZU {
      constructor(FF, LF, yF) {
        var EF, VF;
        this.arm = FF, this.offscreen = LF, this.host = yF, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new VU, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, lV.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new UU(null === (EF = this.lagSamples) || void 0 === EF ? void 0 : EF.raf), this.lagMid = new UU(null === (VF = this.lagSamples) || void 0 === VF ? void 0 : VF.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new xV, this.drewMid = !1;
        const {
          parts: UF,
          overridden: ZF
        } = (0, UV.i)();
        this.parts = UF, this.partsOverridden = ZF, this.since = performance.now(), LU = !0, dV.look = 1 / 0, dV.press = 1 / 0, null !== this.lagSamples && (FU = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(FF, LF, yF, EF) {
          window.__bloxdMidFrameLag = () => ({
            arm: FF,
            offscreen: LF,
            raf: pU(yF.raf),
            mid: pU(yF.mid),
            counts: {
              ...EF
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, FU))
      }
      get fellBack() {
        return null !== this.fallBackWatch.fallenBack
      }
      get tags() {
        return {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer") && !this.fellBack
      }
      holds(FF, LF) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && FF && !(0, OV.f)(iV, LF)
      }
      animationFrame(FF) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(FF - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = FF
      }
      afterAnimationFrame(FF, LF, yF) {
        const EF = performance.now();
        "drawn" === LF && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, EF, !0));
        const VF = this.host.inGame(),
          UF = this.fallBackWatch.frame(FF, LF, VF && !document.hidden);
        if (null !== UF && this.fallBack(UF), this.hold.set(this.holds(VF, EF)), EF - this.since >= 6e4 && this.br(EF), !this.drawsMids) return;
        const ZF = this.intervalMs(),
          pF = this.skipWhy(VF, ZF, LF, EF - yF, EF);
        null === pF ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, FF + ZF / 2 - EF))) : this.skip(pF)
      }
      fallBack(FF) {
        this.clearTimer(),
          function(FF, LF, yF) {
            (0, vF.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(FF.playMs / 1e3),
              median_ms: Math.round(10 * FF.medianMs) / 10,
              late_pct: Math.round(100 * FF.lateShare),
              undrawn_pct: Math.round(100 * FF.undrawnShare)
            }, {
              ...yF,
              drew: LF ? "yes" : "no"
            }), (0, GF.G)({
              value: LF ? "midfb_drew" : "midfb_shadow",
              playMs: FF.playMs
            })
          }(FF, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), LU = !1, this.br(performance.now())
      }
      skipWhy(FF, LF, yF, EF, VF) {
        return FF ? document.hidden ? "hidden" : (0, OV.f)(iV, VF) ? "projected" : LF >= YV && LF <= 20 ? "paced" === yF ? "gpu_paced" : Math.max(EF, this.midCostMs) > LF / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, OV.f)(iV, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const FF = performance.now(),
          LF = this.host.runMid(FF);
        switch (this.midCostMs = performance.now() - FF, LF) {
          case VE.mc.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case VE.mc.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case VE.mc.NotDrawn:
            this.skip("not_drawn");
            break;
          case VE.mc.Refused:
            this.skip("refused"), this.countRefusal(FF)
        }
      }
      intervalMs() {
        return TV(this.intervals)
      }
      skip(FF) {
        var LF;
        this.skips.set(FF, (null !== (LF = this.skips.get(FF)) && void 0 !== LF ? LF : 0) + 1), null !== this.lagSamples && this.count(`skip_${FF}`)
      }
      countRefusal(FF) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const LF = this.host.midRefusal(FF);
        0 === LF && this.count("refused_unexplained");
        for (let yF = 0; yF < 32; yF++) LF & 1 << yF && this.count(`refused_bit_${yF}`)
      }
      count(FF) {
        var LF;
        null !== this.lagSamples && null !== FU && (FU[FF] = (null !== (LF = FU[FF]) && void 0 !== LF ? LF : 0) + 1)
      }
      drew(FF, LF, yF) {
        const EF = yF ? Math.min(dV.look, dV.press) : dV.look;
        EF !== 1 / 0 && FF.add(LF - EF), dV.look = 1 / 0, yF && (dV.press = 1 / 0)
      }
      br(FF) {
        var LF, yF;
        const EF = (FF - this.since) / 1e3;
        if (0 === this.rafDrawn || EF <= 0) return void(this.since = FF);
        const VF = this.intervalMs(),
          UF = {
            seconds: Math.round(EF),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / EF * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(VF) ? Math.round(10 * VF) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [ZF, pF] of this.skips) UF[`skip_${ZF}`] = pF;
        (0, vF.logClientMeasurement)("mid_frames", UF, this.tags), this.since = FF, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new UU(null === (LF = this.lagSamples) || void 0 === LF ? void 0 : LF.raf), this.lagMid = new UU(null === (yF = this.lagSamples) || void 0 === yF ? void 0 : yF.mid)
      }
    }

    function pU(FF) {
      const LF = [...FF].sort(((FF, LF) => FF - LF)),
        yF = FF => {
          var yF;
          return 0 === LF.length ? null : null !== (yF = LF[Math.min(LF.length - 1, Math.ceil(FF * LF.length) - 1)]) && void 0 !== yF ? yF : null
        };
      return {
        n: LF.length,
        p50: yF(.5),
        p90: yF(.9),
        p99: yF(.99)
      }
    }
    const uU = new Set([VE.Rb.KeyDown, VE.Rb.MouseMove, VE.Rb.MouseDown, VE.Rb.Wheel, VE.Rb.TouchStart, VE.Rb.TouchMove]);

    function HU(FF) {
      return (FF.shiftKey ? VE.nc.Shift : 0) | (FF.ctrlKey ? VE.nc.Ctrl : 0) | (FF.altKey ? VE.nc.Alt : 0) | (FF.metaKey ? VE.nc.Meta : 0) | ("repeat" in FF && FF.repeat ? VE.nc.Repeat : 0) | (FF.isTrusted ? 0 : VE.nc.Untrusted | function(FF) {
        try {
          const {
            editable: LF,
            outsideView: yF
          } = mV(FF.target);
          return (LF ? VE.nc.UntrustedEditable : 0) | (yF ? VE.nc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(FF))
    }

    function NU(FF) {
      return "touchOnly" !== (0, gV.c)() && "function" === typeof FF.requestPointerLock && !(0, RV.h)(navigator.userAgent)
    }

    function rU(FF) {
      return 0 === FF.button ? FF.altKey ? BV.j["Alt+Left Click"] : BV.j.Mouse1 : 1 === FF.button ? BV.j.Mouse2 : BV.j.Mouse3
    }

    function AU(FF) {
      return 1 === FF ? 4 : 2 === FF ? 2 : 1 << FF
    }
    const CU = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      JU = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      GU = 32768,
      eU = 1,
      bU = 10;

    function vU(FF) {
      return Math.min(Math.max(Math.round(FF), 0), 65535)
    }

    function QU(FF, LF, yF) {
      const EF = [],
        VF = (FF, LF, yF, VF) => {
          const UF = FF => {
            (0, aV.w)(FF) || yF(FF)
          };
          FF.addEventListener(LF, UF, VF), EF.push((() => {
            FF.removeEventListener(LF, UF, VF)
          }))
        },
        UF = (FF, LF) => {
          EF.push((0, hV.e)(FF, (FF => {
            (0, aV.w)(FF) || LF(FF)
          })))
        },
        ZF = {
          capture: !0,
          passive: !0
        },
        pF = (FF, yF, EF, VF, UF) => (!(0, zV.e)() || !uU.has(FF)) && (LF(FF, yF, EF, VF, UF), !0),
        uF = () => document.pointerLockElement === FF,
        HF = (0, fV.h)(),
        NF = FF => {
          FF.ctrlKey && yF.ctrlCombosAreGames() && !(0, IE.c)(FF.target) && !(0, qV.e)(FF) && FF.preventDefault()
        },
        rF = (FF, EF, VF) => {
          yF.inspect(FF, EF, !1), LF(VE.Rb.KeyUp, EF, 0, 0, (0, MV.l)(VF, FF.timeStamp)), yF.keyReleased(EF)
        },
        AF = new Map,
        CF = (FF, LF, yF) => FF[yF] || ("AltRight" === LF || "ControlLeft" === LF) && FF.getModifierState("AltGraph"),
        JF = new Map,
        GF = () => {
          AF.clear(), JF.clear()
        },
        eF = FF => {
          if (FF.isTrusted && document.hasFocus())
            for (const [LF, yF] of JF) JF.delete(LF), CF(FF, LF, yF) || (AF.delete(LF), rF(FF, BV.j[LF], HU(FF)))
        };
      FF.tabIndex = -1;
      let bF = 0,
        vF = 0;
      const QF = () => {
          const LF = FF.getBoundingClientRect();
          bF = LF.left, vF = LF.top
        },
        MF = !yF.canLock(),
        wF = MF && (0, RV.h)(navigator.userAgent);
      let aF = "mouse";
      const RF = () => !uF() && ("mouse" === aF || !yF.touchUiShown()),
        qF = (FF, LF, yF) => {
          const EF = (vU(FF.clientX - bF) | vU(FF.clientY - vF) << 16) >>> 0;
          pF(VE.Rb.MouseMove, VE.oc.Point, LF, yF, EF)
        },
        gF = () => {
          yF.viewShown() && (0, My.ab)()
        };
      let fF = !1,
        tF = 0;
      const XF = () => {
        fF && (fF = !1, yF.viewShown() && (0, My.$)())
      };
      EF.push((() => {
        clearTimeout(tF)
      })), VF(window, "keydown", (FF => {
        "Escape" === FF.key ? (0, My.O)(!0) : FF.repeat || (0, IE.c)(FF.target) || (fF = !0, clearTimeout(tF), tF = window.setTimeout(XF, 0))
      }), ZF), VF(window, "keydown", (FF => {
        XF(), NF(FF), eF(FF);
        const LF = BV.j[FF.code];
        if ("number" !== typeof LF || !yF.viewShown()) return;
        const EF = (0, IE.c)(FF.target);
        EF || !yF.prevents(LF) && !CU.has(FF.code) || FF.preventDefault(), FF.repeat || yF.inspect(FF, LF, !0), pF(VE.Rb.KeyDown, LF, 0, 0, (0, MV.l)(HU(FF), FF.timeStamp)) && AF.set(FF.code, LF), EF || yF.keyPressed(LF)
      }), {
        capture: !1,
        passive: !1
      }), VF(window, "keyup", (FF => {
        "Escape" === FF.key && (0, My.O)(!1), NF(FF), AF.delete(FF.code), JF.delete(FF.code), eF(FF);
        const LF = BV.j[FF.code];
        "number" === typeof LF && rF(FF, LF, HU(FF))
      }), {
        capture: !0,
        passive: !1
      }), VF(document, "fullscreenchange", (() => {
        document.fullscreenElement || (0, My.m)()
      }), {
        passive: !0
      });
      const kF = FF => {
        "mouse" === aF && RF() ? qF(FF, FF.movementX, FF.movementY) : uF() ? (yU(FF.timeStamp, !0), pF(VE.Rb.MouseMove, VE.oc.Stamped, FF.movementX, FF.movementY, (0, MV.l)(0, FF.timeStamp))) : pF(VE.Rb.MouseMove, 0, FF.movementX, FF.movementY, 0)
      };
      let PF, nF = !1,
        IF = null,
        DF = 0,
        WF = null;
      const KF = FF => {
          const LF = WF;
          return !nF || !FF.isTrusted || (null === LF || void 0 === LF ? void 0 : LF.type) !== FF.type || ("mousemove" !== FF.type && LF.button !== FF.button || (WF = null, !1))
        },
        cF = FF => {
          const LF = PF;
          return PF = FF.buttons, LF
        },
        mF = (FF, LF) => {
          WF = {
            type: FF,
            button: LF.button
          }
        },
        hF = FF => nF && FF.isTrusted && "mouse" === FF.pointerType;
      UF("mousemove", (FF => {
        if (!KF(FF)) return;
        kF(FF);
        const LF = IF;
        IF = null, null !== LF && FF.isTrusted && (LF.plain && LF.x === FF.movementX && LF.y === FF.movementY ? LF.locked && uF() && (0 !== FF.movementX || 0 !== FF.movementY) && ++DF >= bU && (nF = !0) : DF = 0)
      }));
      let zF = 0,
        BF = 0;
      const oF = [];
      let sF = 0,
        SF = !1;
      const lF = (FF, EF) => {
          var VF;
          const UF = EF <= 2 ? null !== (VF = oF[EF]) && void 0 !== VF ? VF : rU(FF) : void 0;
          void 0 !== UF && yF.inspect(FF, UF, !1), LF(VE.Rb.MouseUp, EF, FF.clientX, FF.clientY, (0, MV.l)(HU(FF), FF.timeStamp)), void 0 !== UF && yF.keyReleased(UF)
        },
        OF = (FF, LF, yF) => {
          const EF = FF.isTrusted && "number" === typeof FF.buttons;
          if (yF && (sF = EF && 0 !== (FF.buttons & AU(LF)) ? sF | 1 << LF : sF & ~(1 << LF)), !EF) return; - 1 === LF && 0 !== FF.buttons && (SF = !0);
          const VF = (BF | zF) & sF;
          if (0 !== VF && (-1 !== LF || SF))
            for (let UF = 0; VF >> UF !== 0; UF++) {
              const yF = 1 << UF;
              UF !== LF && 0 !== (VF & yF) && 0 === (FF.buttons & AU(UF)) && (sF &= ~yF, zF &= ~yF, 0 !== (BF & yF) && (BF &= ~yF, lF(FF, UF)))
            }
        };
      let jF = !1,
        YF = !1;
      const xF = FF => {
          if ((0, zV.e)()) return;
          eF(FF), OF(FF, FF.button, !0);
          const EF = 1 << FF.button;
          if (!uF() && (0, My.Y)() && (0, My.i)() && (YF = !0, !jF)) return void(zF |= EF);
          zF &= ~EF;
          const VF = FF.button <= 2 ? rU(FF) : void 0;
          void 0 !== VF && (oF[FF.button] = VF, yF.inspect(FF, VF, !0)), RF() && qF(FF, 0, 0), LF(VE.Rb.MouseDown, FF.button, FF.clientX, FF.clientY, (0, MV.l)(HU(FF), FF.timeStamp)), BF |= EF, void 0 !== VF && yF.keyPressed(VF)
        },
        TF = FF => {
          eF(FF), OF(FF, FF.button, !1);
          const LF = 1 << FF.button,
            yF = 0 !== (zF & ~BF & LF);
          zF &= ~LF, BF &= ~LF, yF || lF(FF, FF.button)
        };
      VF(FF, "mousedown", (FF => {
        KF(FF) && xF(FF)
      }), ZF), VF(window, "mouseup", (FF => {
        KF(FF) && TF(FF)
      }), ZF), VF(FF, "contextmenu", (FF => {
        FF.preventDefault()
      }), {
        passive: !1
      });
      const iF = FF => {
        (uF() || (0, My.q)() && (0, kE.B)()) && (FF.ctrlKey || HF && !document.fullscreenElement) && FF.preventDefault()
      };
      VF(FF, "wheel", (FF => {
        iF(FF), eF(FF), OF(FF, -1, !1), pF(VE.Rb.Wheel, FF.deltaMode, FF.deltaX, FF.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const dF = {
          capture: !0,
          passive: !1
        },
        FL = FF => {
          FF ? window.addEventListener("wheel", iF, dF) : window.removeEventListener("wheel", iF, dF)
        };
      FL((0, My.q)()), EF.push((0, My.B)(FL)), EF.push((() => {
        FL(!1)
      }));
      const LL = new Map,
        yL = new Set,
        EL = FF => {
          const LF = "stylus" === FF.touchType;
          for (const yF of LL.values())
            if (!yF.touched && (LF || Math.abs(FF.clientX - yF.x) <= eU && Math.abs(FF.clientY - yF.y) <= eU)) return yF.touched = !0, !0;
          return !1
        },
        VL = FF => 32767 & FF,
        UL = new Set,
        ZL = FF => yF => {
          yU(yF.timeStamp, FF === VE.Rb.TouchMove);
          const EF = (0, MV.l)(HU(yF), yF.timeStamp);
          FF !== VE.Rb.TouchStart && FF !== VE.Rb.TouchMove || ((FF, yF) => {
            const EF = FF.touches;
            if (EF)
              for (const VF of UL) {
                let FF = !1;
                for (let LF = 0; LF < EF.length && !FF; LF++) FF = VL(EF[LF].identifier) === VF;
                FF || (UL.delete(VF), LF(VE.Rb.TouchCancel, VF, 0, 0, yF))
              }
          })(yF, EF);
          const VF = yF.changedTouches;
          for (let LF = 0; LF < VF.length; LF++) {
            const yF = VF[LF];
            if (FF === VE.Rb.TouchStart && EL(yF) && yL.add(yF.identifier), yL.has(yF.identifier)) {
              FF !== VE.Rb.TouchEnd && FF !== VE.Rb.TouchCancel || yL.delete(yF.identifier);
              continue
            }
            const UF = VL(yF.identifier),
              ZF = pF(FF, UF, yF.clientX - bF, yF.clientY - vF, EF);
            FF === VE.Rb.TouchStart ? ZF && UL.add(UF) : FF !== VE.Rb.TouchMove && UL.delete(UF)
          }
        },
        pL = ZL(VE.Rb.TouchStart);
      VF(FF, "touchstart", (FF => {
        FF.preventDefault(), (0, zV.e)() || (yF.touchStarting(), pL(FF))
      }), {
        passive: !1
      }), VF(FF, "touchmove", ZL(VE.Rb.TouchMove), ZF), VF(FF, "touchend", ZL(VE.Rb.TouchEnd), ZF), VF(FF, "touchcancel", ZL(VE.Rb.TouchCancel), ZF);
      const uL = FF => GU | 32767 & FF,
        HL = (FF, LF) => {
          pF(FF, uL(LF.pointerId), LF.clientX - bF, LF.clientY - vF, (0, MV.l)(HU(LF), LF.timeStamp))
        },
        NL = new SV(gF);
      VF(window, "pointerdown", (LF => {
        LF.isTrusted && (WF = null), aF = LF.pointerType, "mouse" === LF.pointerType && (cF(LF), LF.target === FF ? NL.end(!1) : NL.press(LF.target) || gF())
      }), ZF), EF.push((() => {
        NL.end(!1)
      })), VF(FF, "pointerdown", (FF => {
        "pen" === FF.pointerType && 0 === FF.button && (0, My.q)() && (0, kE.B)() ? (FF.preventDefault(), (0, zV.e)() || (LL.set(FF.pointerId, {
          x: FF.clientX,
          y: FF.clientY,
          touched: !1
        }), yF.touchStarting(), HL(VE.Rb.TouchStart, FF))) : hF(FF) && (mF("mousedown", FF), xF(FF))
      }), {
        passive: !1
      }), UF("pointermove", (LF => {
        if (LF.isTrusted && (WF = null), NL.onPointer(LF), aF = (FF => wF && "touch" === FF.pointerType && 0 === FF.buttons)(LF) ? "mouse" : LF.pointerType, LL.has(LF.pointerId) && HL(VE.Rb.TouchMove, LF), "mouse" !== aF && RF() && qF(LF, 0, 0), "mouse" !== LF.pointerType) return;
        const yF = cF(LF);
        if (LF.button >= 0 && void 0 !== yF && yF !== LF.buttons) {
          if (!hF(LF)) return;
          0 === (LF.buttons & AU(LF.button)) ? (mF("mouseup", LF), TF(LF)) : LF.target === FF && (mF("mousedown", LF), xF(LF))
        } else(FF => {
          FF.isTrusted && (nF ? (mF("mousemove", FF), kF(FF)) : MF || (IF = {
            x: FF.movementX,
            y: FF.movementY,
            locked: uF(),
            plain: -1 === FF.button
          }))
        })(LF)
      })), VF(window, "pointerup", (FF => {
        FF.isTrusted && (WF = null), NL.onPointer(FF), "mouse" === FF.pointerType && cF(FF), LL.delete(FF.pointerId) ? HL(VE.Rb.TouchEnd, FF) : hF(FF) && (mF("mouseup", FF), TF(FF))
      }), ZF), VF(window, "pointercancel", (FF => {
        NL.onPointer(FF), LL.delete(FF.pointerId) && HL(VE.Rb.TouchCancel, FF)
      }), ZF);
      let rL = 0,
        AL = !1;
      const CL = () => {
          rL = 0, AL && yF.coverHeld() || (QF(), yF.resized())
        },
        JL = () => {
          if (AL && yF.coverHeld()) return;
          const FF = yF.sizeCanvas();
          null !== FF && (AL = !0, LF(VE.Rb.Resize, 0, FF.cssWidth, FF.cssHeight, (0, MV.h)(FF.renderScale))), QF(), yF.resized(), 0 === rL && (rL = requestAnimationFrame(CL))
        };
      VF(window, "resize", JL, ZF), EF.push(yF.watchRenderScale(JL)), EF.push((() => {
        cancelAnimationFrame(rL)
      })), VF(window, "focus", (FF => {
        FF.isTrusted && (LF(VE.Rb.Focus, 0, 0, 0, 0), yF.viewShown() && (0, My.ab)())
      }), {
        passive: !0
      });
      const GL = () => {
          (0, My.O)(!1), NL.end(!1), zF = 0
        },
        eL = () => {
          UL.clear(), LL.clear(), yL.clear()
        };
      let bL = 0,
        vL = 0;
      VF(window, "blur", (EF => {
        GL(), (0, My.l)();
        for (const FF of AF.keys()) {
          const LF = JU.get(FF);
          void 0 !== LF && JF.set(FF, LF)
        }
        EF.isTrusted && ((FF => {
          for (const [yF, EF] of LL) LF(VE.Rb.TouchCancel, uL(yF), EF.x, EF.y, (0, MV.l)(0, FF));
          LL.clear()
        })(EF.timeStamp), LF(VE.Rb.Blur, VE.D.KeepTouches, 0, 0, 0)), HF && EF.isTrusted && (KV((() => (0, kE.B)() && yF.viewShown()), (() => {
          FF.focus({
            preventScroll: !0
          })
        })), clearTimeout(vL), vL = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const FF of AF.values()) rF(EF, FF, 0);
            GF()
          }
        }), PV)), clearTimeout(bL), bL = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, kE.B)() && yF.viewShown() && FF.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), EF.push((() => {
        clearTimeout(bL), clearTimeout(vL), clearTimeout(nV)
      })), HF && VF(window, "mousedown", (LF => {
        LF.isTrusted && !document.hasFocus() && (0, kE.B)() && yF.viewShown() && (window.focus(), FF.focus({
          preventScroll: !0
        }))
      }), ZF), VF(document, "visibilitychange", (() => {
        document.hidden ? (LF(VE.Rb.Blur, 0, 0, 0, 0), eL()) : document.hasFocus() && LF(VE.Rb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), EF.push((0, zV.l)((() => {
        GL(), LF(VE.Rb.Blur, VE.D.Release, 0, 0, 0), yF.keysReleased(), GF(), BF = 0, eL(), LF(VE.Rb.Joystick, 0, 0, 0, 0), document.hasFocus() && LF(VE.Rb.Focus, 0, 0, 0, 0)
      })));
      const QL = () => MF && !(0, My.q)() ? VE.Pc.Lockless : VE.Pc.Released,
        ML = FF => {
          uF() && (jF = !1, YF = !1), LF(VE.Rb.PointerLock, uF() ? VE.Pc.Locked : QL(), 0, 0, 0), (0, My.X)(uF(), null === FF || void 0 === FF ? void 0 : FF.timeStamp)
        };
      return VF(document, "pointerlockchange", ML, {
        passive: !0
      }), VF(document, "pointerlockerror", (() => {
        jF ||= YF, YF = !1, (0, My.z)()
      }), {
        passive: !0
      }), MF && EF.push((0, My.B)((() => {
        LF(VE.Rb.PointerLock, QL(), 0, 0, 0)
      }))), JL(), LF(document.hasFocus() ? VE.Rb.Focus : VE.Rb.Blur, 0, 0, 0, 0), ML(), () => {
        for (const FF of EF.splice(0)) FF()
      }
    }
    var MU = yF(6093),
      wU = yF(6882),
      aU = yF(39197),
      RU = yF(59);
    const qU = new Map(BV.c.map(((FF, LF) => [FF, LF]))),
      gU = ["jump", "primary-fire", "alt-fire"],
      fU = ["primary-fire", "alt-fire"];

    function tU(FF) {
      return `${RU.c}${FF}`
    }
    const XU = ["forward", "backward", "left", "right", "sprint", "jump"];

    function kU(FF) {
      const LF = [];
      for (const yF of FF) {
        const FF = "string" === typeof yF ? BV.j[yF] : void 0;
        "number" === typeof FF && LF.push(FF)
      }
      return LF
    }
    class PU {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [FF, LF] of Object.entries(BV.f)) this.keys.set(FF, LF);
        this.updateKeySets()
      }
      prevents(FF) {
        return this.preventKeys.has(FF)
      }
      moves(FF) {
        return this.movementKeys.has(FF)
      }
      checks(FF, LF) {
        return (LF ? this.checkedDown : this.checkedUp).has(FF)
      }
      sync(FF, LF) {
        for (const [yF, EF] of this.keys) {
          const VF = FF(tU(yF)),
            UF = Array.isArray(VF) ? kU(VF) : BV.f[yF];
          (UF.length !== EF.length || UF.some(((FF, LF) => FF !== EF[LF]))) && this.bind(yF, UF, LF)
        }
      }
      bind(FF, LF, yF) {
        const EF = qU.get(FF);
        if (void 0 !== EF) {
          yF(VE.Rb.Binding, 0, 0, 0, EF | VE.z.Clear << 8);
          for (const UF of [...LF, ...null !== (VF = BV.g[FF]) && void 0 !== VF ? VF : []]) {
            var VF;
            yF(VE.Rb.Binding, UF, 0, 0, EF | VE.z.Add << 8)
          }
          this.keys.set(FF, LF), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const EF of BV.m)
          for (const LF of null !== (FF = this.keys.get(BV.c[EF])) && void 0 !== FF ? FF : []) {
            var FF;
            this.preventKeys.add(LF)
          }
        this.movementKeys.clear();
        for (const EF of XU)
          for (const FF of null !== (LF = this.keys.get(EF)) && void 0 !== LF ? LF : []) {
            var LF;
            this.movementKeys.add(FF)
          }
        for (const [EF, VF] of [
            [this.checkedDown, gU],
            [this.checkedUp, fU]
          ]) {
          EF.clear();
          for (const FF of VF)
            for (const LF of null !== (yF = this.keys.get(FF)) && void 0 !== yF ? yF : []) {
              var yF;
              EF.add(LF)
            }
        }
      }
    }
    var nU = yF(7766),
      IU = yF(42425);
    const DU = "[bloxd-wasm-client]";
    let WU = null;

    function KU(FF, LF) {
      WU && LF.writePendingInput() && WU.push(function(FF, LF) {
        let yF = "";
        for (const EF of LF) yF += EF.toString(16).padStart(2, "0");
        return yF ? `${FF} ${yF}` : String(FF)
      }(FF, LF.rings.input.written()))
    }
    const cU = [];

    function mU(FF, LF, yF, EF) {
      FF === VE.lb.InputAction && EF === VE.Lb && cU.push(LF.getUint32(yF, !0))
    }
    var hU = yF(44276),
      zU = yF(41831);
    const BU = 6e4,
      oU = 3e5;
    var sU = yF(6567);
    var SU = yF(41948),
      lU = yF(44285),
      OU = yF(6);

    function jU(FF, LF) {
      const yF = OU.ib.encode(LF);
      ! function(FF, LF) {
        let yF = LF >= 0 ? 2 * LF : 2 * -LF - 1;
        for (; yF >= 128;) FF.push(yF % 128 | 128), yF = Math.floor(yF / 128);
        FF.push(yF)
      }(FF, yF.length);
      for (const EF of yF) FF.push(EF)
    }
    let YU, xU, TU;
    (() => {
      const FF = ["length", 0, 1, null, 2, "p", "a", 3, "c", "e", void 0, 36, 4, 5, 1023, "b", 226, 65536, 179, 10, 55296, 56320, 6, 12, 63, 128, 192, "Invalid byte index", 255, 224, 183, 31, "Invalid continuation byte", 240, 15, 109, 7, 18, 78, !1, "resolv", "then", 43, 168, "d", 8, 230, 235, 213, "postCo", "okies", 105, 33554432, 67108864, 53, 133, 123, "f", 182, 116, !0, 188, 24, "string", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "Serializ", "ation er", "ror for ", "data '", "': ", 16, 174, "eMFmTc", 512, 256, 106, "012345", 119, 39, 143, 127, 56319, 57343, 65535, 212, 32, 19, 64, "Block ", "image "];

      function LF() {}
      "aX71aq" in LF && function(...LF) {
        var yF;
        NF(LF[FF[0]] = FF[1], yF = function(...LF) {
          NF(LF[FF[0]] = FF[2], this.capacity = LF[FF[1]], this.length = FF[1], this.map = {}, this.head = FF[3], this.tail = FF[3])
        }, yF.prototype.get = function(...LF) {
          var yF;
          return NF(LF[FF[0]] = FF[2], yF = this.map[LF[FF[1]]]), yF ? (this.remove(yF), this.insert(yF.key, yF.val), yF.val) : -FF[2]
        }, yF.prototype.put = function(...LF) {
          NF(LF[FF[0]] = FF[4], this.map[LF[FF[1]]] ? (this.remove(this.map[LF[FF[1]]]), this.insert(LF[FF[1]], LF[FF[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(LF[FF[1]], LF[FF[2]])) : (this.insert(LF[FF[1]], LF[FF[2]]), this.length++))
        }, yF.prototype.remove = function(FF) {
          var LF, yF = FF.prev;
          (LF = FF.next) && (LF.prev = yF), yF && (yF.next = LF), this.head === FF && (this.head = LF), this.tail === FF && (this.tail = yF), delete this.map[FF.key]
        }, yF.prototype.insert = function(...LF) {
          NF(LF[FF[0]] = FF[4], LF[FF[4]] = new List(LF[FF[1]], LF[FF[2]]), this.tail ? (this.tail.next = LF[FF[4]], LF[FF[4]].prev = this.tail, this.tail = LF[FF[4]]) : (this.tail = LF[FF[4]], this.head = LF[FF[4]]), this.map[LF[FF[1]]] = LF[FF[4]])
        }, console.log(yF))
      }();
      const EF = (FF[1], OU[FF[5]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        VF = (FF[1], OU[FF[5]])("QkFCWUxPTg=="),
        UF = (FF[1], OU[FF[5]])("QW5kZXNpdGU="),
        ZF = (FF[1], OU[FF[5]])("U21vb3RoIEdyYW5pdGU="),
        pF = (FF[1], OU[FF[5]])("RGlvcml0ZQ=="),
        uF = async (EF, VF, UF, ZF) => {
          "F_mqSxv" in LF && function(...LF) {
            LF[FF[0]] = FF[1];
            const yF = require("big-integer");
            NF(LF[FF[8]] = class {
              static randomPrime(...LF) {
                LF[FF[0]] = FF[2];
                const EF = yF.one.shiftLeft(LF[FF[1]] - FF[2]),
                  VF = yF.one.shiftLeft(LF[FF[1]]).prev();
                for (; FF[60];) {
                  let LF = yF.randBetween(EF, VF);
                  if (LF.isProbablePrime(FF[75])) return LF
                }
              }
              static generate(...LF) {
                LF[FF[0]] = FF[2];
                const EF = yF(65537);
                let VF, UF;
                LF[FF[6]] = FF[10];
                do {
                  NF(VF = this.randomPrime(LF[FF[1]] / FF[4]), UF = this.randomPrime(LF[FF[1]] / FF[4]), LF[FF[6]] = yF.lcm(VF.prev(), UF.prev()))
                } while (yF.gcd(EF, LF[FF[6]]).notEquals(FF[2]) || VF.minus(UF).abs().shiftRight(LF[FF[1]] / FF[4] - 100).isZero());
                return {
                  e: EF,
                  n: VF.multiply(UF),
                  d: EF.modInv(LF[FF[6]])
                }
              }
              static encrypt(...LF) {
                return LF[FF[0]] = FF[7], yF(LF[FF[1]]).modPow(LF[FF[4]], LF[FF[2]])
              }
              static decrypt(...LF) {
                return LF[FF[0]] = FF[7], yF(LF[FF[1]]).modPow(LF[FF[2]], LF[FF[4]])
              }
              static encode(...LF) {
                LF[FF[0]] = FF[2];
                const EF = LF[FF[1]].split("").map((FF => FF.charCodeAt())).join("");
                return yF(EF)
              }
              static decode(...LF) {
                LF[FF[0]] = FF[2];
                const yF = LF[FF[1]].toString();
                LF[FF[6]] = "";
                for (let EF = FF[1]; EF < yF.length; EF += FF[4]) {
                  let VF = Number(yF.substr(EF, FF[4]));
                  VF <= 30 ? (LF[FF[6]] += String.fromCharCode(Number(yF.substr(EF, FF[7]))), EF++) : LF[FF[6]] += String.fromCharCode(VF)
                }
                return LF[FF[6]]
              }
            }, module.exports = LF[FF[8]])
          }();
          const [{
            clientSideServerUrls: pF
          }, {
            HttpPayloadType: uF,
            ["postJsonWithMetricsCookiesAndCustomRespons" + FF[9]]: HF
          }] = await Promise.all([Promise[FF[40] + FF[9]]()[FF[41]](((...EF) => (EF[FF[0]] = FF[1], "zTcnZT" in LF && function() {
            ! function(LF) {
              var yF, EF, VF, UF = String.fromCharCode;

              function ZF(...LF) {
                for (NF(LF[FF[0]] = FF[2], LF[FF[2]] = [], LF[-FF[11]] = FF[1], LF[FF[7]] = LF[FF[1]].length, LF[FF[12]] = FF[10], LF[FF[13]] = FF[10]); LF[-FF[11]] < LF[FF[7]];) NF(LF[FF[12]] = LF[FF[1]].charCodeAt(LF[-FF[11]]++), LF[FF[12]] >= FF[20] && LF[FF[12]] <= FF[82] && LF[-FF[11]] < LF[FF[7]] ? (LF[FF[13]] = LF[FF[1]].charCodeAt(LF[-FF[11]]++), (64512 & LF[FF[13]]) == FF[21] ? LF[FF[2]].push(((LF[FF[12]] & FF[14]) << FF[19]) + (LF[FF[13]] & FF[14]) + FF[17]) : (LF[FF[2]].push(LF[FF[12]]), LF[-FF[11]]--)) : LF[FF[2]].push(LF[FF[12]]));
                return LF[FF[2]]
              }

              function pF(...LF) {
                for (NF(LF[FF[0]] = FF[2], LF[FF[16]] = LF[FF[1]].length, LF[FF[15]] = -FF[2], LF[FF[8]] = FF[10], LF[FF[18]] = ""); ++LF[FF[15]] < LF[FF[16]];) LF[FF[8]] = LF[FF[1]][LF[FF[15]]], LF[FF[8]] > FF[84] && NF(LF[FF[8]] -= FF[17], LF[FF[18]] += UF(LF[FF[8]] >>> FF[19] & FF[14] | FF[20]), LF[FF[8]] = FF[21] | LF[FF[8]] & FF[14]), LF[FF[18]] += UF(LF[FF[8]]);
                return LF[FF[18]]
              }

              function uF(...LF) {
                if (LF[FF[0]] = FF[2], LF[FF[1]] >= FF[20] && LF[FF[1]] <= FF[83]) throw Error("Lone surrogate U+" + LF[FF[1]].toString(FF[71]).toUpperCase() + " is not a scalar valu" + FF[9])
              }

              function HF(...LF) {
                return LF[FF[0]] = FF[4], UF(LF[FF[1]] >> LF[FF[2]] & FF[24] | FF[25])
              }

              function rF(...LF) {
                return LF[FF[0]] = FF[2], (4294967168 & LF[FF[1]]) == FF[1] ? UF(LF[FF[1]]) : (LF[FF[2]] = "", (4294965248 & LF[FF[1]]) == FF[1] ? LF[FF[2]] = UF(LF[FF[1]] >> FF[22] & FF[31] | FF[26]) : (4294901760 & LF[FF[1]]) == FF[1] ? NF(uF(LF[FF[1]]), LF[FF[2]] = UF(LF[FF[1]] >> FF[23] & FF[34] | FF[29]), LF[FF[2]] += HF(LF[FF[1]], FF[22])) : (4292870144 & LF[FF[1]]) == FF[1] && NF(LF[FF[2]] = UF(LF[FF[1]] >> FF[37] & FF[36] | FF[33]), LF[FF[2]] += HF(LF[FF[1]], FF[23]), LF[FF[2]] += HF(LF[FF[1]], FF[22])), LF[FF[2]] += UF(LF[FF[1]] & FF[24] | FF[25]), LF[FF[2]])
              }

              function AF(...LF) {
                for (NF(LF[FF[0]] = FF[2], LF[FF[6]] = ZF(LF[FF[1]]), LF[FF[4]] = LF[FF[6]].length, LF[FF[8]] = -FF[2], LF[FF[12]] = FF[10], LF[FF[9]] = ""); ++LF[FF[8]] < LF[FF[4]];) NF(LF[FF[12]] = LF[FF[6]][LF[FF[8]]], LF[FF[9]] += rF(LF[FF[12]]));
                return LF[FF[9]]
              }

              function CF() {
                var LF;
                if (VF >= EF) throw Error(FF[27]);
                if (NF(LF = yF[VF] & FF[28], VF++), (LF & FF[26]) == FF[25]) return LF & FF[24];
                throw Error(FF[32])
              }

              function JF(...LF) {
                if (NF(LF[FF[0]] = FF[1], LF[FF[6]] = FF[10], LF[FF[30]] = FF[10], LF[FF[8]] = FF[10], LF[FF[35]] = FF[10], LF[FF[9]] = FF[10]), VF > EF) throw Error(FF[27]);
                if (VF == EF) return FF[39];
                if (NF(LF[FF[6]] = yF[VF] & FF[28], VF++), (LF[FF[6]] & FF[25]) == FF[1]) return LF[FF[6]];
                if ((LF[FF[6]] & FF[29]) == FF[26]) {
                  if (NF(LF[FF[30]] = CF(), LF[FF[9]] = (LF[FF[6]] & FF[31]) << FF[22] | LF[FF[30]]), LF[FF[9]] >= FF[25]) return LF[FF[9]];
                  throw Error(FF[32])
                }
                if ((LF[FF[6]] & FF[33]) == FF[29]) {
                  if (NF(LF[FF[30]] = CF(), LF[FF[8]] = CF(), LF[FF[9]] = (LF[FF[6]] & FF[34]) << FF[23] | LF[FF[30]] << FF[22] | LF[FF[8]]), LF[FF[9]] >= 2048) return uF(LF[FF[9]]), LF[FF[9]];
                  throw Error(FF[32])
                }
                if ((248 & LF[FF[6]]) == FF[33] && (NF(LF[FF[30]] = CF(), LF[FF[8]] = CF(), LF[FF[35]] = CF(), LF[FF[9]] = (LF[FF[6]] & FF[36]) << FF[37] | LF[FF[30]] << FF[23] | LF[FF[8]] << FF[22] | LF[FF[35]]), LF[FF[9]] >= FF[17] && LF[FF[9]] <= 1114111)) return LF[FF[9]];
                throw Error("Invalid UTF-8 detected")
              }

              function GF(...LF) {
                for (NF(LF[FF[0]] = FF[2], yF = ZF(LF[FF[1]]), EF = yF.length, VF = FF[1], LF[FF[2]] = [], LF[-FF[38]] = FF[10]);
                  (LF[-FF[38]] = JF()) !== FF[39];) LF[FF[2]].push(LF[-FF[38]]);
                return pF(LF[FF[2]])
              }
              NF(yF = void 0, EF = void 0, VF = void 0), NF(LF.version = "3.0.0", LF.encode = AF, LF.decode = GF)
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }(), yF(1484)))), Promise[FF[40] + FF[9]]()[FF[41]](((...EF) => (EF[FF[0]] = FF[1], "P8bGz0" in LF && function(...LF) {
            NF(LF[FF[0]] = FF[1], LF[-FF[48]] = function(...LF) {
              for (NF(LF[FF[0]] = FF[2], LF[-FF[47]] = FF[1], LF[FF[4]] = {}, LF[FF[7]] = FF[1], LF[FF[44]] = FF[1], LF[FF[46]] = FF[1], LF[-FF[43]] = LF[FF[1]].length), LF[FF[42]] = FF[1]; LF[FF[42]] < LF[-FF[43]]; LF[FF[42]]++) {
                for (NF(LF[FF[4]] = {}, LF[FF[7]] = FF[1], LF[FF[44]] = FF[2]), LF[FF[45]] = LF[FF[42]] + FF[2]; LF[FF[45]] < LF[-FF[43]]; LF[FF[45]]++) LF[FF[1]][LF[FF[42]]].x !== LF[FF[1]][LF[FF[45]]].x || LF[FF[1]][LF[FF[42]]].y !== LF[FF[1]][LF[FF[45]]].y ? (LF[FF[1]][LF[FF[42]]].y === LF[FF[1]][LF[FF[45]]].y ? LF[FF[46]] = Number.MAX_SAFE_INTEGER : LF[FF[46]] = (LF[FF[1]][LF[FF[42]]].x - LF[FF[1]][LF[FF[45]]].x) / (LF[FF[1]][LF[FF[42]]].y - LF[FF[1]][LF[FF[45]]].y), LF[FF[4]][LF[FF[46]]] || (LF[FF[4]][LF[FF[46]]] = FF[1]), NF(LF[FF[4]][LF[FF[46]]]++, LF[FF[7]] = Math.max(LF[FF[7]], LF[FF[4]][LF[FF[46]]]))) : LF[FF[44]]++;
                NF(LF[FF[7]] += LF[FF[44]], LF[-FF[47]] = Math.max(LF[-FF[47]], LF[FF[7]]))
              }
              return LF[-FF[47]]
            }, console.log(LF[-FF[48]]))
          }(), yF(1379))))]), rF = pF.getHttpUrlFromWebSocketUrl(EF.endpoint), AF = EF[FF[49] + FF[50]] === FF[3] ? FF[10] : await EF[FF[49] + FF[50]]();
          await HF("" + rF + VF, UF, {
            retries: ZF
          }, uF.blob, AF)
        };
      YU = async (yF, EF) => {
        "eb16qQP" in LF && function(...LF) {
          var yF;
          NF(LF[FF[0]] = FF[1], yF = function(...LF) {
            NF(LF[FF[0]] = FF[2], this.capacity = LF[FF[1]], this.length = FF[1], this.map = {}, this.head = FF[3], this.tail = FF[3])
          }, yF.prototype.get = function(...LF) {
            var yF;
            return NF(LF[FF[0]] = FF[2], yF = this.map[LF[FF[1]]]), yF ? (this.remove(yF), this.insert(yF.key, yF.val), yF.val) : -FF[2]
          }, yF.prototype.put = function(...LF) {
            NF(LF[FF[0]] = FF[4], this.map[LF[FF[1]]] ? (this.remove(this.map[LF[FF[1]]]), this.insert(LF[FF[1]], LF[FF[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(LF[FF[1]], LF[FF[2]])) : (this.insert(LF[FF[1]], LF[FF[2]]), this.length++))
          }, yF.prototype.remove = function(...LF) {
            NF(LF[FF[0]] = FF[2], LF[-FF[51]] = LF[FF[1]].prev, LF[FF[4]] = LF[FF[1]].next), LF[FF[4]] && (LF[FF[4]].prev = LF[-FF[51]]), LF[-FF[51]] && (LF[-FF[51]].next = LF[FF[4]]), this.head === LF[FF[1]] && (this.head = LF[FF[4]]), this.tail === LF[FF[1]] && (this.tail = LF[-FF[51]]), delete this.map[LF[FF[1]].key]
          }, yF.prototype.insert = function(...LF) {
            NF(LF[FF[0]] = FF[4], LF[-FF[24]] = new List(LF[FF[1]], LF[FF[2]]), this.tail ? (this.tail.next = LF[-FF[24]], LF[-FF[24]].prev = this.tail, this.tail = LF[-FF[24]]) : (this.tail = LF[-FF[24]], this.head = LF[-FF[24]]), this.map[LF[FF[1]]] = LF[-FF[24]])
          }, console.log(yF))
        }();
        const UF = function(FF, LF, yF, EF) {
          const VF = [];
          jU(VF, FF), jU(VF, LF), jU(VF, yF);
          for (const UF of EF) VF.push(UF);
          return VF
        }(yF.game, yF.lobby, yF.sessionId, EF);
        try {
          await uF(yF, "/persisted/keep-alive", {
            type: "Nr",
            data: UF
          }, FF[7])
        } catch (VF) {
          function pF(...LF) {
            function yF(...LF) {
              return LF[FF[0]] = FF[2], LF[FF[1]][FF[2]] * FF[53] + (LF[FF[1]][FF[1]] < FF[1] ? FF[52] | LF[FF[1]][FF[1]] : LF[FF[1]][FF[1]])
            }

            function EF(...LF) {
              switch (LF[FF[0]] = FF[2], ((LF[FF[1]] & FF[52]) !== FF[1]) * FF[2] + (LF[FF[1]] < FF[1]) * FF[4]) {
                case FF[1]:
                  return [LF[FF[1]] % FF[52], Math.trunc(LF[FF[1]] / FF[53])];
                case FF[2]:
                  return [LF[FF[1]] % FF[52] - FF[52], Math.trunc(LF[FF[1]] / FF[53]) + FF[2]];
                case FF[4]:
                  return [((LF[FF[1]] + FF[52]) % FF[52] + FF[52]) % FF[52], Math.round(LF[FF[1]] / FF[53])];
                case FF[7]:
                  return [LF[FF[1]] % FF[52], Math.trunc(LF[FF[1]] / FF[53])]
              }
            }
            LF[FF[0]] = FF[1], NF(LF[-FF[54]] = yF([FF[4], FF[12]]), LF[-FF[55]] = yF([FF[2], FF[4]]), LF[FF[8]] = LF[-FF[54]] + LF[-FF[55]], LF[-FF[56]] = LF[FF[8]] - LF[-FF[55]], LF[FF[12]] = LF[-FF[56]] * FF[4], LF[FF[57]] = LF[FF[12]] / FF[4], console.log(EF(LF[FF[8]])), console.log(EF(LF[-FF[56]])), console.log(EF(LF[FF[12]])), console.log(EF(LF[FF[57]])))
          }
          "JWYLqTR" in LF && pF(), console.warn(VF)
        }
      };
      const HF = (...yF) => (yF[FF[0]] = FF[4], "pJ0OHk" + FF[8] in LF && function(...LF) {
        NF(LF[FF[0]] = FF[1], LF[FF[6]] = function(...yF) {
          return NF(yF[FF[0]] = FF[2], yF[FF[2]] = []), (yF[FF[1]] === FF[2] || yF[FF[1]] >= FF[12]) && LF[-FF[58]](yF[FF[2]], [], yF[FF[1]], FF[1]), yF[FF[2]]
        }, LF[-FF[58]] = function(...yF) {
          for (yF[FF[0]] = FF[12], yF[-FF[37]] = yF[FF[7]]; yF[-FF[37]] < yF[FF[4]]; yF[-FF[37]]++) {
            if (yF[FF[2]].length !== yF[-FF[37]]) return;
            for (yF[FF[59]] = FF[1]; yF[FF[59]] < yF[FF[4]]; yF[FF[59]]++) LF[FF[8]](yF[FF[2]], [yF[-FF[37]], yF[FF[59]]]) && (NF(yF[FF[2]].push([yF[-FF[37]], yF[FF[59]]]), LF[-FF[58]](yF[FF[1]], yF[FF[2]], yF[FF[4]], yF[-FF[37]] + FF[2])), yF[FF[2]].length === yF[FF[4]] && yF[FF[1]].push(LF[FF[7]](yF[FF[2]])), yF[FF[2]].pop())
          }
        }, LF[FF[7]] = function(...LF) {
          for (NF(LF[FF[0]] = FF[2], LF[FF[2]] = [], LF[FF[4]] = LF[FF[1]].length), LF[FF[8]] = FF[1]; LF[FF[8]] < LF[FF[4]]; LF[FF[8]]++)
            for (LF[FF[2]][LF[FF[8]]] = "", LF[-FF[33]] = FF[1]; LF[-FF[33]] < LF[FF[4]]; LF[-FF[33]]++) LF[FF[2]][LF[FF[8]]] += LF[FF[1]][LF[FF[8]]][FF[2]] === LF[-FF[33]] ? "Q" : ".";
          return LF[FF[2]]
        }, LF[FF[8]] = function(...LF) {
          for (NF(LF[FF[0]] = FF[4], LF[FF[4]] = LF[FF[1]].length), LF[FF[15]] = FF[1]; LF[FF[15]] < LF[FF[4]]; LF[FF[15]]++) {
            if (LF[FF[1]][LF[FF[15]]][FF[1]] === LF[FF[2]][FF[1]] || LF[FF[1]][LF[FF[15]]][FF[2]] === LF[FF[2]][FF[2]]) return FF[39];
            if (Math.abs((LF[FF[1]][LF[FF[15]]][FF[1]] - LF[FF[2]][FF[1]]) / (LF[FF[1]][LF[FF[15]]][FF[2]] - LF[FF[2]][FF[2]])) === FF[2]) return FF[39]
          }
          return FF[60]
        }, console.log(LF[FF[6]]))
      }(), Object.getOwnPropertyDescriptor(yF[FF[1]], yF[FF[2]]));

      function NF() {
        NF = function() {}
      }
      xU = (...yF) => {
        if (yF[FF[0]] = FF[1], "tivpSP" in LF && function(...LF) {
            LF[FF[0]] = FF[1];
            const yF = require("path"),
              {
                version: EF
              } = require("../../package"),
              {
                version: VF
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: UF
              } = require("@redacted/components/package"),
              {
                sdkVersion: ZF
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), yF.resolve(__dirname, "../redacted.js")
          }(), (FF[1], OU.C)(), HF(navigator, EF) !== FF[10]) {
          function uF() {
            function LF(...yF) {
              if (yF[FF[0]] = FF[2], !yF[FF[1]]) return -FF[2];
              const EF = LF(yF[FF[1]].left),
                VF = LF(yF[FF[1]].right),
                UF = Math.abs(EF - VF);
              if (EF === 1 / 0 || VF === 1 / 0 || UF > FF[2]) return 1 / 0;
              return Math.max(EF, VF) + FF[2]
            }
            window.__GLOBAL__HELPERS__ = {
              buildCharacterMap: function(...LF) {
                LF[FF[0]] = FF[2];
                const yF = {};
                for (let EF of LF[FF[1]].replace(/[^w]/g, "").toLowerCase()) yF[EF] = yF[EF] + FF[2] || FF[2];
                return yF
              },
              isAnagrams: function(...LF) {
                LF[FF[0]] = FF[4];
                const yF = buildCharMap(LF[FF[1]]),
                  EF = buildCharMap(LF[FF[2]]);
                for (let VF in yF)
                  if (yF[VF] !== EF[VF]) return FF[39];
                return Object.keys(yF).length !== Object.keys(EF).length ? FF[39] : FF[60]
              },
              isBalanced: function(...yF) {
                return yF[FF[0]] = FF[2], LF(yF[FF[1]]) !== 1 / 0
              },
              getHeightBalanced: LF
            }
          }
          return "iVWjFm" in LF && uF(), UF
        }
        return HF(window, VF) === FF[10] ? ZF : pF
      }, TU = async EF => {
        "LrxK7b" in LF && function(...LF) {
          LF[FF[0]] = FF[1]
        }();
        try {
          function VF(...LF) {
            LF[FF[0]] = FF[1]
          }
          "NbydEvD" in LF && VF();
          const UF = xU(),
            {
              retryTransientHttpFailures: pF
            } = await Promise[FF[40] + FF[9]]()[FF[41]](((...EF) => (EF[FF[0]] = FF[1], "SUaB7z6" in LF && function(...LF) {
              LF[FF[0]] = FF[1]
            }(), yF(2419))));
          await pF(FF[89] + FF[90] + "post", ((...yF) => (yF[FF[0]] = FF[1], "D15wb4" in LF && function(...LF) {
            NF(LF[FF[0]] = FF[1], LF[FF[22]] = function(...LF) {
              function yF(...LF) {
                return LF[FF[0]] = FF[2], uF(ZF(AF(LF[FF[1]])))
              }

              function EF(...LF) {
                return LF[FF[0]] = FF[4], uF(pF(AF(LF[FF[1]]), AF(LF[FF[2]])))
              }

              function VF(...LF) {
                return LF[FF[0]] = FF[4], HF(pF(AF(LF[FF[1]]), AF(LF[FF[2]])))
              }

              function UF(...LF) {
                return LF[FF[0]] = FF[7], rF(pF(AF(LF[FF[1]]), AF(LF[FF[2]])), LF[FF[4]])
              }

              function ZF(...LF) {
                return LF[FF[0]] = FF[2], JF(RF(CF(LF[FF[1]]), LF[FF[1]].length * FF[45]))
              }

              function pF(...LF) {
                NF(LF[FF[0]] = FF[4], LF[FF[6]] = CF(LF[FF[1]])), LF[FF[6]].length > FF[71] && (LF[FF[6]] = RF(LF[FF[6]], LF[FF[1]].length * FF[45]));
                var yF = Array(FF[71]),
                  EF = Array(FF[71]);
                for (LF[FF[7]] = FF[1]; LF[FF[7]] < FF[71]; LF[FF[7]]++) NF(yF[LF[FF[7]]] = 909522486 ^ LF[FF[6]][LF[FF[7]]], EF[LF[FF[7]]] = 1549556828 ^ LF[FF[6]][LF[FF[7]]]);
                return LF[-FF[72]] = RF(yF.concat(CF(LF[FF[2]])), FF[74] + LF[FF[2]].length * FF[45]), JF(RF(EF.concat(LF[-FF[72]]), function(...LF) {
                  if (LF[FF[0]] = FF[7], LF[FF[1]] === FF[73]) return LF[FF[2]] + LF[FF[4]]
                }(FF[73], FF[74], FF[75])))
              }

              function uF(...yF) {
                yF[FF[0]] = FF[2];
                try {
                  LF[-FF[76]]
                } catch (EF) {
                  LF[-FF[76]] = FF[1]
                }
                for (NF(yF[FF[2]] = LF[-FF[76]] ? FF[77] + "6789ABCDEF" : FF[77] + "6789abcdef", yF[FF[15]] = "", yF[FF[78]] = FF[10]), yF[FF[12]] = FF[1]; yF[FF[12]] < yF[FF[1]].length; yF[FF[12]]++) NF(yF[FF[78]] = yF[FF[1]].charCodeAt(yF[FF[12]]), yF[FF[15]] += yF[FF[2]].charAt(yF[FF[78]] >>> FF[12] & FF[34]) + yF[FF[2]].charAt(yF[FF[78]] & FF[34]));
                return yF[FF[15]]
              }

              function HF(...yF) {
                yF[FF[0]] = FF[2];
                try {
                  LF[FF[44]]
                } catch (EF) {
                  LF[FF[44]] = ""
                }
                for (NF(yF[FF[80]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", yF[FF[4]] = "", yF[FF[8]] = yF[FF[1]].length), yF[FF[12]] = FF[1]; yF[FF[12]] < yF[FF[8]]; yF[FF[12]] += FF[7])
                  for (yF[-FF[81]] = yF[FF[1]].charCodeAt(yF[FF[12]]) << FF[71] | (yF[FF[12]] + FF[2] < yF[FF[8]] ? yF[FF[1]].charCodeAt(yF[FF[12]] + FF[2]) << FF[45] : FF[1]) | (yF[FF[12]] + FF[4] < yF[FF[8]] ? yF[FF[1]].charCodeAt(yF[FF[12]] + FF[4]) : FF[1]), yF[-FF[79]] = FF[1]; yF[-FF[79]] < FF[12]; yF[-FF[79]]++) yF[FF[12]] * FF[45] + yF[-FF[79]] * FF[22] > yF[FF[1]].length * FF[45] ? yF[FF[4]] += LF[FF[44]] : yF[FF[4]] += yF[FF[80]].charAt(yF[-FF[81]] >>> FF[22] * (FF[7] - yF[-FF[79]]) & FF[24]);
                return yF[FF[4]]
              }

              function rF(LF, yF) {
                var EF, VF, UF, ZF, pF, uF, HF, rF, AF = yF.length;
                for (EF = Array(), VF = Array(Math.ceil(LF.length / FF[4])), pF = FF[1]; pF < VF.length; pF++) VF[pF] = LF.charCodeAt(pF * FF[4]) << FF[45] | LF.charCodeAt(pF * FF[4] + FF[2]);
                for (; VF.length > FF[1];) {
                  for (NF(rF = Array(), HF = FF[1]), pF = FF[1]; pF < VF.length; pF++) NF(HF = (HF << FF[71]) + VF[pF], uF = Math.floor(HF / AF), HF -= uF * AF), (rF.length > FF[1] || uF > FF[1]) && (rF[rF.length] = uF);
                  NF(EF[EF.length] = HF, VF = rF)
                }
                for (UF = "", pF = EF.length - FF[2]; pF >= FF[1]; pF--) UF += yF.charAt(EF[pF]);
                for (ZF = Math.ceil(LF.length * FF[45] / (Math.log(yF.length) / Math.log(FF[4]))), pF = UF.length; pF < ZF; pF++) UF = yF[FF[1]] + UF;
                return UF
              }

              function AF(...LF) {
                var yF, EF;
                for (NF(LF[FF[0]] = FF[2], LF[FF[2]] = "", LF[FF[15]] = -FF[2]); ++LF[FF[15]] < LF[FF[1]].length;) NF(yF = LF[FF[1]].charCodeAt(LF[FF[15]]), EF = LF[FF[15]] + FF[2] < LF[FF[1]].length ? LF[FF[1]].charCodeAt(LF[FF[15]] + FF[2]) : FF[1]), FF[20] <= yF && yF <= FF[82] && FF[21] <= EF && EF <= FF[83] && NF(yF = FF[17] + ((yF & FF[14]) << FF[19]) + (EF & FF[14]), LF[FF[15]]++), yF <= FF[81] ? LF[FF[2]] += String.fromCharCode(yF) : yF <= 2047 ? LF[FF[2]] += String.fromCharCode(FF[26] | yF >>> FF[22] & FF[31], FF[25] | yF & FF[24]) : yF <= FF[84] ? LF[FF[2]] += String.fromCharCode(FF[29] | yF >>> FF[23] & FF[34], FF[25] | yF >>> FF[22] & FF[24], FF[25] | yF & FF[24]) : yF <= 2097151 && (LF[FF[2]] += String.fromCharCode(FF[33] | yF >>> FF[37] & FF[36], FF[25] | yF >>> FF[23] & FF[24], FF[25] | yF >>> FF[22] & FF[24], FF[25] | yF & FF[24]));
                return LF[FF[2]]
              }

              function CF(...LF) {
                for (NF(LF[FF[0]] = FF[2], LF[-FF[85]] = Array(LF[FF[1]].length >> FF[4])), LF[FF[4]] = FF[1]; LF[FF[4]] < LF[-FF[85]].length; LF[FF[4]]++) LF[-FF[85]][LF[FF[4]]] = FF[1];
                for (LF[FF[4]] = FF[1]; LF[FF[4]] < LF[FF[1]].length * FF[45]; LF[FF[4]] += FF[45]) LF[-FF[85]][LF[FF[4]] >> FF[13]] |= (LF[FF[1]].charCodeAt(LF[FF[4]] / FF[45]) & FF[28]) << FF[62] - LF[FF[4]] % FF[86];
                return LF[-FF[85]]
              }

              function JF(...LF) {
                for (NF(LF[FF[0]] = FF[2], LF[FF[6]] = ""), LF[FF[86]] = FF[1]; LF[FF[86]] < LF[FF[1]].length * FF[86]; LF[FF[86]] += FF[45]) LF[FF[6]] += String.fromCharCode(LF[FF[1]][LF[FF[86]] >> FF[13]] >>> FF[62] - LF[FF[86]] % FF[86] & FF[28]);
                return LF[FF[6]]
              }

              function GF(...LF) {
                return LF[FF[0]] = FF[4], LF[FF[1]] >>> LF[FF[2]] | LF[FF[1]] << FF[86] - LF[FF[2]]
              }

              function eF(...LF) {
                return LF[FF[0]] = FF[4], LF[FF[1]] >>> LF[FF[2]]
              }

              function bF(...LF) {
                return LF[FF[0]] = FF[7], LF[FF[1]] & LF[FF[2]] ^ ~LF[FF[1]] & LF[FF[4]]
              }

              function vF(...LF) {
                return LF[FF[0]] = FF[7], LF[FF[1]] & LF[FF[2]] ^ LF[FF[1]] & LF[FF[4]] ^ LF[FF[2]] & LF[FF[4]]
              }

              function QF(...LF) {
                return LF[FF[0]] = FF[2], GF(LF[FF[1]], FF[4]) ^ GF(LF[FF[1]], 13) ^ GF(LF[FF[1]], 22)
              }

              function MF(...LF) {
                return LF[FF[0]] = FF[2], GF(LF[FF[1]], FF[22]) ^ GF(LF[FF[1]], 11) ^ GF(LF[FF[1]], 25)
              }

              function wF(...LF) {
                return LF[FF[0]] = FF[2], GF(LF[FF[1]], FF[36]) ^ GF(LF[FF[1]], FF[37]) ^ eF(LF[FF[1]], FF[7])
              }

              function aF(...LF) {
                return LF[FF[0]] = FF[2], GF(LF[FF[1]], 17) ^ GF(LF[FF[1]], FF[87]) ^ eF(LF[FF[1]], FF[19])
              }

              function RF(...yF) {
                var EF, VF, UF, ZF, pF, uF, HF, rF, AF, CF, JF, GF;
                for (NF(yF[FF[0]] = FF[4], yF[FF[6]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), yF[-FF[19]] = new Array(FF[88])), NF(yF[FF[1]][yF[FF[2]] >> FF[13]] |= FF[25] << FF[62] - yF[FF[2]] % FF[86], yF[FF[1]][(yF[FF[2]] + FF[88] >> 9 << FF[12]) + FF[34]] = yF[FF[2]]), AF = FF[1]; AF < yF[FF[1]].length; AF += FF[71]) {
                  for (NF(EF = yF[FF[6]][FF[1]], VF = yF[FF[6]][FF[2]], UF = yF[FF[6]][FF[4]], ZF = yF[FF[6]][FF[7]], pF = yF[FF[6]][FF[12]], uF = yF[FF[6]][FF[13]], HF = yF[FF[6]][FF[22]], rF = yF[FF[6]][FF[36]]), CF = FF[1]; CF < FF[88]; CF++) NF(CF < FF[71] ? yF[-FF[19]][CF] = yF[FF[1]][CF + AF] : yF[-FF[19]][CF] = qF(qF(qF(aF(yF[-FF[19]][CF - FF[4]]), yF[-FF[19]][CF - FF[36]]), wF(yF[-FF[19]][CF - FF[34]])), yF[-FF[19]][CF - FF[71]]), JF = qF(qF(qF(qF(rF, MF(pF)), bF(pF, uF, HF)), LF[FF[4]][CF]), yF[-FF[19]][CF]), GF = qF(QF(EF), vF(EF, VF, UF)), rF = HF, HF = uF, uF = pF, pF = qF(ZF, JF), ZF = UF, UF = VF, VF = EF, EF = qF(JF, GF));
                  NF(yF[FF[6]][FF[1]] = qF(EF, yF[FF[6]][FF[1]]), yF[FF[6]][FF[2]] = qF(VF, yF[FF[6]][FF[2]]), yF[FF[6]][FF[4]] = qF(UF, yF[FF[6]][FF[4]]), yF[FF[6]][FF[7]] = qF(ZF, yF[FF[6]][FF[7]]), yF[FF[6]][FF[12]] = qF(pF, yF[FF[6]][FF[12]]), yF[FF[6]][FF[13]] = qF(uF, yF[FF[6]][FF[13]]), yF[FF[6]][FF[22]] = qF(HF, yF[FF[6]][FF[22]]), yF[FF[6]][FF[36]] = qF(rF, yF[FF[6]][FF[36]]))
                }
                return yF[FF[6]]
              }

              function qF(...LF) {
                return NF(LF[FF[0]] = FF[4], LF[FF[4]] = (LF[FF[1]] & FF[84]) + (LF[FF[2]] & FF[84]), LF[FF[15]] = (LF[FF[1]] >> FF[71]) + (LF[FF[2]] >> FF[71]) + (LF[FF[4]] >> FF[71])), LF[FF[15]] << FF[71] | LF[FF[4]] & FF[84]
              }
              return NF(LF[FF[0]] = FF[1], LF[-FF[76]] = FF[1], LF[FF[44]] = ""), LF[FF[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: yF,
                b64: VF,
                any: UF,
                hex_hmac: EF,
                b64_hmac: VF,
                any_hmac: UF
              }
            }(), console.log(LF[FF[22]]))
          }(), uF(EF, "/images/" + UF + ".png", {
            block: UF
          }, FF[1]))), 8e3)
        } catch (ZF) {
          console.error(FF[89] + FF[90] + "post failed:", ZF)
        }
      }
    })();
    var iU = yF(44213);
    const dU = 1e3 * iU.b.seatReservationSeconds - 3e3;
    class FZ {
      constructor(FF) {
        var LF, yF, EF, VF;
        let UF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (LF = UF.wallNow) && void 0 !== LF ? LF : Date.now, this.monoNow = null !== (yF = UF.monoNow) && void 0 !== yF ? yF : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (EF = UF.sleep) && void 0 !== EF ? EF : Ny.b, this.follow = new Hy.e(UF.signal);
        const ZF = null !== (VF = UF.fetch) && void 0 !== VF ? VF : fetch;
        this.seat = (0, zE.i)(FF.endpoint, FF.roomName, FF.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (FF, LF) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), ZF(FF, LF)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((FF => {
          this.follow.unfollow(), this.request = "answered", this.answer = FF, this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      answered() {
        return "rematched" === this.use ? null : this.answer
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(FF) {
        if ("rematched" === this.use) return;
        (0, Hy.y)(FF);
        const LF = "pending" !== this.request,
          yF = () => {
            this.abort((0, Hy.f)(FF))
          };
        let EF;
        null === FF || void 0 === FF || FF.addEventListener("abort", yF, {
          once: !0
        });
        try {
          EF = await this.seat
        } catch (VF) {
          if ((0, Hy.y)(FF), !LF) throw VF;
          return void(this.use = "lost")
        } finally {
          null === FF || void 0 === FF || FF.removeEventListener("abort", yF)
        }
        if ((0, Hy.y)(FF), !(this.ageMs() > dU)) return this.use = "taken", EF;
        this.use = "renewed"
      }
      async reserveInstead(FF, LF) {
        try {
          return await FF()
        } catch (yF) {
          const VF = this.holdLeftMs();
          if (!(yF instanceof rL.n) || yF.code !== EF.e.duplicateLobbyNameError.code || 0 === VF) throw yF;
          return await this.sleep(VF + 500, LF), FF()
        }
      }
      release() {
        const {
          request: FF,
          use: LF
        } = this, yF = this.holdsNoSeat();
        return this.abort(), "taken" === LF || yF ? null : {
          unused: "unused" === LF ? "abandoned" : LF,
          answered: "answered" === FF,
          bK: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var FF;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const LF = null !== (FF = this.answeredAt) && void 0 !== FF ? FF : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          yF = Math.max(this.wallNow() - LF.wall, this.monoNow() - LF.mono);
        return Math.max(0, 1e3 * iU.b.seatReservationSeconds - yF)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(FF) {
        (0, Hy.k)(this.follow.controller, FF)
      }
    }
    var LZ = yF(41559),
      yZ = yF(44290);
    const EZ = [0, 1e3, 4e3],
      VZ = EZ.length,
      UZ = new Uint8Array(0);
    class ZZ {
      constructor(FF) {
        if (this.options = FF, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === FF.module) return this.stopped = !0, void FF.fail("no wasm module for the meshing workers");
        FF.loadWorkers().then((FF => {
          if (this.stopped) return;
          const {
            count: LF
          } = FF;
          this.workers = FF;
          for (let yF = 0; yF < LF; yF++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            restartTimer: null,
            lastLoss: null,
            gone: !1,
            goneFor: null
          });
          for (let yF = 0; yF < LF; yF++) this.start(yF)
        }), (FF => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", FF))
        }))
      }
      take(FF, LF, yF) {
        const EF = this.slots[LF];
        if (FF === VE.qe.Retire) return void(EF && !EF.gone && (this.endWorker(LF), EF.started = !1, this.giveUp(LF, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const VF = null === EF || void 0 === EF ? void 0 : EF.worker;
        if (!VF || !EF.started) return;
        const UF = yF.byteLength;
        let ZF = null;
        FF === VE.qe.Mesh && EF.heapRetries > 0 && (EF.heapRetries--, ZF = this.pooled(UF, !0)), ZF ??= this.buffer(UF), new Uint8Array(ZF, 0, UF).set(yF), VF.postMessage({
          type: "job",
          kind: FF,
          bytes: ZF,
          len: UF
        }, [ZF])
      }
      takeFailedMeshJobs() {
        const FF = this.failedJobs;
        return this.failedJobs = 0, FF
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let FF = 0; FF < this.slots.length; FF++) {
          const LF = this.slots[FF];
          uZ(LF), LF.startsWithoutResult = 0, LF.trapsWithoutResult = 0, null !== LF.worker && (this.endWorker(FF), this.tellLost(FF))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let FF = 0; FF < this.slots.length; FF++) this.start(FF)
        }
      }
      stop() {
        this.stopped = !0;
        for (const LF of this.slots) {
          var FF;
          pZ(LF), uZ(LF), null === (FF = LF.worker) || void 0 === FF || FF.terminate(), LF.worker = null, LF.started = !1
        }
      }
      start(FF) {
        const LF = this.slots[FF];
        uZ(LF);
        const {
          module: yF
        } = this.options, {
          workers: EF
        } = this;
        if (this.stopped || this.resting || LF.gone || null === yF || null === EF) return;
        if (LF.startsWithoutResult >= VZ) return void this.giveUp(FF, `failed to start ${VZ} times in a row`, "no meshing worker would start");
        let VF;
        LF.startsWithoutResult++;
        try {
          VF = EF.create()
        } catch (UF) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${FF} did not start`, UF), void this.failStart(FF, `it did not start: ${(0,LZ.i)(UF)}`)
        }
        LF.worker = VF, VF.onmessage = yF => {
          let {
            data: EF
          } = yF;
          LF.worker === VF && this.onReply(FF, EF)
        }, VF.onmessageerror = () => {
          LF.worker === VF && this.lose(FF, "a reply could not be read")
        }, VF.onerror = yF => {
          yF.preventDefault(), LF.worker === VF && this.lose(FF, yF.message || "its script failed")
        };
        try {
          VF.postMessage({
            type: "start",
            module: yF,
            maxKeptLightStates: EF.maxKeptLightStates
          })
        } catch (UF) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${FF} could not be sent the module`, UF), VF.terminate(), LF.worker = null, void this.failStart(FF, `it could not be sent the module: ${(0,LZ.i)(UF)}`)
        }
        LF.watch = new yZ.i(yZ.c, (LF => {
          this.lose(FF, (0, yZ.m)(LF), (() => {
            this.options.onStartTimeout(LF)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(FF, LF) {
        const yF = this.slots[FF];
        switch (LF.type) {
          case "started":
            pZ(yF), yF.started = !0, this.options.write(0, VE.pe.WorkerStarted, 0, FF, 0, UZ);
            break;
          case "lost":
            this.lose(FF, LF.reason);
            break;
          case "memory":
            var EF, VF;
            null === (EF = (VF = this.options).onMemoryStats) || void 0 === EF || EF.call(VF, FF, LF.stats);
            break;
          case "result": {
            const EF = LF.status === VE.Tb.Trapped;
            if (0 !== LF.jobId) {
              if (EF) this.countFailedJob(LF.outOfMemory, "light_trap", LF.trap);
              else if (yF.startsWithoutResult = 0, yF.trapsWithoutResult = 0, LF.status === VE.Tb.Refused) {
                const yF = function(FF) {
                  if (FF.byteLength < 32) return "(no reason)";
                  const LF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength),
                    yF = Math.min(LF.getUint32(28, !0), FF.byteLength - 28 - 4);
                  return (new TextDecoder).decode(FF.subarray(32, 32 + yF)).slice(0, 200)
                }(new Uint8Array(LF.bytes, 0, LF.len));
                this.countFailedJob(uE.b.test(yF), "light_refused_input", yF), this.logRefusal(FF, yF)
              }
              LF.status === VE.Tb.HeapRefused && (yF.heapRetries = Math.min(yF.heapRetries + 1, 4), this.logHeapRefusal(FF))
            }
            if (this.options.write(LF.jobId, VE.pe.JobResult, LF.status, FF, LF.workerUs, new Uint8Array(LF.bytes, 0, LF.len)), this.recycle(LF.bytes), LF.spare && this.recycle(LF.spare), !EF) break;
            if (yF.startsWithoutResult = 0, 0 === LF.jobId) {
              this.lose(FF, `the tables trapped its wasm: ${LF.trap}`);
              break
            }
            yF.trapsWithoutResult++;
            const VF = yF.trapsWithoutResult > 6;
            yF.gone ||= VF, this.lose(FF, `a job trapped its wasm: ${LF.trap}`), VF && this.giveUp(FF, `trapped ${yF.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(FF, LF, yF) {
        if (FF) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(LF) || (this.faultsReported.add(LF), this.options.onLightFault(LF, yF));
        this.failedJobs++
      }
      logRefusal(FF, LF) {
        var yF;
        !this.refusals.has(LF) && this.refusals.size >= 16 && (LF = "(other reasons)");
        const EF = (null !== (yF = this.refusals.get(LF)) && void 0 !== yF ? yF : 0) + 1;
        this.refusals.set(LF, EF), (0, SE.o)(EF) && console.warn(`[bloxd-wasm-client] meshing worker ${FF} refused a chunk (${EF} so far for this reason): ${LF}`)
      }
      logHeapRefusal(FF) {
        this.heapRefusals++, (0, SE.o)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${FF} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(FF, LF, yF) {
        const EF = this.slots[FF];
        if (uZ(EF), EF.gone = !0, EF.goneFor = {
            why: LF,
            failure: yF
          }, console.warn(`[bloxd-wasm-client] meshing worker ${FF} ${LF}: giving up on it`), this.slots.every((FF => FF.gone))) {
          this.stop();
          const FF = new Set(this.slots.map((FF => {
              var LF;
              return null === (LF = FF.goneFor) || void 0 === LF ? void 0 : LF.failure
            }))),
            LF = this.slots.map(((FF, LF) => {
              var yF, EF;
              return `worker ${LF} ${null!==(yF=null===(EF=FF.goneFor)||void 0===EF?void 0:EF.why)&&void 0!==yF?yF:"went"}`
            })),
            VF = 1 === FF.size ? yF : `no meshing worker is left (${LF.join(", ")})`;
          this.options.fail(null === EF.lastLoss ? VF : `${VF} (last loss: ${EF.lastLoss})`)
        }
      }
      lose(FF, LF, yF) {
        console.warn(`[bloxd-wasm-client] meshing worker ${FF} was lost: ${LF}`), this.endWorker(FF), this.slots[FF].lastLoss = LF, this.stopped || (yF ? yF() : this.options.onWorkerLost(LF), this.tellLost(FF), this.restart(FF))
      }
      failStart(FF, LF) {
        this.slots[FF].lastLoss = LF, this.options.onWorkerLost(LF), this.restart(FF)
      }
      restart(FF) {
        const LF = this.slots[FF],
          yF = LF.startsWithoutResult,
          EF = yF < EZ.length ? EZ[yF] : 0;
        0 !== EF ? LF.restartTimer = setTimeout((() => {
          LF.restartTimer = null, this.start(FF)
        }), EF) : this.start(FF)
      }
      endWorker(FF) {
        var LF, yF, EF;
        const VF = this.slots[FF];
        pZ(VF), null === (LF = VF.worker) || void 0 === LF || LF.terminate(), VF.worker = null, VF.heapRetries = 0, null === (yF = (EF = this.options).onMemoryGone) || void 0 === yF || yF.call(EF, FF)
      }
      tellLost(FF) {
        const LF = this.slots[FF];
        LF.started && (LF.started = !1, this.options.write(0, VE.pe.WorkerLost, 0, FF, 0, UZ))
      }
      buffer(FF) {
        var LF;
        return null !== (LF = this.pooled(FF)) && void 0 !== LF ? LF : new ArrayBuffer(Math.max(16384, FF))
      }
      pooled(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          yF = -1;
        for (let VF = 0; VF < this.pool.length; VF++) {
          const EF = this.pool[VF].byteLength;
          EF >= FF && (yF < 0 || (LF ? EF > this.pool[yF].byteLength : EF < this.pool[yF].byteLength)) && (yF = VF)
        }
        if (yF < 0) return null;
        const EF = this.pool[yF];
        return this.pool[yF] = this.pool[this.pool.length - 1], this.pool.pop(), EF
      }
      recycle(FF) {
        this.pool.length < 4 * this.slots.length && FF.byteLength > 0 && FF.byteLength <= 1048576 && this.pool.push(FF)
      }
    }

    function pZ(FF) {
      var LF;
      null === (LF = FF.watch) || void 0 === LF || LF.cancel(), FF.watch = null
    }

    function uZ(FF) {
      null !== FF.restartTimer && (clearTimeout(FF.restartTimer), FF.restartTimer = null)
    }
    var HZ = yF(41823),
      NZ = yF(41851),
      rZ = yF(44296),
      AZ = yF(44304),
      CZ = (yF(41885), yF(41591)),
      JZ = yF(44311),
      GZ = yF(41990);

    function eZ(FF) {
      const LF = new Uint8Array(FF.length >> 2);
      for (let yF = 0; yF < LF.length; yF++) LF[yF] = FF[4 * yF + 3];
      return LF
    }
    async function bZ(FF) {
      const LF = await (0, JZ.l)(FF);
      try {
        const {
          width: FF,
          height: yF,
          pixels: EF
        } = (0, GZ.q)(LF);
        return {
          width: FF,
          height: yF,
          alpha: eZ(EF)
        }
      } finally {
        LF.close()
      }
    }
    class vZ {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bZ;
        this.session = FF, this.sources = LF, this.warn = yF, this.load = EF, this.nextPoll = 0, this.yJ = !1, this.warned = new Set
      }
      drain(FF) {
        if (FF < this.nextPoll) return;
        this.nextPoll = FF + 250;
        const LF = this.session.sunShadowWantedTextures();
        if (LF)
          for (let yF = 0; yF + 1 < LF.length; yF += 2) this.hand(LF[yF], LF[yF + 1]);
        for (const yF of this.session.takeSunShadowWarnings()) this.warn(yF)
      }
      dispose() {
        this.yJ = !0
      }
      async hand(FF, LF) {
        var yF, EF, VF, UF, ZF;
        let pF, uF = null;
        try {
          if (uF = await this.sources.blockImageUrl(FF), null === uF) throw new Error(`block image ${FF} has no URL`);
          pF = await this.load(uF)
        } catch (NF) {
          var HF;
          const LF = null !== (HF = uF) && void 0 !== HF ? HF : `block image ${FF}`;
          this.warned.has(LF) || (this.warned.add(LF), this.warn(`sun shadow plane texture ${LF} didn't load: its blocks cast no shadow`, NF))
        }
        this.yJ || this.session.setSunShadowTexture(FF, LF, null !== (yF = null === (EF = pF) || void 0 === EF ? void 0 : EF.width) && void 0 !== yF ? yF : 0, null !== (VF = null === (UF = pF) || void 0 === UF ? void 0 : UF.height) && void 0 !== VF ? VF : 0, null === (ZF = pF) || void 0 === ZF ? void 0 : ZF.alpha)
      }
    }
    var QZ = yF(41706),
      MZ = yF(41968),
      wZ = yF(44354),
      aZ = yF(44361),
      RZ = yF(41974),
      qZ = yF(41970),
      gZ = yF(44370),
      fZ = yF(41982),
      tZ = yF(39380),
      XZ = yF(39111),
      kZ = yF(2389);
    const PZ = 33177600,
      nZ = 3e4;
    let IZ = !1;

    function DZ(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: VF = 1,
        type: UF = "image/png",
        quality: ZF
      } = EF;
      return FF.kr() ? IZ ? Promise.reject(new Error("A screenshot is already being taken")) : (IZ = !0, new Promise(((EF, pF) => {
        let uF, HF = 2,
          NF = null;
        const rF = () => {
          var LF;
          IZ = !1, null === (LF = NF) || void 0 === LF || LF(), clearTimeout(uF);
          try {
            FF.restoreSize()
          } catch (yF) {
            console.error("A screenshot couldn't size the canvas back", yF)
          }
        };
        uF = setTimeout((() => {
          rF(), pF(new Error("No frame was drawn to capture"))
        }), nZ);
        try {
          const EF = function(FF, LF, yF) {
            const EF = Math.max(1, FF),
              VF = Math.max(1, LF),
              UF = Math.min(1, yF / Math.max(EF, VF), Math.sqrt(PZ / (EF * VF)));
            return {
              width: Math.max(1, Math.floor(EF * UF)),
              height: Math.max(1, Math.floor(VF * UF))
            }
          }(LF, yF, FF.maxTextureSize);
          FF.resize(EF.width, EF.height, VF * EF.width / Math.max(1, LF))
        } catch (AF) {
          return rF(), void pF(AF)
        }
        NF = FF.onFrameDrawn((() => {
          if (HF--, HF > 0) return;
          const {
            canvas: LF
          } = FF, yF = {
            width: LF.width,
            height: LF.height
          };
          try {
            "toBlob" in LF ? LF.toBlob((FF => {
              FF ? EF({
                blob: FF,
                ...yF
              }) : pF(new Error("The canvas gave no image"))
            }), UF, ZF) : LF.convertToBlob({
              type: UF,
              quality: ZF
            }).then((FF => {
              EF({
                blob: FF,
                ...yF
              })
            }), pF)
          } catch (AF) {
            pF(AF)
          } finally {
            rF()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const WZ = 8192,
      KZ = new Set;
    const cZ = new Set([...XZ.b, "sceneDownload"]);

    function mZ(FF) {
      return {
        tools: cZ,
        async downloadScene(LF, yF) {
          let {
            width: EF,
            height: VF,
            colouring: UF
          } = yF;
          "screenshot" === LF && null === UF ? await async function(FF, LF, yF) {
            try {
              const EF = await DZ(FF, LF, yF);
              (0, kZ.b)(EF.blob, `bloxd-screenshot-${EF.width}x${EF.height}-${Date.now()}.png`)
            } catch (EF) {
              console.error("Error taking screenshot:", EF)
            }
          }(FF, EF, VF): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (LF, yF, EF) => DZ(FF, LF, yF, EF),
        snapshotNextFrame: () => function(FF) {
          return FF.kr() ? new Promise(((LF, yF) => {
            let EF;
            const VF = FF.onFrameDrawn((() => {
              VF(), clearTimeout(EF), createImageBitmap(FF.canvas).then(LF, yF)
            }));
            EF = setTimeout((() => {
              VF(), yF(new Error("No frame was drawn to take"))
            }), nZ)
          })) : Promise.reject(new Error("No game is drawing"))
        }(FF)
      }
    }
    var hZ = yF(41740),
      zZ = yF(44175);
    const BZ = [1e3, 4e3],
      oZ = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function sZ(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ,
        yF = 0,
        EF = !1,
        VF = null,
        UF = () => {};
      const ZF = () => {
        const LF = new AbortController;
        VF = LF, FF.showScreen(LF.signal).then((FF => {
          LF.signal.aborted || (VF === LF && (VF = null), EF ||= !FF, UF())
        }))
      };
      let pF = 0;
      try {
        for (; pF < LF.length;) {
          null === VF && ZF();
          const uF = new AbortController;
          if (UF = () => {
              uF.abort()
            }, await FF.sleep(LF[pF], uF.signal), EF) return {
            picked: null,
            tries: yF,
            gaveUp: !1
          };
          uF.signal.aborted || pF++, yF++;
          const HF = await FF.repick();
          if (EF) return {
            picked: null,
            tries: yF,
            gaveUp: !1
          };
          if (null !== HF) return {
            picked: HF,
            tries: yF,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: yF,
          gaveUp: !0
        }
      } finally {
        (() => {
          var FF;
          null === (FF = VF) || void 0 === FF || FF.abort(), VF = null
        })()
      }
    }
    var SZ = yF(44378);
    const lZ = new Uint8Array(0);
    let OZ = null;

    function jZ(FF) {
      return {
        aux: VE.Dc.AdStart | (FF ? VE.Dc.PreventMovement : 0),
        payload: lZ
      }
    }
    var YZ = yF(44381),
      xZ = yF(6028),
      TZ = yF(930),
      iZ = yF(6007);
    class dZ {
      constructor(FF) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / FF
      }
      skips(FF, LF) {
        const yF = FF - this.lastSeenMs;
        if (this.lastSeenMs = FF, !LF) return this.dueMs = -1 / 0, !1;
        const EF = yF > 0 && yF <= 50 ? yF / 2 : 0;
        return FF < this.dueMs - EF || (this.dueMs = FF - this.dueMs > this.intervalMs ? FF + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const Fp = "__bloxdSceneCapture";
    var Lp = yF(44317),
      yp = yF(5826),
      Ep = yF(5856),
      Vp = yF(41797),
      Up = yF(5788);
    const Zp = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      pp = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var Hp = yF(44386);
    class Np {
      constructor(FF) {
        var LF, yF;
        this.host = FF, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((FF => {
          this.landRequest = FF
        })), this.follow = FF => {
          let LF = FF;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const FF = null === this.requested && null !== LF;
            var yF;
            FF && (null === (yF = LF) || void 0 === yF || yF(null));
            const EF = await this.landing;
            var VF;
            null === EF && FF || (null === (VF = LF) || void 0 === VF || VF(EF))
          })), () => {
            LF = null
          }
        }, this.startRead = (yF = FF.store, yF.keys().then((FF => ({
          own: FF.includes(TE.e),
          oneShot: FF.includes(TE.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((FF => {
          let {
            own: LF,
            oneShot: yF
          } = FF;
          this.oneShotStored = yF, (LF || yF) && this.request()
        })), this.channel = (null !== (LF = FF.openChannel) && void 0 !== LF ? LF : TE.B)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var FF;
        if (null !== this.requested) return this.requested;
        null === (FF = this.channel) || void 0 === FF || FF.close(), this.channel = null;
        const LF = this.oneShotStored;
        return this.requested = function(FF, LF, yF) {
          return new Promise((LF => {
            LF(FF())
          })).catch((FF => (null !== LF && (0, TE.v)(LF), yF(FF), null)))
        }((() => this.host.load(LF).then((FF => (FF.setGamePackConfirm(this.confirm), this.landed = FF, FF)))), LF ? this.host.store : null, this.host.br), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var FF;
          return null !== (FF = this.requested) && void 0 !== FF ? FF : null
        }))
      }
      setGamePackConfirm(FF) {
        var LF;
        this.confirm = FF, null === (LF = this.landed) || void 0 === LF || LF.setGamePackConfirm(FF)
      }
    }
    var rp = yF(41634),
      Ap = yF(41821),
      Cp = yF(994),
      Jp = yF(5964),
      Gp = yF(41556);
    const ep = 6e4;
    let bp = !1,
      vp = null,
      Qp = null,
      Mp = {};

    function wp(FF) {
      bp ? null === FF && null !== Qp && (Mp = ap(Qp), Qp = null) : vp = FF
    }

    function ap(FF) {
      const LF = FF.peakBytes();
      return {
        ...null !== LF && {
          footprintPeakMiB: Number((0, Gp.e)(LF))
        },
        footprintBudgetMiB: FF.snapshot().footprintBudgetMiB
      }
    }

    function Rp(FF, LF, yF) {
      const {
        stats: EF
      } = FF;
      return {
        slot: FF.slot,
        workers: LF,
        live: FF.live ? 1 : 0,
        launches: FF.launches,
        builds: FF.builds,
        buildMs: Math.round(FF.buildMs),
        wasmMemoriesBefore: FF.wasmMemoriesBefore,
        memoryMiB: Number((0, Gp.e)(EF.memoryBytes)),
        initialMiB: Number((0, Gp.e)(EF.initialBytes)),
        upFrontMiB: Number((0, Gp.e)(EF.grownBytes.upFront)),
        onDemandGrows: EF.grows.onDemand + EF.grows.onDemandInFrame,
        onDemandMiB: Number((0, Gp.e)(EF.grownBytes.onDemand + EF.grownBytes.onDemandInFrame)),
        reservesRefused: EF.reservesRefused,
        allocationsRefused: EF.allocationsRefused,
        ...yF
      }
    }

    function qp(FF) {
      const LF = (0, Jp.e)();
      if (bp || null === LF) return;
      bp = !0, Qp = vp, vp = null;
      const yF = FF();
      setTimeout((() => {
        const EF = null !== Qp ? ap(Qp) : Mp;
        Qp = null;
        const VF = null !== yF && void 0 !== yF ? yF : FF();
        if (null === VF) return;
        const UF = function(FF) {
          var LF, yF, EF, VF;
          const UF = (0, Cp.d)(FF);
          if (null !== UF) return String(parseInt(UF, 10));
          const ZF = Math.max(parseInt(null !== (LF = null === (yF = /\bVersion\/(\d+)/.exec(FF)) || void 0 === yF ? void 0 : yF[1]) && void 0 !== LF ? LF : "0", 10), parseInt(null !== (EF = null === (VF = /\bOS (\d+)_/.exec(FF)) || void 0 === VF ? void 0 : VF[1]) && void 0 !== EF ? EF : "0", 10));
          return ZF > 0 ? String(ZF) : "unknown"
        }(navigator.userAgent);
        for (const FF of VF.memoryReport()) {
          const yF = Rp(FF, VF.size, EF);
          console.info(`[bloxd-wasm-client] model worker memory (${LF}) ${JSON.stringify(yF)}`), (0, vF.logClientMeasurement)("model_worker_memory", yF, {
            client: "wasm",
            arm: LF,
            iosVersion: UF
          })
        }
      }), ep)
    }
    var gp = yF(6944),
      fp = yF(42093),
      tp = yF(7561),
      Xp = yF(12905);
    const kp = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function Pp(FF) {
      return Math.round(FF / 100) / 10
    }

    function np(FF) {
      return FF === UE.Nb.Waiting ? 3e4 : 5e3
    }
    class Ip {
      constructor(FF, LF) {
        this.line = FF, this.maxLines = LF, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(FF) {
        this.lines < this.maxLines && (this.lines++, this.line(FF))
      }
      jobSent(FF, LF, yF) {
        if (this.lastJobs.delete(FF), this.lastJobs.set(FF, {
            jobId: LF,
            sentAt: yF,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const EF of this.lastJobs.keys())
            if (!this.staleChunks.has(EF)) {
              this.lastJobs.delete(EF);
              break
            }
      }
      emptied(FF, LF) {
        const yF = this.staleChunks.get(FF);
        void 0 !== yF && (yF.emptiedAt = LF)
      }
      jobBack(FF, LF, yF) {
        const EF = this.lastJobs.get(FF);
        (null === EF || void 0 === EF ? void 0 : EF.jobId) === LF && (EF.receivedAt = yF)
      }
      jobEnded(FF, LF, yF, EF) {
        const VF = this.lastJobs.get(FF);
        (null === VF || void 0 === VF ? void 0 : VF.jobId) === LF && (VF.end = yF, VF.endedAt = EF)
      }
      stale(FF, LF, yF, EF, VF) {
        this.staleSeen++;
        const UF = this.staleChunks.get(FF);
        if (void 0 !== UF && UF.version === LF) return UF.shown = yF, UF.flags = EF, UF.audit = this.audits, void(UF.leftAt = 0);
        void 0 === UF && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(FF, {
          version: LF,
          shown: yF,
          flags: EF,
          since: VF,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(FF, LF, yF, EF) {
        this.lastAudit = {
          checked: FF,
          stale: LF,
          due: yF
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const VF = this.staleSeen === LF && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let UF = 0;
        for (const [ZF, pF] of this.staleChunks) pF.audit === this.audits ? pF.reported || EF - pF.since < np(pF.flags) || UF >= 5 || (UF++, pF.reported = !0, this.staleLine(this.foundLine(ZF, pF, EF))) : VF && this.left(ZF, pF, EF);
        this.audits++
      }
      left(FF, LF, yF) {
        if (!LF.reported) return void this.staleChunks.delete(FF);
        const EF = this.lastJobs.get(FF);
        return "shown" === (null === EF || void 0 === EF ? void 0 : EF.end) && EF.endedAt >= LF.since ? (this.staleChunks.delete(FF), void this.staleLine(`stale mesh (${FF}) fixed after ${Pp(yF-LF.since)} s: job ${EF.jobId} shown`)) : LF.emptiedAt > 0 ? (this.staleChunks.delete(FF), void this.staleLine(`stale mesh (${FF}) fixed after ${Pp(yF-LF.since)} s: its old mesh went (all air)`)) : (0 === LF.leftAt && (LF.leftAt = yF), void(yF - LF.leftAt >= 1e4 && (this.staleChunks.delete(FF), this.staleLine(`stale mesh (${FF}) no longer audited for ${Pp(yF-LF.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${Pp(yF-LF.since)} s ago`))))
      }
      makeRoom() {
        let FF = null,
          LF = 1 / 0;
        for (const [yF, EF] of this.staleChunks) {
          if (EF.audit === this.audits) continue;
          const VF = EF.audit + (EF.reported ? 30 : 0);
          VF < LF && (FF = yF, LF = VF)
        }
        return null !== FF && (this.staleChunks.delete(FF), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(FF) {
        const LF = this.lastAudit;
        if (null === LF) return "";
        let yF = 0;
        for (const VF of this.staleChunks.values()) !VF.reported && FF - VF.since >= np(VF.flags) && yF++;
        const EF = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${LF.stale} stale, ${LF.due} due of ${LF.checked} chunks${yF>0?`, ${yF} stale unlisted`:""}${EF}`
      }
      foundLine(FF, LF, yF) {
        const EF = Object.keys(kp).filter((FF => 0 !== (LF.flags & UE.Nb[FF]))).map((FF => `, ${kp[FF]}`)),
          VF = LF.shown < 0 ? "no mesh on screen" : `mesh on screen v${LF.shown}`,
          UF = this.lastJobs.get(FF),
          ZF = FF => `${Pp(yF-FF)} s ago`,
          pF = void 0 === UF ? "no job seen" : `last job ${UF.jobId} sent ${ZF(UF.sentAt)}` + (UF.receivedAt > 0 ? `, back ${ZF(UF.receivedAt)}` : ", not back") + (null !== UF.end ? `, ${UF.end} ${ZF(UF.endedAt)}` : "");
        return `stale mesh (${FF}) for ${Pp(yF-LF.since)} s: voxels v${LF.version}, ${VF}${EF.join("")} | ${pF}`
      }
    }
    const Dp = 20,
      Wp = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let Kp = 0;

    function cp(FF) {
      return [...FF].sort(((FF, LF) => FF - LF))
    }
    const mp = [];
    class hp {
      constructor() {
        this.remote = (0, lV.s)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Ip((FF => {
          this.line(FF)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(FF, LF) {
        var yF;
        const EF = null !== (yF = this.pending.get(FF)) && void 0 !== yF ? yF : [];
        EF.push({
          editAt: LF,
          meshJobId: 0
        }), this.pending.set(FF, EF)
      }
      frame(FF) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, FF - this.lastFrameAt)), this.lastFrameAt = FF, this.frames++, FF - this.windowStart >= this.summaryMs && this.summarise(FF)
      }
      sent(FF, LF, yF, EF, VF, UF, ZF) {
        this.jobs.set(LF, {
          key: FF,
          sentAt: ZF,
          receivedAt: 0,
          ahead: yF,
          inFlight: EF,
          capacity: VF,
          jobMs: 0
        }), this.staleMeshes.jobSent(FF, LF, ZF), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, yF), this.maxCapacity = Math.max(this.maxCapacity, VF);
        for (const uF of null !== (pF = this.pending.get(FF)) && void 0 !== pF ? pF : []) {
          var pF;
          UF.includes(uF.meshJobId) || (uF.meshJobId = LF)
        }
      }
      received(FF, LF, yF) {
        const EF = this.jobs.get(FF);
        void 0 !== EF && (this.roundTrips.push(yF - EF.sentAt), EF.receivedAt = yF, EF.jobMs = LF, this.staleMeshes.jobBack(EF.key, FF, yF))
      }
      failed(FF, LF) {
        const yF = this.jobs.get(FF);
        void 0 !== yF && this.staleMeshes.jobEnded(yF.key, FF, "failed", LF), this.jobs.delete(FF)
      }
      reassign(FF, LF, yF, EF) {
        this.staleMeshes.jobEnded(FF, LF, "replaced", EF), this.jobs.delete(LF);
        for (const UF of null !== (VF = this.pending.get(FF)) && void 0 !== VF ? VF : []) {
          var VF;
          UF.meshJobId === LF && (UF.meshJobId = yF)
        }
      }
      applied(FF, LF, yF) {
        this.staleMeshes.jobEnded(FF, LF, "shown", yF);
        const EF = this.jobs.get(LF);
        this.jobs.delete(LF), void 0 !== EF && this.show(FF, EF, yF, (FF => FF.meshJobId === LF))
      }
      emptied(FF, LF, yF) {
        if (this.staleMeshes.emptied(FF, yF), !LF) return;
        const EF = {
          key: FF,
          sentAt: yF,
          receivedAt: yF,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(FF, EF, yF, (() => !0))
      }
      stale(FF, LF, yF, EF, VF) {
        this.staleMeshes.stale(FF, LF, yF, EF, VF)
      }
      audited(FF, LF, yF, EF) {
        this.staleMeshes.audited(FF, LF, yF, EF)
      }
      recordsLost(FF) {
        this.staleMeshes.recordsLost(), this.line(`${FF} core records lost to a full log`)
      }
      line(FF) {
        if (this.remote) {
          if (200 === Kp && (Kp++, (0, lV.i)("remesh", "line cap (200) reached: no more remesh lines this page")), Kp > 200) return;
          Kp++
        }(0, lV.i)("remesh", FF)
      }
      show(FF, LF, yF, EF) {
        const VF = this.pending.get(FF);
        if (!VF) return;
        const UF = VF.filter((VF => !EF(VF) || (this.record(FF, VF.editAt, LF, yF), !1)));
        UF.length > 0 ? this.pending.set(FF, UF) : this.pending.delete(FF)
      }
      br(FF) {
        this.reported += FF, this === zp && this.reported >= Dp && null !== Bp && (Bp(), Bp = null)
      }
      record(FF, LF, yF, EF) {
        const VF = {
          totalMs: EF - LF,
          slotMs: yF.sentAt - LF,
          workerMs: yF.receivedAt - yF.sentAt,
          applyMs: EF - yF.receivedAt,
          ahead: yF.ahead,
          inFlight: yF.inFlight,
          capacity: yF.capacity,
          jobMs: yF.jobMs
        };
        if (this.edits[this.nextEdit] = VF, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(VF.totalMs), this.br(1), VF.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const UF = FF => Math.round(FF);
        this.line(`slow edit (${FF}) shown in ${UF(VF.totalMs)} ms: slot ${UF(VF.slotMs)}, worker ${UF(VF.workerMs)} (${VF.ahead} ahead, ${VF.inFlight}/${VF.capacity} in flight; job ${UF(VF.jobMs)}), apply ${UF(VF.applyMs)}`)
      }
      summarise(FF) {
        const LF = (FF - this.windowStart) / 1e3;
        for (const [yF, EF] of this.pending) {
          const LF = EF.filter((LF => FF - LF.editAt <= 1e4));
          this.gaveUp += EF.length - LF.length, this.br(EF.length - LF.length), LF.length > 0 ? this.pending.set(yF, LF) : this.pending.delete(yF)
        }
        for (const [yF, EF] of this.jobs) FF - EF.sentAt > (EF.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(yF);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const yF = cp(this.roundTrips),
            EF = cp(this.windowEdits),
            VF = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/LF)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Xp.f)(yF,.5))} max ${Math.round((0,Xp.f)(yF,1))} ms | ${EF.length} edits shown, p50 ${Math.round((0,Xp.f)(EF,.5))} max ${Math.round((0,Xp.f)(EF,1))} ms${VF>0?`, ${VF} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(FF)}`)
        }
        this.windowStart = FF, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const FF = Wp.map((FF => {
          const LF = cp(this.edits.map((LF => LF[FF])));
          return `${FF}: p50 ${Math.round((0,Xp.f)(LF,.5))} p90 ${Math.round((0,Xp.f)(LF,.9))} max ${Math.round((0,Xp.f)(LF,1))}`
        }));
        return [`${this.edits.length} edits`, ...FF].join("\n")
      }
      dump() {
        const FF = this.edits.map((FF => Wp.map((LF => Math.round(10 * FF[LF]) / 10)).join(",")));
        return [this.stats(), Wp.join(","), ...FF].join("\n")
      }
    }
    let zp = null,
      Bp = null,
      op = !1;

    function sp() {
      return new Promise((FF => {
        null !== zp && zp.reported >= Dp ? FF() : Bp = FF
      }))
    }
    const Sp = UE.gb + 1,
      lp = 4096 * Sp;
    class Op {
      constructor(FF, LF) {
        this.log = FF, this.take = LF, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(FF, LF) {
        const yF = this.take();
        for (let VF = UE.eb; VF + UE.gb <= yF.length; VF += UE.gb) this.hold(yF, VF, FF);
        if (yF.length >= UE.eb && yF[0] > 0) {
          const LF = new Array(UE.gb).fill(0);
          LF[0] = -1, LF[4] = yF[0], this.hold(LF, 0, FF)
        }
        const EF = this.held;
        if (LF || !(EF.length < lp)) {
          for (let LF = 0; LF < EF.length; LF += Sp) this.feed(LF, FF);
          EF.length = 0, LF && this.log.frame(FF)
        }
      }
      hold(FF, LF, yF) {
        for (let EF = LF; EF < LF + UE.gb; EF++) this.held.push(FF[EF]);
        this.held.push(yF)
      }
      feed(FF, LF) {
        var yF;
        const EF = this.held,
          VF = (UF = EF[FF + 1], ZF = EF[FF + 2], pF = EF[FF + 3], `${UF},${ZF},${pF}`);
        var UF, ZF, pF;
        const uF = EF[FF + 4],
          HF = EF[FF + UE.gb],
          [NF, rF, AF] = [EF[FF + 5], EF[FF + 5 + 1], EF[FF + 5 + 2]];
        switch (EF[FF]) {
          case UE.Lb.Edit:
            this.log.edit(VF, HF);
            break;
          case UE.Lb.Sent:
            this.latest.set(VF, uF), this.log.sent(VF, uF, NF, rF, AF, null !== (yF = this.unshown.get(VF)) && void 0 !== yF ? yF : mp, HF);
            break;
          case UE.Lb.Done: {
            this.log.received(uF, NF / 1e3, HF);
            const FF = this.unshown.get(VF);
            void 0 === FF ? this.unshown.set(VF, [uF]) : FF.push(uF);
            break
          }
          case UE.Lb.Failed: {
            const FF = this.latest.get(VF);
            void 0 !== FF && FF !== uF ? this.log.reassign(VF, uF, FF, HF) : this.log.failed(uF, HF), this.ended(VF, uF);
            break
          }
          case UE.Lb.Shown:
            this.log.applied(VF, uF, LF), this.ended(VF, uF);
            break;
          case UE.Lb.Replaced:
            this.log.reassign(VF, uF, NF, HF), this.ended(VF, uF);
            break;
          case UE.Lb.Emptied: {
            const FF = 1 === NF;
            this.log.emptied(VF, FF, LF);
            break
          }
          case -1:
            this.log.recordsLost(uF);
            break;
          case UE.Lb.Stale:
            this.log.stale(VF, NF, rF, AF, HF);
            break;
          case UE.Lb.Audit:
            this.log.audited(NF, rF, AF, HF);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${EF[FF]}`)
        }
      }
      ended(FF, LF) {
        this.latest.get(FF) === LF && this.latest.delete(FF);
        const yF = this.unshown.get(FF);
        if (void 0 === yF) return;
        const EF = yF.indexOf(LF);
        EF >= 0 && yF.splice(EF, 1), 0 === yF.length && this.unshown.delete(FF)
      }
    }
    let jp = null;

    function Yp(FF) {
      jp = new Op(function() {
        const FF = new hp;
        return zp = FF, (0, lV.s)() || ((0, lV.g)("remesh", (() => FF.dump())), (0, lV.b)("remeshStats", (() => {
          console.log(FF.stats())
        })), op || (op = !0, (0, tp.c)((LF => {
          FF.line(LF)
        }), sp))), FF
      }(), FF)
    }
    var xp = yF(6248);
    const Tp = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      ip = new Set(["creativeFlat", "skyGrid"]);
    var dp = yF(5889);
    const Fu = "its script failed",
      Lu = "the block and item tables did not load",
      yu = new Uint8Array(0);
    class Eu {
      constructor(FF) {
        this.options = FF, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== FF.module ? FF.write(0, VE.pe.WorldgenStarted, 0, 0, yu) : this.giveUp()
      }
      take(FF, LF) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (FF === VE.qe.WorldgenSeed) {
            const FF = 0 === LF.byteLength ? null : this.options.decodeSettings(LF);
            null === FF ? this.release() : function(FF, LF) {
              if ((null === FF || void 0 === FF ? void 0 : FF.byteLength) !== LF.byteLength) return !1;
              for (let yF = 0; yF < FF.byteLength; yF++)
                if (FF[yF] !== LF[yF]) return !1;
              return !0
            }(this.seed, LF) || (this.seed = LF.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: FF
            }, []), null !== FF ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (FF === VE.qe.Generate) {
          var yF;
          const FF = new DataView(LF.buffer, LF.byteOffset, VE.ke),
            EF = null !== (yF = this.pool.pop()) && void 0 !== yF ? yF : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: FF.getUint32(0, !0),
            x: FF.getInt32(4, !0),
            y: FF.getInt32(8, !0),
            z: FF.getInt32(12, !0),
            bytes: EF
          }, [EF])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, VE.pe.WorldgenStarted, 0, 0, yu)))
      }
      stop() {
        var FF;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (FF = this.worker) || void 0 === FF || FF.terminate(), this.worker = null
      }
      post(FF, LF) {
        var yF;
        null !== this.held ? this.held.push({
          message: FF,
          transfer: LF
        }) : null === (yF = this.worker) || void 0 === yF || yF.postMessage(FF, LF)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var FF, LF, yF;
        this.endWatch(), null === (FF = this.worker) || void 0 === FF || FF.terminate(), this.worker = null, null === (LF = (yF = this.options).onMemoryGone) || void 0 === LF || LF.call(yF)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((FF => {
          this.createWorker = FF, this.wanted && this.start()
        }), (FF => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(FF))
        })))
      }
      start() {
        const {
          module: FF
        } = this.options, LF = this.createWorker;
        if (this.gone || null === FF || null === LF) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let yF;
        this.startsWithoutResult++;
        try {
          yF = LF()
        } catch (VF) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", VF), this.lastLoss = `it did not start (${String(VF)})`, void this.start()
        }
        this.worker = yF, yF.onmessage = FF => {
          let {
            data: LF
          } = FF;
          this.worker === yF && this.onReply(yF, LF)
        }, yF.onerror = FF => {
          FF.preventDefault(), this.worker === yF && this.lose(FF.message || Fu)
        };
        try {
          yF.postMessage({
            type: "start",
            module: FF,
            qr: EF.g.qr
          })
        } catch (VF) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", VF), this.lastLoss = `it could not be sent the module (${String(VF)})`, yF.terminate(), this.worker = null, void this.start()
        }
        this.watch = new yZ.i(yZ.e, (FF => {
          this.lose((0, yZ.m)(FF), (() => {
            this.options.onStartTimeout(FF)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(FF, LF) {
        switch (LF.type) {
          case "started": {
            this.endWatch();
            const LF = this.held;
            if (null === LF) {
              this.coreWaits = !1, this.options.write(0, VE.pe.WorldgenStarted, 0, 0, yu);
              break
            }
            this.held = null;
            for (const {
                message: yF,
                transfer: EF
              }
              of LF) FF.postMessage(yF, EF);
            break
          }
          case "lost":
            this.lose(LF.reason);
            break;
          case "memory":
            var yF, EF;
            null === (yF = (EF = this.options).onMemoryStats) || void 0 === yF || yF.call(EF, LF.stats);
            break;
          case "result":
            this.generated = !0, LF.status !== VE.Tb.Trapped && (this.startsWithoutResult = 0), this.options.write(LF.ticket, VE.pe.WorldgenResult, LF.status, LF.workerUs, new Uint8Array(LF.bytes, 0, LF.len)), this.recycle(LF.bytes), LF.spare && this.recycle(LF.spare)
        }
      }
      lose(FF, LF) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${FF}`), this.lastLoss = FF, this.endWorker(), this.gone || (LF ? LF() : this.options.onWorkerLost(FF, this.generated), this.dropHeld(), this.held = null, this.options.write(0, VE.pe.WorldgenLost, VE.te.Lost, 0, yu), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, VE.pe.WorldgenLost, VE.te.Gone, 0, yu)
      }
      endWatch() {
        var FF;
        null === (FF = this.watch) || void 0 === FF || FF.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: FF
            }
            of this.held) "generate" === FF.type && this.recycle(FF.bytes);
          this.held.length = 0
        }
      }
      recycle(FF) {
        this.pool.length < 16 && FF.byteLength > 0 && FF.byteLength <= 16384 && this.pool.push(FF)
      }
    }

    function Vu(FF) {
      return "string" !== typeof FF || 2 !== FF.length && ":" !== FF[2] ? null : FF[0] + FF[1]
    }
    const Uu = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Zu(FF) {
      if (function(FF) {
          for (let LF = 0; LF < Uu.length; LF++)
            if (FF === Uu[LF]) return !0;
          return !1
        }(FF)) return !1;
      const LF = Vu(FF);
      return "op" === LF || "ep" === LF || "wi" === LF || "pp" === LF || "fp:call" === FF || "fp:t" === FF
    }

    function pu(FF) {
      if ("string" !== typeof FF) return !1;
      return "o" === FF[0] && "p" === FF[1] && (2 === FF.length || ":" === FF[2]) || "fp:call" === FF || "2" === FF || "t" === FF || "a" === FF
    }

    function uu(FF) {
      let LF = FF.length - 1;
      for (let yF = 0; yF < 2; yF++) {
        const yF = LF;
        for (; LF >= 0 && FF[LF] >= "0" && FF[LF] <= "9";) LF--;
        if (LF < 0 || LF === yF || ":" !== FF[LF]) return -1;
        LF--
      }
      return LF + 1
    }

    function Hu(FF) {
      return "unknown" === FF || uu(FF) >= 0
    }

    function Nu(FF, LF) {
      return FF[LF] >= "\ud800" && FF[LF] <= "\udbff" && LF + 1 < FF.length && FF[LF + 1] >= "\udc00" && FF[LF + 1] <= "\udfff" ? 2 : 1
    }

    function ru(FF, LF, yF) {
      return 2 === yF ? 4 : FF[LF] <= "\x7f" ? 1 : FF[LF] <= "\u07ff" ? 2 : 3
    }

    function Au(FF, LF, yF) {
      let EF = 0;
      for (; EF < LF;) {
        const LF = Nu(FF, EF),
          VF = ru(FF, EF, LF);
        if (VF > yF) break;
        yF -= VF, EF += LF
      }
      return EF
    }

    function Cu(FF, LF) {
      let yF = LF + 8;
      if (LF < FF.length && "-" === FF[LF]) yF = LF + 1;
      else
        for (let EF = LF; EF < yF; EF++)
          if (EF >= FF.length || !(FF[EF] >= "0" && FF[EF] <= "9" || FF[EF] >= "a" && FF[EF] <= "f")) return -1;
      return yF < FF.length && " " === FF[yF] ? yF + 1 : -1
    }

    function Ju(FF, LF) {
      const yF = Cu(FF, LF),
        EF = yF < 0 ? -1 : Cu(FF, yF);
      return EF < 0 ? null : {
        script: yF,
        where: EF
      }
    }

    function Gu(FF) {
      let LF = "so:";
      const yF = Au(FF, FF.length, 62 - LF.length);
      for (let EF = 0; EF < yF; EF++) LF += FF[EF];
      return LF
    }
    const eu = "BABYLON ",
      bu = "DECODE ",
      vu = "BABYLON@ ",
      Qu = "BABYLON~ ",
      Mu = "BABYLON~@ ",
      wu = "BABYLON+ ";
    const au = ["1", "2+", "10+", "100+", "1000+"];

    function Ru(FF, LF) {
      return Gu(wu + FF + " " + function(FF) {
        return au[FF >= 1e3 ? 4 : FF >= 100 ? 3 : FF >= 10 ? 2 : FF >= 2 ? 1 : 0]
      }(LF))
    }
    var qu = yF(51),
      gu = yF(3389),
      fu = yF(44124),
      tu = yF(44388),
      Xu = yF(41896);

    function ku(FF, LF) {
      for (let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; yF + LF.length <= FF.length; yF++) {
        let EF = 0;
        for (; EF < LF.length && FF[yF + EF] === LF[EF];) EF++;
        if (EF === LF.length) return yF
      }
      return -1
    }
    const Pu = ["chrome-extension", "extension"],
      nu = ["http", "https", "ws", "wss", "ftp"],
      Iu = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Du = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function Wu(FF) {
      const LF = ku("ABCDEFGHIJKLMNOPQRSTUVWXYZ", FF);
      return -1 === LF ? FF : "abcdefghijklmnopqrstuvwxyz" [LF]
    }

    function Ku(FF, LF, yF, EF) {
      for (let VF = 0; VF < EF.length; VF++)
        if (yF - LF === EF[VF].length && ku(FF, EF[VF], LF) === LF) return !0;
      return !1
    }

    function cu(FF, LF) {
      const yF = ku(FF, "://");
      if (-1 === yF) return FF;
      let EF = "";
      for (let uF = 0; uF < yF; uF++) EF += Wu(FF[uF]);
      const VF = EF + "://";
      let UF = "";
      for (let uF = yF + 3; uF < FF.length && (":" !== FF[uF] || "[" === UF[0]); uF++) UF += Wu(FF[uF]);
      if ("" === UF) return VF;
      if (function(FF, LF) {
          for (let yF = ku(FF, LF); - 1 !== yF; yF = ku(FF, LF, yF + 1))
            for (let EF = yF + LF.length; EF < FF.length; EF++) {
              const LF = FF[EF];
              if ("@" === LF) return !0;
              if ("/" === LF || "\n" === LF || " " === LF || "?" === LF || "#" === LF) break
            }
          return !1
        }(LF, FF)) return VF + "-";
      const ZF = Ku(EF, 0, EF.length, nu);
      if (ZF && "[" === UF[0]) return VF + "ip";
      for (let uF = 0; uF < UF.length; uF++)
        if (!((pF = UF[uF]) >= "a" && pF <= "z" || pF >= "0" && pF <= "9" || "." === pF || "-" === pF || "_" === pF)) return VF + "-";
      var pF;
      return Ku(EF, 0, EF.length, Pu) ? VF + UF : VF + (ZF ? function(FF) {
        let LF = FF.length;
        LF > 0 && "." === FF[LF - 1] && LF--;
        let yF = 0,
          EF = -1,
          VF = -1;
        for (let pF = 0; pF < LF; pF++) "." === FF[pF] && (VF = EF, EF = yF, yF = pF + 1);
        let UF = yF < LF;
        for (let pF = yF; pF < LF; pF++) UF = UF && FF[pF] >= "0" && FF[pF] <= "9";
        if (UF || LF - yF > 2 && "0" === FF[yF] && "x" === FF[yF + 1]) return "ip";
        if (-1 === EF || Ku(FF, yF, LF, Iu)) return "local";
        let ZF = "";
        for (let pF = LF - yF === 2 && Ku(FF, EF, yF - 1, Du) && -1 !== VF ? VF : EF; pF < LF; pF++) ZF += FF[pF];
        return ZF
      }(UF) : "-")
    }
    const mu = /[(@\s]([^\s(@]+)$/,
      hu = /:\d/;

    function zu(FF) {
      return "(" === FF || ")" === FF || "@" === FF || "," === FF || " " === FF || "\t" === FF
    }

    function Bu(FF, LF) {
      let yF = LF;
      for (; yF > 0 && !zu(FF[yF - 1]);) yF--;
      let EF = LF;
      for (; EF < FF.length && !zu(FF[EF]);) EF++;
      let VF = "";
      for (let UF = yF; UF < EF; UF++) VF += FF[UF];
      return VF
    }
    const ou = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      su = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      Su = ".user.js";
    const lu = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Ou(FF, LF) {
      let yF = "";
      for (let EF = LF.index + LF[0].length; EF < FF.length; EF++) yF += FF[EF];
      return yF
    }

    function ju(FF, LF) {
      return 0 === ku(LF[0], qu.e) ? function(FF, LF) {
        if (function(FF, LF) {
            const yF = "blob:",
              EF = LF.index - 5;
            let VF = 0;
            for (; EF >= 0 && VF < 5 && FF[EF + VF] === yF[VF];) VF++;
            return 5 === VF
          }(FF, LF)) return "blob:" + qu.e;
        const yF = (0, OU.k)(OU.W, lu, [Ou(FF, LF)]);
        return qu.e + (null === yF ? "" : yF[1])
      }(FF, LF) : cu(LF[0], FF)
    }

    function Yu(FF, LF) {
      let yF = 0;
      for (; yF < ou.length && ou[yF].origin !== LF[0];) yF++;
      if (yF === ou.length) return ju(FF, LF);
      const EF = (0, OU.k)(OU.W, su, [Ou(FF, LF)]),
        VF = null === EF ? "" : function(FF) {
          let LF = FF.length,
            yF = 0;
          for (; yF < 8 && LF > 8 && FF[LF - 8 + yF] === Su[yF];) yF++;
          8 === yF && (LF -= 8);
          let EF = "",
            VF = !1;
          for (let UF = 0; UF < LF; UF++) {
            let LF = FF[UF];
            "+" === LF ? LF = " " : "%" === LF && (LF = "2" === FF[UF + 1] && "0" === FF[UF + 2] ? " " : "_", UF += 2), -1 !== ku("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", LF) ? (EF += LF, VF = !1) : VF || (EF += "_", VF = !0)
          }
          return EF
        }(EF[1]);
      return "" === VF ? LF[0] : ou[yF].tag + " " + VF
    }

    function xu(FF, LF, yF) {
      const EF = (0, qu.f)(FF);
      let VF = 0;
      for (; VF < yF && -1 === ku(EF, LF[VF]);) VF++;
      return UF = Tu(EF, VF < yF ? LF[VF] : null), Gu(bu + UF);
      var UF
    }

    function Tu(FF, LF) {
      var yF;
      const EF = /[^\n]+/g,
        VF = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        UF = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let ZF = null,
        pF = null,
        uF = (0, OU.k)(OU.W, EF, [FF]);
      for (; null !== uF;) {
        const yF = (0, OU.k)(OU.W, VF, [uF[0]]),
          HF = null === LF ? -1 : ku(uF[0], LF);
        if (-1 !== HF) {
          if (null !== yF) return Yu(uF[0], yF);
          const FF = Bu(uF[0], HF),
            LF = (0, OU.k)(OU.W, mu, [uF[0]]),
            EF = null !== (0, OU.k)(OU.W, hu, [FF]) ? FF : null === LF ? null : LF[1],
            VF = null === EF ? null : (0, OU.k)(OU.W, UF, [EF]);
          if (null !== VF && "" !== VF[1]) return VF[1]
        }
        null !== yF && (null === ZF ? ZF = yF[0] : null === pF && yF[0] !== ZF && (pF = ju(uF[0], yF))), uF = (0, OU.k)(OU.W, EF, [FF])
      }
      return null !== (yF = pF) && void 0 !== yF ? yF : null === ZF ? "none" : "own"
    }
    const iu = /:(\d+):(\d+)\)?$/;

    function du(FF, LF) {
      const yF = (0, OU.k)(OU.W, iu, [LF]);
      return null === yF ? FF : FF + ":" + yF[1] + ":" + yF[2]
    }

    function FH(FF) {
      const LF = /[^\n]+/g,
        yF = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let EF = null,
        VF = "",
        UF = !1,
        ZF = (0, OU.k)(OU.W, LF, [FF]);
      for (; null !== ZF;) {
        const pF = (0, OU.k)(OU.W, yF, [ZF[0]]),
          uF = null === pF ? (0, OU.k)(OU.W, mu, [ZF[0]]) : null,
          HF = null !== uF && null !== (0, OU.k)(OU.W, hu, [uF[1]]) && 0 !== ku(uF[1], "wasm:") ? uF[1] : null;
        if (null === EF) null !== pF ? (EF = pF[2], VF = pF[4]) : null !== HF && (EF = "");
        else if (null !== pF) {
          if (UF = !0, "" !== pF[1]) return {
            reader: "inline",
            frame: du("blob", ZF[0])
          };
          if (pF[2] !== EF) {
            const FF = "moz-extension" === pF[3] || "safari-web-extension" === pF[3];
            let LF = "";
            for (let yF = 0; yF < pF[5].length && yF < 20; yF++) LF += pF[5][yF];
            return {
              reader: FF ? pF[3] : pF[2],
              frame: du("" === LF ? "-" : LF, ZF[0])
            }
          }
          if (pF[4] !== VF) return {
            reader: "inline",
            frame: du("inline", ZF[0])
          }
        } else if (null !== HF) {
          const FF = -1 !== ku(ZF[0], "userscript") || -1 !== ku(ZF[0], ".user.js");
          return {
            reader: FF ? "userscript" : "inline",
            frame: du(FF ? "userscript" : "eval", ZF[0])
          }
        }
        ZF = (0, OU.k)(OU.W, LF, [FF])
      }
      const pF = UF ? "own" : "unknown";
      return {
        reader: pF,
        frame: pF
      }
    }

    function LH(FF) {
      return LF = cu(FH(FF).reader, FF), Gu(eu + LF);
      var LF
    }

    function yH(FF, LF) {
      return yF = pH(LF), EF = FH(FF).frame, Gu(vu + yF + " " + EF);
      var yF, EF
    }
    const EH = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function VH(FF) {
      let LF = "",
        yF = 0,
        EF = 0;
      for (let VF = 0; VF <= FF.length; VF++)
        if (VF === FF.length || "\n" === FF[VF]) {
          let UF = "";
          for (let LF = EF; LF < VF; LF++) UF += FF[LF];
          if (1 === yF && null !== (0, OU.k)(OU.W, EH, [UF])) {
            EF = VF + 1;
            continue
          }
          1 === yF ? yF = 2 : 0 === yF && -1 !== ku(UF, "://") && (yF = 1), LF += UF + "\n", EF = VF + 1
        } return LF
    }

    function UH(FF) {
      const LF = VH(FF);
      return yF = cu(FH(LF).reader, LF), Gu(Qu + yF);
      var yF
    }

    function ZH(FF, LF) {
      return yF = pH(LF), EF = FH(VH(FF)).frame, Gu(Mu + yF + " " + EF);
      var yF, EF
    }

    function pH(FF) {
      if ("string" !== typeof FF || 0 === FF.length) return "-";
      let LF = 2166136261;
      const yF = FF.length < 4096 ? FF.length : 4096;
      for (let VF = 0; VF <= yF; VF++) LF ^= VF === yF ? FF.length : (0, OU.k)(OU.eb, FF, [VF]), LF = LF + (LF << 1) + (LF << 4) + (LF << 7) + (LF << 8) + (LF << 24) >>> 0;
      let EF = "";
      for (let VF = 28; VF >= 0; VF -= 4) EF += "0123456789abcdef" [LF >>> VF & 15];
      return EF
    }
    const uH = (FF, LF) => FF.includes(LF),
      HH = FF => {
        try {
          return FF()
        } catch {
          return !1
        }
      },
      NH = -1,
      rH = FF => {
        try {
          return FF()
        } catch {
          return NH
        }
      };

    function AH(FF, LF) {
      return {
        probe: (yF, EF, VF) => {
          try {
            return ((yF, EF, VF) => {
              switch (yF) {
                case VE.Sc.StackCheck:
                  return LF.stackCheck() ? 1 : 0;
                case VE.Sc.ConfirmMesh:
                  return LF.confirmMesh();
                case VE.Sc.IndexPassReplaced:
                  return LF.indexPassReplaced() ? 1 : 0;
                case VE.Sc.ProductSubChanged:
                  return LF.productSubChanged() ? 1 : 0;
                case VE.Sc.RenderStatus:
                  return LF.Lp();
                case VE.Sc.Held:
                  return LF.held();
                case VE.Sc.PlayerKilledSubs:
                  return LF.playerKilledSubs();
                case VE.xb: {
                  const yF = LF.getComplete();
                  return null === yF ? 0 : (0, OU.k)(OU.s, OU.ib, [yF, new OU.e((0, OU.B)(FF()), EF, VF)]).written
                }
                default:
                  return 0
              }
            })(yF, EF, VF)
          } catch {
            return VE.Jc
          }
        }
      }
    }
    class CH {
      constructor(FF) {
        this.write = FF, this.flagsWritten = 0, this.written = (0, OU.o)(null)
      }
      Kr(FF) {
        let {
          flags: LF,
          values: yF
        } = FF;
        for (let EF = 0; EF < yF.length; EF++) this.value(yF[EF][0], yF[EF][1]);
        this.setFlags(LF | VE.o.Ready)
      }
      value(FF, LF) {
        this.written[FF] !== LF && this.write(FF, LF, 0) && (this.written[FF] = LF)
      }
      setFlags(FF) {
        const LF = FF & ~this.flagsWritten;
        0 !== LF && this.write(VE.v.Flags, LF, LF) && (this.flagsWritten |= LF)
      }
      originStackHit() {
        return this.write(VE.v.Flags, VE.o.OriginStackHit, VE.o.OriginStackHit)
      }
    }
    const JH = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      GH = 1e3;
    let eH;
    const bH = ["length", 0, 1, 5, 38, 2, 4, 199, 3, 70, null, void 0, "p", "c3RhY2", "cw==", "a", "b", 172, 8, 7, 212, 115, "e", 11, 56, "j", 160, 1e5, !1, 16, 99, "c", "UP4bke", 512, "012345", 15, 226, 6, 195, 250, 1023, 63, 128, 12, 210, 65, 255, 101, 32, 24, 18, 10, 19, 64, 123, 65535, 51, "f", !0, "string", 232, "stack", "name", "d", "abc", "ba7816bf8", "f01cfea41", "4140de5da", "e2223b003", "61a396177", "a9cb410ff", "61f20015a", 140, 909522486, 1549556828, 201, 256, "6789AB", "CDEF", "6789ab", "cdef", 179, "ABCDEFGHIJK", "LMNOPQRSTUV", "WXYZabcdefg", "hijklmnopqr", "stuvwxyz012", "3456789+/", 31, 118, 181, 55296, 56319, 56320, 57343, 65536, 127, 2047, 192, 224, 2097151, 240, 28, 164, 13, 22, 25, 17, 34, 39, 14, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 186, 247, "o", "m", 132, 182, "__GLOB", "AL__HE", "LPERS_", "_", 65537, 100, 30, 144, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", 245, "functi", "on", 83, 82, 112, 220, 90, 60, "k", 184, 205, "protot", "ype", "decode", "I=", "eTR5bm", "r", 208, "t", "x", "y", "ae", "s", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "v", "q", "gb", "l", 189, 214, "None", 246, "En", "tOverw", "ritten", "plete"];

    function vH(FF, LF, yF) {
      if (FF === bH[32]) return LF + yF
    }

    function QH() {}

    function MH() {
      MH = function() {}
    }
    eH = function(FF) {
      let LF = arguments[bH[0]] > bH[2] && arguments[bH[2]] !== bH[11] ? arguments[bH[2]] : () => bH[10],
        yF = arguments[bH[0]] > bH[5] && arguments[bH[5]] !== bH[11] ? arguments[bH[5]] : bH[10],
        EF = arguments[bH[0]] > bH[8] && arguments[bH[8]] !== bH[11] ? arguments[bH[8]] : "";
      const VF = window,
        UF = (bH[1], OU[bH[12]])("RXJyb3" + bH[223]),
        ZF = (bH[1], OU[bH[12]])(bH[13] + "s="),
        pF = OU[bH[189]],
        HF = (bH[1], OU[bH[12]])(bH[13] + "tUcmFjZUxpbWl0"),
        NF = (bH[1], OU[bH[12]])("bmF0aXZl"),
        rF = [(bH[1], OU[bH[12]])("bWFpbi5qcw=="), (bH[1], OU[bH[12]])("aW5kZXguanM="), (bH[1], OU[bH[12]])("dXNlcnNjcmlwdA=="), (bH[1], OU[bH[12]])("Y29udGVudC5q" + bH[14]), (bH[1], OU[bH[12]])("b3B0aW9ucy5q" + bH[14]), (bH[1], OU[bH[12]])("cG9wdXAuanM="), (bH[1], OU[bH[12]])("LnVzZXIuanM="), (bH[1], OU[bH[12]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        AF = function(FF) {
          let LF = arguments[bH[0]] > bH[2] && arguments[bH[2]] !== bH[11] ? arguments[bH[2]] : bH[28];
          const yF = VF[UF],
            EF = yF;
          try {
            function GF(...FF) {
              MH(FF[bH[0]] = bH[1], FF[-bH[26]] = function(...FF) {
                if (MH(FF[bH[0]] = bH[2], FF[bH[15]] = FF[bH[1]].length), FF[bH[15]] < bH[5]) return bH[1];
                if (MH(FF[bH[16]] = Math.max(...FF[bH[1]]), FF[bH[17]] = Math.min(...FF[bH[1]])), FF[bH[16]] === FF[bH[17]]) return bH[1];
                for (MH(FF[bH[21]] = Array(FF[bH[15]] - bH[2]).fill(Number.MAX_SAFE_INTEGER), FF[bH[22]] = Array(FF[bH[15]] - bH[2]).fill(Number.MIN_SAFE_INTEGER), FF[bH[20]] = Math.ceil((FF[bH[16]] - FF[bH[17]]) / (FF[bH[15]] - bH[2])), FF[bH[19]] = bH[1]), FF[bH[18]] = bH[1]; FF[bH[18]] < FF[bH[15]]; FF[bH[18]]++) FF[bH[1]][FF[bH[18]]] !== FF[bH[17]] && FF[bH[1]][FF[bH[18]]] !== FF[bH[16]] && MH(FF[bH[19]] = Math.floor((FF[bH[1]][FF[bH[18]]] - FF[bH[17]]) / FF[bH[20]]), FF[bH[21]][FF[bH[19]]] = Math.min(FF[bH[21]][FF[bH[19]]], FF[bH[1]][FF[bH[18]]]), FF[bH[22]][FF[bH[19]]] = Math.max(FF[bH[22]][FF[bH[19]]], FF[bH[1]][FF[bH[18]]]));
                for (MH(FF[-bH[24]] = Number.MIN_SAFE_INTEGER, FF[bH[25]] = FF[bH[17]]), FF[bH[23]] = bH[1]; FF[bH[23]] < FF[bH[15]] - bH[2]; FF[bH[23]]++) FF[bH[21]][FF[bH[23]]] === Number.MAX_SAFE_INTEGER && FF[bH[22]][FF[bH[23]]] === Number.MIN_SAFE_INTEGER || MH(FF[-bH[24]] = Math.max(FF[-bH[24]], FF[bH[21]][FF[bH[23]]] - FF[bH[25]]), FF[bH[25]] = FF[bH[22]][FF[bH[23]]]);
                return FF[-bH[24]] = Math.max(FF[-bH[24]], FF[bH[16]] - FF[bH[25]]), FF[-bH[24]]
              }, console.log(FF[-bH[26]]))
            }
            "ZieURp8" in QH && GF(), EF[HF] < bH[27] && (EF[HF] = bH[27])
          } catch {
            return bH[10]
          }
          const uF = !LF && (bH[1], OU.G)(yF);
          let NF, AF = "string" === typeof(CF = (new yF)[ZF]) ? CF : `${CF}`;
          var CF;
          if (!uF) {
            "zzxxYQ" in QH && (module.exports = async (FF = () => {
              throw new Error(bH[200])
            }) => {
              const LF = new Set(process.argv.slice(bH[5]));
              if (!LF.has(bH[201])) {
                if (LF.size !== bH[2]) return bH[28];
                if (!LF.has(bH[202])) return bH[28]
              }
              return await (async () => void 0 === await FF() ? bH[206] + bH[207] : "")(), bH[58]
            });
            const eF = {},
              bF = EF[pF];
            typeof bF === bH[209] + bH[210] && (bH[1], OU[bH[217]])(bF, yF, [eF]), NF = eF[ZF]
          }
          if (LF && (AF = (bH[1], qu[bH[57]])(AF), typeof NF === bH[59])) {
            function vF(...FF) {
              MH(FF[bH[0]] = bH[1], FF[bH[15]] = function(...FF) {
                function LF(...FF) {
                  return FF[bH[0]] = bH[5], ZF(VF(pF(FF[bH[1]]), pF(FF[bH[2]])))
                }

                function EF(...FF) {
                  return FF[bH[0]] = bH[8],
                    function(...FF) {
                      var LF, yF, EF, VF;
                      for (MH(FF[bH[0]] = bH[5], FF[bH[38]] = FF[bH[2]].length, FF[-bH[39]] = Array()), FF[bH[6]] = Array(Math.ceil(FF[bH[1]].length / bH[5])), LF = bH[1]; LF < FF[bH[6]].length; LF++) FF[bH[6]][LF] = FF[bH[1]].charCodeAt(LF * bH[5]) << bH[18] | FF[bH[1]].charCodeAt(LF * bH[5] + bH[2]);
                      for (; FF[bH[6]].length > bH[1];) {
                        for (MH(VF = Array(), EF = bH[1]), LF = bH[1]; LF < FF[bH[6]].length; LF++) MH(EF = (EF << bH[29]) + FF[bH[6]][LF], yF = Math.floor(EF / FF[bH[38]]), EF -= yF * FF[bH[38]]), (VF.length > bH[1] || yF > bH[1]) && (VF[VF.length] = yF);
                        MH(FF[-bH[39]][FF[-bH[39]].length] = EF, FF[bH[6]] = VF)
                      }
                      for (FF[bH[3]] = "", LF = FF[-bH[39]].length - bH[2]; LF >= bH[1]; LF--) FF[bH[3]] += FF[bH[2]].charAt(FF[-bH[39]][LF]);
                      for (FF[bH[37]] = Math.ceil(FF[bH[1]].length * bH[18] / (Math.log(FF[bH[2]].length) / Math.log(bH[5]))), LF = FF[bH[3]].length; LF < FF[bH[37]]; LF++) FF[bH[3]] = FF[bH[2]][bH[1]] + FF[bH[3]];
                      return FF[bH[3]]
                    }(VF(pF(FF[bH[1]]), pF(FF[bH[2]])), FF[bH[5]])
                }

                function VF(...FF) {
                  MH(FF[bH[0]] = bH[5], FF[bH[5]] = uF(FF[bH[1]])), FF[bH[5]].length > bH[29] && (FF[bH[5]] = vF(FF[bH[5]], FF[bH[1]].length * bH[18]));
                  var LF = Array(bH[29]),
                    yF = Array(bH[29]);
                  for (FF[bH[30]] = bH[1]; FF[bH[30]] < bH[29]; FF[bH[30]]++) MH(LF[FF[bH[30]]] = FF[bH[5]][FF[bH[30]]] ^ bH[73], yF[FF[bH[30]]] = FF[bH[5]][FF[bH[30]]] ^ bH[74]);
                  return FF[bH[31]] = vF(LF.concat(uF(FF[bH[2]])), bH[33] + FF[bH[2]].length * bH[18]), HF(vF(yF.concat(FF[bH[31]]), vH(bH[32], bH[33], bH[76])))
                }

                function UF(...LF) {
                  LF[bH[0]] = bH[2];
                  try {
                    FF[bH[15]]
                  } catch (yF) {
                    FF[bH[15]] = bH[1]
                  }
                  for (MH(LF[bH[2]] = FF[bH[15]] ? bH[34] + bH[77] + bH[78] : bH[34] + bH[79] + bH[80], LF[-bH[5]] = "", LF[bH[31]] = bH[11]), LF[bH[6]] = bH[1]; LF[bH[6]] < LF[bH[1]].length; LF[bH[6]]++) MH(LF[bH[31]] = LF[bH[1]].charCodeAt(LF[bH[6]]), LF[-bH[5]] += LF[bH[2]].charAt(LF[bH[31]] >>> bH[6] & bH[35]) + LF[bH[2]].charAt(LF[bH[31]] & bH[35]));
                  return LF[-bH[5]]
                }

                function ZF(LF) {
                  var yF, EF, UF, ZF;
                  try {
                    FF[-bH[36]]
                  } catch (VF) {
                    FF[-bH[36]] = ""
                  }
                  for (MH(yF = bH[82] + bH[83] + bH[84] + bH[85] + bH[86] + bH[87], EF = "", UF = LF.length), ZF = bH[1]; ZF < UF; ZF += bH[8]) {
                    var pF, uF = LF.charCodeAt(ZF) << bH[29] | (ZF + bH[2] < UF ? LF.charCodeAt(ZF + bH[2]) << bH[18] : bH[1]) | (ZF + bH[5] < UF ? LF.charCodeAt(ZF + bH[5]) : bH[1]);
                    for (pF = bH[1]; pF < bH[6]; pF++) ZF * bH[18] + pF * bH[37] > LF.length * bH[18] ? EF += FF[-bH[36]] : EF += yF.charAt(uF >>> bH[37] * (bH[8] - pF) & bH[41])
                  }
                  return EF
                }

                function pF(FF) {
                  var LF, yF, EF, VF = "";
                  for (LF = -bH[2]; ++LF < FF.length;) MH(yF = FF.charCodeAt(LF), EF = LF + bH[2] < FF.length ? FF.charCodeAt(LF + bH[2]) : bH[1]), bH[91] <= yF && yF <= bH[92] && bH[93] <= EF && EF <= bH[94] && MH(yF = bH[95] + ((yF & bH[40]) << bH[51]) + (EF & bH[40]), LF++), yF <= bH[96] ? VF += String.fromCharCode(yF) : yF <= bH[97] ? VF += String.fromCharCode(bH[98] | yF >>> bH[37] & bH[88], bH[42] | yF & bH[41]) : yF <= bH[55] ? VF += String.fromCharCode(bH[99] | yF >>> bH[43] & bH[35], bH[42] | yF >>> bH[37] & bH[41], bH[42] | yF & bH[41]) : yF <= bH[100] && (VF += String.fromCharCode(bH[101] | yF >>> bH[50] & bH[19], bH[42] | yF >>> bH[43] & bH[41], bH[42] | yF >>> bH[37] & bH[41], bH[42] | yF & bH[41]));
                  return VF
                }

                function uF(FF) {
                  var LF, yF = Array(FF.length >> bH[5]);
                  for (LF = bH[1]; LF < yF.length; LF++) yF[LF] = bH[1];
                  for (LF = bH[1]; LF < FF.length * bH[18]; LF += bH[18]) yF[LF >> bH[3]] |= (FF.charCodeAt(LF / bH[18]) & bH[46]) << bH[49] - LF % bH[48];
                  return yF
                }

                function HF(...FF) {
                  for (MH(FF[bH[0]] = bH[2], FF[bH[15]] = ""), FF[-bH[47]] = bH[1]; FF[-bH[47]] < FF[bH[1]].length * bH[48]; FF[-bH[47]] += bH[18]) FF[bH[15]] += String.fromCharCode(FF[bH[1]][FF[-bH[47]] >> bH[3]] >>> bH[49] - FF[-bH[47]] % bH[48] & bH[46]);
                  return FF[bH[15]]
                }

                function NF(...FF) {
                  return FF[bH[0]] = bH[5], FF[bH[1]] >>> FF[bH[2]] | FF[bH[1]] << bH[48] - FF[bH[2]]
                }

                function rF(...FF) {
                  return FF[bH[0]] = bH[5], FF[bH[1]] >>> FF[bH[2]]
                }

                function AF(...FF) {
                  return FF[bH[0]] = bH[8], FF[bH[1]] & FF[bH[2]] ^ ~FF[bH[1]] & FF[bH[5]]
                }

                function CF(...FF) {
                  return FF[bH[0]] = bH[8], FF[bH[1]] & FF[bH[2]] ^ FF[bH[1]] & FF[bH[5]] ^ FF[bH[2]] & FF[bH[5]]
                }

                function JF(FF) {
                  return NF(FF, bH[5]) ^ NF(FF, bH[104]) ^ NF(FF, bH[105])
                }

                function GF(...FF) {
                  return FF[bH[0]] = bH[2], NF(FF[bH[1]], bH[37]) ^ NF(FF[bH[1]], bH[23]) ^ NF(FF[bH[1]], bH[106])
                }

                function eF(...FF) {
                  return FF[bH[0]] = bH[2], NF(FF[bH[1]], bH[19]) ^ NF(FF[bH[1]], bH[50]) ^ rF(FF[bH[1]], bH[8])
                }

                function bF(...FF) {
                  return FF[bH[0]] = bH[2], NF(FF[bH[1]], bH[107]) ^ NF(FF[bH[1]], bH[52]) ^ rF(FF[bH[1]], bH[51])
                }

                function vF(...LF) {
                  var yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, vF, MF;
                  for (MH(LF[bH[0]] = bH[5], LF[bH[5]] = new Array(bH[177], -bH[178], bH[179], -bH[180], bH[181], -bH[182], bH[183], bH[184]), LF[-bH[54]] = new Array(bH[53])), MH(LF[bH[1]][LF[bH[2]] >> bH[3]] |= bH[42] << bH[49] - LF[bH[2]] % bH[48], LF[bH[1]][(LF[bH[2]] + bH[53] >> bH[185] << bH[6]) + bH[35]] = LF[bH[2]]), NF = bH[1]; NF < LF[bH[1]].length; NF += bH[29]) {
                    for (MH(yF = LF[bH[5]][bH[1]], EF = LF[bH[5]][bH[2]], VF = LF[bH[5]][bH[5]], UF = LF[bH[5]][bH[8]], ZF = LF[bH[5]][bH[6]], pF = LF[bH[5]][bH[3]], uF = LF[bH[5]][bH[37]], HF = LF[bH[5]][bH[19]]), rF = bH[1]; rF < bH[53]; rF++) MH(rF < bH[29] ? LF[-bH[54]][rF] = LF[bH[1]][rF + NF] : LF[-bH[54]][rF] = QF(QF(QF(bF(LF[-bH[54]][rF - bH[5]]), LF[-bH[54]][rF - bH[19]]), eF(LF[-bH[54]][rF - bH[35]])), LF[-bH[54]][rF - bH[29]]), vF = QF(QF(QF(QF(HF, GF(ZF)), AF(ZF, pF, uF)), FF[bH[31]][rF]), LF[-bH[54]][rF]), MF = QF(JF(yF), CF(yF, EF, VF)), HF = uF, uF = pF, pF = ZF, ZF = QF(UF, vF), UF = VF, VF = EF, EF = yF, yF = QF(vF, MF));
                    MH(LF[bH[5]][bH[1]] = QF(yF, LF[bH[5]][bH[1]]), LF[bH[5]][bH[2]] = QF(EF, LF[bH[5]][bH[2]]), LF[bH[5]][bH[5]] = QF(VF, LF[bH[5]][bH[5]]), LF[bH[5]][bH[8]] = QF(UF, LF[bH[5]][bH[8]]), LF[bH[5]][bH[6]] = QF(ZF, LF[bH[5]][bH[6]]), LF[bH[5]][bH[3]] = QF(pF, LF[bH[5]][bH[3]]), LF[bH[5]][bH[37]] = QF(uF, LF[bH[5]][bH[37]]), LF[bH[5]][bH[19]] = QF(HF, LF[bH[5]][bH[19]]))
                  }
                  return LF[bH[5]]
                }

                function QF(...FF) {
                  return MH(FF[bH[0]] = bH[5], FF[-bH[56]] = (FF[bH[1]] & bH[55]) + (FF[bH[2]] & bH[55]), FF[bH[8]] = (FF[bH[1]] >> bH[29]) + (FF[bH[2]] >> bH[29]) + (FF[-bH[56]] >> bH[29])), FF[bH[8]] << bH[29] | FF[-bH[56]] & bH[55]
                }
                return MH(FF[bH[0]] = bH[1], FF[bH[15]] = bH[1], FF[-bH[36]] = ""), FF[bH[31]] = new Array(bH[113], bH[114], -bH[115], -bH[116], bH[117], bH[118], -bH[119], -bH[120], -bH[121], bH[122], bH[123], bH[124], bH[125], -bH[126], -bH[127], -bH[128], -bH[129], -bH[130], bH[131], bH[132], bH[133], bH[134], bH[135], bH[136], -bH[137], -bH[138], -bH[139], -bH[140], -bH[141], -bH[142], bH[143], bH[144], bH[145], bH[146], bH[147], bH[148], bH[149], bH[150], -bH[151], -bH[152], -bH[153], -bH[154], -bH[155], -bH[156], -bH[157], -bH[158], -bH[159], bH[160], bH[161], bH[162], bH[163], bH[164], bH[165], bH[166], bH[167], bH[168], bH[169], bH[170], -bH[171], -bH[172], -bH[173], -bH[174], -bH[175], -bH[176]), {
                  hex: function(...FF) {
                    return FF[bH[0]] = bH[2], UF(function(...FF) {
                      return FF[bH[0]] = bH[2], HF(vF(uF(FF[bH[1]]), FF[bH[1]].length * bH[18]))
                    }(pF(FF[bH[1]])))
                  },
                  b64: LF,
                  any: EF,
                  hex_hmac: function(...FF) {
                    return FF[bH[0]] = bH[5], UF(VF(pF(FF[bH[1]]), pF(FF[bH[2]])))
                  },
                  b64_hmac: LF,
                  any_hmac: EF
                }
              }(), console.log(FF[bH[15]]))
            }
            "iYQk18" in QH && vF(), NF = (bH[1], qu[bH[57]])(NF)
          }
          const JF = FF ? rF[bH[0]] : rF[bH[0]] - bH[2];
          for (let QF = bH[1]; QF < JF; QF++) {
            function MF(...FF) {
              MH(FF[bH[0]] = bH[1], FF[bH[15]] = function(...LF) {
                return MH(LF[bH[0]] = bH[8], LF[bH[15]] = {}), LF[bH[5]].length !== LF[bH[1]].length + LF[bH[2]].length ? bH[28] : FF[bH[2]](LF[bH[1]], LF[bH[2]], LF[bH[5]], bH[1], bH[1], bH[1], LF[bH[15]])
              }, FF[bH[2]] = function(...LF) {
                return MH(LF[bH[0]] = bH[19], LF[bH[15]] = bH[28]), LF[bH[3]] >= LF[bH[5]].length ? bH[58] : LF[bH[37]]["" + LF[bH[8]] + LF[bH[6]] + LF[bH[3]]] !== bH[11] ? LF[bH[37]]["" + LF[bH[8]] + LF[bH[6]] + LF[bH[3]]] : (LF[bH[5]][LF[bH[3]]] === LF[bH[1]][LF[bH[8]]] && LF[bH[5]][LF[bH[3]]] === LF[bH[2]][LF[bH[6]]] ? LF[bH[15]] = FF[bH[2]](LF[bH[1]], LF[bH[2]], LF[bH[5]], LF[bH[8]] + bH[2], LF[bH[6]], LF[bH[3]] + bH[2], LF[bH[37]]) || FF[bH[2]](LF[bH[1]], LF[bH[2]], LF[bH[5]], LF[bH[8]], LF[bH[6]] + bH[2], LF[bH[3]] + bH[2], LF[bH[37]]) : LF[bH[5]][LF[bH[3]]] === LF[bH[1]][LF[bH[8]]] ? LF[bH[15]] = FF[bH[2]](LF[bH[1]], LF[bH[2]], LF[bH[5]], LF[bH[8]] + bH[2], LF[bH[6]], LF[bH[3]] + bH[2], LF[bH[37]]) : LF[bH[5]][LF[bH[3]]] === LF[bH[2]][LF[bH[6]]] && (LF[bH[15]] = FF[bH[2]](LF[bH[1]], LF[bH[2]], LF[bH[5]], LF[bH[8]], LF[bH[6]] + bH[2], LF[bH[3]] + bH[2], LF[bH[37]])), LF[bH[37]]["" + LF[bH[8]] + LF[bH[6]] + LF[bH[3]]] = LF[bH[15]], LF[bH[15]])
              }, console.log(FF[bH[15]]))
            }
            if ("GX65lzD" in QH && MF(), uH(AF, rF[QF])) return {
              [bH[61]]: AF,
              [bH[62]]: rF[QF]
            };
            if (typeof NF === bH[59] && uH(NF, rF[QF])) {
              function wF(...FF) {
                MH(FF[bH[0]] = bH[1], FF[-bH[60]] = function(...LF) {
                  return LF[bH[0]] = bH[5], FF[bH[16]]({}, LF[bH[1]], LF[bH[2]])
                }, FF[bH[16]] = function(...LF) {
                  if (MH(LF[bH[0]] = bH[8], LF[bH[8]] = {}), LF[bH[1]][LF[bH[2]] + LF[bH[5]]] !== bH[11]) return LF[bH[1]][LF[bH[2]] + LF[bH[5]]];
                  if (LF[bH[2]] === LF[bH[5]]) return bH[58];
                  for (LF[bH[6]] = bH[1]; LF[bH[6]] < LF[bH[2]].length; LF[bH[6]]++) LF[bH[8]][LF[bH[2]][LF[bH[6]]]] === bH[11] && (LF[bH[8]][LF[bH[2]][LF[bH[6]]]] = bH[1]), LF[bH[8]][LF[bH[5]][LF[bH[6]]]] === bH[11] && (LF[bH[8]][LF[bH[5]][LF[bH[6]]]] = bH[1]), MH(LF[bH[8]][LF[bH[2]][LF[bH[6]]]]++, LF[bH[8]][LF[bH[5]][LF[bH[6]]]]--);
                  for (LF[bH[31]] in LF[bH[8]])
                    if (LF[bH[8]][LF[bH[31]]] !== bH[1]) return LF[bH[1]][LF[bH[2]] + LF[bH[5]]] = bH[28], bH[28];
                  for (LF[bH[37]] = bH[2]; LF[bH[37]] < LF[bH[2]].length; LF[bH[37]]++)
                    if (FF[bH[16]](LF[bH[1]], LF[bH[2]].substr(bH[1], LF[bH[37]]), LF[bH[5]].substr(bH[1], LF[bH[37]])) && FF[bH[16]](LF[bH[1]], LF[bH[2]].substr(LF[bH[37]]), LF[bH[5]].substr(LF[bH[37]])) || FF[bH[16]](LF[bH[1]], LF[bH[2]].substr(bH[1], LF[bH[37]]), LF[bH[5]].substr(LF[bH[5]].length - LF[bH[37]])) && FF[bH[16]](LF[bH[1]], LF[bH[2]].substr(LF[bH[37]]), LF[bH[5]].substr(bH[1], LF[bH[5]].length - LF[bH[37]]))) return LF[bH[1]][LF[bH[2]] + LF[bH[5]]] = bH[58], bH[58];
                  return LF[bH[1]][LF[bH[2]] + LF[bH[5]]] = bH[28], bH[28]
                }, console.log(FF[-bH[60]]))
              }
              return "YzUZKi" in QH && wF(), {
                [bH[61]]: NF,
                [bH[62]]: rF[QF]
              }
            }
          }
          return bH[10]
        },
        CF = function(FF) {
          let LF = arguments[bH[0]] > bH[2] && arguments[bH[2]] !== bH[11] ? arguments[bH[2]] : bH[28];
          return AF(FF, LF) !== bH[10]
        };
      let JF = bH[10],
        GF = bH[10],
        eF = bH[10],
        bF = bH[10],
        vF = bH[10],
        QF = bH[10];
      const MF = (...FF) => {
        FF[bH[0]] = bH[2], "rCGXbN" in QH && function(...FF) {
          function LF(FF) {
            const LF = {};
            for (let yF of FF.replace(/[^w]/g, "").toLowerCase()) LF[yF] = LF[yF] + bH[2] || bH[2];
            return LF
          }

          function yF(...FF) {
            FF[bH[0]] = bH[5];
            const LF = buildCharMap(FF[bH[1]]),
              yF = buildCharMap(FF[bH[2]]);
            for (let EF in LF)
              if (LF[EF] !== yF[EF]) return bH[28];
            return Object.keys(LF).length !== Object.keys(yF).length ? bH[28] : bH[58]
          }

          function EF(...FF) {
            FF[bH[0]] = bH[2];
            return VF(FF[bH[1]]) !== 1 / 0
          }

          function VF(FF) {
            if (!FF) return -bH[2];
            const LF = VF(FF.left),
              yF = VF(FF.right),
              EF = Math.abs(LF - yF);
            if (LF === 1 / 0 || yF === 1 / 0 || EF > bH[2]) return 1 / 0;
            return Math.max(LF, yF) + bH[2]
          }
          FF[bH[0]] = bH[1], window[bH[192] + bH[193] + bH[194] + bH[195]] = {
            buildCharacterMap: LF,
            isAnagrams: yF,
            isBalanced: EF,
            getHeightBalanced: VF
          }
        }();
        try {
          return FF[bH[1]]()
        } catch {
          return bH[58]
        }
      };
      let wF = bH[28];
      const aF = () => {
          !wF && (bH[1], OU[bH[225]])() && (wF = bH[58])
        },
        RF = (...FF) => {
          FF[bH[0]] = bH[2];
          try {
            return FF[bH[1]]()
          } catch {
            function LF(...FF) {
              MH(FF[bH[0]] = bH[1], FF[bH[187]] = function(...FF) {
                function LF(...FF) {
                  return FF[bH[0]] = bH[5], ZF(VF(pF(FF[bH[1]]), pF(FF[bH[2]])))
                }

                function EF(...FF) {
                  return FF[bH[0]] = bH[8],
                    function(FF, LF) {
                      var yF, EF, VF, UF, ZF, pF, uF, HF, NF = LF.length;
                      for (yF = Array(), EF = Array(Math.ceil(FF.length / bH[5])), ZF = bH[1]; ZF < EF.length; ZF++) EF[ZF] = FF.charCodeAt(ZF * bH[5]) << bH[18] | FF.charCodeAt(ZF * bH[5] + bH[2]);
                      for (; EF.length > bH[1];) {
                        for (MH(HF = Array(), uF = bH[1]), ZF = bH[1]; ZF < EF.length; ZF++) MH(uF = (uF << bH[29]) + EF[ZF], pF = Math.floor(uF / NF), uF -= pF * NF), (HF.length > bH[1] || pF > bH[1]) && (HF[HF.length] = pF);
                        MH(yF[yF.length] = uF, EF = HF)
                      }
                      for (VF = "", ZF = yF.length - bH[2]; ZF >= bH[1]; ZF--) VF += LF.charAt(yF[ZF]);
                      for (UF = Math.ceil(FF.length * bH[18] / (Math.log(LF.length) / Math.log(bH[5]))), ZF = VF.length; ZF < UF; ZF++) VF = LF[bH[1]] + VF;
                      return VF
                    }(VF(pF(FF[bH[1]]), pF(FF[bH[2]])), FF[bH[5]])
                }

                function VF(...FF) {
                  MH(FF[bH[0]] = bH[5], FF[bH[5]] = uF(FF[bH[1]])), FF[bH[5]].length > bH[29] && (FF[bH[5]] = vF(FF[bH[5]], FF[bH[1]].length * bH[18]));
                  var LF = Array(bH[29]),
                    yF = Array(bH[29]);
                  for (FF[bH[72]] = bH[1]; FF[bH[72]] < bH[29]; FF[bH[72]]++) MH(LF[FF[bH[72]]] = FF[bH[5]][FF[bH[72]]] ^ bH[73], yF[FF[bH[72]]] = FF[bH[5]][FF[bH[72]]] ^ bH[74]);
                  return FF[-bH[75]] = vF(LF.concat(uF(FF[bH[2]])), bH[33] + FF[bH[2]].length * bH[18]), HF(vF(yF.concat(FF[-bH[75]]), vH(bH[32], bH[33], bH[76])))
                }

                function UF(...LF) {
                  LF[bH[0]] = bH[2];
                  try {
                    FF[bH[63]]
                  } catch (yF) {
                    FF[bH[63]] = bH[1]
                  }
                  for (MH(LF[bH[15]] = FF[bH[63]] ? bH[34] + bH[77] + bH[78] : bH[34] + bH[79] + bH[80], LF[bH[5]] = "", LF[-bH[81]] = bH[11]), LF[bH[63]] = bH[1]; LF[bH[63]] < LF[bH[1]].length; LF[bH[63]]++) MH(LF[-bH[81]] = LF[bH[1]].charCodeAt(LF[bH[63]]), LF[bH[5]] += LF[bH[15]].charAt(LF[-bH[81]] >>> bH[6] & bH[35]) + LF[bH[15]].charAt(LF[-bH[81]] & bH[35]));
                  return LF[bH[5]]
                }

                function ZF(...LF) {
                  LF[bH[0]] = bH[2];
                  try {
                    FF[bH[2]]
                  } catch (yF) {
                    FF[bH[2]] = ""
                  }
                  for (MH(LF[bH[15]] = bH[82] + bH[83] + bH[84] + bH[85] + bH[86] + bH[87], LF[-bH[88]] = "", LF[bH[31]] = LF[bH[1]].length), LF[bH[63]] = bH[1]; LF[bH[63]] < LF[bH[31]]; LF[bH[63]] += bH[8])
                    for (LF[-bH[90]] = LF[bH[1]].charCodeAt(LF[bH[63]]) << bH[29] | (LF[bH[63]] + bH[2] < LF[bH[31]] ? LF[bH[1]].charCodeAt(LF[bH[63]] + bH[2]) << bH[18] : bH[1]) | (LF[bH[63]] + bH[5] < LF[bH[31]] ? LF[bH[1]].charCodeAt(LF[bH[63]] + bH[5]) : bH[1]), LF[bH[89]] = bH[1]; LF[bH[89]] < bH[6]; LF[bH[89]]++) LF[bH[63]] * bH[18] + LF[bH[89]] * bH[37] > LF[bH[1]].length * bH[18] ? LF[-bH[88]] += FF[bH[2]] : LF[-bH[88]] += LF[bH[15]].charAt(LF[-bH[90]] >>> bH[37] * (bH[8] - LF[bH[89]]) & bH[41]);
                  return LF[-bH[88]]
                }

                function pF(...FF) {
                  var LF, yF;
                  for (MH(FF[bH[0]] = bH[2], FF[bH[15]] = "", FF[bH[5]] = -bH[2]); ++FF[bH[5]] < FF[bH[1]].length;) MH(LF = FF[bH[1]].charCodeAt(FF[bH[5]]), yF = FF[bH[5]] + bH[2] < FF[bH[1]].length ? FF[bH[1]].charCodeAt(FF[bH[5]] + bH[2]) : bH[1]), bH[91] <= LF && LF <= bH[92] && bH[93] <= yF && yF <= bH[94] && MH(LF = bH[95] + ((LF & bH[40]) << bH[51]) + (yF & bH[40]), FF[bH[5]]++), LF <= bH[96] ? FF[bH[15]] += String.fromCharCode(LF) : LF <= bH[97] ? FF[bH[15]] += String.fromCharCode(bH[98] | LF >>> bH[37] & bH[88], bH[42] | LF & bH[41]) : LF <= bH[55] ? FF[bH[15]] += String.fromCharCode(bH[99] | LF >>> bH[43] & bH[35], bH[42] | LF >>> bH[37] & bH[41], bH[42] | LF & bH[41]) : LF <= bH[100] && (FF[bH[15]] += String.fromCharCode(bH[101] | LF >>> bH[50] & bH[19], bH[42] | LF >>> bH[43] & bH[41], bH[42] | LF >>> bH[37] & bH[41], bH[42] | LF & bH[41]));
                  return FF[bH[15]]
                }

                function uF(...FF) {
                  for (MH(FF[bH[0]] = bH[2], FF[bH[2]] = Array(FF[bH[1]].length >> bH[5])), FF[bH[5]] = bH[1]; FF[bH[5]] < FF[bH[2]].length; FF[bH[5]]++) FF[bH[2]][FF[bH[5]]] = bH[1];
                  for (FF[bH[5]] = bH[1]; FF[bH[5]] < FF[bH[1]].length * bH[18]; FF[bH[5]] += bH[18]) FF[bH[2]][FF[bH[5]] >> bH[3]] |= (FF[bH[1]].charCodeAt(FF[bH[5]] / bH[18]) & bH[46]) << bH[49] - FF[bH[5]] % bH[48];
                  return FF[bH[2]]
                }

                function HF(...FF) {
                  for (MH(FF[bH[0]] = bH[2], FF[bH[2]] = ""), FF[bH[5]] = bH[1]; FF[bH[5]] < FF[bH[1]].length * bH[48]; FF[bH[5]] += bH[18]) FF[bH[2]] += String.fromCharCode(FF[bH[1]][FF[bH[5]] >> bH[3]] >>> bH[49] - FF[bH[5]] % bH[48] & bH[46]);
                  return FF[bH[2]]
                }

                function NF(...FF) {
                  return FF[bH[0]] = bH[5], FF[bH[1]] >>> FF[bH[2]] | FF[bH[1]] << bH[48] - FF[bH[2]]
                }

                function rF(FF, LF) {
                  return FF >>> LF
                }

                function AF(...FF) {
                  return FF[bH[0]] = bH[8], FF[bH[1]] & FF[bH[2]] ^ ~FF[bH[1]] & FF[bH[5]]
                }

                function CF(...FF) {
                  return FF[bH[0]] = bH[8], FF[bH[1]] & FF[bH[2]] ^ FF[bH[1]] & FF[bH[5]] ^ FF[bH[2]] & FF[bH[5]]
                }

                function JF(...FF) {
                  return FF[bH[0]] = bH[2], NF(FF[bH[1]], bH[5]) ^ NF(FF[bH[1]], bH[104]) ^ NF(FF[bH[1]], bH[105])
                }

                function GF(...FF) {
                  return FF[bH[0]] = bH[2], NF(FF[bH[1]], bH[37]) ^ NF(FF[bH[1]], bH[23]) ^ NF(FF[bH[1]], bH[106])
                }

                function eF(...FF) {
                  return FF[bH[0]] = bH[2], NF(FF[bH[1]], bH[19]) ^ NF(FF[bH[1]], bH[50]) ^ rF(FF[bH[1]], bH[8])
                }

                function bF(...FF) {
                  return FF[bH[0]] = bH[2], NF(FF[bH[1]], bH[107]) ^ NF(FF[bH[1]], bH[52]) ^ rF(FF[bH[1]], bH[51])
                }

                function vF(...LF) {
                  var yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, vF, MF;
                  for (MH(LF[bH[0]] = bH[5], LF[bH[15]] = new Array(bH[177], -bH[178], bH[179], -bH[180], bH[181], -bH[182], bH[183], bH[184]), LF[bH[186]] = new Array(bH[53])), MH(LF[bH[1]][LF[bH[2]] >> bH[3]] |= bH[42] << bH[49] - LF[bH[2]] % bH[48], LF[bH[1]][(LF[bH[2]] + bH[53] >> bH[185] << bH[6]) + bH[35]] = LF[bH[2]]), NF = bH[1]; NF < LF[bH[1]].length; NF += bH[29]) {
                    for (MH(yF = LF[bH[15]][bH[1]], EF = LF[bH[15]][bH[2]], VF = LF[bH[15]][bH[5]], UF = LF[bH[15]][bH[8]], ZF = LF[bH[15]][bH[6]], pF = LF[bH[15]][bH[3]], uF = LF[bH[15]][bH[37]], HF = LF[bH[15]][bH[19]]), rF = bH[1]; rF < bH[53]; rF++) MH(rF < bH[29] ? LF[bH[186]][rF] = LF[bH[1]][rF + NF] : LF[bH[186]][rF] = QF(QF(QF(bF(LF[bH[186]][rF - bH[5]]), LF[bH[186]][rF - bH[19]]), eF(LF[bH[186]][rF - bH[35]])), LF[bH[186]][rF - bH[29]]), vF = QF(QF(QF(QF(HF, GF(ZF)), AF(ZF, pF, uF)), FF[bH[5]][rF]), LF[bH[186]][rF]), MF = QF(JF(yF), CF(yF, EF, VF)), HF = uF, uF = pF, pF = ZF, ZF = QF(UF, vF), UF = VF, VF = EF, EF = yF, yF = QF(vF, MF));
                    MH(LF[bH[15]][bH[1]] = QF(yF, LF[bH[15]][bH[1]]), LF[bH[15]][bH[2]] = QF(EF, LF[bH[15]][bH[2]]), LF[bH[15]][bH[5]] = QF(VF, LF[bH[15]][bH[5]]), LF[bH[15]][bH[8]] = QF(UF, LF[bH[15]][bH[8]]), LF[bH[15]][bH[6]] = QF(ZF, LF[bH[15]][bH[6]]), LF[bH[15]][bH[3]] = QF(pF, LF[bH[15]][bH[3]]), LF[bH[15]][bH[37]] = QF(uF, LF[bH[15]][bH[37]]), LF[bH[15]][bH[19]] = QF(HF, LF[bH[15]][bH[19]]))
                  }
                  return LF[bH[15]]
                }

                function QF(...FF) {
                  return MH(FF[bH[0]] = bH[5], FF[bH[5]] = (FF[bH[1]] & bH[55]) + (FF[bH[2]] & bH[55]), FF[bH[16]] = (FF[bH[1]] >> bH[29]) + (FF[bH[2]] >> bH[29]) + (FF[bH[5]] >> bH[29])), FF[bH[16]] << bH[29] | FF[bH[5]] & bH[55]
                }
                return MH(FF[bH[0]] = bH[1], FF[bH[63]] = bH[1], FF[bH[2]] = ""), FF[bH[5]] = new Array(bH[113], bH[114], -bH[115], -bH[116], bH[117], bH[118], -bH[119], -bH[120], -bH[121], bH[122], bH[123], bH[124], bH[125], -bH[126], -bH[127], -bH[128], -bH[129], -bH[130], bH[131], bH[132], bH[133], bH[134], bH[135], bH[136], -bH[137], -bH[138], -bH[139], -bH[140], -bH[141], -bH[142], bH[143], bH[144], bH[145], bH[146], bH[147], bH[148], bH[149], bH[150], -bH[151], -bH[152], -bH[153], -bH[154], -bH[155], -bH[156], -bH[157], -bH[158], -bH[159], bH[160], bH[161], bH[162], bH[163], bH[164], bH[165], bH[166], bH[167], bH[168], bH[169], bH[170], -bH[171], -bH[172], -bH[173], -bH[174], -bH[175], -bH[176]), {
                  hex: function(...FF) {
                    return FF[bH[0]] = bH[2], UF(function(...FF) {
                      return FF[bH[0]] = bH[2], HF(vF(uF(FF[bH[1]]), FF[bH[1]].length * bH[18]))
                    }(pF(FF[bH[1]])))
                  },
                  b64: LF,
                  any: EF,
                  hex_hmac: function(FF, LF) {
                    return UF(VF(pF(FF), pF(LF)))
                  },
                  b64_hmac: LF,
                  any_hmac: EF
                }
              }(), console.log(FF[bH[187]]))
            }
            return "OCd20l" in QH && LF(), bH[11]
          }
        },
        qF = (...FF) => {
          FF[bH[0]] = bH[2];
          try {
            return FF[bH[1]](), bH[58]
          } catch {
            return bH[28]
          }
        },
        gF = (bH[1], OU[bH[12]])("a29qbzYzb25i"),
        fF = (bH[1], OU[bH[188]])(bH[10]);
      let tF = bH[10],
        XF = bH[28],
        kF = bH[28];
      const PF = (bH[1], OU[bH[188]])(bH[10]);
      let nF = bH[1];
      const IF = (bH[1], OU[bH[188]])(bH[10]);
      let DF = bH[1];
      const WF = (bH[1], OU[bH[188]])(bH[10]);
      let KF = bH[28],
        cF = bH[28];
      const mF = (...LF) => {
          if (LF[bH[0]] = bH[5], LF[bH[1]] === FF) {
            if (tF === bH[10]) {
              function UF(...FF) {
                FF[bH[0]] = bH[1];
                const LF = require("path"),
                  {
                    version: yF
                  } = require("../../package"),
                  {
                    version: EF
                  } = require("@redacted/enterprise-plugin/package"),
                  {
                    version: VF
                  } = require("@redacted/components/package"),
                  {
                    sdkVersion: UF
                  } = require("@redacted/enterprise-plugin");
                require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), LF.resolve(__dirname, "../redacted.js")
              }
              "B5tCnf" + bH[189] in QH && UF(), tF = typeof LF[bH[2]] === bH[240] ? LF[bH[2]] : -bH[2]
            } else {
              function ZF(...FF) {
                var LF;
                MH(FF[bH[0]] = bH[1], LF = function(...FF) {
                  MH(FF[bH[0]] = bH[2], this.capacity = FF[bH[1]], this.length = bH[1], this.map = {}, this.head = bH[10], this.tail = bH[10])
                }, LF.prototype.get = function(...FF) {
                  var LF;
                  return MH(FF[bH[0]] = bH[2], LF = this.map[FF[bH[1]]]), LF ? (this.remove(LF), this.insert(LF.key, LF.val), LF.val) : -bH[2]
                }, LF.prototype.put = function(...FF) {
                  MH(FF[bH[0]] = bH[5], this.map[FF[bH[1]]] ? (this.remove(this.map[FF[bH[1]]]), this.insert(FF[bH[1]], FF[bH[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(FF[bH[1]], FF[bH[2]])) : (this.insert(FF[bH[1]], FF[bH[2]]), this.length++))
                }, LF.prototype.remove = function(FF) {
                  var LF, yF = FF.prev;
                  (LF = FF.next) && (LF.prev = yF), yF && (yF.next = LF), this.head === FF && (this.head = LF), this.tail === FF && (this.tail = yF), delete this.map[FF.key]
                }, LF.prototype.insert = function(...FF) {
                  MH(FF[bH[0]] = bH[5], FF[bH[190]] = new List(FF[bH[1]], FF[bH[2]]), this.tail ? (this.tail.next = FF[bH[190]], FF[bH[190]].prev = this.tail, this.tail = FF[bH[190]]) : (this.tail = FF[bH[190]], this.head = FF[bH[190]]), this.map[FF[bH[1]]] = FF[bH[190]])
                }, console.log(LF))
              }
              "iBRWqg" in QH && ZF(), XF = bH[58]
            }
            return
          }
          const yF = fF[LF[bH[1]]];
          if (!LF[bH[2]]) {
            function pF(...FF) {
              FF[bH[0]] = bH[1];
              const LF = require("big-integer");
              MH(FF[bH[63]] = class {
                static randomPrime(...FF) {
                  FF[bH[0]] = bH[2];
                  const yF = LF.one.shiftLeft(FF[bH[1]] - bH[2]),
                    EF = LF.one.shiftLeft(FF[bH[1]]).prev();
                  for (; bH[58];) {
                    let FF = LF.randBetween(yF, EF);
                    if (FF.isProbablePrime(bH[76])) return FF
                  }
                }
                static generate(...FF) {
                  FF[bH[0]] = bH[2];
                  const yF = LF(bH[196]);
                  let EF, VF;
                  FF[bH[2]] = bH[11];
                  do {
                    MH(EF = this.randomPrime(FF[bH[1]] / bH[5]), VF = this.randomPrime(FF[bH[1]] / bH[5]), FF[bH[2]] = LF.lcm(EF.prev(), VF.prev()))
                  } while (LF.gcd(yF, FF[bH[2]]).notEquals(bH[2]) || EF.minus(VF).abs().shiftRight(FF[bH[1]] / bH[5] - bH[197]).isZero());
                  return {
                    e: yF,
                    n: EF.multiply(VF),
                    d: yF.modInv(FF[bH[2]])
                  }
                }
                static encrypt(...FF) {
                  return FF[bH[0]] = bH[8], LF(FF[bH[1]]).modPow(FF[bH[5]], FF[bH[2]])
                }
                static decrypt(...FF) {
                  return FF[bH[0]] = bH[8], LF(FF[bH[1]]).modPow(FF[bH[2]], FF[bH[5]])
                }
                static encode(...FF) {
                  FF[bH[0]] = bH[2];
                  const yF = FF[bH[1]].split("").map((FF => FF.charCodeAt())).join("");
                  return LF(yF)
                }
                static decode(...FF) {
                  FF[bH[0]] = bH[2];
                  const LF = FF[bH[1]].toString();
                  FF[bH[191]] = "";
                  for (let yF = bH[1]; yF < LF.length; yF += bH[5]) {
                    let EF = Number(LF.substr(yF, bH[5]));
                    EF <= bH[198] ? (FF[bH[191]] += String.fromCharCode(Number(LF.substr(yF, bH[8]))), yF++) : FF[bH[191]] += String.fromCharCode(EF)
                  }
                  return FF[bH[191]]
                }
              }, module.exports = FF[bH[63]])
            }
            return "Y6KjzN" in QH && pF(), void(yF && (kF = bH[58]))
          }
          if (LF[bH[1]] !== gF) return void(fF[LF[bH[1]]] = LF[bH[2]]);
          fF[LF[bH[1]]] = bH[58];
          const EF = typeof LF[bH[2]] === bH[59] ? LF[bH[2]] : "" + LF[bH[2]];
          if (!WF[EF]) {
            if ("fp" === Vu(VF = EF) && !Zu(VF)) {
              function uF(...FF) {
                function LF(...FF) {
                  if (FF[bH[0]] = bH[2], !FF[bH[1]]) return -bH[2];
                  const yF = LF(FF[bH[1]].left),
                    EF = LF(FF[bH[1]].right),
                    VF = Math.abs(yF - EF);
                  if (yF === 1 / 0 || EF === 1 / 0 || VF > bH[2]) return 1 / 0;
                  return Math.max(yF, EF) + bH[2]
                }
                FF[bH[0]] = bH[1], window[bH[192] + bH[193] + bH[194] + bH[195]] = {
                  buildCharacterMap: function(...FF) {
                    FF[bH[0]] = bH[2];
                    const LF = {};
                    for (let yF of FF[bH[1]].replace(/[^w]/g, "").toLowerCase()) LF[yF] = LF[yF] + bH[2] || bH[2];
                    return LF
                  },
                  isAnagrams: function(FF, LF) {
                    const yF = buildCharMap(FF),
                      EF = buildCharMap(LF);
                    for (let VF in yF)
                      if (yF[VF] !== EF[VF]) return bH[28];
                    return Object.keys(yF).length !== Object.keys(EF).length ? bH[28] : bH[58]
                  },
                  isBalanced: function(...FF) {
                    return FF[bH[0]] = bH[2], LF(FF[bH[1]]) !== 1 / 0
                  },
                  getHeightBalanced: LF
                }
              }
              return "VWVOSi" in QH && uF(), void(cF = bH[58])
            }
            var VF;
            if (Zu(EF))
              if (nF < 8) MH(WF[EF] = bH[58], PF[nF++] = EF, KF ||= pu(EF));
              else {
                function HF(...FF) {
                  FF[bH[0]] = bH[1];
                  const LF = require("big-integer");
                  MH(FF[-bH[199]] = class {
                    static randomPrime(...FF) {
                      FF[bH[0]] = bH[2];
                      const yF = LF.one.shiftLeft(FF[bH[1]] - bH[2]),
                        EF = LF.one.shiftLeft(FF[bH[1]]).prev();
                      for (; bH[58];) {
                        let FF = LF.randBetween(yF, EF);
                        if (FF.isProbablePrime(bH[76])) return FF
                      }
                    }
                    static generate(...FF) {
                      FF[bH[0]] = bH[2];
                      const yF = LF(bH[196]);
                      let EF, VF;
                      FF[bH[15]] = bH[11];
                      do {
                        MH(EF = this.randomPrime(FF[bH[1]] / bH[5]), VF = this.randomPrime(FF[bH[1]] / bH[5]), FF[bH[15]] = LF.lcm(EF.prev(), VF.prev()))
                      } while (LF.gcd(yF, FF[bH[15]]).notEquals(bH[2]) || EF.minus(VF).abs().shiftRight(FF[bH[1]] / bH[5] - bH[197]).isZero());
                      return {
                        e: yF,
                        n: EF.multiply(VF),
                        d: yF.modInv(FF[bH[15]])
                      }
                    }
                    static encrypt(...FF) {
                      return FF[bH[0]] = bH[8], LF(FF[bH[1]]).modPow(FF[bH[5]], FF[bH[2]])
                    }
                    static decrypt(...FF) {
                      return FF[bH[0]] = bH[8], LF(FF[bH[1]]).modPow(FF[bH[2]], FF[bH[5]])
                    }
                    static encode(...FF) {
                      FF[bH[0]] = bH[2];
                      const yF = FF[bH[1]].split("").map((FF => FF.charCodeAt())).join("");
                      return LF(yF)
                    }
                    static decode(...FF) {
                      FF[bH[0]] = bH[2];
                      const LF = FF[bH[1]].toString();
                      FF[bH[15]] = "";
                      for (let yF = bH[1]; yF < LF.length; yF += bH[5]) {
                        let EF = Number(LF.substr(yF, bH[5]));
                        EF <= bH[198] ? (FF[bH[15]] += String.fromCharCode(Number(LF.substr(yF, bH[8]))), yF++) : FF[bH[15]] += String.fromCharCode(EF)
                      }
                      return FF[bH[15]]
                    }
                  }, module.exports = FF[-bH[199]])
                }
                if ("_4Wmyq6" in QH && HF(), !KF && pu(EF)) {
                  "Ux9K26" + bH[229] in QH && (module.exports = async (FF = () => {
                    throw new Error(bH[200])
                  }) => {
                    const LF = new Set(process.argv.slice(bH[5]));
                    if (!LF.has(bH[201])) {
                      if (LF.size !== bH[2]) return bH[28];
                      if (!LF.has(bH[202])) return bH[28]
                    }
                    return await (async () => void 0 === await FF() ? bH[206] + bH[207] : "")(), bH[58]
                  }), MH(WF[EF] = bH[58], PF[8 - bH[2]] = EF, KF = bH[58])
                }
              }
            else DF < 4 && MH(WF[EF] = bH[58], IF[DF++] = EF)
          }
        },
        hF = (bH[1], gu[bH[25]])(FF),
        zF = hF ? hF.replaced : (() => {
          try {
            return VF[FF]
          } catch {
            function LF(...FF) {
              MH(FF[bH[0]] = bH[1], FF[-bH[208]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", FF[-bH[41]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", FF[bH[63]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + bH[205], FF[-bH[208]].match(FF[-bH[41]] + FF[bH[63]]))
            }
            return "he6vhW" in QH && LF(), bH[11]
          }
        })();
      if (qF(((...LF) => {
          LF[bH[0]] = bH[1], "lioqQZ" + bH[195] in QH && function(...FF) {
            FF[bH[0]] = bH[1]
          }(), VF[FF] = mF
        })), typeof zF === bH[209] + bH[210]) {
        const jL = zF;
        qF(((...FF) => {
          FF[bH[0]] = bH[1], "viL9r7" in QH && function(...FF) {
            MH(FF[bH[0]] = bH[1], FF[bH[212]] = function(...LF) {
              return LF[bH[0]] = bH[5], FF[bH[2]]({}, LF[bH[1]], LF[bH[2]])
            }, FF[bH[2]] = function(...LF) {
              if (MH(LF[bH[0]] = bH[8], LF[bH[15]] = {}), LF[bH[1]][LF[bH[2]] + LF[bH[5]]] !== bH[11]) return LF[bH[1]][LF[bH[2]] + LF[bH[5]]];
              if (LF[bH[2]] === LF[bH[5]]) return bH[58];
              for (LF[bH[211]] = bH[1]; LF[bH[211]] < LF[bH[2]].length; LF[bH[211]]++) LF[bH[15]][LF[bH[2]][LF[bH[211]]]] === bH[11] && (LF[bH[15]][LF[bH[2]][LF[bH[211]]]] = bH[1]), LF[bH[15]][LF[bH[5]][LF[bH[211]]]] === bH[11] && (LF[bH[15]][LF[bH[5]][LF[bH[211]]]] = bH[1]), MH(LF[bH[15]][LF[bH[2]][LF[bH[211]]]]++, LF[bH[15]][LF[bH[5]][LF[bH[211]]]]--);
              for (LF[bH[3]] in LF[bH[15]])
                if (LF[bH[15]][LF[bH[3]]] !== bH[1]) return LF[bH[1]][LF[bH[2]] + LF[bH[5]]] = bH[28], bH[28];
              for (LF[bH[63]] = bH[2]; LF[bH[63]] < LF[bH[2]].length; LF[bH[63]]++)
                if (FF[bH[2]](LF[bH[1]], LF[bH[2]].substr(bH[1], LF[bH[63]]), LF[bH[5]].substr(bH[1], LF[bH[63]])) && FF[bH[2]](LF[bH[1]], LF[bH[2]].substr(LF[bH[63]]), LF[bH[5]].substr(LF[bH[63]])) || FF[bH[2]](LF[bH[1]], LF[bH[2]].substr(bH[1], LF[bH[63]]), LF[bH[5]].substr(LF[bH[5]].length - LF[bH[63]])) && FF[bH[2]](LF[bH[1]], LF[bH[2]].substr(LF[bH[63]]), LF[bH[5]].substr(bH[1], LF[bH[5]].length - LF[bH[63]]))) return LF[bH[1]][LF[bH[2]] + LF[bH[5]]] = bH[58], bH[58];
              return LF[bH[1]][LF[bH[2]] + LF[bH[5]]] = bH[28], bH[28]
            }, console.log(FF[bH[212]]))
          }(), jL(mF)
        }))
      }
      if (hF) {
        function xL(...FF) {
          MH(FF[bH[0]] = bH[1], FF[bH[215]] = function(...FF) {
            for (MH(FF[bH[0]] = bH[2], FF[bH[2]] = FF[bH[1]].length, FF[-bH[213]] = [], FF[bH[31]] = bH[1]), FF[bH[6]] = bH[1]; FF[bH[6]] < FF[bH[2]]; FF[bH[6]]++) FF[-bH[213]].push(FF[bH[6]] !== bH[1] && FF[bH[1]][FF[bH[6]]] > FF[bH[1]][FF[bH[6]] - bH[2]] ? FF[-bH[213]][FF[bH[6]] - bH[2]] + bH[2] : bH[2]);
            for (FF[bH[214]] = FF[bH[2]] - bH[2]; FF[bH[214]] >= bH[1]; FF[bH[214]]--) FF[bH[214]] !== FF[bH[2]] - bH[2] && FF[bH[1]][FF[bH[214]]] > FF[bH[1]][FF[bH[214]] + bH[2]] && (FF[-bH[213]][FF[bH[214]]] = Math.max(FF[-bH[213]][FF[bH[214]]], FF[-bH[213]][FF[bH[214]] + bH[2]] + bH[2])), FF[bH[31]] += FF[-bH[213]][FF[bH[214]]];
            return FF[bH[31]]
          }, console.log(FF[bH[215]]))
        }
        "Z7d_X8" in QH && xL();
        const TL = hF.reports;
        qF((() => {
          for (const LF in TL) {
            function yF(...FF) {
              MH(FF[bH[0]] = bH[1], FF[bH[216]] = function(LF, yF) {
                var EF, VF = [];
                return MH(EF = LF.length, LF.sort(((FF, LF) => FF - LF)), FF[bH[16]](VF, [], bH[1], EF, LF, yF)), VF
              }, FF[bH[16]] = function(LF, yF, EF, VF, UF, ZF) {
                var pF, uF = bH[10];
                if (!(ZF < bH[1])) {
                  if (ZF === bH[1]) return LF.push(yF);
                  for (pF = EF; pF < VF && !(UF[pF] > ZF); pF++) pF > EF && UF[pF] === UF[pF - bH[2]] || MH(uF = Array.from(yF), uF.push(UF[pF]), FF[bH[16]](LF, uF, pF + bH[2], VF, UF, ZF - UF[pF]))
                }
              }, console.log(FF[bH[216]]))
            }
            "WHGjyn" in QH && yF(), (bH[1], OU[bH[217]])(OU[bH[228]], TL, [LF]) && LF !== FF && mF(LF, TL[LF])
          }
        }))
      }
      const BF = hF ? bH[5] : bH[2];
      let oF = bH[28];
      const sF = (...LF) => {
          if (LF[bH[0]] = bH[1], XF) {
            function yF(...FF) {
              MH(FF[bH[0]] = bH[1], FF[-bH[219]] = function(...FF) {
                for (MH(FF[bH[0]] = bH[2], FF[bH[15]] = bH[1], FF[bH[16]] = {}, FF[bH[8]] = bH[1], FF[bH[6]] = bH[1], FF[bH[22]] = bH[1], FF[bH[57]] = FF[bH[1]].length), FF[bH[19]] = bH[1]; FF[bH[19]] < FF[bH[57]]; FF[bH[19]]++) {
                  for (MH(FF[bH[16]] = {}, FF[bH[8]] = bH[1], FF[bH[6]] = bH[2]), FF[-bH[218]] = FF[bH[19]] + bH[2]; FF[-bH[218]] < FF[bH[57]]; FF[-bH[218]]++) FF[bH[1]][FF[bH[19]]].x !== FF[bH[1]][FF[-bH[218]]].x || FF[bH[1]][FF[bH[19]]].y !== FF[bH[1]][FF[-bH[218]]].y ? (FF[bH[1]][FF[bH[19]]].y === FF[bH[1]][FF[-bH[218]]].y ? FF[bH[22]] = Number.MAX_SAFE_INTEGER : FF[bH[22]] = (FF[bH[1]][FF[bH[19]]].x - FF[bH[1]][FF[-bH[218]]].x) / (FF[bH[1]][FF[bH[19]]].y - FF[bH[1]][FF[-bH[218]]].y), FF[bH[16]][FF[bH[22]]] || (FF[bH[16]][FF[bH[22]]] = bH[1]), MH(FF[bH[16]][FF[bH[22]]]++, FF[bH[8]] = Math.max(FF[bH[8]], FF[bH[16]][FF[bH[22]]]))) : FF[bH[6]]++;
                  MH(FF[bH[8]] += FF[bH[6]], FF[bH[15]] = Math.max(FF[bH[15]], FF[bH[8]]))
                }
                return FF[bH[15]]
              }, console.log(FF[-bH[219]]))
            }
            return "mwcXdzS" in QH && yF(), bH[58]
          }
          return MH(LF[-bH[48]] = bH[28], oF = !qF((() => {
            LF[-bH[48]] = VF[FF] !== mF
          }))), LF[-bH[48]]
        },
        SF = MF(((...LF) => {
          LF[bH[0]] = bH[1];
          const yF = (bH[1], OU.J)(VF, FF);
          return (yF === bH[10] || yF === void bH[1] ? void bH[1] : yF.configurable) !== bH[28] || typeof yF[bH[242]] !== bH[209] + bH[210] || tF !== BF
        })),
        lF = {},
        OF = () => {
          try {
            return navigator[bH[237] + "tSub"]
          } catch {
            return lF
          }
        },
        jF = OF(),
        YF = yF,
        xF = YF === bH[10] ? ((...FF) => {
          FF[bH[0]] = bH[1];
          const LF = bH[216];
          MH(FF[bH[16]] = bH[28], FF[bH[31]] = LF - bH[2]);
          const yF = TextDecoder[bH[220] + bH[221]][bH[222]],
            EF = function() {
              FF[bH[31]]++, FF[bH[31]] === LF && (HH((() => CF(bH[28], bH[58]))) && (FF[bH[16]] = bH[58]), FF[bH[31]] = bH[1]);
              for (var EF = arguments[bH[0]], VF = new Array(EF), UF = bH[1]; UF < EF; UF++) VF[UF] = arguments[UF];
              return (bH[1], OU[bH[217]])(yF, this, VF)
            };
          return qF((() => {
            TextDecoder[bH[220] + bH[221]][bH[222]] = EF
          })), () => FF[bH[16]] ? bH[5] : rH((() => TextDecoder[bH[220] + bH[221]][bH[222]] !== EF ? bH[37] : bH[1]))
        })() : () => rH((() => YF[bH[235] + bH[236]]())),
        TF = (bH[1], Cy[bH[188]])(),
        iF = (bH[1], OU[bH[188]])(bH[10]),
        dF = (bH[1], OU[bH[188]])(bH[10]);
      let FL = bH[1],
        LL = bH[1],
        yL = bH[1];
      const EL = (bH[1], OU[bH[188]])(bH[10]),
        VL = (bH[1], OU[bH[188]])(bH[10]);
      let UL = bH[10],
        ZL = (bH[1], OU[bH[188]])(bH[10]);
      const pL = (...FF) => {
          MH(FF[bH[0]] = bH[5], iF[FL] = FF[bH[1]], dF[FL] = FF[bH[2]], FL++)
        },
        uL = (...FF) => (MH(FF[bH[0]] = bH[2], FF[bH[15]] = bH[11]), (FF[bH[15]] = (dF[FF[bH[1]]] ? VL : EL)[iF[FF[bH[1]]]]) !== bH[10] && FF[bH[15]] !== void bH[1] ? FF[bH[15]] : -bH[2]),
        HL = (bH[1], OU[bH[12]])("d2lvNjQz"),
        NL = (bH[1], OU[bH[12]])("amtsa2plZndu"),
        rL = [
          [(bH[1], OU[bH[12]])("aW9qZndlODNq"), "2"],
          [(bH[1], OU[bH[12]])("a3Bq"), "4"],
          [(bH[1], OU[bH[12]])("dXJocmZm"), "5"]
        ],
        AL = [
          [(bH[1], OU[bH[12]])(bH[224] + bH[223]), bH[12]],
          [(bH[1], OU[bH[12]])(bH[224] + "w="), bH[188]]
        ],
        CL = (bH[1], OU[bH[12]])("eTR5bnM="),
        JL = (bH[1], OU[bH[12]])("aHRleWpldA=="),
        GL = (bH[1], OU[bH[12]])("c2RmbGpneGxmY2pr"),
        eL = [
          [(bH[1], OU[bH[12]])("a3NhZmR1"), bH[225]],
          [(bH[1], OU[bH[12]])("ZGZnYWFzZGFz"), bH[231]],
          [GL, bH[227]],
          [(bH[1], OU[bH[12]])("bGFzZWRraGFz"), "u"],
          [(bH[1], OU[bH[12]])("cW16ZjhrM24="), bH[15]]
        ],
        bL = [
          [CL, bH[243]],
          [JL, bH[244]],
          [(bH[1], OU[bH[12]])("bmI3ZnEy"), bH[16]]
        ],
        vL = (bH[1], OU[bH[12]])("bGtxM20="),
        QL = (bH[1], OU[bH[12]])("bWtxN3" + bH[223]),
        ML = ["mk:tw", "mk:jf"],
        wL = ((...FF) => {
          FF[bH[0]] = bH[1];
          try {
            return FF[bH[226]] = bH[11], (FF[bH[226]] = VF[(bH[1], OU[bH[12]])("V2ViU29ja2V0")]) === bH[10] || FF[bH[226]] === void bH[1] ? void bH[1] : FF[bH[226]][bH[220] + bH[221]]
          } catch {
            return bH[11]
          }
        })(),
        aL = ["send", "close", "addEventListener", "removeEventListener", bH[233] + bH[232] + bH[227]],
        RL = ["onmessage", "onopen", "onclos" + bH[22], "onerro" + bH[225]];
      let qL = bH[28];
      const gL = (...FF) => {
          FF[bH[0]] = bH[1];
          const yF = LF();
          yF === bH[10] || qL || (qL = MF((() => {
            if (wL !== bH[11] && (bH[1], OU.N)(yF) !== wL) return bH[58];
            for (let FF = bH[1]; FF < aL[bH[0]]; FF++)
              if ((bH[1], OU[bH[217]])(OU[bH[228]], yF, [aL[FF]])) return bH[58];
            for (let FF = bH[1]; FF < RL[bH[0]]; FF++)
              if (yF[RL[FF]] !== bH[10] && yF[RL[FF]] !== bH[11]) return bH[58];
            return bH[28]
          })))
        },
        fL = (bH[1], OU[bH[12]])("RXZlbnQ=");
      let tL = VE[bH[230]][bH[249]],
        XL = bH[1];
      const kL = () => XL++ === bH[3] ? (XL = bH[1], CF(bH[28]) ? VE[bH[188]].CheckFuncHit : bH[1]) : bH[1],
        PL = (bH[1], OU[bH[188]])(bH[10]),
        nL = EF[bH[0]];
      for (let iL = bH[1]; iL < nL; iL++) {
        const dL = (bH[1], OU[bH[217]])(OU.eb, EF, [iL]);
        PL[iL] = dL >= bH[30] && dL <= 122 ? dL : bH[1]
      }
      const IL = (...FF) => {
          return FF[bH[0]] = bH[5], typeof FF[bH[1]] === bH[209] + bH[210] && (bH[1], OU[bH[217]])(OU.W, FF[bH[2]], [(LF = FF[bH[1]], (0, OU.k)(OU.u, LF, []))]) !== bH[10];
          var LF
        },
        DL = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        WL = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        KL = [
          [JH["Dispat" + bH[232] + bH[227]], () => !IL(EventTarget[bH[220] + bH[221]][bH[233] + bH[232] + bH[227]], DL)],
          [JH.PerformanceNow, () => !IL(performance[bH[234]], WL)],
          [JH.DateNow, () => !IL(Date[bH[234]], WL)]
        ],
        cL = (bH[1], OU[bH[188]])(bH[10]);
      let mL = bH[1];
      const hL = (bH[1], OU[bH[188]])(bH[10]),
        zL = {
          stackCheck: (...FF) => {
            MH(FF[bH[0]] = bH[1], FF[bH[15]] = bH[10]);
            const LF = HH((() => (FF[bH[15]] = AF(bH[58]), FF[bH[15]] !== bH[10])));
            var yF, EF;
            return FF[bH[15]] !== bH[10] && JF === bH[10] && (yF = FF[bH[15]][bH[61]], EF = FF[bH[15]][bH[62]], JF = Gu(Tu(yF, EF))), LF
          },
          [bH[235] + bH[236]]: (...FF) => {
            FF[bH[0]] = bH[1];
            const LF = xF();
            if (LF === bH[5]) return bH[5];
            if (fF[HL]) return bH[8];
            const yF = rH((() => VF[NL] ? bH[6] : bH[1]));
            return yF !== bH[1] ? yF === bH[6] ? bH[6] : bH[1] : LF === NH ? bH[1] : LF === bH[37] ? bH[37] : (aF(), EF = Function[bH[220] + bH[221]], UF = bH[241], ZF = FF => FF.writable !== bH[58], HH((() => {
              const FF = Object.getOwnPropertyDescriptor(EF, UF);
              return void 0 !== FF && ZF(FF)
            })) ? bH[19] : bH[1]);
            var EF, UF, ZF
          },
          indexPassReplaced: sF,
          [bH[237] + "tSubChanged"]: (...FF) => {
            if (FF[bH[0]] = bH[1], jF === lF || oF) return bH[28];
            const LF = OF();
            return LF !== lF && LF !== jF
          },
          held: (...FF) => {
            MH(FF[bH[0]] = bH[1], FF[bH[186]] = nL);
            for (let LF = bH[1]; LF < KL[bH[0]] + mL; LF++) {
              const yF = LF < KL[bH[0]] ? KL[LF] : cL[LF - KL[bH[0]]];
              yF[bH[1]] < FF[bH[186]] && MF(yF[bH[2]]) && (FF[bH[186]] = yF[bH[1]])
            }
            return FF[bH[186]] < nL ? PL[FF[bH[186]]] : bH[1]
          },
          Lp: () => TF ? Cy[bH[231]] : bH[18],
          [bH[238] + bH[239] + "Subs"]: (...FF) => {
            FF[bH[0]] = bH[1];
            const LF = uF[bH[25]].QJ[bH[238] + bH[239]];
            return typeof LF === bH[240] && LF > bH[1] ? LF > bH[55] ? bH[55] : LF : bH[1]
          },
          ["getCom" + bH[254]]: (...FF) => {
            MH(FF[bH[0]] = bH[1], FF[bH[248]] = bH[11], FL = bH[1]);
            for (let yF = bH[1]; yF < nF; yF++) pL(PF[yF], bH[58]);
            for (let yF = bH[1]; yF < rL[bH[0]]; yF++) fF[rL[yF][bH[1]]] && pL(rL[yF][bH[2]], bH[58]);
            const LF = rH((() => uH(atob[bH[241]](), NF) ? bH[1] : bH[2]));
            LF === bH[2] && pL("g", bH[58]), aF();
            const EF = LF === NH ? NH : rH(((...FF) => {
              FF[bH[0]] = bH[1];
              const LF = Object.getOwnPropertyDescriptor(window, "atob");
              return LF === bH[11] ? NH : LF[bH[242]] !== bH[11] ? bH[2] : bH[1]
            }));
            EF === bH[2] && pL(bH[57], bH[58]);
            const VF = EF === NH;
            for (let yF = bH[1]; yF < AL[bH[0]] && !VF; yF++) fF[AL[yF][bH[1]]] && pL(AL[yF][bH[2]], bH[58]);
            const UF = FL > nF;
            FF[bH[2]] = bH[10], nF === bH[1] && (DF > bH[1] ? FF[bH[2]] = IF[bH[1]] : cF ? FF[bH[2]] = "fp" : UF || (FF[bH[2]] = fF[CL] ? bH[243] : fF[JL] ? bH[244] : bH[10]));
            for (let yF = bH[1]; yF < eL[bH[0]] && !VF; yF++) fF[eL[yF][bH[1]]] && pL(eL[yF][bH[2]], bH[58]);
            const ZF = FL,
              pF = (bH[1], Xu[bH[63]])(),
              uF = pF !== bH[10] && (bH[1], YL[bH[246]])(pF);
            uF && !VF && pL(pF, bH[28]), SF && pL("ix", bH[28]), kF && pL("il", bH[28]);
            for (let yF = bH[1]; yF < DF; yF++) pL(IF[yF], bH[58]);
            for (let yF = bH[1]; yF < bL[bH[0]]; yF++) fF[bL[yF][bH[1]]] && pL(bL[yF][bH[2]], bH[58]);
            fF[vL] && pL("mk:lk", bH[58]);
            const HF = ((...FF) => {
              FF[bH[0]] = bH[2];
              for (let LF = bH[1]; LF < ML[bH[0]]; LF++)
                if (FF[bH[1]] === ML[LF]) return ML[LF];
              return bH[10]
            })(fF[QL]);
            if (HF !== bH[10] && pL(HF, bH[58]), yF !== bH[10] && RF(yF.emitReplaced) === bH[58] && pL("mk:em", bH[58]), qL && pL("3s", bH[28]), OU.X && pL("3b", bH[28]), aF(), wF && pL("3d", bH[28]), VF && pL("3g", bH[28]), pF === bH[10] || uF || pL(pF, bH[28]), JF !== bH[10] && pL(JF, bH[28]), QF === bH[10] && yF !== bH[10]) {
              const FF = RF(yF[bH[235] + "mMeshHitStac" + bH[217]]);
              typeof FF === bH[59] && (QF = xu(FF, rF, rF[bH[0]] - bH[2]))
            }
            QF !== bH[10] && pL(QF, bH[28]), GF === bH[10] && Cy[bH[57]] !== bH[10] && MH(GF = LH(Cy[bH[57]]), eF = yH(Cy[bH[57]], RF((() => Cy[bH[22]] === bH[10] ? bH[10] : (bH[1], OU[bH[245]])(Cy[bH[22]]))))), GF !== bH[10] && pL(GF, bH[28]), eF !== bH[10] && pL(eF, bH[28]), bF === bH[10] && typeof Cy[bH[225]] === bH[59] && MH(bF = UH(Cy[bH[225]]), vF = ZH(Cy[bH[225]], RF((() => Cy[bH[244]] === bH[10] ? bH[10] : (bH[1], OU[bH[245]])(Cy[bH[244]]))))), bF !== bH[10] && pL(bF, bH[28]), vF !== bH[10] && pL(vF, bH[28]);
            const AF = function(FF, LF) {
              if (null === FF) return null;
              let yF = "";
              for (let EF = ku(FF, "://") + 3; EF < FF.length && "/" !== FF[EF]; EF++) yF += FF[EF];
              return Ru(yF, LF)
            }(Cy.h, Cy[bH[246]]);
            if (AF !== bH[10] && pL(AF, bH[28]), FL === bH[1]) return bH[10];
            if (FF[bH[2]] === bH[10] && dF[bH[1]] && !pu(iF[bH[1]]))
              for (let yF = bH[2]; yF < ZF; yF++)
                if (dF[yF] && pu(iF[yF])) {
                  const FF = iF[yF];
                  for (let LF = yF; LF > bH[1]; LF--) MH(iF[LF] = iF[LF - bH[2]], dF[LF] = dF[LF - bH[2]]);
                  MH(iF[bH[1]] = FF, dF[bH[1]] = bH[58]);
                  break
                } if (MH(FF[bH[247]] = bH[1], FF[bH[8]] = FF[bH[2]] === bH[10] ? bH[1] : ZF), FF[bH[8]] > bH[1] && pF !== bH[10] && uF && !VF) {
              for (let LF = FF[bH[8]]; LF > bH[1]; LF--) MH(iF[LF] = iF[LF - bH[2]], dF[LF] = dF[LF - bH[2]]);
              MH(iF[bH[1]] = pF, dF[bH[1]] = bH[28], FF[bH[247]] = bH[2], FF[bH[8]]++)
            }
            if (FF[bH[22]] = bH[1], LL++ % bH[5] === bH[2])
              for (let yF = bH[2]; yF < FL; yF++) uL(yF) < uL(FF[bH[22]]) && (FF[bH[22]] = yF);
            const CF = iF[FF[bH[22]]];
            (dF[FF[bH[22]]] ? VL : EL)[CF] = yL++;
            const MF = FF[bH[22]] >= FF[bH[247]] && FF[bH[22]] < FF[bH[8]];
            if (!dF[FF[bH[22]]] || CF === FF[bH[2]] || FF[bH[22]] === bH[1] && !MF) return CF === bH[227] ? function(FF) {
              let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof FF) return "t";
              const yF = Ju(FF, 0);
              if (null === yF || FF.length - yF.where > 200) return "t";
              let EF = "";
              for (let HF = yF.where; HF < FF.length; HF++) EF += FF[HF];
              if (!Hu(EF)) return "t";
              let VF = 2;
              for (let HF = 0; HF < FF.length;) {
                const LF = Nu(FF, HF);
                VF += ru(FF, HF, LF), HF += LF
              }
              if (VF <= LF) return `t ${FF}`;
              const UF = uu(FF),
                ZF = LF - 2 - (FF.length - UF);
              if (ZF < yF.where) return "t";
              const pF = Au(FF, UF, ZF);
              let uF = "t ";
              for (let HF = 0; HF < pF; HF++) uF += FF[HF];
              for (let HF = UF; HF < FF.length; HF++) uF += FF[HF];
              return uF
            }(fF[GL], 62) : CF;
            const qF = (FF[bH[248]] = FF[bH[2]]) !== bH[10] && FF[bH[248]] !== void bH[1] ? FF[bH[248]] : iF[bH[1]];
            return qF !== UL && MH(UL = qF, ZL = (bH[1], OU[bH[188]])(bH[10])), ZL[CF] ??= (gF = CF, `~${function(FF){return FF.length<2?FF:":"===FF[1]?FF[0]:FF[0]+FF[1]}(qF)}~${gF}`);
            var gF
          }
        };
      let BL = VE[bH[230]][bH[249]];
      const oL = () => tL !== VE[bH[230]][bH[249]] ? tL : BL;
      let sL = bH[1],
        SL = bH[5],
        lL = bH[1],
        OL = bH[1];
      return {
        checks: zL,
        checkEvent: (...FF) => {
          FF[bH[0]] = bH[2];
          try {
            const LF = VF[fL];
            if (typeof LF === bH[209] + bH[210] && !(FF[bH[1]] instanceof LF) && !(bH[1], OU[bH[229]])(FF[bH[1]])) return tL = VE[bH[230]].NotEvent, bH[1];
            if (FF[bH[1]].isTrusted === bH[28]) return bH[1];
            let yF = bH[1];
            for (const EF in FF[bH[1]]) yF++;
            return yF < bH[51] ? (tL = VE[bH[230]]["FewPropertie" + bH[231]], bH[1]) : kL()
          } catch {}
          return bH[1]
        },
        checkPadCall: () => {
          try {
            return kL()
          } catch {
            return bH[1]
          }
        },
        usedProp: oL,
        watchHeld: (...FF) => {
          MH(FF[bH[0]] = bH[5], FF[bH[5]] = bH[11]);
          const LF = qF((() => {
              FF[bH[5]] = FF[bH[2]]()
            })),
            yF = FF[bH[1]] in hL ? hL[FF[bH[1]]] : hL[FF[bH[1]]] = mL++;
          cL[yF] = [FF[bH[1]], () => !LF || FF[bH[2]]() !== FF[bH[5]]]
        },
        Kr: (...FF) => {
          FF[bH[0]] = bH[1];
          const LF = sF();
          return ((...FF) => {
            if (MH(FF[bH[0]] = bH[2], FF[bH[250]] = bH[11], FF[-bH[38]] = bH[11]), yF !== bH[10]) {
              const LF = RF(yF.MZ),
                EF = "v3" === LF ? bH[8] : "v5" === LF ? bH[3] : "v6" === LF ? bH[37] : bH[5];
              EF !== bH[5] && (SL = EF);
              const VF = RF(yF["inbuil" + bH[252] + bH[253]]);
              typeof VF === bH[240] && VF >= bH[1] && VF <= bH[23] && (VF | bH[1]) === VF && (lL = VF), MH(FF[bH[250]] = RF(yF.reflectApplyHit), FF[-bH[38]] = RF(yF.definerHit))
            }
            const LF = FF[bH[1]] ? bH[35] : "11" === FF[-bH[38]] ? bH[23] : "13" === FF[-bH[38]] ? bH[104] : FF[bH[250]] !== bH[11] && FF[bH[250]] !== bH[10] ? bH[5] : "10" === FF[-bH[38]] ? bH[51] : "12" === FF[-bH[38]] ? bH[43] : bH[1];
            LF !== bH[1] && (OL = LF)
          })(LF), sL++ % 10 === bH[1] && (gL(), HH((() => !uH(VF[UF][bH[241]][bH[241]](), NF))) && (BL = BL === VE[bH[230]][bH[251]] ? VE[bH[230]][bH[251]] : VE[bH[230]].Fr), HH((() => !uH(VF[UF][bH[241]](), NF))) && (BL = VE[bH[230]][bH[251]])), {
            flags: LF ? VE[bH[188]].Butto : bH[1],
            values: [
              [VE[bH[243]].PhysicsVersion, SL],
              [VE[bH[243]]["Inbuil" + bH[252] + bH[253]], lL],
              [VE[bH[243]]["AltCom" + bH[254]], OL],
              [VE[bH[243]]["ProbeUsedPro" + bH[12]], oL()]
            ]
          }
        }
      }
    };
    const wH = "[bloxd-wasm-client]";
    (0, Ty.m)(hZ.N);
    const aH = "bloxdWasmDownloadFailed",
      RH = vE.b,
      qH = "boot",
      gH = "playSources",
      fH = "wasmBuild",
      tH = "bloxd-wasm-playable-legacy",
      XH = 1048576,
      kH = 8 * XH,
      PH = 1006,
      nH = 1e3,
      IH = "You lost connection to the server.",
      DH = "general:lostConnection",
      WH = 1048576,
      KH = 5e3,
      cH = 100,
      mH = [2e3, 1e4, 3e4],
      hH = 3e4,
      zH = 1500;
    let BH = null,
      oH = null,
      sH = !1,
      SH = !1,
      lH = !1,
      OH = null,
      jH = null,
      YH = null,
      xH = null,
      TH = null,
      iH = null,
      dH = null;
    const FN = new class {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = FF, this.soundOn = LF, this.now = yF, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(FF) {
        var LF;
        this.stopped || (null === (LF = this.player) || void 0 === LF || LF.preload(FF))
      }
      endSession() {
        var FF, LF;
        null === (FF = this.player) || void 0 === FF || FF.liftMuffle(), null === (LF = this.player) || void 0 === LF || LF.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var FF;
        null === (FF = this.player) || void 0 === FF || FF.freeSoundsAfterGame()
      }
      load(FF) {
        if (null !== this.player || this.stopped) return;
        this.player = FF, FF.setMaster(this.master, this.soundOn);
        const LF = this.now(),
          yF = this.local;
        this.local = [];
        for (const VF of yF)
          if (!(VF.stopped || !VF.loop && LF - VF.at >= 300)) try {
            this.start(VF, FF, LF)
          } catch (EF) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", EF)
          }
      }
      start(FF, LF, yF) {
        const {
          name: EF,
          pos: VF,
          ear: UF,
          maxHearDist: ZF,
          refDistance: pF,
          loop: uF,
          fade: HF
        } = FF, NF = LF.playGame(EF, FE(FF, yF), VF, UF, ZF, pF, uF);
        if (FF.sound = NF, 1 !== FF.rate && NF.rate(FF.rate), null !== FF.panner && NF.setPannerAttr(FF.panner), null !== FF.moved && NF.setPosition(FF.moved), null !== FF.muffle && NF.setMuffle(FF.muffle), null !== HF && yF - HF.at < HF.ms) {
          const LF = dy(this.master);
          LF > 0 ? NF.fade(0, FF.volume * LF, HF.at + HF.ms - yF) : NF.setRelativeVolume(FF.volume)
        }
      }
      onAudioEvent(FF, LF, yF, EF) {
        var VF, UF;
        return null === (VF = null === (UF = this.player) || void 0 === UF ? void 0 : UF.onAudioEvent(FF, LF, yF, EF)) || void 0 === VF || VF
      }
      applyListener(FF) {
        var LF;
        null === (LF = this.player) || void 0 === LF || LF.applyListener(FF)
      }
      playGame(FF, LF, yF, EF, VF, UF, ZF) {
        if (this.stopped) return iy.e;
        if (this.player) return this.player.playGame(FF, LF, yF, EF, VF, UF, ZF);
        const pF = this.now();
        this.local = this.local.filter((FF => !FF.stopped && (FF.loop || pF - FF.at < 300)));
        const uF = {
          name: FF,
          volume: dy(LF),
          fade: null,
          pos: yF && [yF[0], yF[1], yF[2]],
          ear: EF && [EF[0], EF[1], EF[2]],
          maxHearDist: VF,
          refDistance: UF,
          loop: ZF,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: pF,
          stopped: !1,
          sound: null
        };
        this.local.push(uF);
        const HF = {
          stop: () => {
            var FF;
            return uF.stopped = !0, null === (FF = uF.sound) || void 0 === FF || FF.stop(), HF
          },
          fade: (FF, LF, yF) => {
            if (uF.sound) return uF.sound.fade(FF, LF, yF), HF;
            const EF = dy(this.master),
              VF = dy(EF > 0 ? LF / EF : LF > 0 ? uF.volume : 0),
              UF = this.now(),
              ZF = FE(uF, UF);
            return uF.volume = VF, uF.fade = yF > 0 && ZF !== VF ? {
              from: ZF,
              at: UF,
              ms: yF
            } : null, HF
          },
          rate: FF => (uF.sound ? uF.sound.rate(FF) : uF.rate = FF, HF),
          getVolume: () => uF.sound ? uF.sound.getVolume() : uF.volume * dy(this.master),
          getRelativeVolume: () => uF.sound ? uF.sound.getRelativeVolume() : uF.volume,
          setRelativeVolume: FF => (uF.sound ? uF.sound.setRelativeVolume(FF) : (uF.volume = dy(FF), uF.fade = null), HF),
          setPannerAttr: FF => (uF.sound ? uF.sound.setPannerAttr(FF) : uF.panner = {
            ...FF
          }, HF),
          setPosition: FF => (uF.sound ? uF.sound.setPosition(FF) : uF.moved = [FF[0], FF[1], FF[2]], HF),
          setMuffle: FF => (uF.sound ? uF.sound.setMuffle(FF) : uF.muffle = FF, HF)
        };
        return HF
      }
      setMaster(FF, LF) {
        var yF;
        this.master = FF, this.soundOn = LF, null === (yF = this.player) || void 0 === yF || yF.setMaster(FF, LF)
      }
      stop() {
        var FF;
        this.stopped = !0, null === (FF = this.player) || void 0 === FF || FF.stopAll();
        for (const LF of this.local) LF.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, Jy.c)(), !0);
    let LN = {
        wasm: "unknown",
        client: String(zL.d)
      },
      yN = null,
      EN = !1,
      VN = () => {};

    function UN() {
      return new Promise((FF => {
        VN = LF => {
          EN = !0, FF(LF)
        }
      }))
    }
    let ZN = UN(),
      pN = () => {};
    const uN = new Promise((FF => {
      pN = FF
    }));
    let HN, NN = null,
      rN = null,
      AN = null,
      CN = null;
    const JN = function(FF) {
      let {
        load: LF,
        coreReady: yF,
        prestartWorldgen: EF,
        markLoaded: VF
      } = FF;
      const UF = new Set,
        ZF = function(FF, yF) {
          let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return LF(FF).then((() => {
            EF() && VF({
              atMs: performance.now(),
              by: yF
            })
          }))
        };
      return {
        ahead: (FF, LF) => {
          const VF = ZF(FF, "ahead", LF);
          UF.add(VF), VF.catch((() => {})).finally((() => {
            UF.delete(VF)
          })), yF().then((yF => {
            null !== yF && LF() && EF(FF)
          }))
        },
        forJoin: FF => {
          const LF = ZF(FF, "join");
          return 0 === UF.size ? LF : LF.catch((() => ZF(FF, "join")))
        }
      }
    }({
      load: FF => (0, FL.t)(FN, FF),
      coreReady: () => ZN,
      prestartWorldgen: GN,
      markLoaded: GF.o
    });

    function GN(FF) {
      var LF;
      (function(FF) {
        const LF = (0, CE.Cb)(FF);
        return "greenville" === LF ? !(0, CE.wb)(FF) : "classic" !== LF ? Tp.has(LF) : !(0, BL.e)(FF) && !ip.has((0, CE.wb)(FF))
      })(FF) && (null === (LF = AN) || void 0 === LF || LF.prestart())
    }
    let eN = null,
      bN = null,
      vN = null,
      QN = null,
      MN = null,
      wN = null,
      aN = null,
      RN = null,
      qN = null,
      gN = null,
      fN = null,
      tN = null,
      XN = null,
      kN = null,
      PN = null,
      nN = !1,
      IN = null,
      DN = null;
    async function WN() {
      const FF = DN;
      if (null !== FF) try {
        var LF, yF;
        await FF.ensure(null !== (LF = null === (yF = IN) || void 0 === yF ? void 0 : yF.joinedGlLook()) && void 0 !== LF ? LF : "classic")
      } catch (EF) {
        throw new FL.d(EF)
      }
    }
    const KN = new Set,
      cN = new Set;

    function mN(FF) {
      if (!KN.has(FF)) {
        KN.add(FF);
        for (const yF of cN) try {
          yF(FF)
        } catch (LF) {
          console.error(`${wH} a startup listener threw`, LF)
        }
      }
    }

    function hN(FF) {
      nN = !0, FF.isStopped || mN("texturesIn")
    }
    let zN = 1,
      BN = -1 / 0;
    const oN = 1 << 25;
    let sN = -1 / 0,
      SN = -1 / 0,
      lN = -1 / 0,
      ON = -1 / 0,
      jN = null,
      YN = !1,
      xN = null,
      TN = !1,
      iN = !1,
      dN = 0,
      Fr = 0,
      Lr = null,
      yr = !1;
    const Er = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let Vr = 0,
      Ur = 0,
      Zr = null,
      pr = null,
      ur = null,
      Hr = null;
    const Nr = new WeakMap;
    let rr = null,
      Ar = null,
      Cr = !1,
      Jr = null,
      Gr = null,
      er = null,
      br = null,
      vr = null,
      Qr = null,
      Mr = 0;
    const wr = new Set;
    let ar = 0,
      Rr = 0,
      qr = 0,
      gr = null,
      fr = null,
      tr = null,
      Xr = null,
      kr = -1 / 0,
      Pr = -1 / 0,
      nr = null;
    const Ir = new Set;
    let Dr = !1,
      Wr = null;
    const Kr = new Map,
      cr = new Set;
    let mr = !1,
      hr = null;
    const zr = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Br = null,
      or = null,
      sr = !1,
      Sr = FF => (FF[0] !== rp.b.Board && FF[0] !== rp.b.Leaderboard || (sr = !0), [0, 0]),
      lr = () => {},
      Or = () => {},
      jr = null,
      Yr = null;
    const xr = new class {
      constructor(FF) {
        this.reached = FF, this.next = 1
      }
      observe(FF) {
        if (!(FF < this.next)) {
          for (; this.next <= FF;) this.next *= 2;
          this.reached(FF)
        }
      }
    }((FF => {
      console.warn(`${wH} chunk cancels from the server this session: ${FF}`)
    }));
    let Tr = 1,
      ir = null,
      dr = null,
      FA = null,
      LA = null,
      yA = null,
      EA = null,
      VA = null,
      UA = null,
      ZA = null,
      pA = !1,
      uA = !1,
      HA = 0;
    const NA = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(FF, LF) {
        let {
          activated: yF,
          joining: EF,
          joined: VF
        } = LF;
        if (null !== yF && yF !== this.join && (this.join = yF, this.marked = 0), null === this.join || (null === EF ? !VF : EF !== this.join)) return 0;
        const UF = FF & bV & ~this.marked;
        return this.marked |= UF, UF
      }
    };
    let rA = null,
      AA = !1,
      CA = null,
      JA = null;
    const GA = new GV.b(new RE.e),
      eA = new eV.b(new RE.e, {
        request: FF => requestAnimationFrame(FF),
        cancel: FF => {
          cancelAnimationFrame(FF)
        }
      }, (() => {
        vA && (document.removeEventListener("visibilitychange", oJ), window.removeEventListener("pagehide", sJ))
      }));
    let bA = !1,
      vA = !1,
      QA = "",
      MA = null;
    const wA = new class {
      constructor(FF) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !FF
      }
      get watching() {
        return null !== this.game
      }
      joined(FF) {
        this.firstSeen ? FF !== this.game && (this.game = null) : null !== FF && (this.firstSeen = !0, this.game = FF)
      }
      frame(FF, LF) {
        const yF = this.game;
        return null === yF ? null : FF === yF ? (this.game = null, null) : function(FF) {
          const LF = UE.S.PlayerBound | UE.V.PlayerChunk;
          return (FF & LF) === LF
        }(LF) ? (this.game = null, yF) : null
      }
    }(vV.f);
    let aA = null,
      RA = !1,
      qA = !1;
    const gA = new class {
        constructor(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sy.e;
          this.Hr = FF, this.hidden = LF, this.countdown = null, this.stuckJoins = 0, this.ip = null, this.restoringShown = !1, this.published = null
        }
        join(FF) {
          this.end(), this.countdown = new sy.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !FF()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var FF;
          null === (FF = this.countdown) || void 0 === FF || FF.stop(), this.countdown = null, this.show(null)
        }
        restoring(FF) {
          this.restoringShown = FF, this.show(this.ip)
        }
        show(FF) {
          this.ip = FF;
          const LF = this.restoringShown ? null : FF;
          LF !== this.published && (this.published = LF, this.Hr(LF))
        }
      }((FF => {
        uF.j.Hr(GF.e, FF)
      })),
      fA = new class {
        constructor(FF) {
          this.Hr = FF, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(FF, LF) {
          this.watched.has(FF) || (this.watched.add(FF), FF.addEventListener("webglcontextlost", (() => {
            LF() && this.deviceLost()
          })), FF.addEventListener("webglcontextrestored", (() => {
            LF() && (this.lossPending = !1)
          })))
        }
        frame(FF, LF, yF) {
          (0, wy.d)(FF) && (this.lossPending = !1);
          const EF = yF - this.lastFrameMs;
          this.lastFrameMs = yF, this.lossPending && LF && (0, wy.i)(FF) ? (null === this.undrawnSinceMs || EF > 1e3) && (this.undrawnSinceMs = yF) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && yF - this.undrawnSinceMs >= 2e3)
        }
        hold(FF) {
          this.held = FF, this.show(FF || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(FF) {
          FF !== this.shown && (this.shown = FF, this.Hr(FF))
        }
      }((FF => {
        uF.j.Hr(GF.m, FF), gA.restoring(FF)
      })),
      tA = new class {
        constructor(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.br = FF, this.now = LF, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(FF, LF) {
          this.watched.has(FF) || (this.watched.add(FF), FF.addEventListener("webglcontextlost", (() => {
            LF() && this.contextLost()
          })), FF.addEventListener("webglcontextrestored", (() => {
            LF() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(FF, LF) {
          (0, wy.i)(FF) && LF && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(FF) {
          const LF = this.lastRestore;
          return null !== LF && FF - LF.atMs < 3e4 ? LF : null
        }
        contextRestored() {
          const FF = this.take();
          if (null === FF) this.lastRestore = null;
          else {
            var LF, yF;
            const EF = this.unheldRestore(FF.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (LF = null === EF || void 0 === EF ? void 0 : EF.firstLostAtMs) && void 0 !== LF ? LF : FF.lostAtMs,
              asked: null !== (yF = null === EF || void 0 === EF ? void 0 : EF.asked) && void 0 !== yF && yF || FF.asked
            };
            const VF = FF.asked ? "restore_context" : "natural";
            this.br(`webgl_restored_${VF}_${FF.delay}`, `WebGL2 context restored (${VF}, wasm${(0,qy.g)()})`)
          }
        }
        gaveUp() {
          const FF = this.take();
          if (null !== FF) {
            var LF;
            const yF = this.unheldRestore(FF.lostAtMs),
              EF = null === yF ? FF.delay : (0, Ry.l)(this.now() - yF.firstLostAtMs),
              VF = FF.asked || null !== (LF = null === yF || void 0 === yF ? void 0 : yF.asked) && void 0 !== LF && LF ? "restore_tried" : "restore_untried";
            this.br(`webgl_rejoin_${VF}_${EF}`, `WebGL2 context not restored: rejoining (wasm${(0,qy.g)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const FF = this.lostAtMs;
          return null === FF ? null : (this.lostAtMs = null, {
            lostAtMs: FF,
            delay: (0, Ry.l)(this.now() - FF),
            asked: this.asked
          })
        }
      }(OE.reportRenderRecovery),
      XA = new class {
        constructor(FF) {
          var LF, yF, EF, VF;
          this.deps = FF, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (LF = FF.storage) && void 0 !== LF ? LF : SF.j, this.now = null !== (yF = FF.now) && void 0 !== yF ? yF : performance.now.bind(performance), this.wallNow = null !== (EF = FF.wallNow) && void 0 !== EF ? EF : Date.now, this.setTimer = null !== (VF = FF.setTimer) && void 0 !== VF ? VF : (FF, LF) => {
            setTimeout(FF, LF)
          }
        }
        watch(FF, LF) {
          this.watched.has(FF) || (this.watched.add(FF), FF.addEventListener("webglcontextlost", (() => {
            LF() && this.lost()
          })), FF.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const FF = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = FF, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = FF, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const FF = this.now(),
            LF = ++this.generation;
          this.setTimer((() => {
            LF === this.generation && this.end("restored", FF)
          }), 3e4)
        }
        reload(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (LF ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void FF();
          this.heldReload = FF, this.deps.hold(!0);
          const yF = ++this.generation,
            EF = () => this.lastLostAtMs + by.b + 5e3,
            VF = () => {
              this.setTimer(UF, Math.max(0, Math.min(5e3, EF() - this.now())))
            },
            UF = () => {
              yF === this.generation && (this.deps.probe() ? this.release("cleared_reload", FF) : this.now() >= EF() ? this.release("gave_up", FF) : VF())
            };
          VF()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const LF = (0, ky.c)(this.storage);
          null !== LF && this.writeMarker(FF ? {
            lostAt: LF.lostAt
          } : {
            ...LF,
            leftAt: this.wallNow()
          })
        }
        release(FF, LF) {
          this.end(FF), LF()
        }
        end(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const yF = this.firstLostAtMs;
          if (this.clear(), null !== yF) {
            const {
              code: EF,
              message: VF
            } = (0, ky.e)(FF, LF - yF);
            this.deps.br(EF, VF)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(ky.b)
        }
        writeMarker(FF) {
          this.storage.setItem(ky.b, FF)
        }
      }({
        br: OE.reportRenderRecovery,
        probe: () => Py("rust_webgl1" === (0, hZ.N)()),
        hold: FF => {
          fA.hold(FF)
        }
      });
    let kA = !1,
      PA = !0,
      nA = null,
      IA = null,
      DA = 0,
      WA = !1,
      KA = !1,
      cA = null,
      mA = null,
      hA = null,
      zA = !1,
      BA = null,
      oA = 0;

    function sA() {
      if (null === ir) return null;
      const {
        canvas: FF,
        element: LF,
        backend: yF
      } = ir, EF = {
        canvas: LF,
        renderer: xy.b[yF]
      };
      return FF === LF ? EF : {
        ...EF,
        contextEvents: FF,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: FF
      }
    }

    function SA() {
      return YH ??= Promise.all([yF.e(221), yF.e(104), yF.e(119), yF.e(303), yF.e(288), yF.e(203), yF.e(286), yF.e(110), yF.e(285), yF.e(58), yF.e(200), yF.e(345), yF.e(306), yF.e(83)]).then((() => yF(54557))).then((FF => (jH = FF, Object.assign(globalThis, {
        bloxdPreviewPage: FF.pagePreviews()
      }), FF)), (FF => {
        throw YH = null, FF
      })), YH
    }

    function lA() {
      return OH ??= yF.e(81).then((() => yF(55357))).catch((FF => {
        throw OH = null, new FL.d(FF)
      })), OH
    }
    class OA {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(FF) {
        return null !== this.host ? FF(this.host) : SA().then((LF => (this.host ??= new LF.WasmPreviewHost(LF.pagePreviews()), FF(this.host))))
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

    function jA() {
      lH || (lH = !0, tZ.g.setHost(new OA), (0, TE.r)(), wZ.f.setFollower(NJ), Object.assign(globalThis, {
        bloxdPreviews: tZ.g
      }))
    }

    function YA() {
      SA().then((FF => {
        FF.pagePreviews().prefetch()
      }), (() => {}))
    }

    function xA() {
      let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (SH) return;
      SH = !0, kA = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), PA = !kA, console.info(`${wH} starting`), kA && !(0, qE.f)(window.location.pathname) || zJ(), sH || (sH = !0, (0, GF.vb)(new Oy(aC, PC, sA)), (0, CF.t)(new jy), (0, GF.rb)(new Yy((() => performance.now() - BN))), (0, GF.gb)()), kA && uF.j.subscribe("appManagerUpdated|gameState", wC), jA(), (0, OE.setCrashScreen)(ZG), (0, NZ.m)(), (0, Cy.o)();
      let LF = null;
      try {
        LF = eH("d9ptjlkpjzc", (() => {
          var FF, LF;
          return null !== (FF = null === (LF = NN) || void 0 === LF ? void 0 : LF.ws) && void 0 !== FF ? FF : null
        }), FF, "shiwgmtqye")
      } catch (EF) {
        console.error(`${wH} probes`, EF)
      }
      const yF = function() {
        const FF = (0, sU.n)(),
          LF = (0, sU.h)();
        let yF = !1;
        return EF => {
          FF && !yF && (yF = !0, (0, OE.reportStaleBuildReload)(FF, LF, EF))
        }
      }();
      AJ(), kA || function() {
        const FF = function(FF) {
          var LF;
          const yF = new URLSearchParams(FF),
            EF = yF.get("game");
          return EF ? {
            game: EF,
            lobby: null !== (LF = yF.get("lobby")) && void 0 !== LF ? LF : null
          } : null
        }(window.location.search);
        if (FF) return (0, BL.e)(FF.game) && AJ().request(), void FC(FF.game, FF.lobby);
        const LF = new URLSearchParams(window.location.search).get("ws");
        if (!LF) return;
        ZN.then((FF => {
          FF && async function(FF, LF) {
            try {
              await (0, FL.l)(FF), Jr = KC(new WebSocket(LF)), null !== Jr && aZ.c.setGame(null), iA()
            } catch (EF) {
              console.error(`${wH} ?ws=${LF} did not attach`, EF)
            }
          }(FF, LF)
        }))
      }(), cA = LF, TA(LF, yF)
    }

    function TA(FF, LF) {
      (async function(FF) {
        var LF, EF, VF, UF, ZF, pF;
        oA > 0 && (kF = oA, PF = performance.now(), RF = null, qF = null, fF = "previews", tF = null, XF = !1, (0, OE.setCrashCoreRecycles)(oA));
        if ("undefined" === typeof WebAssembly) return iC("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const HF = (0, hZ.db)();
        let NF = await (0, hZ.Z)();
        if (FJ(NF) && (0, Fy.d)(LJ, Date.now(), Fy.b)) {
          const FF = yJ(NF, HF),
            LF = await async function(FF) {
              let {
                decline: LF,
                detail: yF,
                details: EF
              } = FF;
              console.warn(`${wH} ${yF}: waiting for a WebGL context`);
              const VF = performance.now(),
                UF = await sZ({
                  sleep: (FF, LF) => (0, Ny.b)(FF, LF).catch((() => {})),
                  repick: async () => {
                    const FF = await (0, hZ.hb)();
                    return FJ(FF) ? null : {
                      EJ: FF
                    }
                  },
                  showScreen: FF => {
                    const yF = (0, DL.k)("blockedAfterLoss" === LF ? "graphicsLost" : "noContext");
                    return mL({
                      ...yF,
                      cancel: kA ? yF.cancel : null
                    }, FF)
                  }
                }),
                ZF = String(Math.round(performance.now() - VF));
              if (null === UF.picked) {
                const FF = UF.gaveUp ? "waited" : "left";
                return (0, OE.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: UF.tries,
                  detail: `${yF}; ${FF}`,
                  details: {
                    ...EF,
                    waitedMs: ZF
                  }
                }), UF.gaveUp ? {
                  gaveUp: !0
                } : ((0, wL.g)("/"), null)
              }
              const {
                EJ: pF
              } = UF.picked;
              if (!(0, vE.L)(pF)) {
                var uF;
                const FF = null !== (uF = null === pF || void 0 === pF ? void 0 : pF.backend) && void 0 !== uF ? uF : "none";
                (0, OE.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: UF.tries,
                  detail: yF,
                  details: {
                    ...EF,
                    backend: FF,
                    waitedMs: ZF
                  }
                }), null !== pF && (0, hZ.ab)(pF.backend)
              }
              return UF.picked
            }(FF);
          if (null === LF) return null;
          if ("gaveUp" in LF) return (0, OE.setCrashBackend)("unsupported"), iC("browser", FF.decline, FF.detail, {
            ...FF.details,
            afterWait: "true"
          }), null;
          NF = LF.EJ
        }
        const rF = await async function(FF, LF) {
          const yF = (0, vE.L)(FF) ? yJ(FF, LF) : null;
          if (null === yF || void 0 === yF || !yF.retries) return FF;
          console.warn(`${wH} ${yF.detail}: picking again in ${dC} ms`), await new Promise((FF => {
            setTimeout(FF, dC)
          }));
          const EF = await (0, hZ.hb)();
          if (!(0, vE.L)(EF)) {
            var VF;
            (0, OE.reportNoBackendRetry)("reprobed", yF.decline, yF.detail, {
              ...yF.details,
              backend: null !== (VF = null === EF || void 0 === EF ? void 0 : EF.backend) && void 0 !== VF ? VF : "none"
            }), null !== EF && (0, hZ.ab)(EF.backend)
          }
          return EF
        }(NF, HF);
        if ((0, OE.setCrashBackend)((0, vE.L)(rF) ? "unsupported" : null !== (LF = null === rF || void 0 === rF ? void 0 : rF.backend) && void 0 !== LF ? LF : "none"), (0, vE.L)(rF)) return function(FF) {
          let {
            decline: LF,
            detail: yF,
            details: EF,
            retries: VF
          } = FF;
          if (VF && (0, dL.j)()) return (0, OE.reportNoBackendRetry)("reload", LF, yF, EF), void UJ(`${yF}, again after ${dC} ms`);
          iC("browser", LF, yF, VF ? {
            ...EF,
            afterReload: String(dL.w)
          } : EF)
        }(yJ(rF, HF)), null;
        if ((0, lV.o)("render")) try {
          const {
            startRenderDebug: FF
          } = await Promise.all([yF.e(104), yF.e(65)]).then((() => yF(7559)));
          FF(rF)
        } catch (zL) {
          console.warn("The render debug topic didn't load", zL)
        }
        if ((0, lV.o)("renderlite")) try {
          const {
            startRenderLite: FF
          } = await Promise.all([yF.e(343), yF.e(66)]).then((() => yF(55367)));
          LA = FF(rF)
        } catch (zL) {
          console.warn("The renderlite debug topic didn't load", zL)
        }
        if ((0, lV.o)("stall")) try {
          const {
            startStallDebug: FF
          } = await yF.e(75).then((() => yF(55380)));
          yA = FF()
        } catch (zL) {
          console.warn("The stall debug topic didn't load", zL)
        }
        if ((0, lV.o)("spawn")) try {
          const {
            SpawnDebug: FF
          } = await yF.e(74).then((() => yF(55382)));
          EA = new FF({
            position: FF => {
              const LF = (0, FL.h)();
              return !(null === LF || void 0 === LF || !LF.isCoreRunning) && LF.api.readPosition(LF.api.localId, FF)
            },
            chunkLoaded: (FF, LF, yF) => {
              var EF, VF;
              return null !== (EF = null === (VF = (0, FL.h)()) || void 0 === VF ? void 0 : VF.chunks.isLoaded(FF, LF, yF)) && void 0 !== EF && EF
            }
          })
        } catch (zL) {
          console.warn("The spawn debug topic didn't load", zL)
        }
        if ((0, lV.o)("playercount")) try {
          const {
            startPlayerCountDebug: FF
          } = await Promise.all([yF.e(344), yF.e(64)]).then((() => yF(55388)));
          FF()
        } catch (zL) {
          console.warn("The playercount debug topic didn't load", zL)
        }
        if ((0, lV.o)("renderprobe")) try {
          const {
            startRenderProbe: FF
          } = await yF.e(67).then((() => yF(55390)));
          FF(rF)
        } catch (zL) {
          console.warn("The renderprobe debug topic didn't load", zL)
        }
        if ("webgl" === (null === rF || void 0 === rF ? void 0 : rF.backend) && kA && "address" !== dL.p.reason) {
          const FF = (0, zU.c)(rF);
          null !== FF && (0, Ly.k)(FF)
        }
        const AF = null !== (EF = null === rF || void 0 === rF ? void 0 : rF.backend) && void 0 !== EF ? EF : null;
        zr.adapter = null !== (VF = null === rF || void 0 === rF ? void 0 : rF.adapter) && void 0 !== VF ? VF : null, zr.boundAtMs = null, jN = null, zr.indirectHangs = null, zr.restoresSkipped = null;
        const CF = !(0, vE.Vb)();
        Br = FF => {
          RJ(FF, VE.zd.WEBGPU, ty.d.losses, VE.zd.LOST, CF, AF)
        }, null === rF || (0, vE.Y)(rF.reason) || console.info(`${wH} drawing with ${rF.backend}: ${rF.reason}`);
        const JF = (0, hZ.J)();
        IF("previews"), pN(!0), (0, FL.A)((FF => {
          try {
            null !== AF && (jr = FF.startSkyFeed, uJ(), function(FF) {
              var LF, yF;
              Sr = FF.rasterText, er = FF.setTextLocalPlayer, FF.setTextLocalPlayer(null !== (LF = null === (yF = Gr) || void 0 === yF ? void 0 : yF.info.playerDbId) && void 0 !== LF ? LF : null), lr = FF.drainTextRerasters, Or = FF.loadTextIcons, FF.warmText((() => pA)), FF.textChanged(sr), pA && setTimeout(Or, 0)
            }(FF), Yr = FF.startShellAnalytics, vJ())
          } finally {
            KA || (VA = FF.followMenuPrefs({
              setSoundPrefs: IC,
              setEnvPrefs: DC,
              setUiPrefs: nC,
              setLookPrefs: WC
            }), UA = FF.watchTouchWalkKeys(FL.h))
          }
        })), (0, FL.p)(FN).catch((FF => {
          console.warn(`${wH} the game code did not load: a join asks again`, FF)
        }));
        const eF = (0, hZ.q)(rF);
        eF.catch((() => {}));
        const bF = "webgl" === AF ? (0, Vp.k)() : null;
        null !== bF && (0, Vp.d)(bF).catch((FF => {
          console.warn(`${wH} WebGL2's ${bF} look did not download: a join asks again`, FF)
        }));
        let vF, QF;
        const MF = (0, UV.b)();
        "loading" === (0, sL.x)() && (WF(), IF("load"));
        try {
          const FF = null === AF ? null : await (await SA()).pagePreviews().beginSession();
          vF = function(FF) {
              const LF = null !== FF && void 0 !== FF ? FF : document.createElement("canvas");
              LF.id = "wasm-game-canvas", (0, TZ.t)();
              const yF = (0, ly.e)(),
                EF = (0, ly.g)(yF);
              LF.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, xZ.g)(LF, EF), (0, ly.b)(LF, yF), LF.width = EF.bufferWidth, LF.height = EF.bufferHeight;
              const VF = document.createElement("div");
              return VF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", VF.append(LF), RC(VF, PA), nA = VF, document.body.append(VF), LF
            }(FF), QF = EU(vF, MF, "webgl" === AF, null === FF && null === (0, hZ.T)()), IA = {
              surface: QF,
              backend: AF
            }, tA.watch(QF, FG), XA.watch(QF, FG),
            function(FF) {
              if (rG.has(FF)) return;
              rG.add(FF), FF.addEventListener("webglcontextlost", (() => {
                var LF;
                if (!NG(FF)) return;
                const yF = null !== Hr && YJ(),
                  EF = null === (LF = window.bloxdRenderDebug) || void 0 === LF ? void 0 : LF.vaos;
                setTimeout((() => {
                  var FF, LF, VF, UF, ZF;
                  null === (FF = LA) || void 0 === FF || FF.glContextLost(yF, EF, null !== (LF = null !== (VF = !1 === (null === (UF = xH) || void 0 === UF ? void 0 : UF.isStopped) ? xH.addDistanceInUse() : null) && void 0 !== VF ? VF : null === (ZF = HG()) || void 0 === ZF ? void 0 : ZF.horizontal) && void 0 !== LF ? LF : null)
                }), 0)
              }))
            }(QF);
          const LF = QF;
          fA.watch(QF, (() => NG(LF)))
        } catch (BL) {
          return mF("fetch"), await fG({
            site: fH,
            error: BL
          }, (() => {
            (0, OE.showUnsupported)((0, DL.r)("fetch"), xp.e.fetch, `the previews did not load: ${String(BL)}`)
          })), null
        }
        let wF;
        WF(), IF("loading" === (0, sL.x)() ? "load" : "build");
        try {
          wF = await eF
        } catch (BL) {
          return mF("fetch"), await fG({
            site: fH,
            error: BL
          }, (() => {
            (0, OE.showUnsupported)((0, DL.r)("fetch"), xp.e.fetch, `the ${null!==AF&&void 0!==AF?AF:"client"} build did not load: ${String(BL)}`)
          })), null
        }
        const aF = (0, hZ.j)(),
          gF = !aF && !0 !== SF.j.getItem(aH),
          nF = !aF && "loading" === (0, sL.x)();
        IF("load"), await (0, zZ.b)(wF, {
          reloadFailedDownload: gF
        }), nF && !(0, sL.N)() && await (0, zZ.b)(wF, {
          reloadFailedDownload: gF
        });
        let KF = !1,
          cF = !1;
        const hF = (0, sL.n)();
        if (!(0, sL.N)() && ("compile" === hF || "instantiate" === hF) && (0, sL.G)()) {
          const FF = (0, sL.d)();
          console.warn(`${wH} the wasm client did not ${hF} here (${FF}): loading it again`);
          const LF = await async function(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BZ,
              yF = !1,
              EF = 0;
            for (const VF of LF) {
              if (!FF.retryable()) break;
              if (FF.outOfMemory() && (yF = !0, "spent" === FF.stepDownMemory())) return {
                recovered: !1,
                tries: EF,
                outOfMemory: yF,
                spent: !0
              };
              if (await FF.sleep(VF), EF++, await FF.retry()) return {
                recovered: !0,
                tries: EF,
                outOfMemory: yF,
                spent: !1
              }
            }
            return yF ||= FF.outOfMemory(), {
              recovered: !1,
              tries: EF,
              outOfMemory: yF,
              spent: !1
            }
          }({
            sleep: FF => (0, Ny.b)(FF),
            outOfMemory: () => (0, pE.b)((0, sL.l)()),
            retryable: sL.G,
            stepDownMemory: () => "instantiate" !== (0, sL.n)() || !ZJ() || (0, oE.p)() ? "none" : "halve" === (0, oE.l)() ? "halved" : "spent",
            retry: zZ.d
          });
          KF = LF.outOfMemory, cF = LF.spent;
          const {
            tries: yF,
            recovered: EF
          } = LF, VF = EF ? FF : (0, sL.d)();
          (0, OE.reportLoadRecovery)({
            step: "load",
            stage: hF,
            oom: KF,
            outcome: EF ? "recovered" : "gaveUp",
            tries: yF,
            detail: VF
          })
        }
        RF ??= performance.now();
        const zF = LN;
        if (!(0, sL.N)()) {
          (0, sL.K)() && "compile" !== hF && "instantiate" !== hF && SF.j.setItem(aH, !0);
          const FF = (0, sL.n)();
          if (mF("instantiate" === FF || null === FF ? `instantiate_${DF((0,sL.l)())}` : FF), "call" === FF) UG({
            site: aE.y,
            error: (0, sL.l)(),
            header: null
          }, zF);
          else {
            const LF = null !== FF && void 0 !== FF ? FF : "instantiate",
              yF = () => {
                (0, OE.showUnsupported)((0, DL.r)(LF), xp.e[LF], (0, sL.d)())
              },
              EF = "compile" === hF || "instantiate" === hF ? hF : FF;
            if ("compile" === EF || "instantiate" === EF) {
              const FF = KF || (0, pE.b)((0, sL.l)());
              if (kA && (FF && ZJ() ? !cF && "spent" !== (0, oE.l)(Date.now(), !0) : (0, dL.j)())) {
                const LF = (0, sL.d)();
                return (0, OE.reportLoadReload)((0, DL.r)(EF), xp.e[EF], LF), UJ(`the wasm client ${FF?"ran out of memory to":"did not"} ${EF} here (${LF})`), null
              }(0, OE.showUnsupported)(FF ? "memory" : (0, DL.r)(EF), xp.e[EF], (0, sL.d)())
            } else if ("fetch" === LF) {
              const FF = [wF.url().href, TL.e.url().href];
              await fG({
                site: fH,
                error: (0, sL.d)(),
                urls: FF
              }, (() => {
                yF()
              }))
            } else yF()
          }
          return null
        }
        0 === oA && (0, lL.J)(wF.url()) && (0, OE.reportUnstreamedCoreLoad)();
        const BF = (0, sL.z)();
        let sF, lF = zF;
        IF("core");
        try {
          lF = {
            ...zF,
            wasm: BF.nA()
          };
          const {
            nC: FF
          } = wF.bindings, LF = FF.eT();
          if (LF !== VE.L) return mF("core_other"), UG({
            site: aE.c,
            error: `core ABI ${LF}, page ABI ${VE.L}`,
            header: null
          }, lF), null;
          const [yF, EF] = (0, VE.Oe)();
          sF = new FF(yF, EF), mA = sF
        } catch (BL) {
          return mF(`core_${DF(BL)}`), UG({
            site: aE.c,
            error: BL,
            header: null
          }, lF), null
        }
        mF("ok"), LN = lF, yN = wF.bindings;
        const OF = new aE.k(sF, sL.p, {
          onCrash: FF => {
            var LF;
            null === (LF = LA) || void 0 === LF || LF.crashed(FF),
              function(FF, LF, yF, EF) {
                if ("webgpu" !== LF || (0, hZ.c)()) return !1;
                const VF = function(FF) {
                  if (FF.site === aE.g && (0, vE.S)(FF.error)) return "frames_refused";
                  return FF.site === RH && (0, vE.T)(FF.error) ? "start_failed" : null
                }(FF);
                if (null === VF) return !1;
                if (null !== (0, vE.Lb)(VF, EF, (0, ME.b)(FF.error))) return (0, OE.countRenderLost)(VF, FF.error, zr), !1;
                return by.D.reloaded(null, !1), (0, OE.reportRenderReload)("webgpu", "start_failed" === VF ? 0 : 1, yF, {
                  cause: VF,
                  error: FF.error,
                  context: zr,
                  session: AG(null),
                  hiddenRestores: ty.d.restored
                }), fJ(), !0
              }(FF, AF, lF, CF) || UG(FF, lF)
          },
          onNetEvent: aJ,
          onReconnectGrace: YC,
          onJoinPreloadEnded: jC,
          onCoreErrors: (FF, LF) => {
            var yF, EF;
            let VF, UF, ZF = 0;
            if (void 0 !== FF.find((FF => {
                let {
                  code: LF
                } = FF;
                return LF === VE.Y.RenderDeviceLost
              })) && ((0, hZ.D)(), (0, vy.f)(), (0, xL.k)((0, by.m)((0, Gy.g)())), fA.deviceLost(), "webgpu" === AF)) {
              const FF = (0, ME.f)(or);
              UF = function(FF) {
                const {
                  lost: LF,
                  nowMs: yF,
                  drewAtMs: EF,
                  visibilityChangedAtMs: VF,
                  hidden: UF,
                  animationFrameAtMs: ZF
                } = FF;
                let pF;
                return pF = UF ? "hidden" : null === EF ? "none" : null !== VF && VF > EF ? "shown" : wE(yF - EF), {
                  lossCause: void 0 === LF ? "none" : (0, Ry.p)(!1, LF.message, "destroyed" === LF.reason),
                  lossStall: pF,
                  lossRaf: null === ZF ? "none" : wE(yF - ZF)
                }
              }({
                lost: FF,
                nowMs: performance.now(),
                drewAtMs: jN,
                visibilityChangedAtMs: (0, Gy.f)(),
                hidden: document.hidden,
                animationFrameAtMs: Number.isFinite(ON) ? ON : null
              }), by.D.lost(), ZF = ty.d.lost(yN, null === FF || void 0 === FF ? void 0 : FF.message) ? ty.d.restored : 0, VF = ZF > 0 ? `hiddenRestore${ZF}` : void 0
            }
            null === (yF = LA) || void 0 === yF || yF.coreErrors(FF);
            const pF = () => {
              (0, OE.reportCoreErrors)(FF, LF, lF, ((FF, LF) => {
                var yF, EF, VF;
                return FF === VE.Y.EnvUnknownSky ? (0, OE.unknownSkyWords)(iF.c.get("skyBox")) : FF === VE.Y.RenderDeviceLost ? (0, OE.deviceLossWords)(LF, zr.boundAtMs, performance.now(), ZF, (0, xL.h)()) : (0, oy.B)(null === (yF = or) || void 0 === yF ? void 0 : yF.aT(FF, LF), null !== (EF = null === (VF = IN) || void 0 === VF ? void 0 : VF.implInJoinedGame()) && void 0 !== EF ? EF : null)
              }), VF, UF)
            };
            FF.some((FF => {
              let {
                code: LF
              } = FF;
              return LF === VE.Y.EnvUnknownSky
            })) ? queueMicrotask(pF) : pF(), null === (EF = IN) || void 0 === EF || EF.coreErrors(FF)
          },
          onRenderReload: (FF, LF, yF) => {
            RJ(OF, FF, LF, yF, CF, AF)
          },
          onEnvEvent: FF => {
            var LF;
            FF.kind === VE.lb.SkyImages ? null === (LF = tN) || void 0 === LF || LF.onEvent(FF.payload) : FF.kind === VE.lb.EnvLighting && (XN = 1 === FF.payload[0])
          },
          onImages: FF => {
            var LF;
            null === (LF = kN) || void 0 === LF || LF.onEvent(FF)
          },
          onModelRequest: FF => {
            var LF;
            null === (LF = qN) || void 0 === LF || LF.request(FF)
          },
          onModelTaken: (FF, LF) => {
            var yF;
            null === (yF = qN) || void 0 === yF || yF.taken(FF, LF)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(FF, LF) {
                const yF = dH;
                if (null === yF || FF.isStopped) return;
                yF.restore((FF => {
                  (0, OE.reportTerrainTextureFailure)(FF, LF)
                })).then((LF => {
                  !1 !== LF || FF.isStopped ? !0 === LF && console.info(`${wH} terrain textures handed over again after the renderer lost them`) : console.warn(`${wH} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(OF, lF)
            }))
          },
          onKeepAlive: FF => {
            const LF = null === Hr ? void 0 : Nr.get(Hr);
            void 0 !== LF && YU(LF, FF)
          },
          onSends: () => {
            ! function(FF) {
              const LF = performance.now();
              if (FF.forEachNetOut(iJ), jJ(FF), (0, aE.Q)(FF, {
                  worldgen: AN,
                  mesh: eN
                }), null !== dr) try {
                dr.sendsWent(FF, LF, performance.now())
              } catch (BL) {
                wJ(BL)
              }
            }(OF)
          }
        }, "webgpu" === AF);
        if (xH = OF, null === (UF = Sy.wasmNetReady) || void 0 === UF || UF.call(Sy, (() => OF.isStopped ? 0 : OF.netKeptFrames)), null !== FF) {
          OF.setAntiCheatProbes(AH(sL.p, FF.checks)), FF.watchHeld(JH.CoreFrame, (() => OF.frame)), FF.watchHeld(JH.GlueFrame, (() => sF.frame));
          const LF = function(FF, LF) {
            const yF = new CH(LF);
            let EF = !1;
            yF.Kr(FF.Kr());
            const VF = (0, OU._)((() => {
              yF.Kr(FF.Kr())
            }), GH);
            let UF = 6 * (0, OU.P)() | 0;
            const ZF = () => {
              ++UF < 6 || (UF = 0, FF.checks.stackCheck() && (EF = !0))
            };
            (0, tu.g)(ZF);
            const pF = () => {
              const LF = FF.checkPadCall();
              0 !== LF && yF.setFlags(LF)
            };
            return (0, fu.i)(pF), {
              onSend: ZF,
              beforeFrame: () => {
                EF && yF.originStackHit() && (EF = !1)
              },
              onEvent: LF => {
                const EF = FF.checkEvent(LF);
                yF.value(VE.v.ProbeUsedProp, FF.usedProp()), 0 !== EF && yF.setFlags(EF)
              },
              stop: () => {
                (0, OU.bb)(VF), (0, tu.d)(ZF), (0, fu.e)(pF)
              }
            }
          }(FF, ((FF, LF, yF) => {
            let EF = !1;
            return vG(OF, (() => {
              EF = OF.rings.input.writeRecord(VE.Rb.AntiCheat, FF, LF, yF, 0)
            })), EF
          }));
          OF.isStopped ? LF.stop() : aN = LF
        }
        BH = (FF, LF, yF) => OF.rings.cmd.writeCmd(FF, LF, yF), oH = FF => OF.rings.cmd.growForCmd(FF), yr = !1, uJ(), (0, FL.D)(OF, {
          core: sF,
          memory: sL.p,
          staleOr: (FF, LF, yF, EF) => fG({
            site: FF,
            error: LF
          }, yF, EF),
          reportReplayFault: (FF, LF) => {
            (0, OE.reportReplayFault)(FF, LF, LN)
          },
          reportCameraFault: FF => {
            (0, OE.reportCameraDirectorFault)(FF, LN)
          },
          audio: FN,
          options: iF.c,
          onNetEvent: aJ,
          sessionInfo: FF => {
            var LF;
            return (null === (LF = Gr) || void 0 === LF ? void 0 : LF.conn) === FF ? Gr.info : null
          },
          onEventOverflow: QC,
          replayShaderPack: FF => {
            var LF;
            null === (LF = IN) || void 0 === LF || LF.replay(FF)
          },
          hasPackModel: FF => {
            var LF, yF;
            return null !== (null !== (LF = null === (yF = HJ()) || void 0 === yF ? void 0 : yF.modelUrl(FF)) && void 0 !== LF ? LF : null)
          },
          connectionSuspended: () => {
            var FF, LF;
            return null !== (FF = null === (LF = vr) || void 0 === LF ? void 0 : LF.resume.isResuming()) && void 0 !== FF && FF
          },
          beforeWrite: () => (!TN && OF.rings.net.cursor > 0 && kJ(OF, !1, "all"), !OF.isStopped),
          beforeOp: () => (!TN && OF.netWrittenSinceFrame > 0 && kJ(OF, !1, "budget"), !OF.isStopped)
        }), (0, dF.K)({
          lockPointer: () => {
            if (!NU(vF)) return !1;
            try {
              Promise.resolve(vF.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, IL.c)()
          },
          leaveGame: () => {
            vC()
          },
          canvas: () => vF
        }), RN = (0, dF.C)((() => {
          var FF;
          const LF = (0, FL.h)();
          null === (FF = (0, FL.x)()) || void 0 === FF || FF.followCursorAim(!0 === (null === LF || void 0 === LF ? void 0 : LF.isSessionLive) ? LF : null)
        })), Zr && OF.setUiPrefs(Zr);
        pr && OF.setEnvPrefs(pr);
        ur && OF.setLookPrefs(ur);
        const jF = OZ ? jZ(OZ.preventMovement) : null;
        jF && kC(jF);
        const YF = (0, oE.g)(),
          xF = (0, oE.d)(OF, YF);
        MN = YF.basis, (0, AV.c)((0, iE.e)(null === xF ? null : (0, BE.u)(xF), (0, iE.g)())), QN = xF;
        const TF = jL();
        let LL = 1 / 0,
          yL = !0,
          EL = YF.shedFootprintBytes;
        const VL = new HZ.b(TF, (() => sF.VJ()), (FF => {
          OF.crash(aE.p, FF)
        }));
        bN = VL, vN = VL, (0, FV.o)(GG), null !== xF && VL.setCeiling(Math.min((0, HZ.l)(xF), LL, (0, oE.k)()));
        if (yL) {
          VL.setShed((FF => {
            const LF = OF.shedMemory("joinReserve" !== FF && "gcPressure" !== FF);
            return null !== LF && (null === QN || LF < QN) && (QN = LF, (0, AV.c)((0, iE.e)((0, BE.u)(LF), (0, iE.g)()))), LF
          }), ((FF, LF, yF) => {
            1 === LF ? (0, OE.reportMemoryShed)(FF, yF, LN) : console.warn(`${wH} wasm memory: shed again (${FF}): shed ${LF}`, yF.wasmMemoryShed)
          }), (() => OF.addDistanceInUse())), VL.setShedUntilBallast();
          const FF = (0, vE.sb)(BF),
            LF = new Ap.b(EL, {
              storedChunks: () => sF.fT(),
              gpuBytes: () => {
                var LF;
                return null !== (LF = null === FF || void 0 === FF ? void 0 : FF.lT()) && void 0 !== LF ? LF : 0
              },
              jsHeapBytes: Ap.f,
              jsHeapFloorBytes: (0, Ap.d)((0, EV.e)())
            });
          VL.setFootprint(LF), wp(LF), (0, gZ.j)({
            footprint: () => {
              var FF, yF;
              return null !== (FF = null === (yF = LF.last()) || void 0 === yF ? void 0 : yF.totalBytes) && void 0 !== FF ? FF : null
            },
            sheds: () => VL.shedCount
          }), (0, VV.g)("wasm", VL, EG)
        }
        window.addEventListener("pagehide", bG), document.addEventListener("visibilitychange", WJ), window.addEventListener("pagehide", KJ), window.addEventListener("pagehide", tJ), window.addEventListener("pagehide", XJ), !1;
        const [UL, ZL] = (0, xE.g)(), pL = (0, gZ.e)();
        ZA = (0, iE.j)((FF => {
          const LF = (0, iE.n)(FF, (0, iE.g)());
          pL.setTarget(LF);
          const yF = (0, qZ.j)(LF, pL.distanceCeiling());
          return OF.setChunkAddDistance(yF.horizontal, yF.vertical)
        }), {
          horizontal: UL,
          vertical: ZL
        }), OF.setAmbientOcclusion(!0 !== SF.g.getItem("disableAmbientOcclusion")), OF.setPoseLod(!0 !== SF.g.getItem(oF.W)), OF.setReleaseHiddenDayNight(function(FF, LF, yF) {
          return null !== yF && void 0 !== yF ? yF : "ios" === FF || "rust_webgl1" === LF
        }((0, LV.pageOperatingSystem)(), (0, hZ.N)(), (0, dp.d)())), OF.setDebugLog(VE.ab.Look, !0), OF.setDebugLog(VE.ab.CameraSet, !0), (0, fp.startLookDebug)("wasm", {
          look: () => OF.takeDebugLog(VE.ab.Look),
          cameraSets: () => OF.takeDebugLog(VE.ab.CameraSet)
        }), (0, lV.o)("remesh") && (OF.setDebugLog(VE.ab.Remesh, !0), Yp((() => OF.takeDebugLog(VE.ab.Remesh))));
        const uL = function(FF, LF, yF, EF) {
          const VF = new PU,
            UF = FF => SF.g.getItem(FF);
          VF.sync(UF, LF), (0, My.bb)();
          const ZF = (0, uF.l)("customBindingsChanged", (() => {
            VF.sync(UF, LF)
          }));
          (0, MV.j)(LF);
          const pF = new Set,
            HF = (0, dF.C)((() => {
              var FF;
              pF.size > 0 && (0, wV.k)() && !0 === (null === (FF = (0, FL.h)()) || void 0 === FF ? void 0 : FF.localPlayerAlive()) && uF.j.Hr("usedKeyboard")
            })),
            NF = wU.c.heldSizer((() => (0, ly.l)(FF))),
            rF = QU(FF, LF, {
              prevents: FF => VF.prevents(FF) && !(0, wV.C)(),
              keyPressed: FF => {
                VF.moves(FF) && (pF.add(FF), (0, wV.k)() ? uF.j.Hr("usedKeyboard") : vV.f && (0, aL.g)(aL.b.get("gameState")) && !(0, wV.q)() && uF.j.Hr(GF.T))
              },
              keyReleased: FF => {
                pF.delete(FF)
              },
              keysReleased: () => {
                pF.clear()
              },
              resized: () => {
                IU.g.measure(FF.getBoundingClientRect()), (0, aU.k)()
              },
              sizeCanvas: NF,
              watchRenderScale: LF => {
                const yF = (0, ly.o)(FF, LF),
                  EF = wU.c.onRelease(LF),
                  VF = MU.d.onRelease(LF);
                return () => {
                  yF(), EF(), VF()
                }
              },
              coverHeld: () => MU.d.isHeld(),
              touchStarting: () => {
                IU.g.measure(FF.getBoundingClientRect())
              },
              viewShown: yF,
              touchUiShown: () => aL.b.get("isTouchScreen"),
              ctrlCombosAreGames: wV.k,
              inspect: (FF, LF, yF) => {
                VF.checks(LF, yF) && EF(FF)
              },
              canLock: () => NU(FF)
            }),
            AF = (0, IE.b)(LF);
          return () => {
            ZF(), HF(), (0, MV.j)(null), AF(), rF()
          }
        }(vF, ((FF, LF, yF, EF, VF) => {
          vG(OF, (() => {
            OF.rings.input.writeRecord(FF, LF, yF, EF, VF)
          })), !iN && (0, hU.i)(FF, VF) && (0, hU.e)((() => {
            xH !== OF || KA || OF.isStopped || !xJ() || kJ(OF, !1, "budget", !1)
          }))
        }), (() => PA), (FF => {
          var LF;
          null === (LF = aN) || void 0 === LF || LF.onEvent(FF)
        }));
        if (OF.isStopped) return uL(), null;
        rN = uL;
        const HL = () => !OF.isStopped && !WA;
        if (OF.isStopped) return null;
        hA = (0, sL.T)((() => {
          "call" === (0, sL.n)() && OF.crash(aE.y, (0, sL.l)())
        }));
        const NL = (0, aE.U)(OF.rings.worker, (() => {
          kJ(OF, !1, document.hidden ? "all" : "budget")
        }));
        AN = function(FF, LF, yF) {
          return QG().then((FF => {
            let {
              prefetchWorldgenWorker: LF
            } = FF;
            LF()
          }), (() => {})), new Eu({
            module: (0, sL.t)(),
            decodeSettings: FF => {
              const LF = (0, FL.x)();
              if (null === LF) throw new Error("no game code to decode the world-gen seed with");
              return LF.decodeMapSettings(FF)
            },
            loadWorker: MG,
            onMapWithoutWorldgen: () => {
              wG((FF => {
                let {
                  stopWorldgenWorkerPrefetch: LF
                } = FF;
                LF()
              }))
            },
            onLoadFailed: FF => {
              (0, OE.reportWorldgenLoadFailure)(FF, LN)
            },
            onWorkerLost: (FF, LF) => {
              !async function(FF, LF, yF) {
                const EF = FF === Fu || FF.startsWith(Lu);
                if (!EF || LF) return void yF.br(EF);
                const VF = () => {
                  yF.br(!0)
                };
                let UF;
                try {
                  UF = await yF.scriptUrl()
                } catch {
                  return void VF()
                }
                await yF.staleOr({
                  site: aE.I,
                  error: new Error(`a world-gen worker's load failed (${FF}): ${UF}`),
                  urls: [UF]
                }, VF)
              }(FF, LF, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: FF
                  } = await QG();
                  return FF()
                },
                staleOr: (FF, LF) => fG(FF, LF, {
                  stillWanted: yF
                }),
                br: LF => {
                  (0, OE.reportWorldgenWorkerLost)(FF, LF, LN, {
                    build: (0, sU.h)(),
                    ageMs: (0, dE.N)()
                  })
                }
              })
            },
            onStartTimeout: FF => {
              (0, OE.reportWorkerStartTimeout)(aE.I, FF, LN)
            },
            onGaveUp: FF => {
              (0, OE.reportWorldgenGaveUp)(FF, LN)
            },
            onMemoryStats: FF => {
              var LF;
              null === (LF = bN) || void 0 === LF || LF.noteWorldgen(FF)
            },
            onMemoryGone: () => {
              var FF;
              null === (FF = bN) || void 0 === FF || FF.worldgenGone()
            },
            write: (yF, EF, VF, UF, ZF) => {
              vG(FF, (() => {
                FF.rings.worker.writeWorkerRecord(yF, EF, VF, 0, UF, ZF) || FF.crash(aE.I, `a world-gen record of kind ${EF} did not fit the worker-in ring`)
              })), LF()
            }
          })
        }(OF, NL, HL), eN = function(FF, LF) {
          return new ZZ({
            module: (0, sL.t)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: FF
              }, LF] = await Promise.all([yF.e(57).then((() => yF(55440))), Promise.resolve().then((() => yF(104))).then((FF => {
                let {
                  isMobile: LF
                } = FF;
                return LF()
              }), (() => !1))]);
              return {
                create: FF,
                count: (0, Ay.d)(LF),
                maxKeptLightStates: LF || (0, ry.l)() ? 1 : void 0
              }
            },
            write: (yF, EF, VF, UF, ZF, pF) => {
              (0, aU.i)(), vG(FF, (() => {
                FF.rings.worker.writeWorkerRecord(yF, EF, VF, UF, ZF, pF) || FF.crash(aE.t, `a meshing record of kind ${EF} did not fit the worker-in ring`)
              })), LF()
            },
            onWorkerLost: FF => {
              (0, OE.reportWorkerLost)(aE.t, FF, LN)
            },
            onLightFault: (FF, LF) => {
              (0, OE.reportLightFault)(FF, LF, LN)
            },
            onStartTimeout: FF => {
              (0, OE.reportWorkerStartTimeout)(aE.t, FF, LN)
            },
            onMemoryStats: (FF, LF) => {
              var yF;
              null === (yF = bN) || void 0 === yF || yF.noteMeshWorker(FF, LF)
            },
            onMemoryGone: FF => {
              var LF;
              null === (LF = bN) || void 0 === LF || LF.meshWorkerGone(FF)
            },
            fail: (LF, yF) => {
              const EF = () => {
                FF.crash(aE.t, void 0 === yF ? LF : new Error(LF, {
                  cause: yF
                }))
              };
              void 0 !== yF ? fG({
                site: aE.t,
                error: yF
              }, EF) : EF()
            }
          })
        }(OF, NL), wC();
        const rL = (0, RZ.p)(uy.clientSideServerUrls.staticUrl, {
            onTableFailed: FF => {
              fG({
                site: OE.MODEL_FEED_SITE,
                error: FF
              }, (() => {}), {
                stillWanted: HL
              })
            },
            packUrl: FF => {
              var LF, yF;
              return null !== (LF = null === (yF = HJ()) || void 0 === yF ? void 0 : yF.modelUrl(FF)) && void 0 !== LF ? LF : null
            }
          }),
          AL = function(FF, LF, yF) {
            const EF = yF => {
              var EF, VF;
              return null !== (EF = null === (VF = LF()) || void 0 === VF ? void 0 : VF.drawnUrl(yF)) && void 0 !== EF ? EF : FF.url(yF)
            };
            return (0, wZ.j)((0, rZ.m)(EF), yF)
          }(rL, (() => qN), HJ),
          CL = pL.sessionPace(),
          JL = new rZ.e(AL, (FF => {
            console.warn(`${wH} image ${FF.key.kind}:${FF.key.index}:${FF.key.word} failed`, FF.error)
          }), {
            pace: CL
          });
        kN = JL, PN = new vZ(OF, AL, ((FF, LF) => {
          void 0 === LF ? console.warn(`${wH} ${FF}`) : rJ(FF, LF)
        }));
        const GL = new MZ.f(rL, function(FF, LF) {
          let EF = !1,
            VF = null,
            UF = null;
          const ZF = {
              onUnavailable: (yF, EF) => {
                UF ??= fG({
                  site: OE.MODEL_POOL_SITE,
                  error: yF,
                  urls: EF
                }, (() => {
                  (0, OE.reportModelPoolFailure)(yF, FF)
                }), {
                  stillWanted: LF
                })
              },
              onWorkerLost: LF => {
                (0, OE.reportWorkerLost)(OE.MODEL_POOL_SITE, LF, FF)
              },
              onModuleRetry: (LF, yF) => {
                (0, OE.reportModelsModuleRetry)(LF, yF, FF)
              }
            },
            pF = yF.e(59).then((() => yF(55444))).then((FF => {
              let {
                pageModelPool: LF
              } = FF;
              if (EF) return null;
              const yF = LF(ZF);
              return VF = yF.unlisten, gN = yF.pool, wC(), yF.pool
            }), (FF => (EF || ZF.onUnavailable(FF, void 0), null)));
          return fN = () => {
            var FF;
            EF = !0, null === (FF = VF) || void 0 === FF || FF(), gN = null
          }, (FF, LF) => pF.then((yF => {
            var EF;
            return null !== (EF = null === yF || void 0 === yF ? void 0 : yF.build(FF, LF)) && void 0 !== EF ? EF : (0, fZ.q)(FF, "the model workers did not load")
          })).then((FF => null !== UF && (0, fZ.j)(FF) ? UF.then((() => FF)) : FF))
        }(lF, HL), (FF => {
          FF.startup ? (LG(), fG({
            site: OE.MODEL_FEED_SITE,
            error: FF.error,
            urls: "" === FF.url ? void 0 : [FF.url]
          }, (() => {
            (0, OE.reportModelFailure)(FF, lF)
          }))) : (0, OE.reportModelFailure)(FF, lF)
        }), {
          pace: CL,
          onWritten: (FF, LF) => {
            JL.glbWritten(FF, LF)
          },
          onTaken: (FF, LF) => {
            JL.glbTaken(FF, LF)
          },
          onPackFileFailed: (FF, LF) => {
            console.warn(`${wH} the texture pack's model file ${FF} failed: the shipped one loads`, LF)
          }
        });
        qN = GL;
        const eL = new GZ.f(OF);
        dH = eL, eL.swap((FF => {
          const LF = () => {
            (0, OE.reportTerrainTextureFailure)(FF, lF)
          };
          if (pA) return void LF();
          const yF = () => !pA,
            EF = null === FF.url ? void 0 : [FF.url];
          fG({
            site: aE.H,
            error: FF.error,
            urls: EF
          }, LF, {
            stillWanted: yF
          })
        })).then((FF => {
          null !== FF && (FF || OF.isStopped || console.warn(`${wH} the core refused the terrain textures: terrain draws untextured`), hN(OF))
        }));
        const bL = new yE(OF, ((FF, LF) => {
          console.warn(`${wH} ${FF}`, ...void 0 === LF ? [] : [LF])
        }));
        bL.feed(), null !== AF && function(FF, LF, EF, VF, UF, ZF) {
          let pF = null,
            HF = null,
            NF = !1;
          const rF = {
            textures: null,
            stop: () => {
              var FF, LF;
              NF = !0, null === (FF = HF) || void 0 === FF || FF(), null === (LF = pF) || void 0 === LF || LF(), aZ.c.setSettled(null), null !== yN && dA.clear(yN)
            }
          };
          iH = rF, HF = AJ().follow((HF => {
            null !== HF && Promise.all([yF.e(297), yF.e(62)]).then((() => yF(55397))).then((yF => {
              let {
                PackTextures: AF
              } = yF;
              if (NF || FF.isStopped) return;
              const CF = new AF({
                feed: HF,
                terrain: LF,
                backend: EF,
                stopped: () => FF.isStopped,
                landed: () => {
                  hN(FF)
                },
                packSwapped: () => {
                  (0, wZ.g)(VF), ZF.feed((() => async function(FF) {
                    const LF = null === FF ? null : await FF.averageColours;
                    return null === LF ? EE() : LE(LF)
                  }(CF.assets))), (0, QZ.j)(CF.files()), UF.refresh().then((FF => {
                    null !== FF && console.info(`${wH} texture pack models: ${FF.resent} of ${FF.delivered} files written again, ${FF.refetched} refetched`)
                  }))
                },
                settled: (FF, LF, yF) => {
                  var EF;
                  (aZ.c.setSettled({
                    state: FF,
                    files: LF
                  }), function(FF, LF, yF) {
                    const EF = null === FF.gameSource && (0, jE.f)(FF.pack);
                    if (null === LF) return;
                    const VF = (0, lE.h)(LF.error),
                      UF = EF ? "settings" : LF.source;
                    uF.j.Hr(lE.c, {
                      failure: VF,
                      source: UF,
                      pack: YE(FF)
                    }), (0, OE.reportTexturePackKeptOut)(UF, VF, LF.error, yF)
                  }(FF, yF, LN), null === yF) && function(FF) {
                    const LF = yN;
                    null !== LF && dA.apply(LF, FF).then((LF => {
                      LF && FF && console.info(`${wH} the texture pack's animations are in (${Object.keys(FF).length} files)`)
                    }))
                  }(null === (EF = FF.pack) || void 0 === EF ? void 0 : EF.animations)
                },
                settling: () => {
                  aZ.c.setSettled(null)
                },
                warn: rJ,
                maxTextureSize: () => Promise.resolve((0, vE.$b)(document.createElement("canvas")))
              });
              rF.textures = CF, pF = CF.start()
            }), (FF => {
              console.warn(`${wH} the texture pack's terrain didn't load: the built atlas stays`, FF)
            }))
          }))
        }(OF, eL, AF, JL, GL, bL);
        const vL = () => {
            OF.setTextureLayers("")
          },
          QL = FF => {
            (py ??= yF.e(76).then((() => yF(55447))).then((FF => {
              let {
                TEXTURE_NAMES: LF
              } = FF;
              return LF
            }), (FF => {
              throw py = null, FF
            })), py).then((FF => {
              OF.setTextureLayers(FF) || OF.isStopped || (console.warn(`${wH} the core refused the texture names: textured Boxes draw textureNotFound`), vL())
            }), (LF => {
              if (OF.isStopped) return;
              const [yF, ...EF] = FF;
              void 0 === yF ? fG({
                site: OE.TEXTURE_NAMES_SITE,
                error: LF
              }, (() => {
                console.warn(`${wH} the texture names didn't load, so textured Boxes draw textureNotFound`, LF), vL()
              }), {
                stillWanted: HL
              }) : setTimeout((() => {
                QL(EF)
              }), yF)
            }))
          };
        if (QL(mH), null !== AF && !await async function(FF, LF, yF, EF, VF, UF) {
            var ZF;
            const pF = (0, vE.sb)(yF);
            if (null === pF) return FF.crash(RH, new Error(`this ${EF} build has no openRenderer`)), !1;
            let uF;
            or = pF, (0, ay.h)(pF);
            try {
              var HF, NF, rF, AF;
              const ZF = null !== (HF = null === (NF = jH) || void 0 === NF ? void 0 : NF.pagePreviews()) && void 0 !== HF ? HF : null,
                CF = null !== (rF = null === (AF = jH) || void 0 === AF ? void 0 : AF.previewModule(yF)) && void 0 !== rF ? rF : null;
              if (null === ZF || null === CF) {
                null === ZF || void 0 === ZF || ZF.endSession(!1), uF = (0, ly.e)().sampleCount, await (0, vE.k)(LF, pF, UF, pJ, uF, await VF), ey.d.noteOpened();
                const FF = (0, vE.H)(yF);
                null === FF && console.warn(`${wH} this ${EF} build has no image registry: sky and model images won't show`), (0, JZ.k)(FF)
              } else {
                (0, hZ.c)() && await (0, wL.l)();
                const yF = (0, hZ.P)();
                if (null !== yF) {
                  const LF = (0, ME.i)(pF),
                    EF = `${yF.why}${void 0===LF?"":` (${LF.message})`}`;
                  return FF.crash(OE.RENDER_RELOAD_SITE, yF.webgpu ? new Error(EF) : new OE.GraphicsLostError(EF)), !1
                }
                uF = await ZF.bindSession(CF, LF, (async FF => (0, vE.U)(pF, RH, UF, FF, pJ, await VF)))
              }
            } catch (BL) {
              return function(FF) {
                if (!kA || !(0, QE.i)(FF) || (0, hZ.c)()) return !1;
                if (!(0, dL.j)()) return dL.u && (FF.message += EJ), !1;
                return (0, dL.y)(), (0, OE.reportGlOpenReload)(FF.message), VJ(), UJ(`the renderer couldn't open (${FF.message})`), !0
              }(BL) || FF.crash(RH, BL), !1
            }(function(FF, LF) {
              const yF = FF,
                {
                  requestCapture: EF,
                  takeCapture: VF
                } = yF;
              if ("function" !== typeof EF || "function" !== typeof VF) return;
              const UF = {
                request() {
                  EF.call(yF, LF)
                },
                take() {
                  var FF;
                  return null !== (FF = VF.call(yF)) && void 0 !== FF ? FF : null
                }
              };
              window[Fp] = UF
            })(LF, uF), Tr = uF, mr = !0;
            const CF = performance.now();
            return zr.boundAtMs = null !== (ZF = (0, hZ.T)()) && void 0 !== ZF ? ZF : CF, jN = CF, zr.indirectHangs = (0, hZ.H)(), zr.restoresSkipped = (0, hZ.Y)(), console.info(`${wH} ${EF} renderer bound at ${Math.round(CF)} ms`), !FF.isStopped
          }(OF, sF, BF, AF, JF, QF)) return null;
        DN = "webgl" === AF ? (0, Vp.h)(BF) : null;
        const RL = DN;
        null !== RL && (0, Up.l)((() => RL.lG()));
        null !== DN && null !== bF && DN.ensure(bF).catch((FF => {
          console.warn(`${wH} WebGL2's ${bF} look did not load: a join asks again`, FF)
        }));
        null !== AF && null !== MF && (FA = new ZU(MF, QF !== vF, {
          runMid: FF => KA || iN ? VE.mc.Refused : OF.renderMid(FF),
          midRefusal: FF => KA || iN ? oN : OF.midRefusal(FF),
          inGame: () => PA && YJ() && MJ()
        }));
        if (null !== AF) {
          var qL, gL, fL;
          (0, YL.r)(AF);
          const FF = function(FF, LF, yF) {
            return {
              canvas: LF,
              maxTextureSize: WZ,
              kr: yF,
              resize: (FF, LF, yF) => {
                (0, MV.r)(VE.Rb.Resize, 0, FF / yF, LF / yF, (0, MV.h)(yF))
              },
              restoreSize: () => {
                const LF = (0, ly.l)(FF);
                null !== LF && (0, MV.r)(VE.Rb.Resize, 0, LF.cssWidth, LF.cssHeight, (0, MV.h)(LF.renderScale))
              },
              onFrameDrawn: FF => (KZ.add(FF), () => {
                KZ.delete(FF)
              })
            }
          }(vF, QF, (() => !OF.isStopped && YJ()));
          hr = FF, yF.e(281).then((() => yF(39109))).then((LF => {
            let {
              devTools: yF
            } = LF;
            OF.isStopped || yF.setHost(mZ(FF))
          }), (FF => {
            console.warn(`${wH} the developer tools didn't load: no captures this session`, FF)
          }));
          const LF = "webgpu" === AF && null !== (qL = null === rF || void 0 === rF || null === (gL = rF.adapter) || void 0 === gL ? void 0 : gL.vendor) && void 0 !== qL ? qL : null;
          ir = {
            backend: AF,
            canvas: QF,
            element: vF,
            fallbackReason: null !== (fL = null === rF || void 0 === rF ? void 0 : rF.reason) && void 0 !== fL ? fL : null,
            adapterVendor: LF
          }, vJ();
          try {
            (0, aU.t)(AF, QF, LF)
          } catch (BL) {
            (0, aU.u)(), console.error(`${wH} the quality steps didn't start`, BL)
          }
        }
        const {
          storagePullBreaks: tL,
          splitPassBreaks: XL
        } = await JF;
        XL && console.warn(`${wH} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const kL = function(FF, LF, yF) {
          var EF;
          const VF = null !== (EF = null === FF || void 0 === FF ? void 0 : FF.reason) && void 0 !== EF ? EF : "none";
          return Zp.has(VF) ? {
            messageKey: LF ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === VF && "override" === (null === FF || void 0 === FF ? void 0 : FF.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: pp.has(VF) && !yF ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(rF, (0, by.i)(), (0, Qy.c)());
        if ((0, lV.o)("webgpuloss")) {
          var PL, nL;
          const FF = {
            backend: AF,
            reason: null !== (PL = null === rF || void 0 === rF ? void 0 : rF.reason) && void 0 !== PL ? PL : null,
            source: null !== (nL = null === rF || void 0 === rF ? void 0 : rF.source) && void 0 !== nL ? nL : null,
            storagePullBreaks: tL,
            noWebGpu: kL.messageKey
          };
          (0, gp.c)((LF => {
            LF.noteWasmPick(FF)
          }))
        }
        const WL = "webgpu" === AF || "webgl" === AF && (Ep.f || (0, yp.t)());
        if (IN = (0, ML.g)(WL ? OF : null, WL && null !== (ZF = null === (pF = jH) || void 0 === pF ? void 0 : pF.pagePreviews().QC) && void 0 !== ZF ? ZF : null, kL, rJ, rF, WL ? DN : null), KA) return null;
        if (VL.reserveAtJoin((0, HZ.h)(null !== xF && void 0 !== xF ? xF : BE.j)), OF.isStopped) return null;
        const KL = function() {
            const FF = (0, iZ.k)();
            return null === FF ? null : new dZ(FF)
          }(),
          cL = FF => {
            var LF, yF;
            if (xH === OF) {
              if (lN = SN, SN = performance.now(), YN = !1, null !== KL && void 0 !== KL && KL.skips(FF, MJ())) return dN++, void requestAnimationFrame(cL);
              if (null === (LF = FA) || void 0 === LF || LF.animationFrame(FF), null !== dr) try {
                dr.animationFrame(FF)
              } catch (BL) {
                wJ(BL)
              }
              if (function(FF, LF) {
                  return LF && !KA && !iN && xJ() && YJ() && FF.framePaces(performance.now())
                }(OF, PA)) {
                var EF;
                if (dN++, GA.animationFrame(SN, "paced", PA), OF.writePendingInput(), (0, dF.g)(FF, PJ), QJ(!1, FF), null !== dr) try {
                  dr.framePaced()
                } catch (BL) {
                  wJ(BL)
                }
                return null === (EF = FA) || void 0 === EF || EF.afterAnimationFrame(FF, "paced", SN), void requestAnimationFrame(cL)
              }
              kJ(OF, PA, "budget", !0, "animationFrame") && (GA.animationFrame(SN, OF.lastFrameKind, PA), (0, wy.i)(OF.lastFrameKind) && YJ() && (0, dF.g)(FF, PJ), QJ(PA && RA, FF), fA.frame(OF.lastFrameKind, PA && YJ(), FF), tA.frame(OF.lastFrameKind, PA && YJ()), (0, wy.d)(OF.lastFrameKind) && by.D.drew(), uG(OF), VL.afterFrame(), null === (yF = FA) || void 0 === yF || yF.afterAnimationFrame(FF, OF.lastFrameKind, SN), requestAnimationFrame(cL))
            }
          },
          hL = () => {
            requestAnimationFrame(cL), OF.warmBeforeJoin((0, SU.c)(null), aE.o.Home)
          };
        ! function(FF, LF) {
          return function(FF, LF, yF) {
            return "after_answer" === yF && FF && "webgpu" !== LF
          }(FF, LF, Uy.e.wasm_boot_after_matchmake_v1)
        }(kA, AF) ? hL(): (0, Ey.h)(zH).then((() => {
          KA || OF.isStopped || hL()
        }));
        0 === oA && function(FF) {
          if (FF.has("inputLog") && (0, nU.k)((FF => {
              let {
                action: LF,
                down: yF,
                press: EF
              } = FF;
              console.info(`${DU} input ${LF} ${yF?"down":"up"} press ${EF} at ${performance.now().toFixed(1)}`)
            })), FF.has("inputDump")) {
            const FF = [];
            WU = FF, Object.assign(window, {
              bloxdInputDump: () => FF.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return wN = function(FF) {
          let LF = null;
          const yF = () => {
              null !== LF && (clearInterval(LF), LF = null)
            },
            EF = () => {
              document.hidden ? LF ??= setInterval((() => {
                qG(FF) || yF()
              }), cH) : yF()
            };
          return document.addEventListener("visibilitychange", EF), EF(), () => {
            yF(), document.removeEventListener("visibilitychange", EF)
          }
        }(OF), OF
      })(FF).then((FF => {
        var yF;
        (LF(LN), pN(null !== FF), null !== FF ? (qF = performance.now(), cF("ok"), eA.reach("core_ready", performance.now())) : (KF(), eA.done()), VN(FF), null === FF) ? null === (yF = jH) || void 0 === yF || yF.pagePreviews().endSession(null === (0, sL.n)()): mN("booted")
      }), (FF => {
        LF(LN), pN(!1), KF(), eA.done(), VN(null), UG({
          site: qH,
          error: FF,
          header: null
        }, LN)
      }))
    }

    function iA() {
      const FF = yN;
      null !== FF && SA().then((LF => {
        let {
          pageBuiltInAnimationPack: yF
        } = LF;
        yF().provide(FF)
      }), (FF => {
        console.warn(`${wH} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, FF)
      }))
    }
    const dA = new class {
      constructor(FF) {
        this.deps = FF, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(FF, LF) {
        return this.load(FF, LF, 0)
      }
      async load(FF, LF, yF) {
        var EF;
        const VF = ++this.latest,
          UF = this.deps.compiler;
        if (void 0 === LF || null === LF || "object" !== typeof LF || 0 === Object.keys(LF).length || null === UF) return this.drop(FF), !1;
        if ((null === (EF = this.held) || void 0 === EF ? void 0 : EF.module) === FF && (0, CE.dd)(this.held.files, LF)) return !1;
        try {
          const [yF, EF] = await Promise.all([UF(), this.deps.builtIns()]);
          if (VF !== this.latest) return !1;
          const ZF = await yF(LF, bE, {
            builtIns: EF
          });
          if (VF !== this.latest) return !1;
          const pF = this.call(FF, ZF);
          if (void 0 === pF) throw new eE("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: FF,
              files: LF
            },
            function(FF) {
              for (let LF = 0; LF + 2 < FF.length; LF += 3) {
                ("error" === FF[LF] ? console.error : console.warn)(`Animation for the texture pack: ${FF[LF+1]}: ${FF[LF+2]}`)
              }
            }(pF), !0
        } catch (pF) {
          var ZF;
          if (VF !== this.latest) return !1;
          this.drop(FF), 0 === yF && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", pF);
          const EF = (null !== (ZF = this.deps.retryAfterMs) && void 0 !== ZF ? ZF : GE)[yF];
          return void 0 === EF || pF instanceof eE || (0, JE.k)(FF) || setTimeout((() => {
            VF === this.latest && this.load(FF, LF, yF + 1)
          }), EF), !1
        }
      }
      call(FF, LF) {
        try {
          return FF.Kx(LF)
        } catch (yF) {
          throw (0, JE.o)(FF, yF), yF
        }
      }
      clear(FF) {
        this.latest++, this.drop(FF)
      }
      drop(FF) {
        const LF = this.held;
        if (this.held = null, (null === LF || void 0 === LF ? void 0 : LF.module) === FF && !(0, JE.k)(FF)) try {
          this.call(FF, null)
        } catch {}
      }
    }({
      compiler: HE.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: FF
        } = await SA();
        return FF().whenSet()
      },
      warn: rJ
    });
    async function FC(FF, LF) {
      let EF = !1;
      await LC({
        matchmake: async () => {
          const {
            guestJoinTarget: VF,
            guestJoinWithPack: UF
          } = await yF.e(156).then((() => yF(55360)));
          return EF ? VF(FF, LF, JJ()) : (EF = !0, UF(FF, LF, (LF => GJ(FF, LF)), JJ))
        },
        onFailure: FF => {
          (0, OE.showJoinFailure)(FF, LN)
        },
        rejoin: qC,
        invalidateTrafficCode: gC
      })
    }
    async function LC(FF) {
      var LF;
      let {
        matchmake: yF,
        onFailure: VF,
        rejoin: UF,
        invalidateTrafficCode: ZF,
        pageReady: pF,
        signal: uF
      } = FF;
      const HF = () => !0 === (null === uF || void 0 === uF ? void 0 : uF.aborted);
      let NF;
      null === (LF = BA) || void 0 === LF || LF.cancel();
      const rF = aZ.c.rejoinHold();
      Ar = null, zJ(), (0, yV.f)();
      const AF = (0, dE.tb)("wasm", JG);
      let CF = !1,
        JF = performance.now();
      try {
        if (!await uN) return {
          kind: "stopped"
        };
        if (HF()) return {
          kind: "hL"
        };
        lA().catch((() => {}));
        let FF = await yF();
        var eF, bF;
        if (JF = performance.now(), !HF()) CG(null !== (eF = null === (bF = FF.target.session) || void 0 === bF ? void 0 : bF.gameNameWithVariation) && void 0 !== eF ? eF : null);
        const LF = () => performance.now() - FF.matchedAt <= FF.freshMs,
          EF = VC(FF.target).catch((() => {}));
        if (LF() && !HF() && (NF = new FZ(FF.target, {
            signal: uF
          })), HF()) {
          if (zA) return {
            kind: "hL"
          }
        } else VG();
        const VF = performance.now();
        let ZF = () => {};
        HF() || (ZF = function(FF, LF) {
          hF(), FF || XF || null !== tF && "ok" !== tF || (XF = !0, (0, GF.Q)("wasm_boot_wait", performance.now(), `${fF}:${LF()}:${(0,QF.j)()}`)), nF++;
          let yF = !1;
          return () => {
            yF || (yF = !0, nF--)
          }
        }(EN, SL.j), null === uF || void 0 === uF || uF.addEventListener("abort", ZF, {
          once: !0
        }));
        const rF = await ZN;
        if (ZF(), null === uF || void 0 === uF || uF.removeEventListener("abort", ZF), null === rF) return {
          kind: "stopped"
        };
        var vF;
        if (function(FF) {
            var LF, yF;
            if (MF.e.markGameEngineConstructed(), gF) return;
            gF = !0;
            const EF = Math.max(FF, null !== (LF = aF) && void 0 !== LF ? LF : FF);
            (0, wF.i)("ready", Math.max(0, (null !== (yF = RF) && void 0 !== yF ? yF : EF) - EF) / 1e3)
          }(VF), HF() || (null !== RF && null !== qF ? (0, GF.Q)("wasm_core_ready", qF) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), FF.target.session && GN(FF.target.session.gameNameWithVariation)), await EF, !LF() && !HF()) null === (vF = NF) || void 0 === vF || vF.rematched(), FF = await yF(), JF = performance.now();
        if (HF()) return {
          kind: "hL"
        };
        const AF = await async function(FF) {
          var LF, yF, EF;
          let {
            signal: VF,
            rejoin: UF = null,
            early: ZF,
            pageReady: pF
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== VF && void 0 !== VF && VF.aborted) throw new DOMException("the join was left", "AbortError");
          const uF = (HF = fr, NF = performance.now(), null !== HF && NF - HF < BU);
          var HF, NF;
          fr = null;
          const rF = new AbortController,
            AF = null !== (LF = null === (yF = FF.session) || void 0 === yF ? void 0 : yF.gameNameWithVariation) && void 0 !== LF ? LF : null;
          CG(AF), uC({
            controller: rF,
            game: AF
          }), tr = null, null === (EF = nr) || void 0 === EF || EF.abort(), nr = null, Dr = !1, Wr = null, Kr.clear();
          const CF = () => {
            (0, Hy.k)(rF, (0, Hy.f)(VF))
          };
          null === VF || void 0 === VF || VF.addEventListener("abort", CF, {
            once: !0
          }), VG();
          try {
            var JF, eF, bF, vF, QF, MF, wF, aF, RF;
            const LF = await ZN;
            if (null === LF || LF.isStopped || KA) throw new Error("no core is running to join a game with");
            const yF = (0, SU.c)(null !== (JF = null === (eF = FF.session) || void 0 === eF ? void 0 : eF.gameNameWithVariation) && void 0 !== JF ? JF : null);
            let EF = yC(null !== (bF = null === ZF || void 0 === ZF ? void 0 : ZF.answered()) && void 0 !== bF ? bF : null);
            if (LF.warmBeforeJoin(yF, aE.o.Play, EF), FF.session && null !== IN) {
              const LF = await ZC(IN.join(FF.session.gameNameWithVariation), rF.signal);
              if ((0, lV.o)("webgpuloss")) {
                const yF = FF.session.gameNameWithVariation,
                  EF = IN.couldntRunInJoinedGame();
                (0, gp.c)((FF => FF.noteWasmJoin(yF, LF, EF)))
              }
              if (null !== LF) throw new ML.d(LF)
            } else null !== IN && await ZC(IN.joinWithoutGame(), rF.signal);
            LF.setAmbient((gF = ZV.shaderPackPage.presetLabel(!0 === (null === (vF = IN) || void 0 === vF ? void 0 : vF.runsInJoinedGame())), NV({
              flagOn: (0, pV.g)(),
              forced: (0, pV.h)(),
              gpuOff: (0, uV.d)(),
              mobile: "undefined" !== typeof window && (0, LV.isMobile)(),
              preset: gF,
              debug: (0, pV.e)(),
              tier: (0, pV.j)(),
              armB: (0, pV.c)()
            })));
            const [, , , {
              joinRoom: VF
            }] = await ZC((0, Vy.c)(Promise.all([(0, FL.l)(LF), VC(FF), null === pF || void 0 === pF ? void 0 : pF(), lA(), WN()]), rF.signal), rF.signal), HF = FF.session, NF = HF ? {
              ...XC,
              attachSocket: LF => {
                const yF = KC(LF, FF.endpoint);
                var EF;
                null !== yF && (Gr = {
                  conn: yF,
                  info: HF
                }, null === (EF = er) || void 0 === EF || EF(HF.playerDbId));
                return yF
              }
            } : XC, AF = (0, Vy.d)(rF.signal), CF = {
              ...NF,
              attachSocket: FF => (AF(), NF.attachSocket(FF)),
              seatTaken: FF => {
                const VF = yC(FF);
                rr === rF && VF !== EF && (EF = VF, LF.warmBeforeJoin(yF, aE.o.Play, VF))
              }
            }, qF = await VF(CF, FF, {
              signal: rF.signal,
              early: ZF
            }).finally(AF).catch((FF => {
              throw function(FF) {
                if (!(FF instanceof rL.e)) return FF;
                if ("roomError" === FF.stage && null !== Wr) return EC(new rL.e(FF.message, FF.stage, FF.code, Wr), FF);
                const LF = "closed" === FF.stage && null !== Xr ? Kr.get(Xr.conn) : void 0;
                return void 0 === LF ? FF : EC(new rL.e(FF.message, FF.stage, LF.code, null, FF.socketOpened), FF)
              }(FF)
            }));
            if (rr !== rF) throw qF.leave(), new DOMException("the join was left", "AbortError");
            GC(qF), (0, gZ.e)().join(), null === (QF = eN) || void 0 === QF || QF.newGame();
            const fF = function(FF, LF) {
              var yF, EF;
              const {
                session: VF
              } = FF, UF = void 0 === VF ? FF.joinOptions.lobbyName : VF.lobbyName;
              return {
                endpoint: FF.endpoint,
                game: null !== (yF = null === VF || void 0 === VF ? void 0 : VF.gameNameWithVariation) && void 0 !== yF ? yF : FF.roomName,
                lobby: String(null !== UF && void 0 !== UF ? UF : null),
                sessionId: LF,
                postCookies: null !== (EF = FF.postCookies) && void 0 !== EF ? EF : null
              }
            }(FF, qF.seat.sessionId);
            Nr.set(qF, fF), TU(fF);
            const tF = performance.now(),
              XF = {
                conn: qF.conn,
                rejoin: UF,
                game: null !== (MF = null === (wF = FF.session) || void 0 === wF ? void 0 : wF.gameNameWithVariation) && void 0 !== MF ? MF : "",
                joinedAt: tF,
                rejoinedAt: uF ? tF : null,
                overflow: null
              };
            br = XF,
              function(FF, LF) {
                SC();
                const yF = {
                  endpoint: LF,
                  roomId: FF.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new mE({
                    reconnect: (FF, LF, EF) => async function(FF, LF, yF, EF) {
                      const {
                        roomId: VF,
                        roomToken: UF
                      } = OC(FF, LF), ZF = xH;
                      if (null === ZF || ZF.isStopped || KA) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: pF
                      } = await ZC(lA(), yF), uF = {
                        ...XC,
                        attachSocket: LF => vr !== FF || 0 === FF.heldConn ? (LF.close(), null) : KC(LF, FF.endpoint, !0)
                      };
                      return pF(uF, FF.endpoint, VF, UF, {
                        signal: yF,
                        onAttached: EF
                      })
                    }(yF, FF, LF, EF),
                    releaseSeat: FF => {
                      !async function(FF, LF) {
                        const {
                          roomId: yF,
                          roomToken: EF
                        } = OC(FF, LF);
                        try {
                          const {
                            leaveHeldSeat: LF
                          } = await lA();
                          await LF(FF.endpoint, yF, EF)
                        } catch (VF) {
                          console.warn(`${wH} the held seat of a game left while it reconnected couldn't be released`, VF)
                        }
                      }(yF, FF)
                    },
                    isLive: () => vr === yF && null !== br && !KA,
                    fW: FF => {
                      gr = FF, sC()
                    },
                    onReconnected: FF => {
                      ! function(FF) {
                        const LF = Hr;
                        if (null !== LF && LF !== FF) {
                          const yF = Nr.get(LF);
                          void 0 !== yF && Nr.set(FF, yF), MA === LF && (MA = FF),
                            function(FF, LF) {
                              zy === FF && (zy = LF)
                            }(LF, FF), LF.detach()
                        }
                        GC(FF)
                      }(FF)
                    },
                    onGaveUp: (FF, LF) => {
                      ! function(FF, LF, yF) {
                        var EF, VF;
                        console.warn(`${wH} gave up reconnecting (${yF.reason}, ${yF.attempts} attempts)`, yF.lastError), (0, OE.reportReconnectGaveUp)(yF, LN);
                        const UF = null !== (EF = null === (VF = br) || void 0 === VF ? void 0 : VF.rejoin) && void 0 !== EF ? EF : null;
                        lC(FF, "gaveUp"), bC();
                        const ZF = {
                          code: FF.dropCode,
                          name: null,
                          reason: IH,
                          canReconnect: !LF,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        tC(ZF, LF ? null : UF, !1, {
                          reasonKey: DH,
                          canPlayAgain: LF
                        })
                      }(yF, FF, LF)
                    }
                  })
                };
                vr = yF, null !== Qr && Qr.conn === FF.conn && yF.resume.onInitialInfo(Qr)
              }(qF, FF.endpoint), performance.mark(YZ.f), null === (aF = yA) || void 0 === aF || aF.joined(), null === (RF = EA) || void 0 === RF || RF.joined(), (0, GF.Q)("wasm_joined", tF), eA.reach("joined", tF), LF.warmBeforeJoin(new Uint32Array, aE.o.Joined), setTimeout((() => {
                Hr === qF && (0, GF.s)()
              }), 0), iA(), console.info(`${wH} joined ${FF.roomName} as ${qF.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const kF = tr;
            tr = null, null !== kF && MC(XF, kF.mask, kF.frames);
            const PF = Kr.get(qF.conn);
            return Kr.clear(), void 0 !== PF && (GC(null), fC(qF.conn, PF.code, PF.reason)), qF
          } finally {
            var qF;
            null === VF || void 0 === VF || VF.removeEventListener("abort", CF), rr === rF && JC(Hr, null), (null === (qF = Xr) || void 0 === qF ? void 0 : qF.join) === rF && (Xr = null)
          }
          var gF
        }(FF.target, {
          signal: uF,
          rejoin: UF(FF.target),
          early: NF,
          pageReady: pF
        });
        return CF = !0, {
          kind: "joined",
          game: AF
        }
      } catch (PF) {
        if (PF instanceof DOMException && "AbortError" === PF.name || HF()) return {
          kind: "hL"
        };
        if (KA) return {
          kind: "stopped"
        };
        if (Dr && (Dr = !1, await ZF().catch((FF => {
            console.warn(`${wH} the cached traffic code could not be dropped`, FF)
          }))), !zA && null === await ZN) return {
          kind: "stopped"
        };
        if (PF instanceof ML.d) return VF(PF, performance.now() - JF), {
          kind: "failed",
          error: PF,
          reloading: !1
        };
        const FF = PF instanceof rL.e && PF.code === EF.e.outdatedVersion.code,
          LF = () => null === Hr,
          yF = await fG({
            site: OE.JOIN_SITE,
            error: PF,
            outdated: FF
          }, (() => {
            VF(PF, performance.now() - JF)
          }), {
            stillWanted: LF
          });
        return {
          kind: "failed",
          error: PF,
          reloading: yF
        }
      } finally {
        var kF;
        CF || AF.end(), aZ.c.releaseHold(rF);
        const FF = null === (kF = NF) || void 0 === kF ? void 0 : kF.release();
        FF && (0, OE.reportUnusedSeat)(FF, LN)
      }
    }

    function yC(FF) {
      return FF ? function(FF, LF) {
        const yF = FF.room.metadata;
        if ("object" !== typeof yF || null === yF || !("lightingOverride" in yF)) return;
        const EF = yF.lightingOverride;
        return "boolean" === typeof EF ? EF : null === EF ? LF : void 0
      }(FF, aL.b.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function EC(FF, LF) {
      return FF.stack = LF.stack, FF
    }

    function VC(FF) {
      return FF.session ? JN.forJoin(FF.session.gameNameWithVariation) : Promise.resolve()
    }

    function UC(FF, LF) {
      JN.ahead(FF, LF)
    }

    function ZC(FF, LF) {
      return (0, Hy.y)(LF), new Promise(((yF, EF) => {
        const VF = () => {
          EF((0, Hy.f)(LF))
        };
        LF.addEventListener("abort", VF, {
          once: !0
        }), FF.then((FF => {
          LF.removeEventListener("abort", VF), yF(FF)
        }), (FF => {
          LF.removeEventListener("abort", VF), EF(FF)
        }))
      }))
    }

    function pC() {
      uC(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function uC(FF) {
      var LF, yF, EF;
      let VF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var UF;
      (null !== Hr && CC(), DJ(null === FF ? "left" : "replaced"), null === FF && eA.done(), null === (LF = EA) || void 0 === LF || LF.left(), function() {
        const FF = vr;
        null !== FF && lC(FF, "left")
      }(), null === NN || NN.left) || (NN.left = !0, null === (UF = (0, FL.h)()) || void 0 === UF || UF.socketLeft(), (0, CF.x)({
        websocketUrl: null
      }));
      rr && (0, Hy.k)(rr, new DOMException("the join was left", "AbortError")), bC(null !== FF), null === (yF = IN) || void 0 === yF || yF.leave();
      const ZF = Hr;
      null !== FF && aZ.c.setGame(FF.game), JC(null, null !== (EF = null === FF || void 0 === FF ? void 0 : FF.controller) && void 0 !== EF ? EF : null), (0, gZ.e)().leave(VF), null === ZF || void 0 === ZF || ZF.leave(), null === FF && (rC = !0, AC()), eC(0), (0, yy.c)()
    }

    function HC() {
      return null !== xH && 0 !== (xH.headerWord(UE.M.LoadSteps) & UE.S.PlayerBound) && xJ() && !fA.isShown()
    }

    function NC() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const LF = performance.now();
      return (0, XE.k)(FF, LF - kr, LF - Pr)
    }
    let rC = !1;

    function AC() {
      const FF = xH;
      !rC || iN || PA || (rC = !1, KA || null === FF || FF.isStopped || FF.releaseLeftGame())
    }

    function CC() {
      if (null !== dr) try {
        dr.joinedGameChanging()
      } catch (FF) {
        wJ(FF)
      }
    }

    function JC(FF, LF) {
      null !== LF && LF !== rr && (qA = document.hidden), null === FF ? gA.end() : null === Hr && gA.join(HC), FF !== Hr && CC(), Hr = FF, rr = LF, wA.joined(FF), null === Hr && null === rr || (rC = !1), null === Hr && null === rr && aZ.c.setGame(void 0)
    }

    function GC(FF) {
      JC(FF, rr)
    }

    function eC(FF) {
      const LF = xH;
      return null !== BH && !KA && null !== LF && !LF.isStopped && (!!BH(rL.i, 0, (0, rL.A)(FF)) && (yr = !0, 0 === FF || iN || kJ(LF, !1, "all"), !0))
    }

    function bC() {
      var FF, LF;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, dE.m)();
      const yF = null !== (FF = null === (LF = br) || void 0 === LF ? void 0 : LF.overflow) && void 0 !== FF ? FF : null;
      br = null, null !== yF && (0, OE.reportEventOverflow)(yF, LN)
    }

    function vC() {
      null !== Hr || null !== rr ? pC(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : cC()
    }

    function QC(FF, LF) {
      console.warn(`${wH} the event buffer refused records in ${LF} frames (categories ${FF})`), KA || (null !== br ? MC(br, FF, LF) : null !== rr && function(FF, LF, yF) {
        var EF;
        const VF = function(FF, LF) {
          return null === FF ? "drop" : FF.activated ? "keep" : 0 !== (LF & UE.D.NetSession) ? "fail" : "drop"
        }((null === (EF = Xr) || void 0 === EF ? void 0 : EF.join) === FF ? Xr : null, LF);
        "keep" === VF ? tr = {
          mask: LF,
          frames: yF
        } : "fail" === VF && (0, Hy.k)(FF, new Error("the join's net session was lost to an event overflow"))
      }(rr, FF, LF))
    }

    function MC(FF, LF, yF) {
      const EF = FF.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      EF.frames += yF, EF.acks++, EF.mask |= LF;
      const VF = function(FF, LF, yF) {
        if (0 === (FF & UE.D.NetSession)) return "none";
        const EF = null !== LF.rejoinedAt && yF - LF.rejoinedAt < oU;
        return null === LF.rejoin || EF ? "fail" : "rejoin"
      }(LF, FF, performance.now());
      "none" !== VF && queueMicrotask((() => {
        if (br !== FF) return;
        const LF = "rejoin" === VF && NC();
        EF.outcome = LF ? "rejoined" : "failed", tC(function(FF, LF) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: FF,
            automaticallyReconnect: LF,
            requiresRefresh: !1
          }
        }(null !== FF.rejoin, LF), FF.rejoin, LF), pC(), LF && (fr = performance.now())
      }))
    }

    function wC() {
      kA && function(FF, LF) {
        let {
          mesh: yF,
          worldgen: EF,
          modelPool: VF
        } = FF;
        "landingPage" === LF ? (null === yF || void 0 === yF || yF.stopWorkers(), null === EF || void 0 === EF || EF.stopWorker(), null === VF || void 0 === VF || VF.stopWorkers()) : ((0, aL.g)(LF) || "inGame" === LF) && (null === yF || void 0 === yF || yF.restartWorkers(), null === VF || void 0 === VF || VF.startWorkers())
      }({
        mesh: eN,
        worldgen: AN,
        modelPool: gN
      }, aL.b.get("gameState"))
    }

    function aC(FF) {
      PA = FF, nA && RC(nA, FF), AC()
    }

    function RC(FF, LF) {
      FF.style.visibility = LF ? "visible" : "hidden"
    }

    function qC(FF) {
      var LF;
      const yF = FF.roomName,
        EF = null !== (LF = FF.joinOptions.lobbyName) && void 0 !== LF ? LF : null;
      return () => {
        FC(yF, EF)
      }
    }

    function gC() {
      return yF.e(156).then((() => yF(55360))).then((FF => {
        let {
          invalidateGuestTrafficCode: LF
        } = FF;
        return LF()
      })).catch((FF => {
        console.warn(`${wH} the cached traffic code could not be dropped`, FF)
      }))
    }

    function fC(FF, LF, yF) {
      var VF, UF, ZF;
      let pF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (KA) return;
      if ((null === (VF = br) || void 0 === VF ? void 0 : VF.conn) !== FF) return void(null !== rr && Kr.set(FF, {
        code: LF,
        reason: yF
      }));
      DJ("lost");
      const uF = (null === (UF = MA) || void 0 === UF ? void 0 : UF.conn) !== FF,
        {
          rejoin: HF,
          game: NF,
          joinedAt: rF
        } = br;
      bC(), SC();
      const AF = (0, HL.h)(LF, (0, lU.g)(FF));
      if (console.info(`${wH} the game's connection closed with code ${LF} (${null!==(ZF=AF.name)&&void 0!==ZF?ZF:"unrecognised"})`), LF === EF.e.gameOrPluginKick.code || pF || (0, OE.reportDisconnect)(AF, LN, {
          closeReason: yF,
          sinceJoinedMs: performance.now() - rF,
          game: NF
        }), AF.requiresRefresh) {
        const FF = "outdatedVersion" === AF.name,
          yF = new Error(`the game's connection closed with code ${LF}`),
          EF = () => null === br && null === rr;
        return void fG({
          site: OE.JOIN_SITE,
          error: yF,
          outdated: FF
        }, (() => {
          EF() && tC(AF, null, !1)
        }), {
          stillWanted: EF
        })
      }
      const CF = AF.canReconnect ? HF : null,
        JF = null !== CF && (AF.automaticallyReconnect || uF && qA && "inactivity" === AF.name) && NC(LF);
      tC(AF, CF, JF)
    }

    function tC(FF, LF, yF) {
      var VF;
      let UF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (WA) return;
      aZ.c.unwantedLeave(yF && null !== LF && 0 === Ir.size), null === (VF = nr) || void 0 === VF || VF.abort();
      const ZF = new AbortController;
      nr = ZF;
      const pF = null === LF ? null : () => {
        ZF.signal.aborted || (ZF.abort(), LF())
      };
      if (yF && null !== pF) {
        const LF = FF.code === EF.e.roomOutOfMemory.code;
        kr = performance.now(), LF && (Pr = kr);
        const yF = new sy.b(XE.b, (() => {
          kr = performance.now(), LF && (Pr = kr), pF()
        }));
        ZF.signal.addEventListener("abort", (() => {
          yF.stop()
        }))
      }
      const uF = {
        code: FF.code,
        name: FF.name,
        reason: FF.reason,
        reasonKey: UF.reasonKey,
        reconnect: pF,
        reconnecting: yF,
        requiresRefresh: FF.requiresRefresh,
        canPlayAgain: UF.canPlayAgain
      };
      if (Ir.size > 0)
        for (const EF of [...Ir]) try {
          EF(uF)
        } catch (HF) {
          console.error(`${wH} an unwanted-leave listener threw`, HF)
        } else mL((0, DL.j)(FF, null !== pF, yF), ZF.signal).then((LF => {
          LF && (null !== pF ? pF() : FF.requiresRefresh && (0, wL.i)())
        }))
    }
    const XC = {
      attachSocket: FF => KC(FF),
      onConnection: FF => (cr.add(FF), () => {
        cr.delete(FF)
      }),
      sendRaw: (FF, LF) => {
        const yF = NN;
        return null !== yF && yF.conn === FF && dJ(yF, LF)
      },
      leaveRoom: eC,
      closeSocket: FF => {
        var LF;
        (null === (LF = NN) || void 0 === LF ? void 0 : LF.conn) === FF && cC()
      },
      flushNet: mC
    };

    function kC(FF) {
      var LF;
      let {
        aux: yF,
        payload: EF
      } = FF;
      null === (LF = xH) || void 0 === LF || LF.queueOptions(yF, EF)
    }

    function PC(FF, LF) {
      kC(function(FF, LF) {
        return OZ = FF ? {
          preventMovement: LF
        } : null, FF ? jZ(LF) : {
          aux: VE.Dc.AdEnd,
          payload: lZ
        }
      }(FF, LF))
    }

    function nC(FF) {
      var LF;
      Zr = FF, null === (LF = xH) || void 0 === LF || LF.setUiPrefs(FF)
    }

    function IC(FF, LF) {
      FN.setMaster(FF, LF)
    }

    function DC(FF) {
      var LF;
      pr = FF, null === (LF = xH) || void 0 === LF || LF.setEnvPrefs(FF)
    }

    function WC(FF) {
      var LF;
      ur = FF, null === (LF = xH) || void 0 === LF || LF.setLookPrefs(FF)
    }

    function KC(FF) {
      var LF;
      let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(FF.url).origin,
        EF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (FF.readyState === WebSocket.CLOSING || FF.readyState === WebSocket.CLOSED) return console.warn(`${wH} a closing or closed socket can't be attached`), null;
      const VF = xH;
      if (!VF || VF.isStopped) return console.warn(`${wH} no core is running to attach a socket to`), FF.close(), null;
      if (null === (0, FL.h)()) return console.warn(`${wH} the game has not started to attach a socket to`), FF.close(), null;
      if (zN > VE.J) return console.warn(`${wH} this core has attached all the sockets it can; reload to play on`), FF.close(), null;
      if (yr && !iN && (kJ(VF, !1, "all"), VF.isStopped || KA)) return FF.close(), null;
      cC();
      const UF = zN++;
      if (!TC(VF, "open", UF, EF ? VE.zc.Resume : 0)) return FF.close(), null;
      EF || iF.c.reset(), Xr = null === rr ? null : {
        join: rr,
        conn: UF,
        activated: !1
      }, FF.binaryType = "arraybuffer";
      const ZF = new hE((() => {
          ! function(FF, LF) {
            if (NN !== LF || FF.isStopped || null === BC(LF, PH)) return;
            LF.detach(), NN = null, zC(FF, LF, PH, "", !0), LF.ws.close()
          }(VF, pF)
        })),
        pF = {
          ws: FF,
          conn: UF,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: EF,
          token: null,
          detach: () => {
            ZF.dispose(), FF.removeEventListener("message", uF), FF.removeEventListener("open", HF), FF.removeEventListener("close", NF)
          }
        },
        uF = FF => {
          if (FF.data instanceof ArrayBuffer) {
            var LF;
            const yF = new Uint8Array(FF.data);
            ZF.heard(), pF.token = null !== (LF = (0, zE.b)(yF)) && void 0 !== LF ? LF : pF.token,
              function(FF, LF, yF) {
                vG(FF, (() => {
                  FF.rings.net.writeFrame(LF, yF) || FF.crash(aE.u, `a socket frame of ${yF.byteLength} bytes did not fit the net-in ring`)
                }));
                const EF = FF.rings.net.cursor >= kH;
                !RG() && (EF || FF.netWrittenSinceFrame >= XH) && kJ(FF, !1, document.hidden ? "all" : "budget", !0, "socket");
                gG(FF)
              }(VF, UF, yF)
          }
        },
        HF = () => {
          EF || (0, GF.Q)("wasm_socket_open", performance.now());
          for (const LF of pF.pending.splice(0)) FF.send(LF);
          pF.pendingBytes = 0
        },
        NF = FF => {
          if (NN === pF && VF.rings.net.cursor > 0 && kJ(VF, !1, "all"), NN === pF) {
            if (pF.detach(), NN = null, zC(VF, pF, FF.code, FF.reason) || hC(VF, pF)) return;
            TC(VF, "close", UF), oC(UF, pF.left), fC(UF, FF.code, FF.reason)
          }
        };
      return FF.addEventListener("message", uF), FF.addEventListener("open", HF), FF.addEventListener("close", NF), NN = pF, null === (LF = (0, FL.h)()) || void 0 === LF || LF.socketAttached(UF), (0, CF.x)({
        websocketUrl: yF
      }), UF
    }

    function cC() {
      const FF = NN;
      if (!FF) return;
      const LF = xH,
        yF = FF.resume;
      yF && (mC(), NN !== FF) || (NN = null, FF.detach(), FF.ws.close(), null !== LF && (hC(LF, FF) || yF && zC(LF, FF, nH)) || (null !== LF && TC(LF, "close", FF.conn), oC(FF.conn, FF.left)))
    }

    function mC() {
      const FF = xH;
      null !== FF && !FF.isStopped && !KA && !iN && FF.rings.net.cursor > 0 && kJ(FF, !1, "all")
    }

    function hC(FF, LF) {
      var yF;
      if (!LF.resume) return !1;
      const EF = vr;
      return null !== EF && null !== LF.token && "" !== LF.token && (EF.pendingHold = {
        conn: LF.conn,
        token: `${EF.roomId}:${LF.token}`
      }), TC(FF, "close", LF.conn), null === (yF = (0, FL.h)()) || void 0 === yF || yF.socketDetached(LF.conn), !0
    }

    function zC(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const UF = BC(LF, yF);
      if (null === UF) return !1;
      const {
        held: ZF,
        token: pF,
        game: uF,
        joinedAt: HF
      } = UF;
      if (!TC(FF, "close", LF.conn, VE.M.Held)) return !0;
      console.warn(`${wH} the game's connection ${VF?"went silent":`dropped with code ${yF}`}, holding it`);
      const NF = {
        closeReason: EF,
        sinceJoinedMs: performance.now() - HF,
        game: uF
      };
      return (0, OE.reportDisconnect)((0, HL.h)(yF), LN, NF, VF ? "silent" : void 0), ZF.heldConn = LF.conn, ZF.dropCode = yF, ZF.pendingHold = {
        conn: LF.conn,
        token: `${ZF.roomId}:${pF}`
      }, iN || kJ(FF, !1, "all"), !0
    }

    function BC(FF, LF) {
      const yF = vr,
        VF = br,
        UF = FF.token;
      return null === yF || null === VF || KA || FF.left || VF.conn !== FF.conn || null === UF || "" === UF ? null : (0, EF.k)(LF) && yF.resume.canHoldSeat() ? {
        held: yF,
        token: UF,
        game: VF.game,
        joinedAt: VF.joinedAt
      } : null
    }

    function oC(FF, LF) {
      var yF;
      null === (yF = (0, FL.h)()) || void 0 === yF || yF.closeGame(FF), (0, SZ.c)().close(FF), LF || (0, CF.x)({
        websocketUrl: null
      })
    }

    function sC() {
      const FF = gr;
      if (null === FF) return;
      const LF = (0, FL.h)();
      KA || null === LF || LF.fW(FF) ? gr = null : performance.now() - Er.pause >= KH && (Er.pause = performance.now(), console.warn(`${wH} the cmd ring had no room for SetPaused(${FF}): written before the next frame`))
    }

    function SC() {
      const FF = vr;
      vr = null, null === FF || void 0 === FF || FF.resume.dispose()
    }

    function lC(FF, LF) {
      var yF, EF;
      const {
        heldConn: VF
      } = FF, UF = FF.resume.resumingConn;
      FF.heldConn = 0, FF.pendingHold = null, vr === FF && (vr = null), "left" === LF ? FF.resume.leave() : FF.resume.dispose(), 0 === qr || (null === (yF = NN) || void 0 === yF ? void 0 : yF.conn) !== qr || "left" === LF && (null === (EF = Hr) || void 0 === EF ? void 0 : EF.conn) === qr || xC(qr), "gaveUp" === LF && 0 !== UF && xC(UF), 0 !== VF && "refused" !== LF && (console.info(`${wH} the game held through its drop ${"left"===LF?"was left":"is given up"}`), null === xH || xH.isStopped || TC(xH, "close", VF), oC(VF, !1))
    }

    function OC(FF, LF) {
      const yF = LF.indexOf(":");
      return {
        roomId: yF < 0 ? FF.roomId : LF.slice(0, yF),
        roomToken: LF.slice(yF + 1)
      }
    }

    function jC(FF) {
      (0, vF.logClientMeasurement)("join_preload", FF, {
        client: "wasm"
      })
    }

    function YC(FF) {
      var LF;
      Qr = FF;
      const yF = FF.replayOffer && Rr !== FF.conn;
      ar = yF ? FF.conn : 0, Mr = yF || wr.has(FF.conn) ? 0 : FF.conn, zF.admitted(), FF.conn === qr && (qr = 0);
      const EF = vr;
      null !== EF && (null === (LF = br) || void 0 === LF ? void 0 : LF.conn) === FF.conn && EF.resume.onInitialInfo(FF)
    }

    function xC(FF) {
      var LF;
      const yF = NN;
      (null === yF || void 0 === yF ? void 0 : yF.conn) === FF && (yF.left = !0, null === (LF = (0, FL.h)()) || void 0 === LF || LF.socketLeft(), (0, CF.x)({
        websocketUrl: null
      }), eC(FF) ? setTimeout((() => {
        NN === yF && cC()
      }), rL.f) : cC())
    }

    function TC(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        VF = !1;
      return vG(FF, (() => {
        const {
          net: UF
        } = FF.rings;
        VF = "open" === LF ? UF.writeOpen(yF, EF) : UF.writeClose(yF, EF), VF || FF.crash(aE.u, `a socket ${LF} did not fit the net-in ring`)
      })), VF
    }

    function iC(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const VF = "noContext" === LF ? "noContext" : "blockedAfterLoss" === LF ? "graphicsLost" : FF;
      (0, OE.showUnsupported)(VF, "unsupported", yF, {
        ...EF,
        decline: LF
      })
    }
    const dC = 1500;

    function FJ(FF) {
      return (0, vE.L)(FF) && (0, vE.P)(FF)
    }
    const LJ = "wasmNoContextWaited";

    function yJ(FF, LF) {
      const yF = (0, vE.P)(FF),
        EF = yF ? (0, vE.Yb)() : "",
        VF = LF || (0, vE.Kb)(EF) ? "blockedAfterLoss" : yF ? "noContext" : "unsupported",
        UF = `No WebGPU or WebGL2, and WebGL1 lacks ${FF.missing.join(", ")}`;
      return {
        decline: VF,
        detail: "" === EF ? UF : `${UF}; ${EF}`,
        details: {
          missing: FF.missing.join(",")
        },
        retries: "unsupported" !== VF && kA
      }
    }
    const EJ = "; again after a reload";

    function VJ() {
      try {
        LG()
      } catch (FF) {
        console.warn(`${wH} stopping before the reload threw`, FF)
      }
    }

    function UJ(FF) {
      console.warn(`${wH} ${FF}: reloading once more onto the wasm client`), (0, hZ.w)(), (0, OE.flushCrashReports)(wL.c).then(wL.i, wL.i)
    }

    function ZJ() {
      return kA && "address" !== dL.p.reason
    }

    function pJ(FF, LF, yF, EF) {
      return Sr(FF, LF, yF, EF)
    }

    function uJ() {
      null === jr || null === xH || xH.isStopped || KA || null !== tN || null === BH || (tN = jr(BH, rJ, AJ().follow))
    }

    function HJ() {
      var FF, LF, yF;
      return null !== (FF = null === (LF = iH) || void 0 === LF || null === (yF = LF.textures) || void 0 === yF ? void 0 : yF.files()) && void 0 !== FF ? FF : null
    }

    function NJ(FF) {
      AJ().follow((LF => {
        null !== LF && Promise.all([Promise.all([yF.e(297), yF.e(62)]).then((() => yF(55411))), (0, hZ.Z)()]).then((FF => {
          let [{
            followPagePackFiles: yF
          }, EF] = FF;
          const VF = null === EF || (0, vE.L)(EF) ? "webgl" : EF.backend;
          yF(LF, wZ.f, VF, (FF => {
            wZ.f.setPageFiles(FF)
          }), rJ)
        }), (LF => {
          console.warn(`${wH} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, LF), FF()
        }))
      }))
    }

    function rJ(FF, LF) {
      console.warn(`${wH} ${FF}`, LF)
    }

    function AJ() {
      return TH ??= new Np({
        load: FF => Promise.all([yF.e(297), yF.e(77)]).then((() => yF(55416))).then((LF => {
          let {
            startPageTexturePackFeed: yF
          } = LF;
          return yF(rJ, FF)
        })),
        store: SF.f,
        br: FF => {
          ZN.then((() => {
            (0, OE.reportTexturePackFeedLoadFailure)(FF, LN)
          }))
        }
      }), TH
    }
    const CJ = FF => AJ().follow(FF);

    function JJ() {
      return AJ().loaded()
    }
    const GJ = function(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          VF = 0;
        return async function(UF, ZF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const uF = ++VF,
            HF = EF() + LF,
            NF = await
          function(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((EF => {
              const VF = setTimeout((() => {
                EF(null), FF.then((FF => {
                  null !== FF && (FF.joinedWithout(), yF(FF))
                }))
              }), LF);
              FF.then((FF => {
                clearTimeout(VF), EF(FF)
              }))
            }))
          }(FF(UF), LF, (FF => {
            uF === VF && pF() && ZF(FF, EF() + LF).catch((FF => {
              yF("the texture pack step after the join failed", FF)
            }))
          }));
          return null === NF ? null : ZF(NF, HF)
        }
      }((FF => (0, BL.e)(FF) ? AJ().request() : AJ().forJoin()), Hp.e, rJ),
      eJ = function(FF, LF) {
        let yF = !1;
        return {
          setGamePackConfirm: FF => {
            yF = null !== FF, LF(FF)
          },
          packStep: (LF, EF, VF) => FF(LF, EF, (() => yF && VF()))
        }
      }(GJ, (FF => {
        AJ().setGamePackConfirm(FF)
      }));

    function bJ(FF) {
      eJ.setGamePackConfirm(FF)
    }

    function vJ() {
      if (KA || null !== dr || null === Yr || null === ir) return;
      const {
        backend: FF,
        canvas: LF,
        fallbackReason: yF,
        adapterVendor: EF
      } = ir, VF = Yr;
      Yr = null;
      try {
        dr = VF({
          backend: FF,
          canvas: LF,
          fallbackReason: yF,
          adapterVendor: EF,
          joinedGame: () => KA ? null : Hr,
          canSend: () => !KA && null !== Hr && Hr.conn === Mr,
          inGame: MJ,
          shaderPackReach: () => {
            var FF, LF;
            return null !== (FF = null === (LF = IN) || void 0 === LF ? void 0 : LF.reachInJoinedGame()) && void 0 !== FF ? FF : null
          },
          shaderPackImpl: () => {
            var FF, LF;
            return null !== (FF = null === (LF = IN) || void 0 === LF ? void 0 : LF.implInJoinedGame()) && void 0 !== FF ? FF : null
          },
          shaderPackSpotFrames: () => {
            var FF, LF;
            return null !== (FF = null === (LF = xH) || void 0 === LF ? void 0 : LF.shaderPackSpotFrames()) && void 0 !== FF ? FF : null
          },
          jT: () => XN,
          msaa: () => Tr > 1,
          writeCmd: (FF, LF, yF) => null !== BH && BH(FF, LF, yF),
          sendWrittenCmds: tJ,
          takeFailedMeshJobs: () => {
            var FF, LF;
            return null !== (FF = null === (LF = eN) || void 0 === LF ? void 0 : LF.takeFailedMeshJobs()) && void 0 !== FF ? FF : 0
          },
          readLoadCounts: FF => {
            var LF, yF;
            return null !== (LF = null === (yF = xH) || void 0 === yF ? void 0 : yF.readLoadCounts(FF)) && void 0 !== LF && LF
          },
          readWorldgenCounts: FF => {
            var LF, yF;
            return null !== (LF = null === (yF = xH) || void 0 === yF ? void 0 : yF.readWorldgenCounts(FF)) && void 0 !== LF && LF
          },
          mainStalled: (FF, LF, yF, EF) => {
            (0, OE.reportMainStall)(FF, LF, yF, EF, LN)
          },
          F_: FF => {
            var LF, yF, EF;
            return null !== (LF = null === (yF = or) || void 0 === yF || null === (EF = yF.F_) || void 0 === EF ? void 0 : EF.call(yF, FF)) && void 0 !== LF ? LF : -1
          }
        })
      } catch (UF) {
        console.error(`${wH} the frame telemetry didn't start`, UF)
      }
    }

    function QJ(FF, LF) {
      try {
        var yF, EF, VF;
        const UF = mr && null !== (yF = null === (EF = xH) || void 0 === EF || null === (VF = EF.lastHeader) || void 0 === VF ? void 0 : VF.renderPending) && void 0 !== yF ? yF : 0;
        (0, aU.h)(LF, FF, MJ() && !(null !== OZ), UF)
      } catch (UF) {
        (0, aU.u)(), console.error(`${wH} the quality steps stopped`, UF)
      }
    }

    function MJ() {
      return null !== Hr && MA === Hr && !KA
    }

    function wJ(FF) {
      const LF = dr;
      dr = null;
      try {
        null === LF || void 0 === LF || LF.stop()
      } catch {}
      console.error(`${wH} the frame telemetry threw: it stops`, FF)
    }

    function aJ(FF) {
      var LF, yF, EF, VF;
      if ((0, SZ.c)().fire(FF), "message" === FF.type) {
        if (Fr++, FF.xN === VE.nd.ERROR && null !== rr) {
          var UF;
          const {
            text: LF,
            dropsCache: yF
          } = (0, HL.k)((new TextDecoder).decode(FF.payload));
          Dr ||= yF, (null === (UF = Xr) || void 0 === UF ? void 0 : UF.conn) === FF.conn && (Wr = LF)
        } else if (FF.xN === UE.sc.ResumeComplete) {
          var ZF;
          Rr = FF.conn, FF.conn === ar && (ar = 0, Mr = wr.has(FF.conn) ? 0 : FF.conn), null === (ZF = vr) || void 0 === ZF || ZF.resume.onResumeComplete(FF.conn)
        }
        return
      }
      FF.phase === VE.Q.Left ? Lr = FF.conn : FF.phase === VE.Q.Activated && (null === (LF = Xr) || void 0 === LF ? void 0 : LF.conn) === FF.conn ? Xr.activated = !0 : FF.phase === VE.Q.Resumed ? function(FF) {
        var LF, yF;
        qr = FF;
        const EF = vr;
        if (null === EF || 0 === EF.heldConn || (null === (LF = NN) || void 0 === LF ? void 0 : LF.conn) !== FF || !NN.resume || null === br) return;
        console.info(`${wH} the game resumed on conn ${FF}, waiting for its InitialInfo`);
        const VF = EF.heldConn;
        EF.heldConn = 0, NN.resume = !1, br.conn = FF, (null === (yF = Gr) || void 0 === yF ? void 0 : yF.conn) === VF && (Gr = {
          conn: FF,
          info: Gr.info
        }), iF.c.apply({
          shopInfo: null,
          _shopVersion: oL.c
        })
      }(FF.conn) : FF.phase === VE.Q.Held ? function(FF) {
        var LF;
        const yF = vr,
          EF = null !== (LF = null === yF || void 0 === yF ? void 0 : yF.pendingHold) && void 0 !== LF ? LF : null;
        if (null !== yF && null !== EF && EF.conn === FF) return yF.pendingHold = null, yF.heldConn = FF, qr = 0, console.warn(`${wH} the core holds the game, reconnecting`), void yF.resume.onDropped(EF.token);
        if (FF === qr) {
          qr = 0;
          const LF = xH;
          null === LF || LF.isStopped || (console.info(`${wH} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), TC(LF, "close", FF))
        }
      }(FF.conn) : FF.phase === VE.Q.Closed && (null === (yF = vr) || void 0 === yF || null === (EF = yF.pendingHold) || void 0 === EF ? void 0 : EF.conn) === FF.conn && (vr.heldConn === FF.conn ? function(FF) {
        const LF = FF.heldConn,
          yF = FF.dropCode;
        lC(FF, "refused"), console.info(`${wH} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          oC(LF, !1), fC(LF, yF, "", !0)
        }))
      }(vr) : vr.pendingHold = null), FF.phase !== VE.Q.Held && FF.phase !== VE.Q.Left && FF.phase !== VE.Q.Closed || (wr.add(FF.conn), FF.conn === Mr && (Mr = 0));
      const pF = Object.keys(VE.Q).find((LF => VE.Q[LF] === FF.phase)),
        uF = 0 === FF.code ? "" : ` (code ${FF.code})`;
      console.info(`${wH} conn ${FF.conn}: ${null!==pF&&void 0!==pF?pF:FF.phase}${uF}, ${Fr} raw messages so far`), (null === (VF = Hr) || void 0 === VF ? void 0 : VF.conn) !== FF.conn || FF.phase !== VE.Q.Left && FF.phase !== VE.Q.Closed || GC(null), Jr !== FF.conn || FF.phase !== VE.Q.Left && FF.phase !== VE.Q.Closed || (Jr = null, null === Hr && null === rr && aZ.c.setGame(void 0));
      for (const NF of [...cr]) try {
        NF(FF.conn, FF.phase, FF.code)
      } catch (HF) {
        (0, ZE.p)(HF, `${wH} a connection listener threw`)
      }
    }

    function RJ(FF, LF, yF, EF, VF, UF) {
      var ZF;
      if ((0, hZ.c)()) return;
      const pF = LF === VE.zd.WEBGPU,
        uF = EF === VE.zd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        HF = EF === VE.zd.RESTORE_LOST,
        NF = (0, ME.i)(or),
        rF = pF && "lost" === uF && function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, by.m)((0, Gy.g)()),
            yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== LF || void 0 === FF || !(0, Ry.t)(FF)) && (0, Fy.d)(gy, yF, fy)
        }(null === NF || void 0 === NF ? void 0 : NF.message),
        CF = pF && (0, by.o)(zr.adapter, yF, "lost" === uF, HF && !rF);
      null === (ZF = LA) || void 0 === ZF || ZF.reload(pF, yF, uF, null === NF || void 0 === NF ? void 0 : NF.message);
      const JF = pF && !rF ? (0, vE.Lb)(uF, VF, NF) : null;
      if (null !== JF) {
        (0, OE.countRenderLost)(uF, NF, zr);
        const LF = void 0 === NF ? "" : ` (${NF.message})`;
        return void FF.crash(OE.RENDER_RELOAD_SITE, new Error(`${(0,OE.renderReloadMessage)("webgpu",uF,yF)} and ${JF}${LF}`))
      }
      const GF = pF ? "webgpu" : "webgl1" === UF ? "webgl1" : "webgl";
      if ("lost" === uF && (0, hZ.D)(), !pF) {
        if (tA.gaveUp(), !(0, dL.j)()) {
          (0, OE.countRenderLost)(uF, NF, zr);
          const LF = void 0 === NF ? "" : ` (${NF.message})`;
          return void FF.crash(OE.RENDER_RELOAD_SITE, new OE.GraphicsLostError(`${(0,OE.renderReloadMessage)(GF,uF,yF)} and ${dL.e}${LF}`))
        }
        console.warn(`${wH} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, OE.reportRenderReload)(GF, yF, LN, {
        from: "game",
        cause: uF,
        restoreLost: HF,
        adapterRemembered: CF,
        error: NF,
        context: zr,
        session: AG(FF.sunShadowsHeld()),
        hiddenRestores: ty.d.restored,
        hiddenKillRetry: rF,
        hiddenRestoreFallback: EF === VE.zd.LOST ? ty.d.fallback : null
      }), (0, hZ.w)();
      const eF = (0, AF.g)();
      let bF = !1;
      const vF = () => {
        bF || (bF = !0, pF && "lost" !== uF ? fJ() : XA.reload(fJ, pF))
      };
      let QF = null;
      const MF = (0, AF.u)((() => {
        null !== QF && clearTimeout(QF), eF ? setTimeout(vF, gJ) : vF()
      }));
      !bF && eF && (QF = setTimeout((() => {
        MF(), vF()
      }), qJ))
    }
    const qJ = 9e4,
      gJ = 1e3;

    function fJ() {
      (0, hZ.w)(), XA.forget(), null === Hr && null === rr || (0, CV.d)(), queueMicrotask((() => {
        VJ(), (0, OE.flushCrashReports)(wL.c).then(wL.i, wL.i)
      }))
    }

    function tJ() {
      const FF = xH;
      null === FF || FF.isStopped || null === NN || iN || !FF.hasPendingCommands() || kJ(FF, !1, "budget")
    }

    function XJ(FF) {
      var LF;
      const yF = Hr;
      FF.persisted || null === yF || (null === (LF = NN) || void 0 === LF ? void 0 : LF.conn) !== yF.conn || NN.left || yF.leave()
    }

    function kJ(FF, LF, EF) {
      let VF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const ZF = iN;
      iN = !0;
      try {
        const pF = FF.rings.net.cursor >= kH;
        pF && "all" !== EF && !document.hidden && pG("backlog", `a shown tab's net-in is ${FF.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(FF, LF, EF, VF, UF, ZF) {
          var pF, uF, HF, NF, rF;
          if (KA) return !1;
          const AF = "animationFrame" === UF && !ZF,
            CF = performance.now();
          if (vG(FF, nJ), KA || FF.isStopped) return !1;
          TJ() && mN("modelsIn");
          sC(), BN = performance.now();
          const JF = BN;
          Lr = null, yr = !1, (0, dF.O)(), null === (pF = aN) || void 0 === pF || pF.beforeFrame(), KU(BN, FF), (0, dF.J)(BN, IJ), TN = !0;
          const eF = LF && xJ();
          var vF;
          null !== yN && null !== ty.d.beforeFrame(yN, BN, "game", eF) && (null === (vF = Br) || void 0 === vF || vF(FF));
          let QF;
          const MF = ON;
          ON = AF ? lN : SN;
          try {
            QF = FF.frame(BN, eF, EF)
          } finally {
            TN = !1, ON = MF
          }
          if (!QF) return !1;
          const wF = FF.lastFrameKind;
          null === (uF = LA) || void 0 === uF || uF.frame(FF, wF, {
            enteredMs: CF,
            coreStartMs: JF,
            caller: UF,
            netAll: EF,
            nested: ZF,
            skippedAnimationFrames: dN
          }), ZF || (dN = 0);
          xr.observe(null !== (HF = null === (NF = FF.lastHeader) || void 0 === NF ? void 0 : NF.chunksCancelled) && void 0 !== HF ? HF : 0);
          const aF = (0, wy.d)(wF);
          (function(FF) {
            null !== jp && jp.afterFrame(performance.now(), FF)
          })(aF), null === (rF = yA) || void 0 === rF || rF.frame(FF, BN), LF && (RA = aF);
          aF && ((0, xL.b)(), (0, Gy.e)(BN), jN = BN, GA.frame(BN), gA.end());
          if (null !== dr) try {
            dr.frameRan(FF, BN, performance.now(), wF)
          } catch (qF) {
            wJ(qF)
          }
          "drawn" === wF && YJ() && function() {
            for (const FF of [...KZ]) FF()
          }();
          FF.forEachNetOut(iJ);
          const RF = NN;
          null !== Lr && (null === RF || void 0 === RF ? void 0 : RF.conn) === Lr && dJ(RF, rL.m);
          jJ(FF), wA.watching && function(FF) {
            const LF = wA.frame(MA, FF.headerWord(UE.M.LoadSteps));
            if (null === LF) return;
            setTimeout((() => {
              Hr === LF && MA !== LF && (0, GF.y)()
            }), 0)
          }(FF);
          (function(FF) {
            const LF = 0 !== (FF.headerWord(UE.M.LoadSteps) & UE.S.JoinPreload);
            LF !== Cr && (Cr = LF, (0, OE.setCrashAdPreload)(LF), (0, dE.jb)())
          })(FF), LF && (! function(FF) {
            var LF, EF, VF, UF, ZF;
            if (null === Hr || !xJ()) return;
            const pF = FF.headerWord(UE.M.LoadSteps);
            null === JA || MA === Hr && !JA.frame(BN, 0 !== (pF & UE.V.TerrainDrawn)) || (JA = null);
            if (0 === (pF & UE.S.PlayerBound)) return;
            const uF = FF.lastHeader,
              HF = !mr || 0 === (null === uF || void 0 === uF ? void 0 : uF.renderPending);
            !uA && HF && (uA = !0, performance.mark(tH));
            if (MA === Hr) return;
            const NF = null !== (LF = null === uF || void 0 === uF ? void 0 : uF.firstView) && void 0 !== LF ? LF : VE.pb.NotYet;
            if (mr && NF === VE.pb.NotYet) return void(0, QV.m)();
            if (pA && (!0 !== (null === (EF = (0, FL.h)()) || void 0 === EF ? void 0 : EF.isSessionLive) || !HF)) return;
            var rF;
            MA = Hr, gA.shown(), (0, gZ.e)().view(), mr && null !== br && (0, SU.d)(br.game, null !== (rF = FF.firstViewTerrainCodes()) && void 0 !== rF ? rF : []);
            const AF = Hr;
            if (setTimeout((() => {
                if (Hr === AF) {
                  const FF = performance.now();
                  (0, QV.i)((() => {
                    Hr === AF && (0, GF.u)(FF)
                  }))
                }
              }), 0), null === (VF = IN) || void 0 === VF || VF.playable(), function() {
                clearTimeout(HN), HN = setTimeout((() => {
                  MJ() && wG((FF => {
                    let {
                      prefetchWorldgenWorker: LF
                    } = FF;
                    LF()
                  }))
                }), hH)
              }(), By(AF, aG), pA) return;
            pA = !0, eA.done(), GA.shown(), performance.mark(YZ.b), null === (UF = yA) || void 0 === UF || UF.view(), qp((() => gN)), (0, lV.o)("render") && Promise.all([yF.e(104), yF.e(65)]).then((() => yF(7559))).then((FF => {
              let {
                renderDebugPlayable: LF
              } = FF;
              LF()
            }), (FF => {
              console.warn("The render debug topic didn't load", FF)
            }));
            const CF = Math.round(performance.now()),
              JF = FF.readViewQueuedPrograms();
            null !== JF && (0, GF.Q)("wasm_view_links", CF, (0, bF.ic)(JF));
            const eF = null === CA || null === rA ? 0 : Math.max(0, rA - CA),
              vF = null === CA ? null : Math.max(0, CF - CA),
              QF = mr ? FF.readFirstViewWait(eF, null !== vF && void 0 !== vF ? vF : 0) : null;
            null !== QF && (0, GF.P)(QF);
            let MF = null;
            if (mr && NF !== VE.pb.Drawn) {
              const LF = NF === VE.pb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: yF
                } = SJ(FF);
              if (console.warn(`${wH} playable at ${CF} ms on the first view's ${LF} backstop, ${yF}: it wasn't drawn whole in time`), MF = {
                  backstop: LF,
                  cause: yF
                }, (0, GF.Q)("wasm_view_backstop", CF, `${LF}:${yF}`), "long" === LF) {
                var wF, aF;
                const LF = null !== (wF = null === (aF = br) || void 0 === aF ? void 0 : aF.game) && void 0 !== wF ? wF : "";
                JA = new JV.b((() => {
                  const {
                    cause: yF,
                    census: EF
                  } = SJ(FF);
                  (0, OE.reportFirstViewNoTerrain)(LF, yF, EF, LN), (0, iL.t)("noTerrain")
                }))
              }
            } else console.info(`${wH} playable at ${CF} ms${mr?"":" (no renderer)"}`);
            null === (ZF = LA) || void 0 === ZF || ZF.playable({
              at: CF,
              sinceBoundMs: vF,
              rendererBound: mr,
              shownBy: MF
            }), setTimeout(Or, 0), (0, Zy.e)().catch((FF => {
              console.error(`${wH} item sprites didn't load, so item particles show the missing texture`, FF)
            })), AZ.e.warm()
          }(FF), aF && null !== Hr && 0 !== (FF.headerWord(UE.M.LoadSteps) & UE.V.MeshLanded) && (aA = Hr), (0, CZ.g)(null !== Hr && aA === Hr && MA !== Hr), (0, CZ.i)(null !== Hr), (0, CZ.j)(null !== Hr && MA === Hr));
          (0, aE.Q)(FF, {
            worldgen: AN,
            mesh: eN
          }),
          function(FF) {
            FF.forEachEvent(mU);
            for (const LF of cU) try {
              (0, nU.d)(LF)
            } catch (qF) {
              if ((0, ZE.i)(qF)) {
                FF.crashOn(aE.l, qF);
                break
              }
              console.error(`${DU} an input action listener threw`, qF)
            }
            cU.length = 0
          }(FF), VF && (0, My.e)();
          return !FF.isStopped
        }(FF, LF, "all" === EF || pF, VF, UF, ZF)
      } finally {
        iN = ZF, ZF || (sN = performance.now(), AC())
      }
    }

    function PJ(FF) {
      console.error(`${wH} a frame-start listener threw`, FF)
    }

    function nJ() {
      var FF, LF, yF, EF;
      null === (FF = qN) || void 0 === FF || FF.drain(BH, oH), null === (LF = kN) || void 0 === LF || LF.drain(BH), null === (yF = PN) || void 0 === yF || yF.drain(performance.now()), lr(BH), null === (EF = tN) || void 0 === EF || EF.drain()
    }

    function IJ(FF) {
      console.error(`${wH} a before-frame listener threw`, FF)
    }

    function DJ(FF) {
      var LF, yF;
      const EF = xH;
      if (null === EF) return;
      if (mJ()) return void GA.shown();
      const VF = GA.end(FF, performance.now());
      if (null === VF) return;
      const {
        cause: UF,
        census: ZF,
        loadSteps: pF
      } = SJ(EF), uF = {
        cause: UF,
        bound: 0 !== (pF & UE.S.PlayerBound),
        preload: 0 !== (pF & UE.S.JoinPreload),
        startupLoaded: xJ(),
        renderPending: null !== (LF = null === (yF = EF.lastHeader) || void 0 === yF ? void 0 : yF.renderPending) && void 0 !== LF ? LF : 0,
        wait: EF.readFirstViewWait(0, 0),
        canvasEmpty: null !== ir && (0, GV.d)(ir.element, ir.canvas)
      };
      uF.bound && null === uF.wait && console.warn(`${wH} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, OE.reportFirstViewUnshown)(QA, VF, uF, ZF, LN), "hidden" !== FF && "pagehide" !== FF || (0, OE.flushCrashReports)(wL.c)
    }

    function WJ() {
      document.hidden ? (qA = !0, DJ(cJ())) : GA.pageShown(performance.now())
    }

    function KJ() {
      DJ(document.hidden ? cJ() : "pagehide")
    }

    function cJ() {
      return (0, gE.b)(performance.now()) ? "ad" : "hidden"
    }

    function mJ() {
      var FF;
      return !0 === (null === (FF = xH) || void 0 === FF ? void 0 : FF.isStopped) || KA || (0, hZ.c)()
    }

    function hJ() {
      var FF, LF, yF;
      return null !== (FF = null !== (LF = null === (yF = br) || void 0 === yF ? void 0 : yF.game) && void 0 !== LF ? LF : Ar) && void 0 !== FF ? FF : ""
    }

    function zJ() {
      bA || (bA = !0, eA.start(performance.now(), document.hidden, EN && null !== xH ? "core_ready" : "boot") && (vA = !0, document.addEventListener("visibilitychange", oJ), window.addEventListener("pagehide", sJ), kA && (uF.j.subscribe("leftPlayPage", (() => {
        BJ("left")
      })), uF.j.subscribe("joinFailed", (() => {
        eA.done()
      }))), (0, OE.warmCrashCounts)()))
    }

    function BJ(FF) {
      var LF, yF;
      if (mJ() || "left" !== FF && kA && !(0, qE.f)(window.location.pathname)) return void eA.done();
      const EF = performance.now(),
        VF = eA.end(FF, EF);
      if (null === VF) return;
      const UF = null !== (LF = null === (yF = (0, AF.d)()) || void 0 === yF ? void 0 : yF.endedAt) && void 0 !== LF ? LF : null,
        ZF = (0, AF.g)() ? "showing" : null !== UF && UF >= EF - VF.waitedMs ? "shown" : "none";
      (0, OE.reportBootUnshown)(hJ(), VF, {
        matchmaking: (0, Ey.d)(),
        pack: (0, eF.c)(),
        videoAd: ZF
      }, LN), "hidden" !== FF && "pagehide" !== FF || (0, OE.flushCrashReports)(wL.c)
    }

    function oJ() {
      document.hidden ? BJ("hidden") : eA.pageShown(performance.now())
    }

    function sJ() {
      BJ(document.hidden ? "hidden" : "pagehide")
    }

    function SJ(FF) {
      const LF = (0, FL.h)(),
        yF = (0, FL.x)(),
        EF = null === LF || null === yF ? null : yF.readDrawCensus(LF.api),
        VF = FF.headerWord(UE.M.LoadSteps);
      return {
        cause: (0, JV.m)(VF, EF),
        census: EF,
        loadSteps: VF
      }
    }
    const lJ = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function OJ(FF) {
      return Object.entries(lJ).filter((LF => {
        let [yF] = LF;
        return 0 !== (FF & UE.V[yF])
      })).map((FF => {
        let [, LF] = FF;
        return LF
      }))
    }

    function jJ(FF) {
      var LF;
      if (pA) return void
      function(FF) {
        var LF;
        const yF = !0 === (null === (LF = Xr) || void 0 === LF ? void 0 : LF.activated) ? Xr.join : null,
          EF = NA.take(FF.headerWord(UE.M.LoadSteps), {
            activated: yF,
            joining: rr,
            joined: null !== Hr
          });
        if (0 === EF) return;
        const VF = performance.now();
        for (const UF of OJ(EF))(0, GF.D)(UF, VF)
      }(FF);
      if (null === rA && xJ() && (rA = performance.now()), null === Hr || 0 === (FF.headerWord(UE.M.LoadSteps) & UE.S.PlayerBound) ? CA = null : CA ??= performance.now(), null === rr && null === Hr) return;
      null === rA || AA || (AA = !0, (0, GF.Q)("wasm_startup_loaded", rA));
      let yF = 0;
      null !== Hr ? yF = -1 : !0 === (null === (LF = Xr) || void 0 === LF ? void 0 : LF.activated) && (yF = ~UE.V.TerrainDrawn);
      const EF = FF.headerWord(UE.M.LoadSteps) & yF & ~HA;
      if (0 === EF) return;
      HA |= EF;
      const VF = performance.now();
      0 !== (EF & UE.V.PlayerChunk) && (eA.done(), GA.playerChunk(VF, document.hidden), QA = hJ(), (0, OE.warmCrashCounts)());
      for (const UF of OJ(EF))(0, GF.Q)(UF, VF)
    }

    function YJ() {
      return mr && xJ()
    }

    function xJ() {
      return nN && TJ()
    }

    function TJ() {
      return null === qN || qN.startupDone
    }

    function iJ(FF, LF) {
      const yF = NN;
      (null === yF || void 0 === yF ? void 0 : yF.conn) === FF ? dJ(yF, LF) : Ur++
    }

    function dJ(FF, LF) {
      const {
        ws: yF
      } = FF;
      return yF.readyState === WebSocket.OPEN ? (yF.send(LF), !0) : yF.readyState === WebSocket.CONNECTING && FF.pendingBytes + LF.byteLength <= WH ? (FF.pending.push(LF.slice()), FF.pendingBytes += LF.byteLength, !0) : (Ur++, !1)
    }

    function FG() {
      return null !== Hr && YJ()
    }

    function LG() {
      var FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, bF, vF;
      KA = !0, fA.stop(), gA.end(), (0, fp.endLookDebugTake)(), jp = null, SC(), (0, dF.N)().unlockPointer(), (0, dF.K)(null), null === (FF = RN) || void 0 === FF || FF(), RN = null, null === (LF = (0, FL.x)()) || void 0 === LF || LF.followCursorAim(null), (0, My.M)(), (0, FL.f)(), FN.stop(), null === (yF = VA) || void 0 === yF || yF(), VA = null, null === (EF = UA) || void 0 === EF || EF(), UA = null, null === (VF = ZA) || void 0 === VF || VF(), ZA = null, (0, gZ.n)(), wp(null), null === (UF = dr) || void 0 === UF || UF.stop(), dr = null, null === (ZF = FA) || void 0 === ZF || ZF.stop(), FA = null, (0, MV.j)(null), null === (pF = rN) || void 0 === pF || pF(), rN = null, null === (uF = AN) || void 0 === uF || uF.stop(), AN = null, null === (HF = eN) || void 0 === HF || HF.stop(), eN = null, null !== (NF = iH) && void 0 !== NF && null !== (rF = NF.textures) && void 0 !== rF && rF.assets && (0, QZ.j)(null), null === (AF = iH) || void 0 === AF || AF.stop(), iH = null, dH = null;
      const QF = bN;
      bN = null, QF && (QF.stop(), eG(QF)), null === (CF = kN) || void 0 === CF || CF.dispose(), kN = null, null === (JF = PN) || void 0 === JF || JF.dispose(), PN = null, qN = null, null === (GF = fN) || void 0 === GF || GF(), fN = null, null === (eF = wN) || void 0 === eF || eF(), wN = null, null !== xN && (clearTimeout(xN), xN = null), null === (bF = aN) || void 0 === bF || bF.stop(), aN = null, pC(), aZ.c.release(), cC();
      const MF = tN;
      tN = null;
      try {
        null === MF || void 0 === MF || MF.dispose()
      } catch (wF) {
        console.warn(`${wH} the sky's images didn't release`, wF)
      }(0, JZ.k)(null), null === (vF = jH) || void 0 === vF || vF.pagePreviews().endSession(null === (0, sL.n)())
    }

    function yG(FF) {
      if (!(0, HF.e)() || null !== BA) return;
      let LF = null,
        yF = null,
        EF = !1,
        VF = !1;
      const UF = {
        cancel: () => {
          var FF;
          EF = !0, VF || (0, gZ.e)().releaseHeld(), null !== LF && (clearTimeout(LF), LF = null), null === (FF = yF) || void 0 === FF || FF(), yF = null, BA === UF && (BA = null)
        }
      };
      BA = UF;
      let ZF = performance.now();
      const pF = () => {
          LF = setTimeout(uF, 500)
        },
        uF = () => {
          var uF, NF;
          if (LF = null, EF) return;
          const rF = (AF = function(FF) {
            var LF, yF;
            const EF = xH;
            return {
              on: (0, HF.e)(),
              playPage: kA,
              sessionLive: EN && null !== EF && !EF.isStopped && !KA && !zA,
              inGame: null !== Hr || null !== rr || null !== Xr,
              replay: FF,
              leaveShown: null !== nr || null !== vr,
              socketOpen: null !== NN && !NN.left,
              leaveUnwalked: yr || iN || TN,
              previewsOpen: null !== jH && !jH.pagePreviews().canDropInstance(),
              previewsStopped: null !== (LF = null === (yF = jH) || void 0 === yF ? void 0 : yF.pagePreviews().isStopped) && void 0 !== LF && LF,
              loaderCan: (0, SL.d)()
            }
          }(FF())).on ? AF.playPage ? AF.sessionLive ? AF.inGame ? {
            reason: "inGame",
            wait: "never"
          } : AF.replay ? {
            reason: "replay",
            wait: "never"
          } : AF.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : AF.loaderCan ? AF.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : AF.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : AF.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : AF.previewsOpen ? {
            reason: "previewsOpen",
            wait: "previews"
          } : null : {
            reason: "loaderCannot",
            wait: "never"
          } : {
            reason: "noSession",
            wait: "never"
          } : {
            reason: "notPlayPage",
            wait: "never"
          } : {
            reason: "off",
            wait: "never"
          };
          var AF;
          if (null === rF) return VF = !0, UF.cancel(), void
          function() {
            var FF, LF, yF, EF, VF, UF, ZF, pF;
            const uF = xH;
            if (null === uF) return;
            const HF = performance.now();
            let NF = null;
            try {
              NF = (0, sL.p)()
            } catch {
              NF = null
            }
            const rF = null === NF ? 0 : NF.buffer.byteLength / 1048576;
            uF.retire(), LG(), null === (FF = hA) || void 0 === FF || FF(), hA = null;
            const AF = null === (LF = null === (yF = jH) || void 0 === yF ? void 0 : yF.pagePreviews().dropInstance()) || void 0 === LF || LF;
            null === (EF = mA) || void 0 === EF || null === (VF = EF.__destroy_into_raw) || void 0 === VF || VF.call(EF), mA = null, xH = null, yN = null, BH = null, oH = null, mr = !1, or = null, (0, ay.h)(null), hr = null, ir = null, IN = null, nN = !1, dA.forgetInstance(), null === (UF = jH) || void 0 === UF || UF.pageBuiltInAnimationPack().forgetInstance(), null === (ZF = Sy.wasmNetReady) || void 0 === ZF || ZF.call(Sy, (() => 0)), delete window[Fp], vN = null;
            const CF = IA;
            if (IA = null, DA = null === CF ? 0 : Xy(CF), null === (pF = nA) || void 0 === pF || pF.remove(), nA = null, !AF) return void UJ("the previews kept the page's renderer as the core recycled");
            try {
              var JF;
              null === (JF = NF) || void 0 === JF || JF.grow(0)
            } catch (GF) {
              console.warn(`${wH} the old core's memory would not detach its views`, GF)
            }
            if ((0, Up.k)(), !(0, SL.s)()) return void UJ("the loader kept the core's instance as it recycled");
            NF = null, EN = !1, ZN = UN(), KA = !1, zA = !0, oA++, FN.resume(), (0, hZ.b)(), globalThis.__bloxdCoreRecycles = oA, console.info(`${wH} core recycled: ${rF.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-HF)} ms`)
          }();
          const CF = null !== (uF = null === (NF = jH) || void 0 === NF ? void 0 : NF.pagePreviews()) && void 0 !== uF ? uF : null;
          if ("previews" !== rF.wait || null === CF) return "poll" !== rF.wait || performance.now() - ZF >= 15e3 ? (UF.cancel(), void console.info(`${wH} core kept: ${rF.reason}`)) : void pF();
          yF = CF.onIdle((() => {
            yF = null, EF || (ZF = performance.now(), pF())
          }))
        };
      (0, HF.d)().then((FF => {
        if (!EF) {
          if (null !== FF) return UF.cancel(), void console.info(`${wH} core kept: ${FF}`);
          ZF = performance.now(), pF()
        }
      }))
    }

    function EG() {
      FN.freeSounds()
    }

    function VG() {
      var FF;
      if (null === (FF = BA) || void 0 === FF || FF.cancel(), !zA) return;
      zA = !1;
      const LF = performance.now();
      TA(cA, (() => {})), ZN.then((FF => {
        console.info(`${wH} core rebooted after recycle ${oA}: ${null===FF?"failed":"running"} in ${Math.round(performance.now()-LF)} ms`)
      }))
    }

    function UG(FF, LF) {
      var yF, EF;
      const VF = null !== (yF = null === (EF = bN) || void 0 === EF ? void 0 : EF.details()) && void 0 !== yF ? yF : {},
        UF = FF.site === RH || FF.site === qH || FF.site === OE.RENDER_RELOAD_SITE || FF.site === gH ? FF.error instanceof WebAssembly.RuntimeError || FF.error instanceof JE.c : !(0, vE.S)(FF.error) && (0, aE.L)(FF);
      UF && FF.error instanceof Error && (0, sL.R)(FF.error);
      const ZF = UF || FF.site === aE.y ? (0, OE.readTrap)(FF.error) : null,
        pF = null !== ZF && (0, uE.e)(ZF.kind, ZF.refusedBytes) ? ZF.refusedBytes : 0,
        uF = (0, oE.k)(),
        HF = null === vN ? (0, HZ.p)(function() {
          try {
            return (0, sL.p)().buffer.byteLength
          } catch {
            return 0
          }
        }(), pF, uF) : vN.ceilingMayRefuse(pF, uF),
        NF = pF > 0 && !HF && ZJ() && !(0, hZ.c)() ? (0, oE.l)() : void 0;
      var rF;
      if (LG(), (0, hZ.c)()) return XA.releaseNow(), console.warn(`${wH} the session stopped at ${FF.site} as the page reloads`, FF.error), void((0, vE.S)(FF.error) || (null === (rF = FF.header) || void 0 === rF ? void 0 : rF.lastError) === VE.Y.CoreBusy || (0, OE.reportStoppedCore)(FF, LF, ZF, {
        memoryDetails: VF,
        memoryStep: NF
      }));
      (0, OE.showCrash)(FF, LF, ZF, {
        memoryDetails: VF,
        memoryStep: NF
      })
    }

    function ZG(FF) {
      var LF, yF;
      let {
        text: EF,
        reload: VF,
        stillBlocked: UF
      } = FF;
      if (WA) return;
      WA = !0, eA.done(), (0, dE.xb)(), null === (LF = nr) || void 0 === LF || LF.abort(), nr = null, aZ.c.release();
      const ZF = kA ? null !== (yF = EF.cancel) && void 0 !== yF ? yF : "general:back" : null;
      !async function(FF, LF, yF) {
        let EF = FF;
        for (; await mL(EF) && LF;) {
          if (null === yF || Py(!1) || Py(!0)) return void(0, wL.i)();
          EF = yF
        }
        kA && (0, wL.g)("/")
      }({
        ...EF,
        cancel: ZF
      }, VF, null === UF ? null : {
        ...UF,
        cancel: ZF
      })
    }

    function pG(FF, LF) {
      const yF = performance.now();
      return !(yF - Er[FF] < KH) && (Er[FF] = yF, console.warn(`${wH} ${LF}`), !0)
    }

    function uG(FF) {
      const {
        input: LF,
        net: yF,
        worker: EF
      } = FF.rings, VF = FF.optionsDropped, UF = LF.dropped + VF + yF.dropped + EF.dropped + Ur;
      UF !== Vr && pG("dropped", `${UF} records dropped so far (input ${LF.dropped}, options ${VF}, net ${yF.dropped}, worker ${EF.dropped}, net-out ${Ur})`) && (Vr = UF)
    }

    function HG() {
      var FF, LF;
      const yF = (0, iE.f)();
      if (null === yF) return null;
      const EF = (0, qZ.j)((0, AV.f)(yF), (0, gZ.e)().distanceCeiling());
      return {
        ...EF,
        horizontal: Math.min(EF.horizontal, null !== (FF = null === (LF = bN) || void 0 === LF ? void 0 : LF.shedDistanceInUse()) && void 0 !== FF ? FF : 1 / 0)
      }
    }

    function NG(FF) {
      var LF;
      return (null === (LF = IA) || void 0 === LF ? void 0 : LF.surface) === FF
    }
    const rG = new WeakSet;

    function AG(FF) {
      var LF, yF;
      return {
        samples: mr ? Tr : null,
        sunShadows: FF,
        renderDistance: null !== (LF = null === (yF = HG()) || void 0 === yF ? void 0 : yF.horizontal) && void 0 !== LF ? LF : null
      }
    }

    function CG(FF) {
      Ar = FF, (0, dE.jb)()
    }

    function JG() {
      var FF, LF, yF;
      const EF = HG();
      return {
        ...null === (FF = bN) || void 0 === FF ? void 0 : FF.pageKillSnapshot(),
        renderDistance: null !== (LF = null === EF || void 0 === EF ? void 0 : EF.horizontal) && void 0 !== LF ? LF : null,
        renderDistanceVertical: null !== (yF = null === EF || void 0 === EF ? void 0 : EF.vertical) && void 0 !== yF ? yF : null,
        chunkCap: QN,
        budgetBasis: MN,
        renderBackend: (0, hZ.N)(),
        adPreload: Cr,
        ...(0, gZ.e)().snapshot(),
        ...oA > 0 && {
          coreRecycles: oA
        },
        ...(0, TF.j)(),
        ...(0, Lp.g)(),
        ...(0, FV.e)(Ar)
      }
    }

    function GG() {
      var FF, LF, yF, EF;
      if (null === bN) return zA ? function() {
        const FF = new Ap.b(null, {
            storedChunks: () => 0,
            gpuBytes: () => DA,
            jsHeapBytes: Ap.f,
            jsHeapFloorBytes: (0, Ap.d)((0, EV.e)())
          }),
          LF = (0, sL.N)() ? (0, sL.p)().buffer.byteLength : 0;
        return FF.read(LF), {
          wasmMainMiB: Math.round(LF / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: oA,
          ...FF.snapshot(),
          renderBackend: (0, hZ.N)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const VF = null !== (FF = null === (LF = ir) || void 0 === LF ? void 0 : LF.canvas) && void 0 !== FF ? FF : null;
      return {
        ...bN.pageKillSnapshot(),
        renderBackend: (0, hZ.N)(),
        canvasW: null !== (yF = null === VF || void 0 === VF ? void 0 : VF.width) && void 0 !== yF ? yF : null,
        canvasH: null !== (EF = null === VF || void 0 === VF ? void 0 : VF.height) && void 0 !== EF ? EF : null,
        canvasMP: null === VF ? null : Math.round(VF.width * VF.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === VF ? null : Tr,
        ...oA > 0 && {
          coreRecycles: oA
        }
      }
    }

    function eG(FF) {
      var LF;
      console.info(`${wH} wasm memory at the session's end`, FF.details());
      const {
        wasmMainMiB: yF,
        wasmWorkersMiB: EF,
        peakStoredChunks: VF
      } = FF.pageKillSnapshot(), UF = navigator.deviceMemory;
      (0, vF.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: yF,
        wasmWorkersMiB: EF,
        peakStoredChunks: VF
      }, {
        client: "wasm",
        renderBackend: null !== (LF = (0, hZ.N)()) && void 0 !== LF ? LF : "none",
        os: (0, LV.getOperatingSystem)(),
        deviceMemory: String(null !== UF && void 0 !== UF ? UF : "unreported")
      })
    }

    function bG() {
      null !== bN && (bN.refreshStats(), eG(bN))
    }

    function vG(FF, LF) {
      if (!FF.isStopped) try {
        LF()
      } catch (yF) {
        FF.crash(aE.C, yF)
      }
    }

    function QG() {
      return CN ??= yF.e(97).then((() => yF(55425))).catch((FF => {
        throw CN = null, FF
      })), CN
    }
    async function MG() {
      const {
        createWorldgenWorker: FF,
        worldgenWorkerReady: LF
      } = await QG();
      return await LF(), FF
    }

    function wG(FF) {
      var LF;
      null === (LF = CN) || void 0 === LF || LF.then(FF, (() => {}))
    }
    const aG = {
      joined: () => Hr,
      halted: () => KA
    };

    function RG() {
      return performance.now() - Math.max(sN, SN) >= cH
    }

    function qG(FF) {
      const LF = document.hidden || YN ? "all" : "budget";
      YN = !0;
      const yF = kJ(FF, !1, LF, !0, "starved");
      var EF;
      yF && (uG(FF), null === (EF = bN) || void 0 === EF || EF.afterFrame());
      return yF
    }

    function gG(FF) {
      FF.isStopped || 0 === FF.rings.net.cursor || RG() && !qG(FF) || FF.rings.net.cursor > 0 && performance.now() - SN >= cH / 2 && function(FF) {
        xN ??= setTimeout((() => {
          xN = null, gG(FF)
        }), cH)
      }(FF)
    }

    function fG(FF, LF) {
      return async function(FF, LF, yF) {
        let {
          stop: EF,
          stillWanted: VF,
          beforeReload: UF
        } = yF;
        const ZF = await (0, sU.j)(FF, {
          stillWanted: VF,
          beforeReload: async () => {
            EF(), await Promise.all([(0, OE.flushCrashReports)(wL.c), null === UF || void 0 === UF ? void 0 : UF()])
          },
          reload: wL.i
        });
        return ZF || LF(), ZF
      }(FF, LF, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: LG
      })
    }
    let tG = !1;

    function XG() {
      return tG = !0, async function(FF, LF, EF) {
        const {
          gamePackSource: VF
        } = await yF.e(157).then((() => yF(44473)));
        await eJ.packStep(FF, ((yF, UF) => yF.packForGame(FF, VF(LF), UF, EF)), EF)
      }(...arguments)
    }

    function kG(FF) {
      ! function(FF, LF) {
        FF((FF => {
          null === FF || void 0 === FF || FF.subscribe((FF => {
            let {
              pack: yF,
              gameSource: EF
            } = FF;
            LF(null === EF || null === yF ? null : {
              pack: yF,
              source: "" === EF ? null : EF
            })
          }))
        }))
      }(CJ, FF)
    }
    let PG = !1,
      nG = null,
      IG = !1,
      DG = !1;

    function WG() {
      var FF;
      PG || (PG = !0, KL = (FF, LF) => (0, fL.A)(tL.f.get().getCurrentLanguageCode(), FF, LF), xA("play", QL), (0, CF.t)(new YG), pF.gameBridge.attach(uL), BG().catch((() => {})), (0, FL.A)((FF => {
        PL(FF.setTextHost)
      })), FF = mG, Ir.add(FF), function(FF) {
        for (const LF of KN) FF(LF);
        cN.add(FF)
      }((FF => {
        cG(KG[FF])
      })))
    }
    const KG = {
      booted: UF.q.INITIALISE_NOA,
      texturesIn: UF.q.REGISTRATION,
      modelsIn: UF.q.SETUP_LIFEFORMS
    };

    function cG(FF) {
      uF.j.Hr("matchmakeAndPlayStepCompleted", {
        step: FF,
        totalSubSteps: 1
      })
    }

    function mG(FF) {
      if (!IG) return;
      const {
        gameNameWithVariation: LF,
        lobbyName: yF
      } = (0, CF.b)();
      if (FF.code === EF.e.serverUpdating.code && !(0, CF.m)()) return (new YG).leaveLive(), void zG(LF, yF);
      OF.b.leftGame(LF, FF.code), uF.j.Hr("unwantedLeftGame", {
        reason: hG(FF),
        requiresRefresh: FF.requiresRefresh,
        canReconnect: null !== FF.reconnect,
        automaticallyReconnect: FF.reconnecting,
        canPlayAgain: FF.canPlayAgain,
        gameNameWithVariation: LF,
        lobbyName: yF,
        leaveCode: FF.code
      }), (new YG).leaveLive()
    }

    function hG(FF) {
      return null !== FF.reasonKey ? {
        translationKey: FF.reasonKey
      } : "gameOrPluginKick" === FF.name ? (0, hL.b)(FF.reason) : `You have disconnected from the server.\n${FF.reason}`
    }

    function zG(FF, LF) {
      var EF;
      EF = (0, NF.z)(FF, LF), Promise.resolve().then((() => yF(2001))).then((FF => {
        let {
          navigatePreserveSearch: LF
        } = FF;
        LF(EF)
      })).catch((FF => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", FF), (0, wL.g)(EF)
      }))
    }

    function BG() {
      return nG ??= Promise.all([yF.e(100), yF.e(102), yF.e(101), yF.e(103), yF.e(99), yF.e(119), yF.e(343), yF.e(344), yF.e(109), yF.e(331), yF.e(311), yF.e(302), yF.e(121), yF.e(63)]).then((() => yF(44397))).then((FF => {
        try {
          FF.attachPlayGameSources()
        } catch (LF) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", LF),
            function(FF) {
              ZN.then((LF => {
                null === LF || LF.isStopped || KA ? console.warn(`${wH} the play sources threw as they attached, after the client stopped`, FF) : UG({
                  site: gH,
                  error: FF,
                  header: null
                }, LN)
              }))
            }(LF), LF
        }
      }), (FF => {
        throw nG = null, new FL.d(FF)
      })), nG
    }

    function oG() {
      const FF = (0, NL.f)().catch((FF => {
        throw new FL.d(FF)
      }));
      return Promise.all([BG(), FF]).then((() => {}))
    }
    async function sG(FF, LF) {
      WG(), tG = !0, IG = !0;
      let yF = {
          place: FF.place,
          matchedAt: FF.matchedAt
        },
        ZF = FF.place.gameNameWithVariation;
      const pF = (0, AF.g)();
      let uF = null;
      const HF = await LC({
        matchmake: async () => {
          let LF = yF;
          if (yF = null, null === LF) {
            const yF = await FF.rematch();
            if (yF.isError()) throw uF = yF.asError().forward(), new Error(yF.asError().message);
            LF = {
              place: yF.getValue(),
              matchedAt: performance.now()
            }
          }
          ZF = LF.place.gameNameWithVariation, await (0, eF.e)();
          return {
            target: await (0, CL.h)(FF.userContext, LF.place, JJ(), pF),
            matchedAt: LF.matchedAt,
            freshMs: CL.e
          }
        },
        pageReady: oG,
        onFailure: (FF, LF) => {
          null === uF && function(FF, LF) {
            eA.done(), (0, OE.reportPageJoinFailure)(FF, LN, LF)
          }(FF, {
            sinceJoinStartMs: LF,
            game: ZF
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => FF.userContext.invalidateTrafficCode(),
        signal: LF
      });
      switch (HF.kind) {
        case "joined":
          if (pF) {
            setTimeout((() => {
              zF.ready()
            }), 0);
            const {
              game: FF
            } = HF;
            (0, AF.u)((() => {
              FF.endJoinAd() && ((0, GF.C)(), zF.adEnded())
            }))
          }
          return DG || (DG = !0, SF.g.setItem(oF.Zb, SF.g.getItem(oF.Zb) + 1), (0, sF.is99NightsCrazyGamesBundle)() && SF.g.setItem(oF.Xb, SF.g.getItem(oF.Xb) + 1)), IG ? (cG(UF.q.CONNECT_TO_GAME_SERVER), cG(UF.q.SHADER_PACK), function() {
            var FF, LF;
            return null !== (FF = null === (LF = IN) || void 0 === LF ? void 0 : LF.runsInJoinedGame()) && void 0 !== FF && FF
          }() && (0, BF.reportShaderPackSession)(FF.userContext, ZF).catch((FF => {
            console.error("Failed to report the shader pack session", FF)
          })), function() {
            const FF = function() {
              var FF, LF;
              return null !== (FF = null === (LF = IN) || void 0 === LF ? void 0 : LF.couldntRunInJoinedGame()) && void 0 !== FF ? FF : null
            }();
            null !== FF && (0, BF.reportShaderPackCouldntRun)(FF)
          }(), VF.d.value(void 0)) : jG("The server ended the game as it joined");
        case "failed":
          if (!HF.reloading) {
            if (null !== uF) return uF;
            if ((HF.error instanceof rL.n || HF.error instanceof rL.e) && HF.error.code === EF.e.serverUpdating.code) {
              if (LF.aborted) return jG("Left the game while it loaded");
              const {
                gameNameWithVariation: FF,
                lobbyName: yF
              } = (0, CF.b)();
              return zG(FF, yF), jG("The server is updating")
            }
            return HF.error instanceof ML.d ? VF.d.errorWithCode(HF.error.messageKey, UF.q.SHADER_PACK, {
              severity: "medium"
            }) : VF.d.errorWithCode(function(FF) {
              if (FF instanceof rL.y || FF instanceof xF.g) return FF.message;
              if (SG(FF)) return (0, HL.i)(FF.code, FF.serverText);
              return HL.e
            }(HF.error), UF.q.CONNECT_TO_GAME_SERVER, {
              error: lG(HF.error) ? HF.error : void 0,
              severity: OG(HF.error),
              gameServerUnreachable: (0, AL.c)(HF.error),
              joinFailure: (0, AL.h)(HF.error),
              rematch: (0, jF.d)(HF.error),
              gameRefused: (0, YF.b)(HF.error)
            })
          }
          return jG("Reloading into the new build");
        case "stopped":
          return jG("The game client stopped, and shows why");
        case "hL":
          return jG("Left the game while it loaded")
      }
    }

    function SG(FF) {
      return FF instanceof rL.n || FF instanceof rL.e && "attach" !== FF.stage
    }

    function lG(FF) {
      return !(FF instanceof rL.y) && !SG(FF) && void 0 === (0, AL.c)(FF)
    }

    function OG(FF) {
      return SG(FF) ? FF instanceof rL.e && (0, HL.h)(FF.code).requiresRefresh ? "medium" : "low" : lG(FF) || FF instanceof rL.y ? "medium" : "low"
    }

    function jG(FF) {
      return VF.d.errorWithCode(FF, UF.q.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        hL: !0
      })
    }
    class YG {
      leave(FF) {
        if ((0, TF.b)()) {
          var LF, yF;
          if ((0, ZF.b)()) return;
          (0, JF.b)(!0 === (null === (LF = (0, TF.p)()) || void 0 === LF || null === (yF = LF.currentViewer) || void 0 === yF ? void 0 : yF.unsavedChanges), FF)
        } else this.leaveLive()
      }
      leaveLive() {
        var FF;
        tG && (null === (FF = JJ()) || void 0 === FF || FF.endGamePack());
        if (!IG) return;
        IG = !1, (0, lF.e)();
        try {
          var LF;
          null === (LF = (0, FL.x)()) || void 0 === LF || LF.clearWasmCameraScreen()
        } catch (EF) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", EF)
        }
        const {
          gameNameWithVariation: yF
        } = (0, CF.b)();
        try {
          vC((0, HF.e)())
        } finally {
          (0, CF.x)({
            websocketUrl: null
          }), uF.j.Hr("leaveGame", {
            gameNameWithVariation: yF
          }), (0, rF.Y)(), yG(TF.b)
        }
      }
      isReplay() {
        return (0, TF.b)()
      }
    }
  },
  44290: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => EF,
      i: () => pF,
      m: () => ZF
    });
    const EF = 12e4,
      VF = 3e4,
      UF = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: FF => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", FF), () => {
          document.removeEventListener("visibilitychange", FF)
        })
      };

    function ZF(FF) {
      return `it sent no start within ${Math.round(FF)} ms`
    }
    class pF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UF;
        this.timeoutMs = FF, this.onTimeout = LF, this.now = yF, this.visibility = EF, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = EF.listen((() => {
          this.onVisibility()
        })), EF.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const FF = this.step;
        return null === FF ? 0 : Math.min(this.now() - FF.at, FF.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const FF = this.timeoutMs - this.counted;
        if (FF <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const LF = Math.min(FF, 5e3);
        this.step = {
          at: this.now(),
          ms: LF
        }, this.arm(LF, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(FF, LF) {
        this.timer = setTimeout((() => {
          this.timer = null, LF()
        }), FF)
      }
    }
  },
  39052: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(870);

    function VF(FF) {
      return [Math.max(EF.g.maxChunkHorizAddDistance, FF[0]), Math.max(EF.g.maxChunkVertAddDistance, FF[1])]
    }
  },
  44213: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    const EF = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);