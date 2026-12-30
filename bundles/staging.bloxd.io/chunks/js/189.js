export const id = 189;
export const ids = [189];
export const modules = {
  10742: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => pw,
      g: () => Tw
    });
    xw(10751);
    var sw = xw(66),
      Kw = xw(1567),
      ow = xw(1897),
      vw = xw(1685),
      Ow = xw(1412),
      Ww = xw.n(Ow),
      Sw = xw(2053),
      Cw = xw(1943),
      Hw = xw(2059),
      bw = xw(10756),
      mw = xw(10788),
      Dw = xw(10845),
      Yw = xw(10853),
      tw = xw(1912),
      Mw = xw(1446);

    function nw(ww) {
      let {
        className: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)();
      return (0, Mw.jsx)(tw.g, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, Mw.jsx)("div", {
          className: "CircleInfoTooltip",
          children: xw("matchHistory:potgMeaning")
        }),
        children: (0, Mw.jsx)("button", {
          type: "button",
          className: Ww()("PotgTerm", dw),
          "aria-label": xw("matchHistory:potgMeaning"),
          children: xw("matchHistory:potg")
        })
      })
    }
    var Vw = xw(10856);

    function Iw(ww) {
      let {
        save: dw,
        game: xw,
        className: sw
      } = ww;
      const {
        t: ow
      } = (0, Kw.I)(), {
        view: vw
      } = dw;
      return (0, Mw.jsxs)(Sw.h, {
        className: Ww()("SaveMatchButton", sw, {
          Saved: vw.saved
        }),
        disabled: vw.disabled,
        loading: vw.loading,
        onClick: dw.save,
        analyticsClick: {
          id: "match_history.save",
          value: xw
        },
        children: [(0, Mw.jsx)(Cw.b, {
          name: "bookmark"
        }), " ", ow(vw.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function Nw(ww) {
      let {
        source: dw,
        matchKey: xw,
        entry: ow,
        now: vw,
        goTo: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Kw.I)(), [Cw, bw] = (0, sw.useState)({
        status: "loading"
      }), [mw, Yw] = (0, sw.useState)(0);
      return (0, sw.useEffect)((() => {
        let ww = !1;
        return bw({
          status: "loading"
        }), dw.getReport(xw).then((dw => {
          ww || bw({
            status: "loaded",
            view: dw
          })
        }), (dw => {
          ww || bw({
            status: (0, Dw.o)(dw) ? "gone" : "failed"
          })
        })), () => {
          ww = !0
        }
      }), [dw, xw, mw]), (0, Mw.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === Cw.status && (0, Mw.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, Mw.jsx)(Hw.b, {})
        }), "gone" === Cw.status && (0, Mw.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: Ww("matchHistory:matchGone")
        }), "failed" === Cw.status && (0, Mw.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [Ww("matchHistory:reportFailed"), (0, Mw.jsx)(Sw.h, {
            onClick: () => {
              Yw(mw + 1)
            },
            children: Ww("matchHistory:tryAgain")
          })]
        }), "loaded" === Cw.status && (0, Mw.jsx)(Pw, {
          view: Cw.view,
          entry: ow,
          now: vw,
          goTo: Ow,
          saver: dw.saver
        })]
      })
    }

    function Pw(ww) {
      var dw;
      let {
        view: xw,
        entry: ow,
        now: vw,
        goTo: Ow,
        saver: Hw
      } = ww;
      const {
        t: tw,
        selectedLanguage: Vw
      } = (0, Kw.I)(), Iw = (0, sw.useMemo)((() => (0, Dw.g)(xw)), [xw]), [Nw, Pw] = (0, sw.useState)(!1), [Ew, fw] = (0, sw.useState)(!1), [Jw, pw] = (0, sw.useState)(null), Tw = (0, Dw.T)(xw.key, null !== (dw = null === ow || void 0 === ow ? void 0 : ow.savedKey) && void 0 !== dw ? dw : null, (0, Yw.o)()), Uw = (0, Dw.P)(xw.key, Tw), iw = (0, Dw.l)(xw.endedAt, null !== Tw, vw) || (0, mw.f)(Uw), aw = null !== Hw ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", Aw = (0, Dw.u)(xw.game), jw = [null === Aw ? xw.game : tw(Aw), (0, Kw.h)(Vw.code, "matchHistory:title", xw.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, Dw.c)(xw.lengthMs)].join(" \xb7 "), hw = Iw.advanced.length > 0, qw = (0, Dw.D)(xw), uw = (0, Dw.t)(xw) ? Sw.m : Sw.h, rw = ww => {
        iw ? fw(!0) : Ow((0, Dw.H)(Uw, xw.game, null === ww ? {
          from: "start",
          followEntityId: (0, Dw.w)(xw)
        } : {
          from: "playOfTheGame",
          followEntityId: ww
        }))
      };
      return (0, Mw.jsxs)(Mw.Fragment, {
        children: [(0, Mw.jsxs)("div", {
          className: Ww()("MatchReportHeader", `Result-${Iw.result}`),
          children: [(0, Mw.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, Mw.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: tw(bw.d[Iw.result])
            }), (0, Mw.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: jw
            }), null !== qw && (0, Mw.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, Mw.jsx)(Cw.b, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, Mw.jsx)(nw, {}), (0, Mw.jsx)("span", {
                className: "MatchReportPotgName",
                children: qw
              })]
            })]
          }), (0, Mw.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, Mw.jsxs)(Sw.h, {
              className: Ww()("MatchReportAction", {
                Expired: iw
              }),
              onClick: () => {
                rw(null)
              },
              title: iw ? tw(aw) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: iw ? "expired" : xw.game
              },
              children: [(0, Mw.jsx)(Cw.b, {
                name: "play"
              }), " ", tw("matchHistory:watch")]
            }), null !== xw.potg && (0, Mw.jsxs)(uw, {
              className: Ww()("MatchReportAction", {
                Expired: iw
              }),
              onClick: () => {
                rw((0, Dw.A)(xw))
              },
              title: tw(iw ? aw : "matchHistory:viewPotg"),
              ariaLabel: tw("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: iw ? "expired" : xw.game
              },
              children: [(0, Mw.jsx)(Cw.b, {
                name: "trophy"
              }), " ", tw("matchHistory:potg")]
            }), null !== Hw && (null !== Tw || !iw) && (0, Mw.jsx)(yw, {
              saver: Hw,
              matchKey: xw.key,
              game: xw.game,
              saved: null !== Tw,
              onNote: pw
            }), hw && (0, Mw.jsxs)(Sw.h, {
              className: "MatchReportAction",
              onClick: () => {
                Pw(!Nw)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: Nw ? "close" : "open"
              },
              children: [(0, Mw.jsx)(Cw.b, {
                name: Nw ? "arrow-left" : "list"
              }), " ", tw(Nw ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== Jw && (0, Mw.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Jw
          }), iw && Ew && (0, Mw.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: tw(aw)
          })]
        }), (0, Mw.jsx)(bw.e, {
          report: xw.report,
          view: Iw,
          advancedOpen: Nw,
          lobbyOutfits: !1
        })]
      })
    }

    function yw(ww) {
      let {
        saver: dw,
        matchKey: xw,
        game: ow,
        saved: vw,
        onNote: Ow
      } = ww;
      const Ww = function(ww, dw, xw) {
        const {
          t: ow
        } = (0, Kw.I)(), [vw, Ow] = (0, sw.useState)(xw ? "saved" : "idle");
        (0, sw.useEffect)((() => {
          Ow(xw ? "saved" : "idle")
        }), [xw]);
        const Ww = (0, Vw.c)(vw);
        return {
          view: Ww,
          note: null === Ww.note ? null : ow(Ww.note.key),
          save: () => {
            Ow("saving"), ww.save(dw).then((ww => {
              "ok" in ww ? (Ow("saved"), (0, Yw.d)(dw, ww.clip.key)) : "notPlayed" === ww.error ? Ow("failed") : Ow(ww.error)
            }))
          }
        }
      }(dw, xw, vw);
      return (0, sw.useEffect)((() => {
        Ow(Ww.note)
      }), [Ww.note, Ow]), (0, Mw.jsx)(Iw, {
        save: Ww,
        game: ow,
        className: "MatchReportAction"
      })
    }
    var Ew = xw(10861);
    const fw = "MatchHistoryPopup";

    function Jw(ww) {
      let {
        name: dw,
        isOwnProfile: xw,
        source: ow,
        start: Ow,
        goTo: Ww,
        close: Sw,
        back: Cw
      } = ww;
      const {
        t: Hw
      } = (0, Kw.I)(), [bw, mw] = (0, sw.useState)("match" === Ow.kind ? Ow.entry : null), [Dw] = (0, sw.useState)(Date.now), Yw = "list" === Ow.kind, tw = (0, sw.useRef)(null), nw = (0, sw.useRef)(0);
      (0, sw.useLayoutEffect)((() => {
        null !== tw.current && (tw.current.scrollTop = null === bw ? nw.current : 0)
      }), [bw]), Cw.current = () => !(!Yw || null === bw) && (mw(null), !0);
      return (0, Mw.jsxs)(Mw.Fragment, {
        children: [Yw && null === bw && (0, Mw.jsx)(vw.d, {
          children: Hw("matchHistory:title")
        }), (0, Mw.jsxs)("div", {
          ref: tw,
          className: "MatchHistoryOverlay",
          children: [Yw && (0, Mw.jsx)("div", {
            hidden: null !== bw,
            children: (0, Mw.jsx)(Ew.c, {
              texts: pw(Hw, dw, xw),
              source: ow,
              now: Dw,
              onOpen: ww => {
                var dw, xw;
                nw.current = null !== (dw = null === (xw = tw.current) || void 0 === xw ? void 0 : xw.scrollTop) && void 0 !== dw ? dw : 0, mw(ww)
              }
            })
          }), null !== bw && (0, Mw.jsx)(Nw, {
            source: ow,
            matchKey: bw.key,
            entry: bw,
            now: Dw,
            goTo: ww => {
              Sw(), Ww(ww)
            }
          }, bw.key)]
        })]
      })
    }

    function pw(ww, dw, xw) {
      return {
        hidden: ww("matchHistory:hidden", {
          name: dw
        }),
        empty: ww(xw ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function Tw(ww) {
      const dw = {
        current: () => !1
      };
      let xw = () => {};
      const sw = () => {
        dw.current() || xw()
      };
      ow.NotificationProvider.showCustomPopup({
        body: sw => (xw = sw, (0, Mw.jsx)(Jw, {
          ...ww,
          close: sw,
          back: dw
        })),
        middleScreenPopupClassName: fw,
        onExitButton: sw,
        dismiss: sw
      })
    }
  },
  10861: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => tw,
      f: () => Yw
    });
    xw(10751);
    var sw = xw(66),
      Kw = xw(10865),
      ow = xw(1567),
      vw = xw(2073),
      Ow = xw(2053),
      Ww = xw(1412),
      Sw = xw.n(Ww),
      Cw = xw(1943),
      Hw = xw(10845),
      bw = xw(10853),
      mw = xw(1446);

    function Dw(ww) {
      var dw, xw, sw;
      let {
        entry: Kw,
        now: Ow,
        onOpen: Ww
      } = ww;
      const {
        t: Dw,
        selectedLanguage: Yw
      } = (0, ow.I)(), tw = (0, Hw.Y)(Kw, (0, bw.o)()), Mw = (0, Hw.e)(tw), nw = (0, ow.t)(Yw.code, "homePage:profileTimeAgo"), Vw = (0, Hw.u)(tw.game), Iw = [null === Vw ? tw.game : Dw(Vw), Dw("homePage:profileTimeAgo", {
        time: (0, Hw.L)(nw, tw.endedAt, Ow)
      }), (0, Hw.c)(tw.lengthMs)].join(" \xb7 ");
      return (0, mw.jsxs)("button", {
        type: "button",
        className: Sw()("MatchHistoryRow", `Result-${null!==(dw=Mw.result)&&void 0!==dw?dw:"none"}`),
        onClick: () => {
          Ww(tw)
        },
        ...(0, vw.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: tw.game
        }),
        children: [(0, mw.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, mw.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== Mw.resultKey && (0, mw.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: Dw(Mw.resultKey)
            }), null !== Mw.place && (0, mw.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: Dw("matchHistory:place", {
                place: Mw.place
              })
            }), null !== Mw.teamColour && (0, mw.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": Mw.teamColour
              },
              title: null !== (xw = Mw.teamName) && void 0 !== xw ? xw : void 0,
              children: (0, mw.jsx)("span", {
                className: "VisuallyHidden",
                children: Dw("matchHistory:teamName", {
                  team: Mw.teamName
                })
              })
            }), null !== Mw.award && (0, mw.jsx)("span", {
              className: Sw()("PostMatchTag", `Tag-${Mw.award}`),
              children: Dw("mvp" === Mw.award ? "postMatch:mvp" : "postMatch:svp")
            }), Mw.potg && (0, mw.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: Dw("matchHistory:potgMeaning"),
              children: [(0, mw.jsx)(Cw.b, {
                name: "trophy"
              }), " ", Dw("matchHistory:potg")]
            }), Mw.left && (0, mw.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: Dw("postMatch:left")
            }), Mw.saved && (0, mw.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: Dw("matchHistory:saved"),
              children: [(0, mw.jsx)(Cw.b, {
                name: "bookmark"
              }), (0, mw.jsx)("span", {
                className: "VisuallyHidden",
                children: Dw("matchHistory:saved")
              })]
            })]
          }), (0, mw.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: Iw
          })]
        }), null !== Mw.kd && (0, mw.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, mw.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [Mw.kd.kills, " / ", Mw.kd.deaths]
          }), (0, mw.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (sw = Mw.kd.ratio) && void 0 !== sw ? sw : Dw("matchHistory:perfectKd"), " ", Dw("matchHistory:kd")]
          })]
        }), Mw.stats.length > 0 && (0, mw.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: Mw.stats.map((ww => (0, mw.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: Dw(ww.labelKey),
            children: [(0, mw.jsx)(Cw.b, {
              name: ww.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, mw.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: ww.value
            }), (0, mw.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: Dw(ww.labelKey)
            }), (0, mw.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: Dw(ww.shortLabelKey)
            })]
          }, ww.key)))
        })]
      })
    }

    function Yw(ww) {
      let {
        className: dw,
        title: xw,
        texts: Ww,
        source: Sw,
        onOpen: Cw,
        onSeeMore: Hw,
        seeMoreAnalytics: bw
      } = ww;
      const {
        t: Yw
      } = (0, ow.I)(), [tw, nw] = (0, sw.useState)({
        status: "loading"
      }), [Vw, Iw] = (0, sw.useState)(0), [Nw, Pw] = (0, sw.useState)(Date.now);
      (0, sw.useEffect)((() => {
        let ww = !1;
        return nw({
          status: "loading"
        }), Sw.getPage(null, Kw.h).then((dw => {
          ww || (Pw(Date.now()), nw({
            status: "loaded",
            page: dw
          }))
        }), (dw => {
          console.warn(`Failed to load ${xw}`, dw), ww || nw({
            status: "failed"
          })
        })), () => {
          ww = !0
        }
      }), [Sw, Vw, xw]);
      const yw = "loaded" === tw.status ? tw.page : null;
      return (0, mw.jsxs)("div", {
        className: `ProfileMatchList ${dw}`,
        children: [(0, mw.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: xw
        }), !0 === (null === yw || void 0 === yw ? void 0 : yw.hidden) && (0, mw.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Ww.hidden
        }), null !== yw && !yw.hidden && 0 === yw.entries.length && (0, mw.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Ww.empty
        }), "failed" === tw.status && (0, mw.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Yw("matchHistory:loadFailed"), (0, mw.jsx)(Ow.h, {
            onClick: () => {
              Iw(Vw + 1)
            },
            children: Yw("matchHistory:tryAgain")
          })]
        }), ("loading" === tw.status || null !== yw && yw.entries.length > 0) && (0, mw.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === tw.status && (0, mw.jsx)(Mw, {
            count: Kw.h
          }), null === yw || void 0 === yw ? void 0 : yw.entries.slice(0, Kw.h).map((ww => (0, mw.jsx)(Dw, {
            entry: ww,
            now: Nw,
            onOpen: Cw
          }, ww.key)))]
        }), null !== yw && null !== yw.cursor && yw.entries.length > 0 && (0, mw.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: Hw,
          ...(0, vw.getAnalyticsClickAttributes)(bw),
          children: Yw("matchHistory:seeMore")
        })]
      })
    }

    function tw(ww) {
      let {
        texts: dw,
        source: xw,
        now: vw,
        onOpen: Ww
      } = ww;
      const {
        t: Sw
      } = (0, ow.I)(), [Cw, Hw] = (0, sw.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [bw, Yw] = (0, sw.useState)({
        cursor: null,
        n: 0
      });
      return (0, sw.useEffect)((() => {
        let ww = !1;
        return Hw((ww => ({
          ...ww,
          status: "loading"
        }))), xw.getPage(bw.cursor, Kw.e).then((dw => {
          ww || Hw((ww => ({
            entries: null === bw.cursor ? dw.entries : [...ww.entries, ...dw.entries],
            cursor: dw.cursor,
            status: "loaded",
            hidden: dw.hidden
          })))
        }), (() => {
          ww || Hw((ww => ({
            ...ww,
            status: "failed"
          })))
        })), () => {
          ww = !0
        }
      }), [xw, bw]), (0, mw.jsxs)("div", {
        className: "MatchListPaged",
        children: [Cw.hidden && (0, mw.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: dw.hidden
        }), !Cw.hidden && "loaded" === Cw.status && 0 === Cw.entries.length && (0, mw.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: dw.empty
        }), (0, mw.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [Cw.entries.map((ww => (0, mw.jsx)(Dw, {
            entry: ww,
            now: vw,
            onOpen: Ww
          }, ww.key))), "loading" === Cw.status && (0, mw.jsx)(Mw, {
            count: 0 === Cw.entries.length ? 5 : 2
          })]
        }), "failed" === Cw.status && (0, mw.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Sw("matchHistory:loadFailed"), (0, mw.jsx)(Ow.h, {
            onClick: () => {
              Yw({
                cursor: bw.cursor,
                n: bw.n + 1
              })
            },
            children: Sw("matchHistory:tryAgain")
          })]
        }), "loaded" === Cw.status && null !== Cw.cursor && (0, mw.jsx)(Ow.h, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            Yw({
              cursor: Cw.cursor,
              n: bw.n + 1
            })
          },
          children: Sw("matchHistory:loadMore")
        })]
      })
    }

    function Mw(ww) {
      let {
        count: dw
      } = ww;
      return (0, mw.jsx)(mw.Fragment, {
        children: Array.from({
          length: dw
        }, ((ww, dw) => (0, mw.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, dw)))
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);