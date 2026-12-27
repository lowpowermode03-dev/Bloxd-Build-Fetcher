export const id = 185;
export const ids = [185];
export const modules = {
  10577: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => XZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(7695),
      pZ = QZ(74),
      yZ = QZ(1979),
      rZ = QZ(2637),
      NZ = QZ(1364),
      gZ = QZ(7703),
      IZ = QZ(1509),
      CZ = QZ(1829),
      KZ = QZ(1923),
      vZ = QZ(1970),
      uZ = QZ(1909),
      qZ = QZ(7483),
      zZ = QZ(7772),
      hZ = QZ(1422),
      oZ = QZ(1590),
      nZ = QZ(1581),
      JZ = QZ(2960),
      cZ = QZ(10581),
      bZ = QZ(1395);
    const AZ = {
        played: "friendsFeed:filterPlayed",
        achievements: "friendsFeed:filterAchievements",
        published: "friendsFeed:filterPublished",
        streakMilestone: "friendsFeed:filterStreakMilestone",
        streakLost: "friendsFeed:filterStreakLost"
      },
      WZ = Object.keys(AZ);

    function SZ(ZZ) {
      let {
        hidden: fZ,
        setHidden: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)(), [GZ, yZ] = (0, pZ.useState)(!1), rZ = (0, pZ.useRef)(null), NZ = (0, pZ.useRef)(null), gZ = (0, pZ.useCallback)((() => {
        yZ(!1)
      }), []);
      (0, JZ.e)(rZ, gZ), (0, oZ.p)("popup", NZ, gZ, GZ), (0, pZ.useEffect)((() => {
        if (!GZ) return;
        const ZZ = ZZ => {
          "Escape" === ZZ.key && (ZZ.stopPropagation(), gZ())
        };
        return window.addEventListener("keydown", ZZ, !0), () => {
          window.removeEventListener("keydown", ZZ, !0)
        }
      }), [GZ, gZ]);
      return (0, bZ.jsxs)("div", {
        ref: rZ,
        className: "FriendsFeedFilter",
        onClick: ZZ => {
          ZZ.target === ZZ.currentTarget && yZ(!GZ)
        },
        children: [(0, bZ.jsxs)(uZ.d, {
          className: "FriendsFeedFilterButton",
          ariaExpanded: GZ,
          onClick: () => {
            yZ(!GZ)
          },
          children: [aZ("friendsFeed:filter"), (0, bZ.jsx)(CZ.d, {
            name: GZ ? "caret-up" : "caret-down",
            className: "FriendsFeedFilterCaret"
          })]
        }), GZ && (0, bZ.jsx)(nZ.d, {
          level: 3,
          surface: "raised",
          ref: NZ,
          className: "FriendsFeedFilterMenu",
          children: WZ.map((ZZ => (0, bZ.jsxs)("label", {
            className: "FriendsFeedFilterEntry",
            "data-pad-focusable": !0,
            children: [(0, bZ.jsxs)("span", {
              className: sZ()("FriendsFeedFilterTick", !fZ.has(ZZ) && "FriendsFeedFilterTickChecked"),
              children: [(0, bZ.jsx)("input", {
                type: "checkbox",
                checked: !fZ.has(ZZ),
                onChange: () => {
                  (ZZ => {
                    const aZ = new Set(fZ);
                    aZ.has(ZZ) ? aZ.delete(ZZ) : aZ.add(ZZ), QZ(aZ)
                  })(ZZ)
                }
              }), (0, bZ.jsx)(CZ.d, {
                name: "check",
                className: "FriendsFeedFilterTickMark"
              })]
            }), (0, bZ.jsx)("span", {
              className: `FriendsFeedFilterKind FriendsFeedFilterKind-${ZZ}`,
              children: (0, bZ.jsx)(CZ.d, {
                name: cZ.g[ZZ]
              })
            }), (0, bZ.jsx)("span", {
              className: "FriendsFeedFilterName",
              children: aZ(AZ[ZZ])
            })]
          }, ZZ)))
        })]
      })
    }
    var LZ = QZ(10591);
    const eZ = new Set,
      MZ = (0, pZ.lazy)((() => (0, LZ.c)().then((ZZ => ({
        default: ZZ.FriendsFeedList
      })))));

    function XZ() {
      const {
        t: ZZ
      } = (0, IZ.J)(), fZ = (0, vZ.useNavigatePreserveSearch)(), QZ = (0, yZ.y)(), {
        userContext: aZ,
        isUserContextUpdating: oZ
      } = (0, hZ.d)(), {
        feed: nZ,
        answer: JZ,
        refetch: cZ
      } = (0, LZ.g)(aZ, oZ ? null : LZ.d), [AZ, WZ] = (0, pZ.useState)(eZ);
      (0, pZ.useEffect)((() => {
        rZ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), NZ.f.close({
          gameState: "landingPage"
        })
      }), [QZ.key]);
      const MZ = (0, zZ.g)(),
        XZ = (0, zZ.i)(MZ);
      (0, qZ.c)(XZ);
      const EZ = "answered" === JZ && (null === nZ || 0 === nZ.entries.length);
      return (0, pZ.useEffect)((() => {
        EZ && fZ(MZ, {
          replace: !0
        })
      }), [EZ, fZ, MZ]), (0, bZ.jsxs)("div", {
        className: sZ()("FriendsFeedPage", (0, GZ.n)()),
        children: [(0, bZ.jsx)("div", {
          className: "FriendsFeedPageBackground",
          children: (0, bZ.jsx)("div", {
            className: "FriendsFeedPageBackgroundTexture",
            style: {
              backgroundImage: `url(${gZ})`
            }
          })
        }), (0, bZ.jsx)("div", {
          className: "FriendsFeedPageHeader",
          children: (0, bZ.jsx)(uZ.b, {
            onClick: XZ,
            children: ZZ("general:back")
          })
        }), (0, bZ.jsxs)("div", {
          className: "FriendsFeedPageBody",
          children: [(0, bZ.jsxs)("div", {
            className: "FriendsFeedPageTitleRow",
            children: [(0, bZ.jsx)("h1", {
              className: "FriendsFeedPageTitle FullyFancyText",
              children: ZZ("friendsFeed:title")
            }), nZ && nZ.entries.length > 0 && (0, bZ.jsx)(SZ, {
              hidden: AZ,
              setHidden: WZ
            })]
          }), "failed" === JZ && (0, bZ.jsxs)("div", {
            className: "FriendsFeedPageMessage",
            children: [(0, bZ.jsx)(CZ.d, {
              name: "face-dizzy"
            }), (0, bZ.jsx)("div", {
              children: ZZ("friendsFeed:loadFailed")
            }), (0, bZ.jsx)(uZ.d, {
              onClick: () => {
                cZ()
              },
              children: ZZ("general:tryAgain")
            })]
          }), "waiting" === JZ && (0, bZ.jsx)("div", {
            className: "FriendsFeedPageMessage",
            children: (0, bZ.jsx)(KZ.d, {})
          }), nZ && nZ.entries.length > 0 && (0, bZ.jsx)(dZ, {
            feed: nZ,
            hiddenKinds: AZ
          })]
        })]
      })
    }

    function dZ(ZZ) {
      let {
        feed: fZ,
        hiddenKinds: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)(), sZ = (0, pZ.useMemo)((() => (0, cZ.w)(fZ.entries)), [fZ]), GZ = (0, pZ.useMemo)((() => sZ.filter((ZZ => !QZ.has(ZZ.ffKind)))), [sZ, QZ]);
      return 0 === GZ.length ? (0, bZ.jsx)("div", {
        className: "FriendsFeedPageFilteredEmpty",
        children: aZ("friendsFeed:filteredEmpty")
      }) : (0, bZ.jsx)(pZ.Suspense, {
        fallback: (0, bZ.jsx)(KZ.d, {}),
        children: (0, bZ.jsx)(MZ, {
          feed: fZ,
          entries: GZ,
          expanded: !0
        })
      })
    }
  },
  10581: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      g: () => GZ,
      k: () => nZ,
      l: () => rZ,
      p: () => yZ,
      t: () => oZ,
      w: () => hZ,
      y: () => CZ
    });
    var aZ = QZ(10586),
      sZ = QZ(167);
    const GZ = {
        published: "hammer",
        achievements: "trophy",
        played: "gamepad",
        streakMilestone: "fire",
        streakLost: "heart-crack"
      },
      pZ = 3;

    function yZ(ZZ, fZ, QZ, aZ) {
      const sZ = QZ ? ZZ : ZZ.slice(0, aZ);
      return {
        listed: sZ,
        more: Math.max(0, fZ - sZ.length),
        canOpen: sZ.length < ZZ.length
      }
    }

    function rZ(ZZ, fZ, QZ, aZ) {
      switch (fZ.ffKind) {
        case "published": {
          const ZZ = aZ.customGamePath({
            schematicId: fZ.ffSchematicId,
            urlId: fZ.ffGameUrlId,
            name: fZ.ffGameName
          });
          return {
            key: "friendsFeed:published",
            values: {},
            game: {
              name: fZ.ffGameName,
              path: ZZ
            }
          }
        }
        case "achievements": {
          const ZZ = fZ.ffKeys.map(aZ.achievementTitle).find((ZZ => null !== ZZ));
          if (ZZ) {
            const QZ = fZ.ffCount - 1;
            return QZ > 0 ? {
              key: "friendsFeed:achievementAndMore",
              values: {
                achievement: ZZ,
                count: QZ
              },
              game: null
            } : {
              key: "friendsFeed:achievement",
              values: {
                achievement: ZZ
              },
              game: null
            }
          }
          return 1 === fZ.ffCount ? {
            key: "friendsFeed:achievementsOne",
            values: {},
            game: null
          } : {
            key: "friendsFeed:achievementsMany",
            values: {
              count: fZ.ffCount
            },
            game: null
          }
        }
        case "played": {
          var sZ;
          const QZ = function(ZZ) {
            const fZ = [];
            for (const QZ of ZZ) {
              const ZZ = null === QZ.game.path ? fZ.find((ZZ => null === ZZ.game.path && ZZ.game.name === QZ.game.name)) : void 0;
              ZZ ? ZZ.minutes = null === ZZ.minutes || null === QZ.minutes ? null : ZZ.minutes + QZ.minutes : fZ.push({
                ...QZ
              })
            }
            return fZ.sort(((ZZ, fZ) => {
              var QZ, aZ;
              return (null !== (QZ = fZ.minutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.minutes) && void 0 !== aZ ? aZ : -1)
            }))
          }((null !== (sZ = fZ.ffPlays) && void 0 !== sZ ? sZ : [fZ]).map((fZ => ({
            game: NZ(ZZ, fZ, aZ),
            minutes: fZ.ffMinutes
          }))));
          if (QZ.length >= 2) {
            const ZZ = QZ.map((ZZ => {
              let {
                game: fZ,
                minutes: QZ
              } = ZZ;
              return {
                game: fZ,
                time: null === QZ ? null : aZ.formatMinutes(QZ)
              }
            }));
            return {
              key: "friendsFeed:playedGames",
              values: {},
              game: null,
              games: ZZ
            }
          }
          const {
            game: GZ,
            minutes: pZ
          } = QZ[0];
          return null === pZ ? {
            key: "friendsFeed:played",
            values: {},
            game: GZ
          } : {
            key: "friendsFeed:playedFor",
            values: {
              time: aZ.formatMinutes(pZ)
            },
            game: GZ
          }
        }
        case "streakMilestone":
          return {
            key: "friendsFeed:streakMilestone", values: {
              count: fZ.ffDays
            }, game: null
          };
        case "streakLost":
          return {
            key: QZ ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
              count: fZ.ffDays
            }, game: null
          }
      }
    }

    function NZ(ZZ, fZ, QZ) {
      const aZ = fZ.ffPlayed;
      var sZ;
      return "ffGame" in aZ ? null !== (sZ = QZ.bloxdGame(aZ.ffGame)) && void 0 !== sZ ? sZ : {
        name: ZZ("friendsFeed:aGame"),
        path: null
      } : null === aZ.ffGameName || null === aZ.ffSchematicId ? {
        name: ZZ("friendsFeed:aWorld"),
        path: null
      } : {
        name: aZ.ffGameName,
        path: QZ.customGamePath({
          schematicId: aZ.ffSchematicId,
          urlId: aZ.ffGameUrlId,
          name: aZ.ffGameName
        })
      }
    }
    const gZ = "\0";

    function IZ(ZZ) {
      return ZZ.split(gZ).map(((ZZ, fZ) => fZ % 2 === 1 ? {
        ffSlotName: ZZ
      } : {
        ffText: ZZ
      }))
    }

    function CZ(ZZ, fZ) {
      return IZ(ZZ(fZ.key, {
        ...fZ.values,
        player: `${gZ}player${gZ}`,
        game: `${gZ}game${gZ}`,
        games: `${gZ}games${gZ}`,
        more: `${gZ}more${gZ}`
      })).flatMap((QZ => {
        return "ffText" in QZ ? [QZ] : "games" === QZ.ffSlotName ? function(ZZ, fZ) {
          return fZ.flatMap(((fZ, QZ) => {
            const aZ = 0 === QZ ? [] : [{
              ffText: ZZ("friendsFeed:listSeparator")
            }];
            if (null === fZ.time) return [...aZ, {
              ffGame: fZ.game
            }];
            const sZ = IZ(ZZ("friendsFeed:gameFor", {
              game: `${gZ}game${gZ}`,
              time: fZ.time
            })).map((ZZ => "ffText" in ZZ ? ZZ : {
              ffGame: fZ.game
            }));
            return [...aZ, ...sZ]
          }))
        }(ZZ, null !== (aZ = fZ.games) && void 0 !== aZ ? aZ : []) : [{
          ffSlot: QZ.ffSlotName
        }];
        var aZ
      })).filter((ZZ => !("ffText" in ZZ) || "" !== ZZ.ffText))
    }

    function KZ(ZZ) {
      const fZ = new Date(ZZ);
      return fZ.setHours(0, 0, 0, 0), fZ.getTime()
    }

    function vZ(ZZ) {
      const fZ = ZZ.ffPlayed;
      return "ffGame" in fZ || null !== fZ.ffSchematicId ? "ffGame" in fZ ? `g${fZ.ffGame}` : `c${fZ.ffSchematicId}` : null
    }

    function uZ(ZZ) {
      switch (ZZ.ffKind) {
        case "played":
          return `${ZZ.ffPlayer}|played|${KZ(ZZ.ffAt)}`;
        case "achievements":
          return `${ZZ.ffPlayer}|achievements|${KZ(ZZ.ffAt)}`;
        default:
          return null
      }
    }

    function qZ(ZZ, fZ) {
      var QZ, aZ;
      return (null !== (QZ = fZ.ffMinutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.ffMinutes) && void 0 !== aZ ? aZ : -1) || fZ.ffAt - ZZ.ffAt
    }

    function zZ(ZZ, fZ) {
      if ("played" === ZZ.ffKind && "played" === fZ.ffKind) {
        const {
          ffPlays: QZ,
          ...aZ
        } = ZZ, sZ = function(ZZ, fZ) {
          const QZ = vZ(fZ),
            aZ = null === QZ ? -1 : ZZ.findIndex((ZZ => vZ(ZZ) === QZ));
          if (-1 === aZ) return [...ZZ, fZ];
          const sZ = ZZ[aZ],
            GZ = null === sZ.ffMinutes || null === fZ.ffMinutes ? null : sZ.ffMinutes + fZ.ffMinutes;
          return ZZ.map(((ZZ, QZ) => QZ === aZ ? {
            ...sZ,
            ffAt: Math.max(sZ.ffAt, fZ.ffAt),
            ffMinutes: GZ
          } : ZZ))
        }(null !== QZ && void 0 !== QZ ? QZ : [aZ], fZ), GZ = Math.max(ZZ.ffAt, fZ.ffAt);
        if (1 === sZ.length) return {
          ...sZ[0],
          ffAt: GZ
        };
        const pZ = [...sZ].sort(qZ);
        return {
          ...pZ[0],
          ffAt: GZ,
          ffPlays: pZ
        }
      }
      if ("achievements" === ZZ.ffKind && "achievements" === fZ.ffKind) {
        const QZ = Array.from(new Set([...ZZ.ffKeys, ...fZ.ffKeys])).slice(0, aZ.d);
        return {
          ...ZZ,
          ffAt: Math.max(ZZ.ffAt, fZ.ffAt),
          ffKeys: QZ,
          ffCount: ZZ.ffCount + fZ.ffCount
        }
      }
      return ZZ
    }

    function hZ(ZZ) {
      const fZ = [],
        QZ = new Map;
      for (const aZ of function(ZZ) {
          return ZZ.map((ZZ => {
            if ("streakMilestone" !== ZZ.ffKind && "streakLost" !== ZZ.ffKind || ZZ.ffAt % sZ.e !== sZ.e - 1) return ZZ;
            const fZ = new Date(ZZ.ffAt),
              QZ = new Date(fZ.getUTCFullYear(), fZ.getUTCMonth(), fZ.getUTCDate(), 12).getTime();
            return {
              ...ZZ,
              ffAt: Math.min(ZZ.ffAt, QZ)
            }
          })).sort(((ZZ, fZ) => fZ.ffAt - ZZ.ffAt))
        }(ZZ)) {
        const ZZ = uZ(aZ),
          sZ = null === ZZ ? void 0 : QZ.get(ZZ);
        void 0 === sZ ? (null !== ZZ && QZ.set(ZZ, fZ.length), fZ.push(aZ)) : fZ[sZ] = zZ(fZ[sZ], aZ)
      }
      return fZ
    }

    function oZ(ZZ) {
      const fZ = [];
      for (const QZ of ZZ) {
        const ZZ = KZ(QZ.ffAt),
          aZ = fZ[fZ.length - 1];
        (null === aZ || void 0 === aZ ? void 0 : aZ.dayStart) === ZZ ? aZ.entries.push(QZ) : fZ.push({
          dayStart: ZZ,
          entries: [QZ]
        })
      }
      return fZ
    }

    function nZ(ZZ, fZ, QZ, aZ) {
      const sZ = KZ(aZ);
      if (QZ >= sZ) return ZZ("friendsFeed:today");
      const GZ = new Date(sZ);
      return GZ.setDate(GZ.getDate() - 1), QZ >= GZ.getTime() ? ZZ("friendsFeed:yesterday") : new Date(QZ).toLocaleDateString(fZ, {
        weekday: "short",
        month: "short",
        day: "numeric"
      })
    }
  },
  10591: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      d: () => yZ,
      g: () => NZ
    });
    var aZ = QZ(74),
      sZ = QZ(1957),
      GZ = QZ(10595);

    function pZ() {
      return QZ.e(186).then((() => QZ(44387)))
    }
    const yZ = "own";

    function rZ(ZZ, fZ, QZ) {
      return sZ.c.setFriendsFeedPrivacy(ZZ, fZ, QZ)
    }

    function NZ(ZZ, fZ) {
      var QZ;
      const [NZ, gZ] = (0, aZ.useState)(null), [IZ, CZ] = (0, aZ.useState)(null), KZ = (0, aZ.useRef)({
        userContext: ZZ,
        target: fZ
      });
      KZ.current = {
        userContext: ZZ,
        target: fZ
      };
      const vZ = (0, aZ.useRef)(0),
        uZ = (0, aZ.useCallback)(((ZZ, fZ) => {
          const QZ = () => KZ.current.userContext === ZZ && KZ.current.target === fZ;
          if (!QZ()) return Promise.resolve(!1);
          const aZ = ++vZ.current;
          return CZ(null), sZ.c.getFriendsFeed(ZZ, fZ === yZ ? null : fZ).then((sZ => {
            if (aZ !== vZ.current || !QZ()) return !1;
            const GZ = null === sZ.ffEntries ? null : {
              entries: sZ.ffEntries,
              players: sZ.ffPlayers,
              isOwn: fZ === yZ,
              viewerName: ZZ.getPlayerName(),
              fetchedAt: Date.now()
            };
            return gZ({
              userContext: ZZ,
              target: fZ,
              feed: GZ,
              privacy: sZ.ffPrivacy
            }), CZ(null), !0
          }), (sZ => (console.error("Failed to get the friends feed", sZ), aZ === vZ.current && QZ() && CZ({
            userContext: ZZ,
            target: fZ
          }), !1)))
        }), []),
        qZ = (0, aZ.useCallback)((() => {
          vZ.current++
        }), []),
        zZ = (0, aZ.useCallback)((() => null === fZ ? Promise.resolve(!1) : uZ(ZZ, fZ)), [ZZ, fZ, uZ]),
        {
          picks: hZ,
          setPick: oZ
        } = (0, GZ.d)(ZZ, fZ, rZ, zZ, "Failed to set friends feed privacy");
      (0, aZ.useEffect)((() => {
        if (null !== fZ) return pZ(), uZ(ZZ, fZ), qZ
      }), [ZZ, fZ, uZ, qZ]);
      const nZ = (null === NZ || void 0 === NZ ? void 0 : NZ.target) === fZ && NZ.userContext === ZZ ? NZ : null,
        JZ = (0, aZ.useMemo)((() => null !== nZ && void 0 !== nZ && nZ.privacy ? {
          ...nZ.privacy,
          ...hZ
        } : null), [nZ, hZ]);
      let cZ = "waiting";
      return nZ ? cZ = "answered" : (null === IZ || void 0 === IZ ? void 0 : IZ.target) === fZ && IZ.userContext === ZZ && (cZ = "failed"), {
        feed: null !== (QZ = null === nZ || void 0 === nZ ? void 0 : nZ.feed) && void 0 !== QZ ? QZ : null,
        privacy: JZ,
        answer: cZ,
        setPrivacy: oZ,
        refetch: zZ
      }
    }
  },
  10595: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(74),
      sZ = QZ(1782);

    function GZ(ZZ, fZ, QZ) {
      const aZ = {
        ...ZZ
      };
      return aZ[fZ] = QZ, aZ
    }

    function pZ(ZZ, fZ, QZ, pZ, yZ) {
      const [rZ, NZ] = (0, aZ.useState)(null), [gZ, IZ] = (0, aZ.useState)(fZ);
      gZ !== fZ && (IZ(fZ), NZ(null));
      const CZ = (0, aZ.useRef)({}),
        KZ = (0, aZ.useRef)(0),
        vZ = (0, aZ.useRef)(null),
        uZ = (0, aZ.useRef)({}),
        qZ = (0, aZ.useRef)(!0);
      (0, aZ.useEffect)((() => (qZ.current = !0, () => {
        qZ.current = !1
      })), []);
      const zZ = (0, aZ.useCallback)(((ZZ, fZ, QZ) => {
          NZ((aZ => {
            const sZ = (null === aZ || void 0 === aZ ? void 0 : aZ.userContext) === ZZ ? aZ.bySection : {};
            return {
              userContext: ZZ,
              bySection: GZ(sZ, fZ, QZ)
            }
          }))
        }), []),
        hZ = (0, aZ.useCallback)(((fZ, aZ) => {
          var rZ;
          const NZ = ++KZ.current;
          CZ.current[fZ] = NZ, zZ(ZZ, fZ, aZ);
          const gZ = () => CZ.current[fZ] === NZ;
          uZ.current[fZ] = (null !== (rZ = uZ.current[fZ]) && void 0 !== rZ ? rZ : Promise.resolve()).then((() => QZ(ZZ, fZ, aZ))).then((() => {
            var QZ;
            const sZ = (null === (QZ = vZ.current) || void 0 === QZ ? void 0 : QZ.userContext) === ZZ ? vZ.current.bySection : {};
            vZ.current = {
              userContext: ZZ,
              bySection: GZ(sZ, fZ, aZ)
            }, gZ() && pZ(fZ)
          }), (QZ => {
            if (console.error(yZ, fZ, QZ), gZ()) {
              if (qZ.current) {
                zZ(ZZ, fZ, (() => {
                  var QZ;
                  return (null === (QZ = vZ.current) || void 0 === QZ ? void 0 : QZ.userContext) === ZZ ? vZ.current.bySection[fZ] : void 0
                })());
                const aZ = null === QZ || void 0 === QZ ? void 0 : QZ.errorMessageForUser;
                sZ.NotificationProvider.showAlertPopup({
                  title: null !== aZ && void 0 !== aZ ? aZ : "general:error",
                  confirmText: "general:ok"
                })
              }
              pZ(fZ).then((QZ => {
                QZ && qZ.current && gZ() && zZ(ZZ, fZ, void 0)
              }))
            }
          }))
        }), [ZZ, QZ, pZ, yZ, zZ]);
      return {
        picks: (0, aZ.useMemo)((() => {
          const fZ = {},
            QZ = (null === rZ || void 0 === rZ ? void 0 : rZ.userContext) === ZZ ? rZ.bySection : {};
          for (const ZZ of Object.keys(QZ)) {
            const aZ = QZ[ZZ];
            void 0 !== aZ && (fZ[ZZ] = aZ)
          }
          return fZ
        }), [rZ, ZZ]),
        setPick: hZ
      }
    }
  },
  10586: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      f: () => sZ,
      h: () => GZ
    });
    const aZ = 50,
      sZ = ["gameAndTime", "gameOnly", "hidden"],
      GZ = ["shown", "hidden"]
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);