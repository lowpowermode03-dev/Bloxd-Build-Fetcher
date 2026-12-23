export const id = 89;
export const ids = [88, 89];
export const modules = {
  44008: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => iV
    });
    const kV = "The world isn't loaded, so no blocks can be seen.",
      iV = "The world isn't loaded, so nothing in it can be seen."
  },
  42684: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV,
      c: () => fV,
      e: () => MV,
      i: () => dV,
      l: () => IV,
      m: () => yV
    });
    var kV = FV(76),
      iV = FV(971);
    const lV = {
      frame: VV => {
        const GV = requestAnimationFrame((() => {
          VV()
        }));
        return () => {
          cancelAnimationFrame(GV)
        }
      },
      afterFrame: VV => {
        const GV = setTimeout(VV, 0);
        return () => {
          clearTimeout(GV)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class fV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV.d,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = VV, this.page = GV, this.onHiddenMount = FV, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (VV(), () => {}) : (GV ? this.waiting.unshift(VV) : this.waiting.push(VV), this.schedule(), () => {
          const GV = this.waiting.indexOf(VV);
          GV >= 0 && (this.waiting.splice(GV, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(VV) {
        this.finishing = !0, this.allMounted.length = 0;
        const GV = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? VV() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(GV))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? GV() : this.page.afterFrame(GV)
      }
      whenAllMounted(VV) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (VV(), () => {}) : (this.allMounted.push(VV), () => {
          const GV = this.allMounted.indexOf(VV);
          GV >= 0 && this.allMounted.splice(GV, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const GV = performance.now();
        for (; this.waiting.length > 0 && VV() && (this.mountNext(), !(performance.now() - GV >= 30)););
      }
      mountWhile(VV) {
        for (; this.waiting.length > 0 && VV();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((VV => {
          this.cancelIdle = null, this.mountForTask((() => VV.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const VV = this.waiting.shift(),
          GV = !this.shown,
          FV = performance.now();
        try {
          VV()
        } finally {
          GV && this.onHiddenMount(performance.now() - FV), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const VV of this.allMounted.splice(0)) VV()
        }
      }
      stop() {
        var VV, GV, FV;
        null === (VV = this.cancelIdle) || void 0 === VV || VV.call(this), this.cancelIdle = null, null === (GV = this.cancelFrame) || void 0 === GV || GV.call(this), this.cancelFrame = null, null === (FV = this.cancelAfterFrame) || void 0 === FV || FV.call(this), this.cancelAfterFrame = null
      }
    }
    let KV = null;

    function yV(VV) {
      return KV = VV, () => {
        KV === VV && (KV = null)
      }
    }

    function IV() {
      var VV;
      null === (VV = KV) || void 0 === VV || VV.hurry()
    }

    function dV(VV) {
      null !== KV ? KV.finish(VV) : VV()
    }
    const XV = (0, kV.createContext)(null);

    function MV(VV) {
      let {
        children: GV,
        first: FV = !1
      } = VV;
      const iV = (0, kV.useContext)(XV),
        [lV, fV] = (0, kV.useState)(null === iV);
      return (0, kV.useEffect)((() => {
        if (!lV && null !== iV) return iV.request((() => {
          fV(!0)
        }), FV)
      }), [FV, lV, iV]), lV ? (0, kV.createElement)(kV.Fragment, null, GV) : null
    }
  },
  39146: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV,
      e: () => MV,
      f: () => dV,
      h: () => jV
    });
    var kV = FV(76),
      iV = FV(5661),
      lV = FV(21),
      fV = FV(2645),
      KV = FV(1832),
      yV = FV(1858),
      IV = FV(1966);

    function dV() {
      const [VV, GV] = (0, kV.useState)(KV.C);
      return (0, kV.useEffect)((() => {
        const VV = () => {
          GV((0, KV.C)())
        };
        return VV(), (0, yV.e)(VV)
      }), []), VV
    }

    function XV() {
      return null === (0, KV.C)() && lV.e.get("clientEscMenuOptions").showChat
    }

    function MV() {
      return (0, lV.l)(["clientEscMenuOptions"]), dV(), XV()
    }

    function LV(VV) {
      fV.gameBridge.send("setServerCookie", {
        key: iV.d,
        value: String(VV)
      })
    }

    function jV() {
      const VV = !MV();
      (0, kV.useEffect)((() => {
        LV(VV)
      }), [VV]), (0, IV.d)("gameConnectionResumed", (() => {
        LV(VV)
      }))
    }
  },
  7652: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV
    });
    var kV = FV(21),
      iV = FV(27),
      lV = FV(1690),
      fV = FV(1754);
    const KV = 3e4,
      yV = 1e3;

    function IV() {
      return "visible" === document.visibilityState && "inGame" === kV.e.get("gameState") && (0, lV.z)()
    }

    function dV(VV, GV) {
      (0, fV.s)() || function(VV, GV, FV) {
        let kV = 0;
        const iV = setInterval((() => {
          GV() && (kV += yV, kV >= VV && (clearInterval(iV), FV()))
        }), yV)
      }(KV, IV, (() => {
        GV().then((() => {
          VV(`saved for the player after ${KV/1e3} s of play`), (0, fV.C)(), iV.i.wX("chat", {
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
  12951: (VV, GV, FV) => {
    function kV(VV, GV) {
      return 0 === VV.length ? 0 : VV[Math.min(VV.length - 1, Math.floor(GV * VV.length))]
    }

    function iV(VV) {
      return VV.toFixed(1)
    }
    FV.d(GV, {
      b: () => iV,
      d: () => kV
    })
  },
  39098: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = new Set(["chunkBorders"])
  },
  42451: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      g: () => kV
    });
    const kV = 3,
      iV = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39353: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      c: () => IV
    });
    var kV = FV(2099),
      iV = FV(4554);

    function lV(VV) {
      var GV;
      return {
        ...iV.e.store,
        yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
      }
    }

    function fV(VV, GV) {
      VV instanceof Promise ? VV.then(GV).catch((VV => {
        console.error("Couldn't open the preview", VV)
      })) : GV(VV)
    }
    class KV {
      constructor(VV) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, fV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
        }))
      }
      show(VV) {
        var GV;
        this.view = VV, null === (GV = this.opened) || void 0 === GV || GV.show(VV)
      }
      resize(VV, GV) {
        var FV;
        this.size = {
          width: VV,
          height: GV
        }, null === (FV = this.opened) || void 0 === FV || FV.resize(VV, GV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    class yV {
      constructor(VV) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), fV(VV, (VV => {
          if (this.closed) VV.close();
          else {
            this.opened = VV, null !== this.size && VV.resize(...this.size);
            for (const [GV, FV] of this.cosmetics) VV.setCosmetic(GV, FV);
            null !== this.armour && VV.setArmour(this.armour), this.still && VV.setStill(!0), this.sceneShown && VV.showScene(!0), this.parked && VV.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var VV, GV;
        return null !== (VV = null === (GV = this.opened) || void 0 === GV ? void 0 : GV.isReady()) && void 0 !== VV && VV
      }
      setCosmetic(VV, GV) {
        var FV;
        this.cosmetics.set(VV, GV), null === (FV = this.opened) || void 0 === FV || FV.setCosmetic(VV, GV)
      }
      setNametag(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setNametag(VV)
      }
      playEmote(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.playEmote(VV)
      }
      setArmour(VV) {
        var GV;
        this.armour = VV, null === (GV = this.opened) || void 0 === GV || GV.setArmour(VV)
      }
      showScene(VV) {
        var GV;
        this.sceneShown = VV, null === (GV = this.opened) || void 0 === GV || GV.showScene(VV)
      }
      setParked(VV) {
        var GV;
        this.parked = VV, null === (GV = this.opened) || void 0 === GV || GV.setParked(VV)
      }
      setStill(VV) {
        var GV;
        this.still = VV, null === (GV = this.opened) || void 0 === GV || GV.setStill(VV)
      }
      setOrbit(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setOrbit(VV)
      }
      resetCamera() {
        var VV;
        null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
      }
      setZoom(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setZoom(VV)
      }
      async untilDrawn(VV) {
        var GV;
        await this.ready, await (null === (GV = this.opened) || void 0 === GV ? void 0 : GV.untilDrawn(VV))
      }
      async untilShown() {
        var VV, GV;
        await this.ready, await (null === (VV = this.opened) || void 0 === VV || null === (GV = VV.untilShown) || void 0 === GV ? void 0 : GV.call(VV))
      }
      drawWaitState() {
        var VV, GV, FV;
        return null === this.opened ? {
          opened: "false"
        } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
      }
      cantDraw() {
        var VV, GV, FV;
        return null !== (VV = null === (GV = this.opened) || void 0 === GV || null === (FV = GV.cantDraw) || void 0 === FV ? void 0 : FV.call(GV)) && void 0 !== VV && VV
      }
      resize() {
        for (var VV, GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        this.size = FV, null === (VV = this.opened) || void 0 === VV || VV.resize(...FV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    const IV = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(VV) {
        this.host = VV
      }
      setDefaultHost(VV) {
        this.makeDefault = VV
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
      openMob(VV) {
        return new KV(this.current().openMob(VV))
      }
      openPet(VV) {
        return new KV(this.current().openPet(VV))
      }
      openMobLineup(VV) {
        return new KV(this.current().openMobLineup(VV))
      }
      client() {
        return this.current().client
      }
      openCharacter(VV, GV) {
        return new yV(this.current().openCharacter(VV, GV))
      }
    }
  },
  44111: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      reportLowDroppedToClassic: () => LV,
      reportShaderPackCouldntRun: () => XV,
      reportShaderPackFailedInGame: () => MV,
      reportShaderPackSession: () => jV
    });
    var kV = FV(453),
      iV = FV(940),
      lV = FV(2008),
      fV = FV(2461),
      KV = FV(2019),
      yV = FV(42107),
      IV = FV(1257),
      dV = FV(42096);

    function XV(VV) {
      (0, fV.reportClientError)("matchmake_failed", VV, kV.o[kV.o.SHADER_PACK])
    }

    function MV() {
      XV("shaderPack:failedToCompile"), dV.shaderPackPage.loadActivePreset().then((async VV => {
        if (null !== VV && void 0 !== VV && VV.presetCopy) {
          const {
            turnOffFailedPreset: GV
          } = await FV.e(198).then((() => FV(10409)));
          await GV(VV.presetCopy)
        } else if (null !== VV && void 0 !== VV && VV.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: VV
          } = await Promise.resolve().then((() => FV(5860)));
          VV()
        }
      })).catch((VV => {
        console.error("Failed to turn off the shader pack preset", VV)
      }))
    }

    function LV() {
      XV("shaderPack:lowDroppedToClassic"), dV.shaderPackPage.loadActivePreset().then((async VV => {
        if (null !== VV && void 0 !== VV && VV.presetCopy) {
          const {
            turnOffFailedPreset: GV
          } = await FV.e(198).then((() => FV(10409)));
          await GV(VV.presetCopy)
        } else if (null !== VV && void 0 !== VV && VV.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: VV
          } = await Promise.resolve().then((() => FV(5860)));
          VV()
        }
      })).catch((VV => {
        console.error("Failed to turn off the Low WebGL2 dropped", VV)
      }))
    }
    async function jV(VV, GV) {
      var FV;
      const kV = null === (FV = await dV.shaderPackPage.preload()) || void 0 === FV ? void 0 : FV.listing,
        fV = (0, yV.b)();
      kV && null !== fV && await KV.e.reportShaderPackSession(VV, {
        packId: kV.packId,
        sourceHash: kV.sourceHash,
        game: (0, lV.g)(GV, iV.H, "other"),
        playSessionId: fV,
        visitSessionId: (0, IV.getVisitSessionId)()
      })
    }
  },
  42162: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      f: () => lV
    });
    let kV = [];

    function iV(VV) {
      kV.push(VV)
    }

    function lV() {
      for (let GV = 0; GV < kV.length; GV++) try {
        kV[GV]()
      } catch (VV) {
        console.error("Error in a game reset callback:", VV)
      }
      kV = []
    }
  },
  13163: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => fV,
      l: () => KV,
      n: () => lV
    });
    let kV = Promise.resolve(),
      iV = !1;

    function lV(VV) {
      kV = VV, iV = !1;
      const GV = () => {
        kV === VV && (iV = !1)
      };
      VV.then(GV, GV)
    }

    function fV() {
      return kV
    }

    function KV() {
      iV = !0
    }

    function yV() {
      return iV
    }
  },
  42121: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      h: () => fV,
      l: () => yV,
      o: () => IV
    });
    let kV = 0;
    const iV = new Set;

    function lV() {
      for (const VV of [...iV]) VV()
    }

    function fV(VV) {
      let GV = !0;
      kV++, 1 === kV && lV();
      const FV = () => {
        GV && (GV = !1, null === VV || void 0 === VV || VV.removeEventListener("abort", FV), kV--, 0 === kV && lV())
      };
      return null !== VV && void 0 !== VV && VV.aborted ? FV() : null === VV || void 0 === VV || VV.addEventListener("abort", FV, {
        once: !0
      }), FV
    }

    function KV(VV, GV) {
      const FV = fV(GV);
      return VV.then(FV, FV), VV
    }

    function yV() {
      return kV > 0
    }

    function IV(VV) {
      return iV.add(VV), () => {
        iV.delete(VV)
      }
    }
  },
  42116: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      h: () => fV,
      i: () => yV
    });
    var kV = FV(42121);
    let iV = 0;
    const lV = new Set;

    function fV(VV) {
      iV++;
      const GV = (0, kV.h)(),
        FV = () => {
          if (GV(), iV--, 0 === iV)
            for (const VV of [...lV]) VV()
        };
      return VV.then(FV, FV), VV
    }

    function KV() {
      return iV > 0
    }

    function yV(VV) {
      return new Promise((GV => {
        let FV = !1;
        const kV = () => {
            FV || (FV = !0, clearTimeout(fV), lV.delete(kV), setTimeout(GV, 0))
          },
          fV = setTimeout(kV, VV);
        0 !== iV ? lV.add(kV) : kV()
      }))
    }
  },
  42091: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      d: () => lV
    });
    const kV = 2;

    function iV(VV) {
      var GV;
      return !0 !== (null === VV || void 0 === VV ? void 0 : VV.saveData) && !/2g$/.test(null !== (GV = null === VV || void 0 === VV ? void 0 : VV.effectiveType) && void 0 !== GV ? GV : "")
    }

    function lV() {
      return iV(navigator.connection)
    }

    function fV(VV) {
      return function(VV, GV, FV) {
        return void 0 !== VV && iV(VV) && "cellular" !== VV.type && (FV || void 0 !== GV && GV > 0 && GV <= kV)
      }(navigator.connection, navigator.hardwareConcurrency, VV)
    }
  },
  10541: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      g: () => iV
    });
    let kV = null;

    function iV(VV) {
      kV = VV
    }

    function lV(VV) {
      return null !== kV && kV(VV)
    }
  },
  44118: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV,
      d: () => dV
    });
    var kV = FV(948),
      iV = FV(2534),
      lV = FV(1591),
      fV = FV(13126);
    const KV = [250, 500, 1e3, 2e3, 1250],
      yV = 406;

    function IV(VV) {
      if ("object" !== typeof VV || null === VV) return !1;
      const {
        code: GV,
        message: FV
      } = VV, iV = kV.e.duplicateLobbyNameError;
      return (GV === iV.code || GV === yV) && (FV === iV.text || FV === iV.text + kV.m)
    }
    async function dV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iV.d;
      for (let iV = 0;; iV++) {
        let fV;
        (0, lV.t)(GV);
        try {
          return await VV()
        } catch (kV) {
          if (fV = KV[iV], void 0 === fV || !IV(kV)) throw kV
        }
        await FV(fV, GV)
      }
    }
    const XV = new Set([kV.e.duplicateLobbyNameError.code, kV.e.lobbyCantBeCreated.code, kV.e.roomDisposedEarlyError.code, kV.e.roomDisposedLateError.code, kV.e.serverRoomLimitReached.code]);

    function MV(VV) {
      if (IV(VV)) return !0;
      const GV = (0, fV.i)(VV);
      return "number" === typeof GV && XV.has(GV)
    }
  },
  44171: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(989),
      iV = FV(116);
    const lV = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function fV() {
      return "undefined" !== typeof window && (VV = (0, iV.isMobile)(), GV = (0, kV.e)(), VV && null !== GV && lV.has(GV));
      var VV, GV
    }
  },
  13123: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => IV,
      h: () => yV
    });
    var kV = FV(169);

    function iV(VV) {
      if (!VV.startsWith("{")) return VV;
      let GV;
      try {
        GV = JSON.parse(VV)
      } catch {
        return VV
      }
      return function(VV) {
        if (null === (0, kV.id)(VV)) return !1;
        const {
          params: GV
        } = VV;
        return void 0 === GV || "object" === typeof GV && null !== GV && Object.values(GV).every((VV => "string" === typeof VV))
      }(GV) ? GV : VV
    }
    var lV = FV(1565),
      fV = FV(1623);

    function KV(VV) {
      return (0, lV.A)(fV.f.get().getCurrentLanguageCode(), VV.translationKey, VV.params)
    }

    function yV(VV) {
      const GV = iV(VV);
      return "string" === typeof GV ? GV : KV(GV)
    }

    function IV(VV) {
      const GV = iV(VV);
      return "string" === typeof GV ? GV : KV({
        translationKey: "moderation:kicked",
        params: {
          reason: KV(GV)
        }
      })
    }
  },
  42102: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => pV,
      g: () => aV
    });
    var kV = FV(167),
      iV = FV(162),
      lV = FV(1044),
      fV = FV(5661),
      KV = FV(479),
      yV = FV(3952),
      IV = FV(169),
      dV = FV(491),
      XV = FV(2517),
      MV = FV(1708),
      LV = FV(7001),
      jV = FV(116),
      RV = FV(862),
      eV = FV(2423),
      gV = FV(813),
      YV = FV(42107),
      wV = FV(36),
      oV = FV(1257),
      OV = FV(2228),
      tV = FV(1052),
      qV = FV(41710),
      AV = FV(1837),
      TV = FV(39146),
      cV = FV(2298);

    function pV() {
      var VV, GV;
      return [...null !== (VV = navigator.languages) && void 0 !== VV ? VV : [null !== (GV = navigator.language) && void 0 !== GV ? GV : "none"], "en-Gb"]
    }

    function aV(VV, GV, FV, aV, BV) {
      const mV = (0, kV.j)(GV) ? (0, kV.v)(GV) : null,
        DV = VV.isLoggedIn() && void 0 !== (0, iV.d)(lV.m, RV.siteUsed) ? (0, tV.f)() : null,
        {
          review: CV
        } = (0, AV.b)(),
        UV = {
          cookies: (0, eV.getAllCookiesForGameNameWithVariation)(GV),
          isMobile: (0, jV.isMobile)(),
          isUsingCustomGameTexturePack: null !== mV && BV(mV),
          generalCookies: {
            joinDiscord: !!wV.j.getItem("DiscordPressed"),
            newGo: LV.c,
            ...(0, OV.f)(VV.getMetricsCookies()),
            trafficCode: aV,
            compliance: jV.compliance,
            [fV.d]: String(!(0, TV.d)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, jV.getBrowserName)(),
            version: (0, jV.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, jV.getPlatformType)(),
            deviceType: (0, gV.b)()
          },
          isLoggedIn: VV.isLoggedIn(),
          lobbyName: FV,
          languages: pV(),
          version: KV.e,
          siteUsed: RV.siteUsed,
          subsiteUsed: RV.subsiteUsed,
          playSessionId: (0, YV.f)(GV),
          visitSessionId: (0, oV.getVisitSessionId)(),
          clientReason: XV.p.reason,
          budgetBasis: (0, qV.h)(),
          utcOffsetMinutes: (0, yV.g)(),
          inputClass: (0, cV.e)(),
          ...null !== MV.r && {
            diagClaim: MV.r.claimId
          },
          ...null !== DV && {
            webGpuLoss: DV
          },
          ...null !== CV && {
            review: CV
          }
        };
      return null !== mV && (0, IV.mc)(mV) ? (UV.lobbyName = (0, kV.g)(mV, (0, kV.r)(GV), FV), {
        roomName: `classic_${dV.f}`,
        joinOptions: UV
      }) : {
        roomName: GV,
        joinOptions: UV
      }
    }
  },
  12947: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      e: () => iV
    });
    let kV = null;

    function iV() {
      kV = performance.now()
    }

    function lV() {
      return kV
    }
  },
  39184: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      e: () => lV,
      f: () => fV
    });
    var kV = FV(39046);
    let iV = null;

    function lV(VV) {
      iV = null === VV ? null : {
        ...VV
      }
    }

    function fV(VV) {
      return null === iV ? VV : {
        horizontal: Math.min(VV.horizontal, iV.horizontal),
        vertical: Math.min(VV.vertical, iV.vertical)
      }
    }

    function KV(VV) {
      const [GV, FV] = (0, kV.c)(VV);
      return null === iV ? [GV, FV] : [Math.max(VV[0], Math.min(GV, iV.horizontal)), Math.max(VV[1], Math.min(FV, iV.vertical))]
    }
  },
  7847: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => fV,
      B: () => KV,
      F: () => TV,
      c: () => AV,
      g: () => oV,
      j: () => mV,
      l: () => BV,
      n: () => gV,
      p: () => tV,
      r: () => wV,
      s: () => OV,
      t: () => cV,
      u: () => pV,
      w: () => aV,
      z: () => YV
    });
    var kV = FV(7854);
    const iV = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let lV = iV;

    function fV(VV) {
      lV = null !== VV && void 0 !== VV ? VV : iV
    }

    function KV() {
      return lV
    }
    const yV = new Set,
      IV = new Set;
    let dV = -1;
    const XV = new Set,
      MV = new Set;
    let LV = 0,
      jV = 0;
    const RV = new Set,
      eV = new Set;

    function gV(VV) {
      return yV.add(VV), () => {
        yV.delete(VV)
      }
    }

    function YV(VV, GV) {
      for (const kV of yV) try {
        kV(VV)
      } catch (FV) {
        GV(FV)
      }
    }

    function wV(VV) {
      return IV.add(VV), () => {
        IV.delete(VV)
      }
    }

    function oV(VV, GV) {
      const FV = dV < 0 ? 0 : VV - dV;
      dV = VV;
      for (const iV of IV) try {
        iV(FV)
      } catch (kV) {
        GV(kV)
      }
    }

    function OV(VV) {
      return XV.add(VV), () => {
        XV.delete(VV)
      }
    }

    function tV(VV) {
      return MV.add(VV), () => {
        MV.delete(VV)
      }
    }
    let qV = 0;

    function AV(VV) {
      qV += VV
    }

    function TV() {
      const VV = qV;
      return qV = 0, VV
    }

    function cV(VV) {
      return RV.add(VV), () => {
        RV.delete(VV)
      }
    }

    function pV(VV) {
      return eV.add(VV), () => {
        eV.delete(VV)
      }
    }

    function aV() {
      LV = 0, jV = 0, dV = -1
    }

    function BV(VV, GV) {
      if ("paced" === VV) return jV += GV, null;
      if ("drawn" !== VV && "skipped" !== VV) return null;
      const FV = GV + jV;
      return jV = 0, FV
    }

    function mV(VV, GV, FV, iV) {
      const lV = (0, kV.j)(GV),
        fV = VV > 0 ? performance.now() : 0;
      for (let kV = 0; kV < VV; kV++)
        for (const VV of RV) try {
          VV()
        } catch (KV) {
          iV(KV)
        }
      if (VV > 0 && AV(performance.now() - fV), null !== FV) {
        for (const VV of XV) try {
          VV(FV)
        } catch (KV) {
          iV(KV)
        }
        LV += FV
      }
      if ("drawn" === GV) {
        const VV = LV;
        LV = 0;
        for (const GV of MV) try {
          GV(VV)
        } catch (KV) {
          iV(KV)
        }
      }
      for (const kV of eV) try {
        kV(VV, lV)
      } catch (KV) {
        iV(KV)
      }
    }
  },
  44004: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(44008),
      iV = FV(42451);

    function lV(VV) {
      return {
        current: () => VV,
        watch: () => () => {}
      }
    }

    function fV() {}
    const KV = Object.freeze([0, 0, 0]),
      yV = {
        states: {
          health: lV({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: lV({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: lV({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: lV({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: lV({}),
          creativeVisibility: lV({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: lV(null),
          heldItemAim: lV({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: lV(!1),
          gliderBoostFuel: lV(0),
          flight: lV({
            canFly: !1,
            flying: !1
          }),
          crafting: lV({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: lV({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: lV({}),
          fullInventory: lV(!1),
          crosshairTarget: lV({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: lV(!0),
          freeCamera: lV({
            allowed: !1,
            movesFly: !1
          }),
          replay: lV(null),
          replayEdits: lV(null),
          replayRecorder: lV(iV.e),
          replayVideoExporting: lV(!1)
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
          selectHotbarSlot: fV,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: fV,
          setInventoryOpen: fV,
          changeIronChestPasskey: fV,
          dragReplayCamera: fV,
          applyTemporaryThirdPerson: fV,
          holdEmoteWheel: fV,
          recordFlyingMiddleText: fV,
          focusCrafting: fV,
          craftRecipe: () => ({
            sd: 0,
            Df: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: fV,
          setShopOpen: fV,
          buyShopItem: fV,
          saveBedwarsQuickBuy: fV,
          setLobbyPromoShown: fV,
          lobbyManage: fV,
          sendChatMessage: () => !1,
          ignorePlayer: fV,
          reportPlayer: fV,
          reportWorldCodeChat: fV,
          requestDiscordReportKey: fV,
          reportLobbyOrGame: fV,
          playEmote: fV,
          updateMyCosmetic: fV,
          writeOnBoard: fV,
          writeBook: fV,
          writeNameTag: fV,
          setCustomLobbyBlock: fV,
          openIronChest: fV,
          sendCodeCollab: fV,
          clickCodeBlock: fV,
          bindCustomButtonKeys: fV,
          pressCustomButton: fV,
          moveReplayFreecam: fV,
          holdReplayFreecamVertical: fV,
          respawn: fV,
          wakeUp: fV,
          requestLeaderboard: fV,
          completeTask: fV,
          setServerCookie: fV,
          achievementRequest: fV,
          answerUiRequest: fV,
          chooseRewardedAd: fV,
          answerCreatorPurchase: fV,
          setCameraZoom: fV,
          setFreeCameraMovesFly: fV,
          setBlockHighlight: fV,
          setCrosshairInteractPrompt: fV,
          setLookSensitivity: fV,
          replayAction: fV,
          setReplayPlaying: fV,
          seekReplay: fV,
          setReplayCameraMode: fV,
          syncReplayCameraMode: fV,
          setReplayCameraKeyframe: fV,
          moveReplayCameraKeyframe: fV,
          deleteReplayCameraKeyframes: fV,
          setReplayPlaybackMark: fV,
          playReplayFromStart: fV,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: fV,
          exportReplayVideo: fV,
          toggleRecording: fV,
          saveClip: fV,
          setRecorderPrefs: fV,
          setReplayViewerOpen: fV
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => kV.d,
          worldCodeAiGameState: () => kV.h
        },
        lookups: {
          localPos: () => KV,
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
  42481: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      i: () => lV
    });
    var kV = FV(41665);
    let iV = null;

    function lV(VV) {
      iV = VV
    }

    function fV() {
      const VV = iV;
      if (void 0 === (null === VV || void 0 === VV ? void 0 : VV.UW)) return null;
      if ((0, kV.j)(VV)) return !1;
      try {
        return VV.UW()
      } catch (GV) {
        return (0, kV.m)(VV, GV), !1
      }
    }
  },
  7885: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => lV,
      l: () => fV,
      n: () => kV,
      p: () => KV
    });
    const kV = {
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
      iV = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      lV = {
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
      fV = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      KV = [16]
  },
  44019: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      e: () => lV,
      h: () => iV
    });
    let kV = null;

    function iV(VV) {
      kV = VV
    }

    function lV(VV) {
      kV === VV && (kV = null)
    }

    function fV() {
      var VV;
      null === (VV = kV) || void 0 === VV || VV()
    }
  },
  43838: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(4268),
      iV = FV(4277);

    function lV() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function fV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lV;
      (0, iV.w)(kV.f.PointerLock, kV.i.Releasing, 0, 0, 0), VV()
    }
  },
  42346: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => LV,
      h: () => MV,
      i: () => RV,
      m: () => oV,
      p: () => XV
    });
    var kV = FV(21),
      iV = FV(4268),
      lV = FV(4277),
      fV = FV(4286),
      KV = FV(4455),
      yV = FV(27);
    let IV = !1;
    const dV = [0, 0];

    function XV(VV, GV) {
      if (IV = 0 !== VV || 0 !== GV, (0, fV.b)() && IV) return !1;
      const FV = (0, lV.w)(iV.f.Joystick, 0, VV, GV, 0);
      return FV && (dV[0] = VV, dV[1] = GV), FV
    }

    function MV() {
      return IV
    }
    const LV = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function jV(VV) {
      return VV.classList.contains("TouchKeyHit") && eV() ? null : VV.firstElementChild
    }

    function RV(VV) {
      return VV.classList.contains("TouchKeyHit") && !VV.classList.contains("CanvasZone") ? {
        whole: !eV(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: gV(jV(VV))
      }
    }

    function eV() {
      return document.documentElement.classList.contains(KV.q)
    }

    function gV(VV) {
      return !(VV instanceof HTMLElement) || VV.offsetWidth <= 0 || VV.offsetHeight <= 0 ? null : {
        width: VV.offsetWidth,
        height: VV.offsetHeight
      }
    }

    function YV(VV, GV) {
      const FV = VV => Math.min(65535, Math.round(4 * VV));
      return (FV(VV) | FV(GV) << 16) >>> 0
    }

    function wV(VV) {
      return {
        x: VV.left + VV.width / 2,
        y: VV.top + VV.height / 2,
        radius: Math.min(VV.width, VV.height) / 2
      }
    }
    const oV = new class {
      constructor(VV) {
        this.write = VV, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        GV ? this.elements.set(VV, {
          element: GV,
          hidden: FV
        }) : this.elements.delete(VV), this.measureOne(VV)
      }
      measure() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = VV.left, this.canvasTop = VV.top;
        for (const GV of this.elements.keys()) this.measureOne(GV)
      }
      hitZone(VV, GV) {
        let FV = null,
          kV = 1;
        for (const iV of this.elements.keys()) {
          const lV = this.shown(iV);
          if (!lV) continue;
          const {
            rect: fV,
            element: KV
          } = lV, yV = wV(fV), IV = Math.max(0, fV.width / 2 - yV.radius), dV = Math.max(0, fV.height / 2 - yV.radius), XV = Math.max(0, Math.abs(VV - yV.x) - IV), MV = Math.max(0, Math.abs(GV - yV.y) - dV), LV = KV.firstElementChild;
          let RV = Math.hypot(XV, MV) / yV.radius;
          const eV = gV(jV(KV));
          eV && (RV = Math.min(RV, Math.max(2 * Math.abs(VV - yV.x) / eV.width, 2 * Math.abs(GV - yV.y) / eV.height))), RV < kV && (FV = {
            code: iV,
            element: KV,
            key: LV,
            ...yV
          }, kV = RV)
        }
        return FV
      }
      measureOne(VV) {
        const GV = this.shown(VV);
        if (!GV) return void this.write(iV.f.TouchZone, VV, 0, 0, 0);
        const {
          rect: FV,
          element: kV
        } = GV, lV = wV(FV);
        this.write(iV.f.TouchZone, VV, lV.x - this.canvasLeft, lV.y - this.canvasTop, YV(FV.width, FV.height));
        const fV = gV(jV(kV));
        this.write(iV.f.TouchZone, 256 | VV, 0, 0, fV ? YV(fV.width, fV.height) : 0)
      }
      shown(VV) {
        const GV = this.elements.get(VV),
          FV = kV.e.get("worldPanelHud");
        if (!GV || GV.hidden || "none" === FV) return null;
        const iV = GV.element.getBoundingClientRect();
        return iV.width <= 0 || iV.height <= 0 ? null : {
          rect: iV,
          element: GV.element
        }
      }
    }(lV.w);
    (0, yV.m)(KV.i, (() => {
      oV.measure()
    }))
  },
  7735: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => fV,
      l: () => IV
    });
    var kV = FV(4268),
      iV = FV(4277);
    const lV = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function fV(VV) {
      return VV instanceof HTMLElement && (!!(VV.isContentEditable || VV instanceof HTMLTextAreaElement || VV instanceof HTMLSelectElement) || VV instanceof HTMLInputElement && !lV.has(VV.type))
    }

    function KV(VV) {
      let GV = null;
      const FV = FV => {
          const iV = fV(FV);
          iV !== GV && (GV = iV, VV(kV.f.UiCapture, kV.w.Keyboard, 0, 0, iV ? kV.w.Keyboard : 0))
        },
        iV = VV => {
          FV(VV.target)
        },
        lV = VV => {
          FV(VV.relatedTarget)
        },
        KV = () => {
          FV(document.activeElement)
        },
        yV = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", iV, yV), document.addEventListener("focusout", lV, yV), document.addEventListener("keydown", KV, yV), FV(document.activeElement), () => {
        document.removeEventListener("focusin", iV, yV), document.removeEventListener("focusout", lV, yV), document.removeEventListener("keydown", KV, yV)
      }
    }
    const yV = new Map;

    function IV(VV, GV) {
      var FV;
      let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      yV.set(kV, (null !== (FV = yV.get(kV)) && void 0 !== FV ? FV : 0) & ~VV | GV & VV);
      let lV = 0;
      for (const iV of yV.values()) lV |= iV;
      return (0, iV.B)(VV, lV & VV)
    }
  },
  44127: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => gV,
      h: () => YV
    });
    var kV = FV(44129),
      iV = FV(2394),
      lV = FV(948),
      fV = FV(2366),
      KV = FV(2512),
      yV = FV(1572),
      IV = FV(862),
      dV = FV(1475);
    async function XV(VV, GV) {
      const {
        "3PSIDMCPP": FV
      } = await (0, dV.postJsonWithMetricsCookiesAndJsonResponse)(`${yV.clientSideServerUrls.indexUrl}/index/app-attestation`, GV, {
        retries: 0
      }, VV.getMetricsCookies());
      VV.setAppAttestedAuthJwt(FV)
    }
    async function MV(VV) {
      if ("mobileAndroid" === IV.siteUsed && await async function(VV) {
          try {
            return await XV(VV, {
              trafficCode: await VV.getTrafficCode()
            }), !0
          } catch (GV) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", GV), !1
          }
        }(VV)) return !0;
      try {
        const {
          token: GV
        } = await (0, KV.b)();
        return await XV(VV, {
          appCheckToken: GV
        }), !0
      } catch (GV) {
        return GV instanceof iV.b && "failed" === GV.code ? (console.warn("The app couldn't get an App Check token:", GV), VV.markAppAttestationTried()) : console.error("Failed to attest the app:", GV), !1
      }
    }
    async function LV(VV, GV) {
      return function(VV) {
        return "object" === typeof VV && null !== VV && VV.code === lV.e.VpnIp.code
      }(GV) && function(VV) {
        return fV.appBridge.supports("appCheck") && VV.isLoggedIn() && !VV.hasTriedAppAttestation()
      }(VV) && await MV(VV)
    }
    var jV = FV(42102),
      RV = FV(41639),
      eV = FV(41835);
    const gV = kV.e.timeForPlayerToConnect - 1e4;
    async function YV(VV, GV, FV, kV) {
      let iV;
      try {
        iV = await VV.getTrafficCode()
      } catch (dV) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", dV), new eV.t(dV)
      }
      const {
        gameNameWithVariation: lV,
        lobbyName: fV
      } = GV, KV = () => {
        const GV = (0, jV.g)(VV, lV, fV, iV, (VV => {
          var GV;
          return null !== (GV = null === FV || void 0 === FV ? void 0 : FV.isUsingCustomGameTexturePack(VV)) && void 0 !== GV && GV
        }));
        GV.joinOptions.wasmClient = !0;
        const KV = (0, RV.O)();
        return null !== KV && (GV.joinOptions.renderBackend = KV), GV.joinOptions.joinAdHold = kV, GV
      }, {
        roomName: yV,
        joinOptions: IV
      } = KV();
      return {
        endpoint: GV.endpoint,
        roomName: yV,
        joinOptions: IV,
        session: {
          gameNameWithVariation: lV,
          lobbyName: fV,
          playerDbId: VV.whamm
        },
        optionsAfterRefusal: async GV => await LV(VV, GV) ? KV().joinOptions : null
      }
    }
  },
  44257: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => jV,
      h: () => MV,
      l: () => XV,
      p: () => LV
    });
    var kV = FV(6001),
      iV = FV(39184),
      lV = FV(5978),
      fV = FV(44163),
      KV = FV(41875);
    let yV = null,
      IV = null,
      dV = null;

    function XV(VV) {
      yV = VV, IV = null
    }

    function MV() {
      var VV, GV;
      return null !== (VV = null === (GV = yV) || void 0 === GV ? void 0 : GV.footprint()) && void 0 !== VV ? VV : null
    }

    function LV() {
      var VV;
      yV = null, IV = null, null === (VV = dV) || void 0 === VV || VV.sessionStopped()
    }

    function jV() {
      return dV ??= new KV.c((0, lV.k)(), {
        gc: () => {
          const VV = (0, kV.c)();
          return null === VV ? null : {
            full30s: VV.fullGcs30s(),
            high: null !== VV.highEpisode()
          }
        },
        resetBaseline: () => {
          IV = null
        },
        markBaseline: () => {
          IV ??= MV()
        },
        headroomBytes: () => {
          const VV = MV();
          return null === VV || null === IV ? null : IV + (0, lV.j)() - VV
        },
        sheds: () => {
          var VV, GV;
          return null !== (VV = null === (GV = yV) || void 0 === GV ? void 0 : GV.sheds()) && void 0 !== VV ? VV : 0
        },
        reachable: iV.f
      }, {
        now: () => performance.now(),
        after: (VV, GV) => {
          const FV = setTimeout(GV, VV);
          return () => {
            clearTimeout(FV)
          }
        }
      }, (() => {
        const VV = (0, fV.e)();
        null !== VV && (0, fV.m)(VV)
      }), (VV => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${VV}`)
      })), dV
    }
  },
  8143: (VV, GV, FV) => {
    function kV(VV, GV) {
      return fV(VV, GV)
    }

    function iV(VV, GV) {
      return fV(lV(VV), lV(GV))
    }

    function lV(VV) {
      var GV, FV, kV, iV, lV;
      return {
        textureOverrides: null !== (GV = VV.textureOverrides) && void 0 !== GV ? GV : {},
        modelOverrides: null !== (FV = VV.modelOverrides) && void 0 !== FV ? FV : {},
        skyBoxes: null !== (kV = VV.skyBoxes) && void 0 !== kV ? kV : {},
        customCss: null !== (iV = VV.customCss) && void 0 !== iV ? iV : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (lV = VV.animations) && void 0 !== lV ? lV : {}
      }
    }

    function fV(VV, GV) {
      if (VV === GV) return !0;
      if ("object" !== typeof VV || "object" !== typeof GV || null === VV || null === GV || Array.isArray(VV) !== Array.isArray(GV)) return !1;
      const FV = VV,
        kV = GV,
        iV = Object.keys(FV);
      return iV.length === Object.keys(kV).length && iV.every((VV => Object.prototype.hasOwnProperty.call(kV, VV) && fV(FV[VV], kV[VV])))
    }
    FV.d(GV, {
      b: () => iV,
      c: () => kV
    })
  },
  44160: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => tV,
      d: () => oV,
      e: () => RV,
      h: () => jV
    });
    var kV = FV(2534),
      iV = FV(1591),
      lV = FV(44118),
      fV = FV(9662),
      KV = FV(41840),
      yV = FV(41835);
    const IV = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      dV = 3,
      XV = [500, 1500];

    function MV(VV) {
      const GV = new URL(VV);
      return {
        secure: "https:" === GV.protocol || "wss:" === GV.protocol,
        host: GV.host,
        pathname: GV.pathname.replace(/\/+$/, ""),
        search: GV.searchParams.toString()
      }
    }

    function LV(VV, GV, FV) {
      const {
        secure: kV,
        host: iV,
        pathname: lV,
        search: fV
      } = MV(VV);
      return `${kV?"https":"http"}://${iV}${lV}/matchmake/${GV}/${encodeURIComponent(FV)}${fV?`?${fV}`:""}`
    }

    function jV(VV, GV) {
      var FV;
      const kV = null !== (FV = GV.protocol) && void 0 !== FV ? FV : "ws";
      if ("ws" !== kV) throw new Error(`seat reservation asks for the ${kV} transport`);
      const {
        secure: iV,
        host: lV,
        pathname: fV,
        search: KV
      } = MV(VV), yV = new URLSearchParams(KV);
      yV.append("sessionId", GV.sessionId), GV.reconnectionToken && yV.append("reconnectionToken", GV.reconnectionToken);
      return `${iV?"wss":"ws"}://${GV.room.publicAddress||`${lV}${fV}`}/${GV.room.processId}/${GV.room.roomId}?${yV.toString()}`
    }
    async function RV(VV, GV, FV) {
      var KV;
      let IV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const MV = null !== (KV = IV.sleep) && void 0 !== KV ? KV : kV.d,
        jV = new iV.c(IV.signal),
        RV = new fV.b((() => {
          (0, iV.l)(jV.controller, new fV.f("seat"))
        })),
        {
          signal: wV
        } = jV;
      try {
        const kV = await (0, lV.d)((() => async function(VV, GV, FV, kV) {
          var lV;
          const {
            signal: fV,
            sleep: KV
          } = kV, IV = LV(VV, "joinOrCreate", GV), MV = JSON.stringify(FV);
          let jV = null;
          for (let LV = 0; LV < dV; LV++) {
            var RV;
            if (LV > 0) await KV(null !== (RV = XV[LV - 1]) && void 0 !== RV ? RV : 1500, fV);
            let VV;
            (0, iV.t)(fV);
            try {
              VV = await gV(IV, MV, kV)
            } catch (wV) {
              (0, iV.t)(fV), jV = eV(wV);
              continue
            }
            const {
              response: GV,
              answer: FV,
              refusal: lV,
              lost: dV
            } = VV;
            if (null === dV) {
              if (null !== lV) throw YV(lV, FV);
              if (GV.ok && null !== FV && qV(FV)) return FV;
              jV = new yV.p(`seat request answered HTTP ${GV.status}${null===FV?" without JSON":" without a seat"}`, !1, void 0, GV.status)
            } else jV = eV(dV.error)
          }
          throw null !== (lV = jV) && void 0 !== lV ? lV : new yV.p("seat request made no attempt", !1)
        }(VV, GV, FV, {
          ...IV,
          signal: wV,
          sleep: MV
        })), wV, MV);
        return RV.answered(), kV
      } finally {
        RV.stop(), jV.unfollow()
      }
    }

    function eV(VV) {
      return new yV.p(VV instanceof Error ? VV.message : String(VV), !0, VV)
    }
    async function gV(VV, GV, FV) {
      var kV;
      const {
        signal: lV
      } = FV, fV = null !== (kV = FV.fetch) && void 0 !== kV ? kV : fetch, KV = await fV(VV, {
        method: "POST",
        headers: {
          ...IV,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: GV,
        credentials: "include",
        signal: lV
      }), {
        answer: yV,
        lost: dV
      } = await async function(VV) {
        try {
          const GV = await VV.json();
          return {
            answer: "object" === typeof GV && null !== GV ? GV : null,
            lost: null
          }
        } catch (GV) {
          return {
            answer: null,
            lost: GV instanceof SyntaxError ? null : {
              error: GV
            }
          }
        }
      }(KV), XV = null !== yV && "string" === typeof yV.error ? yV.error : null;
      var MV;
      null !== XV && (null === (MV = FV.onRefusal) || void 0 === MV || MV.call(FV));
      return (0, iV.t)(lV), {
        response: KV,
        answer: yV,
        refusal: XV,
        lost: dV
      }
    }

    function YV(VV, GV) {
      return new yV.k(VV, "number" === typeof(null === GV || void 0 === GV ? void 0 : GV.code) ? GV.code : 0, (0, KV.i)(VV).text)
    }
    class wV extends Error {
      constructor(VV, GV) {
        super(VV), this.code = GV, this.name = "SeatHttpError"
      }
    }
    async function oV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: iV,
        answer: lV,
        refusal: fV,
        lost: KV
      } = await gV(LV(VV, "reconnect", GV), JSON.stringify({
        reconnectionToken: FV
      }), kV);
      if (null !== KV) throw KV.error;
      if (!iV.ok) {
        const VV = null !== lV && "number" === typeof lV.code && 0 !== lV.code ? lV.code : iV.status;
        throw new wV(`the seat's reconnect was refused: ${null!==fV&&void 0!==fV?fV:`HTTP ${iV.status}`}`, VV)
      }
      if (null !== fV) throw YV(fV, lV);
      if (null === lV || !qV(lV)) throw new Error("the seat's reconnect answered " + (null === lV ? "without JSON" : "without a seat"));
      return {
        ...lV,
        reconnectionToken: FV
      }
    }
    const OV = 10;

    function tV(VV) {
      if (VV.byteLength < 2 || VV[0] !== OV) return null;
      const GV = 2 + VV[1];
      return GV > VV.byteLength ? null : (new TextDecoder).decode(VV.subarray(2, GV))
    }

    function qV(VV) {
      const GV = VV.room;
      return "string" === typeof VV.sessionId && "object" === typeof GV && null !== GV && "string" === typeof GV.roomId && "string" === typeof GV.processId && "string" === typeof GV.name
    }
  },
  8140: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      h: () => KV
    });
    var kV = FV(3054),
      iV = FV(8143);
    let lV = null;

    function fV(VV) {
      lV = {
        pack: VV.metaData.id === kV.d ? null : VV
      }
    }

    function KV(VV) {
      return !(null === lV || !(0, iV.c)(lV.pack, VV)) && (lV = null, !0)
    }
  },
  41527: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    const kV = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44273: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      f: () => kV
    });
    const kV = "bloxd-wasm-joined",
      iV = "bloxd-wasm-first-view"
  },
  44096: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      followPageUiPack: () => DR,
      loadGameAheadOfCode: () => lL,
      packForGame: () => mR,
      playWasmGame: () => nR,
      prefetchWasmPreviews: () => NM,
      setGamePackConfirm: () => gj,
      startWasmPlay: () => uR,
      startWasmPreviews: () => sM
    });
    var kV = FV(948),
      iV = FV(1614),
      lV = FV(453),
      fV = FV(44102),
      KV = FV(2645),
      yV = FV(27),
      IV = FV(6991),
      dV = FV(7348),
      XV = FV(1832),
      MV = FV(2399),
      LV = FV(1837),
      jV = FV(10234),
      RV = FV(1695),
      eV = FV(13163),
      gV = FV(940),
      YV = FV(1699),
      wV = FV(6862),
      oV = FV(2526),
      OV = FV(5792);
    let tV = null,
      qV = null,
      AV = null,
      TV = !1,
      cV = "previews",
      pV = null,
      aV = !1,
      BV = 0,
      mV = null,
      DV = 0;

    function CV(VV) {
      cV = VV
    }

    function UV(VV) {
      var GV;
      const FV = VV instanceof Error ? VV.name : null;
      return null !== (GV = gV.f.find((VV => VV === FV))) && void 0 !== GV ? GV : "other"
    }

    function JV() {
      tV ??= performance.now()
    }

    function EV() {
      uV(null === pV || "ok" === pV ? "stopped" : pV)
    }

    function uV(VV) {
      var GV;
      const FV = mV;
      if (null === FV) return;
      mV = null;
      const kV = performance.now();
      (0, YV.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (GV = qV) && void 0 !== GV ? GV : FV) - FV)),
        bootMs: Math.round(kV - FV),
        recycles: BV
      }, {
        outcome: VV,
        deviceMemory: (0, wV.l)()
      })
    }

    function rV(VV) {
      qV ??= performance.now(), pV = VV, DV > 0 && ZV()
    }

    function ZV() {
      null !== qV && null !== pV && (0, RV.X)("wasm_loaded", qV, `${pV}:${(0,wV.l)()}`)
    }
    const WV = {
      ready: () => {
        oV.c.markAdmissionAwaited()
      },
      adEnded: () => {
        oV.c.markJoinAdEnded()
      },
      admitted: () => {
        oV.c.markAdmitted()
      }
    };
    var vV = FV(44111),
      SV = FV(481),
      PV = FV(862),
      HV = FV(36);
    var nV = FV(42107),
      xV = FV(2019),
      sV = FV(44118),
      NV = FV(13126),
      zV = FV(9662),
      bV = FV(42815),
      hV = FV(2674),
      QV = FV(7847),
      VG = FV(41823),
      GG = FV(44004),
      FG = FV(43954);
    const kG = {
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

    function iG(VV) {
      const GV = {
        ...GG.c[VV]
      };
      for (const FV of Object.keys(kG[VV])) delete GV[FV];
      return GV
    }

    function lG() {
      var VV, GV;
      return null === (VV = null === (GV = (0, VG.g)()) || void 0 === GV ? void 0 : GV.localPlayerAlive()) || void 0 === VV || VV
    }

    function fG() {
      var VV, GV;
      return null !== (VV = null === (GV = (0, VG.g)()) || void 0 === GV ? void 0 : GV.localDeaths()) && void 0 !== VV ? VV : null
    }
    const KG = {
        current: lG,
        watch: VV => {
          let GV = lG(),
            FV = fG();
          return (0, QV.t)((() => {
            const kV = lG(),
              iV = fG(),
              lV = null !== iV && null !== FV && iV !== FV;
            FV = iV, lV ? (GV || VV(!0), VV(!1), kV && VV(!0), GV = kV) : kV !== GV && (GV = kV, VV(kV))
          }))
        }
      },
      yG = {
        states: {
          ...iG("states"),
          localPlayerAlive: KG
        },
        events: {
          ...iG("events"),
          localPlayerAliveSet: {
            watch: KG.watch
          }
        },
        commands: {
          ...iG("commands"),
          respawn: () => {
            var VV;
            null === (VV = (0, VG.g)()) || void 0 === VV || VV.respawn()
          },
          playEmote: VV => {
            var GV;
            null === (GV = (0, VG.g)()) || void 0 === GV || GV.send(FG.e.PlayEmote, (0, FG.L)({
              Qd: VV
            }))
          },
          applyTemporaryThirdPerson: VV => {
            var GV;
            let {
              durationMs: FV
            } = VV;
            null === (GV = (0, VG.g)()) || void 0 === GV || GV.thirdPersonFor(FV)
          },
          bindCustomButtonKeys: VV => {
            var GV;
            null === (GV = (0, VG.g)()) || void 0 === GV || GV.bindCustomButtonKeys(VV)
          },
          pressCustomButton: VV => {
            let {
              id: GV,
              down: FV
            } = VV;
            const kV = (0, VG.g)();
            !0 === (null === kV || void 0 === kV ? void 0 : kV.pressCustomButton(GV, FV)) && FV && kV.predictSpectatorSwitch(GV, hV.b.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: VV => {
            const GV = (0, FG.V)({
                Mf: VV
              }),
              FV = () => {
                const VV = (0, VG.g)();
                return !(null !== VV && void 0 !== VV && VV.isSessionLive) || VV.send(FG.e.StopSleeping, GV)
              };
            if (!FV()) {
              const VV = (0, QV.t)((() => {
                FV() && VV()
              }))
            }
          },
          setCameraZoom: VV => {
            var GV;
            null === (GV = (0, VG.g)()) || void 0 === GV || GV.setCameraZoom(VV)
          }
        },
        queries: iG("queries"),
        lookups: {
          ...iG("lookups"),
          cameraZoom: () => {
            var VV, GV;
            return null !== (VV = null === (GV = (0, VG.g)()) || void 0 === GV ? void 0 : GV.cameraZoom()) && void 0 !== VV ? VV : 0
          }
        }
      };
    var IG = FV(41840),
      dG = FV(7290),
      XG = FV(41835),
      MG = FV(41838),
      LG = FV(44127),
      jG = FV(1625),
      RG = FV(130),
      eG = FV(7001),
      gG = FV(3399),
      YG = FV(1512);
    const wG = {
      ZK: () => (0, jG.f)(),
      inbuiltOverwritten: () => eG.d,
      reflectApplyHit: () => YG.b,
      definerHit: () => RG.currentUrl.c,
      emitReplaced: () => (0, yV.d)(),
      confirmMesh: () => (0, gG.d)(),
      confirmMeshHitStack: () => (0, gG.f)()
    };
    var oG = FV(41844),
      OG = FV(44131);
    var tG = FV(21),
      qG = FV(2653),
      AG = FV(2619),
      TG = FV(2698),
      cG = FV(1565),
      pG = FV(1623),
      aG = FV(41610);

    function BG() {
      return pG.f.get().getCurrentLanguageCode()
    }

    function mG(VV) {
      const GV = () => {
        VV({
          translate: (VV, GV) => (0, cG.z)(BG(), VV, GV),
          keyBindingText: VV => {
            const GV = (0, AG.s)(VV, tG.e.get("isTouchScreen"));
            return null !== GV ? (0, cG.A)(BG(), GV.translationKey, GV.params) : (0, AG.n)((0, AG.p)(VV))
          },
          socialBadge: TG.h,
          hiddenNames: qG.b.shown,
          loadsFontRest: (0, aG.d)(BG())
        })
      };
      let FV = !1;
      const kV = () => {
        const VV = BG();
        (0, cG.n)(VV).then((() => {
          FV || VV !== BG() || GV()
        }))
      };
      let iV = (0, TG.k)();
      GV(), kV();
      const lV = [(0, pG.g)((() => {
        GV(), kV()
      })), (0, yV.m)("customBindingsChanged", GV), (0, yV.m)("appManagerUpdated|isTouchScreen", GV), (0, TG.b)((() => {
        const VV = (0, TG.k)();
        VV !== iV && (iV = VV, GV())
      })), qG.b.subscribe(GV)];
      return () => {
        FV = !0;
        for (const VV of lV) VV()
      }
    }
    var DG = FV(1570),
      CG = FV(43838),
      UG = FV(41904);
    const JG = {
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
      wasmScreens: DG.wasmScreens
    };
    let EG = null;

    function uG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === EG ? function(VV) {
        var GV, FV;
        let kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [iV, lV] = VV.split(":"), fV = null !== (GV = null === (FV = JG[iV]) || void 0 === FV ? void 0 : FV[lV]) && void 0 !== GV ? GV : VV;
        return fV.replace(/\{\{(\w+)\}\}/g, ((VV, GV) => {
          var FV;
          return null !== (FV = kV[GV]) && void 0 !== FV ? FV : VV
        }))
      }(VV, GV) : EG(VV, GV)
    }

    function rG(VV, GV) {
      (0, CG.e)();
      const FV = document.createElement("div");
      FV.setAttribute("role", "alertdialog"), FV.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const kV = document.createElement("div");
      kV.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const iV = document.createElement("h2");
      iV.textContent = uG(VV.title);
      const lV = document.createElement("p");
      if (lV.textContent = uG(VV.help, VV.helpValues), lV.style.whiteSpace = "pre-line", kV.append(iV, lV), VV.discordLink) {
        const VV = document.createElement("a");
        VV.href = UG.b, VV.target = "_blank", VV.rel = "noreferrer", VV.style.color = "#8ab4ff", VV.textContent = uG("wasmScreens:reportOnDiscord"), kV.append(VV)
      }
      const fV = document.createElement("div");
      return fV.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", kV.append(fV), FV.append(kV), document.body.append(FV), new Promise((kV => {
        const iV = VV => {
            null === GV || void 0 === GV || GV.removeEventListener("abort", lV), FV.remove(), kV(VV)
          },
          lV = () => {
            iV(!1)
          };
        null === GV || void 0 === GV || GV.addEventListener("abort", lV, {
          once: !0
        });
        const KV = (VV, GV) => {
          const FV = document.createElement("button");
          FV.textContent = uG(VV), FV.style.cssText = "padding:0.5rem 1.25rem;font:inherit", FV.addEventListener("click", (() => {
            iV(GV)
          })), fV.append(FV)
        };
        null !== VV.cancel && KV(VV.cancel, !1), KV(VV.confirm, !0)
      }))
    }
    var ZG = FV(13123),
      WG = FV(479),
      vG = FV(167),
      SG = FV(2678),
      PG = FV(3374),
      HG = FV(44090),
      nG = FV(3376);
    const xG = ["none", "idle", "now"];

    function sG() {
      const VV = () => (0, PG.D)();
      return {
        memoryBytes: () => (0, PG.v)().buffer.byteLength,
        reserveUpFront: GV => VV().EM(GV),
        reserveAhead: GV => VV().mM(GV),
        setCeiling: GV => {
          VV().uM(GV)
        },
        lowWater: () => xG[VV().aM()] ?? "none",
        stats: () => function(VV) {
          const GV = new Uint32Array((0, PG.v)().buffer, VV, 17),
            FV = VV => GV[VV] ?? 0,
            kV = VV => ({
              upFront: FV(VV),
              ahead: FV(VV + 1),
              onDemandInFrame: FV(VV + 2),
              onDemand: FV(VV + 3)
            });
          return {
            memoryBytes: FV(0),
            initialBytes: FV(1),
            liveBytes: FV(2),
            peakLiveBytes: FV(3),
            headroomBytes: FV(4),
            unusedBytes: FV(5),
            ceilingBytes: FV(6),
            reservesRefused: FV(7),
            grows: kV(8),
            grownBytes: kV(12),
            allocationsRefused: FV(16)
          }
        }(VV().rM()),
        takeBallast: () => VV().WM(),
        takePressure: () => VV().vM()
      }
    }
    var NG = FV(7670),
      zG = FV(6047);
    var bG = FV(44042),
      hG = FV(1708),
      QG = FV(2517),
      VF = FV(1717),
      GF = FV(5816),
      FF = FV(42162),
      kF = FV(42116),
      iF = FV(42121),
      lF = FV(838);
    var fF = FV(6310);
    let KF = null;
    var yF = FV(1572),
      IF = FV(1591),
      dF = FV(2534),
      XF = FV(6876),
      MF = FV(6973),
      LF = FV(6462),
      jF = FV(69),
      RF = FV(1042),
      eF = FV(2520),
      gF = FV(1035),
      YF = FV(12947),
      wF = FV(1021),
      oF = FV(44135),
      OF = FV(7854),
      tF = FV(42481),
      qF = FV(6889),
      AF = FV(5921);
    const TF = "webGpuHiddenKillRetry",
      cF = 144e5;
    var pF = FV(44138);

    function aF(VV) {
      let {
        surface: GV,
        backend: FV
      } = VV;
      const kV = (iV = GV.width, lV = GV.height, Math.max(0, iV) * Math.max(0, lV) * 8);
      var iV, lV;
      if ("webgl" !== FV && "webgl1" !== FV) return kV;
      try {
        var fV;
        const VV = GV,
          kV = "webgl" === FV ? VV.getContext("webgl2") : VV.getContext("webgl");
        null === kV || void 0 === kV || null === (fV = kV.getExtension("WEBGL_lose_context")) || void 0 === fV || fV.loseContext()
      } catch {}
      return kV
    }
    var BF = FV(6902);

    function mF(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var FV;
        const kV = GV(),
          iV = VV ? kV.getContext("webgl") : kV.getContext("webgl2");
        return null !== iV && (null === (FV = iV.getExtension("WEBGL_lose_context")) || void 0 === FV || FV.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var DF = FV(44073),
      CF = FV(42091);
    const UF = (JF = function(VV) {
      const GV = new URLSearchParams(VV).get("wasmFill");
      return "any" === GV || "cores" === GV ? GV : null
    }("undefined" === typeof window ? "" : window.location.search), EF = lF.e.wasm_fill_any_cores_v1, null !== JF ? "any" === JF : "any_cores" === EF);
    var JF, EF;
    const uF = "[bloxd-wasm-client]",
      rF = [6e4, 12e4];
    let ZF, WF = null;

    function vF(VV, GV) {
      clearTimeout(ZF), WF = VV;
      const FV = (VV, kV, iV) => {
        ZF = setTimeout((() => {
          const {
            due: iV,
            filledBefore: lV
          } = (0, DF.e)(), fV = function(VV, GV, FV) {
            if (!(0, CF.c)(UF)) return "gate";
            const kV = VV.joined();
            return null === kV ? "no-game" : kV !== WF ? "other-game" : VV.halted() ? "halted" : GV > 0 ? null : FV > 0 ? "filled-before" : "none-listed"
          }(GV, iV, lV);
          if ((0, YV.logClientMeasurement)("wasm_cache_fill", {
              due: iV,
              filledBefore: lV,
              atS: kV / 1e3
            }, {
              result: null !== fV && void 0 !== fV ? fV : "filling"
            }), null === fV) {
            console.info(`${uF} wasm cache fill: downloading ${iV} module(s) for the HTTP cache, ${kV/1e3} s after playable`);
            const VV = performance.now();
            return void(0, DF.g)().then((GV => {
              let {
                downloaded: FV,
                failed: kV
              } = GV;
              const iV = (0, DF.e)().due,
                lV = Math.round(performance.now() - VV),
                fV = kV > 0 ? "failed" : iV > 0 ? "left" : "filled";
              (0, YV.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: FV,
                failed: kV,
                left: iV,
                ms: lV
              }, {
                result: fV
              }), console.info(`${uF} wasm cache fill ${fV}: ${FV} downloaded, ${kV} failed, ${iV} still due, ${lV} ms`)
            }))
          }
          const KV = "gate" === fV ? void 0 : rF[VV + 1],
            yV = `${uF} wasm cache fill skipped: ${fV}, ${kV/1e3} s after playable, ${`${iV} module(s) due, ${lV} filled before`}${void 0===KV?"":"; checking again later"}`;
          "none-listed" === fV || "filled-before" === fV ? console.info(yV) : "gate" !== fV && console.warn(yV), void 0 !== KV && FV(VV + 1, KV, KV - kV)
        }), iV)
      };
      FV(0, rF[0], rF[0])
    }
    var SF = FV(41760),
      PF = FV(1173);
    const HF = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var nF = FV(44142);
    class xF {
      constructor(VV, GV, FV) {
        this.showView = VV, this.holdForAd = GV, this.render = FV
      }
      pointerUnlockRequestsChanged() {
        (0, oF.O)()
      }
      untilPointerLockSettled() {
        return (0, oF.bb)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, oF.C)())
        }]
      }
      setGameViewShown(VV) {
        this.showView(VV)
      }
      setGameView(VV) {
        (0, nF.j)(VV)
      }
      videoAdHold(VV, GV) {
        this.holdForAd(VV, GV)
      }
      gameRender() {
        return this.render()
      }
    }
    class sF {
      leave(VV) {
        ! function(VV) {
          if (null !== (0, LV.b)().websocketUrl) try {
            (0, QV.B)().leaveGame(VV)
          } finally {
            (0, LV.o)({
              websocketUrl: null
            })
          }
        }(VV)
      }
      isReplay() {
        return !1
      }
    }
    class NF {
      constructor(VV) {
        this.workMs = VV
      }
      watchFrameStarts(VV) {
        return (0, QV.r)(VV)
      }
      watchFrames(VV) {
        return (0, QV.p)(VV)
      }
      watchTicks(VV) {
        return (0, QV.t)(VV)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var zF = FV(41919),
      bF = FV(1841),
      hF = FV(44144);

    function QF(VV) {
      return VV >= 0 ? Math.min(1, VV) : 0
    }

    function Vk(VV, GV) {
      const {
        fade: FV
      } = VV;
      return null === FV || GV - FV.at >= FV.ms ? VV.volume : FV.from + (VV.volume - FV.from) * Math.max(0, (GV - FV.at) / FV.ms)
    }

    function Gk(VV) {
      const GV = Object.entries(VV),
        FV = new Uint32Array(GV.length);
      let kV = 0;
      for (const [fV, [, KV]] of GV.entries()) FV[fV] = KV.length, kV += KV.length;
      const iV = new Float64Array(3 * kV);
      let lV = 0;
      for (const [, fV] of GV)
        for (const VV of fV) iV.set(VV, lV), lV += 3;
      return {
        blocks: GV.map((VV => {
          let [GV] = VV;
          return GV
        })).join("\0"),
        counts: FV,
        values: iV
      }
    }
    class Fk {
      constructor(VV, GV) {
        this.core = VV, this.warn = GV, this.latest = 0
      }
      async feed() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kk;
        const GV = ++this.latest;
        let FV;
        try {
          FV = await VV()
        } catch (kV) {
          return void(this.core.isStopped || GV !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", kV))
        }
        GV === this.latest && (this.core.setBlockColours(FV) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function kk() {
      return Gk((await FV.e(9).then((() => FV(39539)))).averageColors)
    }
    var ik = FV(7861),
      lk = FV(7867),
      fk = FV(41782),
      Kk = FV(6270),
      yk = FV(41913),
      Ik = FV(41735),
      dk = FV(463),
      Xk = FV(9939),
      Mk = FV(460),
      Lk = FV(169),
      jk = FV(41665);
    const Rk = [3e4, 12e4, 3e5];
    class ek extends Error {}
    const gk = {
      mobTypes: dk.m,
      vehicleTypes: Xk.c,
      mobAiStates: dk.i,
      playerPoses: Mk.l
    };
    var Yk = FV(41648),
      wk = FV(41669),
      Ok = FV(41694);

    function tk(VV) {
      return String(Math.max(0, Math.round(VV)))
    }
    var qk = FV(41773),
      Ak = FV(44150),
      Tk = FV(1311),
      ck = FV(10541),
      pk = FV(44152),
      ak = FV(44155),
      Bk = FV(3428),
      mk = FV(1690);
    const Dk = "Reconnecting";
    class Ck {
      constructor(VV) {
        this.hooks = VV, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = VV => {
          VV.persisted || this.leave()
        }, this.controller = new Bk.f((GV => VV.reconnect(GV)), {
          isSessionLive: () => !this.ended && VV.isLive(),
          onPhaseChanged: VV => {
            this.onPhaseChanged(VV)
          },
          onReconnected: GV => {
            VV.onReconnected(GV)
          },
          onGaveUp: GV => {
            !this.ended && VV.isLive() && VV.onGaveUp(this.sessionBased, GV)
          }
        })
      }
      onInitialInfo(VV, GV) {
        this.graceMs = VV, this.sessionBased = GV
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(VV) {
        this.ended || this.controller.onConnectionLost(VV, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const VV = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          GV = this.controller.heldToken;
        this.end(), VV && "" !== GV && this.hooks.releaseSeat(GV)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(VV) {
        const GV = (0, Bk.E)(VV);
        GV !== this.stopped && (this.stopped = GV, this.hooks.freeze(GV));
        const FV = "frozen" === VV || "resuming" === VV && this.frozen;
        FV && !this.frozen ? (0, mk.w)(Dk, {
          overridesPause: !0
        }) : !FV && this.frozen && (0, mk.u)(Dk), this.frozen = FV, this.setListening("connected" !== VV), yV.i.wX(Bk.x, FV ? "frozen" : VV)
      }
      setListening(VV) {
        VV !== this.listening && (this.listening = VV, VV ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Uk = FV(7735),
      Jk = FV(4268);
    const Ek = Jk.w.KeysDisabled | Jk.w.LookFrozen | Jk.w.ClicksSuppressed,
      uk = Bk.h;
    var rk = (0, ak.e)("resumingConn");
    class Zk {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = VV, this.now = GV, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, rk, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Ck({
          reconnect: VV => this.reconnect(VV),
          isLive: () => VV.isLive(),
          onReconnected: GV => {
            this.landed = GV, VV.onReconnected(GV), this.landIfResumed()
          },
          onGaveUp: (GV, FV) => {
            this.abortAttempt(), VV.onGaveUp(GV, FV)
          },
          freeze: GV => {
            VV.KU(GV), (0, Uk.l)(Ek, GV ? Ek : 0, "reconnectFreeze")
          },
          releaseSeat: VV => {
            this.releaseSeat(VV)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, pk.e)(this, rk)[rk]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(VV) {
        let {
          conn: GV,
          graceMs: FV,
          sessionBased: kV,
          replayOffer: iV
        } = VV;
        this.session.onInitialInfo(FV, kV), this.isResuming() && (this.initialInfoConn = GV, this.initialInfoOffer = iV, this.landIfResumed())
      }
      onResumeComplete(VV) {
        0 !== VV && (VV === (0, pk.e)(this, rk)[rk] ? ((0, pk.e)(this, rk)[rk] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = VV))
      }
      onDropped(VV) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, pk.e)(this, rk)[rk] = 0, this.session.onConnectionLost(VV)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, pk.e)(this, rk)[rk] = 0, this.session.end()
      }
      reconnect(VV) {
        const GV = this.attempt;
        if (null !== GV && this.awaitingJoinRoom(GV)) return GV.result;
        this.abortAttempt();
        const FV = new AbortController,
          kV = this.drops,
          iV = {
            attachedAt: null
          },
          lV = this.shell.reconnect(VV, FV.signal, (() => {
            iV.attachedAt = this.now()
          })).then((VV => {
            if (this.clearAttempt(fV), this.drops !== kV) throw new Error("the resumed room dropped before its attempt settled");
            return VV
          }), (VV => {
            throw this.clearAttempt(fV), VV
          })),
          fV = {
            abort: FV,
            socket: iV,
            result: lV
          };
        return this.attempt = fV, lV
      }
      clearAttempt(VV) {
        this.attempt === VV && (this.attempt = null)
      }
      abortAttempt() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const GV = this.attempt;
        this.attempt = null, null === GV || void 0 === GV || GV.abort.abort(VV)
      }
      awaitingJoinRoom(VV) {
        const GV = VV.socket.attachedAt;
        return null !== GV && this.now() - GV < uk
      }
      releaseSeat(VV) {
        const GV = this.attempt,
          FV = null !== GV && this.awaitingJoinRoom(GV);
        this.abortAttempt(new XG.o), FV || this.shell.releaseSeat(VV)
      }
      landIfResumed() {
        const VV = this.landed;
        if (null !== VV && VV.conn === this.initialInfoConn) {
          const GV = this.initialInfoOffer && this.completedEarlyConn !== VV.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !GV) return void this.session.onResumed();
          (0, pk.e)(this, rk)[rk] = VV.conn, this.session.onResuming()
        }
      }
    }
    class Wk {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = VV, this.now = GV, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var VV;
          const GV = this.now(),
            FV = GV - this.lastCheckAt <= 2e3;
          this.lastCheckAt = GV;
          const kV = "visible" === document.visibilityState;
          !kV || FV && this.wasVisible || (this.resumedAt = GV), this.wasVisible = kV, kV && null !== (VV = HF.serverSilenceExcused) && void 0 !== VV && VV.call(HF) ? this.lastHeardAt = GV : kV && GV - this.lastHeardAt > 12e3 && GV - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = GV(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var vk = FV(44160);
    var Sk = FV(41714),
      Pk = FV(41710),
      Hk = FV(3054),
      nk = FV(2603),
      xk = FV(6708),
      sk = FV(41744),
      Nk = FV(8140);

    function zk(VV) {
      let {
        pack: GV,
        gameSource: FV
      } = VV;
      if (null !== FV && "" !== FV) return `game:${FV}`;
      if (null === GV) return "default";
      const {
        id: kV,
        version: iV
      } = GV.metaData;
      if (kV !== Hk.r.CUSTOM) return `${kV}@${iV}`;
      const lV = [];
      for (const fV of [GV.textureOverrides, GV.modelOverrides, GV.animations])
        for (const [VV, GV] of Object.entries(null !== fV && void 0 !== fV ? fV : {})) lV.push(`${VV}:${GV.length}`);
      return `${kV}:${(0,nk.p)(lV.join())}`
    }
    var bk = FV(6966),
      hk = FV(6291),
      Qk = FV(44163),
      Vi = FV(1255),
      Gi = FV(6293),
      Fi = FV(116),
      ki = FV(6001),
      ii = FV(5941),
      li = FV(5986),
      fi = FV(5954),
      Ki = FV(42096),
      yi = FV(6994),
      Ii = FV(44171);
    const di = Object.values(ik.p).reduce(((VV, GV) => VV | GV), 0);

    function Xi(VV) {
      let {
        flagOn: GV,
        forced: FV,
        gpuOff: kV,
        mobile: iV,
        preset: lV,
        debug: fV = !1,
        tier: KV = null,
        armB: yV = !1
      } = VV;
      if (!(null !== FV && void 0 !== FV ? FV : GV && !kV)) return 0;
      let IV;
      if (null === KV) {
        if (IV = function(VV, GV) {
            return VV || "low" === GV ? ik.t.Low : "high" === GV || "ultra" === GV ? ik.t.High : ik.t.Default
          }(iV, lV), IV === ik.t.Low && !fV) return 0
      } else IV = Mi[KV];
      const dV = (fV ? ik.d : 0) | (yV ? ik.b : 0);
      return (di | IV << ik.h | dV) >>> 0
    }
    const Mi = {
      low: ik.t.Low,
      default: ik.t.Default,
      high: ik.t.High
    };
    var Li = FV(39184),
      ji = FV(6714),
      Ri = FV(41817),
      ei = FV(41811),
      gi = FV(41821);
    const Yi = lk.bb.ChunkRequested | lk.bb.ChunkStored | lk.bb.MeshLanded | lk.bb.PlayerChunk | lk.bb.WorldgenQueued | lk.bb.WorldgenGenerated | lk.bb.PlaceWaitOut | lk.bb.PlacedLateNear | lk.bb.PlacedLateFar;
    var wi = FV(6450),
      oi = FV(42684),
      Oi = FV(4277),
      ti = FV(2208),
      qi = FV(2325),
      Ai = FV(1930),
      Ti = FV(5448),
      ci = FV(813),
      ai = FV(897);
    const Bi = 5,
      mi = 1e4,
      Di = 150,
      Ci = Di + 10;
    let Ui, Ji = [],
      Ei = 0,
      ui = !1;

    function ri(VV, GV) {
      ui || (ui = !0, document.addEventListener("pointerlockchange", (() => {
        Ei++
      })));
      const FV = Ei,
        kV = performance.now();
      clearTimeout(Ui), Ui = setTimeout((() => {
        const iV = performance.now();
        iV - kV > 2 * Di || !VV() || ! function(VV) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Ei === VV && !(0, MV.e)()
        }(FV) || (Ji = Ji.filter((VV => iV - VV < mi)), Ji.length >= Bi || (Ji.push(iV), window.focus(), GV()))
      }), Di)
    }
    var Zi = FV(2429);

    function Wi(VV) {
      const GV = VV instanceof Element && VV !== document.body && VV !== document.documentElement && !(0, qi.p)(VV) && !VV.closest("#root");
      return {
        editable: (0, Zi.e)(VV),
        outsideView: GV
      }
    }
    var vi = FV(1266),
      Si = FV(6064);

    function Pi(VV) {
      return VV instanceof HTMLIFrameElement && null !== VV.closest(`[${Si.d}]`)
    }
    var Hi = FV(4286),
      ni = FV(7885),
      xi = FV(6453);
    const si = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((VV => `[role='${VV}']:not([aria-disabled='true'])`))].join(", ");
    class Ni {
      constructor(VV) {
        this.releaseAsk = void 0, this.onPointer = VV => {
          (0, oF.B)() && "mouse" === VV.pointerType && ("pointercancel" === VV.type ? this.end(!1) : "pointerup" !== VV.type && 0 !== VV.buttons || this.end(!0))
        }, this.releaseAsk = new xi.b(VV)
      }
      press(VV) {
        this.end(!1);
        const GV = function(VV) {
          return VV instanceof Element && (null !== VV.closest(si) || "pointer" === getComputedStyle(VV).cursor)
        }(VV);
        return GV && (0, oF.X)(!0), GV
      }
      end(VV) {
        this.releaseAsk.cancel(), (0, oF.B)() && ((0, oF.X)(!1), VV && this.releaseAsk.start())
      }
    }
    var zi = FV(1754),
      bi = FV(44175),
      Qi = FV(7213);
    const Vl = 1e3 / 72;
    class Gl {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(VV, GV, FV) {
        if (null !== this.fell) return null;
        if (!FV) return this.leftPlay(), null;
        const kV = this.lastMs;
        if (this.lastMs = VV, null === kV) return null;
        const iV = VV - kV;
        if (!(iV > 0) || iV > 5e3) return this.leftPlay(), this.lastMs = VV, null;
        this.started = !0, this.playMs += iV, this.sinceEnteredMs += iV, this.windowMs += iV, this.intervals.push(iV);
        const lV = iV > Qi.c,
          fV = "drawn" !== GV;
        return this.late += lV ? 1 : 0, this.undrawn += fV ? 1 : 0, this.hitches += lV || fV ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const VV = this.intervals.length,
          GV = Fl(this.intervals),
          FV = this.late / VV,
          kV = this.undrawn / VV,
          iV = GV <= 20 && this.hitches / VV >= .2,
          lV = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), lV ? (this.badInRow = iV ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: GV,
          lateShare: FV,
          undrawnShare: kV
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function Fl(VV) {
      var GV;
      const FV = [...VV].sort(((VV, GV) => VV - GV));
      return null !== (GV = FV[FV.length >> 1]) && void 0 !== GV ? GV : Number.NaN
    }
    const kl = 1e3,
      il = {
        look: 1 / 0,
        press: 1 / 0
      };
    let ll = null,
      fl = !1;

    function Kl(VV, GV) {
      if (!fl) return;
      null !== ll && ll[GV ? "lookStamps" : "pressStamps"]++;
      const FV = GV ? "look" : "press";
      VV < il[FV] && (il[FV] = VV)
    }

    function yl(VV, GV, FV, kV) {
      if ("mid_frames" !== GV) return VV;
      const {
        parts: iV,
        overridden: lV
      } = (0, fi.o)();
      if (!iV.has("transfer")) return console.info(`[mid frames] parts ${[...iV].join(",")||"none"}: no transfer`), VV;
      lV && console.info(`[mid frames] parts ${[...iV].join(",")}`);
      const fV = FV ? kV ? function() {
        var VV;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const GV = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === GV || void 0 === GV || null === (VV = GV.getExtension("WEBGL_lose_context")) || void 0 === VV || VV.loseContext(), null !== GV
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== fV ? (console.info(`[mid frames] none this session: ${fV}`), VV) : VV.transferControlToOffscreen()
    }
    class Il {
      constructor() {
        this.element = null
      }
      set(VV) {
        if (VV === (null !== this.element)) return;
        var GV;
        if (!VV) return null === (GV = this.element) || void 0 === GV || GV.remove(), void(this.element = null);
        const FV = document.createElement("div");
        FV.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(FV), FV.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = FV
      }
    }
    class dl {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = VV, this.sumMs = 0, this.count = 0
      }
      add(VV) {
        this.sumMs += VV, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * VV) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class Xl {
      constructor(VV, GV, FV) {
        var kV, iV;
        this.arm = VV, this.offscreen = GV, this.host = FV, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Il, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, zi.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new dl(null === (kV = this.lagSamples) || void 0 === kV ? void 0 : kV.raf), this.lagMid = new dl(null === (iV = this.lagSamples) || void 0 === iV ? void 0 : iV.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new Gl, this.drewMid = !1;
        const {
          parts: lV,
          overridden: fV
        } = (0, fi.o)();
        this.parts = lV, this.partsOverridden = fV, this.since = performance.now(), fl = !0, il.look = 1 / 0, il.press = 1 / 0, null !== this.lagSamples && (ll = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(VV, GV, FV, kV) {
          window.__bloxdMidFrameLag = () => ({
            arm: VV,
            offscreen: GV,
            raf: Ml(FV.raf),
            mid: Ml(FV.mid),
            counts: {
              ...kV
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, ll))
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
      holds(VV, GV) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && VV && !(0, bi.i)(kl, GV)
      }
      animationFrame(VV) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(VV - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = VV
      }
      afterAnimationFrame(VV, GV, FV) {
        const kV = performance.now();
        "drawn" === GV && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, kV, !0));
        const iV = this.host.inGame(),
          lV = this.fallBackWatch.frame(VV, GV, iV && !document.hidden);
        if (null !== lV && this.fallBack(lV), this.hold.set(this.holds(iV, kV)), kV - this.since >= 6e4 && this.report(kV), !this.drawsMids) return;
        const fV = this.intervalMs(),
          KV = this.skipWhy(iV, fV, GV, kV - FV, kV);
        null === KV ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, VV + fV / 2 - kV))) : this.skip(KV)
      }
      fallBack(VV) {
        this.clearTimer(),
          function(VV, GV, FV) {
            (0, YV.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(VV.playMs / 1e3),
              median_ms: Math.round(10 * VV.medianMs) / 10,
              late_pct: Math.round(100 * VV.lateShare),
              undrawn_pct: Math.round(100 * VV.undrawnShare)
            }, {
              ...FV,
              drew: GV ? "yes" : "no"
            }), (0, RV.L)({
              value: GV ? "midfb_drew" : "midfb_shadow",
              playMs: VV.playMs
            })
          }(VV, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), fl = !1, this.report(performance.now())
      }
      skipWhy(VV, GV, FV, kV, iV) {
        return VV ? document.hidden ? "hidden" : (0, bi.i)(kl, iV) ? "projected" : GV >= Vl && GV <= 20 ? "paced" === FV ? "gpu_paced" : Math.max(kV, this.midCostMs) > GV / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, bi.i)(kl, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const VV = performance.now(),
          GV = this.host.runMid(VV);
        switch (this.midCostMs = performance.now() - VV, GV) {
          case ik.$b.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case ik.$b.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case ik.$b.NotDrawn:
            this.skip("not_drawn");
            break;
          case ik.$b.Refused:
            this.skip("refused"), this.countRefusal(VV)
        }
      }
      intervalMs() {
        return Fl(this.intervals)
      }
      skip(VV) {
        var GV;
        this.skips.set(VV, (null !== (GV = this.skips.get(VV)) && void 0 !== GV ? GV : 0) + 1), null !== this.lagSamples && this.count(`skip_${VV}`)
      }
      countRefusal(VV) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const GV = this.host.midRefusal(VV);
        0 === GV && this.count("refused_unexplained");
        for (let FV = 0; FV < 32; FV++) GV & 1 << FV && this.count(`refused_bit_${FV}`)
      }
      count(VV) {
        var GV;
        null !== this.lagSamples && null !== ll && (ll[VV] = (null !== (GV = ll[VV]) && void 0 !== GV ? GV : 0) + 1)
      }
      drew(VV, GV, FV) {
        const kV = FV ? Math.min(il.look, il.press) : il.look;
        kV !== 1 / 0 && VV.add(GV - kV), il.look = 1 / 0, FV && (il.press = 1 / 0)
      }
      report(VV) {
        var GV, FV;
        const kV = (VV - this.since) / 1e3;
        if (0 === this.rafDrawn || kV <= 0) return void(this.since = VV);
        const iV = this.intervalMs(),
          lV = {
            seconds: Math.round(kV),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / kV * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(iV) ? Math.round(10 * iV) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [fV, KV] of this.skips) lV[`skip_${fV}`] = KV;
        (0, YV.logClientMeasurement)("mid_frames", lV, this.tags), this.since = VV, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new dl(null === (GV = this.lagSamples) || void 0 === GV ? void 0 : GV.raf), this.lagMid = new dl(null === (FV = this.lagSamples) || void 0 === FV ? void 0 : FV.mid)
      }
    }

    function Ml(VV) {
      const GV = [...VV].sort(((VV, GV) => VV - GV)),
        FV = VV => {
          var FV;
          return 0 === GV.length ? null : null !== (FV = GV[Math.min(GV.length - 1, Math.ceil(VV * GV.length) - 1)]) && void 0 !== FV ? FV : null
        };
      return {
        n: GV.length,
        p50: FV(.5),
        p90: FV(.9),
        p99: FV(.99)
      }
    }
    const Ll = new Set([ik.Kb.KeyDown, ik.Kb.MouseMove, ik.Kb.MouseDown, ik.Kb.Wheel, ik.Kb.TouchStart, ik.Kb.TouchMove]);

    function jl(VV) {
      return (VV.shiftKey ? ik.bc.Shift : 0) | (VV.ctrlKey ? ik.bc.Ctrl : 0) | (VV.altKey ? ik.bc.Alt : 0) | (VV.metaKey ? ik.bc.Meta : 0) | ("repeat" in VV && VV.repeat ? ik.bc.Repeat : 0) | (VV.isTrusted ? 0 : ik.bc.Untrusted | function(VV) {
        try {
          const {
            editable: GV,
            outsideView: FV
          } = Wi(VV.target);
          return (GV ? ik.bc.UntrustedEditable : 0) | (FV ? ik.bc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(VV))
    }

    function Rl(VV) {
      return "touchOnly" !== (0, ci.b)() && "function" === typeof VV.requestPointerLock && !(0, Ai.h)(navigator.userAgent)
    }

    function el(VV) {
      return 0 === VV.button ? VV.altKey ? ni.n["Alt+Left Click"] : ni.n.Mouse1 : 1 === VV.button ? ni.n.Mouse2 : ni.n.Mouse3
    }

    function gl(VV) {
      return 1 === VV ? 4 : 2 === VV ? 2 : 1 << VV
    }
    const Yl = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      wl = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      ol = 32768,
      Ol = 1,
      tl = 10;

    function ql(VV) {
      return Math.min(Math.max(Math.round(VV), 0), 65535)
    }

    function Al(VV, GV, FV) {
      const kV = function() {
          const VV = new AbortController,
            GV = {
              capture: !0,
              passive: !0,
              signal: VV.signal
            };
          let FV = !1,
            kV = -1 / 0,
            iV = !1,
            lV = !0;
          document.addEventListener("pointerover", (VV => {
            "touch" !== VV.pointerType && (FV = Pi(VV.target), lV ||= FV)
          }), GV);
          const fV = VV => {
            kV = performance.now(), iV = VV.type.startsWith("touch") || "touch" === VV.pointerType
          };
          for (const KV of Si.b) window.addEventListener(KV, fV, GV);
          return document.addEventListener("visibilitychange", (() => {
            lV ||= document.hidden
          }), GV), window.addEventListener("blur", (() => {
            const VV = navigator.userActivation,
              GV = (null === VV || void 0 === VV ? void 0 : VV.isActive) && performance.now() - kV > Si.e;
            lV = FV || iV || GV
          }), {
            passive: !0,
            signal: VV.signal
          }), {
            tookItself: () => !lV && document.hasFocus() && Pi(document.activeElement),
            stop: () => {
              VV.abort(), lV = !0
            }
          }
        }(),
        iV = [kV.stop],
        lV = (VV, GV, FV, kV) => {
          const lV = VV => {
            (0, qi.w)(VV) || FV(VV)
          };
          VV.addEventListener(GV, lV, kV), iV.push((() => {
            VV.removeEventListener(GV, lV, kV)
          }))
        },
        fV = (VV, GV) => {
          iV.push((0, vi.e)(VV, (VV => {
            (0, qi.w)(VV) || GV(VV)
          })))
        },
        KV = {
          capture: !0,
          passive: !0
        },
        yV = (VV, FV, kV, iV, lV) => (!(0, Hi.b)() || !Ll.has(VV)) && (GV(VV, FV, kV, iV, lV), !0),
        IV = () => document.pointerLockElement === VV,
        dV = (0, ai.g)(),
        XV = VV => {
          VV.ctrlKey && FV.ctrlCombosAreGames() && !(0, Uk.i)(VV.target) && !(0, Ti.e)(VV) && VV.preventDefault()
        },
        MV = (VV, kV, iV) => {
          FV.inspect(VV, kV, !1), GV(ik.Kb.KeyUp, kV, 0, 0, (0, Oi.r)(iV, VV.timeStamp)), FV.keyReleased(kV)
        },
        LV = new Map,
        jV = (VV, GV, FV) => VV[FV] || ("AltRight" === GV || "ControlLeft" === GV) && VV.getModifierState("AltGraph"),
        RV = new Map,
        eV = () => {
          LV.clear(), RV.clear()
        },
        gV = VV => {
          if (VV.isTrusted && document.hasFocus())
            for (const [GV, FV] of RV) RV.delete(GV), jV(VV, GV, FV) || (LV.delete(GV), MV(VV, ni.n[GV], jl(VV)))
        };
      VV.tabIndex = -1;
      let YV = 0,
        wV = 0;
      const oV = () => {
          const GV = VV.getBoundingClientRect();
          YV = GV.left, wV = GV.top
        },
        OV = !FV.canLock(),
        tV = OV && (0, Ai.h)(navigator.userAgent);
      let qV = "mouse";
      const AV = () => !IV() && ("mouse" === qV || !FV.touchUiShown()),
        TV = (VV, GV, FV) => {
          const kV = (ql(VV.clientX - YV) | ql(VV.clientY - wV) << 16) >>> 0;
          yV(ik.Kb.MouseMove, ik.ec.Point, GV, FV, kV)
        },
        cV = () => {
          FV.viewShown() && (0, oF.hb)()
        };
      let pV = !1,
        aV = 0;
      const BV = () => {
        pV && (pV = !1, FV.viewShown() && (0, oF.fb)())
      };
      iV.push((() => {
        clearTimeout(aV)
      })), lV(window, "keydown", (VV => {
        "Escape" === VV.key ? (0, oF.n)() : VV.repeat || (0, Uk.i)(VV.target) || (pV = !0, clearTimeout(aV), aV = window.setTimeout(BV, 0))
      }), KV), lV(window, "keydown", (VV => {
        BV(), XV(VV), gV(VV);
        const GV = ni.n[VV.code];
        if ("number" !== typeof GV || !FV.viewShown()) return;
        const kV = (0, Uk.i)(VV.target);
        kV || !FV.prevents(GV) && !Yl.has(VV.code) || VV.preventDefault(), VV.repeat || FV.inspect(VV, GV, !0), yV(ik.Kb.KeyDown, GV, 0, 0, (0, Oi.r)(jl(VV), VV.timeStamp)) && LV.set(VV.code, GV), kV || FV.keyPressed(GV)
      }), {
        capture: !1,
        passive: !1
      }), lV(window, "keyup", (VV => {
        "Escape" === VV.key && (0, oF.r)(), XV(VV), LV.delete(VV.code), RV.delete(VV.code), gV(VV);
        const GV = ni.n[VV.code];
        "number" === typeof GV && MV(VV, GV, jl(VV))
      }), {
        capture: !0,
        passive: !1
      }), lV(document, "fullscreenchange", (VV => {
        document.fullscreenElement && (0, oF.C)() && !IV() && OG(VV), (0, oF.w)()
      }), {
        passive: !0
      });
      const mV = VV => {
        "mouse" === qV && AV() ? TV(VV, VV.movementX, VV.movementY) : IV() ? (Kl(VV.timeStamp, !0), yV(ik.Kb.MouseMove, ik.ec.Stamped, VV.movementX, VV.movementY, (0, Oi.r)(0, VV.timeStamp))) : yV(ik.Kb.MouseMove, 0, VV.movementX, VV.movementY, 0)
      };
      let DV, CV = !1,
        UV = null,
        JV = 0,
        EV = null;
      const uV = VV => {
          const GV = EV;
          return !CV || !VV.isTrusted || (null === GV || void 0 === GV ? void 0 : GV.type) !== VV.type || ("mousemove" !== VV.type && GV.button !== VV.button || (EV = null, !1))
        },
        rV = VV => {
          const GV = DV;
          return DV = VV.buttons, GV
        },
        ZV = (VV, GV) => {
          EV = {
            type: VV,
            button: GV.button
          }
        },
        WV = VV => CV && VV.isTrusted && "mouse" === VV.pointerType;
      fV("mousemove", (VV => {
        if (!uV(VV)) return;
        mV(VV);
        const GV = UV;
        UV = null, null !== GV && VV.isTrusted && (GV.plain && GV.x === VV.movementX && GV.y === VV.movementY ? GV.locked && IV() && (0 !== VV.movementX || 0 !== VV.movementY) && ++JV >= tl && (CV = !0) : JV = 0)
      }));
      let vV = 0,
        SV = 0;
      const PV = [];
      let HV = 0,
        nV = !1;
      const xV = (VV, kV) => {
          var iV;
          const lV = kV <= 2 ? null !== (iV = PV[kV]) && void 0 !== iV ? iV : el(VV) : void 0;
          void 0 !== lV && FV.inspect(VV, lV, !1), GV(ik.Kb.MouseUp, kV, VV.clientX, VV.clientY, (0, Oi.r)(jl(VV), VV.timeStamp)), void 0 !== lV && FV.keyReleased(lV)
        },
        sV = (VV, GV, FV) => {
          const kV = VV.isTrusted && "number" === typeof VV.buttons;
          if (FV && (HV = kV && 0 !== (VV.buttons & gl(GV)) ? HV | 1 << GV : HV & ~(1 << GV)), !kV) return; - 1 === GV && 0 !== VV.buttons && (nV = !0);
          const iV = (SV | vV) & HV;
          if (0 !== iV && (-1 !== GV || nV))
            for (let lV = 0; iV >> lV !== 0; lV++) {
              const FV = 1 << lV;
              lV !== GV && 0 !== (iV & FV) && 0 === (VV.buttons & gl(lV)) && (HV &= ~FV, vV &= ~FV, 0 !== (SV & FV) && (SV &= ~FV, xV(VV, lV)))
            }
        };
      let NV = !1,
        zV = !1;
      const bV = VV => {
          if ((0, Hi.b)()) return;
          gV(VV), sV(VV, VV.button, !0);
          const kV = 1 << VV.button;
          if (!IV() && (0, oF.ab)() && (0, oF.e)() && (zV = !0, !NV)) return void(vV |= kV);
          vV &= ~kV;
          const iV = VV.button <= 2 ? el(VV) : void 0;
          void 0 !== iV && (PV[VV.button] = iV, FV.inspect(VV, iV, !0)), AV() && TV(VV, 0, 0), GV(ik.Kb.MouseDown, VV.button, VV.clientX, VV.clientY, (0, Oi.r)(jl(VV), VV.timeStamp)), SV |= kV, void 0 !== iV && FV.keyPressed(iV)
        },
        hV = VV => {
          gV(VV), sV(VV, VV.button, !1);
          const GV = 1 << VV.button,
            FV = 0 !== (vV & ~SV & GV);
          vV &= ~GV, SV &= ~GV, FV || xV(VV, VV.button)
        };
      lV(VV, "mousedown", (VV => {
        uV(VV) && bV(VV)
      }), KV), lV(window, "mouseup", (VV => {
        uV(VV) && hV(VV)
      }), KV), lV(VV, "contextmenu", (VV => {
        VV.preventDefault()
      }), {
        passive: !1
      });
      const QV = VV => {
        (IV() || (0, oF.A)() && (0, mk.z)()) && (VV.ctrlKey || dV && !document.fullscreenElement) && VV.preventDefault()
      };
      lV(VV, "wheel", (VV => {
        QV(VV), gV(VV), sV(VV, -1, !1), yV(ik.Kb.Wheel, VV.deltaMode, VV.deltaX, VV.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const VG = {
          capture: !0,
          passive: !1
        },
        GG = VV => {
          VV ? window.addEventListener("wheel", QV, VG) : window.removeEventListener("wheel", QV, VG)
        };
      GG((0, oF.A)()), iV.push((0, oF.H)(GG)), iV.push((() => {
        GG(!1)
      }));
      const FG = new Map,
        kG = new Set,
        iG = VV => {
          const GV = "stylus" === VV.touchType;
          for (const FV of FG.values())
            if (!FV.touched && (GV || Math.abs(VV.clientX - FV.x) <= Ol && Math.abs(VV.clientY - FV.y) <= Ol)) return FV.touched = !0, !0;
          return !1
        },
        lG = VV => 32767 & VV,
        fG = new Set,
        KG = VV => FV => {
          Kl(FV.timeStamp, VV === ik.Kb.TouchMove);
          const kV = (0, Oi.r)(jl(FV), FV.timeStamp);
          VV !== ik.Kb.TouchStart && VV !== ik.Kb.TouchMove || ((VV, FV) => {
            const kV = VV.touches;
            if (kV)
              for (const iV of fG) {
                let VV = !1;
                for (let GV = 0; GV < kV.length && !VV; GV++) VV = lG(kV[GV].identifier) === iV;
                VV || (fG.delete(iV), GV(ik.Kb.TouchCancel, iV, 0, 0, FV))
              }
          })(FV, kV);
          const iV = FV.changedTouches;
          for (let GV = 0; GV < iV.length; GV++) {
            const FV = iV[GV];
            if (VV === ik.Kb.TouchStart && iG(FV) && kG.add(FV.identifier), kG.has(FV.identifier)) {
              VV !== ik.Kb.TouchEnd && VV !== ik.Kb.TouchCancel || kG.delete(FV.identifier);
              continue
            }
            const lV = lG(FV.identifier),
              fV = yV(VV, lV, FV.clientX - YV, FV.clientY - wV, kV);
            VV === ik.Kb.TouchStart ? fV && fG.add(lV) : VV !== ik.Kb.TouchMove && fG.delete(lV)
          }
        },
        yG = KG(ik.Kb.TouchStart);
      lV(VV, "touchstart", (VV => {
        VV.preventDefault(), (0, Hi.b)() || (FV.touchStarting(), yG(VV))
      }), {
        passive: !1
      }), lV(VV, "touchmove", KG(ik.Kb.TouchMove), KV), lV(VV, "touchend", KG(ik.Kb.TouchEnd), KV), lV(VV, "touchcancel", KG(ik.Kb.TouchCancel), KV);
      const IG = VV => ol | 32767 & VV,
        dG = (VV, GV) => {
          yV(VV, IG(GV.pointerId), GV.clientX - YV, GV.clientY - wV, (0, Oi.r)(jl(GV), GV.timeStamp))
        },
        XG = new Ni(cV);
      lV(window, "pointerdown", (GV => {
        GV.isTrusted && (EV = null), qV = GV.pointerType, "mouse" === GV.pointerType && (rV(GV), GV.target === VV ? XG.end(!1) : XG.press(GV.target) || cV())
      }), KV), iV.push((() => {
        XG.end(!1)
      })), lV(VV, "pointerdown", (VV => {
        "pen" === VV.pointerType && 0 === VV.button && (0, oF.A)() && (0, mk.z)() ? (VV.preventDefault(), (0, Hi.b)() || (FG.set(VV.pointerId, {
          x: VV.clientX,
          y: VV.clientY,
          touched: !1
        }), FV.touchStarting(), dG(ik.Kb.TouchStart, VV))) : WV(VV) && (ZV("mousedown", VV), bV(VV))
      }), {
        passive: !1
      }), fV("pointermove", (GV => {
        if (GV.isTrusted && (EV = null), XG.onPointer(GV), qV = (VV => tV && "touch" === VV.pointerType && 0 === VV.buttons)(GV) ? "mouse" : GV.pointerType, FG.has(GV.pointerId) && dG(ik.Kb.TouchMove, GV), "mouse" !== qV && AV() && TV(GV, 0, 0), "mouse" !== GV.pointerType) return;
        const FV = rV(GV);
        if (GV.button >= 0 && void 0 !== FV && FV !== GV.buttons) {
          if (!WV(GV)) return;
          0 === (GV.buttons & gl(GV.button)) ? (ZV("mouseup", GV), hV(GV)) : GV.target === VV && (ZV("mousedown", GV), bV(GV))
        } else(VV => {
          VV.isTrusted && (CV ? (ZV("mousemove", VV), mV(VV)) : OV || (UV = {
            x: VV.movementX,
            y: VV.movementY,
            locked: IV(),
            plain: -1 === VV.button
          }))
        })(GV)
      })), lV(window, "pointerup", (VV => {
        VV.isTrusted && (EV = null), XG.onPointer(VV), "mouse" === VV.pointerType && rV(VV), FG.delete(VV.pointerId) ? dG(ik.Kb.TouchEnd, VV) : WV(VV) && (ZV("mouseup", VV), hV(VV))
      }), KV), lV(window, "pointercancel", (VV => {
        XG.onPointer(VV), FG.delete(VV.pointerId) && dG(ik.Kb.TouchCancel, VV)
      }), KV);
      let MG = 0,
        LG = !1;
      const jG = () => {
          MG = 0, LG && FV.coverHeld() || (oV(), FV.resized())
        },
        RG = () => {
          if (LG && FV.coverHeld()) return;
          const VV = FV.sizeCanvas();
          null !== VV && (LG = !0, GV(ik.Kb.Resize, 0, VV.cssWidth, VV.cssHeight, (0, Oi.m)(VV.renderScale))), oV(), FV.resized(), 0 === MG && (MG = requestAnimationFrame(jG))
        };
      lV(window, "resize", RG, KV), iV.push(FV.watchRenderScale(RG)), iV.push((() => {
        cancelAnimationFrame(MG)
      })), lV(window, "focus", (VV => {
        VV.isTrusted && (GV(ik.Kb.Focus, 0, 0, 0, 0), FV.viewShown() && (0, oF.hb)())
      }), {
        passive: !0
      });
      const eG = () => {
          (0, oF.v)(), XG.end(!1), vV = 0
        },
        gG = () => {
          fG.clear(), FG.clear(), kG.clear()
        };
      let YG = 0,
        wG = 0;
      lV(window, "blur", (kV => {
        eG(), (0, oF.j)();
        for (const VV of LV.keys()) {
          const GV = wl.get(VV);
          void 0 !== GV && RV.set(VV, GV)
        }
        kV.isTrusted && ((VV => {
          for (const [FV, kV] of FG) GV(ik.Kb.TouchCancel, IG(FV), kV.x, kV.y, (0, Oi.r)(0, VV));
          FG.clear()
        })(kV.timeStamp), GV(ik.Kb.Blur, ik.G.KeepTouches, 0, 0, 0)), dV && kV.isTrusted && (ri((() => (0, mk.z)() && FV.viewShown()), (() => {
          VV.focus({
            preventScroll: !0
          })
        })), clearTimeout(wG), wG = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const VV of LV.values()) MV(kV, VV, 0);
            eV()
          }
        }), Ci)), clearTimeout(YG), YG = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, mk.z)() && FV.viewShown() && VV.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), iV.push((0, mk.k)((() => {
        kV.tookItself() && (0, mk.z)() && FV.viewShown() && VV.focus({
          preventScroll: !0
        })
      }))), iV.push((() => {
        clearTimeout(YG), clearTimeout(wG), clearTimeout(Ui)
      })), dV && lV(window, "mousedown", (GV => {
        GV.isTrusted && !document.hasFocus() && (0, mk.z)() && FV.viewShown() && (window.focus(), VV.focus({
          preventScroll: !0
        }))
      }), KV), lV(document, "visibilitychange", (() => {
        document.hidden ? (GV(ik.Kb.Blur, 0, 0, 0, 0), gG()) : document.hasFocus() && GV(ik.Kb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), iV.push((0, Hi.i)((() => {
        eG(), GV(ik.Kb.Blur, ik.G.Release, 0, 0, 0), FV.keysReleased(), eV(), SV = 0, gG(), GV(ik.Kb.Joystick, 0, 0, 0, 0), document.hasFocus() && GV(ik.Kb.Focus, 0, 0, 0, 0)
      })));
      const oG = () => OV && !(0, oF.A)() ? ik.yc.Lockless : ik.yc.Released,
        OG = VV => {
          IV() && (NV = !1, zV = !1), GV(ik.Kb.PointerLock, IV() ? ik.yc.Locked : oG(), 0, 0, 0), (0, oF._)(IV(), null === VV || void 0 === VV ? void 0 : VV.timeStamp)
        };
      return lV(document, "pointerlockchange", OG, {
        passive: !0
      }), lV(document, "pointerlockerror", (() => {
        NV ||= zV, zV = !1, (0, oF.G)()
      }), {
        passive: !0
      }), OV && iV.push((0, oF.H)((() => {
        GV(ik.Kb.PointerLock, oG(), 0, 0, 0)
      }))), RG(), GV(document.hasFocus() ? ik.Kb.Focus : ik.Kb.Blur, 0, 0, 0, 0), OG(), () => {
        for (const VV of iV.splice(0)) VV()
      }
    }
    var Tl = FV(6099),
      cl = FV(6933),
      pl = FV(39167),
      al = FV(60);
    const Bl = new Map(ni.e.map(((VV, GV) => [VV, GV]))),
      ml = ["jump", "primary-fire", "alt-fire"],
      Dl = ["primary-fire", "alt-fire"];

    function Cl(VV) {
      return `${al.c}${VV}`
    }
    const Ul = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Jl(VV) {
      const GV = [];
      for (const FV of VV) {
        const VV = "string" === typeof FV ? ni.n[FV] : void 0;
        "number" === typeof VV && GV.push(VV)
      }
      return GV
    }
    class El {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [VV, GV] of Object.entries(ni.i)) this.keys.set(VV, GV);
        this.updateKeySets()
      }
      prevents(VV) {
        return this.preventKeys.has(VV)
      }
      moves(VV) {
        return this.movementKeys.has(VV)
      }
      checks(VV, GV) {
        return (GV ? this.checkedDown : this.checkedUp).has(VV)
      }
      sync(VV, GV) {
        for (const [FV, kV] of this.keys) {
          const iV = VV(Cl(FV)),
            lV = Array.isArray(iV) ? Jl(iV) : ni.i[FV];
          (lV.length !== kV.length || lV.some(((VV, GV) => VV !== kV[GV]))) && this.bind(FV, lV, GV)
        }
      }
      bind(VV, GV, FV) {
        const kV = Bl.get(VV);
        if (void 0 !== kV) {
          FV(ik.Kb.Binding, 0, 0, 0, kV | ik.E.Clear << 8);
          for (const lV of [...GV, ...null !== (iV = ni.l[VV]) && void 0 !== iV ? iV : []]) {
            var iV;
            FV(ik.Kb.Binding, lV, 0, 0, kV | ik.E.Add << 8)
          }
          this.keys.set(VV, GV), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const kV of ni.p)
          for (const GV of null !== (VV = this.keys.get(ni.e[kV])) && void 0 !== VV ? VV : []) {
            var VV;
            this.preventKeys.add(GV)
          }
        this.movementKeys.clear();
        for (const kV of Ul)
          for (const VV of null !== (GV = this.keys.get(kV)) && void 0 !== GV ? GV : []) {
            var GV;
            this.movementKeys.add(VV)
          }
        for (const [kV, iV] of [
            [this.checkedDown, ml],
            [this.checkedUp, Dl]
          ]) {
          kV.clear();
          for (const VV of iV)
            for (const GV of null !== (FV = this.keys.get(VV)) && void 0 !== FV ? FV : []) {
              var FV;
              kV.add(GV)
            }
        }
      }
    }
    var ul = FV(7876),
      rl = FV(42346);
    const Zl = "[bloxd-wasm-client]";
    let Wl = null;

    function vl(VV, GV) {
      Wl && GV.writePendingInput() && Wl.push(function(VV, GV) {
        let FV = "";
        for (const kV of GV) FV += kV.toString(16).padStart(2, "0");
        return FV ? `${VV} ${FV}` : String(VV)
      }(VV, GV.rings.input.written()))
    }
    const Sl = [];

    function Pl(VV, GV, FV, kV) {
      VV === ik.kb.InputAction && kV === ik.Gb && Sl.push(GV.getUint32(FV, !0))
    }
    var Hl = FV(44181),
      nl = FV(41732);
    const xl = 6e4,
      sl = 3e5;
    var Nl = FV(6632);
    var zl = FV(41852),
      bl = FV(44188),
      hl = FV(15);

    function Ql(VV, GV) {
      const FV = hl.vb.encode(GV);
      ! function(VV, GV) {
        let FV = GV >= 0 ? 2 * GV : 2 * -GV - 1;
        for (; FV >= 128;) VV.push(FV % 128 | 128), FV = Math.floor(FV / 128);
        VV.push(FV)
      }(VV, FV.length);
      for (const kV of FV) VV.push(kV)
    }
    let Vf, Gf, Ff;
    (() => {
      const VV = [0, "A", "e", "length", 1, 2, 3, 138, 48, "resolv", "then", void 0, "postCo", "okies", "a", 6, null, 5, 152, 4, 237, "c", "d", "b", 163, 176, "../red", "acted.", "js", 8, 16, "NW_5KU", 512, 256, 102, "012345", 81, 108, 15, 249, 216, 129, 1023, 22, 63, 128, 12, 172, 255, 32, 24, 7, 18, 10, 19, 64, 118, 157, 65535, 44, 33554432, 67108864, 97, 232];

      function GV() {}
      const kV = (VV[0], hl[VV[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        iV = (VV[0], hl[VV[1]])("QkFCWUxPTg=="),
        lV = (VV[0], hl[VV[1]])("QW5kZXNpdGU="),
        fV = (VV[0], hl[VV[1]])("U21vb3RoIEdyYW5pdGU="),
        KV = (VV[0], hl[VV[1]])("RGlvcml0ZQ=="),
        yV = async (kV, iV, lV, fV) => {
          const [{
            clientSideServerUrls: KV
          }, {
            HttpPayloadType: yV,
            ["postJsonWithMetricsCookiesAndCustomRespons" + VV[2]]: IV
          }] = await Promise.all([Promise[VV[9] + VV[2]]()[VV[10]](((...kV) => (kV[VV[3]] = VV[0], "qpyzCD" in GV && function(...GV) {
            GV[VV[3]] = VV[0];
            const FV = require("big-integer");
            dV(GV[-VV[8]] = class {
              static randomPrime(...GV) {
                GV[VV[3]] = VV[4];
                const kV = FV.one.shiftLeft(GV[VV[0]] - VV[4]),
                  iV = FV.one.shiftLeft(GV[VV[0]]).prev();
                for (;;) {
                  let GV = FV.randBetween(kV, iV);
                  if (GV.isProbablePrime(VV[33])) return GV
                }
              }
              static generate(...GV) {
                GV[VV[3]] = VV[4];
                const kV = FV(65537);
                let iV, lV;
                GV[VV[4]] = VV[11];
                do {
                  dV(iV = this.randomPrime(GV[VV[0]] / VV[5]), lV = this.randomPrime(GV[VV[0]] / VV[5]), GV[VV[4]] = FV.lcm(iV.prev(), lV.prev()))
                } while (FV.gcd(kV, GV[VV[4]]).notEquals(VV[4]) || iV.minus(lV).abs().shiftRight(GV[VV[0]] / VV[5] - 100).isZero());
                return {
                  e: kV,
                  n: iV.multiply(lV),
                  d: kV.modInv(GV[VV[4]])
                }
              }
              static encrypt(...GV) {
                return GV[VV[3]] = VV[6], FV(GV[VV[0]]).modPow(GV[VV[5]], GV[VV[4]])
              }
              static decrypt(...GV) {
                return GV[VV[3]] = VV[6], FV(GV[VV[0]]).modPow(GV[VV[4]], GV[VV[5]])
              }
              static encode(...GV) {
                GV[VV[3]] = VV[4];
                const kV = GV[VV[0]].split("").map((VV => VV.charCodeAt())).join("");
                return FV(kV)
              }
              static decode(...GV) {
                GV[VV[3]] = VV[4];
                const FV = GV[VV[0]].toString();
                GV[VV[7]] = "";
                for (let kV = VV[0]; kV < FV.length; kV += VV[5]) {
                  let iV = Number(FV.substr(kV, VV[5]));
                  iV <= 30 ? (GV[VV[7]] += String.fromCharCode(Number(FV.substr(kV, VV[6]))), kV++) : GV[VV[7]] += String.fromCharCode(iV)
                }
                return GV[VV[7]]
              }
            }, module.exports = GV[-VV[8]])
          }(), FV(1572)))), Promise[VV[9] + VV[2]]()[VV[10]]((() => FV(1475)))]), XV = KV.getHttpUrlFromWebSocketUrl(kV.endpoint), MV = kV[VV[12] + VV[13]] === VV[16] ? VV[11] : await kV[VV[12] + VV[13]]();
          await IV("" + XV + iV, lV, {
            retries: fV
          }, yV.blob, MV)
        };
      Vf = async (FV, kV) => {
        const lV = function(VV, GV, FV, kV) {
          const iV = [];
          Ql(iV, VV), Ql(iV, GV), Ql(iV, FV);
          for (const lV of kV) iV.push(lV);
          return iV
        }(FV.game, FV.lobby, FV.sessionId, kV);
        try {
          await yV(FV, "/persisted/keep-alive", {
            type: "oX",
            data: lV
          }, VV[6])
        } catch (iV) {
          function KV() {
            const GV = require("path"),
              {
                version: FV
              } = require("../../package"),
              {
                version: kV
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: iV
              } = require("@redacted/components/package"),
              {
                sdkVersion: lV
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), GV.resolve(__dirname, VV[26] + VV[27] + VV[28])
          }
          "XgeW5Z" in GV && KV(), console.warn(iV)
        }
      };
      const IV = (...GV) => (GV[VV[3]] = VV[5], Object.getOwnPropertyDescriptor(GV[VV[0]], GV[VV[4]]));

      function dV() {
        dV = function() {}
      }
      Gf = () => {
        if ("xAZqJUY" in GV && function(...GV) {
            dV(GV[VV[3]] = VV[0], GV[VV[20]] = function(...FV) {
              return dV(FV[VV[3]] = VV[5], FV[VV[14]] = [], FV[VV[6]] = FV[VV[0]].length, FV[VV[0]].sort(((VV, GV) => VV - GV)), GV[VV[4]](FV[VV[14]], [], VV[0], FV[VV[6]], FV[VV[0]], FV[VV[4]])), FV[VV[14]]
            }, GV[VV[4]] = function(...FV) {
              if (dV(FV[VV[3]] = VV[15], FV[VV[15]] = VV[16]), !(FV[VV[17]] < VV[0])) {
                if (FV[VV[17]] === VV[0]) return FV[VV[0]].push(FV[VV[4]]);
                for (FV[-VV[18]] = FV[VV[5]]; FV[-VV[18]] < FV[VV[6]] && !(FV[VV[19]][FV[-VV[18]]] > FV[VV[17]]); FV[-VV[18]]++) FV[-VV[18]] > FV[VV[5]] && FV[VV[19]][FV[-VV[18]]] === FV[VV[19]][FV[-VV[18]] - VV[4]] || dV(FV[VV[15]] = Array.from(FV[VV[4]]), FV[VV[15]].push(FV[VV[19]][FV[-VV[18]]]), GV[VV[4]](FV[VV[0]], FV[VV[15]], FV[-VV[18]] + VV[4], FV[VV[6]], FV[VV[19]], FV[VV[17]] - FV[VV[19]][FV[-VV[18]]]))
              }
            }, console.log(GV[VV[20]]))
          }(), (VV[0], hl.V)(), IV(navigator, kV) !== VV[11]) {
          function FV(...GV) {
            dV(GV[VV[3]] = VV[0], GV[VV[14]] = function(...GV) {
              for (dV(GV[VV[3]] = VV[4], GV[VV[14]] = GV[VV[0]].length, GV[VV[23]] = [], GV[VV[21]] = VV[0], GV[VV[22]] = VV[0], GV[VV[0]].sort(((VV, GV) => VV - GV))), GV[VV[17]] = VV[0]; GV[VV[17]] < GV[VV[14]]; GV[VV[17]]++)
                if (!(GV[VV[17]] > VV[0] && GV[VV[0]][GV[VV[17]]] === GV[VV[0]][GV[VV[17]] - VV[4]]))
                  for (dV(GV[VV[21]] = GV[VV[17]] + VV[4], GV[VV[22]] = GV[VV[14]] - VV[4]); GV[VV[21]] < GV[VV[22]];)
                    if (GV[VV[0]][GV[VV[17]]] + GV[VV[0]][GV[VV[21]]] + GV[VV[0]][GV[VV[22]]] < VV[0]) GV[VV[21]]++;
                    else if (GV[VV[0]][GV[VV[17]]] + GV[VV[0]][GV[VV[21]]] + GV[VV[0]][GV[VV[22]]] > VV[0]) GV[VV[22]]--;
              else {
                for (GV[VV[23]].push([GV[VV[0]][GV[VV[17]]], GV[VV[0]][GV[VV[21]]], GV[VV[0]][GV[VV[22]]]]); GV[VV[21]] < GV[VV[22]] && GV[VV[0]][GV[VV[21]]] === GV[VV[0]][GV[VV[21]] + VV[4]];) GV[VV[21]]++;
                for (; GV[VV[21]] < GV[VV[22]] && GV[VV[0]][GV[VV[22]]] === GV[VV[0]][GV[VV[22]] - VV[4]];) GV[VV[22]]--;
                dV(GV[VV[21]]++, GV[VV[22]]--)
              }
              return GV[VV[23]]
            }, console.log(GV[VV[14]]))
          }
          return "yMk_pak" in GV && FV(), lV
        }
        if (IV(window, iV) === VV[11]) {
          function yV(...GV) {
            dV(GV[VV[3]] = VV[0], GV[-VV[25]] = function(...GV) {
              for (dV(GV[VV[3]] = VV[4], GV[VV[4]] = GV[VV[0]].length, GV[VV[5]] = [], GV[-VV[24]] = VV[0]), GV[VV[22]] = VV[0]; GV[VV[22]] < GV[VV[4]]; GV[VV[22]]++) GV[VV[5]].push(GV[VV[22]] !== VV[0] && GV[VV[0]][GV[VV[22]]] > GV[VV[0]][GV[VV[22]] - VV[4]] ? GV[VV[5]][GV[VV[22]] - VV[4]] + VV[4] : VV[4]);
              for (GV[VV[2]] = GV[VV[4]] - VV[4]; GV[VV[2]] >= VV[0]; GV[VV[2]]--) GV[VV[2]] !== GV[VV[4]] - VV[4] && GV[VV[0]][GV[VV[2]]] > GV[VV[0]][GV[VV[2]] + VV[4]] && (GV[VV[5]][GV[VV[2]]] = Math.max(GV[VV[5]][GV[VV[2]]], GV[VV[5]][GV[VV[2]] + VV[4]] + VV[4])), GV[-VV[24]] += GV[VV[5]][GV[VV[2]]];
              return GV[-VV[24]]
            }, console.log(GV[-VV[25]]))
          }
          return "Z8Nsa4K" in GV && yV(), fV
        }
        return KV
      }, Ff = async kV => {
        "ZoaYgQE" in GV && function(...GV) {
          GV[VV[3]] = VV[0];
          const FV = require("path"),
            {
              version: kV
            } = require("../../package"),
            {
              version: iV
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: lV
            } = require("@redacted/components/package"),
            {
              sdkVersion: fV
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), FV.resolve(__dirname, VV[26] + VV[27] + VV[28])
        }();
        try {
          const iV = Gf(),
            {
              retryTransientHttpFailures: lV
            } = await Promise[VV[9] + VV[2]]()[VV[10]](((...kV) => (kV[VV[3]] = VV[0], "JG1jKC" in GV && function(...GV) {
              dV(GV[VV[3]] = VV[0], GV[VV[14]] = function(...GV) {
                function FV(...GV) {
                  return GV[VV[3]] = VV[4], yV(fV(MV(GV[VV[0]])))
                }

                function kV(VV, GV) {
                  return yV(KV(MV(VV), MV(GV)))
                }

                function iV(...GV) {
                  return GV[VV[3]] = VV[5], IV(KV(MV(GV[VV[0]]), MV(GV[VV[4]])))
                }

                function lV(VV, GV, FV) {
                  return XV(KV(MV(VV), MV(GV)), FV)
                }

                function fV(...GV) {
                  return GV[VV[3]] = VV[4], jV(qV(LV(GV[VV[0]]), GV[VV[0]].length * VV[29]))
                }

                function KV(...GV) {
                  dV(GV[VV[3]] = VV[5], GV[VV[5]] = LV(GV[VV[0]])), GV[VV[5]].length > VV[30] && (GV[VV[5]] = qV(GV[VV[5]], GV[VV[0]].length * VV[29]));
                  var FV = Array(VV[30]),
                    kV = Array(VV[30]);
                  for (GV[VV[23]] = VV[0]; GV[VV[23]] < VV[30]; GV[VV[23]]++) dV(FV[GV[VV[23]]] = 909522486 ^ GV[VV[5]][GV[VV[23]]], kV[GV[VV[23]]] = 1549556828 ^ GV[VV[5]][GV[VV[23]]]);
                  return GV[VV[21]] = qV(FV.concat(LV(GV[VV[4]])), VV[32] + GV[VV[4]].length * VV[29]), jV(qV(kV.concat(GV[VV[21]]), function(...GV) {
                    if (GV[VV[3]] = VV[6], GV[VV[0]] === VV[31]) return GV[VV[4]] + GV[VV[5]]
                  }(VV[31], VV[32], VV[33])))
                }

                function yV(...FV) {
                  FV[VV[3]] = VV[4];
                  try {
                    GV[VV[34]]
                  } catch (kV) {
                    GV[VV[34]] = VV[0]
                  }
                  for (dV(FV[VV[14]] = GV[VV[34]] ? VV[35] + "6789ABCDEF" : VV[35] + "6789abcdef", FV[-VV[37]] = "", FV[VV[21]] = VV[11]), FV[VV[36]] = VV[0]; FV[VV[36]] < FV[VV[0]].length; FV[VV[36]]++) dV(FV[VV[21]] = FV[VV[0]].charCodeAt(FV[VV[36]]), FV[-VV[37]] += FV[VV[14]].charAt(FV[VV[21]] >>> VV[19] & VV[38]) + FV[VV[14]].charAt(FV[VV[21]] & VV[38]));
                  return FV[-VV[37]]
                }

                function IV(...FV) {
                  FV[VV[3]] = VV[4];
                  try {
                    GV[VV[23]]
                  } catch (kV) {
                    GV[VV[23]] = ""
                  }
                  for (dV(FV[VV[14]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", FV[VV[5]] = "", FV[VV[6]] = FV[VV[0]].length), FV[-VV[39]] = VV[0]; FV[-VV[39]] < FV[VV[6]]; FV[-VV[39]] += VV[6])
                    for (FV[VV[17]] = FV[VV[0]].charCodeAt(FV[-VV[39]]) << VV[30] | (FV[-VV[39]] + VV[4] < FV[VV[6]] ? FV[VV[0]].charCodeAt(FV[-VV[39]] + VV[4]) << VV[29] : VV[0]) | (FV[-VV[39]] + VV[5] < FV[VV[6]] ? FV[VV[0]].charCodeAt(FV[-VV[39]] + VV[5]) : VV[0]), FV[-VV[40]] = VV[0]; FV[-VV[40]] < VV[19]; FV[-VV[40]]++) FV[-VV[39]] * VV[29] + FV[-VV[40]] * VV[15] > FV[VV[0]].length * VV[29] ? FV[VV[5]] += GV[VV[23]] : FV[VV[5]] += FV[VV[14]].charAt(FV[VV[17]] >>> VV[15] * (VV[6] - FV[-VV[40]]) & VV[44]);
                  return FV[VV[5]]
                }

                function XV(...GV) {
                  var FV, kV, iV, lV;
                  for (dV(GV[VV[3]] = VV[5], GV[-VV[41]] = GV[VV[4]].length, GV[VV[23]] = Array()), GV[VV[19]] = Array(Math.ceil(GV[VV[0]].length / VV[5])), FV = VV[0]; FV < GV[VV[19]].length; FV++) GV[VV[19]][FV] = GV[VV[0]].charCodeAt(FV * VV[5]) << VV[29] | GV[VV[0]].charCodeAt(FV * VV[5] + VV[4]);
                  for (; GV[VV[19]].length > VV[0];) {
                    for (dV(lV = Array(), iV = VV[0]), FV = VV[0]; FV < GV[VV[19]].length; FV++) dV(iV = (iV << VV[30]) + GV[VV[19]][FV], kV = Math.floor(iV / GV[-VV[41]]), iV -= kV * GV[-VV[41]]), (lV.length > VV[0] || kV > VV[0]) && (lV[lV.length] = kV);
                    dV(GV[VV[23]][GV[VV[23]].length] = iV, GV[VV[19]] = lV)
                  }
                  for (GV[VV[17]] = "", FV = GV[VV[23]].length - VV[4]; FV >= VV[0]; FV--) GV[VV[17]] += GV[VV[4]].charAt(GV[VV[23]][FV]);
                  for (GV[-VV[17]] = Math.ceil(GV[VV[0]].length * VV[29] / (Math.log(GV[VV[4]].length) / Math.log(VV[5]))), FV = GV[VV[17]].length; FV < GV[-VV[17]]; FV++) GV[VV[17]] = GV[VV[4]][VV[0]] + GV[VV[17]];
                  return GV[VV[17]]
                }

                function MV(...GV) {
                  var FV, kV;
                  for (dV(GV[VV[3]] = VV[4], GV[-VV[43]] = "", GV[VV[5]] = -VV[4]); ++GV[VV[5]] < GV[VV[0]].length;) dV(FV = GV[VV[0]].charCodeAt(GV[VV[5]]), kV = GV[VV[5]] + VV[4] < GV[VV[0]].length ? GV[VV[0]].charCodeAt(GV[VV[5]] + VV[4]) : VV[0]), 55296 <= FV && FV <= 56319 && 56320 <= kV && kV <= 57343 && dV(FV = 65536 + ((FV & VV[42]) << VV[53]) + (kV & VV[42]), GV[VV[5]]++), FV <= 127 ? GV[-VV[43]] += String.fromCharCode(FV) : FV <= 2047 ? GV[-VV[43]] += String.fromCharCode(192 | FV >>> VV[15] & 31, VV[45] | FV & VV[44]) : FV <= VV[58] ? GV[-VV[43]] += String.fromCharCode(224 | FV >>> VV[46] & VV[38], VV[45] | FV >>> VV[15] & VV[44], VV[45] | FV & VV[44]) : FV <= 2097151 && (GV[-VV[43]] += String.fromCharCode(240 | FV >>> VV[52] & VV[51], VV[45] | FV >>> VV[46] & VV[44], VV[45] | FV >>> VV[15] & VV[44], VV[45] | FV & VV[44]));
                  return GV[-VV[43]]
                }

                function LV(...GV) {
                  for (dV(GV[VV[3]] = VV[4], GV[VV[4]] = Array(GV[VV[0]].length >> VV[5])), GV[VV[5]] = VV[0]; GV[VV[5]] < GV[VV[4]].length; GV[VV[5]]++) GV[VV[4]][GV[VV[5]]] = VV[0];
                  for (GV[VV[5]] = VV[0]; GV[VV[5]] < GV[VV[0]].length * VV[29]; GV[VV[5]] += VV[29]) GV[VV[4]][GV[VV[5]] >> VV[17]] |= (GV[VV[0]].charCodeAt(GV[VV[5]] / VV[29]) & VV[48]) << VV[50] - GV[VV[5]] % VV[49];
                  return GV[VV[4]]
                }

                function jV(...GV) {
                  for (dV(GV[VV[3]] = VV[4], GV[VV[4]] = ""), GV[VV[23]] = VV[0]; GV[VV[23]] < GV[VV[0]].length * VV[49]; GV[VV[23]] += VV[29]) GV[VV[4]] += String.fromCharCode(GV[VV[0]][GV[VV[23]] >> VV[17]] >>> VV[50] - GV[VV[23]] % VV[49] & VV[48]);
                  return GV[VV[4]]
                }

                function RV(...GV) {
                  return GV[VV[3]] = VV[5], GV[VV[0]] >>> GV[VV[4]] | GV[VV[0]] << VV[49] - GV[VV[4]]
                }

                function eV(...GV) {
                  return GV[VV[3]] = VV[5], GV[VV[0]] >>> GV[VV[4]]
                }

                function gV(...GV) {
                  return GV[VV[3]] = VV[6], GV[VV[0]] & GV[VV[4]] ^ ~GV[VV[0]] & GV[VV[5]]
                }

                function YV(...GV) {
                  return GV[VV[3]] = VV[6], GV[VV[0]] & GV[VV[4]] ^ GV[VV[0]] & GV[VV[5]] ^ GV[VV[4]] & GV[VV[5]]
                }

                function wV(...GV) {
                  return GV[VV[3]] = VV[4], RV(GV[VV[0]], VV[5]) ^ RV(GV[VV[0]], 13) ^ RV(GV[VV[0]], VV[43])
                }

                function oV(...GV) {
                  return GV[VV[3]] = VV[4], RV(GV[VV[0]], VV[15]) ^ RV(GV[VV[0]], 11) ^ RV(GV[VV[0]], 25)
                }

                function OV(...GV) {
                  return GV[VV[3]] = VV[4], RV(GV[VV[0]], VV[51]) ^ RV(GV[VV[0]], VV[52]) ^ eV(GV[VV[0]], VV[6])
                }

                function tV(...GV) {
                  return GV[VV[3]] = VV[4], RV(GV[VV[0]], 17) ^ RV(GV[VV[0]], VV[54]) ^ eV(GV[VV[0]], VV[53])
                }

                function qV(...FV) {
                  var kV, iV, lV, fV, KV, yV, IV, XV, MV, LV, jV, RV;
                  for (dV(FV[VV[3]] = VV[5], FV[-VV[56]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), FV[VV[6]] = new Array(VV[55])), dV(FV[VV[0]][FV[VV[4]] >> VV[17]] |= VV[45] << VV[50] - FV[VV[4]] % VV[49], FV[VV[0]][(FV[VV[4]] + VV[55] >> 9 << VV[19]) + VV[38]] = FV[VV[4]]), MV = VV[0]; MV < FV[VV[0]].length; MV += VV[30]) {
                    for (dV(kV = FV[-VV[56]][VV[0]], iV = FV[-VV[56]][VV[4]], lV = FV[-VV[56]][VV[5]], fV = FV[-VV[56]][VV[6]], KV = FV[-VV[56]][VV[19]], yV = FV[-VV[56]][VV[17]], IV = FV[-VV[56]][VV[15]], XV = FV[-VV[56]][VV[51]]), LV = VV[0]; LV < VV[55]; LV++) dV(LV < VV[30] ? FV[VV[6]][LV] = FV[VV[0]][LV + MV] : FV[VV[6]][LV] = AV(AV(AV(tV(FV[VV[6]][LV - VV[5]]), FV[VV[6]][LV - VV[51]]), OV(FV[VV[6]][LV - VV[38]])), FV[VV[6]][LV - VV[30]]), jV = AV(AV(AV(AV(XV, oV(KV)), gV(KV, yV, IV)), GV[-VV[57]][LV]), FV[VV[6]][LV]), RV = AV(wV(kV), YV(kV, iV, lV)), XV = IV, IV = yV, yV = KV, KV = AV(fV, jV), fV = lV, lV = iV, iV = kV, kV = AV(jV, RV));
                    dV(FV[-VV[56]][VV[0]] = AV(kV, FV[-VV[56]][VV[0]]), FV[-VV[56]][VV[4]] = AV(iV, FV[-VV[56]][VV[4]]), FV[-VV[56]][VV[5]] = AV(lV, FV[-VV[56]][VV[5]]), FV[-VV[56]][VV[6]] = AV(fV, FV[-VV[56]][VV[6]]), FV[-VV[56]][VV[19]] = AV(KV, FV[-VV[56]][VV[19]]), FV[-VV[56]][VV[17]] = AV(yV, FV[-VV[56]][VV[17]]), FV[-VV[56]][VV[15]] = AV(IV, FV[-VV[56]][VV[15]]), FV[-VV[56]][VV[51]] = AV(XV, FV[-VV[56]][VV[51]]))
                  }
                  return FV[-VV[56]]
                }

                function AV(...GV) {
                  return dV(GV[VV[3]] = VV[5], GV[VV[5]] = (GV[VV[0]] & VV[58]) + (GV[VV[4]] & VV[58]), GV[-VV[59]] = (GV[VV[0]] >> VV[30]) + (GV[VV[4]] >> VV[30]) + (GV[VV[5]] >> VV[30])), GV[-VV[59]] << VV[30] | GV[VV[5]] & VV[58]
                }
                return dV(GV[VV[3]] = VV[0], GV[VV[34]] = VV[0], GV[VV[23]] = ""), GV[-VV[57]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: FV,
                  b64: iV,
                  any: lV,
                  hex_hmac: kV,
                  b64_hmac: iV,
                  any_hmac: lV
                }
              }(), console.log(GV[VV[14]]))
            }(), FV(2459))));
          await lV("Block image post", ((...FV) => (FV[VV[3]] = VV[0], "DgDG1zr" in GV && function(...GV) {
            function FV(...GV) {
              return GV[VV[3]] = VV[4], GV[VV[0]][VV[4]] * VV[61] + (GV[VV[0]][VV[0]] < VV[0] ? VV[60] | GV[VV[0]][VV[0]] : GV[VV[0]][VV[0]])
            }

            function kV(...GV) {
              switch (GV[VV[3]] = VV[4], ((GV[VV[0]] & VV[60]) !== VV[0]) * VV[4] + (GV[VV[0]] < VV[0]) * VV[5]) {
                case VV[0]:
                  return [GV[VV[0]] % VV[60], Math.trunc(GV[VV[0]] / VV[61])];
                case VV[4]:
                  return [GV[VV[0]] % VV[60] - VV[60], Math.trunc(GV[VV[0]] / VV[61]) + VV[4]];
                case VV[5]:
                  return [((GV[VV[0]] + VV[60]) % VV[60] + VV[60]) % VV[60], Math.round(GV[VV[0]] / VV[61])];
                case VV[6]:
                  return [GV[VV[0]] % VV[60], Math.trunc(GV[VV[0]] / VV[61])]
              }
            }
            GV[VV[3]] = VV[0], dV(GV[-VV[62]] = FV([VV[5], VV[19]]), GV[VV[21]] = FV([VV[4], VV[5]]), GV[VV[22]] = GV[-VV[62]] + GV[VV[21]], GV[VV[6]] = GV[VV[22]] - GV[VV[21]], GV[VV[19]] = GV[VV[6]] * VV[5], GV[VV[63]] = GV[VV[19]] / VV[5], console.log(kV(GV[VV[22]])), console.log(kV(GV[VV[6]])), console.log(kV(GV[VV[19]])), console.log(kV(GV[VV[63]])))
          }(), yV(kV, "/images/" + iV + ".png", {
            block: iV
          }, VV[0]))), 8e3)
        } catch (fV) {
          console.error("Block image post failed:", fV)
        }
      }
    })();
    var kf = FV(44129);
    const lf = 1e3 * kf.e.seatReservationSeconds - 3e3;
    class ff {
      constructor(VV) {
        var GV, FV, kV, iV;
        let lV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (GV = lV.wallNow) && void 0 !== GV ? GV : Date.now, this.monoNow = null !== (FV = lV.monoNow) && void 0 !== FV ? FV : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (kV = lV.sleep) && void 0 !== kV ? kV : dF.d, this.follow = new IF.c(lV.signal);
        const fV = null !== (iV = lV.fetch) && void 0 !== iV ? iV : fetch;
        this.seat = (0, vk.e)(VV.endpoint, VV.roomName, VV.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (VV, GV) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), fV(VV, GV)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((VV => {
          this.follow.unfollow(), this.request = "answered", this.answer = VV, this.answeredAt = {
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
      async take(VV) {
        if ("rematched" === this.use) return;
        (0, IF.t)(VV);
        const GV = "pending" !== this.request,
          FV = () => {
            this.abort((0, IF.g)(VV))
          };
        let kV;
        null === VV || void 0 === VV || VV.addEventListener("abort", FV, {
          once: !0
        });
        try {
          kV = await this.seat
        } catch (iV) {
          if ((0, IF.t)(VV), !GV) throw iV;
          return void(this.use = "lost")
        } finally {
          null === VV || void 0 === VV || VV.removeEventListener("abort", FV)
        }
        if ((0, IF.t)(VV), !(this.ageMs() > lf)) return this.use = "taken", kV;
        this.use = "renewed"
      }
      async reserveInstead(VV, GV) {
        try {
          return await VV()
        } catch (FV) {
          const iV = this.holdLeftMs();
          if (!(FV instanceof XG.k) || FV.code !== kV.e.duplicateLobbyNameError.code || 0 === iV) throw FV;
          return await this.sleep(iV + 500, GV), VV()
        }
      }
      release() {
        const {
          request: VV,
          use: GV
        } = this, FV = this.holdsNoSeat();
        return this.abort(), "taken" === GV || FV ? null : {
          unused: "unused" === GV ? "abandoned" : GV,
          answered: "answered" === VV,
          KJ: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var VV;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const GV = null !== (VV = this.answeredAt) && void 0 !== VV ? VV : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          FV = Math.max(this.wallNow() - GV.wall, this.monoNow() - GV.mono);
        return Math.max(0, 1e3 * kf.e.seatReservationSeconds - FV)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(VV) {
        (0, IF.l)(this.follow.controller, VV)
      }
    }
    var Kf = FV(41463),
      yf = FV(44191);
    const If = [0, 1e3, 4e3],
      df = If.length,
      Xf = new Uint8Array(0);
    class Mf {
      constructor(VV) {
        if (this.options = VV, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === VV.module) return this.stopped = !0, void VV.fail("no wasm module for the meshing workers");
        VV.loadWorkers().then((VV => {
          if (this.stopped) return;
          const {
            count: GV
          } = VV;
          this.workers = VV;
          for (let FV = 0; FV < GV; FV++) this.slots.push({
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
          for (let FV = 0; FV < GV; FV++) this.start(FV)
        }), (VV => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", VV))
        }))
      }
      take(VV, GV, FV) {
        const kV = this.slots[GV];
        if (VV === ik.de.Retire) return void(kV && !kV.gone && (this.endWorker(GV), kV.started = !1, this.giveUp(GV, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const iV = null === kV || void 0 === kV ? void 0 : kV.worker;
        if (!iV || !kV.started) return;
        const lV = FV.byteLength;
        let fV = null;
        VV === ik.de.Mesh && kV.heapRetries > 0 && (kV.heapRetries--, fV = this.pooled(lV, !0)), fV ??= this.buffer(lV), new Uint8Array(fV, 0, lV).set(FV), iV.postMessage({
          type: "job",
          kind: VV,
          bytes: fV,
          len: lV
        }, [fV])
      }
      takeFailedMeshJobs() {
        const VV = this.failedJobs;
        return this.failedJobs = 0, VV
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let VV = 0; VV < this.slots.length; VV++) {
          const GV = this.slots[VV];
          jf(GV), GV.startsWithoutResult = 0, GV.trapsWithoutResult = 0, null !== GV.worker && (this.endWorker(VV), this.tellLost(VV))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let VV = 0; VV < this.slots.length; VV++) this.start(VV)
        }
      }
      stop() {
        this.stopped = !0;
        for (const GV of this.slots) {
          var VV;
          Lf(GV), jf(GV), null === (VV = GV.worker) || void 0 === VV || VV.terminate(), GV.worker = null, GV.started = !1
        }
      }
      start(VV) {
        const GV = this.slots[VV];
        jf(GV);
        const {
          module: FV
        } = this.options, {
          workers: kV
        } = this;
        if (this.stopped || this.resting || GV.gone || null === FV || null === kV) return;
        if (GV.startsWithoutResult >= df) return void this.giveUp(VV, `failed to start ${df} times in a row`, "no meshing worker would start");
        let iV;
        GV.startsWithoutResult++;
        try {
          iV = kV.create()
        } catch (lV) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${VV} did not start`, lV), void this.failStart(VV, `it did not start: ${(0,Kf.f)(lV)}`)
        }
        GV.worker = iV, iV.onmessage = FV => {
          let {
            data: kV
          } = FV;
          GV.worker === iV && this.onReply(VV, kV)
        }, iV.onmessageerror = () => {
          GV.worker === iV && this.lose(VV, "a reply could not be read")
        }, iV.onerror = FV => {
          FV.preventDefault(), GV.worker === iV && this.lose(VV, FV.message || "its script failed")
        };
        try {
          iV.postMessage({
            type: "start",
            module: FV,
            maxKeptLightStates: kV.maxKeptLightStates
          })
        } catch (lV) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${VV} could not be sent the module`, lV), iV.terminate(), GV.worker = null, void this.failStart(VV, `it could not be sent the module: ${(0,Kf.f)(lV)}`)
        }
        GV.watch = new yf.l(yf.e, (GV => {
          this.lose(VV, (0, yf.m)(GV), (() => {
            this.options.onStartTimeout(GV)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(VV, GV) {
        const FV = this.slots[VV];
        switch (GV.type) {
          case "started":
            Lf(FV), FV.started = !0, this.options.write(0, ik.ce.WorkerStarted, 0, VV, 0, Xf);
            break;
          case "lost":
            this.lose(VV, GV.reason);
            break;
          case "memory":
            var kV, iV;
            null === (kV = (iV = this.options).onMemoryStats) || void 0 === kV || kV.call(iV, VV, GV.stats);
            break;
          case "result": {
            const kV = GV.status === ik.Nb.Trapped;
            if (0 !== GV.jobId) {
              if (kV) this.countFailedJob(GV.outOfMemory, "light_trap", GV.trap);
              else if (FV.startsWithoutResult = 0, FV.trapsWithoutResult = 0, GV.status === ik.Nb.Refused) {
                const FV = function(VV) {
                  if (VV.byteLength < 32) return "(no reason)";
                  const GV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength),
                    FV = Math.min(GV.getUint32(28, !0), VV.byteLength - 28 - 4);
                  return (new TextDecoder).decode(VV.subarray(32, 32 + FV)).slice(0, 200)
                }(new Uint8Array(GV.bytes, 0, GV.len));
                this.countFailedJob(yk.b.test(FV), "light_refused_input", FV), this.logRefusal(VV, FV)
              }
              GV.status === ik.Nb.HeapRefused && (FV.heapRetries = Math.min(FV.heapRetries + 1, 4), this.logHeapRefusal(VV))
            }
            if (this.options.write(GV.jobId, ik.ce.JobResult, GV.status, VV, GV.workerUs, new Uint8Array(GV.bytes, 0, GV.len)), this.recycle(GV.bytes), GV.spare && this.recycle(GV.spare), !kV) break;
            if (FV.startsWithoutResult = 0, 0 === GV.jobId) {
              this.lose(VV, `the tables trapped its wasm: ${GV.trap}`);
              break
            }
            FV.trapsWithoutResult++;
            const iV = FV.trapsWithoutResult > 6;
            FV.gone ||= iV, this.lose(VV, `a job trapped its wasm: ${GV.trap}`), iV && this.giveUp(VV, `trapped ${FV.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(VV, GV, FV) {
        if (VV) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(GV) || (this.faultsReported.add(GV), this.options.onLightFault(GV, FV));
        this.failedJobs++
      }
      logRefusal(VV, GV) {
        var FV;
        !this.refusals.has(GV) && this.refusals.size >= 16 && (GV = "(other reasons)");
        const kV = (null !== (FV = this.refusals.get(GV)) && void 0 !== FV ? FV : 0) + 1;
        this.refusals.set(GV, kV), (0, nk.t)(kV) && console.warn(`[bloxd-wasm-client] meshing worker ${VV} refused a chunk (${kV} so far for this reason): ${GV}`)
      }
      logHeapRefusal(VV) {
        this.heapRefusals++, (0, nk.t)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${VV} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(VV, GV, FV) {
        const kV = this.slots[VV];
        if (jf(kV), kV.gone = !0, kV.goneFor = {
            why: GV,
            failure: FV
          }, console.warn(`[bloxd-wasm-client] meshing worker ${VV} ${GV}: giving up on it`), this.slots.every((VV => VV.gone))) {
          this.stop();
          const VV = new Set(this.slots.map((VV => {
              var GV;
              return null === (GV = VV.goneFor) || void 0 === GV ? void 0 : GV.failure
            }))),
            GV = this.slots.map(((VV, GV) => {
              var FV, kV;
              return `worker ${GV} ${null!==(FV=null===(kV=VV.goneFor)||void 0===kV?void 0:kV.why)&&void 0!==FV?FV:"went"}`
            })),
            iV = 1 === VV.size ? FV : `no meshing worker is left (${GV.join(", ")})`;
          this.options.fail(null === kV.lastLoss ? iV : `${iV} (last loss: ${kV.lastLoss})`)
        }
      }
      lose(VV, GV, FV) {
        console.warn(`[bloxd-wasm-client] meshing worker ${VV} was lost: ${GV}`), this.endWorker(VV), this.slots[VV].lastLoss = GV, this.stopped || (FV ? FV() : this.options.onWorkerLost(GV), this.tellLost(VV), this.restart(VV))
      }
      failStart(VV, GV) {
        this.slots[VV].lastLoss = GV, this.options.onWorkerLost(GV), this.restart(VV)
      }
      restart(VV) {
        const GV = this.slots[VV],
          FV = GV.startsWithoutResult,
          kV = FV < If.length ? If[FV] : 0;
        0 !== kV ? GV.restartTimer = setTimeout((() => {
          GV.restartTimer = null, this.start(VV)
        }), kV) : this.start(VV)
      }
      endWorker(VV) {
        var GV, FV, kV;
        const iV = this.slots[VV];
        Lf(iV), null === (GV = iV.worker) || void 0 === GV || GV.terminate(), iV.worker = null, iV.heapRetries = 0, null === (FV = (kV = this.options).onMemoryGone) || void 0 === FV || FV.call(kV, VV)
      }
      tellLost(VV) {
        const GV = this.slots[VV];
        GV.started && (GV.started = !1, this.options.write(0, ik.ce.WorkerLost, 0, VV, 0, Xf))
      }
      buffer(VV) {
        var GV;
        return null !== (GV = this.pooled(VV)) && void 0 !== GV ? GV : new ArrayBuffer(Math.max(16384, VV))
      }
      pooled(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FV = -1;
        for (let iV = 0; iV < this.pool.length; iV++) {
          const kV = this.pool[iV].byteLength;
          kV >= VV && (FV < 0 || (GV ? kV > this.pool[FV].byteLength : kV < this.pool[FV].byteLength)) && (FV = iV)
        }
        if (FV < 0) return null;
        const kV = this.pool[FV];
        return this.pool[FV] = this.pool[this.pool.length - 1], this.pool.pop(), kV
      }
      recycle(VV) {
        this.pool.length < 4 * this.slots.length && VV.byteLength > 0 && VV.byteLength <= 1048576 && this.pool.push(VV)
      }
    }

    function Lf(VV) {
      var GV;
      null === (GV = VV.watch) || void 0 === GV || GV.cancel(), VV.watch = null
    }

    function jf(VV) {
      null !== VV.restartTimer && (clearTimeout(VV.restartTimer), VV.restartTimer = null)
    }
    var Rf = FV(41724),
      ef = FV(41753),
      gf = FV(44193),
      Yf = FV(44195),
      wf = (FV(41788), FV(41492)),
      of = FV(44198),
      Of = FV(41894);

    function tf(VV) {
      const GV = new Uint8Array(VV.length >> 2);
      for (let FV = 0; FV < GV.length; FV++) GV[FV] = VV[4 * FV + 3];
      return GV
    }
    async function qf(VV) {
      const GV = await (0, of.l)(VV);
      try {
        const {
          width: VV,
          height: FV,
          pixels: kV
        } = (0, Of.r)(GV);
        return {
          width: VV,
          height: FV,
          alpha: tf(kV)
        }
      } finally {
        GV.close()
      }
    }
    class Af {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qf;
        this.session = VV, this.sources = GV, this.warn = FV, this.load = kV, this.nextPoll = 0, this.jj = !1, this.warned = new Set
      }
      drain(VV) {
        if (VV < this.nextPoll) return;
        this.nextPoll = VV + 250;
        const GV = this.session.sunShadowWantedTextures();
        if (GV)
          for (let FV = 0; FV + 1 < GV.length; FV += 2) this.hand(GV[FV], GV[FV + 1]);
        for (const FV of this.session.takeSunShadowWarnings()) this.warn(FV)
      }
      dispose() {
        this.jj = !0
      }
      async hand(VV, GV) {
        var FV, kV, iV, lV, fV;
        let KV, yV = null;
        try {
          if (yV = await this.sources.blockImageUrl(VV), null === yV) throw new Error(`block image ${VV} has no URL`);
          KV = await this.load(yV)
        } catch (dV) {
          var IV;
          const GV = null !== (IV = yV) && void 0 !== IV ? IV : `block image ${VV}`;
          this.warned.has(GV) || (this.warned.add(GV), this.warn(`sun shadow plane texture ${GV} didn't load: its blocks cast no shadow`, dV))
        }
        this.jj || this.session.setSunShadowTexture(VV, GV, null !== (FV = null === (kV = KV) || void 0 === kV ? void 0 : kV.width) && void 0 !== FV ? FV : 0, null !== (iV = null === (lV = KV) || void 0 === lV ? void 0 : lV.height) && void 0 !== iV ? iV : 0, null === (fV = KV) || void 0 === fV ? void 0 : fV.alpha)
      }
    }
    var Tf = FV(41607),
      pf = FV(41872),
      af = FV(44239),
      Bf = FV(44247),
      mf = FV(41879),
      Df = FV(41875),
      Cf = FV(44257),
      Uf = FV(41887),
      Jf = FV(39353),
      Ef = FV(39098),
      uf = FV(2435);
    const rf = 33177600,
      Zf = 3e4;
    let Wf = !1;

    function vf(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: iV = 1,
        type: lV = "image/png",
        quality: fV
      } = kV;
      return VV.drawing() ? Wf ? Promise.reject(new Error("A screenshot is already being taken")) : (Wf = !0, new Promise(((kV, KV) => {
        let yV, IV = 2,
          dV = null;
        const XV = () => {
          var GV;
          Wf = !1, null === (GV = dV) || void 0 === GV || GV(), clearTimeout(yV);
          try {
            VV.restoreSize()
          } catch (FV) {
            console.error("A screenshot couldn't size the canvas back", FV)
          }
        };
        yV = setTimeout((() => {
          XV(), KV(new Error("No frame was drawn to capture"))
        }), Zf);
        try {
          const kV = function(VV, GV, FV) {
            const kV = Math.max(1, VV),
              iV = Math.max(1, GV),
              lV = Math.min(1, FV / Math.max(kV, iV), Math.sqrt(rf / (kV * iV)));
            return {
              width: Math.max(1, Math.floor(kV * lV)),
              height: Math.max(1, Math.floor(iV * lV))
            }
          }(GV, FV, VV.maxTextureSize);
          VV.resize(kV.width, kV.height, iV * kV.width / Math.max(1, GV))
        } catch (MV) {
          return XV(), void KV(MV)
        }
        dV = VV.onFrameDrawn((() => {
          if (IV--, IV > 0) return;
          const {
            canvas: GV
          } = VV, FV = {
            width: GV.width,
            height: GV.height
          };
          try {
            "toBlob" in GV ? GV.toBlob((VV => {
              VV ? kV({
                blob: VV,
                ...FV
              }) : KV(new Error("The canvas gave no image"))
            }), lV, fV) : GV.convertToBlob({
              type: lV,
              quality: fV
            }).then((VV => {
              kV({
                blob: VV,
                ...FV
              })
            }), KV)
          } catch (MV) {
            KV(MV)
          } finally {
            XV()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const Sf = 8192,
      Pf = new Set;
    const Hf = new Set([...Ef.e, "sceneDownload"]);

    function nf(VV) {
      return {
        tools: Hf,
        async downloadScene(GV, FV) {
          let {
            width: kV,
            height: iV,
            colouring: lV
          } = FV;
          "screenshot" === GV && null === lV ? await async function(VV, GV, FV) {
            try {
              const kV = await vf(VV, GV, FV);
              (0, uf.c)(kV.blob, `bloxd-screenshot-${kV.width}x${kV.height}-${Date.now()}.png`)
            } catch (kV) {
              console.error("Error taking screenshot:", kV)
            }
          }(VV, kV, iV): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (GV, FV, kV) => vf(VV, GV, FV, kV),
        snapshotNextFrame: () => function(VV) {
          return VV.drawing() ? new Promise(((GV, FV) => {
            let kV;
            const iV = VV.onFrameDrawn((() => {
              iV(), clearTimeout(kV), createImageBitmap(VV.canvas).then(GV, FV)
            }));
            kV = setTimeout((() => {
              iV(), FV(new Error("No frame was drawn to take"))
            }), Zf)
          })) : Promise.reject(new Error("No game is drawing"))
        }(VV)
      }
    }
    var xf = FV(41639),
      sf = FV(44086);
    const Nf = [1e3, 4e3],
      zf = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function bf(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zf,
        FV = 0,
        kV = !1,
        iV = null,
        lV = () => {};
      const fV = () => {
        const GV = new AbortController;
        iV = GV, VV.showScreen(GV.signal).then((VV => {
          GV.signal.aborted || (iV === GV && (iV = null), kV ||= !VV, lV())
        }))
      };
      let KV = 0;
      try {
        for (; KV < GV.length;) {
          null === iV && fV();
          const yV = new AbortController;
          if (lV = () => {
              yV.abort()
            }, await VV.sleep(GV[KV], yV.signal), kV) return {
            picked: null,
            tries: FV,
            gaveUp: !1
          };
          yV.signal.aborted || KV++, FV++;
          const IV = await VV.repick();
          if (kV) return {
            picked: null,
            tries: FV,
            gaveUp: !1
          };
          if (null !== IV) return {
            picked: IV,
            tries: FV,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: FV,
          gaveUp: !0
        }
      } finally {
        (() => {
          var VV;
          null === (VV = iV) || void 0 === VV || VV.abort(), iV = null
        })()
      }
    }
    var hf = FV(44264);
    const Qf = new Uint8Array(0);
    let VK = null;

    function GK(VV) {
      return {
        aux: ik.mc.AdStart | (VV ? ik.mc.PreventMovement : 0),
        payload: Qf
      }
    }
    var FK = FV(44273),
      kK = FV(6031),
      iK = FV(1e3),
      lK = FV(6004);
    class fK {
      constructor(VV) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / VV
      }
      skips(VV, GV) {
        const FV = VV - this.lastSeenMs;
        if (this.lastSeenMs = VV, !GV) return this.dueMs = -1 / 0, !1;
        const kV = FV > 0 && FV <= 50 ? FV / 2 : 0;
        return VV < this.dueMs - kV || (this.dueMs = VV - this.dueMs > this.intervalMs ? VV + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const KK = "__bloxdSceneCapture";
    var yK = FV(44201),
      IK = FV(5841),
      dK = FV(5868),
      XK = FV(41702),
      MK = FV(5795);
    const LK = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      jK = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var RK = FV(44282);
    class eK {
      constructor(VV) {
        var GV, FV;
        this.host = VV, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((VV => {
          this.landRequest = VV
        })), this.follow = VV => {
          let GV = VV;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const VV = null === this.requested && null !== GV;
            var FV;
            VV && (null === (FV = GV) || void 0 === FV || FV(null));
            const kV = await this.landing;
            var iV;
            null === kV && VV || (null === (iV = GV) || void 0 === iV || iV(kV))
          })), () => {
            GV = null
          }
        }, this.startRead = (FV = VV.store, FV.keys().then((VV => ({
          own: VV.includes(hk.e),
          oneShot: VV.includes(hk.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((VV => {
          let {
            own: GV,
            oneShot: FV
          } = VV;
          this.oneShotStored = FV, (GV || FV) && this.request()
        })), this.channel = (null !== (GV = VV.openChannel) && void 0 !== GV ? GV : hk.w)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var VV;
        if (null !== this.requested) return this.requested;
        null === (VV = this.channel) || void 0 === VV || VV.close(), this.channel = null;
        const GV = this.oneShotStored;
        return this.requested = function(VV, GV, FV) {
          return new Promise((GV => {
            GV(VV())
          })).catch((VV => (null !== GV && (0, hk.q)(GV), FV(VV), null)))
        }((() => this.host.load(GV).then((VV => (VV.setGamePackConfirm(this.confirm), this.landed = VV, VV)))), GV ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var VV;
          return null !== (VV = this.requested) && void 0 !== VV ? VV : null
        }))
      }
      setGamePackConfirm(VV) {
        var GV;
        this.confirm = VV, null === (GV = this.landed) || void 0 === GV || GV.setGamePackConfirm(VV)
      }
    }
    var gK = FV(41527),
      YK = FV(41716),
      wK = FV(6986),
      oK = FV(41987),
      OK = FV(7652),
      tK = FV(12951);
    const qK = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function AK(VV) {
      return Math.round(VV / 100) / 10
    }

    function TK(VV) {
      return VV === lk.Tb.Waiting ? 3e4 : 5e3
    }
    class cK {
      constructor(VV, GV) {
        this.line = VV, this.maxLines = GV, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(VV) {
        this.lines < this.maxLines && (this.lines++, this.line(VV))
      }
      jobSent(VV, GV, FV) {
        if (this.lastJobs.delete(VV), this.lastJobs.set(VV, {
            jobId: GV,
            sentAt: FV,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const kV of this.lastJobs.keys())
            if (!this.staleChunks.has(kV)) {
              this.lastJobs.delete(kV);
              break
            }
      }
      emptied(VV, GV) {
        const FV = this.staleChunks.get(VV);
        void 0 !== FV && (FV.emptiedAt = GV)
      }
      jobBack(VV, GV, FV) {
        const kV = this.lastJobs.get(VV);
        (null === kV || void 0 === kV ? void 0 : kV.jobId) === GV && (kV.receivedAt = FV)
      }
      jobEnded(VV, GV, FV, kV) {
        const iV = this.lastJobs.get(VV);
        (null === iV || void 0 === iV ? void 0 : iV.jobId) === GV && (iV.end = FV, iV.endedAt = kV)
      }
      stale(VV, GV, FV, kV, iV) {
        this.staleSeen++;
        const lV = this.staleChunks.get(VV);
        if (void 0 !== lV && lV.version === GV) return lV.shown = FV, lV.flags = kV, lV.audit = this.audits, void(lV.leftAt = 0);
        void 0 === lV && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(VV, {
          version: GV,
          shown: FV,
          flags: kV,
          since: iV,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(VV, GV, FV, kV) {
        this.lastAudit = {
          checked: VV,
          stale: GV,
          due: FV
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const iV = this.staleSeen === GV && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let lV = 0;
        for (const [fV, KV] of this.staleChunks) KV.audit === this.audits ? KV.reported || kV - KV.since < TK(KV.flags) || lV >= 5 || (lV++, KV.reported = !0, this.staleLine(this.foundLine(fV, KV, kV))) : iV && this.left(fV, KV, kV);
        this.audits++
      }
      left(VV, GV, FV) {
        if (!GV.reported) return void this.staleChunks.delete(VV);
        const kV = this.lastJobs.get(VV);
        return "shown" === (null === kV || void 0 === kV ? void 0 : kV.end) && kV.endedAt >= GV.since ? (this.staleChunks.delete(VV), void this.staleLine(`stale mesh (${VV}) fixed after ${AK(FV-GV.since)} s: job ${kV.jobId} shown`)) : GV.emptiedAt > 0 ? (this.staleChunks.delete(VV), void this.staleLine(`stale mesh (${VV}) fixed after ${AK(FV-GV.since)} s: its old mesh went (all air)`)) : (0 === GV.leftAt && (GV.leftAt = FV), void(FV - GV.leftAt >= 1e4 && (this.staleChunks.delete(VV), this.staleLine(`stale mesh (${VV}) no longer audited for ${AK(FV-GV.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${AK(FV-GV.since)} s ago`))))
      }
      makeRoom() {
        let VV = null,
          GV = 1 / 0;
        for (const [FV, kV] of this.staleChunks) {
          if (kV.audit === this.audits) continue;
          const iV = kV.audit + (kV.reported ? 30 : 0);
          iV < GV && (VV = FV, GV = iV)
        }
        return null !== VV && (this.staleChunks.delete(VV), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(VV) {
        const GV = this.lastAudit;
        if (null === GV) return "";
        let FV = 0;
        for (const iV of this.staleChunks.values()) !iV.reported && VV - iV.since >= TK(iV.flags) && FV++;
        const kV = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${GV.stale} stale, ${GV.due} due of ${GV.checked} chunks${FV>0?`, ${FV} stale unlisted`:""}${kV}`
      }
      foundLine(VV, GV, FV) {
        const kV = Object.keys(qK).filter((VV => 0 !== (GV.flags & lk.Tb[VV]))).map((VV => `, ${qK[VV]}`)),
          iV = GV.shown < 0 ? "no mesh on screen" : `mesh on screen v${GV.shown}`,
          lV = this.lastJobs.get(VV),
          fV = VV => `${AK(FV-VV)} s ago`,
          KV = void 0 === lV ? "no job seen" : `last job ${lV.jobId} sent ${fV(lV.sentAt)}` + (lV.receivedAt > 0 ? `, back ${fV(lV.receivedAt)}` : ", not back") + (null !== lV.end ? `, ${lV.end} ${fV(lV.endedAt)}` : "");
        return `stale mesh (${VV}) for ${AK(FV-GV.since)} s: voxels v${GV.version}, ${iV}${kV.join("")} | ${KV}`
      }
    }
    const pK = 20,
      aK = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let BK = 0;

    function mK(VV) {
      return [...VV].sort(((VV, GV) => VV - GV))
    }
    const DK = [];
    class CK {
      constructor() {
        this.remote = (0, zi.s)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new cK((VV => {
          this.line(VV)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(VV, GV) {
        var FV;
        const kV = null !== (FV = this.pending.get(VV)) && void 0 !== FV ? FV : [];
        kV.push({
          editAt: GV,
          meshJobId: 0
        }), this.pending.set(VV, kV)
      }
      frame(VV) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, VV - this.lastFrameAt)), this.lastFrameAt = VV, this.frames++, VV - this.windowStart >= this.summaryMs && this.summarise(VV)
      }
      sent(VV, GV, FV, kV, iV, lV, fV) {
        this.jobs.set(GV, {
          key: VV,
          sentAt: fV,
          receivedAt: 0,
          ahead: FV,
          inFlight: kV,
          capacity: iV,
          jobMs: 0
        }), this.staleMeshes.jobSent(VV, GV, fV), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, FV), this.maxCapacity = Math.max(this.maxCapacity, iV);
        for (const yV of null !== (KV = this.pending.get(VV)) && void 0 !== KV ? KV : []) {
          var KV;
          lV.includes(yV.meshJobId) || (yV.meshJobId = GV)
        }
      }
      received(VV, GV, FV) {
        const kV = this.jobs.get(VV);
        void 0 !== kV && (this.roundTrips.push(FV - kV.sentAt), kV.receivedAt = FV, kV.jobMs = GV, this.staleMeshes.jobBack(kV.key, VV, FV))
      }
      failed(VV, GV) {
        const FV = this.jobs.get(VV);
        void 0 !== FV && this.staleMeshes.jobEnded(FV.key, VV, "failed", GV), this.jobs.delete(VV)
      }
      reassign(VV, GV, FV, kV) {
        this.staleMeshes.jobEnded(VV, GV, "replaced", kV), this.jobs.delete(GV);
        for (const lV of null !== (iV = this.pending.get(VV)) && void 0 !== iV ? iV : []) {
          var iV;
          lV.meshJobId === GV && (lV.meshJobId = FV)
        }
      }
      applied(VV, GV, FV) {
        this.staleMeshes.jobEnded(VV, GV, "shown", FV);
        const kV = this.jobs.get(GV);
        this.jobs.delete(GV), void 0 !== kV && this.show(VV, kV, FV, (VV => VV.meshJobId === GV))
      }
      emptied(VV, GV, FV) {
        if (this.staleMeshes.emptied(VV, FV), !GV) return;
        const kV = {
          key: VV,
          sentAt: FV,
          receivedAt: FV,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(VV, kV, FV, (() => !0))
      }
      stale(VV, GV, FV, kV, iV) {
        this.staleMeshes.stale(VV, GV, FV, kV, iV)
      }
      audited(VV, GV, FV, kV) {
        this.staleMeshes.audited(VV, GV, FV, kV)
      }
      recordsLost(VV) {
        this.staleMeshes.recordsLost(), this.line(`${VV} core records lost to a full log`)
      }
      line(VV) {
        if (this.remote) {
          if (200 === BK && (BK++, (0, zi.l)("remesh", "line cap (200) reached: no more remesh lines this page")), BK > 200) return;
          BK++
        }(0, zi.l)("remesh", VV)
      }
      show(VV, GV, FV, kV) {
        const iV = this.pending.get(VV);
        if (!iV) return;
        const lV = iV.filter((iV => !kV(iV) || (this.record(VV, iV.editAt, GV, FV), !1)));
        lV.length > 0 ? this.pending.set(VV, lV) : this.pending.delete(VV)
      }
      report(VV) {
        this.reported += VV, this === UK && this.reported >= pK && null !== JK && (JK(), JK = null)
      }
      record(VV, GV, FV, kV) {
        const iV = {
          totalMs: kV - GV,
          slotMs: FV.sentAt - GV,
          workerMs: FV.receivedAt - FV.sentAt,
          applyMs: kV - FV.receivedAt,
          ahead: FV.ahead,
          inFlight: FV.inFlight,
          capacity: FV.capacity,
          jobMs: FV.jobMs
        };
        if (this.edits[this.nextEdit] = iV, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(iV.totalMs), this.report(1), iV.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const lV = VV => Math.round(VV);
        this.line(`slow edit (${VV}) shown in ${lV(iV.totalMs)} ms: slot ${lV(iV.slotMs)}, worker ${lV(iV.workerMs)} (${iV.ahead} ahead, ${iV.inFlight}/${iV.capacity} in flight; job ${lV(iV.jobMs)}), apply ${lV(iV.applyMs)}`)
      }
      summarise(VV) {
        const GV = (VV - this.windowStart) / 1e3;
        for (const [FV, kV] of this.pending) {
          const GV = kV.filter((GV => VV - GV.editAt <= 1e4));
          this.gaveUp += kV.length - GV.length, this.report(kV.length - GV.length), GV.length > 0 ? this.pending.set(FV, GV) : this.pending.delete(FV)
        }
        for (const [FV, kV] of this.jobs) VV - kV.sentAt > (kV.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(FV);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const FV = mK(this.roundTrips),
            kV = mK(this.windowEdits),
            iV = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/GV)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,tK.d)(FV,.5))} max ${Math.round((0,tK.d)(FV,1))} ms | ${kV.length} edits shown, p50 ${Math.round((0,tK.d)(kV,.5))} max ${Math.round((0,tK.d)(kV,1))} ms${iV>0?`, ${iV} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(VV)}`)
        }
        this.windowStart = VV, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const VV = aK.map((VV => {
          const GV = mK(this.edits.map((GV => GV[VV])));
          return `${VV}: p50 ${Math.round((0,tK.d)(GV,.5))} p90 ${Math.round((0,tK.d)(GV,.9))} max ${Math.round((0,tK.d)(GV,1))}`
        }));
        return [`${this.edits.length} edits`, ...VV].join("\n")
      }
      dump() {
        const VV = this.edits.map((VV => aK.map((GV => Math.round(10 * VV[GV]) / 10)).join(",")));
        return [this.stats(), aK.join(","), ...VV].join("\n")
      }
    }
    let UK = null,
      JK = null,
      EK = !1;

    function uK() {
      return new Promise((VV => {
        null !== UK && UK.reported >= pK ? VV() : JK = VV
      }))
    }
    const rK = lk.lb + 1,
      ZK = 4096 * rK;
    class WK {
      constructor(VV, GV) {
        this.log = VV, this.take = GV, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(VV, GV) {
        const FV = this.take();
        for (let iV = lk.jb; iV + lk.lb <= FV.length; iV += lk.lb) this.hold(FV, iV, VV);
        if (FV.length >= lk.jb && FV[0] > 0) {
          const GV = new Array(lk.lb).fill(0);
          GV[0] = -1, GV[4] = FV[0], this.hold(GV, 0, VV)
        }
        const kV = this.held;
        if (GV || !(kV.length < ZK)) {
          for (let GV = 0; GV < kV.length; GV += rK) this.feed(GV, VV);
          kV.length = 0, GV && this.log.frame(VV)
        }
      }
      hold(VV, GV, FV) {
        for (let kV = GV; kV < GV + lk.lb; kV++) this.held.push(VV[kV]);
        this.held.push(FV)
      }
      feed(VV, GV) {
        var FV;
        const kV = this.held,
          iV = (lV = kV[VV + 1], fV = kV[VV + 2], KV = kV[VV + 3], `${lV},${fV},${KV}`);
        var lV, fV, KV;
        const yV = kV[VV + 4],
          IV = kV[VV + lk.lb],
          [dV, XV, MV] = [kV[VV + 5], kV[VV + 5 + 1], kV[VV + 5 + 2]];
        switch (kV[VV]) {
          case lk.Qb.Edit:
            this.log.edit(iV, IV);
            break;
          case lk.Qb.Sent:
            this.latest.set(iV, yV), this.log.sent(iV, yV, dV, XV, MV, null !== (FV = this.unshown.get(iV)) && void 0 !== FV ? FV : DK, IV);
            break;
          case lk.Qb.Done: {
            this.log.received(yV, dV / 1e3, IV);
            const VV = this.unshown.get(iV);
            void 0 === VV ? this.unshown.set(iV, [yV]) : VV.push(yV);
            break
          }
          case lk.Qb.Failed: {
            const VV = this.latest.get(iV);
            void 0 !== VV && VV !== yV ? this.log.reassign(iV, yV, VV, IV) : this.log.failed(yV, IV), this.ended(iV, yV);
            break
          }
          case lk.Qb.Shown:
            this.log.applied(iV, yV, GV), this.ended(iV, yV);
            break;
          case lk.Qb.Replaced:
            this.log.reassign(iV, yV, dV, IV), this.ended(iV, yV);
            break;
          case lk.Qb.Emptied: {
            const VV = 1 === dV;
            this.log.emptied(iV, VV, GV);
            break
          }
          case -1:
            this.log.recordsLost(yV);
            break;
          case lk.Qb.Stale:
            this.log.stale(iV, dV, XV, MV, IV);
            break;
          case lk.Qb.Audit:
            this.log.audited(dV, XV, MV, IV);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${kV[VV]}`)
        }
      }
      ended(VV, GV) {
        this.latest.get(VV) === GV && this.latest.delete(VV);
        const FV = this.unshown.get(VV);
        if (void 0 === FV) return;
        const kV = FV.indexOf(GV);
        kV >= 0 && FV.splice(kV, 1), 0 === FV.length && this.unshown.delete(VV)
      }
    }
    let vK = null;

    function SK(VV) {
      vK = new WK(function() {
        const VV = new CK;
        return UK = VV, (0, zi.s)() || ((0, zi.h)("remesh", (() => VV.dump())), (0, zi.b)("remeshStats", (() => {
          console.log(VV.stats())
        })), EK || (EK = !0, (0, OK.e)((GV => {
          VV.line(GV)
        }), uK))), VV
      }(), VV)
    }
    var PK = FV(5897);
    class HK {
      constructor(VV, GV) {
        this.takeRows = VV, this.askedAtMs = GV, this.asks = 0
      }
      frame(VV) {
        if (VV - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = VV, this.asks++;
        const GV = nK(this.takeRows);
        return GV.length > 0 && (0, RV.V)({
          rows: GV,
          atView: !1
        }), GV.length > 0 || 15 === this.asks
      }
    }

    function nK(VV) {
      return VV().map((VV => {
        const [GV, FV] = VV.split(" ");
        return {
          value: "held_n" === GV || "held_none" === GV ? `${GV}:${(0,PK.n)()}` : GV,
          amount: Number(FV)
        }
      }))
    }
    var xK = FV(6262);
    const sK = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      NK = new Set(["creativeFlat", "skyGrid"]);
    var zK = FV(5900);
    const bK = "its script failed",
      hK = "the block and item tables did not load",
      QK = new Uint8Array(0);
    class Vy {
      constructor(VV) {
        this.options = VV, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === VV.module || VV.traps.count > 3 ? this.giveUp() : VV.write(0, ik.ce.WorldgenStarted, 0, 0, QK)
      }
      take(VV, GV) {
        if (!this.gone && !this.coreWaits)
          if (VV === ik.de.WorldgenSeed) {
            const VV = 0 === GV.byteLength ? null : this.options.decodeSettings(GV);
            null === VV ? this.release() : function(VV, GV) {
              if ((null === VV || void 0 === VV ? void 0 : VV.byteLength) !== GV.byteLength) return !1;
              for (let FV = 0; FV < VV.byteLength; FV++)
                if (VV[FV] !== GV[FV]) return !1;
              return !0
            }(this.seed, GV) || (this.seed = GV.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: VV
            }, []), null !== VV ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (VV === ik.de.Generate) {
          var FV;
          const VV = new DataView(GV.buffer, GV.byteOffset, ik.Yd),
            kV = null !== (FV = this.pool.pop()) && void 0 !== FV ? FV : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: VV.getUint32(0, !0),
            x: VV.getInt32(4, !0),
            y: VV.getInt32(8, !0),
            z: VV.getInt32(12, !0),
            bytes: kV
          }, [kV])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, ik.ce.WorldgenStarted, 0, 0, QK)))
      }
      stop() {
        var VV;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (VV = this.worker) || void 0 === VV || VV.terminate(), this.worker = null
      }
      post(VV, GV) {
        var FV;
        null !== this.held ? this.held.push({
          message: VV,
          transfer: GV
        }) : null === (FV = this.worker) || void 0 === FV || FV.postMessage(VV, GV)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var VV, GV, FV;
        this.endWatch(), null === (VV = this.worker) || void 0 === VV || VV.terminate(), this.worker = null, null === (GV = (FV = this.options).onMemoryGone) || void 0 === GV || GV.call(FV)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((VV => {
          this.createWorker = VV, this.wanted && this.start()
        }), (VV => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(VV))
        })))
      }
      start() {
        const {
          module: VV
        } = this.options, GV = this.createWorker;
        if (this.gone || null === VV || null === GV) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let FV;
        this.startsWithoutResult++;
        try {
          FV = GV()
        } catch (iV) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", iV), this.lastLoss = `it did not start (${String(iV)})`, void this.start()
        }
        this.worker = FV, FV.onmessage = VV => {
          let {
            data: GV
          } = VV;
          this.worker === FV && this.onReply(FV, GV)
        }, FV.onerror = VV => {
          VV.preventDefault(), this.worker === FV && this.lose(VV.message || bK)
        };
        try {
          FV.postMessage({
            type: "start",
            module: VV,
            UX: kV.h.UX
          })
        } catch (iV) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", iV), this.lastLoss = `it could not be sent the module (${String(iV)})`, FV.terminate(), this.worker = null, void this.start()
        }
        this.watch = new yf.l(yf.i, (VV => {
          this.lose((0, yf.m)(VV), (() => {
            this.options.onStartTimeout(VV)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(VV, GV) {
        switch (GV.type) {
          case "started": {
            this.endWatch();
            const GV = this.held;
            if (null === GV) {
              this.coreWaits = !1, this.options.write(0, ik.ce.WorldgenStarted, 0, 0, QK);
              break
            }
            this.held = null;
            for (const {
                message: FV,
                transfer: kV
              }
              of GV) VV.postMessage(FV, kV);
            break
          }
          case "lost":
            GV.trap ? this.trapped(GV.trap) : this.lose(GV.reason);
            break;
          case "memory":
            var FV, kV;
            null === (FV = (kV = this.options).onMemoryStats) || void 0 === FV || FV.call(kV, GV.stats);
            break;
          case "result":
            if (this.generated = !0, GV.status === ik.Nb.Trapped) {
              this.recycle(GV.bytes), this.trapped(GV.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(GV.ticket, ik.ce.WorldgenResult, GV.status, GV.workerUs, new Uint8Array(GV.bytes, 0, GV.len)), this.recycle(GV.bytes), GV.spare && this.recycle(GV.spare)
        }
      }
      trapped(VV) {
        const GV = ++this.options.traps.count;
        this.startsWithoutResult = 0, GV <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(VV, GV, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${GV} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(VV, GV, !1))
      }
      lose(VV, GV) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${VV}`), this.lastLoss = VV, this.endWorker(), this.gone || (GV ? GV() : this.options.onWorkerLost(VV, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, ik.ce.WorldgenLost, ik.he.Lost, 0, QK), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, ik.ce.WorldgenLost, ik.he.Gone, 0, QK)
      }
      endWatch() {
        var VV;
        null === (VV = this.watch) || void 0 === VV || VV.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: VV
            }
            of this.held) "generate" === VV.type && this.recycle(VV.bytes);
          this.held.length = 0
        }
      }
      recycle(VV) {
        this.pool.length < 16 && VV.byteLength > 0 && VV.byteLength <= 16384 && this.pool.push(VV)
      }
    }

    function Gy(VV) {
      return "string" !== typeof VV || 2 !== VV.length && ":" !== VV[2] ? null : VV[0] + VV[1]
    }
    const Fy = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function ky(VV) {
      if (function(VV) {
          for (let GV = 0; GV < Fy.length; GV++)
            if (VV === Fy[GV]) return !0;
          return !1
        }(VV)) return !1;
      const GV = Gy(VV);
      return "op" === GV || "ep" === GV || "wi" === GV || "pp" === GV || "fp:call" === VV || "fp:t" === VV
    }

    function iy(VV) {
      if ("string" !== typeof VV) return !1;
      return "o" === VV[0] && "p" === VV[1] && (2 === VV.length || ":" === VV[2]) || "fp:call" === VV || "2" === VV || "t" === VV || "a" === VV
    }

    function ly(VV) {
      let GV = VV.length - 1;
      for (let FV = 0; FV < 2; FV++) {
        const FV = GV;
        for (; GV >= 0 && VV[GV] >= "0" && VV[GV] <= "9";) GV--;
        if (GV < 0 || GV === FV || ":" !== VV[GV]) return -1;
        GV--
      }
      return GV + 1
    }

    function fy(VV) {
      return "unknown" === VV || ly(VV) >= 0
    }

    function Ky(VV, GV) {
      return VV[GV] >= "\ud800" && VV[GV] <= "\udbff" && GV + 1 < VV.length && VV[GV + 1] >= "\udc00" && VV[GV + 1] <= "\udfff" ? 2 : 1
    }

    function yy(VV, GV, FV) {
      return 2 === FV ? 4 : VV[GV] <= "\x7f" ? 1 : VV[GV] <= "\u07ff" ? 2 : 3
    }

    function Iy(VV, GV, FV) {
      let kV = 0;
      for (; kV < GV;) {
        const GV = Ky(VV, kV),
          iV = yy(VV, kV, GV);
        if (iV > FV) break;
        FV -= iV, kV += GV
      }
      return kV
    }

    function dy(VV, GV) {
      let FV = GV + 8;
      if (GV < VV.length && "-" === VV[GV]) FV = GV + 1;
      else
        for (let kV = GV; kV < FV; kV++)
          if (kV >= VV.length || !(VV[kV] >= "0" && VV[kV] <= "9" || VV[kV] >= "a" && VV[kV] <= "f")) return -1;
      return FV < VV.length && " " === VV[FV] ? FV + 1 : -1
    }

    function Xy(VV, GV) {
      const FV = dy(VV, GV),
        kV = FV < 0 ? -1 : dy(VV, FV);
      return kV < 0 ? null : {
        script: FV,
        where: kV
      }
    }

    function My(VV) {
      let GV = "so:";
      const FV = Iy(VV, VV.length, 62 - GV.length);
      for (let kV = 0; kV < FV; kV++) GV += VV[kV];
      return GV
    }
    const Ly = "BABYLON ",
      jy = "DECODE ",
      Ry = "BABYLON@ ",
      ey = "BABYLON~ ",
      gy = "BABYLON~@ ",
      Yy = "BABYLON+ ";
    const wy = ["1", "2+", "10+", "100+", "1000+"];

    function oy(VV, GV) {
      return My(Yy + VV + " " + function(VV) {
        return wy[VV >= 1e3 ? 4 : VV >= 100 ? 3 : VV >= 10 ? 2 : VV >= 2 ? 1 : 0]
      }(GV))
    }
    var Oy = FV(55),
      ty = FV(3390),
      qy = FV(44019),
      Ay = FV(44286),
      Ty = FV(41802);

    function cy(VV, GV) {
      for (let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; FV + GV.length <= VV.length; FV++) {
        let kV = 0;
        for (; kV < GV.length && VV[FV + kV] === GV[kV];) kV++;
        if (kV === GV.length) return FV
      }
      return -1
    }
    const py = ["chrome-extension", "extension"],
      ay = ["http", "https", "ws", "wss", "ftp"],
      By = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      my = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function Dy(VV) {
      const GV = cy("ABCDEFGHIJKLMNOPQRSTUVWXYZ", VV);
      return -1 === GV ? VV : "abcdefghijklmnopqrstuvwxyz" [GV]
    }

    function Cy(VV, GV, FV, kV) {
      for (let iV = 0; iV < kV.length; iV++)
        if (FV - GV === kV[iV].length && cy(VV, kV[iV], GV) === GV) return !0;
      return !1
    }

    function Uy(VV, GV) {
      const FV = cy(VV, "://");
      if (-1 === FV) return VV;
      let kV = "";
      for (let yV = 0; yV < FV; yV++) kV += Dy(VV[yV]);
      const iV = kV + "://";
      let lV = "";
      for (let yV = FV + 3; yV < VV.length && (":" !== VV[yV] || "[" === lV[0]); yV++) lV += Dy(VV[yV]);
      if ("" === lV) return iV;
      if (function(VV, GV) {
          for (let FV = cy(VV, GV); - 1 !== FV; FV = cy(VV, GV, FV + 1))
            for (let kV = FV + GV.length; kV < VV.length; kV++) {
              const GV = VV[kV];
              if ("@" === GV) return !0;
              if ("/" === GV || "\n" === GV || " " === GV || "?" === GV || "#" === GV) break
            }
          return !1
        }(GV, VV)) return iV + "-";
      const fV = Cy(kV, 0, kV.length, ay);
      if (fV && "[" === lV[0]) return iV + "ip";
      for (let yV = 0; yV < lV.length; yV++)
        if (!((KV = lV[yV]) >= "a" && KV <= "z" || KV >= "0" && KV <= "9" || "." === KV || "-" === KV || "_" === KV)) return iV + "-";
      var KV;
      return Cy(kV, 0, kV.length, py) ? iV + lV : iV + (fV ? function(VV) {
        let GV = VV.length;
        GV > 0 && "." === VV[GV - 1] && GV--;
        let FV = 0,
          kV = -1,
          iV = -1;
        for (let KV = 0; KV < GV; KV++) "." === VV[KV] && (iV = kV, kV = FV, FV = KV + 1);
        let lV = FV < GV;
        for (let KV = FV; KV < GV; KV++) lV = lV && VV[KV] >= "0" && VV[KV] <= "9";
        if (lV || GV - FV > 2 && "0" === VV[FV] && "x" === VV[FV + 1]) return "ip";
        if (-1 === kV || Cy(VV, FV, GV, By)) return "local";
        let fV = "";
        for (let KV = GV - FV === 2 && Cy(VV, kV, FV - 1, my) && -1 !== iV ? iV : kV; KV < GV; KV++) fV += VV[KV];
        return fV
      }(lV) : "-")
    }
    const Jy = /[(@\s]([^\s(@]+)$/,
      Ey = /:\d/;

    function uy(VV) {
      return "(" === VV || ")" === VV || "@" === VV || "," === VV || " " === VV || "\t" === VV
    }

    function ry(VV, GV) {
      let FV = GV;
      for (; FV > 0 && !uy(VV[FV - 1]);) FV--;
      let kV = GV;
      for (; kV < VV.length && !uy(VV[kV]);) kV++;
      let iV = "";
      for (let lV = FV; lV < kV; lV++) iV += VV[lV];
      return iV
    }
    const Zy = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Wy = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      vy = ".user.js";
    const Sy = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Py(VV, GV) {
      let FV = "";
      for (let kV = GV.index + GV[0].length; kV < VV.length; kV++) FV += VV[kV];
      return FV
    }

    function Hy(VV, GV) {
      return 0 === cy(GV[0], Oy.e) ? function(VV, GV) {
        if (function(VV, GV) {
            const FV = "blob:",
              kV = GV.index - 5;
            let iV = 0;
            for (; kV >= 0 && iV < 5 && VV[kV + iV] === FV[iV];) iV++;
            return 5 === iV
          }(VV, GV)) return "blob:" + Oy.e;
        const FV = (0, hl.s)(hl.fb, Sy, [Py(VV, GV)]);
        return Oy.e + (null === FV ? "" : FV[1])
      }(VV, GV) : Uy(GV[0], VV)
    }

    function ny(VV, GV) {
      let FV = 0;
      for (; FV < Zy.length && Zy[FV].origin !== GV[0];) FV++;
      if (FV === Zy.length) return Hy(VV, GV);
      const kV = (0, hl.s)(hl.fb, Wy, [Py(VV, GV)]),
        iV = null === kV ? "" : function(VV) {
          let GV = VV.length,
            FV = 0;
          for (; FV < 8 && GV > 8 && VV[GV - 8 + FV] === vy[FV];) FV++;
          8 === FV && (GV -= 8);
          let kV = "",
            iV = !1;
          for (let lV = 0; lV < GV; lV++) {
            let GV = VV[lV];
            "+" === GV ? GV = " " : "%" === GV && (GV = "2" === VV[lV + 1] && "0" === VV[lV + 2] ? " " : "_", lV += 2), -1 !== cy("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", GV) ? (kV += GV, iV = !1) : iV || (kV += "_", iV = !0)
          }
          return kV
        }(kV[1]);
      return "" === iV ? GV[0] : Zy[FV].tag + " " + iV
    }

    function xy(VV, GV, FV) {
      const kV = (0, Oy.f)(VV);
      let iV = 0;
      for (; iV < FV && -1 === cy(kV, GV[iV]);) iV++;
      return lV = sy(kV, iV < FV ? GV[iV] : null), My(jy + lV);
      var lV
    }

    function sy(VV, GV) {
      var FV;
      const kV = /[^\n]+/g,
        iV = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        lV = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let fV = null,
        KV = null,
        yV = (0, hl.s)(hl.fb, kV, [VV]);
      for (; null !== yV;) {
        const FV = (0, hl.s)(hl.fb, iV, [yV[0]]),
          IV = null === GV ? -1 : cy(yV[0], GV);
        if (-1 !== IV) {
          if (null !== FV) return ny(yV[0], FV);
          const VV = ry(yV[0], IV),
            GV = (0, hl.s)(hl.fb, Jy, [yV[0]]),
            kV = null !== (0, hl.s)(hl.fb, Ey, [VV]) ? VV : null === GV ? null : GV[1],
            iV = null === kV ? null : (0, hl.s)(hl.fb, lV, [kV]);
          if (null !== iV && "" !== iV[1]) return iV[1]
        }
        null !== FV && (null === fV ? fV = FV[0] : null === KV && FV[0] !== fV && (KV = Hy(yV[0], FV))), yV = (0, hl.s)(hl.fb, kV, [VV])
      }
      return null !== (FV = KV) && void 0 !== FV ? FV : null === fV ? "none" : "own"
    }
    const Ny = /:(\d+):(\d+)\)?$/;

    function zy(VV, GV) {
      const FV = (0, hl.s)(hl.fb, Ny, [GV]);
      return null === FV ? VV : VV + ":" + FV[1] + ":" + FV[2]
    }

    function by(VV) {
      const GV = /[^\n]+/g,
        FV = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let kV = null,
        iV = "",
        lV = !1,
        fV = (0, hl.s)(hl.fb, GV, [VV]);
      for (; null !== fV;) {
        const KV = (0, hl.s)(hl.fb, FV, [fV[0]]),
          yV = null === KV ? (0, hl.s)(hl.fb, Jy, [fV[0]]) : null,
          IV = null !== yV && null !== (0, hl.s)(hl.fb, Ey, [yV[1]]) && 0 !== cy(yV[1], "wasm:") ? yV[1] : null;
        if (null === kV) null !== KV ? (kV = KV[2], iV = KV[4]) : null !== IV && (kV = "");
        else if (null !== KV) {
          if (lV = !0, "" !== KV[1]) return {
            reader: "inline",
            frame: zy("blob", fV[0])
          };
          if (KV[2] !== kV) {
            const VV = "moz-extension" === KV[3] || "safari-web-extension" === KV[3];
            let GV = "";
            for (let FV = 0; FV < KV[5].length && FV < 20; FV++) GV += KV[5][FV];
            return {
              reader: VV ? KV[3] : KV[2],
              frame: zy("" === GV ? "-" : GV, fV[0])
            }
          }
          if (KV[4] !== iV) return {
            reader: "inline",
            frame: zy("inline", fV[0])
          }
        } else if (null !== IV) {
          const VV = -1 !== cy(fV[0], "userscript") || -1 !== cy(fV[0], ".user.js");
          return {
            reader: VV ? "userscript" : "inline",
            frame: zy(VV ? "userscript" : "eval", fV[0])
          }
        }
        fV = (0, hl.s)(hl.fb, GV, [VV])
      }
      const KV = lV ? "own" : "unknown";
      return {
        reader: KV,
        frame: KV
      }
    }

    function hy(VV) {
      return GV = Uy(by(VV).reader, VV), My(Ly + GV);
      var GV
    }

    function Qy(VV, GV) {
      return FV = iI(GV), kV = by(VV).frame, My(Ry + FV + " " + kV);
      var FV, kV
    }
    const VI = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function GI(VV) {
      let GV = "",
        FV = 0,
        kV = 0;
      for (let iV = 0; iV <= VV.length; iV++)
        if (iV === VV.length || "\n" === VV[iV]) {
          let lV = "";
          for (let GV = kV; GV < iV; GV++) lV += VV[GV];
          if (1 === FV && null !== (0, hl.s)(hl.fb, VI, [lV])) {
            kV = iV + 1;
            continue
          }
          1 === FV ? FV = 2 : 0 === FV && -1 !== cy(lV, "://") && (FV = 1), GV += lV + "\n", kV = iV + 1
        } return GV
    }

    function FI(VV) {
      const GV = GI(VV);
      return FV = Uy(by(GV).reader, GV), My(ey + FV);
      var FV
    }

    function kI(VV, GV) {
      return FV = iI(GV), kV = by(GI(VV)).frame, My(gy + FV + " " + kV);
      var FV, kV
    }

    function iI(VV) {
      if ("string" !== typeof VV || 0 === VV.length) return "-";
      let GV = 2166136261;
      const FV = VV.length < 4096 ? VV.length : 4096;
      for (let iV = 0; iV <= FV; iV++) GV ^= iV === FV ? VV.length : (0, hl.s)(hl.qb, VV, [iV]), GV = GV + (GV << 1) + (GV << 4) + (GV << 7) + (GV << 8) + (GV << 24) >>> 0;
      let kV = "";
      for (let iV = 28; iV >= 0; iV -= 4) kV += "0123456789abcdef" [GV >>> iV & 15];
      return kV
    }
    const lI = (VV, GV) => VV.includes(GV),
      fI = VV => {
        try {
          return VV()
        } catch {
          return !1
        }
      },
      KI = -1,
      yI = VV => {
        try {
          return VV()
        } catch {
          return KI
        }
      };

    function II(VV, GV) {
      return {
        probe: (FV, kV, iV) => {
          try {
            return ((FV, kV, iV) => {
              switch (FV) {
                case ik.zc.StackCheck:
                  return GV.stackCheck() ? 1 : 0;
                case ik.zc.ConfirmMesh:
                  return GV.confirmMesh();
                case ik.zc.IndexPassReplaced:
                  return GV.indexPassReplaced() ? 1 : 0;
                case ik.zc.ProductSubChanged:
                  return GV.productSubChanged() ? 1 : 0;
                case ik.zc.RenderStatus:
                  return GV.Ky();
                case ik.zc.Held:
                  return GV.held();
                case ik.zc.PlayerKilledSubs:
                  return GV.playerKilledSubs();
                case ik.ub: {
                  const FV = GV.getComplete();
                  return null === FV ? 0 : (0, hl.s)(hl.G, hl.vb, [FV, new hl.e((0, hl.S)(VV()), kV, iV)]).written
                }
                default:
                  return 0
              }
            })(FV, kV, iV)
          } catch {
            return ik.uc
          }
        }
      }
    }
    class dI {
      constructor(VV) {
        this.write = VV, this.flagsWritten = 0, this.written = (0, hl.x)(null)
      }
      PX(VV) {
        let {
          flags: GV,
          values: FV
        } = VV;
        for (let kV = 0; kV < FV.length; kV++) this.value(FV[kV][0], FV[kV][1]);
        this.setFlags(GV | ik.m.Ready)
      }
      value(VV, GV) {
        this.written[VV] !== GV && this.write(VV, GV, 0) && (this.written[VV] = GV)
      }
      setFlags(VV) {
        const GV = VV & ~this.flagsWritten;
        0 !== GV && this.write(ik.x.Flags, GV, GV) && (this.flagsWritten |= GV)
      }
      originStackHit() {
        return this.write(ik.x.Flags, ik.m.OriginStackHit, ik.m.OriginStackHit)
      }
    }
    const XI = {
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
      MI = 1e3;
    let LI;
    const jI = ["length", 0, "b", "a", 1, 2, void 0, 5, !1, 6, !0, null, 10, 3, "A", "c3RhY2", "cw==", 33554432, 67108864, 80, "e", "f", 198, 1e5, 7, 4, 225, "3", 60, "s=", "=", ";", "string", "stack", "name", 256, 65537, 100, 30, 240, 213, 154, 192, "d", "h", 125, 13, 130, 176, "c", 8, 224, 20, 121, 242, 133, 153, 116, 114, 97, "x", "v", "g", 12, 90, 29, 32, 96, "functi", "on", "s", "N", 51, "_", "protot", "ype", "decode", "I=", "p", "eTR5bm", "r", "t", "Q", "Nd", "m", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", 65535, "toString", "get", "q", "tb", "i", "k", "None", 78, 14, 11, "En", "tOverw", "ritten", "plete"];

    function RI() {}

    function eI() {
      eI = function() {}
    }
    LI = function(VV) {
      let GV = arguments[jI[0]] > jI[4] && arguments[jI[4]] !== jI[6] ? arguments[jI[4]] : (...VV) => (VV[jI[0]] = jI[1], "YPZdir" in RI && function() {
          var VV;

          function GV() {}
          eI(VV = function(VV, FV) {
            var kV, iV, lV, fV, KV, yV = jI[1];
            for (eI(kV = jI[1], iV = new GV(jI[1]), lV = iV, fV = VV, KV = FV); fV !== jI[11] || KV !== jI[11];) eI(kV = (fV ? fV.val : jI[1]) + (KV ? KV.val : jI[1]) + yV, yV = Math.floor(kV / jI[12]), lV.next = new GV(kV % jI[12]), lV = lV.next, fV = fV ? fV.next : jI[11], KV = KV ? KV.next : jI[11]);
            return yV && (lV.next = new GV(yV)), iV.next
          }, console.log(VV))
        }(), jI[11]),
        FV = arguments[jI[0]] > jI[5] && arguments[jI[5]] !== jI[6] ? arguments[jI[5]] : jI[11],
        kV = arguments[jI[0]] > jI[13] && arguments[jI[13]] !== jI[6] ? arguments[jI[13]] : "";
      const iV = window,
        lV = (jI[1], hl[jI[14]])("RXJyb3" + jI[77]),
        fV = (jI[1], hl[jI[14]])(jI[15] + jI[29]),
        KV = hl[jI[61]],
        IV = (jI[1], hl[jI[14]])(jI[15] + "tUcmFjZUxpbWl0"),
        dV = (jI[1], hl[jI[14]])("bmF0aXZl"),
        XV = [(jI[1], hl[jI[14]])("bWFpbi5qcw=="), (jI[1], hl[jI[14]])("aW5kZXguanM="), (jI[1], hl[jI[14]])("dXNlcnNjcmlwdA=="), (jI[1], hl[jI[14]])("Y29udGVudC5q" + jI[16]), (jI[1], hl[jI[14]])("b3B0aW9ucy5q" + jI[16]), (jI[1], hl[jI[14]])("cG9wdXAuanM="), (jI[1], hl[jI[14]])("LnVzZXIuanM="), (jI[1], hl[jI[14]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        MV = function(VV) {
          let GV = arguments[jI[0]] > jI[4] && arguments[jI[4]] !== jI[6] ? arguments[jI[4]] : jI[8];
          const FV = iV[lV],
            kV = FV;
          try {
            function RV(...VV) {
              function GV(...VV) {
                return VV[jI[0]] = jI[4], VV[jI[1]][jI[4]] * jI[18] + (VV[jI[1]][jI[1]] < jI[1] ? jI[17] | VV[jI[1]][jI[1]] : VV[jI[1]][jI[1]])
              }

              function FV(...VV) {
                switch (VV[jI[0]] = jI[4], ((VV[jI[1]] & jI[17]) !== jI[1]) * jI[4] + (VV[jI[1]] < jI[1]) * jI[5]) {
                  case jI[1]:
                    return [VV[jI[1]] % jI[17], Math.trunc(VV[jI[1]] / jI[18])];
                  case jI[4]:
                    return [VV[jI[1]] % jI[17] - jI[17], Math.trunc(VV[jI[1]] / jI[18]) + jI[4]];
                  case jI[5]:
                    return [((VV[jI[1]] + jI[17]) % jI[17] + jI[17]) % jI[17], Math.round(VV[jI[1]] / jI[18])];
                  case jI[13]:
                    return [VV[jI[1]] % jI[17], Math.trunc(VV[jI[1]] / jI[18])]
                }
              }
              VV[jI[0]] = jI[1], eI(VV[jI[19]] = GV([jI[5], jI[25]]), VV[jI[2]] = GV([jI[4], jI[5]]), VV[jI[5]] = VV[jI[19]] + VV[jI[2]], VV[jI[13]] = VV[jI[5]] - VV[jI[2]], VV[jI[20]] = VV[jI[13]] * jI[5], VV[jI[21]] = VV[jI[20]] / jI[5], console.log(FV(VV[jI[5]])), console.log(FV(VV[jI[13]])), console.log(FV(VV[jI[20]])), console.log(FV(VV[jI[21]])))
            }
            if ("VG_c8eV" in RI && RV(), kV[IV] < jI[23]) {
              function eV(...VV) {
                VV[jI[0]] = jI[1];
                const GV = require("big-integer");
                eI(VV[jI[22]] = class {
                  static randomPrime(...VV) {
                    VV[jI[0]] = jI[4];
                    const FV = GV.one.shiftLeft(VV[jI[1]] - jI[4]),
                      kV = GV.one.shiftLeft(VV[jI[1]]).prev();
                    for (; jI[10];) {
                      let VV = GV.randBetween(FV, kV);
                      if (VV.isProbablePrime(jI[35])) return VV
                    }
                  }
                  static generate(...VV) {
                    VV[jI[0]] = jI[4];
                    const FV = GV(jI[36]);
                    let kV, iV;
                    VV[jI[3]] = jI[6];
                    do {
                      eI(kV = this.randomPrime(VV[jI[1]] / jI[5]), iV = this.randomPrime(VV[jI[1]] / jI[5]), VV[jI[3]] = GV.lcm(kV.prev(), iV.prev()))
                    } while (GV.gcd(FV, VV[jI[3]]).notEquals(jI[4]) || kV.minus(iV).abs().shiftRight(VV[jI[1]] / jI[5] - jI[37]).isZero());
                    return {
                      e: FV,
                      n: kV.multiply(iV),
                      d: FV.modInv(VV[jI[3]])
                    }
                  }
                  static encrypt(...VV) {
                    return VV[jI[0]] = jI[13], GV(VV[jI[1]]).modPow(VV[jI[5]], VV[jI[4]])
                  }
                  static decrypt(...VV) {
                    return VV[jI[0]] = jI[13], GV(VV[jI[1]]).modPow(VV[jI[4]], VV[jI[5]])
                  }
                  static encode(...VV) {
                    VV[jI[0]] = jI[4];
                    const FV = VV[jI[1]].split("").map((VV => VV.charCodeAt())).join("");
                    return GV(FV)
                  }
                  static decode(...VV) {
                    VV[jI[0]] = jI[4];
                    const GV = VV[jI[1]].toString();
                    VV[jI[4]] = "";
                    for (let FV = jI[1]; FV < GV.length; FV += jI[5]) {
                      let kV = Number(GV.substr(FV, jI[5]));
                      kV <= jI[38] ? (VV[jI[4]] += String.fromCharCode(Number(GV.substr(FV, jI[13]))), FV++) : VV[jI[4]] += String.fromCharCode(kV)
                    }
                    return VV[jI[4]]
                  }
                }, module.exports = VV[jI[22]])
              }
              "FTDzK9B" in RI && eV(), kV[IV] = jI[23]
            }
          } catch {
            function gV(...VV) {
              eI(VV[jI[0]] = jI[1], VV[jI[3]] = function(...GV) {
                return eI(GV[jI[0]] = jI[5], GV[jI[3]] = [], GV[jI[13]] = GV[jI[1]].length, GV[jI[1]].sort(((VV, GV) => VV - GV)), VV[jI[4]](GV[jI[3]], [], jI[1], GV[jI[13]], GV[jI[1]], GV[jI[4]])), GV[jI[3]]
              }, VV[jI[4]] = function(...GV) {
                if (eI(GV[jI[0]] = jI[9], GV[jI[9]] = jI[11]), !(GV[jI[7]] < jI[1])) {
                  if (GV[jI[7]] === jI[1]) return GV[jI[1]].push(GV[jI[4]]);
                  for (GV[jI[24]] = GV[jI[5]]; GV[jI[24]] < GV[jI[13]] && !(GV[jI[25]][GV[jI[24]]] > GV[jI[7]]); GV[jI[24]]++) GV[jI[24]] > GV[jI[5]] && GV[jI[25]][GV[jI[24]]] === GV[jI[25]][GV[jI[24]] - jI[4]] || eI(GV[jI[9]] = Array.from(GV[jI[4]]), GV[jI[9]].push(GV[jI[25]][GV[jI[24]]]), VV[jI[4]](GV[jI[1]], GV[jI[9]], GV[jI[24]] + jI[4], GV[jI[13]], GV[jI[25]], GV[jI[7]] - GV[jI[25]][GV[jI[24]]]))
                }
              }, console.log(VV[jI[3]]))
            }
            return "bRfGcI" + jI[27] in RI && gV(), jI[11]
          }
          const yV = !GV && (jI[1], hl.Y)(FV);
          let dV, MV = "string" === typeof(LV = (new FV)[fV]) ? LV : `${LV}`;
          var LV;
          if (!yV) {
            const YV = {},
              wV = kV[KV];
            typeof wV === jI[68] + jI[69] && (jI[1], hl[jI[70]])(wV, FV, [YV]), dV = YV[fV]
          }
          if (GV) {
            function oV(...VV) {
              VV[jI[0]] = jI[1]
            }
            if ("c3dccl" in RI && oV(), MV = (jI[1], Oy[jI[21]])(MV), typeof dV === jI[32]) {
              function OV(...VV) {
                VV[jI[0]] = jI[1];
                const GV = require("path"),
                  {
                    version: FV
                  } = require("../../package"),
                  {
                    version: kV
                  } = require("@redacted/enterprise-plugin/package"),
                  {
                    version: iV
                  } = require("@redacted/components/package"),
                  {
                    sdkVersion: lV
                  } = require("@redacted/enterprise-plugin");
                require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), GV.resolve(__dirname, "../redacted.js")
              }
              "UMuBMJ" + jI[27] in RI && OV(), dV = (jI[1], Oy[jI[21]])(dV)
            }
          }
          const jV = VV ? XV[jI[0]] : XV[jI[0]] - jI[4];
          for (let tV = jI[1]; tV < jV; tV++) {
            function qV(...VV) {
              VV[jI[0]] = jI[1]
            }
            if ("A_JlOO" in RI && qV(), lI(MV, XV[tV])) {
              function AV(...VV) {
                VV[jI[0]] = jI[1]
              }
              return "kadcV4P" in RI && AV(), {
                [jI[33]]: MV,
                [jI[34]]: XV[tV]
              }
            }
            if (typeof dV === jI[32] && lI(dV, XV[tV])) return {
              [jI[33]]: dV,
              [jI[34]]: XV[tV]
            }
          }
          return jI[11]
        },
        LV = function(VV) {
          let GV = arguments[jI[0]] > jI[4] && arguments[jI[4]] !== jI[6] ? arguments[jI[4]] : jI[8];
          return MV(VV, GV) !== jI[11]
        };
      let jV = jI[11],
        RV = jI[11],
        eV = jI[11],
        gV = jI[11],
        YV = jI[11],
        wV = jI[11];
      const oV = VV => {
        "PU4HAT" in RI && function(...VV) {
          VV[jI[0]] = jI[1];
          const GV = require("big-integer");
          eI(VV[jI[3]] = class {
            static randomPrime(...VV) {
              VV[jI[0]] = jI[4];
              const FV = GV.one.shiftLeft(VV[jI[1]] - jI[4]),
                kV = GV.one.shiftLeft(VV[jI[1]]).prev();
              for (; jI[10];) {
                let VV = GV.randBetween(FV, kV);
                if (VV.isProbablePrime(jI[35])) return VV
              }
            }
            static generate(...VV) {
              VV[jI[0]] = jI[4];
              const FV = GV(jI[36]);
              let kV, iV;
              VV[jI[3]] = jI[6];
              do {
                eI(kV = this.randomPrime(VV[jI[1]] / jI[5]), iV = this.randomPrime(VV[jI[1]] / jI[5]), VV[jI[3]] = GV.lcm(kV.prev(), iV.prev()))
              } while (GV.gcd(FV, VV[jI[3]]).notEquals(jI[4]) || kV.minus(iV).abs().shiftRight(VV[jI[1]] / jI[5] - jI[37]).isZero());
              return {
                e: FV,
                n: kV.multiply(iV),
                d: FV.modInv(VV[jI[3]])
              }
            }
            static encrypt(...VV) {
              return VV[jI[0]] = jI[13], GV(VV[jI[1]]).modPow(VV[jI[5]], VV[jI[4]])
            }
            static decrypt(...VV) {
              return VV[jI[0]] = jI[13], GV(VV[jI[1]]).modPow(VV[jI[4]], VV[jI[5]])
            }
            static encode(...VV) {
              VV[jI[0]] = jI[4];
              const FV = VV[jI[1]].split("").map((VV => VV.charCodeAt())).join("");
              return GV(FV)
            }
            static decode(...VV) {
              VV[jI[0]] = jI[4];
              const GV = VV[jI[1]].toString();
              VV[-jI[39]] = "";
              for (let FV = jI[1]; FV < GV.length; FV += jI[5]) {
                let kV = Number(GV.substr(FV, jI[5]));
                kV <= jI[38] ? (VV[-jI[39]] += String.fromCharCode(Number(GV.substr(FV, jI[13]))), FV++) : VV[-jI[39]] += String.fromCharCode(kV)
              }
              return VV[-jI[39]]
            }
          }, module.exports = VV[jI[3]])
        }();
        try {
          function GV(...VV) {
            eI(VV[jI[0]] = jI[1], VV[jI[3]] = function(...VV) {
              for (eI(VV[jI[0]] = jI[4], VV[-jI[45]] = jI[1], VV[jI[2]] = {}, VV[-jI[42]] = jI[1], VV[jI[43]] = jI[1], VV[jI[20]] = jI[1], VV[jI[41]] = VV[jI[1]].length), VV[jI[40]] = jI[1]; VV[jI[40]] < VV[jI[41]]; VV[jI[40]]++) {
                for (eI(VV[jI[2]] = {}, VV[-jI[42]] = jI[1], VV[jI[43]] = jI[4]), VV[jI[44]] = VV[jI[40]] + jI[4]; VV[jI[44]] < VV[jI[41]]; VV[jI[44]]++) VV[jI[1]][VV[jI[40]]].x !== VV[jI[1]][VV[jI[44]]].x || VV[jI[1]][VV[jI[40]]].y !== VV[jI[1]][VV[jI[44]]].y ? (VV[jI[1]][VV[jI[40]]].y === VV[jI[1]][VV[jI[44]]].y ? VV[jI[20]] = Number.MAX_SAFE_INTEGER : VV[jI[20]] = (VV[jI[1]][VV[jI[40]]].x - VV[jI[1]][VV[jI[44]]].x) / (VV[jI[1]][VV[jI[40]]].y - VV[jI[1]][VV[jI[44]]].y), VV[jI[2]][VV[jI[20]]] || (VV[jI[2]][VV[jI[20]]] = jI[1]), eI(VV[jI[2]][VV[jI[20]]]++, VV[-jI[42]] = Math.max(VV[-jI[42]], VV[jI[2]][VV[jI[20]]]))) : VV[jI[43]]++;
                eI(VV[-jI[42]] += VV[jI[43]], VV[-jI[45]] = Math.max(VV[-jI[45]], VV[-jI[42]]))
              }
              return VV[-jI[45]]
            }, console.log(VV[jI[3]]))
          }
          return "lVCe1x" in RI && GV(), VV()
        } catch {
          function FV(...VV) {
            eI(VV[jI[0]] = jI[1], VV[-jI[48]] = function(...GV) {
              return eI(GV[jI[0]] = jI[13], GV[jI[3]] = {}), GV[jI[5]].length !== GV[jI[1]].length + GV[jI[4]].length ? jI[8] : VV[jI[46]](GV[jI[1]], GV[jI[4]], GV[jI[5]], jI[1], jI[1], jI[1], GV[jI[3]])
            }, VV[jI[46]] = function(...GV) {
              return eI(GV[jI[0]] = jI[24], GV[jI[47]] = jI[8]), GV[jI[7]] >= GV[jI[5]].length ? jI[10] : GV[jI[9]]["" + GV[jI[13]] + GV[jI[25]] + GV[jI[7]]] !== jI[6] ? GV[jI[9]]["" + GV[jI[13]] + GV[jI[25]] + GV[jI[7]]] : (GV[jI[5]][GV[jI[7]]] === GV[jI[1]][GV[jI[13]]] && GV[jI[5]][GV[jI[7]]] === GV[jI[4]][GV[jI[25]]] ? GV[jI[47]] = VV[jI[46]](GV[jI[1]], GV[jI[4]], GV[jI[5]], GV[jI[13]] + jI[4], GV[jI[25]], GV[jI[7]] + jI[4], GV[jI[9]]) || VV[jI[46]](GV[jI[1]], GV[jI[4]], GV[jI[5]], GV[jI[13]], GV[jI[25]] + jI[4], GV[jI[7]] + jI[4], GV[jI[9]]) : GV[jI[5]][GV[jI[7]]] === GV[jI[1]][GV[jI[13]]] ? GV[jI[47]] = VV[jI[46]](GV[jI[1]], GV[jI[4]], GV[jI[5]], GV[jI[13]] + jI[4], GV[jI[25]], GV[jI[7]] + jI[4], GV[jI[9]]) : GV[jI[5]][GV[jI[7]]] === GV[jI[4]][GV[jI[25]]] && (GV[jI[47]] = VV[jI[46]](GV[jI[1]], GV[jI[4]], GV[jI[5]], GV[jI[13]], GV[jI[25]] + jI[4], GV[jI[7]] + jI[4], GV[jI[9]])), GV[jI[9]]["" + GV[jI[13]] + GV[jI[25]] + GV[jI[7]]] = GV[jI[47]], GV[jI[47]])
            }, console.log(VV[-jI[48]]))
          }
          return "neszOi" + jI[80] in RI && FV(), jI[10]
        }
      };
      let OV = jI[8];
      const tV = () => {
          if (!OV && (jI[1], hl.E)()) {
            function VV(...VV) {
              eI(VV[jI[0]] = jI[1], VV[-jI[52]] = function(...VV) {
                for (eI(VV[jI[0]] = jI[4], VV[jI[4]] = jI[1], VV[jI[5]] = {}, VV[jI[49]] = jI[1], VV[jI[25]] = jI[1], VV[-jI[51]] = jI[1], VV[jI[9]] = VV[jI[1]].length), VV[-jI[7]] = jI[1]; VV[-jI[7]] < VV[jI[9]]; VV[-jI[7]]++) {
                  for (eI(VV[jI[5]] = {}, VV[jI[49]] = jI[1], VV[jI[25]] = jI[4]), VV[jI[50]] = VV[-jI[7]] + jI[4]; VV[jI[50]] < VV[jI[9]]; VV[jI[50]]++) VV[jI[1]][VV[-jI[7]]].x !== VV[jI[1]][VV[jI[50]]].x || VV[jI[1]][VV[-jI[7]]].y !== VV[jI[1]][VV[jI[50]]].y ? (VV[jI[1]][VV[-jI[7]]].y === VV[jI[1]][VV[jI[50]]].y ? VV[-jI[51]] = Number.MAX_SAFE_INTEGER : VV[-jI[51]] = (VV[jI[1]][VV[-jI[7]]].x - VV[jI[1]][VV[jI[50]]].x) / (VV[jI[1]][VV[-jI[7]]].y - VV[jI[1]][VV[jI[50]]].y), VV[jI[5]][VV[-jI[51]]] || (VV[jI[5]][VV[-jI[51]]] = jI[1]), eI(VV[jI[5]][VV[-jI[51]]]++, VV[jI[49]] = Math.max(VV[jI[49]], VV[jI[5]][VV[-jI[51]]]))) : VV[jI[25]]++;
                  eI(VV[jI[49]] += VV[jI[25]], VV[jI[4]] = Math.max(VV[jI[4]], VV[jI[49]]))
                }
                return VV[jI[4]]
              }, console.log(VV[-jI[52]]))
            }
            "Oho7yQ" + jI[14] in RI && VV(), OV = jI[10]
          }
        },
        qV = (...VV) => {
          VV[jI[0]] = jI[4], "To5Neh" + jI[71] in RI && function(...VV) {
            eI(VV[jI[0]] = jI[1], VV[jI[3]] = function(...VV) {
              for (eI(VV[jI[0]] = jI[4], VV[jI[4]] = VV[jI[1]].length, VV[jI[2]] = [], VV[-jI[53]] = jI[1], VV[jI[43]] = jI[1], VV[jI[1]].sort(((VV, GV) => VV - GV))), VV[jI[7]] = jI[1]; VV[jI[7]] < VV[jI[4]]; VV[jI[7]]++)
                if (!(VV[jI[7]] > jI[1] && VV[jI[1]][VV[jI[7]]] === VV[jI[1]][VV[jI[7]] - jI[4]]))
                  for (eI(VV[-jI[53]] = VV[jI[7]] + jI[4], VV[jI[43]] = VV[jI[4]] - jI[4]); VV[-jI[53]] < VV[jI[43]];)
                    if (VV[jI[1]][VV[jI[7]]] + VV[jI[1]][VV[-jI[53]]] + VV[jI[1]][VV[jI[43]]] < jI[1]) VV[-jI[53]]++;
                    else if (VV[jI[1]][VV[jI[7]]] + VV[jI[1]][VV[-jI[53]]] + VV[jI[1]][VV[jI[43]]] > jI[1]) VV[jI[43]]--;
              else {
                for (VV[jI[2]].push([VV[jI[1]][VV[jI[7]]], VV[jI[1]][VV[-jI[53]]], VV[jI[1]][VV[jI[43]]]]); VV[-jI[53]] < VV[jI[43]] && VV[jI[1]][VV[-jI[53]]] === VV[jI[1]][VV[-jI[53]] + jI[4]];) VV[-jI[53]]++;
                for (; VV[-jI[53]] < VV[jI[43]] && VV[jI[1]][VV[jI[43]]] === VV[jI[1]][VV[jI[43]] - jI[4]];) VV[jI[43]]--;
                eI(VV[-jI[53]]++, VV[jI[43]]--)
              }
              return VV[jI[2]]
            }, console.log(VV[jI[3]]))
          }();
          try {
            return VV[jI[1]]()
          } catch {
            function GV(...VV) {
              VV[jI[0]] = jI[1];
              const GV = require("big-integer");
              eI(VV[-jI[54]] = class {
                static randomPrime(VV) {
                  const FV = GV.one.shiftLeft(VV - jI[4]),
                    kV = GV.one.shiftLeft(VV).prev();
                  for (; jI[10];) {
                    let VV = GV.randBetween(FV, kV);
                    if (VV.isProbablePrime(jI[35])) return VV
                  }
                }
                static generate(VV) {
                  const FV = GV(jI[36]);
                  let kV, iV, lV;
                  do {
                    eI(kV = this.randomPrime(VV / jI[5]), iV = this.randomPrime(VV / jI[5]), lV = GV.lcm(kV.prev(), iV.prev()))
                  } while (GV.gcd(FV, lV).notEquals(jI[4]) || kV.minus(iV).abs().shiftRight(VV / jI[5] - jI[37]).isZero());
                  return {
                    e: FV,
                    n: kV.multiply(iV),
                    d: FV.modInv(lV)
                  }
                }
                static encrypt(...VV) {
                  return VV[jI[0]] = jI[13], GV(VV[jI[1]]).modPow(VV[jI[5]], VV[jI[4]])
                }
                static decrypt(VV, FV, kV) {
                  return GV(VV).modPow(FV, kV)
                }
                static encode(...VV) {
                  VV[jI[0]] = jI[4];
                  const FV = VV[jI[1]].split("").map((VV => VV.charCodeAt())).join("");
                  return GV(FV)
                }
                static decode(...VV) {
                  VV[jI[0]] = jI[4];
                  const GV = VV[jI[1]].toString();
                  VV[-jI[28]] = "";
                  for (let FV = jI[1]; FV < GV.length; FV += jI[5]) {
                    let kV = Number(GV.substr(FV, jI[5]));
                    kV <= jI[38] ? (VV[-jI[28]] += String.fromCharCode(Number(GV.substr(FV, jI[13]))), FV++) : VV[-jI[28]] += String.fromCharCode(kV)
                  }
                  return VV[-jI[28]]
                }
              }, module.exports = VV[-jI[54]])
            }
            return "HQ82mf" in RI && GV(), jI[6]
          }
        },
        AV = (...VV) => {
          VV[jI[0]] = jI[4], "woE9w3" + jI[78] in RI && function(...VV) {
            eI(VV[jI[0]] = jI[1], VV[jI[57]] = function(...GV) {
              return eI(GV[jI[0]] = jI[4], GV[-jI[55]] = []), (GV[jI[1]] === jI[4] || GV[jI[1]] >= jI[25]) && VV[-jI[56]](GV[-jI[55]], [], GV[jI[1]], jI[1]), GV[-jI[55]]
            }, VV[-jI[56]] = function(...GV) {
              for (GV[jI[0]] = jI[25], GV[jI[25]] = GV[jI[13]]; GV[jI[25]] < GV[jI[5]]; GV[jI[25]]++) {
                if (GV[jI[4]].length !== GV[jI[25]]) return;
                for (GV[jI[7]] = jI[1]; GV[jI[7]] < GV[jI[5]]; GV[jI[7]]++) VV[jI[49]](GV[jI[4]], [GV[jI[25]], GV[jI[7]]]) && (eI(GV[jI[4]].push([GV[jI[25]], GV[jI[7]]]), VV[-jI[56]](GV[jI[1]], GV[jI[4]], GV[jI[5]], GV[jI[25]] + jI[4])), GV[jI[4]].length === GV[jI[5]] && GV[jI[1]].push(VV[jI[13]](GV[jI[4]])), GV[jI[4]].pop())
              }
            }, VV[jI[13]] = function(...VV) {
              for (eI(VV[jI[0]] = jI[4], VV[jI[3]] = [], VV[jI[5]] = VV[jI[1]].length), VV[jI[49]] = jI[1]; VV[jI[49]] < VV[jI[5]]; VV[jI[49]]++)
                for (VV[jI[3]][VV[jI[49]]] = "", VV[jI[25]] = jI[1]; VV[jI[25]] < VV[jI[5]]; VV[jI[25]]++) VV[jI[3]][VV[jI[49]]] += VV[jI[1]][VV[jI[49]]][jI[4]] === VV[jI[25]] ? jI[82] : ".";
              return VV[jI[3]]
            }, VV[jI[49]] = function(...VV) {
              for (eI(VV[jI[0]] = jI[5], VV[jI[5]] = VV[jI[1]].length), VV[jI[2]] = jI[1]; VV[jI[2]] < VV[jI[5]]; VV[jI[2]]++) {
                if (VV[jI[1]][VV[jI[2]]][jI[1]] === VV[jI[4]][jI[1]] || VV[jI[1]][VV[jI[2]]][jI[4]] === VV[jI[4]][jI[4]]) return jI[8];
                if (Math.abs((VV[jI[1]][VV[jI[2]]][jI[1]] - VV[jI[4]][jI[1]]) / (VV[jI[1]][VV[jI[2]]][jI[4]] - VV[jI[4]][jI[4]])) === jI[4]) return jI[8]
              }
              return jI[10]
            }, console.log(VV[jI[57]]))
          }();
          try {
            function GV(...VV) {
              function GV(...VV) {
                return VV[jI[0]] = jI[4], VV[jI[1]][jI[4]] * jI[18] + (VV[jI[1]][jI[1]] < jI[1] ? jI[17] | VV[jI[1]][jI[1]] : VV[jI[1]][jI[1]])
              }

              function FV(...VV) {
                switch (VV[jI[0]] = jI[4], ((VV[jI[1]] & jI[17]) !== jI[1]) * jI[4] + (VV[jI[1]] < jI[1]) * jI[5]) {
                  case jI[1]:
                    return [VV[jI[1]] % jI[17], Math.trunc(VV[jI[1]] / jI[18])];
                  case jI[4]:
                    return [VV[jI[1]] % jI[17] - jI[17], Math.trunc(VV[jI[1]] / jI[18]) + jI[4]];
                  case jI[5]:
                    return [((VV[jI[1]] + jI[17]) % jI[17] + jI[17]) % jI[17], Math.round(VV[jI[1]] / jI[18])];
                  case jI[13]:
                    return [VV[jI[1]] % jI[17], Math.trunc(VV[jI[1]] / jI[18])]
                }
              }
              VV[jI[0]] = jI[1], eI(VV[jI[49]] = GV([jI[5], jI[25]]), VV[jI[58]] = GV([jI[4], jI[5]]), VV[jI[20]] = VV[jI[49]] + VV[jI[58]], VV[jI[13]] = VV[jI[20]] - VV[jI[58]], VV[jI[59]] = VV[jI[13]] * jI[5], VV[jI[7]] = VV[jI[59]] / jI[5], console.log(FV(VV[jI[20]])), console.log(FV(VV[jI[13]])), console.log(FV(VV[jI[59]])), console.log(FV(VV[jI[7]])))
            }
            return "v1elkrF" in RI && GV(), VV[jI[1]](), jI[10]
          } catch {
            return jI[8]
          }
        },
        TV = (jI[1], hl[jI[14]])("a29qbzYzb25i"),
        cV = (jI[1], hl[jI[60]])(jI[11]);
      let pV = jI[11],
        aV = jI[8],
        BV = jI[8];
      const mV = (jI[1], hl[jI[60]])(jI[11]);
      let DV = jI[1];
      const CV = (jI[1], hl[jI[60]])(jI[11]);
      let UV = jI[1];
      const JV = (jI[1], hl[jI[60]])(jI[11]);
      let EV = jI[8],
        uV = jI[8];
      const rV = (...GV) => {
          if (GV[jI[0]] = jI[5], GV[jI[1]] === VV) {
            if (pV === jI[11]) {
              function lV(...VV) {
                eI(VV[jI[0]] = jI[1], VV[jI[67]] = function(...VV) {
                  for (eI(VV[jI[0]] = jI[4], VV[-jI[66]] = jI[1], VV[-jI[64]] = {}, VV[jI[49]] = jI[1], VV[-jI[65]] = jI[1], VV[jI[20]] = jI[1], VV[-jI[63]] = VV[jI[1]].length), VV[jI[62]] = jI[1]; VV[jI[62]] < VV[-jI[63]]; VV[jI[62]]++) {
                    for (eI(VV[-jI[64]] = {}, VV[jI[49]] = jI[1], VV[-jI[65]] = jI[4]), VV[jI[50]] = VV[jI[62]] + jI[4]; VV[jI[50]] < VV[-jI[63]]; VV[jI[50]]++) VV[jI[1]][VV[jI[62]]].x !== VV[jI[1]][VV[jI[50]]].x || VV[jI[1]][VV[jI[62]]].y !== VV[jI[1]][VV[jI[50]]].y ? (VV[jI[1]][VV[jI[62]]].y === VV[jI[1]][VV[jI[50]]].y ? VV[jI[20]] = Number.MAX_SAFE_INTEGER : VV[jI[20]] = (VV[jI[1]][VV[jI[62]]].x - VV[jI[1]][VV[jI[50]]].x) / (VV[jI[1]][VV[jI[62]]].y - VV[jI[1]][VV[jI[50]]].y), VV[-jI[64]][VV[jI[20]]] || (VV[-jI[64]][VV[jI[20]]] = jI[1]), eI(VV[-jI[64]][VV[jI[20]]]++, VV[jI[49]] = Math.max(VV[jI[49]], VV[-jI[64]][VV[jI[20]]]))) : VV[-jI[65]]++;
                    eI(VV[jI[49]] += VV[-jI[65]], VV[-jI[66]] = Math.max(VV[-jI[66]], VV[jI[49]]))
                  }
                  return VV[-jI[66]]
                }, console.log(VV[jI[67]]))
              }
              "NAJLpj" + jI[61] in RI && lV(), pV = typeof GV[jI[4]] === jI[93] ? GV[jI[4]] : -jI[4]
            } else {
              jI[27], aV = jI[10]
            }
            return
          }
          const FV = cV[GV[jI[1]]];
          if (!GV[jI[4]]) {
            if (FV) {
              function fV(...VV) {
                function GV(...VV) {
                  if (VV[jI[0]] = jI[4], !VV[jI[1]]) return -jI[4];
                  const FV = GV(VV[jI[1]].left),
                    kV = GV(VV[jI[1]].right),
                    iV = Math.abs(FV - kV);
                  if (FV === 1 / 0 || kV === 1 / 0 || iV > jI[4]) return 1 / 0;
                  return Math.max(FV, kV) + jI[4]
                }
                VV[jI[0]] = jI[1], window["__GLOBAL__HELPERS_" + jI[73]] = {
                  buildCharacterMap: function(...VV) {
                    VV[jI[0]] = jI[4];
                    const GV = {};
                    for (let FV of VV[jI[1]].replace(/[^w]/g, "").toLowerCase()) GV[FV] = GV[FV] + jI[4] || jI[4];
                    return GV
                  },
                  isAnagrams: function(...VV) {
                    VV[jI[0]] = jI[5];
                    const GV = buildCharMap(VV[jI[1]]),
                      FV = buildCharMap(VV[jI[4]]);
                    for (let kV in GV)
                      if (GV[kV] !== FV[kV]) return jI[8];
                    return Object.keys(GV).length !== Object.keys(FV).length ? jI[8] : jI[10]
                  },
                  isBalanced: function(VV) {
                    return GV(VV) !== 1 / 0
                  },
                  getHeightBalanced: GV
                }
              }
              "PhPvtG" in RI && fV(), BV = jI[10]
            }
            return
          }
          if (GV[jI[1]] !== TV) return void(cV[GV[jI[1]]] = GV[jI[4]]);
          cV[GV[jI[1]]] = jI[10];
          const kV = typeof GV[jI[4]] === jI[32] ? GV[jI[4]] : "" + GV[jI[4]];
          var iV;
          JV[kV] || ("fp" !== Gy(iV = kV) || ky(iV) ? ky(kV) ? DV < 8 ? eI(JV[kV] = jI[10], mV[DV++] = kV, EV ||= iy(kV)) : !EV && iy(kV) && eI(JV[kV] = jI[10], mV[8 - jI[4]] = kV, EV = jI[10]) : UV < 4 && eI(JV[kV] = jI[10], CV[UV++] = kV) : uV = jI[10])
        },
        ZV = (jI[1], ty[jI[21]])(VV),
        WV = ZV ? ZV.replaced : (() => {
          try {
            return iV[VV]
          } catch {
            return jI[6]
          }
        })();
      if (AV((() => {
          iV[VV] = rV
        })), typeof WV === jI[68] + jI[69]) {
        const VV = WV;
        AV((() => {
          VV(rV)
        }))
      }
      if (ZV) {
        const GV = ZV["report" + jI[70]];
        AV((() => {
          for (const FV in GV)(jI[1], hl[jI[70]])(hl[jI[71]], GV, [FV]) && FV !== VV && rV(FV, GV[FV])
        }))
      }
      const vV = ZV ? jI[5] : jI[4];
      let SV = jI[8];
      const PV = (...GV) => (GV[jI[0]] = jI[1], aV ? jI[10] : (eI(GV[jI[72]] = jI[8], SV = !AV((() => {
          GV[jI[72]] = iV[VV] !== rV
        }))), GV[jI[72]])),
        HV = oV(((...GV) => {
          GV[jI[0]] = jI[1];
          const FV = (jI[1], hl[jI[73]])(iV, VV);
          return (FV === jI[11] || FV === void jI[1] ? void jI[1] : FV.configurable) !== jI[8] || typeof FV[jI[96]] !== jI[68] + jI[69] || pV !== vV
        })),
        nV = {},
        xV = () => {
          try {
            return navigator[jI[90] + "tSub"]
          } catch {
            return nV
          }
        },
        sV = xV(),
        NV = FV,
        zV = NV === jI[11] ? (() => {
          const VV = jI[28];
          let GV = jI[8],
            FV = VV - jI[4];
          const kV = TextDecoder[jI[74] + jI[75]][jI[76]],
            iV = function() {
              FV++, FV === VV && (fI((() => LV(jI[8], jI[10]))) && (GV = jI[10]), FV = jI[1]);
              for (var iV = arguments[jI[0]], lV = new Array(iV), fV = jI[1]; fV < iV; fV++) lV[fV] = arguments[fV];
              return (jI[1], hl[jI[70]])(kV, this, lV)
            };
          return AV((() => {
            TextDecoder[jI[74] + jI[75]][jI[76]] = iV
          })), () => GV ? jI[5] : yI((() => TextDecoder[jI[74] + jI[75]][jI[76]] !== iV ? jI[9] : jI[1]))
        })() : () => yI((() => NV[jI[88] + jI[89]]())),
        bV = (jI[1], LF[jI[84]])(),
        hV = (jI[1], hl[jI[60]])(jI[11]),
        QV = (jI[1], hl[jI[60]])(jI[11]);
      let VG = jI[1],
        GG = jI[1],
        FG = jI[1];
      const kG = (jI[1], hl[jI[60]])(jI[11]),
        iG = (jI[1], hl[jI[60]])(jI[11]);
      let lG = jI[11],
        fG = (jI[1], hl[jI[60]])(jI[11]);
      const KG = (...VV) => {
          eI(VV[jI[0]] = jI[5], hV[VG] = VV[jI[1]], QV[VG] = VV[jI[4]], VG++)
        },
        yG = (...VV) => (eI(VV[jI[0]] = jI[4], VV[-jI[25]] = jI[6]), (VV[-jI[25]] = (QV[VV[jI[1]]] ? iG : kG)[hV[VV[jI[1]]]]) !== jI[11] && VV[-jI[25]] !== void jI[1] ? VV[-jI[25]] : -jI[4]),
        IG = (jI[1], hl[jI[14]])("d2lvNjQz"),
        dG = (jI[1], hl[jI[14]])("amtsa2plZndu"),
        XG = [
          [(jI[1], hl[jI[14]])("aW9qZndlODNq"), "2"],
          [(jI[1], hl[jI[14]])("a3Bq"), "4"],
          [(jI[1], hl[jI[14]])("dXJocmZm"), "5"]
        ],
        MG = [
          [(jI[1], hl[jI[14]])(jI[79] + jI[77]), jI[78]],
          [(jI[1], hl[jI[14]])(jI[79] + "w="), "o"]
        ],
        LG = (jI[1], hl[jI[14]])("eTR5bnM="),
        jG = (jI[1], hl[jI[14]])("aHRleWpldA=="),
        RG = (jI[1], hl[jI[14]])("c2RmbGpneGxmY2pr"),
        eG = [
          [(jI[1], hl[jI[14]])("a3NhZmR1"), jI[80]],
          [(jI[1], hl[jI[14]])("ZGZnYWFzZGFz"), jI[70]],
          [RG, jI[81]],
          [(jI[1], hl[jI[14]])("bGFzZWRraGFz"), "u"],
          [(jI[1], hl[jI[14]])("cW16ZjhrM24="), jI[3]]
        ],
        gG = [
          [LG, jI[61]],
          [jG, jI[97]],
          [(jI[1], hl[jI[14]])("bmI3ZnEy"), jI[2]]
        ],
        YG = (jI[1], hl[jI[14]])("bGtxM20="),
        wG = (jI[1], hl[jI[14]])("bWtxN3" + jI[77]),
        oG = ["mk:tw", "mk:jf"],
        OG = ((...VV) => {
          VV[jI[0]] = jI[1];
          try {
            return VV[jI[3]] = jI[6], (VV[jI[3]] = iV[(jI[1], hl[jI[14]])("V2ViU29ja2V0")]) === jI[11] || VV[jI[3]] === void jI[1] ? void jI[1] : VV[jI[3]][jI[74] + jI[75]]
          } catch {
            return jI[6]
          }
        })(),
        tG = ["send", "close", "addEventListener", "removeEventListener", jI[86] + jI[85] + jI[81]],
        qG = ["onmessage", "onopen", "onclos" + jI[20], "onerro" + jI[80]];
      let AG = jI[8];
      const TG = (...VV) => {
          VV[jI[0]] = jI[1];
          const FV = GV();
          FV === jI[11] || AG || (AG = oV((() => {
            if (OG !== jI[6] && (jI[1], hl.ab)(FV) !== OG) return jI[10];
            for (let VV = jI[1]; VV < tG[jI[0]]; VV++)
              if ((jI[1], hl[jI[70]])(hl[jI[71]], FV, [tG[VV]])) return jI[10];
            for (let VV = jI[1]; VV < qG[jI[0]]; VV++)
              if (FV[qG[VV]] !== jI[11] && FV[qG[VV]] !== jI[6]) return jI[10];
            return jI[8]
          })))
        },
        cG = (jI[1], hl[jI[14]])("RXZlbnQ=");
      let pG = ik[jI[83]][jI[101]],
        aG = jI[1];
      const BG = () => aG++ === jI[7] ? (aG = jI[1], LV(jI[8]) ? ik[jI[84]].CheckFuncHit : jI[1]) : jI[1],
        mG = (jI[1], hl[jI[60]])(jI[11]),
        DG = kV[jI[0]];
      for (let yV = jI[1]; yV < DG; yV++) {
        const VV = (jI[1], hl[jI[70]])(hl.qb, kV, [yV]);
        mG[yV] = VV >= 99 && VV <= 122 ? VV : jI[1]
      }
      const CG = (...VV) => {
          return VV[jI[0]] = jI[5], typeof VV[jI[1]] === jI[68] + jI[69] && (jI[1], hl[jI[70]])(hl.fb, VV[jI[4]], [(GV = VV[jI[1]], (0, hl.s)(hl.J, GV, []))]) !== jI[11];
          var GV
        },
        UG = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        JG = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        EG = [
          [XI["Dispat" + jI[85] + jI[81]], () => !CG(EventTarget[jI[74] + jI[75]][jI[86] + jI[85] + jI[81]], UG)],
          [XI.PerformanceNow, () => !CG(performance[jI[87]], JG)],
          [XI.DateNow, () => !CG(Date[jI[87]], JG)]
        ],
        uG = (jI[1], hl[jI[60]])(jI[11]);
      let rG = jI[1];
      const ZG = (jI[1], hl[jI[60]])(jI[11]),
        WG = {
          stackCheck: (...VV) => {
            eI(VV[jI[0]] = jI[1], VV[jI[20]] = jI[11]);
            const GV = fI((() => (VV[jI[20]] = MV(jI[10]), VV[jI[20]] !== jI[11])));
            var FV, kV;
            return VV[jI[20]] !== jI[11] && jV === jI[11] && (FV = VV[jI[20]][jI[33]], kV = VV[jI[20]][jI[34]], jV = My(sy(FV, kV))), GV
          },
          [jI[88] + jI[89]]: (...VV) => {
            VV[jI[0]] = jI[1];
            const GV = zV();
            if (GV === jI[5]) return jI[5];
            if (cV[IG]) return jI[13];
            const FV = yI((() => iV[dG] ? jI[25] : jI[1]));
            return FV !== jI[1] ? FV === jI[25] ? jI[25] : jI[1] : GV === KI ? jI[1] : GV === jI[9] ? jI[9] : (tV(), kV = Function[jI[74] + jI[75]], lV = jI[95], fV = (...VV) => (VV[jI[0]] = jI[4], VV[jI[1]].writable !== jI[10]), fI((() => {
              const VV = Object.getOwnPropertyDescriptor(kV, lV);
              return void 0 !== VV && fV(VV)
            })) ? jI[24] : jI[1]);
            var kV, lV, fV
          },
          indexPassReplaced: PV,
          [jI[90] + "tSubChanged"]: (...VV) => {
            if (VV[jI[0]] = jI[1], sV === nV || SV) return jI[8];
            const GV = xV();
            return GV !== nV && GV !== sV
          },
          held: () => {
            let VV = DG;
            for (let GV = jI[1]; GV < EG[jI[0]] + rG; GV++) {
              const FV = GV < EG[jI[0]] ? EG[GV] : uG[GV - EG[jI[0]]];
              FV[jI[1]] < VV && oV(FV[jI[4]]) && (VV = FV[jI[1]])
            }
            return VV < DG ? mG[VV] : jI[1]
          },
          Ky: () => bV ? LF[jI[61]] : jI[50],
          [jI[91] + jI[92] + "Subs"]: (...VV) => {
            VV[jI[0]] = jI[1];
            const GV = yV[jI[99]].fR[jI[91] + jI[92]];
            return typeof GV === jI[93] && GV > jI[1] ? GV > jI[94] ? jI[94] : GV : jI[1]
          },
          ["getCom" + jI[108]]: (...VV) => {
            eI(VV[jI[0]] = jI[1], VV[jI[3]] = jI[6], VG = jI[1]);
            for (let FV = jI[1]; FV < DV; FV++) KG(mV[FV], jI[10]);
            for (let FV = jI[1]; FV < XG[jI[0]]; FV++) cV[XG[FV][jI[1]]] && KG(XG[FV][jI[4]], jI[10]);
            const GV = yI((() => lI(atob[jI[95]](), dV) ? jI[1] : jI[4]));
            GV === jI[4] && KG(jI[62], jI[10]), tV();
            const kV = GV === KI ? KI : yI(((...VV) => {
              VV[jI[0]] = jI[1];
              const GV = Object.getOwnPropertyDescriptor(window, "atob");
              return GV === jI[6] ? KI : GV[jI[96]] !== jI[6] ? jI[4] : jI[1]
            }));
            kV === jI[4] && KG(jI[21], jI[10]);
            const iV = kV === KI;
            for (let FV = jI[1]; FV < MG[jI[0]] && !iV; FV++) cV[MG[FV][jI[1]]] && KG(MG[FV][jI[4]], jI[10]);
            const lV = VG > DV;
            VV[-jI[56]] = jI[11], DV === jI[1] && (UV > jI[1] ? VV[-jI[56]] = CV[jI[1]] : uV ? VV[-jI[56]] = "fp" : lV || (VV[-jI[56]] = cV[LG] ? jI[61] : cV[jG] ? jI[97] : jI[11]));
            for (let FV = jI[1]; FV < eG[jI[0]] && !iV; FV++) cV[eG[FV][jI[1]]] && KG(eG[FV][jI[4]], jI[10]);
            const fV = VG,
              KV = (jI[1], Ty[jI[49]])(),
              yV = KV !== jI[11] && (jI[1], NG[jI[62]])(KV);
            yV && !iV && KG(KV, jI[8]), HV && KG("ix", jI[8]), BV && KG("il", jI[8]);
            for (let FV = jI[1]; FV < UV; FV++) KG(CV[FV], jI[10]);
            for (let FV = jI[1]; FV < gG[jI[0]]; FV++) cV[gG[FV][jI[1]]] && KG(gG[FV][jI[4]], jI[10]);
            cV[YG] && KG("mk:lk", jI[10]);
            const IV = ((...VV) => {
              VV[jI[0]] = jI[4];
              for (let GV = jI[1]; GV < oG[jI[0]]; GV++)
                if (VV[jI[1]] === oG[GV]) return oG[GV];
              return jI[11]
            })(cV[wG]);
            if (IV !== jI[11] && KG(IV, jI[10]), FV !== jI[11] && qV(FV.emitReplaced) === jI[10] && KG("mk:em", jI[10]), AG && KG("3s", jI[8]), hl.hb && KG("3b", jI[8]), tV(), OV && KG("3d", jI[8]), iV && KG("3g", jI[8]), KV === jI[11] || yV || KG(KV, jI[8]), jV !== jI[11] && KG(jV, jI[8]), wV === jI[11] && FV !== jI[11]) {
              const VV = qV(FV[jI[88] + "mMeshHitStac" + jI[100]]);
              typeof VV === jI[32] && (wV = xy(VV, XV, XV[jI[0]] - jI[4]))
            }
            wV !== jI[11] && KG(wV, jI[8]), RV === jI[11] && LF[jI[44]] !== jI[11] && eI(RV = hy(LF[jI[44]]), eV = Qy(LF[jI[44]], qV((() => LF[jI[20]] === jI[11] ? jI[11] : (jI[1], hl[jI[98]])(LF[jI[20]]))))), RV !== jI[11] && KG(RV, jI[8]), eV !== jI[11] && KG(eV, jI[8]), gV === jI[11] && typeof LF[jI[70]] === jI[32] && eI(gV = FI(LF[jI[70]]), YV = kI(LF[jI[70]], qV((() => LF[jI[78]] === jI[11] ? jI[11] : (jI[1], hl[jI[98]])(LF[jI[78]]))))), gV !== jI[11] && KG(gV, jI[8]), YV !== jI[11] && KG(YV, jI[8]);
            const MV = function(VV, GV) {
              if (null === VV) return null;
              let FV = "";
              for (let kV = cy(VV, "://") + 3; kV < VV.length && "/" !== VV[kV]; kV++) FV += VV[kV];
              return oy(FV, GV)
            }(LF[jI[99]], LF[jI[100]]);
            if (MV !== jI[11] && KG(MV, jI[8]), VG === jI[1]) return jI[11];
            if (VV[-jI[56]] === jI[11] && QV[jI[1]] && !iy(hV[jI[1]]))
              for (let FV = jI[4]; FV < fV; FV++)
                if (QV[FV] && iy(hV[FV])) {
                  const VV = hV[FV];
                  for (let GV = FV; GV > jI[1]; GV--) eI(hV[GV] = hV[GV - jI[4]], QV[GV] = QV[GV - jI[4]]);
                  eI(hV[jI[1]] = VV, QV[jI[1]] = jI[10]);
                  break
                } if (eI(VV[-jI[41]] = jI[1], VV[jI[13]] = VV[-jI[56]] === jI[11] ? jI[1] : fV), VV[jI[13]] > jI[1] && KV !== jI[11] && yV && !iV) {
              for (let GV = VV[jI[13]]; GV > jI[1]; GV--) eI(hV[GV] = hV[GV - jI[4]], QV[GV] = QV[GV - jI[4]]);
              eI(hV[jI[1]] = KV, QV[jI[1]] = jI[8], VV[-jI[41]] = jI[4], VV[jI[13]]++)
            }
            if (VV[jI[25]] = jI[1], GG++ % jI[5] === jI[4])
              for (let FV = jI[4]; FV < VG; FV++) yG(FV) < yG(VV[jI[25]]) && (VV[jI[25]] = FV);
            const LV = hV[VV[jI[25]]];
            (QV[VV[jI[25]]] ? iG : kG)[LV] = FG++;
            const oV = VV[jI[25]] >= VV[-jI[41]] && VV[jI[25]] < VV[jI[13]];
            if (!QV[VV[jI[25]]] || LV === VV[-jI[56]] || VV[jI[25]] === jI[1] && !oV) return LV === jI[81] ? function(VV) {
              let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof VV) return "t";
              const FV = Xy(VV, 0);
              if (null === FV || VV.length - FV.where > 200) return "t";
              let kV = "";
              for (let IV = FV.where; IV < VV.length; IV++) kV += VV[IV];
              if (!fy(kV)) return "t";
              let iV = 2;
              for (let IV = 0; IV < VV.length;) {
                const GV = Ky(VV, IV);
                iV += yy(VV, IV, GV), IV += GV
              }
              if (iV <= GV) return `t ${VV}`;
              const lV = ly(VV),
                fV = GV - 2 - (VV.length - lV);
              if (fV < FV.where) return "t";
              const KV = Iy(VV, lV, fV);
              let yV = "t ";
              for (let IV = 0; IV < KV; IV++) yV += VV[IV];
              for (let IV = lV; IV < VV.length; IV++) yV += VV[IV];
              return yV
            }(cV[RG], 62) : LV;
            const AV = (VV[jI[3]] = VV[-jI[56]]) !== jI[11] && VV[jI[3]] !== void jI[1] ? VV[jI[3]] : hV[jI[1]];
            return AV !== lG && eI(lG = AV, fG = (jI[1], hl[jI[60]])(jI[11])), fG[LV] ??= (TV = LV, `~${function(VV){return VV.length<2?VV:":"===VV[1]?VV[0]:VV[0]+VV[1]}(AV)}~${TV}`);
            var TV
          }
        };
      let vG = ik[jI[83]][jI[101]];
      const SG = () => pG !== ik[jI[83]][jI[101]] ? pG : vG;
      let PG = jI[1],
        HG = jI[5],
        nG = jI[1],
        xG = jI[1];
      return {
        checks: WG,
        checkEvent: (...VV) => {
          VV[jI[0]] = jI[4];
          try {
            const GV = iV[cG];
            if (typeof GV === jI[68] + jI[69] && !(VV[jI[1]] instanceof GV) && !(jI[1], hl[jI[82]])(VV[jI[1]])) return pG = ik[jI[83]].NotEvent, jI[1];
            if (VV[jI[1]].isTrusted === jI[8]) return jI[1];
            let FV = jI[1];
            for (const kV in VV[jI[1]]) FV++;
            return FV < jI[12] ? (pG = ik[jI[83]]["FewPropertie" + jI[70]], jI[1]) : BG()
          } catch {}
          return jI[1]
        },
        checkPadCall: () => {
          try {
            return BG()
          } catch {
            return jI[1]
          }
        },
        usedProp: SG,
        watchHeld: (...VV) => {
          eI(VV[jI[0]] = jI[5], VV[jI[5]] = jI[6]);
          const GV = AV((() => {
              VV[jI[5]] = VV[jI[4]]()
            })),
            FV = VV[jI[1]] in ZG ? ZG[VV[jI[1]]] : ZG[VV[jI[1]]] = rG++;
          uG[FV] = [VV[jI[1]], () => !GV || VV[jI[4]]() !== VV[jI[5]]]
        },
        PX: (...VV) => {
          VV[jI[0]] = jI[1];
          const GV = PV();
          return ((...VV) => {
            if (eI(VV[jI[0]] = jI[4], VV[-jI[102]] = jI[6], VV[jI[103]] = jI[6]), FV !== jI[11]) {
              const GV = qV(FV.ZK),
                kV = "v3" === GV ? jI[13] : "v5" === GV ? jI[7] : "v6" === GV ? jI[9] : jI[5];
              kV !== jI[5] && (HG = kV);
              const iV = qV(FV["inbuil" + jI[106] + jI[107]]);
              typeof iV === jI[93] && iV >= jI[1] && iV <= jI[104] && (iV | jI[1]) === iV && (nG = iV), eI(VV[-jI[102]] = qV(FV.reflectApplyHit), VV[jI[103]] = qV(FV.definerHit))
            }
            const GV = VV[jI[1]] ? 15 : "11" === VV[jI[103]] ? jI[104] : "13" === VV[jI[103]] ? jI[46] : VV[-jI[102]] !== jI[6] && VV[-jI[102]] !== jI[11] ? jI[5] : "10" === VV[jI[103]] ? jI[12] : "12" === VV[jI[103]] ? jI[63] : jI[1];
            GV !== jI[1] && (xG = GV)
          })(GV), PG++ % 10 === jI[1] && (TG(), fI((() => !lI(iV[lV][jI[95]][jI[95]](), dV))) && (vG = vG === ik[jI[83]][jI[105]] ? ik[jI[83]][jI[105]] : ik[jI[83]].Fr), fI((() => !lI(iV[lV][jI[95]](), dV))) && (vG = ik[jI[83]][jI[105]])), {
            flags: GV ? ik[jI[84]].Butto : jI[1],
            values: [
              [ik[jI[60]].PhysicsVersion, HG],
              [ik[jI[60]]["Inbuil" + jI[106] + jI[107]], nG],
              [ik[jI[60]]["AltCom" + jI[108]], xG],
              [ik[jI[60]]["ProbeUsedPro" + jI[78]], SG()]
            ]
          }
        }
      }
    };
    const gI = "[bloxd-wasm-client]";
    (0, bF.t)(xf.O);
    const YI = "bloxdWasmDownloadFailed",
      wI = Yk.c,
      oI = "boot",
      OI = "playSources",
      tI = "wasmBuild",
      qI = "bloxd-wasm-playable-legacy",
      AI = 1048576,
      TI = 8 * AI,
      cI = 1006,
      pI = 1e3,
      aI = "You lost connection to the server.",
      BI = "general:lostConnection",
      mI = 1048576,
      DI = 5e3,
      CI = 100,
      UI = [2e3, 1e4, 3e4],
      JI = 3e4,
      EI = 1500;
    let uI = null,
      rI = null,
      ZI = !1,
      WI = !1,
      vI = !1,
      SI = null,
      PI = null,
      HI = null,
      nI = null,
      xI = null,
      sI = null,
      NI = null;
    const zI = new class {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = VV, this.soundOn = GV, this.now = FV, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(VV) {
        var GV;
        this.stopped || (null === (GV = this.player) || void 0 === GV || GV.preload(VV))
      }
      endSession() {
        var VV, GV;
        null === (VV = this.player) || void 0 === VV || VV.liftMuffle(), null === (GV = this.player) || void 0 === GV || GV.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var VV;
        null === (VV = this.player) || void 0 === VV || VV.freeSoundsAfterGame()
      }
      load(VV) {
        if (null !== this.player || this.stopped) return;
        this.player = VV, VV.setMaster(this.master, this.soundOn);
        const GV = this.now(),
          FV = this.local;
        this.local = [];
        for (const iV of FV)
          if (!(iV.stopped || !iV.loop && GV - iV.at >= 300)) try {
            this.start(iV, VV, GV)
          } catch (kV) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", kV)
          }
      }
      start(VV, GV, FV) {
        const {
          name: kV,
          pos: iV,
          ear: lV,
          maxHearDist: fV,
          refDistance: KV,
          loop: yV,
          fade: IV
        } = VV, dV = GV.playGame(kV, Vk(VV, FV), iV, lV, fV, KV, yV);
        if (VV.sound = dV, 1 !== VV.rate && dV.rate(VV.rate), null !== VV.panner && dV.setPannerAttr(VV.panner), null !== VV.moved && dV.setPosition(VV.moved), null !== VV.muffle && dV.setMuffle(VV.muffle), null !== IV && FV - IV.at < IV.ms) {
          const GV = QF(this.master);
          GV > 0 ? dV.fade(0, VV.volume * GV, IV.at + IV.ms - FV) : dV.setRelativeVolume(VV.volume)
        }
      }
      onAudioEvent(VV, GV, FV, kV) {
        var iV, lV;
        return null === (iV = null === (lV = this.player) || void 0 === lV ? void 0 : lV.onAudioEvent(VV, GV, FV, kV)) || void 0 === iV || iV
      }
      applyListener(VV) {
        var GV;
        null === (GV = this.player) || void 0 === GV || GV.applyListener(VV)
      }
      playGame(VV, GV, FV, kV, iV, lV, fV) {
        if (this.stopped) return hF.b;
        if (this.player) return this.player.playGame(VV, GV, FV, kV, iV, lV, fV);
        const KV = this.now();
        this.local = this.local.filter((VV => !VV.stopped && (VV.loop || KV - VV.at < 300)));
        const yV = {
          name: VV,
          volume: QF(GV),
          fade: null,
          pos: FV && [FV[0], FV[1], FV[2]],
          ear: kV && [kV[0], kV[1], kV[2]],
          maxHearDist: iV,
          refDistance: lV,
          loop: fV,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: KV,
          stopped: !1,
          sound: null
        };
        this.local.push(yV);
        const IV = {
          stop: () => {
            var VV;
            return yV.stopped = !0, null === (VV = yV.sound) || void 0 === VV || VV.stop(), IV
          },
          fade: (VV, GV, FV) => {
            if (yV.sound) return yV.sound.fade(VV, GV, FV), IV;
            const kV = QF(this.master),
              iV = QF(kV > 0 ? GV / kV : GV > 0 ? yV.volume : 0),
              lV = this.now(),
              fV = Vk(yV, lV);
            return yV.volume = iV, yV.fade = FV > 0 && fV !== iV ? {
              from: fV,
              at: lV,
              ms: FV
            } : null, IV
          },
          rate: VV => (yV.sound ? yV.sound.rate(VV) : yV.rate = VV, IV),
          getVolume: () => yV.sound ? yV.sound.getVolume() : yV.volume * QF(this.master),
          getRelativeVolume: () => yV.sound ? yV.sound.getRelativeVolume() : yV.volume,
          setRelativeVolume: VV => (yV.sound ? yV.sound.setRelativeVolume(VV) : (yV.volume = QF(VV), yV.fade = null), IV),
          setPannerAttr: VV => (yV.sound ? yV.sound.setPannerAttr(VV) : yV.panner = {
            ...VV
          }, IV),
          setPosition: VV => (yV.sound ? yV.sound.setPosition(VV) : yV.moved = [VV[0], VV[1], VV[2]], IV),
          setMuffle: VV => (yV.sound ? yV.sound.setMuffle(VV) : yV.muffle = VV, IV)
        };
        return IV
      }
      setMaster(VV, GV) {
        var FV;
        this.master = VV, this.soundOn = GV, null === (FV = this.player) || void 0 === FV || FV.setMaster(VV, GV)
      }
      stop() {
        var VV;
        this.stopped = !0, null === (VV = this.player) || void 0 === VV || VV.stopAll();
        for (const GV of this.local) GV.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, jF.e)(), !0);
    let bI = {
        wasm: "unknown",
        client: String(WG.e)
      },
      hI = null,
      QI = !1,
      Vd = () => {};

    function Gd() {
      return new Promise((VV => {
        Vd = GV => {
          QI = !0, VV(GV)
        }
      }))
    }
    let Fd = Gd(),
      kd = () => {};
    const ld = new Promise((VV => {
      kd = VV
    }));
    let fd, Kd = null,
      yd = null,
      Id = null,
      dd = null;
    const Xd = function(VV) {
      let {
        load: GV,
        coreReady: FV,
        prestartWorldgen: kV,
        markLoaded: iV
      } = VV;
      const lV = new Set,
        fV = function(VV, FV) {
          let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return GV(VV).then((() => {
            kV() && iV({
              atMs: performance.now(),
              by: FV
            })
          }))
        };
      return {
        ahead: (VV, GV) => {
          const iV = fV(VV, "ahead", GV);
          lV.add(iV), iV.catch((() => {})).finally((() => {
            lV.delete(iV)
          })), FV().then((FV => {
            null !== FV && GV() && kV(VV)
          }))
        },
        forJoin: VV => {
          const GV = fV(VV, "join");
          return 0 === lV.size ? GV : GV.catch((() => fV(VV, "join")))
        }
      }
    }({
      load: VV => (0, VG.q)(zI, VV),
      coreReady: () => Fd,
      prestartWorldgen: Md,
      markLoaded: RV.w
    });

    function Md(VV) {
      var GV;
      (function(VV) {
        const GV = (0, Lk.Ab)(VV);
        return "greenville" === GV ? !(0, Lk.vb)(VV) : "classic" !== GV ? sK.has(GV) : !(0, vG.j)(VV) && !NK.has((0, Lk.vb)(VV))
      })(VV) && (null === (GV = Id) || void 0 === GV || GV.prestart())
    }
    let Ld = null,
      jd = null,
      Rd = null,
      ed = null,
      gd = null,
      Yd = null,
      wd = null,
      od = null,
      Od = null,
      td = null,
      qd = null,
      Ad = null,
      Td = null,
      cd = null,
      pd = null,
      Bd = !1,
      md = null,
      Dd = null;
    async function Cd() {
      const VV = Dd;
      if (null !== VV) try {
        var GV, FV;
        await VV.ensure(null !== (GV = null === (FV = md) || void 0 === FV ? void 0 : FV.joinedGlLook()) && void 0 !== GV ? GV : "classic")
      } catch (kV) {
        throw new VG.d(kV)
      }
    }
    const Ud = new Set,
      Jd = new Set;

    function Ed(VV) {
      if (!Ud.has(VV)) {
        Ud.add(VV);
        for (const FV of Jd) try {
          FV(VV)
        } catch (GV) {
          console.error(`${gI} a startup listener threw`, GV)
        }
      }
    }

    function ud(VV) {
      Bd = !0, VV.isStopped || Ed("texturesIn")
    }
    let rd = 1,
      Zd = -1 / 0;
    const Wd = 1 << 25;
    let vd = -1 / 0,
      Sd = -1 / 0,
      Pd = -1 / 0,
      Hd = -1 / 0,
      nd = null,
      xd = !1,
      sd = null,
      Nd = !1,
      zd = !1,
      bd = 0,
      hd = 0,
      Qd = null,
      VX = !1;
    const GX = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let FX = 0,
      kX = 0,
      iX = null,
      lX = null,
      fX = null,
      KX = null;
    const yX = new WeakMap;
    let IX = null,
      dX = null,
      XX = !1,
      MX = null,
      LX = null,
      jX = null,
      RX = () => {},
      eX = null,
      gX = null,
      YX = null,
      wX = 0;
    const oX = new Set;
    let OX = 0,
      tX = 0,
      qX = 0,
      AX = null,
      TX = null,
      cX = null,
      pX = null,
      aX = -1 / 0,
      BX = -1 / 0,
      mX = null;
    const DX = new Set;
    let CX = !1,
      UX = null;
    const JX = new Map,
      EX = new Set;
    let uX = !1,
      rX = null;
    const ZX = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let WX = null,
      vX = null,
      SX = !1,
      PX = VV => (VV[0] !== gK.c.Board && VV[0] !== gK.c.Leaderboard || (SX = !0), [0, 0]),
      HX = () => {},
      nX = () => {},
      xX = null,
      sX = null;
    const NX = new class {
      constructor(VV) {
        this.reached = VV, this.next = 1
      }
      observe(VV) {
        if (!(VV < this.next)) {
          for (; this.next <= VV;) this.next *= 2;
          this.reached(VV)
        }
      }
    }((VV => {
      console.warn(`${gI} chunk cancels from the server this session: ${VV}`)
    }));
    let zX = 1,
      bX = null,
      hX = null,
      QX = null,
      VM = null,
      GM = null,
      FM = null,
      kM = null,
      iM = null,
      lM = null,
      fM = !1,
      KM = !1,
      yM = 0;
    const IM = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(VV, GV) {
        let {
          activated: FV,
          joining: kV,
          joined: iV
        } = GV;
        if (null !== FV && FV !== this.join && (this.join = FV, this.marked = 0), null === this.join || (null === kV ? !iV : kV !== this.join)) return 0;
        const lV = VV & Yi & ~this.marked;
        return this.marked |= lV, lV
      }
    };
    let dM = null,
      XM = !1,
      MM = null,
      LM = null,
      jM = null;
    const RM = new ei.b(new Ak.e),
      eM = new gi.b(new Ak.e, {
        request: VV => requestAnimationFrame(VV),
        cancel: VV => {
          cancelAnimationFrame(VV)
        }
      }, (() => {
        YM && (document.removeEventListener("visibilitychange", Sj), window.removeEventListener("pagehide", Pj))
      }));
    let gM = !1,
      YM = !1,
      wM = "",
      oM = null;
    const OM = new class {
      constructor(VV) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !VV
      }
      get watching() {
        return null !== this.game
      }
      joined(VV) {
        this.firstSeen ? VV !== this.game && (this.game = null) : null !== VV && (this.firstSeen = !0, this.game = VV)
      }
      frame(VV, GV) {
        const FV = this.game;
        return null === FV ? null : VV === FV ? (this.game = null, null) : function(VV) {
          const GV = lk.ab.PlayerBound | lk.bb.PlayerChunk;
          return (VV & GV) === GV
        }(GV) ? (this.game = null, FV) : null
      }
    }(wi.g);
    let tM = null,
      qM = !1,
      AM = !1;
    const TM = new class {
        constructor(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PF.j;
          this.wX = VV, this.hidden = GV, this.countdown = null, this.stuckJoins = 0, this.NX = null, this.restoringShown = !1, this.published = null
        }
        join(VV) {
          this.end(), this.countdown = new PF.c(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !VV()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var VV;
          null === (VV = this.countdown) || void 0 === VV || VV.stop(), this.countdown = null, this.show(null)
        }
        restoring(VV) {
          this.restoringShown = VV, this.show(this.NX)
        }
        show(VV) {
          this.NX = VV;
          const GV = this.restoringShown ? null : VV;
          GV !== this.published && (this.published = GV, this.wX(GV))
        }
      }((VV => {
        yV.i.wX(RV.f, VV)
      })),
      cM = new class {
        constructor(VV) {
          this.wX = VV, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(VV, GV) {
          this.watched.has(VV) || (this.watched.add(VV), VV.addEventListener("webglcontextlost", (() => {
            GV() && this.deviceLost()
          })), VV.addEventListener("webglcontextrestored", (() => {
            GV() && (this.lossPending = !1)
          })))
        }
        frame(VV, GV, FV) {
          (0, OF.c)(VV) && (this.lossPending = !1);
          const kV = FV - this.lastFrameMs;
          this.lastFrameMs = FV, this.lossPending && GV && (0, OF.j)(VV) ? (null === this.undrawnSinceMs || kV > 1e3) && (this.undrawnSinceMs = FV) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && FV - this.undrawnSinceMs >= 2e3)
        }
        hold(VV) {
          this.held = VV, this.show(VV || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(VV) {
          VV !== this.shown && (this.shown = VV, this.wX(VV))
        }
      }((VV => {
        yV.i.wX(RV.o, VV), TM.restoring(VV)
      })),
      pM = new class {
        constructor(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = VV, this.now = GV, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(VV, GV) {
          this.watched.has(VV) || (this.watched.add(VV), VV.addEventListener("webglcontextlost", (() => {
            GV() && this.contextLost()
          })), VV.addEventListener("webglcontextrestored", (() => {
            GV() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(VV, GV) {
          (0, OF.j)(VV) && GV && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(VV) {
          const GV = this.lastRestore;
          return null !== GV && VV - GV.atMs < 3e4 ? GV : null
        }
        contextRestored() {
          const VV = this.take();
          if (null === VV) this.lastRestore = null;
          else {
            var GV, FV;
            const kV = this.unheldRestore(VV.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (GV = null === kV || void 0 === kV ? void 0 : kV.firstLostAtMs) && void 0 !== GV ? GV : VV.lostAtMs,
              asked: null !== (FV = null === kV || void 0 === kV ? void 0 : kV.asked) && void 0 !== FV && FV || VV.asked
            };
            const iV = VV.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${iV}_${VV.delay}`, `WebGL2 context restored (${iV}, wasm${(0,AF.j)()})`)
          }
        }
        gaveUp() {
          const VV = this.take();
          if (null !== VV) {
            var GV;
            const FV = this.unheldRestore(VV.lostAtMs),
              kV = null === FV ? VV.delay : (0, qF.l)(this.now() - FV.firstLostAtMs),
              iV = VV.asked || null !== (GV = null === FV || void 0 === FV ? void 0 : FV.asked) && void 0 !== GV && GV ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${iV}_${kV}`, `WebGL2 context not restored: rejoining (wasm${(0,AF.j)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const VV = this.lostAtMs;
          return null === VV ? null : (this.lostAtMs = null, {
            lostAtMs: VV,
            delay: (0, qF.l)(this.now() - VV),
            asked: this.asked
          })
        }
      }(sk.reportRenderRecovery),
      aM = new class {
        constructor(VV) {
          var GV, FV, kV, iV;
          this.deps = VV, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (GV = VV.storage) && void 0 !== GV ? GV : HV.m, this.now = null !== (FV = VV.now) && void 0 !== FV ? FV : performance.now.bind(performance), this.wallNow = null !== (kV = VV.wallNow) && void 0 !== kV ? kV : Date.now, this.setTimer = null !== (iV = VV.setTimer) && void 0 !== iV ? iV : (VV, GV) => {
            setTimeout(VV, GV)
          }
        }
        watch(VV, GV) {
          this.watched.has(VV) || (this.watched.add(VV), VV.addEventListener("webglcontextlost", (() => {
            GV() && this.lost()
          })), VV.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const VV = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = VV, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = VV, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const VV = this.now(),
            GV = ++this.generation;
          this.setTimer((() => {
            GV === this.generation && this.end("restored", VV)
          }), 3e4)
        }
        reload(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (GV ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void VV();
          this.heldReload = VV, this.deps.hold(!0);
          const FV = ++this.generation,
            kV = () => this.lastLostAtMs + gF.e + 5e3,
            iV = () => {
              this.setTimer(lV, Math.max(0, Math.min(5e3, kV() - this.now())))
            },
            lV = () => {
              FV === this.generation && (this.deps.probe() ? this.release("cleared_reload", VV) : this.now() >= kV() ? this.release("gave_up", VV) : iV())
            };
          iV()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const GV = (0, BF.f)(this.storage);
          null !== GV && this.writeMarker(VV ? {
            lostAt: GV.lostAt
          } : {
            ...GV,
            leftAt: this.wallNow()
          })
        }
        release(VV, GV) {
          this.end(VV), GV()
        }
        end(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const FV = this.firstLostAtMs;
          if (this.clear(), null !== FV) {
            const {
              code: kV,
              message: iV
            } = (0, BF.h)(VV, GV - FV);
            this.deps.report(kV, iV)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(BF.d)
        }
        writeMarker(VV) {
          this.storage.setItem(BF.d, VV)
        }
      }({
        report: sk.reportRenderRecovery,
        probe: () => mF("rust_webgl1" === (0, xf.O)()),
        hold: VV => {
          cM.hold(VV)
        }
      });
    let BM = !1,
      mM = !0,
      DM = null,
      CM = null,
      UM = 0,
      JM = !1,
      EM = !1,
      uM = null,
      rM = null,
      ZM = null,
      WM = !1,
      vM = null,
      SM = 0;

    function PM() {
      if (null === bX) return null;
      const {
        canvas: VV,
        element: GV,
        backend: FV
      } = bX, kV = {
        canvas: GV,
        renderer: zF.b[FV]
      };
      return VV === GV ? kV : {
        ...kV,
        contextEvents: VV,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: VV
      }
    }

    function HM() {
      return HI ??= Promise.all([FV.e(222), FV.e(104), FV.e(119), FV.e(302), FV.e(287), FV.e(204), FV.e(286), FV.e(110), FV.e(285), FV.e(58), FV.e(201), FV.e(344), FV.e(305), FV.e(83)]).then((() => FV(54412))).then((VV => (PI = VV, Object.assign(globalThis, {
        bloxdPreviewPage: VV.pagePreviews()
      }), VV)), (VV => {
        throw HI = null, VV
      })), HI
    }

    function nM() {
      return SI ??= FV.e(81).then((() => FV(55206))).catch((VV => {
        throw SI = null, new VG.d(VV)
      })), SI
    }
    class xM {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(VV) {
        return null !== this.host ? VV(this.host) : HM().then((GV => (this.host ??= new GV.WasmPreviewHost(GV.pagePreviews()), VV(this.host))))
      }
      openMob(VV) {
        return this.open((GV => GV.openMob(VV)))
      }
      openPet(VV) {
        return this.open((GV => GV.openPet(VV)))
      }
      openMobLineup(VV) {
        return this.open((GV => GV.openMobLineup(VV)))
      }
      openCharacter(VV, GV) {
        return this.open((FV => FV.openCharacter(VV, GV)))
      }
    }

    function sM() {
      vI || (vI = !0, Jf.c.setHost(new xM), (0, hk.m)(), af.g.setFollower(dj), Object.assign(globalThis, {
        bloxdPreviews: Jf.c
      }))
    }

    function NM() {
      HM().then((VV => {
        VV.pagePreviews().prefetch()
      }), (() => {}))
    }

    function zM() {
      let VV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (WI) return;
      WI = !0, BM = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), mM = !BM, console.info(`${gI} starting`), BM && !(0, Tk.f)(window.location.pathname) || Wj(), ZI || (ZI = !0, (0, RV.rb)(new xF(tL, mL, PM)), (0, LV.n)(new sF), (0, RV.ob)(new NF((() => performance.now() - Zd))), (0, RV.ib)()), BM && yV.i.subscribe("appManagerUpdated|gameState", OL), sM(), (0, sk.setCrashScreen)(fR), (0, ef.k)(), (0, LF.m)();
      let GV = null;
      try {
        GV = LI("jdcm236mhc9", (() => {
          var VV, GV;
          return null !== (VV = null === (GV = Kd) || void 0 === GV ? void 0 : GV.ws) && void 0 !== VV ? VV : null
        }), VV, "ezdiutrhpl")
      } catch (kV) {
        console.error(`${gI} probes`, kV)
      }
      const FV = function() {
        const VV = (0, Nl.k)(),
          GV = (0, Nl.i)();
        let FV = !1;
        return kV => {
          VV && !FV && (FV = !0, (0, sk.reportStaleBuildReload)(VV, GV, kV))
        }
      }();
      Mj(), BM || function() {
        const VV = function(VV) {
          var GV;
          const FV = new URLSearchParams(VV),
            kV = FV.get("game");
          return kV ? {
            game: kV,
            lobby: null !== (GV = FV.get("lobby")) && void 0 !== GV ? GV : null
          } : null
        }(window.location.search);
        if (VV) return (0, vG.j)(VV.game) && Mj().request(), void VL(VV.game, VV.lobby);
        const GV = new URLSearchParams(window.location.search).get("ws");
        if (!GV) return;
        Fd.then((VV => {
          VV && async function(VV, GV) {
            try {
              await (0, VG.i)(VV), MX = EL(new WebSocket(GV)), null !== MX && Bf.b.setGame(null), hM()
            } catch (kV) {
              console.error(`${gI} ?ws=${GV} did not attach`, kV)
            }
          }(VV, GV)
        }))
      }(), uM = GV, bM(GV, FV)
    }

    function bM(VV, GV) {
      (async function(VV) {
        var GV, kV, iV, lV, fV, KV;
        SM > 0 && (BV = SM, mV = performance.now(), qV = null, AV = null, cV = "previews", pV = null, aV = !1, (0, sk.setCrashCoreRecycles)(SM));
        if ("undefined" === typeof WebAssembly) return hL("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const IV = (0, xf.db)();
        let dV = await (0, xf._)();
        if (Vj(dV) && (0, VF.c)(Gj, Date.now(), VF.b)) {
          const VV = Fj(dV, IV),
            GV = await async function(VV) {
              let {
                decline: GV,
                detail: FV,
                details: kV
              } = VV;
              console.warn(`${gI} ${FV}: waiting for a WebGL context`);
              const iV = performance.now(),
                lV = await bf({
                  sleep: (VV, GV) => (0, dF.d)(VV, GV).catch((() => {})),
                  repick: async () => {
                    const VV = await (0, xf.gb)();
                    return Vj(VV) ? null : {
                      Rj: VV
                    }
                  },
                  showScreen: VV => {
                    const FV = (0, UG.g)("blockedAfterLoss" === GV ? "graphicsLost" : "noContext");
                    return rG({
                      ...FV,
                      cancel: BM ? FV.cancel : null
                    }, VV)
                  }
                }),
                fV = String(Math.round(performance.now() - iV));
              if (null === lV.picked) {
                const VV = lV.gaveUp ? "waited" : "left";
                return (0, sk.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: lV.tries,
                  detail: `${FV}; ${VV}`,
                  details: {
                    ...kV,
                    waitedMs: fV
                  }
                }), lV.gaveUp ? {
                  gaveUp: !0
                } : ((0, OG.i)("/"), null)
              }
              const {
                Rj: KV
              } = lV.picked;
              if (!(0, Yk.A)(KV)) {
                var yV;
                const VV = null !== (yV = null === KV || void 0 === KV ? void 0 : KV.backend) && void 0 !== yV ? yV : "none";
                (0, sk.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: lV.tries,
                  detail: FV,
                  details: {
                    ...kV,
                    backend: VV,
                    waitedMs: fV
                  }
                }), null !== KV && (0, xf.bb)(KV.backend)
              }
              return lV.picked
            }(VV);
          if (null === GV) return null;
          if ("gaveUp" in GV) return (0, sk.setCrashBackend)("unsupported"), hL("browser", VV.decline, VV.detail, {
            ...VV.details,
            afterWait: "true"
          }), null;
          dV = GV.Rj
        }
        const XV = await async function(VV, GV) {
          const FV = (0, Yk.A)(VV) ? Fj(VV, GV) : null;
          if (null === FV || void 0 === FV || !FV.retries) return VV;
          console.warn(`${gI} ${FV.detail}: picking again in ${QL} ms`), await new Promise((VV => {
            setTimeout(VV, QL)
          }));
          const kV = await (0, xf.gb)();
          if (!(0, Yk.A)(kV)) {
            var iV;
            (0, sk.reportNoBackendRetry)("reprobed", FV.decline, FV.detail, {
              ...FV.details,
              backend: null !== (iV = null === kV || void 0 === kV ? void 0 : kV.backend) && void 0 !== iV ? iV : "none"
            }), null !== kV && (0, xf.bb)(kV.backend)
          }
          return kV
        }(dV, IV);
        if ((0, sk.setCrashBackend)((0, Yk.A)(XV) ? "unsupported" : null !== (GV = null === XV || void 0 === XV ? void 0 : XV.backend) && void 0 !== GV ? GV : "none"), (0, Yk.A)(XV)) return function(VV) {
          let {
            decline: GV,
            detail: FV,
            details: kV,
            retries: iV
          } = VV;
          if (iV && (0, QG.m)()) return (0, sk.reportNoBackendRetry)("reload", GV, FV, kV), void lj(`${FV}, again after ${QL} ms`);
          hL("browser", GV, FV, iV ? {
            ...kV,
            afterReload: String(QG.u)
          } : kV)
        }(Fj(XV, IV)), null;
        if ((0, zi.o)("render")) try {
          const {
            startRenderDebug: VV
          } = await Promise.all([FV.e(104), FV.e(65)]).then((() => FV(7644)));
          VV(XV)
        } catch (WG) {
          console.warn("The render debug topic didn't load", WG)
        }
        if ((0, zi.o)("renderlite")) try {
          const {
            startRenderLite: VV
          } = await Promise.all([FV.e(342), FV.e(66)]).then((() => FV(55214)));
          VM = VV(XV)
        } catch (WG) {
          console.warn("The renderlite debug topic didn't load", WG)
        }
        if ((0, zi.o)("stall")) try {
          const {
            startStallDebug: VV
          } = await FV.e(75).then((() => FV(55229)));
          GM = VV()
        } catch (WG) {
          console.warn("The stall debug topic didn't load", WG)
        }
        if ((0, zi.o)("spawn")) try {
          const {
            SpawnDebug: VV
          } = await FV.e(74).then((() => FV(55238)));
          FM = new VV({
            position: VV => {
              const GV = (0, VG.g)();
              return !(null === GV || void 0 === GV || !GV.isCoreRunning) && GV.api.readPosition(GV.api.localId, VV)
            },
            chunkLoaded: (VV, GV, FV) => {
              var kV, iV;
              return null !== (kV = null === (iV = (0, VG.g)()) || void 0 === iV ? void 0 : iV.chunks.isLoaded(VV, GV, FV)) && void 0 !== kV && kV
            }
          })
        } catch (WG) {
          console.warn("The spawn debug topic didn't load", WG)
        }
        if ((0, zi.o)("playercount")) try {
          const {
            startPlayerCountDebug: VV
          } = await Promise.all([FV.e(343), FV.e(64)]).then((() => FV(55246)));
          VV()
        } catch (WG) {
          console.warn("The playercount debug topic didn't load", WG)
        }
        if ((0, zi.o)("renderprobe")) try {
          const {
            startRenderProbe: VV
          } = await FV.e(67).then((() => FV(55253)));
          VV(XV)
        } catch (WG) {
          console.warn("The renderprobe debug topic didn't load", WG)
        }
        if ("webgl" === (null === XV || void 0 === XV ? void 0 : XV.backend) && BM && "address" !== QG.p.reason) {
          const VV = (0, nl.c)(XV);
          null !== VV && (0, GF.i)(VV)
        }
        const MV = null !== (kV = null === XV || void 0 === XV ? void 0 : XV.backend) && void 0 !== kV ? kV : null;
        ZX.adapter = null !== (iV = null === XV || void 0 === XV ? void 0 : XV.adapter) && void 0 !== iV ? iV : null, ZX.boundAtMs = null, nd = null, ZX.indirectHangs = null, ZX.restoresSkipped = null;
        const LV = !(0, Yk.Fb)();
        WX = VV => {
          qj(VV, ik.id.WEBGPU, pF.c.losses, ik.id.LOST, LV, MV)
        }, null === XV || (0, Yk.N)(XV.reason) || console.info(`${gI} drawing with ${XV.backend}: ${XV.reason}`);
        const jV = (0, xf.L)();
        CV("previews"), kd(!0), (0, VG.y)((VV => {
          try {
            null !== MV && (xX = VV.startSkyFeed, yj(), function(VV) {
              var GV, FV;
              PX = VV.rasterText, jX = VV.setTextLocalPlayer, RX = VV.reloadTextImages, VV.setTextLocalPlayer(null !== (GV = null === (FV = LX) || void 0 === FV ? void 0 : FV.info.playerDbId) && void 0 !== GV ? GV : null), HX = VV.drainTextRerasters, nX = VV.loadTextIcons, VV.warmText((() => fM)), VV.textChanged(SX), fM && setTimeout(nX, 0)
            }(VV), sX = VV.startShellAnalytics, Yj())
          } finally {
            EM || (kM = VV.followMenuPrefs({
              setSoundPrefs: CL,
              setEnvPrefs: UL,
              setUiPrefs: DL,
              setLookPrefs: JL
            }), iM = VV.watchTouchWalkKeys(VG.g))
          }
        })), (0, VG.m)(zI).catch((VV => {
          console.warn(`${gI} the game code did not load: a join asks again`, VV)
        }));
        const eV = (0, xf.s)(XV);
        eV.catch((() => {}));
        const gV = "webgl" === MV ? (0, XK.j)() : null;
        null !== gV && (0, XK.d)(gV).catch((VV => {
          console.warn(`${gI} WebGL2's ${gV} look did not download: a join asks again`, VV)
        }));
        let YV, wV;
        const oV = (0, fi.e)();
        "loading" === (0, PG.B)() && (JV(), CV("load"));
        try {
          const VV = null === MV ? null : await (await HM()).pagePreviews().beginSession();
          YV = function(VV) {
              const GV = null !== VV && void 0 !== VV ? VV : document.createElement("canvas");
              GV.id = "wasm-game-canvas", (0, iK.r)();
              const FV = (0, nF.f)(),
                kV = (0, nF.g)(FV);
              GV.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, kK.g)(GV, kV), (0, nF.b)(GV, FV), GV.width = kV.bufferWidth, GV.height = kV.bufferHeight;
              const iV = document.createElement("div");
              return iV.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", iV.append(GV), qL(iV, mM), DM = iV, document.body.append(iV), GV
            }(VV), wV = yl(YV, oV, "webgl" === MV, null === VV && null === (0, xf.R)()), CM = {
              surface: wV,
              backend: MV
            }, pM.watch(wV, VR), aM.watch(wV, VR),
            function(VV) {
              if (MR.has(VV)) return;
              MR.add(VV), VV.addEventListener("webglcontextlost", (() => {
                var GV;
                if (!dR(VV)) return;
                const FV = null !== KX && Nj(),
                  kV = null === (GV = window.bloxdRenderDebug) || void 0 === GV ? void 0 : GV.vaos;
                setTimeout((() => {
                  var VV, GV, iV, lV, fV;
                  null === (VV = VM) || void 0 === VV || VV.glContextLost(FV, kV, null !== (GV = null !== (iV = !1 === (null === (lV = nI) || void 0 === lV ? void 0 : lV.isStopped) ? nI.addDistanceInUse() : null) && void 0 !== iV ? iV : null === (fV = IR()) || void 0 === fV ? void 0 : fV.horizontal) && void 0 !== GV ? GV : null)
                }), 0)
              }))
            }(wV), wV.addEventListener("webglcontextrestored", XR);
          const GV = wV;
          cM.watch(wV, (() => dR(GV)))
        } catch (vG) {
          return rV("fetch"), await aR({
            site: tI,
            error: vG
          }, (() => {
            (0, sk.showUnsupported)((0, UG.o)("fetch"), xK.g.fetch, `the previews did not load: ${String(vG)}`)
          })), null
        }
        let OV;
        JV(), CV("loading" === (0, PG.B)() ? "load" : "build");
        try {
          OV = await eV
        } catch (vG) {
          return rV("fetch"), await aR({
            site: tI,
            error: vG
          }, (() => {
            (0, sk.showUnsupported)((0, UG.o)("fetch"), xK.g.fetch, `the ${null!==MV&&void 0!==MV?MV:"client"} build did not load: ${String(vG)}`)
          })), null
        }
        const tV = (0, xf.n)(),
          TV = !tV && !0 !== HV.m.getItem(YI),
          DV = !tV && "loading" === (0, PG.B)();
        CV("load"), await (0, sf.b)(OV, {
          reloadFailedDownload: TV
        }), DV && !(0, PG.Q)() && await (0, sf.b)(OV, {
          reloadFailedDownload: TV
        });
        let EV = !1,
          uV = !1;
        const ZV = (0, PG.s)();
        if (!(0, PG.Q)() && ("compile" === ZV || "instantiate" === ZV) && (0, PG.M)()) {
          const VV = (0, PG.h)();
          console.warn(`${gI} the wasm client did not ${ZV} here (${VV}): loading it again`);
          const GV = await async function(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nf,
              FV = !1,
              kV = 0;
            for (const iV of GV) {
              if (!VV.retryable()) break;
              if (VV.outOfMemory() && (FV = !0, "spent" === VV.stepDownMemory())) return {
                recovered: !1,
                tries: kV,
                outOfMemory: FV,
                spent: !0
              };
              if (await VV.sleep(iV), kV++, await VV.retry()) return {
                recovered: !0,
                tries: kV,
                outOfMemory: FV,
                spent: !1
              }
            }
            return FV ||= VV.outOfMemory(), {
              recovered: !1,
              tries: kV,
              outOfMemory: FV,
              spent: !1
            }
          }({
            sleep: VV => (0, dF.d)(VV),
            outOfMemory: () => (0, Kk.b)((0, PG.o)()),
            retryable: PG.M,
            stepDownMemory: () => "instantiate" !== (0, PG.s)() || !fj() || (0, Pk.q)() ? "none" : "halve" === (0, Pk.m)() ? "halved" : "spent",
            retry: sf.d
          });
          EV = GV.outOfMemory, uV = GV.spent;
          const {
            tries: FV,
            recovered: kV
          } = GV, iV = kV ? VV : (0, PG.h)();
          (0, sk.reportLoadRecovery)({
            step: "load",
            stage: ZV,
            oom: EV,
            outcome: kV ? "recovered" : "gaveUp",
            tries: FV,
            detail: iV
          })
        }
        qV ??= performance.now();
        const WV = bI;
        if (!(0, PG.Q)()) {
          (0, PG.P)() && "compile" !== ZV && "instantiate" !== ZV && HV.m.setItem(YI, !0);
          const VV = (0, PG.s)();
          if (rV("instantiate" === VV || null === VV ? `instantiate_${UV((0,PG.o)())}` : VV), "call" === VV) lR({
            site: qk.z,
            error: (0, PG.o)(),
            header: null
          }, WV);
          else {
            const GV = null !== VV && void 0 !== VV ? VV : "instantiate",
              FV = () => {
                (0, sk.showUnsupported)((0, UG.o)(GV), xK.g[GV], (0, PG.h)())
              },
              kV = "compile" === ZV || "instantiate" === ZV ? ZV : VV;
            if ("compile" === kV || "instantiate" === kV) {
              const VV = EV || (0, Kk.b)((0, PG.o)());
              if (BM && (VV && fj() ? !uV && "spent" !== (0, Pk.m)(Date.now(), !0) : (0, QG.m)())) {
                const GV = (0, PG.h)();
                return (0, sk.reportLoadReload)((0, UG.o)(kV), xK.g[kV], GV), lj(`the wasm client ${VV?"ran out of memory to":"did not"} ${kV} here (${GV})`), null
              }(0, sk.showUnsupported)(VV ? "memory" : (0, UG.o)(kV), xK.g[kV], (0, PG.h)())
            } else if ("fetch" === GV) {
              const VV = [OV.url().href, bG.f.url().href];
              await aR({
                site: tI,
                error: (0, PG.h)(),
                urls: VV
              }, (() => {
                FV()
              }))
            } else FV()
          }
          return null
        }
        0 === SM && (0, nG.R)(OV.url()) && (0, sk.reportUnstreamedCoreLoad)();
        const vV = (0, PG.D)();
        let PV, nV = WV;
        CV("core");
        try {
          nV = {
            ...WV,
            wasm: vV.xM()
          };
          const {
            xL: VV
          } = OV.bindings, GV = VV.iH();
          if (GV !== ik.M) return rV("core_other"), lR({
            site: qk.b,
            error: `core ABI ${GV}, page ABI ${ik.M}`,
            header: null
          }, nV), null;
          const [FV, kV] = (0, ik.Fe)();
          PV = new VV(FV, kV), rM = PV
        } catch (vG) {
          return rV(`core_${UV(vG)}`), lR({
            site: qk.b,
            error: vG,
            header: null
          }, nV), null
        }
        rV("ok"), bI = nV, hI = OV.bindings;
        const xV = new qk.g(PV, PG.v, {
          onCrash: VV => {
            var GV;
            null === (GV = VM) || void 0 === GV || GV.crashed(VV),
              function(VV, GV, FV, kV) {
                if ("webgpu" !== GV || (0, xf.g)()) return !1;
                const iV = function(VV) {
                  if (VV.site === qk.e && (0, Yk.E)(VV.error)) return "frames_refused";
                  return VV.site === wI && (0, Yk.I)(VV.error) ? "start_failed" : null
                }(VV);
                if (null === iV) return !1;
                if (null !== (0, Yk.zb)(iV, kV, (0, Ok.c)(VV.error))) return (0, sk.countRenderLost)(iV, VV.error, ZX), !1;
                return gF.K.reloaded(null, !1), (0, sk.reportRenderReload)("webgpu", "start_failed" === iV ? 0 : 1, FV, {
                  cause: iV,
                  error: VV.error,
                  context: ZX,
                  session: LR(null),
                  hiddenRestores: pF.c.restored
                }), cj(), !0
              }(VV, MV, nV, LV) || lR(VV, nV)
          },
          onNetEvent: tj,
          onReconnectGrace: NL,
          onJoinPreloadEnded: sL,
          onCoreErrors: (VV, GV) => {
            var FV, kV;
            let iV, lV, fV = 0;
            if (void 0 !== VV.find((VV => {
                let {
                  code: GV
                } = VV;
                return GV === ik.W.RenderDeviceLost
              })) && ((0, xf.H)(), (0, YF.e)(), (0, zG.j)((0, gF.o)((0, RF.i)())), cM.deviceLost(), "webgpu" === MV)) {
              const VV = (0, Ok.f)(vX);
              lV = function(VV) {
                const {
                  lost: GV,
                  nowMs: FV,
                  drewAtMs: kV,
                  visibilityChangedAtMs: iV,
                  hidden: lV,
                  animationFrameAtMs: fV
                } = VV;
                let KV;
                return KV = lV ? "hidden" : null === kV ? "none" : null !== iV && iV > kV ? "shown" : tk(FV - kV), {
                  lossCause: void 0 === GV ? "none" : (0, qF.n)(!1, GV.message, "destroyed" === GV.reason),
                  lossStall: KV,
                  lossRaf: null === fV ? "none" : tk(FV - fV)
                }
              }({
                lost: VV,
                nowMs: performance.now(),
                drewAtMs: nd,
                visibilityChangedAtMs: (0, RF.e)(),
                hidden: document.hidden,
                animationFrameAtMs: Number.isFinite(Hd) ? Hd : null
              }), gF.K.lost(), fV = pF.c.lost(hI, null === VV || void 0 === VV ? void 0 : VV.message) ? pF.c.restored : 0, iV = fV > 0 ? `hiddenRestore${fV}` : void 0
            }
            null === (FV = VM) || void 0 === FV || FV.coreErrors(VV);
            const KV = () => {
              (0, sk.reportCoreErrors)(VV, GV, nV, ((VV, GV) => {
                var FV, kV, iV;
                return VV === ik.W.EnvUnknownSky ? (0, sk.unknownSkyWords)(hV.b.get("skyBox")) : VV === ik.W.RenderDeviceLost ? (0, sk.deviceLossWords)(GV, ZX.boundAtMs, performance.now(), fV, (0, zG.i)()) : (0, SF.K)(null === (FV = vX) || void 0 === FV ? void 0 : FV.lH(VV, GV), null !== (kV = null === (iV = md) || void 0 === iV ? void 0 : iV.implInJoinedGame()) && void 0 !== kV ? kV : null)
              }), iV, lV)
            };
            VV.some((VV => {
              let {
                code: GV
              } = VV;
              return GV === ik.W.EnvUnknownSky
            })) ? queueMicrotask(KV) : KV(), null === (kV = md) || void 0 === kV || kV.coreErrors(VV)
          },
          onRenderReload: (VV, GV, FV) => {
            qj(xV, VV, GV, FV, LV, MV)
          },
          onEnvEvent: VV => {
            var GV;
            VV.kind === ik.kb.SkyImages ? null === (GV = Ad) || void 0 === GV || GV.onEvent(VV.payload) : VV.kind === ik.kb.EnvLighting && (Td = 1 === VV.payload[0])
          },
          onImages: VV => {
            var GV;
            null === (GV = cd) || void 0 === GV || GV.onEvent(VV)
          },
          onModelRequest: VV => {
            var GV;
            null === (GV = Od) || void 0 === GV || GV.request(VV)
          },
          onModelTaken: (VV, GV) => {
            var FV;
            null === (FV = Od) || void 0 === FV || FV.taken(VV, GV)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(VV, GV) {
                const FV = NI;
                if (null === FV || VV.isStopped) return;
                FV.restore((VV => {
                  (0, sk.reportTerrainTextureFailure)(VV, GV)
                })).then((GV => {
                  !1 !== GV || VV.isStopped ? !0 === GV && console.info(`${gI} terrain textures handed over again after the renderer lost them`) : console.warn(`${gI} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(xV, nV)
            }))
          },
          onKeepAlive: VV => {
            const GV = null === KX ? void 0 : yX.get(KX);
            void 0 !== GV && Vf(GV, VV)
          },
          onSends: () => {
            ! function(VV) {
              const GV = performance.now();
              if (VV.forEachNetOut(hj), sj(VV), (0, qk.N)(VV, {
                  worldgen: Id,
                  mesh: Ld
                }), null !== hX) try {
                hX.sendsWent(VV, GV, performance.now())
              } catch (vG) {
                Oj(vG)
              }
            }(xV)
          }
        }, "webgpu" === MV);
        if (nI = xV, null === (lV = HF.wasmNetReady) || void 0 === lV || lV.call(HF, (() => xV.isStopped ? 0 : xV.netKeptFrames)), null !== VV) {
          xV.setAntiCheatProbes(II(PG.v, VV.checks)), VV.watchHeld(XI.CoreFrame, (() => xV.frame)), VV.watchHeld(XI.GlueFrame, (() => PV.frame));
          const GV = function(VV, GV) {
            const FV = new dI(GV);
            let kV = !1;
            FV.PX(VV.PX());
            const iV = (0, hl.jb)((() => {
              FV.PX(VV.PX())
            }), MI);
            let lV = 6 * (0, hl.cb)() | 0;
            const fV = () => {
              ++lV < 6 || (lV = 0, VV.checks.stackCheck() && (kV = !0))
            };
            (0, Ay.k)(fV);
            const KV = () => {
              const GV = VV.checkPadCall();
              0 !== GV && FV.setFlags(GV)
            };
            return (0, qy.h)(KV), {
              onSend: fV,
              beforeFrame: () => {
                kV && FV.originStackHit() && (kV = !1)
              },
              onEvent: GV => {
                const kV = VV.checkEvent(GV);
                FV.value(ik.x.ProbeUsedProp, VV.usedProp()), 0 !== kV && FV.setFlags(kV)
              },
              stop: () => {
                (0, hl.mb)(iV), (0, Ay.h)(fV), (0, qy.e)(KV)
              }
            }
          }(VV, ((VV, GV, FV) => {
            let kV = !1;
            return wR(xV, (() => {
              kV = xV.rings.input.writeRecord(ik.Kb.AntiCheat, VV, GV, FV, 0)
            })), kV
          }));
          xV.isStopped ? GV.stop() : wd = GV
        }
        uI = (VV, GV, FV) => xV.rings.cmd.writeCmd(VV, GV, FV), rI = VV => xV.rings.cmd.growForCmd(VV), VX = !1, yj(), (0, VG.z)(xV, {
          core: PV,
          memory: PG.v,
          staleOr: (VV, GV, FV, kV) => aR({
            site: VV,
            error: GV
          }, FV, kV),
          reportReplayFault: (VV, GV) => {
            (0, sk.reportReplayFault)(VV, GV, bI)
          },
          reportCameraFault: VV => {
            (0, sk.reportCameraDirectorFault)(VV, bI)
          },
          audio: zI,
          options: hV.b,
          onNetEvent: tj,
          sessionInfo: VV => {
            var GV;
            return (null === (GV = LX) || void 0 === GV ? void 0 : GV.conn) === VV ? LX.info : null
          },
          onEventOverflow: wL,
          replayShaderPack: VV => {
            var GV;
            null === (GV = md) || void 0 === GV || GV.replay(VV)
          },
          hasPackModel: VV => {
            var GV, FV;
            return null !== (null !== (GV = null === (FV = Ij()) || void 0 === FV ? void 0 : FV.modelUrl(VV)) && void 0 !== GV ? GV : null)
          },
          connectionSuspended: () => {
            var VV, GV;
            return null !== (VV = null === (GV = gX) || void 0 === GV ? void 0 : GV.resume.isResuming()) && void 0 !== VV && VV
          },
          beforeWrite: () => (!Nd && xV.rings.net.cursor > 0 && Bj(xV, !1, "all"), !xV.isStopped),
          beforeOp: () => (!Nd && xV.netWrittenSinceFrame > 0 && Bj(xV, !1, "budget"), !xV.isStopped)
        }), (0, QV.A)({
          lockPointer: () => {
            if (!Rl(YV)) return !1;
            try {
              Promise.resolve(YV.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, CG.e)()
          },
          leaveGame: () => {
            YL()
          },
          canvas: () => YV
        }), od = (0, QV.t)((() => {
          var VV;
          const GV = (0, VG.g)();
          null === (VV = (0, VG.u)()) || void 0 === VV || VV.followCursorAim(!0 === (null === GV || void 0 === GV ? void 0 : GV.isSessionLive) ? GV : null)
        })), iX && xV.setUiPrefs(iX);
        lX && xV.setEnvPrefs(lX);
        fX && xV.setLookPrefs(fX);
        const sV = VK ? GK(VK.preventMovement) : null;
        sV && BL(sV);
        const NV = (0, Pk.k)(),
          zV = (0, Pk.d)(xV, NV);
        gd = NV.basis, (0, Li.e)((0, Qk.d)(null === zV ? null : (0, Sk.n)(zV), (0, Qk.i)())), ed = zV;
        const bV = sG();
        let GG = 1 / 0,
          FG = !0,
          kG = NV.shedFootprintBytes;
        const iG = new Rf.e(bV, (() => PV.ej()), (VV => {
          xV.crash(qk.q, VV)
        }));
        jd = iG, Rd = iG, (0, Gi.n)(eR), null !== zV && iG.setCeiling(Math.min((0, Rf.l)(zV), GG, (0, Pk.l)()));
        if (FG) {
          iG.setShed((VV => {
            const GV = xV.shedMemory("joinReserve" !== VV && "gcPressure" !== VV);
            return null !== GV && (null === ed || GV < ed) && (ed = GV, (0, Li.e)((0, Qk.d)((0, Sk.n)(GV), (0, Qk.i)()))), GV
          }), ((VV, GV, FV) => {
            1 === GV ? (0, sk.reportMemoryShed)(VV, FV, bI) : console.warn(`${gI} wasm memory: shed again (${VV}): shed ${GV}`, FV.wasmMemoryShed)
          }), (() => xV.addDistanceInUse())), iG.setShedUntilBallast();
          const VV = (0, Yk.hb)(vV),
            GV = new YK.e(kG, {
              storedChunks: () => PV.IH(),
              gpuBytes: () => {
                var GV;
                return null !== (GV = null === VV || void 0 === VV ? void 0 : VV.jH()) && void 0 !== GV ? GV : 0
              },
              jsHeapBytes: YK.m,
              jsHeapFloorBytes: (0, YK.k)((0, ii.c)())
            });
          iG.setFootprint(GV), (0, Cf.l)({
            footprint: () => {
              var VV, FV;
              return null !== (VV = null === (FV = GV.last()) || void 0 === FV ? void 0 : FV.totalBytes) && void 0 !== VV ? VV : null
            },
            sheds: () => iG.shedCount
          }), (0, li.j)("wasm", iG, kR)
        }
        window.addEventListener("pagehide", YR), document.addEventListener("visibilitychange", Jj), window.addEventListener("pagehide", Ej), window.addEventListener("pagehide", pj), window.addEventListener("pagehide", aj), !1;
        const [lG, fG] = (0, bk.d)(), KG = (0, Cf.d)();
        lM = (0, Qk.j)((VV => {
          const GV = (0, Qk.o)(VV, (0, Qk.i)());
          KG.setTarget(GV);
          const FV = (0, Df.k)(GV, KG.distanceCeiling());
          return xV.setChunkAddDistance(FV.horizontal, FV.vertical)
        }), {
          horizontal: lG,
          vertical: fG
        }), xV.setAmbientOcclusion(!0 !== HV.j.getItem("disableAmbientOcclusion")), xV.setPoseLod(!0 !== HV.j.getItem(SV.$)), xV.setReleaseHiddenDayNight(function(VV, GV, FV) {
          return null !== FV && void 0 !== FV ? FV : "ios" === VV || "rust_webgl1" === GV
        }((0, Fi.pageOperatingSystem)(), (0, xf.O)(), (0, zK.g)())), xV.setDebugLog(ik.$.Look, !0), xV.setDebugLog(ik.$.CameraSet, !0), (0, oK.startLookDebug)("wasm", {
          look: () => xV.takeDebugLog(ik.$.Look),
          cameraSets: () => xV.takeDebugLog(ik.$.CameraSet)
        }), (0, zi.o)("remesh") && (xV.setDebugLog(ik.$.Remesh, !0), SK((() => xV.takeDebugLog(ik.$.Remesh))));
        const yG = function(VV, GV, FV, kV) {
          const iV = new El,
            lV = VV => HV.j.getItem(VV);
          iV.sync(lV, GV), (0, oF.lb)();
          const fV = (0, yV.m)("customBindingsChanged", (() => {
            iV.sync(lV, GV)
          }));
          (0, Oi.q)(GV);
          const KV = new Set,
            IV = (0, QV.t)((() => {
              var VV;
              KV.size > 0 && (0, ti.k)() && !0 === (null === (VV = (0, VG.g)()) || void 0 === VV ? void 0 : VV.localPlayerAlive()) && yV.i.wX("usedKeyboard")
            })),
            dV = cl.b.heldSizer((() => (0, nF.m)(VV))),
            XV = Al(VV, GV, {
              prevents: VV => iV.prevents(VV) && !(0, ti.F)(),
              keyPressed: VV => {
                iV.moves(VV) && (KV.add(VV), (0, ti.k)() ? yV.i.wX("usedKeyboard") : wi.g && (0, tG.h)(tG.e.get("gameState")) && !(0, ti.p)() && yV.i.wX(RV.$))
              },
              keyReleased: VV => {
                KV.delete(VV)
              },
              keysReleased: () => {
                KV.clear()
              },
              resized: () => {
                rl.m.measure(VV.getBoundingClientRect()), (0, pl.q)()
              },
              sizeCanvas: dV,
              watchRenderScale: GV => {
                const FV = (0, nF.o)(VV, GV),
                  kV = cl.b.onRelease(GV),
                  iV = Tl.e.onRelease(GV);
                return () => {
                  FV(), kV(), iV()
                }
              },
              coverHeld: () => Tl.e.isHeld(),
              touchStarting: () => {
                rl.m.measure(VV.getBoundingClientRect())
              },
              viewShown: FV,
              touchUiShown: () => tG.e.get("isTouchScreen"),
              ctrlCombosAreGames: ti.k,
              inspect: (VV, GV, FV) => {
                iV.checks(GV, FV) && kV(VV)
              },
              canLock: () => Rl(VV)
            }),
            MV = (0, Uk.e)(GV);
          return () => {
            fV(), IV(), (0, Oi.q)(null), MV(), XV()
          }
        }(YV, ((VV, GV, FV, kV, iV) => {
          wR(xV, (() => {
            xV.rings.input.writeRecord(VV, GV, FV, kV, iV)
          })), !zd && (0, Hl.d)(VV, iV) && (0, Hl.b)((() => {
            nI !== xV || EM || xV.isStopped || !zj() || Bj(xV, !1, "budget", !1)
          }))
        }), (() => mM), (VV => {
          var GV;
          null === (GV = wd) || void 0 === GV || GV.onEvent(VV)
        }));
        if (xV.isStopped) return yG(), null;
        yd = yG;
        const IG = () => !xV.isStopped && !JM;
        if (xV.isStopped) return null;
        ZM = (0, PG.T)((() => {
          "call" === (0, PG.s)() && xV.crash(qk.z, (0, PG.o)())
        }));
        const dG = (0, qk.P)(xV.rings.worker, (() => {
          Bj(xV, !1, document.hidden ? "all" : "budget")
        }));
        Id = function(VV, GV, FV) {
          return oR().then((VV => {
            let {
              prefetchWorldgenWorker: GV
            } = VV;
            GV()
          }), (() => {})), new Vy({
            module: (0, PG.x)(),
            decodeSettings: VV => {
              const GV = (0, VG.u)();
              if (null === GV) throw new Error("no game code to decode the world-gen seed with");
              return GV.decodeMapSettings(VV)
            },
            loadWorker: OR,
            onMapWithoutWorldgen: () => {
              tR((VV => {
                let {
                  stopWorldgenWorkerPrefetch: GV
                } = VV;
                GV()
              }))
            },
            onLoadFailed: VV => {
              (0, sk.reportWorldgenLoadFailure)(VV, bI)
            },
            onWorkerLost: (VV, GV) => {
              !async function(VV, GV, FV) {
                const kV = VV === bK || VV.startsWith(hK);
                if (!kV || GV) return void FV.report(kV);
                const iV = () => {
                  FV.report(!0)
                };
                let lV;
                try {
                  lV = await FV.scriptUrl()
                } catch {
                  return void iV()
                }
                await FV.staleOr({
                  site: qk.G,
                  error: new Error(`a world-gen worker's load failed (${VV}): ${lV}`),
                  urls: [lV]
                }, iV)
              }(VV, GV, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: VV
                  } = await oR();
                  return VV()
                },
                staleOr: (VV, GV) => aR(VV, GV, {
                  stillWanted: FV
                }),
                report: GV => {
                  (0, sk.reportWorldgenWorkerLost)(VV, GV, bI, {
                    build: (0, Nl.i)(),
                    ageMs: (0, Vi.E)()
                  })
                }
              })
            },
            traps: AR,
            onWorkerTrapped: (VV, GV, FV) => {
              (0, sk.reportWorldgenWorkerTrapped)(VV, GV, FV, bI)
            },
            onStartTimeout: VV => {
              (0, sk.reportWorkerStartTimeout)(qk.G, VV, bI)
            },
            onGaveUp: VV => {
              (0, sk.reportWorldgenGaveUp)(VV, bI)
            },
            onMemoryStats: VV => {
              var GV;
              null === (GV = jd) || void 0 === GV || GV.noteWorldgen(VV)
            },
            onMemoryGone: () => {
              var VV;
              null === (VV = jd) || void 0 === VV || VV.worldgenGone()
            },
            write: (FV, kV, iV, lV, fV) => {
              wR(VV, (() => {
                VV.rings.worker.writeWorkerRecord(FV, kV, iV, 0, lV, fV) || VV.crash(qk.G, `a world-gen record of kind ${kV} did not fit the worker-in ring`)
              })), GV()
            }
          })
        }(xV, dG, IG), Ld = function(VV, GV) {
          return new Mf({
            module: (0, PG.x)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: VV
              }, GV] = await Promise.all([FV.e(57).then((() => FV(55287))), Promise.resolve().then((() => FV(116))).then((VV => {
                let {
                  isMobile: GV
                } = VV;
                return GV()
              }), (() => !1))]);
              return {
                create: VV,
                count: (0, MF.e)(GV),
                maxKeptLightStates: GV || (0, XF.k)() ? 1 : void 0
              }
            },
            write: (FV, kV, iV, lV, fV, KV) => {
              (0, pl.p)(), wR(VV, (() => {
                VV.rings.worker.writeWorkerRecord(FV, kV, iV, lV, fV, KV) || VV.crash(qk.r, `a meshing record of kind ${kV} did not fit the worker-in ring`)
              })), GV()
            },
            onWorkerLost: VV => {
              (0, sk.reportWorkerLost)(qk.r, VV, bI)
            },
            onLightFault: (VV, GV) => {
              (0, sk.reportLightFault)(VV, GV, bI)
            },
            onStartTimeout: VV => {
              (0, sk.reportWorkerStartTimeout)(qk.r, VV, bI)
            },
            onMemoryStats: (VV, GV) => {
              var FV;
              null === (FV = jd) || void 0 === FV || FV.noteMeshWorker(VV, GV)
            },
            onMemoryGone: VV => {
              var GV;
              null === (GV = jd) || void 0 === GV || GV.meshWorkerGone(VV)
            },
            fail: (GV, FV) => {
              const kV = () => {
                VV.crash(qk.r, void 0 === FV ? GV : new Error(GV, {
                  cause: FV
                }))
              };
              void 0 !== FV ? aR({
                site: qk.r,
                error: FV
              }, kV) : kV()
            }
          })
        }(xV, dG), OL();
        const XG = (0, mf.n)(yF.clientSideServerUrls.staticUrl, {
            onTableFailed: VV => {
              aR({
                site: sk.MODEL_FEED_SITE,
                error: VV
              }, (() => {}), {
                stillWanted: IG
              })
            },
            packUrl: VV => {
              var GV, FV;
              return null !== (GV = null === (FV = Ij()) || void 0 === FV ? void 0 : FV.modelUrl(VV)) && void 0 !== GV ? GV : null
            }
          }),
          MG = function(VV, GV, FV) {
            const kV = FV => {
              var kV, iV;
              return null !== (kV = null === (iV = GV()) || void 0 === iV ? void 0 : iV.drawnUrl(FV)) && void 0 !== kV ? kV : VV.url(FV)
            };
            return (0, af.i)((0, gf.n)(kV), FV)
          }(XG, (() => Od), Ij),
          LG = KG.sessionPace(),
          jG = new gf.g(MG, (VV => {
            console.warn(`${gI} image ${VV.key.kind}:${VV.key.index}:${VV.key.word} failed`, VV.error)
          }), {
            pace: LG
          });
        cd = jG, pd = new Af(xV, MG, ((VV, GV) => {
          void 0 === GV ? console.warn(`${gI} ${VV}`) : Xj(VV, GV)
        }));
        const RG = new pf.h(XG, function(VV, GV) {
          let kV = !1,
            iV = null,
            lV = null;
          const fV = {
              onUnavailable: (FV, kV) => {
                lV ??= aR({
                  site: sk.MODEL_POOL_SITE,
                  error: FV,
                  urls: kV
                }, (() => {
                  (0, sk.reportModelPoolFailure)(FV, VV)
                }), {
                  stillWanted: GV
                })
              },
              onWorkerLost: GV => {
                (0, sk.reportWorkerLost)(sk.MODEL_POOL_SITE, GV, VV)
              },
              onModuleRetry: (GV, FV) => {
                (0, sk.reportModelsModuleRetry)(GV, FV, VV)
              }
            },
            KV = FV.e(59).then((() => FV(55290))).then((VV => {
              let {
                pageModelPool: GV
              } = VV;
              if (kV) return null;
              const FV = GV(fV);
              return iV = FV.unlisten, td = FV.pool, OL(), FV.pool
            }), (VV => (kV || fV.onUnavailable(VV, void 0), null)));
          return qd = () => {
            var VV;
            kV = !0, null === (VV = iV) || void 0 === VV || VV(), td = null
          }, (VV, GV) => KV.then((FV => {
            var kV;
            return null !== (kV = null === FV || void 0 === FV ? void 0 : FV.build(VV, GV)) && void 0 !== kV ? kV : (0, Uf.o)(VV, "the model workers did not load")
          })).then((VV => null !== lV && (0, Uf.i)(VV) ? lV.then((() => VV)) : VV))
        }(nV, IG), (VV => {
          VV.startup ? (GR(), aR({
            site: sk.MODEL_FEED_SITE,
            error: VV.error,
            urls: "" === VV.url ? void 0 : [VV.url]
          }, (() => {
            (0, sk.reportModelFailure)(VV, nV)
          }))) : (0, sk.reportModelFailure)(VV, nV)
        }), {
          pace: LG,
          onWritten: (VV, GV) => {
            jG.glbWritten(VV, GV)
          },
          onTaken: (VV, GV) => {
            jG.glbTaken(VV, GV)
          },
          onPackFileFailed: (VV, GV) => {
            console.warn(`${gI} the texture pack's model file ${VV} failed: the shipped one loads`, GV)
          }
        });
        Od = RG;
        const eG = new Of.c(xV);
        NI = eG, eG.swap((VV => {
          const GV = () => {
            (0, sk.reportTerrainTextureFailure)(VV, nV)
          };
          if (fM) return void GV();
          const FV = () => !fM,
            kV = null === VV.url ? void 0 : [VV.url];
          aR({
            site: qk.D,
            error: VV.error,
            urls: kV
          }, GV, {
            stillWanted: FV
          })
        })).then((VV => {
          null !== VV && (VV || xV.isStopped || console.warn(`${gI} the core refused the terrain textures: terrain draws untextured`), ud(xV))
        }));
        const gG = new Fk(xV, ((VV, GV) => {
          console.warn(`${gI} ${VV}`, ...void 0 === GV ? [] : [GV])
        }));
        gG.feed(), null !== MV && function(VV, GV, kV, iV, lV, fV) {
          let KV = null,
            IV = null,
            dV = !1;
          const XV = {
            textures: null,
            stop: () => {
              var VV, GV;
              dV = !0, null === (VV = IV) || void 0 === VV || VV(), null === (GV = KV) || void 0 === GV || GV(), Bf.b.setSettled(null), null !== hI && QM.clear(hI)
            }
          };
          sI = XV, IV = Mj().follow((IV => {
            null !== IV && Promise.all([FV.e(296), FV.e(62)]).then((() => FV(55264))).then((FV => {
              let {
                PackTextures: MV
              } = FV;
              if (dV || VV.isStopped) return;
              const LV = new MV({
                feed: IV,
                terrain: GV,
                backend: kV,
                stopped: () => VV.isStopped,
                landed: () => {
                  ud(VV)
                },
                packSwapped: () => {
                  (0, af.h)(iV), fV.feed((() => async function(VV) {
                    const GV = null === VV ? null : await VV.averageColours;
                    return null === GV ? kk() : Gk(GV)
                  }(LV.assets))), (0, Tf.j)(LV.files()), lV.refresh().then((VV => {
                    null !== VV && console.info(`${gI} texture pack models: ${VV.resent} of ${VV.delivered} files written again, ${VV.refetched} refetched`)
                  }))
                },
                settled: (VV, GV, FV) => {
                  var kV;
                  (Bf.b.setSettled({
                    state: VV,
                    files: GV
                  }), function(VV, GV, FV) {
                    const kV = null === VV.gameSource && (0, Nk.h)(VV.pack);
                    if (null === GV) return;
                    const iV = (0, xk.j)(GV.error),
                      lV = kV ? "settings" : GV.source;
                    yV.i.wX(xk.d, {
                      failure: iV,
                      source: lV,
                      pack: zk(VV)
                    }), (0, sk.reportTexturePackKeptOut)(lV, iV, GV.error, FV)
                  }(VV, FV, bI), null === FV) && function(VV) {
                    const GV = hI;
                    null !== GV && QM.apply(GV, VV).then((GV => {
                      GV && VV && console.info(`${gI} the texture pack's animations are in (${Object.keys(VV).length} files)`)
                    }))
                  }(null === (kV = VV.pack) || void 0 === kV ? void 0 : kV.animations)
                },
                settling: () => {
                  Bf.b.setSettled(null)
                },
                warn: Xj,
                maxTextureSize: () => Promise.resolve((0, Yk.Qb)(document.createElement("canvas")))
              });
              XV.textures = LV, KV = LV.start()
            }), (VV => {
              console.warn(`${gI} the texture pack's terrain didn't load: the built atlas stays`, VV)
            }))
          }))
        }(xV, eG, MV, jG, RG, gG);
        const YG = () => {
            xV.setTextureLayers("")
          },
          wG = VV => {
            (KF ??= FV.e(76).then((() => FV(55298))).then((VV => {
              let {
                TEXTURE_NAMES: GV
              } = VV;
              return GV
            }), (VV => {
              throw KF = null, VV
            })), KF).then((VV => {
              xV.setTextureLayers(VV) || xV.isStopped || (console.warn(`${gI} the core refused the texture names: textured Boxes draw textureNotFound`), YG())
            }), (GV => {
              if (xV.isStopped) return;
              const [FV, ...kV] = VV;
              void 0 === FV ? aR({
                site: sk.TEXTURE_NAMES_SITE,
                error: GV
              }, (() => {
                console.warn(`${gI} the texture names didn't load, so textured Boxes draw textureNotFound`, GV), YG()
              }), {
                stillWanted: IG
              }) : setTimeout((() => {
                wG(kV)
              }), FV)
            }))
          };
        if (wG(UI), null !== MV && !await async function(VV, GV, FV, kV, iV, lV) {
            var fV;
            const KV = (0, Yk.hb)(FV);
            if (null === KV) return VV.crash(wI, new Error(`this ${kV} build has no openRenderer`)), !1;
            let yV;
            vX = KV, (0, tF.i)(KV);
            try {
              var IV, dV, XV, MV;
              const fV = null !== (IV = null === (dV = PI) || void 0 === dV ? void 0 : dV.pagePreviews()) && void 0 !== IV ? IV : null,
                LV = null !== (XV = null === (MV = PI) || void 0 === MV ? void 0 : MV.previewModule(FV)) && void 0 !== XV ? XV : null;
              if (null === fV || null === LV) {
                null === fV || void 0 === fV || fV.endSession(!1), yV = (0, nF.f)().sampleCount, await (0, Yk.f)(GV, KV, lV, Kj, yV, await iV), eF.b.noteOpened();
                const VV = (0, Yk.x)(FV);
                null === VV && console.warn(`${gI} this ${kV} build has no image registry: sky and model images won't show`), (0, of.h)(VV)
              } else {
                (0, xf.g)() && await (0, OG.m)();
                const FV = (0, xf.P)();
                if (null !== FV) {
                  const GV = (0, Ok.k)(KV),
                    kV = `${FV.why}${void 0===GV?"":` (${GV.message})`}`;
                  return VV.crash(sk.RENDER_RELOAD_SITE, FV.webgpu ? new Error(kV) : new sk.GraphicsLostError(kV)), !1
                }
                yV = await fV.bindSession(LV, GV, (async VV => (0, Yk.K)(KV, wI, lV, VV, Kj, await iV)))
              }
            } catch (vG) {
              return function(VV) {
                if (!BM || !(0, wk.l)(VV) || (0, xf.g)()) return !1;
                if (!(0, QG.m)()) return QG.s && (VV.message += kj), !1;
                return (0, QG.y)(), (0, sk.reportGlOpenReload)(VV.message), ij(), lj(`the renderer couldn't open (${VV.message})`), !0
              }(vG) || VV.crash(wI, vG), !1
            }(function(VV, GV) {
              const FV = VV,
                {
                  requestCapture: kV,
                  takeCapture: iV
                } = FV;
              if ("function" !== typeof kV || "function" !== typeof iV) return;
              const lV = {
                request() {
                  kV.call(FV, GV)
                },
                take() {
                  var VV;
                  return null !== (VV = iV.call(FV)) && void 0 !== VV ? VV : null
                }
              };
              window[KK] = lV
            })(GV, yV), zX = yV, uX = !0;
            const LV = performance.now();
            return ZX.boundAtMs = null !== (fV = (0, xf.R)()) && void 0 !== fV ? fV : LV, nd = LV, ZX.indirectHangs = (0, xf.I)(), ZX.restoresSkipped = (0, xf.W)(), console.info(`${gI} ${kV} renderer bound at ${Math.round(LV)} ms`), !VV.isStopped
          }(xV, PV, vV, MV, jV, wV)) return null;
        Dd = "webgl" === MV ? (0, XK.g)(vV) : null;
        const qG = Dd;
        null !== qG && (0, MK.m)((() => qG.ZY()));
        null !== Dd && null !== gV && Dd.ensure(gV).catch((VV => {
          console.warn(`${gI} WebGL2's ${gV} look did not load: a join asks again`, VV)
        }));
        null !== MV && null !== oV && (QX = new Xl(oV, wV !== YV, {
          runMid: VV => EM || zd ? ik.$b.Refused : xV.renderMid(VV),
          midRefusal: VV => EM || zd ? Wd : xV.midRefusal(VV),
          inGame: () => mM && Nj() && oj()
        }));
        if (null !== MV) {
          var AG, TG, cG;
          (0, NG.m)(MV);
          const VV = function(VV, GV, FV) {
            return {
              canvas: GV,
              maxTextureSize: Sf,
              drawing: FV,
              resize: (VV, GV, FV) => {
                (0, Oi.w)(ik.Kb.Resize, 0, VV / FV, GV / FV, (0, Oi.m)(FV))
              },
              restoreSize: () => {
                const GV = (0, nF.m)(VV);
                null !== GV && (0, Oi.w)(ik.Kb.Resize, 0, GV.cssWidth, GV.cssHeight, (0, Oi.m)(GV.renderScale))
              },
              onFrameDrawn: VV => (Pf.add(VV), () => {
                Pf.delete(VV)
              })
            }
          }(YV, wV, (() => !xV.isStopped && Nj()));
          rX = VV, FV.e(281).then((() => FV(39091))).then((GV => {
            let {
              devTools: FV
            } = GV;
            xV.isStopped || FV.setHost(nf(VV))
          }), (VV => {
            console.warn(`${gI} the developer tools didn't load: no captures this session`, VV)
          }));
          const GV = "webgpu" === MV && null !== (AG = null === XV || void 0 === XV || null === (TG = XV.adapter) || void 0 === TG ? void 0 : TG.vendor) && void 0 !== AG ? AG : null;
          bX = {
            backend: MV,
            canvas: wV,
            element: YV,
            fallbackReason: null !== (cG = null === XV || void 0 === XV ? void 0 : XV.reason) && void 0 !== cG ? cG : null,
            adapterVendor: GV
          }, Yj();
          try {
            (0, pl.B)(MV, wV, GV)
          } catch (vG) {
            (0, pl.D)(), console.error(`${gI} the quality steps didn't start`, vG)
          }
        }
        const {
          storagePullBreaks: pG,
          splitPassBreaks: aG
        } = await jV;
        aG && console.warn(`${gI} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const BG = function(VV, GV, FV) {
          var kV;
          const iV = null !== (kV = null === VV || void 0 === VV ? void 0 : VV.reason) && void 0 !== kV ? kV : "none";
          return LK.has(iV) ? {
            messageKey: GV ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === iV && "override" === (null === VV || void 0 === VV ? void 0 : VV.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: jK.has(iV) && !FV ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(XV, (0, gF.l)(), (0, wF.e)());
        if ((0, zi.o)("webgpuloss")) {
          var mG, DG;
          const VV = {
            backend: MV,
            reason: null !== (mG = null === XV || void 0 === XV ? void 0 : XV.reason) && void 0 !== mG ? mG : null,
            source: null !== (DG = null === XV || void 0 === XV ? void 0 : XV.source) && void 0 !== DG ? DG : null,
            storagePullBreaks: pG,
            noWebGpu: BG.messageKey
          };
          (0, wK.c)((GV => {
            GV.noteWasmPick(VV)
          }))
        }
        const JG = "webgpu" === MV || "webgl" === MV && (dK.h || (0, IK.q)());
        if (md = (0, oG.h)(JG ? xV : null, JG && null !== (fV = null === (KV = PI) || void 0 === KV ? void 0 : KV.pagePreviews().DL) && void 0 !== fV ? fV : null, BG, Xj, XV, JG ? Dd : null), EM) return null;
        if (iG.reserveAtJoin((0, Rf.j)(null !== zV && void 0 !== zV ? zV : Sk.g)), xV.isStopped) return null;
        const EG = function() {
            const VV = (0, lK.h)();
            return null === VV ? null : new fK(VV)
          }(),
          uG = VV => {
            var GV, FV;
            if (nI === xV) {
              if (Pd = Sd, Sd = performance.now(), xd = !1, null !== EG && void 0 !== EG && EG.skips(VV, oj())) return bd++, void requestAnimationFrame(uG);
              if (null === (GV = QX) || void 0 === GV || GV.animationFrame(VV), null !== hX) try {
                hX.animationFrame(VV)
              } catch (vG) {
                Oj(vG)
              }
              if (function(VV, GV) {
                  return GV && !EM && !zd && zj() && Nj() && VV.framePaces(performance.now())
                }(xV, mM)) {
                var kV;
                if (bd++, RM.animationFrame(Sd, "paced", mM), xV.writePendingInput(), (0, QV.g)(VV, mj), wj(!1, VV), null !== hX) try {
                  hX.framePaced()
                } catch (vG) {
                  Oj(vG)
                }
                return null === (kV = QX) || void 0 === kV || kV.afterAnimationFrame(VV, "paced", Sd), void requestAnimationFrame(uG)
              }
              Bj(xV, mM, "budget", !0, "animationFrame") && (RM.animationFrame(Sd, xV.lastFrameKind, mM), (0, OF.j)(xV.lastFrameKind) && Nj() && (0, QV.g)(VV, mj), wj(mM && qM, VV), cM.frame(xV.lastFrameKind, mM && Nj(), VV), pM.frame(xV.lastFrameKind, mM && Nj()), (0, OF.c)(xV.lastFrameKind) && gF.K.drew(), yR(xV), iG.afterFrame(), null === (FV = QX) || void 0 === FV || FV.afterAnimationFrame(VV, xV.lastFrameKind, Sd), requestAnimationFrame(uG))
            }
          },
          ZG = () => {
            requestAnimationFrame(uG), xV.warmBeforeJoin((0, zl.c)(null), qk.o.Home)
          };
        ! function(VV, GV) {
          return function(VV, GV, FV) {
            return "after_answer" === FV && VV && "webgpu" !== GV
          }(VV, GV, lF.e.wasm_boot_after_matchmake_v1)
        }(BM, MV) ? ZG(): (0, kF.i)(EI).then((() => {
          EM || xV.isStopped || ZG()
        }));
        0 === SM && function(VV) {
          if (VV.has("inputLog") && (0, ul.h)((VV => {
              let {
                action: GV,
                down: FV,
                press: kV
              } = VV;
              console.info(`${Zl} input ${GV} ${FV?"down":"up"} press ${kV} at ${performance.now().toFixed(1)}`)
            })), VV.has("inputDump")) {
            const VV = [];
            Wl = VV, Object.assign(window, {
              bloxdInputDump: () => VV.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return Yd = function(VV) {
          let GV = null;
          const FV = () => {
              null !== GV && (clearInterval(GV), GV = null)
            },
            kV = () => {
              document.hidden ? GV ??= setInterval((() => {
                cR(VV) || FV()
              }), CI) : FV()
            };
          return document.addEventListener("visibilitychange", kV), kV(), () => {
            FV(), document.removeEventListener("visibilitychange", kV)
          }
        }(xV), xV
      })(VV).then((VV => {
        var FV;
        (GV(bI), kd(null !== VV), null !== VV ? (AV = performance.now(), uV("ok"), eM.reach("core_ready", performance.now())) : (EV(), eM.done()), Vd(VV), null === VV) ? null === (FV = PI) || void 0 === FV || FV.pagePreviews().endSession(null === (0, PG.s)()): Ed("booted")
      }), (VV => {
        GV(bI), kd(!1), EV(), eM.done(), Vd(null), lR({
          site: oI,
          error: VV,
          header: null
        }, bI)
      }))
    }

    function hM() {
      const VV = hI;
      null !== VV && HM().then((GV => {
        let {
          pageBuiltInAnimationPack: FV
        } = GV;
        FV().provide(VV)
      }), (VV => {
        console.warn(`${gI} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, VV)
      }))
    }
    const QM = new class {
      constructor(VV) {
        this.deps = VV, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(VV, GV) {
        return this.load(VV, GV, 0)
      }
      async load(VV, GV, FV) {
        var kV;
        const iV = ++this.latest,
          lV = this.deps.compiler;
        if (void 0 === GV || null === GV || "object" !== typeof GV || 0 === Object.keys(GV).length || null === lV) return this.drop(VV), !1;
        if ((null === (kV = this.held) || void 0 === kV ? void 0 : kV.module) === VV && (0, Lk.Rc)(this.held.files, GV)) return !1;
        try {
          const [FV, kV] = await Promise.all([lV(), this.deps.builtIns()]);
          if (iV !== this.latest) return !1;
          const fV = await FV(GV, gk, {
            builtIns: kV
          });
          if (iV !== this.latest) return !1;
          const KV = this.call(VV, fV);
          if (void 0 === KV) throw new ek("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: VV,
              files: GV
            },
            function(VV) {
              for (let GV = 0; GV + 2 < VV.length; GV += 3) {
                ("error" === VV[GV] ? console.error : console.warn)(`Animation for the texture pack: ${VV[GV+1]}: ${VV[GV+2]}`)
              }
            }(KV), !0
        } catch (KV) {
          var fV;
          if (iV !== this.latest) return !1;
          this.drop(VV), 0 === FV && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", KV);
          const kV = (null !== (fV = this.deps.retryAfterMs) && void 0 !== fV ? fV : Rk)[FV];
          return void 0 === kV || KV instanceof ek || (0, jk.j)(VV) || setTimeout((() => {
            iV === this.latest && this.load(VV, GV, FV + 1)
          }), kV), !1
        }
      }
      call(VV, GV) {
        try {
          return VV.Qv(GV)
        } catch (FV) {
          throw (0, jk.m)(VV, FV), FV
        }
      }
      clear(VV) {
        this.latest++, this.drop(VV)
      }
      drop(VV) {
        const GV = this.held;
        if (this.held = null, (null === GV || void 0 === GV ? void 0 : GV.module) === VV && !(0, jk.j)(VV)) try {
          this.call(VV, null)
        } catch {}
      }
    }({
      compiler: Ik.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: VV
        } = await HM();
        return VV().whenSet()
      },
      warn: Xj
    });
    async function VL(VV, GV) {
      let kV = !1;
      await GL({
        matchmake: async () => {
          const {
            guestJoinTarget: iV,
            guestJoinWithPack: lV
          } = await FV.e(158).then((() => FV(55208)));
          return kV ? iV(VV, GV, jj()) : (kV = !0, lV(VV, GV, (GV => Rj(VV, GV)), jj))
        },
        onFailure: VV => {
          (0, sk.showJoinFailure)(VV, bI)
        },
        rejoin: AL,
        invalidateTrafficCode: TL
      })
    }
    async function GL(VV) {
      var GV;
      let {
        matchmake: FV,
        onFailure: iV,
        rejoin: lV,
        invalidateTrafficCode: fV,
        pageReady: KV,
        signal: yV
      } = VV;
      const IV = () => !0 === (null === yV || void 0 === yV ? void 0 : yV.aborted);
      let dV;
      null === (GV = vM) || void 0 === GV || GV.cancel();
      const XV = Bf.b.rejoinHold();
      dX = null, Wj(), (0, ki.g)();
      const MV = (0, Vi.fb)("wasm", RR);
      let LV = !1,
        jV = performance.now();
      try {
        if (!await ld) return {
          kind: "stopped"
        };
        if (IV()) return {
          kind: "uG"
        };
        nM().catch((() => {}));
        let VV = await FV();
        var eV, gV;
        if (jV = performance.now(), !IV()) jR(null !== (eV = null === (gV = VV.target.session) || void 0 === gV ? void 0 : gV.gameNameWithVariation) && void 0 !== eV ? eV : null);
        const GV = () => performance.now() - VV.matchedAt <= VV.freshMs,
          kV = iL(VV.target).catch((() => {}));
        if (GV() && !IV() && (dV = new ff(VV.target, {
            signal: yV
          })), IV()) {
          if (WM) return {
            kind: "uG"
          }
        } else iR();
        const iV = performance.now();
        let fV = () => {};
        IV() || (fV = function(VV, GV) {
          ZV(), VV || aV || null !== pV && "ok" !== pV || (aV = !0, (0, RV.X)("wasm_boot_wait", performance.now(), `${cV}:${GV()}:${(0,wV.l)()}`)), DV++;
          let FV = !1;
          return () => {
            FV || (FV = !0, DV--)
          }
        }(QI, HG.k), null === yV || void 0 === yV || yV.addEventListener("abort", fV, {
          once: !0
        }));
        const XV = await Fd;
        if (fV(), null === yV || void 0 === yV || yV.removeEventListener("abort", fV), null === XV) return {
          kind: "stopped"
        };
        var YV;
        if (function(VV) {
            var GV, FV;
            if (oV.c.markGameEngineConstructed(), TV) return;
            TV = !0;
            const kV = Math.max(VV, null !== (GV = tV) && void 0 !== GV ? GV : VV);
            (0, OV.g)("ready", Math.max(0, (null !== (FV = qV) && void 0 !== FV ? FV : kV) - kV) / 1e3)
          }(iV), IV() || (null !== qV && null !== AV ? (0, RV.X)("wasm_core_ready", AV) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), VV.target.session && Md(VV.target.session.gameNameWithVariation)), await kV, !GV() && !IV()) null === (YV = dV) || void 0 === YV || YV.rematched(), VV = await FV(), jV = performance.now();
        if (IV()) return {
          kind: "uG"
        };
        const MV = await async function(VV) {
          var GV, FV, kV;
          let {
            signal: iV,
            rejoin: lV = null,
            early: fV,
            pageReady: KV
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== iV && void 0 !== iV && iV.aborted) throw new DOMException("the join was left", "AbortError");
          const yV = (IV = TX, dV = performance.now(), null !== IV && dV - IV < xl);
          var IV, dV;
          TX = null;
          const XV = new AbortController,
            MV = null !== (GV = null === (FV = VV.session) || void 0 === FV ? void 0 : FV.gameNameWithVariation) && void 0 !== GV ? GV : null;
          jR(MV), yL({
            controller: XV,
            game: MV
          }), cX = null, null === (kV = mX) || void 0 === kV || kV.abort(), mX = null, CX = !1, UX = null, JX.clear();
          const LV = () => {
            (0, IF.l)(XV, (0, IF.g)(iV))
          };
          null === iV || void 0 === iV || iV.addEventListener("abort", LV, {
            once: !0
          }), iR();
          try {
            var jV, eV, gV, YV, wV, oV, OV, tV, qV;
            const GV = await Fd;
            if (null === GV || GV.isStopped || EM) throw new Error("no core is running to join a game with");
            const FV = (0, zl.c)(null !== (jV = null === (eV = VV.session) || void 0 === eV ? void 0 : eV.gameNameWithVariation) && void 0 !== jV ? jV : null);
            let kV = FL(null !== (gV = null === fV || void 0 === fV ? void 0 : fV.answered()) && void 0 !== gV ? gV : null);
            if (GV.warmBeforeJoin(FV, qk.o.Play, kV), VV.session && null !== md) {
              const GV = await fL(md.join(VV.session.gameNameWithVariation), XV.signal);
              if ((0, zi.o)("webgpuloss")) {
                const FV = VV.session.gameNameWithVariation,
                  kV = md.couldntRunInJoinedGame();
                (0, wK.c)((VV => VV.noteWasmJoin(FV, GV, kV)))
              }
              if (null !== GV) throw new oG.d(GV)
            } else null !== md && await fL(md.joinWithoutGame(), XV.signal);
            GV.setAmbient((TV = Ki.shaderPackPage.presetLabel(!0 === (null === (YV = md) || void 0 === YV ? void 0 : YV.runsInJoinedGame())), Xi({
              flagOn: (0, yi.f)(),
              forced: (0, yi.h)(),
              gpuOff: (0, Ii.d)(),
              mobile: "undefined" !== typeof window && (0, Fi.isMobile)(),
              preset: TV,
              debug: (0, yi.d)(),
              tier: (0, yi.l)(),
              armB: (0, yi.c)()
            })));
            const [, , , {
              joinRoom: iV
            }] = await fL((0, iF.d)(Promise.all([(0, VG.i)(GV), iL(VV), null === KV || void 0 === KV ? void 0 : KV(), nM(), Cd()]), XV.signal), XV.signal), IV = VV.session, dV = IV ? {
              ...aL,
              attachSocket: GV => {
                const FV = EL(GV, VV.endpoint);
                var kV;
                null !== FV && (LX = {
                  conn: FV,
                  info: IV
                }, null === (kV = jX) || void 0 === kV || kV(IV.playerDbId));
                return FV
              }
            } : aL, MV = (0, iF.h)(XV.signal), LV = {
              ...dV,
              attachSocket: VV => (MV(), dV.attachSocket(VV)),
              seatTaken: VV => {
                const iV = FL(VV);
                IX === XV && iV !== kV && (kV = iV, GV.warmBeforeJoin(FV, qk.o.Play, iV))
              }
            }, AV = await iV(LV, VV, {
              signal: XV.signal,
              early: fV
            }).finally(MV).catch((VV => {
              throw function(VV) {
                if (!(VV instanceof XG.c)) return VV;
                if ("roomError" === VV.stage && null !== UX) return kL(new XG.c(VV.message, VV.stage, VV.code, UX), VV);
                const GV = "closed" === VV.stage && null !== pX ? JX.get(pX.conn) : void 0;
                return void 0 === GV ? VV : kL(new XG.c(VV.message, VV.stage, GV.code, null, VV.socketOpened), VV)
              }(VV)
            }));
            if (IX !== XV) throw AV.leave(), new DOMException("the join was left", "AbortError");
            RL(AV), (0, Cf.d)().join(), null === (wV = Ld) || void 0 === wV || wV.newGame();
            const cV = function(VV, GV) {
              var FV, kV;
              const {
                session: iV
              } = VV, lV = void 0 === iV ? VV.joinOptions.lobbyName : iV.lobbyName;
              return {
                endpoint: VV.endpoint,
                game: null !== (FV = null === iV || void 0 === iV ? void 0 : iV.gameNameWithVariation) && void 0 !== FV ? FV : VV.roomName,
                lobby: String(null !== lV && void 0 !== lV ? lV : null),
                sessionId: GV,
                postCookies: null !== (kV = VV.postCookies) && void 0 !== kV ? kV : null
              }
            }(VV, AV.seat.sessionId);
            yX.set(AV, cV), Ff(cV);
            const pV = performance.now(),
              aV = {
                conn: AV.conn,
                rejoin: lV,
                game: null !== (oV = null === (OV = VV.session) || void 0 === OV ? void 0 : OV.gameNameWithVariation) && void 0 !== oV ? oV : "",
                joinedAt: pV,
                rejoinedAt: yV ? pV : null,
                overflow: null
              };
            eX = aV,
              function(VV, GV) {
                HL();
                const FV = {
                  endpoint: GV,
                  roomId: VV.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Zk({
                    reconnect: (VV, GV, kV) => async function(VV, GV, FV, kV) {
                      const {
                        roomId: iV,
                        roomToken: lV
                      } = xL(VV, GV), fV = nI;
                      if (null === fV || fV.isStopped || EM) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: KV
                      } = await fL(nM(), FV), yV = {
                        ...aL,
                        attachSocket: GV => gX !== VV || 0 === VV.heldConn ? (GV.close(), null) : EL(GV, VV.endpoint, !0)
                      };
                      return KV(yV, VV.endpoint, iV, lV, {
                        signal: FV,
                        onAttached: kV
                      })
                    }(FV, VV, GV, kV),
                    releaseSeat: VV => {
                      !async function(VV, GV) {
                        const {
                          roomId: FV,
                          roomToken: kV
                        } = xL(VV, GV);
                        try {
                          const {
                            leaveHeldSeat: GV
                          } = await nM();
                          await GV(VV.endpoint, FV, kV)
                        } catch (iV) {
                          console.warn(`${gI} the held seat of a game left while it reconnected couldn't be released`, iV)
                        }
                      }(FV, VV)
                    },
                    isLive: () => gX === FV && null !== eX && !EM,
                    KU: VV => {
                      AX = VV, PL()
                    },
                    onReconnected: VV => {
                      ! function(VV) {
                        const GV = KX;
                        if (null !== GV && GV !== VV) {
                          const FV = yX.get(GV);
                          void 0 !== FV && yX.set(VV, FV), oM === GV && (oM = VV),
                            function(VV, GV) {
                              WF === VV && (WF = GV)
                            }(GV, VV), GV.detach()
                        }
                        RL(VV)
                      }(VV)
                    },
                    onGaveUp: (VV, GV) => {
                      ! function(VV, GV, FV) {
                        var kV, iV;
                        console.warn(`${gI} gave up reconnecting (${FV.reason}, ${FV.attempts} attempts)`, FV.lastError), (0, sk.reportReconnectGaveUp)(FV, bI);
                        const lV = null !== (kV = null === (iV = eX) || void 0 === iV ? void 0 : iV.rejoin) && void 0 !== kV ? kV : null;
                        nL(VV, "gaveUp"), gL();
                        const fV = {
                          code: VV.dropCode,
                          name: null,
                          reason: aI,
                          canReconnect: !GV,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        pL(fV, GV ? null : lV, !1, {
                          reasonKey: BI,
                          canPlayAgain: GV
                        })
                      }(FV, VV, GV)
                    }
                  })
                };
                gX = FV, null !== YX && YX.conn === VV.conn && FV.resume.onInitialInfo(YX)
              }(AV, VV.endpoint), performance.mark(FK.f), null === (tV = GM) || void 0 === tV || tV.joined(), null === (qV = FM) || void 0 === qV || qV.joined(), (0, RV.X)("wasm_joined", pV), eM.reach("joined", pV), GV.warmBeforeJoin(new Uint32Array, qk.o.Joined), setTimeout((() => {
                KX === AV && (0, RV.x)()
              }), 0), hM(), console.info(`${gI} joined ${VV.roomName} as ${AV.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const BV = cX;
            cX = null, null !== BV && oL(aV, BV.mask, BV.frames);
            const mV = JX.get(AV.conn);
            return JX.clear(), void 0 !== mV && (RL(null), cL(AV.conn, mV.code, mV.reason)), AV
          } finally {
            var AV;
            null === iV || void 0 === iV || iV.removeEventListener("abort", LV), IX === XV && jL(KX, null), (null === (AV = pX) || void 0 === AV ? void 0 : AV.join) === XV && (pX = null)
          }
          var TV
        }(VV.target, {
          signal: yV,
          rejoin: lV(VV.target),
          early: dV,
          pageReady: KV
        });
        return LV = !0, {
          kind: "joined",
          game: MV
        }
      } catch (mV) {
        if (mV instanceof DOMException && "AbortError" === mV.name || IV()) return {
          kind: "uG"
        };
        if (EM) return {
          kind: "stopped"
        };
        if (CX && (CX = !1, await fV().catch((VV => {
            console.warn(`${gI} the cached traffic code could not be dropped`, VV)
          }))), !WM && null === await Fd) return {
          kind: "stopped"
        };
        if (mV instanceof oG.d) return iV(mV, performance.now() - jV), {
          kind: "failed",
          error: mV,
          reloading: !1
        };
        const VV = mV instanceof XG.c && mV.code === kV.e.outdatedVersion.code,
          GV = () => null === KX,
          FV = await aR({
            site: sk.JOIN_SITE,
            error: mV,
            outdated: VV
          }, (() => {
            iV(mV, performance.now() - jV)
          }), {
            stillWanted: GV
          });
        return {
          kind: "failed",
          error: mV,
          reloading: FV
        }
      } finally {
        var BV;
        LV || MV.end(), Bf.b.releaseHold(XV);
        const VV = null === (BV = dV) || void 0 === BV ? void 0 : BV.release();
        VV && (0, sk.reportUnusedSeat)(VV, bI)
      }
    }

    function FL(VV) {
      return VV ? function(VV, GV) {
        const FV = VV.room.metadata;
        if ("object" !== typeof FV || null === FV || !("lightingOverride" in FV)) return;
        const kV = FV.lightingOverride;
        return "boolean" === typeof kV ? kV : null === kV ? GV : void 0
      }(VV, tG.e.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function kL(VV, GV) {
      return VV.stack = GV.stack, VV
    }

    function iL(VV) {
      return VV.session ? Xd.forJoin(VV.session.gameNameWithVariation) : Promise.resolve()
    }

    function lL(VV, GV) {
      Xd.ahead(VV, GV)
    }

    function fL(VV, GV) {
      return (0, IF.t)(GV), new Promise(((FV, kV) => {
        const iV = () => {
          kV((0, IF.g)(GV))
        };
        GV.addEventListener("abort", iV, {
          once: !0
        }), VV.then((VV => {
          GV.removeEventListener("abort", iV), FV(VV)
        }), (VV => {
          GV.removeEventListener("abort", iV), kV(VV)
        }))
      }))
    }

    function KL() {
      yL(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function yL(VV) {
      var GV, FV, kV;
      let iV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var lV;
      (null !== KX && LL(), Uj(null === VV ? "left" : "replaced"), null === VV && eM.done(), null === (GV = FM) || void 0 === GV || GV.left(), function() {
        const VV = gX;
        null !== VV && nL(VV, "left")
      }(), null === Kd || Kd.left) || (Kd.left = !0, null === (lV = (0, VG.g)()) || void 0 === lV || lV.socketLeft(), (0, LV.o)({
        websocketUrl: null
      }));
      IX && (0, IF.l)(IX, new DOMException("the join was left", "AbortError")), gL(null !== VV), null === (FV = md) || void 0 === FV || FV.leave();
      const fV = KX;
      null !== VV && Bf.b.setGame(VV.game), jL(null, null !== (kV = null === VV || void 0 === VV ? void 0 : VV.controller) && void 0 !== kV ? kV : null), (0, Cf.d)().leave(iV), null === fV || void 0 === fV || fV.leave(), null === VV && (XL = !0, ML()), eL(0), (0, FF.f)()
    }

    function IL() {
      return null !== nI && 0 !== (nI.headerWord(lk.S.LoadSteps) & lk.ab.PlayerBound) && zj() && !cM.isShown()
    }

    function dL() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const GV = performance.now();
      return (0, Bk.l)(VV, GV - aX, GV - BX)
    }
    let XL = !1;

    function ML() {
      const VV = nI;
      !XL || zd || mM || (XL = !1, EM || null === VV || VV.isStopped || VV.releaseLeftGame())
    }

    function LL() {
      if (null !== hX) try {
        hX.joinedGameChanging()
      } catch (VV) {
        Oj(VV)
      }
    }

    function jL(VV, GV) {
      null !== GV && GV !== IX && (AM = document.hidden), null === VV ? TM.end() : null === KX && TM.join(IL), VV !== KX && LL(), KX = VV, IX = GV, OM.joined(VV), null === KX && null === IX || (XL = !1), null === KX && null === IX && Bf.b.setGame(void 0)
    }

    function RL(VV) {
      jL(VV, IX)
    }

    function eL(VV) {
      const GV = nI;
      return null !== uI && !EM && null !== GV && !GV.isStopped && (!!uI(XG.f, 0, (0, XG.v)(VV)) && (VX = !0, 0 === VV || zd || Bj(GV, !1, "all"), !0))
    }

    function gL() {
      var VV, GV;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Vi.h)();
      const FV = null !== (VV = null === (GV = eX) || void 0 === GV ? void 0 : GV.overflow) && void 0 !== VV ? VV : null;
      eX = null, null !== FV && (0, sk.reportEventOverflow)(FV, bI)
    }

    function YL() {
      null !== KX || null !== IX ? KL(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : uL()
    }

    function wL(VV, GV) {
      console.warn(`${gI} the event buffer refused records in ${GV} frames (categories ${VV})`), EM || (null !== eX ? oL(eX, VV, GV) : null !== IX && function(VV, GV, FV) {
        var kV;
        const iV = function(VV, GV) {
          return null === VV ? "drop" : VV.activated ? "keep" : 0 !== (GV & lk.I.NetSession) ? "fail" : "drop"
        }((null === (kV = pX) || void 0 === kV ? void 0 : kV.join) === VV ? pX : null, GV);
        "keep" === iV ? cX = {
          mask: GV,
          frames: FV
        } : "fail" === iV && (0, IF.l)(VV, new Error("the join's net session was lost to an event overflow"))
      }(IX, VV, GV))
    }

    function oL(VV, GV, FV) {
      const kV = VV.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      kV.frames += FV, kV.acks++, kV.mask |= GV;
      const iV = function(VV, GV, FV) {
        if (0 === (VV & lk.I.NetSession)) return "none";
        const kV = null !== GV.rejoinedAt && FV - GV.rejoinedAt < sl;
        return null === GV.rejoin || kV ? "fail" : "rejoin"
      }(GV, VV, performance.now());
      "none" !== iV && queueMicrotask((() => {
        if (eX !== VV) return;
        const GV = "rejoin" === iV && dL();
        kV.outcome = GV ? "rejoined" : "failed", pL(function(VV, GV) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: VV,
            automaticallyReconnect: GV,
            requiresRefresh: !1
          }
        }(null !== VV.rejoin, GV), VV.rejoin, GV), KL(), GV && (TX = performance.now())
      }))
    }

    function OL() {
      BM && function(VV, GV) {
        let {
          mesh: FV,
          worldgen: kV,
          modelPool: iV
        } = VV;
        "landingPage" === GV ? (null === FV || void 0 === FV || FV.stopWorkers(), null === kV || void 0 === kV || kV.stopWorker(), null === iV || void 0 === iV || iV.stopWorkers()) : ((0, tG.h)(GV) || "inGame" === GV) && (null === FV || void 0 === FV || FV.restartWorkers(), null === iV || void 0 === iV || iV.startWorkers())
      }({
        mesh: Ld,
        worldgen: Id,
        modelPool: td
      }, tG.e.get("gameState"))
    }

    function tL(VV) {
      mM = VV, DM && qL(DM, VV), ML()
    }

    function qL(VV, GV) {
      VV.style.visibility = GV ? "visible" : "hidden"
    }

    function AL(VV) {
      var GV;
      const FV = VV.roomName,
        kV = null !== (GV = VV.joinOptions.lobbyName) && void 0 !== GV ? GV : null;
      return () => {
        VL(FV, kV)
      }
    }

    function TL() {
      return FV.e(158).then((() => FV(55208))).then((VV => {
        let {
          invalidateGuestTrafficCode: GV
        } = VV;
        return GV()
      })).catch((VV => {
        console.warn(`${gI} the cached traffic code could not be dropped`, VV)
      }))
    }

    function cL(VV, GV, FV) {
      var iV, lV, fV;
      let KV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (EM) return;
      if ((null === (iV = eX) || void 0 === iV ? void 0 : iV.conn) !== VV) return void(null !== IX && JX.set(VV, {
        code: GV,
        reason: FV
      }));
      Uj("lost");
      const yV = (null === (lV = oM) || void 0 === lV ? void 0 : lV.conn) !== VV,
        {
          rejoin: IV,
          game: dV,
          joinedAt: XV
        } = eX;
      gL(), HL();
      const MV = (0, IG.f)(GV, (0, bl.d)(VV));
      if (console.info(`${gI} the game's connection closed with code ${GV} (${null!==(fV=MV.name)&&void 0!==fV?fV:"unrecognised"})`), GV === kV.e.gameOrPluginKick.code || KV || (0, sk.reportDisconnect)(MV, bI, {
          closeReason: FV,
          sinceJoinedMs: performance.now() - XV,
          game: dV
        }), MV.requiresRefresh) {
        const VV = "outdatedVersion" === MV.name,
          FV = new Error(`the game's connection closed with code ${GV}`),
          kV = () => null === eX && null === IX;
        return void aR({
          site: sk.JOIN_SITE,
          error: FV,
          outdated: VV
        }, (() => {
          kV() && pL(MV, null, !1)
        }), {
          stillWanted: kV
        })
      }
      const LV = MV.canReconnect ? IV : null,
        jV = null !== LV && (MV.automaticallyReconnect || yV && AM && "inactivity" === MV.name) && dL(GV);
      pL(MV, LV, jV)
    }

    function pL(VV, GV, FV) {
      var iV;
      let lV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (JM) return;
      Bf.b.unwantedLeave(FV && null !== GV && 0 === DX.size), null === (iV = mX) || void 0 === iV || iV.abort();
      const fV = new AbortController;
      mX = fV;
      const KV = null === GV ? null : () => {
        fV.signal.aborted || (fV.abort(), GV())
      };
      if (FV && null !== KV) {
        const GV = VV.code === kV.e.roomOutOfMemory.code;
        aX = performance.now(), GV && (BX = aX);
        const FV = new PF.c(Bk.d, (() => {
          aX = performance.now(), GV && (BX = aX), KV()
        }));
        fV.signal.addEventListener("abort", (() => {
          FV.stop()
        }))
      }
      const yV = {
        code: VV.code,
        name: VV.name,
        reason: VV.reason,
        reasonKey: lV.reasonKey,
        reconnect: KV,
        reconnecting: FV,
        requiresRefresh: VV.requiresRefresh,
        canPlayAgain: lV.canPlayAgain
      };
      if (DX.size > 0)
        for (const kV of [...DX]) try {
          kV(yV)
        } catch (IV) {
          console.error(`${gI} an unwanted-leave listener threw`, IV)
        } else rG((0, UG.e)(VV, null !== KV, FV), fV.signal).then((GV => {
          GV && (null !== KV ? KV() : VV.requiresRefresh && (0, OG.l)())
        }))
    }
    const aL = {
      attachSocket: VV => EL(VV),
      onConnection: VV => (EX.add(VV), () => {
        EX.delete(VV)
      }),
      sendRaw: (VV, GV) => {
        const FV = Kd;
        return null !== FV && FV.conn === VV && Qj(FV, GV)
      },
      leaveRoom: eL,
      closeSocket: VV => {
        var GV;
        (null === (GV = Kd) || void 0 === GV ? void 0 : GV.conn) === VV && uL()
      },
      flushNet: rL
    };

    function BL(VV) {
      var GV;
      let {
        aux: FV,
        payload: kV
      } = VV;
      null === (GV = nI) || void 0 === GV || GV.queueOptions(FV, kV)
    }

    function mL(VV, GV) {
      BL(function(VV, GV) {
        return VK = VV ? {
          preventMovement: GV
        } : null, VV ? GK(GV) : {
          aux: ik.mc.AdEnd,
          payload: Qf
        }
      }(VV, GV))
    }

    function DL(VV) {
      var GV;
      iX = VV, null === (GV = nI) || void 0 === GV || GV.setUiPrefs(VV)
    }

    function CL(VV, GV) {
      zI.setMaster(VV, GV)
    }

    function UL(VV) {
      var GV;
      lX = VV, null === (GV = nI) || void 0 === GV || GV.setEnvPrefs(VV)
    }

    function JL(VV) {
      var GV;
      fX = VV, null === (GV = nI) || void 0 === GV || GV.setLookPrefs(VV)
    }

    function EL(VV) {
      var GV;
      let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(VV.url).origin,
        kV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (VV.readyState === WebSocket.CLOSING || VV.readyState === WebSocket.CLOSED) return console.warn(`${gI} a closing or closed socket can't be attached`), null;
      const iV = nI;
      if (!iV || iV.isStopped) return console.warn(`${gI} no core is running to attach a socket to`), VV.close(), null;
      if (null === (0, VG.g)()) return console.warn(`${gI} the game has not started to attach a socket to`), VV.close(), null;
      if (rd > ik.K) return console.warn(`${gI} this core has attached all the sockets it can; reload to play on`), VV.close(), null;
      if (VX && !zd && (Bj(iV, !1, "all"), iV.isStopped || EM)) return VV.close(), null;
      uL();
      const lV = rd++;
      if (!bL(iV, "open", lV, kV ? ik.kc.Resume : 0)) return VV.close(), null;
      kV || hV.b.reset(), pX = null === IX ? null : {
        join: IX,
        conn: lV,
        activated: !1
      }, VV.binaryType = "arraybuffer";
      const fV = new Wk((() => {
          ! function(VV, GV) {
            if (Kd !== GV || VV.isStopped || null === vL(GV, cI)) return;
            GV.detach(), Kd = null, WL(VV, GV, cI, "", !0), GV.ws.close()
          }(iV, KV)
        })),
        KV = {
          ws: VV,
          conn: lV,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: kV,
          token: null,
          detach: () => {
            fV.dispose(), VV.removeEventListener("message", yV), VV.removeEventListener("open", IV), VV.removeEventListener("close", dV)
          }
        },
        yV = VV => {
          if (VV.data instanceof ArrayBuffer) {
            var GV;
            const FV = new Uint8Array(VV.data);
            fV.heard(), KV.token = null !== (GV = (0, vk.c)(FV)) && void 0 !== GV ? GV : KV.token,
              function(VV, GV, FV) {
                wR(VV, (() => {
                  VV.rings.net.writeFrame(GV, FV) || VV.crash(qk.v, `a socket frame of ${FV.byteLength} bytes did not fit the net-in ring`)
                }));
                const kV = VV.rings.net.cursor >= TI;
                !TR() && (kV || VV.netWrittenSinceFrame >= AI) && Bj(VV, !1, document.hidden ? "all" : "budget", !0, "socket");
                pR(VV)
              }(iV, lV, FV)
          }
        },
        IV = () => {
          kV || (0, RV.X)("wasm_socket_open", performance.now());
          for (const GV of KV.pending.splice(0)) VV.send(GV);
          KV.pendingBytes = 0
        },
        dV = VV => {
          if (Kd === KV && iV.rings.net.cursor > 0 && Bj(iV, !1, "all"), Kd === KV) {
            if (KV.detach(), Kd = null, WL(iV, KV, VV.code, VV.reason) || ZL(iV, KV)) return;
            bL(iV, "close", lV), SL(lV, KV.left), cL(lV, VV.code, VV.reason)
          }
        };
      return VV.addEventListener("message", yV), VV.addEventListener("open", IV), VV.addEventListener("close", dV), Kd = KV, null === (GV = (0, VG.g)()) || void 0 === GV || GV.socketAttached(lV), (0, LV.o)({
        websocketUrl: FV
      }), lV
    }

    function uL() {
      const VV = Kd;
      if (!VV) return;
      const GV = nI,
        FV = VV.resume;
      FV && (rL(), Kd !== VV) || (Kd = null, VV.detach(), VV.ws.close(), null !== GV && (ZL(GV, VV) || FV && WL(GV, VV, pI)) || (null !== GV && bL(GV, "close", VV.conn), SL(VV.conn, VV.left)))
    }

    function rL() {
      const VV = nI;
      null !== VV && !VV.isStopped && !EM && !zd && VV.rings.net.cursor > 0 && Bj(VV, !1, "all")
    }

    function ZL(VV, GV) {
      var FV;
      if (!GV.resume) return !1;
      const kV = gX;
      return null !== kV && null !== GV.token && "" !== GV.token && (kV.pendingHold = {
        conn: GV.conn,
        token: `${kV.roomId}:${GV.token}`
      }), bL(VV, "close", GV.conn), null === (FV = (0, VG.g)()) || void 0 === FV || FV.socketDetached(GV.conn), !0
    }

    function WL(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const lV = vL(GV, FV);
      if (null === lV) return !1;
      const {
        held: fV,
        token: KV,
        game: yV,
        joinedAt: IV
      } = lV;
      if (!bL(VV, "close", GV.conn, ik.O.Held)) return !0;
      console.warn(`${gI} the game's connection ${iV?"went silent":`dropped with code ${FV}`}, holding it`);
      const dV = {
        closeReason: kV,
        sinceJoinedMs: performance.now() - IV,
        game: yV
      };
      return (0, sk.reportDisconnect)((0, IG.f)(FV), bI, dV, iV ? "silent" : void 0), fV.heldConn = GV.conn, fV.dropCode = FV, fV.pendingHold = {
        conn: GV.conn,
        token: `${fV.roomId}:${KV}`
      }, zd || Bj(VV, !1, "all"), !0
    }

    function vL(VV, GV) {
      const FV = gX,
        iV = eX,
        lV = VV.token;
      return null === FV || null === iV || EM || VV.left || iV.conn !== VV.conn || null === lV || "" === lV ? null : (0, kV.i)(GV) && FV.resume.canHoldSeat() ? {
        held: FV,
        token: lV,
        game: iV.game,
        joinedAt: iV.joinedAt
      } : null
    }

    function SL(VV, GV) {
      var FV;
      null === (FV = (0, VG.g)()) || void 0 === FV || FV.closeGame(VV), (0, hf.c)().close(VV), GV || (0, LV.o)({
        websocketUrl: null
      })
    }

    function PL() {
      const VV = AX;
      if (null === VV) return;
      const GV = (0, VG.g)();
      EM || null === GV || GV.KU(VV) ? AX = null : performance.now() - GX.pause >= DI && (GX.pause = performance.now(), console.warn(`${gI} the cmd ring had no room for SetPaused(${VV}): written before the next frame`))
    }

    function HL() {
      const VV = gX;
      gX = null, null === VV || void 0 === VV || VV.resume.dispose()
    }

    function nL(VV, GV) {
      var FV, kV;
      const {
        heldConn: iV
      } = VV, lV = VV.resume.resumingConn;
      VV.heldConn = 0, VV.pendingHold = null, gX === VV && (gX = null), "left" === GV ? VV.resume.leave() : VV.resume.dispose(), 0 === qX || (null === (FV = Kd) || void 0 === FV ? void 0 : FV.conn) !== qX || "left" === GV && (null === (kV = KX) || void 0 === kV ? void 0 : kV.conn) === qX || zL(qX), "gaveUp" === GV && 0 !== lV && zL(lV), 0 !== iV && "refused" !== GV && (console.info(`${gI} the game held through its drop ${"left"===GV?"was left":"is given up"}`), null === nI || nI.isStopped || bL(nI, "close", iV), SL(iV, !1))
    }

    function xL(VV, GV) {
      const FV = GV.indexOf(":");
      return {
        roomId: FV < 0 ? VV.roomId : GV.slice(0, FV),
        roomToken: GV.slice(FV + 1)
      }
    }

    function sL(VV) {
      (0, YV.logClientMeasurement)("join_preload", VV, {
        client: "wasm"
      })
    }

    function NL(VV) {
      var GV;
      YX = VV;
      const FV = VV.replayOffer && tX !== VV.conn;
      OX = FV ? VV.conn : 0, wX = FV || oX.has(VV.conn) ? 0 : VV.conn, WV.admitted(), VV.conn === qX && (qX = 0);
      const kV = gX;
      null !== kV && (null === (GV = eX) || void 0 === GV ? void 0 : GV.conn) === VV.conn && kV.resume.onInitialInfo(VV)
    }

    function zL(VV) {
      var GV;
      const FV = Kd;
      (null === FV || void 0 === FV ? void 0 : FV.conn) === VV && (FV.left = !0, null === (GV = (0, VG.g)()) || void 0 === GV || GV.socketLeft(), (0, LV.o)({
        websocketUrl: null
      }), eL(VV) ? setTimeout((() => {
        Kd === FV && uL()
      }), XG.d) : uL())
    }

    function bL(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        iV = !1;
      return wR(VV, (() => {
        const {
          net: lV
        } = VV.rings;
        iV = "open" === GV ? lV.writeOpen(FV, kV) : lV.writeClose(FV, kV), iV || VV.crash(qk.v, `a socket ${GV} did not fit the net-in ring`)
      })), iV
    }

    function hL(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const iV = "noContext" === GV ? "noContext" : "blockedAfterLoss" === GV ? "graphicsLost" : VV;
      (0, sk.showUnsupported)(iV, "unsupported", FV, {
        ...kV,
        decline: GV
      })
    }
    const QL = 1500;

    function Vj(VV) {
      return (0, Yk.A)(VV) && (0, Yk.D)(VV)
    }
    const Gj = "wasmNoContextWaited";

    function Fj(VV, GV) {
      const FV = (0, Yk.D)(VV),
        kV = FV ? (0, Yk.Mb)() : "",
        iV = GV || (0, Yk.vb)(kV) ? "blockedAfterLoss" : FV ? "noContext" : "unsupported",
        lV = `No WebGPU or WebGL2, and WebGL1 lacks ${VV.missing.join(", ")}`;
      return {
        decline: iV,
        detail: "" === kV ? lV : `${lV}; ${kV}`,
        details: {
          missing: VV.missing.join(",")
        },
        retries: "unsupported" !== iV && BM
      }
    }
    const kj = "; again after a reload";

    function ij() {
      try {
        GR()
      } catch (VV) {
        console.warn(`${gI} stopping before the reload threw`, VV)
      }
    }

    function lj(VV) {
      console.warn(`${gI} ${VV}: reloading once more onto the wasm client`), (0, xf.z)(), (0, sk.flushCrashReports)(OG.e).then(OG.l, OG.l)
    }

    function fj() {
      return BM && "address" !== QG.p.reason
    }

    function Kj(VV, GV, FV, kV) {
      return PX(VV, GV, FV, kV)
    }

    function yj() {
      null === xX || null === nI || nI.isStopped || EM || null !== Ad || null === uI || (Ad = xX(uI, Xj, Mj().follow))
    }

    function Ij() {
      var VV, GV, FV;
      return null !== (VV = null === (GV = sI) || void 0 === GV || null === (FV = GV.textures) || void 0 === FV ? void 0 : FV.files()) && void 0 !== VV ? VV : null
    }

    function dj(VV) {
      Mj().follow((GV => {
        null !== GV && Promise.all([Promise.all([FV.e(296), FV.e(62)]).then((() => FV(55276))), (0, xf._)()]).then((VV => {
          let [{
            followPagePackFiles: FV
          }, kV] = VV;
          const iV = null === kV || (0, Yk.A)(kV) ? "webgl" : kV.backend;
          FV(GV, af.g, iV, (VV => {
            af.g.setPageFiles(VV)
          }), Xj)
        }), (GV => {
          console.warn(`${gI} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, GV), VV()
        }))
      }))
    }

    function Xj(VV, GV) {
      console.warn(`${gI} ${VV}`, GV)
    }

    function Mj() {
      return xI ??= new eK({
        load: VV => Promise.all([FV.e(296), FV.e(77)]).then((() => FV(55278))).then((GV => {
          let {
            startPageTexturePackFeed: FV
          } = GV;
          return FV(Xj, VV)
        })),
        store: HV.g,
        report: VV => {
          Fd.then((() => {
            (0, sk.reportTexturePackFeedLoadFailure)(VV, bI)
          }))
        }
      }), xI
    }
    const Lj = VV => Mj().follow(VV);

    function jj() {
      return Mj().loaded()
    }
    const Rj = function(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          iV = 0;
        return async function(lV, fV) {
          let KV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const yV = ++iV,
            IV = kV() + GV,
            dV = await
          function(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((kV => {
              const iV = setTimeout((() => {
                kV(null), VV.then((VV => {
                  null !== VV && (VV.joinedWithout(), FV(VV))
                }))
              }), GV);
              VV.then((VV => {
                clearTimeout(iV), kV(VV)
              }))
            }))
          }(VV(lV), GV, (VV => {
            yV === iV && KV() && fV(VV, kV() + GV).catch((VV => {
              FV("the texture pack step after the join failed", VV)
            }))
          }));
          return null === dV ? null : fV(dV, IV)
        }
      }((VV => (0, vG.j)(VV) ? Mj().request() : Mj().forJoin()), RK.b, Xj),
      ej = function(VV, GV) {
        let FV = !1;
        return {
          setGamePackConfirm: VV => {
            FV = null !== VV, GV(VV)
          },
          packStep: (GV, kV, iV) => VV(GV, kV, (() => FV && iV()))
        }
      }(Rj, (VV => {
        Mj().setGamePackConfirm(VV)
      }));

    function gj(VV) {
      ej.setGamePackConfirm(VV)
    }

    function Yj() {
      if (EM || null !== hX || null === sX || null === bX) return;
      const {
        backend: VV,
        canvas: GV,
        fallbackReason: FV,
        adapterVendor: kV
      } = bX, iV = sX;
      sX = null;
      try {
        hX = iV({
          backend: VV,
          canvas: GV,
          fallbackReason: FV,
          adapterVendor: kV,
          joinedGame: () => EM ? null : KX,
          canSend: () => !EM && null !== KX && KX.conn === wX,
          inGame: oj,
          shaderPackReach: () => {
            var VV, GV;
            return null !== (VV = null === (GV = md) || void 0 === GV ? void 0 : GV.reachInJoinedGame()) && void 0 !== VV ? VV : null
          },
          shaderPackImpl: () => {
            var VV, GV;
            return null !== (VV = null === (GV = md) || void 0 === GV ? void 0 : GV.implInJoinedGame()) && void 0 !== VV ? VV : null
          },
          shaderPackSpotFrames: () => {
            var VV, GV;
            return null !== (VV = null === (GV = nI) || void 0 === GV ? void 0 : GV.shaderPackSpotFrames()) && void 0 !== VV ? VV : null
          },
          pH: () => Td,
          msaa: () => zX > 1,
          writeCmd: (VV, GV, FV) => null !== uI && uI(VV, GV, FV),
          sendWrittenCmds: pj,
          takeFailedMeshJobs: () => {
            var VV, GV;
            return null !== (VV = null === (GV = Ld) || void 0 === GV ? void 0 : GV.takeFailedMeshJobs()) && void 0 !== VV ? VV : 0
          },
          readLoadCounts: VV => {
            var GV, FV;
            return null !== (GV = null === (FV = nI) || void 0 === FV ? void 0 : FV.readLoadCounts(VV)) && void 0 !== GV && GV
          },
          readWorldgenCounts: VV => {
            var GV, FV;
            return null !== (GV = null === (FV = nI) || void 0 === FV ? void 0 : FV.readWorldgenCounts(VV)) && void 0 !== GV && GV
          },
          mainStalled: (VV, GV, FV, kV) => {
            (0, sk.reportMainStall)(VV, GV, FV, kV, bI)
          },
          DH: VV => {
            var GV, FV, kV;
            return null !== (GV = null === (FV = vX) || void 0 === FV || null === (kV = FV.DH) || void 0 === kV ? void 0 : kV.call(FV, VV)) && void 0 !== GV ? GV : -1
          }
        })
      } catch (lV) {
        console.error(`${gI} the frame telemetry didn't start`, lV)
      }
    }

    function wj(VV, GV) {
      try {
        var FV, kV, iV;
        const lV = uX && null !== (FV = null === (kV = nI) || void 0 === kV || null === (iV = kV.lastHeader) || void 0 === iV ? void 0 : iV.renderPending) && void 0 !== FV ? FV : 0;
        VV && uX && null !== nI && (0, pl.j)() && (0, pl.n)(nI.headerWord(lk.S.GpuTimed), nI.headerWord(lk.S.GpuFrameUs)), (0, pl.k)(GV, VV, oj() && !(null !== VK), lV)
      } catch (lV) {
        (0, pl.D)(), console.error(`${gI} the quality steps stopped`, lV)
      }
    }

    function oj() {
      return null !== KX && oM === KX && !EM
    }

    function Oj(VV) {
      const GV = hX;
      hX = null;
      try {
        null === GV || void 0 === GV || GV.stop()
      } catch {}
      console.error(`${gI} the frame telemetry threw: it stops`, VV)
    }

    function tj(VV) {
      var GV, FV, kV, iV;
      if ((0, hf.c)().fire(VV), "message" === VV.type) {
        if (hd++, VV.Nd === ik.Uc.ERROR && null !== IX) {
          var lV;
          const {
            text: GV,
            dropsCache: FV
          } = (0, IG.i)((new TextDecoder).decode(VV.payload));
          CX ||= FV, (null === (lV = pX) || void 0 === lV ? void 0 : lV.conn) === VV.conn && (UX = GV)
        } else if (VV.Nd === lk.zc.ResumeComplete) {
          var fV;
          tX = VV.conn, VV.conn === OX && (OX = 0, wX = oX.has(VV.conn) ? 0 : VV.conn), null === (fV = gX) || void 0 === fV || fV.resume.onResumeComplete(VV.conn)
        }
        return
      }
      VV.phase === ik.P.Left ? Qd = VV.conn : VV.phase === ik.P.Activated && (null === (GV = pX) || void 0 === GV ? void 0 : GV.conn) === VV.conn ? pX.activated = !0 : VV.phase === ik.P.Resumed ? function(VV) {
        var GV, FV;
        qX = VV;
        const kV = gX;
        if (null === kV || 0 === kV.heldConn || (null === (GV = Kd) || void 0 === GV ? void 0 : GV.conn) !== VV || !Kd.resume || null === eX) return;
        console.info(`${gI} the game resumed on conn ${VV}, waiting for its InitialInfo`);
        const iV = kV.heldConn;
        kV.heldConn = 0, Kd.resume = !1, eX.conn = VV, (null === (FV = LX) || void 0 === FV ? void 0 : FV.conn) === iV && (LX = {
          conn: VV,
          info: LX.info
        }), hV.b.apply({
          shopInfo: null,
          _shopVersion: SG.d
        })
      }(VV.conn) : VV.phase === ik.P.Held ? function(VV) {
        var GV;
        const FV = gX,
          kV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.pendingHold) && void 0 !== GV ? GV : null;
        if (null !== FV && null !== kV && kV.conn === VV) return FV.pendingHold = null, FV.heldConn = VV, qX = 0, console.warn(`${gI} the core holds the game, reconnecting`), void FV.resume.onDropped(kV.token);
        if (VV === qX) {
          qX = 0;
          const GV = nI;
          null === GV || GV.isStopped || (console.info(`${gI} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), bL(GV, "close", VV))
        }
      }(VV.conn) : VV.phase === ik.P.Closed && (null === (FV = gX) || void 0 === FV || null === (kV = FV.pendingHold) || void 0 === kV ? void 0 : kV.conn) === VV.conn && (gX.heldConn === VV.conn ? function(VV) {
        const GV = VV.heldConn,
          FV = VV.dropCode;
        nL(VV, "refused"), console.info(`${gI} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          SL(GV, !1), cL(GV, FV, "", !0)
        }))
      }(gX) : gX.pendingHold = null), VV.phase !== ik.P.Held && VV.phase !== ik.P.Left && VV.phase !== ik.P.Closed || (oX.add(VV.conn), VV.conn === wX && (wX = 0));
      const KV = Object.keys(ik.P).find((GV => ik.P[GV] === VV.phase)),
        yV = 0 === VV.code ? "" : ` (code ${VV.code})`;
      console.info(`${gI} conn ${VV.conn}: ${null!==KV&&void 0!==KV?KV:VV.phase}${yV}, ${hd} raw messages so far`), (null === (iV = KX) || void 0 === iV ? void 0 : iV.conn) !== VV.conn || VV.phase !== ik.P.Left && VV.phase !== ik.P.Closed || RL(null), MX !== VV.conn || VV.phase !== ik.P.Left && VV.phase !== ik.P.Closed || (MX = null, null === KX && null === IX && Bf.b.setGame(void 0));
      for (const dV of [...EX]) try {
        dV(VV.conn, VV.phase, VV.code)
      } catch (IV) {
        (0, fk.p)(IV, `${gI} a connection listener threw`)
      }
    }

    function qj(VV, GV, FV, kV, iV, lV) {
      var fV;
      if ((0, xf.g)()) return;
      const KV = GV === ik.id.WEBGPU,
        yV = kV === ik.id.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        IV = kV === ik.id.RESTORE_LOST,
        dV = (0, Ok.k)(vX),
        XV = KV && "lost" === yV && function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, gF.o)((0, RF.i)()),
            FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== GV || void 0 === VV || !(0, qF.r)(VV)) && (0, VF.c)(TF, FV, cF)
        }(null === dV || void 0 === dV ? void 0 : dV.message),
        LV = KV && (0, gF.s)(ZX.adapter, FV, "lost" === yV, IV && !XV);
      null === (fV = VM) || void 0 === fV || fV.reload(KV, FV, yV, null === dV || void 0 === dV ? void 0 : dV.message);
      const jV = KV && !XV ? (0, Yk.zb)(yV, iV, dV) : null;
      if (null !== jV) {
        (0, sk.countRenderLost)(yV, dV, ZX);
        const GV = void 0 === dV ? "" : ` (${dV.message})`;
        return void VV.crash(sk.RENDER_RELOAD_SITE, new Error(`${(0,sk.renderReloadMessage)("webgpu",yV,FV)} and ${jV}${GV}`))
      }
      const RV = KV ? "webgpu" : "webgl1" === lV ? "webgl1" : "webgl";
      if ("lost" === yV && (0, xf.H)(), !KV) {
        if (pM.gaveUp(), !(0, QG.m)()) {
          (0, sk.countRenderLost)(yV, dV, ZX);
          const GV = void 0 === dV ? "" : ` (${dV.message})`;
          return void VV.crash(sk.RENDER_RELOAD_SITE, new sk.GraphicsLostError(`${(0,sk.renderReloadMessage)(RV,yV,FV)} and ${QG.f}${GV}`))
        }
        console.warn(`${gI} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, sk.reportRenderReload)(RV, FV, bI, {
        from: "game",
        cause: yV,
        restoreLost: IV,
        adapterRemembered: LV,
        error: dV,
        context: ZX,
        session: LR(VV.sunShadowsHeld()),
        hiddenRestores: pF.c.restored,
        hiddenKillRetry: XV,
        hiddenRestoreFallback: kV === ik.id.LOST ? pF.c.fallback : null
      }), (0, xf.z)();
      const eV = (0, MV.e)();
      let gV = !1;
      const YV = () => {
        gV || (gV = !0, KV && "lost" !== yV ? cj() : aM.reload(cj, KV))
      };
      let wV = null;
      const oV = (0, MV.t)((() => {
        null !== wV && clearTimeout(wV), eV ? setTimeout(YV, Tj) : YV()
      }));
      !gV && eV && (wV = setTimeout((() => {
        oV(), YV()
      }), Aj))
    }
    const Aj = 9e4,
      Tj = 1e3;

    function cj() {
      (0, xf.z)(), aM.forget(), null === KX && null === IX || (0, ji.f)(), queueMicrotask((() => {
        ij(), (0, sk.flushCrashReports)(OG.e).then(OG.l, OG.l)
      }))
    }

    function pj() {
      const VV = nI;
      null === VV || VV.isStopped || null === Kd || zd || !VV.hasPendingCommands() || Bj(VV, !1, "budget")
    }

    function aj(VV) {
      var GV;
      const FV = KX;
      VV.persisted || null === FV || (null === (GV = Kd) || void 0 === GV ? void 0 : GV.conn) !== FV.conn || Kd.left || FV.leave()
    }

    function Bj(VV, GV, kV) {
      let iV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const fV = zd;
      zd = !0;
      try {
        const KV = VV.rings.net.cursor >= TI;
        KV && "all" !== kV && !document.hidden && KR("backlog", `a shown tab's net-in is ${VV.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(VV, GV, kV, iV, lV, fV) {
          var KV, yV, IV, dV, XV;
          if (EM) return !1;
          const MV = "animationFrame" === lV && !fV,
            LV = performance.now();
          if (wR(VV, Dj), EM || VV.isStopped) return !1;
          bj() && Ed("modelsIn");
          PL(), Zd = performance.now();
          const jV = Zd;
          Qd = null, VX = !1, (0, QV.F)(), null === (KV = wd) || void 0 === KV || KV.beforeFrame(), vl(Zd, VV), (0, QV.z)(Zd, Cj), Nd = !0;
          const eV = GV && zj();
          var YV;
          null !== hI && null !== pF.c.beforeFrame(hI, Zd, "game", eV) && (null === (YV = WX) || void 0 === YV || YV(VV));
          let wV;
          const oV = Hd;
          Hd = MV ? Pd : Sd;
          try {
            wV = VV.frame(Zd, eV, kV)
          } finally {
            Nd = !1, Hd = oV
          }
          if (!wV) return !1;
          const OV = VV.lastFrameKind;
          null === (yV = VM) || void 0 === yV || yV.frame(VV, OV, {
            enteredMs: LV,
            coreStartMs: jV,
            caller: lV,
            netAll: kV,
            nested: fV,
            skippedAnimationFrames: bd
          }), fV || (bd = 0);
          NX.observe(null !== (IV = null === (dV = VV.lastHeader) || void 0 === dV ? void 0 : dV.chunksCancelled) && void 0 !== IV ? IV : 0);
          const tV = (0, OF.c)(OV);
          (function(VV) {
            null !== vK && vK.afterFrame(performance.now(), VV)
          })(tV), null === (XV = GM) || void 0 === XV || XV.frame(VV, Zd), GV && (qM = tV);
          tV && ((0, zG.b)(), (0, RF.b)(Zd), nd = Zd, RM.frame(Zd), TM.end());
          !fV && (0, pl.j)() && (0, pl.o)(performance.now() - jV, MV);
          if (null !== hX) try {
            hX.frameRan(VV, Zd, performance.now(), OV)
          } catch (AV) {
            Oj(AV)
          }
          "drawn" === OV && Nj() && function() {
            for (const VV of [...Pf]) VV()
          }();
          VV.forEachNetOut(hj);
          const qV = Kd;
          null !== Qd && (null === qV || void 0 === qV ? void 0 : qV.conn) === Qd && Qj(qV, XG.i);
          sj(VV), OM.watching && function(VV) {
            const GV = OM.frame(oM, VV.headerWord(lk.S.LoadSteps));
            if (null === GV) return;
            setTimeout((() => {
              KX === GV && oM !== GV && (0, RV.E)()
            }), 0)
          }(VV);
          (function(VV) {
            const GV = 0 !== (VV.headerWord(lk.S.LoadSteps) & lk.ab.JoinPreload);
            GV !== XX && (XX = GV, (0, sk.setCrashAdPreload)(GV), (0, Vi.X)())
          })(VV), GV && (! function(VV) {
            var GV, kV, iV, lV, fV;
            if (null === KX || !zj()) return;
            const KV = VV.headerWord(lk.S.LoadSteps);
            null === LM || oM === KX && !LM.frame(Zd, 0 !== (KV & lk.bb.TerrainDrawn)) || (LM = null);
            null === jM || oM === KX && !jM.frame(Zd) || (jM = null);
            if (0 === (KV & lk.ab.PlayerBound)) return;
            const yV = VV.lastHeader,
              IV = !uX || 0 === (null === yV || void 0 === yV ? void 0 : yV.renderPending);
            !KM && IV && (KM = !0, performance.mark(qI));
            if (oM === KX) return;
            const dV = null !== (GV = null === yV || void 0 === yV ? void 0 : yV.firstView) && void 0 !== GV ? GV : ik.nb.NotYet;
            if (uX && dV === ik.nb.NotYet) return void(0, oi.l)();
            if (fM && (!0 !== (null === (kV = (0, VG.g)()) || void 0 === kV ? void 0 : kV.isSessionLive) || !IV)) return;
            var XV;
            oM = KX, TM.shown(), (0, Cf.d)().view(), uX && null !== eX && (0, zl.e)(eX.game, null !== (XV = VV.firstViewTerrainCodes()) && void 0 !== XV ? XV : []);
            const MV = KX;
            if (setTimeout((() => {
                if (KX === MV) {
                  const VV = performance.now();
                  (0, oi.i)((() => {
                    KX === MV && (0, RV.B)(VV)
                  }))
                }
              }), 0), null === (iV = md) || void 0 === iV || iV.playable(), function() {
                clearTimeout(fd), fd = setTimeout((() => {
                  oj() && tR((VV => {
                    let {
                      prefetchWorldgenWorker: GV
                    } = VV;
                    GV()
                  }))
                }), JI)
              }(), vF(MV, qR), fM) return;
            fM = !0, eM.done(), RM.shown(), performance.mark(FK.d), null === (lV = GM) || void 0 === lV || lV.view(), (0, zi.o)("render") && Promise.all([FV.e(104), FV.e(65)]).then((() => FV(7644))).then((VV => {
              let {
                renderDebugPlayable: GV
              } = VV;
              GV()
            }), (VV => {
              console.warn("The render debug topic didn't load", VV)
            }));
            const LV = Math.round(performance.now()),
              jV = VV.readViewQueuedPrograms();
            null !== jV && (0, RV.X)("wasm_view_links", LV, (0, gV.hc)(jV));
            const eV = null === MM || null === dM ? 0 : Math.max(0, dM - MM),
              YV = null === MM ? null : Math.max(0, LV - MM),
              wV = uX ? VV.readFirstViewWait(eV, null !== YV && void 0 !== YV ? YV : 0) : null;
            null !== wV && (0, RV.W)(wV);
            let oV = null;
            if (uX && dV !== ik.nb.Drawn) {
              const GV = dV === ik.nb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: FV
                } = Hj(VV);
              if (console.warn(`${gI} playable at ${LV} ms on the first view's ${GV} backstop, ${FV}: it wasn't drawn whole in time`), oV = {
                  backstop: GV,
                  cause: FV
                }, (0, RV.X)("wasm_view_backstop", LV, `${GV}:${FV}`), "held_draws" === GV && (jM = function(VV, GV) {
                  const FV = nK(VV);
                  return (0, RV.V)({
                    rows: FV,
                    atView: !0
                  }), 1 === FV.length && FV[0].value.startsWith("held_n:") ? new HK(VV, GV) : null
                }((() => VV.takeHeldRows()), LV)), "long" === GV) {
                var OV, tV;
                const GV = null !== (OV = null === (tV = eX) || void 0 === tV ? void 0 : tV.game) && void 0 !== OV ? OV : "";
                LM = new Ri.e((() => {
                  const {
                    cause: FV,
                    census: kV
                  } = Hj(VV);
                  (0, sk.reportFirstViewNoTerrain)(GV, FV, kV, bI), (0, hG.y)("noTerrain")
                }))
              }
            } else console.info(`${gI} playable at ${LV} ms${uX?"":" (no renderer)"}`);
            null === (fV = VM) || void 0 === fV || fV.playable({
              at: LV,
              sinceBoundMs: YV,
              rendererBound: uX,
              shownBy: oV
            }), setTimeout(nX, 0), (0, fF.f)().catch((VV => {
              console.error(`${gI} item sprites didn't load, so item particles show the missing texture`, VV)
            })), Yf.b.warm()
          }(VV), tV && null !== KX && 0 !== (VV.headerWord(lk.S.LoadSteps) & lk.bb.MeshLanded) && (tM = KX), (0, wf.l)(null !== KX && tM === KX && oM !== KX), (0, wf.p)(null !== KX), (0, wf.s)(null !== KX && oM === KX));
          (0, qk.N)(VV, {
            worldgen: Id,
            mesh: Ld
          }),
          function(VV) {
            VV.forEachEvent(Pl);
            for (const GV of Sl) try {
              (0, ul.c)(GV)
            } catch (AV) {
              if ((0, fk.i)(AV)) {
                VV.crashOn(qk.k, AV);
                break
              }
              console.error(`${Zl} an input action listener threw`, AV)
            }
            Sl.length = 0
          }(VV), iV && (0, oF.d)();
          return !VV.isStopped
        }(VV, GV, "all" === kV || KV, iV, lV, fV)
      } finally {
        zd = fV, fV || (vd = performance.now(), ML())
      }
    }

    function mj(VV) {
      console.error(`${gI} a frame-start listener threw`, VV)
    }

    function Dj() {
      var VV, GV, FV, kV;
      null === (VV = Od) || void 0 === VV || VV.drain(uI, rI), null === (GV = cd) || void 0 === GV || GV.drain(uI), null === (FV = pd) || void 0 === FV || FV.drain(performance.now()), HX(uI), null === (kV = Ad) || void 0 === kV || kV.drain()
    }

    function Cj(VV) {
      console.error(`${gI} a before-frame listener threw`, VV)
    }

    function Uj(VV) {
      var GV, FV;
      const kV = nI;
      if (null === kV) return;
      if (rj()) return void RM.shown();
      const iV = RM.end(VV, performance.now());
      if (null === iV) return;
      const {
        cause: lV,
        census: fV,
        loadSteps: KV
      } = Hj(kV), yV = {
        cause: lV,
        bound: 0 !== (KV & lk.ab.PlayerBound),
        preload: 0 !== (KV & lk.ab.JoinPreload),
        startupLoaded: zj(),
        renderPending: null !== (GV = null === (FV = kV.lastHeader) || void 0 === FV ? void 0 : FV.renderPending) && void 0 !== GV ? GV : 0,
        wait: kV.readFirstViewWait(0, 0),
        canvasEmpty: null !== bX && (0, ei.d)(bX.element, bX.canvas)
      };
      yV.bound && null === yV.wait && console.warn(`${gI} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, sk.reportFirstViewUnshown)(wM, iV, yV, fV, bI), "hidden" !== VV && "pagehide" !== VV || (0, sk.flushCrashReports)(OG.e)
    }

    function Jj() {
      document.hidden ? (AM = !0, Uj(uj())) : RM.pageShown(performance.now())
    }

    function Ej() {
      Uj(document.hidden ? uj() : "pagehide")
    }

    function uj() {
      return (0, ck.c)(performance.now()) ? "ad" : "hidden"
    }

    function rj() {
      var VV;
      return !0 === (null === (VV = nI) || void 0 === VV ? void 0 : VV.isStopped) || EM || (0, xf.g)()
    }

    function Zj() {
      var VV, GV, FV;
      return null !== (VV = null !== (GV = null === (FV = eX) || void 0 === FV ? void 0 : FV.game) && void 0 !== GV ? GV : dX) && void 0 !== VV ? VV : ""
    }

    function Wj() {
      gM || (gM = !0, eM.start(performance.now(), document.hidden, QI && null !== nI ? "core_ready" : "boot") && (YM = !0, document.addEventListener("visibilitychange", Sj), window.addEventListener("pagehide", Pj), BM && (yV.i.subscribe("leftPlayPage", (() => {
        vj("left")
      })), yV.i.subscribe("joinFailed", (() => {
        eM.done()
      }))), (0, sk.warmCrashCounts)()))
    }

    function vj(VV) {
      var GV, FV;
      if (rj() || "left" !== VV && BM && !(0, Tk.f)(window.location.pathname)) return void eM.done();
      const kV = performance.now(),
        iV = eM.end(VV, kV);
      if (null === iV) return;
      const lV = null !== (GV = null === (FV = (0, MV.d)()) || void 0 === FV ? void 0 : FV.endedAt) && void 0 !== GV ? GV : null,
        fV = (0, MV.e)() ? "showing" : null !== lV && lV >= kV - iV.waitedMs ? "shown" : "none";
      (0, sk.reportBootUnshown)(Zj(), iV, {
        matchmaking: (0, kF.e)(),
        pack: (0, eV.d)(),
        videoAd: fV
      }, bI), "hidden" !== VV && "pagehide" !== VV || (0, sk.flushCrashReports)(OG.e)
    }

    function Sj() {
      document.hidden ? vj("hidden") : eM.pageShown(performance.now())
    }

    function Pj() {
      vj(document.hidden ? "hidden" : "pagehide")
    }

    function Hj(VV) {
      const GV = (0, VG.g)(),
        FV = (0, VG.u)(),
        kV = null === GV || null === FV ? null : FV.readDrawCensus(GV.api),
        iV = VV.headerWord(lk.S.LoadSteps);
      return {
        cause: (0, Ri.l)(iV, kV),
        census: kV,
        loadSteps: iV
      }
    }
    const nj = {
      PlaceWaitOut: "wasm_place_wait_out",
      PlacedLateNear: "wasm_placed_late_near",
      PlacedLateFar: "wasm_placed_late_far",
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function xj(VV) {
      return Object.entries(nj).filter((GV => {
        let [FV] = GV;
        return 0 !== (VV & lk.bb[FV])
      })).map((VV => {
        let [, GV] = VV;
        return GV
      }))
    }

    function sj(VV) {
      var GV;
      if (fM) return void
      function(VV) {
        var GV;
        const FV = !0 === (null === (GV = pX) || void 0 === GV ? void 0 : GV.activated) ? pX.join : null,
          kV = IM.take(VV.headerWord(lk.S.LoadSteps), {
            activated: FV,
            joining: IX,
            joined: null !== KX
          });
        if (0 === kV) return;
        const iV = performance.now();
        for (const lV of xj(kV))(0, RV.H)(lV, iV)
      }(VV);
      if (null === dM && zj() && (dM = performance.now()), null === KX || 0 === (VV.headerWord(lk.S.LoadSteps) & lk.ab.PlayerBound) ? MM = null : MM ??= performance.now(), null === IX && null === KX) return;
      null === dM || XM || (XM = !0, (0, RV.X)("wasm_startup_loaded", dM));
      let FV = 0;
      null !== KX ? FV = -1 : !0 === (null === (GV = pX) || void 0 === GV ? void 0 : GV.activated) && (FV = ~lk.bb.TerrainDrawn);
      const kV = VV.headerWord(lk.S.LoadSteps) & FV & ~yM;
      if (0 === kV) return;
      yM |= kV;
      const iV = performance.now();
      0 !== (kV & lk.bb.PlayerChunk) && (eM.done(), RM.playerChunk(iV, document.hidden), wM = Zj(), (0, sk.warmCrashCounts)());
      for (const lV of xj(kV))(0, RV.X)(lV, iV)
    }

    function Nj() {
      return uX && zj()
    }

    function zj() {
      return Bd && bj()
    }

    function bj() {
      return null === Od || Od.startupDone
    }

    function hj(VV, GV) {
      const FV = Kd;
      (null === FV || void 0 === FV ? void 0 : FV.conn) === VV ? Qj(FV, GV) : kX++
    }

    function Qj(VV, GV) {
      const {
        ws: FV
      } = VV;
      return FV.readyState === WebSocket.OPEN ? (FV.send(GV), !0) : FV.readyState === WebSocket.CONNECTING && VV.pendingBytes + GV.byteLength <= mI ? (VV.pending.push(GV.slice()), VV.pendingBytes += GV.byteLength, !0) : (kX++, !1)
    }

    function VR() {
      return null !== KX && Nj()
    }

    function GR() {
      var VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV, YV;
      EM = !0, cM.stop(), TM.end(), (0, oK.endLookDebugTake)(), vK = null, HL(), (0, QV.B)().unlockPointer(), (0, QV.A)(null), null === (VV = od) || void 0 === VV || VV(), od = null, null === (GV = (0, VG.u)()) || void 0 === GV || GV.followCursorAim(null), (0, oF.R)(), (0, VG.f)(), zI.stop(), null === (FV = kM) || void 0 === FV || FV(), kM = null, null === (kV = iM) || void 0 === kV || kV(), iM = null, null === (iV = lM) || void 0 === iV || iV(), lM = null, (0, Cf.p)(), null === (lV = hX) || void 0 === lV || lV.stop(), hX = null, null === (fV = QX) || void 0 === fV || fV.stop(), QX = null, (0, Oi.q)(null), null === (KV = yd) || void 0 === KV || KV(), yd = null, null === (yV = Id) || void 0 === yV || yV.stop(), Id = null, null === (IV = Ld) || void 0 === IV || IV.stop(), Ld = null, null !== (dV = sI) && void 0 !== dV && null !== (XV = dV.textures) && void 0 !== XV && XV.assets && (0, Tf.j)(null), null === (MV = sI) || void 0 === MV || MV.stop(), sI = null, NI = null;
      const wV = jd;
      jd = null, wV && (wV.stop(), gR(wV)), null === (LV = cd) || void 0 === LV || LV.dispose(), cd = null, null === (jV = pd) || void 0 === jV || jV.dispose(), pd = null, Od = null, null === (RV = qd) || void 0 === RV || RV(), qd = null, null === (eV = Yd) || void 0 === eV || eV(), Yd = null, null !== sd && (clearTimeout(sd), sd = null), null === (gV = wd) || void 0 === gV || gV.stop(), wd = null, KL(), Bf.b.release(), uL();
      const oV = Ad;
      Ad = null;
      try {
        null === oV || void 0 === oV || oV.dispose()
      } catch (OV) {
        console.warn(`${gI} the sky's images didn't release`, OV)
      }(0, of.h)(null), null === (YV = PI) || void 0 === YV || YV.pagePreviews().endSession(null === (0, PG.s)())
    }

    function FR(VV) {
      if (!(0, IV.f)() || null !== vM) return;
      let GV = null,
        FV = null,
        kV = !1,
        iV = !1;
      const lV = {
        cancel: () => {
          var VV;
          kV = !0, iV || (0, Cf.d)().releaseHeld(), null !== GV && (clearTimeout(GV), GV = null), null === (VV = FV) || void 0 === VV || VV(), FV = null, vM === lV && (vM = null)
        }
      };
      vM = lV;
      let fV = performance.now();
      const KV = () => {
          GV = setTimeout(yV, 500)
        },
        yV = () => {
          var yV, dV;
          if (GV = null, kV) return;
          const XV = (MV = function(VV) {
            var GV, FV;
            const kV = nI;
            return {
              on: (0, IV.f)(),
              playPage: BM,
              sessionLive: QI && null !== kV && !kV.isStopped && !EM && !WM,
              inGame: null !== KX || null !== IX || null !== pX,
              replay: VV,
              leaveShown: null !== mX || null !== gX,
              socketOpen: null !== Kd && !Kd.left,
              leaveUnwalked: VX || zd || Nd,
              previewsOpen: null !== PI && !PI.pagePreviews().canDropInstance(),
              previewsStopped: null !== (GV = null === (FV = PI) || void 0 === FV ? void 0 : FV.pagePreviews().isStopped) && void 0 !== GV && GV,
              loaderCan: (0, HG.e)()
            }
          }(VV())).on ? MV.playPage ? MV.sessionLive ? MV.inGame ? {
            reason: "inGame",
            wait: "never"
          } : MV.replay ? {
            reason: "replay",
            wait: "never"
          } : MV.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : MV.loaderCan ? MV.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : MV.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : MV.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : MV.previewsOpen ? {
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
          var MV;
          if (null === XV) return iV = !0, lV.cancel(), void
          function() {
            var VV, GV, FV, kV, iV, lV, fV, KV;
            const yV = nI;
            if (null === yV) return;
            const IV = performance.now();
            let dV = null;
            try {
              dV = (0, PG.v)()
            } catch {
              dV = null
            }
            const XV = null === dV ? 0 : dV.buffer.byteLength / 1048576;
            yV.retire(), GR(), null === (VV = ZM) || void 0 === VV || VV(), ZM = null;
            const MV = null === (GV = null === (FV = PI) || void 0 === FV ? void 0 : FV.pagePreviews().dropInstance()) || void 0 === GV || GV;
            null === (kV = rM) || void 0 === kV || null === (iV = kV.__destroy_into_raw) || void 0 === iV || iV.call(kV), rM = null, nI = null, hI = null, uI = null, rI = null, uX = !1, vX = null, (0, tF.i)(null), rX = null, bX = null, md = null, Bd = !1, QM.forgetInstance(), null === (lV = PI) || void 0 === lV || lV.pageBuiltInAnimationPack().forgetInstance(), null === (fV = HF.wasmNetReady) || void 0 === fV || fV.call(HF, (() => 0)), delete window[KK], Rd = null;
            const LV = CM;
            if (CM = null, UM = null === LV ? 0 : aF(LV), null === (KV = DM) || void 0 === KV || KV.remove(), DM = null, !MV) return void lj("the previews kept the page's renderer as the core recycled");
            try {
              var jV;
              null === (jV = dV) || void 0 === jV || jV.grow(0)
            } catch (RV) {
              console.warn(`${gI} the old core's memory would not detach its views`, RV)
            }
            if ((0, MK.i)(), !(0, HG.q)()) return void lj("the loader kept the core's instance as it recycled");
            dV = null, QI = !1, Fd = Gd(), EM = !1, WM = !0, SM++, zI.resume(), (0, xf.d)(), globalThis.__bloxdCoreRecycles = SM, console.info(`${gI} core recycled: ${XV.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-IV)} ms`)
          }();
          const LV = null !== (yV = null === (dV = PI) || void 0 === dV ? void 0 : dV.pagePreviews()) && void 0 !== yV ? yV : null;
          if ("previews" !== XV.wait || null === LV) return "poll" !== XV.wait || performance.now() - fV >= 15e3 ? (lV.cancel(), void console.info(`${gI} core kept: ${XV.reason}`)) : void KV();
          FV = LV.onIdle((() => {
            FV = null, kV || (fV = performance.now(), KV())
          }))
        };
      (0, IV.d)().then((VV => {
        if (!kV) {
          if (null !== VV) return lV.cancel(), void console.info(`${gI} core kept: ${VV}`);
          fV = performance.now(), KV()
        }
      }))
    }

    function kR() {
      zI.freeSounds()
    }

    function iR() {
      var VV;
      if (null === (VV = vM) || void 0 === VV || VV.cancel(), !WM) return;
      WM = !1;
      const GV = performance.now();
      bM(uM, (() => {})), Fd.then((VV => {
        console.info(`${gI} core rebooted after recycle ${SM}: ${null===VV?"failed":"running"} in ${Math.round(performance.now()-GV)} ms`)
      }))
    }

    function lR(VV, GV) {
      var FV, kV;
      const iV = null !== (FV = null === (kV = jd) || void 0 === kV ? void 0 : kV.details()) && void 0 !== FV ? FV : {},
        lV = VV.site === wI || VV.site === oI || VV.site === sk.RENDER_RELOAD_SITE || VV.site === OI ? VV.error instanceof WebAssembly.RuntimeError || VV.error instanceof jk.e : !(0, Yk.E)(VV.error) && (0, qk.J)(VV);
      lV && VV.error instanceof Error && (0, PG.R)(VV.error);
      const fV = lV || VV.site === qk.z ? (0, sk.readTrap)(VV.error) : null,
        KV = null !== fV && (0, yk.f)(fV.kind, fV.refusedBytes) ? fV.refusedBytes : 0,
        yV = (0, Pk.l)(),
        IV = null === Rd ? (0, Rf.p)(function() {
          try {
            return (0, PG.v)().buffer.byteLength
          } catch {
            return 0
          }
        }(), KV, yV) : Rd.ceilingMayRefuse(KV, yV),
        dV = KV > 0 && !IV && fj() && !(0, xf.g)() ? (0, Pk.m)() : void 0;
      var XV;
      if (GR(), (0, xf.g)()) return aM.releaseNow(), console.warn(`${gI} the session stopped at ${VV.site} as the page reloads`, VV.error), void((0, Yk.E)(VV.error) || (null === (XV = VV.header) || void 0 === XV ? void 0 : XV.lastError) === ik.W.CoreBusy || (0, sk.reportStoppedCore)(VV, GV, fV, {
        memoryDetails: iV,
        memoryStep: dV
      }));
      (0, sk.showCrash)(VV, GV, fV, {
        memoryDetails: iV,
        memoryStep: dV
      })
    }

    function fR(VV) {
      var GV, FV;
      let {
        text: kV,
        reload: iV,
        stillBlocked: lV
      } = VV;
      if (JM) return;
      JM = !0, eM.done(), (0, Vi.gb)(), null === (GV = mX) || void 0 === GV || GV.abort(), mX = null, Bf.b.release();
      const fV = BM ? null !== (FV = kV.cancel) && void 0 !== FV ? FV : "general:back" : null;
      !async function(VV, GV, FV) {
        let kV = VV;
        for (; await rG(kV) && GV;) {
          if (null === FV || mF(!1) || mF(!0)) return void(0, OG.l)();
          kV = FV
        }
        BM && (0, OG.i)("/")
      }({
        ...kV,
        cancel: fV
      }, iV, null === lV ? null : {
        ...lV,
        cancel: fV
      })
    }

    function KR(VV, GV) {
      const FV = performance.now();
      return !(FV - GX[VV] < DI) && (GX[VV] = FV, console.warn(`${gI} ${GV}`), !0)
    }

    function yR(VV) {
      const {
        input: GV,
        net: FV,
        worker: kV
      } = VV.rings, iV = VV.optionsDropped, lV = GV.dropped + iV + FV.dropped + kV.dropped + kX;
      lV !== FX && KR("dropped", `${lV} records dropped so far (input ${GV.dropped}, options ${iV}, net ${FV.dropped}, worker ${kV.dropped}, net-out ${kX})`) && (FX = lV)
    }

    function IR() {
      var VV, GV;
      const FV = (0, Qk.e)();
      if (null === FV) return null;
      const kV = (0, Df.k)((0, Li.f)(FV), (0, Cf.d)().distanceCeiling());
      return {
        ...kV,
        horizontal: Math.min(kV.horizontal, null !== (VV = null === (GV = jd) || void 0 === GV ? void 0 : GV.shedDistanceInUse()) && void 0 !== VV ? VV : 1 / 0)
      }
    }

    function dR(VV) {
      var GV;
      return (null === (GV = CM) || void 0 === GV ? void 0 : GV.surface) === VV
    }

    function XR() {
      (0, AF.l)() && RX()
    }
    const MR = new WeakSet;

    function LR(VV) {
      var GV, FV;
      return {
        samples: uX ? zX : null,
        sunShadows: VV,
        renderDistance: null !== (GV = null === (FV = IR()) || void 0 === FV ? void 0 : FV.horizontal) && void 0 !== GV ? GV : null
      }
    }

    function jR(VV) {
      dX = VV, (0, Vi.X)()
    }

    function RR() {
      var VV, GV, FV;
      const kV = IR();
      return {
        ...null === (VV = jd) || void 0 === VV ? void 0 : VV.pageKillSnapshot(),
        renderDistance: null !== (GV = null === kV || void 0 === kV ? void 0 : kV.horizontal) && void 0 !== GV ? GV : null,
        renderDistanceVertical: null !== (FV = null === kV || void 0 === kV ? void 0 : kV.vertical) && void 0 !== FV ? FV : null,
        chunkCap: ed,
        budgetBasis: gd,
        renderBackend: (0, xf.O)(),
        adPreload: XX,
        ...(0, Cf.d)().snapshot(),
        ...SM > 0 && {
          coreRecycles: SM
        },
        ...(0, bV.h)(),
        ...(0, yK.d)(),
        ...(0, Gi.e)(dX)
      }
    }

    function eR() {
      var VV, GV, FV, kV;
      if (null === jd) return WM ? function() {
        const VV = new YK.e(null, {
            storedChunks: () => 0,
            gpuBytes: () => UM,
            jsHeapBytes: YK.m,
            jsHeapFloorBytes: (0, YK.k)((0, ii.c)())
          }),
          GV = (0, PG.Q)() ? (0, PG.v)().buffer.byteLength : 0;
        return VV.read(GV), {
          wasmMainMiB: Math.round(GV / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: SM,
          ...VV.snapshot(),
          renderBackend: (0, xf.O)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const iV = null !== (VV = null === (GV = bX) || void 0 === GV ? void 0 : GV.canvas) && void 0 !== VV ? VV : null;
      return {
        ...jd.pageKillSnapshot(),
        renderBackend: (0, xf.O)(),
        canvasW: null !== (FV = null === iV || void 0 === iV ? void 0 : iV.width) && void 0 !== FV ? FV : null,
        canvasH: null !== (kV = null === iV || void 0 === iV ? void 0 : iV.height) && void 0 !== kV ? kV : null,
        canvasMP: null === iV ? null : Math.round(iV.width * iV.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === iV ? null : zX,
        ...SM > 0 && {
          coreRecycles: SM
        }
      }
    }

    function gR(VV) {
      var GV;
      console.info(`${gI} wasm memory at the session's end`, VV.details());
      const {
        wasmMainMiB: FV,
        wasmWorkersMiB: kV,
        peakStoredChunks: iV
      } = VV.pageKillSnapshot(), lV = navigator.deviceMemory;
      (0, YV.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: FV,
        wasmWorkersMiB: kV,
        peakStoredChunks: iV
      }, {
        client: "wasm",
        renderBackend: null !== (GV = (0, xf.O)()) && void 0 !== GV ? GV : "none",
        os: (0, Fi.getOperatingSystem)(),
        deviceMemory: String(null !== lV && void 0 !== lV ? lV : "unreported")
      })
    }

    function YR() {
      null !== jd && (jd.refreshStats(), gR(jd))
    }

    function wR(VV, GV) {
      if (!VV.isStopped) try {
        GV()
      } catch (FV) {
        VV.crash(qk.A, FV)
      }
    }

    function oR() {
      return dd ??= FV.e(97).then((() => FV(55282))).catch((VV => {
        throw dd = null, VV
      })), dd
    }
    async function OR() {
      const {
        createWorldgenWorker: VV,
        worldgenWorkerReady: GV
      } = await oR();
      return await GV(), VV
    }

    function tR(VV) {
      var GV;
      null === (GV = dd) || void 0 === GV || GV.then(VV, (() => {}))
    }
    const qR = {
        joined: () => KX,
        halted: () => EM
      },
      AR = {
        count: 0
      };

    function TR() {
      return performance.now() - Math.max(vd, Sd) >= CI
    }

    function cR(VV) {
      const GV = document.hidden || xd ? "all" : "budget";
      xd = !0;
      const FV = Bj(VV, !1, GV, !0, "starved");
      var kV;
      FV && (yR(VV), null === (kV = jd) || void 0 === kV || kV.afterFrame());
      return FV
    }

    function pR(VV) {
      VV.isStopped || 0 === VV.rings.net.cursor || TR() && !cR(VV) || VV.rings.net.cursor > 0 && performance.now() - Sd >= CI / 2 && function(VV) {
        sd ??= setTimeout((() => {
          sd = null, pR(VV)
        }), CI)
      }(VV)
    }

    function aR(VV, GV) {
      return async function(VV, GV, FV) {
        let {
          stop: kV,
          stillWanted: iV,
          beforeReload: lV
        } = FV;
        const fV = await (0, Nl.j)(VV, {
          stillWanted: iV,
          beforeReload: async () => {
            kV(), await Promise.all([(0, sk.flushCrashReports)(OG.e), null === lV || void 0 === lV ? void 0 : lV()])
          },
          reload: OG.l
        });
        return fV || GV(), fV
      }(VV, GV, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: GR
      })
    }
    let BR = !1;

    function mR() {
      return BR = !0, async function(VV, GV, kV) {
        const {
          gamePackSource: iV
        } = await FV.e(159).then((() => FV(44358)));
        await ej.packStep(VV, ((FV, lV) => FV.packForGame(VV, iV(GV), lV, kV)), kV)
      }(...arguments)
    }

    function DR(VV) {
      ! function(VV, GV) {
        VV((VV => {
          null === VV || void 0 === VV || VV.subscribe((VV => {
            let {
              pack: FV,
              gameSource: kV
            } = VV;
            GV(null === kV || null === FV ? null : {
              pack: FV,
              source: "" === kV ? null : kV
            })
          }))
        }))
      }(Lj, VV)
    }
    let CR = !1,
      UR = null,
      JR = !1,
      ER = !1;

    function uR() {
      var VV;
      CR || (CR = !0, EG = (VV, GV) => (0, cG.A)(pG.f.get().getCurrentLanguageCode(), VV, GV), zM("play", wG), (0, LV.n)(new bR), KV.gameBridge.attach(yG), PR().catch((() => {})), (0, VG.y)((VV => {
        mG(VV.setTextHost)
      })), VV = WR, DX.add(VV), function(VV) {
        for (const GV of Ud) VV(GV);
        Jd.add(VV)
      }((VV => {
        ZR(rR[VV])
      })))
    }
    const rR = {
      booted: lV.o.INITIALISE_NOA,
      texturesIn: lV.o.REGISTRATION,
      modelsIn: lV.o.SETUP_LIFEFORMS
    };

    function ZR(VV) {
      yV.i.wX("matchmakeAndPlayStepCompleted", {
        step: VV,
        totalSubSteps: 1
      })
    }

    function WR(VV) {
      if (!JR) return;
      const {
        gameNameWithVariation: GV,
        lobbyName: FV
      } = (0, LV.b)();
      if (VV.code === kV.e.serverUpdating.code && !(0, LV.h)()) return (new bR).leaveLive(), void SR(GV, FV);
      xV.e.leftGame(GV, VV.code), yV.i.wX("unwantedLeftGame", {
        reason: vR(VV),
        requiresRefresh: VV.requiresRefresh,
        canReconnect: null !== VV.reconnect,
        automaticallyReconnect: VV.reconnecting,
        canPlayAgain: VV.canPlayAgain,
        gameNameWithVariation: GV,
        lobbyName: FV,
        leaveCode: VV.code
      }), (new bR).leaveLive()
    }

    function vR(VV) {
      return null !== VV.reasonKey ? {
        translationKey: VV.reasonKey
      } : "gameOrPluginKick" === VV.name ? (0, ZG.d)(VV.reason) : `You have disconnected from the server.\n${VV.reason}`
    }

    function SR(VV, GV) {
      var kV;
      kV = (0, dV.y)(VV, GV), Promise.resolve().then((() => FV(2043))).then((VV => {
        let {
          navigatePreserveSearch: GV
        } = VV;
        GV(kV)
      })).catch((VV => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", VV), (0, OG.i)(kV)
      }))
    }

    function PR() {
      return UR ??= Promise.all([FV.e(100), FV.e(102), FV.e(101), FV.e(103), FV.e(99), FV.e(119), FV.e(342), FV.e(343), FV.e(109), FV.e(330), FV.e(310), FV.e(301), FV.e(121), FV.e(63)]).then((() => FV(44289))).then((VV => {
        try {
          VV.attachPlayGameSources()
        } catch (GV) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", GV),
            function(VV) {
              Fd.then((GV => {
                null === GV || GV.isStopped || EM ? console.warn(`${gI} the play sources threw as they attached, after the client stopped`, VV) : lR({
                  site: OI,
                  error: VV,
                  header: null
                }, bI)
              }))
            }(GV), GV
        }
      }), (VV => {
        throw UR = null, new VG.d(VV)
      })), UR
    }

    function HR() {
      const VV = (0, dG.d)().catch((VV => {
        throw new VG.d(VV)
      }));
      return Promise.all([PR(), VV]).then((() => {}))
    }
    async function nR(VV, GV) {
      uR(), BR = !0, JR = !0;
      let FV = {
          place: VV.place,
          matchedAt: VV.matchedAt
        },
        fV = VV.place.gameNameWithVariation;
      const KV = (0, MV.e)();
      let yV = null;
      const IV = await GL({
        matchmake: async () => {
          let GV = FV;
          if (FV = null, null === GV) {
            const FV = await VV.rematch();
            if (FV.isError()) throw yV = FV.asError().forward(), new Error(FV.asError().message);
            GV = {
              place: FV.getValue(),
              matchedAt: performance.now()
            }
          }
          fV = GV.place.gameNameWithVariation, await (0, eV.h)();
          return {
            target: await (0, LG.h)(VV.userContext, GV.place, jj(), KV),
            matchedAt: GV.matchedAt,
            freshMs: LG.d
          }
        },
        pageReady: HR,
        onFailure: (VV, GV) => {
          null === yV && function(VV, GV) {
            eM.done(), (0, sk.reportPageJoinFailure)(VV, bI, GV)
          }(VV, {
            sinceJoinStartMs: GV,
            game: fV
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => VV.userContext.invalidateTrafficCode(),
        signal: GV
      });
      switch (IV.kind) {
        case "joined":
          if (KV) {
            setTimeout((() => {
              WV.ready()
            }), 0);
            const {
              game: VV
            } = IV;
            (0, MV.t)((() => {
              VV.endJoinAd() && ((0, RV.F)(), WV.adEnded())
            }))
          }
          return ER || (ER = !0, HV.j.setItem(SV.nc, HV.j.getItem(SV.nc) + 1), (0, PV.is99NightsCrazyGamesBundle)() && HV.j.setItem(SV.lc, HV.j.getItem(SV.lc) + 1)), JR ? (ZR(lV.o.CONNECT_TO_GAME_SERVER), ZR(lV.o.SHADER_PACK), function() {
            var VV, GV;
            return null !== (VV = null === (GV = md) || void 0 === GV ? void 0 : GV.runsInJoinedGame()) && void 0 !== VV && VV
          }() && (0, vV.reportShaderPackSession)(VV.userContext, fV).catch((VV => {
            console.error("Failed to report the shader pack session", VV)
          })), function() {
            const VV = function() {
              var VV, GV;
              return null !== (VV = null === (GV = md) || void 0 === GV ? void 0 : GV.couldntRunInJoinedGame()) && void 0 !== VV ? VV : null
            }();
            null !== VV && (0, vV.reportShaderPackCouldntRun)(VV)
          }(), iV.c.value(void 0)) : zR("The server ended the game as it joined");
        case "failed":
          if (!IV.reloading) {
            if (null !== yV) return yV;
            if ((IV.error instanceof XG.k || IV.error instanceof XG.c) && IV.error.code === kV.e.serverUpdating.code) {
              if (GV.aborted) return zR("Left the game while it loaded");
              const {
                gameNameWithVariation: VV,
                lobbyName: FV
              } = (0, LV.b)();
              return SR(VV, FV), zR("The server is updating")
            }
            return IV.error instanceof oG.d ? iV.c.errorWithCode(IV.error.messageKey, lV.o.SHADER_PACK, {
              severity: "medium"
            }) : iV.c.errorWithCode(function(VV) {
              if (VV instanceof XG.t || VV instanceof zV.f) return VV.message;
              if (xR(VV)) return (0, IG.g)(VV.code, VV.serverText);
              return IG.b
            }(IV.error), lV.o.CONNECT_TO_GAME_SERVER, {
              error: sR(IV.error) ? IV.error : void 0,
              severity: NR(IV.error),
              gameServerUnreachable: (0, MG.d)(IV.error),
              joinFailure: (0, MG.i)(IV.error),
              rematch: (0, sV.b)(IV.error),
              gameRefused: (0, NV.b)(IV.error)
            })
          }
          return zR("Reloading into the new build");
        case "stopped":
          return zR("The game client stopped, and shows why");
        case "uG":
          return zR("Left the game while it loaded")
      }
    }

    function xR(VV) {
      return VV instanceof XG.k || VV instanceof XG.c && "attach" !== VV.stage
    }

    function sR(VV) {
      return !(VV instanceof XG.t) && !xR(VV) && void 0 === (0, MG.d)(VV)
    }

    function NR(VV) {
      return xR(VV) ? VV instanceof XG.c && (0, IG.f)(VV.code).requiresRefresh ? "medium" : "low" : sR(VV) || VV instanceof XG.t ? "medium" : "low"
    }

    function zR(VV) {
      return iV.c.errorWithCode(VV, lV.o.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        uG: !0
      })
    }
    class bR {
      leave(VV) {
        if ((0, bV.d)()) {
          var GV, FV;
          if ((0, fV.e)()) return;
          (0, jV.b)(!0 === (null === (GV = (0, bV.p)()) || void 0 === GV || null === (FV = GV.currentViewer) || void 0 === FV ? void 0 : FV.unsavedChanges), VV)
        } else this.leaveLive()
      }
      leaveLive() {
        var VV;
        BR && (null === (VV = jj()) || void 0 === VV || VV.endGamePack());
        if (!JR) return;
        JR = !1, (0, nV.c)();
        try {
          var GV;
          null === (GV = (0, VG.u)()) || void 0 === GV || GV.clearWasmCameraScreen()
        } catch (kV) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", kV)
        }
        const {
          gameNameWithVariation: FV
        } = (0, LV.b)();
        try {
          YL((0, IV.f)())
        } finally {
          (0, LV.o)({
            websocketUrl: null
          }), yV.i.wX("leaveGame", {
            gameNameWithVariation: FV
          }), (0, XV.cb)(), FR(bV.d)
        }
      }
      isReplay() {
        return (0, bV.d)()
      }
    }
  },
  44191: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => kV,
      l: () => KV,
      m: () => fV
    });
    const kV = 12e4,
      iV = 3e4,
      lV = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: VV => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", VV), () => {
          document.removeEventListener("visibilitychange", VV)
        })
      };

    function fV(VV) {
      return `it sent no start within ${Math.round(VV)} ms`
    }
    class KV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lV;
        this.timeoutMs = VV, this.onTimeout = GV, this.now = FV, this.visibility = kV, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = kV.listen((() => {
          this.onVisibility()
        })), kV.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const VV = this.step;
        return null === VV ? 0 : Math.min(this.now() - VV.at, VV.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const VV = this.timeoutMs - this.counted;
        if (VV <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const GV = Math.min(VV, 5e3);
        this.step = {
          at: this.now(),
          ms: GV
        }, this.arm(GV, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(VV, GV) {
        this.timer = setTimeout((() => {
          this.timer = null, GV()
        }), VV)
      }
    }
  },
  39046: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(948);

    function iV(VV) {
      return [Math.max(kV.h.maxChunkHorizAddDistance, VV[0]), Math.max(kV.h.maxChunkVertAddDistance, VV[1])]
    }
  },
  44129: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = {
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
for (const VV in modules) Object.freeze(modules[VV]);