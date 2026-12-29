export const id = 132;
export const ids = [132];
export const modules = {
  10657: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Oh,
      d: () => oh,
      e: () => fh,
      f: () => Wh,
      i: () => vh,
      l: () => Rh,
      n: () => nh,
      q: () => Th,
      u: () => Xh,
      y: () => th
    });
    var xh = Bh(133),
      Vh = Bh(7659);
    const kh = 4;

    function Oh(hh) {
      return Math.min(hh.winners.length, kh)
    }

    function vh(hh, bh) {
      var Bh;
      let Vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kh = new Set(hh.winnerIndices),
        Oh = new Set(hh.svpIndices),
        vh = hh.players.map(((Bh, vh) => {
          var Zh;
          return {
            ...Bh,
            index: vh,
            isLocal: null !== bh && Bh.id === bh,
            isViewer: null !== Vh && Vh !== bh && Bh.id === Vh,
            won: kh.has(vh),
            isMvp: hh.mvpIndex === vh,
            isSvp: Oh.has(vh),
            colour: hh.teams && null !== Bh.team && null !== (Zh = (0, xh.db)(Bh.team)) && void 0 !== Zh ? Zh : null
          }
        })),
        Rh = null !== (Bh = vh.find((hh => hh.isLocal))) && void 0 !== Bh ? Bh : null,
        nh = hh.teams ? function(hh) {
          const bh = new Map;
          for (const xh of hh) {
            var Bh;
            const hh = null !== (Bh = xh.team) && void 0 !== Bh ? Bh : "";
            let Vh = bh.get(hh);
            void 0 === Vh && (Vh = {
              team: hh,
              colour: xh.colour,
              won: !1,
              rows: []
            }, bh.set(hh, Vh)), Vh.won ||= xh.won, Vh.rows.push(xh)
          }
          return [...bh.values()]
        }(vh) : [{
          team: "",
          colour: null,
          won: !1,
          rows: vh
        }];
      return {
        report: hh,
        result: Zh(hh, Rh),
        rows: vh,
        local: Rh,
        groups: nh,
        winners: vh.filter((hh => hh.won && !0 !== hh.left)),
        winningGroup: hh.teams ? nh.find((hh => hh.won)) : void 0,
        advanced: Hh(hh, vh)
      }
    }

    function Zh(hh, bh) {
      switch (hh.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === bh ? "over" : bh.won ? "victory" : "defeat"
      }
    }

    function Rh(hh) {
      return hh.players.some((hh => null !== hh.place))
    }

    function nh(hh) {
      var bh;
      return !0 === hh.left ? hh.index + 1 : null !== (bh = hh.place) && void 0 !== bh ? bh : hh.index + 1
    }
    const oh = {
      ids: [],
      byId: {},
      localId: null
    };

    function Wh(hh, bh) {
      var Bh, xh;
      const kh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
      return kh ? Object.entries((0, Vh.m)(kh)) : null !== (xh = hh.cosmetics) && void 0 !== xh ? xh : []
    }

    function Th(hh, bh) {
      var Bh;
      const xh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
      return xh || (void 0 !== hh.cosmetics ? Object.fromEntries(hh.cosmetics) : void 0)
    }

    function Hh(hh, bh) {
      return hh.advanced.map((hh => ({
        ...hh,
        columns: hh.columns.filter((hh => bh.some((bh => {
          var Bh;
          return 0 !== (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0)
        }))))
      }))).filter((hh => hh.columns.length > 0))
    }

    function th(hh) {
      var bh;
      const Bh = null === (bh = hh.winningGroup) || void 0 === bh ? void 0 : bh.rows;
      return hh.groups.every((hh => 1 === hh.rows.length)) && 1 === (null === Bh || void 0 === Bh ? void 0 : Bh.length) && !0 !== Bh[0].left ? Bh[0] : void 0
    }
    const fh = 3e3;

    function Xh(hh) {
      return "coop" !== hh.outcome
    }
  },
  10673: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      f: () => Rh
    });
    var xh = Bh(8428);
    const Vh = "#35436e",
      kh = 3,
      Oh = "#35436e",
      vh = 4.5;

    function Zh(hh) {
      return nh(hh, Vh, kh)
    }

    function Rh(hh) {
      return nh(hh, Oh, vh)
    }

    function nh(hh, bh, Bh) {
      const Vh = oh((0, xh.e)(bh)),
        kh = hh => {
          return bh = oh(hh), xh = Vh, (Math.max(bh, xh) + .05) / (Math.min(bh, xh) + .05) >= Bh;
          var bh, xh
        },
        Oh = (0, xh.e)(hh);
      if (kh(Oh)) return hh;
      for (let vh = 5; vh < 100; vh += 5) {
        const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
        if (kh(hh)) return (0, xh.f)(hh)
      }
      return "#ffffff"
    }

    function oh(hh) {
      const [bh, Bh, xh] = hh.map((hh => {
        const bh = hh / 255;
        return bh <= .03928 ? bh / 12.92 : ((bh + .055) / 1.055) ** 2.4
      }));
      return .2126 * bh + .7152 * Bh + .0722 * xh
    }
  },
  10770: (hh, bh, Bh) => {
    Bh.d(bh, {
      f: () => oh,
      e: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(7724),
      Oh = Bh(7726),
      vh = Bh(1467),
      Zh = Bh(1924),
      Rh = Bh(7526),
      nh = Bh(1364);

    function oh(hh) {
      let {
        title: bh,
        owner: Bh,
        goBack: xh,
        children: oh
      } = hh;
      const {
        t: Wh
      } = (0, vh.D)();
      return (0, Rh.c)(xh), (0, nh.jsxs)("div", {
        className: Vh()("MatchListPage", (0, kh.o)()),
        children: [(0, nh.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, nh.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Oh})`
            }
          })
        }), (0, nh.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, nh.jsx)(Zh.b, {
            onClick: xh,
            children: Wh("general:back")
          })
        }), (0, nh.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, nh.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [bh, null !== Bh && (0, nh.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Bh
            })]
          }), oh]
        })]
      })
    }

    function Wh(hh) {
      let {
        children: bh
      } = hh;
      return (0, nh.jsx)("div", {
        className: "MatchListPageMessage",
        children: bh
      })
    }
  },
  10782: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Th,
      h: () => th,
      l: () => Hh
    });
    Bh(10645);
    var xh = Bh(52),
      Vh = Bh(10764),
      kh = Bh(1467),
      Oh = Bh(1804),
      vh = Bh(1950),
      Zh = Bh(1924),
      Rh = Bh(1835),
      nh = Bh(10744),
      oh = Bh(10738),
      Wh = Bh(1364);

    function Th(hh) {
      let {
        clips: bh,
        saver: Bh,
        goTo: Oh,
        openFullList: Zh
      } = hh;
      const {
        t: Rh
      } = (0, kh.D)(), [nh, oh] = (0, xh.useState)(!1), Th = Hh(bh);
      if (0 === Th.length) return null;
      const fh = Th.length > Vh.e && !nh;
      return (0, Wh.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, Wh.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Rh("matchHistory:savedMatches")
        }), (0, Wh.jsx)(th, {
          clips: fh ? Th.slice(0, Vh.e) : Th,
          saver: Bh,
          goTo: Oh
        }), fh && (0, Wh.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Zh ? oh(!0) : Zh()
          },
          ...(0, vh.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Rh("matchHistory:seeMore")
        })]
      })
    }

    function Hh(hh) {
      const {
        removed: bh
      } = (0, nh.n)();
      return hh.filter((hh => !bh.has(hh.key)))
    }

    function th(hh) {
      let {
        clips: bh,
        saver: Bh,
        goTo: Vh
      } = hh;
      const {
        t: Th,
        selectedLanguage: Hh
      } = (0, kh.D)(), [th, fh] = (0, xh.useState)(new Set), [Xh] = (0, xh.useState)(Date.now), Kh = (0, kh.p)(Hh.code, "homePage:profileTimeAgo");
      return (0, Wh.jsx)("div", {
        className: "MatchHistoryRows",
        children: bh.map((hh => {
          const bh = (0, oh.u)(hh.game);
          return (0, Wh.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, Wh.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                Vh((0, oh.D)(hh.key, hh.game))
              },
              ...(0, vh.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: hh.game
              }),
              children: [(0, Wh.jsx)(Rh.b, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, Wh.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, Wh.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === bh ? hh.game : Th(bh)
                }), (0, Wh.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: Th("homePage:profileTimeAgo", {
                    time: (0, oh.F)(Kh, hh.at, Xh)
                  })
                })]
              }), (0, Wh.jsx)("span", {
                className: "VisuallyHidden",
                children: Th("matchHistory:watch")
              })]
            }), null !== Bh && (0, Wh.jsx)(Zh.R, {
              className: "SavedMatchRowRemove",
              ariaLabel: Th("matchHistory:removeSaved"),
              title: Th("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: th.has(hh.clipId),
              onClick: () => {
                !async function(hh, bh) {
                  const {
                    clipId: Bh
                  } = bh;
                  if (!0 !== await Oh.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  fh((hh => new Set([...hh, Bh])));
                  const xh = await hh.remove(Bh);
                  fh((hh => {
                    const bh = new Set(hh);
                    return bh.delete(Bh), bh
                  })), xh ? (0, nh.e)(bh.key) : Oh.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Bh, hh)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: hh.game
              },
              children: (0, Wh.jsx)(Rh.b, {
                name: "trash-can"
              })
            })]
          }, hh.clipId)
        }))
      })
    }
  },
  10780: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Ch
    });
    Bh(10645);
    var xh = Bh(52),
      Vh = Bh(1986),
      kh = Bh(10744),
      Oh = Bh(2639),
      vh = Bh(1334),
      Zh = Bh(1467),
      Rh = Bh(1835),
      nh = Bh(1937),
      oh = Bh(1974),
      Wh = Bh(1924),
      Th = Bh(7792),
      Hh = Bh(1388),
      th = Bh(3701),
      fh = Bh(10770),
      Xh = Bh(7789),
      Kh = Bh(10773),
      mh = Bh(10738),
      wh = Bh(10782),
      lh = Bh(1364);

    function Ch() {
      var hh;
      const {
        t: bh
      } = (0, Zh.D)(), Bh = (0, oh.useNavigatePreserveSearch)(), Ch = (0, Vh.q)(), {
        urlId: ih = ""
      } = (0, Vh.t)(), {
        userContext: Yh,
        isUserContextUpdating: Qh
      } = (0, Hh.e)(), [Lh, ph] = (0, xh.useState)({
        status: "loading"
      }), [dh, Ih] = (0, xh.useState)(0), Jh = (0, kh.n)().version, Sh = (0, xh.useRef)(null);
      (0, xh.useEffect)((() => {
        Oh.gameBridge.send("leaveGame", {
          reloadPath: null
        }), vh.f.close({
          gameState: "landingPage"
        })
      }), [Ch.key]), (0, xh.useEffect)((() => {
        if (Qh) return void(Sh.current = null);
        let hh = !1;
        const bh = Sh.current,
          Bh = null !== bh && bh.urlId === ih && bh.userContext === Yh && bh.attempt === dh;
        return Sh.current = {
          urlId: ih,
          userContext: Yh,
          attempt: dh
        }, ph((hh => Bh && "loaded" === hh.status ? hh : {
          status: "loading"
        })), Jh > 0 && th.d.invalidate({
          urlId: ih
        }), th.d.get(Yh, {
          urlId: ih
        }).then((bh => {
          hh || ph({
            status: "loaded",
            profile: bh
          })
        }), (bh => {
          console.warn("Failed to load the profile of a Saved matches page", bh), hh || ph((hh => Bh && "loaded" === hh.status ? hh : {
            status: "failed"
          }))
        })), () => {
          hh = !0
        }
      }), [ih, Yh, Qh, dh, Jh]);
      const ah = "loaded" !== Lh.status || Qh ? null : Lh.profile,
        Nh = null !== (hh = null === ah || void 0 === ah ? void 0 : ah.player.name) && void 0 !== hh ? hh : null,
        gh = null !== Nh && Yh.getPlayerName().toLowerCase() === Nh.toLowerCase(),
        {
          clips: Fh,
          saver: sh,
          sample: qh
        } = (0, Kh.e)(gh, null === ah ? null : (0, mh.L)(ah)),
        zh = (0, wh.l)(null !== Fh && void 0 !== Fh ? Fh : []),
        ch = (0, Xh.i)(Ch.pathname),
        Dh = (0, Th.g)(ch);
      return (0, lh.jsxs)(fh.f, {
        title: bh("matchHistory:savedMatches"),
        owner: null === Nh || gh ? null : Nh,
        goBack: Dh,
        children: ["failed" === Lh.status && (0, lh.jsxs)(fh.e, {
          children: [(0, lh.jsx)(Rh.b, {
            name: "face-dizzy"
          }), (0, lh.jsx)("div", {
            children: bh("matchHistory:loadFailed")
          }), (0, lh.jsx)(Wh.c, {
            onClick: () => {
              Ih(dh + 1)
            },
            children: bh("general:tryAgain")
          })]
        }), "failed" !== Lh.status && null === ah && (0, lh.jsx)(fh.e, {
          children: (0, lh.jsx)(nh.c, {})
        }), null !== ah && !qh && !0 === ah.savedMatchesHidden && (0, lh.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: bh("matchHistory:hidden", {
            name: ah.player.name
          })
        }), null !== ah && (qh ? null !== Fh : !0 !== ah.savedMatchesHidden) && 0 === zh.length && (0, lh.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: bh("matchHistory:savedEmpty")
        }), zh.length > 0 && (0, lh.jsx)(wh.h, {
          clips: zh,
          saver: sh,
          goTo: Bh
        }, `${ih}:${String(gh)}:${String(qh)}`)]
      })
    }
  },
  10686: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th,
      e: () => Hh,
      h: () => Th,
      l: () => oh,
      o: () => Wh
    });
    var xh = Bh(10690),
      Vh = Bh(395),
      kh = Bh(1965),
      Oh = Bh(93),
      vh = Bh(1391),
      Zh = Bh(10688);
    const Rh = "~potg",
      nh = "~start";

    function oh(hh, bh) {
      const {
        from: Bh,
        followEntityId: Vh
      } = bh, kh = null !== Vh && xh.e.test(Vh) ? `~${Vh}` : "";
      return "start" === Bh ? "" === kh ? hh : `${hh}${nh}${kh}` : `${hh}${Rh}${kh}`
    }

    function Wh() {
      const hh = Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM);
      return null === hh ? null : (Oh.currentUrl.removeSearchParam(Oh.MATCH_REPLAY_PARAM), function(hh) {
        const bh = hh.includes(nh),
          Bh = bh ? nh : Rh,
          Vh = hh.indexOf(Bh),
          kh = Vh < 0 ? hh : hh.slice(0, Vh);
        if (!(0, xh.k)(kh)) return null;
        if (Vh < 0) return {
          key: kh,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const Oh = hh.slice(Vh + Bh.length);
        return "" === Oh || Oh.startsWith("~") ? {
          key: kh,
          start: {
            from: bh ? "start" : "playOfTheGame",
            followEntityId: xh.e.test(Oh.slice(1)) ? Oh.slice(1) : null
          }
        } : null
      }(hh))
    }

    function Th() {
      return Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM)
    }

    function Hh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Th();
      if (null === bh) return hh;
      const Bh = new URL(hh, window.location.origin);
      return Bh.searchParams.set(Oh.MATCH_REPLAY_PARAM, bh), Bh.pathname + Bh.search + Bh.hash
    }
    async function th(hh) {
      (0, Zh.j)(Zh.d.matchDownloading);
      try {
        return {
          bytes: await kh.c.getMatchReplay(await vh.userContextManager.getCurrentUserContext(), hh),
          source: {
            fileName: hh.slice(hh.lastIndexOf("/") + 1),
            matchKey: hh
          }
        }
      } catch (bh) {
        const hh = bh instanceof Vh.d && 435 === bh.httpCode && (0, xh.j)(bh.responseBody) ? Zh.d.matchNotKept : Zh.d.matchDownloadFailed;
        throw new Error(hh.text, {
          cause: bh
        })
      } finally {
        (0, Zh.h)(Zh.d.matchDownloading)
      }
    }
  },
  10688: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => Rh,
      j: () => nh,
      l: () => Zh
    });
    var xh = Bh(23);
    const Vh = 1500,
      kh = 1e3,
      Oh = {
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
      vh = new Set(Object.values(Oh).filter((hh => "Error" === hh.type)).map((hh => hh.text)));

    function Zh(hh) {
      return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
    }

    function Rh(hh) {
      xh.i.OW("hideBottomMessage", hh.text)
    }

    function nh(hh) {
      var bh;
      const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
      xh.i.OW("showBottomMessage", {
        message: hh.text,
        timeoutLength: Bh,
        type: hh.type
      })
    }
  },
  8428: (hh, bh, Bh) => {
    function xh(hh) {
      return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Vh(hh) {
      return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
    }
    Bh.d(bh, {
      e: () => Vh,
      f: () => xh
    })
  },
  10690: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      g: () => Oh,
      j: () => Vh,
      k: () => Wh
    });
    const xh = {
      reason: "matchNotKept"
    };

    function Vh(hh) {
      return "object" === typeof hh && null !== hh && hh.reason === xh.reason
    }
    const kh = "replays/m/",
      Oh = 7776e6,
      vh = "A-Za-z0-9_",
      Zh = new RegExp(`^${kh.replace(/\//g,"\\/")}\\d{8}\\/[${vh}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Rh(hh) {
      return "string" === typeof hh && Zh.test(hh)
    }
    const nh = /^[0-9A-Za-z_-]{1,24}$/;
    const oh = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Zh.source})|(${oh.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Wh(hh) {
      return Rh(hh) || function(hh) {
        return "string" === typeof hh && oh.test(hh)
      }(hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);