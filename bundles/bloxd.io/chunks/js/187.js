export const id = 187;
export const ids = [187];
export const modules = {
  11038: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => EC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(8065),
      gC = zC(81),
      yC = zC(2081),
      kC = zC(2744),
      GC = zC(1426),
      vC = zC(8070),
      pC = zC(1598),
      nC = zC(1918),
      MC = zC(2009),
      NC = zC(2068),
      iC = zC(1992),
      tC = zC(7872),
      JC = zC(8140),
      fC = zC(1473),
      UC = zC(1654),
      SC = zC(1644),
      PC = zC(3105),
      WC = zC(11047),
      VC = zC(2333),
      aC = zC(1449);
    const HC = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      RC = Object.keys(HC);

    function OC(CC) {
      let {
        hidden: FC,
        setHidden: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)(), [cC, yC] = (0, gC.useState)(!1), kC = (0, gC.useRef)(null), GC = (0, gC.useRef)(null), vC = (0, gC.useCallback)((() => {
        yC(!1)
      }), []);
      (0, PC.d)(kC, vC), (0, UC.j)("popup", GC, vC, cC), (0, gC.useEffect)((() => {
        if (!cC) return;
        const CC = CC => {
          "Escape" === CC.key && (CC.stopPropagation(), vC())
        };
        return window.addEventListener("keydown", CC, !0), () => {
          window.removeEventListener("keydown", CC, !0)
        }
      }), [cC, vC]);
      const MC = CC => {
        const IC = new Set(FC);
        IC.has(CC) ? IC.delete(CC) : IC.add(CC), zC(IC)
      };
      return (0, aC.jsxs)("div", {
        ref: kC,
        className: "FriendsFeedFilter",
        onClick: CC => {
          CC.target === CC.currentTarget && ((0, VC.r)(), yC(!cC))
        },
        children: [(0, aC.jsxs)(iC.h, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: cC,
          onClick: () => {
            yC(!cC)
          },
          children: [IC("friendsFeed:filter"), (0, aC.jsx)(nC.d, {
            name: cC ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), cC && (0, aC.jsx)(SC.d, {
          level: 3,
          surface: "raised",
          ref: GC,
          className: "FriendsFeedFilterMenu",
          children: RC.map((CC => (0, aC.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, aC.jsxs)("span", {
              className: wC()("FriendsFeedFilterTick", !FC.has(CC) && "FriendsFeedFilterTickChecked"),
              children: [(0, aC.jsx)("input", {
                type: "checkbox",
                checked: !FC.has(CC),
                onChange: () => {
                  MC(CC)
                }
              }), (0, aC.jsx)(nC.d, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, aC.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${CC}`,
              children: (0, aC.jsx)(nC.d, {
                name: WC.d[CC]
              })
            }), (0, aC.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: IC(HC[CC])
            })]
          }, CC)))
        })]
      })
    }
    var bC = zC(11063);
    const xC = new Set,
      ZC = (0, gC.lazy)((() => (0, bC.e)().then((CC => ({
        default: CC.FriendsFeedList
      })))));

    function EC() {
      const {
        t: CC
      } = (0, pC.D)(), FC = (0, NC.useNavigatePreserveSearch)(), zC = (0, yC.t)(), {
        userContext: IC,
        isUserContextUpdating: UC
      } = (0, fC.d)(), {
        feed: SC,
        answer: PC,
        refetch: WC
      } = (0, bC.j)(IC, UC ? null : bC.i), [VC, HC] = (0, gC.useState)(xC);
      (0, gC.useEffect)((() => {
        kC.gameBridge.send("leaveGame", {
          reloadPath: null
        }), GC.f.close({
          gameState: "landingPage"
        })
      }), [zC.key]);
      const RC = (0, JC.f)(),
        ZC = (0, JC.i)(RC);
      (0, tC.d)(ZC);
      const EC = "answered" === PC && (null === SC || 0 === SC.entries.length);
      return (0, gC.useEffect)((() => {
        EC && FC(RC, {
          replace: !0
        })
      }), [EC, FC, RC]), (0, aC.jsxs)("div", {
        className: wC()("FriendsFeedPage", (0, cC.l)()),
        children: [(0, aC.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, aC.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${vC})`
            }
          })
        }), (0, aC.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, aC.jsx)(iC.d, {
            padBack: !0,
            onClick: ZC,
            children: CC("general:back")
          })
        }), (0, aC.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, aC.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, aC.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: CC("friendsFeed:title")
            }), SC && SC.entries.length > 0 && (0, aC.jsx)(OC, {
              hidden: VC,
              setHidden: HC
            })]
          }), "failed" === PC && (0, aC.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, aC.jsx)(nC.d, {
              name: "face-dizzy"
            }), (0, aC.jsx)("div", {
              children: CC("friendsFeed:loadFailed")
            }), (0, aC.jsx)(iC.h, {
              onClick: () => {
                WC()
              },
              children: CC("general:tryAgain")
            })]
          }), "waiting" === PC && (0, aC.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, aC.jsx)(MC.b, {})
          }), SC && SC.entries.length > 0 && (0, aC.jsx)(QC, {
            feed: SC,
            hiddenKinds: VC
          })]
        })]
      })
    }

    function QC(CC) {
      let {
        feed: FC,
        hiddenKinds: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)(), wC = (0, gC.useMemo)((() => (0, WC.m)(FC.entries)), [FC]), cC = (0, gC.useMemo)((() => wC.filter((CC => !zC.has(CC.ffKind)))), [wC, zC]);
      return 0 === cC.length ? (0, aC.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: IC("friendsFeed:filteredEmpty")
      }) : (0, aC.jsx)(gC.Suspense, {
        fallback: (0, aC.jsx)(MC.b, {}),
        children: (0, aC.jsx)(ZC, {
          feed: FC,
          entries: cC,
          expanded: !0
        })
      })
    }
  },
  11047: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      d: () => cC,
      g: () => aC,
      i: () => kC,
      j: () => yC,
      k: () => VC,
      m: () => PC,
      n: () => NC
    });
    var IC = zC(11054),
      wC = zC(169);
    const cC = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      gC = 3;

    function yC(CC, FC, zC, IC) {
      const wC = zC ? CC : CC.slice(0, IC);
      return {
        listed: wC,
        more: Math.max(0, FC - wC.length),
        canOpen: wC.length < CC.length
      }
    }

    function kC(CC, FC, zC, IC) {
      switch (FC.ffKind) {
        case "published": {
          const CC = IC.customGamePath({
            schematicId: FC.ffSchematicId,
            urlId: FC.ffGameUrlId,
            name: FC.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: FC.ffGameName,
              path: CC
            }
          }
        }
        case "achievements": {
          const CC = FC.ffKeys.map(IC.achievementTitle).find((CC => null !== CC));
          if (CC) {
            const zC = FC.ffCount - 1;
            return zC > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: CC,
                count: zC
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: CC
              },
              game: null
            }
          }
          return 1 === FC.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: FC.ffCount
            },
            game: null
          }
        }
        case "played": {
          var wC;
          const zC = GC((null !== (wC = FC.ffPlays) && void 0 !== wC ? wC : [FC]).map((FC => ({
            game: vC(CC, FC, IC),
            minutes: FC.ffMinutes
          }))));
          if (zC.length >= 2) {
            const CC = zC.map((CC => {
              let {
                game: FC,
                minutes: zC
              } = CC;
              return {
                game: FC,
                time: null === zC ? null : IC.formatMinutes(zC)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: CC
            }
          }
          const {
            game: cC,
            minutes: gC
          } = zC[0];
          return null === gC ? {
            key: "friendsFeed:played",
            values: {},
            game: cC
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: IC.formatMinutes(gC)
            },
            game: cC
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: FC.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: zC ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: FC.ffDays
            }, game: null
          }
      }
    }

    function GC(CC) {
      const FC = [];
      for (const zC of CC) {
        const CC = null === zC.game.path ? FC.find((CC => null === CC.game.path && CC.game.name === zC.game.name)) : void 0;
        CC ? CC.minutes = null === CC.minutes || null === zC.minutes ? null : CC.minutes + zC.minutes : FC.push({
          ...zC
        })
      }
      return FC.sort(((CC, FC) => {
        var zC, IC;
        return (null !== (zC = FC.minutes) && void 0 !== zC ? zC : -1) - (null !== (IC = CC.minutes) && void 0 !== IC ? IC : -1)
      }))
    }

    function vC(CC, FC, zC) {
      const IC = FC.ffPlayed;
      var wC;
      return "ffGame" in IC ? null !== (wC = zC.bloxdGame(IC.ffGame)) && void 0 !== wC ? wC : {
        name: CC("friendsFeed:aGame"),
        path: null
      } : null === IC.ffGameName || null === IC.ffSchematicId ? {
        name: CC("friendsFeed:aWorld"),
        path: null
      } : {
        name: IC.ffGameName,
        path: zC.customGamePath({
          schematicId: IC.ffSchematicId,
          urlId: IC.ffGameUrlId,
          name: IC.ffGameName
        })
      }
    }
    const pC = "\0";

    function nC(CC) {
      return CC.split(pC).map(((CC, FC) => FC % 2 === 1 ? {
        ffSlotName: CC
      } : {
        ffText: CC
      }))
    }

    function MC(CC, FC) {
      return FC.flatMap(((FC, zC) => {
        const IC = 0 === zC ? [] : [{
          ffText: CC("friendsFeed:listSeparator")
        }];
        if (null === FC.time) return [...IC, {
          ffGame: FC.game
        }];
        const wC = nC(CC("friendsFeed:gameFor", {
          game: `${pC}game${pC}`,
          time: FC.time
        })).map((CC => "ffText" in CC ? CC : {
          ffGame: FC.game
        }));
        return [...IC, ...wC]
      }))
    }

    function NC(CC, FC) {
      return nC(CC(FC.key, {
        ...FC.values,
        player: `${pC}player${pC}`,
        game: `${pC}game${pC}`,
        games: `${pC}games${pC}`,
        more: `${pC}more${pC}`
      })).flatMap((zC => {
        return "ffText" in zC ? [zC] : "games" === zC.ffSlotName ? MC(CC, null !== (IC = FC.games) && void 0 !== IC ? IC : []) : [{
          ffSlot: zC.ffSlotName
        }];
        var IC
      })).filter((CC => !("ffText" in CC) || "" !== CC.ffText))
    }

    function iC(CC) {
      const FC = new Date(CC);
      return FC.setHours(0, 0, 0, 0), FC.getTime()
    }

    function tC(CC) {
      const FC = CC.ffPlayed;
      return "ffGame" in FC || null !== FC.ffSchematicId ? "ffGame" in FC ? `g${FC.ffGame}` : `c${FC.ffSchematicId}` : null
    }

    function JC(CC) {
      switch (CC.ffKind) {
        case "played":
          return `${CC.ffPlayer}|played|${iC(CC.ffAt)}`;
        case "achievements":
          return `${CC.ffPlayer}|achievements|${iC(CC.ffAt)}`;
        default:
          return null
      }
    }

    function fC(CC, FC) {
      const zC = tC(FC),
        IC = null === zC ? -1 : CC.findIndex((CC => tC(CC) === zC));
      if (-1 === IC) return [...CC, FC];
      const wC = CC[IC],
        cC = null === wC.ffMinutes || null === FC.ffMinutes ? null : wC.ffMinutes + FC.ffMinutes;
      return CC.map(((CC, zC) => zC === IC ? {
        ...wC,
        ffAt: Math.max(wC.ffAt, FC.ffAt),
        ffMinutes: cC
      } : CC))
    }

    function UC(CC, FC) {
      var zC, IC;
      return (null !== (zC = FC.ffMinutes) && void 0 !== zC ? zC : -1) - (null !== (IC = CC.ffMinutes) && void 0 !== IC ? IC : -1) || FC.ffAt - CC.ffAt
    }

    function SC(CC, FC) {
      if ("played" === CC.ffKind && "played" === FC.ffKind) {
        const {
          ffPlays: zC,
          ...IC
        } = CC, wC = fC(null !== zC && void 0 !== zC ? zC : [IC], FC), cC = Math.max(CC.ffAt, FC.ffAt);
        if (1 === wC.length) return {
          ...wC[0],
          ffAt: cC
        };
        const gC = [...wC].sort(UC);
        return {
          ...gC[0],
          ffAt: cC,
          ffPlays: gC
        }
      }
      if ("achievements" === CC.ffKind && "achievements" === FC.ffKind) {
        const zC = Array.from(new Set([...CC.ffKeys, ...FC.ffKeys])).slice(0, IC.e);
        return {
          ...CC,
          ffAt: Math.max(CC.ffAt, FC.ffAt),
          ffKeys: zC,
          ffCount: CC.ffCount + FC.ffCount
        }
      }
      return CC
    }

    function PC(CC) {
      const FC = [],
        zC = new Map;
      for (const IC of WC(CC)) {
        const CC = JC(IC),
          wC = null === CC ? void 0 : zC.get(CC);
        void 0 === wC ? (null !== CC && zC.set(CC, FC.length), FC.push(IC)) : FC[wC] = SC(FC[wC], IC)
      }
      return FC
    }

    function WC(CC) {
      return CC.map((CC => {
        if ("streakMilestone" !== CC.ffKind && "streakLost" !== CC.ffKind || CC.ffAt % wC.h !== wC.h - 1) return CC;
        const FC = new Date(CC.ffAt),
          zC = new Date(FC.getUTCFullYear(), FC.getUTCMonth(), FC.getUTCDate(), 12).getTime();
        return {
          ...CC,
          ffAt: Math.min(CC.ffAt, zC)
        }
      })).sort(((CC, FC) => FC.ffAt - CC.ffAt))
    }

    function VC(CC) {
      const FC = [];
      for (const zC of CC) {
        const CC = iC(zC.ffAt),
          IC = FC[FC.length - 1];
        (null === IC || void 0 === IC ? void 0 : IC.dayStart) === CC ? IC.entries.push(zC) : FC.push({
          dayStart: CC,
          entries: [zC]
        })
      }
      return FC
    }

    function aC(CC, FC, zC, IC) {
      const wC = iC(IC);
      if (zC >= wC) return CC("friendsFeed:today");
      const cC = new Date(wC);
      return cC.setDate(cC.getDate() - 1), zC >= cC.getTime() ? CC("friendsFeed:yesterday") : new Date(zC).toLocaleDateString(FC, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  11063: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      i: () => yC,
      j: () => GC
    });
    var IC = zC(81),
      wC = zC(2052),
      cC = zC(11072);

    function gC() {
      return zC.e(188).then((() => zC(44626)))
    }
    const yC = "own";

    function kC(CC, FC, zC) {
      return wC.d.setFriendsFeedPrivacy(CC, FC, zC)
    }

    function GC(CC, FC) {
      var zC;
      const [GC, vC] = (0, IC.useState)(null), [pC, nC] = (0, IC.useState)(null), MC = (0, IC.useRef)({
        userContext: CC,
        target: FC
      });
      MC.current = {
        userContext: CC,
        target: FC
      };
      const NC = (0, IC.useRef)(0),
        iC = (0, IC.useCallback)(((CC, FC) => {
          const zC = () => MC.current.userContext === CC && MC.current.target === FC;
          if (!zC()) return Promise.resolve(!1);
          const IC = ++NC.current;
          return nC(null), wC.d.getFriendsFeed(CC, FC === yC ? null : FC).then((wC => {
            if (IC !== NC.current || !zC()) return !1;
            const cC = null === wC.ffEntries ? null : {
              entries: wC.ffEntries,
              players: wC.ffPlayers,
              isOwn: FC === yC,
              viewerName: CC.getPlayerName(),
              fetchedAt: Date.now()
            };
            return vC({
              userContext: CC,
              target: FC,
              feed: cC,
              privacy: wC.ffPrivacy
            }), nC(null), !0
          }), (wC => (console.error("Failed to get the friends feed", wC), IC === NC.current && zC() && nC({
            userContext: CC,
            target: FC
          }), !1)))
        }), []),
        tC = (0, IC.useCallback)((() => {
          NC.current++
        }), []),
        JC = (0, IC.useCallback)((() => null === FC ? Promise.resolve(!1) : iC(CC, FC)), [CC, FC, iC]),
        {
          picks: fC,
          setPick: UC
        } = (0, cC.e)(CC, FC, kC, JC, "Failed to set friends feed privacy");
      (0, IC.useEffect)((() => {
        if (null !== FC) return gC(), iC(CC, FC), tC
      }), [CC, FC, iC, tC]);
      const SC = (null === GC || void 0 === GC ? void 0 : GC.target) === FC && GC.userContext === CC ? GC : null,
        PC = (0, IC.useMemo)((() => null !== SC && void 0 !== SC && SC.privacy ? {
          ...SC.privacy,
          ...fC
        } : null), [SC, fC]);
      let WC = "waiting";
      return SC ? WC = "answered" : (null === pC || void 0 === pC ? void 0 : pC.target) === FC && pC.userContext === CC && (WC = "failed"), {
        feed: null !== (zC = null === SC || void 0 === SC ? void 0 : SC.feed) && void 0 !== zC ? zC : null,
        privacy: PC,
        answer: WC,
        setPrivacy: UC,
        refetch: JC
      }
    }
  },
  11072: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC
    });
    var IC = zC(81),
      wC = zC(1874);

    function cC(CC, FC, zC) {
      const IC = {
        ...CC
      };
      return IC[FC] = zC, IC
    }

    function gC(CC, FC, zC, gC, yC) {
      const [kC, GC] = (0, IC.useState)(null), [vC, pC] = (0, IC.useState)(FC);
      vC !== FC && (pC(FC), GC(null));
      const nC = (0, IC.useRef)({}),
        MC = (0, IC.useRef)(0),
        NC = (0, IC.useRef)(null),
        iC = (0, IC.useRef)({}),
        tC = (0, IC.useRef)(!0);
      (0, IC.useEffect)((() => (tC.current = !0, () => {
        tC.current = !1
      })), []);
      const JC = (0, IC.useCallback)(((CC, FC, zC) => {
          GC((IC => {
            const wC = (null === IC || void 0 === IC ? void 0 : IC.userContext) === CC ? IC.bySection : {};
            return {
              userContext: CC,
              bySection: cC(wC, FC, zC)
            }
          }))
        }), []),
        fC = (0, IC.useCallback)(((FC, IC) => {
          var kC;
          const GC = ++MC.current;
          nC.current[FC] = GC, JC(CC, FC, IC);
          const vC = () => nC.current[FC] === GC,
            pC = () => {
              var zC;
              return (null === (zC = NC.current) || void 0 === zC ? void 0 : zC.userContext) === CC ? NC.current.bySection[FC] : void 0
            };
          iC.current[FC] = (null !== (kC = iC.current[FC]) && void 0 !== kC ? kC : Promise.resolve()).then((() => zC(CC, FC, IC))).then((() => {
            var zC;
            const wC = (null === (zC = NC.current) || void 0 === zC ? void 0 : zC.userContext) === CC ? NC.current.bySection : {};
            NC.current = {
              userContext: CC,
              bySection: cC(wC, FC, IC)
            }, vC() && gC(FC)
          }), (zC => {
            if (console.error(yC, FC, zC), vC()) {
              if (tC.current) {
                JC(CC, FC, pC());
                const IC = null === zC || void 0 === zC ? void 0 : zC.errorMessageForUser;
                wC.NotificationProvider.showAlertPopup({
                  title: null !== IC && void 0 !== IC ? IC : "general:error",
                  confirmText: "general:ok"
                })
              }
              gC(FC).then((zC => {
                zC && tC.current && vC() && JC(CC, FC, void 0)
              }))
            }
          }))
        }), [CC, zC, gC, yC, JC]);
      return {
        picks: (0, IC.useMemo)((() => {
          const FC = {},
            zC = (null === kC || void 0 === kC ? void 0 : kC.userContext) === CC ? kC.bySection : {};
          for (const CC of Object.keys(zC)) {
            const IC = zC[CC];
            void 0 !== IC && (FC[CC] = IC)
          }
          return FC
        }), [kC, CC]),
        setPick: fC
      }
    }
  },
  11054: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      i: () => wC,
      j: () => cC
    });
    const IC = 50,
      wC = ["gameAndTime", "gameOnly", "hidden"],
      cC = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);