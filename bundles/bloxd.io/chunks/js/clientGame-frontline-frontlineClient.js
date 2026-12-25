export const id = 20;
export const ids = [20];
export const modules = {
  42447: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Wt,
      i: () => Kt,
      m: () => Ut,
      n: () => Xt,
      r: () => nt,
      v: () => Zt,
      w: () => ft
    });
    var kt = Bt(39339),
      St = Bt(4453),
      Nt = Bt(4461),
      gt = Bt(13063),
      Lt = Bt(1895),
      Yt = Bt(6778),
      Dt = Bt(69),
      dt = Bt(91),
      xt = Bt(1338);

    function nt() {
      var tt;
      return (0, Lt.g)(St.f, (0, St.E)()), (0, xt.jsx)(xt.Fragment, {
        children: null === (tt = (0, St.E)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ut(tt) {
      var rt;
      let {
        show: Bt
      } = tt;
      (0, Lt.g)(St.f, (0, St.E)());
      const Yt = null === (rt = (0, St.E)()) || void 0 === rt ? void 0 : rt.menu;
      return (0, Dt.useEffect)((() => {
        var tt;
        Bt || (null === Yt || void 0 === Yt || null === (tt = Yt.onClose) || void 0 === tt || tt.call(Yt), (0, Nt.p)())
      }), [Bt, Yt]), (0, Dt.useEffect)((() => Bt ? (0, gt.g)(Nt.z, Nt.f) : void 0), [Bt]), (0, xt.jsx)(kt.d, {
        showing: Bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Yt || void 0 === Yt ? void 0 : Yt.content
      })
    }
    const Mt = new Map;

    function it(tt) {
      let rt = Mt.get(tt);
      return rt || (rt = new Yt.e, Mt.set(tt, rt)), rt
    }

    function Wt(tt) {
      let {
        placement: rt = "bottom"
      } = tt;
      const Bt = (0, Dt.useRef)(null);
      return (0, Dt.useLayoutEffect)((() => it(rt).claim(Bt.current)), [rt]), (0, xt.jsx)("div", {
        ref: Bt,
        id: `clientGameHud-${rt}`,
        style: {
          display: "contents"
        }
      })
    }

    function ft(tt) {
      return (0, Yt.i)(it(tt))
    }

    function Kt(tt) {
      let {
        children: rt,
        placement: Bt = "bottom"
      } = tt;
      const kt = ft(Bt);
      return kt ? (0, dt.createPortal)(rt, kt) : null
    }
    const Zt = new Yt.e;

    function Xt() {
      const tt = (0, Yt.i)(Zt);
      return (0, xt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, xt.jsx)(Wt, {
          placement: "topCentre"
        })
      })
    }
  },
  39339: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    var kt = Bt(7143),
      St = Bt(7127);

    function Nt(tt) {
      let {
        children: rt,
        showing: Bt,
        globallyUniqueKey: Nt,
        alwaysMountChildren: gt = !1,
        doGameplayStartStopOnShow: Lt = !0,
        keepsMovement: Yt = !1
      } = tt;
      return (0, St.d)(!0, Bt, Nt, Yt), (0, kt.b)(Lt, Bt), Bt || gt ? rt : null
    }
  },
  42459: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      h: () => St,
      j: () => Nt
    });
    var kt = Bt(69);

    function St(tt) {
      return Lt(tt, Yt)
    }

    function Nt(tt) {
      return Lt(tt, Dt)
    }

    function gt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Lt(tt, rt) {
      const [, Bt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        if (0 === tt) return;
        const kt = window.setInterval((() => {
          const kt = rt(tt);
          Bt((rt => (null === rt || void 0 === rt ? void 0 : rt.endsAt) === tt && rt.value === kt ? rt : {
            endsAt: tt,
            value: kt
          }))
        }), 250);
        return () => {
          window.clearInterval(kt)
        }
      }), [tt, rt]), rt(tt)
    }

    function Yt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function Dt(tt) {
      return Math.max(0, Math.ceil(Yt(tt)))
    }
  },
  42495: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    const kt = [{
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

    function St(tt, rt, Bt) {
      const St = Math.abs(tt - rt),
        Nt = Date.now() - Bt;
      for (const gt of kt)
        if (tt < gt.maxDist) return St >= gt.hardUpdateDist || Nt > gt.timeBetweenSoftChecks && St >= gt.softUpdateDist;
      return !1
    }
  },
  13063: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      g: () => St
    });
    let kt = null;
    const St = function(tt) {
        const rt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kt = rt, () => {
          kt === rt && (kt = null)
        }
      },
      Nt = () => {
        var tt;
        return null !== (tt = kt) && void 0 !== tt && tt.canCycle() ? kt.cycle : null
      }
  },
  65587: (tt, rt, Bt) => {
    function kt(tt, rt, Bt) {
      var kt;
      const {
        width: St,
        height: Nt
      } = Bt, gt = null !== (kt = tt.text) && void 0 !== kt ? kt : tt, Lt = (gt.x / 100 - .5) * St, Yt = (gt.y / 100 - .5) * Nt, Dt = St / 2 - rt.x;
      if (null !== tt.text && Math.abs(Lt) <= Dt && Yt >= rt.top - Nt / 2 && Yt <= Nt / 2 - rt.bottom) return {
        x: gt.x,
        y: gt.y
      };
      const dt = Math.min(0 === Lt ? 1 / 0 : Dt / Math.abs(Lt), Yt > 0 ? (Nt / 2 - rt.bottom) / Yt : Yt < 0 ? (rt.top - Nt / 2) / Yt : 1 / 0);
      return !Number.isFinite(dt) || dt < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Lt * dt / St * 100,
        y: 50 + Yt * dt / Nt * 100
      }
    }
    Bt.d(rt, {
      e: () => kt
    })
  },
  65263: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    const kt = 1e3;

    function St(tt, rt) {
      const Bt = performance.now() + tt;
      return 0 !== rt && Math.abs(Bt - rt) < kt ? rt : Bt
    }
  },
  65580: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(42495),
      St = Bt(1452),
      Nt = Bt(1503),
      gt = Bt(65358),
      Lt = Bt(65587);
    class Yt {
      constructor(tt, rt) {
        var Bt;
        this.classes = tt, this.distanceKey = rt, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.nM = !1, this.jK = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.jK), null === (Bt = window.visualViewport) || void 0 === Bt || Bt.addEventListener("resize", this.jK)
      }
      bindMarker(tt) {
        const rt = this.refs.get(tt);
        if (rt) return rt;
        const Bt = rt => {
          var kt;
          null === (kt = this.markers.get(tt)) || void 0 === kt || kt.stopObserving(), this.markers.delete(tt), rt && !this.nM ? (this.markers.set(tt, this.mount(rt)), this.refs.set(tt, Bt)) : this.refs.delete(tt)
        };
        return this.refs.set(tt, Bt), Bt
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(tt) {
        this.render = tt
      }
      update(tt, rt, Bt, kt, St) {
        const Nt = this.markers.get(tt);
        Nt && (Nt.target ??= [0, 0, 0], Nt.target[0] = rt, Nt.target[1] = Bt, Nt.target[2] = kt, this.place(Nt), this.yk(Nt, St && Math.hypot(rt - St[0], Bt - St[1], kt - St[2])))
      }
      toggleClass(tt, rt, Bt) {
        var kt;
        null === (kt = this.markers.get(tt)) || void 0 === kt || kt.root.classList.toggle(rt, Bt)
      }
      dispose() {
        var tt;
        this.nM = !0, window.removeEventListener("resize", this.jK), null === (tt = window.visualViewport) || void 0 === tt || tt.removeEventListener("resize", this.jK);
        for (const rt of this.markers.values()) rt.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(tt) {
        const {
          render: rt,
          viewport: Bt
        } = this;
        if (!rt || !tt.target) return;
        const kt = (50 - rt.screenBandPct.y) / 100 * Bt.height,
          St = {
            x: tt.halfSize.width + 8,
            top: tt.halfSize.height + 8,
            bottom: tt.halfSize.height + tt.labelsBelow + kt
          },
          Nt = rt.projectWorldPosToViewport(tt.target),
          Yt = null !== Nt && void 0 !== Nt ? Nt : rt.projectWorldPosToScreenPos(tt.target),
          Dt = (0, Lt.e)({
            x: Yt.x,
            y: Yt.y,
            text: Nt
          }, St, Bt);
        (0, gt.c)(tt.root, Math.round(100 * Dt.x) / 100, Math.round(100 * Dt.y) / 100)
      }
      yk(tt, rt) {
        if (null === rt) return void(null !== tt.metres && (tt.metres = null, tt.distance.textContent = ""));
        const Bt = Date.now();
        (null === tt.metres || (0, kt.b)(rt, tt.metres, tt.metresShownAt)) && (tt.metres = Math.round(rt), tt.metresShownAt = Bt, tt.distance.textContent = (0, St.w)(Nt.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(tt.metres)
        }))
      }
      mount(tt) {
        const rt = {
            root: tt,
            distance: tt.querySelector(`.${this.classes.distance}`),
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
          Bt = tt.querySelector(`.${this.classes.labels}`),
          kt = new ResizeObserver((() => {
            rt.halfSize = {
              width: Math.max(tt.offsetWidth, Bt.offsetWidth) / 2,
              height: tt.offsetHeight / 2
            }, rt.labelsBelow = Bt.offsetTop + Bt.offsetHeight - tt.offsetHeight, this.place(rt)
          }));
        return kt.observe(tt, {
          box: "border-box"
        }), kt.observe(Bt, {
          box: "border-box"
        }), rt.stopObserving = () => {
          kt.disconnect()
        }, rt
      }
    }
  },
  65570: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => dr
    });
    const kt = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var St = Bt(69),
      Nt = Bt(4453),
      gt = Bt(65573),
      Lt = Bt(9991),
      Yt = Bt(42466),
      Dt = Bt(2320),
      dt = Bt(19);
    const xt = {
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
    const nt = 32;

    function Ut(tt, rt, Bt, kt) {
      return {
        tag: "line",
        attrs: {
          x1: tt,
          y1: rt,
          x2: Bt,
          y2: kt,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Mt(tt) {
      return {
        tag: "circle",
        attrs: {
          cx: nt,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt,
          r: tt,
          class: "Fill"
        }
      }
    }

    function it(tt, rt) {
      return {
        tag: "path",
        attrs: {
          d: tt,
          "stroke-width": rt
        }
      }
    }

    function Wt(tt, rt, Bt) {
      return {
        tag: "circle",
        attrs: {
          cx: nt,
          cy: nt,
          r: tt,
          "stroke-width": rt,
          class: Bt
        }
      }
    }

    function ft(tt, rt, Bt) {
      return {
        tag: "text",
        attrs: {
          x: tt,
          y: rt,
          class: "Fill Label"
        },
        text: Bt
      }
    }
    const Kt = {
      pistol: tt => [Ut(nt, nt - tt - 5, nt, nt - tt), Ut(nt - tt - 5, nt, nt - tt, nt), Ut(nt + tt, nt, nt + tt + 5, nt), Mt(1.4)],
      rifle: tt => [Ut(nt, nt - tt - 8, nt, nt - tt), Ut(nt, nt + tt, nt, nt + tt + 8), Ut(nt - tt - 8, nt, nt - tt, nt), Ut(nt + tt, nt, nt + tt + 8, nt), Mt(1)],
      smg: tt => {
        const rt = Math.PI / 2,
          Bt = [];
        for (let gt = 0; gt < 4; gt++) Bt.push((St = gt * rt + .35, Nt = (gt + 1) * rt - .35, it(`M${nt+(kt=6+tt)*Math.cos(St)} ${nt+kt*Math.sin(St)} A${kt} ${kt} 0 0 1 ${nt+kt*Math.cos(Nt)} ${nt+kt*Math.sin(Nt)}`, 2)));
        var kt, St, Nt;
        return [...Bt, Mt(1.4)]
      },
      shotgun: tt => [Wt(tt, 3, "Ring Outline"), Wt(tt, 1.5, "Ring")],
      marksman: tt => [it(`M${26-tt/2} ${39+tt/2} L32 33 L${38+tt/2} ${39+tt/2}`, 2), Ut(14 - tt, nt, 24 - tt, nt, 1.5), Ut(40 + tt, nt, 50 + tt, nt, 1.5), Ut(14 - tt, 30, 14 - tt, 34, 1.5), Ut(50 + tt, 30, 50 + tt, 34, 1.5)],
      machineGun: tt => {
        const rt = 10 + tt,
          Bt = [];
        for (const [kt, St] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Bt.push(it(`M${nt+kt*rt} ${nt+St*(rt-5)} L${nt+kt*rt} ${nt+St*rt} L${nt+kt*(rt-5)} ${nt+St*rt}`, 2));
        return [...Bt, Ut(nt, 28, nt, 36, 1.5), Ut(28, nt, 36, nt, 1.5)]
      },
      launcher: () => [Ut(14, 30, 50, 30, 1.5), Ut(nt, 24, nt, 52, 1.5), Ut(28, 38, 36, 38, 1.5), Ut(29, 44, 35, 44, 1.5), Ut(30, 50, 34, 50, 1.5), ft(38, 40, "100"), ft(37, 46, "200"), Mt(1.4, 30)],
      melee: () => [it("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Mt(1.2)],
      throwable: () => [Mt(1.6)]
    };

    function Zt(tt) {
      let {
        tag: rt,
        attrs: Bt,
        text: kt
      } = tt, St = `<${rt}`;
      for (const [Nt, gt] of Object.entries(Bt)) St += ` ${Nt}="${gt}"`;
      return void 0 === kt ? `${St}/>` : `${St}>${kt}</${rt}>`
    }
    class Xt {
      constructor(tt, rt) {
        this.api = tt, this.localPlayerId = rt, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = tt => {
          this.element = tt, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, tt && !this.enabled && (tt.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Dt.getRemInPx)()))
        }, this.tokens = [dt.g.subscribe("aimingOverlay", (tt => {
          this.sniperOverlay = "sniper" === tt
        })), dt.g.subscribe("mouseState", (tt => {
          let {
            isDown: rt
          } = tt;
          this.mouseDown = rt
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      Wy(tt) {
        tt !== this.enabled && (this.enabled = tt, this.drawnVisible = null, tt || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(tt, rt) {
        var Bt, kt;
        if (!this.enabled) return;
        const {
          api: St
        } = this, Nt = St.isAlive(this.localPlayerId) && null !== (Bt = null === (kt = St.gJ(this.localPlayerId)) || void 0 === kt ? void 0 : kt.name) && void 0 !== Bt ? Bt : null, gt = (Lt = Nt) && xt[Lt] || null;
        var Lt;
        if (this.setOwnsCrosshair(null !== gt), !this.element) return;
        const Yt = St.getHeldGunInaccuracy(),
          Dt = null !== Yt,
          dt = null !== gt && !this.sniperOverlay && St.isCrosshairShown();
        if (dt !== this.drawnVisible && (this.drawnVisible = dt, this.element.style.display = dt ? "block" : "none"), !dt) return;
        const nt = Dt ? function(tt) {
            return "launcher" === tt || "melee" === tt || "throwable" === tt ? "none" : "shotgun" === tt ? "cone" : "offset"
          }(gt) : "none",
          Ut = null !== Yt && void 0 !== Yt ? Yt : 0;
        "cone" === nt ? this.drawCone(gt, this.coneRadiusVh(Ut, rt) * this.gapPerVh, tt) : (this.coneDrawn = !1, this.draw(gt, "none" === nt ? 2 : this.offsetGap(Ut)));
        const Mt = !Dt && this.mouseDown;
        Mt !== this.drawnPressed && (this.drawnPressed = Mt, this.element.classList.toggle("Pressed", Mt))
      }
      dispose() {
        for (const tt of this.tokens) dt.g.unsubscribe(tt);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(tt, rt) {
        var Bt, kt;
        tt !== this.drawnFamily ? (this.drawnFamily = tt, this.drawnGap = rt, this.element.innerHTML = function(tt, rt) {
          return `<svg viewBox="0 0 64 64">${Kt[tt](rt).map(Zt).join("")}</svg>`
        }(tt, rt), this.shapes = Array.from(null !== (Bt = null === (kt = this.element.firstElementChild) || void 0 === kt ? void 0 : kt.children) && void 0 !== Bt ? Bt : [])) : rt !== this.drawnGap && (this.drawnGap = rt, function(tt, rt, Bt) {
          const kt = Kt[rt](Bt);
          for (let St = 0; St < kt.length; St++)
            for (const [rt, Bt] of Object.entries(kt[St].attrs)) {
              const kt = String(Bt);
              tt[St].getAttribute(rt) !== kt && tt[St].setAttribute(rt, kt)
            }
        }(this.shapes, tt, rt))
      }
      drawCone(tt, rt, Bt) {
        tt === this.drawnFamily && this.coneDrawn ? this.shownRadius += (rt - this.shownRadius) * (1 - Math.exp(-Bt / 80)) : this.shownRadius = rt, this.coneDrawn = !0, this.draw(tt, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(tt, rt) {
        if (!(rt > 0)) return 1;
        const Bt = tt * Lt.c / 2;
        return Math.max(50 * Math.tan(Bt) / rt, 1)
      }
      offsetGap(tt) {
        const rt = 2 + ((0, Yt.e)(tt) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * rt) / 2)
      }
      setOwnsCrosshair(tt) {
        tt !== this.ownsCrosshair && (this.ownsCrosshair = tt, document.body.classList.toggle("FrontlineCustomCrosshair", tt))
      }
    }
    var Qt = Bt(1313),
      wt = Bt.n(Qt),
      ht = Bt(42447),
      Ot = Bt(6755),
      jt = Bt(1452),
      Pt = Bt(1895),
      ct = Bt(42459),
      bt = Bt(65577),
      mt = Bt(65263);
    const yt = "frontlineHudChanged",
      Ft = "frontlineScoreboardChanged";
    class pt {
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
      rn(tt) {
        this.wire = tt, dt.g.Fx(yt, tt, !0)
      }
      receiveScoreboard(tt) {
        const rt = "scoreboard" === tt[0] ? (0, mt.c)(tt[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: tt,
          endsAt: rt
        }, dt.g.Fx(Ft, this.scoreboard, !0)
      }
    }
    var st = Bt(1338);
    const Ct = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Vt(tt) {
      let {
        className: rt,
        point: Bt
      } = tt;
      const [kt, St, Nt, gt, Lt, Yt] = Bt;
      return (0, st.jsxs)("div", {
        className: wt()(rt, `Owner-${St||"None"}`, `Leader-${gt||"None"}`, {
          Contested: Lt,
          Here: Yt
        }),
        children: [(0, st.jsx)("span", {
          className: "FrontlinePointLetter",
          children: kt
        }), (0, st.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Nt}%`
          }
        })]
      })
    }
    const Tt = (0, St.memo)((function(tt) {
        let {
          points: rt,
          markers: Bt
        } = tt;
        const {
          t: kt
        } = (0, jt.B)();
        return rt ? (0, st.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: rt.map((tt => {
            const [rt, , , , , , , St] = tt;
            return (0, st.jsxs)("div", {
              ref: Bt.points.bindMarker(rt),
              className: "FrontlinePointMarker",
              children: [(0, st.jsx)(Vt, {
                className: "FrontlinePointMarkerTile",
                point: tt
              }), (0, st.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [St && (0, st.jsx)("span", {
                  className: wt()("FrontlinePointMarkerHomeTurf", `Team-${St}`),
                  children: kt("frontlineHud:homeTurf", {
                    team: kt(Ct[St])
                  })
                }), (0, st.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, rt)
          }))
        }) : null
      })),
      ut = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Jt = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function At(tt) {
      let {
        hud: rt,
        crosshair: Bt,
        damage: kt,
        markers: St
      } = tt;
      const Nt = (0, Pt.g)(yt, rt.getWire()),
        gt = (0, Pt.g)(Ft, rt.getScoreboard());
      return (0, st.jsxs)(st.Fragment, {
        children: [(0, st.jsx)(bt.d, {
          controller: kt
        }), (0, st.jsx)(Tt, {
          points: "scoreboard" === gt.wire[0] ? gt.wire[6] : null,
          markers: St
        }), (0, st.jsx)(zt, {
          view: gt
        }), (0, st.jsx)("div", {
          className: "FrontlineReticle",
          ref: Bt.bindElement
        }), (0, st.jsx)(ht.i, {
          children: (0, st.jsx)(qt, {
            wire: Nt
          })
        })]
      })
    }
    const qt = (0, St.memo)((function(tt) {
        let {
          wire: rt
        } = tt;
        const {
          t: Bt
        } = (0, jt.B)();
        if ("capture" === rt[0]) {
          const [, tt, kt, St, Nt, gt, Lt] = rt, Yt = Math.round(St / 100 * 24);
          return (0, st.jsxs)("div", {
            className: wt()("FrontlinePlate", `Status-${kt}`, `Leader-${Nt||"None"}`),
            children: [(0, st.jsx)(Ht, {}), (0, st.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, st.jsx)("span", {
                className: "FrontlineObjective",
                children: tt
              }), (0, st.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, st.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Bt("frontlineHud:objective", {
                    point: tt,
                    friendly: gt,
                    enemy: Lt
                  })
                }), (0, st.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Bt(ut[kt])
                })]
              }), (0, st.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(St).padStart(3, "0"), (0, st.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, st.jsx)(ot, {
              segments: 24,
              lit: Yt
            })]
          })
        }
        if ("alert" === rt[0]) {
          const [, tt, kt, St] = rt;
          return (0, st.jsxs)("div", {
            className: wt()("FrontlinePlate", "FrontlineAlert", `Tone-${St}`),
            children: [(0, st.jsx)(Ht, {}), (0, st.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Bt(Jt[tt])
            }), (0, st.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: kt
            })]
          })
        }
        return null
      })),
      zt = (0, St.memo)((function(tt) {
        let {
          view: rt
        } = tt;
        const {
          t: Bt
        } = (0, jt.B)(), kt = (0, St.useRef)(null), Nt = function(tt, rt) {
          const [Bt, kt] = (0, St.useState)(!1);
          return (0, St.useLayoutEffect)((() => {
            const rt = tt.current;
            if (!rt) return;
            const Bt = document.querySelector(Ot.t),
              St = document.querySelector(`.${Ot.x}`),
              Nt = () => {
                var tt;
                const Nt = rt.querySelector(".FrontlineTeamTrack"),
                  gt = (0, Dt.getRemInPx)(),
                  Lt = rt.getBoundingClientRect().width - 2 * (null !== (tt = null === Nt || void 0 === Nt ? void 0 : Nt.getBoundingClientRect().width) && void 0 !== tt ? tt : 0),
                  Yt = window.innerWidth / 2,
                  dt = Bt ? Bt.getBoundingClientRect().right : 0,
                  xt = St ? St.getBoundingClientRect().left : window.innerWidth,
                  nt = Math.min(Yt - dt, xt - Yt) - Ot.m - Lt / 2,
                  Ut = nt < 6 * gt,
                  Mt = Ut ? (window.innerWidth - Lt) / 2 - Ot.m : nt;
                rt.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Mt,14*gt)))}px`), kt(Ut)
              };
            Nt();
            const gt = new ResizeObserver(Nt);
            for (const tt of [rt, Bt, St]) tt && gt.observe(tt);
            return window.addEventListener("resize", Nt), () => {
              gt.disconnect(), window.removeEventListener("resize", Nt)
            }
          }), [tt, rt]), Bt
        }(kt, "scoreboard" === rt.wire[0]);
        if ("scoreboard" !== rt.wire[0]) return null;
        const [, gt, Lt, Yt, dt, , xt] = rt.wire, nt = "Red" === gt ? "Blue" : "Red";
        return (0, st.jsxs)("div", {
          className: wt()("FrontlineScoreboardContainer", {
            Below: Nt
          }),
          children: [(0, st.jsxs)("div", {
            ref: kt,
            className: "FrontlineScoreboard",
            children: [(0, st.jsx)(Ht, {}), (0, st.jsx)(lt, {
              team: gt,
              tickets: Lt,
              goal: dt,
              side: "Friendly"
            }), (0, st.jsx)("div", {
              className: "FrontlinePoints",
              children: xt.map((tt => (0, st.jsx)(Vt, {
                className: "FrontlinePoint",
                point: tt
              }, tt[0])))
            }), (0, st.jsx)(lt, {
              team: nt,
              tickets: Yt,
              goal: dt,
              side: "Enemy"
            })]
          }), (0, st.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, st.jsx)(et, {
              endsAt: rt.endsAt
            }), (0, st.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Bt("frontlineHud:ticketGoal", {
                goal: dt
              })
            })]
          })]
        })
      }));

    function lt(tt) {
      let {
        team: rt,
        tickets: Bt,
        goal: kt,
        side: St
      } = tt;
      const {
        t: Nt
      } = (0, jt.B)(), gt = String(Bt).padStart(3, "0"), Lt = gt.search(/[1-9]/), Yt = -1 === Lt ? gt : gt.slice(0, Lt), Dt = Math.min(20, Math.floor(Bt / kt * 20));
      return (0, st.jsxs)("div", {
        className: wt()("FrontlineTeamScore", St, `Team-${rt}`),
        children: [(0, st.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, st.jsx)("span", {
            className: "Lead",
            children: Yt
          }), -1 !== Lt && gt.slice(Lt)]
        }), (0, st.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, st.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Nt(Ct[rt])
          }), (0, st.jsx)(ot, {
            segments: 20,
            lit: Dt
          })]
        })]
      })
    }

    function ot(tt) {
      let {
        segments: rt,
        lit: Bt
      } = tt;
      return (0, st.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: rt
        }, ((tt, rt) => (0, st.jsx)("i", {
          className: wt()({
            Lit: rt < Bt
          })
        }, rt)))
      })
    }

    function et(tt) {
      let {
        endsAt: rt
      } = tt;
      const Bt = (0, ct.j)(rt);
      return (0, st.jsx)("div", {
        className: wt()("FrontlineClock", {
          Urgent: Bt <= 60
        }),
        children: (0, ct.e)(Bt)
      })
    }

    function Ht() {
      return (0, st.jsxs)(st.Fragment, {
        children: [(0, st.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, st.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var vt = Bt(65580);
    class It {
      constructor(tt) {
        this.hud = tt, this.points = new vt.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(tt, rt) {
        this.points.setRender(tt);
        const Bt = this.hud.getScoreboard().wire;
        if ("scoreboard" === Bt[0] && this.points.hasMarkers())
          for (const [kt, , , , , , St] of Bt[6]) St && this.points.update(kt, St[0], St[1] + 2.5, St[2], rt)
      }
    }
    var Gt = Bt(9760),
      Rt = Bt(4694);
    const Et = "frontlineRoundEndChanged";
    class tr {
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
      rn(tt) {
        const rt = "roundEnd" === tt[0] ? performance.now() + tt[5] : 0;
        this.view = {
          wire: tt,
          key: this.view.key + 1,
          endsAt: rt
        }, dt.g.Fx(Et, this.view, !0)
      }
    }
    var rr = Bt(3912);
    const Br = (0, St.lazy)((() => (0, Rt.c)(Promise.all([Bt.e(322), Bt.e(290)]).then((() => Bt(67901))), (tt => tt.FrontlineMvpLineup)))),
      kr = [4800, 4e3, 3200],
      Sr = [1, 0, 2],
      Nr = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      gr = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Lr(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, Pt.g)(Et, rt.getView()),
        kt = (0, ct.h)(Bt.endsAt);
      return "roundEnd" !== Bt.wire[0] || 1e3 * kt < -2e3 ? null : (0, st.jsx)(Yr, {
        wire: Bt.wire,
        secondsLeft: Math.max(0, Math.ceil(kt))
      }, Bt.key)
    }
    const Yr = (0, St.memo)((function(tt) {
      let {
        wire: rt,
        secondsLeft: Bt
      } = tt;
      const {
        t: Nt
      } = (0, jt.B)();
      (0, St.useEffect)((() => (0, rr.h)()), []);
      const [, gt, Lt, Yt, Dt, , dt, xt] = rt, nt = (0, St.useMemo)((() => Sr.filter((tt => tt < xt.length))), [xt]), Ut = (0, St.useMemo)((() => nt.map((tt => {
        const [, , , , , rt, Bt] = xt[tt];
        return {
          cosmetics: kt.map(((tt, Bt) => [tt, rt[Bt]])),
          size: 0 === tt ? 1.15 : .85,
          heldGun: {
            name: Bt,
            aimed: 0 === tt
          },
          showAfterMs: kr[tt]
        }
      }))), [xt, nt]);
      return (0, st.jsxs)("div", {
        className: wt()("FrontlineRoundEnd", `Result-${gt}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, st.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, st.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, st.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, st.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, st.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Mt = Nt(Nr[gt]), /\p{Script=Arabic}/u.test(Mt) ? [Mt] : (0, Gt.c)(Mt)).map(((tt, rt) => (0, st.jsx)("span", {
              style: {
                "--letter": rt
              },
              children: tt
            }, rt)))]
          }), (0, st.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Lt && "victory" === gt && (0, st.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Nt("frontlineRoundEnd:comeback")
            }), (0, st.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, st.jsx)("b", {
                className: "Friendly",
                children: Yt
              }), " \u2013 ", (0, st.jsx)("b", {
                className: "Enemy",
                children: Dt
              })]
            })]
          })]
        }), nt.length > 0 && (0, st.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": nt.length
          },
          children: [(0, st.jsx)(St.Suspense, {
            fallback: null,
            children: (0, st.jsx)(Br, {
              className: "FrontlineRoundEndLineup",
              players: Ut
            })
          }), nt.map((tt => (0, st.jsx)(Dr, {
            mvp: xt[tt],
            place: tt
          }, tt)))]
        }), (0, st.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Nt("frontlineRoundEnd:nextFront", {
            map: dt,
            seconds: String(Bt)
          })
        })]
      });
      var Mt
    }));

    function Dr(tt) {
      let {
        mvp: rt,
        place: Bt
      } = tt;
      const {
        t: kt
      } = (0, jt.B)(), [St, Nt, gt, Lt, Yt] = rt, [Dt, dt] = kt(function(tt, rt) {
        return 1 === rt && "damage" !== tt ? `frontlineRoundEnd:${tt}One` : `frontlineRoundEnd:${tt}`
      }(gt, Lt), {
        name: "\0",
        count: Lt.toLocaleString()
      }).split("\0");
      return (0, st.jsxs)("div", {
        className: wt()("FrontlineMvpCard", `Place-${Bt+1}`, `Team-${Nt}`),
        style: {
          "--revealMs": `${kr[Bt]}ms`
        },
        children: [(0, st.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, st.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, st.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: kt(gr[Bt])
        }), (0, st.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Dt, (0, st.jsx)("span", {
            className: "FrontlineMvpName",
            children: St
          }), dt]
        }), (0, st.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Yt
        })]
      })
    }
    const dr = function(tt, rt, Bt, kt) {
      let {
        localPlayerId: Lt
      } = kt;
      const Yt = new pt,
        Dt = new tr;
      let dt = null,
        xt = null,
        nt = null,
        Ut = null,
        Mt = null,
        it = [!1, !1];
      const Wt = () => {
        var tt, rt;
        const [Bt, kt] = it;
        null === (tt = xt) || void 0 === tt || tt.Wy(!Bt), null === (rt = nt) || void 0 === rt || rt.Wy(!kt)
      };
      return {
        onCreate: tt => {
          dt = tt, xt = new Xt(tt, Lt), nt = new gt.d(tt, Lt), Ut = new It(Yt), Wt(), Mt = (0, Nt.R)((0, St.createElement)(St.Fragment, null, (0, St.createElement)(At, {
            hud: Yt,
            crosshair: xt,
            damage: nt,
            markers: Ut
          }), (0, St.createElement)(Lr, {
            controller: Dt
          })))
        },
        onClose: () => {
          var tt, rt, Bt, kt;
          null === (tt = Mt) || void 0 === tt || tt(), null === (rt = xt) || void 0 === rt || rt.dispose(), xt = null, null === (Bt = nt) || void 0 === Bt || Bt.dispose(), nt = null, null === (kt = Ut) || void 0 === kt || kt.points.dispose(), Ut = null, dt = null
        },
        onAfterRender: (tt, rt) => {
          var Bt, kt, St, Nt, gt;
          null === (Bt = xt) || void 0 === Bt || Bt.frame(tt, rt.tanHalfFovY), null === (kt = nt) || void 0 === kt || kt.frame(rt.cameraHeading), null === (St = Ut) || void 0 === St || St.frame(rt, null !== (Nt = null === (gt = dt) || void 0 === gt ? void 0 : gt.getPositionView(Lt)) && void 0 !== Nt ? Nt : null)
        },
        onReceivedMessageFromServer: (tt, rt) => {
          "frontlineHud" === tt ? Yt.rn(rt) : "frontlineScoreboard" === tt ? Yt.receiveScoreboard(rt) : "frontlineRoundEnd" === tt ? Dt.rn(rt) : "frontlinePrefs" === tt && (it = rt, Wt())
        }
      }
    }
  },
  65577: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    var kt = Bt(69),
      St = Bt(1338);
    const Nt = (0, kt.memo)((function(tt) {
      let {
        controller: rt
      } = tt;
      return (0, St.jsxs)("div", {
        className: "DamageFeedback",
        ref: rt.bindElement,
        children: [(0, St.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, St.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, St.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65573: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt
    });
    var kt = Bt(4429),
      St = Bt(19);
    const Nt = "DamageFeedbackArcsShown",
      gt = "DamageFeedbackLowShown",
      Lt = .45,
      Yt = .2;
    class Dt {
      constructor(tt, rt) {
        let {
          arcs: Bt = !0,
          edgeGlow: kt = !0,
          lowHealthShade: Nt = !0,
          enabled: gt = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = tt, this.localPlayerId = rt, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.kB = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = tt => {
          var rt, Bt;
          this.clearHits(), this.root = tt, this.lowLayer = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackLow")) && void 0 !== rt ? rt : null, this.arcLayer = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackArcs")) && void 0 !== Bt ? Bt : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Bt,
          edgeGlow: kt,
          lowHealthShade: Nt
        }, this.enabled = gt, this.token = St.g.subscribe("damagedByOtherPlayer", (tt => {
          let {
            direction: rt,
            rB: Bt
          } = tt;
          this.onHurt(rt, Bt)
        })), this.syncHealth(), this.showBodyClasses()
      }
      Wy(tt) {
        tt !== this.enabled && (this.enabled = tt, this.showBodyClasses(), tt || this.clearHits(), this.showRoot())
      }
      frame(tt) {
        this.syncHealth(), this.cameraHeading = tt;
        for (const rt of this.arcs) this.drawArcAngle(rt)
      }
      dispose() {
        St.g.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Nt, gt)
      }
      showBodyClasses() {
        document.body.classList.toggle(Nt, this.enabled && this.parts.arcs), document.body.classList.toggle(gt, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var tt;
        const rt = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Bt = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.watchingId) && void 0 !== tt ? tt : null;
        Bt !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Bt);
        const St = (0, kt.e)(rt, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Nt = (0, kt.e)(rt, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          gt = (0, kt.e)(rt, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(St, this.readHealth) && Object.is(Nt, this.readShield) && Object.is(gt, this.readMaxHealth)) return;
        if (this.readHealth = St, this.readShield = Nt, this.readMaxHealth = gt, null === St || void 0 === St || !gt) return this.lastHealthPool = null, this.maxHealth = null, this.kB = 1, this.dead = !1, void this.drawLow();
        const Lt = St + (null !== Nt && void 0 !== Nt ? Nt : 0);
        if (null !== this.lastHealthPool && Lt < this.lastHealthPool) {
          const tt = performance.now(),
            rt = (this.lastHealthPool - Lt) / gt;
          this.lastDrop = tt - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + rt,
            at: this.lastDrop.at
          } : {
            frac: rt,
            at: tt
          }
        }
        this.dead = St <= 0, this.dead && this.clearHits(), this.lastHealthPool = Lt, this.maxHealth = gt, this.kB = St > 0 ? St / gt : 1, this.drawLow()
      }
      onHurt(tt, rt) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Bt = Math.min(1, this.takeDamageFrac(rt) / .3);
        null !== tt && this.parts.arcs && this.showArc(tt, Bt), this.parts.edgeGlow && this.flashEdge(null === tt ? null : tt - this.cameraHeading, .4 + .6 * Bt)
      }
      takeDamageFrac(tt) {
        if (void 0 !== tt && this.maxHealth) return tt / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: rt
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, rt
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const tt = xt((Lt - this.kB) / .25),
          rt = xt((Yt - this.kB) / .15000000000000002),
          Bt = this.kB < Lt;
        this.lowLayer.classList.toggle("Active", Bt), this.lowLayer.classList.toggle("Critical", this.kB < Yt), this.lowLayer.style.opacity = String(Bt ? .55 + .3 * tt + .15 * rt : 0)
      }
      showArc(tt, rt) {
        var Bt, kt;
        if (!this.arcLayer) return;
        let St = this.arcs.find((rt => dt(rt.direction, tt) < .6));
        if (!St) {
          const rt = document.createElement("div");
          rt.className = "DamageFeedbackArc", rt.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(rt), St = {
            element: rt,
            direction: tt,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(St)
        }
        St.direction = tt, this.drawArcAngle(St);
        const Nt = St.fade ? Number(getComputedStyle(St.element).opacity) : 0;
        null === (Bt = St.fade) || void 0 === Bt || Bt.cancel(), null === (kt = St.pop) || void 0 === kt || kt.cancel(), St.element.style.opacity = "1";
        const gt = St.element.animate([{
          opacity: Nt
        }, {
          opacity: 1
        }], 144);
        St.fade = gt, St.pop = St.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * rt
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Lt = St;
        gt.onfinish = () => {
          if (Lt.fade !== gt) return;
          const tt = Lt.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          tt.startTime = gt.startTime, Lt.fade = tt, tt.onfinish = () => {
            Lt.fade === tt && (Lt.element.remove(), nt(this.arcs, Lt))
          }
        }
      }
      drawArcAngle(tt) {
        const rt = tt.direction - this.cameraHeading;
        (null === tt.drawnAngle || Math.abs(rt - tt.drawnAngle) > .005) && (tt.drawnAngle = rt, tt.element.style.rotate = `${rt}rad`)
      }
      flashEdge(tt, rt) {
        var Bt, kt, St;
        if (!this.root) return;
        let Nt = this.flashes.find((rt => null === rt.angle || null === tt ? rt.angle === tt : dt(rt.angle, tt) < .5));
        if (!Nt) {
          const rt = document.createElement("div");
          rt.className = "DamageFeedbackFlash";
          const Bt = rt.appendChild(document.createElement("div"));
          Bt.className = "DamageFeedbackFlashGlow", this.root.insertBefore(rt, this.arcLayer), Nt = {
            element: rt,
            glow: Bt,
            angle: tt,
            level: 0,
            animation: null
          }, this.flashes.push(Nt)
        }
        const gt = null === (Bt = Nt.animation) || void 0 === Bt || null === (kt = Bt.effect) || void 0 === kt ? void 0 : kt.getComputedTiming().progress,
          Lt = null === gt || void 0 === gt ? 0 : Nt.level * (1 - gt);
        Nt.level = Math.min(1, Math.max(rt, Lt + .6 * rt)), Nt.angle = tt;
        const {
          x: Yt,
          y: Dt,
          rx: xt,
          ry: Ut
        } = function(tt, rt) {
          const Bt = window.innerWidth,
            kt = window.innerHeight;
          if (null === tt) return {
            x: Bt / 2,
            y: kt / 2,
            rx: 0,
            ry: 0
          };
          const St = Math.sin(tt),
            Nt = -Math.cos(tt),
            gt = Bt / 2 / Math.max(1e-6, Math.abs(St)),
            Lt = kt / 2 / Math.max(1e-6, Math.abs(Nt)),
            Yt = Math.min(gt, Lt),
            Dt = Math.round(Bt / 2 + St * Yt),
            dt = Math.round(kt / 2 + Nt * Yt),
            xt = kt / 100 * (.85 + .25 * rt),
            nt = gt <= Lt,
            Ut = Math.round((nt ? 30 : 74) * xt),
            Mt = Math.round((nt ? 58 : 26) * xt);
          return {
            x: Dt,
            y: dt,
            rx: Ut,
            ry: Mt
          }
        }(tt, Nt.level), {
          style: Mt
        } = Nt.glow;
        Nt.glow.classList.toggle("Everywhere", null === tt), Mt.setProperty("--glowX", `${Yt}px`), Mt.setProperty("--glowY", `${Dt}px`), Mt.setProperty("--glowRx", `${xt}px`), Mt.setProperty("--glowRy", `${Ut}px`), Nt.element.style.transformOrigin = `${Yt}px ${Dt}px`, null === (St = Nt.animation) || void 0 === St || St.cancel();
        const it = Nt.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Nt.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Nt.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Nt.level
        });
        Nt.animation = it;
        const Wt = Nt;
        it.onfinish = () => {
          Wt.animation === it && (Wt.element.remove(), nt(this.flashes, Wt))
        }
      }
      clearHits() {
        for (const kt of this.arcs) {
          var tt, rt;
          null === (tt = kt.fade) || void 0 === tt || tt.cancel(), kt.fade = null, null === (rt = kt.pop) || void 0 === rt || rt.cancel(), kt.element.remove()
        }
        this.arcs.length = 0;
        for (const kt of this.flashes) {
          var Bt;
          null === (Bt = kt.animation) || void 0 === Bt || Bt.cancel(), kt.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function dt(tt, rt) {
      return Math.abs(Math.atan2(Math.sin(tt - rt), Math.cos(tt - rt)))
    }

    function xt(tt) {
      return Math.max(0, Math.min(1, tt))
    }

    function nt(tt, rt) {
      const Bt = tt.indexOf(rt); - 1 !== Bt && tt.splice(Bt, 1)
    }
  },
  9760: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    const kt = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function St(tt) {
      return null === kt ? Array.from(tt) : Array.from(kt.segment(tt), (tt => {
        let {
          segment: rt
        } = tt;
        return rt
      }))
    }
  },
  65358: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Nt
    });
    const kt = new WeakMap;

    function St(tt) {
      let rt = kt.get(tt);
      return rt || (rt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, kt.set(tt, rt)), rt
    }

    function Nt(tt, rt) {
      const Bt = St(tt);
      Bt.hidden !== rt && (Bt.hidden = rt, tt.hidden = rt)
    }

    function gt(tt, rt, Bt) {
      const kt = St(tt);
      kt.x === rt && kt.y === Bt || (kt.x = rt, kt.y = Bt, tt.style.translate = `${rt}vw ${Bt}vh`)
    }
  },
  10144: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = {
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
for (const tt in modules) Object.freeze(modules[tt]);