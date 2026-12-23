export const id = 141;
export const ids = [141];
export const modules = {
  7969: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => YV,
      d: () => jV,
      f: () => RV,
      h: () => dV,
      l: () => gV,
      o: () => LV,
      r: () => eV,
      v: () => XV,
      y: () => MV
    });
    var kV = FV(76),
      iV = FV(7972),
      lV = FV(2019),
      fV = FV(4854),
      KV = FV(1472);
    const yV = {
        kind: "loading"
      },
      IV = "own";
    const dV = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      load(VV, GV, FV) {
        VV !== this.userContext && (this.userContext = VV, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const kV = this.states.get(GV);
        if (this.fetching.has(GV) || "loaded" === (null === kV || void 0 === kV ? void 0 : kV.kind) && !FV) return;
        this.fetching.add(GV), "loaded" !== (null === kV || void 0 === kV ? void 0 : kV.kind) && this.set(GV, yV);
        const iV = GV === IV ? {} : {
            dbId: GV
          },
          fV = this.generations.get(GV),
          KV = FV => {
            var kV;
            VV === this.userContext && (this.fetching.delete(GV), fV === this.generations.get(GV) && ("loaded" !== FV.kind && "loaded" === (null === (kV = this.states.get(GV)) || void 0 === kV ? void 0 : kV.kind) || this.set(GV, FV)))
          };
        lV.e.makeSocialApiRequest("/social/creator-monetisation/status", VV, iV, {
          retries: 2
        }).then((VV => {
          KV("ok" === VV.outcome ? {
            kind: "loaded",
            status: VV.status
          } : {
            kind: "error"
          })
        })).catch((VV => {
          console.error("Failed to load creator monetisation status", VV), KV({
            kind: "error"
          })
        }))
      }
      answered(VV, GV) {
        VV === this.userContext && (this.setAnswer(GV.dbId, GV), this.setAnswer(IV, GV))
      }
      setAnswer(VV, GV) {
        var FV;
        this.generations.set(VV, (null !== (FV = this.generations.get(VV)) && void 0 !== FV ? FV : 0) + 1), this.set(VV, {
          kind: "loaded",
          status: GV
        })
      }
      set(VV, GV) {
        this.states = new Map(this.states).set(VV, GV);
        for (const FV of this.listeners) FV()
      }
    };

    function XV(VV) {
      var GV;
      let {
        refresh: FV = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: iV,
        isUserContextUpdating: lV
      } = (0, KV.e)(), XV = null !== VV && void 0 !== VV ? VV : IV, MV = (0, fV.d)(dV);
      return (0, kV.useEffect)((() => {
        lV || dV.load(iV, XV, FV)
      }), [iV, lV, XV, FV]), null !== (GV = MV.get(XV)) && void 0 !== GV ? GV : yV
    }

    function MV(VV, GV) {
      const FV = XV();
      return GV || !VV ? GV : "loaded" === FV.kind ? null !== FV.status.tab : null
    }
    const LV = iV.e ? {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    } : {
      icon: "sparkle",
      labelKey: "creatorMonetise:enableButton",
      lineKey: "creatorMonetise:enableLine"
    };
    const jV = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(VV) {
          const GV = {
            userContext: VV,
            response: this.fetch(VV)
          };
          this.prefetched = GV;
          const FV = () => {
            this.prefetched === GV && (this.prefetched = null)
          };
          return GV.response.then((VV => {
            "ok" !== VV.outcome && FV()
          }), FV), FV
        }
        load(VV) {
          const GV = this.prefetched;
          return this.prefetched = null, (null === GV || void 0 === GV ? void 0 : GV.userContext) === VV ? GV.response : this.fetch(VV)
        }
        fetch(VV) {
          const GV = lV.e.makeSocialApiRequest("/social/creator-monetisation/agreement", VV, {}, {
            retries: 2
          });
          return GV.catch((VV => {
            console.error("Failed to load the creator agreement", VV)
          })), GV
        }
      },
      RV = ["accountLogin", "creatorRank"];

    function eV(VV, GV) {
      const {
        userContext: FV
      } = (0, KV.e)(), lV = null !== VV.agreement ? 0 : RV.filter((GV => !VV.requirements[GV])).length, fV = GV && 0 === lV;
      return (0, kV.useEffect)((() => {
        if (fV && iV.e) return jV.prefetch(FV)
      }), [fV, FV]), {
        unmetCount: lV,
        canAccept: fV
      }
    }

    function gV(VV, GV) {
      var FV;
      return VV("creatorMonetise:creatorTitle", {
        name: null !== (FV = GV.name) && void 0 !== FV ? FV : GV.dbId
      })
    }
    async function YV(VV, GV) {
      return await lV.e.makeSocialApiRequest("/social/creator-monetisation/accept", VV, {
        agreementVersion: GV
      }, {
        retries: 1
      })
    }
  },
  7967: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => AV
    });
    var kV = FV(2054),
      iV = FV(76),
      lV = FV(1565),
      fV = FV(1472),
      KV = FV(1463),
      yV = FV(2910),
      IV = FV(2043),
      dV = FV(1988),
      XV = FV(1455),
      MV = FV(1422),
      LV = FV(1979),
      jV = FV(5393),
      RV = FV(2069),
      eV = FV(1897),
      gV = FV(1444);

    function YV(VV) {
      let {
        tab: GV,
        icon: FV,
        active: kV,
        rainbow: iV = !1,
        className: lV,
        children: fV
      } = VV;
      const KV = (0, IV.useNavigatePreserveSearch)(),
        yV = iV ? LV.M : LV.W;
      return (0, gV.jsxs)(yV, {
        className: lV,
        active: kV,
        href: RV.u[GV],
        onClick: () => {
          KV(RV.u[GV])
        },
        children: [(0, gV.jsx)(eV.e, {
          name: FV
        }), fV]
      })
    }
    var wV = FV(1414),
      oV = FV.n(wV),
      OV = FV(7969);

    function tV(VV) {
      var GV;
      let {
        active: FV,
        isPortrait: kV
      } = VV;
      const {
        t: iV
      } = (0, lV.D)(), fV = (0, OV.v)(), KV = "loaded" === fV.kind ? fV.status : null, yV = null !== (GV = null === KV || void 0 === KV ? void 0 : KV.tab) && void 0 !== GV ? GV : null;
      if (null === yV && !0 !== (null === KV || void 0 === KV ? void 0 : KV.viewerIsDeveloper)) return null;
      const IV = "monetiseOnboarding" === yV;
      return (0, gV.jsxs)(YV, {
        tab: "monetise",
        icon: "sparkle",
        active: FV,
        rainbow: IV,
        className: oV()({
          StudioMonetiseTab: IV
        }),
        children: [IV && (0, gV.jsx)("span", {
          className: oV()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !FV
          }),
          children: iV("creatorMonetise:tab")
        }), !IV && !kV && iV("creatorMonetise:tab")]
      })
    }
    const qV = [{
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

    function AV() {
      const {
        t: VV
      } = (0, lV.D)(), GV = (0, IV.useNavigatePreserveSearch)(), FV = (0, kV.o)(), {
        isUserContextUpdating: eV
      } = (0, fV.e)(), wV = (0, yV.h)("studio"), oV = (0, KV.y)(), OV = (AV = FV.pathname).startsWith(RV.t) ? null : AV.startsWith(RV.u.docs) ? "docs" : AV.startsWith(RV.u.leaderboard) ? "leaderboard" : AV.startsWith(RV.u.monetise) ? "monetise" : "myGames";
      var AV;
      const TV = function(VV) {
        return VV.startsWith(RV.t) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: RV.u.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(FV.pathname);
      return (0, iV.useEffect)((() => {
        MV.f.close({
          gameState: "studio"
        })
      }), []), (0, gV.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [wV && (0, gV.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, gV.jsx)(jV.d, {})
        }), (0, gV.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, gV.jsxs)("div", {
            className: "StudioTop",
            children: [(0, gV.jsx)(XV.d, {
              show: !0,
              socialBarIsDocked: wV
            }), (0, gV.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, gV.jsx)(LV.c, {
                icon: TV.icon,
                onClick: () => {
                  GV(TV.to)
                },
                children: VV(TV.title)
              }), (0, gV.jsxs)("div", {
                className: "StudioNavTabs",
                children: [qV.map((GV => (0, gV.jsx)(YV, {
                  tab: GV.id,
                  icon: GV.icon,
                  active: OV === GV.id,
                  children: !oV && VV(GV.title)
                }, GV.id))), (0, gV.jsx)(tV, {
                  active: "monetise" === OV,
                  isPortrait: oV
                })]
              })]
            })]
          }), (0, gV.jsxs)("main", {
            className: "StudioBottom",
            children: [eV && (0, gV.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, gV.jsx)(dV.c, {})
            }), !eV && (0, gV.jsx)("div", {
              className: "StudioContent",
              children: (0, gV.jsx)(kV.f, {})
            })]
          })]
        })]
      })
    }
  },
  7972: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = !0
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);