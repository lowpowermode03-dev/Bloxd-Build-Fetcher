export const id = 33;
export const ids = [33, 68];
export const modules = {
  42380: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      h: () => hI,
      k: () => HI,
      n: () => zI,
      o: () => TI,
      r: () => pI,
      v: () => BI
    });
    var AI = eI(39175),
      XI = eI(4155),
      aI = eI(4162),
      KI = eI(12583),
      SI = eI(1840),
      fI = eI(6488),
      GI = eI(73),
      uI = eI(97),
      yI = eI(1336);

    function TI() {
      var II;
      return (0, SI.m)(XI.g, (0, XI.w)()), (0, yI.jsx)(yI.Fragment, {
        children: null === (II = (0, XI.w)()) || void 0 === II ? void 0 : II.content
      })
    }

    function HI(II) {
      var LI;
      let {
        show: eI
      } = II;
      (0, SI.m)(XI.g, (0, XI.w)());
      const fI = null === (LI = (0, XI.w)()) || void 0 === LI ? void 0 : LI.menu;
      return (0, GI.useEffect)((() => {
        var II;
        eI || (null === fI || void 0 === fI || null === (II = fI.onClose) || void 0 === II || II.call(fI), (0, aI.p)())
      }), [eI, fI]), (0, GI.useEffect)((() => eI ? (0, KI.f)(aI.v, aI.e) : void 0), [eI]), (0, yI.jsx)(AI.e, {
        showing: eI,
        globallyUniqueKey: "clientGameMenu",
        children: null === fI || void 0 === fI ? void 0 : fI.content
      })
    }
    const vI = new Map;

    function cI(II) {
      let LI = vI.get(II);
      return LI || (LI = new fI.b, vI.set(II, LI)), LI
    }

    function JI(II) {
      let {
        placement: LI = "bottom"
      } = II;
      const eI = (0, GI.useRef)(null);
      return (0, GI.useLayoutEffect)((() => cI(LI).claim(eI.current)), [LI]), (0, yI.jsx)("div", {
        ref: eI,
        id: `clientGameHud-${LI}`,
        style: {
          display: "contents"
        }
      })
    }

    function BI(II) {
      return (0, fI.e)(cI(II))
    }

    function hI(II) {
      let {
        children: LI,
        placement: eI = "bottom"
      } = II;
      const AI = BI(eI);
      return AI ? (0, uI.createPortal)(LI, AI) : null
    }
    const pI = new fI.b;

    function zI() {
      const II = (0, fI.e)(pI);
      return (0, yI.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === II ? void 0 : {
          "--top-hud-floor": `${II}px`
        },
        children: (0, yI.jsx)(JI, {
          placement: "topCentre"
        })
      })
    }
  },
  7719: (II, LI, eI) => {
    eI.d(LI, {
      b: () => JI,
      d: () => BI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(1438),
      SI = eI(7723),
      fI = eI(2492),
      GI = eI(4126),
      uI = eI(7726),
      yI = eI(1336);
    const TI = new WeakMap;
    let HI = 0;

    function vI(II) {
      let LI = TI.get(II);
      return void 0 === LI && (LI = HI++, TI.set(II, LI)), LI
    }

    function cI(II) {
      let {
        piece: LI
      } = II;
      return "space" === LI.kind ? (0, yI.jsx)(yI.Fragment, {
        children: LI.text
      }) : (0, yI.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${LI.delayMs}ms`
        },
        children: (0, yI.jsx)(SI.d, {
          text: "icon" === LI.kind ? `[[${LI.icon}]]` : LI.text
        })
      })
    }

    function JI(II) {
      let {
        display: LI
      } = II;
      const {
        selectedLanguage: eI
      } = (0, KI.C)(), AI = (0, aI.useMemo)((() => (0, uI.b)((0, uI.e)(LI).plan.pieces)), [LI, eI.code]);
      return (0, yI.jsxs)("div", {
        className: XI()("Dialogue", {
          DialogueAnimateIn: !1 !== LI.animateIn
        }),
        children: [LI.speakerName && (0, yI.jsx)(fI.b, {
          text: LI.speakerName,
          className: "DialogueSpeaker"
        }), (0, yI.jsx)("p", {
          className: "DialogueLine",
          children: AI.map(((II, LI) => 1 === II.length && "space" === II[0].kind ? II[0].text : (0, yI.jsx)("span", {
            className: "DialogueGlue",
            children: II.map(((II, LI) => (0, yI.jsx)(cI, {
              piece: II
            }, LI)))
          }, LI)))
        })]
      })
    }
    const BI = (0, aI.memo)((function() {
      const II = (0, GI.j)("dialogue");
      return (0, yI.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: II && (0, yI.jsx)(JI, {
          display: II
        }, vI(II))
      })
    }))
  },
  7723: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI
    });
    var AI = eI(73),
      XI = eI(435),
      aI = eI(2706),
      KI = eI(1336);

    function SI(II) {
      let {
        text: LI
      } = II;
      const eI = [];
      let SI = "";
      return (0, XI.Oc)(LI).forEach(((II, LI) => {
        if ("string" === typeof II || !(0, aI.e)(II.icon)) return void(SI += "string" === typeof II ? II : II.icon);
        const XI = Math.max(0, SI.trimEnd().search(/\S{1,12}$/));
        eI.push((0, KI.jsxs)(AI.Fragment, {
          children: [SI.slice(0, XI), (0, KI.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [SI.slice(XI), (0, KI.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": II.icon,
              children: (0, KI.jsx)(aI.b, {
                itemName: II.icon,
                amount: 0
              })
            })]
          })]
        }, LI)), SI = ""
      })), eI.push(SI), (0, KI.jsx)(KI.Fragment, {
        children: eI
      })
    }
  },
  39175: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(6834),
      XI = eI(6826);

    function aI(II) {
      let {
        children: LI,
        showing: eI,
        globallyUniqueKey: aI,
        alwaysMountChildren: KI = !1,
        doGameplayStartStopOnShow: SI = !0,
        keepsMovement: fI = !1
      } = II;
      return (0, XI.d)(!0, eI, aI, fI), (0, AI.c)(SI, eI), eI || KI ? LI : null
    }
  },
  12858: (II, LI, eI) => {
    eI.d(LI, {
      B: () => UI,
      C: () => JI,
      G: () => lI,
      I: () => vI,
      b: () => CI,
      c: () => dI,
      d: () => HI,
      f: () => pI,
      g: () => zI,
      i: () => uI,
      j: () => fI,
      n: () => GI,
      r: () => yI,
      s: () => TI,
      u: () => cI,
      y: () => wI,
      z: () => mI
    });
    var AI = eI(73),
      XI = eI(4910),
      aI = eI(4284),
      KI = eI(29),
      SI = eI(6466);
    const fI = 8,
      GI = "InGameHeaderContainer",
      uI = "TopLeftStack",
      yI = `.${GI}, .${uI}`,
      TI = "TopRightElements",
      HI = "--InGameHeaderRowsHeight";

    function vI(II, LI, eI) {
      const AI = new ResizeObserver((() => {
        const AI = `${II.offsetHeight}px`;
        LI.style.getPropertyValue(eI) !== AI && LI.style.setProperty(eI, AI)
      }));
      return AI.observe(II), () => {
        AI.disconnect(), LI.style.removeProperty(eI)
      }
    }
    const cI = "TopRightAlerts";

    function JI(II) {
      const [LI] = (0, XI.e)(), [eI, aI] = (0, AI.useState)(!1);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const LI = document.querySelector(yI),
          eI = document.querySelector(`.${TI}`),
          AI = () => {
            const AI = II.getBoundingClientRect(),
              XI = LI ? LI.getBoundingClientRect().right : 0,
              KI = eI ? eI.getBoundingClientRect().left : window.innerWidth,
              SI = AI.left < XI + fI,
              GI = AI.right > KI - fI;
            aI(SI || GI)
          };
        AI();
        const XI = new ResizeObserver(AI);
        return XI.observe(II), LI && XI.observe(LI), eI && XI.observe(eI), () => {
          XI.disconnect()
        }
      }), [II, LI]), eI
    }
    const BI = `.InGameUi .${GI}, .InGameUi .${uI}`,
      hI = [BI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      pI = `.InGameUi .${TI}`,
      zI = `${pI} .${SI.d}`,
      dI = "cornerPushed",
      CI = 1e3;

    function wI(II, LI, eI) {
      for (const AI of eI) LI.includes(AI) || II.observe(AI);
      for (const AI of LI) eI.includes(AI) || II.unobserve(AI);
      return eI
    }

    function mI(II, LI) {
      return sI(II).some((II => WI(II, LI)))
    }

    function UI(II, LI) {
      return sI(II).some((II => {
        var eI;
        return II.getBoundingClientRect().bottom > LI.top && 0 !== (null === (eI = II.closest(`.${SI.j}-exit`)) || void 0 === eI ? void 0 : eI.getBoundingClientRect().height) && WI(II, LI)
      }))
    }

    function sI(II) {
      return Array.from(II.querySelectorAll(`:scope > .${SI.j} .NotificationToast`))
    }

    function WI(II, LI) {
      const eI = II.getBoundingClientRect(),
        AI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
      return eI.width > 0 && LI.left < eI.right - AI + fI && LI.right > eI.left - AI - fI
    }
    const FI = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function lI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        XI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [SI, GI] = (0, AI.useState)(FI), uI = (0, AI.useRef)(null);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const AI = new ResizeObserver((() => {
          vI()
        }));
        AI.observe(II), LI && LI !== II && AI.observe(LI);
        let SI = [],
          yI = null;

        function TI(II, LI, eI) {
          GI((AI => AI.top === II && AI.bottom === LI && AI.belowToasts === eI ? AI : {
            top: II,
            bottom: LI,
            belowToasts: eI
          }))
        }

        function HI(II) {
          var eI, AI;
          const XI = null !== (eI = null === LI || void 0 === LI || null === (AI = LI.offsetParent) || void 0 === AI ? void 0 : AI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          return Math.ceil(II + fI / 2) - Math.round(XI)
        }

        function vI() {
          var LI;
          const aI = II.getBoundingClientRect(),
            KI = Math.ceil(aI.bottom),
            GI = function() {
              var II, LI;
              const eI = hI.map((II => document.querySelector(II))).filter((II => null !== II));
              yI = XI ? document.querySelector(zI) : null;
              const aI = null === (II = yI) || void 0 === II ? void 0 : II.closest(pI),
                KI = null === (LI = yI) || void 0 === LI ? void 0 : LI.closest(`.${cI}`);
              return SI = wI(AI, SI, yI && aI && KI ? [...eI, yI, aI, KI] : eI), eI
            }(),
            uI = function(II) {
              if (!yI) return null;
              const LI = yI.getBoundingClientRect();
              return LI.height <= 0 ? null : mI(yI, II) ? HI(LI.bottom) : null
            }(aI),
            vI = GI.filter((II => {
              const LI = II.getBoundingClientRect();
              return LI.width > 0 && LI.height > 0 && aI.left < LI.right + fI && aI.right > LI.left - fI
            }));
          if (0 === vI.length && !eI) return void TI(null, KI, uI);
          const JI = GI.find((II => II.matches(BI)));
          TI(HI(Math.max(null !== (LI = null === JI || void 0 === JI ? void 0 : JI.getBoundingClientRect().bottom) && void 0 !== LI ? LI : 0, ...vI.map((II => II.getBoundingClientRect().bottom)))), KI, uI)
        }
        uI.current = vI;
        const JI = setInterval(vI, CI);
        vI(), window.addEventListener("resize", vI);
        const dI = (0, KI.j)(aI.i, vI);
        return () => {
          uI.current = null, AI.disconnect(), clearInterval(JI), window.removeEventListener("resize", vI), dI()
        }
      }), [II, LI, eI, XI]), (0, AI.useLayoutEffect)((() => {
        var II;
        null === (II = uI.current) || void 0 === II || II.call(uI)
      }), [SI.top, SI.belowToasts]), SI
    }
  },
  12583: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      f: () => XI
    });
    let AI = null;
    const XI = function(II) {
        const LI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AI = LI, () => {
          AI === LI && (AI = null)
        }
      },
      aI = () => {
        var II;
        return null !== (II = AI) && void 0 !== II && II.canCycle() ? AI.cycle : null
      }
  },
  65792: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI
    });
    class AI {
      constructor(II, LI, eI) {
        this.zy = II, this.beforeOpen = LI, this.afterClose = eI, this.open = !1, this.Av = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Av && (this.open = !0, this.beforeOpen(this), this.emit())
        }, this.close = () => {
          this.closePanel(!1)
        }, this.dismiss = () => {
          this.closePanel(!0)
        }
      }
      isOpen() {
        return this.open
      }
      showOrRefresh() {
        this.open ? this.emit() : this.show()
      }
      closePanel(II) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(II)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Av = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Av || (this.snapshot = this.buildSnapshot(), this.zy(this.snapshot))
      }
    }
  },
  65402: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      SkyblockEntityFacing: () => SI,
      needsSkyblockEntityFacing: () => KI
    });
    var AI = eI(719),
      XI = eI(3831),
      aI = eI(54252);

    function KI(II, LI) {
      if (II.metaInfo === AI.b || "Iron Guardian" === II.type || "Gold Guardian" === II.type) return !0;
      if ("Pig" === II.type) return "sitting" === II.pose;
      if ("Person" !== II.meshKind || void 0 === II.meshOpts) return !1;
      let eI = null === LI || void 0 === LI ? void 0 : LI.get(II.meshOpts);
      if (void 0 === eI) {
        var aI, KI;
        const AI = (0, XI.g)(II);
        eI = !1, "pig_napoleon" === (null === AI || void 0 === AI || null === (aI = AI.opts.textures) || void 0 === aI ? void 0 : aI.head) ? eI = !0 : "npc_pig_head" === (null === AI || void 0 === AI || null === (KI = AI.opts.textures) || void 0 === KI ? void 0 : KI.head) && (eI = "sitting" === AI.opts.pose || "sitting"), LI && (LI.size >= 256 && LI.clear(), LI.set(II.meshOpts, eI))
      }
      return "sitting" === eI ? "sitting" === II.pose : eI
    }(0, aI.f)("skyblock", ((II, LI) => {
      LI.setFacingTolerance(KI(II) ? 0 : null)
    }));
    class SI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = II, this.alsoVisit = LI, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = II => {
          var LI;
          const eI = this.api.getEntityInfo(II);
          eI && (KI(eI, this.meshFacingCache) && (this.api.setFacingTolerance(II, 0), this.nextFacing.add(II)), null === (LI = this.alsoVisit) || void 0 === LI || LI.call(this, II, eI))
        }
      }
      gy() {
        const {
          api: II
        } = this, LI = this.nextFacing;
        II.forEachEntity(this.visit);
        for (const eI of this.facing) LI.has(eI) || II.setFacingTolerance(eI, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = LI
      }
      dispose() {
        for (const II of this.facing) this.api.setFacingTolerance(II, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66081: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => MS
    });
    var AI = eI(45216);
    const XI = "island";
    var aI = eI(66067);

    function KI(II, LI, eI) {
      const AI = "local" === LI,
        KI = II.background,
        fI = LI => KI ? (0, aI.d)(LI[0] - II.mapOrigin[0], LI[2] - II.mapOrigin[2], KI.bounds) : [50, 50],
        GI = (II.insideDungeon ? [] : II.landmarks).map((II => {
          var LI, AI;
          return {
            id: II.id,
            name: eI(II.visited && II.nameKey ? null !== (LI = II.mapLabelKey) && void 0 !== LI ? LI : II.nameKey : "skyblockGame:mapUnknown"),
            icon: II.visited && null !== (AI = II.icon) && void 0 !== AI ? AI : "unknown",
            visited: II.visited,
            current: !1,
            position: fI(II.position),
            travelKind: "landmark",
            travelId: II.id
          }
        })),
        uI = II.zones.map((LI => {
          var AI;
          return {
            id: LI.id,
            name: eI(LI.visited && LI.nameKey ? LI.nameKey : "skyblockGame:mapUnknown"),
            icon: LI.visited && null !== (AI = LI.icon) && void 0 !== AI ? AI : "unknown",
            visited: LI.visited,
            current: LI.id === II.zoneId,
            position: LI.position,
            thumbnail: LI.visited ? LI.id : void 0,
            travelKind: "zone",
            travelId: LI.id
          }
        })),
        yI = II.insideDungeon || !KI ? [] : II.portals.map((II => {
          var LI;
          return {
            id: II.id,
            name: eI(null !== (LI = II.nameKey) && void 0 !== LI ? LI : "skyblockGame:mapUnknown"),
            icon: II.visited ? "dungeons" === II.destination ? "portal_orange" : "portal" : "unknown",
            visited: II.visited,
            current: !1,
            position: fI(II.position),
            colour: II.colour,
            travelKind: "zone",
            travelId: II.destination
          }
        })),
        TI = AI ? GI : uI,
        HI = TI.filter((II => II.visited)).length,
        vI = KI ? (KI.bounds.mapMaxX - KI.bounds.mapMinX) / (KI.bounds.mapMaxZ - KI.bounds.mapMinZ) : 2,
        cI = KI ? JSON.stringify([KI.bounds, II.mapOrigin]) : "";
      return {
        local: AI,
        points: TI,
        portals: AI ? yI : [],
        progress: TI.length ? eI("skyblockGame:mapDiscovered", {
          current: String(HI),
          total: String(TI.length)
        }) : null,
        percent: TI.length ? 100 * HI / TI.length : 0,
        canTravel: [...TI, ...AI ? yI : []].some((II => II.visited && !II.current)),
        noLandmarks: AI && !II.insideDungeon && 0 === GI.length,
        background: KI ? {
          imageKey: KI.imageKey,
          fallbackImageKey: II.zoneId,
          geometryKey: cI,
          label: eI(KI.labelKey),
          colour: KI.backgroundColour,
          ratio: vI
        } : null,
        connections: SI(II.zones),
        minimap: KI ? {
          imageKey: KI.imageKey,
          fallbackImageKey: II.zoneId,
          geometryKey: cI,
          label: eI(KI.labelKey),
          colour: KI.backgroundColour,
          caption: eI(II.zoneId === XI ? "skyblockGame:zoneIsland" : KI.labelKey),
          width: (KI.bounds.mapMaxX - KI.bounds.mapMinX) / KI.minimapSpan * 100 + "%",
          height: (KI.bounds.mapMaxZ - KI.bounds.mapMinZ) / KI.minimapSpan * 100 + "%",
          markers: [...GI, ...yI]
        } : null
      }
    }

    function SI(II) {
      const LI = new Set;
      return II.flatMap((eI => eI.connections.flatMap((AI => {
        const XI = II.find((II => II.id === AI)),
          aI = [eI.id, AI].sort().join("|");
        return !XI || LI.has(aI) ? [] : (LI.add(aI), [{
          id: `${eI.id}-${AI}`,
          start: eI.position,
          end: XI.position,
          explored: eI.visited && XI.visited
        }])
      }))))
    }
    var fI = eI(65792);
    class GI extends fI.c {}
    const uI = "skyblockMapView";
    class yI extends GI {
      constructor(II, LI, eI) {
        let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          KI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(II, XI, aI), this.requestTravel = LI, this.translate = eI, this.now = KI, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = II => {
          this.tab = II, this.feedbackKey = "", this.emit()
        }, this.travel = (II, LI) => {
          if (!this.map || this.pending || this.Av) return;
          const eI = ("zone" === II ? this.map.zones : this.map.landmarks).find((II => II.id === LI));
          if (eI) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in eI && !eI.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (eI.visited)
              if ("zone" === II && LI === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const eI = ++this.nextRequestId;
                this.pending = {
                  requestId: eI,
                  expiresAt: this.now() + AI.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: II,
                  mapTravelTargetId: LI,
                  mapTravelRequestId: eI
                })
              }
            else this.feedbackKey = "skyblockGame:mapVisitFirst";
            this.emit()
          }
        }
      }
      getEntities() {
        return this.entities
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      Ry(II) {
        var LI;
        if (!this.Av)
          if ("entities" !== II.kind)
            if ("open" !== II.kind) {
              var eI, AI;
              if ("snapshot" === II.kind)(null === (eI = II.snapshot) || void 0 === eI ? void 0 : eI.zoneId) !== (null === (AI = this.map) || void 0 === AI ? void 0 : AI.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = II.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === II.kind) {
                var XI;
                II.requestId === (null === (XI = this.pending) || void 0 === XI ? void 0 : XI.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (II.requestId === (null === (LI = this.pending) || void 0 === LI ? void 0 : LI.requestId)) {
                var aI;
                this.pending = null, this.feedbackKey = null !== (aI = II.errorKey) && void 0 !== aI ? aI : "", null === II.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = II.entities
      }
      gy() {
        this.pending && this.now() >= this.pending.expiresAt && (this.pending = null, this.feedbackKey = "skyblockGame:mapTravelTimeout", this.emit())
      }
      dispose() {
        this.map = null, this.pending = null, super.dispose()
      }
      isEnabled() {
        return null !== this.map
      }
      buildSnapshot() {
        return {
          presentation: this.map ? KI(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var TI = eI(441);
    const HI = 67.5 * Math.PI / 180;

    function vI(II, LI) {
      const eI = Math.abs(II);
      if (eI > HI || LI.trackHalfWidth <= 0) return null;
      const AI = LI.trackHalfWidth,
        XI = LI.screenHalfWidth / (LI.tanHalfFovX * Math.max(.5, Math.cos(LI.pitch))),
        aI = Math.min(Math.atan(.6 * AI / XI), .75 * HI),
        KI = XI * Math.tan(aI);
      let SI;
      if (eI <= aI) SI = XI * Math.tan(eI);
      else {
        const II = HI - aI,
          LI = Math.max(0, XI * II / (Math.cos(aI) ** 2 * (AI - KI)) - 1),
          fI = (eI - aI) / II;
        SI = KI + (AI - KI) * (1 + LI) * fI / (1 + LI * fI)
      }
      return 50 + Math.sign(II) * SI * 50 / AI
    }
    class cI {
      constructor(II, LI) {
        this.map = II, this.visited = LI, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = LI ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const II = this.map.getSnapshot().map;
        return !II || II.insideDungeon ? [] : II.landmarks.filter((II => II.visited === this.visited)).map((II => {
          var LI, eI;
          return {
            id: `landmark:${II.id}`,
            position: II.position,
            icon: null !== (LI = II.icon) && void 0 !== LI ? LI : "unknown",
            nameKey: null !== (eI = II.nameKey) && void 0 !== eI ? eI : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class JI {
      constructor(II, LI, eI, AI) {
        this.map = II, this.kind = LI, this.position = eI, this.alive = AI, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = LI, this.range = "enemy" === LI ? 48 : 64, this.limit = 12
      }
      uC(II) {
        if ("enemy" !== this.kind || this.alive(II.pa)) return this.position(II.pa)
      }
      getPoints() {
        const II = [];
        for (const AI of this.map.getEntities()) {
          if (AI.kind !== this.kind || "enemy" === this.kind && !this.alive(AI.compassEntityId)) continue;
          const XI = this.position(AI.compassEntityId);
          var LI, eI;
          if (XI) II.push({
            id: `${this.kind}:${AI.compassEntityId}`,
            pa: AI.compassEntityId,
            kind: this.kind,
            icon: null !== (LI = AI.icon) && void 0 !== LI ? LI : AI.npcSkin ? `npc_${AI.npcSkin}` : this.kind,
            displayName: AI.displayName,
            position: XI,
            nameKey: null !== (eI = AI.nameKey) && void 0 !== eI ? eI : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return II
      }
    }
    class BI {
      constructor(II) {
        this.map = II, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const II = this.map.getSnapshot().map;
        return !II || II.insideDungeon ? [] : II.portals.map((II => {
          var LI;
          return {
            id: "portal:" + II.id,
            kind: "portal",
            position: II.position,
            nameKey: null !== (LI = II.nameKey) && void 0 !== LI ? LI : "skyblockGame:compassUnvisitedZone",
            icon: II.visited ? "dungeons" === II.destination ? "portal_orange" : "portal" : "unknown",
            colour: II.colour
          }
        }))
      }
    }
    class hI {
      constructor(II) {
        this.target = II, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const II = this.target();
        return II ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: II.position,
          nameKey: II.nameKey
        }] : []
      }
    }

    function pI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.position;
      const XI = AI[0] - LI[0],
        aI = AI[2] - LI[2];
      return {
        ...II,
        position: AI,
        offset: TI.d.computeShortestRotation(eI, (0, TI.zb)([XI, 0, aI])),
        distance: Math.hypot(XI, AI[1] - LI[1], aI)
      }
    }
    let zI;

    function dI(II, LI) {
      var eI;
      return (null === (eI = zI) || void 0 === eI ? void 0 : eI.locale) !== LI && (zI = {
        locale: LI,
        near: new Intl.NumberFormat(LI, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(LI, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (II < 10 ? zI.near : zI.far).format(II)
    }
    class CI {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(II) {
        return this.providers.set(II.id, II), this.refreshAt = 0, () => {
          this.providers.get(II.id) === II && (this.providers.delete(II.id), this.refreshAt = 0)
        }
      }
      frame(II, LI, eI) {
        if (eI >= this.refreshAt) {
          this.refreshAt = eI + 200, this.candidates = [];
          for (const LI of this.providers.values()) {
            if (!LI.enabled) continue;
            const eI = LI.getPoints().map((LI => {
              const eI = LI.position;
              return {
                point: LI,
                distance: Math.hypot(eI[0] - II[0], eI[1] - II[1], eI[2] - II[2])
              }
            })).filter((II => II.distance <= LI.range)).sort(((II, LI) => II.distance - LI.distance)).slice(0, LI.limit);
            for (const {
                point: II
              }
              of eI) this.candidates.push({
              provider: LI,
              point: II
            })
          }
        }
        const AI = [];
        for (const {
            point: XI,
            provider: aI
          }
          of this.candidates) {
          if (!aI.enabled) continue;
          const eI = aI.uC ? aI.uC(XI) : XI.position;
          if (eI) {
            const aI = pI(XI, II, LI, eI);
            Math.abs(aI.offset) <= HI && AI.push(aI)
          }
        }
        return AI
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var wI = eI(4162),
      mI = eI(73);
    const UI = [{
        dailyRewardCoins: 1e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 3e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 4e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 5500,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 7e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 9e3,
        dailyRewardItems: [{
          dailyRewardItemName: "Gold Bar",
          dailyRewardItemAmount: 2
        }]
      }, {
        dailyRewardCoins: 25e3,
        dailyRewardItems: [{
          dailyRewardItemName: "Gold Bar",
          dailyRewardItemAmount: 3
        }, {
          dailyRewardItemName: "Diamond",
          dailyRewardItemAmount: 1
        }]
      }],
      sI = UI.length;

    function WI(II) {
      return II >= sI ? 1 : II + 1
    }
    const FI = "skyblockQuests",
      lI = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      nI = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function DI(II) {
      let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const eI = Math.max(0, Math.floor(II)),
        AI = Math.floor(eI % 1e3 / 100),
        XI = Math.floor(eI / 1e3),
        aI = XI % 60,
        KI = Math.floor(XI / 60),
        SI = KI % 60,
        fI = Math.floor(KI / 60),
        GI = II => II < 10 ? `0${II}` : String(II),
        uI = LI ? `.${AI}` : "";
      return fI > 0 ? `${fI}:${GI(SI)}:${GI(aI)}${uI}` : `${SI}:${GI(aI)}${uI}`
    }
    const OI = "skyblockDevQuests",
      MI = "none",
      NI = {
        hub: {
          farming_1: {
            min: [4, 16, 90],
            max: [4, 18, 91],
            unlockedBlock: "Yellow Portal"
          },
          mining_1: {
            min: [95, 16, 2],
            max: [97, 18, 2],
            unlockedBlock: "Cyan Portal"
          },
          combat_1: {
            min: [207, 36, 49],
            max: [208, 38, 49],
            unlockedBlock: "Red Portal"
          },
          fishing_1: {
            min: [6, 20, 149],
            max: [6, 22, 150],
            unlockedBlock: "Blue Portal"
          }
        },
        combat_1: {
          tower_roof: {
            min: [202, 69, 151],
            max: [203, 71, 151],
            unlockedBlock: "Red Portal",
            lockedBlock: "Grey Portal"
          },
          tower_exit: {
            min: [202, 80, 133],
            max: [203, 82, 133],
            unlockedBlock: "Red Portal",
            lockedBlock: "Grey Portal"
          }
        }
      },
      ZI = "Compressed Messy Stone",
      jI = {
        "Grass Block": "Useless Soil",
        "Pine Grass Block": "Useless Soil",
        "Jungle Grass Block": "Useless Soil",
        "Dry Grass Block": "Useless Soil",
        "Overgrown Grass Block": "Useless Soil",
        "Overgrown Pine Grass Block": "Useless Soil",
        "Overgrown Jungle Grass Block": "Useless Soil",
        "Overgrown Dry Grass Block": "Useless Soil",
        Dirt: "Messy Dirt",
        Sand: "Sandstone",
        Gravel: "Smooth Andesite"
      },
      QI = ["Stone", "Diorite", "Andesite", "Granite"],
      iI = new Set(QI),
      VI = (Object.keys(jI), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const EI = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function xI(II, LI) {
      const eI = Math.floor(5 * II / (2 * LI + 1));
      return Math.min(4, Math.max(0, eI))
    }
    var YI = eI(757);
    var rI = eI(13120);
    var RI = eI(65354),
      qI = eI(4155),
      tI = eI(29),
      gI = eI(12827);
    const PI = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      bI = 1e3;

    function kI(II) {
      return Math.max(0, II)
    }

    function oI(II) {
      return 1 + .01 * kI(II)
    }

    function IL(II) {
      return 1 + .005 * kI(II)
    }

    function LL(II) {
      return 1 + .005 * kI(II)
    }

    function eL(II) {
      return .01 * kI(II)
    }

    function AL(II) {
      return 150 / (150 + kI(II))
    }

    function XL(II) {
      return 1 + .002 * kI(II)
    }

    function aL(II) {
      return Math.round(10 * II) / 10
    }

    function KL(II, LI) {
      switch (II) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: aL(100 * (IL(LI) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: aL(100 * (oI(LI) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: aL(100 * (LL(LI) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: aL(100 * eL(LI))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: aL(100 * (1 - AL(LI)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: aL(100 * (XL(LI) - 1))
          }
      }
    }

    function SL(II) {
      return "farming" === II ? 200 : 100
    }

    function fL(II, LI) {
      if (!Number.isSafeInteger(II) || II < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const eI = SL(LI),
        AI = II => function(II, LI) {
          return SL(II) * LI * (LI + 1) / 2
        }(LI, II);
      let XI = Math.min(bI, Math.floor((Math.sqrt(8 * II / eI + 1) - 1) / 2));
      return XI < bI && AI(XI + 1) <= II ? XI++ : AI(XI) > II && XI--, {
        totalXp: II,
        level: XI,
        xpIntoLevel: II - AI(XI),
        xpForNextLevel: XI === bI ? null : eI * (XI + 1)
      }
    }
    const GL = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function uL(II) {
      return GL.has(II)
    }
    const yL = new Set(TI.kb);

    function TL(II) {
      return yL.has(II)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const HL = {
        "Maple Log": 10,
        "Pine Log": 10,
        "Plum Log": 10,
        "Cedar Log": 10,
        "Aspen Log": 10,
        "Jungle Log": 10,
        "Palm Log": 10,
        "Pear Log": 10,
        "Cherry Log": 10,
        "Spectral Log": 10,
        "Mango Log": 10
      },
      vL = {
        Stone: 2,
        Diorite: 18,
        Granite: 18,
        Andesite: 18,
        "Coal Ore": 10,
        "Iron Ore": 15,
        "Gold Ore": 20,
        "Diamond Ore": 30,
        "Moonstone Ore": 40,
        "Block of Coal": 15,
        "Block of Gold": 30
      },
      cL = {
        ...vL,
        ...Object.fromEntries(Object.entries(VI).map((II => {
          let [LI, eI] = II;
          return [LI, 9 * vL[eI]]
        })))
      },
      JL = {
        Watermelon: 10,
        Melon: 10,
        "Wheat|FreshlyGrown": 10,
        "Rice|FreshlyGrown": 10,
        "Corn Plant|FreshlyGrown": 10,
        "Chili Pepper Plant|FreshlyGrown": 10,
        "Chili Pepper Plant|Lava|FreshlyGrown": 10,
        "Tomato Plant|FreshlyGrown": 10,
        "Tomato Plant|Top|FreshlyGrown": 10,
        "Carrot Plant|FreshlyGrown": 10,
        "Potato Plant|FreshlyGrown": 10,
        "Sugar Cane Plant|FreshlyGrown": 10,
        "Sugar Cane Plant|Top|FreshlyGrown": 10,
        "Coffee Plant|FreshlyGrown": 10,
        "Lettuce Plant|FreshlyGrown": 10,
        "Cauliflower Plant|FreshlyGrown": 10,
        "Parsnip Plant|FreshlyGrown": 10,
        "Red Cabbage Plant|FreshlyGrown": 10,
        "Beetroot Plant|FreshlyGrown": 10
      },
      BL = {
        Wheatfish: 25,
        Darter: 25,
        "Sunset Minnow": 25,
        "Root Flounder": 25,
        "Greenfin Loach": 25,
        "Red Strongfish": 30,
        "Green Strongfish": 30,
        "Boomerang Fish": 30,
        Seahorse: 30,
        "Spined Stickleback": 30,
        "Moon Strongfish": 40,
        "Boulder Bass": 40,
        "Grass Snapper": 40,
        "Crystalized Wheatfish": 55,
        "Moonstone Pupfish": 55,
        "Reedglass Minnow": 35,
        "Mangrove Herring": 35,
        "Mudline Perch": 35,
        "Coastal Mullet": 35,
        "Reef Sardine": 35,
        "Root Perch": 40,
        "Aether Minnow": 40,
        "Driftwood Catfish": 45,
        "Tri-Pointed Needlefish": 70,
        "Threadfin Bream": 40,
        "Mudbelly Tilapia": 40,
        "Rotslab Eel": 40,
        "Polarflash Electron": 45,
        Hatchetfish: 45,
        "Mireback Carp": 50,
        "Blackwater Bream": 50,
        "Stone Grouper": 55,
        "Shadeback Ray": 60,
        "Glacial Silverfish": 60,
        "Moonlit Boomerang Fish": 90,
        "Murkborne Ray": 90,
        "Bamboo Catfish": 50,
        "Mossback Arapaima": 60,
        "Murk Stingray": 65,
        "Channel Sawfish": 70,
        "Boned Sturgeon": 75,
        Oarfish: 90,
        Snakehead: 160,
        "Eldertide Leviathan": 250,
        Pithead: 50,
        "Electric Eel": 60,
        "Shadow Darter": 60,
        "Abyss Carp": 65,
        "Nomai Moray": 75,
        "Silver Dragonfish": 80,
        "Giant Moray": 100,
        Coelacanth: 250,
        "Frost Herring": 60,
        "Permafrost Halibut": 70,
        "Glacial Lanternfish": 80,
        "Frozen Grenadier": 85,
        "Blackfin Icefish": 100,
        Moonfish: 120,
        "Alpha Moon Strongfish": 140,
        "Deepwater Lanternfish": 300,
        "Pearlescent Moonfish": 300,
        "Game Dev Fish": 50
      };
    const hL = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      pL = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function zL(II) {
      return `rgb(${pL[II].join(", ")})`
    }

    function dL(II, LI, eI) {
      if (!eI) return II(LI);
      const AI = {};
      for (const [XI, aI] of Object.entries(eI)) AI[XI] = "string" === typeof aI ? aI : II(aI.translationKey);
      return II(LI, AI)
    }
    class CL {
      constructor(II, LI) {
        this.now = II, this.getJournal = LI, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(II) {
        const LI = wL(II);
        if (LI) this.pending.push(II);
        else {
          const LI = this.pending.findIndex(wL);
          this.pending.splice(-1 === LI ? this.pending.length : LI, 0, II)
        }
        return (null === this.current || null !== this.followUp && !LI) && (this.advance(), !0)
      }
      setHeld(II) {
        return this.held = II, !II && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      gy() {
        const II = this.getJournal(),
          LI = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === LI ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === LI || void 0 === LI ? void 0 : LI.kind) && II && II.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === LI || void 0 === LI ? void 0 : LI.kind)) {
          const II = this.findFollowUp(this.current);
          if ("step" !== (null === II || void 0 === II ? void 0 : II.kind) || II.questId !== LI.questId || II.step.id !== LI.step.id) return this.showFollowUp(II, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(II, LI, eI) {
        var AI, XI, aI, KI;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, II, eI);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, II);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, II, LI);
        const {
          questCompletionKind: SI,
          questCompletionNameKey: fI
        } = this.current, GI = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, uI = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, yI = "step" === (null === (AI = this.followUp) || void 0 === AI ? void 0 : AI.kind) ? this.followUp : null, TI = "explore" === (null === (XI = this.followUp) || void 0 === XI ? void 0 : XI.kind);
        let HI;
        return HI = TI ? II("skyblockGame:questExploreTitle") : null !== yI ? "quest" === SI ? II("skyblockGame:questNextQuestTitle", {
          quest: II(yI.questNameKey)
        }) : II("skyblockGame:questNextStepTitle") : II("started" === SI ? "skyblockGame:questStartedTitle" : "quest" === SI ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? SI : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: HI,
          name: TI ? LI("skyblockGame:questExploreName") : null !== yI ? dL(LI, yI.step.nameKey, yI.step.nameParams) : dL(LI, fI, GI),
          description: TI ? LI("skyblockGame:questExploreDescription") : null === yI ? null : dL(LI, yI.step.descriptionKey, yI.step.descriptionParams),
          reward: null === this.followUp && uI > 0 ? LI("skyblockGame:questCoinRewardSuffix", {
            amount: uI.toLocaleString(eI)
          }) : null,
          iconItem: null !== (aI = null === yI || void 0 === yI ? void 0 : yI.step.questIconItem) && void 0 !== aI ? aI : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== yI && (null === (KI = this.getJournal()) || void 0 === KI ? void 0 : KI.trackedQuestId) === yI.questId ? yI.step.nameKey : null
        }
      }
      getSkillLevelView(II, LI, eI) {
        let {
          skill: AI,
          beforeLevel: XI,
          level: aI
        } = II;
        const KI = KL(AI, XI),
          SI = KL(AI, aI);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: LI(`skyblockGame:${AI}`),
          name: LI("skyblockGame:skillLevelUp", {
            to: aI.toLocaleString(eI)
          }),
          description: KI.percent === SI.percent ? null : LI(`${SI.translationKey}Change`, {
            before: KI.percent.toLocaleString(eI),
            after: SI.percent.toLocaleString(eI)
          }),
          reward: null,
          iconItem: hL[AI],
          accent: zL(AI),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(II, LI) {
        let {
          landmarkNameKey: eI
        } = II;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: LI("skyblockGame:landmarkDiscovered"),
          name: LI(eI),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(II, LI, eI) {
        let {
          titleKey: AI,
          textKey: XI,
          params: aI = {},
          nameKeys: KI = {},
          iconItem: SI = null
        } = II;
        const fI = {
          ...aI
        };
        for (const [GI, uI] of Object.entries(KI)) fI[GI] = LI(uI);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: LI(AI),
          name: eI(XI, fI),
          description: null,
          reward: null,
          iconItem: SI,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var II;
        if (null !== this.followUp) return 5600;
        switch (null === (II = this.current) || void 0 === II ? void 0 : II.questCompletionKind) {
          case "quest":
            return 4800;
          case "started":
            return 4e3;
          case "skillLevel":
            return 3e3;
          case "landmark":
            return 3500;
          case "npcNote":
            return 8e3;
          default:
            return 2400
        }
      }
      showFollowUp(II, LI) {
        null === II || this.held ? this.advance() : (this.followUp = II, this.token++, this.shownAt = this.now(), this.expiresAt = null !== LI && void 0 !== LI ? LI : this.shownAt + this.durationMs())
      }
      findFollowUp(II) {
        var LI;
        const eI = this.getJournal();
        if (!eI || this.hasPendingQuestPopup() || wL(II)) return null;
        const AI = "started" === II.questCompletionKind ? eI.active.some((LI => LI.id === II.questCompletionQuestId)) : "quest" === II.questCompletionKind ? eI.completed.some((LI => LI.id === II.questCompletionQuestId)) : [...eI.active, ...eI.completed].some((LI => LI.id === II.questCompletionQuestId && LI.subquests.some((LI => LI.id === II.questCompletionStepId && "completed" === LI.status))));
        if (!AI) return null;
        if ("quest" === II.questCompletionKind && 0 === eI.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const XI = eI.active.find((II => II.id === eI.trackedQuestId)),
          aI = null !== (LI = null === XI || void 0 === XI ? void 0 : XI.subquests.find((II => "ready" === II.status))) && void 0 !== LI ? LI : null === XI || void 0 === XI ? void 0 : XI.subquests.find((II => "active" === II.status));
        return aI ? {
          kind: "step",
          questId: XI.id,
          questNameKey: XI.nameKey,
          step: aI
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((II => !wL(II)))
      }
      advance() {
        var II;
        this.current = this.held ? null : null !== (II = this.pending.shift()) && void 0 !== II ? II : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function wL(II) {
      return mL(II.questCompletionKind)
    }

    function mL(II) {
      return "skillLevel" === II || "landmark" === II || "npcNote" === II
    }
    var UL = eI(65836),
      sL = eI(65880),
      WL = eI(65602),
      FL = eI(3844);
    const lL = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function nL(II) {
      const LI = new FL.g(II);
      return {
        radius: 45,
        squareness: 3,
        wobbles: lL.map((II => {
          let {
            lobes: eI,
            amount: AI
          } = II;
          return {
            lobes: eI[Math.floor(LI.next() * eI.length)],
            amount: AI[0] + LI.next() * (AI[1] - AI[0]),
            phase: 2 * LI.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function DL(II) {
      let {
        radius: LI,
        squareness: eI,
        wobbles: AI,
        samples: XI
      } = II;
      const aI = [];
      for (let KI = 0; KI < XI; KI++) {
        const II = 2 * Math.PI * KI / XI,
          SI = Math.cos(II),
          fI = Math.sin(II),
          GI = LI * (Math.abs(SI) ** eI + Math.abs(fI) ** eI) ** (-1 / eI) * AI.reduce(((LI, eI) => {
            let {
              lobes: AI,
              amount: XI,
              phase: aI
            } = eI;
            return LI + XI * Math.sin(AI * II + aI)
          }), 1);
        aI.push(`${(50+GI*SI).toFixed(2)} ${(50+GI*fI).toFixed(2)}`)
      }
      return `M${aI.join("L")}Z`
    }
    var OL = eI(4409);
    const ML = `${eI(12858).r}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class NL {
      constructor() {
        this.compassSpacing = 1, this.compassSize = {
          trackHalfWidth: 0,
          screenHalfWidth: 0
        }, this.compass = null, this.terrain = null, this.searchAreaPath = {
          seed: "",
          d: ""
        }, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markerIcon = null, this.waypointMarkerSize = {
          width: 0,
          height: 0
        }, this.waypointInset = {
          x: 8,
          top: 8,
          bottom: 8
        }, this.viewport = {
          width: 0,
          height: 0
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Av = !1, this.mountCompass = II => {
          var LI;
          if (null === (LI = this.stopLayout) || void 0 === LI || LI.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !II || this.Av) return;
          const eI = II.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: II,
            track: eI,
            label: II.querySelector(".SkyblockCompassLabel")
          }, eI.replaceChildren();
          for (let XI = 0; XI < 4; XI++) {
            const II = document.createElement("span");
            II.className = "SkyblockCompassCardinal", eI.appendChild(II), this.cardinals.push(II)
          }
          const AI = (0, WL.e)(ML, [II], this.layout);
          this.stopLayout = () => {
            AI(), eI.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = II => {
          this.terrain = this.Av ? null : II, this.render(this.frame)
        }, this.mountMinimapSearchArea = II => {
          this.mountSearchArea("minimap", II)
        }, this.mountMapSearchArea = II => {
          this.mountSearchArea("map", II)
        }, this.mountPlayer = II => {
          this.player = this.Av ? null : II, this.render(this.frame)
        }, this.mountWaypoint = II => {
          var LI, eI;
          if (null === (LI = this.stopWaypoint) || void 0 === LI || LI.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !II || this.Av) return;
          const AI = II.querySelector(".SkyblockQuestWaypointMarker");
          AI.replaceChildren((0, sL.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: II,
            marker: AI,
            clip: II.querySelector(".SkyblockQuestWaypointTextClip"),
            text: II.querySelector(".SkyblockQuestWaypointText"),
            label: II.querySelector(".SkyblockQuestWaypointLabel"),
            distance: II.querySelector(".SkyblockQuestWaypointDistance"),
            hint: II.querySelector(".SkyblockQuestWaypointHint")
          };
          const XI = () => {
              this.waypointMarkerSize = {
                width: AI.offsetWidth,
                height: AI.offsetHeight
              }, this.waypointInset = {
                x: AI.offsetWidth / 2 + 8,
                top: AI.offsetHeight + 8,
                bottom: 8
              }
            },
            aI = new ResizeObserver((() => {
              XI(), this.render(this.frame)
            }));
          aI.observe(AI, {
            box: "border-box"
          });
          const KI = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", KI), null === (eI = window.visualViewport) || void 0 === eI || eI.addEventListener("resize", KI), this.stopWaypoint = () => {
            var II;
            aI.disconnect(), window.removeEventListener("resize", KI), null === (II = window.visualViewport) || void 0 === II || II.removeEventListener("resize", KI)
          }, KI(), XI(), this.render(this.frame)
        }, this.mountWaypointOrigin = II => {
          var LI;
          if (null === (LI = this.stopWaypointOrigin) || void 0 === LI || LI.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = II && !this.Av ? Number(II.dataset.notificationToken) : null, II && !this.Av && !(0, OL.e)()) {
            const LI = {
              nameKey: II.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = LI;
            const eI = () => {
                const eI = II.getBoundingClientRect();
                LI.x = (eI.left + eI.width / 2) / window.innerWidth * 100, LI.y = (eI.top + eI.height / 2) / window.innerHeight * 100
              },
              AI = new ResizeObserver(eI);
            AI.observe(II.parentElement), AI.observe(II), window.addEventListener("resize", eI), this.stopWaypointOrigin = () => {
              AI.disconnect(), window.removeEventListener("resize", eI)
            }, eI()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const II = this.compass.root,
            LI = getComputedStyle(II),
            eI = getComputedStyle(document.documentElement),
            AI = parseFloat(eI.fontSize),
            XI = parseFloat(LI.getPropertyValue("--compass-icon-size")) * AI,
            aI = "1" === LI.getPropertyValue("--compass-fit-top").trim(),
            KI = aI ? 1 : 8,
            SI = Array.from(document.querySelectorAll(ML), (II => {
              var LI;
              return (null !== (LI = II.querySelector(".MiddleTextTop")) && void 0 !== LI ? LI : II).getBoundingClientRect()
            })).filter((II => II.width > 0 && II.height > 0));
          let fI = (parseFloat(eI.getPropertyValue("--notchTop")) || 0) + KI,
            GI = "";
          if (aI) {
            const LI = window.innerWidth / 2,
              eI = II.getBoundingClientRect().height,
              aI = [fI, ...SI.map((II => Math.max(fI, II.bottom + KI)))].sort(((II, LI) => II - LI));
            for (const II of aI) {
              let aI = LI - 8;
              for (const AI of SI) AI.bottom + KI <= II || AI.top >= II + eI + KI || (aI = Math.min(aI, AI.right <= LI ? LI - AI.right - 8 : AI.left - LI - 8));
              const uI = 2 * aI - XI;
              if (uI >= 16 * AI) {
                GI = `${uI}px`, fI = II;
                break
              }
            }
          }
          II.style.maxWidth !== GI && (II.style.maxWidth = GI);
          const uI = II.getBoundingClientRect(),
            yI = this.compassSize.trackHalfWidth;
          if (uI.width > 0) {
            const II = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: II.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * XI / II.width
          }
          if (!GI)
            for (const TI of SI) TI.right > uI.left - 8 && TI.left < uI.right + 8 && (fI = Math.max(fI, TI.bottom + KI));
          II.style.top = `${fI}px`, this.compassSize.trackHalfWidth !== yI && this.render(this.frame)
        }
      }
      mountSearchArea(II, LI) {
        this.searchAreas[II] = this.Av ? null : LI, this.render(this.frame)
      }
      render(II) {
        if (this.Av) return;
        if (this.frame = II, this.compass && (ZL(this.compass.root, !II), II)) {
          const LI = this.compassSize.trackHalfWidth / 50;
          II.compass.cardinals.forEach(((II, eI) => {
            const AI = this.cardinals[eI];
            AI.textContent !== II.name && (AI.textContent = II.name), ZL(AI, II.hidden), AI.style.translate = II.left * LI + "px"
          }));
          const eI = new Set;
          II.compass.markers.forEach(((AI, XI) => {
            var aI;
            eI.add(AI.id);
            let KI = this.markers.get(AI.id);
            KI || (KI = document.createElement("span"), KI.className = "SkyblockCompassMarker", this.markers.set(AI.id, KI), this.compass.track.appendChild(KI)), KI.dataset.icon !== AI.icon && (KI.dataset.icon = AI.icon, KI.replaceChildren((0, sL.b)(AI.icon))), KI.style.color = null !== (aI = AI.colour) && void 0 !== aI ? aI : "", KI.style.translate = AI.left * LI + "px", KI.style.zIndex = String(II.compass.markers.length - XI), KI.title !== AI.name && (KI.title = AI.name)
          }));
          for (const [II, AI] of this.markers) eI.has(II) || (AI.remove(), this.markers.delete(II));
          this.compass.label.textContent !== II.compass.label && (this.compass.label.textContent = II.compass.label)
        }
        this.terrain && (ZL(this.terrain, !(null !== II && void 0 !== II && II.minimap)), null !== II && void 0 !== II && II.minimap && (this.terrain.style.transform = II.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", II.minimap.iconRotation)));
        const LI = null === II || void 0 === II ? void 0 : II.searchArea;
        for (const eI of [this.searchAreas.minimap, this.searchAreas.map])
          if (eI && (ZL(eI, !LI), LI)) {
            if (this.searchAreaPath.seed !== LI.shapeSeed && (this.searchAreaPath = {
                seed: LI.shapeSeed,
                d: DL(nL(LI.shapeSeed))
              }), eI.dataset.shapeSeed !== LI.shapeSeed) {
              eI.dataset.shapeSeed = LI.shapeSeed;
              for (const II of eI.querySelectorAll("path")) II.setAttribute("d", this.searchAreaPath.d)
            }
            eI.style.left = `${LI.left}%`, eI.style.top = `${LI.top}%`, eI.style.width = `${LI.width}%`, eI.style.height = `${LI.height}%`
          } if (this.player && (ZL(this.player, !(null !== II && void 0 !== II && II.player) || II.player.hidden), null !== II && void 0 !== II && II.player && (this.player.style.left = `${II.player.left}%`, this.player.style.top = `${II.player.top}%`, this.player.style.setProperty("--map-player-rotation", II.player.rotation))), this.waypoint) {
          const {
            root: LI,
            marker: eI,
            clip: AI,
            text: XI,
            label: aI,
            distance: KI,
            hint: SI
          } = this.waypoint, fI = !(null !== II && void 0 !== II && II.waypoint) || null !== II.waypoint.popupToken && II.waypoint.popupToken !== this.waypointOriginToken;
          ZL(LI, fI);
          let GI = 1;
          const uI = this.waypointLaunch;
          if (!fI && uI && II.waypoint.nameKey === uI.nameKey) {
            const II = performance.now();
            uI.startedAt ??= II, GI = Math.min(1, Math.max(0, (II - uI.startedAt - 450) / 1e3)), eI.style.opacity = String(Math.min(1, (II - uI.startedAt) / 150)), 1 === GI && (this.waypointLaunch = null)
          } else eI.style.opacity = "", uI && null !== uI.startedAt && (this.waypointLaunch = null);
          if (LI.classList.toggle("Launching", GI < 1), null !== II && void 0 !== II && II.waypoint) {
            const LI = this.waypointInset,
              fI = "quest_talk" === II.waypoint.markerIcon ? function(II, LI, eI) {
                if (!II.text || null === II.blockHeight || 0 === II.nearness) return II;
                const AI = II.blockHeight / 100 * eI.height,
                  XI = -II.nearness * (jL * AI + LI.width / 2),
                  aI = II.nearness * (QL * AI + LI.height / 2);
                return {
                  ...II,
                  text: {
                    x: II.text.x + XI / eI.width * 100,
                    y: II.text.y + aI / eI.height * 100
                  }
                }
              }(II.waypoint, this.waypointMarkerSize, this.viewport) : II.waypoint,
              yI = (0, UL.c)(fI, LI, this.viewport),
              TI = GI * GI * (3 - 2 * GI),
              HI = GI < 1 ? uI.x + (yI.x - uI.x) * TI : yI.x,
              vI = GI < 1 ? uI.y + (yI.y - uI.y) * TI : yI.y;
            eI.style.translate = `${HI}vw ${vI}vh`, AI.style.clipPath = `inset(${LI.top}px ${LI.x}px ${LI.bottom}px)`, ZL(XI, GI < 1 || !II.waypoint.text), XI.style.opacity = String(1 - II.waypoint.nearness), II.waypoint.text && (XI.style.translate = `${II.waypoint.text.x}vw ${II.waypoint.text.y}vh`), aI.textContent !== II.waypoint.name && (aI.textContent = II.waypoint.name), this.markerIcon !== II.waypoint.markerIcon && (this.markerIcon = II.waypoint.markerIcon, eI.replaceChildren((0, sL.b)(this.markerIcon))), KI.textContent !== II.waypoint.distance && (KI.textContent = II.waypoint.distance), ZL(SI, null === II.waypoint.hint), null !== II.waypoint.hint && SI.textContent !== II.waypoint.hint && (SI.textContent = II.waypoint.hint)
          }
        }
      }
      dispose() {
        var II, LI;
        this.mountWaypointOrigin(null), this.render(null), null === (II = this.stopLayout) || void 0 === II || II.call(this), this.stopLayout = null, null === (LI = this.stopWaypoint) || void 0 === LI || LI.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Av = !0
      }
    }

    function ZL(II, LI) {
      II.hidden !== LI && (II.hidden = LI)
    }
    const jL = .55,
      QL = .6;
    var iL = eI(66060);
    const VL = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class EL {
      constructor(II, LI, eI, AI) {
        this.map = II, this.quests = LI, this.compass = eI, this.display = new NL, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Av = !1, this.snapshot = null, this.texts = new Map, this.translate = AI
      }
      setTranslator(II, LI) {
        this.translate = II, this.locale = LI, this.metresFormat = new Intl.NumberFormat(LI), this.texts.clear()
      }
      translateCached(II, LI) {
        const eI = void 0 === LI ? II : `${II} ${LI}`;
        let AI = this.texts.get(eI);
        return void 0 === AI && (this.texts.size >= 500 && this.texts.clear(), AI = this.translate(II, void 0 === LI ? void 0 : {
          distance: LI
        }), this.texts.set(eI, AI)), AI
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(II, LI, eI) {
        if (this.Av) return;
        if (!II) return this.snapshot = null, void this.display.render(null);
        const AI = this.map.getSnapshot().map,
          XI = eI.cameraHeading,
          KI = {
            ...this.display.compassSize,
            tanHalfFovX: eI.tanHalfFovX,
            pitch: eI.cameraPitch
          },
          SI = [];
        if (AI)
          for (const aI of this.compass.frame(II, XI, LI)) {
            const II = vI(aI.offset, KI);
            null !== II && SI.push({
              ...aI,
              left: II
            })
          }
        const fI = function(II, LI) {
            const eI = [],
              AI = II => "quest" === II.kind ? II.distance - 1 : II.distance,
              XI = [...II].sort(((II, LI) => AI(II) - AI(LI) || II.id.localeCompare(LI.id)));
            for (const aI of XI) {
              let II = !1;
              if ("quest" !== aI.kind)
                for (const AI of eI)
                  if (Math.abs(AI.left - aI.left) < LI) {
                    II = !0;
                    break
                  } II || eI.push(aI)
            }
            return eI
          }(SI, this.display.compassSpacing),
          GI = function(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              eI = null;
            for (const AI of II) Math.abs(AI.offset) <= LI && (!eI || AI.distance < eI.distance || AI.distance === eI.distance && Math.abs(AI.offset) < Math.abs(eI.offset)) && (eI = AI);
            return eI
          }(fI),
          uI = II => {
            var LI;
            return null !== (LI = II.displayName) && void 0 !== LI ? LI : this.translateCached(II.nameKey)
          },
          yI = {
            compass: {
              markers: fI.map((II => ({
                id: II.id,
                icon: II.icon,
                colour: II.colour,
                name: uI(II),
                left: II.left
              }))),
              cardinals: iL.d.map((II => {
                let {
                  name: LI,
                  bearing: eI
                } = II;
                const AI = vI(TI.d.computeShortestRotation(XI, eI), KI);
                return {
                  name: LI,
                  left: null !== AI && void 0 !== AI ? AI : 0,
                  hidden: null === AI
                }
              })),
              label: GI ? `${uI(GI)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",dI(GI.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== AI && void 0 !== AI && AI.background) {
          const LI = II[0] - AI.mapOrigin[0],
            eI = II[2] - AI.mapOrigin[2],
            {
              rotation: KI,
              transform: SI
            } = (0, aI.h)(LI, eI, XI, AI.background.bounds);
          yI.minimap = {
            transform: SI,
            iconRotation: -KI + "rad"
          };
          const [fI, GI] = (0, aI.d)(LI, eI, AI.background.bounds);
          yI.player = {
            left: fI,
            top: GI,
            hidden: fI < 0 || GI < 0 || fI > 100 || GI > 100,
            rotation: -KI + "rad"
          }
        }
        const {
          waypoint: HI
        } = this.quests.getSnapshot();
        if ("search" === (null === HI || void 0 === HI ? void 0 : HI.questMarkerIcon) && null !== AI && void 0 !== AI && AI.background) {
          const {
            bounds: II
          } = AI.background, [LI, eI] = (0, aI.d)(HI.position[0] - AI.mapOrigin[0], HI.position[2] - AI.mapOrigin[2], II);
          yI.searchArea = {
            left: LI,
            top: eI,
            width: 6400 / (II.mapMaxX - II.mapMinX),
            height: 6400 / (II.mapMaxZ - II.mapMinZ),
            shapeSeed: HI.nameKey
          }
        }
        const cI = this.quests.getNotificationSnapshot(),
          JI = "completion" === (null === cI || void 0 === cI ? void 0 : cI.phase) && !mL(cI.kind);
        if (HI && !JI) {
          const LI = Math.hypot(...HI.position.map(((LI, eI) => LI - II[eI]))),
            AI = Math.round(LI),
            XI = "talk" === HI.questMarkerIcon ? Math.min(1, Math.max(0, (10 - LI) / 5)) : 0,
            aI = eI.projectWorldPosToViewport(HI.position),
            KI = aI && eI.projectWorldPosToViewport([HI.position[0], HI.position[1] - 1, HI.position[2]]);
          yI.waypoint = {
            ...eI.projectWorldPosToScreenPos(HI.position),
            text: aI,
            nearness: XI * XI * (3 - 2 * XI),
            blockHeight: aI && KI ? KI.y - aI.y : null,
            name: this.translateCached(HI.nameKey),
            nameKey: HI.nameKey,
            markerIcon: HI.questMarkerIcon ? VL[HI.questMarkerIcon] : "quest",
            popupToken: (null === cI || void 0 === cI ? void 0 : cI.waypointNameKey) === HI.nameKey ? cI.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(AI)),
            hint: "search" === HI.questMarkerIcon && Math.hypot(HI.position[0] - II[0], HI.position[2] - II[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = yI, this.display.render(yI)
      }
      dispose() {
        this.Av = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const xL = "skyblockSkillsView";
    class YL extends GI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          eI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II => II,
          AI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          XI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II => II;
        super(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = LI, this.translate = eI, this.locale = AI, this.itemName = XI, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = II => {
          this.selected = II, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(II, LI, eI) {
        this.translate = II, LI !== this.locale && (this.numberFormat = new Intl.NumberFormat(LI)), this.locale = LI, this.itemName = eI, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(II) {
        let LI = this.skillText.get(II);
        return LI || (LI = {
          label: this.translate(`skyblockGame:${II}`),
          description: this.translate(`skyblockGame:${II}Description`)
        }, this.skillText.set(II, LI)), LI
      }
      sources(II) {
        if ("mining" === II || "fishing" === II) return this.buildSources(II);
        let LI = this.sourceText.get(II);
        return LI || (LI = this.buildSources(II), this.sourceText.set(II, LI)), LI
      }
      buildSources(II) {
        const LI = this.translate;
        return "exploration" === II ? [LI("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), LI("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === II ? [LI("skyblockGame:logSource", {
          xp: this.number(HL["Maple Log"])
        })] : "combat" === II ? [LI("skyblockGame:creatureKillSource"), LI("skyblockGame:noEnvironmentalXp")] : "farming" === II ? [LI("skyblockGame:cropSource", {
          xp: this.number(JL["Wheat|FreshlyGrown"])
        }), LI("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), LI("skyblockGame:noYoungCropXp")] : Object.entries("mining" === II ? cL : BL).map((II => {
          let [eI, AI] = II;
          return LI("skyblockGame:itemXpSource", {
            item: this.itemName(eI),
            xp: this.number(AI)
          })
        }))
      }
      number(II) {
        return this.numberFormat.format(II)
      }
      benefit(II, LI) {
        const eI = KL(II, LI);
        return this.translate(eI.translationKey, {
          bonus: this.number(eI.percent)
        })
      }
      Ry(II) {
        if (!this.Av) {
          if ("snapshot" === II.kind) this.progress = II.progress, this.pending.clear(), this.recent = null;
          else if ("award" === II.kind && this.progress) {
            const {
              award: LI
            } = II;
            this.progress = {
              ...this.progress,
              [LI.skill]: LI.after
            };
            for (const [II, AI] of this.pending) AI.skill === LI.skill && this.pending.delete(II);
            const eI = LI.after.level > LI.before.level;
            this.recordGain(LI.skill, LI.amount, eI ? ++this.nextLevelUpToken : null), eI && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: LI.skill,
              beforeLevel: LI.before.level,
              level: LI.after.level
            })
          } else {
            if ("rejectBlock" === II.kind) return void this.rejectBlock(II.position);
            if ("open" === II.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(II, LI, eI) {
        if (!this.progress || this.Av || eI) return;
        const AI = function(II, LI) {
          const eI = II.split("|")[0];
          return "Air" === LI || LI === `Barkless ${II}` ? Object.hasOwn(HL, eI) ? {
            skill: "foraging",
            amount: HL[eI]
          } : "Air" !== LI ? null : Object.hasOwn(cL, II) ? {
            skill: "mining",
            amount: cL[II]
          } : uL(II) ? {
            skill: "farming",
            amount: 10
          } : TL(II) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(JL, II) ? {
            skill: "farming",
            amount: JL[II]
          } : Object.hasOwn(jI, II) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(LI, "Air");
        if (!AI) return;
        const XI = II.join(",");
        if (this.pending.has(XI)) return;
        const aI = this.predictedProgress(AI.skill).totalXp + AI.amount;
        Number.isSafeInteger(aI) && (this.pending.set(XI, {
          ...AI,
          expires: this.now() + 2e3
        }), this.recordGain(AI.skill, 0), this.emit())
      }
      rejectBlock(II) {
        this.pending.delete(II.join(",")) && this.emit()
      }
      gy() {
        if (this.Av) return;
        let II = !1;
        for (const [LI, eI] of this.pending) eI.expires <= this.now() && (this.pending.delete(LI), II = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, II = !0), II && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(II, LI) {
        var eI, AI;
        let XI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const aI = (null === (eI = this.recent) || void 0 === eI ? void 0 : eI.skill) === II && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          KI = (null === (AI = this.recent) || void 0 === AI ? void 0 : AI.skill) === II && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: II,
          confirmed: aI + LI,
          expires: this.now() + 3e3,
          levelUpToken: null !== XI && void 0 !== XI ? XI : KI
        }
      }
      pendingXp(II) {
        let LI = 0;
        for (const eI of this.pending.values()) eI.skill === II && (LI += eI.amount);
        return LI
      }
      predictedProgress(II) {
        const LI = this.progress[II],
          eI = this.pendingXp(II);
        return eI ? fL(LI.totalXp + eI, II) : LI
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var II, LI, eI;
        const AI = this.progress ? PI.map((II => {
            const LI = this.predictedProgress(II);
            return {
              ...this.text(II),
              icon: hL[II],
              benefit: this.benefit(II, LI.level),
              sources: this.sources(II),
              id: II,
              selected: II === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(LI.level)
              }),
              xp: null === LI.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(LI.xpIntoLevel),
                target: this.number(LI.xpForNextLevel)
              }),
              percent: null === LI.xpForNextLevel ? 100 : Math.min(100, LI.xpIntoLevel / LI.xpForNextLevel * 100)
            }
          })) : [],
          XI = AI.find((II => {
            var LI;
            return II.id === (null === (LI = this.recent) || void 0 === LI ? void 0 : LI.skill)
          })),
          aI = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: AI,
          detail: null !== (II = AI.find((II => II.selected))) && void 0 !== II ? II : null,
          overallLevel: this.progress ? PI.reduce(((II, LI) => II + this.predictedProgress(LI).level), 0) : null,
          hud: XI && aI > 0 ? {
            skill: XI,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(aI)
            }),
            levelUpToken: null !== (LI = null === (eI = this.recent) || void 0 === eI ? void 0 : eI.levelUpToken) && void 0 !== LI ? LI : null,
            colour: zL(XI.id)
          } : null
        }
      }
    }
    const rL = Math.max(1600, 600, 950) + 400,
      RL = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      qL = "skyblockQuestsView",
      tL = "skyblockQuestNotificationView";
    class gL extends GI {
      constructor(II, LI, eI) {
        let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          KI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          SI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(II, XI, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = LI, this.translate = eI, this.now = aI, this.locale = KI, this.publishNotification = SI, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
          enabled: !1,
          open: !1,
          active: [],
          completed: [],
          completedExpanded: !1,
          detail: null,
          tracked: null,
          trackedStepPulse: 0,
          waypoint: null,
          compassTarget: null
        }, this.getNotificationSnapshot = () => this.notificationSnapshot, this.showTracked = () => {
          var II, LI;
          this.selected = null !== (II = null === (LI = this.authoritative) || void 0 === LI ? void 0 : LI.trackedQuestId) && void 0 !== II ? II : null, this.show()
        }, this.select = II => {
          this.selected = II, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const II = this.snapshot.detail;
          !this.Av && null !== II && void 0 !== II && II.canTrack && (this.trackReplyDeadline = this.now() + AI.b, this.requestTracking(II.id), this.emit())
        }, this.viewDialogue = () => {
          const II = this.snapshot.detail;
          var LI;
          II && (null === (LI = this.onViewDialogue) || void 0 === LI || LI.call(this, II.id))
        }, this.notifications = new CL(aI, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var II, LI;
        return null !== (II = null === (LI = this.authoritative) || void 0 === LI ? void 0 : LI.trackedQuestId) && void 0 !== II ? II : null
      }
      notify(II) {
        !this.Av && this.notifications.enqueue(II) && this.emitNotification()
      }
      setNotificationsHeld(II) {
        (this.notifications.setHeld(II) || II) && this.emitNotification()
      }
      gy() {
        var II, LI;
        if (this.Av) return;
        this.notifications.gy() && this.emitNotification();
        let eI = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, eI = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, eI = !0);
        const AI = PL(this.authoritative);
        null !== AI && void 0 !== AI && null !== (II = AI.questClock) && void 0 !== II && II.running && this.clockText(AI) !== (null === (LI = this.snapshot.tracked) || void 0 === LI ? void 0 : LI.clock) && (eI = !0), eI && this.emit()
      }
      setTranslator(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = II, this.locale = LI, this.emitNotification(), this.emit()
      }
      Ry(II) {
        if (!this.Av)
          if ("completion" === II.kind) this.notify(II.questCompletion);
          else if ("landmark" === II.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: II.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === II.kind) {
          var LI, eI, AI;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: II.npcNoteTitleKey,
            textKey: II.npcNoteTextKey,
            params: null !== (LI = II.npcNoteParams) && void 0 !== LI ? LI : {},
            nameKeys: null !== (eI = II.npcNoteNameKeys) && void 0 !== eI ? eI : {},
            iconItem: null !== (AI = II.npcNoteIconItem) && void 0 !== AI ? AI : null
          })
        } else if ("open" === II.kind) this.show();
        else if ("guidance" === II.kind) this.waypoint = II.waypoint, this.compassTarget = II.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === II.kind) {
          this.authoritative = II.snapshot, this.notifications.gy() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const LI = this.trackedStepPulse;
          this.updateTrackedStepPulse(II.snapshot), this.emit(), this.trackedStepPulse > LI && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Av || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var II;
        return null !== (II = this.translateWithIcons) && void 0 !== II ? II : this.translate
      }
      clockText(II) {
        const LI = II.questClock;
        if (!LI) return null;
        const eI = LI.elapsedMs + (LI.running ? this.now() - this.receivedAt : 0);
        return void 0 === LI.countdownFromMs ? DI(eI, !1) : DI(1e3 * Math.ceil(Math.max(0, LI.countdownFromMs - eI) / 1e3), !1)
      }
      updateTrackedStepPulse(II) {
        var LI, eI, AI;
        const XI = PL(II);
        if (!XI) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const aI = II => XI.subquests.filter((LI => II(LI.status))).map((II => II.id)),
          KI = aI((II => "completed" === II || "skipped" === II)),
          SI = aI((II => "locked" !== II)),
          fI = (null === (LI = this.trackedSteps) || void 0 === LI ? void 0 : LI.questId) === XI.id && XI.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (fI) {
          const II = KI.filter((II => !fI.finished.has(II))),
            LI = aI((II => "active" === II || "ready" === II)).filter((II => !fI.unlocked.has(II)));
          II.length > 0 && this.trackedStepPulse++, (II.length > 0 || LI.length > 0) && (this.trackedChange = {
            finished: new Set(II),
            unlocked: new Set(LI),
            expiresAt: this.now() + rL
          })
        } else {
          var GI;
          this.trackedStepPulse = (null === (GI = this.trackedSteps) || void 0 === GI ? void 0 : GI.questId) === XI.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: XI.id,
          progress: XI.progress,
          finished: new Set([...null !== (eI = null === fI || void 0 === fI ? void 0 : fI.finished) && void 0 !== eI ? eI : [], ...KI]),
          unlocked: new Set([...null !== (AI = null === fI || void 0 === fI ? void 0 : fI.unlocked) && void 0 !== AI ? AI : [], ...SI])
        }
      }
      entry(II, LI) {
        var eI, AI;
        const XI = II.id === (null === (eI = this.authoritative) || void 0 === eI ? void 0 : eI.trackedQuestId),
          aI = null !== this.trackReplyDeadline,
          KI = this.questTextTranslator(),
          SI = II.subquests.map((LI => {
            var eI, AI, aI, SI, fI, GI;
            const uI = null !== (eI = LI.handInNpcName) && void 0 !== eI ? eI : II.giverName,
              yI = this.translate("skyblockGame:progress", {
                current: LI.progress.toLocaleString(this.locale),
                target: LI.target.toLocaleString(this.locale)
              }),
              TI = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: uI ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [LI.status],
              HI = "active" === LI.status || "ready" === LI.status;
            return {
              id: LI.id,
              name: dL(KI, LI.nameKey, LI.nameParams),
              description: dL(KI, LI.descriptionKey, LI.descriptionParams),
              progress: yI,
              status: LI.status,
              statusLabel: TI ? this.translate(TI, {
                npc: uI
              }) : yI,
              iconItem: HI && null !== (AI = LI.questIconItem) && void 0 !== AI ? AI : null,
              barPercent: "active" === LI.status && LI.showsProgressBar ? Math.min(100, 100 * LI.progress / LI.target) : null,
              justFinished: XI && null !== (aI = null === (SI = this.trackedChange) || void 0 === SI ? void 0 : SI.finished.has(LI.id)) && void 0 !== aI && aI,
              justUnlocked: XI && null !== (fI = null === (GI = this.trackedChange) || void 0 === GI ? void 0 : GI.unlocked.has(LI.id)) && void 0 !== fI && fI
            }
          }));
        return {
          id: II.id,
          name: dL(KI, II.nameKey, II.nameParams),
          description: dL(KI, II.descriptionKey, II.descriptionParams),
          progress: LI ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: II.progress.toLocaleString(this.locale),
            target: II.target.toLocaleString(this.locale)
          }),
          completed: LI,
          tracked: XI,
          selected: II.id === this.selected,
          canTrack: !LI && !XI && !aI,
          trackLabel: this.translate(XI ? "skyblockGame:trackingQuest" : aI ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== II.id,
          subquests: SI,
          focusStep: null !== (AI = SI.find((II => null !== II.barPercent))) && void 0 !== AI ? AI : null,
          clock: this.clockText(II)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var II, LI, eI, AI, XI, aI, KI, SI, fI, GI;
        const uI = [...null !== (II = null === (LI = this.authoritative) || void 0 === LI ? void 0 : LI.active) && void 0 !== II ? II : [], ...null !== (eI = null === (AI = this.authoritative) || void 0 === AI ? void 0 : AI.completed) && void 0 !== eI ? eI : []];
        var yI, TI, HI, vI;
        uI.some((II => II.id === this.selected)) || (this.selected = null !== (yI = null !== (TI = null === (HI = this.authoritative) || void 0 === HI ? void 0 : HI.trackedQuestId) && void 0 !== TI ? TI : null === (vI = uI[0]) || void 0 === vI ? void 0 : vI.id) && void 0 !== yI ? yI : null);
        const cI = null !== (XI = null === (aI = this.authoritative) || void 0 === aI ? void 0 : aI.active.map((II => this.entry(II, !1)))) && void 0 !== XI ? XI : [];
        cI.sort(((II, LI) => Number(LI.tracked) - Number(II.tracked)));
        const JI = null !== (KI = null === (SI = this.authoritative) || void 0 === SI ? void 0 : SI.completed.map((II => this.entry(II, !0)))) && void 0 !== KI ? KI : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: cI,
          completed: JI,
          completedExpanded: this.completedExpanded,
          detail: null !== (fI = [...cI, ...JI].find((II => II.selected))) && void 0 !== fI ? fI : null,
          tracked: null !== (GI = cI.find((II => II.tracked))) && void 0 !== GI ? GI : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function PL(II) {
      var LI;
      return null !== (LI = null === II || void 0 === II ? void 0 : II.active.find((LI => LI.id === II.trackedQuestId))) && void 0 !== LI ? LI : null
    }
    const bL = "skyblockDungeonsView";
    class kL extends GI {
      constructor(II, LI) {
        let eI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          AI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = LI, this.locale = eI, this.requestEnter = AI, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = II => {
          this.selected = II, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const II = this.pickerEntry(),
            LI = null === II || void 0 === II ? void 0 : II.difficulties[this.pageIndex];
          void 0 !== LI && null !== LI.unlockedBoss && (this.close(), this.requestEnter(II.id, LI.difficulty))
        }
      }
      setTranslator(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = II, this.locale = LI, this.emit()
      }
      Ry(II) {
        var LI, eI;
        if (!this.Av) return "open" === II.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== II.kind ? "snapshot" === II.kind && (this.authoritative = II.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (LI = null === (eI = this.pickerEntry()) || void 0 === eI ? void 0 : eI.difficulties.length) && void 0 !== LI ? LI : 1) - 1)), null === II.snapshot && this.open ? this.close() : this.emit()) : this.choose(II.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(II) {
        var LI;
        const eI = null === (LI = this.authoritative) || void 0 === LI ? void 0 : LI.dungeons.find((LI => LI.id === II));
        void 0 !== eI ? this.open && this.pickerDungeonId === II || (this.pickerDungeonId = II, this.pageIndex = Math.max(0, eI.difficulties.findLastIndex((II => null !== II.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${II}`)
      }
      turnTo(II) {
        var LI, eI;
        const AI = null !== (LI = null === (eI = this.pickerEntry()) || void 0 === eI ? void 0 : eI.difficulties.length) && void 0 !== LI ? LI : 0;
        II < 0 || II >= AI || II === this.pageIndex || (this.pageIndex = II, this.emit())
      }
      pickerEntry() {
        var II, LI;
        return null !== (II = null === (LI = this.authoritative) || void 0 === LI ? void 0 : LI.dungeons.find((II => II.id === this.pickerDungeonId))) && void 0 !== II ? II : null
      }
      difficulty(II) {
        const LI = II.completions > 0,
          eI = null === II.bestMs ? null : DI(II.bestMs);
        return {
          difficulty: II.difficulty,
          label: this.translate(lI[II.difficulty]),
          colour: nI[II.difficulty],
          beaten: LI,
          bestTime: eI,
          completions: II.completions,
          summary: LI ? [null === eI ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: eI
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: II.completions.toLocaleString(this.locale)
          })].filter((II => null !== II)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(II) {
        const LI = II.difficulties.map((II => this.difficulty(II))),
          eI = LI.filter((II => II.beaten)).length;
        return {
          id: II.id,
          name: this.translate(II.nameKey),
          selected: II.id === this.selected,
          beatenSummary: `${eI} / ${LI.length}`,
          difficulties: LI
        }
      }
      picker() {
        const II = this.pickerEntry();
        if (null === II || 0 === II.difficulties.length) return null;
        const LI = II.difficulties.map(((LI, eI) => {
          var AI, XI, aI, KI;
          const SI = LI.unlockedBoss,
            fI = null === SI ? this.lockedHint(II, eI) : null;
          return {
            ...this.difficulty(LI),
            unlocked: null !== SI,
            bossName: null === SI ? null : this.translate(SI.bossNameKey),
            bossMobType: null !== (AI = null === SI || void 0 === SI ? void 0 : SI.bossMobType) && void 0 !== AI ? AI : null,
            bossMobVariation: null !== (XI = null === SI || void 0 === SI ? void 0 : SI.bossMobVariation) && void 0 !== XI ? XI : null,
            lockedHint: null !== (aI = null === fI || void 0 === fI ? void 0 : fI.text) && void 0 !== aI ? aI : null,
            lockedHintHighlight: null !== (KI = null === fI || void 0 === fI ? void 0 : fI.highlight) && void 0 !== KI ? KI : null,
            current: eI === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(II.nameKey),
          pages: LI,
          page: LI[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < LI.length - 1
        }
      }
      lockedHint(II, LI) {
        var eI, AI, XI;
        if (0 === LI && "number" === typeof II.combatLevelLock) {
          const LI = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: II.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: LI,
            colour: zL("combat"),
            icon: hL.combat
          })
        }
        const aI = null !== (eI = null === (AI = this.authoritative) || void 0 === AI ? void 0 : AI.dungeons) && void 0 !== eI ? eI : [],
          KI = LI > 0 ? II : null !== (XI = aI[aI.indexOf(II) - 1]) && void 0 !== XI ? XI : null,
          SI = LI > 0 ? II.difficulties[LI - 1] : null === KI || void 0 === KI ? void 0 : KI.difficulties[0];
        if (null === KI || void 0 === SI) return null;
        const fI = this.translate(KI.nameKey);
        if (null === SI.unlockedBoss) return KI === II ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, SI.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: fI
        }, SI.difficulty);
        const GI = this.translate(SI.unlockedBoss.bossNameKey);
        return KI === II ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: GI
        }, SI.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: GI,
            dungeon: fI
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(II, LI, eI) {
        return this.hintHighlighting(II, LI, "difficulty", {
          name: this.translate(lI[eI]),
          colour: nI[eI],
          icon: null
        })
      }
      hintHighlighting(II, LI, eI, AI) {
        let {
          name: XI,
          colour: aI,
          icon: KI
        } = AI;
        const SI = this.translate(II, {
          ...LI,
          [eI]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(II, {
            ...LI,
            [eI]: XI
          }),
          highlight: 2 === SI.length ? {
            before: SI[0],
            name: XI,
            after: SI[1],
            colour: aI,
            icon: KI
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var II, LI, eI;
        const AI = null !== (II = null === (LI = this.authoritative) || void 0 === LI ? void 0 : LI.dungeons) && void 0 !== II ? II : [];
        var XI, aI;
        AI.some((II => II.id === this.selected)) || (this.selected = null !== (XI = null === (aI = AI[0]) || void 0 === aI ? void 0 : aI.id) && void 0 !== XI ? XI : null);
        const KI = AI.map((II => this.entry(II)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: KI,
          detail: null !== (eI = KI.find((II => II.selected))) && void 0 !== eI ? eI : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const oL = ["mining", "farming", "foraging", "fishing", "combat"],
      Ie = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Le = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function ee() {
      for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
      return LI.map(((II, LI) => ({
        amount: II,
        coins: Ie[LI],
        xp: Le[LI]
      })))
    }
    const Ae = ee(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Xe = ee(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      ae = ee(50, 100, 250, 500, 1e3, 2500, 5e3),
      Ke = ee(25, 50, 100, 250, 500, 1e3),
      Se = ee(10, 25, 50, 100, 250, 500, 1e3),
      fe = ee(1, 5, 10, 25, 50);

    function Ge(II, LI) {
      return {
        id: II,
        category: "fishing",
        item: LI,
        drops: [LI],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Se
      }
    }
    const ue = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Xe
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: ae
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: ae
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Ke
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Ke
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Xe
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Ae
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Ae
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Ae
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: ae
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Xe
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Xe
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Xe
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: ae
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: ae
      }, Ge("wheatfish", "Wheatfish"), Ge("darter", "Darter"), Ge("sunset_minnow", "Sunset Minnow"), Ge("root_flounder", "Root Flounder"), Ge("greenfin_loach", "Greenfin Loach"), Ge("red_strongfish", "Red Strongfish"), Ge("green_strongfish", "Green Strongfish"), Ge("boomerang_fish", "Boomerang Fish"), Ge("seahorse", "Seahorse"), Ge("spined_stickleback", "Spined Stickleback"), Ge("moon_strongfish", "Moon Strongfish"), Ge("boulder_bass", "Boulder Bass"), Ge("grass_snapper", "Grass Snapper"), Ge("crystal_wheatfish", "Crystalized Wheatfish", fe), Ge("moonstone_pupfish", "Moonstone Pupfish", fe), Ge("reedglass_minnow", "Reedglass Minnow"), Ge("mangrove_herring", "Mangrove Herring"), Ge("mudline_perch", "Mudline Perch"), Ge("coastal_mullet", "Coastal Mullet"), Ge("reef_sardine", "Reef Sardine"), Ge("root_perch", "Root Perch"), Ge("driftwood_catfish", "Driftwood Catfish"), Ge("aether_minnow", "Aether Minnow"), Ge("needlefish", "Tri-Pointed Needlefish"), Ge("threadfin_bream", "Threadfin Bream"), Ge("mudbelly_tilapia", "Mudbelly Tilapia"), Ge("rotslab_eel", "Rotslab Eel"), Ge("polarflash_electron", "Polarflash Electron"), Ge("mireback_carp", "Mireback Carp"), Ge("blackwater_bream", "Blackwater Bream"), Ge("stone_grouper", "Stone Grouper"), Ge("shadeback_ray", "Shadeback Ray"), Ge("glacial_silverfish", "Glacial Silverfish"), Ge("hatchetfish", "Hatchetfish"), Ge("moonlit_boomerang", "Moonlit Boomerang Fish"), Ge("murkborne_ray", "Murkborne Ray"), Ge("bamboo_catfish", "Bamboo Catfish"), Ge("mossback_arapaima", "Mossback Arapaima"), Ge("murk_stingray", "Murk Stingray"), Ge("channel_sawfish", "Channel Sawfish"), Ge("boned_sturgeon", "Boned Sturgeon"), Ge("oarfish", "Oarfish"), Ge("snakehead", "Snakehead", fe), Ge("eldertide_leviathan", "Eldertide Leviathan", fe), Ge("pithead", "Pithead"), Ge("electric_eel", "Electric Eel"), Ge("shadow_darter", "Shadow Darter"), Ge("abyss_carp", "Abyss Carp"), Ge("nomai_moray", "Nomai Moray"), Ge("silver_dragonfish", "Silver Dragonfish"), Ge("giant_moray", "Giant Moray"), Ge("coelacanth", "Coelacanth", fe), Ge("frost_herring", "Frost Herring"), Ge("permafrost_halibut", "Permafrost Halibut"), Ge("glacial_lanternfish", "Glacial Lanternfish"), Ge("frozen_grenadier", "Frozen Grenadier"), Ge("blackfin_icefish", "Blackfin Icefish"), Ge("moonfish", "Moonfish"), Ge("alpha_strongfish", "Alpha Moon Strongfish"), Ge("deep_lanternfish", "Deepwater Lanternfish", fe), Ge("pearlescent_moonfish", "Pearlescent Moonfish", fe), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Xe
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Ke
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Ke
      }],
      ye = (new Map(ue.map((II => [II.id, II]))), new Map),
      Te = new Map;
    for (const NS of ue) {
      for (const [II, LI] of Object.entries(null !== (He = NS.blocks) && void 0 !== He ? He : {})) {
        var He;
        ye.set(II, {
          collection: NS,
          amount: LI
        })
      }
      for (const II of null !== (ve = NS.drops) && void 0 !== ve ? ve : []) {
        var ve;
        Te.set(II, NS)
      }
    }

    function ce(II, LI) {
      let eI = 0;
      for (; eI < II.tiers.length && LI >= II.tiers[eI].amount;) eI++;
      return eI
    }
    const Je = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Be(II) {
      return Je[II - 1]
    }
    const he = "skyblockCollectionsView";
    class pe extends GI {
      constructor(II, LI) {
        let eI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          AI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II => II;
        super(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = LI, this.locale = eI, this.itemName = AI, this.counts = null, this.category = "mining", this.selected = ue[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = II => {
          this.category = II, this.selected = this.inCategory(II)[0].id, this.emit()
        }, this.select = II => {
          this.selected = II, this.emit()
        }
      }
      setTranslator(II, LI, eI) {
        this.translate = II, this.locale = LI, this.itemName = eI, this.emit()
      }
      Ry(II) {
        if (!this.Av)
          if ("collOpen" !== II.kind) {
            (II.collFull || null === this.counts) && (this.counts = new Map);
            for (const [LI, eI] of II.collCounts) this.counts.set(LI, eI);
            this.emit()
          } else this.show()
      }
      dispose() {
        this.counts = null, super.dispose()
      }
      isEnabled() {
        return null !== this.counts
      }
      buildSnapshot() {
        var II;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const LI = this.inCategory(this.category).map((II => this.collectionView(II))),
          eI = ue.reduce(((II, LI) => II + this.tierOf(LI)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: oL.map((II => this.categoryView(II))),
          collections: LI,
          detail: null !== (II = LI.find((II => II.selected))) && void 0 !== II ? II : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(eI)
          })
        }
      }
      categoryView(II) {
        const LI = this.inCategory(II),
          eI = LI.reduce(((II, LI) => II + this.tierOf(LI)), 0),
          AI = LI.reduce(((II, LI) => II + LI.tiers.length), 0);
        return {
          id: II,
          label: this.translate(`skyblockGame:${II}`),
          icon: hL[II],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(eI),
            target: this.number(AI)
          }),
          selected: II === this.category
        }
      }
      collectionView(II) {
        var LI, eI;
        const AI = null !== (LI = this.counts.get(II.id)) && void 0 !== LI ? LI : 0,
          XI = ce(II, AI),
          aI = null !== (eI = II.tiers[XI]) && void 0 !== eI ? eI : null,
          KI = 0 === XI ? 0 : II.tiers[XI - 1].amount;
        return {
          id: II.id,
          name: this.itemName(II.item),
          icon: II.item,
          selected: II.id === this.selected,
          locked: 0 === AI,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(AI)
          }),
          tier: 0 === XI ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(XI),
          percent: null === aI ? 100 : Math.min(100, (AI - KI) / (aI.amount - KI) * 100),
          progress: null === aI ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(AI),
            target: this.number(aI.amount)
          }),
          nextReward: null === aI ? null : this.reward(II, aI.coins, aI.xp)
        }
      }
      reward(II, LI, eI) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(LI),
          xp: this.number(eI),
          skill: this.translate(`skyblockGame:${II.category}`)
        })
      }
      tierLabel(II) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Be(II)
        })
      }
      tierOf(II) {
        var LI;
        return ce(II, null !== (LI = this.counts.get(II.id)) && void 0 !== LI ? LI : 0)
      }
      inCategory(II) {
        return ue.filter((LI => LI.category === II))
      }
      number(II) {
        return II.toLocaleString(this.locale)
      }
    }
    const ze = "skyblockPortalTransitView",
      de = "skyblockPortalArrival";
    class Ce {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.zy = II, this.storage = LI, this.now = eI, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Ry(II) {
        const LI = {
          zoneNameKey: II.transitZoneNameKey,
          variation: II.transitZoneVariation,
          colour: II.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(de, LI), this.show("departure", LI.zoneNameKey, LI.colour, II.transitDurationMs, II.transitDurationMs + 1500, (() => {
          this.storage.removeItem(de)
        }))
      }
      resumeArrival(II) {
        const LI = this.storage.getItem(de);
        this.storage.removeItem(de), null === LI || LI.variation !== II || this.now() - LI.departedAt > 3e4 || this.show("arrival", LI.zoneNameKey, LI.colour, 3200, 2e4)
      }
      finishArrival(II) {
        var LI;
        "arrival" === (null === (LI = this.view) || void 0 === LI ? void 0 : LI.phase) && this.view.token === II && (this.clearTimer(), this.view = null, this.zy(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(II, LI, eI, AI, XI, aI) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: II,
          zoneNameKey: LI,
          colour: eI,
          durationMs: AI
        }, this.zy(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.zy(null), null === aI || void 0 === aI || aI()
        }), XI)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const we = "skyblockDailyRewardView",
      me = "skyblockDailyRewardCoin";
    class Ue {
      constructor(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          aI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          KI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          SI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          fI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.zy = II, this.isBusy = LI, this.holdQuestPopups = eI, this.onHeldCoinsChanged = AI, this.onCoinLanded = XI, this.onStarted = aI, this.onFinished = KI, this.onItemLanded = SI, this.now = fI, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var II, LI;
        return null !== (II = null === (LI = this.playing) || void 0 === LI ? void 0 : LI.view) && void 0 !== II ? II : null
      }
      getHeldCoins() {
        var II, LI;
        let eI = 0;
        for (const AI of this.held) eI += AI.coins;
        return eI - (null !== (II = null === (LI = this.playing) || void 0 === LI ? void 0 : LI.released) && void 0 !== II ? II : 0)
      }
      Ry(II) {
        "dailyRewardClaimed" !== II.kind ? (this.queue.push(II), this.gy()) : this.held.push({
          coins: II.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      gy() {
        const II = this.now();
        if (null === this.playing) return this.releaseUnshown(II), void this.startNext(II);
        const LI = this.playing,
          eI = II - LI.startedAt,
          AI = LI.view.flyingCoins,
          XI = function(II, LI) {
            let eI = 0;
            for (; eI < LI && We(eI, LI) <= II;) eI++;
            return eI
          }(eI, AI);
        if (XI !== LI.landed) {
          for (let II = XI - LI.landed > 2 ? XI - 1 : LI.landed; II < XI; II++) this.onCoinLanded(II, AI);
          LI.landed = XI, LI.released = Math.round(LI.view.coins * XI / AI), this.onHeldCoinsChanged()
        }
        for (; LI.itemsLanded < LI.view.items.length && 2e3 + 160 * LI.itemsLanded + 630 <= eI;) this.onItemLanded(LI.itemsLanded), LI.itemsLanded++;
        eI >= LI.view.durationMs && (this.finish(), this.startNext(II))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.zy(null)
      }
      startNext(II) {
        if (0 === this.queue.length || this.isBusy()) return;
        const LI = this.queue.shift();
        this.token++;
        const eI = {
          token: this.token,
          day: LI.dailyRewardDay,
          coins: LI.dailyRewardCoins,
          items: LI.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: LI.dailyRewardDay === sI ? 24 : 14
        };
        this.playing = {
          view: eI,
          startedAt: II,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.zy(eI), this.onStarted(eI)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.zy(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(II) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const LI = this.held.length;
        this.held = this.held.filter((LI => II - LI.receivedAt < 6e4)), this.held.length !== LI && this.onHeldCoinsChanged()
      }
    }

    function se(II, LI) {
      return 450 + 715 * II / (LI - 1)
    }

    function We(II, LI) {
      return se(II, LI) + 650
    }
    const Fe = "skyblockMailboxView";
    class le {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.zy = II, this.isBusy = LI, this.onStarted = eI, this.now = AI, this.waiting = [], this.playing = null, this.token = 0, this.itemName = II => II
      }
      getSnapshot() {
        var II, LI;
        return null !== (II = null === (LI = this.playing) || void 0 === LI ? void 0 : LI.view) && void 0 !== II ? II : null
      }
      setItemName(II) {
        this.itemName = II
      }
      Ry(II) {
        this.waiting.push(...II.mailLetters), this.gy()
      }
      gy() {
        const II = this.now();
        null !== this.playing && II - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.zy(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(II)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.zy(null)
      }
      start(II) {
        const LI = this.waiting.slice(0, 3);
        this.token++;
        const eI = {
          token: this.token,
          letters: LI.map((II => this.toView(II))),
          more: this.waiting.length - LI.length,
          durationMs: 4500 + 700 * LI.length
        };
        this.waiting = [], this.playing = {
          view: eI,
          startedAt: II
        }, this.zy(eI), this.onStarted(eI)
      }
      toView(II) {
        return {
          coins: II.mailCoins,
          items: II.mailItems.map((II => {
            var LI;
            return {
              itemName: II.mailItemName,
              amount: II.mailItemAmount,
              label: null !== (LI = II.mailItemLabel) && void 0 !== LI ? LI : this.itemName(II.mailItemName)
            }
          })),
          reasonKey: II.mailReasonKey,
          reasonParams: II.mailReasonParams
        }
      }
    }
    const ne = "skyblockQuestGraphView",
      De = "skyblockDevQuestJump";

    function Oe(II) {
      if (0 === II.length) return "";
      const LI = [`M ${II[0].x} ${II[0].y}`];
      for (let AI = 1; AI < II.length - 1; AI++) {
        const eI = II[AI + 1];
        LI.push(`Q ${II[AI].x} ${II[AI].y} ${(II[AI].x+eI.x)/2} ${(II[AI].y+eI.y)/2}`)
      }
      const eI = II[II.length - 1];
      return LI.push(`L ${eI.x} ${eI.y}`), LI.join(" ")
    }

    function Me(II, LI) {
      return II < LI ? `${II}|${LI}` : `${LI}|${II}`
    }
    class Ne extends GI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          aI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          KI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          SI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(II, eI, AI), this.translate = LI, this.requestJump = XI, this.requestArrive = aI, this.storage = KI, this.now = SI, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = II => {
          II !== this.hoveredId && (this.hoveredId = II, this.emit())
        }, this.jump = II => {
          this.close(), this.requestJump(II)
        }
      }
      Ry(II) {
        if (!this.Av)
          if ("graph" !== II.kind) {
            if ("jumping" === II.kind) {
              const LI = {
                questId: II.graphQuestId,
                variation: II.graphVariation,
                completes: II.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(De, LI)
            }
          } else {
            const LI = ++this.graphCount;
            eI.e(164).then((() => eI(9315))).then((eI => {
              let {
                default: AI
              } = eI;
              this.Av || LI !== this.graphCount || (this.layout = function(II, LI, eI) {
                var AI, XI;
                const aI = new II.graphlib.Graph;
                aI.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), aI.setDefaultEdgeLabel((() => ({})));
                const KI = new Set;
                for (const uI of LI) KI.add(uI.graphQuestId), aI.setNode(uI.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const SI = eI.filter((II => KI.has(II.graphFromId) && KI.has(II.graphToId) && II.graphFromId !== II.graphToId)),
                  fI = new Map;
                for (const uI of [...SI].sort(((II, LI) => Number("awaits" === II.graphEdgeKind) - Number("awaits" === LI.graphEdgeKind)))) {
                  const II = Me(uI.graphFromId, uI.graphToId);
                  fI.has(II) || (fI.set(II, uI), aI.setEdge(uI.graphFromId, uI.graphToId))
                }
                II.layout(aI);
                const GI = aI.graph();
                return {
                  width: Math.ceil(null !== (AI = GI.width) && void 0 !== AI ? AI : 0),
                  height: Math.ceil(null !== (XI = GI.height) && void 0 !== XI ? XI : 0),
                  nodes: LI.map((II => {
                    var LI, eI;
                    const AI = aI.node(II.graphQuestId);
                    return {
                      node: II,
                      left: (null !== (LI = AI.x) && void 0 !== LI ? LI : 0) - 95,
                      top: (null !== (eI = AI.y) && void 0 !== eI ? eI : 0) - 26
                    }
                  })),
                  edges: SI.map((II => {
                    var LI;
                    const eI = fI.get(Me(II.graphFromId, II.graphToId)),
                      AI = null !== (LI = aI.edge(eI.graphFromId, eI.graphToId).points) && void 0 !== LI ? LI : [];
                    return {
                      edge: II,
                      key: `${II.graphFromId}|${II.graphToId}|${II.graphEdgeKind}`,
                      path: Oe(eI.graphFromId === II.graphFromId ? AI : [...AI].reverse())
                    }
                  })),
                  plans: new Map(LI.map((II => [II.graphQuestId, new Set([II.graphQuestId, ...II.graphPlanIds])])))
                }
              }(AI, II.graphNodes, II.graphEdges), this.show())
            })).catch((II => {
              console.error("The quest graph could not be laid out", II)
            }))
          }
      }
      resumeJump(II) {
        const LI = this.storage.getItem(De);
        this.storage.removeItem(De), null === LI || LI.variation !== II || this.now() - LI.departedAt > 6e4 || this.requestArrive(LI.questId, LI.completes)
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      dispose() {
        this.layout = null, this.hoveredId = null, super.dispose()
      }
      onClosed() {
        this.hoveredId = null
      }
      isEnabled() {
        return null !== this.layout
      }
      getPlan() {
        var II, LI;
        return null !== (II = null === this.hoveredId || null === (LI = this.layout) || void 0 === LI ? void 0 : LI.plans.get(this.hoveredId)) && void 0 !== II ? II : new Set
      }
      buildSnapshot() {
        const II = this.layout;
        if (null === II) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const LI = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: II.width,
          height: II.height,
          nodes: II.nodes.map((II => {
            let {
              node: eI,
              left: AI,
              top: XI
            } = II;
            return {
              id: eI.graphQuestId,
              name: this.translate(eI.graphNameKey),
              detail: null === eI.graphGiverName ? eI.graphZoneId : `${eI.graphGiverName} \xb7 ${eI.graphZoneId}`,
              state: eI.graphState,
              left: AI,
              top: XI,
              inPlan: LI.has(eI.graphQuestId),
              hovered: eI.graphQuestId === this.hoveredId
            }
          })),
          edges: II.edges.map((II => {
            let {
              edge: eI,
              key: AI,
              path: XI
            } = II;
            return {
              key: AI,
              kind: eI.graphEdgeKind,
              path: XI,
              inPlan: LI.has(eI.graphFromId) && LI.has(eI.graphToId)
            }
          })),
          planning: LI.size > 0
        }
      }
    }
    var Ze = eI(9676);
    const je = 250,
      Qe = 2150,
      ie = -2.8,
      Ve = 2.2,
      Ee = -27,
      xe = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Ye = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      re = Math.round(50 + 1e3 * (Ye.delay + Ye.period / 2)),
      Re = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      qe = Array.from({
        length: 26
      }, ((II, LI) => {
        const eI = 2.39996 * LI,
          AI = .5 + .618034 * LI % 1 * .23,
          XI = LI % 3 !== 2;
        return {
          rune: XI ? Re[7 * LI % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(eI)*AI).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(eI)*AI).toFixed(3)})`,
            "--spin": 40 * (LI % 5 - 2) + "deg",
            "--size": (XI ? 1 + LI % 4 * .2 : .3 + LI % 2 * .15) + "rem",
            "--duration": `${(1.8+7*LI%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*LI%3).toFixed(2)}s`
          }
        }
      }));

    function te(II, LI) {
      return Array.from({
        length: 30 + 3 * II + (LI ? 10 : 0)
      }, ((II, LI) => {
        const eI = LI < 4,
          AI = eI ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          XI = eI ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          aI = eI ? 2.2 : .6 + Math.random(),
          KI = eI ? .3 : Math.random() < .5 ? .16 : .24,
          SI = eI ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": AI,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${XI.toFixed(2)}rem`,
          "--length": `${aI.toFixed(2)}rem`,
          "--width": `${KI}rem`,
          "--duration": `${Math.round(SI)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function ge(II) {
      let {
        zeta: LI,
        period: eI
      } = II;
      const AI = 2 * Math.PI / eI;
      return {
        w: AI,
        decay: LI * AI / Math.sqrt(1 - LI * LI)
      }
    }
    let Pe = !1;

    function be() {
      if (Pe) return;
      Pe = !0;
      const II = document.createElement("style");
      II.textContent = function() {
        const II = ge(xe),
          LI = ge(Ye),
          eI = LI => Math.exp(-II.decay * LI) * Math.sin(II.w * LI),
          AI = eI(Math.atan(II.w / II.decay) / II.w),
          XI = .25,
          aI = 2.15,
          KI = Math.round(215),
          SI = [];
        for (let fI = 0; fI <= KI; fI++) {
          const II = fI / KI * aI;
          let GI = Math.sin(Math.min(II, XI) / XI * Math.PI / 2) ** 2,
            uI = 0,
            yI = 1,
            TI = 1 - .2 * GI,
            HI = 1;
          if (II >= XI) {
            const KI = II - XI,
              SI = Math.max(0, KI - .05);
            GI = Math.exp(-SI / .05), uI = eI(SI + xe.lead * (1 - Math.exp(-SI / xe.rush))) / AI;
            const fI = SI - Ye.delay,
              vI = fI <= 0 ? 0 : 1 - Math.exp(-LI.decay * fI) * (Math.cos(LI.w * fI) + LI.decay / LI.w * Math.sin(LI.w * fI)),
              cI = Math.max(0, (II - 1.77) / (aI - 1.77));
            yI = (1 + (Ye.to - 1) * vI) * (1 + .08 * cI), TI = 1.1 + 1.5 * Math.exp(-KI / .07) + .3 * Math.exp(-(((1e3 * KI - re) / 100) ** 2)) + .8 * cI, HI = 1 - cI ** 1.5
          }
          const vI = .15 * GI + ie * uI,
            cI = -.1 * GI + Ve * uI,
            JI = 3 * GI + Ee * uI;
          SI.push(`${(fI/KI*100).toFixed(3)}% { opacity: ${HI.toFixed(3)}; transform: translate(${vI.toFixed(3)}rem, ${cI.toFixed(3)}rem) rotate(${JI.toFixed(2)}deg) scale(${yI.toFixed(3)}); filter: brightness(${TI.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${SI.join(" ")} }`
      }(), document.head.append(II)
    }
    const ke = "skyblockForgeView",
      oe = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class IA extends GI {
      constructor(II, LI, eI, XI, aI) {
        super(II, eI, XI), this.translate = LI, this.requestForge = aI, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (II, LI) => {
          var eI, AI;
          null !== this.forging || (null !== (eI = this.owned[(0, Ze.n)(LI, II)]) && void 0 !== eI ? eI : 0) <= 0 || (this.selected[II] = this.selected[II] === LI ? null : LI, this.status = null, null === (AI = this.onPartSelected) || void 0 === AI || AI.call(this), this.emit())
        }, this.forge = II => {
          var LI, eI;
          const XI = this.selectedParts();
          if (null === XI || this.awaitingReply || null !== this.forging || !this.open) return;
          const aI = (0, Ze.j)(XI);
          if (null === aI || aI.coalCost > this.coal) return;
          const KI = this.preview(aI),
            SI = null !== (LI = null === (eI = this.onForgeStarted) || void 0 === eI ? void 0 : eI.call(this, KI.tier, KI.named, II)) && void 0 !== LI ? LI : () => {};
          if (this.dropArrival(), II) {
            const II = {
              id: ++this.forgeId,
              preview: KI,
              timers: [],
              stopSounds: SI,
              landed: !1,
              reply: null
            };
            II.timers.push(setTimeout((() => {
              II.landed = !0, null !== II.reply && (this.apply(II.reply), II.reply = null, this.emit())
            }), je), setTimeout((() => {
              this.finishForge(II)
            }), Qe)), this.forging = II
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), AI.b), this.emit(), this.requestForge(XI)
        }, this.snapshot = this.buildSnapshot()
      }
      Ry(II) {
        var LI;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === II.forgeMessageKind) return this.dropForge(), this.apply(II), this.status = null, this.show(), void(null === (LI = this.onOpened) || void 0 === LI || LI.call(this));
        const eI = this.forging;
        if (null !== eI && null !== II.forgeRefusalKey) this.dropForge();
        else if (null !== eI && !eI.landed) return void(eI.reply = II);
        this.apply(II), this.emit()
      }
      apply(II) {
        if (this.owned = II.forgeOwnedParts, this.coal = II.forgeCoalOwned, this.keepSelectionOwned("open" === II.forgeMessageKind), null !== II.forgeForgedSwordId) {
          var LI;
          const eI = (0, Ze.j)(II.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (LI = null === eI || void 0 === eI ? void 0 : eI.displayName) && void 0 !== LI ? LI : ""
            }
          }
        } else null !== II.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: II.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(II) {
        var LI;
        this.forging = null;
        const eI = this.selectedParts(),
          AI = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: II.id,
          sameSword: null !== eI && (null === (LI = (0, Ze.j)(eI)) || void 0 === LI ? void 0 : LI.displayName) === II.preview.name,
          timer: AI
        }, this.emit()
      }
      dropForge() {
        const II = this.forging;
        if (null !== II) {
          this.forging = null;
          for (const LI of II.timers) clearTimeout(LI);
          II.stopSounds(), null !== II.reply && this.apply(II.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var II, LI, eI;
        const AI = this.selectedParts(),
          XI = null === AI ? null : (0, Ze.j)(AI),
          aI = null !== (II = null === (LI = this.forging) || void 0 === LI ? void 0 : LI.preview) && void 0 !== II ? II : null === XI ? null : this.preview(XI);
        return {
          enabled: this.received,
          open: this.open,
          slots: Ze.h.map((II => ({
            kind: II,
            label: this.translate(oe[II]),
            parts: this.partsFor(II)
          }))),
          coalOwned: this.coal,
          preview: aI,
          unformedSword: Ze.g[null !== (eI = this.selected.Blade) && void 0 !== eI ? eI : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((II => II > 0)),
          canForge: null !== aI && !aI.coalShort && !this.awaitingReply && null === this.forging,
          status: null === this.status ? null : {
            tone: this.status.tone,
            text: this.translate(this.status.key, this.status.params)
          },
          forging: null === this.forging ? null : {
            id: this.forging.id,
            preview: this.forging.preview
          },
          arriving: null === this.arriving ? null : {
            id: this.arriving.id,
            sameSword: this.arriving.sameSword
          }
        }
      }
      preview(II) {
        return {
          name: II.displayName,
          lore: II.lore,
          baseSword: II.baseSword,
          enchantmentTier: II.enchantmentTier,
          tier: Number(II.enchantmentTier.slice(-1)),
          named: II.named,
          stats: this.stats(II),
          effects: II.effects,
          coalCost: II.coalCost,
          coalShort: null === this.forging && II.coalCost > this.coal
        }
      }
      partsFor(II) {
        const LI = [];
        for (const AI of Ze.f) {
          var eI;
          const XI = (0, Ze.n)(AI, II),
            aI = null !== (eI = this.owned[XI]) && void 0 !== eI ? eI : 0;
          aI > 0 && LI.push({
            material: AI,
            itemName: XI,
            owned: aI,
            selected: this.selected[II] === AI,
            placeholder: !1
          })
        }
        if (0 === LI.length) {
          const eI = Ze.f[0];
          LI.push({
            material: eI,
            itemName: (0, Ze.n)(eI, II),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return LI
      }
      stats(II) {
        const LI = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${II.powerMultiplier.toFixed(2)}`,
          better: II.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${II.damageMultiplier.toFixed(2)}`,
          better: II.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/II.cooldownMultiplier).toFixed(2)}`,
          better: II.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${II.knockbackMultiplier.toFixed(2)}`,
          better: II.knockbackMultiplier > 1
        }];
        return II.reachBonus > 0 && LI.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${II.reachBonus.toFixed(1)}`,
          better: !0
        }), II.damageReduction > 0 && LI.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*II.damageReduction)}%`,
          better: !0
        }), LI
      }
      selectedParts() {
        const {
          Blade: II,
          Guard: LI,
          Handle: eI
        } = this.selected;
        return null === II || null === LI || null === eI ? null : {
          blade: II,
          guard: LI,
          handle: eI
        }
      }
      keepSelectionOwned(II) {
        for (const eI of Ze.h) {
          var LI;
          const AI = this.selected[eI];
          if (null !== AI && (null !== (LI = this.owned[(0, Ze.n)(AI, eI)]) && void 0 !== LI ? LI : 0) > 0) continue;
          if (!II) {
            this.selected[eI] = null;
            continue
          }
          const XI = [...Ze.f].reverse().find((II => {
            var LI;
            return (null !== (LI = this.owned[(0, Ze.n)(II, eI)]) && void 0 !== LI ? LI : 0) > 0
          }));
          this.selected[eI] = null !== XI && void 0 !== XI ? XI : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const LA = "skyblockSmugglerView",
      eA = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class AA extends GI {
      constructor(II, LI, eI, XI, aI) {
        super(II, eI, XI), this.translate = LI, this.requestBuy = aI, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = II => II, this.onBought = null, this.buy = II => {
          const LI = this.deals[II];
          void 0 !== LI && !this.awaitingReply && this.open && !this.soldOut.has(II) && this.canAfford(LI) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), AI.b), this.emit(), this.requestBuy(this.day, II))
        }, this.snapshot = this.buildSnapshot()
      }
      Ry(II) {
        if (this.received = !0, this.day = II.smugglerDay, this.deals = II.smugglerDeals, this.rivets = II.smugglerRivetsOwned, this.crests = II.smugglerCrestsOwned, this.soldOut = new Set(II.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + II.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === II.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = II.smugglerBoughtSlot, null !== II.smugglerBoughtSlot) {
          var LI, eI;
          const AI = this.deals[II.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === AI ? "" : this.dealName(AI),
              amount: String(null !== (LI = null === AI || void 0 === AI ? void 0 : AI.smugglerDealAmount) && void 0 !== LI ? LI : 0)
            }
          }, this.boughtCount++, null === (eI = this.onBought) || void 0 === eI || eI.call(this)
        } else null !== II.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: II.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(II, LI, eI) {
        this.translate = II, void 0 !== eI && (this.itemName = eI), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(II) {
        if (null !== II.smugglerDealUniqueName) return II.smugglerDealUniqueName;
        const LI = eA[II.smugglerDealItem];
        return void 0 === LI ? this.itemName(II.smugglerDealItem) : this.translate(LI)
      }
      canAfford(II) {
        return II.smugglerDealRivets <= this.rivets && II.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((II, LI) => ({
            slot: LI,
            itemName: II.smugglerDealItem,
            displayName: this.dealName(II),
            enchantmentTier: II.smugglerDealEnchantmentTier,
            amount: II.smugglerDealAmount,
            rivets: II.smugglerDealRivets,
            crests: II.smugglerDealCrests,
            soldOut: this.soldOut.has(LI),
            justBought: this.boughtSlot === LI
          }))),
          rivetsOwned: this.rivets,
          crestsOwned: this.crests,
          rotatesAtMs: this.rotatesAtMs,
          pending: this.awaitingReply,
          status: null === this.status ? null : {
            tone: this.status.tone,
            text: this.translate(this.status.key, this.status.params)
          },
          boughtCount: this.boughtCount
        }
      }
      dispose() {
        this.received = !1, this.clearReplyTimeout(), super.dispose()
      }
    }
    const XA = "skyblockPassageView",
      aA = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function KA(II, LI) {
      return II(aA[LI])
    }

    function SA(II, LI, eI, AI) {
      const XI = Math.ceil((eI - AI) / 864e5),
        aI = KA(II, LI);
      return XI > 1 ? II("skyblockGame:passageNextDays", {
        phase: aI,
        days: String(XI)
      }) : II("skyblockGame:passageNextSoon", {
        phase: aI
      })
    }
    class fA extends GI {
      constructor(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(II, eI, AI), this.translate = LI, this.now = XI, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = II => II, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Ry(II) {
        this.message = II, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(II, LI, eI) {
        this.translate = II, void 0 !== eI && (this.itemName = eI), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(II) {
        return {
          itemName: II.passageFish,
          displayName: this.itemName(II.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(II.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const II = this.message;
        return null === II ? {
          enabled: !1,
          open: !1,
          phase: "new",
          phaseName: "",
          visitors: [],
          resting: null,
          nextPhase: "waxing",
          next: ""
        } : {
          enabled: !0,
          open: this.open,
          phase: II.passagePhase,
          phaseName: KA(this.translate, II.passagePhase),
          visitors: II.passageVisitors.map((II => this.describe(II))),
          resting: this.describe(II.passageResting),
          nextPhase: II.passageNextPhase,
          next: SA(this.translate, II.passageNextPhase, II.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const GA = "skyblockKeepersChairView";
    class uA extends GI {
      constructor(II, LI, eI, XI, aI) {
        let KI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(II, eI, XI), this.translate = LI, this.requestAim = aI, this.now = KI, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = II => II, this.aim = II => {
          !this.awaitingReply && this.open && this.atChair && II !== this.favoured && (null === II || this.islands.some((LI => LI.keepersChairIslandId === II && LI.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), AI.b), this.emit(), this.requestAim(II))
        }, this.snapshot = this.buildSnapshot()
      }
      Ry(II) {
        var LI, eI;
        this.received = !0;
        const AI = this.favoured,
          XI = this.atChair;
        var aI;
        return this.islands = II.keepersChairIslands, this.favoured = II.keepersChairFavoured, this.passage = null !== (LI = II.keepersChairPassage) && void 0 !== LI ? LI : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (eI = II.keepersChairAtChair) || void 0 === eI || eI, "place" === II.keepersChairMessageKind ? (!XI && this.atChair && "refused" === (null === (aI = this.status) || void 0 === aI ? void 0 : aI.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === II.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== II.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: II.keepersChairRefusalKey,
          island: null
        } : this.favoured !== AI && (this.status = null === this.favoured ? {
          tone: "aimed",
          key: "skyblockGame:keepersChairRestedStatus",
          island: null
        } : {
          tone: "aimed",
          key: "skyblockGame:keepersChairAimedStatus",
          island: this.favoured
        }, this.aimedCount++), this.emit()) : this.emit()))
      }
      isAtChair() {
        return this.atChair
      }
      receivePassage(II) {
        this.received && (this.passage = II, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(II, LI, eI) {
        this.translate = II, void 0 !== eI && (this.itemName = eI), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.aimedCount = 0
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      islandName(II) {
        const LI = this.islands.find((LI => LI.keepersChairIslandId === II));
        return void 0 === LI ? II : this.translate(LI.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const II = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          LI = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((II => {
            const LI = II.keepersChairFeaturedFish;
            return {
              id: II.keepersChairIslandId,
              name: this.translate(II.keepersChairIslandNameKey),
              relit: II.keepersChairIslandRelit,
              featuredFish: null === LI ? null : {
                itemName: LI,
                displayName: this.itemName(LI)
              },
              favoured: II.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === II ? null : {
            tone: II.tone,
            text: this.translate(II.key, null === II.island ? void 0 : {
              island: this.islandName(II.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === LI ? null : {
            phase: LI.keepersChairPassagePhase,
            phaseName: KA(this.translate, LI.keepersChairPassagePhase),
            nextPhase: LI.keepersChairPassageNextPhase,
            next: SA(this.translate, LI.keepersChairPassageNextPhase, LI.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const yA = "skyblockReachLogView",
      TA = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      HA = "Caught Fish",
      vA = [1, 2, 4];

    function cA(II, LI) {
      return II.map((II => ({
        ...II,
        reachLogPageFish: II.reachLogPageFish.map((II => ({
          ...II,
          reachLogFishFresh: LI(II)
        })))
      })))
    }
    class JA extends GI {
      constructor(II, LI, eI, XI, aI) {
        super(II, eI, XI), this.translate = LI, this.requestOpen = aI, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = II => II, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), AI.b), this.emit(), this.requestOpen()))
        }, this.selectPage = II => {
          this.pages.some((LI => LI.reachLogIslandId === II)) && (this.selected = II, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Ry(II) {
        if (this.received = !0, "status" === II.reachLogMessageKind) return !0 === II.reachLogNews && this.markNews(), this.serverFresh = II.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const LI = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== II.reachLogMessageKind)
          if (this.pageViews = null, this.pages = cA(II.reachLogPages, (II => II.reachLogFishFresh || this.heldFresh.has(II.reachLogFishItem))), this.letGoShown = II.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, LI) this.showPages();
          else {
            for (const II of this.pages)
              for (const LI of II.reachLogPageFish) LI.reachLogFishFresh && this.heldFresh.add(LI.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(II, LI, eI) {
        this.translate = II, this.pageViews = null, void 0 !== eI && (this.itemName = eI), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = cA(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var II, LI, eI, AI;
        const XI = this.pages.find((II => II.reachLogPageFish.some((II => II.reachLogFishFresh))));
        if (void 0 !== XI) return XI.reachLogIslandId;
        if (null !== this.selected && this.pages.some((II => II.reachLogIslandId === this.selected))) return this.selected;
        return null !== (II = null !== (LI = null === (eI = this.pages.filter((II => II.reachLogIslandAwake)).at(-1)) || void 0 === eI ? void 0 : eI.reachLogIslandId) && void 0 !== LI ? LI : null === (AI = this.pages[0]) || void 0 === AI ? void 0 : AI.reachLogIslandId) && void 0 !== II ? II : null
      }
      markNews() {
        this.newsToken++, this.news = !0, this.clearNewsTimeout(), this.newsTimeout = setTimeout((() => {
          this.newsTimeout = null, this.news = !1, this.emit()
        }), 1200)
      }
      clearNewsTimeout() {
        null !== this.newsTimeout && (clearTimeout(this.newsTimeout), this.newsTimeout = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          pending: this.awaitingReply,
          freshCount: this.serverFresh + this.heldFresh.size,
          news: this.news,
          newsToken: this.newsToken,
          selected: this.selected,
          letGoShown: this.letGoShown,
          pages: this.pageViews ??= this.buildPages()
        }
      }
      buildPages() {
        return this.pages.map((II => {
          var LI;
          return {
            id: II.reachLogIslandId,
            name: this.translate(II.reachLogIslandNameKey),
            awake: II.reachLogIslandAwake,
            gold: II.reachLogPageGold,
            caught: II.reachLogPageFish.filter((II => II.reachLogFishCaught && !II.reachLogFishVisitor)).length,
            total: II.reachLogPageFish.filter((II => !II.reachLogFishVisitor)).length,
            fish: II.reachLogPageFish.map((II => {
              const LI = II.reachLogFishBestKg;
              return {
                itemName: II.reachLogFishItem,
                name: II.reachLogFishCaught ? this.itemName(II.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: II.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / II.reachLogFishChance))
                }),
                best: II.reachLogFishCaught ? null === LI ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: LI.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: II.reachLogFishMarks,
                ribbons: vA.map((LI => 0 !== (II.reachLogFishRibbons & LI))),
                glimmer: 0 !== (8 & II.reachLogFishRibbons),
                halo: 0 !== (32 & II.reachLogFishRibbons),
                fresh: II.reachLogFishFresh,
                visitor: II.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (LI = II.reachLogPageReturner) && void 0 !== LI ? LI : null)
          }
        }))
      }
      buildReturner(II) {
        return null === II ? null : {
          itemName: II.reachLogReturnerFishItem,
          line: this.translate(II.reachLogReturnerLineKey, {
            name: this.translate(II.reachLogReturnerNameKey),
            trinket: this.translate(II.reachLogReturnerTrinketKey)
          }),
          back: II.reachLogReturnerBack
        }
      }
      receivePassagePhase(II) {
        null !== this.passagePhase && this.passagePhase !== II && (this.pagesCurrent = !1), this.passagePhase = II
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const BA = "skyblockLampLightView";
    class hA {
      constructor(II, LI, eI) {
        this.zy = II, this.translate = LI, this.requestCommand = eI, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Av = !1, this.getSnapshot = () => this.snapshot, this.setRelease = II => {
          II ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = II => {
          this.send("buy", II)
        }, this.socket = II => {
          this.send("socket", null !== II && void 0 !== II ? II : MI)
        }, this.wearTint = II => {
          this.send("tint", null !== II && void 0 !== II ? II : MI)
        }, this.setSituation = II => {
          this.situation = II, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ry(II) {
        if (this.message = II, null !== II.lampLightShop && (this.shop = II.lampLightShop), "open" === II.lampLightKind && (this.refusalKey = null), "reply" === II.lampLightKind) {
          var LI, eI;
          const aI = II.lampLightReplyTag,
            KI = null !== aI && aI === (null === (LI = this.pendingOff) || void 0 === LI ? void 0 : LI.tag);
          var AI, XI;
          if (KI ? this.settleOff() : null !== aI && aI === (null === (eI = this.pending) || void 0 === eI ? void 0 : eI.tag) && this.settleReply(), this.refusalKey = II.lampLightRefusalKey, null !== II.lampLightBought && !KI) this.sparkle = {
            id: II.lampLightBought,
            count: (null !== (AI = null === (XI = this.sparkle) || void 0 === XI ? void 0 : XI.count) && void 0 !== AI ? AI : 0) + 1
          }
        }
        II.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === II.lampLightKind && (this.lastGained = II.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(II) {
        II !== this.atChair && (this.atChair = II, II && (this.refusalKey = null), this.emit())
      }
      setTranslator(II, LI) {
        this.translate = II, this.locale = null !== LI && void 0 !== LI ? LI : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Av = !0
      }
      send(II, LI) {
        var eI;
        null === this.pending && "ready" === (null === (eI = this.message) || void 0 === eI ? void 0 : eI.lampLightStatus) && this.atChair && (this.pending = this.request(II, LI, (() => {
          this.pending = null
        })), this.emit())
      }
      request(II, LI, eI) {
        const XI = ++this.lastTag,
          aI = setTimeout((() => {
            eI(), this.emit()
          }), AI.b);
        return this.requestCommand({
          lampLightVerb: II,
          lampLightChoice: LI,
          lampLightCommandTag: XI
        }), {
          tag: XI,
          timeout: aI
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Av || (this.snapshot = this.buildSnapshot(), this.zy(this.snapshot))
      }
      formatLight(II) {
        return Math.floor(II).toLocaleString(this.locale)
      }
      formatPercent(II) {
        const LI = 100 * II;
        return LI >= 10 ? Math.round(LI).toLocaleString(this.locale) : LI.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(II, LI) {
        if ("bite" === II) return this.translate("skyblockGame:lampLightBite", {
          seconds: (LI.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === II) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(LI.lampLightRareChance)
        });
        if ("notice" === II) return null === LI.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(LI.lampLightNoticeChance)
        });
        const eI = "meter" === II ? LI.lampLightMeterCatches : LI.lampLightBloomCatches;
        return null === eI ? null : this.translate("meter" === II ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(eI))
        })
      }
      oddsLines(II, LI) {
        const eI = (II, LI) => {
            var eI;
            return null !== (eI = {
              bite: LI.lampLightBiteMs,
              rare: LI.lampLightRareChance,
              meter: LI.lampLightMeterCatches,
              bloom: LI.lampLightBloomCatches,
              notice: LI.lampLightNoticeChance
            } [II]) && void 0 !== eI ? eI : 0
          },
          AI = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          XI = [];
        for (const aI of ["bite", "rare", "meter", "bloom", "notice"]) {
          const KI = this.formatOdds(aI, II),
            SI = this.formatOdds(aI, LI);
          if (null === KI || null === SI || "bite" !== aI && "rare" !== aI && KI === SI) continue;
          const fI = eI(aI, LI) - eI(aI, II),
            GI = AI[aI] ? fI < 0 : fI > 0;
          XI.push({
            label: aI,
            before: KI,
            after: SI,
            tone: KI === SI ? "same" : GI ? "better" : "worse"
          })
        }
        return XI
      }
      charmView(II, LI, eI) {
        const AI = II.lampLightCharmId.charAt(0).toUpperCase() + II.lampLightCharmId.slice(1),
          XI = "bloom" === this.situation;
        return {
          id: II.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${AI}`),
          effect: this.translate(`skyblockGame:lampLightCharm${AI}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(II.lampLightCharmCost)
          }),
          owned: II.lampLightCharmOwned,
          affordable: eI >= II.lampLightCharmCost,
          socketed: LI.lampLightSocketed === II.lampLightCharmId,
          lines: this.oddsLines(XI ? LI.lampLightBareBloom : LI.lampLightBareOpen, XI ? II.lampLightCharmBloom : II.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var II, LI, eI, AI;
        const XI = this.message,
          aI = "ready" === (null === XI || void 0 === XI ? void 0 : XI.lampLightStatus) ? this.shop : null,
          KI = null !== (II = null === XI || void 0 === XI ? void 0 : XI.lampLightBalance) && void 0 !== II ? II : 0,
          SI = this.atChair,
          fI = "loading" === (null === XI || void 0 === XI ? void 0 : XI.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === XI || void 0 === XI ? void 0 : XI.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          GI = "ready" !== (null === XI || void 0 === XI ? void 0 : XI.lampLightStatus) || SI ? null !== (LI = this.refusalKey) && void 0 !== LI ? LI : fI : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== XI && "locked" !== XI.lampLightStatus,
          status: null !== (eI = null === XI || void 0 === XI ? void 0 : XI.lampLightStatus) && void 0 !== eI ? eI : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(KI)
          }),
          releasing: null !== (AI = null === XI || void 0 === XI ? void 0 : XI.lampLightReleasing) && void 0 !== AI && AI,
          gained: null === XI || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === XI || void 0 === XI ? void 0 : XI.lampLightStatus) && SI && null === this.pending,
          situation: this.situation,
          shop: null === aI ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: aI.lampLightOddsRod,
              island: this.translate(aI.lampLightIslandNameKey)
            }),
            heldRod: null !== aI.lampLightHeldRod,
            charms: aI.lampLightCharms.map((II => this.charmView(II, aI, KI))),
            tints: aI.lampLightTints.map((II => {
              const LI = II.lampLightTintId,
                [eI, AI, XI] = II.lampLightTintColour;
              return {
                id: LI,
                name: this.translate(`skyblockGame:lampLightTint${LI.charAt(0).toUpperCase()}${LI.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(II.lampLightTintCost)
                }),
                owned: II.lampLightTintOwned,
                affordable: KI >= II.lampLightTintCost,
                wearing: aI.lampLightTint === LI,
                colour: `rgb(${eI}, ${AI}, ${XI})`
              }
            })),
            wearingIslandColours: null === aI.lampLightTint
          },
          notice: null === GI ? null : this.translate(GI),
          sparkle: this.sparkle
        }
      }
    }
    const pA = "skyblockMagmawardView";
    class zA {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.zy = II, this.now = LI, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = EI.map((() => 0)), this.wornAt = EI.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Ry(II) {
        var LI, eI;
        const AI = EI.map(((LI, eI) => !0 === II.magmawardPiecesWorn[eI]));
        if (!AI.includes(!0)) return this.snapshot = null, void this.zy(null);
        const XI = this.now(),
          aI = this.snapshot;
        null === aI && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const KI = II.magmawardFuelCarried,
          SI = !AI.includes(!1);
        let fI = null !== (LI = null === aI || void 0 === aI ? void 0 : aI.pulse) && void 0 !== LI ? LI : null,
          GI = null !== (eI = null === aI || void 0 === aI ? void 0 : aI.flare) && void 0 !== eI ? eI : null;
        II.magmawardFuelBurned ? (fI = "burn", GI = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = XI, this.flareAt = XI) : null !== aI && KI > aI.fuel && (fI = "gain", this.pulseToken++, this.pulseAt = XI), SI && null !== aI && !aI.fullSet && (GI = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = XI, this.setLitAt = XI);
        const uI = EI.map(((II, LI) => (AI[LI] && null !== aI && !aI.pieces[LI].worn && (this.wornTokens[LI]++, this.wornAt[LI] = XI), {
          itemName: II,
          worn: AI[LI],
          wornToken: this.wornTokens[LI],
          justWorn: AI[LI] && this.isPlaying(this.wornAt[LI], XI)
        })));
        this.snapshot = {
          pieces: uI,
          wornCount: AI.filter(Boolean).length,
          fullSet: SI,
          fuel: KI,
          fuelState: KI <= 0 ? "empty" : KI <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, XI) ? fI : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, XI) ? GI : null,
          flareToken: this.flareToken,
          setLit: SI && this.isPlaying(this.setLitAt, XI),
          setLitToken: this.setLitToken
        }, this.zy(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.zy(null)
      }
      isPlaying(II, LI) {
        return LI - II < 1200
      }
    }
    const dA = "skyblockGlowtideView";
    class CA {
      constructor(II) {
        this.zy = II, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = II => {
          this.arrow = II, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Ry(II) {
        this.bloom = II.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.zy(null))
      }
      afterRender(II, LI) {
        const eI = this.bloom;
        if (null === eI || null === II) return;
        const AI = eI.glowtideBloomX - II[0],
          XI = eI.glowtideBloomZ - II[2],
          aI = Math.hypot(AI, XI),
          KI = this.snapshot,
          SI = null !== KI && void 0 !== KI && KI.inRange ? 1 : 0,
          fI = aI <= 12.5 + SI && II[1] - eI.glowtideBloomY <= 10 + SI;
        !fI || null !== KI && void 0 !== KI && KI.inRange || this.inRangeToken++;
        const GI = {
          colour: eI.glowtideBloomColour,
          inRange: fI,
          distance: Math.round(aI),
          inRangeToken: this.inRangeToken
        };
        (null === KI || GI.colour !== KI.colour || GI.inRange !== KI.inRange || !fI && GI.distance !== KI.distance) && (this.snapshot = GI, this.zy(GI));
        const uI = TI.d.computeShortestRotation(LI, (0, TI.zb)([AI, 0, XI]));
        null === this.arrow || Math.abs(uI - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${uI}rad)`, this.arrowTurn = uI)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.zy(null)
      }
    }
    const wA = "skyblockGlowMeterView";
    class mA {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.zy = II, this.now = LI, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Ry(II) {
        const LI = this.now(),
          {
            glowMeterFill: eI,
            glowMeterCapacity: AI
          } = II,
          XI = eI >= AI,
          aI = this.snapshot;
        null !== aI && (XI && !aI.full && (this.fullToken++, this.fullAt = LI), aI.full && !XI ? (this.burstToken++, this.burstAt = LI) : eI > aI.fill && (this.gainToken++, this.gainAt = LI)), this.snapshot = {
          fill: eI,
          capacity: AI,
          ratio: Math.min(1, Math.max(0, eI / AI)),
          full: XI,
          rares: II.glowMeterRares,
          ready: XI && this.isPlaying(this.fullAt, LI),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, LI),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, LI),
          gainToken: this.gainToken
        }, this.zy(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.zy(null)
      }
      isPlaying(II, LI) {
        return LI - II < 2e3
      }
    }
    const UA = "skyblockHushWaitView";
    class sA {
      constructor(II) {
        this.zy = II, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Ry(II) {
        let {
          hushWaitMs: LI,
          hushWaitTotalMs: eI,
          hushWaitLines: AI
        } = II;
        if (this.clearTimers(), this.token++, 0 === AI.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (LI <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: AI[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const XI = Math.max(null !== eI && void 0 !== eI ? eI : LI, LI),
          aI = XI - LI,
          KI = II => XI * II / AI.length,
          SI = II => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: XI,
              elapsedMs: aI,
              line: AI[II],
              lineIndex: II
            })
          };
        let fI = 0;
        for (; fI + 1 < AI.length && KI(fI + 1) <= aI;) fI++;
        SI(fI);
        for (let GI = fI + 1; GI < AI.length; GI++) this.later(KI(GI) - aI, (() => {
          SI(GI)
        }));
        this.later(LI, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(II) {
        this.snapshot = II, this.zy(II)
      }
      later(II, LI) {
        this.timers.push(setTimeout(LI, II))
      }
      clearTimers() {
        for (const II of this.timers) clearTimeout(II);
        this.timers = []
      }
    }
    const WA = "skyblockTideChartsView",
      FA = 36e5,
      lA = 864e5;

    function nA(II, LI, eI) {
      const [AI, XI, aI, KI] = II.tideChartArea, SI = Math.floor(LI), fI = Math.floor(eI);
      return SI >= AI && SI <= aI && fI >= XI && fI <= KI
    }

    function DA(II, LI, eI) {
      const [AI, XI, aI, KI] = II.tideChartWater;
      return function(II, LI, eI, AI, XI, aI) {
        const KI = 4 - xI(Math.floor(XI) - (II - eI), eI);
        return 5 * xI(Math.floor(aI) - (LI - AI), AI) + KI
      }(AI, XI, aI, KI, LI, eI)
    }

    function OA(II, LI, eI) {
      const AI = II.tideCharts;
      for (let XI = 0; XI < AI.length; XI++)
        if (nA(AI[XI], LI, eI)) return AI[XI];
      return null
    }

    function MA(II, LI, eI) {
      const AI = Math.max(0, LI - eI);
      return AI > lA ? II("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(AI / lA))
      }) : AI > FA ? II("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(AI / FA))
      }) : II("skyblockGame:tideChartsTurnSoon")
    }
    class NA extends GI {
      constructor(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(II, eI, AI), this.translate = LI, this.now = XI, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Xv = II => {
          this.picked = II, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ry(II) {
        const LI = this.message;
        if (null !== LI)
          for (const AI of II.tideCharts) {
            var eI;
            const II = LI.tideCharts.find((II => II.tideChartIsland === AI.tideChartIsland)),
              XI = AI.tideChartLit & ~(null !== (eI = null === II || void 0 === II ? void 0 : II.tideChartLit) && void 0 !== eI ? eI : 0);
            void 0 !== II && 0 !== XI && (this.pulse = {
              island: AI.tideChartIsland,
              cells: XI,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = II, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(II, LI) {
        var eI;
        const AI = null === this.message || Number.isNaN(II) ? null : OA(this.message, II, LI),
          XI = null !== (eI = null === AI || void 0 === AI ? void 0 : AI.tideChartIsland) && void 0 !== eI ? eI : null,
          aI = null === AI ? -1 : function(II, LI, eI) {
            const [AI, XI, aI, KI] = II.tideChartWater;
            return function(II, LI, eI, AI, XI, aI, KI) {
              return ((XI - II) / (eI + KI)) ** 2 + ((aI - LI) / (AI + KI)) ** 2 <= 1
            }(AI, XI, aI, KI, LI, eI, 2) ? DA(II, LI, eI) : -1
          }(AI, II, LI);
        return (XI !== this.hereIsland || aI !== this.hereCell) && (this.hereIsland = XI, this.hereCell = aI, null !== XI && (this.lastIsland = XI), !0)
      }
      afterRender(II) {
        if (null === this.message) return;
        this.lastX = null === II ? Number.NaN : II[0], this.lastZ = null === II ? Number.NaN : II[2];
        const LI = this.locate(this.lastX, this.lastZ),
          eI = this.expirePulses();
        (LI || eI || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const II = this.now();
        return !(!this.open || II - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = II, MA(this.translate, this.message.tideChartTurnsInMs, II - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(II, LI) {
        const eI = null === this.message ? null : OA(this.message, II, LI);
        if (null === eI) return;
        const AI = DA(eI, II, LI);
        0 === (eI.tideChartPreBlank & 1 << AI) && (this.cast = {
          island: eI.tideChartIsland,
          cell: AI,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const II = this.now();
        let LI = !1;
        return 0 !== this.pulse.cells && II - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, LI = !0), null !== this.cast && II - this.cast.atMs >= 1500 && (this.cast = null, LI = !0), LI
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(II, LI) {
        var eI;
        return null !== (eI = II.tideCharts.find((II => II.tideChartIsland === LI))) && void 0 !== eI ? eI : null
      }
      describe(II) {
        var LI, eI, AI;
        const XI = II.tideChartIsland,
          aI = [];
        for (let HI = 0; HI < 25; HI++) {
          const LI = 1 << HI;
          0 !== (II.tideChartLit & LI) ? aI.push("lit") : 0 !== (II.tideChartClear & LI) ? aI.push("clear") : 0 !== (II.tideChartPreBlank & LI) ? aI.push("shore") : aI.push("water")
        }
        const KI = function(II) {
            let LI = 0;
            for (let eI = II >>> 0; 0 !== eI; eI &= eI - 1) LI++;
            return LI
          }(II.tideChartLit),
          SI = II.tideChartInkCount,
          fI = this.translate(II.tideChartIslandNameKey),
          GI = this.translate("skyblockGame:tideChartsLit", {
            lit: String(KI),
            ink: String(SI)
          }),
          uI = null === II.tideChartPictureNameKey ? null : this.translate(II.tideChartPictureNameKey),
          yI = this.hereIsland === XI && -1 !== this.hereCell ? this.hereCell : null,
          TI = [`${fI}: ${GI}.`];
        if (null !== uI && TI.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: uI
          })), null !== yI) {
          const II = Math.floor(yI / 5) + 1,
            LI = yI % 5 + 1;
          TI.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(II),
            column: String(LI)
          }))
        }
        return {
          island: XI,
          islandName: fI,
          cells: aI,
          hereCell: yI,
          lit: KI,
          ink: SI,
          litText: GI,
          pictureName: uI,
          gridLabel: TI.join(" "),
          pulseCells: this.pulse.island === XI ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (LI = this.cast) || void 0 === LI ? void 0 : LI.island) === XI ? this.cast.cell : null,
          castToken: null !== (eI = null === (AI = this.cast) || void 0 === AI ? void 0 : AI.token) && void 0 !== eI ? eI : 0
        }
      }
      buildSnapshot() {
        var II, LI, eI;
        const AI = this.message;
        if (null === AI || 0 === AI.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const XI = this.findChart(AI, this.hereIsland),
          aI = null !== (II = null !== (LI = null !== (eI = this.findChart(AI, this.open ? this.picked : null)) && void 0 !== eI ? eI : XI) && void 0 !== LI ? LI : this.findChart(AI, this.lastIsland)) && void 0 !== II ? II : AI.tideCharts[0],
          KI = null === XI ? null : this.describe(XI);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: KI,
          card: aI === XI ? KI : this.describe(aI),
          turnsText: MA(this.translate, AI.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(AI.tideChartBookCount)
          }),
          tabs: AI.tideCharts.map((II => ({
            island: II.tideChartIsland,
            name: this.translate(II.tideChartIslandNameKey),
            selected: II.tideChartIsland === aI.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const ZA = "skyblockRegularsView",
      jA = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      QA = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function iA(II, LI) {
      return "given" === II ? LI.given : "owed" === II ? LI.owed : LI.goal
    }
    class VA extends GI {
      constructor(II, LI, eI, AI) {
        super(II, eI, AI), this.translate = LI, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = II => II, this.openIsland = II => {
          this.selected = II, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = II => {
          this.selected = II, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ry(II) {
        this.message = II, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const II = this.openedFromReachLog;
        return this.openedFromReachLog = !1, II
      }
      setTranslator(II, LI, eI) {
        this.translate = II, void 0 !== eI && (this.itemName = eI), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(II, LI, eI) {
        return {
          text: this.translate(iA(II, LI), eI),
          given: "given" === II
        }
      }
      describeRegular(II, LI) {
        const eI = this.translate,
          AI = null !== II.regularKg,
          XI = II.regularMeetings,
          aI = AI ? 0 === XI ? eI("skyblockGame:regularsNotMet") : 1 === XI ? eI("skyblockGame:regularsMeetingsOne") : eI("skyblockGame:regularsMeetings", {
            count: XI
          }) : "";
        return {
          id: II.regularId,
          name: eI(II.regularNameKey),
          line: eI(II.regularLineKey),
          itemName: II.regularFishItem,
          fishName: this.itemName(II.regularFishItem),
          tagged: AI,
          size: null === II.regularKg ? eI("skyblockGame:regularsNotTagged") : eI("skyblockGame:regularsSize", {
            kg: II.regularKg.toFixed(1)
          }),
          meetings: aI,
          chance: eI("skyblockGame:regularsChance", {
            count: II.regularOneInCasts
          }),
          resting: II.regularRestingToday,
          gifts: [{
            text: eI("skyblockGame:regularsGiftFlare"),
            given: XI >= 3
          }, this.describeGift(II.regularTintGift, jA, {
            tint: eI(II.regularTintNameKey)
          })],
          history: [...II.regularHistory].reverse().map((II => {
            const AI = II.regularMeetingKg.toFixed(1),
              XI = LI - II.regularMeetingDay;
            return XI <= 0 ? eI("skyblockGame:regularsToday", {
              kg: AI
            }) : eI("skyblockGame:regularsDaysAgo", {
              days: XI,
              kg: AI
            })
          }))
        }
      }
      describeIsland(II, LI) {
        return {
          id: II.regularsIslandId,
          name: this.translate(II.regularsIslandNameKey),
          charm: this.describeGift(II.regularsCharmGift, QA, {
            charm: this.translate(II.regularsCharmNameKey)
          }),
          regulars: II.regularsList.map((II => this.describeRegular(II, LI)))
        }
      }
      buildSnapshot() {
        var II, LI, eI, AI;
        const XI = this.message;
        if (null === XI) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const aI = XI.regularsIslands.map((II => this.describeIsland(II, XI.regularsToday))),
          KI = null !== (II = null !== (LI = null === (eI = aI.find((II => II.id === this.selected))) || void 0 === eI ? void 0 : eI.id) && void 0 !== LI ? LI : null === (AI = aI[0]) || void 0 === AI ? void 0 : AI.id) && void 0 !== II ? II : "";
        return {
          enabled: !0,
          open: this.open,
          selected: KI,
          islands: aI
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const EA = "skyblockHiddenWatersView";
    class xA {
      constructor(II) {
        this.zy = II, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Ry(II) {
        this.snapshot = function(II) {
          const [LI, eI] = II.hiddenWatersMapSize, AI = (II, AI) => ({
            left: 1 - II / LI,
            top: AI / eI
          }), XI = new Map;
          for (const [KI, SI] of II.hiddenWatersGlimpses) {
            var aI;
            const II = null !== (aI = XI.get(KI)) && void 0 !== aI ? aI : [];
            II.push(SI), XI.set(KI, II)
          }
          return {
            found: II.hiddenWatersFound,
            total: II.hiddenWatersTotal,
            aspect: eI / LI,
            pins: II.hiddenWatersPins.map((II => {
              let [LI, eI] = II;
              return AI(LI, eI)
            })),
            islands: II.hiddenWatersIslands.map((II => {
              let [XI, aI, KI, SI] = II;
              const {
                left: fI,
                top: GI
              } = AI(KI + 1, aI);
              return {
                left: fI,
                top: GI,
                width: (KI + 1 - XI) / LI,
                height: (SI + 1 - aI) / eI
              }
            })),
            glimpses: XI
          }
        }(II), this.zy(this.snapshot)
      }
    }
    const YA = "skyblockDialogueView";
    class rA extends GI {
      constructor(II, LI, eI, AI, XI) {
        super(II, eI, AI), this.translate = LI, this.requestDialogue = XI, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = II => {
          this.selection = {
            kind: "quest",
            questId: II
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = II => {
          this.selection = {
            kind: "character",
            npcId: II
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ry(II) {
        this.received = !0, this.scripts = II.questDialogueScripts, this.speakers = new Map(II.questDialogueSpeakers.map((II => [II.dialogueSpeakerId, II]))), this.emit()
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var II;
        const LI = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...LI,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const eI = this.selection;
        if ("quest" === eI.kind) {
          const II = this.scripts.find((II => II.dialogueQuestId === eI.questId));
          return {
            ...LI,
            characters: [],
            questFocus: eI.questId,
            conversations: II ? [this.conversation(II)] : []
          }
        }
        const AI = [];
        for (let aI = this.scripts.length - 1; aI >= 0; aI--) {
          const II = this.scripts[aI].dialogueLines;
          for (let LI = II.length - 1; LI >= 0; LI--) AI.includes(II[LI].dialogueSpeakerId) || AI.push(II[LI].dialogueSpeakerId)
        }
        const XI = null !== eI.npcId && AI.includes(eI.npcId) ? eI.npcId : null !== (II = AI[0]) && void 0 !== II ? II : null;
        return {
          ...LI,
          characters: AI.map((II => {
            var LI, eI;
            return {
              id: II,
              styling: null !== (LI = null === (eI = this.speakers.get(II)) || void 0 === eI ? void 0 : eI.dialogueSpeakerStyling) && void 0 !== LI ? LI : II,
              selected: II === XI
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((II => II.dialogueLines.some((II => II.dialogueSpeakerId === XI)))).map((II => this.conversation(II))).reverse()
        }
      }
      conversation(II) {
        let LI = null;
        return {
          questId: II.dialogueQuestId,
          questName: this.translate(II.dialogueQuestNameKey),
          completed: II.dialogueQuestCompleted,
          lines: II.dialogueLines.map(((II, eI) => {
            var AI;
            const XI = II.dialogueSpeakerId === LI || null === (AI = this.speakers.get(II.dialogueSpeakerId)) || void 0 === AI ? void 0 : AI.dialogueSpeakerStyling;
            return LI = II.dialogueSpeakerId, {
              key: eI,
              display: {
                line: {
                  translationKey: II.dialogueLineKey,
                  params: this.params(II.dialogueLineParams)
                },
                speakerName: XI,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(II) {
        if (void 0 !== II) return Object.fromEntries(Object.entries(II).map((II => {
          let [LI, eI] = II;
          return [LI, "string" === typeof eI ? eI : this.translate(eI.translationKey)]
        })))
      }
    }
    var RA = eI(703),
      qA = eI(1518),
      tA = eI(121);
    const gA = "skyblockAutographsView";

    function PA(II) {
      const LI = RA.g[II];
      return {
        label: LI.chatTag.map((II => II.str)).join(""),
        icon: LI.icon,
        colour: LI.mainRGB
      }
    }
    class bA extends GI {
      constructor(II) {
        let LI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = LI, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Ry(II) {
        this.signatures = II.autographSignatures, II.autographOpen ? this.show() : this.emit()
      }
      setTranslator(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = LI, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var II;
        const LI = null !== (II = this.signatures) && void 0 !== II ? II : [],
          eI = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          AI = [...LI].sort(((II, LI) => Number(null !== LI.autographRank) - Number(null !== II.autographRank) || LI.autographSignedAtMs - II.autographSignedAtMs)).map((II => ({
            key: `${II.autographSignedAtMs}|${II.autographSignerName}`,
            name: (0, qA.d)(II.autographSignerName, !tA.featureFlags.canSeeRealPlayerNames),
            rank: null === II.autographRank ? null : PA(II.autographRank),
            signedOn: eI.format(II.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: AI,
          total: AI.length,
          rankTotal: AI.filter((II => null !== II.rank)).length
        }
      }
    }
    const kA = "skyblockHudView",
      oA = () => {},
      IX = {
        getItem: () => null,
        setItem: oA,
        removeItem: oA
      };
    class LX {
      constructor(II) {
        let {
          translate: LI,
          translateWithIcons: eI,
          setMenuOpen: AI = oA,
          dismissMenu: XI = () => {
            AI(!1)
          },
          publishSkills: aI = oA,
          publishQuests: KI = oA,
          publishQuestNotification: SI = oA,
          publishDungeons: fI = oA,
          publishCollections: GI = oA,
          publishMap: uI = oA,
          publishHud: TI = oA,
          publishPortalTransit: HI = oA,
          publishDailyReward: vI = oA,
          publishMailbox: cI = oA,
          publishQuestGraph: JI = oA,
          publishForge: BI = oA,
          publishSmuggler: hI = oA,
          publishKeepersChair: pI = oA,
          publishReachLog: zI = oA,
          publishLampLight: dI = oA,
          publishMagmaward: wI = oA,
          publishGlowtide: mI = oA,
          publishGlowMeter: UI = oA,
          publishHushWait: sI = oA,
          publishPassage: WI = oA,
          publishTideCharts: FI = oA,
          publishRegulars: lI = oA,
          publishHiddenWaters: nI = oA,
          publishDialogue: DI = oA,
          publishAutographs: OI = oA,
          isLoadingScreenUp: MI = () => !1,
          onDailyRewardCoinLanded: NI = oA,
          onDailyRewardStarted: ZI = oA,
          onDailyRewardFinished: jI = oA,
          onDailyRewardItemLanded: QI = oA,
          onMailboxStarted: iI = oA,
          journeyStorage: VI = IX,
          requestTracking: EI = oA,
          requestTravel: xI = oA,
          requestDungeonEnter: YI = oA,
          requestQuestJump: rI = oA,
          requestQuestArrive: RI = oA,
          requestForge: qI = oA,
          requestSmuggle: tI = oA,
          requestKeepersChairAim: gI = oA,
          requestReachLogOpen: PI = oA,
          requestLampLight: bI = oA,
          requestDialogue: kI = oA
        } = II;
        this.navigation = void 0, this.map = void 0, this.compass = new CI, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = II => II, this.close = () => {
          for (const II of this.panels) II.close()
        }, this.setMenuOpen = AI, this.publishHud = TI, this.portalTransit = new Ce(HI, VI), this.magmaward = new zA(wI), this.glowtide = new CA(mI), this.glowMeter = new mA(UI), this.hushWait = new sA(sI), this.dailyReward = new Ue(vI, (() => MI() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (II => {
          this.quests.setNotificationsHeld(II)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), NI, ZI, jI, QI);
        const oI = II => {
          this.panels.some((II => II.isOpen())) || (II ? XI() : this.setMenuOpen(!1))
        };
        this.skills = new YL(aI, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), LI, void 0, void 0, oI), this.quests = new gL(KI, EI, LI, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, oI, SI), this.dungeons = new kL(fI, LI, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, oI, YI), this.collections = new pe(GI, LI, (() => {
          this.beforePanelOpen(this.collections)
        }), oI), this.map = new yI(uI, xI, LI, (() => {
          this.beforePanelOpen(this.map)
        }), oI), this.questGraph = new Ne(JI, LI, (() => {
          this.beforePanelOpen(this.questGraph)
        }), oI, rI, RI, VI), this.forge = new IA(BI, LI, (() => {
          this.beforePanelOpen(this.forge)
        }), oI, qI), this.smuggler = new AA(hI, LI, (() => {
          this.beforePanelOpen(this.smuggler)
        }), oI, tI), this.lampLight = new hA(dI, LI, bI), this.keepersChair = new uA(pI, LI, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (II => {
          this.lampLight.onChairClosed(), oI(II)
        }), gI), this.reachLog = new JA(zI, LI, (() => {
          this.beforePanelOpen(this.reachLog)
        }), oI, PI), this.passage = new fA(WI, LI, (() => {
          this.beforePanelOpen(this.passage)
        }), oI), this.tideCharts = new NA(FI, LI, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), oI), this.regulars = new VA(lI, LI, (() => {
          this.beforePanelOpen(this.regulars)
        }), (II => {
          this.regulars.takeReturnToReachLog() && !II && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), oI(II)
        })), this.hiddenWaters = new xA(nI), this.dialogue = new rA(DI, LI, (() => {
          this.beforePanelOpen(this.dialogue)
        }), oI, kI), this.autographs = new bA(OI, (() => {
          this.beforePanelOpen(this.autographs)
        }), oI), this.mailbox = new le(cI, (() => MI() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), iI), this.quests.translateWithIcons = null !== eI && void 0 !== eI ? eI : null, this.skills.onLevelUp = II => {
          this.quests.notify(II)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new EL(this.map, this.quests, this.compass, LI)
      }
      getHudSnapshot() {
        const II = this.hudSnapshot,
          LI = this.dailyReward.getHeldCoins();
        return null === II || LI <= 0 || !("hudPurseCoins" in II) ? II : {
          ...II,
          hudPurseCoins: Math.max(0, II.hudPurseCoins - LI)
        }
      }
      receiveHud(II) {
        this.hudSnapshot = II, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(II) {
        this.setMenuOpen(!0);
        const LI = II === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = II;
        for (const eI of this.panels) eI === II || LI && eI === this.reachLog || eI.close();
        this.openingPanel = null
      }
      setTranslator(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LI => this.resolveItemName(LI, II);
        this.quests.translateWithIcons = null !== eI && void 0 !== eI ? eI : null, this.navigation.setTranslator(II, LI), this.lampLight.setTranslator(II, LI), this.mailbox.setItemName(AI);
        for (const XI of this.panels) XI.setTranslator(II, LI, AI)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const II of this.panels) II.dispose()
      }
    }
    var eX = eI(1309),
      AX = eI.n(eX),
      XX = eI(26),
      aX = eI(42380),
      KX = eI(6254),
      SX = eI(2706),
      fX = eI(2492),
      GX = eI(9698),
      uX = eI(1438),
      yX = eI(1840),
      TX = eI(1336);

    function HX(II) {
      let {
        controller: LI,
        minimap: eI,
        children: AI
      } = II;
      const XI = (0, yX.m)(kA, LI.getHudSnapshot()),
        [aI, KI] = (0, mI.useState)(LI.skills.getSnapshot().overallLevel);
      (0, yX.i)(xL, (II => {
        KI(II.overallLevel)
      }));
      const SI = (0, mI.useRef)(null);
      (0, yX.i)(me, (II => {
        ! function(II, LI) {
          if (null === II || "function" !== typeof II.animate) return;
          const eI = LI ? 1.35 : 1.15;
          II.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${eI})`
          }, {
            transform: "scale(1)"
          }], {
            duration: LI ? 320 : 160,
            easing: "ease-out"
          }), II.classList.toggle("Receiving", !LI), LI && (II.classList.remove("Shine"), II.offsetWidth, II.classList.add("Shine"))
        }(SI.current, II)
      }));
      const {
        t: fI
      } = (0, uX.C)(), {
        isTouchScreen: GI
      } = (0, XX.n)(["isTouchScreen"]), [uI, yI] = (0, mI.useState)(null);
      return (0, KX.k)(uI, ".SkyblockRightHud"), null !== XI || eI ? (0, TX.jsx)(aX.h, {
        placement: "topRight",
        children: (0, TX.jsxs)("div", {
          className: AX()("SkyblockRightHud", {
            TouchScreen: GI
          }),
          children: [eI, null !== XI && (0, TX.jsxs)("div", {
            ref: yI,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in XI ? (0, TX.jsx)("div", {
              className: "SkyblockHudHelp",
              children: XI.hudHelpText
            }) : (0, TX.jsxs)(TX.Fragment, {
              children: [(0, TX.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, TX.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, TX.jsx)("strong", {
                    style: {
                      color: TI.x.cyanUiText
                    },
                    children: fI(XI.hudZoneNameKey)
                  }), null !== aI && (0, TX.jsx)("span", {
                    style: {
                      color: TI.x.goldUiText
                    },
                    children: fI("skyblockGame:level", {
                      level: (0, GX.i)(aI)
                    })
                  })]
                }), (0, TX.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: SI,
                  children: [(0, TX.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, TX.jsx)(SX.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, GX.i)(XI.hudPurseCoins)]
                })]
              }), XI.hudClockText.length > 0 && (0, TX.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, TX.jsx)(fX.b, {
                  text: XI.hudClockText
                })
              })]
            }), AI, "hudZoneNameKey" in XI && (0, TX.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var vX = eI(65878);

    function cX(II) {
      let {
        controller: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)();
      return (0, TX.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: LI.display.mountPlayer,
        title: eI("skyblockGame:mapYouAreHere"),
        children: (0, TX.jsx)(vX.d, {
          icon: "player"
        })
      })
    }
    const JX = eI(66084),
      BX = Object.fromEntries(JX.keys().map((II => [II.replace(/^\.\/(.*)\.png$/, "$1"), JX(II)])));

    function hX(II, LI) {
      var eI;
      return null !== (eI = BX[II]) && void 0 !== eI ? eI : BX[LI]
    }

    function pX(II) {
      let {
        imageKey: LI,
        fallbackImageKey: eI,
        geometryKey: AI,
        alt: XI,
        className: aI
      } = II;
      const [KI, SI] = (0, mI.useState)((() => function(II, LI) {
        return [{
          id: 0,
          imageKey: II,
          geometryKey: LI,
          phase: "shown"
        }]
      }(LI, AI))), fI = function(II, LI, eI) {
        const AI = II[II.length - 1];
        if (AI.imageKey === LI && AI.geometryKey === eI) return II;
        const XI = {
          id: AI.id + 1,
          imageKey: LI,
          geometryKey: eI,
          phase: "entering"
        };
        return AI.geometryKey === eI ? [{
          ...AI,
          phase: "leaving"
        }, XI] : [XI]
      }(KI, LI, AI);
      return fI !== KI && SI(fI), (0, TX.jsx)(TX.Fragment, {
        children: fI.map((II => (0, TX.jsx)("img", {
          className: AX()("SkyblockMapTerrainImage", aI, {
            Entering: "entering" === II.phase,
            Leaving: "leaving" === II.phase
          }),
          src: hX(II.imageKey, eI),
          alt: "leaving" === II.phase ? "" : XI,
          onAnimationEnd: () => {
            SI((LI => function(II, LI) {
              return II.flatMap((II => II.id !== LI ? [II] : "leaving" === II.phase ? [] : [{
                ...II,
                phase: "shown"
              }]))
            }(LI, II.id)))
          }
        }, II.id)))
      })
    }
    var zX = eI(6828),
      dX = eI(1853);

    function CX(II) {
      if ("Tab" !== II.key) return;
      const LI = Array.from(II.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        eI = LI.indexOf(document.activeElement);
      var AI;
      if (II.shiftKey && eI <= 0) II.preventDefault(), null === (AI = LI.at(-1)) || void 0 === AI || AI.focus();
      else if (!II.shiftKey && (-1 === eI || eI === LI.length - 1)) {
        var XI;
        II.preventDefault(), null === (XI = LI[0]) || void 0 === XI || XI.focus()
      }
    }

    function wX() {
      const II = (0, mI.useRef)(null);
      return (0, mI.useCallback)((LI => {
        var eI;
        LI ? (II.current = document.activeElement, LI.focus()) : null === (eI = II.current) || void 0 === eI || eI.focus()
      }), [])
    }

    function mX(II) {
      let {
        percent: LI,
        label: eI,
        levelUpToken: AI,
        colour: XI
      } = II;
      return (0, TX.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": eI,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": LI,
        "aria-valuetext": eI,
        children: [(0, TX.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${LI/100})`
          }
        }), null !== AI && void 0 !== AI && (0, TX.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": XI
          }
        }, AI)]
      })
    }

    function UX(II) {
      let {
        mount: LI
      } = II;
      return (0, TX.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: LI,
        hidden: !0,
        children: (0, TX.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, TX.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, TX.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function sX(II, LI, eI, AI) {
      (0, mI.useLayoutEffect)((() => {
        const XI = II.current;
        if (!eI || null === LI || void 0 === LI || !LI.local || !XI) return;
        const aI = Array.from(XI.querySelectorAll(".SkyblockMapNode")),
          KI = [...LI.points, ...LI.portals],
          SI = () => {
            const II = XI.clientWidth,
              eI = XI.clientHeight,
              SI = aI.map(((XI, aI) => {
                const SI = KI[aI];
                return {
                  id: SI.id,
                  portal: aI >= LI.points.length,
                  x: SI.position[0] * II / 100,
                  y: SI.position[1] * eI / 100,
                  width: XI.offsetWidth / AI,
                  height: XI.offsetHeight / AI
                }
              })),
              fI = new Map(KI.map(((II, LI) => [II.id, aI[LI]])));
            for (const LI of function(II, LI, eI) {
                const AI = [],
                  XI = [...II].sort(((II, LI) => Number(LI.portal) - Number(II.portal) || II.id.localeCompare(LI.id)));
                for (const aI of XI) {
                  const II = II => Math.max(aI.width / 2, Math.min(LI - aI.width / 2, II)),
                    XI = II => Math.max(aI.height / 2, Math.min(eI - aI.height / 2, II)),
                    KI = [II(aI.x)],
                    SI = [XI(aI.y)];
                  for (const LI of AI) KI.push(II(LI.x - (LI.width + aI.width) / 2 - 4), II(LI.x + (LI.width + aI.width) / 2 + 4)), SI.push(XI(LI.y - (LI.height + aI.height) / 2 - 4), XI(LI.y + (LI.height + aI.height) / 2 + 4));
                  let fI = {
                      ...aI,
                      x: KI[0],
                      y: SI[0]
                    },
                    GI = 1 / 0,
                    uI = 1 / 0;
                  for (const LI of new Set(KI))
                    for (const II of new Set(SI)) {
                      let eI = 0;
                      for (const KI of AI) eI += Math.max(0, (aI.width + KI.width) / 2 + 4 - Math.abs(LI - KI.x)) * Math.max(0, (aI.height + KI.height) / 2 + 4 - Math.abs(II - KI.y));
                      const XI = (LI - aI.x) ** 2 + (II - aI.y) ** 2;
                      (eI < GI || eI === GI && XI < uI) && (fI = {
                        ...aI,
                        x: LI,
                        y: II
                      }, GI = eI, uI = XI)
                    }
                  AI.push(fI)
                }
                return AI
              }(SI, II, eI)) {
              const II = fI.get(LI.id);
              II.style.left = `${LI.x}px`, II.style.top = `${LI.y}px`
            }
          };
        SI();
        const fI = new ResizeObserver(SI);
        fI.observe(XI);
        for (const II of aI) fI.observe(II);
        return () => {
          fI.disconnect()
        }
      }), [II, LI, eI, AI])
    }
    var WX = eI(65870),
      FX = eI(65858);

    function lX(II) {
      var LI, eI, AI, XI;
      let {
        controller: aI,
        navigation: KI
      } = II;
      const SI = (0, yX.m)(uI, aI.getSnapshot()),
        {
          t: fI
        } = (0, uX.C)(),
        GI = wX(),
        yI = SI.presentation,
        TI = (0, mI.useRef)(null),
        HI = (0, mI.useRef)(null),
        vI = Boolean(SI.open && (null === yI || void 0 === yI ? void 0 : yI.local) && yI.background),
        cI = (0, WX.e)(TI, vI, `${SI.open}|${SI.tab}|${null===yI||void 0===yI||null===(LI=yI.background)||void 0===LI?void 0:LI.geometryKey}`, null !== (eI = null === yI || void 0 === yI || null === (AI = yI.background) || void 0 === AI ? void 0 : AI.ratio) && void 0 !== eI ? eI : 2);
      if (sX(HI, yI, SI.open, cI.view.zoom), !yI || !SI.open) return null;
      const JI = yI.local ? yI.background : null,
        BI = {
          "--map-ratio": String(null !== (XI = null === JI || void 0 === JI ? void 0 : JI.ratio) && void 0 !== XI ? XI : 2),
          backgroundColor: null === JI || void 0 === JI ? void 0 : JI.colour
        },
        hI = {
          "--map-zoom": String(cI.view.zoom),
          transform: `translate(${100*cI.view.x}%, ${100*cI.view.y}%) scale(${cI.view.zoom})`
        };
      return (0, TX.jsx)(zX.b, {
        show: SI.open,
        close: aI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: GI,
          onKeyDown: CX,
          children: [(0, TX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TX.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, TX.jsx)("h2", {
                id: "skyblockMapTitle",
                children: fI("skyblockGame:map")
              }), yI.minimap && (0, TX.jsx)("p", {
                children: yI.minimap.caption
              })]
            }), (0, TX.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((II => (0, TX.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": II === SI.tab ? "true" : void 0,
                className: AX()({
                  Selected: II === SI.tab
                }),
                "aria-pressed": II === SI.tab,
                onClick: () => {
                  aI.selectTab(II)
                },
                children: fI("local" === II ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, II)))
            }), (0, TX.jsx)(dX.i, {
              padIgnore: !0,
              onClick: aI.dismiss
            })]
          }), (0, TX.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, TX.jsxs)("div", {
              ref: TI,
              className: AX()("SkyblockMapCanvas", {
                Local: yI.local,
                Overview: !yI.local,
                Zoomed: cI.view.zoom > 1
              }),
              style: BI,
              children: [(0, TX.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: vI ? hI : void 0,
                children: (0, TX.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: HI,
                  children: [JI && (0, TX.jsx)(pX, {
                    className: "SkyblockMapTerrain",
                    imageKey: JI.imageKey,
                    fallbackImageKey: JI.fallbackImageKey,
                    geometryKey: JI.geometryKey,
                    alt: JI.label
                  }), yI.local && (0, TX.jsx)(UX, {
                    mount: KI.display.mountMapSearchArea
                  }), !yI.local && (0, TX.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: yI.connections.map((II => (0, TX.jsx)("line", {
                      className: AX()({
                        Explored: II.explored
                      }),
                      x1: II.start[0],
                      y1: II.start[1],
                      x2: II.end[0],
                      y2: II.end[1]
                    }, II.id)))
                  }), yI.points.map((II => {
                    const LI = !yI.local && II.thumbnail ? BX[II.thumbnail] : void 0;
                    return (0, TX.jsxs)("div", {
                      className: AX()("SkyblockMapNode", {
                        Current: II.current
                      }),
                      style: {
                        left: `${II.position[0]}%`,
                        top: `${II.position[1]}%`
                      },
                      children: [(0, TX.jsxs)(dX.f, {
                        className: AX()("SkyblockMapPin", {
                          Unknown: !II.visited,
                          Current: II.current
                        }),
                        disabled: SI.pending,
                        onClick: () => {
                          aI.travel(II.travelKind, II.travelId)
                        },
                        children: [LI && (0, TX.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: LI,
                          alt: ""
                        }), !LI && (0, TX.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, TX.jsx)(vX.d, {
                            icon: II.icon
                          })
                        }), (0, TX.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: II.name
                        })]
                      }), II.current && (0, TX.jsx)("span", {
                        className: AX()("SkyblockMapHereBadge", {
                          Above: II.position[1] > 50
                        }),
                        children: fI("skyblockGame:mapYouAreHere")
                      })]
                    }, II.id)
                  })), yI.portals.map((II => (0, TX.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${II.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${II.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, TX.jsxs)(dX.f, {
                      className: "SkyblockMapPin",
                      disabled: SI.pending,
                      onClick: () => {
                        aI.travel(II.travelKind, II.travelId)
                      },
                      children: [(0, TX.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: II.colour
                        },
                        "aria-hidden": "true",
                        children: (0, TX.jsx)(vX.d, {
                          icon: II.icon
                        })
                      }), (0, TX.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: II.name
                      })]
                    })
                  }, II.id))), yI.local && (0, TX.jsx)(cX, {
                    controller: KI
                  })]
                })
              }), vI && (0, TX.jsx)(FX.b, {
                zoom: cI,
                zoomInLabel: fI("skyblockGame:mapZoomIn"),
                zoomOutLabel: fI("skyblockGame:mapZoomOut")
              }), (0, TX.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: SI.feedback
              })]
            })
          }), (0, TX.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [yI.progress && (0, TX.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, TX.jsx)("span", {
                children: yI.progress
              }), (0, TX.jsx)(mX, {
                percent: yI.percent,
                label: yI.progress
              })]
            }), yI.noLandmarks && (0, TX.jsx)("span", {
              children: fI("skyblockGame:mapNoLandmarks")
            }), yI.canTravel && (0, TX.jsx)("span", {
              className: "SkyblockMapHint",
              children: fI("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function nX(II) {
      let {
        view: LI,
        controller: eI,
        navigation: AI
      } = II;
      const {
        t: XI
      } = (0, uX.C)(), {
        isTouchScreen: aI
      } = (0, XX.n)(["isTouchScreen"]);
      return (0, TX.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": XI("skyblockGame:mapLocal"),
        children: [aI && (0, TX.jsx)(dX.f, {
          className: "SkyblockMinimapOpen",
          onClick: eI.showLocal,
          children: XI("skyblockGame:map")
        }), (0, TX.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: LI.colour
          },
          children: [(0, TX.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: AI.display.mountTerrain,
            style: {
              width: LI.width,
              height: LI.height
            },
            children: [(0, TX.jsx)(pX, {
              imageKey: LI.imageKey,
              fallbackImageKey: LI.fallbackImageKey,
              geometryKey: LI.geometryKey,
              alt: LI.label
            }), (0, TX.jsx)(UX, {
              mount: AI.display.mountMinimapSearchArea
            }), LI.markers.map((II => (0, TX.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${II.position[0]}%`,
                top: `${II.position[1]}%`,
                color: II.colour
              },
              title: II.name,
              children: (0, TX.jsx)(vX.d, {
                icon: II.icon
              })
            }, II.id)))]
          }), (0, TX.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: XI("skyblockGame:mapYouAreHere"),
            children: (0, TX.jsx)(vX.d, {
              icon: "player"
            })
          })]
        }), (0, TX.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: LI.caption
        })]
      })
    }

    function DX(II) {
      let {
        controller: LI
      } = II;
      return (0, TX.jsxs)("div", {
        className: "SkyblockCompass",
        ref: LI.display.mountCompass,
        children: [(0, TX.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, TX.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, TX.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function OX(II) {
      let {
        controller: LI,
        surface: eI
      } = II;
      const {
        t: AI
      } = (0, uX.C)(), XI = (0, yX.m)(xL, LI.getSnapshot()), aI = wX();
      return XI.enabled ? (0, TX.jsxs)(TX.Fragment, {
        children: ["hud" === eI && (0, TX.jsx)(aX.h, {
          placement: "statBars",
          children: XI.hud && (0, TX.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": XI.hud.colour
            },
            children: [(0, TX.jsx)(mX, {
              percent: XI.hud.skill.percent,
              label: XI.hud.skill.xp,
              levelUpToken: XI.hud.levelUpToken,
              colour: XI.hud.colour
            }), (0, TX.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, TX.jsxs)("span", {
                children: [XI.hud.skill.label, " \xb7 ", XI.hud.skill.level]
              }), (0, TX.jsx)("span", {
                children: XI.hud.gain
              })]
            })]
          })
        }), "hud" === eI && (0, TX.jsx)(aX.h, {
          children: XI.hud && (0, TX.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, TX.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, TX.jsx)("strong", {
                children: XI.hud.skill.label
              }), (0, TX.jsx)("span", {
                children: XI.hud.gain
              })]
            }), (0, TX.jsx)(mX, {
              percent: XI.hud.skill.percent,
              label: XI.hud.skill.xp,
              levelUpToken: XI.hud.levelUpToken,
              colour: XI.hud.colour
            }), (0, TX.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, TX.jsx)("span", {
                children: XI.hud.skill.level
              }), (0, TX.jsx)("span", {
                children: XI.hud.skill.xp
              })]
            })]
          })
        }), "menu" === eI && (0, TX.jsx)(zX.b, {
          show: XI.open,
          close: LI.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, TX.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: aI,
            onKeyDown: CX,
            children: [(0, TX.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, TX.jsxs)("div", {
                children: [(0, TX.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: AI("skyblockGame:skills")
                }), (0, TX.jsx)("p", {
                  children: AI("skyblockGame:skillsIntro")
                })]
              }), (0, TX.jsx)(dX.i, {
                padIgnore: !0,
                onClick: LI.dismiss
              })]
            }), (0, TX.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, TX.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: XI.skills.map((II => (0, TX.jsxs)(dX.f, {
                  className: AX()("SkyblockSkillCard", {
                    Selected: II.selected
                  }),
                  ariaPressed: II.selected,
                  onClick: () => {
                    LI.select(II.id)
                  },
                  children: [(0, TX.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, TX.jsx)(SX.b, {
                      itemName: II.icon,
                      amount: 0
                    })
                  }), (0, TX.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, TX.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, TX.jsx)("strong", {
                        children: II.label
                      }), (0, TX.jsx)("span", {
                        children: II.level
                      })]
                    }), (0, TX.jsx)(mX, {
                      percent: II.percent,
                      label: `${II.label}: ${II.xp}`
                    }), (0, TX.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: II.xp
                    })]
                  })]
                }, II.id)))
              }), XI.detail && (0, TX.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, TX.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, TX.jsx)(SX.b, {
                    itemName: XI.detail.icon,
                    amount: 0
                  })
                }), (0, TX.jsx)("h3", {
                  children: XI.detail.label
                }), (0, TX.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: XI.detail.level
                }), (0, TX.jsx)("p", {
                  children: XI.detail.description
                }), (0, TX.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, TX.jsx)("strong", {
                    children: AI("skyblockGame:currentBenefit")
                  }), (0, TX.jsx)("span", {
                    children: XI.detail.benefit
                  })]
                }), (0, TX.jsx)(mX, {
                  percent: XI.detail.percent,
                  label: XI.detail.xp
                }), (0, TX.jsx)("p", {
                  children: XI.detail.xp
                }), (0, TX.jsx)("h4", {
                  children: AI("skyblockGame:earnXp")
                }), (0, TX.jsx)("ul", {
                  children: XI.detail.sources.map((II => (0, TX.jsx)("li", {
                    children: II
                  }, II)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var MX = eI(1745),
      NX = eI(7723),
      ZX = eI(435);

    function jX(II) {
      let {
        item: LI
      } = II;
      return (0, TX.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, TX.jsx)(SX.b, {
          itemName: LI,
          amount: 0
        })
      })
    }

    function QX(II) {
      let {
        name: LI,
        percent: eI,
        progress: AI
      } = II;
      return (0, TX.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, TX.jsx)(mX, {
          percent: eI,
          label: `${(0,ZX.Qb)(LI)}: ${AI}`
        }), (0, TX.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: AI
        })]
      })
    }

    function iX(II) {
      let {
        subquests: LI,
        showDescriptions: eI = !1
      } = II;
      return (0, TX.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: LI.map((II => {
          const LI = eI && "completed" === II.status,
            AI = (0, TX.jsxs)("li", {
              className: AX()("SkyblockQuestStep", II.status, {
                JustFinished: II.justFinished,
                JustUnlocked: II.justUnlocked
              }),
              tabIndex: LI ? 0 : void 0,
              children: [null !== II.iconItem && (0, TX.jsx)(jX, {
                item: II.iconItem
              }), null === II.iconItem && (0, TX.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === II.status ? "\u2713" : "skipped" === II.status ? "\u2212" : "\u25cb"
              }), (0, TX.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, TX.jsx)("strong", {
                  children: (0, TX.jsx)(NX.d, {
                    text: II.name
                  })
                }), eI && !LI && (0, TX.jsx)("span", {
                  children: (0, TX.jsx)(NX.d, {
                    text: II.description
                  })
                }), null !== II.barPercent && (0, TX.jsx)(QX, {
                  name: II.name,
                  percent: II.barPercent,
                  progress: II.progress
                }), null === II.barPercent && !LI && (0, TX.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: II.statusLabel
                })]
              })]
            }, II.id);
          return LI ? (0, TX.jsx)(MX.c, {
            delayShow: 200,
            tooltipInner: (0, TX.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, TX.jsx)("span", {
                children: (0, TX.jsx)(NX.d, {
                  text: II.description
                })
              }), (0, TX.jsx)("strong", {
                children: II.statusLabel
              })]
            }),
            children: AI
          }, II.id) : AI
        }))
      })
    }

    function VX(II) {
      let {
        quest: LI,
        select: eI
      } = II;
      const {
        t: AI
      } = (0, uX.C)(), XI = LI.focusStep;
      return (0, TX.jsxs)(dX.f, {
        className: AX()("SkyblockQuestCard", {
          Selected: LI.selected,
          Tracked: LI.tracked
        }),
        onClick: () => {
          eI(LI.id)
        },
        children: [(0, TX.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, TX.jsx)("strong", {
            children: (0, TX.jsx)(NX.d, {
              text: LI.name
            })
          }), LI.tracked && (0, TX.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: AI("skyblockGame:currentQuest")
          })]
        }), XI && (0, TX.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== XI.iconItem && (0, TX.jsx)(jX, {
            item: XI.iconItem
          }), (0, TX.jsx)(QX, {
            name: XI.name,
            percent: XI.barPercent,
            progress: XI.progress
          })]
        }), (0, TX.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: LI.progress
        })]
      })
    }

    function EX(II) {
      let {
        controller: LI,
        surface: eI
      } = II;
      const AI = (0, yX.m)(qL, LI.getSnapshot()),
        {
          t: XI
        } = (0, uX.C)(),
        aI = wX();
      return AI.enabled ? (0, TX.jsxs)(TX.Fragment, {
        children: ["hud" === eI && (0, TX.jsx)(TX.Fragment, {
          children: AI.tracked && (0, TX.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: RL,
            children: (0, TX.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [AI.trackedStepPulse > 0 && (0, TX.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, AI.trackedStepPulse), (0, TX.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: XI("skyblockGame:currentQuest")
              }), (0, TX.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, TX.jsx)("strong", {
                  children: (0, TX.jsx)(NX.d, {
                    text: AI.tracked.name
                  })
                }), null !== AI.tracked.clock && (0, TX.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: AI.tracked.clock
                })]
              }), (0, TX.jsx)(iX, {
                subquests: AI.tracked.subquests
              })]
            })
          })
        }), "menu" === eI && (0, TX.jsx)(zX.b, {
          show: AI.open,
          close: LI.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, TX.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: aI,
            onKeyDown: CX,
            children: [(0, TX.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, TX.jsx)("div", {
                children: (0, TX.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: XI("skyblockGame:quests")
                })
              }), (0, TX.jsx)(dX.i, {
                padIgnore: !0,
                onClick: LI.dismiss
              })]
            }), (0, TX.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, TX.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, TX.jsx)("h3", {
                  children: XI("skyblockGame:current")
                }), 0 === AI.active.length && (0, TX.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: XI("skyblockGame:noActiveQuests")
                }), AI.active.map((II => (0, TX.jsx)(VX, {
                  quest: II,
                  select: LI.select
                }, II.id))), (0, TX.jsx)("h3", {
                  children: (0, TX.jsxs)("button", {
                    type: "button",
                    className: AX()("SkyblockQuestSectionToggle", {
                      Expanded: AI.completedExpanded
                    }),
                    "aria-expanded": AI.completedExpanded,
                    onClick: LI.toggleCompleted,
                    children: [(0, TX.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), XI("skyblockGame:completed"), (0, TX.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: AI.completed.length
                    })]
                  })
                }), AI.completedExpanded && 0 === AI.completed.length && (0, TX.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: XI("skyblockGame:noCompletedQuests")
                }), AI.completedExpanded && AI.completed.map((II => (0, TX.jsx)(VX, {
                  quest: II,
                  select: LI.select
                }, II.id)))]
              }), AI.detail && (0, TX.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [AI.detail.completed && (0, TX.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: XI("skyblockGame:completedQuest")
                }), (0, TX.jsx)("h3", {
                  children: (0, TX.jsx)(NX.d, {
                    text: AI.detail.name
                  })
                }), (0, TX.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, TX.jsx)(NX.d, {
                    text: AI.detail.description
                  })
                }), (0, TX.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [AI.detail.progress, null !== AI.detail.clock && (0, TX.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: AI.detail.clock
                  })]
                }), (0, TX.jsx)(iX, {
                  subquests: AI.detail.subquests,
                  showDescriptions: !0
                }), AI.detail.tracked && (0, TX.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: AI.detail.trackLabel
                }), !AI.detail.completed && !AI.detail.tracked && (0, TX.jsx)(dX.k, {
                  onClick: LI.trackSelected,
                  disabled: !AI.detail.canTrack,
                  children: AI.detail.trackLabel
                }), AI.detail.canViewDialogue && (0, TX.jsx)(dX.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: LI.viewDialogue,
                  children: XI("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var xX = eI(1771),
      YX = eI(4419);

    function rX(II, LI, eI, AI, XI) {
      const aI = II => "linear" === XI ? II : {
          Da: XI,
          point: II
        },
        KI = {};
      for (const [SI, fI] of AI)
        for (const [LI, eI] of Object.entries(II(SI, fI, aI))) KI[LI] ??= {
          timeline: []
        }, KI[LI].timeline.push(eI);
      return {
        sa: LI,
        loop: eI,
        Fa: KI
      }
    }
    const RX = .547,
      qX = .022,
      tX = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      gX = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function PX(II, LI, eI) {
      const {
        drop: AI = 0,
        shift: XI = 0,
        torso: aI = 0,
        nod: KI = 0,
        tilt: SI = 0,
        legs: fI = [0, 0],
        arms: GI = 0,
        spread: uI = 0
      } = LI, yI = RX * Math.cos(aI) - qX * Math.sin(aI), TI = RX * Math.sin(aI) + qX * Math.cos(aI), HI = eI([0, -AI, XI]);
      return {
        LowerBody: {
          timeFraction: II,
          position: HI,
          rotation: eI([0, 0, 0])
        },
        UpperBody: {
          timeFraction: II,
          position: HI,
          rotation: eI([aI, 0, SI])
        },
        HeadMesh: {
          timeFraction: II,
          position: eI([0, yI - RX - AI, TI - qX + XI]),
          rotation: eI([aI + KI, 0, SI])
        },
        LegLeftMesh: {
          timeFraction: II,
          rotation: eI([fI[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: II,
          rotation: eI([fI[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: II,
          rotation: eI([GI, 0, uI])
        },
        ArmRightMesh: {
          timeFraction: II,
          rotation: eI([GI, 0, -uI])
        }
      }
    }

    function bX(II, LI, eI) {
      return rX(PX, II, LI, eI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function kX(II) {
      return "number" === typeof II ? [II, II] : II
    }

    function oX(II, LI, eI) {
      const {
        rise: AI = 0,
        shift: XI = 0,
        torso: aI = 0,
        twist: KI = 0,
        tilt: SI = 0,
        nod: fI = 0,
        cock: GI = 0,
        arms: uI = 0,
        spread: yI = 0
      } = LI, [TI, HI] = kX(uI), [vI, cI] = kX(yI);
      return {
        TorsoNode: {
          timeFraction: II,
          position: eI([0, AI, XI]),
          rotation: eI([aI, KI, SI])
        },
        HeadMesh: {
          timeFraction: II,
          rotation: eI([fI, 0, GI])
        },
        ArmLeftMesh: {
          timeFraction: II,
          rotation: eI([TI, 0, vI])
        },
        ArmRightMesh: {
          timeFraction: II,
          rotation: eI([HI, 0, -cI])
        }
      }
    }
    const Ia = [1.0625, -1, 0];

    function La(II) {
      return "number" === typeof II ? [II, II] : II
    }

    function ea(II, LI, eI) {
      const {
        drop: AI = 0,
        shift: XI = 0,
        torso: aI = 0,
        tilt: KI = 0,
        nod: SI = 0,
        cock: fI = 0,
        legs: GI = [0, 0],
        arms: uI = 0,
        spread: yI = 0
      } = LI, [TI, HI] = La(uI), [vI, cI] = La(yI), JI = -aI, BI = -KI, [hI, pI, zI] = function(II, LI) {
        const [eI, AI, XI] = [-Ia[0], Ia[1], -Ia[2]], aI = eI * Math.cos(LI) - AI * Math.sin(LI), KI = eI * Math.sin(LI) + AI * Math.cos(LI);
        return [aI - eI, -(KI * Math.cos(II) - XI * Math.sin(II) - AI), KI * Math.sin(II) + XI * Math.cos(II) - XI]
      }(JI, BI), dI = eI([0, -AI, XI]);
      return {
        TorsoNode: {
          timeFraction: II,
          position: eI([hI, pI - AI, zI + XI]),
          rotation: eI([JI, 0, BI])
        },
        HeadMesh: {
          timeFraction: II,
          rotation: eI([-SI, 0, -fI])
        },
        ArmLeftMesh: {
          timeFraction: II,
          rotation: eI([-TI, 0, -vI])
        },
        ArmRightMesh: {
          timeFraction: II,
          rotation: eI([-HI, 0, cI])
        },
        LegLeftMesh: {
          timeFraction: II,
          position: dI,
          rotation: eI([-GI[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: II,
          position: dI,
          rotation: eI([-GI[1], 0, 0])
        }
      }
    }
    var Aa = eI(42056),
      Xa = eI(65611),
      aa = eI(42047);

    function Ka(II, LI, eI) {
      var AI, XI;
      const aI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return II + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - II) * eI
        },
        [KI, SI] = null !== (AI = II.legs) && void 0 !== AI ? AI : [0, 0],
        [fI, GI] = null !== (XI = LI.legs) && void 0 !== XI ? XI : [0, 0];
      return {
        drop: aI(II.drop, LI.drop),
        shift: aI(II.shift, LI.shift),
        torso: aI(II.torso, LI.torso),
        nod: aI(II.nod, LI.nod),
        tilt: aI(II.tilt, LI.tilt),
        legs: [aI(KI, fI), aI(SI, GI)],
        arms: aI(II.arms, LI.arms),
        spread: aI(II.spread, LI.spread)
      }
    }
    const Sa = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      fa = bX(4400, !0, [
        [0, Sa],
        [.16, {
          ...Sa,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, Sa],
        [.44, {
          ...Sa,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Ka(Sa, tX, .7)],
        [.66, Ka(Sa, tX, .78)],
        [.74, Ka(Sa, gX, .65)],
        [.86, {
          ...Sa,
          drop: .14
        }],
        [1, Sa]
      ], "catmull-rom-spline"),
      Ga = {
        ...Sa,
        drop: .14,
        torso: .3,
        spread: .4
      },
      ua = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      ya = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Ta = {
        caveGolem: fa,
        magmaGolem: bX(3600, !0, [
          [0, Ga],
          [.12, {
            ...Ga,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...Ga,
            tilt: -.08
          }],
          [.4, {
            ...Ga,
            tilt: .06,
            drop: .11
          }],
          [.52, Ka(Ga, tX, .9)],
          [.62, Ka(Ga, gX, .8)],
          [.7, Ka(Ga, gX, .45)],
          [.78, Ka(Ga, gX, .85)],
          [.9, {
            ...Ga,
            drop: .17
          }],
          [1, Ga]
        ], "catmull-rom-spline"),
        frostWraith: function(II, LI, eI) {
          return rX(oX, II, LI, eI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, ua],
          [.14, {
            ...ua,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...ua,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...ua,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...ua,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...ua,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...ua,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...ua,
            rise: .16,
            tilt: -.04
          }],
          [1, ua]
        ], "catmull-rom-spline"),
        tikiTerror: function(II, LI, eI) {
          return rX(ea, II, LI, eI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, ya],
          [.16, {
            ...ya,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, ya],
          [.44, {
            ...ya,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.56, {
            drop: -.03,
            torso: -.28,
            nod: -.48,
            legs: [-.12, .12],
            arms: -1.45,
            spread: 1.1
          }],
          [.64, {
            drop: -.03,
            torso: -.32,
            tilt: .05,
            nod: -.52,
            legs: [-.12, .12],
            arms: -1.5,
            spread: 1.2
          }],
          [.72, {
            drop: -.03,
            torso: -.28,
            tilt: -.05,
            nod: -.48,
            legs: [-.12, .12],
            arms: -1.45,
            spread: 1.1
          }],
          [.86, {
            ...ya,
            drop: .1
          }],
          [1, ya]
        ], "catmull-rom-spline")
      },
      Ha = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      va = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      ca = Object.fromEntries(Object.entries(Ta).map((II => {
        let [LI, eI] = II;
        return [LI, (0, aa.d)((0, Aa.e)(eI), LI)]
      })));

    function Ja(II) {
      const LI = function(II) {
        var LI;
        const eI = (0, Xa.c)(II).poseRig;
        return null !== (LI = va[II]) && void 0 !== LI ? LI : void 0 === eI ? null : Ha[eI]
      }(II);
      return null === LI ? null : ca[LI]
    }

    function Ba(II) {
      return {
        "--difficulty-colour": II
      }
    }
    const ha = (0, mI.lazy)((() => (0, YX.d)(eI.e(291).then((() => eI(68111))), (II => II.MobPreview))));

    function pa(II) {
      var LI, eI, AI;
      let {
        picker: XI,
        controller: aI
      } = II;
      const {
        t: KI
      } = (0, uX.C)(), SI = wX(), {
        page: fI
      } = XI;
      return (0, TX.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: SI,
        onKeyDown: II => {
          "ArrowLeft" === II.key ? (II.preventDefault(), II.stopPropagation(), aI.previous()) : "ArrowRight" === II.key ? (II.preventDefault(), II.stopPropagation(), aI.next()) : CX(II)
        },
        style: Ba(fI.colour),
        children: [(0, TX.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, TX.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: XI.dungeonName
          }), (0, TX.jsx)(dX.i, {
            padIgnore: !0,
            onClick: aI.dismiss
          })]
        }), (0, TX.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, TX.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, TX.jsx)(dX.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !XI.canPrevious,
              onClick: aI.previous,
              children: (0, TX.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, TX.jsx)(xX.d, {
                  name: "angle-up"
                })
              })
            }), (0, TX.jsxs)("div", {
              className: AX()("SkyblockBossPickerBoss", {
                Locked: !fI.unlocked
              }),
              children: [null !== fI.bossMobType && (0, TX.jsx)(mI.Suspense, {
                fallback: (0, TX.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, TX.jsx)(ha, {
                  className: "SkyblockBossPickerModel",
                  mobType: fI.bossMobType,
                  variation: fI.bossMobVariation,
                  animation: null !== (LI = Ja(fI.bossMobType)) && void 0 !== LI ? LI : void 0
                })
              }), null === fI.bossMobType && (0, TX.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, TX.jsx)(dX.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !XI.canNext,
              onClick: aI.next,
              children: (0, TX.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, TX.jsx)(xX.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, TX.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, TX.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [fI.beaten && (0, TX.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), fI.label]
            }), (0, TX.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (eI = fI.bossName) && void 0 !== eI ? eI : "???"
            }), (0, TX.jsxs)("span", {
              className: AX()("SkyblockBossPickerRecord", {
                Locked: null !== fI.lockedHint
              }),
              children: [null !== fI.lockedHintHighlight && (0, TX.jsxs)(TX.Fragment, {
                children: [fI.lockedHintHighlight.before, (0, TX.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Ba(fI.lockedHintHighlight.colour),
                  children: [null !== fI.lockedHintHighlight.icon && (0, TX.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, TX.jsx)(SX.b, {
                      itemName: fI.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), fI.lockedHintHighlight.name]
                }), fI.lockedHintHighlight.after]
              }), null === fI.lockedHintHighlight && (null !== (AI = fI.lockedHint) && void 0 !== AI ? AI : fI.summary)]
            })]
          }), (0, TX.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: XI.pages.map((II => (0, TX.jsx)("span", {
              className: AX()("SkyblockBossPickerDot", {
                Current: II.current,
                Locked: !II.unlocked
              }),
              style: Ba(II.colour)
            }, II.difficulty)))
          }), (0, TX.jsx)(dX.n, {
            className: "SkyblockBossPickerFight",
            disabled: !fI.unlocked,
            onClick: aI.enter,
            children: KI("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function za(II) {
      let {
        dungeon: LI,
        select: eI
      } = II;
      return (0, TX.jsxs)(dX.f, {
        className: AX()("SkyblockDungeonCard", {
          Selected: LI.selected
        }),
        onClick: () => {
          eI(LI.id)
        },
        children: [(0, TX.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, TX.jsx)("strong", {
            children: LI.name
          }), (0, TX.jsx)("span", {
            children: LI.beatenSummary
          })]
        }), (0, TX.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: LI.difficulties.map((II => (0, TX.jsxs)("span", {
            className: AX()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: II.beaten
            }),
            style: Ba(II.colour),
            title: II.summary,
            children: [II.beaten && (0, TX.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), II.label]
          }, II.difficulty)))
        })]
      })
    }

    function da(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(bL, LI.getSnapshot()),
        {
          t: AI
        } = (0, uX.C)(),
        XI = wX();
      return eI.enabled ? (0, TX.jsxs)(zX.b, {
        show: eI.open,
        close: LI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [eI.picker && (0, TX.jsx)(pa, {
          picker: eI.picker,
          controller: LI
        }), !eI.picker && (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: XI,
          onKeyDown: CX,
          children: [(0, TX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: AI("skyblockGame:dungeons")
              }), (0, TX.jsx)("p", {
                children: AI("skyblockGame:dungeonsIntro")
              })]
            }), (0, TX.jsx)(dX.i, {
              padIgnore: !0,
              onClick: LI.dismiss
            })]
          }), (0, TX.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, TX.jsx)("div", {
              className: "SkyblockDungeonList",
              children: eI.dungeons.map((II => (0, TX.jsx)(za, {
                dungeon: II,
                select: LI.select
              }, II.id)))
            }), eI.detail && (0, TX.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, TX.jsx)("h3", {
                children: eI.detail.name
              }), (0, TX.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: eI.detail.difficulties.map((II => (0, TX.jsxs)("li", {
                  className: AX()("SkyblockDungeonRecord", {
                    Beaten: II.beaten
                  }),
                  children: [(0, TX.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Ba(II.colour),
                    children: [II.beaten && (0, TX.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), II.label]
                  }), (0, TX.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: II.summary
                  })]
                }, II.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Ca(II) {
      let {
        collection: LI,
        select: eI
      } = II;
      return (0, TX.jsxs)(dX.f, {
        className: AX()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: LI.selected,
          Locked: LI.locked
        }),
        ariaPressed: LI.selected,
        onClick: () => {
          eI(LI.id)
        },
        children: [(0, TX.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, TX.jsx)(SX.b, {
            itemName: LI.icon,
            amount: 0
          })
        }), (0, TX.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, TX.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, TX.jsx)("strong", {
              children: LI.name
            }), (0, TX.jsx)("span", {
              children: LI.tier
            })]
          }), (0, TX.jsx)(mX, {
            percent: LI.percent,
            label: `${LI.name}: ${LI.progress}`
          }), (0, TX.jsx)("span", {
            className: "SkyblockSkillXp",
            children: LI.progress
          })]
        })]
      })
    }

    function wa(II) {
      let {
        collection: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)();
      return (0, TX.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, TX.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, TX.jsx)(SX.b, {
            itemName: LI.icon,
            amount: 0
          })
        }), (0, TX.jsx)("h3", {
          children: LI.name
        }), (0, TX.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: LI.tier
        }), (0, TX.jsx)("p", {
          children: LI.locked ? eI("skyblockGame:collectionLocked") : LI.count
        }), null !== LI.nextReward && (0, TX.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, TX.jsx)("strong", {
            children: eI("skyblockGame:collectionNextReward")
          }), (0, TX.jsx)("span", {
            children: LI.nextReward
          })]
        }), (0, TX.jsx)(mX, {
          percent: LI.percent,
          label: LI.progress
        }), (0, TX.jsx)("p", {
          children: LI.progress
        })]
      })
    }

    function ma(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(he, LI.getSnapshot()),
        {
          t: AI
        } = (0, uX.C)(),
        XI = wX();
      return eI.enabled ? (0, TX.jsx)(zX.b, {
        show: eI.open,
        close: LI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: XI,
          onKeyDown: CX,
          children: [(0, TX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: AI("skyblockGame:collections")
              }), (0, TX.jsxs)("p", {
                children: [AI("skyblockGame:collectionsIntro"), " ", eI.tiersUnlocked]
              })]
            }), (0, TX.jsx)(dX.i, {
              padIgnore: !0,
              onClick: LI.dismiss
            })]
          }), (0, TX.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: eI.categories.map((II => (0, TX.jsxs)(dX.f, {
              className: AX()("SkyblockCollectionCategory", {
                Selected: II.selected
              }),
              ariaPressed: II.selected,
              padTabSelected: II.selected,
              onClick: () => {
                LI.selectCategory(II.id)
              },
              children: [(0, TX.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, TX.jsx)(SX.b, {
                  itemName: II.icon,
                  amount: 0
                })
              }), (0, TX.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, TX.jsx)("strong", {
                  children: II.label
                }), (0, TX.jsx)("span", {
                  children: II.tiers
                })]
              })]
            }, II.id)))
          }), (0, TX.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, TX.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: eI.collections.map((II => (0, TX.jsx)(Ca, {
                collection: II,
                select: LI.select
              }, II.id)))
            }), eI.detail && (0, TX.jsx)(wa, {
              collection: eI.detail
            })]
          })]
        })
      }) : null
    }
    const Ua = ["completed", "active", "available", "locked"],
      sa = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function Wa(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(ne, LI.getSnapshot()),
        {
          t: AI
        } = (0, uX.C)(),
        XI = wX();
      return eI.enabled ? (0, TX.jsx)(zX.b, {
        show: eI.open,
        close: LI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: XI,
          onKeyDown: CX,
          children: [(0, TX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: AI("skyblockDevQuests:title")
              }), (0, TX.jsx)("p", {
                children: AI("skyblockDevQuests:intro")
              })]
            }), (0, TX.jsx)(dX.i, {
              onClick: LI.dismiss
            })]
          }), (0, TX.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Ua.map((II => (0, TX.jsx)("span", {
              className: AX()("SkyblockQuestGraphLegendState", II),
              children: AI(`skyblockDevQuests:state_${II}`)
            }, II))), sa.map((II => (0, TX.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, TX.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, TX.jsx)("line", {
                  className: AX()("SkyblockQuestGraphEdge", II),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), AI(`skyblockDevQuests:edge_${II}`)]
            }, II)))]
          }), (0, TX.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, TX.jsxs)("div", {
              className: AX()("SkyblockQuestGraphCanvas", {
                Planning: eI.planning
              }),
              style: {
                width: eI.width,
                height: eI.height
              },
              children: [(0, TX.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: eI.width,
                height: eI.height,
                "aria-hidden": "true",
                children: [(0, TX.jsx)("defs", {
                  children: (0, TX.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, TX.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), eI.edges.map((II => (0, TX.jsx)("path", {
                  className: AX()("SkyblockQuestGraphEdge", II.kind, {
                    InPlan: II.inPlan
                  }),
                  d: II.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, II.key)))]
              }), eI.nodes.map((II => (0, TX.jsxs)("button", {
                type: "button",
                className: AX()("SkyblockQuestGraphNode", II.state, {
                  InPlan: II.inPlan,
                  Hovered: II.hovered
                }),
                style: {
                  left: II.left,
                  top: II.top,
                  width: 190,
                  height: 52
                },
                title: II.id,
                onMouseEnter: () => {
                  LI.hover(II.id)
                },
                onMouseLeave: () => {
                  LI.hover(null)
                },
                onFocus: () => {
                  LI.hover(II.id)
                },
                onBlur: () => {
                  LI.hover(null)
                },
                onClick: () => {
                  LI.jump(II.id)
                },
                children: [(0, TX.jsx)("strong", {
                  children: II.name
                }), (0, TX.jsx)("span", {
                  children: II.detail
                })]
              }, II.id)))]
            })
          })]
        })
      }) : null
    }
    const Fa = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      la = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${re}ms`,
        "--forge-duration": "2150ms"
      },
      na = Array.from({
        length: 18
      }, ((II, LI) => ({
        "--ember-left": `${(4+92*(.618034*LI%1)).toFixed(1)}%`,
        "--ember-size": 3 + LI % 3 * 2 + "px",
        "--ember-drift": 14 * (LI % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*LI%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*LI%8).toFixed(2)}s`
      })));

    function Da(II) {
      if (II.style.removeProperty("--part-size"), null === II.parentElement || "wrap" === getComputedStyle(II.parentElement).flexWrap) return;
      const LI = [...II.children],
        eI = getComputedStyle(II),
        AI = parseFloat(eI.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        XI = (II.clientHeight - parseFloat(eI.rowGap) * (LI.length - 1)) / LI.length,
        aI = LI.map((II => {
          const LI = getComputedStyle(II),
            eI = II.querySelector("h3"),
            aI = II.querySelector(".SkyblockForgeParts");
          if (null === eI || null === aI) return AI;
          const KI = XI - parseFloat(LI.paddingTop) - parseFloat(LI.paddingBottom) - eI.offsetHeight - parseFloat(getComputedStyle(eI).marginBottom),
            SI = parseFloat(getComputedStyle(aI).columnGap),
            fI = aI.children.length;
          let GI = 0;
          for (let AI = 1; AI <= fI; AI++) {
            const II = Math.ceil(fI / AI);
            GI = Math.max(GI, Math.min((aI.clientWidth - SI * (AI - 1)) / AI, (KI - SI * (II - 1)) / II))
          }
          return GI
        }));
      II.style.setProperty("--part-size", `${Math.floor(Math.max(AI,Math.min(...aI)))}px`)
    }

    function Oa(II) {
      var LI, eI, AI, XI, aI;
      let {
        controller: KI
      } = II;
      const SI = (0, yX.m)(ke, KI.getSnapshot()),
        {
          t: fI
        } = (0, uX.C)(),
        GI = wX(),
        uI = function() {
          const II = (0, mI.useRef)(null),
            LI = (0, mI.useRef)(null);
          return (0, mI.useLayoutEffect)((() => {
            null !== II.current && Da(II.current)
          })), (0, mI.useCallback)((eI => {
            var AI;
            null === (AI = LI.current) || void 0 === AI || AI.disconnect(), LI.current = null, II.current = eI, null !== eI && (LI.current = new ResizeObserver((() => {
              Da(eI)
            })), LI.current.observe(eI))
          }), [])
        }(),
        yI = function(II) {
          const LI = (0, mI.useRef)(null);
          return (0, mI.useLayoutEffect)((() => {
            const II = LI.current;
            if (null !== II) {
              II.style.removeProperty("font-size");
              for (let LI = 1.7; LI > 1.1 && II.scrollWidth > II.clientWidth; LI -= .1) II.style.fontSize = LI - .1 + "rem"
            }
          }), [II]), (0, mI.useCallback)((II => {
            LI.current = II
          }), [])
        }(null === (LI = SI.preview) || void 0 === LI ? void 0 : LI.name),
        HI = (0, mI.useRef)(null),
        vI = (0, mI.useRef)({}),
        cI = SI.forging,
        JI = null !== (eI = null === cI || void 0 === cI ? void 0 : cI.preview.tier) && void 0 !== eI ? eI : 0,
        BI = null !== (AI = null === cI || void 0 === cI ? void 0 : cI.preview.named) && void 0 !== AI && AI,
        hI = (0, mI.useMemo)((() => {
          return null === cI ? null : {
            flames: (II = JI, LI = BI, Array.from({
              length: 26 + 6 * II + (LI ? 20 : 0)
            }, ((II, LI) => {
              const eI = LI < 6,
                AI = Math.random() * Math.PI * 2,
                XI = eI ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                aI = Math.cos(AI) * XI,
                KI = Math.sin(AI) * XI - 2 - 3 * Math.random(),
                SI = Math.random(),
                [fI, GI, uI] = eI ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : SI < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : SI < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [SI < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": fI,
                "--x0": `${(.15*aI).toFixed(2)}rem`,
                "--y0": `${(.15*KI).toFixed(2)}rem`,
                "--x": `${aI.toFixed(2)}rem`,
                "--y": `${KI.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${GI.toFixed(2)}rem`,
                "--duration": `${Math.round(uI)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: te(JI, BI)
          };
          var II, LI
        }), [null === cI || void 0 === cI ? void 0 : cI.id]);
      if (!SI.enabled) return null;
      const pI = SI.preview,
        zI = SI.arriving,
        dI = null !== zI && !zI.sameSword,
        CI = null !== pI && (0, TX.jsx)(SX.b, {
          itemName: pI.baseSword,
          amount: 0,
          enchantmentTier: pI.enchantmentTier
        });
      return (0, TX.jsx)(zX.b, {
        show: SI.open,
        close: KI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: GI,
          onKeyDown: CX,
          children: [(0, TX.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: na.map(((II, LI) => (0, TX.jsx)("span", {
              style: II
            }, LI)))
          }), (0, TX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: fI("skyblockGame:forgeTitle")
              }), (0, TX.jsx)("p", {
                children: fI("skyblockGame:forgeIntro")
              })]
            }), (0, TX.jsx)(dX.i, {
              onClick: KI.dismiss
            })]
          }), (0, TX.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, TX.jsx)("div", {
              ref: uI,
              className: AX()("SkyblockForgeSlots", {
                Locked: null !== cI
              }),
              children: SI.slots.map((II => (0, TX.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, TX.jsx)("h3", {
                  children: II.label
                }), (0, TX.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: II.parts.map((LI => (0, TX.jsx)("button", {
                    type: "button",
                    className: AX()("SkyblockForgePart", {
                      Selected: LI.selected,
                      Missing: LI.placeholder
                    }),
                    disabled: LI.placeholder,
                    title: LI.placeholder ? fI("skyblockGame:forgePickParts") : LI.itemName,
                    "aria-pressed": LI.selected,
                    onClick: () => {
                      KI.select(II.kind, LI.material)
                    },
                    children: (0, TX.jsx)(SX.b, {
                      itemName: LI.itemName,
                      amount: LI.owned
                    })
                  }, LI.material)))
                })]
              }, II.kind)))
            }), (0, TX.jsxs)("div", {
              className: AX()("SkyblockForgeAnvil", {
                Named: null === pI || void 0 === pI ? void 0 : pI.named
              }),
              style: {
                "--tier": null === pI ? "transparent" : TI.gb[pI.enchantmentTier]
              },
              children: [(0, TX.jsxs)("div", {
                className: AX()("SkyblockForgeAltar", {
                  Forging: null !== cI
                }),
                style: null === cI ? void 0 : la,
                children: [(0, TX.jsxs)("div", {
                  className: AX()("SkyblockForgeMount", {
                    Arrive: null !== zI
                  }),
                  children: [null === pI && (0, TX.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, TX.jsx)(SX.b, {
                      itemName: SI.unformedSword,
                      amount: 0
                    })
                  }), null !== pI && (0, TX.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== pI && null === cI && (0, TX.jsx)("div", {
                    ref: HI,
                    className: "SkyblockForgeFloat",
                    children: (0, TX.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: CI
                    })
                  }), null !== pI && (0, TX.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: qe.map(((II, LI) => (0, TX.jsx)("span", {
                      className: AX()({
                        Rune: "" !== II.rune
                      }),
                      style: II.style,
                      children: II.rune
                    }, LI)))
                  }), null !== cI && null !== hI && (0, TX.jsxs)(TX.Fragment, {
                    children: [(0, TX.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, TX.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: hI.flames.map(((II, LI) => (0, TX.jsx)("span", {
                        style: II
                      }, LI)))
                    }), (0, TX.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: vI.current,
                      children: (0, TX.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: CI
                      })
                    }), (0, TX.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, TX.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (JI >= 4 || BI) && (0, TX.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, TX.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: hI.sparks.map(((II, LI) => (0, TX.jsx)("span", {
                        style: II
                      }, LI)))
                    }), (0, TX.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, TX.jsx)("p", {
                  className: AX()("SkyblockForgeStatus", null === (XI = SI.status) || void 0 === XI ? void 0 : XI.tone),
                  children: null === (aI = SI.status) || void 0 === aI ? void 0 : aI.text
                })]
              }), null === pI && (0, TX.jsx)("p", {
                className: AX()("SkyblockForgeName Waiting", {
                  ArriveText: dI
                }),
                children: fI(SI.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== pI && (0, TX.jsx)("h3", {
                ref: yI,
                className: AX()("SkyblockForgeName", {
                  ArriveText: dI
                }),
                title: pI.name,
                children: pI.name
              }), (null === pI || void 0 === pI ? void 0 : pI.named) && (0, TX.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: fI("skyblockGame:forgeSecret")
              }), (0, TX.jsxs)(dX.n, {
                className: "SkyblockForgeButton",
                disabled: !SI.canForge,
                title: null === pI ? void 0 : fI("skyblockGame:forgeCoalOwned", {
                  owned: String(SI.coalOwned)
                }),
                onClick: () => {
                  vI.current = function(II) {
                    const LI = null === II ? "none" : getComputedStyle(II).transform,
                      eI = new DOMMatrixReadOnly("none" === LI ? void 0 : LI);
                    return {
                      "--settle-y": `${eI.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(eI.b,eI.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(HI.current), be(), KI.forge(!(0, OL.e)())
                },
                children: [fI("skyblockGame:forgeButton"), null !== pI && (0, TX.jsxs)("span", {
                  className: AX()("SkyblockForgeCost", {
                    Short: pI.coalShort
                  }),
                  children: [(0, TX.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, TX.jsx)(SX.b, {
                      itemName: Ze.c,
                      amount: 0
                    })
                  }), pI.coalCost]
                })]
              })]
            }), (0, TX.jsxs)("div", {
              className: AX()("SkyblockForgeDetails", {
                Named: null === pI || void 0 === pI ? void 0 : pI.named
              }),
              children: [(0, TX.jsx)("p", {
                className: AX()("SkyblockForgeLore", {
                  ArriveText: dI
                }),
                title: null === pI || void 0 === pI ? void 0 : pI.lore,
                children: null === pI || void 0 === pI ? void 0 : pI.lore
              }), (0, TX.jsxs)("dl", {
                className: AX()("SkyblockForgeStats", {
                  ArriveText: dI
                }),
                children: [null === pI && Fa.map((II => (0, TX.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, TX.jsx)("dt", {
                    children: fI(II)
                  }), (0, TX.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, II))), null === pI || void 0 === pI ? void 0 : pI.stats.map((II => (0, TX.jsxs)("div", {
                  className: AX()("SkyblockForgeStat", {
                    Better: II.better
                  }),
                  children: [(0, TX.jsx)("dt", {
                    children: II.label
                  }), (0, TX.jsx)("dd", {
                    children: II.value
                  })]
                }, II.label)))]
              }), (0, TX.jsx)("ul", {
                className: AX()("SkyblockForgeEffects", {
                  ArriveText: dI
                }),
                children: null === pI || void 0 === pI ? void 0 : pI.effects.map((II => (0, TX.jsx)("li", {
                  children: II
                }, II)))
              })]
            })]
          })]
        })
      })
    }
    var Ma = eI(65922);

    function Na(II) {
      let {
        itemName: LI,
        amount: eI,
        owned: AI
      } = II;
      return (0, TX.jsxs)("span", {
        className: AX()("SmugglerPackPrice", {
          Short: eI > AI
        }),
        children: [(0, TX.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, TX.jsx)(SX.b, {
            itemName: LI,
            amount: 0
          })
        }), (0, TX.jsx)("span", {
          children: (0, GX.i)(eI)
        })]
      })
    }

    function Za(II, LI) {
      return LI.justBought ? II.justBought : LI.soldOut ? II.soldOut : II.buy
    }

    function ja(II) {
      let {
        keys: LI,
        deal: eI,
        pending: AI,
        boughtCount: XI,
        onBuy: aI
      } = II;
      const {
        t: KI
      } = (0, uX.C)(), SI = function(II) {
        return II.prices.every((II => {
          let {
            amount: LI,
            owned: eI
          } = II;
          return LI <= eI
        }))
      }(eI);
      return (0, TX.jsxs)("div", {
        className: AX()("SmugglerPackPocket", {
          Bought: eI.justBought,
          Unaffordable: !SI,
          SoldOut: eI.soldOut && !eI.justBought
        }),
        children: [(0, TX.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, TX.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, TX.jsx)(SX.b, {
            itemName: eI.itemName,
            amount: 0,
            enchantmentTier: eI.enchantmentTier
          }), eI.amount > 1 && (0, TX.jsx)("span", {
            className: "SmugglerPackAmount",
            children: KI(LI.amount, {
              amount: eI.amount
            })
          })]
        }), (0, TX.jsx)("h3", {
          children: eI.displayName
        }), (0, TX.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, TX.jsx)("div", {
            className: "SmugglerPackPrices",
            children: eI.prices.map((II => (0, TX.jsx)(Na, {
              ...II
            }, II.itemName)))
          }), (0, TX.jsx)(dX.f, {
            className: "SmugglerPackBuy",
            disabled: eI.soldOut || !SI || AI,
            onClick: () => {
              aI(eI.slot)
            },
            children: KI(Za(LI, eI))
          })]
        })]
      }, eI.justBought ? XI : 0)
    }

    function Qa(II) {
      let {
        keys: LI,
        open: eI,
        onDismiss: AI,
        wallet: XI,
        deals: aI,
        rotatesAtMs: KI,
        status: SI,
        pending: fI,
        boughtCount: GI,
        onBuy: uI,
        panelRef: yI,
        onKeyDown: TI
      } = II;
      const {
        t: HI
      } = (0, uX.C)(), vI = (0, Ma.b)(LI, KI, eI);
      return (0, TX.jsx)(zX.b, {
        show: eI,
        close: AI,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, TX.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: yI,
          onKeyDown: TI,
          children: [(0, TX.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, TX.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, TX.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "smugglerPackTitle",
                children: HI(LI.title)
              }), (0, TX.jsx)("p", {
                children: HI(LI.intro)
              })]
            }), (0, TX.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, TX.jsx)("div", {
                className: "SmugglerPackWallet",
                children: XI.map((II => {
                  let {
                    itemName: LI,
                    amount: eI
                  } = II;
                  return (0, TX.jsx)(Na, {
                    itemName: LI,
                    amount: eI,
                    owned: eI
                  }, LI)
                }))
              }), (0, TX.jsx)(dX.i, {
                onClick: AI
              })]
            })]
          }), (0, TX.jsx)("div", {
            className: "SmugglerPackPockets",
            children: aI.map((II => (0, TX.jsx)(ja, {
              keys: LI,
              deal: II,
              pending: fI,
              boughtCount: GI,
              onBuy: uI
            }, II.slot)))
          }), (0, TX.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, TX.jsx)("span", {
              className: "SmugglerPackRotates",
              children: vI
            }), null !== SI && (0, TX.jsx)("span", {
              className: AX()("SmugglerPackStatus", SI.tone),
              children: SI.text
            })]
          })]
        })
      })
    }
    const ia = "Doom Rivet",
      Va = "Doom Crest",
      Ea = {
        title: "skyblockGame:smugglerTitle",
        intro: "skyblockGame:smugglerIntro",
        buy: "skyblockGame:smugglerBuy",
        justBought: "skyblockGame:smugglerJustBought",
        soldOut: "skyblockGame:smugglerSoldOut",
        amount: "skyblockGame:smugglerAmount",
        rotatesSoon: "skyblockGame:smugglerRotatesSoon",
        rotatesMinutes: "skyblockGame:smugglerRotatesMinutes",
        rotatesHours: "skyblockGame:smugglerRotatesHours"
      };

    function xa(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(LA, LI.getSnapshot()),
        AI = wX();
      return eI.enabled ? (0, TX.jsx)(Qa, {
        keys: Ea,
        open: eI.open,
        onDismiss: LI.dismiss,
        wallet: [{
          itemName: ia,
          amount: eI.rivetsOwned
        }, {
          itemName: Va,
          amount: eI.crestsOwned
        }],
        deals: eI.deals.map((II => ({
          ...II,
          prices: [{
            itemName: ia,
            amount: II.rivets,
            owned: eI.rivetsOwned
          }, {
            itemName: Va,
            amount: II.crests,
            owned: eI.crestsOwned
          }].filter((II => {
            let {
              amount: LI
            } = II;
            return LI > 0
          }))
        }))),
        rotatesAtMs: eI.rotatesAtMs,
        status: eI.status,
        pending: eI.pending,
        boughtCount: eI.boughtCount,
        onBuy: LI.buy,
        panelRef: AI,
        onKeyDown: CX
      }) : null
    }

    function Ya(II) {
      let {
        phase: LI,
        className: eI
      } = II;
      return (0, TX.jsx)("span", {
        className: AX()("SkyblockMoon", `Moon-${LI}`, eI),
        "aria-hidden": "true"
      })
    }

    function ra(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(XA, LI.getSnapshot()),
        {
          t: AI
        } = (0, uX.C)();
      return eI.enabled ? (0, TX.jsx)(aX.h, {
        placement: "statBars",
        children: (0, TX.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: AX()("SkyblockPassageChip", eI.open && "Open"),
          "aria-label": AI("skyblockGame:passageChipLabel", {
            phase: eI.phaseName
          }),
          title: AI("skyblockGame:passageChipLabel", {
            phase: eI.phaseName
          }),
          onMouseDown: II => {
            II.preventDefault()
          },
          onClick: LI.toggle,
          children: (0, TX.jsx)(Ya, {
            phase: eI.phase
          }, eI.phase)
        })
      }) : null
    }

    function Ra(II) {
      let {
        fish: LI
      } = II;
      return (0, TX.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, TX.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, TX.jsx)(SX.b, {
            itemName: LI.itemName,
            amount: 0
          })
        }), (0, TX.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, TX.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: LI.displayName
          }), (0, TX.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: LI.where
          })]
        })]
      })
    }

    function qa(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(XA, LI.getSnapshot()),
        {
          t: AI
        } = (0, uX.C)(),
        XI = wX();
      return eI.enabled ? (0, TX.jsx)(zX.b, {
        show: eI.open,
        close: LI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: XI,
          onKeyDown: CX,
          children: [(0, TX.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, TX.jsx)(Ya, {
              phase: eI.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: AI("skyblockGame:passageTitle")
              }), (0, TX.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: eI.phaseName
              })]
            }), (0, TX.jsx)(dX.i, {
              padIgnore: !0,
              onClick: LI.dismiss
            })]
          }), (0, TX.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: AI("skyblockGame:passageIntro")
          }), (0, TX.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, TX.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, TX.jsx)("h3", {
                children: AI("skyblockGame:passageVisiting")
              }), (0, TX.jsx)("ul", {
                className: "SkyblockPassageList",
                children: eI.visitors.map((II => (0, TX.jsx)(Ra, {
                  fish: II
                }, II.itemName)))
              })]
            }), (0, TX.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== eI.resting && (0, TX.jsxs)(TX.Fragment, {
                children: [(0, TX.jsx)("h3", {
                  children: AI("skyblockGame:passageResting")
                }), (0, TX.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, TX.jsx)(Ra, {
                    fish: eI.resting
                  })
                })]
              }), (0, TX.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, TX.jsx)(Ya, {
                  phase: eI.nextPhase
                }), (0, TX.jsx)("span", {
                  children: eI.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function ta() {
      return (0, TX.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((II => (0, TX.jsx)("i", {
          style: {
            "--sparkle-index": II
          }
        }, II)))
      })
    }

    function ga(II) {
      var LI;
      let {
        charm: eI,
        view: AI,
        controller: XI
      } = II;
      const {
        t: aI
      } = (0, uX.C)(), KI = AI.shop, SI = (null === (LI = AI.sparkle) || void 0 === LI ? void 0 : LI.id) === eI.id;
      return (0, TX.jsxs)("li", {
        className: AX()("SkyblockLampLightCharm", eI.owned && "Owned", eI.socketed && "Socketed"),
        children: [SI && (0, TX.jsx)(ta, {}, AI.sparkle.count), (0, TX.jsx)("h4", {
          children: eI.name
        }), (0, TX.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: eI.effect
        }), (0, TX.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: eI.lines.map((II => (0, TX.jsxs)("li", {
            className: AX()("SkyblockLampLightOddsLine", "better" === II.tone ? "Better" : "worse" === II.tone ? "Worse" : "Same"),
            children: [(0, TX.jsx)("span", {
              className: "Before",
              children: II.before
            }), (0, TX.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, TX.jsx)("span", {
              className: "After",
              children: II.after
            })]
          }, II.label)))
        }), (0, TX.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: eI.owned ? eI.socketed ? (0, TX.jsxs)(TX.Fragment, {
            children: [(0, TX.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: aI("skyblockGame:lampLightSocketed")
            }), (0, TX.jsx)(dX.W, {
              disabled: !AI.canCommand,
              ariaLabel: aI("skyblockGame:lampLightRemoveLabel", {
                charm: eI.name
              }),
              onClick: () => {
                XI.socket(null)
              },
              children: aI("skyblockGame:lampLightRemove")
            })]
          }) : (0, TX.jsx)(dX.f, {
            disabled: !AI.canCommand || !KI.heldRod,
            ariaLabel: aI("skyblockGame:lampLightSocketLabel", {
              charm: eI.name
            }),
            onClick: () => {
              XI.socket(eI.id)
            },
            children: aI("skyblockGame:lampLightSocket")
          }) : (0, TX.jsx)(dX.f, {
            disabled: !AI.canCommand || !eI.affordable,
            ariaLabel: aI("skyblockGame:lampLightBuyLabel", {
              item: eI.name,
              cost: eI.cost
            }),
            onClick: () => {
              XI.buy(eI.id)
            },
            children: eI.cost
          })
        })]
      })
    }

    function Pa(II) {
      var LI;
      let {
        tint: eI,
        view: AI,
        controller: XI
      } = II;
      const {
        t: aI
      } = (0, uX.C)();
      return (0, TX.jsxs)("li", {
        className: AX()("SkyblockLampLightTint", eI.wearing && "Wearing"),
        style: {
          "--tint-colour": eI.colour
        },
        children: [(null === (LI = AI.sparkle) || void 0 === LI ? void 0 : LI.id) === eI.id && (0, TX.jsx)(ta, {}, AI.sparkle.count), (0, TX.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, TX.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: eI.name
        }), eI.wearing ? (0, TX.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: aI("skyblockGame:lampLightWearing")
        }) : (0, TX.jsx)(dX.f, {
          disabled: !AI.canCommand || !eI.owned && !eI.affordable,
          ariaLabel: eI.owned ? aI("skyblockGame:lampLightWearLabel", {
            tint: eI.name
          }) : aI("skyblockGame:lampLightBuyLabel", {
            item: eI.name,
            cost: eI.cost
          }),
          onClick: () => {
            eI.owned ? XI.wearTint(eI.id) : XI.buy(eI.id)
          },
          children: eI.owned ? aI("skyblockGame:lampLightWear") : eI.cost
        })]
      })
    }

    function ba(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(BA, LI.getSnapshot()),
        {
          t: AI
        } = (0, uX.C)(),
        XI = eI.shop;
      return (0, TX.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, TX.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, TX.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: eI.balance
          }), (0, TX.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": eI.releasing,
            className: AX()("SkyblockLampLightSwitch", eI.releasing && "On"),
            disabled: eI.releasing ? "ready" !== eI.status : !eI.canCommand,
            onClick: () => {
              LI.setRelease(!eI.releasing)
            },
            children: [(0, TX.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, TX.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), AI("skyblockGame:lampLightRelease")]
          }), (0, TX.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: AI("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== eI.notice && (0, TX.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: eI.notice
        }), null !== XI && (0, TX.jsxs)(TX.Fragment, {
          children: [(0, TX.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, TX.jsx)("h3", {
              children: AI("skyblockGame:lampLightCharms")
            }), (0, TX.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: XI.oddsFor
            }), (0, TX.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((II => (0, TX.jsx)("button", {
                type: "button",
                "aria-pressed": eI.situation === II,
                className: AX()("SkyblockLampLightSituation", eI.situation === II && "Selected"),
                onClick: () => {
                  LI.setSituation(II)
                },
                children: AI("open" === II ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, II)))
            })]
          }), !XI.heldRod && (0, TX.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: AI("skyblockGame:lampLightHoldRod")
          }), (0, TX.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: XI.charms.map((II => (0, TX.jsx)(ga, {
              charm: II,
              view: eI,
              controller: LI
            }, II.id)))
          }), (0, TX.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, TX.jsx)("h3", {
              children: AI("skyblockGame:lampLightTints")
            })
          }), (0, TX.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, TX.jsxs)("li", {
              className: AX()("SkyblockLampLightTint", "Islands", XI.wearingIslandColours && "Wearing"),
              children: [(0, TX.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, TX.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: AI("skyblockGame:lampLightIslandColours")
              }), XI.wearingIslandColours ? (0, TX.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: AI("skyblockGame:lampLightWearing")
              }) : (0, TX.jsx)(dX.f, {
                disabled: !eI.canCommand,
                ariaLabel: AI("skyblockGame:lampLightWearLabel", {
                  tint: AI("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  LI.wearTint(null)
                },
                children: AI("skyblockGame:lampLightWear")
              })]
            }), XI.tints.map((II => (0, TX.jsx)(Pa, {
              tint: II,
              view: eI,
              controller: LI
            }, II.id)))]
          })]
        })]
      })
    }

    function ka(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(BA, LI.getSnapshot()),
        {
          t: AI
        } = (0, uX.C)();
      return eI.releasing ? (0, TX.jsx)(aX.h, {
        children: (0, TX.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            LI.setRelease(!1)
          },
          children: [(0, TX.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, TX.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [AI("skyblockGame:lampLightReleasing"), " \xb7 ", eI.balance]
          }), (0, TX.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: AI("skyblockGame:lampLightKeepCatches")
          }), null !== eI.gained && (0, TX.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: eI.gained.text
          }, eI.gained.count)]
        })
      }) : null
    }

    function oa(II) {
      let {
        island: LI,
        view: eI,
        aim: AI
      } = II;
      const {
        t: XI
      } = (0, uX.C)(), aI = LI.featuredFish;
      return (0, TX.jsxs)("li", {
        className: AX()("SkyblockKeepersChairIsland", `Island-${LI.id}`, LI.favoured && "Aimed", !LI.relit && "Dark"),
        children: [(0, TX.jsx)("h3", {
          children: LI.name
        }), LI.relit && null !== aI ? (0, TX.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, TX.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: XI("skyblockGame:keepersChairTideNotice")
          }), (0, TX.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, TX.jsx)(SX.b, {
              itemName: aI.itemName,
              amount: 0
            })
          }), (0, TX.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: aI.displayName
          })]
        }) : (0, TX.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, TX.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: XI("skyblockGame:keepersChairDark")
          })
        }), LI.relit && (LI.favoured ? (0, TX.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: XI("skyblockGame:keepersChairAimed")
        }) : (0, TX.jsx)(dX.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !eI.canAim,
          ariaLabel: XI("skyblockGame:keepersChairAimLabel", {
            island: LI.name
          }),
          onClick: () => {
            AI(LI.id)
          },
          children: XI("skyblockGame:keepersChairAim")
        }))]
      }, LI.favoured ? eI.aimedCount : 0)
    }

    function IK(II) {
      let {
        controller: LI,
        lampLight: eI
      } = II;
      const AI = (0, yX.m)(GA, LI.getSnapshot()),
        XI = (0, yX.m)(BA, eI.getSnapshot()),
        [aI, KI] = (0, mI.useState)("lamp"),
        {
          t: SI
        } = (0, uX.C)(),
        fI = wX();
      if (!AI.enabled) return null;
      const GI = "light" === aI && XI.enabled;
      return (0, TX.jsx)(zX.b, {
        show: AI.open,
        close: LI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TX.jsxs)("section", {
          className: AX()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", GI && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: fI,
          onKeyDown: CX,
          children: [(0, TX.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: SI("skyblockGame:keepersChairTitle")
              }), (0, TX.jsx)("p", {
                children: SI(GI ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, TX.jsx)(dX.i, {
              padIgnore: !0,
              ariaLabel: SI("skyblockGame:keepersChairClose"),
              onClick: LI.dismiss
            })]
          }), XI.enabled && (0, TX.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((II => (0, TX.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === II === GI,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === II === GI ? "true" : void 0,
              className: AX()("SkyblockKeepersChairTab", "light" === II === GI && "Selected"),
              onClick: () => {
                KI(II)
              },
              children: [SI("lamp" === II ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === II && (0, TX.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: XI.balance
              })]
            }, II)))
          }), (0, TX.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: GI ? (0, TX.jsx)(ba, {
              controller: eI
            }) : (0, TX.jsx)(LK, {
              view: AI,
              controller: LI
            })
          })]
        })
      })
    }

    function LK(II) {
      let {
        view: LI,
        controller: eI
      } = II;
      const {
        t: AI
      } = (0, uX.C)();
      return (0, TX.jsxs)(TX.Fragment, {
        children: [(0, TX.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: LI.islands.map((II => (0, TX.jsx)(oa, {
            island: II,
            view: LI,
            aim: eI.aim
          }, II.id)))
        }), null !== LI.almanac && (0, TX.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, TX.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: AI("skyblockGame:passageTitle")
          }), (0, TX.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, TX.jsx)(Ya, {
              phase: LI.almanac.phase
            }), LI.almanac.phaseName]
          }), (0, TX.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, TX.jsx)(Ya, {
              phase: LI.almanac.nextPhase
            }), LI.almanac.next]
          })]
        }), (0, TX.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, TX.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: AI("skyblockGame:keepersChairFavour")
          }), LI.aimed && (0, TX.jsx)(dX.W, {
            className: "SkyblockKeepersChairRest",
            disabled: !LI.canAim,
            onClick: () => {
              eI.aim(null)
            },
            children: AI("skyblockGame:keepersChairRest")
          })]
        }), null !== LI.status && (0, TX.jsx)("p", {
          className: AX()("SkyblockKeepersChairStatus", "refused" === LI.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: LI.status.text
        })]
      })
    }

    function eK(II) {
      let {
        controller: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)(), AI = (0, yX.m)(yA, LI.getSnapshot());
      if (!AI.enabled) return null;
      const XI = AI.freshCount > 0 ? eI("skyblockGame:reachLogOpenNews", {
        count: AI.freshCount
      }) : eI("skyblockGame:reachLogOpen");
      return (0, TX.jsx)(aX.h, {
        placement: "statBars",
        children: (0, TX.jsxs)("button", {
          type: "button",
          className: AX()("SkyblockReachLogButton", AI.freshCount > 0 && "HasNews", AI.pending && "Pending"),
          "aria-label": XI,
          title: XI,
          onClick: LI.ask,
          children: [AI.news && (0, TX.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${AI.newsToken}`), (0, TX.jsx)("span", {
            className: AX()("SkyblockReachLogIcon", AI.news && "Jump"),
            "aria-hidden": "true",
            children: (0, TX.jsx)(SX.b, {
              itemName: HA,
              amount: 0
            })
          }, `icon:${AI.newsToken}`), AI.freshCount > 0 && (0, TX.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: AI.freshCount
          })]
        })
      })
    }

    function AK(II) {
      let {
        gift: LI
      } = II;
      return (0, TX.jsx)("li", {
        className: AX()("SkyblockRegularsGift", LI.given && "Given"),
        children: LI.text
      })
    }

    function XK(II) {
      let {
        regular: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)();
      return (0, TX.jsxs)("li", {
        className: AX()("SkyblockRegularsCard", LI.tagged ? "Tagged" : "Untagged", LI.resting && "Resting"),
        children: [(0, TX.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, TX.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: LI.fishName,
            children: (0, TX.jsx)(SX.b, {
              itemName: LI.itemName,
              amount: 0
            })
          }), (0, TX.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, TX.jsx)("h3", {
              children: LI.name
            }), (0, TX.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: LI.fishName
            })]
          })]
        }), (0, TX.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: LI.line
        }), (0, TX.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, TX.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: LI.size
          }), LI.tagged && (0, TX.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: LI.resting ? eI("skyblockGame:regularsResting") : LI.meetings
          })]
        }), (0, TX.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: LI.chance
        }), (0, TX.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: LI.gifts.map((II => (0, TX.jsx)(AK, {
            gift: II
          }, II.text)))
        }), LI.history.length > 0 && (0, TX.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: LI.history.map(((II, LI) => (0, TX.jsx)("li", {
            children: II
          }, LI)))
        })]
      })
    }

    function aK(II) {
      let {
        controller: LI,
        island: eI
      } = II;
      const {
        t: AI
      } = (0, uX.C)(), XI = (0, yX.m)(ZA, LI.getSnapshot()), aI = XI.islands.find((II => II.id === eI));
      if (!XI.enabled || void 0 === aI) return null;
      const KI = AI("skyblockGame:regularsOpen");
      return (0, TX.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": KI,
        title: KI,
        onClick: () => {
          LI.openIsland(eI)
        },
        children: [(0, TX.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: AI("skyblockGame:regularsTitle")
        }), aI.regulars.map((II => (0, TX.jsx)("span", {
          className: AX()("SkyblockRegularsStripIcon", II.tagged && "Tagged"),
          title: II.name,
          children: (0, TX.jsx)(SX.b, {
            itemName: II.itemName,
            amount: 0
          })
        }, II.id)))]
      })
    }

    function KK(II) {
      var LI;
      let {
        controller: eI
      } = II;
      const AI = (0, yX.m)(ZA, eI.getSnapshot()),
        {
          t: XI
        } = (0, uX.C)(),
        aI = wX();
      if (!AI.enabled) return null;
      const KI = null !== (LI = AI.islands.find((II => II.id === AI.selected))) && void 0 !== LI ? LI : null;
      return (0, TX.jsx)(zX.b, {
        show: AI.open,
        close: eI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: aI,
          onKeyDown: CX,
          children: [(0, TX.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: XI("skyblockGame:regularsTitle")
              }), (0, TX.jsx)("p", {
                children: XI("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, TX.jsx)(dX.i, {
              padIgnore: !0,
              onClick: eI.dismiss
            })]
          }), (0, TX.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: AI.islands.map((II => {
              const LI = II.id === AI.selected;
              return (0, TX.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": LI,
                "data-pad-tab": !0,
                "data-pad-selected": LI ? "true" : void 0,
                className: AX()("SkyblockReachLogTab", `Island-${II.id}`, LI && "Selected", II.charm.given && "GoldPage"),
                onClick: () => {
                  eI.selectIsland(II.id)
                },
                children: (0, TX.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: II.name
                })
              }, II.id)
            }))
          }), (0, TX.jsxs)("div", {
            className: AX()("SkyblockRegularsPage", null !== KI && `Island-${KI.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, TX.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: XI("skyblockGame:regularsHow")
            }), null !== KI && (0, TX.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: KI.regulars.map((II => (0, TX.jsx)(XK, {
                regular: II
              }, II.id)))
            })]
          }), null !== KI && (0, TX.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, TX.jsx)("span", {
              className: AX()("SkyblockRegularsCharm", KI.charm.given && "Given"),
              children: KI.charm.text
            })
          })]
        })
      })
    }
    const SK = [{
        "--left": "12%",
        "--tilt": "14deg",
        "--duration": "11s",
        "--delay": "-3s"
      }, {
        "--left": "62%",
        "--tilt": "-10deg",
        "--duration": "14s",
        "--delay": "-9s"
      }],
      fK = Array.from({
        length: 6
      }, ((II, LI) => ({
        "--x": `${(88*(.618034*LI%1)).toFixed(1)}%`,
        "--y": `${(10+37*LI%70).toFixed(1)}%`,
        "--size": 7 + LI % 3 * 3 + "rem",
        "--drift-x": 3 * (LI % 3 - 1) + "rem",
        "--drift-y": 2 * (LI % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + LI % 4 * 3 + "s",
        "--delay": 2.5 * -LI + "s"
      }))),
      GK = Array.from({
        length: 14
      }, ((II, LI) => ({
        "--left": `${(3+94*((.618034*LI+.3)%1)).toFixed(1)}%`,
        "--size": 4 + LI % 4 * 2 + "px",
        "--sway": LI % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*LI%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*LI%12).toFixed(2)}s`
      }))),
      uK = (0, mI.memo)((function(II) {
        let {
          island: LI
        } = II;
        return (0, TX.jsxs)("div", {
          className: AX()("SkyblockReachLogDepths", null !== LI && `Island-${LI}`),
          "aria-hidden": "true",
          children: [SK.map(((II, LI) => (0, TX.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: II
          }, `shaft${LI}`))), fK.map(((II, LI) => (0, TX.jsx)("span", {
            className: AX()("SkyblockReachLogMote", LI % 2 === 1 && "Violet"),
            style: II
          }, `mote${LI}`))), GK.map(((II, LI) => (0, TX.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: II
          }, `bubble${LI}`)))]
        })
      })),
      yK = 100;

    function TK(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)();
      if (null === LI || 0 === LI.total) return null;
      const AI = yK * LI.aspect,
        XI = eI("skyblockGame:hiddenWatersCount", {
          found: LI.found,
          total: LI.total
        });
      return (0, TX.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${eI("skyblockGame:hiddenWatersTitle")}: ${XI}`,
        children: [(0, TX.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${AI}`,
          "aria-hidden": "true",
          children: [LI.islands.map(((II, LI) => (0, TX.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (II.left + II.width / 2) * yK,
            cy: (II.top + II.height / 2) * AI,
            rx: II.width / 2 * yK,
            ry: II.height / 2 * AI
          }, LI))), LI.pins.map(((II, LI) => (0, TX.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: II.left * yK,
            cy: II.top * AI,
            r: 13
          }, LI)))]
        }), (0, TX.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, TX.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: eI("skyblockGame:hiddenWatersTitle")
          }), (0, TX.jsx)("span", {
            className: LI.found === LI.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: XI
          })]
        })]
      })
    }

    function HK(II) {
      let {
        view: LI,
        island: eI
      } = II;
      const {
        t: AI
      } = (0, uX.C)(), XI = null === LI || void 0 === LI ? void 0 : LI.glimpses.get(eI);
      return void 0 === XI || 0 === XI.length ? null : (0, TX.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, TX.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: AI("skyblockGame:hiddenWatersGlimpsed")
        }), (0, TX.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: XI.map((II => (0, TX.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, TX.jsx)(SX.b, {
              itemName: II,
              amount: 0
            })
          }, II)))
        })]
      })
    }
    const vK = ["Bronze", "Silver", "Gold"],
      cK = [{
        className: "Bloom",
        titleKey: "skyblockGame:reachLogRibbonBloomTitle",
        legendKey: "skyblockGame:reachLogLegendBloom"
      }, {
        className: "Chart",
        titleKey: "skyblockGame:reachLogRibbonChartTitle",
        legendKey: "skyblockGame:reachLogLegendChart"
      }, {
        className: "LetGo",
        titleKey: "skyblockGame:reachLogRibbonLetGoTitle",
        legendKey: "skyblockGame:reachLogLegendLetGo"
      }],
      JK = cK.slice(0, 2);

    function BK(II) {
      return II ? cK : JK
    }

    function hK(II) {
      let {
        fish: LI,
        letGoShown: eI
      } = II;
      const {
        t: AI
      } = (0, uX.C)();
      return (0, TX.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [vK.map(((II, eI) => {
          const XI = eI < LI.marks;
          return (0, TX.jsx)("span", {
            className: AX()("SkyblockReachLogPip", II, XI && "Earned", XI && LI.fresh && eI === LI.marks - 1 && "Newest"),
            title: AI(TA[eI])
          }, II)
        })), (0, TX.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), BK(eI).map(((II, eI) => (0, TX.jsx)("span", {
          className: AX()("SkyblockReachLogRibbon", II.className, !0 === LI.ribbons[eI] && "Earned"),
          title: AI(II.titleKey)
        }, II.className)))]
      })
    }

    function pK(II) {
      let {
        letGoShown: LI,
        haloShown: eI
      } = II;
      const {
        t: AI
      } = (0, uX.C)();
      return (0, TX.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, TX.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: AI("skyblockGame:reachLogMarks"),
          children: [(0, TX.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), AI("skyblockGame:reachLogLegendMarks")]
        }), BK(LI).map((II => (0, TX.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: AI(II.titleKey),
          children: [(0, TX.jsx)("span", {
            className: AX()("SkyblockReachLogRibbon", II.className, "Earned")
          }), AI(II.legendKey)]
        }, II.className))), (0, TX.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: AI("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, TX.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), AI("skyblockGame:reachLogLegendGlimmer")]
        }), eI && (0, TX.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: AI("skyblockGame:reachLogHaloTitle"),
          children: [(0, TX.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), AI("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function zK(II) {
      let {
        returner: LI
      } = II;
      return (0, TX.jsxs)("div", {
        className: AX()("SkyblockReachLogReturner", LI.back && "Back"),
        children: [(0, TX.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, TX.jsx)(SX.b, {
            itemName: LI.itemName,
            amount: 0
          })
        }), (0, TX.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: LI.line
        })]
      })
    }

    function dK(II) {
      let {
        fish: LI,
        letGoShown: eI
      } = II;
      const {
        t: AI
      } = (0, uX.C)();
      return (0, TX.jsxs)("li", {
        className: AX()("SkyblockReachLogCard", LI.caught ? "Caught" : "Unknown", LI.marks >= 3 && "GoldCard", LI.fresh && "Fresh", LI.visitor && "Visitor"),
        children: [LI.visitor && (0, TX.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: AI("skyblockGame:reachLogVisitor")
        }), LI.fresh && Array.from({
          length: 4
        }, ((II, LI) => (0, TX.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, LI))), (0, TX.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [LI.halo && (0, TX.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: AI("skyblockGame:reachLogHaloTitle")
          }), (0, TX.jsx)(SX.b, {
            itemName: LI.itemName,
            amount: 0
          }), LI.glimmer && (0, TX.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: AI("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, TX.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: LI.name
        }), (0, TX.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: LI.chance
        }), (0, TX.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: LI.best
        }), (0, TX.jsx)(hK, {
          fish: LI,
          letGoShown: eI
        })]
      })
    }

    function CK(II) {
      let {
        page: LI,
        letGoShown: eI,
        hiddenWaters: AI
      } = II;
      const {
        t: XI
      } = (0, uX.C)();
      return LI.awake ? (0, TX.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: LI.fish.map((II => (0, TX.jsx)(dK, {
          fish: II,
          letGoShown: eI
        }, II.itemName)))
      }) : (0, TX.jsxs)(TX.Fragment, {
        children: [(0, TX.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: XI("skyblockGame:reachLogAsleep")
        }), (0, TX.jsx)(HK, {
          view: AI,
          island: LI.id
        })]
      })
    }

    function wK(II) {
      var LI, eI;
      let {
        controller: AI,
        regulars: XI,
        hiddenWaters: aI
      } = II;
      const KI = (0, yX.m)(yA, AI.getSnapshot()),
        SI = function(II) {
          return (0, yX.m)(EA, II.getSnapshot())
        }(aI),
        fI = (0, yX.m)(ZA, XI.getSnapshot()),
        {
          t: GI
        } = (0, uX.C)(),
        uI = wX();
      if (!KI.enabled) return null;
      const yI = null !== (LI = KI.pages.find((II => II.id === KI.selected))) && void 0 !== LI ? LI : null;
      return (0, TX.jsx)(zX.b, {
        show: KI.open,
        close: AI.dismiss,
        togglePointerLock: !1,
        className: AX()("SkyblockSkillsOverlay", fI.open && "SkyblockReachLogUnderLedger"),
        children: (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: uI,
          onKeyDown: CX,
          children: [(0, TX.jsx)(uK, {
            island: null !== (eI = null === yI || void 0 === yI ? void 0 : yI.id) && void 0 !== eI ? eI : null
          }), (0, TX.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: GI("skyblockGame:reachLogTitle")
              }), (0, TX.jsx)("p", {
                children: GI("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, TX.jsx)(TK, {
              view: SI
            }), (0, TX.jsx)(dX.i, {
              padIgnore: !0,
              onClick: AI.dismiss
            })]
          }), (0, TX.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: KI.pages.map((II => {
              const LI = II.id === KI.selected,
                eI = II.fish.some((II => II.fresh));
              return (0, TX.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": LI,
                "data-pad-tab": !0,
                "data-pad-selected": LI ? "true" : void 0,
                className: AX()("SkyblockReachLogTab", `Island-${II.id}`, LI && "Selected", !II.awake && "Asleep", II.gold && "GoldPage", eI && "HasNews"),
                onClick: () => {
                  AI.selectPage(II.id)
                },
                children: [(0, TX.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: II.name
                }), II.awake && (0, TX.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: GI("skyblockGame:reachLogCaughtCount", {
                    caught: II.caught,
                    total: II.total
                  })
                })]
              }, II.id)
            }))
          }), (0, TX.jsxs)("div", {
            className: AX()("SkyblockReachLogPage", null !== yI && `Island-${yI.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== yI && (0, TX.jsx)(CK, {
              page: yI,
              letGoShown: KI.letGoShown,
              hiddenWaters: SI
            }), !0 === (null === yI || void 0 === yI ? void 0 : yI.awake) && null !== yI.returner && (0, TX.jsx)(zK, {
              returner: yI.returner
            }), !0 === (null === yI || void 0 === yI ? void 0 : yI.awake) && (0, TX.jsx)(aK, {
              controller: XI,
              island: yI.id
            })]
          }), (0, TX.jsx)("footer", {
            className: AX()("SkyblockReachLogFooter", null !== yI && `Island-${yI.id}`, !0 === (null === yI || void 0 === yI ? void 0 : yI.gold) && "GoldPage"),
            children: !0 === (null === yI || void 0 === yI ? void 0 : yI.gold) ? (0, TX.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: GI("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, TX.jsxs)(TX.Fragment, {
              children: [(0, TX.jsx)(pK, {
                letGoShown: KI.letGoShown,
                haloShown: !0 === (null === yI || void 0 === yI ? void 0 : yI.fish.some((II => II.halo)))
              }), (0, TX.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: GI("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var mK = eI(7719);

    function UK(II) {
      let {
        conversation: LI,
        completedLabel: eI
      } = II;
      return (0, TX.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, TX.jsxs)("header", {
          children: [(0, TX.jsx)("h3", {
            children: LI.questName
          }), LI.completed && (0, TX.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: eI
          })]
        }), LI.lines.map((II => (0, TX.jsx)(mK.b, {
          display: II.display
        }, II.key)))]
      })
    }

    function sK(II) {
      let {
        controller: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)(), AI = (0, yX.m)(YA, LI.getSnapshot()), XI = wX();
      if (!AI.enabled) return null;
      const aI = !AI.loading && 0 === AI.conversations.length;
      return (0, TX.jsx)(zX.b, {
        show: AI.open,
        close: LI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: XI,
          onKeyDown: CX,
          children: [(0, TX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: eI("skyblockDialogue:title")
              }), (0, TX.jsx)("p", {
                children: eI("skyblockDialogue:intro")
              })]
            }), (0, TX.jsx)(dX.i, {
              padIgnore: !0,
              onClick: LI.dismiss
            })]
          }), (0, TX.jsxs)("div", {
            className: AX()("SkyblockDialogueBody", {
              SingleColumn: null !== AI.questFocus || 0 === AI.characters.length
            }),
            children: [null === AI.questFocus && AI.characters.length > 0 && (0, TX.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: AI.characters.map((II => (0, TX.jsx)(dX.f, {
                className: AX()("SkyblockDialogueCharacter", {
                  Selected: II.selected
                }),
                onClick: () => {
                  LI.selectCharacter(II.id)
                },
                children: (0, TX.jsx)(fX.b, {
                  text: II.styling
                })
              }, II.id)))
            }), (0, TX.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== AI.questFocus && (0, TX.jsx)(dX.f, {
                className: "SkyblockDialogueBack",
                onClick: LI.showCharacters,
                children: eI("skyblockDialogue:allCharacters")
              }), AI.loading && (0, TX.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: eI("skyblockDialogue:loading")
              }), aI && (0, TX.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: eI(null === AI.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), AI.conversations.map((II => (0, TX.jsx)(UK, {
                conversation: II,
                completedLabel: AI.completedLabel
              }, II.questId)))]
            })]
          })]
        })
      })
    }

    function WK(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(gA, LI.getSnapshot()),
        {
          t: AI
        } = (0, uX.C)(),
        XI = wX();
      return eI.enabled ? (0, TX.jsx)(zX.b, {
        show: eI.open,
        close: LI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: XI,
          onKeyDown: CX,
          children: [(0, TX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: AI("skyblockGame:autographBook")
              }), (0, TX.jsx)("p", {
                children: AI("skyblockGame:autographBookIntro")
              })]
            }), (0, TX.jsx)(dX.i, {
              padIgnore: !0,
              onClick: LI.dismiss
            })]
          }), (0, TX.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, TX.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, TX.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, TX.jsx)("strong", {
                  children: eI.total
                }), (0, TX.jsx)("span", {
                  children: AI("skyblockGame:autographTotal")
                })]
              }), (0, TX.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, TX.jsx)("strong", {
                  children: eI.rankTotal
                }), (0, TX.jsx)("span", {
                  children: AI("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === eI.entries.length ? (0, TX.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: AI("skyblockGame:autographBookEmpty")
            }) : (0, TX.jsx)("ul", {
              className: "SkyblockAutographList",
              children: eI.entries.map((II => (0, TX.jsxs)("li", {
                className: AX()("SkyblockAutograph", {
                  Ranked: null !== II.rank
                }),
                style: null === II.rank ? void 0 : {
                  color: II.rank.colour
                },
                children: [null !== II.rank && (0, TX.jsx)(xX.d, {
                  className: "SkyblockAutographRankIcon",
                  name: II.rank.icon,
                  kit: (0, xX.e)(II.rank.icon)
                }), (0, TX.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, TX.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: II.name
                  }), (0, TX.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== II.rank && (0, TX.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: II.rank.label
                    }), (0, TX.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: II.signedOn
                    })]
                  })]
                })]
              }, II.key)))
            })]
          })]
        })
      }) : null
    }
    const FK = (0, mI.memo)((function(II) {
        let {
          controller: LI
        } = II;
        return (0, TX.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: LI.display.mountWaypoint,
          children: [(0, TX.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, TX.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, TX.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, TX.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, TX.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, TX.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      lK = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function nK(II) {
      return "next" === II.phase ? "\u2192" : lK[II.kind]
    }
    const DK = (0, mI.memo)((function(II) {
      let {
        controller: LI,
        display: eI
      } = II;
      const AI = (0, yX.m)(tL, LI.getNotificationSnapshot()),
        [XI, aI] = (0, mI.useState)(!1);
      return (0, yX.i)("qteStateUpdated", (II => {
        aI(II.isActive)
      })), (0, TX.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (XI ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [AI && (0, TX.jsxs)("div", {
          className: `SkyblockQuestNotification ${AI.kind} ${AI.phase}`,
          style: {
            "--quest-notification-duration": `${AI.durationMs}ms`,
            ...AI.accent && {
              "--quest-notification-accent": AI.accent
            }
          },
          children: [(0, TX.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (AI.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, TX.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: nK(AI)
            }), AI.iconItem && (0, TX.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, TX.jsx)(SX.b, {
                itemName: AI.iconItem,
                amount: 0
              })
            })]
          }), (0, TX.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, TX.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: AI.title
            }), (0, TX.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, TX.jsx)(NX.d, {
                text: AI.name
              })
            }), AI.description && (0, TX.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, TX.jsx)(NX.d, {
                text: AI.description
              })
            }), AI.reward && (0, TX.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, TX.jsx)(NX.d, {
                text: AI.reward
              })
            })]
          })]
        }, AI.token), (null === AI || void 0 === AI ? void 0 : AI.waypointNameKey) && (0, TX.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": AI.waypointNameKey,
          "data-notification-token": AI.token,
          ref: eI.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${AI.token}`)]
      })
    }));

    function OK(II) {
      const LI = parseInt(II.replace("#", ""), 16);
      return `${LI>>16&255}, ${LI>>8&255}, ${255&LI}`
    }
    const MK = (0, mI.memo)((function(II) {
      let {
        controller: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)(), AI = (0, yX.m)(ze, LI.getSnapshot());
      if (!AI) return null;
      const XI = "arrival" === AI.phase;
      return (0, TX.jsxs)("div", {
        className: AX()("SkyblockPortalTransit", {
          Departure: !XI,
          Arrival: XI
        }),
        style: {
          "--portal-rgb": OK(AI.colour),
          "--portal-duration": `${AI.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, TX.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, TX.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            LI.finishArrival(AI.token)
          }
        }), (0, TX.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, TX.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !XI && (0, TX.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: eI("skyblockGame:portalTransitHeading")
          }), (0, TX.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: eI(AI.zoneNameKey)
          })]
        })]
      }, AI.token)
    }));

    function NK() {
      const II = document.querySelector(".SkyblockHudCoins"),
        LI = null === II || void 0 === II ? void 0 : II.getBoundingClientRect();
      return LI && LI.width > 0 ? {
        x: LI.left + Math.min(LI.width, 24) / 2,
        y: LI.top + LI.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function ZK(II) {
      return {
        x: II.left + II.width / 2,
        y: II.top + II.height / 2
      }
    }

    function jK() {
      var II;
      const LI = null === (II = document.querySelector(".HotBar")) || void 0 === II ? void 0 : II.getBoundingClientRect();
      return LI && LI.width > 0 ? ZK(LI) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function QK(II) {
      let {
        items: LI,
        origins: eI,
        target: AI
      } = II;
      return (0, TX.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: LI.map(((II, LI) => {
          const XI = eI[LI];
          return (0, TX.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${XI.x}px`,
              top: `${XI.y}px`,
              "--item-dx": AI.x - XI.x + "px",
              "--item-dy": AI.y - XI.y + "px",
              "--item-delay": 2e3 + 160 * LI + "ms",
              "--item-flight": "700ms"
            },
            children: (0, TX.jsx)(SX.b, {
              itemName: II.dailyRewardItemName,
              amount: 0
            })
          }, II.dailyRewardItemName)
        }))
      })
    }

    function iK(II, LI) {
      const eI = -Math.PI / 2 + 1.25 * (II / (LI - 1) * 2 - 1),
        AI = 70 + II % 3 * 22;
      return {
        x: Math.cos(eI) * AI,
        y: Math.sin(eI) * AI * .7
      }
    }

    function VK(II) {
      let {
        origin: LI,
        target: eI,
        count: AI
      } = II;
      const XI = [];
      for (let aI = 0; aI < AI; aI++) {
        const II = iK(aI, AI);
        XI.push((0, TX.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${LI.x}px`,
            top: `${LI.y}px`,
            "--coin-bx": `${II.x}px`,
            "--coin-by": `${II.y}px`,
            "--coin-dx": eI.x - LI.x + "px",
            "--coin-dy": eI.y - LI.y + "px",
            "--coin-delay": `${se(aI,AI)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, TX.jsx)(SX.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, aI))
      }
      return (0, TX.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: XI
      })
    }

    function EK(II) {
      let {
        day: LI
      } = II;
      const eI = UI[LI - 1];
      return (0, TX.jsxs)(TX.Fragment, {
        children: [(0, TX.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, TX.jsx)(SX.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, GX.i)(eI.dailyRewardCoins)]
        }), eI.dailyRewardItems.map((II => (0, TX.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, TX.jsx)(SX.b, {
            itemName: II.dailyRewardItemName,
            amount: 0
          }), "\xd7", II.dailyRewardItemAmount]
        }, II.dailyRewardItemName)))]
      })
    }

    function xK(II) {
      let {
        day: LI
      } = II;
      const eI = WI(LI);
      return (0, TX.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: UI.map(((II, AI) => {
          const XI = AI + 1;
          return (0, TX.jsxs)("li", {
            className: AX()("SkyblockDailyRewardTile", {
              Claimed: XI < LI && XI !== eI,
              Today: XI === LI,
              Tomorrow: XI === eI,
              Jackpot: XI === sI
            }),
            children: [(0, TX.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: XI
            }), (0, TX.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, TX.jsx)(SX.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, GX.i)(II.dailyRewardCoins)]
            }), II.dailyRewardItems.map((II => (0, TX.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, TX.jsx)(SX.b, {
                itemName: II.dailyRewardItemName,
                amount: 0
              }), "\xd7", II.dailyRewardItemAmount]
            }, II.dailyRewardItemName)))]
          }, XI)
        }))
      })
    }

    function YK(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)(), AI = (0, mI.useRef)(null), XI = (0, mI.useRef)(null), [aI, KI] = (0, mI.useState)(null);
      (0, mI.useLayoutEffect)((() => {
        var II;
        const LI = null === (II = AI.current) || void 0 === II ? void 0 : II.getBoundingClientRect();
        if (LI) {
          var eI, aI;
          const II = Array.from(null !== (eI = null === (aI = XI.current) || void 0 === aI ? void 0 : aI.children) && void 0 !== eI ? eI : [], (II => ZK(II.getBoundingClientRect())));
          KI({
            origin: ZK(LI),
            target: NK(),
            itemOrigins: II,
            itemTarget: jK()
          })
        }
      }), []);
      const SI = WI(LI.day),
        fI = function(II, LI) {
          const [eI, AI] = (0, mI.useState)((() => (0, OL.e)() ? II : 0));
          return (0, mI.useEffect)((() => {
            if ((0, OL.e)()) return;
            const eI = performance.now();
            let XI = 0;
            const aI = KI => {
              const SI = Math.min(Math.max((KI - eI) / LI, 0), 1);
              AI(Math.round(II * (1 - (1 - SI) ** 3))), SI < 1 && (XI = requestAnimationFrame(aI))
            };
            return XI = requestAnimationFrame(aI), () => {
              cancelAnimationFrame(XI)
            }
          }), [II, LI]), eI
        }(LI.coins, 450);
      return (0, TX.jsxs)("div", {
        className: AX()("SkyblockDailyReward", {
          Jackpot: LI.day === sI
        }),
        style: {
          "--daily-duration": `${LI.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, TX.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, TX.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, TX.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, TX.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: eI("skyblockGame:dailyRewardTitle")
            }), (0, TX.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: eI("skyblockGame:dailyRewardDay", {
                day: String(LI.day)
              })
            })]
          }), (0, TX.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: AI,
            children: [(0, TX.jsx)(SX.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, TX.jsxs)("span", {
              children: ["+", (0, GX.i)(fI)]
            })]
          }), LI.items.length > 0 && (0, TX.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: XI,
            children: LI.items.map((II => (0, TX.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, TX.jsx)(SX.b, {
                itemName: II.dailyRewardItemName,
                amount: 0
              }), "\xd7", II.dailyRewardItemAmount]
            }, II.dailyRewardItemName)))
          }), (0, TX.jsx)(xK, {
            day: LI.day
          }), (0, TX.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [eI("skyblockGame:dailyRewardComeBack"), (0, TX.jsx)(EK, {
              day: SI
            })]
          })]
        }), null !== aI && (0, TX.jsx)(VK, {
          origin: aI.origin,
          target: aI.target,
          count: LI.flyingCoins
        }), null !== aI && aI.itemOrigins.length === LI.items.length && (0, TX.jsx)(QK, {
          items: LI.items,
          origins: aI.itemOrigins,
          target: aI.itemTarget
        })]
      })
    }
    const rK = (0, mI.memo)((function(II) {
        let {
          controller: LI
        } = II;
        const eI = (0, yX.m)(we, LI.getSnapshot());
        return eI ? (0, TX.jsx)(YK, {
          view: eI
        }, eI.token) : null
      })),
      RK = "Gold Coin";

    function qK(II) {
      return 650 + 220 * II
    }

    function tK(II) {
      return {
        "--letter-delay": `${qK(II)}ms`,
        "--letter-land": `${qK(II)+300}ms`
      }
    }

    function gK(II) {
      let {
        letterCount: LI
      } = II;
      return (0, TX.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, TX.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, TX.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, TX.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: LI
        }, ((II, LI) => (0, TX.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: tK(LI),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, LI)))]
      })
    }

    function PK(II) {
      var LI, eI, AI;
      let {
        letter: XI,
        index: aI
      } = II;
      const {
        t: KI
      } = (0, uX.C)(), SI = null !== (LI = null === (eI = XI.items[0]) || void 0 === eI ? void 0 : eI.itemName) && void 0 !== LI ? LI : RK;
      return (0, TX.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: tK(aI),
        children: [(0, TX.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, TX.jsx)(SX.b, {
            itemName: SI,
            amount: 0
          })
        }), (0, TX.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: KI(XI.reasonKey, null !== (AI = XI.reasonParams) && void 0 !== AI ? AI : void 0)
        }), (0, TX.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [XI.coins > 0 && (0, TX.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, TX.jsx)(SX.b, {
              itemName: RK,
              amount: 0
            }), "+", (0, GX.i)(XI.coins)]
          }), XI.items.map(((II, LI) => (0, TX.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, TX.jsx)(SX.b, {
              itemName: II.itemName,
              amount: 0
            }), II.label, " \xd7", II.amount]
          }, LI)))]
        })]
      })
    }

    function bK(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)();
      return (0, TX.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${LI.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${qK(LI.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, TX.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, TX.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, TX.jsx)(gK, {
              letterCount: LI.letters.length
            }), (0, TX.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: eI("skyblockGame:mailboxTitle")
            })]
          }), (0, TX.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: LI.letters.map(((II, LI) => (0, TX.jsx)(PK, {
              letter: II,
              index: LI
            }, LI)))
          }), LI.more > 0 && (0, TX.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: eI("skyblockGame:mailboxMore", {
              count: String(LI.more)
            })
          })]
        })
      })
    }
    const kK = (0, mI.memo)((function(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(Fe, LI.getSnapshot());
      return eI ? (0, TX.jsx)(bK, {
        view: eI
      }, eI.token) : null
    }));

    function oK(II) {
      let {
        controller: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)(), AI = (0, yX.m)(pA, LI.getSnapshot());
      if (null === AI) return null;
      const XI = AI.fullSet ? "empty" === AI.fuelState ? {
        text: eI("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: eI("skyblockGame:magmawardHudFullSet", {
          worn: String(AI.wornCount)
        }),
        tone: "partial"
      };
      return (0, TX.jsx)(aX.h, {
        placement: "statBars",
        children: (0, TX.jsxs)("div", {
          className: AX()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${AI.fuelState}`, {
            "SkyblockMagmawardHud-partial": !AI.fullSet,
            "SkyblockMagmawardHud-armed": AI.fullSet && "empty" !== AI.fuelState
          }),
          children: [null !== AI.flare && (0, TX.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${AI.flare}`
          }, `flare:${AI.flareToken}`), (0, TX.jsx)("div", {
            className: AX()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: AI.setLit
            }),
            children: AI.pieces.map(((II, LI) => (0, TX.jsx)("div", {
              className: AX()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: II.worn,
                SkyblockMagmawardPieceJustWorn: II.justWorn
              }),
              children: (0, TX.jsx)(SX.b, {
                itemName: II.itemName,
                amount: 0
              })
            }, `${LI}:${II.wornToken}`)))
          }, `pieces:${AI.setLitToken}`), (0, TX.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, TX.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, TX.jsxs)("div", {
              className: AX()("SkyblockMagmawardFuelCounter", AI.pulse && `SkyblockMagmawardFuelCounter-${AI.pulse}`),
              children: [(0, TX.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, TX.jsx)(SX.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, TX.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: AI.fuel
              })]
            }, `counter:${AI.pulseToken}`), "burn" === AI.pulse && (0, TX.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${AI.pulseToken}`)]
          }), XI && (0, TX.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${XI.tone} SmallTextBold`,
            children: XI.text
          })]
        })
      })
    }

    function IS(II) {
      let {
        controller: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, uX.C)(), XI = (0, yX.m)(dA, LI.getSnapshot());
      return null === XI ? null : (0, TX.jsx)(aX.h, {
        placement: "statBars",
        children: (0, TX.jsxs)("div", {
          className: AX()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: XI.inRange
          }),
          style: {
            "--glowtide-colour": XI.colour
          },
          "aria-label": eI("skyblockGame:glowtideChipLabel"),
          children: [(0, TX.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), XI.inRange ? (0, TX.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: eI("skyblockGame:glowtideChipInRange")
          }, `call:${XI.inRangeToken}`) : (0, TX.jsxs)(TX.Fragment, {
            children: [(0, TX.jsx)("div", {
              ref: LI.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, TX.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: eI("skyblockGame:waypointDistance", {
                distance: dI(XI.distance, AI.code)
              })
            })]
          })]
        })
      })
    }

    function LS(II) {
      let {
        controller: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)(), AI = (0, yX.m)(wA, LI.getSnapshot());
      return null === AI ? null : (0, TX.jsx)(aX.h, {
        placement: "statBars",
        children: (0, TX.jsxs)("div", {
          className: AX()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: AI.full
          }),
          "aria-label": eI("skyblockGame:glowMeterLabel", {
            fill: String(AI.fill),
            capacity: String(AI.capacity)
          }),
          children: [AI.burst && (0, TX.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${AI.burstToken}`), (0, TX.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, TX.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${AI.ratio})`
              }
            }), AI.gained && (0, TX.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${AI.gainToken}`), AI.full && Array.from({
              length: 5
            }, ((II, LI) => (0, TX.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, LI)))]
          }), AI.full && AI.rares.map((II => (0, TX.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, TX.jsx)(SX.b, {
              itemName: II,
              amount: 0
            })
          }, II))), AI.ready && (0, TX.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, TX.jsx)("span", {
              children: eI("skyblockGame:glowMeterReady")
            })
          }, `ready:${AI.fullToken}`)]
        })
      })
    }

    function eS(II) {
      let {
        controller: LI
      } = II;
      const {
        t: eI
      } = (0, uX.C)(), AI = (0, yX.m)(UA, LI.getSnapshot());
      if (null === AI) return null;
      const XI = "waiting" === AI.phase,
        aI = {
          animationDuration: `${AI.waitMs}ms`,
          animationDelay: -AI.elapsedMs + "ms"
        },
        KI = XI ? void 0 : {
          animationDuration: `${AI.waitMs}ms`
        };
      return (0, TX.jsxs)("div", {
        className: XI ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [XI && (0, TX.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((II, LI) => (0, TX.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, LI))), (0, TX.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: aI
          }), (0, TX.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, TX.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, TX.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: aI
            })]
          }), (0, TX.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, TX.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: KI,
          children: eI(AI.line)
        }, AI.lineIndex)]
      }, AI.token)
    }

    function AS(II) {
      let {
        chart: LI,
        showHere: eI,
        className: AI
      } = II;
      return (0, TX.jsx)("div", {
        className: AX()("SkyblockTideChartGrid", AI, null !== LI.pictureName && "Complete"),
        "aria-hidden": "true",
        children: LI.cells.map(((II, AI) => {
          const XI = 0 !== (LI.pulseCells & 1 << AI),
            aI = LI.castCell === AI;
          return (0, TX.jsx)("span", {
            className: AX()("SkyblockTideChartCell", `Cell-${II}`, XI && "Pulse", aI && "Cast", eI && LI.hereCell === AI && "Here")
          }, `${AI}:${XI?`p${LI.pulseToken}`:""}:${aI?`c${LI.castToken}`:""}`)
        }))
      })
    }

    function XS(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(WA, LI.getSnapshot()),
        {
          t: AI
        } = (0, uX.C)(),
        XI = eI.chip;
      if (!eI.enabled || null === XI) return null;
      const aI = AI("skyblockGame:tideChartsChipLabel", {
        island: XI.islandName,
        lit: String(XI.lit),
        ink: String(XI.ink)
      });
      return (0, TX.jsx)(aX.h, {
        placement: "statBars",
        children: (0, TX.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: AX()("SkyblockTideChartsChip", eI.open && "Open", null !== XI.pictureName && "Complete"),
          "aria-label": aI,
          title: aI,
          onMouseDown: II => {
            II.preventDefault()
          },
          onClick: LI.toggle,
          children: [(0, TX.jsx)(AS, {
            chart: XI,
            showHere: !1,
            className: "Mini"
          }), (0, TX.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [XI.lit, "/", XI.ink]
          })]
        })
      })
    }

    function aS(II) {
      let {
        controller: LI
      } = II;
      const eI = (0, yX.m)(WA, LI.getSnapshot()),
        {
          t: AI
        } = (0, uX.C)(),
        XI = wX(),
        aI = eI.card;
      return eI.enabled && null !== aI ? (0, TX.jsx)(zX.b, {
        show: eI.open,
        close: LI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: XI,
          onKeyDown: CX,
          children: [(0, TX.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, TX.jsxs)("div", {
              children: [(0, TX.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: AI("skyblockGame:tideChartsTitle")
              }), (0, TX.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: AI("skyblockGame:tideChartsIntro")
              })]
            }), (0, TX.jsx)(dX.i, {
              padIgnore: !0,
              ariaLabel: AI("skyblockGame:tideChartsClose"),
              onClick: LI.dismiss
            })]
          }), eI.tabs.length > 1 && (0, TX.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": AI("skyblockGame:tideChartsIslands"),
            children: eI.tabs.map((II => (0, TX.jsx)("button", {
              type: "button",
              className: AX()("SkyblockTideChartsTab", II.selected && "Selected"),
              "aria-pressed": II.selected,
              onClick: () => {
                LI.Xv(II.island)
              },
              children: II.name
            }, II.island)))
          }), (0, TX.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, TX.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": aI.gridLabel,
              children: (0, TX.jsx)(AS, {
                chart: aI,
                showHere: !0,
                className: "Large"
              })
            }), (0, TX.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, TX.jsx)("h3", {
                children: aI.islandName
              }), (0, TX.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: aI.litText
              }), null === aI.pictureName ? (0, TX.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: AI("skyblockGame:tideChartsPictureHidden")
              }) : (0, TX.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: AI("skyblockGame:tideChartsPictureRevealed", {
                  picture: aI.pictureName
                })
              }, aI.pictureName), (0, TX.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, TX.jsxs)("li", {
                  children: [(0, TX.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), AI("skyblockGame:tideChartsLegendLit")]
                }), (0, TX.jsxs)("li", {
                  children: [(0, TX.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), AI("skyblockGame:tideChartsLegendClear")]
                }), null !== aI.hereCell && (0, TX.jsxs)("li", {
                  children: [(0, TX.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), AI("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, TX.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, TX.jsx)("span", {
                  children: eI.turnsText
                }), (0, TX.jsx)("span", {
                  children: eI.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var KS = eI(1315);

    function SS(II) {
      var LI;
      let {
        controller: eI
      } = II;
      const {
        selectedLanguage: AI
      } = (0, uX.C)(), XI = AI.code;
      (0, mI.useEffect)((() => {
        eI.setTranslator(((II, LI) => (0, uX.y)(XI, II, LI)), XI, ((II, LI) => (0, uX.u)(XI, II, LI)))
      }), [eI, XI]);
      const aI = (0, yX.m)(uI, eI.map.getSnapshot()),
        KI = null !== (0, KS.o)();
      return (0, TX.jsxs)(TX.Fragment, {
        children: [(0, TX.jsx)(DK, {
          controller: eI.quests,
          display: eI.navigation.display
        }), aI.enabled && !KI && (0, TX.jsx)(DX, {
          controller: eI.navigation
        }), (0, TX.jsx)(HX, {
          controller: eI,
          minimap: aI.enabled && (null === (LI = aI.presentation) || void 0 === LI ? void 0 : LI.minimap) && (0, TX.jsx)(nX, {
            view: aI.presentation.minimap,
            navigation: eI.navigation,
            controller: eI.map
          }),
          children: (0, TX.jsx)(EX, {
            controller: eI.quests,
            surface: "hud"
          })
        }), (0, TX.jsx)(FK, {
          controller: eI.navigation
        }), (0, TX.jsx)(MK, {
          controller: eI.portalTransit
        }), (0, TX.jsx)(rK, {
          controller: eI.dailyReward
        }), (0, TX.jsx)(kK, {
          controller: eI.mailbox
        }), (0, TX.jsx)(oK, {
          controller: eI.magmaward
        }), (0, TX.jsx)(IS, {
          controller: eI.glowtide
        }), (0, TX.jsx)(ra, {
          controller: eI.passage
        }), (0, TX.jsx)(XS, {
          controller: eI.tideCharts
        }), (0, TX.jsx)(LS, {
          controller: eI.glowMeter
        }), (0, TX.jsx)(eK, {
          controller: eI.reachLog
        }), (0, TX.jsx)(eS, {
          controller: eI.hushWait
        }), (0, TX.jsx)(ka, {
          controller: eI.lampLight
        }), (0, TX.jsx)(OX, {
          controller: eI.skills,
          surface: "hud"
        })]
      })
    }

    function fS(II) {
      let {
        controller: LI
      } = II;
      return (0, TX.jsxs)(TX.Fragment, {
        children: [(0, TX.jsx)(lX, {
          controller: LI.map,
          navigation: LI.navigation
        }), (0, TX.jsx)(OX, {
          controller: LI.skills,
          surface: "menu"
        }), (0, TX.jsx)(EX, {
          controller: LI.quests,
          surface: "menu"
        }), (0, TX.jsx)(da, {
          controller: LI.dungeons
        }), (0, TX.jsx)(ma, {
          controller: LI.collections
        }), (0, TX.jsx)(Wa, {
          controller: LI.questGraph
        }), (0, TX.jsx)(Oa, {
          controller: LI.forge
        }), (0, TX.jsx)(xa, {
          controller: LI.smuggler
        }), (0, TX.jsx)(IK, {
          controller: LI.keepersChair,
          lampLight: LI.lampLight
        }), (0, TX.jsx)(wK, {
          controller: LI.reachLog,
          regulars: LI.regulars,
          hiddenWaters: LI.hiddenWaters
        }), (0, TX.jsx)(KK, {
          controller: LI.regulars
        }), (0, TX.jsx)(qa, {
          controller: LI.passage
        }), (0, TX.jsx)(aS, {
          controller: LI.tideCharts
        }), (0, TX.jsx)(sK, {
          controller: LI.dialogue
        }), (0, TX.jsx)(WK, {
          controller: LI.autographs
        })]
      })
    }
    var GS = eI(13280);
    const uS = je + re;

    function yS(II, LI) {
      const eI = [{
        sound: "rpgKnifeSlice1",
        beat: je,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: je,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: je,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: je,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: je,
        lead: 60,
        volume: .6,
        rate: 1
      }, {
        sound: "zapAccent1",
        beat: 360,
        lead: 60,
        volume: .3,
        rate: 1.3
      }, {
        sound: "firecracker",
        Xv: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: uS + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Xv: !0,
        beat: uS + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: uS + 60,
        lead: 180,
        volume: .5 + .06 * II,
        rate: .82 + .07 * II
      }];
      return II >= 4 && eI.push({
        sound: "exp_levelup",
        beat: uS + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), LI && eI.push({
        sound: "trumpetFlare",
        beat: uS + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), eI.push({
        sound: "harp_pling",
        beat: Qe,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), eI
    }
    class TS {
      constructor(II) {
        this.deps = II, this.pending = new Map, this.localHook = null
      }
      hookWaiting(II, LI) {
        this.pending.delete(II);
        const eI = this.deps.now();
        if (null === LI) {
          var AI;
          if ((null === (AI = this.localHook) || void 0 === AI ? void 0 : AI.hookId) === II) {
            const II = eI >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(II)
          }
          return
        }
        const XI = eI + LI;
        this.settle(II, XI) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(II, {
          untilMs: eI + 1e3,
          biteAtMs: XI
        }))
      }
      getLocalHook() {
        var II, LI;
        return null !== (II = null === (LI = this.localHook) || void 0 === LI ? void 0 : LI.hookId) && void 0 !== II ? II : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const II = this.deps.now();
        for (const [LI, {
            untilMs: eI,
            biteAtMs: AI
          }] of this.pending)(this.settle(LI, AI) || II > eI) && this.pending.delete(LI)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(II, LI) {
        const eI = this.deps.getLineOwner(II);
        if (null === eI) return !1;
        if (!this.deps.isLocalPlayer(eI)) return !0;
        if (this.localHook = {
            hookId: II,
            biteAtMs: LI
          }, !this.deps.isHushWaiting()) {
          const [LI, eI] = this.deps.getHookPosition(II);
          this.deps.onCastLanded(LI, eI)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var HS = eI(3831);
    const vS = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      cS = {
        1: {
          count: 24,
          rise: 2.5,
          colour: [79, 237, 237]
        },
        2: {
          count: 40,
          rise: 3.5,
          colour: [245, 209, 66]
        },
        3: {
          count: 64,
          rise: 5,
          colour: [206, 145, 206]
        }
      };
    class JS {
      constructor(II) {
        this.deps = II, this.tell = null
      }
      receiveTell(II) {
        let {
          biteTellTier: LI
        } = II;
        this.tell = {
          tier: LI,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(II) {
        const LI = this.tell;
        if (this.tell = null, !II) return;
        const eI = null !== LI && this.deps.now() - LI.atMs <= 3e3 ? LI.tier : 0;
        this.deps.vibrate(vS[eI])
      }
      burstAtHook() {
        const II = this.tell,
          LI = this.deps.getLocalHookPosition();
        null === II || II.burst || null === LI || (II.burst = !0, this.deps.playParticles(function(II, LI) {
          let [eI, AI, XI] = LI;
          const {
            count: aI,
            rise: KI,
            colour: SI
          } = cS[II], [fI, GI, uI] = SI;
          return {
            texture: "glint",
            pos1: [eI - .3, AI, XI - .3],
            pos2: [eI + .3, AI + .2, XI + .3],
            dir1: [-.6, KI, -.6],
            dir2: [.6, 1.4 * KI, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: aI,
            gravity: [0, -4, 0],
            velocityGradients: [{
              timeFraction: 0,
              factor: 1,
              factor2: 1
            }, {
              timeFraction: 1,
              factor: .2,
              factor2: .2
            }],
            colorGradients: [{
              timeFraction: 0,
              minColor: [fI, GI, uI, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [fI, GI, uI, 0],
              maxColor: [fI, GI, uI, 0]
            }],
            blendMode: HS.d.Add,
            hideDist: 48
          }
        }(II.tier, LI)))
      }
    }
    var BS = eI(1493),
      hS = eI(2538),
      pS = eI(42),
      zS = eI(65847),
      dS = eI(896);
    const CS = dS.i.kH * dS.i.playerEyeToHeightRatio;
    class wS {
      constructor(II) {
        this.host = II, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Ry(II) {
        this.lava = II, this.nextUpdateAt = 0
      }
      gy() {
        var II;
        const LI = this.host.now();
        if (LI < this.nextUpdateAt) return;
        this.nextUpdateAt = LI + 250;
        const eI = this.host.playerPosition(),
          AI = eI && this.findNearest([eI[0], eI[1] + CS, eI[2]]);
        if (!AI || AI.distance >= 40) return void this.stop();
        const XI = .5 * Math.min(1, (40 - AI.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(XI) : this.loop = this.host.play("lavaFlow", XI, AI.position, 40 + CS, 9, !0), null === (II = this.loop) || void 0 === II || II.setPosition(AI.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var II;
        null === (II = this.loop) || void 0 === II || II.stop(), this.loop = null
      }
      findNearest(II) {
        let LI = -1,
          eI = 1 / 0;
        for (let AI = 0; AI < this.lava.length; AI += 3) {
          const XI = this.lava[AI] - II[0],
            aI = this.lava[AI + 1] - II[1],
            KI = this.lava[AI + 2] - II[2],
            SI = XI * XI + aI * aI + KI * KI;
          SI < eI && (eI = SI, LI = AI)
        }
        return LI < 0 ? null : {
          position: [this.lava[LI], this.lava[LI + 1], this.lava[LI + 2]],
          distance: Math.sqrt(eI)
        }
      }
    }
    var mS = eI(2700),
      US = eI(65402);
    const sS = {
      "Grey Portal": "Gray"
    };
    for (const NS of TI.Bc) sS[`${NS} Portal`] = NS;
    const WS = Object.keys(sS),
      FS = Object.fromEntries(WS.map((II => [II, (0, TI.I)(TI.x[`${(0,TI.sd)(sS[II])}Team`])])));
    Object.fromEntries(WS.map((II => [II, TI.x[`${(0,TI.sd)(sS[II])}UiText`]])));
    class lS {
      constructor(II, LI) {
        this.presentation = II, this.portal = LI, this.unlocked = void 0
      }
      Ry(II) {
        const LI = !1 === this.unlocked && II;
        this.unlocked = II, this.gy();
        const {
          min: eI,
          max: AI,
          unlockedBlock: XI
        } = this.portal;
        if (LI && this.presentation.hasChunk(...eI)) {
          const [II, LI, aI] = FS[XI];
          this.presentation.playParticles({
            pos1: [...eI],
            pos2: AI.map((II => II + 1)),
            dir1: [-1, 0, -1],
            dir2: [1, 1, 1],
            texture: "glint",
            minLifeTime: .4,
            maxLifeTime: 1.2,
            minEmitPower: .5,
            maxEmitPower: 1.5,
            minSize: .12,
            maxSize: .25,
            manualEmitCount: 80,
            hideDist: 64,
            gravity: [0, .5, 0],
            colorGradients: [{
              timeFraction: 0,
              minColor: [II, LI, aI, 1],
              maxColor: [Math.min(255, II + 55), Math.min(255, LI + 55), Math.min(255, aI + 90), 1]
            }],
            velocityGradients: [{
              timeFraction: 0,
              factor: 1,
              factor2: 1
            }],
            blendMode: 1
          })
        }
      }
      gy() {
        var II;
        const LI = this.unlocked ? this.portal.unlockedBlock : null !== (II = this.portal.lockedBlock) && void 0 !== II ? II : "Light Gray Portal",
          {
            min: eI,
            max: AI
          } = this.portal;
        for (let XI = eI[0]; XI <= AI[0]; XI++)
          for (let II = eI[1]; II <= AI[1]; II++)
            for (let aI = eI[2]; aI <= AI[2]; aI++) this.presentation.hasChunk(XI, II, aI) && this.presentation.qB(XI, II, aI) !== LI && this.presentation.pT(XI, II, aI, LI)
      }
    }
    var nS = eI(1326),
      DS = eI(65898);
    eI(65889);
    const OS = {
        farming_1: {
          raises: II => "NPC" === II.type && "chef" === II.variation,
          rise: .4
        },
        fishing_1: {
          raises: II => "Draugr Warper" === II.type,
          rise: .4
        }
      },
      MS = (II, LI, eI, AI) => {
        let {
          localPlayerId: aI
        } = AI;
        const KI = new LX({
          translate: (II, LI) => (0, uX.y)(BS.i.get().getCurrentLanguageCode(), II, LI),
          translateWithIcons: (II, LI) => (0, uX.u)(BS.i.get().getCurrentLanguageCode(), II, LI),
          setMenuOpen: II => {
            II ? (0, qI.x)() : (0, qI.m)()
          },
          dismissMenu: qI.o,
          publishSkills: II => {
            tI.i.zy(xL, II, !0)
          },
          publishQuests: II => {
            tI.i.zy(qL, II, !0)
          },
          publishQuestNotification: II => {
            tI.i.zy(tL, II, !0)
          },
          publishDungeons: II => {
            tI.i.zy(bL, II, !0)
          },
          publishCollections: II => {
            tI.i.zy(he, II, !0)
          },
          publishMap: II => {
            tI.i.zy(uI, II, !0)
          },
          publishHud: II => {
            tI.i.zy(kA, II, !0)
          },
          publishPortalTransit: II => {
            tI.i.zy(ze, II, !0)
          },
          isLoadingScreenUp: () => XX.e.get("loadingOverlayVisible"),
          publishDailyReward: II => {
            tI.i.zy(we, II, !0)
          },
          publishMailbox: II => {
            tI.i.zy(Fe, II, !0)
          },
          publishQuestGraph: II => {
            tI.i.zy(ne, II, !0)
          },
          publishForge: II => {
            tI.i.zy(ke, II, !0)
          },
          publishSmuggler: II => {
            tI.i.zy(LA, II, !0)
          },
          publishKeepersChair: II => {
            tI.i.zy(GA, II, !0)
          },
          publishReachLog: II => {
            tI.i.zy(yA, II, !0)
          },
          publishLampLight: II => {
            tI.i.zy(BA, II, !0)
          },
          publishMagmaward: II => {
            tI.i.zy(pA, II, !0)
          },
          publishGlowtide: II => {
            tI.i.zy(dA, II, !0)
          },
          publishGlowMeter: II => {
            tI.i.zy(wA, II, !0)
          },
          publishHushWait: II => {
            tI.i.zy(UA, II, !0)
          },
          publishPassage: II => {
            tI.i.zy(XA, II, !0)
          },
          publishTideCharts: II => {
            tI.i.zy(WA, II, !0)
          },
          publishRegulars: II => {
            tI.i.zy(ZA, II, !0)
          },
          publishHiddenWaters: II => {
            tI.i.zy(EA, II, !0)
          },
          publishDialogue: II => {
            tI.i.zy(YA, II, !0)
          },
          publishAutographs: II => {
            tI.i.zy(gA, II, !0)
          },
          onDailyRewardStarted: II => {
            nI.playSound(aI, II.day === sI ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (II, LI) => {
            nI.playSound(aI, "exp_collect", .35, 1 + .6 * II / (LI - 1)), tI.i.zy(me, II === LI - 1)
          },
          onDailyRewardItemLanded: II => {
            nI.playSound(aI, "pickUp", .6, 1 + .15 * II)
          },
          onMailboxStarted: () => {
            nI.playSound(aI, "rpgMetalClick", .6, 1), nI.playSound(aI, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            nI.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: pS.j,
          requestTracking: II => {
            nI.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: II
            })
          },
          requestDungeonEnter: (II, LI) => {
            nI.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: II,
              dungeonEnterDifficulty: LI
            })
          },
          requestQuestJump: II => {
            nI.sendMessageToServer(OI, {
              devQuestsAction: "jump",
              devQuestsQuestId: II
            })
          },
          requestQuestArrive: (II, LI) => {
            nI.sendMessageToServer(OI, {
              devQuestsAction: "arrive",
              devQuestsQuestId: II,
              devQuestsCompletes: LI
            })
          },
          requestForge: II => {
            let {
              blade: LI,
              guard: eI,
              handle: AI
            } = II;
            nI.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: LI,
              forgeGuard: eI,
              forgeHandle: AI
            })
          },
          requestDialogue: () => {
            nI.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (II, LI) => {
            nI.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: II,
              smugglerSlot: LI
            })
          },
          requestKeepersChairAim: II => {
            nI.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: II
            })
          },
          requestReachLogOpen: () => {
            nI.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: II => {
            nI.sendMessageToServer("skyblockLampLightCommand", II)
          },
          requestTravel: II => {
            nI.sendMessageToServer("skyblockMapTravel", II)
          }
        });
        let SI, fI, GI, yI, HI, vI, pI, zI, dI, CI, UI, WI, lI, nI, DI = null;
        const MI = OS[null !== eI && void 0 !== eI ? eI : ""],
          QI = (II, LI) => {
            null !== MI && void 0 !== MI && MI.raises(LI) && nI.setNametagOffset(II, MI.rise)
          },
          EI = new JS({
            getLocalHookPosition: () => {
              const II = xI.getLocalHook();
              return null !== II && nI.checkValid(II) ? nI.uC(II) : null
            },
            playParticles: II => {
              nI.playParticleEffect(II)
            },
            vibrate: II => {
              gI.h.play("fishBite", II)
            },
            now: () => performance.now()
          }),
          xI = new TS({
            getLineOwner: II => nI.checkValid(II) ? nI.getLineOwner(II) : null,
            isLocalPlayer: II => nI.isLocalPlayer(II),
            getHookPosition: II => {
              const [LI, , eI] = nI.uC(II);
              return [LI, eI]
            },
            isHushWaiting: () => {
              var II;
              return "waiting" === (null === (II = KI.hushWait.getSnapshot()) || void 0 === II ? void 0 : II.phase)
            },
            onCastLanded: (II, LI) => {
              KI.tideCharts.castLanded(II, LI)
            },
            onLocalHookSettled: () => {
              EI.onLocalHookSettled()
            },
            onLocalWaitEnded: II => {
              EI.onLocalWaitEnded(II)
            },
            now: () => performance.now()
          }),
          PI = new wS({
            now: () => performance.now(),
            playerPosition: () => nI.checkValid(aI) ? nI.uC(aI) : null,
            play: (II, LI, eI, AI, XI, KI) => nI.playSound(aI, II, LI, 1, {
              NI: eI,
              maxHearDist: AI,
              refDistance: XI
            }, KI)
          }),
          bI = new Map;
        let kI;
        return {
          plugins: {
            lavaParticles: (0, RI.c)(aI, (() => !PI.listsLava))
          },
          onCreate: II => {
            nI = II, DI = new US.SkyblockEntityFacing(II, MI ? QI : null), KI.portalTransit.resumeArrival(null !== eI && void 0 !== eI ? eI : null), (null !== eI && void 0 !== eI ? eI : XI) === XI && (kI = tI.i.subscribe("appManagerUpdated|menuStack", (II => {
              const LI = (0, nS.C)(II);
              "inventory" === (null === LI || void 0 === LI ? void 0 : LI.menu) && "Workbench" === LI.opt && "cross_to_hub" === KI.quests.getTrackedQuestId() && nI.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [AI, XI] of Object.entries(null !== (LI = NI[null !== eI && void 0 !== eI ? eI : ""]) && void 0 !== LI ? LI : {})) {
              var LI;
              bI.set(AI, new lS({
                hasChunk: (LI, eI, AI) => II.isBlockInLoadedChunk(LI, eI, AI),
                qB: (LI, eI, AI) => II.blockIdToBlockName(II.getBlockId(LI, eI, AI)),
                pT: (LI, eI, AI, XI) => {
                  II.pT(LI, eI, AI, XI)
                },
                playParticles: LI => {
                  II.playParticleEffect(LI)
                }
              }, XI))
            }
            lI = (0, mS.f)((II => (0, sL.f)(II) ? (0, sL.b)(II) : null)), KI.resolveItemName = (LI, eI) => {
              const AI = II.getItemStat(aI, LI, "displayName");
              return AI && "object" === typeof AI && "translationKey" in AI ? eI(AI.translationKey, (0, uX.s)(AI.params, hS.c.shown)) : "string" === typeof AI ? eI(AI) : LI
            }, KI.quests.notifications.onShown = II => {
              "quest" === II ? nI.playSound(aI, "magicAccent1", 1, 1) : "skillLevel" === II ? nI.playSound(aI, "magicAccent1", 1, .6) : "landmark" === II ? nI.playSound(aI, "trumpetFlare", 1, .6) : "npcNote" === II ? nI.playSound(aI, "magicAccent2", .8, 1.1) : "started" === II ? nI.playSound(aI, (0, GS.f)("bigDrumSwish"), 1, 1) : nI.playSound(aI, (0, GS.f)("rpgHandleSmallLeather"), 1, 1)
            }, KI.forge.onPartSelected = () => {
              nI.playSound(aI, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, KI.forge.onOpened = () => {
              ! function(II) {
                II.preloadSounds(yS(4, !0).map((II => II.sound)))
              }(II)
            }, KI.forge.onForgeStarted = (LI, eI, AI) => function(II, LI, eI, AI, XI) {
              const aI = [],
                KI = [],
                SI = eI => {
                  const AI = II.playSound(LI, eI.Xv ? (0, GS.f)(eI.sound) : eI.sound, eI.volume, eI.rate);
                  AI && (KI.push(AI), void 0 !== eI.cutAfter && aI.push(setTimeout((() => {
                    AI.fade(AI.getVolume(), 0, 300)
                  }), eI.cutAfter)))
                };
              for (const fI of yS(eI, AI)) XI ? aI.push(setTimeout((() => {
                SI(fI)
              }), Math.max(0, fI.beat - fI.lead / fI.rate))) : fI.beat !== je && "magicAccent2" !== fI.sound && "trumpetFlare" !== fI.sound || SI(fI);
              return () => {
                for (const II of aI) clearTimeout(II);
                for (const II of KI) II.fade(II.getVolume(), 0, 120)
              }
            }(II, aI, LI, eI, AI), KI.smuggler.onBought = () => {
              (0, zS.d)(nI, aI)
            }, KI.compass.register(new cI(KI.map, !0)), KI.compass.register(new cI(KI.map, !1)), KI.compass.register(new BI(KI.map)), KI.compass.register(new hI((() => KI.quests.getSnapshot().compassTarget)));
            for (const eI of ["enemy", "npc"]) KI.compass.register(new JI(KI.map, eI, (LI => II.checkValid(LI) ? II.uC(LI) : void 0), (LI => II.isAlive(LI))))
          },
          onAfterRender: (II, LI) => {
            const eI = nI.checkValid(aI) ? nI.uC(aI) : null;
            KI.navigation.afterRender(eI, performance.now(), LI), KI.glowtide.afterRender(eI, LI.cameraHeading), KI.tideCharts.afterRender(eI), xI.afterRender()
          },
          onClose: () => {
            var II, LI, eI, AI, XI, aI, uI, TI, vI, cI, JI, BI, hI, wI, mI;
            kI && tI.i.unsubscribe(kI), null === (II = lI) || void 0 === II || II(), PI.dispose(), null === (LI = DI) || void 0 === LI || LI.dispose(), xI.dispose(), KI.dispose(), null === (eI = SI) || void 0 === eI || eI(), null === (AI = fI) || void 0 === AI || AI(), null === (XI = GI) || void 0 === XI || XI(), null === (aI = yI) || void 0 === aI || aI(), null === (uI = HI) || void 0 === uI || uI(), null === (TI = pI) || void 0 === TI || TI(), null === (vI = undefined) || void 0 === vI || vI(), null === (cI = zI) || void 0 === cI || cI(), null === (JI = dI) || void 0 === JI || JI(), null === (BI = CI) || void 0 === BI || BI(), null === (hI = UI) || void 0 === hI || hI(), null === (wI = undefined) || void 0 === wI || wI(), null === (mI = WI) || void 0 === mI || mI()
          },
          onPlayerChangeBlock: (II, LI, AI, XI, SI, fI) => {
            if (II === aI && "Air" === fI) {
              const II = nI.getClientOption(aI, "creative");
              KI.skills.predictBlock([LI, AI, XI], SI, II);
              const fI = function(II, LI) {
                  if ("hub" === LI || "farming_1" === LI || "mining_1" === LI) return !iI.has(II) || "hub" !== LI && "mining_1" !== LI ? Object.hasOwn(jI, II) ? jI[II] : void 0 : ZI
                }(SI, eI),
                GI = ("hub" === eI || "mining_1" === eI) && (TI.Tc.some((II => II === SI)) || Object.hasOwn(VI, SI) || "mining_1" === eI && "Block of Coal" === SI);
              II || void 0 === fI && !GI || nI.pT(LI, AI, XI, null !== fI && void 0 !== fI ? fI : ZI)
            }
          },
          onPlayerAttackEntity: (II, LI) => {
            if (II !== aI || "Player" !== nI.getEntityType(LI)) return;
            const [eI, AI, XI] = nI.uC(LI);
            nI.burstParticlePreset("critical", [eI, AI + 1, XI], 10)
          },
          onChangeBlockFail: II => {
            for (const {
                kI: LI
              }
              of II) KI.skills.rejectBlock(LI)
          },
          onReceivedMessageFromServer: (II, LI) => {
            if ("skyblockGatedPortal" === II) {
              var eI;
              const [II, AI] = LI;
              return void(null === (eI = bI.get(II)) || void 0 === eI || eI.Ry(AI))
            }
            if ("skyblockDailyReward" === II) return void KI.dailyReward.Ry(LI);
            if ("skyblockMailbox" === II) return void KI.mailbox.Ry(LI);
            if ("skyblockPortalTransit" === II) return void KI.portalTransit.Ry(LI);
            if ("skyblockLava" === II) return void PI.Ry(LI);
            if ("skyblockForge" === II) return void KI.forge.Ry(LI);
            if ("skyblockMagmaward" === II) return void KI.magmaward.Ry(LI);
            if ("skyblockGlowtide" === II) return void KI.glowtide.Ry(LI);
            if ("skyblockGlowMeter" === II) return void KI.glowMeter.Ry(LI);
            if ("skyblockHushWait" === II) return void KI.hushWait.Ry(LI);
            if ("skyblockPassage" === II) {
              const II = LI;
              return KI.passage.Ry(II), KI.reachLog.receivePassagePhase(II.passagePhase), CI ??= (0, wI.r)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: KI.passage.show
              }), void KI.keepersChair.receivePassage({
                keepersChairPassagePhase: II.passagePhase,
                keepersChairPassageNextPhase: II.passageNextPhase,
                keepersChairPassageTurnsInMs: II.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === II) {
              const II = LI;
              return KI.tideCharts.Ry(II), void(II.tideCharts.length > 0 && (UI ??= (0, wI.r)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: KI.tideCharts.show
              })))
            }
            if (II === YI.y) {
              var AI;
              const {
                hookId: II,
                waiting: eI
              } = LI;
              return void xI.hookWaiting(II, null !== (AI = null === eI || void 0 === eI ? void 0 : eI.remainingMs) && void 0 !== AI ? AI : null)
            }
            if ("skyblockBiteTell" === II) return void EI.receiveTell(LI);
            if ("skyblockSmuggler" === II) return void KI.smuggler.Ry(LI);
            if ("skyblockKeepersChair" === II) return KI.keepersChair.Ry(LI), void KI.lampLight.setAtChair(KI.keepersChair.isAtChair());
            if ("skyblockLampLight" === II) {
              const II = LI;
              var XI;
              if (KI.lampLight.Ry(II), II.lampLightReleasing) dI ??= (0, wI.r)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  KI.lampLight.setRelease(!1)
                }
              });
              else null === (XI = dI) || void 0 === XI || XI(), dI = void 0;
              return
            }
            if ("skyblockRegulars" === II) return void KI.regulars.Ry(LI);
            if ("skyblockHiddenWaters" === II) return void KI.hiddenWaters.Ry(LI);
            if ("skyblockReachLog" === II) return KI.reachLog.Ry(LI), void(zI ??= (0, wI.r)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: HA
              },
              onClick: KI.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === II) {
              for (const [II, eI, AI, XI] of LI) nI.pT(II, eI, AI, XI);
              return
            }
            if ("skyblockHud" === II) KI.receiveHud(LI);
            else if ("skyblockMap" === II) KI.map.Ry(LI);
            else if (II === rI.d) KI.skills.Ry(LI);
            else if (II === FI && "dialogue" === LI.kind) KI.dialogue.Ry(LI);
            else if (II === FI) KI.quests.Ry(LI);
            else if ("skyblockDungeons" === II) KI.dungeons.Ry(LI);
            else if ("sbCollections" === II) KI.collections.Ry(LI);
            else if ("skyblockQuestGraph" === II) KI.questGraph.Ry(LI);
            else {
              if ("skyblockAutographs" !== II) return;
              KI.autographs.Ry(LI)
            }
            if (!fI && KI.map.getSnapshot().enabled) {
              const II = (0, wI.r)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: KI.map.show
                }),
                LI = (0, qI.G)(KI.map.show);
              fI = () => {
                II(), LI()
              }
            }!GI && KI.skills.getSnapshot().enabled && (GI = (0, wI.r)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: KI.skills.show
            })), !pI && KI.collections.getSnapshot().enabled && (pI = (0, wI.r)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: KI.collections.show
            })), !yI && KI.quests.getSnapshot().enabled && (yI = (0, wI.r)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: KI.quests.show
            })), !WI && KI.autographs.getSnapshot().enabled && (WI = (0, wI.r)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: KI.autographs.show
            }));
            const aI = KI.dungeons.getSnapshot().enabled;
            var uI;
            (GI || yI || aI) && vI !== aI && (vI = aI, null === (uI = HI) || void 0 === uI || uI(), HI = (0, wI.r)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: DS
              },
              disabled: !aI,
              panel: !0,
              onClick: KI.dungeons.show
            }));
            SI || (SI = (0, qI.I)((0, mI.createElement)(SS, {
              controller: KI
            }), {
              content: (0, mI.createElement)(fS, {
                controller: KI
              }),
              onClose: KI.close
            }))
          },
          gy: () => {
            var II;
            for (const LI of bI.values()) LI.gy();
            PI.gy(), null === (II = DI) || void 0 === II || II.gy(), KI.skills.gy(), KI.quests.gy(), KI.dailyReward.gy(), KI.mailbox.gy(), KI.map.gy()
          }
        }
      }
  },
  66060: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      h: () => XI
    });
    var AI = eI(441);
    const XI = (0, AI.zb)([0, 0, -1]),
      aI = [{
        name: "S",
        bearing: (0, AI.zb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, AI.zb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: XI
      }, {
        name: "W",
        bearing: (0, AI.zb)([1, 0, 0])
      }]
  },
  65602: (II, LI, eI) => {
    function AI(II, LI, eI) {
      const AI = new Set,
        XI = new ResizeObserver(eI),
        aI = () => {
          const LI = new Set(document.querySelectorAll(II));
          let aI = !1;
          for (const II of AI) LI.has(II) || (XI.unobserve(II), AI.delete(II), aI = !0);
          for (const II of LI) AI.has(II) || (XI.observe(II), KI.observe(II, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), AI.add(II));
          aI && eI()
        },
        KI = new MutationObserver((LI => {
          LI.some((II => "attributes" === II.type)) && eI(), LI.some((LI => function(II, LI, eI) {
            if ("childList" !== II.type) return !1;
            for (const AI of II.addedNodes)
              if (AI instanceof Element && (AI.matches(LI) || AI.querySelector(LI))) return !0;
            for (const AI of II.removedNodes)
              if (AI instanceof Element)
                for (const II of eI)
                  if (AI.contains(II)) return !0;
            return !1
          }(LI, II, AI))) && aI()
        }));
      KI.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const SI of LI) XI.observe(SI);
      return window.addEventListener("resize", eI), aI(), eI(), () => {
        XI.disconnect(), KI.disconnect(), window.removeEventListener("resize", eI)
      }
    }
    eI.d(LI, {
      e: () => AI
    })
  },
  66067: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      h: () => aI
    });
    var AI = eI(66060);

    function XI(II, LI, eI) {
      return [100 * (eI.mapMaxX - II) / (eI.mapMaxX - eI.mapMinX), 100 * (LI - eI.mapMinZ) / (eI.mapMaxZ - eI.mapMinZ)]
    }

    function aI(II, LI, eI, aI) {
      const [KI, SI] = XI(II, LI, aI), fI = AI.h - eI;
      return {
        rotation: fI,
        transform: `rotate(${fI}rad) translate(-${KI}%, -${SI}%)`
      }
    }
  },
  12827: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      h: () => fI
    });
    var AI = eI(26),
      XI = eI(1713),
      aI = eI(121);
    const KI = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function SI() {
      return (0, aI.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fI = new class {
      constructor(II) {
        this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(II, LI) {
        var eI;
        if (!this.deps.enabled()) return;
        const AI = KI[II],
          XI = null !== LI && void 0 !== LI ? LI : AI.pattern;
        if (null === XI) return void console.warn("No vibration pattern for", II);
        const aI = this.deps.now();
        aI - this.lastAnyAt < 40 && AI.priority < this.playingPriority || aI - (null !== (eI = this.lastAt.get(II)) && void 0 !== eI ? eI : -1 / 0) < AI.minGapMs || aI < this.playingUntil && AI.priority < this.playingPriority || (this.lastAt.set(II, aI), this.lastAnyAt = aI, this.playingUntil = aI + XI.reduce(((II, LI) => II + LI), 0), this.playingPriority = AI.priority, this.deps.vibrate(XI))
      }
    }({
      vibrate: II => {
        navigator.vibrate([...II])
      },
      now: () => performance.now(),
      enabled: () => SI() && AI.e.get("isTouchScreen") && AI.e.get("clientEscMenuOptions").vibration && !(0, XI.g)()
    })
  },
  65611: (II, LI, eI) => {
    eI.d(LI, {
      c: () => vI
    });
    var AI = eI(896),
      XI = eI(54248);
    const aI = 1.2,
      KI = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        gS: .5,
        ceI: !1
      },
      SI = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        gS: .5,
        ceI: !1
      },
      fI = {
        physicsBodyDimensions: {
          width: AI.i.bH,
          height: AI.i.kH
        },
        hitBoxDimensions: {
          width: AI.i.bH + .4,
          height: AI.i.kH + .6
        },
        eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
        rideHeight: AI.i.kH - .3,
        gS: .5,
        ceI: !1
      },
      GI = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        gS: .5,
        ceI: !1
      },
      uI = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        gS: .5,
        ceI: !1
      },
      yI = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        gS: .5,
        ceI: !1
      },
      TI = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        gS: .5,
        ceI: !1
      },
      HI = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: AI.i.bH,
            height: AI.i.kH
          },
          hitBoxDimensions: {
            width: AI.i.bH + .4,
            height: AI.i.kH + .6
          },
          eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
          rideHeight: AI.i.kH - .1,
          gS: XI.e.gS,
          ceI: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          gS: .5,
          ceI: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          gS: .5,
          ceI: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          gS: .5,
          ceI: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          gS: .5,
          ceI: !1
        },
        Camel: {
          modelScale: aI,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          gS: .5,
          ceI: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          gS: .5,
          ceI: !1
        },
        "Cave Golem": KI,
        "Draugr Zombie": {
          ...fI,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": fI,
        "Frost Golem": KI,
        "Frost Zombie": {
          ...fI,
          defaultPose: "zombie"
        },
        "Frost Skeleton": fI,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: AI.i.bH,
            height: AI.i.kH
          },
          hitBoxDimensions: {
            width: AI.i.bH + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          gS: .5,
          ceI: !1
        },
        Wolf: GI,
        Bear: uI,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          gS: .5,
          ceI: !1
        },
        Stag: yI,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          gS: .5,
          ceI: !1
        },
        Gorilla: TI,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          gS: .5,
          ceI: !1
        },
        "Draugr Huntress": fI,
        "Magma Golem": KI,
        "Spirit Golem": KI,
        "Spirit Wolf": GI,
        "Spirit Bear": uI,
        "Spirit Stag": yI,
        "Spirit Gorilla": TI,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          gS: .5,
          ceI: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          gS: .5,
          ceI: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          gS: .5,
          ceI: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: AI.i.bH,
            height: AI.i.kH
          },
          hitBoxDimensions: {
            width: AI.i.bH + .4,
            height: AI.i.kH + .6
          },
          eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
          rideHeight: AI.i.kH - .1,
          gS: .5,
          ceI: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          gS: .5,
          ceI: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: AI.i.bH,
            height: AI.i.kH
          },
          hitBoxDimensions: {
            width: AI.i.bH + .4,
            height: AI.i.kH + .6
          },
          eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
          rideHeight: AI.i.kH - .1,
          gS: .5,
          ceI: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          gS: .5,
          ceI: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          gS: .5,
          ceI: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          gS: .5,
          ceI: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          gS: .5,
          ceI: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          gS: .5,
          ceI: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          gS: .5,
          ceI: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          gS: .5,
          ceI: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          gS: .5,
          ceI: !1
        },
        Zombie: {
          ...fI,
          defaultPose: "zombie"
        },
        Skeleton: fI,
        Mummy: {
          ...fI,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          gS: .5,
          ceI: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          gS: .5,
          ceI: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          gS: .5,
          ceI: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          gS: .5,
          ceI: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          gS: .5,
          ceI: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          gS: .5,
          ceI: !1
        },
        "Iron Guardian": SI,
        "Gold Guardian": SI,
        "Diamond Guardian": SI,
        "Moonstone Guardian": SI,
        "Iron Goofy Golem": SI,
        "Gold Goofy Golem": SI,
        "Diamond Goofy Golem": SI,
        "Moonstone Goofy Golem": SI,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          gS: .5,
          ceI: !1
        }
      };

    function vI(II) {
      return HI[II]
    }
  },
  9678: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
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
  },
  13120: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => AI
    });
    const AI = "skyblockSkills",
      XI = "skills_test_gym"
  },
  66084: (II, LI, eI) => {
    var AI = {
      "./combat_1.png": 66086,
      "./dungeon_crumbling_crypt.png": 66088,
      "./dungeon_frozen_hollow.png": 66094,
      "./dungeon_wildwood_grove.png": 66100,
      "./dungeons.png": 66105,
      "./farming_1.png": 66113,
      "./fishing_1.png": 66118,
      "./hub.png": 66121,
      "./island.png": 66123,
      "./mining_1.png": 66129,
      "./mining_1_bridge.png": 66132,
      "./mining_1_gallery.png": 66134,
      "./mining_1_hollow.png": 66143,
      "./mining_1_village.png": 66151
    };

    function XI(II) {
      var LI = aI(II);
      return eI(LI)
    }

    function aI(II) {
      if (!eI.o(AI, II)) {
        var LI = new Error("Cannot find module '" + II + "'");
        throw LI.code = "MODULE_NOT_FOUND", LI
      }
      return AI[II]
    }
    XI.keys = function() {
      return Object.keys(AI)
    }, XI.resolve = aI, II.exports = XI, XI.id = 66084
  },
  66086: (II, LI, eI) => {
    II.exports = eI.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66088: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66094: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66100: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66105: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66113: (II, LI, eI) => {
    II.exports = eI.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66118: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66121: (II, LI, eI) => {
    II.exports = eI.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66123: (II, LI, eI) => {
    II.exports = eI.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66129: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66132: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66134: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66143: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66151: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);