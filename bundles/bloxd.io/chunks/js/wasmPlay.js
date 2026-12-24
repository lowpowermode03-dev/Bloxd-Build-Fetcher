export const id = 90;
export const ids = [89, 90];
export const modules = {
  43984: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Ri
    });
    const ei = "The world isn't loaded, so no blocks can be seen.",
      Ri = "The world isn't loaded, so nothing in it can be seen."
  },
  42670: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si,
      i: () => mi,
      m: () => Pi,
      p: () => vi,
      s: () => Ii,
      v: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(952);
    const Wi = {
      frame: ii => {
        const ui = requestAnimationFrame((() => {
          ii()
        }));
        return () => {
          cancelAnimationFrame(ui)
        }
      },
      afterFrame: ii => {
        const ui = setTimeout(ii, 0);
        return () => {
          clearTimeout(ui)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class mi {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ri.f,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ii, this.page = ui, this.onHiddenMount = Ui, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ii(), () => {}) : (ui ? this.waiting.unshift(ii) : this.waiting.push(ii), this.schedule(), () => {
          const ui = this.waiting.indexOf(ii);
          ui >= 0 && (this.waiting.splice(ui, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(ii) {
        this.finishing = !0, this.allMounted.length = 0;
        const ui = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ii() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(ui))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? ui() : this.page.afterFrame(ui)
      }
      whenAllMounted(ii) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (ii(), () => {}) : (this.allMounted.push(ii), () => {
          const ui = this.allMounted.indexOf(ii);
          ui >= 0 && this.allMounted.splice(ui, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const ui = performance.now();
        for (; this.waiting.length > 0 && ii() && (this.mountNext(), !(performance.now() - ui >= 30)););
      }
      mountWhile(ii) {
        for (; this.waiting.length > 0 && ii();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ii => {
          this.cancelIdle = null, this.mountForTask((() => ii.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ii = this.waiting.shift(),
          ui = !this.shown,
          Ui = performance.now();
        try {
          ii()
        } finally {
          ui && this.onHiddenMount(performance.now() - Ui), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const ii of this.allMounted.splice(0)) ii()
        }
      }
      stop() {
        var ii, ui, Ui;
        null === (ii = this.cancelIdle) || void 0 === ii || ii.call(this), this.cancelIdle = null, null === (ui = this.cancelFrame) || void 0 === ui || ui.call(this), this.cancelFrame = null, null === (Ui = this.cancelAfterFrame) || void 0 === Ui || Ui.call(this), this.cancelAfterFrame = null
      }
    }
    let li = null;

    function Gi(ii) {
      return li = ii, () => {
        li === ii && (li = null)
      }
    }

    function Ii() {
      var ii;
      null === (ii = li) || void 0 === ii || ii.hurry()
    }

    function vi(ii) {
      null !== li ? li.finish(ii) : ii()
    }
    const Si = (0, ei.createContext)(null);

    function Pi(ii) {
      let {
        children: ui,
        first: Ui = !1
      } = ii;
      const Ri = (0, ei.useContext)(Si),
        [Wi, mi] = (0, ei.useState)(null === Ri);
      return (0, ei.useEffect)((() => {
        if (!Wi && null !== Ri) return Ri.request((() => {
          mi(!0)
        }), Ui)
      }), [Ui, Wi, Ri]), Wi ? (0, ei.createElement)(ei.Fragment, null, ui) : null
    }
  },
  39181: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si,
      g: () => Pi,
      i: () => vi,
      l: () => Zi
    });
    var ei = Ui(80),
      Ri = Ui(5934),
      Wi = Ui(22),
      mi = Ui(2616),
      li = Ui(1755),
      Gi = Ui(1796),
      Ii = Ui(1928);

    function vi() {
      const [ii, ui] = (0, ei.useState)(li.v);
      return (0, ei.useEffect)((() => {
        const ii = () => {
          ui((0, li.v)())
        };
        return ii(), (0, Gi.g)(ii)
      }), []), ii
    }

    function Si() {
      return null === (0, li.v)() && Wi.c.get("clientEscMenuOptions").showChat
    }

    function Pi() {
      return (0, Wi.j)(["clientEscMenuOptions"]), vi(), Si()
    }

    function Di(ii) {
      mi.gameBridge.send("setServerCookie", {
        key: Ri.e,
        value: String(ii)
      })
    }

    function Zi() {
      const ii = !Pi();
      (0, ei.useEffect)((() => {
        Di(ii)
      }), [ii]), (0, Ii.h)("gameConnectionResumed", (() => {
        Di(ii)
      }))
    }
  },
  7839: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi
    });
    var ei = Ui(22),
      Ri = Ui(31),
      Wi = Ui(1598),
      mi = Ui(1653);
    const li = 3e4,
      Gi = 1e3;

    function Ii() {
      return "visible" === document.visibilityState && "inGame" === ei.c.get("gameState") && (0, Wi.E)()
    }

    function vi(ii, ui) {
      (0, mi.u)() || function(ii, ui, Ui) {
        let ei = 0;
        const Ri = setInterval((() => {
          ui() && (ei += Gi, ei >= ii && (clearInterval(Ri), Ui()))
        }), Gi)
      }(li, Ii, (() => {
        ui().then((() => {
          ii(`saved for the player after ${li/1e3} s of play`), (0, mi.G)(), Ri.h.dS("chat", {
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
  13335: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return 0 === ii.length ? 0 : ii[Math.min(ii.length - 1, Math.floor(ui * ii.length))]
    }

    function Ri(ii) {
      return ii.toFixed(1)
    }
    Ui.d(ui, {
      e: () => Ri,
      g: () => ei
    })
  },
  39140: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei
    });
    const ei = new Set(["chunkBorders"])
  },
  42439: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      d: () => ei
    });
    const ei = 3,
      Ri = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39391: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      e: () => Ii
    });
    var ei = Ui(2067),
      Ri = Ui(4785);

    function Wi(ii) {
      var ui;
      return {
        ...Ri.e.store,
        yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
      }
    }

    function mi(ii, ui) {
      ii instanceof Promise ? ii.then(ui).catch((ii => {
        console.error("Couldn't open the preview", ii)
      })) : ui(ii)
    }
    class li {
      constructor(ii) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, mi(ii, (ii => {
          this.closed ? ii.close() : (this.opened = ii, null !== this.size && ii.resize(this.size.width, this.size.height), null !== this.view && ii.show(this.view))
        }))
      }
      show(ii) {
        var ui;
        this.view = ii, null === (ui = this.opened) || void 0 === ui || ui.show(ii)
      }
      resize(ii, ui) {
        var Ui;
        this.size = {
          width: ii,
          height: ui
        }, null === (Ui = this.opened) || void 0 === Ui || Ui.resize(ii, ui)
      }
      close() {
        var ii;
        this.closed = !0, null === (ii = this.opened) || void 0 === ii || ii.close(), this.opened = null
      }
    }
    class Gi {
      constructor(ii) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ii).then((ii => ii.ready)), mi(ii, (ii => {
          if (this.closed) ii.close();
          else {
            this.opened = ii, null !== this.size && ii.resize(...this.size);
            for (const [ui, Ui] of this.cosmetics) ii.setCosmetic(ui, Ui);
            null !== this.armour && ii.setArmour(this.armour), this.still && ii.setStill(!0), this.sceneShown && ii.showScene(!0), this.parked && ii.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ii, ui;
        return null !== (ii = null === (ui = this.opened) || void 0 === ui ? void 0 : ui.isReady()) && void 0 !== ii && ii
      }
      setCosmetic(ii, ui) {
        var Ui;
        this.cosmetics.set(ii, ui), null === (Ui = this.opened) || void 0 === Ui || Ui.setCosmetic(ii, ui)
      }
      setNametag(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setNametag(ii)
      }
      playEmote(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.playEmote(ii)
      }
      setArmour(ii) {
        var ui;
        this.armour = ii, null === (ui = this.opened) || void 0 === ui || ui.setArmour(ii)
      }
      showScene(ii) {
        var ui;
        this.sceneShown = ii, null === (ui = this.opened) || void 0 === ui || ui.showScene(ii)
      }
      setParked(ii) {
        var ui;
        this.parked = ii, null === (ui = this.opened) || void 0 === ui || ui.setParked(ii)
      }
      setStill(ii) {
        var ui;
        this.still = ii, null === (ui = this.opened) || void 0 === ui || ui.setStill(ii)
      }
      setOrbit(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setOrbit(ii)
      }
      resetCamera() {
        var ii;
        null === (ii = this.opened) || void 0 === ii || ii.resetCamera()
      }
      setZoom(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setZoom(ii)
      }
      async untilDrawn(ii) {
        var ui;
        await this.ready, await (null === (ui = this.opened) || void 0 === ui ? void 0 : ui.untilDrawn(ii))
      }
      async untilShown() {
        var ii, ui;
        await this.ready, await (null === (ii = this.opened) || void 0 === ii || null === (ui = ii.untilShown) || void 0 === ui ? void 0 : ui.call(ii))
      }
      drawWaitState() {
        var ii, ui, Ui;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ii = null === (ui = (Ui = this.opened).drawWaitState) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : {}
      }
      cantDraw() {
        var ii, ui, Ui;
        return null !== (ii = null === (ui = this.opened) || void 0 === ui || null === (Ui = ui.cantDraw) || void 0 === Ui ? void 0 : Ui.call(ui)) && void 0 !== ii && ii
      }
      resize() {
        for (var ii, ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        this.size = Ui, null === (ii = this.opened) || void 0 === ii || ii.resize(...Ui)
      }
      close() {
        var ii;
        this.closed = !0, null === (ii = this.opened) || void 0 === ii || ii.close(), this.opened = null
      }
    }
    const Ii = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ii) {
        this.host = ii
      }
      setDefaultHost(ii) {
        this.makeDefault = ii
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
      openMob(ii) {
        return new li(this.current().openMob(ii))
      }
      openPet(ii) {
        return new li(this.current().openPet(ii))
      }
      openMobLineup(ii) {
        return new li(this.current().openMobLineup(ii))
      }
      client() {
        return this.current().client
      }
      openCharacter(ii, ui) {
        return new Gi(this.current().openCharacter(ii, ui))
      }
    }
  },
  44072: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      reportLowDroppedToClassic: () => Di,
      reportShaderPackCouldntRun: () => Si,
      reportShaderPackFailedInGame: () => Pi,
      reportShaderPackSession: () => Zi
    });
    var ei = Ui(433),
      Ri = Ui(910),
      Wi = Ui(1982),
      mi = Ui(2396),
      li = Ui(1996),
      Gi = Ui(42208),
      Ii = Ui(1198),
      vi = Ui(42198);

    function Si(ii) {
      (0, mi.reportClientError)("matchmake_failed", ii, ei.i[ei.i.SHADER_PACK])
    }

    function Pi() {
      Si("shaderPack:failedToCompile"), vi.shaderPackPage.loadActivePreset().then((async ii => {
        if (null !== ii && void 0 !== ii && ii.presetCopy) {
          const {
            turnOffFailedPreset: ui
          } = await Ui.e(200).then((() => Ui(10646)));
          await ui(ii.presetCopy)
        } else if (null !== ii && void 0 !== ii && ii.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: ii
          } = await Promise.resolve().then((() => Ui(6167)));
          ii()
        }
      })).catch((ii => {
        console.error("Failed to turn off the shader pack preset", ii)
      }))
    }

    function Di() {
      Si("shaderPack:lowDroppedToClassic"), vi.shaderPackPage.loadActivePreset().then((async ii => {
        if (null !== ii && void 0 !== ii && ii.presetCopy) {
          const {
            turnOffFailedPreset: ui
          } = await Ui.e(200).then((() => Ui(10646)));
          await ui(ii.presetCopy)
        } else if (null !== ii && void 0 !== ii && ii.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: ii
          } = await Promise.resolve().then((() => Ui(6167)));
          ii()
        }
      })).catch((ii => {
        console.error("Failed to turn off the Low WebGL2 dropped", ii)
      }))
    }
    async function Zi(ii, ui) {
      var Ui;
      const ei = null === (Ui = await vi.shaderPackPage.preload()) || void 0 === Ui ? void 0 : Ui.listing,
        mi = (0, Gi.b)();
      ei && null !== mi && await li.d.reportShaderPackSession(ii, {
        packId: ei.packId,
        sourceHash: ei.sourceHash,
        game: (0, Wi.c)(ui, Ri.L, "other"),
        playSessionId: mi,
        visitSessionId: (0, Ii.getVisitSessionId)()
      })
    }
  },
  42258: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      f: () => Wi
    });
    let ei = [];

    function Ri(ii) {
      ei.push(ii)
    }

    function Wi() {
      for (let ui = 0; ui < ei.length; ui++) try {
        ei[ui]()
      } catch (ii) {
        console.error("Error in a game reset callback:", ii)
      }
      ei = []
    }
  },
  13469: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      f: () => mi,
      i: () => li,
      k: () => Wi
    });
    let ei = Promise.resolve(),
      Ri = !1;

    function Wi(ii) {
      ei = ii, Ri = !1;
      const ui = () => {
        ei === ii && (Ri = !1)
      };
      ii.then(ui, ui)
    }

    function mi() {
      return ei
    }

    function li() {
      Ri = !0
    }

    function Gi() {
      return Ri
    }
  },
  42217: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      h: () => mi,
      k: () => Gi,
      n: () => Ii
    });
    let ei = 0;
    const Ri = new Set;

    function Wi() {
      for (const ii of [...Ri]) ii()
    }

    function mi(ii) {
      let ui = !0;
      ei++, 1 === ei && Wi();
      const Ui = () => {
        ui && (ui = !1, null === ii || void 0 === ii || ii.removeEventListener("abort", Ui), ei--, 0 === ei && Wi())
      };
      return null !== ii && void 0 !== ii && ii.aborted ? Ui() : null === ii || void 0 === ii || ii.addEventListener("abort", Ui, {
        once: !0
      }), Ui
    }

    function li(ii, ui) {
      const Ui = mi(ui);
      return ii.then(Ui, Ui), ii
    }

    function Gi() {
      return ei > 0
    }

    function Ii(ii) {
      return Ri.add(ii), () => {
        Ri.delete(ii)
      }
    }
  },
  42211: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      f: () => mi,
      g: () => Gi
    });
    var ei = Ui(42217);
    let Ri = 0;
    const Wi = new Set;

    function mi(ii) {
      Ri++;
      const ui = (0, ei.h)(),
        Ui = () => {
          if (ui(), Ri--, 0 === Ri)
            for (const ii of [...Wi]) ii()
        };
      return ii.then(Ui, Ui), ii
    }

    function li() {
      return Ri > 0
    }

    function Gi(ii) {
      return new Promise((ui => {
        let Ui = !1;
        const ei = () => {
            Ui || (Ui = !0, clearTimeout(mi), Wi.delete(ei), setTimeout(ui, 0))
          },
          mi = setTimeout(ei, ii);
        0 !== Ri ? Wi.add(ei) : ei()
      }))
    }
  },
  42189: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Wi
    });
    const ei = 2;

    function Ri(ii) {
      var ui;
      return !0 !== (null === ii || void 0 === ii ? void 0 : ii.saveData) && !/2g$/.test(null !== (ui = null === ii || void 0 === ii ? void 0 : ii.effectiveType) && void 0 !== ui ? ui : "")
    }

    function Wi() {
      return Ri(navigator.connection)
    }

    function mi(ii) {
      return function(ii, ui, Ui) {
        return void 0 !== ii && Ri(ii) && "cellular" !== ii.type && (Ui || void 0 !== ui && ui > 0 && ui <= ei)
      }(navigator.connection, navigator.hardwareConcurrency, ii)
    }
  },
  10804: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      e: () => Ri
    });
    let ei = null;

    function Ri(ii) {
      ei = ii
    }

    function Wi(ii) {
      return null !== ei && ei(ii)
    }
  },
  44075: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      d: () => vi
    });
    var ei = Ui(914),
      Ri = Ui(2487),
      Wi = Ui(1495),
      mi = Ui(13429);
    const li = [250, 500, 1e3, 2e3, 1250],
      Gi = 406;

    function Ii(ii) {
      if ("object" !== typeof ii || null === ii) return !1;
      const {
        code: ui,
        message: Ui
      } = ii, Ri = ei.d.duplicateLobbyNameError;
      return (ui === Ri.code || ui === Gi) && (Ui === Ri.text || Ui === Ri.text + ei.j)
    }
    async function vi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ri.c;
      for (let Ri = 0;; Ri++) {
        let mi;
        (0, Wi.n)(ui);
        try {
          return await ii()
        } catch (ei) {
          if (mi = li[Ri], void 0 === mi || !Ii(ei)) throw ei
        }
        await Ui(mi, ui)
      }
    }
    const Si = new Set([ei.d.duplicateLobbyNameError.code, ei.d.lobbyCantBeCreated.code, ei.d.roomDisposedEarlyError.code, ei.d.roomDisposedLateError.code, ei.d.serverRoomLimitReached.code]);

    function Pi(ii) {
      if (Ii(ii)) return !0;
      const ui = (0, mi.k)(ii);
      return "number" === typeof ui && Si.has(ui)
    }
  },
  44148: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(966),
      Ri = Ui(121);
    const Wi = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function mi() {
      return "undefined" !== typeof window && (ii = (0, Ri.isMobile)(), ui = (0, ei.b)(), ii && null !== ui && Wi.has(ui));
      var ii, ui
    }
  },
  13425: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii,
      f: () => Gi
    });
    var ei = Ui(171);

    function Ri(ii) {
      if (!ii.startsWith("{")) return ii;
      let ui;
      try {
        ui = JSON.parse(ii)
      } catch {
        return ii
      }
      return function(ii) {
        if (null === (0, ei.Ed)(ii)) return !1;
        const {
          params: ui
        } = ii;
        return void 0 === ui || "object" === typeof ui && null !== ui && Object.values(ui).every((ii => "string" === typeof ii))
      }(ui) ? ui : ii
    }
    var Wi = Ui(1470),
      mi = Ui(1521);

    function li(ii) {
      return (0, Wi.C)(mi.d.get().getCurrentLanguageCode(), ii.translationKey, ii.params)
    }

    function Gi(ii) {
      const ui = Ri(ii);
      return "string" === typeof ui ? ui : li(ui)
    }

    function Ii(ii) {
      const ui = Ri(ii);
      return "string" === typeof ui ? ui : li({
        translationKey: "moderation:kicked",
        params: {
          reason: li(ui)
        }
      })
    }
  },
  42206: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ki,
      e: () => ji
    });
    var ei = Ui(162),
      Ri = Ui(159),
      Wi = Ui(1026),
      mi = Ui(5934),
      li = Ui(467),
      Gi = Ui(3957),
      Ii = Ui(171),
      vi = Ui(489),
      Si = Ui(2456),
      Pi = Ui(1616),
      Di = Ui(7281),
      Zi = Ui(121),
      Xi = Ui(829),
      Qi = Ui(2365),
      zi = Ui(785),
      Yi = Ui(42208),
      di = Ui(45),
      si = Ui(1198),
      Oi = Ui(2205),
      ti = Ui(1030),
      Ti = Ui(41820),
      qi = Ui(1771),
      gi = Ui(39181),
      ri = Ui(2268);

    function ki() {
      var ii, ui;
      return [...null !== (ii = navigator.languages) && void 0 !== ii ? ii : [null !== (ui = navigator.language) && void 0 !== ui ? ui : "none"], "En-GB"]
    }

    function ji(ii, ui, Ui, ji, ni) {
      const Vi = (0, ei.j)(ui) ? (0, ei.t)(ui) : null,
        Hi = ii.isLoggedIn() && void 0 !== (0, Ri.e)(Wi.p, Xi.siteUsed) ? (0, ti.h)() : null,
        {
          review: Ei
        } = (0, qi.b)(),
        fi = {
          cookies: (0, Qi.getAllCookiesForGameNameWithVariation)(ui),
          isMobile: (0, Zi.isMobile)(),
          isUsingCustomGameTexturePack: null !== Vi && ni(Vi),
          generalCookies: {
            joinDiscord: !!di.i.getItem("DiscordPressed"),
            newGo: Di.c,
            ...(0, Oi.g)(ii.getMetricsCookies()),
            trafficCode: ji,
            compliance: Zi.compliance,
            [mi.e]: String(!(0, gi.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Zi.getBrowserName)(),
            version: (0, Zi.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Zi.getPlatformType)(),
            deviceType: (0, zi.d)()
          },
          isLoggedIn: ii.isLoggedIn(),
          lobbyName: Ui,
          languages: ki(),
          version: li.b,
          siteUsed: Xi.siteUsed,
          subsiteUsed: Xi.subsiteUsed,
          playSessionId: (0, Yi.i)(ui),
          visitSessionId: (0, si.getVisitSessionId)(),
          clientReason: Si.r.reason,
          budgetBasis: (0, Ti.k)(),
          utcOffsetMinutes: (0, Gi.j)(),
          inputClass: (0, ri.b)(),
          ...null !== Pi.l && {
            diagClaim: Pi.l.claimId
          },
          ...null !== Hi && {
            webGpuLoss: Hi
          },
          ...null !== Ei && {
            review: Ei
          }
        };
      return null !== Vi && (0, Ii.zc)(Vi) ? (fi.lobbyName = (0, ei.i)(Vi, (0, ei.r)(ui), Ui), {
        roomName: `classic_${vi.g}`,
        joinOptions: fi
      }) : {
        roomName: ui,
        joinOptions: fi
      }
    }
  },
  13329: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      f: () => Ri
    });
    let ei = null;

    function Ri() {
      ei = performance.now()
    }

    function Wi() {
      return ei
    }
  },
  39222: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      g: () => Wi,
      h: () => mi
    });
    var ei = Ui(39076);
    let Ri = null;

    function Wi(ii) {
      Ri = null === ii ? null : {
        ...ii
      }
    }

    function mi(ii) {
      return null === Ri ? ii : {
        horizontal: Math.min(ii.horizontal, Ri.horizontal),
        vertical: Math.min(ii.vertical, Ri.vertical)
      }
    }

    function li(ii) {
      const [ui, Ui] = (0, ei.b)(ii);
      return null === Ri ? [ui, Ui] : [Math.max(ii[0], Math.min(ui, Ri.horizontal)), Math.max(ii[1], Math.min(Ui, Ri.vertical))]
    }
  },
  8104: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => ri,
      C: () => ki,
      F: () => ji,
      J: () => Yi,
      L: () => mi,
      N: () => li,
      R: () => gi,
      e: () => qi,
      h: () => si,
      j: () => Vi,
      n: () => ni,
      r: () => zi,
      t: () => ti,
      v: () => di,
      w: () => Oi
    });
    var ei = Ui(8113);
    const Ri = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Wi = Ri;

    function mi(ii) {
      Wi = null !== ii && void 0 !== ii ? ii : Ri
    }

    function li() {
      return Wi
    }
    const Gi = new Set,
      Ii = new Set;
    let vi = -1;
    const Si = new Set,
      Pi = new Set;
    let Di = 0,
      Zi = 0;
    const Xi = new Set,
      Qi = new Set;

    function zi(ii) {
      return Gi.add(ii), () => {
        Gi.delete(ii)
      }
    }

    function Yi(ii, ui) {
      for (const ei of Gi) try {
        ei(ii)
      } catch (Ui) {
        ui(Ui)
      }
    }

    function di(ii) {
      return Ii.add(ii), () => {
        Ii.delete(ii)
      }
    }

    function si(ii, ui) {
      const Ui = vi < 0 ? 0 : ii - vi;
      vi = ii;
      for (const Ri of Ii) try {
        Ri(Ui)
      } catch (ei) {
        ui(ei)
      }
    }

    function Oi(ii) {
      return Si.add(ii), () => {
        Si.delete(ii)
      }
    }

    function ti(ii) {
      return Pi.add(ii), () => {
        Pi.delete(ii)
      }
    }
    let Ti = 0;

    function qi(ii) {
      Ti += ii
    }

    function gi() {
      const ii = Ti;
      return Ti = 0, ii
    }

    function ri(ii) {
      return Xi.add(ii), () => {
        Xi.delete(ii)
      }
    }

    function ki(ii) {
      return Qi.add(ii), () => {
        Qi.delete(ii)
      }
    }

    function ji() {
      Di = 0, Zi = 0, vi = -1
    }

    function ni(ii, ui) {
      if ("paced" === ii) return Zi += ui, null;
      if ("drawn" !== ii && "skipped" !== ii) return null;
      const Ui = ui + Zi;
      return Zi = 0, Ui
    }

    function Vi(ii, ui, Ui, Ri) {
      const Wi = (0, ei.k)(ui),
        mi = ii > 0 ? performance.now() : 0;
      for (let ei = 0; ei < ii; ei++)
        for (const ii of Xi) try {
          ii()
        } catch (li) {
          Ri(li)
        }
      if (ii > 0 && qi(performance.now() - mi), null !== Ui) {
        for (const ii of Si) try {
          ii(Ui)
        } catch (li) {
          Ri(li)
        }
        Di += Ui
      }
      if ("drawn" === ui) {
        const ii = Di;
        Di = 0;
        for (const ui of Pi) try {
          ui(ii)
        } catch (li) {
          Ri(li)
        }
      }
      for (const ei of Qi) try {
        ei(ii, Wi)
      } catch (li) {
        Ri(li)
      }
    }
  },
  43981: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi
    });
    var ei = Ui(43984),
      Ri = Ui(42439);

    function Wi(ii) {
      return {
        current: () => ii,
        watch: () => () => {}
      }
    }

    function mi() {}
    const li = Object.freeze([0, 0, 0]),
      Gi = {
        states: {
          health: Wi({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Wi({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Wi({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Wi({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Wi({}),
          creativeVisibility: Wi({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Wi(null),
          heldItemAim: Wi({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Wi(!1),
          gliderBoostFuel: Wi(0),
          flight: Wi({
            canFly: !1,
            flying: !1
          }),
          crafting: Wi({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Wi({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Wi({}),
          fullInventory: Wi(!1),
          crosshairTarget: Wi({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Wi(!0),
          freeCamera: Wi({
            allowed: !1,
            movesFly: !1
          }),
          replay: Wi(null),
          replayEdits: Wi(null),
          replayRecorder: Wi(Ri.c),
          replayVideoExporting: Wi(!1)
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
          selectHotbarSlot: mi,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: mi,
          setInventoryOpen: mi,
          changeIronChestPasskey: mi,
          dragReplayCamera: mi,
          applyTemporaryThirdPerson: mi,
          holdEmoteWheel: mi,
          recordFlyingMiddleText: mi,
          focusCrafting: mi,
          craftRecipe: () => ({
            YS: 0,
            hG: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: mi,
          setShopOpen: mi,
          buyShopItem: mi,
          saveBedwarsQuickBuy: mi,
          setLobbyPromoShown: mi,
          lobbyManage: mi,
          sendChatMessage: () => !1,
          ignorePlayer: mi,
          reportPlayer: mi,
          reportWorldCodeChat: mi,
          requestDiscordReportKey: mi,
          reportLobbyOrGame: mi,
          playEmote: mi,
          updateMyCosmetic: mi,
          writeOnBoard: mi,
          writeBook: mi,
          writeNameTag: mi,
          setCustomLobbyBlock: mi,
          openIronChest: mi,
          sendCodeCollab: mi,
          clickCodeBlock: mi,
          bindCustomButtonKeys: mi,
          pressCustomButton: mi,
          moveReplayFreecam: mi,
          holdReplayFreecamVertical: mi,
          respawn: mi,
          wakeUp: mi,
          requestLeaderboard: mi,
          completeTask: mi,
          setServerCookie: mi,
          achievementRequest: mi,
          answerUiRequest: mi,
          chooseRewardedAd: mi,
          answerCreatorPurchase: mi,
          setCameraZoom: mi,
          setFreeCameraMovesFly: mi,
          setBlockHighlight: mi,
          setCrosshairInteractPrompt: mi,
          setLookSensitivity: mi,
          replayAction: mi,
          setReplayPlaying: mi,
          seekReplay: mi,
          setReplayCameraMode: mi,
          syncReplayCameraMode: mi,
          setReplayCameraKeyframe: mi,
          moveReplayCameraKeyframe: mi,
          deleteReplayCameraKeyframes: mi,
          setReplayPlaybackMark: mi,
          playReplayFromStart: mi,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: mi,
          exportReplayVideo: mi,
          toggleRecording: mi,
          saveClip: mi,
          setRecorderPrefs: mi,
          setReplayViewerOpen: mi
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => ei.d,
          worldCodeAiGameState: () => ei.h
        },
        lookups: {
          localPos: () => li,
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
  42458: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => Wi
    });
    var ei = Ui(41776);
    let Ri = null;

    function Wi(ii) {
      Ri = ii
    }

    function mi() {
      const ii = Ri;
      if (void 0 === (null === ii || void 0 === ii ? void 0 : ii.vx)) return null;
      if ((0, ei.g)(ii)) return !1;
      try {
        return ii.vx()
      } catch (ui) {
        return (0, ei.j)(ii, ui), !1
      }
    }
  },
  8140: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      e: () => Wi,
      g: () => mi,
      i: () => ei,
      l: () => li
    });
    const ei = {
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
      Ri = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Wi = {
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
      mi = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      li = [16]
  },
  43993: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      f: () => Wi,
      i: () => Ri
    });
    let ei = null;

    function Ri(ii) {
      ei = ii
    }

    function Wi(ii) {
      ei === ii && (ei = null)
    }

    function mi() {
      var ii;
      null === (ii = ei) || void 0 === ii || ii()
    }
  },
  43814: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(4500),
      Ri = Ui(4506);

    function Wi() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function mi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wi;
      (0, Ri.p)(ei.g.PointerLock, ei.j.Releasing, 0, 0, 0), ii()
    }
  },
  42334: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Di,
      e: () => Pi,
      i: () => Xi,
      j: () => si,
      l: () => Si
    });
    var ei = Ui(22),
      Ri = Ui(4500),
      Wi = Ui(4506),
      mi = Ui(4515),
      li = Ui(4681),
      Gi = Ui(31);
    let Ii = !1;
    const vi = [0, 0];

    function Si(ii, ui) {
      if (Ii = 0 !== ii || 0 !== ui, (0, mi.e)() && Ii) return !1;
      const Ui = (0, Wi.p)(Ri.g.Joystick, 0, ii, ui, 0);
      return Ui && (vi[0] = ii, vi[1] = ui), Ui
    }

    function Pi() {
      return Ii
    }
    const Di = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Zi(ii) {
      return ii.classList.contains("TouchKeyHit") && Qi() ? null : ii.firstElementChild
    }

    function Xi(ii) {
      return ii.classList.contains("TouchKeyHit") && !ii.classList.contains("CanvasZone") ? {
        whole: !Qi(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: zi(Zi(ii))
      }
    }

    function Qi() {
      return document.documentElement.classList.contains(li.k)
    }

    function zi(ii) {
      return !(ii instanceof HTMLElement) || ii.offsetWidth <= 0 || ii.offsetHeight <= 0 ? null : {
        width: ii.offsetWidth,
        height: ii.offsetHeight
      }
    }

    function Yi(ii, ui) {
      const Ui = ii => Math.min(65535, Math.round(4 * ii));
      return (Ui(ii) | Ui(ui) << 16) >>> 0
    }

    function di(ii) {
      return {
        x: ii.left + ii.width / 2,
        y: ii.top + ii.height / 2,
        radius: Math.min(ii.width, ii.height) / 2
      }
    }
    const si = new class {
      constructor(ii) {
        this.write = ii, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ui ? this.elements.set(ii, {
          element: ui,
          hidden: Ui
        }) : this.elements.delete(ii), this.measureOne(ii)
      }
      measure() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ii.left, this.canvasTop = ii.top;
        for (const ui of this.elements.keys()) this.measureOne(ui)
      }
      hitZone(ii, ui) {
        let Ui = null,
          ei = 1;
        for (const Ri of this.elements.keys()) {
          const Wi = this.shown(Ri);
          if (!Wi) continue;
          const {
            rect: mi,
            element: li
          } = Wi, Gi = di(mi), Ii = Math.max(0, mi.width / 2 - Gi.radius), vi = Math.max(0, mi.height / 2 - Gi.radius), Si = Math.max(0, Math.abs(ii - Gi.x) - Ii), Pi = Math.max(0, Math.abs(ui - Gi.y) - vi), Di = li.firstElementChild;
          let Xi = Math.hypot(Si, Pi) / Gi.radius;
          const Qi = zi(Zi(li));
          Qi && (Xi = Math.min(Xi, Math.max(2 * Math.abs(ii - Gi.x) / Qi.width, 2 * Math.abs(ui - Gi.y) / Qi.height))), Xi < ei && (Ui = {
            code: Ri,
            element: li,
            key: Di,
            ...Gi
          }, ei = Xi)
        }
        return Ui
      }
      measureOne(ii) {
        const ui = this.shown(ii);
        if (!ui) return void this.write(Ri.g.TouchZone, ii, 0, 0, 0);
        const {
          rect: Ui,
          element: ei
        } = ui, Wi = di(Ui);
        this.write(Ri.g.TouchZone, ii, Wi.x - this.canvasLeft, Wi.y - this.canvasTop, Yi(Ui.width, Ui.height));
        const mi = zi(Zi(ei));
        this.write(Ri.g.TouchZone, 256 | ii, 0, 0, mi ? Yi(mi.width, mi.height) : 0)
      }
      shown(ii) {
        const ui = this.elements.get(ii),
          Ui = ei.c.get("worldPanelHud");
        if (!ui || ui.hidden || "none" === Ui) return null;
        const Ri = ui.element.getBoundingClientRect();
        return Ri.width <= 0 || Ri.height <= 0 ? null : {
          rect: Ri,
          element: ui.element
        }
      }
    }(Wi.p);
    (0, Gi.k)(li.f, (() => {
      si.measure()
    }))
  },
  7912: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      c: () => mi,
      g: () => Ii
    });
    var ei = Ui(4500),
      Ri = Ui(4506);
    const Wi = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function mi(ii) {
      return ii instanceof HTMLElement && (!!(ii.isContentEditable || ii instanceof HTMLTextAreaElement || ii instanceof HTMLSelectElement) || ii instanceof HTMLInputElement && !Wi.has(ii.type))
    }

    function li(ii) {
      let ui = null;
      const Ui = Ui => {
          const Ri = mi(Ui);
          Ri !== ui && (ui = Ri, ii(ei.g.UiCapture, ei.x.Keyboard, 0, 0, Ri ? ei.x.Keyboard : 0))
        },
        Ri = ii => {
          Ui(ii.target)
        },
        Wi = ii => {
          Ui(ii.relatedTarget)
        },
        li = () => {
          Ui(document.activeElement)
        },
        Gi = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Ri, Gi), document.addEventListener("focusout", Wi, Gi), document.addEventListener("keydown", li, Gi), Ui(document.activeElement), () => {
        document.removeEventListener("focusin", Ri, Gi), document.removeEventListener("focusout", Wi, Gi), document.removeEventListener("keydown", li, Gi)
      }
    }
    const Gi = new Map;

    function Ii(ii, ui) {
      var Ui;
      let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Gi.set(ei, (null !== (Ui = Gi.get(ei)) && void 0 !== Ui ? Ui : 0) & ~ii | ui & ii);
      let Wi = 0;
      for (const Ri of Gi.values()) Wi |= Ri;
      return (0, Ri.w)(ii, Wi & ii)
    }
  },
  44078: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => zi,
      d: () => Yi
    });
    var ei = Ui(44084),
      Ri = Ui(2345),
      Wi = Ui(914),
      mi = Ui(2319),
      li = Ui(2454),
      Gi = Ui(1478),
      Ii = Ui(829),
      vi = Ui(1399);
    async function Si(ii, ui) {
      const {
        "3PSIDMCPP": Ui
      } = await (0, vi.postJsonWithMetricsCookiesAndJsonResponse)(`${Gi.clientSideServerUrls.indexUrl}/index/app-attestation`, ui, {
        retries: 0
      }, ii.getMetricsCookies());
      ii.setAppAttestedAuthJwt(Ui)
    }
    async function Pi(ii) {
      if ("mobileAndroid" === Ii.siteUsed && await async function(ii) {
          try {
            return await Si(ii, {
              trafficCode: await ii.getTrafficCode()
            }), !0
          } catch (ui) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", ui), !1
          }
        }(ii)) return !0;
      try {
        const {
          token: ui
        } = await (0, li.d)();
        return await Si(ii, {
          appCheckToken: ui
        }), !0
      } catch (ui) {
        return ui instanceof Ri.d && "failed" === ui.code ? (console.warn("The app couldn't get an App Check token:", ui), ii.markAppAttestationTried()) : console.error("Failed to attest the app:", ui), !1
      }
    }
    async function Di(ii, ui) {
      return function(ii) {
        return "object" === typeof ii && null !== ii && ii.code === Wi.d.VpnIp.code
      }(ui) && function(ii) {
        return mi.appBridge.supports("appCheck") && ii.isLoggedIn() && !ii.hasTriedAppAttestation()
      }(ii) && await Pi(ii)
    }
    var Zi = Ui(42206),
      Xi = Ui(41756),
      Qi = Ui(41921);
    const zi = ei.c.timeForPlayerToConnect - 1e4;
    async function Yi(ii, ui, Ui, ei) {
      let Ri;
      try {
        Ri = await ii.getTrafficCode()
      } catch (vi) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", vi), new Qi.v(vi)
      }
      const {
        gameNameWithVariation: Wi,
        lobbyName: mi
      } = ui, li = () => {
        const ui = (0, Zi.e)(ii, Wi, mi, Ri, (ii => {
          var ui;
          return null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.isUsingCustomGameTexturePack(ii)) && void 0 !== ui && ui
        }));
        ui.joinOptions.wasmClient = !0;
        const li = (0, Xi.E)();
        return null !== li && (ui.joinOptions.renderBackend = li), ui.joinOptions.joinAdHold = ei, ui
      }, {
        roomName: Gi,
        joinOptions: Ii
      } = li();
      return {
        endpoint: ui.endpoint,
        roomName: Gi,
        joinOptions: Ii,
        session: {
          gameNameWithVariation: Wi,
          lobbyName: mi,
          playerDbId: ii.whamm
        },
        optionsAfterRefusal: async ui => await Di(ii, ui) ? li().joinOptions : null
      }
    }
  },
  44247: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Zi,
      g: () => Pi,
      k: () => Si,
      m: () => Di
    });
    var ei = Ui(6316),
      Ri = Ui(39222),
      Wi = Ui(6290),
      mi = Ui(44143),
      li = Ui(41968);
    let Gi = null,
      Ii = null,
      vi = null;

    function Si(ii) {
      Gi = ii, Ii = null
    }

    function Pi() {
      var ii, ui;
      return null !== (ii = null === (ui = Gi) || void 0 === ui ? void 0 : ui.footprint()) && void 0 !== ii ? ii : null
    }

    function Di() {
      var ii;
      Gi = null, Ii = null, null === (ii = vi) || void 0 === ii || ii.sessionStopped()
    }

    function Zi() {
      return vi ??= new li.e((0, Wi.j)(), {
        gc: () => {
          const ii = (0, ei.d)();
          return null === ii ? null : {
            full30s: ii.fullGcs30s(),
            high: null !== ii.highEpisode()
          }
        },
        resetBaseline: () => {
          Ii = null
        },
        markBaseline: () => {
          Ii ??= Pi()
        },
        headroomBytes: () => {
          const ii = Pi();
          return null === ii || null === Ii ? null : Ii + (0, Wi.g)() - ii
        },
        sheds: () => {
          var ii, ui;
          return null !== (ii = null === (ui = Gi) || void 0 === ui ? void 0 : ui.sheds()) && void 0 !== ii ? ii : 0
        },
        reachable: Ri.h
      }, {
        now: () => performance.now(),
        after: (ii, ui) => {
          const Ui = setTimeout(ui, ii);
          return () => {
            clearTimeout(Ui)
          }
        }
      }, (() => {
        const ii = (0, mi.e)();
        null !== ii && (0, mi.l)(ii)
      }), (ii => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${ii}`)
      })), vi
    }
  },
  8393: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return mi(ii, ui)
    }

    function Ri(ii, ui) {
      return mi(Wi(ii), Wi(ui))
    }

    function Wi(ii) {
      var ui, Ui, ei, Ri, Wi;
      return {
        textureOverrides: null !== (ui = ii.textureOverrides) && void 0 !== ui ? ui : {},
        modelOverrides: null !== (Ui = ii.modelOverrides) && void 0 !== Ui ? Ui : {},
        skyBoxes: null !== (ei = ii.skyBoxes) && void 0 !== ei ? ei : {},
        customCss: null !== (Ri = ii.customCss) && void 0 !== Ri ? Ri : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Wi = ii.animations) && void 0 !== Wi ? Wi : {}
      }
    }

    function mi(ii, ui) {
      if (ii === ui) return !0;
      if ("object" !== typeof ii || "object" !== typeof ui || null === ii || null === ui || Array.isArray(ii) !== Array.isArray(ui)) return !1;
      const Ui = ii,
        ei = ui,
        Ri = Object.keys(Ui);
      return Ri.length === Object.keys(ei).length && Ri.every((ii => Object.prototype.hasOwnProperty.call(ei, ii) && mi(Ui[ii], ei[ii])))
    }
    Ui.d(ui, {
      d: () => Ri,
      g: () => ei
    })
  },
  44137: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ti,
      f: () => si,
      j: () => Xi,
      l: () => Zi
    });
    var ei = Ui(2487),
      Ri = Ui(1495),
      Wi = Ui(44075),
      mi = Ui(9859),
      li = Ui(41934),
      Gi = Ui(41921);
    const Ii = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      vi = 3,
      Si = [500, 1500];

    function Pi(ii) {
      const ui = new URL(ii);
      return {
        secure: "https:" === ui.protocol || "wss:" === ui.protocol,
        host: ui.host,
        pathname: ui.pathname.replace(/\/+$/, ""),
        search: ui.searchParams.toString()
      }
    }

    function Di(ii, ui, Ui) {
      const {
        secure: ei,
        host: Ri,
        pathname: Wi,
        search: mi
      } = Pi(ii);
      return `${ei?"https":"http"}://${Ri}${Wi}/matchmake/${ui}/${encodeURIComponent(Ui)}${mi?`?${mi}`:""}`
    }

    function Zi(ii, ui) {
      var Ui;
      const ei = null !== (Ui = ui.protocol) && void 0 !== Ui ? Ui : "ws";
      if ("ws" !== ei) throw new Error(`seat reservation asks for the ${ei} transport`);
      const {
        secure: Ri,
        host: Wi,
        pathname: mi,
        search: li
      } = Pi(ii), Gi = new URLSearchParams(li);
      Gi.append("sessionId", ui.sessionId), ui.reconnectionToken && Gi.append("reconnectionToken", ui.reconnectionToken);
      return `${Ri?"wss":"ws"}://${ui.room.publicAddress||`${Wi}${mi}`}/${ui.room.processId}/${ui.room.roomId}?${Gi.toString()}`
    }
    async function Xi(ii, ui, Ui) {
      var li;
      let Ii = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Pi = null !== (li = Ii.sleep) && void 0 !== li ? li : ei.c,
        Zi = new Ri.d(Ii.signal),
        Xi = new mi.e((() => {
          (0, Ri.i)(Zi.controller, new mi.g("seat"))
        })),
        {
          signal: di
        } = Zi;
      try {
        const ei = await (0, Wi.d)((() => async function(ii, ui, Ui, ei) {
          var Wi;
          const {
            signal: mi,
            sleep: li
          } = ei, Ii = Di(ii, "joinOrCreate", ui), Pi = JSON.stringify(Ui);
          let Zi = null;
          for (let Di = 0; Di < vi; Di++) {
            var Xi;
            if (Di > 0) await li(null !== (Xi = Si[Di - 1]) && void 0 !== Xi ? Xi : 1500, mi);
            let ii;
            (0, Ri.n)(mi);
            try {
              ii = await zi(Ii, Pi, ei)
            } catch (di) {
              (0, Ri.n)(mi), Zi = Qi(di);
              continue
            }
            const {
              response: ui,
              answer: Ui,
              refusal: Wi,
              lost: vi
            } = ii;
            if (null === vi) {
              if (null !== Wi) throw Yi(Wi, Ui);
              if (ui.ok && null !== Ui && Ti(Ui)) return Ui;
              Zi = new Gi.u(`seat request answered HTTP ${ui.status}${null===Ui?" without JSON":" without a seat"}`, !1, void 0, ui.status)
            } else Zi = Qi(vi.error)
          }
          throw null !== (Wi = Zi) && void 0 !== Wi ? Wi : new Gi.u("seat request made no attempt", !1)
        }(ii, ui, Ui, {
          ...Ii,
          signal: di,
          sleep: Pi
        })), di, Pi);
        return Xi.answered(), ei
      } finally {
        Xi.stop(), Zi.unfollow()
      }
    }

    function Qi(ii) {
      return new Gi.u(ii instanceof Error ? ii.message : String(ii), !0, ii)
    }
    async function zi(ii, ui, Ui) {
      var ei;
      const {
        signal: Wi
      } = Ui, mi = null !== (ei = Ui.fetch) && void 0 !== ei ? ei : fetch, li = await mi(ii, {
        method: "POST",
        headers: {
          ...Ii,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: ui,
        credentials: "include",
        signal: Wi
      }), {
        answer: Gi,
        lost: vi
      } = await async function(ii) {
        try {
          const ui = await ii.json();
          return {
            answer: "object" === typeof ui && null !== ui ? ui : null,
            lost: null
          }
        } catch (ui) {
          return {
            answer: null,
            lost: ui instanceof SyntaxError ? null : {
              error: ui
            }
          }
        }
      }(li), Si = null !== Gi && "string" === typeof Gi.error ? Gi.error : null;
      var Pi;
      null !== Si && (null === (Pi = Ui.onRefusal) || void 0 === Pi || Pi.call(Ui));
      return (0, Ri.n)(Wi), {
        response: li,
        answer: Gi,
        refusal: Si,
        lost: vi
      }
    }

    function Yi(ii, ui) {
      return new Gi.n(ii, "number" === typeof(null === ui || void 0 === ui ? void 0 : ui.code) ? ui.code : 0, (0, li.l)(ii).text)
    }
    class di extends Error {
      constructor(ii, ui) {
        super(ii), this.code = ui, this.name = "SeatHttpError"
      }
    }
    async function si(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Ri,
        answer: Wi,
        refusal: mi,
        lost: li
      } = await zi(Di(ii, "reconnect", ui), JSON.stringify({
        reconnectionToken: Ui
      }), ei);
      if (null !== li) throw li.error;
      if (!Ri.ok) {
        const ii = null !== Wi && "number" === typeof Wi.code && 0 !== Wi.code ? Wi.code : Ri.status;
        throw new di(`the seat's reconnect was refused: ${null!==mi&&void 0!==mi?mi:`HTTP ${Ri.status}`}`, ii)
      }
      if (null !== mi) throw Yi(mi, Wi);
      if (null === Wi || !Ti(Wi)) throw new Error("the seat's reconnect answered " + (null === Wi ? "without JSON" : "without a seat"));
      return {
        ...Wi,
        reconnectionToken: Ui
      }
    }
    const Oi = 10;

    function ti(ii) {
      if (ii.byteLength < 2 || ii[0] !== Oi) return null;
      const ui = 2 + ii[1];
      return ui > ii.byteLength ? null : (new TextDecoder).decode(ii.subarray(2, ui))
    }

    function Ti(ii) {
      const ui = ii.room;
      return "string" === typeof ii.sessionId && "object" === typeof ui && null !== ui && "string" === typeof ui.roomId && "string" === typeof ui.processId && "string" === typeof ui.name
    }
  },
  8391: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      e: () => li
    });
    var ei = Ui(3057),
      Ri = Ui(8393);
    let Wi = null;

    function mi(ii) {
      Wi = {
        pack: ii.metaData.id === ei.c ? null : ii
      }
    }

    function li(ii) {
      return !(null === Wi || !(0, Ri.g)(Wi.pack, ii)) && (Wi = null, !0)
    }
  },
  41621: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei
    });
    const ei = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44259: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => ei
    });
    const ei = "bloxd-wasm-joined",
      Ri = "bloxd-wasm-first-view"
  },
  44063: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      followPageUiPack: () => JX,
      loadGameAheadOfCode: () => dD,
      packForGame: () => bX,
      playWasmGame: () => lQ,
      prefetchWasmPreviews: () => ID,
      setGamePackConfirm: () => VZ,
      startWasmPlay: () => CX,
      startWasmPreviews: () => GD
    });
    var ei = Ui(914),
      Ri = Ui(1515),
      Wi = Ui(433),
      mi = Ui(44070),
      li = Ui(2616),
      Gi = Ui(31),
      Ii = Ui(7269),
      vi = Ui(7578),
      Si = Ui(1755),
      Pi = Ui(2349),
      Di = Ui(1771),
      Zi = Ui(10475),
      Xi = Ui(1609),
      Qi = Ui(13469),
      zi = Ui(910),
      Yi = Ui(1612),
      di = Ui(7141),
      si = Ui(2477),
      Oi = Ui(6103);
    let ti = null,
      Ti = null,
      qi = null,
      gi = !1,
      ri = "previews",
      ki = null,
      ji = !1,
      ni = 0,
      Vi = null,
      Hi = 0;

    function Ei(ii) {
      ri = ii
    }

    function fi(ii) {
      var ui;
      const Ui = ii instanceof Error ? ii.name : null;
      return null !== (ui = zi.e.find((ii => ii === Ui))) && void 0 !== ui ? ui : "other"
    }

    function Ni() {
      ti ??= performance.now()
    }

    function yi() {
      Ki(null === ki || "ok" === ki ? "stopped" : ki)
    }

    function Ki(ii) {
      var ui;
      const Ui = Vi;
      if (null === Ui) return;
      Vi = null;
      const ei = performance.now();
      (0, Yi.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (ui = Ti) && void 0 !== ui ? ui : Ui) - Ui)),
        bootMs: Math.round(ei - Ui),
        recycles: ni
      }, {
        outcome: ii,
        deviceMemory: (0, di.i)()
      })
    }

    function ci(ii) {
      Ti ??= performance.now(), ki = ii, Hi > 0 && oi()
    }

    function oi() {
      null !== Ti && null !== ki && (0, Xi.U)("wasm_loaded", Ti, `${ki}:${(0,di.i)()}`)
    }
    const Fi = {
      ready: () => {
        si.c.markAdmissionAwaited()
      },
      adEnded: () => {
        si.c.markJoinAdEnded()
      },
      admitted: () => {
        si.c.markAdmitted()
      }
    };
    var xi = Ui(44072),
      ai = Ui(476),
      Ai = Ui(829),
      Mi = Ui(45);
    var bi = Ui(42208),
      Ji = Ui(1996),
      wi = Ui(44075),
      Bi = Ui(13429),
      Li = Ui(9859),
      Ci = Ui(42813),
      iu = Ui(2633),
      uu = Ui(8104),
      Uu = Ui(41913),
      eu = Ui(43981),
      Ru = Ui(43931);
    const Wu = {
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

    function mu(ii) {
      const ui = {
        ...eu.b[ii]
      };
      for (const Ui of Object.keys(Wu[ii])) delete ui[Ui];
      return ui
    }

    function lu() {
      var ii, ui;
      return null === (ii = null === (ui = (0, Uu.k)()) || void 0 === ui ? void 0 : ui.localPlayerAlive()) || void 0 === ii || ii
    }

    function Gu() {
      var ii, ui;
      return null !== (ii = null === (ui = (0, Uu.k)()) || void 0 === ui ? void 0 : ui.localDeaths()) && void 0 !== ii ? ii : null
    }
    const Iu = {
        current: lu,
        watch: ii => {
          let ui = lu(),
            Ui = Gu();
          return (0, uu.A)((() => {
            const ei = lu(),
              Ri = Gu(),
              Wi = null !== Ri && null !== Ui && Ri !== Ui;
            Ui = Ri, Wi ? (ui || ii(!0), ii(!1), ei && ii(!0), ui = ei) : ei !== ui && (ui = ei, ii(ei))
          }))
        }
      },
      vu = {
        states: {
          ...mu("states"),
          localPlayerAlive: Iu
        },
        events: {
          ...mu("events"),
          localPlayerAliveSet: {
            watch: Iu.watch
          }
        },
        commands: {
          ...mu("commands"),
          respawn: () => {
            var ii;
            null === (ii = (0, Uu.k)()) || void 0 === ii || ii.respawn()
          },
          playEmote: ii => {
            var ui;
            null === (ui = (0, Uu.k)()) || void 0 === ui || ui.send(Ru.e.PlayEmote, (0, Ru.R)({
              Fv: ii
            }))
          },
          applyTemporaryThirdPerson: ii => {
            var ui;
            let {
              durationMs: Ui
            } = ii;
            null === (ui = (0, Uu.k)()) || void 0 === ui || ui.thirdPersonFor(Ui)
          },
          bindCustomButtonKeys: ii => {
            var ui;
            null === (ui = (0, Uu.k)()) || void 0 === ui || ui.bindCustomButtonKeys(ii)
          },
          pressCustomButton: ii => {
            let {
              id: ui,
              down: Ui
            } = ii;
            const ei = (0, Uu.k)();
            !0 === (null === ei || void 0 === ei ? void 0 : ei.pressCustomButton(ui, Ui)) && Ui && ei.predictSpectatorSwitch(ui, iu.e.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: ii => {
            const ui = (0, Ru.ab)({
                Mv: ii
              }),
              Ui = () => {
                const ii = (0, Uu.k)();
                return !(null !== ii && void 0 !== ii && ii.isSessionLive) || ii.send(Ru.e.StopSleeping, ui)
              };
            if (!Ui()) {
              const ii = (0, uu.A)((() => {
                Ui() && ii()
              }))
            }
          },
          setCameraZoom: ii => {
            var ui;
            null === (ui = (0, Uu.k)()) || void 0 === ui || ui.setCameraZoom(ii)
          }
        },
        queries: mu("queries"),
        lookups: {
          ...mu("lookups"),
          cameraZoom: () => {
            var ii, ui;
            return null !== (ii = null === (ui = (0, Uu.k)()) || void 0 === ui ? void 0 : ui.cameraZoom()) && void 0 !== ii ? ii : 0
          }
        }
      };
    var Su = Ui(41934),
      Pu = Ui(7523),
      Du = Ui(41921),
      Zu = Ui(41929),
      Xu = Ui(44078),
      Qu = Ui(1529),
      zu = Ui(135),
      Yu = Ui(7281),
      du = Ui(3425),
      su = Ui(1429);
    const Ou = {
      AI: () => (0, Qu.f)(),
      inbuiltOverwritten: () => Yu.f,
      reflectApplyHit: () => su.b,
      definerHit: () => zu.currentUrl.c,
      emitReplaced: () => (0, Gi.e)(),
      confirmMesh: () => (0, du.c)(),
      confirmMeshHitStack: () => (0, du.d)()
    };
    var tu = Ui(41943),
      Tu = Ui(44091);
    var qu = Ui(22),
      hu = Ui(2618),
      gu = Ui(2591),
      ru = Ui(2666),
      ku = Ui(1470),
      ju = Ui(1521),
      nu = Ui(41730);

    function Vu() {
      return ju.d.get().getCurrentLanguageCode()
    }

    function Hu(ii) {
      const ui = () => {
        ii({
          translate: (ii, ui) => (0, ku.y)(Vu(), ii, ui),
          keyBindingText: ii => {
            const ui = (0, gu.t)(ii, qu.c.get("isTouchScreen"));
            return null !== ui ? (0, ku.C)(Vu(), ui.translationKey, ui.params) : (0, gu.m)((0, gu.q)(ii))
          },
          socialBadge: ru.h,
          hiddenNames: hu.d.shown,
          loadsFontRest: (0, nu.b)(Vu())
        })
      };
      let Ui = !1;
      const ei = () => {
        const ii = Vu();
        (0, ku.q)(ii).then((() => {
          Ui || ii !== Vu() || ui()
        }))
      };
      let Ri = (0, ru.l)();
      ui(), ei();
      const Wi = [(0, ju.g)((() => {
        ui(), ei()
      })), (0, Gi.k)("customBindingsChanged", ui), (0, Gi.k)("appManagerUpdated|isTouchScreen", ui), (0, ru.c)((() => {
        const ii = (0, ru.l)();
        ii !== Ri && (Ri = ii, ui())
      })), hu.d.subscribe(ui)];
      return () => {
        Ui = !0;
        for (const ii of Wi) ii()
      }
    }
    var Eu = Ui(1569),
      fu = Ui(1476),
      Nu = Ui(43814),
      yu = Ui(42e3);
    const Ku = {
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
      wasmScreens: fu.wasmScreens
    };
    let cu = null;

    function ou(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === cu ? function(ii) {
        var ui, Ui;
        let ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Ri, Wi] = ii.split(":"), mi = null !== (ui = null === (Ui = Ku[Ri]) || void 0 === Ui ? void 0 : Ui[Wi]) && void 0 !== ui ? ui : ii;
        return mi.replace(/\{\{(\w+)\}\}/g, ((ii, ui) => {
          var Ui;
          return null !== (Ui = ei[ui]) && void 0 !== Ui ? Ui : ii
        }))
      }(ii, ui) : cu(ii, ui)
    }
    const Fu = {
      background: "position:fixed;top:0;right:0;bottom:0;left:0;display:flex;align-items:center;justify-content:center;background:rgba(23,29,51,0.85);font:600 1.25rem rubik,system-ui,sans-serif;color:#fff",
      panel: "max-width:min(80vw,40rem);padding:1rem;background:#2e3a66;border:1px solid #101010;text-align:center",
      title: "margin:-1rem -1rem 1rem;padding:0.5rem 1rem;background:#394980;border-bottom:1px solid #101010;font-size:2rem;font-weight:700",
      buttons: "display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;margin-top:1rem",
      button: "min-width:88px;min-height:44px;padding:0.4em 0.8em;border:1px solid #101010;font:700 1.5rem rubik,system-ui,sans-serif;cursor:pointer",
      confirm: "background:#ffb914;color:#191202",
      cancel: "background:#e94646;color:#170505"
    };
    let xu = 0;

    function au(ii, ui, Ui) {
      const ei = document.createElement(ii);
      return ei.className = ui, Ui.append(ei), ei
    }

    function Au(ii, ui) {
      (0, Nu.c)(), xu++;
      const Ui = `failureScreen-${xu}`,
        ei = document.createElement("div");
      ei.className = "GenericPopup", ei.style.cssText = "position:relative;z-index:100", ei.setAttribute("role", "alertdialog"), ei.setAttribute("aria-modal", "true"), ei.setAttribute("aria-labelledby", `${Ui}-title`), ei.setAttribute("aria-describedby", `${Ui}-help`);
      const Ri = au("div", "MiddleScreenPopupBackground ShowBackground", ei),
        Wi = au("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", Ri);
      Wi.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const mi = au("div", "PromptGenericPopup", Wi),
        li = au("h2", "PopupHeader SmallTextBold", mi);
      li.id = `${Ui}-title`, li.textContent = ou(ii.title);
      const Gi = au("p", "PromptGenericPopupSubtitle SmallTextLight", mi);
      if (Gi.id = `${Ui}-help`, Gi.textContent = ou(ii.help, ii.helpValues), Gi.style.cssText = "margin:0;white-space:pre-line", ii.discordLink) {
        const ii = au("a", "PromptGenericPopupSubtitle SmallTextLight", mi);
        ii.href = yu.e, ii.target = "_blank", ii.rel = "noreferrer", ii.setAttribute("data-pad-mouse-only", "true"), ii.style.cssText = "display:inline-flex;align-items:center;min-height:44px;padding:0;color:#82b3f5", ii.textContent = ou("wasmScreens:reportOnDiscord")
      }
      const Ii = au("div", "PromptGenericPopupBody", mi);
      document.body.append(ei);
      const vi = "fixed" === getComputedStyle(Ri).position;
      vi || (Ri.style.cssText = Fu.background, Wi.style.cssText += `;${Fu.panel}`, li.style.cssText = Fu.title, Ii.style.cssText = Fu.buttons);
      const Si = (0, Eu.j)({
        id: Ui,
        kind: "popup",
        getRoot: () => Ri,
        close: null,
        memoryKey: null
      });
      return new Promise((Ui => {
        const Ri = ii => {
            null === ui || void 0 === ui || ui.removeEventListener("abort", Wi), Si(), ei.remove(), Ui(ii)
          },
          Wi = () => {
            Ri(!1)
          };
        null === ui || void 0 === ui || ui.addEventListener("abort", Wi, {
          once: !0
        });
        const mi = (ii, ui) => {
          const Ui = au("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${ui?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, Ii);
          Ui.type = "button", Ui.setAttribute(ui ? "data-pad-default-focus" : "data-pad-destructive", "true"), vi || (Ui.style.cssText = `${Fu.button};${ui?Fu.confirm:Fu.cancel}`), au("div", "ButtonClip", Ui), au("div", "ButtonBody", Ui).textContent = ou(ii), Ui.addEventListener("click", (() => {
            Ri(ui)
          }))
        };
        null !== ii.cancel && mi(ii.cancel, !1), mi(ii.confirm, !0)
      }))
    }
    var Mu = Ui(13425),
      bu = Ui(467),
      Ju = Ui(162),
      wu = Ui(2636),
      Bu = Ui(3390),
      pu = Ui(44058),
      Lu = Ui(3395);
    const Cu = ["none", "idle", "now"];

    function iU() {
      const ii = () => (0, Bu.y)();
      return {
        memoryBytes: () => (0, Bu.o)().buffer.byteLength,
        reserveUpFront: ui => ii().sP(ui),
        reserveAhead: ui => ii().dP(ui),
        setCeiling: ui => {
          ii().OP(ui)
        },
        lowWater: () => Cu[ii().YP()] ?? "none",
        stats: () => function(ii) {
          const ui = new Uint32Array((0, Bu.o)().buffer, ii, 17),
            Ui = ii => ui[ii] ?? 0,
            ei = ii => ({
              upFront: Ui(ii),
              ahead: Ui(ii + 1),
              onDemandInFrame: Ui(ii + 2),
              onDemand: Ui(ii + 3)
            });
          return {
            memoryBytes: Ui(0),
            initialBytes: Ui(1),
            liveBytes: Ui(2),
            peakLiveBytes: Ui(3),
            headroomBytes: Ui(4),
            unusedBytes: Ui(5),
            ceilingBytes: Ui(6),
            reservesRefused: Ui(7),
            grows: ei(8),
            grownBytes: ei(12),
            allocationsRefused: Ui(16)
          }
        }(ii().tP()),
        takeBallast: () => ii().TP(),
        takePressure: () => ii().qP()
      }
    }
    var uU = Ui(7858),
      UU = Ui(6366);
    var eU = Ui(44012),
      RU = Ui(1616),
      WU = Ui(2456),
      mU = Ui(1620),
      lU = Ui(6127),
      GU = Ui(42258),
      IU = Ui(42211),
      vU = Ui(42217),
      SU = Ui(812);
    var PU = Ui(6591),
      DU = Ui(44094),
      ZU = Ui(1478),
      XU = Ui(1495),
      QU = Ui(2487),
      zU = Ui(7152),
      YU = Ui(7245),
      dU = Ui(6755),
      sU = Ui(74),
      OU = Ui(1019),
      tU = Ui(2463),
      TU = Ui(1017),
      qU = Ui(13329),
      hU = Ui(1004),
      gU = Ui(44098),
      rU = Ui(8113),
      kU = Ui(42458),
      jU = Ui(7164),
      nU = Ui(6228);
    const VU = "webGpuHiddenKillRetry",
      HU = 144e5;
    var EU = Ui(44104);

    function fU(ii) {
      let {
        surface: ui,
        backend: Ui
      } = ii;
      const ei = (Ri = ui.width, Wi = ui.height, Math.max(0, Ri) * Math.max(0, Wi) * 8);
      var Ri, Wi;
      if ("webgl" !== Ui && "webgl1" !== Ui) return ei;
      try {
        var mi;
        const ii = ui,
          ei = "webgl" === Ui ? ii.getContext("webgl2") : ii.getContext("webgl");
        null === ei || void 0 === ei || null === (mi = ei.getExtension("WEBGL_lose_context")) || void 0 === mi || mi.loseContext()
      } catch {}
      return ei
    }
    var NU = Ui(7172);

    function yU(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Ui;
        const ei = ui(),
          Ri = ii ? ei.getContext("webgl") : ei.getContext("webgl2");
        return null !== Ri && (null === (Ui = Ri.getExtension("WEBGL_lose_context")) || void 0 === Ui || Ui.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var KU = Ui(44042),
      cU = Ui(42189);
    const oU = (FU = function(ii) {
      const ui = new URLSearchParams(ii).get("wasmFill");
      return "any" === ui || "cores" === ui ? ui : null
    }("undefined" === typeof window ? "" : window.location.search), xU = SU.c.wasm_fill_any_cores_v1, null !== FU ? "any" === FU : "any_cores" === xU);
    var FU, xU;
    const aU = "[bloxd-wasm-client]",
      AU = [6e4, 12e4];
    let MU, bU = null;

    function JU(ii, ui) {
      clearTimeout(MU), bU = ii;
      const Ui = (ii, ei, Ri) => {
        MU = setTimeout((() => {
          const {
            due: Ri,
            filledBefore: Wi
          } = (0, KU.b)(), mi = function(ii, ui, Ui) {
            if (!(0, cU.c)(oU)) return "gate";
            const ei = ii.joined();
            return null === ei ? "no-game" : ei !== bU ? "other-game" : ii.halted() ? "halted" : ui > 0 ? null : Ui > 0 ? "filled-before" : "none-listed"
          }(ui, Ri, Wi);
          if ((0, Yi.logClientMeasurement)("wasm_cache_fill", {
              due: Ri,
              filledBefore: Wi,
              atS: ei / 1e3
            }, {
              result: null !== mi && void 0 !== mi ? mi : "filling"
            }), null === mi) {
            console.info(`${aU} wasm cache fill: downloading ${Ri} module(s) for the HTTP cache, ${ei/1e3} s after playable`);
            const ii = performance.now();
            return void(0, KU.f)().then((ui => {
              let {
                downloaded: Ui,
                failed: ei
              } = ui;
              const Ri = (0, KU.b)().due,
                Wi = Math.round(performance.now() - ii),
                mi = ei > 0 ? "failed" : Ri > 0 ? "left" : "filled";
              (0, Yi.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Ui,
                failed: ei,
                left: Ri,
                ms: Wi
              }, {
                result: mi
              }), console.info(`${aU} wasm cache fill ${mi}: ${Ui} downloaded, ${ei} failed, ${Ri} still due, ${Wi} ms`)
            }))
          }
          const li = "gate" === mi ? void 0 : AU[ii + 1],
            Gi = `${aU} wasm cache fill skipped: ${mi}, ${ei/1e3} s after playable, ${`${Ri} module(s) due, ${Wi} filled before`}${void 0===li?"":"; checking again later"}`;
          "none-listed" === mi || "filled-before" === mi ? console.info(Gi) : "gate" !== mi && console.warn(Gi), void 0 !== li && Ui(ii + 1, li, li - ei)
        }), Ri)
      };
      Ui(0, AU[0], AU[0])
    }
    var wU = Ui(41867),
      BU = Ui(1129);
    const pU = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var LU = Ui(44107);
    class CU {
      constructor(ii, ui, Ui) {
        this.showView = ii, this.holdForAd = ui, this.render = Ui
      }
      pointerUnlockRequestsChanged() {
        (0, gU.M)()
      }
      untilPointerLockSettled() {
        return (0, gU.$)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, gU.D)())
        }]
      }
      setGameViewShown(ii) {
        this.showView(ii)
      }
      setGameView(ii) {
        (0, LU.k)(ii)
      }
      videoAdHold(ii, ui) {
        this.holdForAd(ii, ui)
      }
      gameRender() {
        return this.render()
      }
    }
    class ie {
      leave(ii) {
        ! function(ii) {
          if (null !== (0, Di.b)().websocketUrl) try {
            (0, uu.N)().leaveGame(ii)
          } finally {
            (0, Di.p)({
              websocketUrl: null
            })
          }
        }(ii)
      }
      isReplay() {
        return !1
      }
    }
    class ue {
      constructor(ii) {
        this.workMs = ii
      }
      watchFrameStarts(ii) {
        return (0, uu.v)(ii)
      }
      watchFrames(ii) {
        return (0, uu.t)(ii)
      }
      watchTicks(ii) {
        return (0, uu.A)(ii)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Ue = Ui(42009),
      ee = Ui(1774),
      Re = Ui(44111);

    function We(ii) {
      return ii >= 0 ? Math.min(1, ii) : 0
    }

    function me(ii, ui) {
      const {
        fade: Ui
      } = ii;
      return null === Ui || ui - Ui.at >= Ui.ms ? ii.volume : Ui.from + (ii.volume - Ui.from) * Math.max(0, (ui - Ui.at) / Ui.ms)
    }

    function le(ii) {
      const ui = Object.entries(ii),
        Ui = new Uint32Array(ui.length);
      let ei = 0;
      for (const [mi, [, li]] of ui.entries()) Ui[mi] = li.length, ei += li.length;
      const Ri = new Float64Array(3 * ei);
      let Wi = 0;
      for (const [, mi] of ui)
        for (const ii of mi) Ri.set(ii, Wi), Wi += 3;
      return {
        blocks: ui.map((ii => {
          let [ui] = ii;
          return ui
        })).join("\0"),
        counts: Ui,
        values: Ri
      }
    }
    class Ge {
      constructor(ii, ui) {
        this.core = ii, this.warn = ui, this.latest = 0
      }
      async feed() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ie;
        const ui = ++this.latest;
        let Ui;
        try {
          Ui = await ii()
        } catch (ei) {
          return void(this.core.isStopped || ui !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", ei))
        }
        ui === this.latest && (this.core.setBlockColours(Ui) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Ie() {
      return le((await Ui.e(9).then((() => Ui(39557)))).averageColors)
    }
    var ve = Ui(8120),
      Se = Ui(8128),
      Pe = Ui(41884),
      De = Ui(6559),
      Ze = Ui(42004),
      Xe = Ui(41855),
      Qe = Ui(451),
      ze = Ui(10146),
      Ye = Ui(442),
      de = Ui(171),
      se = Ui(41776);
    const Oe = [3e4, 12e4, 3e5];
    class te extends Error {}
    const Te = {
      mobTypes: Qe.l,
      vehicleTypes: ze.d,
      mobAiStates: Qe.i,
      playerPoses: Ye.j
    };
    var qe = Ui(41759),
      he = Ui(41783),
      ge = Ui(41805);

    function re(ii) {
      const {
        lost: ui,
        nowMs: Ui,
        drewAtMs: ei,
        visibilityChangedAtMs: Ri,
        hidden: Wi,
        animationFrameAtMs: mi
      } = ii;
      let li;
      return li = Wi ? "hidden" : null === ei ? "none" : null !== Ri && Ri > ei ? "shown" : ke(Ui - ei), {
        lossCause: void 0 === ui ? "none" : (0, jU.m)(!1, ui.message, "destroyed" === ui.reason),
        lossStall: li,
        lossRaf: null === mi ? "none" : ke(Ui - mi)
      }
    }

    function ke(ii) {
      return String(Math.max(0, Math.round(ii)))
    }
    var je = Ui(6343),
      ne = Ui(41550),
      Ve = Ui(41956);
    const He = [15, 60, 300, 900, 1800],
      Ee = 4,
      fe = 100;

    function Ne(ii, ui) {
      return Math.max(0, Math.floor((ui - ii) / 1e3))
    }

    function ye(ii) {
      return He.filter((ui => ui <= ii)).length
    }

    function Ke(ii) {
      return ii
    }

    function ce(ii) {
      var ui;
      return null !== (ui = He[ye(ii) - 1]) && void 0 !== ui ? ui : 0
    }

    function oe(ii) {
      return Math.round(ii / ne.h)
    }
    var Fe = Ui(41882),
      xe = Ui(44120),
      ae = Ui(1228),
      Ae = Ui(10804),
      Me = Ui(44124),
      be = Ui(44132),
      Je = Ui(3450),
      we = Ui(1598);
    const Be = "Reconnecting";
    class pe {
      constructor(ii) {
        this.hooks = ii, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ii => {
          ii.persisted || this.leave()
        }, this.controller = new Je.f((ui => ii.reconnect(ui)), {
          isSessionLive: () => !this.ended && ii.isLive(),
          onPhaseChanged: ii => {
            this.onPhaseChanged(ii)
          },
          onReconnected: ui => {
            ii.onReconnected(ui)
          },
          onGaveUp: ui => {
            !this.ended && ii.isLive() && ii.onGaveUp(this.sessionBased, ui)
          }
        })
      }
      onInitialInfo(ii, ui) {
        this.graceMs = ii, this.sessionBased = ui
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(ii) {
        this.ended || this.controller.onConnectionLost(ii, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const ii = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          ui = this.controller.heldToken;
        this.end(), ii && "" !== ui && this.hooks.releaseSeat(ui)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ii) {
        const ui = (0, Je.F)(ii);
        ui !== this.stopped && (this.stopped = ui, this.hooks.freeze(ui));
        const Ui = "frozen" === ii || "resuming" === ii && this.frozen;
        Ui && !this.frozen ? (0, we.C)(Be, {
          overridesPause: !0
        }) : !Ui && this.frozen && (0, we.y)(Be), this.frozen = Ui, this.setListening("connected" !== ii), Gi.h.dS(Je.B, Ui ? "frozen" : ii)
      }
      setListening(ii) {
        ii !== this.listening && (this.listening = ii, ii ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Le = Ui(7912),
      Ce = Ui(4500);
    const iR = Ce.x.KeysDisabled | Ce.x.LookFrozen | Ce.x.ClicksSuppressed,
      uR = Je.g;
    var UR = (0, be.b)("resumingConn");
    class eR {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ii, this.now = ui, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, UR, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new pe({
          reconnect: ii => this.reconnect(ii),
          isLive: () => ii.isLive(),
          onReconnected: ui => {
            this.landed = ui, ii.onReconnected(ui), this.landIfResumed()
          },
          onGaveUp: (ui, Ui) => {
            this.abortAttempt(), ii.onGaveUp(ui, Ui)
          },
          freeze: ui => {
            ii.qN(ui), (0, Le.g)(iR, ui ? iR : 0, "reconnectFreeze")
          },
          releaseSeat: ii => {
            this.releaseSeat(ii)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Me.e)(this, UR)[UR]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ii) {
        let {
          conn: ui,
          graceMs: Ui,
          sessionBased: ei,
          replayOffer: Ri
        } = ii;
        this.session.onInitialInfo(Ui, ei), this.isResuming() && (this.initialInfoConn = ui, this.initialInfoOffer = Ri, this.landIfResumed())
      }
      onResumeComplete(ii) {
        0 !== ii && (ii === (0, Me.e)(this, UR)[UR] ? ((0, Me.e)(this, UR)[UR] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ii))
      }
      onDropped(ii) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Me.e)(this, UR)[UR] = 0, this.session.onConnectionLost(ii)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Me.e)(this, UR)[UR] = 0, this.session.end()
      }
      reconnect(ii) {
        const ui = this.attempt;
        if (null !== ui && this.awaitingJoinRoom(ui)) return ui.result;
        this.abortAttempt();
        const Ui = new AbortController,
          ei = this.drops,
          Ri = {
            attachedAt: null
          },
          Wi = this.shell.reconnect(ii, Ui.signal, (() => {
            Ri.attachedAt = this.now()
          })).then((ii => {
            if (this.clearAttempt(mi), this.drops !== ei) throw new Error("the resumed room dropped before its attempt settled");
            return ii
          }), (ii => {
            throw this.clearAttempt(mi), ii
          })),
          mi = {
            abort: Ui,
            socket: Ri,
            result: Wi
          };
        return this.attempt = mi, Wi
      }
      clearAttempt(ii) {
        this.attempt === ii && (this.attempt = null)
      }
      abortAttempt() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const ui = this.attempt;
        this.attempt = null, null === ui || void 0 === ui || ui.abort.abort(ii)
      }
      awaitingJoinRoom(ii) {
        const ui = ii.socket.attachedAt;
        return null !== ui && this.now() - ui < uR
      }
      releaseSeat(ii) {
        const ui = this.attempt,
          Ui = null !== ui && this.awaitingJoinRoom(ui);
        this.abortAttempt(new Du.t), Ui || this.shell.releaseSeat(ii)
      }
      landIfResumed() {
        const ii = this.landed;
        if (null !== ii && ii.conn === this.initialInfoConn) {
          const ui = this.initialInfoOffer && this.completedEarlyConn !== ii.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !ui) return void this.session.onResumed();
          (0, Me.e)(this, UR)[UR] = ii.conn, this.session.onResuming()
        }
      }
    }
    class RR {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ii, this.now = ui, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ii;
          const ui = this.now(),
            Ui = ui - this.lastCheckAt <= 2e3;
          this.lastCheckAt = ui;
          const ei = "visible" === document.visibilityState;
          !ei || Ui && this.wasVisible || (this.resumedAt = ui), this.wasVisible = ei, ei && null !== (ii = pU.serverSilenceExcused) && void 0 !== ii && ii.call(pU) ? this.lastHeardAt = ui : ei && ui - this.lastHeardAt > 12e3 && ui - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = ui(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var WR = Ui(44137);
    var mR = Ui(41828),
      lR = Ui(41820),
      GR = Ui(3057),
      IR = Ui(2573),
      vR = Ui(6992),
      SR = Ui(41858),
      PR = Ui(8391);

    function DR(ii) {
      let {
        pack: ui,
        gameSource: Ui
      } = ii;
      if (null !== Ui && "" !== Ui) return `game:${Ui}`;
      if (null === ui) return "default";
      const {
        id: ei,
        version: Ri
      } = ui.metaData;
      if (ei !== GR.m.CUSTOM) return `${ei}@${Ri}`;
      const Wi = [];
      for (const mi of [ui.textureOverrides, ui.modelOverrides, ui.animations])
        for (const [ii, ui] of Object.entries(null !== mi && void 0 !== mi ? mi : {})) Wi.push(`${ii}:${ui.length}`);
      return `${ei}:${(0,IR.p)(Wi.join())}`
    }
    var ZR = Ui(7239),
      XR = Ui(6574),
      QR = Ui(44143),
      zR = Ui(1194),
      YR = Ui(6576),
      dR = Ui(121),
      sR = Ui(6316),
      OR = Ui(978),
      tR = Ui(6252),
      TR = Ui(6302),
      qR = Ui(6268),
      hR = Ui(42198),
      gR = Ui(7274),
      rR = Ui(44148);
    const kR = Object.values(ve.o).reduce(((ii, ui) => ii | ui), 0);

    function jR(ii) {
      let {
        flagOn: ui,
        forced: Ui,
        gpuOff: ei,
        mobile: Ri,
        preset: Wi,
        debug: mi = !1,
        tier: li = null,
        armB: Gi = !1
      } = ii;
      if (!(null !== Ui && void 0 !== Ui ? Ui : ui && !ei)) return 0;
      let Ii;
      if (null === li) {
        if (Ii = function(ii, ui) {
            return ii || "low" === ui ? ve.s.Low : "high" === ui || "ultra" === ui ? ve.s.High : ve.s.Default
          }(Ri, Wi), Ii === ve.s.Low && !mi) return 0
      } else Ii = nR[li];
      const vi = (mi ? ve.e : 0) | (Gi ? ve.c : 0);
      return (kR | Ii << ve.i | vi) >>> 0
    }
    const nR = {
      low: ve.s.Low,
      default: ve.s.Default,
      high: ve.s.High
    };
    var VR = Ui(39222),
      HR = Ui(7005),
      ER = Ui(41903),
      fR = Ui(41901),
      NR = Ui(41911);
    const yR = Se.mb.ChunkRequested | Se.mb.ChunkStored | Se.mb.MeshLanded | Se.mb.PlayerChunk | Se.mb.WorldgenQueued | Se.mb.WorldgenGenerated | Se.mb.PlaceWaitOut | Se.mb.PlacedLateNear | Se.mb.PlacedLateFar;
    var KR = Ui(6738),
      cR = Ui(42670),
      oR = Ui(4506),
      FR = Ui(2190),
      xR = Ui(2280),
      aR = Ui(1891),
      AR = Ui(5711),
      MR = Ui(785),
      bR = Ui(864);
    const JR = 5,
      wR = 1e4,
      BR = 150,
      pR = BR + 10;
    let LR, CR = [],
      iW = 0,
      uW = !1;

    function UW(ii, ui) {
      uW || (uW = !0, document.addEventListener("pointerlockchange", (() => {
        iW++
      })));
      const Ui = iW,
        ei = performance.now();
      clearTimeout(LR), LR = setTimeout((() => {
        const Ri = performance.now();
        Ri - ei > 2 * BR || !ii() || ! function(ii) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && iW === ii && !(0, Pi.f)()
        }(Ui) || (CR = CR.filter((ii => Ri - ii < wR)), CR.length >= JR || (CR.push(Ri), window.focus(), ui()))
      }), BR)
    }
    var eW = Ui(7205);

    function RW(ii) {
      const ui = ii instanceof Element && ii !== document.body && ii !== document.documentElement && !(0, xR.j)(ii) && !ii.closest("#root");
      return {
        editable: (0, eW.f)(ii),
        outsideView: ui
      }
    }
    var WW = Ui(1202),
      mW = Ui(6383);

    function lW(ii) {
      return ii instanceof HTMLIFrameElement && null !== ii.closest(`[${mW.g}]`)
    }
    var GW = Ui(4515),
      IW = Ui(8140),
      vW = Ui(6747);
    const SW = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((ii => `[role='${ii}']:not([aria-disabled='true'])`))].join(", ");
    class PW {
      constructor(ii) {
        this.releaseAsk = void 0, this.onPointer = ii => {
          (0, gU.z)() && "mouse" === ii.pointerType && ("pointercancel" === ii.type ? this.end(!1) : "pointerup" !== ii.type && 0 !== ii.buttons || this.end(!0))
        }, this.releaseAsk = new vW.c(ii)
      }
      press(ii) {
        this.end(!1);
        const ui = function(ii) {
          return ii instanceof Element && (null !== ii.closest(SW) || "pointer" === getComputedStyle(ii).cursor)
        }(ii);
        return ui && (0, gU.T)(!0), ui
      }
      end(ii) {
        this.releaseAsk.cancel(), (0, gU.z)() && ((0, gU.T)(!1), ii && this.releaseAsk.start())
      }
    }
    var DW = Ui(1653),
      ZW = Ui(44154),
      XW = Ui(7449);
    const QW = 1e3 / 72;
    class zW {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(ii, ui, Ui) {
        if (null !== this.fell) return null;
        if (!Ui) return this.leftPlay(), null;
        const ei = this.lastMs;
        if (this.lastMs = ii, null === ei) return null;
        const Ri = ii - ei;
        if (!(Ri > 0) || Ri > 5e3) return this.leftPlay(), this.lastMs = ii, null;
        this.started = !0, this.playMs += Ri, this.sinceEnteredMs += Ri, this.windowMs += Ri, this.intervals.push(Ri);
        const Wi = Ri > XW.d,
          mi = "drawn" !== ui;
        return this.late += Wi ? 1 : 0, this.undrawn += mi ? 1 : 0, this.hitches += Wi || mi ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const ii = this.intervals.length,
          ui = YW(this.intervals),
          Ui = this.late / ii,
          ei = this.undrawn / ii,
          Ri = ui <= 20 && this.hitches / ii >= .2,
          Wi = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), Wi ? (this.badInRow = Ri ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: ui,
          lateShare: Ui,
          undrawnShare: ei
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function YW(ii) {
      var ui;
      const Ui = [...ii].sort(((ii, ui) => ii - ui));
      return null !== (ui = Ui[Ui.length >> 1]) && void 0 !== ui ? ui : Number.NaN
    }
    const dW = 1e3,
      sW = {
        look: 1 / 0,
        press: 1 / 0
      };
    let OW = null,
      tW = !1;

    function TW(ii, ui) {
      if (!tW) return;
      null !== OW && OW[ui ? "lookStamps" : "pressStamps"]++;
      const Ui = ui ? "look" : "press";
      ii < sW[Ui] && (sW[Ui] = ii)
    }

    function qW(ii, ui, Ui, ei) {
      if ("mid_frames" !== ui) return ii;
      const {
        parts: Ri,
        overridden: Wi
      } = (0, qR.h)();
      if (!Ri.has("transfer")) return console.info(`[mid frames] parts ${[...Ri].join(",")||"none"}: no transfer`), ii;
      Wi && console.info(`[mid frames] parts ${[...Ri].join(",")}`);
      const mi = Ui ? ei ? function() {
        var ii;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const ui = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === ui || void 0 === ui || null === (ii = ui.getExtension("WEBGL_lose_context")) || void 0 === ii || ii.loseContext(), null !== ui
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== mi ? (console.info(`[mid frames] none this session: ${mi}`), ii) : ii.transferControlToOffscreen()
    }
    class hW {
      constructor() {
        this.element = null
      }
      set(ii) {
        if (ii === (null !== this.element)) return;
        var ui;
        if (!ii) return null === (ui = this.element) || void 0 === ui || ui.remove(), void(this.element = null);
        const Ui = document.createElement("div");
        Ui.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Ui), Ui.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Ui
      }
    }
    class gW {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = ii, this.sumMs = 0, this.count = 0
      }
      add(ii) {
        this.sumMs += ii, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * ii) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class rW {
      constructor(ii, ui, Ui) {
        var ei, Ri;
        this.arm = ii, this.offscreen = ui, this.host = Ui, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new hW, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, DW.q)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new gW(null === (ei = this.lagSamples) || void 0 === ei ? void 0 : ei.raf), this.lagMid = new gW(null === (Ri = this.lagSamples) || void 0 === Ri ? void 0 : Ri.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new zW, this.drewMid = !1;
        const {
          parts: Wi,
          overridden: mi
        } = (0, qR.h)();
        this.parts = Wi, this.partsOverridden = mi, this.since = performance.now(), tW = !0, sW.look = 1 / 0, sW.press = 1 / 0, null !== this.lagSamples && (OW = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ii, ui, Ui, ei) {
          window.__bloxdMidFrameLag = () => ({
            arm: ii,
            offscreen: ui,
            raf: kW(Ui.raf),
            mid: kW(Ui.mid),
            counts: {
              ...ei
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, OW))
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
      holds(ii, ui) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ii && !(0, ZW.g)(dW, ui)
      }
      animationFrame(ii) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ii - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ii
      }
      afterAnimationFrame(ii, ui, Ui) {
        const ei = performance.now();
        "drawn" === ui && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, ei, !0));
        const Ri = this.host.inGame(),
          Wi = this.fallBackWatch.frame(ii, ui, Ri && !document.hidden);
        if (null !== Wi && this.fallBack(Wi), this.hold.set(this.holds(Ri, ei)), ei - this.since >= 6e4 && this.report(ei), !this.drawsMids) return;
        const mi = this.intervalMs(),
          li = this.skipWhy(Ri, mi, ui, ei - Ui, ei);
        null === li ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ii + mi / 2 - ei))) : this.skip(li)
      }
      fallBack(ii) {
        this.clearTimer(),
          function(ii, ui, Ui) {
            (0, Yi.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(ii.playMs / 1e3),
              median_ms: Math.round(10 * ii.medianMs) / 10,
              late_pct: Math.round(100 * ii.lateShare),
              undrawn_pct: Math.round(100 * ii.undrawnShare)
            }, {
              ...Ui,
              drew: ui ? "yes" : "no"
            }), (0, Xi.K)({
              value: ui ? "midfb_drew" : "midfb_shadow",
              playMs: ii.playMs
            })
          }(ii, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), tW = !1, this.report(performance.now())
      }
      skipWhy(ii, ui, Ui, ei, Ri) {
        return ii ? document.hidden ? "hidden" : (0, ZW.g)(dW, Ri) ? "projected" : ui >= QW && ui <= 20 ? "paced" === Ui ? "gpu_paced" : Math.max(ei, this.midCostMs) > ui / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, ZW.g)(dW, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ii = performance.now(),
          ui = this.host.runMid(ii);
        switch (this.midCostMs = performance.now() - ii, ui) {
          case ve.jc.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case ve.jc.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case ve.jc.NotDrawn:
            this.skip("not_drawn");
            break;
          case ve.jc.Refused:
            this.skip("refused"), this.countRefusal(ii)
        }
      }
      intervalMs() {
        return YW(this.intervals)
      }
      skip(ii) {
        var ui;
        this.skips.set(ii, (null !== (ui = this.skips.get(ii)) && void 0 !== ui ? ui : 0) + 1), null !== this.lagSamples && this.count(`skip_${ii}`)
      }
      countRefusal(ii) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const ui = this.host.midRefusal(ii);
        0 === ui && this.count("refused_unexplained");
        for (let Ui = 0; Ui < 32; Ui++) ui & 1 << Ui && this.count(`refused_bit_${Ui}`)
      }
      count(ii) {
        var ui;
        null !== this.lagSamples && null !== OW && (OW[ii] = (null !== (ui = OW[ii]) && void 0 !== ui ? ui : 0) + 1)
      }
      drew(ii, ui, Ui) {
        const ei = Ui ? Math.min(sW.look, sW.press) : sW.look;
        ei !== 1 / 0 && ii.add(ui - ei), sW.look = 1 / 0, Ui && (sW.press = 1 / 0)
      }
      report(ii) {
        var ui, Ui;
        const ei = (ii - this.since) / 1e3;
        if (0 === this.rafDrawn || ei <= 0) return void(this.since = ii);
        const Ri = this.intervalMs(),
          Wi = {
            seconds: Math.round(ei),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / ei * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Ri) ? Math.round(10 * Ri) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [mi, li] of this.skips) Wi[`skip_${mi}`] = li;
        (0, Yi.logClientMeasurement)("mid_frames", Wi, this.tags), this.since = ii, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new gW(null === (ui = this.lagSamples) || void 0 === ui ? void 0 : ui.raf), this.lagMid = new gW(null === (Ui = this.lagSamples) || void 0 === Ui ? void 0 : Ui.mid)
      }
    }

    function kW(ii) {
      const ui = [...ii].sort(((ii, ui) => ii - ui)),
        Ui = ii => {
          var Ui;
          return 0 === ui.length ? null : null !== (Ui = ui[Math.min(ui.length - 1, Math.ceil(ii * ui.length) - 1)]) && void 0 !== Ui ? Ui : null
        };
      return {
        n: ui.length,
        p50: Ui(.5),
        p90: Ui(.9),
        p99: Ui(.99)
      }
    }
    const jW = new Set([ve.Nb.KeyDown, ve.Nb.MouseMove, ve.Nb.MouseDown, ve.Nb.Wheel, ve.Nb.TouchStart, ve.Nb.TouchMove]);

    function nW(ii) {
      return (ii.shiftKey ? ve.nc.Shift : 0) | (ii.ctrlKey ? ve.nc.Ctrl : 0) | (ii.altKey ? ve.nc.Alt : 0) | (ii.metaKey ? ve.nc.Meta : 0) | ("repeat" in ii && ii.repeat ? ve.nc.Repeat : 0) | (ii.isTrusted ? 0 : ve.nc.Untrusted | function(ii) {
        try {
          const {
            editable: ui,
            outsideView: Ui
          } = RW(ii.target);
          return (ui ? ve.nc.UntrustedEditable : 0) | (Ui ? ve.nc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ii))
    }

    function VW(ii) {
      return "touchOnly" !== (0, MR.d)() && "function" === typeof ii.requestPointerLock && !(0, aR.f)(navigator.userAgent)
    }

    function HW(ii) {
      return 0 === ii.button ? ii.altKey ? IW.i["Alt+Left Click"] : IW.i.Mouse1 : 1 === ii.button ? IW.i.Mouse2 : IW.i.Mouse3
    }

    function EW(ii) {
      return 1 === ii ? 4 : 2 === ii ? 2 : 1 << ii
    }
    const fW = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      NW = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      yW = 32768,
      KW = 1,
      cW = 10;

    function oW(ii) {
      return Math.min(Math.max(Math.round(ii), 0), 65535)
    }

    function FW(ii, ui, Ui) {
      const ei = function() {
          const ii = new AbortController,
            ui = {
              capture: !0,
              passive: !0,
              signal: ii.signal
            };
          let Ui = !1,
            ei = -1 / 0,
            Ri = !1,
            Wi = !0;
          document.addEventListener("pointerover", (ii => {
            "touch" !== ii.pointerType && (Ui = lW(ii.target), Wi ||= Ui)
          }), ui);
          const mi = ii => {
            ei = performance.now(), Ri = ii.type.startsWith("touch") || "touch" === ii.pointerType
          };
          for (const li of mW.e) window.addEventListener(li, mi, ui);
          return document.addEventListener("visibilitychange", (() => {
            Wi ||= document.hidden
          }), ui), window.addEventListener("blur", (() => {
            const ii = navigator.userActivation,
              ui = (null === ii || void 0 === ii ? void 0 : ii.isActive) && performance.now() - ei > mW.k;
            Wi = Ui || Ri || ui
          }), {
            passive: !0,
            signal: ii.signal
          }), {
            tookItself: () => !Wi && document.hasFocus() && lW(document.activeElement),
            stop: () => {
              ii.abort(), Wi = !0
            }
          }
        }(),
        Ri = [ei.stop],
        Wi = (ii, ui, Ui, ei) => {
          const Wi = ii => {
            (0, xR.r)(ii) || Ui(ii)
          };
          ii.addEventListener(ui, Wi, ei), Ri.push((() => {
            ii.removeEventListener(ui, Wi, ei)
          }))
        },
        mi = (ii, ui) => {
          Ri.push((0, WW.e)(ii, (ii => {
            (0, xR.r)(ii) || ui(ii)
          })))
        },
        li = {
          capture: !0,
          passive: !0
        },
        Gi = (ii, Ui, ei, Ri, Wi) => (!(0, GW.e)() || !jW.has(ii)) && (ui(ii, Ui, ei, Ri, Wi), !0),
        Ii = () => document.pointerLockElement === ii,
        vi = (0, bR.e)(),
        Si = ii => {
          ii.ctrlKey && Ui.ctrlCombosAreGames() && !(0, Le.c)(ii.target) && !(0, AR.h)(ii) && ii.preventDefault()
        },
        Pi = (ii, ei, Ri) => {
          Ui.inspect(ii, ei, !1), ui(ve.Nb.KeyUp, ei, 0, 0, (0, oR.l)(Ri, ii.timeStamp)), Ui.keyReleased(ei)
        },
        Di = new Map,
        Zi = (ii, ui, Ui) => ii[Ui] || ("AltRight" === ui || "ControlLeft" === ui) && ii.getModifierState("AltGraph"),
        Xi = new Map,
        Qi = () => {
          Di.clear(), Xi.clear()
        },
        zi = ii => {
          if (ii.isTrusted && document.hasFocus())
            for (const [ui, Ui] of Xi) Xi.delete(ui), Zi(ii, ui, Ui) || (Di.delete(ui), Pi(ii, IW.i[ui], nW(ii)))
        };
      ii.tabIndex = -1;
      let Yi = 0,
        di = 0;
      const si = () => {
          const ui = ii.getBoundingClientRect();
          Yi = ui.left, di = ui.top
        },
        Oi = !Ui.canLock(),
        ti = Oi && (0, aR.f)(navigator.userAgent);
      let Ti = "mouse";
      const qi = () => !Ii() && ("mouse" === Ti || !Ui.touchUiShown()),
        gi = (ii, ui, Ui) => {
          const ei = (oW(ii.clientX - Yi) | oW(ii.clientY - di) << 16) >>> 0;
          Gi(ve.Nb.MouseMove, ve.pc.Point, ui, Ui, ei)
        },
        ri = () => {
          Ui.viewShown() && (0, gU.db)()
        };
      let ki = !1,
        ji = 0;
      const ni = () => {
        ki && (ki = !1, Ui.viewShown() && (0, gU.bb)())
      };
      Ri.push((() => {
        clearTimeout(ji)
      })), Wi(window, "keydown", (ii => {
        "Escape" === ii.key ? (0, gU.n)() : ii.repeat || (0, Le.c)(ii.target) || (ki = !0, clearTimeout(ji), ji = window.setTimeout(ni, 0))
      }), li), Wi(window, "keydown", (ii => {
        ni(), Si(ii), zi(ii);
        const ui = IW.i[ii.code];
        if ("number" !== typeof ui || !Ui.viewShown()) return;
        const ei = (0, Le.c)(ii.target);
        ei || !Ui.prevents(ui) && !fW.has(ii.code) || ii.preventDefault(), ii.repeat || Ui.inspect(ii, ui, !0), Gi(ve.Nb.KeyDown, ui, 0, 0, (0, oR.l)(nW(ii), ii.timeStamp)) && Di.set(ii.code, ui), ei || Ui.keyPressed(ui)
      }), {
        capture: !1,
        passive: !1
      }), Wi(window, "keyup", (ii => {
        "Escape" === ii.key && (0, gU.q)(), Si(ii), Di.delete(ii.code), Xi.delete(ii.code), zi(ii);
        const ui = IW.i[ii.code];
        "number" === typeof ui && Pi(ii, ui, nW(ii))
      }), {
        capture: !0,
        passive: !1
      }), Wi(document, "fullscreenchange", (ii => {
        document.fullscreenElement && (0, gU.D)() && !Ii() && Tu(ii), (0, gU.s)()
      }), {
        passive: !0
      });
      const Vi = ii => {
        "mouse" === Ti && qi() ? gi(ii, ii.movementX, ii.movementY) : Ii() ? (TW(ii.timeStamp, !0), Gi(ve.Nb.MouseMove, ve.pc.Stamped, ii.movementX, ii.movementY, (0, oR.l)(0, ii.timeStamp))) : Gi(ve.Nb.MouseMove, 0, ii.movementX, ii.movementY, 0)
      };
      let Hi, Ei = !1,
        fi = null,
        Ni = 0,
        yi = null;
      const Ki = ii => {
          const ui = yi;
          return !Ei || !ii.isTrusted || (null === ui || void 0 === ui ? void 0 : ui.type) !== ii.type || ("mousemove" !== ii.type && ui.button !== ii.button || (yi = null, !1))
        },
        ci = ii => {
          const ui = Hi;
          return Hi = ii.buttons, ui
        },
        oi = (ii, ui) => {
          yi = {
            type: ii,
            button: ui.button
          }
        },
        Fi = ii => Ei && ii.isTrusted && "mouse" === ii.pointerType;
      mi("mousemove", (ii => {
        if (!Ki(ii)) return;
        Vi(ii);
        const ui = fi;
        fi = null, null !== ui && ii.isTrusted && (ui.plain && ui.x === ii.movementX && ui.y === ii.movementY ? ui.locked && Ii() && (0 !== ii.movementX || 0 !== ii.movementY) && ++Ni >= cW && (Ei = !0) : Ni = 0)
      }));
      let xi = 0,
        ai = 0;
      const Ai = [];
      let Mi = 0,
        bi = !1;
      const Ji = (ii, ei) => {
          var Ri;
          const Wi = ei <= 2 ? null !== (Ri = Ai[ei]) && void 0 !== Ri ? Ri : HW(ii) : void 0;
          void 0 !== Wi && Ui.inspect(ii, Wi, !1), ui(ve.Nb.MouseUp, ei, ii.clientX, ii.clientY, (0, oR.l)(nW(ii), ii.timeStamp)), void 0 !== Wi && Ui.keyReleased(Wi)
        },
        wi = (ii, ui, Ui) => {
          const ei = ii.isTrusted && "number" === typeof ii.buttons;
          if (Ui && (Mi = ei && 0 !== (ii.buttons & EW(ui)) ? Mi | 1 << ui : Mi & ~(1 << ui)), !ei) return; - 1 === ui && 0 !== ii.buttons && (bi = !0);
          const Ri = (ai | xi) & Mi;
          if (0 !== Ri && (-1 !== ui || bi))
            for (let Wi = 0; Ri >> Wi !== 0; Wi++) {
              const Ui = 1 << Wi;
              Wi !== ui && 0 !== (Ri & Ui) && 0 === (ii.buttons & EW(Wi)) && (Mi &= ~Ui, xi &= ~Ui, 0 !== (ai & Ui) && (ai &= ~Ui, Ji(ii, Wi)))
            }
        };
      let Bi = !1,
        Li = !1;
      const Ci = ii => {
          if ((0, GW.e)()) return;
          zi(ii), wi(ii, ii.button, !0);
          const ei = 1 << ii.button;
          if (!Ii() && (0, gU.Z)() && (0, gU.e)() && (Li = !0, !Bi)) return void(xi |= ei);
          xi &= ~ei;
          const Ri = ii.button <= 2 ? HW(ii) : void 0;
          void 0 !== Ri && (Ai[ii.button] = Ri, Ui.inspect(ii, Ri, !0)), qi() && gi(ii, 0, 0), ui(ve.Nb.MouseDown, ii.button, ii.clientX, ii.clientY, (0, oR.l)(nW(ii), ii.timeStamp)), ai |= ei, void 0 !== Ri && Ui.keyPressed(Ri)
        },
        iu = ii => {
          zi(ii), wi(ii, ii.button, !1);
          const ui = 1 << ii.button,
            Ui = 0 !== (xi & ~ai & ui);
          xi &= ~ui, ai &= ~ui, Ui || Ji(ii, ii.button)
        };
      Wi(ii, "mousedown", (ii => {
        Ki(ii) && Ci(ii)
      }), li), Wi(window, "mouseup", (ii => {
        Ki(ii) && iu(ii)
      }), li), Wi(ii, "contextmenu", (ii => {
        ii.preventDefault()
      }), {
        passive: !1
      });
      const uu = ii => {
        (Ii() || (0, gU.w)() && (0, we.E)()) && (ii.ctrlKey || vi && !document.fullscreenElement) && ii.preventDefault()
      };
      Wi(ii, "wheel", (ii => {
        uu(ii), zi(ii), wi(ii, -1, !1), Gi(ve.Nb.Wheel, ii.deltaMode, ii.deltaX, ii.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Uu = {
          capture: !0,
          passive: !1
        },
        eu = ii => {
          ii ? window.addEventListener("wheel", uu, Uu) : window.removeEventListener("wheel", uu, Uu)
        };
      eu((0, gU.w)()), Ri.push((0, gU.I)(eu)), Ri.push((() => {
        eu(!1)
      }));
      const Ru = new Map,
        Wu = new Set,
        mu = ii => {
          const ui = "stylus" === ii.touchType;
          for (const Ui of Ru.values())
            if (!Ui.touched && (ui || Math.abs(ii.clientX - Ui.x) <= KW && Math.abs(ii.clientY - Ui.y) <= KW)) return Ui.touched = !0, !0;
          return !1
        },
        lu = ii => 32767 & ii,
        Gu = new Set,
        Iu = ii => Ui => {
          TW(Ui.timeStamp, ii === ve.Nb.TouchMove);
          const ei = (0, oR.l)(nW(Ui), Ui.timeStamp);
          ii !== ve.Nb.TouchStart && ii !== ve.Nb.TouchMove || ((ii, Ui) => {
            const ei = ii.touches;
            if (ei)
              for (const Ri of Gu) {
                let ii = !1;
                for (let ui = 0; ui < ei.length && !ii; ui++) ii = lu(ei[ui].identifier) === Ri;
                ii || (Gu.delete(Ri), ui(ve.Nb.TouchCancel, Ri, 0, 0, Ui))
              }
          })(Ui, ei);
          const Ri = Ui.changedTouches;
          for (let ui = 0; ui < Ri.length; ui++) {
            const Ui = Ri[ui];
            if (ii === ve.Nb.TouchStart && mu(Ui) && Wu.add(Ui.identifier), Wu.has(Ui.identifier)) {
              ii !== ve.Nb.TouchEnd && ii !== ve.Nb.TouchCancel || Wu.delete(Ui.identifier);
              continue
            }
            const Wi = lu(Ui.identifier),
              mi = Gi(ii, Wi, Ui.clientX - Yi, Ui.clientY - di, ei);
            ii === ve.Nb.TouchStart ? mi && Gu.add(Wi) : ii !== ve.Nb.TouchMove && Gu.delete(Wi)
          }
        },
        vu = Iu(ve.Nb.TouchStart);
      Wi(ii, "touchstart", (ii => {
        ii.preventDefault(), (0, GW.e)() || (Ui.touchStarting(), vu(ii))
      }), {
        passive: !1
      }), Wi(ii, "touchmove", Iu(ve.Nb.TouchMove), li), Wi(ii, "touchend", Iu(ve.Nb.TouchEnd), li), Wi(ii, "touchcancel", Iu(ve.Nb.TouchCancel), li);
      const Su = ii => yW | 32767 & ii,
        Pu = (ii, ui) => {
          Gi(ii, Su(ui.pointerId), ui.clientX - Yi, ui.clientY - di, (0, oR.l)(nW(ui), ui.timeStamp))
        },
        Du = new PW(ri);
      Wi(window, "pointerdown", (ui => {
        ui.isTrusted && (yi = null), Ti = ui.pointerType, "mouse" === ui.pointerType && (ci(ui), ui.target === ii ? Du.end(!1) : Du.press(ui.target) || ri())
      }), li), Ri.push((() => {
        Du.end(!1)
      })), Wi(ii, "pointerdown", (ii => {
        "pen" === ii.pointerType && 0 === ii.button && (0, gU.w)() && (0, we.E)() ? (ii.preventDefault(), (0, GW.e)() || (Ru.set(ii.pointerId, {
          x: ii.clientX,
          y: ii.clientY,
          touched: !1
        }), Ui.touchStarting(), Pu(ve.Nb.TouchStart, ii))) : Fi(ii) && (oi("mousedown", ii), Ci(ii))
      }), {
        passive: !1
      }), mi("pointermove", (ui => {
        if (ui.isTrusted && (yi = null), Du.onPointer(ui), Ti = (ii => ti && "touch" === ii.pointerType && 0 === ii.buttons)(ui) ? "mouse" : ui.pointerType, Ru.has(ui.pointerId) && Pu(ve.Nb.TouchMove, ui), "mouse" !== Ti && qi() && gi(ui, 0, 0), "mouse" !== ui.pointerType) return;
        const Ui = ci(ui);
        if (ui.button >= 0 && void 0 !== Ui && Ui !== ui.buttons) {
          if (!Fi(ui)) return;
          0 === (ui.buttons & EW(ui.button)) ? (oi("mouseup", ui), iu(ui)) : ui.target === ii && (oi("mousedown", ui), Ci(ui))
        } else(ii => {
          ii.isTrusted && (Ei ? (oi("mousemove", ii), Vi(ii)) : Oi || (fi = {
            x: ii.movementX,
            y: ii.movementY,
            locked: Ii(),
            plain: -1 === ii.button
          }))
        })(ui)
      })), Wi(window, "pointerup", (ii => {
        ii.isTrusted && (yi = null), Du.onPointer(ii), "mouse" === ii.pointerType && ci(ii), Ru.delete(ii.pointerId) ? Pu(ve.Nb.TouchEnd, ii) : Fi(ii) && (oi("mouseup", ii), iu(ii))
      }), li), Wi(window, "pointercancel", (ii => {
        Du.onPointer(ii), Ru.delete(ii.pointerId) && Pu(ve.Nb.TouchCancel, ii)
      }), li);
      let Zu = 0,
        Xu = !1;
      const Qu = () => {
          Zu = 0, Xu && Ui.coverHeld() || (si(), Ui.resized())
        },
        zu = () => {
          if (Xu && Ui.coverHeld()) return;
          const ii = Ui.sizeCanvas();
          null !== ii && (Xu = !0, ui(ve.Nb.Resize, 0, ii.cssWidth, ii.cssHeight, (0, oR.g)(ii.renderScale))), si(), Ui.resized(), 0 === Zu && (Zu = requestAnimationFrame(Qu))
        };
      Wi(window, "resize", zu, li), Ri.push(Ui.watchRenderScale(zu)), Ri.push((() => {
        cancelAnimationFrame(Zu)
      })), Wi(window, "focus", (ii => {
        ii.isTrusted && (ui(ve.Nb.Focus, 0, 0, 0, 0), Ui.viewShown() && (0, gU.db)())
      }), {
        passive: !0
      });
      const Yu = () => {
          (0, gU.r)(), Du.end(!1), xi = 0
        },
        du = () => {
          Gu.clear(), Ru.clear(), Wu.clear()
        };
      let su = 0,
        Ou = 0;
      Wi(window, "blur", (ei => {
        Yu(), (0, gU.j)();
        for (const ii of Di.keys()) {
          const ui = NW.get(ii);
          void 0 !== ui && Xi.set(ii, ui)
        }
        ei.isTrusted && ((ii => {
          for (const [Ui, ei] of Ru) ui(ve.Nb.TouchCancel, Su(Ui), ei.x, ei.y, (0, oR.l)(0, ii));
          Ru.clear()
        })(ei.timeStamp), ui(ve.Nb.Blur, ve.F.KeepTouches, 0, 0, 0)), vi && ei.isTrusted && (UW((() => (0, we.E)() && Ui.viewShown()), (() => {
          ii.focus({
            preventScroll: !0
          })
        })), clearTimeout(Ou), Ou = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ii of Di.values()) Pi(ei, ii, 0);
            Qi()
          }
        }), pR)), clearTimeout(su), su = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, we.E)() && Ui.viewShown() && ii.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Ri.push((0, we.n)((() => {
        ei.tookItself() && (0, we.E)() && Ui.viewShown() && ii.focus({
          preventScroll: !0
        })
      }))), Ri.push((() => {
        clearTimeout(su), clearTimeout(Ou), clearTimeout(LR)
      })), vi && Wi(window, "mousedown", (ui => {
        ui.isTrusted && !document.hasFocus() && (0, we.E)() && Ui.viewShown() && (window.focus(), ii.focus({
          preventScroll: !0
        }))
      }), li), Wi(document, "visibilitychange", (() => {
        document.hidden ? (ui(ve.Nb.Blur, 0, 0, 0, 0), du()) : document.hasFocus() && ui(ve.Nb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Ri.push((0, GW.h)((() => {
        Yu(), ui(ve.Nb.Blur, ve.F.Release, 0, 0, 0), Ui.keysReleased(), Qi(), ai = 0, du(), ui(ve.Nb.Joystick, 0, 0, 0, 0), document.hasFocus() && ui(ve.Nb.Focus, 0, 0, 0, 0)
      })));
      const tu = () => Oi && !(0, gU.w)() ? ve.Mc.Lockless : ve.Mc.Released,
        Tu = ii => {
          Ii() && (Bi = !1, Li = !1), ui(ve.Nb.PointerLock, Ii() ? ve.Mc.Locked : tu(), 0, 0, 0), (0, gU.W)(Ii(), null === ii || void 0 === ii ? void 0 : ii.timeStamp)
        };
      return Wi(document, "pointerlockchange", Tu, {
        passive: !0
      }), Wi(document, "pointerlockerror", (() => {
        Bi ||= Li, Li = !1, (0, gU.H)()
      }), {
        passive: !0
      }), Oi && Ri.push((0, gU.I)((() => {
        ui(ve.Nb.PointerLock, tu(), 0, 0, 0)
      }))), zu(), ui(document.hasFocus() ? ve.Nb.Focus : ve.Nb.Blur, 0, 0, 0, 0), Tu(), () => {
        for (const ii of Ri.splice(0)) ii()
      }
    }
    var xW = Ui(6426),
      aW = Ui(7214),
      AW = Ui(39203),
      MW = Ui(66);
    const bW = new Map(IW.d.map(((ii, ui) => [ii, ui]))),
      JW = ["jump", "primary-fire", "alt-fire"],
      wW = ["primary-fire", "alt-fire"];

    function BW(ii) {
      return `${MW.c}${ii}`
    }
    const pW = ["forward", "backward", "left", "right", "sprint", "jump"];

    function LW(ii) {
      const ui = [];
      for (const Ui of ii) {
        const ii = "string" === typeof Ui ? IW.i[Ui] : void 0;
        "number" === typeof ii && ui.push(ii)
      }
      return ui
    }
    class CW {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ii, ui] of Object.entries(IW.e)) this.keys.set(ii, ui);
        this.updateKeySets()
      }
      prevents(ii) {
        return this.preventKeys.has(ii)
      }
      moves(ii) {
        return this.movementKeys.has(ii)
      }
      checks(ii, ui) {
        return (ui ? this.checkedDown : this.checkedUp).has(ii)
      }
      sync(ii, ui) {
        for (const [Ui, ei] of this.keys) {
          const Ri = ii(BW(Ui)),
            Wi = Array.isArray(Ri) ? LW(Ri) : IW.e[Ui];
          (Wi.length !== ei.length || Wi.some(((ii, ui) => ii !== ei[ui]))) && this.bind(Ui, Wi, ui)
        }
      }
      bind(ii, ui, Ui) {
        const ei = bW.get(ii);
        if (void 0 !== ei) {
          Ui(ve.Nb.Binding, 0, 0, 0, ei | ve.B.Clear << 8);
          for (const Wi of [...ui, ...null !== (Ri = IW.g[ii]) && void 0 !== Ri ? Ri : []]) {
            var Ri;
            Ui(ve.Nb.Binding, Wi, 0, 0, ei | ve.B.Add << 8)
          }
          this.keys.set(ii, ui), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const ei of IW.l)
          for (const ui of null !== (ii = this.keys.get(IW.d[ei])) && void 0 !== ii ? ii : []) {
            var ii;
            this.preventKeys.add(ui)
          }
        this.movementKeys.clear();
        for (const ei of pW)
          for (const ii of null !== (ui = this.keys.get(ei)) && void 0 !== ui ? ui : []) {
            var ui;
            this.movementKeys.add(ii)
          }
        for (const [ei, Ri] of [
            [this.checkedDown, JW],
            [this.checkedUp, wW]
          ]) {
          ei.clear();
          for (const ii of Ri)
            for (const ui of null !== (Ui = this.keys.get(ii)) && void 0 !== Ui ? Ui : []) {
              var Ui;
              ei.add(ui)
            }
        }
      }
    }
    var im = Ui(8131),
      um = Ui(42334);
    const Um = "[bloxd-wasm-client]";
    let em = null;

    function Rm(ii, ui) {
      em && ui.writePendingInput() && em.push(function(ii, ui) {
        let Ui = "";
        for (const ei of ui) Ui += ei.toString(16).padStart(2, "0");
        return Ui ? `${ii} ${Ui}` : String(ii)
      }(ii, ui.rings.input.written()))
    }
    const Wm = [];

    function mm(ii, ui, Ui, ei) {
      ii === ve.kb.InputAction && ei === ve.Hb && Wm.push(ui.getUint32(Ui, !0))
    }
    var lm = Ui(44158),
      Gm = Ui(41846);
    const Im = 6e4,
      Sm = 3e5;
    var Pm = Ui(6894);
    var Dm = Ui(41946),
      Zm = Ui(44161),
      Xm = Ui(11);

    function Qm(ii, ui) {
      const Ui = Xm.kb.encode(ui);
      ! function(ii, ui) {
        let Ui = ui >= 0 ? 2 * ui : 2 * -ui - 1;
        for (; Ui >= 128;) ii.push(Ui % 128 | 128), Ui = Math.floor(Ui / 128);
        ii.push(Ui)
      }(ii, Ui.length);
      for (const ei of Ui) ii.push(ei)
    }
    let zm, Ym, dm;
    (() => {
      const ii = ["length", 0, null, 2, 1, !1, "s", "b", "g", "f", "c", 4, "h", "e", "a", "resolv", "then", "postCo", "okies", void 0, 1023, 65536, 86, 10, 55296, 56320, 6, 12, 63, 128, 190, 57, 192, "d", 130, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 240, 15, 7, 18, 3, 91, 118, 8, 5, "k", "i", 29, "5", 38, 16, "UO_Oxm", "O", 512, "012345", 131, 183, 113, 82, 151, 56319, 57343, 65535, 33, 152, 107, 24, 32, 19, 64, 129, "string", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "': ", 185, 136, "p", 60, "Block ", "image "];

      function ui() {}
      "xapmQw" + ii[81] in ui && function(...ui) {
        ui[ii[0]] = ii[1]
      }();
      const ei = (ii[1], Xm[ii[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Ri = (ii[1], Xm[ii[6]])("QkFCWUxPTg=="),
        Wi = (ii[1], Xm[ii[6]])("QW5kZXNpdGU="),
        mi = (ii[1], Xm[ii[6]])("U21vb3RoIEdyYW5pdGU="),
        li = (ii[1], Xm[ii[6]])("RGlvcml0ZQ=="),
        Gi = async (ei, Ri, Wi, mi) => {
          "EHk86x" + ii[52] in ui && function(...ui) {
            vi(ui[ii[0]] = ii[1], ui[ii[7]] = function(...ui) {
              for (vi(ui[ii[0]] = ii[4], ui[ii[14]] = ii[1], ui[ii[7]] = {}, ui[ii[10]] = ii[1], ui[ii[11]] = ii[1], ui[ii[13]] = ii[1], ui[ii[9]] = ui[ii[1]].length), ui[ii[8]] = ii[1]; ui[ii[8]] < ui[ii[9]]; ui[ii[8]]++) {
                for (vi(ui[ii[7]] = {}, ui[ii[10]] = ii[1], ui[ii[11]] = ii[4]), ui[ii[12]] = ui[ii[8]] + ii[4]; ui[ii[12]] < ui[ii[9]]; ui[ii[12]]++) ui[ii[1]][ui[ii[8]]].x !== ui[ii[1]][ui[ii[12]]].x || ui[ii[1]][ui[ii[8]]].y !== ui[ii[1]][ui[ii[12]]].y ? (ui[ii[1]][ui[ii[8]]].y === ui[ii[1]][ui[ii[12]]].y ? ui[ii[13]] = Number.MAX_SAFE_INTEGER : ui[ii[13]] = (ui[ii[1]][ui[ii[8]]].x - ui[ii[1]][ui[ii[12]]].x) / (ui[ii[1]][ui[ii[8]]].y - ui[ii[1]][ui[ii[12]]].y), ui[ii[7]][ui[ii[13]]] || (ui[ii[7]][ui[ii[13]]] = ii[1]), vi(ui[ii[7]][ui[ii[13]]]++, ui[ii[10]] = Math.max(ui[ii[10]], ui[ii[7]][ui[ii[13]]]))) : ui[ii[11]]++;
                vi(ui[ii[10]] += ui[ii[11]], ui[ii[14]] = Math.max(ui[ii[14]], ui[ii[10]]))
              }
              return ui[ii[14]]
            }, console.log(ui[ii[7]]))
          }();
          const [{
            clientSideServerUrls: li
          }, {
            HttpPayloadType: Gi,
            ["postJsonWithMetricsCookiesAndCustomRespons" + ii[13]]: Ii
          }] = await Promise.all([Promise[ii[15] + ii[13]]()[ii[16]]((() => Ui(1478))), Promise[ii[15] + ii[13]]()[ii[16]](((...ei) => (ei[ii[0]] = ii[1], "WYwkyd" in ui && function(...ui) {
            ui[ii[0]] = ii[1]
          }(), Ui(1399))))]), Si = li.getHttpUrlFromWebSocketUrl(ei.endpoint), Pi = ei[ii[17] + ii[18]] === ii[2] ? ii[19] : await ei[ii[17] + ii[18]]();
          await Ii("" + Si + Ri, Wi, {
            ["retrie" + ii[6]]: mi
          }, Gi.blob, Pi)
        };
      zm = async (Ui, ei) => {
        "Sv4iGN" in ui && function() {
          ! function(...ui) {
            function Ui(...ui) {
              for (vi(ui[ii[0]] = ii[4], ui[ii[4]] = [], ui[ii[7]] = ii[1], ui[ii[10]] = ui[ii[1]].length, ui[ii[11]] = ii[19], ui[ii[13]] = ii[19]); ui[ii[7]] < ui[ii[10]];) vi(ui[ii[11]] = ui[ii[1]].charCodeAt(ui[ii[7]]++), ui[ii[11]] >= ii[24] && ui[ii[11]] <= ii[64] && ui[ii[7]] < ui[ii[10]] ? (ui[ii[13]] = ui[ii[1]].charCodeAt(ui[ii[7]]++), (64512 & ui[ii[13]]) == ii[25] ? ui[ii[4]].push(((ui[ii[11]] & ii[20]) << ii[23]) + (ui[ii[13]] & ii[20]) + ii[21]) : (ui[ii[4]].push(ui[ii[11]]), ui[ii[7]]--)) : ui[ii[4]].push(ui[ii[11]]));
              return ui[ii[4]]
            }

            function ei(...Ui) {
              for (vi(Ui[ii[0]] = ii[4], Ui[ii[14]] = Ui[ii[1]].length, Ui[ii[3]] = -ii[4], Ui[ii[10]] = ii[19], Ui[-ii[22]] = ""); ++Ui[ii[3]] < Ui[ii[14]];) Ui[ii[10]] = Ui[ii[1]][Ui[ii[3]]], Ui[ii[10]] > ii[66] && vi(Ui[ii[10]] -= ii[21], Ui[-ii[22]] += ui[ii[4]](Ui[ii[10]] >>> ii[23] & ii[20] | ii[24]), Ui[ii[10]] = ii[25] | Ui[ii[10]] & ii[20]), Ui[-ii[22]] += ui[ii[4]](Ui[ii[10]]);
              return Ui[-ii[22]]
            }

            function Ri(...ui) {
              if (ui[ii[0]] = ii[4], ui[ii[1]] >= ii[24] && ui[ii[1]] <= ii[65]) throw Error("Lone surrogate U+" + ui[ii[1]].toString(ii[54]).toUpperCase() + " is not a scalar value")
            }

            function Wi(...Ui) {
              return Ui[ii[0]] = ii[3], ui[ii[4]](Ui[ii[1]] >> Ui[ii[4]] & ii[28] | ii[29])
            }

            function mi(...Ui) {
              return Ui[ii[0]] = ii[4], (4294967168 & Ui[ii[1]]) == ii[1] ? ui[ii[4]](Ui[ii[1]]) : (Ui[ii[14]] = "", (4294965248 & Ui[ii[1]]) == ii[1] ? Ui[ii[14]] = ui[ii[4]](Ui[ii[1]] >> ii[26] & ii[38] | ii[32]) : (4294901760 & Ui[ii[1]]) == ii[1] ? vi(Ri(Ui[ii[1]]), Ui[ii[14]] = ui[ii[4]](Ui[ii[1]] >> ii[27] & ii[41] | ii[37]), Ui[ii[14]] += Wi(Ui[ii[1]], ii[26])) : (4292870144 & Ui[ii[1]]) == ii[1] && vi(Ui[ii[14]] = ui[ii[4]](Ui[ii[1]] >> ii[43] & ii[42] | ii[40]), Ui[ii[14]] += Wi(Ui[ii[1]], ii[27]), Ui[ii[14]] += Wi(Ui[ii[1]], ii[26])), Ui[ii[14]] += ui[ii[4]](Ui[ii[1]] & ii[28] | ii[29]), Ui[ii[14]])
            }

            function li(...ui) {
              for (vi(ui[ii[0]] = ii[4], ui[ii[14]] = Ui(ui[ii[1]]), ui[ii[3]] = ui[ii[14]].length, ui[ii[10]] = -ii[4], ui[ii[30]] = ii[19], ui[-ii[31]] = ""); ++ui[ii[10]] < ui[ii[3]];) vi(ui[ii[30]] = ui[ii[14]][ui[ii[10]]], ui[-ii[31]] += mi(ui[ii[30]]));
              return ui[-ii[31]]
            }

            function Gi(...Ui) {
              if (Ui[ii[0]] = ii[1], ui[ii[7]] >= ui[-ii[34]]) throw Error(ii[35]);
              if (vi(Ui[ii[14]] = ui[ii[33]][ui[ii[7]]] & ii[36], ui[ii[7]]++), (Ui[ii[14]] & ii[32]) == ii[29]) return Ui[ii[14]] & ii[28];
              throw Error(ii[39])
            }

            function Ii(...Ui) {
              if (vi(Ui[ii[0]] = ii[1], Ui[ii[14]] = ii[19], Ui[ii[4]] = ii[19], Ui[ii[3]] = ii[19], Ui[ii[33]] = ii[19], Ui[ii[13]] = ii[19]), ui[ii[7]] > ui[-ii[34]]) throw Error(ii[35]);
              if (ui[ii[7]] == ui[-ii[34]]) return ii[5];
              if (vi(Ui[ii[14]] = ui[ii[33]][ui[ii[7]]] & ii[36], ui[ii[7]]++), (Ui[ii[14]] & ii[29]) == ii[1]) return Ui[ii[14]];
              if ((Ui[ii[14]] & ii[37]) == ii[32]) {
                if (vi(Ui[ii[4]] = Gi(), Ui[ii[13]] = (Ui[ii[14]] & ii[38]) << ii[26] | Ui[ii[4]]), Ui[ii[13]] >= ii[29]) return Ui[ii[13]];
                throw Error(ii[39])
              }
              if ((Ui[ii[14]] & ii[40]) == ii[37]) {
                if (vi(Ui[ii[4]] = Gi(), Ui[ii[3]] = Gi(), Ui[ii[13]] = (Ui[ii[14]] & ii[41]) << ii[27] | Ui[ii[4]] << ii[26] | Ui[ii[3]]), Ui[ii[13]] >= 2048) return Ri(Ui[ii[13]]), Ui[ii[13]];
                throw Error(ii[39])
              }
              if ((248 & Ui[ii[14]]) == ii[40] && (vi(Ui[ii[4]] = Gi(), Ui[ii[3]] = Gi(), Ui[ii[33]] = Gi(), Ui[ii[13]] = (Ui[ii[14]] & ii[42]) << ii[43] | Ui[ii[4]] << ii[27] | Ui[ii[3]] << ii[26] | Ui[ii[33]]), Ui[ii[13]] >= ii[21] && Ui[ii[13]] <= 1114111)) return Ui[ii[13]];
              throw Error("Invalid UTF-8 detected")
            }

            function Si(...Ri) {
              for (vi(Ri[ii[0]] = ii[4], ui[ii[33]] = Ui(Ri[ii[1]]), ui[-ii[34]] = ui[ii[33]].length, ui[ii[7]] = ii[1], Ri[ii[14]] = [], Ri[ii[3]] = ii[19]);
                (Ri[ii[3]] = Ii()) !== ii[5];) Ri[ii[14]].push(Ri[ii[3]]);
              return ei(Ri[ii[14]])
            }
            vi(ui[ii[0]] = ii[4], ui[ii[4]] = String.fromCharCode), vi(ui[ii[33]] = ii[19], ui[-ii[34]] = ii[19], ui[ii[7]] = ii[19]), vi(ui[ii[1]].version = "3.0.0", ui[ii[1]].encode = li, ui[ii[1]].decode = Si)
          }("undefined" === typeof exports ? this.utf8 = {} : exports)
        }();
        const Wi = function(ii, ui, Ui, ei) {
          const Ri = [];
          Qm(Ri, ii), Qm(Ri, ui), Qm(Ri, Ui);
          for (const Wi of ei) Ri.push(Wi);
          return Ri
        }(Ui.game, Ui.lobby, Ui.sessionId, ei);
        try {
          await Gi(Ui, "/persisted/keep-alive", {
            type: "sS",
            data: Wi
          }, ii[44])
        } catch (Ri) {
          function li(...ui) {
            vi(ui[ii[0]] = ii[1], ui[ii[27]] = function(...ui) {
              if (vi(ui[ii[0]] = ii[4], ui[ii[45]] = ui[ii[1]].length), ui[ii[45]] < ii[3]) return ii[1];
              if (vi(ui[ii[7]] = Math.max(...ui[ii[1]]), ui[ii[46]] = Math.min(...ui[ii[1]])), ui[ii[7]] === ui[ii[46]]) return ii[1];
              for (vi(ui[ii[33]] = Array(ui[ii[45]] - ii[4]).fill(Number.MAX_SAFE_INTEGER), ui[ii[48]] = Array(ui[ii[45]] - ii[4]).fill(Number.MIN_SAFE_INTEGER), ui[ii[26]] = Math.ceil((ui[ii[7]] - ui[ii[46]]) / (ui[ii[45]] - ii[4])), ui[ii[8]] = ii[1]), ui[ii[47]] = ii[1]; ui[ii[47]] < ui[ii[45]]; ui[ii[47]]++) ui[ii[1]][ui[ii[47]]] !== ui[ii[46]] && ui[ii[1]][ui[ii[47]]] !== ui[ii[7]] && vi(ui[ii[8]] = Math.floor((ui[ii[1]][ui[ii[47]]] - ui[ii[46]]) / ui[ii[26]]), ui[ii[33]][ui[ii[8]]] = Math.min(ui[ii[33]][ui[ii[8]]], ui[ii[1]][ui[ii[47]]]), ui[ii[48]][ui[ii[8]]] = Math.max(ui[ii[48]][ui[ii[8]]], ui[ii[1]][ui[ii[47]]]));
              for (vi(ui[ii[50]] = Number.MIN_SAFE_INTEGER, ui[ii[51]] = ui[ii[46]]), ui[ii[49]] = ii[1]; ui[ii[49]] < ui[ii[45]] - ii[4]; ui[ii[49]]++) ui[ii[33]][ui[ii[49]]] === Number.MAX_SAFE_INTEGER && ui[ii[48]][ui[ii[49]]] === Number.MIN_SAFE_INTEGER || vi(ui[ii[50]] = Math.max(ui[ii[50]], ui[ii[33]][ui[ii[49]]] - ui[ii[51]]), ui[ii[51]] = ui[ii[48]][ui[ii[49]]]);
              return ui[ii[50]] = Math.max(ui[ii[50]], ui[ii[7]] - ui[ii[51]]), ui[ii[50]]
            }, console.log(ui[ii[27]]))
          }
          "xFG1d_" + ii[8] in ui && li(), console.warn(Ri)
        }
      };
      const Ii = (...Ui) => (Ui[ii[0]] = ii[3], "baJjlr" + ii[52] in ui && function(...ui) {
        vi(ui[ii[0]] = ii[1], ui[ii[74]] = function(...ui) {
          function Ui(...ui) {
            return ui[ii[0]] = ii[4], Gi(mi(Pi(ui[ii[1]])))
          }

          function ei(...ui) {
            return ui[ii[0]] = ii[3], Gi(li(Pi(ui[ii[1]]), Pi(ui[ii[4]])))
          }

          function Ri(...ui) {
            return ui[ii[0]] = ii[3], Ii(li(Pi(ui[ii[1]]), Pi(ui[ii[4]])))
          }

          function Wi(...ui) {
            return ui[ii[0]] = ii[44], Si(li(Pi(ui[ii[1]]), Pi(ui[ii[4]])), ui[ii[3]])
          }

          function mi(...ui) {
            return ui[ii[0]] = ii[4], Zi(Ti(Di(ui[ii[1]]), ui[ii[1]].length * ii[47]))
          }

          function li(...ui) {
            vi(ui[ii[0]] = ii[3], ui[-ii[53]] = Di(ui[ii[1]])), ui[-ii[53]].length > ii[54] && (ui[-ii[53]] = Ti(ui[-ii[53]], ui[ii[1]].length * ii[47]));
            var Ui = Array(ii[54]),
              ei = Array(ii[54]);
            for (ui[ii[44]] = ii[1]; ui[ii[44]] < ii[54]; ui[ii[44]]++) vi(Ui[ui[ii[44]]] = 909522486 ^ ui[-ii[53]][ui[ii[44]]], ei[ui[ii[44]]] = 1549556828 ^ ui[-ii[53]][ui[ii[44]]]);
            return ui[ii[10]] = Ti(Ui.concat(Di(ui[ii[4]])), ii[57] + ui[ii[4]].length * ii[47]), Zi(Ti(ei.concat(ui[ii[10]]), function(...ui) {
              if (ui[ii[0]] = ii[44], ui[ii[1]] === ii[55] + ii[56]) return ui[ii[4]] + ui[ii[3]]
            }(ii[55] + ii[56], ii[57], 256)))
          }

          function Gi(...Ui) {
            Ui[ii[0]] = ii[4];
            try {
              ui[ii[7]]
            } catch (ei) {
              ui[ii[7]] = ii[1]
            }
            for (vi(Ui[ii[4]] = ui[ii[7]] ? ii[58] + "6789ABCDEF" : ii[58] + "6789abcdef", Ui[ii[7]] = "", Ui[-ii[60]] = ii[19]), Ui[ii[59]] = ii[1]; Ui[ii[59]] < Ui[ii[1]].length; Ui[ii[59]]++) vi(Ui[-ii[60]] = Ui[ii[1]].charCodeAt(Ui[ii[59]]), Ui[ii[7]] += Ui[ii[4]].charAt(Ui[-ii[60]] >>> ii[11] & ii[41]) + Ui[ii[4]].charAt(Ui[-ii[60]] & ii[41]));
            return Ui[ii[7]]
          }

          function Ii(...Ui) {
            Ui[ii[0]] = ii[4];
            try {
              ui[ii[4]]
            } catch (ei) {
              ui[ii[4]] = ""
            }
            for (vi(Ui[ii[14]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ui[ii[3]] = "", Ui[ii[10]] = Ui[ii[1]].length), Ui[ii[46]] = ii[1]; Ui[ii[46]] < Ui[ii[10]]; Ui[ii[46]] += ii[44])
              for (Ui[ii[13]] = Ui[ii[1]].charCodeAt(Ui[ii[46]]) << ii[54] | (Ui[ii[46]] + ii[4] < Ui[ii[10]] ? Ui[ii[1]].charCodeAt(Ui[ii[46]] + ii[4]) << ii[47] : ii[1]) | (Ui[ii[46]] + ii[3] < Ui[ii[10]] ? Ui[ii[1]].charCodeAt(Ui[ii[46]] + ii[3]) : ii[1]), Ui[ii[9]] = ii[1]; Ui[ii[9]] < ii[11]; Ui[ii[9]]++) Ui[ii[46]] * ii[47] + Ui[ii[9]] * ii[26] > Ui[ii[1]].length * ii[47] ? Ui[ii[3]] += ui[ii[4]] : Ui[ii[3]] += Ui[ii[14]].charAt(Ui[ii[13]] >>> ii[26] * (ii[44] - Ui[ii[9]]) & ii[28]);
            return Ui[ii[3]]
          }

          function Si(...ui) {
            var Ui, ei, Ri, Wi;
            for (vi(ui[ii[0]] = ii[3], ui[ii[62]] = ui[ii[4]].length, ui[ii[7]] = Array()), ui[ii[61]] = Array(Math.ceil(ui[ii[1]].length / ii[3])), Ui = ii[1]; Ui < ui[ii[61]].length; Ui++) ui[ii[61]][Ui] = ui[ii[1]].charCodeAt(Ui * ii[3]) << ii[47] | ui[ii[1]].charCodeAt(Ui * ii[3] + ii[4]);
            for (; ui[ii[61]].length > ii[1];) {
              for (vi(Wi = Array(), Ri = ii[1]), Ui = ii[1]; Ui < ui[ii[61]].length; Ui++) vi(Ri = (Ri << ii[54]) + ui[ii[61]][Ui], ei = Math.floor(Ri / ui[ii[62]]), Ri -= ei * ui[ii[62]]), (Wi.length > ii[1] || ei > ii[1]) && (Wi[Wi.length] = ei);
              vi(ui[ii[7]][ui[ii[7]].length] = Ri, ui[ii[61]] = Wi)
            }
            for (ui[ii[33]] = "", Ui = ui[ii[7]].length - ii[4]; Ui >= ii[1]; Ui--) ui[ii[33]] += ui[ii[4]].charAt(ui[ii[7]][Ui]);
            for (ui[-ii[63]] = Math.ceil(ui[ii[1]].length * ii[47] / (Math.log(ui[ii[4]].length) / Math.log(ii[3]))), Ui = ui[ii[33]].length; Ui < ui[-ii[63]]; Ui++) ui[ii[33]] = ui[ii[4]][ii[1]] + ui[ii[33]];
            return ui[ii[33]]
          }

          function Pi(...ui) {
            var Ui, ei;
            for (vi(ui[ii[0]] = ii[4], ui[ii[4]] = "", ui[ii[3]] = -ii[4]); ++ui[ii[3]] < ui[ii[1]].length;) vi(Ui = ui[ii[1]].charCodeAt(ui[ii[3]]), ei = ui[ii[3]] + ii[4] < ui[ii[1]].length ? ui[ii[1]].charCodeAt(ui[ii[3]] + ii[4]) : ii[1]), ii[24] <= Ui && Ui <= ii[64] && ii[25] <= ei && ei <= ii[65] && vi(Ui = ii[21] + ((Ui & ii[20]) << ii[23]) + (ei & ii[20]), ui[ii[3]]++), Ui <= 127 ? ui[ii[4]] += String.fromCharCode(Ui) : Ui <= 2047 ? ui[ii[4]] += String.fromCharCode(ii[32] | Ui >>> ii[26] & ii[38], ii[29] | Ui & ii[28]) : Ui <= ii[66] ? ui[ii[4]] += String.fromCharCode(ii[37] | Ui >>> ii[27] & ii[41], ii[29] | Ui >>> ii[26] & ii[28], ii[29] | Ui & ii[28]) : Ui <= 2097151 && (ui[ii[4]] += String.fromCharCode(ii[40] | Ui >>> ii[43] & ii[42], ii[29] | Ui >>> ii[27] & ii[28], ii[29] | Ui >>> ii[26] & ii[28], ii[29] | Ui & ii[28]));
            return ui[ii[4]]
          }

          function Di(...ui) {
            for (vi(ui[ii[0]] = ii[4], ui[ii[14]] = Array(ui[ii[1]].length >> ii[3])), ui[-ii[70]] = ii[1]; ui[-ii[70]] < ui[ii[14]].length; ui[-ii[70]]++) ui[ii[14]][ui[-ii[70]]] = ii[1];
            for (ui[-ii[70]] = ii[1]; ui[-ii[70]] < ui[ii[1]].length * ii[47]; ui[-ii[70]] += ii[47]) ui[ii[14]][ui[-ii[70]] >> ii[48]] |= (ui[ii[1]].charCodeAt(ui[-ii[70]] / ii[47]) & ii[36]) << ii[70] - ui[-ii[70]] % ii[71];
            return ui[ii[14]]
          }

          function Zi(...ui) {
            for (vi(ui[ii[0]] = ii[4], ui[ii[14]] = ""), ui[ii[7]] = ii[1]; ui[ii[7]] < ui[ii[1]].length * ii[71]; ui[ii[7]] += ii[47]) ui[ii[14]] += String.fromCharCode(ui[ii[1]][ui[ii[7]] >> ii[48]] >>> ii[70] - ui[ii[7]] % ii[71] & ii[36]);
            return ui[ii[14]]
          }

          function Xi(...ui) {
            return ui[ii[0]] = ii[3], ui[ii[1]] >>> ui[ii[4]] | ui[ii[1]] << ii[71] - ui[ii[4]]
          }

          function Qi(...ui) {
            return ui[ii[0]] = ii[3], ui[ii[1]] >>> ui[ii[4]]
          }

          function zi(...ui) {
            return ui[ii[0]] = ii[44], ui[ii[1]] & ui[ii[4]] ^ ~ui[ii[1]] & ui[ii[3]]
          }

          function Yi(...ui) {
            return ui[ii[0]] = ii[44], ui[ii[1]] & ui[ii[4]] ^ ui[ii[1]] & ui[ii[3]] ^ ui[ii[4]] & ui[ii[3]]
          }

          function di(...ui) {
            return ui[ii[0]] = ii[4], Xi(ui[ii[1]], ii[3]) ^ Xi(ui[ii[1]], 13) ^ Xi(ui[ii[1]], 22)
          }

          function si(...ui) {
            return ui[ii[0]] = ii[4], Xi(ui[ii[1]], ii[26]) ^ Xi(ui[ii[1]], 11) ^ Xi(ui[ii[1]], 25)
          }

          function Oi(...ui) {
            return ui[ii[0]] = ii[4], Xi(ui[ii[1]], ii[42]) ^ Xi(ui[ii[1]], ii[43]) ^ Qi(ui[ii[1]], ii[44])
          }

          function ti(...ui) {
            return ui[ii[0]] = ii[4], Xi(ui[ii[1]], 17) ^ Xi(ui[ii[1]], ii[72]) ^ Qi(ui[ii[1]], ii[23])
          }

          function Ti(...Ui) {
            var ei, Ri, Wi, mi, li, Gi, Ii, Si, Pi, Di, Zi, Xi;
            for (vi(Ui[ii[0]] = ii[3], Ui[ii[14]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Ui[ii[44]] = new Array(ii[73])), vi(Ui[ii[1]][Ui[ii[4]] >> ii[48]] |= ii[29] << ii[70] - Ui[ii[4]] % ii[71], Ui[ii[1]][(Ui[ii[4]] + ii[73] >> 9 << ii[11]) + ii[41]] = Ui[ii[4]]), Pi = ii[1]; Pi < Ui[ii[1]].length; Pi += ii[54]) {
              for (vi(ei = Ui[ii[14]][ii[1]], Ri = Ui[ii[14]][ii[4]], Wi = Ui[ii[14]][ii[3]], mi = Ui[ii[14]][ii[44]], li = Ui[ii[14]][ii[11]], Gi = Ui[ii[14]][ii[48]], Ii = Ui[ii[14]][ii[26]], Si = Ui[ii[14]][ii[42]]), Di = ii[1]; Di < ii[73]; Di++) vi(Di < ii[54] ? Ui[ii[44]][Di] = Ui[ii[1]][Di + Pi] : Ui[ii[44]][Di] = qi(qi(qi(ti(Ui[ii[44]][Di - ii[3]]), Ui[ii[44]][Di - ii[42]]), Oi(Ui[ii[44]][Di - ii[41]])), Ui[ii[44]][Di - ii[54]]), Zi = qi(qi(qi(qi(Si, si(li)), zi(li, Gi, Ii)), ui[ii[3]][Di]), Ui[ii[44]][Di]), Xi = qi(di(ei), Yi(ei, Ri, Wi)), Si = Ii, Ii = Gi, Gi = li, li = qi(mi, Zi), mi = Wi, Wi = Ri, Ri = ei, ei = qi(Zi, Xi));
              vi(Ui[ii[14]][ii[1]] = qi(ei, Ui[ii[14]][ii[1]]), Ui[ii[14]][ii[4]] = qi(Ri, Ui[ii[14]][ii[4]]), Ui[ii[14]][ii[3]] = qi(Wi, Ui[ii[14]][ii[3]]), Ui[ii[14]][ii[44]] = qi(mi, Ui[ii[14]][ii[44]]), Ui[ii[14]][ii[11]] = qi(li, Ui[ii[14]][ii[11]]), Ui[ii[14]][ii[48]] = qi(Gi, Ui[ii[14]][ii[48]]), Ui[ii[14]][ii[26]] = qi(Ii, Ui[ii[14]][ii[26]]), Ui[ii[14]][ii[42]] = qi(Si, Ui[ii[14]][ii[42]]))
            }
            return Ui[ii[14]]
          }

          function qi(...ui) {
            return vi(ui[ii[0]] = ii[3], ui[ii[14]] = (ui[ii[1]] & ii[66]) + (ui[ii[4]] & ii[66]), ui[ii[44]] = (ui[ii[1]] >> ii[54]) + (ui[ii[4]] >> ii[54]) + (ui[ii[14]] >> ii[54])), ui[ii[44]] << ii[54] | ui[ii[14]] & ii[66]
          }
          return vi(ui[ii[0]] = ii[1], ui[ii[7]] = ii[1], ui[ii[4]] = ""), ui[ii[3]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
            hex: Ui,
            b64: Ri,
            any: Wi,
            hex_hmac: ei,
            b64_hmac: Ri,
            any_hmac: Wi
          }
        }(), console.log(ui[ii[74]]))
      }(), Object.getOwnPropertyDescriptor(Ui[ii[1]], Ui[ii[4]]));

      function vi() {
        vi = function() {}
      }
      Ym = (...Ui) => {
        if (Ui[ii[0]] = ii[1], "lkzo2eP" in ui && function(...ui) {
            ui[ii[0]] = ii[1]
          }(), (ii[1], Xm.H)(), Ii(navigator, ei) !== ii[19]) {
          function Gi(...ui) {
            vi(ui[ii[0]] = ii[1], ui[-ii[79]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ui[ii[80]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ui[ii[3]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", ui[-ii[79]].match(ui[ii[80]] + ui[ii[3]]))
          }
          return "FlVxqzv" in ui && Gi(), Wi
        }
        return Ii(window, Ri) === ii[19] ? mi : li
      }, dm = async Ri => {
        try {
          const ei = Ym(),
            {
              retryTransientHttpFailures: Wi
            } = await Promise[ii[15] + ii[13]]()[ii[16]](((...ei) => (ei[ii[0]] = ii[1], "xsfHXl" + ii[81] in ui && function(...ui) {
              ui[ii[0]] = ii[1]
            }(), Ui(2392))));
          await Wi(ii[83] + ii[84] + "post", (() => Gi(Ri, "/images/" + ei + ".png", {
            block: ei
          }, ii[1])), 8e3)
        } catch (ei) {
          console.error(ii[83] + ii[84] + "post failed:", ei)
        }
      }
    })();
    var sm = Ui(44084);
    const Om = 1e3 * sm.c.seatReservationSeconds - 3e3;
    class tm {
      constructor(ii) {
        var ui, Ui, ei, Ri;
        let Wi = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (ui = Wi.wallNow) && void 0 !== ui ? ui : Date.now, this.monoNow = null !== (Ui = Wi.monoNow) && void 0 !== Ui ? Ui : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (ei = Wi.sleep) && void 0 !== ei ? ei : QU.c, this.follow = new XU.d(Wi.signal);
        const mi = null !== (Ri = Wi.fetch) && void 0 !== Ri ? Ri : fetch;
        this.seat = (0, WR.j)(ii.endpoint, ii.roomName, ii.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ii, ui) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), mi(ii, ui)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((ii => {
          this.follow.unfollow(), this.request = "answered", this.answer = ii, this.answeredAt = {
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
      async take(ii) {
        if ("rematched" === this.use) return;
        (0, XU.n)(ii);
        const ui = "pending" !== this.request,
          Ui = () => {
            this.abort((0, XU.f)(ii))
          };
        let ei;
        null === ii || void 0 === ii || ii.addEventListener("abort", Ui, {
          once: !0
        });
        try {
          ei = await this.seat
        } catch (Ri) {
          if ((0, XU.n)(ii), !ui) throw Ri;
          return void(this.use = "lost")
        } finally {
          null === ii || void 0 === ii || ii.removeEventListener("abort", Ui)
        }
        if ((0, XU.n)(ii), !(this.ageMs() > Om)) return this.use = "taken", ei;
        this.use = "renewed"
      }
      async reserveInstead(ii, ui) {
        try {
          return await ii()
        } catch (Ui) {
          const Ri = this.holdLeftMs();
          if (!(Ui instanceof Du.n) || Ui.code !== ei.d.duplicateLobbyNameError.code || 0 === Ri) throw Ui;
          return await this.sleep(Ri + 500, ui), ii()
        }
      }
      release() {
        const {
          request: ii,
          use: ui
        } = this, Ui = this.holdsNoSeat();
        return this.abort(), "taken" === ui || Ui ? null : {
          unused: "unused" === ui ? "abandoned" : ui,
          answered: "answered" === ii,
          fY: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ii;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const ui = null !== (ii = this.answeredAt) && void 0 !== ii ? ii : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Ui = Math.max(this.wallNow() - ui.wall, this.monoNow() - ui.mono);
        return Math.max(0, 1e3 * sm.c.seatReservationSeconds - Ui)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ii) {
        (0, XU.i)(this.follow.controller, ii)
      }
    }
    var Tm = Ui(41559),
      qm = Ui(44168);
    const hm = [0, 1e3, 4e3],
      gm = hm.length,
      rm = new Uint8Array(0);
    class km {
      constructor(ii) {
        if (this.options = ii, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ii.module) return this.stopped = !0, void ii.fail("no wasm module for the meshing workers");
        ii.loadWorkers().then((ii => {
          if (this.stopped) return;
          const {
            count: ui
          } = ii;
          this.workers = ii;
          for (let Ui = 0; Ui < ui; Ui++) this.slots.push({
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
          for (let Ui = 0; Ui < ui; Ui++) this.start(Ui)
        }), (ii => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ii))
        }))
      }
      take(ii, ui, Ui) {
        const ei = this.slots[ui];
        if (ii === ve.te.Retire) return void(ei && !ei.gone && (this.endWorker(ui), ei.started = !1, this.giveUp(ui, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Ri = null === ei || void 0 === ei ? void 0 : ei.worker;
        if (!Ri || !ei.started) return;
        const Wi = Ui.byteLength;
        let mi = null;
        ii === ve.te.Mesh && ei.heapRetries > 0 && (ei.heapRetries--, mi = this.pooled(Wi, !0)), mi ??= this.buffer(Wi), new Uint8Array(mi, 0, Wi).set(Ui), Ri.postMessage({
          type: "job",
          kind: ii,
          bytes: mi,
          len: Wi
        }, [mi])
      }
      takeFailedMeshJobs() {
        const ii = this.failedJobs;
        return this.failedJobs = 0, ii
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let ii = 0; ii < this.slots.length; ii++) {
          const ui = this.slots[ii];
          nm(ui), ui.startsWithoutResult = 0, ui.trapsWithoutResult = 0, null !== ui.worker && (this.endWorker(ii), this.tellLost(ii))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let ii = 0; ii < this.slots.length; ii++) this.start(ii)
        }
      }
      stop() {
        this.stopped = !0;
        for (const ui of this.slots) {
          var ii;
          jm(ui), nm(ui), null === (ii = ui.worker) || void 0 === ii || ii.terminate(), ui.worker = null, ui.started = !1
        }
      }
      start(ii) {
        const ui = this.slots[ii];
        nm(ui);
        const {
          module: Ui
        } = this.options, {
          workers: ei
        } = this;
        if (this.stopped || this.resting || ui.gone || null === Ui || null === ei) return;
        if (ui.startsWithoutResult >= gm) return void this.giveUp(ii, `failed to start ${gm} times in a row`, "no meshing worker would start");
        let Ri;
        ui.startsWithoutResult++;
        try {
          Ri = ei.create()
        } catch (Wi) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ii} did not start`, Wi), void this.failStart(ii, `it did not start: ${(0,Tm.h)(Wi)}`)
        }
        ui.worker = Ri, Ri.onmessage = Ui => {
          let {
            data: ei
          } = Ui;
          ui.worker === Ri && this.onReply(ii, ei)
        }, Ri.onmessageerror = () => {
          ui.worker === Ri && this.lose(ii, "a reply could not be read")
        }, Ri.onerror = Ui => {
          Ui.preventDefault(), ui.worker === Ri && this.lose(ii, Ui.message || "its script failed")
        };
        try {
          Ri.postMessage({
            type: "start",
            module: Ui,
            maxKeptLightStates: ei.maxKeptLightStates
          })
        } catch (Wi) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ii} could not be sent the module`, Wi), Ri.terminate(), ui.worker = null, void this.failStart(ii, `it could not be sent the module: ${(0,Tm.h)(Wi)}`)
        }
        ui.watch = new qm.f(qm.b, (ui => {
          this.lose(ii, (0, qm.g)(ui), (() => {
            this.options.onStartTimeout(ui)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ii, ui) {
        const Ui = this.slots[ii];
        switch (ui.type) {
          case "started":
            jm(Ui), Ui.started = !0, this.options.write(0, ve.se.WorkerStarted, 0, ii, 0, rm);
            break;
          case "lost":
            this.lose(ii, ui.reason);
            break;
          case "memory":
            var ei, Ri;
            null === (ei = (Ri = this.options).onMemoryStats) || void 0 === ei || ei.call(Ri, ii, ui.stats);
            break;
          case "result": {
            const ei = ui.status === ve.Ob.Trapped;
            if (0 !== ui.jobId) {
              if (ei) this.countFailedJob(ui.outOfMemory, "light_trap", ui.trap);
              else if (Ui.startsWithoutResult = 0, Ui.trapsWithoutResult = 0, ui.status === ve.Ob.Refused) {
                const Ui = function(ii) {
                  if (ii.byteLength < 32) return "(no reason)";
                  const ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength),
                    Ui = Math.min(ui.getUint32(28, !0), ii.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ii.subarray(32, 32 + Ui)).slice(0, 200)
                }(new Uint8Array(ui.bytes, 0, ui.len));
                this.countFailedJob(Ze.c.test(Ui), "light_refused_input", Ui), this.logRefusal(ii, Ui)
              }
              ui.status === ve.Ob.HeapRefused && (Ui.heapRetries = Math.min(Ui.heapRetries + 1, 4), this.logHeapRefusal(ii))
            }
            if (this.options.write(ui.jobId, ve.se.JobResult, ui.status, ii, ui.workerUs, new Uint8Array(ui.bytes, 0, ui.len)), this.recycle(ui.bytes), ui.spare && this.recycle(ui.spare), !ei) break;
            if (Ui.startsWithoutResult = 0, 0 === ui.jobId) {
              this.lose(ii, `the tables trapped its wasm: ${ui.trap}`);
              break
            }
            Ui.trapsWithoutResult++;
            const Ri = Ui.trapsWithoutResult > 6;
            Ui.gone ||= Ri, this.lose(ii, `a job trapped its wasm: ${ui.trap}`), Ri && this.giveUp(ii, `trapped ${Ui.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ii, ui, Ui) {
        if (ii) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(ui) || (this.faultsReported.add(ui), this.options.onLightFault(ui, Ui));
        this.failedJobs++
      }
      logRefusal(ii, ui) {
        var Ui;
        !this.refusals.has(ui) && this.refusals.size >= 16 && (ui = "(other reasons)");
        const ei = (null !== (Ui = this.refusals.get(ui)) && void 0 !== Ui ? Ui : 0) + 1;
        this.refusals.set(ui, ei), (0, IR.q)(ei) && console.warn(`[bloxd-wasm-client] meshing worker ${ii} refused a chunk (${ei} so far for this reason): ${ui}`)
      }
      logHeapRefusal(ii) {
        this.heapRefusals++, (0, IR.q)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ii} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ii, ui, Ui) {
        const ei = this.slots[ii];
        if (nm(ei), ei.gone = !0, ei.goneFor = {
            why: ui,
            failure: Ui
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ii} ${ui}: giving up on it`), this.slots.every((ii => ii.gone))) {
          this.stop();
          const ii = new Set(this.slots.map((ii => {
              var ui;
              return null === (ui = ii.goneFor) || void 0 === ui ? void 0 : ui.failure
            }))),
            ui = this.slots.map(((ii, ui) => {
              var Ui, ei;
              return `worker ${ui} ${null!==(Ui=null===(ei=ii.goneFor)||void 0===ei?void 0:ei.why)&&void 0!==Ui?Ui:"went"}`
            })),
            Ri = 1 === ii.size ? Ui : `no meshing worker is left (${ui.join(", ")})`;
          this.options.fail(null === ei.lastLoss ? Ri : `${Ri} (last loss: ${ei.lastLoss})`)
        }
      }
      lose(ii, ui, Ui) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ii} was lost: ${ui}`), this.endWorker(ii), this.slots[ii].lastLoss = ui, this.stopped || (Ui ? Ui() : this.options.onWorkerLost(ui), this.tellLost(ii), this.restart(ii))
      }
      failStart(ii, ui) {
        this.slots[ii].lastLoss = ui, this.options.onWorkerLost(ui), this.restart(ii)
      }
      restart(ii) {
        const ui = this.slots[ii],
          Ui = ui.startsWithoutResult,
          ei = Ui < hm.length ? hm[Ui] : 0;
        0 !== ei ? ui.restartTimer = setTimeout((() => {
          ui.restartTimer = null, this.start(ii)
        }), ei) : this.start(ii)
      }
      endWorker(ii) {
        var ui, Ui, ei;
        const Ri = this.slots[ii];
        jm(Ri), null === (ui = Ri.worker) || void 0 === ui || ui.terminate(), Ri.worker = null, Ri.heapRetries = 0, null === (Ui = (ei = this.options).onMemoryGone) || void 0 === Ui || Ui.call(ei, ii)
      }
      tellLost(ii) {
        const ui = this.slots[ii];
        ui.started && (ui.started = !1, this.options.write(0, ve.se.WorkerLost, 0, ii, 0, rm))
      }
      buffer(ii) {
        var ui;
        return null !== (ui = this.pooled(ii)) && void 0 !== ui ? ui : new ArrayBuffer(Math.max(16384, ii))
      }
      pooled(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ui = -1;
        for (let Ri = 0; Ri < this.pool.length; Ri++) {
          const ei = this.pool[Ri].byteLength;
          ei >= ii && (Ui < 0 || (ui ? ei > this.pool[Ui].byteLength : ei < this.pool[Ui].byteLength)) && (Ui = Ri)
        }
        if (Ui < 0) return null;
        const ei = this.pool[Ui];
        return this.pool[Ui] = this.pool[this.pool.length - 1], this.pool.pop(), ei
      }
      recycle(ii) {
        this.pool.length < 4 * this.slots.length && ii.byteLength > 0 && ii.byteLength <= 1048576 && this.pool.push(ii)
      }
    }

    function jm(ii) {
      var ui;
      null === (ui = ii.watch) || void 0 === ui || ui.cancel(), ii.watch = null
    }

    function nm(ii) {
      null !== ii.restartTimer && (clearTimeout(ii.restartTimer), ii.restartTimer = null)
    }
    var Vm = Ui(41840),
      Hm = Ui(41862),
      Em = Ui(44176),
      fm = Ui(44182),
      Nm = (Ui(41891), Ui(41589)),
      ym = Ui(44184),
      Km = Ui(41984);

    function cm(ii) {
      const ui = new Uint8Array(ii.length >> 2);
      for (let Ui = 0; Ui < ui.length; Ui++) ui[Ui] = ii[4 * Ui + 3];
      return ui
    }
    async function om(ii) {
      const ui = await (0, ym.l)(ii);
      try {
        const {
          width: ii,
          height: Ui,
          pixels: ei
        } = (0, Km.p)(ui);
        return {
          width: ii,
          height: Ui,
          alpha: cm(ei)
        }
      } finally {
        ui.close()
      }
    }
    class Fm {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : om;
        this.session = ii, this.sources = ui, this.warn = Ui, this.load = ei, this.nextPoll = 0, this.JD = !1, this.warned = new Set
      }
      drain(ii) {
        if (ii < this.nextPoll) return;
        this.nextPoll = ii + 250;
        const ui = this.session.sunShadowWantedTextures();
        if (ui)
          for (let Ui = 0; Ui + 1 < ui.length; Ui += 2) this.hand(ui[Ui], ui[Ui + 1]);
        for (const Ui of this.session.takeSunShadowWarnings()) this.warn(Ui)
      }
      dispose() {
        this.JD = !0
      }
      async hand(ii, ui) {
        var Ui, ei, Ri, Wi, mi;
        let li, Gi = null;
        try {
          if (Gi = await this.sources.blockImageUrl(ii), null === Gi) throw new Error(`block image ${ii} has no URL`);
          li = await this.load(Gi)
        } catch (vi) {
          var Ii;
          const ui = null !== (Ii = Gi) && void 0 !== Ii ? Ii : `block image ${ii}`;
          this.warned.has(ui) || (this.warned.add(ui), this.warn(`sun shadow plane texture ${ui} didn't load: its blocks cast no shadow`, vi))
        }
        this.JD || this.session.setSunShadowTexture(ii, ui, null !== (Ui = null === (ei = li) || void 0 === ei ? void 0 : ei.width) && void 0 !== Ui ? Ui : 0, null !== (Ri = null === (Wi = li) || void 0 === Wi ? void 0 : Wi.height) && void 0 !== Ri ? Ri : 0, null === (mi = li) || void 0 === mi ? void 0 : mi.alpha)
      }
    }
    var xm = Ui(41723),
      am = Ui(41962),
      Am = Ui(44238),
      Mm = Ui(44240),
      bm = Ui(41975),
      Jm = Ui(41968),
      wm = Ui(44247),
      Bm = Ui(41982),
      pm = Ui(39391),
      Lm = Ui(39140),
      Cm = Ui(2373);
    const il = 33177600,
      ul = 3e4;
    let Ul = !1;

    function el(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Ri = 1,
        type: Wi = "image/png",
        quality: mi
      } = ei;
      return ii.KS() ? Ul ? Promise.reject(new Error("A screenshot is already being taken")) : (Ul = !0, new Promise(((ei, li) => {
        let Gi, Ii = 2,
          vi = null;
        const Si = () => {
          var ui;
          Ul = !1, null === (ui = vi) || void 0 === ui || ui(), clearTimeout(Gi);
          try {
            ii.restoreSize()
          } catch (Ui) {
            console.error("A screenshot couldn't size the canvas back", Ui)
          }
        };
        Gi = setTimeout((() => {
          Si(), li(new Error("No frame was drawn to capture"))
        }), ul);
        try {
          const ei = function(ii, ui, Ui) {
            const ei = Math.max(1, ii),
              Ri = Math.max(1, ui),
              Wi = Math.min(1, Ui / Math.max(ei, Ri), Math.sqrt(il / (ei * Ri)));
            return {
              width: Math.max(1, Math.floor(ei * Wi)),
              height: Math.max(1, Math.floor(Ri * Wi))
            }
          }(ui, Ui, ii.maxTextureSize);
          ii.resize(ei.width, ei.height, Ri * ei.width / Math.max(1, ui))
        } catch (Pi) {
          return Si(), void li(Pi)
        }
        vi = ii.onFrameDrawn((() => {
          if (Ii--, Ii > 0) return;
          const {
            canvas: ui
          } = ii, Ui = {
            width: ui.width,
            height: ui.height
          };
          try {
            "toBlob" in ui ? ui.toBlob((ii => {
              ii ? ei({
                blob: ii,
                ...Ui
              }) : li(new Error("The canvas gave no image"))
            }), Wi, mi) : ui.convertToBlob({
              type: Wi,
              quality: mi
            }).then((ii => {
              ei({
                blob: ii,
                ...Ui
              })
            }), li)
          } catch (Pi) {
            li(Pi)
          } finally {
            Si()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const Rl = 8192,
      Wl = new Set;
    const ml = new Set([...Lm.e, "sceneDownload"]);

    function ll(ii) {
      return {
        tools: ml,
        async downloadScene(ui, Ui) {
          let {
            width: ei,
            height: Ri,
            colouring: Wi
          } = Ui;
          "screenshot" === ui && null === Wi ? await async function(ii, ui, Ui) {
            try {
              const ei = await el(ii, ui, Ui);
              (0, Cm.c)(ei.blob, `bloxd-screenshot-${ei.width}x${ei.height}-${Date.now()}.png`)
            } catch (ei) {
              console.error("Error taking screenshot:", ei)
            }
          }(ii, ei, Ri): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (ui, Ui, ei) => el(ii, ui, Ui, ei),
        snapshotNextFrame: () => function(ii) {
          return ii.KS() ? new Promise(((ui, Ui) => {
            let ei;
            const Ri = ii.onFrameDrawn((() => {
              Ri(), clearTimeout(ei), createImageBitmap(ii.canvas).then(ui, Ui)
            }));
            ei = setTimeout((() => {
              Ri(), Ui(new Error("No frame was drawn to take"))
            }), ul)
          })) : Promise.reject(new Error("No game is drawing"))
        }(ii)
      }
    }
    var Gl = Ui(41756),
      Il = Ui(44055);
    const vl = [1e3, 4e3],
      Sl = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Pl(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sl,
        Ui = 0,
        ei = !1,
        Ri = !1,
        Wi = null,
        mi = () => {};
      const li = () => {
        const ui = new AbortController;
        Wi = ui, ii.showScreen(ui.signal, Ri).then((ii => {
          ui.signal.aborted || (Wi === ui && (Wi = null), ei ||= !ii, mi())
        })), Ri = !0
      };
      let Gi = 0;
      try {
        for (; Gi < ui.length;) {
          null === Wi && li();
          const Ri = new AbortController;
          if (mi = () => {
              Ri.abort()
            }, await ii.sleep(ui[Gi], Ri.signal), ei) return {
            picked: null,
            tries: Ui,
            gaveUp: !1
          };
          Ri.signal.aborted || Gi++, Ui++;
          const Ii = await ii.repick();
          if (ei) return {
            picked: null,
            tries: Ui,
            gaveUp: !1
          };
          if (null !== Ii) return {
            picked: Ii,
            tries: Ui,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: Ui,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ii;
          null === (ii = Wi) || void 0 === ii || ii.abort(), Wi = null
        })()
      }
    }
    var Dl = Ui(41995),
      Zl = Ui(44255);
    const Xl = new Uint8Array(0);
    let Ql = null;

    function zl(ii) {
      return {
        aux: ve.Bc.AdStart | (ii ? ve.Bc.PreventMovement : 0),
        payload: Xl
      }
    }
    var Yl = Ui(44259),
      dl = Ui(983),
      sl = Ui(6323);
    class Ol {
      constructor(ii) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / ii
      }
      skips(ii, ui) {
        const Ui = ii - this.lastSeenMs;
        if (this.lastSeenMs = ii, !ui) return this.dueMs = -1 / 0, !1;
        const ei = Ui > 0 && Ui <= 50 ? Ui / 2 : 0;
        return ii < this.dueMs - ei || (this.dueMs = ii - this.dueMs > this.intervalMs ? ii + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const tl = "__bloxdSceneCapture";
    var Tl = Ui(44208),
      ql = Ui(6149),
      hl = Ui(6174),
      gl = Ui(41814),
      rl = Ui(6107);
    const kl = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      jl = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var nl = Ui(44262);
    class Vl {
      constructor(ii) {
        var ui, Ui;
        this.host = ii, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ii => {
          this.landRequest = ii
        })), this.follow = ii => {
          let ui = ii;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ii = null === this.requested && null !== ui;
            var Ui;
            ii && (null === (Ui = ui) || void 0 === Ui || Ui(null));
            const ei = await this.landing;
            var Ri;
            null === ei && ii || (null === (Ri = ui) || void 0 === Ri || Ri(ei))
          })), () => {
            ui = null
          }
        }, this.startRead = (Ui = ii.store, Ui.keys().then((ii => ({
          own: ii.includes(XR.b),
          oneShot: ii.includes(XR.c)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ii => {
          let {
            own: ui,
            oneShot: Ui
          } = ii;
          this.oneShotStored = Ui, (ui || Ui) && this.request()
        })), this.channel = (null !== (ui = ii.openChannel) && void 0 !== ui ? ui : XR.o)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ii;
        if (null !== this.requested) return this.requested;
        null === (ii = this.channel) || void 0 === ii || ii.close(), this.channel = null;
        const ui = this.oneShotStored;
        return this.requested = function(ii, ui, Ui) {
          return new Promise((ui => {
            ui(ii())
          })).catch((ii => (null !== ui && (0, XR.k)(ui), Ui(ii), null)))
        }((() => this.host.load(ui).then((ii => (ii.setGamePackConfirm(this.confirm), this.landed = ii, ii)))), ui ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var ii;
          return null !== (ii = this.requested) && void 0 !== ii ? ii : null
        }))
      }
      setGamePackConfirm(ii) {
        var ui;
        this.confirm = ii, null === (ui = this.landed) || void 0 === ui || ui.setGamePackConfirm(ii)
      }
    }
    var Hl = Ui(41621),
      El = Ui(41834),
      fl = Ui(7262),
      Nl = Ui(42076),
      yl = Ui(7839),
      Kl = Ui(13335);
    const cl = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function ol(ii) {
      return Math.round(ii / 100) / 10
    }

    function Fl(ii) {
      return ii === Se.ac.Waiting ? 3e4 : 5e3
    }
    class xl {
      constructor(ii, ui) {
        this.line = ii, this.maxLines = ui, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(ii) {
        this.lines < this.maxLines && (this.lines++, this.line(ii))
      }
      jobSent(ii, ui, Ui) {
        if (this.lastJobs.delete(ii), this.lastJobs.set(ii, {
            jobId: ui,
            sentAt: Ui,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const ei of this.lastJobs.keys())
            if (!this.staleChunks.has(ei)) {
              this.lastJobs.delete(ei);
              break
            }
      }
      emptied(ii, ui) {
        const Ui = this.staleChunks.get(ii);
        void 0 !== Ui && (Ui.emptiedAt = ui)
      }
      jobBack(ii, ui, Ui) {
        const ei = this.lastJobs.get(ii);
        (null === ei || void 0 === ei ? void 0 : ei.jobId) === ui && (ei.receivedAt = Ui)
      }
      jobEnded(ii, ui, Ui, ei) {
        const Ri = this.lastJobs.get(ii);
        (null === Ri || void 0 === Ri ? void 0 : Ri.jobId) === ui && (Ri.end = Ui, Ri.endedAt = ei)
      }
      stale(ii, ui, Ui, ei, Ri) {
        this.staleSeen++;
        const Wi = this.staleChunks.get(ii);
        if (void 0 !== Wi && Wi.version === ui) return Wi.shown = Ui, Wi.flags = ei, Wi.audit = this.audits, void(Wi.leftAt = 0);
        void 0 === Wi && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(ii, {
          version: ui,
          shown: Ui,
          flags: ei,
          since: Ri,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(ii, ui, Ui, ei) {
        this.lastAudit = {
          checked: ii,
          stale: ui,
          due: Ui
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const Ri = this.staleSeen === ui && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let Wi = 0;
        for (const [mi, li] of this.staleChunks) li.audit === this.audits ? li.reported || ei - li.since < Fl(li.flags) || Wi >= 5 || (Wi++, li.reported = !0, this.staleLine(this.foundLine(mi, li, ei))) : Ri && this.left(mi, li, ei);
        this.audits++
      }
      left(ii, ui, Ui) {
        if (!ui.reported) return void this.staleChunks.delete(ii);
        const ei = this.lastJobs.get(ii);
        return "shown" === (null === ei || void 0 === ei ? void 0 : ei.end) && ei.endedAt >= ui.since ? (this.staleChunks.delete(ii), void this.staleLine(`stale mesh (${ii}) fixed after ${ol(Ui-ui.since)} s: job ${ei.jobId} shown`)) : ui.emptiedAt > 0 ? (this.staleChunks.delete(ii), void this.staleLine(`stale mesh (${ii}) fixed after ${ol(Ui-ui.since)} s: its old mesh went (all air)`)) : (0 === ui.leftAt && (ui.leftAt = Ui), void(Ui - ui.leftAt >= 1e4 && (this.staleChunks.delete(ii), this.staleLine(`stale mesh (${ii}) no longer audited for ${ol(Ui-ui.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${ol(Ui-ui.since)} s ago`))))
      }
      makeRoom() {
        let ii = null,
          ui = 1 / 0;
        for (const [Ui, ei] of this.staleChunks) {
          if (ei.audit === this.audits) continue;
          const Ri = ei.audit + (ei.reported ? 30 : 0);
          Ri < ui && (ii = Ui, ui = Ri)
        }
        return null !== ii && (this.staleChunks.delete(ii), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(ii) {
        const ui = this.lastAudit;
        if (null === ui) return "";
        let Ui = 0;
        for (const Ri of this.staleChunks.values()) !Ri.reported && ii - Ri.since >= Fl(Ri.flags) && Ui++;
        const ei = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${ui.stale} stale, ${ui.due} due of ${ui.checked} chunks${Ui>0?`, ${Ui} stale unlisted`:""}${ei}`
      }
      foundLine(ii, ui, Ui) {
        const ei = Object.keys(cl).filter((ii => 0 !== (ui.flags & Se.ac[ii]))).map((ii => `, ${cl[ii]}`)),
          Ri = ui.shown < 0 ? "no mesh on screen" : `mesh on screen v${ui.shown}`,
          Wi = this.lastJobs.get(ii),
          mi = ii => `${ol(Ui-ii)} s ago`,
          li = void 0 === Wi ? "no job seen" : `last job ${Wi.jobId} sent ${mi(Wi.sentAt)}` + (Wi.receivedAt > 0 ? `, back ${mi(Wi.receivedAt)}` : ", not back") + (null !== Wi.end ? `, ${Wi.end} ${mi(Wi.endedAt)}` : "");
        return `stale mesh (${ii}) for ${ol(Ui-ui.since)} s: voxels v${ui.version}, ${Ri}${ei.join("")} | ${li}`
      }
    }
    const al = 20,
      Al = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let Ml = 0;

    function bl(ii) {
      return [...ii].sort(((ii, ui) => ii - ui))
    }
    const Jl = [];
    class wl {
      constructor() {
        this.remote = (0, DW.u)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new xl((ii => {
          this.line(ii)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ii, ui) {
        var Ui;
        const ei = null !== (Ui = this.pending.get(ii)) && void 0 !== Ui ? Ui : [];
        ei.push({
          editAt: ui,
          meshJobId: 0
        }), this.pending.set(ii, ei)
      }
      frame(ii) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ii - this.lastFrameAt)), this.lastFrameAt = ii, this.frames++, ii - this.windowStart >= this.summaryMs && this.summarise(ii)
      }
      sent(ii, ui, Ui, ei, Ri, Wi, mi) {
        this.jobs.set(ui, {
          key: ii,
          sentAt: mi,
          receivedAt: 0,
          ahead: Ui,
          inFlight: ei,
          capacity: Ri,
          jobMs: 0
        }), this.staleMeshes.jobSent(ii, ui, mi), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Ui), this.maxCapacity = Math.max(this.maxCapacity, Ri);
        for (const Gi of null !== (li = this.pending.get(ii)) && void 0 !== li ? li : []) {
          var li;
          Wi.includes(Gi.meshJobId) || (Gi.meshJobId = ui)
        }
      }
      received(ii, ui, Ui) {
        const ei = this.jobs.get(ii);
        void 0 !== ei && (this.roundTrips.push(Ui - ei.sentAt), ei.receivedAt = Ui, ei.jobMs = ui, this.staleMeshes.jobBack(ei.key, ii, Ui))
      }
      failed(ii, ui) {
        const Ui = this.jobs.get(ii);
        void 0 !== Ui && this.staleMeshes.jobEnded(Ui.key, ii, "failed", ui), this.jobs.delete(ii)
      }
      reassign(ii, ui, Ui, ei) {
        this.staleMeshes.jobEnded(ii, ui, "replaced", ei), this.jobs.delete(ui);
        for (const Wi of null !== (Ri = this.pending.get(ii)) && void 0 !== Ri ? Ri : []) {
          var Ri;
          Wi.meshJobId === ui && (Wi.meshJobId = Ui)
        }
      }
      applied(ii, ui, Ui) {
        this.staleMeshes.jobEnded(ii, ui, "shown", Ui);
        const ei = this.jobs.get(ui);
        this.jobs.delete(ui), void 0 !== ei && this.show(ii, ei, Ui, (ii => ii.meshJobId === ui))
      }
      emptied(ii, ui, Ui) {
        if (this.staleMeshes.emptied(ii, Ui), !ui) return;
        const ei = {
          key: ii,
          sentAt: Ui,
          receivedAt: Ui,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ii, ei, Ui, (() => !0))
      }
      stale(ii, ui, Ui, ei, Ri) {
        this.staleMeshes.stale(ii, ui, Ui, ei, Ri)
      }
      audited(ii, ui, Ui, ei) {
        this.staleMeshes.audited(ii, ui, Ui, ei)
      }
      recordsLost(ii) {
        this.staleMeshes.recordsLost(), this.line(`${ii} core records lost to a full log`)
      }
      line(ii) {
        if (this.remote) {
          if (200 === Ml && (Ml++, (0, DW.m)("remesh", "line cap (200) reached: no more remesh lines this page")), Ml > 200) return;
          Ml++
        }(0, DW.m)("remesh", ii)
      }
      show(ii, ui, Ui, ei) {
        const Ri = this.pending.get(ii);
        if (!Ri) return;
        const Wi = Ri.filter((Ri => !ei(Ri) || (this.record(ii, Ri.editAt, ui, Ui), !1)));
        Wi.length > 0 ? this.pending.set(ii, Wi) : this.pending.delete(ii)
      }
      report(ii) {
        this.reported += ii, this === Bl && this.reported >= al && null !== pl && (pl(), pl = null)
      }
      record(ii, ui, Ui, ei) {
        const Ri = {
          totalMs: ei - ui,
          slotMs: Ui.sentAt - ui,
          workerMs: Ui.receivedAt - Ui.sentAt,
          applyMs: ei - Ui.receivedAt,
          ahead: Ui.ahead,
          inFlight: Ui.inFlight,
          capacity: Ui.capacity,
          jobMs: Ui.jobMs
        };
        if (this.edits[this.nextEdit] = Ri, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Ri.totalMs), this.report(1), Ri.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const Wi = ii => Math.round(ii);
        this.line(`slow edit (${ii}) shown in ${Wi(Ri.totalMs)} ms: slot ${Wi(Ri.slotMs)}, worker ${Wi(Ri.workerMs)} (${Ri.ahead} ahead, ${Ri.inFlight}/${Ri.capacity} in flight; job ${Wi(Ri.jobMs)}), apply ${Wi(Ri.applyMs)}`)
      }
      summarise(ii) {
        const ui = (ii - this.windowStart) / 1e3;
        for (const [Ui, ei] of this.pending) {
          const ui = ei.filter((ui => ii - ui.editAt <= 1e4));
          this.gaveUp += ei.length - ui.length, this.report(ei.length - ui.length), ui.length > 0 ? this.pending.set(Ui, ui) : this.pending.delete(Ui)
        }
        for (const [Ui, ei] of this.jobs) ii - ei.sentAt > (ei.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Ui);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const Ui = bl(this.roundTrips),
            ei = bl(this.windowEdits),
            Ri = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/ui)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Kl.g)(Ui,.5))} max ${Math.round((0,Kl.g)(Ui,1))} ms | ${ei.length} edits shown, p50 ${Math.round((0,Kl.g)(ei,.5))} max ${Math.round((0,Kl.g)(ei,1))} ms${Ri>0?`, ${Ri} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(ii)}`)
        }
        this.windowStart = ii, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ii = Al.map((ii => {
          const ui = bl(this.edits.map((ui => ui[ii])));
          return `${ii}: p50 ${Math.round((0,Kl.g)(ui,.5))} p90 ${Math.round((0,Kl.g)(ui,.9))} max ${Math.round((0,Kl.g)(ui,1))}`
        }));
        return [`${this.edits.length} edits`, ...ii].join("\n")
      }
      dump() {
        const ii = this.edits.map((ii => Al.map((ui => Math.round(10 * ii[ui]) / 10)).join(",")));
        return [this.stats(), Al.join(","), ...ii].join("\n")
      }
    }
    let Bl = null,
      pl = null,
      Ll = !1;

    function Cl() {
      return new Promise((ii => {
        null !== Bl && Bl.reported >= al ? ii() : pl = ii
      }))
    }
    const iG = Se.zb + 1,
      uG = 4096 * iG;
    class UG {
      constructor(ii, ui) {
        this.log = ii, this.take = ui, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ii, ui) {
        const Ui = this.take();
        for (let Ri = Se.wb; Ri + Se.zb <= Ui.length; Ri += Se.zb) this.hold(Ui, Ri, ii);
        if (Ui.length >= Se.wb && Ui[0] > 0) {
          const ui = new Array(Se.zb).fill(0);
          ui[0] = -1, ui[4] = Ui[0], this.hold(ui, 0, ii)
        }
        const ei = this.held;
        if (ui || !(ei.length < uG)) {
          for (let ui = 0; ui < ei.length; ui += iG) this.feed(ui, ii);
          ei.length = 0, ui && this.log.frame(ii)
        }
      }
      hold(ii, ui, Ui) {
        for (let ei = ui; ei < ui + Se.zb; ei++) this.held.push(ii[ei]);
        this.held.push(Ui)
      }
      feed(ii, ui) {
        var Ui;
        const ei = this.held,
          Ri = (Wi = ei[ii + 1], mi = ei[ii + 2], li = ei[ii + 3], `${Wi},${mi},${li}`);
        var Wi, mi, li;
        const Gi = ei[ii + 4],
          Ii = ei[ii + Se.zb],
          [vi, Si, Pi] = [ei[ii + 5], ei[ii + 5 + 1], ei[ii + 5 + 2]];
        switch (ei[ii]) {
          case Se.$b.Edit:
            this.log.edit(Ri, Ii);
            break;
          case Se.$b.Sent:
            this.latest.set(Ri, Gi), this.log.sent(Ri, Gi, vi, Si, Pi, null !== (Ui = this.unshown.get(Ri)) && void 0 !== Ui ? Ui : Jl, Ii);
            break;
          case Se.$b.Done: {
            this.log.received(Gi, vi / 1e3, Ii);
            const ii = this.unshown.get(Ri);
            void 0 === ii ? this.unshown.set(Ri, [Gi]) : ii.push(Gi);
            break
          }
          case Se.$b.Failed: {
            const ii = this.latest.get(Ri);
            void 0 !== ii && ii !== Gi ? this.log.reassign(Ri, Gi, ii, Ii) : this.log.failed(Gi, Ii), this.ended(Ri, Gi);
            break
          }
          case Se.$b.Shown:
            this.log.applied(Ri, Gi, ui), this.ended(Ri, Gi);
            break;
          case Se.$b.Replaced:
            this.log.reassign(Ri, Gi, vi, Ii), this.ended(Ri, Gi);
            break;
          case Se.$b.Emptied: {
            const ii = 1 === vi;
            this.log.emptied(Ri, ii, ui);
            break
          }
          case -1:
            this.log.recordsLost(Gi);
            break;
          case Se.$b.Stale:
            this.log.stale(Ri, vi, Si, Pi, Ii);
            break;
          case Se.$b.Audit:
            this.log.audited(vi, Si, Pi, Ii);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${ei[ii]}`)
        }
      }
      ended(ii, ui) {
        this.latest.get(ii) === ui && this.latest.delete(ii);
        const Ui = this.unshown.get(ii);
        if (void 0 === Ui) return;
        const ei = Ui.indexOf(ui);
        ei >= 0 && Ui.splice(ei, 1), 0 === Ui.length && this.unshown.delete(ii)
      }
    }
    let eG = null;

    function RG(ii) {
      eG = new UG(function() {
        const ii = new wl;
        return Bl = ii, (0, DW.u)() || ((0, DW.l)("remesh", (() => ii.dump())), (0, DW.e)("remeshStats", (() => {
          console.log(ii.stats())
        })), Ll || (Ll = !0, (0, yl.c)((ui => {
          ii.line(ui)
        }), Cl))), ii
      }(), ii)
    }
    var WG = Ui(6197);
    class mG {
      constructor(ii, ui) {
        this.takeRows = ii, this.askedAtMs = ui, this.asks = 0
      }
      frame(ii) {
        if (ii - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = ii, this.asks++;
        const ui = lG(this.takeRows);
        return ui.length > 0 && (0, Xi.S)({
          rows: ui,
          atView: !1
        }), ui.length > 0 || 15 === this.asks
      }
    }

    function lG(ii) {
      return ii().map((ii => {
        const [ui, Ui] = ii.split(" ");
        return {
          value: "held_n" === ui || "held_none" === ui ? `${ui}:${(0,WG.p)()}` : ui,
          amount: Number(Ui)
        }
      }))
    }
    var GG = Ui(6556);
    const IG = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      vG = new Set(["creativeFlat", "skyGrid"]);
    var SG = Ui(6200);
    const PG = "its script failed",
      DG = "the block and item tables did not load",
      ZG = new Uint8Array(0);
    class XG {
      constructor(ii) {
        this.options = ii, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === ii.module || ii.traps.count > 3 ? this.giveUp() : ii.write(0, ve.se.WorldgenStarted, 0, 0, ZG)
      }
      take(ii, ui) {
        if (!this.gone && !this.coreWaits)
          if (ii === ve.te.WorldgenSeed) {
            const ii = 0 === ui.byteLength ? null : this.options.decodeSettings(ui);
            null === ii ? this.release() : function(ii, ui) {
              if ((null === ii || void 0 === ii ? void 0 : ii.byteLength) !== ui.byteLength) return !1;
              for (let Ui = 0; Ui < ii.byteLength; Ui++)
                if (ii[Ui] !== ui[Ui]) return !1;
              return !0
            }(this.seed, ui) || (this.seed = ui.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ii
            }, []), null !== ii ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ii === ve.te.Generate) {
          var Ui;
          const ii = new DataView(ui.buffer, ui.byteOffset, ve.oe),
            ei = null !== (Ui = this.pool.pop()) && void 0 !== Ui ? Ui : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ii.getUint32(0, !0),
            x: ii.getInt32(4, !0),
            y: ii.getInt32(8, !0),
            z: ii.getInt32(12, !0),
            bytes: ei
          }, [ei])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, ve.se.WorldgenStarted, 0, 0, ZG)))
      }
      stop() {
        var ii;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ii = this.worker) || void 0 === ii || ii.terminate(), this.worker = null
      }
      post(ii, ui) {
        var Ui;
        null !== this.held ? this.held.push({
          message: ii,
          transfer: ui
        }) : null === (Ui = this.worker) || void 0 === Ui || Ui.postMessage(ii, ui)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var ii, ui, Ui;
        this.endWatch(), null === (ii = this.worker) || void 0 === ii || ii.terminate(), this.worker = null, null === (ui = (Ui = this.options).onMemoryGone) || void 0 === ui || ui.call(Ui)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((ii => {
          this.createWorker = ii, this.wanted && this.start()
        }), (ii => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(ii))
        })))
      }
      start() {
        const {
          module: ii
        } = this.options, ui = this.createWorker;
        if (this.gone || null === ii || null === ui) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Ui;
        this.startsWithoutResult++;
        try {
          Ui = ui()
        } catch (Ri) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Ri), this.lastLoss = `it did not start (${String(Ri)})`, void this.start()
        }
        this.worker = Ui, Ui.onmessage = ii => {
          let {
            data: ui
          } = ii;
          this.worker === Ui && this.onReply(Ui, ui)
        }, Ui.onerror = ii => {
          ii.preventDefault(), this.worker === Ui && this.lose(ii.message || PG)
        };
        try {
          Ui.postMessage({
            type: "start",
            module: ii,
            HS: ei.e.HS
          })
        } catch (Ri) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Ri), this.lastLoss = `it could not be sent the module (${String(Ri)})`, Ui.terminate(), this.worker = null, void this.start()
        }
        this.watch = new qm.f(qm.c, (ii => {
          this.lose((0, qm.g)(ii), (() => {
            this.options.onStartTimeout(ii)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ii, ui) {
        switch (ui.type) {
          case "started": {
            this.endWatch();
            const ui = this.held;
            if (null === ui) {
              this.coreWaits = !1, this.options.write(0, ve.se.WorldgenStarted, 0, 0, ZG);
              break
            }
            this.held = null;
            for (const {
                message: Ui,
                transfer: ei
              }
              of ui) ii.postMessage(Ui, ei);
            break
          }
          case "lost":
            ui.trap ? this.trapped(ui.trap) : this.lose(ui.reason);
            break;
          case "memory":
            var Ui, ei;
            null === (Ui = (ei = this.options).onMemoryStats) || void 0 === Ui || Ui.call(ei, ui.stats);
            break;
          case "result":
            if (this.generated = !0, ui.status === ve.Ob.Trapped) {
              this.recycle(ui.bytes), this.trapped(ui.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(ui.ticket, ve.se.WorldgenResult, ui.status, ui.workerUs, new Uint8Array(ui.bytes, 0, ui.len)), this.recycle(ui.bytes), ui.spare && this.recycle(ui.spare)
        }
      }
      trapped(ii) {
        const ui = ++this.options.traps.count;
        this.startsWithoutResult = 0, ui <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(ii, ui, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${ui} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(ii, ui, !1))
      }
      lose(ii, ui) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ii}`), this.lastLoss = ii, this.endWorker(), this.gone || (ui ? ui() : this.options.onWorkerLost(ii, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, ve.se.WorldgenLost, ve.xe.Lost, 0, ZG), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, ve.se.WorldgenLost, ve.xe.Gone, 0, ZG)
      }
      endWatch() {
        var ii;
        null === (ii = this.watch) || void 0 === ii || ii.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: ii
            }
            of this.held) "generate" === ii.type && this.recycle(ii.bytes);
          this.held.length = 0
        }
      }
      recycle(ii) {
        this.pool.length < 16 && ii.byteLength > 0 && ii.byteLength <= 16384 && this.pool.push(ii)
      }
    }

    function QG(ii) {
      return "string" !== typeof ii || 2 !== ii.length && ":" !== ii[2] ? null : ii[0] + ii[1]
    }
    const zG = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function YG(ii) {
      if (function(ii) {
          for (let ui = 0; ui < zG.length; ui++)
            if (ii === zG[ui]) return !0;
          return !1
        }(ii)) return !1;
      const ui = QG(ii);
      return "op" === ui || "ep" === ui || "wi" === ui || "pp" === ui || "fp:call" === ii || "fp:t" === ii
    }

    function dG(ii) {
      if ("string" !== typeof ii) return !1;
      return "o" === ii[0] && "p" === ii[1] && (2 === ii.length || ":" === ii[2]) || "fp:call" === ii || "2" === ii || "t" === ii || "a" === ii
    }

    function sG(ii) {
      let ui = ii.length - 1;
      for (let Ui = 0; Ui < 2; Ui++) {
        const Ui = ui;
        for (; ui >= 0 && ii[ui] >= "0" && ii[ui] <= "9";) ui--;
        if (ui < 0 || ui === Ui || ":" !== ii[ui]) return -1;
        ui--
      }
      return ui + 1
    }

    function OG(ii) {
      return "unknown" === ii || sG(ii) >= 0
    }

    function tG(ii, ui) {
      return ii[ui] >= "\ud800" && ii[ui] <= "\udbff" && ui + 1 < ii.length && ii[ui + 1] >= "\udc00" && ii[ui + 1] <= "\udfff" ? 2 : 1
    }

    function TG(ii, ui, Ui) {
      return 2 === Ui ? 4 : ii[ui] <= "\x7f" ? 1 : ii[ui] <= "\u07ff" ? 2 : 3
    }

    function qG(ii, ui, Ui) {
      let ei = 0;
      for (; ei < ui;) {
        const ui = tG(ii, ei),
          Ri = TG(ii, ei, ui);
        if (Ri > Ui) break;
        Ui -= Ri, ei += ui
      }
      return ei
    }

    function hG(ii, ui) {
      let Ui = ui + 8;
      if (ui < ii.length && "-" === ii[ui]) Ui = ui + 1;
      else
        for (let ei = ui; ei < Ui; ei++)
          if (ei >= ii.length || !(ii[ei] >= "0" && ii[ei] <= "9" || ii[ei] >= "a" && ii[ei] <= "f")) return -1;
      return Ui < ii.length && " " === ii[Ui] ? Ui + 1 : -1
    }

    function gG(ii, ui) {
      const Ui = hG(ii, ui),
        ei = Ui < 0 ? -1 : hG(ii, Ui);
      return ei < 0 ? null : {
        script: Ui,
        where: ei
      }
    }

    function rG(ii) {
      let ui = "so:";
      const Ui = qG(ii, ii.length, 62 - ui.length);
      for (let ei = 0; ei < Ui; ei++) ui += ii[ei];
      return ui
    }
    const kG = "BABYLON ",
      jG = "DECODE ",
      nG = "BABYLON@ ",
      VG = "BABYLON~ ",
      HG = "BABYLON~@ ",
      EG = "BABYLON+ ";
    const fG = ["1", "2+", "10+", "100+", "1000+"];

    function NG(ii, ui) {
      return rG(EG + ii + " " + function(ii) {
        return fG[ii >= 1e3 ? 4 : ii >= 100 ? 3 : ii >= 10 ? 2 : ii >= 2 ? 1 : 0]
      }(ui))
    }
    var yG = Ui(62),
      KG = Ui(3422),
      cG = Ui(43993),
      oG = Ui(44264),
      FG = Ui(41898);

    function xG(ii, ui) {
      for (let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Ui + ui.length <= ii.length; Ui++) {
        let ei = 0;
        for (; ei < ui.length && ii[Ui + ei] === ui[ei];) ei++;
        if (ei === ui.length) return Ui
      }
      return -1
    }
    const aG = ["chrome-extension", "extension"],
      AG = ["http", "https", "ws", "wss", "ftp"],
      MG = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      bG = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function JG(ii) {
      const ui = xG("ABCDEFGHIJKLMNOPQRSTUVWXYZ", ii);
      return -1 === ui ? ii : "abcdefghijklmnopqrstuvwxyz" [ui]
    }

    function wG(ii, ui, Ui, ei) {
      for (let Ri = 0; Ri < ei.length; Ri++)
        if (Ui - ui === ei[Ri].length && xG(ii, ei[Ri], ui) === ui) return !0;
      return !1
    }

    function BG(ii, ui) {
      const Ui = xG(ii, "://");
      if (-1 === Ui) return ii;
      let ei = "";
      for (let Gi = 0; Gi < Ui; Gi++) ei += JG(ii[Gi]);
      const Ri = ei + "://";
      let Wi = "";
      for (let Gi = Ui + 3; Gi < ii.length && (":" !== ii[Gi] || "[" === Wi[0]); Gi++) Wi += JG(ii[Gi]);
      if ("" === Wi) return Ri;
      if (function(ii, ui) {
          for (let Ui = xG(ii, ui); - 1 !== Ui; Ui = xG(ii, ui, Ui + 1))
            for (let ei = Ui + ui.length; ei < ii.length; ei++) {
              const ui = ii[ei];
              if ("@" === ui) return !0;
              if ("/" === ui || "\n" === ui || " " === ui || "?" === ui || "#" === ui) break
            }
          return !1
        }(ui, ii)) return Ri + "-";
      const mi = wG(ei, 0, ei.length, AG);
      if (mi && "[" === Wi[0]) return Ri + "ip";
      for (let Gi = 0; Gi < Wi.length; Gi++)
        if (!((li = Wi[Gi]) >= "a" && li <= "z" || li >= "0" && li <= "9" || "." === li || "-" === li || "_" === li)) return Ri + "-";
      var li;
      return wG(ei, 0, ei.length, aG) ? Ri + Wi : Ri + (mi ? function(ii) {
        let ui = ii.length;
        ui > 0 && "." === ii[ui - 1] && ui--;
        let Ui = 0,
          ei = -1,
          Ri = -1;
        for (let li = 0; li < ui; li++) "." === ii[li] && (Ri = ei, ei = Ui, Ui = li + 1);
        let Wi = Ui < ui;
        for (let li = Ui; li < ui; li++) Wi = Wi && ii[li] >= "0" && ii[li] <= "9";
        if (Wi || ui - Ui > 2 && "0" === ii[Ui] && "x" === ii[Ui + 1]) return "ip";
        if (-1 === ei || wG(ii, Ui, ui, MG)) return "local";
        let mi = "";
        for (let li = ui - Ui === 2 && wG(ii, ei, Ui - 1, bG) && -1 !== Ri ? Ri : ei; li < ui; li++) mi += ii[li];
        return mi
      }(Wi) : "-")
    }
    const pG = /[(@\s]([^\s(@]+)$/,
      LG = /:\d/;

    function CG(ii) {
      return "(" === ii || ")" === ii || "@" === ii || "," === ii || " " === ii || "\t" === ii
    }

    function iI(ii, ui) {
      let Ui = ui;
      for (; Ui > 0 && !CG(ii[Ui - 1]);) Ui--;
      let ei = ui;
      for (; ei < ii.length && !CG(ii[ei]);) ei++;
      let Ri = "";
      for (let Wi = Ui; Wi < ei; Wi++) Ri += ii[Wi];
      return Ri
    }
    const uI = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      UI = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      eI = ".user.js";
    const RI = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function WI(ii, ui) {
      let Ui = "";
      for (let ei = ui.index + ui[0].length; ei < ii.length; ei++) Ui += ii[ei];
      return Ui
    }

    function mI(ii, ui) {
      return 0 === xG(ui[0], yG.e) ? function(ii, ui) {
        if (function(ii, ui) {
            const Ui = "blob:",
              ei = ui.index - 5;
            let Ri = 0;
            for (; ei >= 0 && Ri < 5 && ii[ei + Ri] === Ui[Ri];) Ri++;
            return 5 === Ri
          }(ii, ui)) return "blob:" + yG.e;
        const Ui = (0, Xm.k)(Xm.Y, RI, [WI(ii, ui)]);
        return yG.e + (null === Ui ? "" : Ui[1])
      }(ii, ui) : BG(ui[0], ii)
    }

    function lI(ii, ui) {
      let Ui = 0;
      for (; Ui < uI.length && uI[Ui].origin !== ui[0];) Ui++;
      if (Ui === uI.length) return mI(ii, ui);
      const ei = (0, Xm.k)(Xm.Y, UI, [WI(ii, ui)]),
        Ri = null === ei ? "" : function(ii) {
          let ui = ii.length,
            Ui = 0;
          for (; Ui < 8 && ui > 8 && ii[ui - 8 + Ui] === eI[Ui];) Ui++;
          8 === Ui && (ui -= 8);
          let ei = "",
            Ri = !1;
          for (let Wi = 0; Wi < ui; Wi++) {
            let ui = ii[Wi];
            "+" === ui ? ui = " " : "%" === ui && (ui = "2" === ii[Wi + 1] && "0" === ii[Wi + 2] ? " " : "_", Wi += 2), -1 !== xG("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", ui) ? (ei += ui, Ri = !1) : Ri || (ei += "_", Ri = !0)
          }
          return ei
        }(ei[1]);
      return "" === Ri ? ui[0] : uI[Ui].tag + " " + Ri
    }

    function GI(ii, ui, Ui) {
      const ei = (0, yG.g)(ii);
      let Ri = 0;
      for (; Ri < Ui && -1 === xG(ei, ui[Ri]);) Ri++;
      return Wi = II(ei, Ri < Ui ? ui[Ri] : null), rG(jG + Wi);
      var Wi
    }

    function II(ii, ui) {
      var Ui;
      const ei = /[^\n]+/g,
        Ri = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Wi = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let mi = null,
        li = null,
        Gi = (0, Xm.k)(Xm.Y, ei, [ii]);
      for (; null !== Gi;) {
        const Ui = (0, Xm.k)(Xm.Y, Ri, [Gi[0]]),
          Ii = null === ui ? -1 : xG(Gi[0], ui);
        if (-1 !== Ii) {
          if (null !== Ui) return lI(Gi[0], Ui);
          const ii = iI(Gi[0], Ii),
            ui = (0, Xm.k)(Xm.Y, pG, [Gi[0]]),
            ei = null !== (0, Xm.k)(Xm.Y, LG, [ii]) ? ii : null === ui ? null : ui[1],
            Ri = null === ei ? null : (0, Xm.k)(Xm.Y, Wi, [ei]);
          if (null !== Ri && "" !== Ri[1]) return Ri[1]
        }
        null !== Ui && (null === mi ? mi = Ui[0] : null === li && Ui[0] !== mi && (li = mI(Gi[0], Ui))), Gi = (0, Xm.k)(Xm.Y, ei, [ii])
      }
      return null !== (Ui = li) && void 0 !== Ui ? Ui : null === mi ? "none" : "own"
    }
    const vI = /:(\d+):(\d+)\)?$/;

    function SI(ii, ui) {
      const Ui = (0, Xm.k)(Xm.Y, vI, [ui]);
      return null === Ui ? ii : ii + ":" + Ui[1] + ":" + Ui[2]
    }

    function PI(ii) {
      const ui = /[^\n]+/g,
        Ui = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let ei = null,
        Ri = "",
        Wi = !1,
        mi = (0, Xm.k)(Xm.Y, ui, [ii]);
      for (; null !== mi;) {
        const li = (0, Xm.k)(Xm.Y, Ui, [mi[0]]),
          Gi = null === li ? (0, Xm.k)(Xm.Y, pG, [mi[0]]) : null,
          Ii = null !== Gi && null !== (0, Xm.k)(Xm.Y, LG, [Gi[1]]) && 0 !== xG(Gi[1], "wasm:") ? Gi[1] : null;
        if (null === ei) null !== li ? (ei = li[2], Ri = li[4]) : null !== Ii && (ei = "");
        else if (null !== li) {
          if (Wi = !0, "" !== li[1]) return {
            reader: "inline",
            frame: SI("blob", mi[0])
          };
          if (li[2] !== ei) {
            const ii = "moz-extension" === li[3] || "safari-web-extension" === li[3];
            let ui = "";
            for (let Ui = 0; Ui < li[5].length && Ui < 20; Ui++) ui += li[5][Ui];
            return {
              reader: ii ? li[3] : li[2],
              frame: SI("" === ui ? "-" : ui, mi[0])
            }
          }
          if (li[4] !== Ri) return {
            reader: "inline",
            frame: SI("inline", mi[0])
          }
        } else if (null !== Ii) {
          const ii = -1 !== xG(mi[0], "userscript") || -1 !== xG(mi[0], ".user.js");
          return {
            reader: ii ? "userscript" : "inline",
            frame: SI(ii ? "userscript" : "eval", mi[0])
          }
        }
        mi = (0, Xm.k)(Xm.Y, ui, [ii])
      }
      const li = Wi ? "own" : "unknown";
      return {
        reader: li,
        frame: li
      }
    }

    function DI(ii) {
      return ui = BG(PI(ii).reader, ii), rG(kG + ui);
      var ui
    }

    function ZI(ii, ui) {
      return Ui = dI(ui), ei = PI(ii).frame, rG(nG + Ui + " " + ei);
      var Ui, ei
    }
    const XI = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function QI(ii) {
      let ui = "",
        Ui = 0,
        ei = 0;
      for (let Ri = 0; Ri <= ii.length; Ri++)
        if (Ri === ii.length || "\n" === ii[Ri]) {
          let Wi = "";
          for (let ui = ei; ui < Ri; ui++) Wi += ii[ui];
          if (1 === Ui && null !== (0, Xm.k)(Xm.Y, XI, [Wi])) {
            ei = Ri + 1;
            continue
          }
          1 === Ui ? Ui = 2 : 0 === Ui && -1 !== xG(Wi, "://") && (Ui = 1), ui += Wi + "\n", ei = Ri + 1
        } return ui
    }

    function zI(ii) {
      const ui = QI(ii);
      return Ui = BG(PI(ui).reader, ui), rG(VG + Ui);
      var Ui
    }

    function YI(ii, ui) {
      return Ui = dI(ui), ei = PI(QI(ii)).frame, rG(HG + Ui + " " + ei);
      var Ui, ei
    }

    function dI(ii) {
      if ("string" !== typeof ii || 0 === ii.length) return "-";
      let ui = 2166136261;
      const Ui = ii.length < 4096 ? ii.length : 4096;
      for (let Ri = 0; Ri <= Ui; Ri++) ui ^= Ri === Ui ? ii.length : (0, Xm.k)(Xm.gb, ii, [Ri]), ui = ui + (ui << 1) + (ui << 4) + (ui << 7) + (ui << 8) + (ui << 24) >>> 0;
      let ei = "";
      for (let Ri = 28; Ri >= 0; Ri -= 4) ei += "0123456789abcdef" [ui >>> Ri & 15];
      return ei
    }
    const sI = (ii, ui) => ii.includes(ui),
      OI = ii => {
        try {
          return ii()
        } catch {
          return !1
        }
      },
      tI = -1,
      TI = ii => {
        try {
          return ii()
        } catch {
          return tI
        }
      };

    function qI(ii, ui) {
      return {
        probe: (Ui, ei, Ri) => {
          try {
            return ((Ui, ei, Ri) => {
              switch (Ui) {
                case ve.Oc.StackCheck:
                  return ui.stackCheck() ? 1 : 0;
                case ve.Oc.ConfirmMesh:
                  return ui.confirmMesh();
                case ve.Oc.IndexPassReplaced:
                  return ui.indexPassReplaced() ? 1 : 0;
                case ve.Oc.ProductSubChanged:
                  return ui.productSubChanged() ? 1 : 0;
                case ve.Oc.RenderStatus:
                  return ui.Nv();
                case ve.Oc.Held:
                  return ui.held();
                case ve.Oc.PlayerKilledSubs:
                  return ui.playerKilledSubs();
                case ve.yb: {
                  const Ui = ui.getComplete();
                  return null === Ui ? 0 : (0, Xm.k)(Xm.v, Xm.kb, [Ui, new Xm.e((0, Xm.D)(ii()), ei, Ri)]).written
                }
                default:
                  return 0
              }
            })(Ui, ei, Ri)
          } catch {
            return ve.Gc
          }
        }
      }
    }
    class hI {
      constructor(ii) {
        this.write = ii, this.flagsWritten = 0, this.written = (0, Xm.r)(null)
      }
      xS(ii) {
        let {
          flags: ui,
          values: Ui
        } = ii;
        for (let ei = 0; ei < Ui.length; ei++) this.value(Ui[ei][0], Ui[ei][1]);
        this.setFlags(ui | ve.m.Ready)
      }
      value(ii, ui) {
        this.written[ii] !== ui && this.write(ii, ui, 0) && (this.written[ii] = ui)
      }
      setFlags(ii) {
        const ui = ii & ~this.flagsWritten;
        0 !== ui && this.write(ve.w.Flags, ui, ui) && (this.flagsWritten |= ui)
      }
      originStackHit() {
        return this.write(ve.w.Flags, ve.m.OriginStackHit, ve.m.OriginStackHit)
      }
    }
    const gI = {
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
      rI = 1e3;
    let kI;
    const jI = ["length", 1, 0, 2, 3, "c", "e", "f", null, 34, 10, 119, void 0, "s", "c3RhY2", "cw==", "a", 165, 1e5, !1, !0, 60, "s=", 4, "b", 5, 6, "g", "string", 100, 39, "stack", "name", 230, 38, 227, 58, 123, 96, 11, 70, "j", "t", "__GLOB", "AL__HE", "LPERS_", "_", "r", "d", 209, 64, 172, 181, 213, 69, 237, 61, 203, "functi", "on", "k", "z", "=", ";", 126, 160, "h", 243, 232, 244, "protot", "ype", "decode", 8, 16, "SRoVEQ", 512, 256, 50, "012345", 240, 15, "/", 83, 1023, 63, 128, 12, 143, 255, 24, 32, 248, 7, 18, 19, 200, 207, 236, 65535, 111, 195, 133, 152, "5", "I=", "eTR5bm", "o", "Q", "$d", "m", "chEven", "dispat", "now", 101, 218, "confir", "mMesh", "produc", "q", "player", "Killed", "number", "toString", "get", "v", "p", "ib", 184, 29, "None", 13, "En", "w", "tOverw", "ritten", "plete"];

    function nI() {}

    function VI() {
      VI = function() {}
    }
    kI = function(ii) {
      let ui = arguments[jI[0]] > jI[1] && arguments[jI[1]] !== jI[12] ? arguments[jI[1]] : (...ii) => (ii[jI[0]] = jI[2], "mJVT1f" + jI[42] in nI && function(...ii) {
          function ui() {}
          ii[jI[0]] = jI[2], VI(ii[-jI[11]] = function(...ii) {
            for (VI(ii[jI[0]] = jI[3], ii[jI[3]] = jI[2], ii[jI[4]] = jI[2], ii[jI[5]] = new ui(jI[2]), ii[-jI[9]] = ii[jI[5]], ii[jI[6]] = ii[jI[2]], ii[jI[7]] = ii[jI[1]]); ii[jI[6]] !== jI[8] || ii[jI[7]] !== jI[8];) VI(ii[jI[4]] = (ii[jI[6]] ? ii[jI[6]].val : jI[2]) + (ii[jI[7]] ? ii[jI[7]].val : jI[2]) + ii[jI[3]], ii[jI[3]] = Math.floor(ii[jI[4]] / jI[10]), ii[-jI[9]].next = new ui(ii[jI[4]] % jI[10]), ii[-jI[9]] = ii[-jI[9]].next, ii[jI[6]] = ii[jI[6]] ? ii[jI[6]].next : jI[8], ii[jI[7]] = ii[jI[7]] ? ii[jI[7]].next : jI[8]);
            return ii[jI[3]] && (ii[-jI[9]].next = new ui(ii[jI[3]])), ii[jI[5]].next
          }, console.log(ii[-jI[11]]))
        }(), jI[8]),
        Ui = arguments[jI[0]] > jI[3] && arguments[jI[3]] !== jI[12] ? arguments[jI[3]] : jI[8],
        ei = arguments[jI[0]] > jI[4] && arguments[jI[4]] !== jI[12] ? arguments[jI[4]] : "";
      const Ri = window,
        Wi = (jI[2], Xm[jI[13]])("RXJyb3" + jI[105]),
        mi = (jI[2], Xm[jI[13]])(jI[14] + jI[22]),
        li = Xm[jI[107]],
        Ii = (jI[2], Xm[jI[13]])(jI[14] + "tUcmFjZUxpbWl0"),
        vi = (jI[2], Xm[jI[13]])("bmF0aXZl"),
        Si = [(jI[2], Xm[jI[13]])("bWFpbi5qcw=="), (jI[2], Xm[jI[13]])("aW5kZXguanM="), (jI[2], Xm[jI[13]])("dXNlcnNjcmlwdA=="), (jI[2], Xm[jI[13]])("Y29udGVudC5q" + jI[15]), (jI[2], Xm[jI[13]])("b3B0aW9ucy5q" + jI[15]), (jI[2], Xm[jI[13]])("cG9wdXAuanM="), (jI[2], Xm[jI[13]])("LnVzZXIuanM="), (jI[2], Xm[jI[13]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        Pi = function(ii) {
          "YCn3uGG" in nI && function(...ii) {
            ii[jI[0]] = jI[2];
            const ui = require("big-integer");
            VI(ii[-jI[17]] = class {
              static randomPrime(...ii) {
                ii[jI[0]] = jI[1];
                const Ui = ui.one.shiftLeft(ii[jI[2]] - jI[1]),
                  ei = ui.one.shiftLeft(ii[jI[2]]).prev();
                for (; jI[20];) {
                  let ii = ui.randBetween(Ui, ei);
                  if (ii.isProbablePrime(jI[77])) return ii
                }
              }
              static generate(...ii) {
                ii[jI[0]] = jI[1];
                const Ui = ui(65537);
                let ei, Ri;
                ii[jI[1]] = jI[12];
                do {
                  VI(ei = this.randomPrime(ii[jI[2]] / jI[3]), Ri = this.randomPrime(ii[jI[2]] / jI[3]), ii[jI[1]] = ui.lcm(ei.prev(), Ri.prev()))
                } while (ui.gcd(Ui, ii[jI[1]]).notEquals(jI[1]) || ei.minus(Ri).abs().shiftRight(ii[jI[2]] / jI[3] - jI[29]).isZero());
                return {
                  e: Ui,
                  n: ei.multiply(Ri),
                  d: Ui.modInv(ii[jI[1]])
                }
              }
              static encrypt(...ii) {
                return ii[jI[0]] = jI[4], ui(ii[jI[2]]).modPow(ii[jI[3]], ii[jI[1]])
              }
              static decrypt(...ii) {
                return ii[jI[0]] = jI[4], ui(ii[jI[2]]).modPow(ii[jI[1]], ii[jI[3]])
              }
              static encode(...ii) {
                ii[jI[0]] = jI[1];
                const Ui = ii[jI[2]].split("").map((ii => ii.charCodeAt())).join("");
                return ui(Ui)
              }
              static decode(...ii) {
                ii[jI[0]] = jI[1];
                const ui = ii[jI[2]].toString();
                ii[jI[16]] = "";
                for (let Ui = jI[2]; Ui < ui.length; Ui += jI[3]) {
                  let ei = Number(ui.substr(Ui, jI[3]));
                  ei <= 30 ? (ii[jI[16]] += String.fromCharCode(Number(ui.substr(Ui, jI[4]))), Ui++) : ii[jI[16]] += String.fromCharCode(ei)
                }
                return ii[jI[16]]
              }
            }, module.exports = ii[-jI[17]])
          }();
          let ui = arguments[jI[0]] > jI[1] && arguments[jI[1]] !== jI[12] ? arguments[jI[1]] : jI[19];
          const Ui = Ri[Wi],
            ei = Ui;
          try {
            ei[Ii] < jI[18] && (ei[Ii] = jI[18])
          } catch {
            return jI[8]
          }
          const Gi = !ui && (jI[2], Xm.L)(Ui);
          let vi, Pi = "string" === typeof(Di = (new Ui)[mi]) ? Di : `${Di}`;
          var Di;
          if (!Gi) {
            function Xi(...ii) {
              function ui(...ii) {
                if (ii[jI[0]] = jI[1], !ii[jI[2]]) return -jI[1];
                const Ui = ui(ii[jI[2]].left),
                  ei = ui(ii[jI[2]].right),
                  Ri = Math.abs(Ui - ei);
                if (Ui === 1 / 0 || ei === 1 / 0 || Ri > jI[1]) return 1 / 0;
                return Math.max(Ui, ei) + jI[1]
              }
              ii[jI[0]] = jI[2], window[jI[43] + jI[44] + jI[45] + jI[46]] = {
                buildCharacterMap: function(...ii) {
                  ii[jI[0]] = jI[1];
                  const ui = {};
                  for (let Ui of ii[jI[2]].replace(/[^w]/g, "").toLowerCase()) ui[Ui] = ui[Ui] + jI[1] || jI[1];
                  return ui
                },
                isAnagrams: function(...ii) {
                  ii[jI[0]] = jI[3];
                  const ui = buildCharMap(ii[jI[2]]),
                    Ui = buildCharMap(ii[jI[1]]);
                  for (let ei in ui)
                    if (ui[ei] !== Ui[ei]) return jI[19];
                  return Object.keys(ui).length !== Object.keys(Ui).length ? jI[19] : jI[20]
                },
                isBalanced: function(...ii) {
                  return ii[jI[0]] = jI[1], ui(ii[jI[2]]) !== 1 / 0
                },
                getHeightBalanced: ui
              }
            }
            "Evecp6" in nI && Xi();
            const Qi = {},
              zi = ei[li];
            if (typeof zi === jI[58] + jI[59]) {
              "Rxyn_O" + jI[48] in nI && (module.exports = async (ii = () => {
                throw new Error("No redacted path provided")
              }) => {
                const ui = new Set(process.argv.slice(jI[3]));
                if (!ui.has("--version")) {
                  if (ui.size !== jI[1]) return jI[19];
                  if (!ui.has("-v")) return jI[19]
                }
                return await (async () => void 0 === await ii() ? " (local)" : "")(), jI[20]
              }), (jI[2], Xm[jI[60]])(zi, Ui, [Qi])
            }
            vi = Qi[mi]
          }
          if (ui) {
            function Yi(...ii) {
              ii[jI[0]] = jI[2]
            }
            if ("f4R4b33" in nI && Yi(), Pi = (jI[2], yG[jI[27]])(Pi), typeof vi === jI[28]) {
              function di(...ii) {
                VI(ii[jI[0]] = jI[2], ii[jI[24]] = function(...ui) {
                  return ui[jI[0]] = jI[3], ii[jI[5]]({}, ui[jI[2]], ui[jI[1]])
                }, ii[jI[5]] = function(...ui) {
                  if (VI(ui[jI[0]] = jI[4], ui[jI[16]] = {}), ui[jI[2]][ui[jI[1]] + ui[jI[3]]] !== jI[12]) return ui[jI[2]][ui[jI[1]] + ui[jI[3]]];
                  if (ui[jI[1]] === ui[jI[3]]) return jI[20];
                  for (ui[jI[24]] = jI[2]; ui[jI[24]] < ui[jI[1]].length; ui[jI[24]]++) ui[jI[16]][ui[jI[1]][ui[jI[24]]]] === jI[12] && (ui[jI[16]][ui[jI[1]][ui[jI[24]]]] = jI[2]), ui[jI[16]][ui[jI[3]][ui[jI[24]]]] === jI[12] && (ui[jI[16]][ui[jI[3]][ui[jI[24]]]] = jI[2]), VI(ui[jI[16]][ui[jI[1]][ui[jI[24]]]]++, ui[jI[16]][ui[jI[3]][ui[jI[24]]]]--);
                  for (ui[jI[25]] in ui[jI[16]])
                    if (ui[jI[16]][ui[jI[25]]] !== jI[2]) return ui[jI[2]][ui[jI[1]] + ui[jI[3]]] = jI[19], jI[19];
                  for (ui[jI[26]] = jI[1]; ui[jI[26]] < ui[jI[1]].length; ui[jI[26]]++)
                    if (ii[jI[5]](ui[jI[2]], ui[jI[1]].substr(jI[2], ui[jI[26]]), ui[jI[3]].substr(jI[2], ui[jI[26]])) && ii[jI[5]](ui[jI[2]], ui[jI[1]].substr(ui[jI[26]]), ui[jI[3]].substr(ui[jI[26]])) || ii[jI[5]](ui[jI[2]], ui[jI[1]].substr(jI[2], ui[jI[26]]), ui[jI[3]].substr(ui[jI[3]].length - ui[jI[26]])) && ii[jI[5]](ui[jI[2]], ui[jI[1]].substr(ui[jI[26]]), ui[jI[3]].substr(jI[2], ui[jI[3]].length - ui[jI[26]]))) return ui[jI[2]][ui[jI[1]] + ui[jI[3]]] = jI[20], jI[20];
                  return ui[jI[2]][ui[jI[1]] + ui[jI[3]]] = jI[19], jI[19]
                }, console.log(ii[jI[24]]))
              }
              "Zhpv7_" in nI && di(), vi = (jI[2], yG[jI[27]])(vi)
            }
          }
          const Zi = ii ? Si[jI[0]] : Si[jI[0]] - jI[1];
          for (let si = jI[2]; si < Zi; si++) {
            if (sI(Pi, Si[si])) return {
              [jI[31]]: Pi,
              [jI[32]]: Si[si]
            };
            if (typeof vi === jI[28] && sI(vi, Si[si])) {
              function Oi(...ii) {
                VI(ii[jI[0]] = jI[2], ii[jI[16]] = function(...ii) {
                  for (VI(ii[jI[0]] = jI[1], ii[jI[29]] = ii[jI[2]].length, ii[jI[3]] = [], ii[jI[4]] = jI[2]), ii[jI[30]] = jI[2]; ii[jI[30]] < ii[jI[29]]; ii[jI[30]]++) ii[jI[3]].push(ii[jI[30]] !== jI[2] && ii[jI[2]][ii[jI[30]]] > ii[jI[2]][ii[jI[30]] - jI[1]] ? ii[jI[3]][ii[jI[30]] - jI[1]] + jI[1] : jI[1]);
                  for (ii[jI[6]] = ii[jI[29]] - jI[1]; ii[jI[6]] >= jI[2]; ii[jI[6]]--) ii[jI[6]] !== ii[jI[29]] - jI[1] && ii[jI[2]][ii[jI[6]]] > ii[jI[2]][ii[jI[6]] + jI[1]] && (ii[jI[3]][ii[jI[6]]] = Math.max(ii[jI[3]][ii[jI[6]]], ii[jI[3]][ii[jI[6]] + jI[1]] + jI[1])), ii[jI[4]] += ii[jI[3]][ii[jI[6]]];
                  return ii[jI[4]]
                }, console.log(ii[jI[16]]))
              }
              return "T4ifWhR" in nI && Oi(), {
                [jI[31]]: vi,
                [jI[32]]: Si[si]
              }
            }
          }
          return jI[8]
        },
        Di = function(ii) {
          "lCzsRZ" + jI[61] in nI && function(...ii) {
            VI(ii[jI[0]] = jI[2], ii[jI[16]] = function(...ii) {
              if (VI(ii[jI[0]] = jI[1], ii[jI[1]] = ii[jI[2]].length), ii[jI[1]] < jI[3]) return jI[2];
              if (VI(ii[jI[33]] = Math.max(...ii[jI[2]]), ii[jI[5]] = Math.min(...ii[jI[2]])), ii[jI[33]] === ii[jI[5]]) return jI[2];
              for (VI(ii[-jI[37]] = Array(ii[jI[1]] - jI[1]).fill(Number.MAX_SAFE_INTEGER), ii[-jI[38]] = Array(ii[jI[1]] - jI[1]).fill(Number.MIN_SAFE_INTEGER), ii[jI[36]] = Math.ceil((ii[jI[33]] - ii[jI[5]]) / (ii[jI[1]] - jI[1])), ii[-jI[35]] = jI[2]), ii[-jI[34]] = jI[2]; ii[-jI[34]] < ii[jI[1]]; ii[-jI[34]]++) ii[jI[2]][ii[-jI[34]]] !== ii[jI[5]] && ii[jI[2]][ii[-jI[34]]] !== ii[jI[33]] && VI(ii[-jI[35]] = Math.floor((ii[jI[2]][ii[-jI[34]]] - ii[jI[5]]) / ii[jI[36]]), ii[-jI[37]][ii[-jI[35]]] = Math.min(ii[-jI[37]][ii[-jI[35]]], ii[jI[2]][ii[-jI[34]]]), ii[-jI[38]][ii[-jI[35]]] = Math.max(ii[-jI[38]][ii[-jI[35]]], ii[jI[2]][ii[-jI[34]]]));
              for (VI(ii[jI[40]] = Number.MIN_SAFE_INTEGER, ii[jI[41]] = ii[jI[5]]), ii[jI[39]] = jI[2]; ii[jI[39]] < ii[jI[1]] - jI[1]; ii[jI[39]]++) ii[-jI[37]][ii[jI[39]]] === Number.MAX_SAFE_INTEGER && ii[-jI[38]][ii[jI[39]]] === Number.MIN_SAFE_INTEGER || VI(ii[jI[40]] = Math.max(ii[jI[40]], ii[-jI[37]][ii[jI[39]]] - ii[jI[41]]), ii[jI[41]] = ii[-jI[38]][ii[jI[39]]]);
              return ii[jI[40]] = Math.max(ii[jI[40]], ii[jI[33]] - ii[jI[41]]), ii[jI[40]]
            }, console.log(ii[jI[16]]))
          }();
          let ui = arguments[jI[0]] > jI[1] && arguments[jI[1]] !== jI[12] ? arguments[jI[1]] : jI[19];
          return Pi(ii, ui) !== jI[8]
        };
      let Zi = jI[8],
        Xi = jI[8],
        Qi = jI[8],
        zi = jI[8],
        Yi = jI[8],
        di = jI[8];
      const si = (...ii) => {
        ii[jI[0]] = jI[1];
        try {
          return ii[jI[2]]()
        } catch {
          return jI[20]
        }
      };
      let Oi = jI[19];
      const ti = () => {
          !Oi && (jI[2], Xm[jI[42]])() && (Oi = jI[20])
        },
        Ti = (...ii) => {
          ii[jI[0]] = jI[1];
          try {
            return ii[jI[2]]()
          } catch {
            return jI[12]
          }
        },
        qi = (...ii) => {
          ii[jI[0]] = jI[1];
          try {
            return ii[jI[2]](), jI[20]
          } catch {
            function ui(...ii) {
              function ui(...ii) {
                if (ii[jI[0]] = jI[1], !ii[jI[2]]) return -jI[1];
                const Ui = ui(ii[jI[2]].left),
                  ei = ui(ii[jI[2]].right),
                  Ri = Math.abs(Ui - ei);
                if (Ui === 1 / 0 || ei === 1 / 0 || Ri > jI[1]) return 1 / 0;
                return Math.max(Ui, ei) + jI[1]
              }
              ii[jI[0]] = jI[2], window[jI[43] + jI[44] + jI[45] + jI[46]] = {
                buildCharacterMap: function(...ii) {
                  ii[jI[0]] = jI[1];
                  const ui = {};
                  for (let Ui of ii[jI[2]].replace(/[^w]/g, "").toLowerCase()) ui[Ui] = ui[Ui] + jI[1] || jI[1];
                  return ui
                },
                isAnagrams: function(...ii) {
                  ii[jI[0]] = jI[3];
                  const ui = buildCharMap(ii[jI[2]]),
                    Ui = buildCharMap(ii[jI[1]]);
                  for (let ei in ui)
                    if (ui[ei] !== Ui[ei]) return jI[19];
                  return Object.keys(ui).length !== Object.keys(Ui).length ? jI[19] : jI[20]
                },
                isBalanced: function(...ii) {
                  return ii[jI[0]] = jI[1], ui(ii[jI[2]]) !== 1 / 0
                },
                getHeightBalanced: ui
              }
            }
            return "EhfbdB" in nI && ui(), jI[19]
          }
        },
        gi = (jI[2], Xm[jI[13]])("a29qbzYzb25i"),
        ri = (jI[2], Xm[jI[47]])(jI[8]);
      let ki = jI[8],
        ji = jI[19],
        ni = jI[19];
      const Vi = (jI[2], Xm[jI[47]])(jI[8]);
      let Hi = jI[2];
      const Ei = (jI[2], Xm[jI[47]])(jI[8]);
      let fi = jI[2];
      const Ni = (jI[2], Xm[jI[47]])(jI[8]);
      let yi = jI[19],
        Ki = jI[19];
      const ci = (...ui) => {
          if (ui[jI[0]] = jI[3], ui[jI[2]] === ii) return void(ki === jI[8] ? ki = typeof ui[jI[1]] === jI[122] ? ui[jI[1]] : -jI[1] : ji = jI[20]);
          const Ui = ri[ui[jI[2]]];
          if (!ui[jI[1]]) {
            function Wi(...ii) {
              VI(ii[jI[0]] = jI[2], ii[-jI[49]] = function(...ii) {
                for (VI(ii[jI[0]] = jI[1], ii[jI[1]] = ii[jI[2]].length, ii[jI[24]] = [], ii[jI[5]] = jI[2], ii[jI[48]] = jI[2], ii[jI[2]].sort(((ii, ui) => ii - ui))), ii[jI[6]] = jI[2]; ii[jI[6]] < ii[jI[1]]; ii[jI[6]]++)
                  if (!(ii[jI[6]] > jI[2] && ii[jI[2]][ii[jI[6]]] === ii[jI[2]][ii[jI[6]] - jI[1]]))
                    for (VI(ii[jI[5]] = ii[jI[6]] + jI[1], ii[jI[48]] = ii[jI[1]] - jI[1]); ii[jI[5]] < ii[jI[48]];)
                      if (ii[jI[2]][ii[jI[6]]] + ii[jI[2]][ii[jI[5]]] + ii[jI[2]][ii[jI[48]]] < jI[2]) ii[jI[5]]++;
                      else if (ii[jI[2]][ii[jI[6]]] + ii[jI[2]][ii[jI[5]]] + ii[jI[2]][ii[jI[48]]] > jI[2]) ii[jI[48]]--;
                else {
                  for (ii[jI[24]].push([ii[jI[2]][ii[jI[6]]], ii[jI[2]][ii[jI[5]]], ii[jI[2]][ii[jI[48]]]]); ii[jI[5]] < ii[jI[48]] && ii[jI[2]][ii[jI[5]]] === ii[jI[2]][ii[jI[5]] + jI[1]];) ii[jI[5]]++;
                  for (; ii[jI[5]] < ii[jI[48]] && ii[jI[2]][ii[jI[48]]] === ii[jI[2]][ii[jI[48]] - jI[1]];) ii[jI[48]]--;
                  VI(ii[jI[5]]++, ii[jI[48]]--)
                }
                return ii[jI[24]]
              }, console.log(ii[-jI[49]]))
            }
            return "sKr2bh6" in nI && Wi(), void(Ui && (ni = jI[20]))
          }
          if (ui[jI[2]] !== gi) return void(ri[ui[jI[2]]] = ui[jI[1]]);
          ri[ui[jI[2]]] = jI[20];
          const ei = typeof ui[jI[1]] === jI[28] ? ui[jI[1]] : "" + ui[jI[1]];
          var Ri;
          if (!Ni[ei])
            if ("fp" !== QG(Ri = ei) || YG(Ri))
              if (YG(ei))
                if (Hi < 8) {
                  function mi(...ii) {
                    VI(ii[jI[0]] = jI[2], ii[jI[53]] = function(...ui) {
                      return VI(ui[jI[0]] = jI[1], ui[jI[1]] = []), (ui[jI[2]] === jI[1] || ui[jI[2]] >= jI[23]) && ii[jI[24]](ui[jI[1]], [], ui[jI[2]], jI[2]), ui[jI[1]]
                    }, ii[jI[24]] = function(...ui) {
                      for (ui[jI[0]] = jI[23], ui[jI[16]] = ui[jI[4]]; ui[jI[16]] < ui[jI[3]]; ui[jI[16]]++) {
                        if (ui[jI[1]].length !== ui[jI[16]]) return;
                        for (ui[jI[25]] = jI[2]; ui[jI[25]] < ui[jI[3]]; ui[jI[25]]++) ii[jI[5]](ui[jI[1]], [ui[jI[16]], ui[jI[25]]]) && (VI(ui[jI[1]].push([ui[jI[16]], ui[jI[25]]]), ii[jI[24]](ui[jI[2]], ui[jI[1]], ui[jI[3]], ui[jI[16]] + jI[1])), ui[jI[1]].length === ui[jI[3]] && ui[jI[2]].push(ii[jI[48]](ui[jI[1]])), ui[jI[1]].pop())
                      }
                    }, ii[jI[48]] = function(...ii) {
                      for (VI(ii[jI[0]] = jI[1], ii[jI[16]] = [], ii[jI[51]] = ii[jI[2]].length), ii[-jI[50]] = jI[2]; ii[-jI[50]] < ii[jI[51]]; ii[-jI[50]]++)
                        for (ii[jI[16]][ii[-jI[50]]] = "", ii[-jI[52]] = jI[2]; ii[-jI[52]] < ii[jI[51]]; ii[-jI[52]]++) ii[jI[16]][ii[-jI[50]]] += ii[jI[2]][ii[-jI[50]]][jI[1]] === ii[-jI[52]] ? jI[108] : ".";
                      return ii[jI[16]]
                    }, ii[jI[5]] = function(...ii) {
                      for (VI(ii[jI[0]] = jI[3], ii[jI[16]] = ii[jI[2]].length), ii[jI[4]] = jI[2]; ii[jI[4]] < ii[jI[16]]; ii[jI[4]]++) {
                        if (ii[jI[2]][ii[jI[4]]][jI[2]] === ii[jI[1]][jI[2]] || ii[jI[2]][ii[jI[4]]][jI[1]] === ii[jI[1]][jI[1]]) return jI[19];
                        if (Math.abs((ii[jI[2]][ii[jI[4]]][jI[2]] - ii[jI[1]][jI[2]]) / (ii[jI[2]][ii[jI[4]]][jI[1]] - ii[jI[1]][jI[1]])) === jI[1]) return jI[19]
                      }
                      return jI[20]
                    }, console.log(ii[jI[53]]))
                  }
                  "xMCH78" in nI && mi(), VI(Ni[ei] = jI[20], Vi[Hi++] = ei, yi ||= dG(ei))
                } else {
                  function li(...ii) {
                    VI(ii[jI[0]] = jI[2], ii[-jI[54]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ii[jI[55]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ii[jI[5]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", ii[-jI[54]].match(ii[jI[55]] + ii[jI[5]]))
                  }
                  if ("flhuR2n" in nI && li(), !yi && dG(ei)) {
                    function Gi(...ii) {
                      function ui() {}
                      ii[jI[0]] = jI[2], VI(ii[jI[5]] = function(...ii) {
                        for (VI(ii[jI[0]] = jI[3], ii[jI[16]] = jI[2], ii[jI[24]] = jI[2], ii[jI[23]] = new ui(jI[2]), ii[-jI[23]] = ii[jI[23]], ii[jI[56]] = ii[jI[2]], ii[jI[57]] = ii[jI[1]]); ii[jI[56]] !== jI[8] || ii[jI[57]] !== jI[8];) VI(ii[jI[24]] = (ii[jI[56]] ? ii[jI[56]].val : jI[2]) + (ii[jI[57]] ? ii[jI[57]].val : jI[2]) + ii[jI[16]], ii[jI[16]] = Math.floor(ii[jI[24]] / jI[10]), ii[-jI[23]].next = new ui(ii[jI[24]] % jI[10]), ii[-jI[23]] = ii[-jI[23]].next, ii[jI[56]] = ii[jI[56]] ? ii[jI[56]].next : jI[8], ii[jI[57]] = ii[jI[57]] ? ii[jI[57]].next : jI[8]);
                        return ii[jI[16]] && (ii[-jI[23]].next = new ui(ii[jI[16]])), ii[jI[23]].next
                      }, console.log(ii[jI[5]]))
                    }
                    "PmYbAW" + jI[104] in nI && Gi(), VI(Ni[ei] = jI[20], Vi[8 - jI[1]] = ei, yi = jI[20])
                  }
                }
          else fi < 4 && VI(Ni[ei] = jI[20], Ei[fi++] = ei);
          else Ki = jI[20]
        },
        oi = (jI[2], KG.i)(ii),
        Fi = oi ? oi.replaced : (() => {
          try {
            return Ri[ii]
          } catch {
            return jI[12]
          }
        })();
      if (qi((() => {
          Ri[ii] = ci
        })), typeof Fi === jI[58] + jI[59]) {
        const ii = Fi;
        qi((() => {
          ii(ci)
        }))
      }
      if (oi) {
        const ui = oi["report" + jI[13]];
        qi(((...Ui) => {
          Ui[jI[0]] = jI[2], "sF6hmV" in nI && function(...ii) {
            function ui(...ii) {
              ii[jI[0]] = jI[1];
              const ui = {};
              for (let Ui of ii[jI[2]].replace(/[^w]/g, "").toLowerCase()) ui[Ui] = ui[Ui] + jI[1] || jI[1];
              return ui
            }

            function Ui(...ii) {
              ii[jI[0]] = jI[3];
              const ui = buildCharMap(ii[jI[2]]),
                Ui = buildCharMap(ii[jI[1]]);
              for (let ei in ui)
                if (ui[ei] !== Ui[ei]) return jI[19];
              return Object.keys(ui).length !== Object.keys(Ui).length ? jI[19] : jI[20]
            }

            function ei(...ii) {
              ii[jI[0]] = jI[1];
              return Ri(ii[jI[2]]) !== 1 / 0
            }

            function Ri(...ii) {
              if (ii[jI[0]] = jI[1], !ii[jI[2]]) return -jI[1];
              const ui = Ri(ii[jI[2]].left),
                Ui = Ri(ii[jI[2]].right),
                ei = Math.abs(ui - Ui);
              if (ui === 1 / 0 || Ui === 1 / 0 || ei > jI[1]) return 1 / 0;
              return Math.max(ui, Ui) + jI[1]
            }
            ii[jI[0]] = jI[2], window[jI[43] + jI[44] + jI[45] + jI[46]] = {
              buildCharacterMap: ui,
              isAnagrams: Ui,
              isBalanced: ei,
              getHeightBalanced: Ri
            }
          }();
          for (const ei in ui)(jI[2], Xm[jI[60]])(Xm[jI[61]], ui, [ei]) && ei !== ii && ci(ei, ui[ei])
        }))
      }
      const xi = oi ? jI[3] : jI[1];
      let ai = jI[19];
      const Ai = (...ui) => (ui[jI[0]] = jI[2], "PEn6HB" in nI && function(...ii) {
          ii[jI[0]] = jI[2]
        }(), ji ? jI[20] : (VI(ui[jI[64]] = jI[19], ai = !qi((() => {
          ui[jI[64]] = Ri[ii] !== ci
        }))), ui[jI[64]])),
        Mi = si(((...ui) => {
          ui[jI[0]] = jI[2];
          const Ui = (jI[2], Xm.N)(Ri, ii);
          return (Ui === jI[8] || Ui === void jI[2] ? void jI[2] : Ui.configurable) !== jI[19] || typeof Ui[jI[124]] !== jI[58] + jI[59] || ki !== xi
        })),
        bi = {},
        Ji = () => {
          try {
            return navigator[jI[118] + "tSub"]
          } catch {
            function ii(...ii) {
              VI(ii[jI[0]] = jI[2], ii[jI[16]] = function(...ii) {
                for (VI(ii[jI[0]] = jI[1], ii[jI[1]] = jI[2], ii[jI[24]] = {}, ii[jI[5]] = jI[2], ii[jI[48]] = jI[2], ii[jI[6]] = jI[2], ii[jI[65]] = ii[jI[2]].length), ii[jI[27]] = jI[2]; ii[jI[27]] < ii[jI[65]]; ii[jI[27]]++) {
                  for (VI(ii[jI[24]] = {}, ii[jI[5]] = jI[2], ii[jI[48]] = jI[1]), ii[jI[66]] = ii[jI[27]] + jI[1]; ii[jI[66]] < ii[jI[65]]; ii[jI[66]]++) ii[jI[2]][ii[jI[27]]].x !== ii[jI[2]][ii[jI[66]]].x || ii[jI[2]][ii[jI[27]]].y !== ii[jI[2]][ii[jI[66]]].y ? (ii[jI[2]][ii[jI[27]]].y === ii[jI[2]][ii[jI[66]]].y ? ii[jI[6]] = Number.MAX_SAFE_INTEGER : ii[jI[6]] = (ii[jI[2]][ii[jI[27]]].x - ii[jI[2]][ii[jI[66]]].x) / (ii[jI[2]][ii[jI[27]]].y - ii[jI[2]][ii[jI[66]]].y), ii[jI[24]][ii[jI[6]]] || (ii[jI[24]][ii[jI[6]]] = jI[2]), VI(ii[jI[24]][ii[jI[6]]]++, ii[jI[5]] = Math.max(ii[jI[5]], ii[jI[24]][ii[jI[6]]]))) : ii[jI[48]]++;
                  VI(ii[jI[5]] += ii[jI[48]], ii[jI[1]] = Math.max(ii[jI[1]], ii[jI[5]]))
                }
                return ii[jI[1]]
              }, console.log(ii[jI[16]]))
            }
            return "HBsY0W" in nI && ii(), bi
          }
        },
        wi = Ji(),
        Bi = Ui,
        Li = Bi === jI[8] ? ((...ii) => {
          ii[jI[0]] = jI[2], "D4hI9W" in nI && function(...ii) {
            var ui;
            VI(ii[jI[0]] = jI[2], ui = function(...ii) {
              VI(ii[jI[0]] = jI[1], this.capacity = ii[jI[2]], this.length = jI[2], this.map = {}, this.head = jI[8], this.tail = jI[8])
            }, ui.prototype.get = function(...ii) {
              var ui;
              return VI(ii[jI[0]] = jI[1], ui = this.map[ii[jI[2]]]), ui ? (this.remove(ui), this.insert(ui.key, ui.val), ui.val) : -jI[1]
            }, ui.prototype.put = function(...ii) {
              VI(ii[jI[0]] = jI[3], this.map[ii[jI[2]]] ? (this.remove(this.map[ii[jI[2]]]), this.insert(ii[jI[2]], ii[jI[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ii[jI[2]], ii[jI[1]])) : (this.insert(ii[jI[2]], ii[jI[1]]), this.length++))
            }, ui.prototype.remove = function(...ii) {
              VI(ii[jI[0]] = jI[1], ii[jI[16]] = ii[jI[2]].prev, ii[jI[3]] = ii[jI[2]].next), ii[jI[3]] && (ii[jI[3]].prev = ii[jI[16]]), ii[jI[16]] && (ii[jI[16]].next = ii[jI[3]]), this.head === ii[jI[2]] && (this.head = ii[jI[3]]), this.tail === ii[jI[2]] && (this.tail = ii[jI[16]]), delete this.map[ii[jI[2]].key]
            }, ui.prototype.insert = function(...ii) {
              VI(ii[jI[0]] = jI[3], ii[jI[3]] = new List(ii[jI[2]], ii[jI[1]]), this.tail ? (this.tail.next = ii[jI[3]], ii[jI[3]].prev = this.tail, this.tail = ii[jI[3]]) : (this.tail = ii[jI[3]], this.head = ii[jI[3]]), this.map[ii[jI[2]]] = ii[jI[3]])
            }, console.log(ui))
          }();
          const ui = jI[21];
          VI(ii[jI[69]] = jI[19], ii[jI[1]] = ui - jI[1]);
          const Ui = TextDecoder[jI[70] + jI[71]][jI[72]],
            ei = function() {
              "sGk2RmP" in nI && function(...ii) {
                var ui;
                VI(ii[jI[0]] = jI[2], ui = function(...ii) {
                  VI(ii[jI[0]] = jI[1], this.capacity = ii[jI[2]], this.length = jI[2], this.map = {}, this.head = jI[8], this.tail = jI[8])
                }, ui.prototype.get = function(...ii) {
                  var ui;
                  return VI(ii[jI[0]] = jI[1], ui = this.map[ii[jI[2]]]), ui ? (this.remove(ui), this.insert(ui.key, ui.val), ui.val) : -jI[1]
                }, ui.prototype.put = function(...ii) {
                  VI(ii[jI[0]] = jI[3], this.map[ii[jI[2]]] ? (this.remove(this.map[ii[jI[2]]]), this.insert(ii[jI[2]], ii[jI[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ii[jI[2]], ii[jI[1]])) : (this.insert(ii[jI[2]], ii[jI[1]]), this.length++))
                }, ui.prototype.remove = function(...ii) {
                  VI(ii[jI[0]] = jI[1], ii[jI[1]] = ii[jI[2]].prev, ii[-jI[67]] = ii[jI[2]].next), ii[-jI[67]] && (ii[-jI[67]].prev = ii[jI[1]]), ii[jI[1]] && (ii[jI[1]].next = ii[-jI[67]]), this.head === ii[jI[2]] && (this.head = ii[-jI[67]]), this.tail === ii[jI[2]] && (this.tail = ii[jI[1]]), delete this.map[ii[jI[2]].key]
                }, ui.prototype.insert = function(...ii) {
                  VI(ii[jI[0]] = jI[3], ii[jI[68]] = new List(ii[jI[2]], ii[jI[1]]), this.tail ? (this.tail.next = ii[jI[68]], ii[jI[68]].prev = this.tail, this.tail = ii[jI[68]]) : (this.tail = ii[jI[68]], this.head = ii[jI[68]]), this.map[ii[jI[2]]] = ii[jI[68]])
                }, console.log(ui))
              }(), ii[jI[1]]++, ii[jI[1]] === ui && (OI((() => Di(jI[19], jI[20]))) && (ii[jI[69]] = jI[20]), ii[jI[1]] = jI[2]);
              for (var ei = arguments[jI[0]], Ri = new Array(ei), Wi = jI[2]; Wi < ei; Wi++) Ri[Wi] = arguments[Wi];
              return (jI[2], Xm[jI[60]])(Ui, this, Ri)
            };
          return qi((() => {
            TextDecoder[jI[70] + jI[71]][jI[72]] = ei
          })), () => {
            if (ii[jI[69]]) {
              function Ui(...ii) {
                VI(ii[jI[0]] = jI[2], ii[-jI[100]] = function(...ii) {
                  function Ui(...ii) {
                    return ii[jI[0]] = jI[3], mi(Ri(li(ii[jI[2]]), li(ii[jI[1]])))
                  }

                  function ei(...ii) {
                    return ii[jI[0]] = jI[4],
                      function(...ii) {
                        var ui, Ui, ei, Ri;
                        for (VI(ii[jI[0]] = jI[3], ii[jI[3]] = ii[jI[1]].length, ii[jI[4]] = Array()), ii[jI[23]] = Array(Math.ceil(ii[jI[2]].length / jI[3])), ui = jI[2]; ui < ii[jI[23]].length; ui++) ii[jI[23]][ui] = ii[jI[2]].charCodeAt(ui * jI[3]) << jI[73] | ii[jI[2]].charCodeAt(ui * jI[3] + jI[1]);
                        for (; ii[jI[23]].length > jI[2];) {
                          for (VI(Ri = Array(), ei = jI[2]), ui = jI[2]; ui < ii[jI[23]].length; ui++) VI(ei = (ei << jI[74]) + ii[jI[23]][ui], Ui = Math.floor(ei / ii[jI[3]]), ei -= Ui * ii[jI[3]]), (Ri.length > jI[2] || Ui > jI[2]) && (Ri[Ri.length] = Ui);
                          VI(ii[jI[4]][ii[jI[4]].length] = ei, ii[jI[23]] = Ri)
                        }
                        for (ii[jI[48]] = "", ui = ii[jI[4]].length - jI[1]; ui >= jI[2]; ui--) ii[jI[48]] += ii[jI[1]].charAt(ii[jI[4]][ui]);
                        for (ii[jI[26]] = Math.ceil(ii[jI[2]].length * jI[73] / (Math.log(ii[jI[1]].length) / Math.log(jI[3]))), ui = ii[jI[48]].length; ui < ii[jI[26]]; ui++) ii[jI[48]] = ii[jI[1]][jI[2]] + ii[jI[48]];
                        return ii[jI[48]]
                      }(Ri(li(ii[jI[2]]), li(ii[jI[1]])), ii[jI[3]])
                  }

                  function Ri(...ii) {
                    VI(ii[jI[0]] = jI[3], ii[jI[3]] = Gi(ii[jI[2]])), ii[jI[3]].length > jI[74] && (ii[jI[3]] = Yi(ii[jI[3]], ii[jI[2]].length * jI[73]));
                    var ui = Array(jI[74]),
                      Ui = Array(jI[74]);
                    for (ii[jI[24]] = jI[2]; ii[jI[24]] < jI[74]; ii[jI[24]]++) VI(ui[ii[jI[24]]] = 909522486 ^ ii[jI[3]][ii[jI[24]]], Ui[ii[jI[24]]] = 1549556828 ^ ii[jI[3]][ii[jI[24]]]);
                    return ii[jI[23]] = Yi(ui.concat(Gi(ii[jI[1]])), jI[76] + ii[jI[1]].length * jI[73]), Ii(Yi(Ui.concat(ii[jI[23]]), function(...ii) {
                      if (ii[jI[0]] = jI[4], ii[jI[2]] === jI[75]) return ii[jI[1]] + ii[jI[3]]
                    }(jI[75], jI[76], jI[77])))
                  }

                  function Wi(...Ui) {
                    Ui[jI[0]] = jI[1];
                    try {
                      ii[jI[78]]
                    } catch (ui) {
                      ii[jI[78]] = jI[2]
                    }
                    for (VI(Ui[jI[16]] = ii[jI[78]] ? jI[79] + "6789ABCDEF" : jI[79] + "6789abcdef", Ui[-jI[80]] = "", Ui[jI[5]] = jI[12]), Ui[jI[48]] = jI[2]; Ui[jI[48]] < Ui[jI[2]].length; Ui[jI[48]]++) VI(Ui[jI[5]] = Ui[jI[2]].charCodeAt(Ui[jI[48]]), Ui[-jI[80]] += Ui[jI[16]].charAt(Ui[jI[5]] >>> jI[23] & jI[81]) + Ui[jI[16]].charAt(Ui[jI[5]] & jI[81]));
                    return Ui[-jI[80]]
                  }

                  function mi(...Ui) {
                    Ui[jI[0]] = jI[1];
                    try {
                      ii[jI[5]]
                    } catch (ui) {
                      ii[jI[5]] = ""
                    }
                    for (VI(Ui[jI[16]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + jI[82], Ui[jI[24]] = "", Ui[jI[4]] = Ui[jI[2]].length), Ui[jI[48]] = jI[2]; Ui[jI[48]] < Ui[jI[4]]; Ui[jI[48]] += jI[4])
                      for (Ui[jI[6]] = Ui[jI[2]].charCodeAt(Ui[jI[48]]) << jI[74] | (Ui[jI[48]] + jI[1] < Ui[jI[4]] ? Ui[jI[2]].charCodeAt(Ui[jI[48]] + jI[1]) << jI[73] : jI[2]) | (Ui[jI[48]] + jI[3] < Ui[jI[4]] ? Ui[jI[2]].charCodeAt(Ui[jI[48]] + jI[3]) : jI[2]), Ui[jI[26]] = jI[2]; Ui[jI[26]] < jI[23]; Ui[jI[26]]++) Ui[jI[48]] * jI[73] + Ui[jI[26]] * jI[26] > Ui[jI[2]].length * jI[73] ? Ui[jI[24]] += ii[jI[5]] : Ui[jI[24]] += Ui[jI[16]].charAt(Ui[jI[6]] >>> jI[26] * (jI[4] - Ui[jI[26]]) & jI[85]);
                    return Ui[jI[24]]
                  }

                  function li(...ii) {
                    var ui, Ui;
                    for (VI(ii[jI[0]] = jI[1], ii[jI[1]] = "", ii[-jI[83]] = -jI[1]); ++ii[-jI[83]] < ii[jI[2]].length;) VI(ui = ii[jI[2]].charCodeAt(ii[-jI[83]]), Ui = ii[-jI[83]] + jI[1] < ii[jI[2]].length ? ii[jI[2]].charCodeAt(ii[-jI[83]] + jI[1]) : jI[2]), 55296 <= ui && ui <= 56319 && 56320 <= Ui && Ui <= 57343 && VI(ui = 65536 + ((ui & jI[84]) << jI[10]) + (Ui & jI[84]), ii[-jI[83]]++), ui <= 127 ? ii[jI[1]] += String.fromCharCode(ui) : ui <= 2047 ? ii[jI[1]] += String.fromCharCode(192 | ui >>> jI[26] & 31, jI[86] | ui & jI[85]) : ui <= jI[99] ? ii[jI[1]] += String.fromCharCode(224 | ui >>> jI[87] & jI[81], jI[86] | ui >>> jI[26] & jI[85], jI[86] | ui & jI[85]) : ui <= 2097151 && (ii[jI[1]] += String.fromCharCode(jI[80] | ui >>> jI[94] & jI[93], jI[86] | ui >>> jI[87] & jI[85], jI[86] | ui >>> jI[26] & jI[85], jI[86] | ui & jI[85]));
                    return ii[jI[1]]
                  }

                  function Gi(...ii) {
                    for (VI(ii[jI[0]] = jI[1], ii[jI[16]] = Array(ii[jI[2]].length >> jI[3])), ii[jI[3]] = jI[2]; ii[jI[3]] < ii[jI[16]].length; ii[jI[3]]++) ii[jI[16]][ii[jI[3]]] = jI[2];
                    for (ii[jI[3]] = jI[2]; ii[jI[3]] < ii[jI[2]].length * jI[73]; ii[jI[3]] += jI[73]) ii[jI[16]][ii[jI[3]] >> jI[25]] |= (ii[jI[2]].charCodeAt(ii[jI[3]] / jI[73]) & jI[89]) << jI[90] - ii[jI[3]] % jI[91];
                    return ii[jI[16]]
                  }

                  function Ii(...ii) {
                    for (VI(ii[jI[0]] = jI[1], ii[jI[92]] = ""), ii[-jI[39]] = jI[2]; ii[-jI[39]] < ii[jI[2]].length * jI[91]; ii[-jI[39]] += jI[73]) ii[jI[92]] += String.fromCharCode(ii[jI[2]][ii[-jI[39]] >> jI[25]] >>> jI[90] - ii[-jI[39]] % jI[91] & jI[89]);
                    return ii[jI[92]]
                  }

                  function vi(...ii) {
                    return ii[jI[0]] = jI[3], ii[jI[2]] >>> ii[jI[1]] | ii[jI[2]] << jI[91] - ii[jI[1]]
                  }

                  function Si(...ii) {
                    return ii[jI[0]] = jI[3], ii[jI[2]] >>> ii[jI[1]]
                  }

                  function Pi(...ii) {
                    return ii[jI[0]] = jI[4], ii[jI[2]] & ii[jI[1]] ^ ~ii[jI[2]] & ii[jI[3]]
                  }

                  function Di(...ii) {
                    return ii[jI[0]] = jI[4], ii[jI[2]] & ii[jI[1]] ^ ii[jI[2]] & ii[jI[3]] ^ ii[jI[1]] & ii[jI[3]]
                  }

                  function Zi(...ii) {
                    return ii[jI[0]] = jI[1], vi(ii[jI[2]], jI[3]) ^ vi(ii[jI[2]], jI[131]) ^ vi(ii[jI[2]], 22)
                  }

                  function Xi(...ii) {
                    return ii[jI[0]] = jI[1], vi(ii[jI[2]], jI[26]) ^ vi(ii[jI[2]], jI[39]) ^ vi(ii[jI[2]], 25)
                  }

                  function Qi(...ii) {
                    return ii[jI[0]] = jI[1], vi(ii[jI[2]], jI[93]) ^ vi(ii[jI[2]], jI[94]) ^ Si(ii[jI[2]], jI[4])
                  }

                  function zi(...ii) {
                    return ii[jI[0]] = jI[1], vi(ii[jI[2]], 17) ^ vi(ii[jI[2]], jI[95]) ^ Si(ii[jI[2]], jI[10])
                  }

                  function Yi(...ui) {
                    var Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Yi, si;
                    for (VI(ui[jI[0]] = jI[3], ui[jI[96]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ui[jI[97]] = new Array(jI[50])), VI(ui[jI[2]][ui[jI[1]] >> jI[25]] |= jI[86] << jI[90] - ui[jI[1]] % jI[91], ui[jI[2]][(ui[jI[1]] + jI[50] >> 9 << jI[23]) + jI[81]] = ui[jI[1]]), vi = jI[2]; vi < ui[jI[2]].length; vi += jI[74]) {
                      for (VI(Ui = ui[jI[96]][jI[2]], ei = ui[jI[96]][jI[1]], Ri = ui[jI[96]][jI[3]], Wi = ui[jI[96]][jI[4]], mi = ui[jI[96]][jI[23]], li = ui[jI[96]][jI[25]], Gi = ui[jI[96]][jI[26]], Ii = ui[jI[96]][jI[93]]), Si = jI[2]; Si < jI[50]; Si++) VI(Si < jI[74] ? ui[jI[97]][Si] = ui[jI[2]][Si + vi] : ui[jI[97]][Si] = di(di(di(zi(ui[jI[97]][Si - jI[3]]), ui[jI[97]][Si - jI[93]]), Qi(ui[jI[97]][Si - jI[81]])), ui[jI[97]][Si - jI[74]]), Yi = di(di(di(di(Ii, Xi(mi)), Pi(mi, li, Gi)), ii[-jI[98]][Si]), ui[jI[97]][Si]), si = di(Zi(Ui), Di(Ui, ei, Ri)), Ii = Gi, Gi = li, li = mi, mi = di(Wi, Yi), Wi = Ri, Ri = ei, ei = Ui, Ui = di(Yi, si));
                      VI(ui[jI[96]][jI[2]] = di(Ui, ui[jI[96]][jI[2]]), ui[jI[96]][jI[1]] = di(ei, ui[jI[96]][jI[1]]), ui[jI[96]][jI[3]] = di(Ri, ui[jI[96]][jI[3]]), ui[jI[96]][jI[4]] = di(Wi, ui[jI[96]][jI[4]]), ui[jI[96]][jI[23]] = di(mi, ui[jI[96]][jI[23]]), ui[jI[96]][jI[25]] = di(li, ui[jI[96]][jI[25]]), ui[jI[96]][jI[26]] = di(Gi, ui[jI[96]][jI[26]]), ui[jI[96]][jI[93]] = di(Ii, ui[jI[96]][jI[93]]))
                    }
                    return ui[jI[96]]
                  }

                  function di(...ii) {
                    return VI(ii[jI[0]] = jI[3], ii[jI[16]] = (ii[jI[2]] & jI[99]) + (ii[jI[1]] & jI[99]), ii[jI[4]] = (ii[jI[2]] >> jI[74]) + (ii[jI[1]] >> jI[74]) + (ii[jI[16]] >> jI[74])), ii[jI[4]] << jI[74] | ii[jI[16]] & jI[99]
                  }
                  return VI(ii[jI[0]] = jI[2], ii[jI[78]] = jI[2], ii[jI[5]] = ""), ii[-jI[98]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                    hex: function(...ii) {
                      return ii[jI[0]] = jI[1], Wi(function(...ii) {
                        return ii[jI[0]] = jI[1], Ii(Yi(Gi(ii[jI[2]]), ii[jI[2]].length * jI[73]))
                      }(li(ii[jI[2]])))
                    },
                    b64: Ui,
                    any: ei,
                    hex_hmac: function(...ii) {
                      return ii[jI[0]] = jI[3], Wi(Ri(li(ii[jI[2]]), li(ii[jI[1]])))
                    },
                    b64_hmac: Ui,
                    any_hmac: ei
                  }
                }(), console.log(ii[-jI[100]]))
              }
              return "Tsf4uoW" in nI && Ui(), jI[3]
            }
            return TI(((...ii) => (ii[jI[0]] = jI[2], "T9AnkM" in nI && function(...ii) {
              function ui() {}
              ii[jI[0]] = jI[2], VI(ii[jI[16]] = function(...ii) {
                for (VI(ii[jI[0]] = jI[3], ii[-jI[102]] = jI[2], ii[jI[101]] = jI[2], ii[jI[5]] = new ui(jI[2]), ii[jI[48]] = ii[jI[5]], ii[jI[6]] = ii[jI[2]], ii[jI[93]] = ii[jI[1]]); ii[jI[6]] !== jI[8] || ii[jI[93]] !== jI[8];) VI(ii[jI[101]] = (ii[jI[6]] ? ii[jI[6]].val : jI[2]) + (ii[jI[93]] ? ii[jI[93]].val : jI[2]) + ii[-jI[102]], ii[-jI[102]] = Math.floor(ii[jI[101]] / jI[10]), ii[jI[48]].next = new ui(ii[jI[101]] % jI[10]), ii[jI[48]] = ii[jI[48]].next, ii[jI[6]] = ii[jI[6]] ? ii[jI[6]].next : jI[8], ii[jI[93]] = ii[jI[93]] ? ii[jI[93]].next : jI[8]);
                return ii[-jI[102]] && (ii[jI[48]].next = new ui(ii[-jI[102]])), ii[jI[5]].next
              }, console.log(ii[jI[16]]))
            }(), TextDecoder[jI[70] + jI[71]][jI[72]] !== ei ? jI[26] : jI[2])))
          }
        })() : () => TI((() => Bi[jI[116] + jI[117]]())),
        Ci = (jI[2], dU[jI[110]])(),
        iu = (jI[2], Xm[jI[47]])(jI[8]),
        uu = (jI[2], Xm[jI[47]])(jI[8]);
      let Uu = jI[2],
        eu = jI[2],
        Ru = jI[2];
      const Wu = (jI[2], Xm[jI[47]])(jI[8]),
        mu = (jI[2], Xm[jI[47]])(jI[8]);
      let lu = jI[8],
        Gu = (jI[2], Xm[jI[47]])(jI[8]);
      const Iu = (...ii) => {
          VI(ii[jI[0]] = jI[3], iu[Uu] = ii[jI[2]], uu[Uu] = ii[jI[1]], Uu++)
        },
        vu = (...ii) => (VI(ii[jI[0]] = jI[1], ii[jI[103]] = jI[12]), (ii[jI[103]] = (uu[ii[jI[2]]] ? mu : Wu)[iu[ii[jI[2]]]]) !== jI[8] && ii[jI[103]] !== void jI[2] ? ii[jI[103]] : -jI[1]),
        Su = (jI[2], Xm[jI[13]])("d2lvNjQz"),
        Pu = (jI[2], Xm[jI[13]])("amtsa2plZndu"),
        Du = [
          [(jI[2], Xm[jI[13]])("aW9qZndlODNq"), "2"],
          [(jI[2], Xm[jI[13]])("a3Bq"), "4"],
          [(jI[2], Xm[jI[13]])("dXJocmZm"), jI[104]]
        ],
        Zu = [
          [(jI[2], Xm[jI[13]])(jI[106] + jI[105]), jI[126]],
          [(jI[2], Xm[jI[13]])(jI[106] + "w="), jI[107]]
        ],
        Xu = (jI[2], Xm[jI[13]])("eTR5bnM="),
        Qu = (jI[2], Xm[jI[13]])("aHRleWpldA=="),
        zu = (jI[2], Xm[jI[13]])("c2RmbGpneGxmY2pr"),
        Yu = [
          [(jI[2], Xm[jI[13]])("a3NhZmR1"), jI[47]],
          [(jI[2], Xm[jI[13]])("ZGZnYWFzZGFz"), jI[13]],
          [zu, jI[42]],
          [(jI[2], Xm[jI[13]])("bGFzZWRraGFz"), "u"],
          [(jI[2], Xm[jI[13]])("cW16ZjhrM24="), jI[16]]
        ],
        du = [
          [Xu, jI[125]],
          [Qu, jI[119]],
          [(jI[2], Xm[jI[13]])("bmI3ZnEy"), jI[24]]
        ],
        su = (jI[2], Xm[jI[13]])("bGtxM20="),
        Ou = (jI[2], Xm[jI[13]])("bWtxN3" + jI[105]),
        tu = ["mk:tw", "mk:jf"],
        Tu = ((...ii) => {
          ii[jI[0]] = jI[2];
          try {
            return ii[jI[16]] = jI[12], (ii[jI[16]] = Ri[(jI[2], Xm[jI[13]])("V2ViU29ja2V0")]) === jI[8] || ii[jI[16]] === void jI[2] ? void jI[2] : ii[jI[16]][jI[70] + jI[71]]
          } catch {
            return jI[12]
          }
        })(),
        qu = ["send", "close", "addEventListener", "removeEventListener", jI[112] + jI[111] + jI[42]],
        hu = ["onmessage", "onopen", "onclos" + jI[6], "onerro" + jI[47]];
      let gu = jI[19];
      const ru = (...ii) => {
          ii[jI[0]] = jI[2];
          const Ui = ui();
          Ui === jI[8] || gu || (gu = si((() => {
            if (Tu !== jI[12] && (jI[2], Xm[jI[108]])(Ui) !== Tu) return jI[20];
            for (let ii = jI[2]; ii < qu[jI[0]]; ii++)
              if ((jI[2], Xm[jI[60]])(Xm[jI[61]], Ui, [qu[ii]])) return jI[20];
            for (let ii = jI[2]; ii < hu[jI[0]]; ii++)
              if (Ui[hu[ii]] !== jI[8] && Ui[hu[ii]] !== jI[12]) return jI[20];
            return jI[19]
          })))
        },
        ku = (jI[2], Xm[jI[13]])("RXZlbnQ=");
      let ju = ve[jI[109]][jI[130]],
        nu = jI[2];
      const Vu = () => nu++ === jI[25] ? (nu = jI[2], Di(jI[19]) ? ve[jI[110]].CheckFuncHit : jI[2]) : jI[2],
        Hu = (jI[2], Xm[jI[47]])(jI[8]),
        Eu = ei[jI[0]];
      for (let Gi = jI[2]; Gi < Eu; Gi++) {
        const ii = (jI[2], Xm[jI[60]])(Xm.gb, ei, [Gi]);
        Hu[Gi] = ii >= 99 && ii <= 122 ? ii : jI[2]
      }
      const fu = (...ii) => {
          return ii[jI[0]] = jI[3], typeof ii[jI[2]] === jI[58] + jI[59] && (jI[2], Xm[jI[60]])(Xm.Y, ii[jI[1]], [(ui = ii[jI[2]], (0, Xm.k)(Xm.y, ui, []))]) !== jI[8];
          var ui
        },
        Nu = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        yu = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Ku = [
          [gI["Dispat" + jI[111] + jI[42]], () => !fu(EventTarget[jI[70] + jI[71]][jI[112] + jI[111] + jI[42]], Nu)],
          [gI.PerformanceNow, () => !fu(performance[jI[113]], yu)],
          [gI["DateNo" + jI[133]], () => !fu(Date[jI[113]], yu)]
        ],
        cu = (jI[2], Xm[jI[47]])(jI[8]);
      let ou = jI[2];
      const Fu = (jI[2], Xm[jI[47]])(jI[8]),
        xu = {
          stackCheck: (...ii) => {
            VI(ii[jI[0]] = jI[2], ii[-jI[115]] = jI[8]);
            const ui = OI((() => (ii[-jI[115]] = Pi(jI[20]), ii[-jI[115]] !== jI[8])));
            var Ui, ei;
            return ii[-jI[115]] !== jI[8] && Zi === jI[8] && (Ui = ii[-jI[115]][jI[31]], ei = ii[-jI[115]][jI[32]], Zi = rG(II(Ui, ei))), ui
          },
          [jI[116] + jI[117]]: (...ii) => {
            ii[jI[0]] = jI[2];
            const ui = Li();
            if (ui === jI[3]) return jI[3];
            if (ri[Su]) return jI[4];
            const Ui = TI((() => Ri[Pu] ? jI[23] : jI[2]));
            return Ui !== jI[2] ? Ui === jI[23] ? jI[23] : jI[2] : ui === tI ? jI[2] : ui === jI[26] ? jI[26] : (ti(), ei = Function[jI[70] + jI[71]], Wi = jI[123], mi = (...ii) => (ii[jI[0]] = jI[1], ii[jI[2]].writable !== jI[20]), OI((() => {
              const ii = Object.getOwnPropertyDescriptor(ei, Wi);
              return void 0 !== ii && mi(ii)
            })) ? jI[93] : jI[2]);
            var ei, Wi, mi
          },
          indexPassReplaced: Ai,
          [jI[118] + "tSubChanged"]: (...ii) => {
            if (ii[jI[0]] = jI[2], wi === bi || ai) return jI[19];
            const ui = Ji();
            return ui !== bi && ui !== wi
          },
          held: (...ii) => {
            VI(ii[jI[0]] = jI[2], ii[jI[114]] = Eu);
            for (let ui = jI[2]; ui < Ku[jI[0]] + ou; ui++) {
              const Ui = ui < Ku[jI[0]] ? Ku[ui] : cu[ui - Ku[jI[0]]];
              Ui[jI[2]] < ii[jI[114]] && si(Ui[jI[1]]) && (ii[jI[114]] = Ui[jI[2]])
            }
            return ii[jI[114]] < Eu ? Hu[ii[jI[114]]] : jI[2]
          },
          Nv: () => Ci ? dU[jI[119]] : jI[73],
          [jI[120] + jI[121] + "Subs"]: (...ii) => {
            ii[jI[0]] = jI[2];
            const ui = Gi[jI[66]].sZ[jI[120] + jI[121]];
            return typeof ui === jI[122] && ui > jI[2] ? ui > jI[99] ? jI[99] : ui : jI[2]
          },
          ["getCom" + jI[136]]: (...ii) => {
            VI(ii[jI[0]] = jI[2], ii[-jI[129]] = jI[12], Uu = jI[2]);
            for (let Ui = jI[2]; Ui < Hi; Ui++) Iu(Vi[Ui], jI[20]);
            for (let Ui = jI[2]; Ui < Du[jI[0]]; Ui++) ri[Du[Ui][jI[2]]] && Iu(Du[Ui][jI[1]], jI[20]);
            const ui = TI((() => sI(atob[jI[123]](), vi) ? jI[2] : jI[1]));
            ui === jI[1] && Iu(jI[27], jI[20]), ti();
            const ei = ui === tI ? tI : TI(((...ii) => {
              ii[jI[0]] = jI[2];
              const ui = Object.getOwnPropertyDescriptor(window, "atob");
              return ui === jI[12] ? tI : ui[jI[124]] !== jI[12] ? jI[1] : jI[2]
            }));
            ei === jI[1] && Iu(jI[7], jI[20]);
            const Ri = ei === tI;
            for (let Ui = jI[2]; Ui < Zu[jI[0]] && !Ri; Ui++) ri[Zu[Ui][jI[2]]] && Iu(Zu[Ui][jI[1]], jI[20]);
            const Wi = Uu > Hi;
            ii[jI[1]] = jI[8], Hi === jI[2] && (fi > jI[2] ? ii[jI[1]] = Ei[jI[2]] : Ki ? ii[jI[1]] = "fp" : Wi || (ii[jI[1]] = ri[Xu] ? jI[125] : ri[Qu] ? jI[119] : jI[8]));
            for (let Ui = jI[2]; Ui < Yu[jI[0]] && !Ri; Ui++) ri[Yu[Ui][jI[2]]] && Iu(Yu[Ui][jI[1]], jI[20]);
            const mi = Uu,
              li = (jI[2], FG[jI[24]])(),
              Gi = li !== jI[8] && (jI[2], uU[jI[6]])(li);
            Gi && !Ri && Iu(li, jI[19]), Mi && Iu("ix", jI[19]), ni && Iu("il", jI[19]);
            for (let Ui = jI[2]; Ui < fi; Ui++) Iu(Ei[Ui], jI[20]);
            for (let Ui = jI[2]; Ui < du[jI[0]]; Ui++) ri[du[Ui][jI[2]]] && Iu(du[Ui][jI[1]], jI[20]);
            ri[su] && Iu("mk:lk", jI[20]);
            const Ii = ((...ii) => {
              ii[jI[0]] = jI[1];
              for (let ui = jI[2]; ui < tu[jI[0]]; ui++)
                if (ii[jI[2]] === tu[ui]) return tu[ui];
              return jI[8]
            })(ri[Ou]);
            if (Ii !== jI[8] && Iu(Ii, jI[20]), Ui !== jI[8] && Ti(Ui.emitReplaced) === jI[20] && Iu("mk:em", jI[20]), gu && Iu("3s", jI[19]), Xm.ab && Iu("3b", jI[19]), ti(), Oi && Iu("3d", jI[19]), Ri && Iu("3g", jI[19]), li === jI[8] || Gi || Iu(li, jI[19]), Zi !== jI[8] && Iu(Zi, jI[19]), di === jI[8] && Ui !== jI[8]) {
              const ii = Ti(Ui[jI[116] + "mMeshHitStac" + jI[60]]);
              typeof ii === jI[28] && (di = GI(ii, Si, Si[jI[0]] - jI[1]))
            }
            di !== jI[8] && Iu(di, jI[19]), Xi === jI[8] && dU[jI[6]] !== jI[8] && VI(Xi = DI(dU[jI[6]]), Qi = ZI(dU[jI[6]], Ti((() => dU[jI[5]] === jI[8] ? jI[8] : (jI[2], Xm[jI[127]])(dU[jI[5]]))))), Xi !== jI[8] && Iu(Xi, jI[19]), Qi !== jI[8] && Iu(Qi, jI[19]), zi === jI[8] && typeof dU[jI[126]] === jI[28] && VI(zi = zI(dU[jI[126]]), Yi = YI(dU[jI[126]], Ti((() => dU[jI[107]] === jI[8] ? jI[8] : (jI[2], Xm[jI[127]])(dU[jI[107]]))))), zi !== jI[8] && Iu(zi, jI[19]), Yi !== jI[8] && Iu(Yi, jI[19]);
            const Pi = function(ii, ui) {
              if (null === ii) return null;
              let Ui = "";
              for (let ei = xG(ii, "://") + 3; ei < ii.length && "/" !== ii[ei]; ei++) Ui += ii[ei];
              return NG(Ui, ui)
            }(dU[jI[7]], dU[jI[41]]);
            if (Pi !== jI[8] && Iu(Pi, jI[19]), Uu === jI[2]) return jI[8];
            if (ii[jI[1]] === jI[8] && uu[jI[2]] && !dG(iu[jI[2]]))
              for (let Ui = jI[1]; Ui < mi; Ui++)
                if (uu[Ui] && dG(iu[Ui])) {
                  const ii = iu[Ui];
                  for (let ui = Ui; ui > jI[2]; ui--) VI(iu[ui] = iu[ui - jI[1]], uu[ui] = uu[ui - jI[1]]);
                  VI(iu[jI[2]] = ii, uu[jI[2]] = jI[20]);
                  break
                } if (VI(ii[jI[3]] = jI[2], ii[-jI[128]] = ii[jI[1]] === jI[8] ? jI[2] : mi), ii[-jI[128]] > jI[2] && li !== jI[8] && Gi && !Ri) {
              for (let ui = ii[-jI[128]]; ui > jI[2]; ui--) VI(iu[ui] = iu[ui - jI[1]], uu[ui] = uu[ui - jI[1]]);
              VI(iu[jI[2]] = li, uu[jI[2]] = jI[19], ii[jI[3]] = jI[1], ii[-jI[128]]++)
            }
            if (ii[jI[23]] = jI[2], eu++ % jI[3] === jI[1])
              for (let Ui = jI[1]; Ui < Uu; Ui++) vu(Ui) < vu(ii[jI[23]]) && (ii[jI[23]] = Ui);
            const Di = iu[ii[jI[23]]];
            (uu[ii[jI[23]]] ? mu : Wu)[Di] = Ru++;
            const si = ii[jI[23]] >= ii[jI[3]] && ii[jI[23]] < ii[-jI[128]];
            if (!uu[ii[jI[23]]] || Di === ii[jI[1]] || ii[jI[23]] === jI[2] && !si) return Di === jI[42] ? function(ii) {
              let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof ii) return "t";
              const Ui = gG(ii, 0);
              if (null === Ui || ii.length - Ui.where > 200) return "t";
              let ei = "";
              for (let Ii = Ui.where; Ii < ii.length; Ii++) ei += ii[Ii];
              if (!OG(ei)) return "t";
              let Ri = 2;
              for (let Ii = 0; Ii < ii.length;) {
                const ui = tG(ii, Ii);
                Ri += TG(ii, Ii, ui), Ii += ui
              }
              if (Ri <= ui) return `t ${ii}`;
              const Wi = sG(ii),
                mi = ui - 2 - (ii.length - Wi);
              if (mi < Ui.where) return "t";
              const li = qG(ii, Wi, mi);
              let Gi = "t ";
              for (let Ii = 0; Ii < li; Ii++) Gi += ii[Ii];
              for (let Ii = Wi; Ii < ii.length; Ii++) Gi += ii[Ii];
              return Gi
            }(ri[zu], 62) : Di;
            const qi = (ii[-jI[129]] = ii[jI[1]]) !== jI[8] && ii[-jI[129]] !== void jI[2] ? ii[-jI[129]] : iu[jI[2]];
            return qi !== lu && VI(lu = qi, Gu = (jI[2], Xm[jI[47]])(jI[8])), Gu[Di] ??= (gi = Di, `~${function(ii){return ii.length<2?ii:":"===ii[1]?ii[0]:ii[0]+ii[1]}(qi)}~${gi}`);
            var gi
          }
        };
      let au = ve[jI[109]][jI[130]];
      const Au = () => ju !== ve[jI[109]][jI[130]] ? ju : au;
      let Mu = jI[2],
        bu = jI[3],
        Ju = jI[2],
        wu = jI[2];
      return {
        checks: xu,
        checkEvent: (...ii) => {
          ii[jI[0]] = jI[1];
          try {
            const ui = Ri[ku];
            if (typeof ui === jI[58] + jI[59] && !(ii[jI[2]] instanceof ui) && !(jI[2], Xm.C)(ii[jI[2]])) return ju = ve[jI[109]].NotEvent, jI[2];
            if (ii[jI[2]].isTrusted === jI[19]) return jI[2];
            let Ui = jI[2];
            for (const ei in ii[jI[2]]) Ui++;
            return Ui < jI[10] ? (ju = ve[jI[109]]["FewPropertie" + jI[13]], jI[2]) : Vu()
          } catch {}
          return jI[2]
        },
        checkPadCall: () => {
          try {
            return Vu()
          } catch {
            return jI[2]
          }
        },
        usedProp: Au,
        watchHeld: (...ii) => {
          VI(ii[jI[0]] = jI[3], ii[jI[3]] = jI[12]);
          const ui = qi((() => {
              ii[jI[3]] = ii[jI[1]]()
            })),
            Ui = ii[jI[2]] in Fu ? Fu[ii[jI[2]]] : Fu[ii[jI[2]]] = ou++;
          cu[Ui] = [ii[jI[2]], () => !ui || ii[jI[1]]() !== ii[jI[3]]]
        },
        xS: (...ii) => {
          ii[jI[0]] = jI[2];
          const ui = Ai();
          return ((...ii) => {
            if (VI(ii[jI[0]] = jI[1], ii[jI[16]] = jI[12], ii[jI[3]] = jI[12]), Ui !== jI[8]) {
              const ui = Ti(Ui.AI),
                ei = "v3" === ui ? jI[4] : "v5" === ui ? jI[25] : "v6" === ui ? jI[26] : jI[3];
              ei !== jI[3] && (bu = ei);
              const Ri = Ti(Ui["inbuil" + jI[134] + jI[135]]);
              typeof Ri === jI[122] && Ri >= jI[2] && Ri <= jI[39] && (Ri | jI[2]) === Ri && (Ju = Ri), VI(ii[jI[16]] = Ti(Ui.reflectApplyHit), ii[jI[3]] = Ti(Ui.definerHit))
            }
            const ui = ii[jI[2]] ? jI[81] : "11" === ii[jI[3]] ? jI[39] : "13" === ii[jI[3]] ? jI[131] : ii[jI[16]] !== jI[12] && ii[jI[16]] !== jI[8] ? jI[3] : "10" === ii[jI[3]] ? jI[10] : "12" === ii[jI[3]] ? jI[87] : jI[2];
            ui !== jI[2] && (wu = ui)
          })(ui), Mu++ % 10 === jI[2] && (ru(), OI((() => !sI(Ri[Wi][jI[123]][jI[123]](), vi))) && (au = au === ve[jI[109]][jI[132]] ? ve[jI[109]][jI[132]] : ve[jI[109]].Fr), OI((() => !sI(Ri[Wi][jI[123]](), vi))) && (au = ve[jI[109]][jI[132]])), {
            flags: ui ? ve[jI[110]].Butto : jI[2],
            values: [
              [ve[jI[133]].PhysicsVersion, bu],
              [ve[jI[133]]["Inbuil" + jI[134] + jI[135]], Ju],
              [ve[jI[133]]["AltCom" + jI[136]], wu],
              [ve[jI[133]]["ProbeUsedPro" + jI[126]], Au()]
            ]
          }
        }
      }
    };
    const HI = "[bloxd-wasm-client]";
    (0, ee.A)(Gl.E), (0, gU.L)(ee.o);
    const EI = "bloxdWasmDownloadFailed",
      fI = qe.b,
      NI = "boot",
      yI = "playSources",
      KI = "wasmBuild",
      cI = "bloxd-wasm-playable-legacy",
      oI = 1048576,
      FI = 8 * oI,
      xI = 1006,
      aI = 1e3,
      AI = "You lost connection to the server.",
      MI = "general:lostConnection",
      bI = 1048576,
      JI = 5e3,
      wI = 100,
      BI = [2e3, 1e4, 3e4],
      pI = 3e4,
      LI = 1500;
    let CI = null,
      iv = null,
      uv = !1,
      Uv = !1,
      ev = !1,
      Rv = null,
      Wv = null,
      mv = null,
      lv = null,
      Gv = null,
      Iv = null,
      vv = null;
    const Sv = new class {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ii, this.soundOn = ui, this.now = Ui, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ii) {
        var ui;
        this.stopped || (null === (ui = this.player) || void 0 === ui || ui.preload(ii))
      }
      endSession() {
        var ii, ui;
        null === (ii = this.player) || void 0 === ii || ii.liftMuffle(), null === (ui = this.player) || void 0 === ui || ui.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ii;
        null === (ii = this.player) || void 0 === ii || ii.freeSoundsAfterGame()
      }
      load(ii) {
        if (null !== this.player || this.stopped) return;
        this.player = ii, ii.setMaster(this.master, this.soundOn);
        const ui = this.now(),
          Ui = this.local;
        this.local = [];
        for (const Ri of Ui)
          if (!(Ri.stopped || !Ri.loop && ui - Ri.at >= 300)) try {
            this.start(Ri, ii, ui)
          } catch (ei) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", ei)
          }
      }
      start(ii, ui, Ui) {
        const {
          name: ei,
          pos: Ri,
          ear: Wi,
          maxHearDist: mi,
          refDistance: li,
          loop: Gi,
          fade: Ii
        } = ii, vi = ui.playGame(ei, me(ii, Ui), Ri, Wi, mi, li, Gi);
        if (ii.sound = vi, 1 !== ii.rate && vi.rate(ii.rate), null !== ii.panner && vi.setPannerAttr(ii.panner), null !== ii.moved && vi.setPosition(ii.moved), null !== ii.muffle && vi.setMuffle(ii.muffle), null !== Ii && Ui - Ii.at < Ii.ms) {
          const ui = We(this.master);
          ui > 0 ? vi.fade(0, ii.volume * ui, Ii.at + Ii.ms - Ui) : vi.setRelativeVolume(ii.volume)
        }
      }
      onAudioEvent(ii, ui, Ui, ei) {
        var Ri, Wi;
        return null === (Ri = null === (Wi = this.player) || void 0 === Wi ? void 0 : Wi.onAudioEvent(ii, ui, Ui, ei)) || void 0 === Ri || Ri
      }
      applyListener(ii) {
        var ui;
        null === (ui = this.player) || void 0 === ui || ui.applyListener(ii)
      }
      playGame(ii, ui, Ui, ei, Ri, Wi, mi) {
        if (this.stopped) return Re.b;
        if (this.player) return this.player.playGame(ii, ui, Ui, ei, Ri, Wi, mi);
        const li = this.now();
        this.local = this.local.filter((ii => !ii.stopped && (ii.loop || li - ii.at < 300)));
        const Gi = {
          name: ii,
          volume: We(ui),
          fade: null,
          pos: Ui && [Ui[0], Ui[1], Ui[2]],
          ear: ei && [ei[0], ei[1], ei[2]],
          maxHearDist: Ri,
          refDistance: Wi,
          loop: mi,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: li,
          stopped: !1,
          sound: null
        };
        this.local.push(Gi);
        const Ii = {
          stop: () => {
            var ii;
            return Gi.stopped = !0, null === (ii = Gi.sound) || void 0 === ii || ii.stop(), Ii
          },
          fade: (ii, ui, Ui) => {
            if (Gi.sound) return Gi.sound.fade(ii, ui, Ui), Ii;
            const ei = We(this.master),
              Ri = We(ei > 0 ? ui / ei : ui > 0 ? Gi.volume : 0),
              Wi = this.now(),
              mi = me(Gi, Wi);
            return Gi.volume = Ri, Gi.fade = Ui > 0 && mi !== Ri ? {
              from: mi,
              at: Wi,
              ms: Ui
            } : null, Ii
          },
          rate: ii => (Gi.sound ? Gi.sound.rate(ii) : Gi.rate = ii, Ii),
          getVolume: () => Gi.sound ? Gi.sound.getVolume() : Gi.volume * We(this.master),
          getRelativeVolume: () => Gi.sound ? Gi.sound.getRelativeVolume() : Gi.volume,
          setRelativeVolume: ii => (Gi.sound ? Gi.sound.setRelativeVolume(ii) : (Gi.volume = We(ii), Gi.fade = null), Ii),
          setPannerAttr: ii => (Gi.sound ? Gi.sound.setPannerAttr(ii) : Gi.panner = {
            ...ii
          }, Ii),
          setPosition: ii => (Gi.sound ? Gi.sound.setPosition(ii) : Gi.moved = [ii[0], ii[1], ii[2]], Ii),
          setMuffle: ii => (Gi.sound ? Gi.sound.setMuffle(ii) : Gi.muffle = ii, Ii)
        };
        return Ii
      }
      setMaster(ii, ui) {
        var Ui;
        this.master = ii, this.soundOn = ui, null === (Ui = this.player) || void 0 === Ui || Ui.setMaster(ii, ui)
      }
      stop() {
        var ii;
        this.stopped = !0, null === (ii = this.player) || void 0 === ii || ii.stopAll();
        for (const ui of this.local) ui.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, sU.b)(), !0);
    let Pv = {
        wasm: "unknown",
        client: String(bu.b)
      },
      Dv = null,
      Zv = !1,
      Xv = () => {};

    function Qv() {
      return new Promise((ii => {
        Xv = ui => {
          Zv = !0, ii(ui)
        }
      }))
    }
    let zv = Qv(),
      Yv = () => {};
    const dv = new Promise((ii => {
      Yv = ii
    }));
    let sv, Ov = null,
      tv = null,
      Tv = null,
      qv = null;
    const hv = function(ii) {
      let {
        load: ui,
        coreReady: Ui,
        prestartWorldgen: ei,
        markLoaded: Ri
      } = ii;
      const Wi = new Set,
        mi = function(ii, Ui) {
          let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return ui(ii).then((() => {
            ei() && Ri({
              atMs: performance.now(),
              by: Ui
            })
          }))
        };
      return {
        ahead: (ii, ui) => {
          const Ri = mi(ii, "ahead", ui);
          Wi.add(Ri), Ri.catch((() => {})).finally((() => {
            Wi.delete(Ri)
          })), Ui().then((Ui => {
            null !== Ui && ui() && ei(ii)
          }))
        },
        forJoin: ii => {
          const ui = mi(ii, "join");
          return 0 === Wi.size ? ui : ui.catch((() => mi(ii, "join")))
        }
      }
    }({
      load: ii => (0, Uu.n)(Sv, ii),
      coreReady: () => zv,
      prestartWorldgen: gv,
      markLoaded: Xi.r
    });

    function gv(ii) {
      var ui;
      (function(ii) {
        const ui = (0, de.Lb)(ii);
        return "greenville" === ui ? !(0, de.Fb)(ii) : "classic" !== ui ? IG.has(ui) : !(0, Ju.j)(ii) && !vG.has((0, de.Fb)(ii))
      })(ii) && (null === (ui = Tv) || void 0 === ui || ui.prestart())
    }
    let rv = null,
      kv = null,
      jv = null,
      nv = null,
      Vv = null,
      Hv = null,
      Ev = null,
      fv = null,
      Nv = null,
      yv = null,
      Kv = null,
      cv = null,
      ov = null,
      Fv = null,
      xv = null,
      av = !1,
      Av = null,
      Mv = null;
    async function bv() {
      const ii = Mv;
      if (null !== ii) try {
        var ui, Ui;
        await ii.ensure(null !== (ui = null === (Ui = Av) || void 0 === Ui ? void 0 : Ui.joinedGlLook()) && void 0 !== ui ? ui : "classic")
      } catch (ei) {
        throw new Uu.e(ei)
      }
    }
    const Jv = new Set,
      wv = new Set;

    function Bv(ii) {
      if (!Jv.has(ii)) {
        Jv.add(ii);
        for (const Ui of wv) try {
          Ui(ii)
        } catch (ui) {
          console.error(`${HI} a startup listener threw`, ui)
        }
      }
    }

    function pv(ii) {
      av = !0, ii.isStopped || Bv("texturesIn")
    }
    let Lv = 1,
      Cv = -1 / 0;
    const iS = 1 << 25;
    let uS = -1 / 0,
      US = -1 / 0,
      eS = -1 / 0,
      RS = -1 / 0,
      WS = null,
      mS = !1,
      lS = null,
      GS = !1,
      IS = !1,
      vS = 0,
      SS = 0,
      PS = null,
      DS = !1;
    const ZS = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let XS = 0,
      QS = 0,
      zS = null,
      YS = null,
      dS = null,
      sS = null;
    const OS = new WeakMap;
    let tS = null,
      TS = null,
      qS = !1,
      hS = null,
      gS = null,
      rS = null,
      kS = () => {},
      jS = null,
      nS = null,
      VS = null,
      HS = 0;
    const ES = new Set;
    let fS = 0,
      NS = 0,
      yS = 0,
      KS = null,
      cS = null,
      oS = null,
      FS = null,
      xS = -1 / 0,
      aS = -1 / 0,
      AS = null;
    const MS = new Set;
    let bS = !1,
      JS = null;
    const wS = new Map,
      BS = new Set;
    let pS = !1,
      LS = null;
    const CS = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      iP = new class {
        constructor(ii) {
          this.jS = ii, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(ii, ui) {
          var Ui;
          this.joinedAtMs = ii, this.packSinceMs = ui ? null !== (Ui = this.packSinceMs) && void 0 !== Ui ? Ui : ii : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(ii) {
          this.lostAtMs = ii, this.marksPassed = He.length
        }
        read(ii, ui, Ui, ei, Ri) {
          if (null !== this.lostAtMs) {
            if (null === ei || ei <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (ii <= 0) return null;
          if (this.last = {
              bytes: ii,
              atMs: Ui,
              sunShadows: ui
            }, this.peakBytes = Math.max(this.peakBytes, ii), null === this.joinedAtMs || null === ei || Ui - ei > 5e3) return null;
          const Wi = ye(Ne(this.joinedAtMs, Ui));
          if (Wi <= this.marksPassed) return null;
          this.marksPassed = Wi;
          const mi = Ri();
          return null !== mi && function(ii, ui) {
            let {
              backend: Ui,
              device: ei
            } = ii;
            return "not_ios" !== ei && ui < 1 / ("rust_webgpu" === Ui ? Ee : fe)
          }(mi, this.jS) ? {
            mib: oe(ii),
            state: this.state(mi, Ui, ce)
          } : null
        }
        lossContext(ii, ui) {
          const {
            last: Ui
          } = this;
          return {
            lossMemory: null === Ui ? "none" : `${oe(Ui.bytes)}:${oe(this.peakBytes)}:${Math.max(0,Math.round(ui-Ui.atMs))}`,
            ...null === ii ? {} : {
              lossPlay: this.state(ii, ui)
            }
          }
        }
        state(ii, ui) {
          var Ui, ei;
          let {
            backend: Ri,
            device: Wi,
            reach: mi,
            pixelN: li,
            pixels: Gi,
            samples: Ii
          } = ii, vi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ke;
          const Si = ii => null === ii ? "none" : String(Math.min(zi.cb, vi(Ne(ii, ui)))),
            Pi = null === mi ? "pack_off" : "pack_on",
            Di = null !== (Ui = null === (ei = this.last) || void 0 === ei ? void 0 : ei.sunShadows) && void 0 !== Ui ? Ui : null,
            Zi = null === Di ? "sun_na" : Di ? "sun_on" : "sun_off";
          return `${Ri}:${Pi}:${[(0,Ve.k)(mi),Zi,Wi,Math.min(99,(0,je.v)(li)),Math.min(99.9,Gi/1e6).toFixed(1),Ii,Si(this.joinedAtMs),Si(null===mi?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let uP = null,
      UP = null,
      eP = !1,
      RP = ii => (ii[0] !== Hl.b.Board && ii[0] !== Hl.b.Leaderboard || (eP = !0), [0, 0]),
      WP = () => {},
      mP = () => {},
      lP = null,
      GP = null;
    const IP = new class {
      constructor(ii) {
        this.reached = ii, this.next = 1
      }
      observe(ii) {
        if (!(ii < this.next)) {
          for (; this.next <= ii;) this.next *= 2;
          this.reached(ii)
        }
      }
    }((ii => {
      console.warn(`${HI} chunk cancels from the server this session: ${ii}`)
    }));
    let vP = 1,
      SP = null,
      PP = null,
      DP = null,
      ZP = null,
      XP = null,
      QP = null,
      zP = null,
      YP = null,
      dP = null,
      sP = !1,
      OP = !1,
      tP = 0;
    const TP = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(ii, ui) {
        let {
          activated: Ui,
          joining: ei,
          joined: Ri
        } = ui;
        if (null !== Ui && Ui !== this.join && (this.join = Ui, this.marked = 0), null === this.join || (null === ei ? !Ri : ei !== this.join)) return 0;
        const Wi = ii & yR & ~this.marked;
        return this.marked |= Wi, Wi
      }
    };
    let qP = null,
      hP = !1,
      gP = null,
      rP = null,
      kP = null;
    const jP = new fR.c(new xe.d),
      nP = new NR.e(new xe.d, {
        request: ii => requestAnimationFrame(ii),
        cancel: ii => {
          cancelAnimationFrame(ii)
        }
      }, (() => {
        HP && (document.removeEventListener("visibilitychange", eX), window.removeEventListener("pagehide", RX))
      }));
    let VP = !1,
      HP = !1,
      EP = "",
      fP = null;
    const NP = new class {
      constructor(ii) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ii
      }
      get watching() {
        return null !== this.game
      }
      joined(ii) {
        this.firstSeen ? ii !== this.game && (this.game = null) : null !== ii && (this.firstSeen = !0, this.game = ii)
      }
      frame(ii, ui) {
        const Ui = this.game;
        return null === Ui ? null : ii === Ui ? (this.game = null, null) : function(ii) {
          const ui = Se.kb.PlayerBound | Se.mb.PlayerChunk;
          return (ii & ui) === ui
        }(ui) ? (this.game = null, Ui) : null
      }
    }(KR.h);
    let yP = null,
      KP = !1,
      cP = !1;
    const oP = new class {
        constructor(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BU.j;
          this.dS = ii, this.hidden = ui, this.countdown = null, this.stuckJoins = 0, this.IS = null, this.restoringShown = !1, this.published = null
        }
        join(ii) {
          this.end(), this.countdown = new BU.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !ii()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var ii;
          null === (ii = this.countdown) || void 0 === ii || ii.stop(), this.countdown = null, this.show(null)
        }
        restoring(ii) {
          this.restoringShown = ii, this.show(this.IS)
        }
        show(ii) {
          this.IS = ii;
          const ui = this.restoringShown ? null : ii;
          ui !== this.published && (this.published = ui, this.dS(ui))
        }
      }((ii => {
        Gi.h.dS(Xi.f, ii)
      })),
      FP = new class {
        constructor(ii) {
          this.dS = ii, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(ii, ui) {
          this.watched.has(ii) || (this.watched.add(ii), ii.addEventListener("webglcontextlost", (() => {
            ui() && this.deviceLost()
          })), ii.addEventListener("webglcontextrestored", (() => {
            ui() && (this.lossPending = !1)
          })))
        }
        frame(ii, ui, Ui) {
          (0, rU.d)(ii) && (this.lossPending = !1);
          const ei = Ui - this.lastFrameMs;
          this.lastFrameMs = Ui, this.lossPending && ui && (0, rU.k)(ii) ? (null === this.undrawnSinceMs || ei > 1e3) && (this.undrawnSinceMs = Ui) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Ui - this.undrawnSinceMs >= 2e3)
        }
        hold(ii) {
          this.held = ii, this.show(ii || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(ii) {
          ii !== this.shown && (this.shown = ii, this.dS(ii))
        }
      }((ii => {
        Gi.h.dS(Xi.n, ii), oP.restoring(ii)
      })),
      xP = new class {
        constructor(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = ii, this.now = ui, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ii, ui) {
          this.watched.has(ii) || (this.watched.add(ii), ii.addEventListener("webglcontextlost", (() => {
            ui() && this.contextLost()
          })), ii.addEventListener("webglcontextrestored", (() => {
            ui() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ii, ui) {
          (0, rU.k)(ii) && ui && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ii) {
          const ui = this.lastRestore;
          return null !== ui && ii - ui.atMs < 3e4 ? ui : null
        }
        contextRestored() {
          const ii = this.take();
          if (null === ii) this.lastRestore = null;
          else {
            var ui, Ui;
            const ei = this.unheldRestore(ii.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (ui = null === ei || void 0 === ei ? void 0 : ei.firstLostAtMs) && void 0 !== ui ? ui : ii.lostAtMs,
              asked: null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.asked) && void 0 !== Ui && Ui || ii.asked
            };
            const Ri = ii.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${Ri}_${ii.delay}`, `WebGL2 context restored (${Ri}, wasm${(0,nU.i)()})`)
          }
        }
        gaveUp() {
          const ii = this.take();
          if (null !== ii) {
            var ui;
            const Ui = this.unheldRestore(ii.lostAtMs),
              ei = null === Ui ? ii.delay : (0, jU.h)(this.now() - Ui.firstLostAtMs),
              Ri = ii.asked || null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.asked) && void 0 !== ui && ui ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${Ri}_${ei}`, `WebGL2 context not restored: rejoining (wasm${(0,nU.i)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const ii = this.lostAtMs;
          return null === ii ? null : (this.lostAtMs = null, {
            lostAtMs: ii,
            delay: (0, jU.h)(this.now() - ii),
            asked: this.asked
          })
        }
      }(SR.reportRenderRecovery),
      aP = new class {
        constructor(ii) {
          var ui, Ui, ei, Ri;
          this.deps = ii, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (ui = ii.storage) && void 0 !== ui ? ui : Mi.l, this.now = null !== (Ui = ii.now) && void 0 !== Ui ? Ui : performance.now.bind(performance), this.wallNow = null !== (ei = ii.wallNow) && void 0 !== ei ? ei : Date.now, this.setTimer = null !== (Ri = ii.setTimer) && void 0 !== Ri ? Ri : (ii, ui) => {
            setTimeout(ii, ui)
          }
        }
        watch(ii, ui) {
          this.watched.has(ii) || (this.watched.add(ii), ii.addEventListener("webglcontextlost", (() => {
            ui() && this.lost()
          })), ii.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const ii = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = ii, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = ii, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const ii = this.now(),
            ui = ++this.generation;
          this.setTimer((() => {
            ui === this.generation && this.end("restored", ii)
          }), 3e4)
        }
        reload(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (ui ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ii();
          this.heldReload = ii, this.deps.hold(!0);
          const Ui = ++this.generation,
            ei = () => this.lastLostAtMs + TU.b + 5e3,
            Ri = () => {
              this.setTimer(Wi, Math.max(0, Math.min(5e3, ei() - this.now())))
            },
            Wi = () => {
              Ui === this.generation && (this.deps.probe() ? this.release("cleared_reload", ii) : this.now() >= ei() ? this.release("gave_up", ii) : Ri())
            };
          Ri()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const ui = (0, NU.e)(this.storage);
          null !== ui && this.writeMarker(ii ? {
            lostAt: ui.lostAt
          } : {
            ...ui,
            leftAt: this.wallNow()
          })
        }
        release(ii, ui) {
          this.end(ii), ui()
        }
        end(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Ui = this.firstLostAtMs;
          if (this.clear(), null !== Ui) {
            const {
              code: ei,
              message: Ri
            } = (0, NU.k)(ii, ui - Ui);
            this.deps.report(ei, Ri)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(NU.d)
        }
        writeMarker(ii) {
          this.storage.setItem(NU.d, ii)
        }
      }({
        report: SR.reportRenderRecovery,
        probe: () => yU("rust_webgl1" === (0, Gl.E)()),
        hold: ii => {
          FP.hold(ii)
        }
      });
    let AP = !1,
      MP = !0,
      bP = null,
      JP = null,
      wP = 0,
      BP = !1,
      pP = !1,
      LP = null,
      CP = null,
      iD = null,
      uD = !1,
      UD = null,
      eD = 0;

    function RD() {
      if (null === SP) return null;
      const {
        canvas: ii,
        element: ui,
        backend: Ui
      } = SP, ei = {
        canvas: ui,
        renderer: Ue.b[Ui]
      };
      return ii === ui ? ei : {
        ...ei,
        contextEvents: ii,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ii
      }
    }

    function WD() {
      return mv ??= Promise.all([Ui.e(224), Ui.e(105), Ui.e(121), Ui.e(303), Ui.e(288), Ui.e(206), Ui.e(123), Ui.e(311), Ui.e(307), Ui.e(112), Ui.e(287), Ui.e(59), Ui.e(203), Ui.e(346), Ui.e(306), Ui.e(84)]).then((() => Ui(54698))).then((ii => (Wv = ii, Object.assign(globalThis, {
        bloxdPreviewPage: ii.pagePreviews()
      }), ii)), (ii => {
        throw mv = null, ii
      })), mv
    }

    function mD() {
      return Rv ??= Ui.e(82).then((() => Ui(55508))).catch((ii => {
        throw Rv = null, new Uu.e(ii)
      })), Rv
    }
    class lD {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ii) {
        return null !== this.host ? ii(this.host) : WD().then((ui => (this.host ??= new ui.WasmPreviewHost(ui.pagePreviews()), ii(this.host))))
      }
      openMob(ii) {
        return this.open((ui => ui.openMob(ii)))
      }
      openPet(ii) {
        return this.open((ui => ui.openPet(ii)))
      }
      openMobLineup(ii) {
        return this.open((ui => ui.openMobLineup(ii)))
      }
      openCharacter(ii, ui) {
        return this.open((Ui => Ui.openCharacter(ii, ui)))
      }
    }

    function GD() {
      ev || (ev = !0, pm.e.setHost(new lD), (0, XR.i)(), Am.e.setFollower(qZ), Object.assign(globalThis, {
        bloxdPreviews: pm.e
      }))
    }

    function ID() {
      WD().then((ii => {
        ii.pagePreviews().prefetch()
      }), (() => {}))
    }

    function vD() {
      let ii = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Uv) return;
      Uv = !0, AP = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), MP = !AP, console.info(`${HI} starting`), AP && !(0, ae.g)(window.location.pathname) || uX(), uv || (uv = !0, (0, Xi.qb)(new CU(yD, MD, RD)), (0, Di.n)(new ie), (0, Xi.nb)(new ue((() => performance.now() - Cv))), (0, Xi.ib)()), AP && Gi.h.subscribe("appManagerUpdated|gameState", ND), GD(), (0, SR.setCrashScreen)(sX), (0, Hm.n)(), (0, dU.m)();
      let ui = null;
      try {
        ui = kI("rcau7sdovx", (() => {
          var ii, ui;
          return null !== (ii = null === (ui = Ov) || void 0 === ui ? void 0 : ui.ws) && void 0 !== ii ? ii : null
        }), ii, "tpzdgxcoul")
      } catch (ei) {
        console.error(`${HI} probes`, ei)
      }
      const Ui = function() {
        const ii = (0, Pm.m)(),
          ui = (0, Pm.f)();
        let Ui = !1;
        return ei => {
          ii && !Ui && (Ui = !0, (0, SR.reportStaleBuildReload)(ii, ui, ei))
        }
      }();
      gZ(), AP || function() {
        const ii = function(ii) {
          var ui;
          const Ui = new URLSearchParams(ii),
            ei = Ui.get("game");
          return ei ? {
            game: ei,
            lobby: null !== (ui = Ui.get("lobby")) && void 0 !== ui ? ui : null
          } : null
        }(window.location.search);
        if (ii) return (0, Ju.j)(ii.game) && gZ().request(), void ZD(ii.game, ii.lobby);
        const ui = new URLSearchParams(window.location.search).get("ws");
        if (!ui) return;
        zv.then((ii => {
          ii && async function(ii, ui) {
            try {
              await (0, Uu.l)(ii), hS = pD(new WebSocket(ui)), null !== hS && Mm.c.setGame(null), PD()
            } catch (ei) {
              console.error(`${HI} ?ws=${ui} did not attach`, ei)
            }
          }(ii, ui)
        }))
      }(), LP = ui, SD(ui, Ui)
    }

    function SD(ii, ui) {
      (async function(ii) {
        var ui, ei, Ri, Wi, mi, li;
        eD > 0 && (ni = eD, Vi = performance.now(), Ti = null, qi = null, ri = "previews", ki = null, ji = !1, (0, SR.setCrashCoreRecycles)(eD));
        if ("undefined" === typeof WebAssembly) return PZ("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Ii = (0, Gl.Z)();
        let vi = await (0, Gl.Q)();
        if (ZZ(vi) && (0, mU.c)(XZ, Date.now(), mU.b)) {
          const ii = QZ(vi, Ii),
            ui = await async function(ii) {
              let {
                decline: ui,
                detail: Ui,
                details: ei
              } = ii;
              console.warn(`${HI} ${Ui}: waiting for a WebGL context`);
              const Ri = performance.now(),
                Wi = await Pl({
                  sleep: (ii, ui) => (0, QU.c)(ii, ui).catch((() => {})),
                  repick: async () => {
                    const ii = await (0, Gl.ab)();
                    return ZZ(ii) ? null : {
                      wD: ii
                    }
                  },
                  showScreen: (ii, Ui) => {
                    const ei = (0, yu.m)("blockedAfterLoss" === ui ? "graphicsLost" : "noContext", (0, Dl.b)(), Ui);
                    return (0, SR.reportNoGraphicsScreen)(ei, "waiting"), Au({
                      ...ei,
                      cancel: AP ? ei.cancel : null
                    }, ii)
                  }
                }),
                mi = String(Math.round(performance.now() - Ri));
              if (null === Wi.picked) {
                const ii = Wi.gaveUp ? "waited" : "left";
                return (0, SR.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Wi.tries,
                  detail: `${Ui}; ${ii}`,
                  details: {
                    ...ei,
                    waitedMs: mi
                  }
                }), Wi.gaveUp ? {
                  gaveUp: !0
                } : ((0, Tu.e)("/"), null)
              }
              const {
                wD: li
              } = Wi.picked;
              if (!(0, qe.G)(li)) {
                var Gi;
                const ii = null !== (Gi = null === li || void 0 === li ? void 0 : li.backend) && void 0 !== Gi ? Gi : "none";
                (0, SR.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Wi.tries,
                  detail: Ui,
                  details: {
                    ...ei,
                    backend: ii,
                    waitedMs: mi
                  }
                }), null !== li && (0, Gl.V)(li.backend)
              }
              return Wi.picked
            }(ii);
          if (null === ui) return null;
          if ("gaveUp" in ui) return (0, SR.setCrashBackend)("unsupported"), PZ("browser", ii.decline, ii.detail, {
            ...ii.details,
            afterWait: "true"
          }, !0), null;
          vi = ui.wD
        }
        const Si = await async function(ii, ui) {
          const Ui = (0, qe.G)(ii) ? QZ(ii, ui) : null;
          if (null === Ui || void 0 === Ui || !Ui.retries) return ii;
          console.warn(`${HI} ${Ui.detail}: picking again in ${DZ} ms`), await new Promise((ii => {
            setTimeout(ii, DZ)
          }));
          const ei = await (0, Gl.ab)();
          if (!(0, qe.G)(ei)) {
            var Ri;
            (0, SR.reportNoBackendRetry)("reprobed", Ui.decline, Ui.detail, {
              ...Ui.details,
              backend: null !== (Ri = null === ei || void 0 === ei ? void 0 : ei.backend) && void 0 !== Ri ? Ri : "none"
            }), null !== ei && (0, Gl.V)(ei.backend)
          }
          return ei
        }(vi, Ii);
        if ((0, SR.setCrashBackend)((0, qe.G)(Si) ? "unsupported" : null !== (ui = null === Si || void 0 === Si ? void 0 : Si.backend) && void 0 !== ui ? ui : "none"), (0, qe.G)(Si)) return function(ii) {
          let {
            decline: ui,
            detail: Ui,
            details: ei,
            retries: Ri
          } = ii;
          if (Ri && (0, WU.m)()) return (0, SR.reportNoBackendRetry)("reload", ui, Ui, ei), void dZ(`${Ui}, again after ${DZ} ms`);
          PZ("browser", ui, Ui, Ri ? {
            ...ei,
            afterReload: String(WU.v)
          } : ei)
        }(QZ(Si, Ii)), null;
        if ((0, DW.q)("render")) try {
          const {
            startRenderDebug: ii
          } = await Promise.all([Ui.e(105), Ui.e(66)]).then((() => Ui(7835)));
          ii(Si)
        } catch (Fu) {
          console.warn("The render debug topic didn't load", Fu)
        }
        if ((0, DW.q)("renderlite")) try {
          const {
            startRenderLite: ii
          } = await Promise.all([Ui.e(344), Ui.e(67)]).then((() => Ui(55517)));
          ZP = ii(Si)
        } catch (Fu) {
          console.warn("The renderlite debug topic didn't load", Fu)
        }
        if ((0, DW.q)("stall")) try {
          const {
            startStallDebug: ii
          } = await Ui.e(76).then((() => Ui(55529)));
          XP = ii()
        } catch (Fu) {
          console.warn("The stall debug topic didn't load", Fu)
        }
        if ((0, DW.q)("spawn")) try {
          const {
            SpawnDebug: ii
          } = await Ui.e(75).then((() => Ui(55538)));
          QP = new ii({
            position: ii => {
              const ui = (0, Uu.k)();
              return !(null === ui || void 0 === ui || !ui.isCoreRunning) && ui.api.readPosition(ui.api.localId, ii)
            },
            chunkLoaded: (ii, ui, Ui) => {
              var ei, Ri;
              return null !== (ei = null === (Ri = (0, Uu.k)()) || void 0 === Ri ? void 0 : Ri.chunks.isLoaded(ii, ui, Ui)) && void 0 !== ei && ei
            }
          })
        } catch (Fu) {
          console.warn("The spawn debug topic didn't load", Fu)
        }
        if ((0, DW.q)("playercount")) try {
          const {
            startPlayerCountDebug: ii
          } = await Promise.all([Ui.e(345), Ui.e(65)]).then((() => Ui(55540)));
          ii()
        } catch (Fu) {
          console.warn("The playercount debug topic didn't load", Fu)
        }
        if ((0, DW.q)("renderprobe")) try {
          const {
            startRenderProbe: ii
          } = await Ui.e(68).then((() => Ui(55542)));
          ii(Si)
        } catch (Fu) {
          console.warn("The renderprobe debug topic didn't load", Fu)
        }
        if ("webgl" === (null === Si || void 0 === Si ? void 0 : Si.backend) && AP && "address" !== WU.r.reason) {
          const ii = (0, Gm.d)(Si);
          null !== ii && (0, lU.i)(ii)
        }
        const Pi = null !== (ei = null === Si || void 0 === Si ? void 0 : Si.backend) && void 0 !== ei ? ei : null;
        CS.adapter = null !== (Ri = null === Si || void 0 === Si ? void 0 : Si.adapter) && void 0 !== Ri ? Ri : null, CS.boundAtMs = null, WS = null, CS.indirectHangs = null, CS.restoresSkipped = null;
        const Di = !(0, qe.Ob)();
        uP = ii => {
          KZ(ii, ve.wd.WEBGPU, EU.c.losses, ve.wd.LOST, Di, Pi)
        }, null === Si || (0, qe.S)(Si.reason) || console.info(`${HI} drawing with ${Si.backend}: ${Si.reason}`);
        const Zi = (0, Gl.C)();
        Ei("previews"), Yv(!0), (0, Uu.r)((ii => {
          try {
            null !== Pi && (lP = ii.startSkyFeed, tZ(), function(ii) {
              var ui, Ui;
              RP = ii.rasterText, rS = ii.setTextLocalPlayer, kS = ii.reloadTextImages, ii.setTextLocalPlayer(null !== (ui = null === (Ui = gS) || void 0 === Ui ? void 0 : Ui.info.playerDbId) && void 0 !== ui ? ui : null), WP = ii.drainTextRerasters, mP = ii.loadTextIcons, ii.warmText((() => sP)), ii.textChanged(eP), sP && setTimeout(mP, 0)
            }(ii), GP = ii.startShellAnalytics, HZ())
          } finally {
            pP || (zP = ii.followMenuPrefs({
              setSoundPrefs: JD,
              setEnvPrefs: wD,
              setUiPrefs: bD,
              setLookPrefs: BD
            }), YP = ii.watchTouchWalkKeys(Uu.k))
          }
        })), (0, Uu.m)(Sv).catch((ii => {
          console.warn(`${HI} the game code did not load: a join asks again`, ii)
        }));
        const Qi = (0, Gl.q)(Si);
        Qi.catch((() => {}));
        const zi = "webgl" === Pi ? (0, gl.l)() : null;
        null !== zi && (0, gl.e)(zi).catch((ii => {
          console.warn(`${HI} WebGL2's ${zi} look did not download: a join asks again`, ii)
        }));
        let Yi, di;
        const si = (0, qR.b)();
        "loading" === (0, Bu.u)() && (Ni(), Ei("load"));
        try {
          const ii = null === Pi ? null : await (await WD()).pagePreviews().beginSession();
          Yi = function(ii) {
              const ui = null !== ii && void 0 !== ii ? ii : document.createElement("canvas");
              ui.id = "wasm-game-canvas", (0, dl.o)();
              const Ui = (0, LU.f)(),
                ei = (0, LU.j)(Ui);
              ui.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, je.c)(ui, ei), (0, LU.b)(ui, Ui), ui.width = ei.bufferWidth, ui.height = ei.bufferHeight;
              const Ri = document.createElement("div");
              return Ri.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Ri.append(ui), KD(Ri, MP), bP = Ri, document.body.append(Ri), ui
            }(ii), di = qW(Yi, si, "webgl" === Pi, null === ii && null === (0, Gl.M)()), JP = {
              surface: di,
              backend: Pi
            }, xP.watch(di, ZX), aP.watch(di, ZX),
            function(ii) {
              if (gX.has(ii)) return;
              gX.add(ii), ii.addEventListener("webglcontextlost", (() => {
                var ui;
                if (!qX(ii)) return;
                const Ui = null !== sS && IX(),
                  ei = null === (ui = window.bloxdRenderDebug) || void 0 === ui ? void 0 : ui.vaos;
                setTimeout((() => {
                  var ii, ui, Ri, Wi, mi;
                  null === (ii = ZP) || void 0 === ii || ii.glContextLost(Ui, ei, null !== (ui = null !== (Ri = !1 === (null === (Wi = lv) || void 0 === Wi ? void 0 : Wi.isStopped) ? lv.addDistanceInUse() : null) && void 0 !== Ri ? Ri : null === (mi = TX()) || void 0 === mi ? void 0 : mi.horizontal) && void 0 !== ui ? ui : null)
                }), 0)
              }))
            }(di), di.addEventListener("webglcontextrestored", hX);
          const ui = di;
          FP.watch(di, (() => qX(ui)))
        } catch (xu) {
          return ci("fetch"), await AX({
            site: KI,
            error: xu
          }, (() => {
            (0, SR.showUnsupported)((0, yu.u)("fetch"), GG.g.fetch, `the previews did not load: ${String(xu)}`)
          })), null
        }
        let Oi;
        Ni(), Ei("loading" === (0, Bu.u)() ? "load" : "build");
        try {
          Oi = await Qi
        } catch (xu) {
          return ci("fetch"), await AX({
            site: KI,
            error: xu
          }, (() => {
            (0, SR.showUnsupported)((0, yu.u)("fetch"), GG.g.fetch, `the ${null!==Pi&&void 0!==Pi?Pi:"client"} build did not load: ${String(xu)}`)
          })), null
        }
        const ti = (0, Gl.k)(),
          gi = !ti && !0 !== Mi.l.getItem(EI),
          Hi = !ti && "loading" === (0, Bu.u)();
        Ei("load"), await (0, Il.e)(Oi, {
          reloadFailedDownload: gi
        }), Hi && !(0, Bu.P)() && await (0, Il.e)(Oi, {
          reloadFailedDownload: gi
        });
        let yi = !1,
          Ki = !1;
        const oi = (0, Bu.m)();
        if (!(0, Bu.P)() && ("compile" === oi || "instantiate" === oi) && (0, Bu.K)()) {
          const ii = (0, Bu.d)();
          console.warn(`${HI} the wasm client did not ${oi} here (${ii}): loading it again`);
          const ui = await async function(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vl,
              Ui = !1,
              ei = 0;
            for (const Ri of ui) {
              if (!ii.retryable()) break;
              if (ii.outOfMemory() && (Ui = !0, "spent" === ii.stepDownMemory())) return {
                recovered: !1,
                tries: ei,
                outOfMemory: Ui,
                spent: !0
              };
              if (await ii.sleep(Ri), ei++, await ii.retry()) return {
                recovered: !0,
                tries: ei,
                outOfMemory: Ui,
                spent: !1
              }
            }
            return Ui ||= ii.outOfMemory(), {
              recovered: !1,
              tries: ei,
              outOfMemory: Ui,
              spent: !1
            }
          }({
            sleep: ii => (0, QU.c)(ii),
            outOfMemory: () => (0, De.c)((0, Bu.i)()),
            retryable: Bu.K,
            stepDownMemory: () => "instantiate" !== (0, Bu.m)() || !sZ() || (0, lR.w)() ? "none" : "halve" === (0, lR.v)() ? "halved" : "spent",
            retry: Il.f
          });
          yi = ui.outOfMemory, Ki = ui.spent;
          const {
            tries: Ui,
            recovered: ei
          } = ui, Ri = ei ? ii : (0, Bu.d)();
          (0, SR.reportLoadRecovery)({
            step: "load",
            stage: oi,
            oom: yi,
            outcome: ei ? "recovered" : "gaveUp",
            tries: Ui,
            detail: Ri
          })
        }
        Ti ??= performance.now();
        const Fi = Pv;
        if (!(0, Bu.P)()) {
          (0, Bu.O)() && "compile" !== oi && "instantiate" !== oi && Mi.l.setItem(EI, !0);
          const ii = (0, Bu.m)();
          if (ci("instantiate" === ii || null === ii ? `instantiate_${fi((0,Bu.i)())}` : ii), "call" === ii) dX({
            site: Fe.x,
            error: (0, Bu.i)(),
            header: null
          }, Fi);
          else {
            const ui = null !== ii && void 0 !== ii ? ii : "instantiate",
              Ui = () => {
                (0, SR.showUnsupported)((0, yu.u)(ui), GG.g[ui], (0, Bu.d)())
              },
              ei = "compile" === oi || "instantiate" === oi ? oi : ii;
            if ("compile" === ei || "instantiate" === ei) {
              const ii = yi || (0, De.c)((0, Bu.i)());
              if (AP && (ii && sZ() ? !Ki && "spent" !== (0, lR.v)(Date.now(), !0) : (0, WU.m)())) {
                const ui = (0, Bu.d)();
                return (0, SR.reportLoadReload)((0, yu.u)(ei), GG.g[ei], ui), dZ(`the wasm client ${ii?"ran out of memory to":"did not"} ${ei} here (${ui})`), null
              }(0, SR.showUnsupported)(ii ? "memory" : (0, yu.u)(ei), GG.g[ei], (0, Bu.d)())
            } else if ("fetch" === ui) {
              const ii = [Oi.url().href, eU.f.url().href];
              await AX({
                site: KI,
                error: (0, Bu.d)(),
                urls: ii
              }, (() => {
                Ui()
              }))
            } else Ui()
          }
          return null
        }
        0 === eD && (0, Lu.S)(Oi.url()) && (0, SR.reportUnstreamedCoreLoad)();
        const xi = (0, Bu.y)();
        let Ai, bi = Fi;
        Ei("core");
        try {
          bi = {
            ...Fi,
            wasm: xi.gP()
          };
          const {
            qD: ii
          } = Oi.bindings, ui = ii.gM();
          if (ui !== ve.Q) return ci("core_other"), dX({
            site: Fe.e,
            error: `core ABI ${ui}, page ABI ${ve.Q}`,
            header: null
          }, bi), null;
          const [Ui, ei] = (0, ve.Re)();
          Ai = new ii(Ui, ei), CP = Ai
        } catch (xu) {
          return ci(`core_${fi(xu)}`), dX({
            site: Fe.e,
            error: xu,
            header: null
          }, bi), null
        }
        ci("ok"), Pv = bi, Dv = Oi.bindings;
        const Ji = new Fe.g(Ai, Bu.o, {
          onCrash: ii => {
            var ui;
            null === (ui = ZP) || void 0 === ui || ui.crashed(ii),
              function(ii, ui, Ui, ei) {
                if ("webgpu" !== ui || (0, Gl.g)()) return !1;
                const Ri = (0, qe.Wb)(ii.site, ii.error);
                if (null === Ri) return !1;
                if (null !== (0, qe.Hb)(Ri, ei, (0, ge.c)(ii.error))) return (0, SR.countRenderLost)(Ri, ii.error, CS), !1;
                return TU.G.reloaded(null, !1), (0, SR.reportRenderReload)("webgpu", "start_failed" === Ri ? 0 : 1, Ui, {
                  cause: Ri,
                  error: ii.error,
                  context: CS,
                  session: kX(null),
                  hiddenRestores: EU.c.restored
                }), FZ(), !0
              }(ii, Pi, bi, Di) || dX(ii, bi)
          },
          onNetEvent: yZ,
          onReconnectGrace: IZ,
          onJoinPreloadEnded: GZ,
          onCoreErrors: (ii, ui) => {
            var Ui, ei;
            let Ri, Wi, mi = 0;
            if (void 0 !== ii.find((ii => {
                let {
                  code: ui
                } = ii;
                return ui === ve.Z.RenderDeviceLost
              })) && ((0, Gl.A)(), (0, qU.f)(), (0, UU.l)((0, TU.m)((0, OU.i)())), FP.deviceLost(), Wi = iP.lossContext(rX(Pi), performance.now()), iP.lost(performance.now()), "webgpu" === Pi)) {
              const ii = (0, ge.d)(UP);
              Wi = {
                ...Wi,
                ...re({
                  lost: ii,
                  nowMs: performance.now(),
                  drewAtMs: WS,
                  visibilityChangedAtMs: (0, OU.e)(),
                  hidden: document.hidden,
                  animationFrameAtMs: Number.isFinite(RS) ? RS : null
                })
              }, TU.G.lost(), mi = EU.c.lost(Dv, null === ii || void 0 === ii ? void 0 : ii.message) ? EU.c.restored : 0, Ri = mi > 0 ? `hiddenRestore${mi}` : void 0
            }
            null === (Ui = ZP) || void 0 === Ui || Ui.coreErrors(ii);
            const li = () => {
              (0, SR.reportCoreErrors)(ii, ui, bi, ((ii, ui) => {
                var Ui, ei, Ri;
                return ii === ve.Z.EnvUnknownSky ? (0, SR.unknownSkyWords)(iu.e.get("skyBox")) : ii === ve.Z.RenderDeviceLost ? (0, SR.deviceLossWords)(ui, CS.boundAtMs, performance.now(), mi, (0, UU.h)()) : (0, wU.C)(null === (Ui = UP) || void 0 === Ui ? void 0 : Ui.rM(ii, ui), null !== (ei = null === (Ri = Av) || void 0 === Ri ? void 0 : Ri.implInJoinedGame()) && void 0 !== ei ? ei : null)
              }), Ri, Wi)
            };
            ii.some((ii => {
              let {
                code: ui
              } = ii;
              return ui === ve.Z.EnvUnknownSky
            })) ? queueMicrotask(li) : li(), null === (ei = Av) || void 0 === ei || ei.coreErrors(ii)
          },
          onRenderReload: (ii, ui, Ui) => {
            KZ(Ji, ii, ui, Ui, Di, Pi)
          },
          onEnvEvent: ii => {
            var ui;
            ii.kind === ve.kb.SkyImages ? null === (ui = cv) || void 0 === ui || ui.onEvent(ii.payload) : ii.kind === ve.kb.EnvLighting && (ov = 1 === ii.payload[0])
          },
          onImages: ii => {
            var ui;
            null === (ui = Fv) || void 0 === ui || ui.onEvent(ii)
          },
          onModelRequest: ii => {
            var ui;
            null === (ui = Nv) || void 0 === ui || ui.request(ii)
          },
          onModelTaken: (ii, ui) => {
            var Ui;
            null === (Ui = Nv) || void 0 === Ui || Ui.taken(ii, ui)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ii, ui) {
                const Ui = vv;
                if (null === Ui || ii.isStopped) return;
                Ui.restore((ii => {
                  (0, SR.reportTerrainTextureFailure)(ii, ui)
                })).then((ui => {
                  !1 !== ui || ii.isStopped ? !0 === ui && console.info(`${HI} terrain textures handed over again after the renderer lost them`) : console.warn(`${HI} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Ji, bi)
            }))
          },
          onKeepAlive: ii => {
            const ui = null === sS ? void 0 : OS.get(sS);
            void 0 !== ui && zm(ui, ii)
          },
          onSends: () => {
            ! function(ii) {
              const ui = performance.now();
              if (ii.forEachNetOut(PX), GX(ii), (0, Fe.M)(ii, {
                  worldgen: Tv,
                  mesh: rv
                }), null !== PP) try {
                PP.sendsWent(ii, ui, performance.now())
              } catch (xu) {
                NZ(xu)
              }
            }(Ji)
          }
        }, "webgpu" === Pi);
        if (lv = Ji, null === (Wi = pU.wasmNetReady) || void 0 === Wi || Wi.call(pU, (() => Ji.isStopped ? 0 : Ji.netKeptFrames)), null !== ii) {
          Ji.setAntiCheatProbes(qI(Bu.o, ii.checks)), ii.watchHeld(gI.CoreFrame, (() => Ji.frame)), ii.watchHeld(gI.GlueFrame, (() => Ai.frame));
          const ui = function(ii, ui) {
            const Ui = new hI(ui);
            let ei = !1;
            Ui.xS(ii.xS());
            const Ri = (0, Xm.eb)((() => {
              Ui.xS(ii.xS())
            }), rI);
            let Wi = 6 * (0, Xm.R)() | 0;
            const mi = () => {
              ++Wi < 6 || (Wi = 0, ii.checks.stackCheck() && (ei = !0))
            };
            (0, oG.k)(mi);
            const li = () => {
              const ui = ii.checkPadCall();
              0 !== ui && Ui.setFlags(ui)
            };
            return (0, cG.i)(li), {
              onSend: mi,
              beforeFrame: () => {
                ei && Ui.originStackHit() && (ei = !1)
              },
              onEvent: ui => {
                const ei = ii.checkEvent(ui);
                Ui.value(ve.w.ProbeUsedProp, ii.usedProp()), 0 !== ei && Ui.setFlags(ei)
              },
              stop: () => {
                (0, Xm.fb)(Ri), (0, oG.g)(mi), (0, cG.f)(li)
              }
            }
          }(ii, ((ii, ui, Ui) => {
            let ei = !1;
            return fX(Ji, (() => {
              ei = Ji.rings.input.writeRecord(ve.Nb.AntiCheat, ii, ui, Ui, 0)
            })), ei
          }));
          Ji.isStopped ? ui.stop() : Ev = ui
        }
        CI = (ii, ui, Ui) => Ji.rings.cmd.writeCmd(ii, ui, Ui), iv = ii => Ji.rings.cmd.growForCmd(ii), DS = !1, tZ(), (0, Uu.u)(Ji, {
          core: Ai,
          memory: Bu.o,
          staleOr: (ii, ui, Ui, ei) => AX({
            site: ii,
            error: ui
          }, Ui, ei),
          reportReplayFault: (ii, ui) => {
            (0, SR.reportReplayFault)(ii, ui, Pv)
          },
          reportCameraFault: ii => {
            (0, SR.reportCameraDirectorFault)(ii, Pv)
          },
          audio: Sv,
          options: iu.e,
          onNetEvent: yZ,
          sessionInfo: ii => {
            var ui;
            return (null === (ui = gS) || void 0 === ui ? void 0 : ui.conn) === ii ? gS.info : null
          },
          onEventOverflow: ED,
          replayShaderPack: ii => {
            var ui;
            null === (ui = Av) || void 0 === ui || ui.replay(ii)
          },
          hasPackModel: ii => {
            var ui, Ui;
            return null !== (null !== (ui = null === (Ui = TZ()) || void 0 === Ui ? void 0 : Ui.modelUrl(ii)) && void 0 !== ui ? ui : null)
          },
          connectionSuspended: () => {
            var ii, ui;
            return null !== (ii = null === (ui = nS) || void 0 === ui ? void 0 : ui.resume.isResuming()) && void 0 !== ii && ii
          },
          beforeWrite: () => (!GS && Ji.rings.net.cursor > 0 && AZ(Ji, !1, "all"), !Ji.isStopped),
          beforeOp: () => (!GS && Ji.netWrittenSinceFrame > 0 && AZ(Ji, !1, "budget"), !Ji.isStopped)
        }), (0, uu.L)({
          lockPointer: () => {
            if (!VW(Yi)) return !1;
            try {
              Promise.resolve(Yi.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Nu.c)()
          },
          leaveGame: () => {
            HD()
          },
          canvas: () => Yi
        }), fv = (0, uu.A)((() => {
          var ii;
          const ui = (0, Uu.k)();
          null === (ii = (0, Uu.p)()) || void 0 === ii || ii.followCursorAim(!0 === (null === ui || void 0 === ui ? void 0 : ui.isSessionLive) ? ui : null)
        })), zS && Ji.setUiPrefs(zS);
        YS && Ji.setEnvPrefs(YS);
        dS && Ji.setLookPrefs(dS);
        const wi = Ql ? zl(Ql.preventMovement) : null;
        wi && AD(wi);
        const Bi = (0, lR.o)(),
          Li = (0, lR.i)(Ji, Bi);
        Vv = Bi.basis, (0, VR.g)((0, QR.c)(null === Li ? null : (0, mR.p)(Li), (0, QR.h)())), nv = Li;
        const Ci = iU();
        let eu = 1 / 0,
          Ru = !0,
          Wu = Bi.shedFootprintBytes;
        const mu = new Vm.c(Ci, (() => Ai.pD()), (ii => {
          Ji.crash(Fe.p, ii)
        }));
        kv = mu, jv = mu, (0, YR.n)(VX), null !== Li && mu.setCeiling(Math.min((0, Vm.k)(Li), eu, (0, lR.r)()));
        if (Ru) {
          mu.setShed((ii => {
            const ui = Ji.shedMemory("joinReserve" !== ii && "gcPressure" !== ii);
            return null !== ui && (null === nv || ui < nv) && (nv = ui, (0, VR.g)((0, QR.c)((0, mR.p)(ui), (0, QR.h)()))), ui
          }), ((ii, ui, Ui) => {
            1 === ui ? (0, SR.reportMemoryShed)(ii, Ui, Pv) : console.warn(`${HI} wasm memory: shed again (${ii}): shed ${ui}`, Ui.wasmMemoryShed)
          }), (() => Ji.addDistanceInUse())), mu.setShedUntilBallast();
          const ii = (0, qe.mb)(xi),
            ui = new El.b(Wu, {
              storedChunks: () => Ai.pM(),
              gpuBytes: () => {
                var ui;
                const Ui = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.Bx()) && void 0 !== ui ? ui : 0;
                return function(ii, ui, Ui) {
                  const ei = iP.read(Ui, ii.sunShadowsHeld(), performance.now(), WS, (() => rX(ui)));
                  null !== ei && (0, Xi.C)(ei)
                }(Ji, Pi, Ui), Ui
              },
              jsHeapBytes: El.j,
              jsHeapFloorBytes: (0, El.g)((0, tR.b)())
            });
          mu.setFootprint(ui), (0, wm.k)({
            footprint: () => {
              var ii, Ui;
              return null !== (ii = null === (Ui = ui.last()) || void 0 === Ui ? void 0 : Ui.totalBytes) && void 0 !== ii ? ii : null
            },
            sheds: () => mu.shedCount
          }), (0, TR.j)("wasm", mu, zX)
        }
        window.addEventListener("pagehide", EX), document.addEventListener("visibilitychange", BZ), window.addEventListener("pagehide", pZ), window.addEventListener("pagehide", xZ), window.addEventListener("pagehide", aZ), !1;
        const [lu, Gu] = (0, ZR.e)(), Iu = (0, wm.e)();
        dP = (0, QR.k)((ii => {
          const ui = (0, QR.m)(ii, (0, QR.h)());
          Iu.setTarget(ui);
          const Ui = (0, Jm.l)(ui, Iu.distanceCeiling());
          return Ji.setChunkAddDistance(Ui.horizontal, Ui.vertical)
        }), {
          horizontal: lu,
          vertical: Gu
        }), Ji.setAmbientOcclusion(!0 !== Mi.i.getItem("disableAmbientOcclusion")), Ji.setPoseLod(!0 !== Mi.i.getItem(ai.hb)), Ji.setReleaseHiddenDayNight(function(ii, ui, Ui) {
          return null !== Ui && void 0 !== Ui ? Ui : "ios" === ii || "rust_webgl1" === ui
        }((0, dR.pageOperatingSystem)(), (0, Gl.E)(), (0, SG.h)())), Ji.setDebugLog(ve.bb.Look, !0), Ji.setDebugLog(ve.bb.CameraSet, !0), (0, Nl.startLookDebug)("wasm", {
          look: () => Ji.takeDebugLog(ve.bb.Look),
          cameraSets: () => Ji.takeDebugLog(ve.bb.CameraSet)
        }), (0, ee.z)((() => Ji.takeDebugLog(ve.bb.Break))), (0, DW.q)("remesh") && (Ji.setDebugLog(ve.bb.Remesh, !0), RG((() => Ji.takeDebugLog(ve.bb.Remesh))));
        const vu = function(ii, ui, Ui, ei) {
          const Ri = new CW,
            Wi = ii => Mi.i.getItem(ii);
          Ri.sync(Wi, ui), (0, gU.fb)();
          const mi = (0, Gi.k)("customBindingsChanged", (() => {
            Ri.sync(Wi, ui)
          }));
          (0, oR.k)(ui);
          const li = new Set,
            Ii = (0, uu.A)((() => {
              var ii;
              li.size > 0 && (0, FR.l)() && !0 === (null === (ii = (0, Uu.k)()) || void 0 === ii ? void 0 : ii.localPlayerAlive()) && Gi.h.dS("usedKeyboard")
            })),
            vi = aW.d.heldSizer((() => (0, LU.o)(ii))),
            Si = FW(ii, ui, {
              prevents: ii => Ri.prevents(ii) && !(0, FR.G)(),
              keyPressed: ii => {
                Ri.moves(ii) && (li.add(ii), (0, FR.l)() ? Gi.h.dS("usedKeyboard") : KR.h && (0, qu.g)(qu.c.get("gameState")) && !(0, FR.t)() && Gi.h.dS(Xi.W))
              },
              keyReleased: ii => {
                li.delete(ii)
              },
              keysReleased: () => {
                li.clear()
              },
              resized: () => {
                um.j.measure(ii.getBoundingClientRect()), (0, AW.B)()
              },
              sizeCanvas: vi,
              watchRenderScale: ui => {
                const Ui = (0, LU.r)(ii, ui),
                  ei = aW.d.onRelease(ui),
                  Ri = xW.d.onRelease(ui);
                return () => {
                  Ui(), ei(), Ri()
                }
              },
              coverHeld: () => xW.d.isHeld(),
              touchStarting: () => {
                um.j.measure(ii.getBoundingClientRect())
              },
              viewShown: Ui,
              touchUiShown: () => qu.c.get("isTouchScreen"),
              ctrlCombosAreGames: FR.l,
              inspect: (ii, ui, Ui) => {
                Ri.checks(ui, Ui) && ei(ii)
              },
              canLock: () => VW(ii)
            }),
            Pi = (0, Le.b)(ui);
          return () => {
            mi(), Ii(), (0, oR.k)(null), Pi(), Si()
          }
        }(Yi, ((ii, ui, Ui, ei, Ri) => {
          fX(Ji, (() => {
            Ji.rings.input.writeRecord(ii, ui, Ui, ei, Ri)
          })), !IS && (0, lm.i)(ii, Ri) && (0, lm.e)((() => {
            lv !== Ji || pP || Ji.isStopped || !vX() || AZ(Ji, !1, "budget", !1)
          }))
        }), (() => MP), (ii => {
          var ui;
          null === (ui = Ev) || void 0 === ui || ui.onEvent(ii)
        }));
        if (Ji.isStopped) return vu(), null;
        tv = vu;
        const Su = () => !Ji.isStopped && !BP;
        if (Ji.isStopped) return null;
        iD = (0, Bu.S)((() => {
          "call" === (0, Bu.m)() && Ji.crash(Fe.x, (0, Bu.i)())
        }));
        const Pu = (0, Fe.O)(Ji.rings.worker, (() => {
          AZ(Ji, !1, document.hidden ? "all" : "budget")
        }));
        Tv = function(ii, ui, Ui) {
          return NX().then((ii => {
            let {
              prefetchWorldgenWorker: ui
            } = ii;
            ui()
          }), (() => {})), new XG({
            module: (0, Bu.r)(),
            decodeSettings: ii => {
              const ui = (0, Uu.p)();
              if (null === ui) throw new Error("no game code to decode the world-gen seed with");
              return ui.decodeMapSettings(ii)
            },
            loadWorker: yX,
            onMapWithoutWorldgen: () => {
              KX((ii => {
                let {
                  stopWorldgenWorkerPrefetch: ui
                } = ii;
                ui()
              }))
            },
            onLoadFailed: ii => {
              (0, SR.reportWorldgenLoadFailure)(ii, Pv)
            },
            onWorkerLost: (ii, ui) => {
              !async function(ii, ui, Ui) {
                const ei = ii === PG || ii.startsWith(DG);
                if (!ei || ui) return void Ui.report(ei);
                const Ri = () => {
                  Ui.report(!0)
                };
                let Wi;
                try {
                  Wi = await Ui.scriptUrl()
                } catch {
                  return void Ri()
                }
                await Ui.staleOr({
                  site: Fe.G,
                  error: new Error(`a world-gen worker's load failed (${ii}): ${Wi}`),
                  urls: [Wi]
                }, Ri)
              }(ii, ui, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ii
                  } = await NX();
                  return ii()
                },
                staleOr: (ii, ui) => AX(ii, ui, {
                  stillWanted: Ui
                }),
                report: ui => {
                  (0, SR.reportWorldgenWorkerLost)(ii, ui, Pv, {
                    build: (0, Pm.f)(),
                    ageMs: (0, zR.F)()
                  })
                }
              })
            },
            traps: oX,
            onWorkerTrapped: (ii, ui, Ui) => {
              (0, SR.reportWorldgenWorkerTrapped)(ii, ui, Ui, Pv)
            },
            onStartTimeout: ii => {
              (0, SR.reportWorkerStartTimeout)(Fe.G, ii, Pv)
            },
            onGaveUp: ii => {
              (0, SR.reportWorldgenGaveUp)(ii, Pv)
            },
            onMemoryStats: ii => {
              var ui;
              null === (ui = kv) || void 0 === ui || ui.noteWorldgen(ii)
            },
            onMemoryGone: () => {
              var ii;
              null === (ii = kv) || void 0 === ii || ii.worldgenGone()
            },
            write: (Ui, ei, Ri, Wi, mi) => {
              fX(ii, (() => {
                ii.rings.worker.writeWorkerRecord(Ui, ei, Ri, 0, Wi, mi) || ii.crash(Fe.G, `a world-gen record of kind ${ei} did not fit the worker-in ring`)
              })), ui()
            }
          })
        }(Ji, Pu, Su), rv = function(ii, ui) {
          return new km({
            module: (0, Bu.r)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ii
              }, ui] = await Promise.all([Ui.e(58).then((() => Ui(55583))), Promise.resolve().then((() => Ui(121))).then((ii => {
                let {
                  isMobile: ui
                } = ii;
                return ui()
              }), (() => !1))]);
              return {
                create: ii,
                count: (0, YU.b)(ui),
                maxKeptLightStates: ui || (0, zU.n)() ? 1 : void 0
              }
            },
            write: (Ui, ei, Ri, Wi, mi, li) => {
              (0, AW.y)(), fX(ii, (() => {
                ii.rings.worker.writeWorkerRecord(Ui, ei, Ri, Wi, mi, li) || ii.crash(Fe.q, `a meshing record of kind ${ei} did not fit the worker-in ring`)
              })), ui()
            },
            onWorkerLost: ii => {
              (0, SR.reportWorkerLost)(Fe.q, ii, Pv)
            },
            onLightFault: (ii, ui) => {
              (0, SR.reportLightFault)(ii, ui, Pv)
            },
            onStartTimeout: ii => {
              (0, SR.reportWorkerStartTimeout)(Fe.q, ii, Pv)
            },
            onMemoryStats: (ii, ui) => {
              var Ui;
              null === (Ui = kv) || void 0 === Ui || Ui.noteMeshWorker(ii, ui)
            },
            onMemoryGone: ii => {
              var ui;
              null === (ui = kv) || void 0 === ui || ui.meshWorkerGone(ii)
            },
            fail: (ui, Ui) => {
              const ei = () => {
                ii.crash(Fe.q, void 0 === Ui ? ui : new Error(ui, {
                  cause: Ui
                }))
              };
              void 0 !== Ui ? AX({
                site: Fe.q,
                error: Ui
              }, ei) : ei()
            }
          })
        }(Ji, Pu), ND();
        const Du = (0, bm.l)(ZU.clientSideServerUrls.staticUrl, {
            onTableFailed: ii => {
              AX({
                site: SR.MODEL_FEED_SITE,
                error: ii
              }, (() => {}), {
                stillWanted: Su
              })
            },
            packUrl: ii => {
              var ui, Ui;
              return null !== (ui = null === (Ui = TZ()) || void 0 === Ui ? void 0 : Ui.modelUrl(ii)) && void 0 !== ui ? ui : null
            }
          }),
          Zu = function(ii, ui, Ui) {
            const ei = Ui => {
              var ei, Ri;
              return null !== (ei = null === (Ri = ui()) || void 0 === Ri ? void 0 : Ri.drawnUrl(Ui)) && void 0 !== ei ? ei : ii.url(Ui)
            };
            return (0, Am.k)((0, Em.m)(ei), Ui)
          }(Du, (() => Nv), TZ),
          Xu = Iu.sessionPace(),
          Qu = new Em.e(Zu, (ii => {
            console.warn(`${HI} image ${ii.key.kind}:${ii.key.index}:${ii.key.word} failed`, ii.error)
          }), {
            pace: Xu
          });
        Fv = Qu, xv = new Fm(Ji, Zu, ((ii, ui) => {
          void 0 === ui ? console.warn(`${HI} ${ii}`) : hZ(ii, ui)
        }));
        const zu = new am.i(Du, function(ii, ui) {
          let ei = !1,
            Ri = null,
            Wi = null;
          const mi = {
              onUnavailable: (Ui, ei) => {
                Wi ??= AX({
                  site: SR.MODEL_POOL_SITE,
                  error: Ui,
                  urls: ei
                }, (() => {
                  (0, SR.reportModelPoolFailure)(Ui, ii)
                }), {
                  stillWanted: ui
                })
              },
              onWorkerLost: ui => {
                (0, SR.reportWorkerLost)(SR.MODEL_POOL_SITE, ui, ii)
              },
              onModuleRetry: (ui, Ui) => {
                (0, SR.reportModelsModuleRetry)(ui, Ui, ii)
              }
            },
            li = Ui.e(60).then((() => Ui(55588))).then((ii => {
              let {
                pageModelPool: ui
              } = ii;
              if (ei) return null;
              const Ui = ui(mi);
              return Ri = Ui.unlisten, yv = Ui.pool, ND(), Ui.pool
            }), (ii => (ei || mi.onUnavailable(ii, void 0), null)));
          return Kv = () => {
            var ii;
            ei = !0, null === (ii = Ri) || void 0 === ii || ii(), yv = null
          }, (ii, ui) => li.then((Ui => {
            var ei;
            return null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui.build(ii, ui)) && void 0 !== ei ? ei : (0, Bm.o)(ii, "the model workers did not load")
          })).then((ii => null !== Wi && (0, Bm.k)(ii) ? Wi.then((() => ii)) : ii))
        }(bi, Su), (ii => {
          ii.startup ? (XX(), AX({
            site: SR.MODEL_FEED_SITE,
            error: ii.error,
            urls: "" === ii.url ? void 0 : [ii.url]
          }, (() => {
            (0, SR.reportModelFailure)(ii, bi)
          }))) : (0, SR.reportModelFailure)(ii, bi)
        }), {
          pace: Xu,
          onWritten: (ii, ui) => {
            Qu.glbWritten(ii, ui)
          },
          onTaken: (ii, ui) => {
            Qu.glbTaken(ii, ui)
          },
          onPackFileFailed: (ii, ui) => {
            console.warn(`${HI} the texture pack's model file ${ii} failed: the shipped one loads`, ui)
          }
        });
        Nv = zu;
        const Yu = new Km.d(Ji);
        vv = Yu, Yu.swap((ii => {
          const ui = () => {
            (0, SR.reportTerrainTextureFailure)(ii, bi)
          };
          if (sP) return void ui();
          const Ui = () => !sP,
            ei = null === ii.url ? void 0 : [ii.url];
          AX({
            site: Fe.E,
            error: ii.error,
            urls: ei
          }, ui, {
            stillWanted: Ui
          })
        })).then((ii => {
          null !== ii && (ii || Ji.isStopped || console.warn(`${HI} the core refused the terrain textures: terrain draws untextured`), pv(Ji))
        }));
        const du = new Ge(Ji, ((ii, ui) => {
          console.warn(`${HI} ${ii}`, ...void 0 === ui ? [] : [ui])
        }));
        du.feed(), null !== Pi && function(ii, ui, ei, Ri, Wi, mi) {
          let li = null,
            Ii = null,
            vi = !1;
          const Si = {
            textures: null,
            stop: () => {
              var ii, ui;
              vi = !0, null === (ii = Ii) || void 0 === ii || ii(), null === (ui = li) || void 0 === ui || ui(), Mm.c.setSettled(null), null !== Dv && DD.clear(Dv)
            }
          };
          Iv = Si, Ii = gZ().follow((Ii => {
            null !== Ii && Promise.all([Ui.e(297), Ui.e(63)]).then((() => Ui(55548))).then((Ui => {
              let {
                PackTextures: Pi
              } = Ui;
              if (vi || ii.isStopped) return;
              const Di = new Pi({
                feed: Ii,
                terrain: ui,
                backend: ei,
                stopped: () => ii.isStopped,
                landed: () => {
                  pv(ii)
                },
                packSwapped: () => {
                  (0, Am.h)(Ri), mi.feed((() => async function(ii) {
                    const ui = null === ii ? null : await ii.averageColours;
                    return null === ui ? Ie() : le(ui)
                  }(Di.assets))), (0, xm.m)(Di.files()), Wi.refresh().then((ii => {
                    null !== ii && console.info(`${HI} texture pack models: ${ii.resent} of ${ii.delivered} files written again, ${ii.refetched} refetched`)
                  }))
                },
                settled: (ii, ui, Ui) => {
                  var ei;
                  (Mm.c.setSettled({
                    state: ii,
                    files: ui
                  }), function(ii, ui, Ui) {
                    const ei = null === ii.gameSource && (0, PR.e)(ii.pack);
                    if (null === ui) return;
                    const Ri = (0, vR.h)(ui.error),
                      Wi = ei ? "settings" : ui.source;
                    Gi.h.dS(vR.e, {
                      failure: Ri,
                      source: Wi,
                      pack: DR(ii)
                    }), (0, SR.reportTexturePackKeptOut)(Wi, Ri, ui.error, Ui)
                  }(ii, Ui, Pv), null === Ui) && function(ii) {
                    const ui = Dv;
                    null !== ui && DD.apply(ui, ii).then((ui => {
                      ui && ii && console.info(`${HI} the texture pack's animations are in (${Object.keys(ii).length} files)`)
                    }))
                  }(null === (ei = ii.pack) || void 0 === ei ? void 0 : ei.animations)
                },
                settling: () => {
                  Mm.c.setSettled(null)
                },
                warn: hZ,
                maxTextureSize: () => Promise.resolve((0, qe._b)(document.createElement("canvas")))
              });
              Si.textures = Di, li = Di.start()
            }), (ii => {
              console.warn(`${HI} the texture pack's terrain didn't load: the built atlas stays`, ii)
            }))
          }))
        }(Ji, Yu, Pi, Qu, zu, du);
        const su = () => {
            Ji.setTextureLayers("")
          },
          Ou = ii => {
            (0, DU.b)().then((ii => {
              Ji.setTextureLayers(ii) || Ji.isStopped || (console.warn(`${HI} the core refused the texture names: textured Boxes draw textureNotFound`), su())
            }), (ui => {
              if (Ji.isStopped) return;
              const [Ui, ...ei] = ii;
              void 0 === Ui ? AX({
                site: SR.TEXTURE_NAMES_SITE,
                error: ui
              }, (() => {
                console.warn(`${HI} the texture names didn't load, so textured Boxes draw textureNotFound`, ui), su()
              }), {
                stillWanted: Su
              }) : setTimeout((() => {
                Ou(ei)
              }), Ui)
            }))
          };
        if (Ou(BI), null !== Pi && !await async function(ii, ui, Ui, ei, Ri, Wi) {
            var mi;
            const li = (0, qe.mb)(Ui);
            if (null === li) return ii.crash(fI, new Error(`this ${ei} build has no openRenderer`)), !1;
            let Gi;
            UP = li, (0, kU.f)(li);
            try {
              var Ii, vi, Si, Pi;
              const mi = null !== (Ii = null === (vi = Wv) || void 0 === vi ? void 0 : vi.pagePreviews()) && void 0 !== Ii ? Ii : null,
                Di = null !== (Si = null === (Pi = Wv) || void 0 === Pi ? void 0 : Pi.previewModule(Ui)) && void 0 !== Si ? Si : null;
              if (null === mi || null === Di) {
                null === mi || void 0 === mi || mi.endSession(!1), Gi = (0, LU.f)().sampleCount, await (0, qe.g)(ui, li, Wi, OZ, Gi, await Ri), tU.e.noteOpened();
                const ii = (0, qe.C)(Ui);
                null === ii && console.warn(`${HI} this ${ei} build has no image registry: sky and model images won't show`), (0, ym.k)(ii)
              } else {
                (0, Gl.g)() && await (0, Tu.h)();
                const Ui = (0, Gl.I)();
                if (null !== Ui) {
                  const ui = (0, ge.g)(li),
                    ei = `${Ui.why}${void 0===ui?"":` (${ui.message})`}`;
                  return ii.crash(SR.RENDER_RELOAD_SITE, Ui.webgpu ? new Error(ei) : new SR.GraphicsLostError(ei)), !1
                }
                Gi = await mi.bindSession(Di, ui, (async ii => (0, qe.O)(li, fI, Wi, ii, OZ, await Ri)))
              }
            } catch (xu) {
              return function(ii) {
                if (!AP || !(0, he.m)(ii) || (0, Gl.g)()) return !1;
                if (!(0, WU.m)()) return WU.t && (ii.message += zZ), !1;
                return (0, WU.z)(), (0, SR.reportGlOpenReload)(ii.message), YZ(), dZ(`the renderer couldn't open (${ii.message})`), !0
              }(xu) || ii.crash(fI, xu), !1
            }(function(ii, ui) {
              const Ui = ii,
                {
                  requestCapture: ei,
                  takeCapture: Ri
                } = Ui;
              if ("function" !== typeof ei || "function" !== typeof Ri) return;
              const Wi = {
                request() {
                  ei.call(Ui, ui)
                },
                take() {
                  var ii;
                  return null !== (ii = Ri.call(Ui)) && void 0 !== ii ? ii : null
                }
              };
              window[tl] = Wi
            })(ui, Gi), vP = Gi, pS = !0;
            const Di = performance.now();
            return CS.boundAtMs = null !== (mi = (0, Gl.M)()) && void 0 !== mi ? mi : Di, WS = Di, CS.indirectHangs = (0, Gl.B)(), CS.restoresSkipped = (0, Gl.P)(), console.info(`${HI} ${ei} renderer bound at ${Math.round(Di)} ms`), !ii.isStopped
          }(Ji, Ai, xi, Pi, Zi, di)) return null;
        Mv = "webgl" === Pi ? (0, gl.i)(xi) : null;
        const hu = Mv;
        null !== hu && (0, rl.g)((() => hu.mY()));
        null !== Mv && null !== zi && Mv.ensure(zi).catch((ii => {
          console.warn(`${HI} WebGL2's ${zi} look did not load: a join asks again`, ii)
        }));
        null !== Pi && null !== si && (DP = new rW(si, di !== Yi, {
          runMid: ii => pP || IS ? ve.jc.Refused : Ji.renderMid(ii),
          midRefusal: ii => pP || IS ? iS : Ji.midRefusal(ii),
          inGame: () => MP && IX() && fZ()
        }));
        if (null !== Pi) {
          var gu, ru, ku;
          (0, uU.r)(Pi);
          const ii = function(ii, ui, Ui) {
            return {
              canvas: ui,
              maxTextureSize: Rl,
              KS: Ui,
              resize: (ii, ui, Ui) => {
                (0, oR.p)(ve.Nb.Resize, 0, ii / Ui, ui / Ui, (0, oR.g)(Ui))
              },
              restoreSize: () => {
                const ui = (0, LU.o)(ii);
                null !== ui && (0, oR.p)(ve.Nb.Resize, 0, ui.cssWidth, ui.cssHeight, (0, oR.g)(ui.renderScale))
              },
              onFrameDrawn: ii => (Wl.add(ii), () => {
                Wl.delete(ii)
              })
            }
          }(Yi, di, (() => !Ji.isStopped && IX()));
          LS = ii, Ui.e(283).then((() => Ui(39134))).then((ui => {
            let {
              devTools: Ui
            } = ui;
            Ji.isStopped || Ui.setHost(ll(ii))
          }), (ii => {
            console.warn(`${HI} the developer tools didn't load: no captures this session`, ii)
          }));
          const ui = "webgpu" === Pi && null !== (gu = null === Si || void 0 === Si || null === (ru = Si.adapter) || void 0 === ru ? void 0 : ru.vendor) && void 0 !== gu ? gu : null;
          SP = {
            backend: Pi,
            canvas: di,
            element: Yi,
            fallbackReason: null !== (ku = null === Si || void 0 === Si ? void 0 : Si.reason) && void 0 !== ku ? ku : null,
            adapterVendor: ui
          }, HZ();
          try {
            (0, AW.G)(Pi, di, ui)
          } catch (xu) {
            (0, AW.J)(), console.error(`${HI} the quality steps didn't start`, xu)
          }
        }
        const {
          storagePullBreaks: ju,
          splitPassBreaks: nu
        } = await Zi;
        nu && console.warn(`${HI} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Vu = function(ii, ui, Ui) {
          var ei;
          const Ri = null !== (ei = null === ii || void 0 === ii ? void 0 : ii.reason) && void 0 !== ei ? ei : "none";
          return "compatibility_mode" === Ri ? {
            messageKey: "shaderPack:needsFullWebGpu",
            noAdapter: !0
          } : kl.has(Ri) ? {
            messageKey: ui ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Ri && "override" === (null === ii || void 0 === ii ? void 0 : ii.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: jl.has(Ri) && !Ui ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(Si, (0, TU.k)(), (0, hU.d)());
        if ((0, DW.q)("webgpuloss")) {
          var Hu, Eu;
          const ii = {
            backend: Pi,
            reason: null !== (Hu = null === Si || void 0 === Si ? void 0 : Si.reason) && void 0 !== Hu ? Hu : null,
            source: null !== (Eu = null === Si || void 0 === Si ? void 0 : Si.source) && void 0 !== Eu ? Eu : null,
            storagePullBreaks: ju,
            noWebGpu: Vu.messageKey
          };
          (0, fl.c)((ui => {
            ui.noteWasmPick(ii)
          }))
        }
        const fu = "webgpu" === Pi || "webgl" === Pi && (hl.f || (0, ql.s)());
        if (Av = (0, tu.d)(fu ? Ji : null, fu && null !== (mi = null === (li = Wv) || void 0 === li ? void 0 : li.pagePreviews().DD) && void 0 !== mi ? mi : null, Vu, hZ, Si, fu ? Mv : null), pP) return null;
        if (mu.reserveAtJoin((0, Vm.j)(null !== Li && void 0 !== Li ? Li : mR.h)), Ji.isStopped) return null;
        const Ku = function() {
            const ii = (0, sl.k)();
            return null === ii ? null : new Ol(ii)
          }(),
          cu = ii => {
            var ui, Ui;
            if (lv === Ji) {
              if (eS = US, US = performance.now(), mS = !1, null !== Ku && void 0 !== Ku && Ku.skips(ii, fZ())) return vS++, void requestAnimationFrame(cu);
              if (null === (ui = DP) || void 0 === ui || ui.animationFrame(ii), null !== PP) try {
                PP.animationFrame(ii)
              } catch (xu) {
                NZ(xu)
              }
              if (function(ii, ui) {
                  return ui && !pP && !IS && vX() && IX() && ii.framePaces(performance.now())
                }(Ji, MP)) {
                var ei;
                if (vS++, jP.animationFrame(US, "paced", MP), Ji.writePendingInput(), (0, uu.h)(ii, MZ), EZ(!1, ii), null !== PP) try {
                  PP.framePaced()
                } catch (xu) {
                  NZ(xu)
                }
                return null === (ei = DP) || void 0 === ei || ei.afterAnimationFrame(ii, "paced", US), void requestAnimationFrame(cu)
              }
              AZ(Ji, MP, "budget", !0, "animationFrame") && (jP.animationFrame(US, Ji.lastFrameKind, MP), (0, rU.k)(Ji.lastFrameKind) && IX() && (0, uu.h)(ii, MZ), EZ(MP && KP, ii), FP.frame(Ji.lastFrameKind, MP && IX(), ii), xP.frame(Ji.lastFrameKind, MP && IX()), (0, rU.d)(Ji.lastFrameKind) && TU.G.drew(), tX(Ji), mu.afterFrame(), null === (Ui = DP) || void 0 === Ui || Ui.afterAnimationFrame(ii, Ji.lastFrameKind, US), requestAnimationFrame(cu))
            }
          },
          ou = () => {
            requestAnimationFrame(cu), Ji.warmBeforeJoin((0, Dm.c)(null), Fe.l.Home)
          };
        ! function(ii, ui) {
          return function(ii, ui, Ui) {
            return "after_answer" === Ui && ii && "webgpu" !== ui
          }(ii, ui, SU.c.wasm_boot_after_matchmake_v1)
        }(AP, Pi) ? ou(): (0, IU.g)(LI).then((() => {
          pP || Ji.isStopped || ou()
        }));
        0 === eD && function(ii) {
          if (ii.has("inputLog") && (0, im.f)((ii => {
              let {
                action: ui,
                down: Ui,
                press: ei
              } = ii;
              console.info(`${Um} input ${ui} ${Ui?"down":"up"} press ${ei} at ${performance.now().toFixed(1)}`)
            })), ii.has("inputDump")) {
            const ii = [];
            em = ii, Object.assign(window, {
              bloxdInputDump: () => ii.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return Hv = function(ii) {
          let ui = null;
          const Ui = () => {
              null !== ui && (clearInterval(ui), ui = null)
            },
            ei = () => {
              document.hidden ? ui ??= setInterval((() => {
                xX(ii) || Ui()
              }), wI) : Ui()
            };
          return document.addEventListener("visibilitychange", ei), ei(), () => {
            Ui(), document.removeEventListener("visibilitychange", ei)
          }
        }(Ji), Ji
      })(ii).then((ii => {
        var Ui;
        (ui(Pv), Yv(null !== ii), null !== ii ? (qi = performance.now(), Ki("ok"), nP.reach("core_ready", performance.now())) : (yi(), nP.done()), Xv(ii), null === ii) ? null === (Ui = Wv) || void 0 === Ui || Ui.pagePreviews().endSession(null === (0, Bu.m)()): Bv("booted")
      }), (ii => {
        ui(Pv), Yv(!1), yi(), nP.done(), Xv(null), dX({
          site: NI,
          error: ii,
          header: null
        }, Pv)
      }))
    }

    function PD() {
      const ii = Dv;
      null !== ii && WD().then((ui => {
        let {
          pageBuiltInAnimationPack: Ui
        } = ui;
        Ui().provide(ii)
      }), (ii => {
        console.warn(`${HI} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ii)
      }))
    }
    const DD = new class {
      constructor(ii) {
        this.deps = ii, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(ii, ui) {
        return this.load(ii, ui, 0)
      }
      async load(ii, ui, Ui) {
        var ei;
        const Ri = ++this.latest,
          Wi = this.deps.compiler;
        if (void 0 === ui || null === ui || "object" !== typeof ui || 0 === Object.keys(ui).length || null === Wi) return this.drop(ii), !1;
        if ((null === (ei = this.held) || void 0 === ei ? void 0 : ei.module) === ii && (0, de.nd)(this.held.files, ui)) return !1;
        try {
          const [Ui, ei] = await Promise.all([Wi(), this.deps.builtIns()]);
          if (Ri !== this.latest) return !1;
          const mi = await Ui(ui, Te, {
            builtIns: ei
          });
          if (Ri !== this.latest) return !1;
          const li = this.call(ii, mi);
          if (void 0 === li) throw new te("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: ii,
              files: ui
            },
            function(ii) {
              for (let ui = 0; ui + 2 < ii.length; ui += 3) {
                ("error" === ii[ui] ? console.error : console.warn)(`Animation for the texture pack: ${ii[ui+1]}: ${ii[ui+2]}`)
              }
            }(li), !0
        } catch (li) {
          var mi;
          if (Ri !== this.latest) return !1;
          this.drop(ii), 0 === Ui && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", li);
          const ei = (null !== (mi = this.deps.retryAfterMs) && void 0 !== mi ? mi : Oe)[Ui];
          return void 0 === ei || li instanceof te || (0, se.g)(ii) || setTimeout((() => {
            Ri === this.latest && this.load(ii, ui, Ui + 1)
          }), ei), !1
        }
      }
      call(ii, ui) {
        try {
          return ii.Kx(ui)
        } catch (Ui) {
          throw (0, se.j)(ii, Ui), Ui
        }
      }
      clear(ii) {
        this.latest++, this.drop(ii)
      }
      drop(ii) {
        const ui = this.held;
        if (this.held = null, (null === ui || void 0 === ui ? void 0 : ui.module) === ii && !(0, se.g)(ii)) try {
          this.call(ii, null)
        } catch {}
      }
    }({
      compiler: Xe.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ii
        } = await WD();
        return ii().whenSet()
      },
      warn: hZ
    });
    async function ZD(ii, ui) {
      let ei = !1;
      await XD({
        matchmake: async () => {
          const {
            guestJoinTarget: Ri,
            guestJoinWithPack: Wi
          } = await Ui.e(160).then((() => Ui(55511)));
          return ei ? Ri(ii, ui, kZ()) : (ei = !0, Wi(ii, ui, (ui => jZ(ii, ui)), kZ))
        },
        onFailure: ii => {
          (0, SR.showJoinFailure)(ii, Pv)
        },
        rejoin: cD,
        invalidateTrafficCode: oD
      })
    }
    async function XD(ii) {
      var ui;
      let {
        matchmake: Ui,
        onFailure: Ri,
        rejoin: Wi,
        invalidateTrafficCode: mi,
        pageReady: li,
        signal: Gi
      } = ii;
      const Ii = () => !0 === (null === Gi || void 0 === Gi ? void 0 : Gi.aborted);
      let vi;
      null === (ui = UD) || void 0 === ui || ui.cancel();
      const Si = Mm.c.rejoinHold();
      TS = null, uX(), (0, sR.h)();
      const Pi = (0, zR._)("wasm", nX);
      let Di = !1,
        Zi = performance.now();
      try {
        if (!await dv) return {
          kind: "stopped"
        };
        if (Ii()) return {
          kind: "YU"
        };
        mD().catch((() => {}));
        let ii = await Ui();
        var Qi, zi;
        if (Zi = performance.now(), !Ii()) jX(null !== (Qi = null === (zi = ii.target.session) || void 0 === zi ? void 0 : zi.gameNameWithVariation) && void 0 !== Qi ? Qi : null);
        const ui = () => performance.now() - ii.matchedAt <= ii.freshMs,
          ei = YD(ii.target).catch((() => {}));
        if (ui() && !Ii() && (vi = new tm(ii.target, {
            signal: Gi
          })), Ii()) {
          if (uD) return {
            kind: "YU"
          }
        } else YX();
        const Ri = performance.now();
        let mi = () => {};
        Ii() || (mi = function(ii, ui) {
          oi(), ii || ji || null !== ki && "ok" !== ki || (ji = !0, (0, Xi.U)("wasm_boot_wait", performance.now(), `${ri}:${ui()}:${(0,di.i)()}`)), Hi++;
          let Ui = !1;
          return () => {
            Ui || (Ui = !0, Hi--)
          }
        }(Zv, pu.i), null === Gi || void 0 === Gi || Gi.addEventListener("abort", mi, {
          once: !0
        }));
        const Si = await zv;
        if (mi(), null === Gi || void 0 === Gi || Gi.removeEventListener("abort", mi), null === Si) return {
          kind: "stopped"
        };
        var Yi;
        if (function(ii) {
            var ui, Ui;
            if (si.c.markGameEngineConstructed(), gi) return;
            gi = !0;
            const ei = Math.max(ii, null !== (ui = ti) && void 0 !== ui ? ui : ii);
            (0, Oi.f)("ready", Math.max(0, (null !== (Ui = Ti) && void 0 !== Ui ? Ui : ei) - ei) / 1e3)
          }(Ri), Ii() || (null !== Ti && null !== qi ? (0, Xi.U)("wasm_core_ready", qi) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ii.target.session && gv(ii.target.session.gameNameWithVariation)), await ei, !ui() && !Ii()) null === (Yi = vi) || void 0 === Yi || Yi.rematched(), ii = await Ui(), Zi = performance.now();
        if (Ii()) return {
          kind: "YU"
        };
        const Pi = await async function(ii) {
          var ui, Ui, ei;
          let {
            signal: Ri,
            rejoin: Wi = null,
            early: mi,
            pageReady: li
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Ri && void 0 !== Ri && Ri.aborted) throw new DOMException("the join was left", "AbortError");
          const Gi = (Ii = cS, vi = performance.now(), null !== Ii && vi - Ii < Im);
          var Ii, vi;
          cS = null;
          const Si = new AbortController,
            Pi = null !== (ui = null === (Ui = ii.session) || void 0 === Ui ? void 0 : Ui.gameNameWithVariation) && void 0 !== ui ? ui : null;
          jX(Pi), tD({
            controller: Si,
            game: Pi
          }), oS = null, null === (ei = AS) || void 0 === ei || ei.abort(), AS = null, bS = !1, JS = null, wS.clear();
          const Di = () => {
            (0, XU.i)(Si, (0, XU.f)(Ri))
          };
          null === Ri || void 0 === Ri || Ri.addEventListener("abort", Di, {
            once: !0
          }), YX();
          try {
            var Zi, Qi, zi, Yi, di, si, Oi, ti, Ti;
            const ui = await zv;
            if (null === ui || ui.isStopped || pP) throw new Error("no core is running to join a game with");
            const Ui = (0, Dm.c)(null !== (Zi = null === (Qi = ii.session) || void 0 === Qi ? void 0 : Qi.gameNameWithVariation) && void 0 !== Zi ? Zi : null);
            let ei = QD(null !== (zi = null === mi || void 0 === mi ? void 0 : mi.answered()) && void 0 !== zi ? zi : null);
            if (ui.warmBeforeJoin(Ui, Fe.l.Play, ei), ii.session && null !== Av) {
              const ui = await sD(Av.join(ii.session.gameNameWithVariation), Si.signal);
              if ((0, DW.q)("webgpuloss")) {
                const Ui = ii.session.gameNameWithVariation,
                  ei = Av.couldntRunInJoinedGame();
                (0, fl.c)((ii => ii.noteWasmJoin(Ui, ui, ei)))
              }
              if (null !== ui) throw new tu.b(ui)
            } else null !== Av && await sD(Av.joinWithoutGame(), Si.signal);
            ui.setAmbient((gi = hR.shaderPackPage.presetLabel(!0 === (null === (Yi = Av) || void 0 === Yi ? void 0 : Yi.runsInJoinedGame())), jR({
              flagOn: (0, gR.i)(),
              forced: (0, gR.l)(),
              gpuOff: (0, rR.e)(),
              mobile: "undefined" !== typeof window && (0, dR.isMobile)(),
              preset: gi,
              debug: (0, gR.g)(),
              tier: (0, gR.n)(),
              armB: (0, gR.e)()
            })));
            const [, , , {
              joinRoom: Ri
            }] = await sD((0, vU.e)(Promise.all([(0, Uu.l)(ui), YD(ii), null === li || void 0 === li ? void 0 : li(), mD(), bv()]), Si.signal), Si.signal), Ii = ii.session, vi = Ii ? {
              ...aD,
              attachSocket: ui => {
                const Ui = pD(ui, ii.endpoint);
                var ei;
                null !== Ui && (gS = {
                  conn: Ui,
                  info: Ii
                }, null === (ei = rS) || void 0 === ei || ei(Ii.playerDbId));
                return Ui
              }
            } : aD, Pi = (0, vU.h)(Si.signal), Di = {
              ...vi,
              attachSocket: ii => (Pi(), vi.attachSocket(ii)),
              seatTaken: ii => {
                const Ri = QD(ii);
                tS === Si && Ri !== ei && (ei = Ri, ui.warmBeforeJoin(Ui, Fe.l.Play, Ri))
              }
            }, qi = await Ri(Di, ii, {
              signal: Si.signal,
              early: mi
            }).finally(Pi).catch((ii => {
              throw function(ii) {
                if (!(ii instanceof Du.d)) return ii;
                if ("roomError" === ii.stage && null !== JS) return zD(new Du.d(ii.message, ii.stage, ii.code, JS), ii);
                const ui = "closed" === ii.stage && null !== FS ? wS.get(FS.conn) : void 0;
                return void 0 === ui ? ii : zD(new Du.d(ii.message, ii.stage, ui.code, null, ii.socketOpened), ii)
              }(ii)
            }));
            if (tS !== Si) throw qi.leave(), new DOMException("the join was left", "AbortError");
            jD(qi), (0, wm.e)().join(), null === (di = rv) || void 0 === di || di.newGame();
            const ri = function(ii, ui) {
              var Ui, ei;
              const {
                session: Ri
              } = ii, Wi = void 0 === Ri ? ii.joinOptions.lobbyName : Ri.lobbyName;
              return {
                endpoint: ii.endpoint,
                game: null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri.gameNameWithVariation) && void 0 !== Ui ? Ui : ii.roomName,
                lobby: String(null !== Wi && void 0 !== Wi ? Wi : null),
                sessionId: ui,
                postCookies: null !== (ei = ii.postCookies) && void 0 !== ei ? ei : null
              }
            }(ii, qi.seat.sessionId);
            OS.set(qi, ri), dm(ri);
            const ki = performance.now(),
              ji = {
                conn: qi.conn,
                rejoin: Wi,
                game: null !== (si = null === (Oi = ii.session) || void 0 === Oi ? void 0 : Oi.gameNameWithVariation) && void 0 !== si ? si : "",
                joinedAt: ki,
                rejoinedAt: Gi ? ki : null,
                overflow: null
              };
            jS = ji,
              function(ii, ui) {
                WZ();
                const Ui = {
                  endpoint: ui,
                  roomId: ii.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new eR({
                    reconnect: (ii, ui, ei) => async function(ii, ui, Ui, ei) {
                      const {
                        roomId: Ri,
                        roomToken: Wi
                      } = lZ(ii, ui), mi = lv;
                      if (null === mi || mi.isStopped || pP) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: li
                      } = await sD(mD(), Ui), Gi = {
                        ...aD,
                        attachSocket: ui => nS !== ii || 0 === ii.heldConn ? (ui.close(), null) : pD(ui, ii.endpoint, !0)
                      };
                      return li(Gi, ii.endpoint, Ri, Wi, {
                        signal: Ui,
                        onAttached: ei
                      })
                    }(Ui, ii, ui, ei),
                    releaseSeat: ii => {
                      !async function(ii, ui) {
                        const {
                          roomId: Ui,
                          roomToken: ei
                        } = lZ(ii, ui);
                        try {
                          const {
                            leaveHeldSeat: ui
                          } = await mD();
                          await ui(ii.endpoint, Ui, ei)
                        } catch (Ri) {
                          console.warn(`${HI} the held seat of a game left while it reconnected couldn't be released`, Ri)
                        }
                      }(Ui, ii)
                    },
                    isLive: () => nS === Ui && null !== jS && !pP,
                    qN: ii => {
                      KS = ii, RZ()
                    },
                    onReconnected: ii => {
                      ! function(ii) {
                        const ui = sS;
                        if (null !== ui && ui !== ii) {
                          const Ui = OS.get(ui);
                          void 0 !== Ui && OS.set(ii, Ui), fP === ui && (fP = ii),
                            function(ii, ui) {
                              bU === ii && (bU = ui)
                            }(ui, ii), ui.detach()
                        }
                        jD(ii)
                      }(ii)
                    },
                    onGaveUp: (ii, ui) => {
                      ! function(ii, ui, Ui) {
                        var ei, Ri;
                        console.warn(`${HI} gave up reconnecting (${Ui.reason}, ${Ui.attempts} attempts)`, Ui.lastError), (0, SR.reportReconnectGaveUp)(Ui, Pv);
                        const Wi = null !== (ei = null === (Ri = jS) || void 0 === Ri ? void 0 : Ri.rejoin) && void 0 !== ei ? ei : null;
                        mZ(ii, "gaveUp"), VD();
                        const mi = {
                          code: ii.dropCode,
                          name: null,
                          reason: AI,
                          canReconnect: !ui,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        xD(mi, ui ? null : Wi, !1, {
                          reasonKey: MI,
                          canPlayAgain: ui
                        })
                      }(Ui, ii, ui)
                    }
                  })
                };
                nS = Ui, null !== VS && VS.conn === ii.conn && Ui.resume.onInitialInfo(VS)
              }(qi, ii.endpoint), performance.mark(Yl.g), null === (ti = XP) || void 0 === ti || ti.joined(), null === (Ti = QP) || void 0 === Ti || Ti.joined(), (0, Xi.U)("wasm_joined", ki), nP.reach("joined", ki), ui.warmBeforeJoin(new Uint32Array, Fe.l.Joined), setTimeout((() => {
                sS === qi && (0, Xi.u)()
              }), 0), PD(), console.info(`${HI} joined ${ii.roomName} as ${qi.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const ni = oS;
            oS = null, null !== ni && fD(ji, ni.mask, ni.frames);
            const Vi = wS.get(qi.conn);
            return wS.clear(), void 0 !== Vi && (jD(null), FD(qi.conn, Vi.code, Vi.reason)), qi
          } finally {
            var qi;
            null === Ri || void 0 === Ri || Ri.removeEventListener("abort", Di), tS === Si && kD(sS, null), (null === (qi = FS) || void 0 === qi ? void 0 : qi.join) === Si && (FS = null)
          }
          var gi
        }(ii.target, {
          signal: Gi,
          rejoin: Wi(ii.target),
          early: vi,
          pageReady: li
        });
        return Di = !0, {
          kind: "joined",
          game: Pi
        }
      } catch (Vi) {
        if (Vi instanceof DOMException && "AbortError" === Vi.name || Ii()) return {
          kind: "YU"
        };
        if (pP) return {
          kind: "stopped"
        };
        if (bS && (bS = !1, await mi().catch((ii => {
            console.warn(`${HI} the cached traffic code could not be dropped`, ii)
          }))), !uD && null === await zv) return {
          kind: "stopped"
        };
        if (Vi instanceof tu.b) return Ri(Vi, performance.now() - Zi), {
          kind: "failed",
          error: Vi,
          reloading: !1
        };
        const ii = Vi instanceof Du.d && Vi.code === ei.d.outdatedVersion.code,
          ui = () => null === sS,
          Ui = await AX({
            site: SR.JOIN_SITE,
            error: Vi,
            outdated: ii
          }, (() => {
            Ri(Vi, performance.now() - Zi)
          }), {
            stillWanted: ui
          });
        return {
          kind: "failed",
          error: Vi,
          reloading: Ui
        }
      } finally {
        var ni;
        Di || Pi.end(), Mm.c.releaseHold(Si);
        const ii = null === (ni = vi) || void 0 === ni ? void 0 : ni.release();
        ii && (0, SR.reportUnusedSeat)(ii, Pv)
      }
    }

    function QD(ii) {
      return ii ? function(ii, ui) {
        const Ui = ii.room.metadata;
        if ("object" !== typeof Ui || null === Ui || !("lightingOverride" in Ui)) return;
        const ei = Ui.lightingOverride;
        return "boolean" === typeof ei ? ei : null === ei ? ui : void 0
      }(ii, qu.c.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function zD(ii, ui) {
      return ii.stack = ui.stack, ii
    }

    function YD(ii) {
      return ii.session ? hv.forJoin(ii.session.gameNameWithVariation) : Promise.resolve()
    }

    function dD(ii, ui) {
      hv.ahead(ii, ui)
    }

    function sD(ii, ui) {
      return (0, XU.n)(ui), new Promise(((Ui, ei) => {
        const Ri = () => {
          ei((0, XU.f)(ui))
        };
        ui.addEventListener("abort", Ri, {
          once: !0
        }), ii.then((ii => {
          ui.removeEventListener("abort", Ri), Ui(ii)
        }), (ii => {
          ui.removeEventListener("abort", Ri), ei(ii)
        }))
      }))
    }

    function OD() {
      tD(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function tD(ii) {
      var ui, Ui, ei;
      let Ri = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Wi;
      (null !== sS && rD(), wZ(null === ii ? "left" : "replaced"), null === ii && nP.done(), null === (ui = QP) || void 0 === ui || ui.left(), function() {
        const ii = nS;
        null !== ii && mZ(ii, "left")
      }(), null === Ov || Ov.left) || (Ov.left = !0, null === (Wi = (0, Uu.k)()) || void 0 === Wi || Wi.socketLeft(), (0, Di.p)({
        websocketUrl: null
      }));
      tS && (0, XU.i)(tS, new DOMException("the join was left", "AbortError")), VD(null !== ii), null === (Ui = Av) || void 0 === Ui || Ui.leave();
      const mi = sS;
      null !== ii && Mm.c.setGame(ii.game), kD(null, null !== (ei = null === ii || void 0 === ii ? void 0 : ii.controller) && void 0 !== ei ? ei : null), (0, wm.e)().leave(Ri), null === mi || void 0 === mi || mi.leave(), null === ii && (hD = !0, gD()), nD(0), (0, GU.f)()
    }

    function TD() {
      return null !== lv && 0 !== (lv.headerWord(Se._.LoadSteps) & Se.kb.PlayerBound) && vX() && !FP.isShown()
    }

    function qD() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const ui = performance.now();
      return (0, Je.h)(ii, ui - xS, ui - aS)
    }
    let hD = !1;

    function gD() {
      const ii = lv;
      !hD || IS || MP || (hD = !1, pP || null === ii || ii.isStopped || ii.releaseLeftGame())
    }

    function rD() {
      if (null !== PP) try {
        PP.joinedGameChanging()
      } catch (ii) {
        NZ(ii)
      }
    }

    function kD(ii, ui) {
      if (null !== ui && ui !== tS && (cP = document.hidden), null === ii) oP.end(), iP.left();
      else if (null === sS) {
        var Ui;
        oP.join(TD), iP.joined(performance.now(), !0 === (null === (Ui = Av) || void 0 === Ui ? void 0 : Ui.runsInJoinedGame()))
      }
      ii !== sS && rD(), sS = ii, tS = ui, NP.joined(ii), null === sS && null === tS || (hD = !1), null === sS && null === tS && Mm.c.setGame(void 0)
    }

    function jD(ii) {
      kD(ii, tS)
    }

    function nD(ii) {
      const ui = lv;
      return null !== CI && !pP && null !== ui && !ui.isStopped && (!!CI(Du.j, 0, (0, Du.z)(ii)) && (DS = !0, 0 === ii || IS || AZ(ui, !1, "all"), !0))
    }

    function VD() {
      var ii, ui;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, zR.i)();
      const Ui = null !== (ii = null === (ui = jS) || void 0 === ui ? void 0 : ui.overflow) && void 0 !== ii ? ii : null;
      jS = null, null !== Ui && (0, SR.reportEventOverflow)(Ui, Pv)
    }

    function HD() {
      null !== sS || null !== tS ? OD(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : LD()
    }

    function ED(ii, ui) {
      console.warn(`${HI} the event buffer refused records in ${ui} frames (categories ${ii})`), pP || (null !== jS ? fD(jS, ii, ui) : null !== tS && function(ii, ui, Ui) {
        var ei;
        const Ri = function(ii, ui) {
          return null === ii ? "drop" : ii.activated ? "keep" : 0 !== (ui & Se.I.NetSession) ? "fail" : "drop"
        }((null === (ei = FS) || void 0 === ei ? void 0 : ei.join) === ii ? FS : null, ui);
        "keep" === Ri ? oS = {
          mask: ui,
          frames: Ui
        } : "fail" === Ri && (0, XU.i)(ii, new Error("the join's net session was lost to an event overflow"))
      }(tS, ii, ui))
    }

    function fD(ii, ui, Ui) {
      const ei = ii.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      ei.frames += Ui, ei.acks++, ei.mask |= ui;
      const Ri = function(ii, ui, Ui) {
        if (0 === (ii & Se.I.NetSession)) return "none";
        const ei = null !== ui.rejoinedAt && Ui - ui.rejoinedAt < Sm;
        return null === ui.rejoin || ei ? "fail" : "rejoin"
      }(ui, ii, performance.now());
      "none" !== Ri && queueMicrotask((() => {
        if (jS !== ii) return;
        const ui = "rejoin" === Ri && qD();
        ei.outcome = ui ? "rejoined" : "failed", xD(function(ii, ui) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ii,
            automaticallyReconnect: ui,
            requiresRefresh: !1
          }
        }(null !== ii.rejoin, ui), ii.rejoin, ui), OD(), ui && (cS = performance.now())
      }))
    }

    function ND() {
      AP && function(ii, ui) {
        let {
          mesh: Ui,
          worldgen: ei,
          modelPool: Ri
        } = ii;
        "landingPage" === ui ? (null === Ui || void 0 === Ui || Ui.stopWorkers(), null === ei || void 0 === ei || ei.stopWorker(), null === Ri || void 0 === Ri || Ri.stopWorkers()) : ((0, qu.g)(ui) || "inGame" === ui) && (null === Ui || void 0 === Ui || Ui.restartWorkers(), null === Ri || void 0 === Ri || Ri.startWorkers())
      }({
        mesh: rv,
        worldgen: Tv,
        modelPool: yv
      }, qu.c.get("gameState"))
    }

    function yD(ii) {
      MP = ii, bP && KD(bP, ii), gD()
    }

    function KD(ii, ui) {
      ii.style.visibility = ui ? "visible" : "hidden"
    }

    function cD(ii) {
      var ui;
      const Ui = ii.roomName,
        ei = null !== (ui = ii.joinOptions.lobbyName) && void 0 !== ui ? ui : null;
      return () => {
        ZD(Ui, ei)
      }
    }

    function oD() {
      return Ui.e(160).then((() => Ui(55511))).then((ii => {
        let {
          invalidateGuestTrafficCode: ui
        } = ii;
        return ui()
      })).catch((ii => {
        console.warn(`${HI} the cached traffic code could not be dropped`, ii)
      }))
    }

    function FD(ii, ui, Ui) {
      var Ri, Wi, mi;
      let li = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (pP) return;
      if ((null === (Ri = jS) || void 0 === Ri ? void 0 : Ri.conn) !== ii) return void(null !== tS && wS.set(ii, {
        code: ui,
        reason: Ui
      }));
      wZ("lost");
      const Gi = (null === (Wi = fP) || void 0 === Wi ? void 0 : Wi.conn) !== ii,
        {
          rejoin: Ii,
          game: vi,
          joinedAt: Si
        } = jS;
      VD(), WZ();
      const Pi = (0, Su.g)(ui, (0, Zm.f)(ii));
      if (console.info(`${HI} the game's connection closed with code ${ui} (${null!==(mi=Pi.name)&&void 0!==mi?mi:"unrecognised"})`), ui === ei.d.gameOrPluginKick.code || li || (0, SR.reportDisconnect)(Pi, Pv, {
          closeReason: Ui,
          sinceJoinedMs: performance.now() - Si,
          game: vi
        }), Pi.requiresRefresh) {
        const ii = "outdatedVersion" === Pi.name,
          Ui = new Error(`the game's connection closed with code ${ui}`),
          ei = () => null === jS && null === tS;
        return void AX({
          site: SR.JOIN_SITE,
          error: Ui,
          outdated: ii
        }, (() => {
          ei() && xD(Pi, null, !1)
        }), {
          stillWanted: ei
        })
      }
      const Di = Pi.canReconnect ? Ii : null,
        Zi = null !== Di && (Pi.automaticallyReconnect || Gi && cP && "inactivity" === Pi.name) && qD(ui);
      xD(Pi, Di, Zi)
    }

    function xD(ii, ui, Ui) {
      var Ri;
      let Wi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (BP) return;
      Mm.c.unwantedLeave(Ui && null !== ui && 0 === MS.size), null === (Ri = AS) || void 0 === Ri || Ri.abort();
      const mi = new AbortController;
      AS = mi;
      const li = null === ui ? null : () => {
        mi.signal.aborted || (mi.abort(), ui())
      };
      if (Ui && null !== li) {
        const ui = ii.code === ei.d.roomOutOfMemory.code;
        xS = performance.now(), ui && (aS = xS);
        const Ui = new BU.b(Je.c, (() => {
          xS = performance.now(), ui && (aS = xS), li()
        }));
        mi.signal.addEventListener("abort", (() => {
          Ui.stop()
        }))
      }
      const Gi = {
        code: ii.code,
        name: ii.name,
        reason: ii.reason,
        reasonKey: Wi.reasonKey,
        reconnect: li,
        reconnecting: Ui,
        requiresRefresh: ii.requiresRefresh,
        canPlayAgain: Wi.canPlayAgain
      };
      if (MS.size > 0)
        for (const ei of [...MS]) try {
          ei(Gi)
        } catch (Ii) {
          console.error(`${HI} an unwanted-leave listener threw`, Ii)
        } else Au((0, yu.l)(ii, null !== li, Ui), mi.signal).then((ui => {
          ui && (null !== li ? li() : ii.requiresRefresh && (0, Tu.f)())
        }))
    }
    const aD = {
      attachSocket: ii => pD(ii),
      onConnection: ii => (BS.add(ii), () => {
        BS.delete(ii)
      }),
      sendRaw: (ii, ui) => {
        const Ui = Ov;
        return null !== Ui && Ui.conn === ii && DX(Ui, ui)
      },
      leaveRoom: nD,
      closeSocket: ii => {
        var ui;
        (null === (ui = Ov) || void 0 === ui ? void 0 : ui.conn) === ii && LD()
      },
      flushNet: CD
    };

    function AD(ii) {
      var ui;
      let {
        aux: Ui,
        payload: ei
      } = ii;
      null === (ui = lv) || void 0 === ui || ui.queueOptions(Ui, ei)
    }

    function MD(ii, ui) {
      AD(function(ii, ui) {
        return Ql = ii ? {
          preventMovement: ui
        } : null, ii ? zl(ui) : {
          aux: ve.Bc.AdEnd,
          payload: Xl
        }
      }(ii, ui))
    }

    function bD(ii) {
      var ui;
      zS = ii, null === (ui = lv) || void 0 === ui || ui.setUiPrefs(ii)
    }

    function JD(ii, ui) {
      Sv.setMaster(ii, ui)
    }

    function wD(ii) {
      var ui;
      YS = ii, null === (ui = lv) || void 0 === ui || ui.setEnvPrefs(ii)
    }

    function BD(ii) {
      var ui;
      dS = ii, null === (ui = lv) || void 0 === ui || ui.setLookPrefs(ii)
    }

    function pD(ii) {
      var ui;
      let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ii.url).origin,
        ei = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ii.readyState === WebSocket.CLOSING || ii.readyState === WebSocket.CLOSED) return console.warn(`${HI} a closing or closed socket can't be attached`), null;
      const Ri = lv;
      if (!Ri || Ri.isStopped) return console.warn(`${HI} no core is running to attach a socket to`), ii.close(), null;
      if (null === (0, Uu.k)()) return console.warn(`${HI} the game has not started to attach a socket to`), ii.close(), null;
      if (Lv > ve.N) return console.warn(`${HI} this core has attached all the sockets it can; reload to play on`), ii.close(), null;
      if (DS && !IS && (AZ(Ri, !1, "all"), Ri.isStopped || pP)) return ii.close(), null;
      LD();
      const Wi = Lv++;
      if (!SZ(Ri, "open", Wi, ei ? ve.zc.Resume : 0)) return ii.close(), null;
      ei || iu.e.reset(), FS = null === tS ? null : {
        join: tS,
        conn: Wi,
        activated: !1
      }, ii.binaryType = "arraybuffer";
      const mi = new RR((() => {
          ! function(ii, ui) {
            if (Ov !== ui || ii.isStopped || null === UZ(ui, xI)) return;
            ui.detach(), Ov = null, uZ(ii, ui, xI, "", !0), ui.ws.close()
          }(Ri, li)
        })),
        li = {
          ws: ii,
          conn: Wi,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: ei,
          token: null,
          detach: () => {
            mi.dispose(), ii.removeEventListener("message", Gi), ii.removeEventListener("open", Ii), ii.removeEventListener("close", vi)
          }
        },
        Gi = ii => {
          if (ii.data instanceof ArrayBuffer) {
            var ui;
            const Ui = new Uint8Array(ii.data);
            mi.heard(), li.token = null !== (ui = (0, WR.c)(Ui)) && void 0 !== ui ? ui : li.token,
              function(ii, ui, Ui) {
                fX(ii, (() => {
                  ii.rings.net.writeFrame(ui, Ui) || ii.crash(Fe.t, `a socket frame of ${Ui.byteLength} bytes did not fit the net-in ring`)
                }));
                const ei = ii.rings.net.cursor >= FI;
                !FX() && (ei || ii.netWrittenSinceFrame >= oI) && AZ(ii, !1, document.hidden ? "all" : "budget", !0, "socket");
                aX(ii)
              }(Ri, Wi, Ui)
          }
        },
        Ii = () => {
          ei || (0, Xi.U)("wasm_socket_open", performance.now());
          for (const ui of li.pending.splice(0)) ii.send(ui);
          li.pendingBytes = 0
        },
        vi = ii => {
          if (Ov === li && Ri.rings.net.cursor > 0 && AZ(Ri, !1, "all"), Ov === li) {
            if (li.detach(), Ov = null, uZ(Ri, li, ii.code, ii.reason) || iZ(Ri, li)) return;
            SZ(Ri, "close", Wi), eZ(Wi, li.left), FD(Wi, ii.code, ii.reason)
          }
        };
      return ii.addEventListener("message", Gi), ii.addEventListener("open", Ii), ii.addEventListener("close", vi), Ov = li, null === (ui = (0, Uu.k)()) || void 0 === ui || ui.socketAttached(Wi), (0, Di.p)({
        websocketUrl: Ui
      }), Wi
    }

    function LD() {
      const ii = Ov;
      if (!ii) return;
      const ui = lv,
        Ui = ii.resume;
      Ui && (CD(), Ov !== ii) || (Ov = null, ii.detach(), ii.ws.close(), null !== ui && (iZ(ui, ii) || Ui && uZ(ui, ii, aI)) || (null !== ui && SZ(ui, "close", ii.conn), eZ(ii.conn, ii.left)))
    }

    function CD() {
      const ii = lv;
      null !== ii && !ii.isStopped && !pP && !IS && ii.rings.net.cursor > 0 && AZ(ii, !1, "all")
    }

    function iZ(ii, ui) {
      var Ui;
      if (!ui.resume) return !1;
      const ei = nS;
      return null !== ei && null !== ui.token && "" !== ui.token && (ei.pendingHold = {
        conn: ui.conn,
        token: `${ei.roomId}:${ui.token}`
      }), SZ(ii, "close", ui.conn), null === (Ui = (0, Uu.k)()) || void 0 === Ui || Ui.socketDetached(ui.conn), !0
    }

    function uZ(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Wi = UZ(ui, Ui);
      if (null === Wi) return !1;
      const {
        held: mi,
        token: li,
        game: Gi,
        joinedAt: Ii
      } = Wi;
      if (!SZ(ii, "close", ui.conn, ve.T.Held)) return !0;
      console.warn(`${HI} the game's connection ${Ri?"went silent":`dropped with code ${Ui}`}, holding it`);
      const vi = {
        closeReason: ei,
        sinceJoinedMs: performance.now() - Ii,
        game: Gi
      };
      return (0, SR.reportDisconnect)((0, Su.g)(Ui), Pv, vi, Ri ? "silent" : void 0), mi.heldConn = ui.conn, mi.dropCode = Ui, mi.pendingHold = {
        conn: ui.conn,
        token: `${mi.roomId}:${li}`
      }, IS || AZ(ii, !1, "all"), !0
    }

    function UZ(ii, ui) {
      const Ui = nS,
        Ri = jS,
        Wi = ii.token;
      return null === Ui || null === Ri || pP || ii.left || Ri.conn !== ii.conn || null === Wi || "" === Wi ? null : (0, ei.h)(ui) && Ui.resume.canHoldSeat() ? {
        held: Ui,
        token: Wi,
        game: Ri.game,
        joinedAt: Ri.joinedAt
      } : null
    }

    function eZ(ii, ui) {
      var Ui;
      null === (Ui = (0, Uu.k)()) || void 0 === Ui || Ui.closeGame(ii), (0, Zl.e)().close(ii), ui || (0, Di.p)({
        websocketUrl: null
      })
    }

    function RZ() {
      const ii = KS;
      if (null === ii) return;
      const ui = (0, Uu.k)();
      pP || null === ui || ui.qN(ii) ? KS = null : performance.now() - ZS.pause >= JI && (ZS.pause = performance.now(), console.warn(`${HI} the cmd ring had no room for SetPaused(${ii}): written before the next frame`))
    }

    function WZ() {
      const ii = nS;
      nS = null, null === ii || void 0 === ii || ii.resume.dispose()
    }

    function mZ(ii, ui) {
      var Ui, ei;
      const {
        heldConn: Ri
      } = ii, Wi = ii.resume.resumingConn;
      ii.heldConn = 0, ii.pendingHold = null, nS === ii && (nS = null), "left" === ui ? ii.resume.leave() : ii.resume.dispose(), 0 === yS || (null === (Ui = Ov) || void 0 === Ui ? void 0 : Ui.conn) !== yS || "left" === ui && (null === (ei = sS) || void 0 === ei ? void 0 : ei.conn) === yS || vZ(yS), "gaveUp" === ui && 0 !== Wi && vZ(Wi), 0 !== Ri && "refused" !== ui && (console.info(`${HI} the game held through its drop ${"left"===ui?"was left":"is given up"}`), null === lv || lv.isStopped || SZ(lv, "close", Ri), eZ(Ri, !1))
    }

    function lZ(ii, ui) {
      const Ui = ui.indexOf(":");
      return {
        roomId: Ui < 0 ? ii.roomId : ui.slice(0, Ui),
        roomToken: ui.slice(Ui + 1)
      }
    }

    function GZ(ii) {
      (0, Yi.logClientMeasurement)("join_preload", ii, {
        client: "wasm"
      })
    }

    function IZ(ii) {
      var ui;
      VS = ii;
      const Ui = ii.replayOffer && NS !== ii.conn;
      fS = Ui ? ii.conn : 0, HS = Ui || ES.has(ii.conn) ? 0 : ii.conn, Fi.admitted(), ii.conn === yS && (yS = 0);
      const ei = nS;
      null !== ei && (null === (ui = jS) || void 0 === ui ? void 0 : ui.conn) === ii.conn && ei.resume.onInitialInfo(ii)
    }

    function vZ(ii) {
      var ui;
      const Ui = Ov;
      (null === Ui || void 0 === Ui ? void 0 : Ui.conn) === ii && (Ui.left = !0, null === (ui = (0, Uu.k)()) || void 0 === ui || ui.socketLeft(), (0, Di.p)({
        websocketUrl: null
      }), nD(ii) ? setTimeout((() => {
        Ov === Ui && LD()
      }), Du.f) : LD())
    }

    function SZ(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Ri = !1;
      return fX(ii, (() => {
        const {
          net: Wi
        } = ii.rings;
        Ri = "open" === ui ? Wi.writeOpen(Ui, ei) : Wi.writeClose(Ui, ei), Ri || ii.crash(Fe.t, `a socket ${ui} did not fit the net-in ring`)
      })), Ri
    }

    function PZ(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Wi = "noContext" === ui ? "noContext" : "blockedAfterLoss" === ui ? "graphicsLost" : ii;
      (0, SR.showUnsupported)(Wi, "unsupported", Ui, {
        ...ei,
        decline: ui
      }, Ri)
    }
    const DZ = 1500;

    function ZZ(ii) {
      return (0, qe.G)(ii) && (0, qe.I)(ii)
    }
    const XZ = "wasmNoContextWaited";

    function QZ(ii, ui) {
      const Ui = (0, qe.I)(ii),
        ei = Ui ? (0, qe.Zb)() : "",
        Ri = (0, qe.Bb)(ei) || ui && !(0, qe.Fb)(ei) ? "blockedAfterLoss" : Ui ? "noContext" : "unsupported",
        Wi = `No WebGPU or WebGL2, and WebGL1 lacks ${ii.missing.join(", ")}`;
      return {
        decline: Ri,
        detail: "" === ei ? Wi : `${Wi}; ${ei}`,
        details: {
          missing: ii.missing.join(",")
        },
        retries: "unsupported" !== Ri && AP
      }
    }
    const zZ = "; again after a reload";

    function YZ() {
      try {
        XX()
      } catch (ii) {
        console.warn(`${HI} stopping before the reload threw`, ii)
      }
    }

    function dZ(ii) {
      console.warn(`${HI} ${ii}: reloading once more onto the wasm client`), (0, Gl.u)(), (0, SR.flushCrashReports)(Tu.c).then(Tu.f, Tu.f)
    }

    function sZ() {
      return AP && "address" !== WU.r.reason
    }

    function OZ(ii, ui, Ui, ei) {
      return RP(ii, ui, Ui, ei)
    }

    function tZ() {
      null === lP || null === lv || lv.isStopped || pP || null !== cv || null === CI || (cv = lP(CI, hZ, gZ().follow))
    }

    function TZ() {
      var ii, ui, Ui;
      return null !== (ii = null === (ui = Iv) || void 0 === ui || null === (Ui = ui.textures) || void 0 === Ui ? void 0 : Ui.files()) && void 0 !== ii ? ii : null
    }

    function qZ(ii) {
      gZ().follow((ui => {
        null !== ui && Promise.all([Promise.all([Ui.e(297), Ui.e(63)]).then((() => Ui(55562))), (0, Gl.Q)()]).then((ii => {
          let [{
            followPagePackFiles: Ui
          }, ei] = ii;
          const Ri = null === ei || (0, qe.G)(ei) ? "webgl" : ei.backend;
          Ui(ui, Am.e, Ri, (ii => {
            Am.e.setPageFiles(ii)
          }), hZ)
        }), (ui => {
          console.warn(`${HI} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, ui), ii()
        }))
      }))
    }

    function hZ(ii, ui) {
      console.warn(`${HI} ${ii}`, ui)
    }

    function gZ() {
      return Gv ??= new Vl({
        load: ii => Promise.all([Ui.e(297), Ui.e(78)]).then((() => Ui(55567))).then((ui => {
          let {
            startPageTexturePackFeed: Ui
          } = ui;
          return Ui(hZ, ii)
        })),
        store: Mi.g,
        report: ii => {
          zv.then((() => {
            (0, SR.reportTexturePackFeedLoadFailure)(ii, Pv)
          }))
        }
      }), Gv
    }
    const rZ = ii => gZ().follow(ii);

    function kZ() {
      return gZ().loaded()
    }
    const jZ = function(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Ri = 0;
        return async function(Wi, mi) {
          let li = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Gi = ++Ri,
            Ii = ei() + ui,
            vi = await
          function(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((ei => {
              const Ri = setTimeout((() => {
                ei(null), ii.then((ii => {
                  null !== ii && (ii.joinedWithout(), Ui(ii))
                }))
              }), ui);
              ii.then((ii => {
                clearTimeout(Ri), ei(ii)
              }))
            }))
          }(ii(Wi), ui, (ii => {
            Gi === Ri && li() && mi(ii, ei() + ui).catch((ii => {
              Ui("the texture pack step after the join failed", ii)
            }))
          }));
          return null === vi ? null : mi(vi, Ii)
        }
      }((ii => (0, Ju.j)(ii) ? gZ().request() : gZ().forJoin()), nl.e, hZ),
      nZ = function(ii, ui) {
        let Ui = !1;
        return {
          setGamePackConfirm: ii => {
            Ui = null !== ii, ui(ii)
          },
          packStep: (ui, ei, Ri) => ii(ui, ei, (() => Ui && Ri()))
        }
      }(jZ, (ii => {
        gZ().setGamePackConfirm(ii)
      }));

    function VZ(ii) {
      nZ.setGamePackConfirm(ii)
    }

    function HZ() {
      if (pP || null !== PP || null === GP || null === SP) return;
      const {
        backend: ii,
        canvas: ui,
        fallbackReason: Ui,
        adapterVendor: ei
      } = SP, Ri = GP;
      GP = null;
      try {
        PP = Ri({
          backend: ii,
          canvas: ui,
          fallbackReason: Ui,
          adapterVendor: ei,
          joinedGame: () => pP ? null : sS,
          canSend: () => !pP && null !== sS && sS.conn === HS,
          inGame: fZ,
          inFrame: () => IS,
          shaderPackReach: () => {
            var ii, ui;
            return null !== (ii = null === (ui = Av) || void 0 === ui ? void 0 : ui.reachInJoinedGame()) && void 0 !== ii ? ii : null
          },
          shaderPackImpl: () => {
            var ii, ui;
            return null !== (ii = null === (ui = Av) || void 0 === ui ? void 0 : ui.implInJoinedGame()) && void 0 !== ii ? ii : null
          },
          shaderPackSpotFrames: () => {
            var ii, ui;
            return null !== (ii = null === (ui = lv) || void 0 === ui ? void 0 : ui.shaderPackSpotFrames()) && void 0 !== ii ? ii : null
          },
          iJ: () => ov,
          msaa: () => vP > 1,
          writeCmd: (ii, ui, Ui) => null !== CI && CI(ii, ui, Ui),
          sendWrittenCmds: xZ,
          takeFailedMeshJobs: () => {
            var ii, ui;
            return null !== (ii = null === (ui = rv) || void 0 === ui ? void 0 : ui.takeFailedMeshJobs()) && void 0 !== ii ? ii : 0
          },
          readLoadCounts: ii => {
            var ui, Ui;
            return null !== (ui = null === (Ui = lv) || void 0 === Ui ? void 0 : Ui.readLoadCounts(ii)) && void 0 !== ui && ui
          },
          readWorldgenCounts: ii => {
            var ui, Ui;
            return null !== (ui = null === (Ui = lv) || void 0 === Ui ? void 0 : Ui.readWorldgenCounts(ii)) && void 0 !== ui && ui
          },
          mainStalled: (ii, ui, Ui, ei) => {
            (0, SR.reportMainStall)(ii, ui, Ui, ei, Pv)
          },
          RJ: ii => {
            var ui, Ui, ei;
            return null !== (ui = null === (Ui = UP) || void 0 === Ui || null === (ei = Ui.RJ) || void 0 === ei ? void 0 : ei.call(Ui, ii)) && void 0 !== ui ? ui : -1
          }
        })
      } catch (Wi) {
        console.error(`${HI} the frame telemetry didn't start`, Wi)
      }
    }

    function EZ(ii, ui) {
      try {
        var Ui, ei, Ri;
        const Wi = pS && null !== (Ui = null === (ei = lv) || void 0 === ei || null === (Ri = ei.lastHeader) || void 0 === Ri ? void 0 : Ri.renderPending) && void 0 !== Ui ? Ui : 0;
        ii && pS && null !== lv && (0, AW.l)() && (0, AW.s)(lv.headerWord(Se._.GpuTimed), lv.headerWord(Se._.GpuFrameUs)), (0, AW.o)(ui, ii, fZ() && !(null !== Ql), Wi)
      } catch (Wi) {
        (0, AW.J)(), console.error(`${HI} the quality steps stopped`, Wi)
      }
    }

    function fZ() {
      return null !== sS && fP === sS && !pP
    }

    function NZ(ii) {
      const ui = PP;
      PP = null;
      try {
        null === ui || void 0 === ui || ui.stop()
      } catch {}
      console.error(`${HI} the frame telemetry threw: it stops`, ii)
    }

    function yZ(ii) {
      var ui, Ui, ei, Ri;
      if ((0, Zl.e)().fire(ii), "message" === ii.type) {
        if (SS++, ii.Bv === ve.ld.ERROR && null !== tS) {
          var Wi;
          const {
            text: ui,
            dropsCache: Ui
          } = (0, Su.l)((new TextDecoder).decode(ii.payload));
          bS ||= Ui, (null === (Wi = FS) || void 0 === Wi ? void 0 : Wi.conn) === ii.conn && (JS = ui)
        } else if (ii.Bv === Se.Dc.ResumeComplete) {
          var mi;
          NS = ii.conn, ii.conn === fS && (fS = 0, HS = ES.has(ii.conn) ? 0 : ii.conn), null === (mi = nS) || void 0 === mi || mi.resume.onResumeComplete(ii.conn)
        }
        return
      }
      ii.phase === ve.W.Left ? PS = ii.conn : ii.phase === ve.W.Activated && (null === (ui = FS) || void 0 === ui ? void 0 : ui.conn) === ii.conn ? FS.activated = !0 : ii.phase === ve.W.Resumed ? function(ii) {
        var ui, Ui;
        yS = ii;
        const ei = nS;
        if (null === ei || 0 === ei.heldConn || (null === (ui = Ov) || void 0 === ui ? void 0 : ui.conn) !== ii || !Ov.resume || null === jS) return;
        console.info(`${HI} the game resumed on conn ${ii}, waiting for its InitialInfo`);
        const Ri = ei.heldConn;
        ei.heldConn = 0, Ov.resume = !1, jS.conn = ii, (null === (Ui = gS) || void 0 === Ui ? void 0 : Ui.conn) === Ri && (gS = {
          conn: ii,
          info: gS.info
        }), iu.e.apply({
          shopInfo: null,
          _shopVersion: wu.d
        })
      }(ii.conn) : ii.phase === ve.W.Held ? function(ii) {
        var ui;
        const Ui = nS,
          ei = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.pendingHold) && void 0 !== ui ? ui : null;
        if (null !== Ui && null !== ei && ei.conn === ii) return Ui.pendingHold = null, Ui.heldConn = ii, yS = 0, console.warn(`${HI} the core holds the game, reconnecting`), void Ui.resume.onDropped(ei.token);
        if (ii === yS) {
          yS = 0;
          const ui = lv;
          null === ui || ui.isStopped || (console.info(`${HI} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), SZ(ui, "close", ii))
        }
      }(ii.conn) : ii.phase === ve.W.Closed && (null === (Ui = nS) || void 0 === Ui || null === (ei = Ui.pendingHold) || void 0 === ei ? void 0 : ei.conn) === ii.conn && (nS.heldConn === ii.conn ? function(ii) {
        const ui = ii.heldConn,
          Ui = ii.dropCode;
        mZ(ii, "refused"), console.info(`${HI} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          eZ(ui, !1), FD(ui, Ui, "", !0)
        }))
      }(nS) : nS.pendingHold = null), ii.phase !== ve.W.Held && ii.phase !== ve.W.Left && ii.phase !== ve.W.Closed || (ES.add(ii.conn), ii.conn === HS && (HS = 0));
      const li = Object.keys(ve.W).find((ui => ve.W[ui] === ii.phase)),
        Gi = 0 === ii.code ? "" : ` (code ${ii.code})`;
      console.info(`${HI} conn ${ii.conn}: ${null!==li&&void 0!==li?li:ii.phase}${Gi}, ${SS} raw messages so far`), (null === (Ri = sS) || void 0 === Ri ? void 0 : Ri.conn) !== ii.conn || ii.phase !== ve.W.Left && ii.phase !== ve.W.Closed || jD(null), hS !== ii.conn || ii.phase !== ve.W.Left && ii.phase !== ve.W.Closed || (hS = null, null === sS && null === tS && Mm.c.setGame(void 0));
      for (const vi of [...BS]) try {
        vi(ii.conn, ii.phase, ii.code)
      } catch (Ii) {
        (0, Pe.l)(Ii, `${HI} a connection listener threw`)
      }
    }

    function KZ(ii, ui, Ui, ei, Ri, Wi) {
      var mi;
      if ((0, Gl.g)()) return;
      const li = ui === ve.wd.WEBGPU,
        Gi = ei === ve.wd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        Ii = ei === ve.wd.RESTORE_LOST,
        vi = (0, ge.g)(UP),
        Si = li && "lost" === Gi && function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, TU.m)((0, OU.i)()),
            Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== ui || void 0 === ii || !(0, jU.n)(ii)) && (0, mU.c)(VU, Ui, HU)
        }(null === vi || void 0 === vi ? void 0 : vi.message),
        Di = li && (0, TU.p)(CS.adapter, Ui, "lost" === Gi, Ii && !Si);
      null === (mi = ZP) || void 0 === mi || mi.reload(li, Ui, Gi, null === vi || void 0 === vi ? void 0 : vi.message);
      const Zi = li && !Si ? (0, qe.Hb)(Gi, Ri, vi) : null;
      if (null !== Zi) {
        (0, SR.countRenderLost)(Gi, vi, CS);
        const ui = void 0 === vi ? "" : ` (${vi.message})`;
        return void ii.crash(SR.RENDER_RELOAD_SITE, new Error(`${(0,SR.renderReloadMessage)("webgpu",Gi,Ui)} and ${Zi}${ui}`))
      }
      const Xi = li ? "webgpu" : "webgl1" === Wi ? "webgl1" : "webgl";
      if ("lost" === Gi && (0, Gl.A)(), !li) {
        if (xP.gaveUp(), !(0, WU.m)()) {
          (0, SR.countRenderLost)(Gi, vi, CS);
          const ui = void 0 === vi ? "" : ` (${vi.message})`;
          return void ii.crash(SR.RENDER_RELOAD_SITE, new SR.GraphicsLostError(`${(0,SR.renderReloadMessage)(Xi,Gi,Ui)} and ${WU.e}${ui}`))
        }
        console.warn(`${HI} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, SR.reportRenderReload)(Xi, Ui, Pv, {
        from: "game",
        cause: Gi,
        restoreLost: Ii,
        adapterRemembered: Di,
        error: vi,
        context: CS,
        session: kX(ii.sunShadowsHeld()),
        hiddenRestores: EU.c.restored,
        hiddenKillRetry: Si,
        hiddenRestoreFallback: ei === ve.wd.LOST ? EU.c.fallback : null
      }), (0, Gl.u)();
      const Qi = (0, Pi.f)();
      let zi = !1;
      const Yi = () => {
        zi || (zi = !0, li && "lost" !== Gi ? FZ() : aP.reload(FZ, li))
      };
      let di = null;
      const si = (0, Pi.s)((() => {
        null !== di && clearTimeout(di), Qi ? setTimeout(Yi, oZ) : Yi()
      }));
      !zi && Qi && (di = setTimeout((() => {
        si(), Yi()
      }), cZ))
    }
    const cZ = 9e4,
      oZ = 1e3;

    function FZ() {
      (0, Gl.u)(), aP.forget(), null === sS && null === tS || (0, HR.f)(), queueMicrotask((() => {
        YZ(), (0, SR.flushCrashReports)(Tu.c).then(Tu.f, Tu.f)
      }))
    }

    function xZ() {
      const ii = lv;
      null === ii || ii.isStopped || null === Ov || IS || !ii.hasPendingCommands() || AZ(ii, !1, "budget")
    }

    function aZ(ii) {
      var ui;
      const Ui = sS;
      ii.persisted || null === Ui || (null === (ui = Ov) || void 0 === ui ? void 0 : ui.conn) !== Ui.conn || Ov.left || Ui.leave()
    }

    function AZ(ii, ui, ei) {
      let Ri = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const mi = IS;
      IS = !0;
      try {
        const li = ii.rings.net.cursor >= FI;
        li && "all" !== ei && !document.hidden && OX("backlog", `a shown tab's net-in is ${ii.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ii, ui, ei, Ri, Wi, mi) {
          var li, Gi, Ii, vi, Si;
          if (pP) return !1;
          const Pi = "animationFrame" === Wi && !mi,
            Di = performance.now();
          if (fX(ii, bZ), pP || ii.isStopped) return !1;
          SX() && Bv("modelsIn");
          RZ(), Cv = performance.now();
          const Zi = Cv;
          PS = null, DS = !1, (0, uu.R)(), null === (li = Ev) || void 0 === li || li.beforeFrame(), Rm(Cv, ii), (0, uu.J)(Cv, JZ), GS = !0;
          const Qi = ui && vX();
          var Yi;
          null !== Dv && null !== EU.c.beforeFrame(Dv, Cv, "game", Qi) && (null === (Yi = uP) || void 0 === Yi || Yi(ii));
          let di;
          const si = RS;
          RS = Pi ? eS : US;
          try {
            di = ii.frame(Cv, Qi, ei)
          } finally {
            GS = !1, RS = si
          }
          if (!di) return !1;
          const Oi = ii.lastFrameKind;
          null === (Gi = ZP) || void 0 === Gi || Gi.frame(ii, Oi, {
            enteredMs: Di,
            coreStartMs: Zi,
            caller: Wi,
            netAll: ei,
            nested: mi,
            skippedAnimationFrames: vS
          }), mi || (vS = 0);
          IP.observe(null !== (Ii = null === (vi = ii.lastHeader) || void 0 === vi ? void 0 : vi.chunksCancelled) && void 0 !== Ii ? Ii : 0);
          const ti = (0, rU.d)(Oi);
          (function(ii) {
            null !== eG && eG.afterFrame(performance.now(), ii)
          })(ti), null === (Si = XP) || void 0 === Si || Si.frame(ii, Cv), ui && (KP = ti);
          ti && ((0, UU.e)(), (0, OU.b)(Cv), WS = Cv, jP.frame(Cv), oP.end());
          !mi && (0, AW.l)() && (0, AW.w)(performance.now() - Zi, Pi);
          if (null !== PP) try {
            PP.frameRan(ii, Cv, performance.now(), Oi)
          } catch (qi) {
            NZ(qi)
          }
          "drawn" === Oi && IX() && function() {
            for (const ii of [...Wl]) ii()
          }();
          ii.forEachNetOut(PX);
          const Ti = Ov;
          null !== PS && (null === Ti || void 0 === Ti ? void 0 : Ti.conn) === PS && DX(Ti, Du.m);
          GX(ii), NP.watching && function(ii) {
            const ui = NP.frame(fP, ii.headerWord(Se._.LoadSteps));
            if (null === ui) return;
            setTimeout((() => {
              sS === ui && fP !== ui && (0, Xi.y)()
            }), 0)
          }(ii);
          (function(ii) {
            const ui = 0 !== (ii.headerWord(Se._.LoadSteps) & Se.kb.JoinPreload);
            ui !== qS && (qS = ui, (0, SR.setCrashAdPreload)(ui), (0, zR.S)())
          })(ii), ui && (! function(ii) {
            var ui, ei, Ri, Wi, mi;
            if (null === sS || !vX()) return;
            const li = ii.headerWord(Se._.LoadSteps);
            null === rP || fP === sS && !rP.frame(Cv, 0 !== (li & Se.mb.TerrainDrawn)) || (rP = null);
            null === kP || fP === sS && !kP.frame(Cv) || (kP = null);
            if (0 === (li & Se.kb.PlayerBound)) return;
            const Gi = ii.lastHeader,
              Ii = !pS || 0 === (null === Gi || void 0 === Gi ? void 0 : Gi.renderPending);
            !OP && Ii && (OP = !0, performance.mark(cI));
            if (fP === sS) return;
            const vi = null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.firstView) && void 0 !== ui ? ui : ve.ob.NotYet;
            if (pS && vi === ve.ob.NotYet) return void(0, cR.s)();
            if (sP && (!0 !== (null === (ei = (0, Uu.k)()) || void 0 === ei ? void 0 : ei.isSessionLive) || !Ii)) return;
            var Si;
            fP = sS, oP.shown(), (0, wm.e)().view(), pS && null !== jS && (0, Dm.f)(jS.game, null !== (Si = ii.firstViewTerrainCodes()) && void 0 !== Si ? Si : []);
            const Pi = sS;
            if (setTimeout((() => {
                if (sS === Pi) {
                  const ii = performance.now();
                  (0, cR.p)((() => {
                    sS === Pi && (0, Xi.w)(ii)
                  }))
                }
              }), 0), null === (Ri = Av) || void 0 === Ri || Ri.playable(), function() {
                clearTimeout(sv), sv = setTimeout((() => {
                  fZ() && KX((ii => {
                    let {
                      prefetchWorldgenWorker: ui
                    } = ii;
                    ui()
                  }))
                }), pI)
              }(), JU(Pi, cX), sP) return;
            sP = !0, nP.done(), jP.shown(), performance.mark(Yl.d), null === (Wi = XP) || void 0 === Wi || Wi.view(), (0, DW.q)("render") && Promise.all([Ui.e(105), Ui.e(66)]).then((() => Ui(7835))).then((ii => {
              let {
                renderDebugPlayable: ui
              } = ii;
              ui()
            }), (ii => {
              console.warn("The render debug topic didn't load", ii)
            }));
            const Di = Math.round(performance.now()),
              Zi = ii.readViewQueuedPrograms();
            null !== Zi && (0, Xi.U)("wasm_view_links", Di, (0, zi.yc)(Zi));
            const Qi = null === gP || null === qP ? 0 : Math.max(0, qP - gP),
              Yi = null === gP ? null : Math.max(0, Di - gP),
              di = pS ? ii.readFirstViewWait(Qi, null !== Yi && void 0 !== Yi ? Yi : 0) : null;
            null !== di && (0, Xi.T)(di);
            let si = null;
            if (pS && vi !== ve.ob.Drawn) {
              const ui = vi === ve.ob.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Ui
                } = WX(ii);
              if (console.warn(`${HI} playable at ${Di} ms on the first view's ${ui} backstop, ${Ui}: it wasn't drawn whole in time`), si = {
                  backstop: ui,
                  cause: Ui
                }, (0, Xi.U)("wasm_view_backstop", Di, `${ui}:${Ui}`), "held_draws" === ui && (kP = function(ii, ui) {
                  const Ui = lG(ii);
                  return (0, Xi.S)({
                    rows: Ui,
                    atView: !0
                  }), 1 === Ui.length && Ui[0].value.startsWith("held_n:") ? new mG(ii, ui) : null
                }((() => ii.takeHeldRows()), Di)), "long" === ui) {
                var Oi, ti;
                const ui = null !== (Oi = null === (ti = jS) || void 0 === ti ? void 0 : ti.game) && void 0 !== Oi ? Oi : "";
                rP = new ER.b((() => {
                  const {
                    cause: Ui,
                    census: ei
                  } = WX(ii);
                  (0, SR.reportFirstViewNoTerrain)(ui, Ui, ei, Pv), (0, RU.s)("noTerrain")
                }))
              }
            } else console.info(`${HI} playable at ${Di} ms${pS?"":" (no renderer)"}`);
            null === (mi = ZP) || void 0 === mi || mi.playable({
              at: Di,
              sinceBoundMs: Yi,
              rendererBound: pS,
              shownBy: si
            }), setTimeout(mP, 0), (0, PU.h)().catch((ii => {
              console.error(`${HI} item sprites didn't load, so item particles show the missing texture`, ii)
            })), fm.e.warm()
          }(ii), ti && null !== sS && 0 !== (ii.headerWord(Se._.LoadSteps) & Se.mb.MeshLanded) && (yP = sS), (0, Nm.m)(null !== sS && yP === sS && fP !== sS), (0, Nm.n)(null !== sS), (0, Nm.q)(null !== sS && fP === sS));
          (0, Fe.M)(ii, {
            worldgen: Tv,
            mesh: rv
          }),
          function(ii) {
            ii.forEachEvent(mm);
            for (const ui of Wm) try {
              (0, im.b)(ui)
            } catch (qi) {
              if ((0, Pe.h)(qi)) {
                ii.crashOn(Fe.i, qi);
                break
              }
              console.error(`${Um} an input action listener threw`, qi)
            }
            Wm.length = 0
          }(ii), Ri && (0, gU.b)();
          return !ii.isStopped
        }(ii, ui, "all" === ei || li, Ri, Wi, mi)
      } finally {
        IS = mi, mi || (uS = performance.now(), gD())
      }
    }

    function MZ(ii) {
      console.error(`${HI} a frame-start listener threw`, ii)
    }

    function bZ() {
      var ii, ui, Ui, ei;
      null === (ii = Nv) || void 0 === ii || ii.drain(CI, iv), null === (ui = Fv) || void 0 === ui || ui.drain(CI), null === (Ui = xv) || void 0 === Ui || Ui.drain(performance.now()), WP(CI), null === (ei = cv) || void 0 === ei || ei.drain()
    }

    function JZ(ii) {
      console.error(`${HI} a before-frame listener threw`, ii)
    }

    function wZ(ii) {
      var ui, Ui;
      const ei = lv;
      if (null === ei) return;
      if (CZ()) return void jP.shown();
      const Ri = jP.end(ii, performance.now());
      if (null === Ri) return;
      const {
        cause: Wi,
        census: mi,
        loadSteps: li
      } = WX(ei), Gi = {
        cause: Wi,
        bound: 0 !== (li & Se.kb.PlayerBound),
        preload: 0 !== (li & Se.kb.JoinPreload),
        startupLoaded: vX(),
        renderPending: null !== (ui = null === (Ui = ei.lastHeader) || void 0 === Ui ? void 0 : Ui.renderPending) && void 0 !== ui ? ui : 0,
        wait: ei.readFirstViewWait(0, 0),
        canvasEmpty: null !== SP && (0, fR.e)(SP.element, SP.canvas)
      };
      Gi.bound && null === Gi.wait && console.warn(`${HI} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, SR.reportFirstViewUnshown)(EP, Ri, Gi, mi, Pv), "hidden" !== ii && "pagehide" !== ii || (0, SR.flushCrashReports)(Tu.c)
    }

    function BZ() {
      document.hidden ? (cP = !0, wZ(LZ())) : jP.pageShown(performance.now())
    }

    function pZ() {
      wZ(document.hidden ? LZ() : "pagehide")
    }

    function LZ() {
      return (0, Ae.b)(performance.now()) ? "ad" : "hidden"
    }

    function CZ() {
      var ii;
      return !0 === (null === (ii = lv) || void 0 === ii ? void 0 : ii.isStopped) || pP || (0, Gl.g)()
    }

    function iX() {
      var ii, ui, Ui;
      return null !== (ii = null !== (ui = null === (Ui = jS) || void 0 === Ui ? void 0 : Ui.game) && void 0 !== ui ? ui : TS) && void 0 !== ii ? ii : ""
    }

    function uX() {
      VP || (VP = !0, nP.start(performance.now(), document.hidden, Zv && null !== lv ? "core_ready" : "boot") && (HP = !0, document.addEventListener("visibilitychange", eX), window.addEventListener("pagehide", RX), AP && (Gi.h.subscribe("leftPlayPage", (() => {
        UX("left")
      })), Gi.h.subscribe("joinFailed", (() => {
        nP.done()
      }))), (0, SR.warmCrashCounts)()))
    }

    function UX(ii) {
      var ui, Ui;
      if (CZ() || "left" !== ii && AP && !(0, ae.g)(window.location.pathname)) return void nP.done();
      const ei = performance.now(),
        Ri = nP.end(ii, ei);
      if (null === Ri) return;
      const Wi = null !== (ui = null === (Ui = (0, Pi.d)()) || void 0 === Ui ? void 0 : Ui.endedAt) && void 0 !== ui ? ui : null,
        mi = (0, Pi.f)() ? "showing" : null !== Wi && Wi >= ei - Ri.waitedMs ? "shown" : "none";
      (0, SR.reportBootUnshown)(iX(), Ri, {
        matchmaking: (0, IU.c)(),
        pack: (0, Qi.b)(),
        videoAd: mi
      }, Pv), "hidden" !== ii && "pagehide" !== ii || (0, SR.flushCrashReports)(Tu.c)
    }

    function eX() {
      document.hidden ? UX("hidden") : nP.pageShown(performance.now())
    }

    function RX() {
      UX(document.hidden ? "hidden" : "pagehide")
    }

    function WX(ii) {
      const ui = (0, Uu.k)(),
        Ui = (0, Uu.p)(),
        ei = null === ui || null === Ui ? null : Ui.readDrawCensus(ui.api),
        Ri = ii.headerWord(Se._.LoadSteps);
      return {
        cause: (0, ER.i)(Ri, ei),
        census: ei,
        loadSteps: Ri
      }
    }
    const mX = {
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

    function lX(ii) {
      return Object.entries(mX).filter((ui => {
        let [Ui] = ui;
        return 0 !== (ii & Se.mb[Ui])
      })).map((ii => {
        let [, ui] = ii;
        return ui
      }))
    }

    function GX(ii) {
      var ui;
      if (sP) return void
      function(ii) {
        var ui;
        const Ui = !0 === (null === (ui = FS) || void 0 === ui ? void 0 : ui.activated) ? FS.join : null,
          ei = TP.take(ii.headerWord(Se._.LoadSteps), {
            activated: Ui,
            joining: tS,
            joined: null !== sS
          });
        if (0 === ei) return;
        const Ri = performance.now();
        for (const Wi of lX(ei))(0, Xi.G)(Wi, Ri)
      }(ii);
      if (null === qP && vX() && (qP = performance.now()), null === sS || 0 === (ii.headerWord(Se._.LoadSteps) & Se.kb.PlayerBound) ? gP = null : gP ??= performance.now(), null === tS && null === sS) return;
      null === qP || hP || (hP = !0, (0, Xi.U)("wasm_startup_loaded", qP));
      let Ui = 0;
      null !== sS ? Ui = -1 : !0 === (null === (ui = FS) || void 0 === ui ? void 0 : ui.activated) && (Ui = ~Se.mb.TerrainDrawn);
      const ei = ii.headerWord(Se._.LoadSteps) & Ui & ~tP;
      if (0 === ei) return;
      tP |= ei;
      const Ri = performance.now();
      0 !== (ei & Se.mb.PlayerChunk) && (nP.done(), jP.playerChunk(Ri, document.hidden), EP = iX(), (0, SR.warmCrashCounts)());
      for (const Wi of lX(ei))(0, Xi.U)(Wi, Ri)
    }

    function IX() {
      return pS && vX()
    }

    function vX() {
      return av && SX()
    }

    function SX() {
      return null === Nv || Nv.startupDone
    }

    function PX(ii, ui) {
      const Ui = Ov;
      (null === Ui || void 0 === Ui ? void 0 : Ui.conn) === ii ? DX(Ui, ui) : QS++
    }

    function DX(ii, ui) {
      const {
        ws: Ui
      } = ii;
      return Ui.readyState === WebSocket.OPEN ? (Ui.send(ui), !0) : Ui.readyState === WebSocket.CONNECTING && ii.pendingBytes + ui.byteLength <= bI ? (ii.pending.push(ui.slice()), ii.pendingBytes += ui.byteLength, !0) : (QS++, !1)
    }

    function ZX() {
      return null !== sS && IX()
    }

    function XX() {
      var ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi, Yi;
      pP = !0, FP.stop(), oP.end(), (0, Nl.endLookDebugTake)(), eG = null, WZ(), (0, uu.N)().unlockPointer(), (0, uu.L)(null), null === (ii = fv) || void 0 === ii || ii(), fv = null, null === (ui = (0, Uu.p)()) || void 0 === ui || ui.followCursorAim(null), (0, gU.O)(), (0, Uu.h)(), Sv.stop(), null === (Ui = zP) || void 0 === Ui || Ui(), zP = null, null === (ei = YP) || void 0 === ei || ei(), YP = null, null === (Ri = dP) || void 0 === Ri || Ri(), dP = null, (0, wm.m)(), null === (Wi = PP) || void 0 === Wi || Wi.stop(), PP = null, null === (mi = DP) || void 0 === mi || mi.stop(), DP = null, (0, oR.k)(null), null === (li = tv) || void 0 === li || li(), tv = null, null === (Gi = Tv) || void 0 === Gi || Gi.stop(), Tv = null, null === (Ii = rv) || void 0 === Ii || Ii.stop(), rv = null, null !== (vi = Iv) && void 0 !== vi && null !== (Si = vi.textures) && void 0 !== Si && Si.assets && (0, xm.m)(null), null === (Pi = Iv) || void 0 === Pi || Pi.stop(), Iv = null, vv = null;
      const di = kv;
      kv = null, di && (di.stop(), HX(di)), null === (Di = Fv) || void 0 === Di || Di.dispose(), Fv = null, null === (Zi = xv) || void 0 === Zi || Zi.dispose(), xv = null, Nv = null, null === (Xi = Kv) || void 0 === Xi || Xi(), Kv = null, null === (Qi = Hv) || void 0 === Qi || Qi(), Hv = null, null !== lS && (clearTimeout(lS), lS = null), null === (zi = Ev) || void 0 === zi || zi.stop(), Ev = null, OD(), Mm.c.release(), LD();
      const si = cv;
      cv = null;
      try {
        null === si || void 0 === si || si.dispose()
      } catch (Oi) {
        console.warn(`${HI} the sky's images didn't release`, Oi)
      }(0, ym.k)(null), null === (Yi = Wv) || void 0 === Yi || Yi.pagePreviews().endSession(null === (0, Bu.m)())
    }

    function QX(ii) {
      if (!(0, Ii.h)() || null !== UD) return;
      let ui = null,
        Ui = null,
        ei = !1,
        Ri = !1;
      const Wi = {
        cancel: () => {
          var ii;
          ei = !0, Ri || (0, wm.e)().releaseHeld(), null !== ui && (clearTimeout(ui), ui = null), null === (ii = Ui) || void 0 === ii || ii(), Ui = null, UD === Wi && (UD = null)
        }
      };
      UD = Wi;
      let mi = performance.now();
      const li = () => {
          ui = setTimeout(Gi, 500)
        },
        Gi = () => {
          var Gi, vi;
          if (ui = null, ei) return;
          const Si = (Pi = function(ii) {
            var ui, Ui;
            const ei = lv;
            return {
              on: (0, Ii.h)(),
              playPage: AP,
              sessionLive: Zv && null !== ei && !ei.isStopped && !pP && !uD,
              inGame: null !== sS || null !== tS || null !== FS,
              replay: ii,
              leaveShown: null !== AS || null !== nS,
              socketOpen: null !== Ov && !Ov.left,
              leaveUnwalked: DS || IS || GS,
              previewsOpen: null !== Wv && !Wv.pagePreviews().canDropInstance(),
              previewsStopped: null !== (ui = null === (Ui = Wv) || void 0 === Ui ? void 0 : Ui.pagePreviews().isStopped) && void 0 !== ui && ui,
              loaderCan: (0, pu.b)()
            }
          }(ii())).on ? Pi.playPage ? Pi.sessionLive ? Pi.inGame ? {
            reason: "inGame",
            wait: "never"
          } : Pi.replay ? {
            reason: "replay",
            wait: "never"
          } : Pi.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : Pi.loaderCan ? Pi.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : Pi.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : Pi.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : Pi.previewsOpen ? {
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
          var Pi;
          if (null === Si) return Ri = !0, Wi.cancel(), void
          function() {
            var ii, ui, Ui, ei, Ri, Wi, mi, li;
            const Gi = lv;
            if (null === Gi) return;
            const Ii = performance.now();
            let vi = null;
            try {
              vi = (0, Bu.o)()
            } catch {
              vi = null
            }
            const Si = null === vi ? 0 : vi.buffer.byteLength / 1048576;
            Gi.retire(), XX(), null === (ii = iD) || void 0 === ii || ii(), iD = null;
            const Pi = null === (ui = null === (Ui = Wv) || void 0 === Ui ? void 0 : Ui.pagePreviews().dropInstance()) || void 0 === ui || ui;
            null === (ei = CP) || void 0 === ei || null === (Ri = ei.__destroy_into_raw) || void 0 === Ri || Ri.call(ei), CP = null, (0, ee.z)(null), lv = null, Dv = null, CI = null, iv = null, pS = !1, UP = null, (0, kU.f)(null), LS = null, SP = null, Av = null, av = !1, DD.forgetInstance(), null === (Wi = Wv) || void 0 === Wi || Wi.pageBuiltInAnimationPack().forgetInstance(), null === (mi = pU.wasmNetReady) || void 0 === mi || mi.call(pU, (() => 0)), delete window[tl], jv = null;
            const Di = JP;
            if (JP = null, wP = null === Di ? 0 : fU(Di), null === (li = bP) || void 0 === li || li.remove(), bP = null, !Pi) return void dZ("the previews kept the page's renderer as the core recycled");
            try {
              var Zi;
              null === (Zi = vi) || void 0 === Zi || Zi.grow(0)
            } catch (Xi) {
              console.warn(`${HI} the old core's memory would not detach its views`, Xi)
            }
            if ((0, rl.d)(), !(0, pu.p)()) return void dZ("the loader kept the core's instance as it recycled");
            vi = null, Zv = !1, zv = Qv(), pP = !1, uD = !0, eD++, Sv.resume(), (0, Gl.e)(), globalThis.__bloxdCoreRecycles = eD, console.info(`${HI} core recycled: ${Si.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-Ii)} ms`)
          }();
          const Di = null !== (Gi = null === (vi = Wv) || void 0 === vi ? void 0 : vi.pagePreviews()) && void 0 !== Gi ? Gi : null;
          if ("previews" !== Si.wait || null === Di) return "poll" !== Si.wait || performance.now() - mi >= 15e3 ? (Wi.cancel(), void console.info(`${HI} core kept: ${Si.reason}`)) : void li();
          Ui = Di.onIdle((() => {
            Ui = null, ei || (mi = performance.now(), li())
          }))
        };
      (0, Ii.d)().then((ii => {
        if (!ei) {
          if (null !== ii) return Wi.cancel(), void console.info(`${HI} core kept: ${ii}`);
          mi = performance.now(), li()
        }
      }))
    }

    function zX() {
      Sv.freeSounds()
    }

    function YX() {
      var ii;
      if (null === (ii = UD) || void 0 === ii || ii.cancel(), !uD) return;
      uD = !1;
      const ui = performance.now();
      SD(LP, (() => {})), zv.then((ii => {
        console.info(`${HI} core rebooted after recycle ${eD}: ${null===ii?"failed":"running"} in ${Math.round(performance.now()-ui)} ms`)
      }))
    }

    function dX(ii, ui) {
      var Ui, ei;
      const Ri = null !== (Ui = null === (ei = kv) || void 0 === ei ? void 0 : ei.details()) && void 0 !== Ui ? Ui : {},
        Wi = ii.site === fI || ii.site === NI || ii.site === SR.RENDER_RELOAD_SITE || ii.site === yI ? ii.error instanceof WebAssembly.RuntimeError || ii.error instanceof se.c : !(0, qe.K)(ii.error) && (0, Fe.H)(ii);
      Wi && ii.error instanceof Error && (0, Bu.R)(ii.error);
      const mi = Wi || ii.site === Fe.x ? (0, SR.readTrap)(ii.error) : null,
        li = null !== mi && (0, Ze.d)(mi.kind, mi.refusedBytes) ? mi.refusedBytes : 0,
        Gi = (0, lR.r)(),
        Ii = null === jv ? (0, Vm.o)(function() {
          try {
            return (0, Bu.o)().buffer.byteLength
          } catch {
            return 0
          }
        }(), li, Gi) : jv.ceilingMayRefuse(li, Gi),
        vi = li > 0 && !Ii && sZ() && !(0, Gl.g)() ? (0, lR.v)() : void 0;
      var Si;
      if (XX(), (0, Gl.g)()) return aP.releaseNow(), console.warn(`${HI} the session stopped at ${ii.site} as the page reloads`, ii.error), void((0, qe.K)(ii.error) || (null === (Si = ii.header) || void 0 === Si ? void 0 : Si.lastError) === ve.Z.CoreBusy || (0, SR.reportStoppedCore)(ii, ui, mi, {
        memoryDetails: Ri,
        memoryStep: vi
      }));
      (0, SR.showCrash)(ii, ui, mi, {
        memoryDetails: Ri,
        memoryStep: vi
      })
    }

    function sX(ii) {
      var ui, Ui;
      let {
        text: ei,
        reload: Ri,
        stillBlocked: Wi
      } = ii;
      if (BP) return;
      BP = !0, (0, SR.reportNoGraphicsScreen)(ei, "final"), nP.done(), (0, zR.bb)(), null === (ui = AS) || void 0 === ui || ui.abort(), AS = null, Mm.c.release();
      const mi = AP ? null !== (Ui = ei.cancel) && void 0 !== Ui ? Ui : "general:back" : null;
      !async function(ii, ui, Ui) {
        let ei = ii;
        for (; await Au(ei) && ui;) {
          if (null === Ui || yU(!1) || yU(!0)) return void(0, Tu.f)();
          ei = Ui
        }
        AP && (0, Tu.e)("/")
      }({
        ...ei,
        cancel: mi
      }, Ri, null === Wi ? null : {
        ...Wi,
        cancel: mi
      })
    }

    function OX(ii, ui) {
      const Ui = performance.now();
      return !(Ui - ZS[ii] < JI) && (ZS[ii] = Ui, console.warn(`${HI} ${ui}`), !0)
    }

    function tX(ii) {
      const {
        input: ui,
        net: Ui,
        worker: ei
      } = ii.rings, Ri = ii.optionsDropped, Wi = ui.dropped + Ri + Ui.dropped + ei.dropped + QS;
      Wi !== XS && OX("dropped", `${Wi} records dropped so far (input ${ui.dropped}, options ${Ri}, net ${Ui.dropped}, worker ${ei.dropped}, net-out ${QS})`) && (XS = Wi)
    }

    function TX() {
      var ii, ui;
      const Ui = (0, QR.e)();
      if (null === Ui) return null;
      const ei = (0, Jm.l)((0, VR.h)(Ui), (0, wm.e)().distanceCeiling());
      return {
        ...ei,
        horizontal: Math.min(ei.horizontal, null !== (ii = null === (ui = kv) || void 0 === ui ? void 0 : ui.shedDistanceInUse()) && void 0 !== ii ? ii : 1 / 0)
      }
    }

    function qX(ii) {
      var ui;
      return (null === (ui = JP) || void 0 === ui ? void 0 : ui.surface) === ii
    }

    function hX() {
      (0, nU.j)() && kS()
    }
    const gX = new WeakSet;

    function rX(ii) {
      try {
        var ui, Ui;
        const ei = (0, LU.f)(),
          {
            bufferWidth: Ri,
            bufferHeight: Wi
          } = (0, LU.j)(ei);
        return {
          backend: Ue.b[ii],
          device: (0, OR.e)(),
          reach: null === sS ? null : null !== (ui = null === (Ui = Av) || void 0 === Ui ? void 0 : Ui.reachInJoinedGame()) && void 0 !== ui ? ui : null,
          pixelN: ei.n,
          pixels: Ri * Wi,
          samples: vP
        }
      } catch (ei) {
        return console.warn("Failed to read what the page draws for its GPU memory", ei), null
      }
    }

    function kX(ii) {
      var ui, Ui;
      return {
        samples: pS ? vP : null,
        sunShadows: ii,
        renderDistance: null !== (ui = null === (Ui = TX()) || void 0 === Ui ? void 0 : Ui.horizontal) && void 0 !== ui ? ui : null
      }
    }

    function jX(ii) {
      TS = ii, (0, zR.S)()
    }

    function nX() {
      var ii, ui, Ui;
      const ei = TX();
      return {
        ...null === (ii = kv) || void 0 === ii ? void 0 : ii.pageKillSnapshot(),
        renderDistance: null !== (ui = null === ei || void 0 === ei ? void 0 : ei.horizontal) && void 0 !== ui ? ui : null,
        renderDistanceVertical: null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.vertical) && void 0 !== Ui ? Ui : null,
        chunkCap: nv,
        budgetBasis: Vv,
        renderBackend: (0, Gl.E)(),
        adPreload: qS,
        ...(0, wm.e)().snapshot(),
        ...eD > 0 && {
          coreRecycles: eD
        },
        ...(0, Ci.f)(),
        ...(0, Tl.e)(),
        ...(0, YR.e)(TS)
      }
    }

    function VX() {
      var ii, ui, Ui, ei;
      if (null === kv) return uD ? function() {
        const ii = new El.b(null, {
            storedChunks: () => 0,
            gpuBytes: () => wP,
            jsHeapBytes: El.j,
            jsHeapFloorBytes: (0, El.g)((0, tR.b)())
          }),
          ui = (0, Bu.P)() ? (0, Bu.o)().buffer.byteLength : 0;
        return ii.read(ui), {
          wasmMainMiB: Math.round(ui / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: eD,
          ...ii.snapshot(),
          renderBackend: (0, Gl.E)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const Ri = null !== (ii = null === (ui = SP) || void 0 === ui ? void 0 : ui.canvas) && void 0 !== ii ? ii : null;
      return {
        ...kv.pageKillSnapshot(),
        renderBackend: (0, Gl.E)(),
        canvasW: null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri.width) && void 0 !== Ui ? Ui : null,
        canvasH: null !== (ei = null === Ri || void 0 === Ri ? void 0 : Ri.height) && void 0 !== ei ? ei : null,
        canvasMP: null === Ri ? null : Math.round(Ri.width * Ri.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Ri ? null : vP,
        ...eD > 0 && {
          coreRecycles: eD
        }
      }
    }

    function HX(ii) {
      var ui;
      console.info(`${HI} wasm memory at the session's end`, ii.details());
      const {
        wasmMainMiB: Ui,
        wasmWorkersMiB: ei,
        peakStoredChunks: Ri
      } = ii.pageKillSnapshot(), Wi = navigator.deviceMemory;
      (0, Yi.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: Ui,
        wasmWorkersMiB: ei,
        peakStoredChunks: Ri
      }, {
        client: "wasm",
        renderBackend: null !== (ui = (0, Gl.E)()) && void 0 !== ui ? ui : "none",
        os: (0, dR.getOperatingSystem)(),
        deviceMemory: String(null !== Wi && void 0 !== Wi ? Wi : "unreported")
      })
    }

    function EX() {
      null !== kv && (kv.refreshStats(), HX(kv))
    }

    function fX(ii, ui) {
      if (!ii.isStopped) try {
        ui()
      } catch (Ui) {
        ii.crash(Fe.y, Ui)
      }
    }

    function NX() {
      return qv ??= Ui.e(98).then((() => Ui(55576))).catch((ii => {
        throw qv = null, ii
      })), qv
    }
    async function yX() {
      const {
        createWorldgenWorker: ii,
        worldgenWorkerReady: ui
      } = await NX();
      return await ui(), ii
    }

    function KX(ii) {
      var ui;
      null === (ui = qv) || void 0 === ui || ui.then(ii, (() => {}))
    }
    const cX = {
        joined: () => sS,
        halted: () => pP
      },
      oX = {
        count: 0
      };

    function FX() {
      return performance.now() - Math.max(uS, US) >= wI
    }

    function xX(ii) {
      const ui = document.hidden || mS ? "all" : "budget";
      mS = !0;
      const Ui = AZ(ii, !1, ui, !0, "starved");
      var ei;
      Ui && (tX(ii), null === (ei = kv) || void 0 === ei || ei.afterFrame());
      return Ui
    }

    function aX(ii) {
      ii.isStopped || 0 === ii.rings.net.cursor || FX() && !xX(ii) || ii.rings.net.cursor > 0 && performance.now() - US >= wI / 2 && function(ii) {
        lS ??= setTimeout((() => {
          lS = null, aX(ii)
        }), wI)
      }(ii)
    }

    function AX(ii, ui) {
      return async function(ii, ui, Ui) {
        let {
          stop: ei,
          stillWanted: Ri,
          beforeReload: Wi
        } = Ui;
        const mi = await (0, Pm.i)(ii, {
          stillWanted: Ri,
          beforeReload: async () => {
            ei(), await Promise.all([(0, SR.flushCrashReports)(Tu.c), null === Wi || void 0 === Wi ? void 0 : Wi()])
          },
          reload: Tu.f
        });
        return mi || ui(), mi
      }(ii, ui, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: XX
      })
    }
    let MX = !1;

    function bX() {
      return MX = !0, async function(ii, ui, ei) {
        const {
          gamePackSource: Ri
        } = await Ui.e(161).then((() => Ui(44338)));
        await nZ.packStep(ii, ((Ui, Wi) => Ui.packForGame(ii, Ri(ui), Wi, ei)), ei)
      }(...arguments)
    }

    function JX(ii) {
      ! function(ii, ui) {
        ii((ii => {
          null === ii || void 0 === ii || ii.subscribe((ii => {
            let {
              pack: Ui,
              gameSource: ei
            } = ii;
            ui(null === ei || null === Ui ? null : {
              pack: Ui,
              source: "" === ei ? null : ei
            })
          }))
        }))
      }(rZ, ii)
    }
    let wX = !1,
      BX = null,
      pX = !1,
      LX = !1;

    function CX() {
      var ii;
      wX || (wX = !0, cu = (ii, ui) => (0, ku.C)(ju.d.get().getCurrentLanguageCode(), ii, ui), vD("play", Ou), (0, Di.n)(new PQ), li.gameBridge.attach(vu), WQ().catch((() => {})), (0, Uu.r)((ii => {
        Hu(ii.setTextHost)
      })), ii = UQ, MS.add(ii), function(ii) {
        for (const ui of Jv) ii(ui);
        wv.add(ii)
      }((ii => {
        uQ(iQ[ii])
      })))
    }
    const iQ = {
      booted: Wi.i.INITIALISE_NOA,
      texturesIn: Wi.i.REGISTRATION,
      modelsIn: Wi.i.SETUP_LIFEFORMS
    };

    function uQ(ii) {
      Gi.h.dS("matchmakeAndPlayStepCompleted", {
        step: ii,
        totalSubSteps: 1
      })
    }

    function UQ(ii) {
      if (!pX) return;
      const {
        gameNameWithVariation: ui,
        lobbyName: Ui
      } = (0, Di.b)();
      if (ii.code === ei.d.serverUpdating.code && !(0, Di.i)()) return (new PQ).leaveLive(), void RQ(ui, Ui);
      Ji.d.leftGame(ui, ii.code), Gi.h.dS("unwantedLeftGame", {
        reason: eQ(ii),
        requiresRefresh: ii.requiresRefresh,
        canReconnect: null !== ii.reconnect,
        automaticallyReconnect: ii.reconnecting,
        canPlayAgain: ii.canPlayAgain,
        gameNameWithVariation: ui,
        lobbyName: Ui,
        leaveCode: ii.code
      }), (new PQ).leaveLive()
    }

    function eQ(ii) {
      return null !== ii.reasonKey ? {
        translationKey: ii.reasonKey
      } : "gameOrPluginKick" === ii.name ? (0, Mu.c)(ii.reason) : `You have disconnected from the server.\n${ii.reason}`
    }

    function RQ(ii, ui) {
      var ei;
      ei = (0, vi.A)(ii, ui), Promise.resolve().then((() => Ui(2013))).then((ii => {
        let {
          navigatePreserveSearch: ui
        } = ii;
        ui(ei)
      })).catch((ii => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ii), (0, Tu.e)(ei)
      }))
    }

    function WQ() {
      return BX ??= Promise.all([Ui.e(101), Ui.e(103), Ui.e(102), Ui.e(104), Ui.e(100), Ui.e(121), Ui.e(344), Ui.e(345), Ui.e(307), Ui.e(110), Ui.e(332), Ui.e(124), Ui.e(302), Ui.e(125), Ui.e(64)]).then((() => Ui(44272))).then((ii => {
        try {
          ii.attachPlayGameSources()
        } catch (ui) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", ui),
            function(ii) {
              zv.then((ui => {
                null === ui || ui.isStopped || pP ? console.warn(`${HI} the play sources threw as they attached, after the client stopped`, ii) : dX({
                  site: yI,
                  error: ii,
                  header: null
                }, Pv)
              }))
            }(ui), ui
        }
      }), (ii => {
        throw BX = null, new Uu.e(ii)
      })), BX
    }

    function mQ() {
      const ii = (0, Pu.f)().catch((ii => {
        throw new Uu.e(ii)
      }));
      return Promise.all([WQ(), ii]).then((() => {}))
    }
    async function lQ(ii, ui) {
      CX(), MX = !0, pX = !0;
      let Ui = {
          place: ii.place,
          matchedAt: ii.matchedAt
        },
        mi = ii.place.gameNameWithVariation;
      const li = (0, Pi.f)();
      let Gi = null;
      const Ii = await XD({
        matchmake: async () => {
          let ui = Ui;
          if (Ui = null, null === ui) {
            const Ui = await ii.rematch();
            if (Ui.isError()) throw Gi = Ui.asError().forward(), new Error(Ui.asError().message);
            ui = {
              place: Ui.getValue(),
              matchedAt: performance.now()
            }
          }
          mi = ui.place.gameNameWithVariation, await (0, Qi.f)();
          return {
            target: await (0, Xu.d)(ii.userContext, ui.place, kZ(), li),
            matchedAt: ui.matchedAt,
            freshMs: Xu.c
          }
        },
        pageReady: mQ,
        onFailure: (ii, ui) => {
          null === Gi && function(ii, ui) {
            nP.done(), (0, SR.reportPageJoinFailure)(ii, Pv, ui)
          }(ii, {
            sinceJoinStartMs: ui,
            game: mi
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ii.userContext.invalidateTrafficCode(),
        signal: ui
      });
      switch (Ii.kind) {
        case "joined":
          if (li) {
            setTimeout((() => {
              Fi.ready()
            }), 0);
            const {
              game: ii
            } = Ii;
            (0, Pi.s)((() => {
              ii.endJoinAd() && ((0, Xi.D)(), Fi.adEnded())
            }))
          }
          return LX || (LX = !0, Mi.i.setItem(ai.sc, Mi.i.getItem(ai.sc) + 1), (0, Ai.is99NightsCrazyGamesBundle)() && Mi.i.setItem(ai.pc, Mi.i.getItem(ai.pc) + 1)), pX ? (uQ(Wi.i.CONNECT_TO_GAME_SERVER), uQ(Wi.i.SHADER_PACK), function() {
            var ii, ui;
            return null !== (ii = null === (ui = Av) || void 0 === ui ? void 0 : ui.runsInJoinedGame()) && void 0 !== ii && ii
          }() && (0, xi.reportShaderPackSession)(ii.userContext, mi).catch((ii => {
            console.error("Failed to report the shader pack session", ii)
          })), function() {
            const ii = function() {
              var ii, ui;
              return null !== (ii = null === (ui = Av) || void 0 === ui ? void 0 : ui.couldntRunInJoinedGame()) && void 0 !== ii ? ii : null
            }();
            null !== ii && (0, xi.reportShaderPackCouldntRun)(ii)
          }(), Ri.c.value(void 0)) : SQ("The server ended the game as it joined");
        case "failed":
          if (!Ii.reloading) {
            if (null !== Gi) return Gi;
            if ((Ii.error instanceof Du.n || Ii.error instanceof Du.d) && Ii.error.code === ei.d.serverUpdating.code) {
              if (ui.aborted) return SQ("Left the game while it loaded");
              const {
                gameNameWithVariation: ii,
                lobbyName: Ui
              } = (0, Di.b)();
              return RQ(ii, Ui), SQ("The server is updating")
            }
            return Ii.error instanceof tu.b ? Ri.c.errorWithCode(Ii.error.messageKey, Wi.i.SHADER_PACK, {
              severity: "medium"
            }) : Ri.c.errorWithCode(function(ii) {
              if (ii instanceof Du.v || ii instanceof Li.g) return ii.message;
              if (GQ(ii)) return (0, Su.h)(ii.code, ii.serverText);
              return Su.e
            }(Ii.error), Wi.i.CONNECT_TO_GAME_SERVER, {
              error: IQ(Ii.error) ? Ii.error : void 0,
              severity: vQ(Ii.error),
              gameServerUnreachable: (0, Zu.c)(Ii.error),
              joinFailure: (0, Zu.h)(Ii.error),
              rematch: (0, wi.c)(Ii.error),
              gameRefused: (0, Bi.e)(Ii.error)
            })
          }
          return SQ("Reloading into the new build");
        case "stopped":
          return SQ("The game client stopped, and shows why");
        case "YU":
          return SQ("Left the game while it loaded")
      }
    }

    function GQ(ii) {
      return ii instanceof Du.n || ii instanceof Du.d && "attach" !== ii.stage
    }

    function IQ(ii) {
      return !(ii instanceof Du.v) && !GQ(ii) && void 0 === (0, Zu.c)(ii)
    }

    function vQ(ii) {
      return GQ(ii) ? ii instanceof Du.d && (0, Su.g)(ii.code).requiresRefresh ? "medium" : "low" : IQ(ii) || ii instanceof Du.v ? "medium" : "low"
    }

    function SQ(ii) {
      return Ri.c.errorWithCode(ii, Wi.i.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        YU: !0
      })
    }
    class PQ {
      leave(ii) {
        if ((0, Ci.b)()) {
          var ui, Ui;
          if ((0, mi.c)()) return;
          (0, Zi.d)(!0 === (null === (ui = (0, Ci.p)()) || void 0 === ui || null === (Ui = ui.currentViewer) || void 0 === Ui ? void 0 : Ui.unsavedChanges), ii)
        } else this.leaveLive()
      }
      leaveLive() {
        var ii;
        MX && (null === (ii = kZ()) || void 0 === ii || ii.endGamePack());
        if (!pX) return;
        pX = !1, (0, bi.e)();
        try {
          var ui;
          null === (ui = (0, Uu.p)()) || void 0 === ui || ui.clearWasmCameraScreen()
        } catch (ei) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", ei)
        }
        const {
          gameNameWithVariation: Ui
        } = (0, Di.b)();
        try {
          HD((0, Ii.h)())
        } finally {
          (0, Di.p)({
            websocketUrl: null
          }), Gi.h.dS("leaveGame", {
            gameNameWithVariation: Ui
          }), (0, Si.V)(), QX(Ci.b)
        }
      }
      isReplay() {
        return (0, Ci.b)()
      }
    }
  },
  44168: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      c: () => ei,
      f: () => li,
      g: () => mi
    });
    const ei = 12e4,
      Ri = 3e4,
      Wi = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ii => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ii), () => {
          document.removeEventListener("visibilitychange", ii)
        })
      };

    function mi(ii) {
      return `it sent no start within ${Math.round(ii)} ms`
    }
    class li {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Wi;
        this.timeoutMs = ii, this.onTimeout = ui, this.now = Ui, this.visibility = ei, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = ei.listen((() => {
          this.onVisibility()
        })), ei.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ii = this.step;
        return null === ii ? 0 : Math.min(this.now() - ii.at, ii.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ii = this.timeoutMs - this.counted;
        if (ii <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ui = Math.min(ii, 5e3);
        this.step = {
          at: this.now(),
          ms: ui
        }, this.arm(ui, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ii, ui) {
        this.timer = setTimeout((() => {
          this.timer = null, ui()
        }), ii)
      }
    }
  },
  39076: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(914);

    function Ri(ii) {
      return [Math.max(ei.e.maxChunkHorizAddDistance, ii[0]), Math.max(ei.e.maxChunkVertAddDistance, ii[1])]
    }
  },
  44084: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei
    });
    const ei = {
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
for (const ii in modules) Object.freeze(modules[ii]);