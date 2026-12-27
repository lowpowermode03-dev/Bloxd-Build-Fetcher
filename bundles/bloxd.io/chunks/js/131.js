export const id = 131;
export const ids = [131];
export const modules = {
  10630: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      d: () => qZ,
      f: () => CZ,
      g: () => yZ,
      h: () => NZ,
      l: () => gZ,
      n: () => KZ,
      o: () => zZ,
      q: () => uZ,
      s: () => pZ
    });
    var aZ = QZ(167),
      sZ = QZ(7618);
    const GZ = 4;

    function pZ(ZZ) {
      return Math.min(ZZ.winners.length, GZ)
    }

    function yZ(ZZ, fZ) {
      var QZ;
      let sZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const GZ = new Set(ZZ.winnerIndices),
        pZ = new Set(ZZ.svpIndices),
        yZ = ZZ.players.map(((QZ, yZ) => {
          var rZ;
          return {
            ...QZ,
            index: yZ,
            isLocal: null !== fZ && QZ.id === fZ,
            isViewer: null !== sZ && sZ !== fZ && QZ.id === sZ,
            won: GZ.has(yZ),
            isMvp: ZZ.mvpIndex === yZ,
            isSvp: pZ.has(yZ),
            colour: ZZ.teams && null !== QZ.team && null !== (rZ = (0, aZ.mb)(QZ.team)) && void 0 !== rZ ? rZ : null
          }
        })),
        NZ = null !== (QZ = yZ.find((ZZ => ZZ.isLocal))) && void 0 !== QZ ? QZ : null,
        gZ = ZZ.teams ? function(ZZ) {
          const fZ = new Map;
          for (const aZ of ZZ) {
            var QZ;
            const ZZ = null !== (QZ = aZ.team) && void 0 !== QZ ? QZ : "";
            let sZ = fZ.get(ZZ);
            void 0 === sZ && (sZ = {
              team: ZZ,
              colour: aZ.colour,
              won: !1,
              rows: []
            }, fZ.set(ZZ, sZ)), sZ.won ||= aZ.won, sZ.rows.push(aZ)
          }
          return [...fZ.values()]
        }(yZ) : [{
          team: "",
          colour: null,
          won: !1,
          rows: yZ
        }];
      return {
        report: ZZ,
        result: rZ(ZZ, NZ),
        rows: yZ,
        local: NZ,
        groups: gZ,
        winners: yZ.filter((ZZ => ZZ.won && !0 !== ZZ.left)),
        winningGroup: ZZ.teams ? gZ.find((ZZ => ZZ.won)) : void 0,
        advanced: vZ(ZZ, yZ)
      }
    }

    function rZ(ZZ, fZ) {
      switch (ZZ.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === fZ ? "over" : fZ.won ? "victory" : "defeat"
      }
    }

    function NZ(ZZ) {
      return ZZ.players.some((ZZ => null !== ZZ.place))
    }

    function gZ(ZZ) {
      var fZ;
      return !0 === ZZ.left ? ZZ.index + 1 : null !== (fZ = ZZ.place) && void 0 !== fZ ? fZ : ZZ.index + 1
    }
    const IZ = {
      ids: [],
      byId: {},
      localId: null
    };

    function CZ(ZZ, fZ) {
      var QZ, aZ;
      const GZ = null === (QZ = fZ[ZZ.id]) || void 0 === QZ ? void 0 : QZ.cosmetics;
      return GZ ? Object.entries((0, sZ.m)(GZ)) : null !== (aZ = ZZ.cosmetics) && void 0 !== aZ ? aZ : []
    }

    function KZ(ZZ, fZ) {
      var QZ;
      const aZ = null === (QZ = fZ[ZZ.id]) || void 0 === QZ ? void 0 : QZ.cosmetics;
      return aZ || (void 0 !== ZZ.cosmetics ? Object.fromEntries(ZZ.cosmetics) : void 0)
    }

    function vZ(ZZ, fZ) {
      return ZZ.advanced.map((ZZ => ({
        ...ZZ,
        columns: ZZ.columns.filter((ZZ => fZ.some((fZ => {
          var QZ;
          return 0 !== (null !== (QZ = fZ.stats[ZZ.key]) && void 0 !== QZ ? QZ : 0)
        }))))
      }))).filter((ZZ => ZZ.columns.length > 0))
    }

    function uZ(ZZ) {
      var fZ;
      const QZ = null === (fZ = ZZ.winningGroup) || void 0 === fZ ? void 0 : fZ.rows;
      return ZZ.groups.every((ZZ => 1 === ZZ.rows.length)) && 1 === (null === QZ || void 0 === QZ ? void 0 : QZ.length) && !0 !== QZ[0].left ? QZ[0] : void 0
    }
    const qZ = 3e3;

    function zZ(ZZ) {
      return "coop" !== ZZ.outcome
    }
  },
  10638: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      e: () => NZ
    });
    var aZ = QZ(8405);
    const sZ = "#35436e",
      GZ = 3,
      pZ = "#35436e",
      yZ = 4.5;

    function rZ(ZZ) {
      return gZ(ZZ, sZ, GZ)
    }

    function NZ(ZZ) {
      return gZ(ZZ, pZ, yZ)
    }

    function gZ(ZZ, fZ, QZ) {
      const sZ = IZ((0, aZ.b)(fZ)),
        GZ = ZZ => {
          return fZ = IZ(ZZ), aZ = sZ, (Math.max(fZ, aZ) + .05) / (Math.min(fZ, aZ) + .05) >= QZ;
          var fZ, aZ
        },
        pZ = (0, aZ.b)(ZZ);
      if (GZ(pZ)) return ZZ;
      for (let yZ = 5; yZ < 100; yZ += 5) {
        const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
        if (GZ(ZZ)) return (0, aZ.d)(ZZ)
      }
      return "#ffffff"
    }

    function IZ(ZZ) {
      const [fZ, QZ, aZ] = ZZ.map((ZZ => {
        const fZ = ZZ / 255;
        return fZ <= .03928 ? fZ / 12.92 : ((fZ + .055) / 1.055) ** 2.4
      }));
      return .2126 * fZ + .7152 * QZ + .0722 * aZ
    }
  },
  10733: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      f: () => IZ,
      e: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(7695),
      pZ = QZ(7703),
      yZ = QZ(1509),
      rZ = QZ(1909),
      NZ = QZ(7483),
      gZ = QZ(1395);

    function IZ(ZZ) {
      let {
        title: fZ,
        owner: QZ,
        goBack: aZ,
        children: IZ
      } = ZZ;
      const {
        t: CZ
      } = (0, yZ.J)();
      return (0, NZ.c)(aZ), (0, gZ.jsxs)("div", {
        className: sZ()("MatchListPage", (0, GZ.n)()),
        children: [(0, gZ.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, gZ.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${pZ})`
            }
          })
        }), (0, gZ.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, gZ.jsx)(rZ.b, {
            onClick: aZ,
            children: CZ("general:back")
          })
        }), (0, gZ.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, gZ.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [fZ, null !== QZ && (0, gZ.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: QZ
            })]
          }), IZ]
        })]
      })
    }

    function CZ(ZZ) {
      let {
        children: fZ
      } = ZZ;
      return (0, gZ.jsx)("div", {
        className: "MatchListPageMessage",
        children: fZ
      })
    }
  },
  10747: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => KZ,
      h: () => uZ,
      i: () => vZ
    });
    QZ(10609);
    var aZ = QZ(74),
      sZ = QZ(10728),
      GZ = QZ(1509),
      pZ = QZ(1782),
      yZ = QZ(1937),
      rZ = QZ(1909),
      NZ = QZ(1829),
      gZ = QZ(10713),
      IZ = QZ(10707),
      CZ = QZ(1395);

    function KZ(ZZ) {
      let {
        clips: fZ,
        saver: QZ,
        goTo: pZ,
        openFullList: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, GZ.J)(), [gZ, IZ] = (0, aZ.useState)(!1), KZ = vZ(fZ);
      if (0 === KZ.length) return null;
      const qZ = KZ.length > sZ.h && !gZ;
      return (0, CZ.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, CZ.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: NZ("matchHistory:savedMatches")
        }), (0, CZ.jsx)(uZ, {
          clips: qZ ? KZ.slice(0, sZ.h) : KZ,
          saver: QZ,
          goTo: pZ
        }), qZ && (0, CZ.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === rZ ? IZ(!0) : rZ()
          },
          ...(0, yZ.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: NZ("matchHistory:seeMore")
        })]
      })
    }

    function vZ(ZZ) {
      const {
        removed: fZ
      } = (0, gZ.k)();
      return ZZ.filter((ZZ => !fZ.has(ZZ.key)))
    }

    function uZ(ZZ) {
      let {
        clips: fZ,
        saver: QZ,
        goTo: sZ
      } = ZZ;
      const {
        t: KZ,
        selectedLanguage: vZ
      } = (0, GZ.J)(), [uZ, qZ] = (0, aZ.useState)(new Set), [zZ] = (0, aZ.useState)(Date.now), hZ = (0, GZ.r)(vZ.code, "homePage:profileTimeAgo");
      return (0, CZ.jsx)("div", {
        className: "MatchHistoryRows",
        children: fZ.map((ZZ => {
          const fZ = (0, IZ.A)(ZZ.game);
          return (0, CZ.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, CZ.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                sZ((0, IZ.K)(ZZ.key, ZZ.game))
              },
              ...(0, yZ.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: ZZ.game
              }),
              children: [(0, CZ.jsx)(NZ.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, CZ.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, CZ.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === fZ ? ZZ.game : KZ(fZ)
                }), (0, CZ.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: KZ("homePage:profileTimeAgo", {
                    time: (0, IZ.M)(hZ, ZZ.at, zZ)
                  })
                })]
              }), (0, CZ.jsx)("span", {
                className: "VisuallyHidden",
                children: KZ("matchHistory:watch")
              })]
            }), null !== QZ && (0, CZ.jsx)(rZ.M, {
              className: "SavedMatchRowRemove",
              ariaLabel: KZ("matchHistory:removeSaved"),
              title: KZ("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: uZ.has(ZZ.clipId),
              onClick: () => {
                !async function(ZZ, fZ) {
                  const {
                    clipId: QZ
                  } = fZ;
                  if (!0 !== await pZ.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  qZ((ZZ => new Set([...ZZ, QZ])));
                  const aZ = await ZZ.remove(QZ);
                  qZ((ZZ => {
                    const fZ = new Set(ZZ);
                    return fZ.delete(QZ), fZ
                  })), aZ ? (0, gZ.c)(fZ.key) : pZ.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(QZ, ZZ)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: ZZ.game
              },
              children: (0, CZ.jsx)(NZ.d, {
                name: "trash-can"
              })
            })]
          }, ZZ.clipId)
        }))
      })
    }
  },
  10745: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => cZ
    });
    QZ(10609);
    var aZ = QZ(74),
      sZ = QZ(1979),
      GZ = QZ(10713),
      pZ = QZ(2637),
      yZ = QZ(1364),
      rZ = QZ(1509),
      NZ = QZ(1829),
      gZ = QZ(1923),
      IZ = QZ(1970),
      CZ = QZ(1909),
      KZ = QZ(7772),
      vZ = QZ(1422),
      uZ = QZ(5343),
      qZ = QZ(10733),
      zZ = QZ(7767),
      hZ = QZ(10735),
      oZ = QZ(10707),
      nZ = QZ(10747),
      JZ = QZ(1395);

    function cZ() {
      var ZZ;
      const {
        t: fZ
      } = (0, rZ.J)(), QZ = (0, IZ.useNavigatePreserveSearch)(), cZ = (0, sZ.y)(), {
        urlId: bZ = ""
      } = (0, sZ.H)(), {
        userContext: AZ,
        isUserContextUpdating: WZ
      } = (0, vZ.d)(), [SZ, LZ] = (0, aZ.useState)({
        status: "loading"
      }), [eZ, MZ] = (0, aZ.useState)(0), XZ = (0, GZ.k)().version, dZ = (0, aZ.useRef)(null);
      (0, aZ.useEffect)((() => {
        pZ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), yZ.f.close({
          gameState: "landingPage"
        })
      }), [cZ.key]), (0, aZ.useEffect)((() => {
        if (WZ) return void(dZ.current = null);
        let ZZ = !1;
        const fZ = dZ.current,
          QZ = null !== fZ && fZ.urlId === bZ && fZ.userContext === AZ && fZ.attempt === eZ;
        return dZ.current = {
          urlId: bZ,
          userContext: AZ,
          attempt: eZ
        }, LZ((ZZ => QZ && "loaded" === ZZ.status ? ZZ : {
          status: "loading"
        })), XZ > 0 && uZ.b.invalidate({
          urlId: bZ
        }), uZ.b.get(AZ, {
          urlId: bZ
        }).then((fZ => {
          ZZ || LZ({
            status: "loaded",
            profile: fZ
          })
        }), (fZ => {
          console.warn("Failed to load the profile of a Saved matches page", fZ), ZZ || LZ((ZZ => QZ && "loaded" === ZZ.status ? ZZ : {
            status: "failed"
          }))
        })), () => {
          ZZ = !0
        }
      }), [bZ, AZ, WZ, eZ, XZ]);
      const EZ = "loaded" !== SZ.status || WZ ? null : SZ.profile,
        tZ = null !== (ZZ = null === EZ || void 0 === EZ ? void 0 : EZ.player.name) && void 0 !== ZZ ? ZZ : null,
        iZ = null !== tZ && AZ.getPlayerName().toLowerCase() === tZ.toLowerCase(),
        {
          clips: HZ,
          saver: PZ,
          sample: UZ
        } = (0, hZ.g)(iZ, null === EZ ? null : (0, oZ.T)(EZ)),
        kZ = (0, nZ.i)(null !== HZ && void 0 !== HZ ? HZ : []),
        VZ = (0, zZ.f)(cZ.pathname),
        DZ = (0, KZ.i)(VZ);
      return (0, JZ.jsxs)(qZ.f, {
        title: fZ("matchHistory:savedMatches"),
        owner: null === tZ || iZ ? null : tZ,
        goBack: DZ,
        children: ["failed" === SZ.status && (0, JZ.jsxs)(qZ.e, {
          children: [(0, JZ.jsx)(NZ.d, {
            name: "face-dizzy"
          }), (0, JZ.jsx)("div", {
            children: fZ("matchHistory:loadFailed")
          }), (0, JZ.jsx)(CZ.d, {
            onClick: () => {
              MZ(eZ + 1)
            },
            children: fZ("general:tryAgain")
          })]
        }), "failed" !== SZ.status && null === EZ && (0, JZ.jsx)(qZ.e, {
          children: (0, JZ.jsx)(gZ.d, {})
        }), null !== EZ && !UZ && !0 === EZ.savedMatchesHidden && (0, JZ.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: fZ("matchHistory:hidden", {
            name: EZ.player.name
          })
        }), null !== EZ && (UZ ? null !== HZ : !0 !== EZ.savedMatchesHidden) && 0 === kZ.length && (0, JZ.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: fZ("matchHistory:savedEmpty")
        }), kZ.length > 0 && (0, JZ.jsx)(nZ.h, {
          clips: kZ,
          saver: PZ,
          goTo: QZ
        }, `${bZ}:${String(iZ)}:${String(UZ)}`)]
      })
    }
  },
  10645: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => uZ,
      i: () => vZ,
      k: () => KZ,
      m: () => IZ,
      n: () => CZ
    });
    var aZ = QZ(10654),
      sZ = QZ(459),
      GZ = QZ(1957),
      pZ = QZ(128),
      yZ = QZ(1428),
      rZ = QZ(10648);
    const NZ = "~potg",
      gZ = "~start";

    function IZ(ZZ, fZ) {
      const {
        from: QZ,
        followEntityId: sZ
      } = fZ, GZ = null !== sZ && aZ.d.test(sZ) ? `~${sZ}` : "";
      return "start" === QZ ? "" === GZ ? ZZ : `${ZZ}${gZ}${GZ}` : `${ZZ}${NZ}${GZ}`
    }

    function CZ() {
      const ZZ = pZ.currentUrl.getSearchParam(pZ.MATCH_REPLAY_PARAM);
      return null === ZZ ? null : (pZ.currentUrl.removeSearchParam(pZ.MATCH_REPLAY_PARAM), function(ZZ) {
        const fZ = ZZ.includes(gZ),
          QZ = fZ ? gZ : NZ,
          sZ = ZZ.indexOf(QZ),
          GZ = sZ < 0 ? ZZ : ZZ.slice(0, sZ);
        if (!(0, aZ.k)(GZ)) return null;
        if (sZ < 0) return {
          key: GZ,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const pZ = ZZ.slice(sZ + QZ.length);
        return "" === pZ || pZ.startsWith("~") ? {
          key: GZ,
          start: {
            from: fZ ? "start" : "playOfTheGame",
            followEntityId: aZ.d.test(pZ.slice(1)) ? pZ.slice(1) : null
          }
        } : null
      }(ZZ))
    }

    function KZ() {
      return pZ.currentUrl.getSearchParam(pZ.MATCH_REPLAY_PARAM)
    }

    function vZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KZ();
      if (null === fZ) return ZZ;
      const QZ = new URL(ZZ, window.location.origin);
      return QZ.searchParams.set(pZ.MATCH_REPLAY_PARAM, fZ), QZ.pathname + QZ.search + QZ.hash
    }
    async function uZ(ZZ) {
      (0, rZ.l)(rZ.e.matchDownloading);
      try {
        return {
          bytes: await GZ.c.getMatchReplay(await yZ.userContextManager.getCurrentUserContext(), ZZ),
          source: {
            fileName: ZZ.slice(ZZ.lastIndexOf("/") + 1),
            matchKey: ZZ
          }
        }
      } catch (fZ) {
        const ZZ = fZ instanceof sZ.e && 435 === fZ.httpCode && (0, aZ.j)(fZ.responseBody) ? rZ.e.matchNotKept : rZ.e.matchDownloadFailed;
        throw new Error(ZZ.text, {
          cause: fZ
        })
      } finally {
        (0, rZ.i)(rZ.e.matchDownloading)
      }
    }
  },
  10648: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      i: () => NZ,
      l: () => gZ,
      n: () => rZ
    });
    var aZ = QZ(23);
    const sZ = 1500,
      GZ = 1e3,
      pZ = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      yZ = new Set(Object.values(pZ).filter((ZZ => "Error" === ZZ.type)).map((ZZ => ZZ.text)));

    function rZ(ZZ) {
      return ZZ instanceof Error && yZ.has(ZZ.message) ? ZZ.message : void 0
    }

    function NZ(ZZ) {
      aZ.l.jI("hideBottomMessage", ZZ.text)
    }

    function gZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
      aZ.l.jI("showBottomMessage", {
        message: ZZ.text,
        timeoutLength: QZ,
        type: ZZ.type
      })
    }
  },
  8405: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function sZ(ZZ) {
      return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
    }
    QZ.d(fZ, {
      b: () => sZ,
      d: () => aZ
    })
  },
  10654: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      f: () => pZ,
      j: () => sZ,
      k: () => CZ
    });
    const aZ = {
      reason: "matchNotKept"
    };

    function sZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ && ZZ.reason === aZ.reason
    }
    const GZ = "replays/m/",
      pZ = 7776e6,
      yZ = "A-Za-z0-9_",
      rZ = new RegExp(`^${GZ.replace(/\//g,"\\/")}\\d{8}\\/[${yZ}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function NZ(ZZ) {
      return "string" === typeof ZZ && rZ.test(ZZ)
    }
    const gZ = /^[0-9A-Za-z_-]{1,24}$/;
    const IZ = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${rZ.source})|(${IZ.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function CZ(ZZ) {
      return NZ(ZZ) || function(ZZ) {
        return "string" === typeof ZZ && IZ.test(ZZ)
      }(ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);