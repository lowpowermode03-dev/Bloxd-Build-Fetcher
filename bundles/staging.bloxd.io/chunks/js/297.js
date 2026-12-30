export const id = 297;
export const ids = [296, 297, 320];
export const modules = {
  42504: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => RK,
      d: () => sK,
      g: () => tK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(5207),
      XK = iK(42516),
      VK = iK(42543),
      rK = iK(1496),
      QK = iK(42506),
      WK = iK(42540),
      UK = iK(1368);

    function vK(KK) {
      let {
        achievementKey: wK,
        unlockedAt: iK
      } = KK;
      const {
        t: pK,
        selectedLanguage: aK
      } = (0, rK.C)(), VK = (0, AK.j)(wK), vK = XK.e.getDefinition(wK);
      if (!VK || !vK) return null;
      const sK = null === iK ? vK.title : `${vK.title}\n${pK("achievements:unlockedOn",{date:(0,WK.c)(aK.code,iK)})}`;
      return (0, UK.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: sK,
        children: (0, UK.jsx)(QK.d, {
          scope: VK.scope,
          id: VK.name,
          locked: !1
        })
      })
    }

    function sK(KK) {
      var wK;
      let {
        unlock: iK,
        onPick: pK
      } = KK;
      const {
        t: aK
      } = (0, rK.C)(), AK = null === iK.achKey ? null : XK.e.getDefinition(iK.achKey);
      if (null !== iK.achKey && !AK) return null;
      const VK = null !== iK.achKey ? (0, UK.jsx)(vK, {
        achievementKey: iK.achKey,
        unlockedAt: iK.achUnlockedAt
      }) : (0, UK.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: aK("achievements:secretTitle"),
        children: (0, UK.jsx)(jK, {
          scope: iK.achScope
        })
      });
      return pK ? (0, UK.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (wK = null === AK || void 0 === AK ? void 0 : AK.title) && void 0 !== wK ? wK : aK("achievements:secretTitle"),
        onClick: pK,
        children: VK
      }) : VK
    }

    function jK(KK) {
      let {
        scope: wK
      } = KK;
      return (0, UK.jsx)(QK.d, {
        scope: wK,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function tK(KK) {
      return XK.e.getKnownKeys(KK)
    }

    function RK(KK) {
      let {
        showcase: wK,
        compact: iK = !1,
        showsEmptySlots: pK = !1,
        onPick: AK
      } = KK;
      const rK = tK(wK);
      return (0, UK.jsx)("div", {
        className: aK()("AchievementShowcaseBanner", {
          Compact: iK
        }),
        children: Array.from({
          length: pK ? VK.f : rK.length
        }, ((KK, wK) => {
          const pK = wK < rK.length ? rK[wK] : null,
            VK = null === pK ? null : XK.e.getDefinition(pK),
            QK = (0, UK.jsxs)(UK.Fragment, {
              children: [null !== pK && (0, UK.jsx)(vK, {
                achievementKey: pK,
                unlockedAt: null
              }), !iK && VK && (0, UK.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: VK.title
              })]
            });
          return AK && null !== pK && VK ? (0, UK.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": VK.title,
            onClick: () => {
              AK(pK)
            },
            children: QK
          }, pK) : (0, UK.jsx)("div", {
            className: aK()("AchievementShowcaseSlot", {
              Empty: null === VK
            }),
            children: QK
          }, null !== pK && void 0 !== pK ? pK : `empty${wK}`)
        }))
      })
    }
  },
  42490: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      ProfileCardAchievements: () => vK,
      default: () => UK
    });
    iK(42496);
    var pK = iK(42099),
      aK = iK(1496),
      AK = iK(1884),
      XK = iK(42504),
      VK = iK(42540),
      rK = iK(42552),
      QK = iK(42556),
      WK = iK(1368);

    function UK(KK) {
      let {
        player: wK
      } = KK;
      const iK = (0, rK.usePlayerAchievements)((0, rK.getPlayerAchievementsRequest)(wK));
      return "loaded" === iK.status && null !== iK.response.achView && (0, QK.t)(iK.response.achView, !1) ? (0, WK.jsx)(vK, {
        view: iK.response.achView
      }) : null
    }

    function vK(KK) {
      var wK;
      let {
        view: iK
      } = KK;
      const {
        t: rK,
        selectedLanguage: QK
      } = (0, aK.C)();
      if (!pK.c && 0 === iK.achShowcase.length) return null;
      const UK = (0, pK.f)(null !== (wK = iK.achXp) && void 0 !== wK ? wK : 0);
      return (0, WK.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [pK.c && (0, WK.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, VK.S)(rK, QK.code, UK),
          style: {
            color: (0, pK.e)(UK.level)
          },
          children: [(0, WK.jsx)(AK.b, {
            name: "trophy"
          }), rK("achievements:accountLevel", {
            level: UK.level.toLocaleString(QK.code)
          })]
        }), (0, WK.jsx)(XK.b, {
          showcase: iK.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42552: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      getPlayerAchievementsRequest: () => qK,
      invalidatePlayerAchievements: () => tK,
      prefetchPlayerAchievements: () => gK,
      usePlayerAchievements: () => IK
    });
    var pK = iK(59),
      aK = iK(2255),
      AK = iK.n(aK),
      XK = iK(414),
      VK = iK(430),
      rK = iK(2512),
      QK = iK(2018),
      WK = iK(2277),
      UK = iK(2273),
      vK = iK(1397);
    const sK = new(AK())({
        ttl: 6e4,
        max: 100
      }),
      jK = new Set;

    function tK() {
      sK.clear();
      for (const KK of jK) KK()
    }

    function RK(KK) {
      var wK, iK, pK;
      return `${null!==(wK=KK.playerUrlId)&&void 0!==wK?wK:""}|${null!==(iK=KK.playerLowerCaseName)&&void 0!==iK?iK:""}|${null!==(pK=KK.achScope)&&void 0!==pK?pK:""}|${!0===KK.achAll}`
    }
    const cK = new Set([420, 435]),
      PK = new WeakSet;
    const uK = 1500;

    function YK(KK, wK) {
      const iK = RK(wK),
        pK = sK.get(iK);
      if ((null === pK || void 0 === pK ? void 0 : pK.userContext) === KK) return pK.response;
      const aK = async function(KK, wK) {
        try {
          return await KK()
        } catch (pK) {
          var iK;
          if (!(pK instanceof XK.b) || 429 !== pK.httpCode) throw pK;
          if (await (0, VK.Q)((0, WK.g)(Math.max(uK, null !== (iK = pK.retryAfterMs) && void 0 !== iK ? iK : 0))), !wK()) throw PK.add(pK), pK;
          return KK()
        }
      }((() => QK.e.makeSocialApiRequest("/social/get-player-achievements", KK, wK)), (() => {
        var KK;
        return (null === (KK = sK.get(iK)) || void 0 === KK ? void 0 : KK.response) === aK
      })).then((KK => function(KK) {
        var wK, iK;
        return null === KK.achView ? KK : {
          ...KK,
          achReleasedScopes: null !== (wK = KK.achReleasedScopes) && void 0 !== wK ? wK : [],
          achOwnAll: null !== (iK = KK.achOwnAll) && void 0 !== iK ? iK : null
        }
      }(KK)));
      return sK.set(iK, {
        userContext: KK,
        response: aK
      }), aK.catch((KK => {
        var wK;
        ! function(KK) {
          KK instanceof XK.b && cK.has(KK.httpCode) || KK instanceof Error && PK.has(KK) || (0, rK.reportClientError)("uncaught", KK, `achievements_${(0,UK.i)(KK)}`)
        }(KK), (null === (wK = sK.get(iK)) || void 0 === wK ? void 0 : wK.response) === aK && sK.delete(iK)
      })), aK
    }

    function qK(KK) {
      return KK.urlId ? {
        playerUrlId: KK.urlId
      } : {
        playerLowerCaseName: KK.name.toLowerCase()
      }
    }

    function gK(KK, wK) {
      YK(KK, qK(wK))
    }

    function IK(KK) {
      const {
        userContext: wK,
        isUserContextUpdating: iK
      } = (0, vK.c)(), aK = null === KK || void 0 === KK ? void 0 : KK.playerUrlId, AK = null === KK || void 0 === KK ? void 0 : KK.playerLowerCaseName, XK = null === KK || void 0 === KK ? void 0 : KK.achScope, VK = null === KK || void 0 === KK ? void 0 : KK.achAll, rK = KK && RK(KK), [QK, WK] = (0, pK.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [UK, sK] = (0, pK.useState)(0);
      return (0, pK.useEffect)((() => {
        const KK = () => {
          sK((KK => KK + 1))
        };
        return jK.add(KK), () => {
          jK.delete(KK)
        }
      }), []), (0, pK.useEffect)((() => {
        if (null === rK || iK) return;
        let KK = !0;
        return WK((KK => KK.key === rK && KK.userContext === wK && "loaded" === KK.state.status ? KK : {
          key: rK,
          userContext: wK,
          state: {
            status: "loading"
          }
        })), YK(wK, {
          playerUrlId: aK,
          playerLowerCaseName: AK,
          achScope: XK,
          achAll: VK
        }).then((iK => {
          KK && WK({
            key: rK,
            userContext: wK,
            state: {
              status: "loaded",
              response: iK
            }
          })
        })).catch((iK => {
          console.error("Failed to load player achievements", iK), KK && WK({
            key: rK,
            userContext: wK,
            state: {
              status: "failed"
            }
          })
        })), () => {
          KK = !1
        }
      }), [rK, iK, wK, UK]), QK.key === rK ? QK.state : {
        status: "loading"
      }
    }
  },
  42556: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK,
      f: () => rK,
      j: () => UK,
      n: () => QK,
      p: () => XK,
      t: () => VK
    });
    var pK = iK(42516),
      aK = iK(5213),
      AK = iK(5207);

    function XK(KK) {
      return KK.achRecent.length > 0 || KK.achSets.some((KK => KK.achUnlocked > 0))
    }

    function VK(KK, wK) {
      var iK;
      return wK || (null !== (iK = KK.achXp) && void 0 !== iK ? iK : 0) > 0 || XK(KK)
    }

    function rK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pK.e;
      const XK = [],
        VK = [];
      let rK = 0;
      for (const pK of KK) {
        const KK = iK.getDefinition(pK);
        KK && iK.givesClaimAt(pK, wK) && (iK.isClaimableIn(pK, []) ? (XK.push(pK), rK += (0, aK.Q)(KK)) : VK.push((0, AK.j)(pK).scope))
      }
      if (0 === XK.length && 0 === VK.length) return null;
      const QK = new Set(VK);
      return {
        keys: XK,
        xp: rK,
        inGames: VK.length,
        inGameScope: 1 === QK.size ? [...QK][0] : null
      }
    }

    function QK(KK) {
      return KK.achSets.filter((KK => KK.achScope !== aK.V && KK.achUnlocked > 0)).sort(((KK, wK) => wK.achUnlocked - KK.achUnlocked || wK.achUnlocked / wK.achTotal - KK.achUnlocked / KK.achTotal))
    }
    const WK = 4;

    function UK(KK) {
      return KK > WK + 1 ? WK : KK
    }

    function vK(KK) {
      return KK.achRecent.filter((wK => null === wK.achKey || !KK.achShowcase.includes(wK.achKey)))
    }
  },
  42099: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      d: () => tK,
      e: () => jK,
      f: () => UK
    });
    var pK = iK(39971);
    const aK = !1,
      AK = 12e3,
      XK = 101,
      VK = pK.d,
      rK = (() => {
        const KK = (AK / 1e3) ** (1 / (XK - 2)),
          wK = 1e3 / VK,
          iK = [0, 0];
        for (let pK = 2; pK <= XK; pK++) iK.push(iK[pK - 1] + Math.round(wK * KK ** (pK - 2)) * VK);
        return iK
      })();

    function QK(KK) {
      return KK < XK ? rK[KK + 1] - rK[KK] : AK
    }

    function WK(KK) {
      return KK <= XK ? rK[Math.max(KK, 1)] : rK[XK] + (KK - XK) * AK
    }

    function UK(KK) {
      let wK;
      if (KK >= rK[XK]) wK = XK + Math.floor((KK - rK[XK]) / AK);
      else
        for (wK = 1; rK[wK + 1] <= KK;) wK++;
      return {
        level: wK,
        xpIntoLevel: KK - WK(wK),
        xpForNextLevel: QK(wK)
      }
    }
    const vK = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      sK = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function jK(KK) {
      return sK[function(KK) {
        var wK;
        return (null !== (wK = vK.findLast((wK => {
          let [, iK] = wK;
          return KK >= iK
        }))) && void 0 !== wK ? wK : vK[0])[0]
      }(KK)]
    }
    const tK = "trophy"
  },
  42543: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      f: () => VK,
      g: () => vK,
      j: () => QK,
      l: () => sK
    });
    var pK = iK(137),
      aK = iK(5207),
      AK = iK(5213),
      XK = iK(5201);
    const VK = 3,
      rK = 64,
      QK = 20,
      WK = 64,
      UK = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function vK() {
      return {
        unlocks: (0, pK.f)(),
        claims: (0, pK.f)(),
        counters: (0, pK.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, pK.f)(),
        companions: (0, pK.f)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, pK.f)(),
        schema: UK,
        unknownFields: (0, pK.f)()
      }
    }

    function sK(KK) {
      const wK = new Set(KK.filter((KK => {
          var wK;
          return "string" === typeof KK && (null === (wK = (0, aK.j)(KK)) || void 0 === wK ? void 0 : wK.scope) === AK.V
        }))),
        iK = XK.i.filter((KK => wK.has(KK)));
      return [...new Set([...iK, ...wK])].slice(0, WK)
    }
  },
  39971: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = 10
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);