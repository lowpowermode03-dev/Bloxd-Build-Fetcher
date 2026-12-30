export const id = 297;
export const ids = [296, 297, 320];
export const modules = {
  42591: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => tw,
      e: () => mw,
      f: () => Yw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(5183),
      vw = xw(42611),
      Ow = xw(42630),
      Ww = xw(1567),
      Sw = xw(42597),
      Cw = xw(42626),
      Hw = xw(1446);

    function bw(ww) {
      let {
        achievementKey: dw,
        unlockedAt: xw
      } = ww;
      const {
        t: sw,
        selectedLanguage: Kw
      } = (0, Ww.I)(), Ow = (0, ow.k)(dw), bw = vw.h.getDefinition(dw);
      if (!Ow || !bw) return null;
      const mw = null === xw ? bw.title : `${bw.title}\n${sw("achievements:unlockedOn",{date:(0,Cw.c)(Kw.code,xw)})}`;
      return (0, Hw.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: mw,
        children: (0, Hw.jsx)(Sw.c, {
          scope: Ow.scope,
          id: Ow.name,
          locked: !1
        })
      })
    }

    function mw(ww) {
      var dw;
      let {
        unlock: xw,
        onPick: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ww.I)(), ow = null === xw.achKey ? null : vw.h.getDefinition(xw.achKey);
      if (null !== xw.achKey && !ow) return null;
      const Ow = null !== xw.achKey ? (0, Hw.jsx)(bw, {
        achievementKey: xw.achKey,
        unlockedAt: xw.achUnlockedAt
      }) : (0, Hw.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Kw("achievements:secretTitle"),
        children: (0, Hw.jsx)(Dw, {
          scope: xw.achScope
        })
      });
      return sw ? (0, Hw.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (dw = null === ow || void 0 === ow ? void 0 : ow.title) && void 0 !== dw ? dw : Kw("achievements:secretTitle"),
        onClick: sw,
        children: Ow
      }) : Ow
    }

    function Dw(ww) {
      let {
        scope: dw
      } = ww;
      return (0, Hw.jsx)(Sw.c, {
        scope: dw,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Yw(ww) {
      return vw.h.getKnownKeys(ww)
    }

    function tw(ww) {
      let {
        showcase: dw,
        compact: xw = !1,
        showsEmptySlots: sw = !1,
        onPick: ow
      } = ww;
      const Ww = Yw(dw);
      return (0, Hw.jsx)("div", {
        className: Kw()("AchievementShowcaseBanner", {
          Compact: xw
        }),
        children: Array.from({
          length: sw ? Ow.e : Ww.length
        }, ((ww, dw) => {
          const sw = dw < Ww.length ? Ww[dw] : null,
            Ow = null === sw ? null : vw.h.getDefinition(sw),
            Sw = (0, Hw.jsxs)(Hw.Fragment, {
              children: [null !== sw && (0, Hw.jsx)(bw, {
                achievementKey: sw,
                unlockedAt: null
              }), !xw && Ow && (0, Hw.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Ow.title
              })]
            });
          return ow && null !== sw && Ow ? (0, Hw.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Ow.title,
            onClick: () => {
              ow(sw)
            },
            children: Sw
          }, sw) : (0, Hw.jsx)("div", {
            className: Kw()("AchievementShowcaseSlot", {
              Empty: null === Ow
            }),
            children: Sw
          }, null !== sw && void 0 !== sw ? sw : `empty${dw}`)
        }))
      })
    }
  },
  42576: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      ProfileCardAchievements: () => bw,
      default: () => Hw
    });
    xw(42584);
    var sw = xw(42175),
      Kw = xw(1567),
      ow = xw(1943),
      vw = xw(42591),
      Ow = xw(42626),
      Ww = xw(42638),
      Sw = xw(42644),
      Cw = xw(1446);

    function Hw(ww) {
      let {
        player: dw
      } = ww;
      const xw = (0, Ww.usePlayerAchievements)((0, Ww.getPlayerAchievementsRequest)(dw));
      return "loaded" === xw.status && null !== xw.response.achView && (0, Sw.s)(xw.response.achView, !1) ? (0, Cw.jsx)(bw, {
        view: xw.response.achView
      }) : null
    }

    function bw(ww) {
      var dw;
      let {
        view: xw
      } = ww;
      const {
        t: Ww,
        selectedLanguage: Sw
      } = (0, Kw.I)();
      if (!sw.c && 0 === xw.achShowcase.length) return null;
      const Hw = (0, sw.j)(null !== (dw = xw.achXp) && void 0 !== dw ? dw : 0);
      return (0, Cw.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [sw.c && (0, Cw.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Ow.T)(Ww, Sw.code, Hw),
          style: {
            color: (0, sw.f)(Hw.level)
          },
          children: [(0, Cw.jsx)(ow.b, {
            name: "trophy"
          }), Ww("achievements:accountLevel", {
            level: Hw.level.toLocaleString(Sw.code)
          })]
        }), (0, Cw.jsx)(vw.d, {
          showcase: xw.achShowcase,
          compact: !0
        })]
      })
    }
  },
  42638: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      getPlayerAchievementsRequest: () => Nw,
      invalidatePlayerAchievements: () => Yw,
      prefetchPlayerAchievements: () => Pw,
      usePlayerAchievements: () => yw
    });
    var sw = xw(66),
      Kw = xw(2378),
      ow = xw.n(Kw),
      vw = xw(456),
      Ow = xw(476),
      Ww = xw(2606),
      Sw = xw(2100),
      Cw = xw(2394),
      Hw = xw(2388),
      bw = xw(1473);
    const mw = new(ow())({
        ttl: 6e4,
        max: 100
      }),
      Dw = new Set;

    function Yw() {
      mw.clear();
      for (const ww of Dw) ww()
    }

    function tw(ww) {
      var dw, xw, sw;
      return `${null!==(dw=ww.playerUrlId)&&void 0!==dw?dw:""}|${null!==(xw=ww.playerLowerCaseName)&&void 0!==xw?xw:""}|${null!==(sw=ww.achScope)&&void 0!==sw?sw:""}|${!0===ww.achAll}`
    }
    const Mw = new Set([420, 435]),
      nw = new WeakSet;
    const Vw = 1500;

    function Iw(ww, dw) {
      const xw = tw(dw),
        sw = mw.get(xw);
      if ((null === sw || void 0 === sw ? void 0 : sw.userContext) === ww) return sw.response;
      const Kw = async function(ww, dw) {
        try {
          return await ww()
        } catch (sw) {
          var xw;
          if (!(sw instanceof vw.d) || 429 !== sw.httpCode) throw sw;
          if (await (0, Ow.O)((0, Cw.g)(Math.max(Vw, null !== (xw = sw.retryAfterMs) && void 0 !== xw ? xw : 0))), !dw()) throw nw.add(sw), sw;
          return ww()
        }
      }((() => Sw.d.makeSocialApiRequest("/social/get-player-achievements", ww, dw)), (() => {
        var ww;
        return (null === (ww = mw.get(xw)) || void 0 === ww ? void 0 : ww.response) === Kw
      })).then((ww => function(ww) {
        var dw, xw;
        return null === ww.achView ? ww : {
          ...ww,
          achReleasedScopes: null !== (dw = ww.achReleasedScopes) && void 0 !== dw ? dw : [],
          achOwnAll: null !== (xw = ww.achOwnAll) && void 0 !== xw ? xw : null
        }
      }(ww)));
      return mw.set(xw, {
        userContext: ww,
        response: Kw
      }), Kw.catch((ww => {
        var dw;
        ! function(ww) {
          ww instanceof vw.d && Mw.has(ww.httpCode) || ww instanceof Error && nw.has(ww) || (0, Ww.reportClientError)("uncaught", ww, `achievements_${(0,Hw.h)(ww)}`)
        }(ww), (null === (dw = mw.get(xw)) || void 0 === dw ? void 0 : dw.response) === Kw && mw.delete(xw)
      })), Kw
    }

    function Nw(ww) {
      return ww.urlId ? {
        playerUrlId: ww.urlId
      } : {
        playerLowerCaseName: ww.name.toLowerCase()
      }
    }

    function Pw(ww, dw) {
      Iw(ww, Nw(dw))
    }

    function yw(ww) {
      const {
        userContext: dw,
        isUserContextUpdating: xw
      } = (0, bw.b)(), Kw = null === ww || void 0 === ww ? void 0 : ww.playerUrlId, ow = null === ww || void 0 === ww ? void 0 : ww.playerLowerCaseName, vw = null === ww || void 0 === ww ? void 0 : ww.achScope, Ow = null === ww || void 0 === ww ? void 0 : ww.achAll, Ww = ww && tw(ww), [Sw, Cw] = (0, sw.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Hw, mw] = (0, sw.useState)(0);
      return (0, sw.useEffect)((() => {
        const ww = () => {
          mw((ww => ww + 1))
        };
        return Dw.add(ww), () => {
          Dw.delete(ww)
        }
      }), []), (0, sw.useEffect)((() => {
        if (null === Ww || xw) return;
        let ww = !0;
        return Cw((ww => ww.key === Ww && ww.userContext === dw && "loaded" === ww.state.status ? ww : {
          key: Ww,
          userContext: dw,
          state: {
            status: "loading"
          }
        })), Iw(dw, {
          playerUrlId: Kw,
          playerLowerCaseName: ow,
          achScope: vw,
          achAll: Ow
        }).then((xw => {
          ww && Cw({
            key: Ww,
            userContext: dw,
            state: {
              status: "loaded",
              response: xw
            }
          })
        })).catch((xw => {
          console.error("Failed to load player achievements", xw), ww && Cw({
            key: Ww,
            userContext: dw,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ww = !1
        }
      }), [Ww, xw, dw, Hw]), Sw.key === Ww ? Sw.state : {
        status: "loading"
      }
    }
  },
  42644: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw,
      f: () => Ww,
      i: () => Hw,
      m: () => Sw,
      q: () => vw,
      s: () => Ow
    });
    var sw = xw(42611),
      Kw = xw(5185),
      ow = xw(5183);

    function vw(ww) {
      return ww.achRecent.length > 0 || ww.achSets.some((ww => ww.achUnlocked > 0))
    }

    function Ow(ww, dw) {
      var xw;
      return dw || (null !== (xw = ww.achXp) && void 0 !== xw ? xw : 0) > 0 || vw(ww)
    }

    function Ww(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sw.h;
      const vw = [],
        Ow = [];
      let Ww = 0;
      for (const sw of ww) {
        const ww = xw.getDefinition(sw);
        ww && xw.givesClaimAt(sw, dw) && (xw.isClaimableIn(sw, []) ? (vw.push(sw), Ww += (0, Kw.pb)(ww)) : Ow.push((0, ow.k)(sw).scope))
      }
      if (0 === vw.length && 0 === Ow.length) return null;
      const Sw = new Set(Ow);
      return {
        keys: vw,
        xp: Ww,
        inGames: Ow.length,
        inGameScope: 1 === Sw.size ? [...Sw][0] : null
      }
    }

    function Sw(ww) {
      return ww.achSets.filter((ww => ww.achScope !== Kw.vb && ww.achUnlocked > 0)).sort(((ww, dw) => dw.achUnlocked - ww.achUnlocked || dw.achUnlocked / dw.achTotal - ww.achUnlocked / ww.achTotal))
    }
    const Cw = 4;

    function Hw(ww) {
      return ww > Cw + 1 ? Cw : ww
    }

    function bw(ww) {
      return ww.achRecent.filter((dw => null === dw.achKey || !ww.achShowcase.includes(dw.achKey)))
    }
  },
  42175: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => Yw,
      f: () => Dw,
      j: () => Hw
    });
    var sw = xw(40047);
    const Kw = !1,
      ow = 12e3,
      vw = 101,
      Ow = sw.c,
      Ww = (() => {
        const ww = (ow / 1e3) ** (1 / (vw - 2)),
          dw = 1e3 / Ow,
          xw = [0, 0];
        for (let sw = 2; sw <= vw; sw++) xw.push(xw[sw - 1] + Math.round(dw * ww ** (sw - 2)) * Ow);
        return xw
      })();

    function Sw(ww) {
      return ww < vw ? Ww[ww + 1] - Ww[ww] : ow
    }

    function Cw(ww) {
      return ww <= vw ? Ww[Math.max(ww, 1)] : Ww[vw] + (ww - vw) * ow
    }

    function Hw(ww) {
      let dw;
      if (ww >= Ww[vw]) dw = vw + Math.floor((ww - Ww[vw]) / ow);
      else
        for (dw = 1; Ww[dw + 1] <= ww;) dw++;
      return {
        level: dw,
        xpIntoLevel: ww - Cw(dw),
        xpForNextLevel: Sw(dw)
      }
    }
    const bw = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      mw = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Dw(ww) {
      return mw[function(ww) {
        var dw;
        return (null !== (dw = bw.findLast((dw => {
          let [, xw] = dw;
          return ww >= xw
        }))) && void 0 !== dw ? dw : bw[0])[0]
      }(ww)]
    }
    const Yw = "trophy"
  },
  42630: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww,
      e: () => Ow,
      f: () => bw,
      i: () => Sw,
      l: () => mw
    });
    var sw = xw(149),
      Kw = xw(5183),
      ow = xw(5185),
      vw = xw(5177);
    const Ow = 3,
      Ww = 64,
      Sw = 20,
      Cw = 64,
      Hw = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function bw() {
      return {
        unlocks: (0, sw.i)(),
        claims: (0, sw.i)(),
        counters: (0, sw.i)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, sw.i)(),
        companions: (0, sw.i)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, sw.i)(),
        schema: Hw,
        unknownFields: (0, sw.i)()
      }
    }

    function mw(ww) {
      const dw = new Set(ww.filter((ww => {
          var dw;
          return "string" === typeof ww && (null === (dw = (0, Kw.k)(ww)) || void 0 === dw ? void 0 : dw.scope) === ow.vb
        }))),
        xw = vw.h.filter((ww => dw.has(ww)));
      return [...new Set([...xw, ...dw])].slice(0, Cw)
    }
  },
  40047: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = 10
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);