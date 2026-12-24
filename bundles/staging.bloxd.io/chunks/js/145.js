export const id = 145;
export const ids = [145];
export const modules = {
  8225: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      f: () => Pi,
      i: () => Di,
      k: () => Ii,
      l: () => Xi,
      n: () => Si,
      p: () => Zi,
      t: () => vi
    });
    var ei = Ui(80),
      Ri = Ui(1996),
      Wi = Ui(5062),
      mi = Ui(1397);
    const li = {
        kind: "loading"
      },
      Gi = "own";
    const Ii = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      load(ii, ui, Ui) {
        ii !== this.userContext && (this.userContext = ii, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const ei = this.states.get(ui);
        if (this.fetching.has(ui) || "loaded" === (null === ei || void 0 === ei ? void 0 : ei.kind) && !Ui) return;
        this.fetching.add(ui), "loaded" !== (null === ei || void 0 === ei ? void 0 : ei.kind) && this.set(ui, li);
        const Wi = ui === Gi ? {} : {
            dbId: ui
          },
          mi = this.generations.get(ui),
          Ii = Ui => {
            var ei;
            ii === this.userContext && (this.fetching.delete(ui), mi === this.generations.get(ui) && ("loaded" !== Ui.kind && "loaded" === (null === (ei = this.states.get(ui)) || void 0 === ei ? void 0 : ei.kind) || this.set(ui, Ui)))
          };
        Ri.d.makeSocialApiRequest("/social/creator-monetisation/status", ii, Wi, {
          retries: 2
        }).then((ii => {
          Ii("ok" === ii.outcome ? {
            kind: "loaded",
            status: ii.status
          } : {
            kind: "error"
          })
        })).catch((ii => {
          console.error("Failed to load creator monetisation status", ii), Ii({
            kind: "error"
          })
        }))
      }
      answered(ii, ui) {
        ii === this.userContext && (this.setAnswer(ui.dbId, ui), this.setAnswer(Gi, ui))
      }
      setAnswer(ii, ui) {
        var Ui;
        this.generations.set(ii, (null !== (Ui = this.generations.get(ii)) && void 0 !== Ui ? Ui : 0) + 1), this.set(ii, {
          kind: "loaded",
          status: ui
        })
      }
      set(ii, ui) {
        this.states = new Map(this.states).set(ii, ui);
        for (const Ui of this.listeners) Ui()
      }
    };

    function vi(ii) {
      var ui;
      let {
        refresh: Ui = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Ri,
        isUserContextUpdating: vi
      } = (0, mi.d)(), Si = null !== ii && void 0 !== ii ? ii : Gi, Pi = (0, Wi.d)(Ii);
      return (0, ei.useEffect)((() => {
        vi || Ii.load(Ri, Si, Ui)
      }), [Ri, vi, Si, Ui]), null !== (ui = Pi.get(Si)) && void 0 !== ui ? ui : li
    }
    const Si = {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    };
    const Pi = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(ii) {
          const ui = {
            userContext: ii,
            response: this.fetch(ii)
          };
          this.prefetched = ui;
          const Ui = () => {
            this.prefetched === ui && (this.prefetched = null)
          };
          return ui.response.then((ii => {
            "ok" !== ii.outcome && Ui()
          }), Ui), Ui
        }
        load(ii) {
          const ui = this.prefetched;
          return this.prefetched = null, (null === ui || void 0 === ui ? void 0 : ui.userContext) === ii ? ui.response : this.fetch(ii)
        }
        fetch(ii) {
          const ui = Ri.d.makeSocialApiRequest("/social/creator-monetisation/agreement", ii, {}, {
            retries: 2
          });
          return ui.catch((ii => {
            console.error("Failed to load the creator agreement", ii)
          })), ui
        }
      },
      Di = ["accountLogin", "creatorRank"];

    function Zi(ii, ui) {
      const {
        userContext: Ui
      } = (0, mi.d)(), Ri = null !== ii.agreement ? 0 : Di.filter((ui => !ii.requirements[ui])).length, Wi = ui && 0 === Ri;
      return (0, ei.useEffect)((() => {
        if (Wi) return Pi.prefetch(Ui)
      }), [Wi, Ui]), {
        unmetCount: Ri,
        canAccept: Wi
      }
    }

    function Xi(ii, ui) {
      var Ui;
      return ii("creatorMonetise:creatorTitle", {
        name: null !== (Ui = ui.name) && void 0 !== Ui ? Ui : ui.dbId
      })
    }
    async function Qi(ii, ui) {
      return await Ri.d.makeSocialApiRequest("/social/creator-monetisation/accept", ii, {
        agreementVersion: ui
      }, {
        retries: 1
      })
    }
  },
  8219: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => qi
    });
    var ei = Ui(2020),
      Ri = Ui(80),
      Wi = Ui(1470),
      mi = Ui(1397),
      li = Ui(1390),
      Gi = Ui(2886),
      Ii = Ui(2013),
      vi = Ui(1956),
      Si = Ui(1382),
      Pi = Ui(1329),
      Di = Ui(1939),
      Zi = Ui(5668),
      Xi = Ui(2038),
      Qi = Ui(1845),
      zi = Ui(1366);

    function Yi(ii) {
      let {
        tab: ui,
        icon: Ui,
        active: ei,
        rainbow: Ri = !1,
        className: Wi,
        children: mi
      } = ii;
      const li = (0, Ii.useNavigatePreserveSearch)(),
        Gi = Ri ? Di.K : Di.U;
      return (0, zi.jsxs)(Gi, {
        className: Wi,
        active: ei,
        href: Xi.A[ui],
        onClick: () => {
          li(Xi.A[ui])
        },
        children: [(0, zi.jsx)(Qi.e, {
          name: Ui
        }), mi]
      })
    }
    var di = Ui(1320),
      si = Ui.n(di),
      Oi = Ui(8225);

    function ti(ii) {
      let {
        active: ui,
        isPortrait: Ui
      } = ii;
      const {
        t: ei
      } = (0, Wi.H)(), Ri = (0, Oi.t)();
      if ("loaded" !== Ri.kind) return null;
      const mi = "monetiseOnboarding" === Ri.status.tab;
      return (0, zi.jsxs)(Yi, {
        tab: "monetise",
        icon: "sparkle",
        active: ui,
        rainbow: mi,
        className: si()({
          StudioMonetiseTab: mi
        }),
        children: [mi && (0, zi.jsx)("span", {
          className: si()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !ui
          }),
          children: ei("creatorMonetise:tab")
        }), !mi && !Ui && ei("creatorMonetise:tab")]
      })
    }
    const Ti = [{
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

    function qi() {
      const {
        t: ii
      } = (0, Wi.H)(), ui = (0, Ii.useNavigatePreserveSearch)(), Ui = (0, ei.x)(), {
        isUserContextUpdating: Qi
      } = (0, mi.d)(), di = (0, Gi.j)("studio"), si = (0, li.y)(), Oi = (qi = Ui.pathname).startsWith(Xi.z) ? null : qi.startsWith(Xi.A.docs) ? "docs" : qi.startsWith(Xi.A.leaderboard) ? "leaderboard" : qi.startsWith(Xi.A.monetise) ? "monetise" : "myGames";
      var qi;
      const gi = function(ii) {
        return ii.startsWith(Xi.z) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: Xi.A.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(Ui.pathname);
      return (0, Ri.useEffect)((() => {
        Pi.h.close({
          gameState: "studio"
        })
      }), []), (0, zi.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [di && (0, zi.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, zi.jsx)(Zi.b, {})
        }), (0, zi.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, zi.jsxs)("div", {
            className: "StudioTop",
            children: [(0, zi.jsx)(Si.d, {
              show: !0,
              socialBarIsDocked: di
            }), (0, zi.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, zi.jsx)(Di.b, {
                icon: gi.icon,
                onClick: () => {
                  ui(gi.to)
                },
                children: ii(gi.title)
              }), (0, zi.jsxs)("div", {
                className: "StudioNavTabs",
                children: [Ti.map((ui => (0, zi.jsx)(Yi, {
                  tab: ui.id,
                  icon: ui.icon,
                  active: Oi === ui.id,
                  children: !si && ii(ui.title)
                }, ui.id))), (0, zi.jsx)(ti, {
                  active: "monetise" === Oi,
                  isPortrait: si
                })]
              })]
            })]
          }), (0, zi.jsxs)("main", {
            className: "StudioBottom",
            children: [Qi && (0, zi.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, zi.jsx)(vi.e, {})
            }), !Qi && (0, zi.jsx)("div", {
              className: "StudioContent",
              children: (0, zi.jsx)(ei.g, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);