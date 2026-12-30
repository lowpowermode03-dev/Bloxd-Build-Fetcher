export const id = 132;
export const ids = [132];
export const modules = {
  10769: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      e: () => tw,
      f: () => bw,
      g: () => Ow,
      k: () => Sw,
      m: () => Cw,
      n: () => mw,
      q: () => Mw,
      s: () => Yw,
      t: () => vw
    });
    var sw = xw(161),
      Kw = xw(7809);
    const ow = 4;

    function vw(ww) {
      return Math.min(ww.winners.length, ow)
    }

    function Ow(ww, dw) {
      var xw;
      let Kw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ow = new Set(ww.winnerIndices),
        vw = new Set(ww.svpIndices),
        Ow = ww.players.map(((xw, Ow) => {
          var Ww;
          return {
            ...xw,
            index: Ow,
            isLocal: null !== dw && xw.id === dw,
            isViewer: null !== Kw && Kw !== dw && xw.id === Kw,
            won: ow.has(Ow),
            isMvp: ww.mvpIndex === Ow,
            isSvp: vw.has(Ow),
            colour: ww.teams && null !== xw.team && null !== (Ww = (0, sw.gb)(xw.team)) && void 0 !== Ww ? Ww : null
          }
        })),
        Sw = null !== (xw = Ow.find((ww => ww.isLocal))) && void 0 !== xw ? xw : null,
        Cw = ww.teams ? function(ww) {
          const dw = new Map;
          for (const sw of ww) {
            var xw;
            const ww = null !== (xw = sw.team) && void 0 !== xw ? xw : "";
            let Kw = dw.get(ww);
            void 0 === Kw && (Kw = {
              team: ww,
              colour: sw.colour,
              won: !1,
              rows: []
            }, dw.set(ww, Kw)), Kw.won ||= sw.won, Kw.rows.push(sw)
          }
          return [...dw.values()]
        }(Ow) : [{
          team: "",
          colour: null,
          won: !1,
          rows: Ow
        }];
      return {
        report: ww,
        result: Ww(ww, Sw),
        rows: Ow,
        local: Sw,
        groups: Cw,
        winners: Ow.filter((ww => ww.won && !0 !== ww.left)),
        winningGroup: ww.teams ? Cw.find((ww => ww.won)) : void 0,
        advanced: Dw(ww, Ow)
      }
    }

    function Ww(ww, dw) {
      switch (ww.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === dw ? "over" : dw.won ? "victory" : "defeat"
      }
    }

    function Sw(ww) {
      return ww.players.some((ww => null !== ww.place))
    }

    function Cw(ww) {
      var dw;
      return !0 === ww.left ? ww.index + 1 : null !== (dw = ww.place) && void 0 !== dw ? dw : ww.index + 1
    }
    const Hw = {
      ids: [],
      byId: {},
      localId: null
    };

    function bw(ww, dw) {
      var xw, sw;
      const ow = null === (xw = dw[ww.id]) || void 0 === xw ? void 0 : xw.cosmetics;
      return ow ? Object.entries((0, Kw.q)(ow)) : null !== (sw = ww.cosmetics) && void 0 !== sw ? sw : []
    }

    function mw(ww, dw) {
      var xw;
      const sw = null === (xw = dw[ww.id]) || void 0 === xw ? void 0 : xw.cosmetics;
      return sw || (void 0 !== ww.cosmetics ? Object.fromEntries(ww.cosmetics) : void 0)
    }

    function Dw(ww, dw) {
      return ww.advanced.map((ww => ({
        ...ww,
        columns: ww.columns.filter((ww => dw.some((dw => {
          var xw;
          return 0 !== (null !== (xw = dw.stats[ww.key]) && void 0 !== xw ? xw : 0)
        }))))
      }))).filter((ww => ww.columns.length > 0))
    }

    function Yw(ww) {
      var dw;
      const xw = null === (dw = ww.winningGroup) || void 0 === dw ? void 0 : dw.rows;
      return ww.groups.every((ww => 1 === ww.rows.length)) && 1 === (null === xw || void 0 === xw ? void 0 : xw.length) && !0 !== xw[0].left ? xw[0] : void 0
    }
    const tw = 3e3;

    function Mw(ww) {
      return "coop" !== ww.outcome
    }
  },
  10784: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      h: () => Sw
    });
    var sw = xw(8553);
    const Kw = "#35436e",
      ow = 3,
      vw = "#35436e",
      Ow = 4.5;

    function Ww(ww) {
      return Cw(ww, Kw, ow)
    }

    function Sw(ww) {
      return Cw(ww, vw, Ow)
    }

    function Cw(ww, dw, xw) {
      const Kw = Hw((0, sw.e)(dw)),
        ow = ww => {
          return dw = Hw(ww), sw = Kw, (Math.max(dw, sw) + .05) / (Math.min(dw, sw) + .05) >= xw;
          var dw, sw
        },
        vw = (0, sw.e)(ww);
      if (ow(vw)) return ww;
      for (let Ow = 5; Ow < 100; Ow += 5) {
        const ww = (0, sw.e)((0, sw.i)(vw.map((ww => ww + (255 - ww) * Ow / 100))));
        if (ow(ww)) return (0, sw.i)(ww)
      }
      return "#ffffff"
    }

    function Hw(ww) {
      const [dw, xw, sw] = ww.map((ww => {
        const dw = ww / 255;
        return dw <= .03928 ? dw / 12.92 : ((dw + .055) / 1.055) ** 2.4
      }));
      return .2126 * dw + .7152 * xw + .0722 * sw
    }
  },
  10874: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      b: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(7883),
      vw = xw(7886),
      Ow = xw(1567),
      Ww = xw(2053),
      Sw = xw(7656),
      Cw = xw(1446);

    function Hw(ww) {
      let {
        title: dw,
        owner: xw,
        goBack: sw,
        children: Hw
      } = ww;
      const {
        t: bw
      } = (0, Ow.I)();
      return (0, Sw.e)(sw), (0, Cw.jsxs)("div", {
        className: Kw()("MatchListPage", (0, ow.j)()),
        children: [(0, Cw.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Cw.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${vw})`
            }
          })
        }), (0, Cw.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Cw.jsx)(Ww.c, {
            onClick: sw,
            children: bw("general:back")
          })
        }), (0, Cw.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Cw.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [dw, null !== xw && (0, Cw.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: xw
            })]
          }), Hw]
        })]
      })
    }

    function bw(ww) {
      let {
        children: dw
      } = ww;
      return (0, Cw.jsx)("div", {
        className: "MatchListPageMessage",
        children: dw
      })
    }
  },
  10891: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => mw,
      i: () => Yw,
      k: () => Dw
    });
    xw(10751);
    var sw = xw(66),
      Kw = xw(10865),
      ow = xw(1567),
      vw = xw(1897),
      Ow = xw(2073),
      Ww = xw(2053),
      Sw = xw(1943),
      Cw = xw(10853),
      Hw = xw(10845),
      bw = xw(1446);

    function mw(ww) {
      let {
        clips: dw,
        saver: xw,
        goTo: vw,
        openFullList: Ww
      } = ww;
      const {
        t: Sw
      } = (0, ow.I)(), [Cw, Hw] = (0, sw.useState)(!1), mw = Dw(dw);
      if (0 === mw.length) return null;
      const tw = mw.length > Kw.h && !Cw;
      return (0, bw.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, bw.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Sw("matchHistory:savedMatches")
        }), (0, bw.jsx)(Yw, {
          clips: tw ? mw.slice(0, Kw.h) : mw,
          saver: xw,
          goTo: vw
        }), tw && (0, bw.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Ww ? Hw(!0) : Ww()
          },
          ...(0, Ow.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Sw("matchHistory:seeMore")
        })]
      })
    }

    function Dw(ww) {
      const {
        removed: dw
      } = (0, Cw.o)();
      return ww.filter((ww => !dw.has(ww.key)))
    }

    function Yw(ww) {
      let {
        clips: dw,
        saver: xw,
        goTo: Kw
      } = ww;
      const {
        t: mw,
        selectedLanguage: Dw
      } = (0, ow.I)(), [Yw, tw] = (0, sw.useState)(new Set), [Mw] = (0, sw.useState)(Date.now), nw = (0, ow.t)(Dw.code, "homePage:profileTimeAgo");
      return (0, bw.jsx)("div", {
        className: "MatchHistoryRows",
        children: dw.map((ww => {
          const dw = (0, Hw.u)(ww.game);
          return (0, bw.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, bw.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                Kw((0, Hw.H)(ww.key, ww.game))
              },
              ...(0, Ow.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: ww.game
              }),
              children: [(0, bw.jsx)(Sw.b, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, bw.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, bw.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === dw ? ww.game : mw(dw)
                }), (0, bw.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: mw("homePage:profileTimeAgo", {
                    time: (0, Hw.L)(nw, ww.at, Mw)
                  })
                })]
              }), (0, bw.jsx)("span", {
                className: "VisuallyHidden",
                children: mw("matchHistory:watch")
              })]
            }), null !== xw && (0, bw.jsx)(Ww.P, {
              className: "SavedMatchRowRemove",
              ariaLabel: mw("matchHistory:removeSaved"),
              title: mw("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Yw.has(ww.clipId),
              onClick: () => {
                !async function(ww, dw) {
                  const {
                    clipId: xw
                  } = dw;
                  if (!0 !== await vw.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  tw((ww => new Set([...ww, xw])));
                  const sw = await ww.remove(xw);
                  tw((ww => {
                    const dw = new Set(ww);
                    return dw.delete(xw), dw
                  })), sw ? (0, Cw.e)(dw.key) : vw.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(xw, ww)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: ww.game
              },
              children: (0, bw.jsx)(Sw.b, {
                name: "trash-can"
              })
            })]
          }, ww.clipId)
        }))
      })
    }
  },
  10882: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Pw
    });
    xw(10751);
    var sw = xw(66),
      Kw = xw(2138),
      ow = xw(10853),
      vw = xw(2826),
      Ow = xw(1417),
      Ww = xw(1567),
      Sw = xw(1943),
      Cw = xw(2059),
      Hw = xw(2125),
      bw = xw(2053),
      mw = xw(7950),
      Dw = xw(1473),
      Yw = xw(3835),
      tw = xw(10874),
      Mw = xw(7943),
      nw = xw(10877),
      Vw = xw(10845),
      Iw = xw(10891),
      Nw = xw(1446);

    function Pw() {
      var ww;
      const {
        t: dw
      } = (0, Ww.I)(), xw = (0, Hw.useNavigatePreserveSearch)(), Pw = (0, Kw.s)(), {
        urlId: yw = ""
      } = (0, Kw.C)(), {
        userContext: Ew,
        isUserContextUpdating: fw
      } = (0, Dw.b)(), [Jw, pw] = (0, sw.useState)({
        status: "loading"
      }), [Tw, Uw] = (0, sw.useState)(0), iw = (0, ow.o)().version, aw = (0, sw.useRef)(null);
      (0, sw.useEffect)((() => {
        vw.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Ow.f.close({
          gameState: "landingPage"
        })
      }), [Pw.key]), (0, sw.useEffect)((() => {
        if (fw) return void(aw.current = null);
        let ww = !1;
        const dw = aw.current,
          xw = null !== dw && dw.urlId === yw && dw.userContext === Ew && dw.attempt === Tw;
        return aw.current = {
          urlId: yw,
          userContext: Ew,
          attempt: Tw
        }, pw((ww => xw && "loaded" === ww.status ? ww : {
          status: "loading"
        })), iw > 0 && Yw.b.invalidate({
          urlId: yw
        }), Yw.b.get(Ew, {
          urlId: yw
        }).then((dw => {
          ww || pw({
            status: "loaded",
            profile: dw
          })
        }), (dw => {
          console.warn("Failed to load the profile of a Saved matches page", dw), ww || pw((ww => xw && "loaded" === ww.status ? ww : {
            status: "failed"
          }))
        })), () => {
          ww = !0
        }
      }), [yw, Ew, fw, Tw, iw]);
      const Aw = "loaded" !== Jw.status || fw ? null : Jw.profile,
        jw = null !== (ww = null === Aw || void 0 === Aw ? void 0 : Aw.player.name) && void 0 !== ww ? ww : null,
        hw = null !== jw && Ew.getPlayerName().toLowerCase() === jw.toLowerCase(),
        {
          clips: qw,
          saver: uw,
          sample: rw
        } = (0, nw.g)(hw, null === Aw ? null : (0, Vw.X)(Aw)),
        lw = (0, Iw.k)(null !== qw && void 0 !== qw ? qw : []),
        kw = (0, Mw.e)(Pw.pathname),
        Qw = (0, mw.p)(kw);
      return (0, Nw.jsxs)(tw.d, {
        title: dw("matchHistory:savedMatches"),
        owner: null === jw || hw ? null : jw,
        goBack: Qw,
        children: ["failed" === Jw.status && (0, Nw.jsxs)(tw.b, {
          children: [(0, Nw.jsx)(Sw.b, {
            name: "face-dizzy"
          }), (0, Nw.jsx)("div", {
            children: dw("matchHistory:loadFailed")
          }), (0, Nw.jsx)(bw.f, {
            onClick: () => {
              Uw(Tw + 1)
            },
            children: dw("general:tryAgain")
          })]
        }), "failed" !== Jw.status && null === Aw && (0, Nw.jsx)(tw.b, {
          children: (0, Nw.jsx)(Cw.b, {})
        }), null !== Aw && !rw && !0 === Aw.savedMatchesHidden && (0, Nw.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: dw("matchHistory:hidden", {
            name: Aw.player.name
          })
        }), null !== Aw && (rw ? null !== qw : !0 !== Aw.savedMatchesHidden) && 0 === lw.length && (0, Nw.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: dw("matchHistory:savedEmpty")
        }), lw.length > 0 && (0, Nw.jsx)(Iw.i, {
          clips: lw,
          saver: uw,
          goTo: xw
        }, `${yw}:${String(hw)}:${String(rw)}`)]
      })
    }
  },
  10790: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw,
      c: () => Dw,
      g: () => mw,
      i: () => Hw,
      m: () => bw
    });
    var sw = xw(10802),
      Kw = xw(456),
      ow = xw(2100),
      vw = xw(113),
      Ow = xw(1481),
      Ww = xw(10795);
    const Sw = "~potg",
      Cw = "~start";

    function Hw(ww, dw) {
      const {
        from: xw,
        followEntityId: Kw
      } = dw, ow = null !== Kw && sw.b.test(Kw) ? `~${Kw}` : "";
      return "start" === xw ? "" === ow ? ww : `${ww}${Cw}${ow}` : `${ww}${Sw}${ow}`
    }

    function bw() {
      const ww = vw.currentUrl.getSearchParam(vw.MATCH_REPLAY_PARAM);
      return null === ww ? null : (vw.currentUrl.removeSearchParam(vw.MATCH_REPLAY_PARAM), function(ww) {
        const dw = ww.includes(Cw),
          xw = dw ? Cw : Sw,
          Kw = ww.indexOf(xw),
          ow = Kw < 0 ? ww : ww.slice(0, Kw);
        if (!(0, sw.m)(ow)) return null;
        if (Kw < 0) return {
          key: ow,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const vw = ww.slice(Kw + xw.length);
        return "" === vw || vw.startsWith("~") ? {
          key: ow,
          start: {
            from: dw ? "start" : "playOfTheGame",
            followEntityId: sw.b.test(vw.slice(1)) ? vw.slice(1) : null
          }
        } : null
      }(ww))
    }

    function mw() {
      return vw.currentUrl.getSearchParam(vw.MATCH_REPLAY_PARAM)
    }

    function Dw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mw();
      if (null === dw) return ww;
      const xw = new URL(ww, window.location.origin);
      return xw.searchParams.set(vw.MATCH_REPLAY_PARAM, dw), xw.pathname + xw.search + xw.hash
    }
    async function Yw(ww) {
      (0, Ww.e)(Ww.c.matchDownloading);
      try {
        return {
          bytes: await ow.d.getMatchReplay(await Ow.userContextManager.getCurrentUserContext(), ww),
          source: {
            fileName: ww.slice(ww.lastIndexOf("/") + 1),
            matchKey: ww
          }
        }
      } catch (dw) {
        const ww = dw instanceof Kw.d && 435 === dw.httpCode && (0, sw.i)(dw.responseBody) ? Ww.c.matchNotKept : Ww.c.matchDownloadFailed;
        throw new Error(ww.text, {
          cause: dw
        })
      } finally {
        (0, Ww.d)(Ww.c.matchDownloading)
      }
    }
  },
  10795: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => Sw,
      e: () => Cw,
      g: () => Ww
    });
    var sw = xw(17);
    const Kw = 1500,
      ow = 1e3,
      vw = {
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
      Ow = new Set(Object.values(vw).filter((ww => "Error" === ww.type)).map((ww => ww.text)));

    function Ww(ww) {
      return ww instanceof Error && Ow.has(ww.message) ? ww.message : void 0
    }

    function Sw(ww) {
      sw.m.Mb("hideBottomMessage", ww.text)
    }

    function Cw(ww) {
      var dw;
      const xw = null !== (dw = ww.timeoutMs) && void 0 !== dw ? dw : "Error" === ww.type ? Kw : ow;
      sw.m.Mb("showBottomMessage", {
        message: ww.text,
        timeoutLength: xw,
        type: ww.type
      })
    }
  },
  8553: (ww, dw, xw) => {
    function sw(ww) {
      return `#${[0,1,2].map((dw=>Math.round(Math.min(255,Math.max(0,ww[dw]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Kw(ww) {
      return [parseInt(ww.slice(1, 3), 16), parseInt(ww.slice(3, 5), 16), parseInt(ww.slice(5, 7), 16)]
    }
    xw.d(dw, {
      e: () => Kw,
      i: () => sw
    })
  },
  10802: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      f: () => vw,
      i: () => Kw,
      m: () => bw
    });
    const sw = {
      reason: "matchNotKept"
    };

    function Kw(ww) {
      return "object" === typeof ww && null !== ww && ww.reason === sw.reason
    }
    const ow = "replays/m/",
      vw = 7776e6,
      Ow = "A-Za-z0-9_",
      Ww = new RegExp(`^${ow.replace(/\//g,"\\/")}\\d{8}\\/[${Ow}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Sw(ww) {
      return "string" === typeof ww && Ww.test(ww)
    }
    const Cw = /^[0-9A-Za-z_-]{1,24}$/;
    const Hw = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Ww.source})|(${Hw.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function bw(ww) {
      return Sw(ww) || function(ww) {
        return "string" === typeof ww && Hw.test(ww)
      }(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);