export const id = 260;
export const ids = [260];
export const modules = {
  13827: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => eZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(1979),
      yZ = QZ(1348),
      rZ = QZ(143),
      NZ = QZ(1509),
      gZ = QZ(2662),
      IZ = QZ(1909),
      CZ = QZ(7695),
      KZ = QZ(1970),
      vZ = QZ(6973),
      uZ = QZ(1829),
      qZ = QZ(6908),
      zZ = QZ(1395);
    const hZ = 2;

    function oZ(ZZ) {
      return "firstPartyGame" === ZZ.type ? {
        type: "game",
        gameNameWithVariation: ZZ.gameNameWithVariation
      } : {
        type: "preview",
        preview: ZZ.preview
      }
    }

    function nZ(ZZ) {
      let {
        game: fZ,
        showPlaceholder: QZ
      } = ZZ;
      return null !== fZ ? (0, zZ.jsx)(qZ.f, {
        source: oZ(fZ),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : QZ ? (0, zZ.jsx)(qZ.c, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function JZ(ZZ) {
      var fZ;
      let {
        category: QZ,
        title: aZ,
        tintColour: sZ,
        layout: GZ,
        gameCount: pZ,
        games: yZ,
        landscape: rZ = !1
      } = ZZ;
      const NZ = null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ.slice(0, pZ)) && void 0 !== fZ ? fZ : [],
        gZ = {
          "--custom-game-place-tint": sZ
        },
        IZ = GZ.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        CZ = GZ.bigTiles ? 1 : hZ;
      return (0, zZ.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: gZ,
        children: [(0, zZ.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, zZ.jsxs)(KZ.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(QZ)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, zZ.jsx)("span", {
              children: aZ
            }), (0, zZ.jsx)(uZ.d, {
              name: "arrow-up"
            })]
          })
        }), (0, zZ.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${rZ?GZ.columnCount:CZ}, ${rZ?IZ:"minmax(0, 1fr)"})`,
            rowGap: rZ && GZ.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: pZ
          }, ((ZZ, fZ) => {
            var QZ;
            return (0, zZ.jsx)(nZ, {
              game: null !== (QZ = NZ[fZ]) && void 0 !== QZ ? QZ : null,
              showPlaceholder: !yZ
            }, fZ)
          }))
        })]
      })
    }
    const cZ = {
      parkourPlace: ZZ => (0, zZ.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, zZ.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, zZ.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, zZ.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ZZ(0), ZZ(2)]
            }), ZZ(1)]
          }), ZZ(4)]
        }), (0, zZ.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ZZ(3), ZZ(5)]
        })]
      }),
      holidayPlace: ZZ => (0, zZ.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, zZ.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ZZ(0), ZZ(1)]
        })
      })
    };

    function bZ(ZZ) {
      let {
        place: fZ,
        categories: QZ
      } = ZZ;
      return cZ[fZ]((ZZ => {
        const fZ = QZ[ZZ];
        return (0, zZ.jsx)(JZ, {
          ...fZ,
          landscape: !0
        }, fZ.id)
      }))
    }
    const AZ = {
      parkourPlace: [{
        columnCount: 2
      }, {
        columnCount: 6
      }, {
        columnCount: 4
      }, {
        columnCount: 3
      }, {
        columnCount: 1
      }, {
        columnCount: 4
      }],
      holidayPlace: [{
        columnCount: 1,
        bigTiles: !0
      }, {
        columnCount: 5
      }]
    };
    var WZ = QZ(1415),
      SZ = QZ(13779);
    const LZ = !1;

    function eZ() {
      var ZZ;
      const {
        t: fZ
      } = (0, NZ.J)(), QZ = (0, pZ.H)(), aZ = (0, WZ.s)(), uZ = (0, CZ.n)(), qZ = (0, vZ.e)({
        refresh: !0
      }), hZ = function(ZZ) {
        const [fZ, QZ] = (0, GZ.useState)((() => Date.now())), aZ = (0, yZ.t)(ZZ) ? (0, yZ.j)(ZZ, fZ) : null;
        return (0, GZ.useEffect)((() => {
          if (null === aZ) return;
          const ZZ = setTimeout((() => {
            QZ(Date.now())
          }), Math.min(aZ, gZ.c));
          return () => {
            clearTimeout(ZZ)
          }
        }), [aZ]), LZ && (0, yZ.t)(ZZ) ? (0, yZ.s)(ZZ, fZ) : null
      }(QZ.customGamePlace), oZ = QZ.customGamePlace;
      if (!(0, yZ.t)(oZ)) return (0, zZ.jsx)(KZ.NavigatePreserveSearch, {
        to: "/"
      });
      const nZ = rZ.e[oZ],
        cZ = yZ.e[oZ],
        eZ = null !== (ZZ = null === qZ || void 0 === qZ ? void 0 : qZ[oZ]) && void 0 !== ZZ ? ZZ : null,
        MZ = AZ[oZ],
        XZ = cZ.map(((ZZ, QZ) => {
          var aZ;
          return {
            id: ZZ.id,
            category: ZZ.category,
            title: fZ(ZZ.displayTranslationKey),
            tintColour: ZZ.tintColour,
            layout: MZ[QZ],
            gameCount: ZZ.maxGames,
            games: null !== (aZ = null === eZ || void 0 === eZ ? void 0 : eZ[ZZ.id]) && void 0 !== aZ ? aZ : null
          }
        }));
      return (0, zZ.jsxs)("div", {
        className: sZ()("CustomGamePlaceContainer", "AnimFadeIn", uZ, {
          HolidayPlace: "holidayPlace" === oZ
        }),
        children: [(0, zZ.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${oZ}/${nZ.largePicture}.png)`
          }
        }), (0, zZ.jsx)("h1", {
          className: "VisuallyHidden",
          children: fZ(nZ.title)
        }), (0, zZ.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, zZ.jsx)(IZ.b, {
            onClick: () => (0, KZ.navigatePreserveSearch)("/"),
            children: fZ("homePage:backToGames")
          })
        }), !aZ && (0, zZ.jsx)(bZ, {
          place: oZ,
          categories: XZ
        }), aZ && (0, zZ.jsx)("div", {
          className: sZ()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: XZ.map((ZZ => (0, zZ.jsx)(JZ, {
            ...ZZ
          }, ZZ.id)))
        }), null !== hZ && (0, zZ.jsx)(SZ.b, {
          eventName: hZ,
          inPlace: !0
        })]
      })
    }
  },
  13779: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => nZ
    });
    var aZ = QZ(1581),
      sZ = QZ(1357),
      GZ = QZ(1360),
      pZ = QZ.n(GZ),
      yZ = QZ(74),
      rZ = QZ(1957),
      NZ = QZ(5396),
      gZ = QZ(1509),
      IZ = QZ(4072),
      CZ = QZ(1923),
      KZ = QZ(5331),
      vZ = QZ(4977),
      uZ = QZ(5467),
      qZ = QZ(1422),
      zZ = QZ(1395);
    const hZ = 15e3,
      oZ = 2500;

    function nZ(ZZ) {
      var fZ;
      let {
        eventName: QZ,
        inPlace: GZ = !1,
        children: nZ
      } = ZZ;
      const {
        t: cZ
      } = (0, gZ.J)(), bZ = sZ.e[QZ], [AZ, WZ] = (0, yZ.useState)((() => Date.now() >= bZ.endsAt.getTime())), [SZ, LZ] = (0, yZ.useState)("overall"), eZ = function(ZZ, fZ) {
        const {
          userContext: QZ,
          isUserContextUpdating: aZ
        } = (0, qZ.d)(), sZ = `${ZZ}:${fZ}`, [GZ, pZ] = (0, yZ.useState)({
          requestKey: sZ,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, yZ.useEffect)((() => {
          if (aZ) return;
          let GZ, yZ = !1;
          const NZ = async () => {
            if ("visible" === document.visibilityState) try {
              const aZ = await rZ.c.getGameEventLeaderboard(QZ, {
                event: ZZ,
                scope: fZ
              });
              yZ || pZ({
                requestKey: sZ,
                leaderboard: {
                  status: "loaded",
                  leaderboard: aZ
                }
              })
            } catch {
              yZ || pZ((ZZ => ZZ.requestKey === sZ && "loaded" === ZZ.leaderboard.status ? ZZ : {
                requestKey: sZ,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            yZ || (GZ = setTimeout(NZ, hZ))
          };
          return NZ(), () => {
            yZ = !0, clearTimeout(GZ)
          }
        }), [ZZ, fZ, sZ, QZ, aZ]), GZ.requestKey === sZ ? GZ.leaderboard : {
          status: "loading"
        }
      }(QZ, SZ), MZ = function(ZZ) {
        const fZ = (0, yZ.useRef)(null),
          QZ = (0, yZ.useRef)(0),
          aZ = (0, yZ.useRef)(),
          [sZ, GZ] = (0, yZ.useState)({});
        return (0, yZ.useEffect)((() => {
          const sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.entries;
          if (!sZ) return;
          const pZ = new Map(sZ.map((ZZ => [ZZ.player.name, ZZ.value]))),
            yZ = fZ.current;
          if (fZ.current = pZ, null === yZ) return;
          const rZ = {};
          for (const [ZZ, fZ] of pZ) {
            const aZ = yZ.get(ZZ);
            void 0 !== aZ && fZ > aZ && (rZ[ZZ] = {
              amount: fZ - aZ,
              key: QZ.current++
            })
          }
          0 !== Object.keys(rZ).length && (GZ(rZ), clearTimeout(aZ.current), aZ.current = setTimeout((() => {
            GZ({})
          }), oZ))
        }), [ZZ]), (0, yZ.useEffect)((() => () => {
          clearTimeout(aZ.current)
        }), []), sZ
      }("loaded" === eZ.status ? eZ.leaderboard : null), XZ = function(ZZ) {
        const [fZ, QZ] = (0, yZ.useState)(null), aZ = "loaded" === ZZ.status ? ZZ.leaderboard.goalProgress : void 0;
        return (0, yZ.useEffect)((() => {
          aZ && QZ(aZ)
        }), [aZ]), fZ
      }(eZ), dZ = IZ.g[`profileEffect_${bZ.prizePack}`], EZ = dZ ? null : (0, NZ.b)(bZ.prizePack);
      if (AZ) return null;
      const tZ = "loaded" === eZ.status ? eZ.leaderboard : null,
        iZ = null !== (fZ = null === tZ || void 0 === tZ ? void 0 : tZ.entries) && void 0 !== fZ ? fZ : null,
        HZ = null !== tZ && void 0 !== tZ && tZ.own && null !== iZ && !iZ.some((ZZ => ZZ.isOwn)) ? tZ.own : null;
      return (0, zZ.jsx)("section", {
        className: pZ()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: GZ
        }),
        children: (0, zZ.jsxs)(aZ.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, zZ.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, zZ.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, zZ.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, zZ.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), cZ("gameEvents:live")]
              }), (0, zZ.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [cZ("gameEvents:endsIn"), (0, zZ.jsx)(vZ.b, {
                  toTime: bZ.endsAt,
                  onReachEndOfCountdown: () => {
                    WZ(!0)
                  }
                })]
              })]
            }), (0, zZ.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: cZ(bZ.titleKey)
            }), bZ.descriptionKey && (0, zZ.jsx)("p", {
              className: "GameEventPanelDescription",
              children: cZ(bZ.descriptionKey)
            }), (0, zZ.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, zZ.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(dZ || EZ) && (0, zZ.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [dZ && (0, zZ.jsx)(dZ, {}), EZ && (0, zZ.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: EZ,
                    alt: ""
                  })]
                }), (0, zZ.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, zZ.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: cZ("gameEvents:prize")
                  }), (0, zZ.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: cZ(bZ.prizeNameKey)
                  })]
                })]
              }), (0, zZ.jsx)(JZ, {
                event: bZ,
                progress: XZ
              })]
            })]
          }), (0, zZ.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, zZ.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, zZ.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: cZ(bZ.leaderboard.titleKey)
              }), (0, zZ.jsx)(uZ.d, {
                ariaLabel: cZ("gameEvents:leaderboardScope"),
                options: sZ.b.map((ZZ => ({
                  value: ZZ,
                  label: cZ(`gameEvents:${ZZ}Scope`)
                }))),
                value: SZ,
                onChange: LZ
              })]
            }), "loading" === eZ.status && (0, zZ.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, zZ.jsx)(CZ.d, {})
            }), ("unavailable" === eZ.status || "loaded" === eZ.status && null === iZ) && (0, zZ.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: cZ("gameEvents:leaderboardUnavailable")
            }), null !== iZ && 0 === iZ.length && (0, zZ.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: cZ("friends" === SZ ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== iZ && iZ.length > 0 && (0, zZ.jsx)("ol", {
              className: "GameEventPanelRows",
              children: iZ.map((ZZ => {
                const fZ = MZ[ZZ.player.name];
                return (0, zZ.jsxs)("li", {
                  className: pZ()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ZZ.isOwn,
                    GameEventPanelRowTop: ZZ.rank <= 3
                  }),
                  children: [(0, zZ.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ZZ.rank]
                  }), (0, zZ.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, zZ.jsx)(KZ.h, {
                      playerSocialPreview: {
                        ...ZZ.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== fZ && (0, zZ.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", fZ.amount.toLocaleString()]
                  }, fZ.key), (0, zZ.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ZZ.value.toLocaleString()
                  })]
                }, ZZ.player.name)
              }))
            }), HZ && (0, zZ.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, zZ.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", HZ.rank.toLocaleString()]
              }), (0, zZ.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: cZ("gameEvents:yourPlace")
              }), (0, zZ.jsx)("span", {
                className: "GameEventPanelScore",
                children: HZ.value.toLocaleString()
              })]
            })]
          }), nZ]
        })
      })
    }

    function JZ(ZZ) {
      let {
        event: fZ,
        progress: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, gZ.J)(), sZ = null !== QZ && fZ.prizeGoals.some(((ZZ, fZ) => QZ[fZ] >= ZZ.target));
      let GZ = 1 === fZ.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return sZ && (GZ = "gameEvents:prizeEarned"), (0, zZ.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, zZ.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: aZ(GZ)
        }), (0, zZ.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: fZ.prizeGoals.map(((ZZ, fZ) => {
            const sZ = null === QZ ? null : Math.min(QZ[fZ], ZZ.target);
            return (0, zZ.jsxs)(yZ.Fragment, {
              children: [fZ > 0 && (0, zZ.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: aZ("gameEvents:goalsOr")
              }), (0, zZ.jsxs)("div", {
                className: pZ()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: sZ === ZZ.target
                }),
                children: [(0, zZ.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: aZ(ZZ.labelKey)
                }), (0, zZ.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, zZ.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== sZ && void 0 !== sZ ? sZ : 0) / ZZ.target * 100 + "%"
                    }
                  }), null !== sZ && (0, zZ.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [sZ.toLocaleString(), " / ", ZZ.target.toLocaleString()]
                  })]
                })]
              })]
            }, ZZ.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);