export const id = 131;
export const ids = [131];
export const modules = {
  10847: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      e: () => lm,
      h: () => sm,
      j: () => km,
      n: () => Im
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1471),
      Dm = Um(2755),
      Bm = Um(1844),
      Pm = Um(3734),
      Lm = Um(2660),
      Fm = Um(10854),
      hm = Um(10858),
      bm = Um(10866),
      am = Um(1361);

    function km(mm) {
      var Hm;
      let {
        report: Um,
        group: dm
      } = mm;
      const xm = null === (Hm = Um.teamLabels) || void 0 === Hm ? void 0 : Hm[dm.team];
      return (0, am.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === dm.colour ? void 0 : (0, bm.b)(dm.colour)
        },
        children: [void 0 !== xm && (0, am.jsx)(Lm.d, {
          text: xm
        }), void 0 === xm && dm.team]
      })
    }

    function Rm(mm) {
      let {
        row: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)();
      return Hm.isMvp || Hm.isSvp ? (0, am.jsx)("span", {
        className: xm()("PostMatchTag", Hm.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: Um(Hm.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function lm(mm) {
      let {
        row: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)();
      return !0 !== Hm.left ? null : (0, am.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: Um("postMatch:left")
      })
    }

    function Im(mm) {
      let {
        row: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)();
      return Hm.isViewer ? (0, am.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: Um("postMatch:you")
      }) : null
    }
    const Nm = 6;

    function sm(mm) {
      let {
        view: Hm,
        lobbyOutfits: Um
      } = mm;
      const dm = Hm.groups.flatMap((mm => {
        if (Hm.report.teams || mm.rows.length <= Nm) return [{
          key: mm.team,
          group: mm
        }];
        const Um = Math.ceil(mm.rows.length / 2);
        return [{
          key: `${mm.team}-1`,
          group: {
            ...mm,
            rows: mm.rows.slice(0, Um)
          }
        }, {
          key: `${mm.team}-2`,
          group: {
            ...mm,
            rows: mm.rows.slice(Um)
          }
        }]
      }));
      return (0, am.jsx)("div", {
        className: xm()("PostMatchScoreboard", {
          SingleTable: 1 === dm.length
        }),
        children: dm.map((mm => (0, am.jsx)(pm, {
          view: Hm,
          group: mm.group,
          lobbyOutfits: Um
        }, mm.key)))
      })
    }

    function pm(mm) {
      var Hm;
      let {
        view: Um,
        group: dm,
        lobbyOutfits: Lm
      } = mm;
      const {
        t: bm
      } = (0, Am.I)(), Nm = (0, Dm.c)("players", Fm.b), sm = Lm ? Nm : Fm.b, {
        columns: pm
      } = Um.report, Mm = !Um.report.teams;
      return (0, am.jsxs)("table", {
        className: xm()("PostMatchTable", {
          Won: dm.won
        }),
        style: {
          "--teamColour": null !== (Hm = dm.colour) && void 0 !== Hm ? Hm : void 0
        },
        children: [(0, am.jsx)("thead", {
          children: (0, am.jsxs)("tr", {
            children: [(0, am.jsxs)("th", {
              className: "PostMatchTableName",
              children: [Mm && bm("postMatch:player"), !Mm && (0, am.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, am.jsx)(km, {
                  report: Um.report,
                  group: dm
                }), dm.won && (0, am.jsx)(Bm.d, {
                  name: "trophy"
                })]
              })]
            }), pm.map((mm => (0, am.jsx)("th", {
              children: (0, am.jsx)(hm.e, {
                column: mm
              })
            }, mm.key)))]
          })
        }), (0, am.jsx)("tbody", {
          children: dm.rows.map((mm => {
            const Hm = (0, Fm.r)(mm, sm.byId);
            return (0, am.jsxs)("tr", {
              className: xm()({
                IsLocal: mm.isLocal,
                Won: mm.won,
                Left: !0 === mm.left
              }),
              children: [(0, am.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, am.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [Mm && (0, am.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, Fm.p)(mm)
                  }), (0, am.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: Hm && (0, am.jsx)(Pm.c, {
                      cosmetics: Hm
                    })
                  }), (0, am.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: mm.name
                  }), (0, am.jsx)(Im, {
                    row: mm
                  }), (0, am.jsx)(Rm, {
                    row: mm
                  }), (0, am.jsx)(lm, {
                    row: mm
                  })]
                })
              }), pm.map((Hm => {
                var Um;
                return (0, am.jsx)("td", {
                  children: null !== (Um = mm.stats[Hm.key]) && void 0 !== Um ? Um : 0
                }, Hm.key)
              }))]
            }, mm.index)
          }))
        })]
      })
    }
  },
  10858: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm
    });
    var dm = Um(1844),
      xm = Um(2888),
      Am = Um(2660),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        column: Hm
      } = mm;
      const Um = Hm.icon;
      return void 0 === Um ? null : "item" in Um ? (0, Dm.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, Dm.jsx)(xm.c, {
          itemName: Um.item,
          amount: 0
        })
      }) : (0, Dm.jsx)(dm.d, {
        className: "PostMatchStatIcon",
        name: Um.icon
      })
    }

    function Pm(mm) {
      let {
        column: Hm
      } = mm;
      return (0, Dm.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, Dm.jsx)(Bm, {
          column: Hm
        }), (0, Dm.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, Dm.jsx)(Am.d, {
            text: Hm.label
          })
        })]
      })
    }
  },
  10844: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      e: () => Im
    });
    var dm = Um(10847),
      xm = Um(50),
      Am = Um(1319),
      Dm = Um.n(Am),
      Bm = Um(2755),
      Pm = Um(1844),
      Lm = Um(3734),
      Fm = Um(2660),
      hm = Um(10854),
      bm = Um(10858),
      am = Um(2333),
      km = Um(1361);

    function Rm(mm) {
      let {
        view: Hm,
        lobbyOutfits: Um
      } = mm;
      const Am = (0, Bm.c)("players", hm.b),
        Rm = Um ? Am : hm.b,
        lm = Hm.advanced,
        [Im, Nm] = (0, xm.useState)((() => new Set)),
        sm = Hm.groups.flatMap((mm => mm.rows)),
        pm = (0, xm.useRef)(null),
        {
          after: Mm
        } = (0, am.l)(pm, "x");
      return (0, km.jsx)("div", {
        ref: pm,
        className: Dm()("PostMatchAdvanced", {
          MoreRight: Mm
        }),
        children: (0, km.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, km.jsx)("thead", {
            children: (0, km.jsxs)("tr", {
              children: [(0, km.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), sm.map((mm => {
                var Hm;
                const Um = (0, hm.r)(mm, Rm.byId);
                return (0, km.jsxs)("th", {
                  className: Dm()("PostMatchAdvancedPlayer", {
                    IsLocal: mm.isLocal,
                    Left: !0 === mm.left
                  }),
                  style: {
                    "--teamColour": null !== (Hm = mm.colour) && void 0 !== Hm ? Hm : void 0
                  },
                  children: [(0, km.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: Um && (0, km.jsx)(Lm.c, {
                      cosmetics: Um
                    })
                  }), (0, km.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: mm.name
                  }), (0, km.jsx)(dm.n, {
                    row: mm
                  }), (0, km.jsx)(dm.c, {
                    row: mm
                  }), (0, km.jsx)(dm.e, {
                    row: mm
                  })]
                }, mm.index)
              }))]
            })
          }), (0, km.jsx)("tbody", {
            children: lm.map((mm => {
              const Hm = Im.has(mm.key);
              return (0, km.jsxs)(xm.Fragment, {
                children: [(0, km.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, km.jsx)("th", {
                    colSpan: sm.length + 1,
                    children: (0, km.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !Hm,
                      onClick: () => {
                        const Um = new Set(Im);
                        Hm ? Um.delete(mm.key) : Um.add(mm.key), Nm(Um)
                      },
                      children: [(0, km.jsx)(Pm.d, {
                        name: "angle-down",
                        className: Dm()("PostMatchAdvancedChevron", {
                          Folded: Hm
                        })
                      }), (0, km.jsx)(Fm.d, {
                        text: mm.label
                      })]
                    })
                  })
                }), !Hm && mm.columns.map((mm => (0, km.jsxs)("tr", {
                  children: [(0, km.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, km.jsx)(bm.e, {
                      column: mm
                    })
                  }), sm.map((Hm => {
                    var Um;
                    return (0, km.jsx)("td", {
                      className: Dm()({
                        IsLocal: Hm.isLocal,
                        Left: !0 === Hm.left
                      }),
                      children: (null !== (Um = Hm.stats[mm.key]) && void 0 !== Um ? Um : 0).toLocaleString()
                    }, Hm.index)
                  }))]
                }, mm.key)))]
              }, mm.key)
            }))
          })]
        })
      })
    }
    const lm = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function Im(mm) {
      let {
        report: Hm,
        view: Um,
        advancedOpen: xm,
        lobbyOutfits: Am = !0
      } = mm;
      return (0, km.jsxs)("div", {
        className: "PostMatchBody",
        children: [xm && (0, km.jsx)(Rm, {
          view: Um,
          lobbyOutfits: Am
        }), !xm && Hm.columns.length > 0 && (0, km.jsx)(dm.h, {
          view: Um,
          lobbyOutfits: Am
        })]
      })
    }
  },
  10854: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm,
      e: () => lm,
      h: () => bm,
      j: () => Bm,
      n: () => Lm,
      p: () => Fm,
      r: () => am,
      u: () => Im,
      v: () => Rm,
      y: () => Dm
    });
    var dm = Um(151),
      xm = Um(7828);
    const Am = 4;

    function Dm(mm) {
      return Math.min(mm.winners.length, Am)
    }

    function Bm(mm, Hm) {
      var Um;
      let xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Am = new Set(mm.winnerIndices),
        Dm = new Set(mm.svpIndices),
        Bm = mm.players.map(((Um, Bm) => {
          var Pm;
          return {
            ...Um,
            index: Bm,
            isLocal: null !== Hm && Um.id === Hm,
            isViewer: null !== xm && xm !== Hm && Um.id === xm,
            won: Am.has(Bm),
            isMvp: mm.mvpIndex === Bm,
            isSvp: Dm.has(Bm),
            colour: mm.teams && null !== Um.team && null !== (Pm = (0, dm.$)(Um.team)) && void 0 !== Pm ? Pm : null
          }
        })),
        Lm = null !== (Um = Bm.find((mm => mm.isLocal))) && void 0 !== Um ? Um : null,
        Fm = mm.teams ? function(mm) {
          const Hm = new Map;
          for (const dm of mm) {
            var Um;
            const mm = null !== (Um = dm.team) && void 0 !== Um ? Um : "";
            let xm = Hm.get(mm);
            void 0 === xm && (xm = {
              team: mm,
              colour: dm.colour,
              won: !1,
              rows: []
            }, Hm.set(mm, xm)), xm.won ||= dm.won, xm.rows.push(dm)
          }
          return [...Hm.values()]
        }(Bm) : [{
          team: "",
          colour: null,
          won: !1,
          rows: Bm
        }];
      return {
        report: mm,
        result: Pm(mm, Lm),
        rows: Bm,
        local: Lm,
        groups: Fm,
        winners: Bm.filter((mm => mm.won && !0 !== mm.left)),
        winningGroup: mm.teams ? Fm.find((mm => mm.won)) : void 0,
        advanced: km(mm, Bm)
      }
    }

    function Pm(mm, Hm) {
      switch (mm.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === Hm ? "over" : Hm.won ? "victory" : "defeat"
      }
    }

    function Lm(mm) {
      return mm.players.some((mm => null !== mm.place))
    }

    function Fm(mm) {
      var Hm;
      return !0 === mm.left ? mm.index + 1 : null !== (Hm = mm.place) && void 0 !== Hm ? Hm : mm.index + 1
    }
    const hm = {
      ids: [],
      byId: {},
      localId: null
    };

    function bm(mm, Hm) {
      var Um, dm;
      const Am = null === (Um = Hm[mm.id]) || void 0 === Um ? void 0 : Um.cosmetics;
      return Am ? Object.entries((0, xm.j)(Am)) : null !== (dm = mm.cosmetics) && void 0 !== dm ? dm : []
    }

    function am(mm, Hm) {
      var Um;
      const dm = null === (Um = Hm[mm.id]) || void 0 === Um ? void 0 : Um.cosmetics;
      return dm || (void 0 !== mm.cosmetics ? Object.fromEntries(mm.cosmetics) : void 0)
    }

    function km(mm, Hm) {
      return mm.advanced.map((mm => ({
        ...mm,
        columns: mm.columns.filter((mm => Hm.some((Hm => {
          var Um;
          return 0 !== (null !== (Um = Hm.stats[mm.key]) && void 0 !== Um ? Um : 0)
        }))))
      }))).filter((mm => mm.columns.length > 0))
    }

    function Rm(mm) {
      var Hm;
      const Um = null === (Hm = mm.winningGroup) || void 0 === Hm ? void 0 : Hm.rows;
      return mm.groups.every((mm => 1 === mm.rows.length)) && 1 === (null === Um || void 0 === Um ? void 0 : Um.length) && !0 !== Um[0].left ? Um[0] : void 0
    }
    const lm = 3e3;

    function Im(mm) {
      return "coop" !== mm.outcome
    }
  },
  10866: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      e: () => Lm
    });
    var dm = Um(8607);
    const xm = "#35436e",
      Am = 3,
      Dm = "#35436e",
      Bm = 4.5;

    function Pm(mm) {
      return Fm(mm, xm, Am)
    }

    function Lm(mm) {
      return Fm(mm, Dm, Bm)
    }

    function Fm(mm, Hm, Um) {
      const xm = hm((0, dm.d)(Hm)),
        Am = mm => {
          return Hm = hm(mm), dm = xm, (Math.max(Hm, dm) + .05) / (Math.min(Hm, dm) + .05) >= Um;
          var Hm, dm
        },
        Dm = (0, dm.d)(mm);
      if (Am(Dm)) return mm;
      for (let Bm = 5; Bm < 100; Bm += 5) {
        const mm = (0, dm.d)((0, dm.h)(Dm.map((mm => mm + (255 - mm) * Bm / 100))));
        if (Am(mm)) return (0, dm.h)(mm)
      }
      return "#ffffff"
    }

    function hm(mm) {
      const [Hm, Um, dm] = mm.map((mm => {
        const Hm = mm / 255;
        return Hm <= .03928 ? Hm / 12.92 : ((Hm + .055) / 1.055) ** 2.4
      }));
      return .2126 * Hm + .7152 * Um + .0722 * dm
    }
  },
  10905: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      d: () => Am
    });
    var dm = Um(10885);
    let xm = {
      open: async () => {
        throw new Error(dm.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Am(mm) {
      xm = mm
    }

    function Dm() {
      return xm
    }
  },
  10885: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      g: () => Lm,
      j: () => Fm,
      l: () => Pm
    });
    var dm = Um(17);
    const xm = 1500,
      Am = 1e3,
      Dm = {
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
      Bm = new Set(Object.values(Dm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Pm(mm) {
      return mm instanceof Error && Bm.has(mm.message) ? mm.message : void 0
    }

    function Lm(mm) {
      dm.l.Oh("hideBottomMessage", mm.text)
    }

    function Fm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.timeoutMs) && void 0 !== Hm ? Hm : "Error" === mm.type ? xm : Am;
      dm.l.Oh("showBottomMessage", {
        message: mm.text,
        timeoutLength: Um,
        type: mm.type
      })
    }
  },
  8607: (mm, Hm, Um) => {
    function dm(mm) {
      return `#${[0,1,2].map((Hm=>Math.round(Math.min(255,Math.max(0,mm[Hm]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function xm(mm) {
      return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
    }
    Um.d(Hm, {
      d: () => xm,
      h: () => dm
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);