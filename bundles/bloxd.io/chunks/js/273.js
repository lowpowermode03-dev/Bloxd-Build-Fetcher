export const id = 273;
export const ids = [272, 273];
export const modules = {
  55154: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      CharacterPreview: () => Ch
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(6195),
      vh = Bh(747),
      Zh = Bh(5248),
      Rh = Bh(3675),
      nh = Bh(39863),
      oh = Bh(6153),
      Wh = Bh(87),
      Th = Bh(42033),
      Hh = Bh(3689),
      th = Bh(1600),
      fh = Bh(3669),
      Xh = Bh(3680),
      Kh = Bh(39425),
      mh = Bh(1364);

    function wh(hh, bh, Bh, xh) {
      let {
        framing: Vh,
        owner: kh
      } = Bh;
      try {
        (0, th.logClientErrorFromEveryPage)(bh, {
          site: "characterPreview",
          step: hh,
          framing: Vh,
          owner: kh,
          client: nh.i.client(),
          ...null === xh || void 0 === xh ? void 0 : xh()
        })
      } catch (Oh) {
        console.warn("Failed to log the character preview's failure", Oh)
      }
    }
    const lh = new Set;
    const Ch = (0, kh.memo)((0, kh.forwardRef)((function(hh, bh) {
      let {
        onReady: Bh,
        onDrawn: xh,
        onLateDrawn: th,
        onSetupFailed: Ch,
        owner: ih = "other",
        framing: Yh = "player",
        forcedCosmetics: Qh,
        EZ: Lh,
        emotePlaySeq: ph,
        turntableFromYaw: dh = null,
        openingTurn: Ih = 0,
        nametag: Jh,
        loadingCover: Sh = !0,
        loadingOutfit: ah,
        zoom: Nh,
        still: gh = !1,
        KB: Fh = !1
      } = hh;
      const sh = (0, kh.useRef)(null),
        {
          width: qh,
          height: zh
        } = (0, Oh.d)(sh),
        ch = Fh && !(0, Wh.isMobile)() && "desktop" === (0, Wh.getPlatformType)() ? Th.e : void 0,
        Dh = (0, kh.useRef)(null),
        jh = (0, kh.useRef)({}),
        eh = (0, kh.useRef)({}),
        [Gh, yh] = (0, kh.useState)(0),
        Ph = (0, kh.useRef)(0),
        rh = Gh > 0,
        Uh = (0, kh.useRef)(Bh);
      Uh.current = Bh;
      const Ah = (0, kh.useRef)(xh);
      Ah.current = xh;
      const Mh = (0, kh.useRef)(th);
      Mh.current = th;
      const Eh = (0, kh.useRef)(Ch);
      Eh.current = Ch;
      const uh = (0, kh.useRef)(null),
        hb = (0, kh.useRef)(!1),
        bb = (0, kh.useRef)(Jh);
      bb.current = Jh;
      const Bb = (0, kh.useRef)(Ih),
        xb = (0, kh.useRef)(Nh);
      xb.current = Nh;
      const Vb = (0, kh.useRef)(Nh),
        kb = (0, kh.useRef)(0),
        Ob = (0, kh.useRef)(!1),
        [vb, Zb] = (0, kh.useState)(!0),
        Rb = (0, kh.useRef)(!0),
        nb = (0, kh.useCallback)((hh => {
          Rb.current = hh, Zb(hh)
        }), []),
        ob = Sh && vb,
        [Wb, Tb] = (0, kh.useState)(ob),
        [Hb, tb] = (0, kh.useState)(!1);
      Wb !== ob && (Tb(ob), tb(!ob && Sh));
      const fb = (0, kh.useCallback)((() => {
          tb(!1)
        }), []),
        [Xb, Kb] = (0, kh.useState)(),
        mb = Object.keys(jh.current).length > 0 ? jh.current : null !== ah && void 0 !== ah ? ah : {},
        wb = null !== Xb && void 0 !== Xb ? Xb : (0, Xh.s)(mb, Qh),
        lb = (0, kh.useRef)({
          framing: Yh,
          owner: ih
        }),
        Cb = (0, kh.useCallback)((() => {
          const hh = Dh.current,
            bh = Boolean(Ah.current) && !hb.current,
            Bh = Rb.current;
          if (!hh || !bh && !Bh || !Ob.current) return;
          const xh = {};
          uh.current = xh, queueMicrotask((() => {
            if (uh.current !== xh) return;
            Bh && Dh.current === hh && Kb((0, Xh.s)(jh.current, eh.current));
            const Vh = Promise.all(vh.y.map((bh => hh.untilDrawn(bh)))),
              kh = Vh.then((() => function(hh) {
                var bh;
                const Bh = null === (bh = hh.untilShown) || void 0 === bh ? void 0 : bh.call(hh);
                return Bh ? new Promise((hh => {
                  const bh = setTimeout(hh, 1e4);
                  Bh.finally((() => {
                    clearTimeout(bh), hh()
                  }))
                })) : Promise.resolve()
              }(hh))).then((() => {
                var bh;
                return !(null !== (bh = hh.cantDraw) && void 0 !== bh && bh.call(hh))
              }), (bh => (console.error("Failed to draw the character preview", bh), Dh.current === hh && uh.current === xh && hh.isReady() && wh("draw", bh, lb.current), !1))),
              Oh = new Promise((hh => {
                setTimeout((() => {
                  hh("capped")
                }), 1e4)
              })),
              Zh = Vh.then((() => "ended"), (() => "ended"));
            Promise.race([Zh, Oh]).then((hh => "capped" === hh ? hh : kh)).then((Vh => {
              if (Dh.current !== hh || uh.current !== xh) return;
              Bh && Rb.current && nb(!1);
              const Oh = Ah.current;
              bh && !hb.current && Oh && (hb.current = !0, "capped" === Vh ? function(hh, bh, Bh, xh, Vh) {
                lh.has(Bh.owner) || (lh.add(Bh.owner), wh("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), Bh, (() => {
                  var bh;
                  return {
                    ...null === (bh = hh.drawWaitState) || void 0 === bh ? void 0 : bh.call(hh),
                    ...(0, Kh.deviceLogFields)()
                  }
                }))), xh(!1), bh.then((hh => {
                  hh && Vh()
                }))
              }(hh, kh, lb.current, Oh, (() => {
                var bh;
                Dh.current === hh && uh.current === xh && hh.isReady() && (null === (bh = Mh.current) || void 0 === bh || bh.call(Mh))
              })) : Oh(Vh))
            }))
          }))
        }), [nb]);
      return (0, kh.useImperativeHandle)(bh, (() => {
        const hh = (hh, bh) => {
          var Bh;
          (jh.current[hh] = bh, null !== Qh && void 0 !== Qh && Qh[hh]) || (null === (Bh = Dh.current) || void 0 === Bh || Bh.setCosmetic(hh, bh), Cb())
        };
        return {
          updateCosmetic: hh,
          setAllCosmetics(bh) {
            for (const xh of vh.y) {
              var Bh;
              hh(xh, null !== (Bh = bh[xh]) && void 0 !== Bh ? Bh : (0, Zh.c)(xh))
            }
          },
          isReady() {
            var hh, bh;
            return null !== (hh = null === (bh = Dh.current) || void 0 === bh ? void 0 : bh.isReady()) && void 0 !== hh && hh
          },
          resetCamera() {
            var hh;
            null === (hh = Dh.current) || void 0 === hh || hh.resetCamera()
          },
          setOrbit(hh) {
            var bh;
            null === (bh = Dh.current) || void 0 === bh || bh.setOrbit(hh)
          },
          turnCamera(hh) {
            var bh;
            const Bh = Rh.e[Yh];
            null === (bh = Dh.current) || void 0 === bh || bh.setOrbit({
              ...Bh,
              yaw: Bh.yaw + hh
            })
          },
          async ensureReadyForCapture(hh) {
            var bh;
            await (null === (bh = Dh.current) || void 0 === bh ? void 0 : bh.untilDrawn(hh))
          },
          getDevTools() {
            var hh;
            return null !== (hh = Dh.current) && void 0 !== hh && hh.isReady() ? Dh.current.dev : null
          },
          hideNametag() {
            var hh;
            return kb.current++, null === (hh = Dh.current) || void 0 === hh || hh.setNametag(null), () => {
              var hh, bh;
              (kb.current--, 0 === kb.current) && (null === (hh = Dh.current) || void 0 === hh || hh.setNametag(null !== (bh = bb.current) && void 0 !== bh ? bh : null))
            }
          }
        }
      }), [Qh, Yh, Cb]), (0, kh.useEffect)((() => {
        const hh = oh.d.register(ih);
        let bh = !0;
        return (() => {
          const hh = nh.i.openCharacter(sh.current, Yh);
          Dh.current = hh, eh.current = {}, yh(0), hh.ready.then((() => {
            if (bh && Dh.current === hh) {
              if (Ph.current++, yh(Ph.current), Vb.current = xb.current, void 0 !== xb.current && hh.setZoom(xb.current), 0 !== Bb.current) {
                const bh = Rh.e[Yh];
                hh.setOrbit({
                  ...bh,
                  yaw: bh.yaw + Bb.current
                })
              }
              Uh.current()
            }
          })).catch((Bh => {
            var xh;
            (console.error("Failed to set up the character preview", Bh), bh && Dh.current === hh) && (nb(!1), wh("setup", Bh, lb.current), null === (xh = Eh.current) || void 0 === xh || xh.call(Eh))
          }))
        })(), () => {
          bh = !1, hh();
          Dh.current.close(), Dh.current = null
        }
      }), []), (0, kh.useEffect)((() => {
        Dh.current.setStill(gh)
      }), [gh]), (0, kh.useEffect)((() => {
        qh <= 0 || zh <= 0 || Dh.current.resize(qh, zh, ch)
      }), [qh, zh, ch]), (0, kh.useEffect)((() => {
        if (!rh || Vb.current === Nh) return;
        Vb.current = Nh;
        const hh = Dh.current;
        void 0 === Nh ? (hh.resetCamera(), hh.setOrbit(Rh.e[Yh])) : hh.setZoom(Nh)
      }), [Nh, rh, Yh]), (0, kh.useEffect)((() => {
        if (0 === Gh) return;
        const hh = eh.current;
        for (const bh of vh.y) {
          const Bh = null === Qh || void 0 === Qh ? void 0 : Qh[bh],
            xh = hh[bh];
          Bh && Bh !== xh ? Dh.current.setCosmetic(bh, Bh) : !Bh && xh && jh.current[bh] && Dh.current.setCosmetic(bh, jh.current[bh])
        }
        eh.current = {
          ...Qh
        }, Ob.current = !0, Cb()
      }), [Qh, Gh, Cb]), (0, kh.useEffect)((() => {
        rh && Dh.current.playEmote(null !== Lh && void 0 !== Lh ? Lh : null)
      }), [Lh, ph, rh]), (0, kh.useEffect)((() => {
        rh && Dh.current.showScene(Fh)
      }), [Fh, rh]), (0, kh.useEffect)((() => {
        rh && 0 === kb.current && Dh.current.setNametag(null !== Jh && void 0 !== Jh ? Jh : null)
      }), [Jh, rh]), (0, kh.useEffect)((() => {
        if (!Hb) return;
        const hh = window.setTimeout(fb, 500);
        return () => {
          window.clearTimeout(hh)
        }
      }), [Hb, fb]), (0, kh.useEffect)((() => {
        if (!rh || null === dh || ob) return;
        const hh = Dh.current,
          {
            pitch: bh,
            radius: Bh
          } = Rh.e[Yh];
        if (hh.setOrbit({
            yaw: (0, Xh.n)(dh),
            pitch: bh,
            radius: Bh
          }), (0, Hh.d)()) return () => {
          Dh.current === hh && hh.resetCamera()
        };
        const xh = performance.now();
        let Vh = 0;
        const kh = Oh => {
          Dh.current === hh && (hh.setOrbit({
            yaw: dh + (Oh - xh) / 6e3 * 2 * Math.PI,
            pitch: bh,
            radius: Bh
          }), Vh = requestAnimationFrame(kh))
        };
        return Vh = requestAnimationFrame(kh), () => {
          cancelAnimationFrame(Vh), Dh.current === hh && hh.resetCamera()
        }
      }), [rh, dh, ob]), (0, mh.jsx)("div", {
        className: Vh()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: ob
        }),
        ref: sh,
        children: (ob || Hb) && (0, mh.jsx)(fh.h, {
          framing: Yh,
          turntableFromYaw: dh,
          openingTurn: Bb.current,
          zoom: Nh,
          outfit: wb,
          leaving: !ob,
          onGone: fb
        })
      })
    })))
  },
  39425: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      deviceLogFields: () => Oh
    });
    var xh = Bh(3166),
      Vh = Bh(933);

    function kh(hh) {
      return "number" === typeof hh && Number.isFinite(hh) && hh > 0 ? String(hh) : "unknown"
    }

    function Oh() {
      var hh;
      return {
        gpu: null !== (hh = (0, Vh.y)()) && void 0 !== hh ? hh : "unknown",
        deviceMemory: kh((0, xh.u)()),
        cores: kh(navigator.hardwareConcurrency)
      }
    }
  },
  39872: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      g: () => Rh
    });
    var xh = Bh(2022),
      Vh = Bh(3675);

    function kh(hh) {
      var bh;
      return {
        ...Vh.e.store,
        yaw: Vh.e.store.yaw + (null !== (bh = xh.d[hh].previewYaw) && void 0 !== bh ? bh : 0)
      }
    }

    function Oh(hh, bh) {
      hh instanceof Promise ? hh.then(bh).catch((hh => {
        console.error("Couldn't open the preview", hh)
      })) : bh(hh)
    }
    class vh {
      constructor(hh) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Oh(hh, (hh => {
          this.closed ? hh.close() : (this.opened = hh, null !== this.size && hh.resize(this.size.width, this.size.height), null !== this.view && hh.show(this.view))
        }))
      }
      show(hh) {
        var bh;
        this.view = hh, null === (bh = this.opened) || void 0 === bh || bh.show(hh)
      }
      resize(hh, bh) {
        var Bh;
        this.size = {
          width: hh,
          height: bh
        }, null === (Bh = this.opened) || void 0 === Bh || Bh.resize(hh, bh)
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
      }
    }
    class Zh {
      constructor(hh) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(hh).then((hh => hh.ready)), Oh(hh, (hh => {
          if (this.closed) hh.close();
          else {
            this.opened = hh, null !== this.size && hh.resize(...this.size);
            for (const [bh, Bh] of this.cosmetics) hh.setCosmetic(bh, Bh);
            null !== this.armour && hh.setArmour(this.armour), this.still && hh.setStill(!0), this.sceneShown && hh.showScene(!0), this.parked && hh.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var hh, bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.isReady()) && void 0 !== hh && hh
      }
      setCosmetic(hh, bh) {
        var Bh;
        this.cosmetics.set(hh, bh), null === (Bh = this.opened) || void 0 === Bh || Bh.setCosmetic(hh, bh)
      }
      setNametag(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setNametag(hh)
      }
      playEmote(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.playEmote(hh)
      }
      setArmour(hh) {
        var bh;
        this.armour = hh, null === (bh = this.opened) || void 0 === bh || bh.setArmour(hh)
      }
      showScene(hh) {
        var bh;
        this.sceneShown = hh, null === (bh = this.opened) || void 0 === bh || bh.showScene(hh)
      }
      setParked(hh) {
        var bh;
        this.parked = hh, null === (bh = this.opened) || void 0 === bh || bh.setParked(hh)
      }
      setStill(hh) {
        var bh;
        this.still = hh, null === (bh = this.opened) || void 0 === bh || bh.setStill(hh)
      }
      setOrbit(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setOrbit(hh)
      }
      resetCamera() {
        var hh;
        null === (hh = this.opened) || void 0 === hh || hh.resetCamera()
      }
      setZoom(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setZoom(hh)
      }
      async untilDrawn(hh) {
        var bh;
        await this.ready, await (null === (bh = this.opened) || void 0 === bh ? void 0 : bh.untilDrawn(hh))
      }
      async untilShown() {
        var hh, bh;
        await this.ready, await (null === (hh = this.opened) || void 0 === hh || null === (bh = hh.untilShown) || void 0 === bh ? void 0 : bh.call(hh))
      }
      lastShown() {
        var hh, bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.lastShown()) && void 0 !== hh ? hh : null
      }
      drawWaitState() {
        var hh, bh, Bh;
        return null === this.opened ? {
          opened: "false"
        } : null !== (hh = null === (bh = (Bh = this.opened).drawWaitState) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : {}
      }
      cantDraw() {
        var hh, bh, Bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh || null === (Bh = bh.cantDraw) || void 0 === Bh ? void 0 : Bh.call(bh)) && void 0 !== hh && hh
      }
      resize() {
        for (var hh, bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        this.size = Bh, null === (hh = this.opened) || void 0 === hh || hh.resize(...Bh)
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
      }
    }
    const Rh = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(hh) {
        this.host = hh
      }
      setDefaultHost(hh) {
        this.makeDefault = hh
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
      openMob(hh) {
        return new vh(this.current().openMob(hh))
      }
      openPet(hh) {
        return new vh(this.current().openPet(hh))
      }
      openMobLineup(hh) {
        return new vh(this.current().openMobLineup(hh))
      }
      client() {
        return this.current().client
      }
      openCharacter(hh, bh) {
        return new Zh(this.current().openCharacter(hh, bh))
      }
    }
  },
  39863: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh.c,
      f: () => kh,
      i: () => xh.g
    });
    var xh = Bh(39872);
    class Vh {
      constructor() {
        this.client = "wasm"
      }
      open(hh) {
        return Bh.e(234).then((() => Bh(13710))).then((hh => hh.loadWasmPreviews())).then((() => {
          const bh = xh.g.hostNow();
          if (bh === this) throw new Error("the wasm client's previews set no host");
          return hh(bh)
        }))
      }
      openMob(hh) {
        return this.open((bh => bh.openMob(hh)))
      }
      openPet(hh) {
        return this.open((bh => bh.openPet(hh)))
      }
      openMobLineup(hh) {
        return this.open((bh => bh.openMobLineup(hh)))
      }
      openCharacter(hh, bh) {
        return this.open((Bh => Bh.openCharacter(hh, bh)))
      }
    }

    function kh(hh) {
      return xh.g.openMobLineup(hh)
    }
    xh.g.setDefaultHost((() => new Vh))
  },
  42033: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh,
      e: () => Vh,
      g: () => Oh
    });
    const xh = 4e5,
      Vh = 16e5,
      kh = 2;

    function Oh(hh, bh, Bh) {
      let [Vh, Oh] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [hh, bh], vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh, Zh = Math.min(Number.isFinite(Bh) && Bh > 0 ? Bh : 1, kh);
      const Rh = Math.max(0, Vh, hh) * Math.max(0, Oh, bh) * Zh * Zh;
      return Rh > vh && (Zh *= Math.sqrt(vh / Rh)), [Math.max(1, Math.floor(Math.max(0, hh) * Zh)), Math.max(1, Math.floor(Math.max(0, bh) * Zh))]
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);