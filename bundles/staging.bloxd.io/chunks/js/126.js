export const id = 126;
export const ids = [126];
export const modules = {
  10098: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      c: () => eF,
      f: () => AF,
      j: () => pF,
      l: () => HF,
      o: () => NF,
      r: () => CF,
      t: () => bF,
      u: () => GF,
      w: () => ZF
    });
    var EF = yF(439),
      VF = yF(7174);
    const UF = 4;

    function ZF(FF) {
      return Math.min(FF.winners.length, UF)
    }

    function pF(FF, LF) {
      var yF;
      let VF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const UF = new Set(FF.winnerIndices),
        ZF = new Set(FF.svpIndices),
        pF = FF.players.map(((yF, pF) => {
          var uF;
          return {
            ...yF,
            index: pF,
            isLocal: null !== LF && yF.id === LF,
            isViewer: null !== VF && VF !== LF && yF.id === VF,
            won: UF.has(pF),
            isMvp: FF.mvpIndex === pF,
            isSvp: ZF.has(pF),
            colour: FF.teams && null !== yF.team && null !== (uF = (0, EF.gb)(yF.team)) && void 0 !== uF ? uF : null
          }
        })),
        HF = null !== (yF = pF.find((FF => FF.isLocal))) && void 0 !== yF ? yF : null,
        NF = FF.teams ? function(FF) {
          const LF = new Map;
          for (const EF of FF) {
            var yF;
            const FF = null !== (yF = EF.team) && void 0 !== yF ? yF : "";
            let VF = LF.get(FF);
            void 0 === VF && (VF = {
              team: FF,
              colour: EF.colour,
              won: !1,
              rows: []
            }, LF.set(FF, VF)), VF.won ||= EF.won, VF.rows.push(EF)
          }
          return [...LF.values()]
        }(pF) : [{
          team: "",
          colour: null,
          won: !1,
          rows: pF
        }];
      return {
        br: FF,
        result: uF(FF, HF),
        rows: pF,
        local: HF,
        groups: NF,
        winners: pF.filter((FF => FF.won && !0 !== FF.left)),
        winningGroup: FF.teams ? NF.find((FF => FF.won)) : void 0,
        advanced: JF(FF, pF)
      }
    }

    function uF(FF, LF) {
      switch (FF.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === LF ? "over" : LF.won ? "victory" : "defeat"
      }
    }

    function HF(FF) {
      return FF.players.some((FF => null !== FF.place))
    }

    function NF(FF) {
      var LF;
      return !0 === FF.left ? FF.index + 1 : null !== (LF = FF.place) && void 0 !== LF ? LF : FF.index + 1
    }
    const rF = {
      ids: [],
      byId: {},
      localId: null
    };

    function AF(FF, LF) {
      var yF, EF;
      const UF = null === (yF = LF[FF.id]) || void 0 === yF ? void 0 : yF.cosmetics;
      return UF ? Object.entries((0, VF.j)(UF)) : null !== (EF = FF.cosmetics) && void 0 !== EF ? EF : []
    }

    function CF(FF, LF) {
      var yF;
      const EF = null === (yF = LF[FF.id]) || void 0 === yF ? void 0 : yF.cosmetics;
      return EF || (void 0 !== FF.cosmetics ? Object.fromEntries(FF.cosmetics) : void 0)
    }

    function JF(FF, LF) {
      return FF.advanced.map((FF => ({
        ...FF,
        columns: FF.columns.filter((FF => LF.some((LF => {
          var yF;
          return 0 !== (null !== (yF = LF.stats[FF.key]) && void 0 !== yF ? yF : 0)
        }))))
      }))).filter((FF => FF.columns.length > 0))
    }

    function GF(FF) {
      var LF;
      const yF = null === (LF = FF.winningGroup) || void 0 === LF ? void 0 : LF.rows;
      return FF.groups.every((FF => 1 === FF.rows.length)) && 1 === (null === yF || void 0 === yF ? void 0 : yF.length) && !0 !== yF[0].left ? yF[0] : void 0
    }
    const eF = 3e3;

    function bF(FF) {
      return "coop" !== FF.outcome
    }
  },
  10116: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(7791);
    const VF = 3,
      UF = uF((0, EF.c)("#35436e"));

    function ZF(FF) {
      const LF = (0, EF.c)(FF);
      if (pF(LF)) return FF;
      for (let yF = 5; yF < 100; yF += 5) {
        const FF = (0, EF.c)((0, EF.g)(LF.map((FF => FF + (255 - FF) * yF / 100))));
        if (pF(FF)) return (0, EF.g)(FF)
      }
      return "#ffffff"
    }

    function pF(FF) {
      return LF = uF(FF), yF = UF, (Math.max(LF, yF) + .05) / (Math.min(LF, yF) + .05) >= VF;
      var LF, yF
    }

    function uF(FF) {
      const [LF, yF, EF] = FF.map((FF => {
        const LF = FF / 255;
        return LF <= .03928 ? LF / 12.92 : ((LF + .055) / 1.055) ** 2.4
      }));
      return .2126 * LF + .7152 * yF + .0722 * EF
    }
  },
  10192: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF,
      c: () => HF
    });
    var EF = yF(7540),
      VF = yF(1469),
      UF = yF(1936),
      ZF = yF(7023),
      pF = yF(1343);

    function uF(FF) {
      let {
        title: LF,
        owner: yF,
        goBack: uF,
        children: HF
      } = FF;
      const {
        t: NF
      } = (0, VF.H)();
      return (0, ZF.b)(uF), (0, pF.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, pF.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, pF.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${EF})`
            }
          })
        }), (0, pF.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, pF.jsx)(UF.c, {
            onClick: uF,
            children: NF("general:back")
          })
        }), (0, pF.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, pF.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [LF, null !== yF && (0, pF.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: yF
            })]
          }), HF]
        })]
      })
    }

    function HF(FF) {
      let {
        children: LF
      } = FF;
      return (0, pF.jsx)("div", {
        className: "MatchListPageMessage",
        children: LF
      })
    }
  },
  10205: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => CF,
      h: () => GF,
      l: () => JF
    });
    yF(10084);
    var EF = yF(70),
      VF = yF(10183),
      UF = yF(1469),
      ZF = yF(1789),
      pF = yF(1965),
      uF = yF(1936),
      HF = yF(1824),
      NF = yF(10172),
      rF = yF(10166),
      AF = yF(1343);

    function CF(FF) {
      let {
        clips: LF,
        saver: yF,
        goTo: ZF,
        openFullList: uF
      } = FF;
      const {
        t: HF
      } = (0, UF.H)(), [NF, rF] = (0, EF.useState)(!1), CF = JF(LF);
      if (0 === CF.length) return null;
      const eF = CF.length > VF.f && !NF;
      return (0, AF.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, AF.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: HF("matchHistory:savedMatches")
        }), (0, AF.jsx)(GF, {
          clips: eF ? CF.slice(0, VF.f) : CF,
          saver: yF,
          goTo: ZF
        }), eF && (0, AF.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === uF ? rF(!0) : uF()
          },
          ...(0, pF.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: HF("matchHistory:seeMore")
        })]
      })
    }

    function JF(FF) {
      const {
        removed: LF
      } = (0, NF.i)();
      return FF.filter((FF => !LF.has(FF.key)))
    }

    function GF(FF) {
      let {
        clips: LF,
        saver: yF,
        goTo: VF
      } = FF;
      const {
        t: CF,
        selectedLanguage: JF
      } = (0, UF.H)(), [GF, eF] = (0, EF.useState)(new Set), [bF] = (0, EF.useState)(Date.now), vF = (0, UF.q)(JF.code, "homePage:profileTimeAgo");
      return (0, AF.jsx)("div", {
        className: "MatchHistoryRows",
        children: LF.map((FF => {
          const LF = (0, rF.t)(FF.game);
          return (0, AF.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, AF.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                VF((0, rF.B)(FF.key, FF.game))
              },
              ...(0, pF.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: FF.game
              }),
              children: [(0, AF.jsx)(HF.b, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, AF.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, AF.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === LF ? FF.game : CF(LF)
                }), (0, AF.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: CF("homePage:profileTimeAgo", {
                    time: (0, rF.E)(vF, FF.at, bF)
                  })
                })]
              }), (0, AF.jsx)("span", {
                className: "VisuallyHidden",
                children: CF("matchHistory:watch")
              })]
            }), null !== yF && (0, AF.jsx)(uF.I, {
              className: "SavedMatchRowRemove",
              ariaLabel: CF("matchHistory:removeSaved"),
              title: CF("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: GF.has(FF.clipId),
              onClick: () => {
                !async function(FF, LF) {
                  const {
                    clipId: yF
                  } = LF;
                  if (!0 !== await ZF.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  eF((FF => new Set([...FF, yF])));
                  const EF = await FF.remove(yF);
                  eF((FF => {
                    const LF = new Set(FF);
                    return LF.delete(yF), LF
                  })), EF ? (0, NF.d)(LF.key) : ZF.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(yF, FF)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: FF.game
              },
              children: (0, AF.jsx)(HF.b, {
                name: "trash-can"
              })
            })]
          }, FF.clipId)
        }))
      })
    }
  },
  10201: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => wF
    });
    yF(10084);
    var EF = yF(70),
      VF = yF(2014),
      UF = yF(10172),
      ZF = yF(2639),
      pF = yF(1309),
      uF = yF(1469),
      HF = yF(1824),
      NF = yF(1945),
      rF = yF(2001),
      AF = yF(1936),
      CF = yF(1374),
      JF = yF(4903),
      GF = yF(10192),
      eF = yF(7556),
      bF = yF(10194),
      vF = yF(10166),
      QF = yF(10205),
      MF = yF(1343);

    function wF() {
      var FF;
      const {
        t: LF
      } = (0, uF.H)(), yF = (0, rF.useNavigatePreserveSearch)(), wF = (0, VF.l)(), {
        urlId: aF = ""
      } = (0, VF.s)(), {
        userContext: RF,
        isUserContextUpdating: qF
      } = (0, CF.e)(), [gF, fF] = (0, EF.useState)({
        status: "loading"
      }), [tF, XF] = (0, EF.useState)(0), kF = (0, UF.i)().version, PF = (0, EF.useRef)(null);
      (0, EF.useEffect)((() => {
        ZF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), pF.e.close({
          gameState: "landingPage"
        })
      }), [wF.key]), (0, EF.useEffect)((() => {
        if (qF) return void(PF.current = null);
        let FF = !1;
        const LF = PF.current,
          yF = null !== LF && LF.urlId === aF && LF.userContext === RF && LF.attempt === tF;
        return PF.current = {
          urlId: aF,
          userContext: RF,
          attempt: tF
        }, fF((FF => yF && "loaded" === FF.status ? FF : {
          status: "loading"
        })), kF > 0 && JF.b.invalidate({
          urlId: aF
        }), JF.b.get(RF, {
          urlId: aF
        }).then((LF => {
          FF || fF({
            status: "loaded",
            profile: LF
          })
        }), (LF => {
          console.warn("Failed to load the profile of a Saved matches page", LF), FF || fF((FF => yF && "loaded" === FF.status ? FF : {
            status: "failed"
          }))
        })), () => {
          FF = !0
        }
      }), [aF, RF, qF, tF, kF]);
      const nF = "loaded" !== gF.status || qF ? null : gF.profile,
        IF = null !== (FF = null === nF || void 0 === nF ? void 0 : nF.player.name) && void 0 !== FF ? FF : null,
        DF = null !== IF && RF.getPlayerName().toLowerCase() === IF.toLowerCase(),
        WF = null === nF ? null : (0, vF.N)(nF),
        KF = (0, QF.l)(null !== WF && void 0 !== WF ? WF : []),
        cF = (0, eF.h)(wF.pathname);
      return (0, MF.jsxs)(GF.e, {
        title: LF("matchHistory:savedMatches"),
        owner: null === IF || DF ? null : IF,
        goBack: () => {
          const FF = (0, rF.getPreviousLocation)();
          qF ? (0, rF.navigateToHomePage)() : null === FF || FF.startsWith("/play") ? yF(cF) : yF(-1)
        },
        children: ["failed" === gF.status && (0, MF.jsxs)(GF.c, {
          children: [(0, MF.jsx)(HF.b, {
            name: "face-dizzy"
          }), (0, MF.jsx)("div", {
            children: LF("matchHistory:loadFailed")
          }), (0, MF.jsx)(AF.d, {
            onClick: () => {
              XF(tF + 1)
            },
            children: LF("general:tryAgain")
          })]
        }), "failed" !== gF.status && null === nF && (0, MF.jsx)(GF.c, {
          children: (0, MF.jsx)(NF.c, {})
        }), null !== nF && !0 === nF.savedMatchesHidden && (0, MF.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: LF("matchHistory:hidden", {
            name: nF.player.name
          })
        }), null !== nF && !0 !== nF.savedMatchesHidden && 0 === KF.length && (0, MF.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: LF("matchHistory:savedEmpty")
        }), KF.length > 0 && (0, MF.jsx)(QF.h, {
          clips: KF,
          saver: DF ? bF.d : null,
          goTo: yF
        }, `${aF}:${String(DF)}`)]
      })
    }
  },
  10128: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => JF,
      g: () => CF,
      k: () => AF,
      m: () => NF,
      o: () => rF
    });
    var EF = yF(10135),
      VF = yF(683),
      UF = yF(1984),
      ZF = yF(113),
      pF = yF(1379),
      uF = yF(10131);
    const HF = "~potg";

    function NF(FF, LF) {
      return "start" === LF.from ? FF : null !== LF.followEntityId && EF.e.test(LF.followEntityId) ? `${FF}${HF}~${LF.followEntityId}` : `${FF}${HF}`
    }

    function rF() {
      const FF = ZF.currentUrl.getSearchParam(ZF.MATCH_REPLAY_PARAM);
      return null === FF ? null : (ZF.currentUrl.removeSearchParam(ZF.MATCH_REPLAY_PARAM), function(FF) {
        const LF = FF.indexOf(HF),
          yF = LF < 0 ? FF : FF.slice(0, LF);
        if (!(0, EF.l)(yF)) return null;
        if (LF < 0) return {
          key: yF,
          start: {
            from: "start"
          }
        };
        const VF = FF.slice(LF + HF.length);
        return "" === VF || VF.startsWith("~") ? {
          key: yF,
          start: {
            from: "playOfTheGame",
            followEntityId: EF.e.test(VF.slice(1)) ? VF.slice(1) : null
          }
        } : null
      }(FF))
    }

    function AF() {
      return ZF.currentUrl.getSearchParam(ZF.MATCH_REPLAY_PARAM)
    }

    function CF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF();
      if (null === LF) return FF;
      const yF = new URL(FF, window.location.origin);
      return yF.searchParams.set(ZF.MATCH_REPLAY_PARAM, LF), yF.pathname + yF.search + yF.hash
    }
    async function JF(FF) {
      (0, uF.g)(uF.b.matchDownloading);
      try {
        return {
          bytes: await UF.b.getMatchReplay(await pF.userContextManager.getCurrentUserContext(), FF),
          source: {
            fileName: FF.slice(FF.lastIndexOf("/") + 1),
            matchKey: FF
          }
        }
      } catch (LF) {
        const FF = LF instanceof VF.d && 435 === LF.httpCode && (0, EF.k)(LF.responseBody) ? uF.b.matchNotKept : uF.b.matchDownloadFailed;
        throw new Error(FF.text, {
          cause: LF
        })
      } finally {
        (0, uF.e)(uF.b.matchDownloading)
      }
    }
  },
  10131: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => HF,
      g: () => NF,
      j: () => uF
    });
    var EF = yF(22);
    const VF = 1500,
      UF = 1e3,
      ZF = {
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
      pF = new Set(Object.values(ZF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function uF(FF) {
      return FF instanceof Error && pF.has(FF.message) ? FF.message : void 0
    }

    function HF(FF) {
      EF.j.Hr("hideBottomMessage", FF.text)
    }

    function NF(FF) {
      var LF;
      const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
      EF.j.Hr("showBottomMessage", {
        message: FF.text,
        timeoutLength: yF,
        type: FF.type
      })
    }
  },
  7791: (FF, LF, yF) => {
    function EF(FF) {
      return `#${[0,1,2].map((LF=>Math.round(Math.min(255,Math.max(0,FF[LF]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function VF(FF) {
      return [parseInt(FF.slice(1, 3), 16), parseInt(FF.slice(3, 5), 16), parseInt(FF.slice(5, 7), 16)]
    }
    yF.d(LF, {
      c: () => VF,
      g: () => EF
    })
  },
  10135: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      g: () => ZF,
      k: () => VF,
      l: () => AF
    });
    const EF = {
      reason: "matchNotKept"
    };

    function VF(FF) {
      return "object" === typeof FF && null !== FF && FF.reason === EF.reason
    }
    const UF = "replays/m/",
      ZF = 7776e6,
      pF = "A-Za-z0-9_",
      uF = new RegExp(`^${UF.replace(/\//g,"\\/")}\\d{8}\\/[${pF}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function HF(FF) {
      return "string" === typeof FF && uF.test(FF)
    }
    const NF = /^[0-9A-Za-z_-]{1,24}$/;
    const rF = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${uF.source})|(${rF.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function AF(FF) {
      return HF(FF) || function(FF) {
        return "string" === typeof FF && rF.test(FF)
      }(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);