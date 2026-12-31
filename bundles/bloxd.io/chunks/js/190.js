export const id = 190;
export const ids = [190];
export const modules = {
  10985: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => IU,
      c: () => ZU
    });
    aU(10988);
    var EU = aU(76),
      cU = aU(1609),
      XU = aU(1897),
      dU = aU(1702),
      HU = aU(1423),
      sU = aU.n(HU),
      hU = aU(2018),
      DU = aU(1932),
      vU = aU(2027),
      AU = aU(10995),
      nU = aU(11017),
      MU = aU(11072),
      KU = aU(11080),
      VU = aU(1906),
      bU = aU(1455);

    function CU(UU) {
      let {
        className: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)();
      return (0, bU.jsx)(VU.g, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, bU.jsx)("div", {
          className: "CircleInfoTooltip",
          children: aU("matchHistory:potgMeaning")
        }),
        children: (0, bU.jsx)("button", {
          type: "button",
          className: sU()("PotgTerm", pU),
          "aria-label": aU("matchHistory:potgMeaning"),
          children: aU("matchHistory:potg")
        })
      })
    }
    var rU = aU(11086);

    function TU(UU, pU, aU) {
      const {
        t: XU
      } = (0, cU.J)(), [dU, HU] = (0, EU.useState)(aU ? "saved" : "idle");
      (0, EU.useEffect)((() => {
        HU(aU ? "saved" : "idle")
      }), [aU]);
      const sU = (0, rU.e)(dU);
      return {
        view: sU,
        note: null === sU.note ? null : XU(sU.note.key),
        save: () => {
          HU("saving"), UU.save(pU).then((UU => {
            "ok" in UU ? (HU("saved"), (0, KU.b)(pU, UU.clip.key)) : "notPlayed" === UU.error ? HU("failed") : HU(UU.error)
          }))
        }
      }
    }

    function fU(UU) {
      let {
        save: pU,
        game: aU,
        className: EU
      } = UU;
      const {
        t: XU
      } = (0, cU.J)(), {
        view: dU
      } = pU;
      return (0, bU.jsxs)(hU.e, {
        className: sU()("SaveMatchButton", EU, {
          Saved: dU.saved
        }),
        disabled: dU.disabled,
        loading: dU.loading,
        onClick: pU.save,
        analyticsClick: {
          id: "match_history.save",
          value: aU
        },
        children: [(0, bU.jsx)(DU.d, {
          name: "bookmark"
        }), " ", XU(dU.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function WU(UU) {
      let {
        source: pU,
        matchKey: aU,
        entry: XU,
        now: dU,
        goTo: HU
      } = UU;
      const {
        t: sU
      } = (0, cU.J)(), [DU, AU] = (0, EU.useState)({
        status: "loading"
      }), [nU, KU] = (0, EU.useState)(0);
      return (0, EU.useEffect)((() => {
        let UU = !1;
        return AU({
          status: "loading"
        }), pU.getReport(aU).then((pU => {
          UU || AU({
            status: "loaded",
            view: pU
          })
        }), (pU => {
          UU || AU({
            status: (0, MU.q)(pU) ? "gone" : "failed"
          })
        })), () => {
          UU = !0
        }
      }), [pU, aU, nU]), (0, bU.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === DU.status && (0, bU.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, bU.jsx)(vU.c, {})
        }), "gone" === DU.status && (0, bU.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: sU("matchHistory:matchGone")
        }), "failed" === DU.status && (0, bU.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [sU("matchHistory:reportFailed"), (0, bU.jsx)(hU.e, {
            onClick: () => {
              KU(nU + 1)
            },
            children: sU("matchHistory:tryAgain")
          })]
        }), "loaded" === DU.status && (0, bU.jsx)(qU, {
          view: DU.view,
          entry: XU,
          now: dU,
          goTo: HU,
          saver: pU.saver
        })]
      })
    }

    function qU(UU) {
      var pU;
      let {
        view: aU,
        entry: XU,
        now: dU,
        goTo: HU,
        saver: vU
      } = UU;
      const {
        t: VU,
        selectedLanguage: rU
      } = (0, cU.J)(), TU = (0, EU.useMemo)((() => (0, MU.j)(aU)), [aU]), [fU, WU] = (0, EU.useState)(!1), [qU, RU] = (0, EU.useState)(!1), [FU, PU] = (0, EU.useState)(null), IU = (0, MU.O)(aU.key, null !== (pU = null === XU || void 0 === XU ? void 0 : XU.savedKey) && void 0 !== pU ? pU : null, (0, KU.m)()), ZU = (0, MU.N)(aU.key, IU), xU = (0, MU.m)(aU.endedAt, null !== IU, dU) || (0, nU.i)(ZU), zU = null !== vU ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", BU = (0, MU.u)(aU.game), uU = [null === BU ? aU.game : VU(BU), (0, cU.g)(rU.code, "matchHistory:title", aU.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, MU.e)(aU.lengthMs)].join(" \xb7 "), YU = TU.advanced.length > 0, NU = (0, MU.E)(aU), LU = (0, MU.t)(aU) ? hU.j : hU.e, GU = UU => {
        xU ? RU(!0) : HU((0, MU.G)(ZU, aU.game, null === UU ? {
          from: "start",
          followEntityId: (0, MU.w)(aU)
        } : {
          from: "playOfTheGame",
          followEntityId: UU
        }))
      };
      return (0, bU.jsxs)(bU.Fragment, {
        children: [(0, bU.jsxs)("div", {
          className: sU()("MatchReportHeader", `Result-${TU.result}`),
          children: [(0, bU.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, bU.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: VU(AU.c[TU.result])
            }), (0, bU.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: uU
            }), null !== NU && (0, bU.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, bU.jsx)(DU.d, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, bU.jsx)(CU, {}), (0, bU.jsx)("span", {
                className: "MatchReportPotgName",
                children: NU
              })]
            })]
          }), (0, bU.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, bU.jsxs)(hU.e, {
              className: sU()("MatchReportAction", {
                Expired: xU
              }),
              onClick: () => {
                GU(null)
              },
              title: xU ? VU(zU) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: xU ? "expired" : aU.game
              },
              children: [(0, bU.jsx)(DU.d, {
                name: "play"
              }), " ", VU("matchHistory:watch")]
            }), null !== aU.potg && (0, bU.jsxs)(LU, {
              className: sU()("MatchReportAction", {
                Expired: xU
              }),
              onClick: () => {
                GU((0, MU.A)(aU))
              },
              title: VU(xU ? zU : "matchHistory:viewPotg"),
              ariaLabel: VU("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: xU ? "expired" : aU.game
              },
              children: [(0, bU.jsx)(DU.d, {
                name: "trophy"
              }), " ", VU("matchHistory:potg")]
            }), null !== vU && (null !== IU || !xU) && (0, bU.jsx)(lU, {
              saver: vU,
              matchKey: aU.key,
              game: aU.game,
              saved: null !== IU,
              onNote: PU
            }), YU && (0, bU.jsxs)(hU.e, {
              className: "MatchReportAction",
              onClick: () => {
                WU(!fU)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: fU ? "close" : "open"
              },
              children: [(0, bU.jsx)(DU.d, {
                name: fU ? "arrow-left" : "list"
              }), " ", VU(fU ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== FU && (0, bU.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: FU
          }), xU && qU && (0, bU.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: VU(zU)
          })]
        }), (0, bU.jsx)(AU.d, {
          report: aU.report,
          view: TU,
          advancedOpen: fU,
          lobbyOutfits: !1
        })]
      })
    }

    function lU(UU) {
      let {
        saver: pU,
        matchKey: aU,
        game: cU,
        saved: XU,
        onNote: dU
      } = UU;
      const HU = TU(pU, aU, XU);
      return (0, EU.useEffect)((() => {
        dU(HU.note)
      }), [HU.note, dU]), (0, bU.jsx)(fU, {
        save: HU,
        game: cU,
        className: "MatchReportAction"
      })
    }
    var RU = aU(11095);
    const FU = "MatchHistoryPopup";

    function PU(UU) {
      let {
        name: pU,
        isOwnProfile: aU,
        source: XU,
        start: HU,
        goTo: sU,
        close: hU,
        back: DU
      } = UU;
      const {
        t: vU
      } = (0, cU.J)(), [AU, nU] = (0, EU.useState)("match" === HU.kind ? HU.entry : null), [MU] = (0, EU.useState)(Date.now), KU = "list" === HU.kind, VU = (0, EU.useRef)(null), CU = (0, EU.useRef)(0);
      (0, EU.useLayoutEffect)((() => {
        null !== VU.current && (VU.current.scrollTop = null === AU ? CU.current : 0)
      }), [AU]), DU.current = () => !(!KU || null === AU) && (nU(null), !0);
      return (0, bU.jsxs)(bU.Fragment, {
        children: [KU && null === AU && (0, bU.jsx)(dU.c, {
          children: vU("matchHistory:title")
        }), (0, bU.jsxs)("div", {
          ref: VU,
          className: "MatchHistoryOverlay",
          children: [KU && (0, bU.jsx)("div", {
            hidden: null !== AU,
            children: (0, bU.jsx)(RU.e, {
              texts: IU(vU, pU, aU),
              source: XU,
              now: MU,
              onOpen: UU => {
                var pU, aU;
                CU.current = null !== (pU = null === (aU = VU.current) || void 0 === aU ? void 0 : aU.scrollTop) && void 0 !== pU ? pU : 0, nU(UU)
              }
            })
          }), null !== AU && (0, bU.jsx)(WU, {
            source: XU,
            matchKey: AU.key,
            entry: AU,
            now: MU,
            goTo: UU => {
              hU(), sU(UU)
            }
          }, AU.key)]
        })]
      })
    }

    function IU(UU, pU, aU) {
      return {
        hidden: UU("matchHistory:hidden", {
          name: pU
        }),
        empty: UU(aU ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function ZU(UU) {
      const pU = {
        current: () => !1
      };
      let aU = () => {};
      const EU = () => {
        pU.current() || aU()
      };
      XU.NotificationProvider.showCustomPopup({
        body: EU => (aU = EU, (0, bU.jsx)(PU, {
          ...UU,
          close: EU,
          back: pU
        })),
        middleScreenPopupClassName: FU,
        onExitButton: EU,
        dismiss: EU
      })
    }
  },
  11095: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => VU,
      g: () => KU
    });
    aU(10988);
    var EU = aU(76),
      cU = aU(11103),
      XU = aU(1609),
      dU = aU(2038),
      HU = aU(2018),
      sU = aU(1423),
      hU = aU.n(sU),
      DU = aU(1932),
      vU = aU(11072),
      AU = aU(11080),
      nU = aU(1455);

    function MU(UU) {
      var pU, aU, EU;
      let {
        entry: cU,
        now: HU,
        onOpen: sU
      } = UU;
      const {
        t: MU,
        selectedLanguage: KU
      } = (0, XU.J)(), VU = (0, vU.T)(cU, (0, AU.m)()), bU = (0, vU.h)(VU), CU = (0, XU.s)(KU.code, "homePage:profileTimeAgo"), rU = (0, vU.u)(VU.game), TU = [null === rU ? VU.game : MU(rU), MU("homePage:profileTimeAgo", {
        time: (0, vU.J)(CU, VU.endedAt, HU)
      }), (0, vU.e)(VU.lengthMs)].join(" \xb7 ");
      return (0, nU.jsxs)("button", {
        type: "button",
        className: hU()("MatchHistoryRow", `Result-${null!==(pU=bU.result)&&void 0!==pU?pU:"none"}`),
        onClick: () => {
          sU(VU)
        },
        ...(0, dU.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: VU.game
        }),
        children: [(0, nU.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, nU.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== bU.resultKey && (0, nU.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: MU(bU.resultKey)
            }), null !== bU.place && (0, nU.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: MU("matchHistory:place", {
                place: bU.place
              })
            }), null !== bU.teamColour && (0, nU.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": bU.teamColour
              },
              title: null !== (aU = bU.teamName) && void 0 !== aU ? aU : void 0,
              children: (0, nU.jsx)("span", {
                className: "VisuallyHidden",
                children: MU("matchHistory:teamName", {
                  team: bU.teamName
                })
              })
            }), null !== bU.award && (0, nU.jsx)("span", {
              className: hU()("PostMatchTag", `Tag-${bU.award}`),
              children: MU("mvp" === bU.award ? "postMatch:mvp" : "postMatch:svp")
            }), bU.potg && (0, nU.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: MU("matchHistory:potgMeaning"),
              children: [(0, nU.jsx)(DU.d, {
                name: "trophy"
              }), " ", MU("matchHistory:potg")]
            }), bU.left && (0, nU.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: MU("postMatch:left")
            }), bU.saved && (0, nU.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: MU("matchHistory:saved"),
              children: [(0, nU.jsx)(DU.d, {
                name: "bookmark"
              }), (0, nU.jsx)("span", {
                className: "VisuallyHidden",
                children: MU("matchHistory:saved")
              })]
            })]
          }), (0, nU.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: TU
          })]
        }), null !== bU.kd && (0, nU.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, nU.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [bU.kd.kills, " / ", bU.kd.deaths]
          }), (0, nU.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (EU = bU.kd.ratio) && void 0 !== EU ? EU : MU("matchHistory:perfectKd"), " ", MU("matchHistory:kd")]
          })]
        }), bU.stats.length > 0 && (0, nU.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: bU.stats.map((UU => (0, nU.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: MU(UU.labelKey),
            children: [(0, nU.jsx)(DU.d, {
              name: UU.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, nU.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: UU.value
            }), (0, nU.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: MU(UU.labelKey)
            }), (0, nU.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: MU(UU.shortLabelKey)
            })]
          }, UU.key)))
        })]
      })
    }

    function KU(UU) {
      let {
        className: pU,
        title: aU,
        texts: sU,
        source: hU,
        onOpen: DU,
        onSeeMore: vU,
        seeMoreAnalytics: AU
      } = UU;
      const {
        t: KU
      } = (0, XU.J)(), [VU, CU] = (0, EU.useState)({
        status: "loading"
      }), [rU, TU] = (0, EU.useState)(0), [fU, WU] = (0, EU.useState)(Date.now);
      (0, EU.useEffect)((() => {
        let UU = !1;
        return CU({
          status: "loading"
        }), hU.getPage(null, cU.d).then((pU => {
          UU || (WU(Date.now()), CU({
            status: "loaded",
            page: pU
          }))
        }), (pU => {
          console.warn(`Failed to load ${aU}`, pU), UU || CU({
            status: "failed"
          })
        })), () => {
          UU = !0
        }
      }), [hU, rU, aU]);
      const qU = "loaded" === VU.status ? VU.page : null;
      return (0, nU.jsxs)("div", {
        className: `ProfileMatchList ${pU}`,
        children: [(0, nU.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: aU
        }), !0 === (null === qU || void 0 === qU ? void 0 : qU.hidden) && (0, nU.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: sU.hidden
        }), null !== qU && !qU.hidden && 0 === qU.entries.length && (0, nU.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: sU.empty
        }), "failed" === VU.status && (0, nU.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [KU("matchHistory:loadFailed"), (0, nU.jsx)(HU.e, {
            onClick: () => {
              TU(rU + 1)
            },
            children: KU("matchHistory:tryAgain")
          })]
        }), ("loading" === VU.status || null !== qU && qU.entries.length > 0) && (0, nU.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === VU.status && (0, nU.jsx)(bU, {
            count: cU.d
          }), null === qU || void 0 === qU ? void 0 : qU.entries.slice(0, cU.d).map((UU => (0, nU.jsx)(MU, {
            entry: UU,
            now: fU,
            onOpen: DU
          }, UU.key)))]
        }), null !== qU && null !== qU.cursor && qU.entries.length > 0 && (0, nU.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: vU,
          ...(0, dU.getAnalyticsClickAttributes)(AU),
          children: KU("matchHistory:seeMore")
        })]
      })
    }

    function VU(UU) {
      let {
        texts: pU,
        source: aU,
        now: dU,
        onOpen: sU
      } = UU;
      const {
        t: hU
      } = (0, XU.J)(), [DU, vU] = (0, EU.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [AU, KU] = (0, EU.useState)({
        cursor: null,
        n: 0
      });
      return (0, EU.useEffect)((() => {
        let UU = !1;
        return vU((UU => ({
          ...UU,
          status: "loading"
        }))), aU.getPage(AU.cursor, cU.b).then((pU => {
          UU || vU((UU => ({
            entries: null === AU.cursor ? pU.entries : [...UU.entries, ...pU.entries],
            cursor: pU.cursor,
            status: "loaded",
            hidden: pU.hidden
          })))
        }), (() => {
          UU || vU((UU => ({
            ...UU,
            status: "failed"
          })))
        })), () => {
          UU = !0
        }
      }), [aU, AU]), (0, nU.jsxs)("div", {
        className: "MatchListPaged",
        children: [DU.hidden && (0, nU.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: pU.hidden
        }), !DU.hidden && "loaded" === DU.status && 0 === DU.entries.length && (0, nU.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: pU.empty
        }), (0, nU.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [DU.entries.map((UU => (0, nU.jsx)(MU, {
            entry: UU,
            now: dU,
            onOpen: sU
          }, UU.key))), "loading" === DU.status && (0, nU.jsx)(bU, {
            count: 0 === DU.entries.length ? 5 : 2
          })]
        }), "failed" === DU.status && (0, nU.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [hU("matchHistory:loadFailed"), (0, nU.jsx)(HU.e, {
            onClick: () => {
              KU({
                cursor: AU.cursor,
                n: AU.n + 1
              })
            },
            children: hU("matchHistory:tryAgain")
          })]
        }), "loaded" === DU.status && null !== DU.cursor && (0, nU.jsx)(HU.e, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            KU({
              cursor: DU.cursor,
              n: AU.n + 1
            })
          },
          children: hU("matchHistory:loadMore")
        })]
      })
    }

    function bU(UU) {
      let {
        count: pU
      } = UU;
      return (0, nU.jsx)(nU.Fragment, {
        children: Array.from({
          length: pU
        }, ((UU, pU) => (0, nU.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, pU)))
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);