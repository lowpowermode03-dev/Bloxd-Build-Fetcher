export const id = 190;
export const ids = [190];
export const modules = {
  10858: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => tD,
      e: () => KD
    });
    aD(10867);
    var cD = aD(70),
      mD = aD(1522),
      kD = aD(1870),
      TD = aD(1642),
      vD = aD(1399),
      nD = aD.n(vD),
      sD = aD(2012),
      ID = aD(1911),
      uD = aD(2025),
      yD = aD(10870),
      SD = aD(10897),
      CD = aD(10943),
      FD = aD(10946),
      jD = aD(1883),
      VD = aD(1435);

    function eD(DD) {
      let {
        className: ED
      } = DD;
      const {
        t: aD
      } = (0, mD.H)();
      return (0, VD.jsx)(jD.d, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, VD.jsx)("div", {
          className: "CircleInfoTooltip",
          children: aD("matchHistory:potgMeaning")
        }),
        children: (0, VD.jsx)("button", {
          type: "button",
          className: nD()("PotgTerm", ED),
          "aria-label": aD("matchHistory:potgMeaning"),
          children: aD("matchHistory:potg")
        })
      })
    }
    var bD = aD(10953);

    function WD(DD) {
      let {
        save: ED,
        game: aD,
        className: cD
      } = DD;
      const {
        t: kD
      } = (0, mD.H)(), {
        view: TD
      } = ED;
      return (0, VD.jsxs)(sD.i, {
        className: nD()("SaveMatchButton", cD, {
          Saved: TD.saved
        }),
        disabled: TD.disabled,
        loading: TD.loading,
        onClick: ED.save,
        analyticsClick: {
          id: "match_history.save",
          value: aD
        },
        children: [(0, VD.jsx)(ID.e, {
          name: "bookmark"
        }), " ", kD(TD.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function wD(DD) {
      let {
        source: ED,
        matchKey: aD,
        entry: kD,
        now: TD,
        goTo: vD
      } = DD;
      const {
        t: nD
      } = (0, mD.H)(), [ID, yD] = (0, cD.useState)({
        status: "loading"
      }), [SD, FD] = (0, cD.useState)(0);
      return (0, cD.useEffect)((() => {
        let DD = !1;
        return yD({
          status: "loading"
        }), ED.getReport(aD).then((ED => {
          DD || yD({
            status: "loaded",
            view: ED
          })
        }), (ED => {
          DD || yD({
            status: (0, CD.m)(ED) ? "gone" : "failed"
          })
        })), () => {
          DD = !0
        }
      }), [ED, aD, SD]), (0, VD.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === ID.status && (0, VD.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, VD.jsx)(uD.c, {})
        }), "gone" === ID.status && (0, VD.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: nD("matchHistory:matchGone")
        }), "failed" === ID.status && (0, VD.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [nD("matchHistory:reportFailed"), (0, VD.jsx)(sD.i, {
            onClick: () => {
              FD(SD + 1)
            },
            children: nD("matchHistory:tryAgain")
          })]
        }), "loaded" === ID.status && (0, VD.jsx)(MD, {
          view: ID.view,
          entry: kD,
          now: TD,
          goTo: vD,
          saver: ED.saver
        })]
      })
    }

    function MD(DD) {
      var ED;
      let {
        view: aD,
        entry: kD,
        now: TD,
        goTo: vD,
        saver: uD
      } = DD;
      const {
        t: jD,
        selectedLanguage: bD
      } = (0, mD.H)(), WD = (0, cD.useMemo)((() => (0, CD.f)(aD)), [aD]), [wD, MD] = (0, cD.useState)(!1), [PD, ND] = (0, cD.useState)(!1), [GD, tD] = (0, cD.useState)(null), KD = (0, CD.M)(aD.key, null !== (ED = null === kD || void 0 === kD ? void 0 : kD.savedKey) && void 0 !== ED ? ED : null, (0, FD.o)()), HD = (0, CD.I)(aD.key, KD), QD = (0, CD.k)(aD.endedAt, null !== KD, TD) || (0, SD.k)(HD), rD = null !== uD ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", qD = (0, CD.u)(aD.game), BD = [null === qD ? aD.game : jD(qD), (0, mD.d)(bD.code, "matchHistory:title", aD.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, CD.d)(aD.lengthMs)].join(" \xb7 "), JD = WD.advanced.length > 0, RD = (0, CD.C)(aD), XD = (0, CD.t)(aD) ? sD.m : sD.i, oD = DD => {
        QD ? ND(!0) : vD((0, CD.G)(HD, aD.game, null === DD ? {
          from: "start",
          followEntityId: (0, CD.w)(aD)
        } : {
          from: "playOfTheGame",
          followEntityId: DD
        }))
      };
      return (0, VD.jsxs)(VD.Fragment, {
        children: [(0, VD.jsxs)("div", {
          className: nD()("MatchReportHeader", `Result-${WD.result}`),
          children: [(0, VD.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, VD.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: jD(yD.b[WD.result])
            }), (0, VD.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: BD
            }), null !== RD && (0, VD.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, VD.jsx)(ID.e, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, VD.jsx)(eD, {}), (0, VD.jsx)("span", {
                className: "MatchReportPotgName",
                children: RD
              })]
            })]
          }), (0, VD.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, VD.jsxs)(sD.i, {
              className: nD()("MatchReportAction", {
                Expired: QD
              }),
              onClick: () => {
                oD(null)
              },
              title: QD ? jD(rD) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: QD ? "expired" : aD.game
              },
              children: [(0, VD.jsx)(ID.e, {
                name: "play"
              }), " ", jD("matchHistory:watch")]
            }), null !== aD.potg && (0, VD.jsxs)(XD, {
              className: nD()("MatchReportAction", {
                Expired: QD
              }),
              onClick: () => {
                oD((0, CD.A)(aD))
              },
              title: jD(QD ? rD : "matchHistory:viewPotg"),
              ariaLabel: jD("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: QD ? "expired" : aD.game
              },
              children: [(0, VD.jsx)(ID.e, {
                name: "trophy"
              }), " ", jD("matchHistory:potg")]
            }), null !== uD && (null !== KD || !QD) && (0, VD.jsx)(AD, {
              saver: uD,
              matchKey: aD.key,
              game: aD.game,
              saved: null !== KD,
              onNote: tD
            }), JD && (0, VD.jsxs)(sD.i, {
              className: "MatchReportAction",
              onClick: () => {
                MD(!wD)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: wD ? "close" : "open"
              },
              children: [(0, VD.jsx)(ID.e, {
                name: wD ? "arrow-left" : "list"
              }), " ", jD(wD ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== GD && (0, VD.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: GD
          }), QD && PD && (0, VD.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: jD(rD)
          })]
        }), (0, VD.jsx)(yD.e, {
          report: aD.report,
          view: WD,
          advancedOpen: wD,
          lobbyOutfits: !1
        })]
      })
    }

    function AD(DD) {
      let {
        saver: ED,
        matchKey: aD,
        game: kD,
        saved: TD,
        onNote: vD
      } = DD;
      const nD = function(DD, ED, aD) {
        const {
          t: kD
        } = (0, mD.H)(), [TD, vD] = (0, cD.useState)(aD ? "saved" : "idle");
        (0, cD.useEffect)((() => {
          vD(aD ? "saved" : "idle")
        }), [aD]);
        const nD = (0, bD.e)(TD);
        return {
          view: nD,
          note: null === nD.note ? null : kD(nD.note.key),
          save: () => {
            vD("saving"), DD.save(ED).then((DD => {
              "ok" in DD ? (vD("saved"), (0, FD.e)(ED, DD.clip.key)) : "notPlayed" === DD.error ? vD("failed") : vD(DD.error)
            }))
          }
        }
      }(ED, aD, TD);
      return (0, cD.useEffect)((() => {
        vD(nD.note)
      }), [nD.note, vD]), (0, VD.jsx)(WD, {
        save: nD,
        game: kD,
        className: "MatchReportAction"
      })
    }
    var PD = aD(10960);
    const ND = "MatchHistoryPopup";

    function GD(DD) {
      let {
        name: ED,
        isOwnProfile: aD,
        source: kD,
        start: vD,
        goTo: nD,
        close: sD,
        back: ID
      } = DD;
      const {
        t: uD
      } = (0, mD.H)(), [yD, SD] = (0, cD.useState)("match" === vD.kind ? vD.entry : null), [CD] = (0, cD.useState)(Date.now), FD = "list" === vD.kind, jD = (0, cD.useRef)(null), eD = (0, cD.useRef)(0);
      (0, cD.useLayoutEffect)((() => {
        null !== jD.current && (jD.current.scrollTop = null === yD ? eD.current : 0)
      }), [yD]), ID.current = () => !(!FD || null === yD) && (SD(null), !0);
      return (0, VD.jsxs)(VD.Fragment, {
        children: [FD && null === yD && (0, VD.jsx)(TD.e, {
          children: uD("matchHistory:title")
        }), (0, VD.jsxs)("div", {
          ref: jD,
          className: "MatchHistoryOverlay",
          children: [FD && (0, VD.jsx)("div", {
            hidden: null !== yD,
            children: (0, VD.jsx)(PD.d, {
              texts: tD(uD, ED, aD),
              source: kD,
              now: CD,
              onOpen: DD => {
                var ED, aD;
                eD.current = null !== (ED = null === (aD = jD.current) || void 0 === aD ? void 0 : aD.scrollTop) && void 0 !== ED ? ED : 0, SD(DD)
              }
            })
          }), null !== yD && (0, VD.jsx)(wD, {
            source: kD,
            matchKey: yD.key,
            entry: yD,
            now: CD,
            goTo: DD => {
              sD(), nD(DD)
            }
          }, yD.key)]
        })]
      })
    }

    function tD(DD, ED, aD) {
      return {
        hidden: DD("matchHistory:hidden", {
          name: ED
        }),
        empty: DD(aD ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function KD(DD) {
      const ED = {
        current: () => !1
      };
      let aD = () => {};
      const cD = () => {
        ED.current() || aD()
      };
      kD.NotificationProvider.showCustomPopup({
        body: cD => (aD = cD, (0, VD.jsx)(GD, {
          ...DD,
          close: cD,
          back: ED
        })),
        middleScreenPopupClassName: ND,
        onExitButton: cD,
        dismiss: cD
      })
    }
  },
  10960: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => jD,
      h: () => FD
    });
    aD(10867);
    var cD = aD(70),
      mD = aD(10964),
      kD = aD(1522),
      TD = aD(2040),
      vD = aD(2012),
      nD = aD(1399),
      sD = aD.n(nD),
      ID = aD(1911),
      uD = aD(10943),
      yD = aD(10946),
      SD = aD(1435);

    function CD(DD) {
      var ED, aD, cD;
      let {
        entry: mD,
        now: vD,
        onOpen: nD
      } = DD;
      const {
        t: CD,
        selectedLanguage: FD
      } = (0, kD.H)(), jD = (0, uD.R)(mD, (0, yD.o)()), VD = (0, uD.e)(jD), eD = (0, kD.p)(FD.code, "homePage:profileTimeAgo"), bD = (0, uD.u)(jD.game), WD = [null === bD ? jD.game : CD(bD), CD("homePage:profileTimeAgo", {
        time: (0, uD.H)(eD, jD.endedAt, vD)
      }), (0, uD.d)(jD.lengthMs)].join(" \xb7 ");
      return (0, SD.jsxs)("button", {
        type: "button",
        className: sD()("MatchHistoryRow", `Result-${null!==(ED=VD.result)&&void 0!==ED?ED:"none"}`),
        onClick: () => {
          nD(jD)
        },
        ...(0, TD.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: jD.game
        }),
        children: [(0, SD.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, SD.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== VD.resultKey && (0, SD.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: CD(VD.resultKey)
            }), null !== VD.place && (0, SD.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: CD("matchHistory:place", {
                place: VD.place
              })
            }), null !== VD.teamColour && (0, SD.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": VD.teamColour
              },
              title: null !== (aD = VD.teamName) && void 0 !== aD ? aD : void 0,
              children: (0, SD.jsx)("span", {
                className: "VisuallyHidden",
                children: CD("matchHistory:teamName", {
                  team: VD.teamName
                })
              })
            }), null !== VD.award && (0, SD.jsx)("span", {
              className: sD()("PostMatchTag", `Tag-${VD.award}`),
              children: CD("mvp" === VD.award ? "postMatch:mvp" : "postMatch:svp")
            }), VD.potg && (0, SD.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: CD("matchHistory:potgMeaning"),
              children: [(0, SD.jsx)(ID.e, {
                name: "trophy"
              }), " ", CD("matchHistory:potg")]
            }), VD.left && (0, SD.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: CD("postMatch:left")
            }), VD.saved && (0, SD.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: CD("matchHistory:saved"),
              children: [(0, SD.jsx)(ID.e, {
                name: "bookmark"
              }), (0, SD.jsx)("span", {
                className: "VisuallyHidden",
                children: CD("matchHistory:saved")
              })]
            })]
          }), (0, SD.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: WD
          })]
        }), null !== VD.kd && (0, SD.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, SD.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [VD.kd.kills, " / ", VD.kd.deaths]
          }), (0, SD.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (cD = VD.kd.ratio) && void 0 !== cD ? cD : CD("matchHistory:perfectKd"), " ", CD("matchHistory:kd")]
          })]
        }), VD.stats.length > 0 && (0, SD.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: VD.stats.map((DD => (0, SD.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: CD(DD.labelKey),
            children: [(0, SD.jsx)(ID.e, {
              name: DD.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, SD.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: DD.value
            }), (0, SD.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: CD(DD.labelKey)
            }), (0, SD.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: CD(DD.shortLabelKey)
            })]
          }, DD.key)))
        })]
      })
    }

    function FD(DD) {
      let {
        className: ED,
        title: aD,
        texts: nD,
        source: sD,
        onOpen: ID,
        onSeeMore: uD,
        seeMoreAnalytics: yD
      } = DD;
      const {
        t: FD
      } = (0, kD.H)(), [jD, eD] = (0, cD.useState)({
        status: "loading"
      }), [bD, WD] = (0, cD.useState)(0), [wD, MD] = (0, cD.useState)(Date.now);
      (0, cD.useEffect)((() => {
        let DD = !1;
        return eD({
          status: "loading"
        }), sD.getPage(null, mD.g).then((ED => {
          DD || (MD(Date.now()), eD({
            status: "loaded",
            page: ED
          }))
        }), (ED => {
          console.warn(`Failed to load ${aD}`, ED), DD || eD({
            status: "failed"
          })
        })), () => {
          DD = !0
        }
      }), [sD, bD, aD]);
      const AD = "loaded" === jD.status ? jD.page : null;
      return (0, SD.jsxs)("div", {
        className: `ProfileMatchList ${ED}`,
        children: [(0, SD.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: aD
        }), !0 === (null === AD || void 0 === AD ? void 0 : AD.hidden) && (0, SD.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: nD.hidden
        }), null !== AD && !AD.hidden && 0 === AD.entries.length && (0, SD.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: nD.empty
        }), "failed" === jD.status && (0, SD.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [FD("matchHistory:loadFailed"), (0, SD.jsx)(vD.i, {
            onClick: () => {
              WD(bD + 1)
            },
            children: FD("matchHistory:tryAgain")
          })]
        }), ("loading" === jD.status || null !== AD && AD.entries.length > 0) && (0, SD.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === jD.status && (0, SD.jsx)(VD, {
            count: mD.g
          }), null === AD || void 0 === AD ? void 0 : AD.entries.slice(0, mD.g).map((DD => (0, SD.jsx)(CD, {
            entry: DD,
            now: wD,
            onOpen: ID
          }, DD.key)))]
        }), null !== AD && null !== AD.cursor && AD.entries.length > 0 && (0, SD.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: uD,
          ...(0, TD.getAnalyticsClickAttributes)(yD),
          children: FD("matchHistory:seeMore")
        })]
      })
    }

    function jD(DD) {
      let {
        texts: ED,
        source: aD,
        now: TD,
        onOpen: nD
      } = DD;
      const {
        t: sD
      } = (0, kD.H)(), [ID, uD] = (0, cD.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [yD, FD] = (0, cD.useState)({
        cursor: null,
        n: 0
      });
      return (0, cD.useEffect)((() => {
        let DD = !1;
        return uD((DD => ({
          ...DD,
          status: "loading"
        }))), aD.getPage(yD.cursor, mD.d).then((ED => {
          DD || uD((DD => ({
            entries: null === yD.cursor ? ED.entries : [...DD.entries, ...ED.entries],
            cursor: ED.cursor,
            status: "loaded",
            hidden: ED.hidden
          })))
        }), (() => {
          DD || uD((DD => ({
            ...DD,
            status: "failed"
          })))
        })), () => {
          DD = !0
        }
      }), [aD, yD]), (0, SD.jsxs)("div", {
        className: "MatchListPaged",
        children: [ID.hidden && (0, SD.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ED.hidden
        }), !ID.hidden && "loaded" === ID.status && 0 === ID.entries.length && (0, SD.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ED.empty
        }), (0, SD.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [ID.entries.map((DD => (0, SD.jsx)(CD, {
            entry: DD,
            now: TD,
            onOpen: nD
          }, DD.key))), "loading" === ID.status && (0, SD.jsx)(VD, {
            count: 0 === ID.entries.length ? 5 : 2
          })]
        }), "failed" === ID.status && (0, SD.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [sD("matchHistory:loadFailed"), (0, SD.jsx)(vD.i, {
            onClick: () => {
              FD({
                cursor: yD.cursor,
                n: yD.n + 1
              })
            },
            children: sD("matchHistory:tryAgain")
          })]
        }), "loaded" === ID.status && null !== ID.cursor && (0, SD.jsx)(vD.i, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            FD({
              cursor: ID.cursor,
              n: yD.n + 1
            })
          },
          children: sD("matchHistory:loadMore")
        })]
      })
    }

    function VD(DD) {
      let {
        count: ED
      } = DD;
      return (0, SD.jsx)(SD.Fragment, {
        children: Array.from({
          length: ED
        }, ((DD, ED) => (0, SD.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, ED)))
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);