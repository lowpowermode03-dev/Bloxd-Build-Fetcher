export const id = 187;
export const ids = [187];
export const modules = {
  10169: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => pV,
      h: () => aV
    });
    FV(10176);
    var kV = FV(76),
      iV = FV(1565),
      lV = FV(1863),
      fV = FV(1683),
      KV = FV(1414),
      yV = FV.n(KV),
      IV = FV(1979),
      dV = FV(1897),
      XV = FV(1988),
      MV = FV(10184),
      LV = FV(10200),
      jV = FV(10237),
      RV = FV(10242),
      eV = FV(1878),
      gV = FV(1444);

    function YV(VV) {
      let {
        className: GV
      } = VV;
      const {
        t: FV
      } = (0, iV.D)();
      return (0, gV.jsx)(eV.i, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, gV.jsx)("div", {
          className: "CircleInfoTooltip",
          children: FV("matchHistory:potgMeaning")
        }),
        children: (0, gV.jsx)("button", {
          type: "button",
          className: yV()("PotgTerm", GV),
          "aria-label": FV("matchHistory:potgMeaning"),
          children: FV("matchHistory:potg")
        })
      })
    }
    var wV = FV(10247);

    function oV(VV) {
      let {
        save: GV,
        game: FV,
        className: kV
      } = VV;
      const {
        t: lV
      } = (0, iV.D)(), {
        view: fV
      } = GV;
      return (0, gV.jsxs)(IV.e, {
        className: yV()("SaveMatchButton", kV, {
          Saved: fV.saved
        }),
        disabled: fV.disabled,
        loading: fV.loading,
        onClick: GV.save,
        analyticsClick: {
          id: "match_history.save",
          value: FV
        },
        children: [(0, gV.jsx)(dV.e, {
          name: "bookmark"
        }), " ", lV(fV.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function OV(VV) {
      let {
        source: GV,
        matchKey: FV,
        entry: lV,
        now: fV,
        goTo: KV
      } = VV;
      const {
        t: yV
      } = (0, iV.D)(), [dV, MV] = (0, kV.useState)({
        status: "loading"
      }), [LV, RV] = (0, kV.useState)(0);
      return (0, kV.useEffect)((() => {
        let VV = !1;
        return MV({
          status: "loading"
        }), GV.getReport(FV).then((GV => {
          VV || MV({
            status: "loaded",
            view: GV
          })
        }), (GV => {
          VV || MV({
            status: (0, jV.r)(GV) ? "gone" : "failed"
          })
        })), () => {
          VV = !0
        }
      }), [GV, FV, LV]), (0, gV.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === dV.status && (0, gV.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, gV.jsx)(XV.c, {})
        }), "gone" === dV.status && (0, gV.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: yV("matchHistory:matchGone")
        }), "failed" === dV.status && (0, gV.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [yV("matchHistory:reportFailed"), (0, gV.jsx)(IV.e, {
            onClick: () => {
              RV(LV + 1)
            },
            children: yV("matchHistory:tryAgain")
          })]
        }), "loaded" === dV.status && (0, gV.jsx)(tV, {
          view: dV.view,
          entry: lV,
          now: fV,
          goTo: KV,
          saver: GV.saver
        })]
      })
    }

    function tV(VV) {
      var GV;
      let {
        view: FV,
        entry: lV,
        now: fV,
        goTo: KV,
        saver: XV
      } = VV;
      const {
        t: eV,
        selectedLanguage: wV
      } = (0, iV.D)(), oV = (0, kV.useMemo)((() => (0, jV.k)(FV)), [FV]), [OV, tV] = (0, kV.useState)(!1), [AV, TV] = (0, kV.useState)(!1), [cV, pV] = (0, kV.useState)(null), aV = (0, jV.O)(FV.key, null !== (GV = null === lV || void 0 === lV ? void 0 : lV.savedKey) && void 0 !== GV ? GV : null, (0, RV.n)()), BV = (0, jV.K)(FV.key, aV), mV = (0, jV.p)(FV.endedAt, null !== aV, fV) || (0, LV.e)(BV), DV = null !== XV ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", CV = (0, jV.y)(FV.game), UV = [null === CV ? FV.game : eV(CV), (0, iV.i)(wV.code, "matchHistory:title", FV.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, jV.c)(FV.lengthMs)].join(" \xb7 "), JV = oV.advanced.length > 0, EV = (0, jV.C)(FV), uV = (0, jV.v)(FV) ? IV.h : IV.e, rV = VV => {
        mV ? TV(!0) : KV((0, jV.F)(BV, FV.game, VV))
      };
      return (0, gV.jsxs)(gV.Fragment, {
        children: [(0, gV.jsxs)("div", {
          className: yV()("MatchReportHeader", `Result-${oV.result}`),
          children: [(0, gV.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, gV.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: eV(MV.e[oV.result])
            }), (0, gV.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: UV
            }), null !== EV && (0, gV.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, gV.jsx)(dV.e, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, gV.jsx)(YV, {}), (0, gV.jsx)("span", {
                className: "MatchReportPotgName",
                children: EV
              })]
            })]
          }), (0, gV.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, gV.jsxs)(IV.e, {
              className: yV()("MatchReportAction", {
                Expired: mV
              }),
              onClick: () => {
                rV(null)
              },
              title: mV ? eV(DV) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: mV ? "expired" : FV.game
              },
              children: [(0, gV.jsx)(dV.e, {
                name: "play"
              }), " ", eV("matchHistory:watch")]
            }), null !== FV.potg && (0, gV.jsxs)(uV, {
              className: yV()("MatchReportAction", {
                Expired: mV
              }),
              onClick: () => {
                rV((0, jV.A)(FV))
              },
              title: eV(mV ? DV : "matchHistory:viewPotg"),
              ariaLabel: eV("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: mV ? "expired" : FV.game
              },
              children: [(0, gV.jsx)(dV.e, {
                name: "trophy"
              }), " ", eV("matchHistory:potg")]
            }), null !== XV && (null !== aV || !mV) && (0, gV.jsx)(qV, {
              saver: XV,
              matchKey: FV.key,
              game: FV.game,
              saved: null !== aV,
              onNote: pV
            }), JV && (0, gV.jsxs)(IV.e, {
              className: "MatchReportAction",
              onClick: () => {
                tV(!OV)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: OV ? "close" : "open"
              },
              children: [(0, gV.jsx)(dV.e, {
                name: OV ? "arrow-left" : "list"
              }), " ", eV(OV ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== cV && (0, gV.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: cV
          }), mV && AV && (0, gV.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: eV(DV)
          })]
        }), (0, gV.jsx)(MV.h, {
          report: FV.report,
          view: oV,
          advancedOpen: OV,
          lobbyOutfits: !1
        })]
      })
    }

    function qV(VV) {
      let {
        saver: GV,
        matchKey: FV,
        game: lV,
        saved: fV,
        onNote: KV
      } = VV;
      const yV = function(VV, GV, FV) {
        const {
          t: lV
        } = (0, iV.D)(), [fV, KV] = (0, kV.useState)(FV ? "saved" : "idle");
        (0, kV.useEffect)((() => {
          KV(FV ? "saved" : "idle")
        }), [FV]);
        const yV = (0, wV.d)(fV);
        return {
          view: yV,
          note: null === yV.note ? null : lV(yV.note.key),
          save: () => {
            KV("saving"), VV.save(GV).then((VV => {
              "ok" in VV ? (KV("saved"), (0, RV.e)(GV, VV.clip.key)) : "notPlayed" === VV.error ? KV("failed") : KV(VV.error)
            }))
          }
        }
      }(GV, FV, fV);
      return (0, kV.useEffect)((() => {
        KV(yV.note)
      }), [yV.note, KV]), (0, gV.jsx)(oV, {
        save: yV,
        game: lV,
        className: "MatchReportAction"
      })
    }
    var AV = FV(10254);
    const TV = "MatchHistoryPopup";

    function cV(VV) {
      let {
        name: GV,
        isOwnProfile: FV,
        source: lV,
        start: KV,
        goTo: yV,
        close: IV,
        back: dV
      } = VV;
      const {
        t: XV
      } = (0, iV.D)(), [MV, LV] = (0, kV.useState)("match" === KV.kind ? KV.entry : null), [jV] = (0, kV.useState)(Date.now), RV = "list" === KV.kind, eV = (0, kV.useRef)(null), YV = (0, kV.useRef)(0);
      (0, kV.useLayoutEffect)((() => {
        null !== eV.current && (eV.current.scrollTop = null === MV ? YV.current : 0)
      }), [MV]), dV.current = () => !(!RV || null === MV) && (LV(null), !0);
      return (0, gV.jsxs)("div", {
        ref: eV,
        className: "MatchHistoryOverlay",
        children: [RV && (0, gV.jsxs)("div", {
          className: "MatchHistoryOverlayList",
          hidden: null !== MV,
          children: [(0, gV.jsx)(fV.d, {
            children: XV("matchHistory:title")
          }), (0, gV.jsx)(AV.c, {
            texts: pV(XV, GV, FV),
            source: lV,
            now: jV,
            onOpen: VV => {
              var GV, FV;
              YV.current = null !== (GV = null === (FV = eV.current) || void 0 === FV ? void 0 : FV.scrollTop) && void 0 !== GV ? GV : 0, LV(VV)
            }
          })]
        }), null !== MV && (0, gV.jsx)(OV, {
          source: lV,
          matchKey: MV.key,
          entry: MV,
          now: jV,
          goTo: VV => {
            IV(), yV(VV)
          }
        }, MV.key)]
      })
    }

    function pV(VV, GV, FV) {
      return {
        hidden: VV("matchHistory:hidden", {
          name: GV
        }),
        empty: VV(FV ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function aV(VV) {
      const GV = {
        current: () => !1
      };
      let FV = () => {};
      const kV = () => {
        GV.current() || FV()
      };
      lV.NotificationProvider.showCustomPopup({
        body: kV => (FV = kV, (0, gV.jsx)(cV, {
          ...VV,
          close: kV,
          back: GV
        })),
        middleScreenPopupClassName: TV,
        onExitButton: kV,
        dismiss: kV
      })
    }
  },
  10254: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => eV,
      d: () => RV
    });
    FV(10176);
    var kV = FV(76),
      iV = FV(10263),
      lV = FV(1565),
      fV = FV(1996),
      KV = FV(1979),
      yV = FV(1414),
      IV = FV.n(yV),
      dV = FV(1897),
      XV = FV(10237),
      MV = FV(10242),
      LV = FV(1444);

    function jV(VV) {
      var GV, FV, kV;
      let {
        entry: iV,
        now: KV,
        onOpen: yV
      } = VV;
      const {
        t: jV,
        selectedLanguage: RV
      } = (0, lV.D)(), eV = (0, XV.T)(iV, (0, MV.n)()), gV = (0, XV.g)(eV), YV = (0, lV.p)(RV.code, "homePage:profileTimeAgo"), wV = (0, XV.y)(eV.game), oV = [null === wV ? eV.game : jV(wV), jV("homePage:profileTimeAgo", {
        time: (0, XV.G)(YV, eV.endedAt, KV)
      }), (0, XV.c)(eV.lengthMs)].join(" \xb7 ");
      return (0, LV.jsxs)("button", {
        type: "button",
        className: IV()("MatchHistoryRow", `Result-${null!==(GV=gV.result)&&void 0!==GV?GV:"none"}`),
        onClick: () => {
          yV(eV)
        },
        ...(0, fV.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: eV.game
        }),
        children: [(0, LV.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, LV.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== gV.resultKey && (0, LV.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: jV(gV.resultKey)
            }), null !== gV.place && (0, LV.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: jV("matchHistory:place", {
                place: gV.place
              })
            }), null !== gV.teamColour && (0, LV.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": gV.teamColour
              },
              title: null !== (FV = gV.teamName) && void 0 !== FV ? FV : void 0,
              children: (0, LV.jsx)("span", {
                className: "VisuallyHidden",
                children: jV("matchHistory:teamName", {
                  team: gV.teamName
                })
              })
            }), null !== gV.award && (0, LV.jsx)("span", {
              className: IV()("PostMatchTag", `Tag-${gV.award}`),
              children: jV("mvp" === gV.award ? "postMatch:mvp" : "postMatch:svp")
            }), gV.potg && (0, LV.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: jV("matchHistory:potgMeaning"),
              children: [(0, LV.jsx)(dV.e, {
                name: "trophy"
              }), " ", jV("matchHistory:potg")]
            }), gV.left && (0, LV.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: jV("postMatch:left")
            }), gV.saved && (0, LV.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: jV("matchHistory:saved"),
              children: [(0, LV.jsx)(dV.e, {
                name: "bookmark"
              }), (0, LV.jsx)("span", {
                className: "VisuallyHidden",
                children: jV("matchHistory:saved")
              })]
            })]
          }), (0, LV.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: oV
          })]
        }), null !== gV.kd && (0, LV.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, LV.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [gV.kd.kills, " / ", gV.kd.deaths]
          }), (0, LV.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (kV = gV.kd.ratio) && void 0 !== kV ? kV : jV("matchHistory:perfectKd"), " ", jV("matchHistory:kd")]
          })]
        }), gV.stats.length > 0 && (0, LV.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: gV.stats.map((VV => (0, LV.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: jV(VV.labelKey),
            children: [(0, LV.jsx)(dV.e, {
              name: VV.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, LV.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: VV.value
            }), (0, LV.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: jV(VV.labelKey)
            }), (0, LV.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: jV(VV.shortLabelKey)
            })]
          }, VV.key)))
        })]
      })
    }

    function RV(VV) {
      let {
        className: GV,
        title: FV,
        texts: yV,
        source: IV,
        onOpen: dV,
        onSeeMore: XV,
        seeMoreAnalytics: MV
      } = VV;
      const {
        t: RV
      } = (0, lV.D)(), [eV, YV] = (0, kV.useState)({
        status: "loading"
      }), [wV, oV] = (0, kV.useState)(0), [OV, tV] = (0, kV.useState)(Date.now);
      (0, kV.useEffect)((() => {
        let VV = !1;
        return YV({
          status: "loading"
        }), IV.getPage(null, iV.g).then((GV => {
          VV || (tV(Date.now()), YV({
            status: "loaded",
            page: GV
          }))
        }), (GV => {
          console.warn(`Failed to load ${FV}`, GV), VV || YV({
            status: "failed"
          })
        })), () => {
          VV = !0
        }
      }), [IV, wV, FV]);
      const qV = "loaded" === eV.status ? eV.page : null;
      return (0, LV.jsxs)("div", {
        className: `ProfileMatchList ${GV}`,
        children: [(0, LV.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: FV
        }), !0 === (null === qV || void 0 === qV ? void 0 : qV.hidden) && (0, LV.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: yV.hidden
        }), null !== qV && !qV.hidden && 0 === qV.entries.length && (0, LV.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: yV.empty
        }), "failed" === eV.status && (0, LV.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [RV("matchHistory:loadFailed"), (0, LV.jsx)(KV.e, {
            onClick: () => {
              oV(wV + 1)
            },
            children: RV("matchHistory:tryAgain")
          })]
        }), ("loading" === eV.status || null !== qV && qV.entries.length > 0) && (0, LV.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === eV.status && (0, LV.jsx)(gV, {
            count: iV.g
          }), null === qV || void 0 === qV ? void 0 : qV.entries.slice(0, iV.g).map((VV => (0, LV.jsx)(jV, {
            entry: VV,
            now: OV,
            onOpen: dV
          }, VV.key)))]
        }), null !== qV && null !== qV.cursor && qV.entries.length > 0 && (0, LV.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: XV,
          ...(0, fV.getAnalyticsClickAttributes)(MV),
          children: RV("matchHistory:seeMore")
        })]
      })
    }

    function eV(VV) {
      let {
        texts: GV,
        source: FV,
        now: fV,
        onOpen: yV
      } = VV;
      const {
        t: IV
      } = (0, lV.D)(), [dV, XV] = (0, kV.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [MV, RV] = (0, kV.useState)({
        cursor: null,
        n: 0
      });
      return (0, kV.useEffect)((() => {
        let VV = !1;
        return XV((VV => ({
          ...VV,
          status: "loading"
        }))), FV.getPage(MV.cursor, iV.e).then((GV => {
          VV || XV((VV => ({
            entries: null === MV.cursor ? GV.entries : [...VV.entries, ...GV.entries],
            cursor: GV.cursor,
            status: "loaded",
            hidden: GV.hidden
          })))
        }), (() => {
          VV || XV((VV => ({
            ...VV,
            status: "failed"
          })))
        })), () => {
          VV = !0
        }
      }), [FV, MV]), (0, LV.jsxs)("div", {
        className: "MatchListPaged",
        children: [dV.hidden && (0, LV.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: GV.hidden
        }), !dV.hidden && "loaded" === dV.status && 0 === dV.entries.length && (0, LV.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: GV.empty
        }), (0, LV.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [dV.entries.map((VV => (0, LV.jsx)(jV, {
            entry: VV,
            now: fV,
            onOpen: yV
          }, VV.key))), "loading" === dV.status && (0, LV.jsx)(gV, {
            count: 0 === dV.entries.length ? 5 : 2
          })]
        }), "failed" === dV.status && (0, LV.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [IV("matchHistory:loadFailed"), (0, LV.jsx)(KV.e, {
            onClick: () => {
              RV({
                cursor: MV.cursor,
                n: MV.n + 1
              })
            },
            children: IV("matchHistory:tryAgain")
          })]
        }), "loaded" === dV.status && null !== dV.cursor && (0, LV.jsx)(KV.e, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            RV({
              cursor: dV.cursor,
              n: MV.n + 1
            })
          },
          children: IV("matchHistory:loadMore")
        })]
      })
    }

    function gV(VV) {
      let {
        count: GV
      } = VV;
      return (0, LV.jsx)(LV.Fragment, {
        children: Array.from({
          length: GV
        }, ((VV, GV) => (0, LV.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, GV)))
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);