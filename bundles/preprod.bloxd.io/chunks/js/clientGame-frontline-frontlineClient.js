export const id = 20;
export const ids = [20];
export const modules = {
  42840: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      g: () => Kh,
      i: () => Th,
      l: () => wh,
      m: () => Wh,
      o: () => mh,
      p: () => Xh
    });
    var xh = Bh(39752),
      Vh = Bh(4905),
      kh = Bh(4907),
      Oh = Bh(13446),
      vh = Bh(1910),
      Zh = Bh(7166),
      Rh = Bh(52),
      nh = Bh(66),
      oh = Bh(1364);

    function Wh() {
      var hh;
      return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
        children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
      })
    }

    function Th(hh) {
      var bh;
      let {
        show: Bh
      } = hh;
      (0, vh.i)(Vh.g, (0, Vh.F)());
      const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
      return (0, Rh.useEffect)((() => {
        var hh;
        Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
      }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
        showing: Bh,
        globallyUniqueKey: "clientGameMenu",
        children: null === Zh || void 0 === Zh ? void 0 : Zh.content
      })
    }
    const Hh = new Map;

    function th(hh) {
      let bh = Hh.get(hh);
      return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
    }

    function fh(hh) {
      let {
        placement: bh = "bottom"
      } = hh;
      const Bh = (0, Rh.useRef)(null);
      return (0, Rh.useLayoutEffect)((() => th(bh).claim(Bh.current)), [bh]), (0, oh.jsx)("div", {
        ref: Bh,
        id: `clientGameHud-${bh}`,
        style: {
          display: "contents"
        }
      })
    }

    function Xh(hh) {
      return (0, Zh.g)(th(hh))
    }

    function Kh(hh) {
      let {
        children: bh,
        placement: Bh = "bottom"
      } = hh;
      const xh = Xh(Bh);
      return xh ? (0, nh.createPortal)(bh, xh) : null
    }
    const mh = new Zh.c;

    function wh() {
      const hh = (0, Zh.g)(mh);
      return (0, oh.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === hh ? void 0 : {
          "--top-hud-floor": `${hh}px`
        },
        children: (0, oh.jsx)(fh, {
          placement: "topCentre"
        })
      })
    }
  },
  39752: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    var xh = Bh(7502),
      Vh = Bh(7492);

    function kh(hh) {
      let {
        children: bh,
        showing: Bh,
        globallyUniqueKey: kh,
        alwaysMountChildren: Oh = !1,
        doGameplayStartStopOnShow: vh = !0,
        keepsMovement: Zh = !1
      } = hh;
      return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
    }
  },
  42848: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => Vh,
      i: () => kh
    });
    var xh = Bh(52);

    function Vh(hh) {
      return vh(hh, Zh)
    }

    function kh(hh) {
      return vh(hh, Rh)
    }

    function Oh(hh) {
      return `${Math.floor(hh/60)}:${String(hh%60).padStart(2,"0")}`
    }

    function vh(hh, bh) {
      const [, Bh] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        if (0 === hh) return;
        const xh = window.setInterval((() => {
          const xh = bh(hh);
          Bh((bh => (null === bh || void 0 === bh ? void 0 : bh.endsAt) === hh && bh.value === xh ? bh : {
            endsAt: hh,
            value: xh
          }))
        }), 250);
        return () => {
          window.clearInterval(xh)
        }
      }), [hh, bh]), bh(hh)
    }

    function Zh(hh) {
      return (hh - performance.now()) / 1e3
    }

    function Rh(hh) {
      return Math.max(0, Math.ceil(Zh(hh)))
    }
  },
  42879: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    const xh = [{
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

    function Vh(hh, bh, Bh) {
      const Vh = Math.abs(hh - bh),
        kh = Date.now() - Bh;
      for (const Oh of xh)
        if (hh < Oh.maxDist) return Vh >= Oh.hardUpdateDist || kh > Oh.timeBetweenSoftChecks && Vh >= Oh.softUpdateDist;
      return !1
    }
  },
  13446: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      h: () => Vh
    });
    let xh = null;
    const Vh = function(hh) {
        const bh = {
          cycle: hh,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return xh = bh, () => {
          xh === bh && (xh = null)
        }
      },
      kh = () => {
        var hh;
        return null !== (hh = xh) && void 0 !== hh && hh.canCycle() ? xh.cycle : null
      }
  },
  66420: (hh, bh, Bh) => {
    function xh(hh, bh, Bh) {
      var xh;
      const {
        width: Vh,
        height: kh
      } = Bh, Oh = null !== (xh = hh.text) && void 0 !== xh ? xh : hh, vh = (Oh.x / 100 - .5) * Vh, Zh = (Oh.y / 100 - .5) * kh, Rh = Vh / 2 - bh.x;
      if (null !== hh.text && Math.abs(vh) <= Rh && Zh >= bh.top - kh / 2 && Zh <= kh / 2 - bh.bottom) return {
        x: Oh.x,
        y: Oh.y
      };
      const nh = Math.min(0 === vh ? 1 / 0 : Rh / Math.abs(vh), Zh > 0 ? (kh / 2 - bh.bottom) / Zh : Zh < 0 ? (bh.top - kh / 2) / Zh : 1 / 0);
      return !Number.isFinite(nh) || nh < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + vh * nh / Vh * 100,
        y: 50 + Zh * nh / kh * 100
      }
    }
    Bh.d(bh, {
      d: () => xh
    })
  },
  66090: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    const xh = 1e3;

    function Vh(hh, bh) {
      const Bh = performance.now() + hh;
      return 0 !== bh && Math.abs(Bh - bh) < xh ? bh : Bh
    }
  },
  66413: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh
    });
    var xh = Bh(42879),
      Vh = Bh(1467),
      kh = Bh(1514),
      Oh = Bh(66183),
      vh = Bh(66420);
    class Zh {
      constructor(hh, bh) {
        var Bh;
        this.classes = hh, this.distanceKey = bh, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.UH = !1, this.mw = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.mw), null === (Bh = window.visualViewport) || void 0 === Bh || Bh.addEventListener("resize", this.mw)
      }
      bindMarker(hh) {
        const bh = this.refs.get(hh);
        if (bh) return bh;
        const Bh = bh => {
          var xh;
          null === (xh = this.markers.get(hh)) || void 0 === xh || xh.stopObserving(), this.markers.delete(hh), bh && !this.UH ? (this.markers.set(hh, this.mount(bh)), this.refs.set(hh, Bh)) : this.refs.delete(hh)
        };
        return this.refs.set(hh, Bh), Bh
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(hh) {
        this.render = hh
      }
      update(hh, bh, Bh, xh, Vh) {
        const kh = this.markers.get(hh);
        kh && (kh.target ??= [0, 0, 0], kh.target[0] = bh, kh.target[1] = Bh, kh.target[2] = xh, this.place(kh), this.YV(kh, Vh && Math.hypot(bh - Vh[0], Bh - Vh[1], xh - Vh[2])))
      }
      toggleClass(hh, bh, Bh) {
        var xh;
        null === (xh = this.markers.get(hh)) || void 0 === xh || xh.root.classList.toggle(bh, Bh)
      }
      dispose() {
        var hh;
        this.UH = !0, window.removeEventListener("resize", this.mw), null === (hh = window.visualViewport) || void 0 === hh || hh.removeEventListener("resize", this.mw);
        for (const bh of this.markers.values()) bh.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(hh) {
        const {
          render: bh,
          viewport: Bh
        } = this;
        if (!bh || !hh.target) return;
        const xh = (50 - bh.screenBandPct.y) / 100 * Bh.height,
          Vh = {
            x: hh.halfSize.width + 8,
            top: hh.halfSize.height + 8,
            bottom: hh.halfSize.height + hh.labelsBelow + xh
          },
          kh = bh.projectWorldPosToViewport(hh.target),
          Zh = null !== kh && void 0 !== kh ? kh : bh.projectWorldPosToScreenPos(hh.target),
          Rh = (0, vh.d)({
            x: Zh.x,
            y: Zh.y,
            text: kh
          }, Vh, Bh);
        (0, Oh.d)(hh.root, Math.round(100 * Rh.x) / 100, Math.round(100 * Rh.y) / 100)
      }
      YV(hh, bh) {
        if (null === bh) return void(null !== hh.metres && (hh.metres = null, hh.distance.textContent = ""));
        const Bh = Date.now();
        (null === hh.metres || (0, xh.e)(bh, hh.metres, hh.metresShownAt)) && (hh.metres = Math.round(bh), hh.metresShownAt = Bh, hh.distance.textContent = (0, Vh.w)(kh.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(hh.metres)
        }))
      }
      mount(hh) {
        const bh = {
            root: hh,
            distance: hh.querySelector(`.${this.classes.distance}`),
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
          Bh = hh.querySelector(`.${this.classes.labels}`),
          xh = new ResizeObserver((() => {
            bh.halfSize = {
              width: Math.max(hh.offsetWidth, Bh.offsetWidth) / 2,
              height: hh.offsetHeight / 2
            }, bh.labelsBelow = Bh.offsetTop + Bh.offsetHeight - hh.offsetHeight, this.place(bh)
          }));
        return xh.observe(hh, {
          box: "border-box"
        }), xh.observe(Bh, {
          box: "border-box"
        }), bh.stopObserving = () => {
          xh.disconnect()
        }, bh
      }
    }
  },
  66400: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Rb
    });
    const xh = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Vh = Bh(52),
      kh = Bh(4905),
      Oh = Bh(66405),
      vh = Bh(10283),
      Zh = Bh(42851),
      Rh = Bh(2374),
      nh = Bh(23);
    const oh = {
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
    const Wh = 32;

    function Th(hh, bh, Bh, xh) {
      return {
        tag: "line",
        attrs: {
          x1: hh,
          y1: bh,
          x2: Bh,
          y2: xh,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Hh(hh) {
      return {
        tag: "circle",
        attrs: {
          cx: Wh,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh,
          r: hh,
          class: "Fill"
        }
      }
    }

    function th(hh, bh) {
      return {
        tag: "path",
        attrs: {
          d: hh,
          "stroke-width": bh
        }
      }
    }

    function fh(hh, bh, Bh) {
      return {
        tag: "circle",
        attrs: {
          cx: Wh,
          cy: Wh,
          r: hh,
          "stroke-width": bh,
          class: Bh
        }
      }
    }

    function Xh(hh, bh, Bh) {
      return {
        tag: "text",
        attrs: {
          x: hh,
          y: bh,
          class: "Fill Label"
        },
        text: Bh
      }
    }
    const Kh = {
      pistol: hh => [Th(Wh, Wh - hh - 5, Wh, Wh - hh), Th(Wh - hh - 5, Wh, Wh - hh, Wh), Th(Wh + hh, Wh, Wh + hh + 5, Wh), Hh(1.4)],
      rifle: hh => [Th(Wh, Wh - hh - 8, Wh, Wh - hh), Th(Wh, Wh + hh, Wh, Wh + hh + 8), Th(Wh - hh - 8, Wh, Wh - hh, Wh), Th(Wh + hh, Wh, Wh + hh + 8, Wh), Hh(1)],
      smg: hh => {
        const bh = Math.PI / 2,
          Bh = [];
        for (let Oh = 0; Oh < 4; Oh++) Bh.push((Vh = Oh * bh + .35, kh = (Oh + 1) * bh - .35, th(`M${Wh+(xh=6+hh)*Math.cos(Vh)} ${Wh+xh*Math.sin(Vh)} A${xh} ${xh} 0 0 1 ${Wh+xh*Math.cos(kh)} ${Wh+xh*Math.sin(kh)}`, 2)));
        var xh, Vh, kh;
        return [...Bh, Hh(1.4)]
      },
      shotgun: hh => [fh(hh, 3, "Ring Outline"), fh(hh, 1.5, "Ring")],
      marksman: hh => [th(`M${26-hh/2} ${39+hh/2} L32 33 L${38+hh/2} ${39+hh/2}`, 2), Th(14 - hh, Wh, 24 - hh, Wh, 1.5), Th(40 + hh, Wh, 50 + hh, Wh, 1.5), Th(14 - hh, 30, 14 - hh, 34, 1.5), Th(50 + hh, 30, 50 + hh, 34, 1.5)],
      machineGun: hh => {
        const bh = 10 + hh,
          Bh = [];
        for (const [xh, Vh] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Bh.push(th(`M${Wh+xh*bh} ${Wh+Vh*(bh-5)} L${Wh+xh*bh} ${Wh+Vh*bh} L${Wh+xh*(bh-5)} ${Wh+Vh*bh}`, 2));
        return [...Bh, Th(Wh, 28, Wh, 36, 1.5), Th(28, Wh, 36, Wh, 1.5)]
      },
      launcher: () => [Th(14, 30, 50, 30, 1.5), Th(Wh, 24, Wh, 52, 1.5), Th(28, 38, 36, 38, 1.5), Th(29, 44, 35, 44, 1.5), Th(30, 50, 34, 50, 1.5), Xh(38, 40, "100"), Xh(37, 46, "200"), Hh(1.4, 30)],
      melee: () => [th("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Hh(1.2)],
      throwable: () => [Hh(1.6)]
    };

    function mh(hh) {
      let {
        tag: bh,
        attrs: Bh,
        text: xh
      } = hh, Vh = `<${bh}`;
      for (const [kh, Oh] of Object.entries(Bh)) Vh += ` ${kh}="${Oh}"`;
      return void 0 === xh ? `${Vh}/>` : `${Vh}>${xh}</${bh}>`
    }
    class wh {
      constructor(hh, bh) {
        this.api = hh, this.localPlayerId = bh, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = hh => {
          this.element = hh, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, hh && !this.enabled && (hh.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Rh.getRemInPx)()))
        }, this.tokens = [nh.i.subscribe("aimingOverlay", (hh => {
          this.sniperOverlay = "sniper" === hh
        })), nh.i.subscribe("mouseState", (hh => {
          let {
            isDown: bh
          } = hh;
          this.mouseDown = bh
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      vI(hh) {
        hh !== this.enabled && (this.enabled = hh, this.drawnVisible = null, hh || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(hh, bh) {
        var Bh, xh;
        if (!this.enabled) return;
        const {
          api: Vh
        } = this, kh = Vh.isAlive(this.localPlayerId) && null !== (Bh = null === (xh = Vh.eD(this.localPlayerId)) || void 0 === xh ? void 0 : xh.name) && void 0 !== Bh ? Bh : null, Oh = (vh = kh) && oh[vh] || null;
        var vh;
        if (this.setOwnsCrosshair(null !== Oh), !this.element) return;
        const Zh = Vh.getHeldGunInaccuracy(),
          Rh = null !== Zh,
          nh = null !== Oh && !this.sniperOverlay && Vh.isCrosshairShown();
        if (nh !== this.drawnVisible && (this.drawnVisible = nh, this.element.style.display = nh ? "block" : "none"), !nh) return;
        const Wh = Rh ? function(hh) {
            return "launcher" === hh || "melee" === hh || "throwable" === hh ? "none" : "shotgun" === hh ? "cone" : "offset"
          }(Oh) : "none",
          Th = null !== Zh && void 0 !== Zh ? Zh : 0;
        "cone" === Wh ? this.drawCone(Oh, this.coneRadiusVh(Th, bh) * this.gapPerVh, hh) : (this.coneDrawn = !1, this.draw(Oh, "none" === Wh ? 2 : this.offsetGap(Th)));
        const Hh = !Rh && this.mouseDown;
        Hh !== this.drawnPressed && (this.drawnPressed = Hh, this.element.classList.toggle("Pressed", Hh))
      }
      dispose() {
        for (const hh of this.tokens) nh.i.unsubscribe(hh);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(hh, bh) {
        var Bh, xh;
        hh !== this.drawnFamily ? (this.drawnFamily = hh, this.drawnGap = bh, this.element.innerHTML = function(hh, bh) {
          return `<svg viewBox="0 0 64 64">${Kh[hh](bh).map(mh).join("")}</svg>`
        }(hh, bh), this.shapes = Array.from(null !== (Bh = null === (xh = this.element.firstElementChild) || void 0 === xh ? void 0 : xh.children) && void 0 !== Bh ? Bh : [])) : bh !== this.drawnGap && (this.drawnGap = bh, function(hh, bh, Bh) {
          const xh = Kh[bh](Bh);
          for (let Vh = 0; Vh < xh.length; Vh++)
            for (const [bh, Bh] of Object.entries(xh[Vh].attrs)) {
              const xh = String(Bh);
              hh[Vh].getAttribute(bh) !== xh && hh[Vh].setAttribute(bh, xh)
            }
        }(this.shapes, hh, bh))
      }
      drawCone(hh, bh, Bh) {
        hh === this.drawnFamily && this.coneDrawn ? this.shownRadius += (bh - this.shownRadius) * (1 - Math.exp(-Bh / 80)) : this.shownRadius = bh, this.coneDrawn = !0, this.draw(hh, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(hh, bh) {
        if (!(bh > 0)) return 1;
        const Bh = hh * vh.d / 2;
        return Math.max(50 * Math.tan(Bh) / bh, 1)
      }
      offsetGap(hh) {
        const bh = 2 + ((0, Zh.e)(hh) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * bh) / 2)
      }
      setOwnsCrosshair(hh) {
        hh !== this.ownsCrosshair && (this.ownsCrosshair = hh, document.body.classList.toggle("FrontlineCustomCrosshair", hh))
      }
    }
    var lh = Bh(1326),
      Ch = Bh.n(lh),
      ih = Bh(42840),
      Yh = Bh(7145),
      Qh = Bh(1467),
      Lh = Bh(1910),
      ph = Bh(42848),
      dh = Bh(66407),
      Ih = Bh(66090);
    const Jh = "frontlineHudChanged",
      Sh = "frontlineScoreboardChanged";
    class ah {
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
      QW(hh) {
        this.wire = hh, nh.i.OW(Jh, hh, !0)
      }
      receiveScoreboard(hh) {
        const bh = "scoreboard" === hh[0] ? (0, Ih.e)(hh[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: hh,
          endsAt: bh
        }, nh.i.OW(Sh, this.scoreboard, !0)
      }
    }
    var Nh = Bh(1364);
    const gh = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Fh(hh) {
      let {
        className: bh,
        point: Bh
      } = hh;
      const [xh, Vh, kh, Oh, vh, Zh] = Bh;
      return (0, Nh.jsxs)("div", {
        className: Ch()(bh, `Owner-${Vh||"None"}`, `Leader-${Oh||"None"}`, {
          Contested: vh,
          Here: Zh
        }),
        children: [(0, Nh.jsx)("span", {
          className: "FrontlinePointLetter",
          children: xh
        }), (0, Nh.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${kh}%`
          }
        })]
      })
    }
    const sh = (0, Vh.memo)((function(hh) {
        let {
          points: bh,
          markers: Bh
        } = hh;
        const {
          t: xh
        } = (0, Qh.D)();
        return bh ? (0, Nh.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: bh.map((hh => {
            const [bh, , , , , , , Vh] = hh;
            return (0, Nh.jsxs)("div", {
              ref: Bh.points.bindMarker(bh),
              className: "FrontlinePointMarker",
              children: [(0, Nh.jsx)(Fh, {
                className: "FrontlinePointMarkerTile",
                point: hh
              }), (0, Nh.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Vh && (0, Nh.jsx)("span", {
                  className: Ch()("FrontlinePointMarkerHomeTurf", `Team-${Vh}`),
                  children: xh("frontlineHud:homeTurf", {
                    team: xh(gh[Vh])
                  })
                }), (0, Nh.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, bh)
          }))
        }) : null
      })),
      qh = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      zh = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function ch(hh) {
      let {
        hud: bh,
        crosshair: Bh,
        damage: xh,
        markers: Vh
      } = hh;
      const kh = (0, Lh.i)(Jh, bh.getWire()),
        Oh = (0, Lh.i)(Sh, bh.getScoreboard());
      return (0, Nh.jsxs)(Nh.Fragment, {
        children: [(0, Nh.jsx)(dh.b, {
          controller: xh
        }), (0, Nh.jsx)(sh, {
          points: "scoreboard" === Oh.wire[0] ? Oh.wire[6] : null,
          markers: Vh
        }), (0, Nh.jsx)(jh, {
          view: Oh
        }), (0, Nh.jsx)("div", {
          className: "FrontlineReticle",
          ref: Bh.bindElement
        }), (0, Nh.jsx)(ih.g, {
          children: (0, Nh.jsx)(Dh, {
            wire: kh
          })
        })]
      })
    }
    const Dh = (0, Vh.memo)((function(hh) {
        let {
          wire: bh
        } = hh;
        const {
          t: Bh
        } = (0, Qh.D)();
        if ("capture" === bh[0]) {
          const [, hh, xh, Vh, kh, Oh, vh] = bh, Zh = Math.round(Vh / 100 * 24);
          return (0, Nh.jsxs)("div", {
            className: Ch()("FrontlinePlate", `Status-${xh}`, `Leader-${kh||"None"}`),
            children: [(0, Nh.jsx)(Ph, {}), (0, Nh.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Nh.jsx)("span", {
                className: "FrontlineObjective",
                children: hh
              }), (0, Nh.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Nh.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Bh("frontlineHud:objective", {
                    point: hh,
                    friendly: Oh,
                    enemy: vh
                  })
                }), (0, Nh.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Bh(qh[xh])
                })]
              }), (0, Nh.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Vh).padStart(3, "0"), (0, Nh.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Nh.jsx)(Gh, {
              segments: 24,
              lit: Zh
            })]
          })
        }
        if ("alert" === bh[0]) {
          const [, hh, xh, Vh] = bh;
          return (0, Nh.jsxs)("div", {
            className: Ch()("FrontlinePlate", "FrontlineAlert", `Tone-${Vh}`),
            children: [(0, Nh.jsx)(Ph, {}), (0, Nh.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Bh(zh[hh])
            }), (0, Nh.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: xh
            })]
          })
        }
        return null
      })),
      jh = (0, Vh.memo)((function(hh) {
        let {
          view: bh
        } = hh;
        const {
          t: Bh
        } = (0, Qh.D)(), xh = (0, Vh.useRef)(null), kh = function(hh, bh) {
          const [Bh, xh] = (0, Vh.useState)(!1);
          return (0, Vh.useLayoutEffect)((() => {
            const bh = hh.current;
            if (!bh) return;
            const Bh = document.querySelector(Yh.C),
              Vh = document.querySelector(`.${Yh.D}`),
              kh = () => {
                var hh;
                const kh = bh.querySelector(".FrontlineTeamTrack"),
                  Oh = (0, Rh.getRemInPx)(),
                  vh = bh.getBoundingClientRect().width - 2 * (null !== (hh = null === kh || void 0 === kh ? void 0 : kh.getBoundingClientRect().width) && void 0 !== hh ? hh : 0),
                  Zh = window.innerWidth / 2,
                  nh = Bh ? Bh.getBoundingClientRect().right : 0,
                  oh = Vh ? Vh.getBoundingClientRect().left : window.innerWidth,
                  Wh = Math.min(Zh - nh, oh - Zh) - Yh.w - vh / 2,
                  Th = Wh < 6 * Oh,
                  Hh = Th ? (window.innerWidth - vh) / 2 - Yh.w : Wh;
                bh.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Hh,14*Oh)))}px`), xh(Th)
              };
            kh();
            const Oh = new ResizeObserver(kh);
            for (const hh of [bh, Bh, Vh]) hh && Oh.observe(hh);
            return window.addEventListener("resize", kh), () => {
              Oh.disconnect(), window.removeEventListener("resize", kh)
            }
          }), [hh, bh]), Bh
        }(xh, "scoreboard" === bh.wire[0]);
        if ("scoreboard" !== bh.wire[0]) return null;
        const [, Oh, vh, Zh, nh, , oh] = bh.wire, Wh = "Red" === Oh ? "Blue" : "Red";
        return (0, Nh.jsxs)("div", {
          className: Ch()("FrontlineScoreboardContainer", {
            Below: kh
          }),
          children: [(0, Nh.jsxs)("div", {
            ref: xh,
            className: "FrontlineScoreboard",
            children: [(0, Nh.jsx)(Ph, {}), (0, Nh.jsx)(eh, {
              team: Oh,
              tickets: vh,
              goal: nh,
              side: "Friendly"
            }), (0, Nh.jsx)("div", {
              className: "FrontlinePoints",
              children: oh.map((hh => (0, Nh.jsx)(Fh, {
                className: "FrontlinePoint",
                point: hh
              }, hh[0])))
            }), (0, Nh.jsx)(eh, {
              team: Wh,
              tickets: Zh,
              goal: nh,
              side: "Enemy"
            })]
          }), (0, Nh.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Nh.jsx)(yh, {
              endsAt: bh.endsAt
            }), (0, Nh.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Bh("frontlineHud:ticketGoal", {
                goal: nh
              })
            })]
          })]
        })
      }));

    function eh(hh) {
      let {
        team: bh,
        tickets: Bh,
        goal: xh,
        side: Vh
      } = hh;
      const {
        t: kh
      } = (0, Qh.D)(), Oh = String(Bh).padStart(3, "0"), vh = Oh.search(/[1-9]/), Zh = -1 === vh ? Oh : Oh.slice(0, vh), Rh = Math.min(20, Math.floor(Bh / xh * 20));
      return (0, Nh.jsxs)("div", {
        className: Ch()("FrontlineTeamScore", Vh, `Team-${bh}`),
        children: [(0, Nh.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Nh.jsx)("span", {
            className: "Lead",
            children: Zh
          }), -1 !== vh && Oh.slice(vh)]
        }), (0, Nh.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Nh.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: kh(gh[bh])
          }), (0, Nh.jsx)(Gh, {
            segments: 20,
            lit: Rh
          })]
        })]
      })
    }

    function Gh(hh) {
      let {
        segments: bh,
        lit: Bh
      } = hh;
      return (0, Nh.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: bh
        }, ((hh, bh) => (0, Nh.jsx)("i", {
          className: Ch()({
            Lit: bh < Bh
          })
        }, bh)))
      })
    }

    function yh(hh) {
      let {
        endsAt: bh
      } = hh;
      const Bh = (0, ph.i)(bh);
      return (0, Nh.jsx)("div", {
        className: Ch()("FrontlineClock", {
          Urgent: Bh <= 60
        }),
        children: (0, ph.d)(Bh)
      })
    }

    function Ph() {
      return (0, Nh.jsxs)(Nh.Fragment, {
        children: [(0, Nh.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Nh.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var rh = Bh(66413);
    class Uh {
      constructor(hh) {
        this.hud = hh, this.points = new rh.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(hh, bh) {
        this.points.setRender(hh);
        const Bh = this.hud.getScoreboard().wire;
        if ("scoreboard" === Bh[0] && this.points.hasMarkers())
          for (const [xh, , , , , , Vh] of Bh[6]) Vh && this.points.update(xh, Vh[0], Vh[1] + 2.5, Vh[2], bh)
      }
    }
    var Ah = Bh(10059),
      Mh = Bh(1787);
    const Eh = "frontlineRoundEndChanged";
    class uh {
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
      QW(hh) {
        const bh = "roundEnd" === hh[0] ? performance.now() + hh[5] : 0;
        this.view = {
          wire: hh,
          key: this.view.key + 1,
          endsAt: bh
        }, nh.i.OW(Eh, this.view, !0)
      }
    }
    var hb = Bh(4689);
    const bb = (0, Vh.lazy)((() => (0, Mh.b)(Promise.all([Bh.e(326), Bh.e(293)]).then((() => Bh(68763))), (hh => hh.FrontlineMvpLineup)))),
      Bb = [4800, 4e3, 3200],
      xb = [1, 0, 2],
      Vb = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      kb = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Ob(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, Lh.i)(Eh, bh.getView()),
        xh = (0, ph.h)(Bh.endsAt);
      return "roundEnd" !== Bh.wire[0] || 1e3 * xh < -2e3 ? null : (0, Nh.jsx)(vb, {
        wire: Bh.wire,
        secondsLeft: Math.max(0, Math.ceil(xh))
      }, Bh.key)
    }
    const vb = (0, Vh.memo)((function(hh) {
      let {
        wire: bh,
        secondsLeft: Bh
      } = hh;
      const {
        t: kh
      } = (0, Qh.D)();
      (0, Vh.useEffect)((() => (0, hb.e)()), []);
      const [, Oh, vh, Zh, Rh, , nh, oh] = bh, Wh = (0, Vh.useMemo)((() => xb.filter((hh => hh < oh.length))), [oh]), Th = (0, Vh.useMemo)((() => Wh.map((hh => {
        const [, , , , , bh, Bh] = oh[hh];
        return {
          cosmetics: xh.map(((hh, Bh) => [hh, bh[Bh]])),
          size: 0 === hh ? 1.15 : .85,
          heldGun: {
            name: Bh,
            aimed: 0 === hh
          },
          showAfterMs: Bb[hh]
        }
      }))), [oh, Wh]);
      return (0, Nh.jsxs)("div", {
        className: Ch()("FrontlineRoundEnd", `Result-${Oh}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Nh.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Nh.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Nh.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Nh.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Nh.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Hh = kh(Vb[Oh]), /\p{Script=Arabic}/u.test(Hh) ? [Hh] : (0, Ah.e)(Hh)).map(((hh, bh) => (0, Nh.jsx)("span", {
              style: {
                "--letter": bh
              },
              children: hh
            }, bh)))]
          }), (0, Nh.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [vh && "victory" === Oh && (0, Nh.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: kh("frontlineRoundEnd:comeback")
            }), (0, Nh.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Nh.jsx)("b", {
                className: "Friendly",
                children: Zh
              }), " \u2013 ", (0, Nh.jsx)("b", {
                className: "Enemy",
                children: Rh
              })]
            })]
          })]
        }), Wh.length > 0 && (0, Nh.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": Wh.length
          },
          children: [(0, Nh.jsx)(Vh.Suspense, {
            fallback: null,
            children: (0, Nh.jsx)(bb, {
              className: "FrontlineRoundEndLineup",
              players: Th
            })
          }), Wh.map((hh => (0, Nh.jsx)(Zb, {
            mvp: oh[hh],
            place: hh
          }, hh)))]
        }), (0, Nh.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: kh("frontlineRoundEnd:nextFront", {
            map: nh,
            seconds: String(Bh)
          })
        })]
      });
      var Hh
    }));

    function Zb(hh) {
      let {
        mvp: bh,
        place: Bh
      } = hh;
      const {
        t: xh
      } = (0, Qh.D)(), [Vh, kh, Oh, vh, Zh] = bh, [Rh, nh] = xh(function(hh, bh) {
        return 1 === bh && "damage" !== hh ? `frontlineRoundEnd:${hh}One` : `frontlineRoundEnd:${hh}`
      }(Oh, vh), {
        name: "\0",
        count: vh.toLocaleString()
      }).split("\0");
      return (0, Nh.jsxs)("div", {
        className: Ch()("FrontlineMvpCard", `Place-${Bh+1}`, `Team-${kh}`),
        style: {
          "--revealMs": `${Bb[Bh]}ms`
        },
        children: [(0, Nh.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Nh.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Nh.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: xh(kb[Bh])
        }), (0, Nh.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Rh, (0, Nh.jsx)("span", {
            className: "FrontlineMvpName",
            children: Vh
          }), nh]
        }), (0, Nh.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Zh
        })]
      })
    }
    const Rb = function(hh, bh, Bh, xh) {
      let {
        localPlayerId: vh
      } = xh;
      const Zh = new ah,
        Rh = new uh;
      let nh = null,
        oh = null,
        Wh = null,
        Th = null,
        Hh = null,
        th = [!1, !1];
      const fh = () => {
        var hh, bh;
        const [Bh, xh] = th;
        null === (hh = oh) || void 0 === hh || hh.vI(!Bh), null === (bh = Wh) || void 0 === bh || bh.vI(!xh)
      };
      return {
        onCreate: hh => {
          nh = hh, oh = new wh(hh, vh), Wh = new Oh.c(hh, vh), Th = new Uh(Zh), fh(), Hh = (0, kh.U)((0, Vh.createElement)(Vh.Fragment, null, (0, Vh.createElement)(ch, {
            hud: Zh,
            crosshair: oh,
            damage: Wh,
            markers: Th
          }), (0, Vh.createElement)(Ob, {
            controller: Rh
          })))
        },
        onClose: () => {
          var hh, bh, Bh, xh;
          null === (hh = Hh) || void 0 === hh || hh(), null === (bh = oh) || void 0 === bh || bh.dispose(), oh = null, null === (Bh = Wh) || void 0 === Bh || Bh.dispose(), Wh = null, null === (xh = Th) || void 0 === xh || xh.points.dispose(), Th = null, nh = null
        },
        onAfterRender: (hh, bh) => {
          var Bh, xh, Vh, kh, Oh;
          null === (Bh = oh) || void 0 === Bh || Bh.frame(hh, bh.tanHalfFovY), null === (xh = Wh) || void 0 === xh || xh.frame(bh.cameraHeading), null === (Vh = Th) || void 0 === Vh || Vh.frame(bh, null !== (kh = null === (Oh = nh) || void 0 === Oh ? void 0 : Oh.getPositionView(vh)) && void 0 !== kh ? kh : null)
        },
        onReceivedMessageFromServer: (hh, bh) => {
          "frontlineHud" === hh ? Zh.QW(bh) : "frontlineScoreboard" === hh ? Zh.receiveScoreboard(bh) : "frontlineRoundEnd" === hh ? Rh.QW(bh) : "frontlinePrefs" === hh && (th = bh, fh())
        }
      }
    }
  },
  66407: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    var xh = Bh(52),
      Vh = Bh(1364);
    const kh = (0, xh.memo)((function(hh) {
      let {
        controller: bh
      } = hh;
      return (0, Vh.jsxs)("div", {
        className: "DamageFeedback",
        ref: bh.bindElement,
        children: [(0, Vh.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Vh.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Vh.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66405: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh
    });
    var xh = Bh(4882),
      Vh = Bh(23);
    const kh = "DamageFeedbackArcsShown",
      Oh = "DamageFeedbackLowShown",
      vh = .45,
      Zh = .2;
    class Rh {
      constructor(hh, bh) {
        let {
          arcs: Bh = !0,
          edgeGlow: xh = !0,
          lowHealthShade: kh = !0,
          enabled: Oh = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = hh, this.localPlayerId = bh, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.LO = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = hh => {
          var bh, Bh;
          this.clearHits(), this.root = hh, this.lowLayer = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.querySelector(".DamageFeedbackLow")) && void 0 !== bh ? bh : null, this.arcLayer = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.querySelector(".DamageFeedbackArcs")) && void 0 !== Bh ? Bh : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Bh,
          edgeGlow: xh,
          lowHealthShade: kh
        }, this.enabled = Oh, this.token = Vh.i.subscribe("damagedByOtherPlayer", (hh => {
          let {
            direction: bh,
            YO: Bh
          } = hh;
          this.onHurt(bh, Bh)
        })), this.syncHealth(), this.showBodyClasses()
      }
      vI(hh) {
        hh !== this.enabled && (this.enabled = hh, this.showBodyClasses(), hh || this.clearHits(), this.showRoot())
      }
      frame(hh) {
        this.syncHealth(), this.cameraHeading = hh;
        for (const bh of this.arcs) this.drawArcAngle(bh)
      }
      dispose() {
        Vh.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(kh, Oh)
      }
      showBodyClasses() {
        document.body.classList.toggle(kh, this.enabled && this.parts.arcs), document.body.classList.toggle(Oh, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var hh;
        const bh = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Bh = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null;
        Bh !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Bh);
        const Vh = (0, xh.f)(bh, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          kh = (0, xh.f)(bh, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Oh = (0, xh.f)(bh, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Vh, this.readHealth) && Object.is(kh, this.readShield) && Object.is(Oh, this.readMaxHealth)) return;
        if (this.readHealth = Vh, this.readShield = kh, this.readMaxHealth = Oh, null === Vh || void 0 === Vh || !Oh) return this.lastHealthPool = null, this.maxHealth = null, this.LO = 1, this.dead = !1, void this.drawLow();
        const vh = Vh + (null !== kh && void 0 !== kh ? kh : 0);
        if (null !== this.lastHealthPool && vh < this.lastHealthPool) {
          const hh = performance.now(),
            bh = (this.lastHealthPool - vh) / Oh;
          this.lastDrop = hh - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + bh,
            at: this.lastDrop.at
          } : {
            frac: bh,
            at: hh
          }
        }
        this.dead = Vh <= 0, this.dead && this.clearHits(), this.lastHealthPool = vh, this.maxHealth = Oh, this.LO = Vh > 0 ? Vh / Oh : 1, this.drawLow()
      }
      onHurt(hh, bh) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Bh = Math.min(1, this.takeDamageFrac(bh) / .3);
        null !== hh && this.parts.arcs && this.showArc(hh, Bh), this.parts.edgeGlow && this.flashEdge(null === hh ? null : hh - this.cameraHeading, .4 + .6 * Bh)
      }
      takeDamageFrac(hh) {
        if (void 0 !== hh && this.maxHealth) return hh / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: bh
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, bh
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const hh = oh((vh - this.LO) / .25),
          bh = oh((Zh - this.LO) / .15000000000000002),
          Bh = this.LO < vh;
        this.lowLayer.classList.toggle("Active", Bh), this.lowLayer.classList.toggle("Critical", this.LO < Zh), this.lowLayer.style.opacity = String(Bh ? .55 + .3 * hh + .15 * bh : 0)
      }
      showArc(hh, bh) {
        var Bh, xh;
        if (!this.arcLayer) return;
        let Vh = this.arcs.find((bh => nh(bh.direction, hh) < .6));
        if (!Vh) {
          const bh = document.createElement("div");
          bh.className = "DamageFeedbackArc", bh.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(bh), Vh = {
            element: bh,
            direction: hh,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Vh)
        }
        Vh.direction = hh, this.drawArcAngle(Vh);
        const kh = Vh.fade ? Number(getComputedStyle(Vh.element).opacity) : 0;
        null === (Bh = Vh.fade) || void 0 === Bh || Bh.cancel(), null === (xh = Vh.pop) || void 0 === xh || xh.cancel(), Vh.element.style.opacity = "1";
        const Oh = Vh.element.animate([{
          opacity: kh
        }, {
          opacity: 1
        }], 144);
        Vh.fade = Oh, Vh.pop = Vh.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * bh
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const vh = Vh;
        Oh.onfinish = () => {
          if (vh.fade !== Oh) return;
          const hh = vh.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          hh.startTime = Oh.startTime, vh.fade = hh, hh.onfinish = () => {
            vh.fade === hh && (vh.element.remove(), Wh(this.arcs, vh))
          }
        }
      }
      drawArcAngle(hh) {
        const bh = hh.direction - this.cameraHeading;
        (null === hh.drawnAngle || Math.abs(bh - hh.drawnAngle) > .005) && (hh.drawnAngle = bh, hh.element.style.rotate = `${bh}rad`)
      }
      flashEdge(hh, bh) {
        var Bh, xh, Vh;
        if (!this.root) return;
        let kh = this.flashes.find((bh => null === bh.angle || null === hh ? bh.angle === hh : nh(bh.angle, hh) < .5));
        if (!kh) {
          const bh = document.createElement("div");
          bh.className = "DamageFeedbackFlash";
          const Bh = bh.appendChild(document.createElement("div"));
          Bh.className = "DamageFeedbackFlashGlow", this.root.insertBefore(bh, this.arcLayer), kh = {
            element: bh,
            glow: Bh,
            angle: hh,
            level: 0,
            animation: null
          }, this.flashes.push(kh)
        }
        const Oh = null === (Bh = kh.animation) || void 0 === Bh || null === (xh = Bh.effect) || void 0 === xh ? void 0 : xh.getComputedTiming().progress,
          vh = null === Oh || void 0 === Oh ? 0 : kh.level * (1 - Oh);
        kh.level = Math.min(1, Math.max(bh, vh + .6 * bh)), kh.angle = hh;
        const {
          x: Zh,
          y: Rh,
          rx: oh,
          ry: Th
        } = function(hh, bh) {
          const Bh = window.innerWidth,
            xh = window.innerHeight;
          if (null === hh) return {
            x: Bh / 2,
            y: xh / 2,
            rx: 0,
            ry: 0
          };
          const Vh = Math.sin(hh),
            kh = -Math.cos(hh),
            Oh = Bh / 2 / Math.max(1e-6, Math.abs(Vh)),
            vh = xh / 2 / Math.max(1e-6, Math.abs(kh)),
            Zh = Math.min(Oh, vh),
            Rh = Math.round(Bh / 2 + Vh * Zh),
            nh = Math.round(xh / 2 + kh * Zh),
            oh = xh / 100 * (.85 + .25 * bh),
            Wh = Oh <= vh,
            Th = Math.round((Wh ? 30 : 74) * oh),
            Hh = Math.round((Wh ? 58 : 26) * oh);
          return {
            x: Rh,
            y: nh,
            rx: Th,
            ry: Hh
          }
        }(hh, kh.level), {
          style: Hh
        } = kh.glow;
        kh.glow.classList.toggle("Everywhere", null === hh), Hh.setProperty("--glowX", `${Zh}px`), Hh.setProperty("--glowY", `${Rh}px`), Hh.setProperty("--glowRx", `${oh}px`), Hh.setProperty("--glowRy", `${Th}px`), kh.element.style.transformOrigin = `${Zh}px ${Rh}px`, null === (Vh = kh.animation) || void 0 === Vh || Vh.cancel();
        const th = kh.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: kh.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * kh.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * kh.level
        });
        kh.animation = th;
        const fh = kh;
        th.onfinish = () => {
          fh.animation === th && (fh.element.remove(), Wh(this.flashes, fh))
        }
      }
      clearHits() {
        for (const xh of this.arcs) {
          var hh, bh;
          null === (hh = xh.fade) || void 0 === hh || hh.cancel(), xh.fade = null, null === (bh = xh.pop) || void 0 === bh || bh.cancel(), xh.element.remove()
        }
        this.arcs.length = 0;
        for (const xh of this.flashes) {
          var Bh;
          null === (Bh = xh.animation) || void 0 === Bh || Bh.cancel(), xh.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function nh(hh, bh) {
      return Math.abs(Math.atan2(Math.sin(hh - bh), Math.cos(hh - bh)))
    }

    function oh(hh) {
      return Math.max(0, Math.min(1, hh))
    }

    function Wh(hh, bh) {
      const Bh = hh.indexOf(bh); - 1 !== Bh && hh.splice(Bh, 1)
    }
  },
  10059: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    const xh = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Vh(hh) {
      return null === xh ? Array.from(hh) : Array.from(xh.segment(hh), (hh => {
        let {
          segment: bh
        } = hh;
        return bh
      }))
    }
  },
  66183: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      e: () => kh
    });
    const xh = new WeakMap;

    function Vh(hh) {
      let bh = xh.get(hh);
      return bh || (bh = {
        hidden: hh.hidden,
        x: NaN,
        y: NaN
      }, xh.set(hh, bh)), bh
    }

    function kh(hh, bh) {
      const Bh = Vh(hh);
      Bh.hidden !== bh && (Bh.hidden = bh, hh.hidden = bh)
    }

    function Oh(hh, bh, Bh) {
      const xh = Vh(hh);
      xh.x === bh && xh.y === Bh || (xh.x = bh, xh.y = Bh, hh.style.translate = `${bh}vw ${Bh}vh`)
    }
  },
  10438: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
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
for (const hh in modules) Object.freeze(modules[hh]);