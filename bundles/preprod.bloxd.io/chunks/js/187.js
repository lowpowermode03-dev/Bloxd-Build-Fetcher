export const id = 187;
export const ids = [187];
export const modules = {
  10786: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => fm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(7907),
      nm = Qm(54),
      gm = Qm(2014),
      Ym = Qm(2695),
      cm = Qm(1351),
      Km = Qm(7912),
      ym = Qm(1469),
      em = Qm(1835),
      Fm = Qm(1949),
      bm = Qm(2007),
      Vm = Qm(1934),
      Dm = Qm(7705),
      um = Qm(7978),
      Pm = Qm(1394),
      tm = Qm(1541),
      Jm = Qm(1523),
      Am = Qm(3002),
      Zm = Qm(10788),
      km = Qm(2294),
      om = Qm(1375);
    const Sm = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      Tm = Object.keys(Sm);

    function rm(mm) {
      let {
        hidden: xm,
        setHidden: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)(), [Om, gm] = (0, nm.useState)(!1), Ym = (0, nm.useRef)(null), cm = (0, nm.useRef)(null), Km = (0, nm.useCallback)((() => {
        gm(!1)
      }), []);
      (0, Am.b)(Ym, Km), (0, tm.w)("popup", cm, Km, Om), (0, nm.useEffect)((() => {
        if (!Om) return;
        const mm = mm => {
          "Escape" === mm.key && (mm.stopPropagation(), Km())
        };
        return window.addEventListener("keydown", mm, !0), () => {
          window.removeEventListener("keydown", mm, !0)
        }
      }), [Om, Km]);
      return (0, om.jsxs)("div", {
        ref: Ym,
        className: "FriendsFeedFilter",
        onClick: mm => {
          mm.target === mm.currentTarget && ((0, km.q)(), gm(!Om))
        },
        children: [(0, om.jsxs)(Vm.f, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: Om,
          onClick: () => {
            gm(!Om)
          },
          children: [am("friendsFeed:filter"), (0, om.jsx)(em.d, {
            name: Om ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), Om && (0, om.jsx)(Jm.e, {
          level: 3,
          surface: "raised",
          ref: cm,
          className: "FriendsFeedFilterMenu",
          children: Tm.map((mm => (0, om.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, om.jsxs)("span", {
              className: Xm()("FriendsFeedFilterTick", !xm.has(mm) && "FriendsFeedFilterTickChecked"),
              children: [(0, om.jsx)("input", {
                type: "checkbox",
                checked: !xm.has(mm),
                onChange: () => {
                  (mm => {
                    const am = new Set(xm);
                    am.has(mm) ? am.delete(mm) : am.add(mm), Qm(am)
                  })(mm)
                }
              }), (0, om.jsx)(em.d, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, om.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${mm}`,
              children: (0, om.jsx)(em.d, {
                name: Zm.f[mm]
              })
            }), (0, om.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: am(Sm[mm])
            })]
          }, mm)))
        })]
      })
    }
    var dm = Qm(10801);
    const sm = new Set,
      Gm = (0, nm.lazy)((() => (0, dm.b)().then((mm => ({
        default: mm.FriendsFeedList
      })))));

    function fm() {
      const {
        t: mm
      } = (0, ym.A)(), xm = (0, bm.useNavigatePreserveSearch)(), Qm = (0, gm.s)(), {
        userContext: am,
        isUserContextUpdating: tm
      } = (0, Pm.d)(), {
        feed: Jm,
        answer: Am,
        refetch: Zm
      } = (0, dm.f)(am, tm ? null : dm.c), [km, Sm] = (0, nm.useState)(sm);
      (0, nm.useEffect)((() => {
        Ym.gameBridge.send("leaveGame", {
          reloadPath: null
        }), cm.d.close({
          gameState: "landingPage"
        })
      }), [Qm.key]);
      const Tm = (0, um.j)(),
        Gm = (0, um.l)(Tm);
      (0, Dm.c)(Gm);
      const fm = "answered" === Am && (null === Jm || 0 === Jm.entries.length);
      return (0, nm.useEffect)((() => {
        fm && xm(Tm, {
          replace: !0
        })
      }), [fm, xm, Tm]), (0, om.jsxs)("div", {
        className: Xm()("FriendsFeedPage", (0, Om.o)()),
        children: [(0, om.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, om.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Km})`
            }
          })
        }), (0, om.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, om.jsx)(Vm.e, {
            padBack: !0,
            onClick: Gm,
            children: mm("general:back")
          })
        }), (0, om.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, om.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, om.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: mm("friendsFeed:title")
            }), Jm && Jm.entries.length > 0 && (0, om.jsx)(rm, {
              hidden: km,
              setHidden: Sm
            })]
          }), "failed" === Am && (0, om.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, om.jsx)(em.d, {
              name: "face-dizzy"
            }), (0, om.jsx)("div", {
              children: mm("friendsFeed:loadFailed")
            }), (0, om.jsx)(Vm.f, {
              onClick: () => {
                Zm()
              },
              children: mm("general:tryAgain")
            })]
          }), "waiting" === Am && (0, om.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, om.jsx)(Fm.c, {})
          }), Jm && Jm.entries.length > 0 && (0, om.jsx)(hm, {
            feed: Jm,
            hiddenKinds: km
          })]
        })]
      })
    }

    function hm(mm) {
      let {
        feed: xm,
        hiddenKinds: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)(), Xm = (0, nm.useMemo)((() => (0, Zm.r)(xm.entries)), [xm]), Om = (0, nm.useMemo)((() => Xm.filter((mm => !Qm.has(mm.ffKind)))), [Xm, Qm]);
      return 0 === Om.length ? (0, om.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: am("friendsFeed:filteredEmpty")
      }) : (0, om.jsx)(nm.Suspense, {
        fallback: (0, om.jsx)(Fm.c, {}),
        children: (0, om.jsx)(Gm, {
          feed: xm,
          entries: Om,
          expanded: !0
        })
      })
    }
  },
  10788: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      f: () => Om,
      j: () => Jm,
      k: () => Ym,
      m: () => gm,
      q: () => tm,
      r: () => Pm,
      u: () => em
    });
    var am = Qm(10793),
      Xm = Qm(135);
    const Om = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      nm = 3;

    function gm(mm, xm, Qm, am) {
      const Xm = Qm ? mm : mm.slice(0, am);
      return {
        listed: Xm,
        more: Math.max(0, xm - Xm.length),
        canOpen: Xm.length < mm.length
      }
    }

    function Ym(mm, xm, Qm, am) {
      switch (xm.ffKind) {
        case "published": {
          const mm = am.customGamePath({
            schematicId: xm.ffSchematicId,
            urlId: xm.ffGameUrlId,
            name: xm.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: xm.ffGameName,
              path: mm
            }
          }
        }
        case "achievements": {
          const mm = xm.ffKeys.map(am.achievementTitle).find((mm => null !== mm));
          if (mm) {
            const Qm = xm.ffCount - 1;
            return Qm > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: mm,
                count: Qm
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
          return 1 === xm.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: xm.ffCount
            },
            game: null
          }
        }
        case "played": {
          var Xm;
          const Qm = function(mm) {
            const xm = [];
            for (const Qm of mm) {
              const mm = null === Qm.game.path ? xm.find((mm => null === mm.game.path && mm.game.name === Qm.game.name)) : void 0;
              mm ? mm.minutes = null === mm.minutes || null === Qm.minutes ? null : mm.minutes + Qm.minutes : xm.push({
                ...Qm
              })
            }
            return xm.sort(((mm, xm) => {
              var Qm, am;
              return (null !== (Qm = xm.minutes) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.minutes) && void 0 !== am ? am : -1)
            }))
          }((null !== (Xm = xm.ffPlays) && void 0 !== Xm ? Xm : [xm]).map((xm => ({
            game: cm(mm, xm, am),
            minutes: xm.ffMinutes
          }))));
          if (Qm.length >= 2) {
            const mm = Qm.map((mm => {
              let {
                game: xm,
                minutes: Qm
              } = mm;
              return {
                game: xm,
                time: null === Qm ? null : am.formatMinutes(Qm)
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
            game: Om,
            minutes: nm
          } = Qm[0];
          return null === nm ? {
            key: "friendsFeed:played",
            values: {},
            game: Om
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: am.formatMinutes(nm)
            },
            game: Om
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: xm.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: Qm ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: xm.ffDays
            }, game: null
          }
      }
    }

    function cm(mm, xm, Qm) {
      const am = xm.ffPlayed;
      var Xm;
      return "ffGame" in am ? null !== (Xm = Qm.bloxdGame(am.ffGame)) && void 0 !== Xm ? Xm : {
        name: mm("friendsFeed:aGame"),
        path: null
      } : null === am.ffGameName || null === am.ffSchematicId ? {
        name: mm("friendsFeed:aWorld"),
        path: null
      } : {
        name: am.ffGameName,
        path: Qm.customGamePath({
          schematicId: am.ffSchematicId,
          urlId: am.ffGameUrlId,
          name: am.ffGameName
        })
      }
    }
    const Km = "\0";

    function ym(mm) {
      return mm.split(Km).map(((mm, xm) => xm % 2 === 1 ? {
        ffSlotName: mm
      } : {
        ffText: mm
      }))
    }

    function em(mm, xm) {
      return ym(mm(xm.key, {
        ...xm.values,
        player: `${Km}player${Km}`,
        game: `${Km}game${Km}`,
        games: `${Km}games${Km}`,
        more: `${Km}more${Km}`
      })).flatMap((Qm => {
        return "ffText" in Qm ? [Qm] : "games" === Qm.ffSlotName ? function(mm, xm) {
          return xm.flatMap(((xm, Qm) => {
            const am = 0 === Qm ? [] : [{
              ffText: mm("friendsFeed:listSeparator")
            }];
            if (null === xm.time) return [...am, {
              ffGame: xm.game
            }];
            const Xm = ym(mm("friendsFeed:gameFor", {
              game: `${Km}game${Km}`,
              time: xm.time
            })).map((mm => "ffText" in mm ? mm : {
              ffGame: xm.game
            }));
            return [...am, ...Xm]
          }))
        }(mm, null !== (am = xm.games) && void 0 !== am ? am : []) : [{
          ffSlot: Qm.ffSlotName
        }];
        var am
      })).filter((mm => !("ffText" in mm) || "" !== mm.ffText))
    }

    function Fm(mm) {
      const xm = new Date(mm);
      return xm.setHours(0, 0, 0, 0), xm.getTime()
    }

    function bm(mm) {
      const xm = mm.ffPlayed;
      return "ffGame" in xm || null !== xm.ffSchematicId ? "ffGame" in xm ? `g${xm.ffGame}` : `c${xm.ffSchematicId}` : null
    }

    function Vm(mm) {
      switch (mm.ffKind) {
        case "played":
          return `${mm.ffPlayer}|played|${Fm(mm.ffAt)}`;
        case "achievements":
          return `${mm.ffPlayer}|achievements|${Fm(mm.ffAt)}`;
        default:
          return null
      }
    }

    function Dm(mm, xm) {
      var Qm, am;
      return (null !== (Qm = xm.ffMinutes) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.ffMinutes) && void 0 !== am ? am : -1) || xm.ffAt - mm.ffAt
    }

    function um(mm, xm) {
      if ("played" === mm.ffKind && "played" === xm.ffKind) {
        const {
          ffPlays: Qm,
          ...am
        } = mm, Xm = function(mm, xm) {
          const Qm = bm(xm),
            am = null === Qm ? -1 : mm.findIndex((mm => bm(mm) === Qm));
          if (-1 === am) return [...mm, xm];
          const Xm = mm[am],
            Om = null === Xm.ffMinutes || null === xm.ffMinutes ? null : Xm.ffMinutes + xm.ffMinutes;
          return mm.map(((mm, Qm) => Qm === am ? {
            ...Xm,
            ffAt: Math.max(Xm.ffAt, xm.ffAt),
            ffMinutes: Om
          } : mm))
        }(null !== Qm && void 0 !== Qm ? Qm : [am], xm), Om = Math.max(mm.ffAt, xm.ffAt);
        if (1 === Xm.length) return {
          ...Xm[0],
          ffAt: Om
        };
        const nm = [...Xm].sort(Dm);
        return {
          ...nm[0],
          ffAt: Om,
          ffPlays: nm
        }
      }
      if ("achievements" === mm.ffKind && "achievements" === xm.ffKind) {
        const Qm = Array.from(new Set([...mm.ffKeys, ...xm.ffKeys])).slice(0, am.c);
        return {
          ...mm,
          ffAt: Math.max(mm.ffAt, xm.ffAt),
          ffKeys: Qm,
          ffCount: mm.ffCount + xm.ffCount
        }
      }
      return mm
    }

    function Pm(mm) {
      const xm = [],
        Qm = new Map;
      for (const am of function(mm) {
          return mm.map((mm => {
            if ("streakMilestone" !== mm.ffKind && "streakLost" !== mm.ffKind || mm.ffAt % Xm.e !== Xm.e - 1) return mm;
            const xm = new Date(mm.ffAt),
              Qm = new Date(xm.getUTCFullYear(), xm.getUTCMonth(), xm.getUTCDate(), 12).getTime();
            return {
              ...mm,
              ffAt: Math.min(mm.ffAt, Qm)
            }
          })).sort(((mm, xm) => xm.ffAt - mm.ffAt))
        }(mm)) {
        const mm = Vm(am),
          Xm = null === mm ? void 0 : Qm.get(mm);
        void 0 === Xm ? (null !== mm && Qm.set(mm, xm.length), xm.push(am)) : xm[Xm] = um(xm[Xm], am)
      }
      return xm
    }

    function tm(mm) {
      const xm = [];
      for (const Qm of mm) {
        const mm = Fm(Qm.ffAt),
          am = xm[xm.length - 1];
        (null === am || void 0 === am ? void 0 : am.dayStart) === mm ? am.entries.push(Qm) : xm.push({
          dayStart: mm,
          entries: [Qm]
        })
      }
      return xm
    }

    function Jm(mm, xm, Qm, am) {
      const Xm = Fm(am);
      if (Qm >= Xm) return mm("friendsFeed:today");
      const Om = new Date(Xm);
      return Om.setDate(Om.getDate() - 1), Qm >= Om.getTime() ? mm("friendsFeed:yesterday") : new Date(Qm).toLocaleDateString(xm, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10801: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => gm,
      f: () => cm
    });
    var am = Qm(54),
      Xm = Qm(1994),
      Om = Qm(10803);

    function nm() {
      return Qm.e(188).then((() => Qm(44290)))
    }
    const gm = "own";

    function Ym(mm, xm, Qm) {
      return Xm.b.setFriendsFeedPrivacy(mm, xm, Qm)
    }

    function cm(mm, xm) {
      var Qm;
      const [cm, Km] = (0, am.useState)(null), [ym, em] = (0, am.useState)(null), Fm = (0, am.useRef)({
        userContext: mm,
        target: xm
      });
      Fm.current = {
        userContext: mm,
        target: xm
      };
      const bm = (0, am.useRef)(0),
        Vm = (0, am.useCallback)(((mm, xm) => {
          const Qm = () => Fm.current.userContext === mm && Fm.current.target === xm;
          if (!Qm()) return Promise.resolve(!1);
          const am = ++bm.current;
          return em(null), Xm.b.getFriendsFeed(mm, xm === gm ? null : xm).then((Xm => {
            if (am !== bm.current || !Qm()) return !1;
            const Om = null === Xm.ffEntries ? null : {
              entries: Xm.ffEntries,
              players: Xm.ffPlayers,
              isOwn: xm === gm,
              viewerName: mm.getPlayerName(),
              fetchedAt: Date.now()
            };
            return Km({
              userContext: mm,
              target: xm,
              feed: Om,
              privacy: Xm.ffPrivacy
            }), em(null), !0
          }), (Xm => (console.error("Failed to get the friends feed", Xm), am === bm.current && Qm() && em({
            userContext: mm,
            target: xm
          }), !1)))
        }), []),
        Dm = (0, am.useCallback)((() => {
          bm.current++
        }), []),
        um = (0, am.useCallback)((() => null === xm ? Promise.resolve(!1) : Vm(mm, xm)), [mm, xm, Vm]),
        {
          picks: Pm,
          setPick: tm
        } = (0, Om.d)(mm, xm, Ym, um, "Failed to set friends feed privacy");
      (0, am.useEffect)((() => {
        if (null !== xm) return nm(), Vm(mm, xm), Dm
      }), [mm, xm, Vm, Dm]);
      const Jm = (null === cm || void 0 === cm ? void 0 : cm.target) === xm && cm.userContext === mm ? cm : null,
        Am = (0, am.useMemo)((() => null !== Jm && void 0 !== Jm && Jm.privacy ? {
          ...Jm.privacy,
          ...Pm
        } : null), [Jm, Pm]);
      let Zm = "waiting";
      return Jm ? Zm = "answered" : (null === ym || void 0 === ym ? void 0 : ym.target) === xm && ym.userContext === mm && (Zm = "failed"), {
        feed: null !== (Qm = null === Jm || void 0 === Jm ? void 0 : Jm.feed) && void 0 !== Qm ? Qm : null,
        privacy: Am,
        answer: Zm,
        setPrivacy: tm,
        refetch: um
      }
    }
  },
  10803: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(54),
      Xm = Qm(1805);

    function Om(mm, xm, Qm) {
      const am = {
        ...mm
      };
      return am[xm] = Qm, am
    }

    function nm(mm, xm, Qm, nm, gm) {
      const [Ym, cm] = (0, am.useState)(null), [Km, ym] = (0, am.useState)(xm);
      Km !== xm && (ym(xm), cm(null));
      const em = (0, am.useRef)({}),
        Fm = (0, am.useRef)(0),
        bm = (0, am.useRef)(null),
        Vm = (0, am.useRef)({}),
        Dm = (0, am.useRef)(!0);
      (0, am.useEffect)((() => (Dm.current = !0, () => {
        Dm.current = !1
      })), []);
      const um = (0, am.useCallback)(((mm, xm, Qm) => {
          cm((am => {
            const Xm = (null === am || void 0 === am ? void 0 : am.userContext) === mm ? am.bySection : {};
            return {
              userContext: mm,
              bySection: Om(Xm, xm, Qm)
            }
          }))
        }), []),
        Pm = (0, am.useCallback)(((xm, am) => {
          var Ym;
          const cm = ++Fm.current;
          em.current[xm] = cm, um(mm, xm, am);
          const Km = () => em.current[xm] === cm;
          Vm.current[xm] = (null !== (Ym = Vm.current[xm]) && void 0 !== Ym ? Ym : Promise.resolve()).then((() => Qm(mm, xm, am))).then((() => {
            var Qm;
            const Xm = (null === (Qm = bm.current) || void 0 === Qm ? void 0 : Qm.userContext) === mm ? bm.current.bySection : {};
            bm.current = {
              userContext: mm,
              bySection: Om(Xm, xm, am)
            }, Km() && nm(xm)
          }), (Qm => {
            if (console.error(gm, xm, Qm), Km()) {
              if (Dm.current) {
                um(mm, xm, (() => {
                  var Qm;
                  return (null === (Qm = bm.current) || void 0 === Qm ? void 0 : Qm.userContext) === mm ? bm.current.bySection[xm] : void 0
                })());
                const am = null === Qm || void 0 === Qm ? void 0 : Qm.errorMessageForUser;
                Xm.NotificationProvider.showAlertPopup({
                  title: null !== am && void 0 !== am ? am : "general:error",
                  confirmText: "general:ok"
                })
              }
              nm(xm).then((Qm => {
                Qm && Dm.current && Km() && um(mm, xm, void 0)
              }))
            }
          }))
        }), [mm, Qm, nm, gm, um]);
      return {
        picks: (0, am.useMemo)((() => {
          const xm = {},
            Qm = (null === Ym || void 0 === Ym ? void 0 : Ym.userContext) === mm ? Ym.bySection : {};
          for (const mm of Object.keys(Qm)) {
            const am = Qm[mm];
            void 0 !== am && (xm[mm] = am)
          }
          return xm
        }), [Ym, mm]),
        setPick: Pm
      }
    }
  },
  10793: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      e: () => Xm,
      h: () => Om
    });
    const am = 50,
      Xm = ["gameAndTime", "gameOnly", "hidden"],
      Om = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);