export const id = 126;
export const ids = [126];
export const modules = {
  9911: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      e: () => JI,
      h: () => TI,
      l: () => SI,
      o: () => GI,
      q: () => uI,
      s: () => HI,
      w: () => BI,
      y: () => cI,
      z: () => KI
    });
    var AI = eI(441),
      XI = eI(7023);
    const aI = 4;

    function KI(II) {
      return Math.min(II.winners.length, aI)
    }

    function SI(II, LI) {
      var eI;
      let XI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const aI = new Set(II.winnerIndices),
        KI = new Set(II.svpIndices),
        SI = II.players.map(((eI, SI) => {
          var fI;
          return {
            ...eI,
            index: SI,
            isLocal: null !== LI && eI.id === LI,
            isViewer: null !== XI && XI !== LI && eI.id === XI,
            won: aI.has(SI),
            isMvp: II.mvpIndex === SI,
            isSvp: KI.has(SI),
            colour: II.teams && null !== eI.team && null !== (fI = (0, AI.jb)(eI.team)) && void 0 !== fI ? fI : null
          }
        })),
        GI = null !== (eI = SI.find((II => II.isLocal))) && void 0 !== eI ? eI : null,
        uI = II.teams ? function(II) {
          const LI = new Map;
          for (const AI of II) {
            var eI;
            const II = null !== (eI = AI.team) && void 0 !== eI ? eI : "";
            let XI = LI.get(II);
            void 0 === XI && (XI = {
              team: II,
              colour: AI.colour,
              won: !1,
              rows: []
            }, LI.set(II, XI)), XI.won ||= AI.won, XI.rows.push(AI)
          }
          return [...LI.values()]
        }(SI) : [{
          team: "",
          colour: null,
          won: !1,
          rows: SI
        }];
      return {
        report: II,
        result: fI(II, GI),
        rows: SI,
        local: GI,
        groups: uI,
        winners: SI.filter((II => II.won && !0 !== II.left)),
        winningGroup: II.teams ? uI.find((II => II.won)) : void 0,
        advanced: vI(II, SI)
      }
    }

    function fI(II, LI) {
      switch (II.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === LI ? "over" : LI.won ? "victory" : "defeat"
      }
    }

    function GI(II) {
      return II.players.some((II => null !== II.place))
    }

    function uI(II) {
      var LI;
      return !0 === II.left ? II.index + 1 : null !== (LI = II.place) && void 0 !== LI ? LI : II.index + 1
    }
    const yI = {
      ids: [],
      byId: {},
      localId: null
    };

    function TI(II, LI) {
      var eI, AI;
      const aI = null === (eI = LI[II.id]) || void 0 === eI ? void 0 : eI.cosmetics;
      return aI ? Object.entries((0, XI.q)(aI)) : null !== (AI = II.cosmetics) && void 0 !== AI ? AI : []
    }

    function HI(II, LI) {
      var eI;
      const AI = null === (eI = LI[II.id]) || void 0 === eI ? void 0 : eI.cosmetics;
      return AI || (void 0 !== II.cosmetics ? Object.fromEntries(II.cosmetics) : void 0)
    }

    function vI(II, LI) {
      return II.advanced.map((II => ({
        ...II,
        columns: II.columns.filter((II => LI.some((LI => {
          var eI;
          return 0 !== (null !== (eI = LI.stats[II.key]) && void 0 !== eI ? eI : 0)
        }))))
      }))).filter((II => II.columns.length > 0))
    }

    function cI(II) {
      var LI;
      const eI = null === (LI = II.winningGroup) || void 0 === LI ? void 0 : LI.rows;
      return II.groups.every((II => 1 === II.rows.length)) && 1 === (null === eI || void 0 === eI ? void 0 : eI.length) && !0 !== eI[0].left ? eI[0] : void 0
    }
    const JI = 3e3;

    function BI(II) {
      return "coop" !== II.outcome
    }
  },
  9924: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI
    });
    var AI = eI(7708);
    const XI = 3,
      aI = fI((0, AI.d)("#35436e"));

    function KI(II) {
      const LI = (0, AI.d)(II);
      if (SI(LI)) return II;
      for (let eI = 5; eI < 100; eI += 5) {
        const II = (0, AI.d)((0, AI.f)(LI.map((II => II + (255 - II) * eI / 100))));
        if (SI(II)) return (0, AI.f)(II)
      }
      return "#ffffff"
    }

    function SI(II) {
      return LI = fI(II), eI = aI, (Math.max(LI, eI) + .05) / (Math.min(LI, eI) + .05) >= XI;
      var LI, eI
    }

    function fI(II) {
      const [LI, eI, AI] = II.map((II => {
        const LI = II / 255;
        return LI <= .03928 ? LI / 12.92 : ((LI + .055) / 1.055) ** 2.4
      }));
      return .2126 * LI + .7152 * eI + .0722 * AI
    }
  },
  10004: (II, LI, eI) => {
    eI.d(LI, {
      h: () => fI,
      e: () => GI
    });
    var AI = eI(7421),
      XI = eI(1438),
      aI = eI(1853),
      KI = eI(6855),
      SI = eI(1336);

    function fI(II) {
      let {
        title: LI,
        owner: eI,
        goBack: fI,
        children: GI
      } = II;
      const {
        t: uI
      } = (0, XI.C)();
      return (0, KI.e)(fI), (0, SI.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, SI.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, SI.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${AI})`
            }
          })
        }), (0, SI.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, SI.jsx)(aI.e, {
            onClick: fI,
            children: uI("general:back")
          })
        }), (0, SI.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, SI.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [LI, null !== eI && (0, SI.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: eI
            })]
          }), GI]
        })]
      })
    }

    function GI(II) {
      let {
        children: LI
      } = II;
      return (0, SI.jsx)("div", {
        className: "MatchListPageMessage",
        children: LI
      })
    }
  },
  10020: (II, LI, eI) => {
    eI.d(LI, {
      b: () => HI,
      e: () => cI,
      g: () => vI
    });
    eI(9900);
    var AI = eI(73),
      XI = eI(9996),
      aI = eI(1438),
      KI = eI(1736),
      SI = eI(1887),
      fI = eI(1853),
      GI = eI(1771),
      uI = eI(9979),
      yI = eI(9974),
      TI = eI(1336);

    function HI(II) {
      let {
        clips: LI,
        saver: eI,
        goTo: KI,
        openFullList: fI
      } = II;
      const {
        t: GI
      } = (0, aI.C)(), [uI, yI] = (0, AI.useState)(!1), HI = vI(LI);
      if (0 === HI.length) return null;
      const JI = HI.length > XI.c && !uI;
      return (0, TI.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, TI.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: GI("matchHistory:savedMatches")
        }), (0, TI.jsx)(cI, {
          clips: JI ? HI.slice(0, XI.c) : HI,
          saver: eI,
          goTo: KI
        }), JI && (0, TI.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === fI ? yI(!0) : fI()
          },
          ...(0, SI.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: GI("matchHistory:seeMore")
        })]
      })
    }

    function vI(II) {
      const {
        removed: LI
      } = (0, uI.p)();
      return II.filter((II => !LI.has(II.key)))
    }

    function cI(II) {
      let {
        clips: LI,
        saver: eI,
        goTo: XI
      } = II;
      const {
        t: HI,
        selectedLanguage: vI
      } = (0, aI.C)(), [cI, JI] = (0, AI.useState)(new Set), [BI] = (0, AI.useState)(Date.now), hI = (0, aI.o)(vI.code, "homePage:profileTimeAgo");
      return (0, TI.jsx)("div", {
        className: "MatchHistoryRows",
        children: LI.map((II => {
          const LI = (0, yI.t)(II.game);
          return (0, TI.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, TI.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                XI((0, yI.x)(II.key, II.game))
              },
              ...(0, SI.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: II.game
              }),
              children: [(0, TI.jsx)(GI.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, TI.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, TI.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === LI ? II.game : HI(LI)
                }), (0, TI.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: HI("homePage:profileTimeAgo", {
                    time: (0, yI.y)(hI, II.at, BI)
                  })
                })]
              }), (0, TI.jsx)("span", {
                className: "VisuallyHidden",
                children: HI("matchHistory:watch")
              })]
            }), null !== eI && (0, TI.jsx)(fI.N, {
              className: "SavedMatchRowRemove",
              ariaLabel: HI("matchHistory:removeSaved"),
              title: HI("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: cI.has(II.clipId),
              onClick: () => {
                !async function(II, LI) {
                  const {
                    clipId: eI
                  } = LI;
                  if (!0 !== await KI.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  JI((II => new Set([...II, eI])));
                  const AI = await II.remove(eI);
                  JI((II => {
                    const LI = new Set(II);
                    return LI.delete(eI), LI
                  })), AI ? (0, uI.f)(LI.key) : KI.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(eI, II)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: II.game
              },
              children: (0, TI.jsx)(GI.d, {
                name: "trash-can"
              })
            })]
          }, II.clipId)
        }))
      })
    }
  },
  10011: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => dI
    });
    eI(9900);
    var AI = eI(73),
      XI = eI(1929),
      aI = eI(9979),
      KI = eI(2532),
      SI = eI(1315),
      fI = eI(1438),
      GI = eI(1771),
      uI = eI(1864),
      yI = eI(1921),
      TI = eI(1853),
      HI = eI(1367),
      vI = eI(4826),
      cI = eI(10004),
      JI = eI(7446),
      BI = eI(10009),
      hI = eI(9974),
      pI = eI(10020),
      zI = eI(1336);

    function dI() {
      var II;
      const {
        t: LI
      } = (0, fI.C)(), eI = (0, yI.useNavigatePreserveSearch)(), dI = (0, XI.r)(), {
        urlId: CI = ""
      } = (0, XI.z)(), {
        userContext: wI,
        isUserContextUpdating: mI
      } = (0, HI.d)(), [UI, sI] = (0, AI.useState)({
        status: "loading"
      }), [WI, FI] = (0, AI.useState)(0), lI = (0, aI.p)().version, nI = (0, AI.useRef)(null);
      (0, AI.useEffect)((() => {
        KI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), SI.h.close({
          gameState: "landingPage"
        })
      }), [dI.key]), (0, AI.useEffect)((() => {
        if (mI) return void(nI.current = null);
        let II = !1;
        const LI = nI.current,
          eI = null !== LI && LI.urlId === CI && LI.userContext === wI && LI.attempt === WI;
        return nI.current = {
          urlId: CI,
          userContext: wI,
          attempt: WI
        }, sI((II => eI && "loaded" === II.status ? II : {
          status: "loading"
        })), lI > 0 && vI.c.invalidate({
          urlId: CI
        }), vI.c.get(wI, {
          urlId: CI
        }).then((LI => {
          II || sI({
            status: "loaded",
            profile: LI
          })
        }), (LI => {
          console.warn("Failed to load the profile of a Saved matches page", LI), II || sI((II => eI && "loaded" === II.status ? II : {
            status: "failed"
          }))
        })), () => {
          II = !0
        }
      }), [CI, wI, mI, WI, lI]);
      const DI = "loaded" !== UI.status || mI ? null : UI.profile,
        OI = null !== (II = null === DI || void 0 === DI ? void 0 : DI.player.name) && void 0 !== II ? II : null,
        MI = null !== OI && wI.getPlayerName().toLowerCase() === OI.toLowerCase(),
        NI = null === DI ? null : (0, hI.D)(DI),
        ZI = (0, pI.g)(null !== NI && void 0 !== NI ? NI : []),
        jI = (0, JI.e)(dI.pathname);
      return (0, zI.jsxs)(cI.h, {
        title: LI("matchHistory:savedMatches"),
        owner: null === OI || MI ? null : OI,
        goBack: () => {
          const II = (0, yI.getPreviousLocation)();
          mI ? (0, yI.navigateToHomePage)() : null === II || II.startsWith("/play") ? eI(jI) : eI(-1)
        },
        children: ["failed" === UI.status && (0, zI.jsxs)(cI.e, {
          children: [(0, zI.jsx)(GI.d, {
            name: "face-dizzy"
          }), (0, zI.jsx)("div", {
            children: LI("matchHistory:loadFailed")
          }), (0, zI.jsx)(TI.f, {
            onClick: () => {
              FI(WI + 1)
            },
            children: LI("general:tryAgain")
          })]
        }), "failed" !== UI.status && null === DI && (0, zI.jsx)(cI.e, {
          children: (0, zI.jsx)(uI.e, {})
        }), null !== DI && !0 === DI.savedMatchesHidden && (0, zI.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: LI("matchHistory:hidden", {
            name: DI.player.name
          })
        }), null !== DI && !0 !== DI.savedMatchesHidden && 0 === ZI.length && (0, zI.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: LI("matchHistory:savedEmpty")
        }), ZI.length > 0 && (0, zI.jsx)(pI.e, {
          clips: ZI,
          saver: MI ? BI.h : null,
          goTo: eI
        }, `${CI}:${String(MI)}`)]
      })
    }
  },
  9930: (II, LI, eI) => {
    eI.d(LI, {
      e: () => vI,
      f: () => HI,
      g: () => TI,
      h: () => uI,
      i: () => yI
    });
    var AI = eI(9947),
      XI = eI(707),
      aI = eI(1905),
      KI = eI(131),
      SI = eI(1374),
      fI = eI(9938);
    const GI = "~potg";

    function uI(II, LI) {
      return "start" === LI.from ? II : null !== LI.followEntityId && AI.c.test(LI.followEntityId) ? `${II}${GI}~${LI.followEntityId}` : `${II}${GI}`
    }

    function yI() {
      const II = KI.currentUrl.getSearchParam(KI.MATCH_REPLAY_PARAM);
      return null === II ? null : (KI.currentUrl.removeSearchParam(KI.MATCH_REPLAY_PARAM), function(II) {
        const LI = II.indexOf(GI),
          eI = LI < 0 ? II : II.slice(0, LI);
        if (!(0, AI.k)(eI)) return null;
        if (LI < 0) return {
          key: eI,
          start: {
            from: "start"
          }
        };
        const XI = II.slice(LI + GI.length);
        return "" === XI || XI.startsWith("~") ? {
          key: eI,
          start: {
            from: "playOfTheGame",
            followEntityId: AI.c.test(XI.slice(1)) ? XI.slice(1) : null
          }
        } : null
      }(II))
    }

    function TI() {
      return KI.currentUrl.getSearchParam(KI.MATCH_REPLAY_PARAM)
    }

    function HI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI();
      if (null === LI) return II;
      const eI = new URL(II, window.location.origin);
      return eI.searchParams.set(KI.MATCH_REPLAY_PARAM, LI), eI.pathname + eI.search + eI.hash
    }
    async function vI(II) {
      (0, fI.f)(fI.b.matchDownloading);
      try {
        return {
          bytes: await aI.b.getMatchReplay(await SI.userContextManager.getCurrentUserContext(), II),
          source: {
            fileName: II.slice(II.lastIndexOf("/") + 1),
            matchKey: II
          }
        }
      } catch (LI) {
        const II = LI instanceof XI.d && 435 === LI.httpCode && (0, AI.i)(LI.responseBody) ? fI.b.matchNotKept : fI.b.matchDownloadFailed;
        throw new Error(II.text, {
          cause: LI
        })
      } finally {
        (0, fI.e)(fI.b.matchDownloading)
      }
    }
  },
  9938: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => GI,
      f: () => uI,
      h: () => fI
    });
    var AI = eI(29);
    const XI = 1500,
      aI = 1e3,
      KI = {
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
      SI = new Set(Object.values(KI).filter((II => "Error" === II.type)).map((II => II.text)));

    function fI(II) {
      return II instanceof Error && SI.has(II.message) ? II.message : void 0
    }

    function GI(II) {
      AI.i.zy("hideBottomMessage", II.text)
    }

    function uI(II) {
      var LI;
      const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
      AI.i.zy("showBottomMessage", {
        message: II.text,
        timeoutLength: eI,
        type: II.type
      })
    }
  },
  7708: (II, LI, eI) => {
    function AI(II) {
      return `#${[0,1,2].map((LI=>Math.round(Math.min(255,Math.max(0,II[LI]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function XI(II) {
      return [parseInt(II.slice(1, 3), 16), parseInt(II.slice(3, 5), 16), parseInt(II.slice(5, 7), 16)]
    }
    eI.d(LI, {
      d: () => XI,
      f: () => AI
    })
  },
  9947: (II, LI, eI) => {
    eI.d(LI, {
      c: () => uI,
      e: () => KI,
      i: () => XI,
      k: () => TI
    });
    const AI = {
      reason: "matchNotKept"
    };

    function XI(II) {
      return "object" === typeof II && null !== II && II.reason === AI.reason
    }
    const aI = "replays/m/",
      KI = 7776e6,
      SI = "A-Za-z0-9_",
      fI = new RegExp(`^${aI.replace(/\//g,"\\/")}\\d{8}\\/[${SI}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function GI(II) {
      return "string" === typeof II && fI.test(II)
    }
    const uI = /^[0-9A-Za-z_-]{1,24}$/;
    const yI = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${fI.source})|(${yI.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function TI(II) {
      return GI(II) || function(II) {
        return "string" === typeof II && yI.test(II)
      }(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);