export const id = 20;
export const ids = [20];
export const modules = {
  42888: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      h: () => nw,
      j: () => mw,
      m: () => Iw,
      q: () => bw,
      t: () => Vw,
      v: () => Mw
    });
    var sw = xw(39867),
      Kw = xw(5027),
      ow = xw(5035),
      vw = xw(13466),
      Ow = xw(2038),
      Ww = xw(7286),
      Sw = xw(66),
      Cw = xw(77),
      Hw = xw(1446);

    function bw() {
      var ww;
      return (0, Ow.j)(Kw.e, (0, Kw.z)()), (0, Hw.jsx)(Hw.Fragment, {
        children: null === (ww = (0, Kw.z)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function mw(ww) {
      var dw;
      let {
        show: xw
      } = ww;
      (0, Ow.j)(Kw.e, (0, Kw.z)());
      const Ww = null === (dw = (0, Kw.z)()) || void 0 === dw ? void 0 : dw.menu;
      return (0, Sw.useEffect)((() => {
        var ww;
        xw || (null === Ww || void 0 === Ww || null === (ww = Ww.onClose) || void 0 === ww || ww.call(Ww), (0, ow.o)())
      }), [xw, Ww]), (0, Sw.useEffect)((() => xw ? (0, vw.f)(ow.t, ow.e) : void 0), [xw]), (0, Hw.jsx)(sw.c, {
        showing: xw,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ww || void 0 === Ww ? void 0 : Ww.content
      })
    }
    const Dw = new Map;

    function Yw(ww) {
      let dw = Dw.get(ww);
      return dw || (dw = new Ww.e, Dw.set(ww, dw)), dw
    }

    function tw(ww) {
      let {
        placement: dw = "bottom"
      } = ww;
      const xw = (0, Sw.useRef)(null);
      return (0, Sw.useLayoutEffect)((() => Yw(dw).claim(xw.current)), [dw]), (0, Hw.jsx)("div", {
        ref: xw,
        id: `clientGameHud-${dw}`,
        style: {
          display: "contents"
        }
      })
    }

    function Mw(ww) {
      return (0, Ww.f)(Yw(ww))
    }

    function nw(ww) {
      let {
        children: dw,
        placement: xw = "bottom"
      } = ww;
      const sw = Mw(xw);
      return sw ? (0, Cw.createPortal)(dw, sw) : null
    }
    const Vw = new Ww.e;

    function Iw() {
      const ww = (0, Ww.f)(Vw);
      return (0, Hw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, Hw.jsx)(tw, {
          placement: "topCentre"
        })
      })
    }
  },
  39867: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(7630),
      Kw = xw(7617);

    function ow(ww) {
      let {
        children: dw,
        showing: xw,
        globallyUniqueKey: ow,
        alwaysMountChildren: vw = !1,
        doGameplayStartStopOnShow: Ow = !0,
        keepsMovement: Ww = !1
      } = ww;
      return (0, Kw.c)(!0, xw, ow, Ww), (0, sw.b)(Ow, xw), xw || vw ? dw : null
    }
  },
  42896: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      h: () => Kw,
      l: () => ow
    });
    var sw = xw(66);

    function Kw(ww) {
      return Ow(ww, Ww)
    }

    function ow(ww) {
      return Ow(ww, Sw)
    }

    function vw(ww) {
      return `${Math.floor(ww/60)}:${String(ww%60).padStart(2,"0")}`
    }

    function Ow(ww, dw) {
      const [, xw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        if (0 === ww) return;
        const sw = window.setInterval((() => {
          const sw = dw(ww);
          xw((dw => (null === dw || void 0 === dw ? void 0 : dw.endsAt) === ww && dw.value === sw ? dw : {
            endsAt: ww,
            value: sw
          }))
        }), 250);
        return () => {
          window.clearInterval(sw)
        }
      }), [ww, dw]), dw(ww)
    }

    function Ww(ww) {
      return (ww - performance.now()) / 1e3
    }

    function Sw(ww) {
      return Math.max(0, Math.ceil(Ww(ww)))
    }
  },
  42921: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    const sw = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function Kw(ww, dw, xw) {
      const Kw = Math.abs(ww - dw),
        ow = Date.now() - xw;
      for (const vw of sw)
        if (ww < vw.maxDist) return Kw >= vw.hardUpdateDist || ow > vw.timeBetweenSoftChecks && Kw >= vw.softUpdateDist;
      return !1
    }
  },
  13466: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      f: () => Kw
    });
    let sw = null;
    const Kw = function(ww) {
        const dw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return sw = dw, () => {
          sw === dw && (sw = null)
        }
      },
      ow = () => {
        var ww;
        return null !== (ww = sw) && void 0 !== ww && ww.canCycle() ? sw.cycle : null
      }
  },
  66037: (ww, dw, xw) => {
    function sw(ww, dw, xw) {
      var sw;
      const {
        width: Kw,
        height: ow
      } = xw, vw = null !== (sw = ww.text) && void 0 !== sw ? sw : ww, Ow = (vw.x / 100 - .5) * Kw, Ww = (vw.y / 100 - .5) * ow, Sw = Kw / 2 - dw.x;
      if (null !== ww.text && Math.abs(Ow) <= Sw && Ww >= dw.top - ow / 2 && Ww <= ow / 2 - dw.bottom) return {
        x: vw.x,
        y: vw.y
      };
      const Cw = Math.min(0 === Ow ? 1 / 0 : Sw / Math.abs(Ow), Ww > 0 ? (ow / 2 - dw.bottom) / Ww : Ww < 0 ? (dw.top - ow / 2) / Ww : 1 / 0);
      return !Number.isFinite(Cw) || Cw < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Ow * Cw / Kw * 100,
        y: 50 + Ww * Cw / ow * 100
      }
    }
    xw.d(dw, {
      e: () => sw
    })
  },
  65709: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    const sw = 1e3;

    function Kw(ww, dw) {
      const xw = performance.now() + ww;
      return 0 !== dw && Math.abs(xw - dw) < sw ? dw : xw
    }
  },
  66029: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww
    });
    var sw = xw(42921),
      Kw = xw(1567),
      ow = xw(1619),
      vw = xw(65793),
      Ow = xw(66037);
    class Ww {
      constructor(ww, dw) {
        var xw;
        this.classes = ww, this.distanceKey = dw, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.kD = !1, this.mV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.mV), null === (xw = window.visualViewport) || void 0 === xw || xw.addEventListener("resize", this.mV)
      }
      bindMarker(ww) {
        const dw = this.refs.get(ww);
        if (dw) return dw;
        const xw = dw => {
          var sw;
          null === (sw = this.markers.get(ww)) || void 0 === sw || sw.stopObserving(), this.markers.delete(ww), dw && !this.kD ? (this.markers.set(ww, this.mount(dw)), this.refs.set(ww, xw)) : this.refs.delete(ww)
        };
        return this.refs.set(ww, xw), xw
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ww) {
        this.render = ww
      }
      update(ww, dw, xw, sw, Kw) {
        const ow = this.markers.get(ww);
        ow && (ow.target ??= [0, 0, 0], ow.target[0] = dw, ow.target[1] = xw, ow.target[2] = sw, this.place(ow), this.jK(ow, Kw && Math.hypot(dw - Kw[0], xw - Kw[1], sw - Kw[2])))
      }
      toggleClass(ww, dw, xw) {
        var sw;
        null === (sw = this.markers.get(ww)) || void 0 === sw || sw.root.classList.toggle(dw, xw)
      }
      dispose() {
        var ww;
        this.kD = !0, window.removeEventListener("resize", this.mV), null === (ww = window.visualViewport) || void 0 === ww || ww.removeEventListener("resize", this.mV);
        for (const dw of this.markers.values()) dw.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ww) {
        const {
          render: dw,
          viewport: xw
        } = this;
        if (!dw || !ww.target) return;
        const sw = (50 - dw.screenBandPct.y) / 100 * xw.height,
          Kw = {
            x: ww.halfSize.width + 8,
            top: ww.halfSize.height + 8,
            bottom: ww.halfSize.height + ww.labelsBelow + sw
          },
          ow = dw.projectWorldPosToViewport(ww.target),
          Ww = null !== ow && void 0 !== ow ? ow : dw.projectWorldPosToScreenPos(ww.target),
          Sw = (0, Ow.e)({
            x: Ww.x,
            y: Ww.y,
            text: ow
          }, Kw, xw);
        (0, vw.c)(ww.root, Math.round(100 * Sw.x) / 100, Math.round(100 * Sw.y) / 100)
      }
      jK(ww, dw) {
        if (null === dw) return void(null !== ww.metres && (ww.metres = null, ww.distance.textContent = ""));
        const xw = Date.now();
        (null === ww.metres || (0, sw.d)(dw, ww.metres, ww.metresShownAt)) && (ww.metres = Math.round(dw), ww.metresShownAt = xw, ww.distance.textContent = (0, Kw.D)(ow.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ww.metres)
        }))
      }
      mount(ww) {
        const dw = {
            root: ww,
            distance: ww.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          xw = ww.querySelector(`.${this.classes.labels}`),
          sw = new ResizeObserver((() => {
            dw.halfSize = {
              width: Math.max(ww.offsetWidth, xw.offsetWidth) / 2,
              height: ww.offsetHeight / 2
            }, dw.labelsBelow = xw.offsetTop + xw.offsetHeight - ww.offsetHeight, this.place(dw)
          }));
        return sw.observe(ww, {
          box: "border-box"
        }), sw.observe(xw, {
          box: "border-box"
        }), dw.stopObserving = () => {
          sw.disconnect()
        }, dw
      }
    }
  },
  66012: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Cd
    });
    const sw = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Kw = xw(66),
      ow = xw(5027),
      vw = xw(66019),
      Ow = xw(10386),
      Ww = xw(42899),
      Sw = xw(2579),
      Cw = xw(17);
    const Hw = {
      M1911: "pistol",
      Deagle: "pistol",
      "Block-19": "pistol",
      "AK-47": "rifle",
      M16: "rifle",
      "TAR-21": "rifle",
      SKAR: "rifle",
      FMR: "rifle",
      MP40: "smg",
      "Mini Izu": "smg",
      "Double Barrel": "shotgun",
      "Striker-12": "shotgun",
      DMR: "marksman",
      VSR: "marksman",
      GPMG: "machineGun",
      Minigun: "machineGun",
      RPG: "launcher",
      "Moonstone Dagger": "melee",
      "Moonstone Boomerang": "melee",
      "Frag Grenade": "throwable",
      "Smoke Grenade": "throwable",
      "Mining Grenade": "throwable",
      "Splash Instant Healing Potion": "throwable",
      Snowdash: "throwable"
    };
    const bw = 32;

    function mw(ww, dw, xw, sw) {
      return {
        tag: "line",
        attrs: {
          x1: ww,
          y1: dw,
          x2: xw,
          y2: sw,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Dw(ww) {
      return {
        tag: "circle",
        attrs: {
          cx: bw,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bw,
          r: ww,
          class: "Fill"
        }
      }
    }

    function Yw(ww, dw) {
      return {
        tag: "path",
        attrs: {
          d: ww,
          "stroke-width": dw
        }
      }
    }

    function tw(ww, dw, xw) {
      return {
        tag: "circle",
        attrs: {
          cx: bw,
          cy: bw,
          r: ww,
          "stroke-width": dw,
          class: xw
        }
      }
    }

    function Mw(ww, dw, xw) {
      return {
        tag: "text",
        attrs: {
          x: ww,
          y: dw,
          class: "Fill Label"
        },
        text: xw
      }
    }
    const nw = {
      pistol: ww => [mw(bw, bw - ww - 5, bw, bw - ww), mw(bw - ww - 5, bw, bw - ww, bw), mw(bw + ww, bw, bw + ww + 5, bw), Dw(1.4)],
      rifle: ww => [mw(bw, bw - ww - 8, bw, bw - ww), mw(bw, bw + ww, bw, bw + ww + 8), mw(bw - ww - 8, bw, bw - ww, bw), mw(bw + ww, bw, bw + ww + 8, bw), Dw(1)],
      smg: ww => {
        const dw = Math.PI / 2,
          xw = [];
        for (let vw = 0; vw < 4; vw++) xw.push((Kw = vw * dw + .35, ow = (vw + 1) * dw - .35, Yw(`M${bw+(sw=6+ww)*Math.cos(Kw)} ${bw+sw*Math.sin(Kw)} A${sw} ${sw} 0 0 1 ${bw+sw*Math.cos(ow)} ${bw+sw*Math.sin(ow)}`, 2)));
        var sw, Kw, ow;
        return [...xw, Dw(1.4)]
      },
      shotgun: ww => [tw(ww, 3, "Ring Outline"), tw(ww, 1.5, "Ring")],
      marksman: ww => [Yw(`M${26-ww/2} ${39+ww/2} L32 33 L${38+ww/2} ${39+ww/2}`, 2), mw(14 - ww, bw, 24 - ww, bw, 1.5), mw(40 + ww, bw, 50 + ww, bw, 1.5), mw(14 - ww, 30, 14 - ww, 34, 1.5), mw(50 + ww, 30, 50 + ww, 34, 1.5)],
      machineGun: ww => {
        const dw = 10 + ww,
          xw = [];
        for (const [sw, Kw] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) xw.push(Yw(`M${bw+sw*dw} ${bw+Kw*(dw-5)} L${bw+sw*dw} ${bw+Kw*dw} L${bw+sw*(dw-5)} ${bw+Kw*dw}`, 2));
        return [...xw, mw(bw, 28, bw, 36, 1.5), mw(28, bw, 36, bw, 1.5)]
      },
      launcher: () => [mw(14, 30, 50, 30, 1.5), mw(bw, 24, bw, 52, 1.5), mw(28, 38, 36, 38, 1.5), mw(29, 44, 35, 44, 1.5), mw(30, 50, 34, 50, 1.5), Mw(38, 40, "100"), Mw(37, 46, "200"), Dw(1.4, 30)],
      melee: () => [Yw("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Dw(1.2)],
      throwable: () => [Dw(1.6)]
    };

    function Vw(ww) {
      let {
        tag: dw,
        attrs: xw,
        text: sw
      } = ww, Kw = `<${dw}`;
      for (const [ow, vw] of Object.entries(xw)) Kw += ` ${ow}="${vw}"`;
      return void 0 === sw ? `${Kw}/>` : `${Kw}>${sw}</${dw}>`
    }
    class Iw {
      constructor(ww, dw) {
        this.api = ww, this.localPlayerId = dw, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ww => {
          this.element = ww, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ww && !this.enabled && (ww.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Sw.getRemInPx)()))
        }, this.tokens = [Cw.m.subscribe("aimingOverlay", (ww => {
          this.sniperOverlay = "sniper" === ww
        })), Cw.m.subscribe("mouseState", (ww => {
          let {
            isDown: dw
          } = ww;
          this.mouseDown = dw
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      yE(ww) {
        ww !== this.enabled && (this.enabled = ww, this.drawnVisible = null, ww || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ww, dw) {
        var xw, sw;
        if (!this.enabled) return;
        const {
          api: Kw
        } = this, ow = Kw.isAlive(this.localPlayerId) && null !== (xw = null === (sw = Kw.Lk(this.localPlayerId)) || void 0 === sw ? void 0 : sw.name) && void 0 !== xw ? xw : null, vw = (Ow = ow) && Hw[Ow] || null;
        var Ow;
        if (this.setOwnsCrosshair(null !== vw), !this.element) return;
        const Ww = Kw.getHeldGunInaccuracy(),
          Sw = null !== Ww,
          Cw = null !== vw && !this.sniperOverlay && Kw.isCrosshairShown();
        if (Cw !== this.drawnVisible && (this.drawnVisible = Cw, this.element.style.display = Cw ? "block" : "none"), !Cw) return;
        const bw = Sw ? function(ww) {
            return "launcher" === ww || "melee" === ww || "throwable" === ww ? "none" : "shotgun" === ww ? "cone" : "offset"
          }(vw) : "none",
          mw = null !== Ww && void 0 !== Ww ? Ww : 0;
        "cone" === bw ? this.drawCone(vw, this.coneRadiusVh(mw, dw) * this.gapPerVh, ww) : (this.coneDrawn = !1, this.draw(vw, "none" === bw ? 2 : this.offsetGap(mw)));
        const Dw = !Sw && this.mouseDown;
        Dw !== this.drawnPressed && (this.drawnPressed = Dw, this.element.classList.toggle("Pressed", Dw))
      }
      dispose() {
        for (const ww of this.tokens) Cw.m.unsubscribe(ww);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ww, dw) {
        var xw, sw;
        ww !== this.drawnFamily ? (this.drawnFamily = ww, this.drawnGap = dw, this.element.innerHTML = function(ww, dw) {
          return `<svg viewBox="0 0 64 64">${nw[ww](dw).map(Vw).join("")}</svg>`
        }(ww, dw), this.shapes = Array.from(null !== (xw = null === (sw = this.element.firstElementChild) || void 0 === sw ? void 0 : sw.children) && void 0 !== xw ? xw : [])) : dw !== this.drawnGap && (this.drawnGap = dw, function(ww, dw, xw) {
          const sw = nw[dw](xw);
          for (let Kw = 0; Kw < sw.length; Kw++)
            for (const [dw, xw] of Object.entries(sw[Kw].attrs)) {
              const sw = String(xw);
              ww[Kw].getAttribute(dw) !== sw && ww[Kw].setAttribute(dw, sw)
            }
        }(this.shapes, ww, dw))
      }
      drawCone(ww, dw, xw) {
        ww === this.drawnFamily && this.coneDrawn ? this.shownRadius += (dw - this.shownRadius) * (1 - Math.exp(-xw / 80)) : this.shownRadius = dw, this.coneDrawn = !0, this.draw(ww, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ww, dw) {
        if (!(dw > 0)) return 1;
        const xw = ww * Ow.b / 2;
        return Math.max(50 * Math.tan(xw) / dw, 1)
      }
      offsetGap(ww) {
        const dw = 2 + ((0, Ww.c)(ww) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * dw) / 2)
      }
      setOwnsCrosshair(ww) {
        ww !== this.ownsCrosshair && (this.ownsCrosshair = ww, document.body.classList.toggle("FrontlineCustomCrosshair", ww))
      }
    }
    var Nw = xw(1412),
      Pw = xw.n(Nw),
      yw = xw(42888),
      Ew = xw(7265),
      fw = xw(1567),
      Jw = xw(2038),
      pw = xw(42896),
      Tw = xw(66025),
      Uw = xw(65709);
    const iw = "frontlineHudChanged",
      aw = "frontlineScoreboardChanged";
    class Aw {
      constructor() {
        this.wire = ["none"], this.scoreboard = {
          wire: ["none"],
          endsAt: 0
        }
      }
      getWire() {
        return this.wire
      }
      getScoreboard() {
        return this.scoreboard
      }
      qb(ww) {
        this.wire = ww, Cw.m.Mb(iw, ww, !0)
      }
      receiveScoreboard(ww) {
        const dw = "scoreboard" === ww[0] ? (0, Uw.c)(ww[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ww,
          endsAt: dw
        }, Cw.m.Mb(aw, this.scoreboard, !0)
      }
    }
    var jw = xw(1446);
    const hw = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function qw(ww) {
      let {
        className: dw,
        point: xw
      } = ww;
      const [sw, Kw, ow, vw, Ow, Ww] = xw;
      return (0, jw.jsxs)("div", {
        className: Pw()(dw, `Owner-${Kw||"None"}`, `Leader-${vw||"None"}`, {
          Contested: Ow,
          Here: Ww
        }),
        children: [(0, jw.jsx)("span", {
          className: "FrontlinePointLetter",
          children: sw
        }), (0, jw.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${ow}%`
          }
        })]
      })
    }
    const uw = (0, Kw.memo)((function(ww) {
        let {
          points: dw,
          markers: xw
        } = ww;
        const {
          t: sw
        } = (0, fw.I)();
        return dw ? (0, jw.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: dw.map((ww => {
            const [dw, , , , , , , Kw] = ww;
            return (0, jw.jsxs)("div", {
              ref: xw.points.bindMarker(dw),
              className: "FrontlinePointMarker",
              children: [(0, jw.jsx)(qw, {
                className: "FrontlinePointMarkerTile",
                point: ww
              }), (0, jw.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Kw && (0, jw.jsx)("span", {
                  className: Pw()("FrontlinePointMarkerHomeTurf", `Team-${Kw}`),
                  children: sw("frontlineHud:homeTurf", {
                    team: sw(hw[Kw])
                  })
                }), (0, jw.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, dw)
          }))
        }) : null
      })),
      rw = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      lw = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function kw(ww) {
      let {
        hud: dw,
        crosshair: xw,
        damage: sw,
        markers: Kw
      } = ww;
      const ow = (0, Jw.j)(iw, dw.getWire()),
        vw = (0, Jw.j)(aw, dw.getScoreboard());
      return (0, jw.jsxs)(jw.Fragment, {
        children: [(0, jw.jsx)(Tw.c, {
          controller: sw
        }), (0, jw.jsx)(uw, {
          points: "scoreboard" === vw.wire[0] ? vw.wire[6] : null,
          markers: Kw
        }), (0, jw.jsx)(Rw, {
          view: vw
        }), (0, jw.jsx)("div", {
          className: "FrontlineReticle",
          ref: xw.bindElement
        }), (0, jw.jsx)(yw.h, {
          children: (0, jw.jsx)(Qw, {
            wire: ow
          })
        })]
      })
    }
    const Qw = (0, Kw.memo)((function(ww) {
        let {
          wire: dw
        } = ww;
        const {
          t: xw
        } = (0, fw.I)();
        if ("capture" === dw[0]) {
          const [, ww, sw, Kw, ow, vw, Ow] = dw, Ww = Math.round(Kw / 100 * 24);
          return (0, jw.jsxs)("div", {
            className: Pw()("FrontlinePlate", `Status-${sw}`, `Leader-${ow||"None"}`),
            children: [(0, jw.jsx)(Fw, {}), (0, jw.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, jw.jsx)("span", {
                className: "FrontlineObjective",
                children: ww
              }), (0, jw.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, jw.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: xw("frontlineHud:objective", {
                    point: ww,
                    friendly: vw,
                    enemy: Ow
                  })
                }), (0, jw.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: xw(rw[sw])
                })]
              }), (0, jw.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Kw).padStart(3, "0"), (0, jw.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, jw.jsx)(ew, {
              segments: 24,
              lit: Ww
            })]
          })
        }
        if ("alert" === dw[0]) {
          const [, ww, sw, Kw] = dw;
          return (0, jw.jsxs)("div", {
            className: Pw()("FrontlinePlate", "FrontlineAlert", `Tone-${Kw}`),
            children: [(0, jw.jsx)(Fw, {}), (0, jw.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: xw(lw[ww])
            }), (0, jw.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: sw
            })]
          })
        }
        return null
      })),
      Rw = (0, Kw.memo)((function(ww) {
        let {
          view: dw
        } = ww;
        const {
          t: xw
        } = (0, fw.I)(), sw = (0, Kw.useRef)(null), ow = function(ww, dw) {
          const [xw, sw] = (0, Kw.useState)(!1);
          return (0, Kw.useLayoutEffect)((() => {
            const dw = ww.current;
            if (!dw) return;
            const xw = document.querySelector(Ew.B),
              Kw = document.querySelector(`.${Ew.F}`),
              ow = () => {
                var ww;
                const ow = dw.querySelector(".FrontlineTeamTrack"),
                  vw = (0, Sw.getRemInPx)(),
                  Ow = dw.getBoundingClientRect().width - 2 * (null !== (ww = null === ow || void 0 === ow ? void 0 : ow.getBoundingClientRect().width) && void 0 !== ww ? ww : 0),
                  Ww = window.innerWidth / 2,
                  Cw = xw ? xw.getBoundingClientRect().right : 0,
                  Hw = Kw ? Kw.getBoundingClientRect().left : window.innerWidth,
                  bw = Math.min(Ww - Cw, Hw - Ww) - Ew.x - Ow / 2,
                  mw = bw < 6 * vw,
                  Dw = mw ? (window.innerWidth - Ow) / 2 - Ew.x : bw;
                dw.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Dw,14*vw)))}px`), sw(mw)
              };
            ow();
            const vw = new ResizeObserver(ow);
            for (const ww of [dw, xw, Kw]) ww && vw.observe(ww);
            return window.addEventListener("resize", ow), () => {
              vw.disconnect(), window.removeEventListener("resize", ow)
            }
          }), [ww, dw]), xw
        }(sw, "scoreboard" === dw.wire[0]);
        if ("scoreboard" !== dw.wire[0]) return null;
        const [, vw, Ow, Ww, Cw, , Hw] = dw.wire, bw = "Red" === vw ? "Blue" : "Red";
        return (0, jw.jsxs)("div", {
          className: Pw()("FrontlineScoreboardContainer", {
            Below: ow
          }),
          children: [(0, jw.jsxs)("div", {
            ref: sw,
            className: "FrontlineScoreboard",
            children: [(0, jw.jsx)(Fw, {}), (0, jw.jsx)(zw, {
              team: vw,
              tickets: Ow,
              goal: Cw,
              side: "Friendly"
            }), (0, jw.jsx)("div", {
              className: "FrontlinePoints",
              children: Hw.map((ww => (0, jw.jsx)(qw, {
                className: "FrontlinePoint",
                point: ww
              }, ww[0])))
            }), (0, jw.jsx)(zw, {
              team: bw,
              tickets: Ww,
              goal: Cw,
              side: "Enemy"
            })]
          }), (0, jw.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, jw.jsx)(Gw, {
              endsAt: dw.endsAt
            }), (0, jw.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: xw("frontlineHud:ticketGoal", {
                goal: Cw
              })
            })]
          })]
        })
      }));

    function zw(ww) {
      let {
        team: dw,
        tickets: xw,
        goal: sw,
        side: Kw
      } = ww;
      const {
        t: ow
      } = (0, fw.I)(), vw = String(xw).padStart(3, "0"), Ow = vw.search(/[1-9]/), Ww = -1 === Ow ? vw : vw.slice(0, Ow), Sw = Math.min(20, Math.floor(xw / sw * 20));
      return (0, jw.jsxs)("div", {
        className: Pw()("FrontlineTeamScore", Kw, `Team-${dw}`),
        children: [(0, jw.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, jw.jsx)("span", {
            className: "Lead",
            children: Ww
          }), -1 !== Ow && vw.slice(Ow)]
        }), (0, jw.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, jw.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: ow(hw[dw])
          }), (0, jw.jsx)(ew, {
            segments: 20,
            lit: Sw
          })]
        })]
      })
    }

    function ew(ww) {
      let {
        segments: dw,
        lit: xw
      } = ww;
      return (0, jw.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: dw
        }, ((ww, dw) => (0, jw.jsx)("i", {
          className: Pw()({
            Lit: dw < xw
          })
        }, dw)))
      })
    }

    function Gw(ww) {
      let {
        endsAt: dw
      } = ww;
      const xw = (0, pw.l)(dw);
      return (0, jw.jsx)("div", {
        className: Pw()("FrontlineClock", {
          Urgent: xw <= 60
        }),
        children: (0, pw.d)(xw)
      })
    }

    function Fw() {
      return (0, jw.jsxs)(jw.Fragment, {
        children: [(0, jw.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, jw.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Zw = xw(66029);
    class Xw {
      constructor(ww) {
        this.hud = ww, this.points = new Zw.d({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ww, dw) {
        this.points.setRender(ww);
        const xw = this.hud.getScoreboard().wire;
        if ("scoreboard" === xw[0] && this.points.hasMarkers())
          for (const [sw, , , , , , Kw] of xw[6]) Kw && this.points.update(sw, Kw[0], Kw[1] + 2.5, Kw[2], dw)
      }
    }
    var Bw = xw(10136),
      Lw = xw(1878);
    const gw = "frontlineRoundEndChanged";
    class wd {
      constructor() {
        this.view = {
          wire: ["none"],
          key: 0,
          endsAt: 0
        }
      }
      getView() {
        return this.view
      }
      qb(ww) {
        const dw = "roundEnd" === ww[0] ? performance.now() + ww[5] : 0;
        this.view = {
          wire: ww,
          key: this.view.key + 1,
          endsAt: dw
        }, Cw.m.Mb(gw, this.view, !0)
      }
    }
    var dd = xw(4836);
    const xd = (0, Kw.lazy)((() => (0, Lw.c)(Promise.all([xw.e(326), xw.e(293)]).then((() => xw(68361))), (ww => ww.FrontlineMvpLineup)))),
      sd = [4800, 4e3, 3200],
      Kd = [1, 0, 2],
      od = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      vd = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Od(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, Jw.j)(gw, dw.getView()),
        sw = (0, pw.h)(xw.endsAt);
      return "roundEnd" !== xw.wire[0] || 1e3 * sw < -2e3 ? null : (0, jw.jsx)(Wd, {
        wire: xw.wire,
        secondsLeft: Math.max(0, Math.ceil(sw))
      }, xw.key)
    }
    const Wd = (0, Kw.memo)((function(ww) {
      let {
        wire: dw,
        secondsLeft: xw
      } = ww;
      const {
        t: ow
      } = (0, fw.I)();
      (0, Kw.useEffect)((() => (0, dd.f)()), []);
      const [, vw, Ow, Ww, Sw, , Cw, Hw] = dw, bw = (0, Kw.useMemo)((() => Kd.filter((ww => ww < Hw.length))), [Hw]), mw = (0, Kw.useMemo)((() => bw.map((ww => {
        const [, , , , , dw, xw] = Hw[ww];
        return {
          cosmetics: sw.map(((ww, xw) => [ww, dw[xw]])),
          size: 0 === ww ? 1.15 : .85,
          heldGun: {
            name: xw,
            aimed: 0 === ww
          },
          showAfterMs: sd[ww]
        }
      }))), [Hw, bw]);
      return (0, jw.jsxs)("div", {
        className: Pw()("FrontlineRoundEnd", `Result-${vw}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, jw.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, jw.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, jw.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, jw.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, jw.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Dw = ow(od[vw]), /\p{Script=Arabic}/u.test(Dw) ? [Dw] : (0, Bw.c)(Dw)).map(((ww, dw) => (0, jw.jsx)("span", {
              style: {
                "--letter": dw
              },
              children: ww
            }, dw)))]
          }), (0, jw.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Ow && "victory" === vw && (0, jw.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: ow("frontlineRoundEnd:comeback")
            }), (0, jw.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, jw.jsx)("b", {
                className: "Friendly",
                children: Ww
              }), " \u2013 ", (0, jw.jsx)("b", {
                className: "Enemy",
                children: Sw
              })]
            })]
          })]
        }), bw.length > 0 && (0, jw.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": bw.length
          },
          children: [(0, jw.jsx)(Kw.Suspense, {
            fallback: null,
            children: (0, jw.jsx)(xd, {
              className: "FrontlineRoundEndLineup",
              players: mw
            })
          }), bw.map((ww => (0, jw.jsx)(Sd, {
            mvp: Hw[ww],
            place: ww
          }, ww)))]
        }), (0, jw.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: ow("frontlineRoundEnd:nextFront", {
            map: Cw,
            seconds: String(xw)
          })
        })]
      });
      var Dw
    }));

    function Sd(ww) {
      let {
        mvp: dw,
        place: xw
      } = ww;
      const {
        t: sw
      } = (0, fw.I)(), [Kw, ow, vw, Ow, Ww] = dw, [Sw, Cw] = sw(function(ww, dw) {
        return 1 === dw && "damage" !== ww ? `frontlineRoundEnd:${ww}One` : `frontlineRoundEnd:${ww}`
      }(vw, Ow), {
        name: "\0",
        count: Ow.toLocaleString()
      }).split("\0");
      return (0, jw.jsxs)("div", {
        className: Pw()("FrontlineMvpCard", `Place-${xw+1}`, `Team-${ow}`),
        style: {
          "--revealMs": `${sd[xw]}ms`
        },
        children: [(0, jw.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, jw.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, jw.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: sw(vd[xw])
        }), (0, jw.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Sw, (0, jw.jsx)("span", {
            className: "FrontlineMvpName",
            children: Kw
          }), Cw]
        }), (0, jw.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Ww
        })]
      })
    }
    const Cd = function(ww, dw, xw, sw) {
      let {
        localPlayerId: Ow
      } = sw;
      const Ww = new Aw,
        Sw = new wd;
      let Cw = null,
        Hw = null,
        bw = null,
        mw = null,
        Dw = null,
        Yw = [!1, !1];
      const tw = () => {
        var ww, dw;
        const [xw, sw] = Yw;
        null === (ww = Hw) || void 0 === ww || ww.yE(!xw), null === (dw = bw) || void 0 === dw || dw.yE(!sw)
      };
      return {
        onCreate: ww => {
          Cw = ww, Hw = new Iw(ww, Ow), bw = new vw.b(ww, Ow), mw = new Xw(Ww), tw(), Dw = (0, ow.O)((0, Kw.createElement)(Kw.Fragment, null, (0, Kw.createElement)(kw, {
            hud: Ww,
            crosshair: Hw,
            damage: bw,
            markers: mw
          }), (0, Kw.createElement)(Od, {
            controller: Sw
          })))
        },
        onClose: () => {
          var ww, dw, xw, sw;
          null === (ww = Dw) || void 0 === ww || ww(), null === (dw = Hw) || void 0 === dw || dw.dispose(), Hw = null, null === (xw = bw) || void 0 === xw || xw.dispose(), bw = null, null === (sw = mw) || void 0 === sw || sw.points.dispose(), mw = null, Cw = null
        },
        onAfterRender: (ww, dw) => {
          var xw, sw, Kw, ow, vw;
          null === (xw = Hw) || void 0 === xw || xw.frame(ww, dw.tanHalfFovY), null === (sw = bw) || void 0 === sw || sw.frame(dw.cameraHeading), null === (Kw = mw) || void 0 === Kw || Kw.frame(dw, null !== (ow = null === (vw = Cw) || void 0 === vw ? void 0 : vw.getPositionView(Ow)) && void 0 !== ow ? ow : null)
        },
        onReceivedMessageFromServer: (ww, dw) => {
          "frontlineHud" === ww ? Ww.qb(dw) : "frontlineScoreboard" === ww ? Ww.receiveScoreboard(dw) : "frontlineRoundEnd" === ww ? Sw.qb(dw) : "frontlinePrefs" === ww && (Yw = dw, tw())
        }
      }
    }
  },
  66025: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(66),
      Kw = xw(1446);
    const ow = (0, sw.memo)((function(ww) {
      let {
        controller: dw
      } = ww;
      return (0, Kw.jsxs)("div", {
        className: "DamageFeedback",
        ref: dw.bindElement,
        children: [(0, Kw.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Kw.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Kw.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66019: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw
    });
    var sw = xw(5004),
      Kw = xw(17);
    const ow = "DamageFeedbackArcsShown",
      vw = "DamageFeedbackLowShown",
      Ow = .45,
      Ww = .2;
    class Sw {
      constructor(ww, dw) {
        let {
          arcs: xw = !0,
          edgeGlow: sw = !0,
          lowHealthShade: ow = !0,
          enabled: vw = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ww, this.localPlayerId = dw, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Gv = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ww => {
          var dw, xw;
          this.clearHits(), this.root = ww, this.lowLayer = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".DamageFeedbackLow")) && void 0 !== dw ? dw : null, this.arcLayer = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".DamageFeedbackArcs")) && void 0 !== xw ? xw : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: xw,
          edgeGlow: sw,
          lowHealthShade: ow
        }, this.enabled = vw, this.token = Kw.m.subscribe("damagedByOtherPlayer", (ww => {
          let {
            direction: dw,
            zv: xw
          } = ww;
          this.onHurt(dw, xw)
        })), this.syncHealth(), this.showBodyClasses()
      }
      yE(ww) {
        ww !== this.enabled && (this.enabled = ww, this.showBodyClasses(), ww || this.clearHits(), this.showRoot())
      }
      frame(ww) {
        this.syncHealth(), this.cameraHeading = ww;
        for (const dw of this.arcs) this.drawArcAngle(dw)
      }
      dispose() {
        Kw.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ow, vw)
      }
      showBodyClasses() {
        document.body.classList.toggle(ow, this.enabled && this.parts.arcs), document.body.classList.toggle(vw, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ww;
        const dw = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          xw = null !== (ww = null === dw || void 0 === dw ? void 0 : dw.watchingId) && void 0 !== ww ? ww : null;
        xw !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = xw);
        const Kw = (0, sw.e)(dw, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          ow = (0, sw.e)(dw, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          vw = (0, sw.e)(dw, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Kw, this.readHealth) && Object.is(ow, this.readShield) && Object.is(vw, this.readMaxHealth)) return;
        if (this.readHealth = Kw, this.readShield = ow, this.readMaxHealth = vw, null === Kw || void 0 === Kw || !vw) return this.lastHealthPool = null, this.maxHealth = null, this.Gv = 1, this.dead = !1, void this.drawLow();
        const Ow = Kw + (null !== ow && void 0 !== ow ? ow : 0);
        if (null !== this.lastHealthPool && Ow < this.lastHealthPool) {
          const ww = performance.now(),
            dw = (this.lastHealthPool - Ow) / vw;
          this.lastDrop = ww - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + dw,
            at: this.lastDrop.at
          } : {
            frac: dw,
            at: ww
          }
        }
        this.dead = Kw <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ow, this.maxHealth = vw, this.Gv = Kw > 0 ? Kw / vw : 1, this.drawLow()
      }
      onHurt(ww, dw) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const xw = Math.min(1, this.takeDamageFrac(dw) / .3);
        null !== ww && this.parts.arcs && this.showArc(ww, xw), this.parts.edgeGlow && this.flashEdge(null === ww ? null : ww - this.cameraHeading, .4 + .6 * xw)
      }
      takeDamageFrac(ww) {
        if (void 0 !== ww && this.maxHealth) return ww / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: dw
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, dw
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ww = Hw((Ow - this.Gv) / .25),
          dw = Hw((Ww - this.Gv) / .15000000000000002),
          xw = this.Gv < Ow;
        this.lowLayer.classList.toggle("Active", xw), this.lowLayer.classList.toggle("Critical", this.Gv < Ww), this.lowLayer.style.opacity = String(xw ? .55 + .3 * ww + .15 * dw : 0)
      }
      showArc(ww, dw) {
        var xw, sw;
        if (!this.arcLayer) return;
        let Kw = this.arcs.find((dw => Cw(dw.direction, ww) < .6));
        if (!Kw) {
          const dw = document.createElement("div");
          dw.className = "DamageFeedbackArc", dw.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(dw), Kw = {
            element: dw,
            direction: ww,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Kw)
        }
        Kw.direction = ww, this.drawArcAngle(Kw);
        const ow = Kw.fade ? Number(getComputedStyle(Kw.element).opacity) : 0;
        null === (xw = Kw.fade) || void 0 === xw || xw.cancel(), null === (sw = Kw.pop) || void 0 === sw || sw.cancel(), Kw.element.style.opacity = "1";
        const vw = Kw.element.animate([{
          opacity: ow
        }, {
          opacity: 1
        }], 144);
        Kw.fade = vw, Kw.pop = Kw.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * dw
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Ow = Kw;
        vw.onfinish = () => {
          if (Ow.fade !== vw) return;
          const ww = Ow.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ww.startTime = vw.startTime, Ow.fade = ww, ww.onfinish = () => {
            Ow.fade === ww && (Ow.element.remove(), bw(this.arcs, Ow))
          }
        }
      }
      drawArcAngle(ww) {
        const dw = ww.direction - this.cameraHeading;
        (null === ww.drawnAngle || Math.abs(dw - ww.drawnAngle) > .005) && (ww.drawnAngle = dw, ww.element.style.rotate = `${dw}rad`)
      }
      flashEdge(ww, dw) {
        var xw, sw, Kw;
        if (!this.root) return;
        let ow = this.flashes.find((dw => null === dw.angle || null === ww ? dw.angle === ww : Cw(dw.angle, ww) < .5));
        if (!ow) {
          const dw = document.createElement("div");
          dw.className = "DamageFeedbackFlash";
          const xw = dw.appendChild(document.createElement("div"));
          xw.className = "DamageFeedbackFlashGlow", this.root.insertBefore(dw, this.arcLayer), ow = {
            element: dw,
            glow: xw,
            angle: ww,
            level: 0,
            animation: null
          }, this.flashes.push(ow)
        }
        const vw = null === (xw = ow.animation) || void 0 === xw || null === (sw = xw.effect) || void 0 === sw ? void 0 : sw.getComputedTiming().progress,
          Ow = null === vw || void 0 === vw ? 0 : ow.level * (1 - vw);
        ow.level = Math.min(1, Math.max(dw, Ow + .6 * dw)), ow.angle = ww;
        const {
          x: Ww,
          y: Sw,
          rx: Hw,
          ry: mw
        } = function(ww, dw) {
          const xw = window.innerWidth,
            sw = window.innerHeight;
          if (null === ww) return {
            x: xw / 2,
            y: sw / 2,
            rx: 0,
            ry: 0
          };
          const Kw = Math.sin(ww),
            ow = -Math.cos(ww),
            vw = xw / 2 / Math.max(1e-6, Math.abs(Kw)),
            Ow = sw / 2 / Math.max(1e-6, Math.abs(ow)),
            Ww = Math.min(vw, Ow),
            Sw = Math.round(xw / 2 + Kw * Ww),
            Cw = Math.round(sw / 2 + ow * Ww),
            Hw = sw / 100 * (.85 + .25 * dw),
            bw = vw <= Ow,
            mw = Math.round((bw ? 30 : 74) * Hw),
            Dw = Math.round((bw ? 58 : 26) * Hw);
          return {
            x: Sw,
            y: Cw,
            rx: mw,
            ry: Dw
          }
        }(ww, ow.level), {
          style: Dw
        } = ow.glow;
        ow.glow.classList.toggle("Everywhere", null === ww), Dw.setProperty("--glowX", `${Ww}px`), Dw.setProperty("--glowY", `${Sw}px`), Dw.setProperty("--glowRx", `${Hw}px`), Dw.setProperty("--glowRy", `${mw}px`), ow.element.style.transformOrigin = `${Ww}px ${Sw}px`, null === (Kw = ow.animation) || void 0 === Kw || Kw.cancel();
        const Yw = ow.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: ow.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * ow.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * ow.level
        });
        ow.animation = Yw;
        const tw = ow;
        Yw.onfinish = () => {
          tw.animation === Yw && (tw.element.remove(), bw(this.flashes, tw))
        }
      }
      clearHits() {
        for (const sw of this.arcs) {
          var ww, dw;
          null === (ww = sw.fade) || void 0 === ww || ww.cancel(), sw.fade = null, null === (dw = sw.pop) || void 0 === dw || dw.cancel(), sw.element.remove()
        }
        this.arcs.length = 0;
        for (const sw of this.flashes) {
          var xw;
          null === (xw = sw.animation) || void 0 === xw || xw.cancel(), sw.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Cw(ww, dw) {
      return Math.abs(Math.atan2(Math.sin(ww - dw), Math.cos(ww - dw)))
    }

    function Hw(ww) {
      return Math.max(0, Math.min(1, ww))
    }

    function bw(ww, dw) {
      const xw = ww.indexOf(dw); - 1 !== xw && ww.splice(xw, 1)
    }
  },
  10136: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    const sw = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Kw(ww) {
      return null === sw ? Array.from(ww) : Array.from(sw.segment(ww), (ww => {
        let {
          segment: dw
        } = ww;
        return dw
      }))
    }
  },
  65793: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      e: () => ow
    });
    const sw = new WeakMap;

    function Kw(ww) {
      let dw = sw.get(ww);
      return dw || (dw = {
        hidden: ww.hidden,
        x: NaN,
        y: NaN
      }, sw.set(ww, dw)), dw
    }

    function ow(ww, dw) {
      const xw = Kw(ww);
      xw.hidden !== dw && (xw.hidden = dw, ww.hidden = dw)
    }

    function vw(ww, dw, xw) {
      const sw = Kw(ww);
      sw.x === dw && sw.y === xw || (sw.x = dw, sw.y = xw, ww.style.translate = `${dw}vw ${xw}vh`)
    }
  },
  10532: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);