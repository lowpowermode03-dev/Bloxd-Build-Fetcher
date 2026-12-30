export const id = 132;
export const ids = [132];
export const modules = {
  10973: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK,
      g: () => RK,
      h: () => vK,
      i: () => VK,
      m: () => QK,
      q: () => WK,
      r: () => sK,
      u: () => cK,
      x: () => tK,
      y: () => XK
    });
    var pK = iK(146),
      aK = iK(7886);
    const AK = 4;

    function XK(KK) {
      return Math.min(KK.winners.length, AK)
    }

    function VK(KK, wK) {
      var iK;
      let aK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const AK = new Set(KK.winnerIndices),
        XK = new Set(KK.svpIndices),
        VK = KK.players.map(((iK, VK) => {
          var rK;
          return {
            ...iK,
            index: VK,
            isLocal: null !== wK && iK.id === wK,
            isViewer: null !== aK && aK !== wK && iK.id === aK,
            won: AK.has(VK),
            isMvp: KK.mvpIndex === VK,
            isSvp: XK.has(VK),
            colour: KK.teams && null !== iK.team && null !== (rK = (0, pK.db)(iK.team)) && void 0 !== rK ? rK : null
          }
        })),
        QK = null !== (iK = VK.find((KK => KK.isLocal))) && void 0 !== iK ? iK : null,
        WK = KK.teams ? function(KK) {
          const wK = new Map;
          for (const pK of KK) {
            var iK;
            const KK = null !== (iK = pK.team) && void 0 !== iK ? iK : "";
            let aK = wK.get(KK);
            void 0 === aK && (aK = {
              team: KK,
              colour: pK.colour,
              won: !1,
              rows: []
            }, wK.set(KK, aK)), aK.won ||= pK.won, aK.rows.push(pK)
          }
          return [...wK.values()]
        }(VK) : [{
          team: "",
          colour: null,
          won: !1,
          rows: VK
        }];
      return {
        report: KK,
        result: rK(KK, QK),
        rows: VK,
        local: QK,
        groups: WK,
        winners: VK.filter((KK => KK.won && !0 !== KK.left)),
        winningGroup: KK.teams ? WK.find((KK => KK.won)) : void 0,
        advanced: jK(KK, VK)
      }
    }

    function rK(KK, wK) {
      switch (KK.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === wK ? "over" : wK.won ? "victory" : "defeat"
      }
    }

    function QK(KK) {
      return KK.players.some((KK => null !== KK.place))
    }

    function WK(KK) {
      var wK;
      return !0 === KK.left ? KK.index + 1 : null !== (wK = KK.place) && void 0 !== wK ? wK : KK.index + 1
    }
    const UK = {
      ids: [],
      byId: {},
      localId: null
    };

    function vK(KK, wK) {
      var iK, pK;
      const AK = null === (iK = wK[KK.id]) || void 0 === iK ? void 0 : iK.cosmetics;
      return AK ? Object.entries((0, aK.n)(AK)) : null !== (pK = KK.cosmetics) && void 0 !== pK ? pK : []
    }

    function sK(KK, wK) {
      var iK;
      const pK = null === (iK = wK[KK.id]) || void 0 === iK ? void 0 : iK.cosmetics;
      return pK || (void 0 !== KK.cosmetics ? Object.fromEntries(KK.cosmetics) : void 0)
    }

    function jK(KK, wK) {
      return KK.advanced.map((KK => ({
        ...KK,
        columns: KK.columns.filter((KK => wK.some((wK => {
          var iK;
          return 0 !== (null !== (iK = wK.stats[KK.key]) && void 0 !== iK ? iK : 0)
        }))))
      }))).filter((KK => KK.columns.length > 0))
    }

    function tK(KK) {
      var wK;
      const iK = null === (wK = KK.winningGroup) || void 0 === wK ? void 0 : wK.rows;
      return KK.groups.every((KK => 1 === KK.rows.length)) && 1 === (null === iK || void 0 === iK ? void 0 : iK.length) && !0 !== iK[0].left ? iK[0] : void 0
    }
    const RK = 3e3;

    function cK(KK) {
      return "coop" !== KK.outcome
    }
  },
  10979: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      h: () => QK
    });
    var pK = iK(8677);
    const aK = "#35436e",
      AK = 3,
      XK = "#35436e",
      VK = 4.5;

    function rK(KK) {
      return WK(KK, aK, AK)
    }

    function QK(KK) {
      return WK(KK, XK, VK)
    }

    function WK(KK, wK, iK) {
      const aK = UK((0, pK.c)(wK)),
        AK = KK => {
          return wK = UK(KK), pK = aK, (Math.max(wK, pK) + .05) / (Math.min(wK, pK) + .05) >= iK;
          var wK, pK
        },
        XK = (0, pK.c)(KK);
      if (AK(XK)) return KK;
      for (let VK = 5; VK < 100; VK += 5) {
        const KK = (0, pK.c)((0, pK.f)(XK.map((KK => KK + (255 - KK) * VK / 100))));
        if (AK(KK)) return (0, pK.f)(KK)
      }
      return "#ffffff"
    }

    function UK(KK) {
      const [wK, iK, pK] = KK.map((KK => {
        const wK = KK / 255;
        return wK <= .03928 ? wK / 12.92 : ((wK + .055) / 1.055) ** 2.4
      }));
      return .2126 * wK + .7152 * iK + .0722 * pK
    }
  },
  11087: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK,
      b: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(7949),
      XK = iK(7958),
      VK = iK(1496),
      rK = iK(1974),
      QK = iK(7725),
      WK = iK(1368);

    function UK(KK) {
      let {
        title: wK,
        owner: iK,
        goBack: pK,
        children: UK
      } = KK;
      const {
        t: vK
      } = (0, VK.C)();
      return (0, QK.c)(pK), (0, WK.jsxs)("div", {
        className: aK()("MatchListPage", (0, AK.o)()),
        children: [(0, WK.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, WK.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${XK})`
            }
          })
        }), (0, WK.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, WK.jsx)(rK.b, {
            onClick: pK,
            children: vK("general:back")
          })
        }), (0, WK.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, WK.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [wK, null !== iK && (0, WK.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: iK
            })]
          }), UK]
        })]
      })
    }

    function vK(KK) {
      let {
        children: wK
      } = KK;
      return (0, WK.jsx)("div", {
        className: "MatchListPageMessage",
        children: wK
      })
    }
  },
  11111: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => sK,
      f: () => tK,
      j: () => jK
    });
    iK(10956);
    var pK = iK(59),
      aK = iK(11079),
      AK = iK(1496),
      XK = iK(1854),
      VK = iK(2004),
      rK = iK(1974),
      QK = iK(1884),
      WK = iK(11062),
      UK = iK(11053),
      vK = iK(1368);

    function sK(KK) {
      let {
        clips: wK,
        saver: iK,
        goTo: XK,
        openFullList: rK
      } = KK;
      const {
        t: QK
      } = (0, AK.C)(), [WK, UK] = (0, pK.useState)(!1), sK = jK(wK);
      if (0 === sK.length) return null;
      const RK = sK.length > aK.e && !WK;
      return (0, vK.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, vK.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: QK("matchHistory:savedMatches")
        }), (0, vK.jsx)(tK, {
          clips: RK ? sK.slice(0, aK.e) : sK,
          saver: iK,
          goTo: XK
        }), RK && (0, vK.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === rK ? UK(!0) : rK()
          },
          ...(0, VK.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: QK("matchHistory:seeMore")
        })]
      })
    }

    function jK(KK) {
      const {
        removed: wK
      } = (0, WK.l)();
      return KK.filter((KK => !wK.has(KK.key)))
    }

    function tK(KK) {
      let {
        clips: wK,
        saver: iK,
        goTo: aK
      } = KK;
      const {
        t: sK,
        selectedLanguage: jK
      } = (0, AK.C)(), [tK, RK] = (0, pK.useState)(new Set), [cK] = (0, pK.useState)(Date.now), PK = (0, AK.m)(jK.code, "homePage:profileTimeAgo");
      return (0, vK.jsx)("div", {
        className: "MatchHistoryRows",
        children: wK.map((KK => {
          const wK = (0, UK.w)(KK.game);
          return (0, vK.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, vK.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                aK((0, UK.G)(KK.key, KK.game))
              },
              ...(0, VK.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: KK.game
              }),
              children: [(0, vK.jsx)(QK.b, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, vK.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, vK.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === wK ? KK.game : sK(wK)
                }), (0, vK.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: sK("homePage:profileTimeAgo", {
                    time: (0, UK.K)(PK, KK.at, cK)
                  })
                })]
              }), (0, vK.jsx)("span", {
                className: "VisuallyHidden",
                children: sK("matchHistory:watch")
              })]
            }), null !== iK && (0, vK.jsx)(rK.R, {
              className: "SavedMatchRowRemove",
              ariaLabel: sK("matchHistory:removeSaved"),
              title: sK("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: tK.has(KK.clipId),
              onClick: () => {
                !async function(KK, wK) {
                  const {
                    clipId: iK
                  } = wK;
                  if (!0 !== await XK.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  RK((KK => new Set([...KK, iK])));
                  const pK = await KK.remove(iK);
                  RK((KK => {
                    const wK = new Set(KK);
                    return wK.delete(iK), wK
                  })), pK ? (0, WK.e)(wK.key) : XK.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(iK, KK)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: KK.game
              },
              children: (0, vK.jsx)(QK.b, {
                name: "trash-can"
              })
            })]
          }, KK.clipId)
        }))
      })
    }
  },
  11103: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => gK
    });
    iK(10956);
    var pK = iK(59),
      aK = iK(2037),
      AK = iK(11062),
      XK = iK(2742),
      VK = iK(1342),
      rK = iK(1496),
      QK = iK(1884),
      WK = iK(1988),
      UK = iK(2029),
      vK = iK(1974),
      sK = iK(8030),
      jK = iK(1397),
      tK = iK(3822),
      RK = iK(11087),
      cK = iK(8021),
      PK = iK(11095),
      uK = iK(11053),
      YK = iK(11111),
      qK = iK(1368);

    function gK() {
      var KK;
      const {
        t: wK
      } = (0, rK.C)(), iK = (0, UK.useNavigatePreserveSearch)(), gK = (0, aK.r)(), {
        urlId: IK = ""
      } = (0, aK.z)(), {
        userContext: LK,
        isUserContextUpdating: HK
      } = (0, jK.c)(), [hK, NK] = (0, pK.useState)({
        status: "loading"
      }), [bK, CK] = (0, pK.useState)(0), DK = (0, AK.l)().version, JK = (0, pK.useRef)(null);
      (0, pK.useEffect)((() => {
        XK.gameBridge.send("leaveGame", {
          reloadPath: null
        }), VK.h.close({
          gameState: "landingPage"
        })
      }), [gK.key]), (0, pK.useEffect)((() => {
        if (HK) return void(JK.current = null);
        let KK = !1;
        const wK = JK.current,
          iK = null !== wK && wK.urlId === IK && wK.userContext === LK && wK.attempt === bK;
        return JK.current = {
          urlId: IK,
          userContext: LK,
          attempt: bK
        }, NK((KK => iK && "loaded" === KK.status ? KK : {
          status: "loading"
        })), DK > 0 && tK.b.invalidate({
          urlId: IK
        }), tK.b.get(LK, {
          urlId: IK
        }).then((wK => {
          KK || NK({
            status: "loaded",
            profile: wK
          })
        }), (wK => {
          console.warn("Failed to load the profile of a Saved matches page", wK), KK || NK((KK => iK && "loaded" === KK.status ? KK : {
            status: "failed"
          }))
        })), () => {
          KK = !0
        }
      }), [IK, LK, HK, bK, DK]);
      const MK = "loaded" !== hK.status || HK ? null : hK.profile,
        OK = null !== (KK = null === MK || void 0 === MK ? void 0 : MK.player.name) && void 0 !== KK ? KK : null,
        dK = null !== OK && LK.getPlayerName().toLowerCase() === OK.toLowerCase(),
        {
          clips: fK,
          saver: eK,
          sample: oK
        } = (0, PK.f)(dK, null === MK ? null : (0, uK.T)(MK)),
        FK = (0, YK.j)(null !== fK && void 0 !== fK ? fK : []),
        ZK = (0, cK.e)(gK.pathname),
        xK = (0, sK.j)(ZK);
      return (0, qK.jsxs)(RK.d, {
        title: wK("matchHistory:savedMatches"),
        owner: null === OK || dK ? null : OK,
        goBack: xK,
        children: ["failed" === hK.status && (0, qK.jsxs)(RK.b, {
          children: [(0, qK.jsx)(QK.b, {
            name: "face-dizzy"
          }), (0, qK.jsx)("div", {
            children: wK("matchHistory:loadFailed")
          }), (0, qK.jsx)(vK.f, {
            onClick: () => {
              CK(bK + 1)
            },
            children: wK("general:tryAgain")
          })]
        }), "failed" !== hK.status && null === MK && (0, qK.jsx)(RK.b, {
          children: (0, qK.jsx)(WK.e, {})
        }), null !== MK && !oK && !0 === MK.savedMatchesHidden && (0, qK.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: wK("matchHistory:hidden", {
            name: MK.player.name
          })
        }), null !== MK && (oK ? null !== fK : !0 !== MK.savedMatchesHidden) && 0 === FK.length && (0, qK.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: wK("matchHistory:savedEmpty")
        }), FK.length > 0 && (0, qK.jsx)(YK.f, {
          clips: FK,
          saver: eK,
          goTo: iK
        }, `${IK}:${String(dK)}:${String(oK)}`)]
      })
    }
  },
  10993: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => tK,
      d: () => jK,
      f: () => sK,
      h: () => UK,
      i: () => vK
    });
    var pK = iK(11004),
      aK = iK(414),
      AK = iK(2018),
      XK = iK(102),
      VK = iK(1403),
      rK = iK(11001);
    const QK = "~potg",
      WK = "~start";

    function UK(KK, wK) {
      const {
        from: iK,
        followEntityId: aK
      } = wK, AK = null !== aK && pK.d.test(aK) ? `~${aK}` : "";
      return "start" === iK ? "" === AK ? KK : `${KK}${WK}${AK}` : `${KK}${QK}${AK}`
    }

    function vK() {
      const KK = XK.currentUrl.getSearchParam(XK.MATCH_REPLAY_PARAM);
      return null === KK ? null : (XK.currentUrl.removeSearchParam(XK.MATCH_REPLAY_PARAM), function(KK) {
        const wK = KK.includes(WK),
          iK = wK ? WK : QK,
          aK = KK.indexOf(iK),
          AK = aK < 0 ? KK : KK.slice(0, aK);
        if (!(0, pK.i)(AK)) return null;
        if (aK < 0) return {
          key: AK,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const XK = KK.slice(aK + iK.length);
        return "" === XK || XK.startsWith("~") ? {
          key: AK,
          start: {
            from: wK ? "start" : "playOfTheGame",
            followEntityId: pK.d.test(XK.slice(1)) ? XK.slice(1) : null
          }
        } : null
      }(KK))
    }

    function sK() {
      return XK.currentUrl.getSearchParam(XK.MATCH_REPLAY_PARAM)
    }

    function jK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sK();
      if (null === wK) return KK;
      const iK = new URL(KK, window.location.origin);
      return iK.searchParams.set(XK.MATCH_REPLAY_PARAM, wK), iK.pathname + iK.search + iK.hash
    }
    async function tK(KK) {
      (0, rK.f)(rK.d.matchDownloading);
      try {
        return {
          bytes: await AK.e.getMatchReplay(await VK.userContextManager.getCurrentUserContext(), KK),
          source: {
            fileName: KK.slice(KK.lastIndexOf("/") + 1),
            matchKey: KK
          }
        }
      } catch (wK) {
        const KK = wK instanceof aK.b && 435 === wK.httpCode && (0, pK.g)(wK.responseBody) ? rK.d.matchNotKept : rK.d.matchDownloadFailed;
        throw new Error(KK.text, {
          cause: wK
        })
      } finally {
        (0, rK.e)(rK.d.matchDownloading)
      }
    }
  },
  11001: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => QK,
      f: () => WK,
      j: () => rK
    });
    var pK = iK(29);
    const aK = 1500,
      AK = 1e3,
      XK = {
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
      VK = new Set(Object.values(XK).filter((KK => "Error" === KK.type)).map((KK => KK.text)));

    function rK(KK) {
      return KK instanceof Error && VK.has(KK.message) ? KK.message : void 0
    }

    function QK(KK) {
      pK.m.OU("hideBottomMessage", KK.text)
    }

    function WK(KK) {
      var wK;
      const iK = null !== (wK = KK.timeoutMs) && void 0 !== wK ? wK : "Error" === KK.type ? aK : AK;
      pK.m.OU("showBottomMessage", {
        message: KK.text,
        timeoutLength: iK,
        type: KK.type
      })
    }
  },
  8677: (KK, wK, iK) => {
    function pK(KK) {
      return `#${[0,1,2].map((wK=>Math.round(Math.min(255,Math.max(0,KK[wK]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function aK(KK) {
      return [parseInt(KK.slice(1, 3), 16), parseInt(KK.slice(3, 5), 16), parseInt(KK.slice(5, 7), 16)]
    }
    iK.d(wK, {
      c: () => aK,
      f: () => pK
    })
  },
  11004: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      f: () => XK,
      g: () => aK,
      i: () => vK
    });
    const pK = {
      reason: "matchNotKept"
    };

    function aK(KK) {
      return "object" === typeof KK && null !== KK && KK.reason === pK.reason
    }
    const AK = "replays/m/",
      XK = 7776e6,
      VK = "A-Za-z0-9_",
      rK = new RegExp(`^${AK.replace(/\//g,"\\/")}\\d{8}\\/[${VK}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function QK(KK) {
      return "string" === typeof KK && rK.test(KK)
    }
    const WK = /^[0-9A-Za-z_-]{1,24}$/;
    const UK = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${rK.source})|(${UK.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function vK(KK) {
      return QK(KK) || function(KK) {
        return "string" === typeof KK && UK.test(KK)
      }(KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);