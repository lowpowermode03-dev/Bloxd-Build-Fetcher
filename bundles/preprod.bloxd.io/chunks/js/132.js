export const id = 132;
export const ids = [132];
export const modules = {
  10837: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm,
      i: () => Dm,
      l: () => tm,
      p: () => bm,
      q: () => um
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1469),
      nm = Qm(2762),
      gm = Qm(1835),
      Ym = Qm(3758),
      cm = Qm(2653),
      Km = Qm(10845),
      ym = Qm(10848),
      em = Qm(10850),
      Fm = Qm(1375);

    function bm(mm) {
      var xm;
      let {
        report: Qm,
        group: am
      } = mm;
      const Xm = null === (xm = Qm.teamLabels) || void 0 === xm ? void 0 : xm[am.team];
      return (0, Fm.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === am.colour ? void 0 : (0, em.e)(am.colour)
        },
        children: [void 0 !== Xm && (0, Fm.jsx)(cm.b, {
          text: Xm
        }), void 0 === Xm && am.team]
      })
    }

    function Vm(mm) {
      let {
        row: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)();
      return xm.isMvp || xm.isSvp ? (0, Fm.jsx)("span", {
        className: Xm()("PostMatchTag", xm.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: Qm(xm.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function Dm(mm) {
      let {
        row: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)();
      return !0 !== xm.left ? null : (0, Fm.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: Qm("postMatch:left")
      })
    }

    function um(mm) {
      let {
        row: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)();
      return xm.isViewer ? (0, Fm.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: Qm("postMatch:you")
      }) : null
    }
    const Pm = 6;

    function tm(mm) {
      let {
        view: xm,
        lobbyOutfits: Qm
      } = mm;
      const am = xm.groups.flatMap((mm => {
        if (xm.report.teams || mm.rows.length <= Pm) return [{
          key: mm.team,
          group: mm
        }];
        const Qm = Math.ceil(mm.rows.length / 2);
        return [{
          key: `${mm.team}-1`,
          group: {
            ...mm,
            rows: mm.rows.slice(0, Qm)
          }
        }, {
          key: `${mm.team}-2`,
          group: {
            ...mm,
            rows: mm.rows.slice(Qm)
          }
        }]
      }));
      return (0, Fm.jsx)("div", {
        className: Xm()("PostMatchScoreboard", {
          SingleTable: 1 === am.length
        }),
        children: am.map((mm => (0, Fm.jsx)(Jm, {
          view: xm,
          group: mm.group,
          lobbyOutfits: Qm
        }, mm.key)))
      })
    }

    function Jm(mm) {
      var xm;
      let {
        view: Qm,
        group: am,
        lobbyOutfits: cm
      } = mm;
      const {
        t: em
      } = (0, Om.A)(), Pm = (0, nm.f)("players", Km.c), tm = cm ? Pm : Km.c, {
        columns: Jm
      } = Qm.report, Am = !Qm.report.teams;
      return (0, Fm.jsxs)("table", {
        className: Xm()("PostMatchTable", {
          Won: am.won
        }),
        style: {
          "--teamColour": null !== (xm = am.colour) && void 0 !== xm ? xm : void 0
        },
        children: [(0, Fm.jsx)("thead", {
          children: (0, Fm.jsxs)("tr", {
            children: [(0, Fm.jsxs)("th", {
              className: "PostMatchTableName",
              children: [Am && em("postMatch:player"), !Am && (0, Fm.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, Fm.jsx)(bm, {
                  report: Qm.report,
                  group: am
                }), am.won && (0, Fm.jsx)(gm.d, {
                  name: "trophy"
                })]
              })]
            }), Jm.map((mm => (0, Fm.jsx)("th", {
              children: (0, Fm.jsx)(ym.d, {
                column: mm
              })
            }, mm.key)))]
          })
        }), (0, Fm.jsx)("tbody", {
          children: am.rows.map((mm => {
            const xm = (0, Km.r)(mm, tm.byId);
            return (0, Fm.jsxs)("tr", {
              className: Xm()({
                IsLocal: mm.isLocal,
                Won: mm.won,
                Left: !0 === mm.left
              }),
              children: [(0, Fm.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, Fm.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [Am && (0, Fm.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, Km.n)(mm)
                  }), (0, Fm.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: xm && (0, Fm.jsx)(Ym.d, {
                      cosmetics: xm
                    })
                  }), (0, Fm.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: mm.name
                  }), (0, Fm.jsx)(um, {
                    row: mm
                  }), (0, Fm.jsx)(Vm, {
                    row: mm
                  }), (0, Fm.jsx)(Dm, {
                    row: mm
                  })]
                })
              }), Jm.map((xm => {
                var Qm;
                return (0, Fm.jsx)("td", {
                  children: null !== (Qm = mm.stats[xm.key]) && void 0 !== Qm ? Qm : 0
                }, xm.key)
              }))]
            }, mm.index)
          }))
        })]
      })
    }
  },
  10848: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym
    });
    var am = Qm(1835),
      Xm = Qm(2873),
      Om = Qm(2653),
      nm = Qm(1375);

    function gm(mm) {
      let {
        column: xm
      } = mm;
      const Qm = xm.icon;
      return void 0 === Qm ? null : "item" in Qm ? (0, nm.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, nm.jsx)(Xm.d, {
          itemName: Qm.item,
          amount: 0
        })
      }) : (0, nm.jsx)(am.d, {
        className: "PostMatchStatIcon",
        name: Qm.icon
      })
    }

    function Ym(mm) {
      let {
        column: xm
      } = mm;
      return (0, nm.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, nm.jsx)(gm, {
          column: xm
        }), (0, nm.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, nm.jsx)(Om.b, {
            text: xm.label
          })
        })]
      })
    }
  },
  10828: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Dm,
      f: () => um
    });
    var am = Qm(10837),
      Xm = Qm(54),
      Om = Qm(1349),
      nm = Qm.n(Om),
      gm = Qm(2762),
      Ym = Qm(1835),
      cm = Qm(3758),
      Km = Qm(2653),
      ym = Qm(10845),
      em = Qm(10848),
      Fm = Qm(2325),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        view: xm,
        lobbyOutfits: Qm
      } = mm;
      const Om = (0, gm.f)("players", ym.c),
        Vm = Qm ? Om : ym.c,
        Dm = xm.advanced,
        [um, Pm] = (0, Xm.useState)((() => new Set)),
        tm = xm.groups.flatMap((mm => mm.rows)),
        Jm = (0, Xm.useRef)(null),
        {
          after: Am
        } = (0, Fm.i)(Jm, "x");
      return (0, bm.jsx)("div", {
        ref: Jm,
        className: nm()("PostMatchAdvanced", {
          MoreRight: Am
        }),
        children: (0, bm.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, bm.jsx)("thead", {
            children: (0, bm.jsxs)("tr", {
              children: [(0, bm.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), tm.map((mm => {
                var xm;
                const Qm = (0, ym.r)(mm, Vm.byId);
                return (0, bm.jsxs)("th", {
                  className: nm()("PostMatchAdvancedPlayer", {
                    IsLocal: mm.isLocal,
                    Left: !0 === mm.left
                  }),
                  style: {
                    "--teamColour": null !== (xm = mm.colour) && void 0 !== xm ? xm : void 0
                  },
                  children: [(0, bm.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: Qm && (0, bm.jsx)(cm.d, {
                      cosmetics: Qm
                    })
                  }), (0, bm.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: mm.name
                  }), (0, bm.jsx)(am.q, {
                    row: mm
                  }), (0, bm.jsx)(am.e, {
                    row: mm
                  }), (0, bm.jsx)(am.i, {
                    row: mm
                  })]
                }, mm.index)
              }))]
            })
          }), (0, bm.jsx)("tbody", {
            children: Dm.map((mm => {
              const xm = um.has(mm.key);
              return (0, bm.jsxs)(Xm.Fragment, {
                children: [(0, bm.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, bm.jsx)("th", {
                    colSpan: tm.length + 1,
                    children: (0, bm.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !xm,
                      onClick: () => {
                        const Qm = new Set(um);
                        xm ? Qm.delete(mm.key) : Qm.add(mm.key), Pm(Qm)
                      },
                      children: [(0, bm.jsx)(Ym.d, {
                        name: "angle-down",
                        className: nm()("PostMatchAdvancedChevron", {
                          Folded: xm
                        })
                      }), (0, bm.jsx)(Km.b, {
                        text: mm.label
                      })]
                    })
                  })
                }), !xm && mm.columns.map((mm => (0, bm.jsxs)("tr", {
                  children: [(0, bm.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, bm.jsx)(em.d, {
                      column: mm
                    })
                  }), tm.map((xm => {
                    var Qm;
                    return (0, bm.jsx)("td", {
                      className: nm()({
                        IsLocal: xm.isLocal,
                        Left: !0 === xm.left
                      }),
                      children: (null !== (Qm = xm.stats[mm.key]) && void 0 !== Qm ? Qm : 0).toLocaleString()
                    }, xm.index)
                  }))]
                }, mm.key)))]
              }, mm.key)
            }))
          })]
        })
      })
    }
    const Dm = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function um(mm) {
      let {
        report: xm,
        view: Qm,
        advancedOpen: Xm,
        lobbyOutfits: Om = !0
      } = mm;
      return (0, bm.jsxs)("div", {
        className: "PostMatchBody",
        children: [Xm && (0, bm.jsx)(Vm, {
          view: Qm,
          lobbyOutfits: Om
        }), !Xm && xm.columns.length > 0 && (0, bm.jsx)(am.l, {
          view: Qm,
          lobbyOutfits: Om
        })]
      })
    }
  },
  10845: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      e: () => Dm,
      i: () => em,
      k: () => gm,
      l: () => cm,
      n: () => Km,
      r: () => Fm,
      s: () => um,
      v: () => Vm,
      w: () => nm
    });
    var am = Qm(135),
      Xm = Qm(7844);
    const Om = 4;

    function nm(mm) {
      return Math.min(mm.winners.length, Om)
    }

    function gm(mm, xm) {
      var Qm;
      let Xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Om = new Set(mm.winnerIndices),
        nm = new Set(mm.svpIndices),
        gm = mm.players.map(((Qm, gm) => {
          var Ym;
          return {
            ...Qm,
            index: gm,
            isLocal: null !== xm && Qm.id === xm,
            isViewer: null !== Xm && Xm !== xm && Qm.id === Xm,
            won: Om.has(gm),
            isMvp: mm.mvpIndex === gm,
            isSvp: nm.has(gm),
            colour: mm.teams && null !== Qm.team && null !== (Ym = (0, am.Z)(Qm.team)) && void 0 !== Ym ? Ym : null
          }
        })),
        cm = null !== (Qm = gm.find((mm => mm.isLocal))) && void 0 !== Qm ? Qm : null,
        Km = mm.teams ? function(mm) {
          const xm = new Map;
          for (const am of mm) {
            var Qm;
            const mm = null !== (Qm = am.team) && void 0 !== Qm ? Qm : "";
            let Xm = xm.get(mm);
            void 0 === Xm && (Xm = {
              team: mm,
              colour: am.colour,
              won: !1,
              rows: []
            }, xm.set(mm, Xm)), Xm.won ||= am.won, Xm.rows.push(am)
          }
          return [...xm.values()]
        }(gm) : [{
          team: "",
          colour: null,
          won: !1,
          rows: gm
        }];
      return {
        report: mm,
        result: Ym(mm, cm),
        rows: gm,
        local: cm,
        groups: Km,
        winners: gm.filter((mm => mm.won && !0 !== mm.left)),
        winningGroup: mm.teams ? Km.find((mm => mm.won)) : void 0,
        advanced: bm(mm, gm)
      }
    }

    function Ym(mm, xm) {
      switch (mm.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === xm ? "over" : xm.won ? "victory" : "defeat"
      }
    }

    function cm(mm) {
      return mm.players.some((mm => null !== mm.place))
    }

    function Km(mm) {
      var xm;
      return !0 === mm.left ? mm.index + 1 : null !== (xm = mm.place) && void 0 !== xm ? xm : mm.index + 1
    }
    const ym = {
      ids: [],
      byId: {},
      localId: null
    };

    function em(mm, xm) {
      var Qm, am;
      const Om = null === (Qm = xm[mm.id]) || void 0 === Qm ? void 0 : Qm.cosmetics;
      return Om ? Object.entries((0, Xm.m)(Om)) : null !== (am = mm.cosmetics) && void 0 !== am ? am : []
    }

    function Fm(mm, xm) {
      var Qm;
      const am = null === (Qm = xm[mm.id]) || void 0 === Qm ? void 0 : Qm.cosmetics;
      return am || (void 0 !== mm.cosmetics ? Object.fromEntries(mm.cosmetics) : void 0)
    }

    function bm(mm, xm) {
      return mm.advanced.map((mm => ({
        ...mm,
        columns: mm.columns.filter((mm => xm.some((xm => {
          var Qm;
          return 0 !== (null !== (Qm = xm.stats[mm.key]) && void 0 !== Qm ? Qm : 0)
        }))))
      }))).filter((mm => mm.columns.length > 0))
    }

    function Vm(mm) {
      var xm;
      const Qm = null === (xm = mm.winningGroup) || void 0 === xm ? void 0 : xm.rows;
      return mm.groups.every((mm => 1 === mm.rows.length)) && 1 === (null === Qm || void 0 === Qm ? void 0 : Qm.length) && !0 !== Qm[0].left ? Qm[0] : void 0
    }
    const Dm = 3e3;

    function um(mm) {
      return "coop" !== mm.outcome
    }
  },
  10850: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      g: () => cm
    });
    var am = Qm(8563);
    const Xm = "#35436e",
      Om = 3,
      nm = "#35436e",
      gm = 4.5;

    function Ym(mm) {
      return Km(mm, Xm, Om)
    }

    function cm(mm) {
      return Km(mm, nm, gm)
    }

    function Km(mm, xm, Qm) {
      const Xm = ym((0, am.e)(xm)),
        Om = mm => {
          return xm = ym(mm), am = Xm, (Math.max(xm, am) + .05) / (Math.min(xm, am) + .05) >= Qm;
          var xm, am
        },
        nm = (0, am.e)(mm);
      if (Om(nm)) return mm;
      for (let gm = 5; gm < 100; gm += 5) {
        const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
        if (Om(mm)) return (0, am.g)(mm)
      }
      return "#ffffff"
    }

    function ym(mm) {
      const [xm, Qm, am] = mm.map((mm => {
        const xm = mm / 255;
        return xm <= .03928 ? xm / 12.92 : ((xm + .055) / 1.055) ** 2.4
      }));
      return .2126 * xm + .7152 * Qm + .0722 * am
    }
  },
  10882: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      g: () => Om
    });
    var am = Qm(10867);
    let Xm = {
      open: async () => {
        throw new Error(am.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Om(mm) {
      Xm = mm
    }

    function nm() {
      return Xm
    }
  },
  10867: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => cm,
      l: () => Km,
      o: () => Ym
    });
    var am = Qm(23);
    const Xm = 1500,
      Om = 1e3,
      nm = {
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
      gm = new Set(Object.values(nm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Ym(mm) {
      return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
    }

    function cm(mm) {
      am.k.LK("hideBottomMessage", mm.text)
    }

    function Km(mm) {
      var xm;
      const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
      am.k.LK("showBottomMessage", {
        message: mm.text,
        timeoutLength: Qm,
        type: mm.type
      })
    }
  },
  8563: (mm, xm, Qm) => {
    function am(mm) {
      return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Xm(mm) {
      return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
    }
    Qm.d(xm, {
      e: () => Xm,
      g: () => am
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);