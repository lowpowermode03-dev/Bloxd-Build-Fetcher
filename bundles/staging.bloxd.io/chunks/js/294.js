export const id = 294;
export const ids = [293, 294, 315];
export const modules = {
  41903: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Uk,
      d: () => nk,
      f: () => Xk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(4454),
      xk = Gk(41925),
      Hk = Gk(41946),
      Jk = Gk(1424),
      dk = Gk(41908),
      Zk = Gk(41939),
      jk = Gk(1322);

    function Mk(kk) {
      let {
        achievementKey: mk,
        unlockedAt: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: hk
      } = (0, Jk.F)(), Hk = (0, ck.j)(mk), Mk = xk.d.getDefinition(mk);
      if (!Hk || !Mk) return null;
      const nk = null === Gk ? Mk.title : `${Mk.title}\n${Qk("achievements:unlockedOn",{date:(0,Zk.e)(hk.code,Gk)})}`;
      return (0, jk.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: nk,
        children: (0, jk.jsx)(dk.e, {
          scope: Hk.scope,
          id: Hk.name,
          locked: !1
        })
      })
    }

    function nk(kk) {
      var mk;
      let {
        unlock: Gk,
        onPick: Qk
      } = kk;
      const {
        t: hk
      } = (0, Jk.F)(), ck = null === Gk.achKey ? null : xk.d.getDefinition(Gk.achKey);
      if (null !== Gk.achKey && !ck) return null;
      const Hk = null !== Gk.achKey ? (0, jk.jsx)(Mk, {
        achievementKey: Gk.achKey,
        unlockedAt: Gk.achUnlockedAt
      }) : (0, jk.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: hk("achievements:secretTitle"),
        children: (0, jk.jsx)(ek, {
          scope: Gk.achScope
        })
      });
      return Qk ? (0, jk.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (mk = null === ck || void 0 === ck ? void 0 : ck.title) && void 0 !== mk ? mk : hk("achievements:secretTitle"),
        onClick: Qk,
        children: Hk
      }) : Hk
    }

    function ek(kk) {
      let {
        scope: mk
      } = kk;
      return (0, jk.jsx)(dk.e, {
        scope: mk,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Xk(kk) {
      return xk.d.getKnownKeys(kk)
    }

    function Uk(kk) {
      let {
        showcase: mk,
        compact: Gk = !1,
        showsEmptySlots: Qk = !1,
        onPick: ck
      } = kk;
      const Jk = Xk(mk);
      return (0, jk.jsx)("div", {
        className: hk()("AchievementShowcaseBanner", {
          Compact: Gk
        }),
        children: Array.from({
          length: Qk ? Hk.h : Jk.length
        }, ((kk, mk) => {
          const Qk = mk < Jk.length ? Jk[mk] : null,
            Hk = null === Qk ? null : xk.d.getDefinition(Qk),
            dk = (0, jk.jsxs)(jk.Fragment, {
              children: [null !== Qk && (0, jk.jsx)(Mk, {
                achievementKey: Qk,
                unlockedAt: null
              }), !Gk && Hk && (0, jk.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Hk.title
              })]
            });
          return ck && null !== Qk && Hk ? (0, jk.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Hk.title,
            onClick: () => {
              ck(Qk)
            },
            children: dk
          }, Qk) : (0, jk.jsx)("div", {
            className: hk()("AchievementShowcaseSlot", {
              Empty: null === Hk
            }),
            children: dk
          }, null !== Qk && void 0 !== Qk ? Qk : `empty${mk}`)
        }))
      })
    }
  },
  41892: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      ProfileCardAchievements: () => Mk,
      default: () => jk
    });
    Gk(41897);
    var Qk = Gk(41512),
      hk = Gk(1424),
      ck = Gk(1807),
      xk = Gk(41903),
      Hk = Gk(41939),
      Jk = Gk(41951),
      dk = Gk(41958),
      Zk = Gk(1322);

    function jk(kk) {
      let {
        player: mk
      } = kk;
      const Gk = (0, Jk.usePlayerAchievements)((0, Jk.getPlayerAchievementsRequest)(mk));
      return "loaded" === Gk.status && null !== Gk.response.achView && (0, dk.n)(Gk.response.achView, !1) ? (0, Zk.jsx)(Mk, {
        view: Gk.response.achView
      }) : null
    }

    function Mk(kk) {
      var mk;
      let {
        view: Gk
      } = kk;
      const {
        t: Jk,
        selectedLanguage: dk
      } = (0, hk.F)();
      if (!Qk.c && 0 === Gk.achShowcase.length) return null;
      const jk = (0, Qk.g)(null !== (mk = Gk.achXp) && void 0 !== mk ? mk : 0);
      return (0, Zk.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [Qk.c && (0, Zk.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Hk.Q)(Jk, dk.code, jk),
          style: {
            color: (0, Qk.f)(jk.level)
          },
          children: [(0, Zk.jsx)(ck.c, {
            name: "trophy"
          }), Jk("achievements:accountLevel", {
            level: jk.level.toLocaleString(dk.code)
          })]
        }), (0, Zk.jsx)(xk.b, {
          showcase: Gk.achShowcase,
          compact: !0
        })]
      })
    }
  },
  41951: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      getPlayerAchievementsRequest: () => Ck,
      invalidatePlayerAchievements: () => Xk,
      prefetchPlayerAchievements: () => Rk,
      usePlayerAchievements: () => Pk
    });
    var Qk = Gk(68),
      hk = Gk(2161),
      ck = Gk.n(hk),
      xk = Gk(730),
      Hk = Gk(745),
      Jk = Gk(2349),
      dk = Gk(1958),
      Zk = Gk(2174),
      jk = Gk(2168),
      Mk = Gk(1355);
    const nk = new(ck())({
        ttl: 6e4,
        max: 100
      }),
      ek = new Set;

    function Xk() {
      nk.clear();
      for (const kk of ek) kk()
    }

    function Uk(kk) {
      var mk, Gk, Qk;
      return `${null!==(mk=kk.playerUrlId)&&void 0!==mk?mk:""}|${null!==(Gk=kk.playerLowerCaseName)&&void 0!==Gk?Gk:""}|${null!==(Qk=kk.achScope)&&void 0!==Qk?Qk:""}|${!0===kk.achAll}`
    }
    const gk = new Set([420, 435]),
      lk = new WeakSet;
    const pk = 1500;

    function qk(kk, mk) {
      const Gk = Uk(mk),
        Qk = nk.get(Gk);
      if ((null === Qk || void 0 === Qk ? void 0 : Qk.userContext) === kk) return Qk.response;
      const hk = async function(kk, mk) {
        try {
          return await kk()
        } catch (Qk) {
          var Gk;
          if (!(Qk instanceof xk.b) || 429 !== Qk.httpCode) throw Qk;
          if (await (0, Hk.L)((0, Zk.f)(Math.max(pk, null !== (Gk = Qk.retryAfterMs) && void 0 !== Gk ? Gk : 0))), !mk()) throw lk.add(Qk), Qk;
          return kk()
        }
      }((() => dk.b.makeSocialApiRequest("/social/get-player-achievements", kk, mk)), (() => {
        var kk;
        return (null === (kk = nk.get(Gk)) || void 0 === kk ? void 0 : kk.response) === hk
      })).then((kk => function(kk) {
        var mk, Gk;
        return null === kk.achView ? kk : {
          ...kk,
          achReleasedScopes: null !== (mk = kk.achReleasedScopes) && void 0 !== mk ? mk : [],
          achOwnAll: null !== (Gk = kk.achOwnAll) && void 0 !== Gk ? Gk : null
        }
      }(kk)));
      return nk.set(Gk, {
        userContext: kk,
        response: hk
      }), hk.catch((kk => {
        var mk;
        ! function(kk) {
          kk instanceof xk.b && gk.has(kk.httpCode) || kk instanceof Error && lk.has(kk) || (0, Jk.reportClientError)("uncaught", kk, `achievements_${(0,jk.h)(kk)}`)
        }(kk), (null === (mk = nk.get(Gk)) || void 0 === mk ? void 0 : mk.response) === hk && nk.delete(Gk)
      })), hk
    }

    function Ck(kk) {
      return kk.urlId ? {
        playerUrlId: kk.urlId
      } : {
        playerLowerCaseName: kk.name.toLowerCase()
      }
    }

    function Rk(kk, mk) {
      qk(kk, Ck(mk))
    }

    function Pk(kk) {
      const {
        userContext: mk,
        isUserContextUpdating: Gk
      } = (0, Mk.b)(), hk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, ck = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, xk = null === kk || void 0 === kk ? void 0 : kk.achScope, Hk = null === kk || void 0 === kk ? void 0 : kk.achAll, Jk = kk && Uk(kk), [dk, Zk] = (0, Qk.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [jk, nk] = (0, Qk.useState)(0);
      return (0, Qk.useEffect)((() => {
        const kk = () => {
          nk((kk => kk + 1))
        };
        return ek.add(kk), () => {
          ek.delete(kk)
        }
      }), []), (0, Qk.useEffect)((() => {
        if (null === Jk || Gk) return;
        let kk = !0;
        return Zk((kk => kk.key === Jk && kk.userContext === mk && "loaded" === kk.state.status ? kk : {
          key: Jk,
          userContext: mk,
          state: {
            status: "loading"
          }
        })), qk(mk, {
          playerUrlId: hk,
          playerLowerCaseName: ck,
          achScope: xk,
          achAll: Hk
        }).then((Gk => {
          kk && Zk({
            key: Jk,
            userContext: mk,
            state: {
              status: "loaded",
              response: Gk
            }
          })
        })).catch((Gk => {
          console.error("Failed to load player achievements", Gk), kk && Zk({
            key: Jk,
            userContext: mk,
            state: {
              status: "failed"
            }
          })
        })), () => {
          kk = !1
        }
      }), [Jk, Gk, mk, jk]), dk.key === Jk ? dk.state : {
        status: "loading"
      }
    }
  },
  41958: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      e: () => Jk,
      f: () => jk,
      i: () => dk,
      k: () => xk,
      n: () => Hk
    });
    var Qk = Gk(41925),
      hk = Gk(4458),
      ck = Gk(4454);

    function xk(kk) {
      return kk.achRecent.length > 0 || kk.achSets.some((kk => kk.achUnlocked > 0))
    }

    function Hk(kk, mk) {
      var Gk;
      return mk || (null !== (Gk = kk.achXp) && void 0 !== Gk ? Gk : 0) > 0 || xk(kk)
    }

    function Jk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qk.d;
      const xk = [],
        Hk = [];
      let Jk = 0;
      for (const Qk of kk) {
        const kk = Gk.getDefinition(Qk);
        kk && Gk.givesClaimAt(Qk, mk) && (Gk.isClaimableIn(Qk, []) ? (xk.push(Qk), Jk += (0, hk.Y)(kk)) : Hk.push((0, ck.j)(Qk).scope))
      }
      if (0 === xk.length && 0 === Hk.length) return null;
      const dk = new Set(Hk);
      return {
        keys: xk,
        xp: Jk,
        inGames: Hk.length,
        inGameScope: 1 === dk.size ? [...dk][0] : null
      }
    }

    function dk(kk) {
      return kk.achSets.filter((kk => kk.achScope !== hk.cb && kk.achUnlocked > 0)).sort(((kk, mk) => mk.achUnlocked - kk.achUnlocked || mk.achUnlocked / mk.achTotal - kk.achUnlocked / kk.achTotal))
    }
    const Zk = 4;

    function jk(kk) {
      return kk > Zk + 1 ? Zk : kk
    }

    function Mk(kk) {
      return kk.achRecent.filter((mk => null === mk.achKey || !kk.achShowcase.includes(mk.achKey)))
    }
  },
  41512: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      d: () => Xk,
      f: () => ek,
      g: () => jk
    });
    var Qk = Gk(39283);
    const hk = !1,
      ck = 12e3,
      xk = 101,
      Hk = Qk.b,
      Jk = (() => {
        const kk = (ck / 1e3) ** (1 / (xk - 2)),
          mk = 1e3 / Hk,
          Gk = [0, 0];
        for (let Qk = 2; Qk <= xk; Qk++) Gk.push(Gk[Qk - 1] + Math.round(mk * kk ** (Qk - 2)) * Hk);
        return Gk
      })();

    function dk(kk) {
      return kk < xk ? Jk[kk + 1] - Jk[kk] : ck
    }

    function Zk(kk) {
      return kk <= xk ? Jk[Math.max(kk, 1)] : Jk[xk] + (kk - xk) * ck
    }

    function jk(kk) {
      let mk;
      if (kk >= Jk[xk]) mk = xk + Math.floor((kk - Jk[xk]) / ck);
      else
        for (mk = 1; Jk[mk + 1] <= kk;) mk++;
      return {
        level: mk,
        xpIntoLevel: kk - Zk(mk),
        xpForNextLevel: dk(mk)
      }
    }
    const Mk = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      nk = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function ek(kk) {
      return nk[function(kk) {
        var mk;
        return (null !== (mk = Mk.findLast((mk => {
          let [, Gk] = mk;
          return kk >= Gk
        }))) && void 0 !== mk ? mk : Mk[0])[0]
      }(kk)]
    }
    const Xk = "trophy"
  },
  41946: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      h: () => Hk,
      k: () => Mk,
      o: () => dk,
      s: () => nk
    });
    var Qk = Gk(151),
      hk = Gk(4454),
      ck = Gk(4458),
      xk = Gk(4450);
    const Hk = 3,
      Jk = 64,
      dk = 20,
      Zk = 64,
      jk = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Mk() {
      return {
        unlocks: (0, Qk.l)(),
        claims: (0, Qk.l)(),
        counters: (0, Qk.l)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Qk.l)(),
        companions: (0, Qk.l)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, Qk.l)(),
        schema: jk,
        unknownFields: (0, Qk.l)()
      }
    }

    function nk(kk) {
      const mk = new Set(kk.filter((kk => {
          var mk;
          return "string" === typeof kk && (null === (mk = (0, hk.j)(kk)) || void 0 === mk ? void 0 : mk.scope) === ck.cb
        }))),
        Gk = xk.c.filter((kk => mk.has(kk)));
      return [...new Set([...Gk, ...mk])].slice(0, Zk)
    }
  },
  39283: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = 10
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);