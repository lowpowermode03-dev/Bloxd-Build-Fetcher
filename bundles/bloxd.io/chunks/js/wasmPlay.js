export const id = 89;
export const ids = [88, 89];
export const modules = {
  43970: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI,
      h: () => XI
    });
    const AI = "The world isn't loaded, so no blocks can be seen.",
      XI = "The world isn't loaded, so nothing in it can be seen."
  },
  42695: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      g: () => KI,
      i: () => TI,
      l: () => uI,
      o: () => GI,
      q: () => fI
    });
    var AI = eI(73),
      XI = eI(915);
    const aI = {
      frame: II => {
        const LI = requestAnimationFrame((() => {
          II()
        }));
        return () => {
          cancelAnimationFrame(LI)
        }
      },
      afterFrame: II => {
        const LI = setTimeout(II, 0);
        return () => {
          clearTimeout(LI)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class KI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XI.f,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aI,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = II, this.page = LI, this.onHiddenMount = eI, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (II(), () => {}) : (LI ? this.waiting.unshift(II) : this.waiting.push(II), this.schedule(), () => {
          const LI = this.waiting.indexOf(II);
          LI >= 0 && (this.waiting.splice(LI, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(II) {
        this.finishing = !0, this.allMounted.length = 0;
        const LI = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? II() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(LI))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? LI() : this.page.afterFrame(LI)
      }
      whenAllMounted(II) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (II(), () => {}) : (this.allMounted.push(II), () => {
          const LI = this.allMounted.indexOf(II);
          LI >= 0 && this.allMounted.splice(LI, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const LI = performance.now();
        for (; this.waiting.length > 0 && II() && (this.mountNext(), !(performance.now() - LI >= 30)););
      }
      mountWhile(II) {
        for (; this.waiting.length > 0 && II();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((II => {
          this.cancelIdle = null, this.mountForTask((() => II.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const II = this.waiting.shift(),
          LI = !this.shown,
          eI = performance.now();
        try {
          II()
        } finally {
          LI && this.onHiddenMount(performance.now() - eI), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const II of this.allMounted.splice(0)) II()
        }
      }
      stop() {
        var II, LI, eI;
        null === (II = this.cancelIdle) || void 0 === II || II.call(this), this.cancelIdle = null, null === (LI = this.cancelFrame) || void 0 === LI || LI.call(this), this.cancelFrame = null, null === (eI = this.cancelAfterFrame) || void 0 === eI || eI.call(this), this.cancelAfterFrame = null
      }
    }
    let SI = null;

    function fI(II) {
      return SI = II, () => {
        SI === II && (SI = null)
      }
    }

    function GI() {
      var II;
      null === (II = SI) || void 0 === II || II.hurry()
    }

    function uI(II) {
      null !== SI ? SI.finish(II) : II()
    }
    const yI = (0, AI.createContext)(null);

    function TI(II) {
      let {
        children: LI,
        first: eI = !1
      } = II;
      const XI = (0, AI.useContext)(yI),
        [aI, KI] = (0, AI.useState)(null === XI);
      return (0, AI.useEffect)((() => {
        if (!aI && null !== XI) return XI.request((() => {
          KI(!0)
        }), eI)
      }), [eI, aI, XI]), aI ? (0, AI.createElement)(AI.Fragment, null, LI) : null
    }
  },
  39076: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      g: () => TI,
      i: () => uI,
      j: () => vI
    });
    var AI = eI(73),
      XI = eI(5506),
      aI = eI(26),
      KI = eI(2532),
      SI = eI(1702),
      fI = eI(1733),
      GI = eI(1840);

    function uI() {
      const [II, LI] = (0, AI.useState)(SI.y);
      return (0, AI.useEffect)((() => {
        const II = () => {
          LI((0, SI.y)())
        };
        return II(), (0, fI.g)(II)
      }), []), II
    }

    function yI() {
      return null === (0, SI.y)() && aI.e.get("clientEscMenuOptions").showChat
    }

    function TI() {
      return (0, aI.n)(["clientEscMenuOptions"]), uI(), yI()
    }

    function HI(II) {
      KI.gameBridge.send("setServerCookie", {
        key: XI.e,
        value: String(II)
      })
    }

    function vI() {
      const II = !TI();
      (0, AI.useEffect)((() => {
        HI(II)
      }), [II]), (0, GI.i)("gameConnectionResumed", (() => {
        HI(II)
      }))
    }
  },
  7462: (II, LI, eI) => {
    eI.d(LI, {
      c: () => uI
    });
    var AI = eI(26),
      XI = eI(29),
      aI = eI(1565),
      KI = eI(1615);
    const SI = 3e4,
      fI = 1e3;

    function GI() {
      return "visible" === document.visibilityState && "inGame" === AI.e.get("gameState") && (0, aI.A)()
    }

    function uI(II, LI) {
      (0, KI.u)() || function(II, LI, eI) {
        let AI = 0;
        const XI = setInterval((() => {
          LI() && (AI += fI, AI >= II && (clearInterval(XI), eI()))
        }), fI)
      }(SI, GI, (() => {
        LI().then((() => {
          II(`saved for the player after ${SI/1e3} s of play`), (0, KI.D)(), XI.i.zy("chat", {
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
  12742: (II, LI, eI) => {
    function AI(II, LI) {
      return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(LI * II.length))]
    }

    function XI(II) {
      return II.toFixed(1)
    }
    eI.d(LI, {
      b: () => XI,
      d: () => AI
    })
  },
  39034: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = new Set(["chunkBorders"])
  },
  42472: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      f: () => AI
    });
    const AI = 3,
      XI = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39276: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      g: () => GI
    });
    var AI = eI(1977),
      XI = eI(4388);

    function aI(II) {
      var LI;
      return {
        ...XI.b.store,
        yaw: XI.b.store.yaw + (null !== (LI = AI.c[II].previewYaw) && void 0 !== LI ? LI : 0)
      }
    }

    function KI(II, LI) {
      II instanceof Promise ? II.then(LI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : LI(II)
    }
    class SI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var LI;
        this.view = II, null === (LI = this.opened) || void 0 === LI || LI.show(II)
      }
      resize(II, LI) {
        var eI;
        this.size = {
          width: II,
          height: LI
        }, null === (eI = this.opened) || void 0 === eI || eI.resize(II, LI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class fI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), KI(II, (II => {
          if (this.closed) II.close();
          else {
            this.opened = II, null !== this.size && II.resize(...this.size);
            for (const [LI, eI] of this.cosmetics) II.setCosmetic(LI, eI);
            null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.sceneShown && II.showScene(!0), this.parked && II.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, LI;
        return null !== (II = null === (LI = this.opened) || void 0 === LI ? void 0 : LI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, LI) {
        var eI;
        this.cosmetics.set(II, LI), null === (eI = this.opened) || void 0 === eI || eI.setCosmetic(II, LI)
      }
      setNametag(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setNametag(II)
      }
      playEmote(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.playEmote(II)
      }
      setArmour(II) {
        var LI;
        this.armour = II, null === (LI = this.opened) || void 0 === LI || LI.setArmour(II)
      }
      showScene(II) {
        var LI;
        this.sceneShown = II, null === (LI = this.opened) || void 0 === LI || LI.showScene(II)
      }
      setParked(II) {
        var LI;
        this.parked = II, null === (LI = this.opened) || void 0 === LI || LI.setParked(II)
      }
      setStill(II) {
        var LI;
        this.still = II, null === (LI = this.opened) || void 0 === LI || LI.setStill(II)
      }
      setOrbit(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      setZoom(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setZoom(II)
      }
      async untilDrawn(II) {
        var LI;
        await this.ready, await (null === (LI = this.opened) || void 0 === LI ? void 0 : LI.untilDrawn(II))
      }
      async untilShown() {
        var II, LI;
        await this.ready, await (null === (II = this.opened) || void 0 === II || null === (LI = II.untilShown) || void 0 === LI ? void 0 : LI.call(II))
      }
      drawWaitState() {
        var II, LI, eI;
        return null === this.opened ? {
          opened: "false"
        } : null !== (II = null === (LI = (eI = this.opened).drawWaitState) || void 0 === LI ? void 0 : LI.call(eI)) && void 0 !== II ? II : {}
      }
      cantDraw() {
        var II, LI, eI;
        return null !== (II = null === (LI = this.opened) || void 0 === LI || null === (eI = LI.cantDraw) || void 0 === eI ? void 0 : eI.call(LI)) && void 0 !== II && II
      }
      resize() {
        for (var II, LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        this.size = eI, null === (II = this.opened) || void 0 === II || II.resize(...eI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const GI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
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
      openMob(II) {
        return new SI(this.current().openMob(II))
      }
      openPet(II) {
        return new SI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new SI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      openCharacter(II, LI) {
        return new fI(this.current().openCharacter(II, LI))
      }
    }
  },
  44052: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      reportLowDroppedToClassic: () => HI,
      reportShaderPackCouldntRun: () => yI,
      reportShaderPackFailedInGame: () => TI,
      reportShaderPackSession: () => vI
    });
    var AI = eI(707),
      XI = eI(894),
      aI = eI(1895),
      KI = eI(2337),
      SI = eI(1905),
      fI = eI(42087),
      GI = eI(1187),
      uI = eI(42080);

    function yI(II) {
      (0, KI.reportClientError)("matchmake_failed", II, AI.o[AI.o.SHADER_PACK])
    }

    function TI() {
      yI("shaderPack:failedToCompile"), uI.shaderPackPage.loadActivePreset().then((async II => {
        if (null !== II && void 0 !== II && II.presetCopy) {
          const {
            turnOffFailedPreset: LI
          } = await eI.e(197).then((() => eI(10140)));
          await LI(II.presetCopy)
        } else if (null !== II && void 0 !== II && II.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: II
          } = await Promise.resolve().then((() => eI(5715)));
          II()
        }
      })).catch((II => {
        console.error("Failed to turn off the shader pack preset", II)
      }))
    }

    function HI() {
      yI("shaderPack:lowDroppedToClassic"), uI.shaderPackPage.loadActivePreset().then((async II => {
        if (null !== II && void 0 !== II && II.presetCopy) {
          const {
            turnOffFailedPreset: LI
          } = await eI.e(197).then((() => eI(10140)));
          await LI(II.presetCopy)
        } else if (null !== II && void 0 !== II && II.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: II
          } = await Promise.resolve().then((() => eI(5715)));
          II()
        }
      })).catch((II => {
        console.error("Failed to turn off the Low WebGL2 dropped", II)
      }))
    }
    async function vI(II, LI) {
      var eI;
      const AI = null === (eI = await uI.shaderPackPage.preload()) || void 0 === eI ? void 0 : eI.listing,
        KI = (0, fI.e)();
      AI && null !== KI && await SI.b.reportShaderPackSession(II, {
        packId: AI.packId,
        sourceHash: AI.sourceHash,
        game: (0, aI.e)(LI, XI.E, "other"),
        playSessionId: KI,
        visitSessionId: (0, GI.getVisitSessionId)()
      })
    }
  },
  42139: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      c: () => aI
    });
    let AI = [];

    function XI(II) {
      AI.push(II)
    }

    function aI() {
      for (let LI = 0; LI < AI.length; LI++) try {
        AI[LI]()
      } catch (II) {
        console.error("Error in a game reset callback:", II)
      }
      AI = []
    }
  },
  12949: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      g: () => KI,
      j: () => SI,
      l: () => aI
    });
    let AI = Promise.resolve(),
      XI = !1;

    function aI(II) {
      AI = II, XI = !1;
      const LI = () => {
        AI === II && (XI = !1)
      };
      II.then(LI, LI)
    }

    function KI() {
      return AI
    }

    function SI() {
      XI = !0
    }

    function fI() {
      return XI
    }
  },
  42099: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => KI,
      j: () => fI,
      m: () => GI
    });
    let AI = 0;
    const XI = new Set;

    function aI() {
      for (const II of [...XI]) II()
    }

    function KI(II) {
      let LI = !0;
      AI++, 1 === AI && aI();
      const eI = () => {
        LI && (LI = !1, null === II || void 0 === II || II.removeEventListener("abort", eI), AI--, 0 === AI && aI())
      };
      return null !== II && void 0 !== II && II.aborted ? eI() : null === II || void 0 === II || II.addEventListener("abort", eI, {
        once: !0
      }), eI
    }

    function SI(II, LI) {
      const eI = KI(LI);
      return II.then(eI, eI), II
    }

    function fI() {
      return AI > 0
    }

    function GI(II) {
      return XI.add(II), () => {
        XI.delete(II)
      }
    }
  },
  42092: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => KI,
      k: () => fI
    });
    var AI = eI(42099);
    let XI = 0;
    const aI = new Set;

    function KI(II) {
      XI++;
      const LI = (0, AI.g)(),
        eI = () => {
          if (LI(), XI--, 0 === XI)
            for (const II of [...aI]) II()
        };
      return II.then(eI, eI), II
    }

    function SI() {
      return XI > 0
    }

    function fI(II) {
      return new Promise((LI => {
        let eI = !1;
        const AI = () => {
            eI || (eI = !0, clearTimeout(KI), aI.delete(AI), setTimeout(LI, 0))
          },
          KI = setTimeout(AI, II);
        0 !== XI ? aI.add(AI) : AI()
      }))
    }
  },
  42077: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => aI
    });
    const AI = 2;

    function XI(II) {
      var LI;
      return !0 !== (null === II || void 0 === II ? void 0 : II.saveData) && !/2g$/.test(null !== (LI = null === II || void 0 === II ? void 0 : II.effectiveType) && void 0 !== LI ? LI : "")
    }

    function aI() {
      return XI(navigator.connection)
    }

    function KI(II) {
      return function(II, LI, eI) {
        return void 0 !== II && XI(II) && "cellular" !== II.type && (eI || void 0 !== LI && LI > 0 && LI <= AI)
      }(navigator.connection, navigator.hardwareConcurrency, II)
    }
  },
  10297: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      e: () => XI
    });
    let AI = null;

    function XI(II) {
      AI = II
    }

    function aI(II) {
      return null !== AI && AI(II)
    }
  },
  44059: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI,
      e: () => uI
    });
    var AI = eI(896),
      XI = eI(2416),
      aI = eI(1464),
      KI = eI(12913);
    const SI = [250, 500, 1e3, 2e3, 1250],
      fI = 406;

    function GI(II) {
      if ("object" !== typeof II || null === II) return !1;
      const {
        code: LI,
        message: eI
      } = II, XI = AI.e.duplicateLobbyNameError;
      return (LI === XI.code || LI === fI) && (eI === XI.text || eI === XI.text + AI.n)
    }
    async function uI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XI.e;
      for (let XI = 0;; XI++) {
        let KI;
        (0, aI.r)(LI);
        try {
          return await II()
        } catch (AI) {
          if (KI = SI[XI], void 0 === KI || !GI(AI)) throw AI
        }
        await eI(KI, LI)
      }
    }
    const yI = new Set([AI.e.duplicateLobbyNameError.code, AI.e.lobbyCantBeCreated.code, AI.e.roomDisposedEarlyError.code, AI.e.roomDisposedLateError.code, AI.e.serverRoomLimitReached.code]);

    function TI(II) {
      if (GI(II)) return !0;
      const LI = (0, KI.e)(II);
      return "number" === typeof LI && yI.has(LI)
    }
  },
  44132: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(936),
      XI = eI(121);
    const aI = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function KI() {
      return "undefined" !== typeof window && (II = (0, XI.isMobile)(), LI = (0, AI.e)(), II && null !== LI && aI.has(LI));
      var II, LI
    }
  },
  12907: (II, LI, eI) => {
    eI.d(LI, {
      d: () => GI,
      f: () => fI
    });
    var AI = eI(441);

    function XI(II) {
      if (!II.startsWith("{")) return II;
      let LI;
      try {
        LI = JSON.parse(II)
      } catch {
        return II
      }
      return function(II) {
        if (null === (0, AI.zd)(II)) return !1;
        const {
          params: LI
        } = II;
        return void 0 === LI || "object" === typeof LI && null !== LI && Object.values(LI).every((II => "string" === typeof II))
      }(LI) ? LI : II
    }
    var aI = eI(1438),
      KI = eI(1493);

    function SI(II) {
      return (0, aI.y)(KI.i.get().getCurrentLanguageCode(), II.translationKey, II.params)
    }

    function fI(II) {
      const LI = XI(II);
      return "string" === typeof LI ? LI : SI(LI)
    }

    function GI(II) {
      const LI = XI(II);
      return "string" === typeof LI ? LI : SI({
        translationKey: "moderation:kicked",
        params: {
          reason: SI(LI)
        }
      })
    }
  },
  42085: (II, LI, eI) => {
    eI.d(LI, {
      d: () => WI,
      h: () => FI
    });
    var AI = eI(733),
      XI = eI(162),
      aI = eI(996),
      KI = eI(5506),
      SI = eI(728),
      fI = eI(3811),
      GI = eI(441),
      uI = eI(742),
      yI = eI(2383),
      TI = eI(1592),
      HI = eI(6815),
      vI = eI(121),
      cI = eI(813),
      JI = eI(2294),
      BI = eI(767),
      hI = eI(42087),
      pI = eI(42),
      zI = eI(1187),
      dI = eI(2111),
      CI = eI(999),
      wI = eI(41708),
      mI = eI(1713),
      UI = eI(39076),
      sI = eI(2173);

    function WI() {
      var II, LI;
      return [...null !== (II = navigator.languages) && void 0 !== II ? II : [null !== (LI = navigator.language) && void 0 !== LI ? LI : "none"], "En-Gb"]
    }

    function FI(II, LI, eI, FI, lI) {
      const nI = (0, AI.l)(LI) ? (0, AI.y)(LI) : null,
        DI = II.isLoggedIn() && void 0 !== (0, XI.b)(aI.n, cI.siteUsed) ? (0, CI.f)() : null,
        {
          review: OI
        } = (0, mI.d)(),
        MI = {
          cookies: (0, JI.getAllCookiesForGameNameWithVariation)(LI),
          isMobile: (0, vI.isMobile)(),
          isUsingCustomGameTexturePack: null !== nI && lI(nI),
          generalCookies: {
            joinDiscord: !!pI.g.getItem("DiscordPressed"),
            newGo: HI.d,
            ...(0, dI.e)(II.getMetricsCookies()),
            trafficCode: FI,
            compliance: vI.compliance,
            [KI.e]: String(!(0, UI.c)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, vI.getBrowserName)(),
            version: (0, vI.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, vI.getPlatformType)(),
            deviceType: (0, BI.d)()
          },
          isLoggedIn: II.isLoggedIn(),
          lobbyName: eI,
          languages: WI(),
          version: SI.b,
          siteUsed: cI.siteUsed,
          subsiteUsed: cI.subsiteUsed,
          playSessionId: (0, hI.h)(LI),
          visitSessionId: (0, zI.getVisitSessionId)(),
          clientReason: yI.p.reason,
          budgetBasis: (0, wI.j)(),
          utcOffsetMinutes: (0, fI.m)(),
          inputClass: (0, sI.c)(),
          ...null !== TI.q && {
            diagClaim: TI.q.claimId
          },
          ...null !== DI && {
            webGpuLoss: DI
          },
          ...null !== OI && {
            review: OI
          }
        };
      return null !== nI && (0, GI.yc)(nI) ? (MI.lobbyName = (0, AI.h)(nI, (0, AI.v)(LI), eI), {
        roomName: `classic_${uI.e}`,
        joinOptions: MI
      }) : {
        roomName: LI,
        joinOptions: MI
      }
    }
  },
  12736: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      f: () => XI
    });
    let AI = null;

    function XI() {
      AI = performance.now()
    }

    function aI() {
      return AI
    }
  },
  39122: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      e: () => aI,
      g: () => KI
    });
    var AI = eI(38975);
    let XI = null;

    function aI(II) {
      XI = null === II ? null : {
        ...II
      }
    }

    function KI(II) {
      return null === XI ? II : {
        horizontal: Math.min(II.horizontal, XI.horizontal),
        vertical: Math.min(II.vertical, XI.vertical)
      }
    }

    function SI(II) {
      const [LI, eI] = (0, AI.b)(II);
      return null === XI ? [LI, eI] : [Math.max(II[0], Math.min(LI, XI.horizontal)), Math.max(II[1], Math.min(eI, XI.vertical))]
    }
  },
  7662: (II, LI, eI) => {
    eI.d(LI, {
      B: () => sI,
      E: () => WI,
      H: () => FI,
      I: () => hI,
      J: () => KI,
      L: () => SI,
      N: () => UI,
      e: () => mI,
      g: () => zI,
      k: () => nI,
      n: () => lI,
      r: () => BI,
      t: () => CI,
      v: () => pI,
      x: () => dI
    });
    var AI = eI(7667);
    const XI = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let aI = XI;

    function KI(II) {
      aI = null !== II && void 0 !== II ? II : XI
    }

    function SI() {
      return aI
    }
    const fI = new Set,
      GI = new Set;
    let uI = -1;
    const yI = new Set,
      TI = new Set;
    let HI = 0,
      vI = 0;
    const cI = new Set,
      JI = new Set;

    function BI(II) {
      return fI.add(II), () => {
        fI.delete(II)
      }
    }

    function hI(II, LI) {
      for (const AI of fI) try {
        AI(II)
      } catch (eI) {
        LI(eI)
      }
    }

    function pI(II) {
      return GI.add(II), () => {
        GI.delete(II)
      }
    }

    function zI(II, LI) {
      const eI = uI < 0 ? 0 : II - uI;
      uI = II;
      for (const XI of GI) try {
        XI(eI)
      } catch (AI) {
        LI(AI)
      }
    }

    function dI(II) {
      return yI.add(II), () => {
        yI.delete(II)
      }
    }

    function CI(II) {
      return TI.add(II), () => {
        TI.delete(II)
      }
    }
    let wI = 0;

    function mI(II) {
      wI += II
    }

    function UI() {
      const II = wI;
      return wI = 0, II
    }

    function sI(II) {
      return cI.add(II), () => {
        cI.delete(II)
      }
    }

    function WI(II) {
      return JI.add(II), () => {
        JI.delete(II)
      }
    }

    function FI() {
      HI = 0, vI = 0, uI = -1
    }

    function lI(II, LI) {
      if ("paced" === II) return vI += LI, null;
      if ("drawn" !== II && "skipped" !== II) return null;
      const eI = LI + vI;
      return vI = 0, eI
    }

    function nI(II, LI, eI, XI) {
      const aI = (0, AI.f)(LI),
        KI = II > 0 ? performance.now() : 0;
      for (let AI = 0; AI < II; AI++)
        for (const II of cI) try {
          II()
        } catch (SI) {
          XI(SI)
        }
      if (II > 0 && mI(performance.now() - KI), null !== eI) {
        for (const II of yI) try {
          II(eI)
        } catch (SI) {
          XI(SI)
        }
        HI += eI
      }
      if ("drawn" === LI) {
        const II = HI;
        HI = 0;
        for (const LI of TI) try {
          LI(II)
        } catch (SI) {
          XI(SI)
        }
      }
      for (const AI of JI) try {
        AI(II, aI)
      } catch (SI) {
        XI(SI)
      }
    }
  },
  43961: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI
    });
    var AI = eI(43970),
      XI = eI(42472);

    function aI(II) {
      return {
        current: () => II,
        watch: () => () => {}
      }
    }

    function KI() {}
    const SI = Object.freeze([0, 0, 0]),
      fI = {
        states: {
          health: aI({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: aI({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: aI({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: aI({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: aI({}),
          creativeVisibility: aI({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: aI(null),
          heldItemAim: aI({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: aI(!1),
          gliderBoostFuel: aI(0),
          flight: aI({
            canFly: !1,
            flying: !1
          }),
          crafting: aI({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: aI({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: aI({}),
          fullInventory: aI(!1),
          crosshairTarget: aI({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: aI(!0),
          freeCamera: aI({
            allowed: !1,
            movesFly: !1
          }),
          replay: aI(null),
          replayEdits: aI(null),
          replayRecorder: aI(XI.c),
          replayVideoExporting: aI(!1)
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
          selectHotbarSlot: KI,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: KI,
          setInventoryOpen: KI,
          changeIronChestPasskey: KI,
          dragReplayCamera: KI,
          applyTemporaryThirdPerson: KI,
          holdEmoteWheel: KI,
          recordFlyingMiddleText: KI,
          focusCrafting: KI,
          craftRecipe: () => ({
            PK: 0,
            Nf: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: KI,
          setShopOpen: KI,
          buyShopItem: KI,
          saveBedwarsQuickBuy: KI,
          setLobbyPromoShown: KI,
          lobbyManage: KI,
          sendChatMessage: () => !1,
          ignorePlayer: KI,
          reportPlayer: KI,
          reportWorldCodeChat: KI,
          requestDiscordReportKey: KI,
          reportLobbyOrGame: KI,
          playEmote: KI,
          updateMyCosmetic: KI,
          writeOnBoard: KI,
          writeBook: KI,
          writeNameTag: KI,
          setCustomLobbyBlock: KI,
          openIronChest: KI,
          sendCodeCollab: KI,
          clickCodeBlock: KI,
          bindCustomButtonKeys: KI,
          pressCustomButton: KI,
          moveReplayFreecam: KI,
          holdReplayFreecamVertical: KI,
          respawn: KI,
          wakeUp: KI,
          requestLeaderboard: KI,
          completeTask: KI,
          setServerCookie: KI,
          achievementRequest: KI,
          answerUiRequest: KI,
          chooseRewardedAd: KI,
          answerCreatorPurchase: KI,
          setCameraZoom: KI,
          setFreeCameraMovesFly: KI,
          setBlockHighlight: KI,
          setCrosshairInteractPrompt: KI,
          setLookSensitivity: KI,
          replayAction: KI,
          setReplayPlaying: KI,
          seekReplay: KI,
          setReplayCameraMode: KI,
          syncReplayCameraMode: KI,
          setReplayCameraKeyframe: KI,
          moveReplayCameraKeyframe: KI,
          deleteReplayCameraKeyframes: KI,
          setReplayPlaybackMark: KI,
          playReplayFromStart: KI,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: KI,
          exportReplayVideo: KI,
          toggleRecording: KI,
          saveClip: KI,
          setRecorderPrefs: KI,
          setReplayViewerOpen: KI
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => AI.e,
          worldCodeAiGameState: () => AI.h
        },
        lookups: {
          localPos: () => SI,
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
  42495: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      g: () => aI
    });
    var AI = eI(41666);
    let XI = null;

    function aI(II) {
      XI = II
    }

    function KI() {
      const II = XI;
      if (void 0 === (null === II || void 0 === II ? void 0 : II.fY)) return null;
      if ((0, AI.i)(II)) return !1;
      try {
        return II.fY()
      } catch (LI) {
        return (0, AI.m)(II, LI), !1
      }
    }
  },
  7688: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      h: () => aI,
      k: () => KI,
      l: () => AI,
      n: () => SI
    });
    const AI = {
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
      XI = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      aI = {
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
      KI = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      SI = [16]
  },
  43984: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      f: () => aI,
      h: () => XI
    });
    let AI = null;

    function XI(II) {
      AI = II
    }

    function aI(II) {
      AI === II && (AI = null)
    }

    function KI() {
      var II;
      null === (II = AI) || void 0 === II || II()
    }
  },
  43791: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(4100),
      XI = eI(4102);

    function aI() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function KI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aI;
      (0, XI.i)(AI.g.PointerLock, AI.k.Releasing, 0, 0, 0), II()
    }
  },
  42359: (II, LI, eI) => {
    eI.d(LI, {
      b: () => HI,
      c: () => TI,
      d: () => cI,
      e: () => zI,
      g: () => yI
    });
    var AI = eI(26),
      XI = eI(4100),
      aI = eI(4102),
      KI = eI(4106),
      SI = eI(4284),
      fI = eI(29);
    let GI = !1;
    const uI = [0, 0];

    function yI(II, LI) {
      if (GI = 0 !== II || 0 !== LI, (0, KI.e)() && GI) return !1;
      const eI = (0, aI.i)(XI.g.Joystick, 0, II, LI, 0);
      return eI && (uI[0] = II, uI[1] = LI), eI
    }

    function TI() {
      return GI
    }
    const HI = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function vI(II) {
      return II.classList.contains("TouchKeyHit") && JI() ? null : II.firstElementChild
    }

    function cI(II) {
      return II.classList.contains("TouchKeyHit") && !II.classList.contains("CanvasZone") ? {
        whole: !JI(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: BI(vI(II))
      }
    }

    function JI() {
      return document.documentElement.classList.contains(SI.o)
    }

    function BI(II) {
      return !(II instanceof HTMLElement) || II.offsetWidth <= 0 || II.offsetHeight <= 0 ? null : {
        width: II.offsetWidth,
        height: II.offsetHeight
      }
    }

    function hI(II, LI) {
      const eI = II => Math.min(65535, Math.round(4 * II));
      return (eI(II) | eI(LI) << 16) >>> 0
    }

    function pI(II) {
      return {
        x: II.left + II.width / 2,
        y: II.top + II.height / 2,
        radius: Math.min(II.width, II.height) / 2
      }
    }
    const zI = new class {
      constructor(II) {
        this.write = II, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        LI ? this.elements.set(II, {
          element: LI,
          hidden: eI
        }) : this.elements.delete(II), this.measureOne(II)
      }
      measure() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = II.left, this.canvasTop = II.top;
        for (const LI of this.elements.keys()) this.measureOne(LI)
      }
      hitZone(II, LI) {
        let eI = null,
          AI = 1;
        for (const XI of this.elements.keys()) {
          const aI = this.shown(XI);
          if (!aI) continue;
          const {
            rect: KI,
            element: SI
          } = aI, fI = pI(KI), GI = Math.max(0, KI.width / 2 - fI.radius), uI = Math.max(0, KI.height / 2 - fI.radius), yI = Math.max(0, Math.abs(II - fI.x) - GI), TI = Math.max(0, Math.abs(LI - fI.y) - uI), HI = SI.firstElementChild;
          let cI = Math.hypot(yI, TI) / fI.radius;
          const JI = BI(vI(SI));
          JI && (cI = Math.min(cI, Math.max(2 * Math.abs(II - fI.x) / JI.width, 2 * Math.abs(LI - fI.y) / JI.height))), cI < AI && (eI = {
            code: XI,
            element: SI,
            key: HI,
            ...fI
          }, AI = cI)
        }
        return eI
      }
      measureOne(II) {
        const LI = this.shown(II);
        if (!LI) return void this.write(XI.g.TouchZone, II, 0, 0, 0);
        const {
          rect: eI,
          element: AI
        } = LI, aI = pI(eI);
        this.write(XI.g.TouchZone, II, aI.x - this.canvasLeft, aI.y - this.canvasTop, hI(eI.width, eI.height));
        const KI = BI(vI(AI));
        this.write(XI.g.TouchZone, 256 | II, 0, 0, KI ? hI(KI.width, KI.height) : 0)
      }
      shown(II) {
        const LI = this.elements.get(II),
          eI = AI.e.get("worldPanelHud");
        if (!LI || LI.hidden || "none" === eI) return null;
        const XI = LI.element.getBoundingClientRect();
        return XI.width <= 0 || XI.height <= 0 ? null : {
          rect: XI,
          element: LI.element
        }
      }
    }(aI.i);
    (0, fI.j)(SI.i, (() => {
      zI.measure()
    }))
  },
  7548: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => KI,
      j: () => GI
    });
    var AI = eI(4100),
      XI = eI(4102);
    const aI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function KI(II) {
      return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !aI.has(II.type))
    }

    function SI(II) {
      let LI = null;
      const eI = eI => {
          const XI = KI(eI);
          XI !== LI && (LI = XI, II(AI.g.UiCapture, AI.x.Keyboard, 0, 0, XI ? AI.x.Keyboard : 0))
        },
        XI = II => {
          eI(II.target)
        },
        aI = II => {
          eI(II.relatedTarget)
        },
        SI = () => {
          eI(document.activeElement)
        },
        fI = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", XI, fI), document.addEventListener("focusout", aI, fI), document.addEventListener("keydown", SI, fI), eI(document.activeElement), () => {
        document.removeEventListener("focusin", XI, fI), document.removeEventListener("focusout", aI, fI), document.removeEventListener("keydown", SI, fI)
      }
    }
    const fI = new Map;

    function GI(II, LI) {
      var eI;
      let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fI.set(AI, (null !== (eI = fI.get(AI)) && void 0 !== eI ? eI : 0) & ~II | LI & II);
      let aI = 0;
      for (const XI of fI.values()) aI |= XI;
      return (0, XI.n)(II, aI & II)
    }
  },
  44066: (II, LI, eI) => {
    eI.d(LI, {
      c: () => BI,
      d: () => hI
    });
    var AI = eI(44069),
      XI = eI(2260),
      aI = eI(896),
      KI = eI(2225),
      SI = eI(2375),
      fI = eI(1451),
      GI = eI(813),
      uI = eI(1374);
    async function yI(II, LI) {
      const {
        "3PSIDMCPP": eI
      } = await (0, uI.postJsonWithMetricsCookiesAndJsonResponse)(`${fI.clientSideServerUrls.indexUrl}/index/app-attestation`, LI, {
        retries: 0
      }, II.getMetricsCookies());
      II.setAppAttestedAuthJwt(eI)
    }
    async function TI(II) {
      if ("mobileAndroid" === GI.siteUsed && await async function(II) {
          try {
            return await yI(II, {
              trafficCode: await II.getTrafficCode()
            }), !0
          } catch (LI) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", LI), !1
          }
        }(II)) return !0;
      try {
        const {
          token: LI
        } = await (0, SI.b)();
        return await yI(II, {
          appCheckToken: LI
        }), !0
      } catch (LI) {
        return LI instanceof XI.e && "failed" === LI.code ? (console.warn("The app couldn't get an App Check token:", LI), II.markAppAttestationTried()) : console.error("Failed to attest the app:", LI), !1
      }
    }
    async function HI(II, LI) {
      return function(II) {
        return "object" === typeof II && null !== II && II.code === aI.e.VpnIp.code
      }(LI) && function(II) {
        return KI.appBridge.supports("appCheck") && II.isLoggedIn() && !II.hasTriedAppAttestation()
      }(II) && await TI(II)
    }
    var vI = eI(42085),
      cI = eI(41643),
      JI = eI(41820);
    const BI = AI.c.timeForPlayerToConnect - 1e4;
    async function hI(II, LI, eI, AI) {
      let XI;
      try {
        XI = await II.getTrafficCode()
      } catch (uI) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", uI), new JI.z(uI)
      }
      const {
        gameNameWithVariation: aI,
        lobbyName: KI
      } = LI, SI = () => {
        const LI = (0, vI.h)(II, aI, KI, XI, (II => {
          var LI;
          return null !== (LI = null === eI || void 0 === eI ? void 0 : eI.isUsingCustomGameTexturePack(II)) && void 0 !== LI && LI
        }));
        LI.joinOptions.wasmClient = !0;
        const SI = (0, cI.I)();
        return null !== SI && (LI.joinOptions.renderBackend = SI), LI.joinOptions.joinAdHold = AI, LI
      }, {
        roomName: fI,
        joinOptions: GI
      } = SI();
      return {
        endpoint: LI.endpoint,
        roomName: fI,
        joinOptions: GI,
        session: {
          gameNameWithVariation: aI,
          lobbyName: KI,
          playerDbId: II.whamm
        },
        optionsAfterRefusal: async LI => await HI(II, LI) ? SI().joinOptions : null
      }
    }
  },
  44231: (II, LI, eI) => {
    eI.d(LI, {
      c: () => vI,
      e: () => TI,
      h: () => yI,
      i: () => HI
    });
    var AI = eI(5855),
      XI = eI(39122),
      aI = eI(5834),
      KI = eI(44127),
      SI = eI(41863);
    let fI = null,
      GI = null,
      uI = null;

    function yI(II) {
      fI = II, GI = null
    }

    function TI() {
      var II, LI;
      return null !== (II = null === (LI = fI) || void 0 === LI ? void 0 : LI.footprint()) && void 0 !== II ? II : null
    }

    function HI() {
      var II;
      fI = null, GI = null, null === (II = uI) || void 0 === II || II.sessionStopped()
    }

    function vI() {
      return uI ??= new SI.b((0, aI.m)(), {
        gc: () => {
          const II = (0, AI.e)();
          return null === II ? null : {
            full30s: II.fullGcs30s(),
            high: null !== II.highEpisode()
          }
        },
        resetBaseline: () => {
          GI = null
        },
        markBaseline: () => {
          GI ??= TI()
        },
        headroomBytes: () => {
          const II = TI();
          return null === II || null === GI ? null : GI + (0, aI.l)() - II
        },
        sheds: () => {
          var II, LI;
          return null !== (II = null === (LI = fI) || void 0 === LI ? void 0 : LI.sheds()) && void 0 !== II ? II : 0
        },
        reachable: XI.g
      }, {
        now: () => performance.now(),
        after: (II, LI) => {
          const eI = setTimeout(LI, II);
          return () => {
            clearTimeout(eI)
          }
        }
      }, (() => {
        const II = (0, KI.d)();
        null !== II && (0, KI.n)(II)
      }), (II => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${II}`)
      })), uI
    }
  },
  7944: (II, LI, eI) => {
    function AI(II, LI) {
      return KI(II, LI)
    }

    function XI(II, LI) {
      return KI(aI(II), aI(LI))
    }

    function aI(II) {
      var LI, eI, AI, XI, aI;
      return {
        textureOverrides: null !== (LI = II.textureOverrides) && void 0 !== LI ? LI : {},
        modelOverrides: null !== (eI = II.modelOverrides) && void 0 !== eI ? eI : {},
        skyBoxes: null !== (AI = II.skyBoxes) && void 0 !== AI ? AI : {},
        customCss: null !== (XI = II.customCss) && void 0 !== XI ? XI : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (aI = II.animations) && void 0 !== aI ? aI : {}
      }
    }

    function KI(II, LI) {
      if (II === LI) return !0;
      if ("object" !== typeof II || "object" !== typeof LI || null === II || null === LI || Array.isArray(II) !== Array.isArray(LI)) return !1;
      const eI = II,
        AI = LI,
        XI = Object.keys(eI);
      return XI.length === Object.keys(AI).length && XI.every((II => Object.prototype.hasOwnProperty.call(AI, II) && KI(eI[II], AI[II])))
    }
    eI.d(LI, {
      c: () => XI,
      f: () => AI
    })
  },
  44124: (II, LI, eI) => {
    eI.d(LI, {
      e: () => CI,
      h: () => zI,
      j: () => cI,
      m: () => vI
    });
    var AI = eI(2416),
      XI = eI(1464),
      aI = eI(44059),
      KI = eI(9409),
      SI = eI(41838),
      fI = eI(41820);
    const GI = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      uI = 3,
      yI = [500, 1500];

    function TI(II) {
      const LI = new URL(II);
      return {
        secure: "https:" === LI.protocol || "wss:" === LI.protocol,
        host: LI.host,
        pathname: LI.pathname.replace(/\/+$/, ""),
        search: LI.searchParams.toString()
      }
    }

    function HI(II, LI, eI) {
      const {
        secure: AI,
        host: XI,
        pathname: aI,
        search: KI
      } = TI(II);
      return `${AI?"https":"http"}://${XI}${aI}/matchmake/${LI}/${encodeURIComponent(eI)}${KI?`?${KI}`:""}`
    }

    function vI(II, LI) {
      var eI;
      const AI = null !== (eI = LI.protocol) && void 0 !== eI ? eI : "ws";
      if ("ws" !== AI) throw new Error(`seat reservation asks for the ${AI} transport`);
      const {
        secure: XI,
        host: aI,
        pathname: KI,
        search: SI
      } = TI(II), fI = new URLSearchParams(SI);
      fI.append("sessionId", LI.sessionId), LI.reconnectionToken && fI.append("reconnectionToken", LI.reconnectionToken);
      return `${XI?"wss":"ws"}://${LI.room.publicAddress||`${aI}${KI}`}/${LI.room.processId}/${LI.room.roomId}?${fI.toString()}`
    }
    async function cI(II, LI, eI) {
      var SI;
      let GI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const TI = null !== (SI = GI.sleep) && void 0 !== SI ? SI : AI.e,
        vI = new XI.d(GI.signal),
        cI = new KI.e((() => {
          (0, XI.l)(vI.controller, new KI.i("seat"))
        })),
        {
          signal: pI
        } = vI;
      try {
        const AI = await (0, aI.e)((() => async function(II, LI, eI, AI) {
          var aI;
          const {
            signal: KI,
            sleep: SI
          } = AI, GI = HI(II, "joinOrCreate", LI), TI = JSON.stringify(eI);
          let vI = null;
          for (let HI = 0; HI < uI; HI++) {
            var cI;
            if (HI > 0) await SI(null !== (cI = yI[HI - 1]) && void 0 !== cI ? cI : 1500, KI);
            let II;
            (0, XI.r)(KI);
            try {
              II = await BI(GI, TI, AI)
            } catch (pI) {
              (0, XI.r)(KI), vI = JI(pI);
              continue
            }
            const {
              response: LI,
              answer: eI,
              refusal: aI,
              lost: uI
            } = II;
            if (null === uI) {
              if (null !== aI) throw hI(aI, eI);
              if (LI.ok && null !== eI && wI(eI)) return eI;
              vI = new fI.w(`seat request answered HTTP ${LI.status}${null===eI?" without JSON":" without a seat"}`, !1, void 0, LI.status)
            } else vI = JI(uI.error)
          }
          throw null !== (aI = vI) && void 0 !== aI ? aI : new fI.w("seat request made no attempt", !1)
        }(II, LI, eI, {
          ...GI,
          signal: pI,
          sleep: TI
        })), pI, TI);
        return cI.answered(), AI
      } finally {
        cI.stop(), vI.unfollow()
      }
    }

    function JI(II) {
      return new fI.w(II instanceof Error ? II.message : String(II), !0, II)
    }
    async function BI(II, LI, eI) {
      var AI;
      const {
        signal: aI
      } = eI, KI = null !== (AI = eI.fetch) && void 0 !== AI ? AI : fetch, SI = await KI(II, {
        method: "POST",
        headers: {
          ...GI,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: LI,
        credentials: "include",
        signal: aI
      }), {
        answer: fI,
        lost: uI
      } = await async function(II) {
        try {
          const LI = await II.json();
          return {
            answer: "object" === typeof LI && null !== LI ? LI : null,
            lost: null
          }
        } catch (LI) {
          return {
            answer: null,
            lost: LI instanceof SyntaxError ? null : {
              error: LI
            }
          }
        }
      }(SI), yI = null !== fI && "string" === typeof fI.error ? fI.error : null;
      var TI;
      null !== yI && (null === (TI = eI.onRefusal) || void 0 === TI || TI.call(eI));
      return (0, XI.r)(aI), {
        response: SI,
        answer: fI,
        refusal: yI,
        lost: uI
      }
    }

    function hI(II, LI) {
      return new fI.n(II, "number" === typeof(null === LI || void 0 === LI ? void 0 : LI.code) ? LI.code : 0, (0, SI.j)(II).text)
    }
    class pI extends Error {
      constructor(II, LI) {
        super(II), this.code = LI, this.name = "SeatHttpError"
      }
    }
    async function zI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: XI,
        answer: aI,
        refusal: KI,
        lost: SI
      } = await BI(HI(II, "reconnect", LI), JSON.stringify({
        reconnectionToken: eI
      }), AI);
      if (null !== SI) throw SI.error;
      if (!XI.ok) {
        const II = null !== aI && "number" === typeof aI.code && 0 !== aI.code ? aI.code : XI.status;
        throw new pI(`the seat's reconnect was refused: ${null!==KI&&void 0!==KI?KI:`HTTP ${XI.status}`}`, II)
      }
      if (null !== KI) throw hI(KI, aI);
      if (null === aI || !wI(aI)) throw new Error("the seat's reconnect answered " + (null === aI ? "without JSON" : "without a seat"));
      return {
        ...aI,
        reconnectionToken: eI
      }
    }
    const dI = 10;

    function CI(II) {
      if (II.byteLength < 2 || II[0] !== dI) return null;
      const LI = 2 + II[1];
      return LI > II.byteLength ? null : (new TextDecoder).decode(II.subarray(2, LI))
    }

    function wI(II) {
      const LI = II.room;
      return "string" === typeof II.sessionId && "object" === typeof LI && null !== LI && "string" === typeof LI.roomId && "string" === typeof LI.processId && "string" === typeof LI.name
    }
  },
  7940: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      e: () => SI
    });
    var AI = eI(2973),
      XI = eI(7944);
    let aI = null;

    function KI(II) {
      aI = {
        pack: II.metaData.id === AI.d ? null : II
      }
    }

    function SI(II) {
      return !(null === aI || !(0, XI.f)(aI.pack, II)) && (aI = null, !0)
    }
  },
  41503: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44247: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => AI
    });
    const AI = "bloxd-wasm-joined",
      XI = "bloxd-wasm-first-view"
  },
  44041: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      followPageUiPack: () => nc,
      loadGameAheadOfCode: () => KH,
      packForGame: () => lc,
      playWasmGame: () => rc,
      prefetchWasmPreviews: () => PT,
      setGamePackConfirm: () => hv,
      startWasmPlay: () => Zc,
      startWasmPreviews: () => gT
    });
    var AI = eI(896),
      XI = eI(1490),
      aI = eI(707),
      KI = eI(44046),
      SI = eI(2532),
      fI = eI(29),
      GI = eI(6805),
      uI = eI(7159),
      yI = eI(1702),
      TI = eI(2265),
      HI = eI(1713),
      vI = eI(9971),
      cI = eI(1576),
      JI = eI(12949),
      BI = eI(894),
      hI = eI(1584),
      pI = eI(6682),
      zI = eI(2410),
      dI = eI(5660);
    let CI = null,
      wI = null,
      mI = null,
      UI = !1,
      sI = "previews",
      WI = null,
      FI = !1,
      lI = 0,
      nI = null,
      DI = 0;

    function OI(II) {
      sI = II
    }

    function MI(II) {
      var LI;
      const eI = II instanceof Error ? II.name : null;
      return null !== (LI = BI.e.find((II => II === eI))) && void 0 !== LI ? LI : "other"
    }

    function NI() {
      CI ??= performance.now()
    }

    function ZI() {
      jI(null === WI || "ok" === WI ? "stopped" : WI)
    }

    function jI(II) {
      var LI;
      const eI = nI;
      if (null === eI) return;
      nI = null;
      const AI = performance.now();
      (0, hI.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (LI = wI) && void 0 !== LI ? LI : eI) - eI)),
        bootMs: Math.round(AI - eI),
        recycles: lI
      }, {
        outcome: II,
        deviceMemory: (0, pI.h)()
      })
    }

    function QI(II) {
      wI ??= performance.now(), WI = II, DI > 0 && iI()
    }

    function iI() {
      null !== wI && null !== WI && (0, cI.S)("wasm_loaded", wI, `${WI}:${(0,pI.h)()}`)
    }
    const VI = {
      ready: () => {
        zI.b.markAdmissionAwaited()
      },
      adEnded: () => {
        zI.b.markJoinAdEnded()
      },
      admitted: () => {
        zI.b.markAdmitted()
      }
    };
    var EI = eI(44052),
      xI = eI(435),
      YI = eI(813),
      rI = eI(42);
    var RI = eI(42087),
      qI = eI(1905),
      tI = eI(44059),
      gI = eI(12913),
      PI = eI(9409),
      bI = eI(42845),
      kI = eI(2562),
      oI = eI(7662),
      IL = eI(41814),
      LL = eI(43961),
      eL = eI(43901);
    const AL = {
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

    function XL(II) {
      const LI = {
        ...LL.d[II]
      };
      for (const eI of Object.keys(AL[II])) delete LI[eI];
      return LI
    }

    function aL() {
      var II, LI;
      return null === (II = null === (LI = (0, IL.l)()) || void 0 === LI ? void 0 : LI.localPlayerAlive()) || void 0 === II || II
    }

    function KL() {
      var II, LI;
      return null !== (II = null === (LI = (0, IL.l)()) || void 0 === LI ? void 0 : LI.localDeaths()) && void 0 !== II ? II : null
    }
    const SL = {
        current: aL,
        watch: II => {
          let LI = aL(),
            eI = KL();
          return (0, oI.B)((() => {
            const AI = aL(),
              XI = KL(),
              aI = null !== XI && null !== eI && XI !== eI;
            eI = XI, aI ? (LI || II(!0), II(!1), AI && II(!0), LI = AI) : AI !== LI && (LI = AI, II(AI))
          }))
        }
      },
      fL = {
        states: {
          ...XL("states"),
          localPlayerAlive: SL
        },
        events: {
          ...XL("events"),
          localPlayerAliveSet: {
            watch: SL.watch
          }
        },
        commands: {
          ...XL("commands"),
          respawn: () => {
            var II;
            null === (II = (0, IL.l)()) || void 0 === II || II.respawn()
          },
          playEmote: II => {
            var LI;
            null === (LI = (0, IL.l)()) || void 0 === LI || LI.send(eL.e.PlayEmote, (0, eL.Q)({
              py: II
            }))
          },
          applyTemporaryThirdPerson: II => {
            var LI;
            let {
              durationMs: eI
            } = II;
            null === (LI = (0, IL.l)()) || void 0 === LI || LI.thirdPersonFor(eI)
          },
          bindCustomButtonKeys: II => {
            var LI;
            null === (LI = (0, IL.l)()) || void 0 === LI || LI.bindCustomButtonKeys(II)
          },
          pressCustomButton: II => {
            let {
              id: LI,
              down: eI
            } = II;
            const AI = (0, IL.l)();
            !0 === (null === AI || void 0 === AI ? void 0 : AI.pressCustomButton(LI, eI)) && eI && AI.predictSpectatorSwitch(LI, kI.c.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: II => {
            const LI = (0, eL.Z)({
                oS: II
              }),
              eI = () => {
                const II = (0, IL.l)();
                return !(null !== II && void 0 !== II && II.isSessionLive) || II.send(eL.e.StopSleeping, LI)
              };
            if (!eI()) {
              const II = (0, oI.B)((() => {
                eI() && II()
              }))
            }
          },
          setCameraZoom: II => {
            var LI;
            null === (LI = (0, IL.l)()) || void 0 === LI || LI.setCameraZoom(II)
          }
        },
        queries: XL("queries"),
        lookups: {
          ...XL("lookups"),
          cameraZoom: () => {
            var II, LI;
            return null !== (II = null === (LI = (0, IL.l)()) || void 0 === LI ? void 0 : LI.cameraZoom()) && void 0 !== II ? II : 0
          }
        }
      };
    var GL = eI(41838),
      uL = eI(7097),
      yL = eI(41820),
      TL = eI(41829),
      HL = eI(44066),
      vL = eI(1500),
      cL = eI(131),
      JL = eI(6815),
      BL = eI(3290),
      hL = eI(1407);
    const pL = {
      pK: () => (0, vL.f)(),
      inbuiltOverwritten: () => JL.e,
      reflectApplyHit: () => hL.b,
      definerHit: () => cL.currentUrl.c,
      emitReplaced: () => (0, fI.c)(),
      confirmMesh: () => (0, BL.b)(),
      confirmMeshHitStack: () => (0, BL.d)()
    };
    var zL = eI(41841),
      dL = eI(44077);
    var CL = eI(26),
      wL = eI(2538),
      mL = eI(2502),
      UL = eI(2599),
      sL = eI(1438),
      WL = eI(1493),
      FL = eI(41608);

    function lL() {
      return WL.i.get().getCurrentLanguageCode()
    }

    function nL(II) {
      const LI = () => {
        II({
          translate: (II, LI) => (0, sL.w)(lL(), II, LI),
          keyBindingText: II => {
            const LI = (0, mL.r)(II, CL.e.get("isTouchScreen"));
            return null !== LI ? (0, sL.y)(lL(), LI.translationKey, LI.params) : (0, mL.o)((0, mL.p)(II))
          },
          socialBadge: UL.g,
          hiddenNames: wL.c.shown,
          loadsFontRest: (0, FL.c)(lL())
        })
      };
      let eI = !1;
      const AI = () => {
        const II = lL();
        (0, sL.n)(II).then((() => {
          eI || II !== lL() || LI()
        }))
      };
      let XI = (0, UL.h)();
      LI(), AI();
      const aI = [(0, WL.j)((() => {
        LI(), AI()
      })), (0, fI.j)("customBindingsChanged", LI), (0, fI.j)("appManagerUpdated|isTouchScreen", LI), (0, UL.c)((() => {
        const II = (0, UL.h)();
        II !== XI && (XI = II, LI())
      })), wL.c.subscribe(LI)];
      return () => {
        eI = !0;
        for (const II of aI) II()
      }
    }
    var DL = eI(1445),
      OL = eI(43791),
      ML = eI(41893);
    const NL = {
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
      wasmScreens: DL.wasmScreens
    };
    let ZL = null;

    function jL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === ZL ? function(II) {
        var LI, eI;
        let AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [XI, aI] = II.split(":"), KI = null !== (LI = null === (eI = NL[XI]) || void 0 === eI ? void 0 : eI[aI]) && void 0 !== LI ? LI : II;
        return KI.replace(/\{\{(\w+)\}\}/g, ((II, LI) => {
          var eI;
          return null !== (eI = AI[LI]) && void 0 !== eI ? eI : II
        }))
      }(II, LI) : ZL(II, LI)
    }

    function QL(II, LI) {
      (0, OL.d)();
      const eI = document.createElement("div");
      eI.setAttribute("role", "alertdialog"), eI.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const AI = document.createElement("div");
      AI.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const XI = document.createElement("h2");
      XI.textContent = jL(II.title);
      const aI = document.createElement("p");
      if (aI.textContent = jL(II.help, II.helpValues), aI.style.whiteSpace = "pre-line", AI.append(XI, aI), II.discordLink) {
        const II = document.createElement("a");
        II.href = ML.d, II.target = "_blank", II.rel = "noreferrer", II.style.color = "#8ab4ff", II.textContent = jL("wasmScreens:reportOnDiscord"), AI.append(II)
      }
      const KI = document.createElement("div");
      return KI.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", AI.append(KI), eI.append(AI), document.body.append(eI), new Promise((AI => {
        const XI = II => {
            null === LI || void 0 === LI || LI.removeEventListener("abort", aI), eI.remove(), AI(II)
          },
          aI = () => {
            XI(!1)
          };
        null === LI || void 0 === LI || LI.addEventListener("abort", aI, {
          once: !0
        });
        const SI = (II, LI) => {
          const eI = document.createElement("button");
          eI.textContent = jL(II), eI.style.cssText = "padding:0.5rem 1.25rem;font:inherit", eI.addEventListener("click", (() => {
            XI(LI)
          })), KI.append(eI)
        };
        null !== II.cancel && SI(II.cancel, !1), SI(II.confirm, !0)
      }))
    }
    var iL = eI(12907),
      VL = eI(728),
      EL = eI(733),
      xL = eI(2565),
      YL = eI(3261),
      rL = eI(44036),
      RL = eI(3263);
    const qL = ["none", "idle", "now"];

    function tL() {
      const II = () => (0, YL.u)();
      return {
        memoryBytes: () => (0, YL.o)().buffer.byteLength,
        reserveUpFront: LI => II().UT(LI),
        reserveAhead: LI => II().mT(LI),
        setCeiling: LI => {
          II().sT(LI)
        },
        lowWater: () => qL[II().wT()] ?? "none",
        stats: () => function(II) {
          const LI = new Uint32Array((0, YL.o)().buffer, II, 17),
            eI = II => LI[II] ?? 0,
            AI = II => ({
              upFront: eI(II),
              ahead: eI(II + 1),
              onDemandInFrame: eI(II + 2),
              onDemand: eI(II + 3)
            });
          return {
            memoryBytes: eI(0),
            initialBytes: eI(1),
            liveBytes: eI(2),
            peakLiveBytes: eI(3),
            headroomBytes: eI(4),
            unusedBytes: eI(5),
            ceilingBytes: eI(6),
            reservesRefused: eI(7),
            grows: AI(8),
            grownBytes: AI(12),
            allocationsRefused: eI(16)
          }
        }(II().WT()),
        takeBallast: () => II().FT(),
        takePressure: () => II().lT()
      }
    }
    var gL = eI(7475),
      PL = eI(5889);
    var bL = eI(43999),
      kL = eI(1592),
      oL = eI(2383),
      Ie = eI(1595),
      Le = eI(5676),
      ee = eI(42139),
      Ae = eI(42092),
      Xe = eI(42099),
      ae = eI(791);
    var Ke = eI(6112);
    let Se = null;
    var fe = eI(1451),
      Ge = eI(1464),
      ue = eI(2416),
      ye = eI(6691),
      Te = eI(6781),
      He = eI(6295),
      ve = eI(65),
      ce = eI(988),
      Je = eI(2392),
      Be = eI(986),
      he = eI(12736),
      pe = eI(977),
      ze = eI(44082),
      de = eI(7667),
      Ce = eI(42495),
      we = eI(6705),
      me = eI(5780);
    const Ue = "webGpuHiddenKillRetry",
      se = 144e5;
    var We = eI(44090);

    function Fe(II) {
      let {
        surface: LI,
        backend: eI
      } = II;
      const AI = (XI = LI.width, aI = LI.height, Math.max(0, XI) * Math.max(0, aI) * 8);
      var XI, aI;
      if ("webgl" !== eI && "webgl1" !== eI) return AI;
      try {
        var KI;
        const II = LI,
          AI = "webgl" === eI ? II.getContext("webgl2") : II.getContext("webgl");
        null === AI || void 0 === AI || null === (KI = AI.getExtension("WEBGL_lose_context")) || void 0 === KI || KI.loseContext()
      } catch {}
      return AI
    }
    var le = eI(6721);

    function ne(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var eI;
        const AI = LI(),
          XI = II ? AI.getContext("webgl") : AI.getContext("webgl2");
        return null !== XI && (null === (eI = XI.getExtension("WEBGL_lose_context")) || void 0 === eI || eI.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var De = eI(44028),
      Oe = eI(42077);
    const Me = (Ne = function(II) {
      const LI = new URLSearchParams(II).get("wasmFill");
      return "any" === LI || "cores" === LI ? LI : null
    }("undefined" === typeof window ? "" : window.location.search), Ze = ae.b.wasm_fill_any_cores_v1, null !== Ne ? "any" === Ne : "any_cores" === Ze);
    var Ne, Ze;
    const je = "[bloxd-wasm-client]",
      Qe = [6e4, 12e4];
    let ie, Ve = null;

    function Ee(II, LI) {
      clearTimeout(ie), Ve = II;
      const eI = (II, AI, XI) => {
        ie = setTimeout((() => {
          const {
            due: XI,
            filledBefore: aI
          } = (0, De.b)(), KI = function(II, LI, eI) {
            if (!(0, Oe.b)(Me)) return "gate";
            const AI = II.joined();
            return null === AI ? "no-game" : AI !== Ve ? "other-game" : II.halted() ? "halted" : LI > 0 ? null : eI > 0 ? "filled-before" : "none-listed"
          }(LI, XI, aI);
          if ((0, hI.logClientMeasurement)("wasm_cache_fill", {
              due: XI,
              filledBefore: aI,
              atS: AI / 1e3
            }, {
              result: null !== KI && void 0 !== KI ? KI : "filling"
            }), null === KI) {
            console.info(`${je} wasm cache fill: downloading ${XI} module(s) for the HTTP cache, ${AI/1e3} s after playable`);
            const II = performance.now();
            return void(0, De.d)().then((LI => {
              let {
                downloaded: eI,
                failed: AI
              } = LI;
              const XI = (0, De.b)().due,
                aI = Math.round(performance.now() - II),
                KI = AI > 0 ? "failed" : XI > 0 ? "left" : "filled";
              (0, hI.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: eI,
                failed: AI,
                left: XI,
                ms: aI
              }, {
                result: KI
              }), console.info(`${je} wasm cache fill ${KI}: ${eI} downloaded, ${AI} failed, ${XI} still due, ${aI} ms`)
            }))
          }
          const SI = "gate" === KI ? void 0 : Qe[II + 1],
            fI = `${je} wasm cache fill skipped: ${KI}, ${AI/1e3} s after playable, ${`${XI} module(s) due, ${aI} filled before`}${void 0===SI?"":"; checking again later"}`;
          "none-listed" === KI || "filled-before" === KI ? console.info(fI) : "gate" !== KI && console.warn(fI), void 0 !== SI && eI(II + 1, SI, SI - AI)
        }), XI)
      };
      eI(0, Qe[0], Qe[0])
    }
    var xe = eI(41760),
      Ye = eI(1097);
    const re = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var Re = eI(44096);
    class qe {
      constructor(II, LI, eI) {
        this.showView = II, this.holdForAd = LI, this.render = eI
      }
      pointerUnlockRequestsChanged() {
        (0, ze.E)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, ze.s)())
        }]
      }
      setGameViewShown(II) {
        this.showView(II)
      }
      setGameView(II) {
        (0, Re.m)(II)
      }
      videoAdHold(II, LI) {
        this.holdForAd(II, LI)
      }
      gameRender() {
        return this.render()
      }
    }
    class te {
      leave(II) {
        ! function(II) {
          if (null !== (0, HI.d)().websocketUrl) try {
            (0, oI.L)().leaveGame(II)
          } finally {
            (0, HI.p)({
              websocketUrl: null
            })
          }
        }(II)
      }
      isReplay() {
        return !1
      }
    }
    class ge {
      constructor(II) {
        this.workMs = II
      }
      watchFrameStarts(II) {
        return (0, oI.v)(II)
      }
      watchFrames(II) {
        return (0, oI.t)(II)
      }
      watchTicks(II) {
        return (0, oI.B)(II)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Pe = eI(41908),
      be = eI(1719),
      ke = eI(44105);

    function oe(II) {
      return II >= 0 ? Math.min(1, II) : 0
    }

    function IA(II, LI) {
      const {
        fade: eI
      } = II;
      return null === eI || LI - eI.at >= eI.ms ? II.volume : eI.from + (II.volume - eI.from) * Math.max(0, (LI - eI.at) / eI.ms)
    }

    function LA(II) {
      const LI = Object.entries(II),
        eI = new Uint32Array(LI.length);
      let AI = 0;
      for (const [KI, [, SI]] of LI.entries()) eI[KI] = SI.length, AI += SI.length;
      const XI = new Float64Array(3 * AI);
      let aI = 0;
      for (const [, KI] of LI)
        for (const II of KI) XI.set(II, aI), aI += 3;
      return {
        blocks: LI.map((II => {
          let [LI] = II;
          return LI
        })).join("\0"),
        counts: eI,
        values: XI
      }
    }
    class eA {
      constructor(II, LI) {
        this.core = II, this.warn = LI, this.latest = 0
      }
      async feed() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AA;
        const LI = ++this.latest;
        let eI;
        try {
          eI = await II()
        } catch (AI) {
          return void(this.core.isStopped || LI !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", AI))
        }
        LI === this.latest && (this.core.setBlockColours(eI) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function AA() {
      return LA((await eI.e(9).then((() => eI(39434)))).averageColors)
    }
    var XA = eI(7670),
      aA = eI(7679),
      KA = eI(41772),
      SA = eI(6079),
      fA = eI(41899),
      GA = eI(41737),
      uA = eI(719),
      yA = eI(9673),
      TA = eI(716),
      HA = eI(441),
      vA = eI(41666);
    const cA = [3e4, 12e4, 3e5];
    class JA extends Error {}
    const BA = {
      mobTypes: uA.h,
      vehicleTypes: yA.c,
      mobAiStates: uA.d,
      playerPoses: TA.m
    };
    var hA = eI(41652),
      pA = eI(41675),
      zA = eI(41700);

    function dA(II) {
      return String(Math.max(0, Math.round(II)))
    }
    var CA = eI(41769),
      wA = eI(44111),
      mA = eI(1234),
      UA = eI(10297),
      sA = eI(44115),
      WA = eI(44121),
      FA = eI(3310),
      lA = eI(1565);
    const nA = "Reconnecting";
    class DA {
      constructor(II) {
        this.hooks = II, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = II => {
          II.persisted || this.leave()
        }, this.controller = new FA.f((LI => II.reconnect(LI)), {
          isSessionLive: () => !this.ended && II.isLive(),
          onPhaseChanged: II => {
            this.onPhaseChanged(II)
          },
          onReconnected: LI => {
            II.onReconnected(LI)
          },
          onGaveUp: LI => {
            !this.ended && II.isLive() && II.onGaveUp(this.sessionBased, LI)
          }
        })
      }
      onInitialInfo(II, LI) {
        this.graceMs = II, this.sessionBased = LI
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(II) {
        this.ended || this.controller.onConnectionLost(II, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const II = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          LI = this.controller.heldToken;
        this.end(), II && "" !== LI && this.hooks.releaseSeat(LI)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(II) {
        const LI = (0, FA.D)(II);
        LI !== this.stopped && (this.stopped = LI, this.hooks.freeze(LI));
        const eI = "frozen" === II || "resuming" === II && this.frozen;
        eI && !this.frozen ? (0, lA.x)(nA, {
          overridesPause: !0
        }) : !eI && this.frozen && (0, lA.v)(nA), this.frozen = eI, this.setListening("connected" !== II), fI.i.zy(FA.y, eI ? "frozen" : II)
      }
      setListening(II) {
        II !== this.listening && (this.listening = II, II ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var OA = eI(7548),
      MA = eI(4100);
    const NA = MA.x.KeysDisabled | MA.x.LookFrozen | MA.x.ClicksSuppressed,
      ZA = FA.i;
    var jA = (0, WA.b)("resumingConn");
    class QA {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = II, this.now = LI, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, jA, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new DA({
          reconnect: II => this.reconnect(II),
          isLive: () => II.isLive(),
          onReconnected: LI => {
            this.landed = LI, II.onReconnected(LI), this.landIfResumed()
          },
          onGaveUp: (LI, eI) => {
            this.abortAttempt(), II.onGaveUp(LI, eI)
          },
          freeze: LI => {
            II.qD(LI), (0, OA.j)(NA, LI ? NA : 0, "reconnectFreeze")
          },
          releaseSeat: II => {
            this.releaseSeat(II)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, sA.e)(this, jA)[jA]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(II) {
        let {
          conn: LI,
          graceMs: eI,
          sessionBased: AI,
          replayOffer: XI
        } = II;
        this.session.onInitialInfo(eI, AI), this.isResuming() && (this.initialInfoConn = LI, this.initialInfoOffer = XI, this.landIfResumed())
      }
      onResumeComplete(II) {
        0 !== II && (II === (0, sA.e)(this, jA)[jA] ? ((0, sA.e)(this, jA)[jA] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = II))
      }
      onDropped(II) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, sA.e)(this, jA)[jA] = 0, this.session.onConnectionLost(II)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, sA.e)(this, jA)[jA] = 0, this.session.end()
      }
      reconnect(II) {
        const LI = this.attempt;
        if (null !== LI && this.awaitingJoinRoom(LI)) return LI.result;
        this.abortAttempt();
        const eI = new AbortController,
          AI = this.drops,
          XI = {
            attachedAt: null
          },
          aI = this.shell.reconnect(II, eI.signal, (() => {
            XI.attachedAt = this.now()
          })).then((II => {
            if (this.clearAttempt(KI), this.drops !== AI) throw new Error("the resumed room dropped before its attempt settled");
            return II
          }), (II => {
            throw this.clearAttempt(KI), II
          })),
          KI = {
            abort: eI,
            socket: XI,
            result: aI
          };
        return this.attempt = KI, aI
      }
      clearAttempt(II) {
        this.attempt === II && (this.attempt = null)
      }
      abortAttempt() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const LI = this.attempt;
        this.attempt = null, null === LI || void 0 === LI || LI.abort.abort(II)
      }
      awaitingJoinRoom(II) {
        const LI = II.socket.attachedAt;
        return null !== LI && this.now() - LI < ZA
      }
      releaseSeat(II) {
        const LI = this.attempt,
          eI = null !== LI && this.awaitingJoinRoom(LI);
        this.abortAttempt(new yL.s), eI || this.shell.releaseSeat(II)
      }
      landIfResumed() {
        const II = this.landed;
        if (null !== II && II.conn === this.initialInfoConn) {
          const LI = this.initialInfoOffer && this.completedEarlyConn !== II.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !LI) return void this.session.onResumed();
          (0, sA.e)(this, jA)[jA] = II.conn, this.session.onResuming()
        }
      }
    }
    class iA {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = II, this.now = LI, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var II;
          const LI = this.now(),
            eI = LI - this.lastCheckAt <= 2e3;
          this.lastCheckAt = LI;
          const AI = "visible" === document.visibilityState;
          !AI || eI && this.wasVisible || (this.resumedAt = LI), this.wasVisible = AI, AI && null !== (II = re.serverSilenceExcused) && void 0 !== II && II.call(re) ? this.lastHeardAt = LI : AI && LI - this.lastHeardAt > 12e3 && LI - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = LI(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var VA = eI(44124);
    var EA = eI(41717),
      xA = eI(41708),
      YA = eI(2973),
      rA = eI(2487),
      RA = eI(6524),
      qA = eI(41746),
      tA = eI(7940);

    function gA(II) {
      let {
        pack: LI,
        gameSource: eI
      } = II;
      if (null !== eI && "" !== eI) return `game:${eI}`;
      if (null === LI) return "default";
      const {
        id: AI,
        version: XI
      } = LI.metaData;
      if (AI !== YA.n.CUSTOM) return `${AI}@${XI}`;
      const aI = [];
      for (const KI of [LI.textureOverrides, LI.modelOverrides, LI.animations])
        for (const [II, LI] of Object.entries(null !== KI && void 0 !== KI ? KI : {})) aI.push(`${II}:${LI.length}`);
      return `${AI}:${(0,rA.j)(aI.join())}`
    }
    var PA = eI(6770),
      bA = eI(6093),
      kA = eI(44127),
      oA = eI(1182),
      IX = eI(6100),
      LX = eI(121),
      eX = eI(5855),
      AX = eI(5798),
      XX = eI(5850),
      aX = eI(5809),
      KX = eI(42080),
      SX = eI(6809),
      fX = eI(44132);
    const GX = Object.values(XA.q).reduce(((II, LI) => II | LI), 0);

    function uX(II) {
      let {
        flagOn: LI,
        forced: eI,
        gpuOff: AI,
        mobile: XI,
        preset: aI,
        debug: KI = !1,
        tier: SI = null,
        armB: fI = !1
      } = II;
      if (!(null !== eI && void 0 !== eI ? eI : LI && !AI)) return 0;
      let GI;
      if (null === SI) {
        if (GI = function(II, LI) {
            return II || "low" === LI ? XA.r.Low : "high" === LI || "ultra" === LI ? XA.r.High : XA.r.Default
          }(XI, aI), GI === XA.r.Low && !KI) return 0
      } else GI = yX[SI];
      const uI = (KI ? XA.g : 0) | (fI ? XA.d : 0);
      return (GX | GI << XA.h | uI) >>> 0
    }
    const yX = {
      low: XA.r.Low,
      default: XA.r.Default,
      high: XA.r.High
    };
    var TX = eI(39122),
      HX = eI(6533),
      vX = eI(41802),
      cX = eI(41793),
      JX = eI(41810);
    const BX = aA.bb.ChunkRequested | aA.bb.ChunkStored | aA.bb.MeshLanded | aA.bb.PlayerChunk | aA.bb.WorldgenQueued | aA.bb.WorldgenGenerated;
    var hX = eI(6287),
      pX = eI(42695),
      zX = eI(4102),
      dX = eI(2089),
      CX = eI(2191),
      wX = eI(1800),
      mX = eI(5282),
      UX = eI(767),
      sX = eI(844);
    const WX = 5,
      FX = 1e4,
      lX = 150,
      nX = lX + 10;
    let DX, OX = [],
      MX = 0,
      NX = !1;

    function ZX(II, LI) {
      NX || (NX = !0, document.addEventListener("pointerlockchange", (() => {
        MX++
      })));
      const eI = MX,
        AI = performance.now();
      clearTimeout(DX), DX = setTimeout((() => {
        const XI = performance.now();
        XI - AI > 2 * lX || !II() || ! function(II) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && MX === II && !(0, TI.d)()
        }(eI) || (OX = OX.filter((II => XI - II < FX)), OX.length >= WX || (OX.push(XI), window.focus(), LI()))
      }), lX)
    }
    var jX = eI(2299);

    function QX(II) {
      const LI = II instanceof Element && II !== document.body && II !== document.documentElement && !(0, CX.n)(II) && !II.closest("#root");
      return {
        editable: (0, jX.i)(II),
        outsideView: LI
      }
    }
    var iX = eI(1200),
      VX = eI(4106),
      EX = eI(7688),
      xX = eI(6290);
    const YX = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((II => `[role='${II}']:not([aria-disabled='true'])`))].join(", ");
    class rX {
      constructor(II) {
        this.ask = II, this.askTimer = void 0, this.askFrame = 0, this.onPointer = II => {
          (0, ze.r)() && "mouse" === II.pointerType && ("pointercancel" === II.type ? this.end(!1) : "pointerup" !== II.type && 0 !== II.buttons || this.end(!0))
        }
      }
      press(II) {
        this.end(!1);
        const LI = function(II) {
          return II instanceof Element && (null !== II.closest(YX) || "pointer" === getComputedStyle(II).cursor)
        }(II);
        return LI && (0, ze.J)(!0), LI
      }
      end(II) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, ze.r)() && ((0, ze.J)(!1), II && ((0, xX.d)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var RX = eI(1615),
      qX = eI(44134),
      tX = eI(7008);
    const gX = 1e3 / 72;
    class PX {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(II, LI, eI) {
        if (null !== this.fell) return null;
        if (!eI) return this.leftPlay(), null;
        const AI = this.lastMs;
        if (this.lastMs = II, null === AI) return null;
        const XI = II - AI;
        if (!(XI > 0) || XI > 5e3) return this.leftPlay(), this.lastMs = II, null;
        this.started = !0, this.playMs += XI, this.sinceEnteredMs += XI, this.windowMs += XI, this.intervals.push(XI);
        const aI = XI > tX.d,
          KI = "drawn" !== LI;
        return this.late += aI ? 1 : 0, this.undrawn += KI ? 1 : 0, this.hitches += aI || KI ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const II = this.intervals.length,
          LI = bX(this.intervals),
          eI = this.late / II,
          AI = this.undrawn / II,
          XI = LI <= 20 && this.hitches / II >= .2,
          aI = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), aI ? (this.badInRow = XI ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: LI,
          lateShare: eI,
          undrawnShare: AI
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function bX(II) {
      var LI;
      const eI = [...II].sort(((II, LI) => II - LI));
      return null !== (LI = eI[eI.length >> 1]) && void 0 !== LI ? LI : Number.NaN
    }
    const kX = 1e3,
      oX = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Ia = null,
      La = !1;

    function ea(II, LI) {
      if (!La) return;
      null !== Ia && Ia[LI ? "lookStamps" : "pressStamps"]++;
      const eI = LI ? "look" : "press";
      II < oX[eI] && (oX[eI] = II)
    }

    function Aa(II, LI, eI, AI) {
      if ("mid_frames" !== LI) return II;
      const {
        parts: XI,
        overridden: aI
      } = (0, aX.j)();
      if (!XI.has("transfer")) return console.info(`[mid frames] parts ${[...XI].join(",")||"none"}: no transfer`), II;
      aI && console.info(`[mid frames] parts ${[...XI].join(",")}`);
      const KI = eI ? AI ? function() {
        var II;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const LI = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === LI || void 0 === LI || null === (II = LI.getExtension("WEBGL_lose_context")) || void 0 === II || II.loseContext(), null !== LI
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== KI ? (console.info(`[mid frames] none this session: ${KI}`), II) : II.transferControlToOffscreen()
    }
    class Xa {
      constructor() {
        this.element = null
      }
      set(II) {
        if (II === (null !== this.element)) return;
        var LI;
        if (!II) return null === (LI = this.element) || void 0 === LI || LI.remove(), void(this.element = null);
        const eI = document.createElement("div");
        eI.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(eI), eI.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = eI
      }
    }
    class aa {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = II, this.sumMs = 0, this.count = 0
      }
      add(II) {
        this.sumMs += II, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * II) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class Ka {
      constructor(II, LI, eI) {
        var AI, XI;
        this.arm = II, this.offscreen = LI, this.host = eI, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Xa, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, RX.q)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new aa(null === (AI = this.lagSamples) || void 0 === AI ? void 0 : AI.raf), this.lagMid = new aa(null === (XI = this.lagSamples) || void 0 === XI ? void 0 : XI.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new PX, this.drewMid = !1;
        const {
          parts: aI,
          overridden: KI
        } = (0, aX.j)();
        this.parts = aI, this.partsOverridden = KI, this.since = performance.now(), La = !0, oX.look = 1 / 0, oX.press = 1 / 0, null !== this.lagSamples && (Ia = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(II, LI, eI, AI) {
          window.__bloxdMidFrameLag = () => ({
            arm: II,
            offscreen: LI,
            raf: Sa(eI.raf),
            mid: Sa(eI.mid),
            counts: {
              ...AI
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Ia))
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
      holds(II, LI) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && II && !(0, qX.g)(kX, LI)
      }
      animationFrame(II) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(II - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = II
      }
      afterAnimationFrame(II, LI, eI) {
        const AI = performance.now();
        "drawn" === LI && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, AI, !0));
        const XI = this.host.inGame(),
          aI = this.fallBackWatch.frame(II, LI, XI && !document.hidden);
        if (null !== aI && this.fallBack(aI), this.hold.set(this.holds(XI, AI)), AI - this.since >= 6e4 && this.report(AI), !this.drawsMids) return;
        const KI = this.intervalMs(),
          SI = this.skipWhy(XI, KI, LI, AI - eI, AI);
        null === SI ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, II + KI / 2 - AI))) : this.skip(SI)
      }
      fallBack(II) {
        this.clearTimer(),
          function(II, LI, eI) {
            (0, hI.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(II.playMs / 1e3),
              median_ms: Math.round(10 * II.medianMs) / 10,
              late_pct: Math.round(100 * II.lateShare),
              undrawn_pct: Math.round(100 * II.undrawnShare)
            }, {
              ...eI,
              drew: LI ? "yes" : "no"
            }), (0, cI.H)({
              value: LI ? "midfb_drew" : "midfb_shadow",
              playMs: II.playMs
            })
          }(II, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), La = !1, this.report(performance.now())
      }
      skipWhy(II, LI, eI, AI, XI) {
        return II ? document.hidden ? "hidden" : (0, qX.g)(kX, XI) ? "projected" : LI >= gX && LI <= 20 ? "paced" === eI ? "gpu_paced" : Math.max(AI, this.midCostMs) > LI / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, qX.g)(kX, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const II = performance.now(),
          LI = this.host.runMid(II);
        switch (this.midCostMs = performance.now() - II, LI) {
          case XA.Ub.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case XA.Ub.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case XA.Ub.NotDrawn:
            this.skip("not_drawn");
            break;
          case XA.Ub.Refused:
            this.skip("refused"), this.countRefusal(II)
        }
      }
      intervalMs() {
        return bX(this.intervals)
      }
      skip(II) {
        var LI;
        this.skips.set(II, (null !== (LI = this.skips.get(II)) && void 0 !== LI ? LI : 0) + 1), null !== this.lagSamples && this.count(`skip_${II}`)
      }
      countRefusal(II) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const LI = this.host.midRefusal(II);
        0 === LI && this.count("refused_unexplained");
        for (let eI = 0; eI < 32; eI++) LI & 1 << eI && this.count(`refused_bit_${eI}`)
      }
      count(II) {
        var LI;
        null !== this.lagSamples && null !== Ia && (Ia[II] = (null !== (LI = Ia[II]) && void 0 !== LI ? LI : 0) + 1)
      }
      drew(II, LI, eI) {
        const AI = eI ? Math.min(oX.look, oX.press) : oX.look;
        AI !== 1 / 0 && II.add(LI - AI), oX.look = 1 / 0, eI && (oX.press = 1 / 0)
      }
      report(II) {
        var LI, eI;
        const AI = (II - this.since) / 1e3;
        if (0 === this.rafDrawn || AI <= 0) return void(this.since = II);
        const XI = this.intervalMs(),
          aI = {
            seconds: Math.round(AI),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / AI * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(XI) ? Math.round(10 * XI) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [KI, SI] of this.skips) aI[`skip_${KI}`] = SI;
        (0, hI.logClientMeasurement)("mid_frames", aI, this.tags), this.since = II, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new aa(null === (LI = this.lagSamples) || void 0 === LI ? void 0 : LI.raf), this.lagMid = new aa(null === (eI = this.lagSamples) || void 0 === eI ? void 0 : eI.mid)
      }
    }

    function Sa(II) {
      const LI = [...II].sort(((II, LI) => II - LI)),
        eI = II => {
          var eI;
          return 0 === LI.length ? null : null !== (eI = LI[Math.min(LI.length - 1, Math.ceil(II * LI.length) - 1)]) && void 0 !== eI ? eI : null
        };
      return {
        n: LI.length,
        p50: eI(.5),
        p90: eI(.9),
        p99: eI(.99)
      }
    }
    const fa = new Set([XA.Eb.KeyDown, XA.Eb.MouseMove, XA.Eb.MouseDown, XA.Eb.Wheel, XA.Eb.TouchStart, XA.Eb.TouchMove]);

    function Ga(II) {
      return (II.shiftKey ? XA.Xb.Shift : 0) | (II.ctrlKey ? XA.Xb.Ctrl : 0) | (II.altKey ? XA.Xb.Alt : 0) | (II.metaKey ? XA.Xb.Meta : 0) | ("repeat" in II && II.repeat ? XA.Xb.Repeat : 0) | (II.isTrusted ? 0 : XA.Xb.Untrusted | function(II) {
        try {
          const {
            editable: LI,
            outsideView: eI
          } = QX(II.target);
          return (LI ? XA.Xb.UntrustedEditable : 0) | (eI ? XA.Xb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(II))
    }

    function ua(II) {
      return "touchOnly" !== (0, UX.d)() && "function" === typeof II.requestPointerLock && !(0, wX.j)(navigator.userAgent)
    }

    function ya(II) {
      return 0 === II.button ? II.altKey ? EX.l["Alt+Left Click"] : EX.l.Mouse1 : 1 === II.button ? EX.l.Mouse2 : EX.l.Mouse3
    }

    function Ta(II) {
      return 1 === II ? 4 : 2 === II ? 2 : 1 << II
    }
    const Ha = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      va = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      ca = 32768,
      Ja = 1,
      Ba = 10;

    function ha(II) {
      return Math.min(Math.max(Math.round(II), 0), 65535)
    }

    function pa(II, LI, eI) {
      const AI = [],
        XI = (II, LI, eI, XI) => {
          const aI = II => {
            (0, CX.s)(II) || eI(II)
          };
          II.addEventListener(LI, aI, XI), AI.push((() => {
            II.removeEventListener(LI, aI, XI)
          }))
        },
        aI = (II, LI) => {
          AI.push((0, iX.e)(II, (II => {
            (0, CX.s)(II) || LI(II)
          })))
        },
        KI = {
          capture: !0,
          passive: !0
        },
        SI = (II, eI, AI, XI, aI) => (!(0, VX.e)() || !fa.has(II)) && (LI(II, eI, AI, XI, aI), !0),
        fI = () => document.pointerLockElement === II,
        GI = (0, sX.g)(),
        uI = II => {
          II.ctrlKey && eI.ctrlCombosAreGames() && !(0, OA.i)(II.target) && !(0, mX.e)(II) && II.preventDefault()
        },
        yI = (II, AI, XI) => {
          eI.inspect(II, AI, !1), LI(XA.Eb.KeyUp, AI, 0, 0, (0, zX.g)(XI, II.timeStamp)), eI.keyReleased(AI)
        },
        TI = new Map,
        HI = (II, LI, eI) => II[eI] || ("AltRight" === LI || "ControlLeft" === LI) && II.getModifierState("AltGraph"),
        vI = new Map,
        cI = () => {
          TI.clear(), vI.clear()
        },
        JI = II => {
          if (II.isTrusted && document.hasFocus())
            for (const [LI, eI] of vI) vI.delete(LI), HI(II, LI, eI) || (TI.delete(LI), yI(II, EX.l[LI], Ga(II)))
        };
      II.tabIndex = -1;
      let BI = 0,
        hI = 0;
      const pI = () => {
          const LI = II.getBoundingClientRect();
          BI = LI.left, hI = LI.top
        },
        zI = !eI.canLock(),
        dI = zI && (0, wX.j)(navigator.userAgent);
      let CI = "mouse";
      const wI = () => !fI() && ("mouse" === CI || !eI.touchUiShown()),
        mI = (II, LI, eI) => {
          const AI = (ha(II.clientX - BI) | ha(II.clientY - hI) << 16) >>> 0;
          SI(XA.Eb.MouseMove, XA.Zb.Point, LI, eI, AI)
        },
        UI = () => {
          eI.viewShown() && (0, ze.W)()
        };
      let sI = !1,
        WI = 0;
      const FI = () => {
        sI && (sI = !1, eI.viewShown() && (0, ze.T)())
      };
      AI.push((() => {
        clearTimeout(WI)
      })), XI(window, "keydown", (II => {
        "Escape" === II.key ? (0, ze.G)(!0) : II.repeat || (0, OA.i)(II.target) || (sI = !0, clearTimeout(WI), WI = window.setTimeout(FI, 0))
      }), KI), XI(window, "keydown", (II => {
        FI(), uI(II), JI(II);
        const LI = EX.l[II.code];
        if ("number" !== typeof LI || !eI.viewShown()) return;
        const AI = (0, OA.i)(II.target);
        AI || !eI.prevents(LI) && !Ha.has(II.code) || II.preventDefault(), II.repeat || eI.inspect(II, LI, !0), SI(XA.Eb.KeyDown, LI, 0, 0, (0, zX.g)(Ga(II), II.timeStamp)) && TI.set(II.code, LI), AI || eI.keyPressed(LI)
      }), {
        capture: !1,
        passive: !1
      }), XI(window, "keyup", (II => {
        "Escape" === II.key && (0, ze.G)(!1), uI(II), TI.delete(II.code), vI.delete(II.code), JI(II);
        const LI = EX.l[II.code];
        "number" === typeof LI && yI(II, LI, Ga(II))
      }), {
        capture: !0,
        passive: !1
      }), XI(document, "fullscreenchange", (() => {
        document.fullscreenElement || (0, ze.m)()
      }), {
        passive: !0
      });
      const lI = II => {
        "mouse" === CI && wI() ? mI(II, II.movementX, II.movementY) : fI() ? (ea(II.timeStamp, !0), SI(XA.Eb.MouseMove, XA.Zb.Stamped, II.movementX, II.movementY, (0, zX.g)(0, II.timeStamp))) : SI(XA.Eb.MouseMove, 0, II.movementX, II.movementY, 0)
      };
      let nI, DI = !1,
        OI = null,
        MI = 0,
        NI = null;
      const ZI = II => {
          const LI = NI;
          return !DI || !II.isTrusted || (null === LI || void 0 === LI ? void 0 : LI.type) !== II.type || ("mousemove" !== II.type && LI.button !== II.button || (NI = null, !1))
        },
        jI = II => {
          const LI = nI;
          return nI = II.buttons, LI
        },
        QI = (II, LI) => {
          NI = {
            type: II,
            button: LI.button
          }
        },
        iI = II => DI && II.isTrusted && "mouse" === II.pointerType;
      aI("mousemove", (II => {
        if (!ZI(II)) return;
        lI(II);
        const LI = OI;
        OI = null, null !== LI && II.isTrusted && (LI.plain && LI.x === II.movementX && LI.y === II.movementY ? LI.locked && fI() && (0 !== II.movementX || 0 !== II.movementY) && ++MI >= Ba && (DI = !0) : MI = 0)
      }));
      let VI = 0,
        EI = 0;
      const xI = [];
      let YI = 0,
        rI = !1;
      const RI = (II, AI) => {
          var XI;
          const aI = AI <= 2 ? null !== (XI = xI[AI]) && void 0 !== XI ? XI : ya(II) : void 0;
          void 0 !== aI && eI.inspect(II, aI, !1), LI(XA.Eb.MouseUp, AI, II.clientX, II.clientY, (0, zX.g)(Ga(II), II.timeStamp)), void 0 !== aI && eI.keyReleased(aI)
        },
        qI = (II, LI, eI) => {
          const AI = II.isTrusted && "number" === typeof II.buttons;
          if (eI && (YI = AI && 0 !== (II.buttons & Ta(LI)) ? YI | 1 << LI : YI & ~(1 << LI)), !AI) return; - 1 === LI && 0 !== II.buttons && (rI = !0);
          const XI = (EI | VI) & YI;
          if (0 !== XI && (-1 !== LI || rI))
            for (let aI = 0; XI >> aI !== 0; aI++) {
              const eI = 1 << aI;
              aI !== LI && 0 !== (XI & eI) && 0 === (II.buttons & Ta(aI)) && (YI &= ~eI, VI &= ~eI, 0 !== (EI & eI) && (EI &= ~eI, RI(II, aI)))
            }
        };
      let tI = !1,
        gI = !1;
      const PI = II => {
          if ((0, VX.e)()) return;
          JI(II), qI(II, II.button, !0);
          const AI = 1 << II.button;
          if (!fI() && (0, ze.P)() && (0, ze.d)() && (gI = !0, !tI)) return void(VI |= AI);
          VI &= ~AI;
          const XI = II.button <= 2 ? ya(II) : void 0;
          void 0 !== XI && (xI[II.button] = XI, eI.inspect(II, XI, !0)), wI() && mI(II, 0, 0), LI(XA.Eb.MouseDown, II.button, II.clientX, II.clientY, (0, zX.g)(Ga(II), II.timeStamp)), EI |= AI, void 0 !== XI && eI.keyPressed(XI)
        },
        bI = II => {
          JI(II), qI(II, II.button, !1);
          const LI = 1 << II.button,
            eI = 0 !== (VI & ~EI & LI);
          VI &= ~LI, EI &= ~LI, eI || RI(II, II.button)
        };
      XI(II, "mousedown", (II => {
        ZI(II) && PI(II)
      }), KI), XI(window, "mouseup", (II => {
        ZI(II) && bI(II)
      }), KI), XI(II, "contextmenu", (II => {
        II.preventDefault()
      }), {
        passive: !1
      });
      const kI = II => {
        (fI() || (0, ze.o)() && (0, lA.A)()) && (II.ctrlKey || GI && !document.fullscreenElement) && II.preventDefault()
      };
      XI(II, "wheel", (II => {
        kI(II), JI(II), qI(II, -1, !1), SI(XA.Eb.Wheel, II.deltaMode, II.deltaX, II.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const oI = {
          capture: !0,
          passive: !1
        },
        IL = II => {
          II ? window.addEventListener("wheel", kI, oI) : window.removeEventListener("wheel", kI, oI)
        };
      IL((0, ze.o)()), AI.push((0, ze.y)(IL)), AI.push((() => {
        IL(!1)
      }));
      const LL = new Map,
        eL = new Set,
        AL = II => {
          const LI = "stylus" === II.touchType;
          for (const eI of LL.values())
            if (!eI.touched && (LI || Math.abs(II.clientX - eI.x) <= Ja && Math.abs(II.clientY - eI.y) <= Ja)) return eI.touched = !0, !0;
          return !1
        },
        XL = II => 32767 & II,
        aL = new Set,
        KL = II => eI => {
          ea(eI.timeStamp, II === XA.Eb.TouchMove);
          const AI = (0, zX.g)(Ga(eI), eI.timeStamp);
          II !== XA.Eb.TouchStart && II !== XA.Eb.TouchMove || ((II, eI) => {
            const AI = II.touches;
            if (AI)
              for (const XI of aL) {
                let II = !1;
                for (let LI = 0; LI < AI.length && !II; LI++) II = XL(AI[LI].identifier) === XI;
                II || (aL.delete(XI), LI(XA.Eb.TouchCancel, XI, 0, 0, eI))
              }
          })(eI, AI);
          const XI = eI.changedTouches;
          for (let LI = 0; LI < XI.length; LI++) {
            const eI = XI[LI];
            if (II === XA.Eb.TouchStart && AL(eI) && eL.add(eI.identifier), eL.has(eI.identifier)) {
              II !== XA.Eb.TouchEnd && II !== XA.Eb.TouchCancel || eL.delete(eI.identifier);
              continue
            }
            const aI = XL(eI.identifier),
              KI = SI(II, aI, eI.clientX - BI, eI.clientY - hI, AI);
            II === XA.Eb.TouchStart ? KI && aL.add(aI) : II !== XA.Eb.TouchMove && aL.delete(aI)
          }
        },
        SL = KL(XA.Eb.TouchStart);
      XI(II, "touchstart", (II => {
        II.preventDefault(), (0, VX.e)() || (eI.touchStarting(), SL(II))
      }), {
        passive: !1
      }), XI(II, "touchmove", KL(XA.Eb.TouchMove), KI), XI(II, "touchend", KL(XA.Eb.TouchEnd), KI), XI(II, "touchcancel", KL(XA.Eb.TouchCancel), KI);
      const fL = II => ca | 32767 & II,
        GL = (II, LI) => {
          SI(II, fL(LI.pointerId), LI.clientX - BI, LI.clientY - hI, (0, zX.g)(Ga(LI), LI.timeStamp))
        },
        uL = new rX(UI);
      XI(window, "pointerdown", (LI => {
        LI.isTrusted && (NI = null), CI = LI.pointerType, "mouse" === LI.pointerType && (jI(LI), LI.target === II ? uL.end(!1) : uL.press(LI.target) || UI())
      }), KI), AI.push((() => {
        uL.end(!1)
      })), XI(II, "pointerdown", (II => {
        "pen" === II.pointerType && 0 === II.button && (0, ze.o)() && (0, lA.A)() ? (II.preventDefault(), (0, VX.e)() || (LL.set(II.pointerId, {
          x: II.clientX,
          y: II.clientY,
          touched: !1
        }), eI.touchStarting(), GL(XA.Eb.TouchStart, II))) : iI(II) && (QI("mousedown", II), PI(II))
      }), {
        passive: !1
      }), aI("pointermove", (LI => {
        if (LI.isTrusted && (NI = null), uL.onPointer(LI), CI = (II => dI && "touch" === II.pointerType && 0 === II.buttons)(LI) ? "mouse" : LI.pointerType, LL.has(LI.pointerId) && GL(XA.Eb.TouchMove, LI), "mouse" !== CI && wI() && mI(LI, 0, 0), "mouse" !== LI.pointerType) return;
        const eI = jI(LI);
        if (LI.button >= 0 && void 0 !== eI && eI !== LI.buttons) {
          if (!iI(LI)) return;
          0 === (LI.buttons & Ta(LI.button)) ? (QI("mouseup", LI), bI(LI)) : LI.target === II && (QI("mousedown", LI), PI(LI))
        } else(II => {
          II.isTrusted && (DI ? (QI("mousemove", II), lI(II)) : zI || (OI = {
            x: II.movementX,
            y: II.movementY,
            locked: fI(),
            plain: -1 === II.button
          }))
        })(LI)
      })), XI(window, "pointerup", (II => {
        II.isTrusted && (NI = null), uL.onPointer(II), "mouse" === II.pointerType && jI(II), LL.delete(II.pointerId) ? GL(XA.Eb.TouchEnd, II) : iI(II) && (QI("mouseup", II), bI(II))
      }), KI), XI(window, "pointercancel", (II => {
        uL.onPointer(II), LL.delete(II.pointerId) && GL(XA.Eb.TouchCancel, II)
      }), KI);
      let yL = 0,
        TL = !1;
      const HL = () => {
          yL = 0, TL && eI.coverHeld() || (pI(), eI.resized())
        },
        vL = () => {
          if (TL && eI.coverHeld()) return;
          const II = eI.sizeCanvas();
          null !== II && (TL = !0, LI(XA.Eb.Resize, 0, II.cssWidth, II.cssHeight, (0, zX.d)(II.renderScale))), pI(), eI.resized(), 0 === yL && (yL = requestAnimationFrame(HL))
        };
      XI(window, "resize", vL, KI), AI.push(eI.watchRenderScale(vL)), AI.push((() => {
        cancelAnimationFrame(yL)
      })), XI(window, "focus", (II => {
        II.isTrusted && (LI(XA.Eb.Focus, 0, 0, 0, 0), eI.viewShown() && (0, ze.W)())
      }), {
        passive: !0
      });
      const cL = () => {
          (0, ze.G)(!1), uL.end(!1), VI = 0
        },
        JL = () => {
          aL.clear(), LL.clear(), eL.clear()
        };
      let BL = 0,
        hL = 0;
      XI(window, "blur", (AI => {
        cL(), (0, ze.i)();
        for (const II of TI.keys()) {
          const LI = va.get(II);
          void 0 !== LI && vI.set(II, LI)
        }
        AI.isTrusted && ((II => {
          for (const [eI, AI] of LL) LI(XA.Eb.TouchCancel, fL(eI), AI.x, AI.y, (0, zX.g)(0, II));
          LL.clear()
        })(AI.timeStamp), LI(XA.Eb.Blur, XA.C.KeepTouches, 0, 0, 0)), GI && AI.isTrusted && (ZX((() => (0, lA.A)() && eI.viewShown()), (() => {
          II.focus({
            preventScroll: !0
          })
        })), clearTimeout(hL), hL = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const II of TI.values()) yI(AI, II, 0);
            cI()
          }
        }), nX)), clearTimeout(BL), BL = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, lA.A)() && eI.viewShown() && II.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), AI.push((() => {
        clearTimeout(BL), clearTimeout(hL), clearTimeout(DX)
      })), GI && XI(window, "mousedown", (LI => {
        LI.isTrusted && !document.hasFocus() && (0, lA.A)() && eI.viewShown() && (window.focus(), II.focus({
          preventScroll: !0
        }))
      }), KI), XI(document, "visibilitychange", (() => {
        document.hidden ? (LI(XA.Eb.Blur, 0, 0, 0, 0), JL()) : document.hasFocus() && LI(XA.Eb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), AI.push((0, VX.h)((() => {
        cL(), LI(XA.Eb.Blur, XA.C.Release, 0, 0, 0), eI.keysReleased(), cI(), EI = 0, JL(), LI(XA.Eb.Joystick, 0, 0, 0, 0), document.hasFocus() && LI(XA.Eb.Focus, 0, 0, 0, 0)
      })));
      const pL = () => zI && !(0, ze.o)() ? XA.pc.Lockless : XA.pc.Released,
        zL = II => {
          fI() && (tI = !1, gI = !1), LI(XA.Eb.PointerLock, fI() ? XA.pc.Locked : pL(), 0, 0, 0), (0, ze.N)(fI(), null === II || void 0 === II ? void 0 : II.timeStamp)
        };
      return XI(document, "pointerlockchange", zL, {
        passive: !0
      }), XI(document, "pointerlockerror", (() => {
        tI ||= gI, gI = !1, (0, ze.w)()
      }), {
        passive: !0
      }), zI && AI.push((0, ze.y)((() => {
        LI(XA.Eb.PointerLock, pL(), 0, 0, 0)
      }))), vL(), LI(document.hasFocus() ? XA.Eb.Focus : XA.Eb.Blur, 0, 0, 0, 0), zL(), () => {
        for (const II of AI.splice(0)) II()
      }
    }
    var za = eI(5934),
      da = eI(6751),
      Ca = eI(39097),
      wa = eI(61);
    const ma = new Map(EX.e.map(((II, LI) => [II, LI]))),
      Ua = ["jump", "primary-fire", "alt-fire"],
      sa = ["primary-fire", "alt-fire"];

    function Wa(II) {
      return `${wa.c}${II}`
    }
    const Fa = ["forward", "backward", "left", "right", "sprint", "jump"];

    function la(II) {
      const LI = [];
      for (const eI of II) {
        const II = "string" === typeof eI ? EX.l[eI] : void 0;
        "number" === typeof II && LI.push(II)
      }
      return LI
    }
    class na {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [II, LI] of Object.entries(EX.h)) this.keys.set(II, LI);
        this.updateKeySets()
      }
      prevents(II) {
        return this.preventKeys.has(II)
      }
      moves(II) {
        return this.movementKeys.has(II)
      }
      checks(II, LI) {
        return (LI ? this.checkedDown : this.checkedUp).has(II)
      }
      sync(II, LI) {
        for (const [eI, AI] of this.keys) {
          const XI = II(Wa(eI)),
            aI = Array.isArray(XI) ? la(XI) : EX.h[eI];
          (aI.length !== AI.length || aI.some(((II, LI) => II !== AI[LI]))) && this.bind(eI, aI, LI)
        }
      }
      bind(II, LI, eI) {
        const AI = ma.get(II);
        if (void 0 !== AI) {
          eI(XA.Eb.Binding, 0, 0, 0, AI | XA.B.Clear << 8);
          for (const aI of [...LI, ...null !== (XI = EX.k[II]) && void 0 !== XI ? XI : []]) {
            var XI;
            eI(XA.Eb.Binding, aI, 0, 0, AI | XA.B.Add << 8)
          }
          this.keys.set(II, LI), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const AI of EX.n)
          for (const LI of null !== (II = this.keys.get(EX.e[AI])) && void 0 !== II ? II : []) {
            var II;
            this.preventKeys.add(LI)
          }
        this.movementKeys.clear();
        for (const AI of Fa)
          for (const II of null !== (LI = this.keys.get(AI)) && void 0 !== LI ? LI : []) {
            var LI;
            this.movementKeys.add(II)
          }
        for (const [AI, XI] of [
            [this.checkedDown, Ua],
            [this.checkedUp, sa]
          ]) {
          AI.clear();
          for (const II of XI)
            for (const LI of null !== (eI = this.keys.get(II)) && void 0 !== eI ? eI : []) {
              var eI;
              AI.add(LI)
            }
        }
      }
    }
    var Da = eI(7681),
      Oa = eI(42359);
    const Ma = "[bloxd-wasm-client]";
    let Na = null;

    function Za(II, LI) {
      Na && LI.writePendingInput() && Na.push(function(II, LI) {
        let eI = "";
        for (const AI of LI) eI += AI.toString(16).padStart(2, "0");
        return eI ? `${II} ${eI}` : String(II)
      }(II, LI.rings.input.written()))
    }
    const ja = [];

    function Qa(II, LI, eI, AI) {
      II === XA.gb.InputAction && AI === XA.Ab && ja.push(LI.getUint32(eI, !0))
    }
    var ia = eI(44142),
      Va = eI(41731);
    const Ea = 6e4,
      xa = 3e5;
    var Ya = eI(6433);
    var ra = eI(41843),
      Ra = eI(44149),
      qa = eI(10);

    function ta(II, LI) {
      const eI = qa.gb.encode(LI);
      ! function(II, LI) {
        let eI = LI >= 0 ? 2 * LI : 2 * -LI - 1;
        for (; eI >= 128;) II.push(eI % 128 | 128), eI = Math.floor(eI / 128);
        II.push(eI)
      }(II, eI.length);
      for (const AI of eI) II.push(AI)
    }
    let ga, Pa, ba;
    (() => {
      const II = ["length", 1, 0, 239, 3, "d", 2, 207, "t", "b", "c", 6, "f", null, 215, 202, 10, "e", "resolv", "then", "postCo", "okies", void 0, 4, 209, "a", "Block ", "image "];

      function LI() {}
      "pdyj0Wl" in LI && function(...LI) {
        uI(LI[II[0]] = II[2], LI[-II[7]] = function(...LI) {
          for (uI(LI[II[0]] = II[1], LI[II[1]] = LI[II[2]].length, LI[II[6]] = [], LI[II[4]] = II[2], LI[II[5]] = II[2], LI[II[2]].sort(((II, LI) => II - LI))), LI[II[3]] = II[2]; LI[II[3]] < LI[II[1]]; LI[II[3]]++)
            if (!(LI[II[3]] > II[2] && LI[II[2]][LI[II[3]]] === LI[II[2]][LI[II[3]] - II[1]]))
              for (uI(LI[II[4]] = LI[II[3]] + II[1], LI[II[5]] = LI[II[1]] - II[1]); LI[II[4]] < LI[II[5]];)
                if (LI[II[2]][LI[II[3]]] + LI[II[2]][LI[II[4]]] + LI[II[2]][LI[II[5]]] < II[2]) LI[II[4]]++;
                else if (LI[II[2]][LI[II[3]]] + LI[II[2]][LI[II[4]]] + LI[II[2]][LI[II[5]]] > II[2]) LI[II[5]]--;
          else {
            for (LI[II[6]].push([LI[II[2]][LI[II[3]]], LI[II[2]][LI[II[4]]], LI[II[2]][LI[II[5]]]]); LI[II[4]] < LI[II[5]] && LI[II[2]][LI[II[4]]] === LI[II[2]][LI[II[4]] + II[1]];) LI[II[4]]++;
            for (; LI[II[4]] < LI[II[5]] && LI[II[2]][LI[II[5]]] === LI[II[2]][LI[II[5]] - II[1]];) LI[II[5]]--;
            uI(LI[II[4]]++, LI[II[5]]--)
          }
          return LI[II[6]]
        }, console.log(LI[-II[7]]))
      }();
      const AI = (II[2], qa[II[8]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        XI = (II[2], qa[II[8]])("QkFCWUxPTg=="),
        aI = (II[2], qa[II[8]])("QW5kZXNpdGU="),
        KI = (II[2], qa[II[8]])("U21vb3RoIEdyYW5pdGU="),
        SI = (II[2], qa[II[8]])("RGlvcml0ZQ=="),
        fI = async (AI, XI, aI, KI) => {
          "pDuhUe" in LI && function(...LI) {
            function eI() {}
            LI[II[0]] = II[2], uI(LI[II[9]] = function(...LI) {
              for (uI(LI[II[0]] = II[6], LI[II[14]] = II[2], LI[II[9]] = II[2], LI[II[10]] = new eI(II[2]), LI[-II[15]] = LI[II[10]], LI[II[11]] = LI[II[2]], LI[II[12]] = LI[II[1]]); LI[II[11]] !== II[13] || LI[II[12]] !== II[13];) uI(LI[II[9]] = (LI[II[11]] ? LI[II[11]].val : II[2]) + (LI[II[12]] ? LI[II[12]].val : II[2]) + LI[II[14]], LI[II[14]] = Math.floor(LI[II[9]] / II[16]), LI[-II[15]].next = new eI(LI[II[9]] % II[16]), LI[-II[15]] = LI[-II[15]].next, LI[II[11]] = LI[II[11]] ? LI[II[11]].next : II[13], LI[II[12]] = LI[II[12]] ? LI[II[12]].next : II[13]);
              return LI[II[14]] && (LI[-II[15]].next = new eI(LI[II[14]])), LI[II[10]].next
            }, console.log(LI[II[9]]))
          }();
          const [{
            clientSideServerUrls: SI
          }, {
            HttpPayloadType: fI,
            ["postJsonWithMetricsCookiesAndCustomRespons" + II[17]]: GI
          }] = await Promise.all([Promise[II[18] + II[17]]()[II[19]]((() => eI(1451))), Promise[II[18] + II[17]]()[II[19]]((() => eI(1374)))]), yI = SI.getHttpUrlFromWebSocketUrl(AI.endpoint), TI = AI[II[20] + II[21]] === II[13] ? II[22] : await AI[II[20] + II[21]]();
          await GI("" + yI + XI, aI, {
            retries: KI
          }, fI.blob, TI)
        };
      ga = async (eI, AI) => {
        "hS5eV8q" in LI && function(...LI) {
          LI[II[0]] = II[2]
        }();
        const XI = function(II, LI, eI, AI) {
          const XI = [];
          ta(XI, II), ta(XI, LI), ta(XI, eI);
          for (const aI of AI) XI.push(aI);
          return XI
        }(eI.game, eI.lobby, eI.sessionId, AI);
        try {
          await fI(eI, "/persisted/keep-alive", {
            type: "Cy",
            data: XI
          }, II[4])
        } catch (aI) {
          console.warn(aI)
        }
      };
      const GI = (...LI) => (LI[II[0]] = II[6], Object.getOwnPropertyDescriptor(LI[II[2]], LI[II[1]]));

      function uI() {
        uI = function() {}
      }
      Pa = () => ((II[2], qa.F)(), GI(navigator, AI) !== II[22] ? aI : GI(window, XI) === II[22] ? KI : SI), ba = async AI => {
        try {
          const XI = Pa(),
            {
              retryTransientHttpFailures: aI
            } = await Promise[II[18] + II[17]]()[II[19]]((() => eI(2331)));
          await aI(II[26] + II[27] + "post", ((...eI) => (eI[II[0]] = II[2], "ppQqdlz" in LI && function(...LI) {
            uI(LI[II[0]] = II[2], LI[II[25]] = function(...LI) {
              for (uI(LI[II[0]] = II[1], LI[II[1]] = LI[II[2]].length, LI[II[9]] = [], LI[II[4]] = II[2]), LI[II[23]] = II[2]; LI[II[23]] < LI[II[1]]; LI[II[23]]++) LI[II[9]].push(LI[II[23]] !== II[2] && LI[II[2]][LI[II[23]]] > LI[II[2]][LI[II[23]] - II[1]] ? LI[II[9]][LI[II[23]] - II[1]] + II[1] : II[1]);
              for (LI[II[24]] = LI[II[1]] - II[1]; LI[II[24]] >= II[2]; LI[II[24]]--) LI[II[24]] !== LI[II[1]] - II[1] && LI[II[2]][LI[II[24]]] > LI[II[2]][LI[II[24]] + II[1]] && (LI[II[9]][LI[II[24]]] = Math.max(LI[II[9]][LI[II[24]]], LI[II[9]][LI[II[24]] + II[1]] + II[1])), LI[II[4]] += LI[II[9]][LI[II[24]]];
              return LI[II[4]]
            }, console.log(LI[II[25]]))
          }(), fI(AI, "/images/" + XI + ".png", {
            block: XI
          }, II[2]))), 8e3)
        } catch (XI) {
          console.error(II[26] + II[27] + "post failed:", XI)
        }
      }
    })();
    var ka = eI(44069);
    const oa = 1e3 * ka.c.seatReservationSeconds - 3e3;
    class IK {
      constructor(II) {
        var LI, eI, AI, XI;
        let aI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (LI = aI.wallNow) && void 0 !== LI ? LI : Date.now, this.monoNow = null !== (eI = aI.monoNow) && void 0 !== eI ? eI : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (AI = aI.sleep) && void 0 !== AI ? AI : ue.e, this.follow = new Ge.d(aI.signal);
        const KI = null !== (XI = aI.fetch) && void 0 !== XI ? XI : fetch;
        this.seat = (0, VA.j)(II.endpoint, II.roomName, II.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (II, LI) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), KI(II, LI)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((II => {
          this.follow.unfollow(), this.request = "answered", this.answer = II, this.answeredAt = {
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
      async take(II) {
        if ("rematched" === this.use) return;
        (0, Ge.r)(II);
        const LI = "pending" !== this.request,
          eI = () => {
            this.abort((0, Ge.f)(II))
          };
        let AI;
        null === II || void 0 === II || II.addEventListener("abort", eI, {
          once: !0
        });
        try {
          AI = await this.seat
        } catch (XI) {
          if ((0, Ge.r)(II), !LI) throw XI;
          return void(this.use = "lost")
        } finally {
          null === II || void 0 === II || II.removeEventListener("abort", eI)
        }
        if ((0, Ge.r)(II), !(this.ageMs() > oa)) return this.use = "taken", AI;
        this.use = "renewed"
      }
      async reserveInstead(II, LI) {
        try {
          return await II()
        } catch (eI) {
          const XI = this.holdLeftMs();
          if (!(eI instanceof yL.n) || eI.code !== AI.e.duplicateLobbyNameError.code || 0 === XI) throw eI;
          return await this.sleep(XI + 500, LI), II()
        }
      }
      release() {
        const {
          request: II,
          use: LI
        } = this, eI = this.holdsNoSeat();
        return this.abort(), "taken" === LI || eI ? null : {
          unused: "unused" === LI ? "abandoned" : LI,
          answered: "answered" === II,
          hN: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var II;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const LI = null !== (II = this.answeredAt) && void 0 !== II ? II : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          eI = Math.max(this.wallNow() - LI.wall, this.monoNow() - LI.mono);
        return Math.max(0, 1e3 * ka.c.seatReservationSeconds - eI)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(II) {
        (0, Ge.l)(this.follow.controller, II)
      }
    }
    var LK = eI(41447),
      eK = eI(44153);
    const AK = [0, 1e3, 4e3],
      XK = AK.length,
      aK = new Uint8Array(0);
    class KK {
      constructor(II) {
        if (this.options = II, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === II.module) return this.stopped = !0, void II.fail("no wasm module for the meshing workers");
        II.loadWorkers().then((II => {
          if (this.stopped) return;
          const {
            count: LI
          } = II;
          this.workers = II;
          for (let eI = 0; eI < LI; eI++) this.slots.push({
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
          for (let eI = 0; eI < LI; eI++) this.start(eI)
        }), (II => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", II))
        }))
      }
      take(II, LI, eI) {
        const AI = this.slots[LI];
        if (II === XA.Vd.Retire) return void(AI && !AI.gone && (this.endWorker(LI), AI.started = !1, this.giveUp(LI, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const XI = null === AI || void 0 === AI ? void 0 : AI.worker;
        if (!XI || !AI.started) return;
        const aI = eI.byteLength;
        let KI = null;
        II === XA.Vd.Mesh && AI.heapRetries > 0 && (AI.heapRetries--, KI = this.pooled(aI, !0)), KI ??= this.buffer(aI), new Uint8Array(KI, 0, aI).set(eI), XI.postMessage({
          type: "job",
          kind: II,
          bytes: KI,
          len: aI
        }, [KI])
      }
      takeFailedMeshJobs() {
        const II = this.failedJobs;
        return this.failedJobs = 0, II
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let II = 0; II < this.slots.length; II++) {
          const LI = this.slots[II];
          fK(LI), LI.startsWithoutResult = 0, LI.trapsWithoutResult = 0, null !== LI.worker && (this.endWorker(II), this.tellLost(II))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let II = 0; II < this.slots.length; II++) this.start(II)
        }
      }
      stop() {
        this.stopped = !0;
        for (const LI of this.slots) {
          var II;
          SK(LI), fK(LI), null === (II = LI.worker) || void 0 === II || II.terminate(), LI.worker = null, LI.started = !1
        }
      }
      start(II) {
        const LI = this.slots[II];
        fK(LI);
        const {
          module: eI
        } = this.options, {
          workers: AI
        } = this;
        if (this.stopped || this.resting || LI.gone || null === eI || null === AI) return;
        if (LI.startsWithoutResult >= XK) return void this.giveUp(II, `failed to start ${XK} times in a row`, "no meshing worker would start");
        let XI;
        LI.startsWithoutResult++;
        try {
          XI = AI.create()
        } catch (aI) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${II} did not start`, aI), void this.failStart(II, `it did not start: ${(0,LK.f)(aI)}`)
        }
        LI.worker = XI, XI.onmessage = eI => {
          let {
            data: AI
          } = eI;
          LI.worker === XI && this.onReply(II, AI)
        }, XI.onmessageerror = () => {
          LI.worker === XI && this.lose(II, "a reply could not be read")
        }, XI.onerror = eI => {
          eI.preventDefault(), LI.worker === XI && this.lose(II, eI.message || "its script failed")
        };
        try {
          XI.postMessage({
            type: "start",
            module: eI,
            maxKeptLightStates: AI.maxKeptLightStates
          })
        } catch (aI) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${II} could not be sent the module`, aI), XI.terminate(), LI.worker = null, void this.failStart(II, `it could not be sent the module: ${(0,LK.f)(aI)}`)
        }
        LI.watch = new eK.m(eK.e, (LI => {
          this.lose(II, (0, eK.q)(LI), (() => {
            this.options.onStartTimeout(LI)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(II, LI) {
        const eI = this.slots[II];
        switch (LI.type) {
          case "started":
            SK(eI), eI.started = !0, this.options.write(0, XA.Sd.WorkerStarted, 0, II, 0, aK);
            break;
          case "lost":
            this.lose(II, LI.reason);
            break;
          case "memory":
            var AI, XI;
            null === (AI = (XI = this.options).onMemoryStats) || void 0 === AI || AI.call(XI, II, LI.stats);
            break;
          case "result": {
            const AI = LI.status === XA.Hb.Trapped;
            if (0 !== LI.jobId) {
              if (AI) this.countFailedJob(LI.outOfMemory, "light_trap", LI.trap);
              else if (eI.startsWithoutResult = 0, eI.trapsWithoutResult = 0, LI.status === XA.Hb.Refused) {
                const eI = function(II) {
                  if (II.byteLength < 32) return "(no reason)";
                  const LI = new DataView(II.buffer, II.byteOffset, II.byteLength),
                    eI = Math.min(LI.getUint32(28, !0), II.byteLength - 28 - 4);
                  return (new TextDecoder).decode(II.subarray(32, 32 + eI)).slice(0, 200)
                }(new Uint8Array(LI.bytes, 0, LI.len));
                this.countFailedJob(fA.e.test(eI), "light_refused_input", eI), this.logRefusal(II, eI)
              }
              LI.status === XA.Hb.HeapRefused && (eI.heapRetries = Math.min(eI.heapRetries + 1, 4), this.logHeapRefusal(II))
            }
            if (this.options.write(LI.jobId, XA.Sd.JobResult, LI.status, II, LI.workerUs, new Uint8Array(LI.bytes, 0, LI.len)), this.recycle(LI.bytes), LI.spare && this.recycle(LI.spare), !AI) break;
            if (eI.startsWithoutResult = 0, 0 === LI.jobId) {
              this.lose(II, `the tables trapped its wasm: ${LI.trap}`);
              break
            }
            eI.trapsWithoutResult++;
            const XI = eI.trapsWithoutResult > 6;
            eI.gone ||= XI, this.lose(II, `a job trapped its wasm: ${LI.trap}`), XI && this.giveUp(II, `trapped ${eI.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(II, LI, eI) {
        if (II) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(LI) || (this.faultsReported.add(LI), this.options.onLightFault(LI, eI));
        this.failedJobs++
      }
      logRefusal(II, LI) {
        var eI;
        !this.refusals.has(LI) && this.refusals.size >= 16 && (LI = "(other reasons)");
        const AI = (null !== (eI = this.refusals.get(LI)) && void 0 !== eI ? eI : 0) + 1;
        this.refusals.set(LI, AI), (0, rA.l)(AI) && console.warn(`[bloxd-wasm-client] meshing worker ${II} refused a chunk (${AI} so far for this reason): ${LI}`)
      }
      logHeapRefusal(II) {
        this.heapRefusals++, (0, rA.l)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${II} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(II, LI, eI) {
        const AI = this.slots[II];
        if (fK(AI), AI.gone = !0, AI.goneFor = {
            why: LI,
            failure: eI
          }, console.warn(`[bloxd-wasm-client] meshing worker ${II} ${LI}: giving up on it`), this.slots.every((II => II.gone))) {
          this.stop();
          const II = new Set(this.slots.map((II => {
              var LI;
              return null === (LI = II.goneFor) || void 0 === LI ? void 0 : LI.failure
            }))),
            LI = this.slots.map(((II, LI) => {
              var eI, AI;
              return `worker ${LI} ${null!==(eI=null===(AI=II.goneFor)||void 0===AI?void 0:AI.why)&&void 0!==eI?eI:"went"}`
            })),
            XI = 1 === II.size ? eI : `no meshing worker is left (${LI.join(", ")})`;
          this.options.fail(null === AI.lastLoss ? XI : `${XI} (last loss: ${AI.lastLoss})`)
        }
      }
      lose(II, LI, eI) {
        console.warn(`[bloxd-wasm-client] meshing worker ${II} was lost: ${LI}`), this.endWorker(II), this.slots[II].lastLoss = LI, this.stopped || (eI ? eI() : this.options.onWorkerLost(LI), this.tellLost(II), this.restart(II))
      }
      failStart(II, LI) {
        this.slots[II].lastLoss = LI, this.options.onWorkerLost(LI), this.restart(II)
      }
      restart(II) {
        const LI = this.slots[II],
          eI = LI.startsWithoutResult,
          AI = eI < AK.length ? AK[eI] : 0;
        0 !== AI ? LI.restartTimer = setTimeout((() => {
          LI.restartTimer = null, this.start(II)
        }), AI) : this.start(II)
      }
      endWorker(II) {
        var LI, eI, AI;
        const XI = this.slots[II];
        SK(XI), null === (LI = XI.worker) || void 0 === LI || LI.terminate(), XI.worker = null, XI.heapRetries = 0, null === (eI = (AI = this.options).onMemoryGone) || void 0 === eI || eI.call(AI, II)
      }
      tellLost(II) {
        const LI = this.slots[II];
        LI.started && (LI.started = !1, this.options.write(0, XA.Sd.WorkerLost, 0, II, 0, aK))
      }
      buffer(II) {
        var LI;
        return null !== (LI = this.pooled(II)) && void 0 !== LI ? LI : new ArrayBuffer(Math.max(16384, II))
      }
      pooled(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eI = -1;
        for (let XI = 0; XI < this.pool.length; XI++) {
          const AI = this.pool[XI].byteLength;
          AI >= II && (eI < 0 || (LI ? AI > this.pool[eI].byteLength : AI < this.pool[eI].byteLength)) && (eI = XI)
        }
        if (eI < 0) return null;
        const AI = this.pool[eI];
        return this.pool[eI] = this.pool[this.pool.length - 1], this.pool.pop(), AI
      }
      recycle(II) {
        this.pool.length < 4 * this.slots.length && II.byteLength > 0 && II.byteLength <= 1048576 && this.pool.push(II)
      }
    }

    function SK(II) {
      var LI;
      null === (LI = II.watch) || void 0 === LI || LI.cancel(), II.watch = null
    }

    function fK(II) {
      null !== II.restartTimer && (clearTimeout(II.restartTimer), II.restartTimer = null)
    }
    var GK = eI(41729),
      uK = eI(41754),
      yK = eI(44160),
      TK = eI(44165),
      HK = (eI(41779), eI(41471)),
      vK = eI(44169),
      cK = eI(41881);

    function JK(II) {
      const LI = new Uint8Array(II.length >> 2);
      for (let eI = 0; eI < LI.length; eI++) LI[eI] = II[4 * eI + 3];
      return LI
    }
    async function BK(II) {
      const LI = await (0, vK.h)(II);
      try {
        const {
          width: II,
          height: eI,
          pixels: AI
        } = (0, cK.q)(LI);
        return {
          width: II,
          height: eI,
          alpha: JK(AI)
        }
      } finally {
        LI.close()
      }
    }
    class hK {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : BK;
        this.session = II, this.sources = LI, this.warn = eI, this.load = AI, this.nextPoll = 0, this.Av = !1, this.warned = new Set
      }
      drain(II) {
        if (II < this.nextPoll) return;
        this.nextPoll = II + 250;
        const LI = this.session.sunShadowWantedTextures();
        if (LI)
          for (let eI = 0; eI + 1 < LI.length; eI += 2) this.hand(LI[eI], LI[eI + 1]);
        for (const eI of this.session.takeSunShadowWarnings()) this.warn(eI)
      }
      dispose() {
        this.Av = !0
      }
      async hand(II, LI) {
        var eI, AI, XI, aI, KI;
        let SI, fI = null;
        try {
          if (fI = await this.sources.blockImageUrl(II), null === fI) throw new Error(`block image ${II} has no URL`);
          SI = await this.load(fI)
        } catch (uI) {
          var GI;
          const LI = null !== (GI = fI) && void 0 !== GI ? GI : `block image ${II}`;
          this.warned.has(LI) || (this.warned.add(LI), this.warn(`sun shadow plane texture ${LI} didn't load: its blocks cast no shadow`, uI))
        }
        this.Av || this.session.setSunShadowTexture(II, LI, null !== (eI = null === (AI = SI) || void 0 === AI ? void 0 : AI.width) && void 0 !== eI ? eI : 0, null !== (XI = null === (aI = SI) || void 0 === aI ? void 0 : aI.height) && void 0 !== XI ? XI : 0, null === (KI = SI) || void 0 === KI ? void 0 : KI.alpha)
      }
    }
    var pK = eI(41602),
      zK = eI(41857),
      dK = eI(44214),
      CK = eI(44219),
      wK = eI(41865),
      mK = eI(41863),
      UK = eI(44231),
      sK = eI(41873),
      WK = eI(39276),
      FK = eI(39034),
      lK = eI(2303);
    const nK = 33177600,
      DK = 3e4;
    let OK = !1;

    function MK(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: XI = 1,
        type: aI = "image/png",
        quality: KI
      } = AI;
      return II.Ey() ? OK ? Promise.reject(new Error("A screenshot is already being taken")) : (OK = !0, new Promise(((AI, SI) => {
        let fI, GI = 2,
          uI = null;
        const yI = () => {
          var LI;
          OK = !1, null === (LI = uI) || void 0 === LI || LI(), clearTimeout(fI);
          try {
            II.restoreSize()
          } catch (eI) {
            console.error("A screenshot couldn't size the canvas back", eI)
          }
        };
        fI = setTimeout((() => {
          yI(), SI(new Error("No frame was drawn to capture"))
        }), DK);
        try {
          const AI = function(II, LI, eI) {
            const AI = Math.max(1, II),
              XI = Math.max(1, LI),
              aI = Math.min(1, eI / Math.max(AI, XI), Math.sqrt(nK / (AI * XI)));
            return {
              width: Math.max(1, Math.floor(AI * aI)),
              height: Math.max(1, Math.floor(XI * aI))
            }
          }(LI, eI, II.maxTextureSize);
          II.resize(AI.width, AI.height, XI * AI.width / Math.max(1, LI))
        } catch (TI) {
          return yI(), void SI(TI)
        }
        uI = II.onFrameDrawn((() => {
          if (GI--, GI > 0) return;
          const {
            canvas: LI
          } = II, eI = {
            width: LI.width,
            height: LI.height
          };
          try {
            "toBlob" in LI ? LI.toBlob((II => {
              II ? AI({
                blob: II,
                ...eI
              }) : SI(new Error("The canvas gave no image"))
            }), aI, KI) : LI.convertToBlob({
              type: aI,
              quality: KI
            }).then((II => {
              AI({
                blob: II,
                ...eI
              })
            }), SI)
          } catch (TI) {
            SI(TI)
          } finally {
            yI()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const NK = 8192,
      ZK = new Set;
    const jK = new Set([...FK.d, "sceneDownload"]);

    function QK(II) {
      return {
        tools: jK,
        async downloadScene(LI, eI) {
          let {
            width: AI,
            height: XI,
            colouring: aI
          } = eI;
          "screenshot" === LI && null === aI ? await async function(II, LI, eI) {
            try {
              const AI = await MK(II, LI, eI);
              (0, lK.e)(AI.blob, `bloxd-screenshot-${AI.width}x${AI.height}-${Date.now()}.png`)
            } catch (AI) {
              console.error("Error taking screenshot:", AI)
            }
          }(II, AI, XI): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (LI, eI, AI) => MK(II, LI, eI, AI),
        snapshotNextFrame: () => function(II) {
          return II.Ey() ? new Promise(((LI, eI) => {
            let AI;
            const XI = II.onFrameDrawn((() => {
              XI(), clearTimeout(AI), createImageBitmap(II.canvas).then(LI, eI)
            }));
            AI = setTimeout((() => {
              XI(), eI(new Error("No frame was drawn to take"))
            }), DK)
          })) : Promise.reject(new Error("No game is drawing"))
        }(II)
      }
    }
    var iK = eI(41643),
      VK = eI(44033);
    const EK = [1e3, 4e3],
      xK = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function YK(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xK,
        eI = 0,
        AI = !1,
        XI = null,
        aI = () => {};
      const KI = () => {
        const LI = new AbortController;
        XI = LI, II.showScreen(LI.signal).then((II => {
          LI.signal.aborted || (XI === LI && (XI = null), AI ||= !II, aI())
        }))
      };
      let SI = 0;
      try {
        for (; SI < LI.length;) {
          null === XI && KI();
          const fI = new AbortController;
          if (aI = () => {
              fI.abort()
            }, await II.sleep(LI[SI], fI.signal), AI) return {
            picked: null,
            tries: eI,
            gaveUp: !1
          };
          fI.signal.aborted || SI++, eI++;
          const GI = await II.repick();
          if (AI) return {
            picked: null,
            tries: eI,
            gaveUp: !1
          };
          if (null !== GI) return {
            picked: GI,
            tries: eI,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: eI,
          gaveUp: !0
        }
      } finally {
        (() => {
          var II;
          null === (II = XI) || void 0 === II || II.abort(), XI = null
        })()
      }
    }
    var rK = eI(44238);
    const RK = new Uint8Array(0);
    let qK = null;

    function tK(II) {
      return {
        aux: XA.gc.AdStart | (II ? XA.gc.PreventMovement : 0),
        payload: RK
      }
    }
    var gK = eI(44247),
      PK = eI(5873),
      bK = eI(954),
      kK = eI(5861);
    class oK {
      constructor(II) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / II
      }
      skips(II, LI) {
        const eI = II - this.lastSeenMs;
        if (this.lastSeenMs = II, !LI) return this.dueMs = -1 / 0, !1;
        const AI = eI > 0 && eI <= 50 ? eI / 2 : 0;
        return II < this.dueMs - AI || (this.dueMs = II - this.dueMs > this.intervalMs ? II + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const IS = "__bloxdSceneCapture";
    var LS = eI(44174),
      eS = eI(5700),
      AS = eI(5717),
      XS = eI(41703),
      aS = eI(5666);
    const KS = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      SS = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var fS = eI(44256);
    class GS {
      constructor(II) {
        var LI, eI;
        this.host = II, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((II => {
          this.landRequest = II
        })), this.follow = II => {
          let LI = II;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const II = null === this.requested && null !== LI;
            var eI;
            II && (null === (eI = LI) || void 0 === eI || eI(null));
            const AI = await this.landing;
            var XI;
            null === AI && II || (null === (XI = LI) || void 0 === XI || XI(AI))
          })), () => {
            LI = null
          }
        }, this.startRead = (eI = II.store, eI.keys().then((II => ({
          own: II.includes(bA.b),
          oneShot: II.includes(bA.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((II => {
          let {
            own: LI,
            oneShot: eI
          } = II;
          this.oneShotStored = eI, (LI || eI) && this.request()
        })), this.channel = (null !== (LI = II.openChannel) && void 0 !== LI ? LI : bA.u)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var II;
        if (null !== this.requested) return this.requested;
        null === (II = this.channel) || void 0 === II || II.close(), this.channel = null;
        const LI = this.oneShotStored;
        return this.requested = function(II, LI, eI) {
          return new Promise((LI => {
            LI(II())
          })).catch((II => (null !== LI && (0, bA.o)(LI), eI(II), null)))
        }((() => this.host.load(LI).then((II => (II.setGamePackConfirm(this.confirm), this.landed = II, II)))), LI ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var II;
          return null !== (II = this.requested) && void 0 !== II ? II : null
        }))
      }
      setGamePackConfirm(II) {
        var LI;
        this.confirm = II, null === (LI = this.landed) || void 0 === LI || LI.setGamePackConfirm(II)
      }
    }
    var uS = eI(41503),
      yS = eI(41723),
      TS = eI(1029),
      HS = eI(5822),
      vS = eI(41442);
    const cS = 6e4;
    let JS = !1,
      BS = null,
      hS = null,
      pS = {};

    function zS(II) {
      JS ? null === II && null !== hS && (pS = dS(hS), hS = null) : BS = II
    }

    function dS(II) {
      const LI = II.peakBytes();
      return {
        ...null !== LI && {
          footprintPeakMiB: Number((0, vS.i)(LI))
        },
        footprintBudgetMiB: II.snapshot().footprintBudgetMiB
      }
    }

    function CS(II, LI, eI) {
      const {
        stats: AI
      } = II;
      return {
        slot: II.slot,
        workers: LI,
        live: II.live ? 1 : 0,
        launches: II.launches,
        builds: II.builds,
        buildMs: Math.round(II.buildMs),
        wasmMemoriesBefore: II.wasmMemoriesBefore,
        memoryMiB: Number((0, vS.i)(AI.memoryBytes)),
        initialMiB: Number((0, vS.i)(AI.initialBytes)),
        upFrontMiB: Number((0, vS.i)(AI.grownBytes.upFront)),
        onDemandGrows: AI.grows.onDemand + AI.grows.onDemandInFrame,
        onDemandMiB: Number((0, vS.i)(AI.grownBytes.onDemand + AI.grownBytes.onDemandInFrame)),
        reservesRefused: AI.reservesRefused,
        allocationsRefused: AI.allocationsRefused,
        ...eI
      }
    }

    function wS(II) {
      const LI = (0, HS.e)();
      if (JS || null === LI) return;
      JS = !0, hS = BS, BS = null;
      const eI = II();
      setTimeout((() => {
        const AI = null !== hS ? dS(hS) : pS;
        hS = null;
        const XI = null !== eI && void 0 !== eI ? eI : II();
        if (null === XI) return;
        const aI = function(II) {
          var LI, eI, AI, XI;
          const aI = (0, TS.g)(II);
          if (null !== aI) return String(parseInt(aI, 10));
          const KI = Math.max(parseInt(null !== (LI = null === (eI = /\bVersion\/(\d+)/.exec(II)) || void 0 === eI ? void 0 : eI[1]) && void 0 !== LI ? LI : "0", 10), parseInt(null !== (AI = null === (XI = /\bOS (\d+)_/.exec(II)) || void 0 === XI ? void 0 : XI[1]) && void 0 !== AI ? AI : "0", 10));
          return KI > 0 ? String(KI) : "unknown"
        }(navigator.userAgent);
        for (const II of XI.memoryReport()) {
          const eI = CS(II, XI.size, AI);
          console.info(`[bloxd-wasm-client] model worker memory (${LI}) ${JSON.stringify(eI)}`), (0, hI.logClientMeasurement)("model_worker_memory", eI, {
            client: "wasm",
            arm: LI,
            iosVersion: aI
          })
        }
      }), cS)
    }
    var mS = eI(6799),
      US = eI(41985),
      sS = eI(7462),
      WS = eI(12742);
    const FS = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function lS(II) {
      return Math.round(II / 100) / 10
    }

    function nS(II) {
      return II === aA.Tb.Waiting ? 3e4 : 5e3
    }
    class DS {
      constructor(II, LI) {
        this.line = II, this.maxLines = LI, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(II) {
        this.lines < this.maxLines && (this.lines++, this.line(II))
      }
      jobSent(II, LI, eI) {
        if (this.lastJobs.delete(II), this.lastJobs.set(II, {
            jobId: LI,
            sentAt: eI,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const AI of this.lastJobs.keys())
            if (!this.staleChunks.has(AI)) {
              this.lastJobs.delete(AI);
              break
            }
      }
      emptied(II, LI) {
        const eI = this.staleChunks.get(II);
        void 0 !== eI && (eI.emptiedAt = LI)
      }
      jobBack(II, LI, eI) {
        const AI = this.lastJobs.get(II);
        (null === AI || void 0 === AI ? void 0 : AI.jobId) === LI && (AI.receivedAt = eI)
      }
      jobEnded(II, LI, eI, AI) {
        const XI = this.lastJobs.get(II);
        (null === XI || void 0 === XI ? void 0 : XI.jobId) === LI && (XI.end = eI, XI.endedAt = AI)
      }
      stale(II, LI, eI, AI, XI) {
        this.staleSeen++;
        const aI = this.staleChunks.get(II);
        if (void 0 !== aI && aI.version === LI) return aI.shown = eI, aI.flags = AI, aI.audit = this.audits, void(aI.leftAt = 0);
        void 0 === aI && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(II, {
          version: LI,
          shown: eI,
          flags: AI,
          since: XI,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(II, LI, eI, AI) {
        this.lastAudit = {
          checked: II,
          stale: LI,
          due: eI
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const XI = this.staleSeen === LI && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let aI = 0;
        for (const [KI, SI] of this.staleChunks) SI.audit === this.audits ? SI.reported || AI - SI.since < nS(SI.flags) || aI >= 5 || (aI++, SI.reported = !0, this.staleLine(this.foundLine(KI, SI, AI))) : XI && this.left(KI, SI, AI);
        this.audits++
      }
      left(II, LI, eI) {
        if (!LI.reported) return void this.staleChunks.delete(II);
        const AI = this.lastJobs.get(II);
        return "shown" === (null === AI || void 0 === AI ? void 0 : AI.end) && AI.endedAt >= LI.since ? (this.staleChunks.delete(II), void this.staleLine(`stale mesh (${II}) fixed after ${lS(eI-LI.since)} s: job ${AI.jobId} shown`)) : LI.emptiedAt > 0 ? (this.staleChunks.delete(II), void this.staleLine(`stale mesh (${II}) fixed after ${lS(eI-LI.since)} s: its old mesh went (all air)`)) : (0 === LI.leftAt && (LI.leftAt = eI), void(eI - LI.leftAt >= 1e4 && (this.staleChunks.delete(II), this.staleLine(`stale mesh (${II}) no longer audited for ${lS(eI-LI.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${lS(eI-LI.since)} s ago`))))
      }
      makeRoom() {
        let II = null,
          LI = 1 / 0;
        for (const [eI, AI] of this.staleChunks) {
          if (AI.audit === this.audits) continue;
          const XI = AI.audit + (AI.reported ? 30 : 0);
          XI < LI && (II = eI, LI = XI)
        }
        return null !== II && (this.staleChunks.delete(II), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(II) {
        const LI = this.lastAudit;
        if (null === LI) return "";
        let eI = 0;
        for (const XI of this.staleChunks.values()) !XI.reported && II - XI.since >= nS(XI.flags) && eI++;
        const AI = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${LI.stale} stale, ${LI.due} due of ${LI.checked} chunks${eI>0?`, ${eI} stale unlisted`:""}${AI}`
      }
      foundLine(II, LI, eI) {
        const AI = Object.keys(FS).filter((II => 0 !== (LI.flags & aA.Tb[II]))).map((II => `, ${FS[II]}`)),
          XI = LI.shown < 0 ? "no mesh on screen" : `mesh on screen v${LI.shown}`,
          aI = this.lastJobs.get(II),
          KI = II => `${lS(eI-II)} s ago`,
          SI = void 0 === aI ? "no job seen" : `last job ${aI.jobId} sent ${KI(aI.sentAt)}` + (aI.receivedAt > 0 ? `, back ${KI(aI.receivedAt)}` : ", not back") + (null !== aI.end ? `, ${aI.end} ${KI(aI.endedAt)}` : "");
        return `stale mesh (${II}) for ${lS(eI-LI.since)} s: voxels v${LI.version}, ${XI}${AI.join("")} | ${SI}`
      }
    }
    const OS = 20,
      MS = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let NS = 0;

    function ZS(II) {
      return [...II].sort(((II, LI) => II - LI))
    }
    const jS = [];
    class QS {
      constructor() {
        this.remote = (0, RX.u)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new DS((II => {
          this.line(II)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(II, LI) {
        var eI;
        const AI = null !== (eI = this.pending.get(II)) && void 0 !== eI ? eI : [];
        AI.push({
          editAt: LI,
          meshJobId: 0
        }), this.pending.set(II, AI)
      }
      frame(II) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, II - this.lastFrameAt)), this.lastFrameAt = II, this.frames++, II - this.windowStart >= this.summaryMs && this.summarise(II)
      }
      sent(II, LI, eI, AI, XI, aI, KI) {
        this.jobs.set(LI, {
          key: II,
          sentAt: KI,
          receivedAt: 0,
          ahead: eI,
          inFlight: AI,
          capacity: XI,
          jobMs: 0
        }), this.staleMeshes.jobSent(II, LI, KI), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, eI), this.maxCapacity = Math.max(this.maxCapacity, XI);
        for (const fI of null !== (SI = this.pending.get(II)) && void 0 !== SI ? SI : []) {
          var SI;
          aI.includes(fI.meshJobId) || (fI.meshJobId = LI)
        }
      }
      received(II, LI, eI) {
        const AI = this.jobs.get(II);
        void 0 !== AI && (this.roundTrips.push(eI - AI.sentAt), AI.receivedAt = eI, AI.jobMs = LI, this.staleMeshes.jobBack(AI.key, II, eI))
      }
      failed(II, LI) {
        const eI = this.jobs.get(II);
        void 0 !== eI && this.staleMeshes.jobEnded(eI.key, II, "failed", LI), this.jobs.delete(II)
      }
      reassign(II, LI, eI, AI) {
        this.staleMeshes.jobEnded(II, LI, "replaced", AI), this.jobs.delete(LI);
        for (const aI of null !== (XI = this.pending.get(II)) && void 0 !== XI ? XI : []) {
          var XI;
          aI.meshJobId === LI && (aI.meshJobId = eI)
        }
      }
      applied(II, LI, eI) {
        this.staleMeshes.jobEnded(II, LI, "shown", eI);
        const AI = this.jobs.get(LI);
        this.jobs.delete(LI), void 0 !== AI && this.show(II, AI, eI, (II => II.meshJobId === LI))
      }
      emptied(II, LI, eI) {
        if (this.staleMeshes.emptied(II, eI), !LI) return;
        const AI = {
          key: II,
          sentAt: eI,
          receivedAt: eI,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(II, AI, eI, (() => !0))
      }
      stale(II, LI, eI, AI, XI) {
        this.staleMeshes.stale(II, LI, eI, AI, XI)
      }
      audited(II, LI, eI, AI) {
        this.staleMeshes.audited(II, LI, eI, AI)
      }
      recordsLost(II) {
        this.staleMeshes.recordsLost(), this.line(`${II} core records lost to a full log`)
      }
      line(II) {
        if (this.remote) {
          if (200 === NS && (NS++, (0, RX.l)("remesh", "line cap (200) reached: no more remesh lines this page")), NS > 200) return;
          NS++
        }(0, RX.l)("remesh", II)
      }
      show(II, LI, eI, AI) {
        const XI = this.pending.get(II);
        if (!XI) return;
        const aI = XI.filter((XI => !AI(XI) || (this.record(II, XI.editAt, LI, eI), !1)));
        aI.length > 0 ? this.pending.set(II, aI) : this.pending.delete(II)
      }
      report(II) {
        this.reported += II, this === iS && this.reported >= OS && null !== VS && (VS(), VS = null)
      }
      record(II, LI, eI, AI) {
        const XI = {
          totalMs: AI - LI,
          slotMs: eI.sentAt - LI,
          workerMs: eI.receivedAt - eI.sentAt,
          applyMs: AI - eI.receivedAt,
          ahead: eI.ahead,
          inFlight: eI.inFlight,
          capacity: eI.capacity,
          jobMs: eI.jobMs
        };
        if (this.edits[this.nextEdit] = XI, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(XI.totalMs), this.report(1), XI.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const aI = II => Math.round(II);
        this.line(`slow edit (${II}) shown in ${aI(XI.totalMs)} ms: slot ${aI(XI.slotMs)}, worker ${aI(XI.workerMs)} (${XI.ahead} ahead, ${XI.inFlight}/${XI.capacity} in flight; job ${aI(XI.jobMs)}), apply ${aI(XI.applyMs)}`)
      }
      summarise(II) {
        const LI = (II - this.windowStart) / 1e3;
        for (const [eI, AI] of this.pending) {
          const LI = AI.filter((LI => II - LI.editAt <= 1e4));
          this.gaveUp += AI.length - LI.length, this.report(AI.length - LI.length), LI.length > 0 ? this.pending.set(eI, LI) : this.pending.delete(eI)
        }
        for (const [eI, AI] of this.jobs) II - AI.sentAt > (AI.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(eI);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const eI = ZS(this.roundTrips),
            AI = ZS(this.windowEdits),
            XI = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/LI)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,WS.d)(eI,.5))} max ${Math.round((0,WS.d)(eI,1))} ms | ${AI.length} edits shown, p50 ${Math.round((0,WS.d)(AI,.5))} max ${Math.round((0,WS.d)(AI,1))} ms${XI>0?`, ${XI} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(II)}`)
        }
        this.windowStart = II, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const II = MS.map((II => {
          const LI = ZS(this.edits.map((LI => LI[II])));
          return `${II}: p50 ${Math.round((0,WS.d)(LI,.5))} p90 ${Math.round((0,WS.d)(LI,.9))} max ${Math.round((0,WS.d)(LI,1))}`
        }));
        return [`${this.edits.length} edits`, ...II].join("\n")
      }
      dump() {
        const II = this.edits.map((II => MS.map((LI => Math.round(10 * II[LI]) / 10)).join(",")));
        return [this.stats(), MS.join(","), ...II].join("\n")
      }
    }
    let iS = null,
      VS = null,
      ES = !1;

    function xS() {
      return new Promise((II => {
        null !== iS && iS.reported >= OS ? II() : VS = II
      }))
    }
    const YS = aA.ob + 1,
      rS = 4096 * YS;
    class RS {
      constructor(II, LI) {
        this.log = II, this.take = LI, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(II, LI) {
        const eI = this.take();
        for (let XI = aA.mb; XI + aA.ob <= eI.length; XI += aA.ob) this.hold(eI, XI, II);
        if (eI.length >= aA.mb && eI[0] > 0) {
          const LI = new Array(aA.ob).fill(0);
          LI[0] = -1, LI[4] = eI[0], this.hold(LI, 0, II)
        }
        const AI = this.held;
        if (LI || !(AI.length < rS)) {
          for (let LI = 0; LI < AI.length; LI += YS) this.feed(LI, II);
          AI.length = 0, LI && this.log.frame(II)
        }
      }
      hold(II, LI, eI) {
        for (let AI = LI; AI < LI + aA.ob; AI++) this.held.push(II[AI]);
        this.held.push(eI)
      }
      feed(II, LI) {
        var eI;
        const AI = this.held,
          XI = (aI = AI[II + 1], KI = AI[II + 2], SI = AI[II + 3], `${aI},${KI},${SI}`);
        var aI, KI, SI;
        const fI = AI[II + 4],
          GI = AI[II + aA.ob],
          [uI, yI, TI] = [AI[II + 5], AI[II + 5 + 1], AI[II + 5 + 2]];
        switch (AI[II]) {
          case aA.Sb.Edit:
            this.log.edit(XI, GI);
            break;
          case aA.Sb.Sent:
            this.latest.set(XI, fI), this.log.sent(XI, fI, uI, yI, TI, null !== (eI = this.unshown.get(XI)) && void 0 !== eI ? eI : jS, GI);
            break;
          case aA.Sb.Done: {
            this.log.received(fI, uI / 1e3, GI);
            const II = this.unshown.get(XI);
            void 0 === II ? this.unshown.set(XI, [fI]) : II.push(fI);
            break
          }
          case aA.Sb.Failed: {
            const II = this.latest.get(XI);
            void 0 !== II && II !== fI ? this.log.reassign(XI, fI, II, GI) : this.log.failed(fI, GI), this.ended(XI, fI);
            break
          }
          case aA.Sb.Shown:
            this.log.applied(XI, fI, LI), this.ended(XI, fI);
            break;
          case aA.Sb.Replaced:
            this.log.reassign(XI, fI, uI, GI), this.ended(XI, fI);
            break;
          case aA.Sb.Emptied: {
            const II = 1 === uI;
            this.log.emptied(XI, II, LI);
            break
          }
          case -1:
            this.log.recordsLost(fI);
            break;
          case aA.Sb.Stale:
            this.log.stale(XI, uI, yI, TI, GI);
            break;
          case aA.Sb.Audit:
            this.log.audited(uI, yI, TI, GI);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${AI[II]}`)
        }
      }
      ended(II, LI) {
        this.latest.get(II) === LI && this.latest.delete(II);
        const eI = this.unshown.get(II);
        if (void 0 === eI) return;
        const AI = eI.indexOf(LI);
        AI >= 0 && eI.splice(AI, 1), 0 === eI.length && this.unshown.delete(II)
      }
    }
    let qS = null;

    function tS(II) {
      qS = new RS(function() {
        const II = new QS;
        return iS = II, (0, RX.u)() || ((0, RX.j)("remesh", (() => II.dump())), (0, RX.e)("remeshStats", (() => {
          console.log(II.stats())
        })), ES || (ES = !0, (0, sS.c)((LI => {
          II.line(LI)
        }), xS))), II
      }(), II)
    }
    var gS = eI(6072);
    const PS = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      bS = new Set(["creativeFlat", "skyGrid"]);
    var kS = eI(5750);
    const oS = "its script failed",
      If = "the block and item tables did not load",
      Lf = new Uint8Array(0);
    class ef {
      constructor(II) {
        this.options = II, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== II.module ? II.write(0, XA.Sd.WorldgenStarted, 0, 0, Lf) : this.giveUp()
      }
      take(II, LI) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (II === XA.Vd.WorldgenSeed) {
            const II = 0 === LI.byteLength ? null : this.options.decodeSettings(LI);
            null === II ? this.release() : function(II, LI) {
              if ((null === II || void 0 === II ? void 0 : II.byteLength) !== LI.byteLength) return !1;
              for (let eI = 0; eI < II.byteLength; eI++)
                if (II[eI] !== LI[eI]) return !1;
              return !0
            }(this.seed, LI) || (this.seed = LI.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: II
            }, []), null !== II ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (II === XA.Vd.Generate) {
          var eI;
          const II = new DataView(LI.buffer, LI.byteOffset, XA.Ld),
            AI = null !== (eI = this.pool.pop()) && void 0 !== eI ? eI : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: II.getUint32(0, !0),
            x: II.getInt32(4, !0),
            y: II.getInt32(8, !0),
            z: II.getInt32(12, !0),
            bytes: AI
          }, [AI])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, XA.Sd.WorldgenStarted, 0, 0, Lf)))
      }
      stop() {
        var II;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (II = this.worker) || void 0 === II || II.terminate(), this.worker = null
      }
      post(II, LI) {
        var eI;
        null !== this.held ? this.held.push({
          message: II,
          transfer: LI
        }) : null === (eI = this.worker) || void 0 === eI || eI.postMessage(II, LI)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var II, LI, eI;
        this.endWatch(), null === (II = this.worker) || void 0 === II || II.terminate(), this.worker = null, null === (LI = (eI = this.options).onMemoryGone) || void 0 === LI || LI.call(eI)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((II => {
          this.createWorker = II, this.wanted && this.start()
        }), (II => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(II))
        })))
      }
      start() {
        const {
          module: II
        } = this.options, LI = this.createWorker;
        if (this.gone || null === II || null === LI) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let eI;
        this.startsWithoutResult++;
        try {
          eI = LI()
        } catch (XI) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", XI), this.lastLoss = `it did not start (${String(XI)})`, void this.start()
        }
        this.worker = eI, eI.onmessage = II => {
          let {
            data: LI
          } = II;
          this.worker === eI && this.onReply(eI, LI)
        }, eI.onerror = II => {
          II.preventDefault(), this.worker === eI && this.lose(II.message || oS)
        };
        try {
          eI.postMessage({
            type: "start",
            module: II,
            jy: AI.i.jy
          })
        } catch (XI) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", XI), this.lastLoss = `it could not be sent the module (${String(XI)})`, eI.terminate(), this.worker = null, void this.start()
        }
        this.watch = new eK.m(eK.i, (II => {
          this.lose((0, eK.q)(II), (() => {
            this.options.onStartTimeout(II)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(II, LI) {
        switch (LI.type) {
          case "started": {
            this.endWatch();
            const LI = this.held;
            if (null === LI) {
              this.coreWaits = !1, this.options.write(0, XA.Sd.WorldgenStarted, 0, 0, Lf);
              break
            }
            this.held = null;
            for (const {
                message: eI,
                transfer: AI
              }
              of LI) II.postMessage(eI, AI);
            break
          }
          case "lost":
            this.lose(LI.reason);
            break;
          case "memory":
            var eI, AI;
            null === (eI = (AI = this.options).onMemoryStats) || void 0 === eI || eI.call(AI, LI.stats);
            break;
          case "result":
            this.generated = !0, LI.status !== XA.Hb.Trapped && (this.startsWithoutResult = 0), this.options.write(LI.ticket, XA.Sd.WorldgenResult, LI.status, LI.workerUs, new Uint8Array(LI.bytes, 0, LI.len)), this.recycle(LI.bytes), LI.spare && this.recycle(LI.spare)
        }
      }
      lose(II, LI) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${II}`), this.lastLoss = II, this.endWorker(), this.gone || (LI ? LI() : this.options.onWorkerLost(II, this.generated), this.dropHeld(), this.held = null, this.options.write(0, XA.Sd.WorldgenLost, XA.Wd.Lost, 0, Lf), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, XA.Sd.WorldgenLost, XA.Wd.Gone, 0, Lf)
      }
      endWatch() {
        var II;
        null === (II = this.watch) || void 0 === II || II.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: II
            }
            of this.held) "generate" === II.type && this.recycle(II.bytes);
          this.held.length = 0
        }
      }
      recycle(II) {
        this.pool.length < 16 && II.byteLength > 0 && II.byteLength <= 16384 && this.pool.push(II)
      }
    }

    function Af(II) {
      return "string" !== typeof II || 2 !== II.length && ":" !== II[2] ? null : II[0] + II[1]
    }
    const Xf = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function af(II) {
      if (function(II) {
          for (let LI = 0; LI < Xf.length; LI++)
            if (II === Xf[LI]) return !0;
          return !1
        }(II)) return !1;
      const LI = Af(II);
      return "op" === LI || "ep" === LI || "wi" === LI || "pp" === LI || "fp:call" === II || "fp:t" === II
    }

    function Kf(II) {
      if ("string" !== typeof II) return !1;
      return "o" === II[0] && "p" === II[1] && (2 === II.length || ":" === II[2]) || "fp:call" === II || "2" === II || "t" === II || "a" === II
    }

    function Sf(II) {
      let LI = II.length - 1;
      for (let eI = 0; eI < 2; eI++) {
        const eI = LI;
        for (; LI >= 0 && II[LI] >= "0" && II[LI] <= "9";) LI--;
        if (LI < 0 || LI === eI || ":" !== II[LI]) return -1;
        LI--
      }
      return LI + 1
    }

    function ff(II) {
      return "unknown" === II || Sf(II) >= 0
    }

    function Gf(II, LI) {
      return II[LI] >= "\ud800" && II[LI] <= "\udbff" && LI + 1 < II.length && II[LI + 1] >= "\udc00" && II[LI + 1] <= "\udfff" ? 2 : 1
    }

    function uf(II, LI, eI) {
      return 2 === eI ? 4 : II[LI] <= "\x7f" ? 1 : II[LI] <= "\u07ff" ? 2 : 3
    }

    function yf(II, LI, eI) {
      let AI = 0;
      for (; AI < LI;) {
        const LI = Gf(II, AI),
          XI = uf(II, AI, LI);
        if (XI > eI) break;
        eI -= XI, AI += LI
      }
      return AI
    }

    function Tf(II, LI) {
      let eI = LI + 8;
      if (LI < II.length && "-" === II[LI]) eI = LI + 1;
      else
        for (let AI = LI; AI < eI; AI++)
          if (AI >= II.length || !(II[AI] >= "0" && II[AI] <= "9" || II[AI] >= "a" && II[AI] <= "f")) return -1;
      return eI < II.length && " " === II[eI] ? eI + 1 : -1
    }

    function Hf(II, LI) {
      const eI = Tf(II, LI),
        AI = eI < 0 ? -1 : Tf(II, eI);
      return AI < 0 ? null : {
        script: eI,
        where: AI
      }
    }

    function vf(II) {
      let LI = "so:";
      const eI = yf(II, II.length, 62 - LI.length);
      for (let AI = 0; AI < eI; AI++) LI += II[AI];
      return LI
    }
    const Jf = "BABYLON ",
      Bf = "DECODE ",
      hf = "BABYLON@ ",
      pf = "BABYLON~ ",
      zf = "BABYLON~@ ",
      df = "BABYLON+ ";
    const Cf = ["1", "2+", "10+", "100+", "1000+"];

    function wf(II, LI) {
      return vf(df + II + " " + function(II) {
        return Cf[II >= 1e3 ? 4 : II >= 100 ? 3 : II >= 10 ? 2 : II >= 2 ? 1 : 0]
      }(LI))
    }
    var mf = eI(58),
      Uf = eI(3287),
      sf = eI(43984),
      Wf = eI(44260),
      Ff = eI(41789);

    function lf(II, LI) {
      for (let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; eI + LI.length <= II.length; eI++) {
        let AI = 0;
        for (; AI < LI.length && II[eI + AI] === LI[AI];) AI++;
        if (AI === LI.length) return eI
      }
      return -1
    }
    const nf = ["chrome-extension", "extension"],
      Df = ["http", "https", "ws", "wss", "ftp"],
      Of = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Mf = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function Nf(II) {
      const LI = lf("ABCDEFGHIJKLMNOPQRSTUVWXYZ", II);
      return -1 === LI ? II : "abcdefghijklmnopqrstuvwxyz" [LI]
    }

    function Zf(II, LI, eI, AI) {
      for (let XI = 0; XI < AI.length; XI++)
        if (eI - LI === AI[XI].length && lf(II, AI[XI], LI) === LI) return !0;
      return !1
    }

    function jf(II, LI) {
      const eI = lf(II, "://");
      if (-1 === eI) return II;
      let AI = "";
      for (let fI = 0; fI < eI; fI++) AI += Nf(II[fI]);
      const XI = AI + "://";
      let aI = "";
      for (let fI = eI + 3; fI < II.length && (":" !== II[fI] || "[" === aI[0]); fI++) aI += Nf(II[fI]);
      if ("" === aI) return XI;
      if (function(II, LI) {
          for (let eI = lf(II, LI); - 1 !== eI; eI = lf(II, LI, eI + 1))
            for (let AI = eI + LI.length; AI < II.length; AI++) {
              const LI = II[AI];
              if ("@" === LI) return !0;
              if ("/" === LI || "\n" === LI || " " === LI || "?" === LI || "#" === LI) break
            }
          return !1
        }(LI, II)) return XI + "-";
      const KI = Zf(AI, 0, AI.length, Df);
      if (KI && "[" === aI[0]) return XI + "ip";
      for (let fI = 0; fI < aI.length; fI++)
        if (!((SI = aI[fI]) >= "a" && SI <= "z" || SI >= "0" && SI <= "9" || "." === SI || "-" === SI || "_" === SI)) return XI + "-";
      var SI;
      return Zf(AI, 0, AI.length, nf) ? XI + aI : XI + (KI ? function(II) {
        let LI = II.length;
        LI > 0 && "." === II[LI - 1] && LI--;
        let eI = 0,
          AI = -1,
          XI = -1;
        for (let SI = 0; SI < LI; SI++) "." === II[SI] && (XI = AI, AI = eI, eI = SI + 1);
        let aI = eI < LI;
        for (let SI = eI; SI < LI; SI++) aI = aI && II[SI] >= "0" && II[SI] <= "9";
        if (aI || LI - eI > 2 && "0" === II[eI] && "x" === II[eI + 1]) return "ip";
        if (-1 === AI || Zf(II, eI, LI, Of)) return "local";
        let KI = "";
        for (let SI = LI - eI === 2 && Zf(II, AI, eI - 1, Mf) && -1 !== XI ? XI : AI; SI < LI; SI++) KI += II[SI];
        return KI
      }(aI) : "-")
    }
    const Qf = /[(@\s]([^\s(@]+)$/,
      Vf = /:\d/;

    function Ef(II) {
      return "(" === II || ")" === II || "@" === II || "," === II || " " === II || "\t" === II
    }

    function xf(II, LI) {
      let eI = LI;
      for (; eI > 0 && !Ef(II[eI - 1]);) eI--;
      let AI = LI;
      for (; AI < II.length && !Ef(II[AI]);) AI++;
      let XI = "";
      for (let aI = eI; aI < AI; aI++) XI += II[aI];
      return XI
    }
    const Yf = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      rf = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      Rf = ".user.js";
    const qf = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function tf(II, LI) {
      let eI = "";
      for (let AI = LI.index + LI[0].length; AI < II.length; AI++) eI += II[AI];
      return eI
    }

    function gf(II, LI) {
      return 0 === lf(LI[0], mf.d) ? function(II, LI) {
        if (function(II, LI) {
            const eI = "blob:",
              AI = LI.index - 5;
            let XI = 0;
            for (; AI >= 0 && XI < 5 && II[AI + XI] === eI[XI];) XI++;
            return 5 === XI
          }(II, LI)) return "blob:" + mf.d;
        const eI = (0, qa.o)(qa.S, qf, [tf(II, LI)]);
        return mf.d + (null === eI ? "" : eI[1])
      }(II, LI) : jf(LI[0], II)
    }

    function Pf(II, LI) {
      let eI = 0;
      for (; eI < Yf.length && Yf[eI].origin !== LI[0];) eI++;
      if (eI === Yf.length) return gf(II, LI);
      const AI = (0, qa.o)(qa.S, rf, [tf(II, LI)]),
        XI = null === AI ? "" : function(II) {
          let LI = II.length,
            eI = 0;
          for (; eI < 8 && LI > 8 && II[LI - 8 + eI] === Rf[eI];) eI++;
          8 === eI && (LI -= 8);
          let AI = "",
            XI = !1;
          for (let aI = 0; aI < LI; aI++) {
            let LI = II[aI];
            "+" === LI ? LI = " " : "%" === LI && (LI = "2" === II[aI + 1] && "0" === II[aI + 2] ? " " : "_", aI += 2), -1 !== lf("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", LI) ? (AI += LI, XI = !1) : XI || (AI += "_", XI = !0)
          }
          return AI
        }(AI[1]);
      return "" === XI ? LI[0] : Yf[eI].tag + " " + XI
    }

    function bf(II, LI, eI) {
      const AI = (0, mf.f)(II);
      let XI = 0;
      for (; XI < eI && -1 === lf(AI, LI[XI]);) XI++;
      return aI = kf(AI, XI < eI ? LI[XI] : null), vf(Bf + aI);
      var aI
    }

    function kf(II, LI) {
      var eI;
      const AI = /[^\n]+/g,
        XI = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        aI = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let KI = null,
        SI = null,
        fI = (0, qa.o)(qa.S, AI, [II]);
      for (; null !== fI;) {
        const eI = (0, qa.o)(qa.S, XI, [fI[0]]),
          GI = null === LI ? -1 : lf(fI[0], LI);
        if (-1 !== GI) {
          if (null !== eI) return Pf(fI[0], eI);
          const II = xf(fI[0], GI),
            LI = (0, qa.o)(qa.S, Qf, [fI[0]]),
            AI = null !== (0, qa.o)(qa.S, Vf, [II]) ? II : null === LI ? null : LI[1],
            XI = null === AI ? null : (0, qa.o)(qa.S, aI, [AI]);
          if (null !== XI && "" !== XI[1]) return XI[1]
        }
        null !== eI && (null === KI ? KI = eI[0] : null === SI && eI[0] !== KI && (SI = gf(fI[0], eI))), fI = (0, qa.o)(qa.S, AI, [II])
      }
      return null !== (eI = SI) && void 0 !== eI ? eI : null === KI ? "none" : "own"
    }
    const of = /:(\d+):(\d+)\)?$/;

    function IG(II, LI) {
      const eI = (0, qa.o)(qa.S, of, [LI]);
      return null === eI ? II : II + ":" + eI[1] + ":" + eI[2]
    }

    function LG(II) {
      const LI = /[^\n]+/g,
        eI = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let AI = null,
        XI = "",
        aI = !1,
        KI = (0, qa.o)(qa.S, LI, [II]);
      for (; null !== KI;) {
        const SI = (0, qa.o)(qa.S, eI, [KI[0]]),
          fI = null === SI ? (0, qa.o)(qa.S, Qf, [KI[0]]) : null,
          GI = null !== fI && null !== (0, qa.o)(qa.S, Vf, [fI[1]]) && 0 !== lf(fI[1], "wasm:") ? fI[1] : null;
        if (null === AI) null !== SI ? (AI = SI[2], XI = SI[4]) : null !== GI && (AI = "");
        else if (null !== SI) {
          if (aI = !0, "" !== SI[1]) return {
            reader: "inline",
            frame: IG("blob", KI[0])
          };
          if (SI[2] !== AI) {
            const II = "moz-extension" === SI[3] || "safari-web-extension" === SI[3];
            let LI = "";
            for (let eI = 0; eI < SI[5].length && eI < 20; eI++) LI += SI[5][eI];
            return {
              reader: II ? SI[3] : SI[2],
              frame: IG("" === LI ? "-" : LI, KI[0])
            }
          }
          if (SI[4] !== XI) return {
            reader: "inline",
            frame: IG("inline", KI[0])
          }
        } else if (null !== GI) {
          const II = -1 !== lf(KI[0], "userscript") || -1 !== lf(KI[0], ".user.js");
          return {
            reader: II ? "userscript" : "inline",
            frame: IG(II ? "userscript" : "eval", KI[0])
          }
        }
        KI = (0, qa.o)(qa.S, LI, [II])
      }
      const SI = aI ? "own" : "unknown";
      return {
        reader: SI,
        frame: SI
      }
    }

    function eG(II) {
      return LI = jf(LG(II).reader, II), vf(Jf + LI);
      var LI
    }

    function AG(II, LI) {
      return eI = fG(LI), AI = LG(II).frame, vf(hf + eI + " " + AI);
      var eI, AI
    }
    const XG = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function aG(II) {
      let LI = "",
        eI = 0,
        AI = 0;
      for (let XI = 0; XI <= II.length; XI++)
        if (XI === II.length || "\n" === II[XI]) {
          let aI = "";
          for (let LI = AI; LI < XI; LI++) aI += II[LI];
          if (1 === eI && null !== (0, qa.o)(qa.S, XG, [aI])) {
            AI = XI + 1;
            continue
          }
          1 === eI ? eI = 2 : 0 === eI && -1 !== lf(aI, "://") && (eI = 1), LI += aI + "\n", AI = XI + 1
        } return LI
    }

    function KG(II) {
      const LI = aG(II);
      return eI = jf(LG(LI).reader, LI), vf(pf + eI);
      var eI
    }

    function SG(II, LI) {
      return eI = fG(LI), AI = LG(aG(II)).frame, vf(zf + eI + " " + AI);
      var eI, AI
    }

    function fG(II) {
      if ("string" !== typeof II || 0 === II.length) return "-";
      let LI = 2166136261;
      const eI = II.length < 4096 ? II.length : 4096;
      for (let XI = 0; XI <= eI; XI++) LI ^= XI === eI ? II.length : (0, qa.o)(qa.bb, II, [XI]), LI = LI + (LI << 1) + (LI << 4) + (LI << 7) + (LI << 8) + (LI << 24) >>> 0;
      let AI = "";
      for (let XI = 28; XI >= 0; XI -= 4) AI += "0123456789abcdef" [LI >>> XI & 15];
      return AI
    }
    const GG = (II, LI) => II.includes(LI),
      uG = II => {
        try {
          return II()
        } catch {
          return !1
        }
      },
      yG = -1,
      TG = II => {
        try {
          return II()
        } catch {
          return yG
        }
      };

    function HG(II, LI) {
      return {
        probe: (eI, AI, XI) => {
          try {
            return ((eI, AI, XI) => {
              switch (eI) {
                case XA.tc.StackCheck:
                  return LI.stackCheck() ? 1 : 0;
                case XA.tc.ConfirmMesh:
                  return LI.confirmMesh();
                case XA.tc.IndexPassReplaced:
                  return LI.indexPassReplaced() ? 1 : 0;
                case XA.tc.ProductSubChanged:
                  return LI.productSubChanged() ? 1 : 0;
                case XA.tc.RenderStatus:
                  return LI.eS();
                case XA.tc.Held:
                  return LI.held();
                case XA.tc.PlayerKilledSubs:
                  return LI.playerKilledSubs();
                case XA.ob: {
                  const eI = LI.getComplete();
                  return null === eI ? 0 : (0, qa.o)(qa.w, qa.gb, [eI, new qa.d((0, qa.D)(II()), AI, XI)]).written
                }
                default:
                  return 0
              }
            })(eI, AI, XI)
          } catch {
            return XA.lc
          }
        }
      }
    }
    class vG {
      constructor(II) {
        this.write = II, this.flagsWritten = 0, this.written = (0, qa.q)(null)
      }
      gy(II) {
        let {
          flags: LI,
          values: eI
        } = II;
        for (let AI = 0; AI < eI.length; AI++) this.value(eI[AI][0], eI[AI][1]);
        this.setFlags(LI | XA.n.Ready)
      }
      value(II, LI) {
        this.written[II] !== LI && this.write(II, LI, 0) && (this.written[II] = LI)
      }
      setFlags(II) {
        const LI = II & ~this.flagsWritten;
        0 !== LI && this.write(XA.u.Flags, LI, LI) && (this.flagsWritten |= LI)
      }
      originStackHit() {
        return this.write(XA.u.Flags, XA.n.OriginStackHit, XA.n.OriginStackHit)
      }
    }
    const cG = {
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
      JG = 1e3;
    let BG;
    const hG = ["length", 1, 2, void 0, null, 3, 0, "t", "cw==", 1e5, !1, "f", "string", "stack", "name", "a", 50, 88, 7, 125, 5, "k", "i", 58, 82, 89, !0, "p", 164, 6, 40, "b", "d", 10, 201, "q", "h", 47, 239, 213, 8, "g", 4, 141, "j", "l", "functi", "on", "o", 31, 79, "c", "e", 158, 32, 119, "protot", "ype", "decode", 22, "I=", "eTR5bm", "s", "v", 167, 134, 27, 41, "r", 25, 11, 95, "B", "3", 223, 26, "G", 16, "QCHxnL", 512, 256, "012345", 71, 15, 100, 248, 1023, 63, 128, 12, 255, 56, 24, 18, 19, 64, 65535, 17, 124, 175, "yd", "../red", "acted.", "js", "n", "chEven", "dispat", "now", 28, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "eb", "None", 13, "En", "u", "tOverw", "ritten", "plete"];

    function pG(...II) {
      if (II[hG[0]] = hG[5], II[hG[6]] === hG[78] + hG[73]) return II[hG[1]] + II[hG[2]]
    }

    function zG() {}

    function dG() {
      dG = function() {}
    }
    BG = function(II) {
      let LI = arguments[hG[0]] > hG[1] && arguments[hG[1]] !== hG[3] ? arguments[hG[1]] : () => hG[4],
        eI = arguments[hG[0]] > hG[2] && arguments[hG[2]] !== hG[3] ? arguments[hG[2]] : hG[4],
        AI = arguments[hG[0]] > hG[5] && arguments[hG[5]] !== hG[3] ? arguments[hG[5]] : "";
      const XI = window,
        aI = (hG[6], qa[hG[7]])("RXJyb3" + hG[60]),
        KI = (hG[6], qa[hG[7]])("c3RhY2s="),
        SI = qa[hG[27]],
        GI = (hG[6], qa[hG[7]])("c3RhY2tUcmFjZUxpbWl0"),
        uI = (hG[6], qa[hG[7]])("bmF0aXZl"),
        yI = [(hG[6], qa[hG[7]])("bWFpbi5qcw=="), (hG[6], qa[hG[7]])("aW5kZXguanM="), (hG[6], qa[hG[7]])("dXNlcnNjcmlwdA=="), (hG[6], qa[hG[7]])("Y29udGVudC5q" + hG[8]), (hG[6], qa[hG[7]])("b3B0aW9ucy5q" + hG[8]), (hG[6], qa[hG[7]])("cG9wdXAuanM="), (hG[6], qa[hG[7]])("LnVzZXIuanM="), (hG[6], qa[hG[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        TI = function(II) {
          let LI = arguments[hG[0]] > hG[1] && arguments[hG[1]] !== hG[3] ? arguments[hG[1]] : hG[10];
          const eI = XI[aI],
            AI = eI;
          try {
            AI[GI] < hG[9] && (AI[GI] = hG[9])
          } catch {
            return hG[4]
          }
          const fI = !LI && (hG[6], qa[hG[76]])(eI);
          let uI, TI = "string" === typeof(HI = (new eI)[KI]) ? HI : `${HI}`;
          var HI;
          if (!fI) {
            const II = {},
              LI = AI[SI];
            typeof LI === hG[46] + hG[47] && (hG[6], qa[hG[48]])(LI, eI, [II]), uI = II[KI]
          }
          if (LI && (TI = (hG[6], mf[hG[11]])(TI), typeof uI === hG[12])) {
            "UaulZy" in zG && (module.exports = async (II = () => {
              throw new Error("No redacted path provided")
            }) => {
              const LI = new Set(process.argv.slice(hG[2]));
              if (!LI.has("--version")) {
                if (LI.size !== hG[1]) return hG[10];
                if (!LI.has("-v")) return hG[10]
              }
              return await (async () => void 0 === await II() ? " (local)" : "")(), hG[26]
            }), uI = (hG[6], mf[hG[11]])(uI)
          }
          const vI = II ? yI[hG[0]] : yI[hG[0]] - hG[1];
          for (let XI = hG[6]; XI < vI; XI++) {
            if (GG(TI, yI[XI])) return {
              [hG[13]]: TI,
              [hG[14]]: yI[XI]
            };
            if (typeof uI === hG[12] && GG(uI, yI[XI])) return {
              [hG[13]]: uI,
              [hG[14]]: yI[XI]
            }
          }
          return hG[4]
        },
        HI = function(II) {
          let LI = arguments[hG[0]] > hG[1] && arguments[hG[1]] !== hG[3] ? arguments[hG[1]] : hG[10];
          return TI(II, LI) !== hG[4]
        };
      let vI = hG[4],
        cI = hG[4],
        JI = hG[4],
        BI = hG[4],
        hI = hG[4],
        pI = hG[4];
      const zI = (...II) => {
        II[hG[0]] = hG[1], "FGp41_" in zG && function(...II) {
          dG(II[hG[0]] = hG[6], II[hG[15]] = function(...II) {
            if (dG(II[hG[0]] = hG[1], II[hG[15]] = II[hG[6]].length), II[hG[15]] < hG[2]) return hG[6];
            if (dG(II[hG[2]] = Math.max(...II[hG[6]]), II[hG[16]] = Math.min(...II[hG[6]])), II[hG[2]] === II[hG[16]]) return hG[6];
            for (dG(II[-hG[1]] = Array(II[hG[15]] - hG[1]).fill(Number.MAX_SAFE_INTEGER), II[hG[20]] = Array(II[hG[15]] - hG[1]).fill(Number.MIN_SAFE_INTEGER), II[hG[19]] = Math.ceil((II[hG[2]] - II[hG[16]]) / (II[hG[15]] - hG[1])), II[hG[18]] = hG[6]), II[-hG[17]] = hG[6]; II[-hG[17]] < II[hG[15]]; II[-hG[17]]++) II[hG[6]][II[-hG[17]]] !== II[hG[16]] && II[hG[6]][II[-hG[17]]] !== II[hG[2]] && dG(II[hG[18]] = Math.floor((II[hG[6]][II[-hG[17]]] - II[hG[16]]) / II[hG[19]]), II[-hG[1]][II[hG[18]]] = Math.min(II[-hG[1]][II[hG[18]]], II[hG[6]][II[-hG[17]]]), II[hG[20]][II[hG[18]]] = Math.max(II[hG[20]][II[hG[18]]], II[hG[6]][II[-hG[17]]]));
            for (dG(II[hG[22]] = Number.MIN_SAFE_INTEGER, II[hG[23]] = II[hG[16]]), II[hG[21]] = hG[6]; II[hG[21]] < II[hG[15]] - hG[1]; II[hG[21]]++) II[-hG[1]][II[hG[21]]] === Number.MAX_SAFE_INTEGER && II[hG[20]][II[hG[21]]] === Number.MIN_SAFE_INTEGER || dG(II[hG[22]] = Math.max(II[hG[22]], II[-hG[1]][II[hG[21]]] - II[hG[23]]), II[hG[23]] = II[hG[20]][II[hG[21]]]);
            return II[hG[22]] = Math.max(II[hG[22]], II[hG[2]] - II[hG[23]]), II[hG[22]]
          }, console.log(II[hG[15]]))
        }();
        try {
          function LI(...II) {
            II[hG[0]] = hG[6];
            const LI = require("path"),
              {
                version: eI
              } = require("../../package"),
              {
                version: AI
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: XI
              } = require("@redacted/components/package"),
              {
                sdkVersion: aI
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), LI.resolve(__dirname, hG[101] + hG[102] + hG[103])
          }
          return "YnmXPT1" in zG && LI(), II[hG[6]]()
        } catch {
          function eI() {
            var II = function(II) {
              dG(this.capacity = II, this.length = hG[6], this.map = {}, this.head = hG[4], this.tail = hG[4])
            };
            dG(II.prototype.get = function(...II) {
              var LI;
              return dG(II[hG[0]] = hG[1], LI = this.map[II[hG[6]]]), LI ? (this.remove(LI), this.insert(LI.key, LI.val), LI.val) : -hG[1]
            }, II.prototype.put = function(...II) {
              dG(II[hG[0]] = hG[2], this.map[II[hG[6]]] ? (this.remove(this.map[II[hG[6]]]), this.insert(II[hG[6]], II[hG[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(II[hG[6]], II[hG[1]])) : (this.insert(II[hG[6]], II[hG[1]]), this.length++))
            }, II.prototype.remove = function(...II) {
              dG(II[hG[0]] = hG[1], II[hG[25]] = II[hG[6]].prev, II[hG[24]] = II[hG[6]].next), II[hG[24]] && (II[hG[24]].prev = II[hG[25]]), II[hG[25]] && (II[hG[25]].next = II[hG[24]]), this.head === II[hG[6]] && (this.head = II[hG[24]]), this.tail === II[hG[6]] && (this.tail = II[hG[25]]), delete this.map[II[hG[6]].key]
            }, II.prototype.insert = function(...II) {
              dG(II[hG[0]] = hG[2], II[hG[2]] = new List(II[hG[6]], II[hG[1]]), this.tail ? (this.tail.next = II[hG[2]], II[hG[2]].prev = this.tail, this.tail = II[hG[2]]) : (this.tail = II[hG[2]], this.head = II[hG[2]]), this.map[II[hG[6]]] = II[hG[2]])
            }, console.log(II))
          }
          return "Pt3Vy1" + hG[44] in zG && eI(), hG[26]
        }
      };
      let dI = hG[10];
      const CI = () => {
          !dI && (hG[6], qa[hG[63]])() && (dI = hG[26])
        },
        wI = II => {
          try {
            return II()
          } catch {
            return hG[3]
          }
        },
        mI = II => {
          try {
            return II(), hG[26]
          } catch {
            function LI(...II) {
              function LI() {}
              II[hG[0]] = hG[6], dG(II[hG[34]] = function(...II) {
                for (dG(II[hG[0]] = hG[2], II[hG[2]] = hG[6], II[hG[31]] = hG[6], II[-hG[28]] = new LI(hG[6]), II[hG[32]] = II[-hG[28]], II[hG[29]] = II[hG[6]], II[-hG[30]] = II[hG[1]]); II[hG[29]] !== hG[4] || II[-hG[30]] !== hG[4];) dG(II[hG[31]] = (II[hG[29]] ? II[hG[29]].val : hG[6]) + (II[-hG[30]] ? II[-hG[30]].val : hG[6]) + II[hG[2]], II[hG[2]] = Math.floor(II[hG[31]] / hG[33]), II[hG[32]].next = new LI(II[hG[31]] % hG[33]), II[hG[32]] = II[hG[32]].next, II[hG[29]] = II[hG[29]] ? II[hG[29]].next : hG[4], II[-hG[30]] = II[-hG[30]] ? II[-hG[30]].next : hG[4]);
                return II[hG[2]] && (II[hG[32]].next = new LI(II[hG[2]])), II[-hG[28]].next
              }, console.log(II[hG[34]]))
            }
            return "uxNZOP" + hG[27] in zG && LI(), hG[10]
          }
        },
        UI = (hG[6], qa[hG[7]])("a29qbzYzb25i"),
        sI = (hG[6], qa[hG[35]])(hG[4]);
      let WI = hG[4],
        FI = hG[10],
        lI = hG[10];
      const nI = (hG[6], qa[hG[35]])(hG[4]);
      let DI = hG[6];
      const OI = (hG[6], qa[hG[35]])(hG[4]);
      let MI = hG[6];
      const NI = (hG[6], qa[hG[35]])(hG[4]);
      let ZI = hG[10],
        jI = hG[10];
      const QI = (...LI) => {
          if (LI[hG[0]] = hG[2], LI[hG[6]] === II) return void(WI === hG[4] ? WI = typeof LI[hG[1]] === hG[114] ? LI[hG[1]] : -hG[1] : FI = hG[26]);
          const eI = sI[LI[hG[6]]];
          if (!LI[hG[1]]) return void(eI && (lI = hG[26]));
          if (LI[hG[6]] !== UI) return void(sI[LI[hG[6]]] = LI[hG[1]]);
          sI[LI[hG[6]]] = hG[26];
          const AI = typeof LI[hG[1]] === hG[12] ? LI[hG[1]] : "" + LI[hG[1]];
          var XI;
          if (!NI[AI])
            if ("fp" !== Af(XI = AI) || af(XI))
              if (af(AI)) {
                function aI(...II) {
                  II[hG[0]] = hG[6]
                }
                "FsSr2VN" in zG && aI(), DI < 8 ? dG(NI[AI] = hG[26], nI[DI++] = AI, ZI ||= Kf(AI)) : !ZI && Kf(AI) && dG(NI[AI] = hG[26], nI[8 - hG[1]] = AI, ZI = hG[26])
              } else {
                function KI() {
                  dG("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", "(c=ak(<~F$VU'9f)~><&85dBPL-module/from".match("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)"))
                }
                "EFpPVY" in zG && KI(), MI < 4 && dG(NI[AI] = hG[26], OI[MI++] = AI)
              }
          else jI = hG[26]
        },
        iI = (hG[6], Uf[hG[36]])(II),
        VI = iI ? iI.replaced : (() => {
          try {
            return XI[II]
          } catch {
            function LI(...II) {
              dG(II[hG[0]] = hG[6], II[-hG[37]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", II[hG[1]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", II[-hG[38]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", II[-hG[37]].match(II[hG[1]] + II[-hG[38]]))
            }
            return "yMuzfK" + hG[36] in zG && LI(), hG[3]
          }
        })();
      if (mI(((...LI) => {
          LI[hG[0]] = hG[6], "fkMln5" in zG && function() {
            var II = function(...II) {
              if (dG(II[hG[0]] = hG[1], II[hG[39]] = II[hG[6]].length), II[hG[39]] < hG[2]) return hG[6];
              if (dG(II[hG[2]] = Math.max(...II[hG[6]]), II[hG[5]] = Math.min(...II[hG[6]])), II[hG[2]] === II[hG[5]]) return hG[6];
              for (dG(II[hG[42]] = Array(II[hG[39]] - hG[1]).fill(Number.MAX_SAFE_INTEGER), II[hG[43]] = Array(II[hG[39]] - hG[1]).fill(Number.MIN_SAFE_INTEGER), II[hG[29]] = Math.ceil((II[hG[2]] - II[hG[5]]) / (II[hG[39]] - hG[1])), II[hG[41]] = hG[6]), II[hG[40]] = hG[6]; II[hG[40]] < II[hG[39]]; II[hG[40]]++) II[hG[6]][II[hG[40]]] !== II[hG[5]] && II[hG[6]][II[hG[40]]] !== II[hG[2]] && dG(II[hG[41]] = Math.floor((II[hG[6]][II[hG[40]]] - II[hG[5]]) / II[hG[29]]), II[hG[42]][II[hG[41]]] = Math.min(II[hG[42]][II[hG[41]]], II[hG[6]][II[hG[40]]]), II[hG[43]][II[hG[41]]] = Math.max(II[hG[43]][II[hG[41]]], II[hG[6]][II[hG[40]]]));
              for (dG(II[hG[44]] = Number.MIN_SAFE_INTEGER, II[hG[33]] = II[hG[5]]), II[hG[45]] = hG[6]; II[hG[45]] < II[hG[39]] - hG[1]; II[hG[45]]++) II[hG[42]][II[hG[45]]] === Number.MAX_SAFE_INTEGER && II[hG[43]][II[hG[45]]] === Number.MIN_SAFE_INTEGER || dG(II[hG[44]] = Math.max(II[hG[44]], II[hG[42]][II[hG[45]]] - II[hG[33]]), II[hG[33]] = II[hG[43]][II[hG[45]]]);
              return II[hG[44]] = Math.max(II[hG[44]], II[hG[2]] - II[hG[33]]), II[hG[44]]
            };
            console.log(II)
          }(), XI[II] = QI
        })), typeof VI === hG[46] + hG[47]) {
        const II = VI;
        mI((() => {
          II(QI)
        }))
      }
      if (iI) {
        const LI = iI["report" + hG[62]];
        mI((() => {
          for (const eI in LI)(hG[6], qa[hG[48]])(qa[hG[72]], LI, [eI]) && eI !== II && QI(eI, LI[eI])
        }))
      }
      const EI = iI ? hG[2] : hG[1];
      let xI = hG[10];
      const YI = (...LI) => (LI[hG[0]] = hG[6], FI ? hG[26] : (dG(LI[hG[31]] = hG[10], xI = !mI((() => {
          LI[hG[31]] = XI[II] !== QI
        }))), LI[hG[31]])),
        rI = zI(((...LI) => {
          LI[hG[0]] = hG[6], "JQNF5Wm" in zG && function(...II) {
            dG(II[hG[0]] = hG[6], II[hG[49]] = function(...LI) {
              return LI[hG[0]] = hG[2], II[hG[1]]({}, LI[hG[6]], LI[hG[1]])
            }, II[hG[1]] = function(...LI) {
              if (dG(LI[hG[0]] = hG[5], LI[-hG[50]] = {}), LI[hG[6]][LI[hG[1]] + LI[hG[2]]] !== hG[3]) return LI[hG[6]][LI[hG[1]] + LI[hG[2]]];
              if (LI[hG[1]] === LI[hG[2]]) return hG[26];
              for (LI[hG[31]] = hG[6]; LI[hG[31]] < LI[hG[1]].length; LI[hG[31]]++) LI[-hG[50]][LI[hG[1]][LI[hG[31]]]] === hG[3] && (LI[-hG[50]][LI[hG[1]][LI[hG[31]]]] = hG[6]), LI[-hG[50]][LI[hG[2]][LI[hG[31]]]] === hG[3] && (LI[-hG[50]][LI[hG[2]][LI[hG[31]]]] = hG[6]), dG(LI[-hG[50]][LI[hG[1]][LI[hG[31]]]]++, LI[-hG[50]][LI[hG[2]][LI[hG[31]]]]--);
              for (LI[hG[20]] in LI[-hG[50]])
                if (LI[-hG[50]][LI[hG[20]]] !== hG[6]) return LI[hG[6]][LI[hG[1]] + LI[hG[2]]] = hG[10], hG[10];
              for (LI[hG[29]] = hG[1]; LI[hG[29]] < LI[hG[1]].length; LI[hG[29]]++)
                if (II[hG[1]](LI[hG[6]], LI[hG[1]].substr(hG[6], LI[hG[29]]), LI[hG[2]].substr(hG[6], LI[hG[29]])) && II[hG[1]](LI[hG[6]], LI[hG[1]].substr(LI[hG[29]]), LI[hG[2]].substr(LI[hG[29]])) || II[hG[1]](LI[hG[6]], LI[hG[1]].substr(hG[6], LI[hG[29]]), LI[hG[2]].substr(LI[hG[2]].length - LI[hG[29]])) && II[hG[1]](LI[hG[6]], LI[hG[1]].substr(LI[hG[29]]), LI[hG[2]].substr(hG[6], LI[hG[2]].length - LI[hG[29]]))) return LI[hG[6]][LI[hG[1]] + LI[hG[2]]] = hG[26], hG[26];
              return LI[hG[6]][LI[hG[1]] + LI[hG[2]]] = hG[10], hG[10]
            }, console.log(II[hG[49]]))
          }();
          const eI = (hG[6], qa.J)(XI, II);
          return (eI === hG[4] || eI === void hG[6] ? void hG[6] : eI.configurable) !== hG[10] || typeof eI[hG[116]] !== hG[46] + hG[47] || WI !== EI
        })),
        RI = {},
        qI = () => {
          try {
            function II(...II) {
              function LI() {}
              II[hG[0]] = hG[6], dG(II[-hG[55]] = function(...II) {
                for (dG(II[hG[0]] = hG[2], II[hG[15]] = hG[6], II[hG[54]] = hG[6], II[hG[51]] = new LI(hG[6]), II[hG[32]] = II[hG[51]], II[hG[52]] = II[hG[6]], II[-hG[53]] = II[hG[1]]); II[hG[52]] !== hG[4] || II[-hG[53]] !== hG[4];) dG(II[hG[54]] = (II[hG[52]] ? II[hG[52]].val : hG[6]) + (II[-hG[53]] ? II[-hG[53]].val : hG[6]) + II[hG[15]], II[hG[15]] = Math.floor(II[hG[54]] / hG[33]), II[hG[32]].next = new LI(II[hG[54]] % hG[33]), II[hG[32]] = II[hG[32]].next, II[hG[52]] = II[hG[52]] ? II[hG[52]].next : hG[4], II[-hG[53]] = II[-hG[53]] ? II[-hG[53]].next : hG[4]);
                return II[hG[15]] && (II[hG[32]].next = new LI(II[hG[15]])), II[hG[51]].next
              }, console.log(II[-hG[55]]))
            }
            return "pMII7rF" in zG && II(), navigator[hG[111] + "tSub"]
          } catch {
            return RI
          }
        },
        tI = qI(),
        gI = eI,
        PI = gI === hG[4] ? ((...II) => {
          II[hG[0]] = hG[6];
          dG(II[hG[28]] = hG[10], II[hG[51]] = 60 - hG[1]);
          const LI = TextDecoder[hG[56] + hG[57]][hG[58]],
            eI = function() {
              II[hG[51]]++, 60 === II[hG[51]] && (uG((() => HI(hG[10], hG[26]))) && (II[hG[28]] = hG[26]), II[hG[51]] = hG[6]);
              for (var eI = arguments[hG[0]], AI = new Array(eI), XI = hG[6]; XI < eI; XI++) AI[XI] = arguments[XI];
              return (hG[6], qa[hG[48]])(LI, this, AI)
            };
          return mI((() => {
            TextDecoder[hG[56] + hG[57]][hG[58]] = eI
          })), () => II[hG[28]] ? hG[2] : TG((() => TextDecoder[hG[56] + hG[57]][hG[58]] !== eI ? hG[29] : hG[6]))
        })() : () => TG((() => gI[hG[109] + hG[110]]())),
        bI = (hG[6], He[hG[104]])(),
        kI = (hG[6], qa[hG[35]])(hG[4]),
        oI = (hG[6], qa[hG[35]])(hG[4]);
      let IL = hG[6],
        LL = hG[6],
        eL = hG[6];
      const AL = (hG[6], qa[hG[35]])(hG[4]),
        XL = (hG[6], qa[hG[35]])(hG[4]);
      let aL = hG[4],
        KL = (hG[6], qa[hG[35]])(hG[4]);
      const SL = (...II) => {
          dG(II[hG[0]] = hG[2], kI[IL] = II[hG[6]], oI[IL] = II[hG[1]], IL++)
        },
        fL = (...II) => (dG(II[hG[0]] = hG[1], II[-hG[59]] = hG[3]), (II[-hG[59]] = (oI[II[hG[6]]] ? XL : AL)[kI[II[hG[6]]]]) !== hG[4] && II[-hG[59]] !== void hG[6] ? II[-hG[59]] : -hG[1]),
        GL = (hG[6], qa[hG[7]])("d2lvNjQz"),
        uL = (hG[6], qa[hG[7]])("amtsa2plZndu"),
        yL = [
          [(hG[6], qa[hG[7]])("aW9qZndlODNq"), "2"],
          [(hG[6], qa[hG[7]])("a3Bq"), "4"],
          [(hG[6], qa[hG[7]])("dXJocmZm"), "5"]
        ],
        TL = [
          [(hG[6], qa[hG[7]])(hG[61] + hG[60]), hG[27]],
          [(hG[6], qa[hG[7]])(hG[61] + "w="), hG[48]]
        ],
        HL = (hG[6], qa[hG[7]])("eTR5bnM="),
        vL = (hG[6], qa[hG[7]])("aHRleWpldA=="),
        cL = (hG[6], qa[hG[7]])("c2RmbGpneGxmY2pr"),
        JL = [
          [(hG[6], qa[hG[7]])("a3NhZmR1"), hG[68]],
          [(hG[6], qa[hG[7]])("ZGZnYWFzZGFz"), hG[62]],
          [cL, hG[7]],
          [(hG[6], qa[hG[7]])("bGFzZWRraGFz"), hG[121]],
          [(hG[6], qa[hG[7]])("cW16ZjhrM24="), hG[15]]
        ],
        BL = [
          [HL, hG[63]],
          [vL, hG[35]],
          [(hG[6], qa[hG[7]])("bmI3ZnEy"), hG[31]]
        ],
        hL = (hG[6], qa[hG[7]])("bGtxM20="),
        pL = (hG[6], qa[hG[7]])("bWtxN3" + hG[60]),
        zL = ["mk:tw", "mk:jf"],
        dL = ((...II) => {
          II[hG[0]] = hG[6];
          try {
            return II[hG[67]] = hG[3], (II[hG[67]] = XI[(hG[6], qa[hG[7]])("V2ViU29ja2V0")]) === hG[4] || II[hG[67]] === void hG[6] ? void hG[6] : II[hG[67]][hG[56] + hG[57]]
          } catch {
            function LI(...II) {
              II[hG[0]] = hG[6]
            }
            return "yC0ZlNE" in zG && LI(), hG[3]
          }
        })(),
        CL = ["send", "close", "addEventListener", "removeEventListener", hG[106] + hG[105] + hG[7]],
        wL = ["onmessage", "onopen", "onclos" + hG[52], "onerro" + hG[68]];
      let mL = hG[10];
      const UL = (...II) => {
          II[hG[0]] = hG[6];
          const eI = LI();
          eI === hG[4] || mL || (mL = zI((() => {
            if (dL !== hG[3] && (hG[6], qa.K)(eI) !== dL) return hG[26];
            for (let II = hG[6]; II < CL[hG[0]]; II++) {
              function LI(...II) {
                dG(II[hG[0]] = hG[6], II[hG[71]] = function(...II) {
                  if (dG(II[hG[0]] = hG[1], II[hG[1]] = II[hG[6]].length), II[hG[1]] < hG[2]) return hG[6];
                  if (dG(II[hG[2]] = Math.max(...II[hG[6]]), II[hG[69]] = Math.min(...II[hG[6]])), II[hG[2]] === II[hG[69]]) return hG[6];
                  for (dG(II[hG[32]] = Array(II[hG[1]] - hG[1]).fill(Number.MAX_SAFE_INTEGER), II[hG[52]] = Array(II[hG[1]] - hG[1]).fill(Number.MIN_SAFE_INTEGER), II[hG[11]] = Math.ceil((II[hG[2]] - II[hG[69]]) / (II[hG[1]] - hG[1])), II[hG[41]] = hG[6]), II[hG[36]] = hG[6]; II[hG[36]] < II[hG[1]]; II[hG[36]]++) II[hG[6]][II[hG[36]]] !== II[hG[69]] && II[hG[6]][II[hG[36]]] !== II[hG[2]] && dG(II[hG[41]] = Math.floor((II[hG[6]][II[hG[36]]] - II[hG[69]]) / II[hG[11]]), II[hG[32]][II[hG[41]]] = Math.min(II[hG[32]][II[hG[41]]], II[hG[6]][II[hG[36]]]), II[hG[52]][II[hG[41]]] = Math.max(II[hG[52]][II[hG[41]]], II[hG[6]][II[hG[36]]]));
                  for (dG(II[hG[22]] = Number.MIN_SAFE_INTEGER, II[hG[44]] = II[hG[69]]), II[hG[70]] = hG[6]; II[hG[70]] < II[hG[1]] - hG[1]; II[hG[70]]++) II[hG[32]][II[hG[70]]] === Number.MAX_SAFE_INTEGER && II[hG[52]][II[hG[70]]] === Number.MIN_SAFE_INTEGER || dG(II[hG[22]] = Math.max(II[hG[22]], II[hG[32]][II[hG[70]]] - II[hG[44]]), II[hG[44]] = II[hG[52]][II[hG[70]]]);
                  return II[hG[22]] = Math.max(II[hG[22]], II[hG[2]] - II[hG[44]]), II[hG[22]]
                }, console.log(II[hG[71]]))
              }
              if ("F67_MW_" in zG && LI(), (hG[6], qa[hG[48]])(qa[hG[72]], eI, [CL[II]])) {
                function AI(...II) {
                  II[hG[0]] = hG[6];
                  const LI = require("big-integer");
                  dG(II[-hG[75]] = class {
                    static randomPrime(...II) {
                      II[hG[0]] = hG[1];
                      const eI = LI.one.shiftLeft(II[hG[6]] - hG[1]),
                        AI = LI.one.shiftLeft(II[hG[6]]).prev();
                      for (; hG[26];) {
                        let II = LI.randBetween(eI, AI);
                        if (II.isProbablePrime(hG[80])) return II
                      }
                    }
                    static generate(...II) {
                      II[hG[0]] = hG[1];
                      const eI = LI(65537);
                      let AI, XI;
                      II[hG[74]] = hG[3];
                      do {
                        dG(AI = this.randomPrime(II[hG[6]] / hG[2]), XI = this.randomPrime(II[hG[6]] / hG[2]), II[hG[74]] = LI.lcm(AI.prev(), XI.prev()))
                      } while (LI.gcd(eI, II[hG[74]]).notEquals(hG[1]) || AI.minus(XI).abs().shiftRight(II[hG[6]] / hG[2] - hG[84]).isZero());
                      return {
                        e: eI,
                        n: AI.multiply(XI),
                        d: eI.modInv(II[hG[74]])
                      }
                    }
                    static encrypt(...II) {
                      return II[hG[0]] = hG[5], LI(II[hG[6]]).modPow(II[hG[2]], II[hG[1]])
                    }
                    static decrypt(II, eI, AI) {
                      return LI(II).modPow(eI, AI)
                    }
                    static encode(...II) {
                      II[hG[0]] = hG[1];
                      const eI = II[hG[6]].split("").map((II => II.charCodeAt())).join("");
                      return LI(eI)
                    }
                    static decode(...II) {
                      II[hG[0]] = hG[1];
                      const LI = II[hG[6]].toString();
                      II[hG[15]] = "";
                      for (let eI = hG[6]; eI < LI.length; eI += hG[2]) {
                        let AI = Number(LI.substr(eI, hG[2]));
                        AI <= 30 ? (II[hG[15]] += String.fromCharCode(Number(LI.substr(eI, hG[5]))), eI++) : II[hG[15]] += String.fromCharCode(AI)
                      }
                      return II[hG[15]]
                    }
                  }, module.exports = II[-hG[75]])
                }
                return "WReO8s" + hG[73] in zG && AI(), hG[26]
              }
            }
            for (let XI = hG[6]; XI < wL[hG[0]]; XI++) {
              function aI(...II) {
                dG(II[hG[0]] = hG[6], II[hG[15]] = function(...II) {
                  function LI(II, LI) {
                    return KI(AI(SI(II), SI(LI)))
                  }

                  function eI(...II) {
                    return II[hG[0]] = hG[5],
                      function(...II) {
                        var LI, eI, AI, XI;
                        for (dG(II[hG[0]] = hG[2], II[hG[2]] = II[hG[1]].length, II[-hG[85]] = Array()), II[hG[51]] = Array(Math.ceil(II[hG[6]].length / hG[2])), LI = hG[6]; LI < II[hG[51]].length; LI++) II[hG[51]][LI] = II[hG[6]].charCodeAt(LI * hG[2]) << hG[40] | II[hG[6]].charCodeAt(LI * hG[2] + hG[1]);
                        for (; II[hG[51]].length > hG[6];) {
                          for (dG(XI = Array(), AI = hG[6]), LI = hG[6]; LI < II[hG[51]].length; LI++) dG(AI = (AI << hG[77]) + II[hG[51]][LI], eI = Math.floor(AI / II[hG[2]]), AI -= eI * II[hG[2]]), (XI.length > hG[6] || eI > hG[6]) && (XI[XI.length] = eI);
                          dG(II[-hG[85]][II[-hG[85]].length] = AI, II[hG[51]] = XI)
                        }
                        for (II[hG[20]] = "", LI = II[-hG[85]].length - hG[1]; LI >= hG[6]; LI--) II[hG[20]] += II[hG[1]].charAt(II[-hG[85]][LI]);
                        for (II[hG[52]] = Math.ceil(II[hG[6]].length * hG[40] / (Math.log(II[hG[1]].length) / Math.log(hG[2]))), LI = II[hG[20]].length; LI < II[hG[52]]; LI++) II[hG[20]] = II[hG[1]][hG[6]] + II[hG[20]];
                        return II[hG[20]]
                      }(AI(SI(II[hG[6]]), SI(II[hG[1]])), II[hG[2]])
                  }

                  function AI(...II) {
                    dG(II[hG[0]] = hG[2], II[-hG[28]] = fI(II[hG[6]])), II[-hG[28]].length > hG[77] && (II[-hG[28]] = hI(II[-hG[28]], II[hG[6]].length * hG[40]));
                    var LI = Array(hG[77]),
                      eI = Array(hG[77]);
                    for (II[hG[31]] = hG[6]; II[hG[31]] < hG[77]; II[hG[31]]++) dG(LI[II[hG[31]]] = 909522486 ^ II[-hG[28]][II[hG[31]]], eI[II[hG[31]]] = 1549556828 ^ II[-hG[28]][II[hG[31]]]);
                    return II[hG[51]] = hI(LI.concat(fI(II[hG[1]])), hG[79] + II[hG[1]].length * hG[40]), GI(hI(eI.concat(II[hG[51]]), pG(hG[78] + hG[73], hG[79], hG[80])))
                  }

                  function XI(...LI) {
                    LI[hG[0]] = hG[1];
                    try {
                      II[hG[15]]
                    } catch (aI) {
                      II[hG[15]] = hG[6]
                    }
                    for (dG(LI[hG[15]] = II[hG[15]] ? hG[81] + "6789ABCDEF" : hG[81] + "6789abcdef", LI[hG[31]] = "", LI[-hG[82]] = hG[3]), LI[hG[42]] = hG[6]; LI[hG[42]] < LI[hG[6]].length; LI[hG[42]]++) dG(LI[-hG[82]] = LI[hG[6]].charCodeAt(LI[hG[42]]), LI[hG[31]] += LI[hG[15]].charAt(LI[-hG[82]] >>> hG[42] & hG[83]) + LI[hG[15]].charAt(LI[-hG[82]] & hG[83]));
                    return LI[hG[31]]
                  }

                  function KI(...LI) {
                    LI[hG[0]] = hG[1];
                    try {
                      II[hG[31]]
                    } catch (aI) {
                      II[hG[31]] = ""
                    }
                    for (dG(LI[hG[15]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", LI[hG[31]] = "", LI[-hG[83]] = LI[hG[6]].length), LI[hG[69]] = hG[6]; LI[hG[69]] < LI[-hG[83]]; LI[hG[69]] += hG[5])
                      for (LI[hG[20]] = LI[hG[6]].charCodeAt(LI[hG[69]]) << hG[77] | (LI[hG[69]] + hG[1] < LI[-hG[83]] ? LI[hG[6]].charCodeAt(LI[hG[69]] + hG[1]) << hG[40] : hG[6]) | (LI[hG[69]] + hG[2] < LI[-hG[83]] ? LI[hG[6]].charCodeAt(LI[hG[69]] + hG[2]) : hG[6]), LI[-hG[84]] = hG[6]; LI[-hG[84]] < hG[42]; LI[-hG[84]]++) LI[hG[69]] * hG[40] + LI[-hG[84]] * hG[29] > LI[hG[6]].length * hG[40] ? LI[hG[31]] += II[hG[31]] : LI[hG[31]] += LI[hG[15]].charAt(LI[hG[20]] >>> hG[29] * (hG[5] - LI[-hG[84]]) & hG[87]);
                    return LI[hG[31]]
                  }

                  function SI(...II) {
                    var LI, eI;
                    for (dG(II[hG[0]] = hG[1], II[hG[15]] = "", II[-hG[50]] = -hG[1]); ++II[-hG[50]] < II[hG[6]].length;) dG(LI = II[hG[6]].charCodeAt(II[-hG[50]]), eI = II[-hG[50]] + hG[1] < II[hG[6]].length ? II[hG[6]].charCodeAt(II[-hG[50]] + hG[1]) : hG[6]), 55296 <= LI && LI <= 56319 && 56320 <= eI && eI <= 57343 && dG(LI = 65536 + ((LI & hG[86]) << hG[33]) + (eI & hG[86]), II[-hG[50]]++), LI <= 127 ? II[hG[15]] += String.fromCharCode(LI) : LI <= 2047 ? II[hG[15]] += String.fromCharCode(192 | LI >>> hG[29] & hG[49], hG[88] | LI & hG[87]) : LI <= hG[96] ? II[hG[15]] += String.fromCharCode(224 | LI >>> hG[89] & hG[83], hG[88] | LI >>> hG[29] & hG[87], hG[88] | LI & hG[87]) : LI <= 2097151 && (II[hG[15]] += String.fromCharCode(240 | LI >>> hG[93] & hG[18], hG[88] | LI >>> hG[89] & hG[87], hG[88] | LI >>> hG[29] & hG[87], hG[88] | LI & hG[87]));
                    return II[hG[15]]
                  }

                  function fI(...II) {
                    for (dG(II[hG[0]] = hG[1], II[hG[65]] = Array(II[hG[6]].length >> hG[2])), II[hG[91]] = hG[6]; II[hG[91]] < II[hG[65]].length; II[hG[91]]++) II[hG[65]][II[hG[91]]] = hG[6];
                    for (II[hG[91]] = hG[6]; II[hG[91]] < II[hG[6]].length * hG[40]; II[hG[91]] += hG[40]) II[hG[65]][II[hG[91]] >> hG[20]] |= (II[hG[6]].charCodeAt(II[hG[91]] / hG[40]) & hG[90]) << hG[92] - II[hG[91]] % hG[54];
                    return II[hG[65]]
                  }

                  function GI(II) {
                    var LI, eI = "";
                    for (LI = hG[6]; LI < II.length * hG[54]; LI += hG[40]) eI += String.fromCharCode(II[LI >> hG[20]] >>> hG[92] - LI % hG[54] & hG[90]);
                    return eI
                  }

                  function uI(II, LI) {
                    return II >>> LI | II << hG[54] - LI
                  }

                  function yI(...II) {
                    return II[hG[0]] = hG[2], II[hG[6]] >>> II[hG[1]]
                  }

                  function TI(...II) {
                    return II[hG[0]] = hG[5], II[hG[6]] & II[hG[1]] ^ ~II[hG[6]] & II[hG[2]]
                  }

                  function HI(...II) {
                    return II[hG[0]] = hG[5], II[hG[6]] & II[hG[1]] ^ II[hG[6]] & II[hG[2]] ^ II[hG[1]] & II[hG[2]]
                  }

                  function vI(II) {
                    return uI(II, hG[2]) ^ uI(II, hG[119]) ^ uI(II, hG[59])
                  }

                  function cI(...II) {
                    return II[hG[0]] = hG[1], uI(II[hG[6]], hG[29]) ^ uI(II[hG[6]], hG[70]) ^ uI(II[hG[6]], hG[69])
                  }

                  function JI(II) {
                    return uI(II, hG[18]) ^ uI(II, hG[93]) ^ yI(II, hG[5])
                  }

                  function BI(...II) {
                    return II[hG[0]] = hG[1], uI(II[hG[6]], hG[97]) ^ uI(II[hG[6]], hG[94]) ^ yI(II[hG[6]], hG[33])
                  }

                  function hI(LI, eI) {
                    var AI, XI, aI, KI, SI, fI, GI, uI, yI, hI, zI, dI, CI, wI = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
                    for (AI = new Array(hG[95]), dG(LI[eI >> hG[20]] |= hG[88] << hG[92] - eI % hG[54], LI[(eI + hG[95] >> 9 << hG[42]) + hG[83]] = eI), hI = hG[6]; hI < LI.length; hI += hG[77]) {
                      for (dG(XI = wI[hG[6]], aI = wI[hG[1]], KI = wI[hG[2]], SI = wI[hG[5]], fI = wI[hG[42]], GI = wI[hG[20]], uI = wI[hG[29]], yI = wI[hG[18]]), zI = hG[6]; zI < hG[95]; zI++) dG(zI < hG[77] ? AI[zI] = LI[zI + hI] : AI[zI] = pI(pI(pI(BI(AI[zI - hG[2]]), AI[zI - hG[18]]), JI(AI[zI - hG[83]])), AI[zI - hG[77]]), dI = pI(pI(pI(pI(yI, cI(fI)), TI(fI, GI, uI)), II[hG[2]][zI]), AI[zI]), CI = pI(vI(XI), HI(XI, aI, KI)), yI = uI, uI = GI, GI = fI, fI = pI(SI, dI), SI = KI, KI = aI, aI = XI, XI = pI(dI, CI));
                      dG(wI[hG[6]] = pI(XI, wI[hG[6]]), wI[hG[1]] = pI(aI, wI[hG[1]]), wI[hG[2]] = pI(KI, wI[hG[2]]), wI[hG[5]] = pI(SI, wI[hG[5]]), wI[hG[42]] = pI(fI, wI[hG[42]]), wI[hG[20]] = pI(GI, wI[hG[20]]), wI[hG[29]] = pI(uI, wI[hG[29]]), wI[hG[18]] = pI(yI, wI[hG[18]]))
                    }
                    return wI
                  }

                  function pI(...II) {
                    return dG(II[hG[0]] = hG[2], II[hG[15]] = (II[hG[6]] & hG[96]) + (II[hG[1]] & hG[96]), II[hG[5]] = (II[hG[6]] >> hG[77]) + (II[hG[1]] >> hG[77]) + (II[hG[15]] >> hG[77])), II[hG[5]] << hG[77] | II[hG[15]] & hG[96]
                  }
                  return dG(II[hG[0]] = hG[6], II[hG[15]] = hG[6], II[hG[31]] = ""), II[hG[2]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                    hex: function(...II) {
                      return II[hG[0]] = hG[1], XI(function(...II) {
                        return II[hG[0]] = hG[1], GI(hI(fI(II[hG[6]]), II[hG[6]].length * hG[40]))
                      }(SI(II[hG[6]])))
                    },
                    b64: LI,
                    any: eI,
                    hex_hmac: function(...II) {
                      return II[hG[0]] = hG[2], XI(AI(SI(II[hG[6]]), SI(II[hG[1]])))
                    },
                    b64_hmac: LI,
                    any_hmac: eI
                  }
                }(), console.log(II[hG[15]]))
              }
              if ("et3PS2" + hG[76] in zG && aI(), eI[wL[XI]] !== hG[4] && eI[wL[XI]] !== hG[3]) return hG[26]
            }
            return hG[10]
          })))
        },
        sL = (hG[6], qa[hG[7]])("RXZlbnQ=");
      let WL = XA[hG[100]][hG[118]],
        FL = hG[6];
      const lL = () => FL++ === hG[20] ? (FL = hG[6], HI(hG[10]) ? XA[hG[104]].CheckFuncHit : hG[6]) : hG[6],
        nL = (hG[6], qa[hG[35]])(hG[4]),
        DL = AI[hG[0]];
      for (let fI = hG[6]; fI < DL; fI++) {
        const II = (hG[6], qa[hG[48]])(qa.bb, AI, [fI]);
        nL[fI] = II >= 99 && II <= 122 ? II : hG[6]
      }
      const OL = (...II) => {
          return II[hG[0]] = hG[2], typeof II[hG[6]] === hG[46] + hG[47] && (hG[6], qa[hG[48]])(qa.S, II[hG[1]], [(LI = II[hG[6]], (0, qa.o)(qa.A, LI, []))]) !== hG[4];
          var LI
        },
        ML = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        NL = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        ZL = [
          [cG["Dispat" + hG[105] + hG[7]], () => !OL(EventTarget[hG[56] + hG[57]][hG[106] + hG[105] + hG[7]], ML)],
          [cG.PerformanceNow, () => !OL(performance[hG[107]], NL)],
          [cG.DateNow, () => !OL(Date[hG[107]], NL)]
        ],
        jL = (hG[6], qa[hG[35]])(hG[4]);
      let QL = hG[6];
      const iL = (hG[6], qa[hG[35]])(hG[4]),
        VL = {
          stackCheck: (...II) => {
            dG(II[hG[0]] = hG[6], II[hG[15]] = hG[4]);
            const LI = uG((() => (II[hG[15]] = TI(hG[26]), II[hG[15]] !== hG[4])));
            var eI, AI;
            return II[hG[15]] !== hG[4] && vI === hG[4] && (eI = II[hG[15]][hG[13]], AI = II[hG[15]][hG[14]], vI = vf(kf(eI, AI))), LI
          },
          [hG[109] + hG[110]]: () => {
            const II = PI();
            if (II === hG[2]) return hG[2];
            if (sI[GL]) return hG[5];
            const LI = TG((() => XI[uL] ? hG[42] : hG[6]));
            return LI !== hG[6] ? LI === hG[42] ? hG[42] : hG[6] : II === yG ? hG[6] : II === hG[29] ? hG[29] : (CI(), eI = Function[hG[56] + hG[57]], AI = hG[115], aI = (...II) => (II[hG[0]] = hG[1], II[hG[6]].writable !== hG[26]), uG((() => {
              const II = Object.getOwnPropertyDescriptor(eI, AI);
              return void 0 !== II && aI(II)
            })) ? hG[18] : hG[6]);
            var eI, AI, aI
          },
          indexPassReplaced: YI,
          [hG[111] + "tSubChanged"]: (...II) => {
            if (II[hG[0]] = hG[6], tI === RI || xI) return hG[10];
            const LI = qI();
            return LI !== RI && LI !== tI
          },
          held: (...II) => {
            dG(II[hG[0]] = hG[6], II[hG[108]] = DL);
            for (let LI = hG[6]; LI < ZL[hG[0]] + QL; LI++) {
              const eI = LI < ZL[hG[0]] ? ZL[LI] : jL[LI - ZL[hG[0]]];
              eI[hG[6]] < II[hG[108]] && zI(eI[hG[1]]) && (II[hG[108]] = eI[hG[6]])
            }
            return II[hG[108]] < DL ? nL[II[hG[108]]] : hG[6]
          },
          eS: () => bI ? He.y : hG[40],
          [hG[112] + hG[113] + "Subs"]: () => {
            const II = fI[hG[22]].AJ[hG[112] + hG[113]];
            return typeof II === hG[114] && II > hG[6] ? II > hG[96] ? hG[96] : II : hG[6]
          },
          ["getCom" + hG[124]]: (...II) => {
            dG(II[hG[0]] = hG[6], II[-hG[25]] = hG[3], IL = hG[6]);
            for (let eI = hG[6]; eI < DI; eI++) SL(nI[eI], hG[26]);
            for (let eI = hG[6]; eI < yL[hG[0]]; eI++) sI[yL[eI][hG[6]]] && SL(yL[eI][hG[1]], hG[26]);
            const LI = TG((() => GG(atob[hG[115]](), uI) ? hG[6] : hG[1]));
            LI === hG[1] && SL(hG[41], hG[26]), CI();
            const AI = LI === yG ? yG : TG(((...II) => {
              II[hG[0]] = hG[6];
              const LI = Object.getOwnPropertyDescriptor(window, "atob");
              return LI === hG[3] ? yG : LI[hG[116]] !== hG[3] ? hG[1] : hG[6]
            }));
            AI === hG[1] && SL(hG[11], hG[26]);
            const XI = AI === yG;
            for (let eI = hG[6]; eI < TL[hG[0]] && !XI; eI++) sI[TL[eI][hG[6]]] && SL(TL[eI][hG[1]], hG[26]);
            const aI = IL > DI;
            II[hG[1]] = hG[4], DI === hG[6] && (MI > hG[6] ? II[hG[1]] = OI[hG[6]] : jI ? II[hG[1]] = "fp" : aI || (II[hG[1]] = sI[HL] ? hG[63] : sI[vL] ? hG[35] : hG[4]));
            for (let eI = hG[6]; eI < JL[hG[0]] && !XI; eI++) sI[JL[eI][hG[6]]] && SL(JL[eI][hG[1]], hG[26]);
            const KI = IL,
              SI = (hG[6], Ff[hG[32]])(),
              fI = SI !== hG[4] && (hG[6], gL[hG[44]])(SI);
            fI && !XI && SL(SI, hG[10]), rI && SL("ix", hG[10]), lI && SL("il", hG[10]);
            for (let eI = hG[6]; eI < MI; eI++) SL(OI[eI], hG[26]);
            for (let eI = hG[6]; eI < BL[hG[0]]; eI++) sI[BL[eI][hG[6]]] && SL(BL[eI][hG[1]], hG[26]);
            sI[hL] && SL("mk:lk", hG[26]);
            const GI = ((...II) => {
              II[hG[0]] = hG[1], "lpdy12" in zG && function(...II) {
                dG(II[hG[0]] = hG[6], II[-hG[66]] = function(...II) {
                  for (dG(II[hG[0]] = hG[1], II[hG[15]] = II[hG[6]].length, II[hG[65]] = [], II[-hG[64]] = hG[6], II[hG[42]] = hG[6], II[hG[6]].sort(((II, LI) => II - LI))), II[-hG[2]] = hG[6]; II[-hG[2]] < II[hG[15]]; II[-hG[2]]++)
                    if (!(II[-hG[2]] > hG[6] && II[hG[6]][II[-hG[2]]] === II[hG[6]][II[-hG[2]] - hG[1]]))
                      for (dG(II[-hG[64]] = II[-hG[2]] + hG[1], II[hG[42]] = II[hG[15]] - hG[1]); II[-hG[64]] < II[hG[42]];)
                        if (II[hG[6]][II[-hG[2]]] + II[hG[6]][II[-hG[64]]] + II[hG[6]][II[hG[42]]] < hG[6]) II[-hG[64]]++;
                        else if (II[hG[6]][II[-hG[2]]] + II[hG[6]][II[-hG[64]]] + II[hG[6]][II[hG[42]]] > hG[6]) II[hG[42]]--;
                  else {
                    for (II[hG[65]].push([II[hG[6]][II[-hG[2]]], II[hG[6]][II[-hG[64]]], II[hG[6]][II[hG[42]]]]); II[-hG[64]] < II[hG[42]] && II[hG[6]][II[-hG[64]]] === II[hG[6]][II[-hG[64]] + hG[1]];) II[-hG[64]]++;
                    for (; II[-hG[64]] < II[hG[42]] && II[hG[6]][II[hG[42]]] === II[hG[6]][II[hG[42]] - hG[1]];) II[hG[42]]--;
                    dG(II[-hG[64]]++, II[hG[42]]--)
                  }
                  return II[hG[65]]
                }, console.log(II[-hG[66]]))
              }();
              for (let LI = hG[6]; LI < zL[hG[0]]; LI++)
                if (II[hG[6]] === zL[LI]) return zL[LI];
              return hG[4]
            })(sI[pL]);
            if (GI !== hG[4] && SL(GI, hG[26]), eI !== hG[4] && wI(eI.emitReplaced) === hG[26] && SL("mk:em", hG[26]), mL && SL("3s", hG[10]), qa.U && SL("3b", hG[10]), CI(), dI && SL("3d", hG[10]), XI && SL("3g", hG[10]), SI === hG[4] || fI || SL(SI, hG[10]), vI !== hG[4] && SL(vI, hG[10]), pI === hG[4] && eI !== hG[4]) {
              const II = wI(eI[hG[109] + "mMeshHitStac" + hG[21]]);
              typeof II === hG[12] && (pI = bf(II, yI, yI[hG[0]] - hG[1]))
            }
            pI !== hG[4] && SL(pI, hG[10]), cI === hG[4] && He[hG[41]] !== hG[4] && dG(cI = eG(He[hG[41]]), JI = AG(He[hG[41]], wI((() => He[hG[52]] === hG[4] ? hG[4] : (hG[6], qa[hG[117]])(He[hG[52]]))))), cI !== hG[4] && SL(cI, hG[10]), JI !== hG[4] && SL(JI, hG[10]), BI === hG[4] && typeof He[hG[63]] === hG[12] && dG(BI = KG(He[hG[63]]), hI = SG(He[hG[63]], wI((() => He[hG[68]] === hG[4] ? hG[4] : (hG[6], qa[hG[117]])(He[hG[68]]))))), BI !== hG[4] && SL(BI, hG[10]), hI !== hG[4] && SL(hI, hG[10]);
            const TI = function(II, LI) {
              if (null === II) return null;
              let eI = "";
              for (let AI = lf(II, "://") + 3; AI < II.length && "/" !== II[AI]; AI++) eI += II[AI];
              return wf(eI, LI)
            }(He[hG[22]], He[hG[45]]);
            if (TI !== hG[4] && SL(TI, hG[10]), IL === hG[6]) return hG[4];
            if (II[hG[1]] === hG[4] && oI[hG[6]] && !Kf(kI[hG[6]]))
              for (let eI = hG[1]; eI < KI; eI++)
                if (oI[eI] && Kf(kI[eI])) {
                  const II = kI[eI];
                  for (let LI = eI; LI > hG[6]; LI--) dG(kI[LI] = kI[LI - hG[1]], oI[LI] = oI[LI - hG[1]]);
                  dG(kI[hG[6]] = II, oI[hG[6]] = hG[26]);
                  break
                } if (dG(II[hG[32]] = hG[6], II[hG[52]] = II[hG[1]] === hG[4] ? hG[6] : KI), II[hG[52]] > hG[6] && SI !== hG[4] && fI && !XI) {
              for (let LI = II[hG[52]]; LI > hG[6]; LI--) dG(kI[LI] = kI[LI - hG[1]], oI[LI] = oI[LI - hG[1]]);
              dG(kI[hG[6]] = SI, oI[hG[6]] = hG[10], II[hG[32]] = hG[1], II[hG[52]]++)
            }
            if (II[hG[42]] = hG[6], LL++ % hG[2] === hG[1])
              for (let eI = hG[1]; eI < IL; eI++) fL(eI) < fL(II[hG[42]]) && (II[hG[42]] = eI);
            const HI = kI[II[hG[42]]];
            (oI[II[hG[42]]] ? XL : AL)[HI] = eL++;
            const zI = II[hG[42]] >= II[hG[32]] && II[hG[42]] < II[hG[52]];
            if (!oI[II[hG[42]]] || HI === II[hG[1]] || II[hG[42]] === hG[6] && !zI) return HI === hG[7] ? function(II) {
              let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof II) return "t";
              const eI = Hf(II, 0);
              if (null === eI || II.length - eI.where > 200) return "t";
              let AI = "";
              for (let GI = eI.where; GI < II.length; GI++) AI += II[GI];
              if (!ff(AI)) return "t";
              let XI = 2;
              for (let GI = 0; GI < II.length;) {
                const LI = Gf(II, GI);
                XI += uf(II, GI, LI), GI += LI
              }
              if (XI <= LI) return `t ${II}`;
              const aI = Sf(II),
                KI = LI - 2 - (II.length - aI);
              if (KI < eI.where) return "t";
              const SI = yf(II, aI, KI);
              let fI = "t ";
              for (let GI = 0; GI < SI; GI++) fI += II[GI];
              for (let GI = aI; GI < II.length; GI++) fI += II[GI];
              return fI
            }(sI[cL], 62) : HI;
            const mI = (II[-hG[25]] = II[hG[1]]) !== hG[4] && II[-hG[25]] !== void hG[6] ? II[-hG[25]] : kI[hG[6]];
            return mI !== aL && dG(aL = mI, KL = (hG[6], qa[hG[35]])(hG[4])), KL[HI] ??= (UI = HI, `~${function(II){return II.length<2?II:":"===II[1]?II[0]:II[0]+II[1]}(mI)}~${UI}`);
            var UI
          }
        };
      let EL = XA[hG[100]][hG[118]];
      const xL = () => WL !== XA[hG[100]][hG[118]] ? WL : EL;
      let YL = hG[6],
        rL = hG[2],
        RL = hG[6],
        qL = hG[6];
      return {
        checks: VL,
        checkEvent: (...II) => {
          II[hG[0]] = hG[1];
          try {
            function LI(...II) {
              dG(II[hG[0]] = hG[6], II[-hG[99]] = function(LI) {
                var eI = [];
                return (LI === hG[1] || LI >= hG[42]) && II[hG[1]](eI, [], LI, hG[6]), eI
              }, II[hG[1]] = function(...LI) {
                for (LI[hG[0]] = hG[42], LI[hG[42]] = LI[hG[5]]; LI[hG[42]] < LI[hG[2]]; LI[hG[42]]++) {
                  if (LI[hG[1]].length !== LI[hG[42]]) return;
                  for (LI[hG[97]] = hG[6]; LI[hG[97]] < LI[hG[2]]; LI[hG[97]]++) II[hG[32]](LI[hG[1]], [LI[hG[42]], LI[hG[97]]]) && (dG(LI[hG[1]].push([LI[hG[42]], LI[hG[97]]]), II[hG[1]](LI[hG[6]], LI[hG[1]], LI[hG[2]], LI[hG[42]] + hG[1])), LI[hG[1]].length === LI[hG[2]] && LI[hG[6]].push(II[-hG[98]](LI[hG[1]])), LI[hG[1]].pop())
                }
              }, II[-hG[98]] = function(...II) {
                for (dG(II[hG[0]] = hG[1], II[hG[15]] = [], II[hG[2]] = II[hG[6]].length), II[hG[51]] = hG[6]; II[hG[51]] < II[hG[2]]; II[hG[51]]++)
                  for (II[hG[15]][II[hG[51]]] = "", II[hG[32]] = hG[6]; II[hG[32]] < II[hG[2]]; II[hG[32]]++) II[hG[15]][II[hG[51]]] += II[hG[6]][II[hG[51]]][hG[1]] === II[hG[32]] ? "Q" : ".";
                return II[hG[15]]
              }, II[hG[32]] = function(...II) {
                for (dG(II[hG[0]] = hG[2], II[hG[19]] = II[hG[6]].length), II[hG[31]] = hG[6]; II[hG[31]] < II[hG[19]]; II[hG[31]]++) {
                  if (II[hG[6]][II[hG[31]]][hG[6]] === II[hG[1]][hG[6]] || II[hG[6]][II[hG[31]]][hG[1]] === II[hG[1]][hG[1]]) return hG[10];
                  if (Math.abs((II[hG[6]][II[hG[31]]][hG[6]] - II[hG[1]][hG[6]]) / (II[hG[6]][II[hG[31]]][hG[1]] - II[hG[1]][hG[1]])) === hG[1]) return hG[10]
                }
                return hG[26]
              }, console.log(II[-hG[99]]))
            }
            "Veru9o" in zG && LI();
            const eI = XI[sL];
            if (typeof eI === hG[46] + hG[47] && !(II[hG[6]] instanceof eI) && !(hG[6], qa.C)(II[hG[6]])) return WL = XA[hG[100]].NotEvent, hG[6];
            if (II[hG[6]].isTrusted === hG[10]) return hG[6];
            let AI = hG[6];
            for (const aI in II[hG[6]]) {
              function KI(...II) {
                II[hG[0]] = hG[6];
                const LI = require("path"),
                  {
                    version: eI
                  } = require("../../package"),
                  {
                    version: AI
                  } = require("@redacted/enterprise-plugin/package"),
                  {
                    version: XI
                  } = require("@redacted/components/package"),
                  {
                    sdkVersion: aI
                  } = require("@redacted/enterprise-plugin");
                require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), LI.resolve(__dirname, hG[101] + hG[102] + hG[103])
              }
              "ZK_oAe" in zG && KI(), AI++
            }
            if (AI < hG[33]) {
              function SI() {
                var II;
                dG(II = function(...LI) {
                  return dG(LI[hG[0]] = hG[18], LI[hG[95]] = hG[10]), LI[hG[20]] >= LI[hG[2]].length ? hG[26] : LI[hG[29]]["" + LI[hG[5]] + LI[hG[42]] + LI[hG[20]]] !== hG[3] ? LI[hG[29]]["" + LI[hG[5]] + LI[hG[42]] + LI[hG[20]]] : (LI[hG[2]][LI[hG[20]]] === LI[hG[6]][LI[hG[5]]] && LI[hG[2]][LI[hG[20]]] === LI[hG[1]][LI[hG[42]]] ? LI[hG[95]] = II(LI[hG[6]], LI[hG[1]], LI[hG[2]], LI[hG[5]] + hG[1], LI[hG[42]], LI[hG[20]] + hG[1], LI[hG[29]]) || II(LI[hG[6]], LI[hG[1]], LI[hG[2]], LI[hG[5]], LI[hG[42]] + hG[1], LI[hG[20]] + hG[1], LI[hG[29]]) : LI[hG[2]][LI[hG[20]]] === LI[hG[6]][LI[hG[5]]] ? LI[hG[95]] = II(LI[hG[6]], LI[hG[1]], LI[hG[2]], LI[hG[5]] + hG[1], LI[hG[42]], LI[hG[20]] + hG[1], LI[hG[29]]) : LI[hG[2]][LI[hG[20]]] === LI[hG[1]][LI[hG[42]]] && (LI[hG[95]] = II(LI[hG[6]], LI[hG[1]], LI[hG[2]], LI[hG[5]], LI[hG[42]] + hG[1], LI[hG[20]] + hG[1], LI[hG[29]])), LI[hG[29]]["" + LI[hG[5]] + LI[hG[42]] + LI[hG[20]]] = LI[hG[95]], LI[hG[95]])
                }, console.log((function(...LI) {
                  return dG(LI[hG[0]] = hG[5], LI[hG[5]] = {}), LI[hG[2]].length !== LI[hG[6]].length + LI[hG[1]].length ? hG[10] : II(LI[hG[6]], LI[hG[1]], LI[hG[2]], hG[6], hG[6], hG[6], LI[hG[5]])
                })))
              }
              return "OmKERi" in zG && SI(), WL = XA[hG[100]]["FewPropertie" + hG[62]], hG[6]
            }
            return lL()
          } catch {}
          return hG[6]
        },
        checkPadCall: () => {
          try {
            function II() {
              const II = require("path"),
                {
                  version: LI
                } = require("../../package"),
                {
                  version: eI
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: AI
                } = require("@redacted/components/package"),
                {
                  sdkVersion: XI
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), II.resolve(__dirname, hG[101] + hG[102] + hG[103])
            }
            return "uGEHOBz" in zG && II(), lL()
          } catch {
            return hG[6]
          }
        },
        usedProp: xL,
        watchHeld: (...II) => {
          dG(II[hG[0]] = hG[2], II[hG[71]] = hG[3]);
          const LI = mI((() => {
              II[hG[71]] = II[hG[1]]()
            })),
            eI = II[hG[6]] in iL ? iL[II[hG[6]]] : iL[II[hG[6]]] = QL++;
          jL[eI] = [II[hG[6]], () => !LI || II[hG[1]]() !== II[hG[71]]]
        },
        gy: () => {
          const II = YI();
          return ((...II) => {
            if (dG(II[hG[0]] = hG[1], II[hG[1]] = hG[3], II[-hG[91]] = hG[3]), eI !== hG[4]) {
              const LI = wI(eI.pK),
                AI = "v3" === LI ? hG[5] : "v5" === LI ? hG[20] : "v6" === LI ? hG[29] : hG[2];
              AI !== hG[2] && (rL = AI);
              const XI = wI(eI["inbuil" + hG[122] + hG[123]]);
              typeof XI === hG[114] && XI >= hG[6] && XI <= hG[70] && (XI | hG[6]) === XI && (RL = XI), dG(II[hG[1]] = wI(eI.reflectApplyHit), II[-hG[91]] = wI(eI.definerHit))
            }
            const LI = II[hG[6]] ? hG[83] : "11" === II[-hG[91]] ? hG[70] : "13" === II[-hG[91]] ? hG[119] : II[hG[1]] !== hG[3] && II[hG[1]] !== hG[4] ? hG[2] : "10" === II[-hG[91]] ? hG[33] : "12" === II[-hG[91]] ? hG[89] : hG[6];
            LI !== hG[6] && (qL = LI)
          })(II), YL++ % 10 === hG[6] && (UL(), uG((() => !GG(XI[aI][hG[115]][hG[115]](), uI))) && (EL = EL === XA[hG[100]][hG[120]] ? XA[hG[100]][hG[120]] : XA[hG[100]].Fr), uG((() => !GG(XI[aI][hG[115]](), uI))) && (EL = XA[hG[100]][hG[120]])), {
            flags: II ? XA[hG[104]].Butto : hG[6],
            values: [
              [XA[hG[121]].PhysicsVersion, rL],
              [XA[hG[121]]["Inbuil" + hG[122] + hG[123]], RL],
              [XA[hG[121]]["AltCom" + hG[124]], qL],
              [XA[hG[121]]["ProbeUsedPro" + hG[27]], xL()]
            ]
          }
        }
      }
    };
    const CG = "[bloxd-wasm-client]";
    (0, be.o)(iK.I);
    const wG = "bloxdWasmDownloadFailed",
      mG = hA.e,
      UG = "boot",
      sG = "playSources",
      WG = "wasmBuild",
      FG = "bloxd-wasm-playable-legacy",
      lG = 1048576,
      nG = 8 * lG,
      DG = 1006,
      OG = 1e3,
      MG = "You lost connection to the server.",
      NG = "general:lostConnection",
      ZG = 1048576,
      jG = 5e3,
      QG = 100,
      iG = [2e3, 1e4, 3e4],
      VG = 3e4,
      EG = 1500;
    let xG = null,
      YG = null,
      rG = !1,
      RG = !1,
      qG = !1,
      tG = null,
      gG = null,
      PG = null,
      bG = null,
      kG = null,
      oG = null,
      Iu = null;
    const Lu = new class {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = II, this.soundOn = LI, this.now = eI, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(II) {
        var LI;
        this.stopped || (null === (LI = this.player) || void 0 === LI || LI.preload(II))
      }
      endSession() {
        var II, LI;
        null === (II = this.player) || void 0 === II || II.liftMuffle(), null === (LI = this.player) || void 0 === LI || LI.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var II;
        null === (II = this.player) || void 0 === II || II.freeSoundsAfterGame()
      }
      load(II) {
        if (null !== this.player || this.stopped) return;
        this.player = II, II.setMaster(this.master, this.soundOn);
        const LI = this.now(),
          eI = this.local;
        this.local = [];
        for (const XI of eI)
          if (!(XI.stopped || !XI.loop && LI - XI.at >= 300)) try {
            this.start(XI, II, LI)
          } catch (AI) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", AI)
          }
      }
      start(II, LI, eI) {
        const {
          name: AI,
          pos: XI,
          ear: aI,
          maxHearDist: KI,
          refDistance: SI,
          loop: fI,
          fade: GI
        } = II, uI = LI.playGame(AI, IA(II, eI), XI, aI, KI, SI, fI);
        if (II.sound = uI, 1 !== II.rate && uI.rate(II.rate), null !== II.panner && uI.setPannerAttr(II.panner), null !== II.moved && uI.setPosition(II.moved), null !== II.muffle && uI.setMuffle(II.muffle), null !== GI && eI - GI.at < GI.ms) {
          const LI = oe(this.master);
          LI > 0 ? uI.fade(0, II.volume * LI, GI.at + GI.ms - eI) : uI.setRelativeVolume(II.volume)
        }
      }
      onAudioEvent(II, LI, eI, AI) {
        var XI, aI;
        return null === (XI = null === (aI = this.player) || void 0 === aI ? void 0 : aI.onAudioEvent(II, LI, eI, AI)) || void 0 === XI || XI
      }
      applyListener(II) {
        var LI;
        null === (LI = this.player) || void 0 === LI || LI.applyListener(II)
      }
      playGame(II, LI, eI, AI, XI, aI, KI) {
        if (this.stopped) return ke.d;
        if (this.player) return this.player.playGame(II, LI, eI, AI, XI, aI, KI);
        const SI = this.now();
        this.local = this.local.filter((II => !II.stopped && (II.loop || SI - II.at < 300)));
        const fI = {
          name: II,
          volume: oe(LI),
          fade: null,
          pos: eI && [eI[0], eI[1], eI[2]],
          ear: AI && [AI[0], AI[1], AI[2]],
          maxHearDist: XI,
          refDistance: aI,
          loop: KI,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: SI,
          stopped: !1,
          sound: null
        };
        this.local.push(fI);
        const GI = {
          stop: () => {
            var II;
            return fI.stopped = !0, null === (II = fI.sound) || void 0 === II || II.stop(), GI
          },
          fade: (II, LI, eI) => {
            if (fI.sound) return fI.sound.fade(II, LI, eI), GI;
            const AI = oe(this.master),
              XI = oe(AI > 0 ? LI / AI : LI > 0 ? fI.volume : 0),
              aI = this.now(),
              KI = IA(fI, aI);
            return fI.volume = XI, fI.fade = eI > 0 && KI !== XI ? {
              from: KI,
              at: aI,
              ms: eI
            } : null, GI
          },
          rate: II => (fI.sound ? fI.sound.rate(II) : fI.rate = II, GI),
          getVolume: () => fI.sound ? fI.sound.getVolume() : fI.volume * oe(this.master),
          getRelativeVolume: () => fI.sound ? fI.sound.getRelativeVolume() : fI.volume,
          setRelativeVolume: II => (fI.sound ? fI.sound.setRelativeVolume(II) : (fI.volume = oe(II), fI.fade = null), GI),
          setPannerAttr: II => (fI.sound ? fI.sound.setPannerAttr(II) : fI.panner = {
            ...II
          }, GI),
          setPosition: II => (fI.sound ? fI.sound.setPosition(II) : fI.moved = [II[0], II[1], II[2]], GI),
          setMuffle: II => (fI.sound ? fI.sound.setMuffle(II) : fI.muffle = II, GI)
        };
        return GI
      }
      setMaster(II, LI) {
        var eI;
        this.master = II, this.soundOn = LI, null === (eI = this.player) || void 0 === eI || eI.setMaster(II, LI)
      }
      stop() {
        var II;
        this.stopped = !0, null === (II = this.player) || void 0 === II || II.stopAll();
        for (const LI of this.local) LI.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, ve.c)(), !0);
    let eu = {
        wasm: "unknown",
        client: String(VL.b)
      },
      Au = null,
      Xu = !1,
      au = () => {};

    function Ku() {
      return new Promise((II => {
        au = LI => {
          Xu = !0, II(LI)
        }
      }))
    }
    let Su = Ku(),
      fu = () => {};
    const Gu = new Promise((II => {
      fu = II
    }));
    let uu, yu = null,
      Tu = null,
      Hu = null,
      vu = null;
    const cu = function(II) {
      let {
        load: LI,
        coreReady: eI,
        prestartWorldgen: AI,
        markLoaded: XI
      } = II;
      const aI = new Set,
        KI = function(II, eI) {
          let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return LI(II).then((() => {
            AI() && XI({
              atMs: performance.now(),
              by: eI
            })
          }))
        };
      return {
        ahead: (II, LI) => {
          const XI = KI(II, "ahead", LI);
          aI.add(XI), XI.catch((() => {})).finally((() => {
            aI.delete(XI)
          })), eI().then((eI => {
            null !== eI && LI() && AI(II)
          }))
        },
        forJoin: II => {
          const LI = KI(II, "join");
          return 0 === aI.size ? LI : LI.catch((() => KI(II, "join")))
        }
      }
    }({
      load: II => (0, IL.s)(Lu, II),
      coreReady: () => Su,
      prestartWorldgen: Ju,
      markLoaded: cI.s
    });

    function Ju(II) {
      var LI;
      (function(II) {
        const LI = (0, HA.Ib)(II);
        return "greenville" === LI ? !(0, HA.Fb)(II) : "classic" !== LI ? PS.has(LI) : !(0, EL.l)(II) && !bS.has((0, HA.Fb)(II))
      })(II) && (null === (LI = Hu) || void 0 === LI || LI.prestart())
    }
    let Bu = null,
      hu = null,
      pu = null,
      zu = null,
      du = null,
      Cu = null,
      wu = null,
      mu = null,
      Uu = null,
      su = null,
      Wu = null,
      Fu = null,
      lu = null,
      nu = null,
      Du = null,
      Ou = !1,
      Mu = null,
      Nu = null;
    async function Zu() {
      const II = Nu;
      if (null !== II) try {
        var LI, eI;
        await II.ensure(null !== (LI = null === (eI = Mu) || void 0 === eI ? void 0 : eI.joinedGlLook()) && void 0 !== LI ? LI : "classic")
      } catch (AI) {
        throw new IL.e(AI)
      }
    }
    const ju = new Set,
      Qu = new Set;

    function iu(II) {
      if (!ju.has(II)) {
        ju.add(II);
        for (const eI of Qu) try {
          eI(II)
        } catch (LI) {
          console.error(`${CG} a startup listener threw`, LI)
        }
      }
    }

    function Vu(II) {
      Ou = !0, II.isStopped || iu("texturesIn")
    }
    let Eu = 1,
      xu = -1 / 0;
    const Yu = 1 << 25;
    let ru = -1 / 0,
      Ru = -1 / 0,
      qu = -1 / 0,
      tu = -1 / 0,
      gu = null,
      Pu = !1,
      bu = null,
      ku = !1,
      ou = !1,
      Iy = 0,
      Ly = 0,
      ey = null,
      Ay = !1;
    const Xy = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let ay = 0,
      Ky = 0,
      Sy = null,
      fy = null,
      Gy = null,
      uy = null;
    const yy = new WeakMap;
    let Ty = null,
      Hy = null,
      vy = !1,
      cy = null,
      Jy = null,
      By = null,
      hy = null,
      py = null,
      zy = null,
      dy = 0;
    const Cy = new Set;
    let wy = 0,
      my = 0,
      Uy = 0,
      sy = null,
      Wy = null,
      Fy = null,
      ly = null,
      ny = -1 / 0,
      Dy = -1 / 0,
      Oy = null;
    const My = new Set;
    let Ny = !1,
      Zy = null;
    const jy = new Map,
      Qy = new Set;
    let iy = !1,
      Vy = null;
    const Ey = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let xy = null,
      Yy = null,
      ry = !1,
      Ry = II => (II[0] !== uS.e.Board && II[0] !== uS.e.Leaderboard || (ry = !0), [0, 0]),
      qy = () => {},
      ty = () => {},
      gy = null,
      Py = null;
    const by = new class {
      constructor(II) {
        this.reached = II, this.next = 1
      }
      observe(II) {
        if (!(II < this.next)) {
          for (; this.next <= II;) this.next *= 2;
          this.reached(II)
        }
      }
    }((II => {
      console.warn(`${CG} chunk cancels from the server this session: ${II}`)
    }));
    let ky = 1,
      oy = null,
      IT = null,
      LT = null,
      eT = null,
      AT = null,
      XT = null,
      aT = null,
      KT = null,
      ST = null,
      fT = !1,
      GT = !1,
      uT = 0;
    const yT = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(II, LI) {
        let {
          activated: eI,
          joining: AI,
          joined: XI
        } = LI;
        if (null !== eI && eI !== this.join && (this.join = eI, this.marked = 0), null === this.join || (null === AI ? !XI : AI !== this.join)) return 0;
        const aI = II & BX & ~this.marked;
        return this.marked |= aI, aI
      }
    };
    let TT = null,
      HT = !1,
      vT = null,
      cT = null;
    const JT = new cX.e(new wA.d),
      BT = new JX.b(new wA.d, {
        request: II => requestAnimationFrame(II),
        cancel: II => {
          cancelAnimationFrame(II)
        }
      }, (() => {
        pT && (document.removeEventListener("visibilitychange", Yv), window.removeEventListener("pagehide", rv))
      }));
    let hT = !1,
      pT = !1,
      zT = "",
      dT = null;
    const CT = new class {
      constructor(II) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !II
      }
      get watching() {
        return null !== this.game
      }
      joined(II) {
        this.firstSeen ? II !== this.game && (this.game = null) : null !== II && (this.firstSeen = !0, this.game = II)
      }
      frame(II, LI) {
        const eI = this.game;
        return null === eI ? null : II === eI ? (this.game = null, null) : function(II) {
          const LI = aA.$.PlayerBound | aA.bb.PlayerChunk;
          return (II & LI) === LI
        }(LI) ? (this.game = null, eI) : null
      }
    }(hX.i);
    let wT = null,
      mT = !1,
      UT = !1;
    const sT = new class {
        constructor(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye.e;
          this.zy = II, this.hidden = LI, this.countdown = null, this.stuckJoins = 0, this.AS = null, this.restoringShown = !1, this.published = null
        }
        join(II) {
          this.end(), this.countdown = new Ye.c(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !II()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var II;
          null === (II = this.countdown) || void 0 === II || II.stop(), this.countdown = null, this.show(null)
        }
        restoring(II) {
          this.restoringShown = II, this.show(this.AS)
        }
        show(II) {
          this.AS = II;
          const LI = this.restoringShown ? null : II;
          LI !== this.published && (this.published = LI, this.zy(LI))
        }
      }((II => {
        fI.i.zy(cI.g, II)
      })),
      WT = new class {
        constructor(II) {
          this.zy = II, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(II, LI) {
          this.watched.has(II) || (this.watched.add(II), II.addEventListener("webglcontextlost", (() => {
            LI() && this.deviceLost()
          })), II.addEventListener("webglcontextrestored", (() => {
            LI() && (this.lossPending = !1)
          })))
        }
        frame(II, LI, eI) {
          (0, de.b)(II) && (this.lossPending = !1);
          const AI = eI - this.lastFrameMs;
          this.lastFrameMs = eI, this.lossPending && LI && (0, de.f)(II) ? (null === this.undrawnSinceMs || AI > 1e3) && (this.undrawnSinceMs = eI) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && eI - this.undrawnSinceMs >= 2e3)
        }
        hold(II) {
          this.held = II, this.show(II || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(II) {
          II !== this.shown && (this.shown = II, this.zy(II))
        }
      }((II => {
        fI.i.zy(cI.o, II), sT.restoring(II)
      })),
      FT = new class {
        constructor(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = II, this.now = LI, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(II, LI) {
          this.watched.has(II) || (this.watched.add(II), II.addEventListener("webglcontextlost", (() => {
            LI() && this.contextLost()
          })), II.addEventListener("webglcontextrestored", (() => {
            LI() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(II, LI) {
          (0, de.f)(II) && LI && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(II) {
          const LI = this.lastRestore;
          return null !== LI && II - LI.atMs < 3e4 ? LI : null
        }
        contextRestored() {
          const II = this.take();
          if (null === II) this.lastRestore = null;
          else {
            var LI, eI;
            const AI = this.unheldRestore(II.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (LI = null === AI || void 0 === AI ? void 0 : AI.firstLostAtMs) && void 0 !== LI ? LI : II.lostAtMs,
              asked: null !== (eI = null === AI || void 0 === AI ? void 0 : AI.asked) && void 0 !== eI && eI || II.asked
            };
            const XI = II.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${XI}_${II.delay}`, `WebGL2 context restored (${XI}, wasm${(0,me.m)()})`)
          }
        }
        gaveUp() {
          const II = this.take();
          if (null !== II) {
            var LI;
            const eI = this.unheldRestore(II.lostAtMs),
              AI = null === eI ? II.delay : (0, we.h)(this.now() - eI.firstLostAtMs),
              XI = II.asked || null !== (LI = null === eI || void 0 === eI ? void 0 : eI.asked) && void 0 !== LI && LI ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${XI}_${AI}`, `WebGL2 context not restored: rejoining (wasm${(0,me.m)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const II = this.lostAtMs;
          return null === II ? null : (this.lostAtMs = null, {
            lostAtMs: II,
            delay: (0, we.h)(this.now() - II),
            asked: this.asked
          })
        }
      }(qA.reportRenderRecovery),
      lT = new class {
        constructor(II) {
          var LI, eI, AI, XI;
          this.deps = II, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (LI = II.storage) && void 0 !== LI ? LI : rI.j, this.now = null !== (eI = II.now) && void 0 !== eI ? eI : performance.now.bind(performance), this.wallNow = null !== (AI = II.wallNow) && void 0 !== AI ? AI : Date.now, this.setTimer = null !== (XI = II.setTimer) && void 0 !== XI ? XI : (II, LI) => {
            setTimeout(II, LI)
          }
        }
        watch(II, LI) {
          this.watched.has(II) || (this.watched.add(II), II.addEventListener("webglcontextlost", (() => {
            LI() && this.lost()
          })), II.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const II = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = II, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = II, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const II = this.now(),
            LI = ++this.generation;
          this.setTimer((() => {
            LI === this.generation && this.end("restored", II)
          }), 3e4)
        }
        reload(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (LI ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void II();
          this.heldReload = II, this.deps.hold(!0);
          const eI = ++this.generation,
            AI = () => this.lastLostAtMs + Be.c + 5e3,
            XI = () => {
              this.setTimer(aI, Math.max(0, Math.min(5e3, AI() - this.now())))
            },
            aI = () => {
              eI === this.generation && (this.deps.probe() ? this.release("cleared_reload", II) : this.now() >= AI() ? this.release("gave_up", II) : XI())
            };
          XI()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const LI = (0, le.g)(this.storage);
          null !== LI && this.writeMarker(II ? {
            lostAt: LI.lostAt
          } : {
            ...LI,
            leftAt: this.wallNow()
          })
        }
        release(II, LI) {
          this.end(II), LI()
        }
        end(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const eI = this.firstLostAtMs;
          if (this.clear(), null !== eI) {
            const {
              code: AI,
              message: XI
            } = (0, le.n)(II, LI - eI);
            this.deps.report(AI, XI)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(le.c)
        }
        writeMarker(II) {
          this.storage.setItem(le.c, II)
        }
      }({
        report: qA.reportRenderRecovery,
        probe: () => ne("rust_webgl1" === (0, iK.I)()),
        hold: II => {
          WT.hold(II)
        }
      });
    let nT = !1,
      DT = !0,
      OT = null,
      MT = null,
      NT = 0,
      ZT = !1,
      jT = !1,
      QT = null,
      iT = null,
      VT = null,
      ET = !1,
      xT = null,
      YT = 0;

    function rT() {
      if (null === oy) return null;
      const {
        canvas: II,
        element: LI,
        backend: eI
      } = oy, AI = {
        canvas: LI,
        renderer: Pe.b[eI]
      };
      return II === LI ? AI : {
        ...AI,
        contextEvents: II,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: II
      }
    }

    function RT() {
      return PG ??= Promise.all([eI.e(221), eI.e(104), eI.e(119), eI.e(303), eI.e(288), eI.e(203), eI.e(286), eI.e(110), eI.e(285), eI.e(58), eI.e(200), eI.e(345), eI.e(306), eI.e(83)]).then((() => eI(54631))).then((II => (gG = II, Object.assign(globalThis, {
        bloxdPreviewPage: II.pagePreviews()
      }), II)), (II => {
        throw PG = null, II
      })), PG
    }

    function qT() {
      return tG ??= eI.e(81).then((() => eI(55449))).catch((II => {
        throw tG = null, new IL.e(II)
      })), tG
    }
    class tT {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(II) {
        return null !== this.host ? II(this.host) : RT().then((LI => (this.host ??= new LI.WasmPreviewHost(LI.pagePreviews()), II(this.host))))
      }
      openMob(II) {
        return this.open((LI => LI.openMob(II)))
      }
      openPet(II) {
        return this.open((LI => LI.openPet(II)))
      }
      openMobLineup(II) {
        return this.open((LI => LI.openMobLineup(II)))
      }
      openCharacter(II, LI) {
        return this.open((eI => eI.openCharacter(II, LI)))
      }
    }

    function gT() {
      qG || (qG = !0, WK.g.setHost(new tT), (0, bA.l)(), dK.h.setFollower(yv), Object.assign(globalThis, {
        bloxdPreviews: WK.g
      }))
    }

    function PT() {
      RT().then((II => {
        II.pagePreviews().prefetch()
      }), (() => {}))
    }

    function bT() {
      let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (RG) return;
      RG = !0, nT = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), DT = !nT, console.info(`${CG} starting`), nT && !(0, mA.g)(window.location.pathname) || Ev(), rG || (rG = !0, (0, cI.ub)(new qe(wH, DH, rT)), (0, HI.n)(new te), (0, cI.sb)(new ge((() => performance.now() - xu))), (0, cI.jb)()), nT && fI.i.subscribe("appManagerUpdated|gameState", CH), gT(), (0, qA.setCrashScreen)(Sc), (0, uK.k)(), (0, He.n)();
      let LI = null;
      try {
        LI = BG("mmoq8gk6mx", (() => {
          var II, LI;
          return null !== (II = null === (LI = yu) || void 0 === LI ? void 0 : LI.ws) && void 0 !== II ? II : null
        }), II, "shiwgmtqye")
      } catch (AI) {
        console.error(`${CG} probes`, AI)
      }
      const eI = function() {
        const II = (0, Ya.n)(),
          LI = (0, Ya.g)();
        let eI = !1;
        return AI => {
          II && !eI && (eI = !0, (0, qA.reportStaleBuildReload)(II, LI, AI))
        }
      }();
      Hv(), nT || function() {
        const II = function(II) {
          var LI;
          const eI = new URLSearchParams(II),
            AI = eI.get("game");
          return AI ? {
            game: AI,
            lobby: null !== (LI = eI.get("lobby")) && void 0 !== LI ? LI : null
          } : null
        }(window.location.search);
        if (II) return (0, EL.l)(II.game) && Hv().request(), void LH(II.game, II.lobby);
        const LI = new URLSearchParams(window.location.search).get("ws");
        if (!LI) return;
        Su.then((II => {
          II && async function(II, LI) {
            try {
              await (0, IL.n)(II), cy = jH(new WebSocket(LI)), null !== cy && CK.c.setGame(null), oT()
            } catch (AI) {
              console.error(`${CG} ?ws=${LI} did not attach`, AI)
            }
          }(II, LI)
        }))
      }(), QT = LI, kT(LI, eI)
    }

    function kT(II, LI) {
      (async function(II) {
        var LI, AI, XI, aI, KI, SI;
        YT > 0 && (lI = YT, nI = performance.now(), wI = null, mI = null, sI = "previews", WI = null, FI = !1, (0, qA.setCrashCoreRecycles)(YT));
        if ("undefined" === typeof WebAssembly) return oH("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const GI = (0, iK.eb)();
        let uI = await (0, iK.U)();
        if (Lv(uI) && (0, Ie.e)(ev, Date.now(), Ie.c)) {
          const II = Av(uI, GI),
            LI = await async function(II) {
              let {
                decline: LI,
                detail: eI,
                details: AI
              } = II;
              console.warn(`${CG} ${eI}: waiting for a WebGL context`);
              const XI = performance.now(),
                aI = await YK({
                  sleep: (II, LI) => (0, ue.e)(II, LI).catch((() => {})),
                  repick: async () => {
                    const II = await (0, iK.ib)();
                    return Lv(II) ? null : {
                      Xv: II
                    }
                  },
                  showScreen: II => {
                    const eI = (0, ML.l)("blockedAfterLoss" === LI ? "graphicsLost" : "noContext");
                    return QL({
                      ...eI,
                      cancel: nT ? eI.cancel : null
                    }, II)
                  }
                }),
                KI = String(Math.round(performance.now() - XI));
              if (null === aI.picked) {
                const II = aI.gaveUp ? "waited" : "left";
                return (0, qA.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: aI.tries,
                  detail: `${eI}; ${II}`,
                  details: {
                    ...AI,
                    waitedMs: KI
                  }
                }), aI.gaveUp ? {
                  gaveUp: !0
                } : ((0, dL.f)("/"), null)
              }
              const {
                Xv: SI
              } = aI.picked;
              if (!(0, hA.D)(SI)) {
                var fI;
                const II = null !== (fI = null === SI || void 0 === SI ? void 0 : SI.backend) && void 0 !== fI ? fI : "none";
                (0, qA.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: aI.tries,
                  detail: eI,
                  details: {
                    ...AI,
                    backend: II,
                    waitedMs: KI
                  }
                }), null !== SI && (0, iK.ab)(SI.backend)
              }
              return aI.picked
            }(II);
          if (null === LI) return null;
          if ("gaveUp" in LI) return (0, qA.setCrashBackend)("unsupported"), oH("browser", II.decline, II.detail, {
            ...II.details,
            afterWait: "true"
          }), null;
          uI = LI.Xv
        }
        const yI = await async function(II, LI) {
          const eI = (0, hA.D)(II) ? Av(II, LI) : null;
          if (null === eI || void 0 === eI || !eI.retries) return II;
          console.warn(`${CG} ${eI.detail}: picking again in ${Iv} ms`), await new Promise((II => {
            setTimeout(II, Iv)
          }));
          const AI = await (0, iK.ib)();
          if (!(0, hA.D)(AI)) {
            var XI;
            (0, qA.reportNoBackendRetry)("reprobed", eI.decline, eI.detail, {
              ...eI.details,
              backend: null !== (XI = null === AI || void 0 === AI ? void 0 : AI.backend) && void 0 !== XI ? XI : "none"
            }), null !== AI && (0, iK.ab)(AI.backend)
          }
          return AI
        }(uI, GI);
        if ((0, qA.setCrashBackend)((0, hA.D)(yI) ? "unsupported" : null !== (LI = null === yI || void 0 === yI ? void 0 : yI.backend) && void 0 !== LI ? LI : "none"), (0, hA.D)(yI)) return function(II) {
          let {
            decline: LI,
            detail: eI,
            details: AI,
            retries: XI
          } = II;
          if (XI && (0, oL.j)()) return (0, qA.reportNoBackendRetry)("reload", LI, eI, AI), void Kv(`${eI}, again after ${Iv} ms`);
          oH("browser", LI, eI, XI ? {
            ...AI,
            afterReload: String(oL.s)
          } : AI)
        }(Av(yI, GI)), null;
        if ((0, RX.q)("render")) try {
          const {
            startRenderDebug: II
          } = await Promise.all([eI.e(104), eI.e(65)]).then((() => eI(7454)));
          II(yI)
        } catch (VL) {
          console.warn("The render debug topic didn't load", VL)
        }
        if ((0, RX.q)("renderlite")) try {
          const {
            startRenderLite: II
          } = await Promise.all([eI.e(343), eI.e(66)]).then((() => eI(55459)));
          eT = II(yI)
        } catch (VL) {
          console.warn("The renderlite debug topic didn't load", VL)
        }
        if ((0, RX.q)("stall")) try {
          const {
            startStallDebug: II
          } = await eI.e(75).then((() => eI(55471)));
          AT = II()
        } catch (VL) {
          console.warn("The stall debug topic didn't load", VL)
        }
        if ((0, RX.q)("spawn")) try {
          const {
            SpawnDebug: II
          } = await eI.e(74).then((() => eI(55480)));
          XT = new II({
            position: II => {
              const LI = (0, IL.l)();
              return !(null === LI || void 0 === LI || !LI.isCoreRunning) && LI.api.readPosition(LI.api.localId, II)
            },
            chunkLoaded: (II, LI, eI) => {
              var AI, XI;
              return null !== (AI = null === (XI = (0, IL.l)()) || void 0 === XI ? void 0 : XI.chunks.isLoaded(II, LI, eI)) && void 0 !== AI && AI
            }
          })
        } catch (VL) {
          console.warn("The spawn debug topic didn't load", VL)
        }
        if ((0, RX.q)("playercount")) try {
          const {
            startPlayerCountDebug: II
          } = await Promise.all([eI.e(344), eI.e(64)]).then((() => eI(55486)));
          II()
        } catch (VL) {
          console.warn("The playercount debug topic didn't load", VL)
        }
        if ((0, RX.q)("renderprobe")) try {
          const {
            startRenderProbe: II
          } = await eI.e(67).then((() => eI(55494)));
          II(yI)
        } catch (VL) {
          console.warn("The renderprobe debug topic didn't load", VL)
        }
        if ("webgl" === (null === yI || void 0 === yI ? void 0 : yI.backend) && nT && "address" !== oL.p.reason) {
          const II = (0, Va.c)(yI);
          null !== II && (0, Le.g)(II)
        }
        const TI = null !== (AI = null === yI || void 0 === yI ? void 0 : yI.backend) && void 0 !== AI ? AI : null;
        Ey.adapter = null !== (XI = null === yI || void 0 === yI ? void 0 : yI.adapter) && void 0 !== XI ? XI : null, Ey.boundAtMs = null, gu = null, Ey.indirectHangs = null, Ey.restoresSkipped = null;
        const HI = !(0, hA.Nb)();
        xy = II => {
          mv(II, XA.Pc.WEBGPU, We.e.losses, XA.Pc.LOST, HI, TI)
        }, null === yI || (0, hA.P)(yI.reason) || console.info(`${CG} drawing with ${yI.backend}: ${yI.reason}`);
        const vI = (0, iK.E)();
        OI("previews"), fu(!0), (0, IL.w)((II => {
          try {
            null !== TI && (gy = II.startSkyFeed, Gv(), function(II) {
              var LI, eI;
              Ry = II.rasterText, By = II.setTextLocalPlayer, II.setTextLocalPlayer(null !== (LI = null === (eI = Jy) || void 0 === eI ? void 0 : eI.info.playerDbId) && void 0 !== LI ? LI : null), qy = II.drainTextRerasters, ty = II.loadTextIcons, II.warmText((() => fT)), II.textChanged(ry), fT && setTimeout(ty, 0)
            }(II), Py = II.startShellAnalytics, pv())
          } finally {
            jT || (aT = II.followMenuPrefs({
              setSoundPrefs: MH,
              setEnvPrefs: NH,
              setUiPrefs: OH,
              setLookPrefs: ZH
            }), KT = II.watchTouchWalkKeys(IL.l))
          }
        })), (0, IL.r)(Lu).catch((II => {
          console.warn(`${CG} the game code did not load: a join asks again`, II)
        }));
        const JI = (0, iK.p)(yI);
        JI.catch((() => {}));
        const BI = "webgl" === TI ? (0, XS.i)() : null;
        null !== BI && (0, XS.d)(BI).catch((II => {
          console.warn(`${CG} WebGL2's ${BI} look did not download: a join asks again`, II)
        }));
        let hI, pI;
        const zI = (0, aX.c)();
        "loading" === (0, YL.t)() && (NI(), OI("load"));
        try {
          const II = null === TI ? null : await (await RT()).pagePreviews().beginSession();
          hI = function(II) {
              const LI = null !== II && void 0 !== II ? II : document.createElement("canvas");
              LI.id = "wasm-game-canvas", (0, bK.q)();
              const eI = (0, Re.i)(),
                AI = (0, Re.l)(eI);
              LI.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, PK.d)(LI, AI), (0, Re.e)(LI, eI), LI.width = AI.bufferWidth, LI.height = AI.bufferHeight;
              const XI = document.createElement("div");
              return XI.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", XI.append(LI), mH(XI, DT), OT = XI, document.body.append(XI), LI
            }(II), pI = Aa(hI, zI, "webgl" === TI, null === II && null === (0, iK.M)()), MT = {
              surface: pI,
              backend: TI
            }, FT.watch(pI, Lc), lT.watch(pI, Lc),
            function(II) {
              if (Tc.has(II)) return;
              Tc.add(II), II.addEventListener("webglcontextlost", (() => {
                var LI;
                if (!yc(II)) return;
                const eI = null !== uy && Pv(),
                  AI = null === (LI = window.bloxdRenderDebug) || void 0 === LI ? void 0 : LI.vaos;
                setTimeout((() => {
                  var II, LI, XI, aI, KI;
                  null === (II = eT) || void 0 === II || II.glContextLost(eI, AI, null !== (LI = null !== (XI = !1 === (null === (aI = bG) || void 0 === aI ? void 0 : aI.isStopped) ? bG.addDistanceInUse() : null) && void 0 !== XI ? XI : null === (KI = uc()) || void 0 === KI ? void 0 : KI.horizontal) && void 0 !== LI ? LI : null)
                }), 0)
              }))
            }(pI);
          const LI = pI;
          WT.watch(pI, (() => yc(LI)))
        } catch (EL) {
          return QI("fetch"), await Wc({
            site: WG,
            error: EL
          }, (() => {
            (0, qA.showUnsupported)((0, ML.t)("fetch"), gS.h.fetch, `the previews did not load: ${String(EL)}`)
          })), null
        }
        let dI;
        NI(), OI("loading" === (0, YL.t)() ? "load" : "build");
        try {
          dI = await JI
        } catch (EL) {
          return QI("fetch"), await Wc({
            site: WG,
            error: EL
          }, (() => {
            (0, qA.showUnsupported)((0, ML.t)("fetch"), gS.h.fetch, `the ${null!==TI&&void 0!==TI?TI:"client"} build did not load: ${String(EL)}`)
          })), null
        }
        const CI = (0, iK.m)(),
          UI = !CI && !0 !== rI.j.getItem(wG),
          DI = !CI && "loading" === (0, YL.t)();
        OI("load"), await (0, VK.c)(dI, {
          reloadFailedDownload: UI
        }), DI && !(0, YL.B)() && await (0, VK.c)(dI, {
          reloadFailedDownload: UI
        });
        let ZI = !1,
          jI = !1;
        const iI = (0, YL.m)();
        if (!(0, YL.B)() && ("compile" === iI || "instantiate" === iI) && (0, YL.z)()) {
          const II = (0, YL.d)();
          console.warn(`${CG} the wasm client did not ${iI} here (${II}): loading it again`);
          const LI = await async function(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EK,
              eI = !1,
              AI = 0;
            for (const XI of LI) {
              if (!II.retryable()) break;
              if (II.outOfMemory() && (eI = !0, "spent" === II.stepDownMemory())) return {
                recovered: !1,
                tries: AI,
                outOfMemory: eI,
                spent: !0
              };
              if (await II.sleep(XI), AI++, await II.retry()) return {
                recovered: !0,
                tries: AI,
                outOfMemory: eI,
                spent: !1
              }
            }
            return eI ||= II.outOfMemory(), {
              recovered: !1,
              tries: AI,
              outOfMemory: eI,
              spent: !1
            }
          }({
            sleep: II => (0, ue.e)(II),
            outOfMemory: () => (0, SA.c)((0, YL.j)()),
            retryable: YL.z,
            stepDownMemory: () => "instantiate" !== (0, YL.m)() || !Sv() || (0, xA.w)() ? "none" : "halve" === (0, xA.u)() ? "halved" : "spent",
            retry: VK.f
          });
          ZI = LI.outOfMemory, jI = LI.spent;
          const {
            tries: eI,
            recovered: AI
          } = LI, XI = AI ? II : (0, YL.d)();
          (0, qA.reportLoadRecovery)({
            step: "load",
            stage: iI,
            oom: ZI,
            outcome: AI ? "recovered" : "gaveUp",
            tries: eI,
            detail: XI
          })
        }
        wI ??= performance.now();
        const VI = eu;
        if (!(0, YL.B)()) {
          (0, YL.A)() && "compile" !== iI && "instantiate" !== iI && rI.j.setItem(wG, !0);
          const II = (0, YL.m)();
          if (QI("instantiate" === II || null === II ? `instantiate_${MI((0,YL.j)())}` : II), "call" === II) Kc({
            site: CA.z,
            error: (0, YL.j)(),
            header: null
          }, VI);
          else {
            const LI = null !== II && void 0 !== II ? II : "instantiate",
              eI = () => {
                (0, qA.showUnsupported)((0, ML.t)(LI), gS.h[LI], (0, YL.d)())
              },
              AI = "compile" === iI || "instantiate" === iI ? iI : II;
            if ("compile" === AI || "instantiate" === AI) {
              const II = ZI || (0, SA.c)((0, YL.j)());
              if (nT && (II && Sv() ? !jI && "spent" !== (0, xA.u)(Date.now(), !0) : (0, oL.j)())) {
                const LI = (0, YL.d)();
                return (0, qA.reportLoadReload)((0, ML.t)(AI), gS.h[AI], LI), Kv(`the wasm client ${II?"ran out of memory to":"did not"} ${AI} here (${LI})`), null
              }(0, qA.showUnsupported)(II ? "memory" : (0, ML.t)(AI), gS.h[AI], (0, YL.d)())
            } else if ("fetch" === LI) {
              const II = [dI.url().href, bL.h.url().href];
              await Wc({
                site: WG,
                error: (0, YL.d)(),
                urls: II
              }, (() => {
                eI()
              }))
            } else eI()
          }
          return null
        }
        0 === YT && (0, RL.I)(dI.url()) && (0, qA.reportUnstreamedCoreLoad)();
        const EI = (0, YL.u)();
        let YI, RI = VI;
        OI("core");
        try {
          RI = {
            ...VI,
            wasm: EI.DT()
          };
          const {
            OH: II
          } = dI.bindings, LI = II.EY();
          if (LI !== XA.N) return QI("core_other"), Kc({
            site: CA.c,
            error: `core ABI ${LI}, page ABI ${XA.N}`,
            header: null
          }, RI), null;
          const [eI, AI] = (0, XA.me)();
          YI = new II(eI, AI), iT = YI
        } catch (EL) {
          return QI(`core_${MI(EL)}`), Kc({
            site: CA.c,
            error: EL,
            header: null
          }, RI), null
        }
        QI("ok"), eu = RI, Au = dI.bindings;
        const qI = new CA.i(YI, YL.o, {
          onCrash: II => {
            var LI;
            null === (LI = eT) || void 0 === LI || LI.crashed(II),
              function(II, LI, eI, AI) {
                if ("webgpu" !== LI || (0, iK.h)()) return !1;
                const XI = function(II) {
                  if (II.site === CA.g && (0, hA.J)(II.error)) return "frames_refused";
                  return II.site === mG && (0, hA.L)(II.error) ? "start_failed" : null
                }(II);
                if (null === XI) return !1;
                if (null !== (0, hA.Eb)(XI, AI, (0, zA.e)(II.error))) return (0, qA.countRenderLost)(XI, II.error, Ey), !1;
                return Be.F.reloaded(null, !1), (0, qA.reportRenderReload)("webgpu", "start_failed" === XI ? 0 : 1, eI, {
                  cause: XI,
                  error: II.error,
                  context: Ey,
                  session: Hc(null),
                  hiddenRestores: We.e.restored
                }), Wv(), !0
              }(II, TI, RI, HI) || Kc(II, RI)
          },
          onNetEvent: wv,
          onReconnectGrace: PH,
          onJoinPreloadEnded: gH,
          onCoreErrors: (II, LI) => {
            var eI, AI;
            let XI, aI, KI = 0;
            if (void 0 !== II.find((II => {
                let {
                  code: LI
                } = II;
                return LI === XA.W.RenderDeviceLost
              })) && ((0, iK.z)(), (0, he.f)(), (0, PL.l)((0, Be.j)((0, ce.l)())), WT.deviceLost(), "webgpu" === TI)) {
              const II = (0, zA.g)(Yy);
              aI = function(II) {
                const {
                  lost: LI,
                  nowMs: eI,
                  drewAtMs: AI,
                  visibilityChangedAtMs: XI,
                  hidden: aI,
                  animationFrameAtMs: KI
                } = II;
                let SI;
                return SI = aI ? "hidden" : null === AI ? "none" : null !== XI && XI > AI ? "shown" : dA(eI - AI), {
                  lossCause: void 0 === LI ? "none" : (0, we.k)(!1, LI.message, "destroyed" === LI.reason),
                  lossStall: SI,
                  lossRaf: null === KI ? "none" : dA(eI - KI)
                }
              }({
                lost: II,
                nowMs: performance.now(),
                drewAtMs: gu,
                visibilityChangedAtMs: (0, ce.i)(),
                hidden: document.hidden,
                animationFrameAtMs: Number.isFinite(tu) ? tu : null
              }), Be.F.lost(), KI = We.e.lost(Au, null === II || void 0 === II ? void 0 : II.message) ? We.e.restored : 0, XI = KI > 0 ? `hiddenRestore${KI}` : void 0
            }
            null === (eI = eT) || void 0 === eI || eI.coreErrors(II);
            const SI = () => {
              (0, qA.reportCoreErrors)(II, LI, RI, ((II, LI) => {
                var eI, AI, XI;
                return II === XA.W.EnvUnknownSky ? (0, qA.unknownSkyWords)(kI.c.get("skyBox")) : II === XA.W.RenderDeviceLost ? (0, qA.deviceLossWords)(LI, Ey.boundAtMs, performance.now(), KI, (0, PL.j)()) : (0, xe.H)(null === (eI = Yy) || void 0 === eI ? void 0 : eI.rY(II, LI), null !== (AI = null === (XI = Mu) || void 0 === XI ? void 0 : XI.implInJoinedGame()) && void 0 !== AI ? AI : null)
              }), XI, aI)
            };
            II.some((II => {
              let {
                code: LI
              } = II;
              return LI === XA.W.EnvUnknownSky
            })) ? queueMicrotask(SI) : SI(), null === (AI = Mu) || void 0 === AI || AI.coreErrors(II)
          },
          onRenderReload: (II, LI, eI) => {
            mv(qI, II, LI, eI, HI, TI)
          },
          onEnvEvent: II => {
            var LI;
            II.kind === XA.gb.SkyImages ? null === (LI = Fu) || void 0 === LI || LI.onEvent(II.payload) : II.kind === XA.gb.EnvLighting && (lu = 1 === II.payload[0])
          },
          onImages: II => {
            var LI;
            null === (LI = nu) || void 0 === LI || LI.onEvent(II)
          },
          onModelRequest: II => {
            var LI;
            null === (LI = Uu) || void 0 === LI || LI.request(II)
          },
          onModelTaken: (II, LI) => {
            var eI;
            null === (eI = Uu) || void 0 === eI || eI.taken(II, LI)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(II, LI) {
                const eI = Iu;
                if (null === eI || II.isStopped) return;
                eI.restore((II => {
                  (0, qA.reportTerrainTextureFailure)(II, LI)
                })).then((LI => {
                  !1 !== LI || II.isStopped ? !0 === LI && console.info(`${CG} terrain textures handed over again after the renderer lost them`) : console.warn(`${CG} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(qI, RI)
            }))
          },
          onKeepAlive: II => {
            const LI = null === uy ? void 0 : yy.get(uy);
            void 0 !== LI && ga(LI, II)
          },
          onSends: () => {
            ! function(II) {
              const LI = performance.now();
              if (II.forEachNetOut(ov), gv(II), (0, CA.T)(II, {
                  worldgen: Hu,
                  mesh: Bu
                }), null !== IT) try {
                IT.sendsWent(II, LI, performance.now())
              } catch (EL) {
                Cv(EL)
              }
            }(qI)
          }
        }, "webgpu" === TI);
        if (bG = qI, null === (aI = re.wasmNetReady) || void 0 === aI || aI.call(re, (() => qI.isStopped ? 0 : qI.netKeptFrames)), null !== II) {
          qI.setAntiCheatProbes(HG(YL.o, II.checks)), II.watchHeld(cG.CoreFrame, (() => qI.frame)), II.watchHeld(cG.GlueFrame, (() => YI.frame));
          const LI = function(II, LI) {
            const eI = new vG(LI);
            let AI = !1;
            eI.gy(II.gy());
            const XI = (0, qa.Y)((() => {
              eI.gy(II.gy())
            }), JG);
            let aI = 6 * (0, qa.O)() | 0;
            const KI = () => {
              ++aI < 6 || (aI = 0, II.checks.stackCheck() && (AI = !0))
            };
            (0, Wf.h)(KI);
            const SI = () => {
              const LI = II.checkPadCall();
              0 !== LI && eI.setFlags(LI)
            };
            return (0, sf.h)(SI), {
              onSend: KI,
              beforeFrame: () => {
                AI && eI.originStackHit() && (AI = !1)
              },
              onEvent: LI => {
                const AI = II.checkEvent(LI);
                eI.value(XA.u.ProbeUsedProp, II.usedProp()), 0 !== AI && eI.setFlags(AI)
              },
              stop: () => {
                (0, qa._)(XI), (0, Wf.d)(KI), (0, sf.f)(SI)
              }
            }
          }(II, ((II, LI, eI) => {
            let AI = !1;
            return pc(qI, (() => {
              AI = qI.rings.input.writeRecord(XA.Eb.AntiCheat, II, LI, eI, 0)
            })), AI
          }));
          qI.isStopped ? LI.stop() : wu = LI
        }
        xG = (II, LI, eI) => qI.rings.cmd.writeCmd(II, LI, eI), YG = II => qI.rings.cmd.growForCmd(II), Ay = !1, Gv(), (0, IL.z)(qI, {
          core: YI,
          memory: YL.o,
          staleOr: (II, LI, eI, AI) => Wc({
            site: II,
            error: LI
          }, eI, AI),
          reportReplayFault: (II, LI) => {
            (0, qA.reportReplayFault)(II, LI, eu)
          },
          reportCameraFault: II => {
            (0, qA.reportCameraDirectorFault)(II, eu)
          },
          audio: Lu,
          options: kI.c,
          onNetEvent: wv,
          sessionInfo: II => {
            var LI;
            return (null === (LI = Jy) || void 0 === LI ? void 0 : LI.conn) === II ? Jy.info : null
          },
          onEventOverflow: zH,
          replayShaderPack: II => {
            var LI;
            null === (LI = Mu) || void 0 === LI || LI.replay(II)
          },
          hasPackModel: II => {
            var LI, eI;
            return null !== (null !== (LI = null === (eI = uv()) || void 0 === eI ? void 0 : eI.modelUrl(II)) && void 0 !== LI ? LI : null)
          },
          connectionSuspended: () => {
            var II, LI;
            return null !== (II = null === (LI = py) || void 0 === LI ? void 0 : LI.resume.isResuming()) && void 0 !== II && II
          },
          beforeWrite: () => (!ku && qI.rings.net.cursor > 0 && nv(qI, !1, "all"), !qI.isStopped),
          beforeOp: () => (!ku && qI.netWrittenSinceFrame > 0 && nv(qI, !1, "budget"), !qI.isStopped)
        }), (0, oI.J)({
          lockPointer: () => {
            if (!ua(hI)) return !1;
            try {
              Promise.resolve(hI.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, OL.d)()
          },
          leaveGame: () => {
            pH()
          },
          canvas: () => hI
        }), mu = (0, oI.B)((() => {
          var II;
          const LI = (0, IL.l)();
          null === (II = (0, IL.u)()) || void 0 === II || II.followCursorAim(!0 === (null === LI || void 0 === LI ? void 0 : LI.isSessionLive) ? LI : null)
        })), Sy && qI.setUiPrefs(Sy);
        fy && qI.setEnvPrefs(fy);
        Gy && qI.setLookPrefs(Gy);
        const tI = qK ? tK(qK.preventMovement) : null;
        tI && nH(tI);
        const gI = (0, xA.m)(),
          PI = (0, xA.i)(qI, gI);
        du = gI.basis, (0, TX.e)((0, kA.c)(null === PI ? null : (0, EA.q)(PI), (0, kA.h)())), zu = PI;
        const bI = tL();
        let LL = 1 / 0,
          eL = !0,
          AL = gI.shedFootprintBytes;
        const XL = new GK.e(bI, (() => YI.av()), (II => {
          qI.crash(CA.r, II)
        }));
        hu = XL, pu = XL, (0, IX.n)(Jc), null !== PI && XL.setCeiling(Math.min((0, GK.n)(PI), LL, (0, xA.q)()));
        if (eL) {
          XL.setShed((II => {
            const LI = qI.shedMemory("joinReserve" !== II && "gcPressure" !== II);
            return null !== LI && (null === zu || LI < zu) && (zu = LI, (0, TX.e)((0, kA.c)((0, EA.q)(LI), (0, kA.h)()))), LI
          }), ((II, LI, eI) => {
            1 === LI ? (0, qA.reportMemoryShed)(II, eI, eu) : console.warn(`${CG} wasm memory: shed again (${II}): shed ${LI}`, eI.wasmMemoryShed)
          }), (() => qI.addDistanceInUse())), XL.setShedUntilBallast();
          const II = (0, hA.mb)(EI),
            LI = new yS.e(AL, {
              storedChunks: () => YI.bY(),
              gpuBytes: () => {
                var LI;
                return null !== (LI = null === II || void 0 === II ? void 0 : II.fR()) && void 0 !== LI ? LI : 0
              },
              jsHeapBytes: yS.l,
              jsHeapFloorBytes: (0, yS.j)((0, AX.b)())
            });
          XL.setFootprint(LI), zS(LI), (0, UK.h)({
            footprint: () => {
              var II, eI;
              return null !== (II = null === (eI = LI.last()) || void 0 === eI ? void 0 : eI.totalBytes) && void 0 !== II ? II : null
            },
            sheds: () => XL.shedCount
          }), (0, XX.h)("wasm", XL, Xc)
        }
        window.addEventListener("pagehide", hc), document.addEventListener("visibilitychange", Zv), window.addEventListener("pagehide", jv), window.addEventListener("pagehide", Fv), window.addEventListener("pagehide", lv), !1;
        const [aL, KL] = (0, PA.g)(), SL = (0, UK.c)();
        ST = (0, kA.j)((II => {
          const LI = (0, kA.q)(II, (0, kA.h)());
          SL.setTarget(LI);
          const eI = (0, mK.g)(LI, SL.distanceCeiling());
          return qI.setChunkAddDistance(eI.horizontal, eI.vertical)
        }), {
          horizontal: aL,
          vertical: KL
        }), qI.setAmbientOcclusion(!0 !== rI.g.getItem("disableAmbientOcclusion")), qI.setPoseLod(!0 !== rI.g.getItem(xI.ab)), qI.setReleaseHiddenDayNight(function(II, LI, eI) {
          return null !== eI && void 0 !== eI ? eI : "ios" === II || "rust_webgl1" === LI
        }((0, LX.pageOperatingSystem)(), (0, iK.I)(), (0, kS.e)())), qI.setDebugLog(XA._.Look, !0), qI.setDebugLog(XA._.CameraSet, !0), (0, US.startLookDebug)("wasm", {
          look: () => qI.takeDebugLog(XA._.Look),
          cameraSets: () => qI.takeDebugLog(XA._.CameraSet)
        }), (0, RX.q)("remesh") && (qI.setDebugLog(XA._.Remesh, !0), tS((() => qI.takeDebugLog(XA._.Remesh))));
        const fL = function(II, LI, eI, AI) {
          const XI = new na,
            aI = II => rI.g.getItem(II);
          XI.sync(aI, LI), (0, ze.Y)();
          const KI = (0, fI.j)("customBindingsChanged", (() => {
            XI.sync(aI, LI)
          }));
          (0, zX.f)(LI);
          const SI = new Set,
            GI = (0, oI.B)((() => {
              var II;
              SI.size > 0 && (0, dX.q)() && !0 === (null === (II = (0, IL.l)()) || void 0 === II ? void 0 : II.localPlayerAlive()) && fI.i.zy("usedKeyboard")
            })),
            uI = da.e.heldSizer((() => (0, Re.o)(II))),
            yI = pa(II, LI, {
              prevents: II => XI.prevents(II) && !(0, dX.P)(),
              keyPressed: II => {
                XI.moves(II) && (SI.add(II), (0, dX.q)() ? fI.i.zy("usedKeyboard") : hX.i && (0, CL.j)(CL.e.get("gameState")) && !(0, dX.z)() && fI.i.zy(cI.U))
              },
              keyReleased: II => {
                SI.delete(II)
              },
              keysReleased: () => {
                SI.clear()
              },
              resized: () => {
                Oa.e.measure(II.getBoundingClientRect()), (0, Ca.n)()
              },
              sizeCanvas: uI,
              watchRenderScale: LI => {
                const eI = (0, Re.r)(II, LI),
                  AI = da.e.onRelease(LI),
                  XI = za.c.onRelease(LI);
                return () => {
                  eI(), AI(), XI()
                }
              },
              coverHeld: () => za.c.isHeld(),
              touchStarting: () => {
                Oa.e.measure(II.getBoundingClientRect())
              },
              viewShown: eI,
              touchUiShown: () => CL.e.get("isTouchScreen"),
              ctrlCombosAreGames: dX.q,
              inspect: (II, LI, eI) => {
                XI.checks(LI, eI) && AI(II)
              },
              canLock: () => ua(II)
            }),
            TI = (0, OA.e)(LI);
          return () => {
            KI(), GI(), (0, zX.f)(null), TI(), yI()
          }
        }(hI, ((II, LI, eI, AI, XI) => {
          pc(qI, (() => {
            qI.rings.input.writeRecord(II, LI, eI, AI, XI)
          })), !ou && (0, ia.h)(II, XI) && (0, ia.e)((() => {
            bG !== qI || jT || qI.isStopped || !bv() || nv(qI, !1, "budget", !1)
          }))
        }), (() => DT), (II => {
          var LI;
          null === (LI = wu) || void 0 === LI || LI.onEvent(II)
        }));
        if (qI.isStopped) return fL(), null;
        Tu = fL;
        const GL = () => !qI.isStopped && !ZT;
        if (qI.isStopped) return null;
        VT = (0, YL.H)((() => {
          "call" === (0, YL.m)() && qI.crash(CA.z, (0, YL.j)())
        }));
        const uL = (0, CA.V)(qI.rings.worker, (() => {
          nv(qI, !1, document.hidden ? "all" : "budget")
        }));
        Hu = function(II, LI, eI) {
          return zc().then((II => {
            let {
              prefetchWorldgenWorker: LI
            } = II;
            LI()
          }), (() => {})), new ef({
            module: (0, YL.r)(),
            decodeSettings: II => {
              const LI = (0, IL.u)();
              if (null === LI) throw new Error("no game code to decode the world-gen seed with");
              return LI.decodeMapSettings(II)
            },
            loadWorker: dc,
            onMapWithoutWorldgen: () => {
              Cc((II => {
                let {
                  stopWorldgenWorkerPrefetch: LI
                } = II;
                LI()
              }))
            },
            onLoadFailed: II => {
              (0, qA.reportWorldgenLoadFailure)(II, eu)
            },
            onWorkerLost: (II, LI) => {
              !async function(II, LI, eI) {
                const AI = II === oS || II.startsWith(If);
                if (!AI || LI) return void eI.report(AI);
                const XI = () => {
                  eI.report(!0)
                };
                let aI;
                try {
                  aI = await eI.scriptUrl()
                } catch {
                  return void XI()
                }
                await eI.staleOr({
                  site: CA.L,
                  error: new Error(`a world-gen worker's load failed (${II}): ${aI}`),
                  urls: [aI]
                }, XI)
              }(II, LI, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: II
                  } = await zc();
                  return II()
                },
                staleOr: (II, LI) => Wc(II, LI, {
                  stillWanted: eI
                }),
                report: LI => {
                  (0, qA.reportWorldgenWorkerLost)(II, LI, eu, {
                    build: (0, Ya.g)(),
                    ageMs: (0, oA.z)()
                  })
                }
              })
            },
            onStartTimeout: II => {
              (0, qA.reportWorkerStartTimeout)(CA.L, II, eu)
            },
            onGaveUp: II => {
              (0, qA.reportWorldgenGaveUp)(II, eu)
            },
            onMemoryStats: II => {
              var LI;
              null === (LI = hu) || void 0 === LI || LI.noteWorldgen(II)
            },
            onMemoryGone: () => {
              var II;
              null === (II = hu) || void 0 === II || II.worldgenGone()
            },
            write: (eI, AI, XI, aI, KI) => {
              pc(II, (() => {
                II.rings.worker.writeWorkerRecord(eI, AI, XI, 0, aI, KI) || II.crash(CA.L, `a world-gen record of kind ${AI} did not fit the worker-in ring`)
              })), LI()
            }
          })
        }(qI, uL, GL), Bu = function(II, LI) {
          return new KK({
            module: (0, YL.r)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: II
              }, LI] = await Promise.all([eI.e(57).then((() => eI(55540))), Promise.resolve().then((() => eI(121))).then((II => {
                let {
                  isMobile: LI
                } = II;
                return LI()
              }), (() => !1))]);
              return {
                create: II,
                count: (0, Te.e)(LI),
                maxKeptLightStates: LI || (0, ye.m)() ? 1 : void 0
              }
            },
            write: (eI, AI, XI, aI, KI, SI) => {
              (0, Ca.l)(), pc(II, (() => {
                II.rings.worker.writeWorkerRecord(eI, AI, XI, aI, KI, SI) || II.crash(CA.s, `a meshing record of kind ${AI} did not fit the worker-in ring`)
              })), LI()
            },
            onWorkerLost: II => {
              (0, qA.reportWorkerLost)(CA.s, II, eu)
            },
            onLightFault: (II, LI) => {
              (0, qA.reportLightFault)(II, LI, eu)
            },
            onStartTimeout: II => {
              (0, qA.reportWorkerStartTimeout)(CA.s, II, eu)
            },
            onMemoryStats: (II, LI) => {
              var eI;
              null === (eI = hu) || void 0 === eI || eI.noteMeshWorker(II, LI)
            },
            onMemoryGone: II => {
              var LI;
              null === (LI = hu) || void 0 === LI || LI.meshWorkerGone(II)
            },
            fail: (LI, eI) => {
              const AI = () => {
                II.crash(CA.s, void 0 === eI ? LI : new Error(LI, {
                  cause: eI
                }))
              };
              void 0 !== eI ? Wc({
                site: CA.s,
                error: eI
              }, AI) : AI()
            }
          })
        }(qI, uL), CH();
        const yL = (0, wK.n)(fe.clientSideServerUrls.staticUrl, {
            onTableFailed: II => {
              Wc({
                site: qA.MODEL_FEED_SITE,
                error: II
              }, (() => {}), {
                stillWanted: GL
              })
            },
            packUrl: II => {
              var LI, eI;
              return null !== (LI = null === (eI = uv()) || void 0 === eI ? void 0 : eI.modelUrl(II)) && void 0 !== LI ? LI : null
            }
          }),
          TL = function(II, LI, eI) {
            const AI = eI => {
              var AI, XI;
              return null !== (AI = null === (XI = LI()) || void 0 === XI ? void 0 : XI.drawnUrl(eI)) && void 0 !== AI ? AI : II.url(eI)
            };
            return (0, dK.o)((0, yK.i)(AI), eI)
          }(yL, (() => Uu), uv),
          HL = SL.sessionPace(),
          vL = new yK.c(TL, (II => {
            console.warn(`${CG} image ${II.key.kind}:${II.key.index}:${II.key.word} failed`, II.error)
          }), {
            pace: HL
          });
        nu = vL, Du = new hK(qI, TL, ((II, LI) => {
          void 0 === LI ? console.warn(`${CG} ${II}`) : Tv(II, LI)
        }));
        const cL = new zK.j(yL, function(II, LI) {
          let AI = !1,
            XI = null,
            aI = null;
          const KI = {
              onUnavailable: (eI, AI) => {
                aI ??= Wc({
                  site: qA.MODEL_POOL_SITE,
                  error: eI,
                  urls: AI
                }, (() => {
                  (0, qA.reportModelPoolFailure)(eI, II)
                }), {
                  stillWanted: LI
                })
              },
              onWorkerLost: LI => {
                (0, qA.reportWorkerLost)(qA.MODEL_POOL_SITE, LI, II)
              },
              onModuleRetry: (LI, eI) => {
                (0, qA.reportModelsModuleRetry)(LI, eI, II)
              }
            },
            SI = eI.e(59).then((() => eI(55547))).then((II => {
              let {
                pageModelPool: LI
              } = II;
              if (AI) return null;
              const eI = LI(KI);
              return XI = eI.unlisten, su = eI.pool, CH(), eI.pool
            }), (II => (AI || KI.onUnavailable(II, void 0), null)));
          return Wu = () => {
            var II;
            AI = !0, null === (II = XI) || void 0 === II || II(), su = null
          }, (II, LI) => SI.then((eI => {
            var AI;
            return null !== (AI = null === eI || void 0 === eI ? void 0 : eI.build(II, LI)) && void 0 !== AI ? AI : (0, sK.r)(II, "the model workers did not load")
          })).then((II => null !== aI && (0, sK.h)(II) ? aI.then((() => II)) : II))
        }(RI, GL), (II => {
          II.startup ? (ec(), Wc({
            site: qA.MODEL_FEED_SITE,
            error: II.error,
            urls: "" === II.url ? void 0 : [II.url]
          }, (() => {
            (0, qA.reportModelFailure)(II, RI)
          }))) : (0, qA.reportModelFailure)(II, RI)
        }), {
          pace: HL,
          onWritten: (II, LI) => {
            vL.glbWritten(II, LI)
          },
          onTaken: (II, LI) => {
            vL.glbTaken(II, LI)
          },
          onPackFileFailed: (II, LI) => {
            console.warn(`${CG} the texture pack's model file ${II} failed: the shipped one loads`, LI)
          }
        });
        Uu = cL;
        const JL = new cK.g(qI);
        Iu = JL, JL.swap((II => {
          const LI = () => {
            (0, qA.reportTerrainTextureFailure)(II, RI)
          };
          if (fT) return void LI();
          const eI = () => !fT,
            AI = null === II.url ? void 0 : [II.url];
          Wc({
            site: CA.J,
            error: II.error,
            urls: AI
          }, LI, {
            stillWanted: eI
          })
        })).then((II => {
          null !== II && (II || qI.isStopped || console.warn(`${CG} the core refused the terrain textures: terrain draws untextured`), Vu(qI))
        }));
        const BL = new eA(qI, ((II, LI) => {
          console.warn(`${CG} ${II}`, ...void 0 === LI ? [] : [LI])
        }));
        BL.feed(), null !== TI && function(II, LI, AI, XI, aI, KI) {
          let SI = null,
            GI = null,
            uI = !1;
          const yI = {
            textures: null,
            stop: () => {
              var II, LI;
              uI = !0, null === (II = GI) || void 0 === II || II(), null === (LI = SI) || void 0 === LI || LI(), CK.c.setSettled(null), null !== Au && IH.clear(Au)
            }
          };
          oG = yI, GI = Hv().follow((GI => {
            null !== GI && Promise.all([eI.e(297), eI.e(62)]).then((() => eI(55507))).then((eI => {
              let {
                PackTextures: TI
              } = eI;
              if (uI || II.isStopped) return;
              const HI = new TI({
                feed: GI,
                terrain: LI,
                backend: AI,
                stopped: () => II.isStopped,
                landed: () => {
                  Vu(II)
                },
                packSwapped: () => {
                  (0, dK.k)(XI), KI.feed((() => async function(II) {
                    const LI = null === II ? null : await II.averageColours;
                    return null === LI ? AA() : LA(LI)
                  }(HI.assets))), (0, pK.k)(HI.files()), aI.refresh().then((II => {
                    null !== II && console.info(`${CG} texture pack models: ${II.resent} of ${II.delivered} files written again, ${II.refetched} refetched`)
                  }))
                },
                settled: (II, LI, eI) => {
                  var AI;
                  (CK.c.setSettled({
                    state: II,
                    files: LI
                  }), function(II, LI, eI) {
                    const AI = null === II.gameSource && (0, tA.e)(II.pack);
                    if (null === LI) return;
                    const XI = (0, RA.j)(LI.error),
                      aI = AI ? "settings" : LI.source;
                    fI.i.zy(RA.d, {
                      failure: XI,
                      source: aI,
                      pack: gA(II)
                    }), (0, qA.reportTexturePackKeptOut)(aI, XI, LI.error, eI)
                  }(II, eI, eu), null === eI) && function(II) {
                    const LI = Au;
                    null !== LI && IH.apply(LI, II).then((LI => {
                      LI && II && console.info(`${CG} the texture pack's animations are in (${Object.keys(II).length} files)`)
                    }))
                  }(null === (AI = II.pack) || void 0 === AI ? void 0 : AI.animations)
                },
                settling: () => {
                  CK.c.setSettled(null)
                },
                warn: Tv,
                maxTextureSize: () => Promise.resolve((0, hA.Sb)(document.createElement("canvas")))
              });
              yI.textures = HI, SI = HI.start()
            }), (II => {
              console.warn(`${CG} the texture pack's terrain didn't load: the built atlas stays`, II)
            }))
          }))
        }(qI, JL, TI, vL, cL, BL);
        const hL = () => {
            qI.setTextureLayers("")
          },
          pL = II => {
            (Se ??= eI.e(76).then((() => eI(55556))).then((II => {
              let {
                TEXTURE_NAMES: LI
              } = II;
              return LI
            }), (II => {
              throw Se = null, II
            })), Se).then((II => {
              qI.setTextureLayers(II) || qI.isStopped || (console.warn(`${CG} the core refused the texture names: textured Boxes draw textureNotFound`), hL())
            }), (LI => {
              if (qI.isStopped) return;
              const [eI, ...AI] = II;
              void 0 === eI ? Wc({
                site: qA.TEXTURE_NAMES_SITE,
                error: LI
              }, (() => {
                console.warn(`${CG} the texture names didn't load, so textured Boxes draw textureNotFound`, LI), hL()
              }), {
                stillWanted: GL
              }) : setTimeout((() => {
                pL(AI)
              }), eI)
            }))
          };
        if (pL(iG), null !== TI && !await async function(II, LI, eI, AI, XI, aI) {
            var KI;
            const SI = (0, hA.mb)(eI);
            if (null === SI) return II.crash(mG, new Error(`this ${AI} build has no openRenderer`)), !1;
            let fI;
            Yy = SI, (0, Ce.g)(SI);
            try {
              var GI, uI, yI, TI;
              const KI = null !== (GI = null === (uI = gG) || void 0 === uI ? void 0 : uI.pagePreviews()) && void 0 !== GI ? GI : null,
                HI = null !== (yI = null === (TI = gG) || void 0 === TI ? void 0 : TI.previewModule(eI)) && void 0 !== yI ? yI : null;
              if (null === KI || null === HI) {
                null === KI || void 0 === KI || KI.endSession(!1), fI = (0, Re.i)().sampleCount, await (0, hA.l)(LI, SI, aI, fv, fI, await XI), Je.b.noteOpened();
                const II = (0, hA.z)(eI);
                null === II && console.warn(`${CG} this ${AI} build has no image registry: sky and model images won't show`), (0, vK.g)(II)
              } else {
                (0, iK.h)() && await (0, dL.j)();
                const eI = (0, iK.K)();
                if (null !== eI) {
                  const LI = (0, zA.i)(SI),
                    AI = `${eI.why}${void 0===LI?"":` (${LI.message})`}`;
                  return II.crash(qA.RENDER_RELOAD_SITE, eI.webgpu ? new Error(AI) : new qA.GraphicsLostError(AI)), !1
                }
                fI = await KI.bindSession(HI, LI, (async II => (0, hA.N)(SI, mG, aI, II, fv, await XI)))
              }
            } catch (EL) {
              return function(II) {
                if (!nT || !(0, pA.h)(II) || (0, iK.h)()) return !1;
                if (!(0, oL.j)()) return oL.r && (II.message += Xv), !1;
                return (0, oL.w)(), (0, qA.reportGlOpenReload)(II.message), av(), Kv(`the renderer couldn't open (${II.message})`), !0
              }(EL) || II.crash(mG, EL), !1
            }(function(II, LI) {
              const eI = II,
                {
                  requestCapture: AI,
                  takeCapture: XI
                } = eI;
              if ("function" !== typeof AI || "function" !== typeof XI) return;
              const aI = {
                request() {
                  AI.call(eI, LI)
                },
                take() {
                  var II;
                  return null !== (II = XI.call(eI)) && void 0 !== II ? II : null
                }
              };
              window[IS] = aI
            })(LI, fI), ky = fI, iy = !0;
            const HI = performance.now();
            return Ey.boundAtMs = null !== (KI = (0, iK.M)()) && void 0 !== KI ? KI : HI, gu = HI, Ey.indirectHangs = (0, iK.D)(), Ey.restoresSkipped = (0, iK.R)(), console.info(`${CG} ${AI} renderer bound at ${Math.round(HI)} ms`), !II.isStopped
          }(qI, YI, EI, TI, vI, pI)) return null;
        Nu = "webgl" === TI ? (0, XS.e)(EI) : null;
        const wL = Nu;
        null !== wL && (0, aS.n)((() => wL.Ip()));
        null !== Nu && null !== BI && Nu.ensure(BI).catch((II => {
          console.warn(`${CG} WebGL2's ${BI} look did not load: a join asks again`, II)
        }));
        null !== TI && null !== zI && (LT = new Ka(zI, pI !== hI, {
          runMid: II => jT || ou ? XA.Ub.Refused : qI.renderMid(II),
          midRefusal: II => jT || ou ? Yu : qI.midRefusal(II),
          inGame: () => DT && Pv() && dv()
        }));
        if (null !== TI) {
          var mL, UL, sL;
          (0, gL.v)(TI);
          const II = function(II, LI, eI) {
            return {
              canvas: LI,
              maxTextureSize: NK,
              Ey: eI,
              resize: (II, LI, eI) => {
                (0, zX.i)(XA.Eb.Resize, 0, II / eI, LI / eI, (0, zX.d)(eI))
              },
              restoreSize: () => {
                const LI = (0, Re.o)(II);
                null !== LI && (0, zX.i)(XA.Eb.Resize, 0, LI.cssWidth, LI.cssHeight, (0, zX.d)(LI.renderScale))
              },
              onFrameDrawn: II => (ZK.add(II), () => {
                ZK.delete(II)
              })
            }
          }(hI, pI, (() => !qI.isStopped && Pv()));
          Vy = II, eI.e(281).then((() => eI(39029))).then((LI => {
            let {
              devTools: eI
            } = LI;
            qI.isStopped || eI.setHost(QK(II))
          }), (II => {
            console.warn(`${CG} the developer tools didn't load: no captures this session`, II)
          }));
          const LI = "webgpu" === TI && null !== (mL = null === yI || void 0 === yI || null === (UL = yI.adapter) || void 0 === UL ? void 0 : UL.vendor) && void 0 !== mL ? mL : null;
          oy = {
            backend: TI,
            canvas: pI,
            element: hI,
            fallbackReason: null !== (sL = null === yI || void 0 === yI ? void 0 : yI.reason) && void 0 !== sL ? sL : null,
            adapterVendor: LI
          }, pv();
          try {
            (0, Ca.w)(TI, pI, LI)
          } catch (EL) {
            (0, Ca.y)(), console.error(`${CG} the quality steps didn't start`, EL)
          }
        }
        const {
          storagePullBreaks: WL,
          splitPassBreaks: FL
        } = await vI;
        FL && console.warn(`${CG} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const lL = function(II, LI, eI) {
          var AI;
          const XI = null !== (AI = null === II || void 0 === II ? void 0 : II.reason) && void 0 !== AI ? AI : "none";
          return KS.has(XI) ? {
            messageKey: LI ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === XI && "override" === (null === II || void 0 === II ? void 0 : II.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: SS.has(XI) && !eI ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(yI, (0, Be.i)(), (0, pe.b)());
        if ((0, RX.q)("webgpuloss")) {
          var nL, DL;
          const II = {
            backend: TI,
            reason: null !== (nL = null === yI || void 0 === yI ? void 0 : yI.reason) && void 0 !== nL ? nL : null,
            source: null !== (DL = null === yI || void 0 === yI ? void 0 : yI.source) && void 0 !== DL ? DL : null,
            storagePullBreaks: WL,
            noWebGpu: lL.messageKey
          };
          (0, mS.b)((LI => {
            LI.noteWasmPick(II)
          }))
        }
        const NL = "webgpu" === TI || "webgl" === TI && (AS.h || (0, eS.k)());
        if (Mu = (0, zL.g)(NL ? qI : null, NL && null !== (KI = null === (SI = gG) || void 0 === SI ? void 0 : SI.pagePreviews().zH) && void 0 !== KI ? KI : null, lL, Tv, yI, NL ? Nu : null), jT) return null;
        if (XL.reserveAtJoin((0, GK.k)(null !== PI && void 0 !== PI ? PI : EA.h)), qI.isStopped) return null;
        const ZL = function() {
            const II = (0, kK.f)();
            return null === II ? null : new oK(II)
          }(),
          jL = II => {
            var LI, eI;
            if (bG === qI) {
              if (qu = Ru, Ru = performance.now(), Pu = !1, null !== ZL && void 0 !== ZL && ZL.skips(II, dv())) return Iy++, void requestAnimationFrame(jL);
              if (null === (LI = LT) || void 0 === LI || LI.animationFrame(II), null !== IT) try {
                IT.animationFrame(II)
              } catch (EL) {
                Cv(EL)
              }
              if (function(II, LI) {
                  return LI && !jT && !ou && bv() && Pv() && II.framePaces(performance.now())
                }(qI, DT)) {
                var AI;
                if (Iy++, JT.animationFrame(Ru, "paced", DT), qI.writePendingInput(), (0, oI.g)(II, Dv), zv(!1, II), null !== IT) try {
                  IT.framePaced()
                } catch (EL) {
                  Cv(EL)
                }
                return null === (AI = LT) || void 0 === AI || AI.afterAnimationFrame(II, "paced", Ru), void requestAnimationFrame(jL)
              }
              nv(qI, DT, "budget", !0, "animationFrame") && (JT.animationFrame(Ru, qI.lastFrameKind, DT), (0, de.f)(qI.lastFrameKind) && Pv() && (0, oI.g)(II, Dv), zv(DT && mT, II), WT.frame(qI.lastFrameKind, DT && Pv(), II), FT.frame(qI.lastFrameKind, DT && Pv()), (0, de.b)(qI.lastFrameKind) && Be.F.drew(), Gc(qI), XL.afterFrame(), null === (eI = LT) || void 0 === eI || eI.afterAnimationFrame(II, qI.lastFrameKind, Ru), requestAnimationFrame(jL))
            }
          },
          iL = () => {
            requestAnimationFrame(jL), qI.warmBeforeJoin((0, ra.d)(null), CA.q.Home)
          };
        ! function(II, LI) {
          return function(II, LI, eI) {
            return "after_answer" === eI && II && "webgpu" !== LI
          }(II, LI, ae.b.wasm_boot_after_matchmake_v1)
        }(nT, TI) ? iL(): (0, Ae.k)(EG).then((() => {
          jT || qI.isStopped || iL()
        }));
        0 === YT && function(II) {
          if (II.has("inputLog") && (0, Da.i)((II => {
              let {
                action: LI,
                down: eI,
                press: AI
              } = II;
              console.info(`${Ma} input ${LI} ${eI?"down":"up"} press ${AI} at ${performance.now().toFixed(1)}`)
            })), II.has("inputDump")) {
            const II = [];
            Na = II, Object.assign(window, {
              bloxdInputDump: () => II.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return Cu = function(II) {
          let LI = null;
          const eI = () => {
              null !== LI && (clearInterval(LI), LI = null)
            },
            AI = () => {
              document.hidden ? LI ??= setInterval((() => {
                Uc(II) || eI()
              }), QG) : eI()
            };
          return document.addEventListener("visibilitychange", AI), AI(), () => {
            eI(), document.removeEventListener("visibilitychange", AI)
          }
        }(qI), qI
      })(II).then((II => {
        var eI;
        (LI(eu), fu(null !== II), null !== II ? (mI = performance.now(), jI("ok"), BT.reach("core_ready", performance.now())) : (ZI(), BT.done()), au(II), null === II) ? null === (eI = gG) || void 0 === eI || eI.pagePreviews().endSession(null === (0, YL.m)()): iu("booted")
      }), (II => {
        LI(eu), fu(!1), ZI(), BT.done(), au(null), Kc({
          site: UG,
          error: II,
          header: null
        }, eu)
      }))
    }

    function oT() {
      const II = Au;
      null !== II && RT().then((LI => {
        let {
          pageBuiltInAnimationPack: eI
        } = LI;
        eI().provide(II)
      }), (II => {
        console.warn(`${CG} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, II)
      }))
    }
    const IH = new class {
      constructor(II) {
        this.deps = II, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(II, LI) {
        return this.load(II, LI, 0)
      }
      async load(II, LI, eI) {
        var AI;
        const XI = ++this.latest,
          aI = this.deps.compiler;
        if (void 0 === LI || null === LI || "object" !== typeof LI || 0 === Object.keys(LI).length || null === aI) return this.drop(II), !1;
        if ((null === (AI = this.held) || void 0 === AI ? void 0 : AI.module) === II && (0, HA.id)(this.held.files, LI)) return !1;
        try {
          const [eI, AI] = await Promise.all([aI(), this.deps.builtIns()]);
          if (XI !== this.latest) return !1;
          const KI = await eI(LI, BA, {
            builtIns: AI
          });
          if (XI !== this.latest) return !1;
          const SI = this.call(II, KI);
          if (void 0 === SI) throw new JA("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: II,
              files: LI
            },
            function(II) {
              for (let LI = 0; LI + 2 < II.length; LI += 3) {
                ("error" === II[LI] ? console.error : console.warn)(`Animation for the texture pack: ${II[LI+1]}: ${II[LI+2]}`)
              }
            }(SI), !0
        } catch (SI) {
          var KI;
          if (XI !== this.latest) return !1;
          this.drop(II), 0 === eI && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", SI);
          const AI = (null !== (KI = this.deps.retryAfterMs) && void 0 !== KI ? KI : cA)[eI];
          return void 0 === AI || SI instanceof JA || (0, vA.i)(II) || setTimeout((() => {
            XI === this.latest && this.load(II, LI, eI + 1)
          }), AI), !1
        }
      }
      call(II, LI) {
        try {
          return II.vY(LI)
        } catch (eI) {
          throw (0, vA.m)(II, eI), eI
        }
      }
      clear(II) {
        this.latest++, this.drop(II)
      }
      drop(II) {
        const LI = this.held;
        if (this.held = null, (null === LI || void 0 === LI ? void 0 : LI.module) === II && !(0, vA.i)(II)) try {
          this.call(II, null)
        } catch {}
      }
    }({
      compiler: GA.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: II
        } = await RT();
        return II().whenSet()
      },
      warn: Tv
    });
    async function LH(II, LI) {
      let AI = !1;
      await eH({
        matchmake: async () => {
          const {
            guestJoinTarget: XI,
            guestJoinWithPack: aI
          } = await eI.e(156).then((() => eI(55451)));
          return AI ? XI(II, LI, cv()) : (AI = !0, aI(II, LI, (LI => Jv(II, LI)), cv))
        },
        onFailure: II => {
          (0, qA.showJoinFailure)(II, eu)
        },
        rejoin: UH,
        invalidateTrafficCode: sH
      })
    }
    async function eH(II) {
      var LI;
      let {
        matchmake: eI,
        onFailure: XI,
        rejoin: aI,
        invalidateTrafficCode: KI,
        pageReady: SI,
        signal: fI
      } = II;
      const GI = () => !0 === (null === fI || void 0 === fI ? void 0 : fI.aborted);
      let uI;
      null === (LI = xT) || void 0 === LI || LI.cancel();
      const yI = CK.c.rejoinHold();
      Hy = null, Ev(), (0, eX.f)();
      const TI = (0, oA._)("wasm", cc);
      let HI = !1,
        vI = performance.now();
      try {
        if (!await Gu) return {
          kind: "stopped"
        };
        if (GI()) return {
          kind: "VL"
        };
        qT().catch((() => {}));
        let II = await eI();
        var JI, BI;
        if (vI = performance.now(), !GI()) vc(null !== (JI = null === (BI = II.target.session) || void 0 === BI ? void 0 : BI.gameNameWithVariation) && void 0 !== JI ? JI : null);
        const LI = () => performance.now() - II.matchedAt <= II.freshMs,
          AI = aH(II.target).catch((() => {}));
        if (LI() && !GI() && (uI = new IK(II.target, {
            signal: fI
          })), GI()) {
          if (ET) return {
            kind: "VL"
          }
        } else ac();
        const XI = performance.now();
        let KI = () => {};
        GI() || (KI = function(II, LI) {
          iI(), II || FI || null !== WI && "ok" !== WI || (FI = !0, (0, cI.S)("wasm_boot_wait", performance.now(), `${sI}:${LI()}:${(0,pI.h)()}`)), DI++;
          let eI = !1;
          return () => {
            eI || (eI = !0, DI--)
          }
        }(Xu, rL.i), null === fI || void 0 === fI || fI.addEventListener("abort", KI, {
          once: !0
        }));
        const yI = await Su;
        if (KI(), null === fI || void 0 === fI || fI.removeEventListener("abort", KI), null === yI) return {
          kind: "stopped"
        };
        var hI;
        if (function(II) {
            var LI, eI;
            if (zI.b.markGameEngineConstructed(), UI) return;
            UI = !0;
            const AI = Math.max(II, null !== (LI = CI) && void 0 !== LI ? LI : II);
            (0, dI.e)("ready", Math.max(0, (null !== (eI = wI) && void 0 !== eI ? eI : AI) - AI) / 1e3)
          }(XI), GI() || (null !== wI && null !== mI ? (0, cI.S)("wasm_core_ready", mI) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), II.target.session && Ju(II.target.session.gameNameWithVariation)), await AI, !LI() && !GI()) null === (hI = uI) || void 0 === hI || hI.rematched(), II = await eI(), vI = performance.now();
        if (GI()) return {
          kind: "VL"
        };
        const TI = await async function(II) {
          var LI, eI, AI;
          let {
            signal: XI,
            rejoin: aI = null,
            early: KI,
            pageReady: SI
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== XI && void 0 !== XI && XI.aborted) throw new DOMException("the join was left", "AbortError");
          const fI = (GI = Wy, uI = performance.now(), null !== GI && uI - GI < Ea);
          var GI, uI;
          Wy = null;
          const yI = new AbortController,
            TI = null !== (LI = null === (eI = II.session) || void 0 === eI ? void 0 : eI.gameNameWithVariation) && void 0 !== LI ? LI : null;
          vc(TI), GH({
            controller: yI,
            game: TI
          }), Fy = null, null === (AI = Oy) || void 0 === AI || AI.abort(), Oy = null, Ny = !1, Zy = null, jy.clear();
          const HI = () => {
            (0, Ge.l)(yI, (0, Ge.f)(XI))
          };
          null === XI || void 0 === XI || XI.addEventListener("abort", HI, {
            once: !0
          }), ac();
          try {
            var vI, JI, BI, hI, pI, zI, dI, CI, wI;
            const LI = await Su;
            if (null === LI || LI.isStopped || jT) throw new Error("no core is running to join a game with");
            const eI = (0, ra.d)(null !== (vI = null === (JI = II.session) || void 0 === JI ? void 0 : JI.gameNameWithVariation) && void 0 !== vI ? vI : null);
            let AI = AH(null !== (BI = null === KI || void 0 === KI ? void 0 : KI.answered()) && void 0 !== BI ? BI : null);
            if (LI.warmBeforeJoin(eI, CA.q.Play, AI), II.session && null !== Mu) {
              const LI = await SH(Mu.join(II.session.gameNameWithVariation), yI.signal);
              if ((0, RX.q)("webgpuloss")) {
                const eI = II.session.gameNameWithVariation,
                  AI = Mu.couldntRunInJoinedGame();
                (0, mS.b)((II => II.noteWasmJoin(eI, LI, AI)))
              }
              if (null !== LI) throw new zL.d(LI)
            } else null !== Mu && await SH(Mu.joinWithoutGame(), yI.signal);
            LI.setAmbient((UI = KX.shaderPackPage.presetLabel(!0 === (null === (hI = Mu) || void 0 === hI ? void 0 : hI.runsInJoinedGame())), uX({
              flagOn: (0, SX.k)(),
              forced: (0, SX.o)(),
              gpuOff: (0, fX.d)(),
              mobile: "undefined" !== typeof window && (0, LX.isMobile)(),
              preset: UI,
              debug: (0, SX.g)(),
              tier: (0, SX.q)(),
              armB: (0, SX.c)()
            })));
            const [, , , {
              joinRoom: XI
            }] = await SH((0, Xe.d)(Promise.all([(0, IL.n)(LI), aH(II), null === SI || void 0 === SI ? void 0 : SI(), qT(), Zu()]), yI.signal), yI.signal), GI = II.session, uI = GI ? {
              ...lH,
              attachSocket: LI => {
                const eI = jH(LI, II.endpoint);
                var AI;
                null !== eI && (Jy = {
                  conn: eI,
                  info: GI
                }, null === (AI = By) || void 0 === AI || AI(GI.playerDbId));
                return eI
              }
            } : lH, TI = (0, Xe.g)(yI.signal), HI = {
              ...uI,
              attachSocket: II => (TI(), uI.attachSocket(II)),
              seatTaken: II => {
                const XI = AH(II);
                Ty === yI && XI !== AI && (AI = XI, LI.warmBeforeJoin(eI, CA.q.Play, XI))
              }
            }, mI = await XI(HI, II, {
              signal: yI.signal,
              early: KI
            }).finally(TI).catch((II => {
              throw function(II) {
                if (!(II instanceof yL.d)) return II;
                if ("roomError" === II.stage && null !== Zy) return XH(new yL.d(II.message, II.stage, II.code, Zy), II);
                const LI = "closed" === II.stage && null !== ly ? jy.get(ly.conn) : void 0;
                return void 0 === LI ? II : XH(new yL.d(II.message, II.stage, LI.code, null, II.socketOpened), II)
              }(II)
            }));
            if (Ty !== yI) throw mI.leave(), new DOMException("the join was left", "AbortError");
            JH(mI), (0, UK.c)().join(), null === (pI = Bu) || void 0 === pI || pI.newGame();
            const sI = function(II, LI) {
              var eI, AI;
              const {
                session: XI
              } = II, aI = void 0 === XI ? II.joinOptions.lobbyName : XI.lobbyName;
              return {
                endpoint: II.endpoint,
                game: null !== (eI = null === XI || void 0 === XI ? void 0 : XI.gameNameWithVariation) && void 0 !== eI ? eI : II.roomName,
                lobby: String(null !== aI && void 0 !== aI ? aI : null),
                sessionId: LI,
                postCookies: null !== (AI = II.postCookies) && void 0 !== AI ? AI : null
              }
            }(II, mI.seat.sessionId);
            yy.set(mI, sI), ba(sI);
            const WI = performance.now(),
              FI = {
                conn: mI.conn,
                rejoin: aI,
                game: null !== (zI = null === (dI = II.session) || void 0 === dI ? void 0 : dI.gameNameWithVariation) && void 0 !== zI ? zI : "",
                joinedAt: WI,
                rejoinedAt: fI ? WI : null,
                overflow: null
              };
            hy = FI,
              function(II, LI) {
                RH();
                const eI = {
                  endpoint: LI,
                  roomId: II.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new QA({
                    reconnect: (II, LI, AI) => async function(II, LI, eI, AI) {
                      const {
                        roomId: XI,
                        roomToken: aI
                      } = tH(II, LI), KI = bG;
                      if (null === KI || KI.isStopped || jT) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: SI
                      } = await SH(qT(), eI), fI = {
                        ...lH,
                        attachSocket: LI => py !== II || 0 === II.heldConn ? (LI.close(), null) : jH(LI, II.endpoint, !0)
                      };
                      return SI(fI, II.endpoint, XI, aI, {
                        signal: eI,
                        onAttached: AI
                      })
                    }(eI, II, LI, AI),
                    releaseSeat: II => {
                      !async function(II, LI) {
                        const {
                          roomId: eI,
                          roomToken: AI
                        } = tH(II, LI);
                        try {
                          const {
                            leaveHeldSeat: LI
                          } = await qT();
                          await LI(II.endpoint, eI, AI)
                        } catch (XI) {
                          console.warn(`${CG} the held seat of a game left while it reconnected couldn't be released`, XI)
                        }
                      }(eI, II)
                    },
                    isLive: () => py === eI && null !== hy && !jT,
                    qD: II => {
                      sy = II, rH()
                    },
                    onReconnected: II => {
                      ! function(II) {
                        const LI = uy;
                        if (null !== LI && LI !== II) {
                          const eI = yy.get(LI);
                          void 0 !== eI && yy.set(II, eI), dT === LI && (dT = II),
                            function(II, LI) {
                              Ve === II && (Ve = LI)
                            }(LI, II), LI.detach()
                        }
                        JH(II)
                      }(II)
                    },
                    onGaveUp: (II, LI) => {
                      ! function(II, LI, eI) {
                        var AI, XI;
                        console.warn(`${CG} gave up reconnecting (${eI.reason}, ${eI.attempts} attempts)`, eI.lastError), (0, qA.reportReconnectGaveUp)(eI, eu);
                        const aI = null !== (AI = null === (XI = hy) || void 0 === XI ? void 0 : XI.rejoin) && void 0 !== AI ? AI : null;
                        qH(II, "gaveUp"), hH();
                        const KI = {
                          code: II.dropCode,
                          name: null,
                          reason: MG,
                          canReconnect: !LI,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        FH(KI, LI ? null : aI, !1, {
                          reasonKey: NG,
                          canPlayAgain: LI
                        })
                      }(eI, II, LI)
                    }
                  })
                };
                py = eI, null !== zy && zy.conn === II.conn && eI.resume.onInitialInfo(zy)
              }(mI, II.endpoint), performance.mark(gK.d), null === (CI = AT) || void 0 === CI || CI.joined(), null === (wI = XT) || void 0 === wI || wI.joined(), (0, cI.S)("wasm_joined", WI), BT.reach("joined", WI), LI.warmBeforeJoin(new Uint32Array, CA.q.Joined), setTimeout((() => {
                uy === mI && (0, cI.u)()
              }), 0), oT(), console.info(`${CG} joined ${II.roomName} as ${mI.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const lI = Fy;
            Fy = null, null !== lI && dH(FI, lI.mask, lI.frames);
            const nI = jy.get(mI.conn);
            return jy.clear(), void 0 !== nI && (JH(null), WH(mI.conn, nI.code, nI.reason)), mI
          } finally {
            var mI;
            null === XI || void 0 === XI || XI.removeEventListener("abort", HI), Ty === yI && cH(uy, null), (null === (mI = ly) || void 0 === mI ? void 0 : mI.join) === yI && (ly = null)
          }
          var UI
        }(II.target, {
          signal: fI,
          rejoin: aI(II.target),
          early: uI,
          pageReady: SI
        });
        return HI = !0, {
          kind: "joined",
          game: TI
        }
      } catch (nI) {
        if (nI instanceof DOMException && "AbortError" === nI.name || GI()) return {
          kind: "VL"
        };
        if (jT) return {
          kind: "stopped"
        };
        if (Ny && (Ny = !1, await KI().catch((II => {
            console.warn(`${CG} the cached traffic code could not be dropped`, II)
          }))), !ET && null === await Su) return {
          kind: "stopped"
        };
        if (nI instanceof zL.d) return XI(nI, performance.now() - vI), {
          kind: "failed",
          error: nI,
          reloading: !1
        };
        const II = nI instanceof yL.d && nI.code === AI.e.outdatedVersion.code,
          LI = () => null === uy,
          eI = await Wc({
            site: qA.JOIN_SITE,
            error: nI,
            outdated: II
          }, (() => {
            XI(nI, performance.now() - vI)
          }), {
            stillWanted: LI
          });
        return {
          kind: "failed",
          error: nI,
          reloading: eI
        }
      } finally {
        var lI;
        HI || TI.end(), CK.c.releaseHold(yI);
        const II = null === (lI = uI) || void 0 === lI ? void 0 : lI.release();
        II && (0, qA.reportUnusedSeat)(II, eu)
      }
    }

    function AH(II) {
      return II ? function(II, LI) {
        const eI = II.room.metadata;
        if ("object" !== typeof eI || null === eI || !("lightingOverride" in eI)) return;
        const AI = eI.lightingOverride;
        return "boolean" === typeof AI ? AI : null === AI ? LI : void 0
      }(II, CL.e.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function XH(II, LI) {
      return II.stack = LI.stack, II
    }

    function aH(II) {
      return II.session ? cu.forJoin(II.session.gameNameWithVariation) : Promise.resolve()
    }

    function KH(II, LI) {
      cu.ahead(II, LI)
    }

    function SH(II, LI) {
      return (0, Ge.r)(LI), new Promise(((eI, AI) => {
        const XI = () => {
          AI((0, Ge.f)(LI))
        };
        LI.addEventListener("abort", XI, {
          once: !0
        }), II.then((II => {
          LI.removeEventListener("abort", XI), eI(II)
        }), (II => {
          LI.removeEventListener("abort", XI), AI(II)
        }))
      }))
    }

    function fH() {
      GH(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function GH(II) {
      var LI, eI, AI;
      let XI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var aI;
      (null !== uy && vH(), Nv(null === II ? "left" : "replaced"), null === II && BT.done(), null === (LI = XT) || void 0 === LI || LI.left(), function() {
        const II = py;
        null !== II && qH(II, "left")
      }(), null === yu || yu.left) || (yu.left = !0, null === (aI = (0, IL.l)()) || void 0 === aI || aI.socketLeft(), (0, HI.p)({
        websocketUrl: null
      }));
      Ty && (0, Ge.l)(Ty, new DOMException("the join was left", "AbortError")), hH(null !== II), null === (eI = Mu) || void 0 === eI || eI.leave();
      const KI = uy;
      null !== II && CK.c.setGame(II.game), cH(null, null !== (AI = null === II || void 0 === II ? void 0 : II.controller) && void 0 !== AI ? AI : null), (0, UK.c)().leave(XI), null === KI || void 0 === KI || KI.leave(), null === II && (TH = !0, HH()), BH(0), (0, ee.c)()
    }

    function uH() {
      return null !== bG && 0 !== (bG.headerWord(aA.R.LoadSteps) & aA.$.PlayerBound) && bv() && !WT.isShown()
    }

    function yH() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const LI = performance.now();
      return (0, FA.j)(II, LI - ny, LI - Dy)
    }
    let TH = !1;

    function HH() {
      const II = bG;
      !TH || ou || DT || (TH = !1, jT || null === II || II.isStopped || II.releaseLeftGame())
    }

    function vH() {
      if (null !== IT) try {
        IT.joinedGameChanging()
      } catch (II) {
        Cv(II)
      }
    }

    function cH(II, LI) {
      null !== LI && LI !== Ty && (UT = document.hidden), null === II ? sT.end() : null === uy && sT.join(uH), II !== uy && vH(), uy = II, Ty = LI, CT.joined(II), null === uy && null === Ty || (TH = !1), null === uy && null === Ty && CK.c.setGame(void 0)
    }

    function JH(II) {
      cH(II, Ty)
    }

    function BH(II) {
      const LI = bG;
      return null !== xG && !jT && null !== LI && !LI.isStopped && (!!xG(yL.k, 0, (0, yL.A)(II)) && (Ay = !0, 0 === II || ou || nv(LI, !1, "all"), !0))
    }

    function hH() {
      var II, LI;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, oA.h)();
      const eI = null !== (II = null === (LI = hy) || void 0 === LI ? void 0 : LI.overflow) && void 0 !== II ? II : null;
      hy = null, null !== eI && (0, qA.reportEventOverflow)(eI, eu)
    }

    function pH() {
      null !== uy || null !== Ty ? fH(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : QH()
    }

    function zH(II, LI) {
      console.warn(`${CG} the event buffer refused records in ${LI} frames (categories ${II})`), jT || (null !== hy ? dH(hy, II, LI) : null !== Ty && function(II, LI, eI) {
        var AI;
        const XI = function(II, LI) {
          return null === II ? "drop" : II.activated ? "keep" : 0 !== (LI & aA.F.NetSession) ? "fail" : "drop"
        }((null === (AI = ly) || void 0 === AI ? void 0 : AI.join) === II ? ly : null, LI);
        "keep" === XI ? Fy = {
          mask: LI,
          frames: eI
        } : "fail" === XI && (0, Ge.l)(II, new Error("the join's net session was lost to an event overflow"))
      }(Ty, II, LI))
    }

    function dH(II, LI, eI) {
      const AI = II.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      AI.frames += eI, AI.acks++, AI.mask |= LI;
      const XI = function(II, LI, eI) {
        if (0 === (II & aA.F.NetSession)) return "none";
        const AI = null !== LI.rejoinedAt && eI - LI.rejoinedAt < xa;
        return null === LI.rejoin || AI ? "fail" : "rejoin"
      }(LI, II, performance.now());
      "none" !== XI && queueMicrotask((() => {
        if (hy !== II) return;
        const LI = "rejoin" === XI && yH();
        AI.outcome = LI ? "rejoined" : "failed", FH(function(II, LI) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: II,
            automaticallyReconnect: LI,
            requiresRefresh: !1
          }
        }(null !== II.rejoin, LI), II.rejoin, LI), fH(), LI && (Wy = performance.now())
      }))
    }

    function CH() {
      nT && function(II, LI) {
        let {
          mesh: eI,
          worldgen: AI,
          modelPool: XI
        } = II;
        "landingPage" === LI ? (null === eI || void 0 === eI || eI.stopWorkers(), null === AI || void 0 === AI || AI.stopWorker(), null === XI || void 0 === XI || XI.stopWorkers()) : ((0, CL.j)(LI) || "inGame" === LI) && (null === eI || void 0 === eI || eI.restartWorkers(), null === XI || void 0 === XI || XI.startWorkers())
      }({
        mesh: Bu,
        worldgen: Hu,
        modelPool: su
      }, CL.e.get("gameState"))
    }

    function wH(II) {
      DT = II, OT && mH(OT, II), HH()
    }

    function mH(II, LI) {
      II.style.visibility = LI ? "visible" : "hidden"
    }

    function UH(II) {
      var LI;
      const eI = II.roomName,
        AI = null !== (LI = II.joinOptions.lobbyName) && void 0 !== LI ? LI : null;
      return () => {
        LH(eI, AI)
      }
    }

    function sH() {
      return eI.e(156).then((() => eI(55451))).then((II => {
        let {
          invalidateGuestTrafficCode: LI
        } = II;
        return LI()
      })).catch((II => {
        console.warn(`${CG} the cached traffic code could not be dropped`, II)
      }))
    }

    function WH(II, LI, eI) {
      var XI, aI, KI;
      let SI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (jT) return;
      if ((null === (XI = hy) || void 0 === XI ? void 0 : XI.conn) !== II) return void(null !== Ty && jy.set(II, {
        code: LI,
        reason: eI
      }));
      Nv("lost");
      const fI = (null === (aI = dT) || void 0 === aI ? void 0 : aI.conn) !== II,
        {
          rejoin: GI,
          game: uI,
          joinedAt: yI
        } = hy;
      hH(), RH();
      const TI = (0, GL.e)(LI, (0, Ra.g)(II));
      if (console.info(`${CG} the game's connection closed with code ${LI} (${null!==(KI=TI.name)&&void 0!==KI?KI:"unrecognised"})`), LI === AI.e.gameOrPluginKick.code || SI || (0, qA.reportDisconnect)(TI, eu, {
          closeReason: eI,
          sinceJoinedMs: performance.now() - yI,
          game: uI
        }), TI.requiresRefresh) {
        const II = "outdatedVersion" === TI.name,
          eI = new Error(`the game's connection closed with code ${LI}`),
          AI = () => null === hy && null === Ty;
        return void Wc({
          site: qA.JOIN_SITE,
          error: eI,
          outdated: II
        }, (() => {
          AI() && FH(TI, null, !1)
        }), {
          stillWanted: AI
        })
      }
      const HI = TI.canReconnect ? GI : null,
        vI = null !== HI && (TI.automaticallyReconnect || fI && UT && "inactivity" === TI.name) && yH(LI);
      FH(TI, HI, vI)
    }

    function FH(II, LI, eI) {
      var XI;
      let aI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (ZT) return;
      CK.c.unwantedLeave(eI && null !== LI && 0 === My.size), null === (XI = Oy) || void 0 === XI || XI.abort();
      const KI = new AbortController;
      Oy = KI;
      const SI = null === LI ? null : () => {
        KI.signal.aborted || (KI.abort(), LI())
      };
      if (eI && null !== SI) {
        const LI = II.code === AI.e.roomOutOfMemory.code;
        ny = performance.now(), LI && (Dy = ny);
        const eI = new Ye.c(FA.c, (() => {
          ny = performance.now(), LI && (Dy = ny), SI()
        }));
        KI.signal.addEventListener("abort", (() => {
          eI.stop()
        }))
      }
      const fI = {
        code: II.code,
        name: II.name,
        reason: II.reason,
        reasonKey: aI.reasonKey,
        reconnect: SI,
        reconnecting: eI,
        requiresRefresh: II.requiresRefresh,
        canPlayAgain: aI.canPlayAgain
      };
      if (My.size > 0)
        for (const AI of [...My]) try {
          AI(fI)
        } catch (GI) {
          console.error(`${CG} an unwanted-leave listener threw`, GI)
        } else QL((0, ML.i)(II, null !== SI, eI), KI.signal).then((LI => {
          LI && (null !== SI ? SI() : II.requiresRefresh && (0, dL.h)())
        }))
    }
    const lH = {
      attachSocket: II => jH(II),
      onConnection: II => (Qy.add(II), () => {
        Qy.delete(II)
      }),
      sendRaw: (II, LI) => {
        const eI = yu;
        return null !== eI && eI.conn === II && Ic(eI, LI)
      },
      leaveRoom: BH,
      closeSocket: II => {
        var LI;
        (null === (LI = yu) || void 0 === LI ? void 0 : LI.conn) === II && QH()
      },
      flushNet: iH
    };

    function nH(II) {
      var LI;
      let {
        aux: eI,
        payload: AI
      } = II;
      null === (LI = bG) || void 0 === LI || LI.queueOptions(eI, AI)
    }

    function DH(II, LI) {
      nH(function(II, LI) {
        return qK = II ? {
          preventMovement: LI
        } : null, II ? tK(LI) : {
          aux: XA.gc.AdEnd,
          payload: RK
        }
      }(II, LI))
    }

    function OH(II) {
      var LI;
      Sy = II, null === (LI = bG) || void 0 === LI || LI.setUiPrefs(II)
    }

    function MH(II, LI) {
      Lu.setMaster(II, LI)
    }

    function NH(II) {
      var LI;
      fy = II, null === (LI = bG) || void 0 === LI || LI.setEnvPrefs(II)
    }

    function ZH(II) {
      var LI;
      Gy = II, null === (LI = bG) || void 0 === LI || LI.setLookPrefs(II)
    }

    function jH(II) {
      var LI;
      let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(II.url).origin,
        AI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (II.readyState === WebSocket.CLOSING || II.readyState === WebSocket.CLOSED) return console.warn(`${CG} a closing or closed socket can't be attached`), null;
      const XI = bG;
      if (!XI || XI.isStopped) return console.warn(`${CG} no core is running to attach a socket to`), II.close(), null;
      if (null === (0, IL.l)()) return console.warn(`${CG} the game has not started to attach a socket to`), II.close(), null;
      if (Eu > XA.K) return console.warn(`${CG} this core has attached all the sockets it can; reload to play on`), II.close(), null;
      if (Ay && !ou && (nv(XI, !1, "all"), XI.isStopped || jT)) return II.close(), null;
      QH();
      const aI = Eu++;
      if (!kH(XI, "open", aI, AI ? XA.ec.Resume : 0)) return II.close(), null;
      AI || kI.c.reset(), ly = null === Ty ? null : {
        join: Ty,
        conn: aI,
        activated: !1
      }, II.binaryType = "arraybuffer";
      const KI = new iA((() => {
          ! function(II, LI) {
            if (yu !== LI || II.isStopped || null === xH(LI, DG)) return;
            LI.detach(), yu = null, EH(II, LI, DG, "", !0), LI.ws.close()
          }(XI, SI)
        })),
        SI = {
          ws: II,
          conn: aI,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: AI,
          token: null,
          detach: () => {
            KI.dispose(), II.removeEventListener("message", fI), II.removeEventListener("open", GI), II.removeEventListener("close", uI)
          }
        },
        fI = II => {
          if (II.data instanceof ArrayBuffer) {
            var LI;
            const eI = new Uint8Array(II.data);
            KI.heard(), SI.token = null !== (LI = (0, VA.e)(eI)) && void 0 !== LI ? LI : SI.token,
              function(II, LI, eI) {
                pc(II, (() => {
                  II.rings.net.writeFrame(LI, eI) || II.crash(CA.w, `a socket frame of ${eI.byteLength} bytes did not fit the net-in ring`)
                }));
                const AI = II.rings.net.cursor >= nG;
                !mc() && (AI || II.netWrittenSinceFrame >= lG) && nv(II, !1, document.hidden ? "all" : "budget", !0, "socket");
                sc(II)
              }(XI, aI, eI)
          }
        },
        GI = () => {
          AI || (0, cI.S)("wasm_socket_open", performance.now());
          for (const LI of SI.pending.splice(0)) II.send(LI);
          SI.pendingBytes = 0
        },
        uI = II => {
          if (yu === SI && XI.rings.net.cursor > 0 && nv(XI, !1, "all"), yu === SI) {
            if (SI.detach(), yu = null, EH(XI, SI, II.code, II.reason) || VH(XI, SI)) return;
            kH(XI, "close", aI), YH(aI, SI.left), WH(aI, II.code, II.reason)
          }
        };
      return II.addEventListener("message", fI), II.addEventListener("open", GI), II.addEventListener("close", uI), yu = SI, null === (LI = (0, IL.l)()) || void 0 === LI || LI.socketAttached(aI), (0, HI.p)({
        websocketUrl: eI
      }), aI
    }

    function QH() {
      const II = yu;
      if (!II) return;
      const LI = bG,
        eI = II.resume;
      eI && (iH(), yu !== II) || (yu = null, II.detach(), II.ws.close(), null !== LI && (VH(LI, II) || eI && EH(LI, II, OG)) || (null !== LI && kH(LI, "close", II.conn), YH(II.conn, II.left)))
    }

    function iH() {
      const II = bG;
      null !== II && !II.isStopped && !jT && !ou && II.rings.net.cursor > 0 && nv(II, !1, "all")
    }

    function VH(II, LI) {
      var eI;
      if (!LI.resume) return !1;
      const AI = py;
      return null !== AI && null !== LI.token && "" !== LI.token && (AI.pendingHold = {
        conn: LI.conn,
        token: `${AI.roomId}:${LI.token}`
      }), kH(II, "close", LI.conn), null === (eI = (0, IL.l)()) || void 0 === eI || eI.socketDetached(LI.conn), !0
    }

    function EH(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const aI = xH(LI, eI);
      if (null === aI) return !1;
      const {
        held: KI,
        token: SI,
        game: fI,
        joinedAt: GI
      } = aI;
      if (!kH(II, "close", LI.conn, XA.P.Held)) return !0;
      console.warn(`${CG} the game's connection ${XI?"went silent":`dropped with code ${eI}`}, holding it`);
      const uI = {
        closeReason: AI,
        sinceJoinedMs: performance.now() - GI,
        game: fI
      };
      return (0, qA.reportDisconnect)((0, GL.e)(eI), eu, uI, XI ? "silent" : void 0), KI.heldConn = LI.conn, KI.dropCode = eI, KI.pendingHold = {
        conn: LI.conn,
        token: `${KI.roomId}:${SI}`
      }, ou || nv(II, !1, "all"), !0
    }

    function xH(II, LI) {
      const eI = py,
        XI = hy,
        aI = II.token;
      return null === eI || null === XI || jT || II.left || XI.conn !== II.conn || null === aI || "" === aI ? null : (0, AI.k)(LI) && eI.resume.canHoldSeat() ? {
        held: eI,
        token: aI,
        game: XI.game,
        joinedAt: XI.joinedAt
      } : null
    }

    function YH(II, LI) {
      var eI;
      null === (eI = (0, IL.l)()) || void 0 === eI || eI.closeGame(II), (0, rK.c)().close(II), LI || (0, HI.p)({
        websocketUrl: null
      })
    }

    function rH() {
      const II = sy;
      if (null === II) return;
      const LI = (0, IL.l)();
      jT || null === LI || LI.qD(II) ? sy = null : performance.now() - Xy.pause >= jG && (Xy.pause = performance.now(), console.warn(`${CG} the cmd ring had no room for SetPaused(${II}): written before the next frame`))
    }

    function RH() {
      const II = py;
      py = null, null === II || void 0 === II || II.resume.dispose()
    }

    function qH(II, LI) {
      var eI, AI;
      const {
        heldConn: XI
      } = II, aI = II.resume.resumingConn;
      II.heldConn = 0, II.pendingHold = null, py === II && (py = null), "left" === LI ? II.resume.leave() : II.resume.dispose(), 0 === Uy || (null === (eI = yu) || void 0 === eI ? void 0 : eI.conn) !== Uy || "left" === LI && (null === (AI = uy) || void 0 === AI ? void 0 : AI.conn) === Uy || bH(Uy), "gaveUp" === LI && 0 !== aI && bH(aI), 0 !== XI && "refused" !== LI && (console.info(`${CG} the game held through its drop ${"left"===LI?"was left":"is given up"}`), null === bG || bG.isStopped || kH(bG, "close", XI), YH(XI, !1))
    }

    function tH(II, LI) {
      const eI = LI.indexOf(":");
      return {
        roomId: eI < 0 ? II.roomId : LI.slice(0, eI),
        roomToken: LI.slice(eI + 1)
      }
    }

    function gH(II) {
      (0, hI.logClientMeasurement)("join_preload", II, {
        client: "wasm"
      })
    }

    function PH(II) {
      var LI;
      zy = II;
      const eI = II.replayOffer && my !== II.conn;
      wy = eI ? II.conn : 0, dy = eI || Cy.has(II.conn) ? 0 : II.conn, VI.admitted(), II.conn === Uy && (Uy = 0);
      const AI = py;
      null !== AI && (null === (LI = hy) || void 0 === LI ? void 0 : LI.conn) === II.conn && AI.resume.onInitialInfo(II)
    }

    function bH(II) {
      var LI;
      const eI = yu;
      (null === eI || void 0 === eI ? void 0 : eI.conn) === II && (eI.left = !0, null === (LI = (0, IL.l)()) || void 0 === LI || LI.socketLeft(), (0, HI.p)({
        websocketUrl: null
      }), BH(II) ? setTimeout((() => {
        yu === eI && QH()
      }), yL.h) : QH())
    }

    function kH(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        XI = !1;
      return pc(II, (() => {
        const {
          net: aI
        } = II.rings;
        XI = "open" === LI ? aI.writeOpen(eI, AI) : aI.writeClose(eI, AI), XI || II.crash(CA.w, `a socket ${LI} did not fit the net-in ring`)
      })), XI
    }

    function oH(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const XI = "noContext" === LI ? "noContext" : "blockedAfterLoss" === LI ? "graphicsLost" : II;
      (0, qA.showUnsupported)(XI, "unsupported", eI, {
        ...AI,
        decline: LI
      })
    }
    const Iv = 1500;

    function Lv(II) {
      return (0, hA.D)(II) && (0, hA.G)(II)
    }
    const ev = "wasmNoContextWaited";

    function Av(II, LI) {
      const eI = (0, hA.G)(II),
        AI = eI ? (0, hA.Qb)() : "",
        XI = LI || (0, hA.Cb)(AI) ? "blockedAfterLoss" : eI ? "noContext" : "unsupported",
        aI = `No WebGPU or WebGL2, and WebGL1 lacks ${II.missing.join(", ")}`;
      return {
        decline: XI,
        detail: "" === AI ? aI : `${aI}; ${AI}`,
        details: {
          missing: II.missing.join(",")
        },
        retries: "unsupported" !== XI && nT
      }
    }
    const Xv = "; again after a reload";

    function av() {
      try {
        ec()
      } catch (II) {
        console.warn(`${CG} stopping before the reload threw`, II)
      }
    }

    function Kv(II) {
      console.warn(`${CG} ${II}: reloading once more onto the wasm client`), (0, iK.t)(), (0, qA.flushCrashReports)(dL.d).then(dL.h, dL.h)
    }

    function Sv() {
      return nT && "address" !== oL.p.reason
    }

    function fv(II, LI, eI, AI) {
      return Ry(II, LI, eI, AI)
    }

    function Gv() {
      null === gy || null === bG || bG.isStopped || jT || null !== Fu || null === xG || (Fu = gy(xG, Tv, Hv().follow))
    }

    function uv() {
      var II, LI, eI;
      return null !== (II = null === (LI = oG) || void 0 === LI || null === (eI = LI.textures) || void 0 === eI ? void 0 : eI.files()) && void 0 !== II ? II : null
    }

    function yv(II) {
      Hv().follow((LI => {
        null !== LI && Promise.all([Promise.all([eI.e(297), eI.e(62)]).then((() => eI(55522))), (0, iK.U)()]).then((II => {
          let [{
            followPagePackFiles: eI
          }, AI] = II;
          const XI = null === AI || (0, hA.D)(AI) ? "webgl" : AI.backend;
          eI(LI, dK.h, XI, (II => {
            dK.h.setPageFiles(II)
          }), Tv)
        }), (LI => {
          console.warn(`${CG} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, LI), II()
        }))
      }))
    }

    function Tv(II, LI) {
      console.warn(`${CG} ${II}`, LI)
    }

    function Hv() {
      return kG ??= new GS({
        load: II => Promise.all([eI.e(297), eI.e(77)]).then((() => eI(55525))).then((LI => {
          let {
            startPageTexturePackFeed: eI
          } = LI;
          return eI(Tv, II)
        })),
        store: rI.d,
        report: II => {
          Su.then((() => {
            (0, qA.reportTexturePackFeedLoadFailure)(II, eu)
          }))
        }
      }), kG
    }
    const vv = II => Hv().follow(II);

    function cv() {
      return Hv().loaded()
    }
    const Jv = function(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          XI = 0;
        return async function(aI, KI) {
          let SI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const fI = ++XI,
            GI = AI() + LI,
            uI = await
          function(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((AI => {
              const XI = setTimeout((() => {
                AI(null), II.then((II => {
                  null !== II && (II.joinedWithout(), eI(II))
                }))
              }), LI);
              II.then((II => {
                clearTimeout(XI), AI(II)
              }))
            }))
          }(II(aI), LI, (II => {
            fI === XI && SI() && KI(II, AI() + LI).catch((II => {
              eI("the texture pack step after the join failed", II)
            }))
          }));
          return null === uI ? null : KI(uI, GI)
        }
      }((II => (0, EL.l)(II) ? Hv().request() : Hv().forJoin()), fS.d, Tv),
      Bv = function(II, LI) {
        let eI = !1;
        return {
          setGamePackConfirm: II => {
            eI = null !== II, LI(II)
          },
          packStep: (LI, AI, XI) => II(LI, AI, (() => eI && XI()))
        }
      }(Jv, (II => {
        Hv().setGamePackConfirm(II)
      }));

    function hv(II) {
      Bv.setGamePackConfirm(II)
    }

    function pv() {
      if (jT || null !== IT || null === Py || null === oy) return;
      const {
        backend: II,
        canvas: LI,
        fallbackReason: eI,
        adapterVendor: AI
      } = oy, XI = Py;
      Py = null;
      try {
        IT = XI({
          backend: II,
          canvas: LI,
          fallbackReason: eI,
          adapterVendor: AI,
          joinedGame: () => jT ? null : uy,
          canSend: () => !jT && null !== uy && uy.conn === dy,
          inGame: dv,
          shaderPackReach: () => {
            var II, LI;
            return null !== (II = null === (LI = Mu) || void 0 === LI ? void 0 : LI.reachInJoinedGame()) && void 0 !== II ? II : null
          },
          shaderPackImpl: () => {
            var II, LI;
            return null !== (II = null === (LI = Mu) || void 0 === LI ? void 0 : LI.implInJoinedGame()) && void 0 !== II ? II : null
          },
          shaderPackSpotFrames: () => {
            var II, LI;
            return null !== (II = null === (LI = bG) || void 0 === LI ? void 0 : LI.shaderPackSpotFrames()) && void 0 !== II ? II : null
          },
          yR: () => lu,
          msaa: () => ky > 1,
          writeCmd: (II, LI, eI) => null !== xG && xG(II, LI, eI),
          sendWrittenCmds: Fv,
          takeFailedMeshJobs: () => {
            var II, LI;
            return null !== (II = null === (LI = Bu) || void 0 === LI ? void 0 : LI.takeFailedMeshJobs()) && void 0 !== II ? II : 0
          },
          readLoadCounts: II => {
            var LI, eI;
            return null !== (LI = null === (eI = bG) || void 0 === eI ? void 0 : eI.readLoadCounts(II)) && void 0 !== LI && LI
          },
          readWorldgenCounts: II => {
            var LI, eI;
            return null !== (LI = null === (eI = bG) || void 0 === eI ? void 0 : eI.readWorldgenCounts(II)) && void 0 !== LI && LI
          },
          mainStalled: (II, LI, eI, AI) => {
            (0, qA.reportMainStall)(II, LI, eI, AI, eu)
          },
          JR: II => {
            var LI, eI, AI;
            return null !== (LI = null === (eI = Yy) || void 0 === eI || null === (AI = eI.JR) || void 0 === AI ? void 0 : AI.call(eI, II)) && void 0 !== LI ? LI : -1
          }
        })
      } catch (aI) {
        console.error(`${CG} the frame telemetry didn't start`, aI)
      }
    }

    function zv(II, LI) {
      try {
        var eI, AI, XI;
        const aI = iy && null !== (eI = null === (AI = bG) || void 0 === AI || null === (XI = AI.lastHeader) || void 0 === XI ? void 0 : XI.renderPending) && void 0 !== eI ? eI : 0;
        (0, Ca.i)(LI, II, dv() && !(null !== qK), aI)
      } catch (aI) {
        (0, Ca.y)(), console.error(`${CG} the quality steps stopped`, aI)
      }
    }

    function dv() {
      return null !== uy && dT === uy && !jT
    }

    function Cv(II) {
      const LI = IT;
      IT = null;
      try {
        null === LI || void 0 === LI || LI.stop()
      } catch {}
      console.error(`${CG} the frame telemetry threw: it stops`, II)
    }

    function wv(II) {
      var LI, eI, AI, XI;
      if ((0, rK.c)().fire(II), "message" === II.type) {
        if (Ly++, II.Xy === XA.Hc.ERROR && null !== Ty) {
          var aI;
          const {
            text: LI,
            dropsCache: eI
          } = (0, GL.j)((new TextDecoder).decode(II.payload));
          Ny ||= eI, (null === (aI = ly) || void 0 === aI ? void 0 : aI.conn) === II.conn && (Zy = LI)
        } else if (II.Xy === aA.Bc.ResumeComplete) {
          var KI;
          my = II.conn, II.conn === wy && (wy = 0, dy = Cy.has(II.conn) ? 0 : II.conn), null === (KI = py) || void 0 === KI || KI.resume.onResumeComplete(II.conn)
        }
        return
      }
      II.phase === XA.R.Left ? ey = II.conn : II.phase === XA.R.Activated && (null === (LI = ly) || void 0 === LI ? void 0 : LI.conn) === II.conn ? ly.activated = !0 : II.phase === XA.R.Resumed ? function(II) {
        var LI, eI;
        Uy = II;
        const AI = py;
        if (null === AI || 0 === AI.heldConn || (null === (LI = yu) || void 0 === LI ? void 0 : LI.conn) !== II || !yu.resume || null === hy) return;
        console.info(`${CG} the game resumed on conn ${II}, waiting for its InitialInfo`);
        const XI = AI.heldConn;
        AI.heldConn = 0, yu.resume = !1, hy.conn = II, (null === (eI = Jy) || void 0 === eI ? void 0 : eI.conn) === XI && (Jy = {
          conn: II,
          info: Jy.info
        }), kI.c.apply({
          shopInfo: null,
          _shopVersion: xL.e
        })
      }(II.conn) : II.phase === XA.R.Held ? function(II) {
        var LI;
        const eI = py,
          AI = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.pendingHold) && void 0 !== LI ? LI : null;
        if (null !== eI && null !== AI && AI.conn === II) return eI.pendingHold = null, eI.heldConn = II, Uy = 0, console.warn(`${CG} the core holds the game, reconnecting`), void eI.resume.onDropped(AI.token);
        if (II === Uy) {
          Uy = 0;
          const LI = bG;
          null === LI || LI.isStopped || (console.info(`${CG} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), kH(LI, "close", II))
        }
      }(II.conn) : II.phase === XA.R.Closed && (null === (eI = py) || void 0 === eI || null === (AI = eI.pendingHold) || void 0 === AI ? void 0 : AI.conn) === II.conn && (py.heldConn === II.conn ? function(II) {
        const LI = II.heldConn,
          eI = II.dropCode;
        qH(II, "refused"), console.info(`${CG} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          YH(LI, !1), WH(LI, eI, "", !0)
        }))
      }(py) : py.pendingHold = null), II.phase !== XA.R.Held && II.phase !== XA.R.Left && II.phase !== XA.R.Closed || (Cy.add(II.conn), II.conn === dy && (dy = 0));
      const SI = Object.keys(XA.R).find((LI => XA.R[LI] === II.phase)),
        fI = 0 === II.code ? "" : ` (code ${II.code})`;
      console.info(`${CG} conn ${II.conn}: ${null!==SI&&void 0!==SI?SI:II.phase}${fI}, ${Ly} raw messages so far`), (null === (XI = uy) || void 0 === XI ? void 0 : XI.conn) !== II.conn || II.phase !== XA.R.Left && II.phase !== XA.R.Closed || JH(null), cy !== II.conn || II.phase !== XA.R.Left && II.phase !== XA.R.Closed || (cy = null, null === uy && null === Ty && CK.c.setGame(void 0));
      for (const uI of [...Qy]) try {
        uI(II.conn, II.phase, II.code)
      } catch (GI) {
        (0, KA.n)(GI, `${CG} a connection listener threw`)
      }
    }

    function mv(II, LI, eI, AI, XI, aI) {
      var KI;
      if ((0, iK.h)()) return;
      const SI = LI === XA.Pc.WEBGPU,
        fI = AI === XA.Pc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        GI = AI === XA.Pc.RESTORE_LOST,
        uI = (0, zA.i)(Yy),
        yI = SI && "lost" === fI && function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Be.j)((0, ce.l)()),
            eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== LI || void 0 === II || !(0, we.o)(II)) && (0, Ie.e)(Ue, eI, se)
        }(null === uI || void 0 === uI ? void 0 : uI.message),
        HI = SI && (0, Be.n)(Ey.adapter, eI, "lost" === fI, GI && !yI);
      null === (KI = eT) || void 0 === KI || KI.reload(SI, eI, fI, null === uI || void 0 === uI ? void 0 : uI.message);
      const vI = SI && !yI ? (0, hA.Eb)(fI, XI, uI) : null;
      if (null !== vI) {
        (0, qA.countRenderLost)(fI, uI, Ey);
        const LI = void 0 === uI ? "" : ` (${uI.message})`;
        return void II.crash(qA.RENDER_RELOAD_SITE, new Error(`${(0,qA.renderReloadMessage)("webgpu",fI,eI)} and ${vI}${LI}`))
      }
      const cI = SI ? "webgpu" : "webgl1" === aI ? "webgl1" : "webgl";
      if ("lost" === fI && (0, iK.z)(), !SI) {
        if (FT.gaveUp(), !(0, oL.j)()) {
          (0, qA.countRenderLost)(fI, uI, Ey);
          const LI = void 0 === uI ? "" : ` (${uI.message})`;
          return void II.crash(qA.RENDER_RELOAD_SITE, new qA.GraphicsLostError(`${(0,qA.renderReloadMessage)(cI,fI,eI)} and ${oL.e}${LI}`))
        }
        console.warn(`${CG} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, qA.reportRenderReload)(cI, eI, eu, {
        from: "game",
        cause: fI,
        restoreLost: GI,
        adapterRemembered: HI,
        error: uI,
        context: Ey,
        session: Hc(II.sunShadowsHeld()),
        hiddenRestores: We.e.restored,
        hiddenKillRetry: yI,
        hiddenRestoreFallback: AI === XA.Pc.LOST ? We.e.fallback : null
      }), (0, iK.t)();
      const JI = (0, TI.d)();
      let BI = !1;
      const hI = () => {
        BI || (BI = !0, SI && "lost" !== fI ? Wv() : lT.reload(Wv, SI))
      };
      let pI = null;
      const zI = (0, TI.n)((() => {
        null !== pI && clearTimeout(pI), JI ? setTimeout(hI, sv) : hI()
      }));
      !BI && JI && (pI = setTimeout((() => {
        zI(), hI()
      }), Uv))
    }
    const Uv = 9e4,
      sv = 1e3;

    function Wv() {
      (0, iK.t)(), lT.forget(), null === uy && null === Ty || (0, HX.f)(), queueMicrotask((() => {
        av(), (0, qA.flushCrashReports)(dL.d).then(dL.h, dL.h)
      }))
    }

    function Fv() {
      const II = bG;
      null === II || II.isStopped || null === yu || ou || !II.hasPendingCommands() || nv(II, !1, "budget")
    }

    function lv(II) {
      var LI;
      const eI = uy;
      II.persisted || null === eI || (null === (LI = yu) || void 0 === LI ? void 0 : LI.conn) !== eI.conn || yu.left || eI.leave()
    }

    function nv(II, LI, AI) {
      let XI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const KI = ou;
      ou = !0;
      try {
        const SI = II.rings.net.cursor >= nG;
        SI && "all" !== AI && !document.hidden && fc("backlog", `a shown tab's net-in is ${II.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(II, LI, AI, XI, aI, KI) {
          var SI, fI, GI, uI, yI;
          if (jT) return !1;
          const TI = "animationFrame" === aI && !KI,
            HI = performance.now();
          if (pc(II, Ov), jT || II.isStopped) return !1;
          kv() && iu("modelsIn");
          rH(), xu = performance.now();
          const vI = xu;
          ey = null, Ay = !1, (0, oI.N)(), null === (SI = wu) || void 0 === SI || SI.beforeFrame(), Za(xu, II), (0, oI.I)(xu, Mv), ku = !0;
          const JI = LI && bv();
          var hI;
          null !== Au && null !== We.e.beforeFrame(Au, xu, "game", JI) && (null === (hI = xy) || void 0 === hI || hI(II));
          let pI;
          const zI = tu;
          tu = TI ? qu : Ru;
          try {
            pI = II.frame(xu, JI, AI)
          } finally {
            ku = !1, tu = zI
          }
          if (!pI) return !1;
          const dI = II.lastFrameKind;
          null === (fI = eT) || void 0 === fI || fI.frame(II, dI, {
            enteredMs: HI,
            coreStartMs: vI,
            caller: aI,
            netAll: AI,
            nested: KI,
            skippedAnimationFrames: Iy
          }), KI || (Iy = 0);
          by.observe(null !== (GI = null === (uI = II.lastHeader) || void 0 === uI ? void 0 : uI.chunksCancelled) && void 0 !== GI ? GI : 0);
          const CI = (0, de.b)(dI);
          (function(II) {
            null !== qS && qS.afterFrame(performance.now(), II)
          })(CI), null === (yI = AT) || void 0 === yI || yI.frame(II, xu), LI && (mT = CI);
          CI && ((0, PL.e)(), (0, ce.e)(xu), gu = xu, JT.frame(xu), sT.end());
          if (null !== IT) try {
            IT.frameRan(II, xu, performance.now(), dI)
          } catch (mI) {
            Cv(mI)
          }
          "drawn" === dI && Pv() && function() {
            for (const II of [...ZK]) II()
          }();
          II.forEachNetOut(ov);
          const wI = yu;
          null !== ey && (null === wI || void 0 === wI ? void 0 : wI.conn) === ey && Ic(wI, yL.l);
          gv(II), CT.watching && function(II) {
            const LI = CT.frame(dT, II.headerWord(aA.R.LoadSteps));
            if (null === LI) return;
            setTimeout((() => {
              uy === LI && dT !== LI && (0, cI.A)()
            }), 0)
          }(II);
          (function(II) {
            const LI = 0 !== (II.headerWord(aA.R.LoadSteps) & aA.$.JoinPreload);
            LI !== vy && (vy = LI, (0, qA.setCrashAdPreload)(LI), (0, oA.N)())
          })(II), LI && (! function(II) {
            var LI, AI, XI, aI, KI;
            if (null === uy || !bv()) return;
            const SI = II.headerWord(aA.R.LoadSteps);
            null === cT || dT === uy && !cT.frame(xu, 0 !== (SI & aA.bb.TerrainDrawn)) || (cT = null);
            if (0 === (SI & aA.$.PlayerBound)) return;
            const fI = II.lastHeader,
              GI = !iy || 0 === (null === fI || void 0 === fI ? void 0 : fI.renderPending);
            !GT && GI && (GT = !0, performance.mark(FG));
            if (dT === uy) return;
            const uI = null !== (LI = null === fI || void 0 === fI ? void 0 : fI.firstView) && void 0 !== LI ? LI : XA.ib.NotYet;
            if (iy && uI === XA.ib.NotYet) return void(0, pX.o)();
            if (fT && (!0 !== (null === (AI = (0, IL.l)()) || void 0 === AI ? void 0 : AI.isSessionLive) || !GI)) return;
            var yI;
            dT = uy, sT.shown(), (0, UK.c)().view(), iy && null !== hy && (0, ra.f)(hy.game, null !== (yI = II.firstViewTerrainCodes()) && void 0 !== yI ? yI : []);
            const TI = uy;
            if (setTimeout((() => {
                if (uy === TI) {
                  const II = performance.now();
                  (0, pX.l)((() => {
                    uy === TI && (0, cI.w)(II)
                  }))
                }
              }), 0), null === (XI = Mu) || void 0 === XI || XI.playable(), function() {
                clearTimeout(uu), uu = setTimeout((() => {
                  dv() && Cc((II => {
                    let {
                      prefetchWorldgenWorker: LI
                    } = II;
                    LI()
                  }))
                }), VG)
              }(), Ee(TI, wc), fT) return;
            fT = !0, BT.done(), JT.shown(), performance.mark(gK.c), null === (aI = AT) || void 0 === aI || aI.view(), wS((() => su)), (0, RX.q)("render") && Promise.all([eI.e(104), eI.e(65)]).then((() => eI(7454))).then((II => {
              let {
                renderDebugPlayable: LI
              } = II;
              LI()
            }), (II => {
              console.warn("The render debug topic didn't load", II)
            }));
            const HI = Math.round(performance.now()),
              vI = II.readViewQueuedPrograms();
            null !== vI && (0, cI.S)("wasm_view_links", HI, (0, BI.hc)(vI));
            const JI = null === vT || null === TT ? 0 : Math.max(0, TT - vT),
              hI = null === vT ? null : Math.max(0, HI - vT),
              pI = iy ? II.readFirstViewWait(JI, null !== hI && void 0 !== hI ? hI : 0) : null;
            null !== pI && (0, cI.P)(pI);
            let zI = null;
            if (iy && uI !== XA.ib.Drawn) {
              const LI = uI === XA.ib.HeldBackstop ? "held_draws" : "long",
                {
                  cause: eI
                } = Rv(II);
              if (console.warn(`${CG} playable at ${HI} ms on the first view's ${LI} backstop, ${eI}: it wasn't drawn whole in time`), zI = {
                  backstop: LI,
                  cause: eI
                }, (0, cI.S)("wasm_view_backstop", HI, `${LI}:${eI}`), "long" === LI) {
                var dI, CI;
                const LI = null !== (dI = null === (CI = hy) || void 0 === CI ? void 0 : CI.game) && void 0 !== dI ? dI : "";
                cT = new vX.b((() => {
                  const {
                    cause: eI,
                    census: AI
                  } = Rv(II);
                  (0, qA.reportFirstViewNoTerrain)(LI, eI, AI, eu), (0, kL.u)("noTerrain")
                }))
              }
            } else console.info(`${CG} playable at ${HI} ms${iy?"":" (no renderer)"}`);
            null === (KI = eT) || void 0 === KI || KI.playable({
              at: HI,
              sinceBoundMs: hI,
              rendererBound: iy,
              shownBy: zI
            }), setTimeout(ty, 0), (0, Ke.c)().catch((II => {
              console.error(`${CG} item sprites didn't load, so item particles show the missing texture`, II)
            })), TK.d.warm()
          }(II), CI && null !== uy && 0 !== (II.headerWord(aA.R.LoadSteps) & aA.bb.MeshLanded) && (wT = uy), (0, HK.j)(null !== uy && wT === uy && dT !== uy), (0, HK.m)(null !== uy), (0, HK.p)(null !== uy && dT === uy));
          (0, CA.T)(II, {
            worldgen: Hu,
            mesh: Bu
          }),
          function(II) {
            II.forEachEvent(Qa);
            for (const LI of ja) try {
              (0, Da.d)(LI)
            } catch (mI) {
              if ((0, KA.i)(mI)) {
                II.crashOn(CA.m, mI);
                break
              }
              console.error(`${Ma} an input action listener threw`, mI)
            }
            ja.length = 0
          }(II), XI && (0, ze.c)();
          return !II.isStopped
        }(II, LI, "all" === AI || SI, XI, aI, KI)
      } finally {
        ou = KI, KI || (ru = performance.now(), HH())
      }
    }

    function Dv(II) {
      console.error(`${CG} a frame-start listener threw`, II)
    }

    function Ov() {
      var II, LI, eI, AI;
      null === (II = Uu) || void 0 === II || II.drain(xG, YG), null === (LI = nu) || void 0 === LI || LI.drain(xG), null === (eI = Du) || void 0 === eI || eI.drain(performance.now()), qy(xG), null === (AI = Fu) || void 0 === AI || AI.drain()
    }

    function Mv(II) {
      console.error(`${CG} a before-frame listener threw`, II)
    }

    function Nv(II) {
      var LI, eI;
      const AI = bG;
      if (null === AI) return;
      if (iv()) return void JT.shown();
      const XI = JT.end(II, performance.now());
      if (null === XI) return;
      const {
        cause: aI,
        census: KI,
        loadSteps: SI
      } = Rv(AI), fI = {
        cause: aI,
        bound: 0 !== (SI & aA.$.PlayerBound),
        preload: 0 !== (SI & aA.$.JoinPreload),
        startupLoaded: bv(),
        renderPending: null !== (LI = null === (eI = AI.lastHeader) || void 0 === eI ? void 0 : eI.renderPending) && void 0 !== LI ? LI : 0,
        wait: AI.readFirstViewWait(0, 0),
        canvasEmpty: null !== oy && (0, cX.i)(oy.element, oy.canvas)
      };
      fI.bound && null === fI.wait && console.warn(`${CG} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, qA.reportFirstViewUnshown)(zT, XI, fI, KI, eu), "hidden" !== II && "pagehide" !== II || (0, qA.flushCrashReports)(dL.d)
    }

    function Zv() {
      document.hidden ? (UT = !0, Nv(Qv())) : JT.pageShown(performance.now())
    }

    function jv() {
      Nv(document.hidden ? Qv() : "pagehide")
    }

    function Qv() {
      return (0, UA.b)(performance.now()) ? "ad" : "hidden"
    }

    function iv() {
      var II;
      return !0 === (null === (II = bG) || void 0 === II ? void 0 : II.isStopped) || jT || (0, iK.h)()
    }

    function Vv() {
      var II, LI, eI;
      return null !== (II = null !== (LI = null === (eI = hy) || void 0 === eI ? void 0 : eI.game) && void 0 !== LI ? LI : Hy) && void 0 !== II ? II : ""
    }

    function Ev() {
      hT || (hT = !0, BT.start(performance.now(), document.hidden, Xu && null !== bG ? "core_ready" : "boot") && (pT = !0, document.addEventListener("visibilitychange", Yv), window.addEventListener("pagehide", rv), nT && (fI.i.subscribe("leftPlayPage", (() => {
        xv("left")
      })), fI.i.subscribe("joinFailed", (() => {
        BT.done()
      }))), (0, qA.warmCrashCounts)()))
    }

    function xv(II) {
      var LI, eI;
      if (iv() || "left" !== II && nT && !(0, mA.g)(window.location.pathname)) return void BT.done();
      const AI = performance.now(),
        XI = BT.end(II, AI);
      if (null === XI) return;
      const aI = null !== (LI = null === (eI = (0, TI.c)()) || void 0 === eI ? void 0 : eI.endedAt) && void 0 !== LI ? LI : null,
        KI = (0, TI.d)() ? "showing" : null !== aI && aI >= AI - XI.waitedMs ? "shown" : "none";
      (0, qA.reportBootUnshown)(Vv(), XI, {
        matchmaking: (0, Ae.d)(),
        pack: (0, JI.e)(),
        videoAd: KI
      }, eu), "hidden" !== II && "pagehide" !== II || (0, qA.flushCrashReports)(dL.d)
    }

    function Yv() {
      document.hidden ? xv("hidden") : BT.pageShown(performance.now())
    }

    function rv() {
      xv(document.hidden ? "hidden" : "pagehide")
    }

    function Rv(II) {
      const LI = (0, IL.l)(),
        eI = (0, IL.u)(),
        AI = null === LI || null === eI ? null : eI.readDrawCensus(LI.api),
        XI = II.headerWord(aA.R.LoadSteps);
      return {
        cause: (0, vX.j)(XI, AI),
        census: AI,
        loadSteps: XI
      }
    }
    const qv = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function tv(II) {
      return Object.entries(qv).filter((LI => {
        let [eI] = LI;
        return 0 !== (II & aA.bb[eI])
      })).map((II => {
        let [, LI] = II;
        return LI
      }))
    }

    function gv(II) {
      var LI;
      if (fT) return void
      function(II) {
        var LI;
        const eI = !0 === (null === (LI = ly) || void 0 === LI ? void 0 : LI.activated) ? ly.join : null,
          AI = yT.take(II.headerWord(aA.R.LoadSteps), {
            activated: eI,
            joining: Ty,
            joined: null !== uy
          });
        if (0 === AI) return;
        const XI = performance.now();
        for (const aI of tv(AI))(0, cI.G)(aI, XI)
      }(II);
      if (null === TT && bv() && (TT = performance.now()), null === uy || 0 === (II.headerWord(aA.R.LoadSteps) & aA.$.PlayerBound) ? vT = null : vT ??= performance.now(), null === Ty && null === uy) return;
      null === TT || HT || (HT = !0, (0, cI.S)("wasm_startup_loaded", TT));
      let eI = 0;
      null !== uy ? eI = -1 : !0 === (null === (LI = ly) || void 0 === LI ? void 0 : LI.activated) && (eI = ~aA.bb.TerrainDrawn);
      const AI = II.headerWord(aA.R.LoadSteps) & eI & ~uT;
      if (0 === AI) return;
      uT |= AI;
      const XI = performance.now();
      0 !== (AI & aA.bb.PlayerChunk) && (BT.done(), JT.playerChunk(XI, document.hidden), zT = Vv(), (0, qA.warmCrashCounts)());
      for (const aI of tv(AI))(0, cI.S)(aI, XI)
    }

    function Pv() {
      return iy && bv()
    }

    function bv() {
      return Ou && kv()
    }

    function kv() {
      return null === Uu || Uu.startupDone
    }

    function ov(II, LI) {
      const eI = yu;
      (null === eI || void 0 === eI ? void 0 : eI.conn) === II ? Ic(eI, LI) : Ky++
    }

    function Ic(II, LI) {
      const {
        ws: eI
      } = II;
      return eI.readyState === WebSocket.OPEN ? (eI.send(LI), !0) : eI.readyState === WebSocket.CONNECTING && II.pendingBytes + LI.byteLength <= ZG ? (II.pending.push(LI.slice()), II.pendingBytes += LI.byteLength, !0) : (Ky++, !1)
    }

    function Lc() {
      return null !== uy && Pv()
    }

    function ec() {
      var II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI, hI;
      jT = !0, WT.stop(), sT.end(), (0, US.endLookDebugTake)(), qS = null, RH(), (0, oI.L)().unlockPointer(), (0, oI.J)(null), null === (II = mu) || void 0 === II || II(), mu = null, null === (LI = (0, IL.u)()) || void 0 === LI || LI.followCursorAim(null), (0, ze.F)(), (0, IL.h)(), Lu.stop(), null === (eI = aT) || void 0 === eI || eI(), aT = null, null === (AI = KT) || void 0 === AI || AI(), KT = null, null === (XI = ST) || void 0 === XI || XI(), ST = null, (0, UK.i)(), zS(null), null === (aI = IT) || void 0 === aI || aI.stop(), IT = null, null === (KI = LT) || void 0 === KI || KI.stop(), LT = null, (0, zX.f)(null), null === (SI = Tu) || void 0 === SI || SI(), Tu = null, null === (fI = Hu) || void 0 === fI || fI.stop(), Hu = null, null === (GI = Bu) || void 0 === GI || GI.stop(), Bu = null, null !== (uI = oG) && void 0 !== uI && null !== (yI = uI.textures) && void 0 !== yI && yI.assets && (0, pK.k)(null), null === (TI = oG) || void 0 === TI || TI.stop(), oG = null, Iu = null;
      const pI = hu;
      hu = null, pI && (pI.stop(), Bc(pI)), null === (HI = nu) || void 0 === HI || HI.dispose(), nu = null, null === (vI = Du) || void 0 === vI || vI.dispose(), Du = null, Uu = null, null === (cI = Wu) || void 0 === cI || cI(), Wu = null, null === (JI = Cu) || void 0 === JI || JI(), Cu = null, null !== bu && (clearTimeout(bu), bu = null), null === (BI = wu) || void 0 === BI || BI.stop(), wu = null, fH(), CK.c.release(), QH();
      const zI = Fu;
      Fu = null;
      try {
        null === zI || void 0 === zI || zI.dispose()
      } catch (dI) {
        console.warn(`${CG} the sky's images didn't release`, dI)
      }(0, vK.g)(null), null === (hI = gG) || void 0 === hI || hI.pagePreviews().endSession(null === (0, YL.m)())
    }

    function Ac(II) {
      if (!(0, GI.d)() || null !== xT) return;
      let LI = null,
        eI = null,
        AI = !1,
        XI = !1;
      const aI = {
        cancel: () => {
          var II;
          AI = !0, XI || (0, UK.c)().releaseHeld(), null !== LI && (clearTimeout(LI), LI = null), null === (II = eI) || void 0 === II || II(), eI = null, xT === aI && (xT = null)
        }
      };
      xT = aI;
      let KI = performance.now();
      const SI = () => {
          LI = setTimeout(fI, 500)
        },
        fI = () => {
          var fI, uI;
          if (LI = null, AI) return;
          const yI = (TI = function(II) {
            var LI, eI;
            const AI = bG;
            return {
              on: (0, GI.d)(),
              playPage: nT,
              sessionLive: Xu && null !== AI && !AI.isStopped && !jT && !ET,
              inGame: null !== uy || null !== Ty || null !== ly,
              replay: II,
              leaveShown: null !== Oy || null !== py,
              socketOpen: null !== yu && !yu.left,
              leaveUnwalked: Ay || ou || ku,
              previewsOpen: null !== gG && !gG.pagePreviews().canDropInstance(),
              previewsStopped: null !== (LI = null === (eI = gG) || void 0 === eI ? void 0 : eI.pagePreviews().isStopped) && void 0 !== LI && LI,
              loaderCan: (0, rL.c)()
            }
          }(II())).on ? TI.playPage ? TI.sessionLive ? TI.inGame ? {
            reason: "inGame",
            wait: "never"
          } : TI.replay ? {
            reason: "replay",
            wait: "never"
          } : TI.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : TI.loaderCan ? TI.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : TI.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : TI.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : TI.previewsOpen ? {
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
          var TI;
          if (null === yI) return XI = !0, aI.cancel(), void
          function() {
            var II, LI, eI, AI, XI, aI, KI, SI;
            const fI = bG;
            if (null === fI) return;
            const GI = performance.now();
            let uI = null;
            try {
              uI = (0, YL.o)()
            } catch {
              uI = null
            }
            const yI = null === uI ? 0 : uI.buffer.byteLength / 1048576;
            fI.retire(), ec(), null === (II = VT) || void 0 === II || II(), VT = null;
            const TI = null === (LI = null === (eI = gG) || void 0 === eI ? void 0 : eI.pagePreviews().dropInstance()) || void 0 === LI || LI;
            null === (AI = iT) || void 0 === AI || null === (XI = AI.__destroy_into_raw) || void 0 === XI || XI.call(AI), iT = null, bG = null, Au = null, xG = null, YG = null, iy = !1, Yy = null, (0, Ce.g)(null), Vy = null, oy = null, Mu = null, Ou = !1, IH.forgetInstance(), null === (aI = gG) || void 0 === aI || aI.pageBuiltInAnimationPack().forgetInstance(), null === (KI = re.wasmNetReady) || void 0 === KI || KI.call(re, (() => 0)), delete window[IS], pu = null;
            const HI = MT;
            if (MT = null, NT = null === HI ? 0 : Fe(HI), null === (SI = OT) || void 0 === SI || SI.remove(), OT = null, !TI) return void Kv("the previews kept the page's renderer as the core recycled");
            try {
              var vI;
              null === (vI = uI) || void 0 === vI || vI.grow(0)
            } catch (cI) {
              console.warn(`${CG} the old core's memory would not detach its views`, cI)
            }
            if ((0, aS.l)(), !(0, rL.o)()) return void Kv("the loader kept the core's instance as it recycled");
            uI = null, Xu = !1, Su = Ku(), jT = !1, ET = !0, YT++, Lu.resume(), (0, iK.d)(), globalThis.__bloxdCoreRecycles = YT, console.info(`${CG} core recycled: ${yI.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-GI)} ms`)
          }();
          const HI = null !== (fI = null === (uI = gG) || void 0 === uI ? void 0 : uI.pagePreviews()) && void 0 !== fI ? fI : null;
          if ("previews" !== yI.wait || null === HI) return "poll" !== yI.wait || performance.now() - KI >= 15e3 ? (aI.cancel(), void console.info(`${CG} core kept: ${yI.reason}`)) : void SI();
          eI = HI.onIdle((() => {
            eI = null, AI || (KI = performance.now(), SI())
          }))
        };
      (0, GI.b)().then((II => {
        if (!AI) {
          if (null !== II) return aI.cancel(), void console.info(`${CG} core kept: ${II}`);
          KI = performance.now(), SI()
        }
      }))
    }

    function Xc() {
      Lu.freeSounds()
    }

    function ac() {
      var II;
      if (null === (II = xT) || void 0 === II || II.cancel(), !ET) return;
      ET = !1;
      const LI = performance.now();
      kT(QT, (() => {})), Su.then((II => {
        console.info(`${CG} core rebooted after recycle ${YT}: ${null===II?"failed":"running"} in ${Math.round(performance.now()-LI)} ms`)
      }))
    }

    function Kc(II, LI) {
      var eI, AI;
      const XI = null !== (eI = null === (AI = hu) || void 0 === AI ? void 0 : AI.details()) && void 0 !== eI ? eI : {},
        aI = II.site === mG || II.site === UG || II.site === qA.RENDER_RELOAD_SITE || II.site === sG ? II.error instanceof WebAssembly.RuntimeError || II.error instanceof vA.d : !(0, hA.J)(II.error) && (0, CA.M)(II);
      aI && II.error instanceof Error && (0, YL.E)(II.error);
      const KI = aI || II.site === CA.z ? (0, qA.readTrap)(II.error) : null,
        SI = null !== KI && (0, fA.i)(KI.kind, KI.refusedBytes) ? KI.refusedBytes : 0,
        fI = (0, xA.q)(),
        GI = null === pu ? (0, GK.p)(function() {
          try {
            return (0, YL.o)().buffer.byteLength
          } catch {
            return 0
          }
        }(), SI, fI) : pu.ceilingMayRefuse(SI, fI),
        uI = SI > 0 && !GI && Sv() && !(0, iK.h)() ? (0, xA.u)() : void 0;
      var yI;
      if (ec(), (0, iK.h)()) return lT.releaseNow(), console.warn(`${CG} the session stopped at ${II.site} as the page reloads`, II.error), void((0, hA.J)(II.error) || (null === (yI = II.header) || void 0 === yI ? void 0 : yI.lastError) === XA.W.CoreBusy || (0, qA.reportStoppedCore)(II, LI, KI, {
        memoryDetails: XI,
        memoryStep: uI
      }));
      (0, qA.showCrash)(II, LI, KI, {
        memoryDetails: XI,
        memoryStep: uI
      })
    }

    function Sc(II) {
      var LI, eI;
      let {
        text: AI,
        reload: XI,
        stillBlocked: aI
      } = II;
      if (ZT) return;
      ZT = !0, BT.done(), (0, oA.ab)(), null === (LI = Oy) || void 0 === LI || LI.abort(), Oy = null, CK.c.release();
      const KI = nT ? null !== (eI = AI.cancel) && void 0 !== eI ? eI : "general:back" : null;
      !async function(II, LI, eI) {
        let AI = II;
        for (; await QL(AI) && LI;) {
          if (null === eI || ne(!1) || ne(!0)) return void(0, dL.h)();
          AI = eI
        }
        nT && (0, dL.f)("/")
      }({
        ...AI,
        cancel: KI
      }, XI, null === aI ? null : {
        ...aI,
        cancel: KI
      })
    }

    function fc(II, LI) {
      const eI = performance.now();
      return !(eI - Xy[II] < jG) && (Xy[II] = eI, console.warn(`${CG} ${LI}`), !0)
    }

    function Gc(II) {
      const {
        input: LI,
        net: eI,
        worker: AI
      } = II.rings, XI = II.optionsDropped, aI = LI.dropped + XI + eI.dropped + AI.dropped + Ky;
      aI !== ay && fc("dropped", `${aI} records dropped so far (input ${LI.dropped}, options ${XI}, net ${eI.dropped}, worker ${AI.dropped}, net-out ${Ky})`) && (ay = aI)
    }

    function uc() {
      var II, LI;
      const eI = (0, kA.d)();
      if (null === eI) return null;
      const AI = (0, mK.g)((0, TX.g)(eI), (0, UK.c)().distanceCeiling());
      return {
        ...AI,
        horizontal: Math.min(AI.horizontal, null !== (II = null === (LI = hu) || void 0 === LI ? void 0 : LI.shedDistanceInUse()) && void 0 !== II ? II : 1 / 0)
      }
    }

    function yc(II) {
      var LI;
      return (null === (LI = MT) || void 0 === LI ? void 0 : LI.surface) === II
    }
    const Tc = new WeakSet;

    function Hc(II) {
      var LI, eI;
      return {
        samples: iy ? ky : null,
        sunShadows: II,
        renderDistance: null !== (LI = null === (eI = uc()) || void 0 === eI ? void 0 : eI.horizontal) && void 0 !== LI ? LI : null
      }
    }

    function vc(II) {
      Hy = II, (0, oA.N)()
    }

    function cc() {
      var II, LI, eI;
      const AI = uc();
      return {
        ...null === (II = hu) || void 0 === II ? void 0 : II.pageKillSnapshot(),
        renderDistance: null !== (LI = null === AI || void 0 === AI ? void 0 : AI.horizontal) && void 0 !== LI ? LI : null,
        renderDistanceVertical: null !== (eI = null === AI || void 0 === AI ? void 0 : AI.vertical) && void 0 !== eI ? eI : null,
        chunkCap: zu,
        budgetBasis: du,
        renderBackend: (0, iK.I)(),
        adPreload: vy,
        ...(0, UK.c)().snapshot(),
        ...YT > 0 && {
          coreRecycles: YT
        },
        ...(0, bI.f)(),
        ...(0, LS.d)(),
        ...(0, IX.e)(Hy)
      }
    }

    function Jc() {
      var II, LI, eI, AI;
      if (null === hu) return ET ? function() {
        const II = new yS.e(null, {
            storedChunks: () => 0,
            gpuBytes: () => NT,
            jsHeapBytes: yS.l,
            jsHeapFloorBytes: (0, yS.j)((0, AX.b)())
          }),
          LI = (0, YL.B)() ? (0, YL.o)().buffer.byteLength : 0;
        return II.read(LI), {
          wasmMainMiB: Math.round(LI / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: YT,
          ...II.snapshot(),
          renderBackend: (0, iK.I)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const XI = null !== (II = null === (LI = oy) || void 0 === LI ? void 0 : LI.canvas) && void 0 !== II ? II : null;
      return {
        ...hu.pageKillSnapshot(),
        renderBackend: (0, iK.I)(),
        canvasW: null !== (eI = null === XI || void 0 === XI ? void 0 : XI.width) && void 0 !== eI ? eI : null,
        canvasH: null !== (AI = null === XI || void 0 === XI ? void 0 : XI.height) && void 0 !== AI ? AI : null,
        canvasMP: null === XI ? null : Math.round(XI.width * XI.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === XI ? null : ky,
        ...YT > 0 && {
          coreRecycles: YT
        }
      }
    }

    function Bc(II) {
      var LI;
      console.info(`${CG} wasm memory at the session's end`, II.details());
      const {
        wasmMainMiB: eI,
        wasmWorkersMiB: AI,
        peakStoredChunks: XI
      } = II.pageKillSnapshot(), aI = navigator.deviceMemory;
      (0, hI.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: eI,
        wasmWorkersMiB: AI,
        peakStoredChunks: XI
      }, {
        client: "wasm",
        renderBackend: null !== (LI = (0, iK.I)()) && void 0 !== LI ? LI : "none",
        os: (0, LX.getOperatingSystem)(),
        deviceMemory: String(null !== aI && void 0 !== aI ? aI : "unreported")
      })
    }

    function hc() {
      null !== hu && (hu.refreshStats(), Bc(hu))
    }

    function pc(II, LI) {
      if (!II.isStopped) try {
        LI()
      } catch (eI) {
        II.crash(CA.D, eI)
      }
    }

    function zc() {
      return vu ??= eI.e(97).then((() => eI(55528))).catch((II => {
        throw vu = null, II
      })), vu
    }
    async function dc() {
      const {
        createWorldgenWorker: II,
        worldgenWorkerReady: LI
      } = await zc();
      return await LI(), II
    }

    function Cc(II) {
      var LI;
      null === (LI = vu) || void 0 === LI || LI.then(II, (() => {}))
    }
    const wc = {
      joined: () => uy,
      halted: () => jT
    };

    function mc() {
      return performance.now() - Math.max(ru, Ru) >= QG
    }

    function Uc(II) {
      const LI = document.hidden || Pu ? "all" : "budget";
      Pu = !0;
      const eI = nv(II, !1, LI, !0, "starved");
      var AI;
      eI && (Gc(II), null === (AI = hu) || void 0 === AI || AI.afterFrame());
      return eI
    }

    function sc(II) {
      II.isStopped || 0 === II.rings.net.cursor || mc() && !Uc(II) || II.rings.net.cursor > 0 && performance.now() - Ru >= QG / 2 && function(II) {
        bu ??= setTimeout((() => {
          bu = null, sc(II)
        }), QG)
      }(II)
    }

    function Wc(II, LI) {
      return async function(II, LI, eI) {
        let {
          stop: AI,
          stillWanted: XI,
          beforeReload: aI
        } = eI;
        const KI = await (0, Ya.j)(II, {
          stillWanted: XI,
          beforeReload: async () => {
            AI(), await Promise.all([(0, qA.flushCrashReports)(dL.d), null === aI || void 0 === aI ? void 0 : aI()])
          },
          reload: dL.h
        });
        return KI || LI(), KI
      }(II, LI, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: ec
      })
    }
    let Fc = !1;

    function lc() {
      return Fc = !0, async function(II, LI, AI) {
        const {
          gamePackSource: XI
        } = await eI.e(157).then((() => eI(44331)));
        await Bv.packStep(II, ((eI, aI) => eI.packForGame(II, XI(LI), aI, AI)), AI)
      }(...arguments)
    }

    function nc(II) {
      ! function(II, LI) {
        II((II => {
          null === II || void 0 === II || II.subscribe((II => {
            let {
              pack: eI,
              gameSource: AI
            } = II;
            LI(null === AI || null === eI ? null : {
              pack: eI,
              source: "" === AI ? null : AI
            })
          }))
        }))
      }(vv, II)
    }
    let Dc = !1,
      Oc = null,
      Mc = !1,
      Nc = !1;

    function Zc() {
      var II;
      Dc || (Dc = !0, ZL = (II, LI) => (0, sL.y)(WL.i.get().getCurrentLanguageCode(), II, LI), bT("play", pL), (0, HI.n)(new Pc), SI.gameBridge.attach(fL), xc().catch((() => {})), (0, IL.w)((II => {
        nL(II.setTextHost)
      })), II = ic, My.add(II), function(II) {
        for (const LI of ju) II(LI);
        Qu.add(II)
      }((II => {
        Qc(jc[II])
      })))
    }
    const jc = {
      booted: aI.o.INITIALISE_NOA,
      texturesIn: aI.o.REGISTRATION,
      modelsIn: aI.o.SETUP_LIFEFORMS
    };

    function Qc(II) {
      fI.i.zy("matchmakeAndPlayStepCompleted", {
        step: II,
        totalSubSteps: 1
      })
    }

    function ic(II) {
      if (!Mc) return;
      const {
        gameNameWithVariation: LI,
        lobbyName: eI
      } = (0, HI.d)();
      if (II.code === AI.e.serverUpdating.code && !(0, HI.k)()) return (new Pc).leaveLive(), void Ec(LI, eI);
      qI.b.leftGame(LI, II.code), fI.i.zy("unwantedLeftGame", {
        reason: Vc(II),
        requiresRefresh: II.requiresRefresh,
        canReconnect: null !== II.reconnect,
        automaticallyReconnect: II.reconnecting,
        canPlayAgain: II.canPlayAgain,
        gameNameWithVariation: LI,
        lobbyName: eI,
        leaveCode: II.code
      }), (new Pc).leaveLive()
    }

    function Vc(II) {
      return null !== II.reasonKey ? {
        translationKey: II.reasonKey
      } : "gameOrPluginKick" === II.name ? (0, iL.d)(II.reason) : `You have disconnected from the server.\n${II.reason}`
    }

    function Ec(II, LI) {
      var AI;
      AI = (0, uI.E)(II, LI), Promise.resolve().then((() => eI(1921))).then((II => {
        let {
          navigatePreserveSearch: LI
        } = II;
        LI(AI)
      })).catch((II => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", II), (0, dL.f)(AI)
      }))
    }

    function xc() {
      return Oc ??= Promise.all([eI.e(100), eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(119), eI.e(343), eI.e(344), eI.e(109), eI.e(331), eI.e(311), eI.e(302), eI.e(121), eI.e(63)]).then((() => eI(44269))).then((II => {
        try {
          II.attachPlayGameSources()
        } catch (LI) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", LI),
            function(II) {
              Su.then((LI => {
                null === LI || LI.isStopped || jT ? console.warn(`${CG} the play sources threw as they attached, after the client stopped`, II) : Kc({
                  site: sG,
                  error: II,
                  header: null
                }, eu)
              }))
            }(LI), LI
        }
      }), (II => {
        throw Oc = null, new IL.e(II)
      })), Oc
    }

    function Yc() {
      const II = (0, uL.f)().catch((II => {
        throw new IL.e(II)
      }));
      return Promise.all([xc(), II]).then((() => {}))
    }
    async function rc(II, LI) {
      Zc(), Fc = !0, Mc = !0;
      let eI = {
          place: II.place,
          matchedAt: II.matchedAt
        },
        KI = II.place.gameNameWithVariation;
      const SI = (0, TI.d)();
      let fI = null;
      const GI = await eH({
        matchmake: async () => {
          let LI = eI;
          if (eI = null, null === LI) {
            const eI = await II.rematch();
            if (eI.isError()) throw fI = eI.asError().forward(), new Error(eI.asError().message);
            LI = {
              place: eI.getValue(),
              matchedAt: performance.now()
            }
          }
          KI = LI.place.gameNameWithVariation, await (0, JI.g)();
          return {
            target: await (0, HL.d)(II.userContext, LI.place, cv(), SI),
            matchedAt: LI.matchedAt,
            freshMs: HL.c
          }
        },
        pageReady: Yc,
        onFailure: (II, LI) => {
          null === fI && function(II, LI) {
            BT.done(), (0, qA.reportPageJoinFailure)(II, eu, LI)
          }(II, {
            sinceJoinStartMs: LI,
            game: KI
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => II.userContext.invalidateTrafficCode(),
        signal: LI
      });
      switch (GI.kind) {
        case "joined":
          if (SI) {
            setTimeout((() => {
              VI.ready()
            }), 0);
            const {
              game: II
            } = GI;
            (0, TI.n)((() => {
              II.endJoinAd() && ((0, cI.D)(), VI.adEnded())
            }))
          }
          return Nc || (Nc = !0, rI.g.setItem(xI.oc, rI.g.getItem(xI.oc) + 1), (0, YI.is99NightsCrazyGamesBundle)() && rI.g.setItem(xI.kc, rI.g.getItem(xI.kc) + 1)), Mc ? (Qc(aI.o.CONNECT_TO_GAME_SERVER), Qc(aI.o.SHADER_PACK), function() {
            var II, LI;
            return null !== (II = null === (LI = Mu) || void 0 === LI ? void 0 : LI.runsInJoinedGame()) && void 0 !== II && II
          }() && (0, EI.reportShaderPackSession)(II.userContext, KI).catch((II => {
            console.error("Failed to report the shader pack session", II)
          })), function() {
            const II = function() {
              var II, LI;
              return null !== (II = null === (LI = Mu) || void 0 === LI ? void 0 : LI.couldntRunInJoinedGame()) && void 0 !== II ? II : null
            }();
            null !== II && (0, EI.reportShaderPackCouldntRun)(II)
          }(), XI.c.value(void 0)) : gc("The server ended the game as it joined");
        case "failed":
          if (!GI.reloading) {
            if (null !== fI) return fI;
            if ((GI.error instanceof yL.n || GI.error instanceof yL.d) && GI.error.code === AI.e.serverUpdating.code) {
              if (LI.aborted) return gc("Left the game while it loaded");
              const {
                gameNameWithVariation: II,
                lobbyName: eI
              } = (0, HI.d)();
              return Ec(II, eI), gc("The server is updating")
            }
            return GI.error instanceof zL.d ? XI.c.errorWithCode(GI.error.messageKey, aI.o.SHADER_PACK, {
              severity: "medium"
            }) : XI.c.errorWithCode(function(II) {
              if (II instanceof yL.z || II instanceof PI.i) return II.message;
              if (Rc(II)) return (0, GL.g)(II.code, II.serverText);
              return GL.c
            }(GI.error), aI.o.CONNECT_TO_GAME_SERVER, {
              error: qc(GI.error) ? GI.error : void 0,
              severity: tc(GI.error),
              gameServerUnreachable: (0, TL.b)(GI.error),
              joinFailure: (0, TL.e)(GI.error),
              rematch: (0, tI.d)(GI.error),
              gameRefused: (0, gI.b)(GI.error)
            })
          }
          return gc("Reloading into the new build");
        case "stopped":
          return gc("The game client stopped, and shows why");
        case "VL":
          return gc("Left the game while it loaded")
      }
    }

    function Rc(II) {
      return II instanceof yL.n || II instanceof yL.d && "attach" !== II.stage
    }

    function qc(II) {
      return !(II instanceof yL.z) && !Rc(II) && void 0 === (0, TL.b)(II)
    }

    function tc(II) {
      return Rc(II) ? II instanceof yL.d && (0, GL.e)(II.code).requiresRefresh ? "medium" : "low" : qc(II) || II instanceof yL.z ? "medium" : "low"
    }

    function gc(II) {
      return XI.c.errorWithCode(II, aI.o.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        VL: !0
      })
    }
    class Pc {
      leave(II) {
        if ((0, bI.c)()) {
          var LI, eI;
          if ((0, KI.c)()) return;
          (0, vI.b)(!0 === (null === (LI = (0, bI.o)()) || void 0 === LI || null === (eI = LI.currentViewer) || void 0 === eI ? void 0 : eI.unsavedChanges), II)
        } else this.leaveLive()
      }
      leaveLive() {
        var II;
        Fc && (null === (II = cv()) || void 0 === II || II.endGamePack());
        if (!Mc) return;
        Mc = !1, (0, RI.f)();
        try {
          var LI;
          null === (LI = (0, IL.u)()) || void 0 === LI || LI.clearWasmCameraScreen()
        } catch (AI) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", AI)
        }
        const {
          gameNameWithVariation: eI
        } = (0, HI.d)();
        try {
          pH((0, GI.d)())
        } finally {
          (0, HI.p)({
            websocketUrl: null
          }), fI.i.zy("leaveGame", {
            gameNameWithVariation: eI
          }), (0, yI.cb)(), Ac(bI.c)
        }
      }
      isReplay() {
        return (0, bI.c)()
      }
    }
  },
  44153: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      i: () => AI,
      m: () => SI,
      q: () => KI
    });
    const AI = 12e4,
      XI = 3e4,
      aI = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: II => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", II), () => {
          document.removeEventListener("visibilitychange", II)
        })
      };

    function KI(II) {
      return `it sent no start within ${Math.round(II)} ms`
    }
    class SI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aI;
        this.timeoutMs = II, this.onTimeout = LI, this.now = eI, this.visibility = AI, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = AI.listen((() => {
          this.onVisibility()
        })), AI.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const II = this.step;
        return null === II ? 0 : Math.min(this.now() - II.at, II.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const II = this.timeoutMs - this.counted;
        if (II <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const LI = Math.min(II, 5e3);
        this.step = {
          at: this.now(),
          ms: LI
        }, this.arm(LI, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(II, LI) {
        this.timer = setTimeout((() => {
          this.timer = null, LI()
        }), II)
      }
    }
  },
  38975: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(896);

    function XI(II) {
      return [Math.max(AI.i.maxChunkHorizAddDistance, II[0]), Math.max(AI.i.maxChunkVertAddDistance, II[1])]
    }
  },
  44069: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI
    });
    const AI = {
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
for (const II in modules) Object.freeze(modules[II]);