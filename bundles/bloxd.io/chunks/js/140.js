export const id = 140;
export const ids = [140];
export const modules = {
  7869: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => rF,
      B: () => AF,
      e: () => vF,
      g: () => JF,
      k: () => GF,
      o: () => NF,
      r: () => bF,
      u: () => CF,
      x: () => eF
    });
    var EF = yF(70),
      VF = yF(7875),
      UF = yF(1984),
      ZF = yF(4756),
      pF = yF(1374);
    const uF = {
        kind: "loading"
      },
      HF = "own";
    const NF = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      load(FF, LF, yF) {
        FF !== this.userContext && (this.userContext = FF, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const EF = this.states.get(LF);
        if (this.fetching.has(LF) || "loaded" === (null === EF || void 0 === EF ? void 0 : EF.kind) && !yF) return;
        this.fetching.add(LF), "loaded" !== (null === EF || void 0 === EF ? void 0 : EF.kind) && this.set(LF, uF);
        const VF = LF === HF ? {} : {
            dbId: LF
          },
          ZF = this.generations.get(LF),
          pF = yF => {
            var EF;
            FF === this.userContext && (this.fetching.delete(LF), ZF === this.generations.get(LF) && ("loaded" !== yF.kind && "loaded" === (null === (EF = this.states.get(LF)) || void 0 === EF ? void 0 : EF.kind) || this.set(LF, yF)))
          };
        UF.b.makeSocialApiRequest("/social/creator-monetisation/status", FF, VF, {
          retries: 2
        }).then((FF => {
          pF("ok" === FF.outcome ? {
            kind: "loaded",
            status: FF.status
          } : {
            kind: "error"
          })
        })).catch((FF => {
          console.error("Failed to load creator monetisation status", FF), pF({
            kind: "error"
          })
        }))
      }
      answered(FF, LF) {
        FF === this.userContext && (this.setAnswer(LF.dbId, LF), this.setAnswer(HF, LF))
      }
      setAnswer(FF, LF) {
        var yF;
        this.generations.set(FF, (null !== (yF = this.generations.get(FF)) && void 0 !== yF ? yF : 0) + 1), this.set(FF, {
          kind: "loaded",
          status: LF
        })
      }
      set(FF, LF) {
        this.states = new Map(this.states).set(FF, LF);
        for (const yF of this.listeners) yF()
      }
    };

    function rF(FF) {
      var LF;
      let {
        refresh: yF = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: VF,
        isUserContextUpdating: UF
      } = (0, pF.e)(), rF = null !== FF && void 0 !== FF ? FF : HF, AF = (0, ZF.e)(NF);
      return (0, EF.useEffect)((() => {
        UF || NF.load(VF, rF, yF)
      }), [VF, UF, rF, yF]), null !== (LF = AF.get(rF)) && void 0 !== LF ? LF : uF
    }

    function AF(FF, LF) {
      const yF = rF();
      return LF || !FF ? LF : "loaded" === yF.kind ? null !== yF.status.tab : null
    }
    const CF = VF.d ? {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    } : {
      icon: "sparkle",
      labelKey: "creatorMonetise:enableButton",
      lineKey: "creatorMonetise:enableLine"
    };
    const JF = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(FF) {
          const LF = {
            userContext: FF,
            response: this.fetch(FF)
          };
          this.prefetched = LF;
          const yF = () => {
            this.prefetched === LF && (this.prefetched = null)
          };
          return LF.response.then((FF => {
            "ok" !== FF.outcome && yF()
          }), yF), yF
        }
        load(FF) {
          const LF = this.prefetched;
          return this.prefetched = null, (null === LF || void 0 === LF ? void 0 : LF.userContext) === FF ? LF.response : this.fetch(FF)
        }
        fetch(FF) {
          const LF = UF.b.makeSocialApiRequest("/social/creator-monetisation/agreement", FF, {}, {
            retries: 2
          });
          return LF.catch((FF => {
            console.error("Failed to load the creator agreement", FF)
          })), LF
        }
      },
      GF = ["accountLogin", "creatorRank"];

    function eF(FF, LF) {
      const {
        userContext: yF
      } = (0, pF.e)(), UF = null !== FF.agreement ? 0 : GF.filter((LF => !FF.requirements[LF])).length, ZF = LF && 0 === UF;
      return (0, EF.useEffect)((() => {
        if (ZF && VF.d) return JF.prefetch(yF)
      }), [ZF, yF]), {
        unmetCount: UF,
        canAccept: ZF
      }
    }

    function bF(FF, LF) {
      var yF;
      return FF("creatorMonetise:creatorTitle", {
        name: null !== (yF = LF.name) && void 0 !== yF ? yF : LF.dbId
      })
    }
    async function vF(FF, LF) {
      return await UF.b.makeSocialApiRequest("/social/creator-monetisation/accept", FF, {
        agreementVersion: LF
      }, {
        retries: 1
      })
    }
  },
  7860: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => qF
    });
    var EF = yF(2014),
      VF = yF(70),
      UF = yF(1469),
      ZF = yF(1374),
      pF = yF(1368),
      uF = yF(2888),
      HF = yF(2001),
      NF = yF(1945),
      rF = yF(1364),
      AF = yF(1309),
      CF = yF(1936),
      JF = yF(5365),
      GF = yF(2038),
      eF = yF(1824),
      bF = yF(1343);

    function vF(FF) {
      let {
        tab: LF,
        icon: yF,
        active: EF,
        rainbow: VF = !1,
        className: UF,
        children: ZF
      } = FF;
      const pF = (0, HF.useNavigatePreserveSearch)(),
        uF = VF ? CF.G : CF.R;
      return (0, bF.jsxs)(uF, {
        className: UF,
        active: EF,
        href: GF.r[LF],
        onClick: () => {
          pF(GF.r[LF])
        },
        children: [(0, bF.jsx)(eF.b, {
          name: yF
        }), ZF]
      })
    }
    var QF = yF(1302),
      MF = yF.n(QF),
      wF = yF(7869);

    function aF(FF) {
      var LF;
      let {
        active: yF,
        isPortrait: EF
      } = FF;
      const {
        t: VF
      } = (0, UF.H)(), ZF = (0, wF.A)(), pF = "loaded" === ZF.kind ? ZF.status : null, uF = null !== (LF = null === pF || void 0 === pF ? void 0 : pF.tab) && void 0 !== LF ? LF : null;
      if (null === uF && !0 !== (null === pF || void 0 === pF ? void 0 : pF.viewerIsDeveloper)) return null;
      const HF = "monetiseOnboarding" === uF;
      return (0, bF.jsxs)(vF, {
        tab: "monetise",
        icon: "sparkle",
        active: yF,
        rainbow: HF,
        className: MF()({
          StudioMonetiseTab: HF
        }),
        children: [HF && (0, bF.jsx)("span", {
          className: MF()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !yF
          }),
          children: VF("creatorMonetise:tab")
        }), !HF && !EF && VF("creatorMonetise:tab")]
      })
    }
    const RF = [{
      id: "myGames",
      icon: "joystick",
      title: "studio:myGames"
    }, {
      id: "leaderboard",
      icon: "trophy",
      title: "studio:leaderboard"
    }, {
      id: "docs",
      icon: "file-lines",
      title: "general:docs"
    }];

    function qF() {
      const {
        t: FF
      } = (0, UF.H)(), LF = (0, HF.useNavigatePreserveSearch)(), yF = (0, EF.l)(), {
        isUserContextUpdating: eF
      } = (0, ZF.e)(), QF = (0, uF.d)("studio"), MF = (0, pF.w)(), wF = (qF = yF.pathname).startsWith(GF.q) ? null : qF.startsWith(GF.r.docs) ? "docs" : qF.startsWith(GF.r.leaderboard) ? "leaderboard" : qF.startsWith(GF.r.monetise) ? "monetise" : "myGames";
      var qF;
      const gF = function(FF) {
        return FF.startsWith(GF.q) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: GF.r.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(yF.pathname);
      return (0, VF.useEffect)((() => {
        AF.e.close({
          gameState: "studio"
        })
      }), []), (0, bF.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [QF && (0, bF.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, bF.jsx)(JF.c, {})
        }), (0, bF.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, bF.jsxs)("div", {
            className: "StudioTop",
            children: [(0, bF.jsx)(rF.c, {
              show: !0,
              socialBarIsDocked: QF
            }), (0, bF.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, bF.jsx)(CF.c, {
                icon: gF.icon,
                onClick: () => {
                  LF(gF.to)
                },
                children: FF(gF.title)
              }), (0, bF.jsxs)("div", {
                className: "StudioNavTabs",
                children: [RF.map((LF => (0, bF.jsx)(vF, {
                  tab: LF.id,
                  icon: LF.icon,
                  active: wF === LF.id,
                  children: !MF && FF(LF.title)
                }, LF.id))), (0, bF.jsx)(aF, {
                  active: "monetise" === wF,
                  isPortrait: MF
                })]
              })]
            })]
          }), (0, bF.jsxs)("main", {
            className: "StudioBottom",
            children: [eF && (0, bF.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, bF.jsx)(NF.c, {})
            }), !eF && (0, bF.jsx)("div", {
              className: "StudioContent",
              children: (0, bF.jsx)(EF.c, {})
            })]
          })]
        })]
      })
    }
  },
  7875: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF
    });
    const EF = !0
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);