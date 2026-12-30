export const id = 297;
export const ids = [296, 297, 320];
export const modules = {
  42849: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      e: () => am,
      h: () => Rm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(5127),
      Dm = Um(42873),
      Bm = Um(42894),
      Pm = Um(1471),
      Lm = Um(42858),
      Fm = Um(42888),
      hm = Um(1361);

    function bm(mm) {
      let {
        achievementKey: Hm,
        unlockedAt: Um
      } = mm;
      const {
        t: dm,
        selectedLanguage: xm
      } = (0, Pm.I)(), Bm = (0, Am.m)(Hm), bm = Dm.i.getDefinition(Hm);
      if (!Bm || !bm) return null;
      const am = null === Um ? bm.title : `${bm.title}\n${dm("achievements:unlockedOn",{date:(0,Fm.d)(xm.code,Um)})}`;
      return (0, hm.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: am,
        children: (0, hm.jsx)(Lm.d, {
          scope: Bm.scope,
          id: Bm.name,
          locked: !1
        })
      })
    }

    function am(mm) {
      var Hm;
      let {
        unlock: Um,
        onPick: dm
      } = mm;
      const {
        t: xm
      } = (0, Pm.I)(), Am = null === Um.achKey ? null : Dm.i.getDefinition(Um.achKey);
      if (null !== Um.achKey && !Am) return null;
      const Bm = null !== Um.achKey ? (0, hm.jsx)(bm, {
        achievementKey: Um.achKey,
        unlockedAt: Um.achUnlockedAt
      }) : (0, hm.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: xm("achievements:secretTitle"),
        children: (0, hm.jsx)(km, {
          scope: Um.achScope
        })
      });
      return dm ? (0, hm.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.title) && void 0 !== Hm ? Hm : xm("achievements:secretTitle"),
        onClick: dm,
        children: Bm
      }) : Bm
    }

    function km(mm) {
      let {
        scope: Hm
      } = mm;
      return (0, hm.jsx)(Lm.d, {
        scope: Hm,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Rm(mm) {
      return Dm.i.getKnownKeys(mm)
    }

    function lm(mm) {
      let {
        showcase: Hm,
        compact: Um = !1,
        showsEmptySlots: dm = !1,
        onPick: Am
      } = mm;
      const Pm = Rm(Hm);
      return (0, hm.jsx)("div", {
        className: xm()("AchievementShowcaseBanner", {
          Compact: Um
        }),
        children: Array.from({
          length: dm ? Bm.f : Pm.length
        }, ((mm, Hm) => {
          const dm = Hm < Pm.length ? Pm[Hm] : null,
            Bm = null === dm ? null : Dm.i.getDefinition(dm),
            Lm = (0, hm.jsxs)(hm.Fragment, {
              children: [null !== dm && (0, hm.jsx)(bm, {
                achievementKey: dm,
                unlockedAt: null
              }), !Um && Bm && (0, hm.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Bm.title
              })]
            });
          return Am && null !== dm && Bm ? (0, hm.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Bm.title,
            onClick: () => {
              Am(dm)
            },
            children: Lm
          }, dm) : (0, hm.jsx)("div", {
            className: xm()("AchievementShowcaseSlot", {
              Empty: null === Bm
            }),
            children: Lm
          }, null !== dm && void 0 !== dm ? dm : `empty${Hm}`)
        }))
      })
    }
  },
  42837: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      ProfileCardAchievements: () => bm,
      default: () => hm
    });
    Um(42846);
    var dm = Um(42411),
      xm = Um(1471),
      Am = Um(1844),
      Dm = Um(42849),
      Bm = Um(42888),
      Pm = Um(42899),
      Lm = Um(42906),
      Fm = Um(1361);

    function hm(mm) {
      let {
        player: Hm
      } = mm;
      const Um = (0, Pm.usePlayerAchievements)((0, Pm.getPlayerAchievementsRequest)(Hm));
      return "loaded" === Um.status && null !== Um.response.achView && (0, Lm.q)(Um.response.achView, !1) ? (0, Fm.jsx)(bm, {
        view: Um.response.achView
      }) : null
    }

    function bm(mm) {
      var Hm;
      let {
        view: Um
      } = mm;
      const {
        t: Pm,
        selectedLanguage: Lm
      } = (0, xm.I)();
      if (!dm.e && 0 === Um.achShowcase.length) return null;
      const hm = (0, dm.o)(null !== (Hm = Um.achXp) && void 0 !== Hm ? Hm : 0);
      return (0, Fm.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [dm.e && (0, Fm.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Bm.W)(Pm, Lm.code, hm),
          style: {
            color: (0, dm.m)(hm.level)
          },
          children: [(0, Fm.jsx)(Am.d, {
            name: "trophy"
          }), Pm("achievements:accountLevel", {
            level: hm.level.toLocaleString(Lm.code)
          })]
        }), (0, Fm.jsx)(Dm.b, {
          showcase: Um.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42899: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      getPlayerAchievementsRequest: () => Mm,
      invalidatePlayerAchievements: () => Rm,
      prefetchPlayerAchievements: () => Km,
      usePlayerAchievements: () => Qm
    });
    var dm = Um(50),
      xm = Um(2238),
      Am = Um.n(xm),
      Dm = Um(454),
      Bm = Um(469),
      Pm = Um(2483),
      Lm = Um(1988),
      Fm = Um(2255),
      hm = Um(2251),
      bm = Um(1376);
    const am = new(Am())({
        ttl: 6e4,
        max: 100
      }),
      km = new Set;

    function Rm() {
      am.clear();
      for (const mm of km) mm()
    }

    function lm(mm) {
      var Hm, Um, dm;
      return `${null!==(Hm=mm.playerUrlId)&&void 0!==Hm?Hm:""}|${null!==(Um=mm.playerLowerCaseName)&&void 0!==Um?Um:""}|${null!==(dm=mm.achScope)&&void 0!==dm?dm:""}|${!0===mm.achAll}`
    }
    const Im = new Set([420, 435]),
      Nm = new WeakSet;
    const sm = 1500;

    function pm(mm, Hm) {
      const Um = lm(Hm),
        dm = am.get(Um);
      if ((null === dm || void 0 === dm ? void 0 : dm.userContext) === mm) return dm.response;
      const xm = async function(mm, Hm) {
        try {
          return await mm()
        } catch (dm) {
          var Um;
          if (!(dm instanceof Dm.b) || 429 !== dm.httpCode) throw dm;
          if (await (0, Bm.P)((0, Fm.h)(Math.max(sm, null !== (Um = dm.retryAfterMs) && void 0 !== Um ? Um : 0))), !Hm()) throw Nm.add(dm), dm;
          return mm()
        }
      }((() => Lm.d.makeSocialApiRequest("/social/get-player-achievements", mm, Hm)), (() => {
        var mm;
        return (null === (mm = am.get(Um)) || void 0 === mm ? void 0 : mm.response) === xm
      })).then((mm => function(mm) {
        var Hm, Um;
        return null === mm.achView ? mm : {
          ...mm,
          achReleasedScopes: null !== (Hm = mm.achReleasedScopes) && void 0 !== Hm ? Hm : [],
          achOwnAll: null !== (Um = mm.achOwnAll) && void 0 !== Um ? Um : null
        }
      }(mm)));
      return am.set(Um, {
        userContext: mm,
        response: xm
      }), xm.catch((mm => {
        var Hm;
        ! function(mm) {
          mm instanceof Dm.b && Im.has(mm.httpCode) || mm instanceof Error && Nm.has(mm) || (0, Pm.reportClientError)("uncaught", mm, `achievements_${(0,hm.d)(mm)}`)
        }(mm), (null === (Hm = am.get(Um)) || void 0 === Hm ? void 0 : Hm.response) === xm && am.delete(Um)
      })), xm
    }

    function Mm(mm) {
      return mm.urlId ? {
        playerUrlId: mm.urlId
      } : {
        playerLowerCaseName: mm.name.toLowerCase()
      }
    }

    function Km(mm, Hm) {
      pm(mm, Mm(Hm))
    }

    function Qm(mm) {
      const {
        userContext: Hm,
        isUserContextUpdating: Um
      } = (0, bm.e)(), xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Am = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, Dm = null === mm || void 0 === mm ? void 0 : mm.achScope, Bm = null === mm || void 0 === mm ? void 0 : mm.achAll, Pm = mm && lm(mm), [Lm, Fm] = (0, dm.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [hm, am] = (0, dm.useState)(0);
      return (0, dm.useEffect)((() => {
        const mm = () => {
          am((mm => mm + 1))
        };
        return km.add(mm), () => {
          km.delete(mm)
        }
      }), []), (0, dm.useEffect)((() => {
        if (null === Pm || Um) return;
        let mm = !0;
        return Fm((mm => mm.key === Pm && mm.userContext === Hm && "loaded" === mm.state.status ? mm : {
          key: Pm,
          userContext: Hm,
          state: {
            status: "loading"
          }
        })), pm(Hm, {
          playerUrlId: xm,
          playerLowerCaseName: Am,
          achScope: Dm,
          achAll: Bm
        }).then((Um => {
          mm && Fm({
            key: Pm,
            userContext: Hm,
            state: {
              status: "loaded",
              response: Um
            }
          })
        })).catch((Um => {
          console.error("Failed to load player achievements", Um), mm && Fm({
            key: Pm,
            userContext: Hm,
            state: {
              status: "failed"
            }
          })
        })), () => {
          mm = !1
        }
      }), [Pm, Um, Hm, hm]), Lm.key === Pm ? Lm.state : {
        status: "loading"
      }
    }
  },
  42906: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      f: () => Pm,
      i: () => hm,
      j: () => Lm,
      n: () => Dm,
      q: () => Bm
    });
    var dm = Um(42873),
      xm = Um(5132),
      Am = Um(5127);

    function Dm(mm) {
      return mm.achRecent.length > 0 || mm.achSets.some((mm => mm.achUnlocked > 0))
    }

    function Bm(mm, Hm) {
      var Um;
      return Hm || (null !== (Um = mm.achXp) && void 0 !== Um ? Um : 0) > 0 || Dm(mm)
    }

    function Pm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dm.i;
      const Dm = [],
        Bm = [];
      let Pm = 0;
      for (const dm of mm) {
        const mm = Um.getDefinition(dm);
        mm && Um.givesClaimAt(dm, Hm) && (Um.isClaimableIn(dm, []) ? (Dm.push(dm), Pm += (0, xm.Z)(mm)) : Bm.push((0, Am.m)(dm).scope))
      }
      if (0 === Dm.length && 0 === Bm.length) return null;
      const Lm = new Set(Bm);
      return {
        keys: Dm,
        xp: Pm,
        inGames: Bm.length,
        inGameScope: 1 === Lm.size ? [...Lm][0] : null
      }
    }

    function Lm(mm) {
      return mm.achSets.filter((mm => mm.achScope !== xm.cb && mm.achUnlocked > 0)).sort(((mm, Hm) => Hm.achUnlocked - mm.achUnlocked || Hm.achUnlocked / Hm.achTotal - mm.achUnlocked / mm.achTotal))
    }
    const Fm = 4;

    function hm(mm) {
      return mm > Fm + 1 ? Fm : mm
    }

    function bm(mm) {
      return mm.achRecent.filter((Hm => null === Hm.achKey || !mm.achShowcase.includes(Hm.achKey)))
    }
  },
  42411: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      i: () => Rm,
      m: () => km,
      o: () => hm
    });
    var dm = Um(40201);
    const xm = !1,
      Am = 12e3,
      Dm = 101,
      Bm = dm.b,
      Pm = (() => {
        const mm = (Am / 1e3) ** (1 / (Dm - 2)),
          Hm = 1e3 / Bm,
          Um = [0, 0];
        for (let dm = 2; dm <= Dm; dm++) Um.push(Um[dm - 1] + Math.round(Hm * mm ** (dm - 2)) * Bm);
        return Um
      })();

    function Lm(mm) {
      return mm < Dm ? Pm[mm + 1] - Pm[mm] : Am
    }

    function Fm(mm) {
      return mm <= Dm ? Pm[Math.max(mm, 1)] : Pm[Dm] + (mm - Dm) * Am
    }

    function hm(mm) {
      let Hm;
      if (mm >= Pm[Dm]) Hm = Dm + Math.floor((mm - Pm[Dm]) / Am);
      else
        for (Hm = 1; Pm[Hm + 1] <= mm;) Hm++;
      return {
        level: Hm,
        xpIntoLevel: mm - Fm(Hm),
        xpForNextLevel: Lm(Hm)
      }
    }
    const bm = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      am = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function km(mm) {
      return am[function(mm) {
        var Hm;
        return (null !== (Hm = bm.findLast((Hm => {
          let [, Um] = Hm;
          return mm >= Um
        }))) && void 0 !== Hm ? Hm : bm[0])[0]
      }(mm)]
    }
    const Rm = "trophy"
  },
  42894: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      f: () => Bm,
      j: () => bm,
      n: () => Lm,
      p: () => am
    });
    var dm = Um(135),
      xm = Um(5127),
      Am = Um(5132),
      Dm = Um(5124);
    const Bm = 3,
      Pm = 64,
      Lm = 20,
      Fm = 64,
      hm = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function bm() {
      return {
        unlocks: (0, dm.f)(),
        claims: (0, dm.f)(),
        counters: (0, dm.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, dm.f)(),
        companions: (0, dm.f)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, dm.f)(),
        schema: hm,
        unknownFields: (0, dm.f)()
      }
    }

    function am(mm) {
      const Hm = new Set(mm.filter((mm => {
          var Hm;
          return "string" === typeof mm && (null === (Hm = (0, xm.m)(mm)) || void 0 === Hm ? void 0 : Hm.scope) === Am.cb
        }))),
        Um = Dm.f.filter((mm => Hm.has(mm)));
      return [...new Set([...Um, ...Hm])].slice(0, Fm)
    }
  },
  40201: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = 10
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);