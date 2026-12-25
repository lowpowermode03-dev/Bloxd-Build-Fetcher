export const id = 145;
export const ids = [145];
export const modules = {
  8193: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Wt,
      e: () => nt,
      f: () => Ut,
      j: () => Dt,
      n: () => it,
      o: () => xt,
      r: () => Mt,
      u: () => dt
    });
    var kt = Bt(69),
      St = Bt(1960),
      Nt = Bt(4957),
      gt = Bt(1366);
    const Lt = {
        kind: "loading"
      },
      Yt = "own";
    const Dt = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      load(tt, rt, Bt) {
        tt !== this.userContext && (this.userContext = tt, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const kt = this.states.get(rt);
        if (this.fetching.has(rt) || "loaded" === (null === kt || void 0 === kt ? void 0 : kt.kind) && !Bt) return;
        this.fetching.add(rt), "loaded" !== (null === kt || void 0 === kt ? void 0 : kt.kind) && this.set(rt, Lt);
        const Nt = rt === Yt ? {} : {
            dbId: rt
          },
          gt = this.generations.get(rt),
          Dt = Bt => {
            var kt;
            tt === this.userContext && (this.fetching.delete(rt), gt === this.generations.get(rt) && ("loaded" !== Bt.kind && "loaded" === (null === (kt = this.states.get(rt)) || void 0 === kt ? void 0 : kt.kind) || this.set(rt, Bt)))
          };
        St.e.makeSocialApiRequest("/social/creator-monetisation/status", tt, Nt, {
          retries: 2
        }).then((tt => {
          Dt("ok" === tt.outcome ? {
            kind: "loaded",
            status: tt.status
          } : {
            kind: "error"
          })
        })).catch((tt => {
          console.error("Failed to load creator monetisation status", tt), Dt({
            kind: "error"
          })
        }))
      }
      answered(tt, rt) {
        tt === this.userContext && (this.setAnswer(rt.dbId, rt), this.setAnswer(Yt, rt))
      }
      setAnswer(tt, rt) {
        var Bt;
        this.generations.set(tt, (null !== (Bt = this.generations.get(tt)) && void 0 !== Bt ? Bt : 0) + 1), this.set(tt, {
          kind: "loaded",
          status: rt
        })
      }
      set(tt, rt) {
        this.states = new Map(this.states).set(tt, rt);
        for (const Bt of this.listeners) Bt()
      }
    };

    function dt(tt) {
      var rt;
      let {
        refresh: Bt = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: St,
        isUserContextUpdating: dt
      } = (0, gt.e)(), xt = null !== tt && void 0 !== tt ? tt : Yt, nt = (0, Nt.c)(Dt);
      return (0, kt.useEffect)((() => {
        dt || Dt.load(St, xt, Bt)
      }), [St, dt, xt, Bt]), null !== (rt = nt.get(xt)) && void 0 !== rt ? rt : Lt
    }
    const xt = {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    };
    const nt = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(tt) {
          const rt = {
            userContext: tt,
            response: this.fetch(tt)
          };
          this.prefetched = rt;
          const Bt = () => {
            this.prefetched === rt && (this.prefetched = null)
          };
          return rt.response.then((tt => {
            "ok" !== tt.outcome && Bt()
          }), Bt), Bt
        }
        load(tt) {
          const rt = this.prefetched;
          return this.prefetched = null, (null === rt || void 0 === rt ? void 0 : rt.userContext) === tt ? rt.response : this.fetch(tt)
        }
        fetch(tt) {
          const rt = St.e.makeSocialApiRequest("/social/creator-monetisation/agreement", tt, {}, {
            retries: 2
          });
          return rt.catch((tt => {
            console.error("Failed to load the creator agreement", tt)
          })), rt
        }
      },
      Ut = ["accountLogin", "creatorRank"];

    function Mt(tt, rt) {
      const {
        userContext: Bt
      } = (0, gt.e)(), St = null !== tt.agreement ? 0 : Ut.filter((rt => !tt.requirements[rt])).length, Nt = rt && 0 === St;
      return (0, kt.useEffect)((() => {
        if (Nt) return nt.prefetch(Bt)
      }), [Nt, Bt]), {
        unmetCount: St,
        canAccept: Nt
      }
    }

    function it(tt, rt) {
      var Bt;
      return tt("creatorMonetise:creatorTitle", {
        name: null !== (Bt = rt.name) && void 0 !== Bt ? Bt : rt.dbId
      })
    }
    async function Wt(tt, rt) {
      return await St.e.makeSocialApiRequest("/social/creator-monetisation/accept", tt, {
        agreementVersion: rt
      }, {
        retries: 1
      })
    }
  },
  8184: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Ot
    });
    var kt = Bt(1989),
      St = Bt(69),
      Nt = Bt(1452),
      gt = Bt(1366),
      Lt = Bt(1357),
      Yt = Bt(2856),
      Dt = Bt(1977),
      dt = Bt(1912),
      xt = Bt(1353),
      nt = Bt(1316),
      Ut = Bt(1902),
      Mt = Bt(5543),
      it = Bt(2002),
      Wt = Bt(1815),
      ft = Bt(1338);

    function Kt(tt) {
      let {
        tab: rt,
        icon: Bt,
        active: kt,
        rainbow: St = !1,
        className: Nt,
        children: gt
      } = tt;
      const Lt = (0, Dt.useNavigatePreserveSearch)(),
        Yt = St ? Ut.O : Ut.X;
      return (0, ft.jsxs)(Yt, {
        className: Nt,
        active: kt,
        href: it.s[rt],
        onClick: () => {
          Lt(it.s[rt])
        },
        children: [(0, ft.jsx)(Wt.b, {
          name: Bt
        }), gt]
      })
    }
    var Zt = Bt(1313),
      Xt = Bt.n(Zt),
      Qt = Bt(8193);

    function wt(tt) {
      let {
        active: rt,
        isPortrait: Bt
      } = tt;
      const {
        t: kt
      } = (0, Nt.B)(), St = (0, Qt.u)();
      if ("loaded" !== St.kind) return null;
      const gt = "monetiseOnboarding" === St.status.tab;
      return (0, ft.jsxs)(Kt, {
        tab: "monetise",
        icon: "sparkle",
        active: rt,
        rainbow: gt,
        className: Xt()({
          StudioMonetiseTab: gt
        }),
        children: [gt && (0, ft.jsx)("span", {
          className: Xt()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !rt
          }),
          children: kt("creatorMonetise:tab")
        }), !gt && !Bt && kt("creatorMonetise:tab")]
      })
    }
    const ht = [{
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

    function Ot() {
      const {
        t: tt
      } = (0, Nt.B)(), rt = (0, Dt.useNavigatePreserveSearch)(), Bt = (0, kt.q)(), {
        isUserContextUpdating: Wt
      } = (0, gt.e)(), Zt = (0, Yt.k)("studio"), Xt = (0, Lt.y)(), Qt = (Ot = Bt.pathname).startsWith(it.r) ? null : Ot.startsWith(it.s.docs) ? "docs" : Ot.startsWith(it.s.leaderboard) ? "leaderboard" : Ot.startsWith(it.s.monetise) ? "monetise" : "myGames";
      var Ot;
      const jt = function(tt) {
        return tt.startsWith(it.r) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: it.s.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(Bt.pathname);
      return (0, St.useEffect)((() => {
        nt.g.close({
          gameState: "studio"
        })
      }), []), (0, ft.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [Zt && (0, ft.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, ft.jsx)(Mt.b, {})
        }), (0, ft.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, ft.jsxs)("div", {
            className: "StudioTop",
            children: [(0, ft.jsx)(xt.c, {
              show: !0,
              socialBarIsDocked: Zt
            }), (0, ft.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, ft.jsx)(Ut.e, {
                icon: jt.icon,
                onClick: () => {
                  rt(jt.to)
                },
                children: tt(jt.title)
              }), (0, ft.jsxs)("div", {
                className: "StudioNavTabs",
                children: [ht.map((rt => (0, ft.jsx)(Kt, {
                  tab: rt.id,
                  icon: rt.icon,
                  active: Qt === rt.id,
                  children: !Xt && tt(rt.title)
                }, rt.id))), (0, ft.jsx)(wt, {
                  active: "monetise" === Qt,
                  isPortrait: Xt
                })]
              })]
            })]
          }), (0, ft.jsxs)("main", {
            className: "StudioBottom",
            children: [Wt && (0, ft.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, ft.jsx)(dt.c, {})
            }), !Wt && (0, ft.jsx)("div", {
              className: "StudioContent",
              children: (0, ft.jsx)(kt.f, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);