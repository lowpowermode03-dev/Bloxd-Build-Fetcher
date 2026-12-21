export const id = 33;
export const ids = [33, 68];
export const modules = {
  65088: (EE, mE, XE) => {
    var uE = {
      "./combat_1.png": 65091,
      "./dungeon_crumbling_crypt.png": 65099,
      "./dungeon_frozen_hollow.png": 65105,
      "./dungeon_wildwood_grove.png": 65108,
      "./dungeons.png": 65113,
      "./farming_1.png": 65119,
      "./fishing_1.png": 65124,
      "./hub.png": 65133,
      "./island.png": 65142,
      "./mining_1.png": 65148,
      "./mining_1_bridge.png": 65155,
      "./mining_1_gallery.png": 65164,
      "./mining_1_hollow.png": 65168,
      "./mining_1_village.png": 65170
    };

    function OE(EE) {
      var mE = pE(EE);
      return XE(mE)
    }

    function pE(EE) {
      if (!XE.o(uE, EE)) {
        var mE = new Error("Cannot find module '" + EE + "'");
        throw mE.code = "MODULE_NOT_FOUND", mE
      }
      return uE[EE]
    }
    OE.keys = function() {
      return Object.keys(uE)
    }, OE.resolve = pE, EE.exports = OE, OE.id = 65088
  },
  7895: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => AE,
      g: () => PE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(1530),
      UE = XE(7900),
      DE = XE(2599),
      qE = XE(4247),
      CE = XE(7904),
      IE = XE(1412);
    const cE = new WeakMap;
    let LE = 0;

    function ME(EE) {
      let mE = cE.get(EE);
      return void 0 === mE && (mE = LE++, cE.set(EE, mE)), mE
    }

    function eE(EE) {
      let {
        piece: mE
      } = EE;
      return "space" === mE.kind ? (0, IE.jsx)(IE.Fragment, {
        children: mE.text
      }) : (0, IE.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${mE.delayMs}ms`
        },
        children: (0, IE.jsx)(UE.c, {
          text: "icon" === mE.kind ? `[[${mE.icon}]]` : mE.text
        })
      })
    }

    function AE(EE) {
      let {
        display: mE
      } = EE;
      const {
        selectedLanguage: XE
      } = (0, lE.F)(), uE = (0, pE.useMemo)((() => (0, CE.d)((0, CE.f)(mE).plan.pieces)), [mE, XE.code]);
      return (0, IE.jsxs)("div", {
        className: OE()("Dialogue", {
          DialogueAnimateIn: !1 !== mE.animateIn
        }),
        children: [mE.speakerName && (0, IE.jsx)(DE.c, {
          text: mE.speakerName,
          className: "DialogueSpeaker"
        }), (0, IE.jsx)("p", {
          className: "DialogueLine",
          children: uE.map(((EE, mE) => 1 === EE.length && "space" === EE[0].kind ? EE[0].text : (0, IE.jsx)("span", {
            className: "DialogueGlue",
            children: EE.map(((EE, mE) => (0, IE.jsx)(eE, {
              piece: EE
            }, mE)))
          }, mE)))
        })]
      })
    }
    const PE = (0, pE.memo)((function() {
      const EE = (0, qE.l)("dialogue");
      return (0, IE.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: EE && (0, IE.jsx)(AE, {
          display: EE
        }, ME(EE))
      })
    }))
  },
  7900: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE
    });
    var uE = XE(86),
      OE = XE(452),
      pE = XE(2778),
      lE = XE(1412);

    function UE(EE) {
      let {
        text: mE
      } = EE;
      const XE = [];
      let UE = "";
      return (0, OE.Jc)(mE).forEach(((EE, mE) => {
        if ("string" === typeof EE || !(0, pE.f)(EE.icon)) return void(UE += "string" === typeof EE ? EE : EE.icon);
        const OE = Math.max(0, UE.trimEnd().search(/\S{1,12}$/));
        XE.push((0, lE.jsxs)(uE.Fragment, {
          children: [UE.slice(0, OE), (0, lE.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [UE.slice(OE), (0, lE.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": EE.icon,
              children: (0, lE.jsx)(pE.e, {
                itemName: EE.icon,
                amount: 0
              })
            })]
          })]
        }, mE)), UE = ""
      })), XE.push(UE), (0, lE.jsx)(lE.Fragment, {
        children: XE
      })
    }
  },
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
  64821: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    class uE {
      constructor(EE, mE, XE) {
        this.DI = EE, this.beforeOpen = mE, this.afterClose = XE, this.open = !1, this.KL = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.KL && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(EE) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(EE)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.KL = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.KL || (this.snapshot = this.buildSnapshot(), this.DI(this.snapshot))
      }
    }
  },
  64451: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      SkyblockEntityFacing: () => UE,
      needsSkyblockEntityFacing: () => lE
    });
    var uE = XE(751),
      OE = XE(3930),
      pE = XE(53603);

    function lE(EE, mE) {
      if (EE.metaInfo === uE.b || "Iron Guardian" === EE.type || "Gold Guardian" === EE.type) return !0;
      if ("Pig" === EE.type) return "sitting" === EE.pose;
      if ("Person" !== EE.meshKind || void 0 === EE.meshOpts) return !1;
      let XE = null === mE || void 0 === mE ? void 0 : mE.get(EE.meshOpts);
      if (void 0 === XE) {
        var pE, lE;
        const uE = (0, OE.e)(EE);
        XE = !1, "pig_napoleon" === (null === uE || void 0 === uE || null === (pE = uE.opts.textures) || void 0 === pE ? void 0 : pE.head) ? XE = !0 : "npc_pig_head" === (null === uE || void 0 === uE || null === (lE = uE.opts.textures) || void 0 === lE ? void 0 : lE.head) && (XE = "sitting" === uE.opts.pose || "sitting"), mE && (mE.size >= 256 && mE.clear(), mE.set(EE.meshOpts, XE))
      }
      return "sitting" === XE ? "sitting" === EE.pose : XE
    }(0, pE.f)("skyblock", ((EE, mE) => {
      mE.setFacingTolerance(lE(EE) ? 0 : null)
    }));
    class UE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = EE, this.alsoVisit = mE, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = EE => {
          var mE;
          const XE = this.api.getEntityInfo(EE);
          XE && (lE(XE, this.meshFacingCache) && (this.api.setFacingTolerance(EE, 0), this.nextFacing.add(EE)), null === (mE = this.alsoVisit) || void 0 === mE || mE.call(this, EE, XE))
        }
      }
      KI() {
        const {
          api: EE
        } = this, mE = this.nextFacing;
        EE.forEachEntity(this.visit);
        for (const XE of this.facing) mE.has(XE) || EE.setFacingTolerance(XE, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = mE
      }
      dispose() {
        for (const EE of this.facing) this.api.setFacingTolerance(EE, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  65082: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => gU
    });
    var uE = XE(44831);
    const OE = "island";
    var pE = XE(65075);

    function lE(EE, mE, XE) {
      const uE = "local" === mE,
        lE = EE.background,
        DE = mE => lE ? (0, pE.e)(mE[0] - EE.mapOrigin[0], mE[2] - EE.mapOrigin[2], lE.bounds) : [50, 50],
        qE = (EE.insideDungeon ? [] : EE.landmarks).map((EE => {
          var mE, uE;
          return {
            id: EE.id,
            name: XE(EE.visited && EE.nameKey ? null !== (mE = EE.mapLabelKey) && void 0 !== mE ? mE : EE.nameKey : "skyblockGame:mapUnknown"),
            icon: EE.visited && null !== (uE = EE.icon) && void 0 !== uE ? uE : "unknown",
            visited: EE.visited,
            current: !1,
            position: DE(EE.position),
            travelKind: "landmark",
            travelId: EE.id
          }
        })),
        CE = EE.zones.map((mE => {
          var uE;
          return {
            id: mE.id,
            name: XE(mE.visited && mE.nameKey ? mE.nameKey : "skyblockGame:mapUnknown"),
            icon: mE.visited && null !== (uE = mE.icon) && void 0 !== uE ? uE : "unknown",
            visited: mE.visited,
            current: mE.id === EE.zoneId,
            position: mE.position,
            thumbnail: mE.visited ? mE.id : void 0,
            travelKind: "zone",
            travelId: mE.id
          }
        })),
        IE = EE.insideDungeon || !lE ? [] : EE.portals.map((EE => {
          var mE;
          return {
            id: EE.id,
            name: XE(null !== (mE = EE.nameKey) && void 0 !== mE ? mE : "skyblockGame:mapUnknown"),
            icon: EE.visited ? "dungeons" === EE.destination ? "portal_orange" : "portal" : "unknown",
            visited: EE.visited,
            current: !1,
            position: DE(EE.position),
            colour: EE.colour,
            travelKind: "zone",
            travelId: EE.destination
          }
        })),
        cE = uE ? qE : CE,
        LE = cE.filter((EE => EE.visited)).length,
        ME = lE ? (lE.bounds.mapMaxX - lE.bounds.mapMinX) / (lE.bounds.mapMaxZ - lE.bounds.mapMinZ) : 2,
        eE = lE ? JSON.stringify([lE.bounds, EE.mapOrigin]) : "";
      return {
        local: uE,
        points: cE,
        portals: uE ? IE : [],
        progress: cE.length ? XE("skyblockGame:mapDiscovered", {
          current: String(LE),
          total: String(cE.length)
        }) : null,
        percent: cE.length ? 100 * LE / cE.length : 0,
        canTravel: [...cE, ...uE ? IE : []].some((EE => EE.visited && !EE.current)),
        noLandmarks: uE && !EE.insideDungeon && 0 === qE.length,
        background: lE ? {
          imageKey: lE.imageKey,
          fallbackImageKey: EE.zoneId,
          geometryKey: eE,
          label: XE(lE.labelKey),
          colour: lE.backgroundColour,
          ratio: ME
        } : null,
        connections: UE(EE.zones),
        minimap: lE ? {
          imageKey: lE.imageKey,
          fallbackImageKey: EE.zoneId,
          geometryKey: eE,
          label: XE(lE.labelKey),
          colour: lE.backgroundColour,
          caption: XE(EE.zoneId === OE ? "skyblockGame:zoneIsland" : lE.labelKey),
          width: (lE.bounds.mapMaxX - lE.bounds.mapMinX) / lE.minimapSpan * 100 + "%",
          height: (lE.bounds.mapMaxZ - lE.bounds.mapMinZ) / lE.minimapSpan * 100 + "%",
          markers: [...qE, ...IE]
        } : null
      }
    }

    function UE(EE) {
      const mE = new Set;
      return EE.flatMap((XE => XE.connections.flatMap((uE => {
        const OE = EE.find((EE => EE.id === uE)),
          pE = [XE.id, uE].sort().join("|");
        return !OE || mE.has(pE) ? [] : (mE.add(pE), [{
          id: `${XE.id}-${uE}`,
          start: XE.position,
          end: OE.position,
          explored: XE.visited && OE.visited
        }])
      }))))
    }
    var DE = XE(64821);
    class qE extends DE.c {}
    const CE = "skyblockMapView";
    class IE extends qE {
      constructor(EE, mE, XE) {
        let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          lE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(EE, OE, pE), this.requestTravel = mE, this.translate = XE, this.now = lE, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = EE => {
          this.tab = EE, this.feedbackKey = "", this.emit()
        }, this.travel = (EE, mE) => {
          if (!this.map || this.pending || this.KL) return;
          const XE = ("zone" === EE ? this.map.zones : this.map.landmarks).find((EE => EE.id === mE));
          if (XE) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in XE && !XE.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (XE.visited)
              if ("zone" === EE && mE === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const XE = ++this.nextRequestId;
                this.pending = {
                  requestId: XE,
                  expiresAt: this.now() + uE.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: EE,
                  mapTravelTargetId: mE,
                  mapTravelRequestId: XE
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
      setTranslator(EE) {
        this.translate = EE, this.emit()
      }
      RI(EE) {
        var mE;
        if (!this.KL)
          if ("entities" !== EE.kind)
            if ("open" !== EE.kind) {
              var XE, uE;
              if ("snapshot" === EE.kind)(null === (XE = EE.snapshot) || void 0 === XE ? void 0 : XE.zoneId) !== (null === (uE = this.map) || void 0 === uE ? void 0 : uE.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = EE.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === EE.kind) {
                var OE;
                EE.requestId === (null === (OE = this.pending) || void 0 === OE ? void 0 : OE.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (EE.requestId === (null === (mE = this.pending) || void 0 === mE ? void 0 : mE.requestId)) {
                var pE;
                this.pending = null, this.feedbackKey = null !== (pE = EE.errorKey) && void 0 !== pE ? pE : "", null === EE.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = EE.entities
      }
      KI() {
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
          presentation: this.map ? lE(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var cE = XE(460);
    const LE = 67.5 * Math.PI / 180;

    function ME(EE, mE) {
      const XE = Math.abs(EE);
      if (XE > LE || mE.trackHalfWidth <= 0) return null;
      const uE = mE.trackHalfWidth,
        OE = mE.screenHalfWidth / (mE.tanHalfFovX * Math.max(.5, Math.cos(mE.pitch))),
        pE = Math.min(Math.atan(.6 * uE / OE), .75 * LE),
        lE = OE * Math.tan(pE);
      let UE;
      if (XE <= pE) UE = OE * Math.tan(XE);
      else {
        const EE = LE - pE,
          mE = Math.max(0, OE * EE / (Math.cos(pE) ** 2 * (uE - lE)) - 1),
          DE = (XE - pE) / EE;
        UE = lE + (uE - lE) * (1 + mE) * DE / (1 + mE * DE)
      }
      return 50 + Math.sign(EE) * UE * 50 / uE
    }
    class eE {
      constructor(EE, mE) {
        this.map = EE, this.visited = mE, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = mE ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const EE = this.map.getSnapshot().map;
        return !EE || EE.insideDungeon ? [] : EE.landmarks.filter((EE => EE.visited === this.visited)).map((EE => {
          var mE, XE;
          return {
            id: `landmark:${EE.id}`,
            position: EE.position,
            icon: null !== (mE = EE.icon) && void 0 !== mE ? mE : "unknown",
            nameKey: null !== (XE = EE.nameKey) && void 0 !== XE ? XE : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class AE {
      constructor(EE, mE, XE, uE) {
        this.map = EE, this.kind = mE, this.position = XE, this.alive = uE, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = mE, this.range = "enemy" === mE ? 48 : 64, this.limit = 12
      }
      Fy(EE) {
        if ("enemy" !== this.kind || this.alive(EE.wO)) return this.position(EE.wO)
      }
      getPoints() {
        const EE = [];
        for (const uE of this.map.getEntities()) {
          if (uE.kind !== this.kind || "enemy" === this.kind && !this.alive(uE.compassEntityId)) continue;
          const OE = this.position(uE.compassEntityId);
          var mE, XE;
          if (OE) EE.push({
            id: `${this.kind}:${uE.compassEntityId}`,
            wO: uE.compassEntityId,
            kind: this.kind,
            icon: null !== (mE = uE.icon) && void 0 !== mE ? mE : uE.npcSkin ? `npc_${uE.npcSkin}` : this.kind,
            displayName: uE.displayName,
            position: OE,
            nameKey: null !== (XE = uE.nameKey) && void 0 !== XE ? XE : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return EE
      }
    }
    class PE {
      constructor(EE) {
        this.map = EE, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const EE = this.map.getSnapshot().map;
        return !EE || EE.insideDungeon ? [] : EE.portals.map((EE => {
          var mE;
          return {
            id: "portal:" + EE.id,
            kind: "portal",
            position: EE.position,
            nameKey: null !== (mE = EE.nameKey) && void 0 !== mE ? mE : "skyblockGame:compassUnvisitedZone",
            icon: EE.visited ? "dungeons" === EE.destination ? "portal_orange" : "portal" : "unknown",
            colour: EE.colour
          }
        }))
      }
    }
    class oE {
      constructor(EE) {
        this.target = EE, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const EE = this.target();
        return EE ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: EE.position,
          nameKey: EE.nameKey
        }] : []
      }
    }

    function JE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EE.position;
      const OE = uE[0] - mE[0],
        pE = uE[2] - mE[2];
      return {
        ...EE,
        position: uE,
        offset: cE.c.computeShortestRotation(XE, (0, cE.qb)([OE, 0, pE])),
        distance: Math.hypot(OE, uE[1] - mE[1], pE)
      }
    }
    let TE;

    function yE(EE, mE) {
      var XE;
      return (null === (XE = TE) || void 0 === XE ? void 0 : XE.locale) !== mE && (TE = {
        locale: mE,
        near: new Intl.NumberFormat(mE, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(mE, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (EE < 10 ? TE.near : TE.far).format(EE)
    }
    class bE {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(EE) {
        return this.providers.set(EE.id, EE), this.refreshAt = 0, () => {
          this.providers.get(EE.id) === EE && (this.providers.delete(EE.id), this.refreshAt = 0)
        }
      }
      frame(EE, mE, XE) {
        if (XE >= this.refreshAt) {
          this.refreshAt = XE + 200, this.candidates = [];
          for (const mE of this.providers.values()) {
            if (!mE.enabled) continue;
            const XE = mE.getPoints().map((mE => {
              const XE = mE.position;
              return {
                point: mE,
                distance: Math.hypot(XE[0] - EE[0], XE[1] - EE[1], XE[2] - EE[2])
              }
            })).filter((EE => EE.distance <= mE.range)).sort(((EE, mE) => EE.distance - mE.distance)).slice(0, mE.limit);
            for (const {
                point: EE
              }
              of XE) this.candidates.push({
              provider: mE,
              point: EE
            })
          }
        }
        const uE = [];
        for (const {
            point: OE,
            provider: pE
          }
          of this.candidates) {
          if (!pE.enabled) continue;
          const XE = pE.Fy ? pE.Fy(OE) : OE.position;
          if (XE) {
            const pE = JE(OE, EE, mE, XE);
            Math.abs(pE.offset) <= LE && uE.push(pE)
          }
        }
        return uE
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var HE = XE(4277),
      hE = XE(86);
    const jE = [{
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
      zE = jE.length;

    function QE(EE) {
      return EE >= zE ? 1 : EE + 1
    }
    const SE = "skyblockQuests",
      iE = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      sE = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function RE(EE) {
      let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const XE = Math.max(0, Math.floor(EE)),
        uE = Math.floor(XE % 1e3 / 100),
        OE = Math.floor(XE / 1e3),
        pE = OE % 60,
        lE = Math.floor(OE / 60),
        UE = lE % 60,
        DE = Math.floor(lE / 60),
        qE = EE => EE < 10 ? `0${EE}` : String(EE),
        CE = mE ? `.${uE}` : "";
      return DE > 0 ? `${DE}:${qE(UE)}:${qE(pE)}${CE}` : `${UE}:${qE(pE)}${CE}`
    }
    const BE = "skyblockDevQuests",
      fE = "none",
      KE = {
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
      gE = "Compressed Messy Stone",
      WE = {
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
      xE = ["Stone", "Diorite", "Andesite", "Granite"],
      NE = new Set(xE),
      FE = (Object.keys(WE), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const wE = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function GE(EE, mE) {
      const XE = Math.floor(5 * EE / (2 * mE + 1));
      return Math.min(4, Math.max(0, XE))
    }
    var vE = XE(787);
    var nE = XE(13100);
    var VE = XE(64401),
      YE = XE(4274),
      kE = XE(33),
      rE = XE(12769);
    const ZE = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      dE = 1e3;

    function aE(EE) {
      return Math.max(0, EE)
    }

    function tE(EE) {
      return 1 + .01 * aE(EE)
    }

    function Em(EE) {
      return 1 + .005 * aE(EE)
    }

    function mm(EE) {
      return 1 + .005 * aE(EE)
    }

    function Xm(EE) {
      return .01 * aE(EE)
    }

    function um(EE) {
      return 150 / (150 + aE(EE))
    }

    function Om(EE) {
      return 1 + .002 * aE(EE)
    }

    function pm(EE) {
      return Math.round(10 * EE) / 10
    }

    function lm(EE, mE) {
      switch (EE) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: pm(100 * (Em(mE) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: pm(100 * (tE(mE) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: pm(100 * (mm(mE) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: pm(100 * Xm(mE))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: pm(100 * (1 - um(mE)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: pm(100 * (Om(mE) - 1))
          }
      }
    }

    function Um(EE) {
      return "farming" === EE ? 200 : 100
    }

    function Dm(EE, mE) {
      if (!Number.isSafeInteger(EE) || EE < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const XE = Um(mE),
        uE = EE => function(EE, mE) {
          return Um(EE) * mE * (mE + 1) / 2
        }(mE, EE);
      let OE = Math.min(dE, Math.floor((Math.sqrt(8 * EE / XE + 1) - 1) / 2));
      return OE < dE && uE(OE + 1) <= EE ? OE++ : uE(OE) > EE && OE--, {
        totalXp: EE,
        level: OE,
        xpIntoLevel: EE - uE(OE),
        xpForNextLevel: OE === dE ? null : XE * (OE + 1)
      }
    }
    const qm = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function Cm(EE) {
      return qm.has(EE)
    }
    const Im = new Set(cE.db);

    function cm(EE) {
      return Im.has(EE)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Lm = {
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
      Mm = {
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
      em = {
        ...Mm,
        ...Object.fromEntries(Object.entries(FE).map((EE => {
          let [mE, XE] = EE;
          return [mE, 9 * Mm[XE]]
        })))
      },
      Am = {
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
      Pm = {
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
    const om = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Jm = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Tm(EE) {
      return `rgb(${Jm[EE].join(", ")})`
    }

    function ym(EE, mE, XE) {
      if (!XE) return EE(mE);
      const uE = {};
      for (const [OE, pE] of Object.entries(XE)) uE[OE] = "string" === typeof pE ? pE : EE(pE.translationKey);
      return EE(mE, uE)
    }
    class bm {
      constructor(EE, mE) {
        this.now = EE, this.getJournal = mE, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(EE) {
        const mE = Hm(EE);
        if (mE) this.pending.push(EE);
        else {
          const mE = this.pending.findIndex(Hm);
          this.pending.splice(-1 === mE ? this.pending.length : mE, 0, EE)
        }
        return (null === this.current || null !== this.followUp && !mE) && (this.advance(), !0)
      }
      setHeld(EE) {
        return this.held = EE, !EE && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      KI() {
        const EE = this.getJournal(),
          mE = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === mE ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === mE || void 0 === mE ? void 0 : mE.kind) && EE && EE.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === mE || void 0 === mE ? void 0 : mE.kind)) {
          const EE = this.findFollowUp(this.current);
          if ("step" !== (null === EE || void 0 === EE ? void 0 : EE.kind) || EE.questId !== mE.questId || EE.step.id !== mE.step.id) return this.showFollowUp(EE, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(EE, mE, XE) {
        var uE, OE, pE, lE;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, EE, XE);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, EE);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, EE, mE);
        const {
          questCompletionKind: UE,
          questCompletionNameKey: DE
        } = this.current, qE = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, CE = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, IE = "step" === (null === (uE = this.followUp) || void 0 === uE ? void 0 : uE.kind) ? this.followUp : null, cE = "explore" === (null === (OE = this.followUp) || void 0 === OE ? void 0 : OE.kind);
        let LE;
        return LE = cE ? EE("skyblockGame:questExploreTitle") : null !== IE ? "quest" === UE ? EE("skyblockGame:questNextQuestTitle", {
          quest: EE(IE.questNameKey)
        }) : EE("skyblockGame:questNextStepTitle") : EE("started" === UE ? "skyblockGame:questStartedTitle" : "quest" === UE ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? UE : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: LE,
          name: cE ? mE("skyblockGame:questExploreName") : null !== IE ? ym(mE, IE.step.nameKey, IE.step.nameParams) : ym(mE, DE, qE),
          description: cE ? mE("skyblockGame:questExploreDescription") : null === IE ? null : ym(mE, IE.step.descriptionKey, IE.step.descriptionParams),
          reward: null === this.followUp && CE > 0 ? mE("skyblockGame:questCoinRewardSuffix", {
            amount: CE.toLocaleString(XE)
          }) : null,
          iconItem: null !== (pE = null === IE || void 0 === IE ? void 0 : IE.step.questIconItem) && void 0 !== pE ? pE : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== IE && (null === (lE = this.getJournal()) || void 0 === lE ? void 0 : lE.trackedQuestId) === IE.questId ? IE.step.nameKey : null
        }
      }
      getSkillLevelView(EE, mE, XE) {
        let {
          skill: uE,
          beforeLevel: OE,
          level: pE
        } = EE;
        const lE = lm(uE, OE),
          UE = lm(uE, pE);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: mE(`skyblockGame:${uE}`),
          name: mE("skyblockGame:skillLevelUp", {
            to: pE.toLocaleString(XE)
          }),
          description: lE.percent === UE.percent ? null : mE(`${UE.translationKey}Change`, {
            before: lE.percent.toLocaleString(XE),
            after: UE.percent.toLocaleString(XE)
          }),
          reward: null,
          iconItem: om[uE],
          accent: Tm(uE),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(EE, mE) {
        let {
          landmarkNameKey: XE
        } = EE;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: mE("skyblockGame:landmarkDiscovered"),
          name: mE(XE),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(EE, mE, XE) {
        let {
          titleKey: uE,
          textKey: OE,
          params: pE = {},
          nameKeys: lE = {},
          iconItem: UE = null
        } = EE;
        const DE = {
          ...pE
        };
        for (const [qE, CE] of Object.entries(lE)) DE[qE] = mE(CE);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: mE(uE),
          name: XE(OE, DE),
          description: null,
          reward: null,
          iconItem: UE,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var EE;
        if (null !== this.followUp) return 5600;
        switch (null === (EE = this.current) || void 0 === EE ? void 0 : EE.questCompletionKind) {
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
      showFollowUp(EE, mE) {
        null === EE || this.held ? this.advance() : (this.followUp = EE, this.token++, this.shownAt = this.now(), this.expiresAt = null !== mE && void 0 !== mE ? mE : this.shownAt + this.durationMs())
      }
      findFollowUp(EE) {
        var mE;
        const XE = this.getJournal();
        if (!XE || this.hasPendingQuestPopup() || Hm(EE)) return null;
        const uE = "started" === EE.questCompletionKind ? XE.active.some((mE => mE.id === EE.questCompletionQuestId)) : "quest" === EE.questCompletionKind ? XE.completed.some((mE => mE.id === EE.questCompletionQuestId)) : [...XE.active, ...XE.completed].some((mE => mE.id === EE.questCompletionQuestId && mE.subquests.some((mE => mE.id === EE.questCompletionStepId && "completed" === mE.status))));
        if (!uE) return null;
        if ("quest" === EE.questCompletionKind && 0 === XE.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const OE = XE.active.find((EE => EE.id === XE.trackedQuestId)),
          pE = null !== (mE = null === OE || void 0 === OE ? void 0 : OE.subquests.find((EE => "ready" === EE.status))) && void 0 !== mE ? mE : null === OE || void 0 === OE ? void 0 : OE.subquests.find((EE => "active" === EE.status));
        return pE ? {
          kind: "step",
          questId: OE.id,
          questNameKey: OE.nameKey,
          step: pE
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((EE => !Hm(EE)))
      }
      advance() {
        var EE;
        this.current = this.held ? null : null !== (EE = this.pending.shift()) && void 0 !== EE ? EE : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function Hm(EE) {
      return hm(EE.questCompletionKind)
    }

    function hm(EE) {
      return "skillLevel" === EE || "landmark" === EE || "npcNote" === EE
    }
    var jm = XE(64854),
      zm = XE(64912),
      Qm = XE(64618),
      Sm = XE(3947);
    const im = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function sm(EE) {
      const mE = new Sm.j(EE);
      return {
        radius: 45,
        squareness: 3,
        wobbles: im.map((EE => {
          let {
            lobes: XE,
            amount: uE
          } = EE;
          return {
            lobes: XE[Math.floor(mE.next() * XE.length)],
            amount: uE[0] + mE.next() * (uE[1] - uE[0]),
            phase: 2 * mE.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Rm(EE) {
      let {
        radius: mE,
        squareness: XE,
        wobbles: uE,
        samples: OE
      } = EE;
      const pE = [];
      for (let lE = 0; lE < OE; lE++) {
        const EE = 2 * Math.PI * lE / OE,
          UE = Math.cos(EE),
          DE = Math.sin(EE),
          qE = mE * (Math.abs(UE) ** XE + Math.abs(DE) ** XE) ** (-1 / XE) * uE.reduce(((mE, XE) => {
            let {
              lobes: uE,
              amount: OE,
              phase: pE
            } = XE;
            return mE + OE * Math.sin(uE * EE + pE)
          }), 1);
        pE.push(`${(50+qE*UE).toFixed(2)} ${(50+qE*DE).toFixed(2)}`)
      }
      return `M${pE.join("L")}Z`
    }
    var Bm = XE(4506);
    const fm = `${XE(12805).v}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class Km {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.KL = !1, this.mountCompass = EE => {
          var mE;
          if (null === (mE = this.stopLayout) || void 0 === mE || mE.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !EE || this.KL) return;
          const XE = EE.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: EE,
            track: XE,
            label: EE.querySelector(".SkyblockCompassLabel")
          }, XE.replaceChildren();
          for (let OE = 0; OE < 4; OE++) {
            const EE = document.createElement("span");
            EE.className = "SkyblockCompassCardinal", XE.appendChild(EE), this.cardinals.push(EE)
          }
          const uE = (0, Qm.e)(fm, [EE], this.layout);
          this.stopLayout = () => {
            uE(), XE.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = EE => {
          this.terrain = this.KL ? null : EE, this.render(this.frame)
        }, this.mountMinimapSearchArea = EE => {
          this.mountSearchArea("minimap", EE)
        }, this.mountMapSearchArea = EE => {
          this.mountSearchArea("map", EE)
        }, this.mountPlayer = EE => {
          this.player = this.KL ? null : EE, this.render(this.frame)
        }, this.mountWaypoint = EE => {
          var mE, XE;
          if (null === (mE = this.stopWaypoint) || void 0 === mE || mE.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !EE || this.KL) return;
          const uE = EE.querySelector(".SkyblockQuestWaypointMarker");
          uE.replaceChildren((0, zm.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: EE,
            marker: uE,
            clip: EE.querySelector(".SkyblockQuestWaypointTextClip"),
            text: EE.querySelector(".SkyblockQuestWaypointText"),
            label: EE.querySelector(".SkyblockQuestWaypointLabel"),
            distance: EE.querySelector(".SkyblockQuestWaypointDistance"),
            hint: EE.querySelector(".SkyblockQuestWaypointHint")
          };
          const OE = () => {
              this.waypointMarkerSize = {
                width: uE.offsetWidth,
                height: uE.offsetHeight
              }, this.waypointInset = {
                x: uE.offsetWidth / 2 + 8,
                top: uE.offsetHeight + 8,
                bottom: 8
              }
            },
            pE = new ResizeObserver((() => {
              OE(), this.render(this.frame)
            }));
          pE.observe(uE, {
            box: "border-box"
          });
          const lE = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", lE), null === (XE = window.visualViewport) || void 0 === XE || XE.addEventListener("resize", lE), this.stopWaypoint = () => {
            var EE;
            pE.disconnect(), window.removeEventListener("resize", lE), null === (EE = window.visualViewport) || void 0 === EE || EE.removeEventListener("resize", lE)
          }, lE(), OE(), this.render(this.frame)
        }, this.mountWaypointOrigin = EE => {
          var mE;
          if (null === (mE = this.stopWaypointOrigin) || void 0 === mE || mE.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = EE && !this.KL ? Number(EE.dataset.notificationToken) : null, EE && !this.KL && !(0, Bm.c)()) {
            const mE = {
              nameKey: EE.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = mE;
            const XE = () => {
                const XE = EE.getBoundingClientRect();
                mE.x = (XE.left + XE.width / 2) / window.innerWidth * 100, mE.y = (XE.top + XE.height / 2) / window.innerHeight * 100
              },
              uE = new ResizeObserver(XE);
            uE.observe(EE.parentElement), uE.observe(EE), window.addEventListener("resize", XE), this.stopWaypointOrigin = () => {
              uE.disconnect(), window.removeEventListener("resize", XE)
            }, XE()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const EE = this.compass.root,
            mE = getComputedStyle(EE),
            XE = getComputedStyle(document.documentElement),
            uE = parseFloat(XE.fontSize),
            OE = parseFloat(mE.getPropertyValue("--compass-icon-size")) * uE,
            pE = "1" === mE.getPropertyValue("--compass-fit-top").trim(),
            lE = pE ? 1 : 8,
            UE = Array.from(document.querySelectorAll(fm), (EE => {
              var mE;
              return (null !== (mE = EE.querySelector(".MiddleTextTop")) && void 0 !== mE ? mE : EE).getBoundingClientRect()
            })).filter((EE => EE.width > 0 && EE.height > 0));
          let DE = (parseFloat(XE.getPropertyValue("--notchTop")) || 0) + lE,
            qE = "";
          if (pE) {
            const mE = window.innerWidth / 2,
              XE = EE.getBoundingClientRect().height,
              pE = [DE, ...UE.map((EE => Math.max(DE, EE.bottom + lE)))].sort(((EE, mE) => EE - mE));
            for (const EE of pE) {
              let pE = mE - 8;
              for (const uE of UE) uE.bottom + lE <= EE || uE.top >= EE + XE + lE || (pE = Math.min(pE, uE.right <= mE ? mE - uE.right - 8 : uE.left - mE - 8));
              const CE = 2 * pE - OE;
              if (CE >= 16 * uE) {
                qE = `${CE}px`, DE = EE;
                break
              }
            }
          }
          EE.style.maxWidth !== qE && (EE.style.maxWidth = qE);
          const CE = EE.getBoundingClientRect(),
            IE = this.compassSize.trackHalfWidth;
          if (CE.width > 0) {
            const EE = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: EE.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * OE / EE.width
          }
          if (!qE)
            for (const cE of UE) cE.right > CE.left - 8 && cE.left < CE.right + 8 && (DE = Math.max(DE, cE.bottom + lE));
          EE.style.top = `${DE}px`, this.compassSize.trackHalfWidth !== IE && this.render(this.frame)
        }
      }
      mountSearchArea(EE, mE) {
        this.searchAreas[EE] = this.KL ? null : mE, this.render(this.frame)
      }
      render(EE) {
        if (this.KL) return;
        if (this.frame = EE, this.compass && (gm(this.compass.root, !EE), EE)) {
          const mE = this.compassSize.trackHalfWidth / 50;
          EE.compass.cardinals.forEach(((EE, XE) => {
            const uE = this.cardinals[XE];
            uE.textContent !== EE.name && (uE.textContent = EE.name), gm(uE, EE.hidden), uE.style.translate = EE.left * mE + "px"
          }));
          const XE = new Set;
          EE.compass.markers.forEach(((uE, OE) => {
            var pE;
            XE.add(uE.id);
            let lE = this.markers.get(uE.id);
            lE || (lE = document.createElement("span"), lE.className = "SkyblockCompassMarker", this.markers.set(uE.id, lE), this.compass.track.appendChild(lE)), lE.dataset.icon !== uE.icon && (lE.dataset.icon = uE.icon, lE.replaceChildren((0, zm.e)(uE.icon))), lE.style.color = null !== (pE = uE.colour) && void 0 !== pE ? pE : "", lE.style.translate = uE.left * mE + "px", lE.style.zIndex = String(EE.compass.markers.length - OE), lE.title !== uE.name && (lE.title = uE.name)
          }));
          for (const [EE, uE] of this.markers) XE.has(EE) || (uE.remove(), this.markers.delete(EE));
          this.compass.label.textContent !== EE.compass.label && (this.compass.label.textContent = EE.compass.label)
        }
        this.terrain && (gm(this.terrain, !(null !== EE && void 0 !== EE && EE.minimap)), null !== EE && void 0 !== EE && EE.minimap && (this.terrain.style.transform = EE.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", EE.minimap.iconRotation)));
        const mE = null === EE || void 0 === EE ? void 0 : EE.searchArea;
        for (const XE of [this.searchAreas.minimap, this.searchAreas.map])
          if (XE && (gm(XE, !mE), mE)) {
            if (this.searchAreaPath.seed !== mE.shapeSeed && (this.searchAreaPath = {
                seed: mE.shapeSeed,
                d: Rm(sm(mE.shapeSeed))
              }), XE.dataset.shapeSeed !== mE.shapeSeed) {
              XE.dataset.shapeSeed = mE.shapeSeed;
              for (const EE of XE.querySelectorAll("path")) EE.setAttribute("d", this.searchAreaPath.d)
            }
            XE.style.left = `${mE.left}%`, XE.style.top = `${mE.top}%`, XE.style.width = `${mE.width}%`, XE.style.height = `${mE.height}%`
          } if (this.player && (gm(this.player, !(null !== EE && void 0 !== EE && EE.player) || EE.player.hidden), null !== EE && void 0 !== EE && EE.player && (this.player.style.left = `${EE.player.left}%`, this.player.style.top = `${EE.player.top}%`, this.player.style.setProperty("--map-player-rotation", EE.player.rotation))), this.waypoint) {
          const {
            root: mE,
            marker: XE,
            clip: uE,
            text: OE,
            label: pE,
            distance: lE,
            hint: UE
          } = this.waypoint, DE = !(null !== EE && void 0 !== EE && EE.waypoint) || null !== EE.waypoint.popupToken && EE.waypoint.popupToken !== this.waypointOriginToken;
          gm(mE, DE);
          let qE = 1;
          const CE = this.waypointLaunch;
          if (!DE && CE && EE.waypoint.nameKey === CE.nameKey) {
            const EE = performance.now();
            CE.startedAt ??= EE, qE = Math.min(1, Math.max(0, (EE - CE.startedAt - 450) / 1e3)), XE.style.opacity = String(Math.min(1, (EE - CE.startedAt) / 150)), 1 === qE && (this.waypointLaunch = null)
          } else XE.style.opacity = "", CE && null !== CE.startedAt && (this.waypointLaunch = null);
          if (mE.classList.toggle("Launching", qE < 1), null !== EE && void 0 !== EE && EE.waypoint) {
            const mE = this.waypointInset,
              DE = "quest_talk" === EE.waypoint.markerIcon ? function(EE, mE, XE) {
                if (!EE.text || null === EE.blockHeight || 0 === EE.nearness) return EE;
                const uE = EE.blockHeight / 100 * XE.height,
                  OE = -EE.nearness * (Wm * uE + mE.width / 2),
                  pE = EE.nearness * (xm * uE + mE.height / 2);
                return {
                  ...EE,
                  text: {
                    x: EE.text.x + OE / XE.width * 100,
                    y: EE.text.y + pE / XE.height * 100
                  }
                }
              }(EE.waypoint, this.waypointMarkerSize, this.viewport) : EE.waypoint,
              IE = (0, jm.d)(DE, mE, this.viewport),
              cE = qE * qE * (3 - 2 * qE),
              LE = qE < 1 ? CE.x + (IE.x - CE.x) * cE : IE.x,
              ME = qE < 1 ? CE.y + (IE.y - CE.y) * cE : IE.y;
            XE.style.translate = `${LE}vw ${ME}vh`, uE.style.clipPath = `inset(${mE.top}px ${mE.x}px ${mE.bottom}px)`, gm(OE, qE < 1 || !EE.waypoint.text), OE.style.opacity = String(1 - EE.waypoint.nearness), EE.waypoint.text && (OE.style.translate = `${EE.waypoint.text.x}vw ${EE.waypoint.text.y}vh`), pE.textContent !== EE.waypoint.name && (pE.textContent = EE.waypoint.name), this.markerIcon !== EE.waypoint.markerIcon && (this.markerIcon = EE.waypoint.markerIcon, XE.replaceChildren((0, zm.e)(this.markerIcon))), lE.textContent !== EE.waypoint.distance && (lE.textContent = EE.waypoint.distance), gm(UE, null === EE.waypoint.hint), null !== EE.waypoint.hint && UE.textContent !== EE.waypoint.hint && (UE.textContent = EE.waypoint.hint)
          }
        }
      }
      dispose() {
        var EE, mE;
        this.mountWaypointOrigin(null), this.render(null), null === (EE = this.stopLayout) || void 0 === EE || EE.call(this), this.stopLayout = null, null === (mE = this.stopWaypoint) || void 0 === mE || mE.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.KL = !0
      }
    }

    function gm(EE, mE) {
      EE.hidden !== mE && (EE.hidden = mE)
    }
    const Wm = .55,
      xm = .6;
    var Nm = XE(65073);
    const Fm = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class wm {
      constructor(EE, mE, XE, uE) {
        this.map = EE, this.quests = mE, this.compass = XE, this.display = new Km, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.KL = !1, this.snapshot = null, this.texts = new Map, this.translate = uE
      }
      setTranslator(EE, mE) {
        this.translate = EE, this.locale = mE, this.metresFormat = new Intl.NumberFormat(mE), this.texts.clear()
      }
      translateCached(EE, mE) {
        const XE = void 0 === mE ? EE : `${EE} ${mE}`;
        let uE = this.texts.get(XE);
        return void 0 === uE && (this.texts.size >= 500 && this.texts.clear(), uE = this.translate(EE, void 0 === mE ? void 0 : {
          distance: mE
        }), this.texts.set(XE, uE)), uE
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(EE, mE, XE) {
        if (this.KL) return;
        if (!EE) return this.snapshot = null, void this.display.render(null);
        const uE = this.map.getSnapshot().map,
          OE = XE.cameraHeading,
          lE = {
            ...this.display.compassSize,
            tanHalfFovX: XE.tanHalfFovX,
            pitch: XE.cameraPitch
          },
          UE = [];
        if (uE)
          for (const pE of this.compass.frame(EE, OE, mE)) {
            const EE = ME(pE.offset, lE);
            null !== EE && UE.push({
              ...pE,
              left: EE
            })
          }
        const DE = function(EE, mE) {
            const XE = [],
              uE = EE => "quest" === EE.kind ? EE.distance - 1 : EE.distance,
              OE = [...EE].sort(((EE, mE) => uE(EE) - uE(mE) || EE.id.localeCompare(mE.id)));
            for (const pE of OE) {
              let EE = !1;
              if ("quest" !== pE.kind)
                for (const uE of XE)
                  if (Math.abs(uE.left - pE.left) < mE) {
                    EE = !0;
                    break
                  } EE || XE.push(pE)
            }
            return XE
          }(UE, this.display.compassSpacing),
          qE = function(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              XE = null;
            for (const uE of EE) Math.abs(uE.offset) <= mE && (!XE || uE.distance < XE.distance || uE.distance === XE.distance && Math.abs(uE.offset) < Math.abs(XE.offset)) && (XE = uE);
            return XE
          }(DE),
          CE = EE => {
            var mE;
            return null !== (mE = EE.displayName) && void 0 !== mE ? mE : this.translateCached(EE.nameKey)
          },
          IE = {
            compass: {
              markers: DE.map((EE => ({
                id: EE.id,
                icon: EE.icon,
                colour: EE.colour,
                name: CE(EE),
                left: EE.left
              }))),
              cardinals: Nm.c.map((EE => {
                let {
                  name: mE,
                  bearing: XE
                } = EE;
                const uE = ME(cE.c.computeShortestRotation(OE, XE), lE);
                return {
                  name: mE,
                  left: null !== uE && void 0 !== uE ? uE : 0,
                  hidden: null === uE
                }
              })),
              label: qE ? `${CE(qE)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",yE(qE.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== uE && void 0 !== uE && uE.background) {
          const mE = EE[0] - uE.mapOrigin[0],
            XE = EE[2] - uE.mapOrigin[2],
            {
              rotation: lE,
              transform: UE
            } = (0, pE.f)(mE, XE, OE, uE.background.bounds);
          IE.minimap = {
            transform: UE,
            iconRotation: -lE + "rad"
          };
          const [DE, qE] = (0, pE.e)(mE, XE, uE.background.bounds);
          IE.player = {
            left: DE,
            top: qE,
            hidden: DE < 0 || qE < 0 || DE > 100 || qE > 100,
            rotation: -lE + "rad"
          }
        }
        const {
          waypoint: LE
        } = this.quests.getSnapshot();
        if ("search" === (null === LE || void 0 === LE ? void 0 : LE.questMarkerIcon) && null !== uE && void 0 !== uE && uE.background) {
          const {
            bounds: EE
          } = uE.background, [mE, XE] = (0, pE.e)(LE.position[0] - uE.mapOrigin[0], LE.position[2] - uE.mapOrigin[2], EE);
          IE.searchArea = {
            left: mE,
            top: XE,
            width: 6400 / (EE.mapMaxX - EE.mapMinX),
            height: 6400 / (EE.mapMaxZ - EE.mapMinZ),
            shapeSeed: LE.nameKey
          }
        }
        const eE = this.quests.getNotificationSnapshot(),
          AE = "completion" === (null === eE || void 0 === eE ? void 0 : eE.phase) && !hm(eE.kind);
        if (LE && !AE) {
          const mE = Math.hypot(...LE.position.map(((mE, XE) => mE - EE[XE]))),
            uE = Math.round(mE),
            OE = "talk" === LE.questMarkerIcon ? Math.min(1, Math.max(0, (10 - mE) / 5)) : 0,
            pE = XE.projectWorldPosToViewport(LE.position),
            lE = pE && XE.projectWorldPosToViewport([LE.position[0], LE.position[1] - 1, LE.position[2]]);
          IE.waypoint = {
            ...XE.projectWorldPosToScreenPos(LE.position),
            text: pE,
            nearness: OE * OE * (3 - 2 * OE),
            blockHeight: pE && lE ? lE.y - pE.y : null,
            name: this.translateCached(LE.nameKey),
            nameKey: LE.nameKey,
            markerIcon: LE.questMarkerIcon ? Fm[LE.questMarkerIcon] : "quest",
            popupToken: (null === eE || void 0 === eE ? void 0 : eE.waypointNameKey) === LE.nameKey ? eE.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(uE)),
            hint: "search" === LE.questMarkerIcon && Math.hypot(LE.position[0] - EE[0], LE.position[2] - EE[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = IE, this.display.render(IE)
      }
      dispose() {
        this.KL = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Gm = "skyblockSkillsView";
    class nm extends qE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          XE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EE => EE,
          uE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          OE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EE => EE;
        super(EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = mE, this.translate = XE, this.locale = uE, this.itemName = OE, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = EE => {
          this.selected = EE, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(EE, mE, XE) {
        this.translate = EE, mE !== this.locale && (this.numberFormat = new Intl.NumberFormat(mE)), this.locale = mE, this.itemName = XE, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(EE) {
        let mE = this.skillText.get(EE);
        return mE || (mE = {
          label: this.translate(`skyblockGame:${EE}`),
          description: this.translate(`skyblockGame:${EE}Description`)
        }, this.skillText.set(EE, mE)), mE
      }
      sources(EE) {
        if ("mining" === EE || "fishing" === EE) return this.buildSources(EE);
        let mE = this.sourceText.get(EE);
        return mE || (mE = this.buildSources(EE), this.sourceText.set(EE, mE)), mE
      }
      buildSources(EE) {
        const mE = this.translate;
        return "exploration" === EE ? [mE("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), mE("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === EE ? [mE("skyblockGame:logSource", {
          xp: this.number(Lm["Maple Log"])
        })] : "combat" === EE ? [mE("skyblockGame:creatureKillSource"), mE("skyblockGame:noEnvironmentalXp")] : "farming" === EE ? [mE("skyblockGame:cropSource", {
          xp: this.number(Am["Wheat|FreshlyGrown"])
        }), mE("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), mE("skyblockGame:noYoungCropXp")] : Object.entries("mining" === EE ? em : Pm).map((EE => {
          let [XE, uE] = EE;
          return mE("skyblockGame:itemXpSource", {
            item: this.itemName(XE),
            xp: this.number(uE)
          })
        }))
      }
      number(EE) {
        return this.numberFormat.format(EE)
      }
      benefit(EE, mE) {
        const XE = lm(EE, mE);
        return this.translate(XE.translationKey, {
          bonus: this.number(XE.percent)
        })
      }
      RI(EE) {
        if (!this.KL) {
          if ("snapshot" === EE.kind) this.progress = EE.progress, this.pending.clear(), this.recent = null;
          else if ("award" === EE.kind && this.progress) {
            const {
              award: mE
            } = EE;
            this.progress = {
              ...this.progress,
              [mE.skill]: mE.after
            };
            for (const [EE, uE] of this.pending) uE.skill === mE.skill && this.pending.delete(EE);
            const XE = mE.after.level > mE.before.level;
            this.recordGain(mE.skill, mE.amount, XE ? ++this.nextLevelUpToken : null), XE && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: mE.skill,
              beforeLevel: mE.before.level,
              level: mE.after.level
            })
          } else {
            if ("rejectBlock" === EE.kind) return void this.rejectBlock(EE.position);
            if ("open" === EE.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(EE, mE, XE) {
        if (!this.progress || this.KL || XE) return;
        const uE = function(EE, mE) {
          const XE = EE.split("|")[0];
          return "Air" === mE || mE === `Barkless ${EE}` ? Object.hasOwn(Lm, XE) ? {
            skill: "foraging",
            amount: Lm[XE]
          } : "Air" !== mE ? null : Object.hasOwn(em, EE) ? {
            skill: "mining",
            amount: em[EE]
          } : Cm(EE) ? {
            skill: "farming",
            amount: 10
          } : cm(EE) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Am, EE) ? {
            skill: "farming",
            amount: Am[EE]
          } : Object.hasOwn(WE, EE) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(mE, "Air");
        if (!uE) return;
        const OE = EE.join(",");
        if (this.pending.has(OE)) return;
        const pE = this.predictedProgress(uE.skill).totalXp + uE.amount;
        Number.isSafeInteger(pE) && (this.pending.set(OE, {
          ...uE,
          expires: this.now() + 2e3
        }), this.recordGain(uE.skill, 0), this.emit())
      }
      rejectBlock(EE) {
        this.pending.delete(EE.join(",")) && this.emit()
      }
      KI() {
        if (this.KL) return;
        let EE = !1;
        for (const [mE, XE] of this.pending) XE.expires <= this.now() && (this.pending.delete(mE), EE = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, EE = !0), EE && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(EE, mE) {
        var XE, uE;
        let OE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const pE = (null === (XE = this.recent) || void 0 === XE ? void 0 : XE.skill) === EE && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          lE = (null === (uE = this.recent) || void 0 === uE ? void 0 : uE.skill) === EE && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: EE,
          confirmed: pE + mE,
          expires: this.now() + 3e3,
          levelUpToken: null !== OE && void 0 !== OE ? OE : lE
        }
      }
      pendingXp(EE) {
        let mE = 0;
        for (const XE of this.pending.values()) XE.skill === EE && (mE += XE.amount);
        return mE
      }
      predictedProgress(EE) {
        const mE = this.progress[EE],
          XE = this.pendingXp(EE);
        return XE ? Dm(mE.totalXp + XE, EE) : mE
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var EE, mE, XE;
        const uE = this.progress ? ZE.map((EE => {
            const mE = this.predictedProgress(EE);
            return {
              ...this.text(EE),
              icon: om[EE],
              benefit: this.benefit(EE, mE.level),
              sources: this.sources(EE),
              id: EE,
              selected: EE === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(mE.level)
              }),
              xp: null === mE.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(mE.xpIntoLevel),
                target: this.number(mE.xpForNextLevel)
              }),
              percent: null === mE.xpForNextLevel ? 100 : Math.min(100, mE.xpIntoLevel / mE.xpForNextLevel * 100)
            }
          })) : [],
          OE = uE.find((EE => {
            var mE;
            return EE.id === (null === (mE = this.recent) || void 0 === mE ? void 0 : mE.skill)
          })),
          pE = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: uE,
          detail: null !== (EE = uE.find((EE => EE.selected))) && void 0 !== EE ? EE : null,
          overallLevel: this.progress ? ZE.reduce(((EE, mE) => EE + this.predictedProgress(mE).level), 0) : null,
          hud: OE && pE > 0 ? {
            skill: OE,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(pE)
            }),
            levelUpToken: null !== (mE = null === (XE = this.recent) || void 0 === XE ? void 0 : XE.levelUpToken) && void 0 !== mE ? mE : null,
            colour: Tm(OE.id)
          } : null
        }
      }
    }
    const Vm = Math.max(1600, 600, 950) + 400,
      Ym = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      km = "skyblockQuestsView",
      rm = "skyblockQuestNotificationView";
    class Zm extends qE {
      constructor(EE, mE, XE) {
        let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          lE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          UE = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(EE, OE, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = mE, this.translate = XE, this.now = pE, this.locale = lE, this.publishNotification = UE, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var EE, mE;
          this.selected = null !== (EE = null === (mE = this.authoritative) || void 0 === mE ? void 0 : mE.trackedQuestId) && void 0 !== EE ? EE : null, this.show()
        }, this.select = EE => {
          this.selected = EE, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const EE = this.snapshot.detail;
          !this.KL && null !== EE && void 0 !== EE && EE.canTrack && (this.trackReplyDeadline = this.now() + uE.d, this.requestTracking(EE.id), this.emit())
        }, this.viewDialogue = () => {
          const EE = this.snapshot.detail;
          var mE;
          EE && (null === (mE = this.onViewDialogue) || void 0 === mE || mE.call(this, EE.id))
        }, this.notifications = new bm(pE, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var EE, mE;
        return null !== (EE = null === (mE = this.authoritative) || void 0 === mE ? void 0 : mE.trackedQuestId) && void 0 !== EE ? EE : null
      }
      notify(EE) {
        !this.KL && this.notifications.enqueue(EE) && this.emitNotification()
      }
      setNotificationsHeld(EE) {
        (this.notifications.setHeld(EE) || EE) && this.emitNotification()
      }
      KI() {
        var EE, mE;
        if (this.KL) return;
        this.notifications.KI() && this.emitNotification();
        let XE = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, XE = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, XE = !0);
        const uE = dm(this.authoritative);
        null !== uE && void 0 !== uE && null !== (EE = uE.questClock) && void 0 !== EE && EE.running && this.clockText(uE) !== (null === (mE = this.snapshot.tracked) || void 0 === mE ? void 0 : mE.clock) && (XE = !0), XE && this.emit()
      }
      setTranslator(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = EE, this.locale = mE, this.emitNotification(), this.emit()
      }
      RI(EE) {
        if (!this.KL)
          if ("completion" === EE.kind) this.notify(EE.questCompletion);
          else if ("landmark" === EE.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: EE.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === EE.kind) {
          var mE, XE, uE;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: EE.npcNoteTitleKey,
            textKey: EE.npcNoteTextKey,
            params: null !== (mE = EE.npcNoteParams) && void 0 !== mE ? mE : {},
            nameKeys: null !== (XE = EE.npcNoteNameKeys) && void 0 !== XE ? XE : {},
            iconItem: null !== (uE = EE.npcNoteIconItem) && void 0 !== uE ? uE : null
          })
        } else if ("open" === EE.kind) this.show();
        else if ("guidance" === EE.kind) this.waypoint = EE.waypoint, this.compassTarget = EE.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === EE.kind) {
          this.authoritative = EE.snapshot, this.notifications.KI() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const mE = this.trackedStepPulse;
          this.updateTrackedStepPulse(EE.snapshot), this.emit(), this.trackedStepPulse > mE && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.KL || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var EE;
        return null !== (EE = this.translateWithIcons) && void 0 !== EE ? EE : this.translate
      }
      clockText(EE) {
        const mE = EE.questClock;
        if (!mE) return null;
        const XE = mE.elapsedMs + (mE.running ? this.now() - this.receivedAt : 0);
        return void 0 === mE.countdownFromMs ? RE(XE, !1) : RE(1e3 * Math.ceil(Math.max(0, mE.countdownFromMs - XE) / 1e3), !1)
      }
      updateTrackedStepPulse(EE) {
        var mE, XE, uE;
        const OE = dm(EE);
        if (!OE) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const pE = EE => OE.subquests.filter((mE => EE(mE.status))).map((EE => EE.id)),
          lE = pE((EE => "completed" === EE || "skipped" === EE)),
          UE = pE((EE => "locked" !== EE)),
          DE = (null === (mE = this.trackedSteps) || void 0 === mE ? void 0 : mE.questId) === OE.id && OE.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (DE) {
          const EE = lE.filter((EE => !DE.finished.has(EE))),
            mE = pE((EE => "active" === EE || "ready" === EE)).filter((EE => !DE.unlocked.has(EE)));
          EE.length > 0 && this.trackedStepPulse++, (EE.length > 0 || mE.length > 0) && (this.trackedChange = {
            finished: new Set(EE),
            unlocked: new Set(mE),
            expiresAt: this.now() + Vm
          })
        } else {
          var qE;
          this.trackedStepPulse = (null === (qE = this.trackedSteps) || void 0 === qE ? void 0 : qE.questId) === OE.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: OE.id,
          progress: OE.progress,
          finished: new Set([...null !== (XE = null === DE || void 0 === DE ? void 0 : DE.finished) && void 0 !== XE ? XE : [], ...lE]),
          unlocked: new Set([...null !== (uE = null === DE || void 0 === DE ? void 0 : DE.unlocked) && void 0 !== uE ? uE : [], ...UE])
        }
      }
      entry(EE, mE) {
        var XE, uE;
        const OE = EE.id === (null === (XE = this.authoritative) || void 0 === XE ? void 0 : XE.trackedQuestId),
          pE = null !== this.trackReplyDeadline,
          lE = this.questTextTranslator(),
          UE = EE.subquests.map((mE => {
            var XE, uE, pE, UE, DE, qE;
            const CE = null !== (XE = mE.handInNpcName) && void 0 !== XE ? XE : EE.giverName,
              IE = this.translate("skyblockGame:progress", {
                current: mE.progress.toLocaleString(this.locale),
                target: mE.target.toLocaleString(this.locale)
              }),
              cE = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: CE ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [mE.status],
              LE = "active" === mE.status || "ready" === mE.status;
            return {
              id: mE.id,
              name: ym(lE, mE.nameKey, mE.nameParams),
              description: ym(lE, mE.descriptionKey, mE.descriptionParams),
              progress: IE,
              status: mE.status,
              statusLabel: cE ? this.translate(cE, {
                npc: CE
              }) : IE,
              iconItem: LE && null !== (uE = mE.questIconItem) && void 0 !== uE ? uE : null,
              barPercent: "active" === mE.status && mE.showsProgressBar ? Math.min(100, 100 * mE.progress / mE.target) : null,
              justFinished: OE && null !== (pE = null === (UE = this.trackedChange) || void 0 === UE ? void 0 : UE.finished.has(mE.id)) && void 0 !== pE && pE,
              justUnlocked: OE && null !== (DE = null === (qE = this.trackedChange) || void 0 === qE ? void 0 : qE.unlocked.has(mE.id)) && void 0 !== DE && DE
            }
          }));
        return {
          id: EE.id,
          name: ym(lE, EE.nameKey, EE.nameParams),
          description: ym(lE, EE.descriptionKey, EE.descriptionParams),
          progress: mE ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: EE.progress.toLocaleString(this.locale),
            target: EE.target.toLocaleString(this.locale)
          }),
          completed: mE,
          tracked: OE,
          selected: EE.id === this.selected,
          canTrack: !mE && !OE && !pE,
          trackLabel: this.translate(OE ? "skyblockGame:trackingQuest" : pE ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== EE.id,
          subquests: UE,
          focusStep: null !== (uE = UE.find((EE => null !== EE.barPercent))) && void 0 !== uE ? uE : null,
          clock: this.clockText(EE)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var EE, mE, XE, uE, OE, pE, lE, UE, DE, qE;
        const CE = [...null !== (EE = null === (mE = this.authoritative) || void 0 === mE ? void 0 : mE.active) && void 0 !== EE ? EE : [], ...null !== (XE = null === (uE = this.authoritative) || void 0 === uE ? void 0 : uE.completed) && void 0 !== XE ? XE : []];
        var IE, cE, LE, ME;
        CE.some((EE => EE.id === this.selected)) || (this.selected = null !== (IE = null !== (cE = null === (LE = this.authoritative) || void 0 === LE ? void 0 : LE.trackedQuestId) && void 0 !== cE ? cE : null === (ME = CE[0]) || void 0 === ME ? void 0 : ME.id) && void 0 !== IE ? IE : null);
        const eE = null !== (OE = null === (pE = this.authoritative) || void 0 === pE ? void 0 : pE.active.map((EE => this.entry(EE, !1)))) && void 0 !== OE ? OE : [];
        eE.sort(((EE, mE) => Number(mE.tracked) - Number(EE.tracked)));
        const AE = null !== (lE = null === (UE = this.authoritative) || void 0 === UE ? void 0 : UE.completed.map((EE => this.entry(EE, !0)))) && void 0 !== lE ? lE : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: eE,
          completed: AE,
          completedExpanded: this.completedExpanded,
          detail: null !== (DE = [...eE, ...AE].find((EE => EE.selected))) && void 0 !== DE ? DE : null,
          tracked: null !== (qE = eE.find((EE => EE.tracked))) && void 0 !== qE ? qE : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function dm(EE) {
      var mE;
      return null !== (mE = null === EE || void 0 === EE ? void 0 : EE.active.find((mE => mE.id === EE.trackedQuestId))) && void 0 !== mE ? mE : null
    }
    const am = "skyblockDungeonsView";
    class tm extends qE {
      constructor(EE, mE) {
        let XE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          uE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = mE, this.locale = XE, this.requestEnter = uE, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = EE => {
          this.selected = EE, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const EE = this.pickerEntry(),
            mE = null === EE || void 0 === EE ? void 0 : EE.difficulties[this.pageIndex];
          void 0 !== mE && null !== mE.unlockedBoss && (this.close(), this.requestEnter(EE.id, mE.difficulty))
        }
      }
      setTranslator(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = EE, this.locale = mE, this.emit()
      }
      RI(EE) {
        var mE, XE;
        if (!this.KL) return "open" === EE.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== EE.kind ? "snapshot" === EE.kind && (this.authoritative = EE.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (mE = null === (XE = this.pickerEntry()) || void 0 === XE ? void 0 : XE.difficulties.length) && void 0 !== mE ? mE : 1) - 1)), null === EE.snapshot && this.open ? this.close() : this.emit()) : this.choose(EE.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(EE) {
        var mE;
        const XE = null === (mE = this.authoritative) || void 0 === mE ? void 0 : mE.dungeons.find((mE => mE.id === EE));
        void 0 !== XE ? this.open && this.pickerDungeonId === EE || (this.pickerDungeonId = EE, this.pageIndex = Math.max(0, XE.difficulties.findLastIndex((EE => null !== EE.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${EE}`)
      }
      turnTo(EE) {
        var mE, XE;
        const uE = null !== (mE = null === (XE = this.pickerEntry()) || void 0 === XE ? void 0 : XE.difficulties.length) && void 0 !== mE ? mE : 0;
        EE < 0 || EE >= uE || EE === this.pageIndex || (this.pageIndex = EE, this.emit())
      }
      pickerEntry() {
        var EE, mE;
        return null !== (EE = null === (mE = this.authoritative) || void 0 === mE ? void 0 : mE.dungeons.find((EE => EE.id === this.pickerDungeonId))) && void 0 !== EE ? EE : null
      }
      difficulty(EE) {
        const mE = EE.completions > 0,
          XE = null === EE.bestMs ? null : RE(EE.bestMs);
        return {
          difficulty: EE.difficulty,
          label: this.translate(iE[EE.difficulty]),
          colour: sE[EE.difficulty],
          beaten: mE,
          bestTime: XE,
          completions: EE.completions,
          summary: mE ? [null === XE ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: XE
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: EE.completions.toLocaleString(this.locale)
          })].filter((EE => null !== EE)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(EE) {
        const mE = EE.difficulties.map((EE => this.difficulty(EE))),
          XE = mE.filter((EE => EE.beaten)).length;
        return {
          id: EE.id,
          name: this.translate(EE.nameKey),
          selected: EE.id === this.selected,
          beatenSummary: `${XE} / ${mE.length}`,
          difficulties: mE
        }
      }
      picker() {
        const EE = this.pickerEntry();
        if (null === EE || 0 === EE.difficulties.length) return null;
        const mE = EE.difficulties.map(((mE, XE) => {
          var uE, OE, pE, lE;
          const UE = mE.unlockedBoss,
            DE = null === UE ? this.lockedHint(EE, XE) : null;
          return {
            ...this.difficulty(mE),
            unlocked: null !== UE,
            bossName: null === UE ? null : this.translate(UE.bossNameKey),
            bossMobType: null !== (uE = null === UE || void 0 === UE ? void 0 : UE.bossMobType) && void 0 !== uE ? uE : null,
            bossMobVariation: null !== (OE = null === UE || void 0 === UE ? void 0 : UE.bossMobVariation) && void 0 !== OE ? OE : null,
            lockedHint: null !== (pE = null === DE || void 0 === DE ? void 0 : DE.text) && void 0 !== pE ? pE : null,
            lockedHintHighlight: null !== (lE = null === DE || void 0 === DE ? void 0 : DE.highlight) && void 0 !== lE ? lE : null,
            current: XE === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(EE.nameKey),
          pages: mE,
          page: mE[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < mE.length - 1
        }
      }
      lockedHint(EE, mE) {
        var XE, uE, OE;
        if (0 === mE && "number" === typeof EE.combatLevelLock) {
          const mE = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: EE.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: mE,
            colour: Tm("combat"),
            icon: om.combat
          })
        }
        const pE = null !== (XE = null === (uE = this.authoritative) || void 0 === uE ? void 0 : uE.dungeons) && void 0 !== XE ? XE : [],
          lE = mE > 0 ? EE : null !== (OE = pE[pE.indexOf(EE) - 1]) && void 0 !== OE ? OE : null,
          UE = mE > 0 ? EE.difficulties[mE - 1] : null === lE || void 0 === lE ? void 0 : lE.difficulties[0];
        if (null === lE || void 0 === UE) return null;
        const DE = this.translate(lE.nameKey);
        if (null === UE.unlockedBoss) return lE === EE ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, UE.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: DE
        }, UE.difficulty);
        const qE = this.translate(UE.unlockedBoss.bossNameKey);
        return lE === EE ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: qE
        }, UE.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: qE,
            dungeon: DE
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(EE, mE, XE) {
        return this.hintHighlighting(EE, mE, "difficulty", {
          name: this.translate(iE[XE]),
          colour: sE[XE],
          icon: null
        })
      }
      hintHighlighting(EE, mE, XE, uE) {
        let {
          name: OE,
          colour: pE,
          icon: lE
        } = uE;
        const UE = this.translate(EE, {
          ...mE,
          [XE]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(EE, {
            ...mE,
            [XE]: OE
          }),
          highlight: 2 === UE.length ? {
            before: UE[0],
            name: OE,
            after: UE[1],
            colour: pE,
            icon: lE
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var EE, mE, XE;
        const uE = null !== (EE = null === (mE = this.authoritative) || void 0 === mE ? void 0 : mE.dungeons) && void 0 !== EE ? EE : [];
        var OE, pE;
        uE.some((EE => EE.id === this.selected)) || (this.selected = null !== (OE = null === (pE = uE[0]) || void 0 === pE ? void 0 : pE.id) && void 0 !== OE ? OE : null);
        const lE = uE.map((EE => this.entry(EE)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: lE,
          detail: null !== (XE = lE.find((EE => EE.selected))) && void 0 !== XE ? XE : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const EX = ["mining", "farming", "foraging", "fishing", "combat"],
      mX = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      XX = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function uX() {
      for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
      return mE.map(((EE, mE) => ({
        amount: EE,
        coins: mX[mE],
        xp: XX[mE]
      })))
    }
    const OX = uX(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      pX = uX(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      lX = uX(50, 100, 250, 500, 1e3, 2500, 5e3),
      UX = uX(25, 50, 100, 250, 500, 1e3),
      DX = uX(10, 25, 50, 100, 250, 500, 1e3),
      qX = uX(1, 5, 10, 25, 50);

    function CX(EE, mE) {
      return {
        id: EE,
        category: "fishing",
        item: mE,
        drops: [mE],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DX
      }
    }
    const IX = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: pX
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: lX
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: lX
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: UX
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: UX
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: pX
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: OX
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: OX
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: OX
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: lX
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: pX
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: pX
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: pX
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: lX
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: lX
      }, CX("wheatfish", "Wheatfish"), CX("darter", "Darter"), CX("sunset_minnow", "Sunset Minnow"), CX("root_flounder", "Root Flounder"), CX("greenfin_loach", "Greenfin Loach"), CX("red_strongfish", "Red Strongfish"), CX("green_strongfish", "Green Strongfish"), CX("boomerang_fish", "Boomerang Fish"), CX("seahorse", "Seahorse"), CX("spined_stickleback", "Spined Stickleback"), CX("moon_strongfish", "Moon Strongfish"), CX("boulder_bass", "Boulder Bass"), CX("grass_snapper", "Grass Snapper"), CX("crystal_wheatfish", "Crystalized Wheatfish", qX), CX("moonstone_pupfish", "Moonstone Pupfish", qX), CX("reedglass_minnow", "Reedglass Minnow"), CX("mangrove_herring", "Mangrove Herring"), CX("mudline_perch", "Mudline Perch"), CX("coastal_mullet", "Coastal Mullet"), CX("reef_sardine", "Reef Sardine"), CX("root_perch", "Root Perch"), CX("driftwood_catfish", "Driftwood Catfish"), CX("aether_minnow", "Aether Minnow"), CX("needlefish", "Tri-Pointed Needlefish"), CX("threadfin_bream", "Threadfin Bream"), CX("mudbelly_tilapia", "Mudbelly Tilapia"), CX("rotslab_eel", "Rotslab Eel"), CX("polarflash_electron", "Polarflash Electron"), CX("mireback_carp", "Mireback Carp"), CX("blackwater_bream", "Blackwater Bream"), CX("stone_grouper", "Stone Grouper"), CX("shadeback_ray", "Shadeback Ray"), CX("glacial_silverfish", "Glacial Silverfish"), CX("hatchetfish", "Hatchetfish"), CX("moonlit_boomerang", "Moonlit Boomerang Fish"), CX("murkborne_ray", "Murkborne Ray"), CX("bamboo_catfish", "Bamboo Catfish"), CX("mossback_arapaima", "Mossback Arapaima"), CX("murk_stingray", "Murk Stingray"), CX("channel_sawfish", "Channel Sawfish"), CX("boned_sturgeon", "Boned Sturgeon"), CX("oarfish", "Oarfish"), CX("snakehead", "Snakehead", qX), CX("eldertide_leviathan", "Eldertide Leviathan", qX), CX("pithead", "Pithead"), CX("electric_eel", "Electric Eel"), CX("shadow_darter", "Shadow Darter"), CX("abyss_carp", "Abyss Carp"), CX("nomai_moray", "Nomai Moray"), CX("silver_dragonfish", "Silver Dragonfish"), CX("giant_moray", "Giant Moray"), CX("coelacanth", "Coelacanth", qX), CX("frost_herring", "Frost Herring"), CX("permafrost_halibut", "Permafrost Halibut"), CX("glacial_lanternfish", "Glacial Lanternfish"), CX("frozen_grenadier", "Frozen Grenadier"), CX("blackfin_icefish", "Blackfin Icefish"), CX("moonfish", "Moonfish"), CX("alpha_strongfish", "Alpha Moon Strongfish"), CX("deep_lanternfish", "Deepwater Lanternfish", qX), CX("pearlescent_moonfish", "Pearlescent Moonfish", qX), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: pX
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: UX
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: UX
      }],
      cX = (new Map(IX.map((EE => [EE.id, EE]))), new Map),
      LX = new Map;
    for (const WU of IX) {
      for (const [EE, mE] of Object.entries(null !== (MX = WU.blocks) && void 0 !== MX ? MX : {})) {
        var MX;
        cX.set(EE, {
          collection: WU,
          amount: mE
        })
      }
      for (const EE of null !== (eX = WU.drops) && void 0 !== eX ? eX : []) {
        var eX;
        LX.set(EE, WU)
      }
    }

    function AX(EE, mE) {
      let XE = 0;
      for (; XE < EE.tiers.length && mE >= EE.tiers[XE].amount;) XE++;
      return XE
    }
    const PX = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function oX(EE) {
      return PX[EE - 1]
    }
    const JX = "skyblockCollectionsView";
    class TX extends qE {
      constructor(EE, mE) {
        let XE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          uE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EE => EE;
        super(EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = mE, this.locale = XE, this.itemName = uE, this.counts = null, this.category = "mining", this.selected = IX[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = EE => {
          this.category = EE, this.selected = this.inCategory(EE)[0].id, this.emit()
        }, this.select = EE => {
          this.selected = EE, this.emit()
        }
      }
      setTranslator(EE, mE, XE) {
        this.translate = EE, this.locale = mE, this.itemName = XE, this.emit()
      }
      RI(EE) {
        if (!this.KL)
          if ("collOpen" !== EE.kind) {
            (EE.collFull || null === this.counts) && (this.counts = new Map);
            for (const [mE, XE] of EE.collCounts) this.counts.set(mE, XE);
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
        var EE;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const mE = this.inCategory(this.category).map((EE => this.collectionView(EE))),
          XE = IX.reduce(((EE, mE) => EE + this.tierOf(mE)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: EX.map((EE => this.categoryView(EE))),
          collections: mE,
          detail: null !== (EE = mE.find((EE => EE.selected))) && void 0 !== EE ? EE : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(XE)
          })
        }
      }
      categoryView(EE) {
        const mE = this.inCategory(EE),
          XE = mE.reduce(((EE, mE) => EE + this.tierOf(mE)), 0),
          uE = mE.reduce(((EE, mE) => EE + mE.tiers.length), 0);
        return {
          id: EE,
          label: this.translate(`skyblockGame:${EE}`),
          icon: om[EE],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(XE),
            target: this.number(uE)
          }),
          selected: EE === this.category
        }
      }
      collectionView(EE) {
        var mE, XE;
        const uE = null !== (mE = this.counts.get(EE.id)) && void 0 !== mE ? mE : 0,
          OE = AX(EE, uE),
          pE = null !== (XE = EE.tiers[OE]) && void 0 !== XE ? XE : null,
          lE = 0 === OE ? 0 : EE.tiers[OE - 1].amount;
        return {
          id: EE.id,
          name: this.itemName(EE.item),
          icon: EE.item,
          selected: EE.id === this.selected,
          locked: 0 === uE,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(uE)
          }),
          tier: 0 === OE ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(OE),
          percent: null === pE ? 100 : Math.min(100, (uE - lE) / (pE.amount - lE) * 100),
          progress: null === pE ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(uE),
            target: this.number(pE.amount)
          }),
          nextReward: null === pE ? null : this.reward(EE, pE.coins, pE.xp)
        }
      }
      reward(EE, mE, XE) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(mE),
          xp: this.number(XE),
          skill: this.translate(`skyblockGame:${EE.category}`)
        })
      }
      tierLabel(EE) {
        return this.translate("skyblockGame:collectionTier", {
          tier: oX(EE)
        })
      }
      tierOf(EE) {
        var mE;
        return AX(EE, null !== (mE = this.counts.get(EE.id)) && void 0 !== mE ? mE : 0)
      }
      inCategory(EE) {
        return IX.filter((mE => mE.category === EE))
      }
      number(EE) {
        return EE.toLocaleString(this.locale)
      }
    }
    const yX = "skyblockPortalTransitView",
      bX = "skyblockPortalArrival";
    class HX {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.DI = EE, this.storage = mE, this.now = XE, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      RI(EE) {
        const mE = {
          zoneNameKey: EE.transitZoneNameKey,
          variation: EE.transitZoneVariation,
          colour: EE.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(bX, mE), this.show("departure", mE.zoneNameKey, mE.colour, EE.transitDurationMs, EE.transitDurationMs + 1500, (() => {
          this.storage.removeItem(bX)
        }))
      }
      resumeArrival(EE) {
        const mE = this.storage.getItem(bX);
        this.storage.removeItem(bX), null === mE || mE.variation !== EE || this.now() - mE.departedAt > 3e4 || this.show("arrival", mE.zoneNameKey, mE.colour, 3200, 2e4)
      }
      finishArrival(EE) {
        var mE;
        "arrival" === (null === (mE = this.view) || void 0 === mE ? void 0 : mE.phase) && this.view.token === EE && (this.clearTimer(), this.view = null, this.DI(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(EE, mE, XE, uE, OE, pE) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: EE,
          zoneNameKey: mE,
          colour: XE,
          durationMs: uE
        }, this.DI(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.DI(null), null === pE || void 0 === pE || pE()
        }), OE)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const hX = "skyblockDailyRewardView",
      jX = "skyblockDailyRewardCoin";
    class zX {
      constructor(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          lE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          UE = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          DE = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.DI = EE, this.isBusy = mE, this.holdQuestPopups = XE, this.onHeldCoinsChanged = uE, this.onCoinLanded = OE, this.onStarted = pE, this.onFinished = lE, this.onItemLanded = UE, this.now = DE, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var EE, mE;
        return null !== (EE = null === (mE = this.playing) || void 0 === mE ? void 0 : mE.view) && void 0 !== EE ? EE : null
      }
      getHeldCoins() {
        var EE, mE;
        let XE = 0;
        for (const uE of this.held) XE += uE.coins;
        return XE - (null !== (EE = null === (mE = this.playing) || void 0 === mE ? void 0 : mE.released) && void 0 !== EE ? EE : 0)
      }
      RI(EE) {
        "dailyRewardClaimed" !== EE.kind ? (this.queue.push(EE), this.KI()) : this.held.push({
          coins: EE.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      KI() {
        const EE = this.now();
        if (null === this.playing) return this.releaseUnshown(EE), void this.startNext(EE);
        const mE = this.playing,
          XE = EE - mE.startedAt,
          uE = mE.view.flyingCoins,
          OE = function(EE, mE) {
            let XE = 0;
            for (; XE < mE && SX(XE, mE) <= EE;) XE++;
            return XE
          }(XE, uE);
        if (OE !== mE.landed) {
          for (let EE = OE - mE.landed > 2 ? OE - 1 : mE.landed; EE < OE; EE++) this.onCoinLanded(EE, uE);
          mE.landed = OE, mE.released = Math.round(mE.view.coins * OE / uE), this.onHeldCoinsChanged()
        }
        for (; mE.itemsLanded < mE.view.items.length && 2e3 + 160 * mE.itemsLanded + 630 <= XE;) this.onItemLanded(mE.itemsLanded), mE.itemsLanded++;
        XE >= mE.view.durationMs && (this.finish(), this.startNext(EE))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.DI(null)
      }
      startNext(EE) {
        if (0 === this.queue.length || this.isBusy()) return;
        const mE = this.queue.shift();
        this.token++;
        const XE = {
          token: this.token,
          day: mE.dailyRewardDay,
          coins: mE.dailyRewardCoins,
          items: mE.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: mE.dailyRewardDay === zE ? 24 : 14
        };
        this.playing = {
          view: XE,
          startedAt: EE,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.DI(XE), this.onStarted(XE)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.DI(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(EE) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const mE = this.held.length;
        this.held = this.held.filter((mE => EE - mE.receivedAt < 6e4)), this.held.length !== mE && this.onHeldCoinsChanged()
      }
    }

    function QX(EE, mE) {
      return 450 + 715 * EE / (mE - 1)
    }

    function SX(EE, mE) {
      return QX(EE, mE) + 650
    }
    const iX = "skyblockMailboxView";
    class sX {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.DI = EE, this.isBusy = mE, this.onStarted = XE, this.now = uE, this.waiting = [], this.playing = null, this.token = 0, this.itemName = EE => EE
      }
      getSnapshot() {
        var EE, mE;
        return null !== (EE = null === (mE = this.playing) || void 0 === mE ? void 0 : mE.view) && void 0 !== EE ? EE : null
      }
      setItemName(EE) {
        this.itemName = EE
      }
      RI(EE) {
        this.waiting.push(...EE.mailLetters), this.KI()
      }
      KI() {
        const EE = this.now();
        null !== this.playing && EE - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.DI(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(EE)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.DI(null)
      }
      start(EE) {
        const mE = this.waiting.slice(0, 3);
        this.token++;
        const XE = {
          token: this.token,
          letters: mE.map((EE => this.toView(EE))),
          more: this.waiting.length - mE.length,
          durationMs: 4500 + 700 * mE.length
        };
        this.waiting = [], this.playing = {
          view: XE,
          startedAt: EE
        }, this.DI(XE), this.onStarted(XE)
      }
      toView(EE) {
        return {
          coins: EE.mailCoins,
          items: EE.mailItems.map((EE => {
            var mE;
            return {
              itemName: EE.mailItemName,
              amount: EE.mailItemAmount,
              label: null !== (mE = EE.mailItemLabel) && void 0 !== mE ? mE : this.itemName(EE.mailItemName)
            }
          })),
          reasonKey: EE.mailReasonKey,
          reasonParams: EE.mailReasonParams
        }
      }
    }
    const RX = "skyblockQuestGraphView",
      BX = "skyblockDevQuestJump";

    function fX(EE) {
      if (0 === EE.length) return "";
      const mE = [`M ${EE[0].x} ${EE[0].y}`];
      for (let uE = 1; uE < EE.length - 1; uE++) {
        const XE = EE[uE + 1];
        mE.push(`Q ${EE[uE].x} ${EE[uE].y} ${(EE[uE].x+XE.x)/2} ${(EE[uE].y+XE.y)/2}`)
      }
      const XE = EE[EE.length - 1];
      return mE.push(`L ${XE.x} ${XE.y}`), mE.join(" ")
    }

    function KX(EE, mE) {
      return EE < mE ? `${EE}|${mE}` : `${mE}|${EE}`
    }
    class gX extends qE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          lE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          UE = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(EE, XE, uE), this.translate = mE, this.requestJump = OE, this.requestArrive = pE, this.storage = lE, this.now = UE, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = EE => {
          EE !== this.hoveredId && (this.hoveredId = EE, this.emit())
        }, this.jump = EE => {
          this.close(), this.requestJump(EE)
        }
      }
      RI(EE) {
        if (!this.KL)
          if ("graph" !== EE.kind) {
            if ("jumping" === EE.kind) {
              const mE = {
                questId: EE.graphQuestId,
                variation: EE.graphVariation,
                completes: EE.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(BX, mE)
            }
          } else {
            const mE = ++this.graphCount;
            XE.e(158).then((() => XE(9514))).then((XE => {
              let {
                default: uE
              } = XE;
              this.KL || mE !== this.graphCount || (this.layout = function(EE, mE, XE) {
                var uE, OE;
                const pE = new EE.graphlib.Graph;
                pE.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), pE.setDefaultEdgeLabel((() => ({})));
                const lE = new Set;
                for (const CE of mE) lE.add(CE.graphQuestId), pE.setNode(CE.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const UE = XE.filter((EE => lE.has(EE.graphFromId) && lE.has(EE.graphToId) && EE.graphFromId !== EE.graphToId)),
                  DE = new Map;
                for (const CE of [...UE].sort(((EE, mE) => Number("awaits" === EE.graphEdgeKind) - Number("awaits" === mE.graphEdgeKind)))) {
                  const EE = KX(CE.graphFromId, CE.graphToId);
                  DE.has(EE) || (DE.set(EE, CE), pE.setEdge(CE.graphFromId, CE.graphToId))
                }
                EE.layout(pE);
                const qE = pE.graph();
                return {
                  width: Math.ceil(null !== (uE = qE.width) && void 0 !== uE ? uE : 0),
                  height: Math.ceil(null !== (OE = qE.height) && void 0 !== OE ? OE : 0),
                  nodes: mE.map((EE => {
                    var mE, XE;
                    const uE = pE.node(EE.graphQuestId);
                    return {
                      node: EE,
                      left: (null !== (mE = uE.x) && void 0 !== mE ? mE : 0) - 95,
                      top: (null !== (XE = uE.y) && void 0 !== XE ? XE : 0) - 26
                    }
                  })),
                  edges: UE.map((EE => {
                    var mE;
                    const XE = DE.get(KX(EE.graphFromId, EE.graphToId)),
                      uE = null !== (mE = pE.edge(XE.graphFromId, XE.graphToId).points) && void 0 !== mE ? mE : [];
                    return {
                      edge: EE,
                      key: `${EE.graphFromId}|${EE.graphToId}|${EE.graphEdgeKind}`,
                      path: fX(XE.graphFromId === EE.graphFromId ? uE : [...uE].reverse())
                    }
                  })),
                  plans: new Map(mE.map((EE => [EE.graphQuestId, new Set([EE.graphQuestId, ...EE.graphPlanIds])])))
                }
              }(uE, EE.graphNodes, EE.graphEdges), this.show())
            })).catch((EE => {
              console.error("The quest graph could not be laid out", EE)
            }))
          }
      }
      resumeJump(EE) {
        const mE = this.storage.getItem(BX);
        this.storage.removeItem(BX), null === mE || mE.variation !== EE || this.now() - mE.departedAt > 6e4 || this.requestArrive(mE.questId, mE.completes)
      }
      setTranslator(EE) {
        this.translate = EE, this.emit()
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
        var EE, mE;
        return null !== (EE = null === this.hoveredId || null === (mE = this.layout) || void 0 === mE ? void 0 : mE.plans.get(this.hoveredId)) && void 0 !== EE ? EE : new Set
      }
      buildSnapshot() {
        const EE = this.layout;
        if (null === EE) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const mE = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: EE.width,
          height: EE.height,
          nodes: EE.nodes.map((EE => {
            let {
              node: XE,
              left: uE,
              top: OE
            } = EE;
            return {
              id: XE.graphQuestId,
              name: this.translate(XE.graphNameKey),
              detail: null === XE.graphGiverName ? XE.graphZoneId : `${XE.graphGiverName} \xb7 ${XE.graphZoneId}`,
              state: XE.graphState,
              left: uE,
              top: OE,
              inPlan: mE.has(XE.graphQuestId),
              hovered: XE.graphQuestId === this.hoveredId
            }
          })),
          edges: EE.edges.map((EE => {
            let {
              edge: XE,
              key: uE,
              path: OE
            } = EE;
            return {
              key: uE,
              kind: XE.graphEdgeKind,
              path: OE,
              inPlan: mE.has(XE.graphFromId) && mE.has(XE.graphToId)
            }
          })),
          planning: mE.size > 0
        }
      }
    }
    var WX = XE(9826);
    const xX = 250,
      NX = 2150,
      FX = -2.8,
      wX = 2.2,
      GX = -27,
      vX = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      nX = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      VX = Math.round(50 + 1e3 * (nX.delay + nX.period / 2)),
      YX = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      kX = Array.from({
        length: 26
      }, ((EE, mE) => {
        const XE = 2.39996 * mE,
          uE = .5 + .618034 * mE % 1 * .23,
          OE = mE % 3 !== 2;
        return {
          rune: OE ? YX[7 * mE % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(XE)*uE).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(XE)*uE).toFixed(3)})`,
            "--spin": 40 * (mE % 5 - 2) + "deg",
            "--size": (OE ? 1 + mE % 4 * .2 : .3 + mE % 2 * .15) + "rem",
            "--duration": `${(1.8+7*mE%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*mE%3).toFixed(2)}s`
          }
        }
      }));

    function rX(EE, mE) {
      return Array.from({
        length: 30 + 3 * EE + (mE ? 10 : 0)
      }, ((EE, mE) => {
        const XE = mE < 4,
          uE = XE ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          OE = XE ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          pE = XE ? 2.2 : .6 + Math.random(),
          lE = XE ? .3 : Math.random() < .5 ? .16 : .24,
          UE = XE ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": uE,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${OE.toFixed(2)}rem`,
          "--length": `${pE.toFixed(2)}rem`,
          "--width": `${lE}rem`,
          "--duration": `${Math.round(UE)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function ZX(EE) {
      let {
        zeta: mE,
        period: XE
      } = EE;
      const uE = 2 * Math.PI / XE;
      return {
        w: uE,
        decay: mE * uE / Math.sqrt(1 - mE * mE)
      }
    }
    let dX = !1;

    function aX() {
      if (dX) return;
      dX = !0;
      const EE = document.createElement("style");
      EE.textContent = function() {
        const EE = ZX(vX),
          mE = ZX(nX),
          XE = mE => Math.exp(-EE.decay * mE) * Math.sin(EE.w * mE),
          uE = XE(Math.atan(EE.w / EE.decay) / EE.w),
          OE = .25,
          pE = 2.15,
          lE = Math.round(215),
          UE = [];
        for (let DE = 0; DE <= lE; DE++) {
          const EE = DE / lE * pE;
          let qE = Math.sin(Math.min(EE, OE) / OE * Math.PI / 2) ** 2,
            CE = 0,
            IE = 1,
            cE = 1 - .2 * qE,
            LE = 1;
          if (EE >= OE) {
            const lE = EE - OE,
              UE = Math.max(0, lE - .05);
            qE = Math.exp(-UE / .05), CE = XE(UE + vX.lead * (1 - Math.exp(-UE / vX.rush))) / uE;
            const DE = UE - nX.delay,
              ME = DE <= 0 ? 0 : 1 - Math.exp(-mE.decay * DE) * (Math.cos(mE.w * DE) + mE.decay / mE.w * Math.sin(mE.w * DE)),
              eE = Math.max(0, (EE - 1.77) / (pE - 1.77));
            IE = (1 + (nX.to - 1) * ME) * (1 + .08 * eE), cE = 1.1 + 1.5 * Math.exp(-lE / .07) + .3 * Math.exp(-(((1e3 * lE - VX) / 100) ** 2)) + .8 * eE, LE = 1 - eE ** 1.5
          }
          const ME = .15 * qE + FX * CE,
            eE = -.1 * qE + wX * CE,
            AE = 3 * qE + GX * CE;
          UE.push(`${(DE/lE*100).toFixed(3)}% { opacity: ${LE.toFixed(3)}; transform: translate(${ME.toFixed(3)}rem, ${eE.toFixed(3)}rem) rotate(${AE.toFixed(2)}deg) scale(${IE.toFixed(3)}); filter: brightness(${cE.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${UE.join(" ")} }`
      }(), document.head.append(EE)
    }
    const tX = "skyblockForgeView",
      Eu = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class mu extends qE {
      constructor(EE, mE, XE, OE, pE) {
        super(EE, XE, OE), this.translate = mE, this.requestForge = pE, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (EE, mE) => {
          var XE, uE;
          null !== this.forging || (null !== (XE = this.owned[(0, WX.p)(mE, EE)]) && void 0 !== XE ? XE : 0) <= 0 || (this.selected[EE] = this.selected[EE] === mE ? null : mE, this.status = null, null === (uE = this.onPartSelected) || void 0 === uE || uE.call(this), this.emit())
        }, this.forge = EE => {
          var mE, XE;
          const OE = this.selectedParts();
          if (null === OE || this.awaitingReply || null !== this.forging || !this.open) return;
          const pE = (0, WX.l)(OE);
          if (null === pE || pE.coalCost > this.coal) return;
          const lE = this.preview(pE),
            UE = null !== (mE = null === (XE = this.onForgeStarted) || void 0 === XE ? void 0 : XE.call(this, lE.tier, lE.named, EE)) && void 0 !== mE ? mE : () => {};
          if (this.dropArrival(), EE) {
            const EE = {
              id: ++this.forgeId,
              preview: lE,
              timers: [],
              stopSounds: UE,
              landed: !1,
              reply: null
            };
            EE.timers.push(setTimeout((() => {
              EE.landed = !0, null !== EE.reply && (this.apply(EE.reply), EE.reply = null, this.emit())
            }), xX), setTimeout((() => {
              this.finishForge(EE)
            }), NX)), this.forging = EE
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), uE.d), this.emit(), this.requestForge(OE)
        }, this.snapshot = this.buildSnapshot()
      }
      RI(EE) {
        var mE;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === EE.forgeMessageKind) return this.dropForge(), this.apply(EE), this.status = null, this.show(), void(null === (mE = this.onOpened) || void 0 === mE || mE.call(this));
        const XE = this.forging;
        if (null !== XE && null !== EE.forgeRefusalKey) this.dropForge();
        else if (null !== XE && !XE.landed) return void(XE.reply = EE);
        this.apply(EE), this.emit()
      }
      apply(EE) {
        if (this.owned = EE.forgeOwnedParts, this.coal = EE.forgeCoalOwned, this.keepSelectionOwned("open" === EE.forgeMessageKind), null !== EE.forgeForgedSwordId) {
          var mE;
          const XE = (0, WX.l)(EE.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (mE = null === XE || void 0 === XE ? void 0 : XE.displayName) && void 0 !== mE ? mE : ""
            }
          }
        } else null !== EE.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: EE.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(EE) {
        this.translate = EE, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(EE) {
        var mE;
        this.forging = null;
        const XE = this.selectedParts(),
          uE = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: EE.id,
          sameSword: null !== XE && (null === (mE = (0, WX.l)(XE)) || void 0 === mE ? void 0 : mE.displayName) === EE.preview.name,
          timer: uE
        }, this.emit()
      }
      dropForge() {
        const EE = this.forging;
        if (null !== EE) {
          this.forging = null;
          for (const mE of EE.timers) clearTimeout(mE);
          EE.stopSounds(), null !== EE.reply && this.apply(EE.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var EE, mE, XE;
        const uE = this.selectedParts(),
          OE = null === uE ? null : (0, WX.l)(uE),
          pE = null !== (EE = null === (mE = this.forging) || void 0 === mE ? void 0 : mE.preview) && void 0 !== EE ? EE : null === OE ? null : this.preview(OE);
        return {
          enabled: this.received,
          open: this.open,
          slots: WX.j.map((EE => ({
            kind: EE,
            label: this.translate(Eu[EE]),
            parts: this.partsFor(EE)
          }))),
          coalOwned: this.coal,
          preview: pE,
          unformedSword: WX.h[null !== (XE = this.selected.Blade) && void 0 !== XE ? XE : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((EE => EE > 0)),
          canForge: null !== pE && !pE.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(EE) {
        return {
          name: EE.displayName,
          lore: EE.lore,
          baseSword: EE.baseSword,
          enchantmentTier: EE.enchantmentTier,
          tier: Number(EE.enchantmentTier.slice(-1)),
          named: EE.named,
          stats: this.stats(EE),
          effects: EE.effects,
          coalCost: EE.coalCost,
          coalShort: null === this.forging && EE.coalCost > this.coal
        }
      }
      partsFor(EE) {
        const mE = [];
        for (const uE of WX.f) {
          var XE;
          const OE = (0, WX.p)(uE, EE),
            pE = null !== (XE = this.owned[OE]) && void 0 !== XE ? XE : 0;
          pE > 0 && mE.push({
            material: uE,
            itemName: OE,
            owned: pE,
            selected: this.selected[EE] === uE,
            placeholder: !1
          })
        }
        if (0 === mE.length) {
          const XE = WX.f[0];
          mE.push({
            material: XE,
            itemName: (0, WX.p)(XE, EE),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return mE
      }
      stats(EE) {
        const mE = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${EE.powerMultiplier.toFixed(2)}`,
          better: EE.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${EE.damageMultiplier.toFixed(2)}`,
          better: EE.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/EE.cooldownMultiplier).toFixed(2)}`,
          better: EE.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${EE.knockbackMultiplier.toFixed(2)}`,
          better: EE.knockbackMultiplier > 1
        }];
        return EE.reachBonus > 0 && mE.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${EE.reachBonus.toFixed(1)}`,
          better: !0
        }), EE.damageReduction > 0 && mE.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*EE.damageReduction)}%`,
          better: !0
        }), mE
      }
      selectedParts() {
        const {
          Blade: EE,
          Guard: mE,
          Handle: XE
        } = this.selected;
        return null === EE || null === mE || null === XE ? null : {
          blade: EE,
          guard: mE,
          handle: XE
        }
      }
      keepSelectionOwned(EE) {
        for (const XE of WX.j) {
          var mE;
          const uE = this.selected[XE];
          if (null !== uE && (null !== (mE = this.owned[(0, WX.p)(uE, XE)]) && void 0 !== mE ? mE : 0) > 0) continue;
          if (!EE) {
            this.selected[XE] = null;
            continue
          }
          const OE = [...WX.f].reverse().find((EE => {
            var mE;
            return (null !== (mE = this.owned[(0, WX.p)(EE, XE)]) && void 0 !== mE ? mE : 0) > 0
          }));
          this.selected[XE] = null !== OE && void 0 !== OE ? OE : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const Xu = "skyblockSmugglerView",
      uu = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Ou extends qE {
      constructor(EE, mE, XE, OE, pE) {
        super(EE, XE, OE), this.translate = mE, this.requestBuy = pE, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = EE => EE, this.onBought = null, this.buy = EE => {
          const mE = this.deals[EE];
          void 0 !== mE && !this.awaitingReply && this.open && !this.soldOut.has(EE) && this.canAfford(mE) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), uE.d), this.emit(), this.requestBuy(this.day, EE))
        }, this.snapshot = this.buildSnapshot()
      }
      RI(EE) {
        if (this.received = !0, this.day = EE.smugglerDay, this.deals = EE.smugglerDeals, this.rivets = EE.smugglerRivetsOwned, this.crests = EE.smugglerCrestsOwned, this.soldOut = new Set(EE.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + EE.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === EE.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = EE.smugglerBoughtSlot, null !== EE.smugglerBoughtSlot) {
          var mE, XE;
          const uE = this.deals[EE.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === uE ? "" : this.dealName(uE),
              amount: String(null !== (mE = null === uE || void 0 === uE ? void 0 : uE.smugglerDealAmount) && void 0 !== mE ? mE : 0)
            }
          }, this.boughtCount++, null === (XE = this.onBought) || void 0 === XE || XE.call(this)
        } else null !== EE.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: EE.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(EE, mE, XE) {
        this.translate = EE, void 0 !== XE && (this.itemName = XE), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(EE) {
        if (null !== EE.smugglerDealUniqueName) return EE.smugglerDealUniqueName;
        const mE = uu[EE.smugglerDealItem];
        return void 0 === mE ? this.itemName(EE.smugglerDealItem) : this.translate(mE)
      }
      canAfford(EE) {
        return EE.smugglerDealRivets <= this.rivets && EE.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((EE, mE) => ({
            slot: mE,
            itemName: EE.smugglerDealItem,
            displayName: this.dealName(EE),
            enchantmentTier: EE.smugglerDealEnchantmentTier,
            amount: EE.smugglerDealAmount,
            rivets: EE.smugglerDealRivets,
            crests: EE.smugglerDealCrests,
            soldOut: this.soldOut.has(mE),
            justBought: this.boughtSlot === mE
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
    const pu = "skyblockPassageView",
      lu = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Uu(EE, mE) {
      return EE(lu[mE])
    }

    function Du(EE, mE, XE, uE) {
      const OE = Math.ceil((XE - uE) / 864e5),
        pE = Uu(EE, mE);
      return OE > 1 ? EE("skyblockGame:passageNextDays", {
        phase: pE,
        days: String(OE)
      }) : EE("skyblockGame:passageNextSoon", {
        phase: pE
      })
    }
    class qu extends qE {
      constructor(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(EE, XE, uE), this.translate = mE, this.now = OE, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = EE => EE, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      RI(EE) {
        this.message = EE, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(EE, mE, XE) {
        this.translate = EE, void 0 !== XE && (this.itemName = XE), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(EE) {
        return {
          itemName: EE.passageFish,
          displayName: this.itemName(EE.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(EE.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const EE = this.message;
        return null === EE ? {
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
          phase: EE.passagePhase,
          phaseName: Uu(this.translate, EE.passagePhase),
          visitors: EE.passageVisitors.map((EE => this.describe(EE))),
          resting: this.describe(EE.passageResting),
          nextPhase: EE.passageNextPhase,
          next: Du(this.translate, EE.passageNextPhase, EE.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Cu = "skyblockKeepersChairView";
    class Iu extends qE {
      constructor(EE, mE, XE, OE, pE) {
        let lE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(EE, XE, OE), this.translate = mE, this.requestAim = pE, this.now = lE, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = EE => EE, this.aim = EE => {
          !this.awaitingReply && this.open && this.atChair && EE !== this.favoured && (null === EE || this.islands.some((mE => mE.keepersChairIslandId === EE && mE.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), uE.d), this.emit(), this.requestAim(EE))
        }, this.snapshot = this.buildSnapshot()
      }
      RI(EE) {
        var mE, XE;
        this.received = !0;
        const uE = this.favoured,
          OE = this.atChair;
        var pE;
        return this.islands = EE.keepersChairIslands, this.favoured = EE.keepersChairFavoured, this.passage = null !== (mE = EE.keepersChairPassage) && void 0 !== mE ? mE : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (XE = EE.keepersChairAtChair) || void 0 === XE || XE, "place" === EE.keepersChairMessageKind ? (!OE && this.atChair && "refused" === (null === (pE = this.status) || void 0 === pE ? void 0 : pE.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === EE.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== EE.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: EE.keepersChairRefusalKey,
          island: null
        } : this.favoured !== uE && (this.status = null === this.favoured ? {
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
      receivePassage(EE) {
        this.received && (this.passage = EE, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(EE, mE, XE) {
        this.translate = EE, void 0 !== XE && (this.itemName = XE), this.emit()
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
      islandName(EE) {
        const mE = this.islands.find((mE => mE.keepersChairIslandId === EE));
        return void 0 === mE ? EE : this.translate(mE.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const EE = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          mE = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((EE => {
            const mE = EE.keepersChairFeaturedFish;
            return {
              id: EE.keepersChairIslandId,
              name: this.translate(EE.keepersChairIslandNameKey),
              relit: EE.keepersChairIslandRelit,
              featuredFish: null === mE ? null : {
                itemName: mE,
                displayName: this.itemName(mE)
              },
              favoured: EE.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === EE ? null : {
            tone: EE.tone,
            text: this.translate(EE.key, null === EE.island ? void 0 : {
              island: this.islandName(EE.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === mE ? null : {
            phase: mE.keepersChairPassagePhase,
            phaseName: Uu(this.translate, mE.keepersChairPassagePhase),
            nextPhase: mE.keepersChairPassageNextPhase,
            next: Du(this.translate, mE.keepersChairPassageNextPhase, mE.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const cu = "skyblockReachLogView",
      Lu = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Mu = "Caught Fish",
      eu = [1, 2, 4];

    function Au(EE, mE) {
      return EE.map((EE => ({
        ...EE,
        reachLogPageFish: EE.reachLogPageFish.map((EE => ({
          ...EE,
          reachLogFishFresh: mE(EE)
        })))
      })))
    }
    class Pu extends qE {
      constructor(EE, mE, XE, OE, pE) {
        super(EE, XE, OE), this.translate = mE, this.requestOpen = pE, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = EE => EE, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), uE.d), this.emit(), this.requestOpen()))
        }, this.selectPage = EE => {
          this.pages.some((mE => mE.reachLogIslandId === EE)) && (this.selected = EE, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      RI(EE) {
        if (this.received = !0, "status" === EE.reachLogMessageKind) return !0 === EE.reachLogNews && this.markNews(), this.serverFresh = EE.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const mE = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== EE.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Au(EE.reachLogPages, (EE => EE.reachLogFishFresh || this.heldFresh.has(EE.reachLogFishItem))), this.letGoShown = EE.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, mE) this.showPages();
          else {
            for (const EE of this.pages)
              for (const mE of EE.reachLogPageFish) mE.reachLogFishFresh && this.heldFresh.add(mE.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(EE, mE, XE) {
        this.translate = EE, this.pageViews = null, void 0 !== XE && (this.itemName = XE), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Au(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var EE, mE, XE, uE;
        const OE = this.pages.find((EE => EE.reachLogPageFish.some((EE => EE.reachLogFishFresh))));
        if (void 0 !== OE) return OE.reachLogIslandId;
        if (null !== this.selected && this.pages.some((EE => EE.reachLogIslandId === this.selected))) return this.selected;
        return null !== (EE = null !== (mE = null === (XE = this.pages.filter((EE => EE.reachLogIslandAwake)).at(-1)) || void 0 === XE ? void 0 : XE.reachLogIslandId) && void 0 !== mE ? mE : null === (uE = this.pages[0]) || void 0 === uE ? void 0 : uE.reachLogIslandId) && void 0 !== EE ? EE : null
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
        return this.pages.map((EE => {
          var mE;
          return {
            id: EE.reachLogIslandId,
            name: this.translate(EE.reachLogIslandNameKey),
            awake: EE.reachLogIslandAwake,
            gold: EE.reachLogPageGold,
            caught: EE.reachLogPageFish.filter((EE => EE.reachLogFishCaught && !EE.reachLogFishVisitor)).length,
            total: EE.reachLogPageFish.filter((EE => !EE.reachLogFishVisitor)).length,
            fish: EE.reachLogPageFish.map((EE => {
              const mE = EE.reachLogFishBestKg;
              return {
                itemName: EE.reachLogFishItem,
                name: EE.reachLogFishCaught ? this.itemName(EE.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: EE.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / EE.reachLogFishChance))
                }),
                best: EE.reachLogFishCaught ? null === mE ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: mE.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: EE.reachLogFishMarks,
                ribbons: eu.map((mE => 0 !== (EE.reachLogFishRibbons & mE))),
                glimmer: 0 !== (8 & EE.reachLogFishRibbons),
                halo: 0 !== (32 & EE.reachLogFishRibbons),
                fresh: EE.reachLogFishFresh,
                visitor: EE.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (mE = EE.reachLogPageReturner) && void 0 !== mE ? mE : null)
          }
        }))
      }
      buildReturner(EE) {
        return null === EE ? null : {
          itemName: EE.reachLogReturnerFishItem,
          line: this.translate(EE.reachLogReturnerLineKey, {
            name: this.translate(EE.reachLogReturnerNameKey),
            trinket: this.translate(EE.reachLogReturnerTrinketKey)
          }),
          back: EE.reachLogReturnerBack
        }
      }
      receivePassagePhase(EE) {
        null !== this.passagePhase && this.passagePhase !== EE && (this.pagesCurrent = !1), this.passagePhase = EE
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const ou = "skyblockLampLightView";
    class Ju {
      constructor(EE, mE, XE) {
        this.DI = EE, this.translate = mE, this.requestCommand = XE, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.KL = !1, this.getSnapshot = () => this.snapshot, this.setRelease = EE => {
          EE ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = EE => {
          this.send("buy", EE)
        }, this.socket = EE => {
          this.send("socket", null !== EE && void 0 !== EE ? EE : fE)
        }, this.wearTint = EE => {
          this.send("tint", null !== EE && void 0 !== EE ? EE : fE)
        }, this.setSituation = EE => {
          this.situation = EE, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      RI(EE) {
        if (this.message = EE, null !== EE.lampLightShop && (this.shop = EE.lampLightShop), "open" === EE.lampLightKind && (this.refusalKey = null), "reply" === EE.lampLightKind) {
          var mE, XE;
          const pE = EE.lampLightReplyTag,
            lE = null !== pE && pE === (null === (mE = this.pendingOff) || void 0 === mE ? void 0 : mE.tag);
          var uE, OE;
          if (lE ? this.settleOff() : null !== pE && pE === (null === (XE = this.pending) || void 0 === XE ? void 0 : XE.tag) && this.settleReply(), this.refusalKey = EE.lampLightRefusalKey, null !== EE.lampLightBought && !lE) this.sparkle = {
            id: EE.lampLightBought,
            count: (null !== (uE = null === (OE = this.sparkle) || void 0 === OE ? void 0 : OE.count) && void 0 !== uE ? uE : 0) + 1
          }
        }
        EE.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === EE.lampLightKind && (this.lastGained = EE.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(EE) {
        EE !== this.atChair && (this.atChair = EE, EE && (this.refusalKey = null), this.emit())
      }
      setTranslator(EE, mE) {
        this.translate = EE, this.locale = null !== mE && void 0 !== mE ? mE : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.KL = !0
      }
      send(EE, mE) {
        var XE;
        null === this.pending && "ready" === (null === (XE = this.message) || void 0 === XE ? void 0 : XE.lampLightStatus) && this.atChair && (this.pending = this.request(EE, mE, (() => {
          this.pending = null
        })), this.emit())
      }
      request(EE, mE, XE) {
        const OE = ++this.lastTag,
          pE = setTimeout((() => {
            XE(), this.emit()
          }), uE.d);
        return this.requestCommand({
          lampLightVerb: EE,
          lampLightChoice: mE,
          lampLightCommandTag: OE
        }), {
          tag: OE,
          timeout: pE
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.KL || (this.snapshot = this.buildSnapshot(), this.DI(this.snapshot))
      }
      formatLight(EE) {
        return Math.floor(EE).toLocaleString(this.locale)
      }
      formatPercent(EE) {
        const mE = 100 * EE;
        return mE >= 10 ? Math.round(mE).toLocaleString(this.locale) : mE.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(EE, mE) {
        if ("bite" === EE) return this.translate("skyblockGame:lampLightBite", {
          seconds: (mE.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === EE) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(mE.lampLightRareChance)
        });
        if ("notice" === EE) return null === mE.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(mE.lampLightNoticeChance)
        });
        const XE = "meter" === EE ? mE.lampLightMeterCatches : mE.lampLightBloomCatches;
        return null === XE ? null : this.translate("meter" === EE ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(XE))
        })
      }
      oddsLines(EE, mE) {
        const XE = (EE, mE) => {
            var XE;
            return null !== (XE = {
              bite: mE.lampLightBiteMs,
              rare: mE.lampLightRareChance,
              meter: mE.lampLightMeterCatches,
              bloom: mE.lampLightBloomCatches,
              notice: mE.lampLightNoticeChance
            } [EE]) && void 0 !== XE ? XE : 0
          },
          uE = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          OE = [];
        for (const pE of ["bite", "rare", "meter", "bloom", "notice"]) {
          const lE = this.formatOdds(pE, EE),
            UE = this.formatOdds(pE, mE);
          if (null === lE || null === UE || "bite" !== pE && "rare" !== pE && lE === UE) continue;
          const DE = XE(pE, mE) - XE(pE, EE),
            qE = uE[pE] ? DE < 0 : DE > 0;
          OE.push({
            label: pE,
            before: lE,
            after: UE,
            tone: lE === UE ? "same" : qE ? "better" : "worse"
          })
        }
        return OE
      }
      charmView(EE, mE, XE) {
        const uE = EE.lampLightCharmId.charAt(0).toUpperCase() + EE.lampLightCharmId.slice(1),
          OE = "bloom" === this.situation;
        return {
          id: EE.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${uE}`),
          effect: this.translate(`skyblockGame:lampLightCharm${uE}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(EE.lampLightCharmCost)
          }),
          owned: EE.lampLightCharmOwned,
          affordable: XE >= EE.lampLightCharmCost,
          socketed: mE.lampLightSocketed === EE.lampLightCharmId,
          lines: this.oddsLines(OE ? mE.lampLightBareBloom : mE.lampLightBareOpen, OE ? EE.lampLightCharmBloom : EE.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var EE, mE, XE, uE;
        const OE = this.message,
          pE = "ready" === (null === OE || void 0 === OE ? void 0 : OE.lampLightStatus) ? this.shop : null,
          lE = null !== (EE = null === OE || void 0 === OE ? void 0 : OE.lampLightBalance) && void 0 !== EE ? EE : 0,
          UE = this.atChair,
          DE = "loading" === (null === OE || void 0 === OE ? void 0 : OE.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === OE || void 0 === OE ? void 0 : OE.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          qE = "ready" !== (null === OE || void 0 === OE ? void 0 : OE.lampLightStatus) || UE ? null !== (mE = this.refusalKey) && void 0 !== mE ? mE : DE : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== OE && "locked" !== OE.lampLightStatus,
          status: null !== (XE = null === OE || void 0 === OE ? void 0 : OE.lampLightStatus) && void 0 !== XE ? XE : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(lE)
          }),
          releasing: null !== (uE = null === OE || void 0 === OE ? void 0 : OE.lampLightReleasing) && void 0 !== uE && uE,
          gained: null === OE || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === OE || void 0 === OE ? void 0 : OE.lampLightStatus) && UE && null === this.pending,
          situation: this.situation,
          shop: null === pE ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: pE.lampLightOddsRod,
              island: this.translate(pE.lampLightIslandNameKey)
            }),
            heldRod: null !== pE.lampLightHeldRod,
            charms: pE.lampLightCharms.map((EE => this.charmView(EE, pE, lE))),
            tints: pE.lampLightTints.map((EE => {
              const mE = EE.lampLightTintId,
                [XE, uE, OE] = EE.lampLightTintColour;
              return {
                id: mE,
                name: this.translate(`skyblockGame:lampLightTint${mE.charAt(0).toUpperCase()}${mE.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(EE.lampLightTintCost)
                }),
                owned: EE.lampLightTintOwned,
                affordable: lE >= EE.lampLightTintCost,
                wearing: pE.lampLightTint === mE,
                colour: `rgb(${XE}, ${uE}, ${OE})`
              }
            })),
            wearingIslandColours: null === pE.lampLightTint
          },
          notice: null === qE ? null : this.translate(qE),
          sparkle: this.sparkle
        }
      }
    }
    const Tu = "skyblockMagmawardView";
    class yu {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.DI = EE, this.now = mE, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = wE.map((() => 0)), this.wornAt = wE.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      RI(EE) {
        var mE, XE;
        const uE = wE.map(((mE, XE) => !0 === EE.magmawardPiecesWorn[XE]));
        if (!uE.includes(!0)) return this.snapshot = null, void this.DI(null);
        const OE = this.now(),
          pE = this.snapshot;
        null === pE && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const lE = EE.magmawardFuelCarried,
          UE = !uE.includes(!1);
        let DE = null !== (mE = null === pE || void 0 === pE ? void 0 : pE.pulse) && void 0 !== mE ? mE : null,
          qE = null !== (XE = null === pE || void 0 === pE ? void 0 : pE.flare) && void 0 !== XE ? XE : null;
        EE.magmawardFuelBurned ? (DE = "burn", qE = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = OE, this.flareAt = OE) : null !== pE && lE > pE.fuel && (DE = "gain", this.pulseToken++, this.pulseAt = OE), UE && null !== pE && !pE.fullSet && (qE = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = OE, this.setLitAt = OE);
        const CE = wE.map(((EE, mE) => (uE[mE] && null !== pE && !pE.pieces[mE].worn && (this.wornTokens[mE]++, this.wornAt[mE] = OE), {
          itemName: EE,
          worn: uE[mE],
          wornToken: this.wornTokens[mE],
          justWorn: uE[mE] && this.isPlaying(this.wornAt[mE], OE)
        })));
        this.snapshot = {
          pieces: CE,
          wornCount: uE.filter(Boolean).length,
          fullSet: UE,
          fuel: lE,
          fuelState: lE <= 0 ? "empty" : lE <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, OE) ? DE : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, OE) ? qE : null,
          flareToken: this.flareToken,
          setLit: UE && this.isPlaying(this.setLitAt, OE),
          setLitToken: this.setLitToken
        }, this.DI(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.DI(null)
      }
      isPlaying(EE, mE) {
        return mE - EE < 1200
      }
    }
    const bu = "skyblockGlowtideView";
    class Hu {
      constructor(EE) {
        this.DI = EE, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = EE => {
          this.arrow = EE, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      RI(EE) {
        this.bloom = EE.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.DI(null))
      }
      afterRender(EE, mE) {
        const XE = this.bloom;
        if (null === XE || null === EE) return;
        const uE = XE.glowtideBloomX - EE[0],
          OE = XE.glowtideBloomZ - EE[2],
          pE = Math.hypot(uE, OE),
          lE = this.snapshot,
          UE = null !== lE && void 0 !== lE && lE.inRange ? 1 : 0,
          DE = pE <= 12.5 + UE && EE[1] - XE.glowtideBloomY <= 10 + UE;
        !DE || null !== lE && void 0 !== lE && lE.inRange || this.inRangeToken++;
        const qE = {
          colour: XE.glowtideBloomColour,
          inRange: DE,
          distance: Math.round(pE),
          inRangeToken: this.inRangeToken
        };
        (null === lE || qE.colour !== lE.colour || qE.inRange !== lE.inRange || !DE && qE.distance !== lE.distance) && (this.snapshot = qE, this.DI(qE));
        const CE = cE.c.computeShortestRotation(mE, (0, cE.qb)([uE, 0, OE]));
        null === this.arrow || Math.abs(CE - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${CE}rad)`, this.arrowTurn = CE)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.DI(null)
      }
    }
    const hu = "skyblockGlowMeterView";
    class ju {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.DI = EE, this.now = mE, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      RI(EE) {
        const mE = this.now(),
          {
            glowMeterFill: XE,
            glowMeterCapacity: uE
          } = EE,
          OE = XE >= uE,
          pE = this.snapshot;
        null !== pE && (OE && !pE.full && (this.fullToken++, this.fullAt = mE), pE.full && !OE ? (this.burstToken++, this.burstAt = mE) : XE > pE.fill && (this.gainToken++, this.gainAt = mE)), this.snapshot = {
          fill: XE,
          capacity: uE,
          ratio: Math.min(1, Math.max(0, XE / uE)),
          full: OE,
          rares: EE.glowMeterRares,
          ready: OE && this.isPlaying(this.fullAt, mE),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, mE),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, mE),
          gainToken: this.gainToken
        }, this.DI(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.DI(null)
      }
      isPlaying(EE, mE) {
        return mE - EE < 2e3
      }
    }
    const zu = "skyblockHushWaitView";
    class Qu {
      constructor(EE) {
        this.DI = EE, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      RI(EE) {
        let {
          hushWaitMs: mE,
          hushWaitTotalMs: XE,
          hushWaitLines: uE
        } = EE;
        if (this.clearTimers(), this.token++, 0 === uE.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (mE <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: uE[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const OE = Math.max(null !== XE && void 0 !== XE ? XE : mE, mE),
          pE = OE - mE,
          lE = EE => OE * EE / uE.length,
          UE = EE => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: OE,
              elapsedMs: pE,
              line: uE[EE],
              lineIndex: EE
            })
          };
        let DE = 0;
        for (; DE + 1 < uE.length && lE(DE + 1) <= pE;) DE++;
        UE(DE);
        for (let qE = DE + 1; qE < uE.length; qE++) this.later(lE(qE) - pE, (() => {
          UE(qE)
        }));
        this.later(mE, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(EE) {
        this.snapshot = EE, this.DI(EE)
      }
      later(EE, mE) {
        this.timers.push(setTimeout(mE, EE))
      }
      clearTimers() {
        for (const EE of this.timers) clearTimeout(EE);
        this.timers = []
      }
    }
    const Su = "skyblockTideChartsView",
      iu = 36e5,
      su = 864e5;

    function Ru(EE, mE, XE) {
      const [uE, OE, pE, lE] = EE.tideChartArea, UE = Math.floor(mE), DE = Math.floor(XE);
      return UE >= uE && UE <= pE && DE >= OE && DE <= lE
    }

    function Bu(EE, mE, XE) {
      const [uE, OE, pE, lE] = EE.tideChartWater;
      return function(EE, mE, XE, uE, OE, pE) {
        const lE = 4 - GE(Math.floor(OE) - (EE - XE), XE);
        return 5 * GE(Math.floor(pE) - (mE - uE), uE) + lE
      }(uE, OE, pE, lE, mE, XE)
    }

    function fu(EE, mE, XE) {
      const uE = EE.tideCharts;
      for (let OE = 0; OE < uE.length; OE++)
        if (Ru(uE[OE], mE, XE)) return uE[OE];
      return null
    }

    function Ku(EE, mE, XE) {
      const uE = Math.max(0, mE - XE);
      return uE > su ? EE("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(uE / su))
      }) : uE > iu ? EE("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(uE / iu))
      }) : EE("skyblockGame:tideChartsTurnSoon")
    }
    class gu extends qE {
      constructor(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(EE, XE, uE), this.translate = mE, this.now = OE, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.gL = EE => {
          this.picked = EE, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      RI(EE) {
        const mE = this.message;
        if (null !== mE)
          for (const uE of EE.tideCharts) {
            var XE;
            const EE = mE.tideCharts.find((EE => EE.tideChartIsland === uE.tideChartIsland)),
              OE = uE.tideChartLit & ~(null !== (XE = null === EE || void 0 === EE ? void 0 : EE.tideChartLit) && void 0 !== XE ? XE : 0);
            void 0 !== EE && 0 !== OE && (this.pulse = {
              island: uE.tideChartIsland,
              cells: OE,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = EE, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(EE, mE) {
        var XE;
        const uE = null === this.message || Number.isNaN(EE) ? null : fu(this.message, EE, mE),
          OE = null !== (XE = null === uE || void 0 === uE ? void 0 : uE.tideChartIsland) && void 0 !== XE ? XE : null,
          pE = null === uE ? -1 : function(EE, mE, XE) {
            const [uE, OE, pE, lE] = EE.tideChartWater;
            return function(EE, mE, XE, uE, OE, pE, lE) {
              return ((OE - EE) / (XE + lE)) ** 2 + ((pE - mE) / (uE + lE)) ** 2 <= 1
            }(uE, OE, pE, lE, mE, XE, 2) ? Bu(EE, mE, XE) : -1
          }(uE, EE, mE);
        return (OE !== this.hereIsland || pE !== this.hereCell) && (this.hereIsland = OE, this.hereCell = pE, null !== OE && (this.lastIsland = OE), !0)
      }
      afterRender(EE) {
        if (null === this.message) return;
        this.lastX = null === EE ? Number.NaN : EE[0], this.lastZ = null === EE ? Number.NaN : EE[2];
        const mE = this.locate(this.lastX, this.lastZ),
          XE = this.expirePulses();
        (mE || XE || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const EE = this.now();
        return !(!this.open || EE - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = EE, Ku(this.translate, this.message.tideChartTurnsInMs, EE - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(EE, mE) {
        const XE = null === this.message ? null : fu(this.message, EE, mE);
        if (null === XE) return;
        const uE = Bu(XE, EE, mE);
        0 === (XE.tideChartPreBlank & 1 << uE) && (this.cast = {
          island: XE.tideChartIsland,
          cell: uE,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const EE = this.now();
        let mE = !1;
        return 0 !== this.pulse.cells && EE - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, mE = !0), null !== this.cast && EE - this.cast.atMs >= 1500 && (this.cast = null, mE = !0), mE
      }
      setTranslator(EE) {
        this.translate = EE, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(EE, mE) {
        var XE;
        return null !== (XE = EE.tideCharts.find((EE => EE.tideChartIsland === mE))) && void 0 !== XE ? XE : null
      }
      describe(EE) {
        var mE, XE, uE;
        const OE = EE.tideChartIsland,
          pE = [];
        for (let LE = 0; LE < 25; LE++) {
          const mE = 1 << LE;
          0 !== (EE.tideChartLit & mE) ? pE.push("lit") : 0 !== (EE.tideChartClear & mE) ? pE.push("clear") : 0 !== (EE.tideChartPreBlank & mE) ? pE.push("shore") : pE.push("water")
        }
        const lE = function(EE) {
            let mE = 0;
            for (let XE = EE >>> 0; 0 !== XE; XE &= XE - 1) mE++;
            return mE
          }(EE.tideChartLit),
          UE = EE.tideChartInkCount,
          DE = this.translate(EE.tideChartIslandNameKey),
          qE = this.translate("skyblockGame:tideChartsLit", {
            lit: String(lE),
            ink: String(UE)
          }),
          CE = null === EE.tideChartPictureNameKey ? null : this.translate(EE.tideChartPictureNameKey),
          IE = this.hereIsland === OE && -1 !== this.hereCell ? this.hereCell : null,
          cE = [`${DE}: ${qE}.`];
        if (null !== CE && cE.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: CE
          })), null !== IE) {
          const EE = Math.floor(IE / 5) + 1,
            mE = IE % 5 + 1;
          cE.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(EE),
            column: String(mE)
          }))
        }
        return {
          island: OE,
          islandName: DE,
          cells: pE,
          hereCell: IE,
          lit: lE,
          ink: UE,
          litText: qE,
          pictureName: CE,
          gridLabel: cE.join(" "),
          pulseCells: this.pulse.island === OE ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (mE = this.cast) || void 0 === mE ? void 0 : mE.island) === OE ? this.cast.cell : null,
          castToken: null !== (XE = null === (uE = this.cast) || void 0 === uE ? void 0 : uE.token) && void 0 !== XE ? XE : 0
        }
      }
      buildSnapshot() {
        var EE, mE, XE;
        const uE = this.message;
        if (null === uE || 0 === uE.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const OE = this.findChart(uE, this.hereIsland),
          pE = null !== (EE = null !== (mE = null !== (XE = this.findChart(uE, this.open ? this.picked : null)) && void 0 !== XE ? XE : OE) && void 0 !== mE ? mE : this.findChart(uE, this.lastIsland)) && void 0 !== EE ? EE : uE.tideCharts[0],
          lE = null === OE ? null : this.describe(OE);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: lE,
          card: pE === OE ? lE : this.describe(pE),
          turnsText: Ku(this.translate, uE.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(uE.tideChartBookCount)
          }),
          tabs: uE.tideCharts.map((EE => ({
            island: EE.tideChartIsland,
            name: this.translate(EE.tideChartIslandNameKey),
            selected: EE.tideChartIsland === pE.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Wu = "skyblockRegularsView",
      xu = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Nu = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Fu(EE, mE) {
      return "given" === EE ? mE.given : "owed" === EE ? mE.owed : mE.goal
    }
    class wu extends qE {
      constructor(EE, mE, XE, uE) {
        super(EE, XE, uE), this.translate = mE, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = EE => EE, this.openIsland = EE => {
          this.selected = EE, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = EE => {
          this.selected = EE, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      RI(EE) {
        this.message = EE, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const EE = this.openedFromReachLog;
        return this.openedFromReachLog = !1, EE
      }
      setTranslator(EE, mE, XE) {
        this.translate = EE, void 0 !== XE && (this.itemName = XE), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(EE, mE, XE) {
        return {
          text: this.translate(Fu(EE, mE), XE),
          given: "given" === EE
        }
      }
      describeRegular(EE, mE) {
        const XE = this.translate,
          uE = null !== EE.regularKg,
          OE = EE.regularMeetings,
          pE = uE ? 0 === OE ? XE("skyblockGame:regularsNotMet") : 1 === OE ? XE("skyblockGame:regularsMeetingsOne") : XE("skyblockGame:regularsMeetings", {
            count: OE
          }) : "";
        return {
          id: EE.regularId,
          name: XE(EE.regularNameKey),
          line: XE(EE.regularLineKey),
          itemName: EE.regularFishItem,
          fishName: this.itemName(EE.regularFishItem),
          tagged: uE,
          size: null === EE.regularKg ? XE("skyblockGame:regularsNotTagged") : XE("skyblockGame:regularsSize", {
            kg: EE.regularKg.toFixed(1)
          }),
          meetings: pE,
          chance: XE("skyblockGame:regularsChance", {
            count: EE.regularOneInCasts
          }),
          resting: EE.regularRestingToday,
          gifts: [{
            text: XE("skyblockGame:regularsGiftFlare"),
            given: OE >= 3
          }, this.describeGift(EE.regularTintGift, xu, {
            tint: XE(EE.regularTintNameKey)
          })],
          history: [...EE.regularHistory].reverse().map((EE => {
            const uE = EE.regularMeetingKg.toFixed(1),
              OE = mE - EE.regularMeetingDay;
            return OE <= 0 ? XE("skyblockGame:regularsToday", {
              kg: uE
            }) : XE("skyblockGame:regularsDaysAgo", {
              days: OE,
              kg: uE
            })
          }))
        }
      }
      describeIsland(EE, mE) {
        return {
          id: EE.regularsIslandId,
          name: this.translate(EE.regularsIslandNameKey),
          charm: this.describeGift(EE.regularsCharmGift, Nu, {
            charm: this.translate(EE.regularsCharmNameKey)
          }),
          regulars: EE.regularsList.map((EE => this.describeRegular(EE, mE)))
        }
      }
      buildSnapshot() {
        var EE, mE, XE, uE;
        const OE = this.message;
        if (null === OE) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const pE = OE.regularsIslands.map((EE => this.describeIsland(EE, OE.regularsToday))),
          lE = null !== (EE = null !== (mE = null === (XE = pE.find((EE => EE.id === this.selected))) || void 0 === XE ? void 0 : XE.id) && void 0 !== mE ? mE : null === (uE = pE[0]) || void 0 === uE ? void 0 : uE.id) && void 0 !== EE ? EE : "";
        return {
          enabled: !0,
          open: this.open,
          selected: lE,
          islands: pE
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Gu = "skyblockHiddenWatersView";
    class vu {
      constructor(EE) {
        this.DI = EE, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      RI(EE) {
        this.snapshot = function(EE) {
          const [mE, XE] = EE.hiddenWatersMapSize, uE = (EE, uE) => ({
            left: 1 - EE / mE,
            top: uE / XE
          }), OE = new Map;
          for (const [lE, UE] of EE.hiddenWatersGlimpses) {
            var pE;
            const EE = null !== (pE = OE.get(lE)) && void 0 !== pE ? pE : [];
            EE.push(UE), OE.set(lE, EE)
          }
          return {
            found: EE.hiddenWatersFound,
            total: EE.hiddenWatersTotal,
            aspect: XE / mE,
            pins: EE.hiddenWatersPins.map((EE => {
              let [mE, XE] = EE;
              return uE(mE, XE)
            })),
            islands: EE.hiddenWatersIslands.map((EE => {
              let [OE, pE, lE, UE] = EE;
              const {
                left: DE,
                top: qE
              } = uE(lE + 1, pE);
              return {
                left: DE,
                top: qE,
                width: (lE + 1 - OE) / mE,
                height: (UE + 1 - pE) / XE
              }
            })),
            glimpses: OE
          }
        }(EE), this.DI(this.snapshot)
      }
    }
    const nu = "skyblockDialogueView";
    class Vu extends qE {
      constructor(EE, mE, XE, uE, OE) {
        super(EE, XE, uE), this.translate = mE, this.requestDialogue = OE, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = EE => {
          this.selection = {
            kind: "quest",
            questId: EE
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = EE => {
          this.selection = {
            kind: "character",
            npcId: EE
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      RI(EE) {
        this.received = !0, this.scripts = EE.questDialogueScripts, this.speakers = new Map(EE.questDialogueSpeakers.map((EE => [EE.dialogueSpeakerId, EE]))), this.emit()
      }
      setTranslator(EE) {
        this.translate = EE, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var EE;
        const mE = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...mE,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const XE = this.selection;
        if ("quest" === XE.kind) {
          const EE = this.scripts.find((EE => EE.dialogueQuestId === XE.questId));
          return {
            ...mE,
            characters: [],
            questFocus: XE.questId,
            conversations: EE ? [this.conversation(EE)] : []
          }
        }
        const uE = [];
        for (let pE = this.scripts.length - 1; pE >= 0; pE--) {
          const EE = this.scripts[pE].dialogueLines;
          for (let mE = EE.length - 1; mE >= 0; mE--) uE.includes(EE[mE].dialogueSpeakerId) || uE.push(EE[mE].dialogueSpeakerId)
        }
        const OE = null !== XE.npcId && uE.includes(XE.npcId) ? XE.npcId : null !== (EE = uE[0]) && void 0 !== EE ? EE : null;
        return {
          ...mE,
          characters: uE.map((EE => {
            var mE, XE;
            return {
              id: EE,
              styling: null !== (mE = null === (XE = this.speakers.get(EE)) || void 0 === XE ? void 0 : XE.dialogueSpeakerStyling) && void 0 !== mE ? mE : EE,
              selected: EE === OE
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((EE => EE.dialogueLines.some((EE => EE.dialogueSpeakerId === OE)))).map((EE => this.conversation(EE))).reverse()
        }
      }
      conversation(EE) {
        let mE = null;
        return {
          questId: EE.dialogueQuestId,
          questName: this.translate(EE.dialogueQuestNameKey),
          completed: EE.dialogueQuestCompleted,
          lines: EE.dialogueLines.map(((EE, XE) => {
            var uE;
            const OE = EE.dialogueSpeakerId === mE || null === (uE = this.speakers.get(EE.dialogueSpeakerId)) || void 0 === uE ? void 0 : uE.dialogueSpeakerStyling;
            return mE = EE.dialogueSpeakerId, {
              key: XE,
              display: {
                line: {
                  translationKey: EE.dialogueLineKey,
                  params: this.params(EE.dialogueLineParams)
                },
                speakerName: OE,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(EE) {
        if (void 0 !== EE) return Object.fromEntries(Object.entries(EE).map((EE => {
          let [mE, XE] = EE;
          return [mE, "string" === typeof XE ? XE : this.translate(XE.translationKey)]
        })))
      }
    }
    var Yu = XE(735),
      ku = XE(1595),
      ru = XE(129);
    const Zu = "skyblockAutographsView";

    function du(EE) {
      const mE = Yu.k[EE];
      return {
        label: mE.chatTag.map((EE => EE.str)).join(""),
        icon: mE.icon,
        colour: mE.mainRGB
      }
    }
    class au extends qE {
      constructor(EE) {
        let mE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = mE, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      RI(EE) {
        this.signatures = EE.autographSignatures, EE.autographOpen ? this.show() : this.emit()
      }
      setTranslator(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = mE, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var EE;
        const mE = null !== (EE = this.signatures) && void 0 !== EE ? EE : [],
          XE = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          uE = [...mE].sort(((EE, mE) => Number(null !== mE.autographRank) - Number(null !== EE.autographRank) || mE.autographSignedAtMs - EE.autographSignedAtMs)).map((EE => ({
            key: `${EE.autographSignedAtMs}|${EE.autographSignerName}`,
            name: (0, ku.e)(EE.autographSignerName, !ru.featureFlags.canSeeRealPlayerNames),
            rank: null === EE.autographRank ? null : du(EE.autographRank),
            signedOn: XE.format(EE.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: uE,
          total: uE.length,
          rankTotal: uE.filter((EE => null !== EE.rank)).length
        }
      }
    }
    const tu = "skyblockHudView",
      EO = () => {},
      mO = {
        getItem: () => null,
        setItem: EO,
        removeItem: EO
      };
    class XO {
      constructor(EE) {
        let {
          translate: mE,
          translateWithIcons: XE,
          setMenuOpen: uE = EO,
          dismissMenu: OE = () => {
            uE(!1)
          },
          publishSkills: pE = EO,
          publishQuests: lE = EO,
          publishQuestNotification: UE = EO,
          publishDungeons: DE = EO,
          publishCollections: qE = EO,
          publishMap: CE = EO,
          publishHud: cE = EO,
          publishPortalTransit: LE = EO,
          publishDailyReward: ME = EO,
          publishMailbox: eE = EO,
          publishQuestGraph: AE = EO,
          publishForge: PE = EO,
          publishSmuggler: oE = EO,
          publishKeepersChair: JE = EO,
          publishReachLog: TE = EO,
          publishLampLight: yE = EO,
          publishMagmaward: HE = EO,
          publishGlowtide: hE = EO,
          publishGlowMeter: jE = EO,
          publishHushWait: zE = EO,
          publishPassage: QE = EO,
          publishTideCharts: SE = EO,
          publishRegulars: iE = EO,
          publishHiddenWaters: sE = EO,
          publishDialogue: RE = EO,
          publishAutographs: BE = EO,
          isLoadingScreenUp: fE = () => !1,
          onDailyRewardCoinLanded: KE = EO,
          onDailyRewardStarted: gE = EO,
          onDailyRewardFinished: WE = EO,
          onDailyRewardItemLanded: xE = EO,
          onMailboxStarted: NE = EO,
          journeyStorage: FE = mO,
          requestTracking: wE = EO,
          requestTravel: GE = EO,
          requestDungeonEnter: vE = EO,
          requestQuestJump: nE = EO,
          requestQuestArrive: VE = EO,
          requestForge: YE = EO,
          requestSmuggle: kE = EO,
          requestKeepersChairAim: rE = EO,
          requestReachLogOpen: ZE = EO,
          requestLampLight: dE = EO,
          requestDialogue: aE = EO
        } = EE;
        this.navigation = void 0, this.map = void 0, this.compass = new bE, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = EE => EE, this.close = () => {
          for (const EE of this.panels) EE.close()
        }, this.setMenuOpen = uE, this.publishHud = cE, this.portalTransit = new HX(LE, FE), this.magmaward = new yu(HE), this.glowtide = new Hu(hE), this.glowMeter = new ju(jE), this.hushWait = new Qu(zE), this.dailyReward = new zX(ME, (() => fE() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (EE => {
          this.quests.setNotificationsHeld(EE)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), KE, gE, WE, xE);
        const tE = EE => {
          this.panels.some((EE => EE.isOpen())) || (EE ? OE() : this.setMenuOpen(!1))
        };
        this.skills = new nm(pE, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), mE, void 0, void 0, tE), this.quests = new Zm(lE, wE, mE, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, tE, UE), this.dungeons = new tm(DE, mE, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, tE, vE), this.collections = new TX(qE, mE, (() => {
          this.beforePanelOpen(this.collections)
        }), tE), this.map = new IE(CE, GE, mE, (() => {
          this.beforePanelOpen(this.map)
        }), tE), this.questGraph = new gX(AE, mE, (() => {
          this.beforePanelOpen(this.questGraph)
        }), tE, nE, VE, FE), this.forge = new mu(PE, mE, (() => {
          this.beforePanelOpen(this.forge)
        }), tE, YE), this.smuggler = new Ou(oE, mE, (() => {
          this.beforePanelOpen(this.smuggler)
        }), tE, kE), this.lampLight = new Ju(yE, mE, dE), this.keepersChair = new Iu(JE, mE, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (EE => {
          this.lampLight.onChairClosed(), tE(EE)
        }), rE), this.reachLog = new Pu(TE, mE, (() => {
          this.beforePanelOpen(this.reachLog)
        }), tE, ZE), this.passage = new qu(QE, mE, (() => {
          this.beforePanelOpen(this.passage)
        }), tE), this.tideCharts = new gu(SE, mE, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), tE), this.regulars = new wu(iE, mE, (() => {
          this.beforePanelOpen(this.regulars)
        }), (EE => {
          this.regulars.takeReturnToReachLog() && !EE && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), tE(EE)
        })), this.hiddenWaters = new vu(sE), this.dialogue = new Vu(RE, mE, (() => {
          this.beforePanelOpen(this.dialogue)
        }), tE, aE), this.autographs = new au(BE, (() => {
          this.beforePanelOpen(this.autographs)
        }), tE), this.mailbox = new sX(eE, (() => fE() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), NE), this.quests.translateWithIcons = null !== XE && void 0 !== XE ? XE : null, this.skills.onLevelUp = EE => {
          this.quests.notify(EE)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new wm(this.map, this.quests, this.compass, mE)
      }
      getHudSnapshot() {
        const EE = this.hudSnapshot,
          mE = this.dailyReward.getHeldCoins();
        return null === EE || mE <= 0 || !("hudPurseCoins" in EE) ? EE : {
          ...EE,
          hudPurseCoins: Math.max(0, EE.hudPurseCoins - mE)
        }
      }
      receiveHud(EE) {
        this.hudSnapshot = EE, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(EE) {
        this.setMenuOpen(!0);
        const mE = EE === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = EE;
        for (const XE of this.panels) XE === EE || mE && XE === this.reachLog || XE.close();
        this.openingPanel = null
      }
      setTranslator(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mE => this.resolveItemName(mE, EE);
        this.quests.translateWithIcons = null !== XE && void 0 !== XE ? XE : null, this.navigation.setTranslator(EE, mE), this.lampLight.setTranslator(EE, mE), this.mailbox.setItemName(uE);
        for (const OE of this.panels) OE.setTranslator(EE, mE, uE)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const EE of this.panels) EE.dispose()
      }
    }
    var uO = XE(1392),
      OO = XE.n(uO),
      pO = XE(25),
      lO = XE(41932),
      UO = XE(6448),
      DO = XE(2778),
      qO = XE(2599),
      CO = XE(38871),
      IO = XE(1530),
      cO = XE(1979),
      LO = XE(1412);

    function MO(EE) {
      let {
        controller: mE,
        minimap: XE,
        children: uE
      } = EE;
      const OE = (0, cO.f)(tu, mE.getHudSnapshot()),
        [pE, lE] = (0, hE.useState)(mE.skills.getSnapshot().overallLevel);
      (0, cO.c)(Gm, (EE => {
        lE(EE.overallLevel)
      }));
      const UE = (0, hE.useRef)(null);
      (0, cO.c)(jX, (EE => {
        ! function(EE, mE) {
          if (null === EE || "function" !== typeof EE.animate) return;
          const XE = mE ? 1.35 : 1.15;
          EE.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${XE})`
          }, {
            transform: "scale(1)"
          }], {
            duration: mE ? 320 : 160,
            easing: "ease-out"
          }), EE.classList.toggle("Receiving", !mE), mE && (EE.classList.remove("Shine"), EE.offsetWidth, EE.classList.add("Shine"))
        }(UE.current, EE)
      }));
      const {
        t: DE
      } = (0, IO.F)(), {
        isTouchScreen: qE
      } = (0, pO.m)(["isTouchScreen"]), [CE, IE] = (0, hE.useState)(null);
      return (0, UO.u)(CE, ".SkyblockRightHud"), null !== OE || XE ? (0, LO.jsx)(lO.g, {
        placement: "topRight",
        children: (0, LO.jsxs)("div", {
          className: OO()("SkyblockRightHud", {
            TouchScreen: qE
          }),
          children: [XE, null !== OE && (0, LO.jsxs)("div", {
            ref: IE,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in OE ? (0, LO.jsx)("div", {
              className: "SkyblockHudHelp",
              children: OE.hudHelpText
            }) : (0, LO.jsxs)(LO.Fragment, {
              children: [(0, LO.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, LO.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, LO.jsx)("strong", {
                    style: {
                      color: cE.r.cyanUiText
                    },
                    children: DE(OE.hudZoneNameKey)
                  }), null !== pE && (0, LO.jsx)("span", {
                    style: {
                      color: cE.r.goldUiText
                    },
                    children: DE("skyblockGame:level", {
                      level: (0, CO.e)(pE)
                    })
                  })]
                }), (0, LO.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: UE,
                  children: [(0, LO.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, LO.jsx)(DO.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, CO.e)(OE.hudPurseCoins)]
                })]
              }), OE.hudClockText.length > 0 && (0, LO.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, LO.jsx)(qO.c, {
                  text: OE.hudClockText
                })
              })]
            }), uE, "hudZoneNameKey" in OE && (0, LO.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var eO = XE(64909);

    function AO(EE) {
      let {
        controller: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)();
      return (0, LO.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: mE.display.mountPlayer,
        title: XE("skyblockGame:mapYouAreHere"),
        children: (0, LO.jsx)(eO.d, {
          icon: "player"
        })
      })
    }
    const PO = XE(65088),
      oO = Object.fromEntries(PO.keys().map((EE => [EE.replace(/^\.\/(.*)\.png$/, "$1"), PO(EE)])));

    function JO(EE, mE) {
      var XE;
      return null !== (XE = oO[EE]) && void 0 !== XE ? XE : oO[mE]
    }

    function TO(EE) {
      let {
        imageKey: mE,
        fallbackImageKey: XE,
        geometryKey: uE,
        alt: OE,
        className: pE
      } = EE;
      const [lE, UE] = (0, hE.useState)((() => function(EE, mE) {
        return [{
          id: 0,
          imageKey: EE,
          geometryKey: mE,
          phase: "shown"
        }]
      }(mE, uE))), DE = function(EE, mE, XE) {
        const uE = EE[EE.length - 1];
        if (uE.imageKey === mE && uE.geometryKey === XE) return EE;
        const OE = {
          id: uE.id + 1,
          imageKey: mE,
          geometryKey: XE,
          phase: "entering"
        };
        return uE.geometryKey === XE ? [{
          ...uE,
          phase: "leaving"
        }, OE] : [OE]
      }(lE, mE, uE);
      return DE !== lE && UE(DE), (0, LO.jsx)(LO.Fragment, {
        children: DE.map((EE => (0, LO.jsx)("img", {
          className: OO()("SkyblockMapTerrainImage", pE, {
            Entering: "entering" === EE.phase,
            Leaving: "leaving" === EE.phase
          }),
          src: JO(EE.imageKey, XE),
          alt: "leaving" === EE.phase ? "" : OE,
          onAnimationEnd: () => {
            UE((mE => function(EE, mE) {
              return EE.flatMap((EE => EE.id !== mE ? [EE] : "leaving" === EE.phase ? [] : [{
                ...EE,
                phase: "shown"
              }]))
            }(mE, EE.id)))
          }
        }, EE.id)))
      })
    }
    var yO = XE(7006),
      bO = XE(1991);

    function HO(EE) {
      if ("Tab" !== EE.key) return;
      const mE = Array.from(EE.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        XE = mE.indexOf(document.activeElement);
      var uE;
      if (EE.shiftKey && XE <= 0) EE.preventDefault(), null === (uE = mE.at(-1)) || void 0 === uE || uE.focus();
      else if (!EE.shiftKey && (-1 === XE || XE === mE.length - 1)) {
        var OE;
        EE.preventDefault(), null === (OE = mE[0]) || void 0 === OE || OE.focus()
      }
    }

    function hO() {
      const EE = (0, hE.useRef)(null);
      return (0, hE.useCallback)((mE => {
        var XE;
        mE ? (EE.current = document.activeElement, mE.focus()) : null === (XE = EE.current) || void 0 === XE || XE.focus()
      }), [])
    }

    function jO(EE) {
      let {
        percent: mE,
        label: XE,
        levelUpToken: uE,
        colour: OE
      } = EE;
      return (0, LO.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": XE,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": mE,
        "aria-valuetext": XE,
        children: [(0, LO.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${mE/100})`
          }
        }), null !== uE && void 0 !== uE && (0, LO.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": OE
          }
        }, uE)]
      })
    }

    function zO(EE) {
      let {
        mount: mE
      } = EE;
      return (0, LO.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: mE,
        hidden: !0,
        children: (0, LO.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, LO.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, LO.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function QO(EE, mE, XE, uE) {
      (0, hE.useLayoutEffect)((() => {
        const OE = EE.current;
        if (!XE || null === mE || void 0 === mE || !mE.local || !OE) return;
        const pE = Array.from(OE.querySelectorAll(".SkyblockMapNode")),
          lE = [...mE.points, ...mE.portals],
          UE = () => {
            const EE = OE.clientWidth,
              XE = OE.clientHeight,
              UE = pE.map(((OE, pE) => {
                const UE = lE[pE];
                return {
                  id: UE.id,
                  portal: pE >= mE.points.length,
                  x: UE.position[0] * EE / 100,
                  y: UE.position[1] * XE / 100,
                  width: OE.offsetWidth / uE,
                  height: OE.offsetHeight / uE
                }
              })),
              DE = new Map(lE.map(((EE, mE) => [EE.id, pE[mE]])));
            for (const mE of function(EE, mE, XE) {
                const uE = [],
                  OE = [...EE].sort(((EE, mE) => Number(mE.portal) - Number(EE.portal) || EE.id.localeCompare(mE.id)));
                for (const pE of OE) {
                  const EE = EE => Math.max(pE.width / 2, Math.min(mE - pE.width / 2, EE)),
                    OE = EE => Math.max(pE.height / 2, Math.min(XE - pE.height / 2, EE)),
                    lE = [EE(pE.x)],
                    UE = [OE(pE.y)];
                  for (const mE of uE) lE.push(EE(mE.x - (mE.width + pE.width) / 2 - 4), EE(mE.x + (mE.width + pE.width) / 2 + 4)), UE.push(OE(mE.y - (mE.height + pE.height) / 2 - 4), OE(mE.y + (mE.height + pE.height) / 2 + 4));
                  let DE = {
                      ...pE,
                      x: lE[0],
                      y: UE[0]
                    },
                    qE = 1 / 0,
                    CE = 1 / 0;
                  for (const mE of new Set(lE))
                    for (const EE of new Set(UE)) {
                      let XE = 0;
                      for (const lE of uE) XE += Math.max(0, (pE.width + lE.width) / 2 + 4 - Math.abs(mE - lE.x)) * Math.max(0, (pE.height + lE.height) / 2 + 4 - Math.abs(EE - lE.y));
                      const OE = (mE - pE.x) ** 2 + (EE - pE.y) ** 2;
                      (XE < qE || XE === qE && OE < CE) && (DE = {
                        ...pE,
                        x: mE,
                        y: EE
                      }, qE = XE, CE = OE)
                    }
                  uE.push(DE)
                }
                return uE
              }(UE, EE, XE)) {
              const EE = DE.get(mE.id);
              EE.style.left = `${mE.x}px`, EE.style.top = `${mE.y}px`
            }
          };
        UE();
        const DE = new ResizeObserver(UE);
        DE.observe(OE);
        for (const EE of pE) DE.observe(EE);
        return () => {
          DE.disconnect()
        }
      }), [EE, mE, XE, uE])
    }
    var SO = XE(64895),
      iO = XE(64882);

    function sO(EE) {
      var mE, XE, uE, OE;
      let {
        controller: pE,
        navigation: lE
      } = EE;
      const UE = (0, cO.f)(CE, pE.getSnapshot()),
        {
          t: DE
        } = (0, IO.F)(),
        qE = hO(),
        IE = UE.presentation,
        cE = (0, hE.useRef)(null),
        LE = (0, hE.useRef)(null),
        ME = Boolean(UE.open && (null === IE || void 0 === IE ? void 0 : IE.local) && IE.background),
        eE = (0, SO.e)(cE, ME, `${UE.open}|${UE.tab}|${null===IE||void 0===IE||null===(mE=IE.background)||void 0===mE?void 0:mE.geometryKey}`, null !== (XE = null === IE || void 0 === IE || null === (uE = IE.background) || void 0 === uE ? void 0 : uE.ratio) && void 0 !== XE ? XE : 2);
      if (QO(LE, IE, UE.open, eE.view.zoom), !IE || !UE.open) return null;
      const AE = IE.local ? IE.background : null,
        PE = {
          "--map-ratio": String(null !== (OE = null === AE || void 0 === AE ? void 0 : AE.ratio) && void 0 !== OE ? OE : 2),
          backgroundColor: null === AE || void 0 === AE ? void 0 : AE.colour
        },
        oE = {
          "--map-zoom": String(eE.view.zoom),
          transform: `translate(${100*eE.view.x}%, ${100*eE.view.y}%) scale(${eE.view.zoom})`
        };
      return (0, LO.jsx)(yO.b, {
        show: UE.open,
        close: pE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: qE,
          onKeyDown: HO,
          children: [(0, LO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, LO.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, LO.jsx)("h2", {
                id: "skyblockMapTitle",
                children: DE("skyblockGame:map")
              }), IE.minimap && (0, LO.jsx)("p", {
                children: IE.minimap.caption
              })]
            }), (0, LO.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((EE => (0, LO.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": EE === UE.tab ? "true" : void 0,
                className: OO()({
                  Selected: EE === UE.tab
                }),
                "aria-pressed": EE === UE.tab,
                onClick: () => {
                  pE.selectTab(EE)
                },
                children: DE("local" === EE ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, EE)))
            }), (0, LO.jsx)(bO.l, {
              padIgnore: !0,
              onClick: pE.dismiss
            })]
          }), (0, LO.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, LO.jsxs)("div", {
              ref: cE,
              className: OO()("SkyblockMapCanvas", {
                Local: IE.local,
                Overview: !IE.local,
                Zoomed: eE.view.zoom > 1
              }),
              style: PE,
              children: [(0, LO.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: ME ? oE : void 0,
                children: (0, LO.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: LE,
                  children: [AE && (0, LO.jsx)(TO, {
                    className: "SkyblockMapTerrain",
                    imageKey: AE.imageKey,
                    fallbackImageKey: AE.fallbackImageKey,
                    geometryKey: AE.geometryKey,
                    alt: AE.label
                  }), IE.local && (0, LO.jsx)(zO, {
                    mount: lE.display.mountMapSearchArea
                  }), !IE.local && (0, LO.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: IE.connections.map((EE => (0, LO.jsx)("line", {
                      className: OO()({
                        Explored: EE.explored
                      }),
                      x1: EE.start[0],
                      y1: EE.start[1],
                      x2: EE.end[0],
                      y2: EE.end[1]
                    }, EE.id)))
                  }), IE.points.map((EE => {
                    const mE = !IE.local && EE.thumbnail ? oO[EE.thumbnail] : void 0;
                    return (0, LO.jsxs)("div", {
                      className: OO()("SkyblockMapNode", {
                        Current: EE.current
                      }),
                      style: {
                        left: `${EE.position[0]}%`,
                        top: `${EE.position[1]}%`
                      },
                      children: [(0, LO.jsxs)(bO.f, {
                        className: OO()("SkyblockMapPin", {
                          Unknown: !EE.visited,
                          Current: EE.current
                        }),
                        disabled: UE.pending,
                        onClick: () => {
                          pE.travel(EE.travelKind, EE.travelId)
                        },
                        children: [mE && (0, LO.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: mE,
                          alt: ""
                        }), !mE && (0, LO.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, LO.jsx)(eO.d, {
                            icon: EE.icon
                          })
                        }), (0, LO.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: EE.name
                        })]
                      }), EE.current && (0, LO.jsx)("span", {
                        className: OO()("SkyblockMapHereBadge", {
                          Above: EE.position[1] > 50
                        }),
                        children: DE("skyblockGame:mapYouAreHere")
                      })]
                    }, EE.id)
                  })), IE.portals.map((EE => (0, LO.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${EE.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${EE.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, LO.jsxs)(bO.f, {
                      className: "SkyblockMapPin",
                      disabled: UE.pending,
                      onClick: () => {
                        pE.travel(EE.travelKind, EE.travelId)
                      },
                      children: [(0, LO.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: EE.colour
                        },
                        "aria-hidden": "true",
                        children: (0, LO.jsx)(eO.d, {
                          icon: EE.icon
                        })
                      }), (0, LO.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: EE.name
                      })]
                    })
                  }, EE.id))), IE.local && (0, LO.jsx)(AO, {
                    controller: lE
                  })]
                })
              }), ME && (0, LO.jsx)(iO.d, {
                zoom: eE,
                zoomInLabel: DE("skyblockGame:mapZoomIn"),
                zoomOutLabel: DE("skyblockGame:mapZoomOut")
              }), (0, LO.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: UE.feedback
              })]
            })
          }), (0, LO.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [IE.progress && (0, LO.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, LO.jsx)("span", {
                children: IE.progress
              }), (0, LO.jsx)(jO, {
                percent: IE.percent,
                label: IE.progress
              })]
            }), IE.noLandmarks && (0, LO.jsx)("span", {
              children: DE("skyblockGame:mapNoLandmarks")
            }), IE.canTravel && (0, LO.jsx)("span", {
              className: "SkyblockMapHint",
              children: DE("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function RO(EE) {
      let {
        view: mE,
        controller: XE,
        navigation: uE
      } = EE;
      const {
        t: OE
      } = (0, IO.F)(), {
        isTouchScreen: pE
      } = (0, pO.m)(["isTouchScreen"]);
      return (0, LO.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": OE("skyblockGame:mapLocal"),
        children: [pE && (0, LO.jsx)(bO.f, {
          className: "SkyblockMinimapOpen",
          onClick: XE.showLocal,
          children: OE("skyblockGame:map")
        }), (0, LO.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: mE.colour
          },
          children: [(0, LO.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: uE.display.mountTerrain,
            style: {
              width: mE.width,
              height: mE.height
            },
            children: [(0, LO.jsx)(TO, {
              imageKey: mE.imageKey,
              fallbackImageKey: mE.fallbackImageKey,
              geometryKey: mE.geometryKey,
              alt: mE.label
            }), (0, LO.jsx)(zO, {
              mount: uE.display.mountMinimapSearchArea
            }), mE.markers.map((EE => (0, LO.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${EE.position[0]}%`,
                top: `${EE.position[1]}%`,
                color: EE.colour
              },
              title: EE.name,
              children: (0, LO.jsx)(eO.d, {
                icon: EE.icon
              })
            }, EE.id)))]
          }), (0, LO.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: OE("skyblockGame:mapYouAreHere"),
            children: (0, LO.jsx)(eO.d, {
              icon: "player"
            })
          })]
        }), (0, LO.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: mE.caption
        })]
      })
    }

    function BO(EE) {
      let {
        controller: mE
      } = EE;
      return (0, LO.jsxs)("div", {
        className: "SkyblockCompass",
        ref: mE.display.mountCompass,
        children: [(0, LO.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, LO.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, LO.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function fO(EE) {
      let {
        controller: mE,
        surface: XE
      } = EE;
      const {
        t: uE
      } = (0, IO.F)(), OE = (0, cO.f)(Gm, mE.getSnapshot()), pE = hO();
      return OE.enabled ? (0, LO.jsxs)(LO.Fragment, {
        children: ["hud" === XE && (0, LO.jsx)(lO.g, {
          placement: "statBars",
          children: OE.hud && (0, LO.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": OE.hud.colour
            },
            children: [(0, LO.jsx)(jO, {
              percent: OE.hud.skill.percent,
              label: OE.hud.skill.xp,
              levelUpToken: OE.hud.levelUpToken,
              colour: OE.hud.colour
            }), (0, LO.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, LO.jsxs)("span", {
                children: [OE.hud.skill.label, " \xb7 ", OE.hud.skill.level]
              }), (0, LO.jsx)("span", {
                children: OE.hud.gain
              })]
            })]
          })
        }), "hud" === XE && (0, LO.jsx)(lO.g, {
          children: OE.hud && (0, LO.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, LO.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, LO.jsx)("strong", {
                children: OE.hud.skill.label
              }), (0, LO.jsx)("span", {
                children: OE.hud.gain
              })]
            }), (0, LO.jsx)(jO, {
              percent: OE.hud.skill.percent,
              label: OE.hud.skill.xp,
              levelUpToken: OE.hud.levelUpToken,
              colour: OE.hud.colour
            }), (0, LO.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, LO.jsx)("span", {
                children: OE.hud.skill.level
              }), (0, LO.jsx)("span", {
                children: OE.hud.skill.xp
              })]
            })]
          })
        }), "menu" === XE && (0, LO.jsx)(yO.b, {
          show: OE.open,
          close: mE.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, LO.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: pE,
            onKeyDown: HO,
            children: [(0, LO.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, LO.jsxs)("div", {
                children: [(0, LO.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: uE("skyblockGame:skills")
                }), (0, LO.jsx)("p", {
                  children: uE("skyblockGame:skillsIntro")
                })]
              }), (0, LO.jsx)(bO.l, {
                padIgnore: !0,
                onClick: mE.dismiss
              })]
            }), (0, LO.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, LO.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: OE.skills.map((EE => (0, LO.jsxs)(bO.f, {
                  className: OO()("SkyblockSkillCard", {
                    Selected: EE.selected
                  }),
                  ariaPressed: EE.selected,
                  onClick: () => {
                    mE.select(EE.id)
                  },
                  children: [(0, LO.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, LO.jsx)(DO.e, {
                      itemName: EE.icon,
                      amount: 0
                    })
                  }), (0, LO.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, LO.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, LO.jsx)("strong", {
                        children: EE.label
                      }), (0, LO.jsx)("span", {
                        children: EE.level
                      })]
                    }), (0, LO.jsx)(jO, {
                      percent: EE.percent,
                      label: `${EE.label}: ${EE.xp}`
                    }), (0, LO.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: EE.xp
                    })]
                  })]
                }, EE.id)))
              }), OE.detail && (0, LO.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, LO.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, LO.jsx)(DO.e, {
                    itemName: OE.detail.icon,
                    amount: 0
                  })
                }), (0, LO.jsx)("h3", {
                  children: OE.detail.label
                }), (0, LO.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: OE.detail.level
                }), (0, LO.jsx)("p", {
                  children: OE.detail.description
                }), (0, LO.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, LO.jsx)("strong", {
                    children: uE("skyblockGame:currentBenefit")
                  }), (0, LO.jsx)("span", {
                    children: OE.detail.benefit
                  })]
                }), (0, LO.jsx)(jO, {
                  percent: OE.detail.percent,
                  label: OE.detail.xp
                }), (0, LO.jsx)("p", {
                  children: OE.detail.xp
                }), (0, LO.jsx)("h4", {
                  children: uE("skyblockGame:earnXp")
                }), (0, LO.jsx)("ul", {
                  children: OE.detail.sources.map((EE => (0, LO.jsx)("li", {
                    children: EE
                  }, EE)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var KO = XE(1865),
      gO = XE(7900),
      WO = XE(452);

    function xO(EE) {
      let {
        item: mE
      } = EE;
      return (0, LO.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, LO.jsx)(DO.e, {
          itemName: mE,
          amount: 0
        })
      })
    }

    function NO(EE) {
      let {
        name: mE,
        percent: XE,
        progress: uE
      } = EE;
      return (0, LO.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, LO.jsx)(jO, {
          percent: XE,
          label: `${(0,WO.Sb)(mE)}: ${uE}`
        }), (0, LO.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: uE
        })]
      })
    }

    function FO(EE) {
      let {
        subquests: mE,
        showDescriptions: XE = !1
      } = EE;
      return (0, LO.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: mE.map((EE => {
          const mE = XE && "completed" === EE.status,
            uE = (0, LO.jsxs)("li", {
              className: OO()("SkyblockQuestStep", EE.status, {
                JustFinished: EE.justFinished,
                JustUnlocked: EE.justUnlocked
              }),
              tabIndex: mE ? 0 : void 0,
              children: [null !== EE.iconItem && (0, LO.jsx)(xO, {
                item: EE.iconItem
              }), null === EE.iconItem && (0, LO.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === EE.status ? "\u2713" : "skipped" === EE.status ? "\u2212" : "\u25cb"
              }), (0, LO.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, LO.jsx)("strong", {
                  children: (0, LO.jsx)(gO.c, {
                    text: EE.name
                  })
                }), XE && !mE && (0, LO.jsx)("span", {
                  children: (0, LO.jsx)(gO.c, {
                    text: EE.description
                  })
                }), null !== EE.barPercent && (0, LO.jsx)(NO, {
                  name: EE.name,
                  percent: EE.barPercent,
                  progress: EE.progress
                }), null === EE.barPercent && !mE && (0, LO.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: EE.statusLabel
                })]
              })]
            }, EE.id);
          return mE ? (0, LO.jsx)(KO.g, {
            delayShow: 200,
            tooltipInner: (0, LO.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, LO.jsx)("span", {
                children: (0, LO.jsx)(gO.c, {
                  text: EE.description
                })
              }), (0, LO.jsx)("strong", {
                children: EE.statusLabel
              })]
            }),
            children: uE
          }, EE.id) : uE
        }))
      })
    }

    function wO(EE) {
      let {
        quest: mE,
        select: XE
      } = EE;
      const {
        t: uE
      } = (0, IO.F)(), OE = mE.focusStep;
      return (0, LO.jsxs)(bO.f, {
        className: OO()("SkyblockQuestCard", {
          Selected: mE.selected,
          Tracked: mE.tracked
        }),
        onClick: () => {
          XE(mE.id)
        },
        children: [(0, LO.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, LO.jsx)("strong", {
            children: (0, LO.jsx)(gO.c, {
              text: mE.name
            })
          }), mE.tracked && (0, LO.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: uE("skyblockGame:currentQuest")
          })]
        }), OE && (0, LO.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== OE.iconItem && (0, LO.jsx)(xO, {
            item: OE.iconItem
          }), (0, LO.jsx)(NO, {
            name: OE.name,
            percent: OE.barPercent,
            progress: OE.progress
          })]
        }), (0, LO.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: mE.progress
        })]
      })
    }

    function GO(EE) {
      let {
        controller: mE,
        surface: XE
      } = EE;
      const uE = (0, cO.f)(km, mE.getSnapshot()),
        {
          t: OE
        } = (0, IO.F)(),
        pE = hO();
      return uE.enabled ? (0, LO.jsxs)(LO.Fragment, {
        children: ["hud" === XE && (0, LO.jsx)(LO.Fragment, {
          children: uE.tracked && (0, LO.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: Ym,
            children: (0, LO.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [uE.trackedStepPulse > 0 && (0, LO.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, uE.trackedStepPulse), (0, LO.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: OE("skyblockGame:currentQuest")
              }), (0, LO.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, LO.jsx)("strong", {
                  children: (0, LO.jsx)(gO.c, {
                    text: uE.tracked.name
                  })
                }), null !== uE.tracked.clock && (0, LO.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: uE.tracked.clock
                })]
              }), (0, LO.jsx)(FO, {
                subquests: uE.tracked.subquests
              })]
            })
          })
        }), "menu" === XE && (0, LO.jsx)(yO.b, {
          show: uE.open,
          close: mE.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, LO.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: pE,
            onKeyDown: HO,
            children: [(0, LO.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, LO.jsx)("div", {
                children: (0, LO.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: OE("skyblockGame:quests")
                })
              }), (0, LO.jsx)(bO.l, {
                padIgnore: !0,
                onClick: mE.dismiss
              })]
            }), (0, LO.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, LO.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, LO.jsx)("h3", {
                  children: OE("skyblockGame:current")
                }), 0 === uE.active.length && (0, LO.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: OE("skyblockGame:noActiveQuests")
                }), uE.active.map((EE => (0, LO.jsx)(wO, {
                  quest: EE,
                  select: mE.select
                }, EE.id))), (0, LO.jsx)("h3", {
                  children: (0, LO.jsxs)("button", {
                    type: "button",
                    className: OO()("SkyblockQuestSectionToggle", {
                      Expanded: uE.completedExpanded
                    }),
                    "aria-expanded": uE.completedExpanded,
                    onClick: mE.toggleCompleted,
                    children: [(0, LO.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), OE("skyblockGame:completed"), (0, LO.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: uE.completed.length
                    })]
                  })
                }), uE.completedExpanded && 0 === uE.completed.length && (0, LO.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: OE("skyblockGame:noCompletedQuests")
                }), uE.completedExpanded && uE.completed.map((EE => (0, LO.jsx)(wO, {
                  quest: EE,
                  select: mE.select
                }, EE.id)))]
              }), uE.detail && (0, LO.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [uE.detail.completed && (0, LO.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: OE("skyblockGame:completedQuest")
                }), (0, LO.jsx)("h3", {
                  children: (0, LO.jsx)(gO.c, {
                    text: uE.detail.name
                  })
                }), (0, LO.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, LO.jsx)(gO.c, {
                    text: uE.detail.description
                  })
                }), (0, LO.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [uE.detail.progress, null !== uE.detail.clock && (0, LO.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: uE.detail.clock
                  })]
                }), (0, LO.jsx)(FO, {
                  subquests: uE.detail.subquests,
                  showDescriptions: !0
                }), uE.detail.tracked && (0, LO.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: uE.detail.trackLabel
                }), !uE.detail.completed && !uE.detail.tracked && (0, LO.jsx)(bO.o, {
                  onClick: mE.trackSelected,
                  disabled: !uE.detail.canTrack,
                  children: uE.detail.trackLabel
                }), uE.detail.canViewDialogue && (0, LO.jsx)(bO.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: mE.viewDialogue,
                  children: OE("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var vO = XE(1897),
      nO = XE(4518);

    function VO(EE, mE, XE, uE, OE) {
      const pE = EE => "linear" === OE ? EE : {
          Ep: OE,
          point: EE
        },
        lE = {};
      for (const [UE, DE] of uE)
        for (const [mE, XE] of Object.entries(EE(UE, DE, pE))) lE[mE] ??= {
          timeline: []
        }, lE[mE].timeline.push(XE);
      return {
        rO: mE,
        loop: XE,
        dO: lE
      }
    }
    const YO = .547,
      kO = .022,
      rO = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      ZO = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function dO(EE, mE, XE) {
      const {
        drop: uE = 0,
        shift: OE = 0,
        torso: pE = 0,
        nod: lE = 0,
        tilt: UE = 0,
        legs: DE = [0, 0],
        arms: qE = 0,
        spread: CE = 0
      } = mE, IE = YO * Math.cos(pE) - kO * Math.sin(pE), cE = YO * Math.sin(pE) + kO * Math.cos(pE), LE = XE([0, -uE, OE]);
      return {
        LowerBody: {
          timeFraction: EE,
          position: LE,
          rotation: XE([0, 0, 0])
        },
        UpperBody: {
          timeFraction: EE,
          position: LE,
          rotation: XE([pE, 0, UE])
        },
        HeadMesh: {
          timeFraction: EE,
          position: XE([0, IE - YO - uE, cE - kO + OE]),
          rotation: XE([pE + lE, 0, UE])
        },
        LegLeftMesh: {
          timeFraction: EE,
          rotation: XE([DE[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: EE,
          rotation: XE([DE[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: EE,
          rotation: XE([qE, 0, CE])
        },
        ArmRightMesh: {
          timeFraction: EE,
          rotation: XE([qE, 0, -CE])
        }
      }
    }

    function aO(EE, mE, XE) {
      return VO(dO, EE, mE, XE, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function tO(EE) {
      return "number" === typeof EE ? [EE, EE] : EE
    }

    function Ep(EE, mE, XE) {
      const {
        rise: uE = 0,
        shift: OE = 0,
        torso: pE = 0,
        twist: lE = 0,
        tilt: UE = 0,
        nod: DE = 0,
        cock: qE = 0,
        arms: CE = 0,
        spread: IE = 0
      } = mE, [cE, LE] = tO(CE), [ME, eE] = tO(IE);
      return {
        TorsoNode: {
          timeFraction: EE,
          position: XE([0, uE, OE]),
          rotation: XE([pE, lE, UE])
        },
        HeadMesh: {
          timeFraction: EE,
          rotation: XE([DE, 0, qE])
        },
        ArmLeftMesh: {
          timeFraction: EE,
          rotation: XE([cE, 0, ME])
        },
        ArmRightMesh: {
          timeFraction: EE,
          rotation: XE([LE, 0, -eE])
        }
      }
    }
    const mp = [1.0625, -1, 0];

    function Xp(EE) {
      return "number" === typeof EE ? [EE, EE] : EE
    }

    function Op(EE, mE, XE) {
      const {
        drop: uE = 0,
        shift: OE = 0,
        torso: pE = 0,
        tilt: lE = 0,
        nod: UE = 0,
        cock: DE = 0,
        legs: qE = [0, 0],
        arms: CE = 0,
        spread: IE = 0
      } = mE, [cE, LE] = Xp(CE), [ME, eE] = Xp(IE), AE = -pE, PE = -lE, [oE, JE, TE] = function(EE, mE) {
        const [XE, uE, OE] = [-mp[0], mp[1], -mp[2]], pE = XE * Math.cos(mE) - uE * Math.sin(mE), lE = XE * Math.sin(mE) + uE * Math.cos(mE);
        return [pE - XE, -(lE * Math.cos(EE) - OE * Math.sin(EE) - uE), lE * Math.sin(EE) + OE * Math.cos(EE) - OE]
      }(AE, PE), yE = XE([0, -uE, OE]);
      return {
        TorsoNode: {
          timeFraction: EE,
          position: XE([oE, JE - uE, TE + OE]),
          rotation: XE([AE, 0, PE])
        },
        HeadMesh: {
          timeFraction: EE,
          rotation: XE([-UE, 0, -DE])
        },
        ArmLeftMesh: {
          timeFraction: EE,
          rotation: XE([-cE, 0, -ME])
        },
        ArmRightMesh: {
          timeFraction: EE,
          rotation: XE([-LE, 0, eE])
        },
        LegLeftMesh: {
          timeFraction: EE,
          position: yE,
          rotation: XE([-qE[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: EE,
          position: yE,
          rotation: XE([-qE[1], 0, 0])
        }
      }
    }
    var pp = XE(41651),
      lp = XE(64623),
      Up = XE(41649);

    function Dp(EE, mE, XE) {
      var uE, OE;
      const pE = function() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return EE + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - EE) * XE
        },
        [lE, UE] = null !== (uE = EE.legs) && void 0 !== uE ? uE : [0, 0],
        [DE, qE] = null !== (OE = mE.legs) && void 0 !== OE ? OE : [0, 0];
      return {
        drop: pE(EE.drop, mE.drop),
        shift: pE(EE.shift, mE.shift),
        torso: pE(EE.torso, mE.torso),
        nod: pE(EE.nod, mE.nod),
        tilt: pE(EE.tilt, mE.tilt),
        legs: [pE(lE, DE), pE(UE, qE)],
        arms: pE(EE.arms, mE.arms),
        spread: pE(EE.spread, mE.spread)
      }
    }
    const qp = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Cp = aO(4400, !0, [
        [0, qp],
        [.16, {
          ...qp,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, qp],
        [.44, {
          ...qp,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Dp(qp, rO, .7)],
        [.66, Dp(qp, rO, .78)],
        [.74, Dp(qp, ZO, .65)],
        [.86, {
          ...qp,
          drop: .14
        }],
        [1, qp]
      ], "catmull-rom-spline"),
      Ip = {
        ...qp,
        drop: .14,
        torso: .3,
        spread: .4
      },
      cp = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Lp = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Mp = {
        caveGolem: Cp,
        magmaGolem: aO(3600, !0, [
          [0, Ip],
          [.12, {
            ...Ip,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...Ip,
            tilt: -.08
          }],
          [.4, {
            ...Ip,
            tilt: .06,
            drop: .11
          }],
          [.52, Dp(Ip, rO, .9)],
          [.62, Dp(Ip, ZO, .8)],
          [.7, Dp(Ip, ZO, .45)],
          [.78, Dp(Ip, ZO, .85)],
          [.9, {
            ...Ip,
            drop: .17
          }],
          [1, Ip]
        ], "catmull-rom-spline"),
        frostWraith: function(EE, mE, XE) {
          return VO(Ep, EE, mE, XE, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, cp],
          [.14, {
            ...cp,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...cp,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...cp,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...cp,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...cp,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...cp,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...cp,
            rise: .16,
            tilt: -.04
          }],
          [1, cp]
        ], "catmull-rom-spline"),
        tikiTerror: function(EE, mE, XE) {
          return VO(Op, EE, mE, XE, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Lp],
          [.16, {
            ...Lp,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Lp],
          [.44, {
            ...Lp,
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
            ...Lp,
            drop: .1
          }],
          [1, Lp]
        ], "catmull-rom-spline")
      },
      ep = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Ap = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Pp = Object.fromEntries(Object.entries(Mp).map((EE => {
        let [mE, XE] = EE;
        return [mE, (0, Up.d)((0, pp.b)(XE), mE)]
      })));

    function op(EE) {
      const mE = function(EE) {
        var mE;
        const XE = (0, lp.b)(EE).poseRig;
        return null !== (mE = Ap[EE]) && void 0 !== mE ? mE : void 0 === XE ? null : ep[XE]
      }(EE);
      return null === mE ? null : Pp[mE]
    }

    function Jp(EE) {
      return {
        "--difficulty-colour": EE
      }
    }
    const Tp = (0, hE.lazy)((() => (0, nO.b)(XE.e(285).then((() => XE(67070))), (EE => EE.MobPreview))));

    function yp(EE) {
      var mE, XE, uE;
      let {
        picker: OE,
        controller: pE
      } = EE;
      const {
        t: lE
      } = (0, IO.F)(), UE = hO(), {
        page: DE
      } = OE;
      return (0, LO.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: UE,
        onKeyDown: EE => {
          "ArrowLeft" === EE.key ? (EE.preventDefault(), EE.stopPropagation(), pE.previous()) : "ArrowRight" === EE.key ? (EE.preventDefault(), EE.stopPropagation(), pE.next()) : HO(EE)
        },
        style: Jp(DE.colour),
        children: [(0, LO.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, LO.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: OE.dungeonName
          }), (0, LO.jsx)(bO.l, {
            padIgnore: !0,
            onClick: pE.dismiss
          })]
        }), (0, LO.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, LO.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, LO.jsx)(bO.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !OE.canPrevious,
              onClick: pE.previous,
              children: (0, LO.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, LO.jsx)(vO.d, {
                  name: "angle-up"
                })
              })
            }), (0, LO.jsxs)("div", {
              className: OO()("SkyblockBossPickerBoss", {
                Locked: !DE.unlocked
              }),
              children: [null !== DE.bossMobType && (0, LO.jsx)(hE.Suspense, {
                fallback: (0, LO.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, LO.jsx)(Tp, {
                  className: "SkyblockBossPickerModel",
                  mobType: DE.bossMobType,
                  variation: DE.bossMobVariation,
                  animation: null !== (mE = op(DE.bossMobType)) && void 0 !== mE ? mE : void 0
                })
              }), null === DE.bossMobType && (0, LO.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, LO.jsx)(bO.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !OE.canNext,
              onClick: pE.next,
              children: (0, LO.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, LO.jsx)(vO.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, LO.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, LO.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [DE.beaten && (0, LO.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), DE.label]
            }), (0, LO.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (XE = DE.bossName) && void 0 !== XE ? XE : "???"
            }), (0, LO.jsxs)("span", {
              className: OO()("SkyblockBossPickerRecord", {
                Locked: null !== DE.lockedHint
              }),
              children: [null !== DE.lockedHintHighlight && (0, LO.jsxs)(LO.Fragment, {
                children: [DE.lockedHintHighlight.before, (0, LO.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Jp(DE.lockedHintHighlight.colour),
                  children: [null !== DE.lockedHintHighlight.icon && (0, LO.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, LO.jsx)(DO.e, {
                      itemName: DE.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), DE.lockedHintHighlight.name]
                }), DE.lockedHintHighlight.after]
              }), null === DE.lockedHintHighlight && (null !== (uE = DE.lockedHint) && void 0 !== uE ? uE : DE.summary)]
            })]
          }), (0, LO.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: OE.pages.map((EE => (0, LO.jsx)("span", {
              className: OO()("SkyblockBossPickerDot", {
                Current: EE.current,
                Locked: !EE.unlocked
              }),
              style: Jp(EE.colour)
            }, EE.difficulty)))
          }), (0, LO.jsx)(bO.r, {
            className: "SkyblockBossPickerFight",
            disabled: !DE.unlocked,
            onClick: pE.enter,
            children: lE("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function bp(EE) {
      let {
        dungeon: mE,
        select: XE
      } = EE;
      return (0, LO.jsxs)(bO.f, {
        className: OO()("SkyblockDungeonCard", {
          Selected: mE.selected
        }),
        onClick: () => {
          XE(mE.id)
        },
        children: [(0, LO.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, LO.jsx)("strong", {
            children: mE.name
          }), (0, LO.jsx)("span", {
            children: mE.beatenSummary
          })]
        }), (0, LO.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: mE.difficulties.map((EE => (0, LO.jsxs)("span", {
            className: OO()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: EE.beaten
            }),
            style: Jp(EE.colour),
            title: EE.summary,
            children: [EE.beaten && (0, LO.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), EE.label]
          }, EE.difficulty)))
        })]
      })
    }

    function Hp(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(am, mE.getSnapshot()),
        {
          t: uE
        } = (0, IO.F)(),
        OE = hO();
      return XE.enabled ? (0, LO.jsxs)(yO.b, {
        show: XE.open,
        close: mE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [XE.picker && (0, LO.jsx)(yp, {
          picker: XE.picker,
          controller: mE
        }), !XE.picker && (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: OE,
          onKeyDown: HO,
          children: [(0, LO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: uE("skyblockGame:dungeons")
              }), (0, LO.jsx)("p", {
                children: uE("skyblockGame:dungeonsIntro")
              })]
            }), (0, LO.jsx)(bO.l, {
              padIgnore: !0,
              onClick: mE.dismiss
            })]
          }), (0, LO.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, LO.jsx)("div", {
              className: "SkyblockDungeonList",
              children: XE.dungeons.map((EE => (0, LO.jsx)(bp, {
                dungeon: EE,
                select: mE.select
              }, EE.id)))
            }), XE.detail && (0, LO.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, LO.jsx)("h3", {
                children: XE.detail.name
              }), (0, LO.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: XE.detail.difficulties.map((EE => (0, LO.jsxs)("li", {
                  className: OO()("SkyblockDungeonRecord", {
                    Beaten: EE.beaten
                  }),
                  children: [(0, LO.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Jp(EE.colour),
                    children: [EE.beaten && (0, LO.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), EE.label]
                  }), (0, LO.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: EE.summary
                  })]
                }, EE.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function hp(EE) {
      let {
        collection: mE,
        select: XE
      } = EE;
      return (0, LO.jsxs)(bO.f, {
        className: OO()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: mE.selected,
          Locked: mE.locked
        }),
        ariaPressed: mE.selected,
        onClick: () => {
          XE(mE.id)
        },
        children: [(0, LO.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, LO.jsx)(DO.e, {
            itemName: mE.icon,
            amount: 0
          })
        }), (0, LO.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, LO.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, LO.jsx)("strong", {
              children: mE.name
            }), (0, LO.jsx)("span", {
              children: mE.tier
            })]
          }), (0, LO.jsx)(jO, {
            percent: mE.percent,
            label: `${mE.name}: ${mE.progress}`
          }), (0, LO.jsx)("span", {
            className: "SkyblockSkillXp",
            children: mE.progress
          })]
        })]
      })
    }

    function jp(EE) {
      let {
        collection: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)();
      return (0, LO.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, LO.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, LO.jsx)(DO.e, {
            itemName: mE.icon,
            amount: 0
          })
        }), (0, LO.jsx)("h3", {
          children: mE.name
        }), (0, LO.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: mE.tier
        }), (0, LO.jsx)("p", {
          children: mE.locked ? XE("skyblockGame:collectionLocked") : mE.count
        }), null !== mE.nextReward && (0, LO.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, LO.jsx)("strong", {
            children: XE("skyblockGame:collectionNextReward")
          }), (0, LO.jsx)("span", {
            children: mE.nextReward
          })]
        }), (0, LO.jsx)(jO, {
          percent: mE.percent,
          label: mE.progress
        }), (0, LO.jsx)("p", {
          children: mE.progress
        })]
      })
    }

    function zp(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(JX, mE.getSnapshot()),
        {
          t: uE
        } = (0, IO.F)(),
        OE = hO();
      return XE.enabled ? (0, LO.jsx)(yO.b, {
        show: XE.open,
        close: mE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: OE,
          onKeyDown: HO,
          children: [(0, LO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: uE("skyblockGame:collections")
              }), (0, LO.jsxs)("p", {
                children: [uE("skyblockGame:collectionsIntro"), " ", XE.tiersUnlocked]
              })]
            }), (0, LO.jsx)(bO.l, {
              padIgnore: !0,
              onClick: mE.dismiss
            })]
          }), (0, LO.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: XE.categories.map((EE => (0, LO.jsxs)(bO.f, {
              className: OO()("SkyblockCollectionCategory", {
                Selected: EE.selected
              }),
              ariaPressed: EE.selected,
              padTabSelected: EE.selected,
              onClick: () => {
                mE.selectCategory(EE.id)
              },
              children: [(0, LO.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, LO.jsx)(DO.e, {
                  itemName: EE.icon,
                  amount: 0
                })
              }), (0, LO.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, LO.jsx)("strong", {
                  children: EE.label
                }), (0, LO.jsx)("span", {
                  children: EE.tiers
                })]
              })]
            }, EE.id)))
          }), (0, LO.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, LO.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: XE.collections.map((EE => (0, LO.jsx)(hp, {
                collection: EE,
                select: mE.select
              }, EE.id)))
            }), XE.detail && (0, LO.jsx)(jp, {
              collection: XE.detail
            })]
          })]
        })
      }) : null
    }
    const Qp = ["completed", "active", "available", "locked"],
      Sp = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function ip(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(RX, mE.getSnapshot()),
        {
          t: uE
        } = (0, IO.F)(),
        OE = hO();
      return XE.enabled ? (0, LO.jsx)(yO.b, {
        show: XE.open,
        close: mE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: OE,
          onKeyDown: HO,
          children: [(0, LO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: uE("skyblockDevQuests:title")
              }), (0, LO.jsx)("p", {
                children: uE("skyblockDevQuests:intro")
              })]
            }), (0, LO.jsx)(bO.l, {
              onClick: mE.dismiss
            })]
          }), (0, LO.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Qp.map((EE => (0, LO.jsx)("span", {
              className: OO()("SkyblockQuestGraphLegendState", EE),
              children: uE(`skyblockDevQuests:state_${EE}`)
            }, EE))), Sp.map((EE => (0, LO.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, LO.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, LO.jsx)("line", {
                  className: OO()("SkyblockQuestGraphEdge", EE),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), uE(`skyblockDevQuests:edge_${EE}`)]
            }, EE)))]
          }), (0, LO.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, LO.jsxs)("div", {
              className: OO()("SkyblockQuestGraphCanvas", {
                Planning: XE.planning
              }),
              style: {
                width: XE.width,
                height: XE.height
              },
              children: [(0, LO.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: XE.width,
                height: XE.height,
                "aria-hidden": "true",
                children: [(0, LO.jsx)("defs", {
                  children: (0, LO.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, LO.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), XE.edges.map((EE => (0, LO.jsx)("path", {
                  className: OO()("SkyblockQuestGraphEdge", EE.kind, {
                    InPlan: EE.inPlan
                  }),
                  d: EE.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, EE.key)))]
              }), XE.nodes.map((EE => (0, LO.jsxs)("button", {
                type: "button",
                className: OO()("SkyblockQuestGraphNode", EE.state, {
                  InPlan: EE.inPlan,
                  Hovered: EE.hovered
                }),
                style: {
                  left: EE.left,
                  top: EE.top,
                  width: 190,
                  height: 52
                },
                title: EE.id,
                onMouseEnter: () => {
                  mE.hover(EE.id)
                },
                onMouseLeave: () => {
                  mE.hover(null)
                },
                onFocus: () => {
                  mE.hover(EE.id)
                },
                onBlur: () => {
                  mE.hover(null)
                },
                onClick: () => {
                  mE.jump(EE.id)
                },
                children: [(0, LO.jsx)("strong", {
                  children: EE.name
                }), (0, LO.jsx)("span", {
                  children: EE.detail
                })]
              }, EE.id)))]
            })
          })]
        })
      }) : null
    }
    const sp = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      Rp = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${VX}ms`,
        "--forge-duration": "2150ms"
      },
      Bp = Array.from({
        length: 18
      }, ((EE, mE) => ({
        "--ember-left": `${(4+92*(.618034*mE%1)).toFixed(1)}%`,
        "--ember-size": 3 + mE % 3 * 2 + "px",
        "--ember-drift": 14 * (mE % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*mE%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*mE%8).toFixed(2)}s`
      })));

    function fp(EE) {
      if (EE.style.removeProperty("--part-size"), null === EE.parentElement || "wrap" === getComputedStyle(EE.parentElement).flexWrap) return;
      const mE = [...EE.children],
        XE = getComputedStyle(EE),
        uE = parseFloat(XE.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        OE = (EE.clientHeight - parseFloat(XE.rowGap) * (mE.length - 1)) / mE.length,
        pE = mE.map((EE => {
          const mE = getComputedStyle(EE),
            XE = EE.querySelector("h3"),
            pE = EE.querySelector(".SkyblockForgeParts");
          if (null === XE || null === pE) return uE;
          const lE = OE - parseFloat(mE.paddingTop) - parseFloat(mE.paddingBottom) - XE.offsetHeight - parseFloat(getComputedStyle(XE).marginBottom),
            UE = parseFloat(getComputedStyle(pE).columnGap),
            DE = pE.children.length;
          let qE = 0;
          for (let uE = 1; uE <= DE; uE++) {
            const EE = Math.ceil(DE / uE);
            qE = Math.max(qE, Math.min((pE.clientWidth - UE * (uE - 1)) / uE, (lE - UE * (EE - 1)) / EE))
          }
          return qE
        }));
      EE.style.setProperty("--part-size", `${Math.floor(Math.max(uE,Math.min(...pE)))}px`)
    }

    function Kp(EE) {
      var mE, XE, uE, OE, pE;
      let {
        controller: lE
      } = EE;
      const UE = (0, cO.f)(tX, lE.getSnapshot()),
        {
          t: DE
        } = (0, IO.F)(),
        qE = hO(),
        CE = function() {
          const EE = (0, hE.useRef)(null),
            mE = (0, hE.useRef)(null);
          return (0, hE.useLayoutEffect)((() => {
            null !== EE.current && fp(EE.current)
          })), (0, hE.useCallback)((XE => {
            var uE;
            null === (uE = mE.current) || void 0 === uE || uE.disconnect(), mE.current = null, EE.current = XE, null !== XE && (mE.current = new ResizeObserver((() => {
              fp(XE)
            })), mE.current.observe(XE))
          }), [])
        }(),
        IE = function(EE) {
          const mE = (0, hE.useRef)(null);
          return (0, hE.useLayoutEffect)((() => {
            const EE = mE.current;
            if (null !== EE) {
              EE.style.removeProperty("font-size");
              for (let mE = 1.7; mE > 1.1 && EE.scrollWidth > EE.clientWidth; mE -= .1) EE.style.fontSize = mE - .1 + "rem"
            }
          }), [EE]), (0, hE.useCallback)((EE => {
            mE.current = EE
          }), [])
        }(null === (mE = UE.preview) || void 0 === mE ? void 0 : mE.name),
        LE = (0, hE.useRef)(null),
        ME = (0, hE.useRef)({}),
        eE = UE.forging,
        AE = null !== (XE = null === eE || void 0 === eE ? void 0 : eE.preview.tier) && void 0 !== XE ? XE : 0,
        PE = null !== (uE = null === eE || void 0 === eE ? void 0 : eE.preview.named) && void 0 !== uE && uE,
        oE = (0, hE.useMemo)((() => {
          return null === eE ? null : {
            flames: (EE = AE, mE = PE, Array.from({
              length: 26 + 6 * EE + (mE ? 20 : 0)
            }, ((EE, mE) => {
              const XE = mE < 6,
                uE = Math.random() * Math.PI * 2,
                OE = XE ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                pE = Math.cos(uE) * OE,
                lE = Math.sin(uE) * OE - 2 - 3 * Math.random(),
                UE = Math.random(),
                [DE, qE, CE] = XE ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : UE < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : UE < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [UE < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": DE,
                "--x0": `${(.15*pE).toFixed(2)}rem`,
                "--y0": `${(.15*lE).toFixed(2)}rem`,
                "--x": `${pE.toFixed(2)}rem`,
                "--y": `${lE.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${qE.toFixed(2)}rem`,
                "--duration": `${Math.round(CE)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: rX(AE, PE)
          };
          var EE, mE
        }), [null === eE || void 0 === eE ? void 0 : eE.id]);
      if (!UE.enabled) return null;
      const JE = UE.preview,
        TE = UE.arriving,
        yE = null !== TE && !TE.sameSword,
        bE = null !== JE && (0, LO.jsx)(DO.e, {
          itemName: JE.baseSword,
          amount: 0,
          enchantmentTier: JE.enchantmentTier
        });
      return (0, LO.jsx)(yO.b, {
        show: UE.open,
        close: lE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: qE,
          onKeyDown: HO,
          children: [(0, LO.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Bp.map(((EE, mE) => (0, LO.jsx)("span", {
              style: EE
            }, mE)))
          }), (0, LO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: DE("skyblockGame:forgeTitle")
              }), (0, LO.jsx)("p", {
                children: DE("skyblockGame:forgeIntro")
              })]
            }), (0, LO.jsx)(bO.l, {
              onClick: lE.dismiss
            })]
          }), (0, LO.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, LO.jsx)("div", {
              ref: CE,
              className: OO()("SkyblockForgeSlots", {
                Locked: null !== eE
              }),
              children: UE.slots.map((EE => (0, LO.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, LO.jsx)("h3", {
                  children: EE.label
                }), (0, LO.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: EE.parts.map((mE => (0, LO.jsx)("button", {
                    type: "button",
                    className: OO()("SkyblockForgePart", {
                      Selected: mE.selected,
                      Missing: mE.placeholder
                    }),
                    disabled: mE.placeholder,
                    title: mE.placeholder ? DE("skyblockGame:forgePickParts") : mE.itemName,
                    "aria-pressed": mE.selected,
                    onClick: () => {
                      lE.select(EE.kind, mE.material)
                    },
                    children: (0, LO.jsx)(DO.e, {
                      itemName: mE.itemName,
                      amount: mE.owned
                    })
                  }, mE.material)))
                })]
              }, EE.kind)))
            }), (0, LO.jsxs)("div", {
              className: OO()("SkyblockForgeAnvil", {
                Named: null === JE || void 0 === JE ? void 0 : JE.named
              }),
              style: {
                "--tier": null === JE ? "transparent" : cE.Y[JE.enchantmentTier]
              },
              children: [(0, LO.jsxs)("div", {
                className: OO()("SkyblockForgeAltar", {
                  Forging: null !== eE
                }),
                style: null === eE ? void 0 : Rp,
                children: [(0, LO.jsxs)("div", {
                  className: OO()("SkyblockForgeMount", {
                    Arrive: null !== TE
                  }),
                  children: [null === JE && (0, LO.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, LO.jsx)(DO.e, {
                      itemName: UE.unformedSword,
                      amount: 0
                    })
                  }), null !== JE && (0, LO.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== JE && null === eE && (0, LO.jsx)("div", {
                    ref: LE,
                    className: "SkyblockForgeFloat",
                    children: (0, LO.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: bE
                    })
                  }), null !== JE && (0, LO.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: kX.map(((EE, mE) => (0, LO.jsx)("span", {
                      className: OO()({
                        Rune: "" !== EE.rune
                      }),
                      style: EE.style,
                      children: EE.rune
                    }, mE)))
                  }), null !== eE && null !== oE && (0, LO.jsxs)(LO.Fragment, {
                    children: [(0, LO.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, LO.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: oE.flames.map(((EE, mE) => (0, LO.jsx)("span", {
                        style: EE
                      }, mE)))
                    }), (0, LO.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: ME.current,
                      children: (0, LO.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: bE
                      })
                    }), (0, LO.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, LO.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (AE >= 4 || PE) && (0, LO.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, LO.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: oE.sparks.map(((EE, mE) => (0, LO.jsx)("span", {
                        style: EE
                      }, mE)))
                    }), (0, LO.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, LO.jsx)("p", {
                  className: OO()("SkyblockForgeStatus", null === (OE = UE.status) || void 0 === OE ? void 0 : OE.tone),
                  children: null === (pE = UE.status) || void 0 === pE ? void 0 : pE.text
                })]
              }), null === JE && (0, LO.jsx)("p", {
                className: OO()("SkyblockForgeName Waiting", {
                  ArriveText: yE
                }),
                children: DE(UE.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== JE && (0, LO.jsx)("h3", {
                ref: IE,
                className: OO()("SkyblockForgeName", {
                  ArriveText: yE
                }),
                title: JE.name,
                children: JE.name
              }), (null === JE || void 0 === JE ? void 0 : JE.named) && (0, LO.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: DE("skyblockGame:forgeSecret")
              }), (0, LO.jsxs)(bO.r, {
                className: "SkyblockForgeButton",
                disabled: !UE.canForge,
                title: null === JE ? void 0 : DE("skyblockGame:forgeCoalOwned", {
                  owned: String(UE.coalOwned)
                }),
                onClick: () => {
                  ME.current = function(EE) {
                    const mE = null === EE ? "none" : getComputedStyle(EE).transform,
                      XE = new DOMMatrixReadOnly("none" === mE ? void 0 : mE);
                    return {
                      "--settle-y": `${XE.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(XE.b,XE.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(LE.current), aX(), lE.forge(!(0, Bm.c)())
                },
                children: [DE("skyblockGame:forgeButton"), null !== JE && (0, LO.jsxs)("span", {
                  className: OO()("SkyblockForgeCost", {
                    Short: JE.coalShort
                  }),
                  children: [(0, LO.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, LO.jsx)(DO.e, {
                      itemName: WX.d,
                      amount: 0
                    })
                  }), JE.coalCost]
                })]
              })]
            }), (0, LO.jsxs)("div", {
              className: OO()("SkyblockForgeDetails", {
                Named: null === JE || void 0 === JE ? void 0 : JE.named
              }),
              children: [(0, LO.jsx)("p", {
                className: OO()("SkyblockForgeLore", {
                  ArriveText: yE
                }),
                title: null === JE || void 0 === JE ? void 0 : JE.lore,
                children: null === JE || void 0 === JE ? void 0 : JE.lore
              }), (0, LO.jsxs)("dl", {
                className: OO()("SkyblockForgeStats", {
                  ArriveText: yE
                }),
                children: [null === JE && sp.map((EE => (0, LO.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, LO.jsx)("dt", {
                    children: DE(EE)
                  }), (0, LO.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, EE))), null === JE || void 0 === JE ? void 0 : JE.stats.map((EE => (0, LO.jsxs)("div", {
                  className: OO()("SkyblockForgeStat", {
                    Better: EE.better
                  }),
                  children: [(0, LO.jsx)("dt", {
                    children: EE.label
                  }), (0, LO.jsx)("dd", {
                    children: EE.value
                  })]
                }, EE.label)))]
              }), (0, LO.jsx)("ul", {
                className: OO()("SkyblockForgeEffects", {
                  ArriveText: yE
                }),
                children: null === JE || void 0 === JE ? void 0 : JE.effects.map((EE => (0, LO.jsx)("li", {
                  children: EE
                }, EE)))
              })]
            })]
          })]
        })
      })
    }
    var gp = XE(64943);

    function Wp(EE) {
      let {
        itemName: mE,
        amount: XE,
        owned: uE
      } = EE;
      return (0, LO.jsxs)("span", {
        className: OO()("SmugglerPackPrice", {
          Short: XE > uE
        }),
        children: [(0, LO.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, LO.jsx)(DO.e, {
            itemName: mE,
            amount: 0
          })
        }), (0, LO.jsx)("span", {
          children: (0, CO.e)(XE)
        })]
      })
    }

    function xp(EE, mE) {
      return mE.justBought ? EE.justBought : mE.soldOut ? EE.soldOut : EE.buy
    }

    function Np(EE) {
      let {
        keys: mE,
        deal: XE,
        pending: uE,
        boughtCount: OE,
        onBuy: pE
      } = EE;
      const {
        t: lE
      } = (0, IO.F)(), UE = function(EE) {
        return EE.prices.every((EE => {
          let {
            amount: mE,
            owned: XE
          } = EE;
          return mE <= XE
        }))
      }(XE);
      return (0, LO.jsxs)("div", {
        className: OO()("SmugglerPackPocket", {
          Bought: XE.justBought,
          Unaffordable: !UE,
          SoldOut: XE.soldOut && !XE.justBought
        }),
        children: [(0, LO.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, LO.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, LO.jsx)(DO.e, {
            itemName: XE.itemName,
            amount: 0,
            enchantmentTier: XE.enchantmentTier
          }), XE.amount > 1 && (0, LO.jsx)("span", {
            className: "SmugglerPackAmount",
            children: lE(mE.amount, {
              amount: XE.amount
            })
          })]
        }), (0, LO.jsx)("h3", {
          children: XE.displayName
        }), (0, LO.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, LO.jsx)("div", {
            className: "SmugglerPackPrices",
            children: XE.prices.map((EE => (0, LO.jsx)(Wp, {
              ...EE
            }, EE.itemName)))
          }), (0, LO.jsx)(bO.f, {
            className: "SmugglerPackBuy",
            disabled: XE.soldOut || !UE || uE,
            onClick: () => {
              pE(XE.slot)
            },
            children: lE(xp(mE, XE))
          })]
        })]
      }, XE.justBought ? OE : 0)
    }

    function Fp(EE) {
      let {
        keys: mE,
        open: XE,
        onDismiss: uE,
        wallet: OE,
        deals: pE,
        rotatesAtMs: lE,
        status: UE,
        pending: DE,
        boughtCount: qE,
        onBuy: CE,
        panelRef: IE,
        onKeyDown: cE
      } = EE;
      const {
        t: LE
      } = (0, IO.F)(), ME = (0, gp.c)(mE, lE, XE);
      return (0, LO.jsx)(yO.b, {
        show: XE,
        close: uE,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, LO.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: IE,
          onKeyDown: cE,
          children: [(0, LO.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, LO.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, LO.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "smugglerPackTitle",
                children: LE(mE.title)
              }), (0, LO.jsx)("p", {
                children: LE(mE.intro)
              })]
            }), (0, LO.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, LO.jsx)("div", {
                className: "SmugglerPackWallet",
                children: OE.map((EE => {
                  let {
                    itemName: mE,
                    amount: XE
                  } = EE;
                  return (0, LO.jsx)(Wp, {
                    itemName: mE,
                    amount: XE,
                    owned: XE
                  }, mE)
                }))
              }), (0, LO.jsx)(bO.l, {
                onClick: uE
              })]
            })]
          }), (0, LO.jsx)("div", {
            className: "SmugglerPackPockets",
            children: pE.map((EE => (0, LO.jsx)(Np, {
              keys: mE,
              deal: EE,
              pending: DE,
              boughtCount: qE,
              onBuy: CE
            }, EE.slot)))
          }), (0, LO.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, LO.jsx)("span", {
              className: "SmugglerPackRotates",
              children: ME
            }), null !== UE && (0, LO.jsx)("span", {
              className: OO()("SmugglerPackStatus", UE.tone),
              children: UE.text
            })]
          })]
        })
      })
    }
    const wp = "Doom Rivet",
      Gp = "Doom Crest",
      vp = {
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

    function np(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(Xu, mE.getSnapshot()),
        uE = hO();
      return XE.enabled ? (0, LO.jsx)(Fp, {
        keys: vp,
        open: XE.open,
        onDismiss: mE.dismiss,
        wallet: [{
          itemName: wp,
          amount: XE.rivetsOwned
        }, {
          itemName: Gp,
          amount: XE.crestsOwned
        }],
        deals: XE.deals.map((EE => ({
          ...EE,
          prices: [{
            itemName: wp,
            amount: EE.rivets,
            owned: XE.rivetsOwned
          }, {
            itemName: Gp,
            amount: EE.crests,
            owned: XE.crestsOwned
          }].filter((EE => {
            let {
              amount: mE
            } = EE;
            return mE > 0
          }))
        }))),
        rotatesAtMs: XE.rotatesAtMs,
        status: XE.status,
        pending: XE.pending,
        boughtCount: XE.boughtCount,
        onBuy: mE.buy,
        panelRef: uE,
        onKeyDown: HO
      }) : null
    }

    function Vp(EE) {
      let {
        phase: mE,
        className: XE
      } = EE;
      return (0, LO.jsx)("span", {
        className: OO()("SkyblockMoon", `Moon-${mE}`, XE),
        "aria-hidden": "true"
      })
    }

    function Yp(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(pu, mE.getSnapshot()),
        {
          t: uE
        } = (0, IO.F)();
      return XE.enabled ? (0, LO.jsx)(lO.g, {
        placement: "statBars",
        children: (0, LO.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: OO()("SkyblockPassageChip", XE.open && "Open"),
          "aria-label": uE("skyblockGame:passageChipLabel", {
            phase: XE.phaseName
          }),
          title: uE("skyblockGame:passageChipLabel", {
            phase: XE.phaseName
          }),
          onMouseDown: EE => {
            EE.preventDefault()
          },
          onClick: mE.toggle,
          children: (0, LO.jsx)(Vp, {
            phase: XE.phase
          }, XE.phase)
        })
      }) : null
    }

    function kp(EE) {
      let {
        fish: mE
      } = EE;
      return (0, LO.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, LO.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, LO.jsx)(DO.e, {
            itemName: mE.itemName,
            amount: 0
          })
        }), (0, LO.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, LO.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: mE.displayName
          }), (0, LO.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: mE.where
          })]
        })]
      })
    }

    function rp(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(pu, mE.getSnapshot()),
        {
          t: uE
        } = (0, IO.F)(),
        OE = hO();
      return XE.enabled ? (0, LO.jsx)(yO.b, {
        show: XE.open,
        close: mE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: OE,
          onKeyDown: HO,
          children: [(0, LO.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, LO.jsx)(Vp, {
              phase: XE.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: uE("skyblockGame:passageTitle")
              }), (0, LO.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: XE.phaseName
              })]
            }), (0, LO.jsx)(bO.l, {
              padIgnore: !0,
              onClick: mE.dismiss
            })]
          }), (0, LO.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: uE("skyblockGame:passageIntro")
          }), (0, LO.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, LO.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, LO.jsx)("h3", {
                children: uE("skyblockGame:passageVisiting")
              }), (0, LO.jsx)("ul", {
                className: "SkyblockPassageList",
                children: XE.visitors.map((EE => (0, LO.jsx)(kp, {
                  fish: EE
                }, EE.itemName)))
              })]
            }), (0, LO.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== XE.resting && (0, LO.jsxs)(LO.Fragment, {
                children: [(0, LO.jsx)("h3", {
                  children: uE("skyblockGame:passageResting")
                }), (0, LO.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, LO.jsx)(kp, {
                    fish: XE.resting
                  })
                })]
              }), (0, LO.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, LO.jsx)(Vp, {
                  phase: XE.nextPhase
                }), (0, LO.jsx)("span", {
                  children: XE.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Zp() {
      return (0, LO.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((EE => (0, LO.jsx)("i", {
          style: {
            "--sparkle-index": EE
          }
        }, EE)))
      })
    }

    function dp(EE) {
      var mE;
      let {
        charm: XE,
        view: uE,
        controller: OE
      } = EE;
      const {
        t: pE
      } = (0, IO.F)(), lE = uE.shop, UE = (null === (mE = uE.sparkle) || void 0 === mE ? void 0 : mE.id) === XE.id;
      return (0, LO.jsxs)("li", {
        className: OO()("SkyblockLampLightCharm", XE.owned && "Owned", XE.socketed && "Socketed"),
        children: [UE && (0, LO.jsx)(Zp, {}, uE.sparkle.count), (0, LO.jsx)("h4", {
          children: XE.name
        }), (0, LO.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: XE.effect
        }), (0, LO.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: XE.lines.map((EE => (0, LO.jsxs)("li", {
            className: OO()("SkyblockLampLightOddsLine", "better" === EE.tone ? "Better" : "worse" === EE.tone ? "Worse" : "Same"),
            children: [(0, LO.jsx)("span", {
              className: "Before",
              children: EE.before
            }), (0, LO.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, LO.jsx)("span", {
              className: "After",
              children: EE.after
            })]
          }, EE.label)))
        }), (0, LO.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: XE.owned ? XE.socketed ? (0, LO.jsxs)(LO.Fragment, {
            children: [(0, LO.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: pE("skyblockGame:lampLightSocketed")
            }), (0, LO.jsx)(bO.V, {
              disabled: !uE.canCommand,
              ariaLabel: pE("skyblockGame:lampLightRemoveLabel", {
                charm: XE.name
              }),
              onClick: () => {
                OE.socket(null)
              },
              children: pE("skyblockGame:lampLightRemove")
            })]
          }) : (0, LO.jsx)(bO.f, {
            disabled: !uE.canCommand || !lE.heldRod,
            ariaLabel: pE("skyblockGame:lampLightSocketLabel", {
              charm: XE.name
            }),
            onClick: () => {
              OE.socket(XE.id)
            },
            children: pE("skyblockGame:lampLightSocket")
          }) : (0, LO.jsx)(bO.f, {
            disabled: !uE.canCommand || !XE.affordable,
            ariaLabel: pE("skyblockGame:lampLightBuyLabel", {
              item: XE.name,
              cost: XE.cost
            }),
            onClick: () => {
              OE.buy(XE.id)
            },
            children: XE.cost
          })
        })]
      })
    }

    function ap(EE) {
      var mE;
      let {
        tint: XE,
        view: uE,
        controller: OE
      } = EE;
      const {
        t: pE
      } = (0, IO.F)();
      return (0, LO.jsxs)("li", {
        className: OO()("SkyblockLampLightTint", XE.wearing && "Wearing"),
        style: {
          "--tint-colour": XE.colour
        },
        children: [(null === (mE = uE.sparkle) || void 0 === mE ? void 0 : mE.id) === XE.id && (0, LO.jsx)(Zp, {}, uE.sparkle.count), (0, LO.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, LO.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: XE.name
        }), XE.wearing ? (0, LO.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: pE("skyblockGame:lampLightWearing")
        }) : (0, LO.jsx)(bO.f, {
          disabled: !uE.canCommand || !XE.owned && !XE.affordable,
          ariaLabel: XE.owned ? pE("skyblockGame:lampLightWearLabel", {
            tint: XE.name
          }) : pE("skyblockGame:lampLightBuyLabel", {
            item: XE.name,
            cost: XE.cost
          }),
          onClick: () => {
            XE.owned ? OE.wearTint(XE.id) : OE.buy(XE.id)
          },
          children: XE.owned ? pE("skyblockGame:lampLightWear") : XE.cost
        })]
      })
    }

    function tp(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(ou, mE.getSnapshot()),
        {
          t: uE
        } = (0, IO.F)(),
        OE = XE.shop;
      return (0, LO.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, LO.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, LO.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: XE.balance
          }), (0, LO.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": XE.releasing,
            className: OO()("SkyblockLampLightSwitch", XE.releasing && "On"),
            disabled: XE.releasing ? "ready" !== XE.status : !XE.canCommand,
            onClick: () => {
              mE.setRelease(!XE.releasing)
            },
            children: [(0, LO.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, LO.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), uE("skyblockGame:lampLightRelease")]
          }), (0, LO.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: uE("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== XE.notice && (0, LO.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: XE.notice
        }), null !== OE && (0, LO.jsxs)(LO.Fragment, {
          children: [(0, LO.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, LO.jsx)("h3", {
              children: uE("skyblockGame:lampLightCharms")
            }), (0, LO.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: OE.oddsFor
            }), (0, LO.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((EE => (0, LO.jsx)("button", {
                type: "button",
                "aria-pressed": XE.situation === EE,
                className: OO()("SkyblockLampLightSituation", XE.situation === EE && "Selected"),
                onClick: () => {
                  mE.setSituation(EE)
                },
                children: uE("open" === EE ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, EE)))
            })]
          }), !OE.heldRod && (0, LO.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: uE("skyblockGame:lampLightHoldRod")
          }), (0, LO.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: OE.charms.map((EE => (0, LO.jsx)(dp, {
              charm: EE,
              view: XE,
              controller: mE
            }, EE.id)))
          }), (0, LO.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, LO.jsx)("h3", {
              children: uE("skyblockGame:lampLightTints")
            })
          }), (0, LO.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, LO.jsxs)("li", {
              className: OO()("SkyblockLampLightTint", "Islands", OE.wearingIslandColours && "Wearing"),
              children: [(0, LO.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, LO.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: uE("skyblockGame:lampLightIslandColours")
              }), OE.wearingIslandColours ? (0, LO.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: uE("skyblockGame:lampLightWearing")
              }) : (0, LO.jsx)(bO.f, {
                disabled: !XE.canCommand,
                ariaLabel: uE("skyblockGame:lampLightWearLabel", {
                  tint: uE("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  mE.wearTint(null)
                },
                children: uE("skyblockGame:lampLightWear")
              })]
            }), OE.tints.map((EE => (0, LO.jsx)(ap, {
              tint: EE,
              view: XE,
              controller: mE
            }, EE.id)))]
          })]
        })]
      })
    }

    function El(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(ou, mE.getSnapshot()),
        {
          t: uE
        } = (0, IO.F)();
      return XE.releasing ? (0, LO.jsx)(lO.g, {
        children: (0, LO.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            mE.setRelease(!1)
          },
          children: [(0, LO.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, LO.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [uE("skyblockGame:lampLightReleasing"), " \xb7 ", XE.balance]
          }), (0, LO.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: uE("skyblockGame:lampLightKeepCatches")
          }), null !== XE.gained && (0, LO.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: XE.gained.text
          }, XE.gained.count)]
        })
      }) : null
    }

    function ml(EE) {
      let {
        island: mE,
        view: XE,
        aim: uE
      } = EE;
      const {
        t: OE
      } = (0, IO.F)(), pE = mE.featuredFish;
      return (0, LO.jsxs)("li", {
        className: OO()("SkyblockKeepersChairIsland", `Island-${mE.id}`, mE.favoured && "Aimed", !mE.relit && "Dark"),
        children: [(0, LO.jsx)("h3", {
          children: mE.name
        }), mE.relit && null !== pE ? (0, LO.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, LO.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: OE("skyblockGame:keepersChairTideNotice")
          }), (0, LO.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, LO.jsx)(DO.e, {
              itemName: pE.itemName,
              amount: 0
            })
          }), (0, LO.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: pE.displayName
          })]
        }) : (0, LO.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, LO.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: OE("skyblockGame:keepersChairDark")
          })
        }), mE.relit && (mE.favoured ? (0, LO.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: OE("skyblockGame:keepersChairAimed")
        }) : (0, LO.jsx)(bO.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !XE.canAim,
          ariaLabel: OE("skyblockGame:keepersChairAimLabel", {
            island: mE.name
          }),
          onClick: () => {
            uE(mE.id)
          },
          children: OE("skyblockGame:keepersChairAim")
        }))]
      }, mE.favoured ? XE.aimedCount : 0)
    }

    function Xl(EE) {
      let {
        controller: mE,
        lampLight: XE
      } = EE;
      const uE = (0, cO.f)(Cu, mE.getSnapshot()),
        OE = (0, cO.f)(ou, XE.getSnapshot()),
        [pE, lE] = (0, hE.useState)("lamp"),
        {
          t: UE
        } = (0, IO.F)(),
        DE = hO();
      if (!uE.enabled) return null;
      const qE = "light" === pE && OE.enabled;
      return (0, LO.jsx)(yO.b, {
        show: uE.open,
        close: mE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, LO.jsxs)("section", {
          className: OO()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", qE && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: DE,
          onKeyDown: HO,
          children: [(0, LO.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: UE("skyblockGame:keepersChairTitle")
              }), (0, LO.jsx)("p", {
                children: UE(qE ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, LO.jsx)(bO.l, {
              padIgnore: !0,
              ariaLabel: UE("skyblockGame:keepersChairClose"),
              onClick: mE.dismiss
            })]
          }), OE.enabled && (0, LO.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((EE => (0, LO.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === EE === qE,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === EE === qE ? "true" : void 0,
              className: OO()("SkyblockKeepersChairTab", "light" === EE === qE && "Selected"),
              onClick: () => {
                lE(EE)
              },
              children: [UE("lamp" === EE ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === EE && (0, LO.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: OE.balance
              })]
            }, EE)))
          }), (0, LO.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: qE ? (0, LO.jsx)(tp, {
              controller: XE
            }) : (0, LO.jsx)(ul, {
              view: uE,
              controller: mE
            })
          })]
        })
      })
    }

    function ul(EE) {
      let {
        view: mE,
        controller: XE
      } = EE;
      const {
        t: uE
      } = (0, IO.F)();
      return (0, LO.jsxs)(LO.Fragment, {
        children: [(0, LO.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: mE.islands.map((EE => (0, LO.jsx)(ml, {
            island: EE,
            view: mE,
            aim: XE.aim
          }, EE.id)))
        }), null !== mE.almanac && (0, LO.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, LO.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: uE("skyblockGame:passageTitle")
          }), (0, LO.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, LO.jsx)(Vp, {
              phase: mE.almanac.phase
            }), mE.almanac.phaseName]
          }), (0, LO.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, LO.jsx)(Vp, {
              phase: mE.almanac.nextPhase
            }), mE.almanac.next]
          })]
        }), (0, LO.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, LO.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: uE("skyblockGame:keepersChairFavour")
          }), mE.aimed && (0, LO.jsx)(bO.V, {
            className: "SkyblockKeepersChairRest",
            disabled: !mE.canAim,
            onClick: () => {
              XE.aim(null)
            },
            children: uE("skyblockGame:keepersChairRest")
          })]
        }), null !== mE.status && (0, LO.jsx)("p", {
          className: OO()("SkyblockKeepersChairStatus", "refused" === mE.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: mE.status.text
        })]
      })
    }

    function Ol(EE) {
      let {
        controller: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)(), uE = (0, cO.f)(cu, mE.getSnapshot());
      if (!uE.enabled) return null;
      const OE = uE.freshCount > 0 ? XE("skyblockGame:reachLogOpenNews", {
        count: uE.freshCount
      }) : XE("skyblockGame:reachLogOpen");
      return (0, LO.jsx)(lO.g, {
        placement: "statBars",
        children: (0, LO.jsxs)("button", {
          type: "button",
          className: OO()("SkyblockReachLogButton", uE.freshCount > 0 && "HasNews", uE.pending && "Pending"),
          "aria-label": OE,
          title: OE,
          onClick: mE.ask,
          children: [uE.news && (0, LO.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${uE.newsToken}`), (0, LO.jsx)("span", {
            className: OO()("SkyblockReachLogIcon", uE.news && "Jump"),
            "aria-hidden": "true",
            children: (0, LO.jsx)(DO.e, {
              itemName: Mu,
              amount: 0
            })
          }, `icon:${uE.newsToken}`), uE.freshCount > 0 && (0, LO.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: uE.freshCount
          })]
        })
      })
    }

    function pl(EE) {
      let {
        gift: mE
      } = EE;
      return (0, LO.jsx)("li", {
        className: OO()("SkyblockRegularsGift", mE.given && "Given"),
        children: mE.text
      })
    }

    function ll(EE) {
      let {
        regular: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)();
      return (0, LO.jsxs)("li", {
        className: OO()("SkyblockRegularsCard", mE.tagged ? "Tagged" : "Untagged", mE.resting && "Resting"),
        children: [(0, LO.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, LO.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: mE.fishName,
            children: (0, LO.jsx)(DO.e, {
              itemName: mE.itemName,
              amount: 0
            })
          }), (0, LO.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, LO.jsx)("h3", {
              children: mE.name
            }), (0, LO.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: mE.fishName
            })]
          })]
        }), (0, LO.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: mE.line
        }), (0, LO.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, LO.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: mE.size
          }), mE.tagged && (0, LO.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: mE.resting ? XE("skyblockGame:regularsResting") : mE.meetings
          })]
        }), (0, LO.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: mE.chance
        }), (0, LO.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: mE.gifts.map((EE => (0, LO.jsx)(pl, {
            gift: EE
          }, EE.text)))
        }), mE.history.length > 0 && (0, LO.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: mE.history.map(((EE, mE) => (0, LO.jsx)("li", {
            children: EE
          }, mE)))
        })]
      })
    }

    function Ul(EE) {
      let {
        controller: mE,
        island: XE
      } = EE;
      const {
        t: uE
      } = (0, IO.F)(), OE = (0, cO.f)(Wu, mE.getSnapshot()), pE = OE.islands.find((EE => EE.id === XE));
      if (!OE.enabled || void 0 === pE) return null;
      const lE = uE("skyblockGame:regularsOpen");
      return (0, LO.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": lE,
        title: lE,
        onClick: () => {
          mE.openIsland(XE)
        },
        children: [(0, LO.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: uE("skyblockGame:regularsTitle")
        }), pE.regulars.map((EE => (0, LO.jsx)("span", {
          className: OO()("SkyblockRegularsStripIcon", EE.tagged && "Tagged"),
          title: EE.name,
          children: (0, LO.jsx)(DO.e, {
            itemName: EE.itemName,
            amount: 0
          })
        }, EE.id)))]
      })
    }

    function Dl(EE) {
      var mE;
      let {
        controller: XE
      } = EE;
      const uE = (0, cO.f)(Wu, XE.getSnapshot()),
        {
          t: OE
        } = (0, IO.F)(),
        pE = hO();
      if (!uE.enabled) return null;
      const lE = null !== (mE = uE.islands.find((EE => EE.id === uE.selected))) && void 0 !== mE ? mE : null;
      return (0, LO.jsx)(yO.b, {
        show: uE.open,
        close: XE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: pE,
          onKeyDown: HO,
          children: [(0, LO.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: OE("skyblockGame:regularsTitle")
              }), (0, LO.jsx)("p", {
                children: OE("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, LO.jsx)(bO.l, {
              padIgnore: !0,
              onClick: XE.dismiss
            })]
          }), (0, LO.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: uE.islands.map((EE => {
              const mE = EE.id === uE.selected;
              return (0, LO.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": mE,
                "data-pad-tab": !0,
                "data-pad-selected": mE ? "true" : void 0,
                className: OO()("SkyblockReachLogTab", `Island-${EE.id}`, mE && "Selected", EE.charm.given && "GoldPage"),
                onClick: () => {
                  XE.selectIsland(EE.id)
                },
                children: (0, LO.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: EE.name
                })
              }, EE.id)
            }))
          }), (0, LO.jsxs)("div", {
            className: OO()("SkyblockRegularsPage", null !== lE && `Island-${lE.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, LO.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: OE("skyblockGame:regularsHow")
            }), null !== lE && (0, LO.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: lE.regulars.map((EE => (0, LO.jsx)(ll, {
                regular: EE
              }, EE.id)))
            })]
          }), null !== lE && (0, LO.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, LO.jsx)("span", {
              className: OO()("SkyblockRegularsCharm", lE.charm.given && "Given"),
              children: lE.charm.text
            })
          })]
        })
      })
    }
    const ql = [{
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
      Cl = Array.from({
        length: 6
      }, ((EE, mE) => ({
        "--x": `${(88*(.618034*mE%1)).toFixed(1)}%`,
        "--y": `${(10+37*mE%70).toFixed(1)}%`,
        "--size": 7 + mE % 3 * 3 + "rem",
        "--drift-x": 3 * (mE % 3 - 1) + "rem",
        "--drift-y": 2 * (mE % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + mE % 4 * 3 + "s",
        "--delay": 2.5 * -mE + "s"
      }))),
      Il = Array.from({
        length: 14
      }, ((EE, mE) => ({
        "--left": `${(3+94*((.618034*mE+.3)%1)).toFixed(1)}%`,
        "--size": 4 + mE % 4 * 2 + "px",
        "--sway": mE % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*mE%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*mE%12).toFixed(2)}s`
      }))),
      cl = (0, hE.memo)((function(EE) {
        let {
          island: mE
        } = EE;
        return (0, LO.jsxs)("div", {
          className: OO()("SkyblockReachLogDepths", null !== mE && `Island-${mE}`),
          "aria-hidden": "true",
          children: [ql.map(((EE, mE) => (0, LO.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: EE
          }, `shaft${mE}`))), Cl.map(((EE, mE) => (0, LO.jsx)("span", {
            className: OO()("SkyblockReachLogMote", mE % 2 === 1 && "Violet"),
            style: EE
          }, `mote${mE}`))), Il.map(((EE, mE) => (0, LO.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: EE
          }, `bubble${mE}`)))]
        })
      })),
      Ll = 100;

    function Ml(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)();
      if (null === mE || 0 === mE.total) return null;
      const uE = Ll * mE.aspect,
        OE = XE("skyblockGame:hiddenWatersCount", {
          found: mE.found,
          total: mE.total
        });
      return (0, LO.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${XE("skyblockGame:hiddenWatersTitle")}: ${OE}`,
        children: [(0, LO.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${uE}`,
          "aria-hidden": "true",
          children: [mE.islands.map(((EE, mE) => (0, LO.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (EE.left + EE.width / 2) * Ll,
            cy: (EE.top + EE.height / 2) * uE,
            rx: EE.width / 2 * Ll,
            ry: EE.height / 2 * uE
          }, mE))), mE.pins.map(((EE, mE) => (0, LO.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: EE.left * Ll,
            cy: EE.top * uE,
            r: 13
          }, mE)))]
        }), (0, LO.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, LO.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: XE("skyblockGame:hiddenWatersTitle")
          }), (0, LO.jsx)("span", {
            className: mE.found === mE.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: OE
          })]
        })]
      })
    }

    function el(EE) {
      let {
        view: mE,
        island: XE
      } = EE;
      const {
        t: uE
      } = (0, IO.F)(), OE = null === mE || void 0 === mE ? void 0 : mE.glimpses.get(XE);
      return void 0 === OE || 0 === OE.length ? null : (0, LO.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, LO.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: uE("skyblockGame:hiddenWatersGlimpsed")
        }), (0, LO.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: OE.map((EE => (0, LO.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, LO.jsx)(DO.e, {
              itemName: EE,
              amount: 0
            })
          }, EE)))
        })]
      })
    }
    const Al = ["Bronze", "Silver", "Gold"],
      Pl = [{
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
      ol = Pl.slice(0, 2);

    function Jl(EE) {
      return EE ? Pl : ol
    }

    function Tl(EE) {
      let {
        fish: mE,
        letGoShown: XE
      } = EE;
      const {
        t: uE
      } = (0, IO.F)();
      return (0, LO.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Al.map(((EE, XE) => {
          const OE = XE < mE.marks;
          return (0, LO.jsx)("span", {
            className: OO()("SkyblockReachLogPip", EE, OE && "Earned", OE && mE.fresh && XE === mE.marks - 1 && "Newest"),
            title: uE(Lu[XE])
          }, EE)
        })), (0, LO.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Jl(XE).map(((EE, XE) => (0, LO.jsx)("span", {
          className: OO()("SkyblockReachLogRibbon", EE.className, !0 === mE.ribbons[XE] && "Earned"),
          title: uE(EE.titleKey)
        }, EE.className)))]
      })
    }

    function yl(EE) {
      let {
        letGoShown: mE,
        haloShown: XE
      } = EE;
      const {
        t: uE
      } = (0, IO.F)();
      return (0, LO.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, LO.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: uE("skyblockGame:reachLogMarks"),
          children: [(0, LO.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), uE("skyblockGame:reachLogLegendMarks")]
        }), Jl(mE).map((EE => (0, LO.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: uE(EE.titleKey),
          children: [(0, LO.jsx)("span", {
            className: OO()("SkyblockReachLogRibbon", EE.className, "Earned")
          }), uE(EE.legendKey)]
        }, EE.className))), (0, LO.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: uE("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, LO.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), uE("skyblockGame:reachLogLegendGlimmer")]
        }), XE && (0, LO.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: uE("skyblockGame:reachLogHaloTitle"),
          children: [(0, LO.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), uE("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function bl(EE) {
      let {
        returner: mE
      } = EE;
      return (0, LO.jsxs)("div", {
        className: OO()("SkyblockReachLogReturner", mE.back && "Back"),
        children: [(0, LO.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, LO.jsx)(DO.e, {
            itemName: mE.itemName,
            amount: 0
          })
        }), (0, LO.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: mE.line
        })]
      })
    }

    function Hl(EE) {
      let {
        fish: mE,
        letGoShown: XE
      } = EE;
      const {
        t: uE
      } = (0, IO.F)();
      return (0, LO.jsxs)("li", {
        className: OO()("SkyblockReachLogCard", mE.caught ? "Caught" : "Unknown", mE.marks >= 3 && "GoldCard", mE.fresh && "Fresh", mE.visitor && "Visitor"),
        children: [mE.visitor && (0, LO.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: uE("skyblockGame:reachLogVisitor")
        }), mE.fresh && Array.from({
          length: 4
        }, ((EE, mE) => (0, LO.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, mE))), (0, LO.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [mE.halo && (0, LO.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: uE("skyblockGame:reachLogHaloTitle")
          }), (0, LO.jsx)(DO.e, {
            itemName: mE.itemName,
            amount: 0
          }), mE.glimmer && (0, LO.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: uE("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, LO.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: mE.name
        }), (0, LO.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: mE.chance
        }), (0, LO.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: mE.best
        }), (0, LO.jsx)(Tl, {
          fish: mE,
          letGoShown: XE
        })]
      })
    }

    function hl(EE) {
      let {
        page: mE,
        letGoShown: XE,
        hiddenWaters: uE
      } = EE;
      const {
        t: OE
      } = (0, IO.F)();
      return mE.awake ? (0, LO.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: mE.fish.map((EE => (0, LO.jsx)(Hl, {
          fish: EE,
          letGoShown: XE
        }, EE.itemName)))
      }) : (0, LO.jsxs)(LO.Fragment, {
        children: [(0, LO.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: OE("skyblockGame:reachLogAsleep")
        }), (0, LO.jsx)(el, {
          view: uE,
          island: mE.id
        })]
      })
    }

    function jl(EE) {
      var mE, XE;
      let {
        controller: uE,
        regulars: OE,
        hiddenWaters: pE
      } = EE;
      const lE = (0, cO.f)(cu, uE.getSnapshot()),
        UE = function(EE) {
          return (0, cO.f)(Gu, EE.getSnapshot())
        }(pE),
        DE = (0, cO.f)(Wu, OE.getSnapshot()),
        {
          t: qE
        } = (0, IO.F)(),
        CE = hO();
      if (!lE.enabled) return null;
      const IE = null !== (mE = lE.pages.find((EE => EE.id === lE.selected))) && void 0 !== mE ? mE : null;
      return (0, LO.jsx)(yO.b, {
        show: lE.open,
        close: uE.dismiss,
        togglePointerLock: !1,
        className: OO()("SkyblockSkillsOverlay", DE.open && "SkyblockReachLogUnderLedger"),
        children: (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: CE,
          onKeyDown: HO,
          children: [(0, LO.jsx)(cl, {
            island: null !== (XE = null === IE || void 0 === IE ? void 0 : IE.id) && void 0 !== XE ? XE : null
          }), (0, LO.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: qE("skyblockGame:reachLogTitle")
              }), (0, LO.jsx)("p", {
                children: qE("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, LO.jsx)(Ml, {
              view: UE
            }), (0, LO.jsx)(bO.l, {
              padIgnore: !0,
              onClick: uE.dismiss
            })]
          }), (0, LO.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: lE.pages.map((EE => {
              const mE = EE.id === lE.selected,
                XE = EE.fish.some((EE => EE.fresh));
              return (0, LO.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": mE,
                "data-pad-tab": !0,
                "data-pad-selected": mE ? "true" : void 0,
                className: OO()("SkyblockReachLogTab", `Island-${EE.id}`, mE && "Selected", !EE.awake && "Asleep", EE.gold && "GoldPage", XE && "HasNews"),
                onClick: () => {
                  uE.selectPage(EE.id)
                },
                children: [(0, LO.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: EE.name
                }), EE.awake && (0, LO.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: qE("skyblockGame:reachLogCaughtCount", {
                    caught: EE.caught,
                    total: EE.total
                  })
                })]
              }, EE.id)
            }))
          }), (0, LO.jsxs)("div", {
            className: OO()("SkyblockReachLogPage", null !== IE && `Island-${IE.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== IE && (0, LO.jsx)(hl, {
              page: IE,
              letGoShown: lE.letGoShown,
              hiddenWaters: UE
            }), !0 === (null === IE || void 0 === IE ? void 0 : IE.awake) && null !== IE.returner && (0, LO.jsx)(bl, {
              returner: IE.returner
            }), !0 === (null === IE || void 0 === IE ? void 0 : IE.awake) && (0, LO.jsx)(Ul, {
              controller: OE,
              island: IE.id
            })]
          }), (0, LO.jsx)("footer", {
            className: OO()("SkyblockReachLogFooter", null !== IE && `Island-${IE.id}`, !0 === (null === IE || void 0 === IE ? void 0 : IE.gold) && "GoldPage"),
            children: !0 === (null === IE || void 0 === IE ? void 0 : IE.gold) ? (0, LO.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: qE("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, LO.jsxs)(LO.Fragment, {
              children: [(0, LO.jsx)(yl, {
                letGoShown: lE.letGoShown,
                haloShown: !0 === (null === IE || void 0 === IE ? void 0 : IE.fish.some((EE => EE.halo)))
              }), (0, LO.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: qE("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var zl = XE(7895);

    function Ql(EE) {
      let {
        conversation: mE,
        completedLabel: XE
      } = EE;
      return (0, LO.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, LO.jsxs)("header", {
          children: [(0, LO.jsx)("h3", {
            children: mE.questName
          }), mE.completed && (0, LO.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: XE
          })]
        }), mE.lines.map((EE => (0, LO.jsx)(zl.d, {
          display: EE.display
        }, EE.key)))]
      })
    }

    function Sl(EE) {
      let {
        controller: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)(), uE = (0, cO.f)(nu, mE.getSnapshot()), OE = hO();
      if (!uE.enabled) return null;
      const pE = !uE.loading && 0 === uE.conversations.length;
      return (0, LO.jsx)(yO.b, {
        show: uE.open,
        close: mE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: OE,
          onKeyDown: HO,
          children: [(0, LO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: XE("skyblockDialogue:title")
              }), (0, LO.jsx)("p", {
                children: XE("skyblockDialogue:intro")
              })]
            }), (0, LO.jsx)(bO.l, {
              padIgnore: !0,
              onClick: mE.dismiss
            })]
          }), (0, LO.jsxs)("div", {
            className: OO()("SkyblockDialogueBody", {
              SingleColumn: null !== uE.questFocus || 0 === uE.characters.length
            }),
            children: [null === uE.questFocus && uE.characters.length > 0 && (0, LO.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: uE.characters.map((EE => (0, LO.jsx)(bO.f, {
                className: OO()("SkyblockDialogueCharacter", {
                  Selected: EE.selected
                }),
                onClick: () => {
                  mE.selectCharacter(EE.id)
                },
                children: (0, LO.jsx)(qO.c, {
                  text: EE.styling
                })
              }, EE.id)))
            }), (0, LO.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== uE.questFocus && (0, LO.jsx)(bO.f, {
                className: "SkyblockDialogueBack",
                onClick: mE.showCharacters,
                children: XE("skyblockDialogue:allCharacters")
              }), uE.loading && (0, LO.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: XE("skyblockDialogue:loading")
              }), pE && (0, LO.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: XE(null === uE.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), uE.conversations.map((EE => (0, LO.jsx)(Ql, {
                conversation: EE,
                completedLabel: uE.completedLabel
              }, EE.questId)))]
            })]
          })]
        })
      })
    }

    function il(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(Zu, mE.getSnapshot()),
        {
          t: uE
        } = (0, IO.F)(),
        OE = hO();
      return XE.enabled ? (0, LO.jsx)(yO.b, {
        show: XE.open,
        close: mE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: OE,
          onKeyDown: HO,
          children: [(0, LO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: uE("skyblockGame:autographBook")
              }), (0, LO.jsx)("p", {
                children: uE("skyblockGame:autographBookIntro")
              })]
            }), (0, LO.jsx)(bO.l, {
              padIgnore: !0,
              onClick: mE.dismiss
            })]
          }), (0, LO.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, LO.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, LO.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, LO.jsx)("strong", {
                  children: XE.total
                }), (0, LO.jsx)("span", {
                  children: uE("skyblockGame:autographTotal")
                })]
              }), (0, LO.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, LO.jsx)("strong", {
                  children: XE.rankTotal
                }), (0, LO.jsx)("span", {
                  children: uE("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === XE.entries.length ? (0, LO.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: uE("skyblockGame:autographBookEmpty")
            }) : (0, LO.jsx)("ul", {
              className: "SkyblockAutographList",
              children: XE.entries.map((EE => (0, LO.jsxs)("li", {
                className: OO()("SkyblockAutograph", {
                  Ranked: null !== EE.rank
                }),
                style: null === EE.rank ? void 0 : {
                  color: EE.rank.colour
                },
                children: [null !== EE.rank && (0, LO.jsx)(vO.d, {
                  className: "SkyblockAutographRankIcon",
                  name: EE.rank.icon,
                  kit: (0, vO.e)(EE.rank.icon)
                }), (0, LO.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, LO.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: EE.name
                  }), (0, LO.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== EE.rank && (0, LO.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: EE.rank.label
                    }), (0, LO.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: EE.signedOn
                    })]
                  })]
                })]
              }, EE.key)))
            })]
          })]
        })
      }) : null
    }
    const sl = (0, hE.memo)((function(EE) {
        let {
          controller: mE
        } = EE;
        return (0, LO.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: mE.display.mountWaypoint,
          children: [(0, LO.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, LO.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, LO.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, LO.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, LO.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, LO.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Rl = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Bl(EE) {
      return "next" === EE.phase ? "\u2192" : Rl[EE.kind]
    }
    const fl = (0, hE.memo)((function(EE) {
      let {
        controller: mE,
        display: XE
      } = EE;
      const uE = (0, cO.f)(rm, mE.getNotificationSnapshot()),
        [OE, pE] = (0, hE.useState)(!1);
      return (0, cO.c)("qteStateUpdated", (EE => {
        pE(EE.isActive)
      })), (0, LO.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (OE ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [uE && (0, LO.jsxs)("div", {
          className: `SkyblockQuestNotification ${uE.kind} ${uE.phase}`,
          style: {
            "--quest-notification-duration": `${uE.durationMs}ms`,
            ...uE.accent && {
              "--quest-notification-accent": uE.accent
            }
          },
          children: [(0, LO.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (uE.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, LO.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Bl(uE)
            }), uE.iconItem && (0, LO.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, LO.jsx)(DO.e, {
                itemName: uE.iconItem,
                amount: 0
              })
            })]
          }), (0, LO.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, LO.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: uE.title
            }), (0, LO.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, LO.jsx)(gO.c, {
                text: uE.name
              })
            }), uE.description && (0, LO.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, LO.jsx)(gO.c, {
                text: uE.description
              })
            }), uE.reward && (0, LO.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, LO.jsx)(gO.c, {
                text: uE.reward
              })
            })]
          })]
        }, uE.token), (null === uE || void 0 === uE ? void 0 : uE.waypointNameKey) && (0, LO.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": uE.waypointNameKey,
          "data-notification-token": uE.token,
          ref: XE.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${uE.token}`)]
      })
    }));

    function Kl(EE) {
      const mE = parseInt(EE.replace("#", ""), 16);
      return `${mE>>16&255}, ${mE>>8&255}, ${255&mE}`
    }
    const gl = (0, hE.memo)((function(EE) {
      let {
        controller: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)(), uE = (0, cO.f)(yX, mE.getSnapshot());
      if (!uE) return null;
      const OE = "arrival" === uE.phase;
      return (0, LO.jsxs)("div", {
        className: OO()("SkyblockPortalTransit", {
          Departure: !OE,
          Arrival: OE
        }),
        style: {
          "--portal-rgb": Kl(uE.colour),
          "--portal-duration": `${uE.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, LO.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, LO.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            mE.finishArrival(uE.token)
          }
        }), (0, LO.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, LO.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !OE && (0, LO.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: XE("skyblockGame:portalTransitHeading")
          }), (0, LO.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: XE(uE.zoneNameKey)
          })]
        })]
      }, uE.token)
    }));

    function Wl() {
      const EE = document.querySelector(".SkyblockHudCoins"),
        mE = null === EE || void 0 === EE ? void 0 : EE.getBoundingClientRect();
      return mE && mE.width > 0 ? {
        x: mE.left + Math.min(mE.width, 24) / 2,
        y: mE.top + mE.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function xl(EE) {
      return {
        x: EE.left + EE.width / 2,
        y: EE.top + EE.height / 2
      }
    }

    function Nl() {
      var EE;
      const mE = null === (EE = document.querySelector(".HotBar")) || void 0 === EE ? void 0 : EE.getBoundingClientRect();
      return mE && mE.width > 0 ? xl(mE) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Fl(EE) {
      let {
        items: mE,
        origins: XE,
        target: uE
      } = EE;
      return (0, LO.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: mE.map(((EE, mE) => {
          const OE = XE[mE];
          return (0, LO.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${OE.x}px`,
              top: `${OE.y}px`,
              "--item-dx": uE.x - OE.x + "px",
              "--item-dy": uE.y - OE.y + "px",
              "--item-delay": 2e3 + 160 * mE + "ms",
              "--item-flight": "700ms"
            },
            children: (0, LO.jsx)(DO.e, {
              itemName: EE.dailyRewardItemName,
              amount: 0
            })
          }, EE.dailyRewardItemName)
        }))
      })
    }

    function wl(EE, mE) {
      const XE = -Math.PI / 2 + 1.25 * (EE / (mE - 1) * 2 - 1),
        uE = 70 + EE % 3 * 22;
      return {
        x: Math.cos(XE) * uE,
        y: Math.sin(XE) * uE * .7
      }
    }

    function Gl(EE) {
      let {
        origin: mE,
        target: XE,
        count: uE
      } = EE;
      const OE = [];
      for (let pE = 0; pE < uE; pE++) {
        const EE = wl(pE, uE);
        OE.push((0, LO.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${mE.x}px`,
            top: `${mE.y}px`,
            "--coin-bx": `${EE.x}px`,
            "--coin-by": `${EE.y}px`,
            "--coin-dx": XE.x - mE.x + "px",
            "--coin-dy": XE.y - mE.y + "px",
            "--coin-delay": `${QX(pE,uE)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, LO.jsx)(DO.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, pE))
      }
      return (0, LO.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: OE
      })
    }

    function vl(EE) {
      let {
        day: mE
      } = EE;
      const XE = jE[mE - 1];
      return (0, LO.jsxs)(LO.Fragment, {
        children: [(0, LO.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, LO.jsx)(DO.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, CO.e)(XE.dailyRewardCoins)]
        }), XE.dailyRewardItems.map((EE => (0, LO.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, LO.jsx)(DO.e, {
            itemName: EE.dailyRewardItemName,
            amount: 0
          }), "\xd7", EE.dailyRewardItemAmount]
        }, EE.dailyRewardItemName)))]
      })
    }

    function nl(EE) {
      let {
        day: mE
      } = EE;
      const XE = QE(mE);
      return (0, LO.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: jE.map(((EE, uE) => {
          const OE = uE + 1;
          return (0, LO.jsxs)("li", {
            className: OO()("SkyblockDailyRewardTile", {
              Claimed: OE < mE && OE !== XE,
              Today: OE === mE,
              Tomorrow: OE === XE,
              Jackpot: OE === zE
            }),
            children: [(0, LO.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: OE
            }), (0, LO.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, LO.jsx)(DO.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, CO.e)(EE.dailyRewardCoins)]
            }), EE.dailyRewardItems.map((EE => (0, LO.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, LO.jsx)(DO.e, {
                itemName: EE.dailyRewardItemName,
                amount: 0
              }), "\xd7", EE.dailyRewardItemAmount]
            }, EE.dailyRewardItemName)))]
          }, OE)
        }))
      })
    }

    function Vl(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)(), uE = (0, hE.useRef)(null), OE = (0, hE.useRef)(null), [pE, lE] = (0, hE.useState)(null);
      (0, hE.useLayoutEffect)((() => {
        var EE;
        const mE = null === (EE = uE.current) || void 0 === EE ? void 0 : EE.getBoundingClientRect();
        if (mE) {
          var XE, pE;
          const EE = Array.from(null !== (XE = null === (pE = OE.current) || void 0 === pE ? void 0 : pE.children) && void 0 !== XE ? XE : [], (EE => xl(EE.getBoundingClientRect())));
          lE({
            origin: xl(mE),
            target: Wl(),
            itemOrigins: EE,
            itemTarget: Nl()
          })
        }
      }), []);
      const UE = QE(mE.day),
        DE = function(EE, mE) {
          const [XE, uE] = (0, hE.useState)((() => (0, Bm.c)() ? EE : 0));
          return (0, hE.useEffect)((() => {
            if ((0, Bm.c)()) return;
            const XE = performance.now();
            let OE = 0;
            const pE = lE => {
              const UE = Math.min(Math.max((lE - XE) / mE, 0), 1);
              uE(Math.round(EE * (1 - (1 - UE) ** 3))), UE < 1 && (OE = requestAnimationFrame(pE))
            };
            return OE = requestAnimationFrame(pE), () => {
              cancelAnimationFrame(OE)
            }
          }), [EE, mE]), XE
        }(mE.coins, 450);
      return (0, LO.jsxs)("div", {
        className: OO()("SkyblockDailyReward", {
          Jackpot: mE.day === zE
        }),
        style: {
          "--daily-duration": `${mE.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, LO.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, LO.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, LO.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, LO.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: XE("skyblockGame:dailyRewardTitle")
            }), (0, LO.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: XE("skyblockGame:dailyRewardDay", {
                day: String(mE.day)
              })
            })]
          }), (0, LO.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: uE,
            children: [(0, LO.jsx)(DO.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, LO.jsxs)("span", {
              children: ["+", (0, CO.e)(DE)]
            })]
          }), mE.items.length > 0 && (0, LO.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: OE,
            children: mE.items.map((EE => (0, LO.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, LO.jsx)(DO.e, {
                itemName: EE.dailyRewardItemName,
                amount: 0
              }), "\xd7", EE.dailyRewardItemAmount]
            }, EE.dailyRewardItemName)))
          }), (0, LO.jsx)(nl, {
            day: mE.day
          }), (0, LO.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [XE("skyblockGame:dailyRewardComeBack"), (0, LO.jsx)(vl, {
              day: UE
            })]
          })]
        }), null !== pE && (0, LO.jsx)(Gl, {
          origin: pE.origin,
          target: pE.target,
          count: mE.flyingCoins
        }), null !== pE && pE.itemOrigins.length === mE.items.length && (0, LO.jsx)(Fl, {
          items: mE.items,
          origins: pE.itemOrigins,
          target: pE.itemTarget
        })]
      })
    }
    const Yl = (0, hE.memo)((function(EE) {
        let {
          controller: mE
        } = EE;
        const XE = (0, cO.f)(hX, mE.getSnapshot());
        return XE ? (0, LO.jsx)(Vl, {
          view: XE
        }, XE.token) : null
      })),
      kl = "Gold Coin";

    function rl(EE) {
      return 650 + 220 * EE
    }

    function Zl(EE) {
      return {
        "--letter-delay": `${rl(EE)}ms`,
        "--letter-land": `${rl(EE)+300}ms`
      }
    }

    function dl(EE) {
      let {
        letterCount: mE
      } = EE;
      return (0, LO.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, LO.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, LO.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, LO.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: mE
        }, ((EE, mE) => (0, LO.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: Zl(mE),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, mE)))]
      })
    }

    function al(EE) {
      var mE, XE, uE;
      let {
        letter: OE,
        index: pE
      } = EE;
      const {
        t: lE
      } = (0, IO.F)(), UE = null !== (mE = null === (XE = OE.items[0]) || void 0 === XE ? void 0 : XE.itemName) && void 0 !== mE ? mE : kl;
      return (0, LO.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: Zl(pE),
        children: [(0, LO.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, LO.jsx)(DO.e, {
            itemName: UE,
            amount: 0
          })
        }), (0, LO.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: lE(OE.reasonKey, null !== (uE = OE.reasonParams) && void 0 !== uE ? uE : void 0)
        }), (0, LO.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [OE.coins > 0 && (0, LO.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, LO.jsx)(DO.e, {
              itemName: kl,
              amount: 0
            }), "+", (0, CO.e)(OE.coins)]
          }), OE.items.map(((EE, mE) => (0, LO.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, LO.jsx)(DO.e, {
              itemName: EE.itemName,
              amount: 0
            }), EE.label, " \xd7", EE.amount]
          }, mE)))]
        })]
      })
    }

    function tl(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)();
      return (0, LO.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${mE.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${rl(mE.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, LO.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, LO.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, LO.jsx)(dl, {
              letterCount: mE.letters.length
            }), (0, LO.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: XE("skyblockGame:mailboxTitle")
            })]
          }), (0, LO.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: mE.letters.map(((EE, mE) => (0, LO.jsx)(al, {
              letter: EE,
              index: mE
            }, mE)))
          }), mE.more > 0 && (0, LO.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: XE("skyblockGame:mailboxMore", {
              count: String(mE.more)
            })
          })]
        })
      })
    }
    const EU = (0, hE.memo)((function(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(iX, mE.getSnapshot());
      return XE ? (0, LO.jsx)(tl, {
        view: XE
      }, XE.token) : null
    }));

    function mU(EE) {
      let {
        controller: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)(), uE = (0, cO.f)(Tu, mE.getSnapshot());
      if (null === uE) return null;
      const OE = uE.fullSet ? "empty" === uE.fuelState ? {
        text: XE("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: XE("skyblockGame:magmawardHudFullSet", {
          worn: String(uE.wornCount)
        }),
        tone: "partial"
      };
      return (0, LO.jsx)(lO.g, {
        placement: "statBars",
        children: (0, LO.jsxs)("div", {
          className: OO()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${uE.fuelState}`, {
            "SkyblockMagmawardHud-partial": !uE.fullSet,
            "SkyblockMagmawardHud-armed": uE.fullSet && "empty" !== uE.fuelState
          }),
          children: [null !== uE.flare && (0, LO.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${uE.flare}`
          }, `flare:${uE.flareToken}`), (0, LO.jsx)("div", {
            className: OO()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: uE.setLit
            }),
            children: uE.pieces.map(((EE, mE) => (0, LO.jsx)("div", {
              className: OO()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: EE.worn,
                SkyblockMagmawardPieceJustWorn: EE.justWorn
              }),
              children: (0, LO.jsx)(DO.e, {
                itemName: EE.itemName,
                amount: 0
              })
            }, `${mE}:${EE.wornToken}`)))
          }, `pieces:${uE.setLitToken}`), (0, LO.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, LO.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, LO.jsxs)("div", {
              className: OO()("SkyblockMagmawardFuelCounter", uE.pulse && `SkyblockMagmawardFuelCounter-${uE.pulse}`),
              children: [(0, LO.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, LO.jsx)(DO.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, LO.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: uE.fuel
              })]
            }, `counter:${uE.pulseToken}`), "burn" === uE.pulse && (0, LO.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${uE.pulseToken}`)]
          }), OE && (0, LO.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${OE.tone} SmallTextBold`,
            children: OE.text
          })]
        })
      })
    }

    function XU(EE) {
      let {
        controller: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, IO.F)(), OE = (0, cO.f)(bu, mE.getSnapshot());
      return null === OE ? null : (0, LO.jsx)(lO.g, {
        placement: "statBars",
        children: (0, LO.jsxs)("div", {
          className: OO()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: OE.inRange
          }),
          style: {
            "--glowtide-colour": OE.colour
          },
          "aria-label": XE("skyblockGame:glowtideChipLabel"),
          children: [(0, LO.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), OE.inRange ? (0, LO.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: XE("skyblockGame:glowtideChipInRange")
          }, `call:${OE.inRangeToken}`) : (0, LO.jsxs)(LO.Fragment, {
            children: [(0, LO.jsx)("div", {
              ref: mE.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, LO.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: XE("skyblockGame:waypointDistance", {
                distance: yE(OE.distance, uE.code)
              })
            })]
          })]
        })
      })
    }

    function uU(EE) {
      let {
        controller: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)(), uE = (0, cO.f)(hu, mE.getSnapshot());
      return null === uE ? null : (0, LO.jsx)(lO.g, {
        placement: "statBars",
        children: (0, LO.jsxs)("div", {
          className: OO()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: uE.full
          }),
          "aria-label": XE("skyblockGame:glowMeterLabel", {
            fill: String(uE.fill),
            capacity: String(uE.capacity)
          }),
          children: [uE.burst && (0, LO.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${uE.burstToken}`), (0, LO.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, LO.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${uE.ratio})`
              }
            }), uE.gained && (0, LO.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${uE.gainToken}`), uE.full && Array.from({
              length: 5
            }, ((EE, mE) => (0, LO.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, mE)))]
          }), uE.full && uE.rares.map((EE => (0, LO.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, LO.jsx)(DO.e, {
              itemName: EE,
              amount: 0
            })
          }, EE))), uE.ready && (0, LO.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, LO.jsx)("span", {
              children: XE("skyblockGame:glowMeterReady")
            })
          }, `ready:${uE.fullToken}`)]
        })
      })
    }

    function OU(EE) {
      let {
        controller: mE
      } = EE;
      const {
        t: XE
      } = (0, IO.F)(), uE = (0, cO.f)(zu, mE.getSnapshot());
      if (null === uE) return null;
      const OE = "waiting" === uE.phase,
        pE = {
          animationDuration: `${uE.waitMs}ms`,
          animationDelay: -uE.elapsedMs + "ms"
        },
        lE = OE ? void 0 : {
          animationDuration: `${uE.waitMs}ms`
        };
      return (0, LO.jsxs)("div", {
        className: OE ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [OE && (0, LO.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((EE, mE) => (0, LO.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, mE))), (0, LO.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: pE
          }), (0, LO.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, LO.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, LO.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: pE
            })]
          }), (0, LO.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, LO.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: lE,
          children: XE(uE.line)
        }, uE.lineIndex)]
      }, uE.token)
    }

    function pU(EE) {
      let {
        chart: mE,
        showHere: XE,
        className: uE
      } = EE;
      return (0, LO.jsx)("div", {
        className: OO()("SkyblockTideChartGrid", uE, null !== mE.pictureName && "Complete"),
        "aria-hidden": "true",
        children: mE.cells.map(((EE, uE) => {
          const OE = 0 !== (mE.pulseCells & 1 << uE),
            pE = mE.castCell === uE;
          return (0, LO.jsx)("span", {
            className: OO()("SkyblockTideChartCell", `Cell-${EE}`, OE && "Pulse", pE && "Cast", XE && mE.hereCell === uE && "Here")
          }, `${uE}:${OE?`p${mE.pulseToken}`:""}:${pE?`c${mE.castToken}`:""}`)
        }))
      })
    }

    function lU(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(Su, mE.getSnapshot()),
        {
          t: uE
        } = (0, IO.F)(),
        OE = XE.chip;
      if (!XE.enabled || null === OE) return null;
      const pE = uE("skyblockGame:tideChartsChipLabel", {
        island: OE.islandName,
        lit: String(OE.lit),
        ink: String(OE.ink)
      });
      return (0, LO.jsx)(lO.g, {
        placement: "statBars",
        children: (0, LO.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: OO()("SkyblockTideChartsChip", XE.open && "Open", null !== OE.pictureName && "Complete"),
          "aria-label": pE,
          title: pE,
          onMouseDown: EE => {
            EE.preventDefault()
          },
          onClick: mE.toggle,
          children: [(0, LO.jsx)(pU, {
            chart: OE,
            showHere: !1,
            className: "Mini"
          }), (0, LO.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [OE.lit, "/", OE.ink]
          })]
        })
      })
    }

    function UU(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, cO.f)(Su, mE.getSnapshot()),
        {
          t: uE
        } = (0, IO.F)(),
        OE = hO(),
        pE = XE.card;
      return XE.enabled && null !== pE ? (0, LO.jsx)(yO.b, {
        show: XE.open,
        close: mE.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, LO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: OE,
          onKeyDown: HO,
          children: [(0, LO.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, LO.jsxs)("div", {
              children: [(0, LO.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: uE("skyblockGame:tideChartsTitle")
              }), (0, LO.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: uE("skyblockGame:tideChartsIntro")
              })]
            }), (0, LO.jsx)(bO.l, {
              padIgnore: !0,
              ariaLabel: uE("skyblockGame:tideChartsClose"),
              onClick: mE.dismiss
            })]
          }), XE.tabs.length > 1 && (0, LO.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": uE("skyblockGame:tideChartsIslands"),
            children: XE.tabs.map((EE => (0, LO.jsx)("button", {
              type: "button",
              className: OO()("SkyblockTideChartsTab", EE.selected && "Selected"),
              "aria-pressed": EE.selected,
              onClick: () => {
                mE.gL(EE.island)
              },
              children: EE.name
            }, EE.island)))
          }), (0, LO.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, LO.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": pE.gridLabel,
              children: (0, LO.jsx)(pU, {
                chart: pE,
                showHere: !0,
                className: "Large"
              })
            }), (0, LO.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, LO.jsx)("h3", {
                children: pE.islandName
              }), (0, LO.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: pE.litText
              }), null === pE.pictureName ? (0, LO.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: uE("skyblockGame:tideChartsPictureHidden")
              }) : (0, LO.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: uE("skyblockGame:tideChartsPictureRevealed", {
                  picture: pE.pictureName
                })
              }, pE.pictureName), (0, LO.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, LO.jsxs)("li", {
                  children: [(0, LO.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), uE("skyblockGame:tideChartsLegendLit")]
                }), (0, LO.jsxs)("li", {
                  children: [(0, LO.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), uE("skyblockGame:tideChartsLegendClear")]
                }), null !== pE.hereCell && (0, LO.jsxs)("li", {
                  children: [(0, LO.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), uE("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, LO.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, LO.jsx)("span", {
                  children: XE.turnsText
                }), (0, LO.jsx)("span", {
                  children: XE.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var DU = XE(1394);

    function qU(EE) {
      var mE;
      let {
        controller: XE
      } = EE;
      const {
        selectedLanguage: uE
      } = (0, IO.F)(), OE = uE.code;
      (0, hE.useEffect)((() => {
        XE.setTranslator(((EE, mE) => (0, IO.A)(OE, EE, mE)), OE, ((EE, mE) => (0, IO.s)(OE, EE, mE)))
      }), [XE, OE]);
      const pE = (0, cO.f)(CE, XE.map.getSnapshot()),
        lE = null !== (0, DU.n)();
      return (0, LO.jsxs)(LO.Fragment, {
        children: [(0, LO.jsx)(fl, {
          controller: XE.quests,
          display: XE.navigation.display
        }), pE.enabled && !lE && (0, LO.jsx)(BO, {
          controller: XE.navigation
        }), (0, LO.jsx)(MO, {
          controller: XE,
          minimap: pE.enabled && (null === (mE = pE.presentation) || void 0 === mE ? void 0 : mE.minimap) && (0, LO.jsx)(RO, {
            view: pE.presentation.minimap,
            navigation: XE.navigation,
            controller: XE.map
          }),
          children: (0, LO.jsx)(GO, {
            controller: XE.quests,
            surface: "hud"
          })
        }), (0, LO.jsx)(sl, {
          controller: XE.navigation
        }), (0, LO.jsx)(gl, {
          controller: XE.portalTransit
        }), (0, LO.jsx)(Yl, {
          controller: XE.dailyReward
        }), (0, LO.jsx)(EU, {
          controller: XE.mailbox
        }), (0, LO.jsx)(mU, {
          controller: XE.magmaward
        }), (0, LO.jsx)(XU, {
          controller: XE.glowtide
        }), (0, LO.jsx)(Yp, {
          controller: XE.passage
        }), (0, LO.jsx)(lU, {
          controller: XE.tideCharts
        }), (0, LO.jsx)(uU, {
          controller: XE.glowMeter
        }), (0, LO.jsx)(Ol, {
          controller: XE.reachLog
        }), (0, LO.jsx)(OU, {
          controller: XE.hushWait
        }), (0, LO.jsx)(El, {
          controller: XE.lampLight
        }), (0, LO.jsx)(fO, {
          controller: XE.skills,
          surface: "hud"
        })]
      })
    }

    function CU(EE) {
      let {
        controller: mE
      } = EE;
      return (0, LO.jsxs)(LO.Fragment, {
        children: [(0, LO.jsx)(sO, {
          controller: mE.map,
          navigation: mE.navigation
        }), (0, LO.jsx)(fO, {
          controller: mE.skills,
          surface: "menu"
        }), (0, LO.jsx)(GO, {
          controller: mE.quests,
          surface: "menu"
        }), (0, LO.jsx)(Hp, {
          controller: mE.dungeons
        }), (0, LO.jsx)(zp, {
          controller: mE.collections
        }), (0, LO.jsx)(ip, {
          controller: mE.questGraph
        }), (0, LO.jsx)(Kp, {
          controller: mE.forge
        }), (0, LO.jsx)(np, {
          controller: mE.smuggler
        }), (0, LO.jsx)(Xl, {
          controller: mE.keepersChair,
          lampLight: mE.lampLight
        }), (0, LO.jsx)(jl, {
          controller: mE.reachLog,
          regulars: mE.regulars,
          hiddenWaters: mE.hiddenWaters
        }), (0, LO.jsx)(Dl, {
          controller: mE.regulars
        }), (0, LO.jsx)(rp, {
          controller: mE.passage
        }), (0, LO.jsx)(UU, {
          controller: mE.tideCharts
        }), (0, LO.jsx)(Sl, {
          controller: mE.dialogue
        }), (0, LO.jsx)(il, {
          controller: mE.autographs
        })]
      })
    }
    var IU = XE(13259);
    const cU = xX + VX;

    function LU(EE, mE) {
      const XE = [{
        sound: "rpgKnifeSlice1",
        beat: xX,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: xX,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: xX,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: xX,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: xX,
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
        gL: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: cU + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        gL: !0,
        beat: cU + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: cU + 60,
        lead: 180,
        volume: .5 + .06 * EE,
        rate: .82 + .07 * EE
      }];
      return EE >= 4 && XE.push({
        sound: "exp_levelup",
        beat: cU + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), mE && XE.push({
        sound: "trumpetFlare",
        beat: cU + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), XE.push({
        sound: "harp_pling",
        beat: NX,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), XE
    }
    class MU {
      constructor(EE) {
        this.deps = EE, this.pending = new Map, this.localHook = null
      }
      hookWaiting(EE, mE) {
        this.pending.delete(EE);
        const XE = this.deps.now();
        if (null === mE) {
          var uE;
          if ((null === (uE = this.localHook) || void 0 === uE ? void 0 : uE.hookId) === EE) {
            const EE = XE >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(EE)
          }
          return
        }
        const OE = XE + mE;
        this.settle(EE, OE) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(EE, {
          untilMs: XE + 1e3,
          biteAtMs: OE
        }))
      }
      getLocalHook() {
        var EE, mE;
        return null !== (EE = null === (mE = this.localHook) || void 0 === mE ? void 0 : mE.hookId) && void 0 !== EE ? EE : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const EE = this.deps.now();
        for (const [mE, {
            untilMs: XE,
            biteAtMs: uE
          }] of this.pending)(this.settle(mE, uE) || EE > XE) && this.pending.delete(mE)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(EE, mE) {
        const XE = this.deps.getLineOwner(EE);
        if (null === XE) return !1;
        if (!this.deps.isLocalPlayer(XE)) return !0;
        if (this.localHook = {
            hookId: EE,
            biteAtMs: mE
          }, !this.deps.isHushWaiting()) {
          const [mE, XE] = this.deps.getHookPosition(EE);
          this.deps.onCastLanded(mE, XE)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var eU = XE(3930);
    const AU = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      PU = {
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
    class oU {
      constructor(EE) {
        this.deps = EE, this.tell = null
      }
      receiveTell(EE) {
        let {
          biteTellTier: mE
        } = EE;
        this.tell = {
          tier: mE,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(EE) {
        const mE = this.tell;
        if (this.tell = null, !EE) return;
        const XE = null !== mE && this.deps.now() - mE.atMs <= 3e3 ? mE.tier : 0;
        this.deps.vibrate(AU[XE])
      }
      burstAtHook() {
        const EE = this.tell,
          mE = this.deps.getLocalHookPosition();
        null === EE || EE.burst || null === mE || (EE.burst = !0, this.deps.playParticles(function(EE, mE) {
          let [XE, uE, OE] = mE;
          const {
            count: pE,
            rise: lE,
            colour: UE
          } = PU[EE], [DE, qE, CE] = UE;
          return {
            texture: "glint",
            pos1: [XE - .3, uE, OE - .3],
            pos2: [XE + .3, uE + .2, OE + .3],
            dir1: [-.6, lE, -.6],
            dir2: [.6, 1.4 * lE, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: pE,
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
              minColor: [DE, qE, CE, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [DE, qE, CE, 0],
              maxColor: [DE, qE, CE, 0]
            }],
            blendMode: eU.c.Add,
            hideDist: 48
          }
        }(EE.tier, mE)))
      }
    }
    var JU = XE(1580),
      TU = XE(2633),
      yU = XE(51),
      bU = XE(64869),
      HU = XE(939);
    const hU = HU.f.QL * HU.f.playerEyeToHeightRatio;
    class jU {
      constructor(EE) {
        this.host = EE, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      RI(EE) {
        this.lava = EE, this.nextUpdateAt = 0
      }
      KI() {
        var EE;
        const mE = this.host.now();
        if (mE < this.nextUpdateAt) return;
        this.nextUpdateAt = mE + 250;
        const XE = this.host.playerPosition(),
          uE = XE && this.findNearest([XE[0], XE[1] + hU, XE[2]]);
        if (!uE || uE.distance >= 40) return void this.stop();
        const OE = .5 * Math.min(1, (40 - uE.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(OE) : this.loop = this.host.play("lavaFlow", OE, uE.position, 40 + hU, 9, !0), null === (EE = this.loop) || void 0 === EE || EE.setPosition(uE.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var EE;
        null === (EE = this.loop) || void 0 === EE || EE.stop(), this.loop = null
      }
      findNearest(EE) {
        let mE = -1,
          XE = 1 / 0;
        for (let uE = 0; uE < this.lava.length; uE += 3) {
          const OE = this.lava[uE] - EE[0],
            pE = this.lava[uE + 1] - EE[1],
            lE = this.lava[uE + 2] - EE[2],
            UE = OE * OE + pE * pE + lE * lE;
          UE < XE && (XE = UE, mE = uE)
        }
        return mE < 0 ? null : {
          position: [this.lava[mE], this.lava[mE + 1], this.lava[mE + 2]],
          distance: Math.sqrt(XE)
        }
      }
    }
    var zU = XE(2770),
      QU = XE(64451);
    const SU = {
      "Grey Portal": "Gray"
    };
    for (const WU of cE.oc) SU[`${WU} Portal`] = WU;
    const iU = Object.keys(SU),
      sU = Object.fromEntries(iU.map((EE => [EE, (0, cE.y)(cE.r[`${(0,cE.ld)(SU[EE])}Team`])])));
    Object.fromEntries(iU.map((EE => [EE, cE.r[`${(0,cE.ld)(SU[EE])}UiText`]])));
    class RU {
      constructor(EE, mE) {
        this.presentation = EE, this.portal = mE, this.unlocked = void 0
      }
      RI(EE) {
        const mE = !1 === this.unlocked && EE;
        this.unlocked = EE, this.KI();
        const {
          min: XE,
          max: uE,
          unlockedBlock: OE
        } = this.portal;
        if (mE && this.presentation.hasChunk(...XE)) {
          const [EE, mE, pE] = sU[OE];
          this.presentation.playParticles({
            pos1: [...XE],
            pos2: uE.map((EE => EE + 1)),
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
              minColor: [EE, mE, pE, 1],
              maxColor: [Math.min(255, EE + 55), Math.min(255, mE + 55), Math.min(255, pE + 90), 1]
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
      KI() {
        var EE;
        const mE = this.unlocked ? this.portal.unlockedBlock : null !== (EE = this.portal.lockedBlock) && void 0 !== EE ? EE : "Light Gray Portal",
          {
            min: XE,
            max: uE
          } = this.portal;
        for (let OE = XE[0]; OE <= uE[0]; OE++)
          for (let EE = XE[1]; EE <= uE[1]; EE++)
            for (let pE = XE[2]; pE <= uE[2]; pE++) this.presentation.hasChunk(OE, EE, pE) && this.presentation.jT(OE, EE, pE) !== mE && this.presentation.cc(OE, EE, pE, mE)
      }
    }
    var BU = XE(1401),
      fU = XE(64927);
    XE(64920);
    const KU = {
        farming_1: {
          raises: EE => "NPC" === EE.type && "chef" === EE.variation,
          rise: .4
        },
        fishing_1: {
          raises: EE => "Draugr Warper" === EE.type,
          rise: .4
        }
      },
      gU = (EE, mE, XE, uE) => {
        let {
          localPlayerId: pE
        } = uE;
        const lE = new XO({
          translate: (EE, mE) => (0, IO.A)(JU.c.get().getCurrentLanguageCode(), EE, mE),
          translateWithIcons: (EE, mE) => (0, IO.s)(JU.c.get().getCurrentLanguageCode(), EE, mE),
          setMenuOpen: EE => {
            EE ? (0, YE.E)() : (0, YE.q)()
          },
          dismissMenu: YE.r,
          publishSkills: EE => {
            kE.n.DI(Gm, EE, !0)
          },
          publishQuests: EE => {
            kE.n.DI(km, EE, !0)
          },
          publishQuestNotification: EE => {
            kE.n.DI(rm, EE, !0)
          },
          publishDungeons: EE => {
            kE.n.DI(am, EE, !0)
          },
          publishCollections: EE => {
            kE.n.DI(JX, EE, !0)
          },
          publishMap: EE => {
            kE.n.DI(CE, EE, !0)
          },
          publishHud: EE => {
            kE.n.DI(tu, EE, !0)
          },
          publishPortalTransit: EE => {
            kE.n.DI(yX, EE, !0)
          },
          isLoadingScreenUp: () => pO.e.get("loadingOverlayVisible"),
          publishDailyReward: EE => {
            kE.n.DI(hX, EE, !0)
          },
          publishMailbox: EE => {
            kE.n.DI(iX, EE, !0)
          },
          publishQuestGraph: EE => {
            kE.n.DI(RX, EE, !0)
          },
          publishForge: EE => {
            kE.n.DI(tX, EE, !0)
          },
          publishSmuggler: EE => {
            kE.n.DI(Xu, EE, !0)
          },
          publishKeepersChair: EE => {
            kE.n.DI(Cu, EE, !0)
          },
          publishReachLog: EE => {
            kE.n.DI(cu, EE, !0)
          },
          publishLampLight: EE => {
            kE.n.DI(ou, EE, !0)
          },
          publishMagmaward: EE => {
            kE.n.DI(Tu, EE, !0)
          },
          publishGlowtide: EE => {
            kE.n.DI(bu, EE, !0)
          },
          publishGlowMeter: EE => {
            kE.n.DI(hu, EE, !0)
          },
          publishHushWait: EE => {
            kE.n.DI(zu, EE, !0)
          },
          publishPassage: EE => {
            kE.n.DI(pu, EE, !0)
          },
          publishTideCharts: EE => {
            kE.n.DI(Su, EE, !0)
          },
          publishRegulars: EE => {
            kE.n.DI(Wu, EE, !0)
          },
          publishHiddenWaters: EE => {
            kE.n.DI(Gu, EE, !0)
          },
          publishDialogue: EE => {
            kE.n.DI(nu, EE, !0)
          },
          publishAutographs: EE => {
            kE.n.DI(Zu, EE, !0)
          },
          onDailyRewardStarted: EE => {
            sE.playSound(pE, EE.day === zE ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (EE, mE) => {
            sE.playSound(pE, "exp_collect", .35, 1 + .6 * EE / (mE - 1)), kE.n.DI(jX, EE === mE - 1)
          },
          onDailyRewardItemLanded: EE => {
            sE.playSound(pE, "pickUp", .6, 1 + .15 * EE)
          },
          onMailboxStarted: () => {
            sE.playSound(pE, "rpgMetalClick", .6, 1), sE.playSound(pE, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            sE.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: yU.j,
          requestTracking: EE => {
            sE.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: EE
            })
          },
          requestDungeonEnter: (EE, mE) => {
            sE.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: EE,
              dungeonEnterDifficulty: mE
            })
          },
          requestQuestJump: EE => {
            sE.sendMessageToServer(BE, {
              devQuestsAction: "jump",
              devQuestsQuestId: EE
            })
          },
          requestQuestArrive: (EE, mE) => {
            sE.sendMessageToServer(BE, {
              devQuestsAction: "arrive",
              devQuestsQuestId: EE,
              devQuestsCompletes: mE
            })
          },
          requestForge: EE => {
            let {
              blade: mE,
              guard: XE,
              handle: uE
            } = EE;
            sE.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: mE,
              forgeGuard: XE,
              forgeHandle: uE
            })
          },
          requestDialogue: () => {
            sE.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (EE, mE) => {
            sE.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: EE,
              smugglerSlot: mE
            })
          },
          requestKeepersChairAim: EE => {
            sE.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: EE
            })
          },
          requestReachLogOpen: () => {
            sE.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: EE => {
            sE.sendMessageToServer("skyblockLampLightCommand", EE)
          },
          requestTravel: EE => {
            sE.sendMessageToServer("skyblockMapTravel", EE)
          }
        });
        let UE, DE, qE, IE, LE, ME, JE, TE, yE, bE, jE, QE, iE, sE, RE = null;
        const fE = KU[null !== XE && void 0 !== XE ? XE : ""],
          xE = (EE, mE) => {
            null !== fE && void 0 !== fE && fE.raises(mE) && sE.setNametagOffset(EE, fE.rise)
          },
          wE = new oU({
            getLocalHookPosition: () => {
              const EE = GE.getLocalHook();
              return null !== EE && sE.checkValid(EE) ? sE.Fy(EE) : null
            },
            playParticles: EE => {
              sE.playParticleEffect(EE)
            },
            vibrate: EE => {
              rE.i.play("fishBite", EE)
            },
            now: () => performance.now()
          }),
          GE = new MU({
            getLineOwner: EE => sE.checkValid(EE) ? sE.getLineOwner(EE) : null,
            isLocalPlayer: EE => sE.isLocalPlayer(EE),
            getHookPosition: EE => {
              const [mE, , XE] = sE.Fy(EE);
              return [mE, XE]
            },
            isHushWaiting: () => {
              var EE;
              return "waiting" === (null === (EE = lE.hushWait.getSnapshot()) || void 0 === EE ? void 0 : EE.phase)
            },
            onCastLanded: (EE, mE) => {
              lE.tideCharts.castLanded(EE, mE)
            },
            onLocalHookSettled: () => {
              wE.onLocalHookSettled()
            },
            onLocalWaitEnded: EE => {
              wE.onLocalWaitEnded(EE)
            },
            now: () => performance.now()
          }),
          ZE = new jU({
            now: () => performance.now(),
            playerPosition: () => sE.checkValid(pE) ? sE.Fy(pE) : null,
            play: (EE, mE, XE, uE, OE, lE) => sE.playSound(pE, EE, mE, 1, {
              Sm: XE,
              maxHearDist: uE,
              refDistance: OE
            }, lE)
          }),
          dE = new Map;
        let aE;
        return {
          plugins: {
            lavaParticles: (0, VE.e)(pE, (() => !ZE.listsLava))
          },
          onCreate: EE => {
            sE = EE, RE = new QU.SkyblockEntityFacing(EE, fE ? xE : null), lE.portalTransit.resumeArrival(null !== XE && void 0 !== XE ? XE : null), (null !== XE && void 0 !== XE ? XE : OE) === OE && (aE = kE.n.subscribe("appManagerUpdated|menuStack", (EE => {
              const mE = (0, BU.J)(EE);
              "inventory" === (null === mE || void 0 === mE ? void 0 : mE.menu) && "Workbench" === mE.opt && "cross_to_hub" === lE.quests.getTrackedQuestId() && sE.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [uE, OE] of Object.entries(null !== (mE = KE[null !== XE && void 0 !== XE ? XE : ""]) && void 0 !== mE ? mE : {})) {
              var mE;
              dE.set(uE, new RU({
                hasChunk: (mE, XE, uE) => EE.isBlockInLoadedChunk(mE, XE, uE),
                jT: (mE, XE, uE) => EE.blockIdToBlockName(EE.getBlockId(mE, XE, uE)),
                cc: (mE, XE, uE, OE) => {
                  EE.cc(mE, XE, uE, OE)
                },
                playParticles: mE => {
                  EE.playParticleEffect(mE)
                }
              }, OE))
            }
            iE = (0, zU.e)((EE => (0, zm.i)(EE) ? (0, zm.e)(EE) : null)), lE.resolveItemName = (mE, XE) => {
              const uE = EE.getItemStat(pE, mE, "displayName");
              return uE && "object" === typeof uE && "translationKey" in uE ? XE(uE.translationKey, (0, IO.r)(uE.params, TU.b.shown)) : "string" === typeof uE ? XE(uE) : mE
            }, lE.quests.notifications.onShown = EE => {
              "quest" === EE ? sE.playSound(pE, "magicAccent1", 1, 1) : "skillLevel" === EE ? sE.playSound(pE, "magicAccent1", 1, .6) : "landmark" === EE ? sE.playSound(pE, "trumpetFlare", 1, .6) : "npcNote" === EE ? sE.playSound(pE, "magicAccent2", .8, 1.1) : "started" === EE ? sE.playSound(pE, (0, IU.c)("bigDrumSwish"), 1, 1) : sE.playSound(pE, (0, IU.c)("rpgHandleSmallLeather"), 1, 1)
            }, lE.forge.onPartSelected = () => {
              sE.playSound(pE, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, lE.forge.onOpened = () => {
              ! function(EE) {
                EE.preloadSounds(LU(4, !0).map((EE => EE.sound)))
              }(EE)
            }, lE.forge.onForgeStarted = (mE, XE, uE) => function(EE, mE, XE, uE, OE) {
              const pE = [],
                lE = [],
                UE = XE => {
                  const uE = EE.playSound(mE, XE.gL ? (0, IU.c)(XE.sound) : XE.sound, XE.volume, XE.rate);
                  uE && (lE.push(uE), void 0 !== XE.cutAfter && pE.push(setTimeout((() => {
                    uE.fade(uE.getVolume(), 0, 300)
                  }), XE.cutAfter)))
                };
              for (const DE of LU(XE, uE)) OE ? pE.push(setTimeout((() => {
                UE(DE)
              }), Math.max(0, DE.beat - DE.lead / DE.rate))) : DE.beat !== xX && "magicAccent2" !== DE.sound && "trumpetFlare" !== DE.sound || UE(DE);
              return () => {
                for (const EE of pE) clearTimeout(EE);
                for (const EE of lE) EE.fade(EE.getVolume(), 0, 120)
              }
            }(EE, pE, mE, XE, uE), lE.smuggler.onBought = () => {
              (0, bU.c)(sE, pE)
            }, lE.compass.register(new eE(lE.map, !0)), lE.compass.register(new eE(lE.map, !1)), lE.compass.register(new PE(lE.map)), lE.compass.register(new oE((() => lE.quests.getSnapshot().compassTarget)));
            for (const XE of ["enemy", "npc"]) lE.compass.register(new AE(lE.map, XE, (mE => EE.checkValid(mE) ? EE.Fy(mE) : void 0), (mE => EE.isAlive(mE))))
          },
          onAfterRender: (EE, mE) => {
            const XE = sE.checkValid(pE) ? sE.Fy(pE) : null;
            lE.navigation.afterRender(XE, performance.now(), mE), lE.glowtide.afterRender(XE, mE.cameraHeading), lE.tideCharts.afterRender(XE), GE.afterRender()
          },
          onClose: () => {
            var EE, mE, XE, uE, OE, pE, CE, cE, ME, eE, AE, PE, oE, HE, hE;
            aE && kE.n.unsubscribe(aE), null === (EE = iE) || void 0 === EE || EE(), ZE.dispose(), null === (mE = RE) || void 0 === mE || mE.dispose(), GE.dispose(), lE.dispose(), null === (XE = UE) || void 0 === XE || XE(), null === (uE = DE) || void 0 === uE || uE(), null === (OE = qE) || void 0 === OE || OE(), null === (pE = IE) || void 0 === pE || pE(), null === (CE = LE) || void 0 === CE || CE(), null === (cE = JE) || void 0 === cE || cE(), null === (ME = undefined) || void 0 === ME || ME(), null === (eE = TE) || void 0 === eE || eE(), null === (AE = yE) || void 0 === AE || AE(), null === (PE = bE) || void 0 === PE || PE(), null === (oE = jE) || void 0 === oE || oE(), null === (HE = undefined) || void 0 === HE || HE(), null === (hE = QE) || void 0 === hE || hE()
          },
          onPlayerChangeBlock: (EE, mE, uE, OE, UE, DE) => {
            if (EE === pE && "Air" === DE) {
              const EE = sE.getClientOption(pE, "creative");
              lE.skills.predictBlock([mE, uE, OE], UE, EE);
              const DE = function(EE, mE) {
                  if ("hub" === mE || "farming_1" === mE || "mining_1" === mE) return !NE.has(EE) || "hub" !== mE && "mining_1" !== mE ? Object.hasOwn(WE, EE) ? WE[EE] : void 0 : gE
                }(UE, XE),
                qE = ("hub" === XE || "mining_1" === XE) && (cE.Nc.some((EE => EE === UE)) || Object.hasOwn(FE, UE) || "mining_1" === XE && "Block of Coal" === UE);
              EE || void 0 === DE && !qE || sE.cc(mE, uE, OE, null !== DE && void 0 !== DE ? DE : gE)
            }
          },
          onPlayerAttackEntity: (EE, mE) => {
            if (EE !== pE || "Player" !== sE.getEntityType(mE)) return;
            const [XE, uE, OE] = sE.Fy(mE);
            sE.burstParticlePreset("critical", [XE, uE + 1, OE], 10)
          },
          onChangeBlockFail: EE => {
            for (const {
                PO: mE
              }
              of EE) lE.skills.rejectBlock(mE)
          },
          onReceivedMessageFromServer: (EE, mE) => {
            if ("skyblockGatedPortal" === EE) {
              var XE;
              const [EE, uE] = mE;
              return void(null === (XE = dE.get(EE)) || void 0 === XE || XE.RI(uE))
            }
            if ("skyblockDailyReward" === EE) return void lE.dailyReward.RI(mE);
            if ("skyblockMailbox" === EE) return void lE.mailbox.RI(mE);
            if ("skyblockPortalTransit" === EE) return void lE.portalTransit.RI(mE);
            if ("skyblockLava" === EE) return void ZE.RI(mE);
            if ("skyblockForge" === EE) return void lE.forge.RI(mE);
            if ("skyblockMagmaward" === EE) return void lE.magmaward.RI(mE);
            if ("skyblockGlowtide" === EE) return void lE.glowtide.RI(mE);
            if ("skyblockGlowMeter" === EE) return void lE.glowMeter.RI(mE);
            if ("skyblockHushWait" === EE) return void lE.hushWait.RI(mE);
            if ("skyblockPassage" === EE) {
              const EE = mE;
              return lE.passage.RI(EE), lE.reachLog.receivePassagePhase(EE.passagePhase), bE ??= (0, HE.t)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: lE.passage.show
              }), void lE.keepersChair.receivePassage({
                keepersChairPassagePhase: EE.passagePhase,
                keepersChairPassageNextPhase: EE.passageNextPhase,
                keepersChairPassageTurnsInMs: EE.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === EE) {
              const EE = mE;
              return lE.tideCharts.RI(EE), void(EE.tideCharts.length > 0 && (jE ??= (0, HE.t)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: lE.tideCharts.show
              })))
            }
            if (EE === vE.A) {
              var uE;
              const {
                hookId: EE,
                waiting: XE
              } = mE;
              return void GE.hookWaiting(EE, null !== (uE = null === XE || void 0 === XE ? void 0 : XE.remainingMs) && void 0 !== uE ? uE : null)
            }
            if ("skyblockBiteTell" === EE) return void wE.receiveTell(mE);
            if ("skyblockSmuggler" === EE) return void lE.smuggler.RI(mE);
            if ("skyblockKeepersChair" === EE) return lE.keepersChair.RI(mE), void lE.lampLight.setAtChair(lE.keepersChair.isAtChair());
            if ("skyblockLampLight" === EE) {
              const EE = mE;
              var OE;
              if (lE.lampLight.RI(EE), EE.lampLightReleasing) yE ??= (0, HE.t)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  lE.lampLight.setRelease(!1)
                }
              });
              else null === (OE = yE) || void 0 === OE || OE(), yE = void 0;
              return
            }
            if ("skyblockRegulars" === EE) return void lE.regulars.RI(mE);
            if ("skyblockHiddenWaters" === EE) return void lE.hiddenWaters.RI(mE);
            if ("skyblockReachLog" === EE) return lE.reachLog.RI(mE), void(TE ??= (0, HE.t)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Mu
              },
              onClick: lE.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === EE) {
              for (const [EE, XE, uE, OE] of mE) sE.cc(EE, XE, uE, OE);
              return
            }
            if ("skyblockHud" === EE) lE.receiveHud(mE);
            else if ("skyblockMap" === EE) lE.map.RI(mE);
            else if (EE === nE.d) lE.skills.RI(mE);
            else if (EE === SE && "dialogue" === mE.kind) lE.dialogue.RI(mE);
            else if (EE === SE) lE.quests.RI(mE);
            else if ("skyblockDungeons" === EE) lE.dungeons.RI(mE);
            else if ("sbCollections" === EE) lE.collections.RI(mE);
            else if ("skyblockQuestGraph" === EE) lE.questGraph.RI(mE);
            else {
              if ("skyblockAutographs" !== EE) return;
              lE.autographs.RI(mE)
            }
            if (!DE && lE.map.getSnapshot().enabled) {
              const EE = (0, HE.t)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: lE.map.show
                }),
                mE = (0, YE.L)(lE.map.show);
              DE = () => {
                EE(), mE()
              }
            }!qE && lE.skills.getSnapshot().enabled && (qE = (0, HE.t)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: lE.skills.show
            })), !JE && lE.collections.getSnapshot().enabled && (JE = (0, HE.t)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: lE.collections.show
            })), !IE && lE.quests.getSnapshot().enabled && (IE = (0, HE.t)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: lE.quests.show
            })), !QE && lE.autographs.getSnapshot().enabled && (QE = (0, HE.t)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: lE.autographs.show
            }));
            const pE = lE.dungeons.getSnapshot().enabled;
            var CE;
            (qE || IE || pE) && ME !== pE && (ME = pE, null === (CE = LE) || void 0 === CE || CE(), LE = (0, HE.t)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: fU
              },
              disabled: !pE,
              panel: !0,
              onClick: lE.dungeons.show
            }));
            UE || (UE = (0, YE.P)((0, hE.createElement)(qU, {
              controller: lE
            }), {
              content: (0, hE.createElement)(CU, {
                controller: lE
              }),
              onClose: lE.close
            }))
          },
          KI: () => {
            var EE;
            for (const mE of dE.values()) mE.KI();
            ZE.KI(), null === (EE = RE) || void 0 === EE || EE.KI(), lE.skills.KI(), lE.quests.KI(), lE.dailyReward.KI(), lE.mailbox.KI(), lE.map.KI()
          }
        }
      }
  },
  65073: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      f: () => OE
    });
    var uE = XE(460);
    const OE = (0, uE.qb)([0, 0, -1]),
      pE = [{
        name: "S",
        bearing: (0, uE.qb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, uE.qb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: OE
      }, {
        name: "W",
        bearing: (0, uE.qb)([1, 0, 0])
      }]
  },
  64618: (EE, mE, XE) => {
    function uE(EE, mE, XE) {
      const uE = new Set,
        OE = new ResizeObserver(XE),
        pE = () => {
          const mE = new Set(document.querySelectorAll(EE));
          let pE = !1;
          for (const EE of uE) mE.has(EE) || (OE.unobserve(EE), uE.delete(EE), pE = !0);
          for (const EE of mE) uE.has(EE) || (OE.observe(EE), lE.observe(EE, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), uE.add(EE));
          pE && XE()
        },
        lE = new MutationObserver((mE => {
          mE.some((EE => "attributes" === EE.type)) && XE(), mE.some((mE => function(EE, mE, XE) {
            if ("childList" !== EE.type) return !1;
            for (const uE of EE.addedNodes)
              if (uE instanceof Element && (uE.matches(mE) || uE.querySelector(mE))) return !0;
            for (const uE of EE.removedNodes)
              if (uE instanceof Element)
                for (const EE of XE)
                  if (uE.contains(EE)) return !0;
            return !1
          }(mE, EE, uE))) && pE()
        }));
      lE.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const UE of mE) OE.observe(UE);
      return window.addEventListener("resize", XE), pE(), XE(), () => {
        OE.disconnect(), lE.disconnect(), window.removeEventListener("resize", XE)
      }
    }
    XE.d(mE, {
      e: () => uE
    })
  },
  65075: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      f: () => pE
    });
    var uE = XE(65073);

    function OE(EE, mE, XE) {
      return [100 * (XE.mapMaxX - EE) / (XE.mapMaxX - XE.mapMinX), 100 * (mE - XE.mapMinZ) / (XE.mapMaxZ - XE.mapMinZ)]
    }

    function pE(EE, mE, XE, pE) {
      const [lE, UE] = OE(EE, mE, pE), DE = uE.f - XE;
      return {
        rotation: DE,
        transform: `rotate(${DE}rad) translate(-${lE}%, -${UE}%)`
      }
    }
  },
  12769: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE,
      i: () => DE
    });
    var uE = XE(25),
      OE = XE(1817),
      pE = XE(129);
    const lE = {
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

    function UE() {
      return (0, pE.isMobile)() && "function" === typeof navigator.vibrate
    }
    const DE = new class {
      constructor(EE) {
        this.deps = EE, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(EE, mE) {
        var XE;
        if (!this.deps.enabled()) return;
        const uE = lE[EE],
          OE = null !== mE && void 0 !== mE ? mE : uE.pattern;
        if (null === OE) return void console.warn("No vibration pattern for", EE);
        const pE = this.deps.now();
        pE - this.lastAnyAt < 40 && uE.priority < this.playingPriority || pE - (null !== (XE = this.lastAt.get(EE)) && void 0 !== XE ? XE : -1 / 0) < uE.minGapMs || pE < this.playingUntil && uE.priority < this.playingPriority || (this.lastAt.set(EE, pE), this.lastAnyAt = pE, this.playingUntil = pE + OE.reduce(((EE, mE) => EE + mE), 0), this.playingPriority = uE.priority, this.deps.vibrate(OE))
      }
    }({
      vibrate: EE => {
        navigator.vibrate([...EE])
      },
      now: () => performance.now(),
      enabled: () => UE() && uE.e.get("isTouchScreen") && uE.e.get("clientEscMenuOptions").vibration && !(0, OE.e)()
    })
  },
  64623: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => ME
    });
    var uE = XE(939),
      OE = XE(53591);
    const pE = 1.2,
      lE = {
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
        oC: .5,
        NXE: !1
      },
      UE = {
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
        oC: .5,
        NXE: !1
      },
      DE = {
        physicsBodyDimensions: {
          width: uE.f.zL,
          height: uE.f.QL
        },
        hitBoxDimensions: {
          width: uE.f.zL + .4,
          height: uE.f.QL + .6
        },
        eyeHeight: uE.f.QL * uE.f.playerEyeToHeightRatio,
        rideHeight: uE.f.QL - .3,
        oC: .5,
        NXE: !1
      },
      qE = {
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
        oC: .5,
        NXE: !1
      },
      CE = {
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
        oC: .5,
        NXE: !1
      },
      IE = {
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
        oC: .5,
        NXE: !1
      },
      cE = {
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
        oC: .5,
        NXE: !1
      },
      LE = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: uE.f.zL,
            height: uE.f.QL
          },
          hitBoxDimensions: {
            width: uE.f.zL + .4,
            height: uE.f.QL + .6
          },
          eyeHeight: uE.f.QL * uE.f.playerEyeToHeightRatio,
          rideHeight: uE.f.QL - .1,
          oC: OE.d.oC,
          NXE: !0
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        Camel: {
          modelScale: pE,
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        "Cave Golem": lE,
        "Draugr Zombie": {
          ...DE,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": DE,
        "Frost Golem": lE,
        "Frost Zombie": {
          ...DE,
          defaultPose: "zombie"
        },
        "Frost Skeleton": DE,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: uE.f.zL,
            height: uE.f.QL
          },
          hitBoxDimensions: {
            width: uE.f.zL + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          oC: .5,
          NXE: !1
        },
        Wolf: qE,
        Bear: CE,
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
          oC: .5,
          NXE: !1
        },
        Stag: IE,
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
          oC: .5,
          NXE: !1
        },
        Gorilla: cE,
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
          oC: .5,
          NXE: !1
        },
        "Draugr Huntress": DE,
        "Magma Golem": lE,
        "Spirit Golem": lE,
        "Spirit Wolf": qE,
        "Spirit Bear": CE,
        "Spirit Stag": IE,
        "Spirit Gorilla": cE,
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: uE.f.zL,
            height: uE.f.QL
          },
          hitBoxDimensions: {
            width: uE.f.zL + .4,
            height: uE.f.QL + .6
          },
          eyeHeight: uE.f.QL * uE.f.playerEyeToHeightRatio,
          rideHeight: uE.f.QL - .1,
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: uE.f.zL,
            height: uE.f.QL
          },
          hitBoxDimensions: {
            width: uE.f.zL + .4,
            height: uE.f.QL + .6
          },
          eyeHeight: uE.f.QL * uE.f.playerEyeToHeightRatio,
          rideHeight: uE.f.QL - .1,
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        Zombie: {
          ...DE,
          defaultPose: "zombie"
        },
        Skeleton: DE,
        Mummy: {
          ...DE,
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        "Iron Guardian": UE,
        "Gold Guardian": UE,
        "Diamond Guardian": UE,
        "Moonstone Guardian": UE,
        "Iron Goofy Golem": UE,
        "Gold Goofy Golem": UE,
        "Diamond Goofy Golem": UE,
        "Moonstone Goofy Golem": UE,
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
          oC: .5,
          NXE: !1
        }
      };

    function ME(EE) {
      return LE[EE]
    }
  },
  9835: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = {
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
  13100: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      d: () => uE
    });
    const uE = "skyblockSkills",
      OE = "skills_test_gym"
  },
  65091: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  65099: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  65105: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  65108: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  65113: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  65119: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  65124: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  65133: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  65142: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  65148: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  65155: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  65164: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  65168: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  65170: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);