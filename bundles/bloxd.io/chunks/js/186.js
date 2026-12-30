export const id = 186;
export const ids = [186];
export const modules = {
  10801: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => nm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(7897),
      Dm = Um(50),
      Bm = Um(2008),
      Pm = Um(2704),
      Lm = Um(1321),
      Fm = Um(7903),
      hm = Um(1471),
      bm = Um(1844),
      am = Um(1957),
      km = Um(1997),
      Rm = Um(1946),
      lm = Um(7679),
      Im = Um(7958),
      Nm = Um(1376),
      sm = Um(1559),
      pm = Um(1544),
      Mm = Um(3036),
      Km = Um(10805),
      Qm = Um(2302),
      qm = Um(1361);
    const cm = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      Xm = Object.keys(cm);

    function tm(mm) {
      let {
        hidden: Hm,
        setHidden: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)(), [Am, Bm] = (0, Dm.useState)(!1), Pm = (0, Dm.useRef)(null), Lm = (0, Dm.useRef)(null), Fm = (0, Dm.useCallback)((() => {
        Bm(!1)
      }), []);
      (0, Mm.b)(Pm, Fm), (0, sm.v)("popup", Lm, Fm, Am), (0, Dm.useEffect)((() => {
        if (!Am) return;
        const mm = mm => {
          "Escape" === mm.key && (mm.stopPropagation(), Fm())
        };
        return window.addEventListener("keydown", mm, !0), () => {
          window.removeEventListener("keydown", mm, !0)
        }
      }), [Am, Fm]);
      return (0, qm.jsxs)("div", {
        ref: Pm,
        className: "FriendsFeedFilter",
        onClick: mm => {
          mm.target === mm.currentTarget && ((0, Qm.k)(), Bm(!Am))
        },
        children: [(0, qm.jsxs)(Rm.d, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: Am,
          onClick: () => {
            Bm(!Am)
          },
          children: [dm("friendsFeed:filter"), (0, qm.jsx)(bm.d, {
            name: Am ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), Am && (0, qm.jsx)(pm.d, {
          level: 3,
          surface: "raised",
          ref: Lm,
          className: "FriendsFeedFilterMenu",
          children: Xm.map((mm => (0, qm.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, qm.jsxs)("span", {
              className: xm()("FriendsFeedFilterTick", !Hm.has(mm) && "FriendsFeedFilterTickChecked"),
              children: [(0, qm.jsx)("input", {
                type: "checkbox",
                checked: !Hm.has(mm),
                onChange: () => {
                  (mm => {
                    const dm = new Set(Hm);
                    dm.has(mm) ? dm.delete(mm) : dm.add(mm), Um(dm)
                  })(mm)
                }
              }), (0, qm.jsx)(bm.d, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, qm.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${mm}`,
              children: (0, qm.jsx)(bm.d, {
                name: Km.h[mm]
              })
            }), (0, qm.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: dm(cm[mm])
            })]
          }, mm)))
        })]
      })
    }
    var jm = Um(10812);
    const Zm = new Set,
      Cm = (0, Dm.lazy)((() => (0, jm.c)().then((mm => ({
        default: mm.FriendsFeedList
      })))));

    function nm() {
      const {
        t: mm
      } = (0, hm.I)(), Hm = (0, km.useNavigatePreserveSearch)(), Um = (0, Bm.q)(), {
        userContext: dm,
        isUserContextUpdating: sm
      } = (0, Nm.e)(), {
        feed: pm,
        answer: Mm,
        refetch: Km
      } = (0, jm.h)(dm, sm ? null : jm.g), [Qm, cm] = (0, Dm.useState)(Zm);
      (0, Dm.useEffect)((() => {
        Pm.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Lm.d.close({
          gameState: "landingPage"
        })
      }), [Um.key]);
      const Xm = (0, Im.k)(),
        Cm = (0, Im.m)(Xm);
      (0, lm.c)(Cm);
      const nm = "answered" === Mm && (null === pm || 0 === pm.entries.length);
      return (0, Dm.useEffect)((() => {
        nm && Hm(Xm, {
          replace: !0
        })
      }), [nm, Hm, Xm]), (0, qm.jsxs)("div", {
        className: xm()("FriendsFeedPage", (0, Am.k)()),
        children: [(0, qm.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, qm.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Fm})`
            }
          })
        }), (0, qm.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, qm.jsx)(Rm.b, {
            onClick: Cm,
            children: mm("general:back")
          })
        }), (0, qm.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, qm.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, qm.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: mm("friendsFeed:title")
            }), pm && pm.entries.length > 0 && (0, qm.jsx)(tm, {
              hidden: Qm,
              setHidden: cm
            })]
          }), "failed" === Mm && (0, qm.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, qm.jsx)(bm.d, {
              name: "face-dizzy"
            }), (0, qm.jsx)("div", {
              children: mm("friendsFeed:loadFailed")
            }), (0, qm.jsx)(Rm.d, {
              onClick: () => {
                Km()
              },
              children: mm("general:tryAgain")
            })]
          }), "waiting" === Mm && (0, qm.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, qm.jsx)(am.e, {})
          }), pm && pm.entries.length > 0 && (0, qm.jsx)(om, {
            feed: pm,
            hiddenKinds: Qm
          })]
        })]
      })
    }

    function om(mm) {
      let {
        feed: Hm,
        hiddenKinds: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)(), xm = (0, Dm.useMemo)((() => (0, Km.p)(Hm.entries)), [Hm]), Am = (0, Dm.useMemo)((() => xm.filter((mm => !Um.has(mm.ffKind)))), [xm, Um]);
      return 0 === Am.length ? (0, qm.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: dm("friendsFeed:filteredEmpty")
      }) : (0, qm.jsx)(Dm.Suspense, {
        fallback: (0, qm.jsx)(am.e, {}),
        children: (0, qm.jsx)(Cm, {
          feed: Hm,
          entries: Am,
          expanded: !0
        })
      })
    }
  },
  10805: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      h: () => Am,
      i: () => pm,
      j: () => Pm,
      l: () => Bm,
      n: () => sm,
      p: () => Nm,
      t: () => bm
    });
    var dm = Um(10809),
      xm = Um(151);
    const Am = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      Dm = 3;

    function Bm(mm, Hm, Um, dm) {
      const xm = Um ? mm : mm.slice(0, dm);
      return {
        listed: xm,
        more: Math.max(0, Hm - xm.length),
        canOpen: xm.length < mm.length
      }
    }

    function Pm(mm, Hm, Um, dm) {
      switch (Hm.ffKind) {
        case "published": {
          const mm = dm.customGamePath({
            schematicId: Hm.ffSchematicId,
            urlId: Hm.ffGameUrlId,
            name: Hm.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: Hm.ffGameName,
              path: mm
            }
          }
        }
        case "achievements": {
          const mm = Hm.ffKeys.map(dm.achievementTitle).find((mm => null !== mm));
          if (mm) {
            const Um = Hm.ffCount - 1;
            return Um > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: mm,
                count: Um
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: mm
              },
              game: null
            }
          }
          return 1 === Hm.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: Hm.ffCount
            },
            game: null
          }
        }
        case "played": {
          var xm;
          const Um = function(mm) {
            const Hm = [];
            for (const Um of mm) {
              const mm = null === Um.game.path ? Hm.find((mm => null === mm.game.path && mm.game.name === Um.game.name)) : void 0;
              mm ? mm.minutes = null === mm.minutes || null === Um.minutes ? null : mm.minutes + Um.minutes : Hm.push({
                ...Um
              })
            }
            return Hm.sort(((mm, Hm) => {
              var Um, dm;
              return (null !== (Um = Hm.minutes) && void 0 !== Um ? Um : -1) - (null !== (dm = mm.minutes) && void 0 !== dm ? dm : -1)
            }))
          }((null !== (xm = Hm.ffPlays) && void 0 !== xm ? xm : [Hm]).map((Hm => ({
            game: Lm(mm, Hm, dm),
            minutes: Hm.ffMinutes
          }))));
          if (Um.length >= 2) {
            const mm = Um.map((mm => {
              let {
                game: Hm,
                minutes: Um
              } = mm;
              return {
                game: Hm,
                time: null === Um ? null : dm.formatMinutes(Um)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: mm
            }
          }
          const {
            game: Am,
            minutes: Dm
          } = Um[0];
          return null === Dm ? {
            key: "friendsFeed:played",
            values: {},
            game: Am
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: dm.formatMinutes(Dm)
            },
            game: Am
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: Hm.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Um ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: Hm.ffDays
            }, game: null
          }
      }
    }

    function Lm(mm, Hm, Um) {
      const dm = Hm.ffPlayed;
      var xm;
      return "ffGame" in dm ? null !== (xm = Um.bloxdGame(dm.ffGame)) && void 0 !== xm ? xm : {
        name: mm("friendsFeed:aGame"),
        path: null
      } : null === dm.ffGameName || null === dm.ffSchematicId ? {
        name: mm("friendsFeed:aWorld"),
        path: null
      } : {
        name: dm.ffGameName,
        path: Um.customGamePath({
          schematicId: dm.ffSchematicId,
          urlId: dm.ffGameUrlId,
          name: dm.ffGameName
        })
      }
    }
    const Fm = "\0";

    function hm(mm) {
      return mm.split(Fm).map(((mm, Hm) => Hm % 2 === 1 ? {
        ffSlotName: mm
      } : {
        ffText: mm
      }))
    }

    function bm(mm, Hm) {
      return hm(mm(Hm.key, {
        ...Hm.values,
        player: `${Fm}player${Fm}`,
        game: `${Fm}game${Fm}`,
        games: `${Fm}games${Fm}`,
        more: `${Fm}more${Fm}`
      })).flatMap((Um => {
        return "ffText" in Um ? [Um] : "games" === Um.ffSlotName ? function(mm, Hm) {
          return Hm.flatMap(((Hm, Um) => {
            const dm = 0 === Um ? [] : [{
              ffText: mm("friendsFeed:listSeparator")
            }];
            if (null === Hm.time) return [...dm, {
              ffGame: Hm.game
            }];
            const xm = hm(mm("friendsFeed:gameFor", {
              game: `${Fm}game${Fm}`,
              time: Hm.time
            })).map((mm => "ffText" in mm ? mm : {
              ffGame: Hm.game
            }));
            return [...dm, ...xm]
          }))
        }(mm, null !== (dm = Hm.games) && void 0 !== dm ? dm : []) : [{
          ffSlot: Um.ffSlotName
        }];
        var dm
      })).filter((mm => !("ffText" in mm) || "" !== mm.ffText))
    }

    function am(mm) {
      const Hm = new Date(mm);
      return Hm.setHours(0, 0, 0, 0), Hm.getTime()
    }

    function km(mm) {
      const Hm = mm.ffPlayed;
      return "ffGame" in Hm || null !== Hm.ffSchematicId ? "ffGame" in Hm ? `g${Hm.ffGame}` : `c${Hm.ffSchematicId}` : null
    }

    function Rm(mm) {
      switch (mm.ffKind) {
        case "played":
          return `${mm.ffPlayer}|played|${am(mm.ffAt)}`;
        case "achievements":
          return `${mm.ffPlayer}|achievements|${am(mm.ffAt)}`;
        default:
          return null
      }
    }

    function lm(mm, Hm) {
      var Um, dm;
      return (null !== (Um = Hm.ffMinutes) && void 0 !== Um ? Um : -1) - (null !== (dm = mm.ffMinutes) && void 0 !== dm ? dm : -1) || Hm.ffAt - mm.ffAt
    }

    function Im(mm, Hm) {
      if ("played" === mm.ffKind && "played" === Hm.ffKind) {
        const {
          ffPlays: Um,
          ...dm
        } = mm, xm = function(mm, Hm) {
          const Um = km(Hm),
            dm = null === Um ? -1 : mm.findIndex((mm => km(mm) === Um));
          if (-1 === dm) return [...mm, Hm];
          const xm = mm[dm],
            Am = null === xm.ffMinutes || null === Hm.ffMinutes ? null : xm.ffMinutes + Hm.ffMinutes;
          return mm.map(((mm, Um) => Um === dm ? {
            ...xm,
            ffAt: Math.max(xm.ffAt, Hm.ffAt),
            ffMinutes: Am
          } : mm))
        }(null !== Um && void 0 !== Um ? Um : [dm], Hm), Am = Math.max(mm.ffAt, Hm.ffAt);
        if (1 === xm.length) return {
          ...xm[0],
          ffAt: Am
        };
        const Dm = [...xm].sort(lm);
        return {
          ...Dm[0],
          ffAt: Am,
          ffPlays: Dm
        }
      }
      if ("achievements" === mm.ffKind && "achievements" === Hm.ffKind) {
        const Um = Array.from(new Set([...mm.ffKeys, ...Hm.ffKeys])).slice(0, dm.b);
        return {
          ...mm,
          ffAt: Math.max(mm.ffAt, Hm.ffAt),
          ffKeys: Um,
          ffCount: mm.ffCount + Hm.ffCount
        }
      }
      return mm
    }

    function Nm(mm) {
      const Hm = [],
        Um = new Map;
      for (const dm of function(mm) {
          return mm.map((mm => {
            if ("streakMilestone" !== mm.ffKind && "streakLost" !== mm.ffKind || mm.ffAt % xm.g !== xm.g - 1) return mm;
            const Hm = new Date(mm.ffAt),
              Um = new Date(Hm.getUTCFullYear(), Hm.getUTCMonth(), Hm.getUTCDate(), 12).getTime();
            return {
              ...mm,
              ffAt: Math.min(mm.ffAt, Um)
            }
          })).sort(((mm, Hm) => Hm.ffAt - mm.ffAt))
        }(mm)) {
        const mm = Rm(dm),
          xm = null === mm ? void 0 : Um.get(mm);
        void 0 === xm ? (null !== mm && Um.set(mm, Hm.length), Hm.push(dm)) : Hm[xm] = Im(Hm[xm], dm)
      }
      return Hm
    }

    function sm(mm) {
      const Hm = [];
      for (const Um of mm) {
        const mm = am(Um.ffAt),
          dm = Hm[Hm.length - 1];
        (null === dm || void 0 === dm ? void 0 : dm.dayStart) === mm ? dm.entries.push(Um) : Hm.push({
          dayStart: mm,
          entries: [Um]
        })
      }
      return Hm
    }

    function pm(mm, Hm, Um, dm) {
      const xm = am(dm);
      if (Um >= xm) return mm("friendsFeed:today");
      const Am = new Date(xm);
      return Am.setDate(Am.getDate() - 1), Um >= Am.getTime() ? mm("friendsFeed:yesterday") : new Date(Um).toLocaleDateString(Hm, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10812: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      g: () => Bm,
      h: () => Lm
    });
    var dm = Um(50),
      xm = Um(1988),
      Am = Um(10817);

    function Dm() {
      return Um.e(187).then((() => Um(44651)))
    }
    const Bm = "own";

    function Pm(mm, Hm, Um) {
      return xm.d.setFriendsFeedPrivacy(mm, Hm, Um)
    }

    function Lm(mm, Hm) {
      var Um;
      const [Lm, Fm] = (0, dm.useState)(null), [hm, bm] = (0, dm.useState)(null), am = (0, dm.useRef)({
        userContext: mm,
        target: Hm
      });
      am.current = {
        userContext: mm,
        target: Hm
      };
      const km = (0, dm.useRef)(0),
        Rm = (0, dm.useCallback)(((mm, Hm) => {
          const Um = () => am.current.userContext === mm && am.current.target === Hm;
          if (!Um()) return Promise.resolve(!1);
          const dm = ++km.current;
          return bm(null), xm.d.getFriendsFeed(mm, Hm === Bm ? null : Hm).then((xm => {
            if (dm !== km.current || !Um()) return !1;
            const Am = null === xm.ffEntries ? null : {
              entries: xm.ffEntries,
              players: xm.ffPlayers,
              isOwn: Hm === Bm,
              viewerName: mm.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Fm({
              userContext: mm,
              target: Hm,
              feed: Am,
              privacy: xm.ffPrivacy
            }), bm(null), !0
          }), (xm => (console.error("Failed to get the friends feed", xm), dm === km.current && Um() && bm({
            userContext: mm,
            target: Hm
          }), !1)))
        }), []),
        lm = (0, dm.useCallback)((() => {
          km.current++
        }), []),
        Im = (0, dm.useCallback)((() => null === Hm ? Promise.resolve(!1) : Rm(mm, Hm)), [mm, Hm, Rm]),
        {
          picks: Nm,
          setPick: sm
        } = (0, Am.e)(mm, Hm, Pm, Im, "Failed to set friends feed privacy");
      (0, dm.useEffect)((() => {
        if (null !== Hm) return Dm(), Rm(mm, Hm), lm
      }), [mm, Hm, Rm, lm]);
      const pm = (null === Lm || void 0 === Lm ? void 0 : Lm.target) === Hm && Lm.userContext === mm ? Lm : null,
        Mm = (0, dm.useMemo)((() => null !== pm && void 0 !== pm && pm.privacy ? {
          ...pm.privacy,
          ...Nm
        } : null), [pm, Nm]);
      let Km = "waiting";
      return pm ? Km = "answered" : (null === hm || void 0 === hm ? void 0 : hm.target) === Hm && hm.userContext === mm && (Km = "failed"), {
        feed: null !== (Um = null === pm || void 0 === pm ? void 0 : pm.feed) && void 0 !== Um ? Um : null,
        privacy: Mm,
        answer: Km,
        setPrivacy: sm,
        refetch: Im
      }
    }
  },
  10817: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(50),
      xm = Um(1814);

    function Am(mm, Hm, Um) {
      const dm = {
        ...mm
      };
      return dm[Hm] = Um, dm
    }

    function Dm(mm, Hm, Um, Dm, Bm) {
      const [Pm, Lm] = (0, dm.useState)(null), [Fm, hm] = (0, dm.useState)(Hm);
      Fm !== Hm && (hm(Hm), Lm(null));
      const bm = (0, dm.useRef)({}),
        am = (0, dm.useRef)(0),
        km = (0, dm.useRef)(null),
        Rm = (0, dm.useRef)({}),
        lm = (0, dm.useRef)(!0);
      (0, dm.useEffect)((() => (lm.current = !0, () => {
        lm.current = !1
      })), []);
      const Im = (0, dm.useCallback)(((mm, Hm, Um) => {
          Lm((dm => {
            const xm = (null === dm || void 0 === dm ? void 0 : dm.userContext) === mm ? dm.bySection : {};
            return {
              userContext: mm,
              bySection: Am(xm, Hm, Um)
            }
          }))
        }), []),
        Nm = (0, dm.useCallback)(((Hm, dm) => {
          var Pm;
          const Lm = ++am.current;
          bm.current[Hm] = Lm, Im(mm, Hm, dm);
          const Fm = () => bm.current[Hm] === Lm;
          Rm.current[Hm] = (null !== (Pm = Rm.current[Hm]) && void 0 !== Pm ? Pm : Promise.resolve()).then((() => Um(mm, Hm, dm))).then((() => {
            var Um;
            const xm = (null === (Um = km.current) || void 0 === Um ? void 0 : Um.userContext) === mm ? km.current.bySection : {};
            km.current = {
              userContext: mm,
              bySection: Am(xm, Hm, dm)
            }, Fm() && Dm(Hm)
          }), (Um => {
            if (console.error(Bm, Hm, Um), Fm()) {
              if (lm.current) {
                Im(mm, Hm, (() => {
                  var Um;
                  return (null === (Um = km.current) || void 0 === Um ? void 0 : Um.userContext) === mm ? km.current.bySection[Hm] : void 0
                })());
                const dm = null === Um || void 0 === Um ? void 0 : Um.errorMessageForUser;
                xm.NotificationProvider.showAlertPopup({
                  title: null !== dm && void 0 !== dm ? dm : "general:error",
                  confirmText: "general:ok"
                })
              }
              Dm(Hm).then((Um => {
                Um && lm.current && Fm() && Im(mm, Hm, void 0)
              }))
            }
          }))
        }), [mm, Um, Dm, Bm, Im]);
      return {
        picks: (0, dm.useMemo)((() => {
          const Hm = {},
            Um = (null === Pm || void 0 === Pm ? void 0 : Pm.userContext) === mm ? Pm.bySection : {};
          for (const mm of Object.keys(Um)) {
            const dm = Um[mm];
            void 0 !== dm && (Hm[mm] = dm)
          }
          return Hm
        }), [Pm, mm]),
        setPick: Nm
      }
    }
  },
  10809: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      f: () => xm,
      i: () => Am
    });
    const dm = 50,
      xm = ["gameAndTime", "gameOnly", "hidden"],
      Am = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);