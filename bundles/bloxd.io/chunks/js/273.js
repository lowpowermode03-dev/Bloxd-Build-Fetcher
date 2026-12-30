export const id = 273;
export const ids = [272, 273];
export const modules = {
  55054: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      CharacterPreview: () => Pw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(6307),
      Ow = xw(821),
      Ww = xw(5363),
      Sw = xw(3805),
      Cw = xw(39971),
      Hw = xw(6266),
      bw = xw(106),
      mw = xw(42123),
      Dw = xw(3823),
      Yw = xw(1696),
      tw = xw(3796),
      Mw = xw(3808),
      nw = xw(39540),
      Vw = xw(1446);

    function Iw(ww, dw, xw, sw) {
      let {
        framing: Kw,
        owner: ow
      } = xw;
      try {
        (0, Yw.logClientErrorFromEveryPage)(dw, {
          site: "characterPreview",
          step: ww,
          framing: Kw,
          owner: ow,
          client: Cw.l.client(),
          ...null === sw || void 0 === sw ? void 0 : sw()
        })
      } catch (vw) {
        console.warn("Failed to log the character preview's failure", vw)
      }
    }
    const Nw = new Set;
    const Pw = (0, ow.memo)((0, ow.forwardRef)((function(ww, dw) {
      let {
        onReady: xw,
        onDrawn: sw,
        onLateDrawn: Yw,
        onSetupFailed: Pw,
        owner: yw = "other",
        framing: Ew = "player",
        forcedCosmetics: fw,
        nS: Jw,
        emotePlaySeq: pw,
        turntableFromYaw: Tw = null,
        openingTurn: Uw = 0,
        nametag: iw,
        loadingCover: aw = !0,
        loadingOutfit: Aw,
        zoom: jw,
        still: hw = !1,
        xx: qw = !1
      } = ww;
      const uw = (0, ow.useRef)(null),
        {
          width: rw,
          height: lw
        } = (0, vw.c)(uw),
        kw = qw && !(0, bw.isMobile)() && "desktop" === (0, bw.getPlatformType)() ? mw.h : void 0,
        Qw = (0, ow.useRef)(null),
        Rw = (0, ow.useRef)({}),
        zw = (0, ow.useRef)({}),
        [ew, Gw] = (0, ow.useState)(0),
        Fw = (0, ow.useRef)(0),
        Zw = ew > 0,
        Xw = (0, ow.useRef)(xw);
      Xw.current = xw;
      const Bw = (0, ow.useRef)(sw);
      Bw.current = sw;
      const Lw = (0, ow.useRef)(Yw);
      Lw.current = Yw;
      const gw = (0, ow.useRef)(Pw);
      gw.current = Pw;
      const wd = (0, ow.useRef)(null),
        dd = (0, ow.useRef)(!1),
        xd = (0, ow.useRef)(iw);
      xd.current = iw;
      const sd = (0, ow.useRef)(Uw),
        Kd = (0, ow.useRef)(jw);
      Kd.current = jw;
      const od = (0, ow.useRef)(jw),
        vd = (0, ow.useRef)(0),
        Od = (0, ow.useRef)(!1),
        [Wd, Sd] = (0, ow.useState)(!0),
        Cd = (0, ow.useRef)(!0),
        Hd = (0, ow.useCallback)((ww => {
          Cd.current = ww, Sd(ww)
        }), []),
        bd = aw && Wd,
        [md, Dd] = (0, ow.useState)(bd),
        [Yd, td] = (0, ow.useState)(!1);
      md !== bd && (Dd(bd), td(!bd && aw));
      const cd = (0, ow.useCallback)((() => {
          td(!1)
        }), []),
        [Md, nd] = (0, ow.useState)(),
        Vd = Object.keys(Rw.current).length > 0 ? Rw.current : null !== Aw && void 0 !== Aw ? Aw : {},
        Id = null !== Md && void 0 !== Md ? Md : (0, Mw.v)(Vd, fw),
        Nd = (0, ow.useRef)({
          framing: Ew,
          owner: yw
        }),
        Pd = (0, ow.useCallback)((() => {
          const ww = Qw.current,
            dw = Boolean(Bw.current) && !dd.current,
            xw = Cd.current;
          if (!ww || !dw && !xw || !Od.current) return;
          const sw = {};
          wd.current = sw, queueMicrotask((() => {
            if (wd.current !== sw) return;
            xw && Qw.current === ww && nd((0, Mw.v)(Rw.current, zw.current));
            const Kw = Promise.all(Ow.y.map((dw => ww.untilDrawn(dw)))),
              ow = Kw.then((() => function(ww) {
                var dw;
                const xw = null === (dw = ww.untilShown) || void 0 === dw ? void 0 : dw.call(ww);
                return xw ? new Promise((ww => {
                  const dw = setTimeout(ww, 1e4);
                  xw.finally((() => {
                    clearTimeout(dw), ww()
                  }))
                })) : Promise.resolve()
              }(ww))).then((() => {
                var dw;
                return !(null !== (dw = ww.cantDraw) && void 0 !== dw && dw.call(ww))
              }), (dw => (console.error("Failed to draw the character preview", dw), Qw.current === ww && wd.current === sw && ww.isReady() && Iw("draw", dw, Nd.current), !1))),
              vw = new Promise((ww => {
                setTimeout((() => {
                  ww("capped")
                }), 1e4)
              })),
              Ww = Kw.then((() => "ended"), (() => "ended"));
            Promise.race([Ww, vw]).then((ww => "capped" === ww ? ww : ow)).then((Kw => {
              if (Qw.current !== ww || wd.current !== sw) return;
              xw && Cd.current && Hd(!1);
              const vw = Bw.current;
              dw && !dd.current && vw && (dd.current = !0, "capped" === Kw ? function(ww, dw, xw, sw, Kw) {
                Nw.has(xw.owner) || (Nw.add(xw.owner), Iw("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), xw, (() => {
                  var dw;
                  return {
                    ...null === (dw = ww.drawWaitState) || void 0 === dw ? void 0 : dw.call(ww),
                    ...(0, nw.deviceLogFields)()
                  }
                }))), sw(!1), dw.then((ww => {
                  ww && Kw()
                }))
              }(ww, ow, Nd.current, vw, (() => {
                var dw;
                Qw.current === ww && wd.current === sw && ww.isReady() && (null === (dw = Lw.current) || void 0 === dw || dw.call(Lw))
              })) : vw(Kw))
            }))
          }))
        }), [Hd]);
      return (0, ow.useImperativeHandle)(dw, (() => {
        const ww = (ww, dw) => {
          var xw;
          (Rw.current[ww] = dw, null !== fw && void 0 !== fw && fw[ww]) || (null === (xw = Qw.current) || void 0 === xw || xw.setCosmetic(ww, dw), Pd())
        };
        return {
          updateCosmetic: ww,
          setAllCosmetics(dw) {
            for (const sw of Ow.y) {
              var xw;
              ww(sw, null !== (xw = dw[sw]) && void 0 !== xw ? xw : (0, Ww.d)(sw))
            }
          },
          isReady() {
            var ww, dw;
            return null !== (ww = null === (dw = Qw.current) || void 0 === dw ? void 0 : dw.isReady()) && void 0 !== ww && ww
          },
          resetCamera() {
            var ww;
            null === (ww = Qw.current) || void 0 === ww || ww.resetCamera()
          },
          setOrbit(ww) {
            var dw;
            null === (dw = Qw.current) || void 0 === dw || dw.setOrbit(ww)
          },
          turnCamera(ww) {
            var dw;
            const xw = Sw.c[Ew];
            null === (dw = Qw.current) || void 0 === dw || dw.setOrbit({
              ...xw,
              yaw: xw.yaw + ww
            })
          },
          async ensureReadyForCapture(ww) {
            var dw;
            await (null === (dw = Qw.current) || void 0 === dw ? void 0 : dw.untilDrawn(ww))
          },
          getDevTools() {
            var ww;
            return null !== (ww = Qw.current) && void 0 !== ww && ww.isReady() ? Qw.current.dev : null
          },
          hideNametag() {
            var ww;
            return vd.current++, null === (ww = Qw.current) || void 0 === ww || ww.setNametag(null), () => {
              var ww, dw;
              (vd.current--, 0 === vd.current) && (null === (ww = Qw.current) || void 0 === ww || ww.setNametag(null !== (dw = xd.current) && void 0 !== dw ? dw : null))
            }
          }
        }
      }), [fw, Ew, Pd]), (0, ow.useEffect)((() => {
        const ww = Hw.e.register(yw);
        let dw = !0;
        return (() => {
          const ww = Cw.l.openCharacter(uw.current, Ew);
          Qw.current = ww, zw.current = {}, Gw(0), ww.ready.then((() => {
            if (dw && Qw.current === ww) {
              if (Fw.current++, Gw(Fw.current), od.current = Kd.current, void 0 !== Kd.current && ww.setZoom(Kd.current), 0 !== sd.current) {
                const dw = Sw.c[Ew];
                ww.setOrbit({
                  ...dw,
                  yaw: dw.yaw + sd.current
                })
              }
              Xw.current()
            }
          })).catch((xw => {
            var sw;
            (console.error("Failed to set up the character preview", xw), dw && Qw.current === ww) && (Hd(!1), Iw("setup", xw, Nd.current), null === (sw = gw.current) || void 0 === sw || sw.call(gw))
          }))
        })(), () => {
          dw = !1, ww();
          Qw.current.close(), Qw.current = null
        }
      }), []), (0, ow.useEffect)((() => {
        Qw.current.setStill(hw)
      }), [hw]), (0, ow.useEffect)((() => {
        rw <= 0 || lw <= 0 || Qw.current.resize(rw, lw, kw)
      }), [rw, lw, kw]), (0, ow.useEffect)((() => {
        if (!Zw || od.current === jw) return;
        od.current = jw;
        const ww = Qw.current;
        void 0 === jw ? (ww.resetCamera(), ww.setOrbit(Sw.c[Ew])) : ww.setZoom(jw)
      }), [jw, Zw, Ew]), (0, ow.useEffect)((() => {
        if (0 === ew) return;
        const ww = zw.current;
        for (const dw of Ow.y) {
          const xw = null === fw || void 0 === fw ? void 0 : fw[dw],
            sw = ww[dw];
          xw && xw !== sw ? Qw.current.setCosmetic(dw, xw) : !xw && sw && Rw.current[dw] && Qw.current.setCosmetic(dw, Rw.current[dw])
        }
        zw.current = {
          ...fw
        }, Od.current = !0, Pd()
      }), [fw, ew, Pd]), (0, ow.useEffect)((() => {
        Zw && Qw.current.playEmote(null !== Jw && void 0 !== Jw ? Jw : null)
      }), [Jw, pw, Zw]), (0, ow.useEffect)((() => {
        Zw && Qw.current.showScene(qw)
      }), [qw, Zw]), (0, ow.useEffect)((() => {
        Zw && 0 === vd.current && Qw.current.setNametag(null !== iw && void 0 !== iw ? iw : null)
      }), [iw, Zw]), (0, ow.useEffect)((() => {
        if (!Yd) return;
        const ww = window.setTimeout(cd, 500);
        return () => {
          window.clearTimeout(ww)
        }
      }), [Yd, cd]), (0, ow.useEffect)((() => {
        if (!Zw || null === Tw || bd) return;
        const ww = Qw.current,
          {
            pitch: dw,
            radius: xw
          } = Sw.c[Ew];
        if (ww.setOrbit({
            yaw: (0, Mw.r)(Tw),
            pitch: dw,
            radius: xw
          }), (0, Dw.b)()) return () => {
          Qw.current === ww && ww.resetCamera()
        };
        const sw = performance.now();
        let Kw = 0;
        const ow = vw => {
          Qw.current === ww && (ww.setOrbit({
            yaw: Tw + (vw - sw) / 6e3 * 2 * Math.PI,
            pitch: dw,
            radius: xw
          }), Kw = requestAnimationFrame(ow))
        };
        return Kw = requestAnimationFrame(ow), () => {
          cancelAnimationFrame(Kw), Qw.current === ww && ww.resetCamera()
        }
      }), [Zw, Tw, bd]), (0, Vw.jsx)("div", {
        className: Kw()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: bd
        }),
        ref: uw,
        children: (bd || Yd) && (0, Vw.jsx)(tw.h, {
          framing: Ew,
          turntableFromYaw: Tw,
          openingTurn: sd.current,
          zoom: jw,
          outfit: Id,
          leaving: !bd,
          onGone: cd
        })
      })
    })))
  },
  39540: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      deviceLogFields: () => vw
    });
    var sw = xw(3322),
      Kw = xw(1005);

    function ow(ww) {
      return "number" === typeof ww && Number.isFinite(ww) && ww > 0 ? String(ww) : "unknown"
    }

    function vw() {
      var ww;
      return {
        gpu: null !== (ww = (0, Kw.B)()) && void 0 !== ww ? ww : "unknown",
        deviceMemory: ow((0, sw.t)()),
        cores: ow(navigator.hardwareConcurrency)
      }
    }
  },
  39979: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => Sw
    });
    var sw = xw(2185),
      Kw = xw(3805);

    function ow(ww) {
      var dw;
      return {
        ...Kw.c.store,
        yaw: Kw.c.store.yaw + (null !== (dw = sw.b[ww].previewYaw) && void 0 !== dw ? dw : 0)
      }
    }

    function vw(ww, dw) {
      ww instanceof Promise ? ww.then(dw).catch((ww => {
        console.error("Couldn't open the preview", ww)
      })) : dw(ww)
    }
    class Ow {
      constructor(ww) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, vw(ww, (ww => {
          this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
        }))
      }
      show(ww) {
        var dw;
        this.view = ww, null === (dw = this.opened) || void 0 === dw || dw.show(ww)
      }
      resize(ww, dw) {
        var xw;
        this.size = {
          width: ww,
          height: dw
        }, null === (xw = this.opened) || void 0 === xw || xw.resize(ww, dw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    class Ww {
      constructor(ww) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), vw(ww, (ww => {
          if (this.closed) ww.close();
          else {
            this.opened = ww, null !== this.size && ww.resize(...this.size);
            for (const [dw, xw] of this.cosmetics) ww.setCosmetic(dw, xw);
            null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.sceneShown && ww.showScene(!0), this.parked && ww.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ww, dw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.isReady()) && void 0 !== ww && ww
      }
      setCosmetic(ww, dw) {
        var xw;
        this.cosmetics.set(ww, dw), null === (xw = this.opened) || void 0 === xw || xw.setCosmetic(ww, dw)
      }
      setNametag(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setNametag(ww)
      }
      playEmote(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.playEmote(ww)
      }
      setArmour(ww) {
        var dw;
        this.armour = ww, null === (dw = this.opened) || void 0 === dw || dw.setArmour(ww)
      }
      showScene(ww) {
        var dw;
        this.sceneShown = ww, null === (dw = this.opened) || void 0 === dw || dw.showScene(ww)
      }
      setParked(ww) {
        var dw;
        this.parked = ww, null === (dw = this.opened) || void 0 === dw || dw.setParked(ww)
      }
      setStill(ww) {
        var dw;
        this.still = ww, null === (dw = this.opened) || void 0 === dw || dw.setStill(ww)
      }
      setOrbit(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setOrbit(ww)
      }
      resetCamera() {
        var ww;
        null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
      }
      setZoom(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setZoom(ww)
      }
      async untilDrawn(ww) {
        var dw;
        await this.ready, await (null === (dw = this.opened) || void 0 === dw ? void 0 : dw.untilDrawn(ww))
      }
      async untilShown() {
        var ww, dw;
        await this.ready, await (null === (ww = this.opened) || void 0 === ww || null === (dw = ww.untilShown) || void 0 === dw ? void 0 : dw.call(ww))
      }
      lastShown() {
        var ww, dw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.lastShown()) && void 0 !== ww ? ww : null
      }
      drawWaitState() {
        var ww, dw, xw;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ww = null === (dw = (xw = this.opened).drawWaitState) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : {}
      }
      cantDraw() {
        var ww, dw, xw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw || null === (xw = dw.cantDraw) || void 0 === xw ? void 0 : xw.call(dw)) && void 0 !== ww && ww
      }
      resize() {
        for (var ww, dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        this.size = xw, null === (ww = this.opened) || void 0 === ww || ww.resize(...xw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    const Sw = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ww) {
        this.host = ww
      }
      setDefaultHost(ww) {
        this.makeDefault = ww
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
      openMob(ww) {
        return new Ow(this.current().openMob(ww))
      }
      openPet(ww) {
        return new Ow(this.current().openPet(ww))
      }
      openMobLineup(ww) {
        return new Ow(this.current().openMobLineup(ww))
      }
      client() {
        return this.current().client
      }
      openCharacter(ww, dw) {
        return new Ww(this.current().openCharacter(ww, dw))
      }
    }
  },
  39971: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw.b,
      h: () => ow,
      l: () => sw.e
    });
    var sw = xw(39979);
    class Kw {
      constructor() {
        this.client = "wasm"
      }
      open(ww) {
        return xw.e(234).then((() => xw(13719))).then((ww => ww.loadWasmPreviews())).then((() => {
          const dw = sw.e.hostNow();
          if (dw === this) throw new Error("the wasm client's previews set no host");
          return ww(dw)
        }))
      }
      openMob(ww) {
        return this.open((dw => dw.openMob(ww)))
      }
      openPet(ww) {
        return this.open((dw => dw.openPet(ww)))
      }
      openMobLineup(ww) {
        return this.open((dw => dw.openMobLineup(ww)))
      }
      openCharacter(ww, dw) {
        return this.open((xw => xw.openCharacter(ww, dw)))
      }
    }

    function ow(ww) {
      return sw.e.openMobLineup(ww)
    }
    sw.e.setDefaultHost((() => new Kw))
  },
  42123: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      h: () => Kw,
      j: () => vw
    });
    const sw = 4e5,
      Kw = 16e5,
      ow = 2;

    function vw(ww, dw, xw) {
      let [Kw, vw] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ww, dw], Ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sw, Ww = Math.min(Number.isFinite(xw) && xw > 0 ? xw : 1, ow);
      const Sw = Math.max(0, Kw, ww) * Math.max(0, vw, dw) * Ww * Ww;
      return Sw > Ow && (Ww *= Math.sqrt(Ow / Sw)), [Math.max(1, Math.floor(Math.max(0, ww) * Ww)), Math.max(1, Math.floor(Math.max(0, dw) * Ww))]
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);