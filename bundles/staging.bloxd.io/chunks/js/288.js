export const id = 288;
export const ids = [287, 288, 308];
export const modules = {
  41531: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => AE,
      f: () => LE,
      i: () => eE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(4435),
      lE = XE(41542),
      UE = XE(41570),
      DE = XE(1530),
      qE = XE(41536),
      CE = XE(41565),
      IE = XE(1412);

    function cE(EE) {
      let {
        achievementKey: mE,
        unlockedAt: XE
      } = EE;
      const {
        t: uE,
        selectedLanguage: OE
      } = (0, DE.F)(), UE = (0, pE.f)(mE), cE = lE.h.getDefinition(mE);
      if (!UE || !cE) return null;
      const LE = null === XE ? cE.title : `${cE.title}\n${uE("achievements:unlockedOn",{date:(0,CE.c)(OE.code,XE)})}`;
      return (0, IE.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: LE,
        children: (0, IE.jsx)(qE.d, {
          scope: UE.scope,
          id: UE.name,
          locked: !1
        })
      })
    }

    function LE(EE) {
      var mE;
      let {
        unlock: XE,
        onPick: uE
      } = EE;
      const {
        t: OE
      } = (0, DE.F)(), pE = null === XE.achKey ? null : lE.h.getDefinition(XE.achKey);
      if (null !== XE.achKey && !pE) return null;
      const UE = null !== XE.achKey ? (0, IE.jsx)(cE, {
        achievementKey: XE.achKey,
        unlockedAt: XE.achUnlockedAt
      }) : (0, IE.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: OE("achievements:secretTitle"),
        children: (0, IE.jsx)(ME, {
          scope: XE.achScope
        })
      });
      return uE ? (0, IE.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (mE = null === pE || void 0 === pE ? void 0 : pE.title) && void 0 !== mE ? mE : OE("achievements:secretTitle"),
        onClick: uE,
        children: UE
      }) : UE
    }

    function ME(EE) {
      let {
        scope: mE
      } = EE;
      return (0, IE.jsx)(qE.d, {
        scope: mE,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function eE(EE) {
      return lE.h.getKnownKeys(EE)
    }

    function AE(EE) {
      let {
        showcase: mE,
        compact: XE = !1,
        showsEmptySlots: uE = !1,
        onPick: pE
      } = EE;
      const DE = eE(mE);
      return (0, IE.jsx)("div", {
        className: OE()("AchievementShowcaseBanner", {
          Compact: XE
        }),
        children: Array.from({
          length: uE ? UE.c : DE.length
        }, ((EE, mE) => {
          const uE = mE < DE.length ? DE[mE] : null,
            UE = null === uE ? null : lE.h.getDefinition(uE),
            qE = (0, IE.jsxs)(IE.Fragment, {
              children: [null !== uE && (0, IE.jsx)(cE, {
                achievementKey: uE,
                unlockedAt: null
              }), !XE && UE && (0, IE.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: UE.title
              })]
            });
          return pE && null !== uE && UE ? (0, IE.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": UE.title,
            onClick: () => {
              pE(uE)
            },
            children: qE
          }, uE) : (0, IE.jsx)("div", {
            className: OE()("AchievementShowcaseSlot", {
              Empty: null === UE
            }),
            children: qE
          }, null !== uE && void 0 !== uE ? uE : `empty${mE}`)
        }))
      })
    }
  },
  41520: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      ProfileCardAchievements: () => cE,
      default: () => IE
    });
    XE(41524);
    var uE = XE(41164),
      OE = XE(1530),
      pE = XE(1897),
      lE = XE(41531),
      UE = XE(41565),
      DE = XE(41578),
      qE = XE(41582),
      CE = XE(1412);

    function IE(EE) {
      let {
        player: mE
      } = EE;
      const XE = (0, DE.usePlayerAchievements)((0, DE.getPlayerAchievementsRequest)(mE));
      return "loaded" === XE.status && null !== XE.response.achView && (0, qE.r)(XE.response.achView, !1) ? (0, CE.jsx)(cE, {
        view: XE.response.achView
      }) : null
    }

    function cE(EE) {
      var mE;
      let {
        view: XE
      } = EE;
      const {
        t: DE,
        selectedLanguage: qE
      } = (0, OE.F)();
      if (!uE.e && 0 === XE.achShowcase.length) return null;
      const IE = (0, uE.p)(null !== (mE = XE.achXp) && void 0 !== mE ? mE : 0);
      return (0, CE.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [uE.e && (0, CE.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, UE.V)(DE, qE.code, IE),
          style: {
            color: (0, uE.l)(IE.level)
          },
          children: [(0, CE.jsx)(pE.d, {
            name: "trophy"
          }), DE("achievements:accountLevel", {
            level: IE.level.toLocaleString(qE.code)
          })]
        }), (0, CE.jsx)(lE.b, {
          showcase: XE.achShowcase,
          compact: !0
        })]
      })
    }
  },
  41578: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      getPlayerAchievementsRequest: () => yE,
      invalidatePlayerAchievements: () => eE,
      prefetchPlayerAchievements: () => bE,
      usePlayerAchievements: () => HE
    });
    var uE = XE(86),
      OE = XE(2246),
      pE = XE.n(OE),
      lE = XE(739),
      UE = XE(756),
      DE = XE(2433),
      qE = XE(2032),
      CE = XE(2266),
      IE = XE(2260),
      cE = XE(1441);
    const LE = new(pE())({
        ttl: 6e4,
        max: 100
      }),
      ME = new Set;

    function eE() {
      LE.clear();
      for (const EE of ME) EE()
    }

    function AE(EE) {
      var mE, XE, uE;
      return `${null!==(mE=EE.playerUrlId)&&void 0!==mE?mE:""}|${null!==(XE=EE.playerLowerCaseName)&&void 0!==XE?XE:""}|${null!==(uE=EE.achScope)&&void 0!==uE?uE:""}|${!0===EE.achAll}`
    }
    const PE = new Set([420, 435]),
      oE = new WeakSet;
    const JE = 1500;

    function TE(EE, mE) {
      const XE = AE(mE),
        uE = LE.get(XE);
      if ((null === uE || void 0 === uE ? void 0 : uE.userContext) === EE) return uE.response;
      const OE = async function(EE, mE) {
        try {
          return await EE()
        } catch (uE) {
          var XE;
          if (!(uE instanceof lE.d) || 429 !== uE.httpCode) throw uE;
          if (await (0, UE.N)((0, CE.j)(Math.max(JE, null !== (XE = uE.retryAfterMs) && void 0 !== XE ? XE : 0))), !mE()) throw oE.add(uE), uE;
          return EE()
        }
      }((() => qE.b.makeSocialApiRequest("/social/get-player-achievements", EE, mE)), (() => {
        var EE;
        return (null === (EE = LE.get(XE)) || void 0 === EE ? void 0 : EE.response) === OE
      })).then((EE => function(EE) {
        var mE, XE;
        return null === EE.achView ? EE : {
          ...EE,
          achReleasedScopes: null !== (mE = EE.achReleasedScopes) && void 0 !== mE ? mE : [],
          achOwnAll: null !== (XE = EE.achOwnAll) && void 0 !== XE ? XE : null
        }
      }(EE)));
      return LE.set(XE, {
        userContext: EE,
        response: OE
      }), OE.catch((EE => {
        var mE;
        ! function(EE) {
          EE instanceof lE.d && PE.has(EE.httpCode) || EE instanceof Error && oE.has(EE) || (0, DE.reportClientError)("uncaught", EE, `achievements_${(0,IE.j)(EE)}`)
        }(EE), (null === (mE = LE.get(XE)) || void 0 === mE ? void 0 : mE.response) === OE && LE.delete(XE)
      })), OE
    }

    function yE(EE) {
      return EE.urlId ? {
        playerUrlId: EE.urlId
      } : {
        playerLowerCaseName: EE.name.toLowerCase()
      }
    }

    function bE(EE, mE) {
      TE(EE, yE(mE))
    }

    function HE(EE) {
      const {
        userContext: mE,
        isUserContextUpdating: XE
      } = (0, cE.d)(), OE = null === EE || void 0 === EE ? void 0 : EE.playerUrlId, pE = null === EE || void 0 === EE ? void 0 : EE.playerLowerCaseName, lE = null === EE || void 0 === EE ? void 0 : EE.achScope, UE = null === EE || void 0 === EE ? void 0 : EE.achAll, DE = EE && AE(EE), [qE, CE] = (0, uE.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [IE, LE] = (0, uE.useState)(0);
      return (0, uE.useEffect)((() => {
        const EE = () => {
          LE((EE => EE + 1))
        };
        return ME.add(EE), () => {
          ME.delete(EE)
        }
      }), []), (0, uE.useEffect)((() => {
        if (null === DE || XE) return;
        let EE = !0;
        return CE((EE => EE.key === DE && EE.userContext === mE && "loaded" === EE.state.status ? EE : {
          key: DE,
          userContext: mE,
          state: {
            status: "loading"
          }
        })), TE(mE, {
          playerUrlId: OE,
          playerLowerCaseName: pE,
          achScope: lE,
          achAll: UE
        }).then((XE => {
          EE && CE({
            key: DE,
            userContext: mE,
            state: {
              status: "loaded",
              response: XE
            }
          })
        })).catch((XE => {
          console.error("Failed to load player achievements", XE), EE && CE({
            key: DE,
            userContext: mE,
            state: {
              status: "failed"
            }
          })
        })), () => {
          EE = !1
        }
      }), [DE, XE, mE, IE]), qE.key === DE ? qE.state : {
        status: "loading"
      }
    }
  },
  41582: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => cE,
      h: () => DE,
      k: () => IE,
      l: () => qE,
      n: () => lE,
      r: () => UE
    });
    var uE = XE(41542),
      OE = XE(4444),
      pE = XE(4435);

    function lE(EE) {
      return EE.achRecent.length > 0 || EE.achSets.some((EE => EE.achUnlocked > 0))
    }

    function UE(EE, mE) {
      var XE;
      return mE || (null !== (XE = EE.achXp) && void 0 !== XE ? XE : 0) > 0 || lE(EE)
    }

    function DE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE.h;
      const lE = [],
        UE = [];
      let DE = 0;
      for (const uE of EE) {
        const EE = XE.getDefinition(uE);
        EE && XE.givesClaimAt(uE, mE) && (XE.isClaimableIn(uE, []) ? (lE.push(uE), DE += (0, OE.$)(EE)) : UE.push((0, pE.f)(uE).scope))
      }
      if (0 === lE.length && 0 === UE.length) return null;
      const qE = new Set(UE);
      return {
        keys: lE,
        xp: DE,
        inGames: UE.length,
        inGameScope: 1 === qE.size ? [...qE][0] : null
      }
    }

    function qE(EE) {
      return EE.achSets.filter((EE => EE.achScope !== OE.bb && EE.achUnlocked > 0)).sort(((EE, mE) => mE.achUnlocked - EE.achUnlocked || mE.achUnlocked / mE.achTotal - EE.achUnlocked / EE.achTotal))
    }
    const CE = 4;

    function IE(EE) {
      return EE > CE + 1 ? CE : EE
    }

    function cE(EE) {
      return EE.achRecent.filter((mE => null === mE.achKey || !EE.achShowcase.includes(mE.achKey)))
    }
  },
  41164: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      i: () => eE,
      l: () => ME,
      p: () => IE
    });
    var uE = XE(38971);
    const OE = !1,
      pE = 12e3,
      lE = 101,
      UE = uE.b,
      DE = (() => {
        const EE = (pE / 1e3) ** (1 / (lE - 2)),
          mE = 1e3 / UE,
          XE = [0, 0];
        for (let uE = 2; uE <= lE; uE++) XE.push(XE[uE - 1] + Math.round(mE * EE ** (uE - 2)) * UE);
        return XE
      })();

    function qE(EE) {
      return EE < lE ? DE[EE + 1] - DE[EE] : pE
    }

    function CE(EE) {
      return EE <= lE ? DE[Math.max(EE, 1)] : DE[lE] + (EE - lE) * pE
    }

    function IE(EE) {
      let mE;
      if (EE >= DE[lE]) mE = lE + Math.floor((EE - DE[lE]) / pE);
      else
        for (mE = 1; DE[mE + 1] <= EE;) mE++;
      return {
        level: mE,
        xpIntoLevel: EE - CE(mE),
        xpForNextLevel: qE(mE)
      }
    }
    const cE = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      LE = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function ME(EE) {
      return LE[function(EE) {
        var mE;
        return (null !== (mE = cE.findLast((mE => {
          let [, XE] = mE;
          return EE >= XE
        }))) && void 0 !== mE ? mE : cE[0])[0]
      }(EE)]
    }
    const eE = "trophy"
  },
  41570: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE,
      c: () => UE,
      d: () => cE,
      g: () => qE,
      k: () => LE
    });
    var uE = XE(170),
      OE = XE(4435),
      pE = XE(4444),
      lE = XE(4426);
    const UE = 3,
      DE = 64,
      qE = 20,
      CE = 64,
      IE = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function cE() {
      return {
        unlocks: (0, uE.j)(),
        claims: (0, uE.j)(),
        counters: (0, uE.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, uE.j)(),
        companions: (0, uE.j)(),
        announcedOutOfGame: [],
        schema: IE,
        unknownFields: (0, uE.j)()
      }
    }

    function LE(EE) {
      const mE = new Set(EE.filter((EE => {
          var mE;
          return "string" === typeof EE && (null === (mE = (0, OE.f)(EE)) || void 0 === mE ? void 0 : mE.scope) === pE.bb
        }))),
        XE = lE.e.filter((EE => mE.has(EE)));
      return [...new Set([...XE, ...mE])].slice(0, CE)
    }
  },
  38971: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    const uE = 10
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);