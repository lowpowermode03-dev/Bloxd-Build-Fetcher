export const id = 130;
export const ids = [130];
export const modules = {
  10403: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Xi,
      c: () => Qi,
      f: () => di,
      g: () => Zi,
      h: () => zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1470),
      mi = Ui(2659),
      li = Ui(1845),
      Gi = Ui(4460),
      Ii = Ui(2579),
      vi = Ui(10405),
      Si = Ui(10410),
      Pi = Ui(10417),
      Di = Ui(1366);

    function Zi(ii) {
      var ui;
      let {
        report: Ui,
        group: ei
      } = ii;
      const Ri = null === (ui = Ui.teamLabels) || void 0 === ui ? void 0 : ui[ei.team];
      return (0, Di.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === ei.colour ? void 0 : (0, Pi.e)(ei.colour)
        },
        children: [void 0 !== Ri && (0, Di.jsx)(Ii.b, {
          text: Ri
        }), void 0 === Ri && ei.team]
      })
    }

    function Xi(ii) {
      let {
        row: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)();
      return ui.isMvp || ui.isSvp ? (0, Di.jsx)("span", {
        className: Ri()("PostMatchTag", ui.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: Ui(ui.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function Qi(ii) {
      let {
        row: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)();
      return !0 !== ui.left ? null : (0, Di.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: Ui("postMatch:left")
      })
    }

    function zi(ii) {
      let {
        row: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)();
      return ui.isViewer ? (0, Di.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: Ui("postMatch:you")
      }) : null
    }
    const Yi = 6;

    function di(ii) {
      let {
        view: ui,
        lobbyOutfits: Ui
      } = ii;
      const ei = ui.groups.flatMap((ii => {
        if (ui.report.teams || ii.rows.length <= Yi) return [{
          key: ii.team,
          group: ii
        }];
        const Ui = Math.ceil(ii.rows.length / 2);
        return [{
          key: `${ii.team}-1`,
          group: {
            ...ii,
            rows: ii.rows.slice(0, Ui)
          }
        }, {
          key: `${ii.team}-2`,
          group: {
            ...ii,
            rows: ii.rows.slice(Ui)
          }
        }]
      }));
      return (0, Di.jsx)("div", {
        className: Ri()("PostMatchScoreboard", {
          SingleTable: 1 === ei.length
        }),
        children: ei.map((ii => (0, Di.jsx)(si, {
          view: ui,
          group: ii.group,
          lobbyOutfits: Ui
        }, ii.key)))
      })
    }

    function si(ii) {
      var ui;
      let {
        view: Ui,
        group: ei,
        lobbyOutfits: Ii
      } = ii;
      const {
        t: Pi
      } = (0, Wi.H)(), Yi = (0, mi.f)("players", vi.b), di = Ii ? Yi : vi.b, {
        columns: si
      } = Ui.report, Oi = !Ui.report.teams;
      return (0, Di.jsxs)("table", {
        className: Ri()("PostMatchTable", {
          Won: ei.won
        }),
        style: {
          "--teamColour": null !== (ui = ei.colour) && void 0 !== ui ? ui : void 0
        },
        children: [(0, Di.jsx)("thead", {
          children: (0, Di.jsxs)("tr", {
            children: [(0, Di.jsxs)("th", {
              className: "PostMatchTableName",
              children: [Oi && Pi("postMatch:player"), !Oi && (0, Di.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, Di.jsx)(Zi, {
                  report: Ui.report,
                  group: ei
                }), ei.won && (0, Di.jsx)(li.e, {
                  name: "trophy"
                })]
              })]
            }), si.map((ii => (0, Di.jsx)("th", {
              children: (0, Di.jsx)(Si.b, {
                column: ii
              })
            }, ii.key)))]
          })
        }), (0, Di.jsx)("tbody", {
          children: ei.rows.map((ii => {
            const ui = (0, vi.m)(ii, di.byId);
            return (0, Di.jsxs)("tr", {
              className: Ri()({
                IsLocal: ii.isLocal,
                Won: ii.won,
                Left: !0 === ii.left
              }),
              children: [(0, Di.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, Di.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [Oi && (0, Di.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, vi.j)(ii)
                  }), (0, Di.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: ui && (0, Di.jsx)(Gi.b, {
                      cosmetics: ui
                    })
                  }), (0, Di.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: ii.name
                  }), (0, Di.jsx)(zi, {
                    row: ii
                  }), (0, Di.jsx)(Xi, {
                    row: ii
                  }), (0, Di.jsx)(Qi, {
                    row: ii
                  })]
                })
              }), si.map((ui => {
                var Ui;
                return (0, Di.jsx)("td", {
                  children: null !== (Ui = ii.stats[ui.key]) && void 0 !== Ui ? Ui : 0
                }, ui.key)
              }))]
            }, ii.index)
          }))
        })]
      })
    }
  },
  10410: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi
    });
    var ei = Ui(1845),
      Ri = Ui(2778),
      Wi = Ui(2579),
      mi = Ui(1366);

    function li(ii) {
      let {
        column: ui
      } = ii;
      const Ui = ui.icon;
      return void 0 === Ui ? null : "item" in Ui ? (0, mi.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, mi.jsx)(Ri.c, {
          itemName: Ui.item,
          amount: 0
        })
      }) : (0, mi.jsx)(ei.e, {
        className: "PostMatchStatIcon",
        name: Ui.icon
      })
    }

    function Gi(ii) {
      let {
        column: ui
      } = ii;
      return (0, mi.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, mi.jsx)(li, {
          column: ui
        }), (0, mi.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, mi.jsx)(Wi.b, {
            text: ui.label
          })
        })]
      })
    }
  },
  10397: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      g: () => zi
    });
    var ei = Ui(10403),
      Ri = Ui(80),
      Wi = Ui(1320),
      mi = Ui.n(Wi),
      li = Ui(2659),
      Gi = Ui(1845),
      Ii = Ui(4460),
      vi = Ui(2579),
      Si = Ui(10405),
      Pi = Ui(10410),
      Di = Ui(7335),
      Zi = Ui(1366);

    function Xi(ii) {
      let {
        view: ui,
        lobbyOutfits: Ui
      } = ii;
      const Wi = (0, li.f)("players", Si.b),
        Xi = Ui ? Wi : Si.b,
        Qi = ui.advanced,
        [zi, Yi] = (0, Ri.useState)((() => new Set)),
        di = ui.groups.flatMap((ii => ii.rows)),
        si = (0, Ri.useRef)(null),
        {
          after: Oi
        } = (0, Di.e)(si, "x");
      return (0, Zi.jsx)("div", {
        ref: si,
        className: mi()("PostMatchAdvanced", {
          MoreRight: Oi
        }),
        children: (0, Zi.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, Zi.jsx)("thead", {
            children: (0, Zi.jsxs)("tr", {
              children: [(0, Zi.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), di.map((ii => {
                var ui;
                const Ui = (0, Si.m)(ii, Xi.byId);
                return (0, Zi.jsxs)("th", {
                  className: mi()("PostMatchAdvancedPlayer", {
                    IsLocal: ii.isLocal,
                    Left: !0 === ii.left
                  }),
                  style: {
                    "--teamColour": null !== (ui = ii.colour) && void 0 !== ui ? ui : void 0
                  },
                  children: [(0, Zi.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: Ui && (0, Zi.jsx)(Ii.b, {
                      cosmetics: Ui
                    })
                  }), (0, Zi.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: ii.name
                  }), (0, Zi.jsx)(ei.h, {
                    row: ii
                  }), (0, Zi.jsx)(ei.b, {
                    row: ii
                  }), (0, Zi.jsx)(ei.c, {
                    row: ii
                  })]
                }, ii.index)
              }))]
            })
          }), (0, Zi.jsx)("tbody", {
            children: Qi.map((ii => {
              const ui = zi.has(ii.key);
              return (0, Zi.jsxs)(Ri.Fragment, {
                children: [(0, Zi.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, Zi.jsx)("th", {
                    colSpan: di.length + 1,
                    children: (0, Zi.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !ui,
                      onClick: () => {
                        const Ui = new Set(zi);
                        ui ? Ui.delete(ii.key) : Ui.add(ii.key), Yi(Ui)
                      },
                      children: [(0, Zi.jsx)(Gi.e, {
                        name: "angle-down",
                        className: mi()("PostMatchAdvancedChevron", {
                          Folded: ui
                        })
                      }), (0, Zi.jsx)(vi.b, {
                        text: ii.label
                      })]
                    })
                  })
                }), !ui && ii.columns.map((ii => (0, Zi.jsxs)("tr", {
                  children: [(0, Zi.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, Zi.jsx)(Pi.b, {
                      column: ii
                    })
                  }), di.map((ui => {
                    var Ui;
                    return (0, Zi.jsx)("td", {
                      className: mi()({
                        IsLocal: ui.isLocal,
                        Left: !0 === ui.left
                      }),
                      children: (null !== (Ui = ui.stats[ii.key]) && void 0 !== Ui ? Ui : 0).toLocaleString()
                    }, ui.index)
                  }))]
                }, ii.key)))]
              }, ii.key)
            }))
          })]
        })
      })
    }
    const Qi = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function zi(ii) {
      let {
        report: ui,
        view: Ui,
        advancedOpen: Ri,
        lobbyOutfits: Wi = !0
      } = ii;
      return (0, Zi.jsxs)("div", {
        className: "PostMatchBody",
        children: [Ri && (0, Zi.jsx)(Xi, {
          view: Ui,
          lobbyOutfits: Wi
        }), !Ri && ui.columns.length > 0 && (0, Zi.jsx)(ei.f, {
          view: Ui,
          lobbyOutfits: Wi
        })]
      })
    }
  },
  10405: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si,
      c: () => Qi,
      d: () => Pi,
      h: () => li,
      i: () => Ii,
      j: () => vi,
      m: () => Di,
      o: () => zi,
      r: () => Xi,
      s: () => mi
    });
    var ei = Ui(171),
      Ri = Ui(7465);
    const Wi = 4;

    function mi(ii) {
      return Math.min(ii.winners.length, Wi)
    }

    function li(ii, ui) {
      var Ui;
      let Ri = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Wi = new Set(ii.winnerIndices),
        mi = new Set(ii.svpIndices),
        li = ii.players.map(((Ui, li) => {
          var Gi;
          return {
            ...Ui,
            index: li,
            isLocal: null !== ui && Ui.id === ui,
            isViewer: null !== Ri && Ri !== ui && Ui.id === Ri,
            won: Wi.has(li),
            isMvp: ii.mvpIndex === li,
            isSvp: mi.has(li),
            colour: ii.teams && null !== Ui.team && null !== (Gi = (0, ei.lb)(Ui.team)) && void 0 !== Gi ? Gi : null
          }
        })),
        Ii = null !== (Ui = li.find((ii => ii.isLocal))) && void 0 !== Ui ? Ui : null,
        vi = ii.teams ? function(ii) {
          const ui = new Map;
          for (const ei of ii) {
            var Ui;
            const ii = null !== (Ui = ei.team) && void 0 !== Ui ? Ui : "";
            let Ri = ui.get(ii);
            void 0 === Ri && (Ri = {
              team: ii,
              colour: ei.colour,
              won: !1,
              rows: []
            }, ui.set(ii, Ri)), Ri.won ||= ei.won, Ri.rows.push(ei)
          }
          return [...ui.values()]
        }(li) : [{
          team: "",
          colour: null,
          won: !1,
          rows: li
        }];
      return {
        report: ii,
        result: Gi(ii, Ii),
        rows: li,
        local: Ii,
        groups: vi,
        winners: li.filter((ii => ii.won && !0 !== ii.left)),
        winningGroup: ii.teams ? vi.find((ii => ii.won)) : void 0,
        advanced: Zi(ii, li)
      }
    }

    function Gi(ii, ui) {
      switch (ii.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === ui ? "over" : ui.won ? "victory" : "defeat"
      }
    }

    function Ii(ii) {
      return ii.players.some((ii => null !== ii.place))
    }

    function vi(ii) {
      var ui;
      return !0 === ii.left ? ii.index + 1 : null !== (ui = ii.place) && void 0 !== ui ? ui : ii.index + 1
    }
    const Si = {
      ids: [],
      byId: {},
      localId: null
    };

    function Pi(ii, ui) {
      var Ui, ei;
      const Wi = null === (Ui = ui[ii.id]) || void 0 === Ui ? void 0 : Ui.cosmetics;
      return Wi ? Object.entries((0, Ri.l)(Wi)) : null !== (ei = ii.cosmetics) && void 0 !== ei ? ei : []
    }

    function Di(ii, ui) {
      var Ui;
      const ei = null === (Ui = ui[ii.id]) || void 0 === Ui ? void 0 : Ui.cosmetics;
      return ei || (void 0 !== ii.cosmetics ? Object.fromEntries(ii.cosmetics) : void 0)
    }

    function Zi(ii, ui) {
      return ii.advanced.map((ii => ({
        ...ii,
        columns: ii.columns.filter((ii => ui.some((ui => {
          var Ui;
          return 0 !== (null !== (Ui = ui.stats[ii.key]) && void 0 !== Ui ? Ui : 0)
        }))))
      }))).filter((ii => ii.columns.length > 0))
    }

    function Xi(ii) {
      var ui;
      const Ui = null === (ui = ii.winningGroup) || void 0 === ui ? void 0 : ui.rows;
      return ii.groups.every((ii => 1 === ii.rows.length)) && 1 === (null === Ui || void 0 === Ui ? void 0 : Ui.length) && !0 !== Ui[0].left ? Ui[0] : void 0
    }
    const Qi = 3e3;

    function zi(ii) {
      return "coop" !== ii.outcome
    }
  },
  10417: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      f: () => Ii
    });
    var ei = Ui(8154);
    const Ri = "#35436e",
      Wi = 3,
      mi = "#35436e",
      li = 4.5;

    function Gi(ii) {
      return vi(ii, Ri, Wi)
    }

    function Ii(ii) {
      return vi(ii, mi, li)
    }

    function vi(ii, ui, Ui) {
      const Ri = Si((0, ei.e)(ui)),
        Wi = ii => {
          return ui = Si(ii), ei = Ri, (Math.max(ui, ei) + .05) / (Math.min(ui, ei) + .05) >= Ui;
          var ui, ei
        },
        mi = (0, ei.e)(ii);
      if (Wi(mi)) return ii;
      for (let li = 5; li < 100; li += 5) {
        const ii = (0, ei.e)((0, ei.f)(mi.map((ii => ii + (255 - ii) * li / 100))));
        if (Wi(ii)) return (0, ei.f)(ii)
      }
      return "#ffffff"
    }

    function Si(ii) {
      const [ui, Ui, ei] = ii.map((ii => {
        const ui = ii / 255;
        return ui <= .03928 ? ui / 12.92 : ((ui + .055) / 1.055) ** 2.4
      }));
      return .2126 * ui + .7152 * Ui + .0722 * ei
    }
  },
  10450: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      h: () => Wi
    });
    var ei = Ui(10435);
    let Ri = {
      open: async () => {
        throw new Error(ei.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Wi(ii) {
      Ri = ii
    }

    function mi() {
      return Ri
    }
  },
  10435: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Ii,
      h: () => vi,
      j: () => Gi
    });
    var ei = Ui(31);
    const Ri = 1500,
      Wi = 1e3,
      mi = {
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
      li = new Set(Object.values(mi).filter((ii => "Error" === ii.type)).map((ii => ii.text)));

    function Gi(ii) {
      return ii instanceof Error && li.has(ii.message) ? ii.message : void 0
    }

    function Ii(ii) {
      ei.h.dS("hideBottomMessage", ii.text)
    }

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
      ei.h.dS("showBottomMessage", {
        message: ii.text,
        timeoutLength: Ui,
        type: ii.type
      })
    }
  },
  8154: (ii, ui, Ui) => {
    function ei(ii) {
      return `#${[0,1,2].map((ui=>Math.round(Math.min(255,Math.max(0,ii[ui]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Ri(ii) {
      return [parseInt(ii.slice(1, 3), 16), parseInt(ii.slice(3, 5), 16), parseInt(ii.slice(5, 7), 16)]
    }
    Ui.d(ui, {
      e: () => Ri,
      f: () => ei
    })
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);