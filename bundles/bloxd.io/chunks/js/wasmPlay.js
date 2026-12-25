export const id = 90;
export const ids = [89, 90];
export const modules = {
  44046: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      e: () => St
    });
    const kt = "The world isn't loaded, so no blocks can be seen.",
      St = "The world isn't loaded, so nothing in it can be seen."
  },
  42758: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => xt,
      d: () => gt,
      g: () => nt,
      h: () => dt,
      i: () => Dt,
      k: () => Yt
    });
    var kt = Bt(69),
      St = Bt(956);
    const Nt = {
      frame: tt => {
        const rt = requestAnimationFrame((() => {
          tt()
        }));
        return () => {
          cancelAnimationFrame(rt)
        }
      },
      afterFrame: tt => {
        const rt = setTimeout(tt, 0);
        return () => {
          clearTimeout(rt)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class gt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : St.c,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nt,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = tt, this.page = rt, this.onHiddenMount = Bt, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (tt(), () => {}) : (rt ? this.waiting.unshift(tt) : this.waiting.push(tt), this.schedule(), () => {
          const rt = this.waiting.indexOf(tt);
          rt >= 0 && (this.waiting.splice(rt, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(tt) {
        this.finishing = !0, this.allMounted.length = 0;
        const rt = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? tt() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(rt))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? rt() : this.page.afterFrame(rt)
      }
      whenAllMounted(tt) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (tt(), () => {}) : (this.allMounted.push(tt), () => {
          const rt = this.allMounted.indexOf(tt);
          rt >= 0 && this.allMounted.splice(rt, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const rt = performance.now();
        for (; this.waiting.length > 0 && tt() && (this.mountNext(), !(performance.now() - rt >= 30)););
      }
      mountWhile(tt) {
        for (; this.waiting.length > 0 && tt();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((tt => {
          this.cancelIdle = null, this.mountForTask((() => tt.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const tt = this.waiting.shift(),
          rt = !this.shown,
          Bt = performance.now();
        try {
          tt()
        } finally {
          rt && this.onHiddenMount(performance.now() - Bt), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const tt of this.allMounted.splice(0)) tt()
        }
      }
      stop() {
        var tt, rt, Bt;
        null === (tt = this.cancelIdle) || void 0 === tt || tt.call(this), this.cancelIdle = null, null === (rt = this.cancelFrame) || void 0 === rt || rt.call(this), this.cancelFrame = null, null === (Bt = this.cancelAfterFrame) || void 0 === Bt || Bt.call(this), this.cancelAfterFrame = null
      }
    }
    let Lt = null;

    function Yt(tt) {
      return Lt = tt, () => {
        Lt === tt && (Lt = null)
      }
    }

    function Dt() {
      var tt;
      null === (tt = Lt) || void 0 === tt || tt.hurry()
    }

    function dt(tt) {
      null !== Lt ? Lt.finish(tt) : tt()
    }
    const xt = (0, kt.createContext)(null);

    function nt(tt) {
      let {
        children: rt,
        first: Bt = !1
      } = tt;
      const St = (0, kt.useContext)(xt),
        [Nt, gt] = (0, kt.useState)(null === St);
      return (0, kt.useEffect)((() => {
        if (!Nt && null !== St) return St.request((() => {
          gt(!0)
        }), Bt)
      }), [Bt, Nt, St]), Nt ? (0, kt.createElement)(kt.Fragment, null, rt) : null
    }
  },
  39244: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      g: () => nt,
      k: () => dt,
      o: () => Mt
    });
    var kt = Bt(69),
      St = Bt(5806),
      Nt = Bt(13),
      gt = Bt(2571),
      Lt = Bt(1745),
      Yt = Bt(1776),
      Dt = Bt(1895);

    function dt() {
      const [tt, rt] = (0, kt.useState)(Lt.E);
      return (0, kt.useEffect)((() => {
        const tt = () => {
          rt((0, Lt.E)())
        };
        return tt(), (0, Yt.h)(tt)
      }), []), tt
    }

    function xt() {
      return null === (0, Lt.E)() && Nt.e.get("clientEscMenuOptions").showChat
    }

    function nt() {
      return (0, Nt.j)(["clientEscMenuOptions"]), dt(), xt()
    }

    function Ut(tt) {
      gt.gameBridge.send("setServerCookie", {
        key: St.e,
        value: String(tt)
      })
    }

    function Mt() {
      const tt = !nt();
      (0, kt.useEffect)((() => {
        Ut(tt)
      }), [tt]), (0, Dt.e)("gameConnectionResumed", (() => {
        Ut(tt)
      }))
    }
  },
  7788: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt
    });
    var kt = Bt(13),
      St = Bt(19),
      Nt = Bt(1582),
      gt = Bt(1652);
    const Lt = 3e4,
      Yt = 1e3;

    function Dt() {
      return "visible" === document.visibilityState && "inGame" === kt.e.get("gameState") && (0, Nt.D)()
    }

    function dt(tt, rt) {
      (0, gt.q)() || function(tt, rt, Bt) {
        let kt = 0;
        const St = setInterval((() => {
          rt() && (kt += Yt, kt >= tt && (clearInterval(St), Bt()))
        }), Yt)
      }(Lt, Dt, (() => {
        rt().then((() => {
          tt(`saved for the player after ${Lt/1e3} s of play`), (0, gt.F)(), St.g.Fx("chat", {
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
  13234: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(rt * tt.length))]
    }

    function St(tt) {
      return tt.toFixed(1)
    }
    Bt.d(rt, {
      b: () => St,
      f: () => kt
    })
  },
  39197: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt
    });
    const kt = new Set(["chunkBorders"])
  },
  42542: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      h: () => kt
    });
    const kt = 3,
      St = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39436: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      i: () => Dt
    });
    var kt = Bt(2018),
      St = Bt(4675);

    function Nt(tt) {
      var rt;
      return {
        ...St.d.store,
        yaw: St.d.store.yaw + (null !== (rt = kt.c[tt].previewYaw) && void 0 !== rt ? rt : 0)
      }
    }

    function gt(tt, rt) {
      tt instanceof Promise ? tt.then(rt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : rt(tt)
    }
    class Lt {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var rt;
        this.view = tt, null === (rt = this.opened) || void 0 === rt || rt.show(tt)
      }
      resize(tt, rt) {
        var Bt;
        this.size = {
          width: tt,
          height: rt
        }, null === (Bt = this.opened) || void 0 === Bt || Bt.resize(tt, rt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Yt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), gt(tt, (tt => {
          if (this.closed) tt.close();
          else {
            this.opened = tt, null !== this.size && tt.resize(...this.size);
            for (const [rt, Bt] of this.cosmetics) tt.setCosmetic(rt, Bt);
            null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.sceneShown && tt.showScene(!0), this.parked && tt.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, rt;
        return null !== (tt = null === (rt = this.opened) || void 0 === rt ? void 0 : rt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, rt) {
        var Bt;
        this.cosmetics.set(tt, rt), null === (Bt = this.opened) || void 0 === Bt || Bt.setCosmetic(tt, rt)
      }
      setNametag(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setNametag(tt)
      }
      playEmote(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.playEmote(tt)
      }
      setArmour(tt) {
        var rt;
        this.armour = tt, null === (rt = this.opened) || void 0 === rt || rt.setArmour(tt)
      }
      showScene(tt) {
        var rt;
        this.sceneShown = tt, null === (rt = this.opened) || void 0 === rt || rt.showScene(tt)
      }
      setParked(tt) {
        var rt;
        this.parked = tt, null === (rt = this.opened) || void 0 === rt || rt.setParked(tt)
      }
      setStill(tt) {
        var rt;
        this.still = tt, null === (rt = this.opened) || void 0 === rt || rt.setStill(tt)
      }
      setOrbit(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      setZoom(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setZoom(tt)
      }
      async untilDrawn(tt) {
        var rt;
        await this.ready, await (null === (rt = this.opened) || void 0 === rt ? void 0 : rt.untilDrawn(tt))
      }
      async untilShown() {
        var tt, rt;
        await this.ready, await (null === (tt = this.opened) || void 0 === tt || null === (rt = tt.untilShown) || void 0 === rt ? void 0 : rt.call(tt))
      }
      drawWaitState() {
        var tt, rt, Bt;
        return null === this.opened ? {
          opened: "false"
        } : null !== (tt = null === (rt = (Bt = this.opened).drawWaitState) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : {}
      }
      cantDraw() {
        var tt, rt, Bt;
        return null !== (tt = null === (rt = this.opened) || void 0 === rt || null === (Bt = rt.cantDraw) || void 0 === Bt ? void 0 : Bt.call(rt)) && void 0 !== tt && tt
      }
      resize() {
        for (var tt, rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        this.size = Bt, null === (tt = this.opened) || void 0 === tt || tt.resize(...Bt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const Dt = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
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
      openMob(tt) {
        return new Lt(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Lt(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Lt(this.current().openMobLineup(tt))
      }
      client() {
        return this.current().client
      }
      openCharacter(tt, rt) {
        return new Yt(this.current().openCharacter(tt, rt))
      }
    }
  },
  44130: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      reportLowDroppedToClassic: () => Ut,
      reportShaderPackCouldntRun: () => xt,
      reportShaderPackFailedInGame: () => nt,
      reportShaderPackSession: () => Mt
    });
    var kt = Bt(459),
      St = Bt(928),
      Nt = Bt(1951),
      gt = Bt(2362),
      Lt = Bt(1960),
      Yt = Bt(42292),
      Dt = Bt(1187),
      dt = Bt(42281);

    function xt(tt) {
      (0, gt.reportClientError)("matchmake_failed", tt, kt.n[kt.n.SHADER_PACK])
    }

    function nt() {
      xt("shaderPack:failedToCompile"), dt.shaderPackPage.loadActivePreset().then((async tt => {
        if (null !== tt && void 0 !== tt && tt.presetCopy) {
          const {
            turnOffFailedPreset: rt
          } = await Bt.e(200).then((() => Bt(10649)));
          await rt(tt.presetCopy)
        } else if (null !== tt && void 0 !== tt && tt.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: tt
          } = await Promise.resolve().then((() => Bt(6027)));
          tt()
        }
      })).catch((tt => {
        console.error("Failed to turn off the shader pack preset", tt)
      }))
    }

    function Ut() {
      xt("shaderPack:lowDroppedToClassic"), dt.shaderPackPage.loadActivePreset().then((async tt => {
        if (null !== tt && void 0 !== tt && tt.presetCopy) {
          const {
            turnOffFailedPreset: rt
          } = await Bt.e(200).then((() => Bt(10649)));
          await rt(tt.presetCopy)
        } else if (null !== tt && void 0 !== tt && tt.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: tt
          } = await Promise.resolve().then((() => Bt(6027)));
          tt()
        }
      })).catch((tt => {
        console.error("Failed to turn off the Low WebGL2 dropped", tt)
      }))
    }
    async function Mt(tt, rt) {
      var Bt;
      const kt = null === (Bt = await dt.shaderPackPage.preload()) || void 0 === Bt ? void 0 : Bt.listing,
        gt = (0, Yt.c)();
      kt && null !== gt && await Lt.e.reportShaderPackSession(tt, {
        packId: kt.packId,
        sourceHash: kt.sourceHash,
        game: (0, Nt.f)(rt, St.D, "other"),
        playSessionId: gt,
        visitSessionId: (0, Dt.getVisitSessionId)()
      })
    }
  },
  42338: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      f: () => Nt
    });
    let kt = [];

    function St(tt) {
      kt.push(tt)
    }

    function Nt() {
      for (let rt = 0; rt < kt.length; rt++) try {
        kt[rt]()
      } catch (tt) {
        console.error("Error in a game reset callback:", tt)
      }
      kt = []
    }
  },
  13386: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      f: () => gt,
      h: () => Lt,
      k: () => Nt
    });
    let kt = Promise.resolve(),
      St = !1;

    function Nt(tt) {
      kt = tt, St = !1;
      const rt = () => {
        kt === tt && (St = !1)
      };
      tt.then(rt, rt)
    }

    function gt() {
      return kt
    }

    function Lt() {
      St = !0
    }

    function Yt() {
      return St
    }
  },
  42299: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      f: () => gt,
      i: () => Yt,
      l: () => Dt
    });
    let kt = 0;
    const St = new Set;

    function Nt() {
      for (const tt of [...St]) tt()
    }

    function gt(tt) {
      let rt = !0;
      kt++, 1 === kt && Nt();
      const Bt = () => {
        rt && (rt = !1, null === tt || void 0 === tt || tt.removeEventListener("abort", Bt), kt--, 0 === kt && Nt())
      };
      return null !== tt && void 0 !== tt && tt.aborted ? Bt() : null === tt || void 0 === tt || tt.addEventListener("abort", Bt, {
        once: !0
      }), Bt
    }

    function Lt(tt, rt) {
      const Bt = gt(rt);
      return tt.then(Bt, Bt), tt
    }

    function Yt() {
      return kt > 0
    }

    function Dt(tt) {
      return St.add(tt), () => {
        St.delete(tt)
      }
    }
  },
  42297: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      h: () => gt,
      l: () => Yt
    });
    var kt = Bt(42299);
    let St = 0;
    const Nt = new Set;

    function gt(tt) {
      St++;
      const rt = (0, kt.f)(),
        Bt = () => {
          if (rt(), St--, 0 === St)
            for (const tt of [...Nt]) tt()
        };
      return tt.then(Bt, Bt), tt
    }

    function Lt() {
      return St > 0
    }

    function Yt(tt) {
      return new Promise((rt => {
        let Bt = !1;
        const kt = () => {
            Bt || (Bt = !0, clearTimeout(gt), Nt.delete(kt), setTimeout(rt, 0))
          },
          gt = setTimeout(kt, tt);
        0 !== St ? Nt.add(kt) : kt()
      }))
    }
  },
  42275: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => Nt
    });
    const kt = 2;

    function St(tt) {
      var rt;
      return !0 !== (null === tt || void 0 === tt ? void 0 : tt.saveData) && !/2g$/.test(null !== (rt = null === tt || void 0 === tt ? void 0 : tt.effectiveType) && void 0 !== rt ? rt : "")
    }

    function Nt() {
      return St(navigator.connection)
    }

    function gt(tt) {
      return function(tt, rt, Bt) {
        return void 0 !== tt && St(tt) && "cellular" !== tt.type && (Bt || void 0 !== rt && rt > 0 && rt <= kt)
      }(navigator.connection, navigator.hardwareConcurrency, tt)
    }
  },
  10794: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      f: () => St
    });
    let kt = null;

    function St(tt) {
      kt = tt
    }

    function Nt(tt) {
      return null !== kt && kt(tt)
    }
  },
  44135: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt,
      c: () => dt
    });
    var kt = Bt(931),
      St = Bt(2447),
      Nt = Bt(1487),
      gt = Bt(13353);
    const Lt = [250, 500, 1e3, 2e3, 1250],
      Yt = 406;

    function Dt(tt) {
      if ("object" !== typeof tt || null === tt) return !1;
      const {
        code: rt,
        message: Bt
      } = tt, St = kt.e.duplicateLobbyNameError;
      return (rt === St.code || rt === Yt) && (Bt === St.text || Bt === St.text + kt.p)
    }
    async function dt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : St.d;
      for (let St = 0;; St++) {
        let gt;
        (0, Nt.s)(rt);
        try {
          return await tt()
        } catch (kt) {
          if (gt = Lt[St], void 0 === gt || !Dt(kt)) throw kt
        }
        await Bt(gt, rt)
      }
    }
    const xt = new Set([kt.e.duplicateLobbyNameError.code, kt.e.lobbyCantBeCreated.code, kt.e.roomDisposedEarlyError.code, kt.e.roomDisposedLateError.code, kt.e.serverRoomLimitReached.code]);

    function nt(tt) {
      if (Dt(tt)) return !0;
      const rt = (0, gt.h)(tt);
      return "number" === typeof rt && xt.has(rt)
    }
  },
  44211: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(969),
      St = Bt(112);
    const Nt = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function gt() {
      return "undefined" !== typeof window && (tt = (0, St.isMobile)(), rt = (0, kt.b)(), tt && null !== rt && Nt.has(rt));
      var tt, rt
    }
  },
  13351: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      e: () => Yt
    });
    var kt = Bt(155);

    function St(tt) {
      if (!tt.startsWith("{")) return tt;
      let rt;
      try {
        rt = JSON.parse(tt)
      } catch {
        return tt
      }
      return function(tt) {
        if (null === (0, kt.qd)(tt)) return !1;
        const {
          params: rt
        } = tt;
        return void 0 === rt || "object" === typeof rt && null !== rt && Object.values(rt).every((tt => "string" === typeof tt))
      }(rt) ? rt : tt
    }
    var Nt = Bt(1452),
      gt = Bt(1503);

    function Lt(tt) {
      return (0, Nt.w)(gt.d.get().getCurrentLanguageCode(), tt.translationKey, tt.params)
    }

    function Yt(tt) {
      const rt = St(tt);
      return "string" === typeof rt ? rt : Lt(rt)
    }

    function Dt(tt) {
      const rt = St(tt);
      return "string" === typeof rt ? rt : Lt({
        translationKey: "moderation:kicked",
        params: {
          reason: Lt(rt)
        }
      })
    }
  },
  42283: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ct,
      f: () => bt
    });
    var kt = Bt(153),
      St = Bt(147),
      Nt = Bt(1008),
      gt = Bt(5806),
      Lt = Bt(469),
      Yt = Bt(3833),
      Dt = Bt(155),
      dt = Bt(482),
      xt = Bt(2421),
      nt = Bt(1597),
      Ut = Bt(7113),
      Mt = Bt(112),
      it = Bt(855),
      Wt = Bt(2320),
      ft = Bt(811),
      Kt = Bt(42292),
      Zt = Bt(31),
      Xt = Bt(1187),
      Qt = Bt(2144),
      wt = Bt(1011),
      ht = Bt(41861),
      Ot = Bt(1759),
      jt = Bt(39244),
      Pt = Bt(2217);

    function ct() {
      var tt, rt;
      return [...null !== (tt = navigator.languages) && void 0 !== tt ? tt : [null !== (rt = navigator.language) && void 0 !== rt ? rt : "none"], "En-GB"]
    }

    function bt(tt, rt, Bt, bt, mt) {
      const yt = (0, kt.j)(rt) ? (0, kt.u)(rt) : null,
        Ft = tt.isLoggedIn() && void 0 !== (0, St.c)(Nt.p, it.siteUsed) ? (0, wt.d)() : null,
        {
          review: pt
        } = (0, Ot.b)(),
        st = {
          cookies: (0, Wt.getAllCookiesForGameNameWithVariation)(rt),
          isMobile: (0, Mt.isMobile)(),
          isUsingCustomGameTexturePack: null !== yt && mt(yt),
          generalCookies: {
            joinDiscord: !!Zt.i.getItem("DiscordPressed"),
            newGo: Ut.d,
            ...(0, Qt.f)(tt.getMetricsCookies()),
            trafficCode: bt,
            compliance: Mt.compliance,
            [gt.e]: String(!(0, jt.d)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Mt.getBrowserName)(),
            version: (0, Mt.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Mt.getPlatformType)(),
            deviceType: (0, ft.b)()
          },
          isLoggedIn: tt.isLoggedIn(),
          lobbyName: Bt,
          languages: ct(),
          version: Lt.d,
          siteUsed: it.siteUsed,
          subsiteUsed: it.subsiteUsed,
          playSessionId: (0, Kt.g)(rt),
          visitSessionId: (0, Xt.getVisitSessionId)(),
          clientReason: xt.m.reason,
          budgetBasis: (0, ht.h)(),
          utcOffsetMinutes: (0, Yt.h)(),
          inputClass: (0, Pt.b)(),
          ...null !== nt.o && {
            diagClaim: nt.o.claimId
          },
          ...null !== Ft && {
            webGpuLoss: Ft
          },
          ...null !== pt && {
            review: pt
          }
        };
      return null !== yt && (0, Dt.pc)(yt) ? (st.lobbyName = (0, kt.i)(yt, (0, kt.s)(rt), Bt), {
        roomName: `classic_${dt.f}`,
        joinOptions: st
      }) : {
        roomName: rt,
        joinOptions: st
      }
    }
  },
  13226: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      g: () => St
    });
    let kt = null;

    function St() {
      kt = performance.now()
    }

    function Nt() {
      return kt
    }
  },
  39296: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      f: () => Nt,
      j: () => gt
    });
    var kt = Bt(39134);
    let St = null;

    function Nt(tt) {
      St = null === tt ? null : {
        ...tt
      }
    }

    function gt(tt) {
      return null === St ? tt : {
        horizontal: Math.min(tt.horizontal, St.horizontal),
        vertical: Math.min(tt.vertical, St.vertical)
      }
    }

    function Lt(tt) {
      const [rt, Bt] = (0, kt.c)(tt);
      return null === St ? [rt, Bt] : [Math.max(tt[0], Math.min(rt, St.horizontal)), Math.max(tt[1], Math.min(Bt, St.vertical))]
    }
  },
  8079: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Kt,
      E: () => gt,
      G: () => Lt,
      J: () => jt,
      d: () => Ot,
      f: () => Xt,
      g: () => yt,
      h: () => mt,
      l: () => ft,
      n: () => wt,
      o: () => Zt,
      r: () => Qt,
      u: () => Pt,
      y: () => ct,
      z: () => bt
    });
    var kt = Bt(8083);
    const St = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Nt = St;

    function gt(tt) {
      Nt = null !== tt && void 0 !== tt ? tt : St
    }

    function Lt() {
      return Nt
    }
    const Yt = new Set,
      Dt = new Set;
    let dt = -1;
    const xt = new Set,
      nt = new Set;
    let Ut = 0,
      Mt = 0;
    const it = new Set,
      Wt = new Set;

    function ft(tt) {
      return Yt.add(tt), () => {
        Yt.delete(tt)
      }
    }

    function Kt(tt, rt) {
      for (const kt of Yt) try {
        kt(tt)
      } catch (Bt) {
        rt(Bt)
      }
    }

    function Zt(tt) {
      return Dt.add(tt), () => {
        Dt.delete(tt)
      }
    }

    function Xt(tt, rt) {
      const Bt = dt < 0 ? 0 : tt - dt;
      dt = tt;
      for (const St of Dt) try {
        St(Bt)
      } catch (kt) {
        rt(kt)
      }
    }

    function Qt(tt) {
      return xt.add(tt), () => {
        xt.delete(tt)
      }
    }

    function wt(tt) {
      return nt.add(tt), () => {
        nt.delete(tt)
      }
    }
    let ht = 0;

    function Ot(tt) {
      ht += tt
    }

    function jt() {
      const tt = ht;
      return ht = 0, tt
    }

    function Pt(tt) {
      return it.add(tt), () => {
        it.delete(tt)
      }
    }

    function ct(tt) {
      return Wt.add(tt), () => {
        Wt.delete(tt)
      }
    }

    function bt() {
      Ut = 0, Mt = 0, dt = -1
    }

    function mt(tt, rt) {
      if ("paced" === tt) return Mt += rt, null;
      if ("drawn" !== tt && "skipped" !== tt) return null;
      const Bt = rt + Mt;
      return Mt = 0, Bt
    }

    function yt(tt, rt, Bt, St) {
      const Nt = (0, kt.h)(rt),
        gt = tt > 0 ? performance.now() : 0;
      for (let kt = 0; kt < tt; kt++)
        for (const tt of it) try {
          tt()
        } catch (Lt) {
          St(Lt)
        }
      if (tt > 0 && Ot(performance.now() - gt), null !== Bt) {
        for (const tt of xt) try {
          tt(Bt)
        } catch (Lt) {
          St(Lt)
        }
        Ut += Bt
      }
      if ("drawn" === rt) {
        const tt = Ut;
        Ut = 0;
        for (const rt of nt) try {
          rt(tt)
        } catch (Lt) {
          St(Lt)
        }
      }
      for (const kt of Wt) try {
        kt(tt, Nt)
      } catch (Lt) {
        St(Lt)
      }
    }
  },
  44037: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(44046),
      St = Bt(42542);

    function Nt(tt) {
      return {
        current: () => tt,
        watch: () => () => {}
      }
    }

    function gt() {}
    const Lt = Object.freeze([0, 0, 0]),
      Yt = {
        states: {
          health: Nt({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Nt({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Nt({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Nt({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Nt({}),
          creativeVisibility: Nt({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Nt(null),
          heldItemAim: Nt({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Nt(!1),
          gliderBoostFuel: Nt(0),
          flight: Nt({
            canFly: !1,
            flying: !1
          }),
          crafting: Nt({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Nt({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Nt({}),
          fullInventory: Nt(!1),
          crosshairTarget: Nt({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Nt(!0),
          freeCamera: Nt({
            allowed: !1,
            movesFly: !1
          }),
          replay: Nt(null),
          replayEdits: Nt(null),
          replayRecorder: Nt(St.d),
          replayVideoExporting: Nt(!1)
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
          selectHotbarSlot: gt,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: gt,
          setInventoryOpen: gt,
          changeIronChestPasskey: gt,
          dragReplayCamera: gt,
          applyTemporaryThirdPerson: gt,
          holdEmoteWheel: gt,
          recordFlyingMiddleText: gt,
          focusCrafting: gt,
          craftRecipe: () => ({
            yx: 0,
            mY: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: gt,
          setShopOpen: gt,
          buyShopItem: gt,
          saveBedwarsQuickBuy: gt,
          setLobbyPromoShown: gt,
          lobbyManage: gt,
          sendChatMessage: () => !1,
          ignorePlayer: gt,
          reportPlayer: gt,
          reportWorldCodeChat: gt,
          requestDiscordReportKey: gt,
          reportLobbyOrGame: gt,
          playEmote: gt,
          updateMyCosmetic: gt,
          writeOnBoard: gt,
          writeBook: gt,
          writeNameTag: gt,
          setCustomLobbyBlock: gt,
          openIronChest: gt,
          sendCodeCollab: gt,
          clickCodeBlock: gt,
          bindCustomButtonKeys: gt,
          pressCustomButton: gt,
          moveReplayFreecam: gt,
          holdReplayFreecamVertical: gt,
          respawn: gt,
          wakeUp: gt,
          requestLeaderboard: gt,
          completeTask: gt,
          setServerCookie: gt,
          achievementRequest: gt,
          answerUiRequest: gt,
          chooseRewardedAd: gt,
          answerCreatorPurchase: gt,
          setCameraZoom: gt,
          setFreeCameraMovesFly: gt,
          setBlockHighlight: gt,
          setCrosshairInteractPrompt: gt,
          setLookSensitivity: gt,
          replayAction: gt,
          setReplayPlaying: gt,
          seekReplay: gt,
          setReplayCameraMode: gt,
          syncReplayCameraMode: gt,
          setReplayCameraKeyframe: gt,
          moveReplayCameraKeyframe: gt,
          deleteReplayCameraKeyframes: gt,
          setReplayPlaybackMark: gt,
          playReplayFromStart: gt,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: gt,
          exportReplayVideo: gt,
          toggleRecording: gt,
          saveClip: gt,
          setRecorderPrefs: gt,
          setReplayViewerOpen: gt
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => kt.b,
          worldCodeAiGameState: () => kt.e
        },
        lookups: {
          localPos: () => Lt,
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
  42566: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      e: () => Nt
    });
    var kt = Bt(41822);
    let St = null;

    function Nt(tt) {
      St = tt
    }

    function gt() {
      const tt = St;
      if (void 0 === (null === tt || void 0 === tt ? void 0 : tt.wq)) return null;
      if ((0, kt.k)(tt)) return !1;
      try {
        return tt.wq()
      } catch (rt) {
        return (0, kt.o)(tt, rt), !1
      }
    }
  },
  8108: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => Nt,
      j: () => gt,
      m: () => kt,
      o: () => Lt
    });
    const kt = {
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
      St = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Nt = {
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
      gt = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Lt = [16]
  },
  44062: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      h: () => Nt,
      j: () => St
    });
    let kt = null;

    function St(tt) {
      kt = tt
    }

    function Nt(tt) {
      kt === tt && (kt = null)
    }

    function gt() {
      var tt;
      null === (tt = kt) || void 0 === tt || tt()
    }
  },
  43872: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt
    });
    var kt = Bt(4381),
      St = Bt(4383);

    function Nt() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function gt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Nt;
      (0, St.t)(kt.g.PointerLock, kt.h.Releasing, 0, 0, 0), tt()
    }
  },
  42423: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Ut,
      f: () => nt,
      j: () => it,
      k: () => Xt,
      n: () => xt
    });
    var kt = Bt(13),
      St = Bt(4381),
      Nt = Bt(4383),
      gt = Bt(4387),
      Lt = Bt(4574),
      Yt = Bt(19);
    let Dt = !1;
    const dt = [0, 0];

    function xt(tt, rt) {
      if (Dt = 0 !== tt || 0 !== rt, (0, gt.b)() && Dt) return !1;
      const Bt = (0, Nt.t)(St.g.Joystick, 0, tt, rt, 0);
      return Bt && (dt[0] = tt, dt[1] = rt), Bt
    }

    function nt() {
      return Dt
    }
    const Ut = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Mt(tt) {
      return tt.classList.contains("TouchKeyHit") && Wt() ? null : tt.firstElementChild
    }

    function it(tt) {
      return tt.classList.contains("TouchKeyHit") && !tt.classList.contains("CanvasZone") ? {
        whole: !Wt(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: ft(Mt(tt))
      }
    }

    function Wt() {
      return document.documentElement.classList.contains(Lt.q)
    }

    function ft(tt) {
      return !(tt instanceof HTMLElement) || tt.offsetWidth <= 0 || tt.offsetHeight <= 0 ? null : {
        width: tt.offsetWidth,
        height: tt.offsetHeight
      }
    }

    function Kt(tt, rt) {
      const Bt = tt => Math.min(65535, Math.round(4 * tt));
      return (Bt(tt) | Bt(rt) << 16) >>> 0
    }

    function Zt(tt) {
      return {
        x: tt.left + tt.width / 2,
        y: tt.top + tt.height / 2,
        radius: Math.min(tt.width, tt.height) / 2
      }
    }
    const Xt = new class {
      constructor(tt) {
        this.write = tt, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        rt ? this.elements.set(tt, {
          element: rt,
          hidden: Bt
        }) : this.elements.delete(tt), this.measureOne(tt)
      }
      measure() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = tt.left, this.canvasTop = tt.top;
        for (const rt of this.elements.keys()) this.measureOne(rt)
      }
      hitZone(tt, rt) {
        let Bt = null,
          kt = 1;
        for (const St of this.elements.keys()) {
          const Nt = this.shown(St);
          if (!Nt) continue;
          const {
            rect: gt,
            element: Lt
          } = Nt, Yt = Zt(gt), Dt = Math.max(0, gt.width / 2 - Yt.radius), dt = Math.max(0, gt.height / 2 - Yt.radius), xt = Math.max(0, Math.abs(tt - Yt.x) - Dt), nt = Math.max(0, Math.abs(rt - Yt.y) - dt), Ut = Lt.firstElementChild;
          let it = Math.hypot(xt, nt) / Yt.radius;
          const Wt = ft(Mt(Lt));
          Wt && (it = Math.min(it, Math.max(2 * Math.abs(tt - Yt.x) / Wt.width, 2 * Math.abs(rt - Yt.y) / Wt.height))), it < kt && (Bt = {
            code: St,
            element: Lt,
            key: Ut,
            ...Yt
          }, kt = it)
        }
        return Bt
      }
      measureOne(tt) {
        const rt = this.shown(tt);
        if (!rt) return void this.write(St.g.TouchZone, tt, 0, 0, 0);
        const {
          rect: Bt,
          element: kt
        } = rt, Nt = Zt(Bt);
        this.write(St.g.TouchZone, tt, Nt.x - this.canvasLeft, Nt.y - this.canvasTop, Kt(Bt.width, Bt.height));
        const gt = ft(Mt(kt));
        this.write(St.g.TouchZone, 256 | tt, 0, 0, gt ? Kt(gt.width, gt.height) : 0)
      }
      shown(tt) {
        const rt = this.elements.get(tt),
          Bt = kt.e.get("worldPanelHud");
        if (!rt || rt.hidden || "none" === Bt) return null;
        const St = rt.element.getBoundingClientRect();
        return St.width <= 0 || St.height <= 0 ? null : {
          rect: St,
          element: rt.element
        }
      }
    }(Nt.t);
    (0, Yt.j)(Lt.g, (() => {
      Xt.measure()
    }))
  },
  7870: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      d: () => gt,
      g: () => Dt
    });
    var kt = Bt(4381),
      St = Bt(4383);
    const Nt = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function gt(tt) {
      return tt instanceof HTMLElement && (!!(tt.isContentEditable || tt instanceof HTMLTextAreaElement || tt instanceof HTMLSelectElement) || tt instanceof HTMLInputElement && !Nt.has(tt.type))
    }

    function Lt(tt) {
      let rt = null;
      const Bt = Bt => {
          const St = gt(Bt);
          St !== rt && (rt = St, tt(kt.g.UiCapture, kt.r.Keyboard, 0, 0, St ? kt.r.Keyboard : 0))
        },
        St = tt => {
          Bt(tt.target)
        },
        Nt = tt => {
          Bt(tt.relatedTarget)
        },
        Lt = () => {
          Bt(document.activeElement)
        },
        Yt = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", St, Yt), document.addEventListener("focusout", Nt, Yt), document.addEventListener("keydown", Lt, Yt), Bt(document.activeElement), () => {
        document.removeEventListener("focusin", St, Yt), document.removeEventListener("focusout", Nt, Yt), document.removeEventListener("keydown", Lt, Yt)
      }
    }
    const Yt = new Map;

    function Dt(tt, rt) {
      var Bt;
      let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Yt.set(kt, (null !== (Bt = Yt.get(kt)) && void 0 !== Bt ? Bt : 0) & ~tt | rt & tt);
      let Nt = 0;
      for (const St of Yt.values()) Nt |= St;
      return (0, St.x)(tt, Nt & tt)
    }
  },
  44143: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ft,
      h: () => Kt
    });
    var kt = Bt(44149),
      St = Bt(2297),
      Nt = Bt(931),
      gt = Bt(2256),
      Lt = Bt(2416),
      Yt = Bt(1465),
      Dt = Bt(855),
      dt = Bt(1375);
    async function xt(tt, rt) {
      const {
        "3PSIDMCPP": Bt
      } = await (0, dt.postJsonWithMetricsCookiesAndJsonResponse)(`${Yt.clientSideServerUrls.indexUrl}/index/app-attestation`, rt, {
        retries: 0
      }, tt.getMetricsCookies());
      tt.setAppAttestedAuthJwt(Bt)
    }
    async function nt(tt) {
      if ("mobileAndroid" === Dt.siteUsed && await async function(tt) {
          try {
            return await xt(tt, {
              trafficCode: await tt.getTrafficCode()
            }), !0
          } catch (rt) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", rt), !1
          }
        }(tt)) return !0;
      try {
        const {
          token: rt
        } = await (0, Lt.c)();
        return await xt(tt, {
          appCheckToken: rt
        }), !0
      } catch (rt) {
        return rt instanceof St.c && "failed" === rt.code ? (console.warn("The app couldn't get an App Check token:", rt), tt.markAppAttestationTried()) : console.error("Failed to attest the app:", rt), !1
      }
    }
    async function Ut(tt, rt) {
      return function(tt) {
        return "object" === typeof tt && null !== tt && tt.code === Nt.e.VpnIp.code
      }(rt) && function(tt) {
        return gt.appBridge.supports("appCheck") && tt.isLoggedIn() && !tt.hasTriedAppAttestation()
      }(tt) && await nt(tt)
    }
    var Mt = Bt(42283),
      it = Bt(41806),
      Wt = Bt(41982);
    const ft = kt.c.timeForPlayerToConnect - 1e4;
    async function Kt(tt, rt, Bt, kt) {
      let St;
      try {
        St = await tt.getTrafficCode()
      } catch (dt) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", dt), new Wt.u(dt)
      }
      const {
        gameNameWithVariation: Nt,
        lobbyName: gt
      } = rt, Lt = () => {
        const rt = (0, Mt.f)(tt, Nt, gt, St, (tt => {
          var rt;
          return null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.isUsingCustomGameTexturePack(tt)) && void 0 !== rt && rt
        }));
        rt.joinOptions.wasmClient = !0;
        const Lt = (0, it.M)();
        return null !== Lt && (rt.joinOptions.renderBackend = Lt), rt.joinOptions.joinAdHold = kt, rt
      }, {
        roomName: Yt,
        joinOptions: Dt
      } = Lt();
      return {
        endpoint: rt.endpoint,
        roomName: Yt,
        joinOptions: Dt,
        session: {
          gameNameWithVariation: Nt,
          lobbyName: gt,
          playerDbId: tt.whamm
        },
        optionsAfterRefusal: async rt => await Ut(tt, rt) ? Lt().joinOptions : null
      }
    }
  },
  44320: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Mt,
      g: () => nt,
      h: () => xt,
      l: () => Ut
    });
    var kt = Bt(6155),
      St = Bt(39296),
      Nt = Bt(6127),
      gt = Bt(44209),
      Lt = Bt(42030);
    let Yt = null,
      Dt = null,
      dt = null;

    function xt(tt) {
      Yt = tt, Dt = null
    }

    function nt() {
      var tt, rt;
      return null !== (tt = null === (rt = Yt) || void 0 === rt ? void 0 : rt.footprint()) && void 0 !== tt ? tt : null
    }

    function Ut() {
      var tt;
      Yt = null, Dt = null, null === (tt = dt) || void 0 === tt || tt.sessionStopped()
    }

    function Mt() {
      return dt ??= new Lt.e((0, Nt.j)(), {
        gc: () => {
          const tt = (0, kt.b)();
          return null === tt ? null : {
            full30s: tt.fullGcs30s(),
            high: null !== tt.highEpisode()
          }
        },
        resetBaseline: () => {
          Dt = null
        },
        markBaseline: () => {
          Dt ??= nt()
        },
        headroomBytes: () => {
          const tt = nt();
          return null === tt || null === Dt ? null : Dt + (0, Nt.f)() - tt
        },
        sheds: () => {
          var tt, rt;
          return null !== (tt = null === (rt = Yt) || void 0 === rt ? void 0 : rt.sheds()) && void 0 !== tt ? tt : 0
        },
        reachable: St.j
      }, {
        now: () => performance.now(),
        after: (tt, rt) => {
          const Bt = setTimeout(rt, tt);
          return () => {
            clearTimeout(Bt)
          }
        }
      }, (() => {
        const tt = (0, gt.h)();
        null !== tt && (0, gt.r)(tt)
      }), (tt => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${tt}`)
      })), dt
    }
  },
  8344: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return gt(tt, rt)
    }

    function St(tt, rt) {
      return gt(Nt(tt), Nt(rt))
    }

    function Nt(tt) {
      var rt, Bt, kt, St, Nt;
      return {
        textureOverrides: null !== (rt = tt.textureOverrides) && void 0 !== rt ? rt : {},
        modelOverrides: null !== (Bt = tt.modelOverrides) && void 0 !== Bt ? Bt : {},
        skyBoxes: null !== (kt = tt.skyBoxes) && void 0 !== kt ? kt : {},
        customCss: null !== (St = tt.customCss) && void 0 !== St ? St : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Nt = tt.animations) && void 0 !== Nt ? Nt : {}
      }
    }

    function gt(tt, rt) {
      if (tt === rt) return !0;
      if ("object" !== typeof tt || "object" !== typeof rt || null === tt || null === rt || Array.isArray(tt) !== Array.isArray(rt)) return !1;
      const Bt = tt,
        kt = rt,
        St = Object.keys(Bt);
      return St.length === Object.keys(kt).length && St.every((tt => Object.prototype.hasOwnProperty.call(kt, tt) && gt(Bt[tt], kt[tt])))
    }
    Bt.d(rt, {
      b: () => St,
      f: () => kt
    })
  },
  44203: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => wt,
      e: () => Xt,
      h: () => it,
      k: () => Mt
    });
    var kt = Bt(2447),
      St = Bt(1487),
      Nt = Bt(44135),
      gt = Bt(9859),
      Lt = Bt(41988),
      Yt = Bt(41982);
    const Dt = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      dt = 3,
      xt = [500, 1500];

    function nt(tt) {
      const rt = new URL(tt);
      return {
        secure: "https:" === rt.protocol || "wss:" === rt.protocol,
        host: rt.host,
        pathname: rt.pathname.replace(/\/+$/, ""),
        search: rt.searchParams.toString()
      }
    }

    function Ut(tt, rt, Bt) {
      const {
        secure: kt,
        host: St,
        pathname: Nt,
        search: gt
      } = nt(tt);
      return `${kt?"https":"http"}://${St}${Nt}/matchmake/${rt}/${encodeURIComponent(Bt)}${gt?`?${gt}`:""}`
    }

    function Mt(tt, rt) {
      var Bt;
      const kt = null !== (Bt = rt.protocol) && void 0 !== Bt ? Bt : "ws";
      if ("ws" !== kt) throw new Error(`seat reservation asks for the ${kt} transport`);
      const {
        secure: St,
        host: Nt,
        pathname: gt,
        search: Lt
      } = nt(tt), Yt = new URLSearchParams(Lt);
      Yt.append("sessionId", rt.sessionId), rt.reconnectionToken && Yt.append("reconnectionToken", rt.reconnectionToken);
      return `${St?"wss":"ws"}://${rt.room.publicAddress||`${Nt}${gt}`}/${rt.room.processId}/${rt.room.roomId}?${Yt.toString()}`
    }
    async function it(tt, rt, Bt) {
      var Lt;
      let Dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const nt = null !== (Lt = Dt.sleep) && void 0 !== Lt ? Lt : kt.d,
        Mt = new St.e(Dt.signal),
        it = new gt.e((() => {
          (0, St.k)(Mt.controller, new gt.f("seat"))
        })),
        {
          signal: Zt
        } = Mt;
      try {
        const kt = await (0, Nt.c)((() => async function(tt, rt, Bt, kt) {
          var Nt;
          const {
            signal: gt,
            sleep: Lt
          } = kt, Dt = Ut(tt, "joinOrCreate", rt), nt = JSON.stringify(Bt);
          let Mt = null;
          for (let Ut = 0; Ut < dt; Ut++) {
            var it;
            if (Ut > 0) await Lt(null !== (it = xt[Ut - 1]) && void 0 !== it ? it : 1500, gt);
            let tt;
            (0, St.s)(gt);
            try {
              tt = await ft(Dt, nt, kt)
            } catch (Zt) {
              (0, St.s)(gt), Mt = Wt(Zt);
              continue
            }
            const {
              response: rt,
              answer: Bt,
              refusal: Nt,
              lost: dt
            } = tt;
            if (null === dt) {
              if (null !== Nt) throw Kt(Nt, Bt);
              if (rt.ok && null !== Bt && ht(Bt)) return Bt;
              Mt = new Yt.t(`seat request answered HTTP ${rt.status}${null===Bt?" without JSON":" without a seat"}`, !1, void 0, rt.status)
            } else Mt = Wt(dt.error)
          }
          throw null !== (Nt = Mt) && void 0 !== Nt ? Nt : new Yt.t("seat request made no attempt", !1)
        }(tt, rt, Bt, {
          ...Dt,
          signal: Zt,
          sleep: nt
        })), Zt, nt);
        return it.answered(), kt
      } finally {
        it.stop(), Mt.unfollow()
      }
    }

    function Wt(tt) {
      return new Yt.t(tt instanceof Error ? tt.message : String(tt), !0, tt)
    }
    async function ft(tt, rt, Bt) {
      var kt;
      const {
        signal: Nt
      } = Bt, gt = null !== (kt = Bt.fetch) && void 0 !== kt ? kt : fetch, Lt = await gt(tt, {
        method: "POST",
        headers: {
          ...Dt,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: rt,
        credentials: "include",
        signal: Nt
      }), {
        answer: Yt,
        lost: dt
      } = await async function(tt) {
        try {
          const rt = await tt.json();
          return {
            answer: "object" === typeof rt && null !== rt ? rt : null,
            lost: null
          }
        } catch (rt) {
          return {
            answer: null,
            lost: rt instanceof SyntaxError ? null : {
              error: rt
            }
          }
        }
      }(Lt), xt = null !== Yt && "string" === typeof Yt.error ? Yt.error : null;
      var nt;
      null !== xt && (null === (nt = Bt.onRefusal) || void 0 === nt || nt.call(Bt));
      return (0, St.s)(Nt), {
        response: Lt,
        answer: Yt,
        refusal: xt,
        lost: dt
      }
    }

    function Kt(tt, rt) {
      return new Yt.n(tt, "number" === typeof(null === rt || void 0 === rt ? void 0 : rt.code) ? rt.code : 0, (0, Lt.l)(tt).text)
    }
    class Zt extends Error {
      constructor(tt, rt) {
        super(tt), this.code = rt, this.name = "SeatHttpError"
      }
    }
    async function Xt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: St,
        answer: Nt,
        refusal: gt,
        lost: Lt
      } = await ft(Ut(tt, "reconnect", rt), JSON.stringify({
        reconnectionToken: Bt
      }), kt);
      if (null !== Lt) throw Lt.error;
      if (!St.ok) {
        const tt = null !== Nt && "number" === typeof Nt.code && 0 !== Nt.code ? Nt.code : St.status;
        throw new Zt(`the seat's reconnect was refused: ${null!==gt&&void 0!==gt?gt:`HTTP ${St.status}`}`, tt)
      }
      if (null !== gt) throw Kt(gt, Nt);
      if (null === Nt || !ht(Nt)) throw new Error("the seat's reconnect answered " + (null === Nt ? "without JSON" : "without a seat"));
      return {
        ...Nt,
        reconnectionToken: Bt
      }
    }
    const Qt = 10;

    function wt(tt) {
      if (tt.byteLength < 2 || tt[0] !== Qt) return null;
      const rt = 2 + tt[1];
      return rt > tt.byteLength ? null : (new TextDecoder).decode(tt.subarray(2, rt))
    }

    function ht(tt) {
      const rt = tt.room;
      return "string" === typeof tt.sessionId && "object" === typeof rt && null !== rt && "string" === typeof rt.roomId && "string" === typeof rt.processId && "string" === typeof rt.name
    }
  },
  8341: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      d: () => Lt
    });
    var kt = Bt(3013),
      St = Bt(8344);
    let Nt = null;

    function gt(tt) {
      Nt = {
        pack: tt.metaData.id === kt.d ? null : tt
      }
    }

    function Lt(tt) {
      return !(null === Nt || !(0, St.f)(Nt.pack, tt)) && (Nt = null, !0)
    }
  },
  41681: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44335: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St,
      h: () => kt
    });
    const kt = "bloxd-wasm-joined",
      St = "bloxd-wasm-first-view"
  },
  44119: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      followPageUiPack: () => tW,
      loadGameAheadOfCode: () => hU,
      packForGame: () => Ei,
      playWasmGame: () => UW,
      prefetchWasmPreviews: () => UU,
      setGamePackConfirm: () => CM,
      startWasmPlay: () => NW,
      startWasmPreviews: () => nU
    });
    var kt = Bt(931),
      St = Bt(1501),
      Nt = Bt(459),
      gt = Bt(44124),
      Lt = Bt(2571),
      Yt = Bt(19),
      Dt = Bt(7102),
      dt = Bt(7484),
      xt = Bt(1745),
      nt = Bt(2304),
      Ut = Bt(1759),
      Mt = Bt(10473),
      it = Bt(1590),
      Wt = Bt(13386),
      ft = Bt(928),
      Kt = Bt(1595),
      Zt = Bt(6963),
      Xt = Bt(2436),
      Qt = Bt(5956);
    let wt = null,
      ht = null,
      Ot = null,
      jt = !1,
      Pt = "previews",
      ct = null,
      bt = !1,
      mt = 0,
      yt = null,
      Ft = 0;

    function pt(tt) {
      Pt = tt
    }

    function st(tt) {
      var rt;
      const Bt = tt instanceof Error ? tt.name : null;
      return null !== (rt = ft.e.find((tt => tt === Bt))) && void 0 !== rt ? rt : "other"
    }

    function Ct() {
      wt ??= performance.now()
    }

    function Vt() {
      Tt(null === ct || "ok" === ct ? "stopped" : ct)
    }

    function Tt(tt) {
      var rt;
      const Bt = yt;
      if (null === Bt) return;
      yt = null;
      const kt = performance.now();
      (0, Kt.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (rt = ht) && void 0 !== rt ? rt : Bt) - Bt)),
        bootMs: Math.round(kt - Bt),
        recycles: mt
      }, {
        outcome: tt,
        deviceMemory: (0, Zt.e)()
      })
    }

    function ut(tt) {
      ht ??= performance.now(), ct = tt, Ft > 0 && Jt()
    }

    function Jt() {
      null !== ht && null !== ct && (0, it._)("wasm_loaded", ht, `${ct}:${(0,Zt.e)()}`)
    }
    const At = {
      ready: () => {
        Xt.c.markAdmissionAwaited()
      },
      adEnded: () => {
        Xt.c.markJoinAdEnded()
      },
      admitted: () => {
        Xt.c.markAdmitted()
      }
    };
    var qt = Bt(44130),
      zt = Bt(471),
      lt = Bt(855),
      ot = Bt(31);
    var et = Bt(42292),
      Ht = Bt(1960),
      vt = Bt(44135),
      It = Bt(13353),
      Gt = Bt(9859),
      Rt = Bt(42907),
      Et = Bt(2600),
      tr = Bt(8079),
      rr = Bt(41968),
      Br = Bt(44037),
      kr = Bt(43985);
    const Sr = {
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

    function Nr(tt) {
      const rt = {
        ...Br.b[tt]
      };
      for (const Bt of Object.keys(Sr[tt])) delete rt[Bt];
      return rt
    }

    function gr() {
      var tt, rt;
      return null === (tt = null === (rt = (0, rr.l)()) || void 0 === rt ? void 0 : rt.localPlayerAlive()) || void 0 === tt || tt
    }

    function Lr() {
      var tt, rt;
      return null !== (tt = null === (rt = (0, rr.l)()) || void 0 === rt ? void 0 : rt.localDeaths()) && void 0 !== tt ? tt : null
    }
    const Yr = {
        current: gr,
        watch: tt => {
          let rt = gr(),
            Bt = Lr();
          return (0, tr.u)((() => {
            const kt = gr(),
              St = Lr(),
              Nt = null !== St && null !== Bt && St !== Bt;
            Bt = St, Nt ? (rt || tt(!0), tt(!1), kt && tt(!0), rt = kt) : kt !== rt && (rt = kt, tt(kt))
          }))
        }
      },
      Dr = {
        states: {
          ...Nr("states"),
          localPlayerAlive: Yr
        },
        events: {
          ...Nr("events"),
          localPlayerAliveSet: {
            watch: Yr.watch
          }
        },
        commands: {
          ...Nr("commands"),
          respawn: () => {
            var tt;
            null === (tt = (0, rr.l)()) || void 0 === tt || tt.respawn()
          },
          playEmote: tt => {
            var rt;
            null === (rt = (0, rr.l)()) || void 0 === rt || rt.send(kr.e.PlayEmote, (0, kr.M)({
              Gd: tt
            }))
          },
          applyTemporaryThirdPerson: tt => {
            var rt;
            let {
              durationMs: Bt
            } = tt;
            null === (rt = (0, rr.l)()) || void 0 === rt || rt.thirdPersonFor(Bt)
          },
          bindCustomButtonKeys: tt => {
            var rt;
            null === (rt = (0, rr.l)()) || void 0 === rt || rt.bindCustomButtonKeys(tt)
          },
          pressCustomButton: tt => {
            let {
              id: rt,
              down: Bt
            } = tt;
            const kt = (0, rr.l)();
            !0 === (null === kt || void 0 === kt ? void 0 : kt.pressCustomButton(rt, Bt)) && Bt && kt.predictSpectatorSwitch(rt, Et.c.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: tt => {
            const rt = (0, kr.Y)({
                kx: tt
              }),
              Bt = () => {
                const tt = (0, rr.l)();
                return !(null !== tt && void 0 !== tt && tt.isSessionLive) || tt.send(kr.e.StopSleeping, rt)
              };
            if (!Bt()) {
              const tt = (0, tr.u)((() => {
                Bt() && tt()
              }))
            }
          },
          setCameraZoom: tt => {
            var rt;
            null === (rt = (0, rr.l)()) || void 0 === rt || rt.setCameraZoom(tt)
          }
        },
        queries: Nr("queries"),
        lookups: {
          ...Nr("lookups"),
          cameraZoom: () => {
            var tt, rt;
            return null !== (tt = null === (rt = (0, rr.l)()) || void 0 === rt ? void 0 : rt.cameraZoom()) && void 0 !== tt ? tt : 0
          }
        }
      };
    var dr = Bt(41988),
      xr = Bt(7411),
      nr = Bt(41982),
      Ur = Bt(41985),
      Mr = Bt(44143),
      ir = Bt(1512),
      Wr = Bt(122),
      fr = Bt(7113),
      Kr = Bt(3326),
      Zr = Bt(1415);
    const Xr = {
      eD: () => (0, ir.e)(),
      inbuiltOverwritten: () => fr.f,
      reflectApplyHit: () => Zr.b,
      definerHit: () => Wr.currentUrl.c,
      emitReplaced: () => (0, Yt.c)(),
      confirmMesh: () => (0, Kr.c)(),
      confirmMeshHitStack: () => (0, Kr.d)()
    };
    var Qr = Bt(41991),
      wr = Bt(44156);
    var hr = Bt(13),
      Or = Bt(2579),
      jr = Bt(2542),
      Pr = Bt(2632),
      cr = Bt(1452),
      br = Bt(1503),
      mr = Bt(41778);

    function yr() {
      return br.d.get().getCurrentLanguageCode()
    }

    function Fr(tt) {
      const rt = () => {
        tt({
          translate: (tt, rt) => (0, cr.u)(yr(), tt, rt),
          keyBindingText: tt => {
            const rt = (0, jr.r)(tt, hr.e.get("isTouchScreen"));
            return null !== rt ? (0, cr.w)(yr(), rt.translationKey, rt.params) : (0, jr.j)((0, jr.n)(tt))
          },
          socialBadge: Pr.g,
          hiddenNames: Or.c.shown,
          loadsFontRest: (0, mr.e)(yr())
        })
      };
      let Bt = !1;
      const kt = () => {
        const tt = yr();
        (0, cr.j)(tt).then((() => {
          Bt || tt !== yr() || rt()
        }))
      };
      let St = (0, Pr.k)();
      rt(), kt();
      const Nt = [(0, br.g)((() => {
        rt(), kt()
      })), (0, Yt.j)("customBindingsChanged", rt), (0, Yt.j)("appManagerUpdated|isTouchScreen", rt), (0, Pr.b)((() => {
        const tt = (0, Pr.k)();
        tt !== St && (St = tt, rt())
      })), Or.c.subscribe(rt)];
      return () => {
        Bt = !0;
        for (const tt of Nt) tt()
      }
    }
    var pr = Bt(1559),
      ar = Bt(1458),
      sr = Bt(43872),
      Cr = Bt(42067);
    const Vr = {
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
        noContextHelp: "Restart your browser. If that doesn\u2019t help, check that hardware acceleration is on in its settings.",
        noContextHelpGraphics: "Restart your browser. If that doesn\u2019t help, check that graphics acceleration is on in its settings.",
        noContextHelpOpenBrowser: "Try opening bloxd.io in your browser instead.",
        noContextHelpOtherBrowser: "Restart your device, or try another browser.",
        noContextHelpWait: "Restart your device, then try again.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still no 3D graphics. Restart your computer, then check that hardware acceleration is on in your browser\u2019s settings.",
        noContextStillHelpGraphics: "Still no 3D graphics. Restart your computer, then check that graphics acceleration is on in your browser\u2019s settings.",
        noContextStillHelpApp: "Still no 3D graphics. Close the app fully, then open it again.",
        noContextStillHelpOpenBrowser: "Still no 3D graphics. Try opening bloxd.io in your browser instead.",
        noContextStillHelpOtherBrowser: "Still no 3D graphics. Restart your device, or try another browser.",
        noContextStillHelpWait: "Still no 3D graphics. Restart your device, then try again.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: ar.wasmScreens
    };
    let Tr = null;

    function ur(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Tr ? function(tt) {
        var rt, Bt;
        let kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [St, Nt] = tt.split(":"), gt = null !== (rt = null === (Bt = Vr[St]) || void 0 === Bt ? void 0 : Bt[Nt]) && void 0 !== rt ? rt : tt;
        return gt.replace(/\{\{(\w+)\}\}/g, ((tt, rt) => {
          var Bt;
          return null !== (Bt = kt[rt]) && void 0 !== Bt ? Bt : tt
        }))
      }(tt, rt) : Tr(tt, rt)
    }
    const Jr = {
      background: "position:fixed;top:0;right:0;bottom:0;left:0;display:flex;align-items:center;justify-content:center;background:rgba(23,29,51,0.85);font:600 1.25rem rubik,system-ui,sans-serif;color:#fff",
      panel: "max-width:min(80vw,40rem);padding:1rem;background:#2e3a66;border:1px solid #101010;text-align:center",
      title: "margin:-1rem -1rem 1rem;padding:0.5rem 1rem;background:#394980;border-bottom:1px solid #101010;font-size:2rem;font-weight:700",
      buttons: "display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;margin-top:1rem",
      button: "min-width:88px;min-height:44px;padding:0.4em 0.8em;border:1px solid #101010;font:700 1.5rem rubik,system-ui,sans-serif;cursor:pointer",
      confirm: "background:#ffb914;color:#191202",
      cancel: "background:#e94646;color:#170505"
    };
    let Ar = 0;

    function qr(tt, rt, Bt) {
      const kt = document.createElement(tt);
      return kt.className = rt, Bt.append(kt), kt
    }

    function zr(tt, rt) {
      (0, sr.d)(), Ar++;
      const Bt = `failureScreen-${Ar}`,
        kt = document.createElement("div");
      kt.className = "GenericPopup", kt.style.cssText = "position:relative;z-index:100", kt.setAttribute("role", "alertdialog"), kt.setAttribute("aria-modal", "true"), kt.setAttribute("aria-labelledby", `${Bt}-title`), kt.setAttribute("aria-describedby", `${Bt}-help`);
      const St = qr("div", "MiddleScreenPopupBackground ShowBackground", kt),
        Nt = qr("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", St);
      Nt.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const gt = qr("div", "PromptGenericPopup", Nt),
        Lt = qr("h2", "PopupHeader SmallTextBold", gt);
      Lt.id = `${Bt}-title`, Lt.textContent = ur(tt.title);
      const Yt = qr("p", "PromptGenericPopupSubtitle SmallTextLight", gt);
      if (Yt.id = `${Bt}-help`, Yt.textContent = ur(tt.help, tt.helpValues), Yt.style.cssText = "margin:0;white-space:pre-line", tt.discordLink) {
        const tt = qr("a", "PromptGenericPopupSubtitle SmallTextLight", gt);
        tt.href = Cr.c, tt.target = "_blank", tt.rel = "noreferrer", tt.setAttribute("data-pad-mouse-only", "true"), tt.style.cssText = "display:inline-flex;align-items:center;min-height:44px;padding:0;color:#82b3f5", tt.textContent = ur("wasmScreens:reportOnDiscord")
      }
      const Dt = qr("div", "PromptGenericPopupBody", gt);
      document.body.append(kt);
      const dt = "fixed" === getComputedStyle(St).position;
      dt || (St.style.cssText = Jr.background, Nt.style.cssText += `;${Jr.panel}`, Lt.style.cssText = Jr.title, Dt.style.cssText = Jr.buttons);
      const xt = (0, pr.r)({
        id: Bt,
        kind: "popup",
        getRoot: () => St,
        close: null,
        memoryKey: null
      });
      return new Promise((Bt => {
        const St = tt => {
            null === rt || void 0 === rt || rt.removeEventListener("abort", Nt), xt(), kt.remove(), Bt(tt)
          },
          Nt = () => {
            St(!1)
          };
        null === rt || void 0 === rt || rt.addEventListener("abort", Nt, {
          once: !0
        });
        const gt = (tt, rt) => {
          const Bt = qr("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${rt?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, Dt);
          Bt.type = "button", Bt.setAttribute(rt ? "data-pad-default-focus" : "data-pad-destructive", "true"), dt || (Bt.style.cssText = `${Jr.button};${rt?Jr.confirm:Jr.cancel}`), qr("div", "ButtonClip", Bt), qr("div", "ButtonBody", Bt).textContent = ur(tt), Bt.addEventListener("click", (() => {
            St(rt)
          }))
        };
        null !== tt.cancel && gt(tt.cancel, !1), gt(tt.confirm, !0)
      }))
    }
    var lr = Bt(13351),
      or = Bt(469),
      er = Bt(153),
      Hr = Bt(2605),
      vr = Bt(3299),
      Ir = Bt(44115),
      Gr = Bt(3304);
    const Rr = ["none", "idle", "now"];

    function Er() {
      const tt = () => (0, vr.x)();
      return {
        memoryBytes: () => (0, vr.q)().buffer.byteLength,
        reserveUpFront: rt => tt().mn(rt),
        reserveAhead: rt => tt().bn(rt),
        setCeiling: rt => {
          tt().yn(rt)
        },
        lowWater: () => Rr[tt().cn()] ?? "none",
        stats: () => function(tt) {
          const rt = new Uint32Array((0, vr.q)().buffer, tt, 17),
            Bt = tt => rt[tt] ?? 0,
            kt = tt => ({
              upFront: Bt(tt),
              ahead: Bt(tt + 1),
              onDemandInFrame: Bt(tt + 2),
              onDemand: Bt(tt + 3)
            });
          return {
            memoryBytes: Bt(0),
            initialBytes: Bt(1),
            liveBytes: Bt(2),
            peakLiveBytes: Bt(3),
            headroomBytes: Bt(4),
            unusedBytes: Bt(5),
            ceilingBytes: Bt(6),
            reservesRefused: Bt(7),
            grows: kt(8),
            grownBytes: kt(12),
            allocationsRefused: Bt(16)
          }
        }(tt().Fn()),
        takeBallast: () => tt().pn(),
        takePressure: () => tt().sn()
      }
    }
    var tB = Bt(7806),
      rB = Bt(6191);
    var BB = Bt(44076),
      kB = Bt(1597),
      SB = Bt(2421),
      NB = Bt(1601),
      gB = Bt(5981),
      LB = Bt(42338),
      YB = Bt(42297),
      DB = Bt(42299),
      dB = Bt(831);
    var xB = Bt(6435),
      nB = Bt(44164),
      UB = Bt(1465),
      MB = Bt(1487),
      iB = Bt(2447),
      WB = Bt(6969),
      fB = Bt(7072),
      KB = Bt(6577),
      ZB = Bt(62),
      XB = Bt(1005),
      QB = Bt(2427),
      wB = Bt(1003),
      hB = Bt(13226),
      OB = Bt(992),
      jB = Bt(44170),
      PB = Bt(8083),
      cB = Bt(42566),
      bB = Bt(6983),
      mB = Bt(6089);
    const yB = "webGpuHiddenKillRetry",
      FB = 144e5;
    var pB = Bt(44175);

    function aB(tt) {
      let {
        surface: rt,
        backend: Bt
      } = tt;
      const kt = (St = rt.width, Nt = rt.height, Math.max(0, St) * Math.max(0, Nt) * 8);
      var St, Nt;
      if ("webgl" !== Bt && "webgl1" !== Bt) return kt;
      try {
        var gt;
        const tt = rt,
          kt = "webgl" === Bt ? tt.getContext("webgl2") : tt.getContext("webgl");
        null === kt || void 0 === kt || null === (gt = kt.getExtension("WEBGL_lose_context")) || void 0 === gt || gt.loseContext()
      } catch {}
      return kt
    }
    var sB = Bt(6995);

    function CB(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Bt;
        const kt = rt(),
          St = tt ? kt.getContext("webgl") : kt.getContext("webgl2");
        return null !== St && (null === (Bt = St.getExtension("WEBGL_lose_context")) || void 0 === Bt || Bt.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var VB = Bt(44100),
      TB = Bt(42275);
    const uB = (JB = function(tt) {
      const rt = new URLSearchParams(tt).get("wasmFill");
      return "any" === rt || "cores" === rt ? rt : null
    }("undefined" === typeof window ? "" : window.location.search), AB = dB.d.wasm_fill_any_cores_v1, null !== JB ? "any" === JB : "any_cores" === AB);
    var JB, AB;
    const qB = "[bloxd-wasm-client]",
      zB = [6e4, 12e4];
    let lB, oB = null;

    function eB(tt, rt) {
      clearTimeout(lB), oB = tt;
      const Bt = (tt, kt, St) => {
        lB = setTimeout((() => {
          const {
            due: St,
            filledBefore: Nt
          } = (0, VB.d)(), gt = function(tt, rt, Bt) {
            if (!(0, TB.c)(uB)) return "gate";
            const kt = tt.joined();
            return null === kt ? "no-game" : kt !== oB ? "other-game" : tt.halted() ? "halted" : rt > 0 ? null : Bt > 0 ? "filled-before" : "none-listed"
          }(rt, St, Nt);
          if ((0, Kt.logClientMeasurement)("wasm_cache_fill", {
              due: St,
              filledBefore: Nt,
              atS: kt / 1e3
            }, {
              result: null !== gt && void 0 !== gt ? gt : "filling"
            }), null === gt) {
            console.info(`${qB} wasm cache fill: downloading ${St} module(s) for the HTTP cache, ${kt/1e3} s after playable`);
            const tt = performance.now();
            return void(0, VB.h)().then((rt => {
              let {
                downloaded: Bt,
                failed: kt
              } = rt;
              const St = (0, VB.d)().due,
                Nt = Math.round(performance.now() - tt),
                gt = kt > 0 ? "failed" : St > 0 ? "left" : "filled";
              (0, Kt.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Bt,
                failed: kt,
                left: St,
                ms: Nt
              }, {
                result: gt
              }), console.info(`${qB} wasm cache fill ${gt}: ${Bt} downloaded, ${kt} failed, ${St} still due, ${Nt} ms`)
            }))
          }
          const Lt = "gate" === gt ? void 0 : zB[tt + 1],
            Yt = `${qB} wasm cache fill skipped: ${gt}, ${kt/1e3} s after playable, ${`${St} module(s) due, ${Nt} filled before`}${void 0===Lt?"":"; checking again later"}`;
          "none-listed" === gt || "filled-before" === gt ? console.info(Yt) : "gate" !== gt && console.warn(Yt), void 0 !== Lt && Bt(tt + 1, Lt, Lt - kt)
        }), St)
      };
      Bt(0, zB[0], zB[0])
    }
    var HB = Bt(41907),
      vB = Bt(1110);
    const IB = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var GB = Bt(44181);
    class RB {
      constructor(tt, rt, Bt) {
        this.showView = tt, this.holdForAd = rt, this.render = Bt
      }
      pointerUnlockRequestsChanged() {
        (0, jB.I)()
      }
      untilPointerLockSettled() {
        return (0, jB.Z)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, jB.B)())
        }]
      }
      setGameViewShown(tt) {
        this.showView(tt)
      }
      setGameView(tt) {
        (0, GB.m)(tt)
      }
      videoAdHold(tt, rt) {
        this.holdForAd(tt, rt)
      }
      gameRender() {
        return this.render()
      }
    }
    class EB {
      leave(tt) {
        ! function(tt) {
          if (null !== (0, Ut.b)().websocketUrl) try {
            (0, tr.G)().leaveGame(tt)
          } finally {
            (0, Ut.p)({
              websocketUrl: null
            })
          }
        }(tt)
      }
      isReplay() {
        return !1
      }
    }
    class tk {
      constructor(tt) {
        this.workMs = tt
      }
      watchFrameStarts(tt) {
        return (0, tr.o)(tt)
      }
      watchFrames(tt) {
        return (0, tr.n)(tt)
      }
      watchTicks(tt) {
        return (0, tr.u)(tt)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var rk = Bt(42084),
      Bk = Bt(1761),
      kk = Bt(44188);

    function Sk(tt) {
      return tt >= 0 ? Math.min(1, tt) : 0
    }

    function Nk(tt, rt) {
      const {
        fade: Bt
      } = tt;
      return null === Bt || rt - Bt.at >= Bt.ms ? tt.volume : Bt.from + (tt.volume - Bt.from) * Math.max(0, (rt - Bt.at) / Bt.ms)
    }

    function gk(tt) {
      const rt = Object.entries(tt),
        Bt = new Uint32Array(rt.length);
      let kt = 0;
      for (const [gt, [, Lt]] of rt.entries()) Bt[gt] = Lt.length, kt += Lt.length;
      const St = new Float64Array(3 * kt);
      let Nt = 0;
      for (const [, gt] of rt)
        for (const tt of gt) St.set(tt, Nt), Nt += 3;
      return {
        blocks: rt.map((tt => {
          let [rt] = tt;
          return rt
        })).join("\0"),
        counts: Bt,
        values: St
      }
    }
    class Lk {
      constructor(tt, rt) {
        this.core = tt, this.warn = rt, this.latest = 0
      }
      async feed() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk;
        const rt = ++this.latest;
        let Bt;
        try {
          Bt = await tt()
        } catch (kt) {
          return void(this.core.isStopped || rt !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", kt))
        }
        rt === this.latest && (this.core.setBlockColours(Bt) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Yk() {
      return gk((await Bt.e(9).then((() => Bt(39609)))).averageColors)
    }
    var Dk = Bt(8087),
      dk = Bt(8095),
      xk = Bt(41927),
      nk = Bt(6400),
      Uk = Bt(42076),
      Mk = Bt(41888),
      ik = Bt(463),
      Wk = Bt(10129),
      fk = Bt(461),
      Kk = Bt(155),
      Zk = Bt(41822);
    const Xk = [3e4, 12e4, 3e5];
    class Qk extends Error {}
    const wk = {
      mobTypes: ik.g,
      vehicleTypes: Wk.c,
      mobAiStates: ik.f,
      playerPoses: fk.j
    };
    var hk = Bt(41808),
      Ok = Bt(41824),
      jk = Bt(41848);

    function Pk(tt) {
      const {
        lost: rt,
        nowMs: Bt,
        drewAtMs: kt,
        visibilityChangedAtMs: St,
        hidden: Nt,
        animationFrameAtMs: gt
      } = tt;
      let Lt;
      return Lt = Nt ? "hidden" : null === kt ? "none" : null !== St && St > kt ? "shown" : ck(Bt - kt), {
        lossCause: void 0 === rt ? "none" : (0, bB.q)(!1, rt.message, "destroyed" === rt.reason),
        lossStall: Lt,
        lossRaf: null === gt ? "none" : ck(Bt - gt)
      }
    }

    function ck(tt) {
      return String(Math.max(0, Math.round(tt)))
    }
    var bk = Bt(6178),
      mk = Bt(41610),
      yk = Bt(42013);
    const Fk = [15, 60, 300, 900, 1800],
      pk = 4,
      ak = 100;

    function sk(tt, rt) {
      return Math.max(0, Math.floor((rt - tt) / 1e3))
    }

    function Ck(tt) {
      return Fk.filter((rt => rt <= tt)).length
    }

    function Vk(tt) {
      return tt
    }

    function Tk(tt) {
      var rt;
      return null !== (rt = Fk[Ck(tt) - 1]) && void 0 !== rt ? rt : 0
    }

    function uk(tt) {
      return Math.round(tt / mk.f)
    }
    var Jk = Bt(41924),
      Ak = Bt(44190),
      qk = Bt(1234),
      zk = Bt(10794),
      lk = Bt(44192),
      ek = Bt(44199),
      Hk = Bt(3351),
      vk = Bt(1582);
    const Ik = "Reconnecting";
    class Gk {
      constructor(tt) {
        this.hooks = tt, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = tt => {
          tt.persisted || this.leave()
        }, this.controller = new Hk.h((rt => tt.reconnect(rt)), {
          isSessionLive: () => !this.ended && tt.isLive(),
          onPhaseChanged: tt => {
            this.onPhaseChanged(tt)
          },
          onReconnected: rt => {
            tt.onReconnected(rt)
          },
          onGaveUp: rt => {
            !this.ended && tt.isLive() && tt.onGaveUp(this.sessionBased, rt)
          }
        })
      }
      onInitialInfo(tt, rt) {
        this.graceMs = tt, this.sessionBased = rt
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(tt) {
        this.ended || this.controller.onConnectionLost(tt, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const tt = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          rt = this.controller.heldToken;
        this.end(), tt && "" !== rt && this.hooks.releaseSeat(rt)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(tt) {
        const rt = (0, Hk.E)(tt);
        rt !== this.stopped && (this.stopped = rt, this.hooks.freeze(rt));
        const Bt = "frozen" === tt || "resuming" === tt && this.frozen;
        Bt && !this.frozen ? (0, vk.A)(Ik, {
          overridesPause: !0
        }) : !Bt && this.frozen && (0, vk.z)(Ik), this.frozen = Bt, this.setListening("connected" !== tt), Yt.g.Fx(Hk.C, Bt ? "frozen" : tt)
      }
      setListening(tt) {
        tt !== this.listening && (this.listening = tt, tt ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Rk = Bt(7870),
      Ek = Bt(4381);
    const tS = Ek.r.KeysDisabled | Ek.r.LookFrozen | Ek.r.ClicksSuppressed,
      rS = Hk.k;
    var BS = (0, ek.c)("resumingConn");
    class kS {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = tt, this.now = rt, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, BS, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Gk({
          reconnect: tt => this.reconnect(tt),
          isLive: () => tt.isLive(),
          onReconnected: rt => {
            this.landed = rt, tt.onReconnected(rt), this.landIfResumed()
          },
          onGaveUp: (rt, Bt) => {
            this.abortAttempt(), tt.onGaveUp(rt, Bt)
          },
          freeze: rt => {
            tt.fC(rt), (0, Rk.g)(tS, rt ? tS : 0, "reconnectFreeze")
          },
          releaseSeat: tt => {
            this.releaseSeat(tt)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, lk.d)(this, BS)[BS]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(tt) {
        let {
          conn: rt,
          graceMs: Bt,
          sessionBased: kt,
          replayOffer: St
        } = tt;
        this.session.onInitialInfo(Bt, kt), this.isResuming() && (this.initialInfoConn = rt, this.initialInfoOffer = St, this.landIfResumed())
      }
      onResumeComplete(tt) {
        0 !== tt && (tt === (0, lk.d)(this, BS)[BS] ? ((0, lk.d)(this, BS)[BS] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = tt))
      }
      onDropped(tt) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, lk.d)(this, BS)[BS] = 0, this.session.onConnectionLost(tt)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, lk.d)(this, BS)[BS] = 0, this.session.end()
      }
      reconnect(tt) {
        const rt = this.attempt;
        if (null !== rt && this.awaitingJoinRoom(rt)) return rt.result;
        this.abortAttempt();
        const Bt = new AbortController,
          kt = this.drops,
          St = {
            attachedAt: null
          },
          Nt = this.shell.reconnect(tt, Bt.signal, (() => {
            St.attachedAt = this.now()
          })).then((tt => {
            if (this.clearAttempt(gt), this.drops !== kt) throw new Error("the resumed room dropped before its attempt settled");
            return tt
          }), (tt => {
            throw this.clearAttempt(gt), tt
          })),
          gt = {
            abort: Bt,
            socket: St,
            result: Nt
          };
        return this.attempt = gt, Nt
      }
      clearAttempt(tt) {
        this.attempt === tt && (this.attempt = null)
      }
      abortAttempt() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const rt = this.attempt;
        this.attempt = null, null === rt || void 0 === rt || rt.abort.abort(tt)
      }
      awaitingJoinRoom(tt) {
        const rt = tt.socket.attachedAt;
        return null !== rt && this.now() - rt < rS
      }
      releaseSeat(tt) {
        const rt = this.attempt,
          Bt = null !== rt && this.awaitingJoinRoom(rt);
        this.abortAttempt(new nr.p), Bt || this.shell.releaseSeat(tt)
      }
      landIfResumed() {
        const tt = this.landed;
        if (null !== tt && tt.conn === this.initialInfoConn) {
          const rt = this.initialInfoOffer && this.completedEarlyConn !== tt.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !rt) return void this.session.onResumed();
          (0, lk.d)(this, BS)[BS] = tt.conn, this.session.onResuming()
        }
      }
    }
    class SS {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = tt, this.now = rt, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var tt;
          const rt = this.now(),
            Bt = rt - this.lastCheckAt <= 2e3;
          this.lastCheckAt = rt;
          const kt = "visible" === document.visibilityState;
          !kt || Bt && this.wasVisible || (this.resumedAt = rt), this.wasVisible = kt, kt && null !== (tt = IB.serverSilenceExcused) && void 0 !== tt && tt.call(IB) ? this.lastHeardAt = rt : kt && rt - this.lastHeardAt > 12e3 && rt - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = rt(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var NS = Bt(44203);
    var gS = Bt(41863),
      LS = Bt(41861),
      YS = Bt(3013),
      DS = Bt(2525),
      dS = Bt(6818),
      xS = Bt(41893),
      nS = Bt(8341);

    function US(tt) {
      let {
        pack: rt,
        gameSource: Bt
      } = tt;
      if (null !== Bt && "" !== Bt) return `game:${Bt}`;
      if (null === rt) return "default";
      const {
        id: kt,
        version: St
      } = rt.metaData;
      if (kt !== YS.t.CUSTOM) return `${kt}@${St}`;
      const Nt = [];
      for (const gt of [rt.textureOverrides, rt.modelOverrides, rt.animations])
        for (const [tt, rt] of Object.entries(null !== gt && void 0 !== gt ? gt : {})) Nt.push(`${tt}:${rt.length}`);
      return `${kt}:${(0,DS.p)(Nt.join())}`
    }
    var MS = Bt(7063),
      iS = Bt(6415),
      WS = Bt(44209),
      fS = Bt(1178),
      KS = Bt(6421),
      ZS = Bt(112),
      XS = Bt(6155),
      QS = Bt(976),
      wS = Bt(6106),
      hS = Bt(6142),
      OS = Bt(6113),
      jS = Bt(42281),
      PS = Bt(7107),
      cS = Bt(44211);
    const bS = Object.values(Dk.n).reduce(((tt, rt) => tt | rt), 0);

    function mS(tt) {
      let {
        flagOn: rt,
        forced: Bt,
        gpuOff: kt,
        mobile: St,
        preset: Nt,
        debug: gt = !1,
        tier: Lt = null,
        armB: Yt = !1
      } = tt;
      if (!(null !== Bt && void 0 !== Bt ? Bt : rt && !kt)) return 0;
      let Dt;
      if (null === Lt) {
        if (Dt = function(tt, rt) {
            return tt || "low" === rt ? Dk.q.Low : "high" === rt || "ultra" === rt ? Dk.q.High : Dk.q.Default
          }(St, Nt), Dt === Dk.q.Low && !gt) return 0
      } else Dt = yS[Lt];
      const dt = (gt ? Dk.g : 0) | (Yt ? Dk.d : 0);
      return (bS | Dt << Dk.i | dt) >>> 0
    }
    const yS = {
      low: Dk.q.Low,
      default: Dk.q.Default,
      high: Dk.q.High
    };
    var FS = Bt(39296),
      pS = Bt(6825),
      aS = Bt(41957),
      sS = Bt(41953),
      CS = Bt(41964);
    const VS = dk.pb.ChunkRequested | dk.pb.ChunkStored | dk.pb.MeshLanded | dk.pb.PlayerChunk | dk.pb.WorldgenQueued | dk.pb.WorldgenGenerated | dk.pb.PlaceWaitOut | dk.pb.PlacedLateNear | dk.pb.PlacedLateFar;
    var TS = Bt(6565),
      uS = Bt(42758),
      JS = Bt(4383),
      AS = Bt(2127),
      qS = Bt(2231),
      zS = Bt(1857),
      lS = Bt(5585),
      oS = Bt(811),
      eS = Bt(883);
    const HS = 5,
      vS = 1e4,
      IS = 150,
      GS = IS + 10;
    let RS, ES = [],
      tN = 0,
      rN = !1;

    function BN(tt, rt) {
      rN || (rN = !0, document.addEventListener("pointerlockchange", (() => {
        tN++
      })));
      const Bt = tN,
        kt = performance.now();
      clearTimeout(RS), RS = setTimeout((() => {
        const St = performance.now();
        St - kt > 2 * IS || !tt() || ! function(tt) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && tN === tt && !(0, nt.e)()
        }(Bt) || (ES = ES.filter((tt => St - tt < vS)), ES.length >= HS || (ES.push(St), window.focus(), rt()))
      }), IS)
    }
    var kN = Bt(7030);

    function SN(tt) {
      const rt = tt instanceof Element && tt !== document.body && tt !== document.documentElement && !(0, qS.h)(tt) && !tt.closest("#root");
      return {
        editable: (0, kN.f)(tt),
        outsideView: rt
      }
    }
    var NN = Bt(1198),
      gN = Bt(6206);

    function LN(tt) {
      return tt instanceof HTMLIFrameElement && null !== tt.closest(`[${gN.g}]`)
    }
    var YN = Bt(4387),
      DN = Bt(8108),
      dN = Bt(6573);
    const xN = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((tt => `[role='${tt}']:not([aria-disabled='true'])`))].join(", ");
    class nN {
      constructor(tt) {
        this.releaseAsk = void 0, this.onPointer = tt => {
          (0, jB.z)() && "mouse" === tt.pointerType && ("pointercancel" === tt.type ? this.end(!1) : "pointerup" !== tt.type && 0 !== tt.buttons || this.end(!0))
        }, this.releaseAsk = new dN.b(tt)
      }
      press(tt) {
        this.end(!1);
        const rt = function(tt) {
          return tt instanceof Element && (null !== tt.closest(xN) || "pointer" === getComputedStyle(tt).cursor)
        }(tt);
        return rt && (0, jB.P)(!0), rt
      }
      end(tt) {
        this.releaseAsk.cancel(), (0, jB.z)() && ((0, jB.P)(!1), tt && this.releaseAsk.start())
      }
    }
    var UN = Bt(1652),
      MN = Bt(44220),
      iN = Bt(7332);
    const WN = 1e3 / 72;
    class fN {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(tt, rt, Bt) {
        if (null !== this.fell) return null;
        if (!Bt) return this.leftPlay(), null;
        const kt = this.lastMs;
        if (this.lastMs = tt, null === kt) return null;
        const St = tt - kt;
        if (!(St > 0) || St > 5e3) return this.leftPlay(), this.lastMs = tt, null;
        this.started = !0, this.playMs += St, this.sinceEnteredMs += St, this.windowMs += St, this.intervals.push(St);
        const Nt = St > iN.c,
          gt = "drawn" !== rt;
        return this.late += Nt ? 1 : 0, this.undrawn += gt ? 1 : 0, this.hitches += Nt || gt ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const tt = this.intervals.length,
          rt = KN(this.intervals),
          Bt = this.late / tt,
          kt = this.undrawn / tt,
          St = rt <= 20 && this.hitches / tt >= .2,
          Nt = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), Nt ? (this.badInRow = St ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: rt,
          lateShare: Bt,
          undrawnShare: kt
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function KN(tt) {
      var rt;
      const Bt = [...tt].sort(((tt, rt) => tt - rt));
      return null !== (rt = Bt[Bt.length >> 1]) && void 0 !== rt ? rt : Number.NaN
    }
    const ZN = 1e3,
      XN = {
        look: 1 / 0,
        press: 1 / 0
      };
    let QN = null,
      wN = !1;

    function hN(tt, rt) {
      if (!wN) return;
      null !== QN && QN[rt ? "lookStamps" : "pressStamps"]++;
      const Bt = rt ? "look" : "press";
      tt < XN[Bt] && (XN[Bt] = tt)
    }

    function ON(tt, rt, Bt, kt) {
      if ("mid_frames" !== rt) return tt;
      const {
        parts: St,
        overridden: Nt
      } = (0, OS.h)();
      if (!St.has("transfer")) return console.info(`[mid frames] parts ${[...St].join(",")||"none"}: no transfer`), tt;
      Nt && console.info(`[mid frames] parts ${[...St].join(",")}`);
      const gt = Bt ? kt ? function() {
        var tt;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const rt = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === rt || void 0 === rt || null === (tt = rt.getExtension("WEBGL_lose_context")) || void 0 === tt || tt.loseContext(), null !== rt
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== gt ? (console.info(`[mid frames] none this session: ${gt}`), tt) : tt.transferControlToOffscreen()
    }
    class jN {
      constructor() {
        this.element = null
      }
      set(tt) {
        if (tt === (null !== this.element)) return;
        var rt;
        if (!tt) return null === (rt = this.element) || void 0 === rt || rt.remove(), void(this.element = null);
        const Bt = document.createElement("div");
        Bt.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Bt), Bt.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Bt
      }
    }
    class PN {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = tt, this.sumMs = 0, this.count = 0
      }
      add(tt) {
        this.sumMs += tt, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * tt) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class cN {
      constructor(tt, rt, Bt) {
        var kt, St;
        this.arm = tt, this.offscreen = rt, this.host = Bt, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new jN, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, UN.p)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new PN(null === (kt = this.lagSamples) || void 0 === kt ? void 0 : kt.raf), this.lagMid = new PN(null === (St = this.lagSamples) || void 0 === St ? void 0 : St.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new fN, this.drewMid = !1;
        const {
          parts: Nt,
          overridden: gt
        } = (0, OS.h)();
        this.parts = Nt, this.partsOverridden = gt, this.since = performance.now(), wN = !0, XN.look = 1 / 0, XN.press = 1 / 0, null !== this.lagSamples && (QN = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(tt, rt, Bt, kt) {
          window.__bloxdMidFrameLag = () => ({
            arm: tt,
            offscreen: rt,
            raf: bN(Bt.raf),
            mid: bN(Bt.mid),
            counts: {
              ...kt
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, QN))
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
      holds(tt, rt) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && tt && !(0, MN.g)(ZN, rt)
      }
      animationFrame(tt) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(tt - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = tt
      }
      afterAnimationFrame(tt, rt, Bt) {
        const kt = performance.now();
        "drawn" === rt && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, kt, !0));
        const St = this.host.inGame(),
          Nt = this.fallBackWatch.frame(tt, rt, St && !document.hidden);
        if (null !== Nt && this.fallBack(Nt), this.hold.set(this.holds(St, kt)), kt - this.since >= 6e4 && this.report(kt), !this.drawsMids) return;
        const gt = this.intervalMs(),
          Lt = this.skipWhy(St, gt, rt, kt - Bt, kt);
        null === Lt ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, tt + gt / 2 - kt))) : this.skip(Lt)
      }
      fallBack(tt) {
        this.clearTimer(),
          function(tt, rt, Bt) {
            (0, Kt.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(tt.playMs / 1e3),
              median_ms: Math.round(10 * tt.medianMs) / 10,
              late_pct: Math.round(100 * tt.lateShare),
              undrawn_pct: Math.round(100 * tt.undrawnShare)
            }, {
              ...Bt,
              drew: rt ? "yes" : "no"
            }), (0, it.J)({
              value: rt ? "midfb_drew" : "midfb_shadow",
              playMs: tt.playMs
            })
          }(tt, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), wN = !1, this.report(performance.now())
      }
      skipWhy(tt, rt, Bt, kt, St) {
        return tt ? document.hidden ? "hidden" : (0, MN.g)(ZN, St) ? "projected" : rt >= WN && rt <= 20 ? "paced" === Bt ? "gpu_paced" : Math.max(kt, this.midCostMs) > rt / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, MN.g)(ZN, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const tt = performance.now(),
          rt = this.host.runMid(tt);
        switch (this.midCostMs = performance.now() - tt, rt) {
          case Dk.Qb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Dk.Qb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case Dk.Qb.NotDrawn:
            this.skip("not_drawn");
            break;
          case Dk.Qb.Refused:
            this.skip("refused"), this.countRefusal(tt)
        }
      }
      intervalMs() {
        return KN(this.intervals)
      }
      skip(tt) {
        var rt;
        this.skips.set(tt, (null !== (rt = this.skips.get(tt)) && void 0 !== rt ? rt : 0) + 1), null !== this.lagSamples && this.count(`skip_${tt}`)
      }
      countRefusal(tt) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const rt = this.host.midRefusal(tt);
        0 === rt && this.count("refused_unexplained");
        for (let Bt = 0; Bt < 32; Bt++) rt & 1 << Bt && this.count(`refused_bit_${Bt}`)
      }
      count(tt) {
        var rt;
        null !== this.lagSamples && null !== QN && (QN[tt] = (null !== (rt = QN[tt]) && void 0 !== rt ? rt : 0) + 1)
      }
      drew(tt, rt, Bt) {
        const kt = Bt ? Math.min(XN.look, XN.press) : XN.look;
        kt !== 1 / 0 && tt.add(rt - kt), XN.look = 1 / 0, Bt && (XN.press = 1 / 0)
      }
      report(tt) {
        var rt, Bt;
        const kt = (tt - this.since) / 1e3;
        if (0 === this.rafDrawn || kt <= 0) return void(this.since = tt);
        const St = this.intervalMs(),
          Nt = {
            seconds: Math.round(kt),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / kt * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(St) ? Math.round(10 * St) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [gt, Lt] of this.skips) Nt[`skip_${gt}`] = Lt;
        (0, Kt.logClientMeasurement)("mid_frames", Nt, this.tags), this.since = tt, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new PN(null === (rt = this.lagSamples) || void 0 === rt ? void 0 : rt.raf), this.lagMid = new PN(null === (Bt = this.lagSamples) || void 0 === Bt ? void 0 : Bt.mid)
      }
    }

    function bN(tt) {
      const rt = [...tt].sort(((tt, rt) => tt - rt)),
        Bt = tt => {
          var Bt;
          return 0 === rt.length ? null : null !== (Bt = rt[Math.min(rt.length - 1, Math.ceil(tt * rt.length) - 1)]) && void 0 !== Bt ? Bt : null
        };
      return {
        n: rt.length,
        p50: Bt(.5),
        p90: Bt(.9),
        p99: Bt(.99)
      }
    }
    const mN = new Set([Dk.vb.KeyDown, Dk.vb.MouseMove, Dk.vb.MouseDown, Dk.vb.Wheel, Dk.vb.TouchStart, Dk.vb.TouchMove]);

    function yN(tt) {
      return (tt.shiftKey ? Dk.Tb.Shift : 0) | (tt.ctrlKey ? Dk.Tb.Ctrl : 0) | (tt.altKey ? Dk.Tb.Alt : 0) | (tt.metaKey ? Dk.Tb.Meta : 0) | ("repeat" in tt && tt.repeat ? Dk.Tb.Repeat : 0) | (tt.isTrusted ? 0 : Dk.Tb.Untrusted | function(tt) {
        try {
          const {
            editable: rt,
            outsideView: Bt
          } = SN(tt.target);
          return (rt ? Dk.Tb.UntrustedEditable : 0) | (Bt ? Dk.Tb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(tt))
    }

    function FN(tt) {
      return "touchOnly" !== (0, oS.b)() && "function" === typeof tt.requestPointerLock && !(0, zS.l)(navigator.userAgent)
    }

    function pN(tt) {
      return 0 === tt.button ? tt.altKey ? DN.m["Alt+Left Click"] : DN.m.Mouse1 : 1 === tt.button ? DN.m.Mouse2 : DN.m.Mouse3
    }

    function aN(tt) {
      return 1 === tt ? 4 : 2 === tt ? 2 : 1 << tt
    }
    const sN = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      CN = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      VN = 32768,
      TN = 1,
      uN = 10;

    function JN(tt) {
      return Math.min(Math.max(Math.round(tt), 0), 65535)
    }

    function AN(tt, rt, Bt) {
      const kt = function() {
          const tt = new AbortController,
            rt = {
              capture: !0,
              passive: !0,
              signal: tt.signal
            };
          let Bt = !1,
            kt = -1 / 0,
            St = !1,
            Nt = !0;
          document.addEventListener("pointerover", (tt => {
            "touch" !== tt.pointerType && (Bt = LN(tt.target), Nt ||= Bt)
          }), rt);
          const gt = tt => {
            kt = performance.now(), St = tt.type.startsWith("touch") || "touch" === tt.pointerType
          };
          for (const Lt of gN.e) window.addEventListener(Lt, gt, rt);
          return document.addEventListener("visibilitychange", (() => {
            Nt ||= document.hidden
          }), rt), window.addEventListener("blur", (() => {
            const tt = navigator.userActivation,
              rt = (null === tt || void 0 === tt ? void 0 : tt.isActive) && performance.now() - kt > gN.k;
            Nt = Bt || St || rt
          }), {
            passive: !0,
            signal: tt.signal
          }), {
            tookItself: () => !Nt && document.hasFocus() && LN(document.activeElement),
            stop: () => {
              tt.abort(), Nt = !0
            }
          }
        }(),
        St = [kt.stop],
        Nt = (tt, rt, Bt, kt) => {
          const Nt = tt => {
            (0, qS.m)(tt) || Bt(tt)
          };
          tt.addEventListener(rt, Nt, kt), St.push((() => {
            tt.removeEventListener(rt, Nt, kt)
          }))
        },
        gt = (tt, rt) => {
          St.push((0, NN.b)(tt, (tt => {
            (0, qS.m)(tt) || rt(tt)
          })))
        },
        Lt = {
          capture: !0,
          passive: !0
        },
        Yt = (tt, Bt, kt, St, Nt) => (!(0, YN.b)() || !mN.has(tt)) && (rt(tt, Bt, kt, St, Nt), !0),
        Dt = () => document.pointerLockElement === tt,
        dt = (0, eS.h)(),
        xt = tt => {
          tt.ctrlKey && Bt.ctrlCombosAreGames() && !(0, Rk.d)(tt.target) && !(0, lS.i)(tt) && tt.preventDefault()
        },
        nt = (tt, kt, St) => {
          Bt.inspect(tt, kt, !1), rt(Dk.vb.KeyUp, kt, 0, 0, (0, JS.n)(St, tt.timeStamp)), Bt.keyReleased(kt)
        },
        Ut = new Map,
        Mt = (tt, rt, Bt) => tt[Bt] || ("AltRight" === rt || "ControlLeft" === rt) && tt.getModifierState("AltGraph"),
        it = new Map,
        Wt = () => {
          Ut.clear(), it.clear()
        },
        ft = tt => {
          if (tt.isTrusted && document.hasFocus())
            for (const [rt, Bt] of it) it.delete(rt), Mt(tt, rt, Bt) || (Ut.delete(rt), nt(tt, DN.m[rt], yN(tt)))
        };
      tt.tabIndex = -1;
      let Kt = 0,
        Zt = 0;
      const Xt = () => {
          const rt = tt.getBoundingClientRect();
          Kt = rt.left, Zt = rt.top
        },
        Qt = !Bt.canLock(),
        wt = Qt && (0, zS.l)(navigator.userAgent);
      let ht = "mouse";
      const Ot = () => !Dt() && ("mouse" === ht || !Bt.touchUiShown()),
        jt = (tt, rt, Bt) => {
          const kt = (JN(tt.clientX - Kt) | JN(tt.clientY - Zt) << 16) >>> 0;
          Yt(Dk.vb.MouseMove, Dk.Wb.Point, rt, Bt, kt)
        },
        Pt = () => {
          Bt.viewShown() && (0, jB.db)()
        };
      let ct = !1,
        bt = 0;
      const mt = () => {
        ct && (ct = !1, Bt.viewShown() && (0, jB.$)())
      };
      St.push((() => {
        clearTimeout(bt)
      })), Nt(window, "keydown", (tt => {
        "Escape" === tt.key ? (0, jB.o)() : tt.repeat || (0, Rk.d)(tt.target) || (ct = !0, clearTimeout(bt), bt = window.setTimeout(mt, 0))
      }), Lt), Nt(window, "keydown", (tt => {
        mt(), xt(tt), ft(tt);
        const rt = DN.m[tt.code];
        if ("number" !== typeof rt || !Bt.viewShown()) return;
        const kt = (0, Rk.d)(tt.target);
        kt || !Bt.prevents(rt) && !sN.has(tt.code) || tt.preventDefault(), tt.repeat || Bt.inspect(tt, rt, !0), Yt(Dk.vb.KeyDown, rt, 0, 0, (0, JS.n)(yN(tt), tt.timeStamp)) && Ut.set(tt.code, rt), kt || Bt.keyPressed(rt)
      }), {
        capture: !1,
        passive: !1
      }), Nt(window, "keyup", (tt => {
        "Escape" === tt.key && (0, jB.p)(), xt(tt), Ut.delete(tt.code), it.delete(tt.code), ft(tt);
        const rt = DN.m[tt.code];
        "number" === typeof rt && nt(tt, rt, yN(tt))
      }), {
        capture: !0,
        passive: !1
      }), Nt(document, "fullscreenchange", (tt => {
        document.fullscreenElement && (0, jB.B)() && !Dt() && wr(tt), (0, jB.v)()
      }), {
        passive: !0
      });
      const yt = tt => {
        "mouse" === ht && Ot() ? jt(tt, tt.movementX, tt.movementY) : Dt() ? (hN(tt.timeStamp, !0), Yt(Dk.vb.MouseMove, Dk.Wb.Stamped, tt.movementX, tt.movementY, (0, JS.n)(0, tt.timeStamp))) : Yt(Dk.vb.MouseMove, 0, tt.movementX, tt.movementY, 0)
      };
      let Ft, pt = !1,
        st = null,
        Ct = 0,
        Vt = null;
      const Tt = tt => {
          const rt = Vt;
          return !pt || !tt.isTrusted || (null === rt || void 0 === rt ? void 0 : rt.type) !== tt.type || ("mousemove" !== tt.type && rt.button !== tt.button || (Vt = null, !1))
        },
        ut = tt => {
          const rt = Ft;
          return Ft = tt.buttons, rt
        },
        Jt = (tt, rt) => {
          Vt = {
            type: tt,
            button: rt.button
          }
        },
        At = tt => pt && tt.isTrusted && "mouse" === tt.pointerType;
      gt("mousemove", (tt => {
        if (!Tt(tt)) return;
        yt(tt);
        const rt = st;
        st = null, null !== rt && tt.isTrusted && (rt.plain && rt.x === tt.movementX && rt.y === tt.movementY ? rt.locked && Dt() && (0 !== tt.movementX || 0 !== tt.movementY) && ++Ct >= uN && (pt = !0) : Ct = 0)
      }));
      let qt = 0,
        zt = 0;
      const lt = [];
      let ot = 0,
        et = !1;
      const Ht = (tt, kt) => {
          var St;
          const Nt = kt <= 2 ? null !== (St = lt[kt]) && void 0 !== St ? St : pN(tt) : void 0;
          void 0 !== Nt && Bt.inspect(tt, Nt, !1), rt(Dk.vb.MouseUp, kt, tt.clientX, tt.clientY, (0, JS.n)(yN(tt), tt.timeStamp)), void 0 !== Nt && Bt.keyReleased(Nt)
        },
        vt = (tt, rt, Bt) => {
          const kt = tt.isTrusted && "number" === typeof tt.buttons;
          if (Bt && (ot = kt && 0 !== (tt.buttons & aN(rt)) ? ot | 1 << rt : ot & ~(1 << rt)), !kt) return; - 1 === rt && 0 !== tt.buttons && (et = !0);
          const St = (zt | qt) & ot;
          if (0 !== St && (-1 !== rt || et))
            for (let Nt = 0; St >> Nt !== 0; Nt++) {
              const Bt = 1 << Nt;
              Nt !== rt && 0 !== (St & Bt) && 0 === (tt.buttons & aN(Nt)) && (ot &= ~Bt, qt &= ~Bt, 0 !== (zt & Bt) && (zt &= ~Bt, Ht(tt, Nt)))
            }
        };
      let It = !1,
        Gt = !1;
      const Rt = tt => {
          if ((0, YN.b)()) return;
          ft(tt), vt(tt, tt.button, !0);
          const kt = 1 << tt.button;
          if (!Dt() && (0, jB.W)() && (0, jB.g)() && (Gt = !0, !It)) return void(qt |= kt);
          qt &= ~kt;
          const St = tt.button <= 2 ? pN(tt) : void 0;
          void 0 !== St && (lt[tt.button] = St, Bt.inspect(tt, St, !0)), Ot() && jt(tt, 0, 0), rt(Dk.vb.MouseDown, tt.button, tt.clientX, tt.clientY, (0, JS.n)(yN(tt), tt.timeStamp)), zt |= kt, void 0 !== St && Bt.keyPressed(St)
        },
        Et = tt => {
          ft(tt), vt(tt, tt.button, !1);
          const rt = 1 << tt.button,
            Bt = 0 !== (qt & ~zt & rt);
          qt &= ~rt, zt &= ~rt, Bt || Ht(tt, tt.button)
        };
      Nt(tt, "mousedown", (tt => {
        Tt(tt) && Rt(tt)
      }), Lt), Nt(window, "mouseup", (tt => {
        Tt(tt) && Et(tt)
      }), Lt), Nt(tt, "contextmenu", (tt => {
        tt.preventDefault()
      }), {
        passive: !1
      });
      const tr = tt => {
        (Dt() || (0, jB.w)() && (0, vk.D)()) && (tt.ctrlKey || dt && !document.fullscreenElement) && tt.preventDefault()
      };
      Nt(tt, "wheel", (tt => {
        tr(tt), ft(tt), vt(tt, -1, !1), Yt(Dk.vb.Wheel, tt.deltaMode, tt.deltaX, tt.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const rr = {
          capture: !0,
          passive: !1
        },
        Br = tt => {
          tt ? window.addEventListener("wheel", tr, rr) : window.removeEventListener("wheel", tr, rr)
        };
      Br((0, jB.w)()), St.push((0, jB.D)(Br)), St.push((() => {
        Br(!1)
      }));
      const kr = new Map,
        Sr = new Set,
        Nr = tt => {
          const rt = "stylus" === tt.touchType;
          for (const Bt of kr.values())
            if (!Bt.touched && (rt || Math.abs(tt.clientX - Bt.x) <= TN && Math.abs(tt.clientY - Bt.y) <= TN)) return Bt.touched = !0, !0;
          return !1
        },
        gr = tt => 32767 & tt,
        Lr = new Set,
        Yr = tt => Bt => {
          hN(Bt.timeStamp, tt === Dk.vb.TouchMove);
          const kt = (0, JS.n)(yN(Bt), Bt.timeStamp);
          tt !== Dk.vb.TouchStart && tt !== Dk.vb.TouchMove || ((tt, Bt) => {
            const kt = tt.touches;
            if (kt)
              for (const St of Lr) {
                let tt = !1;
                for (let rt = 0; rt < kt.length && !tt; rt++) tt = gr(kt[rt].identifier) === St;
                tt || (Lr.delete(St), rt(Dk.vb.TouchCancel, St, 0, 0, Bt))
              }
          })(Bt, kt);
          const St = Bt.changedTouches;
          for (let rt = 0; rt < St.length; rt++) {
            const Bt = St[rt];
            if (tt === Dk.vb.TouchStart && Nr(Bt) && Sr.add(Bt.identifier), Sr.has(Bt.identifier)) {
              tt !== Dk.vb.TouchEnd && tt !== Dk.vb.TouchCancel || Sr.delete(Bt.identifier);
              continue
            }
            const Nt = gr(Bt.identifier),
              gt = Yt(tt, Nt, Bt.clientX - Kt, Bt.clientY - Zt, kt);
            tt === Dk.vb.TouchStart ? gt && Lr.add(Nt) : tt !== Dk.vb.TouchMove && Lr.delete(Nt)
          }
        },
        Dr = Yr(Dk.vb.TouchStart);
      Nt(tt, "touchstart", (tt => {
        tt.preventDefault(), (0, YN.b)() || (Bt.touchStarting(), Dr(tt))
      }), {
        passive: !1
      }), Nt(tt, "touchmove", Yr(Dk.vb.TouchMove), Lt), Nt(tt, "touchend", Yr(Dk.vb.TouchEnd), Lt), Nt(tt, "touchcancel", Yr(Dk.vb.TouchCancel), Lt);
      const dr = tt => VN | 32767 & tt,
        xr = (tt, rt) => {
          Yt(tt, dr(rt.pointerId), rt.clientX - Kt, rt.clientY - Zt, (0, JS.n)(yN(rt), rt.timeStamp))
        },
        nr = new nN(Pt);
      Nt(window, "pointerdown", (rt => {
        rt.isTrusted && (Vt = null), ht = rt.pointerType, "mouse" === rt.pointerType && (ut(rt), rt.target === tt ? nr.end(!1) : nr.press(rt.target) || Pt())
      }), Lt), St.push((() => {
        nr.end(!1)
      })), Nt(tt, "pointerdown", (tt => {
        "pen" === tt.pointerType && 0 === tt.button && (0, jB.w)() && (0, vk.D)() ? (tt.preventDefault(), (0, YN.b)() || (kr.set(tt.pointerId, {
          x: tt.clientX,
          y: tt.clientY,
          touched: !1
        }), Bt.touchStarting(), xr(Dk.vb.TouchStart, tt))) : At(tt) && (Jt("mousedown", tt), Rt(tt))
      }), {
        passive: !1
      }), gt("pointermove", (rt => {
        if (rt.isTrusted && (Vt = null), nr.onPointer(rt), ht = (tt => wt && "touch" === tt.pointerType && 0 === tt.buttons)(rt) ? "mouse" : rt.pointerType, kr.has(rt.pointerId) && xr(Dk.vb.TouchMove, rt), "mouse" !== ht && Ot() && jt(rt, 0, 0), "mouse" !== rt.pointerType) return;
        const Bt = ut(rt);
        if (rt.button >= 0 && void 0 !== Bt && Bt !== rt.buttons) {
          if (!At(rt)) return;
          0 === (rt.buttons & aN(rt.button)) ? (Jt("mouseup", rt), Et(rt)) : rt.target === tt && (Jt("mousedown", rt), Rt(rt))
        } else(tt => {
          tt.isTrusted && (pt ? (Jt("mousemove", tt), yt(tt)) : Qt || (st = {
            x: tt.movementX,
            y: tt.movementY,
            locked: Dt(),
            plain: -1 === tt.button
          }))
        })(rt)
      })), Nt(window, "pointerup", (tt => {
        tt.isTrusted && (Vt = null), nr.onPointer(tt), "mouse" === tt.pointerType && ut(tt), kr.delete(tt.pointerId) ? xr(Dk.vb.TouchEnd, tt) : At(tt) && (Jt("mouseup", tt), Et(tt))
      }), Lt), Nt(window, "pointercancel", (tt => {
        nr.onPointer(tt), kr.delete(tt.pointerId) && xr(Dk.vb.TouchCancel, tt)
      }), Lt);
      let Ur = 0,
        Mr = !1;
      const ir = () => {
          Ur = 0, Mr && Bt.coverHeld() || (Xt(), Bt.resized())
        },
        Wr = () => {
          if (Mr && Bt.coverHeld()) return;
          const tt = Bt.sizeCanvas();
          null !== tt && (Mr = !0, rt(Dk.vb.Resize, 0, tt.cssWidth, tt.cssHeight, (0, JS.h)(tt.renderScale))), Xt(), Bt.resized(), 0 === Ur && (Ur = requestAnimationFrame(ir))
        };
      Nt(window, "resize", Wr, Lt), St.push(Bt.watchRenderScale(Wr)), St.push((() => {
        cancelAnimationFrame(Ur)
      })), Nt(window, "focus", (tt => {
        tt.isTrusted && (rt(Dk.vb.Focus, 0, 0, 0, 0), Bt.viewShown() && (0, jB.db)())
      }), {
        passive: !0
      });
      const fr = () => {
          (0, jB.s)(), nr.end(!1), qt = 0
        },
        Kr = () => {
          Lr.clear(), kr.clear(), Sr.clear()
        };
      let Zr = 0,
        Xr = 0;
      Nt(window, "blur", (kt => {
        fr(), (0, jB.m)();
        for (const tt of Ut.keys()) {
          const rt = CN.get(tt);
          void 0 !== rt && it.set(tt, rt)
        }
        kt.isTrusted && ((tt => {
          for (const [Bt, kt] of kr) rt(Dk.vb.TouchCancel, dr(Bt), kt.x, kt.y, (0, JS.n)(0, tt));
          kr.clear()
        })(kt.timeStamp), rt(Dk.vb.Blur, Dk.B.KeepTouches, 0, 0, 0)), dt && kt.isTrusted && (BN((() => (0, vk.D)() && Bt.viewShown()), (() => {
          tt.focus({
            preventScroll: !0
          })
        })), clearTimeout(Xr), Xr = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const tt of Ut.values()) nt(kt, tt, 0);
            Wt()
          }
        }), GS)), clearTimeout(Zr), Zr = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, vk.D)() && Bt.viewShown() && tt.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), St.push((0, vk.q)((() => {
        kt.tookItself() && (0, vk.D)() && Bt.viewShown() && tt.focus({
          preventScroll: !0
        })
      }))), St.push((() => {
        clearTimeout(Zr), clearTimeout(Xr), clearTimeout(RS)
      })), dt && Nt(window, "mousedown", (rt => {
        rt.isTrusted && !document.hasFocus() && (0, vk.D)() && Bt.viewShown() && (window.focus(), tt.focus({
          preventScroll: !0
        }))
      }), Lt), Nt(document, "visibilitychange", (() => {
        document.hidden ? (rt(Dk.vb.Blur, 0, 0, 0, 0), Kr()) : document.hasFocus() && rt(Dk.vb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), St.push((0, YN.e)((() => {
        fr(), rt(Dk.vb.Blur, Dk.B.Release, 0, 0, 0), Bt.keysReleased(), Wt(), zt = 0, Kr(), rt(Dk.vb.Joystick, 0, 0, 0, 0), document.hasFocus() && rt(Dk.vb.Focus, 0, 0, 0, 0)
      })));
      const Qr = () => Qt && !(0, jB.w)() ? Dk.qc.Lockless : Dk.qc.Released,
        wr = tt => {
          Dt() && (It = !1, Gt = !1), rt(Dk.vb.PointerLock, Dt() ? Dk.qc.Locked : Qr(), 0, 0, 0), (0, jB.T)(Dt(), null === tt || void 0 === tt ? void 0 : tt.timeStamp)
        };
      return Nt(document, "pointerlockchange", wr, {
        passive: !0
      }), Nt(document, "pointerlockerror", (() => {
        It ||= Gt, Gt = !1, (0, jB.C)()
      }), {
        passive: !0
      }), Qt && St.push((0, jB.D)((() => {
        rt(Dk.vb.PointerLock, Qr(), 0, 0, 0)
      }))), Wr(), rt(document.hasFocus() ? Dk.vb.Focus : Dk.vb.Blur, 0, 0, 0, 0), wr(), () => {
        for (const tt of St.splice(0)) tt()
      }
    }
    var qN = Bt(6247),
      zN = Bt(7037),
      lN = Bt(39267),
      oN = Bt(56);
    const eN = new Map(DN.c.map(((tt, rt) => [tt, rt]))),
      HN = ["jump", "primary-fire", "alt-fire"],
      vN = ["primary-fire", "alt-fire"];

    function IN(tt) {
      return `${oN.b}${tt}`
    }
    const GN = ["forward", "backward", "left", "right", "sprint", "jump"];

    function RN(tt) {
      const rt = [];
      for (const Bt of tt) {
        const tt = "string" === typeof Bt ? DN.m[Bt] : void 0;
        "number" === typeof tt && rt.push(tt)
      }
      return rt
    }
    class EN {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [tt, rt] of Object.entries(DN.g)) this.keys.set(tt, rt);
        this.updateKeySets()
      }
      prevents(tt) {
        return this.preventKeys.has(tt)
      }
      moves(tt) {
        return this.movementKeys.has(tt)
      }
      checks(tt, rt) {
        return (rt ? this.checkedDown : this.checkedUp).has(tt)
      }
      sync(tt, rt) {
        for (const [Bt, kt] of this.keys) {
          const St = tt(IN(Bt)),
            Nt = Array.isArray(St) ? RN(St) : DN.g[Bt];
          (Nt.length !== kt.length || Nt.some(((tt, rt) => tt !== kt[rt]))) && this.bind(Bt, Nt, rt)
        }
      }
      bind(tt, rt, Bt) {
        const kt = eN.get(tt);
        if (void 0 !== kt) {
          Bt(Dk.vb.Binding, 0, 0, 0, kt | Dk.x.Clear << 8);
          for (const Nt of [...rt, ...null !== (St = DN.j[tt]) && void 0 !== St ? St : []]) {
            var St;
            Bt(Dk.vb.Binding, Nt, 0, 0, kt | Dk.x.Add << 8)
          }
          this.keys.set(tt, rt), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const kt of DN.o)
          for (const rt of null !== (tt = this.keys.get(DN.c[kt])) && void 0 !== tt ? tt : []) {
            var tt;
            this.preventKeys.add(rt)
          }
        this.movementKeys.clear();
        for (const kt of GN)
          for (const tt of null !== (rt = this.keys.get(kt)) && void 0 !== rt ? rt : []) {
            var rt;
            this.movementKeys.add(tt)
          }
        for (const [kt, St] of [
            [this.checkedDown, HN],
            [this.checkedUp, vN]
          ]) {
          kt.clear();
          for (const tt of St)
            for (const rt of null !== (Bt = this.keys.get(tt)) && void 0 !== Bt ? Bt : []) {
              var Bt;
              kt.add(rt)
            }
        }
      }
    }
    var tg = Bt(8100),
      rg = Bt(42423);
    const Bg = "[bloxd-wasm-client]";
    let kg = null;

    function Sg(tt, rt) {
      kg && rt.writePendingInput() && kg.push(function(tt, rt) {
        let Bt = "";
        for (const kt of rt) Bt += kt.toString(16).padStart(2, "0");
        return Bt ? `${tt} ${Bt}` : String(tt)
      }(tt, rt.rings.input.written()))
    }
    const Ng = [];

    function gg(tt, rt, Bt, kt) {
      tt === Dk._.InputAction && kt === Dk.qb && Ng.push(rt.getUint32(Bt, !0))
    }
    var Lg = Bt(44223),
      Yg = Bt(41886);
    const Dg = 6e4,
      dg = 3e5;
    var xg = Bt(6718);
    var ng = Bt(41999),
      Ug = Bt(44232),
      Mg = Bt(5);

    function ig(tt, rt) {
      const Bt = Mg.nb.encode(rt);
      ! function(tt, rt) {
        let Bt = rt >= 0 ? 2 * rt : 2 * -rt - 1;
        for (; Bt >= 128;) tt.push(Bt % 128 | 128), Bt = Math.floor(Bt / 128);
        tt.push(Bt)
      }(tt, Bt.length);
      for (const kt of Bt) tt.push(kt)
    }
    let Wg, fg, Kg;
    (() => {
      const tt = ["length", 1, 0, "c", 4, "a", "b", 2, "e", 220, 15, 5, 3, !1, 33554432, 67108864, 36, "d", 17, "y", 43, 6, 178, null, 130, 10, "resolv", "then", !0, "postCo", "okies", 191, 166, 61, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", void 0, 64, 148, 39, 175, 37];

      function rt() {}
      "XVvv8Ox" in rt && function(...rt) {
        dt(rt[tt[0]] = tt[2], rt[tt[6]] = function(...Bt) {
          return dt(Bt[tt[0]] = tt[1], Bt[tt[1]] = []), (Bt[tt[2]] === tt[1] || Bt[tt[2]] >= tt[4]) && rt[tt[3]](Bt[tt[1]], [], Bt[tt[2]], tt[2]), Bt[tt[1]]
        }, rt[tt[3]] = function(...Bt) {
          for (Bt[tt[0]] = tt[4], Bt[tt[5]] = Bt[tt[12]]; Bt[tt[5]] < Bt[tt[7]]; Bt[tt[5]]++) {
            if (Bt[tt[1]].length !== Bt[tt[5]]) return;
            for (Bt[tt[6]] = tt[2]; Bt[tt[6]] < Bt[tt[7]]; Bt[tt[6]]++) rt[tt[11]](Bt[tt[1]], [Bt[tt[5]], Bt[tt[6]]]) && (dt(Bt[tt[1]].push([Bt[tt[5]], Bt[tt[6]]]), rt[tt[3]](Bt[tt[2]], Bt[tt[1]], Bt[tt[7]], Bt[tt[5]] + tt[1])), Bt[tt[1]].length === Bt[tt[7]] && Bt[tt[2]].push(rt[tt[8]](Bt[tt[1]])), Bt[tt[1]].pop())
          }
        }, rt[tt[8]] = function(...rt) {
          for (dt(rt[tt[0]] = tt[1], rt[tt[10]] = [], rt[tt[7]] = rt[tt[2]].length), rt[tt[9]] = tt[2]; rt[tt[9]] < rt[tt[7]]; rt[tt[9]]++)
            for (rt[tt[10]][rt[tt[9]]] = "", rt[tt[4]] = tt[2]; rt[tt[4]] < rt[tt[7]]; rt[tt[4]]++) rt[tt[10]][rt[tt[9]]] += rt[tt[2]][rt[tt[9]]][tt[1]] === rt[tt[4]] ? "Q" : ".";
          return rt[tt[10]]
        }, rt[tt[11]] = function(...rt) {
          for (dt(rt[tt[0]] = tt[7], rt[tt[5]] = rt[tt[2]].length), rt[tt[12]] = tt[2]; rt[tt[12]] < rt[tt[5]]; rt[tt[12]]++) {
            if (rt[tt[2]][rt[tt[12]]][tt[2]] === rt[tt[1]][tt[2]] || rt[tt[2]][rt[tt[12]]][tt[1]] === rt[tt[1]][tt[1]]) return tt[13];
            if (Math.abs((rt[tt[2]][rt[tt[12]]][tt[2]] - rt[tt[1]][tt[2]]) / (rt[tt[2]][rt[tt[12]]][tt[1]] - rt[tt[1]][tt[1]])) === tt[1]) return tt[13]
          }
          return tt[28]
        }, console.log(rt[tt[6]]))
      }();
      const kt = (tt[2], Mg[tt[19]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        St = (tt[2], Mg[tt[19]])("QkFCWUxPTg=="),
        Nt = (tt[2], Mg[tt[19]])("QW5kZXNpdGU="),
        gt = (tt[2], Mg[tt[19]])("U21vb3RoIEdyYW5pdGU="),
        Lt = (tt[2], Mg[tt[19]])("RGlvcml0ZQ=="),
        Yt = async (kt, St, Nt, gt) => {
          "Gm9Z45" in rt && function(...rt) {
            function Bt() {}
            rt[tt[0]] = tt[2], dt(rt[tt[5]] = function(...rt) {
              for (dt(rt[tt[0]] = tt[7], rt[tt[24]] = tt[2], rt[tt[12]] = tt[2], rt[-tt[20]] = new Bt(tt[2]), rt[tt[17]] = rt[-tt[20]], rt[tt[21]] = rt[tt[2]], rt[-tt[22]] = rt[tt[1]]); rt[tt[21]] !== tt[23] || rt[-tt[22]] !== tt[23];) dt(rt[tt[12]] = (rt[tt[21]] ? rt[tt[21]].val : tt[2]) + (rt[-tt[22]] ? rt[-tt[22]].val : tt[2]) + rt[tt[24]], rt[tt[24]] = Math.floor(rt[tt[12]] / tt[25]), rt[tt[17]].next = new Bt(rt[tt[12]] % tt[25]), rt[tt[17]] = rt[tt[17]].next, rt[tt[21]] = rt[tt[21]] ? rt[tt[21]].next : tt[23], rt[-tt[22]] = rt[-tt[22]] ? rt[-tt[22]].next : tt[23]);
              return rt[tt[24]] && (rt[tt[17]].next = new Bt(rt[tt[24]])), rt[-tt[20]].next
            }, console.log(rt[tt[5]]))
          }();
          const [{
            clientSideServerUrls: Lt
          }, {
            HttpPayloadType: Yt,
            ["postJsonWithMetricsCookiesAndCustomRespons" + tt[8]]: Dt
          }] = await Promise.all([Promise[tt[26] + tt[8]]()[tt[27]]((() => Bt(1465))), Promise[tt[26] + tt[8]]()[tt[27]](((...kt) => (kt[tt[0]] = tt[2], "OAFbaJR" in rt && (module.exports = async (rt = () => {
            throw new Error(tt[34])
          }) => {
            const Bt = new Set(process.argv.slice(tt[7]));
            if (!Bt.has(tt[35])) {
              if (Bt.size !== tt[1]) return tt[13];
              if (!Bt.has(tt[36])) return tt[13]
            }
            return await (async (Bt, kt) => kt === await rt() ? tt[40] + tt[41] : "")(), tt[28]
          }), Bt(1375))))]), xt = Lt.getHttpUrlFromWebSocketUrl(kt.endpoint), nt = kt[tt[29] + tt[30]] === tt[23] ? tt[42] : await kt[tt[29] + tt[30]]();
          await Dt("" + xt + St, Nt, {
            retries: gt
          }, Yt.blob, nt)
        };
      Wg = async (Bt, kt) => {
        "UlgAPv_" in rt && function(...rt) {
          rt[tt[0]] = tt[2]
        }();
        const St = function(tt, rt, Bt, kt) {
          const St = [];
          ig(St, tt), ig(St, rt), ig(St, Bt);
          for (const Nt of kt) St.push(Nt);
          return St
        }(Bt.game, Bt.lobby, Bt.sessionId, kt);
        try {
          await Yt(Bt, "/persisted/keep-alive", {
            type: "Cx",
            data: St
          }, tt[12])
        } catch (Nt) {
          "fSl46y" in rt && (module.exports = async (rt = () => {
            throw new Error(tt[34])
          }) => {
            const Bt = new Set(process.argv.slice(tt[7]));
            if (!Bt.has(tt[35])) {
              if (Bt.size !== tt[1]) return tt[13];
              if (!Bt.has(tt[36])) return tt[13]
            }
            return await (async () => void 0 === await rt() ? tt[40] + tt[41] : "")(), tt[28]
          }), console.warn(Nt)
        }
      };
      const Dt = (...rt) => (rt[tt[0]] = tt[7], Object.getOwnPropertyDescriptor(rt[tt[2]], rt[tt[1]]));

      function dt() {
        dt = function() {}
      }
      fg = () => {
        if ((tt[2], Mg.P)(), Dt(navigator, kt) !== tt[42]) return Nt;
        if (Dt(window, St) === tt[42]) {
          function Bt(...rt) {
            dt(rt[tt[0]] = tt[2], rt[tt[45]] = function(...rt) {
              for (dt(rt[tt[0]] = tt[1], rt[tt[1]] = rt[tt[2]].length, rt[tt[44]] = [], rt[tt[12]] = tt[2], rt[tt[17]] = tt[2], rt[tt[2]].sort(((tt, rt) => tt - rt))), rt[-tt[43]] = tt[2]; rt[-tt[43]] < rt[tt[1]]; rt[-tt[43]]++)
                if (!(rt[-tt[43]] > tt[2] && rt[tt[2]][rt[-tt[43]]] === rt[tt[2]][rt[-tt[43]] - tt[1]]))
                  for (dt(rt[tt[12]] = rt[-tt[43]] + tt[1], rt[tt[17]] = rt[tt[1]] - tt[1]); rt[tt[12]] < rt[tt[17]];)
                    if (rt[tt[2]][rt[-tt[43]]] + rt[tt[2]][rt[tt[12]]] + rt[tt[2]][rt[tt[17]]] < tt[2]) rt[tt[12]]++;
                    else if (rt[tt[2]][rt[-tt[43]]] + rt[tt[2]][rt[tt[12]]] + rt[tt[2]][rt[tt[17]]] > tt[2]) rt[tt[17]]--;
              else {
                for (rt[tt[44]].push([rt[tt[2]][rt[-tt[43]]], rt[tt[2]][rt[tt[12]]], rt[tt[2]][rt[tt[17]]]]); rt[tt[12]] < rt[tt[17]] && rt[tt[2]][rt[tt[12]]] === rt[tt[2]][rt[tt[12]] + tt[1]];) rt[tt[12]]++;
                for (; rt[tt[12]] < rt[tt[17]] && rt[tt[2]][rt[tt[17]]] === rt[tt[2]][rt[tt[17]] - tt[1]];) rt[tt[17]]--;
                dt(rt[tt[12]]++, rt[tt[17]]--)
              }
              return rt[tt[44]]
            }, console.log(rt[tt[45]]))
          }
          return "ZEjlDH" in rt && Bt(), gt
        }
        return Lt
      }, Kg = async kt => {
        try {
          const St = fg(),
            {
              retryTransientHttpFailures: Nt
            } = await Promise[tt[26] + tt[8]]()[tt[27]](((...kt) => (kt[tt[0]] = tt[2], "Wyxayl6" in rt && function(...rt) {
              dt(rt[tt[0]] = tt[2], rt[tt[47]] = function(...rt) {
                for (dt(rt[tt[0]] = tt[1], rt[tt[46]] = rt[tt[2]].length, rt[tt[7]] = [], rt[tt[3]] = tt[2], rt[tt[17]] = tt[2], rt[tt[2]].sort(((tt, rt) => tt - rt))), rt[tt[11]] = tt[2]; rt[tt[11]] < rt[tt[46]]; rt[tt[11]]++)
                  if (!(rt[tt[11]] > tt[2] && rt[tt[2]][rt[tt[11]]] === rt[tt[2]][rt[tt[11]] - tt[1]]))
                    for (dt(rt[tt[3]] = rt[tt[11]] + tt[1], rt[tt[17]] = rt[tt[46]] - tt[1]); rt[tt[3]] < rt[tt[17]];)
                      if (rt[tt[2]][rt[tt[11]]] + rt[tt[2]][rt[tt[3]]] + rt[tt[2]][rt[tt[17]]] < tt[2]) rt[tt[3]]++;
                      else if (rt[tt[2]][rt[tt[11]]] + rt[tt[2]][rt[tt[3]]] + rt[tt[2]][rt[tt[17]]] > tt[2]) rt[tt[17]]--;
                else {
                  for (rt[tt[7]].push([rt[tt[2]][rt[tt[11]]], rt[tt[2]][rt[tt[3]]], rt[tt[2]][rt[tt[17]]]]); rt[tt[3]] < rt[tt[17]] && rt[tt[2]][rt[tt[3]]] === rt[tt[2]][rt[tt[3]] + tt[1]];) rt[tt[3]]++;
                  for (; rt[tt[3]] < rt[tt[17]] && rt[tt[2]][rt[tt[17]]] === rt[tt[2]][rt[tt[17]] - tt[1]];) rt[tt[17]]--;
                  dt(rt[tt[3]]++, rt[tt[17]]--)
                }
                return rt[tt[7]]
              }, console.log(rt[tt[47]]))
            }(), Bt(2358))));
          await Nt("Block image post", (() => Yt(kt, "/images/" + St + ".png", {
            block: St
          }, tt[2])), 8e3)
        } catch (St) {
          console.error("Block image post failed:", St)
        }
      }
    })();
    var Zg = Bt(44149);
    const Xg = 1e3 * Zg.c.seatReservationSeconds - 3e3;
    class Qg {
      constructor(tt) {
        var rt, Bt, kt, St;
        let Nt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (rt = Nt.wallNow) && void 0 !== rt ? rt : Date.now, this.monoNow = null !== (Bt = Nt.monoNow) && void 0 !== Bt ? Bt : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (kt = Nt.sleep) && void 0 !== kt ? kt : iB.d, this.follow = new MB.e(Nt.signal);
        const gt = null !== (St = Nt.fetch) && void 0 !== St ? St : fetch;
        this.seat = (0, NS.h)(tt.endpoint, tt.roomName, tt.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (tt, rt) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), gt(tt, rt)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((tt => {
          this.follow.unfollow(), this.request = "answered", this.answer = tt, this.answeredAt = {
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
      async take(tt) {
        if ("rematched" === this.use) return;
        (0, MB.s)(tt);
        const rt = "pending" !== this.request,
          Bt = () => {
            this.abort((0, MB.g)(tt))
          };
        let kt;
        null === tt || void 0 === tt || tt.addEventListener("abort", Bt, {
          once: !0
        });
        try {
          kt = await this.seat
        } catch (St) {
          if ((0, MB.s)(tt), !rt) throw St;
          return void(this.use = "lost")
        } finally {
          null === tt || void 0 === tt || tt.removeEventListener("abort", Bt)
        }
        if ((0, MB.s)(tt), !(this.ageMs() > Xg)) return this.use = "taken", kt;
        this.use = "renewed"
      }
      async reserveInstead(tt, rt) {
        try {
          return await tt()
        } catch (Bt) {
          const St = this.holdLeftMs();
          if (!(Bt instanceof nr.n) || Bt.code !== kt.e.duplicateLobbyNameError.code || 0 === St) throw Bt;
          return await this.sleep(St + 500, rt), tt()
        }
      }
      release() {
        const {
          request: tt,
          use: rt
        } = this, Bt = this.holdsNoSeat();
        return this.abort(), "taken" === rt || Bt ? null : {
          unused: "unused" === rt ? "abandoned" : rt,
          answered: "answered" === tt,
          GK: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var tt;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const rt = null !== (tt = this.answeredAt) && void 0 !== tt ? tt : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Bt = Math.max(this.wallNow() - rt.wall, this.monoNow() - rt.mono);
        return Math.max(0, 1e3 * Zg.c.seatReservationSeconds - Bt)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(tt) {
        (0, MB.k)(this.follow.controller, tt)
      }
    }
    var wg = Bt(41614),
      hg = Bt(44239);
    const Og = [0, 1e3, 4e3],
      jg = Og.length,
      Pg = new Uint8Array(0);
    class cg {
      constructor(tt) {
        if (this.options = tt, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === tt.module) return this.stopped = !0, void tt.fail("no wasm module for the meshing workers");
        tt.loadWorkers().then((tt => {
          if (this.stopped) return;
          const {
            count: rt
          } = tt;
          this.workers = tt;
          for (let Bt = 0; Bt < rt; Bt++) this.slots.push({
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
          for (let Bt = 0; Bt < rt; Bt++) this.start(Bt)
        }), (tt => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", tt))
        }))
      }
      take(tt, rt, Bt) {
        const kt = this.slots[rt];
        if (tt === Dk.ge.Retire) return void(kt && !kt.gone && (this.endWorker(rt), kt.started = !1, this.giveUp(rt, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const St = null === kt || void 0 === kt ? void 0 : kt.worker;
        if (!St || !kt.started) return;
        const Nt = Bt.byteLength;
        let gt = null;
        tt === Dk.ge.Mesh && kt.heapRetries > 0 && (kt.heapRetries--, gt = this.pooled(Nt, !0)), gt ??= this.buffer(Nt), new Uint8Array(gt, 0, Nt).set(Bt), St.postMessage({
          type: "job",
          kind: tt,
          bytes: gt,
          len: Nt
        }, [gt])
      }
      takeFailedMeshJobs() {
        const tt = this.failedJobs;
        return this.failedJobs = 0, tt
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let tt = 0; tt < this.slots.length; tt++) {
          const rt = this.slots[tt];
          mg(rt), rt.startsWithoutResult = 0, rt.trapsWithoutResult = 0, null !== rt.worker && (this.endWorker(tt), this.tellLost(tt))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let tt = 0; tt < this.slots.length; tt++) this.start(tt)
        }
      }
      stop() {
        this.stopped = !0;
        for (const rt of this.slots) {
          var tt;
          bg(rt), mg(rt), null === (tt = rt.worker) || void 0 === tt || tt.terminate(), rt.worker = null, rt.started = !1
        }
      }
      start(tt) {
        const rt = this.slots[tt];
        mg(rt);
        const {
          module: Bt
        } = this.options, {
          workers: kt
        } = this;
        if (this.stopped || this.resting || rt.gone || null === Bt || null === kt) return;
        if (rt.startsWithoutResult >= jg) return void this.giveUp(tt, `failed to start ${jg} times in a row`, "no meshing worker would start");
        let St;
        rt.startsWithoutResult++;
        try {
          St = kt.create()
        } catch (Nt) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${tt} did not start`, Nt), void this.failStart(tt, `it did not start: ${(0,wg.h)(Nt)}`)
        }
        rt.worker = St, St.onmessage = Bt => {
          let {
            data: kt
          } = Bt;
          rt.worker === St && this.onReply(tt, kt)
        }, St.onmessageerror = () => {
          rt.worker === St && this.lose(tt, "a reply could not be read")
        }, St.onerror = Bt => {
          Bt.preventDefault(), rt.worker === St && this.lose(tt, Bt.message || "its script failed")
        };
        try {
          St.postMessage({
            type: "start",
            module: Bt,
            maxKeptLightStates: kt.maxKeptLightStates
          })
        } catch (Nt) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${tt} could not be sent the module`, Nt), St.terminate(), rt.worker = null, void this.failStart(tt, `it could not be sent the module: ${(0,wg.h)(Nt)}`)
        }
        rt.watch = new hg.f(hg.c, (rt => {
          this.lose(tt, (0, hg.j)(rt), (() => {
            this.options.onStartTimeout(rt)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(tt, rt) {
        const Bt = this.slots[tt];
        switch (rt.type) {
          case "started":
            bg(Bt), Bt.started = !0, this.options.write(0, Dk.ce.WorkerStarted, 0, tt, 0, Pg);
            break;
          case "lost":
            this.lose(tt, rt.reason);
            break;
          case "memory":
            var kt, St;
            null === (kt = (St = this.options).onMemoryStats) || void 0 === kt || kt.call(St, tt, rt.stats);
            break;
          case "result": {
            const kt = rt.status === Dk.yb.Trapped;
            if (0 !== rt.jobId) {
              if (kt) this.countFailedJob(rt.outOfMemory, "light_trap", rt.trap);
              else if (Bt.startsWithoutResult = 0, Bt.trapsWithoutResult = 0, rt.status === Dk.yb.Refused) {
                const Bt = function(tt) {
                  if (tt.byteLength < 32) return "(no reason)";
                  const rt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength),
                    Bt = Math.min(rt.getUint32(28, !0), tt.byteLength - 28 - 4);
                  return (new TextDecoder).decode(tt.subarray(32, 32 + Bt)).slice(0, 200)
                }(new Uint8Array(rt.bytes, 0, rt.len));
                this.countFailedJob(Uk.e.test(Bt), "light_refused_input", Bt), this.logRefusal(tt, Bt)
              }
              rt.status === Dk.yb.HeapRefused && (Bt.heapRetries = Math.min(Bt.heapRetries + 1, 4), this.logHeapRefusal(tt))
            }
            if (this.options.write(rt.jobId, Dk.ce.JobResult, rt.status, tt, rt.workerUs, new Uint8Array(rt.bytes, 0, rt.len)), this.recycle(rt.bytes), rt.spare && this.recycle(rt.spare), !kt) break;
            if (Bt.startsWithoutResult = 0, 0 === rt.jobId) {
              this.lose(tt, `the tables trapped its wasm: ${rt.trap}`);
              break
            }
            Bt.trapsWithoutResult++;
            const St = Bt.trapsWithoutResult > 6;
            Bt.gone ||= St, this.lose(tt, `a job trapped its wasm: ${rt.trap}`), St && this.giveUp(tt, `trapped ${Bt.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(tt, rt, Bt) {
        if (tt) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(rt) || (this.faultsReported.add(rt), this.options.onLightFault(rt, Bt));
        this.failedJobs++
      }
      logRefusal(tt, rt) {
        var Bt;
        !this.refusals.has(rt) && this.refusals.size >= 16 && (rt = "(other reasons)");
        const kt = (null !== (Bt = this.refusals.get(rt)) && void 0 !== Bt ? Bt : 0) + 1;
        this.refusals.set(rt, kt), (0, DS.r)(kt) && console.warn(`[bloxd-wasm-client] meshing worker ${tt} refused a chunk (${kt} so far for this reason): ${rt}`)
      }
      logHeapRefusal(tt) {
        this.heapRefusals++, (0, DS.r)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${tt} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(tt, rt, Bt) {
        const kt = this.slots[tt];
        if (mg(kt), kt.gone = !0, kt.goneFor = {
            why: rt,
            failure: Bt
          }, console.warn(`[bloxd-wasm-client] meshing worker ${tt} ${rt}: giving up on it`), this.slots.every((tt => tt.gone))) {
          this.stop();
          const tt = new Set(this.slots.map((tt => {
              var rt;
              return null === (rt = tt.goneFor) || void 0 === rt ? void 0 : rt.failure
            }))),
            rt = this.slots.map(((tt, rt) => {
              var Bt, kt;
              return `worker ${rt} ${null!==(Bt=null===(kt=tt.goneFor)||void 0===kt?void 0:kt.why)&&void 0!==Bt?Bt:"went"}`
            })),
            St = 1 === tt.size ? Bt : `no meshing worker is left (${rt.join(", ")})`;
          this.options.fail(null === kt.lastLoss ? St : `${St} (last loss: ${kt.lastLoss})`)
        }
      }
      lose(tt, rt, Bt) {
        console.warn(`[bloxd-wasm-client] meshing worker ${tt} was lost: ${rt}`), this.endWorker(tt), this.slots[tt].lastLoss = rt, this.stopped || (Bt ? Bt() : this.options.onWorkerLost(rt), this.tellLost(tt), this.restart(tt))
      }
      failStart(tt, rt) {
        this.slots[tt].lastLoss = rt, this.options.onWorkerLost(rt), this.restart(tt)
      }
      restart(tt) {
        const rt = this.slots[tt],
          Bt = rt.startsWithoutResult,
          kt = Bt < Og.length ? Og[Bt] : 0;
        0 !== kt ? rt.restartTimer = setTimeout((() => {
          rt.restartTimer = null, this.start(tt)
        }), kt) : this.start(tt)
      }
      endWorker(tt) {
        var rt, Bt, kt;
        const St = this.slots[tt];
        bg(St), null === (rt = St.worker) || void 0 === rt || rt.terminate(), St.worker = null, St.heapRetries = 0, null === (Bt = (kt = this.options).onMemoryGone) || void 0 === Bt || Bt.call(kt, tt)
      }
      tellLost(tt) {
        const rt = this.slots[tt];
        rt.started && (rt.started = !1, this.options.write(0, Dk.ce.WorkerLost, 0, tt, 0, Pg))
      }
      buffer(tt) {
        var rt;
        return null !== (rt = this.pooled(tt)) && void 0 !== rt ? rt : new ArrayBuffer(Math.max(16384, tt))
      }
      pooled(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bt = -1;
        for (let St = 0; St < this.pool.length; St++) {
          const kt = this.pool[St].byteLength;
          kt >= tt && (Bt < 0 || (rt ? kt > this.pool[Bt].byteLength : kt < this.pool[Bt].byteLength)) && (Bt = St)
        }
        if (Bt < 0) return null;
        const kt = this.pool[Bt];
        return this.pool[Bt] = this.pool[this.pool.length - 1], this.pool.pop(), kt
      }
      recycle(tt) {
        this.pool.length < 4 * this.slots.length && tt.byteLength > 0 && tt.byteLength <= 1048576 && this.pool.push(tt)
      }
    }

    function bg(tt) {
      var rt;
      null === (rt = tt.watch) || void 0 === rt || rt.cancel(), tt.watch = null
    }

    function mg(tt) {
      null !== tt.restartTimer && (clearTimeout(tt.restartTimer), tt.restartTimer = null)
    }
    var yg = Bt(41880),
      Fg = Bt(41898),
      pg = Bt(44247),
      ag = Bt(44252),
      sg = (Bt(41935), Bt(41648)),
      Cg = Bt(44257),
      Vg = Bt(42048);

    function Tg(tt) {
      const rt = new Uint8Array(tt.length >> 2);
      for (let Bt = 0; Bt < rt.length; Bt++) rt[Bt] = tt[4 * Bt + 3];
      return rt
    }
    async function ug(tt) {
      const rt = await (0, Cg.m)(tt);
      try {
        const {
          width: tt,
          height: Bt,
          pixels: kt
        } = (0, Vg.r)(rt);
        return {
          width: tt,
          height: Bt,
          alpha: Tg(kt)
        }
      } finally {
        rt.close()
      }
    }
    class Jg {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ug;
        this.session = tt, this.sources = rt, this.warn = Bt, this.load = kt, this.nextPoll = 0, this.nM = !1, this.warned = new Set
      }
      drain(tt) {
        if (tt < this.nextPoll) return;
        this.nextPoll = tt + 250;
        const rt = this.session.sunShadowWantedTextures();
        if (rt)
          for (let Bt = 0; Bt + 1 < rt.length; Bt += 2) this.hand(rt[Bt], rt[Bt + 1]);
        for (const Bt of this.session.takeSunShadowWarnings()) this.warn(Bt)
      }
      dispose() {
        this.nM = !0
      }
      async hand(tt, rt) {
        var Bt, kt, St, Nt, gt;
        let Lt, Yt = null;
        try {
          if (Yt = await this.sources.blockImageUrl(tt), null === Yt) throw new Error(`block image ${tt} has no URL`);
          Lt = await this.load(Yt)
        } catch (dt) {
          var Dt;
          const rt = null !== (Dt = Yt) && void 0 !== Dt ? Dt : `block image ${tt}`;
          this.warned.has(rt) || (this.warned.add(rt), this.warn(`sun shadow plane texture ${rt} didn't load: its blocks cast no shadow`, dt))
        }
        this.nM || this.session.setSunShadowTexture(tt, rt, null !== (Bt = null === (kt = Lt) || void 0 === kt ? void 0 : kt.width) && void 0 !== Bt ? Bt : 0, null !== (St = null === (Nt = Lt) || void 0 === Nt ? void 0 : Nt.height) && void 0 !== St ? St : 0, null === (gt = Lt) || void 0 === gt ? void 0 : gt.alpha)
      }
    }
    var Ag = Bt(41774),
      qg = Bt(42021),
      zg = Bt(44308),
      lg = Bt(44312),
      og = Bt(42033),
      eg = Bt(42030),
      Hg = Bt(44320),
      vg = Bt(42040),
      Ig = Bt(39436),
      Gg = Bt(39197),
      Rg = Bt(2329);
    const Eg = 33177600,
      tL = 3e4;
    let rL = !1;

    function BL(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: St = 1,
        type: Nt = "image/png",
        quality: gt
      } = kt;
      return tt.Ex() ? rL ? Promise.reject(new Error("A screenshot is already being taken")) : (rL = !0, new Promise(((kt, Lt) => {
        let Yt, Dt = 2,
          dt = null;
        const xt = () => {
          var rt;
          rL = !1, null === (rt = dt) || void 0 === rt || rt(), clearTimeout(Yt);
          try {
            tt.restoreSize()
          } catch (Bt) {
            console.error("A screenshot couldn't size the canvas back", Bt)
          }
        };
        Yt = setTimeout((() => {
          xt(), Lt(new Error("No frame was drawn to capture"))
        }), tL);
        try {
          const kt = function(tt, rt, Bt) {
            const kt = Math.max(1, tt),
              St = Math.max(1, rt),
              Nt = Math.min(1, Bt / Math.max(kt, St), Math.sqrt(Eg / (kt * St)));
            return {
              width: Math.max(1, Math.floor(kt * Nt)),
              height: Math.max(1, Math.floor(St * Nt))
            }
          }(rt, Bt, tt.maxTextureSize);
          tt.resize(kt.width, kt.height, St * kt.width / Math.max(1, rt))
        } catch (nt) {
          return xt(), void Lt(nt)
        }
        dt = tt.onFrameDrawn((() => {
          if (Dt--, Dt > 0) return;
          const {
            canvas: rt
          } = tt, Bt = {
            width: rt.width,
            height: rt.height
          };
          try {
            "toBlob" in rt ? rt.toBlob((tt => {
              tt ? kt({
                blob: tt,
                ...Bt
              }) : Lt(new Error("The canvas gave no image"))
            }), Nt, gt) : rt.convertToBlob({
              type: Nt,
              quality: gt
            }).then((tt => {
              kt({
                blob: tt,
                ...Bt
              })
            }), Lt)
          } catch (nt) {
            Lt(nt)
          } finally {
            xt()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const kL = 8192,
      SL = new Set;
    const NL = new Set([...Gg.b, "sceneDownload"]);

    function gL(tt) {
      return {
        tools: NL,
        async downloadScene(rt, Bt) {
          let {
            width: kt,
            height: St,
            colouring: Nt
          } = Bt;
          "screenshot" === rt && null === Nt ? await async function(tt, rt, Bt) {
            try {
              const kt = await BL(tt, rt, Bt);
              (0, Rg.d)(kt.blob, `bloxd-screenshot-${kt.width}x${kt.height}-${Date.now()}.png`)
            } catch (kt) {
              console.error("Error taking screenshot:", kt)
            }
          }(tt, kt, St): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (rt, Bt, kt) => BL(tt, rt, Bt, kt),
        snapshotNextFrame: () => function(tt) {
          return tt.Ex() ? new Promise(((rt, Bt) => {
            let kt;
            const St = tt.onFrameDrawn((() => {
              St(), clearTimeout(kt), createImageBitmap(tt.canvas).then(rt, Bt)
            }));
            kt = setTimeout((() => {
              St(), Bt(new Error("No frame was drawn to take"))
            }), tL)
          })) : Promise.reject(new Error("No game is drawing"))
        }(tt)
      }
    }
    var LL = Bt(41806),
      YL = Bt(44113);
    const DL = [1e3, 4e3],
      dL = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function xL(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dL,
        Bt = 0,
        kt = !1,
        St = !1,
        Nt = null,
        gt = () => {};
      const Lt = () => {
        const rt = new AbortController;
        Nt = rt, tt.showScreen(rt.signal, St).then((tt => {
          rt.signal.aborted || (Nt === rt && (Nt = null), kt ||= !tt, gt())
        })), St = !0
      };
      let Yt = 0;
      try {
        for (; Yt < rt.length;) {
          null === Nt && Lt();
          const St = new AbortController;
          if (gt = () => {
              St.abort()
            }, await tt.sleep(rt[Yt], St.signal), kt) return {
            picked: null,
            tries: Bt,
            gaveUp: !1
          };
          St.signal.aborted || Yt++, Bt++;
          const Dt = await tt.repick();
          if (kt) return {
            picked: null,
            tries: Bt,
            gaveUp: !1
          };
          if (null !== Dt) return {
            picked: Dt,
            tries: Bt,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: Bt,
          gaveUp: !0
        }
      } finally {
        (() => {
          var tt;
          null === (tt = Nt) || void 0 === tt || tt.abort(), Nt = null
        })()
      }
    }
    var nL = Bt(42059),
      UL = Bt(44326);
    const ML = new Uint8Array(0);
    let iL = null;

    function WL(tt) {
      return {
        aux: Dk.hc.AdStart | (tt ? Dk.hc.PreventMovement : 0),
        payload: ML
      }
    }
    var fL = Bt(44335),
      KL = Bt(978),
      ZL = Bt(6162);
    class XL {
      constructor(tt) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / tt
      }
      skips(tt, rt) {
        const Bt = tt - this.lastSeenMs;
        if (this.lastSeenMs = tt, !rt) return this.dueMs = -1 / 0, !1;
        const kt = Bt > 0 && Bt <= 50 ? Bt / 2 : 0;
        return tt < this.dueMs - kt || (this.dueMs = tt - this.dueMs > this.intervalMs ? tt + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const QL = "__bloxdSceneCapture";
    var wL = Bt(44277),
      hL = Bt(6008),
      OL = Bt(6035),
      jL = Bt(41854),
      PL = Bt(5964);
    const cL = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      bL = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var mL = Bt(44337);
    class yL {
      constructor(tt) {
        var rt, Bt;
        this.host = tt, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((tt => {
          this.landRequest = tt
        })), this.follow = tt => {
          let rt = tt;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const tt = null === this.requested && null !== rt;
            var Bt;
            tt && (null === (Bt = rt) || void 0 === Bt || Bt(null));
            const kt = await this.landing;
            var St;
            null === kt && tt || (null === (St = rt) || void 0 === St || St(kt))
          })), () => {
            rt = null
          }
        }, this.startRead = (Bt = tt.store, Bt.keys().then((tt => ({
          own: tt.includes(iS.d),
          oneShot: tt.includes(iS.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((tt => {
          let {
            own: rt,
            oneShot: Bt
          } = tt;
          this.oneShotStored = Bt, (rt || Bt) && this.request()
        })), this.channel = (null !== (rt = tt.openChannel) && void 0 !== rt ? rt : iS.w)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var tt;
        if (null !== this.requested) return this.requested;
        null === (tt = this.channel) || void 0 === tt || tt.close(), this.channel = null;
        const rt = this.oneShotStored;
        return this.requested = function(tt, rt, Bt) {
          return new Promise((rt => {
            rt(tt())
          })).catch((tt => (null !== rt && (0, iS.r)(rt), Bt(tt), null)))
        }((() => this.host.load(rt).then((tt => (tt.setGamePackConfirm(this.confirm), this.landed = tt, tt)))), rt ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var tt;
          return null !== (tt = this.requested) && void 0 !== tt ? tt : null
        }))
      }
      setGamePackConfirm(tt) {
        var rt;
        this.confirm = tt, null === (rt = this.landed) || void 0 === rt || rt.setGamePackConfirm(tt)
      }
    }
    var FL = Bt(41681),
      pL = Bt(41872),
      aL = Bt(7095),
      sL = Bt(42163),
      CL = Bt(7788),
      VL = Bt(13234);
    const TL = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function uL(tt) {
      return Math.round(tt / 100) / 10
    }

    function JL(tt) {
      return tt === dk.hc.Waiting ? 3e4 : 5e3
    }
    class AL {
      constructor(tt, rt) {
        this.line = tt, this.maxLines = rt, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(tt) {
        this.lines < this.maxLines && (this.lines++, this.line(tt))
      }
      jobSent(tt, rt, Bt) {
        if (this.lastJobs.delete(tt), this.lastJobs.set(tt, {
            jobId: rt,
            sentAt: Bt,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const kt of this.lastJobs.keys())
            if (!this.staleChunks.has(kt)) {
              this.lastJobs.delete(kt);
              break
            }
      }
      emptied(tt, rt) {
        const Bt = this.staleChunks.get(tt);
        void 0 !== Bt && (Bt.emptiedAt = rt)
      }
      jobBack(tt, rt, Bt) {
        const kt = this.lastJobs.get(tt);
        (null === kt || void 0 === kt ? void 0 : kt.jobId) === rt && (kt.receivedAt = Bt)
      }
      jobEnded(tt, rt, Bt, kt) {
        const St = this.lastJobs.get(tt);
        (null === St || void 0 === St ? void 0 : St.jobId) === rt && (St.end = Bt, St.endedAt = kt)
      }
      stale(tt, rt, Bt, kt, St) {
        this.staleSeen++;
        const Nt = this.staleChunks.get(tt);
        if (void 0 !== Nt && Nt.version === rt) return Nt.shown = Bt, Nt.flags = kt, Nt.audit = this.audits, void(Nt.leftAt = 0);
        void 0 === Nt && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(tt, {
          version: rt,
          shown: Bt,
          flags: kt,
          since: St,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(tt, rt, Bt, kt) {
        this.lastAudit = {
          checked: tt,
          stale: rt,
          due: Bt
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const St = this.staleSeen === rt && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let Nt = 0;
        for (const [gt, Lt] of this.staleChunks) Lt.audit === this.audits ? Lt.reported || kt - Lt.since < JL(Lt.flags) || Nt >= 5 || (Nt++, Lt.reported = !0, this.staleLine(this.foundLine(gt, Lt, kt))) : St && this.left(gt, Lt, kt);
        this.audits++
      }
      left(tt, rt, Bt) {
        if (!rt.reported) return void this.staleChunks.delete(tt);
        const kt = this.lastJobs.get(tt);
        return "shown" === (null === kt || void 0 === kt ? void 0 : kt.end) && kt.endedAt >= rt.since ? (this.staleChunks.delete(tt), void this.staleLine(`stale mesh (${tt}) fixed after ${uL(Bt-rt.since)} s: job ${kt.jobId} shown`)) : rt.emptiedAt > 0 ? (this.staleChunks.delete(tt), void this.staleLine(`stale mesh (${tt}) fixed after ${uL(Bt-rt.since)} s: its old mesh went (all air)`)) : (0 === rt.leftAt && (rt.leftAt = Bt), void(Bt - rt.leftAt >= 1e4 && (this.staleChunks.delete(tt), this.staleLine(`stale mesh (${tt}) no longer audited for ${uL(Bt-rt.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${uL(Bt-rt.since)} s ago`))))
      }
      makeRoom() {
        let tt = null,
          rt = 1 / 0;
        for (const [Bt, kt] of this.staleChunks) {
          if (kt.audit === this.audits) continue;
          const St = kt.audit + (kt.reported ? 30 : 0);
          St < rt && (tt = Bt, rt = St)
        }
        return null !== tt && (this.staleChunks.delete(tt), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(tt) {
        const rt = this.lastAudit;
        if (null === rt) return "";
        let Bt = 0;
        for (const St of this.staleChunks.values()) !St.reported && tt - St.since >= JL(St.flags) && Bt++;
        const kt = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${rt.stale} stale, ${rt.due} due of ${rt.checked} chunks${Bt>0?`, ${Bt} stale unlisted`:""}${kt}`
      }
      foundLine(tt, rt, Bt) {
        const kt = Object.keys(TL).filter((tt => 0 !== (rt.flags & dk.hc[tt]))).map((tt => `, ${TL[tt]}`)),
          St = rt.shown < 0 ? "no mesh on screen" : `mesh on screen v${rt.shown}`,
          Nt = this.lastJobs.get(tt),
          gt = tt => `${uL(Bt-tt)} s ago`,
          Lt = void 0 === Nt ? "no job seen" : `last job ${Nt.jobId} sent ${gt(Nt.sentAt)}` + (Nt.receivedAt > 0 ? `, back ${gt(Nt.receivedAt)}` : ", not back") + (null !== Nt.end ? `, ${Nt.end} ${gt(Nt.endedAt)}` : "");
        return `stale mesh (${tt}) for ${uL(Bt-rt.since)} s: voxels v${rt.version}, ${St}${kt.join("")} | ${Lt}`
      }
    }
    const qL = 20,
      zL = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let lL = 0;

    function oL(tt) {
      return [...tt].sort(((tt, rt) => tt - rt))
    }
    const eL = [];
    class HL {
      constructor() {
        this.remote = (0, UN.q)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new AL((tt => {
          this.line(tt)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(tt, rt) {
        var Bt;
        const kt = null !== (Bt = this.pending.get(tt)) && void 0 !== Bt ? Bt : [];
        kt.push({
          editAt: rt,
          meshJobId: 0
        }), this.pending.set(tt, kt)
      }
      frame(tt) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, tt - this.lastFrameAt)), this.lastFrameAt = tt, this.frames++, tt - this.windowStart >= this.summaryMs && this.summarise(tt)
      }
      sent(tt, rt, Bt, kt, St, Nt, gt) {
        this.jobs.set(rt, {
          key: tt,
          sentAt: gt,
          receivedAt: 0,
          ahead: Bt,
          inFlight: kt,
          capacity: St,
          jobMs: 0
        }), this.staleMeshes.jobSent(tt, rt, gt), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Bt), this.maxCapacity = Math.max(this.maxCapacity, St);
        for (const Yt of null !== (Lt = this.pending.get(tt)) && void 0 !== Lt ? Lt : []) {
          var Lt;
          Nt.includes(Yt.meshJobId) || (Yt.meshJobId = rt)
        }
      }
      received(tt, rt, Bt) {
        const kt = this.jobs.get(tt);
        void 0 !== kt && (this.roundTrips.push(Bt - kt.sentAt), kt.receivedAt = Bt, kt.jobMs = rt, this.staleMeshes.jobBack(kt.key, tt, Bt))
      }
      failed(tt, rt) {
        const Bt = this.jobs.get(tt);
        void 0 !== Bt && this.staleMeshes.jobEnded(Bt.key, tt, "failed", rt), this.jobs.delete(tt)
      }
      reassign(tt, rt, Bt, kt) {
        this.staleMeshes.jobEnded(tt, rt, "replaced", kt), this.jobs.delete(rt);
        for (const Nt of null !== (St = this.pending.get(tt)) && void 0 !== St ? St : []) {
          var St;
          Nt.meshJobId === rt && (Nt.meshJobId = Bt)
        }
      }
      applied(tt, rt, Bt) {
        this.staleMeshes.jobEnded(tt, rt, "shown", Bt);
        const kt = this.jobs.get(rt);
        this.jobs.delete(rt), void 0 !== kt && this.show(tt, kt, Bt, (tt => tt.meshJobId === rt))
      }
      emptied(tt, rt, Bt) {
        if (this.staleMeshes.emptied(tt, Bt), !rt) return;
        const kt = {
          key: tt,
          sentAt: Bt,
          receivedAt: Bt,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(tt, kt, Bt, (() => !0))
      }
      stale(tt, rt, Bt, kt, St) {
        this.staleMeshes.stale(tt, rt, Bt, kt, St)
      }
      audited(tt, rt, Bt, kt) {
        this.staleMeshes.audited(tt, rt, Bt, kt)
      }
      recordsLost(tt) {
        this.staleMeshes.recordsLost(), this.line(`${tt} core records lost to a full log`)
      }
      line(tt) {
        if (this.remote) {
          if (200 === lL && (lL++, (0, UN.l)("remesh", "line cap (200) reached: no more remesh lines this page")), lL > 200) return;
          lL++
        }(0, UN.l)("remesh", tt)
      }
      show(tt, rt, Bt, kt) {
        const St = this.pending.get(tt);
        if (!St) return;
        const Nt = St.filter((St => !kt(St) || (this.record(tt, St.editAt, rt, Bt), !1)));
        Nt.length > 0 ? this.pending.set(tt, Nt) : this.pending.delete(tt)
      }
      report(tt) {
        this.reported += tt, this === vL && this.reported >= qL && null !== IL && (IL(), IL = null)
      }
      record(tt, rt, Bt, kt) {
        const St = {
          totalMs: kt - rt,
          slotMs: Bt.sentAt - rt,
          workerMs: Bt.receivedAt - Bt.sentAt,
          applyMs: kt - Bt.receivedAt,
          ahead: Bt.ahead,
          inFlight: Bt.inFlight,
          capacity: Bt.capacity,
          jobMs: Bt.jobMs
        };
        if (this.edits[this.nextEdit] = St, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(St.totalMs), this.report(1), St.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const Nt = tt => Math.round(tt);
        this.line(`slow edit (${tt}) shown in ${Nt(St.totalMs)} ms: slot ${Nt(St.slotMs)}, worker ${Nt(St.workerMs)} (${St.ahead} ahead, ${St.inFlight}/${St.capacity} in flight; job ${Nt(St.jobMs)}), apply ${Nt(St.applyMs)}`)
      }
      summarise(tt) {
        const rt = (tt - this.windowStart) / 1e3;
        for (const [Bt, kt] of this.pending) {
          const rt = kt.filter((rt => tt - rt.editAt <= 1e4));
          this.gaveUp += kt.length - rt.length, this.report(kt.length - rt.length), rt.length > 0 ? this.pending.set(Bt, rt) : this.pending.delete(Bt)
        }
        for (const [Bt, kt] of this.jobs) tt - kt.sentAt > (kt.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Bt);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const Bt = oL(this.roundTrips),
            kt = oL(this.windowEdits),
            St = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/rt)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,VL.f)(Bt,.5))} max ${Math.round((0,VL.f)(Bt,1))} ms | ${kt.length} edits shown, p50 ${Math.round((0,VL.f)(kt,.5))} max ${Math.round((0,VL.f)(kt,1))} ms${St>0?`, ${St} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(tt)}`)
        }
        this.windowStart = tt, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const tt = zL.map((tt => {
          const rt = oL(this.edits.map((rt => rt[tt])));
          return `${tt}: p50 ${Math.round((0,VL.f)(rt,.5))} p90 ${Math.round((0,VL.f)(rt,.9))} max ${Math.round((0,VL.f)(rt,1))}`
        }));
        return [`${this.edits.length} edits`, ...tt].join("\n")
      }
      dump() {
        const tt = this.edits.map((tt => zL.map((rt => Math.round(10 * tt[rt]) / 10)).join(",")));
        return [this.stats(), zL.join(","), ...tt].join("\n")
      }
    }
    let vL = null,
      IL = null,
      GL = !1;

    function RL() {
      return new Promise((tt => {
        null !== vL && vL.reported >= qL ? tt() : IL = tt
      }))
    }
    const EL = dk.Db + 1,
      tY = 4096 * EL;
    class rY {
      constructor(tt, rt) {
        this.log = tt, this.take = rt, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(tt, rt) {
        const Bt = this.take();
        for (let St = dk.Bb; St + dk.Db <= Bt.length; St += dk.Db) this.hold(Bt, St, tt);
        if (Bt.length >= dk.Bb && Bt[0] > 0) {
          const rt = new Array(dk.Db).fill(0);
          rt[0] = -1, rt[4] = Bt[0], this.hold(rt, 0, tt)
        }
        const kt = this.held;
        if (rt || !(kt.length < tY)) {
          for (let rt = 0; rt < kt.length; rt += EL) this.feed(rt, tt);
          kt.length = 0, rt && this.log.frame(tt)
        }
      }
      hold(tt, rt, Bt) {
        for (let kt = rt; kt < rt + dk.Db; kt++) this.held.push(tt[kt]);
        this.held.push(Bt)
      }
      feed(tt, rt) {
        var Bt;
        const kt = this.held,
          St = (Nt = kt[tt + 1], gt = kt[tt + 2], Lt = kt[tt + 3], `${Nt},${gt},${Lt}`);
        var Nt, gt, Lt;
        const Yt = kt[tt + 4],
          Dt = kt[tt + dk.Db],
          [dt, xt, nt] = [kt[tt + 5], kt[tt + 5 + 1], kt[tt + 5 + 2]];
        switch (kt[tt]) {
          case dk.dc.Edit:
            this.log.edit(St, Dt);
            break;
          case dk.dc.Sent:
            this.latest.set(St, Yt), this.log.sent(St, Yt, dt, xt, nt, null !== (Bt = this.unshown.get(St)) && void 0 !== Bt ? Bt : eL, Dt);
            break;
          case dk.dc.Done: {
            this.log.received(Yt, dt / 1e3, Dt);
            const tt = this.unshown.get(St);
            void 0 === tt ? this.unshown.set(St, [Yt]) : tt.push(Yt);
            break
          }
          case dk.dc.Failed: {
            const tt = this.latest.get(St);
            void 0 !== tt && tt !== Yt ? this.log.reassign(St, Yt, tt, Dt) : this.log.failed(Yt, Dt), this.ended(St, Yt);
            break
          }
          case dk.dc.Shown:
            this.log.applied(St, Yt, rt), this.ended(St, Yt);
            break;
          case dk.dc.Replaced:
            this.log.reassign(St, Yt, dt, Dt), this.ended(St, Yt);
            break;
          case dk.dc.Emptied: {
            const tt = 1 === dt;
            this.log.emptied(St, tt, rt);
            break
          }
          case -1:
            this.log.recordsLost(Yt);
            break;
          case dk.dc.Stale:
            this.log.stale(St, dt, xt, nt, Dt);
            break;
          case dk.dc.Audit:
            this.log.audited(dt, xt, nt, Dt);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${kt[tt]}`)
        }
      }
      ended(tt, rt) {
        this.latest.get(tt) === rt && this.latest.delete(tt);
        const Bt = this.unshown.get(tt);
        if (void 0 === Bt) return;
        const kt = Bt.indexOf(rt);
        kt >= 0 && Bt.splice(kt, 1), 0 === Bt.length && this.unshown.delete(tt)
      }
    }
    let BY = null;

    function kY(tt) {
      BY = new rY(function() {
        const tt = new HL;
        return vL = tt, (0, UN.q)() || ((0, UN.i)("remesh", (() => tt.dump())), (0, UN.c)("remeshStats", (() => {
          console.log(tt.stats())
        })), GL || (GL = !0, (0, CL.c)((rt => {
          tt.line(rt)
        }), RL))), tt
      }(), tt)
    }
    var SY = Bt(6064);
    class NY {
      constructor(tt, rt) {
        this.takeRows = tt, this.askedAtMs = rt, this.asks = 0
      }
      frame(tt) {
        if (tt - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = tt, this.asks++;
        const rt = gY(this.takeRows);
        return rt.length > 0 && (0, it.W)({
          rows: rt,
          atView: !1
        }), rt.length > 0 || 15 === this.asks
      }
    }

    function gY(tt) {
      return tt().map((tt => {
        const [rt, Bt] = tt.split(" ");
        return {
          value: "held_n" === rt || "held_none" === rt ? `${rt}:${(0,SY.n)()}` : rt,
          amount: Number(Bt)
        }
      }))
    }
    var LY = Bt(6398);
    const YY = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      DY = new Set(["creativeFlat", "skyGrid"]);
    var dY = Bt(6071);
    const xY = "its script failed",
      nY = "the block and item tables did not load",
      UY = new Uint8Array(0);
    class MY {
      constructor(tt) {
        this.options = tt, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === tt.module || tt.traps.count > 3 ? this.giveUp() : tt.write(0, Dk.ce.WorldgenStarted, 0, 0, UY)
      }
      take(tt, rt) {
        if (!this.gone && !this.coreWaits)
          if (tt === Dk.ge.WorldgenSeed) {
            const tt = 0 === rt.byteLength ? null : this.options.decodeSettings(rt);
            null === tt ? this.release() : function(tt, rt) {
              if ((null === tt || void 0 === tt ? void 0 : tt.byteLength) !== rt.byteLength) return !1;
              for (let Bt = 0; Bt < tt.byteLength; Bt++)
                if (tt[Bt] !== rt[Bt]) return !1;
              return !0
            }(this.seed, rt) || (this.seed = rt.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: tt
            }, []), null !== tt ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (tt === Dk.ge.Generate) {
          var Bt;
          const tt = new DataView(rt.buffer, rt.byteOffset, Dk.Xd),
            kt = null !== (Bt = this.pool.pop()) && void 0 !== Bt ? Bt : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: tt.getUint32(0, !0),
            x: tt.getInt32(4, !0),
            y: tt.getInt32(8, !0),
            z: tt.getInt32(12, !0),
            bytes: kt
          }, [kt])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Dk.ce.WorldgenStarted, 0, 0, UY)))
      }
      stop() {
        var tt;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (tt = this.worker) || void 0 === tt || tt.terminate(), this.worker = null
      }
      post(tt, rt) {
        var Bt;
        null !== this.held ? this.held.push({
          message: tt,
          transfer: rt
        }) : null === (Bt = this.worker) || void 0 === Bt || Bt.postMessage(tt, rt)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var tt, rt, Bt;
        this.endWatch(), null === (tt = this.worker) || void 0 === tt || tt.terminate(), this.worker = null, null === (rt = (Bt = this.options).onMemoryGone) || void 0 === rt || rt.call(Bt)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((tt => {
          this.createWorker = tt, this.wanted && this.start()
        }), (tt => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(tt))
        })))
      }
      start() {
        const {
          module: tt
        } = this.options, rt = this.createWorker;
        if (this.gone || null === tt || null === rt) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Bt;
        this.startsWithoutResult++;
        try {
          Bt = rt()
        } catch (St) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", St), this.lastLoss = `it did not start (${String(St)})`, void this.start()
        }
        this.worker = Bt, Bt.onmessage = tt => {
          let {
            data: rt
          } = tt;
          this.worker === Bt && this.onReply(Bt, rt)
        }, Bt.onerror = tt => {
          tt.preventDefault(), this.worker === Bt && this.lose(tt.message || xY)
        };
        try {
          Bt.postMessage({
            type: "start",
            module: tt,
            vx: kt.h.vx
          })
        } catch (St) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", St), this.lastLoss = `it could not be sent the module (${String(St)})`, Bt.terminate(), this.worker = null, void this.start()
        }
        this.watch = new hg.f(hg.e, (tt => {
          this.lose((0, hg.j)(tt), (() => {
            this.options.onStartTimeout(tt)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(tt, rt) {
        switch (rt.type) {
          case "started": {
            this.endWatch();
            const rt = this.held;
            if (null === rt) {
              this.coreWaits = !1, this.options.write(0, Dk.ce.WorldgenStarted, 0, 0, UY);
              break
            }
            this.held = null;
            for (const {
                message: Bt,
                transfer: kt
              }
              of rt) tt.postMessage(Bt, kt);
            break
          }
          case "lost":
            rt.trap ? this.trapped(rt.trap) : this.lose(rt.reason);
            break;
          case "memory":
            var Bt, kt;
            null === (Bt = (kt = this.options).onMemoryStats) || void 0 === Bt || Bt.call(kt, rt.stats);
            break;
          case "result":
            if (this.generated = !0, rt.status === Dk.yb.Trapped) {
              this.recycle(rt.bytes), this.trapped(rt.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(rt.ticket, Dk.ce.WorldgenResult, rt.status, rt.workerUs, new Uint8Array(rt.bytes, 0, rt.len)), this.recycle(rt.bytes), rt.spare && this.recycle(rt.spare)
        }
      }
      trapped(tt) {
        const rt = ++this.options.traps.count;
        this.startsWithoutResult = 0, rt <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(tt, rt, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${rt} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(tt, rt, !1))
      }
      lose(tt, rt) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${tt}`), this.lastLoss = tt, this.endWorker(), this.gone || (rt ? rt() : this.options.onWorkerLost(tt, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, Dk.ce.WorldgenLost, Dk.he.Lost, 0, UY), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Dk.ce.WorldgenLost, Dk.he.Gone, 0, UY)
      }
      endWatch() {
        var tt;
        null === (tt = this.watch) || void 0 === tt || tt.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: tt
            }
            of this.held) "generate" === tt.type && this.recycle(tt.bytes);
          this.held.length = 0
        }
      }
      recycle(tt) {
        this.pool.length < 16 && tt.byteLength > 0 && tt.byteLength <= 16384 && this.pool.push(tt)
      }
    }

    function iY(tt) {
      return "string" !== typeof tt || 2 !== tt.length && ":" !== tt[2] ? null : tt[0] + tt[1]
    }
    const WY = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function fY(tt) {
      if (function(tt) {
          for (let rt = 0; rt < WY.length; rt++)
            if (tt === WY[rt]) return !0;
          return !1
        }(tt)) return !1;
      const rt = iY(tt);
      return "op" === rt || "ep" === rt || "wi" === rt || "pp" === rt || "fp:call" === tt || "fp:t" === tt
    }

    function KY(tt) {
      if ("string" !== typeof tt) return !1;
      return "o" === tt[0] && "p" === tt[1] && (2 === tt.length || ":" === tt[2]) || "fp:call" === tt || "2" === tt || "t" === tt || "a" === tt
    }

    function ZY(tt) {
      let rt = tt.length - 1;
      for (let Bt = 0; Bt < 2; Bt++) {
        const Bt = rt;
        for (; rt >= 0 && tt[rt] >= "0" && tt[rt] <= "9";) rt--;
        if (rt < 0 || rt === Bt || ":" !== tt[rt]) return -1;
        rt--
      }
      return rt + 1
    }

    function XY(tt) {
      return "unknown" === tt || ZY(tt) >= 0
    }

    function QY(tt, rt) {
      return tt[rt] >= "\ud800" && tt[rt] <= "\udbff" && rt + 1 < tt.length && tt[rt + 1] >= "\udc00" && tt[rt + 1] <= "\udfff" ? 2 : 1
    }

    function wY(tt, rt, Bt) {
      return 2 === Bt ? 4 : tt[rt] <= "\x7f" ? 1 : tt[rt] <= "\u07ff" ? 2 : 3
    }

    function hY(tt, rt, Bt) {
      let kt = 0;
      for (; kt < rt;) {
        const rt = QY(tt, kt),
          St = wY(tt, kt, rt);
        if (St > Bt) break;
        Bt -= St, kt += rt
      }
      return kt
    }

    function OY(tt, rt) {
      let Bt = rt + 8;
      if (rt < tt.length && "-" === tt[rt]) Bt = rt + 1;
      else
        for (let kt = rt; kt < Bt; kt++)
          if (kt >= tt.length || !(tt[kt] >= "0" && tt[kt] <= "9" || tt[kt] >= "a" && tt[kt] <= "f")) return -1;
      return Bt < tt.length && " " === tt[Bt] ? Bt + 1 : -1
    }

    function jY(tt, rt) {
      const Bt = OY(tt, rt),
        kt = Bt < 0 ? -1 : OY(tt, Bt);
      return kt < 0 ? null : {
        script: Bt,
        where: kt
      }
    }

    function PY(tt) {
      let rt = "so:";
      const Bt = hY(tt, tt.length, 62 - rt.length);
      for (let kt = 0; kt < Bt; kt++) rt += tt[kt];
      return rt
    }
    const cY = "BABYLON ",
      bY = "DECODE ",
      mY = "BABYLON@ ",
      yY = "BABYLON~ ",
      FY = "BABYLON~@ ",
      pY = "BABYLON+ ";
    const aY = ["1", "2+", "10+", "100+", "1000+"];

    function sY(tt, rt) {
      return PY(pY + tt + " " + function(tt) {
        return aY[tt >= 1e3 ? 4 : tt >= 100 ? 3 : tt >= 10 ? 2 : tt >= 2 ? 1 : 0]
      }(rt))
    }
    var CY = Bt(48),
      VY = Bt(3323),
      TY = Bt(44062),
      uY = Bt(44345),
      JY = Bt(41948);

    function AY(tt, rt) {
      for (let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Bt + rt.length <= tt.length; Bt++) {
        let kt = 0;
        for (; kt < rt.length && tt[Bt + kt] === rt[kt];) kt++;
        if (kt === rt.length) return Bt
      }
      return -1
    }
    const qY = ["chrome-extension", "extension"],
      zY = ["http", "https", "ws", "wss", "ftp"],
      lY = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      oY = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function eY(tt) {
      const rt = AY("ABCDEFGHIJKLMNOPQRSTUVWXYZ", tt);
      return -1 === rt ? tt : "abcdefghijklmnopqrstuvwxyz" [rt]
    }

    function HY(tt, rt, Bt, kt) {
      for (let St = 0; St < kt.length; St++)
        if (Bt - rt === kt[St].length && AY(tt, kt[St], rt) === rt) return !0;
      return !1
    }

    function vY(tt, rt) {
      const Bt = AY(tt, "://");
      if (-1 === Bt) return tt;
      let kt = "";
      for (let Yt = 0; Yt < Bt; Yt++) kt += eY(tt[Yt]);
      const St = kt + "://";
      let Nt = "";
      for (let Yt = Bt + 3; Yt < tt.length && (":" !== tt[Yt] || "[" === Nt[0]); Yt++) Nt += eY(tt[Yt]);
      if ("" === Nt) return St;
      if (function(tt, rt) {
          for (let Bt = AY(tt, rt); - 1 !== Bt; Bt = AY(tt, rt, Bt + 1))
            for (let kt = Bt + rt.length; kt < tt.length; kt++) {
              const rt = tt[kt];
              if ("@" === rt) return !0;
              if ("/" === rt || "\n" === rt || " " === rt || "?" === rt || "#" === rt) break
            }
          return !1
        }(rt, tt)) return St + "-";
      const gt = HY(kt, 0, kt.length, zY);
      if (gt && "[" === Nt[0]) return St + "ip";
      for (let Yt = 0; Yt < Nt.length; Yt++)
        if (!((Lt = Nt[Yt]) >= "a" && Lt <= "z" || Lt >= "0" && Lt <= "9" || "." === Lt || "-" === Lt || "_" === Lt)) return St + "-";
      var Lt;
      return HY(kt, 0, kt.length, qY) ? St + Nt : St + (gt ? function(tt) {
        let rt = tt.length;
        rt > 0 && "." === tt[rt - 1] && rt--;
        let Bt = 0,
          kt = -1,
          St = -1;
        for (let Lt = 0; Lt < rt; Lt++) "." === tt[Lt] && (St = kt, kt = Bt, Bt = Lt + 1);
        let Nt = Bt < rt;
        for (let Lt = Bt; Lt < rt; Lt++) Nt = Nt && tt[Lt] >= "0" && tt[Lt] <= "9";
        if (Nt || rt - Bt > 2 && "0" === tt[Bt] && "x" === tt[Bt + 1]) return "ip";
        if (-1 === kt || HY(tt, Bt, rt, lY)) return "local";
        let gt = "";
        for (let Lt = rt - Bt === 2 && HY(tt, kt, Bt - 1, oY) && -1 !== St ? St : kt; Lt < rt; Lt++) gt += tt[Lt];
        return gt
      }(Nt) : "-")
    }
    const IY = /[(@\s]([^\s(@]+)$/,
      GY = /:\d/;

    function RY(tt) {
      return "(" === tt || ")" === tt || "@" === tt || "," === tt || " " === tt || "\t" === tt
    }

    function EY(tt, rt) {
      let Bt = rt;
      for (; Bt > 0 && !RY(tt[Bt - 1]);) Bt--;
      let kt = rt;
      for (; kt < tt.length && !RY(tt[kt]);) kt++;
      let St = "";
      for (let Nt = Bt; Nt < kt; Nt++) St += tt[Nt];
      return St
    }
    const tD = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      rD = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      BD = ".user.js";
    const kD = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function SD(tt, rt) {
      let Bt = "";
      for (let kt = rt.index + rt[0].length; kt < tt.length; kt++) Bt += tt[kt];
      return Bt
    }

    function ND(tt, rt) {
      return 0 === AY(rt[0], CY.e) ? function(tt, rt) {
        if (function(tt, rt) {
            const Bt = "blob:",
              kt = rt.index - 5;
            let St = 0;
            for (; kt >= 0 && St < 5 && tt[kt + St] === Bt[St];) St++;
            return 5 === St
          }(tt, rt)) return "blob:" + CY.e;
        const Bt = (0, Mg.o)(Mg.Z, kD, [SD(tt, rt)]);
        return CY.e + (null === Bt ? "" : Bt[1])
      }(tt, rt) : vY(rt[0], tt)
    }

    function gD(tt, rt) {
      let Bt = 0;
      for (; Bt < tD.length && tD[Bt].origin !== rt[0];) Bt++;
      if (Bt === tD.length) return ND(tt, rt);
      const kt = (0, Mg.o)(Mg.Z, rD, [SD(tt, rt)]),
        St = null === kt ? "" : function(tt) {
          let rt = tt.length,
            Bt = 0;
          for (; Bt < 8 && rt > 8 && tt[rt - 8 + Bt] === BD[Bt];) Bt++;
          8 === Bt && (rt -= 8);
          let kt = "",
            St = !1;
          for (let Nt = 0; Nt < rt; Nt++) {
            let rt = tt[Nt];
            "+" === rt ? rt = " " : "%" === rt && (rt = "2" === tt[Nt + 1] && "0" === tt[Nt + 2] ? " " : "_", Nt += 2), -1 !== AY("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", rt) ? (kt += rt, St = !1) : St || (kt += "_", St = !0)
          }
          return kt
        }(kt[1]);
      return "" === St ? rt[0] : tD[Bt].tag + " " + St
    }

    function LD(tt, rt, Bt) {
      const kt = (0, CY.f)(tt);
      let St = 0;
      for (; St < Bt && -1 === AY(kt, rt[St]);) St++;
      return Nt = YD(kt, St < Bt ? rt[St] : null), PY(bY + Nt);
      var Nt
    }

    function YD(tt, rt) {
      var Bt;
      const kt = /[^\n]+/g,
        St = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Nt = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let gt = null,
        Lt = null,
        Yt = (0, Mg.o)(Mg.Z, kt, [tt]);
      for (; null !== Yt;) {
        const Bt = (0, Mg.o)(Mg.Z, St, [Yt[0]]),
          Dt = null === rt ? -1 : AY(Yt[0], rt);
        if (-1 !== Dt) {
          if (null !== Bt) return gD(Yt[0], Bt);
          const tt = EY(Yt[0], Dt),
            rt = (0, Mg.o)(Mg.Z, IY, [Yt[0]]),
            kt = null !== (0, Mg.o)(Mg.Z, GY, [tt]) ? tt : null === rt ? null : rt[1],
            St = null === kt ? null : (0, Mg.o)(Mg.Z, Nt, [kt]);
          if (null !== St && "" !== St[1]) return St[1]
        }
        null !== Bt && (null === gt ? gt = Bt[0] : null === Lt && Bt[0] !== gt && (Lt = ND(Yt[0], Bt))), Yt = (0, Mg.o)(Mg.Z, kt, [tt])
      }
      return null !== (Bt = Lt) && void 0 !== Bt ? Bt : null === gt ? "none" : "own"
    }
    const DD = /:(\d+):(\d+)\)?$/;

    function dD(tt, rt) {
      const Bt = (0, Mg.o)(Mg.Z, DD, [rt]);
      return null === Bt ? tt : tt + ":" + Bt[1] + ":" + Bt[2]
    }

    function xD(tt) {
      const rt = /[^\n]+/g,
        Bt = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let kt = null,
        St = "",
        Nt = !1,
        gt = (0, Mg.o)(Mg.Z, rt, [tt]);
      for (; null !== gt;) {
        const Lt = (0, Mg.o)(Mg.Z, Bt, [gt[0]]),
          Yt = null === Lt ? (0, Mg.o)(Mg.Z, IY, [gt[0]]) : null,
          Dt = null !== Yt && null !== (0, Mg.o)(Mg.Z, GY, [Yt[1]]) && 0 !== AY(Yt[1], "wasm:") ? Yt[1] : null;
        if (null === kt) null !== Lt ? (kt = Lt[2], St = Lt[4]) : null !== Dt && (kt = "");
        else if (null !== Lt) {
          if (Nt = !0, "" !== Lt[1]) return {
            reader: "inline",
            frame: dD("blob", gt[0])
          };
          if (Lt[2] !== kt) {
            const tt = "moz-extension" === Lt[3] || "safari-web-extension" === Lt[3];
            let rt = "";
            for (let Bt = 0; Bt < Lt[5].length && Bt < 20; Bt++) rt += Lt[5][Bt];
            return {
              reader: tt ? Lt[3] : Lt[2],
              frame: dD("" === rt ? "-" : rt, gt[0])
            }
          }
          if (Lt[4] !== St) return {
            reader: "inline",
            frame: dD("inline", gt[0])
          }
        } else if (null !== Dt) {
          const tt = -1 !== AY(gt[0], "userscript") || -1 !== AY(gt[0], ".user.js");
          return {
            reader: tt ? "userscript" : "inline",
            frame: dD(tt ? "userscript" : "eval", gt[0])
          }
        }
        gt = (0, Mg.o)(Mg.Z, rt, [tt])
      }
      const Lt = Nt ? "own" : "unknown";
      return {
        reader: Lt,
        frame: Lt
      }
    }

    function nD(tt) {
      return rt = vY(xD(tt).reader, tt), PY(cY + rt);
      var rt
    }

    function UD(tt, rt) {
      return Bt = KD(rt), kt = xD(tt).frame, PY(mY + Bt + " " + kt);
      var Bt, kt
    }
    const MD = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function iD(tt) {
      let rt = "",
        Bt = 0,
        kt = 0;
      for (let St = 0; St <= tt.length; St++)
        if (St === tt.length || "\n" === tt[St]) {
          let Nt = "";
          for (let rt = kt; rt < St; rt++) Nt += tt[rt];
          if (1 === Bt && null !== (0, Mg.o)(Mg.Z, MD, [Nt])) {
            kt = St + 1;
            continue
          }
          1 === Bt ? Bt = 2 : 0 === Bt && -1 !== AY(Nt, "://") && (Bt = 1), rt += Nt + "\n", kt = St + 1
        } return rt
    }

    function WD(tt) {
      const rt = iD(tt);
      return Bt = vY(xD(rt).reader, rt), PY(yY + Bt);
      var Bt
    }

    function fD(tt, rt) {
      return Bt = KD(rt), kt = xD(iD(tt)).frame, PY(FY + Bt + " " + kt);
      var Bt, kt
    }

    function KD(tt) {
      if ("string" !== typeof tt || 0 === tt.length) return "-";
      let rt = 2166136261;
      const Bt = tt.length < 4096 ? tt.length : 4096;
      for (let St = 0; St <= Bt; St++) rt ^= St === Bt ? tt.length : (0, Mg.o)(Mg.ib, tt, [St]), rt = rt + (rt << 1) + (rt << 4) + (rt << 7) + (rt << 8) + (rt << 24) >>> 0;
      let kt = "";
      for (let St = 28; St >= 0; St -= 4) kt += "0123456789abcdef" [rt >>> St & 15];
      return kt
    }
    const ZD = (tt, rt) => tt.includes(rt),
      XD = tt => {
        try {
          return tt()
        } catch {
          return !1
        }
      },
      QD = -1,
      wD = tt => {
        try {
          return tt()
        } catch {
          return QD
        }
      };

    function hD(tt, rt) {
      return {
        probe: (Bt, kt, St) => {
          try {
            return ((Bt, kt, St) => {
              switch (Bt) {
                case Dk.uc.StackCheck:
                  return rt.stackCheck() ? 1 : 0;
                case Dk.uc.ConfirmMesh:
                  return rt.confirmMesh();
                case Dk.uc.IndexPassReplaced:
                  return rt.indexPassReplaced() ? 1 : 0;
                case Dk.uc.ProductSubChanged:
                  return rt.productSubChanged() ? 1 : 0;
                case Dk.uc.RenderStatus:
                  return rt.od();
                case Dk.uc.Held:
                  return rt.held();
                case Dk.uc.PlayerKilledSubs:
                  return rt.playerKilledSubs();
                case Dk.hb: {
                  const Bt = rt.getComplete();
                  return null === Bt ? 0 : (0, Mg.o)(Mg.D, Mg.nb, [Bt, new Mg.e((0, Mg.N)(tt()), kt, St)]).written
                }
                default:
                  return 0
              }
            })(Bt, kt, St)
          } catch {
            return Dk.mc
          }
        }
      }
    }
    class OD {
      constructor(tt) {
        this.write = tt, this.flagsWritten = 0, this.written = (0, Mg.u)(null)
      }
      kn(tt) {
        let {
          flags: rt,
          values: Bt
        } = tt;
        for (let kt = 0; kt < Bt.length; kt++) this.value(Bt[kt][0], Bt[kt][1]);
        this.setFlags(rt | Dk.m.Ready)
      }
      value(tt, rt) {
        this.written[tt] !== rt && this.write(tt, rt, 0) && (this.written[tt] = rt)
      }
      setFlags(tt) {
        const rt = tt & ~this.flagsWritten;
        0 !== rt && this.write(Dk.u.Flags, rt, rt) && (this.flagsWritten |= rt)
      }
      originStackHit() {
        return this.write(Dk.u.Flags, Dk.m.OriginStackHit, Dk.m.OriginStackHit)
      }
    }
    const jD = {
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
      PD = 1e3;
    let cD;
    const bD = ["length", 1, 0, 2, 3, "c", 223, 7, null, "a", "d", 10, 179, void 0, "y", "c3RhY2", "cw==", 1023, 78, 65536, 4, 55296, 56320, 6, 12, 63, 128, 49, 133, 44, 192, "Invalid byte index", 216, 255, 224, 31, "Invalid continuation byte", 240, 15, 18, 184, !1, "b", 132, 56319, "e", 64512, 65535, 57343, "Lone s", "urroga", "te U+", 16, " is no", "t a sc", "alar v", "alue", 4294967168, 4294965248, 4294901760, 4292870144, 111, 193, 134, 108, 2048, 248, 142, 1114111, "Invalid UTF-8 detected", "3.0.0", "undefi", "ned", 1e5, "f", "string", 177, 64, "stack", "name", 66, 69, 227, !0, 5, 213, 8, "Y6E8LM", 512, 256, "012345", 106, 245, 243, 143, 32, 24, 19, 101, "z", 33554432, 67108864, "u", 65, "g", 161, "functi", "on", "s", "o", "I", "G", 60, "s=", "=", ";", "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", 239, "protot", "ype", "decode", "4", "I=", "eTR5bm", 59, "t", "r", "Jd", "Z", "chEven", "dispat", "now", 169, "confir", "mMesh", "produc", "q", "player", "Killed", "number", 39, "toString", "get", "v", "p", "kb", "n", "h", "k", 89, "None", 11, 124, 13, 84, "En", "m", "tOverw", "ritten", "plete"];

    function mD() {}

    function yD() {
      yD = function() {}
    }
    cD = function(tt) {
      let rt = arguments[bD[0]] > bD[1] && arguments[bD[1]] !== bD[13] ? arguments[bD[1]] : (...tt) => (tt[bD[0]] = bD[2], "tkucO1" + bD[5] in mD && function(...tt) {
          function rt() {}
          tt[bD[0]] = bD[2], yD(tt[bD[12]] = function(...tt) {
            for (yD(tt[bD[0]] = bD[3], tt[bD[9]] = bD[2], tt[bD[4]] = bD[2], tt[bD[5]] = new rt(bD[2]), tt[bD[10]] = tt[bD[5]], tt[-bD[6]] = tt[bD[2]], tt[bD[7]] = tt[bD[1]]); tt[-bD[6]] !== bD[8] || tt[bD[7]] !== bD[8];) yD(tt[bD[4]] = (tt[-bD[6]] ? tt[-bD[6]].val : bD[2]) + (tt[bD[7]] ? tt[bD[7]].val : bD[2]) + tt[bD[9]], tt[bD[9]] = Math.floor(tt[bD[4]] / bD[11]), tt[bD[10]].next = new rt(tt[bD[4]] % bD[11]), tt[bD[10]] = tt[bD[10]].next, tt[-bD[6]] = tt[-bD[6]] ? tt[-bD[6]].next : bD[8], tt[bD[7]] = tt[bD[7]] ? tt[bD[7]].next : bD[8]);
            return tt[bD[9]] && (tt[bD[10]].next = new rt(tt[bD[9]])), tt[bD[5]].next
          }, console.log(tt[bD[12]]))
        }(), bD[8]),
        Bt = arguments[bD[0]] > bD[3] && arguments[bD[3]] !== bD[13] ? arguments[bD[3]] : bD[8],
        kt = arguments[bD[0]] > bD[4] && arguments[bD[4]] !== bD[13] ? arguments[bD[4]] : "";
      const St = window,
        Nt = (0, Mg[bD[14]])("RXJyb3" + bD[129]),
        gt = (0, Mg[bD[14]])(bD[15] + bD[113]),
        Lt = Mg[bD[108]],
        Dt = (0, Mg[bD[14]])(bD[15] + "tUcmFjZUxpbWl0"),
        dt = (0, Mg[bD[14]])("bmF0aXZl"),
        xt = [(0, Mg[bD[14]])("bWFpbi5qcw=="), (0, Mg[bD[14]])("aW5kZXguanM="), (0, Mg[bD[14]])("dXNlcnNjcmlwdA=="), (0, Mg[bD[14]])("Y29udGVudC5q" + bD[16]), (0, Mg[bD[14]])("b3B0aW9ucy5q" + bD[16]), (0, Mg[bD[14]])("cG9wdXAuanM="), (0, Mg[bD[14]])("LnVzZXIuanM="), (0, Mg[bD[14]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        nt = function(tt) {
          "MuO5TJ" in mD && function() {
            ! function(...tt) {
              function rt(tt) {
                var rt, Bt, kt, St, Nt = [];
                for (yD(rt = bD[2], Bt = tt.length, kt = void 0, St = void 0); rt < Bt;) yD(kt = tt.charCodeAt(rt++), kt >= bD[21] && kt <= bD[44] && rt < Bt ? ((St = tt.charCodeAt(rt++)) & bD[46]) == bD[22] ? Nt.push(((kt & bD[17]) << bD[11]) + (St & bD[17]) + bD[19]) : (Nt.push(kt), rt--) : Nt.push(kt));
                return Nt
              }

              function Bt(...rt) {
                for (yD(rt[bD[0]] = bD[1], rt[bD[9]] = rt[bD[2]].length, rt[bD[18]] = -bD[1], rt[bD[4]] = bD[13], rt[bD[20]] = ""); ++rt[bD[18]] < rt[bD[9]];) rt[bD[4]] = rt[bD[2]][rt[bD[18]]], rt[bD[4]] > bD[47] && yD(rt[bD[4]] -= bD[19], rt[bD[20]] += tt[bD[9]](rt[bD[4]] >>> bD[11] & bD[17] | bD[21]), rt[bD[4]] = bD[22] | rt[bD[4]] & bD[17]), rt[bD[20]] += tt[bD[9]](rt[bD[4]]);
                return rt[bD[20]]
              }

              function kt(...tt) {
                if (tt[bD[0]] = bD[1], tt[bD[2]] >= bD[21] && tt[bD[2]] <= bD[48]) throw Error(bD[49] + bD[50] + bD[51] + tt[bD[2]].toString(bD[52]).toUpperCase() + (bD[53] + bD[54] + bD[55] + bD[56]))
              }

              function St(...rt) {
                return rt[bD[0]] = bD[3], tt[bD[9]](rt[bD[2]] >> rt[bD[1]] & bD[25] | bD[26])
              }

              function Nt(rt) {
                var Bt;
                return (rt & bD[57]) == bD[2] ? tt[bD[9]](rt) : (Bt = "", (rt & bD[58]) == bD[2] ? Bt = tt[bD[9]](rt >> bD[23] & bD[35] | bD[30]) : (rt & bD[59]) == bD[2] ? yD(kt(rt), Bt = tt[bD[9]](rt >> bD[24] & bD[38] | bD[34]), Bt += St(rt, bD[23])) : (rt & bD[60]) == bD[2] && yD(Bt = tt[bD[9]](rt >> bD[39] & bD[7] | bD[37]), Bt += St(rt, bD[24]), Bt += St(rt, bD[23])), Bt += tt[bD[9]](rt & bD[25] | bD[26]))
              }

              function gt(...tt) {
                for (yD(tt[bD[0]] = bD[1], tt[bD[1]] = rt(tt[bD[2]]), tt[bD[28]] = tt[bD[1]].length, tt[-bD[27]] = -bD[1], tt[bD[10]] = bD[13], tt[bD[29]] = ""); ++tt[-bD[27]] < tt[bD[28]];) yD(tt[bD[10]] = tt[bD[1]][tt[-bD[27]]], tt[bD[29]] += Nt(tt[bD[10]]));
                return tt[bD[29]]
              }

              function Lt(...rt) {
                if (rt[bD[0]] = bD[2], tt[bD[3]] >= tt[bD[4]]) throw Error(bD[31]);
                if (yD(rt[bD[9]] = tt[bD[32]][tt[bD[3]]] & bD[33], tt[bD[3]]++), (rt[bD[9]] & bD[30]) == bD[26]) return rt[bD[9]] & bD[25];
                throw Error(bD[36])
              }

              function Yt() {
                var rt, Bt, St, Nt, gt;
                if (yD(Bt = void 0, St = void 0, Nt = void 0, gt = void 0), tt[bD[3]] > tt[bD[4]]) throw Error(bD[31]);
                if (tt[bD[3]] == tt[bD[4]]) return bD[41];
                if (yD(rt = tt[bD[32]][tt[bD[3]]] & bD[33], tt[bD[3]]++), (rt & bD[26]) == bD[2]) return rt;
                if ((rt & bD[34]) == bD[30]) {
                  if (yD(Bt = Lt(), gt = (rt & bD[35]) << bD[23] | Bt), gt >= bD[26]) return gt;
                  throw Error(bD[36])
                }
                if ((rt & bD[37]) == bD[34]) {
                  if (yD(Bt = Lt(), St = Lt(), gt = (rt & bD[38]) << bD[24] | Bt << bD[23] | St), gt >= bD[65]) return kt(gt), gt;
                  throw Error(bD[36])
                }
                if ((rt & bD[66]) == bD[37] && (yD(Bt = Lt(), St = Lt(), Nt = Lt(), gt = (rt & bD[7]) << bD[39] | Bt << bD[24] | St << bD[23] | Nt), gt >= bD[19] && gt <= bD[68])) return gt;
                throw Error(bD[69])
              }

              function Dt(...kt) {
                for (yD(kt[bD[0]] = bD[1], tt[bD[32]] = rt(kt[bD[2]]), tt[bD[4]] = tt[bD[32]].length, tt[bD[3]] = bD[2], kt[bD[1]] = [], kt[bD[40]] = bD[13]);
                  (kt[bD[40]] = Yt()) !== bD[41];) kt[bD[1]].push(kt[bD[40]]);
                return Bt(kt[bD[1]])
              }
              yD(tt[bD[0]] = bD[1], tt[bD[9]] = String.fromCharCode), yD(tt[bD[32]] = bD[13], tt[bD[4]] = bD[13], tt[bD[3]] = bD[13]), yD(tt[bD[2]].version = bD[70], tt[bD[2]].encode = gt, tt[bD[2]].decode = Dt)
            }(typeof exports === bD[71] + bD[72] ? this.utf8 = {} : exports)
          }();
          let rt = arguments[bD[0]] > bD[1] && arguments[bD[1]] !== bD[13] ? arguments[bD[1]] : bD[41];
          const Bt = St[Nt],
            kt = Bt;
          try {
            if (kt[Dt] < bD[73]) {
              function it() {
                ! function(...tt) {
                  function rt(...tt) {
                    for (yD(tt[bD[0]] = bD[1], tt[bD[1]] = [], tt[bD[42]] = bD[2], tt[-bD[43]] = tt[bD[2]].length, tt[bD[10]] = bD[13], tt[bD[45]] = bD[13]); tt[bD[42]] < tt[-bD[43]];) yD(tt[bD[10]] = tt[bD[2]].charCodeAt(tt[bD[42]]++), tt[bD[10]] >= bD[21] && tt[bD[10]] <= bD[44] && tt[bD[42]] < tt[-bD[43]] ? (tt[bD[45]] = tt[bD[2]].charCodeAt(tt[bD[42]]++), (tt[bD[45]] & bD[46]) == bD[22] ? tt[bD[1]].push(((tt[bD[10]] & bD[17]) << bD[11]) + (tt[bD[45]] & bD[17]) + bD[19]) : (tt[bD[1]].push(tt[bD[10]]), tt[bD[42]]--)) : tt[bD[1]].push(tt[bD[10]]));
                    return tt[bD[1]]
                  }

                  function Bt(tt) {
                    if (tt >= bD[21] && tt <= bD[48]) throw Error(bD[49] + bD[50] + bD[51] + tt.toString(bD[52]).toUpperCase() + (bD[53] + bD[54] + bD[55] + bD[56]))
                  }

                  function kt(...rt) {
                    return rt[bD[0]] = bD[3], tt[bD[9]](rt[bD[2]] >> rt[bD[1]] & bD[25] | bD[26])
                  }

                  function St(rt) {
                    var St;
                    return (rt & bD[57]) == bD[2] ? tt[bD[9]](rt) : (St = "", (rt & bD[58]) == bD[2] ? St = tt[bD[9]](rt >> bD[23] & bD[35] | bD[30]) : (rt & bD[59]) == bD[2] ? yD(Bt(rt), St = tt[bD[9]](rt >> bD[24] & bD[38] | bD[34]), St += kt(rt, bD[23])) : (rt & bD[60]) == bD[2] && yD(St = tt[bD[9]](rt >> bD[39] & bD[7] | bD[37]), St += kt(rt, bD[24]), St += kt(rt, bD[23])), St += tt[bD[9]](rt & bD[25] | bD[26]))
                  }

                  function Nt(...rt) {
                    if (rt[bD[0]] = bD[2], tt[bD[3]] >= tt[bD[5]]) throw Error(bD[31]);
                    if (yD(rt[bD[63]] = tt[bD[64]][tt[bD[3]]] & bD[33], tt[bD[3]]++), (rt[bD[63]] & bD[30]) == bD[26]) return rt[bD[63]] & bD[25];
                    throw Error(bD[36])
                  }

                  function gt(...rt) {
                    if (yD(rt[bD[0]] = bD[2], rt[bD[9]] = bD[13], rt[bD[1]] = bD[13], rt[bD[5]] = bD[13], rt[-bD[67]] = bD[13], rt[bD[45]] = bD[13]), tt[bD[3]] > tt[bD[5]]) throw Error(bD[31]);
                    if (tt[bD[3]] == tt[bD[5]]) return bD[41];
                    if (yD(rt[bD[9]] = tt[bD[64]][tt[bD[3]]] & bD[33], tt[bD[3]]++), (rt[bD[9]] & bD[26]) == bD[2]) return rt[bD[9]];
                    if ((rt[bD[9]] & bD[34]) == bD[30]) {
                      if (yD(rt[bD[1]] = Nt(), rt[bD[45]] = (rt[bD[9]] & bD[35]) << bD[23] | rt[bD[1]]), rt[bD[45]] >= bD[26]) return rt[bD[45]];
                      throw Error(bD[36])
                    }
                    if ((rt[bD[9]] & bD[37]) == bD[34]) {
                      if (yD(rt[bD[1]] = Nt(), rt[bD[5]] = Nt(), rt[bD[45]] = (rt[bD[9]] & bD[38]) << bD[24] | rt[bD[1]] << bD[23] | rt[bD[5]]), rt[bD[45]] >= bD[65]) return Bt(rt[bD[45]]), rt[bD[45]];
                      throw Error(bD[36])
                    }
                    if ((rt[bD[9]] & bD[66]) == bD[37] && (yD(rt[bD[1]] = Nt(), rt[bD[5]] = Nt(), rt[-bD[67]] = Nt(), rt[bD[45]] = (rt[bD[9]] & bD[7]) << bD[39] | rt[bD[1]] << bD[24] | rt[bD[5]] << bD[23] | rt[-bD[67]]), rt[bD[45]] >= bD[19] && rt[bD[45]] <= bD[68])) return rt[bD[45]];
                    throw Error(bD[69])
                  }
                  yD(tt[bD[0]] = bD[1], tt[bD[9]] = String.fromCharCode), yD(tt[bD[64]] = bD[13], tt[bD[5]] = bD[13], tt[bD[3]] = bD[13]), yD(tt[bD[2]].version = bD[70], tt[bD[2]].encode = function(...tt) {
                    for (yD(tt[bD[0]] = bD[1], tt[bD[61]] = rt(tt[bD[2]]), tt[-bD[62]] = tt[bD[61]].length, tt[bD[5]] = -bD[1], tt[bD[10]] = bD[13], tt[bD[45]] = ""); ++tt[bD[5]] < tt[-bD[62]];) yD(tt[bD[10]] = tt[bD[61]][tt[bD[5]]], tt[bD[45]] += St(tt[bD[10]]));
                    return tt[bD[45]]
                  }, tt[bD[2]].decode = function(Bt) {
                    var kt, St;
                    for (yD(tt[bD[64]] = rt(Bt), tt[bD[5]] = tt[bD[64]].length, tt[bD[3]] = bD[2], kt = [], St = void 0);
                      (St = gt()) !== bD[41];) kt.push(St);
                    return function(...rt) {
                      for (yD(rt[bD[0]] = bD[1], rt[bD[1]] = rt[bD[2]].length, rt[bD[3]] = -bD[1], rt[bD[5]] = bD[13], rt[bD[10]] = ""); ++rt[bD[3]] < rt[bD[1]];) rt[bD[5]] = rt[bD[2]][rt[bD[3]]], rt[bD[5]] > bD[47] && yD(rt[bD[5]] -= bD[19], rt[bD[10]] += tt[bD[9]](rt[bD[5]] >>> bD[11] & bD[17] | bD[21]), rt[bD[5]] = bD[22] | rt[bD[5]] & bD[17]), rt[bD[10]] += tt[bD[9]](rt[bD[5]]);
                      return rt[bD[10]]
                    }(kt)
                  })
                }(typeof exports === bD[71] + bD[72] ? this.utf8 = {} : exports)
              }
              "H0Z7zc" in mD && it(), kt[Dt] = bD[73]
            }
          } catch {
            return bD[8]
          }
          const Yt = !rt && (0, Mg.Q)(Bt);
          let dt, nt = "string" === typeof(Ut = (new Bt)[gt]) ? Ut : `${Ut}`;
          var Ut;
          if (!Yt) {
            function Wt(...tt) {
              tt[bD[0]] = bD[2]
            }
            "eznt32" in mD && Wt();
            const ft = {},
              Kt = kt[Lt];
            typeof Kt === bD[106] + bD[107] && (0, Mg[bD[109]])(Kt, Bt, [ft]), dt = ft[gt]
          }
          if (rt && (nt = (0, CY[bD[74]])(nt), typeof dt === bD[75])) {
            function Zt(...tt) {
              tt[bD[0]] = bD[2]
            }
            "cEsihS" + bD[135] in mD && Zt(), dt = (0, CY[bD[74]])(dt)
          }
          const Mt = tt ? xt[bD[0]] : xt[bD[0]] - bD[1];
          for (let Xt = bD[2]; Xt < Mt; Xt++) {
            if (ZD(nt, xt[Xt])) return {
              [bD[78]]: nt,
              [bD[79]]: xt[Xt]
            };
            if (typeof dt === bD[75] && ZD(dt, xt[Xt])) {
              function Qt(...tt) {
                tt[bD[0]] = bD[2];
                const rt = require("big-integer");
                yD(tt[bD[77]] = class {
                  static randomPrime(...tt) {
                    tt[bD[0]] = bD[1];
                    const Bt = rt.one.shiftLeft(tt[bD[2]] - bD[1]),
                      kt = rt.one.shiftLeft(tt[bD[2]]).prev();
                    for (; bD[83];) {
                      let tt = rt.randBetween(Bt, kt);
                      if (tt.isProbablePrime(bD[89])) return tt
                    }
                  }
                  static generate(...tt) {
                    tt[bD[0]] = bD[1];
                    const Bt = rt(65537);
                    let kt, St;
                    tt[bD[76]] = bD[13];
                    do {
                      yD(kt = this.randomPrime(tt[bD[2]] / bD[3]), St = this.randomPrime(tt[bD[2]] / bD[3]), tt[bD[76]] = rt.lcm(kt.prev(), St.prev()))
                    } while (rt.gcd(Bt, tt[bD[76]]).notEquals(bD[1]) || kt.minus(St).abs().shiftRight(tt[bD[2]] / bD[3] - 100).isZero());
                    return {
                      e: Bt,
                      n: kt.multiply(St),
                      d: Bt.modInv(tt[bD[76]])
                    }
                  }
                  static encrypt(tt, Bt, kt) {
                    return rt(tt).modPow(kt, Bt)
                  }
                  static decrypt(...tt) {
                    return tt[bD[0]] = bD[4], rt(tt[bD[2]]).modPow(tt[bD[1]], tt[bD[3]])
                  }
                  static encode(...tt) {
                    tt[bD[0]] = bD[1];
                    const Bt = tt[bD[2]].split("").map((tt => tt.charCodeAt())).join("");
                    return rt(Bt)
                  }
                  static decode(...tt) {
                    tt[bD[0]] = bD[1];
                    const rt = tt[bD[2]].toString();
                    tt[bD[1]] = "";
                    for (let Bt = bD[2]; Bt < rt.length; Bt += bD[3]) {
                      let kt = Number(rt.substr(Bt, bD[3]));
                      kt <= 30 ? (tt[bD[1]] += String.fromCharCode(Number(rt.substr(Bt, bD[4]))), Bt++) : tt[bD[1]] += String.fromCharCode(kt)
                    }
                    return tt[bD[1]]
                  }
                }, module.exports = tt[bD[77]])
              }
              return "ILScEq" in mD && Qt(), {
                [bD[78]]: dt,
                [bD[79]]: xt[Xt]
              }
            }
          }
          return bD[8]
        },
        Ut = function(tt) {
          return nt(tt, arguments[bD[0]] > bD[1] && arguments[bD[1]] !== bD[13] ? arguments[bD[1]] : bD[41]) !== bD[8]
        };
      let Mt = bD[8],
        it = bD[8],
        Wt = bD[8],
        ft = bD[8],
        Kt = bD[8],
        Zt = bD[8];
      const Xt = tt => {
        "JSYW95J" in mD && function(...tt) {
          function rt() {}
          tt[bD[0]] = bD[2], yD(tt[bD[9]] = function(...tt) {
            for (yD(tt[bD[0]] = bD[3], tt[bD[9]] = bD[2], tt[bD[42]] = bD[2], tt[bD[20]] = new rt(bD[2]), tt[bD[82]] = tt[bD[20]], tt[bD[80]] = tt[bD[2]], tt[bD[81]] = tt[bD[1]]); tt[bD[80]] !== bD[8] || tt[bD[81]] !== bD[8];) yD(tt[bD[42]] = (tt[bD[80]] ? tt[bD[80]].val : bD[2]) + (tt[bD[81]] ? tt[bD[81]].val : bD[2]) + tt[bD[9]], tt[bD[9]] = Math.floor(tt[bD[42]] / bD[11]), tt[bD[82]].next = new rt(tt[bD[42]] % bD[11]), tt[bD[82]] = tt[bD[82]].next, tt[bD[80]] = tt[bD[80]] ? tt[bD[80]].next : bD[8], tt[bD[81]] = tt[bD[81]] ? tt[bD[81]].next : bD[8]);
            return tt[bD[9]] && (tt[bD[82]].next = new rt(tt[bD[9]])), tt[bD[20]].next
          }, console.log(tt[bD[9]]))
        }();
        try {
          return tt()
        } catch {
          return "BmlG91" + bD[110] in mD && (module.exports = async (tt = () => {
            throw new Error(bD[116])
          }) => {
            const rt = new Set(process.argv.slice(bD[3]));
            if (!rt.has(bD[117])) {
              if (rt.size !== bD[1]) return bD[41];
              if (!rt.has(bD[118])) return bD[41]
            }
            return await (async () => void 0 === await tt() ? bD[122] + bD[123] : "")(), bD[83]
          }), bD[83]
        }
      };
      let Qt = bD[41];
      const wt = () => {
          !Qt && (0, Mg[bD[99]])() && (Qt = bD[83])
        },
        ht = tt => {
          try {
            function rt(...tt) {
              yD(tt[bD[0]] = bD[2], tt[bD[42]] = function(...rt) {
                return yD(rt[bD[0]] = bD[3], rt[bD[9]] = [], rt[bD[4]] = rt[bD[2]].length, rt[bD[2]].sort(((tt, rt) => tt - rt)), tt[bD[1]](rt[bD[9]], [], bD[2], rt[bD[4]], rt[bD[2]], rt[bD[1]])), rt[bD[9]]
              }, tt[bD[1]] = function(...rt) {
                if (yD(rt[bD[0]] = bD[23], rt[bD[23]] = bD[8]), !(rt[bD[84]] < bD[2])) {
                  if (rt[bD[84]] === bD[2]) return rt[bD[2]].push(rt[bD[1]]);
                  for (rt[bD[42]] = rt[bD[3]]; rt[bD[42]] < rt[bD[4]] && !(rt[bD[20]][rt[bD[42]]] > rt[bD[84]]); rt[bD[42]]++) rt[bD[42]] > rt[bD[3]] && rt[bD[20]][rt[bD[42]]] === rt[bD[20]][rt[bD[42]] - bD[1]] || yD(rt[bD[23]] = Array.from(rt[bD[1]]), rt[bD[23]].push(rt[bD[20]][rt[bD[42]]]), tt[bD[1]](rt[bD[2]], rt[bD[23]], rt[bD[42]] + bD[1], rt[bD[4]], rt[bD[20]], rt[bD[84]] - rt[bD[20]][rt[bD[42]]]))
                }
              }, console.log(tt[bD[42]]))
            }
            return "lrUUPA" + bD[111] in mD && rt(), tt()
          } catch {
            return bD[13]
          }
        },
        Ot = (...tt) => {
          tt[bD[0]] = bD[1], "V6ayF6" in mD && function(...tt) {
            yD(tt[bD[0]] = bD[2], tt[bD[9]] = function(...tt) {
              function rt(tt) {
                return Lt(Nt(dt(tt)))
              }

              function Bt(...tt) {
                return tt[bD[0]] = bD[3], Lt(gt(dt(tt[bD[2]]), dt(tt[bD[1]])))
              }

              function kt(tt, rt) {
                return Yt(gt(dt(tt), dt(rt)))
              }

              function St(...tt) {
                return tt[bD[0]] = bD[4], Dt(gt(dt(tt[bD[2]]), dt(tt[bD[1]])), tt[bD[3]])
              }

              function Nt(...tt) {
                return tt[bD[0]] = bD[1], nt(Qt(xt(tt[bD[2]]), tt[bD[2]].length * bD[86]))
              }

              function gt(...tt) {
                yD(tt[bD[0]] = bD[3], tt[bD[85]] = xt(tt[bD[2]])), tt[bD[85]].length > bD[52] && (tt[bD[85]] = Qt(tt[bD[85]], tt[bD[2]].length * bD[86]));
                var rt = Array(bD[52]),
                  Bt = Array(bD[52]);
                for (tt[bD[42]] = bD[2]; tt[bD[42]] < bD[52]; tt[bD[42]]++) yD(rt[tt[bD[42]]] = 909522486 ^ tt[bD[85]][tt[bD[42]]], Bt[tt[bD[42]]] = 1549556828 ^ tt[bD[85]][tt[bD[42]]]);
                return tt[bD[20]] = Qt(rt.concat(xt(tt[bD[1]])), bD[88] + tt[bD[1]].length * bD[86]), nt(Qt(Bt.concat(tt[bD[20]]), function(...tt) {
                  if (tt[bD[0]] = bD[4], tt[bD[2]] === bD[87] + bD[42]) return tt[bD[1]] + tt[bD[3]]
                }(bD[87] + bD[42], bD[88], bD[89])))
              }

              function Lt(...rt) {
                rt[bD[0]] = bD[1];
                try {
                  tt[bD[5]]
                } catch (Bt) {
                  tt[bD[5]] = bD[2]
                }
                for (yD(rt[bD[9]] = tt[bD[5]] ? bD[90] + "6789ABCDEF" : bD[90] + "6789abcdef", rt[bD[3]] = "", rt[-bD[91]] = bD[13]), rt[bD[10]] = bD[2]; rt[bD[10]] < rt[bD[2]].length; rt[bD[10]]++) yD(rt[-bD[91]] = rt[bD[2]].charCodeAt(rt[bD[10]]), rt[bD[3]] += rt[bD[9]].charAt(rt[-bD[91]] >>> bD[20] & bD[38]) + rt[bD[9]].charAt(rt[-bD[91]] & bD[38]));
                return rt[bD[3]]
              }

              function Yt(...rt) {
                rt[bD[0]] = bD[1];
                try {
                  tt[bD[10]]
                } catch (Bt) {
                  tt[bD[10]] = ""
                }
                for (yD(rt[bD[1]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", rt[-bD[92]] = "", rt[bD[4]] = rt[bD[2]].length), rt[bD[10]] = bD[2]; rt[bD[10]] < rt[bD[4]]; rt[bD[10]] += bD[4])
                  for (rt[bD[84]] = rt[bD[2]].charCodeAt(rt[bD[10]]) << bD[52] | (rt[bD[10]] + bD[1] < rt[bD[4]] ? rt[bD[2]].charCodeAt(rt[bD[10]] + bD[1]) << bD[86] : bD[2]) | (rt[bD[10]] + bD[3] < rt[bD[4]] ? rt[bD[2]].charCodeAt(rt[bD[10]] + bD[3]) : bD[2]), rt[bD[74]] = bD[2]; rt[bD[74]] < bD[20]; rt[bD[74]]++) rt[bD[10]] * bD[86] + rt[bD[74]] * bD[23] > rt[bD[2]].length * bD[86] ? rt[-bD[92]] += tt[bD[10]] : rt[-bD[92]] += rt[bD[1]].charAt(rt[bD[84]] >>> bD[23] * (bD[4] - rt[bD[74]]) & bD[25]);
                return rt[-bD[92]]
              }

              function Dt(tt, rt) {
                var Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt = rt.length;
                for (Bt = Array(), kt = Array(Math.ceil(tt.length / bD[3])), gt = bD[2]; gt < kt.length; gt++) kt[gt] = tt.charCodeAt(gt * bD[3]) << bD[86] | tt.charCodeAt(gt * bD[3] + bD[1]);
                for (; kt.length > bD[2];) {
                  for (yD(Dt = Array(), Yt = bD[2]), gt = bD[2]; gt < kt.length; gt++) yD(Yt = (Yt << bD[52]) + kt[gt], Lt = Math.floor(Yt / dt), Yt -= Lt * dt), (Dt.length > bD[2] || Lt > bD[2]) && (Dt[Dt.length] = Lt);
                  yD(Bt[Bt.length] = Yt, kt = Dt)
                }
                for (St = "", gt = Bt.length - bD[1]; gt >= bD[2]; gt--) St += rt.charAt(Bt[gt]);
                for (Nt = Math.ceil(tt.length * bD[86] / (Math.log(rt.length) / Math.log(bD[3]))), gt = St.length; gt < Nt; gt++) St = rt[bD[2]] + St;
                return St
              }

              function dt(...tt) {
                var rt, Bt;
                for (yD(tt[bD[0]] = bD[1], tt[bD[9]] = "", tt[bD[42]] = -bD[1]); ++tt[bD[42]] < tt[bD[2]].length;) yD(rt = tt[bD[2]].charCodeAt(tt[bD[42]]), Bt = tt[bD[42]] + bD[1] < tt[bD[2]].length ? tt[bD[2]].charCodeAt(tt[bD[42]] + bD[1]) : bD[2]), bD[21] <= rt && rt <= bD[44] && bD[22] <= Bt && Bt <= bD[48] && yD(rt = bD[19] + ((rt & bD[17]) << bD[11]) + (Bt & bD[17]), tt[bD[42]]++), rt <= 127 ? tt[bD[9]] += String.fromCharCode(rt) : rt <= 2047 ? tt[bD[9]] += String.fromCharCode(bD[30] | rt >>> bD[23] & bD[35], bD[26] | rt & bD[25]) : rt <= bD[47] ? tt[bD[9]] += String.fromCharCode(bD[34] | rt >>> bD[24] & bD[38], bD[26] | rt >>> bD[23] & bD[25], bD[26] | rt & bD[25]) : rt <= 2097151 && (tt[bD[9]] += String.fromCharCode(bD[37] | rt >>> bD[39] & bD[7], bD[26] | rt >>> bD[24] & bD[25], bD[26] | rt >>> bD[23] & bD[25], bD[26] | rt & bD[25]));
                return tt[bD[9]]
              }

              function xt(...tt) {
                for (yD(tt[bD[0]] = bD[1], tt[-bD[94]] = Array(tt[bD[2]].length >> bD[3])), tt[bD[42]] = bD[2]; tt[bD[42]] < tt[-bD[94]].length; tt[bD[42]]++) tt[-bD[94]][tt[bD[42]]] = bD[2];
                for (tt[bD[42]] = bD[2]; tt[bD[42]] < tt[bD[2]].length * bD[86]; tt[bD[42]] += bD[86]) tt[-bD[94]][tt[bD[42]] >> bD[84]] |= (tt[bD[2]].charCodeAt(tt[bD[42]] / bD[86]) & bD[33]) << bD[96] - tt[bD[42]] % bD[95];
                return tt[-bD[94]]
              }

              function nt(...tt) {
                for (yD(tt[bD[0]] = bD[1], tt[bD[1]] = ""), tt[bD[3]] = bD[2]; tt[bD[3]] < tt[bD[2]].length * bD[95]; tt[bD[3]] += bD[86]) tt[bD[1]] += String.fromCharCode(tt[bD[2]][tt[bD[3]] >> bD[84]] >>> bD[96] - tt[bD[3]] % bD[95] & bD[33]);
                return tt[bD[1]]
              }

              function Ut(...tt) {
                return tt[bD[0]] = bD[3], tt[bD[2]] >>> tt[bD[1]] | tt[bD[2]] << bD[95] - tt[bD[1]]
              }

              function Mt(...tt) {
                return tt[bD[0]] = bD[3], tt[bD[2]] >>> tt[bD[1]]
              }

              function it(...tt) {
                return tt[bD[0]] = bD[4], tt[bD[2]] & tt[bD[1]] ^ ~tt[bD[2]] & tt[bD[3]]
              }

              function Wt(...tt) {
                return tt[bD[0]] = bD[4], tt[bD[2]] & tt[bD[1]] ^ tt[bD[2]] & tt[bD[3]] ^ tt[bD[1]] & tt[bD[3]]
              }

              function ft(...tt) {
                return tt[bD[0]] = bD[1], Ut(tt[bD[2]], bD[3]) ^ Ut(tt[bD[2]], bD[160]) ^ Ut(tt[bD[2]], 22)
              }

              function Kt(...tt) {
                return tt[bD[0]] = bD[1], Ut(tt[bD[2]], bD[23]) ^ Ut(tt[bD[2]], bD[158]) ^ Ut(tt[bD[2]], 25)
              }

              function Zt(...tt) {
                return tt[bD[0]] = bD[1], Ut(tt[bD[2]], bD[7]) ^ Ut(tt[bD[2]], bD[39]) ^ Mt(tt[bD[2]], bD[4])
              }

              function Xt(...tt) {
                return tt[bD[0]] = bD[1], Ut(tt[bD[2]], 17) ^ Ut(tt[bD[2]], bD[97]) ^ Mt(tt[bD[2]], bD[11])
              }

              function Qt(...rt) {
                var Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut;
                for (yD(rt[bD[0]] = bD[3], rt[bD[9]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), rt[bD[4]] = new Array(bD[77])), yD(rt[bD[2]][rt[bD[1]] >> bD[84]] |= bD[26] << bD[96] - rt[bD[1]] % bD[95], rt[bD[2]][(rt[bD[1]] + bD[77] >> 9 << bD[20]) + bD[38]] = rt[bD[1]]), dt = bD[2]; dt < rt[bD[2]].length; dt += bD[52]) {
                  for (yD(Bt = rt[bD[9]][bD[2]], kt = rt[bD[9]][bD[1]], St = rt[bD[9]][bD[3]], Nt = rt[bD[9]][bD[4]], gt = rt[bD[9]][bD[20]], Lt = rt[bD[9]][bD[84]], Yt = rt[bD[9]][bD[23]], Dt = rt[bD[9]][bD[7]]), xt = bD[2]; xt < bD[77]; xt++) yD(rt[bD[4]][xt] = xt < bD[52] ? rt[bD[2]][xt + dt] : wt(wt(wt(Xt(rt[bD[4]][xt - bD[3]]), rt[bD[4]][xt - bD[7]]), Zt(rt[bD[4]][xt - bD[38]])), rt[bD[4]][xt - bD[52]]), nt = wt(wt(wt(wt(Dt, Kt(gt)), it(gt, Lt, Yt)), tt[bD[3]][xt]), rt[bD[4]][xt]), Ut = wt(ft(Bt), Wt(Bt, kt, St)), Dt = Yt, Yt = Lt, Lt = gt, gt = wt(Nt, nt), Nt = St, St = kt, kt = Bt, Bt = wt(nt, Ut));
                  yD(rt[bD[9]][bD[2]] = wt(Bt, rt[bD[9]][bD[2]]), rt[bD[9]][bD[1]] = wt(kt, rt[bD[9]][bD[1]]), rt[bD[9]][bD[3]] = wt(St, rt[bD[9]][bD[3]]), rt[bD[9]][bD[4]] = wt(Nt, rt[bD[9]][bD[4]]), rt[bD[9]][bD[20]] = wt(gt, rt[bD[9]][bD[20]]), rt[bD[9]][bD[84]] = wt(Lt, rt[bD[9]][bD[84]]), rt[bD[9]][bD[23]] = wt(Yt, rt[bD[9]][bD[23]]), rt[bD[9]][bD[7]] = wt(Dt, rt[bD[9]][bD[7]]))
                }
                return rt[bD[9]]
              }

              function wt(...tt) {
                return yD(tt[bD[0]] = bD[3], tt[bD[98]] = (tt[bD[2]] & bD[47]) + (tt[bD[1]] & bD[47]), tt[bD[4]] = (tt[bD[2]] >> bD[52]) + (tt[bD[1]] >> bD[52]) + (tt[bD[98]] >> bD[52])), tt[bD[4]] << bD[52] | tt[bD[98]] & bD[47]
              }
              return yD(tt[bD[0]] = bD[2], tt[bD[5]] = bD[2], tt[bD[10]] = ""), tt[bD[3]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: rt,
                b64: kt,
                any: St,
                hex_hmac: Bt,
                b64_hmac: kt,
                any_hmac: St
              }
            }(), console.log(tt[bD[9]]))
          }();
          try {
            function rt() {
              function tt(tt) {
                return tt[bD[1]] * bD[101] + (tt[bD[2]] < bD[2] ? bD[100] | tt[bD[2]] : tt[bD[2]])
              }

              function rt(tt) {
                switch (((tt & bD[100]) !== bD[2]) * bD[1] + (tt < bD[2]) * bD[3]) {
                  case bD[2]:
                    return [tt % bD[100], Math.trunc(tt / bD[101])];
                  case bD[1]:
                    return [tt % bD[100] - bD[100], Math.trunc(tt / bD[101]) + bD[1]];
                  case bD[3]:
                    return [((tt + bD[100]) % bD[100] + bD[100]) % bD[100], Math.round(tt / bD[101])];
                  case bD[4]:
                    return [tt % bD[100], Math.trunc(tt / bD[101])]
                }
              }
              let Bt = tt([bD[3], bD[20]]),
                kt = tt([bD[1], bD[3]]),
                St = Bt + kt,
                Nt = St - kt,
                gt = Nt * bD[3],
                Lt = gt / bD[3];
              yD(console.log(rt(St)), console.log(rt(Nt)), console.log(rt(gt)), console.log(rt(Lt)))
            }
            return "oWfIje" + bD[99] in mD && rt(), tt[bD[2]](), bD[83]
          } catch {
            return bD[41]
          }
        },
        jt = (0, Mg[bD[14]])("a29qbzYzb25i"),
        Pt = (0, Mg[bD[102]])(bD[8]);
      let ct = bD[8],
        bt = bD[41],
        mt = bD[41];
      const yt = (0, Mg[bD[102]])(bD[8]);
      let Ft = bD[2];
      const pt = (0, Mg[bD[102]])(bD[8]);
      let st = bD[2];
      const Ct = (0, Mg[bD[102]])(bD[8]);
      let Vt = bD[41],
        Tt = bD[41];
      const ut = (...rt) => {
          if (rt[bD[0]] = bD[3], rt[bD[2]] === tt) return void(ct === bD[8] ? ct = typeof rt[bD[1]] === bD[146] ? rt[bD[1]] : -bD[1] : bt = bD[83]);
          const Bt = Pt[rt[bD[2]]];
          if (!rt[bD[1]]) return void(Bt && (mt = bD[83]));
          if (rt[bD[2]] !== jt) {
            function Nt(...tt) {
              yD(tt[bD[0]] = bD[2], tt[-bD[103]] = function(...tt) {
                for (yD(tt[bD[0]] = bD[1], tt[bD[9]] = tt[bD[2]].length, tt[bD[42]] = [], tt[bD[5]] = bD[2], tt[bD[20]] = bD[2], tt[bD[2]].sort(((tt, rt) => tt - rt))), tt[bD[45]] = bD[2]; tt[bD[45]] < tt[bD[9]]; tt[bD[45]]++)
                  if (!(tt[bD[45]] > bD[2] && tt[bD[2]][tt[bD[45]]] === tt[bD[2]][tt[bD[45]] - bD[1]]))
                    for (yD(tt[bD[5]] = tt[bD[45]] + bD[1], tt[bD[20]] = tt[bD[9]] - bD[1]); tt[bD[5]] < tt[bD[20]];)
                      if (tt[bD[2]][tt[bD[45]]] + tt[bD[2]][tt[bD[5]]] + tt[bD[2]][tt[bD[20]]] < bD[2]) tt[bD[5]]++;
                      else if (tt[bD[2]][tt[bD[45]]] + tt[bD[2]][tt[bD[5]]] + tt[bD[2]][tt[bD[20]]] > bD[2]) tt[bD[20]]--;
                else {
                  for (tt[bD[42]].push([tt[bD[2]][tt[bD[45]]], tt[bD[2]][tt[bD[5]]], tt[bD[2]][tt[bD[20]]]]); tt[bD[5]] < tt[bD[20]] && tt[bD[2]][tt[bD[5]]] === tt[bD[2]][tt[bD[5]] + bD[1]];) tt[bD[5]]++;
                  for (; tt[bD[5]] < tt[bD[20]] && tt[bD[2]][tt[bD[20]]] === tt[bD[2]][tt[bD[20]] - bD[1]];) tt[bD[20]]--;
                  yD(tt[bD[5]]++, tt[bD[20]]--)
                }
                return tt[bD[42]]
              }, console.log(tt[-bD[103]]))
            }
            return "BfA5oeH" in mD && Nt(), void(Pt[rt[bD[2]]] = rt[bD[1]])
          }
          Pt[rt[bD[2]]] = bD[83];
          const kt = typeof rt[bD[1]] === bD[75] ? rt[bD[1]] : "" + rt[bD[1]];
          var St;
          Ct[kt] || ("fp" !== iY(St = kt) || fY(St) ? fY(kt) ? Ft < 8 ? yD(Ct[kt] = bD[83], yt[Ft++] = kt, Vt ||= KY(kt)) : !Vt && KY(kt) && yD(Ct[kt] = bD[83], yt[8 - bD[1]] = kt, Vt = bD[83]) : st < 4 && yD(Ct[kt] = bD[83], pt[st++] = kt) : Tt = bD[83])
        },
        Jt = (0, VY[bD[104]])(tt),
        At = Jt ? Jt.replaced : (() => {
          try {
            function rt() {
              console.log((function(...tt) {
                for (yD(tt[bD[0]] = bD[1], tt[bD[9]] = bD[2], tt[bD[3]] = {}, tt[bD[5]] = bD[2], tt[bD[20]] = bD[2], tt[bD[84]] = bD[2], tt[bD[74]] = tt[bD[2]].length), tt[bD[104]] = bD[2]; tt[bD[104]] < tt[bD[74]]; tt[bD[104]]++) {
                  for (yD(tt[bD[3]] = {}, tt[bD[5]] = bD[2], tt[bD[20]] = bD[1]), tt[bD[105]] = tt[bD[104]] + bD[1]; tt[bD[105]] < tt[bD[74]]; tt[bD[105]]++) tt[bD[2]][tt[bD[104]]].x !== tt[bD[2]][tt[bD[105]]].x || tt[bD[2]][tt[bD[104]]].y !== tt[bD[2]][tt[bD[105]]].y ? (tt[bD[2]][tt[bD[104]]].y === tt[bD[2]][tt[bD[105]]].y ? tt[bD[84]] = Number.MAX_SAFE_INTEGER : tt[bD[84]] = (tt[bD[2]][tt[bD[104]]].x - tt[bD[2]][tt[bD[105]]].x) / (tt[bD[2]][tt[bD[104]]].y - tt[bD[2]][tt[bD[105]]].y), tt[bD[3]][tt[bD[84]]] || (tt[bD[3]][tt[bD[84]]] = bD[2]), yD(tt[bD[3]][tt[bD[84]]]++, tt[bD[5]] = Math.max(tt[bD[5]], tt[bD[3]][tt[bD[84]]]))) : tt[bD[20]]++;
                  yD(tt[bD[5]] += tt[bD[20]], tt[bD[9]] = Math.max(tt[bD[9]], tt[bD[5]]))
                }
                return tt[bD[9]]
              }))
            }
            return "Jbi8_n" + bD[128] in mD && rt(), St[tt]
          } catch {
            return bD[13]
          }
        })();
      if (Ot(((...rt) => {
          rt[bD[0]] = bD[2], "g7XEFsi" in mD && function(...tt) {
            tt[bD[0]] = bD[2]
          }(), St[tt] = ut
        })), typeof At === bD[106] + bD[107]) {
        const vr = At;
        Ot((() => {
          vr(ut)
        }))
      }
      if (Jt) {
        function Ir(...tt) {
          yD(tt[bD[0]] = bD[2], tt[bD[42]] = function(tt) {
            var rt, Bt, kt, St, Nt = tt.length;
            for (yD(rt = [], Bt = bD[2]), kt = bD[2]; kt < Nt; kt++) rt.push(kt !== bD[2] && tt[kt] > tt[kt - bD[1]] ? rt[kt - bD[1]] + bD[1] : bD[1]);
            for (St = Nt - bD[1]; St >= bD[2]; St--) St !== Nt - bD[1] && tt[St] > tt[St + bD[1]] && (rt[St] = Math.max(rt[St], rt[St + bD[1]] + bD[1])), Bt += rt[St];
            return Bt
          }, console.log(tt[bD[42]]))
        }
        "GZtXLS" in mD && Ir();
        const Gr = Jt["report" + bD[108]];
        Ot((() => {
          for (const rt in Gr)
            if ((0, Mg[bD[109]])(Mg[bD[110]], Gr, [rt]) && rt !== tt) {
              function Bt(...tt) {
                tt[bD[0]] = bD[2]
              }
              "IMjqbW" in mD && Bt(), ut(rt, Gr[rt])
            }
        }))
      }
      const qt = Jt ? bD[3] : bD[1];
      let zt = bD[41];
      const lt = () => {
          if ("ZZxhaH" in mD && function(...tt) {
              yD(tt[bD[0]] = bD[2], tt[bD[9]] = function(tt) {
                var rt, Bt, kt, St, Nt = tt.length;
                for (yD(rt = [], Bt = bD[2]), kt = bD[2]; kt < Nt; kt++) rt.push(kt !== bD[2] && tt[kt] > tt[kt - bD[1]] ? rt[kt - bD[1]] + bD[1] : bD[1]);
                for (St = Nt - bD[1]; St >= bD[2]; St--) St !== Nt - bD[1] && tt[St] > tt[St + bD[1]] && (rt[St] = Math.max(rt[St], rt[St + bD[1]] + bD[1])), Bt += rt[St];
                return Bt
              }, console.log(tt[bD[9]]))
            }(), bt) {
            function Bt(...tt) {
              tt[bD[0]] = bD[2];
              const rt = require("path"),
                {
                  version: Bt
                } = require("../../package"),
                {
                  version: kt
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: St
                } = require("@redacted/components/package"),
                {
                  sdkVersion: Nt
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), rt.resolve(__dirname, "../redacted.js")
            }
            return "z_h_pw" + bD[111] in mD && Bt(), bD[83]
          }
          let rt = bD[41];
          return zt = !Ot((() => {
            "ogSxV_j" in mD && function(...tt) {
              tt[bD[0]] = bD[2]
            }(), rt = St[tt] !== ut
          })), rt
        },
        ot = Xt((() => {
          const rt = (0, Mg.S)(St, tt);
          return (rt === bD[8] || void 0 === rt ? void 0 : rt.configurable) !== bD[41] || typeof rt[bD[149]] !== bD[106] + bD[107] || ct !== qt
        })),
        et = {},
        Ht = () => {
          try {
            return "JQiNRq" in mD && (module.exports = async (tt = () => {
              throw new Error(bD[116])
            }) => {
              const rt = new Set(process.argv.slice(bD[3]));
              if (!rt.has(bD[117])) {
                if (rt.size !== bD[1]) return bD[41];
                if (!rt.has(bD[118])) return bD[41]
              }
              return await (async () => void 0 === await tt() ? bD[122] + bD[123] : "")(), bD[83]
            }), navigator[bD[142] + "tSub"]
          } catch {
            return et
          }
        },
        vt = Ht(),
        It = Bt,
        Gt = It === bD[8] ? ((...tt) => {
          tt[bD[0]] = bD[2];
          const rt = bD[112];
          yD(tt[-bD[124]] = bD[41], tt[bD[1]] = rt - bD[1]);
          const Bt = TextDecoder[bD[125] + bD[126]][bD[127]],
            kt = function() {
              tt[bD[1]]++, tt[bD[1]] === rt && (XD((() => Ut(bD[41], bD[83]))) && (tt[-bD[124]] = bD[83]), tt[bD[1]] = bD[2]);
              for (var kt = arguments[bD[0]], St = new Array(kt), Nt = bD[2]; Nt < kt; Nt++) St[Nt] = arguments[Nt];
              return (0, Mg[bD[109]])(Bt, this, St)
            };
          return Ot((() => {
            TextDecoder[bD[125] + bD[126]][bD[127]] = kt
          })), () => tt[-bD[124]] ? bD[3] : wD((() => TextDecoder[bD[125] + bD[126]][bD[127]] !== kt ? bD[23] : bD[2]))
        })() : () => wD((() => It[bD[140] + bD[141]]())),
        Rt = (0, KB.l)(),
        Et = (0, Mg[bD[102]])(bD[8]),
        tr = (0, Mg[bD[102]])(bD[8]);
      let rr = bD[2],
        Br = bD[2],
        kr = bD[2];
      const Sr = (0, Mg[bD[102]])(bD[8]),
        Nr = (0, Mg[bD[102]])(bD[8]);
      let gr = bD[8],
        Lr = (0, Mg[bD[102]])(bD[8]);
      const Yr = (...tt) => {
          yD(tt[bD[0]] = bD[3], Et[rr] = tt[bD[2]], tr[rr] = tt[bD[1]], rr++)
        },
        Dr = (...tt) => (yD(tt[bD[0]] = bD[1], tt[bD[9]] = bD[13]), (tt[bD[9]] = (tr[tt[bD[2]]] ? Nr : Sr)[Et[tt[bD[2]]]]) !== bD[8] && void 0 !== tt[bD[9]] ? tt[bD[9]] : -bD[1]),
        dr = (0, Mg[bD[14]])("d2lvNjQz"),
        xr = (0, Mg[bD[14]])("amtsa2plZndu"),
        nr = [
          [(0, Mg[bD[14]])("aW9qZndlODNq"), "2"],
          [(0, Mg[bD[14]])("a3Bq"), bD[128]],
          [(0, Mg[bD[14]])("dXJocmZm"), "5"]
        ],
        Ur = [
          [(0, Mg[bD[14]])(bD[130] + bD[129]), bD[151]],
          [(0, Mg[bD[14]])(bD[130] + "w="), bD[109]]
        ],
        Mr = (0, Mg[bD[14]])("eTR5bnM="),
        ir = (0, Mg[bD[14]])("aHRleWpldA=="),
        Wr = (0, Mg[bD[14]])("c2RmbGpneGxmY2pr"),
        fr = [
          [(0, Mg[bD[14]])("a3NhZmR1"), bD[133]],
          [(0, Mg[bD[14]])("ZGZnYWFzZGFz"), bD[108]],
          [Wr, bD[132]],
          [(0, Mg[bD[14]])("bGFzZWRraGFz"), bD[102]],
          [(0, Mg[bD[14]])("cW16ZjhrM24="), bD[9]]
        ],
        Kr = [
          [Mr, bD[150]],
          [ir, bD[143]],
          [(0, Mg[bD[14]])("bmI3ZnEy"), bD[42]]
        ],
        Zr = (0, Mg[bD[14]])("bGtxM20="),
        Xr = (0, Mg[bD[14]])("bWtxN3" + bD[129]),
        Qr = ["mk:tw", "mk:jf"],
        wr = ((...tt) => {
          tt[bD[0]] = bD[2];
          try {
            return tt[bD[131]] = bD[13], (tt[bD[131]] = St[(0, Mg[bD[14]])("V2ViU29ja2V0")]) === bD[8] || void 0 === tt[bD[131]] ? void 0 : tt[bD[131]][bD[125] + bD[126]]
          } catch {
            return bD[13]
          }
        })(),
        hr = ["send", "close", "addEventListener", "removeEventListener", bD[137] + bD[136] + bD[132]],
        Or = ["onmessage", "onopen", "onclos" + bD[45], "onerro" + bD[133]];
      let jr = bD[41];
      const Pr = (...tt) => {
          tt[bD[0]] = bD[2];
          const Bt = rt();
          Bt === bD[8] || jr || (jr = Xt((() => {
            if (wr !== bD[13] && (0, Mg.T)(Bt) !== wr) return bD[83];
            for (let tt = bD[2]; tt < hr[bD[0]]; tt++)
              if ((0, Mg[bD[109]])(Mg[bD[110]], Bt, [hr[tt]])) return bD[83];
            for (let tt = bD[2]; tt < Or[bD[0]]; tt++)
              if (Bt[Or[tt]] !== bD[8] && Bt[Or[tt]] !== bD[13]) return bD[83];
            return bD[41]
          })))
        },
        cr = (0, Mg[bD[14]])("RXZlbnQ=");
      let br = Dk[bD[134]][bD[157]],
        mr = bD[2];
      const yr = () => mr++ === bD[84] ? (mr = bD[2], Ut(bD[41]) ? Dk[bD[163]].CheckFuncHit : bD[2]) : bD[2],
        Fr = (0, Mg[bD[102]])(bD[8]),
        pr = kt[bD[0]];
      for (let Rr = bD[2]; Rr < pr; Rr++) {
        const Er = (0, Mg[bD[109]])(Mg.ib, kt, [Rr]);
        Fr[Rr] = Er >= 99 && Er <= 122 ? Er : bD[2]
      }
      const ar = (...tt) => {
          return tt[bD[0]] = bD[3], typeof tt[bD[2]] === bD[106] + bD[107] && (0, Mg[bD[109]])(Mg[bD[135]], tt[bD[1]], [(rt = tt[bD[2]], (0, Mg.o)(Mg.F, rt, []))]) !== bD[8];
          var rt
        },
        sr = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Cr = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Vr = [
          [jD["Dispat" + bD[136] + bD[132]], () => !ar(EventTarget[bD[125] + bD[126]][bD[137] + bD[136] + bD[132]], sr)],
          [jD.PerformanceNow, () => !ar(performance[bD[138]], Cr)],
          [jD.DateNow, () => !ar(Date[bD[138]], Cr)]
        ],
        Tr = (0, Mg[bD[102]])(bD[8]);
      let ur = bD[2];
      const Jr = (0, Mg[bD[102]])(bD[8]),
        Ar = {
          stackCheck: (...tt) => {
            yD(tt[bD[0]] = bD[2], tt[bD[5]] = bD[8]);
            const rt = XD((() => (tt[bD[5]] = nt(bD[83]), tt[bD[5]] !== bD[8])));
            var Bt, kt;
            return tt[bD[5]] !== bD[8] && Mt === bD[8] && (Bt = tt[bD[5]][bD[78]], kt = tt[bD[5]][bD[79]], Mt = PY(YD(Bt, kt))), rt
          },
          [bD[140] + bD[141]]: () => {
            const tt = Gt();
            if (tt === bD[3]) return bD[3];
            if (Pt[dr]) return bD[4];
            const rt = wD((() => St[xr] ? bD[20] : bD[2]));
            return rt !== bD[2] ? rt === bD[20] ? bD[20] : bD[2] : tt === QD ? bD[2] : tt === bD[23] ? bD[23] : (wt(), Bt = Function[bD[125] + bD[126]], kt = bD[148], Nt = tt => tt.writable !== bD[83], XD((() => {
              const tt = Object.getOwnPropertyDescriptor(Bt, kt);
              return void 0 !== tt && Nt(tt)
            })) ? bD[7] : bD[2]);
            var Bt, kt, Nt
          },
          indexPassReplaced: lt,
          [bD[142] + "tSubChanged"]: (...tt) => {
            if (tt[bD[0]] = bD[2], vt === et || zt) return bD[41];
            const rt = Ht();
            return rt !== et && rt !== vt
          },
          held: (...tt) => {
            yD(tt[bD[0]] = bD[2], tt[bD[139]] = pr);
            for (let rt = bD[2]; rt < Vr[bD[0]] + ur; rt++) {
              const Bt = rt < Vr[bD[0]] ? Vr[rt] : Tr[rt - Vr[bD[0]]];
              Bt[bD[2]] < tt[bD[139]] && Xt(Bt[bD[1]]) && (tt[bD[139]] = Bt[bD[2]])
            }
            return tt[bD[139]] < pr ? Fr[tt[bD[139]]] : bD[2]
          },
          od: () => Rt ? KB[bD[143]] : bD[86],
          [bD[144] + bD[145] + "Subs"]: () => {
            const tt = Yt[bD[104]].dW[bD[144] + bD[145]];
            return typeof tt === bD[146] && tt > bD[2] ? tt > bD[47] ? bD[47] : tt : bD[2]
          },
          ["getCom" + bD[166]]: (...tt) => {
            yD(tt[bD[0]] = bD[2], tt[bD[147]] = bD[13], rr = bD[2]);
            for (let Bt = bD[2]; Bt < Ft; Bt++) Yr(yt[Bt], bD[83]);
            for (let Bt = bD[2]; Bt < nr[bD[0]]; Bt++) Pt[nr[Bt][bD[2]]] && Yr(nr[Bt][bD[1]], bD[83]);
            const rt = wD((() => ZD(atob[bD[148]](), dt) ? bD[2] : bD[1]));
            rt === bD[1] && Yr(bD[104], bD[83]), wt();
            const kt = rt === QD ? QD : wD((() => {
              const tt = Object.getOwnPropertyDescriptor(window, "atob");
              return tt === bD[13] ? QD : tt[bD[149]] !== bD[13] ? bD[1] : bD[2]
            }));
            kt === bD[1] && Yr(bD[74], bD[83]);
            const St = kt === QD;
            for (let Bt = bD[2]; Bt < Ur[bD[0]] && !St; Bt++) Pt[Ur[Bt][bD[2]]] && Yr(Ur[Bt][bD[1]], bD[83]);
            const Nt = rr > Ft;
            tt[bD[4]] = bD[8], Ft === bD[2] && (st > bD[2] ? tt[bD[4]] = pt[bD[2]] : Tt ? tt[bD[4]] = "fp" : Nt || (tt[bD[4]] = Pt[Mr] ? bD[150] : Pt[ir] ? bD[143] : bD[8]));
            for (let Bt = bD[2]; Bt < fr[bD[0]] && !St; Bt++) Pt[fr[Bt][bD[2]]] && Yr(fr[Bt][bD[1]], bD[83]);
            const gt = rr,
              Lt = (0, JY[bD[45]])(),
              Yt = Lt !== bD[8] && (0, tB[bD[154]])(Lt);
            Yt && !St && Yr(Lt, bD[41]), ot && Yr("ix", bD[41]), mt && Yr("il", bD[41]);
            for (let Bt = bD[2]; Bt < st; Bt++) Yr(pt[Bt], bD[83]);
            for (let Bt = bD[2]; Bt < Kr[bD[0]]; Bt++) Pt[Kr[Bt][bD[2]]] && Yr(Kr[Bt][bD[1]], bD[83]);
            Pt[Zr] && Yr("mk:lk", bD[83]);
            const Dt = ((...tt) => {
              tt[bD[0]] = bD[1];
              for (let rt = bD[2]; rt < Qr[bD[0]]; rt++)
                if (tt[bD[2]] === Qr[rt]) return Qr[rt];
              return bD[8]
            })(Pt[Xr]);
            if (Dt !== bD[8] && Yr(Dt, bD[83]), Bt !== bD[8] && ht(Bt.emitReplaced) === bD[83] && Yr("mk:em", bD[83]), jr && Yr("3s", bD[41]), Mg.bb && Yr("3b", bD[41]), wt(), Qt && Yr("3d", bD[41]), St && Yr("3g", bD[41]), Lt === bD[8] || Yt || Yr(Lt, bD[41]), Mt !== bD[8] && Yr(Mt, bD[41]), Zt === bD[8] && Bt !== bD[8]) {
              const tt = ht(Bt[bD[140] + "mMeshHitStac" + bD[155]]);
              typeof tt === bD[75] && (Zt = LD(tt, xt, xt[bD[0]] - bD[1]))
            }
            Zt !== bD[8] && Yr(Zt, bD[41]), it === bD[8] && KB[bD[104]] !== bD[8] && yD(it = nD(KB[bD[104]]), Wt = UD(KB[bD[104]], ht((() => KB[bD[10]] === bD[8] ? bD[8] : (0, Mg[bD[152]])(KB[bD[10]]))))), it !== bD[8] && Yr(it, bD[41]), Wt !== bD[8] && Yr(Wt, bD[41]), ft === bD[8] && typeof KB[bD[151]] === bD[75] && yD(ft = WD(KB[bD[151]]), Kt = fD(KB[bD[151]], ht((() => KB[bD[153]] === bD[8] ? bD[8] : (0, Mg[bD[152]])(KB[bD[153]]))))), ft !== bD[8] && Yr(ft, bD[41]), Kt !== bD[8] && Yr(Kt, bD[41]);
            const nt = function(tt, rt) {
              if (null === tt) return null;
              let Bt = "";
              for (let kt = AY(tt, "://") + 3; kt < tt.length && "/" !== tt[kt]; kt++) Bt += tt[kt];
              return sY(Bt, rt)
            }(KB[bD[154]], KB[bD[155]]);
            if (nt !== bD[8] && Yr(nt, bD[41]), rr === bD[2]) return bD[8];
            if (tt[bD[4]] === bD[8] && tr[bD[2]] && !KY(Et[bD[2]]))
              for (let Bt = bD[1]; Bt < gt; Bt++)
                if (tr[Bt] && KY(Et[Bt])) {
                  const tt = Et[Bt];
                  for (let rt = Bt; rt > bD[2]; rt--) yD(Et[rt] = Et[rt - bD[1]], tr[rt] = tr[rt - bD[1]]);
                  yD(Et[bD[2]] = tt, tr[bD[2]] = bD[83]);
                  break
                } if (yD(tt[bD[10]] = bD[2], tt[-bD[156]] = tt[bD[4]] === bD[8] ? bD[2] : gt), tt[-bD[156]] > bD[2] && Lt !== bD[8] && Yt && !St) {
              for (let rt = tt[-bD[156]]; rt > bD[2]; rt--) yD(Et[rt] = Et[rt - bD[1]], tr[rt] = tr[rt - bD[1]]);
              yD(Et[bD[2]] = Lt, tr[bD[2]] = bD[41], tt[bD[10]] = bD[1], tt[-bD[156]]++)
            }
            if (tt[-bD[66]] = bD[2], Br++ % bD[3] === bD[1])
              for (let Bt = bD[1]; Bt < rr; Bt++) Dr(Bt) < Dr(tt[-bD[66]]) && (tt[-bD[66]] = Bt);
            const Ut = Et[tt[-bD[66]]];
            (tr[tt[-bD[66]]] ? Nr : Sr)[Ut] = kr++;
            const Xt = tt[-bD[66]] >= tt[bD[10]] && tt[-bD[66]] < tt[-bD[156]];
            if (!tr[tt[-bD[66]]] || Ut === tt[bD[4]] || tt[-bD[66]] === bD[2] && !Xt) return Ut === bD[132] ? function(tt) {
              let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof tt) return "t";
              const Bt = jY(tt, 0);
              if (null === Bt || tt.length - Bt.where > 200) return "t";
              let kt = "";
              for (let Dt = Bt.where; Dt < tt.length; Dt++) kt += tt[Dt];
              if (!XY(kt)) return "t";
              let St = 2;
              for (let Dt = 0; Dt < tt.length;) {
                const rt = QY(tt, Dt);
                St += wY(tt, Dt, rt), Dt += rt
              }
              if (St <= rt) return `t ${tt}`;
              const Nt = ZY(tt),
                gt = rt - 2 - (tt.length - Nt);
              if (gt < Bt.where) return "t";
              const Lt = hY(tt, Nt, gt);
              let Yt = "t ";
              for (let Dt = 0; Dt < Lt; Dt++) Yt += tt[Dt];
              for (let Dt = Nt; Dt < tt.length; Dt++) Yt += tt[Dt];
              return Yt
            }(Pt[Wr], 62) : Ut;
            const Ot = (tt[bD[147]] = tt[bD[4]]) !== bD[8] && void 0 !== tt[bD[147]] ? tt[bD[147]] : Et[bD[2]];
            return Ot !== gr && yD(gr = Ot, Lr = (0, Mg[bD[102]])(bD[8])), Lr[Ut] ??= (jt = Ut, `~${function(tt){return tt.length<2?tt:":"===tt[1]?tt[0]:tt[0]+tt[1]}(Ot)}~${jt}`);
            var jt
          }
        };
      let qr = Dk[bD[134]][bD[157]];
      const zr = () => br !== Dk[bD[134]][bD[157]] ? br : qr;
      let lr = bD[2],
        or = bD[3],
        er = bD[2],
        Hr = bD[2];
      return {
        checks: Ar,
        checkEvent: (...tt) => {
          tt[bD[0]] = bD[1];
          try {
            const rt = St[cr];
            if (typeof rt === bD[106] + bD[107] && !(tt[bD[2]] instanceof rt) && !(0, Mg.K)(tt[bD[2]])) return br = Dk[bD[134]].NotEvent, bD[2];
            if (tt[bD[2]].isTrusted === bD[41]) return bD[2];
            let Bt = bD[2];
            for (const kt in tt[bD[2]]) Bt++;
            return Bt < bD[11] ? (br = Dk[bD[134]]["FewPropertie" + bD[108]], bD[2]) : yr()
          } catch {}
          return bD[2]
        },
        checkPadCall: () => {
          try {
            return yr()
          } catch {
            return bD[2]
          }
        },
        usedProp: zr,
        watchHeld: (...tt) => {
          yD(tt[bD[0]] = bD[3], tt[-bD[161]] = bD[13]);
          const rt = Ot((() => {
              tt[-bD[161]] = tt[bD[1]]()
            })),
            Bt = tt[bD[2]] in Jr ? Jr[tt[bD[2]]] : Jr[tt[bD[2]]] = ur++;
          Tr[Bt] = [tt[bD[2]], () => !rt || tt[bD[1]]() !== tt[-bD[161]]]
        },
        kn: (...tt) => {
          tt[bD[0]] = bD[2];
          const rt = lt();
          return ((...tt) => {
            if (yD(tt[bD[0]] = bD[1], tt[-bD[159]] = bD[13], tt[bD[42]] = bD[13]), Bt !== bD[8]) {
              const rt = ht(Bt.eD),
                kt = "v3" === rt ? bD[4] : "v5" === rt ? bD[84] : "v6" === rt ? bD[23] : bD[3];
              kt !== bD[3] && (or = kt);
              const St = ht(Bt["inbuil" + bD[164] + bD[165]]);
              typeof St === bD[146] && St >= bD[2] && St <= bD[158] && (St | bD[2]) === St && (er = St), yD(tt[-bD[159]] = ht(Bt.reflectApplyHit), tt[bD[42]] = ht(Bt.definerHit))
            }
            const rt = tt[bD[2]] ? bD[38] : "11" === tt[bD[42]] ? bD[158] : "13" === tt[bD[42]] ? bD[160] : tt[-bD[159]] !== bD[13] && tt[-bD[159]] !== bD[8] ? bD[3] : "10" === tt[bD[42]] ? bD[11] : "12" === tt[bD[42]] ? bD[24] : bD[2];
            rt !== bD[2] && (Hr = rt)
          })(rt), lr++ % 10 === bD[2] && (Pr(), XD((() => !ZD(St[Nt][bD[148]][bD[148]](), dt))) && (qr = qr === Dk[bD[134]][bD[162]] ? Dk[bD[134]][bD[162]] : Dk[bD[134]].Fr), XD((() => !ZD(St[Nt][bD[148]](), dt))) && (qr = Dk[bD[134]][bD[162]])), {
            flags: rt ? Dk[bD[163]].Butto : bD[2],
            values: [
              [Dk[bD[102]].PhysicsVersion, or],
              [Dk[bD[102]]["Inbuil" + bD[164] + bD[165]], er],
              [Dk[bD[102]]["AltCom" + bD[166]], Hr],
              [Dk[bD[102]]["ProbeUsedPro" + bD[151]], zr()]
            ]
          }
        }
      }
    };
    const FD = "[bloxd-wasm-client]";
    (0, Bk.G)(LL.M), (0, jB.F)(Bk.s);
    const pD = "bloxdWasmDownloadFailed",
      aD = hk.e,
      sD = "boot",
      CD = "playSources",
      VD = "wasmBuild",
      TD = "bloxd-wasm-playable-legacy",
      uD = 1048576,
      JD = 8 * uD,
      AD = 1006,
      qD = 1e3,
      zD = "You lost connection to the server.",
      lD = "general:lostConnection",
      oD = 1048576,
      eD = 5e3,
      HD = 100,
      vD = [2e3, 1e4, 3e4],
      ID = 3e4,
      GD = 1500;
    let RD = null,
      ED = null,
      td = !1,
      rd = !1,
      Bd = !1,
      kd = null,
      Sd = null,
      Nd = null,
      gd = null,
      Ld = null,
      Yd = null,
      Dd = null;
    const dd = new class {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = tt, this.soundOn = rt, this.now = Bt, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(tt) {
        var rt;
        this.stopped || (null === (rt = this.player) || void 0 === rt || rt.preload(tt))
      }
      endSession() {
        var tt, rt;
        null === (tt = this.player) || void 0 === tt || tt.liftMuffle(), null === (rt = this.player) || void 0 === rt || rt.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var tt;
        null === (tt = this.player) || void 0 === tt || tt.freeSoundsAfterGame()
      }
      load(tt) {
        if (null !== this.player || this.stopped) return;
        this.player = tt, tt.setMaster(this.master, this.soundOn);
        const rt = this.now(),
          Bt = this.local;
        this.local = [];
        for (const St of Bt)
          if (!(St.stopped || !St.loop && rt - St.at >= 300)) try {
            this.start(St, tt, rt)
          } catch (kt) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", kt)
          }
      }
      start(tt, rt, Bt) {
        const {
          name: kt,
          pos: St,
          ear: Nt,
          maxHearDist: gt,
          refDistance: Lt,
          loop: Yt,
          fade: Dt
        } = tt, dt = rt.playGame(kt, Nk(tt, Bt), St, Nt, gt, Lt, Yt);
        if (tt.sound = dt, 1 !== tt.rate && dt.rate(tt.rate), null !== tt.panner && dt.setPannerAttr(tt.panner), null !== tt.moved && dt.setPosition(tt.moved), null !== tt.muffle && dt.setMuffle(tt.muffle), null !== Dt && Bt - Dt.at < Dt.ms) {
          const rt = Sk(this.master);
          rt > 0 ? dt.fade(0, tt.volume * rt, Dt.at + Dt.ms - Bt) : dt.setRelativeVolume(tt.volume)
        }
      }
      onAudioEvent(tt, rt, Bt, kt) {
        var St, Nt;
        return null === (St = null === (Nt = this.player) || void 0 === Nt ? void 0 : Nt.onAudioEvent(tt, rt, Bt, kt)) || void 0 === St || St
      }
      applyListener(tt) {
        var rt;
        null === (rt = this.player) || void 0 === rt || rt.applyListener(tt)
      }
      playGame(tt, rt, Bt, kt, St, Nt, gt) {
        if (this.stopped) return kk.d;
        if (this.player) return this.player.playGame(tt, rt, Bt, kt, St, Nt, gt);
        const Lt = this.now();
        this.local = this.local.filter((tt => !tt.stopped && (tt.loop || Lt - tt.at < 300)));
        const Yt = {
          name: tt,
          volume: Sk(rt),
          fade: null,
          pos: Bt && [Bt[0], Bt[1], Bt[2]],
          ear: kt && [kt[0], kt[1], kt[2]],
          maxHearDist: St,
          refDistance: Nt,
          loop: gt,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Lt,
          stopped: !1,
          sound: null
        };
        this.local.push(Yt);
        const Dt = {
          stop: () => {
            var tt;
            return Yt.stopped = !0, null === (tt = Yt.sound) || void 0 === tt || tt.stop(), Dt
          },
          fade: (tt, rt, Bt) => {
            if (Yt.sound) return Yt.sound.fade(tt, rt, Bt), Dt;
            const kt = Sk(this.master),
              St = Sk(kt > 0 ? rt / kt : rt > 0 ? Yt.volume : 0),
              Nt = this.now(),
              gt = Nk(Yt, Nt);
            return Yt.volume = St, Yt.fade = Bt > 0 && gt !== St ? {
              from: gt,
              at: Nt,
              ms: Bt
            } : null, Dt
          },
          rate: tt => (Yt.sound ? Yt.sound.rate(tt) : Yt.rate = tt, Dt),
          getVolume: () => Yt.sound ? Yt.sound.getVolume() : Yt.volume * Sk(this.master),
          getRelativeVolume: () => Yt.sound ? Yt.sound.getRelativeVolume() : Yt.volume,
          setRelativeVolume: tt => (Yt.sound ? Yt.sound.setRelativeVolume(tt) : (Yt.volume = Sk(tt), Yt.fade = null), Dt),
          setPannerAttr: tt => (Yt.sound ? Yt.sound.setPannerAttr(tt) : Yt.panner = {
            ...tt
          }, Dt),
          setPosition: tt => (Yt.sound ? Yt.sound.setPosition(tt) : Yt.moved = [tt[0], tt[1], tt[2]], Dt),
          setMuffle: tt => (Yt.sound ? Yt.sound.setMuffle(tt) : Yt.muffle = tt, Dt)
        };
        return Dt
      }
      setMaster(tt, rt) {
        var Bt;
        this.master = tt, this.soundOn = rt, null === (Bt = this.player) || void 0 === Bt || Bt.setMaster(tt, rt)
      }
      stop() {
        var tt;
        this.stopped = !0, null === (tt = this.player) || void 0 === tt || tt.stopAll();
        for (const rt of this.local) rt.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, ZB.c)(), !0);
    let xd = {
        wasm: "unknown",
        client: String(or.d)
      },
      nd = null,
      Ud = !1,
      Md = () => {};

    function Wd() {
      return new Promise((tt => {
        Md = rt => {
          Ud = !0, tt(rt)
        }
      }))
    }
    let fd = Wd(),
      Kd = () => {};
    const Zd = new Promise((tt => {
      Kd = tt
    }));
    let Xd, Qd = null,
      wd = null,
      hd = null,
      Od = null;
    const jd = function(tt) {
      let {
        load: rt,
        coreReady: Bt,
        prestartWorldgen: kt,
        markLoaded: St
      } = tt;
      const Nt = new Set,
        gt = function(tt, Bt) {
          let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return rt(tt).then((() => {
            kt() && St({
              atMs: performance.now(),
              by: Bt
            })
          }))
        };
      return {
        ahead: (tt, rt) => {
          const St = gt(tt, "ahead", rt);
          Nt.add(St), St.catch((() => {})).finally((() => {
            Nt.delete(St)
          })), Bt().then((Bt => {
            null !== Bt && rt() && kt(tt)
          }))
        },
        forJoin: tt => {
          const rt = gt(tt, "join");
          return 0 === Nt.size ? rt : rt.catch((() => gt(tt, "join")))
        }
      }
    }({
      load: tt => (0, rr.x)(dd, tt),
      coreReady: () => fd,
      prestartWorldgen: Pd,
      markLoaded: it.s
    });

    function Pd(tt) {
      var rt;
      (function(tt) {
        const rt = (0, Kk.Ab)(tt);
        return "greenville" === rt ? !(0, Kk.ub)(tt) : "classic" !== rt ? YY.has(rt) : !(0, er.j)(tt) && !DY.has((0, Kk.ub)(tt))
      })(tt) && (null === (rt = hd) || void 0 === rt || rt.prestart())
    }
    let cd = null,
      bd = null,
      md = null,
      yd = null,
      Fd = null,
      pd = null,
      sd = null,
      Cd = null,
      Vd = null,
      Td = null,
      ud = null,
      Jd = null,
      Ad = null,
      qd = null,
      zd = null,
      ld = !1,
      od = null,
      ed = null;
    async function Hd() {
      const tt = ed;
      if (null !== tt) try {
        var rt, Bt;
        await tt.ensure(null !== (rt = null === (Bt = od) || void 0 === Bt ? void 0 : Bt.joinedGlLook()) && void 0 !== rt ? rt : "classic")
      } catch (kt) {
        throw new rr.e(kt)
      }
    }
    const vd = new Set,
      Id = new Set;

    function Gd(tt) {
      if (!vd.has(tt)) {
        vd.add(tt);
        for (const Bt of Id) try {
          Bt(tt)
        } catch (rt) {
          console.error(`${FD} a startup listener threw`, rt)
        }
      }
    }

    function Rd(tt) {
      ld = !0, tt.isStopped || Gd("texturesIn")
    }
    let Ed = 1,
      tx = -1 / 0;
    const rx = 1 << 25;
    let Bx = -1 / 0,
      kx = -1 / 0,
      Sx = -1 / 0,
      Nx = -1 / 0,
      gx = null,
      Lx = !1,
      Yx = null,
      Dx = !1,
      dx = !1,
      xx = 0,
      nx = 0,
      Ux = null,
      Mx = !1;
    const ix = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let Wx = 0,
      fx = 0,
      Kx = null,
      Zx = null,
      Xx = null,
      Qx = null;
    const wx = new WeakMap;
    let hx = null,
      Ox = null,
      jx = !1,
      Px = null,
      cx = null,
      bx = null,
      mx = () => {},
      yx = null,
      Fx = null,
      px = null,
      ax = 0;
    const sx = new Set;
    let Cx = 0,
      Vx = 0,
      Tx = 0,
      ux = null,
      Jx = null,
      Ax = null,
      qx = null,
      zx = -1 / 0,
      lx = -1 / 0,
      ox = null;
    const ex = new Set;
    let Hx = !1,
      vx = null;
    const Ix = new Map,
      Gx = new Set;
    let Rx = !1,
      Ex = null;
    const tn = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      rn = new class {
        constructor(tt) {
          this.lx = tt, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(tt, rt) {
          var Bt;
          this.joinedAtMs = tt, this.packSinceMs = rt ? null !== (Bt = this.packSinceMs) && void 0 !== Bt ? Bt : tt : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(tt) {
          this.lostAtMs = tt, this.marksPassed = Fk.length
        }
        read(tt, rt, Bt, kt, St) {
          if (null !== this.lostAtMs) {
            if (null === kt || kt <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (tt <= 0) return null;
          if (this.last = {
              bytes: tt,
              atMs: Bt,
              sunShadows: rt
            }, this.peakBytes = Math.max(this.peakBytes, tt), null === this.joinedAtMs || null === kt || Bt - kt > 5e3) return null;
          const Nt = Ck(sk(this.joinedAtMs, Bt));
          if (Nt <= this.marksPassed) return null;
          this.marksPassed = Nt;
          const gt = St();
          return null !== gt && function(tt, rt) {
            let {
              backend: Bt,
              device: kt
            } = tt;
            return "not_ios" !== kt && rt < 1 / ("rust_webgpu" === Bt ? pk : ak)
          }(gt, this.lx) ? {
            mib: uk(tt),
            state: this.state(gt, Bt, Tk)
          } : null
        }
        lossContext(tt, rt) {
          const {
            last: Bt
          } = this;
          return {
            lossMemory: null === Bt ? "none" : `${uk(Bt.bytes)}:${uk(this.peakBytes)}:${Math.max(0,Math.round(rt-Bt.atMs))}`,
            ...null === tt ? {} : {
              lossPlay: this.state(tt, rt)
            }
          }
        }
        state(tt, rt) {
          var Bt, kt;
          let {
            backend: St,
            device: Nt,
            reach: gt,
            pixelN: Lt,
            pixels: Yt,
            samples: Dt
          } = tt, dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vk;
          const xt = tt => null === tt ? "none" : String(Math.min(ft.X, dt(sk(tt, rt)))),
            nt = null === gt ? "pack_off" : "pack_on",
            Ut = null !== (Bt = null === (kt = this.last) || void 0 === kt ? void 0 : kt.sunShadows) && void 0 !== Bt ? Bt : null,
            Mt = null === Ut ? "sun_na" : Ut ? "sun_on" : "sun_off";
          return `${St}:${nt}:${[(0,yk.i)(gt),Mt,Nt,Math.min(99,(0,bk.B)(Lt)),Math.min(99.9,Yt/1e6).toFixed(1),Dt,xt(this.joinedAtMs),xt(null===gt?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let Bn = null,
      kn = null,
      Sn = !1,
      Nn = tt => (tt[0] !== FL.e.Board && tt[0] !== FL.e.Leaderboard || (Sn = !0), [0, 0]),
      gn = () => {},
      Ln = () => {},
      Yn = null,
      Dn = null;
    const dn = new class {
      constructor(tt) {
        this.reached = tt, this.next = 1
      }
      observe(tt) {
        if (!(tt < this.next)) {
          for (; this.next <= tt;) this.next *= 2;
          this.reached(tt)
        }
      }
    }((tt => {
      console.warn(`${FD} chunk cancels from the server this session: ${tt}`)
    }));
    let xn = 1,
      nn = null,
      Un = null,
      Mn = null,
      Wn = null,
      fn = null,
      Kn = null,
      Zn = null,
      Xn = null,
      Qn = null,
      wn = !1,
      hn = !1,
      On = 0;
    const jn = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(tt, rt) {
        let {
          activated: Bt,
          joining: kt,
          joined: St
        } = rt;
        if (null !== Bt && Bt !== this.join && (this.join = Bt, this.marked = 0), null === this.join || (null === kt ? !St : kt !== this.join)) return 0;
        const Nt = tt & VS & ~this.marked;
        return this.marked |= Nt, Nt
      }
    };
    let Pn = null,
      cn = !1,
      bn = null,
      mn = null,
      yn = null;
    const Fn = new sS.e(new Ak.e),
      pn = new CS.d(new Ak.e, {
        request: tt => requestAnimationFrame(tt),
        cancel: tt => {
          cancelAnimationFrame(tt)
        }
      }, (() => {
        sn && (document.removeEventListener("visibilitychange", Li), window.removeEventListener("pagehide", Yi))
      }));
    let an = !1,
      sn = !1,
      Cn = "",
      Vn = null;
    const Tn = new class {
      constructor(tt) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !tt
      }
      get watching() {
        return null !== this.game
      }
      joined(tt) {
        this.firstSeen ? tt !== this.game && (this.game = null) : null !== tt && (this.firstSeen = !0, this.game = tt)
      }
      frame(tt, rt) {
        const Bt = this.game;
        return null === Bt ? null : tt === Bt ? (this.game = null, null) : function(tt) {
          const rt = dk.lb.PlayerBound | dk.pb.PlayerChunk;
          return (tt & rt) === rt
        }(rt) ? (this.game = null, Bt) : null
      }
    }(TS.l);
    let un = null,
      Jn = !1,
      An = !1;
    const qn = new class {
        constructor(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vB.h;
          this.Fx = tt, this.hidden = rt, this.countdown = null, this.stuckJoins = 0, this.AS = null, this.restoringShown = !1, this.published = null
        }
        join(tt) {
          this.end(), this.countdown = new vB.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !tt()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var tt;
          null === (tt = this.countdown) || void 0 === tt || tt.stop(), this.countdown = null, this.show(null)
        }
        restoring(tt) {
          this.restoringShown = tt, this.show(this.AS)
        }
        show(tt) {
          this.AS = tt;
          const rt = this.restoringShown ? null : tt;
          rt !== this.published && (this.published = rt, this.Fx(rt))
        }
      }((tt => {
        Yt.g.Fx(it.f, tt)
      })),
      zn = new class {
        constructor(tt) {
          this.Fx = tt, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(tt, rt) {
          this.watched.has(tt) || (this.watched.add(tt), tt.addEventListener("webglcontextlost", (() => {
            rt() && this.deviceLost()
          })), tt.addEventListener("webglcontextrestored", (() => {
            rt() && (this.lossPending = !1)
          })))
        }
        frame(tt, rt, Bt) {
          (0, PB.d)(tt) && (this.lossPending = !1);
          const kt = Bt - this.lastFrameMs;
          this.lastFrameMs = Bt, this.lossPending && rt && (0, PB.h)(tt) ? (null === this.undrawnSinceMs || kt > 1e3) && (this.undrawnSinceMs = Bt) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Bt - this.undrawnSinceMs >= 2e3)
        }
        hold(tt) {
          this.held = tt, this.show(tt || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(tt) {
          tt !== this.shown && (this.shown = tt, this.Fx(tt))
        }
      }((tt => {
        Yt.g.Fx(it.m, tt), qn.restoring(tt)
      })),
      en = new class {
        constructor(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = tt, this.now = rt, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(tt, rt) {
          this.watched.has(tt) || (this.watched.add(tt), tt.addEventListener("webglcontextlost", (() => {
            rt() && this.contextLost()
          })), tt.addEventListener("webglcontextrestored", (() => {
            rt() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(tt, rt) {
          (0, PB.h)(tt) && rt && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(tt) {
          const rt = this.lastRestore;
          return null !== rt && tt - rt.atMs < 3e4 ? rt : null
        }
        contextRestored() {
          const tt = this.take();
          if (null === tt) this.lastRestore = null;
          else {
            var rt, Bt;
            const kt = this.unheldRestore(tt.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (rt = null === kt || void 0 === kt ? void 0 : kt.firstLostAtMs) && void 0 !== rt ? rt : tt.lostAtMs,
              asked: null !== (Bt = null === kt || void 0 === kt ? void 0 : kt.asked) && void 0 !== Bt && Bt || tt.asked
            };
            const St = tt.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${St}_${tt.delay}`, `WebGL2 context restored (${St}, wasm${(0,mB.f)()})`)
          }
        }
        gaveUp() {
          const tt = this.take();
          if (null !== tt) {
            var rt;
            const Bt = this.unheldRestore(tt.lostAtMs),
              kt = null === Bt ? tt.delay : (0, bB.n)(this.now() - Bt.firstLostAtMs),
              St = tt.asked || null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.asked) && void 0 !== rt && rt ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${St}_${kt}`, `WebGL2 context not restored: rejoining (wasm${(0,mB.f)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const tt = this.lostAtMs;
          return null === tt ? null : (this.lostAtMs = null, {
            lostAtMs: tt,
            delay: (0, bB.n)(this.now() - tt),
            asked: this.asked
          })
        }
      }(xS.reportRenderRecovery),
      Hn = new class {
        constructor(tt) {
          var rt, Bt, kt, St;
          this.deps = tt, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (rt = tt.storage) && void 0 !== rt ? rt : ot.m, this.now = null !== (Bt = tt.now) && void 0 !== Bt ? Bt : performance.now.bind(performance), this.wallNow = null !== (kt = tt.wallNow) && void 0 !== kt ? kt : Date.now, this.setTimer = null !== (St = tt.setTimer) && void 0 !== St ? St : (tt, rt) => {
            setTimeout(tt, rt)
          }
        }
        watch(tt, rt) {
          this.watched.has(tt) || (this.watched.add(tt), tt.addEventListener("webglcontextlost", (() => {
            rt() && this.lost()
          })), tt.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const tt = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = tt, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = tt, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const tt = this.now(),
            rt = ++this.generation;
          this.setTimer((() => {
            rt === this.generation && this.end("restored", tt)
          }), 3e4)
        }
        reload(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (rt ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void tt();
          this.heldReload = tt, this.deps.hold(!0);
          const Bt = ++this.generation,
            kt = () => this.lastLostAtMs + wB.d + 5e3,
            St = () => {
              this.setTimer(Nt, Math.max(0, Math.min(5e3, kt() - this.now())))
            },
            Nt = () => {
              Bt === this.generation && (this.deps.probe() ? this.release("cleared_reload", tt) : this.now() >= kt() ? this.release("gave_up", tt) : St())
            };
          St()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const rt = (0, sB.e)(this.storage);
          null !== rt && this.writeMarker(tt ? {
            lostAt: rt.lostAt
          } : {
            ...rt,
            leftAt: this.wallNow()
          })
        }
        release(tt, rt) {
          this.end(tt), rt()
        }
        end(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Bt = this.firstLostAtMs;
          if (this.clear(), null !== Bt) {
            const {
              code: kt,
              message: St
            } = (0, sB.j)(tt, rt - Bt);
            this.deps.report(kt, St)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(sB.b)
        }
        writeMarker(tt) {
          this.storage.setItem(sB.b, tt)
        }
      }({
        report: xS.reportRenderRecovery,
        probe: () => CB("rust_webgl1" === (0, LL.M)()),
        hold: tt => {
          zn.hold(tt)
        }
      });
    let vn = !1,
      In = !0,
      Gn = null,
      Rn = null,
      En = 0,
      tU = !1,
      rU = !1,
      BU = null,
      kU = null,
      SU = null,
      NU = !1,
      gU = null,
      LU = 0;

    function YU() {
      if (null === nn) return null;
      const {
        canvas: tt,
        element: rt,
        backend: Bt
      } = nn, kt = {
        canvas: rt,
        renderer: rk.c[Bt]
      };
      return tt === rt ? kt : {
        ...kt,
        contextEvents: tt,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: tt
      }
    }

    function DU() {
      return Nd ??= Promise.all([Bt.e(224), Bt.e(105), Bt.e(121), Bt.e(303), Bt.e(288), Bt.e(206), Bt.e(123), Bt.e(311), Bt.e(307), Bt.e(112), Bt.e(287), Bt.e(59), Bt.e(203), Bt.e(346), Bt.e(306), Bt.e(84)]).then((() => Bt(54549))).then((tt => (Sd = tt, Object.assign(globalThis, {
        bloxdPreviewPage: tt.pagePreviews()
      }), tt)), (tt => {
        throw Nd = null, tt
      })), Nd
    }

    function dU() {
      return kd ??= Bt.e(82).then((() => Bt(55376))).catch((tt => {
        throw kd = null, new rr.e(tt)
      })), kd
    }
    class xU {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(tt) {
        return null !== this.host ? tt(this.host) : DU().then((rt => (this.host ??= new rt.WasmPreviewHost(rt.pagePreviews()), tt(this.host))))
      }
      openMob(tt) {
        return this.open((rt => rt.openMob(tt)))
      }
      openPet(tt) {
        return this.open((rt => rt.openPet(tt)))
      }
      openMobLineup(tt) {
        return this.open((rt => rt.openMobLineup(tt)))
      }
      openCharacter(tt, rt) {
        return this.open((Bt => Bt.openCharacter(tt, rt)))
      }
    }

    function nU() {
      Bd || (Bd = !0, Ig.i.setHost(new xU), (0, iS.q)(), zg.e.setFollower(bM), Object.assign(globalThis, {
        bloxdPreviews: Ig.i
      }))
    }

    function UU() {
      DU().then((tt => {
        tt.pagePreviews().prefetch()
      }), (() => {}))
    }

    function MU() {
      let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (rd) return;
      rd = !0, vn = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), In = !vn, console.info(`${FD} starting`), vn && !(0, qk.d)(window.location.pathname) || Ni(), td || (td = !0, (0, it.Bb)(new RB(AU, IU, YU)), (0, Ut.n)(new EB), (0, it.yb)(new tk((() => performance.now() - tx))), (0, it.ob)()), vn && Yt.g.subscribe("appManagerUpdated|gameState", JU), nU(), (0, xS.setCrashScreen)(ji), (0, Fg.l)(), (0, KB.l)();
      let rt = null;
      try {
        rt = cD("ardn29y3dal", (() => {
          var tt, rt;
          return null !== (tt = null === (rt = Qd) || void 0 === rt ? void 0 : rt.ws) && void 0 !== tt ? tt : null
        }), tt, "tpzdgxcoul")
      } catch (kt) {
        console.error(`${FD} probes`, kt)
      }
      const Bt = function() {
        const tt = (0, xg.k)(),
          rt = (0, xg.g)();
        let Bt = !1;
        return kt => {
          tt && !Bt && (Bt = !0, (0, xS.reportStaleBuildReload)(tt, rt, kt))
        }
      }();
      yM(), vn || function() {
        const tt = function(tt) {
          var rt;
          const Bt = new URLSearchParams(tt),
            kt = Bt.get("game");
          return kt ? {
            game: kt,
            lobby: null !== (rt = Bt.get("lobby")) && void 0 !== rt ? rt : null
          } : null
        }(window.location.search);
        if (tt) return (0, er.j)(tt.game) && yM().request(), void KU(tt.game, tt.lobby);
        const rt = new URLSearchParams(window.location.search).get("ws");
        if (!rt) return;
        fd.then((tt => {
          tt && async function(tt, rt) {
            try {
              await (0, rr.p)(tt), Px = rM(new WebSocket(rt)), null !== Px && lg.e.setGame(null), WU()
            } catch (kt) {
              console.error(`${FD} ?ws=${rt} did not attach`, kt)
            }
          }(tt, rt)
        }))
      }(), BU = rt, iU(rt, Bt)
    }

    function iU(tt, rt) {
      (async function(tt) {
        var rt, kt, St, Nt, gt, Lt;
        LU > 0 && (mt = LU, yt = performance.now(), ht = null, Ot = null, Pt = "previews", ct = null, bt = !1, (0, xS.setCrashCoreRecycles)(LU));
        if ("undefined" === typeof WebAssembly) return WM("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Dt = (0, LL.fb)();
        let dt = await (0, LL.ab)();
        if (KM(dt) && (0, NB.f)(ZM, Date.now(), NB.e)) {
          const tt = XM(dt, Dt),
            rt = await async function(tt) {
              let {
                decline: rt,
                detail: Bt,
                details: kt
              } = tt;
              console.warn(`${FD} ${Bt}: waiting for a WebGL context`);
              const St = performance.now(),
                Nt = await xL({
                  sleep: (tt, rt) => (0, iB.d)(tt, rt).catch((() => {})),
                  repick: async () => {
                    const tt = await (0, LL.hb)();
                    return KM(tt) ? null : {
                      iM: tt
                    }
                  },
                  showScreen: (tt, Bt) => {
                    const kt = (0, Cr.f)("blockedAfterLoss" === rt ? "graphicsLost" : "noContext", (0, nL.d)(), Bt);
                    return (0, xS.reportNoGraphicsScreen)(kt, "waiting"), zr({
                      ...kt,
                      cancel: vn ? kt.cancel : null
                    }, tt)
                  }
                }),
                gt = String(Math.round(performance.now() - St));
              if (null === Nt.picked) {
                const tt = Nt.gaveUp ? "waited" : "left";
                return (0, xS.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Nt.tries,
                  detail: `${Bt}; ${tt}`,
                  details: {
                    ...kt,
                    waitedMs: gt
                  }
                }), Nt.gaveUp ? {
                  gaveUp: !0
                } : ((0, wr.e)("/"), null)
              }
              const {
                iM: Lt
              } = Nt.picked;
              if (!(0, hk.H)(Lt)) {
                var Yt;
                const tt = null !== (Yt = null === Lt || void 0 === Lt ? void 0 : Lt.backend) && void 0 !== Yt ? Yt : "none";
                (0, xS.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Nt.tries,
                  detail: Bt,
                  details: {
                    ...kt,
                    backend: tt,
                    waitedMs: gt
                  }
                }), null !== Lt && (0, LL.db)(Lt.backend)
              }
              return Nt.picked
            }(tt);
          if (null === rt) return null;
          if ("gaveUp" in rt) return (0, xS.setCrashBackend)("unsupported"), WM("browser", tt.decline, tt.detail, {
            ...tt.details,
            afterWait: "true"
          }, !0), null;
          dt = rt.iM
        }
        const xt = await async function(tt, rt) {
          const Bt = (0, hk.H)(tt) ? XM(tt, rt) : null;
          if (null === Bt || void 0 === Bt || !Bt.retries) return tt;
          console.warn(`${FD} ${Bt.detail}: picking again in ${fM} ms`), await new Promise((tt => {
            setTimeout(tt, fM)
          }));
          const kt = await (0, LL.hb)();
          if (!(0, hk.H)(kt)) {
            var St;
            (0, xS.reportNoBackendRetry)("reprobed", Bt.decline, Bt.detail, {
              ...Bt.details,
              backend: null !== (St = null === kt || void 0 === kt ? void 0 : kt.backend) && void 0 !== St ? St : "none"
            }), null !== kt && (0, LL.db)(kt.backend)
          }
          return kt
        }(dt, Dt);
        if ((0, xS.setCrashBackend)((0, hk.H)(xt) ? "unsupported" : null !== (rt = null === xt || void 0 === xt ? void 0 : xt.backend) && void 0 !== rt ? rt : "none"), (0, hk.H)(xt)) return function(tt) {
          let {
            decline: rt,
            detail: Bt,
            details: kt,
            retries: St
          } = tt;
          if (St && (0, SB.k)()) return (0, xS.reportNoBackendRetry)("reload", rt, Bt, kt), void hM(`${Bt}, again after ${fM} ms`);
          WM("browser", rt, Bt, St ? {
            ...kt,
            afterReload: String(SB.q)
          } : kt)
        }(XM(xt, Dt)), null;
        if ((0, UN.p)("render")) try {
          const {
            startRenderDebug: tt
          } = await Promise.all([Bt.e(105), Bt.e(66)]).then((() => Bt(7786)));
          tt(xt)
        } catch (Jr) {
          console.warn("The render debug topic didn't load", Jr)
        }
        if ((0, UN.p)("renderlite")) try {
          const {
            startRenderLite: tt
          } = await Promise.all([Bt.e(344), Bt.e(67)]).then((() => Bt(55388)));
          Wn = tt(xt)
        } catch (Jr) {
          console.warn("The renderlite debug topic didn't load", Jr)
        }
        if ((0, UN.p)("stall")) try {
          const {
            startStallDebug: tt
          } = await Bt.e(76).then((() => Bt(55401)));
          fn = tt()
        } catch (Jr) {
          console.warn("The stall debug topic didn't load", Jr)
        }
        if ((0, UN.p)("spawn")) try {
          const {
            SpawnDebug: tt
          } = await Bt.e(75).then((() => Bt(55404)));
          Kn = new tt({
            position: tt => {
              const rt = (0, rr.l)();
              return !(null === rt || void 0 === rt || !rt.isCoreRunning) && rt.api.readPosition(rt.api.localId, tt)
            },
            chunkLoaded: (tt, rt, Bt) => {
              var kt, St;
              return null !== (kt = null === (St = (0, rr.l)()) || void 0 === St ? void 0 : St.chunks.isLoaded(tt, rt, Bt)) && void 0 !== kt && kt
            }
          })
        } catch (Jr) {
          console.warn("The spawn debug topic didn't load", Jr)
        }
        if ((0, UN.p)("playercount")) try {
          const {
            startPlayerCountDebug: tt
          } = await Promise.all([Bt.e(345), Bt.e(65)]).then((() => Bt(55411)));
          tt()
        } catch (Jr) {
          console.warn("The playercount debug topic didn't load", Jr)
        }
        if ((0, UN.p)("renderprobe")) try {
          const {
            startRenderProbe: tt
          } = await Bt.e(68).then((() => Bt(55418)));
          tt(xt)
        } catch (Jr) {
          console.warn("The renderprobe debug topic didn't load", Jr)
        }
        if ("webgl" === (null === xt || void 0 === xt ? void 0 : xt.backend) && vn && "address" !== SB.m.reason) {
          const tt = (0, Yg.e)(xt);
          null !== tt && (0, gB.l)(tt)
        }
        const nt = null !== (kt = null === xt || void 0 === xt ? void 0 : xt.backend) && void 0 !== kt ? kt : null;
        tn.adapter = null !== (St = null === xt || void 0 === xt ? void 0 : xt.adapter) && void 0 !== St ? St : null, tn.boundAtMs = null, gx = null, tn.indirectHangs = null, tn.restoresSkipped = null;
        const Ut = !(0, hk.Hb)();
        Bn = tt => {
          qM(tt, Dk.ad.WEBGPU, pB.c.losses, Dk.ad.LOST, Ut, nt)
        }, null === xt || (0, hk.R)(xt.reason) || console.info(`${FD} drawing with ${xt.backend}: ${xt.reason}`);
        const Mt = (0, LL.J)();
        pt("previews"), Kd(!0), (0, rr.D)((tt => {
          try {
            null !== nt && (Yn = tt.startSkyFeed, PM(), function(tt) {
              var rt, Bt;
              Nn = tt.rasterText, bx = tt.setTextLocalPlayer, mx = tt.reloadTextImages, tt.setTextLocalPlayer(null !== (rt = null === (Bt = cx) || void 0 === Bt ? void 0 : Bt.info.playerDbId) && void 0 !== rt ? rt : null), gn = tt.drainTextRerasters, Ln = tt.loadTextIcons, tt.warmText((() => wn)), tt.textChanged(Sn), wn && setTimeout(Ln, 0)
            }(tt), Dn = tt.startShellAnalytics, VM())
          } finally {
            rU || (Zn = tt.followMenuPrefs({
              setSoundPrefs: RU,
              setEnvPrefs: EU,
              setUiPrefs: GU,
              setLookPrefs: tM
            }), Xn = tt.watchTouchWalkKeys(rr.l))
          }
        })), (0, rr.t)(dd).catch((tt => {
          console.warn(`${FD} the game code did not load: a join asks again`, tt)
        }));
        const Wt = (0, LL.p)(xt);
        Wt.catch((() => {}));
        const ft = "webgl" === nt ? (0, jL.g)() : null;
        null !== ft && (0, jL.b)(ft).catch((tt => {
          console.warn(`${FD} WebGL2's ${ft} look did not download: a join asks again`, tt)
        }));
        let Kt, Zt;
        const Xt = (0, OS.c)();
        "loading" === (0, vr.v)() && (Ct(), pt("load"));
        try {
          const tt = null === nt ? null : await (await DU()).pagePreviews().beginSession();
          Kt = function(tt) {
              const rt = null !== tt && void 0 !== tt ? tt : document.createElement("canvas");
              rt.id = "wasm-game-canvas", (0, KL.q)();
              const Bt = (0, GB.h)(),
                kt = (0, GB.j)(Bt);
              rt.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, bk.f)(rt, kt), (0, GB.d)(rt, Bt), rt.width = kt.bufferWidth, rt.height = kt.bufferHeight;
              const St = document.createElement("div");
              return St.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", St.append(rt), qU(St, In), Gn = St, document.body.append(St), rt
            }(tt), Zt = ON(Kt, Xt, "webgl" === nt, null === tt && null === (0, LL.T)()), Rn = {
              surface: Zt,
              backend: nt
            }, en.watch(Zt, Ki), Hn.watch(Zt, Ki),
            function(tt) {
              if (Fi.has(tt)) return;
              Fi.add(tt), tt.addEventListener("webglcontextlost", (() => {
                var rt;
                if (!mi(tt)) return;
                const Bt = null !== Qx && Ui(),
                  kt = null === (rt = window.bloxdRenderDebug) || void 0 === rt ? void 0 : rt.vaos;
                setTimeout((() => {
                  var tt, rt, St, Nt, gt;
                  null === (tt = Wn) || void 0 === tt || tt.glContextLost(Bt, kt, null !== (rt = null !== (St = !1 === (null === (Nt = gd) || void 0 === Nt ? void 0 : Nt.isStopped) ? gd.addDistanceInUse() : null) && void 0 !== St ? St : null === (gt = bi()) || void 0 === gt ? void 0 : gt.horizontal) && void 0 !== rt ? rt : null)
                }), 0)
              }))
            }(Zt), Zt.addEventListener("webglcontextrestored", yi);
          const rt = Zt;
          zn.watch(Zt, (() => mi(rt)))
        } catch (Ar) {
          return ut("fetch"), await Gi({
            site: VD,
            error: Ar
          }, (() => {
            (0, xS.showUnsupported)((0, Cr.l)("fetch"), LY.f.fetch, `the previews did not load: ${String(Ar)}`)
          })), null
        }
        let Qt;
        Ct(), pt("loading" === (0, vr.v)() ? "load" : "build");
        try {
          Qt = await Wt
        } catch (Ar) {
          return ut("fetch"), await Gi({
            site: VD,
            error: Ar
          }, (() => {
            (0, xS.showUnsupported)((0, Cr.l)("fetch"), LY.f.fetch, `the ${null!==nt&&void 0!==nt?nt:"client"} build did not load: ${String(Ar)}`)
          })), null
        }
        const wt = (0, LL.l)(),
          jt = !wt && !0 !== ot.m.getItem(pD),
          Ft = !wt && "loading" === (0, vr.v)();
        pt("load"), await (0, YL.e)(Qt, {
          reloadFailedDownload: jt
        }), Ft && !(0, vr.L)() && await (0, YL.e)(Qt, {
          reloadFailedDownload: jt
        });
        let Vt = !1,
          Tt = !1;
        const Jt = (0, vr.n)();
        if (!(0, vr.L)() && ("compile" === Jt || "instantiate" === Jt) && (0, vr.F)()) {
          const tt = (0, vr.h)();
          console.warn(`${FD} the wasm client did not ${Jt} here (${tt}): loading it again`);
          const rt = await async function(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DL,
              Bt = !1,
              kt = 0;
            for (const St of rt) {
              if (!tt.retryable()) break;
              if (tt.outOfMemory() && (Bt = !0, "spent" === tt.stepDownMemory())) return {
                recovered: !1,
                tries: kt,
                outOfMemory: Bt,
                spent: !0
              };
              if (await tt.sleep(St), kt++, await tt.retry()) return {
                recovered: !0,
                tries: kt,
                outOfMemory: Bt,
                spent: !1
              }
            }
            return Bt ||= tt.outOfMemory(), {
              recovered: !1,
              tries: kt,
              outOfMemory: Bt,
              spent: !1
            }
          }({
            sleep: tt => (0, iB.d)(tt),
            outOfMemory: () => (0, nk.c)((0, vr.m)()),
            retryable: vr.F,
            stepDownMemory: () => "instantiate" !== (0, vr.n)() || !OM() || (0, LS.n)() ? "none" : "halve" === (0, LS.m)() ? "halved" : "spent",
            retry: YL.f
          });
          Vt = rt.outOfMemory, Tt = rt.spent;
          const {
            tries: Bt,
            recovered: kt
          } = rt, St = kt ? tt : (0, vr.h)();
          (0, xS.reportLoadRecovery)({
            step: "load",
            stage: Jt,
            oom: Vt,
            outcome: kt ? "recovered" : "gaveUp",
            tries: Bt,
            detail: St
          })
        }
        ht ??= performance.now();
        const At = xd;
        if (!(0, vr.L)()) {
          (0, vr.H)() && "compile" !== Jt && "instantiate" !== Jt && ot.m.setItem(pD, !0);
          const tt = (0, vr.n)();
          if (ut("instantiate" === tt || null === tt ? `instantiate_${st((0,vr.m)())}` : tt), "call" === tt) Oi({
            site: Jk.A,
            error: (0, vr.m)(),
            header: null
          }, At);
          else {
            const rt = null !== tt && void 0 !== tt ? tt : "instantiate",
              Bt = () => {
                (0, xS.showUnsupported)((0, Cr.l)(rt), LY.f[rt], (0, vr.h)())
              },
              kt = "compile" === Jt || "instantiate" === Jt ? Jt : tt;
            if ("compile" === kt || "instantiate" === kt) {
              const tt = Vt || (0, nk.c)((0, vr.m)());
              if (vn && (tt && OM() ? !Tt && "spent" !== (0, LS.m)(Date.now(), !0) : (0, SB.k)())) {
                const rt = (0, vr.h)();
                return (0, xS.reportLoadReload)((0, Cr.l)(kt), LY.f[kt], rt), hM(`the wasm client ${tt?"ran out of memory to":"did not"} ${kt} here (${rt})`), null
              }(0, xS.showUnsupported)(tt ? "memory" : (0, Cr.l)(kt), LY.f[kt], (0, vr.h)())
            } else if ("fetch" === rt) {
              const tt = [Qt.url().href, BB.g.url().href];
              await Gi({
                site: VD,
                error: (0, vr.h)(),
                urls: tt
              }, (() => {
                Bt()
              }))
            } else Bt()
          }
          return null
        }
        0 === LU && (0, Gr.Q)(Qt.url()) && (0, xS.reportUnstreamedCoreLoad)();
        const qt = (0, vr.x)();
        let lt, et = At;
        pt("core");
        try {
          et = {
            ...At,
            wasm: qt.Vn()
          };
          const {
            TU: tt
          } = Qt.bindings, rt = tt.WH();
          if (rt !== Dk.L) return ut("core_other"), Oi({
            site: Jk.d,
            error: `core ABI ${rt}, page ABI ${Dk.L}`,
            header: null
          }, et), null;
          const [Bt, kt] = (0, Dk.He)();
          lt = new tt(Bt, kt), kU = lt
        } catch (Ar) {
          return ut(`core_${st(Ar)}`), Oi({
            site: Jk.d,
            error: Ar,
            header: null
          }, et), null
        }
        ut("ok"), xd = et, nd = Qt.bindings;
        const Ht = new Jk.h(lt, vr.q, {
          onCrash: tt => {
            var rt;
            null === (rt = Wn) || void 0 === rt || rt.crashed(tt),
              function(tt, rt, Bt, kt) {
                if ("webgpu" !== rt || (0, LL.e)()) return !1;
                const St = (0, hk.Mb)(tt.site, tt.error);
                if (null === St) return !1;
                if (null !== (0, hk.Eb)(St, kt, (0, jk.d)(tt.error))) return (0, xS.countRenderLost)(St, tt.error, tn), !1;
                return wB.G.reloaded(null, !1), (0, xS.reportRenderReload)("webgpu", "start_failed" === St ? 0 : 1, Bt, {
                  cause: St,
                  error: tt.error,
                  context: tn,
                  session: si(null),
                  hiddenRestores: pB.c.restored
                }), oM(), !0
              }(tt, nt, et, Ut) || Oi(tt, et)
          },
          onNetEvent: AM,
          onReconnectGrace: UM,
          onJoinPreloadEnded: nM,
          onCoreErrors: (tt, rt) => {
            var Bt, kt;
            let St, Nt, gt = 0;
            if (void 0 !== tt.find((tt => {
                let {
                  code: rt
                } = tt;
                return rt === Dk.Q.RenderDeviceLost
              })) && ((0, LL.E)(), (0, hB.g)(), (0, rB.k)((0, wB.n)((0, XB.f)())), zn.deviceLost(), Nt = rn.lossContext(ai(nt), performance.now()), rn.lost(performance.now()), "webgpu" === nt)) {
              const tt = (0, jk.f)(kn);
              Nt = {
                ...Nt,
                ...Pk({
                  lost: tt,
                  nowMs: performance.now(),
                  drewAtMs: gx,
                  visibilityChangedAtMs: (0, XB.e)(),
                  hidden: document.hidden,
                  animationFrameAtMs: Number.isFinite(Nx) ? Nx : null
                })
              }, wB.G.lost(), gt = pB.c.lost(nd, null === tt || void 0 === tt ? void 0 : tt.message) ? pB.c.restored : 0, St = gt > 0 ? `hiddenRestore${gt}` : void 0
            }
            null === (Bt = Wn) || void 0 === Bt || Bt.coreErrors(tt);
            const Lt = () => {
              (0, xS.reportCoreErrors)(tt, rt, et, ((tt, rt) => {
                var Bt, kt, St;
                return tt === Dk.Q.EnvUnknownSky ? (0, xS.unknownSkyWords)(Et.c.get("skyBox")) : tt === Dk.Q.RenderDeviceLost ? (0, xS.deviceLossWords)(rt, tn.boundAtMs, performance.now(), gt, (0, rB.h)()) : (0, HB.z)(null === (Bt = kn) || void 0 === Bt ? void 0 : Bt.jH(tt, rt), null !== (kt = null === (St = od) || void 0 === St ? void 0 : St.implInJoinedGame()) && void 0 !== kt ? kt : null)
              }), St, Nt)
            };
            tt.some((tt => {
              let {
                code: rt
              } = tt;
              return rt === Dk.Q.EnvUnknownSky
            })) ? queueMicrotask(Lt) : Lt(), null === (kt = od) || void 0 === kt || kt.coreErrors(tt)
          },
          onRenderReload: (tt, rt, Bt) => {
            qM(Ht, tt, rt, Bt, Ut, nt)
          },
          onEnvEvent: tt => {
            var rt;
            tt.kind === Dk._.SkyImages ? null === (rt = Jd) || void 0 === rt || rt.onEvent(tt.payload) : tt.kind === Dk._.EnvLighting && (Ad = 1 === tt.payload[0])
          },
          onImages: tt => {
            var rt;
            null === (rt = qd) || void 0 === rt || rt.onEvent(tt)
          },
          onModelRequest: tt => {
            var rt;
            null === (rt = Vd) || void 0 === rt || rt.request(tt)
          },
          onModelTaken: (tt, rt) => {
            var Bt;
            null === (Bt = Vd) || void 0 === Bt || Bt.taken(tt, rt)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(tt, rt) {
                const Bt = Dd;
                if (null === Bt || tt.isStopped) return;
                Bt.restore((tt => {
                  (0, xS.reportTerrainTextureFailure)(tt, rt)
                })).then((rt => {
                  !1 !== rt || tt.isStopped ? !0 === rt && console.info(`${FD} terrain textures handed over again after the renderer lost them`) : console.warn(`${FD} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Ht, et)
            }))
          },
          onKeepAlive: tt => {
            const rt = null === Qx ? void 0 : wx.get(Qx);
            void 0 !== rt && Wg(rt, tt)
          },
          onSends: () => {
            ! function(tt) {
              const rt = performance.now();
              if (tt.forEachNetOut(Wi), ni(tt), (0, Jk.T)(tt, {
                  worldgen: hd,
                  mesh: cd
                }), null !== Un) try {
                Un.sendsWent(tt, rt, performance.now())
              } catch (Ar) {
                JM(Ar)
              }
            }(Ht)
          }
        }, "webgpu" === nt);
        if (gd = Ht, null === (Nt = IB.wasmNetReady) || void 0 === Nt || Nt.call(IB, (() => Ht.isStopped ? 0 : Ht.netKeptFrames)), null !== tt) {
          Ht.setAntiCheatProbes(hD(vr.q, tt.checks)), tt.watchHeld(jD.CoreFrame, (() => Ht.frame)), tt.watchHeld(jD.GlueFrame, (() => lt.frame));
          const rt = function(tt, rt) {
            const Bt = new OD(rt);
            let kt = !1;
            Bt.kn(tt.kn());
            const St = (0, Mg.db)((() => {
              Bt.kn(tt.kn())
            }), PD);
            let Nt = 6 * (0, Mg.V)() | 0;
            const gt = () => {
              ++Nt < 6 || (Nt = 0, tt.checks.stackCheck() && (kt = !0))
            };
            (0, uY.f)(gt);
            const Lt = () => {
              const rt = tt.checkPadCall();
              0 !== rt && Bt.setFlags(rt)
            };
            return (0, TY.j)(Lt), {
              onSend: gt,
              beforeFrame: () => {
                kt && Bt.originStackHit() && (kt = !1)
              },
              onEvent: rt => {
                const kt = tt.checkEvent(rt);
                Bt.value(Dk.u.ProbeUsedProp, tt.usedProp()), 0 !== kt && Bt.setFlags(kt)
              },
              stop: () => {
                (0, Mg.hb)(St), (0, uY.e)(gt), (0, TY.h)(Lt)
              }
            }
          }(tt, ((tt, rt, Bt) => {
            let kt = !1;
            return Ai(Ht, (() => {
              kt = Ht.rings.input.writeRecord(Dk.vb.AntiCheat, tt, rt, Bt, 0)
            })), kt
          }));
          Ht.isStopped ? rt.stop() : sd = rt
        }
        RD = (tt, rt, Bt) => Ht.rings.cmd.writeCmd(tt, rt, Bt), ED = tt => Ht.rings.cmd.growForCmd(tt), Mx = !1, PM(), (0, rr.F)(Ht, {
          core: lt,
          memory: vr.q,
          staleOr: (tt, rt, Bt, kt) => Gi({
            site: tt,
            error: rt
          }, Bt, kt),
          reportReplayFault: (tt, rt) => {
            (0, xS.reportReplayFault)(tt, rt, xd)
          },
          reportCameraFault: tt => {
            (0, xS.reportCameraDirectorFault)(tt, xd)
          },
          audio: dd,
          options: Et.c,
          onNetEvent: AM,
          sessionInfo: tt => {
            var rt;
            return (null === (rt = cx) || void 0 === rt ? void 0 : rt.conn) === tt ? cx.info : null
          },
          onEventOverflow: TU,
          replayShaderPack: tt => {
            var rt;
            null === (rt = od) || void 0 === rt || rt.replay(tt)
          },
          hasPackModel: tt => {
            var rt, Bt;
            return null !== (null !== (rt = null === (Bt = cM()) || void 0 === Bt ? void 0 : Bt.modelUrl(tt)) && void 0 !== rt ? rt : null)
          },
          connectionSuspended: () => {
            var tt, rt;
            return null !== (tt = null === (rt = Fx) || void 0 === rt ? void 0 : rt.resume.isResuming()) && void 0 !== tt && tt
          },
          beforeWrite: () => (!Dx && Ht.rings.net.cursor > 0 && vM(Ht, !1, "all"), !Ht.isStopped),
          beforeOp: () => (!Dx && Ht.netWrittenSinceFrame > 0 && vM(Ht, !1, "budget"), !Ht.isStopped)
        }), (0, tr.E)({
          lockPointer: () => {
            if (!FN(Kt)) return !1;
            try {
              Promise.resolve(Kt.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, sr.d)()
          },
          leaveGame: () => {
            VU()
          },
          canvas: () => Kt
        }), Cd = (0, tr.u)((() => {
          var tt;
          const rt = (0, rr.l)();
          null === (tt = (0, rr.A)()) || void 0 === tt || tt.followCursorAim(!0 === (null === rt || void 0 === rt ? void 0 : rt.isSessionLive) ? rt : null)
        })), Kx && Ht.setUiPrefs(Kx);
        Zx && Ht.setEnvPrefs(Zx);
        Xx && Ht.setLookPrefs(Xx);
        const vt = iL ? WL(iL.preventMovement) : null;
        vt && vU(vt);
        const It = (0, LS.i)(),
          Gt = (0, LS.e)(Ht, It);
        Fd = It.basis, (0, FS.f)((0, WS.e)(null === Gt ? null : (0, gS.n)(Gt), (0, WS.k)())), yd = Gt;
        const Rt = Er();
        let Br = 1 / 0,
          kr = !0,
          Sr = It.shedFootprintBytes;
        const Nr = new yg.e(Rt, (() => lt.WM()), (tt => {
          Ht.crash(Jk.r, tt)
        }));
        bd = Nr, md = Nr, (0, KS.h)(Ti), null !== Gt && Nr.setCeiling(Math.min((0, yg.j)(Gt), Br, (0, LS.k)()));
        if (kr) {
          Nr.setShed((tt => {
            const rt = Ht.shedMemory("joinReserve" !== tt && "gcPressure" !== tt);
            return null !== rt && (null === yd || rt < yd) && (yd = rt, (0, FS.f)((0, WS.e)((0, gS.n)(rt), (0, WS.k)()))), rt
          }), ((tt, rt, Bt) => {
            1 === rt ? (0, xS.reportMemoryShed)(tt, Bt, xd) : console.warn(`${FD} wasm memory: shed again (${tt}): shed ${rt}`, Bt.wasmMemoryShed)
          }), (() => Ht.addDistanceInUse())), Nr.setShedUntilBallast();
          const tt = (0, hk.kb)(qt),
            rt = new pL.e(Sr, {
              storedChunks: () => lt.pH(),
              gpuBytes: () => {
                var rt;
                const Bt = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.Aq()) && void 0 !== rt ? rt : 0;
                return function(tt, rt, Bt) {
                  const kt = rn.read(Bt, tt.sunShadowsHeld(), performance.now(), gx, (() => ai(rt)));
                  null !== kt && (0, it.D)(kt)
                }(Ht, nt, Bt), Bt
              },
              jsHeapBytes: pL.m,
              jsHeapFloorBytes: (0, pL.l)((0, wS.e)())
            });
          Nr.setFootprint(rt), (0, Hg.h)({
            footprint: () => {
              var tt, Bt;
              return null !== (tt = null === (Bt = rt.last()) || void 0 === Bt ? void 0 : Bt.totalBytes) && void 0 !== tt ? tt : null
            },
            sheds: () => Nr.shedCount
          }), (0, hS.k)("wasm", Nr, Qi)
        }
        window.addEventListener("pagehide", Ji), document.addEventListener("visibilitychange", ti), window.addEventListener("pagehide", ri), window.addEventListener("pagehide", eM), window.addEventListener("pagehide", HM), !1;
        const [gr, Lr] = (0, MS.g)(), Yr = (0, Hg.e)();
        Qn = (0, WS.o)((tt => {
          const rt = (0, WS.u)(tt, (0, WS.k)());
          Yr.setTarget(rt);
          const Bt = (0, eg.g)(rt, Yr.distanceCeiling());
          return Ht.setChunkAddDistance(Bt.horizontal, Bt.vertical)
        }), {
          horizontal: gr,
          vertical: Lr
        }), Ht.setAmbientOcclusion(!0 !== ot.i.getItem("disableAmbientOcclusion")), Ht.setPoseLod(!0 !== ot.i.getItem(zt._)), Ht.setReleaseHiddenDayNight(function(tt, rt, Bt) {
          return null !== Bt && void 0 !== Bt ? Bt : "ios" === tt || "rust_webgl1" === rt
        }((0, ZS.pageOperatingSystem)(), (0, LL.M)(), (0, dY.f)())), Ht.setDebugLog(Dk.U.Look, !0), Ht.setDebugLog(Dk.U.CameraSet, !0), (0, sL.startLookDebug)("wasm", {
          look: () => Ht.takeDebugLog(Dk.U.Look),
          cameraSets: () => Ht.takeDebugLog(Dk.U.CameraSet)
        }), (0, Bk.C)((() => Ht.takeDebugLog(Dk.U.Break))), (0, UN.p)("remesh") && (Ht.setDebugLog(Dk.U.Remesh, !0), kY((() => Ht.takeDebugLog(Dk.U.Remesh))));
        const Dr = function(tt, rt, Bt, kt) {
          const St = new EN,
            Nt = tt => ot.i.getItem(tt);
          St.sync(Nt, rt), (0, jB.fb)();
          const gt = (0, Yt.j)("customBindingsChanged", (() => {
            St.sync(Nt, rt)
          }));
          (0, JS.j)(rt);
          const Lt = new Set,
            Dt = (0, tr.u)((() => {
              var tt;
              Lt.size > 0 && (0, AS.l)() && !0 === (null === (tt = (0, rr.l)()) || void 0 === tt ? void 0 : tt.localPlayerAlive()) && Yt.g.Fx("usedKeyboard")
            })),
            dt = zN.e.heldSizer((() => (0, GB.n)(tt))),
            xt = AN(tt, rt, {
              prevents: tt => St.prevents(tt) && !(0, AS.E)(),
              keyPressed: tt => {
                St.moves(tt) && (Lt.add(tt), (0, AS.l)() ? Yt.g.Fx("usedKeyboard") : TS.l && (0, hr.h)(hr.e.get("gameState")) && !(0, AS.u)() && Yt.g.Fx(it.ab))
              },
              keyReleased: tt => {
                Lt.delete(tt)
              },
              keysReleased: () => {
                Lt.clear()
              },
              resized: () => {
                rg.k.measure(tt.getBoundingClientRect()), (0, lN.B)()
              },
              sizeCanvas: dt,
              watchRenderScale: rt => {
                const Bt = (0, GB.o)(tt, rt),
                  kt = zN.e.onRelease(rt),
                  St = qN.c.onRelease(rt);
                return () => {
                  Bt(), kt(), St()
                }
              },
              coverHeld: () => qN.c.isHeld(),
              touchStarting: () => {
                rg.k.measure(tt.getBoundingClientRect())
              },
              viewShown: Bt,
              touchUiShown: () => hr.e.get("isTouchScreen"),
              ctrlCombosAreGames: AS.l,
              inspect: (tt, rt, Bt) => {
                St.checks(rt, Bt) && kt(tt)
              },
              canLock: () => FN(tt)
            }),
            nt = (0, Rk.b)(rt);
          return () => {
            gt(), Dt(), (0, JS.j)(null), nt(), xt()
          }
        }(Kt, ((tt, rt, Bt, kt, St) => {
          Ai(Ht, (() => {
            Ht.rings.input.writeRecord(tt, rt, Bt, kt, St)
          })), !dx && (0, Lg.f)(tt, St) && (0, Lg.c)((() => {
            gd !== Ht || rU || Ht.isStopped || !Mi() || vM(Ht, !1, "budget", !1)
          }))
        }), (() => In), (tt => {
          var rt;
          null === (rt = sd) || void 0 === rt || rt.onEvent(tt)
        }));
        if (Ht.isStopped) return Dr(), null;
        wd = Dr;
        const dr = () => !Ht.isStopped && !tU;
        if (Ht.isStopped) return null;
        SU = (0, vr.P)((() => {
          "call" === (0, vr.n)() && Ht.crash(Jk.A, (0, vr.m)())
        }));
        const xr = (0, Jk.U)(Ht.rings.worker, (() => {
          vM(Ht, !1, document.hidden ? "all" : "budget")
        }));
        hd = function(tt, rt, Bt) {
          return qi().then((tt => {
            let {
              prefetchWorldgenWorker: rt
            } = tt;
            rt()
          }), (() => {})), new MY({
            module: (0, vr.s)(),
            decodeSettings: tt => {
              const rt = (0, rr.A)();
              if (null === rt) throw new Error("no game code to decode the world-gen seed with");
              return rt.decodeMapSettings(tt)
            },
            loadWorker: zi,
            onMapWithoutWorldgen: () => {
              li((tt => {
                let {
                  stopWorldgenWorkerPrefetch: rt
                } = tt;
                rt()
              }))
            },
            onLoadFailed: tt => {
              (0, xS.reportWorldgenLoadFailure)(tt, xd)
            },
            onWorkerLost: (tt, rt) => {
              !async function(tt, rt, Bt) {
                const kt = tt === xY || tt.startsWith(nY);
                if (!kt || rt) return void Bt.report(kt);
                const St = () => {
                  Bt.report(!0)
                };
                let Nt;
                try {
                  Nt = await Bt.scriptUrl()
                } catch {
                  return void St()
                }
                await Bt.staleOr({
                  site: Jk.M,
                  error: new Error(`a world-gen worker's load failed (${tt}): ${Nt}`),
                  urls: [Nt]
                }, St)
              }(tt, rt, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: tt
                  } = await qi();
                  return tt()
                },
                staleOr: (tt, rt) => Gi(tt, rt, {
                  stillWanted: Bt
                }),
                report: rt => {
                  (0, xS.reportWorldgenWorkerLost)(tt, rt, xd, {
                    build: (0, xg.g)(),
                    ageMs: (0, fS.I)()
                  })
                }
              })
            },
            traps: ei,
            onWorkerTrapped: (tt, rt, Bt) => {
              (0, xS.reportWorldgenWorkerTrapped)(tt, rt, Bt, xd)
            },
            onStartTimeout: tt => {
              (0, xS.reportWorkerStartTimeout)(Jk.M, tt, xd)
            },
            onGaveUp: tt => {
              (0, xS.reportWorldgenGaveUp)(tt, xd)
            },
            onMemoryStats: tt => {
              var rt;
              null === (rt = bd) || void 0 === rt || rt.noteWorldgen(tt)
            },
            onMemoryGone: () => {
              var tt;
              null === (tt = bd) || void 0 === tt || tt.worldgenGone()
            },
            write: (Bt, kt, St, Nt, gt) => {
              Ai(tt, (() => {
                tt.rings.worker.writeWorkerRecord(Bt, kt, St, 0, Nt, gt) || tt.crash(Jk.M, `a world-gen record of kind ${kt} did not fit the worker-in ring`)
              })), rt()
            }
          })
        }(Ht, xr, dr), cd = function(tt, rt) {
          return new cg({
            module: (0, vr.s)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: tt
              }, rt] = await Promise.all([Bt.e(58).then((() => Bt(55456))), Promise.resolve().then((() => Bt(112))).then((tt => {
                let {
                  isMobile: rt
                } = tt;
                return rt()
              }), (() => !1))]);
              return {
                create: tt,
                count: (0, fB.e)(rt),
                maxKeptLightStates: rt || (0, WB.n)() ? 1 : void 0
              }
            },
            write: (Bt, kt, St, Nt, gt, Lt) => {
              (0, lN.x)(), Ai(tt, (() => {
                tt.rings.worker.writeWorkerRecord(Bt, kt, St, Nt, gt, Lt) || tt.crash(Jk.u, `a meshing record of kind ${kt} did not fit the worker-in ring`)
              })), rt()
            },
            onWorkerLost: tt => {
              (0, xS.reportWorkerLost)(Jk.u, tt, xd)
            },
            onLightFault: (tt, rt) => {
              (0, xS.reportLightFault)(tt, rt, xd)
            },
            onStartTimeout: tt => {
              (0, xS.reportWorkerStartTimeout)(Jk.u, tt, xd)
            },
            onMemoryStats: (tt, rt) => {
              var Bt;
              null === (Bt = bd) || void 0 === Bt || Bt.noteMeshWorker(tt, rt)
            },
            onMemoryGone: tt => {
              var rt;
              null === (rt = bd) || void 0 === rt || rt.meshWorkerGone(tt)
            },
            fail: (rt, Bt) => {
              const kt = () => {
                tt.crash(Jk.u, void 0 === Bt ? rt : new Error(rt, {
                  cause: Bt
                }))
              };
              void 0 !== Bt ? Gi({
                site: Jk.u,
                error: Bt
              }, kt) : kt()
            }
          })
        }(Ht, xr), JU();
        const nr = (0, og.o)(UB.clientSideServerUrls.staticUrl, {
            onTableFailed: tt => {
              Gi({
                site: xS.MODEL_FEED_SITE,
                error: tt
              }, (() => {}), {
                stillWanted: dr
              })
            },
            packUrl: tt => {
              var rt, Bt;
              return null !== (rt = null === (Bt = cM()) || void 0 === Bt ? void 0 : Bt.modelUrl(tt)) && void 0 !== rt ? rt : null
            }
          }),
          Ur = function(tt, rt, Bt) {
            const kt = Bt => {
              var kt, St;
              return null !== (kt = null === (St = rt()) || void 0 === St ? void 0 : St.drawnUrl(Bt)) && void 0 !== kt ? kt : tt.url(Bt)
            };
            return (0, zg.h)((0, pg.m)(kt), Bt)
          }(nr, (() => Vd), cM),
          Mr = Yr.sessionPace(),
          ir = new pg.g(Ur, (tt => {
            console.warn(`${FD} image ${tt.key.kind}:${tt.key.index}:${tt.key.word} failed`, tt.error)
          }), {
            pace: Mr
          });
        qd = ir, zd = new Jg(Ht, Ur, ((tt, rt) => {
          void 0 === rt ? console.warn(`${FD} ${tt}`) : mM(tt, rt)
        }));
        const Wr = new qg.g(nr, function(tt, rt) {
          let kt = !1,
            St = null,
            Nt = null;
          const gt = {
              onUnavailable: (Bt, kt) => {
                Nt ??= Gi({
                  site: xS.MODEL_POOL_SITE,
                  error: Bt,
                  urls: kt
                }, (() => {
                  (0, xS.reportModelPoolFailure)(Bt, tt)
                }), {
                  stillWanted: rt
                })
              },
              onWorkerLost: rt => {
                (0, xS.reportWorkerLost)(xS.MODEL_POOL_SITE, rt, tt)
              },
              onModuleRetry: (rt, Bt) => {
                (0, xS.reportModelsModuleRetry)(rt, Bt, tt)
              }
            },
            Lt = Bt.e(60).then((() => Bt(55464))).then((tt => {
              let {
                pageModelPool: rt
              } = tt;
              if (kt) return null;
              const Bt = rt(gt);
              return St = Bt.unlisten, Td = Bt.pool, JU(), Bt.pool
            }), (tt => (kt || gt.onUnavailable(tt, void 0), null)));
          return ud = () => {
            var tt;
            kt = !0, null === (tt = St) || void 0 === tt || tt(), Td = null
          }, (tt, rt) => Lt.then((Bt => {
            var kt;
            return null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt.build(tt, rt)) && void 0 !== kt ? kt : (0, vg.u)(tt, "the model workers did not load")
          })).then((tt => null !== Nt && (0, vg.l)(tt) ? Nt.then((() => tt)) : tt))
        }(et, dr), (tt => {
          tt.startup ? (Zi(), Gi({
            site: xS.MODEL_FEED_SITE,
            error: tt.error,
            urls: "" === tt.url ? void 0 : [tt.url]
          }, (() => {
            (0, xS.reportModelFailure)(tt, et)
          }))) : (0, xS.reportModelFailure)(tt, et)
        }), {
          pace: Mr,
          onWritten: (tt, rt) => {
            ir.glbWritten(tt, rt)
          },
          onTaken: (tt, rt) => {
            ir.glbTaken(tt, rt)
          },
          onPackFileFailed: (tt, rt) => {
            console.warn(`${FD} the texture pack's model file ${tt} failed: the shipped one loads`, rt)
          }
        });
        Vd = Wr;
        const fr = new Vg.f(Ht);
        Dd = fr, fr.swap((tt => {
          const rt = () => {
            (0, xS.reportTerrainTextureFailure)(tt, et)
          };
          if (wn) return void rt();
          const Bt = () => !wn,
            kt = null === tt.url ? void 0 : [tt.url];
          Gi({
            site: Jk.K,
            error: tt.error,
            urls: kt
          }, rt, {
            stillWanted: Bt
          })
        })).then((tt => {
          null !== tt && (tt || Ht.isStopped || console.warn(`${FD} the core refused the terrain textures: terrain draws untextured`), Rd(Ht))
        }));
        const Kr = new Lk(Ht, ((tt, rt) => {
          console.warn(`${FD} ${tt}`, ...void 0 === rt ? [] : [rt])
        }));
        Kr.feed(), null !== nt && function(tt, rt, kt, St, Nt, gt) {
          let Lt = null,
            Dt = null,
            dt = !1;
          const xt = {
            textures: null,
            stop: () => {
              var tt, rt;
              dt = !0, null === (tt = Dt) || void 0 === tt || tt(), null === (rt = Lt) || void 0 === rt || rt(), lg.e.setSettled(null), null !== nd && fU.clear(nd)
            }
          };
          Yd = xt, Dt = yM().follow((Dt => {
            null !== Dt && Promise.all([Bt.e(297), Bt.e(63)]).then((() => Bt(55428))).then((Bt => {
              let {
                PackTextures: nt
              } = Bt;
              if (dt || tt.isStopped) return;
              const Ut = new nt({
                feed: Dt,
                terrain: rt,
                backend: kt,
                stopped: () => tt.isStopped,
                landed: () => {
                  Rd(tt)
                },
                packSwapped: () => {
                  (0, zg.f)(St), gt.feed((() => async function(tt) {
                    const rt = null === tt ? null : await tt.averageColours;
                    return null === rt ? Yk() : gk(rt)
                  }(Ut.assets))), (0, Ag.m)(Ut.files()), Nt.refresh().then((tt => {
                    null !== tt && console.info(`${FD} texture pack models: ${tt.resent} of ${tt.delivered} files written again, ${tt.refetched} refetched`)
                  }))
                },
                settled: (tt, rt, Bt) => {
                  var kt;
                  (lg.e.setSettled({
                    state: tt,
                    files: rt
                  }), function(tt, rt, Bt) {
                    const kt = null === tt.gameSource && (0, nS.d)(tt.pack);
                    if (null === rt) return;
                    const St = (0, dS.j)(rt.error),
                      Nt = kt ? "settings" : rt.source;
                    Yt.g.Fx(dS.d, {
                      failure: St,
                      source: Nt,
                      pack: US(tt)
                    }), (0, xS.reportTexturePackKeptOut)(Nt, St, rt.error, Bt)
                  }(tt, Bt, xd), null === Bt) && function(tt) {
                    const rt = nd;
                    null !== rt && fU.apply(rt, tt).then((rt => {
                      rt && tt && console.info(`${FD} the texture pack's animations are in (${Object.keys(tt).length} files)`)
                    }))
                  }(null === (kt = tt.pack) || void 0 === kt ? void 0 : kt.animations)
                },
                settling: () => {
                  lg.e.setSettled(null)
                },
                warn: mM,
                maxTextureSize: () => Promise.resolve((0, hk.Rb)(document.createElement("canvas")))
              });
              xt.textures = Ut, Lt = Ut.start()
            }), (tt => {
              console.warn(`${FD} the texture pack's terrain didn't load: the built atlas stays`, tt)
            }))
          }))
        }(Ht, fr, nt, ir, Wr, Kr);
        const Zr = () => {
            Ht.setTextureLayers("")
          },
          Xr = tt => {
            (0, nB.b)().then((tt => {
              Ht.setTextureLayers(tt) || Ht.isStopped || (console.warn(`${FD} the core refused the texture names: textured Boxes draw textureNotFound`), Zr())
            }), (rt => {
              if (Ht.isStopped) return;
              const [Bt, ...kt] = tt;
              void 0 === Bt ? Gi({
                site: xS.TEXTURE_NAMES_SITE,
                error: rt
              }, (() => {
                console.warn(`${FD} the texture names didn't load, so textured Boxes draw textureNotFound`, rt), Zr()
              }), {
                stillWanted: dr
              }) : setTimeout((() => {
                Xr(kt)
              }), Bt)
            }))
          };
        if (Xr(vD), null !== nt && !await async function(tt, rt, Bt, kt, St, Nt) {
            var gt;
            const Lt = (0, hk.kb)(Bt);
            if (null === Lt) return tt.crash(aD, new Error(`this ${kt} build has no openRenderer`)), !1;
            let Yt;
            kn = Lt, (0, cB.e)(Lt);
            try {
              var Dt, dt, xt, nt;
              const gt = null !== (Dt = null === (dt = Sd) || void 0 === dt ? void 0 : dt.pagePreviews()) && void 0 !== Dt ? Dt : null,
                Ut = null !== (xt = null === (nt = Sd) || void 0 === nt ? void 0 : nt.previewModule(Bt)) && void 0 !== xt ? xt : null;
              if (null === gt || null === Ut) {
                null === gt || void 0 === gt || gt.endSession(!1), Yt = (0, GB.h)().sampleCount, await (0, hk.p)(rt, Lt, Nt, jM, Yt, await St), QB.c.noteOpened();
                const tt = (0, hk.G)(Bt);
                null === tt && console.warn(`${FD} this ${kt} build has no image registry: sky and model images won't show`), (0, Cg.j)(tt)
              } else {
                (0, LL.e)() && await (0, wr.i)();
                const Bt = (0, LL.Q)();
                if (null !== Bt) {
                  const rt = (0, jk.i)(Lt),
                    kt = `${Bt.why}${void 0===rt?"":` (${rt.message})`}`;
                  return tt.crash(xS.RENDER_RELOAD_SITE, Bt.webgpu ? new Error(kt) : new xS.GraphicsLostError(kt)), !1
                }
                Yt = await gt.bindSession(Ut, rt, (async tt => (0, hk.O)(Lt, aD, Nt, tt, jM, await St)))
              }
            } catch (Ar) {
              return function(tt) {
                if (!vn || !(0, Ok.l)(tt) || (0, LL.e)()) return !1;
                if (!(0, SB.k)()) return SB.p && (tt.message += QM), !1;
                return (0, SB.s)(), (0, xS.reportGlOpenReload)(tt.message), wM(), hM(`the renderer couldn't open (${tt.message})`), !0
              }(Ar) || tt.crash(aD, Ar), !1
            }(function(tt, rt) {
              const Bt = tt,
                {
                  requestCapture: kt,
                  takeCapture: St
                } = Bt;
              if ("function" !== typeof kt || "function" !== typeof St) return;
              const Nt = {
                request() {
                  kt.call(Bt, rt)
                },
                take() {
                  var tt;
                  return null !== (tt = St.call(Bt)) && void 0 !== tt ? tt : null
                }
              };
              window[QL] = Nt
            })(rt, Yt), xn = Yt, Rx = !0;
            const Ut = performance.now();
            return tn.boundAtMs = null !== (gt = (0, LL.T)()) && void 0 !== gt ? gt : Ut, gx = Ut, tn.indirectHangs = (0, LL.F)(), tn.restoresSkipped = (0, LL.$)(), console.info(`${FD} ${kt} renderer bound at ${Math.round(Ut)} ms`), !tt.isStopped
          }(Ht, lt, qt, nt, Mt, Zt)) return null;
        ed = "webgl" === nt ? (0, jL.f)(qt) : null;
        const Or = ed;
        null !== Or && (0, PL.i)((() => Or.hK()));
        null !== ed && null !== ft && ed.ensure(ft).catch((tt => {
          console.warn(`${FD} WebGL2's ${ft} look did not load: a join asks again`, tt)
        }));
        null !== nt && null !== Xt && (Mn = new cN(Xt, Zt !== Kt, {
          runMid: tt => rU || dx ? Dk.Qb.Refused : Ht.renderMid(tt),
          midRefusal: tt => rU || dx ? rx : Ht.midRefusal(tt),
          inGame: () => In && Ui() && uM()
        }));
        if (null !== nt) {
          var jr, Pr, cr;
          (0, tB.t)(nt);
          const tt = function(tt, rt, Bt) {
            return {
              canvas: rt,
              maxTextureSize: kL,
              Ex: Bt,
              resize: (tt, rt, Bt) => {
                (0, JS.t)(Dk.vb.Resize, 0, tt / Bt, rt / Bt, (0, JS.h)(Bt))
              },
              restoreSize: () => {
                const rt = (0, GB.n)(tt);
                null !== rt && (0, JS.t)(Dk.vb.Resize, 0, rt.cssWidth, rt.cssHeight, (0, JS.h)(rt.renderScale))
              },
              onFrameDrawn: tt => (SL.add(tt), () => {
                SL.delete(tt)
              })
            }
          }(Kt, Zt, (() => !Ht.isStopped && Ui()));
          Ex = tt, Bt.e(283).then((() => Bt(39191))).then((rt => {
            let {
              devTools: Bt
            } = rt;
            Ht.isStopped || Bt.setHost(gL(tt))
          }), (tt => {
            console.warn(`${FD} the developer tools didn't load: no captures this session`, tt)
          }));
          const rt = "webgpu" === nt && null !== (jr = null === xt || void 0 === xt || null === (Pr = xt.adapter) || void 0 === Pr ? void 0 : Pr.vendor) && void 0 !== jr ? jr : null;
          nn = {
            backend: nt,
            canvas: Zt,
            element: Kt,
            fallbackReason: null !== (cr = null === xt || void 0 === xt ? void 0 : xt.reason) && void 0 !== cr ? cr : null,
            adapterVendor: rt
          }, VM();
          try {
            (0, lN.J)(nt, Zt, rt)
          } catch (Ar) {
            (0, lN.L)(), console.error(`${FD} the quality steps didn't start`, Ar)
          }
        }
        const {
          storagePullBreaks: br,
          splitPassBreaks: mr
        } = await Mt;
        mr && console.warn(`${FD} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const yr = function(tt, rt, Bt) {
          var kt;
          const St = null !== (kt = null === tt || void 0 === tt ? void 0 : tt.reason) && void 0 !== kt ? kt : "none";
          return "compatibility_mode" === St ? {
            messageKey: "shaderPack:needsFullWebGpu",
            noAdapter: !0
          } : cL.has(St) ? {
            messageKey: rt ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === St && "override" === (null === tt || void 0 === tt ? void 0 : tt.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: bL.has(St) && !Bt ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(xt, (0, wB.l)(), (0, OB.d)());
        if ((0, UN.p)("webgpuloss")) {
          var Fr, pr;
          const tt = {
            backend: nt,
            reason: null !== (Fr = null === xt || void 0 === xt ? void 0 : xt.reason) && void 0 !== Fr ? Fr : null,
            source: null !== (pr = null === xt || void 0 === xt ? void 0 : xt.source) && void 0 !== pr ? pr : null,
            storagePullBreaks: br,
            noWebGpu: yr.messageKey
          };
          (0, aL.e)((rt => {
            rt.noteWasmPick(tt)
          }))
        }
        const ar = "webgpu" === nt || "webgl" === nt && (OL.f || (0, hL.m)());
        if (od = (0, Qr.d)(ar ? Ht : null, ar && null !== (gt = null === (Lt = Sd) || void 0 === Lt ? void 0 : Lt.pagePreviews().jU) && void 0 !== gt ? gt : null, yr, mM, xt, ar ? ed : null), rU) return null;
        if (Nr.reserveAtJoin((0, yg.i)(null !== Gt && void 0 !== Gt ? Gt : gS.h)), Ht.isStopped) return null;
        const Vr = function() {
            const tt = (0, ZL.h)();
            return null === tt ? null : new XL(tt)
          }(),
          Tr = tt => {
            var rt, Bt;
            if (gd === Ht) {
              if (Sx = kx, kx = performance.now(), Lx = !1, null !== Vr && void 0 !== Vr && Vr.skips(tt, uM())) return xx++, void requestAnimationFrame(Tr);
              if (null === (rt = Mn) || void 0 === rt || rt.animationFrame(tt), null !== Un) try {
                Un.animationFrame(tt)
              } catch (Ar) {
                JM(Ar)
              }
              if (function(tt, rt) {
                  return rt && !rU && !dx && Mi() && Ui() && tt.framePaces(performance.now())
                }(Ht, In)) {
                var kt;
                if (xx++, Fn.animationFrame(kx, "paced", In), Ht.writePendingInput(), (0, tr.f)(tt, IM), TM(!1, tt), null !== Un) try {
                  Un.framePaced()
                } catch (Ar) {
                  JM(Ar)
                }
                return null === (kt = Mn) || void 0 === kt || kt.afterAnimationFrame(tt, "paced", kx), void requestAnimationFrame(Tr)
              }
              vM(Ht, In, "budget", !0, "animationFrame") && (Fn.animationFrame(kx, Ht.lastFrameKind, In), (0, PB.h)(Ht.lastFrameKind) && Ui() && (0, tr.f)(tt, IM), TM(In && Jn, tt), zn.frame(Ht.lastFrameKind, In && Ui(), tt), en.frame(Ht.lastFrameKind, In && Ui()), (0, PB.d)(Ht.lastFrameKind) && wB.G.drew(), ci(Ht), Nr.afterFrame(), null === (Bt = Mn) || void 0 === Bt || Bt.afterAnimationFrame(tt, Ht.lastFrameKind, kx), requestAnimationFrame(Tr))
            }
          },
          ur = () => {
            requestAnimationFrame(Tr), Ht.warmBeforeJoin((0, ng.e)(null), Jk.n.Home)
          };
        ! function(tt, rt) {
          return function(tt, rt, Bt) {
            return "after_answer" === Bt && tt && "webgpu" !== rt
          }(tt, rt, dB.d.wasm_boot_after_matchmake_v1)
        }(vn, nt) ? ur(): (0, YB.l)(GD).then((() => {
          rU || Ht.isStopped || ur()
        }));
        0 === LU && function(tt) {
          if (tt.has("inputLog") && (0, tg.g)((tt => {
              let {
                action: rt,
                down: Bt,
                press: kt
              } = tt;
              console.info(`${Bg} input ${rt} ${Bt?"down":"up"} press ${kt} at ${performance.now().toFixed(1)}`)
            })), tt.has("inputDump")) {
            const tt = [];
            kg = tt, Object.assign(window, {
              bloxdInputDump: () => tt.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return pd = function(tt) {
          let rt = null;
          const Bt = () => {
              null !== rt && (clearInterval(rt), rt = null)
            },
            kt = () => {
              document.hidden ? rt ??= setInterval((() => {
                vi(tt) || Bt()
              }), HD) : Bt()
            };
          return document.addEventListener("visibilitychange", kt), kt(), () => {
            Bt(), document.removeEventListener("visibilitychange", kt)
          }
        }(Ht), Ht
      })(tt).then((tt => {
        var Bt;
        (rt(xd), Kd(null !== tt), null !== tt ? (Ot = performance.now(), Tt("ok"), pn.reach("core_ready", performance.now())) : (Vt(), pn.done()), Md(tt), null === tt) ? null === (Bt = Sd) || void 0 === Bt || Bt.pagePreviews().endSession(null === (0, vr.n)()): Gd("booted")
      }), (tt => {
        rt(xd), Kd(!1), Vt(), pn.done(), Md(null), Oi({
          site: sD,
          error: tt,
          header: null
        }, xd)
      }))
    }

    function WU() {
      const tt = nd;
      null !== tt && DU().then((rt => {
        let {
          pageBuiltInAnimationPack: Bt
        } = rt;
        Bt().provide(tt)
      }), (tt => {
        console.warn(`${FD} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, tt)
      }))
    }
    const fU = new class {
      constructor(tt) {
        this.deps = tt, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(tt, rt) {
        return this.load(tt, rt, 0)
      }
      async load(tt, rt, Bt) {
        var kt;
        const St = ++this.latest,
          Nt = this.deps.compiler;
        if (void 0 === rt || null === rt || "object" !== typeof rt || 0 === Object.keys(rt).length || null === Nt) return this.drop(tt), !1;
        if ((null === (kt = this.held) || void 0 === kt ? void 0 : kt.module) === tt && (0, Kk.cd)(this.held.files, rt)) return !1;
        try {
          const [Bt, kt] = await Promise.all([Nt(), this.deps.builtIns()]);
          if (St !== this.latest) return !1;
          const gt = await Bt(rt, wk, {
            builtIns: kt
          });
          if (St !== this.latest) return !1;
          const Lt = this.call(tt, gt);
          if (void 0 === Lt) throw new Qk("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: tt,
              files: rt
            },
            function(tt) {
              for (let rt = 0; rt + 2 < tt.length; rt += 3) {
                ("error" === tt[rt] ? console.error : console.warn)(`Animation for the texture pack: ${tt[rt+1]}: ${tt[rt+2]}`)
              }
            }(Lt), !0
        } catch (Lt) {
          var gt;
          if (St !== this.latest) return !1;
          this.drop(tt), 0 === Bt && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Lt);
          const kt = (null !== (gt = this.deps.retryAfterMs) && void 0 !== gt ? gt : Xk)[Bt];
          return void 0 === kt || Lt instanceof Qk || (0, Zk.k)(tt) || setTimeout((() => {
            St === this.latest && this.load(tt, rt, Bt + 1)
          }), kt), !1
        }
      }
      call(tt, rt) {
        try {
          return tt.mq(rt)
        } catch (Bt) {
          throw (0, Zk.o)(tt, Bt), Bt
        }
      }
      clear(tt) {
        this.latest++, this.drop(tt)
      }
      drop(tt) {
        const rt = this.held;
        if (this.held = null, (null === rt || void 0 === rt ? void 0 : rt.module) === tt && !(0, Zk.k)(tt)) try {
          this.call(tt, null)
        } catch {}
      }
    }({
      compiler: Mk.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: tt
        } = await DU();
        return tt().whenSet()
      },
      warn: mM
    });
    async function KU(tt, rt) {
      let kt = !1;
      await ZU({
        matchmake: async () => {
          const {
            guestJoinTarget: St,
            guestJoinWithPack: Nt
          } = await Bt.e(160).then((() => Bt(55385)));
          return kt ? St(tt, rt, pM()) : (kt = !0, Nt(tt, rt, (rt => aM(tt, rt)), pM))
        },
        onFailure: tt => {
          (0, xS.showJoinFailure)(tt, xd)
        },
        rejoin: zU,
        invalidateTrafficCode: lU
      })
    }
    async function ZU(tt) {
      var rt;
      let {
        matchmake: Bt,
        onFailure: St,
        rejoin: Nt,
        invalidateTrafficCode: gt,
        pageReady: Lt,
        signal: Yt
      } = tt;
      const Dt = () => !0 === (null === Yt || void 0 === Yt ? void 0 : Yt.aborted);
      let dt;
      null === (rt = gU) || void 0 === rt || rt.cancel();
      const xt = lg.e.rejoinHold();
      Ox = null, Ni(), (0, XS.f)();
      const nt = (0, fS.lb)("wasm", Vi);
      let Ut = !1,
        Mt = performance.now();
      try {
        if (!await Zd) return {
          kind: "stopped"
        };
        if (Dt()) return {
          kind: "PB"
        };
        dU().catch((() => {}));
        let tt = await Bt();
        var Wt, ft;
        if (Mt = performance.now(), !Dt()) Ci(null !== (Wt = null === (ft = tt.target.session) || void 0 === ft ? void 0 : ft.gameNameWithVariation) && void 0 !== Wt ? Wt : null);
        const rt = () => performance.now() - tt.matchedAt <= tt.freshMs,
          kt = wU(tt.target).catch((() => {}));
        if (rt() && !Dt() && (dt = new Qg(tt.target, {
            signal: Yt
          })), Dt()) {
          if (NU) return {
            kind: "PB"
          }
        } else wi();
        const St = performance.now();
        let gt = () => {};
        Dt() || (gt = function(tt, rt) {
          Jt(), tt || bt || null !== ct && "ok" !== ct || (bt = !0, (0, it._)("wasm_boot_wait", performance.now(), `${Pt}:${rt()}:${(0,Zt.e)()}`)), Ft++;
          let Bt = !1;
          return () => {
            Bt || (Bt = !0, Ft--)
          }
        }(Ud, Ir.n), null === Yt || void 0 === Yt || Yt.addEventListener("abort", gt, {
          once: !0
        }));
        const xt = await fd;
        if (gt(), null === Yt || void 0 === Yt || Yt.removeEventListener("abort", gt), null === xt) return {
          kind: "stopped"
        };
        var Kt;
        if (function(tt) {
            var rt, Bt;
            if (Xt.c.markGameEngineConstructed(), jt) return;
            jt = !0;
            const kt = Math.max(tt, null !== (rt = wt) && void 0 !== rt ? rt : tt);
            (0, Qt.f)("ready", Math.max(0, (null !== (Bt = ht) && void 0 !== Bt ? Bt : kt) - kt) / 1e3)
          }(St), Dt() || (null !== ht && null !== Ot ? (0, it._)("wasm_core_ready", Ot) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), tt.target.session && Pd(tt.target.session.gameNameWithVariation)), await kt, !rt() && !Dt()) null === (Kt = dt) || void 0 === Kt || Kt.rematched(), tt = await Bt(), Mt = performance.now();
        if (Dt()) return {
          kind: "PB"
        };
        const nt = await async function(tt) {
          var rt, Bt, kt;
          let {
            signal: St,
            rejoin: Nt = null,
            early: gt,
            pageReady: Lt
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== St && void 0 !== St && St.aborted) throw new DOMException("the join was left", "AbortError");
          const Yt = (Dt = Jx, dt = performance.now(), null !== Dt && dt - Dt < Dg);
          var Dt, dt;
          Jx = null;
          const xt = new AbortController,
            nt = null !== (rt = null === (Bt = tt.session) || void 0 === Bt ? void 0 : Bt.gameNameWithVariation) && void 0 !== rt ? rt : null;
          Ci(nt), PU({
            controller: xt,
            game: nt
          }), Ax = null, null === (kt = ox) || void 0 === kt || kt.abort(), ox = null, Hx = !1, vx = null, Ix.clear();
          const Ut = () => {
            (0, MB.k)(xt, (0, MB.g)(St))
          };
          null === St || void 0 === St || St.addEventListener("abort", Ut, {
            once: !0
          }), wi();
          try {
            var Mt, Wt, ft, Kt, Zt, Xt, Qt, wt, ht;
            const rt = await fd;
            if (null === rt || rt.isStopped || rU) throw new Error("no core is running to join a game with");
            const Bt = (0, ng.e)(null !== (Mt = null === (Wt = tt.session) || void 0 === Wt ? void 0 : Wt.gameNameWithVariation) && void 0 !== Mt ? Mt : null);
            let kt = XU(null !== (ft = null === gt || void 0 === gt ? void 0 : gt.answered()) && void 0 !== ft ? ft : null);
            if (rt.warmBeforeJoin(Bt, Jk.n.Play, kt), tt.session && null !== od) {
              const rt = await OU(od.join(tt.session.gameNameWithVariation), xt.signal);
              if ((0, UN.p)("webgpuloss")) {
                const Bt = tt.session.gameNameWithVariation,
                  kt = od.couldntRunInJoinedGame();
                (0, aL.e)((tt => tt.noteWasmJoin(Bt, rt, kt)))
              }
              if (null !== rt) throw new Qr.b(rt)
            } else null !== od && await OU(od.joinWithoutGame(), xt.signal);
            rt.setAmbient((jt = jS.shaderPackPage.presetLabel(!0 === (null === (Kt = od) || void 0 === Kt ? void 0 : Kt.runsInJoinedGame())), mS({
              flagOn: (0, PS.h)(),
              forced: (0, PS.j)(),
              gpuOff: (0, cS.e)(),
              mobile: "undefined" !== typeof window && (0, ZS.isMobile)(),
              preset: jt,
              debug: (0, PS.f)(),
              tier: (0, PS.n)(),
              armB: (0, PS.e)()
            })));
            const [, , , {
              joinRoom: St
            }] = await OU((0, DB.b)(Promise.all([(0, rr.p)(rt), wU(tt), null === Lt || void 0 === Lt ? void 0 : Lt(), dU(), Hd()]), xt.signal), xt.signal), Dt = tt.session, dt = Dt ? {
              ...HU,
              attachSocket: rt => {
                const Bt = rM(rt, tt.endpoint);
                var kt;
                null !== Bt && (cx = {
                  conn: Bt,
                  info: Dt
                }, null === (kt = bx) || void 0 === kt || kt(Dt.playerDbId));
                return Bt
              }
            } : HU, nt = (0, DB.f)(xt.signal), Ut = {
              ...dt,
              attachSocket: tt => (nt(), dt.attachSocket(tt)),
              seatTaken: tt => {
                const St = XU(tt);
                hx === xt && St !== kt && (kt = St, rt.warmBeforeJoin(Bt, Jk.n.Play, St))
              }
            }, Ot = await St(Ut, tt, {
              signal: xt.signal,
              early: gt
            }).finally(nt).catch((tt => {
              throw function(tt) {
                if (!(tt instanceof nr.b)) return tt;
                if ("roomError" === tt.stage && null !== vx) return QU(new nr.b(tt.message, tt.stage, tt.code, vx), tt);
                const rt = "closed" === tt.stage && null !== qx ? Ix.get(qx.conn) : void 0;
                return void 0 === rt ? tt : QU(new nr.b(tt.message, tt.stage, rt.code, null, tt.socketOpened), tt)
              }(tt)
            }));
            if (hx !== xt) throw Ot.leave(), new DOMException("the join was left", "AbortError");
            aU(Ot), (0, Hg.e)().join(), null === (Zt = cd) || void 0 === Zt || Zt.newGame();
            const Pt = function(tt, rt) {
              var Bt, kt;
              const {
                session: St
              } = tt, Nt = void 0 === St ? tt.joinOptions.lobbyName : St.lobbyName;
              return {
                endpoint: tt.endpoint,
                game: null !== (Bt = null === St || void 0 === St ? void 0 : St.gameNameWithVariation) && void 0 !== Bt ? Bt : tt.roomName,
                lobby: String(null !== Nt && void 0 !== Nt ? Nt : null),
                sessionId: rt,
                postCookies: null !== (kt = tt.postCookies) && void 0 !== kt ? kt : null
              }
            }(tt, Ot.seat.sessionId);
            wx.set(Ot, Pt), Kg(Pt);
            const ct = performance.now(),
              bt = {
                conn: Ot.conn,
                rejoin: Nt,
                game: null !== (Xt = null === (Qt = tt.session) || void 0 === Qt ? void 0 : Qt.gameNameWithVariation) && void 0 !== Xt ? Xt : "",
                joinedAt: ct,
                rejoinedAt: Yt ? ct : null,
                overflow: null
              };
            yx = bt,
              function(tt, rt) {
                DM();
                const Bt = {
                  endpoint: rt,
                  roomId: tt.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new kS({
                    reconnect: (tt, rt, kt) => async function(tt, rt, Bt, kt) {
                      const {
                        roomId: St,
                        roomToken: Nt
                      } = xM(tt, rt), gt = gd;
                      if (null === gt || gt.isStopped || rU) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Lt
                      } = await OU(dU(), Bt), Yt = {
                        ...HU,
                        attachSocket: rt => Fx !== tt || 0 === tt.heldConn ? (rt.close(), null) : rM(rt, tt.endpoint, !0)
                      };
                      return Lt(Yt, tt.endpoint, St, Nt, {
                        signal: Bt,
                        onAttached: kt
                      })
                    }(Bt, tt, rt, kt),
                    releaseSeat: tt => {
                      !async function(tt, rt) {
                        const {
                          roomId: Bt,
                          roomToken: kt
                        } = xM(tt, rt);
                        try {
                          const {
                            leaveHeldSeat: rt
                          } = await dU();
                          await rt(tt.endpoint, Bt, kt)
                        } catch (St) {
                          console.warn(`${FD} the held seat of a game left while it reconnected couldn't be released`, St)
                        }
                      }(Bt, tt)
                    },
                    isLive: () => Fx === Bt && null !== yx && !rU,
                    fC: tt => {
                      ux = tt, YM()
                    },
                    onReconnected: tt => {
                      ! function(tt) {
                        const rt = Qx;
                        if (null !== rt && rt !== tt) {
                          const Bt = wx.get(rt);
                          void 0 !== Bt && wx.set(tt, Bt), Vn === rt && (Vn = tt),
                            function(tt, rt) {
                              oB === tt && (oB = rt)
                            }(rt, tt), rt.detach()
                        }
                        aU(tt)
                      }(tt)
                    },
                    onGaveUp: (tt, rt) => {
                      ! function(tt, rt, Bt) {
                        var kt, St;
                        console.warn(`${FD} gave up reconnecting (${Bt.reason}, ${Bt.attempts} attempts)`, Bt.lastError), (0, xS.reportReconnectGaveUp)(Bt, xd);
                        const Nt = null !== (kt = null === (St = yx) || void 0 === St ? void 0 : St.rejoin) && void 0 !== kt ? kt : null;
                        dM(tt, "gaveUp"), CU();
                        const gt = {
                          code: tt.dropCode,
                          name: null,
                          reason: zD,
                          canReconnect: !rt,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        eU(gt, rt ? null : Nt, !1, {
                          reasonKey: lD,
                          canPlayAgain: rt
                        })
                      }(Bt, tt, rt)
                    }
                  })
                };
                Fx = Bt, null !== px && px.conn === tt.conn && Bt.resume.onInitialInfo(px)
              }(Ot, tt.endpoint), performance.mark(fL.h), null === (wt = fn) || void 0 === wt || wt.joined(), null === (ht = Kn) || void 0 === ht || ht.joined(), (0, it._)("wasm_joined", ct), pn.reach("joined", ct), rt.warmBeforeJoin(new Uint32Array, Jk.n.Joined), setTimeout((() => {
                Qx === Ot && (0, it.t)()
              }), 0), WU(), console.info(`${FD} joined ${tt.roomName} as ${Ot.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const mt = Ax;
            Ax = null, null !== mt && uU(bt, mt.mask, mt.frames);
            const yt = Ix.get(Ot.conn);
            return Ix.clear(), void 0 !== yt && (aU(null), oU(Ot.conn, yt.code, yt.reason)), Ot
          } finally {
            var Ot;
            null === St || void 0 === St || St.removeEventListener("abort", Ut), hx === xt && pU(Qx, null), (null === (Ot = qx) || void 0 === Ot ? void 0 : Ot.join) === xt && (qx = null)
          }
          var jt
        }(tt.target, {
          signal: Yt,
          rejoin: Nt(tt.target),
          early: dt,
          pageReady: Lt
        });
        return Ut = !0, {
          kind: "joined",
          game: nt
        }
      } catch (yt) {
        if (yt instanceof DOMException && "AbortError" === yt.name || Dt()) return {
          kind: "PB"
        };
        if (rU) return {
          kind: "stopped"
        };
        if (Hx && (Hx = !1, await gt().catch((tt => {
            console.warn(`${FD} the cached traffic code could not be dropped`, tt)
          }))), !NU && null === await fd) return {
          kind: "stopped"
        };
        if (yt instanceof Qr.b) return St(yt, performance.now() - Mt), {
          kind: "failed",
          error: yt,
          reloading: !1
        };
        const tt = yt instanceof nr.b && yt.code === kt.e.outdatedVersion.code,
          rt = () => null === Qx,
          Bt = await Gi({
            site: xS.JOIN_SITE,
            error: yt,
            outdated: tt
          }, (() => {
            St(yt, performance.now() - Mt)
          }), {
            stillWanted: rt
          });
        return {
          kind: "failed",
          error: yt,
          reloading: Bt
        }
      } finally {
        var mt;
        Ut || nt.end(), lg.e.releaseHold(xt);
        const tt = null === (mt = dt) || void 0 === mt ? void 0 : mt.release();
        tt && (0, xS.reportUnusedSeat)(tt, xd)
      }
    }

    function XU(tt) {
      return tt ? function(tt, rt) {
        const Bt = tt.room.metadata;
        if ("object" !== typeof Bt || null === Bt || !("lightingOverride" in Bt)) return;
        const kt = Bt.lightingOverride;
        return "boolean" === typeof kt ? kt : null === kt ? rt : void 0
      }(tt, hr.e.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function QU(tt, rt) {
      return tt.stack = rt.stack, tt
    }

    function wU(tt) {
      return tt.session ? jd.forJoin(tt.session.gameNameWithVariation) : Promise.resolve()
    }

    function hU(tt, rt) {
      jd.ahead(tt, rt)
    }

    function OU(tt, rt) {
      return (0, MB.s)(rt), new Promise(((Bt, kt) => {
        const St = () => {
          kt((0, MB.g)(rt))
        };
        rt.addEventListener("abort", St, {
          once: !0
        }), tt.then((tt => {
          rt.removeEventListener("abort", St), Bt(tt)
        }), (tt => {
          rt.removeEventListener("abort", St), kt(tt)
        }))
      }))
    }

    function jU() {
      PU(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function PU(tt) {
      var rt, Bt, kt;
      let St = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Nt;
      (null !== Qx && FU(), EM(null === tt ? "left" : "replaced"), null === tt && pn.done(), null === (rt = Kn) || void 0 === rt || rt.left(), function() {
        const tt = Fx;
        null !== tt && dM(tt, "left")
      }(), null === Qd || Qd.left) || (Qd.left = !0, null === (Nt = (0, rr.l)()) || void 0 === Nt || Nt.socketLeft(), (0, Ut.p)({
        websocketUrl: null
      }));
      hx && (0, MB.k)(hx, new DOMException("the join was left", "AbortError")), CU(null !== tt), null === (Bt = od) || void 0 === Bt || Bt.leave();
      const gt = Qx;
      null !== tt && lg.e.setGame(tt.game), pU(null, null !== (kt = null === tt || void 0 === tt ? void 0 : tt.controller) && void 0 !== kt ? kt : null), (0, Hg.e)().leave(St), null === gt || void 0 === gt || gt.leave(), null === tt && (mU = !0, yU()), sU(0), (0, LB.f)()
    }

    function cU() {
      return null !== gd && 0 !== (gd.headerWord(dk.Z.LoadSteps) & dk.lb.PlayerBound) && Mi() && !zn.isShown()
    }

    function bU() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const rt = performance.now();
      return (0, Hk.o)(tt, rt - zx, rt - lx)
    }
    let mU = !1;

    function yU() {
      const tt = gd;
      !mU || dx || In || (mU = !1, rU || null === tt || tt.isStopped || tt.releaseLeftGame())
    }

    function FU() {
      if (null !== Un) try {
        Un.joinedGameChanging()
      } catch (tt) {
        JM(tt)
      }
    }

    function pU(tt, rt) {
      if (null !== rt && rt !== hx && (An = document.hidden), null === tt) qn.end(), rn.left();
      else if (null === Qx) {
        var Bt;
        qn.join(cU), rn.joined(performance.now(), !0 === (null === (Bt = od) || void 0 === Bt ? void 0 : Bt.runsInJoinedGame()))
      }
      tt !== Qx && FU(), Qx = tt, hx = rt, Tn.joined(tt), null === Qx && null === hx || (mU = !1), null === Qx && null === hx && lg.e.setGame(void 0)
    }

    function aU(tt) {
      pU(tt, hx)
    }

    function sU(tt) {
      const rt = gd;
      return null !== RD && !rU && null !== rt && !rt.isStopped && (!!RD(nr.i, 0, (0, nr.x)(tt)) && (Mx = !0, 0 === tt || dx || vM(rt, !1, "all"), !0))
    }

    function CU() {
      var tt, rt;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, fS.k)();
      const Bt = null !== (tt = null === (rt = yx) || void 0 === rt ? void 0 : rt.overflow) && void 0 !== tt ? tt : null;
      yx = null, null !== Bt && (0, xS.reportEventOverflow)(Bt, xd)
    }

    function VU() {
      null !== Qx || null !== hx ? jU(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : BM()
    }

    function TU(tt, rt) {
      console.warn(`${FD} the event buffer refused records in ${rt} frames (categories ${tt})`), rU || (null !== yx ? uU(yx, tt, rt) : null !== hx && function(tt, rt, Bt) {
        var kt;
        const St = function(tt, rt) {
          return null === tt ? "drop" : tt.activated ? "keep" : 0 !== (rt & dk.P.NetSession) ? "fail" : "drop"
        }((null === (kt = qx) || void 0 === kt ? void 0 : kt.join) === tt ? qx : null, rt);
        "keep" === St ? Ax = {
          mask: rt,
          frames: Bt
        } : "fail" === St && (0, MB.k)(tt, new Error("the join's net session was lost to an event overflow"))
      }(hx, tt, rt))
    }

    function uU(tt, rt, Bt) {
      const kt = tt.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      kt.frames += Bt, kt.acks++, kt.mask |= rt;
      const St = function(tt, rt, Bt) {
        if (0 === (tt & dk.P.NetSession)) return "none";
        const kt = null !== rt.rejoinedAt && Bt - rt.rejoinedAt < dg;
        return null === rt.rejoin || kt ? "fail" : "rejoin"
      }(rt, tt, performance.now());
      "none" !== St && queueMicrotask((() => {
        if (yx !== tt) return;
        const rt = "rejoin" === St && bU();
        kt.outcome = rt ? "rejoined" : "failed", eU(function(tt, rt) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: tt,
            automaticallyReconnect: rt,
            requiresRefresh: !1
          }
        }(null !== tt.rejoin, rt), tt.rejoin, rt), jU(), rt && (Jx = performance.now())
      }))
    }

    function JU() {
      vn && function(tt, rt) {
        let {
          mesh: Bt,
          worldgen: kt,
          modelPool: St
        } = tt;
        "landingPage" === rt ? (null === Bt || void 0 === Bt || Bt.stopWorkers(), null === kt || void 0 === kt || kt.stopWorker(), null === St || void 0 === St || St.stopWorkers()) : ((0, hr.h)(rt) || "inGame" === rt) && (null === Bt || void 0 === Bt || Bt.restartWorkers(), null === St || void 0 === St || St.startWorkers())
      }({
        mesh: cd,
        worldgen: hd,
        modelPool: Td
      }, hr.e.get("gameState"))
    }

    function AU(tt) {
      In = tt, Gn && qU(Gn, tt), yU()
    }

    function qU(tt, rt) {
      tt.style.visibility = rt ? "visible" : "hidden"
    }

    function zU(tt) {
      var rt;
      const Bt = tt.roomName,
        kt = null !== (rt = tt.joinOptions.lobbyName) && void 0 !== rt ? rt : null;
      return () => {
        KU(Bt, kt)
      }
    }

    function lU() {
      return Bt.e(160).then((() => Bt(55385))).then((tt => {
        let {
          invalidateGuestTrafficCode: rt
        } = tt;
        return rt()
      })).catch((tt => {
        console.warn(`${FD} the cached traffic code could not be dropped`, tt)
      }))
    }

    function oU(tt, rt, Bt) {
      var St, Nt, gt;
      let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (rU) return;
      if ((null === (St = yx) || void 0 === St ? void 0 : St.conn) !== tt) return void(null !== hx && Ix.set(tt, {
        code: rt,
        reason: Bt
      }));
      EM("lost");
      const Yt = (null === (Nt = Vn) || void 0 === Nt ? void 0 : Nt.conn) !== tt,
        {
          rejoin: Dt,
          game: dt,
          joinedAt: xt
        } = yx;
      CU(), DM();
      const nt = (0, dr.g)(rt, (0, Ug.e)(tt));
      if (console.info(`${FD} the game's connection closed with code ${rt} (${null!==(gt=nt.name)&&void 0!==gt?gt:"unrecognised"})`), rt === kt.e.gameOrPluginKick.code || Lt || (0, xS.reportDisconnect)(nt, xd, {
          closeReason: Bt,
          sinceJoinedMs: performance.now() - xt,
          game: dt
        }), nt.requiresRefresh) {
        const tt = "outdatedVersion" === nt.name,
          Bt = new Error(`the game's connection closed with code ${rt}`),
          kt = () => null === yx && null === hx;
        return void Gi({
          site: xS.JOIN_SITE,
          error: Bt,
          outdated: tt
        }, (() => {
          kt() && eU(nt, null, !1)
        }), {
          stillWanted: kt
        })
      }
      const Ut = nt.canReconnect ? Dt : null,
        Mt = null !== Ut && (nt.automaticallyReconnect || Yt && An && "inactivity" === nt.name) && bU(rt);
      eU(nt, Ut, Mt)
    }

    function eU(tt, rt, Bt) {
      var St;
      let Nt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (tU) return;
      lg.e.unwantedLeave(Bt && null !== rt && 0 === ex.size), null === (St = ox) || void 0 === St || St.abort();
      const gt = new AbortController;
      ox = gt;
      const Lt = null === rt ? null : () => {
        gt.signal.aborted || (gt.abort(), rt())
      };
      if (Bt && null !== Lt) {
        const rt = tt.code === kt.e.roomOutOfMemory.code;
        zx = performance.now(), rt && (lx = zx);
        const Bt = new vB.d(Hk.d, (() => {
          zx = performance.now(), rt && (lx = zx), Lt()
        }));
        gt.signal.addEventListener("abort", (() => {
          Bt.stop()
        }))
      }
      const Yt = {
        code: tt.code,
        name: tt.name,
        reason: tt.reason,
        reasonKey: Nt.reasonKey,
        reconnect: Lt,
        reconnecting: Bt,
        requiresRefresh: tt.requiresRefresh,
        canPlayAgain: Nt.canPlayAgain
      };
      if (ex.size > 0)
        for (const kt of [...ex]) try {
          kt(Yt)
        } catch (Dt) {
          console.error(`${FD} an unwanted-leave listener threw`, Dt)
        } else zr((0, Cr.e)(tt, null !== Lt, Bt), gt.signal).then((rt => {
          rt && (null !== Lt ? Lt() : tt.requiresRefresh && (0, wr.h)())
        }))
    }
    const HU = {
      attachSocket: tt => rM(tt),
      onConnection: tt => (Gx.add(tt), () => {
        Gx.delete(tt)
      }),
      sendRaw: (tt, rt) => {
        const Bt = Qd;
        return null !== Bt && Bt.conn === tt && fi(Bt, rt)
      },
      leaveRoom: sU,
      closeSocket: tt => {
        var rt;
        (null === (rt = Qd) || void 0 === rt ? void 0 : rt.conn) === tt && BM()
      },
      flushNet: kM
    };

    function vU(tt) {
      var rt;
      let {
        aux: Bt,
        payload: kt
      } = tt;
      null === (rt = gd) || void 0 === rt || rt.queueOptions(Bt, kt)
    }

    function IU(tt, rt) {
      vU(function(tt, rt) {
        return iL = tt ? {
          preventMovement: rt
        } : null, tt ? WL(rt) : {
          aux: Dk.hc.AdEnd,
          payload: ML
        }
      }(tt, rt))
    }

    function GU(tt) {
      var rt;
      Kx = tt, null === (rt = gd) || void 0 === rt || rt.setUiPrefs(tt)
    }

    function RU(tt, rt) {
      dd.setMaster(tt, rt)
    }

    function EU(tt) {
      var rt;
      Zx = tt, null === (rt = gd) || void 0 === rt || rt.setEnvPrefs(tt)
    }

    function tM(tt) {
      var rt;
      Xx = tt, null === (rt = gd) || void 0 === rt || rt.setLookPrefs(tt)
    }

    function rM(tt) {
      var rt;
      let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(tt.url).origin,
        kt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (tt.readyState === WebSocket.CLOSING || tt.readyState === WebSocket.CLOSED) return console.warn(`${FD} a closing or closed socket can't be attached`), null;
      const St = gd;
      if (!St || St.isStopped) return console.warn(`${FD} no core is running to attach a socket to`), tt.close(), null;
      if (null === (0, rr.l)()) return console.warn(`${FD} the game has not started to attach a socket to`), tt.close(), null;
      if (Ed > Dk.I) return console.warn(`${FD} this core has attached all the sockets it can; reload to play on`), tt.close(), null;
      if (Mx && !dx && (vM(St, !1, "all"), St.isStopped || rU)) return tt.close(), null;
      BM();
      const Nt = Ed++;
      if (!iM(St, "open", Nt, kt ? Dk.fc.Resume : 0)) return tt.close(), null;
      kt || Et.c.reset(), qx = null === hx ? null : {
        join: hx,
        conn: Nt,
        activated: !1
      }, tt.binaryType = "arraybuffer";
      const gt = new SS((() => {
          ! function(tt, rt) {
            if (Qd !== rt || tt.isStopped || null === gM(rt, AD)) return;
            rt.detach(), Qd = null, NM(tt, rt, AD, "", !0), rt.ws.close()
          }(St, Lt)
        })),
        Lt = {
          ws: tt,
          conn: Nt,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: kt,
          token: null,
          detach: () => {
            gt.dispose(), tt.removeEventListener("message", Yt), tt.removeEventListener("open", Dt), tt.removeEventListener("close", dt)
          }
        },
        Yt = tt => {
          if (tt.data instanceof ArrayBuffer) {
            var rt;
            const Bt = new Uint8Array(tt.data);
            gt.heard(), Lt.token = null !== (rt = (0, NS.b)(Bt)) && void 0 !== rt ? rt : Lt.token,
              function(tt, rt, Bt) {
                Ai(tt, (() => {
                  tt.rings.net.writeFrame(rt, Bt) || tt.crash(Jk.y, `a socket frame of ${Bt.byteLength} bytes did not fit the net-in ring`)
                }));
                const kt = tt.rings.net.cursor >= JD;
                !Hi() && (kt || tt.netWrittenSinceFrame >= uD) && vM(tt, !1, document.hidden ? "all" : "budget", !0, "socket");
                Ii(tt)
              }(St, Nt, Bt)
          }
        },
        Dt = () => {
          kt || (0, it._)("wasm_socket_open", performance.now());
          for (const rt of Lt.pending.splice(0)) tt.send(rt);
          Lt.pendingBytes = 0
        },
        dt = tt => {
          if (Qd === Lt && St.rings.net.cursor > 0 && vM(St, !1, "all"), Qd === Lt) {
            if (Lt.detach(), Qd = null, NM(St, Lt, tt.code, tt.reason) || SM(St, Lt)) return;
            iM(St, "close", Nt), LM(Nt, Lt.left), oU(Nt, tt.code, tt.reason)
          }
        };
      return tt.addEventListener("message", Yt), tt.addEventListener("open", Dt), tt.addEventListener("close", dt), Qd = Lt, null === (rt = (0, rr.l)()) || void 0 === rt || rt.socketAttached(Nt), (0, Ut.p)({
        websocketUrl: Bt
      }), Nt
    }

    function BM() {
      const tt = Qd;
      if (!tt) return;
      const rt = gd,
        Bt = tt.resume;
      Bt && (kM(), Qd !== tt) || (Qd = null, tt.detach(), tt.ws.close(), null !== rt && (SM(rt, tt) || Bt && NM(rt, tt, qD)) || (null !== rt && iM(rt, "close", tt.conn), LM(tt.conn, tt.left)))
    }

    function kM() {
      const tt = gd;
      null !== tt && !tt.isStopped && !rU && !dx && tt.rings.net.cursor > 0 && vM(tt, !1, "all")
    }

    function SM(tt, rt) {
      var Bt;
      if (!rt.resume) return !1;
      const kt = Fx;
      return null !== kt && null !== rt.token && "" !== rt.token && (kt.pendingHold = {
        conn: rt.conn,
        token: `${kt.roomId}:${rt.token}`
      }), iM(tt, "close", rt.conn), null === (Bt = (0, rr.l)()) || void 0 === Bt || Bt.socketDetached(rt.conn), !0
    }

    function NM(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Nt = gM(rt, Bt);
      if (null === Nt) return !1;
      const {
        held: gt,
        token: Lt,
        game: Yt,
        joinedAt: Dt
      } = Nt;
      if (!iM(tt, "close", rt.conn, Dk.N.Held)) return !0;
      console.warn(`${FD} the game's connection ${St?"went silent":`dropped with code ${Bt}`}, holding it`);
      const dt = {
        closeReason: kt,
        sinceJoinedMs: performance.now() - Dt,
        game: Yt
      };
      return (0, xS.reportDisconnect)((0, dr.g)(Bt), xd, dt, St ? "silent" : void 0), gt.heldConn = rt.conn, gt.dropCode = Bt, gt.pendingHold = {
        conn: rt.conn,
        token: `${gt.roomId}:${Lt}`
      }, dx || vM(tt, !1, "all"), !0
    }

    function gM(tt, rt) {
      const Bt = Fx,
        St = yx,
        Nt = tt.token;
      return null === Bt || null === St || rU || tt.left || St.conn !== tt.conn || null === Nt || "" === Nt ? null : (0, kt.l)(rt) && Bt.resume.canHoldSeat() ? {
        held: Bt,
        token: Nt,
        game: St.game,
        joinedAt: St.joinedAt
      } : null
    }

    function LM(tt, rt) {
      var Bt;
      null === (Bt = (0, rr.l)()) || void 0 === Bt || Bt.closeGame(tt), (0, UL.b)().close(tt), rt || (0, Ut.p)({
        websocketUrl: null
      })
    }

    function YM() {
      const tt = ux;
      if (null === tt) return;
      const rt = (0, rr.l)();
      rU || null === rt || rt.fC(tt) ? ux = null : performance.now() - ix.pause >= eD && (ix.pause = performance.now(), console.warn(`${FD} the cmd ring had no room for SetPaused(${tt}): written before the next frame`))
    }

    function DM() {
      const tt = Fx;
      Fx = null, null === tt || void 0 === tt || tt.resume.dispose()
    }

    function dM(tt, rt) {
      var Bt, kt;
      const {
        heldConn: St
      } = tt, Nt = tt.resume.resumingConn;
      tt.heldConn = 0, tt.pendingHold = null, Fx === tt && (Fx = null), "left" === rt ? tt.resume.leave() : tt.resume.dispose(), 0 === Tx || (null === (Bt = Qd) || void 0 === Bt ? void 0 : Bt.conn) !== Tx || "left" === rt && (null === (kt = Qx) || void 0 === kt ? void 0 : kt.conn) === Tx || MM(Tx), "gaveUp" === rt && 0 !== Nt && MM(Nt), 0 !== St && "refused" !== rt && (console.info(`${FD} the game held through its drop ${"left"===rt?"was left":"is given up"}`), null === gd || gd.isStopped || iM(gd, "close", St), LM(St, !1))
    }

    function xM(tt, rt) {
      const Bt = rt.indexOf(":");
      return {
        roomId: Bt < 0 ? tt.roomId : rt.slice(0, Bt),
        roomToken: rt.slice(Bt + 1)
      }
    }

    function nM(tt) {
      (0, Kt.logClientMeasurement)("join_preload", tt, {
        client: "wasm"
      })
    }

    function UM(tt) {
      var rt;
      px = tt;
      const Bt = tt.replayOffer && Vx !== tt.conn;
      Cx = Bt ? tt.conn : 0, ax = Bt || sx.has(tt.conn) ? 0 : tt.conn, At.admitted(), tt.conn === Tx && (Tx = 0);
      const kt = Fx;
      null !== kt && (null === (rt = yx) || void 0 === rt ? void 0 : rt.conn) === tt.conn && kt.resume.onInitialInfo(tt)
    }

    function MM(tt) {
      var rt;
      const Bt = Qd;
      (null === Bt || void 0 === Bt ? void 0 : Bt.conn) === tt && (Bt.left = !0, null === (rt = (0, rr.l)()) || void 0 === rt || rt.socketLeft(), (0, Ut.p)({
        websocketUrl: null
      }), sU(tt) ? setTimeout((() => {
        Qd === Bt && BM()
      }), nr.e) : BM())
    }

    function iM(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        St = !1;
      return Ai(tt, (() => {
        const {
          net: Nt
        } = tt.rings;
        St = "open" === rt ? Nt.writeOpen(Bt, kt) : Nt.writeClose(Bt, kt), St || tt.crash(Jk.y, `a socket ${rt} did not fit the net-in ring`)
      })), St
    }

    function WM(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Nt = "noContext" === rt ? "noContext" : "blockedAfterLoss" === rt ? "graphicsLost" : tt;
      (0, xS.showUnsupported)(Nt, "unsupported", Bt, {
        ...kt,
        decline: rt
      }, St)
    }
    const fM = 1500;

    function KM(tt) {
      return (0, hk.H)(tt) && (0, hk.K)(tt)
    }
    const ZM = "wasmNoContextWaited";

    function XM(tt, rt) {
      const Bt = (0, hk.K)(tt),
        kt = Bt ? (0, hk.Ob)() : "",
        St = (0, hk.yb)(kt) || rt && !(0, hk.Ab)(kt) ? "blockedAfterLoss" : Bt ? "noContext" : "unsupported",
        Nt = `No WebGPU or WebGL2, and WebGL1 lacks ${tt.missing.join(", ")}`;
      return {
        decline: St,
        detail: "" === kt ? Nt : `${Nt}; ${kt}`,
        details: {
          missing: tt.missing.join(",")
        },
        retries: "unsupported" !== St && vn
      }
    }
    const QM = "; again after a reload";

    function wM() {
      try {
        Zi()
      } catch (tt) {
        console.warn(`${FD} stopping before the reload threw`, tt)
      }
    }

    function hM(tt) {
      console.warn(`${FD} ${tt}: reloading once more onto the wasm client`), (0, LL.v)(), (0, xS.flushCrashReports)(wr.d).then(wr.h, wr.h)
    }

    function OM() {
      return vn && "address" !== SB.m.reason
    }

    function jM(tt, rt, Bt, kt) {
      return Nn(tt, rt, Bt, kt)
    }

    function PM() {
      null === Yn || null === gd || gd.isStopped || rU || null !== Jd || null === RD || (Jd = Yn(RD, mM, yM().follow))
    }

    function cM() {
      var tt, rt, Bt;
      return null !== (tt = null === (rt = Yd) || void 0 === rt || null === (Bt = rt.textures) || void 0 === Bt ? void 0 : Bt.files()) && void 0 !== tt ? tt : null
    }

    function bM(tt) {
      yM().follow((rt => {
        null !== rt && Promise.all([Promise.all([Bt.e(297), Bt.e(63)]).then((() => Bt(55435))), (0, LL.ab)()]).then((tt => {
          let [{
            followPagePackFiles: Bt
          }, kt] = tt;
          const St = null === kt || (0, hk.H)(kt) ? "webgl" : kt.backend;
          Bt(rt, zg.e, St, (tt => {
            zg.e.setPageFiles(tt)
          }), mM)
        }), (rt => {
          console.warn(`${FD} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, rt), tt()
        }))
      }))
    }

    function mM(tt, rt) {
      console.warn(`${FD} ${tt}`, rt)
    }

    function yM() {
      return Ld ??= new yL({
        load: tt => Promise.all([Bt.e(297), Bt.e(78)]).then((() => Bt(55444))).then((rt => {
          let {
            startPageTexturePackFeed: Bt
          } = rt;
          return Bt(mM, tt)
        })),
        store: ot.e,
        report: tt => {
          fd.then((() => {
            (0, xS.reportTexturePackFeedLoadFailure)(tt, xd)
          }))
        }
      }), Ld
    }
    const FM = tt => yM().follow(tt);

    function pM() {
      return yM().loaded()
    }
    const aM = function(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          St = 0;
        return async function(Nt, gt) {
          let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Yt = ++St,
            Dt = kt() + rt,
            dt = await
          function(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((kt => {
              const St = setTimeout((() => {
                kt(null), tt.then((tt => {
                  null !== tt && (tt.joinedWithout(), Bt(tt))
                }))
              }), rt);
              tt.then((tt => {
                clearTimeout(St), kt(tt)
              }))
            }))
          }(tt(Nt), rt, (tt => {
            Yt === St && Lt() && gt(tt, kt() + rt).catch((tt => {
              Bt("the texture pack step after the join failed", tt)
            }))
          }));
          return null === dt ? null : gt(dt, Dt)
        }
      }((tt => (0, er.j)(tt) ? yM().request() : yM().forJoin()), mL.d, mM),
      sM = function(tt, rt) {
        let Bt = !1;
        return {
          setGamePackConfirm: tt => {
            Bt = null !== tt, rt(tt)
          },
          packStep: (rt, kt, St) => tt(rt, kt, (() => Bt && St()))
        }
      }(aM, (tt => {
        yM().setGamePackConfirm(tt)
      }));

    function CM(tt) {
      sM.setGamePackConfirm(tt)
    }

    function VM() {
      if (rU || null !== Un || null === Dn || null === nn) return;
      const {
        backend: tt,
        canvas: rt,
        fallbackReason: Bt,
        adapterVendor: kt
      } = nn, St = Dn;
      Dn = null;
      try {
        Un = St({
          backend: tt,
          canvas: rt,
          fallbackReason: Bt,
          adapterVendor: kt,
          joinedGame: () => rU ? null : Qx,
          canSend: () => !rU && null !== Qx && Qx.conn === ax,
          inGame: uM,
          inFrame: () => dx,
          shaderPackReach: () => {
            var tt, rt;
            return null !== (tt = null === (rt = od) || void 0 === rt ? void 0 : rt.reachInJoinedGame()) && void 0 !== tt ? tt : null
          },
          shaderPackImpl: () => {
            var tt, rt;
            return null !== (tt = null === (rt = od) || void 0 === rt ? void 0 : rt.implInJoinedGame()) && void 0 !== tt ? tt : null
          },
          shaderPackSpotFrames: () => {
            var tt, rt;
            return null !== (tt = null === (rt = gd) || void 0 === rt ? void 0 : rt.shaderPackSpotFrames()) && void 0 !== tt ? tt : null
          },
          lH: () => Ad,
          msaa: () => xn > 1,
          writeCmd: (tt, rt, Bt) => null !== RD && RD(tt, rt, Bt),
          sendWrittenCmds: eM,
          takeFailedMeshJobs: () => {
            var tt, rt;
            return null !== (tt = null === (rt = cd) || void 0 === rt ? void 0 : rt.takeFailedMeshJobs()) && void 0 !== tt ? tt : 0
          },
          readLoadCounts: tt => {
            var rt, Bt;
            return null !== (rt = null === (Bt = gd) || void 0 === Bt ? void 0 : Bt.readLoadCounts(tt)) && void 0 !== rt && rt
          },
          readWorldgenCounts: tt => {
            var rt, Bt;
            return null !== (rt = null === (Bt = gd) || void 0 === Bt ? void 0 : Bt.readWorldgenCounts(tt)) && void 0 !== rt && rt
          },
          mainStalled: (tt, rt, Bt, kt) => {
            (0, xS.reportMainStall)(tt, rt, Bt, kt, xd)
          },
          IH: tt => {
            var rt, Bt, kt;
            return null !== (rt = null === (Bt = kn) || void 0 === Bt || null === (kt = Bt.IH) || void 0 === kt ? void 0 : kt.call(Bt, tt)) && void 0 !== rt ? rt : -1
          }
        })
      } catch (Nt) {
        console.error(`${FD} the frame telemetry didn't start`, Nt)
      }
    }

    function TM(tt, rt) {
      try {
        var Bt, kt, St;
        const Nt = Rx && null !== (Bt = null === (kt = gd) || void 0 === kt || null === (St = kt.lastHeader) || void 0 === St ? void 0 : St.renderPending) && void 0 !== Bt ? Bt : 0;
        tt && Rx && null !== gd && (0, lN.j)() && (0, lN.r)(gd.headerWord(dk.Z.GpuTimed), gd.headerWord(dk.Z.GpuFrameUs)), (0, lN.n)(rt, tt, uM() && !(null !== iL), Nt)
      } catch (Nt) {
        (0, lN.L)(), console.error(`${FD} the quality steps stopped`, Nt)
      }
    }

    function uM() {
      return null !== Qx && Vn === Qx && !rU
    }

    function JM(tt) {
      const rt = Un;
      Un = null;
      try {
        null === rt || void 0 === rt || rt.stop()
      } catch {}
      console.error(`${FD} the frame telemetry threw: it stops`, tt)
    }

    function AM(tt) {
      var rt, Bt, kt, St;
      if ((0, UL.b)().fire(tt), "message" === tt.type) {
        if (nx++, tt.Lx === Dk.Qc.ERROR && null !== hx) {
          var Nt;
          const {
            text: rt,
            dropsCache: Bt
          } = (0, dr.l)((new TextDecoder).decode(tt.payload));
          Hx ||= Bt, (null === (Nt = qx) || void 0 === Nt ? void 0 : Nt.conn) === tt.conn && (vx = rt)
        } else if (tt.Lx === dk.Pc.ResumeComplete) {
          var gt;
          Vx = tt.conn, tt.conn === Cx && (Cx = 0, ax = sx.has(tt.conn) ? 0 : tt.conn), null === (gt = Fx) || void 0 === gt || gt.resume.onResumeComplete(tt.conn)
        }
        return
      }
      tt.phase === Dk.O.Left ? Ux = tt.conn : tt.phase === Dk.O.Activated && (null === (rt = qx) || void 0 === rt ? void 0 : rt.conn) === tt.conn ? qx.activated = !0 : tt.phase === Dk.O.Resumed ? function(tt) {
        var rt, Bt;
        Tx = tt;
        const kt = Fx;
        if (null === kt || 0 === kt.heldConn || (null === (rt = Qd) || void 0 === rt ? void 0 : rt.conn) !== tt || !Qd.resume || null === yx) return;
        console.info(`${FD} the game resumed on conn ${tt}, waiting for its InitialInfo`);
        const St = kt.heldConn;
        kt.heldConn = 0, Qd.resume = !1, yx.conn = tt, (null === (Bt = cx) || void 0 === Bt ? void 0 : Bt.conn) === St && (cx = {
          conn: tt,
          info: cx.info
        }), Et.c.apply({
          shopInfo: null,
          _shopVersion: Hr.b
        })
      }(tt.conn) : tt.phase === Dk.O.Held ? function(tt) {
        var rt;
        const Bt = Fx,
          kt = null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.pendingHold) && void 0 !== rt ? rt : null;
        if (null !== Bt && null !== kt && kt.conn === tt) return Bt.pendingHold = null, Bt.heldConn = tt, Tx = 0, console.warn(`${FD} the core holds the game, reconnecting`), void Bt.resume.onDropped(kt.token);
        if (tt === Tx) {
          Tx = 0;
          const rt = gd;
          null === rt || rt.isStopped || (console.info(`${FD} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), iM(rt, "close", tt))
        }
      }(tt.conn) : tt.phase === Dk.O.Closed && (null === (Bt = Fx) || void 0 === Bt || null === (kt = Bt.pendingHold) || void 0 === kt ? void 0 : kt.conn) === tt.conn && (Fx.heldConn === tt.conn ? function(tt) {
        const rt = tt.heldConn,
          Bt = tt.dropCode;
        dM(tt, "refused"), console.info(`${FD} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          LM(rt, !1), oU(rt, Bt, "", !0)
        }))
      }(Fx) : Fx.pendingHold = null), tt.phase !== Dk.O.Held && tt.phase !== Dk.O.Left && tt.phase !== Dk.O.Closed || (sx.add(tt.conn), tt.conn === ax && (ax = 0));
      const Lt = Object.keys(Dk.O).find((rt => Dk.O[rt] === tt.phase)),
        Yt = 0 === tt.code ? "" : ` (code ${tt.code})`;
      console.info(`${FD} conn ${tt.conn}: ${null!==Lt&&void 0!==Lt?Lt:tt.phase}${Yt}, ${nx} raw messages so far`), (null === (St = Qx) || void 0 === St ? void 0 : St.conn) !== tt.conn || tt.phase !== Dk.O.Left && tt.phase !== Dk.O.Closed || aU(null), Px !== tt.conn || tt.phase !== Dk.O.Left && tt.phase !== Dk.O.Closed || (Px = null, null === Qx && null === hx && lg.e.setGame(void 0));
      for (const dt of [...Gx]) try {
        dt(tt.conn, tt.phase, tt.code)
      } catch (Dt) {
        (0, xk.j)(Dt, `${FD} a connection listener threw`)
      }
    }

    function qM(tt, rt, Bt, kt, St, Nt) {
      var gt;
      if ((0, LL.e)()) return;
      const Lt = rt === Dk.ad.WEBGPU,
        Yt = kt === Dk.ad.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        Dt = kt === Dk.ad.RESTORE_LOST,
        dt = (0, jk.i)(kn),
        xt = Lt && "lost" === Yt && function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, wB.n)((0, XB.f)()),
            Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== rt || void 0 === tt || !(0, bB.t)(tt)) && (0, NB.f)(yB, Bt, FB)
        }(null === dt || void 0 === dt ? void 0 : dt.message),
        Ut = Lt && (0, wB.r)(tn.adapter, Bt, "lost" === Yt, Dt && !xt);
      null === (gt = Wn) || void 0 === gt || gt.reload(Lt, Bt, Yt, null === dt || void 0 === dt ? void 0 : dt.message);
      const Mt = Lt && !xt ? (0, hk.Eb)(Yt, St, dt) : null;
      if (null !== Mt) {
        (0, xS.countRenderLost)(Yt, dt, tn);
        const rt = void 0 === dt ? "" : ` (${dt.message})`;
        return void tt.crash(xS.RENDER_RELOAD_SITE, new Error(`${(0,xS.renderReloadMessage)("webgpu",Yt,Bt)} and ${Mt}${rt}`))
      }
      const it = Lt ? "webgpu" : "webgl1" === Nt ? "webgl1" : "webgl";
      if ("lost" === Yt && (0, LL.E)(), !Lt) {
        if (en.gaveUp(), !(0, SB.k)()) {
          (0, xS.countRenderLost)(Yt, dt, tn);
          const rt = void 0 === dt ? "" : ` (${dt.message})`;
          return void tt.crash(xS.RENDER_RELOAD_SITE, new xS.GraphicsLostError(`${(0,xS.renderReloadMessage)(it,Yt,Bt)} and ${SB.f}${rt}`))
        }
        console.warn(`${FD} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, xS.reportRenderReload)(it, Bt, xd, {
        from: "game",
        cause: Yt,
        restoreLost: Dt,
        adapterRemembered: Ut,
        error: dt,
        context: tn,
        session: si(tt.sunShadowsHeld()),
        hiddenRestores: pB.c.restored,
        hiddenKillRetry: xt,
        hiddenRestoreFallback: kt === Dk.ad.LOST ? pB.c.fallback : null
      }), (0, LL.v)();
      const Wt = (0, nt.e)();
      let ft = !1;
      const Kt = () => {
        ft || (ft = !0, Lt && "lost" !== Yt ? oM() : Hn.reload(oM, Lt))
      };
      let Zt = null;
      const Xt = (0, nt.v)((() => {
        null !== Zt && clearTimeout(Zt), Wt ? setTimeout(Kt, lM) : Kt()
      }));
      !ft && Wt && (Zt = setTimeout((() => {
        Xt(), Kt()
      }), zM))
    }
    const zM = 9e4,
      lM = 1e3;

    function oM() {
      (0, LL.v)(), Hn.forget(), null === Qx && null === hx || (0, pS.g)(), queueMicrotask((() => {
        wM(), (0, xS.flushCrashReports)(wr.d).then(wr.h, wr.h)
      }))
    }

    function eM() {
      const tt = gd;
      null === tt || tt.isStopped || null === Qd || dx || !tt.hasPendingCommands() || vM(tt, !1, "budget")
    }

    function HM(tt) {
      var rt;
      const Bt = Qx;
      tt.persisted || null === Bt || (null === (rt = Qd) || void 0 === rt ? void 0 : rt.conn) !== Bt.conn || Qd.left || Bt.leave()
    }

    function vM(tt, rt, kt) {
      let St = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const gt = dx;
      dx = !0;
      try {
        const Lt = tt.rings.net.cursor >= JD;
        Lt && "all" !== kt && !document.hidden && Pi("backlog", `a shown tab's net-in is ${tt.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(tt, rt, kt, St, Nt, gt) {
          var Lt, Yt, Dt, dt, xt;
          if (rU) return !1;
          const nt = "animationFrame" === Nt && !gt,
            Ut = performance.now();
          if (Ai(tt, GM), rU || tt.isStopped) return !1;
          ii() && Gd("modelsIn");
          YM(), tx = performance.now();
          const Mt = tx;
          Ux = null, Mx = !1, (0, tr.J)(), null === (Lt = sd) || void 0 === Lt || Lt.beforeFrame(), Sg(tx, tt), (0, tr.C)(tx, RM), Dx = !0;
          const Wt = rt && Mi();
          var Kt;
          null !== nd && null !== pB.c.beforeFrame(nd, tx, "game", Wt) && (null === (Kt = Bn) || void 0 === Kt || Kt(tt));
          let Zt;
          const Xt = Nx;
          Nx = nt ? Sx : kx;
          try {
            Zt = tt.frame(tx, Wt, kt)
          } finally {
            Dx = !1, Nx = Xt
          }
          if (!Zt) return !1;
          const Qt = tt.lastFrameKind;
          null === (Yt = Wn) || void 0 === Yt || Yt.frame(tt, Qt, {
            enteredMs: Ut,
            coreStartMs: Mt,
            caller: Nt,
            netAll: kt,
            nested: gt,
            skippedAnimationFrames: xx
          }), gt || (xx = 0);
          dn.observe(null !== (Dt = null === (dt = tt.lastHeader) || void 0 === dt ? void 0 : dt.chunksCancelled) && void 0 !== Dt ? Dt : 0);
          const wt = (0, PB.d)(Qt);
          (function(tt) {
            null !== BY && BY.afterFrame(performance.now(), tt)
          })(wt), null === (xt = fn) || void 0 === xt || xt.frame(tt, tx), rt && (Jn = wt);
          wt && ((0, rB.c)(), (0, XB.b)(tx), gx = tx, Fn.frame(tx), qn.end());
          !gt && (0, lN.j)() && (0, lN.v)(performance.now() - Mt, nt);
          if (null !== Un) try {
            Un.frameRan(tt, tx, performance.now(), Qt)
          } catch (Ot) {
            JM(Ot)
          }
          "drawn" === Qt && Ui() && function() {
            for (const tt of [...SL]) tt()
          }();
          tt.forEachNetOut(Wi);
          const ht = Qd;
          null !== Ux && (null === ht || void 0 === ht ? void 0 : ht.conn) === Ux && fi(ht, nr.k);
          ni(tt), Tn.watching && function(tt) {
            const rt = Tn.frame(Vn, tt.headerWord(dk.Z.LoadSteps));
            if (null === rt) return;
            setTimeout((() => {
              Qx === rt && Vn !== rt && (0, it.z)()
            }), 0)
          }(tt);
          (function(tt) {
            const rt = 0 !== (tt.headerWord(dk.Z.LoadSteps) & dk.lb.JoinPreload);
            rt !== jx && (jx = rt, (0, xS.setCrashAdPreload)(rt), (0, fS.$)())
          })(tt), rt && (! function(tt) {
            var rt, kt, St, Nt, gt;
            if (null === Qx || !Mi()) return;
            const Lt = tt.headerWord(dk.Z.LoadSteps);
            null === mn || Vn === Qx && !mn.frame(tx, 0 !== (Lt & dk.pb.TerrainDrawn)) || (mn = null);
            null === yn || Vn === Qx && !yn.frame(tx) || (yn = null);
            if (0 === (Lt & dk.lb.PlayerBound)) return;
            const Yt = tt.lastHeader,
              Dt = !Rx || 0 === (null === Yt || void 0 === Yt ? void 0 : Yt.renderPending);
            !hn && Dt && (hn = !0, performance.mark(TD));
            if (Vn === Qx) return;
            const dt = null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.firstView) && void 0 !== rt ? rt : Dk.$.NotYet;
            if (Rx && dt === Dk.$.NotYet) return void(0, uS.i)();
            if (wn && (!0 !== (null === (kt = (0, rr.l)()) || void 0 === kt ? void 0 : kt.isSessionLive) || !Dt)) return;
            var xt;
            Vn = Qx, qn.shown(), (0, Hg.e)().view(), Rx && null !== yx && (0, ng.i)(yx.game, null !== (xt = tt.firstViewTerrainCodes()) && void 0 !== xt ? xt : []);
            const nt = Qx;
            if (setTimeout((() => {
                if (Qx === nt) {
                  const tt = performance.now();
                  (0, uS.h)((() => {
                    Qx === nt && (0, it.v)(tt)
                  }))
                }
              }), 0), null === (St = od) || void 0 === St || St.playable(), function() {
                clearTimeout(Xd), Xd = setTimeout((() => {
                  uM() && li((tt => {
                    let {
                      prefetchWorldgenWorker: rt
                    } = tt;
                    rt()
                  }))
                }), ID)
              }(), eB(nt, oi), wn) return;
            wn = !0, pn.done(), Fn.shown(), performance.mark(fL.e), null === (Nt = fn) || void 0 === Nt || Nt.view(), (0, UN.p)("render") && Promise.all([Bt.e(105), Bt.e(66)]).then((() => Bt(7786))).then((tt => {
              let {
                renderDebugPlayable: rt
              } = tt;
              rt()
            }), (tt => {
              console.warn("The render debug topic didn't load", tt)
            }));
            const Ut = Math.round(performance.now()),
              Mt = tt.readViewQueuedPrograms();
            null !== Mt && (0, it._)("wasm_view_links", Ut, (0, ft.wc)(Mt));
            const Wt = null === bn || null === Pn ? 0 : Math.max(0, Pn - bn),
              Kt = null === bn ? null : Math.max(0, Ut - bn),
              Zt = Rx ? tt.readFirstViewWait(Wt, null !== Kt && void 0 !== Kt ? Kt : 0) : null;
            null !== Zt && (0, it.Z)(Zt);
            let Xt = null;
            if (Rx && dt !== Dk.$.Drawn) {
              const rt = dt === Dk.$.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Bt
                } = Di(tt);
              if (console.warn(`${FD} playable at ${Ut} ms on the first view's ${rt} backstop, ${Bt}: it wasn't drawn whole in time`), Xt = {
                  backstop: rt,
                  cause: Bt
                }, (0, it._)("wasm_view_backstop", Ut, `${rt}:${Bt}`), "held_draws" === rt && (yn = function(tt, rt) {
                  const Bt = gY(tt);
                  return (0, it.W)({
                    rows: Bt,
                    atView: !0
                  }), 1 === Bt.length && Bt[0].value.startsWith("held_n:") ? new NY(tt, rt) : null
                }((() => tt.takeHeldRows()), Ut)), "long" === rt) {
                var Qt, wt;
                const rt = null !== (Qt = null === (wt = yx) || void 0 === wt ? void 0 : wt.game) && void 0 !== Qt ? Qt : "";
                mn = new aS.d((() => {
                  const {
                    cause: Bt,
                    census: kt
                  } = Di(tt);
                  (0, xS.reportFirstViewNoTerrain)(rt, Bt, kt, xd), (0, kB.s)("noTerrain")
                }))
              }
            } else console.info(`${FD} playable at ${Ut} ms${Rx?"":" (no renderer)"}`);
            null === (gt = Wn) || void 0 === gt || gt.playable({
              at: Ut,
              sinceBoundMs: Kt,
              rendererBound: Rx,
              shownBy: Xt
            }), setTimeout(Ln, 0), (0, xB.g)().catch((tt => {
              console.error(`${FD} item sprites didn't load, so item particles show the missing texture`, tt)
            })), ag.e.warm()
          }(tt), wt && null !== Qx && 0 !== (tt.headerWord(dk.Z.LoadSteps) & dk.pb.MeshLanded) && (un = Qx), (0, sg.j)(null !== Qx && un === Qx && Vn !== Qx), (0, sg.m)(null !== Qx), (0, sg.o)(null !== Qx && Vn === Qx));
          (0, Jk.T)(tt, {
            worldgen: hd,
            mesh: cd
          }),
          function(tt) {
            tt.forEachEvent(gg);
            for (const rt of Ng) try {
              (0, tg.c)(rt)
            } catch (Ot) {
              if ((0, xk.e)(Ot)) {
                tt.crashOn(Jk.l, Ot);
                break
              }
              console.error(`${Bg} an input action listener threw`, Ot)
            }
            Ng.length = 0
          }(tt), St && (0, jB.e)();
          return !tt.isStopped
        }(tt, rt, "all" === kt || Lt, St, Nt, gt)
      } finally {
        dx = gt, gt || (Bx = performance.now(), yU())
      }
    }

    function IM(tt) {
      console.error(`${FD} a frame-start listener threw`, tt)
    }

    function GM() {
      var tt, rt, Bt, kt;
      null === (tt = Vd) || void 0 === tt || tt.drain(RD, ED), null === (rt = qd) || void 0 === rt || rt.drain(RD), null === (Bt = zd) || void 0 === Bt || Bt.drain(performance.now()), gn(RD), null === (kt = Jd) || void 0 === kt || kt.drain()
    }

    function RM(tt) {
      console.error(`${FD} a before-frame listener threw`, tt)
    }

    function EM(tt) {
      var rt, Bt;
      const kt = gd;
      if (null === kt) return;
      if (ki()) return void Fn.shown();
      const St = Fn.end(tt, performance.now());
      if (null === St) return;
      const {
        cause: Nt,
        census: gt,
        loadSteps: Lt
      } = Di(kt), Yt = {
        cause: Nt,
        bound: 0 !== (Lt & dk.lb.PlayerBound),
        preload: 0 !== (Lt & dk.lb.JoinPreload),
        startupLoaded: Mi(),
        renderPending: null !== (rt = null === (Bt = kt.lastHeader) || void 0 === Bt ? void 0 : Bt.renderPending) && void 0 !== rt ? rt : 0,
        wait: kt.readFirstViewWait(0, 0),
        canvasEmpty: null !== nn && (0, sS.g)(nn.element, nn.canvas)
      };
      Yt.bound && null === Yt.wait && console.warn(`${FD} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, xS.reportFirstViewUnshown)(Cn, St, Yt, gt, xd), "hidden" !== tt && "pagehide" !== tt || (0, xS.flushCrashReports)(wr.d)
    }

    function ti() {
      document.hidden ? (An = !0, EM(Bi())) : Fn.pageShown(performance.now())
    }

    function ri() {
      EM(document.hidden ? Bi() : "pagehide")
    }

    function Bi() {
      return (0, zk.d)(performance.now()) ? "ad" : "hidden"
    }

    function ki() {
      var tt;
      return !0 === (null === (tt = gd) || void 0 === tt ? void 0 : tt.isStopped) || rU || (0, LL.e)()
    }

    function Si() {
      var tt, rt, Bt;
      return null !== (tt = null !== (rt = null === (Bt = yx) || void 0 === Bt ? void 0 : Bt.game) && void 0 !== rt ? rt : Ox) && void 0 !== tt ? tt : ""
    }

    function Ni() {
      an || (an = !0, pn.start(performance.now(), document.hidden, Ud && null !== gd ? "core_ready" : "boot") && (sn = !0, document.addEventListener("visibilitychange", Li), window.addEventListener("pagehide", Yi), vn && (Yt.g.subscribe("leftPlayPage", (() => {
        gi("left")
      })), Yt.g.subscribe("joinFailed", (() => {
        pn.done()
      }))), (0, xS.warmCrashCounts)()))
    }

    function gi(tt) {
      var rt, Bt;
      if (ki() || "left" !== tt && vn && !(0, qk.d)(window.location.pathname)) return void pn.done();
      const kt = performance.now(),
        St = pn.end(tt, kt);
      if (null === St) return;
      const Nt = null !== (rt = null === (Bt = (0, nt.b)()) || void 0 === Bt ? void 0 : Bt.endedAt) && void 0 !== rt ? rt : null,
        gt = (0, nt.e)() ? "showing" : null !== Nt && Nt >= kt - St.waitedMs ? "shown" : "none";
      (0, xS.reportBootUnshown)(Si(), St, {
        matchmaking: (0, YB.d)(),
        pack: (0, Wt.c)(),
        videoAd: gt
      }, xd), "hidden" !== tt && "pagehide" !== tt || (0, xS.flushCrashReports)(wr.d)
    }

    function Li() {
      document.hidden ? gi("hidden") : pn.pageShown(performance.now())
    }

    function Yi() {
      gi(document.hidden ? "hidden" : "pagehide")
    }

    function Di(tt) {
      const rt = (0, rr.l)(),
        Bt = (0, rr.A)(),
        kt = null === rt || null === Bt ? null : Bt.readDrawCensus(rt.api),
        St = tt.headerWord(dk.Z.LoadSteps);
      return {
        cause: (0, aS.k)(St, kt),
        census: kt,
        loadSteps: St
      }
    }
    const di = {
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

    function xi(tt) {
      return Object.entries(di).filter((rt => {
        let [Bt] = rt;
        return 0 !== (tt & dk.pb[Bt])
      })).map((tt => {
        let [, rt] = tt;
        return rt
      }))
    }

    function ni(tt) {
      var rt;
      if (wn) return void
      function(tt) {
        var rt;
        const Bt = !0 === (null === (rt = qx) || void 0 === rt ? void 0 : rt.activated) ? qx.join : null,
          kt = jn.take(tt.headerWord(dk.Z.LoadSteps), {
            activated: Bt,
            joining: hx,
            joined: null !== Qx
          });
        if (0 === kt) return;
        const St = performance.now();
        for (const Nt of xi(kt))(0, it.H)(Nt, St)
      }(tt);
      if (null === Pn && Mi() && (Pn = performance.now()), null === Qx || 0 === (tt.headerWord(dk.Z.LoadSteps) & dk.lb.PlayerBound) ? bn = null : bn ??= performance.now(), null === hx && null === Qx) return;
      null === Pn || cn || (cn = !0, (0, it._)("wasm_startup_loaded", Pn));
      let Bt = 0;
      null !== Qx ? Bt = -1 : !0 === (null === (rt = qx) || void 0 === rt ? void 0 : rt.activated) && (Bt = ~dk.pb.TerrainDrawn);
      const kt = tt.headerWord(dk.Z.LoadSteps) & Bt & ~On;
      if (0 === kt) return;
      On |= kt;
      const St = performance.now();
      0 !== (kt & dk.pb.PlayerChunk) && (pn.done(), Fn.playerChunk(St, document.hidden), Cn = Si(), (0, xS.warmCrashCounts)());
      for (const Nt of xi(kt))(0, it._)(Nt, St)
    }

    function Ui() {
      return Rx && Mi()
    }

    function Mi() {
      return ld && ii()
    }

    function ii() {
      return null === Vd || Vd.startupDone
    }

    function Wi(tt, rt) {
      const Bt = Qd;
      (null === Bt || void 0 === Bt ? void 0 : Bt.conn) === tt ? fi(Bt, rt) : fx++
    }

    function fi(tt, rt) {
      const {
        ws: Bt
      } = tt;
      return Bt.readyState === WebSocket.OPEN ? (Bt.send(rt), !0) : Bt.readyState === WebSocket.CONNECTING && tt.pendingBytes + rt.byteLength <= oD ? (tt.pending.push(rt.slice()), tt.pendingBytes += rt.byteLength, !0) : (fx++, !1)
    }

    function Ki() {
      return null !== Qx && Ui()
    }

    function Zi() {
      var tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, ft, Kt;
      rU = !0, zn.stop(), qn.end(), (0, sL.endLookDebugTake)(), BY = null, DM(), (0, tr.G)().unlockPointer(), (0, tr.E)(null), null === (tt = Cd) || void 0 === tt || tt(), Cd = null, null === (rt = (0, rr.A)()) || void 0 === rt || rt.followCursorAim(null), (0, jB.J)(), (0, rr.h)(), dd.stop(), null === (Bt = Zn) || void 0 === Bt || Bt(), Zn = null, null === (kt = Xn) || void 0 === kt || kt(), Xn = null, null === (St = Qn) || void 0 === St || St(), Qn = null, (0, Hg.l)(), null === (Nt = Un) || void 0 === Nt || Nt.stop(), Un = null, null === (gt = Mn) || void 0 === gt || gt.stop(), Mn = null, (0, JS.j)(null), null === (Lt = wd) || void 0 === Lt || Lt(), wd = null, null === (Yt = hd) || void 0 === Yt || Yt.stop(), hd = null, null === (Dt = cd) || void 0 === Dt || Dt.stop(), cd = null, null !== (dt = Yd) && void 0 !== dt && null !== (xt = dt.textures) && void 0 !== xt && xt.assets && (0, Ag.m)(null), null === (nt = Yd) || void 0 === nt || nt.stop(), Yd = null, Dd = null;
      const Zt = bd;
      bd = null, Zt && (Zt.stop(), ui(Zt)), null === (Ut = qd) || void 0 === Ut || Ut.dispose(), qd = null, null === (Mt = zd) || void 0 === Mt || Mt.dispose(), zd = null, Vd = null, null === (it = ud) || void 0 === it || it(), ud = null, null === (Wt = pd) || void 0 === Wt || Wt(), pd = null, null !== Yx && (clearTimeout(Yx), Yx = null), null === (ft = sd) || void 0 === ft || ft.stop(), sd = null, jU(), lg.e.release(), BM();
      const Xt = Jd;
      Jd = null;
      try {
        null === Xt || void 0 === Xt || Xt.dispose()
      } catch (Qt) {
        console.warn(`${FD} the sky's images didn't release`, Qt)
      }(0, Cg.j)(null), null === (Kt = Sd) || void 0 === Kt || Kt.pagePreviews().endSession(null === (0, vr.n)())
    }

    function Xi(tt) {
      if (!(0, Dt.g)() || null !== gU) return;
      let rt = null,
        Bt = null,
        kt = !1,
        St = !1;
      const Nt = {
        cancel: () => {
          var tt;
          kt = !0, St || (0, Hg.e)().releaseHeld(), null !== rt && (clearTimeout(rt), rt = null), null === (tt = Bt) || void 0 === tt || tt(), Bt = null, gU === Nt && (gU = null)
        }
      };
      gU = Nt;
      let gt = performance.now();
      const Lt = () => {
          rt = setTimeout(Yt, 500)
        },
        Yt = () => {
          var Yt, dt;
          if (rt = null, kt) return;
          const xt = (nt = function(tt) {
            var rt, Bt;
            const kt = gd;
            return {
              on: (0, Dt.g)(),
              playPage: vn,
              sessionLive: Ud && null !== kt && !kt.isStopped && !rU && !NU,
              inGame: null !== Qx || null !== hx || null !== qx,
              replay: tt,
              leaveShown: null !== ox || null !== Fx,
              socketOpen: null !== Qd && !Qd.left,
              leaveUnwalked: Mx || dx || Dx,
              previewsOpen: null !== Sd && !Sd.pagePreviews().canDropInstance(),
              previewsStopped: null !== (rt = null === (Bt = Sd) || void 0 === Bt ? void 0 : Bt.pagePreviews().isStopped) && void 0 !== rt && rt,
              loaderCan: (0, Ir.b)()
            }
          }(tt())).on ? nt.playPage ? nt.sessionLive ? nt.inGame ? {
            reason: "inGame",
            wait: "never"
          } : nt.replay ? {
            reason: "replay",
            wait: "never"
          } : nt.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : nt.loaderCan ? nt.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : nt.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : nt.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : nt.previewsOpen ? {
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
          var nt;
          if (null === xt) return St = !0, Nt.cancel(), void
          function() {
            var tt, rt, Bt, kt, St, Nt, gt, Lt;
            const Yt = gd;
            if (null === Yt) return;
            const Dt = performance.now();
            let dt = null;
            try {
              dt = (0, vr.q)()
            } catch {
              dt = null
            }
            const xt = null === dt ? 0 : dt.buffer.byteLength / 1048576;
            Yt.retire(), Zi(), null === (tt = SU) || void 0 === tt || tt(), SU = null;
            const nt = null === (rt = null === (Bt = Sd) || void 0 === Bt ? void 0 : Bt.pagePreviews().dropInstance()) || void 0 === rt || rt;
            null === (kt = kU) || void 0 === kt || null === (St = kt.__destroy_into_raw) || void 0 === St || St.call(kt), kU = null, (0, Bk.C)(null), gd = null, nd = null, RD = null, ED = null, Rx = !1, kn = null, (0, cB.e)(null), Ex = null, nn = null, od = null, ld = !1, fU.forgetInstance(), null === (Nt = Sd) || void 0 === Nt || Nt.pageBuiltInAnimationPack().forgetInstance(), null === (gt = IB.wasmNetReady) || void 0 === gt || gt.call(IB, (() => 0)), delete window[QL], md = null;
            const Ut = Rn;
            if (Rn = null, En = null === Ut ? 0 : aB(Ut), null === (Lt = Gn) || void 0 === Lt || Lt.remove(), Gn = null, !nt) return void hM("the previews kept the page's renderer as the core recycled");
            try {
              var Mt;
              null === (Mt = dt) || void 0 === Mt || Mt.grow(0)
            } catch (it) {
              console.warn(`${FD} the old core's memory would not detach its views`, it)
            }
            if ((0, PL.g)(), !(0, Ir.u)()) return void hM("the loader kept the core's instance as it recycled");
            dt = null, Ud = !1, fd = Wd(), rU = !1, NU = !0, LU++, dd.resume(), (0, LL.b)(), globalThis.__bloxdCoreRecycles = LU, console.info(`${FD} core recycled: ${xt.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-Dt)} ms`)
          }();
          const Ut = null !== (Yt = null === (dt = Sd) || void 0 === dt ? void 0 : dt.pagePreviews()) && void 0 !== Yt ? Yt : null;
          if ("previews" !== xt.wait || null === Ut) return "poll" !== xt.wait || performance.now() - gt >= 15e3 ? (Nt.cancel(), void console.info(`${FD} core kept: ${xt.reason}`)) : void Lt();
          Bt = Ut.onIdle((() => {
            Bt = null, kt || (gt = performance.now(), Lt())
          }))
        };
      (0, Dt.e)().then((tt => {
        if (!kt) {
          if (null !== tt) return Nt.cancel(), void console.info(`${FD} core kept: ${tt}`);
          gt = performance.now(), Lt()
        }
      }))
    }

    function Qi() {
      dd.freeSounds()
    }

    function wi() {
      var tt;
      if (null === (tt = gU) || void 0 === tt || tt.cancel(), !NU) return;
      NU = !1;
      const rt = performance.now();
      iU(BU, (() => {})), fd.then((tt => {
        console.info(`${FD} core rebooted after recycle ${LU}: ${null===tt?"failed":"running"} in ${Math.round(performance.now()-rt)} ms`)
      }))
    }

    function Oi(tt, rt) {
      var Bt, kt;
      const St = null !== (Bt = null === (kt = bd) || void 0 === kt ? void 0 : kt.details()) && void 0 !== Bt ? Bt : {},
        Nt = tt.site === aD || tt.site === sD || tt.site === xS.RENDER_RELOAD_SITE || tt.site === CD ? tt.error instanceof WebAssembly.RuntimeError || tt.error instanceof Zk.e : !(0, hk.L)(tt.error) && (0, Jk.P)(tt);
      Nt && tt.error instanceof Error && (0, vr.O)(tt.error);
      const gt = Nt || tt.site === Jk.A ? (0, xS.readTrap)(tt.error) : null,
        Lt = null !== gt && (0, Uk.g)(gt.kind, gt.refusedBytes) ? gt.refusedBytes : 0,
        Yt = (0, LS.k)(),
        Dt = null === md ? (0, yg.n)(function() {
          try {
            return (0, vr.q)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Lt, Yt) : md.ceilingMayRefuse(Lt, Yt),
        dt = Lt > 0 && !Dt && OM() && !(0, LL.e)() ? (0, LS.m)() : void 0;
      var xt;
      if (Zi(), (0, LL.e)()) return Hn.releaseNow(), console.warn(`${FD} the session stopped at ${tt.site} as the page reloads`, tt.error), void((0, hk.L)(tt.error) || (null === (xt = tt.header) || void 0 === xt ? void 0 : xt.lastError) === Dk.Q.CoreBusy || (0, xS.reportStoppedCore)(tt, rt, gt, {
        memoryDetails: St,
        memoryStep: dt
      }));
      (0, xS.showCrash)(tt, rt, gt, {
        memoryDetails: St,
        memoryStep: dt
      })
    }

    function ji(tt) {
      var rt, Bt;
      let {
        text: kt,
        reload: St,
        stillBlocked: Nt
      } = tt;
      if (tU) return;
      tU = !0, (0, xS.reportNoGraphicsScreen)(kt, "final"), pn.done(), (0, fS.nb)(), null === (rt = ox) || void 0 === rt || rt.abort(), ox = null, lg.e.release();
      const gt = vn ? null !== (Bt = kt.cancel) && void 0 !== Bt ? Bt : "general:back" : null;
      !async function(tt, rt, Bt) {
        let kt = tt;
        for (; await zr(kt) && rt;) {
          if (null === Bt || CB(!1) || CB(!0)) return void(0, wr.h)();
          kt = Bt
        }
        vn && (0, wr.e)("/")
      }({
        ...kt,
        cancel: gt
      }, St, null === Nt ? null : {
        ...Nt,
        cancel: gt
      })
    }

    function Pi(tt, rt) {
      const Bt = performance.now();
      return !(Bt - ix[tt] < eD) && (ix[tt] = Bt, console.warn(`${FD} ${rt}`), !0)
    }

    function ci(tt) {
      const {
        input: rt,
        net: Bt,
        worker: kt
      } = tt.rings, St = tt.optionsDropped, Nt = rt.dropped + St + Bt.dropped + kt.dropped + fx;
      Nt !== Wx && Pi("dropped", `${Nt} records dropped so far (input ${rt.dropped}, options ${St}, net ${Bt.dropped}, worker ${kt.dropped}, net-out ${fx})`) && (Wx = Nt)
    }

    function bi() {
      var tt, rt;
      const Bt = (0, WS.h)();
      if (null === Bt) return null;
      const kt = (0, eg.g)((0, FS.j)(Bt), (0, Hg.e)().distanceCeiling());
      return {
        ...kt,
        horizontal: Math.min(kt.horizontal, null !== (tt = null === (rt = bd) || void 0 === rt ? void 0 : rt.shedDistanceInUse()) && void 0 !== tt ? tt : 1 / 0)
      }
    }

    function mi(tt) {
      var rt;
      return (null === (rt = Rn) || void 0 === rt ? void 0 : rt.surface) === tt
    }

    function yi() {
      (0, mB.i)() && mx()
    }
    const Fi = new WeakSet;

    function ai(tt) {
      try {
        var rt, Bt;
        const kt = (0, GB.h)(),
          {
            bufferWidth: St,
            bufferHeight: Nt
          } = (0, GB.j)(kt);
        return {
          backend: rk.c[tt],
          device: (0, QS.b)(),
          reach: null === Qx ? null : null !== (rt = null === (Bt = od) || void 0 === Bt ? void 0 : Bt.reachInJoinedGame()) && void 0 !== rt ? rt : null,
          pixelN: kt.n,
          pixels: St * Nt,
          samples: xn
        }
      } catch (kt) {
        return console.warn("Failed to read what the page draws for its GPU memory", kt), null
      }
    }

    function si(tt) {
      var rt, Bt;
      return {
        samples: Rx ? xn : null,
        sunShadows: tt,
        renderDistance: null !== (rt = null === (Bt = bi()) || void 0 === Bt ? void 0 : Bt.horizontal) && void 0 !== rt ? rt : null
      }
    }

    function Ci(tt) {
      Ox = tt, (0, fS.$)()
    }

    function Vi() {
      var tt, rt, Bt;
      const kt = bi();
      return {
        ...null === (tt = bd) || void 0 === tt ? void 0 : tt.pageKillSnapshot(),
        renderDistance: null !== (rt = null === kt || void 0 === kt ? void 0 : kt.horizontal) && void 0 !== rt ? rt : null,
        renderDistanceVertical: null !== (Bt = null === kt || void 0 === kt ? void 0 : kt.vertical) && void 0 !== Bt ? Bt : null,
        chunkCap: yd,
        budgetBasis: Fd,
        renderBackend: (0, LL.M)(),
        adPreload: jx,
        ...(0, Hg.e)().snapshot(),
        ...LU > 0 && {
          coreRecycles: LU
        },
        ...(0, Rt.g)(),
        ...(0, wL.e)(),
        ...(0, KS.b)(Ox)
      }
    }

    function Ti() {
      var tt, rt, Bt, kt;
      if (null === bd) return NU ? function() {
        const tt = new pL.e(null, {
            storedChunks: () => 0,
            gpuBytes: () => En,
            jsHeapBytes: pL.m,
            jsHeapFloorBytes: (0, pL.l)((0, wS.e)())
          }),
          rt = (0, vr.L)() ? (0, vr.q)().buffer.byteLength : 0;
        return tt.read(rt), {
          wasmMainMiB: Math.round(rt / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: LU,
          ...tt.snapshot(),
          renderBackend: (0, LL.M)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const St = null !== (tt = null === (rt = nn) || void 0 === rt ? void 0 : rt.canvas) && void 0 !== tt ? tt : null;
      return {
        ...bd.pageKillSnapshot(),
        renderBackend: (0, LL.M)(),
        canvasW: null !== (Bt = null === St || void 0 === St ? void 0 : St.width) && void 0 !== Bt ? Bt : null,
        canvasH: null !== (kt = null === St || void 0 === St ? void 0 : St.height) && void 0 !== kt ? kt : null,
        canvasMP: null === St ? null : Math.round(St.width * St.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === St ? null : xn,
        ...LU > 0 && {
          coreRecycles: LU
        }
      }
    }

    function ui(tt) {
      var rt;
      console.info(`${FD} wasm memory at the session's end`, tt.details());
      const {
        wasmMainMiB: Bt,
        wasmWorkersMiB: kt,
        peakStoredChunks: St
      } = tt.pageKillSnapshot(), Nt = navigator.deviceMemory;
      (0, Kt.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: Bt,
        wasmWorkersMiB: kt,
        peakStoredChunks: St
      }, {
        client: "wasm",
        renderBackend: null !== (rt = (0, LL.M)()) && void 0 !== rt ? rt : "none",
        os: (0, ZS.getOperatingSystem)(),
        deviceMemory: String(null !== Nt && void 0 !== Nt ? Nt : "unreported")
      })
    }

    function Ji() {
      null !== bd && (bd.refreshStats(), ui(bd))
    }

    function Ai(tt, rt) {
      if (!tt.isStopped) try {
        rt()
      } catch (Bt) {
        tt.crash(Jk.E, Bt)
      }
    }

    function qi() {
      return Od ??= Bt.e(98).then((() => Bt(55451))).catch((tt => {
        throw Od = null, tt
      })), Od
    }
    async function zi() {
      const {
        createWorldgenWorker: tt,
        worldgenWorkerReady: rt
      } = await qi();
      return await rt(), tt
    }

    function li(tt) {
      var rt;
      null === (rt = Od) || void 0 === rt || rt.then(tt, (() => {}))
    }
    const oi = {
        joined: () => Qx,
        halted: () => rU
      },
      ei = {
        count: 0
      };

    function Hi() {
      return performance.now() - Math.max(Bx, kx) >= HD
    }

    function vi(tt) {
      const rt = document.hidden || Lx ? "all" : "budget";
      Lx = !0;
      const Bt = vM(tt, !1, rt, !0, "starved");
      var kt;
      Bt && (ci(tt), null === (kt = bd) || void 0 === kt || kt.afterFrame());
      return Bt
    }

    function Ii(tt) {
      tt.isStopped || 0 === tt.rings.net.cursor || Hi() && !vi(tt) || tt.rings.net.cursor > 0 && performance.now() - kx >= HD / 2 && function(tt) {
        Yx ??= setTimeout((() => {
          Yx = null, Ii(tt)
        }), HD)
      }(tt)
    }

    function Gi(tt, rt) {
      return async function(tt, rt, Bt) {
        let {
          stop: kt,
          stillWanted: St,
          beforeReload: Nt
        } = Bt;
        const gt = await (0, xg.j)(tt, {
          stillWanted: St,
          beforeReload: async () => {
            kt(), await Promise.all([(0, xS.flushCrashReports)(wr.d), null === Nt || void 0 === Nt ? void 0 : Nt()])
          },
          reload: wr.h
        });
        return gt || rt(), gt
      }(tt, rt, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Zi
      })
    }
    let Ri = !1;

    function Ei() {
      return Ri = !0, async function(tt, rt, kt) {
        const {
          gamePackSource: St
        } = await Bt.e(161).then((() => Bt(44392)));
        await sM.packStep(tt, ((Bt, Nt) => Bt.packForGame(tt, St(rt), Nt, kt)), kt)
      }(...arguments)
    }

    function tW(tt) {
      ! function(tt, rt) {
        tt((tt => {
          null === tt || void 0 === tt || tt.subscribe((tt => {
            let {
              pack: Bt,
              gameSource: kt
            } = tt;
            rt(null === kt || null === Bt ? null : {
              pack: Bt,
              source: "" === kt ? null : kt
            })
          }))
        }))
      }(FM, tt)
    }
    let rW = !1,
      BW = null,
      kW = !1,
      SW = !1;

    function NW() {
      var tt;
      rW || (rW = !0, Tr = (tt, rt) => (0, cr.w)(br.d.get().getCurrentLanguageCode(), tt, rt), MU("play", Xr), (0, Ut.n)(new KW), Lt.gameBridge.attach(Dr), xW().catch((() => {})), (0, rr.D)((tt => {
        Fr(tt.setTextHost)
      })), tt = YW, ex.add(tt), function(tt) {
        for (const rt of vd) tt(rt);
        Id.add(tt)
      }((tt => {
        LW(gW[tt])
      })))
    }
    const gW = {
      booted: Nt.n.INITIALISE_NOA,
      texturesIn: Nt.n.REGISTRATION,
      modelsIn: Nt.n.SETUP_LIFEFORMS
    };

    function LW(tt) {
      Yt.g.Fx("matchmakeAndPlayStepCompleted", {
        step: tt,
        totalSubSteps: 1
      })
    }

    function YW(tt) {
      if (!kW) return;
      const {
        gameNameWithVariation: rt,
        lobbyName: Bt
      } = (0, Ut.b)();
      if (tt.code === kt.e.serverUpdating.code && !(0, Ut.i)()) return (new KW).leaveLive(), void dW(rt, Bt);
      Ht.e.leftGame(rt, tt.code), Yt.g.Fx("unwantedLeftGame", {
        reason: DW(tt),
        requiresRefresh: tt.requiresRefresh,
        canReconnect: null !== tt.reconnect,
        automaticallyReconnect: tt.reconnecting,
        canPlayAgain: tt.canPlayAgain,
        gameNameWithVariation: rt,
        lobbyName: Bt,
        leaveCode: tt.code
      }), (new KW).leaveLive()
    }

    function DW(tt) {
      return null !== tt.reasonKey ? {
        translationKey: tt.reasonKey
      } : "gameOrPluginKick" === tt.name ? (0, lr.d)(tt.reason) : `You have disconnected from the server.\n${tt.reason}`
    }

    function dW(tt, rt) {
      var kt;
      kt = (0, dt.z)(tt, rt), Promise.resolve().then((() => Bt(1977))).then((tt => {
        let {
          navigatePreserveSearch: rt
        } = tt;
        rt(kt)
      })).catch((tt => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", tt), (0, wr.e)(kt)
      }))
    }

    function xW() {
      return BW ??= Promise.all([Bt.e(101), Bt.e(103), Bt.e(102), Bt.e(104), Bt.e(100), Bt.e(121), Bt.e(344), Bt.e(345), Bt.e(307), Bt.e(110), Bt.e(332), Bt.e(124), Bt.e(302), Bt.e(125), Bt.e(64)]).then((() => Bt(44347))).then((tt => {
        try {
          tt.attachPlayGameSources()
        } catch (rt) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", rt),
            function(tt) {
              fd.then((rt => {
                null === rt || rt.isStopped || rU ? console.warn(`${FD} the play sources threw as they attached, after the client stopped`, tt) : Oi({
                  site: CD,
                  error: tt,
                  header: null
                }, xd)
              }))
            }(rt), rt
        }
      }), (tt => {
        throw BW = null, new rr.e(tt)
      })), BW
    }

    function nW() {
      const tt = (0, xr.g)().catch((tt => {
        throw new rr.e(tt)
      }));
      return Promise.all([xW(), tt]).then((() => {}))
    }
    async function UW(tt, rt) {
      NW(), Ri = !0, kW = !0;
      let Bt = {
          place: tt.place,
          matchedAt: tt.matchedAt
        },
        gt = tt.place.gameNameWithVariation;
      const Lt = (0, nt.e)();
      let Yt = null;
      const Dt = await ZU({
        matchmake: async () => {
          let rt = Bt;
          if (Bt = null, null === rt) {
            const Bt = await tt.rematch();
            if (Bt.isError()) throw Yt = Bt.asError().forward(), new Error(Bt.asError().message);
            rt = {
              place: Bt.getValue(),
              matchedAt: performance.now()
            }
          }
          gt = rt.place.gameNameWithVariation, await (0, Wt.f)();
          return {
            target: await (0, Mr.h)(tt.userContext, rt.place, pM(), Lt),
            matchedAt: rt.matchedAt,
            freshMs: Mr.d
          }
        },
        pageReady: nW,
        onFailure: (tt, rt) => {
          null === Yt && function(tt, rt) {
            pn.done(), (0, xS.reportPageJoinFailure)(tt, xd, rt)
          }(tt, {
            sinceJoinStartMs: rt,
            game: gt
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => tt.userContext.invalidateTrafficCode(),
        signal: rt
      });
      switch (Dt.kind) {
        case "joined":
          if (Lt) {
            setTimeout((() => {
              At.ready()
            }), 0);
            const {
              game: tt
            } = Dt;
            (0, nt.v)((() => {
              tt.endJoinAd() && ((0, it.G)(), At.adEnded())
            }))
          }
          return SW || (SW = !0, ot.i.setItem(zt.mc, ot.i.getItem(zt.mc) + 1), (0, lt.is99NightsCrazyGamesBundle)() && ot.i.setItem(zt.lc, ot.i.getItem(zt.lc) + 1)), kW ? (LW(Nt.n.CONNECT_TO_GAME_SERVER), LW(Nt.n.SHADER_PACK), function() {
            var tt, rt;
            return null !== (tt = null === (rt = od) || void 0 === rt ? void 0 : rt.runsInJoinedGame()) && void 0 !== tt && tt
          }() && (0, qt.reportShaderPackSession)(tt.userContext, gt).catch((tt => {
            console.error("Failed to report the shader pack session", tt)
          })), function() {
            const tt = function() {
              var tt, rt;
              return null !== (tt = null === (rt = od) || void 0 === rt ? void 0 : rt.couldntRunInJoinedGame()) && void 0 !== tt ? tt : null
            }();
            null !== tt && (0, qt.reportShaderPackCouldntRun)(tt)
          }(), St.b.value(void 0)) : fW("The server ended the game as it joined");
        case "failed":
          if (!Dt.reloading) {
            if (null !== Yt) return Yt;
            if ((Dt.error instanceof nr.n || Dt.error instanceof nr.b) && Dt.error.code === kt.e.serverUpdating.code) {
              if (rt.aborted) return fW("Left the game while it loaded");
              const {
                gameNameWithVariation: tt,
                lobbyName: Bt
              } = (0, Ut.b)();
              return dW(tt, Bt), fW("The server is updating")
            }
            return Dt.error instanceof Qr.b ? St.b.errorWithCode(Dt.error.messageKey, Nt.n.SHADER_PACK, {
              severity: "medium"
            }) : St.b.errorWithCode(function(tt) {
              if (tt instanceof nr.u || tt instanceof Gt.f) return tt.message;
              if (MW(tt)) return (0, dr.k)(tt.code, tt.serverText);
              return dr.d
            }(Dt.error), Nt.n.CONNECT_TO_GAME_SERVER, {
              error: iW(Dt.error) ? Dt.error : void 0,
              severity: WW(Dt.error),
              gameServerUnreachable: (0, Ur.b)(Dt.error),
              joinFailure: (0, Ur.g)(Dt.error),
              rematch: (0, vt.b)(Dt.error),
              gameRefused: (0, It.d)(Dt.error)
            })
          }
          return fW("Reloading into the new build");
        case "stopped":
          return fW("The game client stopped, and shows why");
        case "PB":
          return fW("Left the game while it loaded")
      }
    }

    function MW(tt) {
      return tt instanceof nr.n || tt instanceof nr.b && "attach" !== tt.stage
    }

    function iW(tt) {
      return !(tt instanceof nr.u) && !MW(tt) && void 0 === (0, Ur.b)(tt)
    }

    function WW(tt) {
      return MW(tt) ? tt instanceof nr.b && (0, dr.g)(tt.code).requiresRefresh ? "medium" : "low" : iW(tt) || tt instanceof nr.u ? "medium" : "low"
    }

    function fW(tt) {
      return St.b.errorWithCode(tt, Nt.n.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        PB: !0
      })
    }
    class KW {
      leave(tt) {
        if ((0, Rt.d)()) {
          var rt, Bt;
          if ((0, gt.b)()) return;
          (0, Mt.d)(!0 === (null === (rt = (0, Rt.o)()) || void 0 === rt || null === (Bt = rt.currentViewer) || void 0 === Bt ? void 0 : Bt.unsavedChanges), tt)
        } else this.leaveLive()
      }
      leaveLive() {
        var tt;
        Ri && (null === (tt = pM()) || void 0 === tt || tt.endGamePack());
        if (!kW) return;
        kW = !1, (0, et.f)();
        try {
          var rt;
          null === (rt = (0, rr.A)()) || void 0 === rt || rt.clearWasmCameraScreen()
        } catch (kt) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", kt)
        }
        const {
          gameNameWithVariation: Bt
        } = (0, Ut.b)();
        try {
          VU((0, Dt.g)())
        } finally {
          (0, Ut.p)({
            websocketUrl: null
          }), Yt.g.Fx("leaveGame", {
            gameNameWithVariation: Bt
          }), (0, xt.Y)(), Xi(Rt.d)
        }
      }
      isReplay() {
        return (0, Rt.d)()
      }
    }
  },
  44239: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      e: () => kt,
      f: () => Lt,
      j: () => gt
    });
    const kt = 12e4,
      St = 3e4,
      Nt = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: tt => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", tt), () => {
          document.removeEventListener("visibilitychange", tt)
        })
      };

    function gt(tt) {
      return `it sent no start within ${Math.round(tt)} ms`
    }
    class Lt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Nt;
        this.timeoutMs = tt, this.onTimeout = rt, this.now = Bt, this.visibility = kt, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = kt.listen((() => {
          this.onVisibility()
        })), kt.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const tt = this.step;
        return null === tt ? 0 : Math.min(this.now() - tt.at, tt.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const tt = this.timeoutMs - this.counted;
        if (tt <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const rt = Math.min(tt, 5e3);
        this.step = {
          at: this.now(),
          ms: rt
        }, this.arm(rt, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(tt, rt) {
        this.timer = setTimeout((() => {
          this.timer = null, rt()
        }), tt)
      }
    }
  },
  39134: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(931);

    function St(tt) {
      return [Math.max(kt.h.maxChunkHorizAddDistance, tt[0]), Math.max(kt.h.maxChunkVertAddDistance, tt[1])]
    }
  },
  44149: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    const kt = {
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
for (const tt in modules) Object.freeze(modules[tt]);