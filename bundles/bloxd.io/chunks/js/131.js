export const id = 131;
export const ids = [131];
export const modules = {
  10406: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => gt,
      d: () => xt,
      g: () => Wt,
      i: () => nt,
      m: () => Lt,
      p: () => Dt,
      r: () => dt,
      v: () => Ut,
      x: () => ft,
      y: () => it
    });
    var kt = Bt(155),
      St = Bt(7341);
    const Nt = 4;

    function gt(tt) {
      return Math.min(tt.winners.length, Nt)
    }

    function Lt(tt, rt) {
      var Bt;
      let St = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Nt = new Set(tt.winnerIndices),
        gt = new Set(tt.svpIndices),
        Lt = tt.players.map(((Bt, Lt) => {
          var Yt;
          return {
            ...Bt,
            index: Lt,
            isLocal: null !== rt && Bt.id === rt,
            isViewer: null !== St && St !== rt && Bt.id === St,
            won: Nt.has(Lt),
            isMvp: tt.mvpIndex === Lt,
            isSvp: gt.has(Lt),
            colour: tt.teams && null !== Bt.team && null !== (Yt = (0, kt.bb)(Bt.team)) && void 0 !== Yt ? Yt : null
          }
        })),
        Dt = null !== (Bt = Lt.find((tt => tt.isLocal))) && void 0 !== Bt ? Bt : null,
        dt = tt.teams ? function(tt) {
          const rt = new Map;
          for (const kt of tt) {
            var Bt;
            const tt = null !== (Bt = kt.team) && void 0 !== Bt ? Bt : "";
            let St = rt.get(tt);
            void 0 === St && (St = {
              team: tt,
              colour: kt.colour,
              won: !1,
              rows: []
            }, rt.set(tt, St)), St.won ||= kt.won, St.rows.push(kt)
          }
          return [...rt.values()]
        }(Lt) : [{
          team: "",
          colour: null,
          won: !1,
          rows: Lt
        }];
      return {
        report: tt,
        result: Yt(tt, Dt),
        rows: Lt,
        local: Dt,
        groups: dt,
        winners: Lt.filter((tt => tt.won && !0 !== tt.left)),
        winningGroup: tt.teams ? dt.find((tt => tt.won)) : void 0,
        advanced: Mt(tt, Lt)
      }
    }

    function Yt(tt, rt) {
      switch (tt.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === rt ? "over" : rt.won ? "victory" : "defeat"
      }
    }

    function Dt(tt) {
      return tt.players.some((tt => null !== tt.place))
    }

    function dt(tt) {
      var rt;
      return !0 === tt.left ? tt.index + 1 : null !== (rt = tt.place) && void 0 !== rt ? rt : tt.index + 1
    }
    const xt = {
      ids: [],
      byId: {},
      localId: null
    };

    function nt(tt, rt) {
      var Bt, kt;
      const Nt = null === (Bt = rt[tt.id]) || void 0 === Bt ? void 0 : Bt.cosmetics;
      return Nt ? Object.entries((0, St.n)(Nt)) : null !== (kt = tt.cosmetics) && void 0 !== kt ? kt : []
    }

    function Ut(tt, rt) {
      var Bt;
      const kt = null === (Bt = rt[tt.id]) || void 0 === Bt ? void 0 : Bt.cosmetics;
      return kt || (void 0 !== tt.cosmetics ? Object.fromEntries(tt.cosmetics) : void 0)
    }

    function Mt(tt, rt) {
      return tt.advanced.map((tt => ({
        ...tt,
        columns: tt.columns.filter((tt => rt.some((rt => {
          var Bt;
          return 0 !== (null !== (Bt = rt.stats[tt.key]) && void 0 !== Bt ? Bt : 0)
        }))))
      }))).filter((tt => tt.columns.length > 0))
    }

    function it(tt) {
      var rt;
      const Bt = null === (rt = tt.winningGroup) || void 0 === rt ? void 0 : rt.rows;
      return tt.groups.every((tt => 1 === tt.rows.length)) && 1 === (null === Bt || void 0 === Bt ? void 0 : Bt.length) && !0 !== Bt[0].left ? Bt[0] : void 0
    }
    const Wt = 3e3;

    function ft(tt) {
      return "coop" !== tt.outcome
    }
  },
  10414: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      h: () => Dt
    });
    var kt = Bt(8120);
    const St = "#35436e",
      Nt = 3,
      gt = "#35436e",
      Lt = 4.5;

    function Yt(tt) {
      return dt(tt, St, Nt)
    }

    function Dt(tt) {
      return dt(tt, gt, Lt)
    }

    function dt(tt, rt, Bt) {
      const St = xt((0, kt.c)(rt)),
        Nt = tt => {
          return rt = xt(tt), kt = St, (Math.max(rt, kt) + .05) / (Math.min(rt, kt) + .05) >= Bt;
          var rt, kt
        },
        gt = (0, kt.c)(tt);
      if (Nt(gt)) return tt;
      for (let Lt = 5; Lt < 100; Lt += 5) {
        const tt = (0, kt.c)((0, kt.g)(gt.map((tt => tt + (255 - tt) * Lt / 100))));
        if (Nt(tt)) return (0, kt.g)(tt)
      }
      return "#ffffff"
    }

    function xt(tt) {
      const [rt, Bt, kt] = tt.map((tt => {
        const rt = tt / 255;
        return rt <= .03928 ? rt / 12.92 : ((rt + .055) / 1.055) ** 2.4
      }));
      return .2126 * rt + .7152 * Bt + .0722 * kt
    }
  },
  10505: (tt, rt, Bt) => {
    Bt.d(rt, {
      g: () => Yt,
      c: () => Dt
    });
    var kt = Bt(7762),
      St = Bt(1452),
      Nt = Bt(1902),
      gt = Bt(7174),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        title: rt,
        owner: Bt,
        goBack: Yt,
        children: Dt
      } = tt;
      const {
        t: dt
      } = (0, St.B)();
      return (0, gt.e)(Yt), (0, Lt.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, Lt.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Lt.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${kt})`
            }
          })
        }), (0, Lt.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Lt.jsx)(Nt.e, {
            onClick: Yt,
            children: dt("general:back")
          })
        }), (0, Lt.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Lt.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [rt, null !== Bt && (0, Lt.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Bt
            })]
          }), Dt]
        })]
      })
    }

    function Dt(tt) {
      let {
        children: rt
      } = tt;
      return (0, Lt.jsx)("div", {
        className: "MatchListPageMessage",
        children: rt
      })
    }
  },
  10524: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Ut,
      f: () => it,
      h: () => Mt
    });
    Bt(10388);
    var kt = Bt(69),
      St = Bt(10501),
      Nt = Bt(1452),
      gt = Bt(1781),
      Lt = Bt(1938),
      Yt = Bt(1902),
      Dt = Bt(1815),
      dt = Bt(10480),
      xt = Bt(10477),
      nt = Bt(1338);

    function Ut(tt) {
      let {
        clips: rt,
        saver: Bt,
        goTo: gt,
        openFullList: Yt
      } = tt;
      const {
        t: Dt
      } = (0, Nt.B)(), [dt, xt] = (0, kt.useState)(!1), Ut = Mt(rt);
      if (0 === Ut.length) return null;
      const Wt = Ut.length > St.f && !dt;
      return (0, nt.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, nt.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Dt("matchHistory:savedMatches")
        }), (0, nt.jsx)(it, {
          clips: Wt ? Ut.slice(0, St.f) : Ut,
          saver: Bt,
          goTo: gt
        }), Wt && (0, nt.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Yt ? xt(!0) : Yt()
          },
          ...(0, Lt.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Dt("matchHistory:seeMore")
        })]
      })
    }

    function Mt(tt) {
      const {
        removed: rt
      } = (0, dt.l)();
      return tt.filter((tt => !rt.has(tt.key)))
    }

    function it(tt) {
      let {
        clips: rt,
        saver: Bt,
        goTo: St
      } = tt;
      const {
        t: Ut,
        selectedLanguage: Mt
      } = (0, Nt.B)(), [it, Wt] = (0, kt.useState)(new Set), [ft] = (0, kt.useState)(Date.now), Kt = (0, Nt.m)(Mt.code, "homePage:profileTimeAgo");
      return (0, nt.jsx)("div", {
        className: "MatchHistoryRows",
        children: rt.map((tt => {
          const rt = (0, xt.w)(tt.game);
          return (0, nt.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, nt.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                St((0, xt.E)(tt.key, tt.game))
              },
              ...(0, Lt.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: tt.game
              }),
              children: [(0, nt.jsx)(Dt.b, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, nt.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, nt.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === rt ? tt.game : Ut(rt)
                }), (0, nt.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: Ut("homePage:profileTimeAgo", {
                    time: (0, xt.H)(Kt, tt.at, ft)
                  })
                })]
              }), (0, nt.jsx)("span", {
                className: "VisuallyHidden",
                children: Ut("matchHistory:watch")
              })]
            }), null !== Bt && (0, nt.jsx)(Yt.R, {
              className: "SavedMatchRowRemove",
              ariaLabel: Ut("matchHistory:removeSaved"),
              title: Ut("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: it.has(tt.clipId),
              onClick: () => {
                !async function(tt, rt) {
                  const {
                    clipId: Bt
                  } = rt;
                  if (!0 !== await gt.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  Wt((tt => new Set([...tt, Bt])));
                  const kt = await tt.remove(Bt);
                  Wt((tt => {
                    const rt = new Set(tt);
                    return rt.delete(Bt), rt
                  })), kt ? (0, dt.e)(rt.key) : gt.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Bt, tt)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: tt.game
              },
              children: (0, nt.jsx)(Dt.b, {
                name: "trash-can"
              })
            })]
          }, tt.clipId)
        }))
      })
    }
  },
  10517: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Qt
    });
    Bt(10388);
    var kt = Bt(69),
      St = Bt(1989),
      Nt = Bt(10480),
      gt = Bt(2571),
      Lt = Bt(1316),
      Yt = Bt(1452),
      Dt = Bt(1815),
      dt = Bt(1912),
      xt = Bt(1977),
      nt = Bt(1902),
      Ut = Bt(1366),
      Mt = Bt(5086),
      it = Bt(10505),
      Wt = Bt(7783),
      ft = Bt(10510),
      Kt = Bt(10477),
      Zt = Bt(10524),
      Xt = Bt(1338);

    function Qt() {
      var tt;
      const {
        t: rt
      } = (0, Yt.B)(), Bt = (0, xt.useNavigatePreserveSearch)(), Qt = (0, St.q)(), {
        urlId: wt = ""
      } = (0, St.x)(), {
        userContext: ht,
        isUserContextUpdating: Ot
      } = (0, Ut.e)(), [jt, Pt] = (0, kt.useState)({
        status: "loading"
      }), [ct, bt] = (0, kt.useState)(0), mt = (0, Nt.l)().version, yt = (0, kt.useRef)(null);
      (0, kt.useEffect)((() => {
        gt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Lt.g.close({
          gameState: "landingPage"
        })
      }), [Qt.key]), (0, kt.useEffect)((() => {
        if (Ot) return void(yt.current = null);
        let tt = !1;
        const rt = yt.current,
          Bt = null !== rt && rt.urlId === wt && rt.userContext === ht && rt.attempt === ct;
        return yt.current = {
          urlId: wt,
          userContext: ht,
          attempt: ct
        }, Pt((tt => Bt && "loaded" === tt.status ? tt : {
          status: "loading"
        })), mt > 0 && Mt.b.invalidate({
          urlId: wt
        }), Mt.b.get(ht, {
          urlId: wt
        }).then((rt => {
          tt || Pt({
            status: "loaded",
            profile: rt
          })
        }), (rt => {
          console.warn("Failed to load the profile of a Saved matches page", rt), tt || Pt((tt => Bt && "loaded" === tt.status ? tt : {
            status: "failed"
          }))
        })), () => {
          tt = !0
        }
      }), [wt, ht, Ot, ct, mt]);
      const Ft = "loaded" !== jt.status || Ot ? null : jt.profile,
        pt = null !== (tt = null === Ft || void 0 === Ft ? void 0 : Ft.player.name) && void 0 !== tt ? tt : null,
        st = null !== pt && ht.getPlayerName().toLowerCase() === pt.toLowerCase(),
        Ct = null === Ft ? null : (0, Kt.O)(Ft),
        Vt = (0, Zt.h)(null !== Ct && void 0 !== Ct ? Ct : []),
        Tt = (0, Wt.k)(Qt.pathname);
      return (0, Xt.jsxs)(it.g, {
        title: rt("matchHistory:savedMatches"),
        owner: null === pt || st ? null : pt,
        goBack: () => {
          const tt = (0, xt.getPreviousLocation)();
          Ot ? (0, xt.navigateToHomePage)() : null === tt || tt.startsWith("/play") ? Bt(Tt) : Bt(-1)
        },
        children: ["failed" === jt.status && (0, Xt.jsxs)(it.c, {
          children: [(0, Xt.jsx)(Dt.b, {
            name: "face-dizzy"
          }), (0, Xt.jsx)("div", {
            children: rt("matchHistory:loadFailed")
          }), (0, Xt.jsx)(nt.g, {
            onClick: () => {
              bt(ct + 1)
            },
            children: rt("general:tryAgain")
          })]
        }), "failed" !== jt.status && null === Ft && (0, Xt.jsx)(it.c, {
          children: (0, Xt.jsx)(dt.c, {})
        }), null !== Ft && !0 === Ft.savedMatchesHidden && (0, Xt.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: rt("matchHistory:hidden", {
            name: Ft.player.name
          })
        }), null !== Ft && !0 !== Ft.savedMatchesHidden && 0 === Vt.length && (0, Xt.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: rt("matchHistory:savedEmpty")
        }), Vt.length > 0 && (0, Xt.jsx)(Zt.f, {
          clips: Vt,
          saver: st ? ft.g : null,
          goTo: Bt
        }, `${wt}:${String(st)}`)]
      })
    }
  },
  10426: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      f: () => Mt,
      j: () => Ut,
      l: () => xt,
      o: () => nt
    });
    var kt = Bt(10437),
      St = Bt(459),
      Nt = Bt(1960),
      gt = Bt(122),
      Lt = Bt(1375),
      Yt = Bt(10429);
    const Dt = "~potg",
      dt = "~start";

    function xt(tt, rt) {
      const {
        from: Bt,
        followEntityId: St
      } = rt, Nt = null !== St && kt.b.test(St) ? `~${St}` : "";
      return "start" === Bt ? "" === Nt ? tt : `${tt}${dt}${Nt}` : `${tt}${Dt}${Nt}`
    }

    function nt() {
      const tt = gt.currentUrl.getSearchParam(gt.MATCH_REPLAY_PARAM);
      return null === tt ? null : (gt.currentUrl.removeSearchParam(gt.MATCH_REPLAY_PARAM), function(tt) {
        const rt = tt.includes(dt),
          Bt = rt ? dt : Dt,
          St = tt.indexOf(Bt),
          Nt = St < 0 ? tt : tt.slice(0, St);
        if (!(0, kt.g)(Nt)) return null;
        if (St < 0) return {
          key: Nt,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const gt = tt.slice(St + Bt.length);
        return "" === gt || gt.startsWith("~") ? {
          key: Nt,
          start: {
            from: rt ? "start" : "playOfTheGame",
            followEntityId: kt.b.test(gt.slice(1)) ? gt.slice(1) : null
          }
        } : null
      }(tt))
    }

    function Ut() {
      return gt.currentUrl.getSearchParam(gt.MATCH_REPLAY_PARAM)
    }

    function Mt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ut();
      if (null === rt) return tt;
      const Bt = new URL(tt, window.location.origin);
      return Bt.searchParams.set(gt.MATCH_REPLAY_PARAM, rt), Bt.pathname + Bt.search + Bt.hash
    }
    async function it(tt) {
      (0, Yt.h)(Yt.c.matchDownloading);
      try {
        return {
          bytes: await Nt.e.getMatchReplay(await Lt.userContextManager.getCurrentUserContext(), tt),
          source: {
            fileName: tt.slice(tt.lastIndexOf("/") + 1),
            matchKey: tt
          }
        }
      } catch (rt) {
        const tt = rt instanceof St.c && 435 === rt.httpCode && (0, kt.f)(rt.responseBody) ? Yt.c.matchNotKept : Yt.c.matchDownloadFailed;
        throw new Error(tt.text, {
          cause: rt
        })
      } finally {
        (0, Yt.f)(Yt.c.matchDownloading)
      }
    }
  },
  10429: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => Dt,
      h: () => dt,
      i: () => Yt
    });
    var kt = Bt(19);
    const St = 1500,
      Nt = 1e3,
      gt = {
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
      Lt = new Set(Object.values(gt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));

    function Yt(tt) {
      return tt instanceof Error && Lt.has(tt.message) ? tt.message : void 0
    }

    function Dt(tt) {
      kt.g.Fx("hideBottomMessage", tt.text)
    }

    function dt(tt) {
      var rt;
      const Bt = null !== (rt = tt.timeoutMs) && void 0 !== rt ? rt : "Error" === tt.type ? St : Nt;
      kt.g.Fx("showBottomMessage", {
        message: tt.text,
        timeoutLength: Bt,
        type: tt.type
      })
    }
  },
  8120: (tt, rt, Bt) => {
    function kt(tt) {
      return `#${[0,1,2].map((rt=>Math.round(Math.min(255,Math.max(0,tt[rt]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function St(tt) {
      return [parseInt(tt.slice(1, 3), 16), parseInt(tt.slice(3, 5), 16), parseInt(tt.slice(5, 7), 16)]
    }
    Bt.d(rt, {
      c: () => St,
      g: () => kt
    })
  },
  10437: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      e: () => gt,
      f: () => St,
      g: () => nt
    });
    const kt = {
      reason: "matchNotKept"
    };

    function St(tt) {
      return "object" === typeof tt && null !== tt && tt.reason === kt.reason
    }
    const Nt = "replays/m/",
      gt = 7776e6,
      Lt = "A-Za-z0-9_",
      Yt = new RegExp(`^${Nt.replace(/\//g,"\\/")}\\d{8}\\/[${Lt}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Dt(tt) {
      return "string" === typeof tt && Yt.test(tt)
    }
    const dt = /^[0-9A-Za-z_-]{1,24}$/;
    const xt = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Yt.source})|(${xt.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function nt(tt) {
      return Dt(tt) || function(tt) {
        return "string" === typeof tt && xt.test(tt)
      }(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);