export const id = 133;
export const ids = [133];
export const modules = {
  11003: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU,
      c: () => bU,
      g: () => nU,
      i: () => HU,
      k: () => DU,
      n: () => vU,
      o: () => MU,
      s: () => CU,
      u: () => VU,
      v: () => dU
    });
    var EU = aU(153),
      cU = aU(7992);
    const XU = 4;

    function dU(UU) {
      return Math.min(UU.winners.length, XU)
    }

    function HU(UU, pU) {
      var aU;
      let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const XU = new Set(UU.winnerIndices),
        dU = new Set(UU.svpIndices),
        HU = UU.players.map(((aU, HU) => {
          var sU;
          return {
            ...aU,
            index: HU,
            isLocal: null !== pU && aU.id === pU,
            isViewer: null !== cU && cU !== pU && aU.id === cU,
            won: XU.has(HU),
            isMvp: UU.mvpIndex === HU,
            isSvp: dU.has(HU),
            colour: UU.teams && null !== aU.team && null !== (sU = (0, EU.kb)(aU.team)) && void 0 !== sU ? sU : null
          }
        })),
        DU = null !== (aU = HU.find((UU => UU.isLocal))) && void 0 !== aU ? aU : null,
        vU = UU.teams ? hU(HU) : [{
          team: "",
          colour: null,
          won: !1,
          rows: HU
        }];
      return {
        report: UU,
        result: sU(UU, DU),
        rows: HU,
        local: DU,
        groups: vU,
        winners: HU.filter((UU => UU.won && !0 !== UU.left)),
        winningGroup: UU.teams ? vU.find((UU => UU.won)) : void 0,
        advanced: KU(UU, HU)
      }
    }

    function sU(UU, pU) {
      switch (UU.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === pU ? "over" : pU.won ? "victory" : "defeat"
      }
    }

    function hU(UU) {
      const pU = new Map;
      for (const EU of UU) {
        var aU;
        const UU = null !== (aU = EU.team) && void 0 !== aU ? aU : "";
        let cU = pU.get(UU);
        void 0 === cU && (cU = {
          team: UU,
          colour: EU.colour,
          won: !1,
          rows: []
        }, pU.set(UU, cU)), cU.won ||= EU.won, cU.rows.push(EU)
      }
      return [...pU.values()]
    }

    function DU(UU) {
      return UU.players.some((UU => null !== UU.place))
    }

    function vU(UU) {
      var pU;
      return !0 === UU.left ? UU.index + 1 : null !== (pU = UU.place) && void 0 !== pU ? pU : UU.index + 1
    }
    const AU = {
      ids: [],
      byId: {},
      localId: null
    };

    function nU(UU, pU) {
      var aU, EU;
      const XU = null === (aU = pU[UU.id]) || void 0 === aU ? void 0 : aU.cosmetics;
      return XU ? Object.entries((0, cU.p)(XU)) : null !== (EU = UU.cosmetics) && void 0 !== EU ? EU : []
    }

    function MU(UU, pU) {
      var aU;
      const EU = null === (aU = pU[UU.id]) || void 0 === aU ? void 0 : aU.cosmetics;
      return EU || (void 0 !== UU.cosmetics ? Object.fromEntries(UU.cosmetics) : void 0)
    }

    function KU(UU, pU) {
      return UU.advanced.map((UU => ({
        ...UU,
        columns: UU.columns.filter((UU => pU.some((pU => {
          var aU;
          return 0 !== (null !== (aU = pU.stats[UU.key]) && void 0 !== aU ? aU : 0)
        }))))
      }))).filter((UU => UU.columns.length > 0))
    }

    function VU(UU) {
      var pU;
      const aU = null === (pU = UU.winningGroup) || void 0 === pU ? void 0 : pU.rows;
      return UU.groups.every((UU => 1 === UU.rows.length)) && 1 === (null === aU || void 0 === aU ? void 0 : aU.length) && !0 !== aU[0].left ? aU[0] : void 0
    }
    const bU = 3e3;

    function CU(UU) {
      return "coop" !== UU.outcome
    }
  },
  11012: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      e: () => hU
    });
    var EU = aU(8700);
    const cU = "#35436e",
      XU = 3,
      dU = "#35436e",
      HU = 4.5;

    function sU(UU) {
      return DU(UU, cU, XU)
    }

    function hU(UU) {
      return DU(UU, dU, HU)
    }

    function DU(UU, pU, aU) {
      const cU = vU((0, EU.e)(pU)),
        XU = UU => {
          return pU = vU(UU), EU = cU, (Math.max(pU, EU) + .05) / (Math.min(pU, EU) + .05) >= aU;
          var pU, EU
        },
        dU = (0, EU.e)(UU);
      if (XU(dU)) return UU;
      for (let HU = 5; HU < 100; HU += 5) {
        const UU = (0, EU.e)((0, EU.i)(dU.map((UU => UU + (255 - UU) * HU / 100))));
        if (XU(UU)) return (0, EU.i)(UU)
      }
      return "#ffffff"
    }

    function vU(UU) {
      const [pU, aU, EU] = UU.map((UU => {
        const pU = UU / 255;
        return pU <= .03928 ? pU / 12.92 : ((pU + .055) / 1.055) ** 2.4
      }));
      return .2126 * pU + .7152 * aU + .0722 * EU
    }
  },
  11106: (UU, pU, aU) => {
    aU.d(pU, {
      g: () => nU,
      e: () => KU,
      f: () => MU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(8060),
      dU = aU(8067),
      HU = aU(1609),
      sU = aU(3279),
      hU = aU(1932),
      DU = aU(2018),
      vU = aU(7844),
      AU = aU(1455);

    function nU(UU) {
      let {
        title: pU,
        owner: aU,
        goBack: EU,
        children: sU
      } = UU;
      const {
        t: hU
      } = (0, HU.J)();
      return (0, vU.c)(EU), (0, AU.jsxs)("div", {
        className: cU()("MatchListPage", (0, XU.k)()),
        children: [(0, AU.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, AU.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${dU})`
            }
          })
        }), (0, AU.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, AU.jsx)(DU.b, {
            padBack: !0,
            onClick: EU,
            children: hU("general:back")
          })
        }), (0, AU.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, AU.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [pU, null !== aU && (0, AU.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: aU
            })]
          }), sU]
        })]
      })
    }

    function MU(UU) {
      let {
        children: pU
      } = UU;
      return (0, AU.jsx)("div", {
        className: "MatchListPageMessage",
        children: pU
      })
    }

    function KU(UU) {
      let {
        error: pU,
        onRetry: aU
      } = UU;
      const {
        t: EU
      } = (0, HU.J)(), cU = (0, sU.g)(pU);
      return (0, AU.jsxs)(MU, {
        children: [(0, AU.jsx)(hU.d, {
          name: "face-dizzy"
        }), (0, AU.jsx)("div", {
          children: EU(cU ? "socialBar:playerDeletedAccount" : "matchHistory:loadFailed")
        }), !cU && (0, AU.jsx)(DU.c, {
          onClick: aU,
          children: EU("general:tryAgain")
        })]
      })
    }
  },
  11119: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => nU,
      f: () => KU,
      i: () => MU
    });
    aU(10988);
    var EU = aU(76),
      cU = aU(11103),
      XU = aU(1609),
      dU = aU(1897),
      HU = aU(2038),
      sU = aU(2018),
      hU = aU(1932),
      DU = aU(11080),
      vU = aU(11072),
      AU = aU(1455);

    function nU(UU) {
      let {
        clips: pU,
        saver: aU,
        goTo: dU,
        openFullList: sU
      } = UU;
      const {
        t: hU
      } = (0, XU.J)(), [DU, vU] = (0, EU.useState)(!1), nU = MU(pU);
      if (0 === nU.length) return null;
      const VU = nU.length > cU.d && !DU;
      return (0, AU.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, AU.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: hU("matchHistory:savedMatches")
        }), (0, AU.jsx)(KU, {
          clips: VU ? nU.slice(0, cU.d) : nU,
          saver: aU,
          goTo: dU
        }), VU && (0, AU.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === sU ? vU(!0) : sU()
          },
          ...(0, HU.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: hU("matchHistory:seeMore")
        })]
      })
    }

    function MU(UU) {
      const {
        removed: pU
      } = (0, DU.m)();
      return UU.filter((UU => !pU.has(UU.key)))
    }

    function KU(UU) {
      let {
        clips: pU,
        saver: aU,
        goTo: cU
      } = UU;
      const {
        t: nU,
        selectedLanguage: MU
      } = (0, XU.J)(), [KU, VU] = (0, EU.useState)(new Set), [bU] = (0, EU.useState)(Date.now), CU = (0, XU.s)(MU.code, "homePage:profileTimeAgo");
      async function rU(UU, pU) {
        const {
          clipId: aU
        } = pU;
        if (!0 !== await dU.NotificationProvider.showPromptPopup({
            title: "matchHistory:removeSavedConfirm",
            confirmText: "matchHistory:removeSaved",
            cancelText: "general:cancel",
            tone: "destructive"
          }).getResult()) return;
        VU((UU => new Set([...UU, aU])));
        const EU = await UU.remove(aU);
        VU((UU => {
          const pU = new Set(UU);
          return pU.delete(aU), pU
        })), EU ? (0, DU.e)(pU.key) : dU.NotificationProvider.showAlertPopup({
          title: "matchHistory:removeSavedFailed",
          confirmText: "general:ok"
        })
      }
      return (0, AU.jsx)("div", {
        className: "MatchHistoryRows",
        children: pU.map((UU => {
          const pU = (0, vU.u)(UU.game);
          return (0, AU.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, AU.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                cU((0, vU.G)(UU.key, UU.game))
              },
              ...(0, HU.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: UU.game
              }),
              children: [(0, AU.jsx)(hU.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, AU.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, AU.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === pU ? UU.game : nU(pU)
                }), (0, AU.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: nU("homePage:profileTimeAgo", {
                    time: (0, vU.J)(CU, UU.at, bU)
                  })
                })]
              }), (0, AU.jsx)("span", {
                className: "VisuallyHidden",
                children: nU("matchHistory:watch")
              })]
            }), null !== aU && (0, AU.jsx)(sU.K, {
              className: "SavedMatchRowRemove",
              ariaLabel: nU("matchHistory:removeSaved"),
              title: nU("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: KU.has(UU.clipId),
              onClick: () => {
                rU(aU, UU)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: UU.game
              },
              children: (0, AU.jsx)(hU.d, {
                name: "trash-can"
              })
            })]
          }, UU.clipId)
        }))
      })
    }
  },
  11117: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => TU
    });
    aU(10988);
    var EU = aU(76),
      cU = aU(2082),
      XU = aU(11080),
      dU = aU(2760),
      HU = aU(1428),
      sU = aU(1609),
      hU = aU(2027),
      DU = aU(2071),
      vU = aU(8121),
      AU = aU(1482),
      nU = aU(3855),
      MU = aU(11106),
      KU = aU(8118),
      VU = aU(11108),
      bU = aU(11072),
      CU = aU(11119),
      rU = aU(1455);

    function TU() {
      var UU;
      const {
        t: pU
      } = (0, sU.J)(), aU = (0, DU.useNavigatePreserveSearch)(), TU = (0, cU.u)(), {
        urlId: fU = ""
      } = (0, cU.B)(), {
        userContext: WU,
        isUserContextUpdating: qU
      } = (0, AU.d)(), [lU, RU] = (0, EU.useState)({
        status: "loading"
      }), [FU, PU] = (0, EU.useState)(0), IU = (0, XU.m)().version, ZU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => {
        dU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), HU.d.close({
          gameState: "landingPage"
        })
      }), [TU.key]), (0, EU.useEffect)((() => {
        if (qU) return void(ZU.current = null);
        let UU = !1;
        const pU = ZU.current,
          aU = null !== pU && pU.urlId === fU && pU.userContext === WU && pU.attempt === FU;
        return ZU.current = {
          urlId: fU,
          userContext: WU,
          attempt: FU
        }, RU((UU => aU && "loaded" === UU.status ? UU : {
          status: "loading"
        })), IU > 0 && nU.e.invalidate({
          urlId: fU
        }), nU.e.get(WU, {
          urlId: fU
        }).then((pU => {
          UU || RU({
            status: "loaded",
            profile: pU
          })
        }), (pU => {
          console.warn("Failed to load the profile of a Saved matches page", pU), UU || RU((UU => aU && "loaded" === UU.status ? UU : {
            status: "failed",
            error: pU
          }))
        })), () => {
          UU = !0
        }
      }), [fU, WU, qU, FU, IU]);
      const xU = "loaded" !== lU.status || qU ? null : lU.profile,
        zU = null !== (UU = null === xU || void 0 === xU ? void 0 : xU.player.name) && void 0 !== UU ? UU : null,
        BU = null !== zU && WU.getPlayerName().toLowerCase() === zU.toLowerCase(),
        {
          clips: uU,
          saver: YU,
          sample: NU
        } = (0, VU.e)(BU, null === xU ? null : (0, bU.Q)(xU)),
        LU = (0, CU.i)(null !== uU && void 0 !== uU ? uU : []),
        GU = (0, KU.j)(TU.pathname),
        SU = (0, vU.n)(GU);
      return (0, rU.jsxs)(MU.g, {
        title: pU("matchHistory:savedMatches"),
        owner: null === zU || BU ? null : zU,
        goBack: SU,
        children: ["failed" === lU.status && (0, rU.jsx)(MU.e, {
          error: lU.error,
          onRetry: () => {
            PU(FU + 1)
          }
        }), "failed" !== lU.status && null === xU && (0, rU.jsx)(MU.f, {
          children: (0, rU.jsx)(hU.c, {})
        }), null !== xU && !NU && !0 === xU.savedMatchesHidden && (0, rU.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: pU("matchHistory:hidden", {
            name: xU.player.name
          })
        }), null !== xU && (NU ? null !== uU : !0 !== xU.savedMatchesHidden) && 0 === LU.length && (0, rU.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: pU("matchHistory:savedEmpty")
        }), LU.length > 0 && (0, rU.jsx)(CU.f, {
          clips: LU,
          saver: YU,
          goTo: aU
        }, `${fU}:${String(BU)}:${String(NU)}`)]
      })
    }
  },
  11024: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      e: () => KU,
      h: () => MU,
      k: () => vU,
      n: () => nU
    });
    var EU = aU(11034),
      cU = aU(434),
      XU = aU(2056),
      dU = aU(116),
      HU = aU(1484),
      sU = aU(11029);
    const hU = "~potg",
      DU = "~start";

    function vU(UU, pU) {
      const {
        from: aU,
        followEntityId: cU
      } = pU, XU = null !== cU && EU.c.test(cU) ? `~${cU}` : "";
      return "start" === aU ? "" === XU ? UU : `${UU}${DU}${XU}` : `${UU}${hU}${XU}`
    }

    function AU(UU) {
      const pU = UU.includes(DU),
        aU = pU ? DU : hU,
        cU = UU.indexOf(aU),
        XU = cU < 0 ? UU : UU.slice(0, cU);
      if (!(0, EU.o)(XU)) return null;
      if (cU < 0) return {
        key: XU,
        start: {
          from: "start",
          followEntityId: null
        }
      };
      const dU = UU.slice(cU + aU.length);
      if ("" !== dU && !dU.startsWith("~")) return null;
      return {
        key: XU,
        start: {
          from: pU ? "start" : "playOfTheGame",
          followEntityId: EU.c.test(dU.slice(1)) ? dU.slice(1) : null
        }
      }
    }

    function nU() {
      const UU = dU.currentUrl.getSearchParam(dU.MATCH_REPLAY_PARAM);
      return null === UU ? null : (dU.currentUrl.removeSearchParam(dU.MATCH_REPLAY_PARAM), AU(UU))
    }

    function MU() {
      return dU.currentUrl.getSearchParam(dU.MATCH_REPLAY_PARAM)
    }

    function KU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU();
      if (null === pU) return UU;
      const aU = new URL(UU, window.location.origin);
      return aU.searchParams.set(dU.MATCH_REPLAY_PARAM, pU), aU.pathname + aU.search + aU.hash
    }
    async function VU(UU) {
      (0, sU.g)(sU.b.matchDownloading);
      try {
        return {
          bytes: await XU.e.getMatchReplay(await HU.userContextManager.getCurrentUserContext(), UU),
          source: {
            fileName: UU.slice(UU.lastIndexOf("/") + 1),
            matchKey: UU
          }
        }
      } catch (pU) {
        const UU = pU instanceof cU.c && 435 === pU.httpCode && (0, EU.k)(pU.responseBody) ? sU.b.matchNotKept : sU.b.matchDownloadFailed;
        throw new Error(UU.text, {
          cause: pU
        })
      } finally {
        (0, sU.e)(sU.b.matchDownloading)
      }
    }
  },
  11029: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => hU,
      g: () => DU,
      k: () => sU
    });
    var EU = aU(31);
    const cU = 1500,
      XU = 1e3,
      dU = {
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
      HU = new Set(Object.values(dU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function sU(UU) {
      return UU instanceof Error && HU.has(UU.message) ? UU.message : void 0
    }

    function hU(UU) {
      EU.n.Ov("hideBottomMessage", UU.text)
    }

    function DU(UU) {
      var pU;
      const aU = null !== (pU = UU.timeoutMs) && void 0 !== pU ? pU : "Error" === UU.type ? cU : XU;
      EU.n.Ov("showBottomMessage", {
        message: UU.text,
        timeoutLength: aU,
        type: UU.type
      })
    }
  },
  8700: (UU, pU, aU) => {
    function EU(UU) {
      return `#${[0,1,2].map((pU=>Math.round(Math.min(255,Math.max(0,UU[pU]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function cU(UU) {
      return [parseInt(UU.slice(1, 3), 16), parseInt(UU.slice(3, 5), 16), parseInt(UU.slice(5, 7), 16)]
    }
    aU.d(pU, {
      e: () => cU,
      i: () => EU
    })
  },
  11034: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      g: () => dU,
      k: () => cU,
      o: () => nU
    });
    const EU = {
      reason: "matchNotKept"
    };

    function cU(UU) {
      return "object" === typeof UU && null !== UU && UU.reason === EU.reason
    }
    const XU = "replays/m/",
      dU = 7776e6,
      HU = "A-Za-z0-9_",
      sU = new RegExp(`^${XU.replace(/\//g,"\\/")}\\d{8}\\/[${HU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function hU(UU) {
      return "string" === typeof UU && sU.test(UU)
    }
    const DU = /^[0-9A-Za-z_-]{1,24}$/;
    const vU = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${sU.source})|(${vU.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function AU(UU) {
      return "string" === typeof UU && vU.test(UU)
    }

    function nU(UU) {
      return hU(UU) || AU(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);