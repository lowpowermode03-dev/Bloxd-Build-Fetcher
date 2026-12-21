export const id = 137;
export const ids = [137];
export const modules = {
  7944: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => ME,
      d: () => cE,
      h: () => qE,
      l: () => LE,
      o: () => CE,
      s: () => IE
    });
    var uE = XE(86),
      OE = XE(2032),
      pE = XE(4778),
      lE = XE(1441);
    const UE = {
        kind: "loading"
      },
      DE = "own";
    const qE = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      load(EE, mE, XE) {
        EE !== this.userContext && (this.userContext = EE, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const uE = this.states.get(mE);
        if (this.fetching.has(mE) || "loaded" === (null === uE || void 0 === uE ? void 0 : uE.kind) && !XE) return;
        this.fetching.add(mE), "loaded" !== (null === uE || void 0 === uE ? void 0 : uE.kind) && this.set(mE, UE);
        const pE = mE === DE ? {} : {
            dbId: mE
          },
          lE = this.generations.get(mE),
          qE = XE => {
            var uE;
            EE === this.userContext && (this.fetching.delete(mE), lE === this.generations.get(mE) && ("loaded" !== XE.kind && "loaded" === (null === (uE = this.states.get(mE)) || void 0 === uE ? void 0 : uE.kind) || this.set(mE, XE)))
          };
        OE.b.makeSocialApiRequest("/social/creator-monetisation/status", EE, pE, {
          retries: 2
        }).then((EE => {
          qE("ok" === EE.outcome ? {
            kind: "loaded",
            status: EE.status
          } : {
            kind: "error"
          })
        })).catch((EE => {
          console.error("Failed to load creator monetisation status", EE), qE({
            kind: "error"
          })
        }))
      }
      answered(EE, mE) {
        EE === this.userContext && (this.setAnswer(mE.dbId, mE), this.setAnswer(DE, mE))
      }
      setAnswer(EE, mE) {
        var XE;
        this.generations.set(EE, (null !== (XE = this.generations.get(EE)) && void 0 !== XE ? XE : 0) + 1), this.set(EE, {
          kind: "loaded",
          status: mE
        })
      }
      set(EE, mE) {
        this.states = new Map(this.states).set(EE, mE);
        for (const XE of this.listeners) XE()
      }
    };

    function CE(EE) {
      var mE;
      let {
        refresh: XE = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: OE,
        isUserContextUpdating: CE
      } = (0, lE.d)(), IE = null !== EE && void 0 !== EE ? EE : DE, cE = (0, pE.e)(qE);
      return (0, uE.useEffect)((() => {
        CE || qE.load(OE, IE, XE)
      }), [OE, CE, IE, XE]), null !== (mE = cE.get(IE)) && void 0 !== mE ? mE : UE
    }

    function IE(EE, mE) {
      const XE = CE();
      return mE || !EE ? mE : "loaded" === XE.kind ? null !== XE.status.tab : null
    }
    const cE = new class {
      constructor() {
        this.prefetched = null
      }
      prefetch(EE) {
        const mE = {
          userContext: EE,
          response: this.fetch(EE)
        };
        this.prefetched = mE;
        const XE = () => {
          this.prefetched === mE && (this.prefetched = null)
        };
        return mE.response.then((EE => {
          "ok" !== EE.outcome && XE()
        }), XE), XE
      }
      load(EE) {
        const mE = this.prefetched;
        return this.prefetched = null, (null === mE || void 0 === mE ? void 0 : mE.userContext) === EE ? mE.response : this.fetch(EE)
      }
      fetch(EE) {
        const mE = OE.b.makeSocialApiRequest("/social/creator-monetisation/agreement", EE, {}, {
          retries: 2
        });
        return mE.catch((EE => {
          console.error("Failed to load the creator agreement", EE)
        })), mE
      }
    };

    function LE(EE, mE) {
      var XE;
      return EE("creatorMonetise:creatorTitle", {
        name: null !== (XE = mE.name) && void 0 !== XE ? XE : mE.dbId
      })
    }
    async function ME(EE, mE) {
      return await OE.b.makeSocialApiRequest("/social/creator-monetisation/accept", EE, {
        agreementVersion: mE
      }, {
        retries: 1
      })
    }
  },
  7942: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => hE
    });
    var uE = XE(2059),
      OE = XE(86),
      pE = XE(1530),
      lE = XE(1441),
      UE = XE(1433),
      DE = XE(2870),
      qE = XE(2050),
      CE = XE(2001),
      IE = XE(1425),
      cE = XE(1394),
      LE = XE(1991),
      ME = XE(5348),
      eE = XE(2071),
      AE = XE(1897),
      PE = XE(1412);

    function oE(EE) {
      let {
        tab: mE,
        icon: XE,
        active: uE,
        rainbow: OE = !1,
        className: pE,
        children: lE
      } = EE;
      const UE = (0, qE.useNavigatePreserveSearch)(),
        DE = OE ? LE.M : LE.V;
      return (0, PE.jsxs)(DE, {
        className: pE,
        active: uE,
        href: eE.y[mE],
        onClick: () => {
          UE(eE.y[mE])
        },
        children: [(0, PE.jsx)(AE.d, {
          name: XE
        }), lE]
      })
    }
    var JE = XE(1392),
      TE = XE.n(JE),
      yE = XE(7944);

    function bE(EE) {
      var mE;
      let {
        active: XE,
        isPortrait: uE
      } = EE;
      const {
        t: OE
      } = (0, pE.F)(), lE = (0, yE.o)(), UE = "loaded" === lE.kind ? lE.status : null, DE = null !== (mE = null === UE || void 0 === UE ? void 0 : UE.tab) && void 0 !== mE ? mE : null;
      if (null === DE && !0 !== (null === UE || void 0 === UE ? void 0 : UE.viewerIsDeveloper)) return null;
      const qE = "monetiseOnboarding" === DE;
      return (0, PE.jsxs)(oE, {
        tab: "monetise",
        icon: "sparkle",
        active: XE,
        rainbow: qE,
        className: TE()({
          StudioMonetiseTab: qE
        }),
        children: [qE && (0, PE.jsx)("span", {
          className: TE()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !XE
          }),
          children: OE("creatorMonetise:tab")
        }), !qE && !uE && OE("creatorMonetise:tab")]
      })
    }
    const HE = [{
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

    function hE() {
      const {
        t: EE
      } = (0, pE.F)(), mE = (0, qE.useNavigatePreserveSearch)(), XE = (0, uE.w)(), {
        isUserContextUpdating: AE
      } = (0, lE.d)(), JE = (0, DE.k)("studio"), TE = (0, UE.s)(), yE = (hE = XE.pathname).startsWith(eE.u) ? null : hE.startsWith(eE.y.docs) ? "docs" : hE.startsWith(eE.y.leaderboard) ? "leaderboard" : hE.startsWith(eE.y.monetise) ? "monetise" : "myGames";
      var hE;
      const jE = function(EE) {
        return EE.startsWith(eE.u) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: eE.y.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(XE.pathname);
      return (0, OE.useEffect)((() => {
        cE.f.close({
          gameState: "studio"
        })
      }), []), (0, PE.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [JE && (0, PE.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, PE.jsx)(ME.d, {})
        }), (0, PE.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, PE.jsxs)("div", {
            className: "StudioTop",
            children: [(0, PE.jsx)(IE.d, {
              show: !0,
              socialBarIsDocked: JE
            }), (0, PE.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, PE.jsx)(LE.d, {
                icon: jE.icon,
                onClick: () => {
                  mE(jE.to)
                },
                children: EE(jE.title)
              }), (0, PE.jsxs)("div", {
                className: "StudioNavTabs",
                children: [HE.map((mE => (0, PE.jsx)(oE, {
                  tab: mE.id,
                  icon: mE.icon,
                  active: yE === mE.id,
                  children: !TE && EE(mE.title)
                }, mE.id))), (0, PE.jsx)(bE, {
                  active: "monetise" === yE,
                  isPortrait: TE
                })]
              })]
            })]
          }), (0, PE.jsxs)("main", {
            className: "StudioBottom",
            children: [AE && (0, PE.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, PE.jsx)(CE.b, {})
            }), !AE && (0, PE.jsx)("div", {
              className: "StudioContent",
              children: (0, PE.jsx)(uE.i, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);