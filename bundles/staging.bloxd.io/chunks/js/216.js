export const id = 216;
export const ids = [216];
export const modules = {
  38813: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE
    });
    var uE = XE(7013),
      OE = XE(7001);

    function pE(EE) {
      let {
        children: mE,
        showing: XE,
        globallyUniqueKey: pE,
        alwaysMountChildren: lE = !1,
        doGameplayStartStopOnShow: UE = !0,
        keepsMovement: DE = !1
      } = EE;
      return (0, OE.c)(!0, XE, pE, DE), (0, uE.e)(UE, XE), XE || lE ? mE : null
    }
  },
  12805: (EE, mE, XE) => {
    XE.d(mE, {
      C: () => HE,
      E: () => hE,
      F: () => jE,
      I: () => AE,
      M: () => iE,
      P: () => ME,
      c: () => bE,
      g: () => yE,
      j: () => LE,
      m: () => JE,
      o: () => TE,
      p: () => CE,
      r: () => DE,
      s: () => qE,
      v: () => IE,
      x: () => cE,
      z: () => eE
    });
    var uE = XE(86),
      OE = XE(4989),
      pE = XE(4396),
      lE = XE(33),
      UE = XE(6663);
    const DE = 8,
      qE = "InGameHeaderContainer",
      CE = "TopLeftStack",
      IE = `.${qE}, .${CE}`,
      cE = "TopRightElements",
      LE = "--InGameHeaderRowsHeight";

    function ME(EE, mE, XE) {
      const uE = new ResizeObserver((() => {
        const uE = `${EE.offsetHeight}px`;
        mE.style.getPropertyValue(XE) !== uE && mE.style.setProperty(XE, uE)
      }));
      return uE.observe(EE), () => {
        uE.disconnect(), mE.style.removeProperty(XE)
      }
    }
    const eE = "TopRightAlerts";

    function AE(EE) {
      const [mE] = (0, OE.b)(), [XE, pE] = (0, uE.useState)(!1);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const mE = document.querySelector(IE),
          XE = document.querySelector(`.${cE}`),
          uE = () => {
            const uE = EE.getBoundingClientRect(),
              OE = mE ? mE.getBoundingClientRect().right : 0,
              lE = XE ? XE.getBoundingClientRect().left : window.innerWidth,
              UE = uE.left < OE + DE,
              qE = uE.right > lE - DE;
            pE(UE || qE)
          };
        uE();
        const OE = new ResizeObserver(uE);
        return OE.observe(EE), mE && OE.observe(mE), XE && OE.observe(XE), () => {
          OE.disconnect()
        }
      }), [EE, mE]), XE
    }
    const PE = `.InGameUi .${qE}, .InGameUi .${CE}`,
      oE = [PE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      JE = `.InGameUi .${cE}`,
      TE = `${JE} .${UE.b}`,
      yE = "cornerPushed",
      bE = 1e3;

    function HE(EE, mE, XE) {
      for (const uE of XE) mE.includes(uE) || EE.observe(uE);
      for (const uE of mE) XE.includes(uE) || EE.unobserve(uE);
      return XE
    }

    function hE(EE, mE) {
      return zE(EE).some((EE => QE(EE, mE)))
    }

    function jE(EE, mE) {
      return zE(EE).some((EE => {
        var XE;
        return EE.getBoundingClientRect().bottom > mE.top && 0 !== (null === (XE = EE.closest(`.${UE.i}-exit`)) || void 0 === XE ? void 0 : XE.getBoundingClientRect().height) && QE(EE, mE)
      }))
    }

    function zE(EE) {
      return Array.from(EE.querySelectorAll(`:scope > .${UE.i} .NotificationToast`))
    }

    function QE(EE, mE) {
      const XE = EE.getBoundingClientRect(),
        uE = new DOMMatrixReadOnly(getComputedStyle(EE).transform).m41;
      return XE.width > 0 && mE.left < XE.right - uE + DE && mE.right > XE.left - uE - DE
    }
    const SE = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function iE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE,
        XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [UE, qE] = (0, uE.useState)(SE), CE = (0, uE.useRef)(null);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const uE = new ResizeObserver((() => {
          ME()
        }));
        uE.observe(EE), mE && mE !== EE && uE.observe(mE);
        let UE = [],
          IE = null;

        function cE(EE, mE, XE) {
          qE((uE => uE.top === EE && uE.bottom === mE && uE.belowToasts === XE ? uE : {
            top: EE,
            bottom: mE,
            belowToasts: XE
          }))
        }

        function LE(EE) {
          var XE, uE;
          const OE = null !== (XE = null === mE || void 0 === mE || null === (uE = mE.offsetParent) || void 0 === uE ? void 0 : uE.getBoundingClientRect().top) && void 0 !== XE ? XE : 0;
          return Math.ceil(EE + DE / 2) - Math.round(OE)
        }

        function ME() {
          var mE;
          const pE = EE.getBoundingClientRect(),
            lE = Math.ceil(pE.bottom),
            qE = function() {
              var EE, mE;
              const XE = oE.map((EE => document.querySelector(EE))).filter((EE => null !== EE));
              IE = OE ? document.querySelector(TE) : null;
              const pE = null === (EE = IE) || void 0 === EE ? void 0 : EE.closest(JE),
                lE = null === (mE = IE) || void 0 === mE ? void 0 : mE.closest(`.${eE}`);
              return UE = HE(uE, UE, IE && pE && lE ? [...XE, IE, pE, lE] : XE), XE
            }(),
            CE = function(EE) {
              if (!IE) return null;
              const mE = IE.getBoundingClientRect();
              return mE.height <= 0 ? null : hE(IE, EE) ? LE(mE.bottom) : null
            }(pE),
            ME = qE.filter((EE => {
              const mE = EE.getBoundingClientRect();
              return mE.width > 0 && mE.height > 0 && pE.left < mE.right + DE && pE.right > mE.left - DE
            }));
          if (0 === ME.length && !XE) return void cE(null, lE, CE);
          const AE = qE.find((EE => EE.matches(PE)));
          cE(LE(Math.max(null !== (mE = null === AE || void 0 === AE ? void 0 : AE.getBoundingClientRect().bottom) && void 0 !== mE ? mE : 0, ...ME.map((EE => EE.getBoundingClientRect().bottom)))), lE, CE)
        }
        CE.current = ME;
        const AE = setInterval(ME, bE);
        ME(), window.addEventListener("resize", ME);
        const yE = (0, lE.q)(pE.d, ME);
        return () => {
          CE.current = null, uE.disconnect(), clearInterval(AE), window.removeEventListener("resize", ME), yE()
        }
      }), [EE, mE, XE, OE]), (0, uE.useLayoutEffect)((() => {
        var EE;
        null === (EE = CE.current) || void 0 === EE || EE.call(CE)
      }), [UE.top, UE.belowToasts]), UE
    }
  },
  64849: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE
    });
    var uE = XE(86),
      OE = XE(1412);
    const pE = (0, uE.memo)((function(EE) {
      let {
        controller: mE
      } = EE;
      return (0, OE.jsxs)("div", {
        className: "DamageFeedback",
        ref: mE.bindElement,
        children: [(0, OE.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, OE.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, OE.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  64840: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE
    });
    var uE = XE(4260),
      OE = XE(33);
    const pE = "DamageFeedbackArcsShown",
      lE = "DamageFeedbackLowShown",
      UE = .45,
      DE = .2;
    class qE {
      constructor(EE, mE) {
        let {
          arcs: XE = !0,
          edgeGlow: uE = !0,
          lowHealthShade: pE = !0,
          enabled: lE = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = EE, this.localPlayerId = mE, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Hp = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = EE => {
          var mE, XE;
          this.clearHits(), this.root = EE, this.lowLayer = null !== (mE = null === EE || void 0 === EE ? void 0 : EE.querySelector(".DamageFeedbackLow")) && void 0 !== mE ? mE : null, this.arcLayer = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.querySelector(".DamageFeedbackArcs")) && void 0 !== XE ? XE : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: XE,
          edgeGlow: uE,
          lowHealthShade: pE
        }, this.enabled = lE, this.token = OE.n.subscribe("damagedByOtherPlayer", (EE => {
          let {
            direction: mE,
            yp: XE
          } = EE;
          this.onHurt(mE, XE)
        })), this.syncHealth(), this.showBodyClasses()
      }
      kR(EE) {
        EE !== this.enabled && (this.enabled = EE, this.showBodyClasses(), EE || this.clearHits(), this.showRoot())
      }
      frame(EE) {
        this.syncHealth(), this.cameraHeading = EE;
        for (const mE of this.arcs) this.drawArcAngle(mE)
      }
      dispose() {
        OE.n.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(pE, lE)
      }
      showBodyClasses() {
        document.body.classList.toggle(pE, this.enabled && this.parts.arcs), document.body.classList.toggle(lE, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var EE;
        const mE = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          XE = null !== (EE = null === mE || void 0 === mE ? void 0 : mE.watchingId) && void 0 !== EE ? EE : null;
        XE !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = XE);
        const OE = (0, uE.e)(mE, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          pE = (0, uE.e)(mE, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          lE = (0, uE.e)(mE, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(OE, this.readHealth) && Object.is(pE, this.readShield) && Object.is(lE, this.readMaxHealth)) return;
        if (this.readHealth = OE, this.readShield = pE, this.readMaxHealth = lE, null === OE || void 0 === OE || !lE) return this.lastHealthPool = null, this.maxHealth = null, this.Hp = 1, this.dead = !1, void this.drawLow();
        const UE = OE + (null !== pE && void 0 !== pE ? pE : 0);
        if (null !== this.lastHealthPool && UE < this.lastHealthPool) {
          const EE = performance.now(),
            mE = (this.lastHealthPool - UE) / lE;
          this.lastDrop = EE - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + mE,
            at: this.lastDrop.at
          } : {
            frac: mE,
            at: EE
          }
        }
        this.dead = OE <= 0, this.dead && this.clearHits(), this.lastHealthPool = UE, this.maxHealth = lE, this.Hp = OE > 0 ? OE / lE : 1, this.drawLow()
      }
      onHurt(EE, mE) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const XE = Math.min(1, this.takeDamageFrac(mE) / .3);
        null !== EE && this.parts.arcs && this.showArc(EE, XE), this.parts.edgeGlow && this.flashEdge(null === EE ? null : EE - this.cameraHeading, .4 + .6 * XE)
      }
      takeDamageFrac(EE) {
        if (void 0 !== EE && this.maxHealth) return EE / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: mE
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, mE
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const EE = IE((UE - this.Hp) / .25),
          mE = IE((DE - this.Hp) / .15000000000000002),
          XE = this.Hp < UE;
        this.lowLayer.classList.toggle("Active", XE), this.lowLayer.classList.toggle("Critical", this.Hp < DE), this.lowLayer.style.opacity = String(XE ? .55 + .3 * EE + .15 * mE : 0)
      }
      showArc(EE, mE) {
        var XE, uE;
        if (!this.arcLayer) return;
        let OE = this.arcs.find((mE => CE(mE.direction, EE) < .6));
        if (!OE) {
          const mE = document.createElement("div");
          mE.className = "DamageFeedbackArc", mE.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(mE), OE = {
            element: mE,
            direction: EE,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(OE)
        }
        OE.direction = EE, this.drawArcAngle(OE);
        const pE = OE.fade ? Number(getComputedStyle(OE.element).opacity) : 0;
        null === (XE = OE.fade) || void 0 === XE || XE.cancel(), null === (uE = OE.pop) || void 0 === uE || uE.cancel(), OE.element.style.opacity = "1";
        const lE = OE.element.animate([{
          opacity: pE
        }, {
          opacity: 1
        }], 144);
        OE.fade = lE, OE.pop = OE.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * mE
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const UE = OE;
        lE.onfinish = () => {
          if (UE.fade !== lE) return;
          const EE = UE.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          EE.startTime = lE.startTime, UE.fade = EE, EE.onfinish = () => {
            UE.fade === EE && (UE.element.remove(), cE(this.arcs, UE))
          }
        }
      }
      drawArcAngle(EE) {
        const mE = EE.direction - this.cameraHeading;
        (null === EE.drawnAngle || Math.abs(mE - EE.drawnAngle) > .005) && (EE.drawnAngle = mE, EE.element.style.rotate = `${mE}rad`)
      }
      flashEdge(EE, mE) {
        var XE, uE, OE;
        if (!this.root) return;
        let pE = this.flashes.find((mE => null === mE.angle || null === EE ? mE.angle === EE : CE(mE.angle, EE) < .5));
        if (!pE) {
          const mE = document.createElement("div");
          mE.className = "DamageFeedbackFlash";
          const XE = mE.appendChild(document.createElement("div"));
          XE.className = "DamageFeedbackFlashGlow", this.root.insertBefore(mE, this.arcLayer), pE = {
            element: mE,
            glow: XE,
            angle: EE,
            level: 0,
            animation: null
          }, this.flashes.push(pE)
        }
        const lE = null === (XE = pE.animation) || void 0 === XE || null === (uE = XE.effect) || void 0 === uE ? void 0 : uE.getComputedTiming().progress,
          UE = null === lE || void 0 === lE ? 0 : pE.level * (1 - lE);
        pE.level = Math.min(1, Math.max(mE, UE + .6 * mE)), pE.angle = EE;
        const {
          x: DE,
          y: qE,
          rx: IE,
          ry: LE
        } = function(EE, mE) {
          const XE = window.innerWidth,
            uE = window.innerHeight;
          if (null === EE) return {
            x: XE / 2,
            y: uE / 2,
            rx: 0,
            ry: 0
          };
          const OE = Math.sin(EE),
            pE = -Math.cos(EE),
            lE = XE / 2 / Math.max(1e-6, Math.abs(OE)),
            UE = uE / 2 / Math.max(1e-6, Math.abs(pE)),
            DE = Math.min(lE, UE),
            qE = Math.round(XE / 2 + OE * DE),
            CE = Math.round(uE / 2 + pE * DE),
            IE = uE / 100 * (.85 + .25 * mE),
            cE = lE <= UE,
            LE = Math.round((cE ? 30 : 74) * IE),
            ME = Math.round((cE ? 58 : 26) * IE);
          return {
            x: qE,
            y: CE,
            rx: LE,
            ry: ME
          }
        }(EE, pE.level), {
          style: ME
        } = pE.glow;
        pE.glow.classList.toggle("Everywhere", null === EE), ME.setProperty("--glowX", `${DE}px`), ME.setProperty("--glowY", `${qE}px`), ME.setProperty("--glowRx", `${IE}px`), ME.setProperty("--glowRy", `${LE}px`), pE.element.style.transformOrigin = `${DE}px ${qE}px`, null === (OE = pE.animation) || void 0 === OE || OE.cancel();
        const eE = pE.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: pE.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * pE.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * pE.level
        });
        pE.animation = eE;
        const AE = pE;
        eE.onfinish = () => {
          AE.animation === eE && (AE.element.remove(), cE(this.flashes, AE))
        }
      }
      clearHits() {
        for (const uE of this.arcs) {
          var EE, mE;
          null === (EE = uE.fade) || void 0 === EE || EE.cancel(), uE.fade = null, null === (mE = uE.pop) || void 0 === mE || mE.cancel(), uE.element.remove()
        }
        this.arcs.length = 0;
        for (const uE of this.flashes) {
          var XE;
          null === (XE = uE.animation) || void 0 === XE || XE.cancel(), uE.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function CE(EE, mE) {
      return Math.abs(Math.atan2(Math.sin(EE - mE), Math.cos(EE - mE)))
    }

    function IE(EE) {
      return Math.max(0, Math.min(1, EE))
    }

    function cE(EE, mE) {
      const XE = EE.indexOf(mE); - 1 !== XE && EE.splice(XE, 1)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);