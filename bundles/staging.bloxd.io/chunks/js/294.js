export const id = 294;
export const ids = [293, 294, 316];
export const modules = {
  42026: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Qi,
      f: () => Di,
      i: () => Xi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(4724),
      mi = Ui(42039),
      li = Ui(42062),
      Gi = Ui(1470),
      Ii = Ui(42034),
      vi = Ui(42056),
      Si = Ui(1366);

    function Pi(ii) {
      let {
        achievementKey: ui,
        unlockedAt: Ui
      } = ii;
      const {
        t: ei,
        selectedLanguage: Ri
      } = (0, Gi.H)(), li = (0, Wi.k)(ui), Pi = mi.g.getDefinition(ui);
      if (!li || !Pi) return null;
      const Di = null === Ui ? Pi.title : `${Pi.title}\n${ei("achievements:unlockedOn",{date:(0,vi.e)(Ri.code,Ui)})}`;
      return (0, Si.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Di,
        children: (0, Si.jsx)(Ii.c, {
          scope: li.scope,
          id: li.name,
          locked: !1
        })
      })
    }

    function Di(ii) {
      var ui;
      let {
        unlock: Ui,
        onPick: ei
      } = ii;
      const {
        t: Ri
      } = (0, Gi.H)(), Wi = null === Ui.achKey ? null : mi.g.getDefinition(Ui.achKey);
      if (null !== Ui.achKey && !Wi) return null;
      const li = null !== Ui.achKey ? (0, Si.jsx)(Pi, {
        achievementKey: Ui.achKey,
        unlockedAt: Ui.achUnlockedAt
      }) : (0, Si.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Ri("achievements:secretTitle"),
        children: (0, Si.jsx)(Zi, {
          scope: Ui.achScope
        })
      });
      return ei ? (0, Si.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.title) && void 0 !== ui ? ui : Ri("achievements:secretTitle"),
        onClick: ei,
        children: li
      }) : li
    }

    function Zi(ii) {
      let {
        scope: ui
      } = ii;
      return (0, Si.jsx)(Ii.c, {
        scope: ui,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Xi(ii) {
      return mi.g.getKnownKeys(ii)
    }

    function Qi(ii) {
      let {
        showcase: ui,
        compact: Ui = !1,
        showsEmptySlots: ei = !1,
        onPick: Wi
      } = ii;
      const Gi = Xi(ui);
      return (0, Si.jsx)("div", {
        className: Ri()("AchievementShowcaseBanner", {
          Compact: Ui
        }),
        children: Array.from({
          length: ei ? li.e : Gi.length
        }, ((ii, ui) => {
          const ei = ui < Gi.length ? Gi[ui] : null,
            li = null === ei ? null : mi.g.getDefinition(ei),
            Ii = (0, Si.jsxs)(Si.Fragment, {
              children: [null !== ei && (0, Si.jsx)(Pi, {
                achievementKey: ei,
                unlockedAt: null
              }), !Ui && li && (0, Si.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: li.title
              })]
            });
          return Wi && null !== ei && li ? (0, Si.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": li.title,
            onClick: () => {
              Wi(ei)
            },
            children: Ii
          }, ei) : (0, Si.jsx)("div", {
            className: Ri()("AchievementShowcaseSlot", {
              Empty: null === li
            }),
            children: Ii
          }, null !== ei && void 0 !== ei ? ei : `empty${ui}`)
        }))
      })
    }
  },
  42017: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      ProfileCardAchievements: () => Pi,
      default: () => Si
    });
    Ui(42023);
    var ei = Ui(41650),
      Ri = Ui(1470),
      Wi = Ui(1845),
      mi = Ui(42026),
      li = Ui(42056),
      Gi = Ui(42068),
      Ii = Ui(42074),
      vi = Ui(1366);

    function Si(ii) {
      let {
        player: ui
      } = ii;
      const Ui = (0, Gi.usePlayerAchievements)((0, Gi.getPlayerAchievementsRequest)(ui));
      return "loaded" === Ui.status && null !== Ui.response.achView && (0, Ii.l)(Ui.response.achView, !1) ? (0, vi.jsx)(Pi, {
        view: Ui.response.achView
      }) : null
    }

    function Pi(ii) {
      var ui;
      let {
        view: Ui
      } = ii;
      const {
        t: Gi,
        selectedLanguage: Ii
      } = (0, Ri.H)();
      if (!ei.b && 0 === Ui.achShowcase.length) return null;
      const Si = (0, ei.l)(null !== (ui = Ui.achXp) && void 0 !== ui ? ui : 0);
      return (0, vi.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [ei.b && (0, vi.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, li.Z)(Gi, Ii.code, Si),
          style: {
            color: (0, ei.i)(Si.level)
          },
          children: [(0, vi.jsx)(Wi.e, {
            name: "trophy"
          }), Gi("achievements:accountLevel", {
            level: Si.level.toLocaleString(Ii.code)
          })]
        }), (0, vi.jsx)(mi.b, {
          showcase: Ui.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42068: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      getPlayerAchievementsRequest: () => Oi,
      invalidatePlayerAchievements: () => Xi,
      prefetchPlayerAchievements: () => ti,
      usePlayerAchievements: () => Ti
    });
    var ei = Ui(80),
      Ri = Ui(2240),
      Wi = Ui.n(Ri),
      mi = Ui(433),
      li = Ui(458),
      Gi = Ui(2396),
      Ii = Ui(1996),
      vi = Ui(2248),
      Si = Ui(2246),
      Pi = Ui(1397);
    const Di = new(Wi())({
        ttl: 6e4,
        max: 100
      }),
      Zi = new Set;

    function Xi() {
      Di.clear();
      for (const ii of Zi) ii()
    }

    function Qi(ii) {
      var ui, Ui, ei;
      return `${null!==(ui=ii.playerUrlId)&&void 0!==ui?ui:""}|${null!==(Ui=ii.playerLowerCaseName)&&void 0!==Ui?Ui:""}|${null!==(ei=ii.achScope)&&void 0!==ei?ei:""}|${!0===ii.achAll}`
    }
    const zi = new Set([420, 435]),
      Yi = new WeakSet;
    const di = 1500;

    function si(ii, ui) {
      const Ui = Qi(ui),
        ei = Di.get(Ui);
      if ((null === ei || void 0 === ei ? void 0 : ei.userContext) === ii) return ei.response;
      const Ri = async function(ii, ui) {
        try {
          return await ii()
        } catch (ei) {
          var Ui;
          if (!(ei instanceof mi.d) || 429 !== ei.httpCode) throw ei;
          if (await (0, li.I)((0, vi.i)(Math.max(di, null !== (Ui = ei.retryAfterMs) && void 0 !== Ui ? Ui : 0))), !ui()) throw Yi.add(ei), ei;
          return ii()
        }
      }((() => Ii.d.makeSocialApiRequest("/social/get-player-achievements", ii, ui)), (() => {
        var ii;
        return (null === (ii = Di.get(Ui)) || void 0 === ii ? void 0 : ii.response) === Ri
      })).then((ii => function(ii) {
        var ui, Ui;
        return null === ii.achView ? ii : {
          ...ii,
          achReleasedScopes: null !== (ui = ii.achReleasedScopes) && void 0 !== ui ? ui : [],
          achOwnAll: null !== (Ui = ii.achOwnAll) && void 0 !== Ui ? Ui : null
        }
      }(ii)));
      return Di.set(Ui, {
        userContext: ii,
        response: Ri
      }), Ri.catch((ii => {
        var ui;
        ! function(ii) {
          ii instanceof mi.d && zi.has(ii.httpCode) || ii instanceof Error && Yi.has(ii) || (0, Gi.reportClientError)("uncaught", ii, `achievements_${(0,Si.f)(ii)}`)
        }(ii), (null === (ui = Di.get(Ui)) || void 0 === ui ? void 0 : ui.response) === Ri && Di.delete(Ui)
      })), Ri
    }

    function Oi(ii) {
      return ii.urlId ? {
        playerUrlId: ii.urlId
      } : {
        playerLowerCaseName: ii.name.toLowerCase()
      }
    }

    function ti(ii, ui) {
      si(ii, Oi(ui))
    }

    function Ti(ii) {
      const {
        userContext: ui,
        isUserContextUpdating: Ui
      } = (0, Pi.d)(), Ri = null === ii || void 0 === ii ? void 0 : ii.playerUrlId, Wi = null === ii || void 0 === ii ? void 0 : ii.playerLowerCaseName, mi = null === ii || void 0 === ii ? void 0 : ii.achScope, li = null === ii || void 0 === ii ? void 0 : ii.achAll, Gi = ii && Qi(ii), [Ii, vi] = (0, ei.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Si, Di] = (0, ei.useState)(0);
      return (0, ei.useEffect)((() => {
        const ii = () => {
          Di((ii => ii + 1))
        };
        return Zi.add(ii), () => {
          Zi.delete(ii)
        }
      }), []), (0, ei.useEffect)((() => {
        if (null === Gi || Ui) return;
        let ii = !0;
        return vi((ii => ii.key === Gi && ii.userContext === ui && "loaded" === ii.state.status ? ii : {
          key: Gi,
          userContext: ui,
          state: {
            status: "loading"
          }
        })), si(ui, {
          playerUrlId: Ri,
          playerLowerCaseName: Wi,
          achScope: mi,
          achAll: li
        }).then((Ui => {
          ii && vi({
            key: Gi,
            userContext: ui,
            state: {
              status: "loaded",
              response: Ui
            }
          })
        })).catch((Ui => {
          console.error("Failed to load player achievements", Ui), ii && vi({
            key: Gi,
            userContext: ui,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ii = !1
        }
      }), [Gi, Ui, ui, Si]), Ii.key === Gi ? Ii.state : {
        status: "loading"
      }
    }
  },
  42074: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi,
      e: () => Gi,
      f: () => Si,
      g: () => Ii,
      j: () => mi,
      l: () => li
    });
    var ei = Ui(42039),
      Ri = Ui(4729),
      Wi = Ui(4724);

    function mi(ii) {
      return ii.achRecent.length > 0 || ii.achSets.some((ii => ii.achUnlocked > 0))
    }

    function li(ii, ui) {
      var Ui;
      return ui || (null !== (Ui = ii.achXp) && void 0 !== Ui ? Ui : 0) > 0 || mi(ii)
    }

    function Gi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ei.g;
      const mi = [],
        li = [];
      let Gi = 0;
      for (const ei of ii) {
        const ii = Ui.getDefinition(ei);
        ii && Ui.givesClaimAt(ei, ui) && (Ui.isClaimableIn(ei, []) ? (mi.push(ei), Gi += (0, Ri.fb)(ii)) : li.push((0, Wi.k)(ei).scope))
      }
      if (0 === mi.length && 0 === li.length) return null;
      const Ii = new Set(li);
      return {
        keys: mi,
        xp: Gi,
        inGames: li.length,
        inGameScope: 1 === Ii.size ? [...Ii][0] : null
      }
    }

    function Ii(ii) {
      return ii.achSets.filter((ii => ii.achScope !== Ri.mb && ii.achUnlocked > 0)).sort(((ii, ui) => ui.achUnlocked - ii.achUnlocked || ui.achUnlocked / ui.achTotal - ii.achUnlocked / ii.achTotal))
    }
    const vi = 4;

    function Si(ii) {
      return ii > vi + 1 ? vi : ii
    }

    function Pi(ii) {
      return ii.achRecent.filter((ui => null === ui.achKey || !ii.achShowcase.includes(ui.achKey)))
    }
  },
  41650: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      e: () => Xi,
      i: () => Zi,
      l: () => Si
    });
    var ei = Ui(39455);
    const Ri = !1,
      Wi = 12e3,
      mi = 101,
      li = ei.d,
      Gi = (() => {
        const ii = (Wi / 1e3) ** (1 / (mi - 2)),
          ui = 1e3 / li,
          Ui = [0, 0];
        for (let ei = 2; ei <= mi; ei++) Ui.push(Ui[ei - 1] + Math.round(ui * ii ** (ei - 2)) * li);
        return Ui
      })();

    function Ii(ii) {
      return ii < mi ? Gi[ii + 1] - Gi[ii] : Wi
    }

    function vi(ii) {
      return ii <= mi ? Gi[Math.max(ii, 1)] : Gi[mi] + (ii - mi) * Wi
    }

    function Si(ii) {
      let ui;
      if (ii >= Gi[mi]) ui = mi + Math.floor((ii - Gi[mi]) / Wi);
      else
        for (ui = 1; Gi[ui + 1] <= ii;) ui++;
      return {
        level: ui,
        xpIntoLevel: ii - vi(ui),
        xpForNextLevel: Ii(ui)
      }
    }
    const Pi = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Di = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Zi(ii) {
      return Di[function(ii) {
        var ui;
        return (null !== (ui = Pi.findLast((ui => {
          let [, Ui] = ui;
          return ii >= Ui
        }))) && void 0 !== ui ? ui : Pi[0])[0]
      }(ii)]
    }
    const Xi = "trophy"
  },
  42062: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi,
      e: () => li,
      g: () => Pi,
      i: () => Ii,
      m: () => Di
    });
    var ei = Ui(159),
      Ri = Ui(4724),
      Wi = Ui(4729),
      mi = Ui(4722);
    const li = 3,
      Gi = 64,
      Ii = 20,
      vi = 64,
      Si = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Pi() {
      return {
        unlocks: (0, ei.j)(),
        claims: (0, ei.j)(),
        counters: (0, ei.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, ei.j)(),
        companions: (0, ei.j)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, ei.j)(),
        schema: Si,
        unknownFields: (0, ei.j)()
      }
    }

    function Di(ii) {
      const ui = new Set(ii.filter((ii => {
          var ui;
          return "string" === typeof ii && (null === (ui = (0, Ri.k)(ii)) || void 0 === ui ? void 0 : ui.scope) === Wi.mb
        }))),
        Ui = mi.d.filter((ii => ui.has(ii)));
      return [...new Set([...Ui, ...ui])].slice(0, vi)
    }
  },
  39455: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = 10
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);