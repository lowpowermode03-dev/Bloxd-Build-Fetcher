export const id = 189;
export const ids = [189];
export const modules = {
  10386: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ct,
      g: () => bt
    });
    Bt(10388);
    var kt = Bt(69),
      St = Bt(1452),
      Nt = Bt(1781),
      gt = Bt(1577),
      Lt = Bt(1313),
      Yt = Bt.n(Lt),
      Dt = Bt(1902),
      dt = Bt(1815),
      xt = Bt(1912),
      nt = Bt(10394),
      Ut = Bt(10418),
      Mt = Bt(10477),
      it = Bt(10480),
      Wt = Bt(1787),
      ft = Bt(1338);

    function Kt(tt) {
      let {
        className: rt
      } = tt;
      const {
        t: Bt
      } = (0, St.B)();
      return (0, ft.jsx)(Wt.h, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, ft.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Bt("matchHistory:potgMeaning")
        }),
        children: (0, ft.jsx)("button", {
          type: "button",
          className: Yt()("PotgTerm", rt),
          "aria-label": Bt("matchHistory:potgMeaning"),
          children: Bt("matchHistory:potg")
        })
      })
    }
    var Zt = Bt(10488);

    function Xt(tt) {
      let {
        save: rt,
        game: Bt,
        className: kt
      } = tt;
      const {
        t: Nt
      } = (0, St.B)(), {
        view: gt
      } = rt;
      return (0, ft.jsxs)(Dt.j, {
        className: Yt()("SaveMatchButton", kt, {
          Saved: gt.saved
        }),
        disabled: gt.disabled,
        loading: gt.loading,
        onClick: rt.save,
        analyticsClick: {
          id: "match_history.save",
          value: Bt
        },
        children: [(0, ft.jsx)(dt.b, {
          name: "bookmark"
        }), " ", Nt(gt.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function Qt(tt) {
      let {
        source: rt,
        matchKey: Bt,
        entry: Nt,
        now: gt,
        goTo: Lt
      } = tt;
      const {
        t: Yt
      } = (0, St.B)(), [dt, nt] = (0, kt.useState)({
        status: "loading"
      }), [Ut, it] = (0, kt.useState)(0);
      return (0, kt.useEffect)((() => {
        let tt = !1;
        return nt({
          status: "loading"
        }), rt.getReport(Bt).then((rt => {
          tt || nt({
            status: "loaded",
            view: rt
          })
        }), (rt => {
          tt || nt({
            status: (0, Mt.p)(rt) ? "gone" : "failed"
          })
        })), () => {
          tt = !0
        }
      }), [rt, Bt, Ut]), (0, ft.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === dt.status && (0, ft.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, ft.jsx)(xt.c, {})
        }), "gone" === dt.status && (0, ft.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: Yt("matchHistory:matchGone")
        }), "failed" === dt.status && (0, ft.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [Yt("matchHistory:reportFailed"), (0, ft.jsx)(Dt.j, {
            onClick: () => {
              it(Ut + 1)
            },
            children: Yt("matchHistory:tryAgain")
          })]
        }), "loaded" === dt.status && (0, ft.jsx)(wt, {
          view: dt.view,
          entry: Nt,
          now: gt,
          goTo: Lt,
          saver: rt.saver
        })]
      })
    }

    function wt(tt) {
      var rt;
      let {
        view: Bt,
        entry: Nt,
        now: gt,
        goTo: Lt,
        saver: xt
      } = tt;
      const {
        t: Wt,
        selectedLanguage: Zt
      } = (0, St.B)(), Xt = (0, kt.useMemo)((() => (0, Mt.g)(Bt)), [Bt]), [Qt, wt] = (0, kt.useState)(!1), [Ot, jt] = (0, kt.useState)(!1), [Pt, ct] = (0, kt.useState)(null), bt = (0, Mt.M)(Bt.key, null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.savedKey) && void 0 !== rt ? rt : null, (0, it.l)()), mt = (0, Mt.J)(Bt.key, bt), yt = (0, Mt.o)(Bt.endedAt, null !== bt, gt) || (0, Ut.e)(mt), Ft = null !== xt ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", pt = (0, Mt.w)(Bt.game), st = [null === pt ? Bt.game : Wt(pt), (0, St.e)(Zt.code, "matchHistory:title", Bt.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, Mt.c)(Bt.lengthMs)].join(" \xb7 "), Ct = Xt.advanced.length > 0, Vt = (0, Mt.C)(Bt), Tt = (0, Mt.t)(Bt) ? Dt.l : Dt.j, ut = tt => {
        yt ? jt(!0) : Lt((0, Mt.E)(mt, Bt.game, null === tt ? {
          from: "start",
          followEntityId: (0, Mt.z)(Bt)
        } : {
          from: "playOfTheGame",
          followEntityId: tt
        }))
      };
      return (0, ft.jsxs)(ft.Fragment, {
        children: [(0, ft.jsxs)("div", {
          className: Yt()("MatchReportHeader", `Result-${Xt.result}`),
          children: [(0, ft.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, ft.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: Wt(nt.e[Xt.result])
            }), (0, ft.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: st
            }), null !== Vt && (0, ft.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, ft.jsx)(dt.b, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, ft.jsx)(Kt, {}), (0, ft.jsx)("span", {
                className: "MatchReportPotgName",
                children: Vt
              })]
            })]
          }), (0, ft.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, ft.jsxs)(Dt.j, {
              className: Yt()("MatchReportAction", {
                Expired: yt
              }),
              onClick: () => {
                ut(null)
              },
              title: yt ? Wt(Ft) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: yt ? "expired" : Bt.game
              },
              children: [(0, ft.jsx)(dt.b, {
                name: "play"
              }), " ", Wt("matchHistory:watch")]
            }), null !== Bt.potg && (0, ft.jsxs)(Tt, {
              className: Yt()("MatchReportAction", {
                Expired: yt
              }),
              onClick: () => {
                ut((0, Mt.A)(Bt))
              },
              title: Wt(yt ? Ft : "matchHistory:viewPotg"),
              ariaLabel: Wt("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: yt ? "expired" : Bt.game
              },
              children: [(0, ft.jsx)(dt.b, {
                name: "trophy"
              }), " ", Wt("matchHistory:potg")]
            }), null !== xt && (null !== bt || !yt) && (0, ft.jsx)(ht, {
              saver: xt,
              matchKey: Bt.key,
              game: Bt.game,
              saved: null !== bt,
              onNote: ct
            }), Ct && (0, ft.jsxs)(Dt.j, {
              className: "MatchReportAction",
              onClick: () => {
                wt(!Qt)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: Qt ? "close" : "open"
              },
              children: [(0, ft.jsx)(dt.b, {
                name: Qt ? "arrow-left" : "list"
              }), " ", Wt(Qt ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== Pt && (0, ft.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Pt
          }), yt && Ot && (0, ft.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Wt(Ft)
          })]
        }), (0, ft.jsx)(nt.f, {
          report: Bt.report,
          view: Xt,
          advancedOpen: Qt,
          lobbyOutfits: !1
        })]
      })
    }

    function ht(tt) {
      let {
        saver: rt,
        matchKey: Bt,
        game: Nt,
        saved: gt,
        onNote: Lt
      } = tt;
      const Yt = function(tt, rt, Bt) {
        const {
          t: Nt
        } = (0, St.B)(), [gt, Lt] = (0, kt.useState)(Bt ? "saved" : "idle");
        (0, kt.useEffect)((() => {
          Lt(Bt ? "saved" : "idle")
        }), [Bt]);
        const Yt = (0, Zt.d)(gt);
        return {
          view: Yt,
          note: null === Yt.note ? null : Nt(Yt.note.key),
          save: () => {
            Lt("saving"), tt.save(rt).then((tt => {
              "ok" in tt ? (Lt("saved"), (0, it.c)(rt, tt.clip.key)) : "notPlayed" === tt.error ? Lt("failed") : Lt(tt.error)
            }))
          }
        }
      }(rt, Bt, gt);
      return (0, kt.useEffect)((() => {
        Lt(Yt.note)
      }), [Yt.note, Lt]), (0, ft.jsx)(Xt, {
        save: Yt,
        game: Nt,
        className: "MatchReportAction"
      })
    }
    var Ot = Bt(10495);
    const jt = "MatchHistoryPopup";

    function Pt(tt) {
      let {
        name: rt,
        isOwnProfile: Bt,
        source: Nt,
        start: Lt,
        goTo: Yt,
        close: Dt,
        back: dt
      } = tt;
      const {
        t: xt
      } = (0, St.B)(), [nt, Ut] = (0, kt.useState)("match" === Lt.kind ? Lt.entry : null), [Mt] = (0, kt.useState)(Date.now), it = "list" === Lt.kind, Wt = (0, kt.useRef)(null), Kt = (0, kt.useRef)(0);
      (0, kt.useLayoutEffect)((() => {
        null !== Wt.current && (Wt.current.scrollTop = null === nt ? Kt.current : 0)
      }), [nt]), dt.current = () => !(!it || null === nt) && (Ut(null), !0);
      return (0, ft.jsxs)("div", {
        ref: Wt,
        className: "MatchHistoryOverlay",
        children: [it && (0, ft.jsxs)("div", {
          className: "MatchHistoryOverlayList",
          hidden: null !== nt,
          children: [(0, ft.jsx)(gt.e, {
            children: xt("matchHistory:title")
          }), (0, ft.jsx)(Ot.d, {
            texts: ct(xt, rt, Bt),
            source: Nt,
            now: Mt,
            onOpen: tt => {
              var rt, Bt;
              Kt.current = null !== (rt = null === (Bt = Wt.current) || void 0 === Bt ? void 0 : Bt.scrollTop) && void 0 !== rt ? rt : 0, Ut(tt)
            }
          })]
        }), null !== nt && (0, ft.jsx)(Qt, {
          source: Nt,
          matchKey: nt.key,
          entry: nt,
          now: Mt,
          goTo: tt => {
            Dt(), Yt(tt)
          }
        }, nt.key)]
      })
    }

    function ct(tt, rt, Bt) {
      return {
        hidden: tt("matchHistory:hidden", {
          name: rt
        }),
        empty: tt(Bt ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function bt(tt) {
      const rt = {
        current: () => !1
      };
      let Bt = () => {};
      const kt = () => {
        rt.current() || Bt()
      };
      Nt.NotificationProvider.showCustomPopup({
        body: kt => (Bt = kt, (0, ft.jsx)(Pt, {
          ...tt,
          close: kt,
          back: rt
        })),
        middleScreenPopupClassName: jt,
        onExitButton: kt,
        dismiss: kt
      })
    }
  },
  10495: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Wt,
      e: () => it
    });
    Bt(10388);
    var kt = Bt(69),
      St = Bt(10501),
      Nt = Bt(1452),
      gt = Bt(1938),
      Lt = Bt(1902),
      Yt = Bt(1313),
      Dt = Bt.n(Yt),
      dt = Bt(1815),
      xt = Bt(10477),
      nt = Bt(10480),
      Ut = Bt(1338);

    function Mt(tt) {
      var rt, Bt, kt;
      let {
        entry: St,
        now: Lt,
        onOpen: Yt
      } = tt;
      const {
        t: Mt,
        selectedLanguage: it
      } = (0, Nt.B)(), Wt = (0, xt.R)(St, (0, nt.l)()), ft = (0, xt.d)(Wt), Kt = (0, Nt.m)(it.code, "homePage:profileTimeAgo"), Zt = (0, xt.w)(Wt.game), Xt = [null === Zt ? Wt.game : Mt(Zt), Mt("homePage:profileTimeAgo", {
        time: (0, xt.H)(Kt, Wt.endedAt, Lt)
      }), (0, xt.c)(Wt.lengthMs)].join(" \xb7 ");
      return (0, Ut.jsxs)("button", {
        type: "button",
        className: Dt()("MatchHistoryRow", `Result-${null!==(rt=ft.result)&&void 0!==rt?rt:"none"}`),
        onClick: () => {
          Yt(Wt)
        },
        ...(0, gt.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: Wt.game
        }),
        children: [(0, Ut.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, Ut.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== ft.resultKey && (0, Ut.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: Mt(ft.resultKey)
            }), null !== ft.place && (0, Ut.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: Mt("matchHistory:place", {
                place: ft.place
              })
            }), null !== ft.teamColour && (0, Ut.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": ft.teamColour
              },
              title: null !== (Bt = ft.teamName) && void 0 !== Bt ? Bt : void 0,
              children: (0, Ut.jsx)("span", {
                className: "VisuallyHidden",
                children: Mt("matchHistory:teamName", {
                  team: ft.teamName
                })
              })
            }), null !== ft.award && (0, Ut.jsx)("span", {
              className: Dt()("PostMatchTag", `Tag-${ft.award}`),
              children: Mt("mvp" === ft.award ? "postMatch:mvp" : "postMatch:svp")
            }), ft.potg && (0, Ut.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: Mt("matchHistory:potgMeaning"),
              children: [(0, Ut.jsx)(dt.b, {
                name: "trophy"
              }), " ", Mt("matchHistory:potg")]
            }), ft.left && (0, Ut.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: Mt("postMatch:left")
            }), ft.saved && (0, Ut.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: Mt("matchHistory:saved"),
              children: [(0, Ut.jsx)(dt.b, {
                name: "bookmark"
              }), (0, Ut.jsx)("span", {
                className: "VisuallyHidden",
                children: Mt("matchHistory:saved")
              })]
            })]
          }), (0, Ut.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: Xt
          })]
        }), null !== ft.kd && (0, Ut.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, Ut.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [ft.kd.kills, " / ", ft.kd.deaths]
          }), (0, Ut.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (kt = ft.kd.ratio) && void 0 !== kt ? kt : Mt("matchHistory:perfectKd"), " ", Mt("matchHistory:kd")]
          })]
        }), ft.stats.length > 0 && (0, Ut.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: ft.stats.map((tt => (0, Ut.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: Mt(tt.labelKey),
            children: [(0, Ut.jsx)(dt.b, {
              name: tt.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, Ut.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: tt.value
            }), (0, Ut.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: Mt(tt.labelKey)
            }), (0, Ut.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: Mt(tt.shortLabelKey)
            })]
          }, tt.key)))
        })]
      })
    }

    function it(tt) {
      let {
        className: rt,
        title: Bt,
        texts: Yt,
        source: Dt,
        onOpen: dt,
        onSeeMore: xt,
        seeMoreAnalytics: nt
      } = tt;
      const {
        t: it
      } = (0, Nt.B)(), [Wt, Kt] = (0, kt.useState)({
        status: "loading"
      }), [Zt, Xt] = (0, kt.useState)(0), [Qt, wt] = (0, kt.useState)(Date.now);
      (0, kt.useEffect)((() => {
        let tt = !1;
        return Kt({
          status: "loading"
        }), Dt.getPage(null, St.f).then((rt => {
          tt || (wt(Date.now()), Kt({
            status: "loaded",
            page: rt
          }))
        }), (rt => {
          console.warn(`Failed to load ${Bt}`, rt), tt || Kt({
            status: "failed"
          })
        })), () => {
          tt = !0
        }
      }), [Dt, Zt, Bt]);
      const ht = "loaded" === Wt.status ? Wt.page : null;
      return (0, Ut.jsxs)("div", {
        className: `ProfileMatchList ${rt}`,
        children: [(0, Ut.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Bt
        }), !0 === (null === ht || void 0 === ht ? void 0 : ht.hidden) && (0, Ut.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Yt.hidden
        }), null !== ht && !ht.hidden && 0 === ht.entries.length && (0, Ut.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Yt.empty
        }), "failed" === Wt.status && (0, Ut.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [it("matchHistory:loadFailed"), (0, Ut.jsx)(Lt.j, {
            onClick: () => {
              Xt(Zt + 1)
            },
            children: it("matchHistory:tryAgain")
          })]
        }), ("loading" === Wt.status || null !== ht && ht.entries.length > 0) && (0, Ut.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === Wt.status && (0, Ut.jsx)(ft, {
            count: St.f
          }), null === ht || void 0 === ht ? void 0 : ht.entries.slice(0, St.f).map((tt => (0, Ut.jsx)(Mt, {
            entry: tt,
            now: Qt,
            onOpen: dt
          }, tt.key)))]
        }), null !== ht && null !== ht.cursor && ht.entries.length > 0 && (0, Ut.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: xt,
          ...(0, gt.getAnalyticsClickAttributes)(nt),
          children: it("matchHistory:seeMore")
        })]
      })
    }

    function Wt(tt) {
      let {
        texts: rt,
        source: Bt,
        now: gt,
        onOpen: Yt
      } = tt;
      const {
        t: Dt
      } = (0, Nt.B)(), [dt, xt] = (0, kt.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [nt, it] = (0, kt.useState)({
        cursor: null,
        n: 0
      });
      return (0, kt.useEffect)((() => {
        let tt = !1;
        return xt((tt => ({
          ...tt,
          status: "loading"
        }))), Bt.getPage(nt.cursor, St.d).then((rt => {
          tt || xt((tt => ({
            entries: null === nt.cursor ? rt.entries : [...tt.entries, ...rt.entries],
            cursor: rt.cursor,
            status: "loaded",
            hidden: rt.hidden
          })))
        }), (() => {
          tt || xt((tt => ({
            ...tt,
            status: "failed"
          })))
        })), () => {
          tt = !0
        }
      }), [Bt, nt]), (0, Ut.jsxs)("div", {
        className: "MatchListPaged",
        children: [dt.hidden && (0, Ut.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: rt.hidden
        }), !dt.hidden && "loaded" === dt.status && 0 === dt.entries.length && (0, Ut.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: rt.empty
        }), (0, Ut.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [dt.entries.map((tt => (0, Ut.jsx)(Mt, {
            entry: tt,
            now: gt,
            onOpen: Yt
          }, tt.key))), "loading" === dt.status && (0, Ut.jsx)(ft, {
            count: 0 === dt.entries.length ? 5 : 2
          })]
        }), "failed" === dt.status && (0, Ut.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Dt("matchHistory:loadFailed"), (0, Ut.jsx)(Lt.j, {
            onClick: () => {
              it({
                cursor: nt.cursor,
                n: nt.n + 1
              })
            },
            children: Dt("matchHistory:tryAgain")
          })]
        }), "loaded" === dt.status && null !== dt.cursor && (0, Ut.jsx)(Lt.j, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            it({
              cursor: dt.cursor,
              n: nt.n + 1
            })
          },
          children: Dt("matchHistory:loadMore")
        })]
      })
    }

    function ft(tt) {
      let {
        count: rt
      } = tt;
      return (0, Ut.jsx)(Ut.Fragment, {
        children: Array.from({
          length: rt
        }, ((tt, rt) => (0, Ut.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, rt)))
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);