export const id = 190;
export const ids = [190];
export const modules = {
  10819: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => rm,
      g: () => dm
    });
    Qm(10823);
    var am = Qm(54),
      Xm = Qm(1469),
      Om = Qm(1805),
      nm = Qm(1577),
      gm = Qm(1349),
      Ym = Qm.n(gm),
      cm = Qm(1934),
      Km = Qm(1835),
      ym = Qm(1949),
      em = Qm(10828),
      Fm = Qm(10855),
      bm = Qm(10923),
      Vm = Qm(10926),
      Dm = Qm(1809),
      um = Qm(1375);

    function Pm(mm) {
      let {
        className: xm
      } = mm;
      const {
        t: Qm
      } = (0, Xm.A)();
      return (0, um.jsx)(Dm.g, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, um.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Qm("matchHistory:potgMeaning")
        }),
        children: (0, um.jsx)("button", {
          type: "button",
          className: Ym()("PotgTerm", xm),
          "aria-label": Qm("matchHistory:potgMeaning"),
          children: Qm("matchHistory:potg")
        })
      })
    }
    var tm = Qm(10931);

    function Jm(mm) {
      let {
        save: xm,
        game: Qm,
        className: am
      } = mm;
      const {
        t: Om
      } = (0, Xm.A)(), {
        view: nm
      } = xm;
      return (0, um.jsxs)(cm.g, {
        className: Ym()("SaveMatchButton", am, {
          Saved: nm.saved
        }),
        disabled: nm.disabled,
        loading: nm.loading,
        onClick: xm.save,
        analyticsClick: {
          id: "match_history.save",
          value: Qm
        },
        children: [(0, um.jsx)(Km.d, {
          name: "bookmark"
        }), " ", Om(nm.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function Am(mm) {
      let {
        source: xm,
        matchKey: Qm,
        entry: Om,
        now: nm,
        goTo: gm
      } = mm;
      const {
        t: Ym
      } = (0, Xm.A)(), [Km, em] = (0, am.useState)({
        status: "loading"
      }), [Fm, Vm] = (0, am.useState)(0);
      return (0, am.useEffect)((() => {
        let mm = !1;
        return em({
          status: "loading"
        }), xm.getReport(Qm).then((xm => {
          mm || em({
            status: "loaded",
            view: xm
          })
        }), (xm => {
          mm || em({
            status: (0, bm.n)(xm) ? "gone" : "failed"
          })
        })), () => {
          mm = !0
        }
      }), [xm, Qm, Fm]), (0, um.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === Km.status && (0, um.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, um.jsx)(ym.c, {})
        }), "gone" === Km.status && (0, um.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: Ym("matchHistory:matchGone")
        }), "failed" === Km.status && (0, um.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [Ym("matchHistory:reportFailed"), (0, um.jsx)(cm.g, {
            onClick: () => {
              Vm(Fm + 1)
            },
            children: Ym("matchHistory:tryAgain")
          })]
        }), "loaded" === Km.status && (0, um.jsx)(Zm, {
          view: Km.view,
          entry: Om,
          now: nm,
          goTo: gm,
          saver: xm.saver
        })]
      })
    }

    function Zm(mm) {
      var xm;
      let {
        view: Qm,
        entry: Om,
        now: nm,
        goTo: gm,
        saver: ym
      } = mm;
      const {
        t: Dm,
        selectedLanguage: tm
      } = (0, Xm.A)(), Jm = (0, am.useMemo)((() => (0, bm.h)(Qm)), [Qm]), [Am, Zm] = (0, am.useState)(!1), [om, Sm] = (0, am.useState)(!1), [Tm, rm] = (0, am.useState)(null), dm = (0, bm.O)(Qm.key, null !== (xm = null === Om || void 0 === Om ? void 0 : Om.savedKey) && void 0 !== xm ? xm : null, (0, Vm.o)()), sm = (0, bm.K)(Qm.key, dm), Gm = (0, bm.l)(Qm.endedAt, null !== dm, nm) || (0, Fm.g)(sm), fm = null !== ym ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", hm = (0, bm.u)(Qm.game), Um = [null === hm ? Qm.game : Dm(hm), (0, Xm.f)(tm.code, "matchHistory:title", Qm.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, bm.c)(Qm.lengthMs)].join(" \xb7 "), Nm = Jm.advanced.length > 0, wm = (0, bm.C)(Qm), Im = (0, bm.r)(Qm) ? cm.l : cm.g, Em = mm => {
        Gm ? Sm(!0) : gm((0, bm.E)(sm, Qm.game, null === mm ? {
          from: "start",
          followEntityId: (0, bm.w)(Qm)
        } : {
          from: "playOfTheGame",
          followEntityId: mm
        }))
      };
      return (0, um.jsxs)(um.Fragment, {
        children: [(0, um.jsxs)("div", {
          className: Ym()("MatchReportHeader", `Result-${Jm.result}`),
          children: [(0, um.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, um.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: Dm(em.d[Jm.result])
            }), (0, um.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: Um
            }), null !== wm && (0, um.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, um.jsx)(Km.d, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, um.jsx)(Pm, {}), (0, um.jsx)("span", {
                className: "MatchReportPotgName",
                children: wm
              })]
            })]
          }), (0, um.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, um.jsxs)(cm.g, {
              className: Ym()("MatchReportAction", {
                Expired: Gm
              }),
              onClick: () => {
                Em(null)
              },
              title: Gm ? Dm(fm) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: Gm ? "expired" : Qm.game
              },
              children: [(0, um.jsx)(Km.d, {
                name: "play"
              }), " ", Dm("matchHistory:watch")]
            }), null !== Qm.potg && (0, um.jsxs)(Im, {
              className: Ym()("MatchReportAction", {
                Expired: Gm
              }),
              onClick: () => {
                Em((0, bm.z)(Qm))
              },
              title: Dm(Gm ? fm : "matchHistory:viewPotg"),
              ariaLabel: Dm("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: Gm ? "expired" : Qm.game
              },
              children: [(0, um.jsx)(Km.d, {
                name: "trophy"
              }), " ", Dm("matchHistory:potg")]
            }), null !== ym && (null !== dm || !Gm) && (0, um.jsx)(km, {
              saver: ym,
              matchKey: Qm.key,
              game: Qm.game,
              saved: null !== dm,
              onNote: rm
            }), Nm && (0, um.jsxs)(cm.g, {
              className: "MatchReportAction",
              onClick: () => {
                Zm(!Am)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: Am ? "close" : "open"
              },
              children: [(0, um.jsx)(Km.d, {
                name: Am ? "arrow-left" : "list"
              }), " ", Dm(Am ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== Tm && (0, um.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Tm
          }), Gm && om && (0, um.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Dm(fm)
          })]
        }), (0, um.jsx)(em.f, {
          report: Qm.report,
          view: Jm,
          advancedOpen: Am,
          lobbyOutfits: !1
        })]
      })
    }

    function km(mm) {
      let {
        saver: xm,
        matchKey: Qm,
        game: Om,
        saved: nm,
        onNote: gm
      } = mm;
      const Ym = function(mm, xm, Qm) {
        const {
          t: Om
        } = (0, Xm.A)(), [nm, gm] = (0, am.useState)(Qm ? "saved" : "idle");
        (0, am.useEffect)((() => {
          gm(Qm ? "saved" : "idle")
        }), [Qm]);
        const Ym = (0, tm.f)(nm);
        return {
          view: Ym,
          note: null === Ym.note ? null : Om(Ym.note.key),
          save: () => {
            gm("saving"), mm.save(xm).then((mm => {
              "ok" in mm ? (gm("saved"), (0, Vm.d)(xm, mm.clip.key)) : "notPlayed" === mm.error ? gm("failed") : gm(mm.error)
            }))
          }
        }
      }(xm, Qm, nm);
      return (0, am.useEffect)((() => {
        gm(Ym.note)
      }), [Ym.note, gm]), (0, um.jsx)(Jm, {
        save: Ym,
        game: Om,
        className: "MatchReportAction"
      })
    }
    var om = Qm(10935);
    const Sm = "MatchHistoryPopup";

    function Tm(mm) {
      let {
        name: xm,
        isOwnProfile: Qm,
        source: Om,
        start: gm,
        goTo: Ym,
        close: cm,
        back: Km
      } = mm;
      const {
        t: ym
      } = (0, Xm.A)(), [em, Fm] = (0, am.useState)("match" === gm.kind ? gm.entry : null), [bm] = (0, am.useState)(Date.now), Vm = "list" === gm.kind, Dm = (0, am.useRef)(null), Pm = (0, am.useRef)(0);
      (0, am.useLayoutEffect)((() => {
        null !== Dm.current && (Dm.current.scrollTop = null === em ? Pm.current : 0)
      }), [em]), Km.current = () => !(!Vm || null === em) && (Fm(null), !0);
      return (0, um.jsxs)(um.Fragment, {
        children: [Vm && null === em && (0, um.jsx)(nm.c, {
          children: ym("matchHistory:title")
        }), (0, um.jsxs)("div", {
          ref: Dm,
          className: "MatchHistoryOverlay",
          children: [Vm && (0, um.jsx)("div", {
            hidden: null !== em,
            children: (0, um.jsx)(om.e, {
              texts: rm(ym, xm, Qm),
              source: Om,
              now: bm,
              onOpen: mm => {
                var xm, Qm;
                Pm.current = null !== (xm = null === (Qm = Dm.current) || void 0 === Qm ? void 0 : Qm.scrollTop) && void 0 !== xm ? xm : 0, Fm(mm)
              }
            })
          }), null !== em && (0, um.jsx)(Am, {
            source: Om,
            matchKey: em.key,
            entry: em,
            now: bm,
            goTo: mm => {
              cm(), Ym(mm)
            }
          }, em.key)]
        })]
      })
    }

    function rm(mm, xm, Qm) {
      return {
        hidden: mm("matchHistory:hidden", {
          name: xm
        }),
        empty: mm(Qm ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function dm(mm) {
      const xm = {
        current: () => !1
      };
      let Qm = () => {};
      const am = () => {
        xm.current() || Qm()
      };
      Om.NotificationProvider.showCustomPopup({
        body: am => (Qm = am, (0, um.jsx)(Tm, {
          ...mm,
          close: am,
          back: xm
        })),
        middleScreenPopupClassName: Sm,
        onExitButton: am,
        dismiss: am
      })
    }
  },
  10935: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Dm,
      i: () => Vm
    });
    Qm(10823);
    var am = Qm(54),
      Xm = Qm(10940),
      Om = Qm(1469),
      nm = Qm(1969),
      gm = Qm(1934),
      Ym = Qm(1349),
      cm = Qm.n(Ym),
      Km = Qm(1835),
      ym = Qm(10923),
      em = Qm(10926),
      Fm = Qm(1375);

    function bm(mm) {
      var xm, Qm, am;
      let {
        entry: Xm,
        now: gm,
        onOpen: Ym
      } = mm;
      const {
        t: bm,
        selectedLanguage: Vm
      } = (0, Om.A)(), Dm = (0, ym.U)(Xm, (0, em.o)()), um = (0, ym.e)(Dm), Pm = (0, Om.n)(Vm.code, "homePage:profileTimeAgo"), tm = (0, ym.u)(Dm.game), Jm = [null === tm ? Dm.game : bm(tm), bm("homePage:profileTimeAgo", {
        time: (0, ym.H)(Pm, Dm.endedAt, gm)
      }), (0, ym.c)(Dm.lengthMs)].join(" \xb7 ");
      return (0, Fm.jsxs)("button", {
        type: "button",
        className: cm()("MatchHistoryRow", `Result-${null!==(xm=um.result)&&void 0!==xm?xm:"none"}`),
        onClick: () => {
          Ym(Dm)
        },
        ...(0, nm.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: Dm.game
        }),
        children: [(0, Fm.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, Fm.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== um.resultKey && (0, Fm.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: bm(um.resultKey)
            }), null !== um.place && (0, Fm.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: bm("matchHistory:place", {
                place: um.place
              })
            }), null !== um.teamColour && (0, Fm.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": um.teamColour
              },
              title: null !== (Qm = um.teamName) && void 0 !== Qm ? Qm : void 0,
              children: (0, Fm.jsx)("span", {
                className: "VisuallyHidden",
                children: bm("matchHistory:teamName", {
                  team: um.teamName
                })
              })
            }), null !== um.award && (0, Fm.jsx)("span", {
              className: cm()("PostMatchTag", `Tag-${um.award}`),
              children: bm("mvp" === um.award ? "postMatch:mvp" : "postMatch:svp")
            }), um.potg && (0, Fm.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: bm("matchHistory:potgMeaning"),
              children: [(0, Fm.jsx)(Km.d, {
                name: "trophy"
              }), " ", bm("matchHistory:potg")]
            }), um.left && (0, Fm.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: bm("postMatch:left")
            }), um.saved && (0, Fm.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: bm("matchHistory:saved"),
              children: [(0, Fm.jsx)(Km.d, {
                name: "bookmark"
              }), (0, Fm.jsx)("span", {
                className: "VisuallyHidden",
                children: bm("matchHistory:saved")
              })]
            })]
          }), (0, Fm.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: Jm
          })]
        }), null !== um.kd && (0, Fm.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, Fm.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [um.kd.kills, " / ", um.kd.deaths]
          }), (0, Fm.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (am = um.kd.ratio) && void 0 !== am ? am : bm("matchHistory:perfectKd"), " ", bm("matchHistory:kd")]
          })]
        }), um.stats.length > 0 && (0, Fm.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: um.stats.map((mm => (0, Fm.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: bm(mm.labelKey),
            children: [(0, Fm.jsx)(Km.d, {
              name: mm.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, Fm.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: mm.value
            }), (0, Fm.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: bm(mm.labelKey)
            }), (0, Fm.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: bm(mm.shortLabelKey)
            })]
          }, mm.key)))
        })]
      })
    }

    function Vm(mm) {
      let {
        className: xm,
        title: Qm,
        texts: Ym,
        source: cm,
        onOpen: Km,
        onSeeMore: ym,
        seeMoreAnalytics: em
      } = mm;
      const {
        t: Vm
      } = (0, Om.A)(), [Dm, Pm] = (0, am.useState)({
        status: "loading"
      }), [tm, Jm] = (0, am.useState)(0), [Am, Zm] = (0, am.useState)(Date.now);
      (0, am.useEffect)((() => {
        let mm = !1;
        return Pm({
          status: "loading"
        }), cm.getPage(null, Xm.d).then((xm => {
          mm || (Zm(Date.now()), Pm({
            status: "loaded",
            page: xm
          }))
        }), (xm => {
          console.warn(`Failed to load ${Qm}`, xm), mm || Pm({
            status: "failed"
          })
        })), () => {
          mm = !0
        }
      }), [cm, tm, Qm]);
      const km = "loaded" === Dm.status ? Dm.page : null;
      return (0, Fm.jsxs)("div", {
        className: `ProfileMatchList ${xm}`,
        children: [(0, Fm.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Qm
        }), !0 === (null === km || void 0 === km ? void 0 : km.hidden) && (0, Fm.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Ym.hidden
        }), null !== km && !km.hidden && 0 === km.entries.length && (0, Fm.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Ym.empty
        }), "failed" === Dm.status && (0, Fm.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Vm("matchHistory:loadFailed"), (0, Fm.jsx)(gm.g, {
            onClick: () => {
              Jm(tm + 1)
            },
            children: Vm("matchHistory:tryAgain")
          })]
        }), ("loading" === Dm.status || null !== km && km.entries.length > 0) && (0, Fm.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === Dm.status && (0, Fm.jsx)(um, {
            count: Xm.d
          }), null === km || void 0 === km ? void 0 : km.entries.slice(0, Xm.d).map((mm => (0, Fm.jsx)(bm, {
            entry: mm,
            now: Am,
            onOpen: Km
          }, mm.key)))]
        }), null !== km && null !== km.cursor && km.entries.length > 0 && (0, Fm.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: ym,
          ...(0, nm.getAnalyticsClickAttributes)(em),
          children: Vm("matchHistory:seeMore")
        })]
      })
    }

    function Dm(mm) {
      let {
        texts: xm,
        source: Qm,
        now: nm,
        onOpen: Ym
      } = mm;
      const {
        t: cm
      } = (0, Om.A)(), [Km, ym] = (0, am.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [em, Vm] = (0, am.useState)({
        cursor: null,
        n: 0
      });
      return (0, am.useEffect)((() => {
        let mm = !1;
        return ym((mm => ({
          ...mm,
          status: "loading"
        }))), Qm.getPage(em.cursor, Xm.b).then((xm => {
          mm || ym((mm => ({
            entries: null === em.cursor ? xm.entries : [...mm.entries, ...xm.entries],
            cursor: xm.cursor,
            status: "loaded",
            hidden: xm.hidden
          })))
        }), (() => {
          mm || ym((mm => ({
            ...mm,
            status: "failed"
          })))
        })), () => {
          mm = !0
        }
      }), [Qm, em]), (0, Fm.jsxs)("div", {
        className: "MatchListPaged",
        children: [Km.hidden && (0, Fm.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: xm.hidden
        }), !Km.hidden && "loaded" === Km.status && 0 === Km.entries.length && (0, Fm.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: xm.empty
        }), (0, Fm.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [Km.entries.map((mm => (0, Fm.jsx)(bm, {
            entry: mm,
            now: nm,
            onOpen: Ym
          }, mm.key))), "loading" === Km.status && (0, Fm.jsx)(um, {
            count: 0 === Km.entries.length ? 5 : 2
          })]
        }), "failed" === Km.status && (0, Fm.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [cm("matchHistory:loadFailed"), (0, Fm.jsx)(gm.g, {
            onClick: () => {
              Vm({
                cursor: em.cursor,
                n: em.n + 1
              })
            },
            children: cm("matchHistory:tryAgain")
          })]
        }), "loaded" === Km.status && null !== Km.cursor && (0, Fm.jsx)(gm.g, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            Vm({
              cursor: Km.cursor,
              n: em.n + 1
            })
          },
          children: cm("matchHistory:loadMore")
        })]
      })
    }

    function um(mm) {
      let {
        count: xm
      } = mm;
      return (0, Fm.jsx)(Fm.Fragment, {
        children: Array.from({
          length: xm
        }, ((mm, xm) => (0, Fm.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, xm)))
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);