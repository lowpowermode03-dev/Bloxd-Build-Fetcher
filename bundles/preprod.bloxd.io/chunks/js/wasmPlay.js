export const id = 89;
export const ids = [88, 89];
export const modules = {
  44035: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk,
      c: () => hk
    });
    const Qk = "The world isn't loaded, so no blocks can be seen.",
      hk = "The world isn't loaded, so nothing in it can be seen."
  },
  42713: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      g: () => xk,
      h: () => Mk,
      l: () => Zk,
      m: () => dk,
      p: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(932);
    const ck = {
      frame: kk => {
        const mk = requestAnimationFrame((() => {
          kk()
        }));
        return () => {
          cancelAnimationFrame(mk)
        }
      },
      afterFrame: kk => {
        const mk = setTimeout(kk, 0);
        return () => {
          clearTimeout(mk)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class xk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hk.h,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = kk, this.page = mk, this.onHiddenMount = Gk, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (kk(), () => {}) : (mk ? this.waiting.unshift(kk) : this.waiting.push(kk), this.schedule(), () => {
          const mk = this.waiting.indexOf(kk);
          mk >= 0 && (this.waiting.splice(mk, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(kk) {
        this.finishing = !0, this.allMounted.length = 0;
        const mk = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? kk() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(mk))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? mk() : this.page.afterFrame(mk)
      }
      whenAllMounted(kk) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (kk(), () => {}) : (this.allMounted.push(kk), () => {
          const mk = this.allMounted.indexOf(kk);
          mk >= 0 && this.allMounted.splice(mk, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const mk = performance.now();
        for (; this.waiting.length > 0 && kk() && (this.mountNext(), !(performance.now() - mk >= 30)););
      }
      mountWhile(kk) {
        for (; this.waiting.length > 0 && kk();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((kk => {
          this.cancelIdle = null, this.mountForTask((() => kk.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const kk = this.waiting.shift(),
          mk = !this.shown,
          Gk = performance.now();
        try {
          kk()
        } finally {
          mk && this.onHiddenMount(performance.now() - Gk), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const kk of this.allMounted.splice(0)) kk()
        }
      }
      stop() {
        var kk, mk, Gk;
        null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.cancelIdle = null, null === (mk = this.cancelFrame) || void 0 === mk || mk.call(this), this.cancelFrame = null, null === (Gk = this.cancelAfterFrame) || void 0 === Gk || Gk.call(this), this.cancelAfterFrame = null
      }
    }
    let Hk = null;

    function Jk(kk) {
      return Hk = kk, () => {
        Hk === kk && (Hk = null)
      }
    }

    function dk() {
      var kk;
      null === (kk = Hk) || void 0 === kk || kk.hurry()
    }

    function Zk(kk) {
      null !== Hk ? Hk.finish(kk) : kk()
    }
    const jk = (0, Qk.createContext)(null);

    function Mk(kk) {
      let {
        children: mk,
        first: Gk = !1
      } = kk;
      const hk = (0, Qk.useContext)(jk),
        [ck, xk] = (0, Qk.useState)(null === hk);
      return (0, Qk.useEffect)((() => {
        if (!ck && null !== hk) return hk.request((() => {
          xk(!0)
        }), Gk)
      }), [Gk, ck, hk]), ck ? (0, Qk.createElement)(Qk.Fragment, null, mk) : null
    }
  },
  39012: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => jk,
      f: () => Mk,
      g: () => Zk,
      i: () => ek
    });
    var Qk = Gk(68),
      hk = Gk(5656),
      ck = Gk(19),
      xk = Gk(2579),
      Hk = Gk(1707),
      Jk = Gk(1754),
      dk = Gk(1905);

    function Zk() {
      const [kk, mk] = (0, Qk.useState)(Hk.E);
      return (0, Qk.useEffect)((() => {
        const kk = () => {
          mk((0, Hk.E)())
        };
        return kk(), (0, Jk.i)(kk)
      }), []), kk
    }

    function jk() {
      return null === (0, Hk.E)() && ck.b.get("clientEscMenuOptions").showChat
    }

    function Mk() {
      return (0, ck.o)(["clientEscMenuOptions"]), Zk(), jk()
    }

    function nk(kk) {
      xk.gameBridge.send("setServerCookie", {
        key: hk.c,
        value: String(kk)
      })
    }

    function ek() {
      const kk = !Mk();
      (0, Qk.useEffect)((() => {
        nk(kk)
      }), [kk]), (0, dk.h)("gameConnectionResumed", (() => {
        nk(kk)
      }))
    }
  },
  7564: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk
    });
    var Qk = Gk(19),
      hk = Gk(27),
      ck = Gk(1542),
      xk = Gk(1612);
    const Hk = 3e4,
      Jk = 1e3;

    function dk() {
      return "visible" === document.visibilityState && "inGame" === Qk.b.get("gameState") && (0, ck.F)()
    }

    function Zk(kk, mk) {
      (0, xk.v)() || function(kk, mk, Gk) {
        let Qk = 0;
        const hk = setInterval((() => {
          mk() && (Qk += Jk, Qk >= kk && (clearInterval(hk), Gk()))
        }), Jk)
      }(Hk, dk, (() => {
        mk().then((() => {
          kk(`saved for the player after ${Hk/1e3} s of play`), (0, xk.K)(), hk.l.Ij("chat", {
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
  12923: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(mk * kk.length))]
    }

    function hk(kk) {
      return kk.toFixed(1)
    }
    Gk.d(mk, {
      c: () => hk,
      d: () => Qk
    })
  },
  38971: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk
    });
    const Qk = new Set(["chunkBorders"])
  },
  42455: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      d: () => Qk
    });
    const Qk = 3,
      hk = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39223: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      d: () => dk
    });
    var Qk = Gk(2024),
      hk = Gk(4504);

    function ck(kk) {
      var mk;
      return {
        ...hk.e.store,
        yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
      }
    }

    function xk(kk, mk) {
      kk instanceof Promise ? kk.then(mk).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : mk(kk)
    }
    class Hk {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var mk;
        this.view = kk, null === (mk = this.opened) || void 0 === mk || mk.show(kk)
      }
      resize(kk, mk) {
        var Gk;
        this.size = {
          width: kk,
          height: mk
        }, null === (Gk = this.opened) || void 0 === Gk || Gk.resize(kk, mk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class Jk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), xk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [mk, Gk] of this.cosmetics) kk.setCosmetic(mk, Gk);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, mk;
        return null !== (kk = null === (mk = this.opened) || void 0 === mk ? void 0 : mk.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, mk) {
        var Gk;
        this.cosmetics.set(kk, mk), null === (Gk = this.opened) || void 0 === Gk || Gk.setCosmetic(kk, mk)
      }
      setNametag(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setNametag(kk)
      }
      playEmote(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.playEmote(kk)
      }
      setArmour(kk) {
        var mk;
        this.armour = kk, null === (mk = this.opened) || void 0 === mk || mk.setArmour(kk)
      }
      showScene(kk) {
        var mk;
        this.sceneShown = kk, null === (mk = this.opened) || void 0 === mk || mk.showScene(kk)
      }
      setParked(kk) {
        var mk;
        this.parked = kk, null === (mk = this.opened) || void 0 === mk || mk.setParked(kk)
      }
      setStill(kk) {
        var mk;
        this.still = kk, null === (mk = this.opened) || void 0 === mk || mk.setStill(kk)
      }
      setOrbit(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setZoom(kk)
      }
      async untilDrawn(kk) {
        var mk;
        await this.ready, await (null === (mk = this.opened) || void 0 === mk ? void 0 : mk.untilDrawn(kk))
      }
      async untilShown() {
        var kk, mk;
        await this.ready, await (null === (kk = this.opened) || void 0 === kk || null === (mk = kk.untilShown) || void 0 === mk ? void 0 : mk.call(kk))
      }
      drawWaitState() {
        var kk, mk, Gk;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (mk = (Gk = this.opened).drawWaitState) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, mk, Gk;
        return null !== (kk = null === (mk = this.opened) || void 0 === mk || null === (Gk = mk.cantDraw) || void 0 === Gk ? void 0 : Gk.call(mk)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        this.size = Gk, null === (kk = this.opened) || void 0 === kk || kk.resize(...Gk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const dk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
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
      openMob(kk) {
        return new Hk(this.current().openMob(kk))
      }
      openPet(kk) {
        return new Hk(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new Hk(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      openCharacter(kk, mk) {
        return new Jk(this.current().openCharacter(kk, mk))
      }
    }
  },
  44116: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      reportLowDroppedToClassic: () => nk,
      reportShaderPackCouldntRun: () => jk,
      reportShaderPackFailedInGame: () => Mk,
      reportShaderPackSession: () => ek
    });
    var Qk = Gk(730),
      hk = Gk(902),
      ck = Gk(1946),
      xk = Gk(2349),
      Hk = Gk(1958),
      Jk = Gk(42077),
      dk = Gk(1164),
      Zk = Gk(42072);

    function jk(kk) {
      (0, xk.reportClientError)("matchmake_failed", kk, Qk.i[Qk.i.SHADER_PACK])
    }

    function Mk() {
      jk("shaderPack:failedToCompile"), Zk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: mk
          } = await Gk.e(197).then((() => Gk(10381)));
          await mk(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: kk
          } = await Promise.resolve().then((() => Gk(5869)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the shader pack preset", kk)
      }))
    }

    function nk() {
      jk("shaderPack:lowDroppedToClassic"), Zk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: mk
          } = await Gk.e(197).then((() => Gk(10381)));
          await mk(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: kk
          } = await Promise.resolve().then((() => Gk(5869)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the Low WebGL2 dropped", kk)
      }))
    }
    async function ek(kk, mk) {
      var Gk;
      const Qk = null === (Gk = await Zk.shaderPackPage.preload()) || void 0 === Gk ? void 0 : Gk.listing,
        xk = (0, Jk.d)();
      Qk && null !== xk && await Hk.b.reportShaderPackSession(kk, {
        packId: Qk.packId,
        sourceHash: Qk.sourceHash,
        game: (0, ck.e)(mk, hk.D, "other"),
        playSessionId: xk,
        visitSessionId: (0, dk.getVisitSessionId)()
      })
    }
  },
  42122: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => ck
    });
    let Qk = [];

    function hk(kk) {
      Qk.push(kk)
    }

    function ck() {
      for (let mk = 0; mk < Qk.length; mk++) try {
        Qk[mk]()
      } catch (kk) {
        console.error("Error in a game reset callback:", kk)
      }
      Qk = []
    }
  },
  13145: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk,
      f: () => xk,
      h: () => Hk,
      j: () => ck
    });
    let Qk = Promise.resolve(),
      hk = !1;

    function ck(kk) {
      Qk = kk, hk = !1;
      const mk = () => {
        Qk === kk && (hk = !1)
      };
      kk.then(mk, mk)
    }

    function xk() {
      return Qk
    }

    function Hk() {
      hk = !0
    }

    function Jk() {
      return hk
    }
  },
  42091: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      h: () => xk,
      k: () => Jk,
      n: () => dk
    });
    let Qk = 0;
    const hk = new Set;

    function ck() {
      for (const kk of [...hk]) kk()
    }

    function xk(kk) {
      let mk = !0;
      Qk++, 1 === Qk && ck();
      const Gk = () => {
        mk && (mk = !1, null === kk || void 0 === kk || kk.removeEventListener("abort", Gk), Qk--, 0 === Qk && ck())
      };
      return null !== kk && void 0 !== kk && kk.aborted ? Gk() : null === kk || void 0 === kk || kk.addEventListener("abort", Gk, {
        once: !0
      }), Gk
    }

    function Hk(kk, mk) {
      const Gk = xk(mk);
      return kk.then(Gk, Gk), kk
    }

    function Jk() {
      return Qk > 0
    }

    function dk(kk) {
      return hk.add(kk), () => {
        hk.delete(kk)
      }
    }
  },
  42086: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      h: () => xk,
      i: () => Jk
    });
    var Qk = Gk(42091);
    let hk = 0;
    const ck = new Set;

    function xk(kk) {
      hk++;
      const mk = (0, Qk.h)(),
        Gk = () => {
          if (mk(), hk--, 0 === hk)
            for (const kk of [...ck]) kk()
        };
      return kk.then(Gk, Gk), kk
    }

    function Hk() {
      return hk > 0
    }

    function Jk(kk) {
      return new Promise((mk => {
        let Gk = !1;
        const Qk = () => {
            Gk || (Gk = !0, clearTimeout(xk), ck.delete(Qk), setTimeout(mk, 0))
          },
          xk = setTimeout(Qk, kk);
        0 !== hk ? ck.add(Qk) : Qk()
      }))
    }
  },
  42070: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      e: () => ck
    });
    const Qk = 2;

    function hk(kk) {
      var mk;
      return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (mk = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== mk ? mk : "")
    }

    function ck() {
      return hk(navigator.connection)
    }

    function xk(kk) {
      return function(kk, mk, Gk) {
        return void 0 !== kk && hk(kk) && "cellular" !== kk.type && (Gk || void 0 !== mk && mk > 0 && mk <= Qk)
      }(navigator.connection, navigator.hardwareConcurrency, kk)
    }
  },
  10528: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      f: () => hk
    });
    let Qk = null;

    function hk(kk) {
      Qk = kk
    }

    function ck(kk) {
      return null !== Qk && Qk(kk)
    }
  },
  44124: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      f: () => Zk
    });
    var Qk = Gk(906),
      hk = Gk(2449),
      ck = Gk(1450),
      xk = Gk(13099);
    const Hk = [250, 500, 1e3, 2e3, 1250],
      Jk = 406;

    function dk(kk) {
      if ("object" !== typeof kk || null === kk) return !1;
      const {
        code: mk,
        message: Gk
      } = kk, hk = Qk.c.duplicateLobbyNameError;
      return (mk === hk.code || mk === Jk) && (Gk === hk.text || Gk === hk.text + Qk.m)
    }
    async function Zk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hk.e;
      for (let hk = 0;; hk++) {
        let xk;
        (0, ck.y)(mk);
        try {
          return await kk()
        } catch (Qk) {
          if (xk = Hk[hk], void 0 === xk || !dk(Qk)) throw Qk
        }
        await Gk(xk, mk)
      }
    }
    const jk = new Set([Qk.c.duplicateLobbyNameError.code, Qk.c.lobbyCantBeCreated.code, Qk.c.roomDisposedEarlyError.code, Qk.c.roomDisposedLateError.code, Qk.c.serverRoomLimitReached.code]);

    function Mk(kk) {
      if (dk(kk)) return !0;
      const mk = (0, xk.h)(kk);
      return "number" === typeof mk && jk.has(mk)
    }
  },
  44186: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(948),
      hk = Gk(110);
    const ck = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function xk() {
      return "undefined" !== typeof window && (kk = (0, hk.isMobile)(), mk = (0, Qk.c)(), kk && null !== mk && ck.has(mk));
      var kk, mk
    }
  },
  13090: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => dk,
      f: () => Jk
    });
    var Qk = Gk(450);

    function hk(kk) {
      if (!kk.startsWith("{")) return kk;
      let mk;
      try {
        mk = JSON.parse(kk)
      } catch {
        return kk
      }
      return function(kk) {
        if (null === (0, Qk.hd)(kk)) return !1;
        const {
          params: mk
        } = kk;
        return void 0 === mk || "object" === typeof mk && null !== mk && Object.values(mk).every((kk => "string" === typeof kk))
      }(mk) ? mk : kk
    }
    var ck = Gk(1424),
      xk = Gk(1480);

    function Hk(kk) {
      return (0, ck.y)(xk.e.get().getCurrentLanguageCode(), kk.translationKey, kk.params)
    }

    function Jk(kk) {
      const mk = hk(kk);
      return "string" === typeof mk ? mk : Hk(mk)
    }

    function dk(kk) {
      const mk = hk(kk);
      return "string" === typeof mk ? mk : Hk({
        translationKey: "moderation:kicked",
        params: {
          reason: Hk(mk)
        }
      })
    }
  },
  42074: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Tk,
      f: () => vk
    });
    var Qk = Gk(757),
      hk = Gk(151),
      ck = Gk(1001),
      xk = Gk(5656),
      Hk = Gk(749),
      Jk = Gk(3889),
      dk = Gk(450),
      Zk = Gk(760),
      jk = Gk(2418),
      Mk = Gk(1567),
      nk = Gk(6937),
      ek = Gk(110),
      Xk = Gk(822),
      Uk = Gk(2300),
      gk = Gk(780),
      lk = Gk(42077),
      pk = Gk(39),
      qk = Gk(1164),
      Ck = Gk(2127),
      Rk = Gk(1006),
      Pk = Gk(41680),
      Lk = Gk(1724),
      ik = Gk(39012),
      Ik = Gk(2184);

    function Tk() {
      var kk, mk;
      return [...null !== (kk = navigator.languages) && void 0 !== kk ? kk : [null !== (mk = navigator.language) && void 0 !== mk ? mk : "none"], "En-Gb"]
    }

    function vk(kk, mk, Gk, vk, Sk) {
      const uk = (0, Qk.j)(mk) ? (0, Qk.t)(mk) : null,
        Dk = kk.isLoggedIn() && void 0 !== (0, hk.e)(ck.l, Xk.siteUsed) ? (0, Rk.i)() : null,
        {
          review: ak
        } = (0, Lk.c)(),
        wk = {
          cookies: (0, Uk.getAllCookiesForGameNameWithVariation)(mk),
          isMobile: (0, ek.isMobile)(),
          isUsingCustomGameTexturePack: null !== uk && Sk(uk),
          generalCookies: {
            joinDiscord: !!pk.j.getItem("DiscordPressed"),
            newGo: nk.d,
            ...(0, Ck.h)(kk.getMetricsCookies()),
            trafficCode: vk,
            compliance: ek.compliance,
            [xk.c]: String(!(0, ik.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, ek.getBrowserName)(),
            version: (0, ek.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, ek.getPlatformType)(),
            deviceType: (0, gk.b)()
          },
          isLoggedIn: kk.isLoggedIn(),
          lobbyName: Gk,
          languages: Tk(),
          version: Hk.c,
          siteUsed: Xk.siteUsed,
          subsiteUsed: Xk.subsiteUsed,
          playSessionId: (0, lk.k)(mk),
          visitSessionId: (0, qk.getVisitSessionId)(),
          clientReason: jk.p.reason,
          budgetBasis: (0, Pk.h)(),
          utcOffsetMinutes: (0, Jk.g)(),
          inputClass: (0, Ik.d)(),
          ...null !== Mk.p && {
            diagClaim: Mk.p.claimId
          },
          ...null !== Dk && {
            webGpuLoss: Dk
          },
          ...null !== ak && {
            review: ak
          }
        };
      return null !== uk && (0, dk.rc)(uk) ? (wk.lobbyName = (0, Qk.i)(uk, (0, Qk.r)(mk), Gk), {
        roomName: `classic_${Zk.f}`,
        joinOptions: wk
      }) : {
        roomName: mk,
        joinOptions: wk
      }
    }
  },
  12919: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => hk
    });
    let Qk = null;

    function hk() {
      Qk = performance.now()
    }

    function ck() {
      return Qk
    }
  },
  39048: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      d: () => ck,
      h: () => xk
    });
    var Qk = Gk(38911);
    let hk = null;

    function ck(kk) {
      hk = null === kk ? null : {
        ...kk
      }
    }

    function xk(kk) {
      return null === hk ? kk : {
        horizontal: Math.min(kk.horizontal, hk.horizontal),
        vertical: Math.min(kk.vertical, hk.vertical)
      }
    }

    function Hk(kk) {
      const [mk, Gk] = (0, Qk.d)(kk);
      return null === hk ? [mk, Gk] : [Math.max(kk[0], Math.min(mk, hk.horizontal)), Math.max(kk[1], Math.min(Gk, hk.vertical))]
    }
  },
  7773: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => Tk,
      F: () => vk,
      I: () => lk,
      L: () => xk,
      O: () => Hk,
      Q: () => ik,
      d: () => Lk,
      e: () => qk,
      f: () => uk,
      j: () => Sk,
      n: () => gk,
      r: () => Rk,
      s: () => pk,
      u: () => Ck,
      x: () => Ik
    });
    var Qk = Gk(7777);
    const hk = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let ck = hk;

    function xk(kk) {
      ck = null !== kk && void 0 !== kk ? kk : hk
    }

    function Hk() {
      return ck
    }
    const Jk = new Set,
      dk = new Set;
    let Zk = -1;
    const jk = new Set,
      Mk = new Set;
    let nk = 0,
      ek = 0;
    const Xk = new Set,
      Uk = new Set;

    function gk(kk) {
      return Jk.add(kk), () => {
        Jk.delete(kk)
      }
    }

    function lk(kk, mk) {
      for (const Qk of Jk) try {
        Qk(kk)
      } catch (Gk) {
        mk(Gk)
      }
    }

    function pk(kk) {
      return dk.add(kk), () => {
        dk.delete(kk)
      }
    }

    function qk(kk, mk) {
      const Gk = Zk < 0 ? 0 : kk - Zk;
      Zk = kk;
      for (const hk of dk) try {
        hk(Gk)
      } catch (Qk) {
        mk(Qk)
      }
    }

    function Ck(kk) {
      return jk.add(kk), () => {
        jk.delete(kk)
      }
    }

    function Rk(kk) {
      return Mk.add(kk), () => {
        Mk.delete(kk)
      }
    }
    let Pk = 0;

    function Lk(kk) {
      Pk += kk
    }

    function ik() {
      const kk = Pk;
      return Pk = 0, kk
    }

    function Ik(kk) {
      return Xk.add(kk), () => {
        Xk.delete(kk)
      }
    }

    function Tk(kk) {
      return Uk.add(kk), () => {
        Uk.delete(kk)
      }
    }

    function vk() {
      nk = 0, ek = 0, Zk = -1
    }

    function Sk(kk, mk) {
      if ("paced" === kk) return ek += mk, null;
      if ("drawn" !== kk && "skipped" !== kk) return null;
      const Gk = mk + ek;
      return ek = 0, Gk
    }

    function uk(kk, mk, Gk, hk) {
      const ck = (0, Qk.k)(mk),
        xk = kk > 0 ? performance.now() : 0;
      for (let Qk = 0; Qk < kk; Qk++)
        for (const kk of Xk) try {
          kk()
        } catch (Hk) {
          hk(Hk)
        }
      if (kk > 0 && Lk(performance.now() - xk), null !== Gk) {
        for (const kk of jk) try {
          kk(Gk)
        } catch (Hk) {
          hk(Hk)
        }
        nk += Gk
      }
      if ("drawn" === mk) {
        const kk = nk;
        nk = 0;
        for (const mk of Mk) try {
          mk(kk)
        } catch (Hk) {
          hk(Hk)
        }
      }
      for (const Qk of Uk) try {
        Qk(kk, ck)
      } catch (Hk) {
        hk(Hk)
      }
    }
  },
  44031: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk
    });
    var Qk = Gk(44035),
      hk = Gk(42455);

    function ck(kk) {
      return {
        current: () => kk,
        watch: () => () => {}
      }
    }

    function xk() {}
    const Hk = Object.freeze([0, 0, 0]),
      Jk = {
        states: {
          health: ck({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: ck({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: ck({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: ck({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: ck({}),
          creativeVisibility: ck({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: ck(null),
          heldItemAim: ck({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: ck(!1),
          gliderBoostFuel: ck(0),
          flight: ck({
            canFly: !1,
            flying: !1
          }),
          crafting: ck({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: ck({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: ck({}),
          fullInventory: ck(!1),
          crosshairTarget: ck({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: ck(!0),
          freeCamera: ck({
            allowed: !1,
            movesFly: !1
          }),
          replay: ck(null),
          replayEdits: ck(null),
          replayRecorder: ck(hk.c),
          replayVideoExporting: ck(!1)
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
          selectHotbarSlot: xk,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: xk,
          setInventoryOpen: xk,
          changeIronChestPasskey: xk,
          dragReplayCamera: xk,
          applyTemporaryThirdPerson: xk,
          holdEmoteWheel: xk,
          recordFlyingMiddleText: xk,
          focusCrafting: xk,
          craftRecipe: () => ({
            UH: 0,
            AJ: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: xk,
          setShopOpen: xk,
          buyShopItem: xk,
          saveBedwarsQuickBuy: xk,
          setLobbyPromoShown: xk,
          lobbyManage: xk,
          sendChatMessage: () => !1,
          ignorePlayer: xk,
          reportPlayer: xk,
          reportWorldCodeChat: xk,
          requestDiscordReportKey: xk,
          reportLobbyOrGame: xk,
          playEmote: xk,
          updateMyCosmetic: xk,
          writeOnBoard: xk,
          writeBook: xk,
          writeNameTag: xk,
          setCustomLobbyBlock: xk,
          openIronChest: xk,
          sendCodeCollab: xk,
          clickCodeBlock: xk,
          bindCustomButtonKeys: xk,
          pressCustomButton: xk,
          moveReplayFreecam: xk,
          holdReplayFreecamVertical: xk,
          respawn: xk,
          wakeUp: xk,
          requestLeaderboard: xk,
          completeTask: xk,
          setServerCookie: xk,
          achievementRequest: xk,
          answerUiRequest: xk,
          chooseRewardedAd: xk,
          answerCreatorPurchase: xk,
          setCameraZoom: xk,
          setFreeCameraMovesFly: xk,
          setBlockHighlight: xk,
          setCrosshairInteractPrompt: xk,
          setLookSensitivity: xk,
          replayAction: xk,
          setReplayPlaying: xk,
          seekReplay: xk,
          setReplayCameraMode: xk,
          syncReplayCameraMode: xk,
          setReplayCameraKeyframe: xk,
          moveReplayCameraKeyframe: xk,
          deleteReplayCameraKeyframes: xk,
          setReplayPlaybackMark: xk,
          playReplayFromStart: xk,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: xk,
          exportReplayVideo: xk,
          toggleRecording: xk,
          saveClip: xk,
          setRecorderPrefs: xk,
          setReplayViewerOpen: xk
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Qk.b,
          worldCodeAiGameState: () => Qk.c
        },
        lookups: {
          localPos: () => Hk,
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
  42479: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      f: () => ck
    });
    var Qk = Gk(41639);
    let hk = null;

    function ck(kk) {
      hk = kk
    }

    function xk() {
      const kk = hk;
      if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.iN)) return null;
      if ((0, Qk.j)(kk)) return !1;
      try {
        return kk.iN()
      } catch (mk) {
        return (0, Qk.k)(kk, mk), !1
      }
    }
  },
  7801: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      f: () => ck,
      h: () => xk,
      i: () => Qk,
      m: () => Hk
    });
    const Qk = {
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
      hk = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      ck = {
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
      xk = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Hk = [16]
  },
  44048: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      f: () => ck,
      j: () => hk
    });
    let Qk = null;

    function hk(kk) {
      Qk = kk
    }

    function ck(kk) {
      Qk === kk && (Qk = null)
    }

    function xk() {
      var kk;
      null === (kk = Qk) || void 0 === kk || kk()
    }
  },
  43876: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk
    });
    var Qk = Gk(4210),
      hk = Gk(4216);

    function ck() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function xk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
      (0, hk.l)(Qk.j.PointerLock, Qk.m.Releasing, 0, 0, 0), kk()
    }
  },
  42333: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => nk,
      h: () => Mk,
      i: () => Xk,
      m: () => qk,
      q: () => jk
    });
    var Qk = Gk(19),
      hk = Gk(4210),
      ck = Gk(4216),
      xk = Gk(4225),
      Hk = Gk(4408),
      Jk = Gk(27);
    let dk = !1;
    const Zk = [0, 0];

    function jk(kk, mk) {
      if (dk = 0 !== kk || 0 !== mk, (0, xk.d)() && dk) return !1;
      const Gk = (0, ck.l)(hk.j.Joystick, 0, kk, mk, 0);
      return Gk && (Zk[0] = kk, Zk[1] = mk), Gk
    }

    function Mk() {
      return dk
    }
    const nk = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function ek(kk) {
      return kk.classList.contains("TouchKeyHit") && Uk() ? null : kk.firstElementChild
    }

    function Xk(kk) {
      return kk.classList.contains("TouchKeyHit") && !kk.classList.contains("CanvasZone") ? {
        whole: !Uk(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: gk(ek(kk))
      }
    }

    function Uk() {
      return document.documentElement.classList.contains(Hk.j)
    }

    function gk(kk) {
      return !(kk instanceof HTMLElement) || kk.offsetWidth <= 0 || kk.offsetHeight <= 0 ? null : {
        width: kk.offsetWidth,
        height: kk.offsetHeight
      }
    }

    function lk(kk, mk) {
      const Gk = kk => Math.min(65535, Math.round(4 * kk));
      return (Gk(kk) | Gk(mk) << 16) >>> 0
    }

    function pk(kk) {
      return {
        x: kk.left + kk.width / 2,
        y: kk.top + kk.height / 2,
        radius: Math.min(kk.width, kk.height) / 2
      }
    }
    const qk = new class {
      constructor(kk) {
        this.write = kk, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        mk ? this.elements.set(kk, {
          element: mk,
          hidden: Gk
        }) : this.elements.delete(kk), this.measureOne(kk)
      }
      measure() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = kk.left, this.canvasTop = kk.top;
        for (const mk of this.elements.keys()) this.measureOne(mk)
      }
      hitZone(kk, mk) {
        let Gk = null,
          Qk = 1;
        for (const hk of this.elements.keys()) {
          const ck = this.shown(hk);
          if (!ck) continue;
          const {
            rect: xk,
            element: Hk
          } = ck, Jk = pk(xk), dk = Math.max(0, xk.width / 2 - Jk.radius), Zk = Math.max(0, xk.height / 2 - Jk.radius), jk = Math.max(0, Math.abs(kk - Jk.x) - dk), Mk = Math.max(0, Math.abs(mk - Jk.y) - Zk), nk = Hk.firstElementChild;
          let Xk = Math.hypot(jk, Mk) / Jk.radius;
          const Uk = gk(ek(Hk));
          Uk && (Xk = Math.min(Xk, Math.max(2 * Math.abs(kk - Jk.x) / Uk.width, 2 * Math.abs(mk - Jk.y) / Uk.height))), Xk < Qk && (Gk = {
            code: hk,
            element: Hk,
            key: nk,
            ...Jk
          }, Qk = Xk)
        }
        return Gk
      }
      measureOne(kk) {
        const mk = this.shown(kk);
        if (!mk) return void this.write(hk.j.TouchZone, kk, 0, 0, 0);
        const {
          rect: Gk,
          element: Qk
        } = mk, ck = pk(Gk);
        this.write(hk.j.TouchZone, kk, ck.x - this.canvasLeft, ck.y - this.canvasTop, lk(Gk.width, Gk.height));
        const xk = gk(ek(Qk));
        this.write(hk.j.TouchZone, 256 | kk, 0, 0, xk ? lk(xk.width, xk.height) : 0)
      }
      shown(kk) {
        const mk = this.elements.get(kk),
          Gk = Qk.b.get("worldPanelHud");
        if (!mk || mk.hidden || "none" === Gk) return null;
        const hk = mk.element.getBoundingClientRect();
        return hk.width <= 0 || hk.height <= 0 ? null : {
          rect: hk,
          element: mk.element
        }
      }
    }(ck.l);
    (0, Jk.n)(Hk.d, (() => {
      qk.measure()
    }))
  },
  7637: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => xk,
      j: () => dk
    });
    var Qk = Gk(4210),
      hk = Gk(4216);
    const ck = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function xk(kk) {
      return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !ck.has(kk.type))
    }

    function Hk(kk) {
      let mk = null;
      const Gk = Gk => {
          const hk = xk(Gk);
          hk !== mk && (mk = hk, kk(Qk.j.UiCapture, Qk.z.Keyboard, 0, 0, hk ? Qk.z.Keyboard : 0))
        },
        hk = kk => {
          Gk(kk.target)
        },
        ck = kk => {
          Gk(kk.relatedTarget)
        },
        Hk = () => {
          Gk(document.activeElement)
        },
        Jk = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", hk, Jk), document.addEventListener("focusout", ck, Jk), document.addEventListener("keydown", Hk, Jk), Gk(document.activeElement), () => {
        document.removeEventListener("focusin", hk, Jk), document.removeEventListener("focusout", ck, Jk), document.removeEventListener("keydown", Hk, Jk)
      }
    }
    const Jk = new Map;

    function dk(kk, mk) {
      var Gk;
      let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Jk.set(Qk, (null !== (Gk = Jk.get(Qk)) && void 0 !== Gk ? Gk : 0) & ~kk | mk & kk);
      let ck = 0;
      for (const hk of Jk.values()) ck |= hk;
      return (0, hk.n)(kk, ck & kk)
    }
  },
  44128: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => gk,
      e: () => lk
    });
    var Qk = Gk(44132),
      hk = Gk(2266),
      ck = Gk(906),
      xk = Gk(2231),
      Hk = Gk(2412),
      Jk = Gk(1439),
      dk = Gk(822),
      Zk = Gk(1362);
    async function jk(kk, mk) {
      const {
        "3PSIDMCPP": Gk
      } = await (0, Zk.postJsonWithMetricsCookiesAndJsonResponse)(`${Jk.clientSideServerUrls.indexUrl}/index/app-attestation`, mk, {
        retries: 0
      }, kk.getMetricsCookies());
      kk.setAppAttestedAuthJwt(Gk)
    }
    async function Mk(kk) {
      if ("mobileAndroid" === dk.siteUsed && await async function(kk) {
          try {
            return await jk(kk, {
              trafficCode: await kk.getTrafficCode()
            }), !0
          } catch (mk) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", mk), !1
          }
        }(kk)) return !0;
      try {
        const {
          token: mk
        } = await (0, Hk.b)();
        return await jk(kk, {
          appCheckToken: mk
        }), !0
      } catch (mk) {
        return mk instanceof hk.b && "failed" === mk.code ? (console.warn("The app couldn't get an App Check token:", mk), kk.markAppAttestationTried()) : console.error("Failed to attest the app:", mk), !1
      }
    }
    async function nk(kk, mk) {
      return function(kk) {
        return "object" === typeof kk && null !== kk && kk.code === ck.c.VpnIp.code
      }(mk) && function(kk) {
        return xk.appBridge.supports("appCheck") && kk.isLoggedIn() && !kk.hasTriedAppAttestation()
      }(kk) && await Mk(kk)
    }
    var ek = Gk(42074),
      Xk = Gk(41623),
      Uk = Gk(41796);
    const gk = Qk.e.timeForPlayerToConnect - 1e4;
    async function lk(kk, mk, Gk, Qk) {
      let hk;
      try {
        hk = await kk.getTrafficCode()
      } catch (Zk) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Zk), new Uk.n(Zk)
      }
      const {
        gameNameWithVariation: ck,
        lobbyName: xk
      } = mk, Hk = () => {
        const mk = (0, ek.f)(kk, ck, xk, hk, (kk => {
          var mk;
          return null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.isUsingCustomGameTexturePack(kk)) && void 0 !== mk && mk
        }));
        mk.joinOptions.wasmClient = !0;
        const Hk = (0, Xk.G)();
        return null !== Hk && (mk.joinOptions.renderBackend = Hk), mk.joinOptions.joinAdHold = Qk, mk
      }, {
        roomName: Jk,
        joinOptions: dk
      } = Hk();
      return {
        endpoint: mk.endpoint,
        roomName: Jk,
        joinOptions: dk,
        session: {
          gameNameWithVariation: ck,
          lobbyName: xk,
          playerDbId: kk.whamm
        },
        optionsAfterRefusal: async mk => await nk(kk, mk) ? Hk().joinOptions : null
      }
    }
  },
  44286: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ek,
      f: () => Mk,
      j: () => jk,
      n: () => nk
    });
    var Qk = Gk(6016),
      hk = Gk(39048),
      ck = Gk(5994),
      xk = Gk(44183),
      Hk = Gk(41842);
    let Jk = null,
      dk = null,
      Zk = null;

    function jk(kk) {
      Jk = kk, dk = null
    }

    function Mk() {
      var kk, mk;
      return null !== (kk = null === (mk = Jk) || void 0 === mk ? void 0 : mk.footprint()) && void 0 !== kk ? kk : null
    }

    function nk() {
      var kk;
      Jk = null, dk = null, null === (kk = Zk) || void 0 === kk || kk.sessionStopped()
    }

    function ek() {
      return Zk ??= new Hk.e((0, ck.k)(), {
        gc: () => {
          const kk = (0, Qk.b)();
          return null === kk ? null : {
            full30s: kk.fullGcs30s(),
            high: null !== kk.highEpisode()
          }
        },
        resetBaseline: () => {
          dk = null
        },
        markBaseline: () => {
          dk ??= Mk()
        },
        headroomBytes: () => {
          const kk = Mk();
          return null === kk || null === dk ? null : dk + (0, ck.i)() - kk
        },
        sheds: () => {
          var kk, mk;
          return null !== (kk = null === (mk = Jk) || void 0 === mk ? void 0 : mk.sheds()) && void 0 !== kk ? kk : 0
        },
        reachable: hk.h
      }, {
        now: () => performance.now(),
        after: (kk, mk) => {
          const Gk = setTimeout(mk, kk);
          return () => {
            clearTimeout(Gk)
          }
        }
      }, (() => {
        const kk = (0, xk.f)();
        null !== kk && (0, xk.o)(kk)
      }), (kk => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${kk}`)
      })), Zk
    }
  },
  8079: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return xk(kk, mk)
    }

    function hk(kk, mk) {
      return xk(ck(kk), ck(mk))
    }

    function ck(kk) {
      var mk, Gk, Qk, hk, ck;
      return {
        textureOverrides: null !== (mk = kk.textureOverrides) && void 0 !== mk ? mk : {},
        modelOverrides: null !== (Gk = kk.modelOverrides) && void 0 !== Gk ? Gk : {},
        skyBoxes: null !== (Qk = kk.skyBoxes) && void 0 !== Qk ? Qk : {},
        customCss: null !== (hk = kk.customCss) && void 0 !== hk ? hk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ck = kk.animations) && void 0 !== ck ? ck : {}
      }
    }

    function xk(kk, mk) {
      if (kk === mk) return !0;
      if ("object" !== typeof kk || "object" !== typeof mk || null === kk || null === mk || Array.isArray(kk) !== Array.isArray(mk)) return !1;
      const Gk = kk,
        Qk = mk,
        hk = Object.keys(Gk);
      return hk.length === Object.keys(Qk).length && hk.every((kk => Object.prototype.hasOwnProperty.call(Qk, kk) && xk(Gk[kk], Qk[kk])))
    }
    Gk.d(mk, {
      e: () => hk,
      f: () => Qk
    })
  },
  44178: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Rk,
      f: () => qk,
      j: () => Xk,
      l: () => ek
    });
    var Qk = Gk(2449),
      hk = Gk(1450),
      ck = Gk(44124),
      xk = Gk(9605),
      Hk = Gk(41806),
      Jk = Gk(41796);
    const dk = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Zk = 3,
      jk = [500, 1500];

    function Mk(kk) {
      const mk = new URL(kk);
      return {
        secure: "https:" === mk.protocol || "wss:" === mk.protocol,
        host: mk.host,
        pathname: mk.pathname.replace(/\/+$/, ""),
        search: mk.searchParams.toString()
      }
    }

    function nk(kk, mk, Gk) {
      const {
        secure: Qk,
        host: hk,
        pathname: ck,
        search: xk
      } = Mk(kk);
      return `${Qk?"https":"http"}://${hk}${ck}/matchmake/${mk}/${encodeURIComponent(Gk)}${xk?`?${xk}`:""}`
    }

    function ek(kk, mk) {
      var Gk;
      const Qk = null !== (Gk = mk.protocol) && void 0 !== Gk ? Gk : "ws";
      if ("ws" !== Qk) throw new Error(`seat reservation asks for the ${Qk} transport`);
      const {
        secure: hk,
        host: ck,
        pathname: xk,
        search: Hk
      } = Mk(kk), Jk = new URLSearchParams(Hk);
      Jk.append("sessionId", mk.sessionId), mk.reconnectionToken && Jk.append("reconnectionToken", mk.reconnectionToken);
      return `${hk?"wss":"ws"}://${mk.room.publicAddress||`${ck}${xk}`}/${mk.room.processId}/${mk.room.roomId}?${Jk.toString()}`
    }
    async function Xk(kk, mk, Gk) {
      var Hk;
      let dk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Mk = null !== (Hk = dk.sleep) && void 0 !== Hk ? Hk : Qk.e,
        ek = new hk.e(dk.signal),
        Xk = new xk.d((() => {
          (0, hk.n)(ek.controller, new xk.e("seat"))
        })),
        {
          signal: pk
        } = ek;
      try {
        const Qk = await (0, ck.f)((() => async function(kk, mk, Gk, Qk) {
          var ck;
          const {
            signal: xk,
            sleep: Hk
          } = Qk, dk = nk(kk, "joinOrCreate", mk), Mk = JSON.stringify(Gk);
          let ek = null;
          for (let nk = 0; nk < Zk; nk++) {
            var Xk;
            if (nk > 0) await Hk(null !== (Xk = jk[nk - 1]) && void 0 !== Xk ? Xk : 1500, xk);
            let kk;
            (0, hk.y)(xk);
            try {
              kk = await gk(dk, Mk, Qk)
            } catch (pk) {
              (0, hk.y)(xk), ek = Uk(pk);
              continue
            }
            const {
              response: mk,
              answer: Gk,
              refusal: ck,
              lost: Zk
            } = kk;
            if (null === Zk) {
              if (null !== ck) throw lk(ck, Gk);
              if (mk.ok && null !== Gk && Pk(Gk)) return Gk;
              ek = new Jk.m(`seat request answered HTTP ${mk.status}${null===Gk?" without JSON":" without a seat"}`, !1, void 0, mk.status)
            } else ek = Uk(Zk.error)
          }
          throw null !== (ck = ek) && void 0 !== ck ? ck : new Jk.m("seat request made no attempt", !1)
        }(kk, mk, Gk, {
          ...dk,
          signal: pk,
          sleep: Mk
        })), pk, Mk);
        return Xk.answered(), Qk
      } finally {
        Xk.stop(), ek.unfollow()
      }
    }

    function Uk(kk) {
      return new Jk.m(kk instanceof Error ? kk.message : String(kk), !0, kk)
    }
    async function gk(kk, mk, Gk) {
      var Qk;
      const {
        signal: ck
      } = Gk, xk = null !== (Qk = Gk.fetch) && void 0 !== Qk ? Qk : fetch, Hk = await xk(kk, {
        method: "POST",
        headers: {
          ...dk,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: mk,
        credentials: "include",
        signal: ck
      }), {
        answer: Jk,
        lost: Zk
      } = await async function(kk) {
        try {
          const mk = await kk.json();
          return {
            answer: "object" === typeof mk && null !== mk ? mk : null,
            lost: null
          }
        } catch (mk) {
          return {
            answer: null,
            lost: mk instanceof SyntaxError ? null : {
              error: mk
            }
          }
        }
      }(Hk), jk = null !== Jk && "string" === typeof Jk.error ? Jk.error : null;
      var Mk;
      null !== jk && (null === (Mk = Gk.onRefusal) || void 0 === Mk || Mk.call(Gk));
      return (0, hk.y)(ck), {
        response: Hk,
        answer: Jk,
        refusal: jk,
        lost: Zk
      }
    }

    function lk(kk, mk) {
      return new Jk.h(kk, "number" === typeof(null === mk || void 0 === mk ? void 0 : mk.code) ? mk.code : 0, (0, Hk.n)(kk).text)
    }
    class pk extends Error {
      constructor(kk, mk) {
        super(kk), this.code = mk, this.name = "SeatHttpError"
      }
    }
    async function qk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: hk,
        answer: ck,
        refusal: xk,
        lost: Hk
      } = await gk(nk(kk, "reconnect", mk), JSON.stringify({
        reconnectionToken: Gk
      }), Qk);
      if (null !== Hk) throw Hk.error;
      if (!hk.ok) {
        const kk = null !== ck && "number" === typeof ck.code && 0 !== ck.code ? ck.code : hk.status;
        throw new pk(`the seat's reconnect was refused: ${null!==xk&&void 0!==xk?xk:`HTTP ${hk.status}`}`, kk)
      }
      if (null !== xk) throw lk(xk, ck);
      if (null === ck || !Pk(ck)) throw new Error("the seat's reconnect answered " + (null === ck ? "without JSON" : "without a seat"));
      return {
        ...ck,
        reconnectionToken: Gk
      }
    }
    const Ck = 10;

    function Rk(kk) {
      if (kk.byteLength < 2 || kk[0] !== Ck) return null;
      const mk = 2 + kk[1];
      return mk > kk.byteLength ? null : (new TextDecoder).decode(kk.subarray(2, mk))
    }

    function Pk(kk) {
      const mk = kk.room;
      return "string" === typeof kk.sessionId && "object" === typeof mk && null !== mk && "string" === typeof mk.roomId && "string" === typeof mk.processId && "string" === typeof mk.name
    }
  },
  8072: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => Hk
    });
    var Qk = Gk(3021),
      hk = Gk(8079);
    let ck = null;

    function xk(kk) {
      ck = {
        pack: kk.metaData.id === Qk.c ? null : kk
      }
    }

    function Hk(kk) {
      return !(null === ck || !(0, hk.f)(ck.pack, kk)) && (ck = null, !0)
    }
  },
  41488: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk
    });
    const Qk = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44292: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk,
      g: () => Qk
    });
    const Qk = "bloxd-wasm-joined",
      hk = "bloxd-wasm-first-view"
  },
  44103: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      followPageUiPack: () => wX,
      loadGameAheadOfCode: () => Hn,
      packForGame: () => aX,
      playWasmGame: () => yX,
      prefetchWasmPreviews: () => fM,
      setGamePackConfirm: () => oe,
      startWasmPlay: () => bX,
      startWasmPreviews: () => FM
    });
    var Qk = Gk(906),
      hk = Gk(1473),
      ck = Gk(730),
      xk = Gk(44107),
      Hk = Gk(2579),
      Jk = Gk(27),
      dk = Gk(6920),
      Zk = Gk(7299),
      jk = Gk(1707),
      Mk = Gk(2272),
      nk = Gk(1724),
      ek = Gk(10204),
      Xk = Gk(1553),
      Uk = Gk(13145),
      gk = Gk(902),
      lk = Gk(1561),
      pk = Gk(6810),
      qk = Gk(2439),
      Ck = Gk(5820);
    let Rk = null,
      Pk = null,
      Lk = null,
      ik = !1,
      Ik = "previews",
      Tk = null,
      vk = !1,
      Sk = 0,
      uk = null,
      Dk = 0;

    function ak(kk) {
      Ik = kk
    }

    function wk(kk) {
      var mk;
      const Gk = kk instanceof Error ? kk.name : null;
      return null !== (mk = gk.i.find((kk => kk === Gk))) && void 0 !== mk ? mk : "other"
    }

    function Ek() {
      Rk ??= performance.now()
    }

    function Yk() {
      Ok(null === Tk || "ok" === Tk ? "stopped" : Tk)
    }

    function Ok(kk) {
      var mk;
      const Gk = uk;
      if (null === Gk) return;
      uk = null;
      const Qk = performance.now();
      (0, lk.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (mk = Pk) && void 0 !== mk ? mk : Gk) - Gk)),
        bootMs: Math.round(Qk - Gk),
        recycles: Sk
      }, {
        outcome: kk,
        deviceMemory: (0, pk.k)()
      })
    }

    function Kk(kk) {
      Pk ??= performance.now(), Tk = kk, Dk > 0 && bk()
    }

    function bk() {
      null !== Pk && null !== Tk && (0, Xk.O)("wasm_loaded", Pk, `${Tk}:${(0,pk.k)()}`)
    }
    const tk = {
      ready: () => {
        qk.e.markAdmissionAwaited()
      },
      adEnded: () => {
        qk.e.markJoinAdEnded()
      },
      admitted: () => {
        qk.e.markAdmitted()
      }
    };
    var Bk = Gk(44116),
      Nk = Gk(439),
      Wk = Gk(822),
      Vk = Gk(39);
    var zk = Gk(42077),
      Ak = Gk(1958),
      yk = Gk(44124),
      Fk = Gk(13099),
      fk = Gk(9605),
      rk = Gk(42860),
      sk = Gk(2600),
      km = Gk(7773),
      mm = Gk(41787),
      Gm = Gk(44031),
      Qm = Gk(43975);
    const hm = {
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

    function cm(kk) {
      const mk = {
        ...Gm.b[kk]
      };
      for (const Gk of Object.keys(hm[kk])) delete mk[Gk];
      return mk
    }

    function xm() {
      var kk, mk;
      return null === (kk = null === (mk = (0, mm.i)()) || void 0 === mk ? void 0 : mk.localPlayerAlive()) || void 0 === kk || kk
    }

    function Hm() {
      var kk, mk;
      return null !== (kk = null === (mk = (0, mm.i)()) || void 0 === mk ? void 0 : mk.localDeaths()) && void 0 !== kk ? kk : null
    }
    const Jm = {
        current: xm,
        watch: kk => {
          let mk = xm(),
            Gk = Hm();
          return (0, km.x)((() => {
            const Qk = xm(),
              hk = Hm(),
              ck = null !== hk && null !== Gk && hk !== Gk;
            Gk = hk, ck ? (mk || kk(!0), kk(!1), Qk && kk(!0), mk = Qk) : Qk !== mk && (mk = Qk, kk(Qk))
          }))
        }
      },
      dm = {
        states: {
          ...cm("states"),
          localPlayerAlive: Jm
        },
        events: {
          ...cm("events"),
          localPlayerAliveSet: {
            watch: Jm.watch
          }
        },
        commands: {
          ...cm("commands"),
          respawn: () => {
            var kk;
            null === (kk = (0, mm.i)()) || void 0 === kk || kk.respawn()
          },
          playEmote: kk => {
            var mk;
            null === (mk = (0, mm.i)()) || void 0 === mk || mk.send(Qm.b.PlayEmote, (0, Qm.C)({
              ij: kk
            }))
          },
          applyTemporaryThirdPerson: kk => {
            var mk;
            let {
              durationMs: Gk
            } = kk;
            null === (mk = (0, mm.i)()) || void 0 === mk || mk.thirdPersonFor(Gk)
          },
          bindCustomButtonKeys: kk => {
            var mk;
            null === (mk = (0, mm.i)()) || void 0 === mk || mk.bindCustomButtonKeys(kk)
          },
          pressCustomButton: kk => {
            let {
              id: mk,
              down: Gk
            } = kk;
            const Qk = (0, mm.i)();
            !0 === (null === Qk || void 0 === Qk ? void 0 : Qk.pressCustomButton(mk, Gk)) && Gk && Qk.predictSpectatorSwitch(mk, sk.c.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: kk => {
            const mk = (0, Qm.O)({
                nJ: kk
              }),
              Gk = () => {
                const kk = (0, mm.i)();
                return !(null !== kk && void 0 !== kk && kk.isSessionLive) || kk.send(Qm.b.StopSleeping, mk)
              };
            if (!Gk()) {
              const kk = (0, km.x)((() => {
                Gk() && kk()
              }))
            }
          },
          setCameraZoom: kk => {
            var mk;
            null === (mk = (0, mm.i)()) || void 0 === mk || mk.setCameraZoom(kk)
          }
        },
        queries: cm("queries"),
        lookups: {
          ...cm("lookups"),
          cameraZoom: () => {
            var kk, mk;
            return null !== (kk = null === (mk = (0, mm.i)()) || void 0 === mk ? void 0 : mk.cameraZoom()) && void 0 !== kk ? kk : 0
          }
        }
      };
    var Zm = Gk(41806),
      jm = Gk(7234),
      Mm = Gk(41796),
      nm = Gk(41802),
      em = Gk(44128),
      Xm = Gk(1484),
      Um = Gk(119),
      gm = Gk(6937),
      lm = Gk(3391),
      pm = Gk(1393);
    const qm = {
      Ex: () => (0, Xm.i)(),
      inbuiltOverwritten: () => gm.f,
      reflectApplyHit: () => pm.b,
      definerHit: () => Um.currentUrl.c,
      emitReplaced: () => (0, Jk.c)(),
      confirmMesh: () => (0, lm.d)(),
      confirmMeshHitStack: () => (0, lm.e)()
    };
    var Cm = Gk(41811),
      om = Gk(44141);
    var Rm = Gk(19),
      Pm = Gk(2581),
      Lm = Gk(2560),
      im = Gk(2638),
      Im = Gk(1424),
      Tm = Gk(1480),
      Sm = Gk(41596);

    function um() {
      return Tm.e.get().getCurrentLanguageCode()
    }

    function Dm(kk) {
      const mk = () => {
        kk({
          translate: (kk, mk) => (0, Im.u)(um(), kk, mk),
          keyBindingText: kk => {
            const mk = (0, Lm.t)(kk, Rm.b.get("isTouchScreen"));
            return null !== mk ? (0, Im.y)(um(), mk.translationKey, mk.params) : (0, Lm.o)((0, Lm.s)(kk))
          },
          socialBadge: im.f,
          hiddenNames: Pm.d.shown,
          loadsFontRest: (0, Sm.e)(um())
        })
      };
      let Gk = !1;
      const Qk = () => {
        const kk = um();
        (0, Im.m)(kk).then((() => {
          Gk || kk !== um() || mk()
        }))
      };
      let hk = (0, im.i)();
      mk(), Qk();
      const ck = [(0, Tm.f)((() => {
        mk(), Qk()
      })), (0, Jk.n)("customBindingsChanged", mk), (0, Jk.n)("appManagerUpdated|isTouchScreen", mk), (0, im.b)((() => {
        const kk = (0, im.i)();
        kk !== hk && (hk = kk, mk())
      })), Pm.d.subscribe(mk)];
      return () => {
        Gk = !0;
        for (const kk of ck) kk()
      }
    }
    var am = Gk(1432),
      wm = Gk(43876),
      Em = Gk(41876);
    const Ym = {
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
      wasmScreens: am.wasmScreens
    };
    let Om = null;

    function Km(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Om ? function(kk) {
        var mk, Gk;
        let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [hk, ck] = kk.split(":"), xk = null !== (mk = null === (Gk = Ym[hk]) || void 0 === Gk ? void 0 : Gk[ck]) && void 0 !== mk ? mk : kk;
        return xk.replace(/\{\{(\w+)\}\}/g, ((kk, mk) => {
          var Gk;
          return null !== (Gk = Qk[mk]) && void 0 !== Gk ? Gk : kk
        }))
      }(kk, mk) : Om(kk, mk)
    }

    function bm(kk, mk) {
      (0, wm.e)();
      const Gk = document.createElement("div");
      Gk.setAttribute("role", "alertdialog"), Gk.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Qk = document.createElement("div");
      Qk.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const hk = document.createElement("h2");
      hk.textContent = Km(kk.title);
      const ck = document.createElement("p");
      if (ck.textContent = Km(kk.help, kk.helpValues), ck.style.whiteSpace = "pre-line", Qk.append(hk, ck), kk.discordLink) {
        const kk = document.createElement("a");
        kk.href = Em.c, kk.target = "_blank", kk.rel = "noreferrer", kk.style.color = "#8ab4ff", kk.textContent = Km("wasmScreens:reportOnDiscord"), Qk.append(kk)
      }
      const xk = document.createElement("div");
      return xk.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Qk.append(xk), Gk.append(Qk), document.body.append(Gk), new Promise((Qk => {
        const hk = kk => {
            null === mk || void 0 === mk || mk.removeEventListener("abort", ck), Gk.remove(), Qk(kk)
          },
          ck = () => {
            hk(!1)
          };
        null === mk || void 0 === mk || mk.addEventListener("abort", ck, {
          once: !0
        });
        const Hk = (kk, mk) => {
          const Gk = document.createElement("button");
          Gk.textContent = Km(kk), Gk.style.cssText = "padding:0.5rem 1.25rem;font:inherit", Gk.addEventListener("click", (() => {
            hk(mk)
          })), xk.append(Gk)
        };
        null !== kk.cancel && Hk(kk.cancel, !1), Hk(kk.confirm, !0)
      }))
    }
    var tm = Gk(13090),
      Bm = Gk(749),
      Nm = Gk(757),
      Wm = Gk(2609),
      Vm = Gk(3358),
      zm = Gk(44099),
      Am = Gk(3363);
    const ym = ["none", "idle", "now"];

    function Fm() {
      const kk = () => (0, Vm.u)();
      return {
        memoryBytes: () => (0, Vm.o)().buffer.byteLength,
        reserveUpFront: mk => kk().EM(mk),
        reserveAhead: mk => kk().wM(mk),
        setCeiling: mk => {
          kk().YM(mk)
        },
        lowWater: () => ym[kk().aM()] ?? "none",
        stats: () => function(kk) {
          const mk = new Uint32Array((0, Vm.o)().buffer, kk, 17),
            Gk = kk => mk[kk] ?? 0,
            Qk = kk => ({
              upFront: Gk(kk),
              ahead: Gk(kk + 1),
              onDemandInFrame: Gk(kk + 2),
              onDemand: Gk(kk + 3)
            });
          return {
            memoryBytes: Gk(0),
            initialBytes: Gk(1),
            liveBytes: Gk(2),
            peakLiveBytes: Gk(3),
            headroomBytes: Gk(4),
            unusedBytes: Gk(5),
            ceilingBytes: Gk(6),
            reservesRefused: Gk(7),
            grows: Qk(8),
            grownBytes: Qk(12),
            allocationsRefused: Gk(16)
          }
        }(kk().bM()),
        takeBallast: () => kk().tM(),
        takePressure: () => kk().NM()
      }
    }
    var fm = Gk(7574),
      rm = Gk(6052);
    var sm = Gk(44061),
      kG = Gk(1567),
      mG = Gk(2418),
      GG = Gk(1569),
      QG = Gk(5836),
      hG = Gk(42122),
      cG = Gk(42086),
      xG = Gk(42091),
      HG = Gk(808);
    var JG = Gk(6284);
    let dG = null;
    var ZG = Gk(1439),
      jG = Gk(1450),
      MG = Gk(2449),
      nG = Gk(6816),
      eG = Gk(6903),
      XG = Gk(6435),
      UG = Gk(63),
      gG = Gk(994),
      lG = Gk(2423),
      pG = Gk(990),
      qG = Gk(12919),
      CG = Gk(980),
      oG = Gk(44150),
      RG = Gk(7777),
      PG = Gk(42479),
      LG = Gk(6835),
      iG = Gk(5934);
    const IG = "webGpuHiddenKillRetry",
      TG = 144e5;
    var vG = Gk(44153);

    function SG(kk) {
      let {
        surface: mk,
        backend: Gk
      } = kk;
      const Qk = (hk = mk.width, ck = mk.height, Math.max(0, hk) * Math.max(0, ck) * 8);
      var hk, ck;
      if ("webgl" !== Gk && "webgl1" !== Gk) return Qk;
      try {
        var xk;
        const kk = mk,
          Qk = "webgl" === Gk ? kk.getContext("webgl2") : kk.getContext("webgl");
        null === Qk || void 0 === Qk || null === (xk = Qk.getExtension("WEBGL_lose_context")) || void 0 === xk || xk.loseContext()
      } catch {}
      return Qk
    }
    var uG = Gk(6843);

    function DG(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Gk;
        const Qk = mk(),
          hk = kk ? Qk.getContext("webgl") : Qk.getContext("webgl2");
        return null !== hk && (null === (Gk = hk.getExtension("WEBGL_lose_context")) || void 0 === Gk || Gk.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var aG = Gk(44088),
      wG = Gk(42070);
    const EG = (YG = function(kk) {
      const mk = new URLSearchParams(kk).get("wasmFill");
      return "any" === mk || "cores" === mk ? mk : null
    }("undefined" === typeof window ? "" : window.location.search), OG = HG.d.wasm_fill_any_cores_v1, null !== YG ? "any" === YG : "any_cores" === OG);
    var YG, OG;
    const KG = "[bloxd-wasm-client]",
      bG = [6e4, 12e4];
    let tG, BG = null;

    function NG(kk, mk) {
      clearTimeout(tG), BG = kk;
      const Gk = (kk, Qk, hk) => {
        tG = setTimeout((() => {
          const {
            due: hk,
            filledBefore: ck
          } = (0, aG.b)(), xk = function(kk, mk, Gk) {
            if (!(0, wG.b)(EG)) return "gate";
            const Qk = kk.joined();
            return null === Qk ? "no-game" : Qk !== BG ? "other-game" : kk.halted() ? "halted" : mk > 0 ? null : Gk > 0 ? "filled-before" : "none-listed"
          }(mk, hk, ck);
          if ((0, lk.logClientMeasurement)("wasm_cache_fill", {
              due: hk,
              filledBefore: ck,
              atS: Qk / 1e3
            }, {
              result: null !== xk && void 0 !== xk ? xk : "filling"
            }), null === xk) {
            console.info(`${KG} wasm cache fill: downloading ${hk} module(s) for the HTTP cache, ${Qk/1e3} s after playable`);
            const kk = performance.now();
            return void(0, aG.e)().then((mk => {
              let {
                downloaded: Gk,
                failed: Qk
              } = mk;
              const hk = (0, aG.b)().due,
                ck = Math.round(performance.now() - kk),
                xk = Qk > 0 ? "failed" : hk > 0 ? "left" : "filled";
              (0, lk.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Gk,
                failed: Qk,
                left: hk,
                ms: ck
              }, {
                result: xk
              }), console.info(`${KG} wasm cache fill ${xk}: ${Gk} downloaded, ${Qk} failed, ${hk} still due, ${ck} ms`)
            }))
          }
          const Hk = "gate" === xk ? void 0 : bG[kk + 1],
            Jk = `${KG} wasm cache fill skipped: ${xk}, ${Qk/1e3} s after playable, ${`${hk} module(s) due, ${ck} filled before`}${void 0===Hk?"":"; checking again later"}`;
          "none-listed" === xk || "filled-before" === xk ? console.info(Jk) : "gate" !== xk && console.warn(Jk), void 0 !== Hk && Gk(kk + 1, Hk, Hk - Qk)
        }), hk)
      };
      Gk(0, bG[0], bG[0])
    }
    var WG = Gk(41721),
      VG = Gk(1104);
    const zG = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var AG = Gk(44155);
    class yG {
      constructor(kk, mk, Gk) {
        this.showView = kk, this.holdForAd = mk, this.render = Gk
      }
      pointerUnlockRequestsChanged() {
        (0, oG.C)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, oG.q)())
        }]
      }
      setGameViewShown(kk) {
        this.showView(kk)
      }
      setGameView(kk) {
        (0, AG.i)(kk)
      }
      videoAdHold(kk, mk) {
        this.holdForAd(kk, mk)
      }
      gameRender() {
        return this.render()
      }
    }
    class FG {
      leave(kk) {
        ! function(kk) {
          if (null !== (0, nk.c)().websocketUrl) try {
            (0, km.O)().leaveGame(kk)
          } finally {
            (0, nk.q)({
              websocketUrl: null
            })
          }
        }(kk)
      }
      isReplay() {
        return !1
      }
    }
    class fG {
      constructor(kk) {
        this.workMs = kk
      }
      watchFrameStarts(kk) {
        return (0, km.s)(kk)
      }
      watchFrames(kk) {
        return (0, km.r)(kk)
      }
      watchTicks(kk) {
        return (0, km.x)(kk)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var rG = Gk(41889),
      sG = Gk(1731),
      kQ = Gk(44162);

    function mQ(kk) {
      return kk >= 0 ? Math.min(1, kk) : 0
    }

    function GQ(kk, mk) {
      const {
        fade: Gk
      } = kk;
      return null === Gk || mk - Gk.at >= Gk.ms ? kk.volume : Gk.from + (kk.volume - Gk.from) * Math.max(0, (mk - Gk.at) / Gk.ms)
    }

    function QQ(kk) {
      const mk = Object.entries(kk),
        Gk = new Uint32Array(mk.length);
      let Qk = 0;
      for (const [xk, [, Hk]] of mk.entries()) Gk[xk] = Hk.length, Qk += Hk.length;
      const hk = new Float64Array(3 * Qk);
      let ck = 0;
      for (const [, xk] of mk)
        for (const kk of xk) hk.set(kk, ck), ck += 3;
      return {
        blocks: mk.map((kk => {
          let [mk] = kk;
          return mk
        })).join("\0"),
        counts: Gk,
        values: hk
      }
    }
    class hQ {
      constructor(kk, mk) {
        this.core = kk, this.warn = mk, this.latest = 0
      }
      async feed() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cQ;
        const mk = ++this.latest;
        let Gk;
        try {
          Gk = await kk()
        } catch (Qk) {
          return void(this.core.isStopped || mk !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Qk))
        }
        mk === this.latest && (this.core.setBlockColours(Gk) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function cQ() {
      return QQ((await Gk.e(9).then((() => Gk(39389)))).averageColors)
    }
    var xQ = Gk(7786),
      HQ = Gk(7791),
      JQ = Gk(41746),
      dQ = Gk(6245),
      ZQ = Gk(41883),
      jQ = Gk(41705),
      MQ = Gk(741),
      nQ = Gk(9897),
      eQ = Gk(732),
      XQ = Gk(450),
      UQ = Gk(41639);
    const gQ = [3e4, 12e4, 3e5];
    class lQ extends Error {}
    const pQ = {
      mobTypes: MQ.i,
      vehicleTypes: nQ.c,
      mobAiStates: MQ.h,
      playerPoses: eQ.h
    };
    var qQ = Gk(41625),
      CQ = Gk(41648),
      oQ = Gk(41670);

    function RQ(kk) {
      return String(Math.max(0, Math.round(kk)))
    }
    var PQ = Gk(41740),
      LQ = Gk(44169),
      iQ = Gk(1199),
      IQ = Gk(10528),
      TQ = Gk(44174),
      vQ = Gk(44176),
      SQ = Gk(3415),
      uQ = Gk(1542);
    const DQ = "Reconnecting";
    class aQ {
      constructor(kk) {
        this.hooks = kk, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = kk => {
          kk.persisted || this.leave()
        }, this.controller = new SQ.g((mk => kk.reconnect(mk)), {
          isSessionLive: () => !this.ended && kk.isLive(),
          onPhaseChanged: kk => {
            this.onPhaseChanged(kk)
          },
          onReconnected: mk => {
            kk.onReconnected(mk)
          },
          onGaveUp: mk => {
            !this.ended && kk.isLive() && kk.onGaveUp(this.sessionBased, mk)
          }
        })
      }
      onInitialInfo(kk, mk) {
        this.graceMs = kk, this.sessionBased = mk
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(kk) {
        this.ended || this.controller.onConnectionLost(kk, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const kk = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          mk = this.controller.heldToken;
        this.end(), kk && "" !== mk && this.hooks.releaseSeat(mk)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(kk) {
        const mk = (0, SQ.G)(kk);
        mk !== this.stopped && (this.stopped = mk, this.hooks.freeze(mk));
        const Gk = "frozen" === kk || "resuming" === kk && this.frozen;
        Gk && !this.frozen ? (0, uQ.C)(DQ, {
          overridesPause: !0
        }) : !Gk && this.frozen && (0, uQ.y)(DQ), this.frozen = Gk, this.setListening("connected" !== kk), Jk.l.Ij(SQ.B, Gk ? "frozen" : kk)
      }
      setListening(kk) {
        kk !== this.listening && (this.listening = kk, kk ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var wQ = Gk(7637),
      EQ = Gk(4210);
    const YQ = EQ.z.KeysDisabled | EQ.z.LookFrozen | EQ.z.ClicksSuppressed,
      OQ = SQ.j;
    var KQ = (0, vQ.e)("resumingConn");
    class bQ {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = kk, this.now = mk, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, KQ, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new aQ({
          reconnect: kk => this.reconnect(kk),
          isLive: () => kk.isLive(),
          onReconnected: mk => {
            this.landed = mk, kk.onReconnected(mk), this.landIfResumed()
          },
          onGaveUp: (mk, Gk) => {
            this.abortAttempt(), kk.onGaveUp(mk, Gk)
          },
          freeze: mk => {
            kk.pE(mk), (0, wQ.j)(YQ, mk ? YQ : 0, "reconnectFreeze")
          },
          releaseSeat: kk => {
            this.releaseSeat(kk)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, TQ.d)(this, KQ)[KQ]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(kk) {
        let {
          conn: mk,
          graceMs: Gk,
          sessionBased: Qk,
          replayOffer: hk
        } = kk;
        this.session.onInitialInfo(Gk, Qk), this.isResuming() && (this.initialInfoConn = mk, this.initialInfoOffer = hk, this.landIfResumed())
      }
      onResumeComplete(kk) {
        0 !== kk && (kk === (0, TQ.d)(this, KQ)[KQ] ? ((0, TQ.d)(this, KQ)[KQ] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = kk))
      }
      onDropped(kk) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, TQ.d)(this, KQ)[KQ] = 0, this.session.onConnectionLost(kk)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, TQ.d)(this, KQ)[KQ] = 0, this.session.end()
      }
      reconnect(kk) {
        const mk = this.attempt;
        if (null !== mk && this.awaitingJoinRoom(mk)) return mk.result;
        this.abortAttempt();
        const Gk = new AbortController,
          Qk = this.drops,
          hk = {
            attachedAt: null
          },
          ck = this.shell.reconnect(kk, Gk.signal, (() => {
            hk.attachedAt = this.now()
          })).then((kk => {
            if (this.clearAttempt(xk), this.drops !== Qk) throw new Error("the resumed room dropped before its attempt settled");
            return kk
          }), (kk => {
            throw this.clearAttempt(xk), kk
          })),
          xk = {
            abort: Gk,
            socket: hk,
            result: ck
          };
        return this.attempt = xk, ck
      }
      clearAttempt(kk) {
        this.attempt === kk && (this.attempt = null)
      }
      abortAttempt() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const mk = this.attempt;
        this.attempt = null, null === mk || void 0 === mk || mk.abort.abort(kk)
      }
      awaitingJoinRoom(kk) {
        const mk = kk.socket.attachedAt;
        return null !== mk && this.now() - mk < OQ
      }
      releaseSeat(kk) {
        const mk = this.attempt,
          Gk = null !== mk && this.awaitingJoinRoom(mk);
        this.abortAttempt(new Mm.l), Gk || this.shell.releaseSeat(kk)
      }
      landIfResumed() {
        const kk = this.landed;
        if (null !== kk && kk.conn === this.initialInfoConn) {
          const mk = this.initialInfoOffer && this.completedEarlyConn !== kk.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !mk) return void this.session.onResumed();
          (0, TQ.d)(this, KQ)[KQ] = kk.conn, this.session.onResuming()
        }
      }
    }
    class tQ {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = kk, this.now = mk, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var kk;
          const mk = this.now(),
            Gk = mk - this.lastCheckAt <= 2e3;
          this.lastCheckAt = mk;
          const Qk = "visible" === document.visibilityState;
          !Qk || Gk && this.wasVisible || (this.resumedAt = mk), this.wasVisible = Qk, Qk && null !== (kk = zG.serverSilenceExcused) && void 0 !== kk && kk.call(zG) ? this.lastHeardAt = mk : Qk && mk - this.lastHeardAt > 12e3 && mk - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = mk(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var BQ = Gk(44178);
    var NQ = Gk(41686),
      WQ = Gk(41680),
      VQ = Gk(3021),
      zQ = Gk(2542),
      AQ = Gk(6660),
      yQ = Gk(41708),
      FQ = Gk(8072);

    function fQ(kk) {
      let {
        pack: mk,
        gameSource: Gk
      } = kk;
      if (null !== Gk && "" !== Gk) return `game:${Gk}`;
      if (null === mk) return "default";
      const {
        id: Qk,
        version: hk
      } = mk.metaData;
      if (Qk !== VQ.o.CUSTOM) return `${Qk}@${hk}`;
      const ck = [];
      for (const xk of [mk.textureOverrides, mk.modelOverrides, mk.animations])
        for (const [kk, mk] of Object.entries(null !== xk && void 0 !== xk ? xk : {})) ck.push(`${kk}:${mk.length}`);
      return `${Qk}:${(0,zQ.o)(ck.join())}`
    }
    var rQ = Gk(6887),
      sQ = Gk(6264),
      kh = Gk(44183),
      mh = Gk(1155),
      Gh = Gk(6267),
      Qh = Gk(110),
      hh = Gk(6016),
      ch = Gk(5954),
      xh = Gk(6003),
      Hh = Gk(5975),
      Jh = Gk(42072),
      dh = Gk(6928),
      Zh = Gk(44186);
    const jh = Object.values(xQ.t).reduce(((kk, mk) => kk | mk), 0);

    function Mh(kk) {
      let {
        flagOn: mk,
        forced: Gk,
        gpuOff: Qk,
        mobile: hk,
        preset: ck,
        debug: xk = !1,
        tier: Hk = null,
        armB: Jk = !1
      } = kk;
      if (!(null !== Gk && void 0 !== Gk ? Gk : mk && !Qk)) return 0;
      let dk;
      if (null === Hk) {
        if (dk = function(kk, mk) {
            return kk || "low" === mk ? xQ.w.Low : "high" === mk || "ultra" === mk ? xQ.w.High : xQ.w.Default
          }(hk, ck), dk === xQ.w.Low && !xk) return 0
      } else dk = nh[Hk];
      const Zk = (xk ? xQ.h : 0) | (Jk ? xQ.d : 0);
      return (jh | dk << xQ.k | Zk) >>> 0
    }
    const nh = {
      low: xQ.w.Low,
      default: xQ.w.Default,
      high: xQ.w.High
    };
    var eh = Gk(39048),
      Xh = Gk(6674),
      Uh = Gk(41775),
      gh = Gk(41773),
      lh = Gk(41778);
    const ph = HQ.cb.ChunkRequested | HQ.cb.ChunkStored | HQ.cb.MeshLanded | HQ.cb.PlayerChunk | HQ.cb.WorldgenQueued | HQ.cb.WorldgenGenerated;
    var qh = Gk(6425),
      Ch = Gk(42713),
      oh = Gk(4216),
      Rh = Gk(2113),
      Ph = Gk(2202),
      Lh = Gk(1858),
      ih = Gk(5436),
      Ih = Gk(780),
      Th = Gk(862);
    const vh = 5,
      Sh = 1e4,
      uh = 150,
      Dh = uh + 10;
    let ah, wh = [],
      Eh = 0,
      Yh = !1;

    function Oh(kk, mk) {
      Yh || (Yh = !0, document.addEventListener("pointerlockchange", (() => {
        Eh++
      })));
      const Gk = Eh,
        Qk = performance.now();
      clearTimeout(ah), ah = setTimeout((() => {
        const hk = performance.now();
        hk - Qk > 2 * uh || !kk() || ! function(kk) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Eh === kk && !(0, Mk.i)()
        }(Gk) || (wh = wh.filter((kk => hk - kk < Sh)), wh.length >= vh || (wh.push(hk), window.focus(), mk()))
      }), uh)
    }
    var Kh = Gk(2308);

    function bh(kk) {
      const mk = kk instanceof Element && kk !== document.body && kk !== document.documentElement && !(0, Ph.k)(kk) && !kk.closest("#root");
      return {
        editable: (0, Kh.f)(kk),
        outsideView: mk
      }
    }
    var th = Gk(1181),
      Bh = Gk(4225),
      Nh = Gk(7801),
      Wh = Gk(6431);
    const Vh = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((kk => `[role='${kk}']:not([aria-disabled='true'])`))].join(", ");
    class zh {
      constructor(kk) {
        this.ask = kk, this.askTimer = void 0, this.askFrame = 0, this.onPointer = kk => {
          (0, oG.p)() && "mouse" === kk.pointerType && ("pointercancel" === kk.type ? this.end(!1) : "pointerup" !== kk.type && 0 !== kk.buttons || this.end(!0))
        }
      }
      press(kk) {
        this.end(!1);
        const mk = function(kk) {
          return kk instanceof Element && (null !== kk.closest(Vh) || "pointer" === getComputedStyle(kk).cursor)
        }(kk);
        return mk && (0, oG.O)(!0), mk
      }
      end(kk) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, oG.p)() && ((0, oG.O)(!1), kk && ((0, Wh.f)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var Ah = Gk(1612),
      yh = Gk(44192),
      Fh = Gk(7166);
    const fh = 1e3 / 72;
    class rh {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(kk, mk, Gk) {
        if (null !== this.fell) return null;
        if (!Gk) return this.leftPlay(), null;
        const Qk = this.lastMs;
        if (this.lastMs = kk, null === Qk) return null;
        const hk = kk - Qk;
        if (!(hk > 0) || hk > 5e3) return this.leftPlay(), this.lastMs = kk, null;
        this.started = !0, this.playMs += hk, this.sinceEnteredMs += hk, this.windowMs += hk, this.intervals.push(hk);
        const ck = hk > Fh.b,
          xk = "drawn" !== mk;
        return this.late += ck ? 1 : 0, this.undrawn += xk ? 1 : 0, this.hitches += ck || xk ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const kk = this.intervals.length,
          mk = sh(this.intervals),
          Gk = this.late / kk,
          Qk = this.undrawn / kk,
          hk = mk <= 20 && this.hitches / kk >= .2,
          ck = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), ck ? (this.badInRow = hk ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: mk,
          lateShare: Gk,
          undrawnShare: Qk
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function sh(kk) {
      var mk;
      const Gk = [...kk].sort(((kk, mk) => kk - mk));
      return null !== (mk = Gk[Gk.length >> 1]) && void 0 !== mk ? mk : Number.NaN
    }
    const kc = 1e3,
      mc = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Gc = null,
      Qc = !1;

    function hc(kk, mk) {
      if (!Qc) return;
      null !== Gc && Gc[mk ? "lookStamps" : "pressStamps"]++;
      const Gk = mk ? "look" : "press";
      kk < mc[Gk] && (mc[Gk] = kk)
    }

    function cc(kk, mk, Gk, Qk) {
      if ("mid_frames" !== mk) return kk;
      const {
        parts: hk,
        overridden: ck
      } = (0, Hh.n)();
      if (!hk.has("transfer")) return console.info(`[mid frames] parts ${[...hk].join(",")||"none"}: no transfer`), kk;
      ck && console.info(`[mid frames] parts ${[...hk].join(",")}`);
      const xk = Gk ? Qk ? function() {
        var kk;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const mk = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === mk || void 0 === mk || null === (kk = mk.getExtension("WEBGL_lose_context")) || void 0 === kk || kk.loseContext(), null !== mk
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== xk ? (console.info(`[mid frames] none this session: ${xk}`), kk) : kk.transferControlToOffscreen()
    }
    class xc {
      constructor() {
        this.element = null
      }
      set(kk) {
        if (kk === (null !== this.element)) return;
        var mk;
        if (!kk) return null === (mk = this.element) || void 0 === mk || mk.remove(), void(this.element = null);
        const Gk = document.createElement("div");
        Gk.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Gk), Gk.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Gk
      }
    }
    class Hc {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = kk, this.sumMs = 0, this.count = 0
      }
      add(kk) {
        this.sumMs += kk, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * kk) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class Jc {
      constructor(kk, mk, Gk) {
        var Qk, hk;
        this.arm = kk, this.offscreen = mk, this.host = Gk, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new xc, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Ah.u)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Hc(null === (Qk = this.lagSamples) || void 0 === Qk ? void 0 : Qk.raf), this.lagMid = new Hc(null === (hk = this.lagSamples) || void 0 === hk ? void 0 : hk.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new rh, this.drewMid = !1;
        const {
          parts: ck,
          overridden: xk
        } = (0, Hh.n)();
        this.parts = ck, this.partsOverridden = xk, this.since = performance.now(), Qc = !0, mc.look = 1 / 0, mc.press = 1 / 0, null !== this.lagSamples && (Gc = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(kk, mk, Gk, Qk) {
          window.__bloxdMidFrameLag = () => ({
            arm: kk,
            offscreen: mk,
            raf: dc(Gk.raf),
            mid: dc(Gk.mid),
            counts: {
              ...Qk
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Gc))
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
      holds(kk, mk) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && kk && !(0, yh.d)(kc, mk)
      }
      animationFrame(kk) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(kk - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = kk
      }
      afterAnimationFrame(kk, mk, Gk) {
        const Qk = performance.now();
        "drawn" === mk && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Qk, !0));
        const hk = this.host.inGame(),
          ck = this.fallBackWatch.frame(kk, mk, hk && !document.hidden);
        if (null !== ck && this.fallBack(ck), this.hold.set(this.holds(hk, Qk)), Qk - this.since >= 6e4 && this.Ej(Qk), !this.drawsMids) return;
        const xk = this.intervalMs(),
          Hk = this.skipWhy(hk, xk, mk, Qk - Gk, Qk);
        null === Hk ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, kk + xk / 2 - Qk))) : this.skip(Hk)
      }
      fallBack(kk) {
        this.clearTimer(),
          function(kk, mk, Gk) {
            (0, lk.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(kk.playMs / 1e3),
              median_ms: Math.round(10 * kk.medianMs) / 10,
              late_pct: Math.round(100 * kk.lateShare),
              undrawn_pct: Math.round(100 * kk.undrawnShare)
            }, {
              ...Gk,
              drew: mk ? "yes" : "no"
            }), (0, Xk.z)({
              value: mk ? "midfb_drew" : "midfb_shadow",
              playMs: kk.playMs
            })
          }(kk, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), Qc = !1, this.Ej(performance.now())
      }
      skipWhy(kk, mk, Gk, Qk, hk) {
        return kk ? document.hidden ? "hidden" : (0, yh.d)(kc, hk) ? "projected" : mk >= fh && mk <= 20 ? "paced" === Gk ? "gpu_paced" : Math.max(Qk, this.midCostMs) > mk / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, yh.d)(kc, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const kk = performance.now(),
          mk = this.host.runMid(kk);
        switch (this.midCostMs = performance.now() - kk, mk) {
          case xQ.bc.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case xQ.bc.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case xQ.bc.NotDrawn:
            this.skip("not_drawn");
            break;
          case xQ.bc.Refused:
            this.skip("refused"), this.countRefusal(kk)
        }
      }
      intervalMs() {
        return sh(this.intervals)
      }
      skip(kk) {
        var mk;
        this.skips.set(kk, (null !== (mk = this.skips.get(kk)) && void 0 !== mk ? mk : 0) + 1), null !== this.lagSamples && this.count(`skip_${kk}`)
      }
      countRefusal(kk) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const mk = this.host.midRefusal(kk);
        0 === mk && this.count("refused_unexplained");
        for (let Gk = 0; Gk < 32; Gk++) mk & 1 << Gk && this.count(`refused_bit_${Gk}`)
      }
      count(kk) {
        var mk;
        null !== this.lagSamples && null !== Gc && (Gc[kk] = (null !== (mk = Gc[kk]) && void 0 !== mk ? mk : 0) + 1)
      }
      drew(kk, mk, Gk) {
        const Qk = Gk ? Math.min(mc.look, mc.press) : mc.look;
        Qk !== 1 / 0 && kk.add(mk - Qk), mc.look = 1 / 0, Gk && (mc.press = 1 / 0)
      }
      Ej(kk) {
        var mk, Gk;
        const Qk = (kk - this.since) / 1e3;
        if (0 === this.rafDrawn || Qk <= 0) return void(this.since = kk);
        const hk = this.intervalMs(),
          ck = {
            seconds: Math.round(Qk),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Qk * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(hk) ? Math.round(10 * hk) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [xk, Hk] of this.skips) ck[`skip_${xk}`] = Hk;
        (0, lk.logClientMeasurement)("mid_frames", ck, this.tags), this.since = kk, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Hc(null === (mk = this.lagSamples) || void 0 === mk ? void 0 : mk.raf), this.lagMid = new Hc(null === (Gk = this.lagSamples) || void 0 === Gk ? void 0 : Gk.mid)
      }
    }

    function dc(kk) {
      const mk = [...kk].sort(((kk, mk) => kk - mk)),
        Gk = kk => {
          var Gk;
          return 0 === mk.length ? null : null !== (Gk = mk[Math.min(mk.length - 1, Math.ceil(kk * mk.length) - 1)]) && void 0 !== Gk ? Gk : null
        };
      return {
        n: mk.length,
        p50: Gk(.5),
        p90: Gk(.9),
        p99: Gk(.99)
      }
    }
    const Zc = new Set([xQ.Mb.KeyDown, xQ.Mb.MouseMove, xQ.Mb.MouseDown, xQ.Mb.Wheel, xQ.Mb.TouchStart, xQ.Mb.TouchMove]);

    function jc(kk) {
      return (kk.shiftKey ? xQ.cc.Shift : 0) | (kk.ctrlKey ? xQ.cc.Ctrl : 0) | (kk.altKey ? xQ.cc.Alt : 0) | (kk.metaKey ? xQ.cc.Meta : 0) | ("repeat" in kk && kk.repeat ? xQ.cc.Repeat : 0) | (kk.isTrusted ? 0 : xQ.cc.Untrusted | function(kk) {
        try {
          const {
            editable: mk,
            outsideView: Gk
          } = bh(kk.target);
          return (mk ? xQ.cc.UntrustedEditable : 0) | (Gk ? xQ.cc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(kk))
    }

    function Mc(kk) {
      return "touchOnly" !== (0, Ih.b)() && "function" === typeof kk.requestPointerLock && !(0, Lh.f)(navigator.userAgent)
    }

    function nc(kk) {
      return 0 === kk.button ? kk.altKey ? Nh.i["Alt+Left Click"] : Nh.i.Mouse1 : 1 === kk.button ? Nh.i.Mouse2 : Nh.i.Mouse3
    }

    function ec(kk) {
      return 1 === kk ? 4 : 2 === kk ? 2 : 1 << kk
    }
    const Xc = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Uc = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      gc = 32768,
      lc = 1,
      pc = 10;

    function qc(kk) {
      return Math.min(Math.max(Math.round(kk), 0), 65535)
    }

    function Cc(kk, mk, Gk) {
      const Qk = [],
        hk = (kk, mk, Gk, hk) => {
          const ck = kk => {
            (0, Ph.m)(kk) || Gk(kk)
          };
          kk.addEventListener(mk, ck, hk), Qk.push((() => {
            kk.removeEventListener(mk, ck, hk)
          }))
        },
        ck = (kk, mk) => {
          Qk.push((0, th.d)(kk, (kk => {
            (0, Ph.m)(kk) || mk(kk)
          })))
        },
        xk = {
          capture: !0,
          passive: !0
        },
        Hk = (kk, Gk, Qk, hk, ck) => (!(0, Bh.d)() || !Zc.has(kk)) && (mk(kk, Gk, Qk, hk, ck), !0),
        Jk = () => document.pointerLockElement === kk,
        dk = (0, Th.f)(),
        Zk = kk => {
          kk.ctrlKey && Gk.ctrlCombosAreGames() && !(0, wQ.f)(kk.target) && !(0, ih.f)(kk) && kk.preventDefault()
        },
        jk = (kk, Qk, hk) => {
          Gk.inspect(kk, Qk, !1), mk(xQ.Mb.KeyUp, Qk, 0, 0, (0, oh.g)(hk, kk.timeStamp)), Gk.keyReleased(Qk)
        },
        Mk = new Map,
        nk = (kk, mk, Gk) => kk[Gk] || ("AltRight" === mk || "ControlLeft" === mk) && kk.getModifierState("AltGraph"),
        ek = new Map,
        Xk = () => {
          Mk.clear(), ek.clear()
        },
        Uk = kk => {
          if (kk.isTrusted && document.hasFocus())
            for (const [mk, Gk] of ek) ek.delete(mk), nk(kk, mk, Gk) || (Mk.delete(mk), jk(kk, Nh.i[mk], jc(kk)))
        };
      kk.tabIndex = -1;
      let gk = 0,
        lk = 0;
      const pk = () => {
          const mk = kk.getBoundingClientRect();
          gk = mk.left, lk = mk.top
        },
        qk = !Gk.canLock(),
        Ck = qk && (0, Lh.f)(navigator.userAgent);
      let Rk = "mouse";
      const Pk = () => !Jk() && ("mouse" === Rk || !Gk.touchUiShown()),
        Lk = (kk, mk, Gk) => {
          const Qk = (qc(kk.clientX - gk) | qc(kk.clientY - lk) << 16) >>> 0;
          Hk(xQ.Mb.MouseMove, xQ.ec.Point, mk, Gk, Qk)
        },
        ik = () => {
          Gk.viewShown() && (0, oG.W)()
        };
      let Ik = !1,
        Tk = 0;
      const vk = () => {
        Ik && (Ik = !1, Gk.viewShown() && (0, oG.V)())
      };
      Qk.push((() => {
        clearTimeout(Tk)
      })), hk(window, "keydown", (kk => {
        "Escape" === kk.key ? (0, oG.G)(!0) : kk.repeat || (0, wQ.f)(kk.target) || (Ik = !0, clearTimeout(Tk), Tk = window.setTimeout(vk, 0))
      }), xk), hk(window, "keydown", (kk => {
        vk(), Zk(kk), Uk(kk);
        const mk = Nh.i[kk.code];
        if ("number" !== typeof mk || !Gk.viewShown()) return;
        const Qk = (0, wQ.f)(kk.target);
        Qk || !Gk.prevents(mk) && !Xc.has(kk.code) || kk.preventDefault(), kk.repeat || Gk.inspect(kk, mk, !0), Hk(xQ.Mb.KeyDown, mk, 0, 0, (0, oh.g)(jc(kk), kk.timeStamp)) && Mk.set(kk.code, mk), Qk || Gk.keyPressed(mk)
      }), {
        capture: !1,
        passive: !1
      }), hk(window, "keyup", (kk => {
        "Escape" === kk.key && (0, oG.G)(!1), Zk(kk), Mk.delete(kk.code), ek.delete(kk.code), Uk(kk);
        const mk = Nh.i[kk.code];
        "number" === typeof mk && jk(kk, mk, jc(kk))
      }), {
        capture: !0,
        passive: !1
      }), hk(document, "fullscreenchange", (() => {
        document.fullscreenElement || (0, oG.m)()
      }), {
        passive: !0
      });
      const Sk = kk => {
        "mouse" === Rk && Pk() ? Lk(kk, kk.movementX, kk.movementY) : Jk() ? (hc(kk.timeStamp, !0), Hk(xQ.Mb.MouseMove, xQ.ec.Stamped, kk.movementX, kk.movementY, (0, oh.g)(0, kk.timeStamp))) : Hk(xQ.Mb.MouseMove, 0, kk.movementX, kk.movementY, 0)
      };
      let uk, Dk = !1,
        ak = null,
        wk = 0,
        Ek = null;
      const Yk = kk => {
          const mk = Ek;
          return !Dk || !kk.isTrusted || (null === mk || void 0 === mk ? void 0 : mk.type) !== kk.type || ("mousemove" !== kk.type && mk.button !== kk.button || (Ek = null, !1))
        },
        Ok = kk => {
          const mk = uk;
          return uk = kk.buttons, mk
        },
        Kk = (kk, mk) => {
          Ek = {
            type: kk,
            button: mk.button
          }
        },
        bk = kk => Dk && kk.isTrusted && "mouse" === kk.pointerType;
      ck("mousemove", (kk => {
        if (!Yk(kk)) return;
        Sk(kk);
        const mk = ak;
        ak = null, null !== mk && kk.isTrusted && (mk.plain && mk.x === kk.movementX && mk.y === kk.movementY ? mk.locked && Jk() && (0 !== kk.movementX || 0 !== kk.movementY) && ++wk >= pc && (Dk = !0) : wk = 0)
      }));
      let tk = 0,
        Bk = 0;
      const Nk = [];
      let Wk = 0,
        Vk = !1;
      const zk = (kk, Qk) => {
          var hk;
          const ck = Qk <= 2 ? null !== (hk = Nk[Qk]) && void 0 !== hk ? hk : nc(kk) : void 0;
          void 0 !== ck && Gk.inspect(kk, ck, !1), mk(xQ.Mb.MouseUp, Qk, kk.clientX, kk.clientY, (0, oh.g)(jc(kk), kk.timeStamp)), void 0 !== ck && Gk.keyReleased(ck)
        },
        Ak = (kk, mk, Gk) => {
          const Qk = kk.isTrusted && "number" === typeof kk.buttons;
          if (Gk && (Wk = Qk && 0 !== (kk.buttons & ec(mk)) ? Wk | 1 << mk : Wk & ~(1 << mk)), !Qk) return; - 1 === mk && 0 !== kk.buttons && (Vk = !0);
          const hk = (Bk | tk) & Wk;
          if (0 !== hk && (-1 !== mk || Vk))
            for (let ck = 0; hk >> ck !== 0; ck++) {
              const Gk = 1 << ck;
              ck !== mk && 0 !== (hk & Gk) && 0 === (kk.buttons & ec(ck)) && (Wk &= ~Gk, tk &= ~Gk, 0 !== (Bk & Gk) && (Bk &= ~Gk, zk(kk, ck)))
            }
        };
      let yk = !1,
        Fk = !1;
      const fk = kk => {
          if ((0, Bh.d)()) return;
          Uk(kk), Ak(kk, kk.button, !0);
          const Qk = 1 << kk.button;
          if (!Jk() && (0, oG.T)() && (0, oG.g)() && (Fk = !0, !yk)) return void(tk |= Qk);
          tk &= ~Qk;
          const hk = kk.button <= 2 ? nc(kk) : void 0;
          void 0 !== hk && (Nk[kk.button] = hk, Gk.inspect(kk, hk, !0)), Pk() && Lk(kk, 0, 0), mk(xQ.Mb.MouseDown, kk.button, kk.clientX, kk.clientY, (0, oh.g)(jc(kk), kk.timeStamp)), Bk |= Qk, void 0 !== hk && Gk.keyPressed(hk)
        },
        rk = kk => {
          Uk(kk), Ak(kk, kk.button, !1);
          const mk = 1 << kk.button,
            Gk = 0 !== (tk & ~Bk & mk);
          tk &= ~mk, Bk &= ~mk, Gk || zk(kk, kk.button)
        };
      hk(kk, "mousedown", (kk => {
        Yk(kk) && fk(kk)
      }), xk), hk(window, "mouseup", (kk => {
        Yk(kk) && rk(kk)
      }), xk), hk(kk, "contextmenu", (kk => {
        kk.preventDefault()
      }), {
        passive: !1
      });
      const sk = kk => {
        (Jk() || (0, oG.o)() && (0, uQ.F)()) && (kk.ctrlKey || dk && !document.fullscreenElement) && kk.preventDefault()
      };
      hk(kk, "wheel", (kk => {
        sk(kk), Uk(kk), Ak(kk, -1, !1), Hk(xQ.Mb.Wheel, kk.deltaMode, kk.deltaX, kk.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const km = {
          capture: !0,
          passive: !1
        },
        mm = kk => {
          kk ? window.addEventListener("wheel", sk, km) : window.removeEventListener("wheel", sk, km)
        };
      mm((0, oG.o)()), Qk.push((0, oG.u)(mm)), Qk.push((() => {
        mm(!1)
      }));
      const Gm = new Map,
        Qm = new Set,
        hm = kk => {
          const mk = "stylus" === kk.touchType;
          for (const Gk of Gm.values())
            if (!Gk.touched && (mk || Math.abs(kk.clientX - Gk.x) <= lc && Math.abs(kk.clientY - Gk.y) <= lc)) return Gk.touched = !0, !0;
          return !1
        },
        cm = kk => 32767 & kk,
        xm = new Set,
        Hm = kk => Gk => {
          hc(Gk.timeStamp, kk === xQ.Mb.TouchMove);
          const Qk = (0, oh.g)(jc(Gk), Gk.timeStamp);
          kk !== xQ.Mb.TouchStart && kk !== xQ.Mb.TouchMove || ((kk, Gk) => {
            const Qk = kk.touches;
            if (Qk)
              for (const hk of xm) {
                let kk = !1;
                for (let mk = 0; mk < Qk.length && !kk; mk++) kk = cm(Qk[mk].identifier) === hk;
                kk || (xm.delete(hk), mk(xQ.Mb.TouchCancel, hk, 0, 0, Gk))
              }
          })(Gk, Qk);
          const hk = Gk.changedTouches;
          for (let mk = 0; mk < hk.length; mk++) {
            const Gk = hk[mk];
            if (kk === xQ.Mb.TouchStart && hm(Gk) && Qm.add(Gk.identifier), Qm.has(Gk.identifier)) {
              kk !== xQ.Mb.TouchEnd && kk !== xQ.Mb.TouchCancel || Qm.delete(Gk.identifier);
              continue
            }
            const ck = cm(Gk.identifier),
              xk = Hk(kk, ck, Gk.clientX - gk, Gk.clientY - lk, Qk);
            kk === xQ.Mb.TouchStart ? xk && xm.add(ck) : kk !== xQ.Mb.TouchMove && xm.delete(ck)
          }
        },
        Jm = Hm(xQ.Mb.TouchStart);
      hk(kk, "touchstart", (kk => {
        kk.preventDefault(), (0, Bh.d)() || (Gk.touchStarting(), Jm(kk))
      }), {
        passive: !1
      }), hk(kk, "touchmove", Hm(xQ.Mb.TouchMove), xk), hk(kk, "touchend", Hm(xQ.Mb.TouchEnd), xk), hk(kk, "touchcancel", Hm(xQ.Mb.TouchCancel), xk);
      const dm = kk => gc | 32767 & kk,
        Zm = (kk, mk) => {
          Hk(kk, dm(mk.pointerId), mk.clientX - gk, mk.clientY - lk, (0, oh.g)(jc(mk), mk.timeStamp))
        },
        jm = new zh(ik);
      hk(window, "pointerdown", (mk => {
        mk.isTrusted && (Ek = null), Rk = mk.pointerType, "mouse" === mk.pointerType && (Ok(mk), mk.target === kk ? jm.end(!1) : jm.press(mk.target) || ik())
      }), xk), Qk.push((() => {
        jm.end(!1)
      })), hk(kk, "pointerdown", (kk => {
        "pen" === kk.pointerType && 0 === kk.button && (0, oG.o)() && (0, uQ.F)() ? (kk.preventDefault(), (0, Bh.d)() || (Gm.set(kk.pointerId, {
          x: kk.clientX,
          y: kk.clientY,
          touched: !1
        }), Gk.touchStarting(), Zm(xQ.Mb.TouchStart, kk))) : bk(kk) && (Kk("mousedown", kk), fk(kk))
      }), {
        passive: !1
      }), ck("pointermove", (mk => {
        if (mk.isTrusted && (Ek = null), jm.onPointer(mk), Rk = (kk => Ck && "touch" === kk.pointerType && 0 === kk.buttons)(mk) ? "mouse" : mk.pointerType, Gm.has(mk.pointerId) && Zm(xQ.Mb.TouchMove, mk), "mouse" !== Rk && Pk() && Lk(mk, 0, 0), "mouse" !== mk.pointerType) return;
        const Gk = Ok(mk);
        if (mk.button >= 0 && void 0 !== Gk && Gk !== mk.buttons) {
          if (!bk(mk)) return;
          0 === (mk.buttons & ec(mk.button)) ? (Kk("mouseup", mk), rk(mk)) : mk.target === kk && (Kk("mousedown", mk), fk(mk))
        } else(kk => {
          kk.isTrusted && (Dk ? (Kk("mousemove", kk), Sk(kk)) : qk || (ak = {
            x: kk.movementX,
            y: kk.movementY,
            locked: Jk(),
            plain: -1 === kk.button
          }))
        })(mk)
      })), hk(window, "pointerup", (kk => {
        kk.isTrusted && (Ek = null), jm.onPointer(kk), "mouse" === kk.pointerType && Ok(kk), Gm.delete(kk.pointerId) ? Zm(xQ.Mb.TouchEnd, kk) : bk(kk) && (Kk("mouseup", kk), rk(kk))
      }), xk), hk(window, "pointercancel", (kk => {
        jm.onPointer(kk), Gm.delete(kk.pointerId) && Zm(xQ.Mb.TouchCancel, kk)
      }), xk);
      let Mm = 0,
        nm = !1;
      const em = () => {
          Mm = 0, nm && Gk.coverHeld() || (pk(), Gk.resized())
        },
        Xm = () => {
          if (nm && Gk.coverHeld()) return;
          const kk = Gk.sizeCanvas();
          null !== kk && (nm = !0, mk(xQ.Mb.Resize, 0, kk.cssWidth, kk.cssHeight, (0, oh.d)(kk.renderScale))), pk(), Gk.resized(), 0 === Mm && (Mm = requestAnimationFrame(em))
        };
      hk(window, "resize", Xm, xk), Qk.push(Gk.watchRenderScale(Xm)), Qk.push((() => {
        cancelAnimationFrame(Mm)
      })), hk(window, "focus", (kk => {
        kk.isTrusted && (mk(xQ.Mb.Focus, 0, 0, 0, 0), Gk.viewShown() && (0, oG.W)())
      }), {
        passive: !0
      });
      const Um = () => {
          (0, oG.G)(!1), jm.end(!1), tk = 0
        },
        gm = () => {
          xm.clear(), Gm.clear(), Qm.clear()
        };
      let lm = 0,
        pm = 0;
      hk(window, "blur", (Qk => {
        Um(), (0, oG.j)();
        for (const kk of Mk.keys()) {
          const mk = Uc.get(kk);
          void 0 !== mk && ek.set(kk, mk)
        }
        Qk.isTrusted && ((kk => {
          for (const [Gk, Qk] of Gm) mk(xQ.Mb.TouchCancel, dm(Gk), Qk.x, Qk.y, (0, oh.g)(0, kk));
          Gm.clear()
        })(Qk.timeStamp), mk(xQ.Mb.Blur, xQ.G.KeepTouches, 0, 0, 0)), dk && Qk.isTrusted && (Oh((() => (0, uQ.F)() && Gk.viewShown()), (() => {
          kk.focus({
            preventScroll: !0
          })
        })), clearTimeout(pm), pm = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const kk of Mk.values()) jk(Qk, kk, 0);
            Xk()
          }
        }), Dh)), clearTimeout(lm), lm = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, uQ.F)() && Gk.viewShown() && kk.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Qk.push((() => {
        clearTimeout(lm), clearTimeout(pm), clearTimeout(ah)
      })), dk && hk(window, "mousedown", (mk => {
        mk.isTrusted && !document.hasFocus() && (0, uQ.F)() && Gk.viewShown() && (window.focus(), kk.focus({
          preventScroll: !0
        }))
      }), xk), hk(document, "visibilitychange", (() => {
        document.hidden ? (mk(xQ.Mb.Blur, 0, 0, 0, 0), gm()) : document.hasFocus() && mk(xQ.Mb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Qk.push((0, Bh.k)((() => {
        Um(), mk(xQ.Mb.Blur, xQ.G.Release, 0, 0, 0), Gk.keysReleased(), Xk(), Bk = 0, gm(), mk(xQ.Mb.Joystick, 0, 0, 0, 0), document.hasFocus() && mk(xQ.Mb.Focus, 0, 0, 0, 0)
      })));
      const qm = () => qk && !(0, oG.o)() ? xQ.Ec.Lockless : xQ.Ec.Released,
        Cm = kk => {
          Jk() && (yk = !1, Fk = !1), mk(xQ.Mb.PointerLock, Jk() ? xQ.Ec.Locked : qm(), 0, 0, 0), (0, oG.S)(Jk(), null === kk || void 0 === kk ? void 0 : kk.timeStamp)
        };
      return hk(document, "pointerlockchange", Cm, {
        passive: !0
      }), hk(document, "pointerlockerror", (() => {
        yk ||= Fk, Fk = !1, (0, oG.s)()
      }), {
        passive: !0
      }), qk && Qk.push((0, oG.u)((() => {
        mk(xQ.Mb.PointerLock, qm(), 0, 0, 0)
      }))), Xm(), mk(document.hasFocus() ? xQ.Mb.Focus : xQ.Mb.Blur, 0, 0, 0, 0), Cm(), () => {
        for (const kk of Qk.splice(0)) kk()
      }
    }
    var oc = Gk(6094),
      Rc = Gk(6873),
      Pc = Gk(39030),
      Lc = Gk(60);
    const ic = new Map(Nh.d.map(((kk, mk) => [kk, mk]))),
      Ic = ["jump", "primary-fire", "alt-fire"],
      Tc = ["primary-fire", "alt-fire"];

    function vc(kk) {
      return `${Lc.d}${kk}`
    }
    const Sc = ["forward", "backward", "left", "right", "sprint", "jump"];

    function uc(kk) {
      const mk = [];
      for (const Gk of kk) {
        const kk = "string" === typeof Gk ? Nh.i[Gk] : void 0;
        "number" === typeof kk && mk.push(kk)
      }
      return mk
    }
    class Dc {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [kk, mk] of Object.entries(Nh.f)) this.keys.set(kk, mk);
        this.updateKeySets()
      }
      prevents(kk) {
        return this.preventKeys.has(kk)
      }
      moves(kk) {
        return this.movementKeys.has(kk)
      }
      checks(kk, mk) {
        return (mk ? this.checkedDown : this.checkedUp).has(kk)
      }
      sync(kk, mk) {
        for (const [Gk, Qk] of this.keys) {
          const hk = kk(vc(Gk)),
            ck = Array.isArray(hk) ? uc(hk) : Nh.f[Gk];
          (ck.length !== Qk.length || ck.some(((kk, mk) => kk !== Qk[mk]))) && this.bind(Gk, ck, mk)
        }
      }
      bind(kk, mk, Gk) {
        const Qk = ic.get(kk);
        if (void 0 !== Qk) {
          Gk(xQ.Mb.Binding, 0, 0, 0, Qk | xQ.F.Clear << 8);
          for (const ck of [...mk, ...null !== (hk = Nh.h[kk]) && void 0 !== hk ? hk : []]) {
            var hk;
            Gk(xQ.Mb.Binding, ck, 0, 0, Qk | xQ.F.Add << 8)
          }
          this.keys.set(kk, mk), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Qk of Nh.m)
          for (const mk of null !== (kk = this.keys.get(Nh.d[Qk])) && void 0 !== kk ? kk : []) {
            var kk;
            this.preventKeys.add(mk)
          }
        this.movementKeys.clear();
        for (const Qk of Sc)
          for (const kk of null !== (mk = this.keys.get(Qk)) && void 0 !== mk ? mk : []) {
            var mk;
            this.movementKeys.add(kk)
          }
        for (const [Qk, hk] of [
            [this.checkedDown, Ic],
            [this.checkedUp, Tc]
          ]) {
          Qk.clear();
          for (const kk of hk)
            for (const mk of null !== (Gk = this.keys.get(kk)) && void 0 !== Gk ? Gk : []) {
              var Gk;
              Qk.add(mk)
            }
        }
      }
    }
    var ac = Gk(7799),
      wc = Gk(42333);
    const Ec = "[bloxd-wasm-client]";
    let Yc = null;

    function Oc(kk, mk) {
      Yc && mk.writePendingInput() && Yc.push(function(kk, mk) {
        let Gk = "";
        for (const Qk of mk) Gk += Qk.toString(16).padStart(2, "0");
        return Gk ? `${kk} ${Gk}` : String(kk)
      }(kk, mk.rings.input.written()))
    }
    const Kc = [];

    function bc(kk, mk, Gk, Qk) {
      kk === xQ.ob.InputAction && Qk === xQ.Gb && Kc.push(mk.getUint32(Gk, !0))
    }
    var tc = Gk(44199),
      Bc = Gk(41703);
    const Nc = 6e4,
      Wc = 3e5;
    var Vc = Gk(6574);
    var zc = Gk(41820),
      Ac = Gk(44207),
      yc = Gk(8);

    function Fc(kk, mk) {
      const Gk = yc.yb.encode(mk);
      ! function(kk, mk) {
        let Gk = mk >= 0 ? 2 * mk : 2 * -mk - 1;
        for (; Gk >= 128;) kk.push(Gk % 128 | 128), Gk = Math.floor(Gk / 128);
        kk.push(Gk)
      }(kk, Gk.length);
      for (const Qk of Gk) kk.push(Qk)
    }
    let fc, rc, sc;
    (() => {
      const kk = [0, "B", "e", "length", 1, "b", "resolv", "then", "postCo", "okies", void 0, 241, 250, 4, 1023, 2, 32, 65536, 138, 10, 55296, 56320, "a", 6, 12, 63, 128, 147, 21, 99, "d", 192, 127, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 240, "c", 15, 7, 18, !1, 5, 3, 109, null, 13, 157, 162, 154, 187, 60, "=", !0, "Block ", "image "];

      function mk() {}
      const Qk = (kk[0], yc[kk[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + kk[54]),
        hk = (kk[0], yc[kk[1]])("QkFCWUxPTg=="),
        ck = (kk[0], yc[kk[1]])("QW5kZXNpdGU="),
        xk = (kk[0], yc[kk[1]])("U21vb3RoIEdyYW5pdGU="),
        Hk = (kk[0], yc[kk[1]])("RGlvcml0ZQ=="),
        Jk = async (Qk, hk, ck, xk) => {
          const [{
            clientSideServerUrls: Hk
          }, {
            HttpPayloadType: Jk,
            ["postJsonWithMetricsCookiesAndCustomRespons" + kk[2]]: dk
          }] = await Promise.all([Promise[kk[6] + kk[2]]()[kk[7]](((...Qk) => (Qk[kk[3]] = kk[0], "xDYoYD" in mk && function(...mk) {
            Zk(mk[kk[3]] = kk[0], mk[kk[5]] = function(mk) {
              var Gk, Qk, hk, ck, xk, Hk, Jk = kk[0];
              for (Zk(Gk = {}, Qk = kk[0], hk = kk[0], ck = kk[0], xk = mk.length), Hk = kk[0]; Hk < xk; Hk++) {
                var dk;
                for (Zk(Gk = {}, Qk = kk[0], hk = kk[4]), dk = Hk + kk[4]; dk < xk; dk++) mk[Hk].x !== mk[dk].x || mk[Hk].y !== mk[dk].y ? (Gk[ck = mk[Hk].y === mk[dk].y ? Number.MAX_SAFE_INTEGER : (mk[Hk].x - mk[dk].x) / (mk[Hk].y - mk[dk].y)] || (Gk[ck] = kk[0]), Zk(Gk[ck]++, Qk = Math.max(Qk, Gk[ck]))) : hk++;
                Zk(Qk += hk, Jk = Math.max(Jk, Qk))
              }
              return Jk
            }, console.log(mk[kk[5]]))
          }(), Gk(1439)))), Promise[kk[6] + kk[2]]()[kk[7]]((() => Gk(1362)))]), jk = Hk.getHttpUrlFromWebSocketUrl(Qk.endpoint), Mk = Qk[kk[8] + kk[9]] === kk[47] ? kk[10] : await Qk[kk[8] + kk[9]]();
          await dk("" + jk + hk, ck, {
            retries: xk
          }, Jk.blob, Mk)
        };
      fc = async (Gk, Qk) => {
        "QvUHnG" in mk && function() {
          ! function(...mk) {
            function Gk(...mk) {
              for (Zk(mk[kk[3]] = kk[4], mk[kk[4]] = [], mk[-kk[11]] = kk[0], mk[-kk[12]] = mk[kk[0]].length, mk[kk[13]] = kk[10], mk[kk[2]] = kk[10]); mk[-kk[11]] < mk[-kk[12]];) Zk(mk[kk[13]] = mk[kk[0]].charCodeAt(mk[-kk[11]]++), mk[kk[13]] >= kk[20] && mk[kk[13]] <= 56319 && mk[-kk[11]] < mk[-kk[12]] ? (mk[kk[2]] = mk[kk[0]].charCodeAt(mk[-kk[11]]++), (64512 & mk[kk[2]]) == kk[21] ? mk[kk[4]].push(((mk[kk[13]] & kk[14]) << kk[19]) + (mk[kk[2]] & kk[14]) + kk[17]) : (mk[kk[4]].push(mk[kk[13]]), mk[-kk[11]]--)) : mk[kk[4]].push(mk[kk[13]]));
              return mk[kk[4]]
            }

            function Qk(...Gk) {
              for (Zk(Gk[kk[3]] = kk[4], Gk[kk[4]] = Gk[kk[0]].length, Gk[kk[15]] = -kk[4], Gk[-kk[16]] = kk[10], Gk[kk[13]] = ""); ++Gk[kk[15]] < Gk[kk[4]];) Gk[-kk[16]] = Gk[kk[0]][Gk[kk[15]]], Gk[-kk[16]] > 65535 && Zk(Gk[-kk[16]] -= kk[17], Gk[kk[13]] += mk[kk[18]](Gk[-kk[16]] >>> kk[19] & kk[14] | kk[20]), Gk[-kk[16]] = kk[21] | Gk[-kk[16]] & kk[14]), Gk[kk[13]] += mk[kk[18]](Gk[-kk[16]]);
              return Gk[kk[13]]
            }

            function hk(...mk) {
              if (mk[kk[3]] = kk[4], mk[kk[0]] >= kk[20] && mk[kk[0]] <= 57343) throw Error("Lone surrogate U+" + mk[kk[0]].toString(16).toUpperCase() + " is not a scalar value")
            }

            function ck(...Gk) {
              return Gk[kk[3]] = kk[15], mk[kk[18]](Gk[kk[0]] >> Gk[kk[4]] & kk[25] | kk[26])
            }

            function xk(...Gk) {
              return Gk[kk[3]] = kk[4], (4294967168 & Gk[kk[0]]) == kk[0] ? mk[kk[18]](Gk[kk[0]]) : (Gk[kk[22]] = "", (4294965248 & Gk[kk[0]]) == kk[0] ? Gk[kk[22]] = mk[kk[18]](Gk[kk[0]] >> kk[23] & kk[36] | kk[31]) : (4294901760 & Gk[kk[0]]) == kk[0] ? Zk(hk(Gk[kk[0]]), Gk[kk[22]] = mk[kk[18]](Gk[kk[0]] >> kk[24] & kk[40] | kk[35]), Gk[kk[22]] += ck(Gk[kk[0]], kk[23])) : (4292870144 & Gk[kk[0]]) == kk[0] && Zk(Gk[kk[22]] = mk[kk[18]](Gk[kk[0]] >> kk[42] & kk[41] | kk[38]), Gk[kk[22]] += ck(Gk[kk[0]], kk[24]), Gk[kk[22]] += ck(Gk[kk[0]], kk[23])), Gk[kk[22]] += mk[kk[18]](Gk[kk[0]] & kk[25] | kk[26]), Gk[kk[22]])
            }

            function Hk(...mk) {
              for (Zk(mk[kk[3]] = kk[4], mk[kk[27]] = Gk(mk[kk[0]]), mk[kk[29]] = mk[kk[27]].length, mk[kk[28]] = -kk[4], mk[kk[30]] = kk[10], mk[kk[2]] = ""); ++mk[kk[28]] < mk[kk[29]];) Zk(mk[kk[30]] = mk[kk[27]][mk[kk[28]]], mk[kk[2]] += xk(mk[kk[30]]));
              return mk[kk[2]]
            }

            function Jk() {
              var Gk;
              if (mk[kk[15]] >= mk[kk[32]]) throw Error(kk[33]);
              if (Zk(Gk = mk[kk[30]][mk[kk[15]]] & kk[34], mk[kk[15]]++), (Gk & kk[31]) == kk[26]) return Gk & kk[25];
              throw Error(kk[37])
            }

            function dk(...Gk) {
              if (Zk(Gk[kk[3]] = kk[0], Gk[kk[22]] = kk[10], Gk[kk[4]] = kk[10], Gk[kk[39]] = kk[10], Gk[kk[30]] = kk[10], Gk[kk[13]] = kk[10]), mk[kk[15]] > mk[kk[32]]) throw Error(kk[33]);
              if (mk[kk[15]] == mk[kk[32]]) return kk[43];
              if (Zk(Gk[kk[22]] = mk[kk[30]][mk[kk[15]]] & kk[34], mk[kk[15]]++), (Gk[kk[22]] & kk[26]) == kk[0]) return Gk[kk[22]];
              if ((Gk[kk[22]] & kk[35]) == kk[31]) {
                if (Zk(Gk[kk[4]] = Jk(), Gk[kk[13]] = (Gk[kk[22]] & kk[36]) << kk[23] | Gk[kk[4]]), Gk[kk[13]] >= kk[26]) return Gk[kk[13]];
                throw Error(kk[37])
              }
              if ((Gk[kk[22]] & kk[38]) == kk[35]) {
                if (Zk(Gk[kk[4]] = Jk(), Gk[kk[39]] = Jk(), Gk[kk[13]] = (Gk[kk[22]] & kk[40]) << kk[24] | Gk[kk[4]] << kk[23] | Gk[kk[39]]), Gk[kk[13]] >= 2048) return hk(Gk[kk[13]]), Gk[kk[13]];
                throw Error(kk[37])
              }
              if ((248 & Gk[kk[22]]) == kk[38] && (Zk(Gk[kk[4]] = Jk(), Gk[kk[39]] = Jk(), Gk[kk[30]] = Jk(), Gk[kk[13]] = (Gk[kk[22]] & kk[41]) << kk[42] | Gk[kk[4]] << kk[24] | Gk[kk[39]] << kk[23] | Gk[kk[30]]), Gk[kk[13]] >= kk[17] && Gk[kk[13]] <= 1114111)) return Gk[kk[13]];
              throw Error("Invalid UTF-8 detected")
            }

            function jk(...hk) {
              for (Zk(hk[kk[3]] = kk[4], mk[kk[30]] = Gk(hk[kk[0]]), mk[kk[32]] = mk[kk[30]].length, mk[kk[15]] = kk[0], hk[kk[4]] = [], hk[kk[15]] = kk[10]);
                (hk[kk[15]] = dk()) !== kk[43];) hk[kk[4]].push(hk[kk[15]]);
              return Qk(hk[kk[4]])
            }
            Zk(mk[kk[3]] = kk[4], mk[kk[18]] = String.fromCharCode), Zk(mk[kk[30]] = kk[10], mk[kk[32]] = kk[10], mk[kk[15]] = kk[10]), Zk(mk[kk[0]].version = "3.0.0", mk[kk[0]].encode = Hk, mk[kk[0]].decode = jk)
          }("undefined" === typeof exports ? this.utf8 = {} : exports)
        }();
        const hk = function(kk, mk, Gk, Qk) {
          const hk = [];
          Fc(hk, kk), Fc(hk, mk), Fc(hk, Gk);
          for (const ck of Qk) hk.push(ck);
          return hk
        }(Gk.game, Gk.lobby, Gk.sessionId, Qk);
        try {
          function ck(...mk) {
            Zk(mk[kk[3]] = kk[0], mk[kk[5]] = function(...mk) {
              for (Zk(mk[kk[3]] = kk[4], mk[kk[22]] = mk[kk[0]].length, mk[kk[15]] = [], mk[kk[45]] = kk[0]), mk[kk[30]] = kk[0]; mk[kk[30]] < mk[kk[22]]; mk[kk[30]]++) mk[kk[15]].push(mk[kk[30]] !== kk[0] && mk[kk[0]][mk[kk[30]]] > mk[kk[0]][mk[kk[30]] - kk[4]] ? mk[kk[15]][mk[kk[30]] - kk[4]] + kk[4] : kk[4]);
              for (mk[kk[44]] = mk[kk[22]] - kk[4]; mk[kk[44]] >= kk[0]; mk[kk[44]]--) mk[kk[44]] !== mk[kk[22]] - kk[4] && mk[kk[0]][mk[kk[44]]] > mk[kk[0]][mk[kk[44]] + kk[4]] && (mk[kk[15]][mk[kk[44]]] = Math.max(mk[kk[15]][mk[kk[44]]], mk[kk[15]][mk[kk[44]] + kk[4]] + kk[4])), mk[kk[45]] += mk[kk[15]][mk[kk[44]]];
              return mk[kk[45]]
            }, console.log(mk[kk[5]]))
          }
          "k2WYSa" in mk && ck(), await Jk(Gk, "/persisted/keep-alive", {
            type: "Tj",
            data: hk
          }, kk[45])
        } catch (Hk) {
          console.warn(Hk)
        }
      };
      const dk = (...Gk) => (Gk[kk[3]] = kk[15], "wjDaeO" in mk && function(...mk) {
        mk[kk[3]] = kk[0]
      }(), Object.getOwnPropertyDescriptor(Gk[kk[0]], Gk[kk[4]]));

      function Zk() {
        Zk = function() {}
      }
      rc = () => {
        if ((kk[0], yc.R)(), dk(navigator, Qk) !== kk[10]) return ck;
        if (dk(window, hk) === kk[10]) {
          function Gk(...mk) {
            Zk(mk[kk[3]] = kk[0], mk[kk[5]] = function(...Gk) {
              return Zk(Gk[kk[3]] = kk[4], Gk[kk[22]] = []), (Gk[kk[0]] === kk[4] || Gk[kk[0]] >= kk[13]) && mk[kk[4]](Gk[kk[22]], [], Gk[kk[0]], kk[0]), Gk[kk[22]]
            }, mk[kk[4]] = function(...Gk) {
              for (Gk[kk[3]] = kk[13], Gk[kk[48]] = Gk[kk[45]]; Gk[kk[48]] < Gk[kk[15]]; Gk[kk[48]]++) {
                if (Gk[kk[4]].length !== Gk[kk[48]]) return;
                for (Gk[kk[44]] = kk[0]; Gk[kk[44]] < Gk[kk[15]]; Gk[kk[44]]++) mk[kk[50]](Gk[kk[4]], [Gk[kk[48]], Gk[kk[44]]]) && (Zk(Gk[kk[4]].push([Gk[kk[48]], Gk[kk[44]]]), mk[kk[4]](Gk[kk[0]], Gk[kk[4]], Gk[kk[15]], Gk[kk[48]] + kk[4])), Gk[kk[4]].length === Gk[kk[15]] && Gk[kk[0]].push(mk[kk[45]](Gk[kk[4]])), Gk[kk[4]].pop())
              }
            }, mk[kk[45]] = function(...mk) {
              for (Zk(mk[kk[3]] = kk[4], mk[kk[22]] = [], mk[kk[15]] = mk[kk[0]].length), mk[-kk[49]] = kk[0]; mk[-kk[49]] < mk[kk[15]]; mk[-kk[49]]++)
                for (mk[kk[22]][mk[-kk[49]]] = "", mk[kk[13]] = kk[0]; mk[kk[13]] < mk[kk[15]]; mk[kk[13]]++) mk[kk[22]][mk[-kk[49]]] += mk[kk[0]][mk[-kk[49]]][kk[4]] === mk[kk[13]] ? "Q" : ".";
              return mk[kk[22]]
            }, mk[kk[50]] = function(...mk) {
              for (Zk(mk[kk[3]] = kk[15], mk[kk[51]] = mk[kk[0]].length), mk[kk[45]] = kk[0]; mk[kk[45]] < mk[kk[51]]; mk[kk[45]]++) {
                if (mk[kk[0]][mk[kk[45]]][kk[0]] === mk[kk[4]][kk[0]] || mk[kk[0]][mk[kk[45]]][kk[4]] === mk[kk[4]][kk[4]]) return kk[43];
                if (Math.abs((mk[kk[0]][mk[kk[45]]][kk[0]] - mk[kk[4]][kk[0]]) / (mk[kk[0]][mk[kk[45]]][kk[4]] - mk[kk[4]][kk[4]])) === kk[4]) return kk[43]
              }
              return kk[55]
            }, console.log(mk[kk[5]]))
          }
          return "OZmLrP6" in mk && Gk(), xk
        }
        return Hk
      }, sc = async Qk => {
        try {
          function hk(...mk) {
            mk[kk[3]] = kk[0]
          }
          "APC847j" in mk && hk();
          const ck = rc(),
            {
              retryTransientHttpFailures: Hk
            } = await Promise[kk[6] + kk[2]]()[kk[7]]((() => Gk(2345)));
          await Hk(kk[56] + kk[57] + "post", ((...Gk) => (Gk[kk[3]] = kk[0], "XpCulx" in mk && (module.exports = async (mk = () => {
            throw new Error("No redacted path provided")
          }) => {
            const Gk = new Set(process.argv.slice(kk[15]));
            if (!Gk.has("--version")) {
              if (Gk.size !== kk[4]) return kk[43];
              if (!Gk.has("-v")) return kk[43]
            }
            return await (async () => void 0 === await mk() ? " (local)" : "")(), kk[55]
          }), Jk(Qk, "/images/" + ck + ".png", {
            block: ck
          }, kk[0]))), 8e3)
        } catch (xk) {
          function Zk(...mk) {
            function Gk(...mk) {
              if (mk[kk[3]] = kk[4], !mk[kk[0]]) return -kk[4];
              const Qk = Gk(mk[kk[0]].left),
                hk = Gk(mk[kk[0]].right),
                ck = Math.abs(Qk - hk);
              if (Qk === 1 / 0 || hk === 1 / 0 || ck > kk[4]) return 1 / 0;
              return Math.max(Qk, hk) + kk[4]
            }
            mk[kk[3]] = kk[0], window.__GLOBAL__HELPERS__ = {
              buildCharacterMap: function(...mk) {
                mk[kk[3]] = kk[4];
                const Gk = {};
                for (let Qk of mk[kk[0]].replace(/[^w]/g, "").toLowerCase()) Gk[Qk] = Gk[Qk] + kk[4] || kk[4];
                return Gk
              },
              isAnagrams: function(...mk) {
                mk[kk[3]] = kk[15];
                const Gk = buildCharMap(mk[kk[0]]),
                  Qk = buildCharMap(mk[kk[4]]);
                for (let hk in Gk)
                  if (Gk[hk] !== Qk[hk]) return kk[43];
                return Object.keys(Gk).length !== Object.keys(Qk).length ? kk[43] : kk[55]
              },
              isBalanced: function(...mk) {
                return mk[kk[3]] = kk[4], Gk(mk[kk[0]]) !== 1 / 0
              },
              getHeightBalanced: Gk
            }
          }
          "UmVHYvP" in mk && Zk(), console.error(kk[56] + kk[57] + "post failed:", xk)
        }
      }
    })();
    var kx = Gk(44132);
    const mx = 1e3 * kx.e.seatReservationSeconds - 3e3;
    class Gx {
      constructor(kk) {
        var mk, Gk, Qk, hk;
        let ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (mk = ck.wallNow) && void 0 !== mk ? mk : Date.now, this.monoNow = null !== (Gk = ck.monoNow) && void 0 !== Gk ? Gk : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Qk = ck.sleep) && void 0 !== Qk ? Qk : MG.e, this.follow = new jG.e(ck.signal);
        const xk = null !== (hk = ck.fetch) && void 0 !== hk ? hk : fetch;
        this.seat = (0, BQ.j)(kk.endpoint, kk.roomName, kk.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (kk, mk) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), xk(kk, mk)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((kk => {
          this.follow.unfollow(), this.request = "answered", this.answer = kk, this.answeredAt = {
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
      async take(kk) {
        if ("rematched" === this.use) return;
        (0, jG.y)(kk);
        const mk = "pending" !== this.request,
          Gk = () => {
            this.abort((0, jG.i)(kk))
          };
        let Qk;
        null === kk || void 0 === kk || kk.addEventListener("abort", Gk, {
          once: !0
        });
        try {
          Qk = await this.seat
        } catch (hk) {
          if ((0, jG.y)(kk), !mk) throw hk;
          return void(this.use = "lost")
        } finally {
          null === kk || void 0 === kk || kk.removeEventListener("abort", Gk)
        }
        if ((0, jG.y)(kk), !(this.ageMs() > mx)) return this.use = "taken", Qk;
        this.use = "renewed"
      }
      async reserveInstead(kk, mk) {
        try {
          return await kk()
        } catch (Gk) {
          const hk = this.holdLeftMs();
          if (!(Gk instanceof Mm.h) || Gk.code !== Qk.c.duplicateLobbyNameError.code || 0 === hk) throw Gk;
          return await this.sleep(hk + 500, mk), kk()
        }
      }
      release() {
        const {
          request: kk,
          use: mk
        } = this, Gk = this.holdsNoSeat();
        return this.abort(), "taken" === mk || Gk ? null : {
          unused: "unused" === mk ? "abandoned" : mk,
          answered: "answered" === kk,
          pY: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var kk;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const mk = null !== (kk = this.answeredAt) && void 0 !== kk ? kk : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Gk = Math.max(this.wallNow() - mk.wall, this.monoNow() - mk.mono);
        return Math.max(0, 1e3 * kx.e.seatReservationSeconds - Gk)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(kk) {
        (0, jG.n)(this.follow.controller, kk)
      }
    }
    var Qx = Gk(41421),
      hx = Gk(44211);
    const cx = [0, 1e3, 4e3],
      xx = cx.length,
      Hx = new Uint8Array(0);
    class Jx {
      constructor(kk) {
        if (this.options = kk, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === kk.module) return this.stopped = !0, void kk.fail("no wasm module for the meshing workers");
        kk.loadWorkers().then((kk => {
          if (this.stopped) return;
          const {
            count: mk
          } = kk;
          this.workers = kk;
          for (let Gk = 0; Gk < mk; Gk++) this.slots.push({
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
          for (let Gk = 0; Gk < mk; Gk++) this.start(Gk)
        }), (kk => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", kk))
        }))
      }
      take(kk, mk, Gk) {
        const Qk = this.slots[mk];
        if (kk === xQ.le.Retire) return void(Qk && !Qk.gone && (this.endWorker(mk), Qk.started = !1, this.giveUp(mk, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const hk = null === Qk || void 0 === Qk ? void 0 : Qk.worker;
        if (!hk || !Qk.started) return;
        const ck = Gk.byteLength;
        let xk = null;
        kk === xQ.le.Mesh && Qk.heapRetries > 0 && (Qk.heapRetries--, xk = this.pooled(ck, !0)), xk ??= this.buffer(ck), new Uint8Array(xk, 0, ck).set(Gk), hk.postMessage({
          type: "job",
          kind: kk,
          bytes: xk,
          len: ck
        }, [xk])
      }
      takeFailedMeshJobs() {
        const kk = this.failedJobs;
        return this.failedJobs = 0, kk
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let kk = 0; kk < this.slots.length; kk++) {
          const mk = this.slots[kk];
          Zx(mk), mk.startsWithoutResult = 0, mk.trapsWithoutResult = 0, null !== mk.worker && (this.endWorker(kk), this.tellLost(kk))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let kk = 0; kk < this.slots.length; kk++) this.start(kk)
        }
      }
      stop() {
        this.stopped = !0;
        for (const mk of this.slots) {
          var kk;
          dx(mk), Zx(mk), null === (kk = mk.worker) || void 0 === kk || kk.terminate(), mk.worker = null, mk.started = !1
        }
      }
      start(kk) {
        const mk = this.slots[kk];
        Zx(mk);
        const {
          module: Gk
        } = this.options, {
          workers: Qk
        } = this;
        if (this.stopped || this.resting || mk.gone || null === Gk || null === Qk) return;
        if (mk.startsWithoutResult >= xx) return void this.giveUp(kk, `failed to start ${xx} times in a row`, "no meshing worker would start");
        let hk;
        mk.startsWithoutResult++;
        try {
          hk = Qk.create()
        } catch (ck) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${kk} did not start`, ck), void this.failStart(kk, `it did not start: ${(0,Qx.g)(ck)}`)
        }
        mk.worker = hk, hk.onmessage = Gk => {
          let {
            data: Qk
          } = Gk;
          mk.worker === hk && this.onReply(kk, Qk)
        }, hk.onmessageerror = () => {
          mk.worker === hk && this.lose(kk, "a reply could not be read")
        }, hk.onerror = Gk => {
          Gk.preventDefault(), mk.worker === hk && this.lose(kk, Gk.message || "its script failed")
        };
        try {
          hk.postMessage({
            type: "start",
            module: Gk,
            maxKeptLightStates: Qk.maxKeptLightStates
          })
        } catch (ck) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${kk} could not be sent the module`, ck), hk.terminate(), mk.worker = null, void this.failStart(kk, `it could not be sent the module: ${(0,Qx.g)(ck)}`)
        }
        mk.watch = new hx.h(hx.c, (mk => {
          this.lose(kk, (0, hx.l)(mk), (() => {
            this.options.onStartTimeout(mk)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(kk, mk) {
        const Gk = this.slots[kk];
        switch (mk.type) {
          case "started":
            dx(Gk), Gk.started = !0, this.options.write(0, xQ.ie.WorkerStarted, 0, kk, 0, Hx);
            break;
          case "lost":
            this.lose(kk, mk.reason);
            break;
          case "memory":
            var Qk, hk;
            null === (Qk = (hk = this.options).onMemoryStats) || void 0 === Qk || Qk.call(hk, kk, mk.stats);
            break;
          case "result": {
            const Qk = mk.status === xQ.Nb.Trapped;
            if (0 !== mk.jobId) {
              if (Qk) this.countFailedJob(mk.outOfMemory, "light_trap", mk.trap);
              else if (Gk.startsWithoutResult = 0, Gk.trapsWithoutResult = 0, mk.status === xQ.Nb.Refused) {
                const Gk = function(kk) {
                  if (kk.byteLength < 32) return "(no reason)";
                  const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength),
                    Gk = Math.min(mk.getUint32(28, !0), kk.byteLength - 28 - 4);
                  return (new TextDecoder).decode(kk.subarray(32, 32 + Gk)).slice(0, 200)
                }(new Uint8Array(mk.bytes, 0, mk.len));
                this.countFailedJob(ZQ.c.test(Gk), "light_refused_input", Gk), this.logRefusal(kk, Gk)
              }
              mk.status === xQ.Nb.HeapRefused && (Gk.heapRetries = Math.min(Gk.heapRetries + 1, 4), this.logHeapRefusal(kk))
            }
            if (this.options.write(mk.jobId, xQ.ie.JobResult, mk.status, kk, mk.workerUs, new Uint8Array(mk.bytes, 0, mk.len)), this.recycle(mk.bytes), mk.spare && this.recycle(mk.spare), !Qk) break;
            if (Gk.startsWithoutResult = 0, 0 === mk.jobId) {
              this.lose(kk, `the tables trapped its wasm: ${mk.trap}`);
              break
            }
            Gk.trapsWithoutResult++;
            const hk = Gk.trapsWithoutResult > 6;
            Gk.gone ||= hk, this.lose(kk, `a job trapped its wasm: ${mk.trap}`), hk && this.giveUp(kk, `trapped ${Gk.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(kk, mk, Gk) {
        if (kk) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(mk) || (this.faultsReported.add(mk), this.options.onLightFault(mk, Gk));
        this.failedJobs++
      }
      logRefusal(kk, mk) {
        var Gk;
        !this.refusals.has(mk) && this.refusals.size >= 16 && (mk = "(other reasons)");
        const Qk = (null !== (Gk = this.refusals.get(mk)) && void 0 !== Gk ? Gk : 0) + 1;
        this.refusals.set(mk, Qk), (0, zQ.p)(Qk) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} refused a chunk (${Qk} so far for this reason): ${mk}`)
      }
      logHeapRefusal(kk) {
        this.heapRefusals++, (0, zQ.p)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(kk, mk, Gk) {
        const Qk = this.slots[kk];
        if (Zx(Qk), Qk.gone = !0, Qk.goneFor = {
            why: mk,
            failure: Gk
          }, console.warn(`[bloxd-wasm-client] meshing worker ${kk} ${mk}: giving up on it`), this.slots.every((kk => kk.gone))) {
          this.stop();
          const kk = new Set(this.slots.map((kk => {
              var mk;
              return null === (mk = kk.goneFor) || void 0 === mk ? void 0 : mk.failure
            }))),
            mk = this.slots.map(((kk, mk) => {
              var Gk, Qk;
              return `worker ${mk} ${null!==(Gk=null===(Qk=kk.goneFor)||void 0===Qk?void 0:Qk.why)&&void 0!==Gk?Gk:"went"}`
            })),
            hk = 1 === kk.size ? Gk : `no meshing worker is left (${mk.join(", ")})`;
          this.options.fail(null === Qk.lastLoss ? hk : `${hk} (last loss: ${Qk.lastLoss})`)
        }
      }
      lose(kk, mk, Gk) {
        console.warn(`[bloxd-wasm-client] meshing worker ${kk} was lost: ${mk}`), this.endWorker(kk), this.slots[kk].lastLoss = mk, this.stopped || (Gk ? Gk() : this.options.onWorkerLost(mk), this.tellLost(kk), this.restart(kk))
      }
      failStart(kk, mk) {
        this.slots[kk].lastLoss = mk, this.options.onWorkerLost(mk), this.restart(kk)
      }
      restart(kk) {
        const mk = this.slots[kk],
          Gk = mk.startsWithoutResult,
          Qk = Gk < cx.length ? cx[Gk] : 0;
        0 !== Qk ? mk.restartTimer = setTimeout((() => {
          mk.restartTimer = null, this.start(kk)
        }), Qk) : this.start(kk)
      }
      endWorker(kk) {
        var mk, Gk, Qk;
        const hk = this.slots[kk];
        dx(hk), null === (mk = hk.worker) || void 0 === mk || mk.terminate(), hk.worker = null, hk.heapRetries = 0, null === (Gk = (Qk = this.options).onMemoryGone) || void 0 === Gk || Gk.call(Qk, kk)
      }
      tellLost(kk) {
        const mk = this.slots[kk];
        mk.started && (mk.started = !1, this.options.write(0, xQ.ie.WorkerLost, 0, kk, 0, Hx))
      }
      buffer(kk) {
        var mk;
        return null !== (mk = this.pooled(kk)) && void 0 !== mk ? mk : new ArrayBuffer(Math.max(16384, kk))
      }
      pooled(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gk = -1;
        for (let hk = 0; hk < this.pool.length; hk++) {
          const Qk = this.pool[hk].byteLength;
          Qk >= kk && (Gk < 0 || (mk ? Qk > this.pool[Gk].byteLength : Qk < this.pool[Gk].byteLength)) && (Gk = hk)
        }
        if (Gk < 0) return null;
        const Qk = this.pool[Gk];
        return this.pool[Gk] = this.pool[this.pool.length - 1], this.pool.pop(), Qk
      }
      recycle(kk) {
        this.pool.length < 4 * this.slots.length && kk.byteLength > 0 && kk.byteLength <= 1048576 && this.pool.push(kk)
      }
    }

    function dx(kk) {
      var mk;
      null === (mk = kk.watch) || void 0 === mk || mk.cancel(), kk.watch = null
    }

    function Zx(kk) {
      null !== kk.restartTimer && (clearTimeout(kk.restartTimer), kk.restartTimer = null)
    }
    var jx = Gk(41696),
      Mx = Gk(41712),
      nx = Gk(44214),
      ex = Gk(44218),
      Xx = (Gk(41752), Gk(41450)),
      Ux = Gk(44224),
      gx = Gk(41863);

    function lx(kk) {
      const mk = new Uint8Array(kk.length >> 2);
      for (let Gk = 0; Gk < mk.length; Gk++) mk[Gk] = kk[4 * Gk + 3];
      return mk
    }
    async function px(kk) {
      const mk = await (0, Ux.k)(kk);
      try {
        const {
          width: kk,
          height: Gk,
          pixels: Qk
        } = (0, gx.p)(mk);
        return {
          width: kk,
          height: Gk,
          alpha: lx(Qk)
        }
      } finally {
        mk.close()
      }
    }
    class qx {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : px;
        this.session = kk, this.sources = mk, this.warn = Gk, this.load = Qk, this.nextPoll = 0, this.Xe = !1, this.warned = new Set
      }
      drain(kk) {
        if (kk < this.nextPoll) return;
        this.nextPoll = kk + 250;
        const mk = this.session.sunShadowWantedTextures();
        if (mk)
          for (let Gk = 0; Gk + 1 < mk.length; Gk += 2) this.hand(mk[Gk], mk[Gk + 1]);
        for (const Gk of this.session.takeSunShadowWarnings()) this.warn(Gk)
      }
      dispose() {
        this.Xe = !0
      }
      async hand(kk, mk) {
        var Gk, Qk, hk, ck, xk;
        let Hk, Jk = null;
        try {
          if (Jk = await this.sources.blockImageUrl(kk), null === Jk) throw new Error(`block image ${kk} has no URL`);
          Hk = await this.load(Jk)
        } catch (Zk) {
          var dk;
          const mk = null !== (dk = Jk) && void 0 !== dk ? dk : `block image ${kk}`;
          this.warned.has(mk) || (this.warned.add(mk), this.warn(`sun shadow plane texture ${mk} didn't load: its blocks cast no shadow`, Zk))
        }
        this.Xe || this.session.setSunShadowTexture(kk, mk, null !== (Gk = null === (Qk = Hk) || void 0 === Qk ? void 0 : Qk.width) && void 0 !== Gk ? Gk : 0, null !== (hk = null === (ck = Hk) || void 0 === ck ? void 0 : ck.height) && void 0 !== hk ? hk : 0, null === (xk = Hk) || void 0 === xk ? void 0 : xk.alpha)
      }
    }
    var Cx = Gk(41587),
      ox = Gk(41834),
      Rx = Gk(44269),
      Px = Gk(44278),
      Lx = Gk(41851),
      ix = Gk(41842),
      Ix = Gk(44286),
      Tx = Gk(41855),
      vx = Gk(39223),
      Sx = Gk(38971),
      ux = Gk(2316);
    const Dx = 33177600,
      ax = 3e4;
    let wx = !1;

    function Ex(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: hk = 1,
        type: ck = "image/png",
        quality: xk
      } = Qk;
      return kk.Aj() ? wx ? Promise.reject(new Error("A screenshot is already being taken")) : (wx = !0, new Promise(((Qk, Hk) => {
        let Jk, dk = 2,
          Zk = null;
        const jk = () => {
          var mk;
          wx = !1, null === (mk = Zk) || void 0 === mk || mk(), clearTimeout(Jk);
          try {
            kk.restoreSize()
          } catch (Gk) {
            console.error("A screenshot couldn't size the canvas back", Gk)
          }
        };
        Jk = setTimeout((() => {
          jk(), Hk(new Error("No frame was drawn to capture"))
        }), ax);
        try {
          const Qk = function(kk, mk, Gk) {
            const Qk = Math.max(1, kk),
              hk = Math.max(1, mk),
              ck = Math.min(1, Gk / Math.max(Qk, hk), Math.sqrt(Dx / (Qk * hk)));
            return {
              width: Math.max(1, Math.floor(Qk * ck)),
              height: Math.max(1, Math.floor(hk * ck))
            }
          }(mk, Gk, kk.maxTextureSize);
          kk.resize(Qk.width, Qk.height, hk * Qk.width / Math.max(1, mk))
        } catch (Mk) {
          return jk(), void Hk(Mk)
        }
        Zk = kk.onFrameDrawn((() => {
          if (dk--, dk > 0) return;
          const {
            canvas: mk
          } = kk, Gk = {
            width: mk.width,
            height: mk.height
          };
          try {
            "toBlob" in mk ? mk.toBlob((kk => {
              kk ? Qk({
                blob: kk,
                ...Gk
              }) : Hk(new Error("The canvas gave no image"))
            }), ck, xk) : mk.convertToBlob({
              type: ck,
              quality: xk
            }).then((kk => {
              Qk({
                blob: kk,
                ...Gk
              })
            }), Hk)
          } catch (Mk) {
            Hk(Mk)
          } finally {
            jk()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const Yx = 8192,
      Ox = new Set;
    const Kx = new Set([...Sx.d, "sceneDownload"]);

    function bx(kk) {
      return {
        tools: Kx,
        async downloadScene(mk, Gk) {
          let {
            width: Qk,
            height: hk,
            colouring: ck
          } = Gk;
          "screenshot" === mk && null === ck ? await async function(kk, mk, Gk) {
            try {
              const Qk = await Ex(kk, mk, Gk);
              (0, ux.c)(Qk.blob, `bloxd-screenshot-${Qk.width}x${Qk.height}-${Date.now()}.png`)
            } catch (Qk) {
              console.error("Error taking screenshot:", Qk)
            }
          }(kk, Qk, hk): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (mk, Gk, Qk) => Ex(kk, mk, Gk, Qk),
        snapshotNextFrame: () => function(kk) {
          return kk.Aj() ? new Promise(((mk, Gk) => {
            let Qk;
            const hk = kk.onFrameDrawn((() => {
              hk(), clearTimeout(Qk), createImageBitmap(kk.canvas).then(mk, Gk)
            }));
            Qk = setTimeout((() => {
              hk(), Gk(new Error("No frame was drawn to take"))
            }), ax)
          })) : Promise.reject(new Error("No game is drawing"))
        }(kk)
      }
    }
    var tx = Gk(41623),
      Bx = Gk(44096);
    const Nx = [1e3, 4e3],
      Wx = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Vx(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wx,
        Gk = 0,
        Qk = !1,
        hk = null,
        ck = () => {};
      const xk = () => {
        const mk = new AbortController;
        hk = mk, kk.showScreen(mk.signal).then((kk => {
          mk.signal.aborted || (hk === mk && (hk = null), Qk ||= !kk, ck())
        }))
      };
      let Hk = 0;
      try {
        for (; Hk < mk.length;) {
          null === hk && xk();
          const Jk = new AbortController;
          if (ck = () => {
              Jk.abort()
            }, await kk.sleep(mk[Hk], Jk.signal), Qk) return {
            picked: null,
            tries: Gk,
            gaveUp: !1
          };
          Jk.signal.aborted || Hk++, Gk++;
          const dk = await kk.repick();
          if (Qk) return {
            picked: null,
            tries: Gk,
            gaveUp: !1
          };
          if (null !== dk) return {
            picked: dk,
            tries: Gk,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: Gk,
          gaveUp: !0
        }
      } finally {
        (() => {
          var kk;
          null === (kk = hk) || void 0 === kk || kk.abort(), hk = null
        })()
      }
    }
    var zx = Gk(44289);
    const Ax = new Uint8Array(0);
    let yx = null;

    function Fx(kk) {
      return {
        aux: xQ.wc.AdStart | (kk ? xQ.wc.PreventMovement : 0),
        payload: Ax
      }
    }
    var fx = Gk(44292),
      rx = Gk(6029),
      sx = Gk(960),
      kH = Gk(6019);
    class mH {
      constructor(kk) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / kk
      }
      skips(kk, mk) {
        const Gk = kk - this.lastSeenMs;
        if (this.lastSeenMs = kk, !mk) return this.dueMs = -1 / 0, !1;
        const Qk = Gk > 0 && Gk <= 50 ? Gk / 2 : 0;
        return kk < this.dueMs - Qk || (this.dueMs = kk - this.dueMs > this.intervalMs ? kk + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const GH = "__bloxdSceneCapture";
    var QH = Gk(44231),
      hH = Gk(5861),
      cH = Gk(5878),
      xH = Gk(41672),
      HH = Gk(5823);
    const JH = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      dH = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var ZH = Gk(44298);
    class jH {
      constructor(kk) {
        var mk, Gk;
        this.host = kk, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((kk => {
          this.landRequest = kk
        })), this.follow = kk => {
          let mk = kk;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const kk = null === this.requested && null !== mk;
            var Gk;
            kk && (null === (Gk = mk) || void 0 === Gk || Gk(null));
            const Qk = await this.landing;
            var hk;
            null === Qk && kk || (null === (hk = mk) || void 0 === hk || hk(Qk))
          })), () => {
            mk = null
          }
        }, this.startRead = (Gk = kk.store, Gk.keys().then((kk => ({
          own: kk.includes(sQ.e),
          oneShot: kk.includes(sQ.g)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((kk => {
          let {
            own: mk,
            oneShot: Gk
          } = kk;
          this.oneShotStored = Gk, (mk || Gk) && this.request()
        })), this.channel = (null !== (mk = kk.openChannel) && void 0 !== mk ? mk : sQ.t)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var kk;
        if (null !== this.requested) return this.requested;
        null === (kk = this.channel) || void 0 === kk || kk.close(), this.channel = null;
        const mk = this.oneShotStored;
        return this.requested = function(kk, mk, Gk) {
          return new Promise((mk => {
            mk(kk())
          })).catch((kk => (null !== mk && (0, sQ.q)(mk), Gk(kk), null)))
        }((() => this.host.load(mk).then((kk => (kk.setGamePackConfirm(this.confirm), this.landed = kk, kk)))), mk ? this.host.store : null, this.host.Ej), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var kk;
          return null !== (kk = this.requested) && void 0 !== kk ? kk : null
        }))
      }
      setGamePackConfirm(kk) {
        var mk;
        this.confirm = kk, null === (mk = this.landed) || void 0 === mk || mk.setGamePackConfirm(kk)
      }
    }
    var MH = Gk(41488),
      nH = Gk(41694),
      eH = Gk(1034),
      XH = Gk(5980),
      UH = Gk(41412);
    const gH = 6e4;
    let lH = !1,
      pH = null,
      qH = null,
      CH = {};

    function oH(kk) {
      lH ? null === kk && null !== qH && (CH = RH(qH), qH = null) : pH = kk
    }

    function RH(kk) {
      const mk = kk.peakBytes();
      return {
        ...null !== mk && {
          footprintPeakMiB: Number((0, UH.h)(mk))
        },
        footprintBudgetMiB: kk.snapshot().footprintBudgetMiB
      }
    }

    function PH(kk, mk, Gk) {
      const {
        stats: Qk
      } = kk;
      return {
        slot: kk.slot,
        workers: mk,
        live: kk.live ? 1 : 0,
        launches: kk.launches,
        builds: kk.builds,
        buildMs: Math.round(kk.buildMs),
        wasmMemoriesBefore: kk.wasmMemoriesBefore,
        memoryMiB: Number((0, UH.h)(Qk.memoryBytes)),
        initialMiB: Number((0, UH.h)(Qk.initialBytes)),
        upFrontMiB: Number((0, UH.h)(Qk.grownBytes.upFront)),
        onDemandGrows: Qk.grows.onDemand + Qk.grows.onDemandInFrame,
        onDemandMiB: Number((0, UH.h)(Qk.grownBytes.onDemand + Qk.grownBytes.onDemandInFrame)),
        reservesRefused: Qk.reservesRefused,
        allocationsRefused: Qk.allocationsRefused,
        ...Gk
      }
    }

    function LH(kk) {
      const mk = (0, XH.b)();
      if (lH || null === mk) return;
      lH = !0, qH = pH, pH = null;
      const Gk = kk();
      setTimeout((() => {
        const Qk = null !== qH ? RH(qH) : CH;
        qH = null;
        const hk = null !== Gk && void 0 !== Gk ? Gk : kk();
        if (null === hk) return;
        const ck = function(kk) {
          var mk, Gk, Qk, hk;
          const ck = (0, eH.h)(kk);
          if (null !== ck) return String(parseInt(ck, 10));
          const xk = Math.max(parseInt(null !== (mk = null === (Gk = /\bVersion\/(\d+)/.exec(kk)) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : "0", 10), parseInt(null !== (Qk = null === (hk = /\bOS (\d+)_/.exec(kk)) || void 0 === hk ? void 0 : hk[1]) && void 0 !== Qk ? Qk : "0", 10));
          return xk > 0 ? String(xk) : "unknown"
        }(navigator.userAgent);
        for (const kk of hk.memoryReport()) {
          const Gk = PH(kk, hk.size, Qk);
          console.info(`[bloxd-wasm-client] model worker memory (${mk}) ${JSON.stringify(Gk)}`), (0, lk.logClientMeasurement)("model_worker_memory", Gk, {
            client: "wasm",
            arm: mk,
            iosVersion: ck
          })
        }
      }), gH)
    }
    var iH = Gk(6915),
      IH = Gk(41966),
      TH = Gk(7564),
      vH = Gk(12923);
    const SH = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function uH(kk) {
      return Math.round(kk / 100) / 10
    }

    function DH(kk) {
      return kk === HQ.Sb.Waiting ? 3e4 : 5e3
    }
    class aH {
      constructor(kk, mk) {
        this.line = kk, this.maxLines = mk, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(kk) {
        this.lines < this.maxLines && (this.lines++, this.line(kk))
      }
      jobSent(kk, mk, Gk) {
        if (this.lastJobs.delete(kk), this.lastJobs.set(kk, {
            jobId: mk,
            sentAt: Gk,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const Qk of this.lastJobs.keys())
            if (!this.staleChunks.has(Qk)) {
              this.lastJobs.delete(Qk);
              break
            }
      }
      emptied(kk, mk) {
        const Gk = this.staleChunks.get(kk);
        void 0 !== Gk && (Gk.emptiedAt = mk)
      }
      jobBack(kk, mk, Gk) {
        const Qk = this.lastJobs.get(kk);
        (null === Qk || void 0 === Qk ? void 0 : Qk.jobId) === mk && (Qk.receivedAt = Gk)
      }
      jobEnded(kk, mk, Gk, Qk) {
        const hk = this.lastJobs.get(kk);
        (null === hk || void 0 === hk ? void 0 : hk.jobId) === mk && (hk.end = Gk, hk.endedAt = Qk)
      }
      stale(kk, mk, Gk, Qk, hk) {
        this.staleSeen++;
        const ck = this.staleChunks.get(kk);
        if (void 0 !== ck && ck.version === mk) return ck.shown = Gk, ck.flags = Qk, ck.audit = this.audits, void(ck.leftAt = 0);
        void 0 === ck && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(kk, {
          version: mk,
          shown: Gk,
          flags: Qk,
          since: hk,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(kk, mk, Gk, Qk) {
        this.lastAudit = {
          checked: kk,
          stale: mk,
          due: Gk
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const hk = this.staleSeen === mk && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let ck = 0;
        for (const [xk, Hk] of this.staleChunks) Hk.audit === this.audits ? Hk.reported || Qk - Hk.since < DH(Hk.flags) || ck >= 5 || (ck++, Hk.reported = !0, this.staleLine(this.foundLine(xk, Hk, Qk))) : hk && this.left(xk, Hk, Qk);
        this.audits++
      }
      left(kk, mk, Gk) {
        if (!mk.reported) return void this.staleChunks.delete(kk);
        const Qk = this.lastJobs.get(kk);
        return "shown" === (null === Qk || void 0 === Qk ? void 0 : Qk.end) && Qk.endedAt >= mk.since ? (this.staleChunks.delete(kk), void this.staleLine(`stale mesh (${kk}) fixed after ${uH(Gk-mk.since)} s: job ${Qk.jobId} shown`)) : mk.emptiedAt > 0 ? (this.staleChunks.delete(kk), void this.staleLine(`stale mesh (${kk}) fixed after ${uH(Gk-mk.since)} s: its old mesh went (all air)`)) : (0 === mk.leftAt && (mk.leftAt = Gk), void(Gk - mk.leftAt >= 1e4 && (this.staleChunks.delete(kk), this.staleLine(`stale mesh (${kk}) no longer audited for ${uH(Gk-mk.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${uH(Gk-mk.since)} s ago`))))
      }
      makeRoom() {
        let kk = null,
          mk = 1 / 0;
        for (const [Gk, Qk] of this.staleChunks) {
          if (Qk.audit === this.audits) continue;
          const hk = Qk.audit + (Qk.reported ? 30 : 0);
          hk < mk && (kk = Gk, mk = hk)
        }
        return null !== kk && (this.staleChunks.delete(kk), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(kk) {
        const mk = this.lastAudit;
        if (null === mk) return "";
        let Gk = 0;
        for (const hk of this.staleChunks.values()) !hk.reported && kk - hk.since >= DH(hk.flags) && Gk++;
        const Qk = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${mk.stale} stale, ${mk.due} due of ${mk.checked} chunks${Gk>0?`, ${Gk} stale unlisted`:""}${Qk}`
      }
      foundLine(kk, mk, Gk) {
        const Qk = Object.keys(SH).filter((kk => 0 !== (mk.flags & HQ.Sb[kk]))).map((kk => `, ${SH[kk]}`)),
          hk = mk.shown < 0 ? "no mesh on screen" : `mesh on screen v${mk.shown}`,
          ck = this.lastJobs.get(kk),
          xk = kk => `${uH(Gk-kk)} s ago`,
          Hk = void 0 === ck ? "no job seen" : `last job ${ck.jobId} sent ${xk(ck.sentAt)}` + (ck.receivedAt > 0 ? `, back ${xk(ck.receivedAt)}` : ", not back") + (null !== ck.end ? `, ${ck.end} ${xk(ck.endedAt)}` : "");
        return `stale mesh (${kk}) for ${uH(Gk-mk.since)} s: voxels v${mk.version}, ${hk}${Qk.join("")} | ${Hk}`
      }
    }
    const wH = 20,
      EH = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let YH = 0;

    function OH(kk) {
      return [...kk].sort(((kk, mk) => kk - mk))
    }
    const KH = [];
    class bH {
      constructor() {
        this.remote = (0, Ah.v)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new aH((kk => {
          this.line(kk)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(kk, mk) {
        var Gk;
        const Qk = null !== (Gk = this.pending.get(kk)) && void 0 !== Gk ? Gk : [];
        Qk.push({
          editAt: mk,
          meshJobId: 0
        }), this.pending.set(kk, Qk)
      }
      frame(kk) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, kk - this.lastFrameAt)), this.lastFrameAt = kk, this.frames++, kk - this.windowStart >= this.summaryMs && this.summarise(kk)
      }
      sent(kk, mk, Gk, Qk, hk, ck, xk) {
        this.jobs.set(mk, {
          key: kk,
          sentAt: xk,
          receivedAt: 0,
          ahead: Gk,
          inFlight: Qk,
          capacity: hk,
          jobMs: 0
        }), this.staleMeshes.jobSent(kk, mk, xk), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Gk), this.maxCapacity = Math.max(this.maxCapacity, hk);
        for (const Jk of null !== (Hk = this.pending.get(kk)) && void 0 !== Hk ? Hk : []) {
          var Hk;
          ck.includes(Jk.meshJobId) || (Jk.meshJobId = mk)
        }
      }
      received(kk, mk, Gk) {
        const Qk = this.jobs.get(kk);
        void 0 !== Qk && (this.roundTrips.push(Gk - Qk.sentAt), Qk.receivedAt = Gk, Qk.jobMs = mk, this.staleMeshes.jobBack(Qk.key, kk, Gk))
      }
      failed(kk, mk) {
        const Gk = this.jobs.get(kk);
        void 0 !== Gk && this.staleMeshes.jobEnded(Gk.key, kk, "failed", mk), this.jobs.delete(kk)
      }
      reassign(kk, mk, Gk, Qk) {
        this.staleMeshes.jobEnded(kk, mk, "replaced", Qk), this.jobs.delete(mk);
        for (const ck of null !== (hk = this.pending.get(kk)) && void 0 !== hk ? hk : []) {
          var hk;
          ck.meshJobId === mk && (ck.meshJobId = Gk)
        }
      }
      applied(kk, mk, Gk) {
        this.staleMeshes.jobEnded(kk, mk, "shown", Gk);
        const Qk = this.jobs.get(mk);
        this.jobs.delete(mk), void 0 !== Qk && this.show(kk, Qk, Gk, (kk => kk.meshJobId === mk))
      }
      emptied(kk, mk, Gk) {
        if (this.staleMeshes.emptied(kk, Gk), !mk) return;
        const Qk = {
          key: kk,
          sentAt: Gk,
          receivedAt: Gk,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(kk, Qk, Gk, (() => !0))
      }
      stale(kk, mk, Gk, Qk, hk) {
        this.staleMeshes.stale(kk, mk, Gk, Qk, hk)
      }
      audited(kk, mk, Gk, Qk) {
        this.staleMeshes.audited(kk, mk, Gk, Qk)
      }
      recordsLost(kk) {
        this.staleMeshes.recordsLost(), this.line(`${kk} core records lost to a full log`)
      }
      line(kk) {
        if (this.remote) {
          if (200 === YH && (YH++, (0, Ah.m)("remesh", "line cap (200) reached: no more remesh lines this page")), YH > 200) return;
          YH++
        }(0, Ah.m)("remesh", kk)
      }
      show(kk, mk, Gk, Qk) {
        const hk = this.pending.get(kk);
        if (!hk) return;
        const ck = hk.filter((hk => !Qk(hk) || (this.record(kk, hk.editAt, mk, Gk), !1)));
        ck.length > 0 ? this.pending.set(kk, ck) : this.pending.delete(kk)
      }
      Ej(kk) {
        this.reported += kk, this === tH && this.reported >= wH && null !== BH && (BH(), BH = null)
      }
      record(kk, mk, Gk, Qk) {
        const hk = {
          totalMs: Qk - mk,
          slotMs: Gk.sentAt - mk,
          workerMs: Gk.receivedAt - Gk.sentAt,
          applyMs: Qk - Gk.receivedAt,
          ahead: Gk.ahead,
          inFlight: Gk.inFlight,
          capacity: Gk.capacity,
          jobMs: Gk.jobMs
        };
        if (this.edits[this.nextEdit] = hk, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(hk.totalMs), this.Ej(1), hk.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const ck = kk => Math.round(kk);
        this.line(`slow edit (${kk}) shown in ${ck(hk.totalMs)} ms: slot ${ck(hk.slotMs)}, worker ${ck(hk.workerMs)} (${hk.ahead} ahead, ${hk.inFlight}/${hk.capacity} in flight; job ${ck(hk.jobMs)}), apply ${ck(hk.applyMs)}`)
      }
      summarise(kk) {
        const mk = (kk - this.windowStart) / 1e3;
        for (const [Gk, Qk] of this.pending) {
          const mk = Qk.filter((mk => kk - mk.editAt <= 1e4));
          this.gaveUp += Qk.length - mk.length, this.Ej(Qk.length - mk.length), mk.length > 0 ? this.pending.set(Gk, mk) : this.pending.delete(Gk)
        }
        for (const [Gk, Qk] of this.jobs) kk - Qk.sentAt > (Qk.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Gk);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const Gk = OH(this.roundTrips),
            Qk = OH(this.windowEdits),
            hk = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/mk)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,vH.d)(Gk,.5))} max ${Math.round((0,vH.d)(Gk,1))} ms | ${Qk.length} edits shown, p50 ${Math.round((0,vH.d)(Qk,.5))} max ${Math.round((0,vH.d)(Qk,1))} ms${hk>0?`, ${hk} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(kk)}`)
        }
        this.windowStart = kk, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const kk = EH.map((kk => {
          const mk = OH(this.edits.map((mk => mk[kk])));
          return `${kk}: p50 ${Math.round((0,vH.d)(mk,.5))} p90 ${Math.round((0,vH.d)(mk,.9))} max ${Math.round((0,vH.d)(mk,1))}`
        }));
        return [`${this.edits.length} edits`, ...kk].join("\n")
      }
      dump() {
        const kk = this.edits.map((kk => EH.map((mk => Math.round(10 * kk[mk]) / 10)).join(",")));
        return [this.stats(), EH.join(","), ...kk].join("\n")
      }
    }
    let tH = null,
      BH = null,
      NH = !1;

    function WH() {
      return new Promise((kk => {
        null !== tH && tH.reported >= wH ? kk() : BH = kk
      }))
    }
    const VH = HQ.nb + 1,
      zH = 4096 * VH;
    class AH {
      constructor(kk, mk) {
        this.log = kk, this.take = mk, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(kk, mk) {
        const Gk = this.take();
        for (let hk = HQ.lb; hk + HQ.nb <= Gk.length; hk += HQ.nb) this.hold(Gk, hk, kk);
        if (Gk.length >= HQ.lb && Gk[0] > 0) {
          const mk = new Array(HQ.nb).fill(0);
          mk[0] = -1, mk[4] = Gk[0], this.hold(mk, 0, kk)
        }
        const Qk = this.held;
        if (mk || !(Qk.length < zH)) {
          for (let mk = 0; mk < Qk.length; mk += VH) this.feed(mk, kk);
          Qk.length = 0, mk && this.log.frame(kk)
        }
      }
      hold(kk, mk, Gk) {
        for (let Qk = mk; Qk < mk + HQ.nb; Qk++) this.held.push(kk[Qk]);
        this.held.push(Gk)
      }
      feed(kk, mk) {
        var Gk;
        const Qk = this.held,
          hk = (ck = Qk[kk + 1], xk = Qk[kk + 2], Hk = Qk[kk + 3], `${ck},${xk},${Hk}`);
        var ck, xk, Hk;
        const Jk = Qk[kk + 4],
          dk = Qk[kk + HQ.nb],
          [Zk, jk, Mk] = [Qk[kk + 5], Qk[kk + 5 + 1], Qk[kk + 5 + 2]];
        switch (Qk[kk]) {
          case HQ.Qb.Edit:
            this.log.edit(hk, dk);
            break;
          case HQ.Qb.Sent:
            this.latest.set(hk, Jk), this.log.sent(hk, Jk, Zk, jk, Mk, null !== (Gk = this.unshown.get(hk)) && void 0 !== Gk ? Gk : KH, dk);
            break;
          case HQ.Qb.Done: {
            this.log.received(Jk, Zk / 1e3, dk);
            const kk = this.unshown.get(hk);
            void 0 === kk ? this.unshown.set(hk, [Jk]) : kk.push(Jk);
            break
          }
          case HQ.Qb.Failed: {
            const kk = this.latest.get(hk);
            void 0 !== kk && kk !== Jk ? this.log.reassign(hk, Jk, kk, dk) : this.log.failed(Jk, dk), this.ended(hk, Jk);
            break
          }
          case HQ.Qb.Shown:
            this.log.applied(hk, Jk, mk), this.ended(hk, Jk);
            break;
          case HQ.Qb.Replaced:
            this.log.reassign(hk, Jk, Zk, dk), this.ended(hk, Jk);
            break;
          case HQ.Qb.Emptied: {
            const kk = 1 === Zk;
            this.log.emptied(hk, kk, mk);
            break
          }
          case -1:
            this.log.recordsLost(Jk);
            break;
          case HQ.Qb.Stale:
            this.log.stale(hk, Zk, jk, Mk, dk);
            break;
          case HQ.Qb.Audit:
            this.log.audited(Zk, jk, Mk, dk);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Qk[kk]}`)
        }
      }
      ended(kk, mk) {
        this.latest.get(kk) === mk && this.latest.delete(kk);
        const Gk = this.unshown.get(kk);
        if (void 0 === Gk) return;
        const Qk = Gk.indexOf(mk);
        Qk >= 0 && Gk.splice(Qk, 1), 0 === Gk.length && this.unshown.delete(kk)
      }
    }
    let yH = null;

    function FH(kk) {
      yH = new AH(function() {
        const kk = new bH;
        return tH = kk, (0, Ah.v)() || ((0, Ah.j)("remesh", (() => kk.dump())), (0, Ah.e)("remeshStats", (() => {
          console.log(kk.stats())
        })), NH || (NH = !0, (0, TH.c)((mk => {
          kk.line(mk)
        }), WH))), kk
      }(), kk)
    }
    var fH = Gk(6243);
    const rH = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      sH = new Set(["creativeFlat", "skyGrid"]);
    var kJ = Gk(5909);
    const mJ = "its script failed",
      GJ = "the block and item tables did not load",
      QJ = new Uint8Array(0);
    class hJ {
      constructor(kk) {
        this.options = kk, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== kk.module ? kk.write(0, xQ.ie.WorldgenStarted, 0, 0, QJ) : this.giveUp()
      }
      take(kk, mk) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (kk === xQ.le.WorldgenSeed) {
            const kk = 0 === mk.byteLength ? null : this.options.decodeSettings(mk);
            null === kk ? this.release() : function(kk, mk) {
              if ((null === kk || void 0 === kk ? void 0 : kk.byteLength) !== mk.byteLength) return !1;
              for (let Gk = 0; Gk < kk.byteLength; Gk++)
                if (kk[Gk] !== mk[Gk]) return !1;
              return !0
            }(this.seed, mk) || (this.seed = mk.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: kk
            }, []), null !== kk ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (kk === xQ.le.Generate) {
          var Gk;
          const kk = new DataView(mk.buffer, mk.byteOffset, xQ.ee),
            Qk = null !== (Gk = this.pool.pop()) && void 0 !== Gk ? Gk : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: kk.getUint32(0, !0),
            x: kk.getInt32(4, !0),
            y: kk.getInt32(8, !0),
            z: kk.getInt32(12, !0),
            bytes: Qk
          }, [Qk])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, xQ.ie.WorldgenStarted, 0, 0, QJ)))
      }
      stop() {
        var kk;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (kk = this.worker) || void 0 === kk || kk.terminate(), this.worker = null
      }
      post(kk, mk) {
        var Gk;
        null !== this.held ? this.held.push({
          message: kk,
          transfer: mk
        }) : null === (Gk = this.worker) || void 0 === Gk || Gk.postMessage(kk, mk)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var kk, mk, Gk;
        this.endWatch(), null === (kk = this.worker) || void 0 === kk || kk.terminate(), this.worker = null, null === (mk = (Gk = this.options).onMemoryGone) || void 0 === mk || mk.call(Gk)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((kk => {
          this.createWorker = kk, this.wanted && this.start()
        }), (kk => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(kk))
        })))
      }
      start() {
        const {
          module: kk
        } = this.options, mk = this.createWorker;
        if (this.gone || null === kk || null === mk) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Gk;
        this.startsWithoutResult++;
        try {
          Gk = mk()
        } catch (hk) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", hk), this.lastLoss = `it did not start (${String(hk)})`, void this.start()
        }
        this.worker = Gk, Gk.onmessage = kk => {
          let {
            data: mk
          } = kk;
          this.worker === Gk && this.onReply(Gk, mk)
        }, Gk.onerror = kk => {
          kk.preventDefault(), this.worker === Gk && this.lose(kk.message || mJ)
        };
        try {
          Gk.postMessage({
            type: "start",
            module: kk,
            Nj: Qk.f.Nj
          })
        } catch (hk) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", hk), this.lastLoss = `it could not be sent the module (${String(hk)})`, Gk.terminate(), this.worker = null, void this.start()
        }
        this.watch = new hx.h(hx.g, (kk => {
          this.lose((0, hx.l)(kk), (() => {
            this.options.onStartTimeout(kk)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(kk, mk) {
        switch (mk.type) {
          case "started": {
            this.endWatch();
            const mk = this.held;
            if (null === mk) {
              this.coreWaits = !1, this.options.write(0, xQ.ie.WorldgenStarted, 0, 0, QJ);
              break
            }
            this.held = null;
            for (const {
                message: Gk,
                transfer: Qk
              }
              of mk) kk.postMessage(Gk, Qk);
            break
          }
          case "lost":
            this.lose(mk.reason);
            break;
          case "memory":
            var Gk, Qk;
            null === (Gk = (Qk = this.options).onMemoryStats) || void 0 === Gk || Gk.call(Qk, mk.stats);
            break;
          case "result":
            this.generated = !0, mk.status !== xQ.Nb.Trapped && (this.startsWithoutResult = 0), this.options.write(mk.ticket, xQ.ie.WorldgenResult, mk.status, mk.workerUs, new Uint8Array(mk.bytes, 0, mk.len)), this.recycle(mk.bytes), mk.spare && this.recycle(mk.spare)
        }
      }
      lose(kk, mk) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${kk}`), this.lastLoss = kk, this.endWorker(), this.gone || (mk ? mk() : this.options.onWorkerLost(kk, this.generated), this.dropHeld(), this.held = null, this.options.write(0, xQ.ie.WorldgenLost, xQ.me.Lost, 0, QJ), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, xQ.ie.WorldgenLost, xQ.me.Gone, 0, QJ)
      }
      endWatch() {
        var kk;
        null === (kk = this.watch) || void 0 === kk || kk.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: kk
            }
            of this.held) "generate" === kk.type && this.recycle(kk.bytes);
          this.held.length = 0
        }
      }
      recycle(kk) {
        this.pool.length < 16 && kk.byteLength > 0 && kk.byteLength <= 16384 && this.pool.push(kk)
      }
    }

    function cJ(kk) {
      return "string" !== typeof kk || 2 !== kk.length && ":" !== kk[2] ? null : kk[0] + kk[1]
    }
    const xJ = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function HJ(kk) {
      if (function(kk) {
          for (let mk = 0; mk < xJ.length; mk++)
            if (kk === xJ[mk]) return !0;
          return !1
        }(kk)) return !1;
      const mk = cJ(kk);
      return "op" === mk || "ep" === mk || "wi" === mk || "pp" === mk || "fp:call" === kk || "fp:t" === kk
    }

    function JJ(kk) {
      if ("string" !== typeof kk) return !1;
      return "o" === kk[0] && "p" === kk[1] && (2 === kk.length || ":" === kk[2]) || "fp:call" === kk || "2" === kk || "t" === kk || "a" === kk
    }

    function dJ(kk) {
      let mk = kk.length - 1;
      for (let Gk = 0; Gk < 2; Gk++) {
        const Gk = mk;
        for (; mk >= 0 && kk[mk] >= "0" && kk[mk] <= "9";) mk--;
        if (mk < 0 || mk === Gk || ":" !== kk[mk]) return -1;
        mk--
      }
      return mk + 1
    }

    function ZJ(kk) {
      return "unknown" === kk || dJ(kk) >= 0
    }

    function jJ(kk, mk) {
      return kk[mk] >= "\ud800" && kk[mk] <= "\udbff" && mk + 1 < kk.length && kk[mk + 1] >= "\udc00" && kk[mk + 1] <= "\udfff" ? 2 : 1
    }

    function MJ(kk, mk, Gk) {
      return 2 === Gk ? 4 : kk[mk] <= "\x7f" ? 1 : kk[mk] <= "\u07ff" ? 2 : 3
    }

    function nJ(kk, mk, Gk) {
      let Qk = 0;
      for (; Qk < mk;) {
        const mk = jJ(kk, Qk),
          hk = MJ(kk, Qk, mk);
        if (hk > Gk) break;
        Gk -= hk, Qk += mk
      }
      return Qk
    }

    function eJ(kk, mk) {
      let Gk = mk + 8;
      if (mk < kk.length && "-" === kk[mk]) Gk = mk + 1;
      else
        for (let Qk = mk; Qk < Gk; Qk++)
          if (Qk >= kk.length || !(kk[Qk] >= "0" && kk[Qk] <= "9" || kk[Qk] >= "a" && kk[Qk] <= "f")) return -1;
      return Gk < kk.length && " " === kk[Gk] ? Gk + 1 : -1
    }

    function XJ(kk, mk) {
      const Gk = eJ(kk, mk),
        Qk = Gk < 0 ? -1 : eJ(kk, Gk);
      return Qk < 0 ? null : {
        script: Gk,
        where: Qk
      }
    }

    function UJ(kk) {
      let mk = "so:";
      const Gk = nJ(kk, kk.length, 62 - mk.length);
      for (let Qk = 0; Qk < Gk; Qk++) mk += kk[Qk];
      return mk
    }
    const gJ = "BABYLON ",
      lJ = "DECODE ",
      pJ = "BABYLON@ ",
      qJ = "BABYLON~ ",
      CJ = "BABYLON~@ ",
      oJ = "BABYLON+ ";
    const RJ = ["1", "2+", "10+", "100+", "1000+"];

    function PJ(kk, mk) {
      return UJ(oJ + kk + " " + function(kk) {
        return RJ[kk >= 1e3 ? 4 : kk >= 100 ? 3 : kk >= 10 ? 2 : kk >= 2 ? 1 : 0]
      }(mk))
    }
    var LJ = Gk(54),
      iJ = Gk(3389),
      IJ = Gk(44048),
      TJ = Gk(44306),
      vJ = Gk(41770);

    function SJ(kk, mk) {
      for (let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Gk + mk.length <= kk.length; Gk++) {
        let Qk = 0;
        for (; Qk < mk.length && kk[Gk + Qk] === mk[Qk];) Qk++;
        if (Qk === mk.length) return Gk
      }
      return -1
    }
    const uJ = ["chrome-extension", "extension"],
      DJ = ["http", "https", "ws", "wss", "ftp"],
      aJ = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      wJ = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function EJ(kk) {
      const mk = SJ("ABCDEFGHIJKLMNOPQRSTUVWXYZ", kk);
      return -1 === mk ? kk : "abcdefghijklmnopqrstuvwxyz" [mk]
    }

    function YJ(kk, mk, Gk, Qk) {
      for (let hk = 0; hk < Qk.length; hk++)
        if (Gk - mk === Qk[hk].length && SJ(kk, Qk[hk], mk) === mk) return !0;
      return !1
    }

    function OJ(kk, mk) {
      const Gk = SJ(kk, "://");
      if (-1 === Gk) return kk;
      let Qk = "";
      for (let Jk = 0; Jk < Gk; Jk++) Qk += EJ(kk[Jk]);
      const hk = Qk + "://";
      let ck = "";
      for (let Jk = Gk + 3; Jk < kk.length && (":" !== kk[Jk] || "[" === ck[0]); Jk++) ck += EJ(kk[Jk]);
      if ("" === ck) return hk;
      if (function(kk, mk) {
          for (let Gk = SJ(kk, mk); - 1 !== Gk; Gk = SJ(kk, mk, Gk + 1))
            for (let Qk = Gk + mk.length; Qk < kk.length; Qk++) {
              const mk = kk[Qk];
              if ("@" === mk) return !0;
              if ("/" === mk || "\n" === mk || " " === mk || "?" === mk || "#" === mk) break
            }
          return !1
        }(mk, kk)) return hk + "-";
      const xk = YJ(Qk, 0, Qk.length, DJ);
      if (xk && "[" === ck[0]) return hk + "ip";
      for (let Jk = 0; Jk < ck.length; Jk++)
        if (!((Hk = ck[Jk]) >= "a" && Hk <= "z" || Hk >= "0" && Hk <= "9" || "." === Hk || "-" === Hk || "_" === Hk)) return hk + "-";
      var Hk;
      return YJ(Qk, 0, Qk.length, uJ) ? hk + ck : hk + (xk ? function(kk) {
        let mk = kk.length;
        mk > 0 && "." === kk[mk - 1] && mk--;
        let Gk = 0,
          Qk = -1,
          hk = -1;
        for (let Hk = 0; Hk < mk; Hk++) "." === kk[Hk] && (hk = Qk, Qk = Gk, Gk = Hk + 1);
        let ck = Gk < mk;
        for (let Hk = Gk; Hk < mk; Hk++) ck = ck && kk[Hk] >= "0" && kk[Hk] <= "9";
        if (ck || mk - Gk > 2 && "0" === kk[Gk] && "x" === kk[Gk + 1]) return "ip";
        if (-1 === Qk || YJ(kk, Gk, mk, aJ)) return "local";
        let xk = "";
        for (let Hk = mk - Gk === 2 && YJ(kk, Qk, Gk - 1, wJ) && -1 !== hk ? hk : Qk; Hk < mk; Hk++) xk += kk[Hk];
        return xk
      }(ck) : "-")
    }
    const KJ = /[(@\s]([^\s(@]+)$/,
      bJ = /:\d/;

    function tJ(kk) {
      return "(" === kk || ")" === kk || "@" === kk || "," === kk || " " === kk || "\t" === kk
    }

    function BJ(kk, mk) {
      let Gk = mk;
      for (; Gk > 0 && !tJ(kk[Gk - 1]);) Gk--;
      let Qk = mk;
      for (; Qk < kk.length && !tJ(kk[Qk]);) Qk++;
      let hk = "";
      for (let ck = Gk; ck < Qk; ck++) hk += kk[ck];
      return hk
    }
    const NJ = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      WJ = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      VJ = ".user.js";
    const zJ = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function AJ(kk, mk) {
      let Gk = "";
      for (let Qk = mk.index + mk[0].length; Qk < kk.length; Qk++) Gk += kk[Qk];
      return Gk
    }

    function yJ(kk, mk) {
      return 0 === SJ(mk[0], LJ.c) ? function(kk, mk) {
        if (function(kk, mk) {
            const Gk = "blob:",
              Qk = mk.index - 5;
            let hk = 0;
            for (; Qk >= 0 && hk < 5 && kk[Qk + hk] === Gk[hk];) hk++;
            return 5 === hk
          }(kk, mk)) return "blob:" + LJ.c;
        const Gk = (0, yc.q)(yc.eb, zJ, [AJ(kk, mk)]);
        return LJ.c + (null === Gk ? "" : Gk[1])
      }(kk, mk) : OJ(mk[0], kk)
    }

    function FJ(kk, mk) {
      let Gk = 0;
      for (; Gk < NJ.length && NJ[Gk].origin !== mk[0];) Gk++;
      if (Gk === NJ.length) return yJ(kk, mk);
      const Qk = (0, yc.q)(yc.eb, WJ, [AJ(kk, mk)]),
        hk = null === Qk ? "" : function(kk) {
          let mk = kk.length,
            Gk = 0;
          for (; Gk < 8 && mk > 8 && kk[mk - 8 + Gk] === VJ[Gk];) Gk++;
          8 === Gk && (mk -= 8);
          let Qk = "",
            hk = !1;
          for (let ck = 0; ck < mk; ck++) {
            let mk = kk[ck];
            "+" === mk ? mk = " " : "%" === mk && (mk = "2" === kk[ck + 1] && "0" === kk[ck + 2] ? " " : "_", ck += 2), -1 !== SJ("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", mk) ? (Qk += mk, hk = !1) : hk || (Qk += "_", hk = !0)
          }
          return Qk
        }(Qk[1]);
      return "" === hk ? mk[0] : NJ[Gk].tag + " " + hk
    }

    function fJ(kk, mk, Gk) {
      const Qk = (0, LJ.f)(kk);
      let hk = 0;
      for (; hk < Gk && -1 === SJ(Qk, mk[hk]);) hk++;
      return ck = rJ(Qk, hk < Gk ? mk[hk] : null), UJ(lJ + ck);
      var ck
    }

    function rJ(kk, mk) {
      var Gk;
      const Qk = /[^\n]+/g,
        hk = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        ck = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let xk = null,
        Hk = null,
        Jk = (0, yc.q)(yc.eb, Qk, [kk]);
      for (; null !== Jk;) {
        const Gk = (0, yc.q)(yc.eb, hk, [Jk[0]]),
          dk = null === mk ? -1 : SJ(Jk[0], mk);
        if (-1 !== dk) {
          if (null !== Gk) return FJ(Jk[0], Gk);
          const kk = BJ(Jk[0], dk),
            mk = (0, yc.q)(yc.eb, KJ, [Jk[0]]),
            Qk = null !== (0, yc.q)(yc.eb, bJ, [kk]) ? kk : null === mk ? null : mk[1],
            hk = null === Qk ? null : (0, yc.q)(yc.eb, ck, [Qk]);
          if (null !== hk && "" !== hk[1]) return hk[1]
        }
        null !== Gk && (null === xk ? xk = Gk[0] : null === Hk && Gk[0] !== xk && (Hk = yJ(Jk[0], Gk))), Jk = (0, yc.q)(yc.eb, Qk, [kk])
      }
      return null !== (Gk = Hk) && void 0 !== Gk ? Gk : null === xk ? "none" : "own"
    }
    const sJ = /:(\d+):(\d+)\)?$/;

    function kd(kk, mk) {
      const Gk = (0, yc.q)(yc.eb, sJ, [mk]);
      return null === Gk ? kk : kk + ":" + Gk[1] + ":" + Gk[2]
    }

    function md(kk) {
      const mk = /[^\n]+/g,
        Gk = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Qk = null,
        hk = "",
        ck = !1,
        xk = (0, yc.q)(yc.eb, mk, [kk]);
      for (; null !== xk;) {
        const Hk = (0, yc.q)(yc.eb, Gk, [xk[0]]),
          Jk = null === Hk ? (0, yc.q)(yc.eb, KJ, [xk[0]]) : null,
          dk = null !== Jk && null !== (0, yc.q)(yc.eb, bJ, [Jk[1]]) && 0 !== SJ(Jk[1], "wasm:") ? Jk[1] : null;
        if (null === Qk) null !== Hk ? (Qk = Hk[2], hk = Hk[4]) : null !== dk && (Qk = "");
        else if (null !== Hk) {
          if (ck = !0, "" !== Hk[1]) return {
            reader: "inline",
            frame: kd("blob", xk[0])
          };
          if (Hk[2] !== Qk) {
            const kk = "moz-extension" === Hk[3] || "safari-web-extension" === Hk[3];
            let mk = "";
            for (let Gk = 0; Gk < Hk[5].length && Gk < 20; Gk++) mk += Hk[5][Gk];
            return {
              reader: kk ? Hk[3] : Hk[2],
              frame: kd("" === mk ? "-" : mk, xk[0])
            }
          }
          if (Hk[4] !== hk) return {
            reader: "inline",
            frame: kd("inline", xk[0])
          }
        } else if (null !== dk) {
          const kk = -1 !== SJ(xk[0], "userscript") || -1 !== SJ(xk[0], ".user.js");
          return {
            reader: kk ? "userscript" : "inline",
            frame: kd(kk ? "userscript" : "eval", xk[0])
          }
        }
        xk = (0, yc.q)(yc.eb, mk, [kk])
      }
      const Hk = ck ? "own" : "unknown";
      return {
        reader: Hk,
        frame: Hk
      }
    }

    function Gd(kk) {
      return mk = OJ(md(kk).reader, kk), UJ(gJ + mk);
      var mk
    }

    function Qd(kk, mk) {
      return Gk = Jd(mk), Qk = md(kk).frame, UJ(pJ + Gk + " " + Qk);
      var Gk, Qk
    }
    const hd = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function cd(kk) {
      let mk = "",
        Gk = 0,
        Qk = 0;
      for (let hk = 0; hk <= kk.length; hk++)
        if (hk === kk.length || "\n" === kk[hk]) {
          let ck = "";
          for (let mk = Qk; mk < hk; mk++) ck += kk[mk];
          if (1 === Gk && null !== (0, yc.q)(yc.eb, hd, [ck])) {
            Qk = hk + 1;
            continue
          }
          1 === Gk ? Gk = 2 : 0 === Gk && -1 !== SJ(ck, "://") && (Gk = 1), mk += ck + "\n", Qk = hk + 1
        } return mk
    }

    function xd(kk) {
      const mk = cd(kk);
      return Gk = OJ(md(mk).reader, mk), UJ(qJ + Gk);
      var Gk
    }

    function Hd(kk, mk) {
      return Gk = Jd(mk), Qk = md(cd(kk)).frame, UJ(CJ + Gk + " " + Qk);
      var Gk, Qk
    }

    function Jd(kk) {
      if ("string" !== typeof kk || 0 === kk.length) return "-";
      let mk = 2166136261;
      const Gk = kk.length < 4096 ? kk.length : 4096;
      for (let hk = 0; hk <= Gk; hk++) mk ^= hk === Gk ? kk.length : (0, yc.q)(yc.rb, kk, [hk]), mk = mk + (mk << 1) + (mk << 4) + (mk << 7) + (mk << 8) + (mk << 24) >>> 0;
      let Qk = "";
      for (let hk = 28; hk >= 0; hk -= 4) Qk += "0123456789abcdef" [mk >>> hk & 15];
      return Qk
    }
    const dd = (kk, mk) => kk.includes(mk),
      Zd = kk => {
        try {
          return kk()
        } catch {
          return !1
        }
      },
      jd = -1,
      Md = kk => {
        try {
          return kk()
        } catch {
          return jd
        }
      };

    function nd(kk, mk) {
      return {
        probe: (Gk, Qk, hk) => {
          try {
            return ((Gk, Qk, hk) => {
              switch (Gk) {
                case xQ.Gc.StackCheck:
                  return mk.stackCheck() ? 1 : 0;
                case xQ.Gc.ConfirmMesh:
                  return mk.confirmMesh();
                case xQ.Gc.IndexPassReplaced:
                  return mk.indexPassReplaced() ? 1 : 0;
                case xQ.Gc.ProductSubChanged:
                  return mk.productSubChanged() ? 1 : 0;
                case xQ.Gc.RenderStatus:
                  return mk.CH();
                case xQ.Gc.Held:
                  return mk.held();
                case xQ.Gc.PlayerKilledSubs:
                  return mk.playerKilledSubs();
                case xQ.ub: {
                  const Gk = mk.getComplete();
                  return null === Gk ? 0 : (0, yc.q)(yc.J, yc.yb, [Gk, new yc.b((0, yc.P)(kk()), Qk, hk)]).written
                }
                default:
                  return 0
              }
            })(Gk, Qk, hk)
          } catch {
            return xQ.Bc
          }
        }
      }
    }
    class ed {
      constructor(kk) {
        this.write = kk, this.flagsWritten = 0, this.written = (0, yc.x)(null)
      }
      kM(kk) {
        let {
          flags: mk,
          values: Gk
        } = kk;
        for (let Qk = 0; Qk < Gk.length; Qk++) this.value(Gk[Qk][0], Gk[Qk][1]);
        this.setFlags(mk | xQ.q.Ready)
      }
      value(kk, mk) {
        this.written[kk] !== mk && this.write(kk, mk, 0) && (this.written[kk] = mk)
      }
      setFlags(kk) {
        const mk = kk & ~this.flagsWritten;
        0 !== mk && this.write(xQ.x.Flags, mk, mk) && (this.flagsWritten |= mk)
      }
      originStackHit() {
        return this.write(xQ.x.Flags, xQ.q.OriginStackHit, xQ.q.OriginStackHit)
      }
    }
    const Xd = {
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
      Ud = 1e3;
    let gd;
    const ld = ["length", 0, 2, 1, "b", 3, 66, void 0, "c", !1, 77, !0, "a", null, "B", "c3RhY2", "cw==", 1e5, 12, 212, 63, "string", 33554432, 67108864, "d", 79, 5, "f", 148, 49, "7", 180, "stack", "name", 4, 192, 60, "s=", 193, 20, 130, "x", 202, 69, 111, 215, 203, "Q", ".", 118, 115, "q", "=", ";", 139, 158, 247, 231, 8, 16, "vocGY9", 512, 256, "012345", 134, 15, 154, 6, 100, 1023, 128, 255, 24, 51, 32, 7, 18, 10, 19, 64, 149, 65535, 123, "h", "w", 108, 218, 161, "functi", "on", 213, "protot", "ype", "decode", 102, "I=", "eTR5bm", "o", "t", "r", "M", "Vd", "s", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "v", "ub", "j", "None", 11, 13, "En", "tOverw", "ritten", "plete", "p"];

    function pd() {}

    function qd() {
      qd = function() {}
    }
    gd = function(kk) {
      let mk = arguments[ld[0]] > ld[3] && arguments[ld[3]] !== ld[7] ? arguments[ld[3]] : () => ld[13],
        Gk = arguments[ld[0]] > ld[2] && arguments[ld[2]] !== ld[7] ? arguments[ld[2]] : ld[13],
        Qk = arguments[ld[0]] > ld[5] && arguments[ld[5]] !== ld[7] ? arguments[ld[5]] : "";
      const hk = window,
        ck = (ld[1], yc[ld[14]])("RXJyb3" + ld[95]),
        xk = (ld[1], yc[ld[14]])(ld[15] + ld[37]),
        Hk = yc[ld[98]],
        dk = (ld[1], yc[ld[14]])(ld[15] + "tUcmFjZUxpbWl0"),
        Zk = (ld[1], yc[ld[14]])("bmF0aXZl"),
        jk = [(ld[1], yc[ld[14]])("bWFpbi5qcw=="), (ld[1], yc[ld[14]])("aW5kZXguanM="), (ld[1], yc[ld[14]])("dXNlcnNjcmlwdA=="), (ld[1], yc[ld[14]])("Y29udGVudC5q" + ld[16]), (ld[1], yc[ld[14]])("b3B0aW9ucy5q" + ld[16]), (ld[1], yc[ld[14]])("cG9wdXAuanM="), (ld[1], yc[ld[14]])("LnVzZXIuanM="), (ld[1], yc[ld[14]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        Mk = function(kk) {
          let mk = arguments[ld[0]] > ld[3] && arguments[ld[3]] !== ld[7] ? arguments[ld[3]] : ld[9];
          const Gk = hk[ck],
            Qk = Gk;
          try {
            Qk[dk] < ld[17] && (Qk[dk] = ld[17])
          } catch {
            function Xk(...kk) {
              qd(kk[ld[0]] = ld[1], kk[ld[18]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", kk[ld[3]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", kk[-ld[19]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", kk[ld[18]].match(kk[ld[3]] + kk[-ld[19]]))
            }
            return "thU9PO" + ld[30] in pd && Xk(), ld[13]
          }
          const Jk = !mk && (ld[1], yc.U)(Gk);
          let Zk, Mk = "string" === typeof(nk = (new Gk)[xk]) ? nk : `${nk}`;
          var nk;
          if (!Jk) {
            const Uk = {},
              gk = Qk[Hk];
            if (typeof gk === ld[88] + ld[89]) {
              function lk(...kk) {
                kk[ld[0]] = ld[1]
              }
              "J5OBvzL" in pd && lk(), (ld[1], yc[ld[51]])(gk, Gk, [Uk])
            }
            Zk = Uk[xk]
          }
          if (mk && (Mk = (ld[1], LJ[ld[27]])(Mk), typeof Zk === ld[21])) {
            function pk(...kk) {
              function mk(...kk) {
                return kk[ld[0]] = ld[3], kk[ld[1]][ld[3]] * ld[23] + (kk[ld[1]][ld[1]] < ld[1] ? ld[22] | kk[ld[1]][ld[1]] : kk[ld[1]][ld[1]])
              }

              function Gk(...kk) {
                switch (kk[ld[0]] = ld[3], ((kk[ld[1]] & ld[22]) !== ld[1]) * ld[3] + (kk[ld[1]] < ld[1]) * ld[2]) {
                  case ld[1]:
                    return [kk[ld[1]] % ld[22], Math.trunc(kk[ld[1]] / ld[23])];
                  case ld[3]:
                    return [kk[ld[1]] % ld[22] - ld[22], Math.trunc(kk[ld[1]] / ld[23]) + ld[3]];
                  case ld[2]:
                    return [((kk[ld[1]] + ld[22]) % ld[22] + ld[22]) % ld[22], Math.round(kk[ld[1]] / ld[23])];
                  case ld[5]:
                    return [kk[ld[1]] % ld[22], Math.trunc(kk[ld[1]] / ld[23])]
                }
              }
              kk[ld[0]] = ld[1], qd(kk[ld[12]] = mk([ld[2], ld[34]]), kk[ld[4]] = mk([ld[3], ld[2]]), kk[ld[2]] = kk[ld[12]] + kk[ld[4]], kk[ld[24]] = kk[ld[2]] - kk[ld[4]], kk[ld[25]] = kk[ld[24]] * ld[2], kk[ld[26]] = kk[ld[25]] / ld[2], console.log(Gk(kk[ld[2]])), console.log(Gk(kk[ld[24]])), console.log(Gk(kk[ld[25]])), console.log(Gk(kk[ld[26]])))
            }
            "EUKhXxT" in pd && pk(), Zk = (ld[1], LJ[ld[27]])(Zk)
          }
          const ek = kk ? jk[ld[0]] : jk[ld[0]] - ld[3];
          for (let qk = ld[1]; qk < ek; qk++) {
            function Ck(...kk) {
              qd(kk[ld[0]] = ld[1], kk[ld[12]] = function(...kk) {
                for (qd(kk[ld[0]] = ld[3], kk[ld[3]] = kk[ld[1]].length, kk[ld[4]] = [], kk[ld[5]] = ld[1], kk[-ld[29]] = ld[1], kk[ld[1]].sort(((kk, mk) => kk - mk))), kk[-ld[28]] = ld[1]; kk[-ld[28]] < kk[ld[3]]; kk[-ld[28]]++)
                  if (!(kk[-ld[28]] > ld[1] && kk[ld[1]][kk[-ld[28]]] === kk[ld[1]][kk[-ld[28]] - ld[3]]))
                    for (qd(kk[ld[5]] = kk[-ld[28]] + ld[3], kk[-ld[29]] = kk[ld[3]] - ld[3]); kk[ld[5]] < kk[-ld[29]];)
                      if (kk[ld[1]][kk[-ld[28]]] + kk[ld[1]][kk[ld[5]]] + kk[ld[1]][kk[-ld[29]]] < ld[1]) kk[ld[5]]++;
                      else if (kk[ld[1]][kk[-ld[28]]] + kk[ld[1]][kk[ld[5]]] + kk[ld[1]][kk[-ld[29]]] > ld[1]) kk[-ld[29]]--;
                else {
                  for (kk[ld[4]].push([kk[ld[1]][kk[-ld[28]]], kk[ld[1]][kk[ld[5]]], kk[ld[1]][kk[-ld[29]]]]); kk[ld[5]] < kk[-ld[29]] && kk[ld[1]][kk[ld[5]]] === kk[ld[1]][kk[ld[5]] + ld[3]];) kk[ld[5]]++;
                  for (; kk[ld[5]] < kk[-ld[29]] && kk[ld[1]][kk[-ld[29]]] === kk[ld[1]][kk[-ld[29]] - ld[3]];) kk[-ld[29]]--;
                  qd(kk[ld[5]]++, kk[-ld[29]]--)
                }
                return kk[ld[4]]
              }, console.log(kk[ld[12]]))
            }
            if ("ZFoaUv" + ld[84] in pd && Ck(), dd(Mk, jk[qk])) {
              function Rk() {
                var kk;
                qd(kk = function(mk, Gk, Qk, hk, ck, xk, Hk) {
                  var Jk = ld[9];
                  return xk >= Qk.length ? ld[11] : Hk["" + hk + ck + xk] !== ld[7] ? Hk["" + hk + ck + xk] : (Qk[xk] === mk[hk] && Qk[xk] === Gk[ck] ? Jk = kk(mk, Gk, Qk, hk + ld[3], ck, xk + ld[3], Hk) || kk(mk, Gk, Qk, hk, ck + ld[3], xk + ld[3], Hk) : Qk[xk] === mk[hk] ? Jk = kk(mk, Gk, Qk, hk + ld[3], ck, xk + ld[3], Hk) : Qk[xk] === Gk[ck] && (Jk = kk(mk, Gk, Qk, hk, ck + ld[3], xk + ld[3], Hk)), Hk["" + hk + ck + xk] = Jk, Jk)
                }, console.log((function(mk, Gk, Qk) {
                  return Qk.length !== mk.length + Gk.length ? ld[9] : kk(mk, Gk, Qk, ld[1], ld[1], ld[1], {})
                })))
              }
              return "rHis3L" in pd && Rk(), {
                [ld[32]]: Mk,
                [ld[33]]: jk[qk]
              }
            }
            if (typeof Zk === ld[21] && dd(Zk, jk[qk])) {
              function Pk(...kk) {
                kk[ld[0]] = ld[1];
                const mk = require("big-integer");
                qd(kk[ld[12]] = class {
                  static randomPrime(...kk) {
                    kk[ld[0]] = ld[3];
                    const Gk = mk.one.shiftLeft(kk[ld[1]] - ld[3]),
                      Qk = mk.one.shiftLeft(kk[ld[1]]).prev();
                    for (; ld[11];) {
                      let kk = mk.randBetween(Gk, Qk);
                      if (kk.isProbablePrime(ld[62])) return kk
                    }
                  }
                  static generate(...kk) {
                    kk[ld[0]] = ld[3];
                    const Gk = mk(65537);
                    let Qk, hk;
                    kk[ld[31]] = ld[7];
                    do {
                      qd(Qk = this.randomPrime(kk[ld[1]] / ld[2]), hk = this.randomPrime(kk[ld[1]] / ld[2]), kk[ld[31]] = mk.lcm(Qk.prev(), hk.prev()))
                    } while (mk.gcd(Gk, kk[ld[31]]).notEquals(ld[3]) || Qk.minus(hk).abs().shiftRight(kk[ld[1]] / ld[2] - ld[68]).isZero());
                    return {
                      e: Gk,
                      n: Qk.multiply(hk),
                      d: Gk.modInv(kk[ld[31]])
                    }
                  }
                  static encrypt(...kk) {
                    return kk[ld[0]] = ld[5], mk(kk[ld[1]]).modPow(kk[ld[2]], kk[ld[3]])
                  }
                  static decrypt(...kk) {
                    return kk[ld[0]] = ld[5], mk(kk[ld[1]]).modPow(kk[ld[3]], kk[ld[2]])
                  }
                  static encode(...kk) {
                    kk[ld[0]] = ld[3];
                    const Gk = kk[ld[1]].split("").map((kk => kk.charCodeAt())).join("");
                    return mk(Gk)
                  }
                  static decode(...kk) {
                    kk[ld[0]] = ld[3];
                    const mk = kk[ld[1]].toString();
                    kk[ld[12]] = "";
                    for (let Gk = ld[1]; Gk < mk.length; Gk += ld[2]) {
                      let Qk = Number(mk.substr(Gk, ld[2]));
                      Qk <= 30 ? (kk[ld[12]] += String.fromCharCode(Number(mk.substr(Gk, ld[5]))), Gk++) : kk[ld[12]] += String.fromCharCode(Qk)
                    }
                    return kk[ld[12]]
                  }
                }, module.exports = kk[ld[12]])
              }
              return "uBLcMv" + ld[30] in pd && Pk(), {
                [ld[32]]: Zk,
                [ld[33]]: jk[qk]
              }
            }
          }
          return ld[13]
        },
        nk = function(kk) {
          "ORFpA9" in pd && function(...kk) {
            function mk(...kk) {
              return kk[ld[0]] = ld[3], kk[ld[1]][ld[3]] * ld[23] + (kk[ld[1]][ld[1]] < ld[1] ? ld[22] | kk[ld[1]][ld[1]] : kk[ld[1]][ld[1]])
            }

            function Gk(...kk) {
              switch (kk[ld[0]] = ld[3], ((kk[ld[1]] & ld[22]) !== ld[1]) * ld[3] + (kk[ld[1]] < ld[1]) * ld[2]) {
                case ld[1]:
                  return [kk[ld[1]] % ld[22], Math.trunc(kk[ld[1]] / ld[23])];
                case ld[3]:
                  return [kk[ld[1]] % ld[22] - ld[22], Math.trunc(kk[ld[1]] / ld[23]) + ld[3]];
                case ld[2]:
                  return [((kk[ld[1]] + ld[22]) % ld[22] + ld[22]) % ld[22], Math.round(kk[ld[1]] / ld[23])];
                case ld[5]:
                  return [kk[ld[1]] % ld[22], Math.trunc(kk[ld[1]] / ld[23])]
              }
            }
            kk[ld[0]] = ld[1], qd(kk[ld[12]] = mk([ld[2], ld[34]]), kk[ld[4]] = mk([ld[3], ld[2]]), kk[ld[2]] = kk[ld[12]] + kk[ld[4]], kk[ld[5]] = kk[ld[2]] - kk[ld[4]], kk[ld[35]] = kk[ld[5]] * ld[2], kk[ld[26]] = kk[ld[35]] / ld[2], console.log(Gk(kk[ld[2]])), console.log(Gk(kk[ld[5]])), console.log(Gk(kk[ld[35]])), console.log(Gk(kk[ld[26]])))
          }();
          let mk = arguments[ld[0]] > ld[3] && arguments[ld[3]] !== ld[7] ? arguments[ld[3]] : ld[9];
          return Mk(kk, mk) !== ld[13]
        };
      let ek = ld[13],
        Xk = ld[13],
        Uk = ld[13],
        gk = ld[13],
        lk = ld[13],
        pk = ld[13];
      const qk = (...kk) => {
        kk[ld[0]] = ld[3];
        try {
          return kk[ld[1]]()
        } catch {
          return ld[11]
        }
      };
      let Ck = ld[9];
      const Rk = () => {
          !Ck && (ld[1], yc.F)() && (Ck = ld[11])
        },
        Pk = (...kk) => {
          kk[ld[0]] = ld[3];
          try {
            return kk[ld[1]]()
          } catch {
            function mk(...kk) {
              kk[ld[0]] = ld[1]
            }
            return "llFcor" + ld[116] in pd && mk(), ld[7]
          }
        },
        Lk = (...kk) => {
          kk[ld[0]] = ld[3], "Z__P42" in pd && function(...kk) {
            qd(kk[ld[0]] = ld[1], kk[-ld[40]] = function(...kk) {
              for (qd(kk[ld[0]] = ld[3], kk[ld[12]] = kk[ld[1]].length, kk[ld[4]] = [], kk[ld[39]] = ld[1], kk[ld[34]] = ld[1], kk[ld[1]].sort(((kk, mk) => kk - mk))), kk[ld[38]] = ld[1]; kk[ld[38]] < kk[ld[12]]; kk[ld[38]]++)
                if (!(kk[ld[38]] > ld[1] && kk[ld[1]][kk[ld[38]]] === kk[ld[1]][kk[ld[38]] - ld[3]]))
                  for (qd(kk[ld[39]] = kk[ld[38]] + ld[3], kk[ld[34]] = kk[ld[12]] - ld[3]); kk[ld[39]] < kk[ld[34]];)
                    if (kk[ld[1]][kk[ld[38]]] + kk[ld[1]][kk[ld[39]]] + kk[ld[1]][kk[ld[34]]] < ld[1]) kk[ld[39]]++;
                    else if (kk[ld[1]][kk[ld[38]]] + kk[ld[1]][kk[ld[39]]] + kk[ld[1]][kk[ld[34]]] > ld[1]) kk[ld[34]]--;
              else {
                for (kk[ld[4]].push([kk[ld[1]][kk[ld[38]]], kk[ld[1]][kk[ld[39]]], kk[ld[1]][kk[ld[34]]]]); kk[ld[39]] < kk[ld[34]] && kk[ld[1]][kk[ld[39]]] === kk[ld[1]][kk[ld[39]] + ld[3]];) kk[ld[39]]++;
                for (; kk[ld[39]] < kk[ld[34]] && kk[ld[1]][kk[ld[34]]] === kk[ld[1]][kk[ld[34]] - ld[3]];) kk[ld[34]]--;
                qd(kk[ld[39]]++, kk[ld[34]]--)
              }
              return kk[ld[4]]
            }, console.log(kk[-ld[40]]))
          }();
          try {
            return kk[ld[1]](), ld[11]
          } catch {
            return ld[9]
          }
        },
        ik = (ld[1], yc[ld[14]])("a29qbzYzb25i"),
        Ik = (ld[1], yc[ld[41]])(ld[13]);
      let Tk = ld[13],
        vk = ld[9],
        Sk = ld[9];
      const uk = (ld[1], yc[ld[41]])(ld[13]);
      let Dk = ld[1];
      const ak = (ld[1], yc[ld[41]])(ld[13]);
      let wk = ld[1];
      const Ek = (ld[1], yc[ld[41]])(ld[13]);
      let Yk = ld[9],
        Ok = ld[9];
      const Kk = (mk, Gk) => {
          if (mk === kk) {
            function Hk(...kk) {
              var mk;
              qd(kk[ld[0]] = ld[1], mk = function(...kk) {
                qd(kk[ld[0]] = ld[3], this.capacity = kk[ld[1]], this.length = ld[1], this.map = {}, this.head = ld[13], this.tail = ld[13])
              }, mk.prototype.get = function(...kk) {
                var mk;
                return qd(kk[ld[0]] = ld[3], mk = this.map[kk[ld[1]]]), mk ? (this.remove(mk), this.insert(mk.key, mk.val), mk.val) : -ld[3]
              }, mk.prototype.put = function(...kk) {
                qd(kk[ld[0]] = ld[2], this.map[kk[ld[1]]] ? (this.remove(this.map[kk[ld[1]]]), this.insert(kk[ld[1]], kk[ld[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(kk[ld[1]], kk[ld[3]])) : (this.insert(kk[ld[1]], kk[ld[3]]), this.length++))
              }, mk.prototype.remove = function(...kk) {
                qd(kk[ld[0]] = ld[3], kk[ld[42]] = kk[ld[1]].prev, kk[ld[2]] = kk[ld[1]].next), kk[ld[2]] && (kk[ld[2]].prev = kk[ld[42]]), kk[ld[42]] && (kk[ld[42]].next = kk[ld[2]]), this.head === kk[ld[1]] && (this.head = kk[ld[2]]), this.tail === kk[ld[1]] && (this.tail = kk[ld[42]]), delete this.map[kk[ld[1]].key]
              }, mk.prototype.insert = function(...kk) {
                qd(kk[ld[0]] = ld[2], kk[ld[2]] = new List(kk[ld[1]], kk[ld[3]]), this.tail ? (this.tail.next = kk[ld[2]], kk[ld[2]].prev = this.tail, this.tail = kk[ld[2]]) : (this.tail = kk[ld[2]], this.head = kk[ld[2]]), this.map[kk[ld[1]]] = kk[ld[2]])
              }, console.log(mk))
            }
            if ("e_1dw7" in pd && Hk(), Tk === ld[13]) {
              function Jk() {
                var kk, mk, Gk;
                qd(kk = function(...Qk) {
                  for (Qk[ld[0]] = ld[34], Qk[ld[12]] = Qk[ld[5]]; Qk[ld[12]] < Qk[ld[2]]; Qk[ld[12]]++) {
                    if (Qk[ld[3]].length !== Qk[ld[12]]) return;
                    for (Qk[ld[26]] = ld[1]; Qk[ld[26]] < Qk[ld[2]]; Qk[ld[26]]++) Gk(Qk[ld[3]], [Qk[ld[12]], Qk[ld[26]]]) && (qd(Qk[ld[3]].push([Qk[ld[12]], Qk[ld[26]]]), kk(Qk[ld[1]], Qk[ld[3]], Qk[ld[2]], Qk[ld[12]] + ld[3])), Qk[ld[3]].length === Qk[ld[2]] && Qk[ld[1]].push(mk(Qk[ld[3]])), Qk[ld[3]].pop())
                  }
                }, mk = function(...kk) {
                  for (qd(kk[ld[0]] = ld[3], kk[ld[12]] = [], kk[ld[43]] = kk[ld[1]].length), kk[ld[8]] = ld[1]; kk[ld[8]] < kk[ld[43]]; kk[ld[8]]++)
                    for (kk[ld[12]][kk[ld[8]]] = "", kk[ld[24]] = ld[1]; kk[ld[24]] < kk[ld[43]]; kk[ld[24]]++) kk[ld[12]][kk[ld[8]]] += kk[ld[1]][kk[ld[8]]][ld[3]] === kk[ld[24]] ? ld[47] : ld[48];
                  return kk[ld[12]]
                }, Gk = function(...kk) {
                  for (qd(kk[ld[0]] = ld[2], kk[-ld[45]] = kk[ld[1]].length), kk[-ld[44]] = ld[1]; kk[-ld[44]] < kk[-ld[45]]; kk[-ld[44]]++) {
                    if (kk[ld[1]][kk[-ld[44]]][ld[1]] === kk[ld[3]][ld[1]] || kk[ld[1]][kk[-ld[44]]][ld[3]] === kk[ld[3]][ld[3]]) return ld[9];
                    if (Math.abs((kk[ld[1]][kk[-ld[44]]][ld[1]] - kk[ld[3]][ld[1]]) / (kk[ld[1]][kk[-ld[44]]][ld[3]] - kk[ld[3]][ld[3]])) === ld[3]) return ld[9]
                  }
                  return ld[11]
                }, console.log((function(...mk) {
                  return qd(mk[ld[0]] = ld[3], mk[ld[3]] = []), (mk[ld[1]] === ld[3] || mk[ld[1]] >= ld[34]) && kk(mk[ld[3]], [], mk[ld[1]], ld[1]), mk[ld[3]]
                })))
              }
              "aDWaDI" in pd && Jk(), Tk = typeof Gk === ld[111] ? Gk : -ld[3]
            } else {
              function dk(...kk) {
                qd(kk[ld[0]] = ld[1], kk[ld[50]] = function(...mk) {
                  return qd(mk[ld[0]] = ld[3], mk[ld[12]] = []), (mk[ld[1]] === ld[3] || mk[ld[1]] >= ld[34]) && kk[ld[8]](mk[ld[12]], [], mk[ld[1]], ld[1]), mk[ld[12]]
                }, kk[ld[8]] = function(...mk) {
                  for (mk[ld[0]] = ld[34], mk[ld[34]] = mk[ld[5]]; mk[ld[34]] < mk[ld[2]]; mk[ld[34]]++) {
                    if (mk[ld[3]].length !== mk[ld[34]]) return;
                    for (mk[ld[4]] = ld[1]; mk[ld[4]] < mk[ld[2]]; mk[ld[4]]++) kk[-ld[49]](mk[ld[3]], [mk[ld[34]], mk[ld[4]]]) && (qd(mk[ld[3]].push([mk[ld[34]], mk[ld[4]]]), kk[ld[8]](mk[ld[1]], mk[ld[3]], mk[ld[2]], mk[ld[34]] + ld[3])), mk[ld[3]].length === mk[ld[2]] && mk[ld[1]].push(kk[ld[5]](mk[ld[3]])), mk[ld[3]].pop())
                  }
                }, kk[ld[5]] = function(...kk) {
                  for (qd(kk[ld[0]] = ld[3], kk[ld[3]] = [], kk[-ld[46]] = kk[ld[1]].length), kk[ld[8]] = ld[1]; kk[ld[8]] < kk[-ld[46]]; kk[ld[8]]++)
                    for (kk[ld[3]][kk[ld[8]]] = "", kk[ld[34]] = ld[1]; kk[ld[34]] < kk[-ld[46]]; kk[ld[34]]++) kk[ld[3]][kk[ld[8]]] += kk[ld[1]][kk[ld[8]]][ld[3]] === kk[ld[34]] ? ld[47] : ld[48];
                  return kk[ld[3]]
                }, kk[-ld[49]] = function(...kk) {
                  for (qd(kk[ld[0]] = ld[2], kk[ld[2]] = kk[ld[1]].length), kk[-ld[31]] = ld[1]; kk[-ld[31]] < kk[ld[2]]; kk[-ld[31]]++) {
                    if (kk[ld[1]][kk[-ld[31]]][ld[1]] === kk[ld[3]][ld[1]] || kk[ld[1]][kk[-ld[31]]][ld[3]] === kk[ld[3]][ld[3]]) return ld[9];
                    if (Math.abs((kk[ld[1]][kk[-ld[31]]][ld[1]] - kk[ld[3]][ld[1]]) / (kk[ld[1]][kk[-ld[31]]][ld[3]] - kk[ld[3]][ld[3]])) === ld[3]) return ld[9]
                  }
                  return ld[11]
                }, console.log(kk[ld[50]]))
              }
              "VlrXoJK" in pd && dk(), vk = ld[11]
            }
            return
          }
          const hk = Ik[mk];
          if (!Gk) {
            function Zk(...kk) {
              kk[ld[0]] = ld[1];
              const mk = require("path"),
                {
                  version: Gk
                } = require("../../package"),
                {
                  version: Qk
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: hk
                } = require("@redacted/components/package"),
                {
                  sdkVersion: ck
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), mk.resolve(__dirname, "../redacted.js")
            }
            if ("LGAFX3" in pd && Zk(), hk) {
              function jk(...kk) {
                kk[ld[0]] = ld[1]
              }
              "zreHgf" + ld[51] in pd && jk(), Sk = ld[11]
            }
            return
          }
          if (mk !== ik) {
            function Mk(...kk) {
              qd(kk[ld[0]] = ld[1], kk[-ld[57]] = function(...mk) {
                return qd(mk[ld[0]] = ld[3], mk[-ld[55]] = []), (mk[ld[1]] === ld[3] || mk[ld[1]] >= ld[34]) && kk[ld[4]](mk[-ld[55]], [], mk[ld[1]], ld[1]), mk[-ld[55]]
              }, kk[ld[4]] = function(...mk) {
                for (mk[ld[0]] = ld[34], mk[ld[34]] = mk[ld[5]]; mk[ld[34]] < mk[ld[2]]; mk[ld[34]]++) {
                  if (mk[ld[3]].length !== mk[ld[34]]) return;
                  for (mk[ld[4]] = ld[1]; mk[ld[4]] < mk[ld[2]]; mk[ld[4]]++) kk[ld[8]](mk[ld[3]], [mk[ld[34]], mk[ld[4]]]) && (qd(mk[ld[3]].push([mk[ld[34]], mk[ld[4]]]), kk[ld[4]](mk[ld[1]], mk[ld[3]], mk[ld[2]], mk[ld[34]] + ld[3])), mk[ld[3]].length === mk[ld[2]] && mk[ld[1]].push(kk[ld[24]](mk[ld[3]])), mk[ld[3]].pop())
                }
              }, kk[ld[24]] = function(...kk) {
                for (qd(kk[ld[0]] = ld[3], kk[ld[3]] = [], kk[ld[4]] = kk[ld[1]].length), kk[ld[5]] = ld[1]; kk[ld[5]] < kk[ld[4]]; kk[ld[5]]++)
                  for (kk[ld[3]][kk[ld[5]]] = "", kk[ld[24]] = ld[1]; kk[ld[24]] < kk[ld[4]]; kk[ld[24]]++) kk[ld[3]][kk[ld[5]]] += kk[ld[1]][kk[ld[5]]][ld[3]] === kk[ld[24]] ? ld[47] : ld[48];
                return kk[ld[3]]
              }, kk[ld[8]] = function(...kk) {
                for (qd(kk[ld[0]] = ld[2], kk[-ld[56]] = kk[ld[1]].length), kk[ld[4]] = ld[1]; kk[ld[4]] < kk[-ld[56]]; kk[ld[4]]++) {
                  if (kk[ld[1]][kk[ld[4]]][ld[1]] === kk[ld[3]][ld[1]] || kk[ld[1]][kk[ld[4]]][ld[3]] === kk[ld[3]][ld[3]]) return ld[9];
                  if (Math.abs((kk[ld[1]][kk[ld[4]]][ld[1]] - kk[ld[3]][ld[1]]) / (kk[ld[1]][kk[ld[4]]][ld[3]] - kk[ld[3]][ld[3]])) === ld[3]) return ld[9]
                }
                return ld[11]
              }, console.log(kk[-ld[57]]))
            }
            return "phodA3" + ld[12] in pd && Mk(), void(Ik[mk] = Gk)
          }
          Ik[mk] = ld[11];
          const ck = typeof Gk === ld[21] ? Gk : "" + Gk;
          if (Ek[ck]) {
            "o6dttb1" in pd && (module.exports = async (kk = () => {
              throw new Error("No redacted path provided")
            }) => {
              const mk = new Set(process.argv.slice(ld[2]));
              if (!mk.has("--version")) {
                if (mk.size !== ld[3]) return ld[9];
                if (!mk.has("-v")) return ld[9]
              }
              return await (async () => void 0 === await kk() ? " (local)" : "")(), ld[11]
            })
          } else {
            if ("fp" === cJ(xk = ck) && !HJ(xk)) {
              function nk(...kk) {
                qd(kk[ld[0]] = ld[1], kk[ld[4]] = function(...kk) {
                  function mk(...kk) {
                    return kk[ld[0]] = ld[2], xk(hk(Hk(kk[ld[1]]), Hk(kk[ld[3]])))
                  }

                  function Gk(...kk) {
                    return kk[ld[0]] = ld[5],
                      function(kk, mk) {
                        var Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk = mk.length;
                        for (Gk = Array(), Qk = Array(Math.ceil(kk.length / ld[2])), xk = ld[1]; xk < Qk.length; xk++) Qk[xk] = kk.charCodeAt(xk * ld[2]) << ld[58] | kk.charCodeAt(xk * ld[2] + ld[3]);
                        for (; Qk.length > ld[1];) {
                          for (qd(dk = Array(), Jk = ld[1]), xk = ld[1]; xk < Qk.length; xk++) qd(Jk = (Jk << ld[59]) + Qk[xk], Hk = Math.floor(Jk / Zk), Jk -= Hk * Zk), (dk.length > ld[1] || Hk > ld[1]) && (dk[dk.length] = Hk);
                          qd(Gk[Gk.length] = Jk, Qk = dk)
                        }
                        for (hk = "", xk = Gk.length - ld[3]; xk >= ld[1]; xk--) hk += mk.charAt(Gk[xk]);
                        for (ck = Math.ceil(kk.length * ld[58] / (Math.log(mk.length) / Math.log(ld[2]))), xk = hk.length; xk < ck; xk++) hk = mk[ld[1]] + hk;
                        return hk
                      }(hk(Hk(kk[ld[1]]), Hk(kk[ld[3]])), kk[ld[2]])
                  }

                  function hk(kk, mk) {
                    var Gk, Qk, hk = Jk(kk);
                    hk.length > ld[59] && (hk = lk(hk, kk.length * ld[58]));
                    var ck = Array(ld[59]),
                      xk = Array(ld[59]);
                    for (Gk = ld[1]; Gk < ld[59]; Gk++) qd(ck[Gk] = 909522486 ^ hk[Gk], xk[Gk] = 1549556828 ^ hk[Gk]);
                    return Qk = lk(ck.concat(Jk(mk)), ld[61] + mk.length * ld[58]), dk(lk(xk.concat(Qk), function(...kk) {
                      if (kk[ld[0]] = ld[5], kk[ld[1]] === ld[60]) return kk[ld[3]] + kk[ld[2]]
                    }(ld[60], ld[61], ld[62])))
                  }

                  function ck(...mk) {
                    mk[ld[0]] = ld[3];
                    try {
                      kk[ld[12]]
                    } catch (Qk) {
                      kk[ld[12]] = ld[1]
                    }
                    for (qd(mk[ld[3]] = kk[ld[12]] ? ld[63] + "6789ABCDEF" : ld[63] + "6789abcdef", mk[ld[4]] = "", mk[ld[8]] = ld[7]), mk[ld[64]] = ld[1]; mk[ld[64]] < mk[ld[1]].length; mk[ld[64]]++) qd(mk[ld[8]] = mk[ld[1]].charCodeAt(mk[ld[64]]), mk[ld[4]] += mk[ld[3]].charAt(mk[ld[8]] >>> ld[34] & ld[65]) + mk[ld[3]].charAt(mk[ld[8]] & ld[65]));
                    return mk[ld[4]]
                  }

                  function xk(...mk) {
                    mk[ld[0]] = ld[3];
                    try {
                      kk[-ld[66]]
                    } catch (Qk) {
                      kk[-ld[66]] = ""
                    }
                    for (qd(mk[ld[12]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", mk[ld[2]] = "", mk[ld[8]] = mk[ld[1]].length), mk[ld[34]] = ld[1]; mk[ld[34]] < mk[ld[8]]; mk[ld[34]] += ld[5])
                      for (mk[ld[26]] = mk[ld[1]].charCodeAt(mk[ld[34]]) << ld[59] | (mk[ld[34]] + ld[3] < mk[ld[8]] ? mk[ld[1]].charCodeAt(mk[ld[34]] + ld[3]) << ld[58] : ld[1]) | (mk[ld[34]] + ld[2] < mk[ld[8]] ? mk[ld[1]].charCodeAt(mk[ld[34]] + ld[2]) : ld[1]), mk[ld[67]] = ld[1]; mk[ld[67]] < ld[34]; mk[ld[67]]++) mk[ld[34]] * ld[58] + mk[ld[67]] * ld[67] > mk[ld[1]].length * ld[58] ? mk[ld[2]] += kk[-ld[66]] : mk[ld[2]] += mk[ld[12]].charAt(mk[ld[26]] >>> ld[67] * (ld[5] - mk[ld[67]]) & ld[20]);
                    return mk[ld[2]]
                  }

                  function Hk(...kk) {
                    var mk, Gk;
                    for (qd(kk[ld[0]] = ld[3], kk[ld[3]] = "", kk[-ld[68]] = -ld[3]); ++kk[-ld[68]] < kk[ld[1]].length;) qd(mk = kk[ld[1]].charCodeAt(kk[-ld[68]]), Gk = kk[-ld[68]] + ld[3] < kk[ld[1]].length ? kk[ld[1]].charCodeAt(kk[-ld[68]] + ld[3]) : ld[1]), 55296 <= mk && mk <= 56319 && 56320 <= Gk && Gk <= 57343 && qd(mk = 65536 + ((mk & ld[69]) << ld[77]) + (Gk & ld[69]), kk[-ld[68]]++), mk <= 127 ? kk[ld[3]] += String.fromCharCode(mk) : mk <= 2047 ? kk[ld[3]] += String.fromCharCode(ld[35] | mk >>> ld[67] & 31, ld[70] | mk & ld[20]) : mk <= ld[81] ? kk[ld[3]] += String.fromCharCode(224 | mk >>> ld[18] & ld[65], ld[70] | mk >>> ld[67] & ld[20], ld[70] | mk & ld[20]) : mk <= 2097151 && (kk[ld[3]] += String.fromCharCode(240 | mk >>> ld[76] & ld[75], ld[70] | mk >>> ld[18] & ld[20], ld[70] | mk >>> ld[67] & ld[20], ld[70] | mk & ld[20]));
                    return kk[ld[3]]
                  }

                  function Jk(...kk) {
                    for (qd(kk[ld[0]] = ld[3], kk[ld[12]] = Array(kk[ld[1]].length >> ld[2])), kk[ld[2]] = ld[1]; kk[ld[2]] < kk[ld[12]].length; kk[ld[2]]++) kk[ld[12]][kk[ld[2]]] = ld[1];
                    for (kk[ld[2]] = ld[1]; kk[ld[2]] < kk[ld[1]].length * ld[58]; kk[ld[2]] += ld[58]) kk[ld[12]][kk[ld[2]] >> ld[26]] |= (kk[ld[1]].charCodeAt(kk[ld[2]] / ld[58]) & ld[71]) << ld[72] - kk[ld[2]] % ld[74];
                    return kk[ld[12]]
                  }

                  function dk(...kk) {
                    for (qd(kk[ld[0]] = ld[3], kk[ld[3]] = ""), kk[-ld[73]] = ld[1]; kk[-ld[73]] < kk[ld[1]].length * ld[74]; kk[-ld[73]] += ld[58]) kk[ld[3]] += String.fromCharCode(kk[ld[1]][kk[-ld[73]] >> ld[26]] >>> ld[72] - kk[-ld[73]] % ld[74] & ld[71]);
                    return kk[ld[3]]
                  }

                  function Zk(...kk) {
                    return kk[ld[0]] = ld[2], kk[ld[1]] >>> kk[ld[3]] | kk[ld[1]] << ld[74] - kk[ld[3]]
                  }

                  function jk(kk, mk) {
                    return kk >>> mk
                  }

                  function Mk(kk, mk, Gk) {
                    return kk & mk ^ ~kk & Gk
                  }

                  function nk(...kk) {
                    return kk[ld[0]] = ld[5], kk[ld[1]] & kk[ld[3]] ^ kk[ld[1]] & kk[ld[2]] ^ kk[ld[3]] & kk[ld[2]]
                  }

                  function ek(...kk) {
                    return kk[ld[0]] = ld[3], Zk(kk[ld[1]], ld[2]) ^ Zk(kk[ld[1]], ld[119]) ^ Zk(kk[ld[1]], 22)
                  }

                  function Xk(...kk) {
                    return kk[ld[0]] = ld[3], Zk(kk[ld[1]], ld[67]) ^ Zk(kk[ld[1]], ld[118]) ^ Zk(kk[ld[1]], 25)
                  }

                  function Uk(...kk) {
                    return kk[ld[0]] = ld[3], Zk(kk[ld[1]], ld[75]) ^ Zk(kk[ld[1]], ld[76]) ^ jk(kk[ld[1]], ld[5])
                  }

                  function gk(...kk) {
                    return kk[ld[0]] = ld[3], Zk(kk[ld[1]], 17) ^ Zk(kk[ld[1]], ld[78]) ^ jk(kk[ld[1]], ld[77])
                  }

                  function lk(...mk) {
                    var Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, lk, qk;
                    for (qd(mk[ld[0]] = ld[2], mk[ld[2]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), mk[-ld[54]] = new Array(ld[79])), qd(mk[ld[1]][mk[ld[3]] >> ld[26]] |= ld[70] << ld[72] - mk[ld[3]] % ld[74], mk[ld[1]][(mk[ld[3]] + ld[79] >> 9 << ld[34]) + ld[65]] = mk[ld[3]]), Zk = ld[1]; Zk < mk[ld[1]].length; Zk += ld[59]) {
                      for (qd(Gk = mk[ld[2]][ld[1]], Qk = mk[ld[2]][ld[3]], hk = mk[ld[2]][ld[2]], ck = mk[ld[2]][ld[5]], xk = mk[ld[2]][ld[34]], Hk = mk[ld[2]][ld[26]], Jk = mk[ld[2]][ld[67]], dk = mk[ld[2]][ld[75]]), jk = ld[1]; jk < ld[79]; jk++) qd(jk < ld[59] ? mk[-ld[54]][jk] = mk[ld[1]][jk + Zk] : mk[-ld[54]][jk] = pk(pk(pk(gk(mk[-ld[54]][jk - ld[2]]), mk[-ld[54]][jk - ld[75]]), Uk(mk[-ld[54]][jk - ld[65]])), mk[-ld[54]][jk - ld[59]]), lk = pk(pk(pk(pk(dk, Xk(xk)), Mk(xk, Hk, Jk)), kk[ld[80]][jk]), mk[-ld[54]][jk]), qk = pk(ek(Gk), nk(Gk, Qk, hk)), dk = Jk, Jk = Hk, Hk = xk, xk = pk(ck, lk), ck = hk, hk = Qk, Qk = Gk, Gk = pk(lk, qk));
                      qd(mk[ld[2]][ld[1]] = pk(Gk, mk[ld[2]][ld[1]]), mk[ld[2]][ld[3]] = pk(Qk, mk[ld[2]][ld[3]]), mk[ld[2]][ld[2]] = pk(hk, mk[ld[2]][ld[2]]), mk[ld[2]][ld[5]] = pk(ck, mk[ld[2]][ld[5]]), mk[ld[2]][ld[34]] = pk(xk, mk[ld[2]][ld[34]]), mk[ld[2]][ld[26]] = pk(Hk, mk[ld[2]][ld[26]]), mk[ld[2]][ld[67]] = pk(Jk, mk[ld[2]][ld[67]]), mk[ld[2]][ld[75]] = pk(dk, mk[ld[2]][ld[75]]))
                    }
                    return mk[ld[2]]
                  }

                  function pk(...kk) {
                    return qd(kk[ld[0]] = ld[2], kk[ld[2]] = (kk[ld[1]] & ld[81]) + (kk[ld[3]] & ld[81]), kk[ld[5]] = (kk[ld[1]] >> ld[59]) + (kk[ld[3]] >> ld[59]) + (kk[ld[2]] >> ld[59])), kk[ld[5]] << ld[59] | kk[ld[2]] & ld[81]
                  }
                  return qd(kk[ld[0]] = ld[1], kk[ld[12]] = ld[1], kk[-ld[66]] = ""), kk[ld[80]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                    hex: function(kk) {
                      return ck(function(...kk) {
                        return kk[ld[0]] = ld[3], dk(lk(Jk(kk[ld[1]]), kk[ld[1]].length * ld[58]))
                      }(Hk(kk)))
                    },
                    b64: mk,
                    any: Gk,
                    hex_hmac: function(...kk) {
                      return kk[ld[0]] = ld[2], ck(hk(Hk(kk[ld[1]]), Hk(kk[ld[3]])))
                    },
                    b64_hmac: mk,
                    any_hmac: Gk
                  }
                }(), console.log(kk[ld[4]]))
              }
              return "EjzH7d" in pd && nk(), void(Ok = ld[11])
            }
            var xk;
            if (HJ(ck))
              if (Dk < 8) {
                function ek(...kk) {
                  qd(kk[ld[0]] = ld[1], kk[ld[12]] = function(...kk) {
                    for (qd(kk[ld[0]] = ld[3], kk[ld[12]] = ld[1], kk[ld[2]] = {}, kk[-ld[82]] = ld[1], kk[ld[24]] = ld[1], kk[ld[26]] = ld[1], kk[ld[27]] = kk[ld[1]].length), kk[ld[25]] = ld[1]; kk[ld[25]] < kk[ld[27]]; kk[ld[25]]++) {
                      for (qd(kk[ld[2]] = {}, kk[-ld[82]] = ld[1], kk[ld[24]] = ld[3]), kk[ld[83]] = kk[ld[25]] + ld[3]; kk[ld[83]] < kk[ld[27]]; kk[ld[83]]++) kk[ld[1]][kk[ld[25]]].x !== kk[ld[1]][kk[ld[83]]].x || kk[ld[1]][kk[ld[25]]].y !== kk[ld[1]][kk[ld[83]]].y ? (kk[ld[1]][kk[ld[25]]].y === kk[ld[1]][kk[ld[83]]].y ? kk[ld[26]] = Number.MAX_SAFE_INTEGER : kk[ld[26]] = (kk[ld[1]][kk[ld[25]]].x - kk[ld[1]][kk[ld[83]]].x) / (kk[ld[1]][kk[ld[25]]].y - kk[ld[1]][kk[ld[83]]].y), kk[ld[2]][kk[ld[26]]] || (kk[ld[2]][kk[ld[26]]] = ld[1]), qd(kk[ld[2]][kk[ld[26]]]++, kk[-ld[82]] = Math.max(kk[-ld[82]], kk[ld[2]][kk[ld[26]]]))) : kk[ld[24]]++;
                      qd(kk[-ld[82]] += kk[ld[24]], kk[ld[12]] = Math.max(kk[ld[12]], kk[-ld[82]]))
                    }
                    return kk[ld[12]]
                  }, console.log(kk[ld[12]]))
                }
                "b0RttY9" in pd && ek(), qd(Ek[ck] = ld[11], uk[Dk++] = ck, Yk ||= JJ(ck))
              } else {
                function Xk(...kk) {
                  qd(kk[ld[0]] = ld[1], kk[-ld[87]] = function(...kk) {
                    for (qd(kk[ld[0]] = ld[3], kk[-ld[86]] = ld[1], kk[ld[4]] = {}, kk[ld[8]] = ld[1], kk[ld[34]] = ld[1], kk[ld[26]] = ld[1], kk[ld[27]] = kk[ld[1]].length), kk[ld[85]] = ld[1]; kk[ld[85]] < kk[ld[27]]; kk[ld[85]]++) {
                      for (qd(kk[ld[4]] = {}, kk[ld[8]] = ld[1], kk[ld[34]] = ld[3]), kk[ld[58]] = kk[ld[85]] + ld[3]; kk[ld[58]] < kk[ld[27]]; kk[ld[58]]++) kk[ld[1]][kk[ld[85]]].x !== kk[ld[1]][kk[ld[58]]].x || kk[ld[1]][kk[ld[85]]].y !== kk[ld[1]][kk[ld[58]]].y ? (kk[ld[1]][kk[ld[85]]].y === kk[ld[1]][kk[ld[58]]].y ? kk[ld[26]] = Number.MAX_SAFE_INTEGER : kk[ld[26]] = (kk[ld[1]][kk[ld[85]]].x - kk[ld[1]][kk[ld[58]]].x) / (kk[ld[1]][kk[ld[85]]].y - kk[ld[1]][kk[ld[58]]].y), kk[ld[4]][kk[ld[26]]] || (kk[ld[4]][kk[ld[26]]] = ld[1]), qd(kk[ld[4]][kk[ld[26]]]++, kk[ld[8]] = Math.max(kk[ld[8]], kk[ld[4]][kk[ld[26]]]))) : kk[ld[34]]++;
                      qd(kk[ld[8]] += kk[ld[34]], kk[-ld[86]] = Math.max(kk[-ld[86]], kk[ld[8]]))
                    }
                    return kk[-ld[86]]
                  }, console.log(kk[-ld[87]]))
                }
                "Qv24rB" + ld[84] in pd && Xk(), !Yk && JJ(ck) && qd(Ek[ck] = ld[11], uk[8 - ld[3]] = ck, Yk = ld[11])
              }
            else wk < 4 && qd(Ek[ck] = ld[11], ak[wk++] = ck)
          }
        },
        bk = (ld[1], iJ.m)(kk),
        tk = bk ? bk.replaced : (() => {
          try {
            return hk[kk]
          } catch {
            return ld[7]
          }
        })();
      if (Lk((() => {
          hk[kk] = Kk
        })), typeof tk === ld[88] + ld[89]) {
        const kk = tk;
        Lk((() => {
          kk(Kk)
        }))
      }
      if (bk) {
        const mk = bk.reports;
        Lk((() => {
          for (const Gk in mk)(ld[1], yc[ld[51]])(yc[ld[100]], mk, [Gk]) && Gk !== kk && Kk(Gk, mk[Gk])
        }))
      }
      const Bk = bk ? ld[2] : ld[3];
      let Nk = ld[9];
      const Wk = (...mk) => (mk[ld[0]] = ld[1], vk ? ld[11] : (qd(mk[ld[90]] = ld[9], Nk = !Lk((() => {
          mk[ld[90]] = hk[kk] !== Kk
        }))), mk[ld[90]])),
        Vk = qk(((...mk) => {
          mk[ld[0]] = ld[1];
          const Gk = (ld[1], yc.Y)(hk, kk);
          return (Gk === ld[13] || Gk === void ld[1] ? void ld[1] : Gk.configurable) !== ld[9] || typeof Gk[ld[113]] !== ld[88] + ld[89] || Tk !== Bk
        })),
        zk = {},
        Ak = () => {
          try {
            return navigator[ld[108] + "tSub"]
          } catch {
            return zk
          }
        },
        yk = Ak(),
        Fk = Gk,
        fk = Fk === ld[13] ? ((...kk) => {
          kk[ld[0]] = ld[1];
          const mk = ld[36];
          qd(kk[ld[4]] = ld[9], kk[ld[3]] = mk - ld[3]);
          const Gk = TextDecoder[ld[91] + ld[92]][ld[93]],
            Qk = function() {
              kk[ld[3]]++, kk[ld[3]] === mk && (Zd((() => nk(ld[9], ld[11]))) && (kk[ld[4]] = ld[11]), kk[ld[3]] = ld[1]);
              for (var Qk = arguments[ld[0]], hk = new Array(Qk), ck = ld[1]; ck < Qk; ck++) hk[ck] = arguments[ck];
              return (ld[1], yc[ld[51]])(Gk, this, hk)
            };
          return Lk((() => {
            TextDecoder[ld[91] + ld[92]][ld[93]] = Qk
          })), () => kk[ld[4]] ? ld[2] : Md((() => TextDecoder[ld[91] + ld[92]][ld[93]] !== Qk ? ld[67] : ld[1]))
        })() : () => Md((() => Fk[ld[106] + ld[107]]())),
        rk = (ld[1], XG[ld[97]])(),
        sk = (ld[1], yc[ld[41]])(ld[13]),
        km = (ld[1], yc[ld[41]])(ld[13]);
      let mm = ld[1],
        Gm = ld[1],
        Qm = ld[1];
      const hm = (ld[1], yc[ld[41]])(ld[13]),
        cm = (ld[1], yc[ld[41]])(ld[13]);
      let xm = ld[13],
        Hm = (ld[1], yc[ld[41]])(ld[13]);
      const Jm = (...kk) => {
          qd(kk[ld[0]] = ld[2], sk[mm] = kk[ld[1]], km[mm] = kk[ld[3]], mm++)
        },
        dm = (...kk) => (qd(kk[ld[0]] = ld[3], kk[ld[94]] = ld[7]), (kk[ld[94]] = (km[kk[ld[1]]] ? cm : hm)[sk[kk[ld[1]]]]) !== ld[13] && kk[ld[94]] !== void ld[1] ? kk[ld[94]] : -ld[3]),
        Zm = (ld[1], yc[ld[14]])("d2lvNjQz"),
        jm = (ld[1], yc[ld[14]])("amtsa2plZndu"),
        Mm = [
          [(ld[1], yc[ld[14]])("aW9qZndlODNq"), "2"],
          [(ld[1], yc[ld[14]])("a3Bq"), "4"],
          [(ld[1], yc[ld[14]])("dXJocmZm"), "5"]
        ],
        nm = [
          [(ld[1], yc[ld[14]])(ld[96] + ld[95]), ld[124]],
          [(ld[1], yc[ld[14]])(ld[96] + "w="), ld[97]]
        ],
        em = (ld[1], yc[ld[14]])("eTR5bnM="),
        Xm = (ld[1], yc[ld[14]])("aHRleWpldA=="),
        Um = (ld[1], yc[ld[14]])("c2RmbGpneGxmY2pr"),
        gm = [
          [(ld[1], yc[ld[14]])("a3NhZmR1"), ld[99]],
          [(ld[1], yc[ld[14]])("ZGZnYWFzZGFz"), ld[102]],
          [Um, ld[98]],
          [(ld[1], yc[ld[14]])("bGFzZWRraGFz"), "u"],
          [(ld[1], yc[ld[14]])("cW16ZjhrM24="), ld[12]]
        ],
        lm = [
          [em, ld[114]],
          [Xm, ld[51]],
          [(ld[1], yc[ld[14]])("bmI3ZnEy"), ld[4]]
        ],
        pm = (ld[1], yc[ld[14]])("bGtxM20="),
        qm = (ld[1], yc[ld[14]])("bWtxN3" + ld[95]),
        Cm = ["mk:tw", "mk:jf"],
        om = ((...kk) => {
          kk[ld[0]] = ld[1];
          try {
            return kk[ld[12]] = ld[7], (kk[ld[12]] = hk[(ld[1], yc[ld[14]])("V2ViU29ja2V0")]) === ld[13] || kk[ld[12]] === void ld[1] ? void ld[1] : kk[ld[12]][ld[91] + ld[92]]
          } catch {
            return ld[7]
          }
        })(),
        Rm = ["send", "close", "addEventListener", "removeEventListener", ld[104] + ld[103] + ld[98]],
        Pm = ["onmessage", "onopen", "onclose", "onerro" + ld[99]];
      let Lm = ld[9];
      const im = (...kk) => {
          kk[ld[0]] = ld[1];
          const Gk = mk();
          Gk === ld[13] || Lm || (Lm = qk((() => {
            if (om !== ld[7] && (ld[1], yc._)(Gk) !== om) return ld[11];
            for (let kk = ld[1]; kk < Rm[ld[0]]; kk++)
              if ((ld[1], yc[ld[51]])(yc[ld[100]], Gk, [Rm[kk]])) return ld[11];
            for (let kk = ld[1]; kk < Pm[ld[0]]; kk++)
              if (Gk[Pm[kk]] !== ld[13] && Gk[Pm[kk]] !== ld[7]) return ld[11];
            return ld[9]
          })))
        },
        Im = (ld[1], yc[ld[14]])("RXZlbnQ=");
      let Tm = xQ[ld[101]][ld[117]],
        Sm = ld[1];
      const um = () => Sm++ === ld[26] ? (Sm = ld[1], nk(ld[9]) ? xQ[ld[51]].CheckFuncHit : ld[1]) : ld[1],
        Dm = (ld[1], yc[ld[41]])(ld[13]),
        am = Qk[ld[0]];
      for (let Jk = ld[1]; Jk < am; Jk++) {
        const kk = (ld[1], yc[ld[51]])(yc.rb, Qk, [Jk]);
        Dm[Jk] = kk >= 99 && kk <= 122 ? kk : ld[1]
      }
      const wm = (...kk) => {
          return kk[ld[0]] = ld[2], typeof kk[ld[1]] === ld[88] + ld[89] && (ld[1], yc[ld[51]])(yc.eb, kk[ld[3]], [(mk = kk[ld[1]], (0, yc.q)(yc.K, mk, []))]) !== ld[13];
          var mk
        },
        Em = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Ym = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Om = [
          [Xd["Dispat" + ld[103] + ld[98]], () => !wm(EventTarget[ld[91] + ld[92]][ld[104] + ld[103] + ld[98]], Em)],
          [Xd.PerformanceNow, () => !wm(performance[ld[105]], Ym)],
          [Xd["DateNo" + ld[84]], () => !wm(Date[ld[105]], Ym)]
        ],
        Km = (ld[1], yc[ld[41]])(ld[13]);
      let bm = ld[1];
      const tm = (ld[1], yc[ld[41]])(ld[13]),
        Bm = {
          stackCheck: () => {
            let kk = ld[13];
            const mk = Zd((() => (kk = Mk(ld[11]), kk !== ld[13])));
            var Gk, Qk;
            return kk !== ld[13] && ek === ld[13] && (Gk = kk[ld[32]], Qk = kk[ld[33]], ek = UJ(rJ(Gk, Qk))), mk
          },
          [ld[106] + ld[107]]: (...kk) => {
            kk[ld[0]] = ld[1];
            const mk = fk();
            if (mk === ld[2]) return ld[2];
            if (Ik[Zm]) return ld[5];
            const Gk = Md((() => hk[jm] ? ld[34] : ld[1]));
            return Gk !== ld[1] ? Gk === ld[34] ? ld[34] : ld[1] : mk === jd ? ld[1] : mk === ld[67] ? ld[67] : (Rk(), Qk = Function[ld[91] + ld[92]], ck = ld[112], xk = (...kk) => (kk[ld[0]] = ld[3], kk[ld[1]].writable !== ld[11]), Zd((() => {
              const kk = Object.getOwnPropertyDescriptor(Qk, ck);
              return void 0 !== kk && xk(kk)
            })) ? ld[75] : ld[1]);
            var Qk, ck, xk
          },
          indexPassReplaced: Wk,
          [ld[108] + "tSubChanged"]: (...kk) => {
            if (kk[ld[0]] = ld[1], yk === zk || Nk) return ld[9];
            const mk = Ak();
            return mk !== zk && mk !== yk
          },
          held: (...kk) => {
            qd(kk[ld[0]] = ld[1], kk[ld[12]] = am);
            for (let mk = ld[1]; mk < Om[ld[0]] + bm; mk++) {
              const Gk = mk < Om[ld[0]] ? Om[mk] : Km[mk - Om[ld[0]]];
              Gk[ld[1]] < kk[ld[12]] && qk(Gk[ld[3]]) && (kk[ld[12]] = Gk[ld[1]])
            }
            return kk[ld[12]] < am ? Dm[kk[ld[12]]] : ld[1]
          },
          CH: () => rk ? XG[ld[41]] : ld[58],
          [ld[109] + ld[110] + "Subs"]: (...kk) => {
            kk[ld[0]] = ld[1];
            const mk = Jk.l.jU[ld[109] + ld[110]];
            return typeof mk === ld[111] && mk > ld[1] ? mk > ld[81] ? ld[81] : mk : ld[1]
          },
          ["getCom" + ld[123]]: () => {
            var kk;
            mm = ld[1];
            for (let Gk = ld[1]; Gk < Dk; Gk++) Jm(uk[Gk], ld[11]);
            for (let Gk = ld[1]; Gk < Mm[ld[0]]; Gk++) Ik[Mm[Gk][ld[1]]] && Jm(Mm[Gk][ld[3]], ld[11]);
            const mk = Md((() => dd(atob[ld[112]](), Zk) ? ld[1] : ld[3]));
            mk === ld[3] && Jm("g", ld[11]), Rk();
            const Qk = mk === jd ? jd : Md(((...kk) => {
              kk[ld[0]] = ld[1];
              const mk = Object.getOwnPropertyDescriptor(window, "atob");
              return mk === ld[7] ? jd : mk[ld[113]] !== ld[7] ? ld[3] : ld[1]
            }));
            Qk === ld[3] && Jm(ld[27], ld[11]);
            const hk = Qk === jd;
            for (let Gk = ld[1]; Gk < nm[ld[0]] && !hk; Gk++) Ik[nm[Gk][ld[1]]] && Jm(nm[Gk][ld[3]], ld[11]);
            const ck = mm > Dk;
            let xk = ld[13];
            Dk === ld[1] && (wk > ld[1] ? xk = ak[ld[1]] : Ok ? xk = "fp" : ck || (xk = Ik[em] ? ld[114] : Ik[Xm] ? ld[51] : ld[13]));
            for (let Gk = ld[1]; Gk < gm[ld[0]] && !hk; Gk++) Ik[gm[Gk][ld[1]]] && Jm(gm[Gk][ld[3]], ld[11]);
            const Hk = mm,
              Jk = (ld[1], vJ[ld[8]])(),
              dk = Jk !== ld[13] && (ld[1], fm.i)(Jk);
            dk && !hk && Jm(Jk, ld[9]), Vk && Jm("ix", ld[9]), Sk && Jm("il", ld[9]);
            for (let Gk = ld[1]; Gk < wk; Gk++) Jm(ak[Gk], ld[11]);
            for (let Gk = ld[1]; Gk < lm[ld[0]]; Gk++) Ik[lm[Gk][ld[1]]] && Jm(lm[Gk][ld[3]], ld[11]);
            Ik[pm] && Jm("mk:lk", ld[11]);
            const Mk = ((...kk) => {
              kk[ld[0]] = ld[3];
              for (let mk = ld[1]; mk < Cm[ld[0]]; mk++)
                if (kk[ld[1]] === Cm[mk]) return Cm[mk];
              return ld[13]
            })(Ik[qm]);
            if (Mk !== ld[13] && Jm(Mk, ld[11]), Gk !== ld[13] && Pk(Gk.emitReplaced) === ld[11] && Jm("mk:em", ld[11]), Lm && Jm("3s", ld[9]), yc.gb && Jm("3b", ld[9]), Rk(), Ck && Jm("3d", ld[9]), hk && Jm("3g", ld[9]), Jk === ld[13] || dk || Jm(Jk, ld[9]), ek !== ld[13] && Jm(ek, ld[9]), pk === ld[13] && Gk !== ld[13]) {
              const kk = Pk(Gk[ld[106] + "mMeshHitStack"]);
              typeof kk === ld[21] && (pk = fJ(kk, jk, jk[ld[0]] - ld[3]))
            }
            pk !== ld[13] && Jm(pk, ld[9]), Xk === ld[13] && XG[ld[83]] !== ld[13] && qd(Xk = Gd(XG[ld[83]]), Uk = Qd(XG[ld[83]], Pk((() => XG[ld[24]] === ld[13] ? ld[13] : (ld[1], yc[ld[115]])(XG[ld[24]]))))), Xk !== ld[13] && Jm(Xk, ld[9]), Uk !== ld[13] && Jm(Uk, ld[9]), gk === ld[13] && typeof XG[ld[98]] === ld[21] && qd(gk = xd(XG[ld[98]]), lk = Hd(XG[ld[98]], Pk((() => XG[ld[99]] === ld[13] ? ld[13] : (ld[1], yc[ld[115]])(XG[ld[99]]))))), gk !== ld[13] && Jm(gk, ld[9]), lk !== ld[13] && Jm(lk, ld[9]);
            const nk = function(kk, mk) {
              if (null === kk) return null;
              let Gk = "";
              for (let Qk = SJ(kk, "://") + 3; Qk < kk.length && "/" !== kk[Qk]; Qk++) Gk += kk[Qk];
              return PJ(Gk, mk)
            }(XG[ld[116]], XG.n);
            if (nk !== ld[13] && Jm(nk, ld[9]), mm === ld[1]) return ld[13];
            if (xk === ld[13] && km[ld[1]] && !JJ(sk[ld[1]]))
              for (let Gk = ld[3]; Gk < Hk; Gk++)
                if (km[Gk] && JJ(sk[Gk])) {
                  const kk = sk[Gk];
                  for (let mk = Gk; mk > ld[1]; mk--) qd(sk[mk] = sk[mk - ld[3]], km[mk] = km[mk - ld[3]]);
                  qd(sk[ld[1]] = kk, km[ld[1]] = ld[11]);
                  break
                } let qk = ld[1],
              Lk = xk === ld[13] ? ld[1] : Hk;
            if (Lk > ld[1] && Jk !== ld[13] && dk && !hk) {
              for (let kk = Lk; kk > ld[1]; kk--) qd(sk[kk] = sk[kk - ld[3]], km[kk] = km[kk - ld[3]]);
              qd(sk[ld[1]] = Jk, km[ld[1]] = ld[9], qk = ld[3], Lk++)
            }
            let ik = ld[1];
            if (Gm++ % ld[2] === ld[3])
              for (let Gk = ld[3]; Gk < mm; Gk++) dm(Gk) < dm(ik) && (ik = Gk);
            const Tk = sk[ik];
            (km[ik] ? cm : hm)[Tk] = Qm++;
            const vk = ik >= qk && ik < Lk;
            if (!km[ik] || Tk === xk || ik === ld[1] && !vk) return Tk === ld[98] ? function(kk) {
              let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof kk) return "t";
              const Gk = XJ(kk, 0);
              if (null === Gk || kk.length - Gk.where > 200) return "t";
              let Qk = "";
              for (let dk = Gk.where; dk < kk.length; dk++) Qk += kk[dk];
              if (!ZJ(Qk)) return "t";
              let hk = 2;
              for (let dk = 0; dk < kk.length;) {
                const mk = jJ(kk, dk);
                hk += MJ(kk, dk, mk), dk += mk
              }
              if (hk <= mk) return `t ${kk}`;
              const ck = dJ(kk),
                xk = mk - 2 - (kk.length - ck);
              if (xk < Gk.where) return "t";
              const Hk = nJ(kk, ck, xk);
              let Jk = "t ";
              for (let dk = 0; dk < Hk; dk++) Jk += kk[dk];
              for (let dk = ck; dk < kk.length; dk++) Jk += kk[dk];
              return Jk
            }(Ik[Um], 62) : Tk;
            const Ek = (kk = xk) !== ld[13] && kk !== void ld[1] ? kk : sk[ld[1]];
            return Ek !== xm && qd(xm = Ek, Hm = (ld[1], yc[ld[41]])(ld[13])), Hm[Tk] ??= (Yk = Tk, `~${function(kk){return kk.length<2?kk:":"===kk[1]?kk[0]:kk[0]+kk[1]}(Ek)}~${Yk}`);
            var Yk
          }
        };
      let Nm = xQ[ld[101]][ld[117]];
      const Wm = () => Tm !== xQ[ld[101]][ld[117]] ? Tm : Nm;
      let Vm = ld[1],
        zm = ld[2],
        Am = ld[1],
        ym = ld[1];
      return {
        checks: Bm,
        checkEvent: (...kk) => {
          kk[ld[0]] = ld[3];
          try {
            const mk = hk[Im];
            if (typeof mk === ld[88] + ld[89] && !(kk[ld[1]] instanceof mk) && !(ld[1], yc.O)(kk[ld[1]])) return Tm = xQ[ld[101]].NotEvent, ld[1];
            if (kk[ld[1]].isTrusted === ld[9]) return ld[1];
            let Gk = ld[1];
            for (const Qk in kk[ld[1]]) Gk++;
            return Gk < ld[77] ? (Tm = xQ[ld[101]]["FewPropertie" + ld[102]], ld[1]) : um()
          } catch {}
          return ld[1]
        },
        checkPadCall: () => {
          try {
            return um()
          } catch {
            return ld[1]
          }
        },
        usedProp: Wm,
        watchHeld: (...kk) => {
          qd(kk[ld[0]] = ld[2], kk[ld[2]] = ld[7]);
          const mk = Lk((() => {
              kk[ld[2]] = kk[ld[3]]()
            })),
            Gk = kk[ld[1]] in tm ? tm[kk[ld[1]]] : tm[kk[ld[1]]] = bm++;
          Km[Gk] = [kk[ld[1]], () => !mk || kk[ld[3]]() !== kk[ld[2]]]
        },
        kM: (...kk) => {
          kk[ld[0]] = ld[1];
          const mk = Wk();
          return (kk => {
            let mk = ld[7],
              Qk = ld[7];
            if (Gk !== ld[13]) {
              const kk = Pk(Gk.Ex),
                hk = "v3" === kk ? ld[5] : "v5" === kk ? ld[26] : "v6" === kk ? ld[67] : ld[2];
              hk !== ld[2] && (zm = hk);
              const ck = Pk(Gk["inbuil" + ld[121] + ld[122]]);
              typeof ck === ld[111] && ck >= ld[1] && ck <= ld[118] && (ck | ld[1]) === ck && (Am = ck), qd(mk = Pk(Gk.reflectApplyHit), Qk = Pk(Gk.definerHit))
            }
            const hk = kk ? ld[65] : "11" === Qk ? ld[118] : "13" === Qk ? ld[119] : mk !== ld[7] && mk !== ld[13] ? ld[2] : "10" === Qk ? ld[77] : "12" === Qk ? ld[18] : ld[1];
            hk !== ld[1] && (ym = hk)
          })(mk), Vm++ % 10 === ld[1] && (im(), Zd((() => !dd(hk[ck][ld[112]][ld[112]](), Zk))) && (Nm = Nm === xQ[ld[101]][ld[120]] ? xQ[ld[101]][ld[120]] : xQ[ld[101]].Fr), Zd((() => !dd(hk[ck][ld[112]](), Zk))) && (Nm = xQ[ld[101]][ld[120]])), {
            flags: mk ? xQ[ld[51]].Butto : ld[1],
            values: [
              [xQ[ld[41]].PhysicsVersion, zm],
              [xQ[ld[41]]["Inbuil" + ld[121] + ld[122]], Am],
              [xQ[ld[41]]["AltCom" + ld[123]], ym],
              [xQ[ld[41]]["ProbeUsedPro" + ld[124]], Wm()]
            ]
          }
        }
      }
    };
    const Cd = "[bloxd-wasm-client]";
    (0, sG.p)(tx.G);
    const od = "bloxdWasmDownloadFailed",
      Rd = qQ.e,
      Pd = "boot",
      Ld = "playSources",
      Id = "wasmBuild",
      Td = "bloxd-wasm-playable-legacy",
      vd = 1048576,
      Sd = 8 * vd,
      ud = 1006,
      Dd = 1e3,
      wd = "You lost connection to the server.",
      Ed = "general:lostConnection",
      Yd = 1048576,
      Od = 5e3,
      Kd = 100,
      bd = [2e3, 1e4, 3e4],
      td = 3e4,
      Bd = 1500;
    let Nd = null,
      Wd = null,
      Vd = !1,
      zd = !1,
      Ad = !1,
      yd = null,
      Fd = null,
      fd = null,
      rd = null,
      sd = null,
      kZ = null,
      mZ = null;
    const GZ = new class {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = kk, this.soundOn = mk, this.now = Gk, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(kk) {
        var mk;
        this.stopped || (null === (mk = this.player) || void 0 === mk || mk.preload(kk))
      }
      endSession() {
        var kk, mk;
        null === (kk = this.player) || void 0 === kk || kk.liftMuffle(), null === (mk = this.player) || void 0 === mk || mk.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var kk;
        null === (kk = this.player) || void 0 === kk || kk.freeSoundsAfterGame()
      }
      load(kk) {
        if (null !== this.player || this.stopped) return;
        this.player = kk, kk.setMaster(this.master, this.soundOn);
        const mk = this.now(),
          Gk = this.local;
        this.local = [];
        for (const hk of Gk)
          if (!(hk.stopped || !hk.loop && mk - hk.at >= 300)) try {
            this.start(hk, kk, mk)
          } catch (Qk) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Qk)
          }
      }
      start(kk, mk, Gk) {
        const {
          name: Qk,
          pos: hk,
          ear: ck,
          maxHearDist: xk,
          refDistance: Hk,
          loop: Jk,
          fade: dk
        } = kk, Zk = mk.playGame(Qk, GQ(kk, Gk), hk, ck, xk, Hk, Jk);
        if (kk.sound = Zk, 1 !== kk.rate && Zk.rate(kk.rate), null !== kk.panner && Zk.setPannerAttr(kk.panner), null !== kk.moved && Zk.setPosition(kk.moved), null !== kk.muffle && Zk.setMuffle(kk.muffle), null !== dk && Gk - dk.at < dk.ms) {
          const mk = mQ(this.master);
          mk > 0 ? Zk.fade(0, kk.volume * mk, dk.at + dk.ms - Gk) : Zk.setRelativeVolume(kk.volume)
        }
      }
      onAudioEvent(kk, mk, Gk, Qk) {
        var hk, ck;
        return null === (hk = null === (ck = this.player) || void 0 === ck ? void 0 : ck.onAudioEvent(kk, mk, Gk, Qk)) || void 0 === hk || hk
      }
      applyListener(kk) {
        var mk;
        null === (mk = this.player) || void 0 === mk || mk.applyListener(kk)
      }
      playGame(kk, mk, Gk, Qk, hk, ck, xk) {
        if (this.stopped) return kQ.b;
        if (this.player) return this.player.playGame(kk, mk, Gk, Qk, hk, ck, xk);
        const Hk = this.now();
        this.local = this.local.filter((kk => !kk.stopped && (kk.loop || Hk - kk.at < 300)));
        const Jk = {
          name: kk,
          volume: mQ(mk),
          fade: null,
          pos: Gk && [Gk[0], Gk[1], Gk[2]],
          ear: Qk && [Qk[0], Qk[1], Qk[2]],
          maxHearDist: hk,
          refDistance: ck,
          loop: xk,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Hk,
          stopped: !1,
          sound: null
        };
        this.local.push(Jk);
        const dk = {
          stop: () => {
            var kk;
            return Jk.stopped = !0, null === (kk = Jk.sound) || void 0 === kk || kk.stop(), dk
          },
          fade: (kk, mk, Gk) => {
            if (Jk.sound) return Jk.sound.fade(kk, mk, Gk), dk;
            const Qk = mQ(this.master),
              hk = mQ(Qk > 0 ? mk / Qk : mk > 0 ? Jk.volume : 0),
              ck = this.now(),
              xk = GQ(Jk, ck);
            return Jk.volume = hk, Jk.fade = Gk > 0 && xk !== hk ? {
              from: xk,
              at: ck,
              ms: Gk
            } : null, dk
          },
          rate: kk => (Jk.sound ? Jk.sound.rate(kk) : Jk.rate = kk, dk),
          getVolume: () => Jk.sound ? Jk.sound.getVolume() : Jk.volume * mQ(this.master),
          getRelativeVolume: () => Jk.sound ? Jk.sound.getRelativeVolume() : Jk.volume,
          setRelativeVolume: kk => (Jk.sound ? Jk.sound.setRelativeVolume(kk) : (Jk.volume = mQ(kk), Jk.fade = null), dk),
          setPannerAttr: kk => (Jk.sound ? Jk.sound.setPannerAttr(kk) : Jk.panner = {
            ...kk
          }, dk),
          setPosition: kk => (Jk.sound ? Jk.sound.setPosition(kk) : Jk.moved = [kk[0], kk[1], kk[2]], dk),
          setMuffle: kk => (Jk.sound ? Jk.sound.setMuffle(kk) : Jk.muffle = kk, dk)
        };
        return dk
      }
      setMaster(kk, mk) {
        var Gk;
        this.master = kk, this.soundOn = mk, null === (Gk = this.player) || void 0 === Gk || Gk.setMaster(kk, mk)
      }
      stop() {
        var kk;
        this.stopped = !0, null === (kk = this.player) || void 0 === kk || kk.stopAll();
        for (const mk of this.local) mk.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, UG.b)(), !0);
    let QZ = {
        wasm: "unknown",
        client: String(Bm.c)
      },
      hZ = null,
      cZ = !1,
      xZ = () => {};

    function HZ() {
      return new Promise((kk => {
        xZ = mk => {
          cZ = !0, kk(mk)
        }
      }))
    }
    let JZ = HZ(),
      dZ = () => {};
    const ZZ = new Promise((kk => {
      dZ = kk
    }));
    let jZ, MZ = null,
      nZ = null,
      eZ = null,
      XZ = null;
    const UZ = function(kk) {
      let {
        load: mk,
        coreReady: Gk,
        prestartWorldgen: Qk,
        markLoaded: hk
      } = kk;
      const ck = new Set,
        xk = function(kk, Gk) {
          let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return mk(kk).then((() => {
            Qk() && hk({
              atMs: performance.now(),
              by: Gk
            })
          }))
        };
      return {
        ahead: (kk, mk) => {
          const hk = xk(kk, "ahead", mk);
          ck.add(hk), hk.catch((() => {})).finally((() => {
            ck.delete(hk)
          })), Gk().then((Gk => {
            null !== Gk && mk() && Qk(kk)
          }))
        },
        forJoin: kk => {
          const mk = xk(kk, "join");
          return 0 === ck.size ? mk : mk.catch((() => xk(kk, "join")))
        }
      }
    }({
      load: kk => (0, mm.m)(GZ, kk),
      coreReady: () => JZ,
      prestartWorldgen: gZ,
      markLoaded: Xk.p
    });

    function gZ(kk) {
      var mk;
      (function(kk) {
        const mk = (0, XQ.Cb)(kk);
        return "greenville" === mk ? !(0, XQ.wb)(kk) : "classic" !== mk ? rH.has(mk) : !(0, Nm.j)(kk) && !sH.has((0, XQ.wb)(kk))
      })(kk) && (null === (mk = eZ) || void 0 === mk || mk.prestart())
    }
    let lZ = null,
      pZ = null,
      qZ = null,
      CZ = null,
      oZ = null,
      RZ = null,
      PZ = null,
      LZ = null,
      iZ = null,
      IZ = null,
      TZ = null,
      vZ = null,
      SZ = null,
      uZ = null,
      DZ = null,
      aZ = !1,
      wZ = null,
      EZ = null;
    async function YZ() {
      const kk = EZ;
      if (null !== kk) try {
        var mk, Gk;
        await kk.ensure(null !== (mk = null === (Gk = wZ) || void 0 === Gk ? void 0 : Gk.joinedGlLook()) && void 0 !== mk ? mk : "classic")
      } catch (Qk) {
        throw new mm.e(Qk)
      }
    }
    const OZ = new Set,
      KZ = new Set;

    function bZ(kk) {
      if (!OZ.has(kk)) {
        OZ.add(kk);
        for (const Gk of KZ) try {
          Gk(kk)
        } catch (mk) {
          console.error(`${Cd} a startup listener threw`, mk)
        }
      }
    }

    function tZ(kk) {
      aZ = !0, kk.isStopped || bZ("texturesIn")
    }
    let BZ = 1,
      NZ = -1 / 0;
    const WZ = 1 << 25;
    let VZ = -1 / 0,
      zZ = -1 / 0,
      AZ = -1 / 0,
      yZ = -1 / 0,
      FZ = null,
      fZ = !1,
      rZ = null,
      sZ = !1,
      kj = !1,
      mj = 0,
      Gj = 0,
      Qj = null,
      hj = !1;
    const cj = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let xj = 0,
      Hj = 0,
      Jj = null,
      dj = null,
      Zj = null,
      jj = null;
    const Mj = new WeakMap;
    let nj = null,
      ej = null,
      Xj = !1,
      Uj = null,
      gj = null,
      lj = null,
      pj = null,
      qj = null,
      Cj = null,
      oj = 0;
    const Rj = new Set;
    let Pj = 0,
      Lj = 0,
      ij = 0,
      Ij = null,
      Tj = null,
      vj = null,
      Sj = null,
      uj = -1 / 0,
      Dj = -1 / 0,
      aj = null;
    const wj = new Set;
    let Ej = !1,
      Yj = null;
    const Oj = new Map,
      Kj = new Set;
    let bj = !1,
      tj = null;
    const Bj = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Nj = null,
      Wj = null,
      Vj = !1,
      zj = kk => (kk[0] !== MH.e.Board && kk[0] !== MH.e.Leaderboard || (Vj = !0), [0, 0]),
      Aj = () => {},
      yj = () => {},
      Fj = null,
      fj = null;
    const rj = new class {
      constructor(kk) {
        this.reached = kk, this.next = 1
      }
      observe(kk) {
        if (!(kk < this.next)) {
          for (; this.next <= kk;) this.next *= 2;
          this.reached(kk)
        }
      }
    }((kk => {
      console.warn(`${Cd} chunk cancels from the server this session: ${kk}`)
    }));
    let sj = 1,
      kM = null,
      mM = null,
      GM = null,
      QM = null,
      hM = null,
      cM = null,
      xM = null,
      HM = null,
      JM = null,
      dM = !1,
      ZM = !1,
      jM = 0;
    const MM = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(kk, mk) {
        let {
          activated: Gk,
          joining: Qk,
          joined: hk
        } = mk;
        if (null !== Gk && Gk !== this.join && (this.join = Gk, this.marked = 0), null === this.join || (null === Qk ? !hk : Qk !== this.join)) return 0;
        const ck = kk & ph & ~this.marked;
        return this.marked |= ck, ck
      }
    };
    let nM = null,
      eM = !1,
      XM = null,
      UM = null;
    const gM = new gh.c(new LQ.d),
      lM = new lh.c(new LQ.d, {
        request: kk => requestAnimationFrame(kk),
        cancel: kk => {
          cancelAnimationFrame(kk)
        }
      }, (() => {
        qM && (document.removeEventListener("visibilitychange", Ae), window.removeEventListener("pagehide", ye))
      }));
    let pM = !1,
      qM = !1,
      CM = "",
      oM = null;
    const RM = new class {
      constructor(kk) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !kk
      }
      get watching() {
        return null !== this.game
      }
      joined(kk) {
        this.firstSeen ? kk !== this.game && (this.game = null) : null !== kk && (this.firstSeen = !0, this.game = kk)
      }
      frame(kk, mk) {
        const Gk = this.game;
        return null === Gk ? null : kk === Gk ? (this.game = null, null) : function(kk) {
          const mk = HQ.ab.PlayerBound | HQ.cb.PlayerChunk;
          return (kk & mk) === mk
        }(mk) ? (this.game = null, Gk) : null
      }
    }(qh.i);
    let PM = null,
      LM = !1,
      iM = !1;
    const IM = new class {
        constructor(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VG.l;
          this.Ij = kk, this.hidden = mk, this.countdown = null, this.stuckJoins = 0, this.cM = null, this.restoringShown = !1, this.published = null
        }
        join(kk) {
          this.end(), this.countdown = new VG.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !kk()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var kk;
          null === (kk = this.countdown) || void 0 === kk || kk.stop(), this.countdown = null, this.show(null)
        }
        restoring(kk) {
          this.restoringShown = kk, this.show(this.cM)
        }
        show(kk) {
          this.cM = kk;
          const mk = this.restoringShown ? null : kk;
          mk !== this.published && (this.published = mk, this.Ij(mk))
        }
      }((kk => {
        Jk.l.Ij(Xk.d, kk)
      })),
      TM = new class {
        constructor(kk) {
          this.Ij = kk, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(kk, mk) {
          this.watched.has(kk) || (this.watched.add(kk), kk.addEventListener("webglcontextlost", (() => {
            mk() && this.deviceLost()
          })), kk.addEventListener("webglcontextrestored", (() => {
            mk() && (this.lossPending = !1)
          })))
        }
        frame(kk, mk, Gk) {
          (0, RG.e)(kk) && (this.lossPending = !1);
          const Qk = Gk - this.lastFrameMs;
          this.lastFrameMs = Gk, this.lossPending && mk && (0, RG.k)(kk) ? (null === this.undrawnSinceMs || Qk > 1e3) && (this.undrawnSinceMs = Gk) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Gk - this.undrawnSinceMs >= 2e3)
        }
        hold(kk) {
          this.held = kk, this.show(kk || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(kk) {
          kk !== this.shown && (this.shown = kk, this.Ij(kk))
        }
      }((kk => {
        Jk.l.Ij(Xk.m, kk), IM.restoring(kk)
      })),
      vM = new class {
        constructor(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Ej = kk, this.now = mk, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(kk, mk) {
          this.watched.has(kk) || (this.watched.add(kk), kk.addEventListener("webglcontextlost", (() => {
            mk() && this.contextLost()
          })), kk.addEventListener("webglcontextrestored", (() => {
            mk() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(kk, mk) {
          (0, RG.k)(kk) && mk && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(kk) {
          const mk = this.lastRestore;
          return null !== mk && kk - mk.atMs < 3e4 ? mk : null
        }
        contextRestored() {
          const kk = this.take();
          if (null === kk) this.lastRestore = null;
          else {
            var mk, Gk;
            const Qk = this.unheldRestore(kk.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.firstLostAtMs) && void 0 !== mk ? mk : kk.lostAtMs,
              asked: null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.asked) && void 0 !== Gk && Gk || kk.asked
            };
            const hk = kk.asked ? "restore_context" : "natural";
            this.Ej(`webgl_restored_${hk}_${kk.delay}`, `WebGL2 context restored (${hk}, wasm${(0,iG.g)()})`)
          }
        }
        gaveUp() {
          const kk = this.take();
          if (null !== kk) {
            var mk;
            const Gk = this.unheldRestore(kk.lostAtMs),
              Qk = null === Gk ? kk.delay : (0, LG.l)(this.now() - Gk.firstLostAtMs),
              hk = kk.asked || null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.asked) && void 0 !== mk && mk ? "restore_tried" : "restore_untried";
            this.Ej(`webgl_rejoin_${hk}_${Qk}`, `WebGL2 context not restored: rejoining (wasm${(0,iG.g)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const kk = this.lostAtMs;
          return null === kk ? null : (this.lostAtMs = null, {
            lostAtMs: kk,
            delay: (0, LG.l)(this.now() - kk),
            asked: this.asked
          })
        }
      }(yQ.reportRenderRecovery),
      SM = new class {
        constructor(kk) {
          var mk, Gk, Qk, hk;
          this.deps = kk, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (mk = kk.storage) && void 0 !== mk ? mk : Vk.l, this.now = null !== (Gk = kk.now) && void 0 !== Gk ? Gk : performance.now.bind(performance), this.wallNow = null !== (Qk = kk.wallNow) && void 0 !== Qk ? Qk : Date.now, this.setTimer = null !== (hk = kk.setTimer) && void 0 !== hk ? hk : (kk, mk) => {
            setTimeout(kk, mk)
          }
        }
        watch(kk, mk) {
          this.watched.has(kk) || (this.watched.add(kk), kk.addEventListener("webglcontextlost", (() => {
            mk() && this.lost()
          })), kk.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const kk = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = kk, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = kk, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const kk = this.now(),
            mk = ++this.generation;
          this.setTimer((() => {
            mk === this.generation && this.end("restored", kk)
          }), 3e4)
        }
        reload(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (mk ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void kk();
          this.heldReload = kk, this.deps.hold(!0);
          const Gk = ++this.generation,
            Qk = () => this.lastLostAtMs + pG.d + 5e3,
            hk = () => {
              this.setTimer(ck, Math.max(0, Math.min(5e3, Qk() - this.now())))
            },
            ck = () => {
              Gk === this.generation && (this.deps.probe() ? this.release("cleared_reload", kk) : this.now() >= Qk() ? this.release("gave_up", kk) : hk())
            };
          hk()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const mk = (0, uG.g)(this.storage);
          null !== mk && this.writeMarker(kk ? {
            lostAt: mk.lostAt
          } : {
            ...mk,
            leftAt: this.wallNow()
          })
        }
        release(kk, mk) {
          this.end(kk), mk()
        }
        end(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Gk = this.firstLostAtMs;
          if (this.clear(), null !== Gk) {
            const {
              code: Qk,
              message: hk
            } = (0, uG.m)(kk, mk - Gk);
            this.deps.Ej(Qk, hk)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(uG.e)
        }
        writeMarker(kk) {
          this.storage.setItem(uG.e, kk)
        }
      }({
        Ej: yQ.reportRenderRecovery,
        probe: () => DG("rust_webgl1" === (0, tx.G)()),
        hold: kk => {
          TM.hold(kk)
        }
      });
    let uM = !1,
      DM = !0,
      aM = null,
      wM = null,
      EM = 0,
      YM = !1,
      OM = !1,
      KM = null,
      bM = null,
      tM = null,
      BM = !1,
      NM = null,
      WM = 0;

    function VM() {
      if (null === kM) return null;
      const {
        canvas: kk,
        element: mk,
        backend: Gk
      } = kM, Qk = {
        canvas: mk,
        renderer: rG.e[Gk]
      };
      return kk === mk ? Qk : {
        ...Qk,
        contextEvents: kk,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: kk
      }
    }

    function zM() {
      return fd ??= Promise.all([Gk.e(221), Gk.e(104), Gk.e(119), Gk.e(303), Gk.e(288), Gk.e(203), Gk.e(286), Gk.e(110), Gk.e(285), Gk.e(58), Gk.e(200), Gk.e(345), Gk.e(306), Gk.e(83)]).then((() => Gk(54546))).then((kk => (Fd = kk, Object.assign(globalThis, {
        bloxdPreviewPage: kk.pagePreviews()
      }), kk)), (kk => {
        throw fd = null, kk
      })), fd
    }

    function AM() {
      return yd ??= Gk.e(81).then((() => Gk(55334))).catch((kk => {
        throw yd = null, new mm.e(kk)
      })), yd
    }
    class yM {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(kk) {
        return null !== this.host ? kk(this.host) : zM().then((mk => (this.host ??= new mk.WasmPreviewHost(mk.pagePreviews()), kk(this.host))))
      }
      openMob(kk) {
        return this.open((mk => mk.openMob(kk)))
      }
      openPet(kk) {
        return this.open((mk => mk.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((mk => mk.openMobLineup(kk)))
      }
      openCharacter(kk, mk) {
        return this.open((Gk => Gk.openCharacter(kk, mk)))
      }
    }

    function FM() {
      Ad || (Ad = !0, vx.d.setHost(new yM), (0, sQ.o)(), Rx.f.setFollower(Xe), Object.assign(globalThis, {
        bloxdPreviews: vx.d
      }))
    }

    function fM() {
      zM().then((kk => {
        kk.pagePreviews().prefetch()
      }), (() => {}))
    }

    function rM() {
      let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (zd) return;
      zd = !0, uM = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), DM = !uM, console.info(`${Cd} starting`), uM && !(0, iQ.f)(window.location.pathname) || Ve(), Vd || (Vd = !0, (0, Xk.gb)(new yG(In, En, VM)), (0, nk.p)(new FG), (0, Xk.eb)(new fG((() => performance.now() - NZ))), (0, Xk.W)()), uM && Jk.l.subscribe("appManagerUpdated|gameState", Ln), FM(), (0, yQ.setCrashScreen)(jX), (0, Mx.m)(), (0, XG.o)();
      let mk = null;
      try {
        mk = gd("461r1c0r6xv", (() => {
          var kk, mk;
          return null !== (kk = null === (mk = MZ) || void 0 === mk ? void 0 : mk.ws) && void 0 !== kk ? kk : null
        }), kk, "shiwgmtqye")
      } catch (Qk) {
        console.error(`${Cd} probes`, Qk)
      }
      const Gk = function() {
        const kk = (0, Vc.k)(),
          mk = (0, Vc.g)();
        let Gk = !1;
        return Qk => {
          kk && !Gk && (Gk = !0, (0, yQ.reportStaleBuildReload)(kk, mk, Qk))
        }
      }();
      ge(), uM || function() {
        const kk = function(kk) {
          var mk;
          const Gk = new URLSearchParams(kk),
            Qk = Gk.get("game");
          return Qk ? {
            game: Qk,
            lobby: null !== (mk = Gk.get("lobby")) && void 0 !== mk ? mk : null
          } : null
        }(window.location.search);
        if (kk) return (0, Nm.j)(kk.game) && ge().request(), void Gn(kk.game, kk.lobby);
        const mk = new URLSearchParams(window.location.search).get("ws");
        if (!mk) return;
        JZ.then((kk => {
          kk && async function(kk, mk) {
            try {
              await (0, mm.j)(kk), Uj = tn(new WebSocket(mk)), null !== Uj && Px.c.setGame(null), kn()
            } catch (Qk) {
              console.error(`${Cd} ?ws=${mk} did not attach`, Qk)
            }
          }(kk, mk)
        }))
      }(), KM = mk, sM(mk, Gk)
    }

    function sM(kk, mk) {
      (async function(kk) {
        var mk, Qk, hk, ck, xk, Hk;
        WM > 0 && (Sk = WM, uk = performance.now(), Pk = null, Lk = null, Ik = "previews", Tk = null, vk = !1, (0, yQ.setCrashCoreRecycles)(WM));
        if ("undefined" === typeof WebAssembly) return Qe("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const dk = (0, tx._)();
        let Zk = await (0, tx.S)();
        if (ce(Zk) && (0, GG.c)(xe, Date.now(), GG.b)) {
          const kk = He(Zk, dk),
            mk = await async function(kk) {
              let {
                decline: mk,
                detail: Gk,
                details: Qk
              } = kk;
              console.warn(`${Cd} ${Gk}: waiting for a WebGL context`);
              const hk = performance.now(),
                ck = await Vx({
                  sleep: (kk, mk) => (0, MG.e)(kk, mk).catch((() => {})),
                  repick: async () => {
                    const kk = await (0, tx.bb)();
                    return ce(kk) ? null : {
                      Ue: kk
                    }
                  },
                  showScreen: kk => {
                    const Gk = (0, Em.i)("blockedAfterLoss" === mk ? "graphicsLost" : "noContext");
                    return bm({
                      ...Gk,
                      cancel: uM ? Gk.cancel : null
                    }, kk)
                  }
                }),
                xk = String(Math.round(performance.now() - hk));
              if (null === ck.picked) {
                const kk = ck.gaveUp ? "waited" : "left";
                return (0, yQ.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: ck.tries,
                  detail: `${Gk}; ${kk}`,
                  details: {
                    ...Qk,
                    waitedMs: xk
                  }
                }), ck.gaveUp ? {
                  gaveUp: !0
                } : ((0, om.e)("/"), null)
              }
              const {
                Ue: Hk
              } = ck.picked;
              if (!(0, qQ.I)(Hk)) {
                var Jk;
                const kk = null !== (Jk = null === Hk || void 0 === Hk ? void 0 : Hk.backend) && void 0 !== Jk ? Jk : "none";
                (0, yQ.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: ck.tries,
                  detail: Gk,
                  details: {
                    ...Qk,
                    backend: kk,
                    waitedMs: xk
                  }
                }), null !== Hk && (0, tx.X)(Hk.backend)
              }
              return ck.picked
            }(kk);
          if (null === mk) return null;
          if ("gaveUp" in mk) return (0, yQ.setCrashBackend)("unsupported"), Qe("browser", kk.decline, kk.detail, {
            ...kk.details,
            afterWait: "true"
          }), null;
          Zk = mk.Ue
        }
        const jk = await async function(kk, mk) {
          const Gk = (0, qQ.I)(kk) ? He(kk, mk) : null;
          if (null === Gk || void 0 === Gk || !Gk.retries) return kk;
          console.warn(`${Cd} ${Gk.detail}: picking again in ${he} ms`), await new Promise((kk => {
            setTimeout(kk, he)
          }));
          const Qk = await (0, tx.bb)();
          if (!(0, qQ.I)(Qk)) {
            var hk;
            (0, yQ.reportNoBackendRetry)("reprobed", Gk.decline, Gk.detail, {
              ...Gk.details,
              backend: null !== (hk = null === Qk || void 0 === Qk ? void 0 : Qk.backend) && void 0 !== hk ? hk : "none"
            }), null !== Qk && (0, tx.X)(Qk.backend)
          }
          return Qk
        }(Zk, dk);
        if ((0, yQ.setCrashBackend)((0, qQ.I)(jk) ? "unsupported" : null !== (mk = null === jk || void 0 === jk ? void 0 : jk.backend) && void 0 !== mk ? mk : "none"), (0, qQ.I)(jk)) return function(kk) {
          let {
            decline: mk,
            detail: Gk,
            details: Qk,
            retries: hk
          } = kk;
          if (hk && (0, mG.k)()) return (0, yQ.reportNoBackendRetry)("reload", mk, Gk, Qk), void Ze(`${Gk}, again after ${he} ms`);
          Qe("browser", mk, Gk, hk ? {
            ...Qk,
            afterReload: String(mG.v)
          } : Qk)
        }(He(jk, dk)), null;
        if ((0, Ah.u)("render")) try {
          const {
            startRenderDebug: kk
          } = await Promise.all([Gk.e(104), Gk.e(65)]).then((() => Gk(7562)));
          kk(jk)
        } catch (Bm) {
          console.warn("The render debug topic didn't load", Bm)
        }
        if ((0, Ah.u)("renderlite")) try {
          const {
            startRenderLite: kk
          } = await Promise.all([Gk.e(343), Gk.e(66)]).then((() => Gk(55346)));
          QM = kk(jk)
        } catch (Bm) {
          console.warn("The renderlite debug topic didn't load", Bm)
        }
        if ((0, Ah.u)("stall")) try {
          const {
            startStallDebug: kk
          } = await Gk.e(75).then((() => Gk(55353)));
          hM = kk()
        } catch (Bm) {
          console.warn("The stall debug topic didn't load", Bm)
        }
        if ((0, Ah.u)("spawn")) try {
          const {
            SpawnDebug: kk
          } = await Gk.e(74).then((() => Gk(55357)));
          cM = new kk({
            position: kk => {
              const mk = (0, mm.i)();
              return !(null === mk || void 0 === mk || !mk.isCoreRunning) && mk.api.readPosition(mk.api.localId, kk)
            },
            chunkLoaded: (kk, mk, Gk) => {
              var Qk, hk;
              return null !== (Qk = null === (hk = (0, mm.i)()) || void 0 === hk ? void 0 : hk.chunks.isLoaded(kk, mk, Gk)) && void 0 !== Qk && Qk
            }
          })
        } catch (Bm) {
          console.warn("The spawn debug topic didn't load", Bm)
        }
        if ((0, Ah.u)("playercount")) try {
          const {
            startPlayerCountDebug: kk
          } = await Promise.all([Gk.e(344), Gk.e(64)]).then((() => Gk(55363)));
          kk()
        } catch (Bm) {
          console.warn("The playercount debug topic didn't load", Bm)
        }
        if ((0, Ah.u)("renderprobe")) try {
          const {
            startRenderProbe: kk
          } = await Gk.e(67).then((() => Gk(55370)));
          kk(jk)
        } catch (Bm) {
          console.warn("The renderprobe debug topic didn't load", Bm)
        }
        if ("webgl" === (null === jk || void 0 === jk ? void 0 : jk.backend) && uM && "address" !== mG.p.reason) {
          const kk = (0, Bc.d)(jk);
          null !== kk && (0, QG.f)(kk)
        }
        const Mk = null !== (Qk = null === jk || void 0 === jk ? void 0 : jk.backend) && void 0 !== Qk ? Qk : null;
        Bj.adapter = null !== (hk = null === jk || void 0 === jk ? void 0 : jk.adapter) && void 0 !== hk ? hk : null, Bj.boundAtMs = null, FZ = null, Bj.indirectHangs = null, Bj.restoresSkipped = null;
        const nk = !(0, qQ.ac)();
        Nj = kk => {
          Te(kk, xQ.pd.WEBGPU, vG.c.losses, xQ.pd.LOST, nk, Mk)
        }, null === jk || (0, qQ.X)(jk.reason) || console.info(`${Cd} drawing with ${jk.backend}: ${jk.reason}`);
        const ek = (0, tx.F)();
        ak("previews"), dZ(!0), (0, mm.s)((kk => {
          try {
            null !== Mk && (Fj = kk.startSkyFeed, ne(), function(kk) {
              var mk, Gk;
              zj = kk.rasterText, lj = kk.setTextLocalPlayer, kk.setTextLocalPlayer(null !== (mk = null === (Gk = gj) || void 0 === Gk ? void 0 : Gk.info.playerDbId) && void 0 !== mk ? mk : null), Aj = kk.drainTextRerasters, yj = kk.loadTextIcons, kk.warmText((() => dM)), kk.textChanged(Vj), dM && setTimeout(yj, 0)
            }(kk), fj = kk.startShellAnalytics, Re())
          } finally {
            OM || (xM = kk.followMenuPrefs({
              setSoundPrefs: On,
              setEnvPrefs: Kn,
              setUiPrefs: Yn,
              setLookPrefs: bn
            }), HM = kk.watchTouchWalkKeys(mm.i))
          }
        })), (0, mm.k)(GZ).catch((kk => {
          console.warn(`${Cd} the game code did not load: a join asks again`, kk)
        }));
        const Uk = (0, tx.n)(jk);
        Uk.catch((() => {}));
        const gk = "webgl" === Mk ? (0, xH.h)() : null;
        null !== gk && (0, xH.d)(gk).catch((kk => {
          console.warn(`${Cd} WebGL2's ${gk} look did not download: a join asks again`, kk)
        }));
        let lk, pk;
        const qk = (0, Hh.c)();
        "loading" === (0, Vm.t)() && (Ek(), ak("load"));
        try {
          const kk = null === Mk ? null : await (await zM()).pagePreviews().beginSession();
          lk = function(kk) {
              const mk = null !== kk && void 0 !== kk ? kk : document.createElement("canvas");
              mk.id = "wasm-game-canvas", (0, sx.o)();
              const Gk = (0, AG.g)(),
                Qk = (0, AG.h)(Gk);
              mk.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, rx.e)(mk, Qk), (0, AG.e)(mk, Gk), mk.width = Qk.bufferWidth, mk.height = Qk.bufferHeight;
              const hk = document.createElement("div");
              return hk.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", hk.append(mk), Tn(hk, DM), aM = hk, document.body.append(hk), mk
            }(kk), pk = cc(lk, qk, "webgl" === Mk, null === kk && null === (0, tx.L)()), wM = {
              surface: pk,
              backend: Mk
            }, vM.watch(pk, cX), SM.watch(pk, cX),
            function(kk) {
              if (UX.has(kk)) return;
              UX.add(kk), kk.addEventListener("webglcontextlost", (() => {
                var mk;
                if (!XX(kk)) return;
                const Gk = null !== jj && kX(),
                  Qk = null === (mk = window.bloxdRenderDebug) || void 0 === mk ? void 0 : mk.vaos;
                setTimeout((() => {
                  var kk, mk, hk, ck, xk;
                  null === (kk = QM) || void 0 === kk || kk.glContextLost(Gk, Qk, null !== (mk = null !== (hk = !1 === (null === (ck = rd) || void 0 === ck ? void 0 : ck.isStopped) ? rd.addDistanceInUse() : null) && void 0 !== hk ? hk : null === (xk = eX()) || void 0 === xk ? void 0 : xk.horizontal) && void 0 !== mk ? mk : null)
                }), 0)
              }))
            }(pk);
          const mk = pk;
          TM.watch(pk, (() => XX(mk)))
        } catch (Nm) {
          return Kk("fetch"), await uX({
            site: Id,
            error: Nm
          }, (() => {
            (0, yQ.showUnsupported)((0, Em.o)("fetch"), fH.i.fetch, `the previews did not load: ${String(Nm)}`)
          })), null
        }
        let Ck;
        Ek(), ak("loading" === (0, Vm.t)() ? "load" : "build");
        try {
          Ck = await Uk
        } catch (Nm) {
          return Kk("fetch"), await uX({
            site: Id,
            error: Nm
          }, (() => {
            (0, yQ.showUnsupported)((0, Em.o)("fetch"), fH.i.fetch, `the ${null!==Mk&&void 0!==Mk?Mk:"client"} build did not load: ${String(Nm)}`)
          })), null
        }
        const Rk = (0, tx.h)(),
          ik = !Rk && !0 !== Vk.l.getItem(od),
          Dk = !Rk && "loading" === (0, Vm.t)();
        ak("load"), await (0, Bx.d)(Ck, {
          reloadFailedDownload: ik
        }), Dk && !(0, Vm.M)() && await (0, Bx.d)(Ck, {
          reloadFailedDownload: ik
        });
        let Yk = !1,
          Ok = !1;
        const bk = (0, Vm.n)();
        if (!(0, Vm.M)() && ("compile" === bk || "instantiate" === bk) && (0, Vm.G)()) {
          const kk = (0, Vm.e)();
          console.warn(`${Cd} the wasm client did not ${bk} here (${kk}): loading it again`);
          const mk = await async function(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nx,
              Gk = !1,
              Qk = 0;
            for (const hk of mk) {
              if (!kk.retryable()) break;
              if (kk.outOfMemory() && (Gk = !0, "spent" === kk.stepDownMemory())) return {
                recovered: !1,
                tries: Qk,
                outOfMemory: Gk,
                spent: !0
              };
              if (await kk.sleep(hk), Qk++, await kk.retry()) return {
                recovered: !0,
                tries: Qk,
                outOfMemory: Gk,
                spent: !1
              }
            }
            return Gk ||= kk.outOfMemory(), {
              recovered: !1,
              tries: Qk,
              outOfMemory: Gk,
              spent: !1
            }
          }({
            sleep: kk => (0, MG.e)(kk),
            outOfMemory: () => (0, dQ.e)((0, Vm.k)()),
            retryable: Vm.G,
            stepDownMemory: () => "instantiate" !== (0, Vm.n)() || !je() || (0, WQ.s)() ? "none" : "halve" === (0, WQ.o)() ? "halved" : "spent",
            retry: Bx.f
          });
          Yk = mk.outOfMemory, Ok = mk.spent;
          const {
            tries: Gk,
            recovered: Qk
          } = mk, hk = Qk ? kk : (0, Vm.e)();
          (0, yQ.reportLoadRecovery)({
            step: "load",
            stage: bk,
            oom: Yk,
            outcome: Qk ? "recovered" : "gaveUp",
            tries: Gk,
            detail: hk
          })
        }
        Pk ??= performance.now();
        const tk = QZ;
        if (!(0, Vm.M)()) {
          (0, Vm.I)() && "compile" !== bk && "instantiate" !== bk && Vk.l.setItem(od, !0);
          const kk = (0, Vm.n)();
          if (Kk("instantiate" === kk || null === kk ? `instantiate_${wk((0,Vm.k)())}` : kk), "call" === kk) ZX({
            site: PQ.x,
            error: (0, Vm.k)(),
            header: null
          }, tk);
          else {
            const mk = null !== kk && void 0 !== kk ? kk : "instantiate",
              Gk = () => {
                (0, yQ.showUnsupported)((0, Em.o)(mk), fH.i[mk], (0, Vm.e)())
              },
              Qk = "compile" === bk || "instantiate" === bk ? bk : kk;
            if ("compile" === Qk || "instantiate" === Qk) {
              const kk = Yk || (0, dQ.e)((0, Vm.k)());
              if (uM && (kk && je() ? !Ok && "spent" !== (0, WQ.o)(Date.now(), !0) : (0, mG.k)())) {
                const mk = (0, Vm.e)();
                return (0, yQ.reportLoadReload)((0, Em.o)(Qk), fH.i[Qk], mk), Ze(`the wasm client ${kk?"ran out of memory to":"did not"} ${Qk} here (${mk})`), null
              }(0, yQ.showUnsupported)(kk ? "memory" : (0, Em.o)(Qk), fH.i[Qk], (0, Vm.e)())
            } else if ("fetch" === mk) {
              const kk = [Ck.url().href, sm.g.url().href];
              await uX({
                site: Id,
                error: (0, Vm.e)(),
                urls: kk
              }, (() => {
                Gk()
              }))
            } else Gk()
          }
          return null
        }
        0 === WM && (0, Am.N)(Ck.url()) && (0, yQ.reportUnstreamedCoreLoad)();
        const Bk = (0, Vm.u)();
        let Wk, zk = tk;
        ak("core");
        try {
          zk = {
            ...tk,
            wasm: Bk.VM()
          };
          const {
            yn: kk
          } = Ck.bindings, mk = kk.eW();
          if (mk !== xQ.Q) return Kk("core_other"), ZX({
            site: PQ.c,
            error: `core ABI ${mk}, page ABI ${xQ.Q}`,
            header: null
          }, zk), null;
          const [Gk, Qk] = (0, xQ.Je)();
          Wk = new kk(Gk, Qk), bM = Wk
        } catch (Nm) {
          return Kk(`core_${wk(Nm)}`), ZX({
            site: PQ.c,
            error: Nm,
            header: null
          }, zk), null
        }
        Kk("ok"), QZ = zk, hZ = Ck.bindings;
        const Ak = new PQ.h(Wk, Vm.o, {
          onCrash: kk => {
            var mk;
            null === (mk = QM) || void 0 === mk || mk.crashed(kk),
              function(kk, mk, Gk, Qk) {
                if ("webgpu" !== mk || (0, tx.d)()) return !1;
                const hk = function(kk) {
                  if (kk.site === PQ.e && (0, qQ.N)(kk.error)) return "frames_refused";
                  return kk.site === Rd && (0, qQ.O)(kk.error) ? "start_failed" : null
                }(kk);
                if (null === hk) return !1;
                if (null !== (0, qQ.Ub)(hk, Qk, (0, oQ.c)(kk.error))) return (0, yQ.countRenderLost)(hk, kk.error, Bj), !1;
                return pG.M.reloaded(null, !1), (0, yQ.reportRenderReload)("webgpu", "start_failed" === hk ? 0 : 1, Gk, {
                  cause: hk,
                  error: kk.error,
                  context: Bj,
                  session: gX(null),
                  hiddenRestores: vG.c.restored
                }), ue(), !0
              }(kk, Mk, zk, nk) || ZX(kk, zk)
          },
          onNetEvent: Ie,
          onReconnectGrace: ke,
          onJoinPreloadEnded: sn,
          onCoreErrors: (kk, mk) => {
            var Gk, Qk;
            let hk, ck, xk = 0;
            if (void 0 !== kk.find((kk => {
                let {
                  code: mk
                } = kk;
                return mk === xQ.ab.RenderDeviceLost
              })) && ((0, tx.A)(), (0, qG.g)(), (0, rm.l)((0, pG.n)((0, gG.i)())), TM.deviceLost(), "webgpu" === Mk)) {
              const kk = (0, oQ.e)(Wj);
              ck = function(kk) {
                const {
                  lost: mk,
                  nowMs: Gk,
                  drewAtMs: Qk,
                  visibilityChangedAtMs: hk,
                  hidden: ck,
                  animationFrameAtMs: xk
                } = kk;
                let Hk;
                return Hk = ck ? "hidden" : null === Qk ? "none" : null !== hk && hk > Qk ? "shown" : RQ(Gk - Qk), {
                  lossCause: void 0 === mk ? "none" : (0, LG.r)(!1, mk.message, "destroyed" === mk.reason),
                  lossStall: Hk,
                  lossRaf: null === xk ? "none" : RQ(Gk - xk)
                }
              }({
                lost: kk,
                nowMs: performance.now(),
                drewAtMs: FZ,
                visibilityChangedAtMs: (0, gG.f)(),
                hidden: document.hidden,
                animationFrameAtMs: Number.isFinite(yZ) ? yZ : null
              }), pG.M.lost(), xk = vG.c.lost(hZ, null === kk || void 0 === kk ? void 0 : kk.message) ? vG.c.restored : 0, hk = xk > 0 ? `hiddenRestore${xk}` : void 0
            }
            null === (Gk = QM) || void 0 === Gk || Gk.coreErrors(kk);
            const Hk = () => {
              (0, yQ.reportCoreErrors)(kk, mk, zk, ((kk, mk) => {
                var Gk, Qk, hk;
                return kk === xQ.ab.EnvUnknownSky ? (0, yQ.unknownSkyWords)(sk.c.get("skyBox")) : kk === xQ.ab.RenderDeviceLost ? (0, yQ.deviceLossWords)(mk, Bj.boundAtMs, performance.now(), xk, (0, rm.j)()) : (0, WG.D)(null === (Gk = Wj) || void 0 === Gk ? void 0 : Gk.UW(kk, mk), null !== (Qk = null === (hk = wZ) || void 0 === hk ? void 0 : hk.implInJoinedGame()) && void 0 !== Qk ? Qk : null)
              }), hk, ck)
            };
            kk.some((kk => {
              let {
                code: mk
              } = kk;
              return mk === xQ.ab.EnvUnknownSky
            })) ? queueMicrotask(Hk) : Hk(), null === (Qk = wZ) || void 0 === Qk || Qk.coreErrors(kk)
          },
          onRenderReload: (kk, mk, Gk) => {
            Te(Ak, kk, mk, Gk, nk, Mk)
          },
          onEnvEvent: kk => {
            var mk;
            kk.kind === xQ.ob.SkyImages ? null === (mk = vZ) || void 0 === mk || mk.onEvent(kk.payload) : kk.kind === xQ.ob.EnvLighting && (SZ = 1 === kk.payload[0])
          },
          onImages: kk => {
            var mk;
            null === (mk = uZ) || void 0 === mk || mk.onEvent(kk)
          },
          onModelRequest: kk => {
            var mk;
            null === (mk = iZ) || void 0 === mk || mk.request(kk)
          },
          onModelTaken: (kk, mk) => {
            var Gk;
            null === (Gk = iZ) || void 0 === Gk || Gk.taken(kk, mk)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(kk, mk) {
                const Gk = mZ;
                if (null === Gk || kk.isStopped) return;
                Gk.restore((kk => {
                  (0, yQ.reportTerrainTextureFailure)(kk, mk)
                })).then((mk => {
                  !1 !== mk || kk.isStopped ? !0 === mk && console.info(`${Cd} terrain textures handed over again after the renderer lost them`) : console.warn(`${Cd} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Ak, zk)
            }))
          },
          onKeepAlive: kk => {
            const mk = null === jj ? void 0 : Mj.get(jj);
            void 0 !== mk && fc(mk, kk)
          },
          onSends: () => {
            ! function(kk) {
              const mk = performance.now();
              if (kk.forEachNetOut(QX), se(kk), (0, PQ.O)(kk, {
                  worldgen: eZ,
                  mesh: lZ
                }), null !== mM) try {
                mM.sendsWent(kk, mk, performance.now())
              } catch (Nm) {
                ie(Nm)
              }
            }(Ak)
          }
        }, "webgpu" === Mk);
        if (rd = Ak, null === (ck = zG.wasmNetReady) || void 0 === ck || ck.call(zG, (() => Ak.isStopped ? 0 : Ak.netKeptFrames)), null !== kk) {
          Ak.setAntiCheatProbes(nd(Vm.o, kk.checks)), kk.watchHeld(Xd.CoreFrame, (() => Ak.frame)), kk.watchHeld(Xd.GlueFrame, (() => Wk.frame));
          const mk = function(kk, mk) {
            const Gk = new ed(mk);
            let Qk = !1;
            Gk.kM(kk.kM());
            const hk = (0, yc.kb)((() => {
              Gk.kM(kk.kM())
            }), Ud);
            let ck = 6 * (0, yc.ab)() | 0;
            const xk = () => {
              ++ck < 6 || (ck = 0, kk.checks.stackCheck() && (Qk = !0))
            };
            (0, TJ.h)(xk);
            const Hk = () => {
              const mk = kk.checkPadCall();
              0 !== mk && Gk.setFlags(mk)
            };
            return (0, IJ.j)(Hk), {
              onSend: xk,
              beforeFrame: () => {
                Qk && Gk.originStackHit() && (Qk = !1)
              },
              onEvent: mk => {
                const Qk = kk.checkEvent(mk);
                Gk.value(xQ.x.ProbeUsedProp, kk.usedProp()), 0 !== Qk && Gk.setFlags(Qk)
              },
              stop: () => {
                (0, yc.ob)(hk), (0, TJ.e)(xk), (0, IJ.f)(Hk)
              }
            }
          }(kk, ((kk, mk, Gk) => {
            let Qk = !1;
            return RX(Ak, (() => {
              Qk = Ak.rings.input.writeRecord(xQ.Mb.AntiCheat, kk, mk, Gk, 0)
            })), Qk
          }));
          Ak.isStopped ? mk.stop() : PZ = mk
        }
        Nd = (kk, mk, Gk) => Ak.rings.cmd.writeCmd(kk, mk, Gk), Wd = kk => Ak.rings.cmd.growForCmd(kk), hj = !1, ne(), (0, mm.t)(Ak, {
          core: Wk,
          memory: Vm.o,
          staleOr: (kk, mk, Gk, Qk) => uX({
            site: kk,
            error: mk
          }, Gk, Qk),
          reportReplayFault: (kk, mk) => {
            (0, yQ.reportReplayFault)(kk, mk, QZ)
          },
          reportCameraFault: kk => {
            (0, yQ.reportCameraDirectorFault)(kk, QZ)
          },
          audio: GZ,
          options: sk.c,
          onNetEvent: Ie,
          sessionInfo: kk => {
            var mk;
            return (null === (mk = gj) || void 0 === mk ? void 0 : mk.conn) === kk ? gj.info : null
          },
          onEventOverflow: Rn,
          replayShaderPack: kk => {
            var mk;
            null === (mk = wZ) || void 0 === mk || mk.replay(kk)
          },
          hasPackModel: kk => {
            var mk, Gk;
            return null !== (null !== (mk = null === (Gk = ee()) || void 0 === Gk ? void 0 : Gk.modelUrl(kk)) && void 0 !== mk ? mk : null)
          },
          connectionSuspended: () => {
            var kk, mk;
            return null !== (kk = null === (mk = qj) || void 0 === mk ? void 0 : mk.resume.isResuming()) && void 0 !== kk && kk
          },
          beforeWrite: () => (!sZ && Ak.rings.net.cursor > 0 && we(Ak, !1, "all"), !Ak.isStopped),
          beforeOp: () => (!sZ && Ak.netWrittenSinceFrame > 0 && we(Ak, !1, "budget"), !Ak.isStopped)
        }), (0, km.L)({
          lockPointer: () => {
            if (!Mc(lk)) return !1;
            try {
              Promise.resolve(lk.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, wm.e)()
          },
          leaveGame: () => {
            Cn()
          },
          canvas: () => lk
        }), LZ = (0, km.x)((() => {
          var kk;
          const mk = (0, mm.i)();
          null === (kk = (0, mm.p)()) || void 0 === kk || kk.followCursorAim(!0 === (null === mk || void 0 === mk ? void 0 : mk.isSessionLive) ? mk : null)
        })), Jj && Ak.setUiPrefs(Jj);
        dj && Ak.setEnvPrefs(dj);
        Zj && Ak.setLookPrefs(Zj);
        const yk = yx ? Fx(yx.preventMovement) : null;
        yk && wn(yk);
        const Fk = (0, WQ.k)(),
          fk = (0, WQ.d)(Ak, Fk);
        oZ = Fk.basis, (0, eh.d)((0, kh.e)(null === fk ? null : (0, NQ.r)(fk), (0, kh.i)())), CZ = fk;
        const rk = Fm();
        let Gm = 1 / 0,
          Qm = !0,
          hm = Fk.shedFootprintBytes;
        const cm = new jx.c(rk, (() => Wk.ge()), (kk => {
          Ak.crash(PQ.o, kk)
        }));
        pZ = cm, qZ = cm, (0, Gh.k)(qX), null !== fk && cm.setCeiling(Math.min((0, jx.m)(fk), Gm, (0, WQ.l)()));
        if (Qm) {
          cm.setShed((kk => {
            const mk = Ak.shedMemory("joinReserve" !== kk && "gcPressure" !== kk);
            return null !== mk && (null === CZ || mk < CZ) && (CZ = mk, (0, eh.d)((0, kh.e)((0, NQ.r)(mk), (0, kh.i)()))), mk
          }), ((kk, mk, Gk) => {
            1 === mk ? (0, yQ.reportMemoryShed)(kk, Gk, QZ) : console.warn(`${Cd} wasm memory: shed again (${kk}): shed ${mk}`, Gk.wasmMemoryShed)
          }), (() => Ak.addDistanceInUse())), cm.setShedUntilBallast();
          const kk = (0, qQ.rb)(Bk),
            mk = new nH.d(hm, {
              storedChunks: () => Wk.iW(),
              gpuBytes: () => {
                var mk;
                return null !== (mk = null === kk || void 0 === kk ? void 0 : kk.DW()) && void 0 !== mk ? mk : 0
              },
              jsHeapBytes: nH.j,
              jsHeapFloorBytes: (0, nH.h)((0, ch.e)())
            });
          cm.setFootprint(mk), oH(mk), (0, Ix.j)({
            footprint: () => {
              var kk, Gk;
              return null !== (kk = null === (Gk = mk.last()) || void 0 === Gk ? void 0 : Gk.totalBytes) && void 0 !== kk ? kk : null
            },
            sheds: () => cm.shedCount
          }), (0, xh.h)("wasm", cm, JX)
        }
        window.addEventListener("pagehide", oX), document.addEventListener("visibilitychange", be), window.addEventListener("pagehide", te), window.addEventListener("pagehide", De), window.addEventListener("pagehide", ae), !1;
        const [xm, Hm] = (0, rQ.e)(), Jm = (0, Ix.c)();
        JM = (0, kh.m)((kk => {
          const mk = (0, kh.p)(kk, (0, kh.i)());
          Jm.setTarget(mk);
          const Gk = (0, ix.i)(mk, Jm.distanceCeiling());
          return Ak.setChunkAddDistance(Gk.horizontal, Gk.vertical)
        }), {
          horizontal: xm,
          vertical: Hm
        }), Ak.setAmbientOcclusion(!0 !== Vk.j.getItem("disableAmbientOcclusion")), Ak.setPoseLod(!0 !== Vk.j.getItem(Nk.ab)), Ak.setReleaseHiddenDayNight(function(kk, mk, Gk) {
          return null !== Gk && void 0 !== Gk ? Gk : "ios" === kk || "rust_webgl1" === mk
        }((0, Qh.pageOperatingSystem)(), (0, tx.G)(), (0, kJ.d)())), Ak.setDebugLog(xQ.cb.Look, !0), Ak.setDebugLog(xQ.cb.CameraSet, !0), (0, IH.startLookDebug)("wasm", {
          look: () => Ak.takeDebugLog(xQ.cb.Look),
          cameraSets: () => Ak.takeDebugLog(xQ.cb.CameraSet)
        }), (0, Ah.u)("remesh") && (Ak.setDebugLog(xQ.cb.Remesh, !0), FH((() => Ak.takeDebugLog(xQ.cb.Remesh))));
        const dm = function(kk, mk, Gk, Qk) {
          const hk = new Dc,
            ck = kk => Vk.j.getItem(kk);
          hk.sync(ck, mk), (0, oG.X)();
          const xk = (0, Jk.n)("customBindingsChanged", (() => {
            hk.sync(ck, mk)
          }));
          (0, oh.e)(mk);
          const Hk = new Set,
            dk = (0, km.x)((() => {
              var kk;
              Hk.size > 0 && (0, Rh.m)() && !0 === (null === (kk = (0, mm.i)()) || void 0 === kk ? void 0 : kk.localPlayerAlive()) && Jk.l.Ij("usedKeyboard")
            })),
            Zk = Rc.e.heldSizer((() => (0, AG.j)(kk))),
            jk = Cc(kk, mk, {
              prevents: kk => hk.prevents(kk) && !(0, Rh.E)(),
              keyPressed: kk => {
                hk.moves(kk) && (Hk.add(kk), (0, Rh.m)() ? Jk.l.Ij("usedKeyboard") : qh.i && (0, Rm.h)(Rm.b.get("gameState")) && !(0, Rh.s)() && Jk.l.Ij(Xk.P))
              },
              keyReleased: kk => {
                Hk.delete(kk)
              },
              keysReleased: () => {
                Hk.clear()
              },
              resized: () => {
                wc.m.measure(kk.getBoundingClientRect()), (0, Pc.q)()
              },
              sizeCanvas: Zk,
              watchRenderScale: mk => {
                const Gk = (0, AG.n)(kk, mk),
                  Qk = Rc.e.onRelease(mk),
                  hk = oc.c.onRelease(mk);
                return () => {
                  Gk(), Qk(), hk()
                }
              },
              coverHeld: () => oc.c.isHeld(),
              touchStarting: () => {
                wc.m.measure(kk.getBoundingClientRect())
              },
              viewShown: Gk,
              touchUiShown: () => Rm.b.get("isTouchScreen"),
              ctrlCombosAreGames: Rh.m,
              inspect: (kk, mk, Gk) => {
                hk.checks(mk, Gk) && Qk(kk)
              },
              canLock: () => Mc(kk)
            }),
            Mk = (0, wQ.b)(mk);
          return () => {
            xk(), dk(), (0, oh.e)(null), Mk(), jk()
          }
        }(lk, ((kk, mk, Gk, Qk, hk) => {
          RX(Ak, (() => {
            Ak.rings.input.writeRecord(kk, mk, Gk, Qk, hk)
          })), !kj && (0, tc.g)(kk, hk) && (0, tc.c)((() => {
            rd !== Ak || OM || Ak.isStopped || !mX() || we(Ak, !1, "budget", !1)
          }))
        }), (() => DM), (kk => {
          var mk;
          null === (mk = PZ) || void 0 === mk || mk.onEvent(kk)
        }));
        if (Ak.isStopped) return dm(), null;
        nZ = dm;
        const Zm = () => !Ak.isStopped && !YM;
        if (Ak.isStopped) return null;
        tM = (0, Vm.S)((() => {
          "call" === (0, Vm.n)() && Ak.crash(PQ.x, (0, Vm.k)())
        }));
        const jm = (0, PQ.S)(Ak.rings.worker, (() => {
          we(Ak, !1, document.hidden ? "all" : "budget")
        }));
        eZ = function(kk, mk, Gk) {
          return PX().then((kk => {
            let {
              prefetchWorldgenWorker: mk
            } = kk;
            mk()
          }), (() => {})), new hJ({
            module: (0, Vm.p)(),
            decodeSettings: kk => {
              const mk = (0, mm.p)();
              if (null === mk) throw new Error("no game code to decode the world-gen seed with");
              return mk.decodeMapSettings(kk)
            },
            loadWorker: LX,
            onMapWithoutWorldgen: () => {
              iX((kk => {
                let {
                  stopWorldgenWorkerPrefetch: mk
                } = kk;
                mk()
              }))
            },
            onLoadFailed: kk => {
              (0, yQ.reportWorldgenLoadFailure)(kk, QZ)
            },
            onWorkerLost: (kk, mk) => {
              !async function(kk, mk, Gk) {
                const Qk = kk === mJ || kk.startsWith(GJ);
                if (!Qk || mk) return void Gk.Ej(Qk);
                const hk = () => {
                  Gk.Ej(!0)
                };
                let ck;
                try {
                  ck = await Gk.scriptUrl()
                } catch {
                  return void hk()
                }
                await Gk.staleOr({
                  site: PQ.H,
                  error: new Error(`a world-gen worker's load failed (${kk}): ${ck}`),
                  urls: [ck]
                }, hk)
              }(kk, mk, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: kk
                  } = await PX();
                  return kk()
                },
                staleOr: (kk, mk) => uX(kk, mk, {
                  stillWanted: Gk
                }),
                Ej: mk => {
                  (0, yQ.reportWorldgenWorkerLost)(kk, mk, QZ, {
                    build: (0, Vc.g)(),
                    ageMs: (0, mh.C)()
                  })
                }
              })
            },
            onStartTimeout: kk => {
              (0, yQ.reportWorkerStartTimeout)(PQ.H, kk, QZ)
            },
            onGaveUp: kk => {
              (0, yQ.reportWorldgenGaveUp)(kk, QZ)
            },
            onMemoryStats: kk => {
              var mk;
              null === (mk = pZ) || void 0 === mk || mk.noteWorldgen(kk)
            },
            onMemoryGone: () => {
              var kk;
              null === (kk = pZ) || void 0 === kk || kk.worldgenGone()
            },
            write: (Gk, Qk, hk, ck, xk) => {
              RX(kk, (() => {
                kk.rings.worker.writeWorkerRecord(Gk, Qk, hk, 0, ck, xk) || kk.crash(PQ.H, `a world-gen record of kind ${Qk} did not fit the worker-in ring`)
              })), mk()
            }
          })
        }(Ak, jm, Zm), lZ = function(kk, mk) {
          return new Jx({
            module: (0, Vm.p)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: kk
              }, mk] = await Promise.all([Gk.e(57).then((() => Gk(55406))), Promise.resolve().then((() => Gk(110))).then((kk => {
                let {
                  isMobile: mk
                } = kk;
                return mk()
              }), (() => !1))]);
              return {
                create: kk,
                count: (0, eG.d)(mk),
                maxKeptLightStates: mk || (0, nG.k)() ? 1 : void 0
              }
            },
            write: (Gk, Qk, hk, ck, xk, Hk) => {
              (0, Pc.m)(), RX(kk, (() => {
                kk.rings.worker.writeWorkerRecord(Gk, Qk, hk, ck, xk, Hk) || kk.crash(PQ.s, `a meshing record of kind ${Qk} did not fit the worker-in ring`)
              })), mk()
            },
            onWorkerLost: kk => {
              (0, yQ.reportWorkerLost)(PQ.s, kk, QZ)
            },
            onLightFault: (kk, mk) => {
              (0, yQ.reportLightFault)(kk, mk, QZ)
            },
            onStartTimeout: kk => {
              (0, yQ.reportWorkerStartTimeout)(PQ.s, kk, QZ)
            },
            onMemoryStats: (kk, mk) => {
              var Gk;
              null === (Gk = pZ) || void 0 === Gk || Gk.noteMeshWorker(kk, mk)
            },
            onMemoryGone: kk => {
              var mk;
              null === (mk = pZ) || void 0 === mk || mk.meshWorkerGone(kk)
            },
            fail: (mk, Gk) => {
              const Qk = () => {
                kk.crash(PQ.s, void 0 === Gk ? mk : new Error(mk, {
                  cause: Gk
                }))
              };
              void 0 !== Gk ? uX({
                site: PQ.s,
                error: Gk
              }, Qk) : Qk()
            }
          })
        }(Ak, jm), Ln();
        const Mm = (0, Lx.s)(ZG.clientSideServerUrls.staticUrl, {
            onTableFailed: kk => {
              uX({
                site: yQ.MODEL_FEED_SITE,
                error: kk
              }, (() => {}), {
                stillWanted: Zm
              })
            },
            packUrl: kk => {
              var mk, Gk;
              return null !== (mk = null === (Gk = ee()) || void 0 === Gk ? void 0 : Gk.modelUrl(kk)) && void 0 !== mk ? mk : null
            }
          }),
          nm = function(kk, mk, Gk) {
            const Qk = Gk => {
              var Qk, hk;
              return null !== (Qk = null === (hk = mk()) || void 0 === hk ? void 0 : hk.drawnUrl(Gk)) && void 0 !== Qk ? Qk : kk.url(Gk)
            };
            return (0, Rx.l)((0, nx.i)(Qk), Gk)
          }(Mm, (() => iZ), ee),
          em = Jm.sessionPace(),
          Xm = new nx.c(nm, (kk => {
            console.warn(`${Cd} image ${kk.key.kind}:${kk.key.index}:${kk.key.word} failed`, kk.error)
          }), {
            pace: em
          });
        uZ = Xm, DZ = new qx(Ak, nm, ((kk, mk) => {
          void 0 === mk ? console.warn(`${Cd} ${kk}`) : Ue(kk, mk)
        }));
        const Um = new ox.g(Mm, function(kk, mk) {
          let Qk = !1,
            hk = null,
            ck = null;
          const xk = {
              onUnavailable: (Gk, Qk) => {
                ck ??= uX({
                  site: yQ.MODEL_POOL_SITE,
                  error: Gk,
                  urls: Qk
                }, (() => {
                  (0, yQ.reportModelPoolFailure)(Gk, kk)
                }), {
                  stillWanted: mk
                })
              },
              onWorkerLost: mk => {
                (0, yQ.reportWorkerLost)(yQ.MODEL_POOL_SITE, mk, kk)
              },
              onModuleRetry: (mk, Gk) => {
                (0, yQ.reportModelsModuleRetry)(mk, Gk, kk)
              }
            },
            Hk = Gk.e(59).then((() => Gk(55411))).then((kk => {
              let {
                pageModelPool: mk
              } = kk;
              if (Qk) return null;
              const Gk = mk(xk);
              return hk = Gk.unlisten, IZ = Gk.pool, Ln(), Gk.pool
            }), (kk => (Qk || xk.onUnavailable(kk, void 0), null)));
          return TZ = () => {
            var kk;
            Qk = !0, null === (kk = hk) || void 0 === kk || kk(), IZ = null
          }, (kk, mk) => Hk.then((Gk => {
            var Qk;
            return null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.build(kk, mk)) && void 0 !== Qk ? Qk : (0, Tx.r)(kk, "the model workers did not load")
          })).then((kk => null !== ck && (0, Tx.h)(kk) ? ck.then((() => kk)) : kk))
        }(zk, Zm), (kk => {
          kk.startup ? (xX(), uX({
            site: yQ.MODEL_FEED_SITE,
            error: kk.error,
            urls: "" === kk.url ? void 0 : [kk.url]
          }, (() => {
            (0, yQ.reportModelFailure)(kk, zk)
          }))) : (0, yQ.reportModelFailure)(kk, zk)
        }), {
          pace: em,
          onWritten: (kk, mk) => {
            Xm.glbWritten(kk, mk)
          },
          onTaken: (kk, mk) => {
            Xm.glbTaken(kk, mk)
          },
          onPackFileFailed: (kk, mk) => {
            console.warn(`${Cd} the texture pack's model file ${kk} failed: the shipped one loads`, mk)
          }
        });
        iZ = Um;
        const gm = new gx.h(Ak);
        mZ = gm, gm.swap((kk => {
          const mk = () => {
            (0, yQ.reportTerrainTextureFailure)(kk, zk)
          };
          if (dM) return void mk();
          const Gk = () => !dM,
            Qk = null === kk.url ? void 0 : [kk.url];
          uX({
            site: PQ.G,
            error: kk.error,
            urls: Qk
          }, mk, {
            stillWanted: Gk
          })
        })).then((kk => {
          null !== kk && (kk || Ak.isStopped || console.warn(`${Cd} the core refused the terrain textures: terrain draws untextured`), tZ(Ak))
        }));
        const lm = new hQ(Ak, ((kk, mk) => {
          console.warn(`${Cd} ${kk}`, ...void 0 === mk ? [] : [mk])
        }));
        lm.feed(), null !== Mk && function(kk, mk, Qk, hk, ck, xk) {
          let Hk = null,
            dk = null,
            Zk = !1;
          const jk = {
            textures: null,
            stop: () => {
              var kk, mk;
              Zk = !0, null === (kk = dk) || void 0 === kk || kk(), null === (mk = Hk) || void 0 === mk || mk(), Px.c.setSettled(null), null !== hZ && mn.clear(hZ)
            }
          };
          kZ = jk, dk = ge().follow((dk => {
            null !== dk && Promise.all([Gk.e(297), Gk.e(62)]).then((() => Gk(55378))).then((Gk => {
              let {
                PackTextures: Mk
              } = Gk;
              if (Zk || kk.isStopped) return;
              const nk = new Mk({
                feed: dk,
                terrain: mk,
                backend: Qk,
                stopped: () => kk.isStopped,
                landed: () => {
                  tZ(kk)
                },
                packSwapped: () => {
                  (0, Rx.h)(hk), xk.feed((() => async function(kk) {
                    const mk = null === kk ? null : await kk.averageColours;
                    return null === mk ? cQ() : QQ(mk)
                  }(nk.assets))), (0, Cx.l)(nk.files()), ck.refresh().then((kk => {
                    null !== kk && console.info(`${Cd} texture pack models: ${kk.resent} of ${kk.delivered} files written again, ${kk.refetched} refetched`)
                  }))
                },
                settled: (kk, mk, Gk) => {
                  var Qk;
                  (Px.c.setSettled({
                    state: kk,
                    files: mk
                  }), function(kk, mk, Gk) {
                    const Qk = null === kk.gameSource && (0, FQ.h)(kk.pack);
                    if (null === mk) return;
                    const hk = (0, AQ.l)(mk.error),
                      ck = Qk ? "settings" : mk.source;
                    Jk.l.Ij(AQ.e, {
                      failure: hk,
                      source: ck,
                      pack: fQ(kk)
                    }), (0, yQ.reportTexturePackKeptOut)(ck, hk, mk.error, Gk)
                  }(kk, Gk, QZ), null === Gk) && function(kk) {
                    const mk = hZ;
                    null !== mk && mn.apply(mk, kk).then((mk => {
                      mk && kk && console.info(`${Cd} the texture pack's animations are in (${Object.keys(kk).length} files)`)
                    }))
                  }(null === (Qk = kk.pack) || void 0 === Qk ? void 0 : Qk.animations)
                },
                settling: () => {
                  Px.c.setSettled(null)
                },
                warn: Ue,
                maxTextureSize: () => Promise.resolve((0, qQ.hc)(document.createElement("canvas")))
              });
              jk.textures = nk, Hk = nk.start()
            }), (kk => {
              console.warn(`${Cd} the texture pack's terrain didn't load: the built atlas stays`, kk)
            }))
          }))
        }(Ak, gm, Mk, Xm, Um, lm);
        const pm = () => {
            Ak.setTextureLayers("")
          },
          qm = kk => {
            (dG ??= Gk.e(76).then((() => Gk(55420))).then((kk => {
              let {
                TEXTURE_NAMES: mk
              } = kk;
              return mk
            }), (kk => {
              throw dG = null, kk
            })), dG).then((kk => {
              Ak.setTextureLayers(kk) || Ak.isStopped || (console.warn(`${Cd} the core refused the texture names: textured Boxes draw textureNotFound`), pm())
            }), (mk => {
              if (Ak.isStopped) return;
              const [Gk, ...Qk] = kk;
              void 0 === Gk ? uX({
                site: yQ.TEXTURE_NAMES_SITE,
                error: mk
              }, (() => {
                console.warn(`${Cd} the texture names didn't load, so textured Boxes draw textureNotFound`, mk), pm()
              }), {
                stillWanted: Zm
              }) : setTimeout((() => {
                qm(Qk)
              }), Gk)
            }))
          };
        if (qm(bd), null !== Mk && !await async function(kk, mk, Gk, Qk, hk, ck) {
            var xk;
            const Hk = (0, qQ.rb)(Gk);
            if (null === Hk) return kk.crash(Rd, new Error(`this ${Qk} build has no openRenderer`)), !1;
            let Jk;
            Wj = Hk, (0, PG.f)(Hk);
            try {
              var dk, Zk, jk, Mk;
              const xk = null !== (dk = null === (Zk = Fd) || void 0 === Zk ? void 0 : Zk.pagePreviews()) && void 0 !== dk ? dk : null,
                nk = null !== (jk = null === (Mk = Fd) || void 0 === Mk ? void 0 : Mk.previewModule(Gk)) && void 0 !== jk ? jk : null;
              if (null === xk || null === nk) {
                null === xk || void 0 === xk || xk.endSession(!1), Jk = (0, AG.g)().sampleCount, await (0, qQ.n)(mk, Hk, ck, Me, Jk, await hk), lG.d.noteOpened();
                const kk = (0, qQ.E)(Gk);
                null === kk && console.warn(`${Cd} this ${Qk} build has no image registry: sky and model images won't show`), (0, Ux.i)(kk)
              } else {
                (0, tx.d)() && await (0, om.h)();
                const Gk = (0, tx.K)();
                if (null !== Gk) {
                  const mk = (0, oQ.g)(Hk),
                    Qk = `${Gk.why}${void 0===mk?"":` (${mk.message})`}`;
                  return kk.crash(yQ.RENDER_RELOAD_SITE, Gk.webgpu ? new Error(Qk) : new yQ.GraphicsLostError(Qk)), !1
                }
                Jk = await xk.bindSession(nk, mk, (async kk => (0, qQ.S)(Hk, Rd, ck, kk, Me, await hk)))
              }
            } catch (Nm) {
              return function(kk) {
                if (!uM || !(0, CQ.h)(kk) || (0, tx.d)()) return !1;
                if (!(0, mG.k)()) return mG.t && (kk.message += Je), !1;
                return (0, mG.z)(), (0, yQ.reportGlOpenReload)(kk.message), de(), Ze(`the renderer couldn't open (${kk.message})`), !0
              }(Nm) || kk.crash(Rd, Nm), !1
            }(function(kk, mk) {
              const Gk = kk,
                {
                  requestCapture: Qk,
                  takeCapture: hk
                } = Gk;
              if ("function" !== typeof Qk || "function" !== typeof hk) return;
              const ck = {
                request() {
                  Qk.call(Gk, mk)
                },
                take() {
                  var kk;
                  return null !== (kk = hk.call(Gk)) && void 0 !== kk ? kk : null
                }
              };
              window[GH] = ck
            })(mk, Jk), sj = Jk, bj = !0;
            const nk = performance.now();
            return Bj.boundAtMs = null !== (xk = (0, tx.L)()) && void 0 !== xk ? xk : nk, FZ = nk, Bj.indirectHangs = (0, tx.C)(), Bj.restoresSkipped = (0, tx.O)(), console.info(`${Cd} ${Qk} renderer bound at ${Math.round(nk)} ms`), !kk.isStopped
          }(Ak, Wk, Bk, Mk, ek, pk)) return null;
        EZ = "webgl" === Mk ? (0, xH.e)(Bk) : null;
        const Pm = EZ;
        null !== Pm && (0, HH.n)((() => Pm.bq()));
        null !== EZ && null !== gk && EZ.ensure(gk).catch((kk => {
          console.warn(`${Cd} WebGL2's ${gk} look did not load: a join asks again`, kk)
        }));
        null !== Mk && null !== qk && (GM = new Jc(qk, pk !== lk, {
          runMid: kk => OM || kj ? xQ.bc.Refused : Ak.renderMid(kk),
          midRefusal: kk => OM || kj ? WZ : Ak.midRefusal(kk),
          inGame: () => DM && kX() && Le()
        }));
        if (null !== Mk) {
          var Lm, im, Im;
          (0, fm.t)(Mk);
          const kk = function(kk, mk, Gk) {
            return {
              canvas: mk,
              maxTextureSize: Yx,
              Aj: Gk,
              resize: (kk, mk, Gk) => {
                (0, oh.l)(xQ.Mb.Resize, 0, kk / Gk, mk / Gk, (0, oh.d)(Gk))
              },
              restoreSize: () => {
                const mk = (0, AG.j)(kk);
                null !== mk && (0, oh.l)(xQ.Mb.Resize, 0, mk.cssWidth, mk.cssHeight, (0, oh.d)(mk.renderScale))
              },
              onFrameDrawn: kk => (Ox.add(kk), () => {
                Ox.delete(kk)
              })
            }
          }(lk, pk, (() => !Ak.isStopped && kX()));
          tj = kk, Gk.e(281).then((() => Gk(38964))).then((mk => {
            let {
              devTools: Gk
            } = mk;
            Ak.isStopped || Gk.setHost(bx(kk))
          }), (kk => {
            console.warn(`${Cd} the developer tools didn't load: no captures this session`, kk)
          }));
          const mk = "webgpu" === Mk && null !== (Lm = null === jk || void 0 === jk || null === (im = jk.adapter) || void 0 === im ? void 0 : im.vendor) && void 0 !== Lm ? Lm : null;
          kM = {
            backend: Mk,
            canvas: pk,
            element: lk,
            fallbackReason: null !== (Im = null === jk || void 0 === jk ? void 0 : jk.reason) && void 0 !== Im ? Im : null,
            adapterVendor: mk
          }, Re();
          try {
            (0, Pc.C)(Mk, pk, mk)
          } catch (Nm) {
            (0, Pc.F)(), console.error(`${Cd} the quality steps didn't start`, Nm)
          }
        }
        const {
          storagePullBreaks: Tm,
          splitPassBreaks: Sm
        } = await ek;
        Sm && console.warn(`${Cd} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const um = function(kk, mk, Gk) {
          var Qk;
          const hk = null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.reason) && void 0 !== Qk ? Qk : "none";
          return JH.has(hk) ? {
            messageKey: mk ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === hk && "override" === (null === kk || void 0 === kk ? void 0 : kk.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: dH.has(hk) && !Gk ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(jk, (0, pG.m)(), (0, CG.b)());
        if ((0, Ah.u)("webgpuloss")) {
          var Dm, am;
          const kk = {
            backend: Mk,
            reason: null !== (Dm = null === jk || void 0 === jk ? void 0 : jk.reason) && void 0 !== Dm ? Dm : null,
            source: null !== (am = null === jk || void 0 === jk ? void 0 : jk.source) && void 0 !== am ? am : null,
            storagePullBreaks: Tm,
            noWebGpu: um.messageKey
          };
          (0, iH.e)((mk => {
            mk.noteWasmPick(kk)
          }))
        }
        const Ym = "webgpu" === Mk || "webgl" === Mk && (cH.e || (0, hH.s)());
        if (wZ = (0, Cm.c)(Ym ? Ak : null, Ym && null !== (xk = null === (Hk = Fd) || void 0 === Hk ? void 0 : Hk.pagePreviews().un) && void 0 !== xk ? xk : null, um, Ue, jk, Ym ? EZ : null), OM) return null;
        if (cm.reserveAtJoin((0, jx.j)(null !== fk && void 0 !== fk ? fk : NQ.j)), Ak.isStopped) return null;
        const Om = function() {
            const kk = (0, kH.g)();
            return null === kk ? null : new mH(kk)
          }(),
          Km = kk => {
            var mk, Gk;
            if (rd === Ak) {
              if (AZ = zZ, zZ = performance.now(), fZ = !1, null !== Om && void 0 !== Om && Om.skips(kk, Le())) return mj++, void requestAnimationFrame(Km);
              if (null === (mk = GM) || void 0 === mk || mk.animationFrame(kk), null !== mM) try {
                mM.animationFrame(kk)
              } catch (Nm) {
                ie(Nm)
              }
              if (function(kk, mk) {
                  return mk && !OM && !kj && mX() && kX() && kk.framePaces(performance.now())
                }(Ak, DM)) {
                var Qk;
                if (mj++, gM.animationFrame(zZ, "paced", DM), Ak.writePendingInput(), (0, km.e)(kk, Ee), Pe(!1, kk), null !== mM) try {
                  mM.framePaced()
                } catch (Nm) {
                  ie(Nm)
                }
                return null === (Qk = GM) || void 0 === Qk || Qk.afterAnimationFrame(kk, "paced", zZ), void requestAnimationFrame(Km)
              }
              we(Ak, DM, "budget", !0, "animationFrame") && (gM.animationFrame(zZ, Ak.lastFrameKind, DM), (0, RG.k)(Ak.lastFrameKind) && kX() && (0, km.e)(kk, Ee), Pe(DM && LM, kk), TM.frame(Ak.lastFrameKind, DM && kX(), kk), vM.frame(Ak.lastFrameKind, DM && kX()), (0, RG.e)(Ak.lastFrameKind) && pG.M.drew(), nX(Ak), cm.afterFrame(), null === (Gk = GM) || void 0 === Gk || Gk.afterAnimationFrame(kk, Ak.lastFrameKind, zZ), requestAnimationFrame(Km))
            }
          },
          tm = () => {
            requestAnimationFrame(Km), Ak.warmBeforeJoin((0, zc.e)(null), PQ.n.Home)
          };
        ! function(kk, mk) {
          return function(kk, mk, Gk) {
            return "after_answer" === Gk && kk && "webgpu" !== mk
          }(kk, mk, HG.d.wasm_boot_after_matchmake_v1)
        }(uM, Mk) ? tm(): (0, cG.i)(Bd).then((() => {
          OM || Ak.isStopped || tm()
        }));
        0 === WM && function(kk) {
          if (kk.has("inputLog") && (0, ac.h)((kk => {
              let {
                action: mk,
                down: Gk,
                press: Qk
              } = kk;
              console.info(`${Ec} input ${mk} ${Gk?"down":"up"} press ${Qk} at ${performance.now().toFixed(1)}`)
            })), kk.has("inputDump")) {
            const kk = [];
            Yc = kk, Object.assign(window, {
              bloxdInputDump: () => kk.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return RZ = function(kk) {
          let mk = null;
          const Gk = () => {
              null !== mk && (clearInterval(mk), mk = null)
            },
            Qk = () => {
              document.hidden ? mk ??= setInterval((() => {
                vX(kk) || Gk()
              }), Kd) : Gk()
            };
          return document.addEventListener("visibilitychange", Qk), Qk(), () => {
            Gk(), document.removeEventListener("visibilitychange", Qk)
          }
        }(Ak), Ak
      })(kk).then((kk => {
        var Gk;
        (mk(QZ), dZ(null !== kk), null !== kk ? (Lk = performance.now(), Ok("ok"), lM.reach("core_ready", performance.now())) : (Yk(), lM.done()), xZ(kk), null === kk) ? null === (Gk = Fd) || void 0 === Gk || Gk.pagePreviews().endSession(null === (0, Vm.n)()): bZ("booted")
      }), (kk => {
        mk(QZ), dZ(!1), Yk(), lM.done(), xZ(null), ZX({
          site: Pd,
          error: kk,
          header: null
        }, QZ)
      }))
    }

    function kn() {
      const kk = hZ;
      null !== kk && zM().then((mk => {
        let {
          pageBuiltInAnimationPack: Gk
        } = mk;
        Gk().provide(kk)
      }), (kk => {
        console.warn(`${Cd} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, kk)
      }))
    }
    const mn = new class {
      constructor(kk) {
        this.deps = kk, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(kk, mk) {
        return this.load(kk, mk, 0)
      }
      async load(kk, mk, Gk) {
        var Qk;
        const hk = ++this.latest,
          ck = this.deps.compiler;
        if (void 0 === mk || null === mk || "object" !== typeof mk || 0 === Object.keys(mk).length || null === ck) return this.drop(kk), !1;
        if ((null === (Qk = this.held) || void 0 === Qk ? void 0 : Qk.module) === kk && (0, XQ.Xc)(this.held.files, mk)) return !1;
        try {
          const [Gk, Qk] = await Promise.all([ck(), this.deps.builtIns()]);
          if (hk !== this.latest) return !1;
          const xk = await Gk(mk, pQ, {
            builtIns: Qk
          });
          if (hk !== this.latest) return !1;
          const Hk = this.call(kk, xk);
          if (void 0 === Hk) throw new lQ("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: kk,
              files: mk
            },
            function(kk) {
              for (let mk = 0; mk + 2 < kk.length; mk += 3) {
                ("error" === kk[mk] ? console.error : console.warn)(`Animation for the texture pack: ${kk[mk+1]}: ${kk[mk+2]}`)
              }
            }(Hk), !0
        } catch (Hk) {
          var xk;
          if (hk !== this.latest) return !1;
          this.drop(kk), 0 === Gk && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Hk);
          const Qk = (null !== (xk = this.deps.retryAfterMs) && void 0 !== xk ? xk : gQ)[Gk];
          return void 0 === Qk || Hk instanceof lQ || (0, UQ.j)(kk) || setTimeout((() => {
            hk === this.latest && this.load(kk, mk, Gk + 1)
          }), Qk), !1
        }
      }
      call(kk, mk) {
        try {
          return kk.fN(mk)
        } catch (Gk) {
          throw (0, UQ.k)(kk, Gk), Gk
        }
      }
      clear(kk) {
        this.latest++, this.drop(kk)
      }
      drop(kk) {
        const mk = this.held;
        if (this.held = null, (null === mk || void 0 === mk ? void 0 : mk.module) === kk && !(0, UQ.j)(kk)) try {
          this.call(kk, null)
        } catch {}
      }
    }({
      compiler: jQ.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: kk
        } = await zM();
        return kk().whenSet()
      },
      warn: Ue
    });
    async function Gn(kk, mk) {
      let Qk = !1;
      await Qn({
        matchmake: async () => {
          const {
            guestJoinTarget: hk,
            guestJoinWithPack: ck
          } = await Gk.e(156).then((() => Gk(55342)));
          return Qk ? hk(kk, mk, pe()) : (Qk = !0, ck(kk, mk, (mk => qe(kk, mk)), pe))
        },
        onFailure: kk => {
          (0, yQ.showJoinFailure)(kk, QZ)
        },
        rejoin: vn,
        invalidateTrafficCode: Sn
      })
    }
    async function Qn(kk) {
      var mk;
      let {
        matchmake: Gk,
        onFailure: hk,
        rejoin: ck,
        invalidateTrafficCode: xk,
        pageReady: Hk,
        signal: Jk
      } = kk;
      const dk = () => !0 === (null === Jk || void 0 === Jk ? void 0 : Jk.aborted);
      let Zk;
      null === (mk = NM) || void 0 === mk || mk.cancel();
      const jk = Px.c.rejoinHold();
      ej = null, Ve(), (0, hh.c)();
      const Mk = (0, mh.db)("wasm", pX);
      let nk = !1,
        ek = performance.now();
      try {
        if (!await ZZ) return {
          kind: "stopped"
        };
        if (dk()) return {
          kind: "Nm"
        };
        AM().catch((() => {}));
        let kk = await Gk();
        var Uk, gk;
        if (ek = performance.now(), !dk()) lX(null !== (Uk = null === (gk = kk.target.session) || void 0 === gk ? void 0 : gk.gameNameWithVariation) && void 0 !== Uk ? Uk : null);
        const mk = () => performance.now() - kk.matchedAt <= kk.freshMs,
          Qk = xn(kk.target).catch((() => {}));
        if (mk() && !dk() && (Zk = new Gx(kk.target, {
            signal: Jk
          })), dk()) {
          if (BM) return {
            kind: "Nm"
          }
        } else dX();
        const hk = performance.now();
        let xk = () => {};
        dk() || (xk = function(kk, mk) {
          bk(), kk || vk || null !== Tk && "ok" !== Tk || (vk = !0, (0, Xk.O)("wasm_boot_wait", performance.now(), `${Ik}:${mk()}:${(0,pk.k)()}`)), Dk++;
          let Gk = !1;
          return () => {
            Gk || (Gk = !0, Dk--)
          }
        }(cZ, zm.m), null === Jk || void 0 === Jk || Jk.addEventListener("abort", xk, {
          once: !0
        }));
        const jk = await JZ;
        if (xk(), null === Jk || void 0 === Jk || Jk.removeEventListener("abort", xk), null === jk) return {
          kind: "stopped"
        };
        var lk;
        if (function(kk) {
            var mk, Gk;
            if (qk.e.markGameEngineConstructed(), ik) return;
            ik = !0;
            const Qk = Math.max(kk, null !== (mk = Rk) && void 0 !== mk ? mk : kk);
            (0, Ck.f)("ready", Math.max(0, (null !== (Gk = Pk) && void 0 !== Gk ? Gk : Qk) - Qk) / 1e3)
          }(hk), dk() || (null !== Pk && null !== Lk ? (0, Xk.O)("wasm_core_ready", Lk) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), kk.target.session && gZ(kk.target.session.gameNameWithVariation)), await Qk, !mk() && !dk()) null === (lk = Zk) || void 0 === lk || lk.rematched(), kk = await Gk(), ek = performance.now();
        if (dk()) return {
          kind: "Nm"
        };
        const Mk = await async function(kk) {
          var mk, Gk, Qk;
          let {
            signal: hk,
            rejoin: ck = null,
            early: xk,
            pageReady: Hk
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== hk && void 0 !== hk && hk.aborted) throw new DOMException("the join was left", "AbortError");
          const Jk = (dk = Tj, Zk = performance.now(), null !== dk && Zk - dk < Nc);
          var dk, Zk;
          Tj = null;
          const jk = new AbortController,
            Mk = null !== (mk = null === (Gk = kk.session) || void 0 === Gk ? void 0 : Gk.gameNameWithVariation) && void 0 !== mk ? mk : null;
          lX(Mk), Zn({
            controller: jk,
            game: Mk
          }), vj = null, null === (Qk = aj) || void 0 === Qk || Qk.abort(), aj = null, Ej = !1, Yj = null, Oj.clear();
          const nk = () => {
            (0, jG.n)(jk, (0, jG.i)(hk))
          };
          null === hk || void 0 === hk || hk.addEventListener("abort", nk, {
            once: !0
          }), dX();
          try {
            var ek, Uk, gk, lk, pk, qk, Ck, Rk, Pk;
            const mk = await JZ;
            if (null === mk || mk.isStopped || OM) throw new Error("no core is running to join a game with");
            const Gk = (0, zc.e)(null !== (ek = null === (Uk = kk.session) || void 0 === Uk ? void 0 : Uk.gameNameWithVariation) && void 0 !== ek ? ek : null);
            let Qk = hn(null !== (gk = null === xk || void 0 === xk ? void 0 : xk.answered()) && void 0 !== gk ? gk : null);
            if (mk.warmBeforeJoin(Gk, PQ.n.Play, Qk), kk.session && null !== wZ) {
              const mk = await Jn(wZ.join(kk.session.gameNameWithVariation), jk.signal);
              if ((0, Ah.u)("webgpuloss")) {
                const Gk = kk.session.gameNameWithVariation,
                  Qk = wZ.couldntRunInJoinedGame();
                (0, iH.e)((kk => kk.noteWasmJoin(Gk, mk, Qk)))
              }
              if (null !== mk) throw new Cm.b(mk)
            } else null !== wZ && await Jn(wZ.joinWithoutGame(), jk.signal);
            mk.setAmbient((ik = Jh.shaderPackPage.presetLabel(!0 === (null === (lk = wZ) || void 0 === lk ? void 0 : lk.runsInJoinedGame())), Mh({
              flagOn: (0, dh.g)(),
              forced: (0, dh.h)(),
              gpuOff: (0, Zh.c)(),
              mobile: "undefined" !== typeof window && (0, Qh.isMobile)(),
              preset: ik,
              debug: (0, dh.d)(),
              tier: (0, dh.i)(),
              armB: (0, dh.b)()
            })));
            const [, , , {
              joinRoom: hk
            }] = await Jn((0, xG.e)(Promise.all([(0, mm.j)(mk), xn(kk), null === Hk || void 0 === Hk ? void 0 : Hk(), AM(), YZ()]), jk.signal), jk.signal), dk = kk.session, Zk = dk ? {
              ...an,
              attachSocket: mk => {
                const Gk = tn(mk, kk.endpoint);
                var Qk;
                null !== Gk && (gj = {
                  conn: Gk,
                  info: dk
                }, null === (Qk = lj) || void 0 === Qk || Qk(dk.playerDbId));
                return Gk
              }
            } : an, Mk = (0, xG.h)(jk.signal), nk = {
              ...Zk,
              attachSocket: kk => (Mk(), Zk.attachSocket(kk)),
              seatTaken: kk => {
                const hk = hn(kk);
                nj === jk && hk !== Qk && (Qk = hk, mk.warmBeforeJoin(Gk, PQ.n.Play, hk))
              }
            }, Lk = await hk(nk, kk, {
              signal: jk.signal,
              early: xk
            }).finally(Mk).catch((kk => {
              throw function(kk) {
                if (!(kk instanceof Mm.b)) return kk;
                if ("roomError" === kk.stage && null !== Yj) return cn(new Mm.b(kk.message, kk.stage, kk.code, Yj), kk);
                const mk = "closed" === kk.stage && null !== Sj ? Oj.get(Sj.conn) : void 0;
                return void 0 === mk ? kk : cn(new Mm.b(kk.message, kk.stage, mk.code, null, kk.socketOpened), kk)
              }(kk)
            }));
            if (nj !== jk) throw Lk.leave(), new DOMException("the join was left", "AbortError");
            gn(Lk), (0, Ix.c)().join(), null === (pk = lZ) || void 0 === pk || pk.newGame();
            const Ik = function(kk, mk) {
              var Gk, Qk;
              const {
                session: hk
              } = kk, ck = void 0 === hk ? kk.joinOptions.lobbyName : hk.lobbyName;
              return {
                endpoint: kk.endpoint,
                game: null !== (Gk = null === hk || void 0 === hk ? void 0 : hk.gameNameWithVariation) && void 0 !== Gk ? Gk : kk.roomName,
                lobby: String(null !== ck && void 0 !== ck ? ck : null),
                sessionId: mk,
                postCookies: null !== (Qk = kk.postCookies) && void 0 !== Qk ? Qk : null
              }
            }(kk, Lk.seat.sessionId);
            Mj.set(Lk, Ik), sc(Ik);
            const Tk = performance.now(),
              vk = {
                conn: Lk.conn,
                rejoin: ck,
                game: null !== (qk = null === (Ck = kk.session) || void 0 === Ck ? void 0 : Ck.gameNameWithVariation) && void 0 !== qk ? qk : "",
                joinedAt: Tk,
                rejoinedAt: Jk ? Tk : null,
                overflow: null
              };
            pj = vk,
              function(kk, mk) {
                Fn();
                const Gk = {
                  endpoint: mk,
                  roomId: kk.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new bQ({
                    reconnect: (kk, mk, Qk) => async function(kk, mk, Gk, Qk) {
                      const {
                        roomId: hk,
                        roomToken: ck
                      } = rn(kk, mk), xk = rd;
                      if (null === xk || xk.isStopped || OM) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Hk
                      } = await Jn(AM(), Gk), Jk = {
                        ...an,
                        attachSocket: mk => qj !== kk || 0 === kk.heldConn ? (mk.close(), null) : tn(mk, kk.endpoint, !0)
                      };
                      return Hk(Jk, kk.endpoint, hk, ck, {
                        signal: Gk,
                        onAttached: Qk
                      })
                    }(Gk, kk, mk, Qk),
                    releaseSeat: kk => {
                      !async function(kk, mk) {
                        const {
                          roomId: Gk,
                          roomToken: Qk
                        } = rn(kk, mk);
                        try {
                          const {
                            leaveHeldSeat: mk
                          } = await AM();
                          await mk(kk.endpoint, Gk, Qk)
                        } catch (hk) {
                          console.warn(`${Cd} the held seat of a game left while it reconnected couldn't be released`, hk)
                        }
                      }(Gk, kk)
                    },
                    isLive: () => qj === Gk && null !== pj && !OM,
                    pE: kk => {
                      Ij = kk, yn()
                    },
                    onReconnected: kk => {
                      ! function(kk) {
                        const mk = jj;
                        if (null !== mk && mk !== kk) {
                          const Gk = Mj.get(mk);
                          void 0 !== Gk && Mj.set(kk, Gk), oM === mk && (oM = kk),
                            function(kk, mk) {
                              BG === kk && (BG = mk)
                            }(mk, kk), mk.detach()
                        }
                        gn(kk)
                      }(kk)
                    },
                    onGaveUp: (kk, mk) => {
                      ! function(kk, mk, Gk) {
                        var Qk, hk;
                        console.warn(`${Cd} gave up reconnecting (${Gk.reason}, ${Gk.attempts} attempts)`, Gk.lastError), (0, yQ.reportReconnectGaveUp)(Gk, QZ);
                        const ck = null !== (Qk = null === (hk = pj) || void 0 === hk ? void 0 : hk.rejoin) && void 0 !== Qk ? Qk : null;
                        fn(kk, "gaveUp"), qn();
                        const xk = {
                          code: kk.dropCode,
                          name: null,
                          reason: wd,
                          canReconnect: !mk,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Dn(xk, mk ? null : ck, !1, {
                          reasonKey: Ed,
                          canPlayAgain: mk
                        })
                      }(Gk, kk, mk)
                    }
                  })
                };
                qj = Gk, null !== Cj && Cj.conn === kk.conn && Gk.resume.onInitialInfo(Cj)
              }(Lk, kk.endpoint), performance.mark(fx.g), null === (Rk = hM) || void 0 === Rk || Rk.joined(), null === (Pk = cM) || void 0 === Pk || Pk.joined(), (0, Xk.O)("wasm_joined", Tk), lM.reach("joined", Tk), mk.warmBeforeJoin(new Uint32Array, PQ.n.Joined), setTimeout((() => {
                jj === Lk && (0, Xk.q)()
              }), 0), kn(), console.info(`${Cd} joined ${kk.roomName} as ${Lk.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Sk = vj;
            vj = null, null !== Sk && Pn(vk, Sk.mask, Sk.frames);
            const uk = Oj.get(Lk.conn);
            return Oj.clear(), void 0 !== uk && (gn(null), un(Lk.conn, uk.code, uk.reason)), Lk
          } finally {
            var Lk;
            null === hk || void 0 === hk || hk.removeEventListener("abort", nk), nj === jk && Un(jj, null), (null === (Lk = Sj) || void 0 === Lk ? void 0 : Lk.join) === jk && (Sj = null)
          }
          var ik
        }(kk.target, {
          signal: Jk,
          rejoin: ck(kk.target),
          early: Zk,
          pageReady: Hk
        });
        return nk = !0, {
          kind: "joined",
          game: Mk
        }
      } catch (uk) {
        if (uk instanceof DOMException && "AbortError" === uk.name || dk()) return {
          kind: "Nm"
        };
        if (OM) return {
          kind: "stopped"
        };
        if (Ej && (Ej = !1, await xk().catch((kk => {
            console.warn(`${Cd} the cached traffic code could not be dropped`, kk)
          }))), !BM && null === await JZ) return {
          kind: "stopped"
        };
        if (uk instanceof Cm.b) return hk(uk, performance.now() - ek), {
          kind: "failed",
          error: uk,
          reloading: !1
        };
        const kk = uk instanceof Mm.b && uk.code === Qk.c.outdatedVersion.code,
          mk = () => null === jj,
          Gk = await uX({
            site: yQ.JOIN_SITE,
            error: uk,
            outdated: kk
          }, (() => {
            hk(uk, performance.now() - ek)
          }), {
            stillWanted: mk
          });
        return {
          kind: "failed",
          error: uk,
          reloading: Gk
        }
      } finally {
        var Sk;
        nk || Mk.end(), Px.c.releaseHold(jk);
        const kk = null === (Sk = Zk) || void 0 === Sk ? void 0 : Sk.release();
        kk && (0, yQ.reportUnusedSeat)(kk, QZ)
      }
    }

    function hn(kk) {
      return kk ? function(kk, mk) {
        const Gk = kk.room.metadata;
        if ("object" !== typeof Gk || null === Gk || !("lightingOverride" in Gk)) return;
        const Qk = Gk.lightingOverride;
        return "boolean" === typeof Qk ? Qk : null === Qk ? mk : void 0
      }(kk, Rm.b.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function cn(kk, mk) {
      return kk.stack = mk.stack, kk
    }

    function xn(kk) {
      return kk.session ? UZ.forJoin(kk.session.gameNameWithVariation) : Promise.resolve()
    }

    function Hn(kk, mk) {
      UZ.ahead(kk, mk)
    }

    function Jn(kk, mk) {
      return (0, jG.y)(mk), new Promise(((Gk, Qk) => {
        const hk = () => {
          Qk((0, jG.i)(mk))
        };
        mk.addEventListener("abort", hk, {
          once: !0
        }), kk.then((kk => {
          mk.removeEventListener("abort", hk), Gk(kk)
        }), (kk => {
          mk.removeEventListener("abort", hk), Qk(kk)
        }))
      }))
    }

    function dn() {
      Zn(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function Zn(kk) {
      var mk, Gk, Qk;
      let hk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var ck;
      (null !== jj && Xn(), Ke(null === kk ? "left" : "replaced"), null === kk && lM.done(), null === (mk = cM) || void 0 === mk || mk.left(), function() {
        const kk = qj;
        null !== kk && fn(kk, "left")
      }(), null === MZ || MZ.left) || (MZ.left = !0, null === (ck = (0, mm.i)()) || void 0 === ck || ck.socketLeft(), (0, nk.q)({
        websocketUrl: null
      }));
      nj && (0, jG.n)(nj, new DOMException("the join was left", "AbortError")), qn(null !== kk), null === (Gk = wZ) || void 0 === Gk || Gk.leave();
      const xk = jj;
      null !== kk && Px.c.setGame(kk.game), Un(null, null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.controller) && void 0 !== Qk ? Qk : null), (0, Ix.c)().leave(hk), null === xk || void 0 === xk || xk.leave(), null === kk && (nn = !0, en()), pn(0), (0, hG.h)()
    }

    function jn() {
      return null !== rd && 0 !== (rd.headerWord(HQ.R.LoadSteps) & HQ.ab.PlayerBound) && mX() && !TM.isShown()
    }

    function Mn() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const mk = performance.now();
      return (0, SQ.n)(kk, mk - uj, mk - Dj)
    }
    let nn = !1;

    function en() {
      const kk = rd;
      !nn || kj || DM || (nn = !1, OM || null === kk || kk.isStopped || kk.releaseLeftGame())
    }

    function Xn() {
      if (null !== mM) try {
        mM.joinedGameChanging()
      } catch (kk) {
        ie(kk)
      }
    }

    function Un(kk, mk) {
      null !== mk && mk !== nj && (iM = document.hidden), null === kk ? IM.end() : null === jj && IM.join(jn), kk !== jj && Xn(), jj = kk, nj = mk, RM.joined(kk), null === jj && null === nj || (nn = !1), null === jj && null === nj && Px.c.setGame(void 0)
    }

    function gn(kk) {
      Un(kk, nj)
    }

    function pn(kk) {
      const mk = rd;
      return null !== Nd && !OM && null !== mk && !mk.isStopped && (!!Nd(Mm.e, 0, (0, Mm.p)(kk)) && (hj = !0, 0 === kk || kj || we(mk, !1, "all"), !0))
    }

    function qn() {
      var kk, mk;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, mh.i)();
      const Gk = null !== (kk = null === (mk = pj) || void 0 === mk ? void 0 : mk.overflow) && void 0 !== kk ? kk : null;
      pj = null, null !== Gk && (0, yQ.reportEventOverflow)(Gk, QZ)
    }

    function Cn() {
      null !== jj || null !== nj ? dn(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : Bn()
    }

    function Rn(kk, mk) {
      console.warn(`${Cd} the event buffer refused records in ${mk} frames (categories ${kk})`), OM || (null !== pj ? Pn(pj, kk, mk) : null !== nj && function(kk, mk, Gk) {
        var Qk;
        const hk = function(kk, mk) {
          return null === kk ? "drop" : kk.activated ? "keep" : 0 !== (mk & HQ.G.NetSession) ? "fail" : "drop"
        }((null === (Qk = Sj) || void 0 === Qk ? void 0 : Qk.join) === kk ? Sj : null, mk);
        "keep" === hk ? vj = {
          mask: mk,
          frames: Gk
        } : "fail" === hk && (0, jG.n)(kk, new Error("the join's net session was lost to an event overflow"))
      }(nj, kk, mk))
    }

    function Pn(kk, mk, Gk) {
      const Qk = kk.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Qk.frames += Gk, Qk.acks++, Qk.mask |= mk;
      const hk = function(kk, mk, Gk) {
        if (0 === (kk & HQ.G.NetSession)) return "none";
        const Qk = null !== mk.rejoinedAt && Gk - mk.rejoinedAt < Wc;
        return null === mk.rejoin || Qk ? "fail" : "rejoin"
      }(mk, kk, performance.now());
      "none" !== hk && queueMicrotask((() => {
        if (pj !== kk) return;
        const mk = "rejoin" === hk && Mn();
        Qk.outcome = mk ? "rejoined" : "failed", Dn(function(kk, mk) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: kk,
            automaticallyReconnect: mk,
            requiresRefresh: !1
          }
        }(null !== kk.rejoin, mk), kk.rejoin, mk), dn(), mk && (Tj = performance.now())
      }))
    }

    function Ln() {
      uM && function(kk, mk) {
        let {
          mesh: Gk,
          worldgen: Qk,
          modelPool: hk
        } = kk;
        "landingPage" === mk ? (null === Gk || void 0 === Gk || Gk.stopWorkers(), null === Qk || void 0 === Qk || Qk.stopWorker(), null === hk || void 0 === hk || hk.stopWorkers()) : ((0, Rm.h)(mk) || "inGame" === mk) && (null === Gk || void 0 === Gk || Gk.restartWorkers(), null === hk || void 0 === hk || hk.startWorkers())
      }({
        mesh: lZ,
        worldgen: eZ,
        modelPool: IZ
      }, Rm.b.get("gameState"))
    }

    function In(kk) {
      DM = kk, aM && Tn(aM, kk), en()
    }

    function Tn(kk, mk) {
      kk.style.visibility = mk ? "visible" : "hidden"
    }

    function vn(kk) {
      var mk;
      const Gk = kk.roomName,
        Qk = null !== (mk = kk.joinOptions.lobbyName) && void 0 !== mk ? mk : null;
      return () => {
        Gn(Gk, Qk)
      }
    }

    function Sn() {
      return Gk.e(156).then((() => Gk(55342))).then((kk => {
        let {
          invalidateGuestTrafficCode: mk
        } = kk;
        return mk()
      })).catch((kk => {
        console.warn(`${Cd} the cached traffic code could not be dropped`, kk)
      }))
    }

    function un(kk, mk, Gk) {
      var hk, ck, xk;
      let Hk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (OM) return;
      if ((null === (hk = pj) || void 0 === hk ? void 0 : hk.conn) !== kk) return void(null !== nj && Oj.set(kk, {
        code: mk,
        reason: Gk
      }));
      Ke("lost");
      const Jk = (null === (ck = oM) || void 0 === ck ? void 0 : ck.conn) !== kk,
        {
          rejoin: dk,
          game: Zk,
          joinedAt: jk
        } = pj;
      qn(), Fn();
      const Mk = (0, Zm.h)(mk, (0, Ac.g)(kk));
      if (console.info(`${Cd} the game's connection closed with code ${mk} (${null!==(xk=Mk.name)&&void 0!==xk?xk:"unrecognised"})`), mk === Qk.c.gameOrPluginKick.code || Hk || (0, yQ.reportDisconnect)(Mk, QZ, {
          closeReason: Gk,
          sinceJoinedMs: performance.now() - jk,
          game: Zk
        }), Mk.requiresRefresh) {
        const kk = "outdatedVersion" === Mk.name,
          Gk = new Error(`the game's connection closed with code ${mk}`),
          Qk = () => null === pj && null === nj;
        return void uX({
          site: yQ.JOIN_SITE,
          error: Gk,
          outdated: kk
        }, (() => {
          Qk() && Dn(Mk, null, !1)
        }), {
          stillWanted: Qk
        })
      }
      const nk = Mk.canReconnect ? dk : null,
        ek = null !== nk && (Mk.automaticallyReconnect || Jk && iM && "inactivity" === Mk.name) && Mn(mk);
      Dn(Mk, nk, ek)
    }

    function Dn(kk, mk, Gk) {
      var hk;
      let ck = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (YM) return;
      Px.c.unwantedLeave(Gk && null !== mk && 0 === wj.size), null === (hk = aj) || void 0 === hk || hk.abort();
      const xk = new AbortController;
      aj = xk;
      const Hk = null === mk ? null : () => {
        xk.signal.aborted || (xk.abort(), mk())
      };
      if (Gk && null !== Hk) {
        const mk = kk.code === Qk.c.roomOutOfMemory.code;
        uj = performance.now(), mk && (Dj = uj);
        const Gk = new VG.e(SQ.d, (() => {
          uj = performance.now(), mk && (Dj = uj), Hk()
        }));
        xk.signal.addEventListener("abort", (() => {
          Gk.stop()
        }))
      }
      const Jk = {
        code: kk.code,
        name: kk.name,
        reason: kk.reason,
        reasonKey: ck.reasonKey,
        reconnect: Hk,
        reconnecting: Gk,
        requiresRefresh: kk.requiresRefresh,
        canPlayAgain: ck.canPlayAgain
      };
      if (wj.size > 0)
        for (const Qk of [...wj]) try {
          Qk(Jk)
        } catch (dk) {
          console.error(`${Cd} an unwanted-leave listener threw`, dk)
        } else bm((0, Em.g)(kk, null !== Hk, Gk), xk.signal).then((mk => {
          mk && (null !== Hk ? Hk() : kk.requiresRefresh && (0, om.f)())
        }))
    }
    const an = {
      attachSocket: kk => tn(kk),
      onConnection: kk => (Kj.add(kk), () => {
        Kj.delete(kk)
      }),
      sendRaw: (kk, mk) => {
        const Gk = MZ;
        return null !== Gk && Gk.conn === kk && hX(Gk, mk)
      },
      leaveRoom: pn,
      closeSocket: kk => {
        var mk;
        (null === (mk = MZ) || void 0 === mk ? void 0 : mk.conn) === kk && Bn()
      },
      flushNet: Nn
    };

    function wn(kk) {
      var mk;
      let {
        aux: Gk,
        payload: Qk
      } = kk;
      null === (mk = rd) || void 0 === mk || mk.queueOptions(Gk, Qk)
    }

    function En(kk, mk) {
      wn(function(kk, mk) {
        return yx = kk ? {
          preventMovement: mk
        } : null, kk ? Fx(mk) : {
          aux: xQ.wc.AdEnd,
          payload: Ax
        }
      }(kk, mk))
    }

    function Yn(kk) {
      var mk;
      Jj = kk, null === (mk = rd) || void 0 === mk || mk.setUiPrefs(kk)
    }

    function On(kk, mk) {
      GZ.setMaster(kk, mk)
    }

    function Kn(kk) {
      var mk;
      dj = kk, null === (mk = rd) || void 0 === mk || mk.setEnvPrefs(kk)
    }

    function bn(kk) {
      var mk;
      Zj = kk, null === (mk = rd) || void 0 === mk || mk.setLookPrefs(kk)
    }

    function tn(kk) {
      var mk;
      let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(kk.url).origin,
        Qk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (kk.readyState === WebSocket.CLOSING || kk.readyState === WebSocket.CLOSED) return console.warn(`${Cd} a closing or closed socket can't be attached`), null;
      const hk = rd;
      if (!hk || hk.isStopped) return console.warn(`${Cd} no core is running to attach a socket to`), kk.close(), null;
      if (null === (0, mm.i)()) return console.warn(`${Cd} the game has not started to attach a socket to`), kk.close(), null;
      if (BZ > xQ.P) return console.warn(`${Cd} this core has attached all the sockets it can; reload to play on`), kk.close(), null;
      if (hj && !kj && (we(hk, !1, "all"), hk.isStopped || OM)) return kk.close(), null;
      Bn();
      const ck = BZ++;
      if (!Ge(hk, "open", ck, Qk ? xQ.uc.Resume : 0)) return kk.close(), null;
      Qk || sk.c.reset(), Sj = null === nj ? null : {
        join: nj,
        conn: ck,
        activated: !1
      }, kk.binaryType = "arraybuffer";
      const xk = new tQ((() => {
          ! function(kk, mk) {
            if (MZ !== mk || kk.isStopped || null === zn(mk, ud)) return;
            mk.detach(), MZ = null, Vn(kk, mk, ud, "", !0), mk.ws.close()
          }(hk, Hk)
        })),
        Hk = {
          ws: kk,
          conn: ck,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Qk,
          token: null,
          detach: () => {
            xk.dispose(), kk.removeEventListener("message", Jk), kk.removeEventListener("open", dk), kk.removeEventListener("close", Zk)
          }
        },
        Jk = kk => {
          if (kk.data instanceof ArrayBuffer) {
            var mk;
            const Gk = new Uint8Array(kk.data);
            xk.heard(), Hk.token = null !== (mk = (0, BQ.b)(Gk)) && void 0 !== mk ? mk : Hk.token,
              function(kk, mk, Gk) {
                RX(kk, (() => {
                  kk.rings.net.writeFrame(mk, Gk) || kk.crash(PQ.t, `a socket frame of ${Gk.byteLength} bytes did not fit the net-in ring`)
                }));
                const Qk = kk.rings.net.cursor >= Sd;
                !TX() && (Qk || kk.netWrittenSinceFrame >= vd) && we(kk, !1, document.hidden ? "all" : "budget", !0, "socket");
                SX(kk)
              }(hk, ck, Gk)
          }
        },
        dk = () => {
          Qk || (0, Xk.O)("wasm_socket_open", performance.now());
          for (const mk of Hk.pending.splice(0)) kk.send(mk);
          Hk.pendingBytes = 0
        },
        Zk = kk => {
          if (MZ === Hk && hk.rings.net.cursor > 0 && we(hk, !1, "all"), MZ === Hk) {
            if (Hk.detach(), MZ = null, Vn(hk, Hk, kk.code, kk.reason) || Wn(hk, Hk)) return;
            Ge(hk, "close", ck), An(ck, Hk.left), un(ck, kk.code, kk.reason)
          }
        };
      return kk.addEventListener("message", Jk), kk.addEventListener("open", dk), kk.addEventListener("close", Zk), MZ = Hk, null === (mk = (0, mm.i)()) || void 0 === mk || mk.socketAttached(ck), (0, nk.q)({
        websocketUrl: Gk
      }), ck
    }

    function Bn() {
      const kk = MZ;
      if (!kk) return;
      const mk = rd,
        Gk = kk.resume;
      Gk && (Nn(), MZ !== kk) || (MZ = null, kk.detach(), kk.ws.close(), null !== mk && (Wn(mk, kk) || Gk && Vn(mk, kk, Dd)) || (null !== mk && Ge(mk, "close", kk.conn), An(kk.conn, kk.left)))
    }

    function Nn() {
      const kk = rd;
      null !== kk && !kk.isStopped && !OM && !kj && kk.rings.net.cursor > 0 && we(kk, !1, "all")
    }

    function Wn(kk, mk) {
      var Gk;
      if (!mk.resume) return !1;
      const Qk = qj;
      return null !== Qk && null !== mk.token && "" !== mk.token && (Qk.pendingHold = {
        conn: mk.conn,
        token: `${Qk.roomId}:${mk.token}`
      }), Ge(kk, "close", mk.conn), null === (Gk = (0, mm.i)()) || void 0 === Gk || Gk.socketDetached(mk.conn), !0
    }

    function Vn(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const ck = zn(mk, Gk);
      if (null === ck) return !1;
      const {
        held: xk,
        token: Hk,
        game: Jk,
        joinedAt: dk
      } = ck;
      if (!Ge(kk, "close", mk.conn, xQ.T.Held)) return !0;
      console.warn(`${Cd} the game's connection ${hk?"went silent":`dropped with code ${Gk}`}, holding it`);
      const Zk = {
        closeReason: Qk,
        sinceJoinedMs: performance.now() - dk,
        game: Jk
      };
      return (0, yQ.reportDisconnect)((0, Zm.h)(Gk), QZ, Zk, hk ? "silent" : void 0), xk.heldConn = mk.conn, xk.dropCode = Gk, xk.pendingHold = {
        conn: mk.conn,
        token: `${xk.roomId}:${Hk}`
      }, kj || we(kk, !1, "all"), !0
    }

    function zn(kk, mk) {
      const Gk = qj,
        hk = pj,
        ck = kk.token;
      return null === Gk || null === hk || OM || kk.left || hk.conn !== kk.conn || null === ck || "" === ck ? null : (0, Qk.i)(mk) && Gk.resume.canHoldSeat() ? {
        held: Gk,
        token: ck,
        game: hk.game,
        joinedAt: hk.joinedAt
      } : null
    }

    function An(kk, mk) {
      var Gk;
      null === (Gk = (0, mm.i)()) || void 0 === Gk || Gk.closeGame(kk), (0, zx.d)().close(kk), mk || (0, nk.q)({
        websocketUrl: null
      })
    }

    function yn() {
      const kk = Ij;
      if (null === kk) return;
      const mk = (0, mm.i)();
      OM || null === mk || mk.pE(kk) ? Ij = null : performance.now() - cj.pause >= Od && (cj.pause = performance.now(), console.warn(`${Cd} the cmd ring had no room for SetPaused(${kk}): written before the next frame`))
    }

    function Fn() {
      const kk = qj;
      qj = null, null === kk || void 0 === kk || kk.resume.dispose()
    }

    function fn(kk, mk) {
      var Gk, Qk;
      const {
        heldConn: hk
      } = kk, ck = kk.resume.resumingConn;
      kk.heldConn = 0, kk.pendingHold = null, qj === kk && (qj = null), "left" === mk ? kk.resume.leave() : kk.resume.dispose(), 0 === ij || (null === (Gk = MZ) || void 0 === Gk ? void 0 : Gk.conn) !== ij || "left" === mk && (null === (Qk = jj) || void 0 === Qk ? void 0 : Qk.conn) === ij || me(ij), "gaveUp" === mk && 0 !== ck && me(ck), 0 !== hk && "refused" !== mk && (console.info(`${Cd} the game held through its drop ${"left"===mk?"was left":"is given up"}`), null === rd || rd.isStopped || Ge(rd, "close", hk), An(hk, !1))
    }

    function rn(kk, mk) {
      const Gk = mk.indexOf(":");
      return {
        roomId: Gk < 0 ? kk.roomId : mk.slice(0, Gk),
        roomToken: mk.slice(Gk + 1)
      }
    }

    function sn(kk) {
      (0, lk.logClientMeasurement)("join_preload", kk, {
        client: "wasm"
      })
    }

    function ke(kk) {
      var mk;
      Cj = kk;
      const Gk = kk.replayOffer && Lj !== kk.conn;
      Pj = Gk ? kk.conn : 0, oj = Gk || Rj.has(kk.conn) ? 0 : kk.conn, tk.admitted(), kk.conn === ij && (ij = 0);
      const Qk = qj;
      null !== Qk && (null === (mk = pj) || void 0 === mk ? void 0 : mk.conn) === kk.conn && Qk.resume.onInitialInfo(kk)
    }

    function me(kk) {
      var mk;
      const Gk = MZ;
      (null === Gk || void 0 === Gk ? void 0 : Gk.conn) === kk && (Gk.left = !0, null === (mk = (0, mm.i)()) || void 0 === mk || mk.socketLeft(), (0, nk.q)({
        websocketUrl: null
      }), pn(kk) ? setTimeout((() => {
        MZ === Gk && Bn()
      }), Mm.d) : Bn())
    }

    function Ge(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        hk = !1;
      return RX(kk, (() => {
        const {
          net: ck
        } = kk.rings;
        hk = "open" === mk ? ck.writeOpen(Gk, Qk) : ck.writeClose(Gk, Qk), hk || kk.crash(PQ.t, `a socket ${mk} did not fit the net-in ring`)
      })), hk
    }

    function Qe(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const hk = "noContext" === mk ? "noContext" : "blockedAfterLoss" === mk ? "graphicsLost" : kk;
      (0, yQ.showUnsupported)(hk, "unsupported", Gk, {
        ...Qk,
        decline: mk
      })
    }
    const he = 1500;

    function ce(kk) {
      return (0, qQ.I)(kk) && (0, qQ.L)(kk)
    }
    const xe = "wasmNoContextWaited";

    function He(kk, mk) {
      const Gk = (0, qQ.L)(kk),
        Qk = Gk ? (0, qQ.dc)() : "",
        hk = mk || (0, qQ.Qb)(Qk) ? "blockedAfterLoss" : Gk ? "noContext" : "unsupported",
        ck = `No WebGPU or WebGL2, and WebGL1 lacks ${kk.missing.join(", ")}`;
      return {
        decline: hk,
        detail: "" === Qk ? ck : `${ck}; ${Qk}`,
        details: {
          missing: kk.missing.join(",")
        },
        retries: "unsupported" !== hk && uM
      }
    }
    const Je = "; again after a reload";

    function de() {
      try {
        xX()
      } catch (kk) {
        console.warn(`${Cd} stopping before the reload threw`, kk)
      }
    }

    function Ze(kk) {
      console.warn(`${Cd} ${kk}: reloading once more onto the wasm client`), (0, tx.u)(), (0, yQ.flushCrashReports)(om.c).then(om.f, om.f)
    }

    function je() {
      return uM && "address" !== mG.p.reason
    }

    function Me(kk, mk, Gk, Qk) {
      return zj(kk, mk, Gk, Qk)
    }

    function ne() {
      null === Fj || null === rd || rd.isStopped || OM || null !== vZ || null === Nd || (vZ = Fj(Nd, Ue, ge().follow))
    }

    function ee() {
      var kk, mk, Gk;
      return null !== (kk = null === (mk = kZ) || void 0 === mk || null === (Gk = mk.textures) || void 0 === Gk ? void 0 : Gk.files()) && void 0 !== kk ? kk : null
    }

    function Xe(kk) {
      ge().follow((mk => {
        null !== mk && Promise.all([Promise.all([Gk.e(297), Gk.e(62)]).then((() => Gk(55391))), (0, tx.S)()]).then((kk => {
          let [{
            followPagePackFiles: Gk
          }, Qk] = kk;
          const hk = null === Qk || (0, qQ.I)(Qk) ? "webgl" : Qk.backend;
          Gk(mk, Rx.f, hk, (kk => {
            Rx.f.setPageFiles(kk)
          }), Ue)
        }), (mk => {
          console.warn(`${Cd} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, mk), kk()
        }))
      }))
    }

    function Ue(kk, mk) {
      console.warn(`${Cd} ${kk}`, mk)
    }

    function ge() {
      return sd ??= new jH({
        load: kk => Promise.all([Gk.e(297), Gk.e(77)]).then((() => Gk(55396))).then((mk => {
          let {
            startPageTexturePackFeed: Gk
          } = mk;
          return Gk(Ue, kk)
        })),
        store: Vk.f,
        Ej: kk => {
          JZ.then((() => {
            (0, yQ.reportTexturePackFeedLoadFailure)(kk, QZ)
          }))
        }
      }), sd
    }
    const le = kk => ge().follow(kk);

    function pe() {
      return ge().loaded()
    }
    const qe = function(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          hk = 0;
        return async function(ck, xk) {
          let Hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Jk = ++hk,
            dk = Qk() + mk,
            Zk = await
          function(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Qk => {
              const hk = setTimeout((() => {
                Qk(null), kk.then((kk => {
                  null !== kk && (kk.joinedWithout(), Gk(kk))
                }))
              }), mk);
              kk.then((kk => {
                clearTimeout(hk), Qk(kk)
              }))
            }))
          }(kk(ck), mk, (kk => {
            Jk === hk && Hk() && xk(kk, Qk() + mk).catch((kk => {
              Gk("the texture pack step after the join failed", kk)
            }))
          }));
          return null === Zk ? null : xk(Zk, dk)
        }
      }((kk => (0, Nm.j)(kk) ? ge().request() : ge().forJoin()), ZH.b, Ue),
      Ce = function(kk, mk) {
        let Gk = !1;
        return {
          setGamePackConfirm: kk => {
            Gk = null !== kk, mk(kk)
          },
          packStep: (mk, Qk, hk) => kk(mk, Qk, (() => Gk && hk()))
        }
      }(qe, (kk => {
        ge().setGamePackConfirm(kk)
      }));

    function oe(kk) {
      Ce.setGamePackConfirm(kk)
    }

    function Re() {
      if (OM || null !== mM || null === fj || null === kM) return;
      const {
        backend: kk,
        canvas: mk,
        fallbackReason: Gk,
        adapterVendor: Qk
      } = kM, hk = fj;
      fj = null;
      try {
        mM = hk({
          backend: kk,
          canvas: mk,
          fallbackReason: Gk,
          adapterVendor: Qk,
          joinedGame: () => OM ? null : jj,
          canSend: () => !OM && null !== jj && jj.conn === oj,
          inGame: Le,
          shaderPackReach: () => {
            var kk, mk;
            return null !== (kk = null === (mk = wZ) || void 0 === mk ? void 0 : mk.reachInJoinedGame()) && void 0 !== kk ? kk : null
          },
          shaderPackImpl: () => {
            var kk, mk;
            return null !== (kk = null === (mk = wZ) || void 0 === mk ? void 0 : mk.implInJoinedGame()) && void 0 !== kk ? kk : null
          },
          shaderPackSpotFrames: () => {
            var kk, mk;
            return null !== (kk = null === (mk = rd) || void 0 === mk ? void 0 : mk.shaderPackSpotFrames()) && void 0 !== kk ? kk : null
          },
          wW: () => SZ,
          msaa: () => sj > 1,
          writeCmd: (kk, mk, Gk) => null !== Nd && Nd(kk, mk, Gk),
          sendWrittenCmds: De,
          takeFailedMeshJobs: () => {
            var kk, mk;
            return null !== (kk = null === (mk = lZ) || void 0 === mk ? void 0 : mk.takeFailedMeshJobs()) && void 0 !== kk ? kk : 0
          },
          readLoadCounts: kk => {
            var mk, Gk;
            return null !== (mk = null === (Gk = rd) || void 0 === Gk ? void 0 : Gk.readLoadCounts(kk)) && void 0 !== mk && mk
          },
          readWorldgenCounts: kk => {
            var mk, Gk;
            return null !== (mk = null === (Gk = rd) || void 0 === Gk ? void 0 : Gk.readWorldgenCounts(kk)) && void 0 !== mk && mk
          },
          mainStalled: (kk, mk, Gk, Qk) => {
            (0, yQ.reportMainStall)(kk, mk, Gk, Qk, QZ)
          },
          zW: kk => {
            var mk, Gk, Qk;
            return null !== (mk = null === (Gk = Wj) || void 0 === Gk || null === (Qk = Gk.zW) || void 0 === Qk ? void 0 : Qk.call(Gk, kk)) && void 0 !== mk ? mk : -1
          }
        })
      } catch (ck) {
        console.error(`${Cd} the frame telemetry didn't start`, ck)
      }
    }

    function Pe(kk, mk) {
      try {
        var Gk, Qk, hk;
        const ck = bj && null !== (Gk = null === (Qk = rd) || void 0 === Qk || null === (hk = Qk.lastHeader) || void 0 === hk ? void 0 : hk.renderPending) && void 0 !== Gk ? Gk : 0;
        (0, Pc.k)(mk, kk, Le() && !(null !== yx), ck)
      } catch (ck) {
        (0, Pc.F)(), console.error(`${Cd} the quality steps stopped`, ck)
      }
    }

    function Le() {
      return null !== jj && oM === jj && !OM
    }

    function ie(kk) {
      const mk = mM;
      mM = null;
      try {
        null === mk || void 0 === mk || mk.stop()
      } catch {}
      console.error(`${Cd} the frame telemetry threw: it stops`, kk)
    }

    function Ie(kk) {
      var mk, Gk, Qk, hk;
      if ((0, zx.d)().fire(kk), "message" === kk.type) {
        if (Gj++, kk.ej === xQ.cd.ERROR && null !== nj) {
          var ck;
          const {
            text: mk,
            dropsCache: Gk
          } = (0, Zm.n)((new TextDecoder).decode(kk.payload));
          Ej ||= Gk, (null === (ck = Sj) || void 0 === ck ? void 0 : ck.conn) === kk.conn && (Yj = mk)
        } else if (kk.ej === HQ.rc.ResumeComplete) {
          var xk;
          Lj = kk.conn, kk.conn === Pj && (Pj = 0, oj = Rj.has(kk.conn) ? 0 : kk.conn), null === (xk = qj) || void 0 === xk || xk.resume.onResumeComplete(kk.conn)
        }
        return
      }
      kk.phase === xQ.X.Left ? Qj = kk.conn : kk.phase === xQ.X.Activated && (null === (mk = Sj) || void 0 === mk ? void 0 : mk.conn) === kk.conn ? Sj.activated = !0 : kk.phase === xQ.X.Resumed ? function(kk) {
        var mk, Gk;
        ij = kk;
        const Qk = qj;
        if (null === Qk || 0 === Qk.heldConn || (null === (mk = MZ) || void 0 === mk ? void 0 : mk.conn) !== kk || !MZ.resume || null === pj) return;
        console.info(`${Cd} the game resumed on conn ${kk}, waiting for its InitialInfo`);
        const hk = Qk.heldConn;
        Qk.heldConn = 0, MZ.resume = !1, pj.conn = kk, (null === (Gk = gj) || void 0 === Gk ? void 0 : Gk.conn) === hk && (gj = {
          conn: kk,
          info: gj.info
        }), sk.c.apply({
          shopInfo: null,
          _shopVersion: Wm.e
        })
      }(kk.conn) : kk.phase === xQ.X.Held ? function(kk) {
        var mk;
        const Gk = qj,
          Qk = null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.pendingHold) && void 0 !== mk ? mk : null;
        if (null !== Gk && null !== Qk && Qk.conn === kk) return Gk.pendingHold = null, Gk.heldConn = kk, ij = 0, console.warn(`${Cd} the core holds the game, reconnecting`), void Gk.resume.onDropped(Qk.token);
        if (kk === ij) {
          ij = 0;
          const mk = rd;
          null === mk || mk.isStopped || (console.info(`${Cd} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Ge(mk, "close", kk))
        }
      }(kk.conn) : kk.phase === xQ.X.Closed && (null === (Gk = qj) || void 0 === Gk || null === (Qk = Gk.pendingHold) || void 0 === Qk ? void 0 : Qk.conn) === kk.conn && (qj.heldConn === kk.conn ? function(kk) {
        const mk = kk.heldConn,
          Gk = kk.dropCode;
        fn(kk, "refused"), console.info(`${Cd} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          An(mk, !1), un(mk, Gk, "", !0)
        }))
      }(qj) : qj.pendingHold = null), kk.phase !== xQ.X.Held && kk.phase !== xQ.X.Left && kk.phase !== xQ.X.Closed || (Rj.add(kk.conn), kk.conn === oj && (oj = 0));
      const Hk = Object.keys(xQ.X).find((mk => xQ.X[mk] === kk.phase)),
        Jk = 0 === kk.code ? "" : ` (code ${kk.code})`;
      console.info(`${Cd} conn ${kk.conn}: ${null!==Hk&&void 0!==Hk?Hk:kk.phase}${Jk}, ${Gj} raw messages so far`), (null === (hk = jj) || void 0 === hk ? void 0 : hk.conn) !== kk.conn || kk.phase !== xQ.X.Left && kk.phase !== xQ.X.Closed || gn(null), Uj !== kk.conn || kk.phase !== xQ.X.Left && kk.phase !== xQ.X.Closed || (Uj = null, null === jj && null === nj && Px.c.setGame(void 0));
      for (const Zk of [...Kj]) try {
        Zk(kk.conn, kk.phase, kk.code)
      } catch (dk) {
        (0, JQ.o)(dk, `${Cd} a connection listener threw`)
      }
    }

    function Te(kk, mk, Gk, Qk, hk, ck) {
      var xk;
      if ((0, tx.d)()) return;
      const Hk = mk === xQ.pd.WEBGPU,
        Jk = Qk === xQ.pd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        dk = Qk === xQ.pd.RESTORE_LOST,
        Zk = (0, oQ.g)(Wj),
        jk = Hk && "lost" === Jk && function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, pG.n)((0, gG.i)()),
            Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== mk || void 0 === kk || !(0, LG.v)(kk)) && (0, GG.c)(IG, Gk, TG)
        }(null === Zk || void 0 === Zk ? void 0 : Zk.message),
        nk = Hk && (0, pG.r)(Bj.adapter, Gk, "lost" === Jk, dk && !jk);
      null === (xk = QM) || void 0 === xk || xk.reload(Hk, Gk, Jk, null === Zk || void 0 === Zk ? void 0 : Zk.message);
      const ek = Hk && !jk ? (0, qQ.Ub)(Jk, hk, Zk) : null;
      if (null !== ek) {
        (0, yQ.countRenderLost)(Jk, Zk, Bj);
        const mk = void 0 === Zk ? "" : ` (${Zk.message})`;
        return void kk.crash(yQ.RENDER_RELOAD_SITE, new Error(`${(0,yQ.renderReloadMessage)("webgpu",Jk,Gk)} and ${ek}${mk}`))
      }
      const Xk = Hk ? "webgpu" : "webgl1" === ck ? "webgl1" : "webgl";
      if ("lost" === Jk && (0, tx.A)(), !Hk) {
        if (vM.gaveUp(), !(0, mG.k)()) {
          (0, yQ.countRenderLost)(Jk, Zk, Bj);
          const mk = void 0 === Zk ? "" : ` (${Zk.message})`;
          return void kk.crash(yQ.RENDER_RELOAD_SITE, new yQ.GraphicsLostError(`${(0,yQ.renderReloadMessage)(Xk,Jk,Gk)} and ${mG.f}${mk}`))
        }
        console.warn(`${Cd} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, yQ.reportRenderReload)(Xk, Gk, QZ, {
        from: "game",
        cause: Jk,
        restoreLost: dk,
        adapterRemembered: nk,
        error: Zk,
        context: Bj,
        session: gX(kk.sunShadowsHeld()),
        hiddenRestores: vG.c.restored,
        hiddenKillRetry: jk,
        hiddenRestoreFallback: Qk === xQ.pd.LOST ? vG.c.fallback : null
      }), (0, tx.u)();
      const Uk = (0, Mk.i)();
      let gk = !1;
      const lk = () => {
        gk || (gk = !0, Hk && "lost" !== Jk ? ue() : SM.reload(ue, Hk))
      };
      let pk = null;
      const qk = (0, Mk.v)((() => {
        null !== pk && clearTimeout(pk), Uk ? setTimeout(lk, Se) : lk()
      }));
      !gk && Uk && (pk = setTimeout((() => {
        qk(), lk()
      }), ve))
    }
    const ve = 9e4,
      Se = 1e3;

    function ue() {
      (0, tx.u)(), SM.forget(), null === jj && null === nj || (0, Xh.g)(), queueMicrotask((() => {
        de(), (0, yQ.flushCrashReports)(om.c).then(om.f, om.f)
      }))
    }

    function De() {
      const kk = rd;
      null === kk || kk.isStopped || null === MZ || kj || !kk.hasPendingCommands() || we(kk, !1, "budget")
    }

    function ae(kk) {
      var mk;
      const Gk = jj;
      kk.persisted || null === Gk || (null === (mk = MZ) || void 0 === mk ? void 0 : mk.conn) !== Gk.conn || MZ.left || Gk.leave()
    }

    function we(kk, mk, Qk) {
      let hk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const xk = kj;
      kj = !0;
      try {
        const Hk = kk.rings.net.cursor >= Sd;
        Hk && "all" !== Qk && !document.hidden && MX("backlog", `a shown tab's net-in is ${kk.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(kk, mk, Qk, hk, ck, xk) {
          var Hk, Jk, dk, Zk, jk;
          if (OM) return !1;
          const Mk = "animationFrame" === ck && !xk,
            nk = performance.now();
          if (RX(kk, Ye), OM || kk.isStopped) return !1;
          GX() && bZ("modelsIn");
          yn(), NZ = performance.now();
          const ek = NZ;
          Qj = null, hj = !1, (0, km.Q)(), null === (Hk = PZ) || void 0 === Hk || Hk.beforeFrame(), Oc(NZ, kk), (0, km.I)(NZ, Oe), sZ = !0;
          const Uk = mk && mX();
          var lk;
          null !== hZ && null !== vG.c.beforeFrame(hZ, NZ, "game", Uk) && (null === (lk = Nj) || void 0 === lk || lk(kk));
          let pk;
          const qk = yZ;
          yZ = Mk ? AZ : zZ;
          try {
            pk = kk.frame(NZ, Uk, Qk)
          } finally {
            sZ = !1, yZ = qk
          }
          if (!pk) return !1;
          const Ck = kk.lastFrameKind;
          null === (Jk = QM) || void 0 === Jk || Jk.frame(kk, Ck, {
            enteredMs: nk,
            coreStartMs: ek,
            caller: ck,
            netAll: Qk,
            nested: xk,
            skippedAnimationFrames: mj
          }), xk || (mj = 0);
          rj.observe(null !== (dk = null === (Zk = kk.lastHeader) || void 0 === Zk ? void 0 : Zk.chunksCancelled) && void 0 !== dk ? dk : 0);
          const Rk = (0, RG.e)(Ck);
          (function(kk) {
            null !== yH && yH.afterFrame(performance.now(), kk)
          })(Rk), null === (jk = hM) || void 0 === jk || jk.frame(kk, NZ), mk && (LM = Rk);
          Rk && ((0, rm.c)(), (0, gG.c)(NZ), FZ = NZ, gM.frame(NZ), IM.end());
          if (null !== mM) try {
            mM.frameRan(kk, NZ, performance.now(), Ck)
          } catch (Lk) {
            ie(Lk)
          }
          "drawn" === Ck && kX() && function() {
            for (const kk of [...Ox]) kk()
          }();
          kk.forEachNetOut(QX);
          const Pk = MZ;
          null !== Qj && (null === Pk || void 0 === Pk ? void 0 : Pk.conn) === Qj && hX(Pk, Mm.f);
          se(kk), RM.watching && function(kk) {
            const mk = RM.frame(oM, kk.headerWord(HQ.R.LoadSteps));
            if (null === mk) return;
            setTimeout((() => {
              jj === mk && oM !== mk && (0, Xk.v)()
            }), 0)
          }(kk);
          (function(kk) {
            const mk = 0 !== (kk.headerWord(HQ.R.LoadSteps) & HQ.ab.JoinPreload);
            mk !== Xj && (Xj = mk, (0, yQ.setCrashAdPreload)(mk), (0, mh.V)())
          })(kk), mk && (! function(kk) {
            var mk, Qk, hk, ck, xk;
            if (null === jj || !mX()) return;
            const Hk = kk.headerWord(HQ.R.LoadSteps);
            null === UM || oM === jj && !UM.frame(NZ, 0 !== (Hk & HQ.cb.TerrainDrawn)) || (UM = null);
            if (0 === (Hk & HQ.ab.PlayerBound)) return;
            const Jk = kk.lastHeader,
              dk = !bj || 0 === (null === Jk || void 0 === Jk ? void 0 : Jk.renderPending);
            !ZM && dk && (ZM = !0, performance.mark(Td));
            if (oM === jj) return;
            const Zk = null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.firstView) && void 0 !== mk ? mk : xQ.rb.NotYet;
            if (bj && Zk === xQ.rb.NotYet) return void(0, Ch.m)();
            if (dM && (!0 !== (null === (Qk = (0, mm.i)()) || void 0 === Qk ? void 0 : Qk.isSessionLive) || !dk)) return;
            var jk;
            oM = jj, IM.shown(), (0, Ix.c)().view(), bj && null !== pj && (0, zc.h)(pj.game, null !== (jk = kk.firstViewTerrainCodes()) && void 0 !== jk ? jk : []);
            const Mk = jj;
            if (setTimeout((() => {
                if (jj === Mk) {
                  const kk = performance.now();
                  (0, Ch.l)((() => {
                    jj === Mk && (0, Xk.t)(kk)
                  }))
                }
              }), 0), null === (hk = wZ) || void 0 === hk || hk.playable(), function() {
                clearTimeout(jZ), jZ = setTimeout((() => {
                  Le() && iX((kk => {
                    let {
                      prefetchWorldgenWorker: mk
                    } = kk;
                    mk()
                  }))
                }), td)
              }(), NG(Mk, IX), dM) return;
            dM = !0, lM.done(), gM.shown(), performance.mark(fx.e), null === (ck = hM) || void 0 === ck || ck.view(), LH((() => IZ)), (0, Ah.u)("render") && Promise.all([Gk.e(104), Gk.e(65)]).then((() => Gk(7562))).then((kk => {
              let {
                renderDebugPlayable: mk
              } = kk;
              mk()
            }), (kk => {
              console.warn("The render debug topic didn't load", kk)
            }));
            const nk = Math.round(performance.now()),
              ek = kk.readViewQueuedPrograms();
            null !== ek && (0, Xk.O)("wasm_view_links", nk, (0, gk.Sb)(ek));
            const Uk = null === XM || null === nM ? 0 : Math.max(0, nM - XM),
              lk = null === XM ? null : Math.max(0, nk - XM),
              pk = bj ? kk.readFirstViewWait(Uk, null !== lk && void 0 !== lk ? lk : 0) : null;
            null !== pk && (0, Xk.K)(pk);
            let qk = null;
            if (bj && Zk !== xQ.rb.Drawn) {
              const mk = Zk === xQ.rb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Gk
                } = Fe(kk);
              if (console.warn(`${Cd} playable at ${nk} ms on the first view's ${mk} backstop, ${Gk}: it wasn't drawn whole in time`), qk = {
                  backstop: mk,
                  cause: Gk
                }, (0, Xk.O)("wasm_view_backstop", nk, `${mk}:${Gk}`), "long" === mk) {
                var Ck, Rk;
                const mk = null !== (Ck = null === (Rk = pj) || void 0 === Rk ? void 0 : Rk.game) && void 0 !== Ck ? Ck : "";
                UM = new Uh.d((() => {
                  const {
                    cause: Gk,
                    census: Qk
                  } = Fe(kk);
                  (0, yQ.reportFirstViewNoTerrain)(mk, Gk, Qk, QZ), (0, kG.v)("noTerrain")
                }))
              }
            } else console.info(`${Cd} playable at ${nk} ms${bj?"":" (no renderer)"}`);
            null === (xk = QM) || void 0 === xk || xk.playable({
              at: nk,
              sinceBoundMs: lk,
              rendererBound: bj,
              shownBy: qk
            }), setTimeout(yj, 0), (0, JG.h)().catch((kk => {
              console.error(`${Cd} item sprites didn't load, so item particles show the missing texture`, kk)
            })), ex.c.warm()
          }(kk), Rk && null !== jj && 0 !== (kk.headerWord(HQ.R.LoadSteps) & HQ.cb.MeshLanded) && (PM = jj), (0, Xx.n)(null !== jj && PM === jj && oM !== jj), (0, Xx.q)(null !== jj), (0, Xx.t)(null !== jj && oM === jj));
          (0, PQ.O)(kk, {
            worldgen: eZ,
            mesh: lZ
          }),
          function(kk) {
            kk.forEachEvent(bc);
            for (const mk of Kc) try {
              (0, ac.d)(mk)
            } catch (Lk) {
              if ((0, JQ.h)(Lk)) {
                kk.crashOn(PQ.j, Lk);
                break
              }
              console.error(`${Ec} an input action listener threw`, Lk)
            }
            Kc.length = 0
          }(kk), hk && (0, oG.d)();
          return !kk.isStopped
        }(kk, mk, "all" === Qk || Hk, hk, ck, xk)
      } finally {
        kj = xk, xk || (VZ = performance.now(), en())
      }
    }

    function Ee(kk) {
      console.error(`${Cd} a frame-start listener threw`, kk)
    }

    function Ye() {
      var kk, mk, Gk, Qk;
      null === (kk = iZ) || void 0 === kk || kk.drain(Nd, Wd), null === (mk = uZ) || void 0 === mk || mk.drain(Nd), null === (Gk = DZ) || void 0 === Gk || Gk.drain(performance.now()), Aj(Nd), null === (Qk = vZ) || void 0 === Qk || Qk.drain()
    }

    function Oe(kk) {
      console.error(`${Cd} a before-frame listener threw`, kk)
    }

    function Ke(kk) {
      var mk, Gk;
      const Qk = rd;
      if (null === Qk) return;
      if (Ne()) return void gM.shown();
      const hk = gM.end(kk, performance.now());
      if (null === hk) return;
      const {
        cause: ck,
        census: xk,
        loadSteps: Hk
      } = Fe(Qk), Jk = {
        cause: ck,
        bound: 0 !== (Hk & HQ.ab.PlayerBound),
        preload: 0 !== (Hk & HQ.ab.JoinPreload),
        startupLoaded: mX(),
        renderPending: null !== (mk = null === (Gk = Qk.lastHeader) || void 0 === Gk ? void 0 : Gk.renderPending) && void 0 !== mk ? mk : 0,
        wait: Qk.readFirstViewWait(0, 0),
        canvasEmpty: null !== kM && (0, gh.f)(kM.element, kM.canvas)
      };
      Jk.bound && null === Jk.wait && console.warn(`${Cd} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, yQ.reportFirstViewUnshown)(CM, hk, Jk, xk, QZ), "hidden" !== kk && "pagehide" !== kk || (0, yQ.flushCrashReports)(om.c)
    }

    function be() {
      document.hidden ? (iM = !0, Ke(Be())) : gM.pageShown(performance.now())
    }

    function te() {
      Ke(document.hidden ? Be() : "pagehide")
    }

    function Be() {
      return (0, IQ.e)(performance.now()) ? "ad" : "hidden"
    }

    function Ne() {
      var kk;
      return !0 === (null === (kk = rd) || void 0 === kk ? void 0 : kk.isStopped) || OM || (0, tx.d)()
    }

    function We() {
      var kk, mk, Gk;
      return null !== (kk = null !== (mk = null === (Gk = pj) || void 0 === Gk ? void 0 : Gk.game) && void 0 !== mk ? mk : ej) && void 0 !== kk ? kk : ""
    }

    function Ve() {
      pM || (pM = !0, lM.start(performance.now(), document.hidden, cZ && null !== rd ? "core_ready" : "boot") && (qM = !0, document.addEventListener("visibilitychange", Ae), window.addEventListener("pagehide", ye), uM && (Jk.l.subscribe("leftPlayPage", (() => {
        ze("left")
      })), Jk.l.subscribe("joinFailed", (() => {
        lM.done()
      }))), (0, yQ.warmCrashCounts)()))
    }

    function ze(kk) {
      var mk, Gk;
      if (Ne() || "left" !== kk && uM && !(0, iQ.f)(window.location.pathname)) return void lM.done();
      const Qk = performance.now(),
        hk = lM.end(kk, Qk);
      if (null === hk) return;
      const ck = null !== (mk = null === (Gk = (0, Mk.e)()) || void 0 === Gk ? void 0 : Gk.endedAt) && void 0 !== mk ? mk : null,
        xk = (0, Mk.i)() ? "showing" : null !== ck && ck >= Qk - hk.waitedMs ? "shown" : "none";
      (0, yQ.reportBootUnshown)(We(), hk, {
        matchmaking: (0, cG.e)(),
        pack: (0, Uk.b)(),
        videoAd: xk
      }, QZ), "hidden" !== kk && "pagehide" !== kk || (0, yQ.flushCrashReports)(om.c)
    }

    function Ae() {
      document.hidden ? ze("hidden") : lM.pageShown(performance.now())
    }

    function ye() {
      ze(document.hidden ? "hidden" : "pagehide")
    }

    function Fe(kk) {
      const mk = (0, mm.i)(),
        Gk = (0, mm.p)(),
        Qk = null === mk || null === Gk ? null : Gk.readDrawCensus(mk.api),
        hk = kk.headerWord(HQ.R.LoadSteps);
      return {
        cause: (0, Uh.m)(hk, Qk),
        census: Qk,
        loadSteps: hk
      }
    }
    const fe = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function re(kk) {
      return Object.entries(fe).filter((mk => {
        let [Gk] = mk;
        return 0 !== (kk & HQ.cb[Gk])
      })).map((kk => {
        let [, mk] = kk;
        return mk
      }))
    }

    function se(kk) {
      var mk;
      if (dM) return void
      function(kk) {
        var mk;
        const Gk = !0 === (null === (mk = Sj) || void 0 === mk ? void 0 : mk.activated) ? Sj.join : null,
          Qk = MM.take(kk.headerWord(HQ.R.LoadSteps), {
            activated: Gk,
            joining: nj,
            joined: null !== jj
          });
        if (0 === Qk) return;
        const hk = performance.now();
        for (const ck of re(Qk))(0, Xk.y)(ck, hk)
      }(kk);
      if (null === nM && mX() && (nM = performance.now()), null === jj || 0 === (kk.headerWord(HQ.R.LoadSteps) & HQ.ab.PlayerBound) ? XM = null : XM ??= performance.now(), null === nj && null === jj) return;
      null === nM || eM || (eM = !0, (0, Xk.O)("wasm_startup_loaded", nM));
      let Gk = 0;
      null !== jj ? Gk = -1 : !0 === (null === (mk = Sj) || void 0 === mk ? void 0 : mk.activated) && (Gk = ~HQ.cb.TerrainDrawn);
      const Qk = kk.headerWord(HQ.R.LoadSteps) & Gk & ~jM;
      if (0 === Qk) return;
      jM |= Qk;
      const hk = performance.now();
      0 !== (Qk & HQ.cb.PlayerChunk) && (lM.done(), gM.playerChunk(hk, document.hidden), CM = We(), (0, yQ.warmCrashCounts)());
      for (const ck of re(Qk))(0, Xk.O)(ck, hk)
    }

    function kX() {
      return bj && mX()
    }

    function mX() {
      return aZ && GX()
    }

    function GX() {
      return null === iZ || iZ.startupDone
    }

    function QX(kk, mk) {
      const Gk = MZ;
      (null === Gk || void 0 === Gk ? void 0 : Gk.conn) === kk ? hX(Gk, mk) : Hj++
    }

    function hX(kk, mk) {
      const {
        ws: Gk
      } = kk;
      return Gk.readyState === WebSocket.OPEN ? (Gk.send(mk), !0) : Gk.readyState === WebSocket.CONNECTING && kk.pendingBytes + mk.byteLength <= Yd ? (kk.pending.push(mk.slice()), kk.pendingBytes += mk.byteLength, !0) : (Hj++, !1)
    }

    function cX() {
      return null !== jj && kX()
    }

    function xX() {
      var kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk, lk;
      OM = !0, TM.stop(), IM.end(), (0, IH.endLookDebugTake)(), yH = null, Fn(), (0, km.O)().unlockPointer(), (0, km.L)(null), null === (kk = LZ) || void 0 === kk || kk(), LZ = null, null === (mk = (0, mm.p)()) || void 0 === mk || mk.followCursorAim(null), (0, oG.D)(), (0, mm.g)(), GZ.stop(), null === (Gk = xM) || void 0 === Gk || Gk(), xM = null, null === (Qk = HM) || void 0 === Qk || Qk(), HM = null, null === (hk = JM) || void 0 === hk || hk(), JM = null, (0, Ix.n)(), oH(null), null === (ck = mM) || void 0 === ck || ck.stop(), mM = null, null === (xk = GM) || void 0 === xk || xk.stop(), GM = null, (0, oh.e)(null), null === (Hk = nZ) || void 0 === Hk || Hk(), nZ = null, null === (Jk = eZ) || void 0 === Jk || Jk.stop(), eZ = null, null === (dk = lZ) || void 0 === dk || dk.stop(), lZ = null, null !== (Zk = kZ) && void 0 !== Zk && null !== (jk = Zk.textures) && void 0 !== jk && jk.assets && (0, Cx.l)(null), null === (Mk = kZ) || void 0 === Mk || Mk.stop(), kZ = null, mZ = null;
      const pk = pZ;
      pZ = null, pk && (pk.stop(), CX(pk)), null === (nk = uZ) || void 0 === nk || nk.dispose(), uZ = null, null === (ek = DZ) || void 0 === ek || ek.dispose(), DZ = null, iZ = null, null === (Xk = TZ) || void 0 === Xk || Xk(), TZ = null, null === (Uk = RZ) || void 0 === Uk || Uk(), RZ = null, null !== rZ && (clearTimeout(rZ), rZ = null), null === (gk = PZ) || void 0 === gk || gk.stop(), PZ = null, dn(), Px.c.release(), Bn();
      const qk = vZ;
      vZ = null;
      try {
        null === qk || void 0 === qk || qk.dispose()
      } catch (Ck) {
        console.warn(`${Cd} the sky's images didn't release`, Ck)
      }(0, Ux.i)(null), null === (lk = Fd) || void 0 === lk || lk.pagePreviews().endSession(null === (0, Vm.n)())
    }

    function HX(kk) {
      if (!(0, dk.h)() || null !== NM) return;
      let mk = null,
        Gk = null,
        Qk = !1,
        hk = !1;
      const ck = {
        cancel: () => {
          var kk;
          Qk = !0, hk || (0, Ix.c)().releaseHeld(), null !== mk && (clearTimeout(mk), mk = null), null === (kk = Gk) || void 0 === kk || kk(), Gk = null, NM === ck && (NM = null)
        }
      };
      NM = ck;
      let xk = performance.now();
      const Hk = () => {
          mk = setTimeout(Jk, 500)
        },
        Jk = () => {
          var Jk, Zk;
          if (mk = null, Qk) return;
          const jk = (Mk = function(kk) {
            var mk, Gk;
            const Qk = rd;
            return {
              on: (0, dk.h)(),
              playPage: uM,
              sessionLive: cZ && null !== Qk && !Qk.isStopped && !OM && !BM,
              inGame: null !== jj || null !== nj || null !== Sj,
              replay: kk,
              leaveShown: null !== aj || null !== qj,
              socketOpen: null !== MZ && !MZ.left,
              leaveUnwalked: hj || kj || sZ,
              previewsOpen: null !== Fd && !Fd.pagePreviews().canDropInstance(),
              previewsStopped: null !== (mk = null === (Gk = Fd) || void 0 === Gk ? void 0 : Gk.pagePreviews().isStopped) && void 0 !== mk && mk,
              loaderCan: (0, zm.d)()
            }
          }(kk())).on ? Mk.playPage ? Mk.sessionLive ? Mk.inGame ? {
            reason: "inGame",
            wait: "never"
          } : Mk.replay ? {
            reason: "replay",
            wait: "never"
          } : Mk.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : Mk.loaderCan ? Mk.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : Mk.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : Mk.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : Mk.previewsOpen ? {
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
          var Mk;
          if (null === jk) return hk = !0, ck.cancel(), void
          function() {
            var kk, mk, Gk, Qk, hk, ck, xk, Hk;
            const Jk = rd;
            if (null === Jk) return;
            const dk = performance.now();
            let Zk = null;
            try {
              Zk = (0, Vm.o)()
            } catch {
              Zk = null
            }
            const jk = null === Zk ? 0 : Zk.buffer.byteLength / 1048576;
            Jk.retire(), xX(), null === (kk = tM) || void 0 === kk || kk(), tM = null;
            const Mk = null === (mk = null === (Gk = Fd) || void 0 === Gk ? void 0 : Gk.pagePreviews().dropInstance()) || void 0 === mk || mk;
            null === (Qk = bM) || void 0 === Qk || null === (hk = Qk.__destroy_into_raw) || void 0 === hk || hk.call(Qk), bM = null, rd = null, hZ = null, Nd = null, Wd = null, bj = !1, Wj = null, (0, PG.f)(null), tj = null, kM = null, wZ = null, aZ = !1, mn.forgetInstance(), null === (ck = Fd) || void 0 === ck || ck.pageBuiltInAnimationPack().forgetInstance(), null === (xk = zG.wasmNetReady) || void 0 === xk || xk.call(zG, (() => 0)), delete window[GH], qZ = null;
            const nk = wM;
            if (wM = null, EM = null === nk ? 0 : SG(nk), null === (Hk = aM) || void 0 === Hk || Hk.remove(), aM = null, !Mk) return void Ze("the previews kept the page's renderer as the core recycled");
            try {
              var ek;
              null === (ek = Zk) || void 0 === ek || ek.grow(0)
            } catch (Xk) {
              console.warn(`${Cd} the old core's memory would not detach its views`, Xk)
            }
            if ((0, HH.l)(), !(0, zm.s)()) return void Ze("the loader kept the core's instance as it recycled");
            Zk = null, cZ = !1, JZ = HZ(), OM = !1, BM = !0, WM++, GZ.resume(), (0, tx.b)(), globalThis.__bloxdCoreRecycles = WM, console.info(`${Cd} core recycled: ${jk.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-dk)} ms`)
          }();
          const nk = null !== (Jk = null === (Zk = Fd) || void 0 === Zk ? void 0 : Zk.pagePreviews()) && void 0 !== Jk ? Jk : null;
          if ("previews" !== jk.wait || null === nk) return "poll" !== jk.wait || performance.now() - xk >= 15e3 ? (ck.cancel(), void console.info(`${Cd} core kept: ${jk.reason}`)) : void Hk();
          Gk = nk.onIdle((() => {
            Gk = null, Qk || (xk = performance.now(), Hk())
          }))
        };
      (0, dk.e)().then((kk => {
        if (!Qk) {
          if (null !== kk) return ck.cancel(), void console.info(`${Cd} core kept: ${kk}`);
          xk = performance.now(), Hk()
        }
      }))
    }

    function JX() {
      GZ.freeSounds()
    }

    function dX() {
      var kk;
      if (null === (kk = NM) || void 0 === kk || kk.cancel(), !BM) return;
      BM = !1;
      const mk = performance.now();
      sM(KM, (() => {})), JZ.then((kk => {
        console.info(`${Cd} core rebooted after recycle ${WM}: ${null===kk?"failed":"running"} in ${Math.round(performance.now()-mk)} ms`)
      }))
    }

    function ZX(kk, mk) {
      var Gk, Qk;
      const hk = null !== (Gk = null === (Qk = pZ) || void 0 === Qk ? void 0 : Qk.details()) && void 0 !== Gk ? Gk : {},
        ck = kk.site === Rd || kk.site === Pd || kk.site === yQ.RENDER_RELOAD_SITE || kk.site === Ld ? kk.error instanceof WebAssembly.RuntimeError || kk.error instanceof UQ.d : !(0, qQ.N)(kk.error) && (0, PQ.L)(kk);
      ck && kk.error instanceof Error && (0, Vm.O)(kk.error);
      const xk = ck || kk.site === PQ.x ? (0, yQ.readTrap)(kk.error) : null,
        Hk = null !== xk && (0, ZQ.d)(xk.kind, xk.refusedBytes) ? xk.refusedBytes : 0,
        Jk = (0, WQ.l)(),
        dk = null === qZ ? (0, jx.p)(function() {
          try {
            return (0, Vm.o)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Hk, Jk) : qZ.ceilingMayRefuse(Hk, Jk),
        Zk = Hk > 0 && !dk && je() && !(0, tx.d)() ? (0, WQ.o)() : void 0;
      var jk;
      if (xX(), (0, tx.d)()) return SM.releaseNow(), console.warn(`${Cd} the session stopped at ${kk.site} as the page reloads`, kk.error), void((0, qQ.N)(kk.error) || (null === (jk = kk.header) || void 0 === jk ? void 0 : jk.lastError) === xQ.ab.CoreBusy || (0, yQ.reportStoppedCore)(kk, mk, xk, {
        memoryDetails: hk,
        memoryStep: Zk
      }));
      (0, yQ.showCrash)(kk, mk, xk, {
        memoryDetails: hk,
        memoryStep: Zk
      })
    }

    function jX(kk) {
      var mk, Gk;
      let {
        text: Qk,
        reload: hk,
        stillBlocked: ck
      } = kk;
      if (YM) return;
      YM = !0, lM.done(), (0, mh.gb)(), null === (mk = aj) || void 0 === mk || mk.abort(), aj = null, Px.c.release();
      const xk = uM ? null !== (Gk = Qk.cancel) && void 0 !== Gk ? Gk : "general:back" : null;
      !async function(kk, mk, Gk) {
        let Qk = kk;
        for (; await bm(Qk) && mk;) {
          if (null === Gk || DG(!1) || DG(!0)) return void(0, om.f)();
          Qk = Gk
        }
        uM && (0, om.e)("/")
      }({
        ...Qk,
        cancel: xk
      }, hk, null === ck ? null : {
        ...ck,
        cancel: xk
      })
    }

    function MX(kk, mk) {
      const Gk = performance.now();
      return !(Gk - cj[kk] < Od) && (cj[kk] = Gk, console.warn(`${Cd} ${mk}`), !0)
    }

    function nX(kk) {
      const {
        input: mk,
        net: Gk,
        worker: Qk
      } = kk.rings, hk = kk.optionsDropped, ck = mk.dropped + hk + Gk.dropped + Qk.dropped + Hj;
      ck !== xj && MX("dropped", `${ck} records dropped so far (input ${mk.dropped}, options ${hk}, net ${Gk.dropped}, worker ${Qk.dropped}, net-out ${Hj})`) && (xj = ck)
    }

    function eX() {
      var kk, mk;
      const Gk = (0, kh.f)();
      if (null === Gk) return null;
      const Qk = (0, ix.i)((0, eh.h)(Gk), (0, Ix.c)().distanceCeiling());
      return {
        ...Qk,
        horizontal: Math.min(Qk.horizontal, null !== (kk = null === (mk = pZ) || void 0 === mk ? void 0 : mk.shedDistanceInUse()) && void 0 !== kk ? kk : 1 / 0)
      }
    }

    function XX(kk) {
      var mk;
      return (null === (mk = wM) || void 0 === mk ? void 0 : mk.surface) === kk
    }
    const UX = new WeakSet;

    function gX(kk) {
      var mk, Gk;
      return {
        samples: bj ? sj : null,
        sunShadows: kk,
        renderDistance: null !== (mk = null === (Gk = eX()) || void 0 === Gk ? void 0 : Gk.horizontal) && void 0 !== mk ? mk : null
      }
    }

    function lX(kk) {
      ej = kk, (0, mh.V)()
    }

    function pX() {
      var kk, mk, Gk;
      const Qk = eX();
      return {
        ...null === (kk = pZ) || void 0 === kk ? void 0 : kk.pageKillSnapshot(),
        renderDistance: null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.horizontal) && void 0 !== mk ? mk : null,
        renderDistanceVertical: null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.vertical) && void 0 !== Gk ? Gk : null,
        chunkCap: CZ,
        budgetBasis: oZ,
        renderBackend: (0, tx.G)(),
        adPreload: Xj,
        ...(0, Ix.c)().snapshot(),
        ...WM > 0 && {
          coreRecycles: WM
        },
        ...(0, rk.f)(),
        ...(0, QH.g)(),
        ...(0, Gh.d)(ej)
      }
    }

    function qX() {
      var kk, mk, Gk, Qk;
      if (null === pZ) return BM ? function() {
        const kk = new nH.d(null, {
            storedChunks: () => 0,
            gpuBytes: () => EM,
            jsHeapBytes: nH.j,
            jsHeapFloorBytes: (0, nH.h)((0, ch.e)())
          }),
          mk = (0, Vm.M)() ? (0, Vm.o)().buffer.byteLength : 0;
        return kk.read(mk), {
          wasmMainMiB: Math.round(mk / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: WM,
          ...kk.snapshot(),
          renderBackend: (0, tx.G)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const hk = null !== (kk = null === (mk = kM) || void 0 === mk ? void 0 : mk.canvas) && void 0 !== kk ? kk : null;
      return {
        ...pZ.pageKillSnapshot(),
        renderBackend: (0, tx.G)(),
        canvasW: null !== (Gk = null === hk || void 0 === hk ? void 0 : hk.width) && void 0 !== Gk ? Gk : null,
        canvasH: null !== (Qk = null === hk || void 0 === hk ? void 0 : hk.height) && void 0 !== Qk ? Qk : null,
        canvasMP: null === hk ? null : Math.round(hk.width * hk.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === hk ? null : sj,
        ...WM > 0 && {
          coreRecycles: WM
        }
      }
    }

    function CX(kk) {
      var mk;
      console.info(`${Cd} wasm memory at the session's end`, kk.details());
      const {
        wasmMainMiB: Gk,
        wasmWorkersMiB: Qk,
        peakStoredChunks: hk
      } = kk.pageKillSnapshot(), ck = navigator.deviceMemory;
      (0, lk.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: Gk,
        wasmWorkersMiB: Qk,
        peakStoredChunks: hk
      }, {
        client: "wasm",
        renderBackend: null !== (mk = (0, tx.G)()) && void 0 !== mk ? mk : "none",
        os: (0, Qh.getOperatingSystem)(),
        deviceMemory: String(null !== ck && void 0 !== ck ? ck : "unreported")
      })
    }

    function oX() {
      null !== pZ && (pZ.refreshStats(), CX(pZ))
    }

    function RX(kk, mk) {
      if (!kk.isStopped) try {
        mk()
      } catch (Gk) {
        kk.crash(PQ.A, Gk)
      }
    }

    function PX() {
      return XZ ??= Gk.e(97).then((() => Gk(55400))).catch((kk => {
        throw XZ = null, kk
      })), XZ
    }
    async function LX() {
      const {
        createWorldgenWorker: kk,
        worldgenWorkerReady: mk
      } = await PX();
      return await mk(), kk
    }

    function iX(kk) {
      var mk;
      null === (mk = XZ) || void 0 === mk || mk.then(kk, (() => {}))
    }
    const IX = {
      joined: () => jj,
      halted: () => OM
    };

    function TX() {
      return performance.now() - Math.max(VZ, zZ) >= Kd
    }

    function vX(kk) {
      const mk = document.hidden || fZ ? "all" : "budget";
      fZ = !0;
      const Gk = we(kk, !1, mk, !0, "starved");
      var Qk;
      Gk && (nX(kk), null === (Qk = pZ) || void 0 === Qk || Qk.afterFrame());
      return Gk
    }

    function SX(kk) {
      kk.isStopped || 0 === kk.rings.net.cursor || TX() && !vX(kk) || kk.rings.net.cursor > 0 && performance.now() - zZ >= Kd / 2 && function(kk) {
        rZ ??= setTimeout((() => {
          rZ = null, SX(kk)
        }), Kd)
      }(kk)
    }

    function uX(kk, mk) {
      return async function(kk, mk, Gk) {
        let {
          stop: Qk,
          stillWanted: hk,
          beforeReload: ck
        } = Gk;
        const xk = await (0, Vc.j)(kk, {
          stillWanted: hk,
          beforeReload: async () => {
            Qk(), await Promise.all([(0, yQ.flushCrashReports)(om.c), null === ck || void 0 === ck ? void 0 : ck()])
          },
          reload: om.f
        });
        return xk || mk(), xk
      }(kk, mk, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: xX
      })
    }
    let DX = !1;

    function aX() {
      return DX = !0, async function(kk, mk, Qk) {
        const {
          gamePackSource: hk
        } = await Gk.e(157).then((() => Gk(44377)));
        await Ce.packStep(kk, ((Gk, ck) => Gk.packForGame(kk, hk(mk), ck, Qk)), Qk)
      }(...arguments)
    }

    function wX(kk) {
      ! function(kk, mk) {
        kk((kk => {
          null === kk || void 0 === kk || kk.subscribe((kk => {
            let {
              pack: Gk,
              gameSource: Qk
            } = kk;
            mk(null === Qk || null === Gk ? null : {
              pack: Gk,
              source: "" === Qk ? null : Qk
            })
          }))
        }))
      }(le, kk)
    }
    let EX = !1,
      YX = null,
      OX = !1,
      KX = !1;

    function bX() {
      var kk;
      EX || (EX = !0, Om = (kk, mk) => (0, Im.y)(Tm.e.get().getCurrentLanguageCode(), kk, mk), rM("play", qm), (0, nk.p)(new kU), Hk.gameBridge.attach(dm), zX().catch((() => {})), (0, mm.s)((kk => {
        Dm(kk.setTextHost)
      })), kk = NX, wj.add(kk), function(kk) {
        for (const mk of OZ) kk(mk);
        KZ.add(kk)
      }((kk => {
        BX(tX[kk])
      })))
    }
    const tX = {
      booted: ck.i.INITIALISE_NOA,
      texturesIn: ck.i.REGISTRATION,
      modelsIn: ck.i.SETUP_LIFEFORMS
    };

    function BX(kk) {
      Jk.l.Ij("matchmakeAndPlayStepCompleted", {
        step: kk,
        totalSubSteps: 1
      })
    }

    function NX(kk) {
      if (!OX) return;
      const {
        gameNameWithVariation: mk,
        lobbyName: Gk
      } = (0, nk.c)();
      if (kk.code === Qk.c.serverUpdating.code && !(0, nk.l)()) return (new kU).leaveLive(), void VX(mk, Gk);
      Ak.b.leftGame(mk, kk.code), Jk.l.Ij("unwantedLeftGame", {
        reason: WX(kk),
        requiresRefresh: kk.requiresRefresh,
        canReconnect: null !== kk.reconnect,
        automaticallyReconnect: kk.reconnecting,
        canPlayAgain: kk.canPlayAgain,
        gameNameWithVariation: mk,
        lobbyName: Gk,
        leaveCode: kk.code
      }), (new kU).leaveLive()
    }

    function WX(kk) {
      return null !== kk.reasonKey ? {
        translationKey: kk.reasonKey
      } : "gameOrPluginKick" === kk.name ? (0, tm.e)(kk.reason) : `You have disconnected from the server.\n${kk.reason}`
    }

    function VX(kk, mk) {
      var Qk;
      Qk = (0, Zk.u)(kk, mk), Promise.resolve().then((() => Gk(1976))).then((kk => {
        let {
          navigatePreserveSearch: mk
        } = kk;
        mk(Qk)
      })).catch((kk => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", kk), (0, om.e)(Qk)
      }))
    }

    function zX() {
      return YX ??= Promise.all([Gk.e(100), Gk.e(102), Gk.e(101), Gk.e(103), Gk.e(99), Gk.e(119), Gk.e(343), Gk.e(344), Gk.e(109), Gk.e(331), Gk.e(311), Gk.e(302), Gk.e(121), Gk.e(63)]).then((() => Gk(44313))).then((kk => {
        try {
          kk.attachPlayGameSources()
        } catch (mk) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", mk),
            function(kk) {
              JZ.then((mk => {
                null === mk || mk.isStopped || OM ? console.warn(`${Cd} the play sources threw as they attached, after the client stopped`, kk) : ZX({
                  site: Ld,
                  error: kk,
                  header: null
                }, QZ)
              }))
            }(mk), mk
        }
      }), (kk => {
        throw YX = null, new mm.e(kk)
      })), YX
    }

    function AX() {
      const kk = (0, jm.d)().catch((kk => {
        throw new mm.e(kk)
      }));
      return Promise.all([zX(), kk]).then((() => {}))
    }
    async function yX(kk, mk) {
      bX(), DX = !0, OX = !0;
      let Gk = {
          place: kk.place,
          matchedAt: kk.matchedAt
        },
        xk = kk.place.gameNameWithVariation;
      const Hk = (0, Mk.i)();
      let Jk = null;
      const dk = await Qn({
        matchmake: async () => {
          let mk = Gk;
          if (Gk = null, null === mk) {
            const Gk = await kk.rematch();
            if (Gk.isError()) throw Jk = Gk.asError().forward(), new Error(Gk.asError().message);
            mk = {
              place: Gk.getValue(),
              matchedAt: performance.now()
            }
          }
          xk = mk.place.gameNameWithVariation, await (0, Uk.f)();
          return {
            target: await (0, em.e)(kk.userContext, mk.place, pe(), Hk),
            matchedAt: mk.matchedAt,
            freshMs: em.b
          }
        },
        pageReady: AX,
        onFailure: (kk, mk) => {
          null === Jk && function(kk, mk) {
            lM.done(), (0, yQ.reportPageJoinFailure)(kk, QZ, mk)
          }(kk, {
            sinceJoinStartMs: mk,
            game: xk
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => kk.userContext.invalidateTrafficCode(),
        signal: mk
      });
      switch (dk.kind) {
        case "joined":
          if (Hk) {
            setTimeout((() => {
              tk.ready()
            }), 0);
            const {
              game: kk
            } = dk;
            (0, Mk.v)((() => {
              kk.endJoinAd() && ((0, Xk.w)(), tk.adEnded())
            }))
          }
          return KX || (KX = !0, Vk.j.setItem(Nk.fc, Vk.j.getItem(Nk.fc) + 1), (0, Wk.is99NightsCrazyGamesBundle)() && Vk.j.setItem(Nk.dc, Vk.j.getItem(Nk.dc) + 1)), OX ? (BX(ck.i.CONNECT_TO_GAME_SERVER), BX(ck.i.SHADER_PACK), function() {
            var kk, mk;
            return null !== (kk = null === (mk = wZ) || void 0 === mk ? void 0 : mk.runsInJoinedGame()) && void 0 !== kk && kk
          }() && (0, Bk.reportShaderPackSession)(kk.userContext, xk).catch((kk => {
            console.error("Failed to report the shader pack session", kk)
          })), function() {
            const kk = function() {
              var kk, mk;
              return null !== (kk = null === (mk = wZ) || void 0 === mk ? void 0 : mk.couldntRunInJoinedGame()) && void 0 !== kk ? kk : null
            }();
            null !== kk && (0, Bk.reportShaderPackCouldntRun)(kk)
          }(), hk.d.value(void 0)) : sX("The server ended the game as it joined");
        case "failed":
          if (!dk.reloading) {
            if (null !== Jk) return Jk;
            if ((dk.error instanceof Mm.h || dk.error instanceof Mm.b) && dk.error.code === Qk.c.serverUpdating.code) {
              if (mk.aborted) return sX("Left the game while it loaded");
              const {
                gameNameWithVariation: kk,
                lobbyName: Gk
              } = (0, nk.c)();
              return VX(kk, Gk), sX("The server is updating")
            }
            return dk.error instanceof Cm.b ? hk.d.errorWithCode(dk.error.messageKey, ck.i.SHADER_PACK, {
              severity: "medium"
            }) : hk.d.errorWithCode(function(kk) {
              if (kk instanceof Mm.n || kk instanceof fk.e) return kk.message;
              if (FX(kk)) return (0, Zm.k)(kk.code, kk.serverText);
              return Zm.e
            }(dk.error), ck.i.CONNECT_TO_GAME_SERVER, {
              error: fX(dk.error) ? dk.error : void 0,
              severity: rX(dk.error),
              gameServerUnreachable: (0, nm.d)(dk.error),
              joinFailure: (0, nm.h)(dk.error),
              rematch: (0, yk.d)(dk.error),
              gameRefused: (0, Fk.b)(dk.error)
            })
          }
          return sX("Reloading into the new build");
        case "stopped":
          return sX("The game client stopped, and shows why");
        case "Nm":
          return sX("Left the game while it loaded")
      }
    }

    function FX(kk) {
      return kk instanceof Mm.h || kk instanceof Mm.b && "attach" !== kk.stage
    }

    function fX(kk) {
      return !(kk instanceof Mm.n) && !FX(kk) && void 0 === (0, nm.d)(kk)
    }

    function rX(kk) {
      return FX(kk) ? kk instanceof Mm.b && (0, Zm.h)(kk.code).requiresRefresh ? "medium" : "low" : fX(kk) || kk instanceof Mm.n ? "medium" : "low"
    }

    function sX(kk) {
      return hk.d.errorWithCode(kk, ck.i.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Nm: !0
      })
    }
    class kU {
      leave(kk) {
        if ((0, rk.b)()) {
          var mk, Gk;
          if ((0, xk.b)()) return;
          (0, ek.b)(!0 === (null === (mk = (0, rk.k)()) || void 0 === mk || null === (Gk = mk.currentViewer) || void 0 === Gk ? void 0 : Gk.unsavedChanges), kk)
        } else this.leaveLive()
      }
      leaveLive() {
        var kk;
        DX && (null === (kk = pe()) || void 0 === kk || kk.endGamePack());
        if (!OX) return;
        OX = !1, (0, zk.h)();
        try {
          var mk;
          null === (mk = (0, mm.p)()) || void 0 === mk || mk.clearWasmCameraScreen()
        } catch (Qk) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Qk)
        }
        const {
          gameNameWithVariation: Gk
        } = (0, nk.c)();
        try {
          Cn((0, dk.h)())
        } finally {
          (0, nk.q)({
            websocketUrl: null
          }), Jk.l.Ij("leaveGame", {
            gameNameWithVariation: Gk
          }), (0, jk.ab)(), HX(rk.b)
        }
      }
      isReplay() {
        return (0, rk.b)()
      }
    }
  },
  44211: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      g: () => Qk,
      h: () => Hk,
      l: () => xk
    });
    const Qk = 12e4,
      hk = 3e4,
      ck = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: kk => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", kk), () => {
          document.removeEventListener("visibilitychange", kk)
        })
      };

    function xk(kk) {
      return `it sent no start within ${Math.round(kk)} ms`
    }
    class Hk {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ck;
        this.timeoutMs = kk, this.onTimeout = mk, this.now = Gk, this.visibility = Qk, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Qk.listen((() => {
          this.onVisibility()
        })), Qk.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const kk = this.step;
        return null === kk ? 0 : Math.min(this.now() - kk.at, kk.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const kk = this.timeoutMs - this.counted;
        if (kk <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const mk = Math.min(kk, 5e3);
        this.step = {
          at: this.now(),
          ms: mk
        }, this.arm(mk, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(kk, mk) {
        this.timer = setTimeout((() => {
          this.timer = null, mk()
        }), kk)
      }
    }
  },
  38911: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(906);

    function hk(kk) {
      return [Math.max(Qk.f.maxChunkHorizAddDistance, kk[0]), Math.max(Qk.f.maxChunkVertAddDistance, kk[1])]
    }
  },
  44132: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk
    });
    const Qk = {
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
for (const kk in modules) Object.freeze(modules[kk]);