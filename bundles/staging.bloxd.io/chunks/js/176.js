export const id = 176;
export const ids = [176];
export const modules = {
  9985: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => TE
    });
    var uE = XE(86),
      OE = XE(2059),
      pE = XE(780),
      lE = XE(2630),
      UE = XE(1394),
      DE = XE(7593),
      qE = XE(1530),
      CE = XE(1897),
      IE = XE(2001),
      cE = XE(2050),
      LE = XE(1991),
      ME = XE(7050),
      eE = XE(1441),
      AE = XE(9992),
      PE = XE(10007),
      oE = XE(1412);
    const JE = (0, uE.lazy)((() => (0, PE.e)().then((EE => ({
      default: EE.FriendsFeedList
    })))));

    function TE() {
      const {
        t: EE
      } = (0, qE.F)(), mE = (0, cE.useNavigatePreserveSearch)(), XE = (0, OE.w)(), {
        userContext: AE,
        isUserContextUpdating: JE
      } = (0, eE.d)(), {
        feed: TE,
        answer: bE,
        refetch: HE
      } = (0, PE.m)(AE, JE ? null : PE.i);
      (0, uE.useEffect)((() => {
        lE.gameBridge.send("leaveGame", {
          reloadPath: null
        }), UE.f.close({
          gameState: "landingPage"
        })
      }), [XE.key]);
      const hE = (0, pE.i)({
          name: AE.getPlayerName()
        }),
        jE = () => {
          const EE = (0, cE.getPreviousLocation)();
          JE ? (0, cE.navigateToHomePage)() : null === EE || EE.startsWith("/play") ? mE(hE) : mE(-1)
        };
      (0, ME.d)(jE);
      const zE = "answered" === bE && (null === TE || 0 === TE.entries.length);
      return (0, uE.useEffect)((() => {
        zE && mE(hE, {
          replace: !0
        })
      }), [zE, mE, hE]), (0, oE.jsxs)("div", {
        className: "FriendsFeedPage",
        children: [(0, oE.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, oE.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${DE})`
            }
          })
        }), (0, oE.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, oE.jsx)(LE.d, {
            onClick: jE,
            children: EE("general:back")
          })
        }), (0, oE.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, oE.jsx)("h1", {
            className: "FriendsFeedPageTitle FullyFancyText",
            children: EE("friendsFeed:title")
          }), "failed" === bE && (0, oE.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, oE.jsx)(CE.d, {
              name: "face-dizzy"
            }), (0, oE.jsx)("div", {
              children: EE("friendsFeed:loadFailed")
            }), (0, oE.jsx)(LE.f, {
              onClick: () => {
                HE()
              },
              children: EE("general:tryAgain")
            })]
          }), "waiting" === bE && (0, oE.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, oE.jsx)(IE.b, {})
          }), TE && TE.entries.length > 0 && (0, oE.jsx)(yE, {
            feed: TE
          })]
        })]
      })
    }

    function yE(EE) {
      let {
        feed: mE
      } = EE;
      const XE = (0, uE.useMemo)((() => (0, AE.o)(mE.entries)), [mE]);
      return (0, oE.jsx)(uE.Suspense, {
        fallback: (0, oE.jsx)(IE.b, {}),
        children: (0, oE.jsx)(JE, {
          feed: mE,
          entries: XE,
          expanded: !0
        })
      })
    }
  },
  9992: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      d: () => pE,
      e: () => AE,
      f: () => DE,
      h: () => UE,
      k: () => eE,
      o: () => ME,
      r: () => CE
    });
    var uE = XE(9999),
      OE = XE(460);
    const pE = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      lE = 3;

    function UE(EE, mE, XE, uE) {
      const OE = XE ? EE : EE.slice(0, uE);
      return {
        listed: OE,
        more: Math.max(0, mE - OE.length),
        canOpen: OE.length < EE.length
      }
    }

    function DE(EE, mE, XE, uE) {
      switch (mE.ffKind) {
        case "published": {
          const EE = uE.customGamePath({
            schematicId: mE.ffSchematicId,
            urlId: mE.ffGameUrlId,
            name: mE.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: mE.ffGameName,
              path: EE
            }
          }
        }
        case "achievements": {
          const EE = mE.ffKeys.map(uE.achievementTitle).find((EE => null !== EE));
          if (EE) {
            const XE = mE.ffCount - 1;
            return XE > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: EE,
                count: XE
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: EE
              },
              game: null
            }
          }
          return 1 === mE.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: mE.ffCount
            },
            game: null
          }
        }
        case "played": {
          const XE = mE.ffPlayed;
          let pE;
          var OE;
          if ("ffGame" in XE) pE = null !== (OE = uE.bloxdGame(XE.ffGame)) && void 0 !== OE ? OE : {
            name: EE("friendsFeed:aGame"),
            path: null
          };
          else pE = null === XE.ffGameName || null === XE.ffSchematicId ? {
            name: EE("friendsFeed:aWorld"),
            path: null
          } : {
            name: XE.ffGameName,
            path: uE.customGamePath({
              schematicId: XE.ffSchematicId,
              urlId: XE.ffGameUrlId,
              name: XE.ffGameName
            })
          };
          return null === mE.ffMinutes ? {
            key: "friendsFeed:played",
            values: {},
            game: pE
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: uE.formatMinutes(mE.ffMinutes)
            },
            game: pE
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: mE.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: XE ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: mE.ffDays
            }, game: null
          }
      }
    }
    const qE = "\0";

    function CE(EE, mE) {
      return EE(mE.key, {
        ...mE.values,
        player: `${qE}player${qE}`,
        game: `${qE}game${qE}`,
        more: `${qE}more${qE}`
      }).split(qE).map(((EE, mE) => mE % 2 === 1 ? {
        ffSlot: EE
      } : {
        ffText: EE
      })).filter((EE => !("ffText" in EE) || "" !== EE.ffText))
    }

    function IE(EE) {
      const mE = new Date(EE);
      return mE.setHours(0, 0, 0, 0), mE.getTime()
    }

    function cE(EE) {
      switch (EE.ffKind) {
        case "played": {
          const mE = EE.ffPlayed;
          if (!("ffGame" in mE) && null === mE.ffSchematicId) return null;
          const XE = "ffGame" in mE ? `g${mE.ffGame}` : `c${mE.ffSchematicId}`;
          return `${EE.ffPlayer}|played|${XE}|${IE(EE.ffAt)}`
        }
        case "achievements":
          return `${EE.ffPlayer}|achievements|${IE(EE.ffAt)}`;
        default:
          return null
      }
    }

    function LE(EE, mE) {
      if ("played" === EE.ffKind && "played" === mE.ffKind) {
        const XE = null === EE.ffMinutes || null === mE.ffMinutes ? null : EE.ffMinutes + mE.ffMinutes;
        return {
          ...EE,
          ffAt: Math.max(EE.ffAt, mE.ffAt),
          ffMinutes: XE
        }
      }
      if ("achievements" === EE.ffKind && "achievements" === mE.ffKind) {
        const XE = Array.from(new Set([...EE.ffKeys, ...mE.ffKeys])).slice(0, uE.b);
        return {
          ...EE,
          ffAt: Math.max(EE.ffAt, mE.ffAt),
          ffKeys: XE,
          ffCount: EE.ffCount + mE.ffCount
        }
      }
      return EE
    }

    function ME(EE) {
      const mE = [],
        XE = new Map;
      for (const uE of function(EE) {
          return EE.map((EE => {
            if ("streakMilestone" !== EE.ffKind && "streakLost" !== EE.ffKind || EE.ffAt % OE.f !== OE.f - 1) return EE;
            const mE = new Date(EE.ffAt),
              XE = new Date(mE.getUTCFullYear(), mE.getUTCMonth(), mE.getUTCDate(), 12).getTime();
            return {
              ...EE,
              ffAt: Math.min(EE.ffAt, XE)
            }
          })).sort(((EE, mE) => mE.ffAt - EE.ffAt))
        }(EE)) {
        const EE = cE(uE),
          OE = null === EE ? void 0 : XE.get(EE);
        void 0 === OE ? (null !== EE && XE.set(EE, mE.length), mE.push(uE)) : mE[OE] = LE(mE[OE], uE)
      }
      return mE
    }

    function eE(EE) {
      const mE = [];
      for (const XE of EE) {
        const EE = IE(XE.ffAt),
          uE = mE[mE.length - 1];
        (null === uE || void 0 === uE ? void 0 : uE.dayStart) === EE ? uE.entries.push(XE) : mE.push({
          dayStart: EE,
          entries: [XE]
        })
      }
      return mE
    }

    function AE(EE, mE, XE, uE) {
      const OE = IE(uE);
      if (XE >= OE) return EE("friendsFeed:today");
      const pE = new Date(OE);
      return pE.setDate(pE.getDate() - 1), XE >= pE.getTime() ? EE("friendsFeed:yesterday") : new Date(XE).toLocaleDateString(mE, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10007: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      i: () => UE,
      m: () => qE
    });
    var uE = XE(86),
      OE = XE(2032),
      pE = XE(10015);

    function lE() {
      return XE.e(177).then((() => XE(43475)))
    }
    const UE = "own";

    function DE(EE, mE, XE) {
      return OE.b.setFriendsFeedPrivacy(EE, mE, XE)
    }

    function qE(EE, mE) {
      var XE;
      const [qE, CE] = (0, uE.useState)(null), [IE, cE] = (0, uE.useState)(null), LE = (0, uE.useRef)({
        userContext: EE,
        target: mE
      });
      LE.current = {
        userContext: EE,
        target: mE
      };
      const ME = (0, uE.useRef)(0),
        eE = (0, uE.useCallback)(((EE, mE) => {
          const XE = () => LE.current.userContext === EE && LE.current.target === mE;
          if (!XE()) return Promise.resolve(!1);
          const uE = ++ME.current;
          return cE(null), OE.b.getFriendsFeed(EE, mE === UE ? null : mE).then((OE => {
            if (uE !== ME.current || !XE()) return !1;
            const pE = null === OE.ffEntries ? null : {
              entries: OE.ffEntries,
              players: OE.ffPlayers,
              isOwn: mE === UE,
              viewerName: EE.getPlayerName(),
              fetchedAt: Date.now()
            };
            return CE({
              userContext: EE,
              target: mE,
              feed: pE,
              privacy: OE.ffPrivacy
            }), cE(null), !0
          }), (OE => (console.error("Failed to get the friends feed", OE), uE === ME.current && XE() && cE({
            userContext: EE,
            target: mE
          }), !1)))
        }), []),
        AE = (0, uE.useCallback)((() => {
          ME.current++
        }), []),
        PE = (0, uE.useCallback)((() => null === mE ? Promise.resolve(!1) : eE(EE, mE)), [EE, mE, eE]),
        {
          picks: oE,
          setPick: JE
        } = (0, pE.e)(EE, mE, DE, PE, "Failed to set friends feed privacy");
      (0, uE.useEffect)((() => {
        if (null !== mE) return lE(), eE(EE, mE), AE
      }), [EE, mE, eE, AE]);
      const TE = (null === qE || void 0 === qE ? void 0 : qE.target) === mE && qE.userContext === EE ? qE : null,
        yE = (0, uE.useMemo)((() => null !== TE && void 0 !== TE && TE.privacy ? {
          ...TE.privacy,
          ...oE
        } : null), [TE, oE]);
      let bE = "waiting";
      return TE ? bE = "answered" : (null === IE || void 0 === IE ? void 0 : IE.target) === mE && IE.userContext === EE && (bE = "failed"), {
        feed: null !== (XE = null === TE || void 0 === TE ? void 0 : TE.feed) && void 0 !== XE ? XE : null,
        privacy: yE,
        answer: bE,
        setPrivacy: JE,
        refetch: PE
      }
    }
  },
  10015: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(86),
      OE = XE(1850);

    function pE(EE, mE, XE) {
      const uE = {
        ...EE
      };
      return uE[mE] = XE, uE
    }

    function lE(EE, mE, XE, lE, UE) {
      const [DE, qE] = (0, uE.useState)(null), [CE, IE] = (0, uE.useState)(mE);
      CE !== mE && (IE(mE), qE(null));
      const cE = (0, uE.useRef)({}),
        LE = (0, uE.useRef)(0),
        ME = (0, uE.useRef)(null),
        eE = (0, uE.useRef)({}),
        AE = (0, uE.useRef)(!0);
      (0, uE.useEffect)((() => (AE.current = !0, () => {
        AE.current = !1
      })), []);
      const PE = (0, uE.useCallback)(((EE, mE, XE) => {
          qE((uE => {
            const OE = (null === uE || void 0 === uE ? void 0 : uE.userContext) === EE ? uE.bySection : {};
            return {
              userContext: EE,
              bySection: pE(OE, mE, XE)
            }
          }))
        }), []),
        oE = (0, uE.useCallback)(((mE, uE) => {
          var DE;
          const qE = ++LE.current;
          cE.current[mE] = qE, PE(EE, mE, uE);
          const CE = () => cE.current[mE] === qE;
          eE.current[mE] = (null !== (DE = eE.current[mE]) && void 0 !== DE ? DE : Promise.resolve()).then((() => XE(EE, mE, uE))).then((() => {
            var XE;
            const OE = (null === (XE = ME.current) || void 0 === XE ? void 0 : XE.userContext) === EE ? ME.current.bySection : {};
            ME.current = {
              userContext: EE,
              bySection: pE(OE, mE, uE)
            }, CE() && lE(mE)
          }), (XE => {
            if (console.error(UE, mE, XE), CE()) {
              if (AE.current) {
                PE(EE, mE, (() => {
                  var XE;
                  return (null === (XE = ME.current) || void 0 === XE ? void 0 : XE.userContext) === EE ? ME.current.bySection[mE] : void 0
                })());
                const uE = null === XE || void 0 === XE ? void 0 : XE.errorMessageForUser;
                OE.NotificationProvider.showAlertPopup({
                  title: null !== uE && void 0 !== uE ? uE : "general:error",
                  confirmText: "general:ok"
                })
              }
              lE(mE).then((XE => {
                XE && AE.current && CE() && PE(EE, mE, void 0)
              }))
            }
          }))
        }), [EE, XE, lE, UE, PE]);
      return {
        picks: (0, uE.useMemo)((() => {
          const mE = {},
            XE = (null === DE || void 0 === DE ? void 0 : DE.userContext) === EE ? DE.bySection : {};
          for (const EE of Object.keys(XE)) {
            const uE = XE[EE];
            void 0 !== uE && (mE[EE] = uE)
          }
          return mE
        }), [DE, EE]),
        setPick: oE
      }
    }
  },
  9999: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      d: () => OE,
      e: () => pE
    });
    const uE = 50,
      OE = ["gameAndTime", "gameOnly", "hidden"],
      pE = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);