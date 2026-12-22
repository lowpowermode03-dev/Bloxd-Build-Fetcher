export const id = 126;
export const ids = [126];
export const modules = {
  10139: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => xk,
      e: () => jk,
      i: () => Uk,
      k: () => Mk,
      n: () => Hk,
      p: () => dk,
      q: () => Zk,
      t: () => nk,
      u: () => gk,
      w: () => Xk
    });
    var Qk = Gk(450),
      hk = Gk(7179);
    const ck = 4;

    function xk(kk) {
      return Math.min(kk.winners.length, ck)
    }

    function Hk(kk, mk) {
      var Gk;
      let hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ck = new Set(kk.winnerIndices),
        xk = new Set(kk.svpIndices),
        Hk = kk.players.map(((Gk, Hk) => {
          var Jk;
          return {
            ...Gk,
            index: Hk,
            isLocal: null !== mk && Gk.id === mk,
            isViewer: null !== hk && hk !== mk && Gk.id === hk,
            won: ck.has(Hk),
            isMvp: kk.mvpIndex === Hk,
            isSvp: xk.has(Hk),
            colour: kk.teams && null !== Gk.team && null !== (Jk = (0, Qk.fb)(Gk.team)) && void 0 !== Jk ? Jk : null
          }
        })),
        dk = null !== (Gk = Hk.find((kk => kk.isLocal))) && void 0 !== Gk ? Gk : null,
        Zk = kk.teams ? function(kk) {
          const mk = new Map;
          for (const Qk of kk) {
            var Gk;
            const kk = null !== (Gk = Qk.team) && void 0 !== Gk ? Gk : "";
            let hk = mk.get(kk);
            void 0 === hk && (hk = {
              team: kk,
              colour: Qk.colour,
              won: !1,
              rows: []
            }, mk.set(kk, hk)), hk.won ||= Qk.won, hk.rows.push(Qk)
          }
          return [...mk.values()]
        }(Hk) : [{
          team: "",
          colour: null,
          won: !1,
          rows: Hk
        }];
      return {
        Ej: kk,
        result: Jk(kk, dk),
        rows: Hk,
        local: dk,
        groups: Zk,
        winners: Hk.filter((kk => kk.won && !0 !== kk.left)),
        winningGroup: kk.teams ? Zk.find((kk => kk.won)) : void 0,
        advanced: ek(kk, Hk)
      }
    }

    function Jk(kk, mk) {
      switch (kk.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === mk ? "over" : mk.won ? "victory" : "defeat"
      }
    }

    function dk(kk) {
      return kk.players.some((kk => null !== kk.place))
    }

    function Zk(kk) {
      var mk;
      return !0 === kk.left ? kk.index + 1 : null !== (mk = kk.place) && void 0 !== mk ? mk : kk.index + 1
    }
    const jk = {
      ids: [],
      byId: {},
      localId: null
    };

    function Mk(kk, mk) {
      var Gk, Qk;
      const ck = null === (Gk = mk[kk.id]) || void 0 === Gk ? void 0 : Gk.cosmetics;
      return ck ? Object.entries((0, hk.p)(ck)) : null !== (Qk = kk.cosmetics) && void 0 !== Qk ? Qk : []
    }

    function nk(kk, mk) {
      var Gk;
      const Qk = null === (Gk = mk[kk.id]) || void 0 === Gk ? void 0 : Gk.cosmetics;
      return Qk || (void 0 !== kk.cosmetics ? Object.fromEntries(kk.cosmetics) : void 0)
    }

    function ek(kk, mk) {
      return kk.advanced.map((kk => ({
        ...kk,
        columns: kk.columns.filter((kk => mk.some((mk => {
          var Gk;
          return 0 !== (null !== (Gk = mk.stats[kk.key]) && void 0 !== Gk ? Gk : 0)
        }))))
      }))).filter((kk => kk.columns.length > 0))
    }

    function Xk(kk) {
      var mk;
      const Gk = null === (mk = kk.winningGroup) || void 0 === mk ? void 0 : mk.rows;
      return kk.groups.every((kk => 1 === kk.rows.length)) && 1 === (null === Gk || void 0 === Gk ? void 0 : Gk.length) && !0 !== Gk[0].left ? Gk[0] : void 0
    }
    const Uk = 3e3;

    function gk(kk) {
      return "coop" !== kk.outcome
    }
  },
  10156: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(7822);
    const hk = 3,
      ck = Jk((0, Qk.d)("#35436e"));

    function xk(kk) {
      const mk = (0, Qk.d)(kk);
      if (Hk(mk)) return kk;
      for (let Gk = 5; Gk < 100; Gk += 5) {
        const kk = (0, Qk.d)((0, Qk.h)(mk.map((kk => kk + (255 - kk) * Gk / 100))));
        if (Hk(kk)) return (0, Qk.h)(kk)
      }
      return "#ffffff"
    }

    function Hk(kk) {
      return mk = Jk(kk), Gk = ck, (Math.max(mk, Gk) + .05) / (Math.min(mk, Gk) + .05) >= hk;
      var mk, Gk
    }

    function Jk(kk) {
      const [mk, Gk, Qk] = kk.map((kk => {
        const mk = kk / 255;
        return mk <= .03928 ? mk / 12.92 : ((mk + .055) / 1.055) ** 2.4
      }));
      return .2126 * mk + .7152 * Gk + .0722 * Qk
    }
  },
  10241: (kk, mk, Gk) => {
    Gk.d(mk, {
      g: () => Jk,
      e: () => dk
    });
    var Qk = Gk(7534),
      hk = Gk(1424),
      ck = Gk(1913),
      xk = Gk(6983),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        title: mk,
        owner: Gk,
        goBack: Jk,
        children: dk
      } = kk;
      const {
        t: Zk
      } = (0, hk.F)();
      return (0, xk.c)(Jk), (0, Hk.jsxs)("div", {
        className: "MatchListPage",
        children: [(0, Hk.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Hk.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Qk})`
            }
          })
        }), (0, Hk.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Hk.jsx)(ck.b, {
            onClick: Jk,
            children: Zk("general:back")
          })
        }), (0, Hk.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Hk.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [mk, null !== Gk && (0, Hk.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Gk
            })]
          }), dk]
        })]
      })
    }

    function dk(kk) {
      let {
        children: mk
      } = kk;
      return (0, Hk.jsx)("div", {
        className: "MatchListPageMessage",
        children: mk
      })
    }
  },
  10256: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => nk,
      e: () => Xk,
      h: () => ek
    });
    Gk(10118);
    var Qk = Gk(68),
      hk = Gk(10236),
      ck = Gk(1424),
      xk = Gk(1757),
      Hk = Gk(1935),
      Jk = Gk(1913),
      dk = Gk(1807),
      Zk = Gk(10216),
      jk = Gk(10211),
      Mk = Gk(1322);

    function nk(kk) {
      let {
        clips: mk,
        saver: Gk,
        goTo: xk,
        openFullList: Jk
      } = kk;
      const {
        t: dk
      } = (0, ck.F)(), [Zk, jk] = (0, Qk.useState)(!1), nk = ek(mk);
      if (0 === nk.length) return null;
      const Uk = nk.length > hk.g && !Zk;
      return (0, Mk.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, Mk.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: dk("matchHistory:savedMatches")
        }), (0, Mk.jsx)(Xk, {
          clips: Uk ? nk.slice(0, hk.g) : nk,
          saver: Gk,
          goTo: xk
        }), Uk && (0, Mk.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Jk ? jk(!0) : Jk()
          },
          ...(0, Hk.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: dk("matchHistory:seeMore")
        })]
      })
    }

    function ek(kk) {
      const {
        removed: mk
      } = (0, Zk.l)();
      return kk.filter((kk => !mk.has(kk.key)))
    }

    function Xk(kk) {
      let {
        clips: mk,
        saver: Gk,
        goTo: hk
      } = kk;
      const {
        t: nk,
        selectedLanguage: ek
      } = (0, ck.F)(), [Xk, Uk] = (0, Qk.useState)(new Set), [gk] = (0, Qk.useState)(Date.now), lk = (0, ck.o)(ek.code, "homePage:profileTimeAgo");
      return (0, Mk.jsx)("div", {
        className: "MatchHistoryRows",
        children: mk.map((kk => {
          const mk = (0, jk.w)(kk.game);
          return (0, Mk.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, Mk.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                hk((0, jk.B)(kk.key, kk.game))
              },
              ...(0, Hk.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: kk.game
              }),
              children: [(0, Mk.jsx)(dk.c, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, Mk.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, Mk.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === mk ? kk.game : nk(mk)
                }), (0, Mk.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: nk("homePage:profileTimeAgo", {
                    time: (0, jk.D)(lk, kk.at, gk)
                  })
                })]
              }), (0, Mk.jsx)("span", {
                className: "VisuallyHidden",
                children: nk("matchHistory:watch")
              })]
            }), null !== Gk && (0, Mk.jsx)(Jk.S, {
              className: "SavedMatchRowRemove",
              ariaLabel: nk("matchHistory:removeSaved"),
              title: nk("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Xk.has(kk.clipId),
              onClick: () => {
                !async function(kk, mk) {
                  const {
                    clipId: Gk
                  } = mk;
                  if (!0 !== await xk.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  Uk((kk => new Set([...kk, Gk])));
                  const Qk = await kk.remove(Gk);
                  Uk((kk => {
                    const mk = new Set(kk);
                    return mk.delete(Gk), mk
                  })), Qk ? (0, Zk.g)(mk.key) : xk.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Gk, kk)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: kk.game
              },
              children: (0, Mk.jsx)(dk.c, {
                name: "trash-can"
              })
            })]
          }, kk.clipId)
        }))
      })
    }
  },
  10250: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Ck
    });
    Gk(10118);
    var Qk = Gk(68),
      hk = Gk(1991),
      ck = Gk(10216),
      xk = Gk(2579),
      Hk = Gk(1298),
      Jk = Gk(1424),
      dk = Gk(1807),
      Zk = Gk(1922),
      jk = Gk(1976),
      Mk = Gk(1913),
      nk = Gk(1355),
      ek = Gk(4941),
      Xk = Gk(10241),
      Uk = Gk(7555),
      gk = Gk(10247),
      lk = Gk(10211),
      pk = Gk(10256),
      qk = Gk(1322);

    function Ck() {
      var kk;
      const {
        t: mk
      } = (0, Jk.F)(), Gk = (0, jk.useNavigatePreserveSearch)(), Ck = (0, hk.n)(), {
        urlId: Rk = ""
      } = (0, hk.v)(), {
        userContext: Pk,
        isUserContextUpdating: Lk
      } = (0, nk.b)(), [ik, Ik] = (0, Qk.useState)({
        status: "loading"
      }), [Tk, vk] = (0, Qk.useState)(0), Sk = (0, ck.l)().version, uk = (0, Qk.useRef)(null);
      (0, Qk.useEffect)((() => {
        xk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Hk.f.close({
          gameState: "landingPage"
        })
      }), [Ck.key]), (0, Qk.useEffect)((() => {
        if (Lk) return void(uk.current = null);
        let kk = !1;
        const mk = uk.current,
          Gk = null !== mk && mk.urlId === Rk && mk.userContext === Pk && mk.attempt === Tk;
        return uk.current = {
          urlId: Rk,
          userContext: Pk,
          attempt: Tk
        }, Ik((kk => Gk && "loaded" === kk.status ? kk : {
          status: "loading"
        })), Sk > 0 && ek.d.invalidate({
          urlId: Rk
        }), ek.d.get(Pk, {
          urlId: Rk
        }).then((mk => {
          kk || Ik({
            status: "loaded",
            profile: mk
          })
        }), (mk => {
          console.warn("Failed to load the profile of a Saved matches page", mk), kk || Ik((kk => Gk && "loaded" === kk.status ? kk : {
            status: "failed"
          }))
        })), () => {
          kk = !0
        }
      }), [Rk, Pk, Lk, Tk, Sk]);
      const Dk = "loaded" !== ik.status || Lk ? null : ik.profile,
        ak = null !== (kk = null === Dk || void 0 === Dk ? void 0 : Dk.player.name) && void 0 !== kk ? kk : null,
        wk = null !== ak && Pk.getPlayerName().toLowerCase() === ak.toLowerCase(),
        Ek = null === Dk ? null : (0, lk.J)(Dk),
        Yk = (0, pk.h)(null !== Ek && void 0 !== Ek ? Ek : []),
        Ok = (0, Uk.e)(Ck.pathname);
      return (0, qk.jsxs)(Xk.g, {
        title: mk("matchHistory:savedMatches"),
        owner: null === ak || wk ? null : ak,
        goBack: () => {
          const kk = (0, jk.getPreviousLocation)();
          Lk ? (0, jk.navigateToHomePage)() : null === kk || kk.startsWith("/play") ? Gk(Ok) : Gk(-1)
        },
        children: ["failed" === ik.status && (0, qk.jsxs)(Xk.e, {
          children: [(0, qk.jsx)(dk.c, {
            name: "face-dizzy"
          }), (0, qk.jsx)("div", {
            children: mk("matchHistory:loadFailed")
          }), (0, qk.jsx)(Mk.d, {
            onClick: () => {
              vk(Tk + 1)
            },
            children: mk("general:tryAgain")
          })]
        }), "failed" !== ik.status && null === Dk && (0, qk.jsx)(Xk.e, {
          children: (0, qk.jsx)(Zk.b, {})
        }), null !== Dk && !0 === Dk.savedMatchesHidden && (0, qk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: mk("matchHistory:hidden", {
            name: Dk.player.name
          })
        }), null !== Dk && !0 !== Dk.savedMatchesHidden && 0 === Yk.length && (0, qk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: mk("matchHistory:savedEmpty")
        }), Yk.length > 0 && (0, qk.jsx)(pk.e, {
          clips: Yk,
          saver: wk ? gk.i : null,
          goTo: Gk
        }, `${Rk}:${String(wk)}`)]
      })
    }
  },
  10163: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ek,
      e: () => nk,
      i: () => Mk,
      m: () => Zk,
      n: () => jk
    });
    var Qk = Gk(10177),
      hk = Gk(730),
      ck = Gk(1958),
      xk = Gk(119),
      Hk = Gk(1362),
      Jk = Gk(10170);
    const dk = "~potg";

    function Zk(kk, mk) {
      return "start" === mk.from ? kk : null !== mk.followEntityId && Qk.b.test(mk.followEntityId) ? `${kk}${dk}~${mk.followEntityId}` : `${kk}${dk}`
    }

    function jk() {
      const kk = xk.currentUrl.getSearchParam(xk.MATCH_REPLAY_PARAM);
      return null === kk ? null : (xk.currentUrl.removeSearchParam(xk.MATCH_REPLAY_PARAM), function(kk) {
        const mk = kk.indexOf(dk),
          Gk = mk < 0 ? kk : kk.slice(0, mk);
        if (!(0, Qk.k)(Gk)) return null;
        if (mk < 0) return {
          key: Gk,
          start: {
            from: "start"
          }
        };
        const hk = kk.slice(mk + dk.length);
        return "" === hk || hk.startsWith("~") ? {
          key: Gk,
          start: {
            from: "playOfTheGame",
            followEntityId: Qk.b.test(hk.slice(1)) ? hk.slice(1) : null
          }
        } : null
      }(kk))
    }

    function Mk() {
      return xk.currentUrl.getSearchParam(xk.MATCH_REPLAY_PARAM)
    }

    function nk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk();
      if (null === mk) return kk;
      const Gk = new URL(kk, window.location.origin);
      return Gk.searchParams.set(xk.MATCH_REPLAY_PARAM, mk), Gk.pathname + Gk.search + Gk.hash
    }
    async function ek(kk) {
      (0, Jk.k)(Jk.c.matchDownloading);
      try {
        return {
          bytes: await ck.b.getMatchReplay(await Hk.userContextManager.getCurrentUserContext(), kk),
          source: {
            fileName: kk.slice(kk.lastIndexOf("/") + 1),
            matchKey: kk
          }
        }
      } catch (mk) {
        const kk = mk instanceof hk.b && 435 === mk.httpCode && (0, Qk.i)(mk.responseBody) ? Jk.c.matchNotKept : Jk.c.matchDownloadFailed;
        throw new Error(kk.text, {
          cause: mk
        })
      } finally {
        (0, Jk.g)(Jk.c.matchDownloading)
      }
    }
  },
  10170: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => dk,
      k: () => Zk,
      n: () => Jk
    });
    var Qk = Gk(27);
    const hk = 1500,
      ck = 1e3,
      xk = {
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
      Hk = new Set(Object.values(xk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Jk(kk) {
      return kk instanceof Error && Hk.has(kk.message) ? kk.message : void 0
    }

    function dk(kk) {
      Qk.l.Ij("hideBottomMessage", kk.text)
    }

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
      Qk.l.Ij("showBottomMessage", {
        message: kk.text,
        timeoutLength: Gk,
        type: kk.type
      })
    }
  },
  7822: (kk, mk, Gk) => {
    function Qk(kk) {
      return `#${[0,1,2].map((mk=>Math.round(Math.min(255,Math.max(0,kk[mk]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function hk(kk) {
      return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
    }
    Gk.d(mk, {
      d: () => hk,
      h: () => Qk
    })
  },
  10177: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      f: () => xk,
      i: () => hk,
      k: () => Mk
    });
    const Qk = {
      reason: "matchNotKept"
    };

    function hk(kk) {
      return "object" === typeof kk && null !== kk && kk.reason === Qk.reason
    }
    const ck = "replays/m/",
      xk = 7776e6,
      Hk = "A-Za-z0-9_",
      Jk = new RegExp(`^${ck.replace(/\//g,"\\/")}\\d{8}\\/[${Hk}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function dk(kk) {
      return "string" === typeof kk && Jk.test(kk)
    }
    const Zk = /^[0-9A-Za-z_-]{1,24}$/;
    const jk = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Jk.source})|(${jk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Mk(kk) {
      return dk(kk) || function(kk) {
        return "string" === typeof kk && jk.test(kk)
      }(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);