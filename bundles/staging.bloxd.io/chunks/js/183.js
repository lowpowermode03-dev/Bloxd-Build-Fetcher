export const id = 183;
export const ids = [183];
export const modules = {
  10082: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Sk
    });
    var Qk = Gk(68),
      hk = Gk(1991),
      ck = Gk(763),
      xk = Gk(2579),
      Hk = Gk(1298),
      Jk = Gk(7534),
      dk = Gk(1424),
      Zk = Gk(1807),
      jk = Gk(1922),
      Mk = Gk(1976),
      nk = Gk(1913),
      ek = Gk(6983),
      Xk = Gk(1355),
      Uk = Gk(1291),
      gk = Gk.n(Uk),
      lk = Gk(1513),
      pk = Gk(1500),
      qk = Gk(2902),
      Ck = Gk(10086),
      Rk = Gk(1322);
    const Pk = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      Lk = Object.keys(Pk);

    function ik(kk) {
      let {
        hidden: mk,
        setHidden: Gk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)(), [ck, xk] = (0, Qk.useState)(!1), Hk = (0, Qk.useRef)(null), Jk = (0, Qk.useRef)(null), jk = (0, Qk.useCallback)((() => {
        xk(!1)
      }), []);
      (0, qk.d)(Hk, jk), (0, lk.w)("popup", Jk, jk, ck), (0, Qk.useEffect)((() => {
        if (!ck) return;
        const kk = kk => {
          "Escape" === kk.key && (kk.stopPropagation(), jk())
        };
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), [ck, jk]);
      return (0, Rk.jsxs)("div", {
        ref: Hk,
        className: "FriendsFeedFilter",
        onClick: kk => {
          kk.target === kk.currentTarget && xk(!ck)
        },
        children: [(0, Rk.jsxs)(nk.d, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: ck,
          onClick: () => {
            xk(!ck)
          },
          children: [hk("friendsFeed:filter"), (0, Rk.jsx)(Zk.c, {
            name: ck ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), ck && (0, Rk.jsx)(pk.c, {
          level: 3,
          surface: "raised",
          ref: Jk,
          className: "FriendsFeedFilterMenu",
          children: Lk.map((kk => (0, Rk.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, Rk.jsxs)("span", {
              className: gk()("FriendsFeedFilterTick", !mk.has(kk) && "FriendsFeedFilterTickChecked"),
              children: [(0, Rk.jsx)("input", {
                type: "checkbox",
                checked: !mk.has(kk),
                onChange: () => {
                  (kk => {
                    const Qk = new Set(mk);
                    Qk.has(kk) ? Qk.delete(kk) : Qk.add(kk), Gk(Qk)
                  })(kk)
                }
              }), (0, Rk.jsx)(Zk.c, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, Rk.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${kk}`,
              children: (0, Rk.jsx)(Zk.c, {
                name: Ck.g[kk]
              })
            }), (0, Rk.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: hk(Pk[kk])
            })]
          }, kk)))
        })]
      })
    }
    var Ik = Gk(10094);
    const Tk = new Set,
      vk = (0, Qk.lazy)((() => (0, Ik.d)().then((kk => ({
        default: kk.FriendsFeedList
      })))));

    function Sk() {
      const {
        t: kk
      } = (0, dk.F)(), mk = (0, Mk.useNavigatePreserveSearch)(), Gk = (0, hk.n)(), {
        userContext: Uk,
        isUserContextUpdating: gk
      } = (0, Xk.b)(), {
        feed: lk,
        answer: pk,
        refetch: qk
      } = (0, Ik.h)(Uk, gk ? null : Ik.g), [Ck, Pk] = (0, Qk.useState)(Tk);
      (0, Qk.useEffect)((() => {
        xk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Hk.f.close({
          gameState: "landingPage"
        })
      }), [Gk.key]);
      const Lk = (0, ck.d)({
          name: Uk.getPlayerName()
        }),
        vk = () => {
          const kk = (0, Mk.getPreviousLocation)();
          gk ? (0, Mk.navigateToHomePage)() : null === kk || kk.startsWith("/play") ? mk(Lk) : mk(-1)
        };
      (0, ek.c)(vk);
      const Sk = "answered" === pk && (null === lk || 0 === lk.entries.length);
      return (0, Qk.useEffect)((() => {
        Sk && mk(Lk, {
          replace: !0
        })
      }), [Sk, mk, Lk]), (0, Rk.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, Rk.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, Rk.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Jk})`
            }
          })
        }), (0, Rk.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, Rk.jsx)(nk.b, {
            onClick: vk,
            children: kk("general:back")
          })
        }), (0, Rk.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, Rk.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, Rk.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: kk("friendsFeed:title")
            }), lk && lk.entries.length > 0 && (0, Rk.jsx)(ik, {
              hidden: Ck,
              setHidden: Pk
            })]
          }), "failed" === pk && (0, Rk.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, Rk.jsx)(Zk.c, {
              name: "face-dizzy"
            }), (0, Rk.jsx)("div", {
              children: kk("friendsFeed:loadFailed")
            }), (0, Rk.jsx)(nk.d, {
              onClick: () => {
                qk()
              },
              children: kk("general:tryAgain")
            })]
          }), "waiting" === pk && (0, Rk.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, Rk.jsx)(jk.b, {})
          }), lk && lk.entries.length > 0 && (0, Rk.jsx)(uk, {
            feed: lk,
            hiddenKinds: Ck
          })]
        })]
      })
    }

    function uk(kk) {
      let {
        feed: mk,
        hiddenKinds: Gk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)(), ck = (0, Qk.useMemo)((() => (0, Ck.x)(mk.entries)), [mk]), xk = (0, Qk.useMemo)((() => ck.filter((kk => !Gk.has(kk.ffKind)))), [ck, Gk]);
      return 0 === xk.length ? (0, Rk.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: hk("friendsFeed:filteredEmpty")
      }) : (0, Rk.jsx)(Qk.Suspense, {
        fallback: (0, Rk.jsx)(jk.b, {}),
        children: (0, Rk.jsx)(vk, {
          feed: mk,
          entries: xk,
          expanded: !0
        })
      })
    }
  },
  10086: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Mk,
      d: () => xk,
      g: () => ck,
      k: () => qk,
      n: () => Jk,
      q: () => Hk,
      t: () => pk,
      x: () => lk
    });
    var Qk = Gk(10092),
      hk = Gk(450);
    const ck = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      xk = 3;

    function Hk(kk, mk, Gk, Qk) {
      const hk = Gk ? kk : kk.slice(0, Qk);
      return {
        listed: hk,
        more: Math.max(0, mk - hk.length),
        canOpen: hk.length < kk.length
      }
    }

    function Jk(kk, mk, Gk, Qk) {
      switch (mk.ffKind) {
        case "published": {
          const kk = Qk.customGamePath({
            schematicId: mk.ffSchematicId,
            urlId: mk.ffGameUrlId,
            name: mk.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: mk.ffGameName,
              path: kk
            }
          }
        }
        case "achievements": {
          const kk = mk.ffKeys.map(Qk.achievementTitle).find((kk => null !== kk));
          if (kk) {
            const Gk = mk.ffCount - 1;
            return Gk > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: kk,
                count: Gk
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: kk
              },
              game: null
            }
          }
          return 1 === mk.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: mk.ffCount
            },
            game: null
          }
        }
        case "played": {
          var hk;
          const Gk = function(kk) {
            const mk = [];
            for (const Gk of kk) {
              const kk = null === Gk.game.path ? mk.find((kk => null === kk.game.path && kk.game.name === Gk.game.name)) : void 0;
              kk ? kk.minutes = null === kk.minutes || null === Gk.minutes ? null : kk.minutes + Gk.minutes : mk.push({
                ...Gk
              })
            }
            return mk.sort(((kk, mk) => {
              var Gk, Qk;
              return (null !== (Gk = mk.minutes) && void 0 !== Gk ? Gk : -1) - (null !== (Qk = kk.minutes) && void 0 !== Qk ? Qk : -1)
            }))
          }((null !== (hk = mk.ffPlays) && void 0 !== hk ? hk : [mk]).map((mk => ({
            game: dk(kk, mk, Qk),
            minutes: mk.ffMinutes
          }))));
          if (Gk.length >= 2) {
            const kk = Gk.map((kk => {
              let {
                game: mk,
                minutes: Gk
              } = kk;
              return {
                game: mk,
                time: null === Gk ? null : Qk.formatMinutes(Gk)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: kk
            }
          }
          const {
            game: ck,
            minutes: xk
          } = Gk[0];
          return null === xk ? {
            key: "friendsFeed:played",
            values: {},
            game: ck
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: Qk.formatMinutes(xk)
            },
            game: ck
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: mk.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Gk ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: mk.ffDays
            }, game: null
          }
      }
    }

    function dk(kk, mk, Gk) {
      const Qk = mk.ffPlayed;
      var hk;
      return "ffGame" in Qk ? null !== (hk = Gk.bloxdGame(Qk.ffGame)) && void 0 !== hk ? hk : {
        name: kk("friendsFeed:aGame"),
        path: null
      } : null === Qk.ffGameName || null === Qk.ffSchematicId ? {
        name: kk("friendsFeed:aWorld"),
        path: null
      } : {
        name: Qk.ffGameName,
        path: Gk.customGamePath({
          schematicId: Qk.ffSchematicId,
          urlId: Qk.ffGameUrlId,
          name: Qk.ffGameName
        })
      }
    }
    const Zk = "\0";

    function jk(kk) {
      return kk.split(Zk).map(((kk, mk) => mk % 2 === 1 ? {
        ffSlotName: kk
      } : {
        ffText: kk
      }))
    }

    function Mk(kk, mk) {
      return jk(kk(mk.key, {
        ...mk.values,
        player: `${Zk}player${Zk}`,
        game: `${Zk}game${Zk}`,
        games: `${Zk}games${Zk}`,
        more: `${Zk}more${Zk}`
      })).flatMap((Gk => {
        return "ffText" in Gk ? [Gk] : "games" === Gk.ffSlotName ? function(kk, mk) {
          return mk.flatMap(((mk, Gk) => {
            const Qk = 0 === Gk ? [] : [{
              ffText: kk("friendsFeed:listSeparator")
            }];
            if (null === mk.time) return [...Qk, {
              ffGame: mk.game
            }];
            const hk = jk(kk("friendsFeed:gameFor", {
              game: `${Zk}game${Zk}`,
              time: mk.time
            })).map((kk => "ffText" in kk ? kk : {
              ffGame: mk.game
            }));
            return [...Qk, ...hk]
          }))
        }(kk, null !== (Qk = mk.games) && void 0 !== Qk ? Qk : []) : [{
          ffSlot: Gk.ffSlotName
        }];
        var Qk
      })).filter((kk => !("ffText" in kk) || "" !== kk.ffText))
    }

    function nk(kk) {
      const mk = new Date(kk);
      return mk.setHours(0, 0, 0, 0), mk.getTime()
    }

    function ek(kk) {
      const mk = kk.ffPlayed;
      return "ffGame" in mk || null !== mk.ffSchematicId ? "ffGame" in mk ? `g${mk.ffGame}` : `c${mk.ffSchematicId}` : null
    }

    function Xk(kk) {
      switch (kk.ffKind) {
        case "played":
          return `${kk.ffPlayer}|played|${nk(kk.ffAt)}`;
        case "achievements":
          return `${kk.ffPlayer}|achievements|${nk(kk.ffAt)}`;
        default:
          return null
      }
    }

    function Uk(kk, mk) {
      var Gk, Qk;
      return (null !== (Gk = mk.ffMinutes) && void 0 !== Gk ? Gk : -1) - (null !== (Qk = kk.ffMinutes) && void 0 !== Qk ? Qk : -1) || mk.ffAt - kk.ffAt
    }

    function gk(kk, mk) {
      if ("played" === kk.ffKind && "played" === mk.ffKind) {
        const {
          ffPlays: Gk,
          ...Qk
        } = kk, hk = function(kk, mk) {
          const Gk = ek(mk),
            Qk = null === Gk ? -1 : kk.findIndex((kk => ek(kk) === Gk));
          if (-1 === Qk) return [...kk, mk];
          const hk = kk[Qk],
            ck = null === hk.ffMinutes || null === mk.ffMinutes ? null : hk.ffMinutes + mk.ffMinutes;
          return kk.map(((kk, Gk) => Gk === Qk ? {
            ...hk,
            ffAt: Math.max(hk.ffAt, mk.ffAt),
            ffMinutes: ck
          } : kk))
        }(null !== Gk && void 0 !== Gk ? Gk : [Qk], mk), ck = Math.max(kk.ffAt, mk.ffAt);
        if (1 === hk.length) return {
          ...hk[0],
          ffAt: ck
        };
        const xk = [...hk].sort(Uk);
        return {
          ...xk[0],
          ffAt: ck,
          ffPlays: xk
        }
      }
      if ("achievements" === kk.ffKind && "achievements" === mk.ffKind) {
        const Gk = Array.from(new Set([...kk.ffKeys, ...mk.ffKeys])).slice(0, Qk.b);
        return {
          ...kk,
          ffAt: Math.max(kk.ffAt, mk.ffAt),
          ffKeys: Gk,
          ffCount: kk.ffCount + mk.ffCount
        }
      }
      return kk
    }

    function lk(kk) {
      const mk = [],
        Gk = new Map;
      for (const Qk of function(kk) {
          return kk.map((kk => {
            if ("streakMilestone" !== kk.ffKind && "streakLost" !== kk.ffKind || kk.ffAt % hk.h !== hk.h - 1) return kk;
            const mk = new Date(kk.ffAt),
              Gk = new Date(mk.getUTCFullYear(), mk.getUTCMonth(), mk.getUTCDate(), 12).getTime();
            return {
              ...kk,
              ffAt: Math.min(kk.ffAt, Gk)
            }
          })).sort(((kk, mk) => mk.ffAt - kk.ffAt))
        }(kk)) {
        const kk = Xk(Qk),
          hk = null === kk ? void 0 : Gk.get(kk);
        void 0 === hk ? (null !== kk && Gk.set(kk, mk.length), mk.push(Qk)) : mk[hk] = gk(mk[hk], Qk)
      }
      return mk
    }

    function pk(kk) {
      const mk = [];
      for (const Gk of kk) {
        const kk = nk(Gk.ffAt),
          Qk = mk[mk.length - 1];
        (null === Qk || void 0 === Qk ? void 0 : Qk.dayStart) === kk ? Qk.entries.push(Gk) : mk.push({
          dayStart: kk,
          entries: [Gk]
        })
      }
      return mk
    }

    function qk(kk, mk, Gk, Qk) {
      const hk = nk(Qk);
      if (Gk >= hk) return kk("friendsFeed:today");
      const ck = new Date(hk);
      return ck.setDate(ck.getDate() - 1), Gk >= ck.getTime() ? kk("friendsFeed:yesterday") : new Date(Gk).toLocaleDateString(mk, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10094: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => Hk,
      h: () => dk
    });
    var Qk = Gk(68),
      hk = Gk(1958),
      ck = Gk(10101);

    function xk() {
      return Gk.e(184).then((() => Gk(43899)))
    }
    const Hk = "own";

    function Jk(kk, mk, Gk) {
      return hk.b.setFriendsFeedPrivacy(kk, mk, Gk)
    }

    function dk(kk, mk) {
      var Gk;
      const [dk, Zk] = (0, Qk.useState)(null), [jk, Mk] = (0, Qk.useState)(null), nk = (0, Qk.useRef)({
        userContext: kk,
        target: mk
      });
      nk.current = {
        userContext: kk,
        target: mk
      };
      const ek = (0, Qk.useRef)(0),
        Xk = (0, Qk.useCallback)(((kk, mk) => {
          const Gk = () => nk.current.userContext === kk && nk.current.target === mk;
          if (!Gk()) return Promise.resolve(!1);
          const Qk = ++ek.current;
          return Mk(null), hk.b.getFriendsFeed(kk, mk === Hk ? null : mk).then((hk => {
            if (Qk !== ek.current || !Gk()) return !1;
            const ck = null === hk.ffEntries ? null : {
              entries: hk.ffEntries,
              players: hk.ffPlayers,
              isOwn: mk === Hk,
              viewerName: kk.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Zk({
              userContext: kk,
              target: mk,
              feed: ck,
              privacy: hk.ffPrivacy
            }), Mk(null), !0
          }), (hk => (console.error("Failed to get the friends feed", hk), Qk === ek.current && Gk() && Mk({
            userContext: kk,
            target: mk
          }), !1)))
        }), []),
        Uk = (0, Qk.useCallback)((() => {
          ek.current++
        }), []),
        gk = (0, Qk.useCallback)((() => null === mk ? Promise.resolve(!1) : Xk(kk, mk)), [kk, mk, Xk]),
        {
          picks: lk,
          setPick: pk
        } = (0, ck.b)(kk, mk, Jk, gk, "Failed to set friends feed privacy");
      (0, Qk.useEffect)((() => {
        if (null !== mk) return xk(), Xk(kk, mk), Uk
      }), [kk, mk, Xk, Uk]);
      const qk = (null === dk || void 0 === dk ? void 0 : dk.target) === mk && dk.userContext === kk ? dk : null,
        Ck = (0, Qk.useMemo)((() => null !== qk && void 0 !== qk && qk.privacy ? {
          ...qk.privacy,
          ...lk
        } : null), [qk, lk]);
      let Rk = "waiting";
      return qk ? Rk = "answered" : (null === jk || void 0 === jk ? void 0 : jk.target) === mk && jk.userContext === kk && (Rk = "failed"), {
        feed: null !== (Gk = null === qk || void 0 === qk ? void 0 : qk.feed) && void 0 !== Gk ? Gk : null,
        privacy: Ck,
        answer: Rk,
        setPrivacy: pk,
        refetch: gk
      }
    }
  },
  10101: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk
    });
    var Qk = Gk(68),
      hk = Gk(1757);

    function ck(kk, mk, Gk) {
      const Qk = {
        ...kk
      };
      return Qk[mk] = Gk, Qk
    }

    function xk(kk, mk, Gk, xk, Hk) {
      const [Jk, dk] = (0, Qk.useState)(null), [Zk, jk] = (0, Qk.useState)(mk);
      Zk !== mk && (jk(mk), dk(null));
      const Mk = (0, Qk.useRef)({}),
        nk = (0, Qk.useRef)(0),
        ek = (0, Qk.useRef)(null),
        Xk = (0, Qk.useRef)({}),
        Uk = (0, Qk.useRef)(!0);
      (0, Qk.useEffect)((() => (Uk.current = !0, () => {
        Uk.current = !1
      })), []);
      const gk = (0, Qk.useCallback)(((kk, mk, Gk) => {
          dk((Qk => {
            const hk = (null === Qk || void 0 === Qk ? void 0 : Qk.userContext) === kk ? Qk.bySection : {};
            return {
              userContext: kk,
              bySection: ck(hk, mk, Gk)
            }
          }))
        }), []),
        lk = (0, Qk.useCallback)(((mk, Qk) => {
          var Jk;
          const dk = ++nk.current;
          Mk.current[mk] = dk, gk(kk, mk, Qk);
          const Zk = () => Mk.current[mk] === dk;
          Xk.current[mk] = (null !== (Jk = Xk.current[mk]) && void 0 !== Jk ? Jk : Promise.resolve()).then((() => Gk(kk, mk, Qk))).then((() => {
            var Gk;
            const hk = (null === (Gk = ek.current) || void 0 === Gk ? void 0 : Gk.userContext) === kk ? ek.current.bySection : {};
            ek.current = {
              userContext: kk,
              bySection: ck(hk, mk, Qk)
            }, Zk() && xk(mk)
          }), (Gk => {
            if (console.error(Hk, mk, Gk), Zk()) {
              if (Uk.current) {
                gk(kk, mk, (() => {
                  var Gk;
                  return (null === (Gk = ek.current) || void 0 === Gk ? void 0 : Gk.userContext) === kk ? ek.current.bySection[mk] : void 0
                })());
                const Qk = null === Gk || void 0 === Gk ? void 0 : Gk.errorMessageForUser;
                hk.NotificationProvider.showAlertPopup({
                  title: null !== Qk && void 0 !== Qk ? Qk : "general:error",
                  confirmText: "general:ok"
                })
              }
              xk(mk).then((Gk => {
                Gk && Uk.current && Zk() && gk(kk, mk, void 0)
              }))
            }
          }))
        }), [kk, Gk, xk, Hk, gk]);
      return {
        picks: (0, Qk.useMemo)((() => {
          const mk = {},
            Gk = (null === Jk || void 0 === Jk ? void 0 : Jk.userContext) === kk ? Jk.bySection : {};
          for (const kk of Object.keys(Gk)) {
            const Qk = Gk[kk];
            void 0 !== Qk && (mk[kk] = Qk)
          }
          return mk
        }), [Jk, kk]),
        setPick: lk
      }
    }
  },
  10092: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk,
      e: () => hk,
      f: () => ck
    });
    const Qk = 50,
      hk = ["gameAndTime", "gameOnly", "hidden"],
      ck = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);