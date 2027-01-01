export const id = 133;
export const ids = [133];
export const modules = {
  11098: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      g: () => JC,
      k: () => MC,
      l: () => yC,
      o: () => vC,
      s: () => pC,
      t: () => NC,
      v: () => fC,
      w: () => tC,
      x: () => gC
    });
    var IC = zC(169),
      wC = zC(7998);
    const cC = 4;

    function gC(CC) {
      return Math.min(CC.winners.length, cC)
    }

    function yC(CC, FC) {
      var zC;
      let wC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const cC = new Set(CC.winnerIndices),
        gC = new Set(CC.svpIndices),
        yC = CC.players.map(((zC, yC) => {
          var kC;
          return {
            ...zC,
            index: yC,
            isLocal: null !== FC && zC.id === FC,
            isViewer: null !== wC && wC !== FC && zC.id === wC,
            won: cC.has(yC),
            isMvp: CC.mvpIndex === yC,
            isSvp: gC.has(yC),
            colour: CC.teams && null !== zC.team && null !== (kC = (0, IC.hb)(zC.team)) && void 0 !== kC ? kC : null
          }
        })),
        vC = null !== (zC = yC.find((CC => CC.isLocal))) && void 0 !== zC ? zC : null,
        pC = CC.teams ? GC(yC) : [{
          team: "",
          colour: null,
          won: !1,
          rows: yC
        }];
      return {
        report: CC,
        result: kC(CC, vC),
        rows: yC,
        local: vC,
        groups: pC,
        winners: yC.filter((CC => CC.won && !0 !== CC.left)),
        winningGroup: CC.teams ? pC.find((CC => CC.won)) : void 0,
        advanced: iC(CC, yC)
      }
    }

    function kC(CC, FC) {
      switch (CC.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === FC ? "over" : FC.won ? "victory" : "defeat"
      }
    }

    function GC(CC) {
      const FC = new Map;
      for (const IC of CC) {
        var zC;
        const CC = null !== (zC = IC.team) && void 0 !== zC ? zC : "";
        let wC = FC.get(CC);
        void 0 === wC && (wC = {
          team: CC,
          colour: IC.colour,
          won: !1,
          rows: []
        }, FC.set(CC, wC)), wC.won ||= IC.won, wC.rows.push(IC)
      }
      return [...FC.values()]
    }

    function vC(CC) {
      return CC.players.some((CC => null !== CC.place))
    }

    function pC(CC) {
      var FC;
      return !0 === CC.left ? CC.index + 1 : null !== (FC = CC.place) && void 0 !== FC ? FC : CC.index + 1
    }
    const nC = {
      ids: [],
      byId: {},
      localId: null
    };

    function MC(CC, FC) {
      var zC, IC;
      const cC = null === (zC = FC[CC.id]) || void 0 === zC ? void 0 : zC.cosmetics;
      return cC ? Object.entries((0, wC.o)(cC)) : null !== (IC = CC.cosmetics) && void 0 !== IC ? IC : []
    }

    function NC(CC, FC) {
      var zC;
      const IC = null === (zC = FC[CC.id]) || void 0 === zC ? void 0 : zC.cosmetics;
      return IC || (void 0 !== CC.cosmetics ? Object.fromEntries(CC.cosmetics) : void 0)
    }

    function iC(CC, FC) {
      return CC.advanced.map((CC => ({
        ...CC,
        columns: CC.columns.filter((CC => FC.some((FC => {
          var zC;
          return 0 !== (null !== (zC = FC.stats[CC.key]) && void 0 !== zC ? zC : 0)
        }))))
      }))).filter((CC => CC.columns.length > 0))
    }

    function tC(CC) {
      var FC;
      const zC = null === (FC = CC.winningGroup) || void 0 === FC ? void 0 : FC.rows;
      return CC.groups.every((CC => 1 === CC.rows.length)) && 1 === (null === zC || void 0 === zC ? void 0 : zC.length) && !0 !== zC[0].left ? zC[0] : void 0
    }
    const JC = 3e3;

    function fC(CC) {
      return "coop" !== CC.outcome
    }
  },
  11110: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => GC
    });
    var IC = zC(8744);
    const wC = "#35436e",
      cC = 3,
      gC = "#35436e",
      yC = 4.5;

    function kC(CC) {
      return vC(CC, wC, cC)
    }

    function GC(CC) {
      return vC(CC, gC, yC)
    }

    function vC(CC, FC, zC) {
      const wC = pC((0, IC.c)(FC)),
        cC = CC => {
          return FC = pC(CC), IC = wC, (Math.max(FC, IC) + .05) / (Math.min(FC, IC) + .05) >= zC;
          var FC, IC
        },
        gC = (0, IC.c)(CC);
      if (cC(gC)) return CC;
      for (let yC = 5; yC < 100; yC += 5) {
        const CC = (0, IC.c)((0, IC.d)(gC.map((CC => CC + (255 - CC) * yC / 100))));
        if (cC(CC)) return (0, IC.d)(CC)
      }
      return "#ffffff"
    }

    function pC(CC) {
      const [FC, zC, IC] = CC.map((CC => {
        const FC = CC / 255;
        return FC <= .03928 ? FC / 12.92 : ((FC + .055) / 1.055) ** 2.4
      }));
      return .2126 * FC + .7152 * zC + .0722 * IC
    }
  },
  11216: (CC, FC, zC) => {
    zC.d(FC, {
      i: () => MC,
      c: () => iC,
      g: () => NC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(8065),
      gC = zC(8070),
      yC = zC(1598),
      kC = zC(3281),
      GC = zC(1918),
      vC = zC(1992),
      pC = zC(7872),
      nC = zC(1449);

    function MC(CC) {
      let {
        title: FC,
        owner: zC,
        goBack: IC,
        children: kC
      } = CC;
      const {
        t: GC
      } = (0, yC.D)();
      return (0, pC.d)(IC), (0, nC.jsxs)("div", {
        className: wC()("MatchListPage", (0, cC.l)()),
        children: [(0, nC.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, nC.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${gC})`
            }
          })
        }), (0, nC.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, nC.jsx)(vC.d, {
            padBack: !0,
            onClick: IC,
            children: GC("general:back")
          })
        }), (0, nC.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, nC.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [FC, null !== zC && (0, nC.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: zC
            })]
          }), kC]
        })]
      })
    }

    function NC(CC) {
      let {
        children: FC
      } = CC;
      return (0, nC.jsx)("div", {
        className: "MatchListPageMessage",
        children: FC
      })
    }

    function iC(CC) {
      let {
        error: FC,
        onRetry: zC
      } = CC;
      const {
        t: IC
      } = (0, yC.D)(), wC = (0, kC.h)(FC);
      return (0, nC.jsxs)(NC, {
        children: [(0, nC.jsx)(GC.d, {
          name: "face-dizzy"
        }), (0, nC.jsx)("div", {
          children: IC(wC ? "socialBar:playerDeletedAccount" : "matchHistory:loadFailed")
        }), !wC && (0, nC.jsx)(vC.h, {
          onClick: zC,
          children: IC("general:tryAgain")
        })]
      })
    }
  },
  11230: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => MC,
      e: () => iC,
      f: () => NC
    });
    zC(11083);
    var IC = zC(81),
      wC = zC(11209),
      cC = zC(1598),
      gC = zC(1874),
      yC = zC(2028),
      kC = zC(1992),
      GC = zC(1918),
      vC = zC(11184),
      pC = zC(11175),
      nC = zC(1449);

    function MC(CC) {
      let {
        clips: FC,
        saver: zC,
        goTo: gC,
        openFullList: kC
      } = CC;
      const {
        t: GC
      } = (0, cC.D)(), [vC, pC] = (0, IC.useState)(!1), MC = NC(FC);
      if (0 === MC.length) return null;
      const tC = MC.length > wC.c && !vC;
      return (0, nC.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, nC.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: GC("matchHistory:savedMatches")
        }), (0, nC.jsx)(iC, {
          clips: tC ? MC.slice(0, wC.c) : MC,
          saver: zC,
          goTo: gC
        }), tC && (0, nC.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === kC ? pC(!0) : kC()
          },
          ...(0, yC.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: GC("matchHistory:seeMore")
        })]
      })
    }

    function NC(CC) {
      const {
        removed: FC
      } = (0, vC.m)();
      return CC.filter((CC => !FC.has(CC.key)))
    }

    function iC(CC) {
      let {
        clips: FC,
        saver: zC,
        goTo: wC
      } = CC;
      const {
        t: MC,
        selectedLanguage: NC
      } = (0, cC.D)(), [iC, tC] = (0, IC.useState)(new Set), [JC] = (0, IC.useState)(Date.now), fC = (0, cC.q)(NC.code, "homePage:profileTimeAgo");
      async function UC(CC, FC) {
        const {
          clipId: zC
        } = FC;
        if (!0 !== await gC.NotificationProvider.showPromptPopup({
            title: "matchHistory:removeSavedConfirm",
            confirmText: "matchHistory:removeSaved",
            cancelText: "general:cancel",
            tone: "destructive"
          }).getResult()) return;
        tC((CC => new Set([...CC, zC])));
        const IC = await CC.remove(zC);
        tC((CC => {
          const FC = new Set(CC);
          return FC.delete(zC), FC
        })), IC ? (0, vC.f)(FC.key) : gC.NotificationProvider.showAlertPopup({
          title: "matchHistory:removeSavedFailed",
          confirmText: "general:ok"
        })
      }
      return (0, nC.jsx)("div", {
        className: "MatchHistoryRows",
        children: FC.map((CC => {
          const FC = (0, pC.y)(CC.game);
          return (0, nC.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, nC.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                wC((0, pC.K)(CC.key, CC.game))
              },
              ...(0, yC.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: CC.game
              }),
              children: [(0, nC.jsx)(GC.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, nC.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, nC.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === FC ? CC.game : MC(FC)
                }), (0, nC.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: MC("homePage:profileTimeAgo", {
                    time: (0, pC.O)(fC, CC.at, JC)
                  })
                })]
              }), (0, nC.jsx)("span", {
                className: "VisuallyHidden",
                children: MC("matchHistory:watch")
              })]
            }), null !== zC && (0, nC.jsx)(kC.V, {
              className: "SavedMatchRowRemove",
              ariaLabel: MC("matchHistory:removeSaved"),
              title: MC("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: iC.has(CC.clipId),
              onClick: () => {
                UC(zC, CC)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: CC.game
              },
              children: (0, nC.jsx)(GC.d, {
                name: "trash-can"
              })
            })]
          }, CC.clipId)
        }))
      })
    }
  },
  11227: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => SC
    });
    zC(11083);
    var IC = zC(81),
      wC = zC(2081),
      cC = zC(11184),
      gC = zC(2744),
      yC = zC(1426),
      kC = zC(1598),
      GC = zC(2009),
      vC = zC(2068),
      pC = zC(8140),
      nC = zC(1473),
      MC = zC(3882),
      NC = zC(11216),
      iC = zC(8131),
      tC = zC(11218),
      JC = zC(11175),
      fC = zC(11230),
      UC = zC(1449);

    function SC() {
      var CC;
      const {
        t: FC
      } = (0, kC.D)(), zC = (0, vC.useNavigatePreserveSearch)(), SC = (0, wC.t)(), {
        urlId: PC = ""
      } = (0, wC.C)(), {
        userContext: WC,
        isUserContextUpdating: VC
      } = (0, nC.d)(), [aC, HC] = (0, IC.useState)({
        status: "loading"
      }), [RC, OC] = (0, IC.useState)(0), bC = (0, cC.m)().version, xC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => {
        gC.gameBridge.send("leaveGame", {
          reloadPath: null
        }), yC.f.close({
          gameState: "landingPage"
        })
      }), [SC.key]), (0, IC.useEffect)((() => {
        if (VC) return void(xC.current = null);
        let CC = !1;
        const FC = xC.current,
          zC = null !== FC && FC.urlId === PC && FC.userContext === WC && FC.attempt === RC;
        return xC.current = {
          urlId: PC,
          userContext: WC,
          attempt: RC
        }, HC((CC => zC && "loaded" === CC.status ? CC : {
          status: "loading"
        })), bC > 0 && MC.g.invalidate({
          urlId: PC
        }), MC.g.get(WC, {
          urlId: PC
        }).then((FC => {
          CC || HC({
            status: "loaded",
            profile: FC
          })
        }), (FC => {
          console.warn("Failed to load the profile of a Saved matches page", FC), CC || HC((CC => zC && "loaded" === CC.status ? CC : {
            status: "failed",
            error: FC
          }))
        })), () => {
          CC = !0
        }
      }), [PC, WC, VC, RC, bC]);
      const ZC = "loaded" !== aC.status || VC ? null : aC.profile,
        EC = null !== (CC = null === ZC || void 0 === ZC ? void 0 : ZC.player.name) && void 0 !== CC ? CC : null,
        QC = null !== EC && WC.getPlayerName().toLowerCase() === EC.toLowerCase(),
        {
          clips: DC,
          saver: uC,
          sample: qC
        } = (0, tC.e)(QC, null === ZC ? null : (0, JC.W)(ZC)),
        dC = (0, fC.f)(null !== DC && void 0 !== DC ? DC : []),
        hC = (0, iC.i)(SC.pathname),
        TC = (0, pC.i)(hC);
      return (0, UC.jsxs)(NC.i, {
        title: FC("matchHistory:savedMatches"),
        owner: null === EC || QC ? null : EC,
        goBack: TC,
        children: ["failed" === aC.status && (0, UC.jsx)(NC.c, {
          error: aC.error,
          onRetry: () => {
            OC(RC + 1)
          }
        }), "failed" !== aC.status && null === ZC && (0, UC.jsx)(NC.g, {
          children: (0, UC.jsx)(GC.b, {})
        }), null !== ZC && !qC && !0 === ZC.savedMatchesHidden && (0, UC.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: FC("matchHistory:hidden", {
            name: ZC.player.name
          })
        }), null !== ZC && (qC ? null !== DC : !0 !== ZC.savedMatchesHidden) && 0 === dC.length && (0, UC.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: FC("matchHistory:savedEmpty")
        }), dC.length > 0 && (0, UC.jsx)(fC.e, {
          clips: dC,
          saver: uC,
          goTo: zC
        }, `${PC}:${String(QC)}:${String(qC)}`)]
      })
    }
  },
  11122: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => tC,
      e: () => iC,
      h: () => NC,
      j: () => pC,
      m: () => MC
    });
    var IC = zC(11126),
      wC = zC(453),
      cC = zC(2052),
      gC = zC(125),
      yC = zC(1479),
      kC = zC(11124);
    const GC = "~potg",
      vC = "~start";

    function pC(CC, FC) {
      const {
        from: zC,
        followEntityId: wC
      } = FC, cC = null !== wC && IC.d.test(wC) ? `~${wC}` : "";
      return "start" === zC ? "" === cC ? CC : `${CC}${vC}${cC}` : `${CC}${GC}${cC}`
    }

    function nC(CC) {
      const FC = CC.includes(vC),
        zC = FC ? vC : GC,
        wC = CC.indexOf(zC),
        cC = wC < 0 ? CC : CC.slice(0, wC);
      if (!(0, IC.n)(cC)) return null;
      if (wC < 0) return {
        key: cC,
        start: {
          from: "start",
          followEntityId: null
        }
      };
      const gC = CC.slice(wC + zC.length);
      if ("" !== gC && !gC.startsWith("~")) return null;
      return {
        key: cC,
        start: {
          from: FC ? "start" : "playOfTheGame",
          followEntityId: IC.d.test(gC.slice(1)) ? gC.slice(1) : null
        }
      }
    }

    function MC() {
      const CC = gC.currentUrl.getSearchParam(gC.MATCH_REPLAY_PARAM);
      return null === CC ? null : (gC.currentUrl.removeSearchParam(gC.MATCH_REPLAY_PARAM), nC(CC))
    }

    function NC() {
      return gC.currentUrl.getSearchParam(gC.MATCH_REPLAY_PARAM)
    }

    function iC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NC();
      if (null === FC) return CC;
      const zC = new URL(CC, window.location.origin);
      return zC.searchParams.set(gC.MATCH_REPLAY_PARAM, FC), zC.pathname + zC.search + zC.hash
    }
    async function tC(CC) {
      (0, kC.h)(kC.d.matchDownloading);
      try {
        return {
          bytes: await cC.d.getMatchReplay(await yC.userContextManager.getCurrentUserContext(), CC),
          source: {
            fileName: CC.slice(CC.lastIndexOf("/") + 1),
            matchKey: CC
          }
        }
      } catch (FC) {
        const CC = FC instanceof wC.b && 435 === FC.httpCode && (0, IC.j)(FC.responseBody) ? kC.d.matchNotKept : kC.d.matchDownloadFailed;
        throw new Error(CC.text, {
          cause: FC
        })
      } finally {
        (0, kC.f)(kC.d.matchDownloading)
      }
    }
  },
  11124: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => GC,
      h: () => vC,
      l: () => kC
    });
    var IC = zC(37);
    const wC = 1500,
      cC = 1e3,
      gC = {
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
      yC = new Set(Object.values(gC).filter((CC => "Error" === CC.type)).map((CC => CC.text)));

    function kC(CC) {
      return CC instanceof Error && yC.has(CC.message) ? CC.message : void 0
    }

    function GC(CC) {
      IC.k.sp("hideBottomMessage", CC.text)
    }

    function vC(CC) {
      var FC;
      const zC = null !== (FC = CC.timeoutMs) && void 0 !== FC ? FC : "Error" === CC.type ? wC : cC;
      IC.k.sp("showBottomMessage", {
        message: CC.text,
        timeoutLength: zC,
        type: CC.type
      })
    }
  },
  8744: (CC, FC, zC) => {
    function IC(CC) {
      return `#${[0,1,2].map((FC=>Math.round(Math.min(255,Math.max(0,CC[FC]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function wC(CC) {
      return [parseInt(CC.slice(1, 3), 16), parseInt(CC.slice(3, 5), 16), parseInt(CC.slice(5, 7), 16)]
    }
    zC.d(FC, {
      c: () => wC,
      d: () => IC
    })
  },
  11126: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC,
      g: () => gC,
      j: () => wC,
      n: () => MC
    });
    const IC = {
      reason: "matchNotKept"
    };

    function wC(CC) {
      return "object" === typeof CC && null !== CC && CC.reason === IC.reason
    }
    const cC = "replays/m/",
      gC = 7776e6,
      yC = "A-Za-z0-9_",
      kC = new RegExp(`^${cC.replace(/\//g,"\\/")}\\d{8}\\/[${yC}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function GC(CC) {
      return "string" === typeof CC && kC.test(CC)
    }
    const vC = /^[0-9A-Za-z_-]{1,24}$/;
    const pC = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${kC.source})|(${pC.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function nC(CC) {
      return "string" === typeof CC && pC.test(CC)
    }

    function MC(CC) {
      return GC(CC) || nC(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);