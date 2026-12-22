export const id = 186;
export const ids = [186];
export const modules = {
  9892: (II, LI, eI) => {
    eI.d(LI, {
      c: () => WI,
      d: () => FI
    });
    eI(9900);
    var AI = eI(73),
      XI = eI(1438),
      aI = eI(1736),
      KI = eI(1559),
      SI = eI(1309),
      fI = eI.n(SI),
      GI = eI(1853),
      uI = eI(1771),
      yI = eI(1864),
      TI = eI(9903),
      HI = eI(9928),
      vI = eI(9974),
      cI = eI(9979),
      JI = eI(1745),
      BI = eI(1336);

    function hI(II) {
      let {
        className: LI
      } = II;
      const {
        t: eI
      } = (0, XI.C)();
      return (0, BI.jsx)(JI.c, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, BI.jsx)("div", {
          className: "CircleInfoTooltip",
          children: eI("matchHistory:potgMeaning")
        }),
        children: (0, BI.jsx)("button", {
          type: "button",
          className: fI()("PotgTerm", LI),
          "aria-label": eI("matchHistory:potgMeaning"),
          children: eI("matchHistory:potg")
        })
      })
    }
    var pI = eI(9985);

    function zI(II) {
      let {
        save: LI,
        game: eI,
        className: AI
      } = II;
      const {
        t: aI
      } = (0, XI.C)(), {
        view: KI
      } = LI;
      return (0, BI.jsxs)(GI.g, {
        className: fI()("SaveMatchButton", AI, {
          Saved: KI.saved
        }),
        disabled: KI.disabled,
        loading: KI.loading,
        onClick: LI.save,
        analyticsClick: {
          id: "match_history.save",
          value: eI
        },
        children: [(0, BI.jsx)(uI.d, {
          name: "bookmark"
        }), " ", aI(KI.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function dI(II) {
      let {
        source: LI,
        matchKey: eI,
        entry: aI,
        now: KI,
        goTo: SI
      } = II;
      const {
        t: fI
      } = (0, XI.C)(), [uI, TI] = (0, AI.useState)({
        status: "loading"
      }), [HI, cI] = (0, AI.useState)(0);
      return (0, AI.useEffect)((() => {
        let II = !1;
        return TI({
          status: "loading"
        }), LI.getReport(eI).then((LI => {
          II || TI({
            status: "loaded",
            view: LI
          })
        }), (LI => {
          II || TI({
            status: (0, vI.p)(LI) ? "gone" : "failed"
          })
        })), () => {
          II = !0
        }
      }), [LI, eI, HI]), (0, BI.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === uI.status && (0, BI.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, BI.jsx)(yI.e, {})
        }), "gone" === uI.status && (0, BI.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: fI("matchHistory:matchGone")
        }), "failed" === uI.status && (0, BI.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [fI("matchHistory:reportFailed"), (0, BI.jsx)(GI.g, {
            onClick: () => {
              cI(HI + 1)
            },
            children: fI("matchHistory:tryAgain")
          })]
        }), "loaded" === uI.status && (0, BI.jsx)(CI, {
          view: uI.view,
          entry: aI,
          now: KI,
          goTo: SI,
          saver: LI.saver
        })]
      })
    }

    function CI(II) {
      var LI;
      let {
        view: eI,
        entry: aI,
        now: KI,
        goTo: SI,
        saver: yI
      } = II;
      const {
        t: JI,
        selectedLanguage: pI
      } = (0, XI.C)(), zI = (0, AI.useMemo)((() => (0, vI.j)(eI)), [eI]), [dI, CI] = (0, AI.useState)(!1), [mI, UI] = (0, AI.useState)(!1), [sI, WI] = (0, AI.useState)(null), FI = (0, vI.C)(eI.key, null !== (LI = null === aI || void 0 === aI ? void 0 : aI.savedKey) && void 0 !== LI ? LI : null, (0, cI.p)()), lI = (0, vI.z)(eI.key, FI), nI = (0, vI.n)(eI.endedAt, null !== FI, KI) || (0, HI.f)(lI), DI = null !== yI ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", OI = (0, vI.t)(eI.game), MI = [null === OI ? eI.game : JI(OI), (0, XI.c)(pI.code, "matchHistory:title", eI.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, vI.c)(eI.lengthMs)].join(" \xb7 "), NI = zI.advanced.length > 0, ZI = (0, vI.v)(eI), jI = (0, vI.s)(eI) ? GI.k : GI.g, QI = II => {
        nI ? UI(!0) : SI((0, vI.x)(lI, eI.game, II))
      };
      return (0, BI.jsxs)(BI.Fragment, {
        children: [(0, BI.jsxs)("div", {
          className: fI()("MatchReportHeader", `Result-${zI.result}`),
          children: [(0, BI.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, BI.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: JI(TI.e[zI.result])
            }), (0, BI.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: MI
            }), null !== ZI && (0, BI.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, BI.jsx)(uI.d, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, BI.jsx)(hI, {}), (0, BI.jsx)("span", {
                className: "MatchReportPotgName",
                children: ZI
              })]
            })]
          }), (0, BI.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, BI.jsxs)(GI.g, {
              className: fI()("MatchReportAction", {
                Expired: nI
              }),
              onClick: () => {
                QI(null)
              },
              title: nI ? JI(DI) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: nI ? "expired" : eI.game
              },
              children: [(0, BI.jsx)(uI.d, {
                name: "play"
              }), " ", JI("matchHistory:watch")]
            }), null !== eI.potg && (0, BI.jsxs)(jI, {
              className: fI()("MatchReportAction", {
                Expired: nI
              }),
              onClick: () => {
                QI((0, vI.u)(eI))
              },
              title: JI(nI ? DI : "matchHistory:viewPotg"),
              ariaLabel: JI("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: nI ? "expired" : eI.game
              },
              children: [(0, BI.jsx)(uI.d, {
                name: "trophy"
              }), " ", JI("matchHistory:potg")]
            }), null !== yI && (null !== FI || !nI) && (0, BI.jsx)(wI, {
              saver: yI,
              matchKey: eI.key,
              game: eI.game,
              saved: null !== FI,
              onNote: WI
            }), NI && (0, BI.jsxs)(GI.g, {
              className: "MatchReportAction",
              onClick: () => {
                CI(!dI)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: dI ? "close" : "open"
              },
              children: [(0, BI.jsx)(uI.d, {
                name: dI ? "arrow-left" : "list"
              }), " ", JI(dI ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== sI && (0, BI.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: sI
          }), nI && mI && (0, BI.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: JI(DI)
          })]
        }), (0, BI.jsx)(TI.f, {
          report: eI.report,
          view: zI,
          advancedOpen: dI,
          lobbyOutfits: !1
        })]
      })
    }

    function wI(II) {
      let {
        saver: LI,
        matchKey: eI,
        game: aI,
        saved: KI,
        onNote: SI
      } = II;
      const fI = function(II, LI, eI) {
        const {
          t: aI
        } = (0, XI.C)(), [KI, SI] = (0, AI.useState)(eI ? "saved" : "idle");
        (0, AI.useEffect)((() => {
          SI(eI ? "saved" : "idle")
        }), [eI]);
        const fI = (0, pI.d)(KI);
        return {
          view: fI,
          note: null === fI.note ? null : aI(fI.note.key),
          save: () => {
            SI("saving"), II.save(LI).then((II => {
              "ok" in II ? (SI("saved"), (0, cI.b)(LI, II.clip.key)) : "notPlayed" === II.error ? SI("failed") : SI(II.error)
            }))
          }
        }
      }(LI, eI, KI);
      return (0, AI.useEffect)((() => {
        SI(fI.note)
      }), [fI.note, SI]), (0, BI.jsx)(zI, {
        save: fI,
        game: aI,
        className: "MatchReportAction"
      })
    }
    var mI = eI(9994);
    const UI = "MatchHistoryPopup";

    function sI(II) {
      let {
        name: LI,
        isOwnProfile: eI,
        source: aI,
        start: SI,
        goTo: fI,
        close: GI,
        back: uI
      } = II;
      const {
        t: yI
      } = (0, XI.C)(), [TI, HI] = (0, AI.useState)("match" === SI.kind ? SI.entry : null), [vI] = (0, AI.useState)(Date.now), cI = "list" === SI.kind, JI = (0, AI.useRef)(null), hI = (0, AI.useRef)(0);
      (0, AI.useLayoutEffect)((() => {
        null !== JI.current && (JI.current.scrollTop = null === TI ? hI.current : 0)
      }), [TI]), uI.current = () => !(!cI || null === TI) && (HI(null), !0);
      return (0, BI.jsxs)("div", {
        ref: JI,
        className: "MatchHistoryOverlay",
        children: [cI && (0, BI.jsxs)("div", {
          className: "MatchHistoryOverlayList",
          hidden: null !== TI,
          children: [(0, BI.jsx)(KI.c, {
            children: yI("matchHistory:title")
          }), (0, BI.jsx)(mI.e, {
            texts: WI(yI, LI, eI),
            source: aI,
            now: vI,
            onOpen: II => {
              var LI, eI;
              hI.current = null !== (LI = null === (eI = JI.current) || void 0 === eI ? void 0 : eI.scrollTop) && void 0 !== LI ? LI : 0, HI(II)
            }
          })]
        }), null !== TI && (0, BI.jsx)(dI, {
          source: aI,
          matchKey: TI.key,
          entry: TI,
          now: vI,
          goTo: II => {
            GI(), fI(II)
          }
        }, TI.key)]
      })
    }

    function WI(II, LI, eI) {
      return {
        hidden: II("matchHistory:hidden", {
          name: LI
        }),
        empty: II(eI ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function FI(II) {
      const LI = {
        current: () => !1
      };
      let eI = () => {};
      const AI = () => {
        LI.current() || eI()
      };
      aI.NotificationProvider.showCustomPopup({
        body: AI => (eI = AI, (0, BI.jsx)(sI, {
          ...II,
          close: AI,
          back: LI
        })),
        middleScreenPopupClassName: UI,
        onExitButton: AI,
        dismiss: AI
      })
    }
  },
  9994: (II, LI, eI) => {
    eI.d(LI, {
      e: () => JI,
      g: () => cI
    });
    eI(9900);
    var AI = eI(73),
      XI = eI(9996),
      aI = eI(1438),
      KI = eI(1887),
      SI = eI(1853),
      fI = eI(1309),
      GI = eI.n(fI),
      uI = eI(1771),
      yI = eI(9974),
      TI = eI(9979),
      HI = eI(1336);

    function vI(II) {
      var LI, eI, AI;
      let {
        entry: XI,
        now: SI,
        onOpen: fI
      } = II;
      const {
        t: vI,
        selectedLanguage: cI
      } = (0, aI.C)(), JI = (0, yI.H)(XI, (0, TI.p)()), BI = (0, yI.g)(JI), hI = (0, aI.o)(cI.code, "homePage:profileTimeAgo"), pI = (0, yI.t)(JI.game), zI = [null === pI ? JI.game : vI(pI), vI("homePage:profileTimeAgo", {
        time: (0, yI.y)(hI, JI.endedAt, SI)
      }), (0, yI.c)(JI.lengthMs)].join(" \xb7 ");
      return (0, HI.jsxs)("button", {
        type: "button",
        className: GI()("MatchHistoryRow", `Result-${null!==(LI=BI.result)&&void 0!==LI?LI:"none"}`),
        onClick: () => {
          fI(JI)
        },
        ...(0, KI.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: JI.game
        }),
        children: [(0, HI.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, HI.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== BI.resultKey && (0, HI.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: vI(BI.resultKey)
            }), null !== BI.place && (0, HI.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: vI("matchHistory:place", {
                place: BI.place
              })
            }), null !== BI.teamColour && (0, HI.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": BI.teamColour
              },
              title: null !== (eI = BI.teamName) && void 0 !== eI ? eI : void 0,
              children: (0, HI.jsx)("span", {
                className: "VisuallyHidden",
                children: vI("matchHistory:teamName", {
                  team: BI.teamName
                })
              })
            }), null !== BI.award && (0, HI.jsx)("span", {
              className: GI()("PostMatchTag", `Tag-${BI.award}`),
              children: vI("mvp" === BI.award ? "postMatch:mvp" : "postMatch:svp")
            }), BI.potg && (0, HI.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: vI("matchHistory:potgMeaning"),
              children: [(0, HI.jsx)(uI.d, {
                name: "trophy"
              }), " ", vI("matchHistory:potg")]
            }), BI.left && (0, HI.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: vI("postMatch:left")
            }), BI.saved && (0, HI.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: vI("matchHistory:saved"),
              children: [(0, HI.jsx)(uI.d, {
                name: "bookmark"
              }), (0, HI.jsx)("span", {
                className: "VisuallyHidden",
                children: vI("matchHistory:saved")
              })]
            })]
          }), (0, HI.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: zI
          })]
        }), null !== BI.kd && (0, HI.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, HI.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [BI.kd.kills, " / ", BI.kd.deaths]
          }), (0, HI.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (AI = BI.kd.ratio) && void 0 !== AI ? AI : vI("matchHistory:perfectKd"), " ", vI("matchHistory:kd")]
          })]
        }), BI.stats.length > 0 && (0, HI.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: BI.stats.map((II => (0, HI.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: vI(II.labelKey),
            children: [(0, HI.jsx)(uI.d, {
              name: II.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, HI.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: II.value
            }), (0, HI.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: vI(II.labelKey)
            }), (0, HI.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: vI(II.shortLabelKey)
            })]
          }, II.key)))
        })]
      })
    }

    function cI(II) {
      let {
        className: LI,
        title: eI,
        texts: fI,
        source: GI,
        onOpen: uI,
        onSeeMore: yI,
        seeMoreAnalytics: TI
      } = II;
      const {
        t: cI
      } = (0, aI.C)(), [JI, hI] = (0, AI.useState)({
        status: "loading"
      }), [pI, zI] = (0, AI.useState)(0), [dI, CI] = (0, AI.useState)(Date.now);
      (0, AI.useEffect)((() => {
        let II = !1;
        return hI({
          status: "loading"
        }), GI.getPage(null, XI.c).then((LI => {
          II || (CI(Date.now()), hI({
            status: "loaded",
            page: LI
          }))
        }), (LI => {
          console.warn(`Failed to load ${eI}`, LI), II || hI({
            status: "failed"
          })
        })), () => {
          II = !0
        }
      }), [GI, pI, eI]);
      const wI = "loaded" === JI.status ? JI.page : null;
      return (0, HI.jsxs)("div", {
        className: `ProfileMatchList ${LI}`,
        children: [(0, HI.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: eI
        }), !0 === (null === wI || void 0 === wI ? void 0 : wI.hidden) && (0, HI.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: fI.hidden
        }), null !== wI && !wI.hidden && 0 === wI.entries.length && (0, HI.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: fI.empty
        }), "failed" === JI.status && (0, HI.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [cI("matchHistory:loadFailed"), (0, HI.jsx)(SI.g, {
            onClick: () => {
              zI(pI + 1)
            },
            children: cI("matchHistory:tryAgain")
          })]
        }), ("loading" === JI.status || null !== wI && wI.entries.length > 0) && (0, HI.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === JI.status && (0, HI.jsx)(BI, {
            count: XI.c
          }), null === wI || void 0 === wI ? void 0 : wI.entries.slice(0, XI.c).map((II => (0, HI.jsx)(vI, {
            entry: II,
            now: dI,
            onOpen: uI
          }, II.key)))]
        }), null !== wI && null !== wI.cursor && wI.entries.length > 0 && (0, HI.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: yI,
          ...(0, KI.getAnalyticsClickAttributes)(TI),
          children: cI("matchHistory:seeMore")
        })]
      })
    }

    function JI(II) {
      let {
        texts: LI,
        source: eI,
        now: KI,
        onOpen: fI
      } = II;
      const {
        t: GI
      } = (0, aI.C)(), [uI, yI] = (0, AI.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [TI, cI] = (0, AI.useState)({
        cursor: null,
        n: 0
      });
      return (0, AI.useEffect)((() => {
        let II = !1;
        return yI((II => ({
          ...II,
          status: "loading"
        }))), eI.getPage(TI.cursor, XI.b).then((LI => {
          II || yI((II => ({
            entries: null === TI.cursor ? LI.entries : [...II.entries, ...LI.entries],
            cursor: LI.cursor,
            status: "loaded",
            hidden: LI.hidden
          })))
        }), (() => {
          II || yI((II => ({
            ...II,
            status: "failed"
          })))
        })), () => {
          II = !0
        }
      }), [eI, TI]), (0, HI.jsxs)("div", {
        className: "MatchListPaged",
        children: [uI.hidden && (0, HI.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: LI.hidden
        }), !uI.hidden && "loaded" === uI.status && 0 === uI.entries.length && (0, HI.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: LI.empty
        }), (0, HI.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [uI.entries.map((II => (0, HI.jsx)(vI, {
            entry: II,
            now: KI,
            onOpen: fI
          }, II.key))), "loading" === uI.status && (0, HI.jsx)(BI, {
            count: 0 === uI.entries.length ? 5 : 2
          })]
        }), "failed" === uI.status && (0, HI.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [GI("matchHistory:loadFailed"), (0, HI.jsx)(SI.g, {
            onClick: () => {
              cI({
                cursor: TI.cursor,
                n: TI.n + 1
              })
            },
            children: GI("matchHistory:tryAgain")
          })]
        }), "loaded" === uI.status && null !== uI.cursor && (0, HI.jsx)(SI.g, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            cI({
              cursor: uI.cursor,
              n: TI.n + 1
            })
          },
          children: GI("matchHistory:loadMore")
        })]
      })
    }

    function BI(II) {
      let {
        count: LI
      } = II;
      return (0, HI.jsx)(HI.Fragment, {
        children: Array.from({
          length: LI
        }, ((II, LI) => (0, HI.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, LI)))
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);