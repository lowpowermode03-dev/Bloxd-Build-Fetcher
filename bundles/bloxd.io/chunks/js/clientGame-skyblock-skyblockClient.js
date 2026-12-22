export const id = 33;
export const ids = [33, 68];
export const modules = {
  42453: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => eF,
      f: () => vF,
      g: () => CF,
      j: () => MF,
      n: () => AF,
      q: () => QF,
      u: () => bF
    });
    var EF = yF(39270),
      VF = yF(4263),
      UF = yF(4271),
      ZF = yF(12743),
      pF = yF(1920),
      uF = yF(6615),
      HF = yF(70),
      NF = yF(87),
      rF = yF(1343);

    function AF() {
      var FF;
      return (0, pF.g)(VF.c, (0, VF.z)()), (0, rF.jsx)(rF.Fragment, {
        children: null === (FF = (0, VF.z)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function CF(FF) {
      var LF;
      let {
        show: yF
      } = FF;
      (0, pF.g)(VF.c, (0, VF.z)());
      const uF = null === (LF = (0, VF.z)()) || void 0 === LF ? void 0 : LF.menu;
      return (0, HF.useEffect)((() => {
        var FF;
        yF || (null === uF || void 0 === uF || null === (FF = uF.onClose) || void 0 === FF || FF.call(uF), (0, UF.k)())
      }), [yF, uF]), (0, HF.useEffect)((() => yF ? (0, ZF.e)(UF.r, UF.f) : void 0), [yF]), (0, rF.jsx)(EF.b, {
        showing: yF,
        globallyUniqueKey: "clientGameMenu",
        children: null === uF || void 0 === uF ? void 0 : uF.content
      })
    }
    const JF = new Map;

    function GF(FF) {
      let LF = JF.get(FF);
      return LF || (LF = new uF.c, JF.set(FF, LF)), LF
    }

    function eF(FF) {
      let {
        placement: LF = "bottom"
      } = FF;
      const yF = (0, HF.useRef)(null);
      return (0, HF.useLayoutEffect)((() => GF(LF).claim(yF.current)), [LF]), (0, rF.jsx)("div", {
        ref: yF,
        id: `clientGameHud-${LF}`,
        style: {
          display: "contents"
        }
      })
    }

    function bF(FF) {
      return (0, uF.e)(GF(FF))
    }

    function vF(FF) {
      let {
        children: LF,
        placement: yF = "bottom"
      } = FF;
      const EF = bF(yF);
      return EF ? (0, NF.createPortal)(LF, EF) : null
    }
    const QF = new uF.c;

    function MF() {
      const FF = (0, uF.e)(QF);
      return (0, rF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, rF.jsx)(eF, {
          placement: "topCentre"
        })
      })
    }
  },
  7802: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => eF,
      g: () => bF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(1469),
      pF = yF(7808),
      uF = yF(2597),
      HF = yF(4224),
      NF = yF(7816),
      rF = yF(1343);
    const AF = new WeakMap;
    let CF = 0;

    function JF(FF) {
      let LF = AF.get(FF);
      return void 0 === LF && (LF = CF++, AF.set(FF, LF)), LF
    }

    function GF(FF) {
      let {
        piece: LF
      } = FF;
      return "space" === LF.kind ? (0, rF.jsx)(rF.Fragment, {
        children: LF.text
      }) : (0, rF.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${LF.delayMs}ms`
        },
        children: (0, rF.jsx)(pF.b, {
          text: "icon" === LF.kind ? `[[${LF.icon}]]` : LF.text
        })
      })
    }

    function eF(FF) {
      let {
        display: LF
      } = FF;
      const {
        selectedLanguage: yF
      } = (0, ZF.H)(), EF = (0, UF.useMemo)((() => (0, NF.e)((0, NF.f)(LF).plan.pieces)), [LF, yF.code]);
      return (0, rF.jsxs)("div", {
        className: VF()("Dialogue", {
          DialogueAnimateIn: !1 !== LF.animateIn
        }),
        children: [LF.speakerName && (0, rF.jsx)(uF.b, {
          text: LF.speakerName,
          className: "DialogueSpeaker"
        }), (0, rF.jsx)("p", {
          className: "DialogueLine",
          children: EF.map(((FF, LF) => 1 === FF.length && "space" === FF[0].kind ? FF[0].text : (0, rF.jsx)("span", {
            className: "DialogueGlue",
            children: FF.map(((FF, LF) => (0, rF.jsx)(GF, {
              piece: FF
            }, LF)))
          }, LF)))
        })]
      })
    }
    const bF = (0, UF.memo)((function() {
      const FF = (0, HF.j)("dialogue");
      return (0, rF.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: FF && (0, rF.jsx)(eF, {
          display: FF
        }, JF(FF))
      })
    }))
  },
  7808: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF
    });
    var EF = yF(70),
      VF = yF(430),
      UF = yF(2783),
      ZF = yF(1343);

    function pF(FF) {
      let {
        text: LF
      } = FF;
      const yF = [];
      let pF = "";
      return (0, VF.Bc)(LF).forEach(((FF, LF) => {
        if ("string" === typeof FF || !(0, UF.g)(FF.icon)) return void(pF += "string" === typeof FF ? FF : FF.icon);
        const VF = Math.max(0, pF.trimEnd().search(/\S{1,12}$/));
        yF.push((0, ZF.jsxs)(EF.Fragment, {
          children: [pF.slice(0, VF), (0, ZF.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [pF.slice(VF), (0, ZF.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": FF.icon,
              children: (0, ZF.jsx)(UF.d, {
                itemName: FF.icon,
                amount: 0
              })
            })]
          })]
        }, LF)), pF = ""
      })), yF.push(pF), (0, ZF.jsx)(ZF.Fragment, {
        children: yF
      })
    }
  },
  39270: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(6991),
      VF = yF(6981);

    function UF(FF) {
      let {
        children: LF,
        showing: yF,
        globallyUniqueKey: UF,
        alwaysMountChildren: ZF = !1,
        doGameplayStartStopOnShow: pF = !0,
        keepsMovement: uF = !1
      } = FF;
      return (0, VF.c)(!0, yF, UF, uF), (0, EF.e)(pF, yF), yF || ZF ? LF : null
    }
  },
  13025: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => AF,
      C: () => GF,
      G: () => RF,
      J: () => qF,
      K: () => gF,
      L: () => eF,
      O: () => kF,
      S: () => JF,
      d: () => aF,
      g: () => wF,
      h: () => CF,
      j: () => QF,
      k: () => MF,
      o: () => NF,
      s: () => uF,
      u: () => HF,
      w: () => rF
    });
    var EF = yF(70),
      VF = yF(4973),
      UF = yF(4380),
      ZF = yF(22),
      pF = yF(6592);
    const uF = 8,
      HF = "InGameHeaderContainer",
      NF = "TopLeftStack",
      rF = `.${HF}, .${NF}`,
      AF = "TopRightElements",
      CF = "--InGameHeaderRowsHeight";

    function JF(FF, LF, yF) {
      const EF = new ResizeObserver((() => {
        const EF = `${FF.offsetHeight}px`;
        LF.style.getPropertyValue(yF) !== EF && LF.style.setProperty(yF, EF)
      }));
      return EF.observe(FF), () => {
        EF.disconnect(), LF.style.removeProperty(yF)
      }
    }
    const GF = "TopRightAlerts";

    function eF(FF) {
      const [LF] = (0, VF.b)(), [yF, UF] = (0, EF.useState)(!1);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const LF = document.querySelector(rF),
          yF = document.querySelector(`.${AF}`),
          EF = () => {
            const EF = FF.getBoundingClientRect(),
              VF = LF ? LF.getBoundingClientRect().right : 0,
              ZF = yF ? yF.getBoundingClientRect().left : window.innerWidth,
              pF = EF.left < VF + uF,
              HF = EF.right > ZF - uF;
            UF(pF || HF)
          };
        EF();
        const VF = new ResizeObserver(EF);
        return VF.observe(FF), LF && VF.observe(LF), yF && VF.observe(yF), () => {
          VF.disconnect()
        }
      }), [FF, LF]), yF
    }
    const bF = `.InGameUi .${HF}, .InGameUi .${NF}`,
      vF = [bF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      QF = `.InGameUi .${AF}`,
      MF = `${QF} .${pF.b}`,
      wF = "cornerPushed",
      aF = 1e3;

    function RF(FF, LF, yF) {
      for (const EF of yF) LF.includes(EF) || FF.observe(EF);
      for (const EF of LF) yF.includes(EF) || FF.unobserve(EF);
      return yF
    }

    function qF(FF, LF) {
      return fF(FF).some((FF => tF(FF, LF)))
    }

    function gF(FF, LF) {
      return fF(FF).some((FF => {
        var yF;
        return FF.getBoundingClientRect().bottom > LF.top && 0 !== (null === (yF = FF.closest(`.${pF.g}-exit`)) || void 0 === yF ? void 0 : yF.getBoundingClientRect().height) && tF(FF, LF)
      }))
    }

    function fF(FF) {
      return Array.from(FF.querySelectorAll(`:scope > .${pF.g} .NotificationToast`))
    }

    function tF(FF, LF) {
      const yF = FF.getBoundingClientRect(),
        EF = new DOMMatrixReadOnly(getComputedStyle(FF).transform).m41;
      return yF.width > 0 && LF.left < yF.right - EF + uF && LF.right > yF.left - EF - uF
    }
    const XF = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function kF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        VF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pF, HF] = (0, EF.useState)(XF), NF = (0, EF.useRef)(null);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const EF = new ResizeObserver((() => {
          JF()
        }));
        EF.observe(FF), LF && LF !== FF && EF.observe(LF);
        let pF = [],
          rF = null;

        function AF(FF, LF, yF) {
          HF((EF => EF.top === FF && EF.bottom === LF && EF.belowToasts === yF ? EF : {
            top: FF,
            bottom: LF,
            belowToasts: yF
          }))
        }

        function CF(FF) {
          var yF, EF;
          const VF = null !== (yF = null === LF || void 0 === LF || null === (EF = LF.offsetParent) || void 0 === EF ? void 0 : EF.getBoundingClientRect().top) && void 0 !== yF ? yF : 0;
          return Math.ceil(FF + uF / 2) - Math.round(VF)
        }

        function JF() {
          var LF;
          const UF = FF.getBoundingClientRect(),
            ZF = Math.ceil(UF.bottom),
            HF = function() {
              var FF, LF;
              const yF = vF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              rF = VF ? document.querySelector(MF) : null;
              const UF = null === (FF = rF) || void 0 === FF ? void 0 : FF.closest(QF),
                ZF = null === (LF = rF) || void 0 === LF ? void 0 : LF.closest(`.${GF}`);
              return pF = RF(EF, pF, rF && UF && ZF ? [...yF, rF, UF, ZF] : yF), yF
            }(),
            NF = function(FF) {
              if (!rF) return null;
              const LF = rF.getBoundingClientRect();
              return LF.height <= 0 ? null : qF(rF, FF) ? CF(LF.bottom) : null
            }(UF),
            JF = HF.filter((FF => {
              const LF = FF.getBoundingClientRect();
              return LF.width > 0 && LF.height > 0 && UF.left < LF.right + uF && UF.right > LF.left - uF
            }));
          if (0 === JF.length && !yF) return void AF(null, ZF, NF);
          const eF = HF.find((FF => FF.matches(bF)));
          AF(CF(Math.max(null !== (LF = null === eF || void 0 === eF ? void 0 : eF.getBoundingClientRect().bottom) && void 0 !== LF ? LF : 0, ...JF.map((FF => FF.getBoundingClientRect().bottom)))), ZF, NF)
        }
        NF.current = JF;
        const eF = setInterval(JF, aF);
        JF(), window.addEventListener("resize", JF);
        const wF = (0, ZF.l)(UF.f, JF);
        return () => {
          NF.current = null, EF.disconnect(), clearInterval(eF), window.removeEventListener("resize", JF), wF()
        }
      }), [FF, LF, yF, VF]), (0, EF.useLayoutEffect)((() => {
        var FF;
        null === (FF = NF.current) || void 0 === FF || FF.call(NF)
      }), [pF.top, pF.belowToasts]), pF
    }
  },
  12743: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      e: () => VF
    });
    let EF = null;
    const VF = function(FF) {
        const LF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EF = LF, () => {
          EF === LF && (EF = null)
        }
      },
      UF = () => {
        var FF;
        return null !== (FF = EF) && void 0 !== FF && FF.canCycle() ? EF.cycle : null
      }
  },
  65654: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    class EF {
      constructor(FF, LF, yF) {
        this.Hr = FF, this.beforeOpen = LF, this.afterClose = yF, this.open = !1, this.yJ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.yJ && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(FF) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(FF)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.yJ = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.yJ || (this.snapshot = this.buildSnapshot(), this.Hr(this.snapshot))
      }
    }
  },
  65310: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      SkyblockEntityFacing: () => pF,
      needsSkyblockEntityFacing: () => ZF
    });
    var EF = yF(693),
      VF = yF(3889),
      UF = yF(54229);

    function ZF(FF, LF) {
      if (FF.metaInfo === EF.d || "Iron Guardian" === FF.type || "Gold Guardian" === FF.type) return !0;
      if ("Pig" === FF.type) return "sitting" === FF.pose;
      if ("Person" !== FF.meshKind || void 0 === FF.meshOpts) return !1;
      let yF = null === LF || void 0 === LF ? void 0 : LF.get(FF.meshOpts);
      if (void 0 === yF) {
        var UF, ZF;
        const EF = (0, VF.e)(FF);
        yF = !1, "pig_napoleon" === (null === EF || void 0 === EF || null === (UF = EF.opts.textures) || void 0 === UF ? void 0 : UF.head) ? yF = !0 : "npc_pig_head" === (null === EF || void 0 === EF || null === (ZF = EF.opts.textures) || void 0 === ZF ? void 0 : ZF.head) && (yF = "sitting" === EF.opts.pose || "sitting"), LF && (LF.size >= 256 && LF.clear(), LF.set(FF.meshOpts, yF))
      }
      return "sitting" === yF ? "sitting" === FF.pose : yF
    }(0, UF.f)("skyblock", ((FF, LF) => {
      LF.setFacingTolerance(ZF(FF) ? 0 : null)
    }));
    class pF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = FF, this.alsoVisit = LF, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = FF => {
          var LF;
          const yF = this.api.getEntityInfo(FF);
          yF && (ZF(yF, this.meshFacingCache) && (this.api.setFacingTolerance(FF, 0), this.nextFacing.add(FF)), null === (LF = this.alsoVisit) || void 0 === LF || LF.call(this, FF, yF))
        }
      }
      Kr() {
        const {
          api: FF
        } = this, LF = this.nextFacing;
        FF.forEachEntity(this.visit);
        for (const yF of this.facing) LF.has(yF) || FF.setFacingTolerance(yF, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = LF
      }
      dispose() {
        for (const FF of this.facing) this.api.setFacingTolerance(FF, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  65948: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => Wp
    });
    var EF = yF(45394);
    const VF = "island";
    var UF = yF(65930);

    function ZF(FF, LF, yF) {
      const EF = "local" === LF,
        ZF = FF.background,
        uF = LF => ZF ? (0, UF.e)(LF[0] - FF.mapOrigin[0], LF[2] - FF.mapOrigin[2], ZF.bounds) : [50, 50],
        HF = (FF.insideDungeon ? [] : FF.landmarks).map((FF => {
          var LF, EF;
          return {
            id: FF.id,
            name: yF(FF.visited && FF.nameKey ? null !== (LF = FF.mapLabelKey) && void 0 !== LF ? LF : FF.nameKey : "skyblockGame:mapUnknown"),
            icon: FF.visited && null !== (EF = FF.icon) && void 0 !== EF ? EF : "unknown",
            visited: FF.visited,
            current: !1,
            position: uF(FF.position),
            travelKind: "landmark",
            travelId: FF.id
          }
        })),
        NF = FF.zones.map((LF => {
          var EF;
          return {
            id: LF.id,
            name: yF(LF.visited && LF.nameKey ? LF.nameKey : "skyblockGame:mapUnknown"),
            icon: LF.visited && null !== (EF = LF.icon) && void 0 !== EF ? EF : "unknown",
            visited: LF.visited,
            current: LF.id === FF.zoneId,
            position: LF.position,
            thumbnail: LF.visited ? LF.id : void 0,
            travelKind: "zone",
            travelId: LF.id
          }
        })),
        rF = FF.insideDungeon || !ZF ? [] : FF.portals.map((FF => {
          var LF;
          return {
            id: FF.id,
            name: yF(null !== (LF = FF.nameKey) && void 0 !== LF ? LF : "skyblockGame:mapUnknown"),
            icon: FF.visited ? "dungeons" === FF.destination ? "portal_orange" : "portal" : "unknown",
            visited: FF.visited,
            current: !1,
            position: uF(FF.position),
            colour: FF.colour,
            travelKind: "zone",
            travelId: FF.destination
          }
        })),
        AF = EF ? HF : NF,
        CF = AF.filter((FF => FF.visited)).length,
        JF = ZF ? (ZF.bounds.mapMaxX - ZF.bounds.mapMinX) / (ZF.bounds.mapMaxZ - ZF.bounds.mapMinZ) : 2,
        GF = ZF ? JSON.stringify([ZF.bounds, FF.mapOrigin]) : "";
      return {
        local: EF,
        points: AF,
        portals: EF ? rF : [],
        progress: AF.length ? yF("skyblockGame:mapDiscovered", {
          current: String(CF),
          total: String(AF.length)
        }) : null,
        percent: AF.length ? 100 * CF / AF.length : 0,
        canTravel: [...AF, ...EF ? rF : []].some((FF => FF.visited && !FF.current)),
        noLandmarks: EF && !FF.insideDungeon && 0 === HF.length,
        background: ZF ? {
          imageKey: ZF.imageKey,
          fallbackImageKey: FF.zoneId,
          geometryKey: GF,
          label: yF(ZF.labelKey),
          colour: ZF.backgroundColour,
          ratio: JF
        } : null,
        connections: pF(FF.zones),
        minimap: ZF ? {
          imageKey: ZF.imageKey,
          fallbackImageKey: FF.zoneId,
          geometryKey: GF,
          label: yF(ZF.labelKey),
          colour: ZF.backgroundColour,
          caption: yF(FF.zoneId === VF ? "skyblockGame:zoneIsland" : ZF.labelKey),
          width: (ZF.bounds.mapMaxX - ZF.bounds.mapMinX) / ZF.minimapSpan * 100 + "%",
          height: (ZF.bounds.mapMaxZ - ZF.bounds.mapMinZ) / ZF.minimapSpan * 100 + "%",
          markers: [...HF, ...rF]
        } : null
      }
    }

    function pF(FF) {
      const LF = new Set;
      return FF.flatMap((yF => yF.connections.flatMap((EF => {
        const VF = FF.find((FF => FF.id === EF)),
          UF = [yF.id, EF].sort().join("|");
        return !VF || LF.has(UF) ? [] : (LF.add(UF), [{
          id: `${yF.id}-${EF}`,
          start: yF.position,
          end: VF.position,
          explored: yF.visited && VF.visited
        }])
      }))))
    }
    var uF = yF(65654);
    class HF extends uF.e {}
    const NF = "skyblockMapView";
    class rF extends HF {
      constructor(FF, LF, yF) {
        let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          ZF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(FF, VF, UF), this.requestTravel = LF, this.translate = yF, this.now = ZF, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = FF => {
          this.tab = FF, this.feedbackKey = "", this.emit()
        }, this.travel = (FF, LF) => {
          if (!this.map || this.pending || this.yJ) return;
          const yF = ("zone" === FF ? this.map.zones : this.map.landmarks).find((FF => FF.id === LF));
          if (yF) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in yF && !yF.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (yF.visited)
              if ("zone" === FF && LF === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const yF = ++this.nextRequestId;
                this.pending = {
                  requestId: yF,
                  expiresAt: this.now() + EF.c
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: FF,
                  mapTravelTargetId: LF,
                  mapTravelRequestId: yF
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
      setTranslator(FF) {
        this.translate = FF, this.emit()
      }
      Ir(FF) {
        var LF;
        if (!this.yJ)
          if ("entities" !== FF.kind)
            if ("open" !== FF.kind) {
              var yF, EF;
              if ("snapshot" === FF.kind)(null === (yF = FF.snapshot) || void 0 === yF ? void 0 : yF.zoneId) !== (null === (EF = this.map) || void 0 === EF ? void 0 : EF.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = FF.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === FF.kind) {
                var VF;
                FF.requestId === (null === (VF = this.pending) || void 0 === VF ? void 0 : VF.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (FF.requestId === (null === (LF = this.pending) || void 0 === LF ? void 0 : LF.requestId)) {
                var UF;
                this.pending = null, this.feedbackKey = null !== (UF = FF.errorKey) && void 0 !== UF ? UF : "", null === FF.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = FF.entities
      }
      Kr() {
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
          presentation: this.map ? ZF(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var AF = yF(439);
    const CF = 67.5 * Math.PI / 180;

    function JF(FF, LF) {
      const yF = Math.abs(FF);
      if (yF > CF || LF.trackHalfWidth <= 0) return null;
      const EF = LF.trackHalfWidth,
        VF = LF.screenHalfWidth / (LF.tanHalfFovX * Math.max(.5, Math.cos(LF.pitch))),
        UF = Math.min(Math.atan(.6 * EF / VF), .75 * CF),
        ZF = VF * Math.tan(UF);
      let pF;
      if (yF <= UF) pF = VF * Math.tan(yF);
      else {
        const FF = CF - UF,
          LF = Math.max(0, VF * FF / (Math.cos(UF) ** 2 * (EF - ZF)) - 1),
          uF = (yF - UF) / FF;
        pF = ZF + (EF - ZF) * (1 + LF) * uF / (1 + LF * uF)
      }
      return 50 + Math.sign(FF) * pF * 50 / EF
    }
    class GF {
      constructor(FF, LF) {
        this.map = FF, this.visited = LF, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = LF ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const FF = this.map.getSnapshot().map;
        return !FF || FF.insideDungeon ? [] : FF.landmarks.filter((FF => FF.visited === this.visited)).map((FF => {
          var LF, yF;
          return {
            id: `landmark:${FF.id}`,
            position: FF.position,
            icon: null !== (LF = FF.icon) && void 0 !== LF ? LF : "unknown",
            nameKey: null !== (yF = FF.nameKey) && void 0 !== yF ? yF : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class eF {
      constructor(FF, LF, yF, EF) {
        this.map = FF, this.kind = LF, this.position = yF, this.alive = EF, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = LF, this.range = "enemy" === LF ? 48 : 64, this.limit = 12
      }
      YM(FF) {
        if ("enemy" !== this.kind || this.alive(FF.wU)) return this.position(FF.wU)
      }
      getPoints() {
        const FF = [];
        for (const EF of this.map.getEntities()) {
          if (EF.kind !== this.kind || "enemy" === this.kind && !this.alive(EF.compassEntityId)) continue;
          const VF = this.position(EF.compassEntityId);
          var LF, yF;
          if (VF) FF.push({
            id: `${this.kind}:${EF.compassEntityId}`,
            wU: EF.compassEntityId,
            kind: this.kind,
            icon: null !== (LF = EF.icon) && void 0 !== LF ? LF : EF.npcSkin ? `npc_${EF.npcSkin}` : this.kind,
            displayName: EF.displayName,
            position: VF,
            nameKey: null !== (yF = EF.nameKey) && void 0 !== yF ? yF : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return FF
      }
    }
    class bF {
      constructor(FF) {
        this.map = FF, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const FF = this.map.getSnapshot().map;
        return !FF || FF.insideDungeon ? [] : FF.portals.map((FF => {
          var LF;
          return {
            id: "portal:" + FF.id,
            kind: "portal",
            position: FF.position,
            nameKey: null !== (LF = FF.nameKey) && void 0 !== LF ? LF : "skyblockGame:compassUnvisitedZone",
            icon: FF.visited ? "dungeons" === FF.destination ? "portal_orange" : "portal" : "unknown",
            colour: FF.colour
          }
        }))
      }
    }
    class vF {
      constructor(FF) {
        this.target = FF, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const FF = this.target();
        return FF ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: FF.position,
          nameKey: FF.nameKey
        }] : []
      }
    }

    function QF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.position;
      const VF = EF[0] - LF[0],
        UF = EF[2] - LF[2];
      return {
        ...FF,
        position: EF,
        offset: AF.b.computeShortestRotation(yF, (0, AF.sb)([VF, 0, UF])),
        distance: Math.hypot(VF, EF[1] - LF[1], UF)
      }
    }
    let MF;

    function wF(FF, LF) {
      var yF;
      return (null === (yF = MF) || void 0 === yF ? void 0 : yF.locale) !== LF && (MF = {
        locale: LF,
        near: new Intl.NumberFormat(LF, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(LF, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (FF < 10 ? MF.near : MF.far).format(FF)
    }
    class aF {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(FF) {
        return this.providers.set(FF.id, FF), this.refreshAt = 0, () => {
          this.providers.get(FF.id) === FF && (this.providers.delete(FF.id), this.refreshAt = 0)
        }
      }
      frame(FF, LF, yF) {
        if (yF >= this.refreshAt) {
          this.refreshAt = yF + 200, this.candidates = [];
          for (const LF of this.providers.values()) {
            if (!LF.enabled) continue;
            const yF = LF.getPoints().map((LF => {
              const yF = LF.position;
              return {
                point: LF,
                distance: Math.hypot(yF[0] - FF[0], yF[1] - FF[1], yF[2] - FF[2])
              }
            })).filter((FF => FF.distance <= LF.range)).sort(((FF, LF) => FF.distance - LF.distance)).slice(0, LF.limit);
            for (const {
                point: FF
              }
              of yF) this.candidates.push({
              provider: LF,
              point: FF
            })
          }
        }
        const EF = [];
        for (const {
            point: VF,
            provider: UF
          }
          of this.candidates) {
          if (!UF.enabled) continue;
          const yF = UF.YM ? UF.YM(VF) : VF.position;
          if (yF) {
            const UF = QF(VF, FF, LF, yF);
            Math.abs(UF.offset) <= CF && EF.push(UF)
          }
        }
        return EF
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var RF = yF(4271),
      qF = yF(70);
    const gF = [{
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
      fF = gF.length;

    function tF(FF) {
      return FF >= fF ? 1 : FF + 1
    }
    const XF = "skyblockQuests",
      kF = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      PF = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function nF(FF) {
      let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const yF = Math.max(0, Math.floor(FF)),
        EF = Math.floor(yF % 1e3 / 100),
        VF = Math.floor(yF / 1e3),
        UF = VF % 60,
        ZF = Math.floor(VF / 60),
        pF = ZF % 60,
        uF = Math.floor(ZF / 60),
        HF = FF => FF < 10 ? `0${FF}` : String(FF),
        NF = LF ? `.${EF}` : "";
      return uF > 0 ? `${uF}:${HF(pF)}:${HF(UF)}${NF}` : `${pF}:${HF(UF)}${NF}`
    }
    const IF = "skyblockDevQuests",
      DF = "none",
      WF = {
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
      KF = "Compressed Messy Stone",
      cF = {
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
      mF = ["Stone", "Diorite", "Andesite", "Granite"],
      hF = new Set(mF),
      zF = (Object.keys(cF), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const BF = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function oF(FF, LF) {
      const yF = Math.floor(5 * FF / (2 * LF + 1));
      return Math.min(4, Math.max(0, yF))
    }
    var sF = yF(727);
    var SF = yF(13290);
    var lF = yF(65265),
      OF = yF(4263),
      jF = yF(22),
      YF = yF(12980);
    const xF = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      TF = 1e3;

    function iF(FF) {
      return Math.max(0, FF)
    }

    function dF(FF) {
      return 1 + .01 * iF(FF)
    }

    function FL(FF) {
      return 1 + .005 * iF(FF)
    }

    function LL(FF) {
      return 1 + .005 * iF(FF)
    }

    function yL(FF) {
      return .01 * iF(FF)
    }

    function EL(FF) {
      return 150 / (150 + iF(FF))
    }

    function VL(FF) {
      return 1 + .002 * iF(FF)
    }

    function UL(FF) {
      return Math.round(10 * FF) / 10
    }

    function ZL(FF, LF) {
      switch (FF) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: UL(100 * (FL(LF) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: UL(100 * (dF(LF) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: UL(100 * (LL(LF) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: UL(100 * yL(LF))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: UL(100 * (1 - EL(LF)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: UL(100 * (VL(LF) - 1))
          }
      }
    }

    function pL(FF) {
      return "farming" === FF ? 200 : 100
    }

    function uL(FF, LF) {
      if (!Number.isSafeInteger(FF) || FF < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const yF = pL(LF),
        EF = FF => function(FF, LF) {
          return pL(FF) * LF * (LF + 1) / 2
        }(LF, FF);
      let VF = Math.min(TF, Math.floor((Math.sqrt(8 * FF / yF + 1) - 1) / 2));
      return VF < TF && EF(VF + 1) <= FF ? VF++ : EF(VF) > FF && VF--, {
        totalXp: FF,
        level: VF,
        xpIntoLevel: FF - EF(VF),
        xpForNextLevel: VF === TF ? null : yF * (VF + 1)
      }
    }
    const HL = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function NL(FF) {
      return HL.has(FF)
    }
    const rL = new Set(AF.ib);

    function AL(FF) {
      return rL.has(FF)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const CL = {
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
      JL = {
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
      GL = {
        ...JL,
        ...Object.fromEntries(Object.entries(zF).map((FF => {
          let [LF, yF] = FF;
          return [LF, 9 * JL[yF]]
        })))
      },
      eL = {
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
      bL = {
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
    const vL = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      QL = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function ML(FF) {
      return `rgb(${QL[FF].join(", ")})`
    }

    function wL(FF, LF, yF) {
      if (!yF) return FF(LF);
      const EF = {};
      for (const [VF, UF] of Object.entries(yF)) EF[VF] = "string" === typeof UF ? UF : FF(UF.translationKey);
      return FF(LF, EF)
    }
    class aL {
      constructor(FF, LF) {
        this.now = FF, this.getJournal = LF, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(FF) {
        const LF = RL(FF);
        if (LF) this.pending.push(FF);
        else {
          const LF = this.pending.findIndex(RL);
          this.pending.splice(-1 === LF ? this.pending.length : LF, 0, FF)
        }
        return (null === this.current || null !== this.followUp && !LF) && (this.advance(), !0)
      }
      setHeld(FF) {
        return this.held = FF, !FF && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Kr() {
        const FF = this.getJournal(),
          LF = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === LF ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === LF || void 0 === LF ? void 0 : LF.kind) && FF && FF.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === LF || void 0 === LF ? void 0 : LF.kind)) {
          const FF = this.findFollowUp(this.current);
          if ("step" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || FF.questId !== LF.questId || FF.step.id !== LF.step.id) return this.showFollowUp(FF, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(FF, LF, yF) {
        var EF, VF, UF, ZF;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, FF, yF);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, FF);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, FF, LF);
        const {
          questCompletionKind: pF,
          questCompletionNameKey: uF
        } = this.current, HF = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, NF = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, rF = "step" === (null === (EF = this.followUp) || void 0 === EF ? void 0 : EF.kind) ? this.followUp : null, AF = "explore" === (null === (VF = this.followUp) || void 0 === VF ? void 0 : VF.kind);
        let CF;
        return CF = AF ? FF("skyblockGame:questExploreTitle") : null !== rF ? "quest" === pF ? FF("skyblockGame:questNextQuestTitle", {
          quest: FF(rF.questNameKey)
        }) : FF("skyblockGame:questNextStepTitle") : FF("started" === pF ? "skyblockGame:questStartedTitle" : "quest" === pF ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? pF : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: CF,
          name: AF ? LF("skyblockGame:questExploreName") : null !== rF ? wL(LF, rF.step.nameKey, rF.step.nameParams) : wL(LF, uF, HF),
          description: AF ? LF("skyblockGame:questExploreDescription") : null === rF ? null : wL(LF, rF.step.descriptionKey, rF.step.descriptionParams),
          reward: null === this.followUp && NF > 0 ? LF("skyblockGame:questCoinRewardSuffix", {
            amount: NF.toLocaleString(yF)
          }) : null,
          iconItem: null !== (UF = null === rF || void 0 === rF ? void 0 : rF.step.questIconItem) && void 0 !== UF ? UF : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== rF && (null === (ZF = this.getJournal()) || void 0 === ZF ? void 0 : ZF.trackedQuestId) === rF.questId ? rF.step.nameKey : null
        }
      }
      getSkillLevelView(FF, LF, yF) {
        let {
          skill: EF,
          beforeLevel: VF,
          level: UF
        } = FF;
        const ZF = ZL(EF, VF),
          pF = ZL(EF, UF);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: LF(`skyblockGame:${EF}`),
          name: LF("skyblockGame:skillLevelUp", {
            to: UF.toLocaleString(yF)
          }),
          description: ZF.percent === pF.percent ? null : LF(`${pF.translationKey}Change`, {
            before: ZF.percent.toLocaleString(yF),
            after: pF.percent.toLocaleString(yF)
          }),
          reward: null,
          iconItem: vL[EF],
          accent: ML(EF),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(FF, LF) {
        let {
          landmarkNameKey: yF
        } = FF;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: LF("skyblockGame:landmarkDiscovered"),
          name: LF(yF),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(FF, LF, yF) {
        let {
          titleKey: EF,
          textKey: VF,
          params: UF = {},
          nameKeys: ZF = {},
          iconItem: pF = null
        } = FF;
        const uF = {
          ...UF
        };
        for (const [HF, NF] of Object.entries(ZF)) uF[HF] = LF(NF);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: LF(EF),
          name: yF(VF, uF),
          description: null,
          reward: null,
          iconItem: pF,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var FF;
        if (null !== this.followUp) return 5600;
        switch (null === (FF = this.current) || void 0 === FF ? void 0 : FF.questCompletionKind) {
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
      showFollowUp(FF, LF) {
        null === FF || this.held ? this.advance() : (this.followUp = FF, this.token++, this.shownAt = this.now(), this.expiresAt = null !== LF && void 0 !== LF ? LF : this.shownAt + this.durationMs())
      }
      findFollowUp(FF) {
        var LF;
        const yF = this.getJournal();
        if (!yF || this.hasPendingQuestPopup() || RL(FF)) return null;
        const EF = "started" === FF.questCompletionKind ? yF.active.some((LF => LF.id === FF.questCompletionQuestId)) : "quest" === FF.questCompletionKind ? yF.completed.some((LF => LF.id === FF.questCompletionQuestId)) : [...yF.active, ...yF.completed].some((LF => LF.id === FF.questCompletionQuestId && LF.subquests.some((LF => LF.id === FF.questCompletionStepId && "completed" === LF.status))));
        if (!EF) return null;
        if ("quest" === FF.questCompletionKind && 0 === yF.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const VF = yF.active.find((FF => FF.id === yF.trackedQuestId)),
          UF = null !== (LF = null === VF || void 0 === VF ? void 0 : VF.subquests.find((FF => "ready" === FF.status))) && void 0 !== LF ? LF : null === VF || void 0 === VF ? void 0 : VF.subquests.find((FF => "active" === FF.status));
        return UF ? {
          kind: "step",
          questId: VF.id,
          questNameKey: VF.nameKey,
          step: UF
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((FF => !RL(FF)))
      }
      advance() {
        var FF;
        this.current = this.held ? null : null !== (FF = this.pending.shift()) && void 0 !== FF ? FF : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function RL(FF) {
      return qL(FF.questCompletionKind)
    }

    function qL(FF) {
      return "skillLevel" === FF || "landmark" === FF || "npcNote" === FF
    }
    var gL = yF(65696),
      fL = yF(65751),
      tL = yF(65486),
      XL = yF(3901);
    const kL = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function PL(FF) {
      const LF = new XL.g(FF);
      return {
        radius: 45,
        squareness: 3,
        wobbles: kL.map((FF => {
          let {
            lobes: yF,
            amount: EF
          } = FF;
          return {
            lobes: yF[Math.floor(LF.next() * yF.length)],
            amount: EF[0] + LF.next() * (EF[1] - EF[0]),
            phase: 2 * LF.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function nL(FF) {
      let {
        radius: LF,
        squareness: yF,
        wobbles: EF,
        samples: VF
      } = FF;
      const UF = [];
      for (let ZF = 0; ZF < VF; ZF++) {
        const FF = 2 * Math.PI * ZF / VF,
          pF = Math.cos(FF),
          uF = Math.sin(FF),
          HF = LF * (Math.abs(pF) ** yF + Math.abs(uF) ** yF) ** (-1 / yF) * EF.reduce(((LF, yF) => {
            let {
              lobes: EF,
              amount: VF,
              phase: UF
            } = yF;
            return LF + VF * Math.sin(EF * FF + UF)
          }), 1);
        UF.push(`${(50+HF*pF).toFixed(2)} ${(50+HF*uF).toFixed(2)}`)
      }
      return `M${UF.join("L")}Z`
    }
    var IL = yF(4492);
    const DL = `${yF(13025).w}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class WL {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.yJ = !1, this.mountCompass = FF => {
          var LF;
          if (null === (LF = this.stopLayout) || void 0 === LF || LF.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !FF || this.yJ) return;
          const yF = FF.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: FF,
            track: yF,
            label: FF.querySelector(".SkyblockCompassLabel")
          }, yF.replaceChildren();
          for (let VF = 0; VF < 4; VF++) {
            const FF = document.createElement("span");
            FF.className = "SkyblockCompassCardinal", yF.appendChild(FF), this.cardinals.push(FF)
          }
          const EF = (0, tL.e)(DL, [FF], this.layout);
          this.stopLayout = () => {
            EF(), yF.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = FF => {
          this.terrain = this.yJ ? null : FF, this.render(this.frame)
        }, this.mountMinimapSearchArea = FF => {
          this.mountSearchArea("minimap", FF)
        }, this.mountMapSearchArea = FF => {
          this.mountSearchArea("map", FF)
        }, this.mountPlayer = FF => {
          this.player = this.yJ ? null : FF, this.render(this.frame)
        }, this.mountWaypoint = FF => {
          var LF, yF;
          if (null === (LF = this.stopWaypoint) || void 0 === LF || LF.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !FF || this.yJ) return;
          const EF = FF.querySelector(".SkyblockQuestWaypointMarker");
          EF.replaceChildren((0, fL.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: FF,
            marker: EF,
            clip: FF.querySelector(".SkyblockQuestWaypointTextClip"),
            text: FF.querySelector(".SkyblockQuestWaypointText"),
            label: FF.querySelector(".SkyblockQuestWaypointLabel"),
            distance: FF.querySelector(".SkyblockQuestWaypointDistance"),
            hint: FF.querySelector(".SkyblockQuestWaypointHint")
          };
          const VF = () => {
              this.waypointMarkerSize = {
                width: EF.offsetWidth,
                height: EF.offsetHeight
              }, this.waypointInset = {
                x: EF.offsetWidth / 2 + 8,
                top: EF.offsetHeight + 8,
                bottom: 8
              }
            },
            UF = new ResizeObserver((() => {
              VF(), this.render(this.frame)
            }));
          UF.observe(EF, {
            box: "border-box"
          });
          const ZF = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", ZF), null === (yF = window.visualViewport) || void 0 === yF || yF.addEventListener("resize", ZF), this.stopWaypoint = () => {
            var FF;
            UF.disconnect(), window.removeEventListener("resize", ZF), null === (FF = window.visualViewport) || void 0 === FF || FF.removeEventListener("resize", ZF)
          }, ZF(), VF(), this.render(this.frame)
        }, this.mountWaypointOrigin = FF => {
          var LF;
          if (null === (LF = this.stopWaypointOrigin) || void 0 === LF || LF.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = FF && !this.yJ ? Number(FF.dataset.notificationToken) : null, FF && !this.yJ && !(0, IL.b)()) {
            const LF = {
              nameKey: FF.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = LF;
            const yF = () => {
                const yF = FF.getBoundingClientRect();
                LF.x = (yF.left + yF.width / 2) / window.innerWidth * 100, LF.y = (yF.top + yF.height / 2) / window.innerHeight * 100
              },
              EF = new ResizeObserver(yF);
            EF.observe(FF.parentElement), EF.observe(FF), window.addEventListener("resize", yF), this.stopWaypointOrigin = () => {
              EF.disconnect(), window.removeEventListener("resize", yF)
            }, yF()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const FF = this.compass.root,
            LF = getComputedStyle(FF),
            yF = getComputedStyle(document.documentElement),
            EF = parseFloat(yF.fontSize),
            VF = parseFloat(LF.getPropertyValue("--compass-icon-size")) * EF,
            UF = "1" === LF.getPropertyValue("--compass-fit-top").trim(),
            ZF = UF ? 1 : 8,
            pF = Array.from(document.querySelectorAll(DL), (FF => {
              var LF;
              return (null !== (LF = FF.querySelector(".MiddleTextTop")) && void 0 !== LF ? LF : FF).getBoundingClientRect()
            })).filter((FF => FF.width > 0 && FF.height > 0));
          let uF = (parseFloat(yF.getPropertyValue("--notchTop")) || 0) + ZF,
            HF = "";
          if (UF) {
            const LF = window.innerWidth / 2,
              yF = FF.getBoundingClientRect().height,
              UF = [uF, ...pF.map((FF => Math.max(uF, FF.bottom + ZF)))].sort(((FF, LF) => FF - LF));
            for (const FF of UF) {
              let UF = LF - 8;
              for (const EF of pF) EF.bottom + ZF <= FF || EF.top >= FF + yF + ZF || (UF = Math.min(UF, EF.right <= LF ? LF - EF.right - 8 : EF.left - LF - 8));
              const NF = 2 * UF - VF;
              if (NF >= 16 * EF) {
                HF = `${NF}px`, uF = FF;
                break
              }
            }
          }
          FF.style.maxWidth !== HF && (FF.style.maxWidth = HF);
          const NF = FF.getBoundingClientRect(),
            rF = this.compassSize.trackHalfWidth;
          if (NF.width > 0) {
            const FF = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: FF.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * VF / FF.width
          }
          if (!HF)
            for (const AF of pF) AF.right > NF.left - 8 && AF.left < NF.right + 8 && (uF = Math.max(uF, AF.bottom + ZF));
          FF.style.top = `${uF}px`, this.compassSize.trackHalfWidth !== rF && this.render(this.frame)
        }
      }
      mountSearchArea(FF, LF) {
        this.searchAreas[FF] = this.yJ ? null : LF, this.render(this.frame)
      }
      render(FF) {
        if (this.yJ) return;
        if (this.frame = FF, this.compass && (KL(this.compass.root, !FF), FF)) {
          const LF = this.compassSize.trackHalfWidth / 50;
          FF.compass.cardinals.forEach(((FF, yF) => {
            const EF = this.cardinals[yF];
            EF.textContent !== FF.name && (EF.textContent = FF.name), KL(EF, FF.hidden), EF.style.translate = FF.left * LF + "px"
          }));
          const yF = new Set;
          FF.compass.markers.forEach(((EF, VF) => {
            var UF;
            yF.add(EF.id);
            let ZF = this.markers.get(EF.id);
            ZF || (ZF = document.createElement("span"), ZF.className = "SkyblockCompassMarker", this.markers.set(EF.id, ZF), this.compass.track.appendChild(ZF)), ZF.dataset.icon !== EF.icon && (ZF.dataset.icon = EF.icon, ZF.replaceChildren((0, fL.c)(EF.icon))), ZF.style.color = null !== (UF = EF.colour) && void 0 !== UF ? UF : "", ZF.style.translate = EF.left * LF + "px", ZF.style.zIndex = String(FF.compass.markers.length - VF), ZF.title !== EF.name && (ZF.title = EF.name)
          }));
          for (const [FF, EF] of this.markers) yF.has(FF) || (EF.remove(), this.markers.delete(FF));
          this.compass.label.textContent !== FF.compass.label && (this.compass.label.textContent = FF.compass.label)
        }
        this.terrain && (KL(this.terrain, !(null !== FF && void 0 !== FF && FF.minimap)), null !== FF && void 0 !== FF && FF.minimap && (this.terrain.style.transform = FF.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", FF.minimap.iconRotation)));
        const LF = null === FF || void 0 === FF ? void 0 : FF.searchArea;
        for (const yF of [this.searchAreas.minimap, this.searchAreas.map])
          if (yF && (KL(yF, !LF), LF)) {
            if (this.searchAreaPath.seed !== LF.shapeSeed && (this.searchAreaPath = {
                seed: LF.shapeSeed,
                d: nL(PL(LF.shapeSeed))
              }), yF.dataset.shapeSeed !== LF.shapeSeed) {
              yF.dataset.shapeSeed = LF.shapeSeed;
              for (const FF of yF.querySelectorAll("path")) FF.setAttribute("d", this.searchAreaPath.d)
            }
            yF.style.left = `${LF.left}%`, yF.style.top = `${LF.top}%`, yF.style.width = `${LF.width}%`, yF.style.height = `${LF.height}%`
          } if (this.player && (KL(this.player, !(null !== FF && void 0 !== FF && FF.player) || FF.player.hidden), null !== FF && void 0 !== FF && FF.player && (this.player.style.left = `${FF.player.left}%`, this.player.style.top = `${FF.player.top}%`, this.player.style.setProperty("--map-player-rotation", FF.player.rotation))), this.waypoint) {
          const {
            root: LF,
            marker: yF,
            clip: EF,
            text: VF,
            label: UF,
            distance: ZF,
            hint: pF
          } = this.waypoint, uF = !(null !== FF && void 0 !== FF && FF.waypoint) || null !== FF.waypoint.popupToken && FF.waypoint.popupToken !== this.waypointOriginToken;
          KL(LF, uF);
          let HF = 1;
          const NF = this.waypointLaunch;
          if (!uF && NF && FF.waypoint.nameKey === NF.nameKey) {
            const FF = performance.now();
            NF.startedAt ??= FF, HF = Math.min(1, Math.max(0, (FF - NF.startedAt - 450) / 1e3)), yF.style.opacity = String(Math.min(1, (FF - NF.startedAt) / 150)), 1 === HF && (this.waypointLaunch = null)
          } else yF.style.opacity = "", NF && null !== NF.startedAt && (this.waypointLaunch = null);
          if (LF.classList.toggle("Launching", HF < 1), null !== FF && void 0 !== FF && FF.waypoint) {
            const LF = this.waypointInset,
              uF = "quest_talk" === FF.waypoint.markerIcon ? function(FF, LF, yF) {
                if (!FF.text || null === FF.blockHeight || 0 === FF.nearness) return FF;
                const EF = FF.blockHeight / 100 * yF.height,
                  VF = -FF.nearness * (cL * EF + LF.width / 2),
                  UF = FF.nearness * (mL * EF + LF.height / 2);
                return {
                  ...FF,
                  text: {
                    x: FF.text.x + VF / yF.width * 100,
                    y: FF.text.y + UF / yF.height * 100
                  }
                }
              }(FF.waypoint, this.waypointMarkerSize, this.viewport) : FF.waypoint,
              rF = (0, gL.d)(uF, LF, this.viewport),
              AF = HF * HF * (3 - 2 * HF),
              CF = HF < 1 ? NF.x + (rF.x - NF.x) * AF : rF.x,
              JF = HF < 1 ? NF.y + (rF.y - NF.y) * AF : rF.y;
            yF.style.translate = `${CF}vw ${JF}vh`, EF.style.clipPath = `inset(${LF.top}px ${LF.x}px ${LF.bottom}px)`, KL(VF, HF < 1 || !FF.waypoint.text), VF.style.opacity = String(1 - FF.waypoint.nearness), FF.waypoint.text && (VF.style.translate = `${FF.waypoint.text.x}vw ${FF.waypoint.text.y}vh`), UF.textContent !== FF.waypoint.name && (UF.textContent = FF.waypoint.name), this.markerIcon !== FF.waypoint.markerIcon && (this.markerIcon = FF.waypoint.markerIcon, yF.replaceChildren((0, fL.c)(this.markerIcon))), ZF.textContent !== FF.waypoint.distance && (ZF.textContent = FF.waypoint.distance), KL(pF, null === FF.waypoint.hint), null !== FF.waypoint.hint && pF.textContent !== FF.waypoint.hint && (pF.textContent = FF.waypoint.hint)
          }
        }
      }
      dispose() {
        var FF, LF;
        this.mountWaypointOrigin(null), this.render(null), null === (FF = this.stopLayout) || void 0 === FF || FF.call(this), this.stopLayout = null, null === (LF = this.stopWaypoint) || void 0 === LF || LF.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.yJ = !0
      }
    }

    function KL(FF, LF) {
      FF.hidden !== LF && (FF.hidden = LF)
    }
    const cL = .55,
      mL = .6;
    var hL = yF(65926);
    const zL = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class BL {
      constructor(FF, LF, yF, EF) {
        this.map = FF, this.quests = LF, this.compass = yF, this.display = new WL, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.yJ = !1, this.snapshot = null, this.texts = new Map, this.translate = EF
      }
      setTranslator(FF, LF) {
        this.translate = FF, this.locale = LF, this.metresFormat = new Intl.NumberFormat(LF), this.texts.clear()
      }
      translateCached(FF, LF) {
        const yF = void 0 === LF ? FF : `${FF} ${LF}`;
        let EF = this.texts.get(yF);
        return void 0 === EF && (this.texts.size >= 500 && this.texts.clear(), EF = this.translate(FF, void 0 === LF ? void 0 : {
          distance: LF
        }), this.texts.set(yF, EF)), EF
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(FF, LF, yF) {
        if (this.yJ) return;
        if (!FF) return this.snapshot = null, void this.display.render(null);
        const EF = this.map.getSnapshot().map,
          VF = yF.cameraHeading,
          ZF = {
            ...this.display.compassSize,
            tanHalfFovX: yF.tanHalfFovX,
            pitch: yF.cameraPitch
          },
          pF = [];
        if (EF)
          for (const UF of this.compass.frame(FF, VF, LF)) {
            const FF = JF(UF.offset, ZF);
            null !== FF && pF.push({
              ...UF,
              left: FF
            })
          }
        const uF = function(FF, LF) {
            const yF = [],
              EF = FF => "quest" === FF.kind ? FF.distance - 1 : FF.distance,
              VF = [...FF].sort(((FF, LF) => EF(FF) - EF(LF) || FF.id.localeCompare(LF.id)));
            for (const UF of VF) {
              let FF = !1;
              if ("quest" !== UF.kind)
                for (const EF of yF)
                  if (Math.abs(EF.left - UF.left) < LF) {
                    FF = !0;
                    break
                  } FF || yF.push(UF)
            }
            return yF
          }(pF, this.display.compassSpacing),
          HF = function(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              yF = null;
            for (const EF of FF) Math.abs(EF.offset) <= LF && (!yF || EF.distance < yF.distance || EF.distance === yF.distance && Math.abs(EF.offset) < Math.abs(yF.offset)) && (yF = EF);
            return yF
          }(uF),
          NF = FF => {
            var LF;
            return null !== (LF = FF.displayName) && void 0 !== LF ? LF : this.translateCached(FF.nameKey)
          },
          rF = {
            compass: {
              markers: uF.map((FF => ({
                id: FF.id,
                icon: FF.icon,
                colour: FF.colour,
                name: NF(FF),
                left: FF.left
              }))),
              cardinals: hL.c.map((FF => {
                let {
                  name: LF,
                  bearing: yF
                } = FF;
                const EF = JF(AF.b.computeShortestRotation(VF, yF), ZF);
                return {
                  name: LF,
                  left: null !== EF && void 0 !== EF ? EF : 0,
                  hidden: null === EF
                }
              })),
              label: HF ? `${NF(HF)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",wF(HF.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== EF && void 0 !== EF && EF.background) {
          const LF = FF[0] - EF.mapOrigin[0],
            yF = FF[2] - EF.mapOrigin[2],
            {
              rotation: ZF,
              transform: pF
            } = (0, UF.g)(LF, yF, VF, EF.background.bounds);
          rF.minimap = {
            transform: pF,
            iconRotation: -ZF + "rad"
          };
          const [uF, HF] = (0, UF.e)(LF, yF, EF.background.bounds);
          rF.player = {
            left: uF,
            top: HF,
            hidden: uF < 0 || HF < 0 || uF > 100 || HF > 100,
            rotation: -ZF + "rad"
          }
        }
        const {
          waypoint: CF
        } = this.quests.getSnapshot();
        if ("search" === (null === CF || void 0 === CF ? void 0 : CF.questMarkerIcon) && null !== EF && void 0 !== EF && EF.background) {
          const {
            bounds: FF
          } = EF.background, [LF, yF] = (0, UF.e)(CF.position[0] - EF.mapOrigin[0], CF.position[2] - EF.mapOrigin[2], FF);
          rF.searchArea = {
            left: LF,
            top: yF,
            width: 6400 / (FF.mapMaxX - FF.mapMinX),
            height: 6400 / (FF.mapMaxZ - FF.mapMinZ),
            shapeSeed: CF.nameKey
          }
        }
        const GF = this.quests.getNotificationSnapshot(),
          eF = "completion" === (null === GF || void 0 === GF ? void 0 : GF.phase) && !qL(GF.kind);
        if (CF && !eF) {
          const LF = Math.hypot(...CF.position.map(((LF, yF) => LF - FF[yF]))),
            EF = Math.round(LF),
            VF = "talk" === CF.questMarkerIcon ? Math.min(1, Math.max(0, (10 - LF) / 5)) : 0,
            UF = yF.projectWorldPosToViewport(CF.position),
            ZF = UF && yF.projectWorldPosToViewport([CF.position[0], CF.position[1] - 1, CF.position[2]]);
          rF.waypoint = {
            ...yF.projectWorldPosToScreenPos(CF.position),
            text: UF,
            nearness: VF * VF * (3 - 2 * VF),
            blockHeight: UF && ZF ? ZF.y - UF.y : null,
            name: this.translateCached(CF.nameKey),
            nameKey: CF.nameKey,
            markerIcon: CF.questMarkerIcon ? zL[CF.questMarkerIcon] : "quest",
            popupToken: (null === GF || void 0 === GF ? void 0 : GF.waypointNameKey) === CF.nameKey ? GF.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(EF)),
            hint: "search" === CF.questMarkerIcon && Math.hypot(CF.position[0] - FF[0], CF.position[2] - FF[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = rF, this.display.render(rF)
      }
      dispose() {
        this.yJ = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const oL = "skyblockSkillsView";
    class sL extends HF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          yF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF => FF,
          EF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          VF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF => FF;
        super(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = LF, this.translate = yF, this.locale = EF, this.itemName = VF, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = FF => {
          this.selected = FF, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(FF, LF, yF) {
        this.translate = FF, LF !== this.locale && (this.numberFormat = new Intl.NumberFormat(LF)), this.locale = LF, this.itemName = yF, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(FF) {
        let LF = this.skillText.get(FF);
        return LF || (LF = {
          label: this.translate(`skyblockGame:${FF}`),
          description: this.translate(`skyblockGame:${FF}Description`)
        }, this.skillText.set(FF, LF)), LF
      }
      sources(FF) {
        if ("mining" === FF || "fishing" === FF) return this.buildSources(FF);
        let LF = this.sourceText.get(FF);
        return LF || (LF = this.buildSources(FF), this.sourceText.set(FF, LF)), LF
      }
      buildSources(FF) {
        const LF = this.translate;
        return "exploration" === FF ? [LF("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), LF("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === FF ? [LF("skyblockGame:logSource", {
          xp: this.number(CL["Maple Log"])
        })] : "combat" === FF ? [LF("skyblockGame:creatureKillSource"), LF("skyblockGame:noEnvironmentalXp")] : "farming" === FF ? [LF("skyblockGame:cropSource", {
          xp: this.number(eL["Wheat|FreshlyGrown"])
        }), LF("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), LF("skyblockGame:noYoungCropXp")] : Object.entries("mining" === FF ? GL : bL).map((FF => {
          let [yF, EF] = FF;
          return LF("skyblockGame:itemXpSource", {
            item: this.itemName(yF),
            xp: this.number(EF)
          })
        }))
      }
      number(FF) {
        return this.numberFormat.format(FF)
      }
      benefit(FF, LF) {
        const yF = ZL(FF, LF);
        return this.translate(yF.translationKey, {
          bonus: this.number(yF.percent)
        })
      }
      Ir(FF) {
        if (!this.yJ) {
          if ("snapshot" === FF.kind) this.progress = FF.progress, this.pending.clear(), this.recent = null;
          else if ("award" === FF.kind && this.progress) {
            const {
              award: LF
            } = FF;
            this.progress = {
              ...this.progress,
              [LF.skill]: LF.after
            };
            for (const [FF, EF] of this.pending) EF.skill === LF.skill && this.pending.delete(FF);
            const yF = LF.after.level > LF.before.level;
            this.recordGain(LF.skill, LF.amount, yF ? ++this.nextLevelUpToken : null), yF && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: LF.skill,
              beforeLevel: LF.before.level,
              level: LF.after.level
            })
          } else {
            if ("rejectBlock" === FF.kind) return void this.rejectBlock(FF.position);
            if ("open" === FF.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(FF, LF, yF) {
        if (!this.progress || this.yJ || yF) return;
        const EF = function(FF, LF) {
          const yF = FF.split("|")[0];
          return "Air" === LF || LF === `Barkless ${FF}` ? Object.hasOwn(CL, yF) ? {
            skill: "foraging",
            amount: CL[yF]
          } : "Air" !== LF ? null : Object.hasOwn(GL, FF) ? {
            skill: "mining",
            amount: GL[FF]
          } : NL(FF) ? {
            skill: "farming",
            amount: 10
          } : AL(FF) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(eL, FF) ? {
            skill: "farming",
            amount: eL[FF]
          } : Object.hasOwn(cF, FF) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(LF, "Air");
        if (!EF) return;
        const VF = FF.join(",");
        if (this.pending.has(VF)) return;
        const UF = this.predictedProgress(EF.skill).totalXp + EF.amount;
        Number.isSafeInteger(UF) && (this.pending.set(VF, {
          ...EF,
          expires: this.now() + 2e3
        }), this.recordGain(EF.skill, 0), this.emit())
      }
      rejectBlock(FF) {
        this.pending.delete(FF.join(",")) && this.emit()
      }
      Kr() {
        if (this.yJ) return;
        let FF = !1;
        for (const [LF, yF] of this.pending) yF.expires <= this.now() && (this.pending.delete(LF), FF = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, FF = !0), FF && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(FF, LF) {
        var yF, EF;
        let VF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const UF = (null === (yF = this.recent) || void 0 === yF ? void 0 : yF.skill) === FF && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          ZF = (null === (EF = this.recent) || void 0 === EF ? void 0 : EF.skill) === FF && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: FF,
          confirmed: UF + LF,
          expires: this.now() + 3e3,
          levelUpToken: null !== VF && void 0 !== VF ? VF : ZF
        }
      }
      pendingXp(FF) {
        let LF = 0;
        for (const yF of this.pending.values()) yF.skill === FF && (LF += yF.amount);
        return LF
      }
      predictedProgress(FF) {
        const LF = this.progress[FF],
          yF = this.pendingXp(FF);
        return yF ? uL(LF.totalXp + yF, FF) : LF
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var FF, LF, yF;
        const EF = this.progress ? xF.map((FF => {
            const LF = this.predictedProgress(FF);
            return {
              ...this.text(FF),
              icon: vL[FF],
              benefit: this.benefit(FF, LF.level),
              sources: this.sources(FF),
              id: FF,
              selected: FF === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(LF.level)
              }),
              xp: null === LF.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(LF.xpIntoLevel),
                target: this.number(LF.xpForNextLevel)
              }),
              percent: null === LF.xpForNextLevel ? 100 : Math.min(100, LF.xpIntoLevel / LF.xpForNextLevel * 100)
            }
          })) : [],
          VF = EF.find((FF => {
            var LF;
            return FF.id === (null === (LF = this.recent) || void 0 === LF ? void 0 : LF.skill)
          })),
          UF = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: EF,
          detail: null !== (FF = EF.find((FF => FF.selected))) && void 0 !== FF ? FF : null,
          overallLevel: this.progress ? xF.reduce(((FF, LF) => FF + this.predictedProgress(LF).level), 0) : null,
          hud: VF && UF > 0 ? {
            skill: VF,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(UF)
            }),
            levelUpToken: null !== (LF = null === (yF = this.recent) || void 0 === yF ? void 0 : yF.levelUpToken) && void 0 !== LF ? LF : null,
            colour: ML(VF.id)
          } : null
        }
      }
    }
    const SL = Math.max(1600, 600, 950) + 400,
      lL = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      OL = "skyblockQuestsView",
      jL = "skyblockQuestNotificationView";
    class YL extends HF {
      constructor(FF, LF, yF) {
        let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          ZF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          pF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(FF, VF, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = LF, this.translate = yF, this.now = UF, this.locale = ZF, this.publishNotification = pF, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var FF, LF;
          this.selected = null !== (FF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.trackedQuestId) && void 0 !== FF ? FF : null, this.show()
        }, this.select = FF => {
          this.selected = FF, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const FF = this.snapshot.detail;
          !this.yJ && null !== FF && void 0 !== FF && FF.canTrack && (this.trackReplyDeadline = this.now() + EF.c, this.requestTracking(FF.id), this.emit())
        }, this.viewDialogue = () => {
          const FF = this.snapshot.detail;
          var LF;
          FF && (null === (LF = this.onViewDialogue) || void 0 === LF || LF.call(this, FF.id))
        }, this.notifications = new aL(UF, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var FF, LF;
        return null !== (FF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.trackedQuestId) && void 0 !== FF ? FF : null
      }
      notify(FF) {
        !this.yJ && this.notifications.enqueue(FF) && this.emitNotification()
      }
      setNotificationsHeld(FF) {
        (this.notifications.setHeld(FF) || FF) && this.emitNotification()
      }
      Kr() {
        var FF, LF;
        if (this.yJ) return;
        this.notifications.Kr() && this.emitNotification();
        let yF = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, yF = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, yF = !0);
        const EF = xL(this.authoritative);
        null !== EF && void 0 !== EF && null !== (FF = EF.questClock) && void 0 !== FF && FF.running && this.clockText(EF) !== (null === (LF = this.snapshot.tracked) || void 0 === LF ? void 0 : LF.clock) && (yF = !0), yF && this.emit()
      }
      setTranslator(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = FF, this.locale = LF, this.emitNotification(), this.emit()
      }
      Ir(FF) {
        if (!this.yJ)
          if ("completion" === FF.kind) this.notify(FF.questCompletion);
          else if ("landmark" === FF.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: FF.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === FF.kind) {
          var LF, yF, EF;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: FF.npcNoteTitleKey,
            textKey: FF.npcNoteTextKey,
            params: null !== (LF = FF.npcNoteParams) && void 0 !== LF ? LF : {},
            nameKeys: null !== (yF = FF.npcNoteNameKeys) && void 0 !== yF ? yF : {},
            iconItem: null !== (EF = FF.npcNoteIconItem) && void 0 !== EF ? EF : null
          })
        } else if ("open" === FF.kind) this.show();
        else if ("guidance" === FF.kind) this.waypoint = FF.waypoint, this.compassTarget = FF.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === FF.kind) {
          this.authoritative = FF.snapshot, this.notifications.Kr() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const LF = this.trackedStepPulse;
          this.updateTrackedStepPulse(FF.snapshot), this.emit(), this.trackedStepPulse > LF && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.yJ || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var FF;
        return null !== (FF = this.translateWithIcons) && void 0 !== FF ? FF : this.translate
      }
      clockText(FF) {
        const LF = FF.questClock;
        if (!LF) return null;
        const yF = LF.elapsedMs + (LF.running ? this.now() - this.receivedAt : 0);
        return void 0 === LF.countdownFromMs ? nF(yF, !1) : nF(1e3 * Math.ceil(Math.max(0, LF.countdownFromMs - yF) / 1e3), !1)
      }
      updateTrackedStepPulse(FF) {
        var LF, yF, EF;
        const VF = xL(FF);
        if (!VF) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const UF = FF => VF.subquests.filter((LF => FF(LF.status))).map((FF => FF.id)),
          ZF = UF((FF => "completed" === FF || "skipped" === FF)),
          pF = UF((FF => "locked" !== FF)),
          uF = (null === (LF = this.trackedSteps) || void 0 === LF ? void 0 : LF.questId) === VF.id && VF.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (uF) {
          const FF = ZF.filter((FF => !uF.finished.has(FF))),
            LF = UF((FF => "active" === FF || "ready" === FF)).filter((FF => !uF.unlocked.has(FF)));
          FF.length > 0 && this.trackedStepPulse++, (FF.length > 0 || LF.length > 0) && (this.trackedChange = {
            finished: new Set(FF),
            unlocked: new Set(LF),
            expiresAt: this.now() + SL
          })
        } else {
          var HF;
          this.trackedStepPulse = (null === (HF = this.trackedSteps) || void 0 === HF ? void 0 : HF.questId) === VF.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: VF.id,
          progress: VF.progress,
          finished: new Set([...null !== (yF = null === uF || void 0 === uF ? void 0 : uF.finished) && void 0 !== yF ? yF : [], ...ZF]),
          unlocked: new Set([...null !== (EF = null === uF || void 0 === uF ? void 0 : uF.unlocked) && void 0 !== EF ? EF : [], ...pF])
        }
      }
      entry(FF, LF) {
        var yF, EF;
        const VF = FF.id === (null === (yF = this.authoritative) || void 0 === yF ? void 0 : yF.trackedQuestId),
          UF = null !== this.trackReplyDeadline,
          ZF = this.questTextTranslator(),
          pF = FF.subquests.map((LF => {
            var yF, EF, UF, pF, uF, HF;
            const NF = null !== (yF = LF.handInNpcName) && void 0 !== yF ? yF : FF.giverName,
              rF = this.translate("skyblockGame:progress", {
                current: LF.progress.toLocaleString(this.locale),
                target: LF.target.toLocaleString(this.locale)
              }),
              AF = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: NF ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [LF.status],
              CF = "active" === LF.status || "ready" === LF.status;
            return {
              id: LF.id,
              name: wL(ZF, LF.nameKey, LF.nameParams),
              description: wL(ZF, LF.descriptionKey, LF.descriptionParams),
              progress: rF,
              status: LF.status,
              statusLabel: AF ? this.translate(AF, {
                npc: NF
              }) : rF,
              iconItem: CF && null !== (EF = LF.questIconItem) && void 0 !== EF ? EF : null,
              barPercent: "active" === LF.status && LF.showsProgressBar ? Math.min(100, 100 * LF.progress / LF.target) : null,
              justFinished: VF && null !== (UF = null === (pF = this.trackedChange) || void 0 === pF ? void 0 : pF.finished.has(LF.id)) && void 0 !== UF && UF,
              justUnlocked: VF && null !== (uF = null === (HF = this.trackedChange) || void 0 === HF ? void 0 : HF.unlocked.has(LF.id)) && void 0 !== uF && uF
            }
          }));
        return {
          id: FF.id,
          name: wL(ZF, FF.nameKey, FF.nameParams),
          description: wL(ZF, FF.descriptionKey, FF.descriptionParams),
          progress: LF ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: FF.progress.toLocaleString(this.locale),
            target: FF.target.toLocaleString(this.locale)
          }),
          completed: LF,
          tracked: VF,
          selected: FF.id === this.selected,
          canTrack: !LF && !VF && !UF,
          trackLabel: this.translate(VF ? "skyblockGame:trackingQuest" : UF ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== FF.id,
          subquests: pF,
          focusStep: null !== (EF = pF.find((FF => null !== FF.barPercent))) && void 0 !== EF ? EF : null,
          clock: this.clockText(FF)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF;
        const NF = [...null !== (FF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.active) && void 0 !== FF ? FF : [], ...null !== (yF = null === (EF = this.authoritative) || void 0 === EF ? void 0 : EF.completed) && void 0 !== yF ? yF : []];
        var rF, AF, CF, JF;
        NF.some((FF => FF.id === this.selected)) || (this.selected = null !== (rF = null !== (AF = null === (CF = this.authoritative) || void 0 === CF ? void 0 : CF.trackedQuestId) && void 0 !== AF ? AF : null === (JF = NF[0]) || void 0 === JF ? void 0 : JF.id) && void 0 !== rF ? rF : null);
        const GF = null !== (VF = null === (UF = this.authoritative) || void 0 === UF ? void 0 : UF.active.map((FF => this.entry(FF, !1)))) && void 0 !== VF ? VF : [];
        GF.sort(((FF, LF) => Number(LF.tracked) - Number(FF.tracked)));
        const eF = null !== (ZF = null === (pF = this.authoritative) || void 0 === pF ? void 0 : pF.completed.map((FF => this.entry(FF, !0)))) && void 0 !== ZF ? ZF : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: GF,
          completed: eF,
          completedExpanded: this.completedExpanded,
          detail: null !== (uF = [...GF, ...eF].find((FF => FF.selected))) && void 0 !== uF ? uF : null,
          tracked: null !== (HF = GF.find((FF => FF.tracked))) && void 0 !== HF ? HF : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function xL(FF) {
      var LF;
      return null !== (LF = null === FF || void 0 === FF ? void 0 : FF.active.find((LF => LF.id === FF.trackedQuestId))) && void 0 !== LF ? LF : null
    }
    const TL = "skyblockDungeonsView";
    class iL extends HF {
      constructor(FF, LF) {
        let yF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          EF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = LF, this.locale = yF, this.requestEnter = EF, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = FF => {
          this.selected = FF, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const FF = this.pickerEntry(),
            LF = null === FF || void 0 === FF ? void 0 : FF.difficulties[this.pageIndex];
          void 0 !== LF && null !== LF.unlockedBoss && (this.close(), this.requestEnter(FF.id, LF.difficulty))
        }
      }
      setTranslator(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = FF, this.locale = LF, this.emit()
      }
      Ir(FF) {
        var LF, yF;
        if (!this.yJ) return "open" === FF.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== FF.kind ? "snapshot" === FF.kind && (this.authoritative = FF.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (LF = null === (yF = this.pickerEntry()) || void 0 === yF ? void 0 : yF.difficulties.length) && void 0 !== LF ? LF : 1) - 1)), null === FF.snapshot && this.open ? this.close() : this.emit()) : this.choose(FF.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(FF) {
        var LF;
        const yF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.dungeons.find((LF => LF.id === FF));
        void 0 !== yF ? this.open && this.pickerDungeonId === FF || (this.pickerDungeonId = FF, this.pageIndex = Math.max(0, yF.difficulties.findLastIndex((FF => null !== FF.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${FF}`)
      }
      turnTo(FF) {
        var LF, yF;
        const EF = null !== (LF = null === (yF = this.pickerEntry()) || void 0 === yF ? void 0 : yF.difficulties.length) && void 0 !== LF ? LF : 0;
        FF < 0 || FF >= EF || FF === this.pageIndex || (this.pageIndex = FF, this.emit())
      }
      pickerEntry() {
        var FF, LF;
        return null !== (FF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.dungeons.find((FF => FF.id === this.pickerDungeonId))) && void 0 !== FF ? FF : null
      }
      difficulty(FF) {
        const LF = FF.completions > 0,
          yF = null === FF.bestMs ? null : nF(FF.bestMs);
        return {
          difficulty: FF.difficulty,
          label: this.translate(kF[FF.difficulty]),
          colour: PF[FF.difficulty],
          beaten: LF,
          bestTime: yF,
          completions: FF.completions,
          summary: LF ? [null === yF ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: yF
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: FF.completions.toLocaleString(this.locale)
          })].filter((FF => null !== FF)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(FF) {
        const LF = FF.difficulties.map((FF => this.difficulty(FF))),
          yF = LF.filter((FF => FF.beaten)).length;
        return {
          id: FF.id,
          name: this.translate(FF.nameKey),
          selected: FF.id === this.selected,
          beatenSummary: `${yF} / ${LF.length}`,
          difficulties: LF
        }
      }
      picker() {
        const FF = this.pickerEntry();
        if (null === FF || 0 === FF.difficulties.length) return null;
        const LF = FF.difficulties.map(((LF, yF) => {
          var EF, VF, UF, ZF;
          const pF = LF.unlockedBoss,
            uF = null === pF ? this.lockedHint(FF, yF) : null;
          return {
            ...this.difficulty(LF),
            unlocked: null !== pF,
            bossName: null === pF ? null : this.translate(pF.bossNameKey),
            bossMobType: null !== (EF = null === pF || void 0 === pF ? void 0 : pF.bossMobType) && void 0 !== EF ? EF : null,
            bossMobVariation: null !== (VF = null === pF || void 0 === pF ? void 0 : pF.bossMobVariation) && void 0 !== VF ? VF : null,
            lockedHint: null !== (UF = null === uF || void 0 === uF ? void 0 : uF.text) && void 0 !== UF ? UF : null,
            lockedHintHighlight: null !== (ZF = null === uF || void 0 === uF ? void 0 : uF.highlight) && void 0 !== ZF ? ZF : null,
            current: yF === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(FF.nameKey),
          pages: LF,
          page: LF[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < LF.length - 1
        }
      }
      lockedHint(FF, LF) {
        var yF, EF, VF;
        if (0 === LF && "number" === typeof FF.combatLevelLock) {
          const LF = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: FF.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: LF,
            colour: ML("combat"),
            icon: vL.combat
          })
        }
        const UF = null !== (yF = null === (EF = this.authoritative) || void 0 === EF ? void 0 : EF.dungeons) && void 0 !== yF ? yF : [],
          ZF = LF > 0 ? FF : null !== (VF = UF[UF.indexOf(FF) - 1]) && void 0 !== VF ? VF : null,
          pF = LF > 0 ? FF.difficulties[LF - 1] : null === ZF || void 0 === ZF ? void 0 : ZF.difficulties[0];
        if (null === ZF || void 0 === pF) return null;
        const uF = this.translate(ZF.nameKey);
        if (null === pF.unlockedBoss) return ZF === FF ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, pF.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: uF
        }, pF.difficulty);
        const HF = this.translate(pF.unlockedBoss.bossNameKey);
        return ZF === FF ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: HF
        }, pF.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: HF,
            dungeon: uF
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(FF, LF, yF) {
        return this.hintHighlighting(FF, LF, "difficulty", {
          name: this.translate(kF[yF]),
          colour: PF[yF],
          icon: null
        })
      }
      hintHighlighting(FF, LF, yF, EF) {
        let {
          name: VF,
          colour: UF,
          icon: ZF
        } = EF;
        const pF = this.translate(FF, {
          ...LF,
          [yF]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(FF, {
            ...LF,
            [yF]: VF
          }),
          highlight: 2 === pF.length ? {
            before: pF[0],
            name: VF,
            after: pF[1],
            colour: UF,
            icon: ZF
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var FF, LF, yF;
        const EF = null !== (FF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.dungeons) && void 0 !== FF ? FF : [];
        var VF, UF;
        EF.some((FF => FF.id === this.selected)) || (this.selected = null !== (VF = null === (UF = EF[0]) || void 0 === UF ? void 0 : UF.id) && void 0 !== VF ? VF : null);
        const ZF = EF.map((FF => this.entry(FF)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: ZF,
          detail: null !== (yF = ZF.find((FF => FF.selected))) && void 0 !== yF ? yF : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const dL = ["mining", "farming", "foraging", "fishing", "combat"],
      Fy = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Ly = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function yy() {
      for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
      return LF.map(((FF, LF) => ({
        amount: FF,
        coins: Fy[LF],
        xp: Ly[LF]
      })))
    }
    const Ey = yy(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Vy = yy(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      Uy = yy(50, 100, 250, 500, 1e3, 2500, 5e3),
      Zy = yy(25, 50, 100, 250, 500, 1e3),
      py = yy(10, 25, 50, 100, 250, 500, 1e3),
      uy = yy(1, 5, 10, 25, 50);

    function Hy(FF, LF) {
      return {
        id: FF,
        category: "fishing",
        item: LF,
        drops: [LF],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : py
      }
    }
    const Ny = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Vy
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: Uy
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: Uy
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Zy
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Zy
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Vy
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Ey
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Ey
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Ey
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: Uy
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Vy
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Vy
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Vy
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: Uy
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: Uy
      }, Hy("wheatfish", "Wheatfish"), Hy("darter", "Darter"), Hy("sunset_minnow", "Sunset Minnow"), Hy("root_flounder", "Root Flounder"), Hy("greenfin_loach", "Greenfin Loach"), Hy("red_strongfish", "Red Strongfish"), Hy("green_strongfish", "Green Strongfish"), Hy("boomerang_fish", "Boomerang Fish"), Hy("seahorse", "Seahorse"), Hy("spined_stickleback", "Spined Stickleback"), Hy("moon_strongfish", "Moon Strongfish"), Hy("boulder_bass", "Boulder Bass"), Hy("grass_snapper", "Grass Snapper"), Hy("crystal_wheatfish", "Crystalized Wheatfish", uy), Hy("moonstone_pupfish", "Moonstone Pupfish", uy), Hy("reedglass_minnow", "Reedglass Minnow"), Hy("mangrove_herring", "Mangrove Herring"), Hy("mudline_perch", "Mudline Perch"), Hy("coastal_mullet", "Coastal Mullet"), Hy("reef_sardine", "Reef Sardine"), Hy("root_perch", "Root Perch"), Hy("driftwood_catfish", "Driftwood Catfish"), Hy("aether_minnow", "Aether Minnow"), Hy("needlefish", "Tri-Pointed Needlefish"), Hy("threadfin_bream", "Threadfin Bream"), Hy("mudbelly_tilapia", "Mudbelly Tilapia"), Hy("rotslab_eel", "Rotslab Eel"), Hy("polarflash_electron", "Polarflash Electron"), Hy("mireback_carp", "Mireback Carp"), Hy("blackwater_bream", "Blackwater Bream"), Hy("stone_grouper", "Stone Grouper"), Hy("shadeback_ray", "Shadeback Ray"), Hy("glacial_silverfish", "Glacial Silverfish"), Hy("hatchetfish", "Hatchetfish"), Hy("moonlit_boomerang", "Moonlit Boomerang Fish"), Hy("murkborne_ray", "Murkborne Ray"), Hy("bamboo_catfish", "Bamboo Catfish"), Hy("mossback_arapaima", "Mossback Arapaima"), Hy("murk_stingray", "Murk Stingray"), Hy("channel_sawfish", "Channel Sawfish"), Hy("boned_sturgeon", "Boned Sturgeon"), Hy("oarfish", "Oarfish"), Hy("snakehead", "Snakehead", uy), Hy("eldertide_leviathan", "Eldertide Leviathan", uy), Hy("pithead", "Pithead"), Hy("electric_eel", "Electric Eel"), Hy("shadow_darter", "Shadow Darter"), Hy("abyss_carp", "Abyss Carp"), Hy("nomai_moray", "Nomai Moray"), Hy("silver_dragonfish", "Silver Dragonfish"), Hy("giant_moray", "Giant Moray"), Hy("coelacanth", "Coelacanth", uy), Hy("frost_herring", "Frost Herring"), Hy("permafrost_halibut", "Permafrost Halibut"), Hy("glacial_lanternfish", "Glacial Lanternfish"), Hy("frozen_grenadier", "Frozen Grenadier"), Hy("blackfin_icefish", "Blackfin Icefish"), Hy("moonfish", "Moonfish"), Hy("alpha_strongfish", "Alpha Moon Strongfish"), Hy("deep_lanternfish", "Deepwater Lanternfish", uy), Hy("pearlescent_moonfish", "Pearlescent Moonfish", uy), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Vy
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Zy
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Zy
      }],
      ry = (new Map(Ny.map((FF => [FF.id, FF]))), new Map),
      Ay = new Map;
    for (const Kp of Ny) {
      for (const [FF, LF] of Object.entries(null !== (Cy = Kp.blocks) && void 0 !== Cy ? Cy : {})) {
        var Cy;
        ry.set(FF, {
          collection: Kp,
          amount: LF
        })
      }
      for (const FF of null !== (Jy = Kp.drops) && void 0 !== Jy ? Jy : []) {
        var Jy;
        Ay.set(FF, Kp)
      }
    }

    function Gy(FF, LF) {
      let yF = 0;
      for (; yF < FF.tiers.length && LF >= FF.tiers[yF].amount;) yF++;
      return yF
    }
    const ey = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function by(FF) {
      return ey[FF - 1]
    }
    const vy = "skyblockCollectionsView";
    class Qy extends HF {
      constructor(FF, LF) {
        let yF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          EF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF => FF;
        super(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = LF, this.locale = yF, this.itemName = EF, this.counts = null, this.category = "mining", this.selected = Ny[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = FF => {
          this.category = FF, this.selected = this.inCategory(FF)[0].id, this.emit()
        }, this.select = FF => {
          this.selected = FF, this.emit()
        }
      }
      setTranslator(FF, LF, yF) {
        this.translate = FF, this.locale = LF, this.itemName = yF, this.emit()
      }
      Ir(FF) {
        if (!this.yJ)
          if ("collOpen" !== FF.kind) {
            (FF.collFull || null === this.counts) && (this.counts = new Map);
            for (const [LF, yF] of FF.collCounts) this.counts.set(LF, yF);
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
        var FF;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const LF = this.inCategory(this.category).map((FF => this.collectionView(FF))),
          yF = Ny.reduce(((FF, LF) => FF + this.tierOf(LF)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: dL.map((FF => this.categoryView(FF))),
          collections: LF,
          detail: null !== (FF = LF.find((FF => FF.selected))) && void 0 !== FF ? FF : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(yF)
          })
        }
      }
      categoryView(FF) {
        const LF = this.inCategory(FF),
          yF = LF.reduce(((FF, LF) => FF + this.tierOf(LF)), 0),
          EF = LF.reduce(((FF, LF) => FF + LF.tiers.length), 0);
        return {
          id: FF,
          label: this.translate(`skyblockGame:${FF}`),
          icon: vL[FF],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(yF),
            target: this.number(EF)
          }),
          selected: FF === this.category
        }
      }
      collectionView(FF) {
        var LF, yF;
        const EF = null !== (LF = this.counts.get(FF.id)) && void 0 !== LF ? LF : 0,
          VF = Gy(FF, EF),
          UF = null !== (yF = FF.tiers[VF]) && void 0 !== yF ? yF : null,
          ZF = 0 === VF ? 0 : FF.tiers[VF - 1].amount;
        return {
          id: FF.id,
          name: this.itemName(FF.item),
          icon: FF.item,
          selected: FF.id === this.selected,
          locked: 0 === EF,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(EF)
          }),
          tier: 0 === VF ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(VF),
          percent: null === UF ? 100 : Math.min(100, (EF - ZF) / (UF.amount - ZF) * 100),
          progress: null === UF ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(EF),
            target: this.number(UF.amount)
          }),
          nextReward: null === UF ? null : this.reward(FF, UF.coins, UF.xp)
        }
      }
      reward(FF, LF, yF) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(LF),
          xp: this.number(yF),
          skill: this.translate(`skyblockGame:${FF.category}`)
        })
      }
      tierLabel(FF) {
        return this.translate("skyblockGame:collectionTier", {
          tier: by(FF)
        })
      }
      tierOf(FF) {
        var LF;
        return Gy(FF, null !== (LF = this.counts.get(FF.id)) && void 0 !== LF ? LF : 0)
      }
      inCategory(FF) {
        return Ny.filter((LF => LF.category === FF))
      }
      number(FF) {
        return FF.toLocaleString(this.locale)
      }
    }
    const My = "skyblockPortalTransitView",
      wy = "skyblockPortalArrival";
    class ay {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Hr = FF, this.storage = LF, this.now = yF, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Ir(FF) {
        const LF = {
          zoneNameKey: FF.transitZoneNameKey,
          variation: FF.transitZoneVariation,
          colour: FF.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(wy, LF), this.show("departure", LF.zoneNameKey, LF.colour, FF.transitDurationMs, FF.transitDurationMs + 1500, (() => {
          this.storage.removeItem(wy)
        }))
      }
      resumeArrival(FF) {
        const LF = this.storage.getItem(wy);
        this.storage.removeItem(wy), null === LF || LF.variation !== FF || this.now() - LF.departedAt > 3e4 || this.show("arrival", LF.zoneNameKey, LF.colour, 3200, 2e4)
      }
      finishArrival(FF) {
        var LF;
        "arrival" === (null === (LF = this.view) || void 0 === LF ? void 0 : LF.phase) && this.view.token === FF && (this.clearTimer(), this.view = null, this.Hr(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(FF, LF, yF, EF, VF, UF) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: FF,
          zoneNameKey: LF,
          colour: yF,
          durationMs: EF
        }, this.Hr(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Hr(null), null === UF || void 0 === UF || UF()
        }), VF)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const Ry = "skyblockDailyRewardView",
      qy = "skyblockDailyRewardCoin";
    class gy {
      constructor(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          UF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          ZF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          pF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          uF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Hr = FF, this.isBusy = LF, this.holdQuestPopups = yF, this.onHeldCoinsChanged = EF, this.onCoinLanded = VF, this.onStarted = UF, this.onFinished = ZF, this.onItemLanded = pF, this.now = uF, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var FF, LF;
        return null !== (FF = null === (LF = this.playing) || void 0 === LF ? void 0 : LF.view) && void 0 !== FF ? FF : null
      }
      getHeldCoins() {
        var FF, LF;
        let yF = 0;
        for (const EF of this.held) yF += EF.coins;
        return yF - (null !== (FF = null === (LF = this.playing) || void 0 === LF ? void 0 : LF.released) && void 0 !== FF ? FF : 0)
      }
      Ir(FF) {
        "dailyRewardClaimed" !== FF.kind ? (this.queue.push(FF), this.Kr()) : this.held.push({
          coins: FF.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Kr() {
        const FF = this.now();
        if (null === this.playing) return this.releaseUnshown(FF), void this.startNext(FF);
        const LF = this.playing,
          yF = FF - LF.startedAt,
          EF = LF.view.flyingCoins,
          VF = function(FF, LF) {
            let yF = 0;
            for (; yF < LF && ty(yF, LF) <= FF;) yF++;
            return yF
          }(yF, EF);
        if (VF !== LF.landed) {
          for (let FF = VF - LF.landed > 2 ? VF - 1 : LF.landed; FF < VF; FF++) this.onCoinLanded(FF, EF);
          LF.landed = VF, LF.released = Math.round(LF.view.coins * VF / EF), this.onHeldCoinsChanged()
        }
        for (; LF.itemsLanded < LF.view.items.length && 2e3 + 160 * LF.itemsLanded + 630 <= yF;) this.onItemLanded(LF.itemsLanded), LF.itemsLanded++;
        yF >= LF.view.durationMs && (this.finish(), this.startNext(FF))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Hr(null)
      }
      startNext(FF) {
        if (0 === this.queue.length || this.isBusy()) return;
        const LF = this.queue.shift();
        this.token++;
        const yF = {
          token: this.token,
          day: LF.dailyRewardDay,
          coins: LF.dailyRewardCoins,
          items: LF.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: LF.dailyRewardDay === fF ? 24 : 14
        };
        this.playing = {
          view: yF,
          startedAt: FF,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Hr(yF), this.onStarted(yF)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Hr(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(FF) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const LF = this.held.length;
        this.held = this.held.filter((LF => FF - LF.receivedAt < 6e4)), this.held.length !== LF && this.onHeldCoinsChanged()
      }
    }

    function fy(FF, LF) {
      return 450 + 715 * FF / (LF - 1)
    }

    function ty(FF, LF) {
      return fy(FF, LF) + 650
    }
    const Xy = "skyblockMailboxView";
    class ky {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Hr = FF, this.isBusy = LF, this.onStarted = yF, this.now = EF, this.waiting = [], this.playing = null, this.token = 0, this.itemName = FF => FF
      }
      getSnapshot() {
        var FF, LF;
        return null !== (FF = null === (LF = this.playing) || void 0 === LF ? void 0 : LF.view) && void 0 !== FF ? FF : null
      }
      setItemName(FF) {
        this.itemName = FF
      }
      Ir(FF) {
        this.waiting.push(...FF.mailLetters), this.Kr()
      }
      Kr() {
        const FF = this.now();
        null !== this.playing && FF - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Hr(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(FF)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Hr(null)
      }
      start(FF) {
        const LF = this.waiting.slice(0, 3);
        this.token++;
        const yF = {
          token: this.token,
          letters: LF.map((FF => this.toView(FF))),
          more: this.waiting.length - LF.length,
          durationMs: 4500 + 700 * LF.length
        };
        this.waiting = [], this.playing = {
          view: yF,
          startedAt: FF
        }, this.Hr(yF), this.onStarted(yF)
      }
      toView(FF) {
        return {
          coins: FF.mailCoins,
          items: FF.mailItems.map((FF => {
            var LF;
            return {
              itemName: FF.mailItemName,
              amount: FF.mailItemAmount,
              label: null !== (LF = FF.mailItemLabel) && void 0 !== LF ? LF : this.itemName(FF.mailItemName)
            }
          })),
          reasonKey: FF.mailReasonKey,
          reasonParams: FF.mailReasonParams
        }
      }
    }
    const Py = "skyblockQuestGraphView",
      ny = "skyblockDevQuestJump";

    function Iy(FF) {
      if (0 === FF.length) return "";
      const LF = [`M ${FF[0].x} ${FF[0].y}`];
      for (let EF = 1; EF < FF.length - 1; EF++) {
        const yF = FF[EF + 1];
        LF.push(`Q ${FF[EF].x} ${FF[EF].y} ${(FF[EF].x+yF.x)/2} ${(FF[EF].y+yF.y)/2}`)
      }
      const yF = FF[FF.length - 1];
      return LF.push(`L ${yF.x} ${yF.y}`), LF.join(" ")
    }

    function Dy(FF, LF) {
      return FF < LF ? `${FF}|${LF}` : `${LF}|${FF}`
    }
    class Wy extends HF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          UF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          ZF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          pF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(FF, yF, EF), this.translate = LF, this.requestJump = VF, this.requestArrive = UF, this.storage = ZF, this.now = pF, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = FF => {
          FF !== this.hoveredId && (this.hoveredId = FF, this.emit())
        }, this.jump = FF => {
          this.close(), this.requestJump(FF)
        }
      }
      Ir(FF) {
        if (!this.yJ)
          if ("graph" !== FF.kind) {
            if ("jumping" === FF.kind) {
              const LF = {
                questId: FF.graphQuestId,
                variation: FF.graphVariation,
                completes: FF.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(ny, LF)
            }
          } else {
            const LF = ++this.graphCount;
            yF.e(164).then((() => yF(9452))).then((yF => {
              let {
                default: EF
              } = yF;
              this.yJ || LF !== this.graphCount || (this.layout = function(FF, LF, yF) {
                var EF, VF;
                const UF = new FF.graphlib.Graph;
                UF.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), UF.setDefaultEdgeLabel((() => ({})));
                const ZF = new Set;
                for (const NF of LF) ZF.add(NF.graphQuestId), UF.setNode(NF.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const pF = yF.filter((FF => ZF.has(FF.graphFromId) && ZF.has(FF.graphToId) && FF.graphFromId !== FF.graphToId)),
                  uF = new Map;
                for (const NF of [...pF].sort(((FF, LF) => Number("awaits" === FF.graphEdgeKind) - Number("awaits" === LF.graphEdgeKind)))) {
                  const FF = Dy(NF.graphFromId, NF.graphToId);
                  uF.has(FF) || (uF.set(FF, NF), UF.setEdge(NF.graphFromId, NF.graphToId))
                }
                FF.layout(UF);
                const HF = UF.graph();
                return {
                  width: Math.ceil(null !== (EF = HF.width) && void 0 !== EF ? EF : 0),
                  height: Math.ceil(null !== (VF = HF.height) && void 0 !== VF ? VF : 0),
                  nodes: LF.map((FF => {
                    var LF, yF;
                    const EF = UF.node(FF.graphQuestId);
                    return {
                      node: FF,
                      left: (null !== (LF = EF.x) && void 0 !== LF ? LF : 0) - 95,
                      top: (null !== (yF = EF.y) && void 0 !== yF ? yF : 0) - 26
                    }
                  })),
                  edges: pF.map((FF => {
                    var LF;
                    const yF = uF.get(Dy(FF.graphFromId, FF.graphToId)),
                      EF = null !== (LF = UF.edge(yF.graphFromId, yF.graphToId).points) && void 0 !== LF ? LF : [];
                    return {
                      edge: FF,
                      key: `${FF.graphFromId}|${FF.graphToId}|${FF.graphEdgeKind}`,
                      path: Iy(yF.graphFromId === FF.graphFromId ? EF : [...EF].reverse())
                    }
                  })),
                  plans: new Map(LF.map((FF => [FF.graphQuestId, new Set([FF.graphQuestId, ...FF.graphPlanIds])])))
                }
              }(EF, FF.graphNodes, FF.graphEdges), this.show())
            })).catch((FF => {
              console.error("The quest graph could not be laid out", FF)
            }))
          }
      }
      resumeJump(FF) {
        const LF = this.storage.getItem(ny);
        this.storage.removeItem(ny), null === LF || LF.variation !== FF || this.now() - LF.departedAt > 6e4 || this.requestArrive(LF.questId, LF.completes)
      }
      setTranslator(FF) {
        this.translate = FF, this.emit()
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
        var FF, LF;
        return null !== (FF = null === this.hoveredId || null === (LF = this.layout) || void 0 === LF ? void 0 : LF.plans.get(this.hoveredId)) && void 0 !== FF ? FF : new Set
      }
      buildSnapshot() {
        const FF = this.layout;
        if (null === FF) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const LF = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: FF.width,
          height: FF.height,
          nodes: FF.nodes.map((FF => {
            let {
              node: yF,
              left: EF,
              top: VF
            } = FF;
            return {
              id: yF.graphQuestId,
              name: this.translate(yF.graphNameKey),
              detail: null === yF.graphGiverName ? yF.graphZoneId : `${yF.graphGiverName} \xb7 ${yF.graphZoneId}`,
              state: yF.graphState,
              left: EF,
              top: VF,
              inPlan: LF.has(yF.graphQuestId),
              hovered: yF.graphQuestId === this.hoveredId
            }
          })),
          edges: FF.edges.map((FF => {
            let {
              edge: yF,
              key: EF,
              path: VF
            } = FF;
            return {
              key: EF,
              kind: yF.graphEdgeKind,
              path: VF,
              inPlan: LF.has(yF.graphFromId) && LF.has(yF.graphToId)
            }
          })),
          planning: LF.size > 0
        }
      }
    }
    var Ky = yF(9830);
    const cy = 250,
      my = 2150,
      hy = -2.8,
      zy = 2.2,
      By = -27,
      oy = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      sy = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      Sy = Math.round(50 + 1e3 * (sy.delay + sy.period / 2)),
      ly = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Oy = Array.from({
        length: 26
      }, ((FF, LF) => {
        const yF = 2.39996 * LF,
          EF = .5 + .618034 * LF % 1 * .23,
          VF = LF % 3 !== 2;
        return {
          rune: VF ? ly[7 * LF % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(yF)*EF).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(yF)*EF).toFixed(3)})`,
            "--spin": 40 * (LF % 5 - 2) + "deg",
            "--size": (VF ? 1 + LF % 4 * .2 : .3 + LF % 2 * .15) + "rem",
            "--duration": `${(1.8+7*LF%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*LF%3).toFixed(2)}s`
          }
        }
      }));

    function jy(FF, LF) {
      return Array.from({
        length: 30 + 3 * FF + (LF ? 10 : 0)
      }, ((FF, LF) => {
        const yF = LF < 4,
          EF = yF ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          VF = yF ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          UF = yF ? 2.2 : .6 + Math.random(),
          ZF = yF ? .3 : Math.random() < .5 ? .16 : .24,
          pF = yF ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": EF,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${VF.toFixed(2)}rem`,
          "--length": `${UF.toFixed(2)}rem`,
          "--width": `${ZF}rem`,
          "--duration": `${Math.round(pF)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Yy(FF) {
      let {
        zeta: LF,
        period: yF
      } = FF;
      const EF = 2 * Math.PI / yF;
      return {
        w: EF,
        decay: LF * EF / Math.sqrt(1 - LF * LF)
      }
    }
    let xy = !1;

    function Ty() {
      if (xy) return;
      xy = !0;
      const FF = document.createElement("style");
      FF.textContent = function() {
        const FF = Yy(oy),
          LF = Yy(sy),
          yF = LF => Math.exp(-FF.decay * LF) * Math.sin(FF.w * LF),
          EF = yF(Math.atan(FF.w / FF.decay) / FF.w),
          VF = .25,
          UF = 2.15,
          ZF = Math.round(215),
          pF = [];
        for (let uF = 0; uF <= ZF; uF++) {
          const FF = uF / ZF * UF;
          let HF = Math.sin(Math.min(FF, VF) / VF * Math.PI / 2) ** 2,
            NF = 0,
            rF = 1,
            AF = 1 - .2 * HF,
            CF = 1;
          if (FF >= VF) {
            const ZF = FF - VF,
              pF = Math.max(0, ZF - .05);
            HF = Math.exp(-pF / .05), NF = yF(pF + oy.lead * (1 - Math.exp(-pF / oy.rush))) / EF;
            const uF = pF - sy.delay,
              JF = uF <= 0 ? 0 : 1 - Math.exp(-LF.decay * uF) * (Math.cos(LF.w * uF) + LF.decay / LF.w * Math.sin(LF.w * uF)),
              GF = Math.max(0, (FF - 1.77) / (UF - 1.77));
            rF = (1 + (sy.to - 1) * JF) * (1 + .08 * GF), AF = 1.1 + 1.5 * Math.exp(-ZF / .07) + .3 * Math.exp(-(((1e3 * ZF - Sy) / 100) ** 2)) + .8 * GF, CF = 1 - GF ** 1.5
          }
          const JF = .15 * HF + hy * NF,
            GF = -.1 * HF + zy * NF,
            eF = 3 * HF + By * NF;
          pF.push(`${(uF/ZF*100).toFixed(3)}% { opacity: ${CF.toFixed(3)}; transform: translate(${JF.toFixed(3)}rem, ${GF.toFixed(3)}rem) rotate(${eF.toFixed(2)}deg) scale(${rF.toFixed(3)}); filter: brightness(${AF.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${pF.join(" ")} }`
      }(), document.head.append(FF)
    }
    const iy = "skyblockForgeView",
      dy = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class FE extends HF {
      constructor(FF, LF, yF, VF, UF) {
        super(FF, yF, VF), this.translate = LF, this.requestForge = UF, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (FF, LF) => {
          var yF, EF;
          null !== this.forging || (null !== (yF = this.owned[(0, Ky.q)(LF, FF)]) && void 0 !== yF ? yF : 0) <= 0 || (this.selected[FF] = this.selected[FF] === LF ? null : LF, this.status = null, null === (EF = this.onPartSelected) || void 0 === EF || EF.call(this), this.emit())
        }, this.forge = FF => {
          var LF, yF;
          const VF = this.selectedParts();
          if (null === VF || this.awaitingReply || null !== this.forging || !this.open) return;
          const UF = (0, Ky.m)(VF);
          if (null === UF || UF.coalCost > this.coal) return;
          const ZF = this.preview(UF),
            pF = null !== (LF = null === (yF = this.onForgeStarted) || void 0 === yF ? void 0 : yF.call(this, ZF.tier, ZF.named, FF)) && void 0 !== LF ? LF : () => {};
          if (this.dropArrival(), FF) {
            const FF = {
              id: ++this.forgeId,
              preview: ZF,
              timers: [],
              stopSounds: pF,
              landed: !1,
              reply: null
            };
            FF.timers.push(setTimeout((() => {
              FF.landed = !0, null !== FF.reply && (this.apply(FF.reply), FF.reply = null, this.emit())
            }), cy), setTimeout((() => {
              this.finishForge(FF)
            }), my)), this.forging = FF
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), EF.c), this.emit(), this.requestForge(VF)
        }, this.snapshot = this.buildSnapshot()
      }
      Ir(FF) {
        var LF;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === FF.forgeMessageKind) return this.dropForge(), this.apply(FF), this.status = null, this.show(), void(null === (LF = this.onOpened) || void 0 === LF || LF.call(this));
        const yF = this.forging;
        if (null !== yF && null !== FF.forgeRefusalKey) this.dropForge();
        else if (null !== yF && !yF.landed) return void(yF.reply = FF);
        this.apply(FF), this.emit()
      }
      apply(FF) {
        if (this.owned = FF.forgeOwnedParts, this.coal = FF.forgeCoalOwned, this.keepSelectionOwned("open" === FF.forgeMessageKind), null !== FF.forgeForgedSwordId) {
          var LF;
          const yF = (0, Ky.m)(FF.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (LF = null === yF || void 0 === yF ? void 0 : yF.displayName) && void 0 !== LF ? LF : ""
            }
          }
        } else null !== FF.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: FF.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(FF) {
        this.translate = FF, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(FF) {
        var LF;
        this.forging = null;
        const yF = this.selectedParts(),
          EF = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: FF.id,
          sameSword: null !== yF && (null === (LF = (0, Ky.m)(yF)) || void 0 === LF ? void 0 : LF.displayName) === FF.preview.name,
          timer: EF
        }, this.emit()
      }
      dropForge() {
        const FF = this.forging;
        if (null !== FF) {
          this.forging = null;
          for (const LF of FF.timers) clearTimeout(LF);
          FF.stopSounds(), null !== FF.reply && this.apply(FF.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var FF, LF, yF;
        const EF = this.selectedParts(),
          VF = null === EF ? null : (0, Ky.m)(EF),
          UF = null !== (FF = null === (LF = this.forging) || void 0 === LF ? void 0 : LF.preview) && void 0 !== FF ? FF : null === VF ? null : this.preview(VF);
        return {
          enabled: this.received,
          open: this.open,
          slots: Ky.k.map((FF => ({
            kind: FF,
            label: this.translate(dy[FF]),
            parts: this.partsFor(FF)
          }))),
          coalOwned: this.coal,
          preview: UF,
          unformedSword: Ky.h[null !== (yF = this.selected.Blade) && void 0 !== yF ? yF : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((FF => FF > 0)),
          canForge: null !== UF && !UF.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(FF) {
        return {
          name: FF.displayName,
          lore: FF.lore,
          baseSword: FF.baseSword,
          enchantmentTier: FF.enchantmentTier,
          tier: Number(FF.enchantmentTier.slice(-1)),
          named: FF.named,
          stats: this.stats(FF),
          effects: FF.effects,
          coalCost: FF.coalCost,
          coalShort: null === this.forging && FF.coalCost > this.coal
        }
      }
      partsFor(FF) {
        const LF = [];
        for (const EF of Ky.g) {
          var yF;
          const VF = (0, Ky.q)(EF, FF),
            UF = null !== (yF = this.owned[VF]) && void 0 !== yF ? yF : 0;
          UF > 0 && LF.push({
            material: EF,
            itemName: VF,
            owned: UF,
            selected: this.selected[FF] === EF,
            placeholder: !1
          })
        }
        if (0 === LF.length) {
          const yF = Ky.g[0];
          LF.push({
            material: yF,
            itemName: (0, Ky.q)(yF, FF),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return LF
      }
      stats(FF) {
        const LF = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${FF.powerMultiplier.toFixed(2)}`,
          better: FF.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${FF.damageMultiplier.toFixed(2)}`,
          better: FF.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/FF.cooldownMultiplier).toFixed(2)}`,
          better: FF.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${FF.knockbackMultiplier.toFixed(2)}`,
          better: FF.knockbackMultiplier > 1
        }];
        return FF.reachBonus > 0 && LF.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${FF.reachBonus.toFixed(1)}`,
          better: !0
        }), FF.damageReduction > 0 && LF.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*FF.damageReduction)}%`,
          better: !0
        }), LF
      }
      selectedParts() {
        const {
          Blade: FF,
          Guard: LF,
          Handle: yF
        } = this.selected;
        return null === FF || null === LF || null === yF ? null : {
          blade: FF,
          guard: LF,
          handle: yF
        }
      }
      keepSelectionOwned(FF) {
        for (const yF of Ky.k) {
          var LF;
          const EF = this.selected[yF];
          if (null !== EF && (null !== (LF = this.owned[(0, Ky.q)(EF, yF)]) && void 0 !== LF ? LF : 0) > 0) continue;
          if (!FF) {
            this.selected[yF] = null;
            continue
          }
          const VF = [...Ky.g].reverse().find((FF => {
            var LF;
            return (null !== (LF = this.owned[(0, Ky.q)(FF, yF)]) && void 0 !== LF ? LF : 0) > 0
          }));
          this.selected[yF] = null !== VF && void 0 !== VF ? VF : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const LE = "skyblockSmugglerView",
      yE = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class EE extends HF {
      constructor(FF, LF, yF, VF, UF) {
        super(FF, yF, VF), this.translate = LF, this.requestBuy = UF, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = FF => FF, this.onBought = null, this.buy = FF => {
          const LF = this.deals[FF];
          void 0 !== LF && !this.awaitingReply && this.open && !this.soldOut.has(FF) && this.canAfford(LF) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), EF.c), this.emit(), this.requestBuy(this.day, FF))
        }, this.snapshot = this.buildSnapshot()
      }
      Ir(FF) {
        if (this.received = !0, this.day = FF.smugglerDay, this.deals = FF.smugglerDeals, this.rivets = FF.smugglerRivetsOwned, this.crests = FF.smugglerCrestsOwned, this.soldOut = new Set(FF.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + FF.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === FF.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = FF.smugglerBoughtSlot, null !== FF.smugglerBoughtSlot) {
          var LF, yF;
          const EF = this.deals[FF.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === EF ? "" : this.dealName(EF),
              amount: String(null !== (LF = null === EF || void 0 === EF ? void 0 : EF.smugglerDealAmount) && void 0 !== LF ? LF : 0)
            }
          }, this.boughtCount++, null === (yF = this.onBought) || void 0 === yF || yF.call(this)
        } else null !== FF.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: FF.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(FF, LF, yF) {
        this.translate = FF, void 0 !== yF && (this.itemName = yF), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(FF) {
        if (null !== FF.smugglerDealUniqueName) return FF.smugglerDealUniqueName;
        const LF = yE[FF.smugglerDealItem];
        return void 0 === LF ? this.itemName(FF.smugglerDealItem) : this.translate(LF)
      }
      canAfford(FF) {
        return FF.smugglerDealRivets <= this.rivets && FF.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((FF, LF) => ({
            slot: LF,
            itemName: FF.smugglerDealItem,
            displayName: this.dealName(FF),
            enchantmentTier: FF.smugglerDealEnchantmentTier,
            amount: FF.smugglerDealAmount,
            rivets: FF.smugglerDealRivets,
            crests: FF.smugglerDealCrests,
            soldOut: this.soldOut.has(LF),
            justBought: this.boughtSlot === LF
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
    const VE = "skyblockPassageView",
      UE = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function ZE(FF, LF) {
      return FF(UE[LF])
    }

    function pE(FF, LF, yF, EF) {
      const VF = Math.ceil((yF - EF) / 864e5),
        UF = ZE(FF, LF);
      return VF > 1 ? FF("skyblockGame:passageNextDays", {
        phase: UF,
        days: String(VF)
      }) : FF("skyblockGame:passageNextSoon", {
        phase: UF
      })
    }
    class uE extends HF {
      constructor(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(FF, yF, EF), this.translate = LF, this.now = VF, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = FF => FF, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Ir(FF) {
        this.message = FF, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(FF, LF, yF) {
        this.translate = FF, void 0 !== yF && (this.itemName = yF), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(FF) {
        return {
          itemName: FF.passageFish,
          displayName: this.itemName(FF.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(FF.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const FF = this.message;
        return null === FF ? {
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
          phase: FF.passagePhase,
          phaseName: ZE(this.translate, FF.passagePhase),
          visitors: FF.passageVisitors.map((FF => this.describe(FF))),
          resting: this.describe(FF.passageResting),
          nextPhase: FF.passageNextPhase,
          next: pE(this.translate, FF.passageNextPhase, FF.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const HE = "skyblockKeepersChairView";
    class NE extends HF {
      constructor(FF, LF, yF, VF, UF) {
        let ZF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(FF, yF, VF), this.translate = LF, this.requestAim = UF, this.now = ZF, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = FF => FF, this.aim = FF => {
          !this.awaitingReply && this.open && this.atChair && FF !== this.favoured && (null === FF || this.islands.some((LF => LF.keepersChairIslandId === FF && LF.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), EF.c), this.emit(), this.requestAim(FF))
        }, this.snapshot = this.buildSnapshot()
      }
      Ir(FF) {
        var LF, yF;
        this.received = !0;
        const EF = this.favoured,
          VF = this.atChair;
        var UF;
        return this.islands = FF.keepersChairIslands, this.favoured = FF.keepersChairFavoured, this.passage = null !== (LF = FF.keepersChairPassage) && void 0 !== LF ? LF : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (yF = FF.keepersChairAtChair) || void 0 === yF || yF, "place" === FF.keepersChairMessageKind ? (!VF && this.atChair && "refused" === (null === (UF = this.status) || void 0 === UF ? void 0 : UF.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === FF.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== FF.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: FF.keepersChairRefusalKey,
          island: null
        } : this.favoured !== EF && (this.status = null === this.favoured ? {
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
      receivePassage(FF) {
        this.received && (this.passage = FF, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(FF, LF, yF) {
        this.translate = FF, void 0 !== yF && (this.itemName = yF), this.emit()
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
      islandName(FF) {
        const LF = this.islands.find((LF => LF.keepersChairIslandId === FF));
        return void 0 === LF ? FF : this.translate(LF.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const FF = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          LF = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((FF => {
            const LF = FF.keepersChairFeaturedFish;
            return {
              id: FF.keepersChairIslandId,
              name: this.translate(FF.keepersChairIslandNameKey),
              relit: FF.keepersChairIslandRelit,
              featuredFish: null === LF ? null : {
                itemName: LF,
                displayName: this.itemName(LF)
              },
              favoured: FF.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === FF ? null : {
            tone: FF.tone,
            text: this.translate(FF.key, null === FF.island ? void 0 : {
              island: this.islandName(FF.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === LF ? null : {
            phase: LF.keepersChairPassagePhase,
            phaseName: ZE(this.translate, LF.keepersChairPassagePhase),
            nextPhase: LF.keepersChairPassageNextPhase,
            next: pE(this.translate, LF.keepersChairPassageNextPhase, LF.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const rE = "skyblockReachLogView",
      AE = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      CE = "Caught Fish",
      JE = [1, 2, 4];

    function GE(FF, LF) {
      return FF.map((FF => ({
        ...FF,
        reachLogPageFish: FF.reachLogPageFish.map((FF => ({
          ...FF,
          reachLogFishFresh: LF(FF)
        })))
      })))
    }
    class eE extends HF {
      constructor(FF, LF, yF, VF, UF) {
        super(FF, yF, VF), this.translate = LF, this.requestOpen = UF, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = FF => FF, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), EF.c), this.emit(), this.requestOpen()))
        }, this.selectPage = FF => {
          this.pages.some((LF => LF.reachLogIslandId === FF)) && (this.selected = FF, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Ir(FF) {
        if (this.received = !0, "status" === FF.reachLogMessageKind) return !0 === FF.reachLogNews && this.markNews(), this.serverFresh = FF.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const LF = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== FF.reachLogMessageKind)
          if (this.pageViews = null, this.pages = GE(FF.reachLogPages, (FF => FF.reachLogFishFresh || this.heldFresh.has(FF.reachLogFishItem))), this.letGoShown = FF.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, LF) this.showPages();
          else {
            for (const FF of this.pages)
              for (const LF of FF.reachLogPageFish) LF.reachLogFishFresh && this.heldFresh.add(LF.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(FF, LF, yF) {
        this.translate = FF, this.pageViews = null, void 0 !== yF && (this.itemName = yF), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = GE(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var FF, LF, yF, EF;
        const VF = this.pages.find((FF => FF.reachLogPageFish.some((FF => FF.reachLogFishFresh))));
        if (void 0 !== VF) return VF.reachLogIslandId;
        if (null !== this.selected && this.pages.some((FF => FF.reachLogIslandId === this.selected))) return this.selected;
        return null !== (FF = null !== (LF = null === (yF = this.pages.filter((FF => FF.reachLogIslandAwake)).at(-1)) || void 0 === yF ? void 0 : yF.reachLogIslandId) && void 0 !== LF ? LF : null === (EF = this.pages[0]) || void 0 === EF ? void 0 : EF.reachLogIslandId) && void 0 !== FF ? FF : null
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
        return this.pages.map((FF => {
          var LF;
          return {
            id: FF.reachLogIslandId,
            name: this.translate(FF.reachLogIslandNameKey),
            awake: FF.reachLogIslandAwake,
            gold: FF.reachLogPageGold,
            caught: FF.reachLogPageFish.filter((FF => FF.reachLogFishCaught && !FF.reachLogFishVisitor)).length,
            total: FF.reachLogPageFish.filter((FF => !FF.reachLogFishVisitor)).length,
            fish: FF.reachLogPageFish.map((FF => {
              const LF = FF.reachLogFishBestKg;
              return {
                itemName: FF.reachLogFishItem,
                name: FF.reachLogFishCaught ? this.itemName(FF.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: FF.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / FF.reachLogFishChance))
                }),
                best: FF.reachLogFishCaught ? null === LF ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: LF.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: FF.reachLogFishMarks,
                ribbons: JE.map((LF => 0 !== (FF.reachLogFishRibbons & LF))),
                glimmer: 0 !== (8 & FF.reachLogFishRibbons),
                halo: 0 !== (32 & FF.reachLogFishRibbons),
                fresh: FF.reachLogFishFresh,
                visitor: FF.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (LF = FF.reachLogPageReturner) && void 0 !== LF ? LF : null)
          }
        }))
      }
      buildReturner(FF) {
        return null === FF ? null : {
          itemName: FF.reachLogReturnerFishItem,
          line: this.translate(FF.reachLogReturnerLineKey, {
            name: this.translate(FF.reachLogReturnerNameKey),
            trinket: this.translate(FF.reachLogReturnerTrinketKey)
          }),
          back: FF.reachLogReturnerBack
        }
      }
      receivePassagePhase(FF) {
        null !== this.passagePhase && this.passagePhase !== FF && (this.pagesCurrent = !1), this.passagePhase = FF
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const bE = "skyblockLampLightView";
    class vE {
      constructor(FF, LF, yF) {
        this.Hr = FF, this.translate = LF, this.requestCommand = yF, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.yJ = !1, this.getSnapshot = () => this.snapshot, this.setRelease = FF => {
          FF ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = FF => {
          this.send("buy", FF)
        }, this.socket = FF => {
          this.send("socket", null !== FF && void 0 !== FF ? FF : DF)
        }, this.wearTint = FF => {
          this.send("tint", null !== FF && void 0 !== FF ? FF : DF)
        }, this.setSituation = FF => {
          this.situation = FF, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ir(FF) {
        if (this.message = FF, null !== FF.lampLightShop && (this.shop = FF.lampLightShop), "open" === FF.lampLightKind && (this.refusalKey = null), "reply" === FF.lampLightKind) {
          var LF, yF;
          const UF = FF.lampLightReplyTag,
            ZF = null !== UF && UF === (null === (LF = this.pendingOff) || void 0 === LF ? void 0 : LF.tag);
          var EF, VF;
          if (ZF ? this.settleOff() : null !== UF && UF === (null === (yF = this.pending) || void 0 === yF ? void 0 : yF.tag) && this.settleReply(), this.refusalKey = FF.lampLightRefusalKey, null !== FF.lampLightBought && !ZF) this.sparkle = {
            id: FF.lampLightBought,
            count: (null !== (EF = null === (VF = this.sparkle) || void 0 === VF ? void 0 : VF.count) && void 0 !== EF ? EF : 0) + 1
          }
        }
        FF.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === FF.lampLightKind && (this.lastGained = FF.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(FF) {
        FF !== this.atChair && (this.atChair = FF, FF && (this.refusalKey = null), this.emit())
      }
      setTranslator(FF, LF) {
        this.translate = FF, this.locale = null !== LF && void 0 !== LF ? LF : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.yJ = !0
      }
      send(FF, LF) {
        var yF;
        null === this.pending && "ready" === (null === (yF = this.message) || void 0 === yF ? void 0 : yF.lampLightStatus) && this.atChair && (this.pending = this.request(FF, LF, (() => {
          this.pending = null
        })), this.emit())
      }
      request(FF, LF, yF) {
        const VF = ++this.lastTag,
          UF = setTimeout((() => {
            yF(), this.emit()
          }), EF.c);
        return this.requestCommand({
          lampLightVerb: FF,
          lampLightChoice: LF,
          lampLightCommandTag: VF
        }), {
          tag: VF,
          timeout: UF
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.yJ || (this.snapshot = this.buildSnapshot(), this.Hr(this.snapshot))
      }
      formatLight(FF) {
        return Math.floor(FF).toLocaleString(this.locale)
      }
      formatPercent(FF) {
        const LF = 100 * FF;
        return LF >= 10 ? Math.round(LF).toLocaleString(this.locale) : LF.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(FF, LF) {
        if ("bite" === FF) return this.translate("skyblockGame:lampLightBite", {
          seconds: (LF.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === FF) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(LF.lampLightRareChance)
        });
        if ("notice" === FF) return null === LF.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(LF.lampLightNoticeChance)
        });
        const yF = "meter" === FF ? LF.lampLightMeterCatches : LF.lampLightBloomCatches;
        return null === yF ? null : this.translate("meter" === FF ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(yF))
        })
      }
      oddsLines(FF, LF) {
        const yF = (FF, LF) => {
            var yF;
            return null !== (yF = {
              bite: LF.lampLightBiteMs,
              rare: LF.lampLightRareChance,
              meter: LF.lampLightMeterCatches,
              bloom: LF.lampLightBloomCatches,
              notice: LF.lampLightNoticeChance
            } [FF]) && void 0 !== yF ? yF : 0
          },
          EF = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          VF = [];
        for (const UF of ["bite", "rare", "meter", "bloom", "notice"]) {
          const ZF = this.formatOdds(UF, FF),
            pF = this.formatOdds(UF, LF);
          if (null === ZF || null === pF || "bite" !== UF && "rare" !== UF && ZF === pF) continue;
          const uF = yF(UF, LF) - yF(UF, FF),
            HF = EF[UF] ? uF < 0 : uF > 0;
          VF.push({
            label: UF,
            before: ZF,
            after: pF,
            tone: ZF === pF ? "same" : HF ? "better" : "worse"
          })
        }
        return VF
      }
      charmView(FF, LF, yF) {
        const EF = FF.lampLightCharmId.charAt(0).toUpperCase() + FF.lampLightCharmId.slice(1),
          VF = "bloom" === this.situation;
        return {
          id: FF.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${EF}`),
          effect: this.translate(`skyblockGame:lampLightCharm${EF}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(FF.lampLightCharmCost)
          }),
          owned: FF.lampLightCharmOwned,
          affordable: yF >= FF.lampLightCharmCost,
          socketed: LF.lampLightSocketed === FF.lampLightCharmId,
          lines: this.oddsLines(VF ? LF.lampLightBareBloom : LF.lampLightBareOpen, VF ? FF.lampLightCharmBloom : FF.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var FF, LF, yF, EF;
        const VF = this.message,
          UF = "ready" === (null === VF || void 0 === VF ? void 0 : VF.lampLightStatus) ? this.shop : null,
          ZF = null !== (FF = null === VF || void 0 === VF ? void 0 : VF.lampLightBalance) && void 0 !== FF ? FF : 0,
          pF = this.atChair,
          uF = "loading" === (null === VF || void 0 === VF ? void 0 : VF.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === VF || void 0 === VF ? void 0 : VF.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          HF = "ready" !== (null === VF || void 0 === VF ? void 0 : VF.lampLightStatus) || pF ? null !== (LF = this.refusalKey) && void 0 !== LF ? LF : uF : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== VF && "locked" !== VF.lampLightStatus,
          status: null !== (yF = null === VF || void 0 === VF ? void 0 : VF.lampLightStatus) && void 0 !== yF ? yF : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(ZF)
          }),
          releasing: null !== (EF = null === VF || void 0 === VF ? void 0 : VF.lampLightReleasing) && void 0 !== EF && EF,
          gained: null === VF || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === VF || void 0 === VF ? void 0 : VF.lampLightStatus) && pF && null === this.pending,
          situation: this.situation,
          shop: null === UF ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: UF.lampLightOddsRod,
              island: this.translate(UF.lampLightIslandNameKey)
            }),
            heldRod: null !== UF.lampLightHeldRod,
            charms: UF.lampLightCharms.map((FF => this.charmView(FF, UF, ZF))),
            tints: UF.lampLightTints.map((FF => {
              const LF = FF.lampLightTintId,
                [yF, EF, VF] = FF.lampLightTintColour;
              return {
                id: LF,
                name: this.translate(`skyblockGame:lampLightTint${LF.charAt(0).toUpperCase()}${LF.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(FF.lampLightTintCost)
                }),
                owned: FF.lampLightTintOwned,
                affordable: ZF >= FF.lampLightTintCost,
                wearing: UF.lampLightTint === LF,
                colour: `rgb(${yF}, ${EF}, ${VF})`
              }
            })),
            wearingIslandColours: null === UF.lampLightTint
          },
          notice: null === HF ? null : this.translate(HF),
          sparkle: this.sparkle
        }
      }
    }
    const QE = "skyblockMagmawardView";
    class ME {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Hr = FF, this.now = LF, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = BF.map((() => 0)), this.wornAt = BF.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Ir(FF) {
        var LF, yF;
        const EF = BF.map(((LF, yF) => !0 === FF.magmawardPiecesWorn[yF]));
        if (!EF.includes(!0)) return this.snapshot = null, void this.Hr(null);
        const VF = this.now(),
          UF = this.snapshot;
        null === UF && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const ZF = FF.magmawardFuelCarried,
          pF = !EF.includes(!1);
        let uF = null !== (LF = null === UF || void 0 === UF ? void 0 : UF.pulse) && void 0 !== LF ? LF : null,
          HF = null !== (yF = null === UF || void 0 === UF ? void 0 : UF.flare) && void 0 !== yF ? yF : null;
        FF.magmawardFuelBurned ? (uF = "burn", HF = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = VF, this.flareAt = VF) : null !== UF && ZF > UF.fuel && (uF = "gain", this.pulseToken++, this.pulseAt = VF), pF && null !== UF && !UF.fullSet && (HF = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = VF, this.setLitAt = VF);
        const NF = BF.map(((FF, LF) => (EF[LF] && null !== UF && !UF.pieces[LF].worn && (this.wornTokens[LF]++, this.wornAt[LF] = VF), {
          itemName: FF,
          worn: EF[LF],
          wornToken: this.wornTokens[LF],
          justWorn: EF[LF] && this.isPlaying(this.wornAt[LF], VF)
        })));
        this.snapshot = {
          pieces: NF,
          wornCount: EF.filter(Boolean).length,
          fullSet: pF,
          fuel: ZF,
          fuelState: ZF <= 0 ? "empty" : ZF <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, VF) ? uF : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, VF) ? HF : null,
          flareToken: this.flareToken,
          setLit: pF && this.isPlaying(this.setLitAt, VF),
          setLitToken: this.setLitToken
        }, this.Hr(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Hr(null)
      }
      isPlaying(FF, LF) {
        return LF - FF < 1200
      }
    }
    const wE = "skyblockGlowtideView";
    class aE {
      constructor(FF) {
        this.Hr = FF, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = FF => {
          this.arrow = FF, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Ir(FF) {
        this.bloom = FF.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Hr(null))
      }
      afterRender(FF, LF) {
        const yF = this.bloom;
        if (null === yF || null === FF) return;
        const EF = yF.glowtideBloomX - FF[0],
          VF = yF.glowtideBloomZ - FF[2],
          UF = Math.hypot(EF, VF),
          ZF = this.snapshot,
          pF = null !== ZF && void 0 !== ZF && ZF.inRange ? 1 : 0,
          uF = UF <= 12.5 + pF && FF[1] - yF.glowtideBloomY <= 10 + pF;
        !uF || null !== ZF && void 0 !== ZF && ZF.inRange || this.inRangeToken++;
        const HF = {
          colour: yF.glowtideBloomColour,
          inRange: uF,
          distance: Math.round(UF),
          inRangeToken: this.inRangeToken
        };
        (null === ZF || HF.colour !== ZF.colour || HF.inRange !== ZF.inRange || !uF && HF.distance !== ZF.distance) && (this.snapshot = HF, this.Hr(HF));
        const NF = AF.b.computeShortestRotation(LF, (0, AF.sb)([EF, 0, VF]));
        null === this.arrow || Math.abs(NF - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${NF}rad)`, this.arrowTurn = NF)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Hr(null)
      }
    }
    const RE = "skyblockGlowMeterView";
    class qE {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Hr = FF, this.now = LF, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Ir(FF) {
        const LF = this.now(),
          {
            glowMeterFill: yF,
            glowMeterCapacity: EF
          } = FF,
          VF = yF >= EF,
          UF = this.snapshot;
        null !== UF && (VF && !UF.full && (this.fullToken++, this.fullAt = LF), UF.full && !VF ? (this.burstToken++, this.burstAt = LF) : yF > UF.fill && (this.gainToken++, this.gainAt = LF)), this.snapshot = {
          fill: yF,
          capacity: EF,
          ratio: Math.min(1, Math.max(0, yF / EF)),
          full: VF,
          rares: FF.glowMeterRares,
          ready: VF && this.isPlaying(this.fullAt, LF),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, LF),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, LF),
          gainToken: this.gainToken
        }, this.Hr(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Hr(null)
      }
      isPlaying(FF, LF) {
        return LF - FF < 2e3
      }
    }
    const gE = "skyblockHushWaitView";
    class fE {
      constructor(FF) {
        this.Hr = FF, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Ir(FF) {
        let {
          hushWaitMs: LF,
          hushWaitTotalMs: yF,
          hushWaitLines: EF
        } = FF;
        if (this.clearTimers(), this.token++, 0 === EF.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (LF <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: EF[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const VF = Math.max(null !== yF && void 0 !== yF ? yF : LF, LF),
          UF = VF - LF,
          ZF = FF => VF * FF / EF.length,
          pF = FF => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: VF,
              elapsedMs: UF,
              line: EF[FF],
              lineIndex: FF
            })
          };
        let uF = 0;
        for (; uF + 1 < EF.length && ZF(uF + 1) <= UF;) uF++;
        pF(uF);
        for (let HF = uF + 1; HF < EF.length; HF++) this.later(ZF(HF) - UF, (() => {
          pF(HF)
        }));
        this.later(LF, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(FF) {
        this.snapshot = FF, this.Hr(FF)
      }
      later(FF, LF) {
        this.timers.push(setTimeout(LF, FF))
      }
      clearTimers() {
        for (const FF of this.timers) clearTimeout(FF);
        this.timers = []
      }
    }
    const tE = "skyblockTideChartsView",
      XE = 36e5,
      kE = 864e5;

    function PE(FF, LF, yF) {
      const [EF, VF, UF, ZF] = FF.tideChartArea, pF = Math.floor(LF), uF = Math.floor(yF);
      return pF >= EF && pF <= UF && uF >= VF && uF <= ZF
    }

    function nE(FF, LF, yF) {
      const [EF, VF, UF, ZF] = FF.tideChartWater;
      return function(FF, LF, yF, EF, VF, UF) {
        const ZF = 4 - oF(Math.floor(VF) - (FF - yF), yF);
        return 5 * oF(Math.floor(UF) - (LF - EF), EF) + ZF
      }(EF, VF, UF, ZF, LF, yF)
    }

    function IE(FF, LF, yF) {
      const EF = FF.tideCharts;
      for (let VF = 0; VF < EF.length; VF++)
        if (PE(EF[VF], LF, yF)) return EF[VF];
      return null
    }

    function DE(FF, LF, yF) {
      const EF = Math.max(0, LF - yF);
      return EF > kE ? FF("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(EF / kE))
      }) : EF > XE ? FF("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(EF / XE))
      }) : FF("skyblockGame:tideChartsTurnSoon")
    }
    class WE extends HF {
      constructor(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(FF, yF, EF), this.translate = LF, this.now = VF, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.EJ = FF => {
          this.picked = FF, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ir(FF) {
        const LF = this.message;
        if (null !== LF)
          for (const EF of FF.tideCharts) {
            var yF;
            const FF = LF.tideCharts.find((FF => FF.tideChartIsland === EF.tideChartIsland)),
              VF = EF.tideChartLit & ~(null !== (yF = null === FF || void 0 === FF ? void 0 : FF.tideChartLit) && void 0 !== yF ? yF : 0);
            void 0 !== FF && 0 !== VF && (this.pulse = {
              island: EF.tideChartIsland,
              cells: VF,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = FF, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(FF, LF) {
        var yF;
        const EF = null === this.message || Number.isNaN(FF) ? null : IE(this.message, FF, LF),
          VF = null !== (yF = null === EF || void 0 === EF ? void 0 : EF.tideChartIsland) && void 0 !== yF ? yF : null,
          UF = null === EF ? -1 : function(FF, LF, yF) {
            const [EF, VF, UF, ZF] = FF.tideChartWater;
            return function(FF, LF, yF, EF, VF, UF, ZF) {
              return ((VF - FF) / (yF + ZF)) ** 2 + ((UF - LF) / (EF + ZF)) ** 2 <= 1
            }(EF, VF, UF, ZF, LF, yF, 2) ? nE(FF, LF, yF) : -1
          }(EF, FF, LF);
        return (VF !== this.hereIsland || UF !== this.hereCell) && (this.hereIsland = VF, this.hereCell = UF, null !== VF && (this.lastIsland = VF), !0)
      }
      afterRender(FF) {
        if (null === this.message) return;
        this.lastX = null === FF ? Number.NaN : FF[0], this.lastZ = null === FF ? Number.NaN : FF[2];
        const LF = this.locate(this.lastX, this.lastZ),
          yF = this.expirePulses();
        (LF || yF || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const FF = this.now();
        return !(!this.open || FF - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = FF, DE(this.translate, this.message.tideChartTurnsInMs, FF - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(FF, LF) {
        const yF = null === this.message ? null : IE(this.message, FF, LF);
        if (null === yF) return;
        const EF = nE(yF, FF, LF);
        0 === (yF.tideChartPreBlank & 1 << EF) && (this.cast = {
          island: yF.tideChartIsland,
          cell: EF,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const FF = this.now();
        let LF = !1;
        return 0 !== this.pulse.cells && FF - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, LF = !0), null !== this.cast && FF - this.cast.atMs >= 1500 && (this.cast = null, LF = !0), LF
      }
      setTranslator(FF) {
        this.translate = FF, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(FF, LF) {
        var yF;
        return null !== (yF = FF.tideCharts.find((FF => FF.tideChartIsland === LF))) && void 0 !== yF ? yF : null
      }
      describe(FF) {
        var LF, yF, EF;
        const VF = FF.tideChartIsland,
          UF = [];
        for (let CF = 0; CF < 25; CF++) {
          const LF = 1 << CF;
          0 !== (FF.tideChartLit & LF) ? UF.push("lit") : 0 !== (FF.tideChartClear & LF) ? UF.push("clear") : 0 !== (FF.tideChartPreBlank & LF) ? UF.push("shore") : UF.push("water")
        }
        const ZF = function(FF) {
            let LF = 0;
            for (let yF = FF >>> 0; 0 !== yF; yF &= yF - 1) LF++;
            return LF
          }(FF.tideChartLit),
          pF = FF.tideChartInkCount,
          uF = this.translate(FF.tideChartIslandNameKey),
          HF = this.translate("skyblockGame:tideChartsLit", {
            lit: String(ZF),
            ink: String(pF)
          }),
          NF = null === FF.tideChartPictureNameKey ? null : this.translate(FF.tideChartPictureNameKey),
          rF = this.hereIsland === VF && -1 !== this.hereCell ? this.hereCell : null,
          AF = [`${uF}: ${HF}.`];
        if (null !== NF && AF.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: NF
          })), null !== rF) {
          const FF = Math.floor(rF / 5) + 1,
            LF = rF % 5 + 1;
          AF.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(FF),
            column: String(LF)
          }))
        }
        return {
          island: VF,
          islandName: uF,
          cells: UF,
          hereCell: rF,
          lit: ZF,
          ink: pF,
          litText: HF,
          pictureName: NF,
          gridLabel: AF.join(" "),
          pulseCells: this.pulse.island === VF ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (LF = this.cast) || void 0 === LF ? void 0 : LF.island) === VF ? this.cast.cell : null,
          castToken: null !== (yF = null === (EF = this.cast) || void 0 === EF ? void 0 : EF.token) && void 0 !== yF ? yF : 0
        }
      }
      buildSnapshot() {
        var FF, LF, yF;
        const EF = this.message;
        if (null === EF || 0 === EF.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const VF = this.findChart(EF, this.hereIsland),
          UF = null !== (FF = null !== (LF = null !== (yF = this.findChart(EF, this.open ? this.picked : null)) && void 0 !== yF ? yF : VF) && void 0 !== LF ? LF : this.findChart(EF, this.lastIsland)) && void 0 !== FF ? FF : EF.tideCharts[0],
          ZF = null === VF ? null : this.describe(VF);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: ZF,
          card: UF === VF ? ZF : this.describe(UF),
          turnsText: DE(this.translate, EF.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(EF.tideChartBookCount)
          }),
          tabs: EF.tideCharts.map((FF => ({
            island: FF.tideChartIsland,
            name: this.translate(FF.tideChartIslandNameKey),
            selected: FF.tideChartIsland === UF.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const KE = "skyblockRegularsView",
      cE = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      mE = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function hE(FF, LF) {
      return "given" === FF ? LF.given : "owed" === FF ? LF.owed : LF.goal
    }
    class zE extends HF {
      constructor(FF, LF, yF, EF) {
        super(FF, yF, EF), this.translate = LF, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = FF => FF, this.openIsland = FF => {
          this.selected = FF, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = FF => {
          this.selected = FF, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ir(FF) {
        this.message = FF, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const FF = this.openedFromReachLog;
        return this.openedFromReachLog = !1, FF
      }
      setTranslator(FF, LF, yF) {
        this.translate = FF, void 0 !== yF && (this.itemName = yF), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(FF, LF, yF) {
        return {
          text: this.translate(hE(FF, LF), yF),
          given: "given" === FF
        }
      }
      describeRegular(FF, LF) {
        const yF = this.translate,
          EF = null !== FF.regularKg,
          VF = FF.regularMeetings,
          UF = EF ? 0 === VF ? yF("skyblockGame:regularsNotMet") : 1 === VF ? yF("skyblockGame:regularsMeetingsOne") : yF("skyblockGame:regularsMeetings", {
            count: VF
          }) : "";
        return {
          id: FF.regularId,
          name: yF(FF.regularNameKey),
          line: yF(FF.regularLineKey),
          itemName: FF.regularFishItem,
          fishName: this.itemName(FF.regularFishItem),
          tagged: EF,
          size: null === FF.regularKg ? yF("skyblockGame:regularsNotTagged") : yF("skyblockGame:regularsSize", {
            kg: FF.regularKg.toFixed(1)
          }),
          meetings: UF,
          chance: yF("skyblockGame:regularsChance", {
            count: FF.regularOneInCasts
          }),
          resting: FF.regularRestingToday,
          gifts: [{
            text: yF("skyblockGame:regularsGiftFlare"),
            given: VF >= 3
          }, this.describeGift(FF.regularTintGift, cE, {
            tint: yF(FF.regularTintNameKey)
          })],
          history: [...FF.regularHistory].reverse().map((FF => {
            const EF = FF.regularMeetingKg.toFixed(1),
              VF = LF - FF.regularMeetingDay;
            return VF <= 0 ? yF("skyblockGame:regularsToday", {
              kg: EF
            }) : yF("skyblockGame:regularsDaysAgo", {
              days: VF,
              kg: EF
            })
          }))
        }
      }
      describeIsland(FF, LF) {
        return {
          id: FF.regularsIslandId,
          name: this.translate(FF.regularsIslandNameKey),
          charm: this.describeGift(FF.regularsCharmGift, mE, {
            charm: this.translate(FF.regularsCharmNameKey)
          }),
          regulars: FF.regularsList.map((FF => this.describeRegular(FF, LF)))
        }
      }
      buildSnapshot() {
        var FF, LF, yF, EF;
        const VF = this.message;
        if (null === VF) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const UF = VF.regularsIslands.map((FF => this.describeIsland(FF, VF.regularsToday))),
          ZF = null !== (FF = null !== (LF = null === (yF = UF.find((FF => FF.id === this.selected))) || void 0 === yF ? void 0 : yF.id) && void 0 !== LF ? LF : null === (EF = UF[0]) || void 0 === EF ? void 0 : EF.id) && void 0 !== FF ? FF : "";
        return {
          enabled: !0,
          open: this.open,
          selected: ZF,
          islands: UF
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const BE = "skyblockHiddenWatersView";
    class oE {
      constructor(FF) {
        this.Hr = FF, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Ir(FF) {
        this.snapshot = function(FF) {
          const [LF, yF] = FF.hiddenWatersMapSize, EF = (FF, EF) => ({
            left: 1 - FF / LF,
            top: EF / yF
          }), VF = new Map;
          for (const [ZF, pF] of FF.hiddenWatersGlimpses) {
            var UF;
            const FF = null !== (UF = VF.get(ZF)) && void 0 !== UF ? UF : [];
            FF.push(pF), VF.set(ZF, FF)
          }
          return {
            found: FF.hiddenWatersFound,
            total: FF.hiddenWatersTotal,
            aspect: yF / LF,
            pins: FF.hiddenWatersPins.map((FF => {
              let [LF, yF] = FF;
              return EF(LF, yF)
            })),
            islands: FF.hiddenWatersIslands.map((FF => {
              let [VF, UF, ZF, pF] = FF;
              const {
                left: uF,
                top: HF
              } = EF(ZF + 1, UF);
              return {
                left: uF,
                top: HF,
                width: (ZF + 1 - VF) / LF,
                height: (pF + 1 - UF) / yF
              }
            })),
            glimpses: VF
          }
        }(FF), this.Hr(this.snapshot)
      }
    }
    const sE = "skyblockDialogueView";
    class SE extends HF {
      constructor(FF, LF, yF, EF, VF) {
        super(FF, yF, EF), this.translate = LF, this.requestDialogue = VF, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = FF => {
          this.selection = {
            kind: "quest",
            questId: FF
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = FF => {
          this.selection = {
            kind: "character",
            npcId: FF
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ir(FF) {
        this.received = !0, this.scripts = FF.questDialogueScripts, this.speakers = new Map(FF.questDialogueSpeakers.map((FF => [FF.dialogueSpeakerId, FF]))), this.emit()
      }
      setTranslator(FF) {
        this.translate = FF, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var FF;
        const LF = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...LF,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const yF = this.selection;
        if ("quest" === yF.kind) {
          const FF = this.scripts.find((FF => FF.dialogueQuestId === yF.questId));
          return {
            ...LF,
            characters: [],
            questFocus: yF.questId,
            conversations: FF ? [this.conversation(FF)] : []
          }
        }
        const EF = [];
        for (let UF = this.scripts.length - 1; UF >= 0; UF--) {
          const FF = this.scripts[UF].dialogueLines;
          for (let LF = FF.length - 1; LF >= 0; LF--) EF.includes(FF[LF].dialogueSpeakerId) || EF.push(FF[LF].dialogueSpeakerId)
        }
        const VF = null !== yF.npcId && EF.includes(yF.npcId) ? yF.npcId : null !== (FF = EF[0]) && void 0 !== FF ? FF : null;
        return {
          ...LF,
          characters: EF.map((FF => {
            var LF, yF;
            return {
              id: FF,
              styling: null !== (LF = null === (yF = this.speakers.get(FF)) || void 0 === yF ? void 0 : yF.dialogueSpeakerStyling) && void 0 !== LF ? LF : FF,
              selected: FF === VF
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((FF => FF.dialogueLines.some((FF => FF.dialogueSpeakerId === VF)))).map((FF => this.conversation(FF))).reverse()
        }
      }
      conversation(FF) {
        let LF = null;
        return {
          questId: FF.dialogueQuestId,
          questName: this.translate(FF.dialogueQuestNameKey),
          completed: FF.dialogueQuestCompleted,
          lines: FF.dialogueLines.map(((FF, yF) => {
            var EF;
            const VF = FF.dialogueSpeakerId === LF || null === (EF = this.speakers.get(FF.dialogueSpeakerId)) || void 0 === EF ? void 0 : EF.dialogueSpeakerStyling;
            return LF = FF.dialogueSpeakerId, {
              key: yF,
              display: {
                line: {
                  translationKey: FF.dialogueLineKey,
                  params: this.params(FF.dialogueLineParams)
                },
                speakerName: VF,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(FF) {
        if (void 0 !== FF) return Object.fromEntries(Object.entries(FF).map((FF => {
          let [LF, yF] = FF;
          return [LF, "string" === typeof yF ? yF : this.translate(yF.translationKey)]
        })))
      }
    }
    var lE = yF(681),
      OE = yF(1533),
      jE = yF(104);
    const YE = "skyblockAutographsView";

    function xE(FF) {
      const LF = lE.g[FF];
      return {
        label: LF.chatTag.map((FF => FF.str)).join(""),
        icon: LF.icon,
        colour: LF.mainRGB
      }
    }
    class TE extends HF {
      constructor(FF) {
        let LF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = LF, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Ir(FF) {
        this.signatures = FF.autographSignatures, FF.autographOpen ? this.show() : this.emit()
      }
      setTranslator(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = LF, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var FF;
        const LF = null !== (FF = this.signatures) && void 0 !== FF ? FF : [],
          yF = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          EF = [...LF].sort(((FF, LF) => Number(null !== LF.autographRank) - Number(null !== FF.autographRank) || LF.autographSignedAtMs - FF.autographSignedAtMs)).map((FF => ({
            key: `${FF.autographSignedAtMs}|${FF.autographSignerName}`,
            name: (0, OE.e)(FF.autographSignerName, !jE.featureFlags.canSeeRealPlayerNames),
            rank: null === FF.autographRank ? null : xE(FF.autographRank),
            signedOn: yF.format(FF.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: EF,
          total: EF.length,
          rankTotal: EF.filter((FF => null !== FF.rank)).length
        }
      }
    }
    const iE = "skyblockHudView",
      dE = () => {},
      FV = {
        getItem: () => null,
        setItem: dE,
        removeItem: dE
      };
    class LV {
      constructor(FF) {
        let {
          translate: LF,
          translateWithIcons: yF,
          setMenuOpen: EF = dE,
          dismissMenu: VF = () => {
            EF(!1)
          },
          publishSkills: UF = dE,
          publishQuests: ZF = dE,
          publishQuestNotification: pF = dE,
          publishDungeons: uF = dE,
          publishCollections: HF = dE,
          publishMap: NF = dE,
          publishHud: AF = dE,
          publishPortalTransit: CF = dE,
          publishDailyReward: JF = dE,
          publishMailbox: GF = dE,
          publishQuestGraph: eF = dE,
          publishForge: bF = dE,
          publishSmuggler: vF = dE,
          publishKeepersChair: QF = dE,
          publishReachLog: MF = dE,
          publishLampLight: wF = dE,
          publishMagmaward: RF = dE,
          publishGlowtide: qF = dE,
          publishGlowMeter: gF = dE,
          publishHushWait: fF = dE,
          publishPassage: tF = dE,
          publishTideCharts: XF = dE,
          publishRegulars: kF = dE,
          publishHiddenWaters: PF = dE,
          publishDialogue: nF = dE,
          publishAutographs: IF = dE,
          isLoadingScreenUp: DF = () => !1,
          onDailyRewardCoinLanded: WF = dE,
          onDailyRewardStarted: KF = dE,
          onDailyRewardFinished: cF = dE,
          onDailyRewardItemLanded: mF = dE,
          onMailboxStarted: hF = dE,
          journeyStorage: zF = FV,
          requestTracking: BF = dE,
          requestTravel: oF = dE,
          requestDungeonEnter: sF = dE,
          requestQuestJump: SF = dE,
          requestQuestArrive: lF = dE,
          requestForge: OF = dE,
          requestSmuggle: jF = dE,
          requestKeepersChairAim: YF = dE,
          requestReachLogOpen: xF = dE,
          requestLampLight: TF = dE,
          requestDialogue: iF = dE
        } = FF;
        this.navigation = void 0, this.map = void 0, this.compass = new aF, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = FF => FF, this.close = () => {
          for (const FF of this.panels) FF.close()
        }, this.setMenuOpen = EF, this.publishHud = AF, this.portalTransit = new ay(CF, zF), this.magmaward = new ME(RF), this.glowtide = new aE(qF), this.glowMeter = new qE(gF), this.hushWait = new fE(fF), this.dailyReward = new gy(JF, (() => DF() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (FF => {
          this.quests.setNotificationsHeld(FF)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), WF, KF, cF, mF);
        const dF = FF => {
          this.panels.some((FF => FF.isOpen())) || (FF ? VF() : this.setMenuOpen(!1))
        };
        this.skills = new sL(UF, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), LF, void 0, void 0, dF), this.quests = new YL(ZF, BF, LF, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, dF, pF), this.dungeons = new iL(uF, LF, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, dF, sF), this.collections = new Qy(HF, LF, (() => {
          this.beforePanelOpen(this.collections)
        }), dF), this.map = new rF(NF, oF, LF, (() => {
          this.beforePanelOpen(this.map)
        }), dF), this.questGraph = new Wy(eF, LF, (() => {
          this.beforePanelOpen(this.questGraph)
        }), dF, SF, lF, zF), this.forge = new FE(bF, LF, (() => {
          this.beforePanelOpen(this.forge)
        }), dF, OF), this.smuggler = new EE(vF, LF, (() => {
          this.beforePanelOpen(this.smuggler)
        }), dF, jF), this.lampLight = new vE(wF, LF, TF), this.keepersChair = new NE(QF, LF, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (FF => {
          this.lampLight.onChairClosed(), dF(FF)
        }), YF), this.reachLog = new eE(MF, LF, (() => {
          this.beforePanelOpen(this.reachLog)
        }), dF, xF), this.passage = new uE(tF, LF, (() => {
          this.beforePanelOpen(this.passage)
        }), dF), this.tideCharts = new WE(XF, LF, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), dF), this.regulars = new zE(kF, LF, (() => {
          this.beforePanelOpen(this.regulars)
        }), (FF => {
          this.regulars.takeReturnToReachLog() && !FF && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), dF(FF)
        })), this.hiddenWaters = new oE(PF), this.dialogue = new SE(nF, LF, (() => {
          this.beforePanelOpen(this.dialogue)
        }), dF, iF), this.autographs = new TE(IF, (() => {
          this.beforePanelOpen(this.autographs)
        }), dF), this.mailbox = new ky(GF, (() => DF() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), hF), this.quests.translateWithIcons = null !== yF && void 0 !== yF ? yF : null, this.skills.onLevelUp = FF => {
          this.quests.notify(FF)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new BL(this.map, this.quests, this.compass, LF)
      }
      getHudSnapshot() {
        const FF = this.hudSnapshot,
          LF = this.dailyReward.getHeldCoins();
        return null === FF || LF <= 0 || !("hudPurseCoins" in FF) ? FF : {
          ...FF,
          hudPurseCoins: Math.max(0, FF.hudPurseCoins - LF)
        }
      }
      receiveHud(FF) {
        this.hudSnapshot = FF, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(FF) {
        this.setMenuOpen(!0);
        const LF = FF === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = FF;
        for (const yF of this.panels) yF === FF || LF && yF === this.reachLog || yF.close();
        this.openingPanel = null
      }
      setTranslator(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LF => this.resolveItemName(LF, FF);
        this.quests.translateWithIcons = null !== yF && void 0 !== yF ? yF : null, this.navigation.setTranslator(FF, LF), this.lampLight.setTranslator(FF, LF), this.mailbox.setItemName(EF);
        for (const VF of this.panels) VF.setTranslator(FF, LF, EF)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const FF of this.panels) FF.dispose()
      }
    }
    var yV = yF(1302),
      EV = yF.n(yV),
      VV = yF(15),
      UV = yF(42453),
      ZV = yF(6391),
      pV = yF(2783),
      uV = yF(2597),
      HV = yF(9862),
      NV = yF(1469),
      rV = yF(1920),
      AV = yF(1343);

    function CV(FF) {
      let {
        controller: LF,
        minimap: yF,
        children: EF
      } = FF;
      const VF = (0, rV.g)(iE, LF.getHudSnapshot()),
        [UF, ZF] = (0, qF.useState)(LF.skills.getSnapshot().overallLevel);
      (0, rV.f)(oL, (FF => {
        ZF(FF.overallLevel)
      }));
      const pF = (0, qF.useRef)(null);
      (0, rV.f)(qy, (FF => {
        ! function(FF, LF) {
          if (null === FF || "function" !== typeof FF.animate) return;
          const yF = LF ? 1.35 : 1.15;
          FF.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${yF})`
          }, {
            transform: "scale(1)"
          }], {
            duration: LF ? 320 : 160,
            easing: "ease-out"
          }), FF.classList.toggle("Receiving", !LF), LF && (FF.classList.remove("Shine"), FF.offsetWidth, FF.classList.add("Shine"))
        }(pF.current, FF)
      }));
      const {
        t: uF
      } = (0, NV.H)(), {
        isTouchScreen: HF
      } = (0, VV.k)(["isTouchScreen"]), [NF, rF] = (0, qF.useState)(null);
      return (0, ZV.v)(NF, ".SkyblockRightHud"), null !== VF || yF ? (0, AV.jsx)(UV.f, {
        placement: "topRight",
        children: (0, AV.jsxs)("div", {
          className: EV()("SkyblockRightHud", {
            TouchScreen: HF
          }),
          children: [yF, null !== VF && (0, AV.jsxs)("div", {
            ref: rF,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in VF ? (0, AV.jsx)("div", {
              className: "SkyblockHudHelp",
              children: VF.hudHelpText
            }) : (0, AV.jsxs)(AV.Fragment, {
              children: [(0, AV.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, AV.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, AV.jsx)("strong", {
                    style: {
                      color: AF.u.cyanUiText
                    },
                    children: uF(VF.hudZoneNameKey)
                  }), null !== UF && (0, AV.jsx)("span", {
                    style: {
                      color: AF.u.goldUiText
                    },
                    children: uF("skyblockGame:level", {
                      level: (0, HV.f)(UF)
                    })
                  })]
                }), (0, AV.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: pF,
                  children: [(0, AV.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, AV.jsx)(pV.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, HV.f)(VF.hudPurseCoins)]
                })]
              }), VF.hudClockText.length > 0 && (0, AV.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, AV.jsx)(uV.b, {
                  text: VF.hudClockText
                })
              })]
            }), EF, "hudZoneNameKey" in VF && (0, AV.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var JV = yF(65744);

    function GV(FF) {
      let {
        controller: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)();
      return (0, AV.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: LF.display.mountPlayer,
        title: yF("skyblockGame:mapYouAreHere"),
        children: (0, AV.jsx)(JV.b, {
          icon: "player"
        })
      })
    }
    const eV = yF(65953),
      bV = Object.fromEntries(eV.keys().map((FF => [FF.replace(/^\.\/(.*)\.png$/, "$1"), eV(FF)])));

    function vV(FF, LF) {
      var yF;
      return null !== (yF = bV[FF]) && void 0 !== yF ? yF : bV[LF]
    }

    function QV(FF) {
      let {
        imageKey: LF,
        fallbackImageKey: yF,
        geometryKey: EF,
        alt: VF,
        className: UF
      } = FF;
      const [ZF, pF] = (0, qF.useState)((() => function(FF, LF) {
        return [{
          id: 0,
          imageKey: FF,
          geometryKey: LF,
          phase: "shown"
        }]
      }(LF, EF))), uF = function(FF, LF, yF) {
        const EF = FF[FF.length - 1];
        if (EF.imageKey === LF && EF.geometryKey === yF) return FF;
        const VF = {
          id: EF.id + 1,
          imageKey: LF,
          geometryKey: yF,
          phase: "entering"
        };
        return EF.geometryKey === yF ? [{
          ...EF,
          phase: "leaving"
        }, VF] : [VF]
      }(ZF, LF, EF);
      return uF !== ZF && pF(uF), (0, AV.jsx)(AV.Fragment, {
        children: uF.map((FF => (0, AV.jsx)("img", {
          className: EV()("SkyblockMapTerrainImage", UF, {
            Entering: "entering" === FF.phase,
            Leaving: "leaving" === FF.phase
          }),
          src: vV(FF.imageKey, yF),
          alt: "leaving" === FF.phase ? "" : VF,
          onAnimationEnd: () => {
            pF((LF => function(FF, LF) {
              return FF.flatMap((FF => FF.id !== LF ? [FF] : "leaving" === FF.phase ? [] : [{
                ...FF,
                phase: "shown"
              }]))
            }(LF, FF.id)))
          }
        }, FF.id)))
      })
    }
    var MV = yF(6983),
      wV = yF(1936);

    function aV(FF) {
      if ("Tab" !== FF.key) return;
      const LF = Array.from(FF.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        yF = LF.indexOf(document.activeElement);
      var EF;
      if (FF.shiftKey && yF <= 0) FF.preventDefault(), null === (EF = LF.at(-1)) || void 0 === EF || EF.focus();
      else if (!FF.shiftKey && (-1 === yF || yF === LF.length - 1)) {
        var VF;
        FF.preventDefault(), null === (VF = LF[0]) || void 0 === VF || VF.focus()
      }
    }

    function RV() {
      const FF = (0, qF.useRef)(null);
      return (0, qF.useCallback)((LF => {
        var yF;
        LF ? (FF.current = document.activeElement, LF.focus()) : null === (yF = FF.current) || void 0 === yF || yF.focus()
      }), [])
    }

    function qV(FF) {
      let {
        percent: LF,
        label: yF,
        levelUpToken: EF,
        colour: VF
      } = FF;
      return (0, AV.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": yF,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": LF,
        "aria-valuetext": yF,
        children: [(0, AV.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${LF/100})`
          }
        }), null !== EF && void 0 !== EF && (0, AV.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": VF
          }
        }, EF)]
      })
    }

    function gV(FF) {
      let {
        mount: LF
      } = FF;
      return (0, AV.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: LF,
        hidden: !0,
        children: (0, AV.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, AV.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, AV.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function fV(FF, LF, yF, EF) {
      (0, qF.useLayoutEffect)((() => {
        const VF = FF.current;
        if (!yF || null === LF || void 0 === LF || !LF.local || !VF) return;
        const UF = Array.from(VF.querySelectorAll(".SkyblockMapNode")),
          ZF = [...LF.points, ...LF.portals],
          pF = () => {
            const FF = VF.clientWidth,
              yF = VF.clientHeight,
              pF = UF.map(((VF, UF) => {
                const pF = ZF[UF];
                return {
                  id: pF.id,
                  portal: UF >= LF.points.length,
                  x: pF.position[0] * FF / 100,
                  y: pF.position[1] * yF / 100,
                  width: VF.offsetWidth / EF,
                  height: VF.offsetHeight / EF
                }
              })),
              uF = new Map(ZF.map(((FF, LF) => [FF.id, UF[LF]])));
            for (const LF of function(FF, LF, yF) {
                const EF = [],
                  VF = [...FF].sort(((FF, LF) => Number(LF.portal) - Number(FF.portal) || FF.id.localeCompare(LF.id)));
                for (const UF of VF) {
                  const FF = FF => Math.max(UF.width / 2, Math.min(LF - UF.width / 2, FF)),
                    VF = FF => Math.max(UF.height / 2, Math.min(yF - UF.height / 2, FF)),
                    ZF = [FF(UF.x)],
                    pF = [VF(UF.y)];
                  for (const LF of EF) ZF.push(FF(LF.x - (LF.width + UF.width) / 2 - 4), FF(LF.x + (LF.width + UF.width) / 2 + 4)), pF.push(VF(LF.y - (LF.height + UF.height) / 2 - 4), VF(LF.y + (LF.height + UF.height) / 2 + 4));
                  let uF = {
                      ...UF,
                      x: ZF[0],
                      y: pF[0]
                    },
                    HF = 1 / 0,
                    NF = 1 / 0;
                  for (const LF of new Set(ZF))
                    for (const FF of new Set(pF)) {
                      let yF = 0;
                      for (const ZF of EF) yF += Math.max(0, (UF.width + ZF.width) / 2 + 4 - Math.abs(LF - ZF.x)) * Math.max(0, (UF.height + ZF.height) / 2 + 4 - Math.abs(FF - ZF.y));
                      const VF = (LF - UF.x) ** 2 + (FF - UF.y) ** 2;
                      (yF < HF || yF === HF && VF < NF) && (uF = {
                        ...UF,
                        x: LF,
                        y: FF
                      }, HF = yF, NF = VF)
                    }
                  EF.push(uF)
                }
                return EF
              }(pF, FF, yF)) {
              const FF = uF.get(LF.id);
              FF.style.left = `${LF.x}px`, FF.style.top = `${LF.y}px`
            }
          };
        pF();
        const uF = new ResizeObserver(pF);
        uF.observe(VF);
        for (const FF of UF) uF.observe(FF);
        return () => {
          uF.disconnect()
        }
      }), [FF, LF, yF, EF])
    }
    var tV = yF(65733),
      XV = yF(65722);

    function kV(FF) {
      var LF, yF, EF, VF;
      let {
        controller: UF,
        navigation: ZF
      } = FF;
      const pF = (0, rV.g)(NF, UF.getSnapshot()),
        {
          t: uF
        } = (0, NV.H)(),
        HF = RV(),
        rF = pF.presentation,
        AF = (0, qF.useRef)(null),
        CF = (0, qF.useRef)(null),
        JF = Boolean(pF.open && (null === rF || void 0 === rF ? void 0 : rF.local) && rF.background),
        GF = (0, tV.e)(AF, JF, `${pF.open}|${pF.tab}|${null===rF||void 0===rF||null===(LF=rF.background)||void 0===LF?void 0:LF.geometryKey}`, null !== (yF = null === rF || void 0 === rF || null === (EF = rF.background) || void 0 === EF ? void 0 : EF.ratio) && void 0 !== yF ? yF : 2);
      if (fV(CF, rF, pF.open, GF.view.zoom), !rF || !pF.open) return null;
      const eF = rF.local ? rF.background : null,
        bF = {
          "--map-ratio": String(null !== (VF = null === eF || void 0 === eF ? void 0 : eF.ratio) && void 0 !== VF ? VF : 2),
          backgroundColor: null === eF || void 0 === eF ? void 0 : eF.colour
        },
        vF = {
          "--map-zoom": String(GF.view.zoom),
          transform: `translate(${100*GF.view.x}%, ${100*GF.view.y}%) scale(${GF.view.zoom})`
        };
      return (0, AV.jsx)(MV.c, {
        show: pF.open,
        close: UF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: HF,
          onKeyDown: aV,
          children: [(0, AV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, AV.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, AV.jsx)("h2", {
                id: "skyblockMapTitle",
                children: uF("skyblockGame:map")
              }), rF.minimap && (0, AV.jsx)("p", {
                children: rF.minimap.caption
              })]
            }), (0, AV.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((FF => (0, AV.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": FF === pF.tab ? "true" : void 0,
                className: EV()({
                  Selected: FF === pF.tab
                }),
                "aria-pressed": FF === pF.tab,
                onClick: () => {
                  UF.selectTab(FF)
                },
                children: uF("local" === FF ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, FF)))
            }), (0, AV.jsx)(wV.h, {
              padIgnore: !0,
              onClick: UF.dismiss
            })]
          }), (0, AV.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, AV.jsxs)("div", {
              ref: AF,
              className: EV()("SkyblockMapCanvas", {
                Local: rF.local,
                Overview: !rF.local,
                Zoomed: GF.view.zoom > 1
              }),
              style: bF,
              children: [(0, AV.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: JF ? vF : void 0,
                children: (0, AV.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: CF,
                  children: [eF && (0, AV.jsx)(QV, {
                    className: "SkyblockMapTerrain",
                    imageKey: eF.imageKey,
                    fallbackImageKey: eF.fallbackImageKey,
                    geometryKey: eF.geometryKey,
                    alt: eF.label
                  }), rF.local && (0, AV.jsx)(gV, {
                    mount: ZF.display.mountMapSearchArea
                  }), !rF.local && (0, AV.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: rF.connections.map((FF => (0, AV.jsx)("line", {
                      className: EV()({
                        Explored: FF.explored
                      }),
                      x1: FF.start[0],
                      y1: FF.start[1],
                      x2: FF.end[0],
                      y2: FF.end[1]
                    }, FF.id)))
                  }), rF.points.map((FF => {
                    const LF = !rF.local && FF.thumbnail ? bV[FF.thumbnail] : void 0;
                    return (0, AV.jsxs)("div", {
                      className: EV()("SkyblockMapNode", {
                        Current: FF.current
                      }),
                      style: {
                        left: `${FF.position[0]}%`,
                        top: `${FF.position[1]}%`
                      },
                      children: [(0, AV.jsxs)(wV.d, {
                        className: EV()("SkyblockMapPin", {
                          Unknown: !FF.visited,
                          Current: FF.current
                        }),
                        disabled: pF.pending,
                        onClick: () => {
                          UF.travel(FF.travelKind, FF.travelId)
                        },
                        children: [LF && (0, AV.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: LF,
                          alt: ""
                        }), !LF && (0, AV.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, AV.jsx)(JV.b, {
                            icon: FF.icon
                          })
                        }), (0, AV.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: FF.name
                        })]
                      }), FF.current && (0, AV.jsx)("span", {
                        className: EV()("SkyblockMapHereBadge", {
                          Above: FF.position[1] > 50
                        }),
                        children: uF("skyblockGame:mapYouAreHere")
                      })]
                    }, FF.id)
                  })), rF.portals.map((FF => (0, AV.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${FF.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${FF.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, AV.jsxs)(wV.d, {
                      className: "SkyblockMapPin",
                      disabled: pF.pending,
                      onClick: () => {
                        UF.travel(FF.travelKind, FF.travelId)
                      },
                      children: [(0, AV.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: FF.colour
                        },
                        "aria-hidden": "true",
                        children: (0, AV.jsx)(JV.b, {
                          icon: FF.icon
                        })
                      }), (0, AV.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: FF.name
                      })]
                    })
                  }, FF.id))), rF.local && (0, AV.jsx)(GV, {
                    controller: ZF
                  })]
                })
              }), JF && (0, AV.jsx)(XV.e, {
                zoom: GF,
                zoomInLabel: uF("skyblockGame:mapZoomIn"),
                zoomOutLabel: uF("skyblockGame:mapZoomOut")
              }), (0, AV.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: pF.feedback
              })]
            })
          }), (0, AV.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [rF.progress && (0, AV.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, AV.jsx)("span", {
                children: rF.progress
              }), (0, AV.jsx)(qV, {
                percent: rF.percent,
                label: rF.progress
              })]
            }), rF.noLandmarks && (0, AV.jsx)("span", {
              children: uF("skyblockGame:mapNoLandmarks")
            }), rF.canTravel && (0, AV.jsx)("span", {
              className: "SkyblockMapHint",
              children: uF("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function PV(FF) {
      let {
        view: LF,
        controller: yF,
        navigation: EF
      } = FF;
      const {
        t: VF
      } = (0, NV.H)(), {
        isTouchScreen: UF
      } = (0, VV.k)(["isTouchScreen"]);
      return (0, AV.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": VF("skyblockGame:mapLocal"),
        children: [UF && (0, AV.jsx)(wV.d, {
          className: "SkyblockMinimapOpen",
          onClick: yF.showLocal,
          children: VF("skyblockGame:map")
        }), (0, AV.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: LF.colour
          },
          children: [(0, AV.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: EF.display.mountTerrain,
            style: {
              width: LF.width,
              height: LF.height
            },
            children: [(0, AV.jsx)(QV, {
              imageKey: LF.imageKey,
              fallbackImageKey: LF.fallbackImageKey,
              geometryKey: LF.geometryKey,
              alt: LF.label
            }), (0, AV.jsx)(gV, {
              mount: EF.display.mountMinimapSearchArea
            }), LF.markers.map((FF => (0, AV.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${FF.position[0]}%`,
                top: `${FF.position[1]}%`,
                color: FF.colour
              },
              title: FF.name,
              children: (0, AV.jsx)(JV.b, {
                icon: FF.icon
              })
            }, FF.id)))]
          }), (0, AV.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: VF("skyblockGame:mapYouAreHere"),
            children: (0, AV.jsx)(JV.b, {
              icon: "player"
            })
          })]
        }), (0, AV.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: LF.caption
        })]
      })
    }

    function nV(FF) {
      let {
        controller: LF
      } = FF;
      return (0, AV.jsxs)("div", {
        className: "SkyblockCompass",
        ref: LF.display.mountCompass,
        children: [(0, AV.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, AV.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, AV.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function IV(FF) {
      let {
        controller: LF,
        surface: yF
      } = FF;
      const {
        t: EF
      } = (0, NV.H)(), VF = (0, rV.g)(oL, LF.getSnapshot()), UF = RV();
      return VF.enabled ? (0, AV.jsxs)(AV.Fragment, {
        children: ["hud" === yF && (0, AV.jsx)(UV.f, {
          placement: "statBars",
          children: VF.hud && (0, AV.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": VF.hud.colour
            },
            children: [(0, AV.jsx)(qV, {
              percent: VF.hud.skill.percent,
              label: VF.hud.skill.xp,
              levelUpToken: VF.hud.levelUpToken,
              colour: VF.hud.colour
            }), (0, AV.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, AV.jsxs)("span", {
                children: [VF.hud.skill.label, " \xb7 ", VF.hud.skill.level]
              }), (0, AV.jsx)("span", {
                children: VF.hud.gain
              })]
            })]
          })
        }), "hud" === yF && (0, AV.jsx)(UV.f, {
          children: VF.hud && (0, AV.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, AV.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, AV.jsx)("strong", {
                children: VF.hud.skill.label
              }), (0, AV.jsx)("span", {
                children: VF.hud.gain
              })]
            }), (0, AV.jsx)(qV, {
              percent: VF.hud.skill.percent,
              label: VF.hud.skill.xp,
              levelUpToken: VF.hud.levelUpToken,
              colour: VF.hud.colour
            }), (0, AV.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, AV.jsx)("span", {
                children: VF.hud.skill.level
              }), (0, AV.jsx)("span", {
                children: VF.hud.skill.xp
              })]
            })]
          })
        }), "menu" === yF && (0, AV.jsx)(MV.c, {
          show: VF.open,
          close: LF.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, AV.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: UF,
            onKeyDown: aV,
            children: [(0, AV.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, AV.jsxs)("div", {
                children: [(0, AV.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: EF("skyblockGame:skills")
                }), (0, AV.jsx)("p", {
                  children: EF("skyblockGame:skillsIntro")
                })]
              }), (0, AV.jsx)(wV.h, {
                padIgnore: !0,
                onClick: LF.dismiss
              })]
            }), (0, AV.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, AV.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: VF.skills.map((FF => (0, AV.jsxs)(wV.d, {
                  className: EV()("SkyblockSkillCard", {
                    Selected: FF.selected
                  }),
                  ariaPressed: FF.selected,
                  onClick: () => {
                    LF.select(FF.id)
                  },
                  children: [(0, AV.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, AV.jsx)(pV.d, {
                      itemName: FF.icon,
                      amount: 0
                    })
                  }), (0, AV.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, AV.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, AV.jsx)("strong", {
                        children: FF.label
                      }), (0, AV.jsx)("span", {
                        children: FF.level
                      })]
                    }), (0, AV.jsx)(qV, {
                      percent: FF.percent,
                      label: `${FF.label}: ${FF.xp}`
                    }), (0, AV.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: FF.xp
                    })]
                  })]
                }, FF.id)))
              }), VF.detail && (0, AV.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, AV.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, AV.jsx)(pV.d, {
                    itemName: VF.detail.icon,
                    amount: 0
                  })
                }), (0, AV.jsx)("h3", {
                  children: VF.detail.label
                }), (0, AV.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: VF.detail.level
                }), (0, AV.jsx)("p", {
                  children: VF.detail.description
                }), (0, AV.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, AV.jsx)("strong", {
                    children: EF("skyblockGame:currentBenefit")
                  }), (0, AV.jsx)("span", {
                    children: VF.detail.benefit
                  })]
                }), (0, AV.jsx)(qV, {
                  percent: VF.detail.percent,
                  label: VF.detail.xp
                }), (0, AV.jsx)("p", {
                  children: VF.detail.xp
                }), (0, AV.jsx)("h4", {
                  children: EF("skyblockGame:earnXp")
                }), (0, AV.jsx)("ul", {
                  children: VF.detail.sources.map((FF => (0, AV.jsx)("li", {
                    children: FF
                  }, FF)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var DV = yF(1803),
      WV = yF(7808),
      KV = yF(430);

    function cV(FF) {
      let {
        item: LF
      } = FF;
      return (0, AV.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, AV.jsx)(pV.d, {
          itemName: LF,
          amount: 0
        })
      })
    }

    function mV(FF) {
      let {
        name: LF,
        percent: yF,
        progress: EF
      } = FF;
      return (0, AV.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, AV.jsx)(qV, {
          percent: yF,
          label: `${(0,KV.Gb)(LF)}: ${EF}`
        }), (0, AV.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: EF
        })]
      })
    }

    function hV(FF) {
      let {
        subquests: LF,
        showDescriptions: yF = !1
      } = FF;
      return (0, AV.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: LF.map((FF => {
          const LF = yF && "completed" === FF.status,
            EF = (0, AV.jsxs)("li", {
              className: EV()("SkyblockQuestStep", FF.status, {
                JustFinished: FF.justFinished,
                JustUnlocked: FF.justUnlocked
              }),
              tabIndex: LF ? 0 : void 0,
              children: [null !== FF.iconItem && (0, AV.jsx)(cV, {
                item: FF.iconItem
              }), null === FF.iconItem && (0, AV.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === FF.status ? "\u2713" : "skipped" === FF.status ? "\u2212" : "\u25cb"
              }), (0, AV.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, AV.jsx)("strong", {
                  children: (0, AV.jsx)(WV.b, {
                    text: FF.name
                  })
                }), yF && !LF && (0, AV.jsx)("span", {
                  children: (0, AV.jsx)(WV.b, {
                    text: FF.description
                  })
                }), null !== FF.barPercent && (0, AV.jsx)(mV, {
                  name: FF.name,
                  percent: FF.barPercent,
                  progress: FF.progress
                }), null === FF.barPercent && !LF && (0, AV.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: FF.statusLabel
                })]
              })]
            }, FF.id);
          return LF ? (0, AV.jsx)(DV.e, {
            delayShow: 200,
            tooltipInner: (0, AV.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, AV.jsx)("span", {
                children: (0, AV.jsx)(WV.b, {
                  text: FF.description
                })
              }), (0, AV.jsx)("strong", {
                children: FF.statusLabel
              })]
            }),
            children: EF
          }, FF.id) : EF
        }))
      })
    }

    function zV(FF) {
      let {
        quest: LF,
        select: yF
      } = FF;
      const {
        t: EF
      } = (0, NV.H)(), VF = LF.focusStep;
      return (0, AV.jsxs)(wV.d, {
        className: EV()("SkyblockQuestCard", {
          Selected: LF.selected,
          Tracked: LF.tracked
        }),
        onClick: () => {
          yF(LF.id)
        },
        children: [(0, AV.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, AV.jsx)("strong", {
            children: (0, AV.jsx)(WV.b, {
              text: LF.name
            })
          }), LF.tracked && (0, AV.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: EF("skyblockGame:currentQuest")
          })]
        }), VF && (0, AV.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== VF.iconItem && (0, AV.jsx)(cV, {
            item: VF.iconItem
          }), (0, AV.jsx)(mV, {
            name: VF.name,
            percent: VF.barPercent,
            progress: VF.progress
          })]
        }), (0, AV.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: LF.progress
        })]
      })
    }

    function BV(FF) {
      let {
        controller: LF,
        surface: yF
      } = FF;
      const EF = (0, rV.g)(OL, LF.getSnapshot()),
        {
          t: VF
        } = (0, NV.H)(),
        UF = RV();
      return EF.enabled ? (0, AV.jsxs)(AV.Fragment, {
        children: ["hud" === yF && (0, AV.jsx)(AV.Fragment, {
          children: EF.tracked && (0, AV.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: lL,
            children: (0, AV.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [EF.trackedStepPulse > 0 && (0, AV.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, EF.trackedStepPulse), (0, AV.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: VF("skyblockGame:currentQuest")
              }), (0, AV.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, AV.jsx)("strong", {
                  children: (0, AV.jsx)(WV.b, {
                    text: EF.tracked.name
                  })
                }), null !== EF.tracked.clock && (0, AV.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: EF.tracked.clock
                })]
              }), (0, AV.jsx)(hV, {
                subquests: EF.tracked.subquests
              })]
            })
          })
        }), "menu" === yF && (0, AV.jsx)(MV.c, {
          show: EF.open,
          close: LF.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, AV.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: UF,
            onKeyDown: aV,
            children: [(0, AV.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, AV.jsx)("div", {
                children: (0, AV.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: VF("skyblockGame:quests")
                })
              }), (0, AV.jsx)(wV.h, {
                padIgnore: !0,
                onClick: LF.dismiss
              })]
            }), (0, AV.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, AV.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, AV.jsx)("h3", {
                  children: VF("skyblockGame:current")
                }), 0 === EF.active.length && (0, AV.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: VF("skyblockGame:noActiveQuests")
                }), EF.active.map((FF => (0, AV.jsx)(zV, {
                  quest: FF,
                  select: LF.select
                }, FF.id))), (0, AV.jsx)("h3", {
                  children: (0, AV.jsxs)("button", {
                    type: "button",
                    className: EV()("SkyblockQuestSectionToggle", {
                      Expanded: EF.completedExpanded
                    }),
                    "aria-expanded": EF.completedExpanded,
                    onClick: LF.toggleCompleted,
                    children: [(0, AV.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), VF("skyblockGame:completed"), (0, AV.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: EF.completed.length
                    })]
                  })
                }), EF.completedExpanded && 0 === EF.completed.length && (0, AV.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: VF("skyblockGame:noCompletedQuests")
                }), EF.completedExpanded && EF.completed.map((FF => (0, AV.jsx)(zV, {
                  quest: FF,
                  select: LF.select
                }, FF.id)))]
              }), EF.detail && (0, AV.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [EF.detail.completed && (0, AV.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: VF("skyblockGame:completedQuest")
                }), (0, AV.jsx)("h3", {
                  children: (0, AV.jsx)(WV.b, {
                    text: EF.detail.name
                  })
                }), (0, AV.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, AV.jsx)(WV.b, {
                    text: EF.detail.description
                  })
                }), (0, AV.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [EF.detail.progress, null !== EF.detail.clock && (0, AV.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: EF.detail.clock
                  })]
                }), (0, AV.jsx)(hV, {
                  subquests: EF.detail.subquests,
                  showDescriptions: !0
                }), EF.detail.tracked && (0, AV.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: EF.detail.trackLabel
                }), !EF.detail.completed && !EF.detail.tracked && (0, AV.jsx)(wV.i, {
                  onClick: LF.trackSelected,
                  disabled: !EF.detail.canTrack,
                  children: EF.detail.trackLabel
                }), EF.detail.canViewDialogue && (0, AV.jsx)(wV.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: LF.viewDialogue,
                  children: VF("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var oV = yF(1824),
      sV = yF(4504);

    function SV(FF, LF, yF, EF, VF) {
      const UF = FF => "linear" === VF ? FF : {
          DU: VF,
          point: FF
        },
        ZF = {};
      for (const [pF, uF] of EF)
        for (const [LF, yF] of Object.entries(FF(pF, uF, UF))) ZF[LF] ??= {
          timeline: []
        }, ZF[LF].timeline.push(yF);
      return {
        XU: LF,
        loop: yF,
        PU: ZF
      }
    }
    const lV = .547,
      OV = .022,
      jV = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      YV = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function xV(FF, LF, yF) {
      const {
        drop: EF = 0,
        shift: VF = 0,
        torso: UF = 0,
        nod: ZF = 0,
        tilt: pF = 0,
        legs: uF = [0, 0],
        arms: HF = 0,
        spread: NF = 0
      } = LF, rF = lV * Math.cos(UF) - OV * Math.sin(UF), AF = lV * Math.sin(UF) + OV * Math.cos(UF), CF = yF([0, -EF, VF]);
      return {
        LowerBody: {
          timeFraction: FF,
          position: CF,
          rotation: yF([0, 0, 0])
        },
        UpperBody: {
          timeFraction: FF,
          position: CF,
          rotation: yF([UF, 0, pF])
        },
        HeadMesh: {
          timeFraction: FF,
          position: yF([0, rF - lV - EF, AF - OV + VF]),
          rotation: yF([UF + ZF, 0, pF])
        },
        LegLeftMesh: {
          timeFraction: FF,
          rotation: yF([uF[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: FF,
          rotation: yF([uF[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: FF,
          rotation: yF([HF, 0, NF])
        },
        ArmRightMesh: {
          timeFraction: FF,
          rotation: yF([HF, 0, -NF])
        }
      }
    }

    function TV(FF, LF, yF) {
      return SV(xV, FF, LF, yF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function iV(FF) {
      return "number" === typeof FF ? [FF, FF] : FF
    }

    function dV(FF, LF, yF) {
      const {
        rise: EF = 0,
        shift: VF = 0,
        torso: UF = 0,
        twist: ZF = 0,
        tilt: pF = 0,
        nod: uF = 0,
        cock: HF = 0,
        arms: NF = 0,
        spread: rF = 0
      } = LF, [AF, CF] = iV(NF), [JF, GF] = iV(rF);
      return {
        TorsoNode: {
          timeFraction: FF,
          position: yF([0, EF, VF]),
          rotation: yF([UF, ZF, pF])
        },
        HeadMesh: {
          timeFraction: FF,
          rotation: yF([uF, 0, HF])
        },
        ArmLeftMesh: {
          timeFraction: FF,
          rotation: yF([AF, 0, JF])
        },
        ArmRightMesh: {
          timeFraction: FF,
          rotation: yF([CF, 0, -GF])
        }
      }
    }
    const FU = [1.0625, -1, 0];

    function LU(FF) {
      return "number" === typeof FF ? [FF, FF] : FF
    }

    function yU(FF, LF, yF) {
      const {
        drop: EF = 0,
        shift: VF = 0,
        torso: UF = 0,
        tilt: ZF = 0,
        nod: pF = 0,
        cock: uF = 0,
        legs: HF = [0, 0],
        arms: NF = 0,
        spread: rF = 0
      } = LF, [AF, CF] = LU(NF), [JF, GF] = LU(rF), eF = -UF, bF = -ZF, [vF, QF, MF] = function(FF, LF) {
        const [yF, EF, VF] = [-FU[0], FU[1], -FU[2]], UF = yF * Math.cos(LF) - EF * Math.sin(LF), ZF = yF * Math.sin(LF) + EF * Math.cos(LF);
        return [UF - yF, -(ZF * Math.cos(FF) - VF * Math.sin(FF) - EF), ZF * Math.sin(FF) + VF * Math.cos(FF) - VF]
      }(eF, bF), wF = yF([0, -EF, VF]);
      return {
        TorsoNode: {
          timeFraction: FF,
          position: yF([vF, QF - EF, MF + VF]),
          rotation: yF([eF, 0, bF])
        },
        HeadMesh: {
          timeFraction: FF,
          rotation: yF([-pF, 0, -uF])
        },
        ArmLeftMesh: {
          timeFraction: FF,
          rotation: yF([-AF, 0, -JF])
        },
        ArmRightMesh: {
          timeFraction: FF,
          rotation: yF([-CF, 0, GF])
        },
        LegLeftMesh: {
          timeFraction: FF,
          position: wF,
          rotation: yF([-HF[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: FF,
          position: wF,
          rotation: yF([-HF[1], 0, 0])
        }
      }
    }
    var EU = yF(42172),
      VU = yF(65492),
      UU = yF(42168);

    function ZU(FF, LF, yF) {
      var EF, VF;
      const UF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return FF + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - FF) * yF
        },
        [ZF, pF] = null !== (EF = FF.legs) && void 0 !== EF ? EF : [0, 0],
        [uF, HF] = null !== (VF = LF.legs) && void 0 !== VF ? VF : [0, 0];
      return {
        drop: UF(FF.drop, LF.drop),
        shift: UF(FF.shift, LF.shift),
        torso: UF(FF.torso, LF.torso),
        nod: UF(FF.nod, LF.nod),
        tilt: UF(FF.tilt, LF.tilt),
        legs: [UF(ZF, uF), UF(pF, HF)],
        arms: UF(FF.arms, LF.arms),
        spread: UF(FF.spread, LF.spread)
      }
    }
    const pU = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      uU = TV(4400, !0, [
        [0, pU],
        [.16, {
          ...pU,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, pU],
        [.44, {
          ...pU,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, ZU(pU, jV, .7)],
        [.66, ZU(pU, jV, .78)],
        [.74, ZU(pU, YV, .65)],
        [.86, {
          ...pU,
          drop: .14
        }],
        [1, pU]
      ], "catmull-rom-spline"),
      HU = {
        ...pU,
        drop: .14,
        torso: .3,
        spread: .4
      },
      NU = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      rU = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      AU = {
        caveGolem: uU,
        magmaGolem: TV(3600, !0, [
          [0, HU],
          [.12, {
            ...HU,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...HU,
            tilt: -.08
          }],
          [.4, {
            ...HU,
            tilt: .06,
            drop: .11
          }],
          [.52, ZU(HU, jV, .9)],
          [.62, ZU(HU, YV, .8)],
          [.7, ZU(HU, YV, .45)],
          [.78, ZU(HU, YV, .85)],
          [.9, {
            ...HU,
            drop: .17
          }],
          [1, HU]
        ], "catmull-rom-spline"),
        frostWraith: function(FF, LF, yF) {
          return SV(dV, FF, LF, yF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, NU],
          [.14, {
            ...NU,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...NU,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...NU,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...NU,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...NU,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...NU,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...NU,
            rise: .16,
            tilt: -.04
          }],
          [1, NU]
        ], "catmull-rom-spline"),
        tikiTerror: function(FF, LF, yF) {
          return SV(yU, FF, LF, yF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, rU],
          [.16, {
            ...rU,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, rU],
          [.44, {
            ...rU,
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
            ...rU,
            drop: .1
          }],
          [1, rU]
        ], "catmull-rom-spline")
      },
      CU = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      JU = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      GU = Object.fromEntries(Object.entries(AU).map((FF => {
        let [LF, yF] = FF;
        return [LF, (0, UU.c)((0, EU.b)(yF), LF)]
      })));

    function eU(FF) {
      const LF = function(FF) {
        var LF;
        const yF = (0, VU.c)(FF).poseRig;
        return null !== (LF = JU[FF]) && void 0 !== LF ? LF : void 0 === yF ? null : CU[yF]
      }(FF);
      return null === LF ? null : GU[LF]
    }

    function bU(FF) {
      return {
        "--difficulty-colour": FF
      }
    }
    const vU = (0, qF.lazy)((() => (0, sV.b)(yF.e(291).then((() => yF(68021))), (FF => FF.MobPreview))));

    function QU(FF) {
      var LF, yF, EF;
      let {
        picker: VF,
        controller: UF
      } = FF;
      const {
        t: ZF
      } = (0, NV.H)(), pF = RV(), {
        page: uF
      } = VF;
      return (0, AV.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: pF,
        onKeyDown: FF => {
          "ArrowLeft" === FF.key ? (FF.preventDefault(), FF.stopPropagation(), UF.previous()) : "ArrowRight" === FF.key ? (FF.preventDefault(), FF.stopPropagation(), UF.next()) : aV(FF)
        },
        style: bU(uF.colour),
        children: [(0, AV.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, AV.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: VF.dungeonName
          }), (0, AV.jsx)(wV.h, {
            padIgnore: !0,
            onClick: UF.dismiss
          })]
        }), (0, AV.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, AV.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, AV.jsx)(wV.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !VF.canPrevious,
              onClick: UF.previous,
              children: (0, AV.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, AV.jsx)(oV.b, {
                  name: "angle-up"
                })
              })
            }), (0, AV.jsxs)("div", {
              className: EV()("SkyblockBossPickerBoss", {
                Locked: !uF.unlocked
              }),
              children: [null !== uF.bossMobType && (0, AV.jsx)(qF.Suspense, {
                fallback: (0, AV.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, AV.jsx)(vU, {
                  className: "SkyblockBossPickerModel",
                  mobType: uF.bossMobType,
                  variation: uF.bossMobVariation,
                  animation: null !== (LF = eU(uF.bossMobType)) && void 0 !== LF ? LF : void 0
                })
              }), null === uF.bossMobType && (0, AV.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, AV.jsx)(wV.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !VF.canNext,
              onClick: UF.next,
              children: (0, AV.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, AV.jsx)(oV.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, AV.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, AV.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [uF.beaten && (0, AV.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), uF.label]
            }), (0, AV.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (yF = uF.bossName) && void 0 !== yF ? yF : "???"
            }), (0, AV.jsxs)("span", {
              className: EV()("SkyblockBossPickerRecord", {
                Locked: null !== uF.lockedHint
              }),
              children: [null !== uF.lockedHintHighlight && (0, AV.jsxs)(AV.Fragment, {
                children: [uF.lockedHintHighlight.before, (0, AV.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: bU(uF.lockedHintHighlight.colour),
                  children: [null !== uF.lockedHintHighlight.icon && (0, AV.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, AV.jsx)(pV.d, {
                      itemName: uF.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), uF.lockedHintHighlight.name]
                }), uF.lockedHintHighlight.after]
              }), null === uF.lockedHintHighlight && (null !== (EF = uF.lockedHint) && void 0 !== EF ? EF : uF.summary)]
            })]
          }), (0, AV.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: VF.pages.map((FF => (0, AV.jsx)("span", {
              className: EV()("SkyblockBossPickerDot", {
                Current: FF.current,
                Locked: !FF.unlocked
              }),
              style: bU(FF.colour)
            }, FF.difficulty)))
          }), (0, AV.jsx)(wV.l, {
            className: "SkyblockBossPickerFight",
            disabled: !uF.unlocked,
            onClick: UF.enter,
            children: ZF("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function MU(FF) {
      let {
        dungeon: LF,
        select: yF
      } = FF;
      return (0, AV.jsxs)(wV.d, {
        className: EV()("SkyblockDungeonCard", {
          Selected: LF.selected
        }),
        onClick: () => {
          yF(LF.id)
        },
        children: [(0, AV.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, AV.jsx)("strong", {
            children: LF.name
          }), (0, AV.jsx)("span", {
            children: LF.beatenSummary
          })]
        }), (0, AV.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: LF.difficulties.map((FF => (0, AV.jsxs)("span", {
            className: EV()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: FF.beaten
            }),
            style: bU(FF.colour),
            title: FF.summary,
            children: [FF.beaten && (0, AV.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), FF.label]
          }, FF.difficulty)))
        })]
      })
    }

    function wU(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(TL, LF.getSnapshot()),
        {
          t: EF
        } = (0, NV.H)(),
        VF = RV();
      return yF.enabled ? (0, AV.jsxs)(MV.c, {
        show: yF.open,
        close: LF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [yF.picker && (0, AV.jsx)(QU, {
          picker: yF.picker,
          controller: LF
        }), !yF.picker && (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: VF,
          onKeyDown: aV,
          children: [(0, AV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: EF("skyblockGame:dungeons")
              }), (0, AV.jsx)("p", {
                children: EF("skyblockGame:dungeonsIntro")
              })]
            }), (0, AV.jsx)(wV.h, {
              padIgnore: !0,
              onClick: LF.dismiss
            })]
          }), (0, AV.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, AV.jsx)("div", {
              className: "SkyblockDungeonList",
              children: yF.dungeons.map((FF => (0, AV.jsx)(MU, {
                dungeon: FF,
                select: LF.select
              }, FF.id)))
            }), yF.detail && (0, AV.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, AV.jsx)("h3", {
                children: yF.detail.name
              }), (0, AV.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: yF.detail.difficulties.map((FF => (0, AV.jsxs)("li", {
                  className: EV()("SkyblockDungeonRecord", {
                    Beaten: FF.beaten
                  }),
                  children: [(0, AV.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: bU(FF.colour),
                    children: [FF.beaten && (0, AV.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), FF.label]
                  }), (0, AV.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: FF.summary
                  })]
                }, FF.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function aU(FF) {
      let {
        collection: LF,
        select: yF
      } = FF;
      return (0, AV.jsxs)(wV.d, {
        className: EV()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: LF.selected,
          Locked: LF.locked
        }),
        ariaPressed: LF.selected,
        onClick: () => {
          yF(LF.id)
        },
        children: [(0, AV.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, AV.jsx)(pV.d, {
            itemName: LF.icon,
            amount: 0
          })
        }), (0, AV.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, AV.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, AV.jsx)("strong", {
              children: LF.name
            }), (0, AV.jsx)("span", {
              children: LF.tier
            })]
          }), (0, AV.jsx)(qV, {
            percent: LF.percent,
            label: `${LF.name}: ${LF.progress}`
          }), (0, AV.jsx)("span", {
            className: "SkyblockSkillXp",
            children: LF.progress
          })]
        })]
      })
    }

    function RU(FF) {
      let {
        collection: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)();
      return (0, AV.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, AV.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, AV.jsx)(pV.d, {
            itemName: LF.icon,
            amount: 0
          })
        }), (0, AV.jsx)("h3", {
          children: LF.name
        }), (0, AV.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: LF.tier
        }), (0, AV.jsx)("p", {
          children: LF.locked ? yF("skyblockGame:collectionLocked") : LF.count
        }), null !== LF.nextReward && (0, AV.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, AV.jsx)("strong", {
            children: yF("skyblockGame:collectionNextReward")
          }), (0, AV.jsx)("span", {
            children: LF.nextReward
          })]
        }), (0, AV.jsx)(qV, {
          percent: LF.percent,
          label: LF.progress
        }), (0, AV.jsx)("p", {
          children: LF.progress
        })]
      })
    }

    function qU(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(vy, LF.getSnapshot()),
        {
          t: EF
        } = (0, NV.H)(),
        VF = RV();
      return yF.enabled ? (0, AV.jsx)(MV.c, {
        show: yF.open,
        close: LF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: VF,
          onKeyDown: aV,
          children: [(0, AV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: EF("skyblockGame:collections")
              }), (0, AV.jsxs)("p", {
                children: [EF("skyblockGame:collectionsIntro"), " ", yF.tiersUnlocked]
              })]
            }), (0, AV.jsx)(wV.h, {
              padIgnore: !0,
              onClick: LF.dismiss
            })]
          }), (0, AV.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: yF.categories.map((FF => (0, AV.jsxs)(wV.d, {
              className: EV()("SkyblockCollectionCategory", {
                Selected: FF.selected
              }),
              ariaPressed: FF.selected,
              padTabSelected: FF.selected,
              onClick: () => {
                LF.selectCategory(FF.id)
              },
              children: [(0, AV.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, AV.jsx)(pV.d, {
                  itemName: FF.icon,
                  amount: 0
                })
              }), (0, AV.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, AV.jsx)("strong", {
                  children: FF.label
                }), (0, AV.jsx)("span", {
                  children: FF.tiers
                })]
              })]
            }, FF.id)))
          }), (0, AV.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, AV.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: yF.collections.map((FF => (0, AV.jsx)(aU, {
                collection: FF,
                select: LF.select
              }, FF.id)))
            }), yF.detail && (0, AV.jsx)(RU, {
              collection: yF.detail
            })]
          })]
        })
      }) : null
    }
    const gU = ["completed", "active", "available", "locked"],
      fU = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function tU(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(Py, LF.getSnapshot()),
        {
          t: EF
        } = (0, NV.H)(),
        VF = RV();
      return yF.enabled ? (0, AV.jsx)(MV.c, {
        show: yF.open,
        close: LF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: VF,
          onKeyDown: aV,
          children: [(0, AV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: EF("skyblockDevQuests:title")
              }), (0, AV.jsx)("p", {
                children: EF("skyblockDevQuests:intro")
              })]
            }), (0, AV.jsx)(wV.h, {
              onClick: LF.dismiss
            })]
          }), (0, AV.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [gU.map((FF => (0, AV.jsx)("span", {
              className: EV()("SkyblockQuestGraphLegendState", FF),
              children: EF(`skyblockDevQuests:state_${FF}`)
            }, FF))), fU.map((FF => (0, AV.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, AV.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, AV.jsx)("line", {
                  className: EV()("SkyblockQuestGraphEdge", FF),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), EF(`skyblockDevQuests:edge_${FF}`)]
            }, FF)))]
          }), (0, AV.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, AV.jsxs)("div", {
              className: EV()("SkyblockQuestGraphCanvas", {
                Planning: yF.planning
              }),
              style: {
                width: yF.width,
                height: yF.height
              },
              children: [(0, AV.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: yF.width,
                height: yF.height,
                "aria-hidden": "true",
                children: [(0, AV.jsx)("defs", {
                  children: (0, AV.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, AV.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), yF.edges.map((FF => (0, AV.jsx)("path", {
                  className: EV()("SkyblockQuestGraphEdge", FF.kind, {
                    InPlan: FF.inPlan
                  }),
                  d: FF.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, FF.key)))]
              }), yF.nodes.map((FF => (0, AV.jsxs)("button", {
                type: "button",
                className: EV()("SkyblockQuestGraphNode", FF.state, {
                  InPlan: FF.inPlan,
                  Hovered: FF.hovered
                }),
                style: {
                  left: FF.left,
                  top: FF.top,
                  width: 190,
                  height: 52
                },
                title: FF.id,
                onMouseEnter: () => {
                  LF.hover(FF.id)
                },
                onMouseLeave: () => {
                  LF.hover(null)
                },
                onFocus: () => {
                  LF.hover(FF.id)
                },
                onBlur: () => {
                  LF.hover(null)
                },
                onClick: () => {
                  LF.jump(FF.id)
                },
                children: [(0, AV.jsx)("strong", {
                  children: FF.name
                }), (0, AV.jsx)("span", {
                  children: FF.detail
                })]
              }, FF.id)))]
            })
          })]
        })
      }) : null
    }
    const XU = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      kU = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${Sy}ms`,
        "--forge-duration": "2150ms"
      },
      PU = Array.from({
        length: 18
      }, ((FF, LF) => ({
        "--ember-left": `${(4+92*(.618034*LF%1)).toFixed(1)}%`,
        "--ember-size": 3 + LF % 3 * 2 + "px",
        "--ember-drift": 14 * (LF % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*LF%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*LF%8).toFixed(2)}s`
      })));

    function nU(FF) {
      if (FF.style.removeProperty("--part-size"), null === FF.parentElement || "wrap" === getComputedStyle(FF.parentElement).flexWrap) return;
      const LF = [...FF.children],
        yF = getComputedStyle(FF),
        EF = parseFloat(yF.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        VF = (FF.clientHeight - parseFloat(yF.rowGap) * (LF.length - 1)) / LF.length,
        UF = LF.map((FF => {
          const LF = getComputedStyle(FF),
            yF = FF.querySelector("h3"),
            UF = FF.querySelector(".SkyblockForgeParts");
          if (null === yF || null === UF) return EF;
          const ZF = VF - parseFloat(LF.paddingTop) - parseFloat(LF.paddingBottom) - yF.offsetHeight - parseFloat(getComputedStyle(yF).marginBottom),
            pF = parseFloat(getComputedStyle(UF).columnGap),
            uF = UF.children.length;
          let HF = 0;
          for (let EF = 1; EF <= uF; EF++) {
            const FF = Math.ceil(uF / EF);
            HF = Math.max(HF, Math.min((UF.clientWidth - pF * (EF - 1)) / EF, (ZF - pF * (FF - 1)) / FF))
          }
          return HF
        }));
      FF.style.setProperty("--part-size", `${Math.floor(Math.max(EF,Math.min(...UF)))}px`)
    }

    function IU(FF) {
      var LF, yF, EF, VF, UF;
      let {
        controller: ZF
      } = FF;
      const pF = (0, rV.g)(iy, ZF.getSnapshot()),
        {
          t: uF
        } = (0, NV.H)(),
        HF = RV(),
        NF = function() {
          const FF = (0, qF.useRef)(null),
            LF = (0, qF.useRef)(null);
          return (0, qF.useLayoutEffect)((() => {
            null !== FF.current && nU(FF.current)
          })), (0, qF.useCallback)((yF => {
            var EF;
            null === (EF = LF.current) || void 0 === EF || EF.disconnect(), LF.current = null, FF.current = yF, null !== yF && (LF.current = new ResizeObserver((() => {
              nU(yF)
            })), LF.current.observe(yF))
          }), [])
        }(),
        rF = function(FF) {
          const LF = (0, qF.useRef)(null);
          return (0, qF.useLayoutEffect)((() => {
            const FF = LF.current;
            if (null !== FF) {
              FF.style.removeProperty("font-size");
              for (let LF = 1.7; LF > 1.1 && FF.scrollWidth > FF.clientWidth; LF -= .1) FF.style.fontSize = LF - .1 + "rem"
            }
          }), [FF]), (0, qF.useCallback)((FF => {
            LF.current = FF
          }), [])
        }(null === (LF = pF.preview) || void 0 === LF ? void 0 : LF.name),
        CF = (0, qF.useRef)(null),
        JF = (0, qF.useRef)({}),
        GF = pF.forging,
        eF = null !== (yF = null === GF || void 0 === GF ? void 0 : GF.preview.tier) && void 0 !== yF ? yF : 0,
        bF = null !== (EF = null === GF || void 0 === GF ? void 0 : GF.preview.named) && void 0 !== EF && EF,
        vF = (0, qF.useMemo)((() => {
          return null === GF ? null : {
            flames: (FF = eF, LF = bF, Array.from({
              length: 26 + 6 * FF + (LF ? 20 : 0)
            }, ((FF, LF) => {
              const yF = LF < 6,
                EF = Math.random() * Math.PI * 2,
                VF = yF ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                UF = Math.cos(EF) * VF,
                ZF = Math.sin(EF) * VF - 2 - 3 * Math.random(),
                pF = Math.random(),
                [uF, HF, NF] = yF ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : pF < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : pF < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [pF < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": uF,
                "--x0": `${(.15*UF).toFixed(2)}rem`,
                "--y0": `${(.15*ZF).toFixed(2)}rem`,
                "--x": `${UF.toFixed(2)}rem`,
                "--y": `${ZF.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${HF.toFixed(2)}rem`,
                "--duration": `${Math.round(NF)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: jy(eF, bF)
          };
          var FF, LF
        }), [null === GF || void 0 === GF ? void 0 : GF.id]);
      if (!pF.enabled) return null;
      const QF = pF.preview,
        MF = pF.arriving,
        wF = null !== MF && !MF.sameSword,
        aF = null !== QF && (0, AV.jsx)(pV.d, {
          itemName: QF.baseSword,
          amount: 0,
          enchantmentTier: QF.enchantmentTier
        });
      return (0, AV.jsx)(MV.c, {
        show: pF.open,
        close: ZF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: HF,
          onKeyDown: aV,
          children: [(0, AV.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: PU.map(((FF, LF) => (0, AV.jsx)("span", {
              style: FF
            }, LF)))
          }), (0, AV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: uF("skyblockGame:forgeTitle")
              }), (0, AV.jsx)("p", {
                children: uF("skyblockGame:forgeIntro")
              })]
            }), (0, AV.jsx)(wV.h, {
              onClick: ZF.dismiss
            })]
          }), (0, AV.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, AV.jsx)("div", {
              ref: NF,
              className: EV()("SkyblockForgeSlots", {
                Locked: null !== GF
              }),
              children: pF.slots.map((FF => (0, AV.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, AV.jsx)("h3", {
                  children: FF.label
                }), (0, AV.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: FF.parts.map((LF => (0, AV.jsx)("button", {
                    type: "button",
                    className: EV()("SkyblockForgePart", {
                      Selected: LF.selected,
                      Missing: LF.placeholder
                    }),
                    disabled: LF.placeholder,
                    title: LF.placeholder ? uF("skyblockGame:forgePickParts") : LF.itemName,
                    "aria-pressed": LF.selected,
                    onClick: () => {
                      ZF.select(FF.kind, LF.material)
                    },
                    children: (0, AV.jsx)(pV.d, {
                      itemName: LF.itemName,
                      amount: LF.owned
                    })
                  }, LF.material)))
                })]
              }, FF.kind)))
            }), (0, AV.jsxs)("div", {
              className: EV()("SkyblockForgeAnvil", {
                Named: null === QF || void 0 === QF ? void 0 : QF.named
              }),
              style: {
                "--tier": null === QF ? "transparent" : AF.fb[QF.enchantmentTier]
              },
              children: [(0, AV.jsxs)("div", {
                className: EV()("SkyblockForgeAltar", {
                  Forging: null !== GF
                }),
                style: null === GF ? void 0 : kU,
                children: [(0, AV.jsxs)("div", {
                  className: EV()("SkyblockForgeMount", {
                    Arrive: null !== MF
                  }),
                  children: [null === QF && (0, AV.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, AV.jsx)(pV.d, {
                      itemName: pF.unformedSword,
                      amount: 0
                    })
                  }), null !== QF && (0, AV.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== QF && null === GF && (0, AV.jsx)("div", {
                    ref: CF,
                    className: "SkyblockForgeFloat",
                    children: (0, AV.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: aF
                    })
                  }), null !== QF && (0, AV.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Oy.map(((FF, LF) => (0, AV.jsx)("span", {
                      className: EV()({
                        Rune: "" !== FF.rune
                      }),
                      style: FF.style,
                      children: FF.rune
                    }, LF)))
                  }), null !== GF && null !== vF && (0, AV.jsxs)(AV.Fragment, {
                    children: [(0, AV.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, AV.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: vF.flames.map(((FF, LF) => (0, AV.jsx)("span", {
                        style: FF
                      }, LF)))
                    }), (0, AV.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: JF.current,
                      children: (0, AV.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: aF
                      })
                    }), (0, AV.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, AV.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (eF >= 4 || bF) && (0, AV.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, AV.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: vF.sparks.map(((FF, LF) => (0, AV.jsx)("span", {
                        style: FF
                      }, LF)))
                    }), (0, AV.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, AV.jsx)("p", {
                  className: EV()("SkyblockForgeStatus", null === (VF = pF.status) || void 0 === VF ? void 0 : VF.tone),
                  children: null === (UF = pF.status) || void 0 === UF ? void 0 : UF.text
                })]
              }), null === QF && (0, AV.jsx)("p", {
                className: EV()("SkyblockForgeName Waiting", {
                  ArriveText: wF
                }),
                children: uF(pF.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== QF && (0, AV.jsx)("h3", {
                ref: rF,
                className: EV()("SkyblockForgeName", {
                  ArriveText: wF
                }),
                title: QF.name,
                children: QF.name
              }), (null === QF || void 0 === QF ? void 0 : QF.named) && (0, AV.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: uF("skyblockGame:forgeSecret")
              }), (0, AV.jsxs)(wV.l, {
                className: "SkyblockForgeButton",
                disabled: !pF.canForge,
                title: null === QF ? void 0 : uF("skyblockGame:forgeCoalOwned", {
                  owned: String(pF.coalOwned)
                }),
                onClick: () => {
                  JF.current = function(FF) {
                    const LF = null === FF ? "none" : getComputedStyle(FF).transform,
                      yF = new DOMMatrixReadOnly("none" === LF ? void 0 : LF);
                    return {
                      "--settle-y": `${yF.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(yF.b,yF.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(CF.current), Ty(), ZF.forge(!(0, IL.b)())
                },
                children: [uF("skyblockGame:forgeButton"), null !== QF && (0, AV.jsxs)("span", {
                  className: EV()("SkyblockForgeCost", {
                    Short: QF.coalShort
                  }),
                  children: [(0, AV.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, AV.jsx)(pV.d, {
                      itemName: Ky.c,
                      amount: 0
                    })
                  }), QF.coalCost]
                })]
              })]
            }), (0, AV.jsxs)("div", {
              className: EV()("SkyblockForgeDetails", {
                Named: null === QF || void 0 === QF ? void 0 : QF.named
              }),
              children: [(0, AV.jsx)("p", {
                className: EV()("SkyblockForgeLore", {
                  ArriveText: wF
                }),
                title: null === QF || void 0 === QF ? void 0 : QF.lore,
                children: null === QF || void 0 === QF ? void 0 : QF.lore
              }), (0, AV.jsxs)("dl", {
                className: EV()("SkyblockForgeStats", {
                  ArriveText: wF
                }),
                children: [null === QF && XU.map((FF => (0, AV.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, AV.jsx)("dt", {
                    children: uF(FF)
                  }), (0, AV.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, FF))), null === QF || void 0 === QF ? void 0 : QF.stats.map((FF => (0, AV.jsxs)("div", {
                  className: EV()("SkyblockForgeStat", {
                    Better: FF.better
                  }),
                  children: [(0, AV.jsx)("dt", {
                    children: FF.label
                  }), (0, AV.jsx)("dd", {
                    children: FF.value
                  })]
                }, FF.label)))]
              }), (0, AV.jsx)("ul", {
                className: EV()("SkyblockForgeEffects", {
                  ArriveText: wF
                }),
                children: null === QF || void 0 === QF ? void 0 : QF.effects.map((FF => (0, AV.jsx)("li", {
                  children: FF
                }, FF)))
              })]
            })]
          })]
        })
      })
    }
    var DU = yF(65792);

    function WU(FF) {
      let {
        itemName: LF,
        amount: yF,
        owned: EF
      } = FF;
      return (0, AV.jsxs)("span", {
        className: EV()("SmugglerPackPrice", {
          Short: yF > EF
        }),
        children: [(0, AV.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, AV.jsx)(pV.d, {
            itemName: LF,
            amount: 0
          })
        }), (0, AV.jsx)("span", {
          children: (0, HV.f)(yF)
        })]
      })
    }

    function KU(FF, LF) {
      return LF.justBought ? FF.justBought : LF.soldOut ? FF.soldOut : FF.buy
    }

    function cU(FF) {
      let {
        keys: LF,
        deal: yF,
        pending: EF,
        boughtCount: VF,
        onBuy: UF
      } = FF;
      const {
        t: ZF
      } = (0, NV.H)(), pF = function(FF) {
        return FF.prices.every((FF => {
          let {
            amount: LF,
            owned: yF
          } = FF;
          return LF <= yF
        }))
      }(yF);
      return (0, AV.jsxs)("div", {
        className: EV()("SmugglerPackPocket", {
          Bought: yF.justBought,
          Unaffordable: !pF,
          SoldOut: yF.soldOut && !yF.justBought
        }),
        children: [(0, AV.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, AV.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, AV.jsx)(pV.d, {
            itemName: yF.itemName,
            amount: 0,
            enchantmentTier: yF.enchantmentTier
          }), yF.amount > 1 && (0, AV.jsx)("span", {
            className: "SmugglerPackAmount",
            children: ZF(LF.amount, {
              amount: yF.amount
            })
          })]
        }), (0, AV.jsx)("h3", {
          children: yF.displayName
        }), (0, AV.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, AV.jsx)("div", {
            className: "SmugglerPackPrices",
            children: yF.prices.map((FF => (0, AV.jsx)(WU, {
              ...FF
            }, FF.itemName)))
          }), (0, AV.jsx)(wV.d, {
            className: "SmugglerPackBuy",
            disabled: yF.soldOut || !pF || EF,
            onClick: () => {
              UF(yF.slot)
            },
            children: ZF(KU(LF, yF))
          })]
        })]
      }, yF.justBought ? VF : 0)
    }

    function mU(FF) {
      let {
        keys: LF,
        open: yF,
        onDismiss: EF,
        wallet: VF,
        deals: UF,
        rotatesAtMs: ZF,
        status: pF,
        pending: uF,
        boughtCount: HF,
        onBuy: NF,
        panelRef: rF,
        onKeyDown: AF
      } = FF;
      const {
        t: CF
      } = (0, NV.H)(), JF = (0, DU.c)(LF, ZF, yF);
      return (0, AV.jsx)(MV.c, {
        show: yF,
        close: EF,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, AV.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: rF,
          onKeyDown: AF,
          children: [(0, AV.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, AV.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, AV.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "smugglerPackTitle",
                children: CF(LF.title)
              }), (0, AV.jsx)("p", {
                children: CF(LF.intro)
              })]
            }), (0, AV.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, AV.jsx)("div", {
                className: "SmugglerPackWallet",
                children: VF.map((FF => {
                  let {
                    itemName: LF,
                    amount: yF
                  } = FF;
                  return (0, AV.jsx)(WU, {
                    itemName: LF,
                    amount: yF,
                    owned: yF
                  }, LF)
                }))
              }), (0, AV.jsx)(wV.h, {
                onClick: EF
              })]
            })]
          }), (0, AV.jsx)("div", {
            className: "SmugglerPackPockets",
            children: UF.map((FF => (0, AV.jsx)(cU, {
              keys: LF,
              deal: FF,
              pending: uF,
              boughtCount: HF,
              onBuy: NF
            }, FF.slot)))
          }), (0, AV.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, AV.jsx)("span", {
              className: "SmugglerPackRotates",
              children: JF
            }), null !== pF && (0, AV.jsx)("span", {
              className: EV()("SmugglerPackStatus", pF.tone),
              children: pF.text
            })]
          })]
        })
      })
    }
    const hU = "Doom Rivet",
      zU = "Doom Crest",
      BU = {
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

    function oU(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(LE, LF.getSnapshot()),
        EF = RV();
      return yF.enabled ? (0, AV.jsx)(mU, {
        keys: BU,
        open: yF.open,
        onDismiss: LF.dismiss,
        wallet: [{
          itemName: hU,
          amount: yF.rivetsOwned
        }, {
          itemName: zU,
          amount: yF.crestsOwned
        }],
        deals: yF.deals.map((FF => ({
          ...FF,
          prices: [{
            itemName: hU,
            amount: FF.rivets,
            owned: yF.rivetsOwned
          }, {
            itemName: zU,
            amount: FF.crests,
            owned: yF.crestsOwned
          }].filter((FF => {
            let {
              amount: LF
            } = FF;
            return LF > 0
          }))
        }))),
        rotatesAtMs: yF.rotatesAtMs,
        status: yF.status,
        pending: yF.pending,
        boughtCount: yF.boughtCount,
        onBuy: LF.buy,
        panelRef: EF,
        onKeyDown: aV
      }) : null
    }

    function sU(FF) {
      let {
        phase: LF,
        className: yF
      } = FF;
      return (0, AV.jsx)("span", {
        className: EV()("SkyblockMoon", `Moon-${LF}`, yF),
        "aria-hidden": "true"
      })
    }

    function SU(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(VE, LF.getSnapshot()),
        {
          t: EF
        } = (0, NV.H)();
      return yF.enabled ? (0, AV.jsx)(UV.f, {
        placement: "statBars",
        children: (0, AV.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: EV()("SkyblockPassageChip", yF.open && "Open"),
          "aria-label": EF("skyblockGame:passageChipLabel", {
            phase: yF.phaseName
          }),
          title: EF("skyblockGame:passageChipLabel", {
            phase: yF.phaseName
          }),
          onMouseDown: FF => {
            FF.preventDefault()
          },
          onClick: LF.toggle,
          children: (0, AV.jsx)(sU, {
            phase: yF.phase
          }, yF.phase)
        })
      }) : null
    }

    function lU(FF) {
      let {
        fish: LF
      } = FF;
      return (0, AV.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, AV.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, AV.jsx)(pV.d, {
            itemName: LF.itemName,
            amount: 0
          })
        }), (0, AV.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, AV.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: LF.displayName
          }), (0, AV.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: LF.where
          })]
        })]
      })
    }

    function OU(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(VE, LF.getSnapshot()),
        {
          t: EF
        } = (0, NV.H)(),
        VF = RV();
      return yF.enabled ? (0, AV.jsx)(MV.c, {
        show: yF.open,
        close: LF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: VF,
          onKeyDown: aV,
          children: [(0, AV.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, AV.jsx)(sU, {
              phase: yF.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: EF("skyblockGame:passageTitle")
              }), (0, AV.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: yF.phaseName
              })]
            }), (0, AV.jsx)(wV.h, {
              padIgnore: !0,
              onClick: LF.dismiss
            })]
          }), (0, AV.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: EF("skyblockGame:passageIntro")
          }), (0, AV.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, AV.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, AV.jsx)("h3", {
                children: EF("skyblockGame:passageVisiting")
              }), (0, AV.jsx)("ul", {
                className: "SkyblockPassageList",
                children: yF.visitors.map((FF => (0, AV.jsx)(lU, {
                  fish: FF
                }, FF.itemName)))
              })]
            }), (0, AV.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== yF.resting && (0, AV.jsxs)(AV.Fragment, {
                children: [(0, AV.jsx)("h3", {
                  children: EF("skyblockGame:passageResting")
                }), (0, AV.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, AV.jsx)(lU, {
                    fish: yF.resting
                  })
                })]
              }), (0, AV.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, AV.jsx)(sU, {
                  phase: yF.nextPhase
                }), (0, AV.jsx)("span", {
                  children: yF.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function jU() {
      return (0, AV.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((FF => (0, AV.jsx)("i", {
          style: {
            "--sparkle-index": FF
          }
        }, FF)))
      })
    }

    function YU(FF) {
      var LF;
      let {
        charm: yF,
        view: EF,
        controller: VF
      } = FF;
      const {
        t: UF
      } = (0, NV.H)(), ZF = EF.shop, pF = (null === (LF = EF.sparkle) || void 0 === LF ? void 0 : LF.id) === yF.id;
      return (0, AV.jsxs)("li", {
        className: EV()("SkyblockLampLightCharm", yF.owned && "Owned", yF.socketed && "Socketed"),
        children: [pF && (0, AV.jsx)(jU, {}, EF.sparkle.count), (0, AV.jsx)("h4", {
          children: yF.name
        }), (0, AV.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: yF.effect
        }), (0, AV.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: yF.lines.map((FF => (0, AV.jsxs)("li", {
            className: EV()("SkyblockLampLightOddsLine", "better" === FF.tone ? "Better" : "worse" === FF.tone ? "Worse" : "Same"),
            children: [(0, AV.jsx)("span", {
              className: "Before",
              children: FF.before
            }), (0, AV.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, AV.jsx)("span", {
              className: "After",
              children: FF.after
            })]
          }, FF.label)))
        }), (0, AV.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: yF.owned ? yF.socketed ? (0, AV.jsxs)(AV.Fragment, {
            children: [(0, AV.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: UF("skyblockGame:lampLightSocketed")
            }), (0, AV.jsx)(wV.R, {
              disabled: !EF.canCommand,
              ariaLabel: UF("skyblockGame:lampLightRemoveLabel", {
                charm: yF.name
              }),
              onClick: () => {
                VF.socket(null)
              },
              children: UF("skyblockGame:lampLightRemove")
            })]
          }) : (0, AV.jsx)(wV.d, {
            disabled: !EF.canCommand || !ZF.heldRod,
            ariaLabel: UF("skyblockGame:lampLightSocketLabel", {
              charm: yF.name
            }),
            onClick: () => {
              VF.socket(yF.id)
            },
            children: UF("skyblockGame:lampLightSocket")
          }) : (0, AV.jsx)(wV.d, {
            disabled: !EF.canCommand || !yF.affordable,
            ariaLabel: UF("skyblockGame:lampLightBuyLabel", {
              item: yF.name,
              cost: yF.cost
            }),
            onClick: () => {
              VF.buy(yF.id)
            },
            children: yF.cost
          })
        })]
      })
    }

    function xU(FF) {
      var LF;
      let {
        tint: yF,
        view: EF,
        controller: VF
      } = FF;
      const {
        t: UF
      } = (0, NV.H)();
      return (0, AV.jsxs)("li", {
        className: EV()("SkyblockLampLightTint", yF.wearing && "Wearing"),
        style: {
          "--tint-colour": yF.colour
        },
        children: [(null === (LF = EF.sparkle) || void 0 === LF ? void 0 : LF.id) === yF.id && (0, AV.jsx)(jU, {}, EF.sparkle.count), (0, AV.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, AV.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: yF.name
        }), yF.wearing ? (0, AV.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: UF("skyblockGame:lampLightWearing")
        }) : (0, AV.jsx)(wV.d, {
          disabled: !EF.canCommand || !yF.owned && !yF.affordable,
          ariaLabel: yF.owned ? UF("skyblockGame:lampLightWearLabel", {
            tint: yF.name
          }) : UF("skyblockGame:lampLightBuyLabel", {
            item: yF.name,
            cost: yF.cost
          }),
          onClick: () => {
            yF.owned ? VF.wearTint(yF.id) : VF.buy(yF.id)
          },
          children: yF.owned ? UF("skyblockGame:lampLightWear") : yF.cost
        })]
      })
    }

    function TU(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(bE, LF.getSnapshot()),
        {
          t: EF
        } = (0, NV.H)(),
        VF = yF.shop;
      return (0, AV.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, AV.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, AV.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: yF.balance
          }), (0, AV.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": yF.releasing,
            className: EV()("SkyblockLampLightSwitch", yF.releasing && "On"),
            disabled: yF.releasing ? "ready" !== yF.status : !yF.canCommand,
            onClick: () => {
              LF.setRelease(!yF.releasing)
            },
            children: [(0, AV.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, AV.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), EF("skyblockGame:lampLightRelease")]
          }), (0, AV.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: EF("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== yF.notice && (0, AV.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: yF.notice
        }), null !== VF && (0, AV.jsxs)(AV.Fragment, {
          children: [(0, AV.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, AV.jsx)("h3", {
              children: EF("skyblockGame:lampLightCharms")
            }), (0, AV.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: VF.oddsFor
            }), (0, AV.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((FF => (0, AV.jsx)("button", {
                type: "button",
                "aria-pressed": yF.situation === FF,
                className: EV()("SkyblockLampLightSituation", yF.situation === FF && "Selected"),
                onClick: () => {
                  LF.setSituation(FF)
                },
                children: EF("open" === FF ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, FF)))
            })]
          }), !VF.heldRod && (0, AV.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: EF("skyblockGame:lampLightHoldRod")
          }), (0, AV.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: VF.charms.map((FF => (0, AV.jsx)(YU, {
              charm: FF,
              view: yF,
              controller: LF
            }, FF.id)))
          }), (0, AV.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, AV.jsx)("h3", {
              children: EF("skyblockGame:lampLightTints")
            })
          }), (0, AV.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, AV.jsxs)("li", {
              className: EV()("SkyblockLampLightTint", "Islands", VF.wearingIslandColours && "Wearing"),
              children: [(0, AV.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, AV.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: EF("skyblockGame:lampLightIslandColours")
              }), VF.wearingIslandColours ? (0, AV.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: EF("skyblockGame:lampLightWearing")
              }) : (0, AV.jsx)(wV.d, {
                disabled: !yF.canCommand,
                ariaLabel: EF("skyblockGame:lampLightWearLabel", {
                  tint: EF("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  LF.wearTint(null)
                },
                children: EF("skyblockGame:lampLightWear")
              })]
            }), VF.tints.map((FF => (0, AV.jsx)(xU, {
              tint: FF,
              view: yF,
              controller: LF
            }, FF.id)))]
          })]
        })]
      })
    }

    function iU(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(bE, LF.getSnapshot()),
        {
          t: EF
        } = (0, NV.H)();
      return yF.releasing ? (0, AV.jsx)(UV.f, {
        children: (0, AV.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            LF.setRelease(!1)
          },
          children: [(0, AV.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, AV.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [EF("skyblockGame:lampLightReleasing"), " \xb7 ", yF.balance]
          }), (0, AV.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: EF("skyblockGame:lampLightKeepCatches")
          }), null !== yF.gained && (0, AV.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: yF.gained.text
          }, yF.gained.count)]
        })
      }) : null
    }

    function dU(FF) {
      let {
        island: LF,
        view: yF,
        aim: EF
      } = FF;
      const {
        t: VF
      } = (0, NV.H)(), UF = LF.featuredFish;
      return (0, AV.jsxs)("li", {
        className: EV()("SkyblockKeepersChairIsland", `Island-${LF.id}`, LF.favoured && "Aimed", !LF.relit && "Dark"),
        children: [(0, AV.jsx)("h3", {
          children: LF.name
        }), LF.relit && null !== UF ? (0, AV.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, AV.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: VF("skyblockGame:keepersChairTideNotice")
          }), (0, AV.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, AV.jsx)(pV.d, {
              itemName: UF.itemName,
              amount: 0
            })
          }), (0, AV.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: UF.displayName
          })]
        }) : (0, AV.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, AV.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: VF("skyblockGame:keepersChairDark")
          })
        }), LF.relit && (LF.favoured ? (0, AV.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: VF("skyblockGame:keepersChairAimed")
        }) : (0, AV.jsx)(wV.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !yF.canAim,
          ariaLabel: VF("skyblockGame:keepersChairAimLabel", {
            island: LF.name
          }),
          onClick: () => {
            EF(LF.id)
          },
          children: VF("skyblockGame:keepersChairAim")
        }))]
      }, LF.favoured ? yF.aimedCount : 0)
    }

    function FZ(FF) {
      let {
        controller: LF,
        lampLight: yF
      } = FF;
      const EF = (0, rV.g)(HE, LF.getSnapshot()),
        VF = (0, rV.g)(bE, yF.getSnapshot()),
        [UF, ZF] = (0, qF.useState)("lamp"),
        {
          t: pF
        } = (0, NV.H)(),
        uF = RV();
      if (!EF.enabled) return null;
      const HF = "light" === UF && VF.enabled;
      return (0, AV.jsx)(MV.c, {
        show: EF.open,
        close: LF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, AV.jsxs)("section", {
          className: EV()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", HF && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: uF,
          onKeyDown: aV,
          children: [(0, AV.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: pF("skyblockGame:keepersChairTitle")
              }), (0, AV.jsx)("p", {
                children: pF(HF ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, AV.jsx)(wV.h, {
              padIgnore: !0,
              ariaLabel: pF("skyblockGame:keepersChairClose"),
              onClick: LF.dismiss
            })]
          }), VF.enabled && (0, AV.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((FF => (0, AV.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === FF === HF,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === FF === HF ? "true" : void 0,
              className: EV()("SkyblockKeepersChairTab", "light" === FF === HF && "Selected"),
              onClick: () => {
                ZF(FF)
              },
              children: [pF("lamp" === FF ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === FF && (0, AV.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: VF.balance
              })]
            }, FF)))
          }), (0, AV.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: HF ? (0, AV.jsx)(TU, {
              controller: yF
            }) : (0, AV.jsx)(LZ, {
              view: EF,
              controller: LF
            })
          })]
        })
      })
    }

    function LZ(FF) {
      let {
        view: LF,
        controller: yF
      } = FF;
      const {
        t: EF
      } = (0, NV.H)();
      return (0, AV.jsxs)(AV.Fragment, {
        children: [(0, AV.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: LF.islands.map((FF => (0, AV.jsx)(dU, {
            island: FF,
            view: LF,
            aim: yF.aim
          }, FF.id)))
        }), null !== LF.almanac && (0, AV.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, AV.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: EF("skyblockGame:passageTitle")
          }), (0, AV.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, AV.jsx)(sU, {
              phase: LF.almanac.phase
            }), LF.almanac.phaseName]
          }), (0, AV.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, AV.jsx)(sU, {
              phase: LF.almanac.nextPhase
            }), LF.almanac.next]
          })]
        }), (0, AV.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, AV.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: EF("skyblockGame:keepersChairFavour")
          }), LF.aimed && (0, AV.jsx)(wV.R, {
            className: "SkyblockKeepersChairRest",
            disabled: !LF.canAim,
            onClick: () => {
              yF.aim(null)
            },
            children: EF("skyblockGame:keepersChairRest")
          })]
        }), null !== LF.status && (0, AV.jsx)("p", {
          className: EV()("SkyblockKeepersChairStatus", "refused" === LF.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: LF.status.text
        })]
      })
    }

    function yZ(FF) {
      let {
        controller: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)(), EF = (0, rV.g)(rE, LF.getSnapshot());
      if (!EF.enabled) return null;
      const VF = EF.freshCount > 0 ? yF("skyblockGame:reachLogOpenNews", {
        count: EF.freshCount
      }) : yF("skyblockGame:reachLogOpen");
      return (0, AV.jsx)(UV.f, {
        placement: "statBars",
        children: (0, AV.jsxs)("button", {
          type: "button",
          className: EV()("SkyblockReachLogButton", EF.freshCount > 0 && "HasNews", EF.pending && "Pending"),
          "aria-label": VF,
          title: VF,
          onClick: LF.ask,
          children: [EF.news && (0, AV.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${EF.newsToken}`), (0, AV.jsx)("span", {
            className: EV()("SkyblockReachLogIcon", EF.news && "Jump"),
            "aria-hidden": "true",
            children: (0, AV.jsx)(pV.d, {
              itemName: CE,
              amount: 0
            })
          }, `icon:${EF.newsToken}`), EF.freshCount > 0 && (0, AV.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: EF.freshCount
          })]
        })
      })
    }

    function EZ(FF) {
      let {
        gift: LF
      } = FF;
      return (0, AV.jsx)("li", {
        className: EV()("SkyblockRegularsGift", LF.given && "Given"),
        children: LF.text
      })
    }

    function VZ(FF) {
      let {
        regular: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)();
      return (0, AV.jsxs)("li", {
        className: EV()("SkyblockRegularsCard", LF.tagged ? "Tagged" : "Untagged", LF.resting && "Resting"),
        children: [(0, AV.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, AV.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: LF.fishName,
            children: (0, AV.jsx)(pV.d, {
              itemName: LF.itemName,
              amount: 0
            })
          }), (0, AV.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, AV.jsx)("h3", {
              children: LF.name
            }), (0, AV.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: LF.fishName
            })]
          })]
        }), (0, AV.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: LF.line
        }), (0, AV.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, AV.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: LF.size
          }), LF.tagged && (0, AV.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: LF.resting ? yF("skyblockGame:regularsResting") : LF.meetings
          })]
        }), (0, AV.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: LF.chance
        }), (0, AV.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: LF.gifts.map((FF => (0, AV.jsx)(EZ, {
            gift: FF
          }, FF.text)))
        }), LF.history.length > 0 && (0, AV.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: LF.history.map(((FF, LF) => (0, AV.jsx)("li", {
            children: FF
          }, LF)))
        })]
      })
    }

    function UZ(FF) {
      let {
        controller: LF,
        island: yF
      } = FF;
      const {
        t: EF
      } = (0, NV.H)(), VF = (0, rV.g)(KE, LF.getSnapshot()), UF = VF.islands.find((FF => FF.id === yF));
      if (!VF.enabled || void 0 === UF) return null;
      const ZF = EF("skyblockGame:regularsOpen");
      return (0, AV.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": ZF,
        title: ZF,
        onClick: () => {
          LF.openIsland(yF)
        },
        children: [(0, AV.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: EF("skyblockGame:regularsTitle")
        }), UF.regulars.map((FF => (0, AV.jsx)("span", {
          className: EV()("SkyblockRegularsStripIcon", FF.tagged && "Tagged"),
          title: FF.name,
          children: (0, AV.jsx)(pV.d, {
            itemName: FF.itemName,
            amount: 0
          })
        }, FF.id)))]
      })
    }

    function ZZ(FF) {
      var LF;
      let {
        controller: yF
      } = FF;
      const EF = (0, rV.g)(KE, yF.getSnapshot()),
        {
          t: VF
        } = (0, NV.H)(),
        UF = RV();
      if (!EF.enabled) return null;
      const ZF = null !== (LF = EF.islands.find((FF => FF.id === EF.selected))) && void 0 !== LF ? LF : null;
      return (0, AV.jsx)(MV.c, {
        show: EF.open,
        close: yF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: UF,
          onKeyDown: aV,
          children: [(0, AV.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: VF("skyblockGame:regularsTitle")
              }), (0, AV.jsx)("p", {
                children: VF("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, AV.jsx)(wV.h, {
              padIgnore: !0,
              onClick: yF.dismiss
            })]
          }), (0, AV.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: EF.islands.map((FF => {
              const LF = FF.id === EF.selected;
              return (0, AV.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": LF,
                "data-pad-tab": !0,
                "data-pad-selected": LF ? "true" : void 0,
                className: EV()("SkyblockReachLogTab", `Island-${FF.id}`, LF && "Selected", FF.charm.given && "GoldPage"),
                onClick: () => {
                  yF.selectIsland(FF.id)
                },
                children: (0, AV.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: FF.name
                })
              }, FF.id)
            }))
          }), (0, AV.jsxs)("div", {
            className: EV()("SkyblockRegularsPage", null !== ZF && `Island-${ZF.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, AV.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: VF("skyblockGame:regularsHow")
            }), null !== ZF && (0, AV.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: ZF.regulars.map((FF => (0, AV.jsx)(VZ, {
                regular: FF
              }, FF.id)))
            })]
          }), null !== ZF && (0, AV.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, AV.jsx)("span", {
              className: EV()("SkyblockRegularsCharm", ZF.charm.given && "Given"),
              children: ZF.charm.text
            })
          })]
        })
      })
    }
    const pZ = [{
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
      uZ = Array.from({
        length: 6
      }, ((FF, LF) => ({
        "--x": `${(88*(.618034*LF%1)).toFixed(1)}%`,
        "--y": `${(10+37*LF%70).toFixed(1)}%`,
        "--size": 7 + LF % 3 * 3 + "rem",
        "--drift-x": 3 * (LF % 3 - 1) + "rem",
        "--drift-y": 2 * (LF % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + LF % 4 * 3 + "s",
        "--delay": 2.5 * -LF + "s"
      }))),
      HZ = Array.from({
        length: 14
      }, ((FF, LF) => ({
        "--left": `${(3+94*((.618034*LF+.3)%1)).toFixed(1)}%`,
        "--size": 4 + LF % 4 * 2 + "px",
        "--sway": LF % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*LF%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*LF%12).toFixed(2)}s`
      }))),
      NZ = (0, qF.memo)((function(FF) {
        let {
          island: LF
        } = FF;
        return (0, AV.jsxs)("div", {
          className: EV()("SkyblockReachLogDepths", null !== LF && `Island-${LF}`),
          "aria-hidden": "true",
          children: [pZ.map(((FF, LF) => (0, AV.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: FF
          }, `shaft${LF}`))), uZ.map(((FF, LF) => (0, AV.jsx)("span", {
            className: EV()("SkyblockReachLogMote", LF % 2 === 1 && "Violet"),
            style: FF
          }, `mote${LF}`))), HZ.map(((FF, LF) => (0, AV.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: FF
          }, `bubble${LF}`)))]
        })
      })),
      rZ = 100;

    function AZ(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)();
      if (null === LF || 0 === LF.total) return null;
      const EF = rZ * LF.aspect,
        VF = yF("skyblockGame:hiddenWatersCount", {
          found: LF.found,
          total: LF.total
        });
      return (0, AV.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${yF("skyblockGame:hiddenWatersTitle")}: ${VF}`,
        children: [(0, AV.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${EF}`,
          "aria-hidden": "true",
          children: [LF.islands.map(((FF, LF) => (0, AV.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (FF.left + FF.width / 2) * rZ,
            cy: (FF.top + FF.height / 2) * EF,
            rx: FF.width / 2 * rZ,
            ry: FF.height / 2 * EF
          }, LF))), LF.pins.map(((FF, LF) => (0, AV.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: FF.left * rZ,
            cy: FF.top * EF,
            r: 13
          }, LF)))]
        }), (0, AV.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, AV.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: yF("skyblockGame:hiddenWatersTitle")
          }), (0, AV.jsx)("span", {
            className: LF.found === LF.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: VF
          })]
        })]
      })
    }

    function CZ(FF) {
      let {
        view: LF,
        island: yF
      } = FF;
      const {
        t: EF
      } = (0, NV.H)(), VF = null === LF || void 0 === LF ? void 0 : LF.glimpses.get(yF);
      return void 0 === VF || 0 === VF.length ? null : (0, AV.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, AV.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: EF("skyblockGame:hiddenWatersGlimpsed")
        }), (0, AV.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: VF.map((FF => (0, AV.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, AV.jsx)(pV.d, {
              itemName: FF,
              amount: 0
            })
          }, FF)))
        })]
      })
    }
    const JZ = ["Bronze", "Silver", "Gold"],
      GZ = [{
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
      eZ = GZ.slice(0, 2);

    function bZ(FF) {
      return FF ? GZ : eZ
    }

    function vZ(FF) {
      let {
        fish: LF,
        letGoShown: yF
      } = FF;
      const {
        t: EF
      } = (0, NV.H)();
      return (0, AV.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [JZ.map(((FF, yF) => {
          const VF = yF < LF.marks;
          return (0, AV.jsx)("span", {
            className: EV()("SkyblockReachLogPip", FF, VF && "Earned", VF && LF.fresh && yF === LF.marks - 1 && "Newest"),
            title: EF(AE[yF])
          }, FF)
        })), (0, AV.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), bZ(yF).map(((FF, yF) => (0, AV.jsx)("span", {
          className: EV()("SkyblockReachLogRibbon", FF.className, !0 === LF.ribbons[yF] && "Earned"),
          title: EF(FF.titleKey)
        }, FF.className)))]
      })
    }

    function QZ(FF) {
      let {
        letGoShown: LF,
        haloShown: yF
      } = FF;
      const {
        t: EF
      } = (0, NV.H)();
      return (0, AV.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, AV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: EF("skyblockGame:reachLogMarks"),
          children: [(0, AV.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), EF("skyblockGame:reachLogLegendMarks")]
        }), bZ(LF).map((FF => (0, AV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: EF(FF.titleKey),
          children: [(0, AV.jsx)("span", {
            className: EV()("SkyblockReachLogRibbon", FF.className, "Earned")
          }), EF(FF.legendKey)]
        }, FF.className))), (0, AV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: EF("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, AV.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), EF("skyblockGame:reachLogLegendGlimmer")]
        }), yF && (0, AV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: EF("skyblockGame:reachLogHaloTitle"),
          children: [(0, AV.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), EF("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function MZ(FF) {
      let {
        returner: LF
      } = FF;
      return (0, AV.jsxs)("div", {
        className: EV()("SkyblockReachLogReturner", LF.back && "Back"),
        children: [(0, AV.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, AV.jsx)(pV.d, {
            itemName: LF.itemName,
            amount: 0
          })
        }), (0, AV.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: LF.line
        })]
      })
    }

    function wZ(FF) {
      let {
        fish: LF,
        letGoShown: yF
      } = FF;
      const {
        t: EF
      } = (0, NV.H)();
      return (0, AV.jsxs)("li", {
        className: EV()("SkyblockReachLogCard", LF.caught ? "Caught" : "Unknown", LF.marks >= 3 && "GoldCard", LF.fresh && "Fresh", LF.visitor && "Visitor"),
        children: [LF.visitor && (0, AV.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: EF("skyblockGame:reachLogVisitor")
        }), LF.fresh && Array.from({
          length: 4
        }, ((FF, LF) => (0, AV.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, LF))), (0, AV.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [LF.halo && (0, AV.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: EF("skyblockGame:reachLogHaloTitle")
          }), (0, AV.jsx)(pV.d, {
            itemName: LF.itemName,
            amount: 0
          }), LF.glimmer && (0, AV.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: EF("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, AV.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: LF.name
        }), (0, AV.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: LF.chance
        }), (0, AV.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: LF.best
        }), (0, AV.jsx)(vZ, {
          fish: LF,
          letGoShown: yF
        })]
      })
    }

    function aZ(FF) {
      let {
        page: LF,
        letGoShown: yF,
        hiddenWaters: EF
      } = FF;
      const {
        t: VF
      } = (0, NV.H)();
      return LF.awake ? (0, AV.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: LF.fish.map((FF => (0, AV.jsx)(wZ, {
          fish: FF,
          letGoShown: yF
        }, FF.itemName)))
      }) : (0, AV.jsxs)(AV.Fragment, {
        children: [(0, AV.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: VF("skyblockGame:reachLogAsleep")
        }), (0, AV.jsx)(CZ, {
          view: EF,
          island: LF.id
        })]
      })
    }

    function RZ(FF) {
      var LF, yF;
      let {
        controller: EF,
        regulars: VF,
        hiddenWaters: UF
      } = FF;
      const ZF = (0, rV.g)(rE, EF.getSnapshot()),
        pF = function(FF) {
          return (0, rV.g)(BE, FF.getSnapshot())
        }(UF),
        uF = (0, rV.g)(KE, VF.getSnapshot()),
        {
          t: HF
        } = (0, NV.H)(),
        NF = RV();
      if (!ZF.enabled) return null;
      const rF = null !== (LF = ZF.pages.find((FF => FF.id === ZF.selected))) && void 0 !== LF ? LF : null;
      return (0, AV.jsx)(MV.c, {
        show: ZF.open,
        close: EF.dismiss,
        togglePointerLock: !1,
        className: EV()("SkyblockSkillsOverlay", uF.open && "SkyblockReachLogUnderLedger"),
        children: (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: NF,
          onKeyDown: aV,
          children: [(0, AV.jsx)(NZ, {
            island: null !== (yF = null === rF || void 0 === rF ? void 0 : rF.id) && void 0 !== yF ? yF : null
          }), (0, AV.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: HF("skyblockGame:reachLogTitle")
              }), (0, AV.jsx)("p", {
                children: HF("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, AV.jsx)(AZ, {
              view: pF
            }), (0, AV.jsx)(wV.h, {
              padIgnore: !0,
              onClick: EF.dismiss
            })]
          }), (0, AV.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ZF.pages.map((FF => {
              const LF = FF.id === ZF.selected,
                yF = FF.fish.some((FF => FF.fresh));
              return (0, AV.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": LF,
                "data-pad-tab": !0,
                "data-pad-selected": LF ? "true" : void 0,
                className: EV()("SkyblockReachLogTab", `Island-${FF.id}`, LF && "Selected", !FF.awake && "Asleep", FF.gold && "GoldPage", yF && "HasNews"),
                onClick: () => {
                  EF.selectPage(FF.id)
                },
                children: [(0, AV.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: FF.name
                }), FF.awake && (0, AV.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: HF("skyblockGame:reachLogCaughtCount", {
                    caught: FF.caught,
                    total: FF.total
                  })
                })]
              }, FF.id)
            }))
          }), (0, AV.jsxs)("div", {
            className: EV()("SkyblockReachLogPage", null !== rF && `Island-${rF.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== rF && (0, AV.jsx)(aZ, {
              page: rF,
              letGoShown: ZF.letGoShown,
              hiddenWaters: pF
            }), !0 === (null === rF || void 0 === rF ? void 0 : rF.awake) && null !== rF.returner && (0, AV.jsx)(MZ, {
              returner: rF.returner
            }), !0 === (null === rF || void 0 === rF ? void 0 : rF.awake) && (0, AV.jsx)(UZ, {
              controller: VF,
              island: rF.id
            })]
          }), (0, AV.jsx)("footer", {
            className: EV()("SkyblockReachLogFooter", null !== rF && `Island-${rF.id}`, !0 === (null === rF || void 0 === rF ? void 0 : rF.gold) && "GoldPage"),
            children: !0 === (null === rF || void 0 === rF ? void 0 : rF.gold) ? (0, AV.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: HF("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, AV.jsxs)(AV.Fragment, {
              children: [(0, AV.jsx)(QZ, {
                letGoShown: ZF.letGoShown,
                haloShown: !0 === (null === rF || void 0 === rF ? void 0 : rF.fish.some((FF => FF.halo)))
              }), (0, AV.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: HF("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var qZ = yF(7802);

    function gZ(FF) {
      let {
        conversation: LF,
        completedLabel: yF
      } = FF;
      return (0, AV.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, AV.jsxs)("header", {
          children: [(0, AV.jsx)("h3", {
            children: LF.questName
          }), LF.completed && (0, AV.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: yF
          })]
        }), LF.lines.map((FF => (0, AV.jsx)(qZ.d, {
          display: FF.display
        }, FF.key)))]
      })
    }

    function fZ(FF) {
      let {
        controller: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)(), EF = (0, rV.g)(sE, LF.getSnapshot()), VF = RV();
      if (!EF.enabled) return null;
      const UF = !EF.loading && 0 === EF.conversations.length;
      return (0, AV.jsx)(MV.c, {
        show: EF.open,
        close: LF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: VF,
          onKeyDown: aV,
          children: [(0, AV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: yF("skyblockDialogue:title")
              }), (0, AV.jsx)("p", {
                children: yF("skyblockDialogue:intro")
              })]
            }), (0, AV.jsx)(wV.h, {
              padIgnore: !0,
              onClick: LF.dismiss
            })]
          }), (0, AV.jsxs)("div", {
            className: EV()("SkyblockDialogueBody", {
              SingleColumn: null !== EF.questFocus || 0 === EF.characters.length
            }),
            children: [null === EF.questFocus && EF.characters.length > 0 && (0, AV.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: EF.characters.map((FF => (0, AV.jsx)(wV.d, {
                className: EV()("SkyblockDialogueCharacter", {
                  Selected: FF.selected
                }),
                onClick: () => {
                  LF.selectCharacter(FF.id)
                },
                children: (0, AV.jsx)(uV.b, {
                  text: FF.styling
                })
              }, FF.id)))
            }), (0, AV.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== EF.questFocus && (0, AV.jsx)(wV.d, {
                className: "SkyblockDialogueBack",
                onClick: LF.showCharacters,
                children: yF("skyblockDialogue:allCharacters")
              }), EF.loading && (0, AV.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: yF("skyblockDialogue:loading")
              }), UF && (0, AV.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: yF(null === EF.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), EF.conversations.map((FF => (0, AV.jsx)(gZ, {
                conversation: FF,
                completedLabel: EF.completedLabel
              }, FF.questId)))]
            })]
          })]
        })
      })
    }

    function tZ(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(YE, LF.getSnapshot()),
        {
          t: EF
        } = (0, NV.H)(),
        VF = RV();
      return yF.enabled ? (0, AV.jsx)(MV.c, {
        show: yF.open,
        close: LF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: VF,
          onKeyDown: aV,
          children: [(0, AV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: EF("skyblockGame:autographBook")
              }), (0, AV.jsx)("p", {
                children: EF("skyblockGame:autographBookIntro")
              })]
            }), (0, AV.jsx)(wV.h, {
              padIgnore: !0,
              onClick: LF.dismiss
            })]
          }), (0, AV.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, AV.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, AV.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, AV.jsx)("strong", {
                  children: yF.total
                }), (0, AV.jsx)("span", {
                  children: EF("skyblockGame:autographTotal")
                })]
              }), (0, AV.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, AV.jsx)("strong", {
                  children: yF.rankTotal
                }), (0, AV.jsx)("span", {
                  children: EF("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === yF.entries.length ? (0, AV.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: EF("skyblockGame:autographBookEmpty")
            }) : (0, AV.jsx)("ul", {
              className: "SkyblockAutographList",
              children: yF.entries.map((FF => (0, AV.jsxs)("li", {
                className: EV()("SkyblockAutograph", {
                  Ranked: null !== FF.rank
                }),
                style: null === FF.rank ? void 0 : {
                  color: FF.rank.colour
                },
                children: [null !== FF.rank && (0, AV.jsx)(oV.b, {
                  className: "SkyblockAutographRankIcon",
                  name: FF.rank.icon,
                  kit: (0, oV.f)(FF.rank.icon)
                }), (0, AV.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, AV.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: FF.name
                  }), (0, AV.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== FF.rank && (0, AV.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: FF.rank.label
                    }), (0, AV.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: FF.signedOn
                    })]
                  })]
                })]
              }, FF.key)))
            })]
          })]
        })
      }) : null
    }
    const XZ = (0, qF.memo)((function(FF) {
        let {
          controller: LF
        } = FF;
        return (0, AV.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: LF.display.mountWaypoint,
          children: [(0, AV.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, AV.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, AV.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, AV.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, AV.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, AV.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      kZ = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function PZ(FF) {
      return "next" === FF.phase ? "\u2192" : kZ[FF.kind]
    }
    const nZ = (0, qF.memo)((function(FF) {
      let {
        controller: LF,
        display: yF
      } = FF;
      const EF = (0, rV.g)(jL, LF.getNotificationSnapshot()),
        [VF, UF] = (0, qF.useState)(!1);
      return (0, rV.f)("qteStateUpdated", (FF => {
        UF(FF.isActive)
      })), (0, AV.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (VF ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [EF && (0, AV.jsxs)("div", {
          className: `SkyblockQuestNotification ${EF.kind} ${EF.phase}`,
          style: {
            "--quest-notification-duration": `${EF.durationMs}ms`,
            ...EF.accent && {
              "--quest-notification-accent": EF.accent
            }
          },
          children: [(0, AV.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (EF.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, AV.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: PZ(EF)
            }), EF.iconItem && (0, AV.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, AV.jsx)(pV.d, {
                itemName: EF.iconItem,
                amount: 0
              })
            })]
          }), (0, AV.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, AV.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: EF.title
            }), (0, AV.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, AV.jsx)(WV.b, {
                text: EF.name
              })
            }), EF.description && (0, AV.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, AV.jsx)(WV.b, {
                text: EF.description
              })
            }), EF.reward && (0, AV.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, AV.jsx)(WV.b, {
                text: EF.reward
              })
            })]
          })]
        }, EF.token), (null === EF || void 0 === EF ? void 0 : EF.waypointNameKey) && (0, AV.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": EF.waypointNameKey,
          "data-notification-token": EF.token,
          ref: yF.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${EF.token}`)]
      })
    }));

    function IZ(FF) {
      const LF = parseInt(FF.replace("#", ""), 16);
      return `${LF>>16&255}, ${LF>>8&255}, ${255&LF}`
    }
    const DZ = (0, qF.memo)((function(FF) {
      let {
        controller: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)(), EF = (0, rV.g)(My, LF.getSnapshot());
      if (!EF) return null;
      const VF = "arrival" === EF.phase;
      return (0, AV.jsxs)("div", {
        className: EV()("SkyblockPortalTransit", {
          Departure: !VF,
          Arrival: VF
        }),
        style: {
          "--portal-rgb": IZ(EF.colour),
          "--portal-duration": `${EF.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, AV.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, AV.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            LF.finishArrival(EF.token)
          }
        }), (0, AV.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, AV.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !VF && (0, AV.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: yF("skyblockGame:portalTransitHeading")
          }), (0, AV.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: yF(EF.zoneNameKey)
          })]
        })]
      }, EF.token)
    }));

    function WZ() {
      const FF = document.querySelector(".SkyblockHudCoins"),
        LF = null === FF || void 0 === FF ? void 0 : FF.getBoundingClientRect();
      return LF && LF.width > 0 ? {
        x: LF.left + Math.min(LF.width, 24) / 2,
        y: LF.top + LF.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function KZ(FF) {
      return {
        x: FF.left + FF.width / 2,
        y: FF.top + FF.height / 2
      }
    }

    function cZ() {
      var FF;
      const LF = null === (FF = document.querySelector(".HotBar")) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
      return LF && LF.width > 0 ? KZ(LF) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function mZ(FF) {
      let {
        items: LF,
        origins: yF,
        target: EF
      } = FF;
      return (0, AV.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: LF.map(((FF, LF) => {
          const VF = yF[LF];
          return (0, AV.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${VF.x}px`,
              top: `${VF.y}px`,
              "--item-dx": EF.x - VF.x + "px",
              "--item-dy": EF.y - VF.y + "px",
              "--item-delay": 2e3 + 160 * LF + "ms",
              "--item-flight": "700ms"
            },
            children: (0, AV.jsx)(pV.d, {
              itemName: FF.dailyRewardItemName,
              amount: 0
            })
          }, FF.dailyRewardItemName)
        }))
      })
    }

    function hZ(FF, LF) {
      const yF = -Math.PI / 2 + 1.25 * (FF / (LF - 1) * 2 - 1),
        EF = 70 + FF % 3 * 22;
      return {
        x: Math.cos(yF) * EF,
        y: Math.sin(yF) * EF * .7
      }
    }

    function zZ(FF) {
      let {
        origin: LF,
        target: yF,
        count: EF
      } = FF;
      const VF = [];
      for (let UF = 0; UF < EF; UF++) {
        const FF = hZ(UF, EF);
        VF.push((0, AV.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${LF.x}px`,
            top: `${LF.y}px`,
            "--coin-bx": `${FF.x}px`,
            "--coin-by": `${FF.y}px`,
            "--coin-dx": yF.x - LF.x + "px",
            "--coin-dy": yF.y - LF.y + "px",
            "--coin-delay": `${fy(UF,EF)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, AV.jsx)(pV.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, UF))
      }
      return (0, AV.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: VF
      })
    }

    function BZ(FF) {
      let {
        day: LF
      } = FF;
      const yF = gF[LF - 1];
      return (0, AV.jsxs)(AV.Fragment, {
        children: [(0, AV.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, AV.jsx)(pV.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, HV.f)(yF.dailyRewardCoins)]
        }), yF.dailyRewardItems.map((FF => (0, AV.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, AV.jsx)(pV.d, {
            itemName: FF.dailyRewardItemName,
            amount: 0
          }), "\xd7", FF.dailyRewardItemAmount]
        }, FF.dailyRewardItemName)))]
      })
    }

    function oZ(FF) {
      let {
        day: LF
      } = FF;
      const yF = tF(LF);
      return (0, AV.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: gF.map(((FF, EF) => {
          const VF = EF + 1;
          return (0, AV.jsxs)("li", {
            className: EV()("SkyblockDailyRewardTile", {
              Claimed: VF < LF && VF !== yF,
              Today: VF === LF,
              Tomorrow: VF === yF,
              Jackpot: VF === fF
            }),
            children: [(0, AV.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: VF
            }), (0, AV.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, AV.jsx)(pV.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, HV.f)(FF.dailyRewardCoins)]
            }), FF.dailyRewardItems.map((FF => (0, AV.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, AV.jsx)(pV.d, {
                itemName: FF.dailyRewardItemName,
                amount: 0
              }), "\xd7", FF.dailyRewardItemAmount]
            }, FF.dailyRewardItemName)))]
          }, VF)
        }))
      })
    }

    function sZ(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)(), EF = (0, qF.useRef)(null), VF = (0, qF.useRef)(null), [UF, ZF] = (0, qF.useState)(null);
      (0, qF.useLayoutEffect)((() => {
        var FF;
        const LF = null === (FF = EF.current) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
        if (LF) {
          var yF, UF;
          const FF = Array.from(null !== (yF = null === (UF = VF.current) || void 0 === UF ? void 0 : UF.children) && void 0 !== yF ? yF : [], (FF => KZ(FF.getBoundingClientRect())));
          ZF({
            origin: KZ(LF),
            target: WZ(),
            itemOrigins: FF,
            itemTarget: cZ()
          })
        }
      }), []);
      const pF = tF(LF.day),
        uF = function(FF, LF) {
          const [yF, EF] = (0, qF.useState)((() => (0, IL.b)() ? FF : 0));
          return (0, qF.useEffect)((() => {
            if ((0, IL.b)()) return;
            const yF = performance.now();
            let VF = 0;
            const UF = ZF => {
              const pF = Math.min(Math.max((ZF - yF) / LF, 0), 1);
              EF(Math.round(FF * (1 - (1 - pF) ** 3))), pF < 1 && (VF = requestAnimationFrame(UF))
            };
            return VF = requestAnimationFrame(UF), () => {
              cancelAnimationFrame(VF)
            }
          }), [FF, LF]), yF
        }(LF.coins, 450);
      return (0, AV.jsxs)("div", {
        className: EV()("SkyblockDailyReward", {
          Jackpot: LF.day === fF
        }),
        style: {
          "--daily-duration": `${LF.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, AV.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, AV.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, AV.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, AV.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: yF("skyblockGame:dailyRewardTitle")
            }), (0, AV.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: yF("skyblockGame:dailyRewardDay", {
                day: String(LF.day)
              })
            })]
          }), (0, AV.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: EF,
            children: [(0, AV.jsx)(pV.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, AV.jsxs)("span", {
              children: ["+", (0, HV.f)(uF)]
            })]
          }), LF.items.length > 0 && (0, AV.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: VF,
            children: LF.items.map((FF => (0, AV.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, AV.jsx)(pV.d, {
                itemName: FF.dailyRewardItemName,
                amount: 0
              }), "\xd7", FF.dailyRewardItemAmount]
            }, FF.dailyRewardItemName)))
          }), (0, AV.jsx)(oZ, {
            day: LF.day
          }), (0, AV.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [yF("skyblockGame:dailyRewardComeBack"), (0, AV.jsx)(BZ, {
              day: pF
            })]
          })]
        }), null !== UF && (0, AV.jsx)(zZ, {
          origin: UF.origin,
          target: UF.target,
          count: LF.flyingCoins
        }), null !== UF && UF.itemOrigins.length === LF.items.length && (0, AV.jsx)(mZ, {
          items: LF.items,
          origins: UF.itemOrigins,
          target: UF.itemTarget
        })]
      })
    }
    const SZ = (0, qF.memo)((function(FF) {
        let {
          controller: LF
        } = FF;
        const yF = (0, rV.g)(Ry, LF.getSnapshot());
        return yF ? (0, AV.jsx)(sZ, {
          view: yF
        }, yF.token) : null
      })),
      lZ = "Gold Coin";

    function OZ(FF) {
      return 650 + 220 * FF
    }

    function jZ(FF) {
      return {
        "--letter-delay": `${OZ(FF)}ms`,
        "--letter-land": `${OZ(FF)+300}ms`
      }
    }

    function YZ(FF) {
      let {
        letterCount: LF
      } = FF;
      return (0, AV.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, AV.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, AV.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, AV.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: LF
        }, ((FF, LF) => (0, AV.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: jZ(LF),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, LF)))]
      })
    }

    function xZ(FF) {
      var LF, yF, EF;
      let {
        letter: VF,
        index: UF
      } = FF;
      const {
        t: ZF
      } = (0, NV.H)(), pF = null !== (LF = null === (yF = VF.items[0]) || void 0 === yF ? void 0 : yF.itemName) && void 0 !== LF ? LF : lZ;
      return (0, AV.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: jZ(UF),
        children: [(0, AV.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, AV.jsx)(pV.d, {
            itemName: pF,
            amount: 0
          })
        }), (0, AV.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: ZF(VF.reasonKey, null !== (EF = VF.reasonParams) && void 0 !== EF ? EF : void 0)
        }), (0, AV.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [VF.coins > 0 && (0, AV.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, AV.jsx)(pV.d, {
              itemName: lZ,
              amount: 0
            }), "+", (0, HV.f)(VF.coins)]
          }), VF.items.map(((FF, LF) => (0, AV.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, AV.jsx)(pV.d, {
              itemName: FF.itemName,
              amount: 0
            }), FF.label, " \xd7", FF.amount]
          }, LF)))]
        })]
      })
    }

    function TZ(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)();
      return (0, AV.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${LF.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${OZ(LF.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, AV.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, AV.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, AV.jsx)(YZ, {
              letterCount: LF.letters.length
            }), (0, AV.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: yF("skyblockGame:mailboxTitle")
            })]
          }), (0, AV.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: LF.letters.map(((FF, LF) => (0, AV.jsx)(xZ, {
              letter: FF,
              index: LF
            }, LF)))
          }), LF.more > 0 && (0, AV.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: yF("skyblockGame:mailboxMore", {
              count: String(LF.more)
            })
          })]
        })
      })
    }
    const iZ = (0, qF.memo)((function(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(Xy, LF.getSnapshot());
      return yF ? (0, AV.jsx)(TZ, {
        view: yF
      }, yF.token) : null
    }));

    function dZ(FF) {
      let {
        controller: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)(), EF = (0, rV.g)(QE, LF.getSnapshot());
      if (null === EF) return null;
      const VF = EF.fullSet ? "empty" === EF.fuelState ? {
        text: yF("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: yF("skyblockGame:magmawardHudFullSet", {
          worn: String(EF.wornCount)
        }),
        tone: "partial"
      };
      return (0, AV.jsx)(UV.f, {
        placement: "statBars",
        children: (0, AV.jsxs)("div", {
          className: EV()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${EF.fuelState}`, {
            "SkyblockMagmawardHud-partial": !EF.fullSet,
            "SkyblockMagmawardHud-armed": EF.fullSet && "empty" !== EF.fuelState
          }),
          children: [null !== EF.flare && (0, AV.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${EF.flare}`
          }, `flare:${EF.flareToken}`), (0, AV.jsx)("div", {
            className: EV()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: EF.setLit
            }),
            children: EF.pieces.map(((FF, LF) => (0, AV.jsx)("div", {
              className: EV()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: FF.worn,
                SkyblockMagmawardPieceJustWorn: FF.justWorn
              }),
              children: (0, AV.jsx)(pV.d, {
                itemName: FF.itemName,
                amount: 0
              })
            }, `${LF}:${FF.wornToken}`)))
          }, `pieces:${EF.setLitToken}`), (0, AV.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, AV.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, AV.jsxs)("div", {
              className: EV()("SkyblockMagmawardFuelCounter", EF.pulse && `SkyblockMagmawardFuelCounter-${EF.pulse}`),
              children: [(0, AV.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, AV.jsx)(pV.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, AV.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: EF.fuel
              })]
            }, `counter:${EF.pulseToken}`), "burn" === EF.pulse && (0, AV.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${EF.pulseToken}`)]
          }), VF && (0, AV.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${VF.tone} SmallTextBold`,
            children: VF.text
          })]
        })
      })
    }

    function Fp(FF) {
      let {
        controller: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: EF
      } = (0, NV.H)(), VF = (0, rV.g)(wE, LF.getSnapshot());
      return null === VF ? null : (0, AV.jsx)(UV.f, {
        placement: "statBars",
        children: (0, AV.jsxs)("div", {
          className: EV()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: VF.inRange
          }),
          style: {
            "--glowtide-colour": VF.colour
          },
          "aria-label": yF("skyblockGame:glowtideChipLabel"),
          children: [(0, AV.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), VF.inRange ? (0, AV.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: yF("skyblockGame:glowtideChipInRange")
          }, `call:${VF.inRangeToken}`) : (0, AV.jsxs)(AV.Fragment, {
            children: [(0, AV.jsx)("div", {
              ref: LF.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, AV.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: yF("skyblockGame:waypointDistance", {
                distance: wF(VF.distance, EF.code)
              })
            })]
          })]
        })
      })
    }

    function Lp(FF) {
      let {
        controller: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)(), EF = (0, rV.g)(RE, LF.getSnapshot());
      return null === EF ? null : (0, AV.jsx)(UV.f, {
        placement: "statBars",
        children: (0, AV.jsxs)("div", {
          className: EV()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: EF.full
          }),
          "aria-label": yF("skyblockGame:glowMeterLabel", {
            fill: String(EF.fill),
            capacity: String(EF.capacity)
          }),
          children: [EF.burst && (0, AV.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${EF.burstToken}`), (0, AV.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, AV.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${EF.ratio})`
              }
            }), EF.gained && (0, AV.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${EF.gainToken}`), EF.full && Array.from({
              length: 5
            }, ((FF, LF) => (0, AV.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, LF)))]
          }), EF.full && EF.rares.map((FF => (0, AV.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, AV.jsx)(pV.d, {
              itemName: FF,
              amount: 0
            })
          }, FF))), EF.ready && (0, AV.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, AV.jsx)("span", {
              children: yF("skyblockGame:glowMeterReady")
            })
          }, `ready:${EF.fullToken}`)]
        })
      })
    }

    function yp(FF) {
      let {
        controller: LF
      } = FF;
      const {
        t: yF
      } = (0, NV.H)(), EF = (0, rV.g)(gE, LF.getSnapshot());
      if (null === EF) return null;
      const VF = "waiting" === EF.phase,
        UF = {
          animationDuration: `${EF.waitMs}ms`,
          animationDelay: -EF.elapsedMs + "ms"
        },
        ZF = VF ? void 0 : {
          animationDuration: `${EF.waitMs}ms`
        };
      return (0, AV.jsxs)("div", {
        className: VF ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [VF && (0, AV.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((FF, LF) => (0, AV.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, LF))), (0, AV.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: UF
          }), (0, AV.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, AV.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, AV.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: UF
            })]
          }), (0, AV.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, AV.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: ZF,
          children: yF(EF.line)
        }, EF.lineIndex)]
      }, EF.token)
    }

    function Ep(FF) {
      let {
        chart: LF,
        showHere: yF,
        className: EF
      } = FF;
      return (0, AV.jsx)("div", {
        className: EV()("SkyblockTideChartGrid", EF, null !== LF.pictureName && "Complete"),
        "aria-hidden": "true",
        children: LF.cells.map(((FF, EF) => {
          const VF = 0 !== (LF.pulseCells & 1 << EF),
            UF = LF.castCell === EF;
          return (0, AV.jsx)("span", {
            className: EV()("SkyblockTideChartCell", `Cell-${FF}`, VF && "Pulse", UF && "Cast", yF && LF.hereCell === EF && "Here")
          }, `${EF}:${VF?`p${LF.pulseToken}`:""}:${UF?`c${LF.castToken}`:""}`)
        }))
      })
    }

    function Vp(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(tE, LF.getSnapshot()),
        {
          t: EF
        } = (0, NV.H)(),
        VF = yF.chip;
      if (!yF.enabled || null === VF) return null;
      const UF = EF("skyblockGame:tideChartsChipLabel", {
        island: VF.islandName,
        lit: String(VF.lit),
        ink: String(VF.ink)
      });
      return (0, AV.jsx)(UV.f, {
        placement: "statBars",
        children: (0, AV.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: EV()("SkyblockTideChartsChip", yF.open && "Open", null !== VF.pictureName && "Complete"),
          "aria-label": UF,
          title: UF,
          onMouseDown: FF => {
            FF.preventDefault()
          },
          onClick: LF.toggle,
          children: [(0, AV.jsx)(Ep, {
            chart: VF,
            showHere: !1,
            className: "Mini"
          }), (0, AV.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [VF.lit, "/", VF.ink]
          })]
        })
      })
    }

    function Up(FF) {
      let {
        controller: LF
      } = FF;
      const yF = (0, rV.g)(tE, LF.getSnapshot()),
        {
          t: EF
        } = (0, NV.H)(),
        VF = RV(),
        UF = yF.card;
      return yF.enabled && null !== UF ? (0, AV.jsx)(MV.c, {
        show: yF.open,
        close: LF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, AV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: VF,
          onKeyDown: aV,
          children: [(0, AV.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, AV.jsxs)("div", {
              children: [(0, AV.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: EF("skyblockGame:tideChartsTitle")
              }), (0, AV.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: EF("skyblockGame:tideChartsIntro")
              })]
            }), (0, AV.jsx)(wV.h, {
              padIgnore: !0,
              ariaLabel: EF("skyblockGame:tideChartsClose"),
              onClick: LF.dismiss
            })]
          }), yF.tabs.length > 1 && (0, AV.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": EF("skyblockGame:tideChartsIslands"),
            children: yF.tabs.map((FF => (0, AV.jsx)("button", {
              type: "button",
              className: EV()("SkyblockTideChartsTab", FF.selected && "Selected"),
              "aria-pressed": FF.selected,
              onClick: () => {
                LF.EJ(FF.island)
              },
              children: FF.name
            }, FF.island)))
          }), (0, AV.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, AV.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": UF.gridLabel,
              children: (0, AV.jsx)(Ep, {
                chart: UF,
                showHere: !0,
                className: "Large"
              })
            }), (0, AV.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, AV.jsx)("h3", {
                children: UF.islandName
              }), (0, AV.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: UF.litText
              }), null === UF.pictureName ? (0, AV.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: EF("skyblockGame:tideChartsPictureHidden")
              }) : (0, AV.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: EF("skyblockGame:tideChartsPictureRevealed", {
                  picture: UF.pictureName
                })
              }, UF.pictureName), (0, AV.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, AV.jsxs)("li", {
                  children: [(0, AV.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), EF("skyblockGame:tideChartsLegendLit")]
                }), (0, AV.jsxs)("li", {
                  children: [(0, AV.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), EF("skyblockGame:tideChartsLegendClear")]
                }), null !== UF.hereCell && (0, AV.jsxs)("li", {
                  children: [(0, AV.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), EF("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, AV.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, AV.jsx)("span", {
                  children: yF.turnsText
                }), (0, AV.jsx)("span", {
                  children: yF.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var Zp = yF(1309);

    function pp(FF) {
      var LF;
      let {
        controller: yF
      } = FF;
      const {
        selectedLanguage: EF
      } = (0, NV.H)(), VF = EF.code;
      (0, qF.useEffect)((() => {
        yF.setTranslator(((FF, LF) => (0, NV.A)(VF, FF, LF)), VF, ((FF, LF) => (0, NV.u)(VF, FF, LF)))
      }), [yF, VF]);
      const UF = (0, rV.g)(NF, yF.map.getSnapshot()),
        ZF = null !== (0, Zp.p)();
      return (0, AV.jsxs)(AV.Fragment, {
        children: [(0, AV.jsx)(nZ, {
          controller: yF.quests,
          display: yF.navigation.display
        }), UF.enabled && !ZF && (0, AV.jsx)(nV, {
          controller: yF.navigation
        }), (0, AV.jsx)(CV, {
          controller: yF,
          minimap: UF.enabled && (null === (LF = UF.presentation) || void 0 === LF ? void 0 : LF.minimap) && (0, AV.jsx)(PV, {
            view: UF.presentation.minimap,
            navigation: yF.navigation,
            controller: yF.map
          }),
          children: (0, AV.jsx)(BV, {
            controller: yF.quests,
            surface: "hud"
          })
        }), (0, AV.jsx)(XZ, {
          controller: yF.navigation
        }), (0, AV.jsx)(DZ, {
          controller: yF.portalTransit
        }), (0, AV.jsx)(SZ, {
          controller: yF.dailyReward
        }), (0, AV.jsx)(iZ, {
          controller: yF.mailbox
        }), (0, AV.jsx)(dZ, {
          controller: yF.magmaward
        }), (0, AV.jsx)(Fp, {
          controller: yF.glowtide
        }), (0, AV.jsx)(SU, {
          controller: yF.passage
        }), (0, AV.jsx)(Vp, {
          controller: yF.tideCharts
        }), (0, AV.jsx)(Lp, {
          controller: yF.glowMeter
        }), (0, AV.jsx)(yZ, {
          controller: yF.reachLog
        }), (0, AV.jsx)(yp, {
          controller: yF.hushWait
        }), (0, AV.jsx)(iU, {
          controller: yF.lampLight
        }), (0, AV.jsx)(IV, {
          controller: yF.skills,
          surface: "hud"
        })]
      })
    }

    function Hp(FF) {
      let {
        controller: LF
      } = FF;
      return (0, AV.jsxs)(AV.Fragment, {
        children: [(0, AV.jsx)(kV, {
          controller: LF.map,
          navigation: LF.navigation
        }), (0, AV.jsx)(IV, {
          controller: LF.skills,
          surface: "menu"
        }), (0, AV.jsx)(BV, {
          controller: LF.quests,
          surface: "menu"
        }), (0, AV.jsx)(wU, {
          controller: LF.dungeons
        }), (0, AV.jsx)(qU, {
          controller: LF.collections
        }), (0, AV.jsx)(tU, {
          controller: LF.questGraph
        }), (0, AV.jsx)(IU, {
          controller: LF.forge
        }), (0, AV.jsx)(oU, {
          controller: LF.smuggler
        }), (0, AV.jsx)(FZ, {
          controller: LF.keepersChair,
          lampLight: LF.lampLight
        }), (0, AV.jsx)(RZ, {
          controller: LF.reachLog,
          regulars: LF.regulars,
          hiddenWaters: LF.hiddenWaters
        }), (0, AV.jsx)(ZZ, {
          controller: LF.regulars
        }), (0, AV.jsx)(OU, {
          controller: LF.passage
        }), (0, AV.jsx)(Up, {
          controller: LF.tideCharts
        }), (0, AV.jsx)(fZ, {
          controller: LF.dialogue
        }), (0, AV.jsx)(tZ, {
          controller: LF.autographs
        })]
      })
    }
    var Np = yF(13462);
    const rp = cy + Sy;

    function Ap(FF, LF) {
      const yF = [{
        sound: "rpgKnifeSlice1",
        beat: cy,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: cy,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: cy,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: cy,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: cy,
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
        EJ: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: rp + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        EJ: !0,
        beat: rp + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: rp + 60,
        lead: 180,
        volume: .5 + .06 * FF,
        rate: .82 + .07 * FF
      }];
      return FF >= 4 && yF.push({
        sound: "exp_levelup",
        beat: rp + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), LF && yF.push({
        sound: "trumpetFlare",
        beat: rp + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), yF.push({
        sound: "harp_pling",
        beat: my,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), yF
    }
    class Cp {
      constructor(FF) {
        this.deps = FF, this.pending = new Map, this.localHook = null
      }
      hookWaiting(FF, LF) {
        this.pending.delete(FF);
        const yF = this.deps.now();
        if (null === LF) {
          var EF;
          if ((null === (EF = this.localHook) || void 0 === EF ? void 0 : EF.hookId) === FF) {
            const FF = yF >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(FF)
          }
          return
        }
        const VF = yF + LF;
        this.settle(FF, VF) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(FF, {
          untilMs: yF + 1e3,
          biteAtMs: VF
        }))
      }
      getLocalHook() {
        var FF, LF;
        return null !== (FF = null === (LF = this.localHook) || void 0 === LF ? void 0 : LF.hookId) && void 0 !== FF ? FF : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const FF = this.deps.now();
        for (const [LF, {
            untilMs: yF,
            biteAtMs: EF
          }] of this.pending)(this.settle(LF, EF) || FF > yF) && this.pending.delete(LF)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(FF, LF) {
        const yF = this.deps.getLineOwner(FF);
        if (null === yF) return !1;
        if (!this.deps.isLocalPlayer(yF)) return !0;
        if (this.localHook = {
            hookId: FF,
            biteAtMs: LF
          }, !this.deps.isHushWaiting()) {
          const [LF, yF] = this.deps.getHookPosition(FF);
          this.deps.onCastLanded(LF, yF)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Jp = yF(3889);
    const Gp = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      ep = {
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
    class bp {
      constructor(FF) {
        this.deps = FF, this.tell = null
      }
      receiveTell(FF) {
        let {
          biteTellTier: LF
        } = FF;
        this.tell = {
          tier: LF,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(FF) {
        const LF = this.tell;
        if (this.tell = null, !FF) return;
        const yF = null !== LF && this.deps.now() - LF.atMs <= 3e3 ? LF.tier : 0;
        this.deps.vibrate(Gp[yF])
      }
      burstAtHook() {
        const FF = this.tell,
          LF = this.deps.getLocalHookPosition();
        null === FF || FF.burst || null === LF || (FF.burst = !0, this.deps.playParticles(function(FF, LF) {
          let [yF, EF, VF] = LF;
          const {
            count: UF,
            rise: ZF,
            colour: pF
          } = ep[FF], [uF, HF, NF] = pF;
          return {
            texture: "glint",
            pos1: [yF - .3, EF, VF - .3],
            pos2: [yF + .3, EF + .2, VF + .3],
            dir1: [-.6, ZF, -.6],
            dir2: [.6, 1.4 * ZF, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: UF,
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
              minColor: [uF, HF, NF, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [uF, HF, NF, 0],
              maxColor: [uF, HF, NF, 0]
            }],
            blendMode: Jp.c.Add,
            hideDist: 48
          }
        }(FF.tier, LF)))
      }
    }
    var vp = yF(1516),
      Qp = yF(2648),
      Mp = yF(36),
      wp = yF(65712),
      ap = yF(870);
    const Rp = ap.g.YC * ap.g.playerEyeToHeightRatio;
    class qp {
      constructor(FF) {
        this.host = FF, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Ir(FF) {
        this.lava = FF, this.nextUpdateAt = 0
      }
      Kr() {
        var FF;
        const LF = this.host.now();
        if (LF < this.nextUpdateAt) return;
        this.nextUpdateAt = LF + 250;
        const yF = this.host.playerPosition(),
          EF = yF && this.findNearest([yF[0], yF[1] + Rp, yF[2]]);
        if (!EF || EF.distance >= 40) return void this.stop();
        const VF = .5 * Math.min(1, (40 - EF.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(VF) : this.loop = this.host.play("lavaFlow", VF, EF.position, 40 + Rp, 9, !0), null === (FF = this.loop) || void 0 === FF || FF.setPosition(EF.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var FF;
        null === (FF = this.loop) || void 0 === FF || FF.stop(), this.loop = null
      }
      findNearest(FF) {
        let LF = -1,
          yF = 1 / 0;
        for (let EF = 0; EF < this.lava.length; EF += 3) {
          const VF = this.lava[EF] - FF[0],
            UF = this.lava[EF + 1] - FF[1],
            ZF = this.lava[EF + 2] - FF[2],
            pF = VF * VF + UF * UF + ZF * ZF;
          pF < yF && (yF = pF, LF = EF)
        }
        return LF < 0 ? null : {
          position: [this.lava[LF], this.lava[LF + 1], this.lava[LF + 2]],
          distance: Math.sqrt(yF)
        }
      }
    }
    var gp = yF(2781),
      fp = yF(65310);
    const tp = {
      "Grey Portal": "Gray"
    };
    for (const Kp of AF.tc) tp[`${Kp} Portal`] = Kp;
    const Xp = Object.keys(tp),
      kp = Object.fromEntries(Xp.map((FF => [FF, (0, AF.E)(AF.u[`${(0,AF.od)(tp[FF])}Team`])])));
    Object.fromEntries(Xp.map((FF => [FF, AF.u[`${(0,AF.od)(tp[FF])}UiText`]])));
    class Pp {
      constructor(FF, LF) {
        this.presentation = FF, this.portal = LF, this.unlocked = void 0
      }
      Ir(FF) {
        const LF = !1 === this.unlocked && FF;
        this.unlocked = FF, this.Kr();
        const {
          min: yF,
          max: EF,
          unlockedBlock: VF
        } = this.portal;
        if (LF && this.presentation.hasChunk(...yF)) {
          const [FF, LF, UF] = kp[VF];
          this.presentation.playParticles({
            pos1: [...yF],
            pos2: EF.map((FF => FF + 1)),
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
              minColor: [FF, LF, UF, 1],
              maxColor: [Math.min(255, FF + 55), Math.min(255, LF + 55), Math.min(255, UF + 90), 1]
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
      Kr() {
        var FF;
        const LF = this.unlocked ? this.portal.unlockedBlock : null !== (FF = this.portal.lockedBlock) && void 0 !== FF ? FF : "Light Gray Portal",
          {
            min: yF,
            max: EF
          } = this.portal;
        for (let VF = yF[0]; VF <= EF[0]; VF++)
          for (let FF = yF[1]; FF <= EF[1]; FF++)
            for (let UF = yF[2]; UF <= EF[2]; UF++) this.presentation.hasChunk(VF, FF, UF) && this.presentation.sG(VF, FF, UF) !== LF && this.presentation.eA(VF, FF, UF, LF)
      }
    }
    var np = yF(1325),
      Ip = yF(65766);
    yF(65754);
    const Dp = {
        farming_1: {
          raises: FF => "NPC" === FF.type && "chef" === FF.variation,
          rise: .4
        },
        fishing_1: {
          raises: FF => "Draugr Warper" === FF.type,
          rise: .4
        }
      },
      Wp = (FF, LF, yF, EF) => {
        let {
          localPlayerId: UF
        } = EF;
        const ZF = new LV({
          translate: (FF, LF) => (0, NV.A)(vp.f.get().getCurrentLanguageCode(), FF, LF),
          translateWithIcons: (FF, LF) => (0, NV.u)(vp.f.get().getCurrentLanguageCode(), FF, LF),
          setMenuOpen: FF => {
            FF ? (0, OF.C)() : (0, OF.k)()
          },
          dismissMenu: OF.m,
          publishSkills: FF => {
            jF.j.Hr(oL, FF, !0)
          },
          publishQuests: FF => {
            jF.j.Hr(OL, FF, !0)
          },
          publishQuestNotification: FF => {
            jF.j.Hr(jL, FF, !0)
          },
          publishDungeons: FF => {
            jF.j.Hr(TL, FF, !0)
          },
          publishCollections: FF => {
            jF.j.Hr(vy, FF, !0)
          },
          publishMap: FF => {
            jF.j.Hr(NF, FF, !0)
          },
          publishHud: FF => {
            jF.j.Hr(iE, FF, !0)
          },
          publishPortalTransit: FF => {
            jF.j.Hr(My, FF, !0)
          },
          isLoadingScreenUp: () => VV.b.get("loadingOverlayVisible"),
          publishDailyReward: FF => {
            jF.j.Hr(Ry, FF, !0)
          },
          publishMailbox: FF => {
            jF.j.Hr(Xy, FF, !0)
          },
          publishQuestGraph: FF => {
            jF.j.Hr(Py, FF, !0)
          },
          publishForge: FF => {
            jF.j.Hr(iy, FF, !0)
          },
          publishSmuggler: FF => {
            jF.j.Hr(LE, FF, !0)
          },
          publishKeepersChair: FF => {
            jF.j.Hr(HE, FF, !0)
          },
          publishReachLog: FF => {
            jF.j.Hr(rE, FF, !0)
          },
          publishLampLight: FF => {
            jF.j.Hr(bE, FF, !0)
          },
          publishMagmaward: FF => {
            jF.j.Hr(QE, FF, !0)
          },
          publishGlowtide: FF => {
            jF.j.Hr(wE, FF, !0)
          },
          publishGlowMeter: FF => {
            jF.j.Hr(RE, FF, !0)
          },
          publishHushWait: FF => {
            jF.j.Hr(gE, FF, !0)
          },
          publishPassage: FF => {
            jF.j.Hr(VE, FF, !0)
          },
          publishTideCharts: FF => {
            jF.j.Hr(tE, FF, !0)
          },
          publishRegulars: FF => {
            jF.j.Hr(KE, FF, !0)
          },
          publishHiddenWaters: FF => {
            jF.j.Hr(BE, FF, !0)
          },
          publishDialogue: FF => {
            jF.j.Hr(sE, FF, !0)
          },
          publishAutographs: FF => {
            jF.j.Hr(YE, FF, !0)
          },
          onDailyRewardStarted: FF => {
            PF.playSound(UF, FF.day === fF ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (FF, LF) => {
            PF.playSound(UF, "exp_collect", .35, 1 + .6 * FF / (LF - 1)), jF.j.Hr(qy, FF === LF - 1)
          },
          onDailyRewardItemLanded: FF => {
            PF.playSound(UF, "pickUp", .6, 1 + .15 * FF)
          },
          onMailboxStarted: () => {
            PF.playSound(UF, "rpgMetalClick", .6, 1), PF.playSound(UF, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            PF.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: Mp.j,
          requestTracking: FF => {
            PF.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: FF
            })
          },
          requestDungeonEnter: (FF, LF) => {
            PF.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: FF,
              dungeonEnterDifficulty: LF
            })
          },
          requestQuestJump: FF => {
            PF.sendMessageToServer(IF, {
              devQuestsAction: "jump",
              devQuestsQuestId: FF
            })
          },
          requestQuestArrive: (FF, LF) => {
            PF.sendMessageToServer(IF, {
              devQuestsAction: "arrive",
              devQuestsQuestId: FF,
              devQuestsCompletes: LF
            })
          },
          requestForge: FF => {
            let {
              blade: LF,
              guard: yF,
              handle: EF
            } = FF;
            PF.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: LF,
              forgeGuard: yF,
              forgeHandle: EF
            })
          },
          requestDialogue: () => {
            PF.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (FF, LF) => {
            PF.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: FF,
              smugglerSlot: LF
            })
          },
          requestKeepersChairAim: FF => {
            PF.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: FF
            })
          },
          requestReachLogOpen: () => {
            PF.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: FF => {
            PF.sendMessageToServer("skyblockLampLightCommand", FF)
          },
          requestTravel: FF => {
            PF.sendMessageToServer("skyblockMapTravel", FF)
          }
        });
        let pF, uF, HF, rF, CF, JF, QF, MF, wF, aF, gF, tF, kF, PF, nF = null;
        const DF = Dp[null !== yF && void 0 !== yF ? yF : ""],
          mF = (FF, LF) => {
            null !== DF && void 0 !== DF && DF.raises(LF) && PF.setNametagOffset(FF, DF.rise)
          },
          BF = new bp({
            getLocalHookPosition: () => {
              const FF = oF.getLocalHook();
              return null !== FF && PF.checkValid(FF) ? PF.YM(FF) : null
            },
            playParticles: FF => {
              PF.playParticleEffect(FF)
            },
            vibrate: FF => {
              YF.g.play("fishBite", FF)
            },
            now: () => performance.now()
          }),
          oF = new Cp({
            getLineOwner: FF => PF.checkValid(FF) ? PF.getLineOwner(FF) : null,
            isLocalPlayer: FF => PF.isLocalPlayer(FF),
            getHookPosition: FF => {
              const [LF, , yF] = PF.YM(FF);
              return [LF, yF]
            },
            isHushWaiting: () => {
              var FF;
              return "waiting" === (null === (FF = ZF.hushWait.getSnapshot()) || void 0 === FF ? void 0 : FF.phase)
            },
            onCastLanded: (FF, LF) => {
              ZF.tideCharts.castLanded(FF, LF)
            },
            onLocalHookSettled: () => {
              BF.onLocalHookSettled()
            },
            onLocalWaitEnded: FF => {
              BF.onLocalWaitEnded(FF)
            },
            now: () => performance.now()
          }),
          xF = new qp({
            now: () => performance.now(),
            playerPosition: () => PF.checkValid(UF) ? PF.YM(UF) : null,
            play: (FF, LF, yF, EF, VF, ZF) => PF.playSound(UF, FF, LF, 1, {
              WF: yF,
              maxHearDist: EF,
              refDistance: VF
            }, ZF)
          }),
          TF = new Map;
        let iF;
        return {
          plugins: {
            lavaParticles: (0, lF.e)(UF, (() => !xF.listsLava))
          },
          onCreate: FF => {
            PF = FF, nF = new fp.SkyblockEntityFacing(FF, DF ? mF : null), ZF.portalTransit.resumeArrival(null !== yF && void 0 !== yF ? yF : null), (null !== yF && void 0 !== yF ? yF : VF) === VF && (iF = jF.j.subscribe("appManagerUpdated|menuStack", (FF => {
              const LF = (0, np.M)(FF);
              "inventory" === (null === LF || void 0 === LF ? void 0 : LF.menu) && "Workbench" === LF.opt && "cross_to_hub" === ZF.quests.getTrackedQuestId() && PF.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [EF, VF] of Object.entries(null !== (LF = WF[null !== yF && void 0 !== yF ? yF : ""]) && void 0 !== LF ? LF : {})) {
              var LF;
              TF.set(EF, new Pp({
                hasChunk: (LF, yF, EF) => FF.isBlockInLoadedChunk(LF, yF, EF),
                sG: (LF, yF, EF) => FF.blockIdToBlockName(FF.getBlockId(LF, yF, EF)),
                eA: (LF, yF, EF, VF) => {
                  FF.eA(LF, yF, EF, VF)
                },
                playParticles: LF => {
                  FF.playParticleEffect(LF)
                }
              }, VF))
            }
            kF = (0, gp.g)((FF => (0, fL.f)(FF) ? (0, fL.c)(FF) : null)), ZF.resolveItemName = (LF, yF) => {
              const EF = FF.getItemStat(UF, LF, "displayName");
              return EF && "object" === typeof EF && "translationKey" in EF ? yF(EF.translationKey, (0, NV.r)(EF.params, Qp.d.shown)) : "string" === typeof EF ? yF(EF) : LF
            }, ZF.quests.notifications.onShown = FF => {
              "quest" === FF ? PF.playSound(UF, "magicAccent1", 1, 1) : "skillLevel" === FF ? PF.playSound(UF, "magicAccent1", 1, .6) : "landmark" === FF ? PF.playSound(UF, "trumpetFlare", 1, .6) : "npcNote" === FF ? PF.playSound(UF, "magicAccent2", .8, 1.1) : "started" === FF ? PF.playSound(UF, (0, Np.e)("bigDrumSwish"), 1, 1) : PF.playSound(UF, (0, Np.e)("rpgHandleSmallLeather"), 1, 1)
            }, ZF.forge.onPartSelected = () => {
              PF.playSound(UF, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, ZF.forge.onOpened = () => {
              ! function(FF) {
                FF.preloadSounds(Ap(4, !0).map((FF => FF.sound)))
              }(FF)
            }, ZF.forge.onForgeStarted = (LF, yF, EF) => function(FF, LF, yF, EF, VF) {
              const UF = [],
                ZF = [],
                pF = yF => {
                  const EF = FF.playSound(LF, yF.EJ ? (0, Np.e)(yF.sound) : yF.sound, yF.volume, yF.rate);
                  EF && (ZF.push(EF), void 0 !== yF.cutAfter && UF.push(setTimeout((() => {
                    EF.fade(EF.getVolume(), 0, 300)
                  }), yF.cutAfter)))
                };
              for (const uF of Ap(yF, EF)) VF ? UF.push(setTimeout((() => {
                pF(uF)
              }), Math.max(0, uF.beat - uF.lead / uF.rate))) : uF.beat !== cy && "magicAccent2" !== uF.sound && "trumpetFlare" !== uF.sound || pF(uF);
              return () => {
                for (const FF of UF) clearTimeout(FF);
                for (const FF of ZF) FF.fade(FF.getVolume(), 0, 120)
              }
            }(FF, UF, LF, yF, EF), ZF.smuggler.onBought = () => {
              (0, wp.b)(PF, UF)
            }, ZF.compass.register(new GF(ZF.map, !0)), ZF.compass.register(new GF(ZF.map, !1)), ZF.compass.register(new bF(ZF.map)), ZF.compass.register(new vF((() => ZF.quests.getSnapshot().compassTarget)));
            for (const yF of ["enemy", "npc"]) ZF.compass.register(new eF(ZF.map, yF, (LF => FF.checkValid(LF) ? FF.YM(LF) : void 0), (LF => FF.isAlive(LF))))
          },
          onAfterRender: (FF, LF) => {
            const yF = PF.checkValid(UF) ? PF.YM(UF) : null;
            ZF.navigation.afterRender(yF, performance.now(), LF), ZF.glowtide.afterRender(yF, LF.cameraHeading), ZF.tideCharts.afterRender(yF), oF.afterRender()
          },
          onClose: () => {
            var FF, LF, yF, EF, VF, UF, NF, AF, JF, GF, eF, bF, vF, RF, qF;
            iF && jF.j.unsubscribe(iF), null === (FF = kF) || void 0 === FF || FF(), xF.dispose(), null === (LF = nF) || void 0 === LF || LF.dispose(), oF.dispose(), ZF.dispose(), null === (yF = pF) || void 0 === yF || yF(), null === (EF = uF) || void 0 === EF || EF(), null === (VF = HF) || void 0 === VF || VF(), null === (UF = rF) || void 0 === UF || UF(), null === (NF = CF) || void 0 === NF || NF(), null === (AF = QF) || void 0 === AF || AF(), null === (JF = undefined) || void 0 === JF || JF(), null === (GF = MF) || void 0 === GF || GF(), null === (eF = wF) || void 0 === eF || eF(), null === (bF = aF) || void 0 === bF || bF(), null === (vF = gF) || void 0 === vF || vF(), null === (RF = undefined) || void 0 === RF || RF(), null === (qF = tF) || void 0 === qF || qF()
          },
          onPlayerChangeBlock: (FF, LF, EF, VF, pF, uF) => {
            if (FF === UF && "Air" === uF) {
              const FF = PF.getClientOption(UF, "creative");
              ZF.skills.predictBlock([LF, EF, VF], pF, FF);
              const uF = function(FF, LF) {
                  if ("hub" === LF || "farming_1" === LF || "mining_1" === LF) return !hF.has(FF) || "hub" !== LF && "mining_1" !== LF ? Object.hasOwn(cF, FF) ? cF[FF] : void 0 : KF
                }(pF, yF),
                HF = ("hub" === yF || "mining_1" === yF) && (AF.Rc.some((FF => FF === pF)) || Object.hasOwn(zF, pF) || "mining_1" === yF && "Block of Coal" === pF);
              FF || void 0 === uF && !HF || PF.eA(LF, EF, VF, null !== uF && void 0 !== uF ? uF : KF)
            }
          },
          onPlayerAttackEntity: (FF, LF) => {
            if (FF !== UF || "Player" !== PF.getEntityType(LF)) return;
            const [yF, EF, VF] = PF.YM(LF);
            PF.burstParticlePreset("critical", [yF, EF + 1, VF], 10)
          },
          onChangeBlockFail: FF => {
            for (const {
                iF: LF
              }
              of FF) ZF.skills.rejectBlock(LF)
          },
          onReceivedMessageFromServer: (FF, LF) => {
            if ("skyblockGatedPortal" === FF) {
              var yF;
              const [FF, EF] = LF;
              return void(null === (yF = TF.get(FF)) || void 0 === yF || yF.Ir(EF))
            }
            if ("skyblockDailyReward" === FF) return void ZF.dailyReward.Ir(LF);
            if ("skyblockMailbox" === FF) return void ZF.mailbox.Ir(LF);
            if ("skyblockPortalTransit" === FF) return void ZF.portalTransit.Ir(LF);
            if ("skyblockLava" === FF) return void xF.Ir(LF);
            if ("skyblockForge" === FF) return void ZF.forge.Ir(LF);
            if ("skyblockMagmaward" === FF) return void ZF.magmaward.Ir(LF);
            if ("skyblockGlowtide" === FF) return void ZF.glowtide.Ir(LF);
            if ("skyblockGlowMeter" === FF) return void ZF.glowMeter.Ir(LF);
            if ("skyblockHushWait" === FF) return void ZF.hushWait.Ir(LF);
            if ("skyblockPassage" === FF) {
              const FF = LF;
              return ZF.passage.Ir(FF), ZF.reachLog.receivePassagePhase(FF.passagePhase), aF ??= (0, RF.q)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: ZF.passage.show
              }), void ZF.keepersChair.receivePassage({
                keepersChairPassagePhase: FF.passagePhase,
                keepersChairPassageNextPhase: FF.passageNextPhase,
                keepersChairPassageTurnsInMs: FF.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === FF) {
              const FF = LF;
              return ZF.tideCharts.Ir(FF), void(FF.tideCharts.length > 0 && (gF ??= (0, RF.q)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: ZF.tideCharts.show
              })))
            }
            if (FF === sF.w) {
              var EF;
              const {
                hookId: FF,
                waiting: yF
              } = LF;
              return void oF.hookWaiting(FF, null !== (EF = null === yF || void 0 === yF ? void 0 : yF.remainingMs) && void 0 !== EF ? EF : null)
            }
            if ("skyblockBiteTell" === FF) return void BF.receiveTell(LF);
            if ("skyblockSmuggler" === FF) return void ZF.smuggler.Ir(LF);
            if ("skyblockKeepersChair" === FF) return ZF.keepersChair.Ir(LF), void ZF.lampLight.setAtChair(ZF.keepersChair.isAtChair());
            if ("skyblockLampLight" === FF) {
              const FF = LF;
              var VF;
              if (ZF.lampLight.Ir(FF), FF.lampLightReleasing) wF ??= (0, RF.q)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  ZF.lampLight.setRelease(!1)
                }
              });
              else null === (VF = wF) || void 0 === VF || VF(), wF = void 0;
              return
            }
            if ("skyblockRegulars" === FF) return void ZF.regulars.Ir(LF);
            if ("skyblockHiddenWaters" === FF) return void ZF.hiddenWaters.Ir(LF);
            if ("skyblockReachLog" === FF) return ZF.reachLog.Ir(LF), void(MF ??= (0, RF.q)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: CE
              },
              onClick: ZF.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === FF) {
              for (const [FF, yF, EF, VF] of LF) PF.eA(FF, yF, EF, VF);
              return
            }
            if ("skyblockHud" === FF) ZF.receiveHud(LF);
            else if ("skyblockMap" === FF) ZF.map.Ir(LF);
            else if (FF === SF.f) ZF.skills.Ir(LF);
            else if (FF === XF && "dialogue" === LF.kind) ZF.dialogue.Ir(LF);
            else if (FF === XF) ZF.quests.Ir(LF);
            else if ("skyblockDungeons" === FF) ZF.dungeons.Ir(LF);
            else if ("sbCollections" === FF) ZF.collections.Ir(LF);
            else if ("skyblockQuestGraph" === FF) ZF.questGraph.Ir(LF);
            else {
              if ("skyblockAutographs" !== FF) return;
              ZF.autographs.Ir(LF)
            }
            if (!uF && ZF.map.getSnapshot().enabled) {
              const FF = (0, RF.q)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: ZF.map.show
                }),
                LF = (0, OF.H)(ZF.map.show);
              uF = () => {
                FF(), LF()
              }
            }!HF && ZF.skills.getSnapshot().enabled && (HF = (0, RF.q)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: ZF.skills.show
            })), !QF && ZF.collections.getSnapshot().enabled && (QF = (0, RF.q)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: ZF.collections.show
            })), !rF && ZF.quests.getSnapshot().enabled && (rF = (0, RF.q)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: ZF.quests.show
            })), !tF && ZF.autographs.getSnapshot().enabled && (tF = (0, RF.q)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: ZF.autographs.show
            }));
            const UF = ZF.dungeons.getSnapshot().enabled;
            var NF;
            (HF || rF || UF) && JF !== UF && (JF = UF, null === (NF = CF) || void 0 === NF || NF(), CF = (0, RF.q)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Ip
              },
              disabled: !UF,
              panel: !0,
              onClick: ZF.dungeons.show
            }));
            pF || (pF = (0, OF.N)((0, qF.createElement)(pp, {
              controller: ZF
            }), {
              content: (0, qF.createElement)(Hp, {
                controller: ZF
              }),
              onClose: ZF.close
            }))
          },
          Kr: () => {
            var FF;
            for (const LF of TF.values()) LF.Kr();
            xF.Kr(), null === (FF = nF) || void 0 === FF || FF.Kr(), ZF.skills.Kr(), ZF.quests.Kr(), ZF.dailyReward.Kr(), ZF.mailbox.Kr(), ZF.map.Kr()
          }
        }
      }
  },
  65926: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      f: () => VF
    });
    var EF = yF(439);
    const VF = (0, EF.sb)([0, 0, -1]),
      UF = [{
        name: "S",
        bearing: (0, EF.sb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, EF.sb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: VF
      }, {
        name: "W",
        bearing: (0, EF.sb)([1, 0, 0])
      }]
  },
  65486: (FF, LF, yF) => {
    function EF(FF, LF, yF) {
      const EF = new Set,
        VF = new ResizeObserver(yF),
        UF = () => {
          const LF = new Set(document.querySelectorAll(FF));
          let UF = !1;
          for (const FF of EF) LF.has(FF) || (VF.unobserve(FF), EF.delete(FF), UF = !0);
          for (const FF of LF) EF.has(FF) || (VF.observe(FF), ZF.observe(FF, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), EF.add(FF));
          UF && yF()
        },
        ZF = new MutationObserver((LF => {
          LF.some((FF => "attributes" === FF.type)) && yF(), LF.some((LF => function(FF, LF, yF) {
            if ("childList" !== FF.type) return !1;
            for (const EF of FF.addedNodes)
              if (EF instanceof Element && (EF.matches(LF) || EF.querySelector(LF))) return !0;
            for (const EF of FF.removedNodes)
              if (EF instanceof Element)
                for (const FF of yF)
                  if (EF.contains(FF)) return !0;
            return !1
          }(LF, FF, EF))) && UF()
        }));
      ZF.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const pF of LF) VF.observe(pF);
      return window.addEventListener("resize", yF), UF(), yF(), () => {
        VF.disconnect(), ZF.disconnect(), window.removeEventListener("resize", yF)
      }
    }
    yF.d(LF, {
      e: () => EF
    })
  },
  65930: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      g: () => UF
    });
    var EF = yF(65926);

    function VF(FF, LF, yF) {
      return [100 * (yF.mapMaxX - FF) / (yF.mapMaxX - yF.mapMinX), 100 * (LF - yF.mapMinZ) / (yF.mapMaxZ - yF.mapMinZ)]
    }

    function UF(FF, LF, yF, UF) {
      const [ZF, pF] = VF(FF, LF, UF), uF = EF.f - yF;
      return {
        rotation: uF,
        transform: `rotate(${uF}rad) translate(-${ZF}%, -${pF}%)`
      }
    }
  },
  12980: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => uF
    });
    var EF = yF(15),
      VF = yF(1765),
      UF = yF(104);
    const ZF = {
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

    function pF() {
      return (0, UF.isMobile)() && "function" === typeof navigator.vibrate
    }
    const uF = new class {
      constructor(FF) {
        this.deps = FF, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(FF, LF) {
        var yF;
        if (!this.deps.enabled()) return;
        const EF = ZF[FF],
          VF = null !== LF && void 0 !== LF ? LF : EF.pattern;
        if (null === VF) return void console.warn("No vibration pattern for", FF);
        const UF = this.deps.now();
        UF - this.lastAnyAt < 40 && EF.priority < this.playingPriority || UF - (null !== (yF = this.lastAt.get(FF)) && void 0 !== yF ? yF : -1 / 0) < EF.minGapMs || UF < this.playingUntil && EF.priority < this.playingPriority || (this.lastAt.set(FF, UF), this.lastAnyAt = UF, this.playingUntil = UF + VF.reduce(((FF, LF) => FF + LF), 0), this.playingPriority = EF.priority, this.deps.vibrate(VF))
      }
    }({
      vibrate: FF => {
        navigator.vibrate([...FF])
      },
      now: () => performance.now(),
      enabled: () => pF() && EF.b.get("isTouchScreen") && EF.b.get("clientEscMenuOptions").vibration && !(0, VF.f)()
    })
  },
  65492: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => JF
    });
    var EF = yF(870),
      VF = yF(54216);
    const UF = 1.2,
      ZF = {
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
        Sp: .5,
        xyF: !1
      },
      pF = {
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
        Sp: .5,
        xyF: !1
      },
      uF = {
        physicsBodyDimensions: {
          width: EF.g.jC,
          height: EF.g.YC
        },
        hitBoxDimensions: {
          width: EF.g.jC + .4,
          height: EF.g.YC + .6
        },
        eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
        rideHeight: EF.g.YC - .3,
        Sp: .5,
        xyF: !1
      },
      HF = {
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
        Sp: .5,
        xyF: !1
      },
      NF = {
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
        Sp: .5,
        xyF: !1
      },
      rF = {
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
        Sp: .5,
        xyF: !1
      },
      AF = {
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
        Sp: .5,
        xyF: !1
      },
      CF = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: EF.g.jC,
            height: EF.g.YC
          },
          hitBoxDimensions: {
            width: EF.g.jC + .4,
            height: EF.g.YC + .6
          },
          eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
          rideHeight: EF.g.YC - .1,
          Sp: VF.d.Sp,
          xyF: !0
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        Camel: {
          modelScale: UF,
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        "Cave Golem": ZF,
        "Draugr Zombie": {
          ...uF,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": uF,
        "Frost Golem": ZF,
        "Frost Zombie": {
          ...uF,
          defaultPose: "zombie"
        },
        "Frost Skeleton": uF,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: EF.g.jC,
            height: EF.g.YC
          },
          hitBoxDimensions: {
            width: EF.g.jC + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Sp: .5,
          xyF: !1
        },
        Wolf: HF,
        Bear: NF,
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
          Sp: .5,
          xyF: !1
        },
        Stag: rF,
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
          Sp: .5,
          xyF: !1
        },
        Gorilla: AF,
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
          Sp: .5,
          xyF: !1
        },
        "Draugr Huntress": uF,
        "Magma Golem": ZF,
        "Spirit Golem": ZF,
        "Spirit Wolf": HF,
        "Spirit Bear": NF,
        "Spirit Stag": rF,
        "Spirit Gorilla": AF,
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: EF.g.jC,
            height: EF.g.YC
          },
          hitBoxDimensions: {
            width: EF.g.jC + .4,
            height: EF.g.YC + .6
          },
          eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
          rideHeight: EF.g.YC - .1,
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: EF.g.jC,
            height: EF.g.YC
          },
          hitBoxDimensions: {
            width: EF.g.jC + .4,
            height: EF.g.YC + .6
          },
          eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
          rideHeight: EF.g.YC - .1,
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        Zombie: {
          ...uF,
          defaultPose: "zombie"
        },
        Skeleton: uF,
        Mummy: {
          ...uF,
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        "Iron Guardian": pF,
        "Gold Guardian": pF,
        "Diamond Guardian": pF,
        "Moonstone Guardian": pF,
        "Iron Goofy Golem": pF,
        "Gold Goofy Golem": pF,
        "Diamond Goofy Golem": pF,
        "Moonstone Goofy Golem": pF,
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
          Sp: .5,
          xyF: !1
        }
      };

    function JF(FF) {
      return CF[FF]
    }
  },
  9838: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = {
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
  13290: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      f: () => EF
    });
    const EF = "skyblockSkills",
      VF = "skills_test_gym"
  },
  65953: (FF, LF, yF) => {
    var EF = {
      "./combat_1.png": 65958,
      "./dungeon_crumbling_crypt.png": 65967,
      "./dungeon_frozen_hollow.png": 65969,
      "./dungeon_wildwood_grove.png": 65975,
      "./dungeons.png": 65981,
      "./farming_1.png": 65984,
      "./fishing_1.png": 65992,
      "./hub.png": 66e3,
      "./island.png": 66004,
      "./mining_1.png": 66008,
      "./mining_1_bridge.png": 66010,
      "./mining_1_gallery.png": 66018,
      "./mining_1_hollow.png": 66027,
      "./mining_1_village.png": 66031
    };

    function VF(FF) {
      var LF = UF(FF);
      return yF(LF)
    }

    function UF(FF) {
      if (!yF.o(EF, FF)) {
        var LF = new Error("Cannot find module '" + FF + "'");
        throw LF.code = "MODULE_NOT_FOUND", LF
      }
      return EF[FF]
    }
    VF.keys = function() {
      return Object.keys(EF)
    }, VF.resolve = UF, FF.exports = VF, VF.id = 65953
  },
  65958: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  65967: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  65969: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  65975: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  65981: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  65984: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  65992: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66e3: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66004: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66008: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66010: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66018: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66027: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66031: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);