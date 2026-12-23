export const id = 127;
export const ids = [127];
export const modules = {
  10189: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => XV,
      e: () => eV,
      i: () => MV,
      j: () => KV,
      l: () => IV,
      m: () => dV,
      o: () => LV,
      q: () => gV,
      r: () => RV,
      t: () => fV
    });
    var kV = FV(169),
      iV = FV(7227);
    const lV = 4;

    function fV(VV) {
      return Math.min(VV.winners.length, lV)
    }

    function KV(VV, GV) {
      var FV;
      let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const lV = new Set(VV.winnerIndices),
        fV = new Set(VV.svpIndices),
        KV = VV.players.map(((FV, KV) => {
          var yV;
          return {
            ...FV,
            index: KV,
            isLocal: null !== GV && FV.id === GV,
            isViewer: null !== iV && iV !== GV && FV.id === iV,
            won: lV.has(KV),
            isMvp: VV.mvpIndex === KV,
            isSvp: fV.has(KV),
            colour: VV.teams && null !== FV.team && null !== (yV = (0, kV.hb)(FV.team)) && void 0 !== yV ? yV : null
          }
        })),
        IV = null !== (FV = KV.find((VV => VV.isLocal))) && void 0 !== FV ? FV : null,
        dV = VV.teams ? function(VV) {
          const GV = new Map;
          for (const kV of VV) {
            var FV;
            const VV = null !== (FV = kV.team) && void 0 !== FV ? FV : "";
            let iV = GV.get(VV);
            void 0 === iV && (iV = {
              team: VV,
              colour: kV.colour,
              won: !1,
              rows: []
            }, GV.set(VV, iV)), iV.won ||= kV.won, iV.rows.push(kV)
          }
          return [...GV.values()]
        }(KV) : [{
          team: "",
          colour: null,
          won: !1,
          rows: KV
        }];
      return {
        report: VV,
        result: yV(VV, IV),
        rows: KV,
        local: IV,
        groups: dV,
        winners: KV.filter((VV => VV.won && !0 !== VV.left)),
        winningGroup: VV.teams ? dV.find((VV => VV.won)) : void 0,
        advanced: jV(VV, KV)
      }
    }

    function yV(VV, GV) {
      switch (VV.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === GV ? "over" : GV.won ? "victory" : "defeat"
      }
    }

    function IV(VV) {
      return VV.players.some((VV => null !== VV.place))
    }

    function dV(VV) {
      var GV;
      return !0 === VV.left ? VV.index + 1 : null !== (GV = VV.place) && void 0 !== GV ? GV : VV.index + 1
    }
    const XV = {
      ids: [],
      byId: {},
      localId: null
    };

    function MV(VV, GV) {
      var FV, kV;
      const lV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
      return lV ? Object.entries((0, iV.p)(lV)) : null !== (kV = VV.cosmetics) && void 0 !== kV ? kV : []
    }

    function LV(VV, GV) {
      var FV;
      const kV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
      return kV || (void 0 !== VV.cosmetics ? Object.fromEntries(VV.cosmetics) : void 0)
    }

    function jV(VV, GV) {
      return VV.advanced.map((VV => ({
        ...VV,
        columns: VV.columns.filter((VV => GV.some((GV => {
          var FV;
          return 0 !== (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0)
        }))))
      }))).filter((VV => VV.columns.length > 0))
    }

    function RV(VV) {
      var GV;
      const FV = null === (GV = VV.winningGroup) || void 0 === GV ? void 0 : GV.rows;
      return VV.groups.every((VV => 1 === VV.rows.length)) && 1 === (null === FV || void 0 === FV ? void 0 : FV.length) && !0 !== FV[0].left ? FV[0] : void 0
    }
    const eV = 3e3;

    function gV(VV) {
      return "coop" !== VV.outcome
    }
  },
  10196: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      e: () => IV
    });
    var kV = FV(7907);
    const iV = "#35436e",
      lV = 3,
      fV = "#35436e",
      KV = 4.5;

    function yV(VV) {
      return dV(VV, iV, lV)
    }

    function IV(VV) {
      return dV(VV, fV, KV)
    }

    function dV(VV, GV, FV) {
      const iV = XV((0, kV.d)(GV)),
        lV = VV => {
          return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
          var GV, kV
        },
        fV = (0, kV.d)(VV);
      if (lV(fV)) return VV;
      for (let KV = 5; KV < 100; KV += 5) {
        const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
        if (lV(VV)) return (0, kV.f)(VV)
      }
      return "#ffffff"
    }

    function XV(VV) {
      const [GV, FV, kV] = VV.map((VV => {
        const GV = VV / 255;
        return GV <= .03928 ? GV / 12.92 : ((GV + .055) / 1.055) ** 2.4
      }));
      return .2126 * GV + .7152 * FV + .0722 * kV
    }
  },
  10269: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      b: () => IV
    });
    var kV = FV(7623),
      iV = FV(1565),
      lV = FV(1979),
      fV = FV(7053),
      KV = FV(1444);

    function yV(VV) {
      let {
        title: GV,
        owner: FV,
        goBack: yV,
        children: IV
      } = VV;
      const {
        t: dV
      } = (0, iV.D)();
      return (0, fV.e)(yV), (0, KV.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, KV.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, KV.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${kV})`
            }
          })
        }), (0, KV.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, KV.jsx)(lV.c, {
            onClick: yV,
            children: dV("general:back")
          })
        }), (0, KV.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, KV.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [GV, null !== FV && (0, KV.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: FV
            })]
          }), IV]
        })]
      })
    }

    function IV(VV) {
      let {
        children: GV
      } = VV;
      return (0, KV.jsx)("div", {
        className: "MatchListPageMessage",
        children: GV
      })
    }
  },
  10290: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => LV,
      g: () => RV,
      h: () => jV
    });
    FV(10176);
    var kV = FV(76),
      iV = FV(10263),
      lV = FV(1565),
      fV = FV(1863),
      KV = FV(1996),
      yV = FV(1979),
      IV = FV(1897),
      dV = FV(10242),
      XV = FV(10237),
      MV = FV(1444);

    function LV(VV) {
      let {
        clips: GV,
        saver: FV,
        goTo: fV,
        openFullList: yV
      } = VV;
      const {
        t: IV
      } = (0, lV.D)(), [dV, XV] = (0, kV.useState)(!1), LV = jV(GV);
      if (0 === LV.length) return null;
      const eV = LV.length > iV.g && !dV;
      return (0, MV.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, MV.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: IV("matchHistory:savedMatches")
        }), (0, MV.jsx)(RV, {
          clips: eV ? LV.slice(0, iV.g) : LV,
          saver: FV,
          goTo: fV
        }), eV && (0, MV.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === yV ? XV(!0) : yV()
          },
          ...(0, KV.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: IV("matchHistory:seeMore")
        })]
      })
    }

    function jV(VV) {
      const {
        removed: GV
      } = (0, dV.n)();
      return VV.filter((VV => !GV.has(VV.key)))
    }

    function RV(VV) {
      let {
        clips: GV,
        saver: FV,
        goTo: iV
      } = VV;
      const {
        t: LV,
        selectedLanguage: jV
      } = (0, lV.D)(), [RV, eV] = (0, kV.useState)(new Set), [gV] = (0, kV.useState)(Date.now), YV = (0, lV.p)(jV.code, "homePage:profileTimeAgo");
      return (0, MV.jsx)("div", {
        className: "MatchHistoryRows",
        children: GV.map((VV => {
          const GV = (0, XV.y)(VV.game);
          return (0, MV.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, MV.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                iV((0, XV.F)(VV.key, VV.game))
              },
              ...(0, KV.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: VV.game
              }),
              children: [(0, MV.jsx)(IV.e, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, MV.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, MV.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === GV ? VV.game : LV(GV)
                }), (0, MV.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: LV("homePage:profileTimeAgo", {
                    time: (0, XV.G)(YV, VV.at, gV)
                  })
                })]
              }), (0, MV.jsx)("span", {
                className: "VisuallyHidden",
                children: LV("matchHistory:watch")
              })]
            }), null !== FV && (0, MV.jsx)(yV.N, {
              className: "SavedMatchRowRemove",
              ariaLabel: LV("matchHistory:removeSaved"),
              title: LV("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: RV.has(VV.clipId),
              onClick: () => {
                !async function(VV, GV) {
                  const {
                    clipId: FV
                  } = GV;
                  if (!0 !== await fV.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  eV((VV => new Set([...VV, FV])));
                  const kV = await VV.remove(FV);
                  eV((VV => {
                    const GV = new Set(VV);
                    return GV.delete(FV), GV
                  })), kV ? (0, dV.g)(GV.key) : fV.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(FV, VV)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: VV.game
              },
              children: (0, MV.jsx)(IV.e, {
                name: "trash-can"
              })
            })]
          }, VV.clipId)
        }))
      })
    }
  },
  10282: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => OV
    });
    FV(10176);
    var kV = FV(76),
      iV = FV(2054),
      lV = FV(10242),
      fV = FV(2645),
      KV = FV(1422),
      yV = FV(1565),
      IV = FV(1897),
      dV = FV(1988),
      XV = FV(2043),
      MV = FV(1979),
      LV = FV(1472),
      jV = FV(4987),
      RV = FV(10269),
      eV = FV(7641),
      gV = FV(10278),
      YV = FV(10237),
      wV = FV(10290),
      oV = FV(1444);

    function OV() {
      var VV;
      const {
        t: GV
      } = (0, yV.D)(), FV = (0, XV.useNavigatePreserveSearch)(), OV = (0, iV.o)(), {
        urlId: tV = ""
      } = (0, iV.r)(), {
        userContext: qV,
        isUserContextUpdating: AV
      } = (0, LV.e)(), [TV, cV] = (0, kV.useState)({
        status: "loading"
      }), [pV, aV] = (0, kV.useState)(0), BV = (0, lV.n)().version, mV = (0, kV.useRef)(null);
      (0, kV.useEffect)((() => {
        fV.gameBridge.send("leaveGame", {
          reloadPath: null
        }), KV.f.close({
          gameState: "landingPage"
        })
      }), [OV.key]), (0, kV.useEffect)((() => {
        if (AV) return void(mV.current = null);
        let VV = !1;
        const GV = mV.current,
          FV = null !== GV && GV.urlId === tV && GV.userContext === qV && GV.attempt === pV;
        return mV.current = {
          urlId: tV,
          userContext: qV,
          attempt: pV
        }, cV((VV => FV && "loaded" === VV.status ? VV : {
          status: "loading"
        })), BV > 0 && jV.e.invalidate({
          urlId: tV
        }), jV.e.get(qV, {
          urlId: tV
        }).then((GV => {
          VV || cV({
            status: "loaded",
            profile: GV
          })
        }), (GV => {
          console.warn("Failed to load the profile of a Saved matches page", GV), VV || cV((VV => FV && "loaded" === VV.status ? VV : {
            status: "failed"
          }))
        })), () => {
          VV = !0
        }
      }), [tV, qV, AV, pV, BV]);
      const DV = "loaded" !== TV.status || AV ? null : TV.profile,
        CV = null !== (VV = null === DV || void 0 === DV ? void 0 : DV.player.name) && void 0 !== VV ? VV : null,
        UV = null !== CV && qV.getPlayerName().toLowerCase() === CV.toLowerCase(),
        JV = null === DV ? null : (0, YV.Q)(DV),
        EV = (0, wV.h)(null !== JV && void 0 !== JV ? JV : []),
        uV = (0, eV.j)(OV.pathname);
      return (0, oV.jsxs)(RV.e, {
        title: GV("matchHistory:savedMatches"),
        owner: null === CV || UV ? null : CV,
        goBack: () => {
          const VV = (0, XV.getPreviousLocation)();
          AV ? (0, XV.navigateToHomePage)() : null === VV || VV.startsWith("/play") ? FV(uV) : FV(-1)
        },
        children: ["failed" === TV.status && (0, oV.jsxs)(RV.b, {
          children: [(0, oV.jsx)(IV.e, {
            name: "face-dizzy"
          }), (0, oV.jsx)("div", {
            children: GV("matchHistory:loadFailed")
          }), (0, oV.jsx)(MV.d, {
            onClick: () => {
              aV(pV + 1)
            },
            children: GV("general:tryAgain")
          })]
        }), "failed" !== TV.status && null === DV && (0, oV.jsx)(RV.b, {
          children: (0, oV.jsx)(dV.c, {})
        }), null !== DV && !0 === DV.savedMatchesHidden && (0, oV.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: GV("matchHistory:hidden", {
            name: DV.player.name
          })
        }), null !== DV && !0 !== DV.savedMatchesHidden && 0 === EV.length && (0, oV.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: GV("matchHistory:savedEmpty")
        }), EV.length > 0 && (0, oV.jsx)(wV.g, {
          clips: EV,
          saver: UV ? gV.d : null,
          goTo: FV
        }, `${tV}:${String(UV)}`)]
      })
    }
  },
  10203: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => jV,
      h: () => LV,
      i: () => MV,
      m: () => dV,
      p: () => XV
    });
    var kV = FV(10212),
      iV = FV(453),
      lV = FV(2019),
      fV = FV(130),
      KV = FV(1475),
      yV = FV(10210);
    const IV = "~potg";

    function dV(VV, GV) {
      return "start" === GV.from ? VV : null !== GV.followEntityId && kV.d.test(GV.followEntityId) ? `${VV}${IV}~${GV.followEntityId}` : `${VV}${IV}`
    }

    function XV() {
      const VV = fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM);
      return null === VV ? null : (fV.currentUrl.removeSearchParam(fV.MATCH_REPLAY_PARAM), function(VV) {
        const GV = VV.indexOf(IV),
          FV = GV < 0 ? VV : VV.slice(0, GV);
        if (!(0, kV.i)(FV)) return null;
        if (GV < 0) return {
          key: FV,
          start: {
            from: "start"
          }
        };
        const iV = VV.slice(GV + IV.length);
        return "" === iV || iV.startsWith("~") ? {
          key: FV,
          start: {
            from: "playOfTheGame",
            followEntityId: kV.d.test(iV.slice(1)) ? iV.slice(1) : null
          }
        } : null
      }(VV))
    }

    function MV() {
      return fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM)
    }

    function LV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV();
      if (null === GV) return VV;
      const FV = new URL(VV, window.location.origin);
      return FV.searchParams.set(fV.MATCH_REPLAY_PARAM, GV), FV.pathname + FV.search + FV.hash
    }
    async function jV(VV) {
      (0, yV.g)(yV.b.matchDownloading);
      try {
        return {
          bytes: await lV.e.getMatchReplay(await KV.userContextManager.getCurrentUserContext(), VV),
          source: {
            fileName: VV.slice(VV.lastIndexOf("/") + 1),
            matchKey: VV
          }
        }
      } catch (GV) {
        const VV = GV instanceof iV.e && 435 === GV.httpCode && (0, kV.g)(GV.responseBody) ? yV.b.matchNotKept : yV.b.matchDownloadFailed;
        throw new Error(VV.text, {
          cause: GV
        })
      } finally {
        (0, yV.e)(yV.b.matchDownloading)
      }
    }
  },
  10210: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      e: () => IV,
      g: () => dV,
      h: () => yV
    });
    var kV = FV(27);
    const iV = 1500,
      lV = 1e3,
      fV = {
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
      KV = new Set(Object.values(fV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));

    function yV(VV) {
      return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
    }

    function IV(VV) {
      kV.i.wX("hideBottomMessage", VV.text)
    }

    function dV(VV) {
      var GV;
      const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
      kV.i.wX("showBottomMessage", {
        message: VV.text,
        timeoutLength: FV,
        type: VV.type
      })
    }
  },
  7907: (VV, GV, FV) => {
    function kV(VV) {
      return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function iV(VV) {
      return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
    }
    FV.d(GV, {
      d: () => iV,
      f: () => kV
    })
  },
  10212: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      e: () => fV,
      g: () => iV,
      i: () => MV
    });
    const kV = {
      reason: "matchNotKept"
    };

    function iV(VV) {
      return "object" === typeof VV && null !== VV && VV.reason === kV.reason
    }
    const lV = "replays/m/",
      fV = 7776e6,
      KV = "A-Za-z0-9_",
      yV = new RegExp(`^${lV.replace(/\//g,"\\/")}\\d{8}\\/[${KV}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function IV(VV) {
      return "string" === typeof VV && yV.test(VV)
    }
    const dV = /^[0-9A-Za-z_-]{1,24}$/;
    const XV = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${yV.source})|(${XV.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function MV(VV) {
      return IV(VV) || function(VV) {
        return "string" === typeof VV && XV.test(VV)
      }(VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);