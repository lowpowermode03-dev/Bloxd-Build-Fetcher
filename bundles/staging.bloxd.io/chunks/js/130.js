export const id = 130;
export const ids = [130];
export const modules = {
  10399: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => it,
      h: () => Wt,
      i: () => Zt,
      k: () => Mt,
      m: () => ft
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1452),
      gt = Bt(2625),
      Lt = Bt(1815),
      Yt = Bt(4343),
      Dt = Bt(2532),
      dt = Bt(10406),
      xt = Bt(10409),
      nt = Bt(10414),
      Ut = Bt(1338);

    function Mt(tt) {
      var rt;
      let {
        report: Bt,
        group: kt
      } = tt;
      const St = null === (rt = Bt.teamLabels) || void 0 === rt ? void 0 : rt[kt.team];
      return (0, Ut.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === kt.colour ? void 0 : (0, nt.e)(kt.colour)
        },
        children: [void 0 !== St && (0, Ut.jsx)(Dt.c, {
          text: St
        }), void 0 === St && kt.team]
      })
    }

    function it(tt) {
      let {
        row: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)();
      return rt.isMvp || rt.isSvp ? (0, Ut.jsx)("span", {
        className: St()("PostMatchTag", rt.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: Bt(rt.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function Wt(tt) {
      let {
        row: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)();
      return !0 !== rt.left ? null : (0, Ut.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: Bt("postMatch:left")
      })
    }

    function ft(tt) {
      let {
        row: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)();
      return rt.isViewer ? (0, Ut.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: Bt("postMatch:you")
      }) : null
    }
    const Kt = 6;

    function Zt(tt) {
      let {
        view: rt,
        lobbyOutfits: Bt
      } = tt;
      const kt = rt.groups.flatMap((tt => {
        if (rt.report.teams || tt.rows.length <= Kt) return [{
          key: tt.team,
          group: tt
        }];
        const Bt = Math.ceil(tt.rows.length / 2);
        return [{
          key: `${tt.team}-1`,
          group: {
            ...tt,
            rows: tt.rows.slice(0, Bt)
          }
        }, {
          key: `${tt.team}-2`,
          group: {
            ...tt,
            rows: tt.rows.slice(Bt)
          }
        }]
      }));
      return (0, Ut.jsx)("div", {
        className: St()("PostMatchScoreboard", {
          SingleTable: 1 === kt.length
        }),
        children: kt.map((tt => (0, Ut.jsx)(Xt, {
          view: rt,
          group: tt.group,
          lobbyOutfits: Bt
        }, tt.key)))
      })
    }

    function Xt(tt) {
      var rt;
      let {
        view: Bt,
        group: kt,
        lobbyOutfits: Dt
      } = tt;
      const {
        t: nt
      } = (0, Nt.B)(), Kt = (0, gt.d)("players", dt.d), Zt = Dt ? Kt : dt.d, {
        columns: Xt
      } = Bt.report, Qt = !Bt.report.teams;
      return (0, Ut.jsxs)("table", {
        className: St()("PostMatchTable", {
          Won: kt.won
        }),
        style: {
          "--teamColour": null !== (rt = kt.colour) && void 0 !== rt ? rt : void 0
        },
        children: [(0, Ut.jsx)("thead", {
          children: (0, Ut.jsxs)("tr", {
            children: [(0, Ut.jsxs)("th", {
              className: "PostMatchTableName",
              children: [Qt && nt("postMatch:player"), !Qt && (0, Ut.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, Ut.jsx)(Mt, {
                  report: Bt.report,
                  group: kt
                }), kt.won && (0, Ut.jsx)(Lt.b, {
                  name: "trophy"
                })]
              })]
            }), Xt.map((tt => (0, Ut.jsx)("th", {
              children: (0, Ut.jsx)(xt.d, {
                column: tt
              })
            }, tt.key)))]
          })
        }), (0, Ut.jsx)("tbody", {
          children: kt.rows.map((tt => {
            const rt = (0, dt.v)(tt, Zt.byId);
            return (0, Ut.jsxs)("tr", {
              className: St()({
                IsLocal: tt.isLocal,
                Won: tt.won,
                Left: !0 === tt.left
              }),
              children: [(0, Ut.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, Ut.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [Qt && (0, Ut.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, dt.r)(tt)
                  }), (0, Ut.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: rt && (0, Ut.jsx)(Yt.c, {
                      cosmetics: rt
                    })
                  }), (0, Ut.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: tt.name
                  }), (0, Ut.jsx)(ft, {
                    row: tt
                  }), (0, Ut.jsx)(it, {
                    row: tt
                  }), (0, Ut.jsx)(Wt, {
                    row: tt
                  })]
                })
              }), Xt.map((rt => {
                var Bt;
                return (0, Ut.jsx)("td", {
                  children: null !== (Bt = tt.stats[rt.key]) && void 0 !== Bt ? Bt : 0
                }, rt.key)
              }))]
            }, tt.index)
          }))
        })]
      })
    }
  },
  10409: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt
    });
    var kt = Bt(1815),
      St = Bt(2755),
      Nt = Bt(2532),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        column: rt
      } = tt;
      const Bt = rt.icon;
      return void 0 === Bt ? null : "item" in Bt ? (0, gt.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, gt.jsx)(St.e, {
          itemName: Bt.item,
          amount: 0
        })
      }) : (0, gt.jsx)(kt.b, {
        className: "PostMatchStatIcon",
        name: Bt.icon
      })
    }

    function Yt(tt) {
      let {
        column: rt
      } = tt;
      return (0, gt.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, gt.jsx)(Lt, {
          column: rt
        }), (0, gt.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, gt.jsx)(Nt.c, {
            text: rt.label
          })
        })]
      })
    }
  },
  10394: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Wt,
      f: () => ft
    });
    var kt = Bt(10399),
      St = Bt(69),
      Nt = Bt(1313),
      gt = Bt.n(Nt),
      Lt = Bt(2625),
      Yt = Bt(1815),
      Dt = Bt(4343),
      dt = Bt(2532),
      xt = Bt(10406),
      nt = Bt(10409),
      Ut = Bt(7197),
      Mt = Bt(1338);

    function it(tt) {
      let {
        view: rt,
        lobbyOutfits: Bt
      } = tt;
      const Nt = (0, Lt.d)("players", xt.d),
        it = Bt ? Nt : xt.d,
        Wt = rt.advanced,
        [ft, Kt] = (0, St.useState)((() => new Set)),
        Zt = rt.groups.flatMap((tt => tt.rows)),
        Xt = (0, St.useRef)(null),
        {
          after: Qt
        } = (0, Ut.g)(Xt, "x");
      return (0, Mt.jsx)("div", {
        ref: Xt,
        className: gt()("PostMatchAdvanced", {
          MoreRight: Qt
        }),
        children: (0, Mt.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, Mt.jsx)("thead", {
            children: (0, Mt.jsxs)("tr", {
              children: [(0, Mt.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), Zt.map((tt => {
                var rt;
                const Bt = (0, xt.v)(tt, it.byId);
                return (0, Mt.jsxs)("th", {
                  className: gt()("PostMatchAdvancedPlayer", {
                    IsLocal: tt.isLocal,
                    Left: !0 === tt.left
                  }),
                  style: {
                    "--teamColour": null !== (rt = tt.colour) && void 0 !== rt ? rt : void 0
                  },
                  children: [(0, Mt.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: Bt && (0, Mt.jsx)(Dt.c, {
                      cosmetics: Bt
                    })
                  }), (0, Mt.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: tt.name
                  }), (0, Mt.jsx)(kt.m, {
                    row: tt
                  }), (0, Mt.jsx)(kt.e, {
                    row: tt
                  }), (0, Mt.jsx)(kt.h, {
                    row: tt
                  })]
                }, tt.index)
              }))]
            })
          }), (0, Mt.jsx)("tbody", {
            children: Wt.map((tt => {
              const rt = ft.has(tt.key);
              return (0, Mt.jsxs)(St.Fragment, {
                children: [(0, Mt.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, Mt.jsx)("th", {
                    colSpan: Zt.length + 1,
                    children: (0, Mt.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !rt,
                      onClick: () => {
                        const Bt = new Set(ft);
                        rt ? Bt.delete(tt.key) : Bt.add(tt.key), Kt(Bt)
                      },
                      children: [(0, Mt.jsx)(Yt.b, {
                        name: "angle-down",
                        className: gt()("PostMatchAdvancedChevron", {
                          Folded: rt
                        })
                      }), (0, Mt.jsx)(dt.c, {
                        text: tt.label
                      })]
                    })
                  })
                }), !rt && tt.columns.map((tt => (0, Mt.jsxs)("tr", {
                  children: [(0, Mt.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, Mt.jsx)(nt.d, {
                      column: tt
                    })
                  }), Zt.map((rt => {
                    var Bt;
                    return (0, Mt.jsx)("td", {
                      className: gt()({
                        IsLocal: rt.isLocal,
                        Left: !0 === rt.left
                      }),
                      children: (null !== (Bt = rt.stats[tt.key]) && void 0 !== Bt ? Bt : 0).toLocaleString()
                    }, rt.index)
                  }))]
                }, tt.key)))]
              }, tt.key)
            }))
          })]
        })
      })
    }
    const Wt = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function ft(tt) {
      let {
        report: rt,
        view: Bt,
        advancedOpen: St,
        lobbyOutfits: Nt = !0
      } = tt;
      return (0, Mt.jsxs)("div", {
        className: "PostMatchBody",
        children: [St && (0, Mt.jsx)(it, {
          view: Bt,
          lobbyOutfits: Nt
        }), !St && rt.columns.length > 0 && (0, Mt.jsx)(kt.i, {
          view: Bt,
          lobbyOutfits: Nt
        })]
      })
    }
  },
  10406: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => gt,
      d: () => xt,
      g: () => Wt,
      i: () => nt,
      m: () => Lt,
      p: () => Dt,
      r: () => dt,
      v: () => Ut,
      x: () => ft,
      y: () => it
    });
    var kt = Bt(155),
      St = Bt(7341);
    const Nt = 4;

    function gt(tt) {
      return Math.min(tt.winners.length, Nt)
    }

    function Lt(tt, rt) {
      var Bt;
      let St = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Nt = new Set(tt.winnerIndices),
        gt = new Set(tt.svpIndices),
        Lt = tt.players.map(((Bt, Lt) => {
          var Yt;
          return {
            ...Bt,
            index: Lt,
            isLocal: null !== rt && Bt.id === rt,
            isViewer: null !== St && St !== rt && Bt.id === St,
            won: Nt.has(Lt),
            isMvp: tt.mvpIndex === Lt,
            isSvp: gt.has(Lt),
            colour: tt.teams && null !== Bt.team && null !== (Yt = (0, kt.bb)(Bt.team)) && void 0 !== Yt ? Yt : null
          }
        })),
        Dt = null !== (Bt = Lt.find((tt => tt.isLocal))) && void 0 !== Bt ? Bt : null,
        dt = tt.teams ? function(tt) {
          const rt = new Map;
          for (const kt of tt) {
            var Bt;
            const tt = null !== (Bt = kt.team) && void 0 !== Bt ? Bt : "";
            let St = rt.get(tt);
            void 0 === St && (St = {
              team: tt,
              colour: kt.colour,
              won: !1,
              rows: []
            }, rt.set(tt, St)), St.won ||= kt.won, St.rows.push(kt)
          }
          return [...rt.values()]
        }(Lt) : [{
          team: "",
          colour: null,
          won: !1,
          rows: Lt
        }];
      return {
        report: tt,
        result: Yt(tt, Dt),
        rows: Lt,
        local: Dt,
        groups: dt,
        winners: Lt.filter((tt => tt.won && !0 !== tt.left)),
        winningGroup: tt.teams ? dt.find((tt => tt.won)) : void 0,
        advanced: Mt(tt, Lt)
      }
    }

    function Yt(tt, rt) {
      switch (tt.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === rt ? "over" : rt.won ? "victory" : "defeat"
      }
    }

    function Dt(tt) {
      return tt.players.some((tt => null !== tt.place))
    }

    function dt(tt) {
      var rt;
      return !0 === tt.left ? tt.index + 1 : null !== (rt = tt.place) && void 0 !== rt ? rt : tt.index + 1
    }
    const xt = {
      ids: [],
      byId: {},
      localId: null
    };

    function nt(tt, rt) {
      var Bt, kt;
      const Nt = null === (Bt = rt[tt.id]) || void 0 === Bt ? void 0 : Bt.cosmetics;
      return Nt ? Object.entries((0, St.n)(Nt)) : null !== (kt = tt.cosmetics) && void 0 !== kt ? kt : []
    }

    function Ut(tt, rt) {
      var Bt;
      const kt = null === (Bt = rt[tt.id]) || void 0 === Bt ? void 0 : Bt.cosmetics;
      return kt || (void 0 !== tt.cosmetics ? Object.fromEntries(tt.cosmetics) : void 0)
    }

    function Mt(tt, rt) {
      return tt.advanced.map((tt => ({
        ...tt,
        columns: tt.columns.filter((tt => rt.some((rt => {
          var Bt;
          return 0 !== (null !== (Bt = rt.stats[tt.key]) && void 0 !== Bt ? Bt : 0)
        }))))
      }))).filter((tt => tt.columns.length > 0))
    }

    function it(tt) {
      var rt;
      const Bt = null === (rt = tt.winningGroup) || void 0 === rt ? void 0 : rt.rows;
      return tt.groups.every((tt => 1 === tt.rows.length)) && 1 === (null === Bt || void 0 === Bt ? void 0 : Bt.length) && !0 !== Bt[0].left ? Bt[0] : void 0
    }
    const Wt = 3e3;

    function ft(tt) {
      return "coop" !== tt.outcome
    }
  },
  10414: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      h: () => Dt
    });
    var kt = Bt(8120);
    const St = "#35436e",
      Nt = 3,
      gt = "#35436e",
      Lt = 4.5;

    function Yt(tt) {
      return dt(tt, St, Nt)
    }

    function Dt(tt) {
      return dt(tt, gt, Lt)
    }

    function dt(tt, rt, Bt) {
      const St = xt((0, kt.c)(rt)),
        Nt = tt => {
          return rt = xt(tt), kt = St, (Math.max(rt, kt) + .05) / (Math.min(rt, kt) + .05) >= Bt;
          var rt, kt
        },
        gt = (0, kt.c)(tt);
      if (Nt(gt)) return tt;
      for (let Lt = 5; Lt < 100; Lt += 5) {
        const tt = (0, kt.c)((0, kt.g)(gt.map((tt => tt + (255 - tt) * Lt / 100))));
        if (Nt(tt)) return (0, kt.g)(tt)
      }
      return "#ffffff"
    }

    function xt(tt) {
      const [rt, Bt, kt] = tt.map((tt => {
        const rt = tt / 255;
        return rt <= .03928 ? rt / 12.92 : ((rt + .055) / 1.055) ** 2.4
      }));
      return .2126 * rt + .7152 * Bt + .0722 * kt
    }
  },
  10447: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      e: () => Nt
    });
    var kt = Bt(10429);
    let St = {
      open: async () => {
        throw new Error(kt.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Nt(tt) {
      St = tt
    }

    function gt() {
      return St
    }
  },
  10429: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => Dt,
      h: () => dt,
      i: () => Yt
    });
    var kt = Bt(19);
    const St = 1500,
      Nt = 1e3,
      gt = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      Lt = new Set(Object.values(gt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));

    function Yt(tt) {
      return tt instanceof Error && Lt.has(tt.message) ? tt.message : void 0
    }

    function Dt(tt) {
      kt.g.Fx("hideBottomMessage", tt.text)
    }

    function dt(tt) {
      var rt;
      const Bt = null !== (rt = tt.timeoutMs) && void 0 !== rt ? rt : "Error" === tt.type ? St : Nt;
      kt.g.Fx("showBottomMessage", {
        message: tt.text,
        timeoutLength: Bt,
        type: tt.type
      })
    }
  },
  8120: (tt, rt, Bt) => {
    function kt(tt) {
      return `#${[0,1,2].map((rt=>Math.round(Math.min(255,Math.max(0,tt[rt]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function St(tt) {
      return [parseInt(tt.slice(1, 3), 16), parseInt(tt.slice(3, 5), 16), parseInt(tt.slice(5, 7), 16)]
    }
    Bt.d(rt, {
      c: () => St,
      g: () => kt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);