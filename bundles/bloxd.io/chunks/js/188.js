export const id = 188;
export const ids = [188];
export const modules = {
  10605: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => LZ,
      g: () => eZ
    });
    QZ(10609);
    var aZ = QZ(74),
      sZ = QZ(1509),
      GZ = QZ(1782),
      pZ = QZ(1599),
      yZ = QZ(1360),
      rZ = QZ.n(yZ),
      NZ = QZ(1909),
      gZ = QZ(1829),
      IZ = QZ(1923),
      CZ = QZ(10618),
      KZ = QZ(10643),
      vZ = QZ(10707),
      uZ = QZ(10713),
      qZ = QZ(1794),
      zZ = QZ(1395);

    function hZ(ZZ) {
      let {
        className: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, sZ.J)();
      return (0, zZ.jsx)(qZ.h, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, zZ.jsx)("div", {
          className: "CircleInfoTooltip",
          children: QZ("matchHistory:potgMeaning")
        }),
        children: (0, zZ.jsx)("button", {
          type: "button",
          className: rZ()("PotgTerm", fZ),
          "aria-label": QZ("matchHistory:potgMeaning"),
          children: QZ("matchHistory:potg")
        })
      })
    }
    var oZ = QZ(10719);

    function nZ(ZZ) {
      let {
        save: fZ,
        game: QZ,
        className: aZ
      } = ZZ;
      const {
        t: GZ
      } = (0, sZ.J)(), {
        view: pZ
      } = fZ;
      return (0, zZ.jsxs)(NZ.g, {
        className: rZ()("SaveMatchButton", aZ, {
          Saved: pZ.saved
        }),
        disabled: pZ.disabled,
        loading: pZ.loading,
        onClick: fZ.save,
        analyticsClick: {
          id: "match_history.save",
          value: QZ
        },
        children: [(0, zZ.jsx)(gZ.d, {
          name: "bookmark"
        }), " ", GZ(pZ.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function JZ(ZZ) {
      let {
        source: fZ,
        matchKey: QZ,
        entry: GZ,
        now: pZ,
        goTo: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, sZ.J)(), [gZ, CZ] = (0, aZ.useState)({
        status: "loading"
      }), [KZ, uZ] = (0, aZ.useState)(0);
      return (0, aZ.useEffect)((() => {
        let ZZ = !1;
        return CZ({
          status: "loading"
        }), fZ.getReport(QZ).then((fZ => {
          ZZ || CZ({
            status: "loaded",
            view: fZ
          })
        }), (fZ => {
          ZZ || CZ({
            status: (0, vZ.r)(fZ) ? "gone" : "failed"
          })
        })), () => {
          ZZ = !0
        }
      }), [fZ, QZ, KZ]), (0, zZ.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === gZ.status && (0, zZ.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, zZ.jsx)(IZ.d, {})
        }), "gone" === gZ.status && (0, zZ.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: rZ("matchHistory:matchGone")
        }), "failed" === gZ.status && (0, zZ.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [rZ("matchHistory:reportFailed"), (0, zZ.jsx)(NZ.g, {
            onClick: () => {
              uZ(KZ + 1)
            },
            children: rZ("matchHistory:tryAgain")
          })]
        }), "loaded" === gZ.status && (0, zZ.jsx)(cZ, {
          view: gZ.view,
          entry: GZ,
          now: pZ,
          goTo: yZ,
          saver: fZ.saver
        })]
      })
    }

    function cZ(ZZ) {
      var fZ;
      let {
        view: QZ,
        entry: GZ,
        now: pZ,
        goTo: yZ,
        saver: IZ
      } = ZZ;
      const {
        t: qZ,
        selectedLanguage: oZ
      } = (0, sZ.J)(), nZ = (0, aZ.useMemo)((() => (0, vZ.j)(QZ)), [QZ]), [JZ, cZ] = (0, aZ.useState)(!1), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(null), eZ = (0, vZ.Q)(QZ.key, null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.savedKey) && void 0 !== fZ ? fZ : null, (0, uZ.k)()), MZ = (0, vZ.N)(QZ.key, eZ), XZ = (0, vZ.q)(QZ.endedAt, null !== eZ, pZ) || (0, KZ.f)(MZ), dZ = null !== IZ ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", EZ = (0, vZ.A)(QZ.game), tZ = [null === EZ ? QZ.game : qZ(EZ), (0, sZ.i)(oZ.code, "matchHistory:title", QZ.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, vZ.c)(QZ.lengthMs)].join(" \xb7 "), iZ = nZ.advanced.length > 0, HZ = (0, vZ.G)(QZ), PZ = (0, vZ.z)(QZ) ? NZ.k : NZ.g, UZ = ZZ => {
        XZ ? WZ(!0) : yZ((0, vZ.K)(MZ, QZ.game, null === ZZ ? {
          from: "start",
          followEntityId: (0, vZ.B)(QZ)
        } : {
          from: "playOfTheGame",
          followEntityId: ZZ
        }))
      };
      return (0, zZ.jsxs)(zZ.Fragment, {
        children: [(0, zZ.jsxs)("div", {
          className: rZ()("MatchReportHeader", `Result-${nZ.result}`),
          children: [(0, zZ.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, zZ.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: qZ(CZ.b[nZ.result])
            }), (0, zZ.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: tZ
            }), null !== HZ && (0, zZ.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, zZ.jsx)(gZ.d, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, zZ.jsx)(hZ, {}), (0, zZ.jsx)("span", {
                className: "MatchReportPotgName",
                children: HZ
              })]
            })]
          }), (0, zZ.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, zZ.jsxs)(NZ.g, {
              className: rZ()("MatchReportAction", {
                Expired: XZ
              }),
              onClick: () => {
                UZ(null)
              },
              title: XZ ? qZ(dZ) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: XZ ? "expired" : QZ.game
              },
              children: [(0, zZ.jsx)(gZ.d, {
                name: "play"
              }), " ", qZ("matchHistory:watch")]
            }), null !== QZ.potg && (0, zZ.jsxs)(PZ, {
              className: rZ()("MatchReportAction", {
                Expired: XZ
              }),
              onClick: () => {
                UZ((0, vZ.F)(QZ))
              },
              title: qZ(XZ ? dZ : "matchHistory:viewPotg"),
              ariaLabel: qZ("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: XZ ? "expired" : QZ.game
              },
              children: [(0, zZ.jsx)(gZ.d, {
                name: "trophy"
              }), " ", qZ("matchHistory:potg")]
            }), null !== IZ && (null !== eZ || !XZ) && (0, zZ.jsx)(bZ, {
              saver: IZ,
              matchKey: QZ.key,
              game: QZ.game,
              saved: null !== eZ,
              onNote: LZ
            }), iZ && (0, zZ.jsxs)(NZ.g, {
              className: "MatchReportAction",
              onClick: () => {
                cZ(!JZ)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: JZ ? "close" : "open"
              },
              children: [(0, zZ.jsx)(gZ.d, {
                name: JZ ? "arrow-left" : "list"
              }), " ", qZ(JZ ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== SZ && (0, zZ.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: SZ
          }), XZ && AZ && (0, zZ.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: qZ(dZ)
          })]
        }), (0, zZ.jsx)(CZ.f, {
          report: QZ.report,
          view: nZ,
          advancedOpen: JZ,
          lobbyOutfits: !1
        })]
      })
    }

    function bZ(ZZ) {
      let {
        saver: fZ,
        matchKey: QZ,
        game: GZ,
        saved: pZ,
        onNote: yZ
      } = ZZ;
      const rZ = function(ZZ, fZ, QZ) {
        const {
          t: GZ
        } = (0, sZ.J)(), [pZ, yZ] = (0, aZ.useState)(QZ ? "saved" : "idle");
        (0, aZ.useEffect)((() => {
          yZ(QZ ? "saved" : "idle")
        }), [QZ]);
        const rZ = (0, oZ.h)(pZ);
        return {
          view: rZ,
          note: null === rZ.note ? null : GZ(rZ.note.key),
          save: () => {
            yZ("saving"), ZZ.save(fZ).then((ZZ => {
              "ok" in ZZ ? (yZ("saved"), (0, uZ.b)(fZ, ZZ.clip.key)) : "notPlayed" === ZZ.error ? yZ("failed") : yZ(ZZ.error)
            }))
          }
        }
      }(fZ, QZ, pZ);
      return (0, aZ.useEffect)((() => {
        yZ(rZ.note)
      }), [rZ.note, yZ]), (0, zZ.jsx)(nZ, {
        save: rZ,
        game: GZ,
        className: "MatchReportAction"
      })
    }
    var AZ = QZ(10722);
    const WZ = "MatchHistoryPopup";

    function SZ(ZZ) {
      let {
        name: fZ,
        isOwnProfile: QZ,
        source: GZ,
        start: yZ,
        goTo: rZ,
        close: NZ,
        back: gZ
      } = ZZ;
      const {
        t: IZ
      } = (0, sZ.J)(), [CZ, KZ] = (0, aZ.useState)("match" === yZ.kind ? yZ.entry : null), [vZ] = (0, aZ.useState)(Date.now), uZ = "list" === yZ.kind, qZ = (0, aZ.useRef)(null), hZ = (0, aZ.useRef)(0);
      (0, aZ.useLayoutEffect)((() => {
        null !== qZ.current && (qZ.current.scrollTop = null === CZ ? hZ.current : 0)
      }), [CZ]), gZ.current = () => !(!uZ || null === CZ) && (KZ(null), !0);
      return (0, zZ.jsxs)(zZ.Fragment, {
        children: [uZ && null === CZ && (0, zZ.jsx)(pZ.d, {
          children: IZ("matchHistory:title")
        }), (0, zZ.jsxs)("div", {
          ref: qZ,
          className: "MatchHistoryOverlay",
          children: [uZ && (0, zZ.jsx)("div", {
            hidden: null !== CZ,
            children: (0, zZ.jsx)(AZ.b, {
              texts: LZ(IZ, fZ, QZ),
              source: GZ,
              now: vZ,
              onOpen: ZZ => {
                var fZ, QZ;
                hZ.current = null !== (fZ = null === (QZ = qZ.current) || void 0 === QZ ? void 0 : QZ.scrollTop) && void 0 !== fZ ? fZ : 0, KZ(ZZ)
              }
            })
          }), null !== CZ && (0, zZ.jsx)(JZ, {
            source: GZ,
            matchKey: CZ.key,
            entry: CZ,
            now: vZ,
            goTo: ZZ => {
              NZ(), rZ(ZZ)
            }
          }, CZ.key)]
        })]
      })
    }

    function LZ(ZZ, fZ, QZ) {
      return {
        hidden: ZZ("matchHistory:hidden", {
          name: fZ
        }),
        empty: ZZ(QZ ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function eZ(ZZ) {
      const fZ = {
        current: () => !1
      };
      let QZ = () => {};
      const aZ = () => {
        fZ.current() || QZ()
      };
      GZ.NotificationProvider.showCustomPopup({
        body: aZ => (QZ = aZ, (0, zZ.jsx)(SZ, {
          ...ZZ,
          close: aZ,
          back: fZ
        })),
        middleScreenPopupClassName: WZ,
        onExitButton: aZ,
        dismiss: aZ
      })
    }
  },
  10722: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => qZ,
      c: () => uZ
    });
    QZ(10609);
    var aZ = QZ(74),
      sZ = QZ(10728),
      GZ = QZ(1509),
      pZ = QZ(1937),
      yZ = QZ(1909),
      rZ = QZ(1360),
      NZ = QZ.n(rZ),
      gZ = QZ(1829),
      IZ = QZ(10707),
      CZ = QZ(10713),
      KZ = QZ(1395);

    function vZ(ZZ) {
      var fZ, QZ, aZ;
      let {
        entry: sZ,
        now: yZ,
        onOpen: rZ
      } = ZZ;
      const {
        t: vZ,
        selectedLanguage: uZ
      } = (0, GZ.J)(), qZ = (0, IZ.U)(sZ, (0, CZ.k)()), zZ = (0, IZ.f)(qZ), hZ = (0, GZ.r)(uZ.code, "homePage:profileTimeAgo"), oZ = (0, IZ.A)(qZ.game), nZ = [null === oZ ? qZ.game : vZ(oZ), vZ("homePage:profileTimeAgo", {
        time: (0, IZ.M)(hZ, qZ.endedAt, yZ)
      }), (0, IZ.c)(qZ.lengthMs)].join(" \xb7 ");
      return (0, KZ.jsxs)("button", {
        type: "button",
        className: NZ()("MatchHistoryRow", `Result-${null!==(fZ=zZ.result)&&void 0!==fZ?fZ:"none"}`),
        onClick: () => {
          rZ(qZ)
        },
        ...(0, pZ.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: qZ.game
        }),
        children: [(0, KZ.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, KZ.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== zZ.resultKey && (0, KZ.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: vZ(zZ.resultKey)
            }), null !== zZ.place && (0, KZ.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: vZ("matchHistory:place", {
                place: zZ.place
              })
            }), null !== zZ.teamColour && (0, KZ.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": zZ.teamColour
              },
              title: null !== (QZ = zZ.teamName) && void 0 !== QZ ? QZ : void 0,
              children: (0, KZ.jsx)("span", {
                className: "VisuallyHidden",
                children: vZ("matchHistory:teamName", {
                  team: zZ.teamName
                })
              })
            }), null !== zZ.award && (0, KZ.jsx)("span", {
              className: NZ()("PostMatchTag", `Tag-${zZ.award}`),
              children: vZ("mvp" === zZ.award ? "postMatch:mvp" : "postMatch:svp")
            }), zZ.potg && (0, KZ.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: vZ("matchHistory:potgMeaning"),
              children: [(0, KZ.jsx)(gZ.d, {
                name: "trophy"
              }), " ", vZ("matchHistory:potg")]
            }), zZ.left && (0, KZ.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: vZ("postMatch:left")
            }), zZ.saved && (0, KZ.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: vZ("matchHistory:saved"),
              children: [(0, KZ.jsx)(gZ.d, {
                name: "bookmark"
              }), (0, KZ.jsx)("span", {
                className: "VisuallyHidden",
                children: vZ("matchHistory:saved")
              })]
            })]
          }), (0, KZ.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: nZ
          })]
        }), null !== zZ.kd && (0, KZ.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, KZ.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [zZ.kd.kills, " / ", zZ.kd.deaths]
          }), (0, KZ.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (aZ = zZ.kd.ratio) && void 0 !== aZ ? aZ : vZ("matchHistory:perfectKd"), " ", vZ("matchHistory:kd")]
          })]
        }), zZ.stats.length > 0 && (0, KZ.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: zZ.stats.map((ZZ => (0, KZ.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: vZ(ZZ.labelKey),
            children: [(0, KZ.jsx)(gZ.d, {
              name: ZZ.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, KZ.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: ZZ.value
            }), (0, KZ.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: vZ(ZZ.labelKey)
            }), (0, KZ.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: vZ(ZZ.shortLabelKey)
            })]
          }, ZZ.key)))
        })]
      })
    }

    function uZ(ZZ) {
      let {
        className: fZ,
        title: QZ,
        texts: rZ,
        source: NZ,
        onOpen: gZ,
        onSeeMore: IZ,
        seeMoreAnalytics: CZ
      } = ZZ;
      const {
        t: uZ
      } = (0, GZ.J)(), [qZ, hZ] = (0, aZ.useState)({
        status: "loading"
      }), [oZ, nZ] = (0, aZ.useState)(0), [JZ, cZ] = (0, aZ.useState)(Date.now);
      (0, aZ.useEffect)((() => {
        let ZZ = !1;
        return hZ({
          status: "loading"
        }), NZ.getPage(null, sZ.h).then((fZ => {
          ZZ || (cZ(Date.now()), hZ({
            status: "loaded",
            page: fZ
          }))
        }), (fZ => {
          console.warn(`Failed to load ${QZ}`, fZ), ZZ || hZ({
            status: "failed"
          })
        })), () => {
          ZZ = !0
        }
      }), [NZ, oZ, QZ]);
      const bZ = "loaded" === qZ.status ? qZ.page : null;
      return (0, KZ.jsxs)("div", {
        className: `ProfileMatchList ${fZ}`,
        children: [(0, KZ.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: QZ
        }), !0 === (null === bZ || void 0 === bZ ? void 0 : bZ.hidden) && (0, KZ.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: rZ.hidden
        }), null !== bZ && !bZ.hidden && 0 === bZ.entries.length && (0, KZ.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: rZ.empty
        }), "failed" === qZ.status && (0, KZ.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [uZ("matchHistory:loadFailed"), (0, KZ.jsx)(yZ.g, {
            onClick: () => {
              nZ(oZ + 1)
            },
            children: uZ("matchHistory:tryAgain")
          })]
        }), ("loading" === qZ.status || null !== bZ && bZ.entries.length > 0) && (0, KZ.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === qZ.status && (0, KZ.jsx)(zZ, {
            count: sZ.h
          }), null === bZ || void 0 === bZ ? void 0 : bZ.entries.slice(0, sZ.h).map((ZZ => (0, KZ.jsx)(vZ, {
            entry: ZZ,
            now: JZ,
            onOpen: gZ
          }, ZZ.key)))]
        }), null !== bZ && null !== bZ.cursor && bZ.entries.length > 0 && (0, KZ.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: IZ,
          ...(0, pZ.getAnalyticsClickAttributes)(CZ),
          children: uZ("matchHistory:seeMore")
        })]
      })
    }

    function qZ(ZZ) {
      let {
        texts: fZ,
        source: QZ,
        now: pZ,
        onOpen: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, GZ.J)(), [gZ, IZ] = (0, aZ.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [CZ, uZ] = (0, aZ.useState)({
        cursor: null,
        n: 0
      });
      return (0, aZ.useEffect)((() => {
        let ZZ = !1;
        return IZ((ZZ => ({
          ...ZZ,
          status: "loading"
        }))), QZ.getPage(CZ.cursor, sZ.d).then((fZ => {
          ZZ || IZ((ZZ => ({
            entries: null === CZ.cursor ? fZ.entries : [...ZZ.entries, ...fZ.entries],
            cursor: fZ.cursor,
            status: "loaded",
            hidden: fZ.hidden
          })))
        }), (() => {
          ZZ || IZ((ZZ => ({
            ...ZZ,
            status: "failed"
          })))
        })), () => {
          ZZ = !0
        }
      }), [QZ, CZ]), (0, KZ.jsxs)("div", {
        className: "MatchListPaged",
        children: [gZ.hidden && (0, KZ.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: fZ.hidden
        }), !gZ.hidden && "loaded" === gZ.status && 0 === gZ.entries.length && (0, KZ.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: fZ.empty
        }), (0, KZ.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [gZ.entries.map((ZZ => (0, KZ.jsx)(vZ, {
            entry: ZZ,
            now: pZ,
            onOpen: rZ
          }, ZZ.key))), "loading" === gZ.status && (0, KZ.jsx)(zZ, {
            count: 0 === gZ.entries.length ? 5 : 2
          })]
        }), "failed" === gZ.status && (0, KZ.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [NZ("matchHistory:loadFailed"), (0, KZ.jsx)(yZ.g, {
            onClick: () => {
              uZ({
                cursor: CZ.cursor,
                n: CZ.n + 1
              })
            },
            children: NZ("matchHistory:tryAgain")
          })]
        }), "loaded" === gZ.status && null !== gZ.cursor && (0, KZ.jsx)(yZ.g, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            uZ({
              cursor: gZ.cursor,
              n: CZ.n + 1
            })
          },
          children: NZ("matchHistory:loadMore")
        })]
      })
    }

    function zZ(ZZ) {
      let {
        count: fZ
      } = ZZ;
      return (0, KZ.jsx)(KZ.Fragment, {
        children: Array.from({
          length: fZ
        }, ((ZZ, fZ) => (0, KZ.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, fZ)))
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);