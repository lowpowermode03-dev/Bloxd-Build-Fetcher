export const id = 189;
export const ids = [189];
export const modules = {
  10831: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => tm,
      f: () => jm
    });
    Um(10838);
    var dm = Um(50),
      xm = Um(1471),
      Am = Um(1814),
      Dm = Um(1585),
      Bm = Um(1319),
      Pm = Um.n(Bm),
      Lm = Um(1946),
      Fm = Um(1844),
      hm = Um(1957),
      bm = Um(10844),
      am = Um(10872),
      km = Um(10934),
      Rm = Um(10938),
      lm = Um(1822),
      Im = Um(1361);

    function Nm(mm) {
      let {
        className: Hm
      } = mm;
      const {
        t: Um
      } = (0, xm.I)();
      return (0, Im.jsx)(lm.d, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, Im.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Um("matchHistory:potgMeaning")
        }),
        children: (0, Im.jsx)("button", {
          type: "button",
          className: Pm()("PotgTerm", Hm),
          "aria-label": Um("matchHistory:potgMeaning"),
          children: Um("matchHistory:potg")
        })
      })
    }
    var sm = Um(10944);

    function pm(mm) {
      let {
        save: Hm,
        game: Um,
        className: dm
      } = mm;
      const {
        t: Am
      } = (0, xm.I)(), {
        view: Dm
      } = Hm;
      return (0, Im.jsxs)(Lm.e, {
        className: Pm()("SaveMatchButton", dm, {
          Saved: Dm.saved
        }),
        disabled: Dm.disabled,
        loading: Dm.loading,
        onClick: Hm.save,
        analyticsClick: {
          id: "match_history.save",
          value: Um
        },
        children: [(0, Im.jsx)(Fm.d, {
          name: "bookmark"
        }), " ", Am(Dm.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function Mm(mm) {
      let {
        source: Hm,
        matchKey: Um,
        entry: Am,
        now: Dm,
        goTo: Bm
      } = mm;
      const {
        t: Pm
      } = (0, xm.I)(), [Fm, bm] = (0, dm.useState)({
        status: "loading"
      }), [am, Rm] = (0, dm.useState)(0);
      return (0, dm.useEffect)((() => {
        let mm = !1;
        return bm({
          status: "loading"
        }), Hm.getReport(Um).then((Hm => {
          mm || bm({
            status: "loaded",
            view: Hm
          })
        }), (Hm => {
          mm || bm({
            status: (0, km.l)(Hm) ? "gone" : "failed"
          })
        })), () => {
          mm = !0
        }
      }), [Hm, Um, am]), (0, Im.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === Fm.status && (0, Im.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, Im.jsx)(hm.e, {})
        }), "gone" === Fm.status && (0, Im.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: Pm("matchHistory:matchGone")
        }), "failed" === Fm.status && (0, Im.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [Pm("matchHistory:reportFailed"), (0, Im.jsx)(Lm.e, {
            onClick: () => {
              Rm(am + 1)
            },
            children: Pm("matchHistory:tryAgain")
          })]
        }), "loaded" === Fm.status && (0, Im.jsx)(Km, {
          view: Fm.view,
          entry: Am,
          now: Dm,
          goTo: Bm,
          saver: Hm.saver
        })]
      })
    }

    function Km(mm) {
      var Hm;
      let {
        view: Um,
        entry: Am,
        now: Dm,
        goTo: Bm,
        saver: hm
      } = mm;
      const {
        t: lm,
        selectedLanguage: sm
      } = (0, xm.I)(), pm = (0, dm.useMemo)((() => (0, km.g)(Um)), [Um]), [Mm, Km] = (0, dm.useState)(!1), [qm, cm] = (0, dm.useState)(!1), [Xm, tm] = (0, dm.useState)(null), jm = (0, km.I)(Um.key, null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.savedKey) && void 0 !== Hm ? Hm : null, (0, Rm.p)()), Zm = (0, km.E)(Um.key, jm), Cm = (0, km.k)(Um.endedAt, null !== jm, Dm) || (0, am.f)(Zm), nm = null !== hm ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", om = (0, km.s)(Um.game), zm = [null === om ? Um.game : lm(om), (0, xm.h)(sm.code, "matchHistory:title", Um.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, km.c)(Um.lengthMs)].join(" \xb7 "), Jm = pm.advanced.length > 0, um = (0, km.y)(Um), Tm = (0, km.r)(Um) ? Lm.h : Lm.e, em = mm => {
        Cm ? cm(!0) : Bm((0, km.z)(Zm, Um.game, null === mm ? {
          from: "start",
          followEntityId: (0, km.v)(Um)
        } : {
          from: "playOfTheGame",
          followEntityId: mm
        }))
      };
      return (0, Im.jsxs)(Im.Fragment, {
        children: [(0, Im.jsxs)("div", {
          className: Pm()("MatchReportHeader", `Result-${pm.result}`),
          children: [(0, Im.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, Im.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: lm(bm.b[pm.result])
            }), (0, Im.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: zm
            }), null !== um && (0, Im.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, Im.jsx)(Fm.d, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, Im.jsx)(Nm, {}), (0, Im.jsx)("span", {
                className: "MatchReportPotgName",
                children: um
              })]
            })]
          }), (0, Im.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, Im.jsxs)(Lm.e, {
              className: Pm()("MatchReportAction", {
                Expired: Cm
              }),
              onClick: () => {
                em(null)
              },
              title: Cm ? lm(nm) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: Cm ? "expired" : Um.game
              },
              children: [(0, Im.jsx)(Fm.d, {
                name: "play"
              }), " ", lm("matchHistory:watch")]
            }), null !== Um.potg && (0, Im.jsxs)(Tm, {
              className: Pm()("MatchReportAction", {
                Expired: Cm
              }),
              onClick: () => {
                em((0, km.w)(Um))
              },
              title: lm(Cm ? nm : "matchHistory:viewPotg"),
              ariaLabel: lm("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: Cm ? "expired" : Um.game
              },
              children: [(0, Im.jsx)(Fm.d, {
                name: "trophy"
              }), " ", lm("matchHistory:potg")]
            }), null !== hm && (null !== jm || !Cm) && (0, Im.jsx)(Qm, {
              saver: hm,
              matchKey: Um.key,
              game: Um.game,
              saved: null !== jm,
              onNote: tm
            }), Jm && (0, Im.jsxs)(Lm.e, {
              className: "MatchReportAction",
              onClick: () => {
                Km(!Mm)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: Mm ? "close" : "open"
              },
              children: [(0, Im.jsx)(Fm.d, {
                name: Mm ? "arrow-left" : "list"
              }), " ", lm(Mm ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== Xm && (0, Im.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Xm
          }), Cm && qm && (0, Im.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: lm(nm)
          })]
        }), (0, Im.jsx)(bm.e, {
          report: Um.report,
          view: pm,
          advancedOpen: Mm,
          lobbyOutfits: !1
        })]
      })
    }

    function Qm(mm) {
      let {
        saver: Hm,
        matchKey: Um,
        game: Am,
        saved: Dm,
        onNote: Bm
      } = mm;
      const Pm = function(mm, Hm, Um) {
        const {
          t: Am
        } = (0, xm.I)(), [Dm, Bm] = (0, dm.useState)(Um ? "saved" : "idle");
        (0, dm.useEffect)((() => {
          Bm(Um ? "saved" : "idle")
        }), [Um]);
        const Pm = (0, sm.g)(Dm);
        return {
          view: Pm,
          note: null === Pm.note ? null : Am(Pm.note.key),
          save: () => {
            Bm("saving"), mm.save(Hm).then((mm => {
              "ok" in mm ? (Bm("saved"), (0, Rm.e)(Hm, mm.clip.key)) : "notPlayed" === mm.error ? Bm("failed") : Bm(mm.error)
            }))
          }
        }
      }(Hm, Um, Dm);
      return (0, dm.useEffect)((() => {
        Bm(Pm.note)
      }), [Pm.note, Bm]), (0, Im.jsx)(pm, {
        save: Pm,
        game: Am,
        className: "MatchReportAction"
      })
    }
    var qm = Um(10953);
    const cm = "MatchHistoryPopup";

    function Xm(mm) {
      let {
        name: Hm,
        isOwnProfile: Um,
        source: Am,
        start: Bm,
        goTo: Pm,
        close: Lm,
        back: Fm
      } = mm;
      const {
        t: hm
      } = (0, xm.I)(), [bm, am] = (0, dm.useState)("match" === Bm.kind ? Bm.entry : null), [km] = (0, dm.useState)(Date.now), Rm = "list" === Bm.kind, lm = (0, dm.useRef)(null), Nm = (0, dm.useRef)(0);
      (0, dm.useLayoutEffect)((() => {
        null !== lm.current && (lm.current.scrollTop = null === bm ? Nm.current : 0)
      }), [bm]), Fm.current = () => !(!Rm || null === bm) && (am(null), !0);
      return (0, Im.jsxs)(Im.Fragment, {
        children: [Rm && null === bm && (0, Im.jsx)(Dm.b, {
          children: hm("matchHistory:title")
        }), (0, Im.jsxs)("div", {
          ref: lm,
          className: "MatchHistoryOverlay",
          children: [Rm && (0, Im.jsx)("div", {
            hidden: null !== bm,
            children: (0, Im.jsx)(qm.b, {
              texts: tm(hm, Hm, Um),
              source: Am,
              now: km,
              onOpen: mm => {
                var Hm, Um;
                Nm.current = null !== (Hm = null === (Um = lm.current) || void 0 === Um ? void 0 : Um.scrollTop) && void 0 !== Hm ? Hm : 0, am(mm)
              }
            })
          }), null !== bm && (0, Im.jsx)(Mm, {
            source: Am,
            matchKey: bm.key,
            entry: bm,
            now: km,
            goTo: mm => {
              Lm(), Pm(mm)
            }
          }, bm.key)]
        })]
      })
    }

    function tm(mm, Hm, Um) {
      return {
        hidden: mm("matchHistory:hidden", {
          name: Hm
        }),
        empty: mm(Um ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function jm(mm) {
      const Hm = {
        current: () => !1
      };
      let Um = () => {};
      const dm = () => {
        Hm.current() || Um()
      };
      Am.NotificationProvider.showCustomPopup({
        body: dm => (Um = dm, (0, Im.jsx)(Xm, {
          ...mm,
          close: dm,
          back: Hm
        })),
        middleScreenPopupClassName: cm,
        onExitButton: dm,
        dismiss: dm
      })
    }
  },
  10953: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      d: () => Rm
    });
    Um(10838);
    var dm = Um(50),
      xm = Um(10961),
      Am = Um(1471),
      Dm = Um(1972),
      Bm = Um(1946),
      Pm = Um(1319),
      Lm = Um.n(Pm),
      Fm = Um(1844),
      hm = Um(10934),
      bm = Um(10938),
      am = Um(1361);

    function km(mm) {
      var Hm, Um, dm;
      let {
        entry: xm,
        now: Bm,
        onOpen: Pm
      } = mm;
      const {
        t: km,
        selectedLanguage: Rm
      } = (0, Am.I)(), lm = (0, hm.O)(xm, (0, bm.p)()), Im = (0, hm.d)(lm), Nm = (0, Am.s)(Rm.code, "homePage:profileTimeAgo"), sm = (0, hm.s)(lm.game), pm = [null === sm ? lm.game : km(sm), km("homePage:profileTimeAgo", {
        time: (0, hm.A)(Nm, lm.endedAt, Bm)
      }), (0, hm.c)(lm.lengthMs)].join(" \xb7 ");
      return (0, am.jsxs)("button", {
        type: "button",
        className: Lm()("MatchHistoryRow", `Result-${null!==(Hm=Im.result)&&void 0!==Hm?Hm:"none"}`),
        onClick: () => {
          Pm(lm)
        },
        ...(0, Dm.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: lm.game
        }),
        children: [(0, am.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, am.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== Im.resultKey && (0, am.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: km(Im.resultKey)
            }), null !== Im.place && (0, am.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: km("matchHistory:place", {
                place: Im.place
              })
            }), null !== Im.teamColour && (0, am.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": Im.teamColour
              },
              title: null !== (Um = Im.teamName) && void 0 !== Um ? Um : void 0,
              children: (0, am.jsx)("span", {
                className: "VisuallyHidden",
                children: km("matchHistory:teamName", {
                  team: Im.teamName
                })
              })
            }), null !== Im.award && (0, am.jsx)("span", {
              className: Lm()("PostMatchTag", `Tag-${Im.award}`),
              children: km("mvp" === Im.award ? "postMatch:mvp" : "postMatch:svp")
            }), Im.potg && (0, am.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: km("matchHistory:potgMeaning"),
              children: [(0, am.jsx)(Fm.d, {
                name: "trophy"
              }), " ", km("matchHistory:potg")]
            }), Im.left && (0, am.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: km("postMatch:left")
            }), Im.saved && (0, am.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: km("matchHistory:saved"),
              children: [(0, am.jsx)(Fm.d, {
                name: "bookmark"
              }), (0, am.jsx)("span", {
                className: "VisuallyHidden",
                children: km("matchHistory:saved")
              })]
            })]
          }), (0, am.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: pm
          })]
        }), null !== Im.kd && (0, am.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, am.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [Im.kd.kills, " / ", Im.kd.deaths]
          }), (0, am.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (dm = Im.kd.ratio) && void 0 !== dm ? dm : km("matchHistory:perfectKd"), " ", km("matchHistory:kd")]
          })]
        }), Im.stats.length > 0 && (0, am.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: Im.stats.map((mm => (0, am.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: km(mm.labelKey),
            children: [(0, am.jsx)(Fm.d, {
              name: mm.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, am.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: mm.value
            }), (0, am.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: km(mm.labelKey)
            }), (0, am.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: km(mm.shortLabelKey)
            })]
          }, mm.key)))
        })]
      })
    }

    function Rm(mm) {
      let {
        className: Hm,
        title: Um,
        texts: Pm,
        source: Lm,
        onOpen: Fm,
        onSeeMore: hm,
        seeMoreAnalytics: bm
      } = mm;
      const {
        t: Rm
      } = (0, Am.I)(), [lm, Nm] = (0, dm.useState)({
        status: "loading"
      }), [sm, pm] = (0, dm.useState)(0), [Mm, Km] = (0, dm.useState)(Date.now);
      (0, dm.useEffect)((() => {
        let mm = !1;
        return Nm({
          status: "loading"
        }), Lm.getPage(null, xm.f).then((Hm => {
          mm || (Km(Date.now()), Nm({
            status: "loaded",
            page: Hm
          }))
        }), (Hm => {
          console.warn(`Failed to load ${Um}`, Hm), mm || Nm({
            status: "failed"
          })
        })), () => {
          mm = !0
        }
      }), [Lm, sm, Um]);
      const Qm = "loaded" === lm.status ? lm.page : null;
      return (0, am.jsxs)("div", {
        className: `ProfileMatchList ${Hm}`,
        children: [(0, am.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Um
        }), !0 === (null === Qm || void 0 === Qm ? void 0 : Qm.hidden) && (0, am.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Pm.hidden
        }), null !== Qm && !Qm.hidden && 0 === Qm.entries.length && (0, am.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Pm.empty
        }), "failed" === lm.status && (0, am.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Rm("matchHistory:loadFailed"), (0, am.jsx)(Bm.e, {
            onClick: () => {
              pm(sm + 1)
            },
            children: Rm("matchHistory:tryAgain")
          })]
        }), ("loading" === lm.status || null !== Qm && Qm.entries.length > 0) && (0, am.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === lm.status && (0, am.jsx)(Im, {
            count: xm.f
          }), null === Qm || void 0 === Qm ? void 0 : Qm.entries.slice(0, xm.f).map((mm => (0, am.jsx)(km, {
            entry: mm,
            now: Mm,
            onOpen: Fm
          }, mm.key)))]
        }), null !== Qm && null !== Qm.cursor && Qm.entries.length > 0 && (0, am.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: hm,
          ...(0, Dm.getAnalyticsClickAttributes)(bm),
          children: Rm("matchHistory:seeMore")
        })]
      })
    }

    function lm(mm) {
      let {
        texts: Hm,
        source: Um,
        now: Dm,
        onOpen: Pm
      } = mm;
      const {
        t: Lm
      } = (0, Am.I)(), [Fm, hm] = (0, dm.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [bm, Rm] = (0, dm.useState)({
        cursor: null,
        n: 0
      });
      return (0, dm.useEffect)((() => {
        let mm = !1;
        return hm((mm => ({
          ...mm,
          status: "loading"
        }))), Um.getPage(bm.cursor, xm.e).then((Hm => {
          mm || hm((mm => ({
            entries: null === bm.cursor ? Hm.entries : [...mm.entries, ...Hm.entries],
            cursor: Hm.cursor,
            status: "loaded",
            hidden: Hm.hidden
          })))
        }), (() => {
          mm || hm((mm => ({
            ...mm,
            status: "failed"
          })))
        })), () => {
          mm = !0
        }
      }), [Um, bm]), (0, am.jsxs)("div", {
        className: "MatchListPaged",
        children: [Fm.hidden && (0, am.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Hm.hidden
        }), !Fm.hidden && "loaded" === Fm.status && 0 === Fm.entries.length && (0, am.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Hm.empty
        }), (0, am.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [Fm.entries.map((mm => (0, am.jsx)(km, {
            entry: mm,
            now: Dm,
            onOpen: Pm
          }, mm.key))), "loading" === Fm.status && (0, am.jsx)(Im, {
            count: 0 === Fm.entries.length ? 5 : 2
          })]
        }), "failed" === Fm.status && (0, am.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Lm("matchHistory:loadFailed"), (0, am.jsx)(Bm.e, {
            onClick: () => {
              Rm({
                cursor: bm.cursor,
                n: bm.n + 1
              })
            },
            children: Lm("matchHistory:tryAgain")
          })]
        }), "loaded" === Fm.status && null !== Fm.cursor && (0, am.jsx)(Bm.e, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            Rm({
              cursor: Fm.cursor,
              n: bm.n + 1
            })
          },
          children: Lm("matchHistory:loadMore")
        })]
      })
    }

    function Im(mm) {
      let {
        count: Hm
      } = mm;
      return (0, am.jsx)(am.Fragment, {
        children: Array.from({
          length: Hm
        }, ((mm, Hm) => (0, am.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, Hm)))
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);