export const id = 131;
export const ids = [131];
export const modules = {
  10761: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      i: () => tw,
      m: () => Vw,
      o: () => Dw,
      p: () => Mw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1567),
      vw = xw(2877),
      Ow = xw(1943),
      Ww = xw(3765),
      Sw = xw(2797),
      Cw = xw(10769),
      Hw = xw(10777),
      bw = xw(10784),
      mw = xw(1446);

    function Dw(ww) {
      var dw;
      let {
        report: xw,
        group: sw
      } = ww;
      const Kw = null === (dw = xw.teamLabels) || void 0 === dw ? void 0 : dw[sw.team];
      return (0, mw.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === sw.colour ? void 0 : (0, bw.d)(sw.colour)
        },
        children: [void 0 !== Kw && (0, mw.jsx)(Sw.c, {
          text: Kw
        }), void 0 === Kw && sw.team]
      })
    }

    function Yw(ww) {
      let {
        row: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)();
      return dw.isMvp || dw.isSvp ? (0, mw.jsx)("span", {
        className: Kw()("PostMatchTag", dw.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: xw(dw.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function tw(ww) {
      let {
        row: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)();
      return !0 !== dw.left ? null : (0, mw.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: xw("postMatch:left")
      })
    }

    function Mw(ww) {
      let {
        row: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)();
      return dw.isViewer ? (0, mw.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: xw("postMatch:you")
      }) : null
    }
    const nw = 6;

    function Vw(ww) {
      let {
        view: dw,
        lobbyOutfits: xw
      } = ww;
      const sw = dw.groups.flatMap((ww => {
        if (dw.report.teams || ww.rows.length <= nw) return [{
          key: ww.team,
          group: ww
        }];
        const xw = Math.ceil(ww.rows.length / 2);
        return [{
          key: `${ww.team}-1`,
          group: {
            ...ww,
            rows: ww.rows.slice(0, xw)
          }
        }, {
          key: `${ww.team}-2`,
          group: {
            ...ww,
            rows: ww.rows.slice(xw)
          }
        }]
      }));
      return (0, mw.jsx)("div", {
        className: Kw()("PostMatchScoreboard", {
          SingleTable: 1 === sw.length
        }),
        children: sw.map((ww => (0, mw.jsx)(Iw, {
          view: dw,
          group: ww.group,
          lobbyOutfits: xw
        }, ww.key)))
      })
    }

    function Iw(ww) {
      var dw;
      let {
        view: xw,
        group: sw,
        lobbyOutfits: Sw
      } = ww;
      const {
        t: bw
      } = (0, ow.I)(), nw = (0, vw.f)("players", Cw.d), Vw = Sw ? nw : Cw.d, {
        columns: Iw
      } = xw.report, Nw = !xw.report.teams;
      return (0, mw.jsxs)("table", {
        className: Kw()("PostMatchTable", {
          Won: sw.won
        }),
        style: {
          "--teamColour": null !== (dw = sw.colour) && void 0 !== dw ? dw : void 0
        },
        children: [(0, mw.jsx)("thead", {
          children: (0, mw.jsxs)("tr", {
            children: [(0, mw.jsxs)("th", {
              className: "PostMatchTableName",
              children: [Nw && bw("postMatch:player"), !Nw && (0, mw.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, mw.jsx)(Dw, {
                  report: xw.report,
                  group: sw
                }), sw.won && (0, mw.jsx)(Ow.b, {
                  name: "trophy"
                })]
              })]
            }), Iw.map((ww => (0, mw.jsx)("th", {
              children: (0, mw.jsx)(Hw.e, {
                column: ww
              })
            }, ww.key)))]
          })
        }), (0, mw.jsx)("tbody", {
          children: sw.rows.map((ww => {
            const dw = (0, Cw.n)(ww, Vw.byId);
            return (0, mw.jsxs)("tr", {
              className: Kw()({
                IsLocal: ww.isLocal,
                Won: ww.won,
                Left: !0 === ww.left
              }),
              children: [(0, mw.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, mw.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [Nw && (0, mw.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, Cw.m)(ww)
                  }), (0, mw.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: dw && (0, mw.jsx)(Ww.e, {
                      cosmetics: dw
                    })
                  }), (0, mw.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: ww.name
                  }), (0, mw.jsx)(Mw, {
                    row: ww
                  }), (0, mw.jsx)(Yw, {
                    row: ww
                  }), (0, mw.jsx)(tw, {
                    row: ww
                  })]
                })
              }), Iw.map((dw => {
                var xw;
                return (0, mw.jsx)("td", {
                  children: null !== (xw = ww.stats[dw.key]) && void 0 !== xw ? xw : 0
                }, dw.key)
              }))]
            }, ww.index)
          }))
        })]
      })
    }
  },
  10777: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww
    });
    var sw = xw(1943),
      Kw = xw(2991),
      ow = xw(2797),
      vw = xw(1446);

    function Ow(ww) {
      let {
        column: dw
      } = ww;
      const xw = dw.icon;
      return void 0 === xw ? null : "item" in xw ? (0, vw.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, vw.jsx)(Kw.e, {
          itemName: xw.item,
          amount: 0
        })
      }) : (0, vw.jsx)(sw.b, {
        className: "PostMatchStatIcon",
        name: xw.icon
      })
    }

    function Ww(ww) {
      let {
        column: dw
      } = ww;
      return (0, vw.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, vw.jsx)(Ow, {
          column: dw
        }), (0, vw.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, vw.jsx)(ow.c, {
            text: dw.label
          })
        })]
      })
    }
  },
  10756: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => tw,
      e: () => Mw
    });
    var sw = xw(10761),
      Kw = xw(66),
      ow = xw(1412),
      vw = xw.n(ow),
      Ow = xw(2877),
      Ww = xw(1943),
      Sw = xw(3765),
      Cw = xw(2797),
      Hw = xw(10769),
      bw = xw(10777),
      mw = xw(2470),
      Dw = xw(1446);

    function Yw(ww) {
      let {
        view: dw,
        lobbyOutfits: xw
      } = ww;
      const ow = (0, Ow.f)("players", Hw.d),
        Yw = xw ? ow : Hw.d,
        tw = dw.advanced,
        [Mw, nw] = (0, Kw.useState)((() => new Set)),
        Vw = dw.groups.flatMap((ww => ww.rows)),
        Iw = (0, Kw.useRef)(null),
        {
          after: Nw
        } = (0, mw.e)(Iw, "x");
      return (0, Dw.jsx)("div", {
        ref: Iw,
        className: vw()("PostMatchAdvanced", {
          MoreRight: Nw
        }),
        children: (0, Dw.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, Dw.jsx)("thead", {
            children: (0, Dw.jsxs)("tr", {
              children: [(0, Dw.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), Vw.map((ww => {
                var dw;
                const xw = (0, Hw.n)(ww, Yw.byId);
                return (0, Dw.jsxs)("th", {
                  className: vw()("PostMatchAdvancedPlayer", {
                    IsLocal: ww.isLocal,
                    Left: !0 === ww.left
                  }),
                  style: {
                    "--teamColour": null !== (dw = ww.colour) && void 0 !== dw ? dw : void 0
                  },
                  children: [(0, Dw.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: xw && (0, Dw.jsx)(Sw.e, {
                      cosmetics: xw
                    })
                  }), (0, Dw.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: ww.name
                  }), (0, Dw.jsx)(sw.p, {
                    row: ww
                  }), (0, Dw.jsx)(sw.e, {
                    row: ww
                  }), (0, Dw.jsx)(sw.i, {
                    row: ww
                  })]
                }, ww.index)
              }))]
            })
          }), (0, Dw.jsx)("tbody", {
            children: tw.map((ww => {
              const dw = Mw.has(ww.key);
              return (0, Dw.jsxs)(Kw.Fragment, {
                children: [(0, Dw.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, Dw.jsx)("th", {
                    colSpan: Vw.length + 1,
                    children: (0, Dw.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !dw,
                      onClick: () => {
                        const xw = new Set(Mw);
                        dw ? xw.delete(ww.key) : xw.add(ww.key), nw(xw)
                      },
                      children: [(0, Dw.jsx)(Ww.b, {
                        name: "angle-down",
                        className: vw()("PostMatchAdvancedChevron", {
                          Folded: dw
                        })
                      }), (0, Dw.jsx)(Cw.c, {
                        text: ww.label
                      })]
                    })
                  })
                }), !dw && ww.columns.map((ww => (0, Dw.jsxs)("tr", {
                  children: [(0, Dw.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, Dw.jsx)(bw.e, {
                      column: ww
                    })
                  }), Vw.map((dw => {
                    var xw;
                    return (0, Dw.jsx)("td", {
                      className: vw()({
                        IsLocal: dw.isLocal,
                        Left: !0 === dw.left
                      }),
                      children: (null !== (xw = dw.stats[ww.key]) && void 0 !== xw ? xw : 0).toLocaleString()
                    }, dw.index)
                  }))]
                }, ww.key)))]
              }, ww.key)
            }))
          })]
        })
      })
    }
    const tw = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function Mw(ww) {
      let {
        report: dw,
        view: xw,
        advancedOpen: Kw,
        lobbyOutfits: ow = !0
      } = ww;
      return (0, Dw.jsxs)("div", {
        className: "PostMatchBody",
        children: [Kw && (0, Dw.jsx)(Yw, {
          view: xw,
          lobbyOutfits: ow
        }), !Kw && dw.columns.length > 0 && (0, Dw.jsx)(sw.m, {
          view: xw,
          lobbyOutfits: ow
        })]
      })
    }
  },
  10769: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      e: () => tw,
      f: () => bw,
      g: () => Ow,
      k: () => Sw,
      m: () => Cw,
      n: () => mw,
      q: () => Mw,
      s: () => Yw,
      t: () => vw
    });
    var sw = xw(161),
      Kw = xw(7809);
    const ow = 4;

    function vw(ww) {
      return Math.min(ww.winners.length, ow)
    }

    function Ow(ww, dw) {
      var xw;
      let Kw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ow = new Set(ww.winnerIndices),
        vw = new Set(ww.svpIndices),
        Ow = ww.players.map(((xw, Ow) => {
          var Ww;
          return {
            ...xw,
            index: Ow,
            isLocal: null !== dw && xw.id === dw,
            isViewer: null !== Kw && Kw !== dw && xw.id === Kw,
            won: ow.has(Ow),
            isMvp: ww.mvpIndex === Ow,
            isSvp: vw.has(Ow),
            colour: ww.teams && null !== xw.team && null !== (Ww = (0, sw.gb)(xw.team)) && void 0 !== Ww ? Ww : null
          }
        })),
        Sw = null !== (xw = Ow.find((ww => ww.isLocal))) && void 0 !== xw ? xw : null,
        Cw = ww.teams ? function(ww) {
          const dw = new Map;
          for (const sw of ww) {
            var xw;
            const ww = null !== (xw = sw.team) && void 0 !== xw ? xw : "";
            let Kw = dw.get(ww);
            void 0 === Kw && (Kw = {
              team: ww,
              colour: sw.colour,
              won: !1,
              rows: []
            }, dw.set(ww, Kw)), Kw.won ||= sw.won, Kw.rows.push(sw)
          }
          return [...dw.values()]
        }(Ow) : [{
          team: "",
          colour: null,
          won: !1,
          rows: Ow
        }];
      return {
        report: ww,
        result: Ww(ww, Sw),
        rows: Ow,
        local: Sw,
        groups: Cw,
        winners: Ow.filter((ww => ww.won && !0 !== ww.left)),
        winningGroup: ww.teams ? Cw.find((ww => ww.won)) : void 0,
        advanced: Dw(ww, Ow)
      }
    }

    function Ww(ww, dw) {
      switch (ww.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === dw ? "over" : dw.won ? "victory" : "defeat"
      }
    }

    function Sw(ww) {
      return ww.players.some((ww => null !== ww.place))
    }

    function Cw(ww) {
      var dw;
      return !0 === ww.left ? ww.index + 1 : null !== (dw = ww.place) && void 0 !== dw ? dw : ww.index + 1
    }
    const Hw = {
      ids: [],
      byId: {},
      localId: null
    };

    function bw(ww, dw) {
      var xw, sw;
      const ow = null === (xw = dw[ww.id]) || void 0 === xw ? void 0 : xw.cosmetics;
      return ow ? Object.entries((0, Kw.q)(ow)) : null !== (sw = ww.cosmetics) && void 0 !== sw ? sw : []
    }

    function mw(ww, dw) {
      var xw;
      const sw = null === (xw = dw[ww.id]) || void 0 === xw ? void 0 : xw.cosmetics;
      return sw || (void 0 !== ww.cosmetics ? Object.fromEntries(ww.cosmetics) : void 0)
    }

    function Dw(ww, dw) {
      return ww.advanced.map((ww => ({
        ...ww,
        columns: ww.columns.filter((ww => dw.some((dw => {
          var xw;
          return 0 !== (null !== (xw = dw.stats[ww.key]) && void 0 !== xw ? xw : 0)
        }))))
      }))).filter((ww => ww.columns.length > 0))
    }

    function Yw(ww) {
      var dw;
      const xw = null === (dw = ww.winningGroup) || void 0 === dw ? void 0 : dw.rows;
      return ww.groups.every((ww => 1 === ww.rows.length)) && 1 === (null === xw || void 0 === xw ? void 0 : xw.length) && !0 !== xw[0].left ? xw[0] : void 0
    }
    const tw = 3e3;

    function Mw(ww) {
      return "coop" !== ww.outcome
    }
  },
  10784: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      h: () => Sw
    });
    var sw = xw(8553);
    const Kw = "#35436e",
      ow = 3,
      vw = "#35436e",
      Ow = 4.5;

    function Ww(ww) {
      return Cw(ww, Kw, ow)
    }

    function Sw(ww) {
      return Cw(ww, vw, Ow)
    }

    function Cw(ww, dw, xw) {
      const Kw = Hw((0, sw.e)(dw)),
        ow = ww => {
          return dw = Hw(ww), sw = Kw, (Math.max(dw, sw) + .05) / (Math.min(dw, sw) + .05) >= xw;
          var dw, sw
        },
        vw = (0, sw.e)(ww);
      if (ow(vw)) return ww;
      for (let Ow = 5; Ow < 100; Ow += 5) {
        const ww = (0, sw.e)((0, sw.i)(vw.map((ww => ww + (255 - ww) * Ow / 100))));
        if (ow(ww)) return (0, sw.i)(ww)
      }
      return "#ffffff"
    }

    function Hw(ww) {
      const [dw, xw, sw] = ww.map((ww => {
        const dw = ww / 255;
        return dw <= .03928 ? dw / 12.92 : ((dw + .055) / 1.055) ** 2.4
      }));
      return .2126 * dw + .7152 * xw + .0722 * sw
    }
  },
  10813: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      g: () => ow
    });
    var sw = xw(10795);
    let Kw = {
      open: async () => {
        throw new Error(sw.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ow(ww) {
      Kw = ww
    }

    function vw() {
      return Kw
    }
  },
  10795: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => Sw,
      e: () => Cw,
      g: () => Ww
    });
    var sw = xw(17);
    const Kw = 1500,
      ow = 1e3,
      vw = {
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
      Ow = new Set(Object.values(vw).filter((ww => "Error" === ww.type)).map((ww => ww.text)));

    function Ww(ww) {
      return ww instanceof Error && Ow.has(ww.message) ? ww.message : void 0
    }

    function Sw(ww) {
      sw.m.Mb("hideBottomMessage", ww.text)
    }

    function Cw(ww) {
      var dw;
      const xw = null !== (dw = ww.timeoutMs) && void 0 !== dw ? dw : "Error" === ww.type ? Kw : ow;
      sw.m.Mb("showBottomMessage", {
        message: ww.text,
        timeoutLength: xw,
        type: ww.type
      })
    }
  },
  8553: (ww, dw, xw) => {
    function sw(ww) {
      return `#${[0,1,2].map((dw=>Math.round(Math.min(255,Math.max(0,ww[dw]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Kw(ww) {
      return [parseInt(ww.slice(1, 3), 16), parseInt(ww.slice(3, 5), 16), parseInt(ww.slice(5, 7), 16)]
    }
    xw.d(dw, {
      e: () => Kw,
      i: () => sw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);