export const id = 297;
export const ids = [296, 297, 320];
export const modules = {
  42519: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => fh,
      c: () => Th,
      g: () => th
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(5049),
      Oh = Bh(42542),
      vh = Bh(42566),
      Zh = Bh(1467),
      Rh = Bh(42527),
      nh = Bh(42561),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        achievementKey: bh,
        unlockedAt: Bh
      } = hh;
      const {
        t: xh,
        selectedLanguage: Vh
      } = (0, Zh.D)(), vh = (0, kh.q)(bh), Wh = Oh.e.getDefinition(bh);
      if (!vh || !Wh) return null;
      const Th = null === Bh ? Wh.title : `${Wh.title}\n${xh("achievements:unlockedOn",{date:(0,nh.b)(Vh.code,Bh)})}`;
      return (0, oh.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Th,
        children: (0, oh.jsx)(Rh.e, {
          scope: vh.scope,
          id: vh.name,
          locked: !1
        })
      })
    }

    function Th(hh) {
      var bh;
      let {
        unlock: Bh,
        onPick: xh
      } = hh;
      const {
        t: Vh
      } = (0, Zh.D)(), kh = null === Bh.achKey ? null : Oh.e.getDefinition(Bh.achKey);
      if (null !== Bh.achKey && !kh) return null;
      const vh = null !== Bh.achKey ? (0, oh.jsx)(Wh, {
        achievementKey: Bh.achKey,
        unlockedAt: Bh.achUnlockedAt
      }) : (0, oh.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Vh("achievements:secretTitle"),
        children: (0, oh.jsx)(Hh, {
          scope: Bh.achScope
        })
      });
      return xh ? (0, oh.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (bh = null === kh || void 0 === kh ? void 0 : kh.title) && void 0 !== bh ? bh : Vh("achievements:secretTitle"),
        onClick: xh,
        children: vh
      }) : vh
    }

    function Hh(hh) {
      let {
        scope: bh
      } = hh;
      return (0, oh.jsx)(Rh.e, {
        scope: bh,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function th(hh) {
      return Oh.e.getKnownKeys(hh)
    }

    function fh(hh) {
      let {
        showcase: bh,
        compact: Bh = !1,
        showsEmptySlots: xh = !1,
        onPick: kh
      } = hh;
      const Zh = th(bh);
      return (0, oh.jsx)("div", {
        className: Vh()("AchievementShowcaseBanner", {
          Compact: Bh
        }),
        children: Array.from({
          length: xh ? vh.d : Zh.length
        }, ((hh, bh) => {
          const xh = bh < Zh.length ? Zh[bh] : null,
            vh = null === xh ? null : Oh.e.getDefinition(xh),
            Rh = (0, oh.jsxs)(oh.Fragment, {
              children: [null !== xh && (0, oh.jsx)(Wh, {
                achievementKey: xh,
                unlockedAt: null
              }), !Bh && vh && (0, oh.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: vh.title
              })]
            });
          return kh && null !== xh && vh ? (0, oh.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": vh.title,
            onClick: () => {
              kh(xh)
            },
            children: Rh
          }, xh) : (0, oh.jsx)("div", {
            className: Vh()("AchievementShowcaseSlot", {
              Empty: null === vh
            }),
            children: Rh
          }, null !== xh && void 0 !== xh ? xh : `empty${bh}`)
        }))
      })
    }
  },
  42507: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      ProfileCardAchievements: () => Wh,
      default: () => oh
    });
    Bh(42515);
    var xh = Bh(42090),
      Vh = Bh(1467),
      kh = Bh(1835),
      Oh = Bh(42519),
      vh = Bh(42561),
      Zh = Bh(42568),
      Rh = Bh(42577),
      nh = Bh(1364);

    function oh(hh) {
      let {
        player: bh
      } = hh;
      const Bh = (0, Zh.usePlayerAchievements)((0, Zh.getPlayerAchievementsRequest)(bh));
      return "loaded" === Bh.status && null !== Bh.response.achView && (0, Rh.l)(Bh.response.achView, !1) ? (0, nh.jsx)(Wh, {
        view: Bh.response.achView
      }) : null
    }

    function Wh(hh) {
      var bh;
      let {
        view: Bh
      } = hh;
      const {
        t: Zh,
        selectedLanguage: Rh
      } = (0, Vh.D)();
      if (!xh.c && 0 === Bh.achShowcase.length) return null;
      const oh = (0, xh.j)(null !== (bh = Bh.achXp) && void 0 !== bh ? bh : 0);
      return (0, nh.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [xh.c && (0, nh.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, vh.M)(Zh, Rh.code, oh),
          style: {
            color: (0, xh.f)(oh.level)
          },
          children: [(0, nh.jsx)(kh.b, {
            name: "trophy"
          }), Zh("achievements:accountLevel", {
            level: oh.level.toLocaleString(Rh.code)
          })]
        }), (0, nh.jsx)(Oh.b, {
          showcase: Bh.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42568: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      getPlayerAchievementsRequest: () => lh,
      invalidatePlayerAchievements: () => th,
      prefetchPlayerAchievements: () => Ch,
      usePlayerAchievements: () => ih
    });
    var xh = Bh(52),
      Vh = Bh(2185),
      kh = Bh.n(Vh),
      Oh = Bh(395),
      vh = Bh(419),
      Zh = Bh(2419),
      Rh = Bh(1965),
      nh = Bh(2198),
      oh = Bh(2192),
      Wh = Bh(1388);
    const Th = new(kh())({
        ttl: 6e4,
        max: 100
      }),
      Hh = new Set;

    function th() {
      Th.clear();
      for (const hh of Hh) hh()
    }

    function fh(hh) {
      var bh, Bh, xh;
      return `${null!==(bh=hh.playerUrlId)&&void 0!==bh?bh:""}|${null!==(Bh=hh.playerLowerCaseName)&&void 0!==Bh?Bh:""}|${null!==(xh=hh.achScope)&&void 0!==xh?xh:""}|${!0===hh.achAll}`
    }
    const Xh = new Set([420, 435]),
      Kh = new WeakSet;
    const mh = 1500;

    function wh(hh, bh) {
      const Bh = fh(bh),
        xh = Th.get(Bh);
      if ((null === xh || void 0 === xh ? void 0 : xh.userContext) === hh) return xh.response;
      const Vh = async function(hh, bh) {
        try {
          return await hh()
        } catch (xh) {
          var Bh;
          if (!(xh instanceof Oh.d) || 429 !== xh.httpCode) throw xh;
          if (await (0, vh.P)((0, nh.g)(Math.max(mh, null !== (Bh = xh.retryAfterMs) && void 0 !== Bh ? Bh : 0))), !bh()) throw Kh.add(xh), xh;
          return hh()
        }
      }((() => Rh.c.makeSocialApiRequest("/social/get-player-achievements", hh, bh)), (() => {
        var hh;
        return (null === (hh = Th.get(Bh)) || void 0 === hh ? void 0 : hh.response) === Vh
      })).then((hh => function(hh) {
        var bh, Bh;
        return null === hh.achView ? hh : {
          ...hh,
          achReleasedScopes: null !== (bh = hh.achReleasedScopes) && void 0 !== bh ? bh : [],
          achOwnAll: null !== (Bh = hh.achOwnAll) && void 0 !== Bh ? Bh : null
        }
      }(hh)));
      return Th.set(Bh, {
        userContext: hh,
        response: Vh
      }), Vh.catch((hh => {
        var bh;
        ! function(hh) {
          hh instanceof Oh.d && Xh.has(hh.httpCode) || hh instanceof Error && Kh.has(hh) || (0, Zh.reportClientError)("uncaught", hh, `achievements_${(0,oh.g)(hh)}`)
        }(hh), (null === (bh = Th.get(Bh)) || void 0 === bh ? void 0 : bh.response) === Vh && Th.delete(Bh)
      })), Vh
    }

    function lh(hh) {
      return hh.urlId ? {
        playerUrlId: hh.urlId
      } : {
        playerLowerCaseName: hh.name.toLowerCase()
      }
    }

    function Ch(hh, bh) {
      wh(hh, lh(bh))
    }

    function ih(hh) {
      const {
        userContext: bh,
        isUserContextUpdating: Bh
      } = (0, Wh.e)(), Vh = null === hh || void 0 === hh ? void 0 : hh.playerUrlId, kh = null === hh || void 0 === hh ? void 0 : hh.playerLowerCaseName, Oh = null === hh || void 0 === hh ? void 0 : hh.achScope, vh = null === hh || void 0 === hh ? void 0 : hh.achAll, Zh = hh && fh(hh), [Rh, nh] = (0, xh.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [oh, Th] = (0, xh.useState)(0);
      return (0, xh.useEffect)((() => {
        const hh = () => {
          Th((hh => hh + 1))
        };
        return Hh.add(hh), () => {
          Hh.delete(hh)
        }
      }), []), (0, xh.useEffect)((() => {
        if (null === Zh || Bh) return;
        let hh = !0;
        return nh((hh => hh.key === Zh && hh.userContext === bh && "loaded" === hh.state.status ? hh : {
          key: Zh,
          userContext: bh,
          state: {
            status: "loading"
          }
        })), wh(bh, {
          playerUrlId: Vh,
          playerLowerCaseName: kh,
          achScope: Oh,
          achAll: vh
        }).then((Bh => {
          hh && nh({
            key: Zh,
            userContext: bh,
            state: {
              status: "loaded",
              response: Bh
            }
          })
        })).catch((Bh => {
          console.error("Failed to load player achievements", Bh), hh && nh({
            key: Zh,
            userContext: bh,
            state: {
              status: "failed"
            }
          })
        })), () => {
          hh = !1
        }
      }), [Zh, Bh, bh, oh]), Rh.key === Zh ? Rh.state : {
        status: "loading"
      }
    }
  },
  42577: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Wh,
      d: () => Zh,
      e: () => oh,
      f: () => Rh,
      h: () => Oh,
      l: () => vh
    });
    var xh = Bh(42542),
      Vh = Bh(5052),
      kh = Bh(5049);

    function Oh(hh) {
      return hh.achRecent.length > 0 || hh.achSets.some((hh => hh.achUnlocked > 0))
    }

    function vh(hh, bh) {
      var Bh;
      return bh || (null !== (Bh = hh.achXp) && void 0 !== Bh ? Bh : 0) > 0 || Oh(hh)
    }

    function Zh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh.e;
      const Oh = [],
        vh = [];
      let Zh = 0;
      for (const xh of hh) {
        const hh = Bh.getDefinition(xh);
        hh && Bh.givesClaimAt(xh, bh) && (Bh.isClaimableIn(xh, []) ? (Oh.push(xh), Zh += (0, Vh.mb)(hh)) : vh.push((0, kh.q)(xh).scope))
      }
      if (0 === Oh.length && 0 === vh.length) return null;
      const Rh = new Set(vh);
      return {
        keys: Oh,
        xp: Zh,
        inGames: vh.length,
        inGameScope: 1 === Rh.size ? [...Rh][0] : null
      }
    }

    function Rh(hh) {
      return hh.achSets.filter((hh => hh.achScope !== Vh.qb && hh.achUnlocked > 0)).sort(((hh, bh) => bh.achUnlocked - hh.achUnlocked || bh.achUnlocked / bh.achTotal - hh.achUnlocked / hh.achTotal))
    }
    const nh = 4;

    function oh(hh) {
      return hh > nh + 1 ? nh : hh
    }

    function Wh(hh) {
      return hh.achRecent.filter((bh => null === bh.achKey || !hh.achShowcase.includes(bh.achKey)))
    }
  },
  42090: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      e: () => th,
      f: () => Hh,
      j: () => oh
    });
    var xh = Bh(39936);
    const Vh = !1,
      kh = 12e3,
      Oh = 101,
      vh = xh.c,
      Zh = (() => {
        const hh = (kh / 1e3) ** (1 / (Oh - 2)),
          bh = 1e3 / vh,
          Bh = [0, 0];
        for (let xh = 2; xh <= Oh; xh++) Bh.push(Bh[xh - 1] + Math.round(bh * hh ** (xh - 2)) * vh);
        return Bh
      })();

    function Rh(hh) {
      return hh < Oh ? Zh[hh + 1] - Zh[hh] : kh
    }

    function nh(hh) {
      return hh <= Oh ? Zh[Math.max(hh, 1)] : Zh[Oh] + (hh - Oh) * kh
    }

    function oh(hh) {
      let bh;
      if (hh >= Zh[Oh]) bh = Oh + Math.floor((hh - Zh[Oh]) / kh);
      else
        for (bh = 1; Zh[bh + 1] <= hh;) bh++;
      return {
        level: bh,
        xpIntoLevel: hh - nh(bh),
        xpForNextLevel: Rh(bh)
      }
    }
    const Wh = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Th = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Hh(hh) {
      return Th[function(hh) {
        var bh;
        return (null !== (bh = Wh.findLast((bh => {
          let [, Bh] = bh;
          return hh >= Bh
        }))) && void 0 !== bh ? bh : Wh[0])[0]
      }(hh)]
    }
    const th = "trophy"
  },
  42566: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      d: () => vh,
      g: () => Wh,
      h: () => Rh,
      i: () => Th
    });
    var xh = Bh(119),
      Vh = Bh(5049),
      kh = Bh(5052),
      Oh = Bh(5042);
    const vh = 3,
      Zh = 64,
      Rh = 20,
      nh = 64,
      oh = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Wh() {
      return {
        unlocks: (0, xh.f)(),
        claims: (0, xh.f)(),
        counters: (0, xh.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, xh.f)(),
        companions: (0, xh.f)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, xh.f)(),
        schema: oh,
        unknownFields: (0, xh.f)()
      }
    }

    function Th(hh) {
      const bh = new Set(hh.filter((hh => {
          var bh;
          return "string" === typeof hh && (null === (bh = (0, Vh.q)(hh)) || void 0 === bh ? void 0 : bh.scope) === kh.qb
        }))),
        Bh = Oh.f.filter((hh => bh.has(hh)));
      return [...new Set([...Bh, ...bh])].slice(0, nh)
    }
  },
  39936: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = 10
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);