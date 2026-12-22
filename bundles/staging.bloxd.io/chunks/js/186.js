export const id = 186;
export const ids = [186];
export const modules = {
  10115: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Tk,
      g: () => vk
    });
    Gk(10118);
    var Qk = Gk(68),
      hk = Gk(1424),
      ck = Gk(1757),
      xk = Gk(1533),
      Hk = Gk(1291),
      Jk = Gk.n(Hk),
      dk = Gk(1913),
      Zk = Gk(1807),
      jk = Gk(1922),
      Mk = Gk(10123),
      nk = Gk(10161),
      ek = Gk(10211),
      Xk = Gk(10216),
      Uk = Gk(1770),
      gk = Gk(1322);

    function lk(kk) {
      let {
        className: mk
      } = kk;
      const {
        t: Gk
      } = (0, hk.F)();
      return (0, gk.jsx)(Uk.h, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, gk.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Gk("matchHistory:potgMeaning")
        }),
        children: (0, gk.jsx)("button", {
          type: "button",
          className: Jk()("PotgTerm", mk),
          "aria-label": Gk("matchHistory:potgMeaning"),
          children: Gk("matchHistory:potg")
        })
      })
    }
    var pk = Gk(10220);

    function qk(kk) {
      let {
        save: mk,
        game: Gk,
        className: Qk
      } = kk;
      const {
        t: ck
      } = (0, hk.F)(), {
        view: xk
      } = mk;
      return (0, gk.jsxs)(dk.f, {
        className: Jk()("SaveMatchButton", Qk, {
          Saved: xk.saved
        }),
        disabled: xk.disabled,
        loading: xk.loading,
        onClick: mk.save,
        analyticsClick: {
          id: "match_history.save",
          value: Gk
        },
        children: [(0, gk.jsx)(Zk.c, {
          name: "bookmark"
        }), " ", ck(xk.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function Ck(kk) {
      let {
        source: mk,
        matchKey: Gk,
        entry: ck,
        now: xk,
        goTo: Hk
      } = kk;
      const {
        t: Jk
      } = (0, hk.F)(), [Zk, Mk] = (0, Qk.useState)({
        status: "loading"
      }), [nk, Xk] = (0, Qk.useState)(0);
      return (0, Qk.useEffect)((() => {
        let kk = !1;
        return Mk({
          status: "loading"
        }), mk.getReport(Gk).then((mk => {
          kk || Mk({
            status: "loaded",
            view: mk
          })
        }), (mk => {
          kk || Mk({
            status: (0, ek.o)(mk) ? "gone" : "failed"
          })
        })), () => {
          kk = !0
        }
      }), [mk, Gk, nk]), (0, gk.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === Zk.status && (0, gk.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, gk.jsx)(jk.b, {})
        }), "gone" === Zk.status && (0, gk.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: Jk("matchHistory:matchGone")
        }), "failed" === Zk.status && (0, gk.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [Jk("matchHistory:reportFailed"), (0, gk.jsx)(dk.f, {
            onClick: () => {
              Xk(nk + 1)
            },
            children: Jk("matchHistory:tryAgain")
          })]
        }), "loaded" === Zk.status && (0, gk.jsx)(Rk, {
          view: Zk.view,
          entry: ck,
          now: xk,
          goTo: Hk,
          saver: mk.saver
        })]
      })
    }

    function Rk(kk) {
      var mk;
      let {
        view: Gk,
        entry: ck,
        now: xk,
        goTo: Hk,
        saver: jk
      } = kk;
      const {
        t: Uk,
        selectedLanguage: pk
      } = (0, hk.F)(), qk = (0, Qk.useMemo)((() => (0, ek.l)(Gk)), [Gk]), [Ck, Rk] = (0, Qk.useState)(!1), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Tk] = (0, Qk.useState)(null), vk = (0, ek.H)(Gk.key, null !== (mk = null === ck || void 0 === ck ? void 0 : ck.savedKey) && void 0 !== mk ? mk : null, (0, Xk.l)()), Sk = (0, ek.G)(Gk.key, vk), uk = (0, ek.n)(Gk.endedAt, null !== vk, xk) || (0, nk.i)(Sk), Dk = null !== jk ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", ak = (0, ek.w)(Gk.game), wk = [null === ak ? Gk.game : Uk(ak), (0, hk.e)(pk.code, "matchHistory:title", Gk.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, ek.e)(Gk.lengthMs)].join(" \xb7 "), Ek = qk.advanced.length > 0, Yk = (0, ek.A)(Gk), Ok = (0, ek.s)(Gk) ? dk.k : dk.f, Kk = kk => {
        uk ? ik(!0) : Hk((0, ek.B)(Sk, Gk.game, kk))
      };
      return (0, gk.jsxs)(gk.Fragment, {
        children: [(0, gk.jsxs)("div", {
          className: Jk()("MatchReportHeader", `Result-${qk.result}`),
          children: [(0, gk.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, gk.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: Uk(Mk.d[qk.result])
            }), (0, gk.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: wk
            }), null !== Yk && (0, gk.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, gk.jsx)(Zk.c, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, gk.jsx)(lk, {}), (0, gk.jsx)("span", {
                className: "MatchReportPotgName",
                children: Yk
              })]
            })]
          }), (0, gk.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, gk.jsxs)(dk.f, {
              className: Jk()("MatchReportAction", {
                Expired: uk
              }),
              onClick: () => {
                Kk(null)
              },
              title: uk ? Uk(Dk) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: uk ? "expired" : Gk.game
              },
              children: [(0, gk.jsx)(Zk.c, {
                name: "play"
              }), " ", Uk("matchHistory:watch")]
            }), null !== Gk.potg && (0, gk.jsxs)(Ok, {
              className: Jk()("MatchReportAction", {
                Expired: uk
              }),
              onClick: () => {
                var kk, mk;
                Kk(null !== (kk = null === (mk = Gk.potg) || void 0 === mk ? void 0 : mk.vc) && void 0 !== kk ? kk : null)
              },
              title: Uk(uk ? Dk : "matchHistory:viewPotg"),
              ariaLabel: Uk("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: uk ? "expired" : Gk.game
              },
              children: [(0, gk.jsx)(Zk.c, {
                name: "trophy"
              }), " ", Uk("matchHistory:potg")]
            }), null !== jk && (null !== vk || !uk) && (0, gk.jsx)(Pk, {
              saver: jk,
              matchKey: Gk.key,
              game: Gk.game,
              saved: null !== vk,
              onNote: Tk
            }), Ek && (0, gk.jsxs)(dk.f, {
              className: "MatchReportAction",
              onClick: () => {
                Rk(!Ck)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: Ck ? "close" : "open"
              },
              children: [(0, gk.jsx)(Zk.c, {
                name: Ck ? "arrow-left" : "list"
              }), " ", Uk(Ck ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== Ik && (0, gk.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Ik
          }), uk && Lk && (0, gk.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Uk(Dk)
          })]
        }), (0, gk.jsx)(Mk.e, {
          Ej: Gk.Ej,
          view: qk,
          advancedOpen: Ck,
          lobbyOutfits: !1
        })]
      })
    }

    function Pk(kk) {
      let {
        saver: mk,
        matchKey: Gk,
        game: ck,
        saved: xk,
        onNote: Hk
      } = kk;
      const Jk = function(kk, mk, Gk) {
        const {
          t: ck
        } = (0, hk.F)(), [xk, Hk] = (0, Qk.useState)(Gk ? "saved" : "idle");
        (0, Qk.useEffect)((() => {
          Hk(Gk ? "saved" : "idle")
        }), [Gk]);
        const Jk = (0, pk.f)(xk);
        return {
          view: Jk,
          note: null === Jk.note ? null : ck(Jk.note.key),
          save: () => {
            Hk("saving"), kk.save(mk).then((kk => {
              "ok" in kk ? (Hk("saved"), (0, Xk.e)(mk, kk.clip.key)) : "notPlayed" === kk.error ? Hk("failed") : Hk(kk.error)
            }))
          }
        }
      }(mk, Gk, xk);
      return (0, Qk.useEffect)((() => {
        Hk(Jk.note)
      }), [Jk.note, Hk]), (0, gk.jsx)(qk, {
        save: Jk,
        game: ck,
        className: "MatchReportAction"
      })
    }
    var Lk = Gk(10228);
    const ik = "MatchHistoryPopup";

    function Ik(kk) {
      let {
        name: mk,
        isOwnProfile: Gk,
        source: ck,
        start: Hk,
        goTo: Jk,
        close: dk,
        back: Zk
      } = kk;
      const {
        t: jk
      } = (0, hk.F)(), [Mk, nk] = (0, Qk.useState)("match" === Hk.kind ? Hk.entry : null), [ek] = (0, Qk.useState)(Date.now), Xk = "list" === Hk.kind, Uk = (0, Qk.useRef)(null), lk = (0, Qk.useRef)(0);
      (0, Qk.useLayoutEffect)((() => {
        null !== Uk.current && (Uk.current.scrollTop = null === Mk ? lk.current : 0)
      }), [Mk]), Zk.current = () => !(!Xk || null === Mk) && (nk(null), !0);
      return (0, gk.jsxs)("div", {
        ref: Uk,
        className: "MatchHistoryOverlay",
        children: [Xk && (0, gk.jsxs)("div", {
          className: "MatchHistoryOverlayList",
          hidden: null !== Mk,
          children: [(0, gk.jsx)(xk.d, {
            children: jk("matchHistory:title")
          }), (0, gk.jsx)(Lk.d, {
            texts: Tk(jk, mk, Gk),
            source: ck,
            now: ek,
            onOpen: kk => {
              var mk, Gk;
              lk.current = null !== (mk = null === (Gk = Uk.current) || void 0 === Gk ? void 0 : Gk.scrollTop) && void 0 !== mk ? mk : 0, nk(kk)
            }
          })]
        }), null !== Mk && (0, gk.jsx)(Ck, {
          source: ck,
          matchKey: Mk.key,
          entry: Mk,
          now: ek,
          goTo: kk => {
            dk(), Jk(kk)
          }
        }, Mk.key)]
      })
    }

    function Tk(kk, mk, Gk) {
      return {
        hidden: kk("matchHistory:hidden", {
          name: mk
        }),
        empty: kk(Gk ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function vk(kk) {
      const mk = {
        current: () => !1
      };
      let Gk = () => {};
      const Qk = () => {
        mk.current() || Gk()
      };
      ck.NotificationProvider.showCustomPopup({
        body: Qk => (Gk = Qk, (0, gk.jsx)(Ik, {
          ...kk,
          close: Qk,
          back: mk
        })),
        middleScreenPopupClassName: ik,
        onExitButton: Qk,
        dismiss: Qk
      })
    }
  },
  10228: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Uk,
      f: () => Xk
    });
    Gk(10118);
    var Qk = Gk(68),
      hk = Gk(10236),
      ck = Gk(1424),
      xk = Gk(1935),
      Hk = Gk(1913),
      Jk = Gk(1291),
      dk = Gk.n(Jk),
      Zk = Gk(1807),
      jk = Gk(10211),
      Mk = Gk(10216),
      nk = Gk(1322);

    function ek(kk) {
      var mk, Gk, Qk;
      let {
        entry: hk,
        now: Hk,
        onOpen: Jk
      } = kk;
      const {
        t: ek,
        selectedLanguage: Xk
      } = (0, ck.F)(), Uk = (0, jk.L)(hk, (0, Mk.l)()), gk = (0, jk.h)(Uk), lk = (0, ck.o)(Xk.code, "homePage:profileTimeAgo"), pk = (0, jk.w)(Uk.game), qk = [null === pk ? Uk.game : ek(pk), ek("homePage:profileTimeAgo", {
        time: (0, jk.D)(lk, Uk.endedAt, Hk)
      }), (0, jk.e)(Uk.lengthMs)].join(" \xb7 ");
      return (0, nk.jsxs)("button", {
        type: "button",
        className: dk()("MatchHistoryRow", `Result-${null!==(mk=gk.result)&&void 0!==mk?mk:"none"}`),
        onClick: () => {
          Jk(Uk)
        },
        ...(0, xk.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: Uk.game
        }),
        children: [(0, nk.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, nk.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== gk.resultKey && (0, nk.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: ek(gk.resultKey)
            }), null !== gk.place && (0, nk.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: ek("matchHistory:place", {
                place: gk.place
              })
            }), null !== gk.teamColour && (0, nk.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": gk.teamColour
              },
              title: null !== (Gk = gk.teamName) && void 0 !== Gk ? Gk : void 0,
              children: (0, nk.jsx)("span", {
                className: "VisuallyHidden",
                children: ek("matchHistory:teamName", {
                  team: gk.teamName
                })
              })
            }), null !== gk.award && (0, nk.jsx)("span", {
              className: dk()("PostMatchTag", `Tag-${gk.award}`),
              children: ek("mvp" === gk.award ? "postMatch:mvp" : "postMatch:svp")
            }), gk.potg && (0, nk.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: ek("matchHistory:potgMeaning"),
              children: [(0, nk.jsx)(Zk.c, {
                name: "trophy"
              }), " ", ek("matchHistory:potg")]
            }), gk.left && (0, nk.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: ek("postMatch:left")
            }), gk.saved && (0, nk.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: ek("matchHistory:saved"),
              children: [(0, nk.jsx)(Zk.c, {
                name: "bookmark"
              }), (0, nk.jsx)("span", {
                className: "VisuallyHidden",
                children: ek("matchHistory:saved")
              })]
            })]
          }), (0, nk.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: qk
          })]
        }), null !== gk.kd && (0, nk.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, nk.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [gk.kd.kills, " / ", gk.kd.deaths]
          }), (0, nk.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (Qk = gk.kd.ratio) && void 0 !== Qk ? Qk : ek("matchHistory:perfectKd"), " ", ek("matchHistory:kd")]
          })]
        }), gk.stats.length > 0 && (0, nk.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: gk.stats.map((kk => (0, nk.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: ek(kk.labelKey),
            children: [(0, nk.jsx)(Zk.c, {
              name: kk.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, nk.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: kk.value
            }), (0, nk.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: ek(kk.labelKey)
            }), (0, nk.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: ek(kk.shortLabelKey)
            })]
          }, kk.key)))
        })]
      })
    }

    function Xk(kk) {
      let {
        className: mk,
        title: Gk,
        texts: Jk,
        source: dk,
        onOpen: Zk,
        onSeeMore: jk,
        seeMoreAnalytics: Mk
      } = kk;
      const {
        t: Xk
      } = (0, ck.F)(), [Uk, lk] = (0, Qk.useState)({
        status: "loading"
      }), [pk, qk] = (0, Qk.useState)(0), [Ck, Rk] = (0, Qk.useState)(Date.now);
      (0, Qk.useEffect)((() => {
        let kk = !1;
        return lk({
          status: "loading"
        }), dk.getPage(null, hk.g).then((mk => {
          kk || (Rk(Date.now()), lk({
            status: "loaded",
            page: mk
          }))
        }), (mk => {
          console.warn(`Failed to load ${Gk}`, mk), kk || lk({
            status: "failed"
          })
        })), () => {
          kk = !0
        }
      }), [dk, pk, Gk]);
      const Pk = "loaded" === Uk.status ? Uk.page : null;
      return (0, nk.jsxs)("div", {
        className: `ProfileMatchList ${mk}`,
        children: [(0, nk.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Gk
        }), !0 === (null === Pk || void 0 === Pk ? void 0 : Pk.hidden) && (0, nk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Jk.hidden
        }), null !== Pk && !Pk.hidden && 0 === Pk.entries.length && (0, nk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Jk.empty
        }), "failed" === Uk.status && (0, nk.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Xk("matchHistory:loadFailed"), (0, nk.jsx)(Hk.f, {
            onClick: () => {
              qk(pk + 1)
            },
            children: Xk("matchHistory:tryAgain")
          })]
        }), ("loading" === Uk.status || null !== Pk && Pk.entries.length > 0) && (0, nk.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === Uk.status && (0, nk.jsx)(gk, {
            count: hk.g
          }), null === Pk || void 0 === Pk ? void 0 : Pk.entries.slice(0, hk.g).map((kk => (0, nk.jsx)(ek, {
            entry: kk,
            now: Ck,
            onOpen: Zk
          }, kk.key)))]
        }), null !== Pk && null !== Pk.cursor && Pk.entries.length > 0 && (0, nk.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: jk,
          ...(0, xk.getAnalyticsClickAttributes)(Mk),
          children: Xk("matchHistory:seeMore")
        })]
      })
    }

    function Uk(kk) {
      let {
        texts: mk,
        source: Gk,
        now: xk,
        onOpen: Jk
      } = kk;
      const {
        t: dk
      } = (0, ck.F)(), [Zk, jk] = (0, Qk.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [Mk, Xk] = (0, Qk.useState)({
        cursor: null,
        n: 0
      });
      return (0, Qk.useEffect)((() => {
        let kk = !1;
        return jk((kk => ({
          ...kk,
          status: "loading"
        }))), Gk.getPage(Mk.cursor, hk.c).then((mk => {
          kk || jk((kk => ({
            entries: null === Mk.cursor ? mk.entries : [...kk.entries, ...mk.entries],
            cursor: mk.cursor,
            status: "loaded",
            hidden: mk.hidden
          })))
        }), (() => {
          kk || jk((kk => ({
            ...kk,
            status: "failed"
          })))
        })), () => {
          kk = !0
        }
      }), [Gk, Mk]), (0, nk.jsxs)("div", {
        className: "MatchListPaged",
        children: [Zk.hidden && (0, nk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: mk.hidden
        }), !Zk.hidden && "loaded" === Zk.status && 0 === Zk.entries.length && (0, nk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: mk.empty
        }), (0, nk.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [Zk.entries.map((kk => (0, nk.jsx)(ek, {
            entry: kk,
            now: xk,
            onOpen: Jk
          }, kk.key))), "loading" === Zk.status && (0, nk.jsx)(gk, {
            count: 0 === Zk.entries.length ? 5 : 2
          })]
        }), "failed" === Zk.status && (0, nk.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [dk("matchHistory:loadFailed"), (0, nk.jsx)(Hk.f, {
            onClick: () => {
              Xk({
                cursor: Mk.cursor,
                n: Mk.n + 1
              })
            },
            children: dk("matchHistory:tryAgain")
          })]
        }), "loaded" === Zk.status && null !== Zk.cursor && (0, nk.jsx)(Hk.f, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            Xk({
              cursor: Zk.cursor,
              n: Mk.n + 1
            })
          },
          children: dk("matchHistory:loadMore")
        })]
      })
    }

    function gk(kk) {
      let {
        count: mk
      } = kk;
      return (0, nk.jsx)(nk.Fragment, {
        children: Array.from({
          length: mk
        }, ((kk, mk) => (0, nk.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, mk)))
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);