export const id = 299;
export const ids = [298, 299, 322];
export const modules = {
  42408: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Dm,
      h: () => Fm,
      l: () => Vm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(5261),
      nm = Qm(42432),
      gm = Qm(42465),
      Ym = Qm(1469),
      cm = Qm(42416),
      Km = Qm(42456),
      ym = Qm(1375);

    function em(mm) {
      let {
        achievementKey: xm,
        unlockedAt: Qm
      } = mm;
      const {
        t: am,
        selectedLanguage: Xm
      } = (0, Ym.A)(), gm = (0, Om.m)(xm), em = nm.f.getDefinition(xm);
      if (!gm || !em) return null;
      const Fm = null === Qm ? em.title : `${em.title}\n${am("achievements:unlockedOn",{date:(0,Km.e)(Xm.code,Qm)})}`;
      return (0, ym.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Fm,
        children: (0, ym.jsx)(cm.e, {
          scope: gm.scope,
          id: gm.name,
          locked: !1
        })
      })
    }

    function Fm(mm) {
      var xm;
      let {
        unlock: Qm,
        onPick: am
      } = mm;
      const {
        t: Xm
      } = (0, Ym.A)(), Om = null === Qm.achKey ? null : nm.f.getDefinition(Qm.achKey);
      if (null !== Qm.achKey && !Om) return null;
      const gm = null !== Qm.achKey ? (0, ym.jsx)(em, {
        achievementKey: Qm.achKey,
        unlockedAt: Qm.achUnlockedAt
      }) : (0, ym.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Xm("achievements:secretTitle"),
        children: (0, ym.jsx)(bm, {
          scope: Qm.achScope
        })
      });
      return am ? (0, ym.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (xm = null === Om || void 0 === Om ? void 0 : Om.title) && void 0 !== xm ? xm : Xm("achievements:secretTitle"),
        onClick: am,
        children: gm
      }) : gm
    }

    function bm(mm) {
      let {
        scope: xm
      } = mm;
      return (0, ym.jsx)(cm.e, {
        scope: xm,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Vm(mm) {
      return nm.f.getKnownKeys(mm)
    }

    function Dm(mm) {
      let {
        showcase: xm,
        compact: Qm = !1,
        showsEmptySlots: am = !1,
        onPick: Om
      } = mm;
      const Ym = Vm(xm);
      return (0, ym.jsx)("div", {
        className: Xm()("AchievementShowcaseBanner", {
          Compact: Qm
        }),
        children: Array.from({
          length: am ? gm.g : Ym.length
        }, ((mm, xm) => {
          const am = xm < Ym.length ? Ym[xm] : null,
            gm = null === am ? null : nm.f.getDefinition(am),
            cm = (0, ym.jsxs)(ym.Fragment, {
              children: [null !== am && (0, ym.jsx)(em, {
                achievementKey: am,
                unlockedAt: null
              }), !Qm && gm && (0, ym.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: gm.title
              })]
            });
          return Om && null !== am && gm ? (0, ym.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": gm.title,
            onClick: () => {
              Om(am)
            },
            children: cm
          }, am) : (0, ym.jsx)("div", {
            className: Xm()("AchievementShowcaseSlot", {
              Empty: null === gm
            }),
            children: cm
          }, null !== am && void 0 !== am ? am : `empty${xm}`)
        }))
      })
    }
  },
  42399: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      ProfileCardAchievements: () => em,
      default: () => ym
    });
    Qm(42402);
    var am = Qm(42005),
      Xm = Qm(1469),
      Om = Qm(1835),
      nm = Qm(42408),
      gm = Qm(42456),
      Ym = Qm(42472),
      cm = Qm(42480),
      Km = Qm(1375);

    function ym(mm) {
      let {
        player: xm
      } = mm;
      const Qm = (0, Ym.usePlayerAchievements)((0, Ym.getPlayerAchievementsRequest)(xm));
      return "loaded" === Qm.status && null !== Qm.response.achView && (0, cm.q)(Qm.response.achView, !1) ? (0, Km.jsx)(em, {
        view: Qm.response.achView
      }) : null
    }

    function em(mm) {
      var xm;
      let {
        view: Qm
      } = mm;
      const {
        t: Ym,
        selectedLanguage: cm
      } = (0, Xm.A)();
      if (!am.b && 0 === Qm.achShowcase.length) return null;
      const ym = (0, am.n)(null !== (xm = Qm.achXp) && void 0 !== xm ? xm : 0);
      return (0, Km.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [am.b && (0, Km.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, gm.V)(Ym, cm.code, ym),
          style: {
            color: (0, am.j)(ym.level)
          },
          children: [(0, Km.jsx)(Om.d, {
            name: "trophy"
          }), Ym("achievements:accountLevel", {
            level: ym.level.toLocaleString(cm.code)
          })]
        }), (0, Km.jsx)(nm.d, {
          showcase: Qm.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42472: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      getPlayerAchievementsRequest: () => Am,
      invalidatePlayerAchievements: () => Vm,
      prefetchPlayerAchievements: () => Zm,
      usePlayerAchievements: () => km
    });
    var am = Qm(54),
      Xm = Qm(2229),
      Om = Qm.n(Xm),
      nm = Qm(433),
      gm = Qm(447),
      Ym = Qm(2469),
      cm = Qm(1994),
      Km = Qm(2244),
      ym = Qm(2238),
      em = Qm(1394);
    const Fm = new(Om())({
        ttl: 6e4,
        max: 100
      }),
      bm = new Set;

    function Vm() {
      Fm.clear();
      for (const mm of bm) mm()
    }

    function Dm(mm) {
      var xm, Qm, am;
      return `${null!==(xm=mm.playerUrlId)&&void 0!==xm?xm:""}|${null!==(Qm=mm.playerLowerCaseName)&&void 0!==Qm?Qm:""}|${null!==(am=mm.achScope)&&void 0!==am?am:""}|${!0===mm.achAll}`
    }
    const um = new Set([420, 435]),
      Pm = new WeakSet;
    const tm = 1500;

    function Jm(mm, xm) {
      const Qm = Dm(xm),
        am = Fm.get(Qm);
      if ((null === am || void 0 === am ? void 0 : am.userContext) === mm) return am.response;
      const Xm = async function(mm, xm) {
        try {
          return await mm()
        } catch (am) {
          var Qm;
          if (!(am instanceof nm.d) || 429 !== am.httpCode) throw am;
          if (await (0, gm.J)((0, Km.i)(Math.max(tm, null !== (Qm = am.retryAfterMs) && void 0 !== Qm ? Qm : 0))), !xm()) throw Pm.add(am), am;
          return mm()
        }
      }((() => cm.b.makeSocialApiRequest("/social/get-player-achievements", mm, xm)), (() => {
        var mm;
        return (null === (mm = Fm.get(Qm)) || void 0 === mm ? void 0 : mm.response) === Xm
      })).then((mm => function(mm) {
        var xm, Qm;
        return null === mm.achView ? mm : {
          ...mm,
          achReleasedScopes: null !== (xm = mm.achReleasedScopes) && void 0 !== xm ? xm : [],
          achOwnAll: null !== (Qm = mm.achOwnAll) && void 0 !== Qm ? Qm : null
        }
      }(mm)));
      return Fm.set(Qm, {
        userContext: mm,
        response: Xm
      }), Xm.catch((mm => {
        var xm;
        ! function(mm) {
          mm instanceof nm.d && um.has(mm.httpCode) || mm instanceof Error && Pm.has(mm) || (0, Ym.reportClientError)("uncaught", mm, `achievements_${(0,ym.f)(mm)}`)
        }(mm), (null === (xm = Fm.get(Qm)) || void 0 === xm ? void 0 : xm.response) === Xm && Fm.delete(Qm)
      })), Xm
    }

    function Am(mm) {
      return mm.urlId ? {
        playerUrlId: mm.urlId
      } : {
        playerLowerCaseName: mm.name.toLowerCase()
      }
    }

    function Zm(mm, xm) {
      Jm(mm, Am(xm))
    }

    function km(mm) {
      const {
        userContext: xm,
        isUserContextUpdating: Qm
      } = (0, em.d)(), Xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Om = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, nm = null === mm || void 0 === mm ? void 0 : mm.achScope, gm = null === mm || void 0 === mm ? void 0 : mm.achAll, Ym = mm && Dm(mm), [cm, Km] = (0, am.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [ym, Fm] = (0, am.useState)(0);
      return (0, am.useEffect)((() => {
        const mm = () => {
          Fm((mm => mm + 1))
        };
        return bm.add(mm), () => {
          bm.delete(mm)
        }
      }), []), (0, am.useEffect)((() => {
        if (null === Ym || Qm) return;
        let mm = !0;
        return Km((mm => mm.key === Ym && mm.userContext === xm && "loaded" === mm.state.status ? mm : {
          key: Ym,
          userContext: xm,
          state: {
            status: "loading"
          }
        })), Jm(xm, {
          playerUrlId: Xm,
          playerLowerCaseName: Om,
          achScope: nm,
          achAll: gm
        }).then((Qm => {
          mm && Km({
            key: Ym,
            userContext: xm,
            state: {
              status: "loaded",
              response: Qm
            }
          })
        })).catch((Qm => {
          console.error("Failed to load player achievements", Qm), mm && Km({
            key: Ym,
            userContext: xm,
            state: {
              status: "failed"
            }
          })
        })), () => {
          mm = !1
        }
      }), [Ym, Qm, xm, ym]), cm.key === Ym ? cm.state : {
        status: "loading"
      }
    }
  },
  42480: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      g: () => Ym,
      j: () => ym,
      n: () => cm,
      o: () => nm,
      q: () => gm
    });
    var am = Qm(42432),
      Xm = Qm(5268),
      Om = Qm(5261);

    function nm(mm) {
      return mm.achRecent.length > 0 || mm.achSets.some((mm => mm.achUnlocked > 0))
    }

    function gm(mm, xm) {
      var Qm;
      return xm || (null !== (Qm = mm.achXp) && void 0 !== Qm ? Qm : 0) > 0 || nm(mm)
    }

    function Ym(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am.f;
      const nm = [],
        gm = [];
      let Ym = 0;
      for (const am of mm) {
        const mm = Qm.getDefinition(am);
        mm && Qm.givesClaimAt(am, xm) && (Qm.isClaimableIn(am, []) ? (nm.push(am), Ym += (0, Xm.X)(mm)) : gm.push((0, Om.m)(am).scope))
      }
      if (0 === nm.length && 0 === gm.length) return null;
      const cm = new Set(gm);
      return {
        keys: nm,
        xp: Ym,
        inGames: gm.length,
        inGameScope: 1 === cm.size ? [...cm][0] : null
      }
    }

    function cm(mm) {
      return mm.achSets.filter((mm => mm.achScope !== Xm._ && mm.achUnlocked > 0)).sort(((mm, xm) => xm.achUnlocked - mm.achUnlocked || xm.achUnlocked / xm.achTotal - mm.achUnlocked / mm.achTotal))
    }
    const Km = 4;

    function ym(mm) {
      return mm > Km + 1 ? Km : mm
    }

    function em(mm) {
      return mm.achRecent.filter((xm => null === xm.achKey || !mm.achShowcase.includes(xm.achKey)))
    }
  },
  42005: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      f: () => Vm,
      j: () => bm,
      n: () => ym
    });
    var am = Qm(39912);
    const Xm = !1,
      Om = 12e3,
      nm = 101,
      gm = am.c,
      Ym = (() => {
        const mm = (Om / 1e3) ** (1 / (nm - 2)),
          xm = 1e3 / gm,
          Qm = [0, 0];
        for (let am = 2; am <= nm; am++) Qm.push(Qm[am - 1] + Math.round(xm * mm ** (am - 2)) * gm);
        return Qm
      })();

    function cm(mm) {
      return mm < nm ? Ym[mm + 1] - Ym[mm] : Om
    }

    function Km(mm) {
      return mm <= nm ? Ym[Math.max(mm, 1)] : Ym[nm] + (mm - nm) * Om
    }

    function ym(mm) {
      let xm;
      if (mm >= Ym[nm]) xm = nm + Math.floor((mm - Ym[nm]) / Om);
      else
        for (xm = 1; Ym[xm + 1] <= mm;) xm++;
      return {
        level: xm,
        xpIntoLevel: mm - Km(xm),
        xpForNextLevel: cm(xm)
      }
    }
    const em = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Fm = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function bm(mm) {
      return Fm[function(mm) {
        var xm;
        return (null !== (xm = em.findLast((xm => {
          let [, Qm] = xm;
          return mm >= Qm
        }))) && void 0 !== xm ? xm : em[0])[0]
      }(mm)]
    }
    const Vm = "trophy"
  },
  42465: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym,
      g: () => gm,
      j: () => em,
      l: () => cm,
      p: () => Fm
    });
    var am = Qm(123),
      Xm = Qm(5261),
      Om = Qm(5268),
      nm = Qm(5256);
    const gm = 3,
      Ym = 64,
      cm = 20,
      Km = 64,
      ym = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function em() {
      return {
        unlocks: (0, am.d)(),
        claims: (0, am.d)(),
        counters: (0, am.d)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, am.d)(),
        companions: (0, am.d)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, am.d)(),
        schema: ym,
        unknownFields: (0, am.d)()
      }
    }

    function Fm(mm) {
      const xm = new Set(mm.filter((mm => {
          var xm;
          return "string" === typeof mm && (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Om._
        }))),
        Qm = nm.f.filter((mm => xm.has(mm)));
      return [...new Set([...Qm, ...xm])].slice(0, Km)
    }
  },
  39912: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = 10
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);