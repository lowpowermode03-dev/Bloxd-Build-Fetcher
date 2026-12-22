export const id = 186;
export const ids = [186];
export const modules = {
  10077: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => tF,
      h: () => XF
    });
    yF(10084);
    var EF = yF(70),
      VF = yF(1469),
      UF = yF(1789),
      ZF = yF(1583),
      pF = yF(1302),
      uF = yF.n(pF),
      HF = yF(1936),
      NF = yF(1824),
      rF = yF(1945),
      AF = yF(10088),
      CF = yF(10120),
      JF = yF(10166),
      GF = yF(10172),
      eF = yF(1803),
      bF = yF(1343);

    function vF(FF) {
      let {
        className: LF
      } = FF;
      const {
        t: yF
      } = (0, VF.H)();
      return (0, bF.jsx)(eF.e, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, bF.jsx)("div", {
          className: "CircleInfoTooltip",
          children: yF("matchHistory:potgMeaning")
        }),
        children: (0, bF.jsx)("button", {
          type: "button",
          className: uF()("PotgTerm", LF),
          "aria-label": yF("matchHistory:potgMeaning"),
          children: yF("matchHistory:potg")
        })
      })
    }
    var QF = yF(10176);

    function MF(FF) {
      let {
        save: LF,
        game: yF,
        className: EF
      } = FF;
      const {
        t: UF
      } = (0, VF.H)(), {
        view: ZF
      } = LF;
      return (0, bF.jsxs)(HF.e, {
        className: uF()("SaveMatchButton", EF, {
          Saved: ZF.saved
        }),
        disabled: ZF.disabled,
        loading: ZF.loading,
        onClick: LF.save,
        analyticsClick: {
          id: "match_history.save",
          value: yF
        },
        children: [(0, bF.jsx)(NF.b, {
          name: "bookmark"
        }), " ", UF(ZF.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function wF(FF) {
      let {
        source: LF,
        matchKey: yF,
        entry: UF,
        now: ZF,
        goTo: pF
      } = FF;
      const {
        t: uF
      } = (0, VF.H)(), [NF, AF] = (0, EF.useState)({
        status: "loading"
      }), [CF, GF] = (0, EF.useState)(0);
      return (0, EF.useEffect)((() => {
        let FF = !1;
        return AF({
          status: "loading"
        }), LF.getReport(yF).then((LF => {
          FF || AF({
            status: "loaded",
            view: LF
          })
        }), (LF => {
          FF || AF({
            status: (0, JF.o)(LF) ? "gone" : "failed"
          })
        })), () => {
          FF = !0
        }
      }), [LF, yF, CF]), (0, bF.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === NF.status && (0, bF.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, bF.jsx)(rF.c, {})
        }), "gone" === NF.status && (0, bF.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: uF("matchHistory:matchGone")
        }), "failed" === NF.status && (0, bF.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [uF("matchHistory:reportFailed"), (0, bF.jsx)(HF.e, {
            onClick: () => {
              GF(CF + 1)
            },
            children: uF("matchHistory:tryAgain")
          })]
        }), "loaded" === NF.status && (0, bF.jsx)(aF, {
          view: NF.view,
          entry: UF,
          now: ZF,
          goTo: pF,
          saver: LF.saver
        })]
      })
    }

    function aF(FF) {
      var LF;
      let {
        view: yF,
        entry: UF,
        now: ZF,
        goTo: pF,
        saver: rF
      } = FF;
      const {
        t: eF,
        selectedLanguage: QF
      } = (0, VF.H)(), MF = (0, EF.useMemo)((() => (0, JF.i)(yF)), [yF]), [wF, aF] = (0, EF.useState)(!1), [qF, gF] = (0, EF.useState)(!1), [fF, tF] = (0, EF.useState)(null), XF = (0, JF.K)(yF.key, null !== (LF = null === UF || void 0 === UF ? void 0 : UF.savedKey) && void 0 !== LF ? LF : null, (0, GF.i)()), kF = (0, JF.I)(yF.key, XF), PF = (0, JF.k)(yF.endedAt, null !== XF, ZF) || (0, CF.c)(kF), nF = null !== rF ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", IF = (0, JF.t)(yF.game), DF = [null === IF ? yF.game : eF(IF), (0, VF.f)(QF.code, "matchHistory:title", yF.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, JF.e)(yF.lengthMs)].join(" \xb7 "), WF = MF.advanced.length > 0, KF = (0, JF.x)(yF), cF = (0, JF.r)(yF) ? HF.i : HF.e, mF = FF => {
        PF ? gF(!0) : pF((0, JF.B)(kF, yF.game, FF))
      };
      return (0, bF.jsxs)(bF.Fragment, {
        children: [(0, bF.jsxs)("div", {
          className: uF()("MatchReportHeader", `Result-${MF.result}`),
          children: [(0, bF.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, bF.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: eF(AF.c[MF.result])
            }), (0, bF.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: DF
            }), null !== KF && (0, bF.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, bF.jsx)(NF.b, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, bF.jsx)(vF, {}), (0, bF.jsx)("span", {
                className: "MatchReportPotgName",
                children: KF
              })]
            })]
          }), (0, bF.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, bF.jsxs)(HF.e, {
              className: uF()("MatchReportAction", {
                Expired: PF
              }),
              onClick: () => {
                mF(null)
              },
              title: PF ? eF(nF) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: PF ? "expired" : yF.game
              },
              children: [(0, bF.jsx)(NF.b, {
                name: "play"
              }), " ", eF("matchHistory:watch")]
            }), null !== yF.potg && (0, bF.jsxs)(cF, {
              className: uF()("MatchReportAction", {
                Expired: PF
              }),
              onClick: () => {
                var FF, LF;
                mF(null !== (FF = null === (LF = yF.potg) || void 0 === LF ? void 0 : LF.wU) && void 0 !== FF ? FF : null)
              },
              title: eF(PF ? nF : "matchHistory:viewPotg"),
              ariaLabel: eF("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: PF ? "expired" : yF.game
              },
              children: [(0, bF.jsx)(NF.b, {
                name: "trophy"
              }), " ", eF("matchHistory:potg")]
            }), null !== rF && (null !== XF || !PF) && (0, bF.jsx)(RF, {
              saver: rF,
              matchKey: yF.key,
              game: yF.game,
              saved: null !== XF,
              onNote: tF
            }), WF && (0, bF.jsxs)(HF.e, {
              className: "MatchReportAction",
              onClick: () => {
                aF(!wF)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: wF ? "close" : "open"
              },
              children: [(0, bF.jsx)(NF.b, {
                name: wF ? "arrow-left" : "list"
              }), " ", eF(wF ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== fF && (0, bF.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: fF
          }), PF && qF && (0, bF.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: eF(nF)
          })]
        }), (0, bF.jsx)(AF.f, {
          br: yF.br,
          view: MF,
          advancedOpen: wF,
          lobbyOutfits: !1
        })]
      })
    }

    function RF(FF) {
      let {
        saver: LF,
        matchKey: yF,
        game: UF,
        saved: ZF,
        onNote: pF
      } = FF;
      const uF = function(FF, LF, yF) {
        const {
          t: UF
        } = (0, VF.H)(), [ZF, pF] = (0, EF.useState)(yF ? "saved" : "idle");
        (0, EF.useEffect)((() => {
          pF(yF ? "saved" : "idle")
        }), [yF]);
        const uF = (0, QF.d)(ZF);
        return {
          view: uF,
          note: null === uF.note ? null : UF(uF.note.key),
          save: () => {
            pF("saving"), FF.save(LF).then((FF => {
              "ok" in FF ? (pF("saved"), (0, GF.c)(LF, FF.clip.key)) : "notPlayed" === FF.error ? pF("failed") : pF(FF.error)
            }))
          }
        }
      }(LF, yF, ZF);
      return (0, EF.useEffect)((() => {
        pF(uF.note)
      }), [uF.note, pF]), (0, bF.jsx)(MF, {
        save: uF,
        game: UF,
        className: "MatchReportAction"
      })
    }
    var qF = yF(10180);
    const gF = "MatchHistoryPopup";

    function fF(FF) {
      let {
        name: LF,
        isOwnProfile: yF,
        source: UF,
        start: pF,
        goTo: uF,
        close: HF,
        back: NF
      } = FF;
      const {
        t: rF
      } = (0, VF.H)(), [AF, CF] = (0, EF.useState)("match" === pF.kind ? pF.entry : null), [JF] = (0, EF.useState)(Date.now), GF = "list" === pF.kind, eF = (0, EF.useRef)(null), vF = (0, EF.useRef)(0);
      (0, EF.useLayoutEffect)((() => {
        null !== eF.current && (eF.current.scrollTop = null === AF ? vF.current : 0)
      }), [AF]), NF.current = () => !(!GF || null === AF) && (CF(null), !0);
      return (0, bF.jsxs)("div", {
        ref: eF,
        className: "MatchHistoryOverlay",
        children: [GF && (0, bF.jsxs)("div", {
          className: "MatchHistoryOverlayList",
          hidden: null !== AF,
          children: [(0, bF.jsx)(ZF.e, {
            children: rF("matchHistory:title")
          }), (0, bF.jsx)(qF.e, {
            texts: tF(rF, LF, yF),
            source: UF,
            now: JF,
            onOpen: FF => {
              var LF, yF;
              vF.current = null !== (LF = null === (yF = eF.current) || void 0 === yF ? void 0 : yF.scrollTop) && void 0 !== LF ? LF : 0, CF(FF)
            }
          })]
        }), null !== AF && (0, bF.jsx)(wF, {
          source: UF,
          matchKey: AF.key,
          entry: AF,
          now: JF,
          goTo: FF => {
            HF(), uF(FF)
          }
        }, AF.key)]
      })
    }

    function tF(FF, LF, yF) {
      return {
        hidden: FF("matchHistory:hidden", {
          name: LF
        }),
        empty: FF(yF ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function XF(FF) {
      const LF = {
        current: () => !1
      };
      let yF = () => {};
      const EF = () => {
        LF.current() || yF()
      };
      UF.NotificationProvider.showCustomPopup({
        body: EF => (yF = EF, (0, bF.jsx)(fF, {
          ...FF,
          close: EF,
          back: LF
        })),
        middleScreenPopupClassName: gF,
        onExitButton: EF,
        dismiss: EF
      })
    }
  },
  10180: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => eF,
      f: () => GF
    });
    yF(10084);
    var EF = yF(70),
      VF = yF(10183),
      UF = yF(1469),
      ZF = yF(1965),
      pF = yF(1936),
      uF = yF(1302),
      HF = yF.n(uF),
      NF = yF(1824),
      rF = yF(10166),
      AF = yF(10172),
      CF = yF(1343);

    function JF(FF) {
      var LF, yF, EF;
      let {
        entry: VF,
        now: pF,
        onOpen: uF
      } = FF;
      const {
        t: JF,
        selectedLanguage: GF
      } = (0, UF.H)(), eF = (0, rF.O)(VF, (0, AF.i)()), bF = (0, rF.f)(eF), vF = (0, UF.q)(GF.code, "homePage:profileTimeAgo"), QF = (0, rF.t)(eF.game), MF = [null === QF ? eF.game : JF(QF), JF("homePage:profileTimeAgo", {
        time: (0, rF.E)(vF, eF.endedAt, pF)
      }), (0, rF.e)(eF.lengthMs)].join(" \xb7 ");
      return (0, CF.jsxs)("button", {
        type: "button",
        className: HF()("MatchHistoryRow", `Result-${null!==(LF=bF.result)&&void 0!==LF?LF:"none"}`),
        onClick: () => {
          uF(eF)
        },
        ...(0, ZF.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: eF.game
        }),
        children: [(0, CF.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, CF.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== bF.resultKey && (0, CF.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: JF(bF.resultKey)
            }), null !== bF.place && (0, CF.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: JF("matchHistory:place", {
                place: bF.place
              })
            }), null !== bF.teamColour && (0, CF.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": bF.teamColour
              },
              title: null !== (yF = bF.teamName) && void 0 !== yF ? yF : void 0,
              children: (0, CF.jsx)("span", {
                className: "VisuallyHidden",
                children: JF("matchHistory:teamName", {
                  team: bF.teamName
                })
              })
            }), null !== bF.award && (0, CF.jsx)("span", {
              className: HF()("PostMatchTag", `Tag-${bF.award}`),
              children: JF("mvp" === bF.award ? "postMatch:mvp" : "postMatch:svp")
            }), bF.potg && (0, CF.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: JF("matchHistory:potgMeaning"),
              children: [(0, CF.jsx)(NF.b, {
                name: "trophy"
              }), " ", JF("matchHistory:potg")]
            }), bF.left && (0, CF.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: JF("postMatch:left")
            }), bF.saved && (0, CF.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: JF("matchHistory:saved"),
              children: [(0, CF.jsx)(NF.b, {
                name: "bookmark"
              }), (0, CF.jsx)("span", {
                className: "VisuallyHidden",
                children: JF("matchHistory:saved")
              })]
            })]
          }), (0, CF.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: MF
          })]
        }), null !== bF.kd && (0, CF.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, CF.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [bF.kd.kills, " / ", bF.kd.deaths]
          }), (0, CF.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (EF = bF.kd.ratio) && void 0 !== EF ? EF : JF("matchHistory:perfectKd"), " ", JF("matchHistory:kd")]
          })]
        }), bF.stats.length > 0 && (0, CF.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: bF.stats.map((FF => (0, CF.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: JF(FF.labelKey),
            children: [(0, CF.jsx)(NF.b, {
              name: FF.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, CF.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: FF.value
            }), (0, CF.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: JF(FF.labelKey)
            }), (0, CF.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: JF(FF.shortLabelKey)
            })]
          }, FF.key)))
        })]
      })
    }

    function GF(FF) {
      let {
        className: LF,
        title: yF,
        texts: uF,
        source: HF,
        onOpen: NF,
        onSeeMore: rF,
        seeMoreAnalytics: AF
      } = FF;
      const {
        t: GF
      } = (0, UF.H)(), [eF, vF] = (0, EF.useState)({
        status: "loading"
      }), [QF, MF] = (0, EF.useState)(0), [wF, aF] = (0, EF.useState)(Date.now);
      (0, EF.useEffect)((() => {
        let FF = !1;
        return vF({
          status: "loading"
        }), HF.getPage(null, VF.f).then((LF => {
          FF || (aF(Date.now()), vF({
            status: "loaded",
            page: LF
          }))
        }), (LF => {
          console.warn(`Failed to load ${yF}`, LF), FF || vF({
            status: "failed"
          })
        })), () => {
          FF = !0
        }
      }), [HF, QF, yF]);
      const RF = "loaded" === eF.status ? eF.page : null;
      return (0, CF.jsxs)("div", {
        className: `ProfileMatchList ${LF}`,
        children: [(0, CF.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: yF
        }), !0 === (null === RF || void 0 === RF ? void 0 : RF.hidden) && (0, CF.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: uF.hidden
        }), null !== RF && !RF.hidden && 0 === RF.entries.length && (0, CF.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: uF.empty
        }), "failed" === eF.status && (0, CF.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [GF("matchHistory:loadFailed"), (0, CF.jsx)(pF.e, {
            onClick: () => {
              MF(QF + 1)
            },
            children: GF("matchHistory:tryAgain")
          })]
        }), ("loading" === eF.status || null !== RF && RF.entries.length > 0) && (0, CF.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === eF.status && (0, CF.jsx)(bF, {
            count: VF.f
          }), null === RF || void 0 === RF ? void 0 : RF.entries.slice(0, VF.f).map((FF => (0, CF.jsx)(JF, {
            entry: FF,
            now: wF,
            onOpen: NF
          }, FF.key)))]
        }), null !== RF && null !== RF.cursor && RF.entries.length > 0 && (0, CF.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: rF,
          ...(0, ZF.getAnalyticsClickAttributes)(AF),
          children: GF("matchHistory:seeMore")
        })]
      })
    }

    function eF(FF) {
      let {
        texts: LF,
        source: yF,
        now: ZF,
        onOpen: uF
      } = FF;
      const {
        t: HF
      } = (0, UF.H)(), [NF, rF] = (0, EF.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [AF, GF] = (0, EF.useState)({
        cursor: null,
        n: 0
      });
      return (0, EF.useEffect)((() => {
        let FF = !1;
        return rF((FF => ({
          ...FF,
          status: "loading"
        }))), yF.getPage(AF.cursor, VF.c).then((LF => {
          FF || rF((FF => ({
            entries: null === AF.cursor ? LF.entries : [...FF.entries, ...LF.entries],
            cursor: LF.cursor,
            status: "loaded",
            hidden: LF.hidden
          })))
        }), (() => {
          FF || rF((FF => ({
            ...FF,
            status: "failed"
          })))
        })), () => {
          FF = !0
        }
      }), [yF, AF]), (0, CF.jsxs)("div", {
        className: "MatchListPaged",
        children: [NF.hidden && (0, CF.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: LF.hidden
        }), !NF.hidden && "loaded" === NF.status && 0 === NF.entries.length && (0, CF.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: LF.empty
        }), (0, CF.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [NF.entries.map((FF => (0, CF.jsx)(JF, {
            entry: FF,
            now: ZF,
            onOpen: uF
          }, FF.key))), "loading" === NF.status && (0, CF.jsx)(bF, {
            count: 0 === NF.entries.length ? 5 : 2
          })]
        }), "failed" === NF.status && (0, CF.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [HF("matchHistory:loadFailed"), (0, CF.jsx)(pF.e, {
            onClick: () => {
              GF({
                cursor: AF.cursor,
                n: AF.n + 1
              })
            },
            children: HF("matchHistory:tryAgain")
          })]
        }), "loaded" === NF.status && null !== NF.cursor && (0, CF.jsx)(pF.e, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            GF({
              cursor: NF.cursor,
              n: AF.n + 1
            })
          },
          children: HF("matchHistory:loadMore")
        })]
      })
    }

    function bF(FF) {
      let {
        count: LF
      } = FF;
      return (0, CF.jsx)(CF.Fragment, {
        children: Array.from({
          length: LF
        }, ((FF, LF) => (0, CF.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, LF)))
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);