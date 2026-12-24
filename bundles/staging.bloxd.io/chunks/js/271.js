export const id = 271;
export const ids = [270, 271];
export const modules = {
  54666: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      CharacterPreview: () => si
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(6035),
      li = Ui(780),
      Gi = Ui(4893),
      Ii = Ui(4785),
      vi = Ui(39387),
      Si = Ui(5981),
      Pi = Ui(4800),
      Di = Ui(1612),
      Zi = Ui(4778),
      Xi = Ui(4789),
      Qi = Ui(38940),
      zi = Ui(1366);

    function Yi(ii, ui, Ui, ei) {
      let {
        framing: Ri,
        owner: Wi
      } = Ui;
      try {
        (0, Di.logClientErrorFromEveryPage)(ui, {
          site: "characterPreview",
          step: ii,
          framing: Ri,
          owner: Wi,
          client: vi.i.client(),
          ...null === ei || void 0 === ei ? void 0 : ei()
        })
      } catch (mi) {
        console.warn("Failed to log the character preview's failure", mi)
      }
    }
    const di = new Set;
    const si = (0, Wi.memo)((0, Wi.forwardRef)((function(ii, ui) {
      let {
        onReady: Ui,
        onDrawn: ei,
        onLateDrawn: Di,
        onSetupFailed: si,
        owner: Oi = "other",
        framing: ti = "player",
        forcedCosmetics: Ti,
        Fv: qi,
        emotePlaySeq: gi,
        turntableFromYaw: ri = null,
        nametag: ki,
        loadingCover: ji = !0,
        loadingOutfit: ni,
        zoom: Vi,
        still: Hi = !1,
        OR: Ei = !1
      } = ii;
      const fi = (0, Wi.useRef)(null),
        {
          width: Ni,
          height: yi
        } = (0, mi.b)(fi),
        Ki = (0, Wi.useRef)(null),
        ci = (0, Wi.useRef)({}),
        oi = (0, Wi.useRef)({}),
        [Fi, xi] = (0, Wi.useState)(0),
        ai = (0, Wi.useRef)(0),
        Ai = Fi > 0,
        Mi = (0, Wi.useRef)(Ui);
      Mi.current = Ui;
      const bi = (0, Wi.useRef)(ei);
      bi.current = ei;
      const Ji = (0, Wi.useRef)(Di);
      Ji.current = Di;
      const wi = (0, Wi.useRef)(si);
      wi.current = si;
      const Bi = (0, Wi.useRef)(null),
        Li = (0, Wi.useRef)(!1),
        Ci = (0, Wi.useRef)(ki);
      Ci.current = ki;
      const iu = (0, Wi.useRef)(Vi);
      iu.current = Vi;
      const uu = (0, Wi.useRef)(Vi),
        Uu = (0, Wi.useRef)(0),
        eu = (0, Wi.useRef)(!1),
        [Ru, Wu] = (0, Wi.useState)(!0),
        mu = (0, Wi.useRef)(!0),
        lu = (0, Wi.useCallback)((ii => {
          mu.current = ii, Wu(ii)
        }), []),
        Gu = ji && Ru,
        [Iu, vu] = (0, Wi.useState)(Gu),
        [Su, Pu] = (0, Wi.useState)(!1);
      Iu !== Gu && (vu(Gu), Pu(!Gu && ji));
      const Du = (0, Wi.useCallback)((() => {
          Pu(!1)
        }), []),
        [Zu, Xu] = (0, Wi.useState)(),
        Qu = Object.keys(ci.current).length > 0 ? ci.current : null !== ni && void 0 !== ni ? ni : {},
        zu = null !== Zu && void 0 !== Zu ? Zu : (0, Xi.w)(Qu, Ti),
        Yu = (0, Wi.useRef)({
          framing: ti,
          owner: Oi
        }),
        du = (0, Wi.useCallback)((() => {
          const ii = Ki.current,
            ui = Boolean(bi.current) && !Li.current,
            Ui = mu.current;
          if (!ii || !ui && !Ui || !eu.current) return;
          const ei = {};
          Bi.current = ei, queueMicrotask((() => {
            if (Bi.current !== ei) return;
            Ui && Ki.current === ii && Xu((0, Xi.w)(ci.current, oi.current));
            const Ri = Promise.all(li.x.map((ui => ii.untilDrawn(ui)))),
              Wi = Ri.then((() => function(ii) {
                var ui;
                const Ui = null === (ui = ii.untilShown) || void 0 === ui ? void 0 : ui.call(ii);
                return Ui ? new Promise((ii => {
                  const ui = setTimeout(ii, 1e4);
                  Ui.finally((() => {
                    clearTimeout(ui), ii()
                  }))
                })) : Promise.resolve()
              }(ii))).then((() => {
                var ui;
                return !(null !== (ui = ii.cantDraw) && void 0 !== ui && ui.call(ii))
              }), (ui => (console.error("Failed to draw the character preview", ui), Ki.current === ii && Bi.current === ei && ii.isReady() && Yi("draw", ui, Yu.current), !1))),
              mi = new Promise((ii => {
                setTimeout((() => {
                  ii("capped")
                }), 1e4)
              })),
              Gi = Ri.then((() => "ended"), (() => "ended"));
            Promise.race([Gi, mi]).then((ii => "capped" === ii ? ii : Wi)).then((Ri => {
              if (Ki.current !== ii || Bi.current !== ei) return;
              Ui && mu.current && lu(!1);
              const mi = bi.current;
              ui && !Li.current && mi && (Li.current = !0, "capped" === Ri ? function(ii, ui, Ui, ei, Ri) {
                di.has(Ui.owner) || (di.add(Ui.owner), Yi("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), Ui, (() => {
                  var ui;
                  return {
                    ...null === (ui = ii.drawWaitState) || void 0 === ui ? void 0 : ui.call(ii),
                    ...(0, Qi.deviceLogFields)()
                  }
                }))), ei(!1), ui.then((ii => {
                  ii && Ri()
                }))
              }(ii, Wi, Yu.current, mi, (() => {
                var ui;
                Ki.current === ii && Bi.current === ei && ii.isReady() && (null === (ui = Ji.current) || void 0 === ui || ui.call(Ji))
              })) : mi(Ri))
            }))
          }))
        }), [lu]);
      return (0, Wi.useImperativeHandle)(ui, (() => {
        const ii = (ii, ui) => {
          var Ui;
          (ci.current[ii] = ui, null !== Ti && void 0 !== Ti && Ti[ii]) || (null === (Ui = Ki.current) || void 0 === Ui || Ui.setCosmetic(ii, ui), du())
        };
        return {
          updateCosmetic: ii,
          setAllCosmetics(ui) {
            for (const ei of li.x) {
              var Ui;
              ii(ei, null !== (Ui = ui[ei]) && void 0 !== Ui ? Ui : (0, Gi.e)(ei))
            }
          },
          isReady() {
            var ii, ui;
            return null !== (ii = null === (ui = Ki.current) || void 0 === ui ? void 0 : ui.isReady()) && void 0 !== ii && ii
          },
          resetCamera() {
            var ii;
            null === (ii = Ki.current) || void 0 === ii || ii.resetCamera()
          },
          setOrbit(ii) {
            var ui;
            null === (ui = Ki.current) || void 0 === ui || ui.setOrbit(ii)
          },
          turnCamera(ii) {
            var ui;
            const Ui = Ii.e[ti];
            null === (ui = Ki.current) || void 0 === ui || ui.setOrbit({
              ...Ui,
              yaw: Ui.yaw + ii
            })
          },
          async ensureReadyForCapture(ii) {
            var ui;
            await (null === (ui = Ki.current) || void 0 === ui ? void 0 : ui.untilDrawn(ii))
          },
          getDevTools() {
            var ii;
            return null !== (ii = Ki.current) && void 0 !== ii && ii.isReady() ? Ki.current.dev : null
          },
          hideNametag() {
            var ii;
            return Uu.current++, null === (ii = Ki.current) || void 0 === ii || ii.setNametag(null), () => {
              var ii, ui;
              (Uu.current--, 0 === Uu.current) && (null === (ii = Ki.current) || void 0 === ii || ii.setNametag(null !== (ui = Ci.current) && void 0 !== ui ? ui : null))
            }
          }
        }
      }), [Ti, ti, du]), (0, Wi.useEffect)((() => {
        const ii = Si.b.register(Oi);
        let ui = !0;
        return (() => {
          const ii = vi.i.openCharacter(fi.current, ti);
          Ki.current = ii, oi.current = {}, xi(0), ii.ready.then((() => {
            ui && Ki.current === ii && (ai.current++, xi(ai.current), uu.current = iu.current, void 0 !== iu.current && ii.setZoom(iu.current), Mi.current())
          })).catch((Ui => {
            var ei;
            (console.error("Failed to set up the character preview", Ui), ui && Ki.current === ii) && (lu(!1), Yi("setup", Ui, Yu.current), null === (ei = wi.current) || void 0 === ei || ei.call(wi))
          }))
        })(), () => {
          ui = !1, ii();
          Ki.current.close(), Ki.current = null
        }
      }), []), (0, Wi.useEffect)((() => {
        Ki.current.setStill(Hi)
      }), [Hi]), (0, Wi.useEffect)((() => {
        Ni <= 0 || yi <= 0 || Ki.current.resize(Ni, yi)
      }), [Ni, yi]), (0, Wi.useEffect)((() => {
        if (!Ai || uu.current === Vi) return;
        uu.current = Vi;
        const ii = Ki.current;
        void 0 === Vi ? (ii.resetCamera(), ii.setOrbit(Ii.e[ti])) : ii.setZoom(Vi)
      }), [Vi, Ai, ti]), (0, Wi.useEffect)((() => {
        if (0 === Fi) return;
        const ii = oi.current;
        for (const ui of li.x) {
          const Ui = null === Ti || void 0 === Ti ? void 0 : Ti[ui],
            ei = ii[ui];
          Ui && Ui !== ei ? Ki.current.setCosmetic(ui, Ui) : !Ui && ei && ci.current[ui] && Ki.current.setCosmetic(ui, ci.current[ui])
        }
        oi.current = {
          ...Ti
        }, eu.current = !0, du()
      }), [Ti, Fi, du]), (0, Wi.useEffect)((() => {
        Ai && Ki.current.playEmote(null !== qi && void 0 !== qi ? qi : null)
      }), [qi, gi, Ai]), (0, Wi.useEffect)((() => {
        Ai && Ki.current.showScene(Ei)
      }), [Ei, Ai]), (0, Wi.useEffect)((() => {
        Ai && 0 === Uu.current && Ki.current.setNametag(null !== ki && void 0 !== ki ? ki : null)
      }), [ki, Ai]), (0, Wi.useEffect)((() => {
        if (!Su) return;
        const ii = window.setTimeout(Du, 500);
        return () => {
          window.clearTimeout(ii)
        }
      }), [Su, Du]), (0, Wi.useEffect)((() => {
        if (!Ai || null === ri || Gu) return;
        const ii = Ki.current,
          {
            pitch: ui,
            radius: Ui
          } = Ii.e[ti];
        if (ii.setOrbit({
            yaw: (0, Xi.o)(ri),
            pitch: ui,
            radius: Ui
          }), (0, Pi.e)()) return () => {
          Ki.current === ii && ii.resetCamera()
        };
        const ei = performance.now();
        let Ri = 0;
        const Wi = mi => {
          Ki.current === ii && (ii.setOrbit({
            yaw: ri + (mi - ei) / 6e3 * 2 * Math.PI,
            pitch: ui,
            radius: Ui
          }), Ri = requestAnimationFrame(Wi))
        };
        return Ri = requestAnimationFrame(Wi), () => {
          cancelAnimationFrame(Ri), Ki.current === ii && ii.resetCamera()
        }
      }), [Ai, ri, Gu]), (0, zi.jsx)("div", {
        className: Ri()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: Gu
        }),
        ref: fi,
        children: (Gu || Su) && (0, zi.jsx)(Zi.f, {
          framing: ti,
          turntableFromYaw: ri,
          zoom: Vi,
          outfit: zu,
          leaving: !Gu,
          onGone: Du
        })
      })
    })))
  },
  38940: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      deviceLogFields: () => mi
    });
    var ei = Ui(3137),
      Ri = Ui(966);

    function Wi(ii) {
      return "number" === typeof ii && Number.isFinite(ii) && ii > 0 ? String(ii) : "unknown"
    }

    function mi() {
      var ii;
      return {
        gpu: null !== (ii = (0, Ri.t)()) && void 0 !== ii ? ii : "unknown",
        deviceMemory: Wi((0, ei.r)()),
        cores: Wi(navigator.hardwareConcurrency)
      }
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
  39387: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei.c,
      e: () => Wi,
      i: () => ei.e
    });
    var ei = Ui(39391);
    class Ri {
      constructor() {
        this.client = "wasm"
      }
      open(ii) {
        return Ui.e(231).then((() => Ui(13439))).then((ii => ii.loadWasmPreviews())).then((() => {
          const ui = ei.e.hostNow();
          if (ui === this) throw new Error("the wasm client's previews set no host");
          return ii(ui)
        }))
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

    function Wi(ii) {
      return ei.e.openMobLineup(ii)
    }
    ei.e.setDefaultHost((() => new Ri))
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);