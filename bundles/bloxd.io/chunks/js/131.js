export const id = 131;
export const ids = [131];
export const modules = {
  10405: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si,
      c: () => Qi,
      d: () => Pi,
      h: () => li,
      i: () => Ii,
      j: () => vi,
      m: () => Di,
      o: () => zi,
      r: () => Xi,
      s: () => mi
    });
    var ei = Ui(171),
      Ri = Ui(7465);
    const Wi = 4;

    function mi(ii) {
      return Math.min(ii.winners.length, Wi)
    }

    function li(ii, ui) {
      var Ui;
      let Ri = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Wi = new Set(ii.winnerIndices),
        mi = new Set(ii.svpIndices),
        li = ii.players.map(((Ui, li) => {
          var Gi;
          return {
            ...Ui,
            index: li,
            isLocal: null !== ui && Ui.id === ui,
            isViewer: null !== Ri && Ri !== ui && Ui.id === Ri,
            won: Wi.has(li),
            isMvp: ii.mvpIndex === li,
            isSvp: mi.has(li),
            colour: ii.teams && null !== Ui.team && null !== (Gi = (0, ei.lb)(Ui.team)) && void 0 !== Gi ? Gi : null
          }
        })),
        Ii = null !== (Ui = li.find((ii => ii.isLocal))) && void 0 !== Ui ? Ui : null,
        vi = ii.teams ? function(ii) {
          const ui = new Map;
          for (const ei of ii) {
            var Ui;
            const ii = null !== (Ui = ei.team) && void 0 !== Ui ? Ui : "";
            let Ri = ui.get(ii);
            void 0 === Ri && (Ri = {
              team: ii,
              colour: ei.colour,
              won: !1,
              rows: []
            }, ui.set(ii, Ri)), Ri.won ||= ei.won, Ri.rows.push(ei)
          }
          return [...ui.values()]
        }(li) : [{
          team: "",
          colour: null,
          won: !1,
          rows: li
        }];
      return {
        report: ii,
        result: Gi(ii, Ii),
        rows: li,
        local: Ii,
        groups: vi,
        winners: li.filter((ii => ii.won && !0 !== ii.left)),
        winningGroup: ii.teams ? vi.find((ii => ii.won)) : void 0,
        advanced: Zi(ii, li)
      }
    }

    function Gi(ii, ui) {
      switch (ii.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === ui ? "over" : ui.won ? "victory" : "defeat"
      }
    }

    function Ii(ii) {
      return ii.players.some((ii => null !== ii.place))
    }

    function vi(ii) {
      var ui;
      return !0 === ii.left ? ii.index + 1 : null !== (ui = ii.place) && void 0 !== ui ? ui : ii.index + 1
    }
    const Si = {
      ids: [],
      byId: {},
      localId: null
    };

    function Pi(ii, ui) {
      var Ui, ei;
      const Wi = null === (Ui = ui[ii.id]) || void 0 === Ui ? void 0 : Ui.cosmetics;
      return Wi ? Object.entries((0, Ri.l)(Wi)) : null !== (ei = ii.cosmetics) && void 0 !== ei ? ei : []
    }

    function Di(ii, ui) {
      var Ui;
      const ei = null === (Ui = ui[ii.id]) || void 0 === Ui ? void 0 : Ui.cosmetics;
      return ei || (void 0 !== ii.cosmetics ? Object.fromEntries(ii.cosmetics) : void 0)
    }

    function Zi(ii, ui) {
      return ii.advanced.map((ii => ({
        ...ii,
        columns: ii.columns.filter((ii => ui.some((ui => {
          var Ui;
          return 0 !== (null !== (Ui = ui.stats[ii.key]) && void 0 !== Ui ? Ui : 0)
        }))))
      }))).filter((ii => ii.columns.length > 0))
    }

    function Xi(ii) {
      var ui;
      const Ui = null === (ui = ii.winningGroup) || void 0 === ui ? void 0 : ui.rows;
      return ii.groups.every((ii => 1 === ii.rows.length)) && 1 === (null === Ui || void 0 === Ui ? void 0 : Ui.length) && !0 !== Ui[0].left ? Ui[0] : void 0
    }
    const Qi = 3e3;

    function zi(ii) {
      return "coop" !== ii.outcome
    }
  },
  10417: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      f: () => Ii
    });
    var ei = Ui(8154);
    const Ri = "#35436e",
      Wi = 3,
      mi = "#35436e",
      li = 4.5;

    function Gi(ii) {
      return vi(ii, Ri, Wi)
    }

    function Ii(ii) {
      return vi(ii, mi, li)
    }

    function vi(ii, ui, Ui) {
      const Ri = Si((0, ei.e)(ui)),
        Wi = ii => {
          return ui = Si(ii), ei = Ri, (Math.max(ui, ei) + .05) / (Math.min(ui, ei) + .05) >= Ui;
          var ui, ei
        },
        mi = (0, ei.e)(ii);
      if (Wi(mi)) return ii;
      for (let li = 5; li < 100; li += 5) {
        const ii = (0, ei.e)((0, ei.f)(mi.map((ii => ii + (255 - ii) * li / 100))));
        if (Wi(ii)) return (0, ei.f)(ii)
      }
      return "#ffffff"
    }

    function Si(ii) {
      const [ui, Ui, ei] = ii.map((ii => {
        const ui = ii / 255;
        return ui <= .03928 ? ui / 12.92 : ((ui + .055) / 1.055) ** 2.4
      }));
      return .2126 * ui + .7152 * Ui + .0722 * ei
    }
  },
  10504: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      c: () => Ii
    });
    var ei = Ui(7820),
      Ri = Ui(1470),
      Wi = Ui(1939),
      mi = Ui(7315),
      li = Ui(1366);

    function Gi(ii) {
      let {
        title: ui,
        owner: Ui,
        goBack: Gi,
        children: Ii
      } = ii;
      const {
        t: vi
      } = (0, Ri.H)();
      return (0, mi.d)(Gi), (0, li.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, li.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, li.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${ei})`
            }
          })
        }), (0, li.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, li.jsx)(Wi.b, {
            onClick: Gi,
            children: vi("general:back")
          })
        }), (0, li.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, li.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [ui, null !== Ui && (0, li.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Ui
            })]
          }), Ii]
        })]
      })
    }

    function Ii(ii) {
      let {
        children: ui
      } = ii;
      return (0, li.jsx)("div", {
        className: "MatchListPageMessage",
        children: ui
      })
    }
  },
  10515: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Di,
      e: () => Xi,
      i: () => Zi
    });
    Ui(10390);
    var ei = Ui(80),
      Ri = Ui(10495),
      Wi = Ui(1470),
      mi = Ui(1803),
      li = Ui(1970),
      Gi = Ui(1939),
      Ii = Ui(1845),
      vi = Ui(10486),
      Si = Ui(10480),
      Pi = Ui(1366);

    function Di(ii) {
      let {
        clips: ui,
        saver: Ui,
        goTo: mi,
        openFullList: Gi
      } = ii;
      const {
        t: Ii
      } = (0, Wi.H)(), [vi, Si] = (0, ei.useState)(!1), Di = Zi(ui);
      if (0 === Di.length) return null;
      const Qi = Di.length > Ri.g && !vi;
      return (0, Pi.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, Pi.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Ii("matchHistory:savedMatches")
        }), (0, Pi.jsx)(Xi, {
          clips: Qi ? Di.slice(0, Ri.g) : Di,
          saver: Ui,
          goTo: mi
        }), Qi && (0, Pi.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Gi ? Si(!0) : Gi()
          },
          ...(0, li.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Ii("matchHistory:seeMore")
        })]
      })
    }

    function Zi(ii) {
      const {
        removed: ui
      } = (0, vi.q)();
      return ii.filter((ii => !ui.has(ii.key)))
    }

    function Xi(ii) {
      let {
        clips: ui,
        saver: Ui,
        goTo: Ri
      } = ii;
      const {
        t: Di,
        selectedLanguage: Zi
      } = (0, Wi.H)(), [Xi, Qi] = (0, ei.useState)(new Set), [zi] = (0, ei.useState)(Date.now), Yi = (0, Wi.s)(Zi.code, "homePage:profileTimeAgo");
      return (0, Pi.jsx)("div", {
        className: "MatchHistoryRows",
        children: ui.map((ii => {
          const ui = (0, Si.v)(ii.game);
          return (0, Pi.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, Pi.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                Ri((0, Si.A)(ii.key, ii.game))
              },
              ...(0, li.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: ii.game
              }),
              children: [(0, Pi.jsx)(Ii.e, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, Pi.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, Pi.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === ui ? ii.game : Di(ui)
                }), (0, Pi.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: Di("homePage:profileTimeAgo", {
                    time: (0, Si.C)(Yi, ii.at, zi)
                  })
                })]
              }), (0, Pi.jsx)("span", {
                className: "VisuallyHidden",
                children: Di("matchHistory:watch")
              })]
            }), null !== Ui && (0, Pi.jsx)(Gi.N, {
              className: "SavedMatchRowRemove",
              ariaLabel: Di("matchHistory:removeSaved"),
              title: Di("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Xi.has(ii.clipId),
              onClick: () => {
                !async function(ii, ui) {
                  const {
                    clipId: Ui
                  } = ui;
                  if (!0 !== await mi.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  Qi((ii => new Set([...ii, Ui])));
                  const ei = await ii.remove(Ui);
                  Qi((ii => {
                    const ui = new Set(ii);
                    return ui.delete(Ui), ui
                  })), ei ? (0, vi.i)(ui.key) : mi.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Ui, ii)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: ii.game
              },
              children: (0, Pi.jsx)(Ii.e, {
                name: "trash-can"
              })
            })]
          }, ii.clipId)
        }))
      })
    }
  },
  10510: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Oi
    });
    Ui(10390);
    var ei = Ui(80),
      Ri = Ui(2020),
      Wi = Ui(10486),
      mi = Ui(2616),
      li = Ui(1329),
      Gi = Ui(1470),
      Ii = Ui(1845),
      vi = Ui(1956),
      Si = Ui(2013),
      Pi = Ui(1939),
      Di = Ui(1397),
      Zi = Ui(5203),
      Xi = Ui(10504),
      Qi = Ui(7832),
      zi = Ui(10507),
      Yi = Ui(10480),
      di = Ui(10515),
      si = Ui(1366);

    function Oi() {
      var ii;
      const {
        t: ui
      } = (0, Gi.H)(), Ui = (0, Si.useNavigatePreserveSearch)(), Oi = (0, Ri.x)(), {
        urlId: ti = ""
      } = (0, Ri.C)(), {
        userContext: Ti,
        isUserContextUpdating: qi
      } = (0, Di.d)(), [gi, ri] = (0, ei.useState)({
        status: "loading"
      }), [ki, ji] = (0, ei.useState)(0), ni = (0, Wi.q)().version, Vi = (0, ei.useRef)(null);
      (0, ei.useEffect)((() => {
        mi.gameBridge.send("leaveGame", {
          reloadPath: null
        }), li.h.close({
          gameState: "landingPage"
        })
      }), [Oi.key]), (0, ei.useEffect)((() => {
        if (qi) return void(Vi.current = null);
        let ii = !1;
        const ui = Vi.current,
          Ui = null !== ui && ui.urlId === ti && ui.userContext === Ti && ui.attempt === ki;
        return Vi.current = {
          urlId: ti,
          userContext: Ti,
          attempt: ki
        }, ri((ii => Ui && "loaded" === ii.status ? ii : {
          status: "loading"
        })), ni > 0 && Zi.d.invalidate({
          urlId: ti
        }), Zi.d.get(Ti, {
          urlId: ti
        }).then((ui => {
          ii || ri({
            status: "loaded",
            profile: ui
          })
        }), (ui => {
          console.warn("Failed to load the profile of a Saved matches page", ui), ii || ri((ii => Ui && "loaded" === ii.status ? ii : {
            status: "failed"
          }))
        })), () => {
          ii = !0
        }
      }), [ti, Ti, qi, ki, ni]);
      const Hi = "loaded" !== gi.status || qi ? null : gi.profile,
        Ei = null !== (ii = null === Hi || void 0 === Hi ? void 0 : Hi.player.name) && void 0 !== ii ? ii : null,
        fi = null !== Ei && Ti.getPlayerName().toLowerCase() === Ei.toLowerCase(),
        Ni = null === Hi ? null : (0, Yi.I)(Hi),
        yi = (0, di.i)(null !== Ni && void 0 !== Ni ? Ni : []),
        Ki = (0, Qi.h)(Oi.pathname);
      return (0, si.jsxs)(Xi.e, {
        title: ui("matchHistory:savedMatches"),
        owner: null === Ei || fi ? null : Ei,
        goBack: () => {
          const ii = (0, Si.getPreviousLocation)();
          qi ? (0, Si.navigateToHomePage)() : null === ii || ii.startsWith("/play") ? Ui(Ki) : Ui(-1)
        },
        children: ["failed" === gi.status && (0, si.jsxs)(Xi.c, {
          children: [(0, si.jsx)(Ii.e, {
            name: "face-dizzy"
          }), (0, si.jsx)("div", {
            children: ui("matchHistory:loadFailed")
          }), (0, si.jsx)(Pi.e, {
            onClick: () => {
              ji(ki + 1)
            },
            children: ui("general:tryAgain")
          })]
        }), "failed" !== gi.status && null === Hi && (0, si.jsx)(Xi.c, {
          children: (0, si.jsx)(vi.e, {})
        }), null !== Hi && !0 === Hi.savedMatchesHidden && (0, si.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ui("matchHistory:hidden", {
            name: Hi.player.name
          })
        }), null !== Hi && !0 !== Hi.savedMatchesHidden && 0 === yi.length && (0, si.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ui("matchHistory:savedEmpty")
        }), yi.length > 0 && (0, si.jsx)(di.e, {
          clips: yi,
          saver: fi ? zi.f : null,
          goTo: Ui
        }, `${ti}:${String(fi)}`)]
      })
    }
  },
  10430: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      h: () => Zi,
      k: () => Di,
      o: () => Si,
      q: () => Pi
    });
    var ei = Ui(10443),
      Ri = Ui(433),
      Wi = Ui(1996),
      mi = Ui(135),
      li = Ui(1399),
      Gi = Ui(10435);
    const Ii = "~potg",
      vi = "~start";

    function Si(ii, ui) {
      const {
        from: Ui,
        followEntityId: Ri
      } = ui, Wi = null !== Ri && ei.e.test(Ri) ? `~${Ri}` : "";
      return "start" === Ui ? "" === Wi ? ii : `${ii}${vi}${Wi}` : `${ii}${Ii}${Wi}`
    }

    function Pi() {
      const ii = mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM);
      return null === ii ? null : (mi.currentUrl.removeSearchParam(mi.MATCH_REPLAY_PARAM), function(ii) {
        const ui = ii.includes(vi),
          Ui = ui ? vi : Ii,
          Ri = ii.indexOf(Ui),
          Wi = Ri < 0 ? ii : ii.slice(0, Ri);
        if (!(0, ei.m)(Wi)) return null;
        if (Ri < 0) return {
          key: Wi,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const mi = ii.slice(Ri + Ui.length);
        return "" === mi || mi.startsWith("~") ? {
          key: Wi,
          start: {
            from: ui ? "start" : "playOfTheGame",
            followEntityId: ei.e.test(mi.slice(1)) ? mi.slice(1) : null
          }
        } : null
      }(ii))
    }

    function Di() {
      return mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM)
    }

    function Zi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Di();
      if (null === ui) return ii;
      const Ui = new URL(ii, window.location.origin);
      return Ui.searchParams.set(mi.MATCH_REPLAY_PARAM, ui), Ui.pathname + Ui.search + Ui.hash
    }
    async function Xi(ii) {
      (0, Gi.h)(Gi.c.matchDownloading);
      try {
        return {
          bytes: await Wi.d.getMatchReplay(await li.userContextManager.getCurrentUserContext(), ii),
          source: {
            fileName: ii.slice(ii.lastIndexOf("/") + 1),
            matchKey: ii
          }
        }
      } catch (ui) {
        const ii = ui instanceof Ri.d && 435 === ui.httpCode && (0, ei.k)(ui.responseBody) ? Gi.c.matchNotKept : Gi.c.matchDownloadFailed;
        throw new Error(ii.text, {
          cause: ui
        })
      } finally {
        (0, Gi.d)(Gi.c.matchDownloading)
      }
    }
  },
  10435: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Ii,
      h: () => vi,
      j: () => Gi
    });
    var ei = Ui(31);
    const Ri = 1500,
      Wi = 1e3,
      mi = {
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
      li = new Set(Object.values(mi).filter((ii => "Error" === ii.type)).map((ii => ii.text)));

    function Gi(ii) {
      return ii instanceof Error && li.has(ii.message) ? ii.message : void 0
    }

    function Ii(ii) {
      ei.h.dS("hideBottomMessage", ii.text)
    }

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
      ei.h.dS("showBottomMessage", {
        message: ii.text,
        timeoutLength: Ui,
        type: ii.type
      })
    }
  },
  8154: (ii, ui, Ui) => {
    function ei(ii) {
      return `#${[0,1,2].map((ui=>Math.round(Math.min(255,Math.max(0,ii[ui]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Ri(ii) {
      return [parseInt(ii.slice(1, 3), 16), parseInt(ii.slice(3, 5), 16), parseInt(ii.slice(5, 7), 16)]
    }
    Ui.d(ui, {
      e: () => Ri,
      f: () => ei
    })
  },
  10443: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      i: () => mi,
      k: () => Ri,
      m: () => Pi
    });
    const ei = {
      reason: "matchNotKept"
    };

    function Ri(ii) {
      return "object" === typeof ii && null !== ii && ii.reason === ei.reason
    }
    const Wi = "replays/m/",
      mi = 7776e6,
      li = "A-Za-z0-9_",
      Gi = new RegExp(`^${Wi.replace(/\//g,"\\/")}\\d{8}\\/[${li}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Ii(ii) {
      return "string" === typeof ii && Gi.test(ii)
    }
    const vi = /^[0-9A-Za-z_-]{1,24}$/;
    const Si = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Gi.source})|(${Si.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Pi(ii) {
      return Ii(ii) || function(ii) {
        return "string" === typeof ii && Si.test(ii)
      }(ii)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);