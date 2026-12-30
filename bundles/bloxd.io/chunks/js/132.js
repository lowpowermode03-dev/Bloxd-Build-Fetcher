export const id = 132;
export const ids = [132];
export const modules = {
  10854: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm,
      e: () => lm,
      h: () => bm,
      j: () => Bm,
      n: () => Lm,
      p: () => Fm,
      r: () => am,
      u: () => Im,
      v: () => Rm,
      y: () => Dm
    });
    var dm = Um(151),
      xm = Um(7828);
    const Am = 4;

    function Dm(mm) {
      return Math.min(mm.winners.length, Am)
    }

    function Bm(mm, Hm) {
      var Um;
      let xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Am = new Set(mm.winnerIndices),
        Dm = new Set(mm.svpIndices),
        Bm = mm.players.map(((Um, Bm) => {
          var Pm;
          return {
            ...Um,
            index: Bm,
            isLocal: null !== Hm && Um.id === Hm,
            isViewer: null !== xm && xm !== Hm && Um.id === xm,
            won: Am.has(Bm),
            isMvp: mm.mvpIndex === Bm,
            isSvp: Dm.has(Bm),
            colour: mm.teams && null !== Um.team && null !== (Pm = (0, dm.$)(Um.team)) && void 0 !== Pm ? Pm : null
          }
        })),
        Lm = null !== (Um = Bm.find((mm => mm.isLocal))) && void 0 !== Um ? Um : null,
        Fm = mm.teams ? function(mm) {
          const Hm = new Map;
          for (const dm of mm) {
            var Um;
            const mm = null !== (Um = dm.team) && void 0 !== Um ? Um : "";
            let xm = Hm.get(mm);
            void 0 === xm && (xm = {
              team: mm,
              colour: dm.colour,
              won: !1,
              rows: []
            }, Hm.set(mm, xm)), xm.won ||= dm.won, xm.rows.push(dm)
          }
          return [...Hm.values()]
        }(Bm) : [{
          team: "",
          colour: null,
          won: !1,
          rows: Bm
        }];
      return {
        report: mm,
        result: Pm(mm, Lm),
        rows: Bm,
        local: Lm,
        groups: Fm,
        winners: Bm.filter((mm => mm.won && !0 !== mm.left)),
        winningGroup: mm.teams ? Fm.find((mm => mm.won)) : void 0,
        advanced: km(mm, Bm)
      }
    }

    function Pm(mm, Hm) {
      switch (mm.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === Hm ? "over" : Hm.won ? "victory" : "defeat"
      }
    }

    function Lm(mm) {
      return mm.players.some((mm => null !== mm.place))
    }

    function Fm(mm) {
      var Hm;
      return !0 === mm.left ? mm.index + 1 : null !== (Hm = mm.place) && void 0 !== Hm ? Hm : mm.index + 1
    }
    const hm = {
      ids: [],
      byId: {},
      localId: null
    };

    function bm(mm, Hm) {
      var Um, dm;
      const Am = null === (Um = Hm[mm.id]) || void 0 === Um ? void 0 : Um.cosmetics;
      return Am ? Object.entries((0, xm.j)(Am)) : null !== (dm = mm.cosmetics) && void 0 !== dm ? dm : []
    }

    function am(mm, Hm) {
      var Um;
      const dm = null === (Um = Hm[mm.id]) || void 0 === Um ? void 0 : Um.cosmetics;
      return dm || (void 0 !== mm.cosmetics ? Object.fromEntries(mm.cosmetics) : void 0)
    }

    function km(mm, Hm) {
      return mm.advanced.map((mm => ({
        ...mm,
        columns: mm.columns.filter((mm => Hm.some((Hm => {
          var Um;
          return 0 !== (null !== (Um = Hm.stats[mm.key]) && void 0 !== Um ? Um : 0)
        }))))
      }))).filter((mm => mm.columns.length > 0))
    }

    function Rm(mm) {
      var Hm;
      const Um = null === (Hm = mm.winningGroup) || void 0 === Hm ? void 0 : Hm.rows;
      return mm.groups.every((mm => 1 === mm.rows.length)) && 1 === (null === Um || void 0 === Um ? void 0 : Um.length) && !0 !== Um[0].left ? Um[0] : void 0
    }
    const lm = 3e3;

    function Im(mm) {
      return "coop" !== mm.outcome
    }
  },
  10866: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      e: () => Lm
    });
    var dm = Um(8607);
    const xm = "#35436e",
      Am = 3,
      Dm = "#35436e",
      Bm = 4.5;

    function Pm(mm) {
      return Fm(mm, xm, Am)
    }

    function Lm(mm) {
      return Fm(mm, Dm, Bm)
    }

    function Fm(mm, Hm, Um) {
      const xm = hm((0, dm.d)(Hm)),
        Am = mm => {
          return Hm = hm(mm), dm = xm, (Math.max(Hm, dm) + .05) / (Math.min(Hm, dm) + .05) >= Um;
          var Hm, dm
        },
        Dm = (0, dm.d)(mm);
      if (Am(Dm)) return mm;
      for (let Bm = 5; Bm < 100; Bm += 5) {
        const mm = (0, dm.d)((0, dm.h)(Dm.map((mm => mm + (255 - mm) * Bm / 100))));
        if (Am(mm)) return (0, dm.h)(mm)
      }
      return "#ffffff"
    }

    function hm(mm) {
      const [Hm, Um, dm] = mm.map((mm => {
        const Hm = mm / 255;
        return Hm <= .03928 ? Hm / 12.92 : ((Hm + .055) / 1.055) ** 2.4
      }));
      return .2126 * Hm + .7152 * Um + .0722 * dm
    }
  },
  10970: (mm, Hm, Um) => {
    Um.d(Hm, {
      h: () => hm,
      d: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(7897),
      Dm = Um(7903),
      Bm = Um(1471),
      Pm = Um(1946),
      Lm = Um(7679),
      Fm = Um(1361);

    function hm(mm) {
      let {
        title: Hm,
        owner: Um,
        goBack: dm,
        children: hm
      } = mm;
      const {
        t: bm
      } = (0, Bm.I)();
      return (0, Lm.c)(dm), (0, Fm.jsxs)("div", {
        className: xm()("MatchListPage", (0, Am.k)()),
        children: [(0, Fm.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Fm.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Dm})`
            }
          })
        }), (0, Fm.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Fm.jsx)(Pm.b, {
            onClick: dm,
            children: bm("general:back")
          })
        }), (0, Fm.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Fm.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [Hm, null !== Um && (0, Fm.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Um
            })]
          }), hm]
        })]
      })
    }

    function bm(mm) {
      let {
        children: Hm
      } = mm;
      return (0, Fm.jsx)("div", {
        className: "MatchListPageMessage",
        children: Hm
      })
    }
  },
  10981: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => am,
      c: () => Rm,
      d: () => km
    });
    Um(10838);
    var dm = Um(50),
      xm = Um(10961),
      Am = Um(1471),
      Dm = Um(1814),
      Bm = Um(1972),
      Pm = Um(1946),
      Lm = Um(1844),
      Fm = Um(10938),
      hm = Um(10934),
      bm = Um(1361);

    function am(mm) {
      let {
        clips: Hm,
        saver: Um,
        goTo: Dm,
        openFullList: Pm
      } = mm;
      const {
        t: Lm
      } = (0, Am.I)(), [Fm, hm] = (0, dm.useState)(!1), am = km(Hm);
      if (0 === am.length) return null;
      const lm = am.length > xm.f && !Fm;
      return (0, bm.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, bm.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Lm("matchHistory:savedMatches")
        }), (0, bm.jsx)(Rm, {
          clips: lm ? am.slice(0, xm.f) : am,
          saver: Um,
          goTo: Dm
        }), lm && (0, bm.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Pm ? hm(!0) : Pm()
          },
          ...(0, Bm.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Lm("matchHistory:seeMore")
        })]
      })
    }

    function km(mm) {
      const {
        removed: Hm
      } = (0, Fm.p)();
      return mm.filter((mm => !Hm.has(mm.key)))
    }

    function Rm(mm) {
      let {
        clips: Hm,
        saver: Um,
        goTo: xm
      } = mm;
      const {
        t: am,
        selectedLanguage: km
      } = (0, Am.I)(), [Rm, lm] = (0, dm.useState)(new Set), [Im] = (0, dm.useState)(Date.now), Nm = (0, Am.s)(km.code, "homePage:profileTimeAgo");
      return (0, bm.jsx)("div", {
        className: "MatchHistoryRows",
        children: Hm.map((mm => {
          const Hm = (0, hm.s)(mm.game);
          return (0, bm.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, bm.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                xm((0, hm.z)(mm.key, mm.game))
              },
              ...(0, Bm.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: mm.game
              }),
              children: [(0, bm.jsx)(Lm.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, bm.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, bm.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === Hm ? mm.game : am(Hm)
                }), (0, bm.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: am("homePage:profileTimeAgo", {
                    time: (0, hm.A)(Nm, mm.at, Im)
                  })
                })]
              }), (0, bm.jsx)("span", {
                className: "VisuallyHidden",
                children: am("matchHistory:watch")
              })]
            }), null !== Um && (0, bm.jsx)(Pm.N, {
              className: "SavedMatchRowRemove",
              ariaLabel: am("matchHistory:removeSaved"),
              title: am("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Rm.has(mm.clipId),
              onClick: () => {
                !async function(mm, Hm) {
                  const {
                    clipId: Um
                  } = Hm;
                  if (!0 !== await Dm.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  lm((mm => new Set([...mm, Um])));
                  const dm = await mm.remove(Um);
                  lm((mm => {
                    const Hm = new Set(mm);
                    return Hm.delete(Um), Hm
                  })), dm ? (0, Fm.h)(Hm.key) : Dm.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Um, mm)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: mm.game
              },
              children: (0, bm.jsx)(Lm.d, {
                name: "trash-can"
              })
            })]
          }, mm.clipId)
        }))
      })
    }
  },
  10974: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => Km
    });
    Um(10838);
    var dm = Um(50),
      xm = Um(2008),
      Am = Um(10938),
      Dm = Um(2704),
      Bm = Um(1321),
      Pm = Um(1471),
      Lm = Um(1844),
      Fm = Um(1957),
      hm = Um(1997),
      bm = Um(1946),
      am = Um(7958),
      km = Um(1376),
      Rm = Um(3815),
      lm = Um(10970),
      Im = Um(7953),
      Nm = Um(10972),
      sm = Um(10934),
      pm = Um(10981),
      Mm = Um(1361);

    function Km() {
      var mm;
      const {
        t: Hm
      } = (0, Pm.I)(), Um = (0, hm.useNavigatePreserveSearch)(), Km = (0, xm.q)(), {
        urlId: Qm = ""
      } = (0, xm.A)(), {
        userContext: qm,
        isUserContextUpdating: cm
      } = (0, km.e)(), [Xm, tm] = (0, dm.useState)({
        status: "loading"
      }), [jm, Zm] = (0, dm.useState)(0), Cm = (0, Am.p)().version, nm = (0, dm.useRef)(null);
      (0, dm.useEffect)((() => {
        Dm.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Bm.d.close({
          gameState: "landingPage"
        })
      }), [Km.key]), (0, dm.useEffect)((() => {
        if (cm) return void(nm.current = null);
        let mm = !1;
        const Hm = nm.current,
          Um = null !== Hm && Hm.urlId === Qm && Hm.userContext === qm && Hm.attempt === jm;
        return nm.current = {
          urlId: Qm,
          userContext: qm,
          attempt: jm
        }, tm((mm => Um && "loaded" === mm.status ? mm : {
          status: "loading"
        })), Cm > 0 && Rm.e.invalidate({
          urlId: Qm
        }), Rm.e.get(qm, {
          urlId: Qm
        }).then((Hm => {
          mm || tm({
            status: "loaded",
            profile: Hm
          })
        }), (Hm => {
          console.warn("Failed to load the profile of a Saved matches page", Hm), mm || tm((mm => Um && "loaded" === mm.status ? mm : {
            status: "failed"
          }))
        })), () => {
          mm = !0
        }
      }), [Qm, qm, cm, jm, Cm]);
      const om = "loaded" !== Xm.status || cm ? null : Xm.profile,
        zm = null !== (mm = null === om || void 0 === om ? void 0 : om.player.name) && void 0 !== mm ? mm : null,
        Jm = null !== zm && qm.getPlayerName().toLowerCase() === zm.toLowerCase(),
        {
          clips: um,
          saver: Tm,
          sample: em
        } = (0, Nm.g)(Jm, null === om ? null : (0, sm.K)(om)),
        Sm = (0, pm.d)(null !== um && void 0 !== um ? um : []),
        rm = (0, Im.j)(Km.pathname),
        gm = (0, am.m)(rm);
      return (0, Mm.jsxs)(lm.h, {
        title: Hm("matchHistory:savedMatches"),
        owner: null === zm || Jm ? null : zm,
        goBack: gm,
        children: ["failed" === Xm.status && (0, Mm.jsxs)(lm.d, {
          children: [(0, Mm.jsx)(Lm.d, {
            name: "face-dizzy"
          }), (0, Mm.jsx)("div", {
            children: Hm("matchHistory:loadFailed")
          }), (0, Mm.jsx)(bm.d, {
            onClick: () => {
              Zm(jm + 1)
            },
            children: Hm("general:tryAgain")
          })]
        }), "failed" !== Xm.status && null === om && (0, Mm.jsx)(lm.d, {
          children: (0, Mm.jsx)(Fm.e, {})
        }), null !== om && !em && !0 === om.savedMatchesHidden && (0, Mm.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Hm("matchHistory:hidden", {
            name: om.player.name
          })
        }), null !== om && (em ? null !== um : !0 !== om.savedMatchesHidden) && 0 === Sm.length && (0, Mm.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Hm("matchHistory:savedEmpty")
        }), Sm.length > 0 && (0, Mm.jsx)(pm.c, {
          clips: Sm,
          saver: Tm,
          goTo: Um
        }, `${Qm}:${String(Jm)}:${String(em)}`)]
      })
    }
  },
  10877: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      e: () => km,
      i: () => am,
      m: () => hm,
      q: () => bm
    });
    var dm = Um(10888),
      xm = Um(454),
      Am = Um(1988),
      Dm = Um(106),
      Bm = Um(1385),
      Pm = Um(10885);
    const Lm = "~potg",
      Fm = "~start";

    function hm(mm, Hm) {
      const {
        from: Um,
        followEntityId: xm
      } = Hm, Am = null !== xm && dm.d.test(xm) ? `~${xm}` : "";
      return "start" === Um ? "" === Am ? mm : `${mm}${Fm}${Am}` : `${mm}${Lm}${Am}`
    }

    function bm() {
      const mm = Dm.currentUrl.getSearchParam(Dm.MATCH_REPLAY_PARAM);
      return null === mm ? null : (Dm.currentUrl.removeSearchParam(Dm.MATCH_REPLAY_PARAM), function(mm) {
        const Hm = mm.includes(Fm),
          Um = Hm ? Fm : Lm,
          xm = mm.indexOf(Um),
          Am = xm < 0 ? mm : mm.slice(0, xm);
        if (!(0, dm.m)(Am)) return null;
        if (xm < 0) return {
          key: Am,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const Dm = mm.slice(xm + Um.length);
        return "" === Dm || Dm.startsWith("~") ? {
          key: Am,
          start: {
            from: Hm ? "start" : "playOfTheGame",
            followEntityId: dm.d.test(Dm.slice(1)) ? Dm.slice(1) : null
          }
        } : null
      }(mm))
    }

    function am() {
      return Dm.currentUrl.getSearchParam(Dm.MATCH_REPLAY_PARAM)
    }

    function km(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am();
      if (null === Hm) return mm;
      const Um = new URL(mm, window.location.origin);
      return Um.searchParams.set(Dm.MATCH_REPLAY_PARAM, Hm), Um.pathname + Um.search + Um.hash
    }
    async function Rm(mm) {
      (0, Pm.j)(Pm.c.matchDownloading);
      try {
        return {
          bytes: await Am.d.getMatchReplay(await Bm.userContextManager.getCurrentUserContext(), mm),
          source: {
            fileName: mm.slice(mm.lastIndexOf("/") + 1),
            matchKey: mm
          }
        }
      } catch (Hm) {
        const mm = Hm instanceof xm.b && 435 === Hm.httpCode && (0, dm.i)(Hm.responseBody) ? Pm.c.matchNotKept : Pm.c.matchDownloadFailed;
        throw new Error(mm.text, {
          cause: Hm
        })
      } finally {
        (0, Pm.g)(Pm.c.matchDownloading)
      }
    }
  },
  10885: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      g: () => Lm,
      j: () => Fm,
      l: () => Pm
    });
    var dm = Um(17);
    const xm = 1500,
      Am = 1e3,
      Dm = {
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
      Bm = new Set(Object.values(Dm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Pm(mm) {
      return mm instanceof Error && Bm.has(mm.message) ? mm.message : void 0
    }

    function Lm(mm) {
      dm.l.Oh("hideBottomMessage", mm.text)
    }

    function Fm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.timeoutMs) && void 0 !== Hm ? Hm : "Error" === mm.type ? xm : Am;
      dm.l.Oh("showBottomMessage", {
        message: mm.text,
        timeoutLength: Um,
        type: mm.type
      })
    }
  },
  8607: (mm, Hm, Um) => {
    function dm(mm) {
      return `#${[0,1,2].map((Hm=>Math.round(Math.min(255,Math.max(0,mm[Hm]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function xm(mm) {
      return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
    }
    Um.d(Hm, {
      d: () => xm,
      h: () => dm
    })
  },
  10888: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      h: () => Dm,
      i: () => xm,
      m: () => bm
    });
    const dm = {
      reason: "matchNotKept"
    };

    function xm(mm) {
      return "object" === typeof mm && null !== mm && mm.reason === dm.reason
    }
    const Am = "replays/m/",
      Dm = 7776e6,
      Bm = "A-Za-z0-9_",
      Pm = new RegExp(`^${Am.replace(/\//g,"\\/")}\\d{8}\\/[${Bm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Lm(mm) {
      return "string" === typeof mm && Pm.test(mm)
    }
    const Fm = /^[0-9A-Za-z_-]{1,24}$/;
    const hm = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Pm.source})|(${hm.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function bm(mm) {
      return Lm(mm) || function(mm) {
        return "string" === typeof mm && hm.test(mm)
      }(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);