export const id = 140;
export const ids = [140];
export const modules = {
  7884: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => lk,
      e: () => ek,
      h: () => Xk,
      j: () => Zk,
      k: () => gk,
      n: () => nk,
      o: () => Uk,
      r: () => jk,
      v: () => Mk
    });
    var Qk = Gk(68),
      hk = Gk(7888),
      ck = Gk(1958),
      xk = Gk(4786),
      Hk = Gk(1355);
    const Jk = {
        kind: "loading"
      },
      dk = "own";
    const Zk = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      load(kk, mk, Gk) {
        kk !== this.userContext && (this.userContext = kk, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const Qk = this.states.get(mk);
        if (this.fetching.has(mk) || "loaded" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && !Gk) return;
        this.fetching.add(mk), "loaded" !== (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && this.set(mk, Jk);
        const hk = mk === dk ? {} : {
            dbId: mk
          },
          xk = this.generations.get(mk),
          Hk = Gk => {
            var Qk;
            kk === this.userContext && (this.fetching.delete(mk), xk === this.generations.get(mk) && ("loaded" !== Gk.kind && "loaded" === (null === (Qk = this.states.get(mk)) || void 0 === Qk ? void 0 : Qk.kind) || this.set(mk, Gk)))
          };
        ck.b.makeSocialApiRequest("/social/creator-monetisation/status", kk, hk, {
          retries: 2
        }).then((kk => {
          Hk("ok" === kk.outcome ? {
            kind: "loaded",
            status: kk.status
          } : {
            kind: "error"
          })
        })).catch((kk => {
          console.error("Failed to load creator monetisation status", kk), Hk({
            kind: "error"
          })
        }))
      }
      answered(kk, mk) {
        kk === this.userContext && (this.setAnswer(mk.dbId, mk), this.setAnswer(dk, mk))
      }
      setAnswer(kk, mk) {
        var Gk;
        this.generations.set(kk, (null !== (Gk = this.generations.get(kk)) && void 0 !== Gk ? Gk : 0) + 1), this.set(kk, {
          kind: "loaded",
          status: mk
        })
      }
      set(kk, mk) {
        this.states = new Map(this.states).set(kk, mk);
        for (const Gk of this.listeners) Gk()
      }
    };

    function jk(kk) {
      var mk;
      let {
        refresh: Gk = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: hk,
        isUserContextUpdating: ck
      } = (0, Hk.b)(), jk = null !== kk && void 0 !== kk ? kk : dk, Mk = (0, xk.e)(Zk);
      return (0, Qk.useEffect)((() => {
        ck || Zk.load(hk, jk, Gk)
      }), [hk, ck, jk, Gk]), null !== (mk = Mk.get(jk)) && void 0 !== mk ? mk : Jk
    }

    function Mk(kk, mk) {
      const Gk = jk();
      return mk || !kk ? mk : "loaded" === Gk.kind ? null !== Gk.status.tab : null
    }
    const nk = hk.e ? {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    } : {
      icon: "sparkle",
      labelKey: "creatorMonetise:enableButton",
      lineKey: "creatorMonetise:enableLine"
    };
    const ek = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(kk) {
          const mk = {
            userContext: kk,
            response: this.fetch(kk)
          };
          this.prefetched = mk;
          const Gk = () => {
            this.prefetched === mk && (this.prefetched = null)
          };
          return mk.response.then((kk => {
            "ok" !== kk.outcome && Gk()
          }), Gk), Gk
        }
        load(kk) {
          const mk = this.prefetched;
          return this.prefetched = null, (null === mk || void 0 === mk ? void 0 : mk.userContext) === kk ? mk.response : this.fetch(kk)
        }
        fetch(kk) {
          const mk = ck.b.makeSocialApiRequest("/social/creator-monetisation/agreement", kk, {}, {
            retries: 2
          });
          return mk.catch((kk => {
            console.error("Failed to load the creator agreement", kk)
          })), mk
        }
      },
      Xk = ["accountLogin", "creatorRank"];

    function Uk(kk, mk) {
      const {
        userContext: Gk
      } = (0, Hk.b)(), ck = null !== kk.agreement ? 0 : Xk.filter((mk => !kk.requirements[mk])).length, xk = mk && 0 === ck;
      return (0, Qk.useEffect)((() => {
        if (xk && hk.e) return ek.prefetch(Gk)
      }), [xk, Gk]), {
        unmetCount: ck,
        canAccept: xk
      }
    }

    function gk(kk, mk) {
      var Gk;
      return kk("creatorMonetise:creatorTitle", {
        name: null !== (Gk = mk.name) && void 0 !== Gk ? Gk : mk.dbId
      })
    }
    async function lk(kk, mk) {
      return await ck.b.makeSocialApiRequest("/social/creator-monetisation/accept", kk, {
        agreementVersion: mk
      }, {
        retries: 1
      })
    }
  },
  7879: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Lk
    });
    var Qk = Gk(1991),
      hk = Gk(68),
      ck = Gk(1424),
      xk = Gk(1355),
      Hk = Gk(1347),
      Jk = Gk(2863),
      dk = Gk(1976),
      Zk = Gk(1922),
      jk = Gk(1339),
      Mk = Gk(1298),
      nk = Gk(1913),
      ek = Gk(5403),
      Xk = Gk(2005),
      Uk = Gk(1807),
      gk = Gk(1322);

    function lk(kk) {
      let {
        tab: mk,
        icon: Gk,
        active: Qk,
        rainbow: hk = !1,
        className: ck,
        children: xk
      } = kk;
      const Hk = (0, dk.useNavigatePreserveSearch)(),
        Jk = hk ? nk.P : nk.ab;
      return (0, gk.jsxs)(Jk, {
        className: ck,
        active: Qk,
        href: Xk.u[mk],
        onClick: () => {
          Hk(Xk.u[mk])
        },
        children: [(0, gk.jsx)(Uk.c, {
          name: Gk
        }), xk]
      })
    }
    var pk = Gk(1291),
      qk = Gk.n(pk),
      Ck = Gk(7884);

    function Rk(kk) {
      var mk;
      let {
        active: Gk,
        isPortrait: Qk
      } = kk;
      const {
        t: hk
      } = (0, ck.F)(), xk = (0, Ck.r)(), Hk = "loaded" === xk.kind ? xk.status : null, Jk = null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.tab) && void 0 !== mk ? mk : null;
      if (null === Jk && !0 !== (null === Hk || void 0 === Hk ? void 0 : Hk.viewerIsDeveloper)) return null;
      const dk = "monetiseOnboarding" === Jk;
      return (0, gk.jsxs)(lk, {
        tab: "monetise",
        icon: "sparkle",
        active: Gk,
        rainbow: dk,
        className: qk()({
          StudioMonetiseTab: dk
        }),
        children: [dk && (0, gk.jsx)("span", {
          className: qk()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !Gk
          }),
          children: hk("creatorMonetise:tab")
        }), !dk && !Qk && hk("creatorMonetise:tab")]
      })
    }
    const Pk = [{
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

    function Lk() {
      const {
        t: kk
      } = (0, ck.F)(), mk = (0, dk.useNavigatePreserveSearch)(), Gk = (0, Qk.n)(), {
        isUserContextUpdating: Uk
      } = (0, xk.b)(), pk = (0, Jk.g)("studio"), qk = (0, Hk.t)(), Ck = (Lk = Gk.pathname).startsWith(Xk.q) ? null : Lk.startsWith(Xk.u.docs) ? "docs" : Lk.startsWith(Xk.u.leaderboard) ? "leaderboard" : Lk.startsWith(Xk.u.monetise) ? "monetise" : "myGames";
      var Lk;
      const ik = function(kk) {
        return kk.startsWith(Xk.q) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: Xk.u.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(Gk.pathname);
      return (0, hk.useEffect)((() => {
        Mk.f.close({
          gameState: "studio"
        })
      }), []), (0, gk.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [pk && (0, gk.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, gk.jsx)(ek.d, {})
        }), (0, gk.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, gk.jsxs)("div", {
            className: "StudioTop",
            children: [(0, gk.jsx)(jk.e, {
              show: !0,
              socialBarIsDocked: pk
            }), (0, gk.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, gk.jsx)(nk.b, {
                icon: ik.icon,
                onClick: () => {
                  mk(ik.to)
                },
                children: kk(ik.title)
              }), (0, gk.jsxs)("div", {
                className: "StudioNavTabs",
                children: [Pk.map((mk => (0, gk.jsx)(lk, {
                  tab: mk.id,
                  icon: mk.icon,
                  active: Ck === mk.id,
                  children: !qk && kk(mk.title)
                }, mk.id))), (0, gk.jsx)(Rk, {
                  active: "monetise" === Ck,
                  isPortrait: qk
                })]
              })]
            })]
          }), (0, gk.jsxs)("main", {
            className: "StudioBottom",
            children: [Uk && (0, gk.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, gk.jsx)(Zk.b, {})
            }), !Uk && (0, gk.jsx)("div", {
              className: "StudioContent",
              children: (0, gk.jsx)(Qk.e, {})
            })]
          })]
        })]
      })
    }
  },
  7888: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk
    });
    const Qk = !0
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);