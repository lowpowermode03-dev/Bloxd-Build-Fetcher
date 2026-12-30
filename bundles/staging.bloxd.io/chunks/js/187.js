export const id = 187;
export const ids = [187];
export const modules = {
  10820: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => rD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(7929),
      TD = aD(70),
      vD = aD(2092),
      nD = aD(2772),
      sD = aD(1407),
      ID = aD(7934),
      uD = aD(1522),
      yD = aD(1911),
      SD = aD(2025),
      CD = aD(2079),
      FD = aD(2012),
      jD = aD(7739),
      VD = aD(7986),
      eD = aD(1454),
      bD = aD(1606),
      WD = aD(1583),
      wD = aD(3074),
      MD = aD(10829),
      AD = aD(2355),
      PD = aD(1435);
    const ND = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      GD = Object.keys(ND);

    function tD(DD) {
      let {
        hidden: ED,
        setHidden: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)(), [kD, vD] = (0, TD.useState)(!1), nD = (0, TD.useRef)(null), sD = (0, TD.useRef)(null), ID = (0, TD.useCallback)((() => {
        vD(!1)
      }), []);
      (0, wD.e)(nD, ID), (0, bD.v)("popup", sD, ID, kD), (0, TD.useEffect)((() => {
        if (!kD) return;
        const DD = DD => {
          "Escape" === DD.key && (DD.stopPropagation(), ID())
        };
        return window.addEventListener("keydown", DD, !0), () => {
          window.removeEventListener("keydown", DD, !0)
        }
      }), [kD, ID]);
      return (0, PD.jsxs)("div", {
        ref: nD,
        className: "FriendsFeedFilter",
        onClick: DD => {
          DD.target === DD.currentTarget && ((0, AD.q)(), vD(!kD))
        },
        children: [(0, PD.jsxs)(FD.h, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: kD,
          onClick: () => {
            vD(!kD)
          },
          children: [cD("friendsFeed:filter"), (0, PD.jsx)(yD.e, {
            name: kD ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), kD && (0, PD.jsx)(WD.c, {
          level: 3,
          surface: "raised",
          ref: sD,
          className: "FriendsFeedFilterMenu",
          children: GD.map((DD => (0, PD.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, PD.jsxs)("span", {
              className: mD()("FriendsFeedFilterTick", !ED.has(DD) && "FriendsFeedFilterTickChecked"),
              children: [(0, PD.jsx)("input", {
                type: "checkbox",
                checked: !ED.has(DD),
                onChange: () => {
                  (DD => {
                    const cD = new Set(ED);
                    cD.has(DD) ? cD.delete(DD) : cD.add(DD), aD(cD)
                  })(DD)
                }
              }), (0, PD.jsx)(yD.e, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, PD.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${DD}`,
              children: (0, PD.jsx)(yD.e, {
                name: MD.g[DD]
              })
            }), (0, PD.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: cD(ND[DD])
            })]
          }, DD)))
        })]
      })
    }
    var KD = aD(10844);
    const HD = new Set,
      QD = (0, TD.lazy)((() => (0, KD.e)().then((DD => ({
        default: DD.FriendsFeedList
      })))));

    function rD() {
      const {
        t: DD
      } = (0, uD.H)(), ED = (0, CD.useNavigatePreserveSearch)(), aD = (0, vD.o)(), {
        userContext: cD,
        isUserContextUpdating: bD
      } = (0, eD.d)(), {
        feed: WD,
        answer: wD,
        refetch: MD
      } = (0, KD.i)(cD, bD ? null : KD.f), [AD, ND] = (0, TD.useState)(HD);
      (0, TD.useEffect)((() => {
        nD.gameBridge.send("leaveGame", {
          reloadPath: null
        }), sD.f.close({
          gameState: "landingPage"
        })
      }), [aD.key]);
      const GD = (0, VD.e)(),
        QD = (0, VD.h)(GD);
      (0, jD.b)(QD);
      const rD = "answered" === wD && (null === WD || 0 === WD.entries.length);
      return (0, TD.useEffect)((() => {
        rD && ED(GD, {
          replace: !0
        })
      }), [rD, ED, GD]), (0, PD.jsxs)("div", {
        className: mD()("FriendsFeedPage", (0, kD.p)()),
        children: [(0, PD.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, PD.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${ID})`
            }
          })
        }), (0, PD.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, PD.jsx)(FD.d, {
            padBack: !0,
            onClick: QD,
            children: DD("general:back")
          })
        }), (0, PD.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, PD.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, PD.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: DD("friendsFeed:title")
            }), WD && WD.entries.length > 0 && (0, PD.jsx)(tD, {
              hidden: AD,
              setHidden: ND
            })]
          }), "failed" === wD && (0, PD.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, PD.jsx)(yD.e, {
              name: "face-dizzy"
            }), (0, PD.jsx)("div", {
              children: DD("friendsFeed:loadFailed")
            }), (0, PD.jsx)(FD.h, {
              onClick: () => {
                MD()
              },
              children: DD("general:tryAgain")
            })]
          }), "waiting" === wD && (0, PD.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, PD.jsx)(SD.c, {})
          }), WD && WD.entries.length > 0 && (0, PD.jsx)(qD, {
            feed: WD,
            hiddenKinds: AD
          })]
        })]
      })
    }

    function qD(DD) {
      let {
        feed: ED,
        hiddenKinds: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)(), mD = (0, TD.useMemo)((() => (0, MD.s)(ED.entries)), [ED]), kD = (0, TD.useMemo)((() => mD.filter((DD => !aD.has(DD.ffKind)))), [mD, aD]);
      return 0 === kD.length ? (0, PD.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: cD("friendsFeed:filteredEmpty")
      }) : (0, PD.jsx)(TD.Suspense, {
        fallback: (0, PD.jsx)(SD.c, {}),
        children: (0, PD.jsx)(QD, {
          feed: ED,
          entries: kD,
          expanded: !0
        })
      })
    }
  },
  10829: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      g: () => kD,
      i: () => WD,
      l: () => nD,
      o: () => vD,
      r: () => bD,
      s: () => eD,
      u: () => yD
    });
    var cD = aD(10837),
      mD = aD(148);
    const kD = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      TD = 3;

    function vD(DD, ED, aD, cD) {
      const mD = aD ? DD : DD.slice(0, cD);
      return {
        listed: mD,
        more: Math.max(0, ED - mD.length),
        canOpen: mD.length < DD.length
      }
    }

    function nD(DD, ED, aD, cD) {
      switch (ED.ffKind) {
        case "published": {
          const DD = cD.customGamePath({
            schematicId: ED.ffSchematicId,
            urlId: ED.ffGameUrlId,
            name: ED.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: ED.ffGameName,
              path: DD
            }
          }
        }
        case "achievements": {
          const DD = ED.ffKeys.map(cD.achievementTitle).find((DD => null !== DD));
          if (DD) {
            const aD = ED.ffCount - 1;
            return aD > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: DD,
                count: aD
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: DD
              },
              game: null
            }
          }
          return 1 === ED.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: ED.ffCount
            },
            game: null
          }
        }
        case "played": {
          var mD;
          const aD = function(DD) {
            const ED = [];
            for (const aD of DD) {
              const DD = null === aD.game.path ? ED.find((DD => null === DD.game.path && DD.game.name === aD.game.name)) : void 0;
              DD ? DD.minutes = null === DD.minutes || null === aD.minutes ? null : DD.minutes + aD.minutes : ED.push({
                ...aD
              })
            }
            return ED.sort(((DD, ED) => {
              var aD, cD;
              return (null !== (aD = ED.minutes) && void 0 !== aD ? aD : -1) - (null !== (cD = DD.minutes) && void 0 !== cD ? cD : -1)
            }))
          }((null !== (mD = ED.ffPlays) && void 0 !== mD ? mD : [ED]).map((ED => ({
            game: sD(DD, ED, cD),
            minutes: ED.ffMinutes
          }))));
          if (aD.length >= 2) {
            const DD = aD.map((DD => {
              let {
                game: ED,
                minutes: aD
              } = DD;
              return {
                game: ED,
                time: null === aD ? null : cD.formatMinutes(aD)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: DD
            }
          }
          const {
            game: kD,
            minutes: TD
          } = aD[0];
          return null === TD ? {
            key: "friendsFeed:played",
            values: {},
            game: kD
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: cD.formatMinutes(TD)
            },
            game: kD
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: ED.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: aD ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: ED.ffDays
            }, game: null
          }
      }
    }

    function sD(DD, ED, aD) {
      const cD = ED.ffPlayed;
      var mD;
      return "ffGame" in cD ? null !== (mD = aD.bloxdGame(cD.ffGame)) && void 0 !== mD ? mD : {
        name: DD("friendsFeed:aGame"),
        path: null
      } : null === cD.ffGameName || null === cD.ffSchematicId ? {
        name: DD("friendsFeed:aWorld"),
        path: null
      } : {
        name: cD.ffGameName,
        path: aD.customGamePath({
          schematicId: cD.ffSchematicId,
          urlId: cD.ffGameUrlId,
          name: cD.ffGameName
        })
      }
    }
    const ID = "\0";

    function uD(DD) {
      return DD.split(ID).map(((DD, ED) => ED % 2 === 1 ? {
        ffSlotName: DD
      } : {
        ffText: DD
      }))
    }

    function yD(DD, ED) {
      return uD(DD(ED.key, {
        ...ED.values,
        player: `${ID}player${ID}`,
        game: `${ID}game${ID}`,
        games: `${ID}games${ID}`,
        more: `${ID}more${ID}`
      })).flatMap((aD => {
        return "ffText" in aD ? [aD] : "games" === aD.ffSlotName ? function(DD, ED) {
          return ED.flatMap(((ED, aD) => {
            const cD = 0 === aD ? [] : [{
              ffText: DD("friendsFeed:listSeparator")
            }];
            if (null === ED.time) return [...cD, {
              ffGame: ED.game
            }];
            const mD = uD(DD("friendsFeed:gameFor", {
              game: `${ID}game${ID}`,
              time: ED.time
            })).map((DD => "ffText" in DD ? DD : {
              ffGame: ED.game
            }));
            return [...cD, ...mD]
          }))
        }(DD, null !== (cD = ED.games) && void 0 !== cD ? cD : []) : [{
          ffSlot: aD.ffSlotName
        }];
        var cD
      })).filter((DD => !("ffText" in DD) || "" !== DD.ffText))
    }

    function SD(DD) {
      const ED = new Date(DD);
      return ED.setHours(0, 0, 0, 0), ED.getTime()
    }

    function CD(DD) {
      const ED = DD.ffPlayed;
      return "ffGame" in ED || null !== ED.ffSchematicId ? "ffGame" in ED ? `g${ED.ffGame}` : `c${ED.ffSchematicId}` : null
    }

    function FD(DD) {
      switch (DD.ffKind) {
        case "played":
          return `${DD.ffPlayer}|played|${SD(DD.ffAt)}`;
        case "achievements":
          return `${DD.ffPlayer}|achievements|${SD(DD.ffAt)}`;
        default:
          return null
      }
    }

    function jD(DD, ED) {
      var aD, cD;
      return (null !== (aD = ED.ffMinutes) && void 0 !== aD ? aD : -1) - (null !== (cD = DD.ffMinutes) && void 0 !== cD ? cD : -1) || ED.ffAt - DD.ffAt
    }

    function VD(DD, ED) {
      if ("played" === DD.ffKind && "played" === ED.ffKind) {
        const {
          ffPlays: aD,
          ...cD
        } = DD, mD = function(DD, ED) {
          const aD = CD(ED),
            cD = null === aD ? -1 : DD.findIndex((DD => CD(DD) === aD));
          if (-1 === cD) return [...DD, ED];
          const mD = DD[cD],
            kD = null === mD.ffMinutes || null === ED.ffMinutes ? null : mD.ffMinutes + ED.ffMinutes;
          return DD.map(((DD, aD) => aD === cD ? {
            ...mD,
            ffAt: Math.max(mD.ffAt, ED.ffAt),
            ffMinutes: kD
          } : DD))
        }(null !== aD && void 0 !== aD ? aD : [cD], ED), kD = Math.max(DD.ffAt, ED.ffAt);
        if (1 === mD.length) return {
          ...mD[0],
          ffAt: kD
        };
        const TD = [...mD].sort(jD);
        return {
          ...TD[0],
          ffAt: kD,
          ffPlays: TD
        }
      }
      if ("achievements" === DD.ffKind && "achievements" === ED.ffKind) {
        const aD = Array.from(new Set([...DD.ffKeys, ...ED.ffKeys])).slice(0, cD.e);
        return {
          ...DD,
          ffAt: Math.max(DD.ffAt, ED.ffAt),
          ffKeys: aD,
          ffCount: DD.ffCount + ED.ffCount
        }
      }
      return DD
    }

    function eD(DD) {
      const ED = [],
        aD = new Map;
      for (const cD of function(DD) {
          return DD.map((DD => {
            if ("streakMilestone" !== DD.ffKind && "streakLost" !== DD.ffKind || DD.ffAt % mD.g !== mD.g - 1) return DD;
            const ED = new Date(DD.ffAt),
              aD = new Date(ED.getUTCFullYear(), ED.getUTCMonth(), ED.getUTCDate(), 12).getTime();
            return {
              ...DD,
              ffAt: Math.min(DD.ffAt, aD)
            }
          })).sort(((DD, ED) => ED.ffAt - DD.ffAt))
        }(DD)) {
        const DD = FD(cD),
          mD = null === DD ? void 0 : aD.get(DD);
        void 0 === mD ? (null !== DD && aD.set(DD, ED.length), ED.push(cD)) : ED[mD] = VD(ED[mD], cD)
      }
      return ED
    }

    function bD(DD) {
      const ED = [];
      for (const aD of DD) {
        const DD = SD(aD.ffAt),
          cD = ED[ED.length - 1];
        (null === cD || void 0 === cD ? void 0 : cD.dayStart) === DD ? cD.entries.push(aD) : ED.push({
          dayStart: DD,
          entries: [aD]
        })
      }
      return ED
    }

    function WD(DD, ED, aD, cD) {
      const mD = SD(cD);
      if (aD >= mD) return DD("friendsFeed:today");
      const kD = new Date(mD);
      return kD.setDate(kD.getDate() - 1), aD >= kD.getTime() ? DD("friendsFeed:yesterday") : new Date(aD).toLocaleDateString(ED, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10844: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      f: () => vD,
      i: () => sD
    });
    var cD = aD(70),
      mD = aD(2062),
      kD = aD(10851);

    function TD() {
      return aD.e(188).then((() => aD(44665)))
    }
    const vD = "own";

    function nD(DD, ED, aD) {
      return mD.b.setFriendsFeedPrivacy(DD, ED, aD)
    }

    function sD(DD, ED) {
      var aD;
      const [sD, ID] = (0, cD.useState)(null), [uD, yD] = (0, cD.useState)(null), SD = (0, cD.useRef)({
        userContext: DD,
        target: ED
      });
      SD.current = {
        userContext: DD,
        target: ED
      };
      const CD = (0, cD.useRef)(0),
        FD = (0, cD.useCallback)(((DD, ED) => {
          const aD = () => SD.current.userContext === DD && SD.current.target === ED;
          if (!aD()) return Promise.resolve(!1);
          const cD = ++CD.current;
          return yD(null), mD.b.getFriendsFeed(DD, ED === vD ? null : ED).then((mD => {
            if (cD !== CD.current || !aD()) return !1;
            const kD = null === mD.ffEntries ? null : {
              entries: mD.ffEntries,
              players: mD.ffPlayers,
              isOwn: ED === vD,
              viewerName: DD.getPlayerName(),
              fetchedAt: Date.now()
            };
            return ID({
              userContext: DD,
              target: ED,
              feed: kD,
              privacy: mD.ffPrivacy
            }), yD(null), !0
          }), (mD => (console.error("Failed to get the friends feed", mD), cD === CD.current && aD() && yD({
            userContext: DD,
            target: ED
          }), !1)))
        }), []),
        jD = (0, cD.useCallback)((() => {
          CD.current++
        }), []),
        VD = (0, cD.useCallback)((() => null === ED ? Promise.resolve(!1) : FD(DD, ED)), [DD, ED, FD]),
        {
          picks: eD,
          setPick: bD
        } = (0, kD.b)(DD, ED, nD, VD, "Failed to set friends feed privacy");
      (0, cD.useEffect)((() => {
        if (null !== ED) return TD(), FD(DD, ED), jD
      }), [DD, ED, FD, jD]);
      const WD = (null === sD || void 0 === sD ? void 0 : sD.target) === ED && sD.userContext === DD ? sD : null,
        wD = (0, cD.useMemo)((() => null !== WD && void 0 !== WD && WD.privacy ? {
          ...WD.privacy,
          ...eD
        } : null), [WD, eD]);
      let MD = "waiting";
      return WD ? MD = "answered" : (null === uD || void 0 === uD ? void 0 : uD.target) === ED && uD.userContext === DD && (MD = "failed"), {
        feed: null !== (aD = null === WD || void 0 === WD ? void 0 : WD.feed) && void 0 !== aD ? aD : null,
        privacy: wD,
        answer: MD,
        setPrivacy: bD,
        refetch: VD
      }
    }
  },
  10851: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(70),
      mD = aD(1870);

    function kD(DD, ED, aD) {
      const cD = {
        ...DD
      };
      return cD[ED] = aD, cD
    }

    function TD(DD, ED, aD, TD, vD) {
      const [nD, sD] = (0, cD.useState)(null), [ID, uD] = (0, cD.useState)(ED);
      ID !== ED && (uD(ED), sD(null));
      const yD = (0, cD.useRef)({}),
        SD = (0, cD.useRef)(0),
        CD = (0, cD.useRef)(null),
        FD = (0, cD.useRef)({}),
        jD = (0, cD.useRef)(!0);
      (0, cD.useEffect)((() => (jD.current = !0, () => {
        jD.current = !1
      })), []);
      const VD = (0, cD.useCallback)(((DD, ED, aD) => {
          sD((cD => {
            const mD = (null === cD || void 0 === cD ? void 0 : cD.userContext) === DD ? cD.bySection : {};
            return {
              userContext: DD,
              bySection: kD(mD, ED, aD)
            }
          }))
        }), []),
        eD = (0, cD.useCallback)(((ED, cD) => {
          var nD;
          const sD = ++SD.current;
          yD.current[ED] = sD, VD(DD, ED, cD);
          const ID = () => yD.current[ED] === sD;
          FD.current[ED] = (null !== (nD = FD.current[ED]) && void 0 !== nD ? nD : Promise.resolve()).then((() => aD(DD, ED, cD))).then((() => {
            var aD;
            const mD = (null === (aD = CD.current) || void 0 === aD ? void 0 : aD.userContext) === DD ? CD.current.bySection : {};
            CD.current = {
              userContext: DD,
              bySection: kD(mD, ED, cD)
            }, ID() && TD(ED)
          }), (aD => {
            if (console.error(vD, ED, aD), ID()) {
              if (jD.current) {
                VD(DD, ED, (() => {
                  var aD;
                  return (null === (aD = CD.current) || void 0 === aD ? void 0 : aD.userContext) === DD ? CD.current.bySection[ED] : void 0
                })());
                const cD = null === aD || void 0 === aD ? void 0 : aD.errorMessageForUser;
                mD.NotificationProvider.showAlertPopup({
                  title: null !== cD && void 0 !== cD ? cD : "general:error",
                  confirmText: "general:ok"
                })
              }
              TD(ED).then((aD => {
                aD && jD.current && ID() && VD(DD, ED, void 0)
              }))
            }
          }))
        }), [DD, aD, TD, vD, VD]);
      return {
        picks: (0, cD.useMemo)((() => {
          const ED = {},
            aD = (null === nD || void 0 === nD ? void 0 : nD.userContext) === DD ? nD.bySection : {};
          for (const DD of Object.keys(aD)) {
            const cD = aD[DD];
            void 0 !== cD && (ED[DD] = cD)
          }
          return ED
        }), [nD, DD]),
        setPick: eD
      }
    }
  },
  10837: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      h: () => mD,
      k: () => kD
    });
    const cD = 50,
      mD = ["gameAndTime", "gameOnly", "hidden"],
      kD = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);