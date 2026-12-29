export const id = 189;
export const ids = [189];
export const modules = {
  10642: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => ph,
      g: () => dh
    });
    Bh(10645);
    var xh = Bh(52),
      Vh = Bh(1467),
      kh = Bh(1804),
      Oh = Bh(1569),
      vh = Bh(1326),
      Zh = Bh.n(vh),
      Rh = Bh(1924),
      nh = Bh(1835),
      oh = Bh(1937),
      Wh = Bh(10651),
      Th = Bh(10680),
      Hh = Bh(10738),
      th = Bh(10744),
      fh = Bh(1815),
      Xh = Bh(1364);

    function Kh(hh) {
      let {
        className: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)();
      return (0, Xh.jsx)(fh.f, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, Xh.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Bh("matchHistory:potgMeaning")
        }),
        children: (0, Xh.jsx)("button", {
          type: "button",
          className: Zh()("PotgTerm", bh),
          "aria-label": Bh("matchHistory:potgMeaning"),
          children: Bh("matchHistory:potg")
        })
      })
    }
    var mh = Bh(10750);

    function wh(hh) {
      let {
        save: bh,
        game: Bh,
        className: xh
      } = hh;
      const {
        t: kh
      } = (0, Vh.D)(), {
        view: Oh
      } = bh;
      return (0, Xh.jsxs)(Rh.f, {
        className: Zh()("SaveMatchButton", xh, {
          Saved: Oh.saved
        }),
        disabled: Oh.disabled,
        loading: Oh.loading,
        onClick: bh.save,
        analyticsClick: {
          id: "match_history.save",
          value: Bh
        },
        children: [(0, Xh.jsx)(nh.b, {
          name: "bookmark"
        }), " ", kh(Oh.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function lh(hh) {
      let {
        source: bh,
        matchKey: Bh,
        entry: kh,
        now: Oh,
        goTo: vh
      } = hh;
      const {
        t: Zh
      } = (0, Vh.D)(), [nh, Wh] = (0, xh.useState)({
        status: "loading"
      }), [Th, th] = (0, xh.useState)(0);
      return (0, xh.useEffect)((() => {
        let hh = !1;
        return Wh({
          status: "loading"
        }), bh.getReport(Bh).then((bh => {
          hh || Wh({
            status: "loaded",
            view: bh
          })
        }), (bh => {
          hh || Wh({
            status: (0, Hh.o)(bh) ? "gone" : "failed"
          })
        })), () => {
          hh = !0
        }
      }), [bh, Bh, Th]), (0, Xh.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === nh.status && (0, Xh.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, Xh.jsx)(oh.c, {})
        }), "gone" === nh.status && (0, Xh.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: Zh("matchHistory:matchGone")
        }), "failed" === nh.status && (0, Xh.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [Zh("matchHistory:reportFailed"), (0, Xh.jsx)(Rh.f, {
            onClick: () => {
              th(Th + 1)
            },
            children: Zh("matchHistory:tryAgain")
          })]
        }), "loaded" === nh.status && (0, Xh.jsx)(Ch, {
          view: nh.view,
          entry: kh,
          now: Oh,
          goTo: vh,
          saver: bh.saver
        })]
      })
    }

    function Ch(hh) {
      var bh;
      let {
        view: Bh,
        entry: kh,
        now: Oh,
        goTo: vh,
        saver: oh
      } = hh;
      const {
        t: fh,
        selectedLanguage: mh
      } = (0, Vh.D)(), wh = (0, xh.useMemo)((() => (0, Hh.j)(Bh)), [Bh]), [lh, Ch] = (0, xh.useState)(!1), [Yh, Qh] = (0, xh.useState)(!1), [Lh, ph] = (0, xh.useState)(null), dh = (0, Hh.K)(Bh.key, null !== (bh = null === kh || void 0 === kh ? void 0 : kh.savedKey) && void 0 !== bh ? bh : null, (0, th.n)()), Ih = (0, Hh.H)(Bh.key, dh), Jh = (0, Hh.m)(Bh.endedAt, null !== dh, Oh) || (0, Th.e)(Ih), Sh = null !== oh ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", ah = (0, Hh.u)(Bh.game), Nh = [null === ah ? Bh.game : fh(ah), (0, Vh.g)(mh.code, "matchHistory:title", Bh.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, Hh.c)(Bh.lengthMs)].join(" \xb7 "), gh = wh.advanced.length > 0, Fh = (0, Hh.B)(Bh), sh = (0, Hh.t)(Bh) ? Rh.l : Rh.f, qh = hh => {
        Jh ? Qh(!0) : vh((0, Hh.D)(Ih, Bh.game, null === hh ? {
          from: "start",
          followEntityId: (0, Hh.w)(Bh)
        } : {
          from: "playOfTheGame",
          followEntityId: hh
        }))
      };
      return (0, Xh.jsxs)(Xh.Fragment, {
        children: [(0, Xh.jsxs)("div", {
          className: Zh()("MatchReportHeader", `Result-${wh.result}`),
          children: [(0, Xh.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, Xh.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: fh(Wh.e[wh.result])
            }), (0, Xh.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: Nh
            }), null !== Fh && (0, Xh.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, Xh.jsx)(nh.b, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, Xh.jsx)(Kh, {}), (0, Xh.jsx)("span", {
                className: "MatchReportPotgName",
                children: Fh
              })]
            })]
          }), (0, Xh.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, Xh.jsxs)(Rh.f, {
              className: Zh()("MatchReportAction", {
                Expired: Jh
              }),
              onClick: () => {
                qh(null)
              },
              title: Jh ? fh(Sh) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: Jh ? "expired" : Bh.game
              },
              children: [(0, Xh.jsx)(nh.b, {
                name: "play"
              }), " ", fh("matchHistory:watch")]
            }), null !== Bh.potg && (0, Xh.jsxs)(sh, {
              className: Zh()("MatchReportAction", {
                Expired: Jh
              }),
              onClick: () => {
                qh((0, Hh.A)(Bh))
              },
              title: fh(Jh ? Sh : "matchHistory:viewPotg"),
              ariaLabel: fh("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: Jh ? "expired" : Bh.game
              },
              children: [(0, Xh.jsx)(nh.b, {
                name: "trophy"
              }), " ", fh("matchHistory:potg")]
            }), null !== oh && (null !== dh || !Jh) && (0, Xh.jsx)(ih, {
              saver: oh,
              matchKey: Bh.key,
              game: Bh.game,
              saved: null !== dh,
              onNote: ph
            }), gh && (0, Xh.jsxs)(Rh.f, {
              className: "MatchReportAction",
              onClick: () => {
                Ch(!lh)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: lh ? "close" : "open"
              },
              children: [(0, Xh.jsx)(nh.b, {
                name: lh ? "arrow-left" : "list"
              }), " ", fh(lh ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== Lh && (0, Xh.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Lh
          }), Jh && Yh && (0, Xh.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: fh(Sh)
          })]
        }), (0, Xh.jsx)(Wh.g, {
          report: Bh.report,
          view: wh,
          advancedOpen: lh,
          lobbyOutfits: !1
        })]
      })
    }

    function ih(hh) {
      let {
        saver: bh,
        matchKey: Bh,
        game: kh,
        saved: Oh,
        onNote: vh
      } = hh;
      const Zh = function(hh, bh, Bh) {
        const {
          t: kh
        } = (0, Vh.D)(), [Oh, vh] = (0, xh.useState)(Bh ? "saved" : "idle");
        (0, xh.useEffect)((() => {
          vh(Bh ? "saved" : "idle")
        }), [Bh]);
        const Zh = (0, mh.g)(Oh);
        return {
          view: Zh,
          note: null === Zh.note ? null : kh(Zh.note.key),
          save: () => {
            vh("saving"), hh.save(bh).then((hh => {
              "ok" in hh ? (vh("saved"), (0, th.b)(bh, hh.clip.key)) : "notPlayed" === hh.error ? vh("failed") : vh(hh.error)
            }))
          }
        }
      }(bh, Bh, Oh);
      return (0, xh.useEffect)((() => {
        vh(Zh.note)
      }), [Zh.note, vh]), (0, Xh.jsx)(wh, {
        save: Zh,
        game: kh,
        className: "MatchReportAction"
      })
    }
    var Yh = Bh(10755);
    const Qh = "MatchHistoryPopup";

    function Lh(hh) {
      let {
        name: bh,
        isOwnProfile: Bh,
        source: kh,
        start: vh,
        goTo: Zh,
        close: Rh,
        back: nh
      } = hh;
      const {
        t: oh
      } = (0, Vh.D)(), [Wh, Th] = (0, xh.useState)("match" === vh.kind ? vh.entry : null), [Hh] = (0, xh.useState)(Date.now), th = "list" === vh.kind, fh = (0, xh.useRef)(null), Kh = (0, xh.useRef)(0);
      (0, xh.useLayoutEffect)((() => {
        null !== fh.current && (fh.current.scrollTop = null === Wh ? Kh.current : 0)
      }), [Wh]), nh.current = () => !(!th || null === Wh) && (Th(null), !0);
      return (0, Xh.jsxs)(Xh.Fragment, {
        children: [th && null === Wh && (0, Xh.jsx)(Oh.e, {
          children: oh("matchHistory:title")
        }), (0, Xh.jsxs)("div", {
          ref: fh,
          className: "MatchHistoryOverlay",
          children: [th && (0, Xh.jsx)("div", {
            hidden: null !== Wh,
            children: (0, Xh.jsx)(Yh.d, {
              texts: ph(oh, bh, Bh),
              source: kh,
              now: Hh,
              onOpen: hh => {
                var bh, Bh;
                Kh.current = null !== (bh = null === (Bh = fh.current) || void 0 === Bh ? void 0 : Bh.scrollTop) && void 0 !== bh ? bh : 0, Th(hh)
              }
            })
          }), null !== Wh && (0, Xh.jsx)(lh, {
            source: kh,
            matchKey: Wh.key,
            entry: Wh,
            now: Hh,
            goTo: hh => {
              Rh(), Zh(hh)
            }
          }, Wh.key)]
        })]
      })
    }

    function ph(hh, bh, Bh) {
      return {
        hidden: hh("matchHistory:hidden", {
          name: bh
        }),
        empty: hh(Bh ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function dh(hh) {
      const bh = {
        current: () => !1
      };
      let Bh = () => {};
      const xh = () => {
        bh.current() || Bh()
      };
      kh.NotificationProvider.showCustomPopup({
        body: xh => (Bh = xh, (0, Xh.jsx)(Lh, {
          ...hh,
          close: xh,
          back: bh
        })),
        middleScreenPopupClassName: Qh,
        onExitButton: xh,
        dismiss: xh
      })
    }
  },
  10755: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => fh,
      h: () => th
    });
    Bh(10645);
    var xh = Bh(52),
      Vh = Bh(10764),
      kh = Bh(1467),
      Oh = Bh(1950),
      vh = Bh(1924),
      Zh = Bh(1326),
      Rh = Bh.n(Zh),
      nh = Bh(1835),
      oh = Bh(10738),
      Wh = Bh(10744),
      Th = Bh(1364);

    function Hh(hh) {
      var bh, Bh, xh;
      let {
        entry: Vh,
        now: vh,
        onOpen: Zh
      } = hh;
      const {
        t: Hh,
        selectedLanguage: th
      } = (0, kh.D)(), fh = (0, oh.O)(Vh, (0, Wh.n)()), Xh = (0, oh.f)(fh), Kh = (0, kh.p)(th.code, "homePage:profileTimeAgo"), mh = (0, oh.u)(fh.game), wh = [null === mh ? fh.game : Hh(mh), Hh("homePage:profileTimeAgo", {
        time: (0, oh.F)(Kh, fh.endedAt, vh)
      }), (0, oh.c)(fh.lengthMs)].join(" \xb7 ");
      return (0, Th.jsxs)("button", {
        type: "button",
        className: Rh()("MatchHistoryRow", `Result-${null!==(bh=Xh.result)&&void 0!==bh?bh:"none"}`),
        onClick: () => {
          Zh(fh)
        },
        ...(0, Oh.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: fh.game
        }),
        children: [(0, Th.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, Th.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== Xh.resultKey && (0, Th.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: Hh(Xh.resultKey)
            }), null !== Xh.place && (0, Th.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: Hh("matchHistory:place", {
                place: Xh.place
              })
            }), null !== Xh.teamColour && (0, Th.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": Xh.teamColour
              },
              title: null !== (Bh = Xh.teamName) && void 0 !== Bh ? Bh : void 0,
              children: (0, Th.jsx)("span", {
                className: "VisuallyHidden",
                children: Hh("matchHistory:teamName", {
                  team: Xh.teamName
                })
              })
            }), null !== Xh.award && (0, Th.jsx)("span", {
              className: Rh()("PostMatchTag", `Tag-${Xh.award}`),
              children: Hh("mvp" === Xh.award ? "postMatch:mvp" : "postMatch:svp")
            }), Xh.potg && (0, Th.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: Hh("matchHistory:potgMeaning"),
              children: [(0, Th.jsx)(nh.b, {
                name: "trophy"
              }), " ", Hh("matchHistory:potg")]
            }), Xh.left && (0, Th.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: Hh("postMatch:left")
            }), Xh.saved && (0, Th.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: Hh("matchHistory:saved"),
              children: [(0, Th.jsx)(nh.b, {
                name: "bookmark"
              }), (0, Th.jsx)("span", {
                className: "VisuallyHidden",
                children: Hh("matchHistory:saved")
              })]
            })]
          }), (0, Th.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: wh
          })]
        }), null !== Xh.kd && (0, Th.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, Th.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [Xh.kd.kills, " / ", Xh.kd.deaths]
          }), (0, Th.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (xh = Xh.kd.ratio) && void 0 !== xh ? xh : Hh("matchHistory:perfectKd"), " ", Hh("matchHistory:kd")]
          })]
        }), Xh.stats.length > 0 && (0, Th.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: Xh.stats.map((hh => (0, Th.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: Hh(hh.labelKey),
            children: [(0, Th.jsx)(nh.b, {
              name: hh.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, Th.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: hh.value
            }), (0, Th.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: Hh(hh.labelKey)
            }), (0, Th.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: Hh(hh.shortLabelKey)
            })]
          }, hh.key)))
        })]
      })
    }

    function th(hh) {
      let {
        className: bh,
        title: Bh,
        texts: Zh,
        source: Rh,
        onOpen: nh,
        onSeeMore: oh,
        seeMoreAnalytics: Wh
      } = hh;
      const {
        t: th
      } = (0, kh.D)(), [fh, Kh] = (0, xh.useState)({
        status: "loading"
      }), [mh, wh] = (0, xh.useState)(0), [lh, Ch] = (0, xh.useState)(Date.now);
      (0, xh.useEffect)((() => {
        let hh = !1;
        return Kh({
          status: "loading"
        }), Rh.getPage(null, Vh.e).then((bh => {
          hh || (Ch(Date.now()), Kh({
            status: "loaded",
            page: bh
          }))
        }), (bh => {
          console.warn(`Failed to load ${Bh}`, bh), hh || Kh({
            status: "failed"
          })
        })), () => {
          hh = !0
        }
      }), [Rh, mh, Bh]);
      const ih = "loaded" === fh.status ? fh.page : null;
      return (0, Th.jsxs)("div", {
        className: `ProfileMatchList ${bh}`,
        children: [(0, Th.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Bh
        }), !0 === (null === ih || void 0 === ih ? void 0 : ih.hidden) && (0, Th.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Zh.hidden
        }), null !== ih && !ih.hidden && 0 === ih.entries.length && (0, Th.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Zh.empty
        }), "failed" === fh.status && (0, Th.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [th("matchHistory:loadFailed"), (0, Th.jsx)(vh.f, {
            onClick: () => {
              wh(mh + 1)
            },
            children: th("matchHistory:tryAgain")
          })]
        }), ("loading" === fh.status || null !== ih && ih.entries.length > 0) && (0, Th.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === fh.status && (0, Th.jsx)(Xh, {
            count: Vh.e
          }), null === ih || void 0 === ih ? void 0 : ih.entries.slice(0, Vh.e).map((hh => (0, Th.jsx)(Hh, {
            entry: hh,
            now: lh,
            onOpen: nh
          }, hh.key)))]
        }), null !== ih && null !== ih.cursor && ih.entries.length > 0 && (0, Th.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: oh,
          ...(0, Oh.getAnalyticsClickAttributes)(Wh),
          children: th("matchHistory:seeMore")
        })]
      })
    }

    function fh(hh) {
      let {
        texts: bh,
        source: Bh,
        now: Oh,
        onOpen: Zh
      } = hh;
      const {
        t: Rh
      } = (0, kh.D)(), [nh, oh] = (0, xh.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [Wh, th] = (0, xh.useState)({
        cursor: null,
        n: 0
      });
      return (0, xh.useEffect)((() => {
        let hh = !1;
        return oh((hh => ({
          ...hh,
          status: "loading"
        }))), Bh.getPage(Wh.cursor, Vh.b).then((bh => {
          hh || oh((hh => ({
            entries: null === Wh.cursor ? bh.entries : [...hh.entries, ...bh.entries],
            cursor: bh.cursor,
            status: "loaded",
            hidden: bh.hidden
          })))
        }), (() => {
          hh || oh((hh => ({
            ...hh,
            status: "failed"
          })))
        })), () => {
          hh = !0
        }
      }), [Bh, Wh]), (0, Th.jsxs)("div", {
        className: "MatchListPaged",
        children: [nh.hidden && (0, Th.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: bh.hidden
        }), !nh.hidden && "loaded" === nh.status && 0 === nh.entries.length && (0, Th.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: bh.empty
        }), (0, Th.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [nh.entries.map((hh => (0, Th.jsx)(Hh, {
            entry: hh,
            now: Oh,
            onOpen: Zh
          }, hh.key))), "loading" === nh.status && (0, Th.jsx)(Xh, {
            count: 0 === nh.entries.length ? 5 : 2
          })]
        }), "failed" === nh.status && (0, Th.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Rh("matchHistory:loadFailed"), (0, Th.jsx)(vh.f, {
            onClick: () => {
              th({
                cursor: Wh.cursor,
                n: Wh.n + 1
              })
            },
            children: Rh("matchHistory:tryAgain")
          })]
        }), "loaded" === nh.status && null !== nh.cursor && (0, Th.jsx)(vh.f, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            th({
              cursor: nh.cursor,
              n: Wh.n + 1
            })
          },
          children: Rh("matchHistory:loadMore")
        })]
      })
    }

    function Xh(hh) {
      let {
        count: bh
      } = hh;
      return (0, Th.jsx)(Th.Fragment, {
        children: Array.from({
          length: bh
        }, ((hh, bh) => (0, Th.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, bh)))
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);