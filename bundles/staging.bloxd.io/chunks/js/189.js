export const id = 189;
export const ids = [189];
export const modules = {
  10382: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ki,
      f: () => ji
    });
    Ui(10390);
    var ei = Ui(80),
      Ri = Ui(1470),
      Wi = Ui(1803),
      mi = Ui(1590),
      li = Ui(1320),
      Gi = Ui.n(li),
      Ii = Ui(1939),
      vi = Ui(1845),
      Si = Ui(1956),
      Pi = Ui(10397),
      Di = Ui(10422),
      Zi = Ui(10480),
      Xi = Ui(10486),
      Qi = Ui(1815),
      zi = Ui(1366);

    function Yi(ii) {
      let {
        className: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ri.H)();
      return (0, zi.jsx)(Qi.i, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, zi.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Ui("matchHistory:potgMeaning")
        }),
        children: (0, zi.jsx)("button", {
          type: "button",
          className: Gi()("PotgTerm", ui),
          "aria-label": Ui("matchHistory:potgMeaning"),
          children: Ui("matchHistory:potg")
        })
      })
    }
    var di = Ui(10489);

    function si(ii) {
      let {
        save: ui,
        game: Ui,
        className: ei
      } = ii;
      const {
        t: Wi
      } = (0, Ri.H)(), {
        view: mi
      } = ui;
      return (0, zi.jsxs)(Ii.f, {
        className: Gi()("SaveMatchButton", ei, {
          Saved: mi.saved
        }),
        disabled: mi.disabled,
        loading: mi.loading,
        onClick: ui.save,
        analyticsClick: {
          id: "match_history.save",
          value: Ui
        },
        children: [(0, zi.jsx)(vi.e, {
          name: "bookmark"
        }), " ", Wi(mi.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function Oi(ii) {
      let {
        source: ui,
        matchKey: Ui,
        entry: Wi,
        now: mi,
        goTo: li
      } = ii;
      const {
        t: Gi
      } = (0, Ri.H)(), [vi, Pi] = (0, ei.useState)({
        status: "loading"
      }), [Di, Xi] = (0, ei.useState)(0);
      return (0, ei.useEffect)((() => {
        let ii = !1;
        return Pi({
          status: "loading"
        }), ui.getReport(Ui).then((ui => {
          ii || Pi({
            status: "loaded",
            view: ui
          })
        }), (ui => {
          ii || Pi({
            status: (0, Zi.o)(ui) ? "gone" : "failed"
          })
        })), () => {
          ii = !0
        }
      }), [ui, Ui, Di]), (0, zi.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === vi.status && (0, zi.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, zi.jsx)(Si.e, {})
        }), "gone" === vi.status && (0, zi.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: Gi("matchHistory:matchGone")
        }), "failed" === vi.status && (0, zi.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [Gi("matchHistory:reportFailed"), (0, zi.jsx)(Ii.f, {
            onClick: () => {
              Xi(Di + 1)
            },
            children: Gi("matchHistory:tryAgain")
          })]
        }), "loaded" === vi.status && (0, zi.jsx)(ti, {
          view: vi.view,
          entry: Wi,
          now: mi,
          goTo: li,
          saver: ui.saver
        })]
      })
    }

    function ti(ii) {
      var ui;
      let {
        view: Ui,
        entry: Wi,
        now: mi,
        goTo: li,
        saver: Si
      } = ii;
      const {
        t: Qi,
        selectedLanguage: di
      } = (0, Ri.H)(), si = (0, ei.useMemo)((() => (0, Zi.g)(Ui)), [Ui]), [Oi, ti] = (0, ei.useState)(!1), [qi, gi] = (0, ei.useState)(!1), [ri, ki] = (0, ei.useState)(null), ji = (0, Zi.H)(Ui.key, null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.savedKey) && void 0 !== ui ? ui : null, (0, Xi.q)()), ni = (0, Zi.E)(Ui.key, ji), Vi = (0, Zi.k)(Ui.endedAt, null !== ji, mi) || (0, Di.e)(ni), Hi = null !== Si ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", Ei = (0, Zi.v)(Ui.game), fi = [null === Ei ? Ui.game : Qi(Ei), (0, Ri.g)(di.code, "matchHistory:title", Ui.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, Zi.b)(Ui.lengthMs)].join(" \xb7 "), Ni = si.advanced.length > 0, yi = (0, Zi.z)(Ui), Ki = (0, Zi.s)(Ui) ? Ii.j : Ii.f, ci = ii => {
        Vi ? gi(!0) : li((0, Zi.A)(ni, Ui.game, null === ii ? {
          from: "start",
          followEntityId: (0, Zi.x)(Ui)
        } : {
          from: "playOfTheGame",
          followEntityId: ii
        }))
      };
      return (0, zi.jsxs)(zi.Fragment, {
        children: [(0, zi.jsxs)("div", {
          className: Gi()("MatchReportHeader", `Result-${si.result}`),
          children: [(0, zi.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, zi.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: Qi(Pi.c[si.result])
            }), (0, zi.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: fi
            }), null !== yi && (0, zi.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, zi.jsx)(vi.e, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, zi.jsx)(Yi, {}), (0, zi.jsx)("span", {
                className: "MatchReportPotgName",
                children: yi
              })]
            })]
          }), (0, zi.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, zi.jsxs)(Ii.f, {
              className: Gi()("MatchReportAction", {
                Expired: Vi
              }),
              onClick: () => {
                ci(null)
              },
              title: Vi ? Qi(Hi) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: Vi ? "expired" : Ui.game
              },
              children: [(0, zi.jsx)(vi.e, {
                name: "play"
              }), " ", Qi("matchHistory:watch")]
            }), null !== Ui.potg && (0, zi.jsxs)(Ki, {
              className: Gi()("MatchReportAction", {
                Expired: Vi
              }),
              onClick: () => {
                ci((0, Zi.y)(Ui))
              },
              title: Qi(Vi ? Hi : "matchHistory:viewPotg"),
              ariaLabel: Qi("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: Vi ? "expired" : Ui.game
              },
              children: [(0, zi.jsx)(vi.e, {
                name: "trophy"
              }), " ", Qi("matchHistory:potg")]
            }), null !== Si && (null !== ji || !Vi) && (0, zi.jsx)(Ti, {
              saver: Si,
              matchKey: Ui.key,
              game: Ui.game,
              saved: null !== ji,
              onNote: ki
            }), Ni && (0, zi.jsxs)(Ii.f, {
              className: "MatchReportAction",
              onClick: () => {
                ti(!Oi)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: Oi ? "close" : "open"
              },
              children: [(0, zi.jsx)(vi.e, {
                name: Oi ? "arrow-left" : "list"
              }), " ", Qi(Oi ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== ri && (0, zi.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: ri
          }), Vi && qi && (0, zi.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Qi(Hi)
          })]
        }), (0, zi.jsx)(Pi.g, {
          report: Ui.report,
          view: si,
          advancedOpen: Oi,
          lobbyOutfits: !1
        })]
      })
    }

    function Ti(ii) {
      let {
        saver: ui,
        matchKey: Ui,
        game: Wi,
        saved: mi,
        onNote: li
      } = ii;
      const Gi = function(ii, ui, Ui) {
        const {
          t: Wi
        } = (0, Ri.H)(), [mi, li] = (0, ei.useState)(Ui ? "saved" : "idle");
        (0, ei.useEffect)((() => {
          li(Ui ? "saved" : "idle")
        }), [Ui]);
        const Gi = (0, di.h)(mi);
        return {
          view: Gi,
          note: null === Gi.note ? null : Wi(Gi.note.key),
          save: () => {
            li("saving"), ii.save(ui).then((ii => {
              "ok" in ii ? (li("saved"), (0, Xi.e)(ui, ii.clip.key)) : "notPlayed" === ii.error ? li("failed") : li(ii.error)
            }))
          }
        }
      }(ui, Ui, mi);
      return (0, ei.useEffect)((() => {
        li(Gi.note)
      }), [Gi.note, li]), (0, zi.jsx)(si, {
        save: Gi,
        game: Wi,
        className: "MatchReportAction"
      })
    }
    var qi = Ui(10492);
    const gi = "MatchHistoryPopup";

    function ri(ii) {
      let {
        name: ui,
        isOwnProfile: Ui,
        source: Wi,
        start: li,
        goTo: Gi,
        close: Ii,
        back: vi
      } = ii;
      const {
        t: Si
      } = (0, Ri.H)(), [Pi, Di] = (0, ei.useState)("match" === li.kind ? li.entry : null), [Zi] = (0, ei.useState)(Date.now), Xi = "list" === li.kind, Qi = (0, ei.useRef)(null), Yi = (0, ei.useRef)(0);
      (0, ei.useLayoutEffect)((() => {
        null !== Qi.current && (Qi.current.scrollTop = null === Pi ? Yi.current : 0)
      }), [Pi]), vi.current = () => !(!Xi || null === Pi) && (Di(null), !0);
      return (0, zi.jsxs)("div", {
        ref: Qi,
        className: "MatchHistoryOverlay",
        children: [Xi && (0, zi.jsxs)("div", {
          className: "MatchHistoryOverlayList",
          hidden: null !== Pi,
          children: [(0, zi.jsx)(mi.c, {
            children: Si("matchHistory:title")
          }), (0, zi.jsx)(qi.c, {
            texts: ki(Si, ui, Ui),
            source: Wi,
            now: Zi,
            onOpen: ii => {
              var ui, Ui;
              Yi.current = null !== (ui = null === (Ui = Qi.current) || void 0 === Ui ? void 0 : Ui.scrollTop) && void 0 !== ui ? ui : 0, Di(ii)
            }
          })]
        }), null !== Pi && (0, zi.jsx)(Oi, {
          source: Wi,
          matchKey: Pi.key,
          entry: Pi,
          now: Zi,
          goTo: ii => {
            Ii(), Gi(ii)
          }
        }, Pi.key)]
      })
    }

    function ki(ii, ui, Ui) {
      return {
        hidden: ii("matchHistory:hidden", {
          name: ui
        }),
        empty: ii(Ui ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function ji(ii) {
      const ui = {
        current: () => !1
      };
      let Ui = () => {};
      const ei = () => {
        ui.current() || Ui()
      };
      Wi.NotificationProvider.showCustomPopup({
        body: ei => (Ui = ei, (0, zi.jsx)(ri, {
          ...ii,
          close: ei,
          back: ui
        })),
        middleScreenPopupClassName: gi,
        onExitButton: ei,
        dismiss: ei
      })
    }
  },
  10492: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      d: () => Xi
    });
    Ui(10390);
    var ei = Ui(80),
      Ri = Ui(10495),
      Wi = Ui(1470),
      mi = Ui(1970),
      li = Ui(1939),
      Gi = Ui(1320),
      Ii = Ui.n(Gi),
      vi = Ui(1845),
      Si = Ui(10480),
      Pi = Ui(10486),
      Di = Ui(1366);

    function Zi(ii) {
      var ui, Ui, ei;
      let {
        entry: Ri,
        now: li,
        onOpen: Gi
      } = ii;
      const {
        t: Zi,
        selectedLanguage: Xi
      } = (0, Wi.H)(), Qi = (0, Si.J)(Ri, (0, Pi.q)()), zi = (0, Si.e)(Qi), Yi = (0, Wi.s)(Xi.code, "homePage:profileTimeAgo"), di = (0, Si.v)(Qi.game), si = [null === di ? Qi.game : Zi(di), Zi("homePage:profileTimeAgo", {
        time: (0, Si.C)(Yi, Qi.endedAt, li)
      }), (0, Si.b)(Qi.lengthMs)].join(" \xb7 ");
      return (0, Di.jsxs)("button", {
        type: "button",
        className: Ii()("MatchHistoryRow", `Result-${null!==(ui=zi.result)&&void 0!==ui?ui:"none"}`),
        onClick: () => {
          Gi(Qi)
        },
        ...(0, mi.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: Qi.game
        }),
        children: [(0, Di.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, Di.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== zi.resultKey && (0, Di.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: Zi(zi.resultKey)
            }), null !== zi.place && (0, Di.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: Zi("matchHistory:place", {
                place: zi.place
              })
            }), null !== zi.teamColour && (0, Di.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": zi.teamColour
              },
              title: null !== (Ui = zi.teamName) && void 0 !== Ui ? Ui : void 0,
              children: (0, Di.jsx)("span", {
                className: "VisuallyHidden",
                children: Zi("matchHistory:teamName", {
                  team: zi.teamName
                })
              })
            }), null !== zi.award && (0, Di.jsx)("span", {
              className: Ii()("PostMatchTag", `Tag-${zi.award}`),
              children: Zi("mvp" === zi.award ? "postMatch:mvp" : "postMatch:svp")
            }), zi.potg && (0, Di.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: Zi("matchHistory:potgMeaning"),
              children: [(0, Di.jsx)(vi.e, {
                name: "trophy"
              }), " ", Zi("matchHistory:potg")]
            }), zi.left && (0, Di.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: Zi("postMatch:left")
            }), zi.saved && (0, Di.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: Zi("matchHistory:saved"),
              children: [(0, Di.jsx)(vi.e, {
                name: "bookmark"
              }), (0, Di.jsx)("span", {
                className: "VisuallyHidden",
                children: Zi("matchHistory:saved")
              })]
            })]
          }), (0, Di.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: si
          })]
        }), null !== zi.kd && (0, Di.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, Di.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [zi.kd.kills, " / ", zi.kd.deaths]
          }), (0, Di.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (ei = zi.kd.ratio) && void 0 !== ei ? ei : Zi("matchHistory:perfectKd"), " ", Zi("matchHistory:kd")]
          })]
        }), zi.stats.length > 0 && (0, Di.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: zi.stats.map((ii => (0, Di.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: Zi(ii.labelKey),
            children: [(0, Di.jsx)(vi.e, {
              name: ii.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, Di.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: ii.value
            }), (0, Di.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: Zi(ii.labelKey)
            }), (0, Di.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: Zi(ii.shortLabelKey)
            })]
          }, ii.key)))
        })]
      })
    }

    function Xi(ii) {
      let {
        className: ui,
        title: Ui,
        texts: Gi,
        source: Ii,
        onOpen: vi,
        onSeeMore: Si,
        seeMoreAnalytics: Pi
      } = ii;
      const {
        t: Xi
      } = (0, Wi.H)(), [Qi, Yi] = (0, ei.useState)({
        status: "loading"
      }), [di, si] = (0, ei.useState)(0), [Oi, ti] = (0, ei.useState)(Date.now);
      (0, ei.useEffect)((() => {
        let ii = !1;
        return Yi({
          status: "loading"
        }), Ii.getPage(null, Ri.g).then((ui => {
          ii || (ti(Date.now()), Yi({
            status: "loaded",
            page: ui
          }))
        }), (ui => {
          console.warn(`Failed to load ${Ui}`, ui), ii || Yi({
            status: "failed"
          })
        })), () => {
          ii = !0
        }
      }), [Ii, di, Ui]);
      const Ti = "loaded" === Qi.status ? Qi.page : null;
      return (0, Di.jsxs)("div", {
        className: `ProfileMatchList ${ui}`,
        children: [(0, Di.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Ui
        }), !0 === (null === Ti || void 0 === Ti ? void 0 : Ti.hidden) && (0, Di.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Gi.hidden
        }), null !== Ti && !Ti.hidden && 0 === Ti.entries.length && (0, Di.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Gi.empty
        }), "failed" === Qi.status && (0, Di.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Xi("matchHistory:loadFailed"), (0, Di.jsx)(li.f, {
            onClick: () => {
              si(di + 1)
            },
            children: Xi("matchHistory:tryAgain")
          })]
        }), ("loading" === Qi.status || null !== Ti && Ti.entries.length > 0) && (0, Di.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === Qi.status && (0, Di.jsx)(zi, {
            count: Ri.g
          }), null === Ti || void 0 === Ti ? void 0 : Ti.entries.slice(0, Ri.g).map((ii => (0, Di.jsx)(Zi, {
            entry: ii,
            now: Oi,
            onOpen: vi
          }, ii.key)))]
        }), null !== Ti && null !== Ti.cursor && Ti.entries.length > 0 && (0, Di.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: Si,
          ...(0, mi.getAnalyticsClickAttributes)(Pi),
          children: Xi("matchHistory:seeMore")
        })]
      })
    }

    function Qi(ii) {
      let {
        texts: ui,
        source: Ui,
        now: mi,
        onOpen: Gi
      } = ii;
      const {
        t: Ii
      } = (0, Wi.H)(), [vi, Si] = (0, ei.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [Pi, Xi] = (0, ei.useState)({
        cursor: null,
        n: 0
      });
      return (0, ei.useEffect)((() => {
        let ii = !1;
        return Si((ii => ({
          ...ii,
          status: "loading"
        }))), Ui.getPage(Pi.cursor, Ri.e).then((ui => {
          ii || Si((ii => ({
            entries: null === Pi.cursor ? ui.entries : [...ii.entries, ...ui.entries],
            cursor: ui.cursor,
            status: "loaded",
            hidden: ui.hidden
          })))
        }), (() => {
          ii || Si((ii => ({
            ...ii,
            status: "failed"
          })))
        })), () => {
          ii = !0
        }
      }), [Ui, Pi]), (0, Di.jsxs)("div", {
        className: "MatchListPaged",
        children: [vi.hidden && (0, Di.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ui.hidden
        }), !vi.hidden && "loaded" === vi.status && 0 === vi.entries.length && (0, Di.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ui.empty
        }), (0, Di.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [vi.entries.map((ii => (0, Di.jsx)(Zi, {
            entry: ii,
            now: mi,
            onOpen: Gi
          }, ii.key))), "loading" === vi.status && (0, Di.jsx)(zi, {
            count: 0 === vi.entries.length ? 5 : 2
          })]
        }), "failed" === vi.status && (0, Di.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Ii("matchHistory:loadFailed"), (0, Di.jsx)(li.f, {
            onClick: () => {
              Xi({
                cursor: Pi.cursor,
                n: Pi.n + 1
              })
            },
            children: Ii("matchHistory:tryAgain")
          })]
        }), "loaded" === vi.status && null !== vi.cursor && (0, Di.jsx)(li.f, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            Xi({
              cursor: vi.cursor,
              n: Pi.n + 1
            })
          },
          children: Ii("matchHistory:loadMore")
        })]
      })
    }

    function zi(ii) {
      let {
        count: ui
      } = ii;
      return (0, Di.jsx)(Di.Fragment, {
        children: Array.from({
          length: ui
        }, ((ii, ui) => (0, Di.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, ui)))
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);