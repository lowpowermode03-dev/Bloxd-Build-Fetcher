export const id = 275;
export const ids = [274, 275];
export const modules = {
  54996: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      CharacterPreview: () => Zm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(6397),
      gm = Qm(729),
      Ym = Qm(5470),
      cm = Qm(3804),
      Km = Qm(39832),
      ym = Qm(6358),
      em = Qm(89),
      Fm = Qm(41964),
      bm = Qm(3821),
      Vm = Qm(1595),
      Dm = Qm(3796),
      um = Qm(3807),
      Pm = Qm(39396),
      tm = Qm(1375);

    function Jm(mm, xm, Qm, am) {
      let {
        framing: Xm,
        owner: Om
      } = Qm;
      try {
        (0, Vm.logClientErrorFromEveryPage)(xm, {
          site: "characterPreview",
          step: mm,
          framing: Xm,
          owner: Om,
          client: Km.f.client(),
          ...null === am || void 0 === am ? void 0 : am()
        })
      } catch (nm) {
        console.warn("Failed to log the character preview's failure", nm)
      }
    }
    const Am = new Set;
    const Zm = (0, Om.memo)((0, Om.forwardRef)((function(mm, xm) {
      let {
        onReady: Qm,
        onDrawn: am,
        onLateDrawn: Vm,
        onSetupFailed: Zm,
        owner: km = "other",
        framing: om = "player",
        forcedCosmetics: Sm,
        tY: Tm,
        emotePlaySeq: rm,
        turntableFromYaw: dm = null,
        openingTurn: sm = 0,
        nametag: Gm,
        loadingCover: fm = !0,
        loadingOutfit: hm,
        zoom: Um,
        still: Nm = !1,
        xx: wm = !1
      } = mm;
      const Im = (0, Om.useRef)(null),
        {
          width: Em,
          height: Bm
        } = (0, nm.d)(Im),
        pm = wm && !(0, em.isMobile)() && "desktop" === (0, em.getPlatformType)() ? Fm.g : void 0,
        lm = (0, Om.useRef)(null),
        Mm = (0, Om.useRef)({}),
        im = (0, Om.useRef)({}),
        [Wm, jm] = (0, Om.useState)(0),
        qm = (0, Om.useRef)(0),
        zm = Wm > 0,
        Lm = (0, Om.useRef)(Qm);
      Lm.current = Qm;
      const Cm = (0, Om.useRef)(am);
      Cm.current = am;
      const Rm = (0, Om.useRef)(Vm);
      Rm.current = Vm;
      const Hm = (0, Om.useRef)(Zm);
      Hm.current = Zm;
      const mx = (0, Om.useRef)(null),
        xx = (0, Om.useRef)(!1),
        Qx = (0, Om.useRef)(Gm);
      Qx.current = Gm;
      const ax = (0, Om.useRef)(sm),
        Xx = (0, Om.useRef)(Um);
      Xx.current = Um;
      const Ox = (0, Om.useRef)(Um),
        nx = (0, Om.useRef)(0),
        gx = (0, Om.useRef)(!1),
        [Yx, vx] = (0, Om.useState)(!0),
        cx = (0, Om.useRef)(!0),
        Kx = (0, Om.useCallback)((mm => {
          cx.current = mm, vx(mm)
        }), []),
        yx = fm && Yx,
        [ex, Fx] = (0, Om.useState)(yx),
        [bx, Vx] = (0, Om.useState)(!1);
      ex !== yx && (Fx(yx), Vx(!yx && fm));
      const Dx = (0, Om.useCallback)((() => {
          Vx(!1)
        }), []),
        [ux, Px] = (0, Om.useState)(),
        tx = Object.keys(Mm.current).length > 0 ? Mm.current : null !== hm && void 0 !== hm ? hm : {},
        Jx = null !== ux && void 0 !== ux ? ux : (0, um.w)(tx, Sm),
        Ax = (0, Om.useRef)({
          framing: om,
          owner: km
        }),
        Zx = (0, Om.useCallback)((() => {
          const mm = lm.current,
            xm = Boolean(Cm.current) && !xx.current,
            Qm = cx.current;
          if (!mm || !xm && !Qm || !gx.current) return;
          const am = {};
          mx.current = am, queueMicrotask((() => {
            if (mx.current !== am) return;
            Qm && lm.current === mm && Px((0, um.w)(Mm.current, im.current));
            const Xm = Promise.all(gm.n.map((xm => mm.untilDrawn(xm)))),
              Om = Xm.then((() => function(mm) {
                var xm;
                const Qm = null === (xm = mm.untilShown) || void 0 === xm ? void 0 : xm.call(mm);
                return Qm ? new Promise((mm => {
                  const xm = setTimeout(mm, 1e4);
                  Qm.finally((() => {
                    clearTimeout(xm), mm()
                  }))
                })) : Promise.resolve()
              }(mm))).then((() => {
                var xm;
                return !(null !== (xm = mm.cantDraw) && void 0 !== xm && xm.call(mm))
              }), (xm => (console.error("Failed to draw the character preview", xm), lm.current === mm && mx.current === am && mm.isReady() && Jm("draw", xm, Ax.current), !1))),
              nm = new Promise((mm => {
                setTimeout((() => {
                  mm("capped")
                }), 1e4)
              })),
              Ym = Xm.then((() => "ended"), (() => "ended"));
            Promise.race([Ym, nm]).then((mm => "capped" === mm ? mm : Om)).then((Xm => {
              if (lm.current !== mm || mx.current !== am) return;
              Qm && cx.current && Kx(!1);
              const nm = Cm.current;
              xm && !xx.current && nm && (xx.current = !0, "capped" === Xm ? function(mm, xm, Qm, am, Xm) {
                Am.has(Qm.owner) || (Am.add(Qm.owner), Jm("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), Qm, (() => {
                  var xm;
                  return {
                    ...null === (xm = mm.drawWaitState) || void 0 === xm ? void 0 : xm.call(mm),
                    ...(0, Pm.deviceLogFields)()
                  }
                }))), am(!1), xm.then((mm => {
                  mm && Xm()
                }))
              }(mm, Om, Ax.current, nm, (() => {
                var xm;
                lm.current === mm && mx.current === am && mm.isReady() && (null === (xm = Rm.current) || void 0 === xm || xm.call(Rm))
              })) : nm(Xm))
            }))
          }))
        }), [Kx]);
      return (0, Om.useImperativeHandle)(xm, (() => {
        const mm = (mm, xm) => {
          var Qm;
          (Mm.current[mm] = xm, null !== Sm && void 0 !== Sm && Sm[mm]) || (null === (Qm = lm.current) || void 0 === Qm || Qm.setCosmetic(mm, xm), Zx())
        };
        return {
          updateCosmetic: mm,
          setAllCosmetics(xm) {
            for (const am of gm.n) {
              var Qm;
              mm(am, null !== (Qm = xm[am]) && void 0 !== Qm ? Qm : (0, Ym.b)(am))
            }
          },
          isReady() {
            var mm, xm;
            return null !== (mm = null === (xm = lm.current) || void 0 === xm ? void 0 : xm.isReady()) && void 0 !== mm && mm
          },
          resetCamera() {
            var mm;
            null === (mm = lm.current) || void 0 === mm || mm.resetCamera()
          },
          setOrbit(mm) {
            var xm;
            null === (xm = lm.current) || void 0 === xm || xm.setOrbit(mm)
          },
          turnCamera(mm) {
            var xm;
            const Qm = cm.c[om];
            null === (xm = lm.current) || void 0 === xm || xm.setOrbit({
              ...Qm,
              yaw: Qm.yaw + mm
            })
          },
          async ensureReadyForCapture(mm) {
            var xm;
            await (null === (xm = lm.current) || void 0 === xm ? void 0 : xm.untilDrawn(mm))
          },
          getDevTools() {
            var mm;
            return null !== (mm = lm.current) && void 0 !== mm && mm.isReady() ? lm.current.dev : null
          },
          hideNametag() {
            var mm;
            return nx.current++, null === (mm = lm.current) || void 0 === mm || mm.setNametag(null), () => {
              var mm, xm;
              (nx.current--, 0 === nx.current) && (null === (mm = lm.current) || void 0 === mm || mm.setNametag(null !== (xm = Qx.current) && void 0 !== xm ? xm : null))
            }
          }
        }
      }), [Sm, om, Zx]), (0, Om.useEffect)((() => {
        const mm = ym.d.register(km);
        let xm = !0;
        return (() => {
          const mm = Km.f.openCharacter(Im.current, om);
          lm.current = mm, im.current = {}, jm(0), mm.ready.then((() => {
            if (xm && lm.current === mm) {
              if (qm.current++, jm(qm.current), Ox.current = Xx.current, void 0 !== Xx.current && mm.setZoom(Xx.current), 0 !== ax.current) {
                const xm = cm.c[om];
                mm.setOrbit({
                  ...xm,
                  yaw: xm.yaw + ax.current
                })
              }
              Lm.current()
            }
          })).catch((Qm => {
            var am;
            (console.error("Failed to set up the character preview", Qm), xm && lm.current === mm) && (Kx(!1), Jm("setup", Qm, Ax.current), null === (am = Hm.current) || void 0 === am || am.call(Hm))
          }))
        })(), () => {
          xm = !1, mm();
          lm.current.close(), lm.current = null
        }
      }), []), (0, Om.useEffect)((() => {
        lm.current.setStill(Nm)
      }), [Nm]), (0, Om.useEffect)((() => {
        Em <= 0 || Bm <= 0 || lm.current.resize(Em, Bm, pm)
      }), [Em, Bm, pm]), (0, Om.useEffect)((() => {
        if (!zm || Ox.current === Um) return;
        Ox.current = Um;
        const mm = lm.current;
        void 0 === Um ? (mm.resetCamera(), mm.setOrbit(cm.c[om])) : mm.setZoom(Um)
      }), [Um, zm, om]), (0, Om.useEffect)((() => {
        if (0 === Wm) return;
        const mm = im.current;
        for (const xm of gm.n) {
          const Qm = null === Sm || void 0 === Sm ? void 0 : Sm[xm],
            am = mm[xm];
          Qm && Qm !== am ? lm.current.setCosmetic(xm, Qm) : !Qm && am && Mm.current[xm] && lm.current.setCosmetic(xm, Mm.current[xm])
        }
        im.current = {
          ...Sm
        }, gx.current = !0, Zx()
      }), [Sm, Wm, Zx]), (0, Om.useEffect)((() => {
        zm && lm.current.playEmote(null !== Tm && void 0 !== Tm ? Tm : null)
      }), [Tm, rm, zm]), (0, Om.useEffect)((() => {
        zm && lm.current.showScene(wm)
      }), [wm, zm]), (0, Om.useEffect)((() => {
        zm && 0 === nx.current && lm.current.setNametag(null !== Gm && void 0 !== Gm ? Gm : null)
      }), [Gm, zm]), (0, Om.useEffect)((() => {
        if (!bx) return;
        const mm = window.setTimeout(Dx, 500);
        return () => {
          window.clearTimeout(mm)
        }
      }), [bx, Dx]), (0, Om.useEffect)((() => {
        if (!zm || null === dm || yx) return;
        const mm = lm.current,
          {
            pitch: xm,
            radius: Qm
          } = cm.c[om];
        if (mm.setOrbit({
            yaw: (0, um.p)(dm),
            pitch: xm,
            radius: Qm
          }), (0, bm.d)()) return () => {
          lm.current === mm && mm.resetCamera()
        };
        const am = performance.now();
        let Xm = 0;
        const Om = nm => {
          lm.current === mm && (mm.setOrbit({
            yaw: dm + (nm - am) / 6e3 * 2 * Math.PI,
            pitch: xm,
            radius: Qm
          }), Xm = requestAnimationFrame(Om))
        };
        return Xm = requestAnimationFrame(Om), () => {
          cancelAnimationFrame(Xm), lm.current === mm && mm.resetCamera()
        }
      }), [zm, dm, yx]), (0, tm.jsx)("div", {
        className: Xm()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: yx
        }),
        ref: Im,
        children: (yx || bx) && (0, tm.jsx)(Dm.f, {
          framing: om,
          xx: wm,
          turntableFromYaw: dm,
          openingTurn: ax.current,
          zoom: Um,
          outfit: Jx,
          leaving: !yx,
          onGone: Dx
        })
      })
    })))
  },
  39396: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      deviceLogFields: () => nm
    });
    var am = Qm(3256),
      Xm = Qm(941);

    function Om(mm) {
      return "number" === typeof mm && Number.isFinite(mm) && mm > 0 ? String(mm) : "unknown"
    }

    function nm() {
      var mm;
      return {
        gpu: null !== (mm = (0, Xm.C)()) && void 0 !== mm ? mm : "unknown",
        deviceMemory: Om((0, am.y)()),
        cores: Om(navigator.hardwareConcurrency)
      }
    }
  },
  39837: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => cm
    });
    var am = Qm(2059),
      Xm = Qm(3804);

    function Om(mm) {
      var xm;
      return {
        ...Xm.c.store,
        yaw: Xm.c.store.yaw + (null !== (xm = am.d[mm].previewYaw) && void 0 !== xm ? xm : 0)
      }
    }

    function nm(mm, xm) {
      mm instanceof Promise ? mm.then(xm).catch((mm => {
        console.error("Couldn't open the preview", mm)
      })) : xm(mm)
    }
    class gm {
      constructor(mm) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nm(mm, (mm => {
          this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
        }))
      }
      show(mm) {
        var xm;
        this.view = mm, null === (xm = this.opened) || void 0 === xm || xm.show(mm)
      }
      resize(mm, xm) {
        var Qm;
        this.size = {
          width: mm,
          height: xm
        }, null === (Qm = this.opened) || void 0 === Qm || Qm.resize(mm, xm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    class Ym {
      constructor(mm) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), nm(mm, (mm => {
          if (this.closed) mm.close();
          else {
            this.opened = mm, null !== this.size && mm.resize(...this.size);
            for (const [xm, Qm] of this.cosmetics) mm.setCosmetic(xm, Qm);
            null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var mm, xm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.isReady()) && void 0 !== mm && mm
      }
      setCosmetic(mm, xm) {
        var Qm;
        this.cosmetics.set(mm, xm), null === (Qm = this.opened) || void 0 === Qm || Qm.setCosmetic(mm, xm)
      }
      setNametag(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setNametag(mm)
      }
      playEmote(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.playEmote(mm)
      }
      setArmour(mm) {
        var xm;
        this.armour = mm, null === (xm = this.opened) || void 0 === xm || xm.setArmour(mm)
      }
      showScene(mm) {
        var xm;
        this.sceneShown = mm, null === (xm = this.opened) || void 0 === xm || xm.showScene(mm)
      }
      setParked(mm) {
        var xm;
        this.parked = mm, null === (xm = this.opened) || void 0 === xm || xm.setParked(mm)
      }
      setStill(mm) {
        var xm;
        this.still = mm, null === (xm = this.opened) || void 0 === xm || xm.setStill(mm)
      }
      setOrbit(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setOrbit(mm)
      }
      resetCamera() {
        var mm;
        null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
      }
      setZoom(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setZoom(mm)
      }
      async untilDrawn(mm) {
        var xm;
        await this.ready, await (null === (xm = this.opened) || void 0 === xm ? void 0 : xm.untilDrawn(mm))
      }
      async untilShown() {
        var mm, xm;
        await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (xm = mm.untilShown) || void 0 === xm ? void 0 : xm.call(mm))
      }
      lastShown() {
        var mm, xm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.lastShown()) && void 0 !== mm ? mm : null
      }
      drawWaitState() {
        var mm, xm, Qm;
        return null === this.opened ? {
          opened: "false"
        } : null !== (mm = null === (xm = (Qm = this.opened).drawWaitState) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : {}
      }
      cantDraw() {
        var mm, xm, Qm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm || null === (Qm = xm.cantDraw) || void 0 === Qm ? void 0 : Qm.call(xm)) && void 0 !== mm && mm
      }
      resize() {
        for (var mm, xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        this.size = Qm, null === (mm = this.opened) || void 0 === mm || mm.resize(...Qm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    const cm = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(mm) {
        this.host = mm
      }
      setDefaultHost(mm) {
        this.makeDefault = mm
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
      openMob(mm) {
        return new gm(this.current().openMob(mm))
      }
      openPet(mm) {
        return new gm(this.current().openPet(mm))
      }
      openMobLineup(mm) {
        return new gm(this.current().openMobLineup(mm))
      }
      client() {
        return this.current().client
      }
      openCharacter(mm, xm) {
        return new Ym(this.current().openCharacter(mm, xm))
      }
    }
  },
  39832: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am.e,
      d: () => Om,
      f: () => am.i
    });
    var am = Qm(39837);
    class Xm {
      constructor() {
        this.client = "wasm"
      }
      open(mm) {
        return Qm.e(235).then((() => Qm(13729))).then((mm => mm.loadWasmPreviews())).then((() => {
          const xm = am.i.hostNow();
          if (xm === this) throw new Error("the wasm client's previews set no host");
          return mm(xm)
        }))
      }
      openMob(mm) {
        return this.open((xm => xm.openMob(mm)))
      }
      openPet(mm) {
        return this.open((xm => xm.openPet(mm)))
      }
      openMobLineup(mm) {
        return this.open((xm => xm.openMobLineup(mm)))
      }
      openCharacter(mm, xm) {
        return this.open((Qm => Qm.openCharacter(mm, xm)))
      }
    }

    function Om(mm) {
      return am.i.openMobLineup(mm)
    }
    am.i.setDefaultHost((() => new Xm))
  },
  41964: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      g: () => Xm,
      i: () => nm
    });
    const am = 4e5,
      Xm = 16e5,
      Om = 2;

    function nm(mm, xm, Qm) {
      let [Xm, nm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, xm], gm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am, Ym = Math.min(Number.isFinite(Qm) && Qm > 0 ? Qm : 1, Om);
      const cm = Math.max(0, Xm, mm) * Math.max(0, nm, xm) * Ym * Ym;
      return cm > gm && (Ym *= Math.sqrt(gm / cm)), [Math.max(1, Math.floor(Math.max(0, mm) * Ym)), Math.max(1, Math.floor(Math.max(0, xm) * Ym))]
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);