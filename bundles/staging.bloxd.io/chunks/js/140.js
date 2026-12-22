export const id = 140;
export const ids = [140];
export const modules = {
  7758: (II, LI, eI) => {
    eI.d(LI, {
      A: () => TI,
      c: () => hI,
      g: () => vI,
      h: () => cI,
      k: () => uI,
      o: () => BI,
      s: () => HI,
      w: () => JI,
      x: () => yI
    });
    var AI = eI(73),
      XI = eI(7766),
      aI = eI(1905),
      KI = eI(4686),
      SI = eI(1367);
    const fI = {
        kind: "loading"
      },
      GI = "own";
    const uI = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      load(II, LI, eI) {
        II !== this.userContext && (this.userContext = II, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const AI = this.states.get(LI);
        if (this.fetching.has(LI) || "loaded" === (null === AI || void 0 === AI ? void 0 : AI.kind) && !eI) return;
        this.fetching.add(LI), "loaded" !== (null === AI || void 0 === AI ? void 0 : AI.kind) && this.set(LI, fI);
        const XI = LI === GI ? {} : {
            dbId: LI
          },
          KI = this.generations.get(LI),
          SI = eI => {
            var AI;
            II === this.userContext && (this.fetching.delete(LI), KI === this.generations.get(LI) && ("loaded" !== eI.kind && "loaded" === (null === (AI = this.states.get(LI)) || void 0 === AI ? void 0 : AI.kind) || this.set(LI, eI)))
          };
        aI.b.makeSocialApiRequest("/social/creator-monetisation/status", II, XI, {
          retries: 2
        }).then((II => {
          SI("ok" === II.outcome ? {
            kind: "loaded",
            status: II.status
          } : {
            kind: "error"
          })
        })).catch((II => {
          console.error("Failed to load creator monetisation status", II), SI({
            kind: "error"
          })
        }))
      }
      answered(II, LI) {
        II === this.userContext && (this.setAnswer(LI.dbId, LI), this.setAnswer(GI, LI))
      }
      setAnswer(II, LI) {
        var eI;
        this.generations.set(II, (null !== (eI = this.generations.get(II)) && void 0 !== eI ? eI : 0) + 1), this.set(II, {
          kind: "loaded",
          status: LI
        })
      }
      set(II, LI) {
        this.states = new Map(this.states).set(II, LI);
        for (const eI of this.listeners) eI()
      }
    };

    function yI(II) {
      var LI;
      let {
        refresh: eI = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: XI,
        isUserContextUpdating: aI
      } = (0, SI.d)(), yI = null !== II && void 0 !== II ? II : GI, TI = (0, KI.d)(uI);
      return (0, AI.useEffect)((() => {
        aI || uI.load(XI, yI, eI)
      }), [XI, aI, yI, eI]), null !== (LI = TI.get(yI)) && void 0 !== LI ? LI : fI
    }

    function TI(II, LI) {
      const eI = yI();
      return LI || !II ? LI : "loaded" === eI.kind ? null !== eI.status.tab : null
    }
    const HI = XI.b ? {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    } : {
      icon: "sparkle",
      labelKey: "creatorMonetise:enableButton",
      lineKey: "creatorMonetise:enableLine"
    };
    const vI = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(II) {
          const LI = {
            userContext: II,
            response: this.fetch(II)
          };
          this.prefetched = LI;
          const eI = () => {
            this.prefetched === LI && (this.prefetched = null)
          };
          return LI.response.then((II => {
            "ok" !== II.outcome && eI()
          }), eI), eI
        }
        load(II) {
          const LI = this.prefetched;
          return this.prefetched = null, (null === LI || void 0 === LI ? void 0 : LI.userContext) === II ? LI.response : this.fetch(II)
        }
        fetch(II) {
          const LI = aI.b.makeSocialApiRequest("/social/creator-monetisation/agreement", II, {}, {
            retries: 2
          });
          return LI.catch((II => {
            console.error("Failed to load the creator agreement", II)
          })), LI
        }
      },
      cI = ["accountLogin", "creatorRank"];

    function JI(II, LI) {
      const {
        userContext: eI
      } = (0, SI.d)(), aI = null !== II.agreement ? 0 : cI.filter((LI => !II.requirements[LI])).length, KI = LI && 0 === aI;
      return (0, AI.useEffect)((() => {
        if (KI && XI.b) return vI.prefetch(eI)
      }), [KI, eI]), {
        unmetCount: aI,
        canAccept: KI
      }
    }

    function BI(II, LI) {
      var eI;
      return II("creatorMonetise:creatorTitle", {
        name: null !== (eI = LI.name) && void 0 !== eI ? eI : LI.dbId
      })
    }
    async function hI(II, LI) {
      return await aI.b.makeSocialApiRequest("/social/creator-monetisation/accept", II, {
        agreementVersion: LI
      }, {
        retries: 1
      })
    }
  },
  7752: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => mI
    });
    var AI = eI(1929),
      XI = eI(73),
      aI = eI(1438),
      KI = eI(1367),
      SI = eI(1360),
      fI = eI(2810),
      GI = eI(1921),
      uI = eI(1864),
      yI = eI(1352),
      TI = eI(1315),
      HI = eI(1853),
      vI = eI(5242),
      cI = eI(1950),
      JI = eI(1771),
      BI = eI(1336);

    function hI(II) {
      let {
        tab: LI,
        icon: eI,
        active: AI,
        rainbow: XI = !1,
        className: aI,
        children: KI
      } = II;
      const SI = (0, GI.useNavigatePreserveSearch)(),
        fI = XI ? HI.L : HI.W;
      return (0, BI.jsxs)(fI, {
        className: aI,
        active: AI,
        href: cI.x[LI],
        onClick: () => {
          SI(cI.x[LI])
        },
        children: [(0, BI.jsx)(JI.d, {
          name: eI
        }), KI]
      })
    }
    var pI = eI(1309),
      zI = eI.n(pI),
      dI = eI(7758);

    function CI(II) {
      var LI;
      let {
        active: eI,
        isPortrait: AI
      } = II;
      const {
        t: XI
      } = (0, aI.C)(), KI = (0, dI.x)(), SI = "loaded" === KI.kind ? KI.status : null, fI = null !== (LI = null === SI || void 0 === SI ? void 0 : SI.tab) && void 0 !== LI ? LI : null;
      if (null === fI && !0 !== (null === SI || void 0 === SI ? void 0 : SI.viewerIsDeveloper)) return null;
      const GI = "monetiseOnboarding" === fI;
      return (0, BI.jsxs)(hI, {
        tab: "monetise",
        icon: "sparkle",
        active: eI,
        rainbow: GI,
        className: zI()({
          StudioMonetiseTab: GI
        }),
        children: [GI && (0, BI.jsx)("span", {
          className: zI()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !eI
          }),
          children: XI("creatorMonetise:tab")
        }), !GI && !AI && XI("creatorMonetise:tab")]
      })
    }
    const wI = [{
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

    function mI() {
      const {
        t: II
      } = (0, aI.C)(), LI = (0, GI.useNavigatePreserveSearch)(), eI = (0, AI.r)(), {
        isUserContextUpdating: JI
      } = (0, KI.d)(), pI = (0, fI.j)("studio"), zI = (0, SI.u)(), dI = (mI = eI.pathname).startsWith(cI.v) ? null : mI.startsWith(cI.x.docs) ? "docs" : mI.startsWith(cI.x.leaderboard) ? "leaderboard" : mI.startsWith(cI.x.monetise) ? "monetise" : "myGames";
      var mI;
      const UI = function(II) {
        return II.startsWith(cI.v) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: cI.x.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(eI.pathname);
      return (0, XI.useEffect)((() => {
        TI.h.close({
          gameState: "studio"
        })
      }), []), (0, BI.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [pI && (0, BI.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, BI.jsx)(vI.b, {})
        }), (0, BI.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, BI.jsxs)("div", {
            className: "StudioTop",
            children: [(0, BI.jsx)(yI.e, {
              show: !0,
              socialBarIsDocked: pI
            }), (0, BI.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, BI.jsx)(HI.e, {
                icon: UI.icon,
                onClick: () => {
                  LI(UI.to)
                },
                children: II(UI.title)
              }), (0, BI.jsxs)("div", {
                className: "StudioNavTabs",
                children: [wI.map((LI => (0, BI.jsx)(hI, {
                  tab: LI.id,
                  icon: LI.icon,
                  active: dI === LI.id,
                  children: !zI && II(LI.title)
                }, LI.id))), (0, BI.jsx)(CI, {
                  active: "monetise" === dI,
                  isPortrait: zI
                })]
              })]
            })]
          }), (0, BI.jsxs)("main", {
            className: "StudioBottom",
            children: [JI && (0, BI.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, BI.jsx)(uI.e, {})
            }), !JI && (0, BI.jsx)("div", {
              className: "StudioContent",
              children: (0, BI.jsx)(AI.d, {})
            })]
          })]
        })]
      })
    }
  },
  7766: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    const AI = !0
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);