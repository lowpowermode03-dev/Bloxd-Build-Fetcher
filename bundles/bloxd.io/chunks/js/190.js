export const id = 190;
export const ids = [190];
export const modules = {
  11079: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => bC,
      g: () => xC
    });
    zC(11083);
    var IC = zC(81),
      wC = zC(1598),
      cC = zC(1874),
      gC = zC(1692),
      yC = zC(1420),
      kC = zC.n(yC),
      GC = zC(1992),
      vC = zC(1918),
      pC = zC(2009),
      nC = zC(11088),
      MC = zC(11113),
      NC = zC(11175),
      iC = zC(11184),
      tC = zC(1889),
      JC = zC(1449);

    function fC(CC) {
      let {
        className: FC
      } = CC;
      const {
        t: zC
      } = (0, wC.D)();
      return (0, JC.jsx)(tC.g, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, JC.jsx)("div", {
          className: "CircleInfoTooltip",
          children: zC("matchHistory:potgMeaning")
        }),
        children: (0, JC.jsx)("button", {
          type: "button",
          className: kC()("PotgTerm", FC),
          "aria-label": zC("matchHistory:potgMeaning"),
          children: zC("matchHistory:potg")
        })
      })
    }
    var UC = zC(11192);

    function SC(CC, FC, zC) {
      const {
        t: cC
      } = (0, wC.D)(), [gC, yC] = (0, IC.useState)(zC ? "saved" : "idle");
      (0, IC.useEffect)((() => {
        yC(zC ? "saved" : "idle")
      }), [zC]);
      const kC = (0, UC.g)(gC);
      return {
        view: kC,
        note: null === kC.note ? null : cC(kC.note.key),
        save: () => {
          yC("saving"), CC.save(FC).then((CC => {
            "ok" in CC ? (yC("saved"), (0, iC.b)(FC, CC.clip.key)) : "notPlayed" === CC.error ? yC("failed") : yC(CC.error)
          }))
        }
      }
    }

    function PC(CC) {
      let {
        save: FC,
        game: zC,
        className: IC
      } = CC;
      const {
        t: cC
      } = (0, wC.D)(), {
        view: gC
      } = FC;
      return (0, JC.jsxs)(GC.k, {
        className: kC()("SaveMatchButton", IC, {
          Saved: gC.saved
        }),
        disabled: gC.disabled,
        loading: gC.loading,
        onClick: FC.save,
        analyticsClick: {
          id: "match_history.save",
          value: zC
        },
        children: [(0, JC.jsx)(vC.d, {
          name: "bookmark"
        }), " ", cC(gC.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function WC(CC) {
      let {
        source: FC,
        matchKey: zC,
        entry: cC,
        now: gC,
        goTo: yC
      } = CC;
      const {
        t: kC
      } = (0, wC.D)(), [vC, nC] = (0, IC.useState)({
        status: "loading"
      }), [MC, iC] = (0, IC.useState)(0);
      return (0, IC.useEffect)((() => {
        let CC = !1;
        return nC({
          status: "loading"
        }), FC.getReport(zC).then((FC => {
          CC || nC({
            status: "loaded",
            view: FC
          })
        }), (FC => {
          CC || nC({
            status: (0, NC.p)(FC) ? "gone" : "failed"
          })
        })), () => {
          CC = !0
        }
      }), [FC, zC, MC]), (0, JC.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === vC.status && (0, JC.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, JC.jsx)(pC.b, {})
        }), "gone" === vC.status && (0, JC.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: kC("matchHistory:matchGone")
        }), "failed" === vC.status && (0, JC.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [kC("matchHistory:reportFailed"), (0, JC.jsx)(GC.k, {
            onClick: () => {
              iC(MC + 1)
            },
            children: kC("matchHistory:tryAgain")
          })]
        }), "loaded" === vC.status && (0, JC.jsx)(VC, {
          view: vC.view,
          entry: cC,
          now: gC,
          goTo: yC,
          saver: FC.saver
        })]
      })
    }

    function VC(CC) {
      var FC;
      let {
        view: zC,
        entry: cC,
        now: gC,
        goTo: yC,
        saver: pC
      } = CC;
      const {
        t: tC,
        selectedLanguage: UC
      } = (0, wC.D)(), SC = (0, IC.useMemo)((() => (0, NC.i)(zC)), [zC]), [PC, WC] = (0, IC.useState)(!1), [VC, HC] = (0, IC.useState)(!1), [RC, OC] = (0, IC.useState)(null), bC = (0, NC.S)(zC.key, null !== (FC = null === cC || void 0 === cC ? void 0 : cC.savedKey) && void 0 !== FC ? FC : null, (0, iC.m)()), xC = (0, NC.P)(zC.key, bC), ZC = (0, NC.n)(zC.endedAt, null !== bC, gC) || (0, MC.i)(xC), EC = null !== pC ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", QC = (0, NC.y)(zC.game), DC = [null === QC ? zC.game : tC(QC), (0, wC.i)(UC.code, "matchHistory:title", zC.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, NC.e)(zC.lengthMs)].join(" \xb7 "), uC = SC.advanced.length > 0, qC = (0, NC.G)(zC), dC = (0, NC.u)(zC) ? GC.q : GC.k, hC = CC => {
        ZC ? HC(!0) : yC((0, NC.K)(xC, zC.game, null === CC ? {
          from: "start",
          followEntityId: (0, NC.C)(zC)
        } : {
          from: "playOfTheGame",
          followEntityId: CC
        }))
      };
      return (0, JC.jsxs)(JC.Fragment, {
        children: [(0, JC.jsxs)("div", {
          className: kC()("MatchReportHeader", `Result-${SC.result}`),
          children: [(0, JC.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, JC.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: tC(nC.d[SC.result])
            }), (0, JC.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: DC
            }), null !== qC && (0, JC.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, JC.jsx)(vC.d, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, JC.jsx)(fC, {}), (0, JC.jsx)("span", {
                className: "MatchReportPotgName",
                children: qC
              })]
            })]
          }), (0, JC.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, JC.jsxs)(GC.k, {
              className: kC()("MatchReportAction", {
                Expired: ZC
              }),
              onClick: () => {
                hC(null)
              },
              title: ZC ? tC(EC) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: ZC ? "expired" : zC.game
              },
              children: [(0, JC.jsx)(vC.d, {
                name: "play"
              }), " ", tC("matchHistory:watch")]
            }), null !== zC.potg && (0, JC.jsxs)(dC, {
              className: kC()("MatchReportAction", {
                Expired: ZC
              }),
              onClick: () => {
                hC((0, NC.E)(zC))
              },
              title: tC(ZC ? EC : "matchHistory:viewPotg"),
              ariaLabel: tC("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: ZC ? "expired" : zC.game
              },
              children: [(0, JC.jsx)(vC.d, {
                name: "trophy"
              }), " ", tC("matchHistory:potg")]
            }), null !== pC && (null !== bC || !ZC) && (0, JC.jsx)(aC, {
              saver: pC,
              matchKey: zC.key,
              game: zC.game,
              saved: null !== bC,
              onNote: OC
            }), uC && (0, JC.jsxs)(GC.k, {
              className: "MatchReportAction",
              onClick: () => {
                WC(!PC)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: PC ? "close" : "open"
              },
              children: [(0, JC.jsx)(vC.d, {
                name: PC ? "arrow-left" : "list"
              }), " ", tC(PC ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== RC && (0, JC.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: RC
          }), ZC && VC && (0, JC.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: tC(EC)
          })]
        }), (0, JC.jsx)(nC.f, {
          report: zC.report,
          view: SC,
          advancedOpen: PC,
          lobbyOutfits: !1
        })]
      })
    }

    function aC(CC) {
      let {
        saver: FC,
        matchKey: zC,
        game: wC,
        saved: cC,
        onNote: gC
      } = CC;
      const yC = SC(FC, zC, cC);
      return (0, IC.useEffect)((() => {
        gC(yC.note)
      }), [yC.note, gC]), (0, JC.jsx)(PC, {
        save: yC,
        game: wC,
        className: "MatchReportAction"
      })
    }
    var HC = zC(11201);
    const RC = "MatchHistoryPopup";

    function OC(CC) {
      let {
        name: FC,
        isOwnProfile: zC,
        source: cC,
        start: yC,
        goTo: kC,
        close: GC,
        back: vC
      } = CC;
      const {
        t: pC
      } = (0, wC.D)(), [nC, MC] = (0, IC.useState)("match" === yC.kind ? yC.entry : null), [NC] = (0, IC.useState)(Date.now), iC = "list" === yC.kind, tC = (0, IC.useRef)(null), fC = (0, IC.useRef)(0);
      (0, IC.useLayoutEffect)((() => {
        null !== tC.current && (tC.current.scrollTop = null === nC ? fC.current : 0)
      }), [nC]), vC.current = () => !(!iC || null === nC) && (MC(null), !0);
      return (0, JC.jsxs)(JC.Fragment, {
        children: [iC && null === nC && (0, JC.jsx)(gC.c, {
          children: pC("matchHistory:title")
        }), (0, JC.jsxs)("div", {
          ref: tC,
          className: "MatchHistoryOverlay",
          children: [iC && (0, JC.jsx)("div", {
            hidden: null !== nC,
            children: (0, JC.jsx)(HC.b, {
              texts: bC(pC, FC, zC),
              source: cC,
              now: NC,
              onOpen: CC => {
                var FC, zC;
                fC.current = null !== (FC = null === (zC = tC.current) || void 0 === zC ? void 0 : zC.scrollTop) && void 0 !== FC ? FC : 0, MC(CC)
              }
            })
          }), null !== nC && (0, JC.jsx)(WC, {
            source: cC,
            matchKey: nC.key,
            entry: nC,
            now: NC,
            goTo: CC => {
              GC(), kC(CC)
            }
          }, nC.key)]
        })]
      })
    }

    function bC(CC, FC, zC) {
      return {
        hidden: CC("matchHistory:hidden", {
          name: FC
        }),
        empty: CC(zC ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function xC(CC) {
      const FC = {
        current: () => !1
      };
      let zC = () => {};
      const IC = () => {
        FC.current() || zC()
      };
      cC.NotificationProvider.showCustomPopup({
        body: IC => (zC = IC, (0, JC.jsx)(OC, {
          ...CC,
          close: IC,
          back: FC
        })),
        middleScreenPopupClassName: RC,
        onExitButton: IC,
        dismiss: IC
      })
    }
  },
  11201: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => tC,
      d: () => iC
    });
    zC(11083);
    var IC = zC(81),
      wC = zC(11209),
      cC = zC(1598),
      gC = zC(2028),
      yC = zC(1992),
      kC = zC(1420),
      GC = zC.n(kC),
      vC = zC(1918),
      pC = zC(11175),
      nC = zC(11184),
      MC = zC(1449);

    function NC(CC) {
      var FC, zC, IC;
      let {
        entry: wC,
        now: yC,
        onOpen: kC
      } = CC;
      const {
        t: NC,
        selectedLanguage: iC
      } = (0, cC.D)(), tC = (0, pC.Y)(wC, (0, nC.m)()), JC = (0, pC.g)(tC), fC = (0, cC.q)(iC.code, "homePage:profileTimeAgo"), UC = (0, pC.y)(tC.game), SC = [null === UC ? tC.game : NC(UC), NC("homePage:profileTimeAgo", {
        time: (0, pC.O)(fC, tC.endedAt, yC)
      }), (0, pC.e)(tC.lengthMs)].join(" \xb7 ");
      return (0, MC.jsxs)("button", {
        type: "button",
        className: GC()("MatchHistoryRow", `Result-${null!==(FC=JC.result)&&void 0!==FC?FC:"none"}`),
        onClick: () => {
          kC(tC)
        },
        ...(0, gC.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: tC.game
        }),
        children: [(0, MC.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, MC.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== JC.resultKey && (0, MC.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: NC(JC.resultKey)
            }), null !== JC.place && (0, MC.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: NC("matchHistory:place", {
                place: JC.place
              })
            }), null !== JC.teamColour && (0, MC.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": JC.teamColour
              },
              title: null !== (zC = JC.teamName) && void 0 !== zC ? zC : void 0,
              children: (0, MC.jsx)("span", {
                className: "VisuallyHidden",
                children: NC("matchHistory:teamName", {
                  team: JC.teamName
                })
              })
            }), null !== JC.award && (0, MC.jsx)("span", {
              className: GC()("PostMatchTag", `Tag-${JC.award}`),
              children: NC("mvp" === JC.award ? "postMatch:mvp" : "postMatch:svp")
            }), JC.potg && (0, MC.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: NC("matchHistory:potgMeaning"),
              children: [(0, MC.jsx)(vC.d, {
                name: "trophy"
              }), " ", NC("matchHistory:potg")]
            }), JC.left && (0, MC.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: NC("postMatch:left")
            }), JC.saved && (0, MC.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: NC("matchHistory:saved"),
              children: [(0, MC.jsx)(vC.d, {
                name: "bookmark"
              }), (0, MC.jsx)("span", {
                className: "VisuallyHidden",
                children: NC("matchHistory:saved")
              })]
            })]
          }), (0, MC.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: SC
          })]
        }), null !== JC.kd && (0, MC.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, MC.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [JC.kd.kills, " / ", JC.kd.deaths]
          }), (0, MC.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (IC = JC.kd.ratio) && void 0 !== IC ? IC : NC("matchHistory:perfectKd"), " ", NC("matchHistory:kd")]
          })]
        }), JC.stats.length > 0 && (0, MC.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: JC.stats.map((CC => (0, MC.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: NC(CC.labelKey),
            children: [(0, MC.jsx)(vC.d, {
              name: CC.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, MC.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: CC.value
            }), (0, MC.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: NC(CC.labelKey)
            }), (0, MC.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: NC(CC.shortLabelKey)
            })]
          }, CC.key)))
        })]
      })
    }

    function iC(CC) {
      let {
        className: FC,
        title: zC,
        texts: kC,
        source: GC,
        onOpen: vC,
        onSeeMore: pC,
        seeMoreAnalytics: nC
      } = CC;
      const {
        t: iC
      } = (0, cC.D)(), [tC, fC] = (0, IC.useState)({
        status: "loading"
      }), [UC, SC] = (0, IC.useState)(0), [PC, WC] = (0, IC.useState)(Date.now);
      (0, IC.useEffect)((() => {
        let CC = !1;
        return fC({
          status: "loading"
        }), GC.getPage(null, wC.c).then((FC => {
          CC || (WC(Date.now()), fC({
            status: "loaded",
            page: FC
          }))
        }), (FC => {
          console.warn(`Failed to load ${zC}`, FC), CC || fC({
            status: "failed"
          })
        })), () => {
          CC = !0
        }
      }), [GC, UC, zC]);
      const VC = "loaded" === tC.status ? tC.page : null;
      return (0, MC.jsxs)("div", {
        className: `ProfileMatchList ${FC}`,
        children: [(0, MC.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: zC
        }), !0 === (null === VC || void 0 === VC ? void 0 : VC.hidden) && (0, MC.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: kC.hidden
        }), null !== VC && !VC.hidden && 0 === VC.entries.length && (0, MC.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: kC.empty
        }), "failed" === tC.status && (0, MC.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [iC("matchHistory:loadFailed"), (0, MC.jsx)(yC.k, {
            onClick: () => {
              SC(UC + 1)
            },
            children: iC("matchHistory:tryAgain")
          })]
        }), ("loading" === tC.status || null !== VC && VC.entries.length > 0) && (0, MC.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === tC.status && (0, MC.jsx)(JC, {
            count: wC.c
          }), null === VC || void 0 === VC ? void 0 : VC.entries.slice(0, wC.c).map((CC => (0, MC.jsx)(NC, {
            entry: CC,
            now: PC,
            onOpen: vC
          }, CC.key)))]
        }), null !== VC && null !== VC.cursor && VC.entries.length > 0 && (0, MC.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: pC,
          ...(0, gC.getAnalyticsClickAttributes)(nC),
          children: iC("matchHistory:seeMore")
        })]
      })
    }

    function tC(CC) {
      let {
        texts: FC,
        source: zC,
        now: gC,
        onOpen: kC
      } = CC;
      const {
        t: GC
      } = (0, cC.D)(), [vC, pC] = (0, IC.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [nC, iC] = (0, IC.useState)({
        cursor: null,
        n: 0
      });
      return (0, IC.useEffect)((() => {
        let CC = !1;
        return pC((CC => ({
          ...CC,
          status: "loading"
        }))), zC.getPage(nC.cursor, wC.b).then((FC => {
          CC || pC((CC => ({
            entries: null === nC.cursor ? FC.entries : [...CC.entries, ...FC.entries],
            cursor: FC.cursor,
            status: "loaded",
            hidden: FC.hidden
          })))
        }), (() => {
          CC || pC((CC => ({
            ...CC,
            status: "failed"
          })))
        })), () => {
          CC = !0
        }
      }), [zC, nC]), (0, MC.jsxs)("div", {
        className: "MatchListPaged",
        children: [vC.hidden && (0, MC.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: FC.hidden
        }), !vC.hidden && "loaded" === vC.status && 0 === vC.entries.length && (0, MC.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: FC.empty
        }), (0, MC.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [vC.entries.map((CC => (0, MC.jsx)(NC, {
            entry: CC,
            now: gC,
            onOpen: kC
          }, CC.key))), "loading" === vC.status && (0, MC.jsx)(JC, {
            count: 0 === vC.entries.length ? 5 : 2
          })]
        }), "failed" === vC.status && (0, MC.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [GC("matchHistory:loadFailed"), (0, MC.jsx)(yC.k, {
            onClick: () => {
              iC({
                cursor: nC.cursor,
                n: nC.n + 1
              })
            },
            children: GC("matchHistory:tryAgain")
          })]
        }), "loaded" === vC.status && null !== vC.cursor && (0, MC.jsx)(yC.k, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            iC({
              cursor: vC.cursor,
              n: nC.n + 1
            })
          },
          children: GC("matchHistory:loadMore")
        })]
      })
    }

    function JC(CC) {
      let {
        count: FC
      } = CC;
      return (0, MC.jsx)(MC.Fragment, {
        children: Array.from({
          length: FC
        }, ((CC, FC) => (0, MC.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, FC)))
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);