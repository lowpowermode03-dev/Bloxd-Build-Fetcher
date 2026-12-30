export const id = 189;
export const ids = [189];
export const modules = {
  10951: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => NK,
      e: () => bK
    });
    iK(10956);
    var pK = iK(59),
      aK = iK(1496),
      AK = iK(1854),
      XK = iK(1606),
      VK = iK(1340),
      rK = iK.n(VK),
      QK = iK(1974),
      WK = iK(1884),
      UK = iK(1988),
      vK = iK(10960),
      sK = iK(10985),
      jK = iK(11053),
      tK = iK(11062),
      RK = iK(1862),
      cK = iK(1368);

    function PK(KK) {
      let {
        className: wK
      } = KK;
      const {
        t: iK
      } = (0, aK.C)();
      return (0, cK.jsx)(RK.d, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, cK.jsx)("div", {
          className: "CircleInfoTooltip",
          children: iK("matchHistory:potgMeaning")
        }),
        children: (0, cK.jsx)("button", {
          type: "button",
          className: rK()("PotgTerm", wK),
          "aria-label": iK("matchHistory:potgMeaning"),
          children: iK("matchHistory:potg")
        })
      })
    }
    var uK = iK(11071);

    function YK(KK) {
      let {
        save: wK,
        game: iK,
        className: pK
      } = KK;
      const {
        t: AK
      } = (0, aK.C)(), {
        view: XK
      } = wK;
      return (0, cK.jsxs)(QK.h, {
        className: rK()("SaveMatchButton", pK, {
          Saved: XK.saved
        }),
        disabled: XK.disabled,
        loading: XK.loading,
        onClick: wK.save,
        analyticsClick: {
          id: "match_history.save",
          value: iK
        },
        children: [(0, cK.jsx)(WK.b, {
          name: "bookmark"
        }), " ", AK(XK.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function qK(KK) {
      let {
        source: wK,
        matchKey: iK,
        entry: AK,
        now: XK,
        goTo: VK
      } = KK;
      const {
        t: rK
      } = (0, aK.C)(), [WK, vK] = (0, pK.useState)({
        status: "loading"
      }), [sK, tK] = (0, pK.useState)(0);
      return (0, pK.useEffect)((() => {
        let KK = !1;
        return vK({
          status: "loading"
        }), wK.getReport(iK).then((wK => {
          KK || vK({
            status: "loaded",
            view: wK
          })
        }), (wK => {
          KK || vK({
            status: (0, jK.p)(wK) ? "gone" : "failed"
          })
        })), () => {
          KK = !0
        }
      }), [wK, iK, sK]), (0, cK.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === WK.status && (0, cK.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, cK.jsx)(UK.e, {})
        }), "gone" === WK.status && (0, cK.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: rK("matchHistory:matchGone")
        }), "failed" === WK.status && (0, cK.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [rK("matchHistory:reportFailed"), (0, cK.jsx)(QK.h, {
            onClick: () => {
              tK(sK + 1)
            },
            children: rK("matchHistory:tryAgain")
          })]
        }), "loaded" === WK.status && (0, cK.jsx)(gK, {
          view: WK.view,
          entry: AK,
          now: XK,
          goTo: VK,
          saver: wK.saver
        })]
      })
    }

    function gK(KK) {
      var wK;
      let {
        view: iK,
        entry: AK,
        now: XK,
        goTo: VK,
        saver: UK
      } = KK;
      const {
        t: RK,
        selectedLanguage: uK
      } = (0, aK.C)(), YK = (0, pK.useMemo)((() => (0, jK.h)(iK)), [iK]), [qK, gK] = (0, pK.useState)(!1), [LK, HK] = (0, pK.useState)(!1), [hK, NK] = (0, pK.useState)(null), bK = (0, jK.Q)(iK.key, null !== (wK = null === AK || void 0 === AK ? void 0 : AK.savedKey) && void 0 !== wK ? wK : null, (0, tK.l)()), CK = (0, jK.N)(iK.key, bK), DK = (0, jK.l)(iK.endedAt, null !== bK, XK) || (0, sK.g)(CK), JK = null !== UK ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", MK = (0, jK.w)(iK.game), OK = [null === MK ? iK.game : RK(MK), (0, aK.g)(uK.code, "matchHistory:title", iK.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, jK.c)(iK.lengthMs)].join(" \xb7 "), dK = YK.advanced.length > 0, fK = (0, jK.C)(iK), eK = (0, jK.s)(iK) ? QK.k : QK.h, oK = KK => {
        DK ? HK(!0) : VK((0, jK.G)(CK, iK.game, null === KK ? {
          from: "start",
          followEntityId: (0, jK.y)(iK)
        } : {
          from: "playOfTheGame",
          followEntityId: KK
        }))
      };
      return (0, cK.jsxs)(cK.Fragment, {
        children: [(0, cK.jsxs)("div", {
          className: rK()("MatchReportHeader", `Result-${YK.result}`),
          children: [(0, cK.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, cK.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: RK(vK.e[YK.result])
            }), (0, cK.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: OK
            }), null !== fK && (0, cK.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, cK.jsx)(WK.b, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, cK.jsx)(PK, {}), (0, cK.jsx)("span", {
                className: "MatchReportPotgName",
                children: fK
              })]
            })]
          }), (0, cK.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, cK.jsxs)(QK.h, {
              className: rK()("MatchReportAction", {
                Expired: DK
              }),
              onClick: () => {
                oK(null)
              },
              title: DK ? RK(JK) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: DK ? "expired" : iK.game
              },
              children: [(0, cK.jsx)(WK.b, {
                name: "play"
              }), " ", RK("matchHistory:watch")]
            }), null !== iK.potg && (0, cK.jsxs)(eK, {
              className: rK()("MatchReportAction", {
                Expired: DK
              }),
              onClick: () => {
                oK((0, jK.A)(iK))
              },
              title: RK(DK ? JK : "matchHistory:viewPotg"),
              ariaLabel: RK("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: DK ? "expired" : iK.game
              },
              children: [(0, cK.jsx)(WK.b, {
                name: "trophy"
              }), " ", RK("matchHistory:potg")]
            }), null !== UK && (null !== bK || !DK) && (0, cK.jsx)(IK, {
              saver: UK,
              matchKey: iK.key,
              game: iK.game,
              saved: null !== bK,
              onNote: NK
            }), dK && (0, cK.jsxs)(QK.h, {
              className: "MatchReportAction",
              onClick: () => {
                gK(!qK)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: qK ? "close" : "open"
              },
              children: [(0, cK.jsx)(WK.b, {
                name: qK ? "arrow-left" : "list"
              }), " ", RK(qK ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== hK && (0, cK.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: hK
          }), DK && LK && (0, cK.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: RK(JK)
          })]
        }), (0, cK.jsx)(vK.h, {
          report: iK.report,
          view: YK,
          advancedOpen: qK,
          lobbyOutfits: !1
        })]
      })
    }

    function IK(KK) {
      let {
        saver: wK,
        matchKey: iK,
        game: AK,
        saved: XK,
        onNote: VK
      } = KK;
      const rK = function(KK, wK, iK) {
        const {
          t: AK
        } = (0, aK.C)(), [XK, VK] = (0, pK.useState)(iK ? "saved" : "idle");
        (0, pK.useEffect)((() => {
          VK(iK ? "saved" : "idle")
        }), [iK]);
        const rK = (0, uK.f)(XK);
        return {
          view: rK,
          note: null === rK.note ? null : AK(rK.note.key),
          save: () => {
            VK("saving"), KK.save(wK).then((KK => {
              "ok" in KK ? (VK("saved"), (0, tK.b)(wK, KK.clip.key)) : "notPlayed" === KK.error ? VK("failed") : VK(KK.error)
            }))
          }
        }
      }(wK, iK, XK);
      return (0, pK.useEffect)((() => {
        VK(rK.note)
      }), [rK.note, VK]), (0, cK.jsx)(YK, {
        save: rK,
        game: AK,
        className: "MatchReportAction"
      })
    }
    var LK = iK(11075);
    const HK = "MatchHistoryPopup";

    function hK(KK) {
      let {
        name: wK,
        isOwnProfile: iK,
        source: AK,
        start: VK,
        goTo: rK,
        close: QK,
        back: WK
      } = KK;
      const {
        t: UK
      } = (0, aK.C)(), [vK, sK] = (0, pK.useState)("match" === VK.kind ? VK.entry : null), [jK] = (0, pK.useState)(Date.now), tK = "list" === VK.kind, RK = (0, pK.useRef)(null), PK = (0, pK.useRef)(0);
      (0, pK.useLayoutEffect)((() => {
        null !== RK.current && (RK.current.scrollTop = null === vK ? PK.current : 0)
      }), [vK]), WK.current = () => !(!tK || null === vK) && (sK(null), !0);
      return (0, cK.jsxs)(cK.Fragment, {
        children: [tK && null === vK && (0, cK.jsx)(XK.d, {
          children: UK("matchHistory:title")
        }), (0, cK.jsxs)("div", {
          ref: RK,
          className: "MatchHistoryOverlay",
          children: [tK && (0, cK.jsx)("div", {
            hidden: null !== vK,
            children: (0, cK.jsx)(LK.d, {
              texts: NK(UK, wK, iK),
              source: AK,
              now: jK,
              onOpen: KK => {
                var wK, iK;
                PK.current = null !== (wK = null === (iK = RK.current) || void 0 === iK ? void 0 : iK.scrollTop) && void 0 !== wK ? wK : 0, sK(KK)
              }
            })
          }), null !== vK && (0, cK.jsx)(qK, {
            source: AK,
            matchKey: vK.key,
            entry: vK,
            now: jK,
            goTo: KK => {
              QK(), rK(KK)
            }
          }, vK.key)]
        })]
      })
    }

    function NK(KK, wK, iK) {
      return {
        hidden: KK("matchHistory:hidden", {
          name: wK
        }),
        empty: KK(iK ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function bK(KK) {
      const wK = {
        current: () => !1
      };
      let iK = () => {};
      const pK = () => {
        wK.current() || iK()
      };
      AK.NotificationProvider.showCustomPopup({
        body: pK => (iK = pK, (0, cK.jsx)(hK, {
          ...KK,
          close: pK,
          back: wK
        })),
        middleScreenPopupClassName: HK,
        onExitButton: pK,
        dismiss: pK
      })
    }
  },
  11075: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => RK,
      g: () => tK
    });
    iK(10956);
    var pK = iK(59),
      aK = iK(11079),
      AK = iK(1496),
      XK = iK(2004),
      VK = iK(1974),
      rK = iK(1340),
      QK = iK.n(rK),
      WK = iK(1884),
      UK = iK(11053),
      vK = iK(11062),
      sK = iK(1368);

    function jK(KK) {
      var wK, iK, pK;
      let {
        entry: aK,
        now: VK,
        onOpen: rK
      } = KK;
      const {
        t: jK,
        selectedLanguage: tK
      } = (0, AK.C)(), RK = (0, UK.V)(aK, (0, vK.l)()), cK = (0, UK.e)(RK), PK = (0, AK.m)(tK.code, "homePage:profileTimeAgo"), uK = (0, UK.w)(RK.game), YK = [null === uK ? RK.game : jK(uK), jK("homePage:profileTimeAgo", {
        time: (0, UK.K)(PK, RK.endedAt, VK)
      }), (0, UK.c)(RK.lengthMs)].join(" \xb7 ");
      return (0, sK.jsxs)("button", {
        type: "button",
        className: QK()("MatchHistoryRow", `Result-${null!==(wK=cK.result)&&void 0!==wK?wK:"none"}`),
        onClick: () => {
          rK(RK)
        },
        ...(0, XK.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: RK.game
        }),
        children: [(0, sK.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, sK.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== cK.resultKey && (0, sK.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: jK(cK.resultKey)
            }), null !== cK.place && (0, sK.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: jK("matchHistory:place", {
                place: cK.place
              })
            }), null !== cK.teamColour && (0, sK.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": cK.teamColour
              },
              title: null !== (iK = cK.teamName) && void 0 !== iK ? iK : void 0,
              children: (0, sK.jsx)("span", {
                className: "VisuallyHidden",
                children: jK("matchHistory:teamName", {
                  team: cK.teamName
                })
              })
            }), null !== cK.award && (0, sK.jsx)("span", {
              className: QK()("PostMatchTag", `Tag-${cK.award}`),
              children: jK("mvp" === cK.award ? "postMatch:mvp" : "postMatch:svp")
            }), cK.potg && (0, sK.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: jK("matchHistory:potgMeaning"),
              children: [(0, sK.jsx)(WK.b, {
                name: "trophy"
              }), " ", jK("matchHistory:potg")]
            }), cK.left && (0, sK.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: jK("postMatch:left")
            }), cK.saved && (0, sK.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: jK("matchHistory:saved"),
              children: [(0, sK.jsx)(WK.b, {
                name: "bookmark"
              }), (0, sK.jsx)("span", {
                className: "VisuallyHidden",
                children: jK("matchHistory:saved")
              })]
            })]
          }), (0, sK.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: YK
          })]
        }), null !== cK.kd && (0, sK.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, sK.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [cK.kd.kills, " / ", cK.kd.deaths]
          }), (0, sK.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (pK = cK.kd.ratio) && void 0 !== pK ? pK : jK("matchHistory:perfectKd"), " ", jK("matchHistory:kd")]
          })]
        }), cK.stats.length > 0 && (0, sK.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: cK.stats.map((KK => (0, sK.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: jK(KK.labelKey),
            children: [(0, sK.jsx)(WK.b, {
              name: KK.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, sK.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: KK.value
            }), (0, sK.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: jK(KK.labelKey)
            }), (0, sK.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: jK(KK.shortLabelKey)
            })]
          }, KK.key)))
        })]
      })
    }

    function tK(KK) {
      let {
        className: wK,
        title: iK,
        texts: rK,
        source: QK,
        onOpen: WK,
        onSeeMore: UK,
        seeMoreAnalytics: vK
      } = KK;
      const {
        t: tK
      } = (0, AK.C)(), [RK, PK] = (0, pK.useState)({
        status: "loading"
      }), [uK, YK] = (0, pK.useState)(0), [qK, gK] = (0, pK.useState)(Date.now);
      (0, pK.useEffect)((() => {
        let KK = !1;
        return PK({
          status: "loading"
        }), QK.getPage(null, aK.e).then((wK => {
          KK || (gK(Date.now()), PK({
            status: "loaded",
            page: wK
          }))
        }), (wK => {
          console.warn(`Failed to load ${iK}`, wK), KK || PK({
            status: "failed"
          })
        })), () => {
          KK = !0
        }
      }), [QK, uK, iK]);
      const IK = "loaded" === RK.status ? RK.page : null;
      return (0, sK.jsxs)("div", {
        className: `ProfileMatchList ${wK}`,
        children: [(0, sK.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: iK
        }), !0 === (null === IK || void 0 === IK ? void 0 : IK.hidden) && (0, sK.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: rK.hidden
        }), null !== IK && !IK.hidden && 0 === IK.entries.length && (0, sK.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: rK.empty
        }), "failed" === RK.status && (0, sK.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [tK("matchHistory:loadFailed"), (0, sK.jsx)(VK.h, {
            onClick: () => {
              YK(uK + 1)
            },
            children: tK("matchHistory:tryAgain")
          })]
        }), ("loading" === RK.status || null !== IK && IK.entries.length > 0) && (0, sK.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === RK.status && (0, sK.jsx)(cK, {
            count: aK.e
          }), null === IK || void 0 === IK ? void 0 : IK.entries.slice(0, aK.e).map((KK => (0, sK.jsx)(jK, {
            entry: KK,
            now: qK,
            onOpen: WK
          }, KK.key)))]
        }), null !== IK && null !== IK.cursor && IK.entries.length > 0 && (0, sK.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: UK,
          ...(0, XK.getAnalyticsClickAttributes)(vK),
          children: tK("matchHistory:seeMore")
        })]
      })
    }

    function RK(KK) {
      let {
        texts: wK,
        source: iK,
        now: XK,
        onOpen: rK
      } = KK;
      const {
        t: QK
      } = (0, AK.C)(), [WK, UK] = (0, pK.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [vK, tK] = (0, pK.useState)({
        cursor: null,
        n: 0
      });
      return (0, pK.useEffect)((() => {
        let KK = !1;
        return UK((KK => ({
          ...KK,
          status: "loading"
        }))), iK.getPage(vK.cursor, aK.b).then((wK => {
          KK || UK((KK => ({
            entries: null === vK.cursor ? wK.entries : [...KK.entries, ...wK.entries],
            cursor: wK.cursor,
            status: "loaded",
            hidden: wK.hidden
          })))
        }), (() => {
          KK || UK((KK => ({
            ...KK,
            status: "failed"
          })))
        })), () => {
          KK = !0
        }
      }), [iK, vK]), (0, sK.jsxs)("div", {
        className: "MatchListPaged",
        children: [WK.hidden && (0, sK.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: wK.hidden
        }), !WK.hidden && "loaded" === WK.status && 0 === WK.entries.length && (0, sK.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: wK.empty
        }), (0, sK.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [WK.entries.map((KK => (0, sK.jsx)(jK, {
            entry: KK,
            now: XK,
            onOpen: rK
          }, KK.key))), "loading" === WK.status && (0, sK.jsx)(cK, {
            count: 0 === WK.entries.length ? 5 : 2
          })]
        }), "failed" === WK.status && (0, sK.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [QK("matchHistory:loadFailed"), (0, sK.jsx)(VK.h, {
            onClick: () => {
              tK({
                cursor: vK.cursor,
                n: vK.n + 1
              })
            },
            children: QK("matchHistory:tryAgain")
          })]
        }), "loaded" === WK.status && null !== WK.cursor && (0, sK.jsx)(VK.h, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            tK({
              cursor: WK.cursor,
              n: vK.n + 1
            })
          },
          children: QK("matchHistory:loadMore")
        })]
      })
    }

    function cK(KK) {
      let {
        count: wK
      } = KK;
      return (0, sK.jsx)(sK.Fragment, {
        children: Array.from({
          length: wK
        }, ((KK, wK) => (0, sK.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, wK)))
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);