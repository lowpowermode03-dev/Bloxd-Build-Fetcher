export const id = 294;
export const ids = [293, 294, 316];
export const modules = {
  42099: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Wt,
      h: () => Ut,
      i: () => it
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(4607),
      gt = Bt(42123),
      Lt = Bt(42143),
      Yt = Bt(1452),
      Dt = Bt(42105),
      dt = Bt(42139),
      xt = Bt(1338);

    function nt(tt) {
      let {
        achievementKey: rt,
        unlockedAt: Bt
      } = tt;
      const {
        t: kt,
        selectedLanguage: St
      } = (0, Yt.B)(), Lt = (0, Nt.l)(rt), nt = gt.d.getDefinition(rt);
      if (!Lt || !nt) return null;
      const Ut = null === Bt ? nt.title : `${nt.title}\n${kt("achievements:unlockedOn",{date:(0,dt.c)(St.code,Bt)})}`;
      return (0, xt.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Ut,
        children: (0, xt.jsx)(Dt.c, {
          scope: Lt.scope,
          id: Lt.name,
          locked: !1
        })
      })
    }

    function Ut(tt) {
      var rt;
      let {
        unlock: Bt,
        onPick: kt
      } = tt;
      const {
        t: St
      } = (0, Yt.B)(), Nt = null === Bt.achKey ? null : gt.d.getDefinition(Bt.achKey);
      if (null !== Bt.achKey && !Nt) return null;
      const Lt = null !== Bt.achKey ? (0, xt.jsx)(nt, {
        achievementKey: Bt.achKey,
        unlockedAt: Bt.achUnlockedAt
      }) : (0, xt.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: St("achievements:secretTitle"),
        children: (0, xt.jsx)(Mt, {
          scope: Bt.achScope
        })
      });
      return kt ? (0, xt.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.title) && void 0 !== rt ? rt : St("achievements:secretTitle"),
        onClick: kt,
        children: Lt
      }) : Lt
    }

    function Mt(tt) {
      let {
        scope: rt
      } = tt;
      return (0, xt.jsx)(Dt.c, {
        scope: rt,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function it(tt) {
      return gt.d.getKnownKeys(tt)
    }

    function Wt(tt) {
      let {
        showcase: rt,
        compact: Bt = !1,
        showsEmptySlots: kt = !1,
        onPick: Nt
      } = tt;
      const Yt = it(rt);
      return (0, xt.jsx)("div", {
        className: St()("AchievementShowcaseBanner", {
          Compact: Bt
        }),
        children: Array.from({
          length: kt ? Lt.e : Yt.length
        }, ((tt, rt) => {
          const kt = rt < Yt.length ? Yt[rt] : null,
            Lt = null === kt ? null : gt.d.getDefinition(kt),
            Dt = (0, xt.jsxs)(xt.Fragment, {
              children: [null !== kt && (0, xt.jsx)(nt, {
                achievementKey: kt,
                unlockedAt: null
              }), !Bt && Lt && (0, xt.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Lt.title
              })]
            });
          return Nt && null !== kt && Lt ? (0, xt.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Lt.title,
            onClick: () => {
              Nt(kt)
            },
            children: Dt
          }, kt) : (0, xt.jsx)("div", {
            className: St()("AchievementShowcaseSlot", {
              Empty: null === Lt
            }),
            children: Dt
          }, null !== kt && void 0 !== kt ? kt : `empty${rt}`)
        }))
      })
    }
  },
  42086: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      ProfileCardAchievements: () => nt,
      default: () => xt
    });
    Bt(42091);
    var kt = Bt(41701),
      St = Bt(1452),
      Nt = Bt(1815),
      gt = Bt(42099),
      Lt = Bt(42139),
      Yt = Bt(42152),
      Dt = Bt(42157),
      dt = Bt(1338);

    function xt(tt) {
      let {
        player: rt
      } = tt;
      const Bt = (0, Yt.usePlayerAchievements)((0, Yt.getPlayerAchievementsRequest)(rt));
      return "loaded" === Bt.status && null !== Bt.response.achView && (0, Dt.n)(Bt.response.achView, !1) ? (0, dt.jsx)(nt, {
        view: Bt.response.achView
      }) : null
    }

    function nt(tt) {
      var rt;
      let {
        view: Bt
      } = tt;
      const {
        t: Yt,
        selectedLanguage: Dt
      } = (0, St.B)();
      if (!kt.b && 0 === Bt.achShowcase.length) return null;
      const xt = (0, kt.m)(null !== (rt = Bt.achXp) && void 0 !== rt ? rt : 0);
      return (0, dt.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [kt.b && (0, dt.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Lt.Q)(Yt, Dt.code, xt),
          style: {
            color: (0, kt.i)(xt.level)
          },
          children: [(0, dt.jsx)(Nt.b, {
            name: "trophy"
          }), Yt("achievements:accountLevel", {
            level: xt.level.toLocaleString(Dt.code)
          })]
        }), (0, dt.jsx)(gt.d, {
          showcase: Bt.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42152: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      getPlayerAchievementsRequest: () => Qt,
      invalidatePlayerAchievements: () => it,
      prefetchPlayerAchievements: () => wt,
      usePlayerAchievements: () => ht
    });
    var kt = Bt(69),
      St = Bt(2188),
      Nt = Bt.n(St),
      gt = Bt(459),
      Lt = Bt(467),
      Yt = Bt(2362),
      Dt = Bt(1960),
      dt = Bt(2200),
      xt = Bt(2194),
      nt = Bt(1366);
    const Ut = new(Nt())({
        ttl: 6e4,
        max: 100
      }),
      Mt = new Set;

    function it() {
      Ut.clear();
      for (const tt of Mt) tt()
    }

    function Wt(tt) {
      var rt, Bt, kt;
      return `${null!==(rt=tt.playerUrlId)&&void 0!==rt?rt:""}|${null!==(Bt=tt.playerLowerCaseName)&&void 0!==Bt?Bt:""}|${null!==(kt=tt.achScope)&&void 0!==kt?kt:""}|${!0===tt.achAll}`
    }
    const ft = new Set([420, 435]),
      Kt = new WeakSet;
    const Zt = 1500;

    function Xt(tt, rt) {
      const Bt = Wt(rt),
        kt = Ut.get(Bt);
      if ((null === kt || void 0 === kt ? void 0 : kt.userContext) === tt) return kt.response;
      const St = async function(tt, rt) {
        try {
          return await tt()
        } catch (kt) {
          var Bt;
          if (!(kt instanceof gt.c) || 429 !== kt.httpCode) throw kt;
          if (await (0, Lt.I)((0, dt.l)(Math.max(Zt, null !== (Bt = kt.retryAfterMs) && void 0 !== Bt ? Bt : 0))), !rt()) throw Kt.add(kt), kt;
          return tt()
        }
      }((() => Dt.e.makeSocialApiRequest("/social/get-player-achievements", tt, rt)), (() => {
        var tt;
        return (null === (tt = Ut.get(Bt)) || void 0 === tt ? void 0 : tt.response) === St
      })).then((tt => function(tt) {
        var rt, Bt;
        return null === tt.achView ? tt : {
          ...tt,
          achReleasedScopes: null !== (rt = tt.achReleasedScopes) && void 0 !== rt ? rt : [],
          achOwnAll: null !== (Bt = tt.achOwnAll) && void 0 !== Bt ? Bt : null
        }
      }(tt)));
      return Ut.set(Bt, {
        userContext: tt,
        response: St
      }), St.catch((tt => {
        var rt;
        ! function(tt) {
          tt instanceof gt.c && ft.has(tt.httpCode) || tt instanceof Error && Kt.has(tt) || (0, Yt.reportClientError)("uncaught", tt, `achievements_${(0,xt.g)(tt)}`)
        }(tt), (null === (rt = Ut.get(Bt)) || void 0 === rt ? void 0 : rt.response) === St && Ut.delete(Bt)
      })), St
    }

    function Qt(tt) {
      return tt.urlId ? {
        playerUrlId: tt.urlId
      } : {
        playerLowerCaseName: tt.name.toLowerCase()
      }
    }

    function wt(tt, rt) {
      Xt(tt, Qt(rt))
    }

    function ht(tt) {
      const {
        userContext: rt,
        isUserContextUpdating: Bt
      } = (0, nt.e)(), St = null === tt || void 0 === tt ? void 0 : tt.playerUrlId, Nt = null === tt || void 0 === tt ? void 0 : tt.playerLowerCaseName, gt = null === tt || void 0 === tt ? void 0 : tt.achScope, Lt = null === tt || void 0 === tt ? void 0 : tt.achAll, Yt = tt && Wt(tt), [Dt, dt] = (0, kt.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [xt, Ut] = (0, kt.useState)(0);
      return (0, kt.useEffect)((() => {
        const tt = () => {
          Ut((tt => tt + 1))
        };
        return Mt.add(tt), () => {
          Mt.delete(tt)
        }
      }), []), (0, kt.useEffect)((() => {
        if (null === Yt || Bt) return;
        let tt = !0;
        return dt((tt => tt.key === Yt && tt.userContext === rt && "loaded" === tt.state.status ? tt : {
          key: Yt,
          userContext: rt,
          state: {
            status: "loading"
          }
        })), Xt(rt, {
          playerUrlId: St,
          playerLowerCaseName: Nt,
          achScope: gt,
          achAll: Lt
        }).then((Bt => {
          tt && dt({
            key: Yt,
            userContext: rt,
            state: {
              status: "loaded",
              response: Bt
            }
          })
        })).catch((Bt => {
          console.error("Failed to load player achievements", Bt), tt && dt({
            key: Yt,
            userContext: rt,
            state: {
              status: "failed"
            }
          })
        })), () => {
          tt = !1
        }
      }), [Yt, Bt, rt, xt]), Dt.key === Yt ? Dt.state : {
        status: "loading"
      }
    }
  },
  42157: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt,
      d: () => Yt,
      g: () => xt,
      h: () => Dt,
      k: () => gt,
      n: () => Lt
    });
    var kt = Bt(42123),
      St = Bt(4610),
      Nt = Bt(4607);

    function gt(tt) {
      return tt.achRecent.length > 0 || tt.achSets.some((tt => tt.achUnlocked > 0))
    }

    function Lt(tt, rt) {
      var Bt;
      return rt || (null !== (Bt = tt.achXp) && void 0 !== Bt ? Bt : 0) > 0 || gt(tt)
    }

    function Yt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kt.d;
      const gt = [],
        Lt = [];
      let Yt = 0;
      for (const kt of tt) {
        const tt = Bt.getDefinition(kt);
        tt && Bt.givesClaimAt(kt, rt) && (Bt.isClaimableIn(kt, []) ? (gt.push(kt), Yt += (0, St.Z)(tt)) : Lt.push((0, Nt.l)(kt).scope))
      }
      if (0 === gt.length && 0 === Lt.length) return null;
      const Dt = new Set(Lt);
      return {
        keys: gt,
        xp: Yt,
        inGames: Lt.length,
        inGameScope: 1 === Dt.size ? [...Dt][0] : null
      }
    }

    function Dt(tt) {
      return tt.achSets.filter((tt => tt.achScope !== St.db && tt.achUnlocked > 0)).sort(((tt, rt) => rt.achUnlocked - tt.achUnlocked || rt.achUnlocked / rt.achTotal - tt.achUnlocked / tt.achTotal))
    }
    const dt = 4;

    function xt(tt) {
      return tt > dt + 1 ? dt : tt
    }

    function nt(tt) {
      return tt.achRecent.filter((rt => null === rt.achKey || !tt.achShowcase.includes(rt.achKey)))
    }
  },
  41701: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      f: () => it,
      i: () => Mt,
      m: () => xt
    });
    var kt = Bt(39491);
    const St = !1,
      Nt = 12e3,
      gt = 101,
      Lt = kt.e,
      Yt = (() => {
        const tt = (Nt / 1e3) ** (1 / (gt - 2)),
          rt = 1e3 / Lt,
          Bt = [0, 0];
        for (let kt = 2; kt <= gt; kt++) Bt.push(Bt[kt - 1] + Math.round(rt * tt ** (kt - 2)) * Lt);
        return Bt
      })();

    function Dt(tt) {
      return tt < gt ? Yt[tt + 1] - Yt[tt] : Nt
    }

    function dt(tt) {
      return tt <= gt ? Yt[Math.max(tt, 1)] : Yt[gt] + (tt - gt) * Nt
    }

    function xt(tt) {
      let rt;
      if (tt >= Yt[gt]) rt = gt + Math.floor((tt - Yt[gt]) / Nt);
      else
        for (rt = 1; Yt[rt + 1] <= tt;) rt++;
      return {
        level: rt,
        xpIntoLevel: tt - dt(rt),
        xpForNextLevel: Dt(rt)
      }
    }
    const nt = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Ut = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Mt(tt) {
      return Ut[function(tt) {
        var rt;
        return (null !== (rt = nt.findLast((rt => {
          let [, Bt] = rt;
          return tt >= Bt
        }))) && void 0 !== rt ? rt : nt[0])[0]
      }(tt)]
    }
    const it = "trophy"
  },
  42143: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      e: () => Lt,
      f: () => nt,
      i: () => Dt,
      m: () => Ut
    });
    var kt = Bt(147),
      St = Bt(4607),
      Nt = Bt(4610),
      gt = Bt(4603);
    const Lt = 3,
      Yt = 64,
      Dt = 20,
      dt = 64,
      xt = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function nt() {
      return {
        unlocks: (0, kt.f)(),
        claims: (0, kt.f)(),
        counters: (0, kt.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, kt.f)(),
        companions: (0, kt.f)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, kt.f)(),
        schema: xt,
        unknownFields: (0, kt.f)()
      }
    }

    function Ut(tt) {
      const rt = new Set(tt.filter((tt => {
          var rt;
          return "string" === typeof tt && (null === (rt = (0, St.l)(tt)) || void 0 === rt ? void 0 : rt.scope) === Nt.db
        }))),
        Bt = gt.h.filter((tt => rt.has(tt)));
      return [...new Set([...Bt, ...rt])].slice(0, dt)
    }
  },
  39491: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = 10
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);