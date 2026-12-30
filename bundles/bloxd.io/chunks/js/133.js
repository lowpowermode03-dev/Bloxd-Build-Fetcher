export const id = 133;
export const ids = [133];
export const modules = {
  10845: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      e: () => Dm,
      i: () => em,
      k: () => gm,
      l: () => cm,
      n: () => Km,
      r: () => Fm,
      s: () => um,
      v: () => Vm,
      w: () => nm
    });
    var am = Qm(135),
      Xm = Qm(7844);
    const Om = 4;

    function nm(mm) {
      return Math.min(mm.winners.length, Om)
    }

    function gm(mm, xm) {
      var Qm;
      let Xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Om = new Set(mm.winnerIndices),
        nm = new Set(mm.svpIndices),
        gm = mm.players.map(((Qm, gm) => {
          var Ym;
          return {
            ...Qm,
            index: gm,
            isLocal: null !== xm && Qm.id === xm,
            isViewer: null !== Xm && Xm !== xm && Qm.id === Xm,
            won: Om.has(gm),
            isMvp: mm.mvpIndex === gm,
            isSvp: nm.has(gm),
            colour: mm.teams && null !== Qm.team && null !== (Ym = (0, am.Z)(Qm.team)) && void 0 !== Ym ? Ym : null
          }
        })),
        cm = null !== (Qm = gm.find((mm => mm.isLocal))) && void 0 !== Qm ? Qm : null,
        Km = mm.teams ? function(mm) {
          const xm = new Map;
          for (const am of mm) {
            var Qm;
            const mm = null !== (Qm = am.team) && void 0 !== Qm ? Qm : "";
            let Xm = xm.get(mm);
            void 0 === Xm && (Xm = {
              team: mm,
              colour: am.colour,
              won: !1,
              rows: []
            }, xm.set(mm, Xm)), Xm.won ||= am.won, Xm.rows.push(am)
          }
          return [...xm.values()]
        }(gm) : [{
          team: "",
          colour: null,
          won: !1,
          rows: gm
        }];
      return {
        report: mm,
        result: Ym(mm, cm),
        rows: gm,
        local: cm,
        groups: Km,
        winners: gm.filter((mm => mm.won && !0 !== mm.left)),
        winningGroup: mm.teams ? Km.find((mm => mm.won)) : void 0,
        advanced: bm(mm, gm)
      }
    }

    function Ym(mm, xm) {
      switch (mm.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === xm ? "over" : xm.won ? "victory" : "defeat"
      }
    }

    function cm(mm) {
      return mm.players.some((mm => null !== mm.place))
    }

    function Km(mm) {
      var xm;
      return !0 === mm.left ? mm.index + 1 : null !== (xm = mm.place) && void 0 !== xm ? xm : mm.index + 1
    }
    const ym = {
      ids: [],
      byId: {},
      localId: null
    };

    function em(mm, xm) {
      var Qm, am;
      const Om = null === (Qm = xm[mm.id]) || void 0 === Qm ? void 0 : Qm.cosmetics;
      return Om ? Object.entries((0, Xm.m)(Om)) : null !== (am = mm.cosmetics) && void 0 !== am ? am : []
    }

    function Fm(mm, xm) {
      var Qm;
      const am = null === (Qm = xm[mm.id]) || void 0 === Qm ? void 0 : Qm.cosmetics;
      return am || (void 0 !== mm.cosmetics ? Object.fromEntries(mm.cosmetics) : void 0)
    }

    function bm(mm, xm) {
      return mm.advanced.map((mm => ({
        ...mm,
        columns: mm.columns.filter((mm => xm.some((xm => {
          var Qm;
          return 0 !== (null !== (Qm = xm.stats[mm.key]) && void 0 !== Qm ? Qm : 0)
        }))))
      }))).filter((mm => mm.columns.length > 0))
    }

    function Vm(mm) {
      var xm;
      const Qm = null === (xm = mm.winningGroup) || void 0 === xm ? void 0 : xm.rows;
      return mm.groups.every((mm => 1 === mm.rows.length)) && 1 === (null === Qm || void 0 === Qm ? void 0 : Qm.length) && !0 !== Qm[0].left ? Qm[0] : void 0
    }
    const Dm = 3e3;

    function um(mm) {
      return "coop" !== mm.outcome
    }
  },
  10850: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      g: () => cm
    });
    var am = Qm(8563);
    const Xm = "#35436e",
      Om = 3,
      nm = "#35436e",
      gm = 4.5;

    function Ym(mm) {
      return Km(mm, Xm, Om)
    }

    function cm(mm) {
      return Km(mm, nm, gm)
    }

    function Km(mm, xm, Qm) {
      const Xm = ym((0, am.e)(xm)),
        Om = mm => {
          return xm = ym(mm), am = Xm, (Math.max(xm, am) + .05) / (Math.min(xm, am) + .05) >= Qm;
          var xm, am
        },
        nm = (0, am.e)(mm);
      if (Om(nm)) return mm;
      for (let gm = 5; gm < 100; gm += 5) {
        const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
        if (Om(mm)) return (0, am.g)(mm)
      }
      return "#ffffff"
    }

    function ym(mm) {
      const [xm, Qm, am] = mm.map((mm => {
        const xm = mm / 255;
        return xm <= .03928 ? xm / 12.92 : ((xm + .055) / 1.055) ** 2.4
      }));
      return .2126 * xm + .7152 * Qm + .0722 * am
    }
  },
  10945: (mm, xm, Qm) => {
    Qm.d(xm, {
      h: () => ym,
      e: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(7907),
      nm = Qm(7912),
      gm = Qm(1469),
      Ym = Qm(1934),
      cm = Qm(7705),
      Km = Qm(1375);

    function ym(mm) {
      let {
        title: xm,
        owner: Qm,
        goBack: am,
        children: ym
      } = mm;
      const {
        t: em
      } = (0, gm.A)();
      return (0, cm.c)(am), (0, Km.jsxs)("div", {
        className: Xm()("MatchListPage", (0, Om.o)()),
        children: [(0, Km.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Km.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${nm})`
            }
          })
        }), (0, Km.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Km.jsx)(Ym.e, {
            padBack: !0,
            onClick: am,
            children: em("general:back")
          })
        }), (0, Km.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Km.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [xm, null !== Qm && (0, Km.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Qm
            })]
          }), ym]
        })]
      })
    }

    function em(mm) {
      let {
        children: xm
      } = mm;
      return (0, Km.jsx)("div", {
        className: "MatchListPageMessage",
        children: xm
      })
    }
  },
  10961: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Fm,
      g: () => Vm,
      j: () => bm
    });
    Qm(10823);
    var am = Qm(54),
      Xm = Qm(10940),
      Om = Qm(1469),
      nm = Qm(1805),
      gm = Qm(1969),
      Ym = Qm(1934),
      cm = Qm(1835),
      Km = Qm(10926),
      ym = Qm(10923),
      em = Qm(1375);

    function Fm(mm) {
      let {
        clips: xm,
        saver: Qm,
        goTo: nm,
        openFullList: Ym
      } = mm;
      const {
        t: cm
      } = (0, Om.A)(), [Km, ym] = (0, am.useState)(!1), Fm = bm(xm);
      if (0 === Fm.length) return null;
      const Dm = Fm.length > Xm.d && !Km;
      return (0, em.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, em.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: cm("matchHistory:savedMatches")
        }), (0, em.jsx)(Vm, {
          clips: Dm ? Fm.slice(0, Xm.d) : Fm,
          saver: Qm,
          goTo: nm
        }), Dm && (0, em.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Ym ? ym(!0) : Ym()
          },
          ...(0, gm.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: cm("matchHistory:seeMore")
        })]
      })
    }

    function bm(mm) {
      const {
        removed: xm
      } = (0, Km.o)();
      return mm.filter((mm => !xm.has(mm.key)))
    }

    function Vm(mm) {
      let {
        clips: xm,
        saver: Qm,
        goTo: Xm
      } = mm;
      const {
        t: Fm,
        selectedLanguage: bm
      } = (0, Om.A)(), [Vm, Dm] = (0, am.useState)(new Set), [um] = (0, am.useState)(Date.now), Pm = (0, Om.n)(bm.code, "homePage:profileTimeAgo");
      return (0, em.jsx)("div", {
        className: "MatchHistoryRows",
        children: xm.map((mm => {
          const xm = (0, ym.u)(mm.game);
          return (0, em.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, em.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                Xm((0, ym.E)(mm.key, mm.game))
              },
              ...(0, gm.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: mm.game
              }),
              children: [(0, em.jsx)(cm.d, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, em.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, em.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === xm ? mm.game : Fm(xm)
                }), (0, em.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: Fm("homePage:profileTimeAgo", {
                    time: (0, ym.H)(Pm, mm.at, um)
                  })
                })]
              }), (0, em.jsx)("span", {
                className: "VisuallyHidden",
                children: Fm("matchHistory:watch")
              })]
            }), null !== Qm && (0, em.jsx)(Ym.T, {
              className: "SavedMatchRowRemove",
              ariaLabel: Fm("matchHistory:removeSaved"),
              title: Fm("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Vm.has(mm.clipId),
              onClick: () => {
                !async function(mm, xm) {
                  const {
                    clipId: Qm
                  } = xm;
                  if (!0 !== await nm.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  Dm((mm => new Set([...mm, Qm])));
                  const am = await mm.remove(Qm);
                  Dm((mm => {
                    const xm = new Set(mm);
                    return xm.delete(Qm), xm
                  })), am ? (0, Km.h)(xm.key) : nm.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Qm, mm)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: mm.game
              },
              children: (0, em.jsx)(cm.d, {
                name: "trash-can"
              })
            })]
          }, mm.clipId)
        }))
      })
    }
  },
  10956: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Zm
    });
    Qm(10823);
    var am = Qm(54),
      Xm = Qm(2014),
      Om = Qm(10926),
      nm = Qm(2695),
      gm = Qm(1351),
      Ym = Qm(1469),
      cm = Qm(1835),
      Km = Qm(1949),
      ym = Qm(2007),
      em = Qm(1934),
      Fm = Qm(7978),
      bm = Qm(1394),
      Vm = Qm(3834),
      Dm = Qm(10945),
      um = Qm(7975),
      Pm = Qm(10953),
      tm = Qm(10923),
      Jm = Qm(10961),
      Am = Qm(1375);

    function Zm() {
      var mm;
      const {
        t: xm
      } = (0, Ym.A)(), Qm = (0, ym.useNavigatePreserveSearch)(), Zm = (0, Xm.s)(), {
        urlId: km = ""
      } = (0, Xm.C)(), {
        userContext: om,
        isUserContextUpdating: Sm
      } = (0, bm.d)(), [Tm, rm] = (0, am.useState)({
        status: "loading"
      }), [dm, sm] = (0, am.useState)(0), Gm = (0, Om.o)().version, fm = (0, am.useRef)(null);
      (0, am.useEffect)((() => {
        nm.gameBridge.send("leaveGame", {
          reloadPath: null
        }), gm.d.close({
          gameState: "landingPage"
        })
      }), [Zm.key]), (0, am.useEffect)((() => {
        if (Sm) return void(fm.current = null);
        let mm = !1;
        const xm = fm.current,
          Qm = null !== xm && xm.urlId === km && xm.userContext === om && xm.attempt === dm;
        return fm.current = {
          urlId: km,
          userContext: om,
          attempt: dm
        }, rm((mm => Qm && "loaded" === mm.status ? mm : {
          status: "loading"
        })), Gm > 0 && Vm.e.invalidate({
          urlId: km
        }), Vm.e.get(om, {
          urlId: km
        }).then((xm => {
          mm || rm({
            status: "loaded",
            profile: xm
          })
        }), (xm => {
          console.warn("Failed to load the profile of a Saved matches page", xm), mm || rm((mm => Qm && "loaded" === mm.status ? mm : {
            status: "failed"
          }))
        })), () => {
          mm = !0
        }
      }), [km, om, Sm, dm, Gm]);
      const hm = "loaded" !== Tm.status || Sm ? null : Tm.profile,
        Um = null !== (mm = null === hm || void 0 === hm ? void 0 : hm.player.name) && void 0 !== mm ? mm : null,
        Nm = null !== Um && om.getPlayerName().toLowerCase() === Um.toLowerCase(),
        {
          clips: wm,
          saver: Im,
          sample: Em
        } = (0, Pm.f)(Nm, null === hm ? null : (0, tm.S)(hm)),
        Bm = (0, Jm.j)(null !== wm && void 0 !== wm ? wm : []),
        pm = (0, um.i)(Zm.pathname),
        lm = (0, Fm.l)(pm);
      return (0, Am.jsxs)(Dm.h, {
        title: xm("matchHistory:savedMatches"),
        owner: null === Um || Nm ? null : Um,
        goBack: lm,
        children: ["failed" === Tm.status && (0, Am.jsxs)(Dm.e, {
          children: [(0, Am.jsx)(cm.d, {
            name: "face-dizzy"
          }), (0, Am.jsx)("div", {
            children: xm("matchHistory:loadFailed")
          }), (0, Am.jsx)(em.f, {
            onClick: () => {
              sm(dm + 1)
            },
            children: xm("general:tryAgain")
          })]
        }), "failed" !== Tm.status && null === hm && (0, Am.jsx)(Dm.e, {
          children: (0, Am.jsx)(Km.c, {})
        }), null !== hm && !Em && !0 === hm.savedMatchesHidden && (0, Am.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: xm("matchHistory:hidden", {
            name: hm.player.name
          })
        }), null !== hm && (Em ? null !== wm : !0 !== hm.savedMatchesHidden) && 0 === Bm.length && (0, Am.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: xm("matchHistory:savedEmpty")
        }), Bm.length > 0 && (0, Am.jsx)(Jm.g, {
          clips: Bm,
          saver: Im,
          goTo: Qm
        }, `${km}:${String(Nm)}:${String(Em)}`)]
      })
    }
  },
  10860: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm,
      h: () => bm,
      k: () => Fm,
      n: () => ym,
      p: () => em
    });
    var am = Qm(10870),
      Xm = Qm(433),
      Om = Qm(1994),
      nm = Qm(102),
      gm = Qm(1397),
      Ym = Qm(10867);
    const cm = "~potg",
      Km = "~start";

    function ym(mm, xm) {
      const {
        from: Qm,
        followEntityId: Xm
      } = xm, Om = null !== Xm && am.e.test(Xm) ? `~${Xm}` : "";
      return "start" === Qm ? "" === Om ? mm : `${mm}${Km}${Om}` : `${mm}${cm}${Om}`
    }

    function em() {
      const mm = nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM);
      return null === mm ? null : (nm.currentUrl.removeSearchParam(nm.MATCH_REPLAY_PARAM), function(mm) {
        const xm = mm.includes(Km),
          Qm = xm ? Km : cm,
          Xm = mm.indexOf(Qm),
          Om = Xm < 0 ? mm : mm.slice(0, Xm);
        if (!(0, am.j)(Om)) return null;
        if (Xm < 0) return {
          key: Om,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const nm = mm.slice(Xm + Qm.length);
        return "" === nm || nm.startsWith("~") ? {
          key: Om,
          start: {
            from: xm ? "start" : "playOfTheGame",
            followEntityId: am.e.test(nm.slice(1)) ? nm.slice(1) : null
          }
        } : null
      }(mm))
    }

    function Fm() {
      return nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM)
    }

    function bm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm();
      if (null === xm) return mm;
      const Qm = new URL(mm, window.location.origin);
      return Qm.searchParams.set(nm.MATCH_REPLAY_PARAM, xm), Qm.pathname + Qm.search + Qm.hash
    }
    async function Vm(mm) {
      (0, Ym.l)(Ym.d.matchDownloading);
      try {
        return {
          bytes: await Om.b.getMatchReplay(await gm.userContextManager.getCurrentUserContext(), mm),
          source: {
            fileName: mm.slice(mm.lastIndexOf("/") + 1),
            matchKey: mm
          }
        }
      } catch (xm) {
        const mm = xm instanceof Xm.d && 435 === xm.httpCode && (0, am.h)(xm.responseBody) ? Ym.d.matchNotKept : Ym.d.matchDownloadFailed;
        throw new Error(mm.text, {
          cause: xm
        })
      } finally {
        (0, Ym.h)(Ym.d.matchDownloading)
      }
    }
  },
  10867: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => cm,
      l: () => Km,
      o: () => Ym
    });
    var am = Qm(23);
    const Xm = 1500,
      Om = 1e3,
      nm = {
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
      gm = new Set(Object.values(nm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Ym(mm) {
      return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
    }

    function cm(mm) {
      am.k.LK("hideBottomMessage", mm.text)
    }

    function Km(mm) {
      var xm;
      const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
      am.k.LK("showBottomMessage", {
        message: mm.text,
        timeoutLength: Qm,
        type: mm.type
      })
    }
  },
  8563: (mm, xm, Qm) => {
    function am(mm) {
      return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Xm(mm) {
      return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
    }
    Qm.d(xm, {
      e: () => Xm,
      g: () => am
    })
  },
  10870: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      g: () => nm,
      h: () => Xm,
      j: () => em
    });
    const am = {
      reason: "matchNotKept"
    };

    function Xm(mm) {
      return "object" === typeof mm && null !== mm && mm.reason === am.reason
    }
    const Om = "replays/m/",
      nm = 7776e6,
      gm = "A-Za-z0-9_",
      Ym = new RegExp(`^${Om.replace(/\//g,"\\/")}\\d{8}\\/[${gm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function cm(mm) {
      return "string" === typeof mm && Ym.test(mm)
    }
    const Km = /^[0-9A-Za-z_-]{1,24}$/;
    const ym = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Ym.source})|(${ym.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function em(mm) {
      return cm(mm) || function(mm) {
        return "string" === typeof mm && ym.test(mm)
      }(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);