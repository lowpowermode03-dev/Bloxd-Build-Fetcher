export const id = 186;
export const ids = [186];
export const modules = {
  10612: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Sh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(7724),
      Oh = Bh(52),
      vh = Bh(1986),
      Zh = Bh(2639),
      Rh = Bh(1334),
      nh = Bh(7726),
      oh = Bh(1467),
      Wh = Bh(1835),
      Th = Bh(1937),
      Hh = Bh(1974),
      th = Bh(1924),
      fh = Bh(7526),
      Xh = Bh(7792),
      Kh = Bh(1388),
      mh = Bh(1559),
      wh = Bh(1546),
      lh = Bh(2941),
      Ch = Bh(10617),
      ih = Bh(2234),
      Yh = Bh(1364);
    const Qh = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      Lh = Object.keys(Qh);

    function ph(hh) {
      let {
        hidden: bh,
        setHidden: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)(), [kh, vh] = (0, Oh.useState)(!1), Zh = (0, Oh.useRef)(null), Rh = (0, Oh.useRef)(null), nh = (0, Oh.useCallback)((() => {
        vh(!1)
      }), []);
      (0, lh.c)(Zh, nh), (0, mh.t)("popup", Rh, nh, kh), (0, Oh.useEffect)((() => {
        if (!kh) return;
        const hh = hh => {
          "Escape" === hh.key && (hh.stopPropagation(), nh())
        };
        return window.addEventListener("keydown", hh, !0), () => {
          window.removeEventListener("keydown", hh, !0)
        }
      }), [kh, nh]);
      return (0, Yh.jsxs)("div", {
        ref: Zh,
        className: "FriendsFeedFilter",
        onClick: hh => {
          hh.target === hh.currentTarget && ((0, ih.i)(), vh(!kh))
        },
        children: [(0, Yh.jsxs)(th.c, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: kh,
          onClick: () => {
            vh(!kh)
          },
          children: [xh("friendsFeed:filter"), (0, Yh.jsx)(Wh.b, {
            name: kh ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), kh && (0, Yh.jsx)(wh.c, {
          level: 3,
          surface: "raised",
          ref: Rh,
          className: "FriendsFeedFilterMenu",
          children: Lh.map((hh => (0, Yh.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, Yh.jsxs)("span", {
              className: Vh()("FriendsFeedFilterTick", !bh.has(hh) && "FriendsFeedFilterTickChecked"),
              children: [(0, Yh.jsx)("input", {
                type: "checkbox",
                checked: !bh.has(hh),
                onChange: () => {
                  (hh => {
                    const xh = new Set(bh);
                    xh.has(hh) ? xh.delete(hh) : xh.add(hh), Bh(xh)
                  })(hh)
                }
              }), (0, Yh.jsx)(Wh.b, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, Yh.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${hh}`,
              children: (0, Yh.jsx)(Wh.b, {
                name: Ch.e[hh]
              })
            }), (0, Yh.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: xh(Qh[hh])
            })]
          }, hh)))
        })]
      })
    }
    var dh = Bh(10628);
    const Ih = new Set,
      Jh = (0, Oh.lazy)((() => (0, dh.b)().then((hh => ({
        default: hh.FriendsFeedList
      })))));

    function Sh() {
      const {
        t: hh
      } = (0, oh.D)(), bh = (0, Hh.useNavigatePreserveSearch)(), Bh = (0, vh.q)(), {
        userContext: xh,
        isUserContextUpdating: mh
      } = (0, Kh.e)(), {
        feed: wh,
        answer: lh,
        refetch: Ch
      } = (0, dh.g)(xh, mh ? null : dh.e), [ih, Qh] = (0, Oh.useState)(Ih);
      (0, Oh.useEffect)((() => {
        Zh.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Rh.f.close({
          gameState: "landingPage"
        })
      }), [Bh.key]);
      const Lh = (0, Xh.f)(),
        Jh = (0, Xh.g)(Lh);
      (0, fh.c)(Jh);
      const Sh = "answered" === lh && (null === wh || 0 === wh.entries.length);
      return (0, Oh.useEffect)((() => {
        Sh && bh(Lh, {
          replace: !0
        })
      }), [Sh, bh, Lh]), (0, Yh.jsxs)("div", {
        className: Vh()("FriendsFeedPage", (0, kh.o)()),
        children: [(0, Yh.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, Yh.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${nh})`
            }
          })
        }), (0, Yh.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, Yh.jsx)(th.b, {
            onClick: Jh,
            children: hh("general:back")
          })
        }), (0, Yh.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, Yh.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, Yh.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: hh("friendsFeed:title")
            }), wh && wh.entries.length > 0 && (0, Yh.jsx)(ph, {
              hidden: ih,
              setHidden: Qh
            })]
          }), "failed" === lh && (0, Yh.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, Yh.jsx)(Wh.b, {
              name: "face-dizzy"
            }), (0, Yh.jsx)("div", {
              children: hh("friendsFeed:loadFailed")
            }), (0, Yh.jsx)(th.c, {
              onClick: () => {
                Ch()
              },
              children: hh("general:tryAgain")
            })]
          }), "waiting" === lh && (0, Yh.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, Yh.jsx)(Th.c, {})
          }), wh && wh.entries.length > 0 && (0, Yh.jsx)(ah, {
            feed: wh,
            hiddenKinds: ih
          })]
        })]
      })
    }

    function ah(hh) {
      let {
        feed: bh,
        hiddenKinds: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)(), Vh = (0, Oh.useMemo)((() => (0, Ch.r)(bh.entries)), [bh]), kh = (0, Oh.useMemo)((() => Vh.filter((hh => !Bh.has(hh.ffKind)))), [Vh, Bh]);
      return 0 === kh.length ? (0, Yh.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: xh("friendsFeed:filteredEmpty")
      }) : (0, Yh.jsx)(Oh.Suspense, {
        fallback: (0, Yh.jsx)(Th.c, {}),
        children: (0, Yh.jsx)(Jh, {
          feed: bh,
          entries: kh,
          expanded: !0
        })
      })
    }
  },
  10617: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      e: () => kh,
      h: () => wh,
      l: () => Zh,
      m: () => vh,
      n: () => mh,
      r: () => Kh,
      t: () => Wh
    });
    var xh = Bh(10622),
      Vh = Bh(133);
    const kh = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      Oh = 3;

    function vh(hh, bh, Bh, xh) {
      const Vh = Bh ? hh : hh.slice(0, xh);
      return {
        listed: Vh,
        more: Math.max(0, bh - Vh.length),
        canOpen: Vh.length < hh.length
      }
    }

    function Zh(hh, bh, Bh, xh) {
      switch (bh.ffKind) {
        case "published": {
          const hh = xh.customGamePath({
            schematicId: bh.ffSchematicId,
            urlId: bh.ffGameUrlId,
            name: bh.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: bh.ffGameName,
              path: hh
            }
          }
        }
        case "achievements": {
          const hh = bh.ffKeys.map(xh.achievementTitle).find((hh => null !== hh));
          if (hh) {
            const Bh = bh.ffCount - 1;
            return Bh > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: hh,
                count: Bh
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: hh
              },
              game: null
            }
          }
          return 1 === bh.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: bh.ffCount
            },
            game: null
          }
        }
        case "played": {
          var Vh;
          const Bh = function(hh) {
            const bh = [];
            for (const Bh of hh) {
              const hh = null === Bh.game.path ? bh.find((hh => null === hh.game.path && hh.game.name === Bh.game.name)) : void 0;
              hh ? hh.minutes = null === hh.minutes || null === Bh.minutes ? null : hh.minutes + Bh.minutes : bh.push({
                ...Bh
              })
            }
            return bh.sort(((hh, bh) => {
              var Bh, xh;
              return (null !== (Bh = bh.minutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.minutes) && void 0 !== xh ? xh : -1)
            }))
          }((null !== (Vh = bh.ffPlays) && void 0 !== Vh ? Vh : [bh]).map((bh => ({
            game: Rh(hh, bh, xh),
            minutes: bh.ffMinutes
          }))));
          if (Bh.length >= 2) {
            const hh = Bh.map((hh => {
              let {
                game: bh,
                minutes: Bh
              } = hh;
              return {
                game: bh,
                time: null === Bh ? null : xh.formatMinutes(Bh)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: hh
            }
          }
          const {
            game: kh,
            minutes: Oh
          } = Bh[0];
          return null === Oh ? {
            key: "friendsFeed:played",
            values: {},
            game: kh
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: xh.formatMinutes(Oh)
            },
            game: kh
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: bh.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Bh ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: bh.ffDays
            }, game: null
          }
      }
    }

    function Rh(hh, bh, Bh) {
      const xh = bh.ffPlayed;
      var Vh;
      return "ffGame" in xh ? null !== (Vh = Bh.bloxdGame(xh.ffGame)) && void 0 !== Vh ? Vh : {
        name: hh("friendsFeed:aGame"),
        path: null
      } : null === xh.ffGameName || null === xh.ffSchematicId ? {
        name: hh("friendsFeed:aWorld"),
        path: null
      } : {
        name: xh.ffGameName,
        path: Bh.customGamePath({
          schematicId: xh.ffSchematicId,
          urlId: xh.ffGameUrlId,
          name: xh.ffGameName
        })
      }
    }
    const nh = "\0";

    function oh(hh) {
      return hh.split(nh).map(((hh, bh) => bh % 2 === 1 ? {
        ffSlotName: hh
      } : {
        ffText: hh
      }))
    }

    function Wh(hh, bh) {
      return oh(hh(bh.key, {
        ...bh.values,
        player: `${nh}player${nh}`,
        game: `${nh}game${nh}`,
        games: `${nh}games${nh}`,
        more: `${nh}more${nh}`
      })).flatMap((Bh => {
        return "ffText" in Bh ? [Bh] : "games" === Bh.ffSlotName ? function(hh, bh) {
          return bh.flatMap(((bh, Bh) => {
            const xh = 0 === Bh ? [] : [{
              ffText: hh("friendsFeed:listSeparator")
            }];
            if (null === bh.time) return [...xh, {
              ffGame: bh.game
            }];
            const Vh = oh(hh("friendsFeed:gameFor", {
              game: `${nh}game${nh}`,
              time: bh.time
            })).map((hh => "ffText" in hh ? hh : {
              ffGame: bh.game
            }));
            return [...xh, ...Vh]
          }))
        }(hh, null !== (xh = bh.games) && void 0 !== xh ? xh : []) : [{
          ffSlot: Bh.ffSlotName
        }];
        var xh
      })).filter((hh => !("ffText" in hh) || "" !== hh.ffText))
    }

    function Th(hh) {
      const bh = new Date(hh);
      return bh.setHours(0, 0, 0, 0), bh.getTime()
    }

    function Hh(hh) {
      const bh = hh.ffPlayed;
      return "ffGame" in bh || null !== bh.ffSchematicId ? "ffGame" in bh ? `g${bh.ffGame}` : `c${bh.ffSchematicId}` : null
    }

    function th(hh) {
      switch (hh.ffKind) {
        case "played":
          return `${hh.ffPlayer}|played|${Th(hh.ffAt)}`;
        case "achievements":
          return `${hh.ffPlayer}|achievements|${Th(hh.ffAt)}`;
        default:
          return null
      }
    }

    function fh(hh, bh) {
      var Bh, xh;
      return (null !== (Bh = bh.ffMinutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.ffMinutes) && void 0 !== xh ? xh : -1) || bh.ffAt - hh.ffAt
    }

    function Xh(hh, bh) {
      if ("played" === hh.ffKind && "played" === bh.ffKind) {
        const {
          ffPlays: Bh,
          ...xh
        } = hh, Vh = function(hh, bh) {
          const Bh = Hh(bh),
            xh = null === Bh ? -1 : hh.findIndex((hh => Hh(hh) === Bh));
          if (-1 === xh) return [...hh, bh];
          const Vh = hh[xh],
            kh = null === Vh.ffMinutes || null === bh.ffMinutes ? null : Vh.ffMinutes + bh.ffMinutes;
          return hh.map(((hh, Bh) => Bh === xh ? {
            ...Vh,
            ffAt: Math.max(Vh.ffAt, bh.ffAt),
            ffMinutes: kh
          } : hh))
        }(null !== Bh && void 0 !== Bh ? Bh : [xh], bh), kh = Math.max(hh.ffAt, bh.ffAt);
        if (1 === Vh.length) return {
          ...Vh[0],
          ffAt: kh
        };
        const Oh = [...Vh].sort(fh);
        return {
          ...Oh[0],
          ffAt: kh,
          ffPlays: Oh
        }
      }
      if ("achievements" === hh.ffKind && "achievements" === bh.ffKind) {
        const Bh = Array.from(new Set([...hh.ffKeys, ...bh.ffKeys])).slice(0, xh.b);
        return {
          ...hh,
          ffAt: Math.max(hh.ffAt, bh.ffAt),
          ffKeys: Bh,
          ffCount: hh.ffCount + bh.ffCount
        }
      }
      return hh
    }

    function Kh(hh) {
      const bh = [],
        Bh = new Map;
      for (const xh of function(hh) {
          return hh.map((hh => {
            if ("streakMilestone" !== hh.ffKind && "streakLost" !== hh.ffKind || hh.ffAt % Vh.g !== Vh.g - 1) return hh;
            const bh = new Date(hh.ffAt),
              Bh = new Date(bh.getUTCFullYear(), bh.getUTCMonth(), bh.getUTCDate(), 12).getTime();
            return {
              ...hh,
              ffAt: Math.min(hh.ffAt, Bh)
            }
          })).sort(((hh, bh) => bh.ffAt - hh.ffAt))
        }(hh)) {
        const hh = th(xh),
          Vh = null === hh ? void 0 : Bh.get(hh);
        void 0 === Vh ? (null !== hh && Bh.set(hh, bh.length), bh.push(xh)) : bh[Vh] = Xh(bh[Vh], xh)
      }
      return bh
    }

    function mh(hh) {
      const bh = [];
      for (const Bh of hh) {
        const hh = Th(Bh.ffAt),
          xh = bh[bh.length - 1];
        (null === xh || void 0 === xh ? void 0 : xh.dayStart) === hh ? xh.entries.push(Bh) : bh.push({
          dayStart: hh,
          entries: [Bh]
        })
      }
      return bh
    }

    function wh(hh, bh, Bh, xh) {
      const Vh = Th(xh);
      if (Bh >= Vh) return hh("friendsFeed:today");
      const kh = new Date(Vh);
      return kh.setDate(kh.getDate() - 1), Bh >= kh.getTime() ? hh("friendsFeed:yesterday") : new Date(Bh).toLocaleDateString(bh, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10628: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      e: () => vh,
      g: () => Rh
    });
    var xh = Bh(52),
      Vh = Bh(1965),
      kh = Bh(10637);

    function Oh() {
      return Bh.e(187).then((() => Bh(44313)))
    }
    const vh = "own";

    function Zh(hh, bh, Bh) {
      return Vh.c.setFriendsFeedPrivacy(hh, bh, Bh)
    }

    function Rh(hh, bh) {
      var Bh;
      const [Rh, nh] = (0, xh.useState)(null), [oh, Wh] = (0, xh.useState)(null), Th = (0, xh.useRef)({
        userContext: hh,
        target: bh
      });
      Th.current = {
        userContext: hh,
        target: bh
      };
      const Hh = (0, xh.useRef)(0),
        th = (0, xh.useCallback)(((hh, bh) => {
          const Bh = () => Th.current.userContext === hh && Th.current.target === bh;
          if (!Bh()) return Promise.resolve(!1);
          const xh = ++Hh.current;
          return Wh(null), Vh.c.getFriendsFeed(hh, bh === vh ? null : bh).then((Vh => {
            if (xh !== Hh.current || !Bh()) return !1;
            const kh = null === Vh.ffEntries ? null : {
              entries: Vh.ffEntries,
              players: Vh.ffPlayers,
              isOwn: bh === vh,
              viewerName: hh.getPlayerName(),
              fetchedAt: Date.now()
            };
            return nh({
              userContext: hh,
              target: bh,
              feed: kh,
              privacy: Vh.ffPrivacy
            }), Wh(null), !0
          }), (Vh => (console.error("Failed to get the friends feed", Vh), xh === Hh.current && Bh() && Wh({
            userContext: hh,
            target: bh
          }), !1)))
        }), []),
        fh = (0, xh.useCallback)((() => {
          Hh.current++
        }), []),
        Xh = (0, xh.useCallback)((() => null === bh ? Promise.resolve(!1) : th(hh, bh)), [hh, bh, th]),
        {
          picks: Kh,
          setPick: mh
        } = (0, kh.b)(hh, bh, Zh, Xh, "Failed to set friends feed privacy");
      (0, xh.useEffect)((() => {
        if (null !== bh) return Oh(), th(hh, bh), fh
      }), [hh, bh, th, fh]);
      const wh = (null === Rh || void 0 === Rh ? void 0 : Rh.target) === bh && Rh.userContext === hh ? Rh : null,
        lh = (0, xh.useMemo)((() => null !== wh && void 0 !== wh && wh.privacy ? {
          ...wh.privacy,
          ...Kh
        } : null), [wh, Kh]);
      let Ch = "waiting";
      return wh ? Ch = "answered" : (null === oh || void 0 === oh ? void 0 : oh.target) === bh && oh.userContext === hh && (Ch = "failed"), {
        feed: null !== (Bh = null === wh || void 0 === wh ? void 0 : wh.feed) && void 0 !== Bh ? Bh : null,
        privacy: lh,
        answer: Ch,
        setPrivacy: mh,
        refetch: Xh
      }
    }
  },
  10637: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(52),
      Vh = Bh(1804);

    function kh(hh, bh, Bh) {
      const xh = {
        ...hh
      };
      return xh[bh] = Bh, xh
    }

    function Oh(hh, bh, Bh, Oh, vh) {
      const [Zh, Rh] = (0, xh.useState)(null), [nh, oh] = (0, xh.useState)(bh);
      nh !== bh && (oh(bh), Rh(null));
      const Wh = (0, xh.useRef)({}),
        Th = (0, xh.useRef)(0),
        Hh = (0, xh.useRef)(null),
        th = (0, xh.useRef)({}),
        fh = (0, xh.useRef)(!0);
      (0, xh.useEffect)((() => (fh.current = !0, () => {
        fh.current = !1
      })), []);
      const Xh = (0, xh.useCallback)(((hh, bh, Bh) => {
          Rh((xh => {
            const Vh = (null === xh || void 0 === xh ? void 0 : xh.userContext) === hh ? xh.bySection : {};
            return {
              userContext: hh,
              bySection: kh(Vh, bh, Bh)
            }
          }))
        }), []),
        Kh = (0, xh.useCallback)(((bh, xh) => {
          var Zh;
          const Rh = ++Th.current;
          Wh.current[bh] = Rh, Xh(hh, bh, xh);
          const nh = () => Wh.current[bh] === Rh;
          th.current[bh] = (null !== (Zh = th.current[bh]) && void 0 !== Zh ? Zh : Promise.resolve()).then((() => Bh(hh, bh, xh))).then((() => {
            var Bh;
            const Vh = (null === (Bh = Hh.current) || void 0 === Bh ? void 0 : Bh.userContext) === hh ? Hh.current.bySection : {};
            Hh.current = {
              userContext: hh,
              bySection: kh(Vh, bh, xh)
            }, nh() && Oh(bh)
          }), (Bh => {
            if (console.error(vh, bh, Bh), nh()) {
              if (fh.current) {
                Xh(hh, bh, (() => {
                  var Bh;
                  return (null === (Bh = Hh.current) || void 0 === Bh ? void 0 : Bh.userContext) === hh ? Hh.current.bySection[bh] : void 0
                })());
                const xh = null === Bh || void 0 === Bh ? void 0 : Bh.errorMessageForUser;
                Vh.NotificationProvider.showAlertPopup({
                  title: null !== xh && void 0 !== xh ? xh : "general:error",
                  confirmText: "general:ok"
                })
              }
              Oh(bh).then((Bh => {
                Bh && fh.current && nh() && Xh(hh, bh, void 0)
              }))
            }
          }))
        }), [hh, Bh, Oh, vh, Xh]);
      return {
        picks: (0, xh.useMemo)((() => {
          const bh = {},
            Bh = (null === Zh || void 0 === Zh ? void 0 : Zh.userContext) === hh ? Zh.bySection : {};
          for (const hh of Object.keys(Bh)) {
            const xh = Bh[hh];
            void 0 !== xh && (bh[hh] = xh)
          }
          return bh
        }), [Zh, hh]),
        setPick: Kh
      }
    }
  },
  10622: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      f: () => Vh,
      j: () => kh
    });
    const xh = 50,
      Vh = ["gameAndTime", "gameOnly", "hidden"],
      kh = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);