export const id = 125;
export const ids = [125];
export const modules = {
  9906: (II, LI, eI) => {
    eI.d(LI, {
      e: () => cI,
      g: () => JI,
      i: () => pI,
      j: () => vI,
      n: () => BI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1438),
      KI = eI(2593),
      SI = eI(1771),
      fI = eI(4081),
      GI = eI(2492),
      uI = eI(9911),
      yI = eI(9920),
      TI = eI(9924),
      HI = eI(1336);

    function vI(II) {
      var LI;
      let {
        report: eI,
        group: AI
      } = II;
      const XI = null === (LI = eI.teamLabels) || void 0 === LI ? void 0 : LI[AI.team];
      return (0, HI.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === AI.colour ? void 0 : (0, TI.c)(AI.colour)
        },
        children: [void 0 !== XI && (0, HI.jsx)(GI.b, {
          text: XI
        }), void 0 === XI && AI.team]
      })
    }

    function cI(II) {
      let {
        row: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)();
      return LI.isMvp || LI.isSvp ? (0, HI.jsx)("span", {
        className: XI()("PostMatchTag", LI.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: eI(LI.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function JI(II) {
      let {
        row: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)();
      return !0 !== LI.left ? null : (0, HI.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: eI("postMatch:left")
      })
    }

    function BI(II) {
      let {
        row: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)();
      return LI.isViewer ? (0, HI.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: eI("postMatch:you")
      }) : null
    }
    const hI = 6;

    function pI(II) {
      let {
        view: LI,
        lobbyOutfits: eI
      } = II;
      const AI = LI.groups.flatMap((II => {
        if (LI.report.teams || II.rows.length <= hI) return [{
          key: II.team,
          group: II
        }];
        const eI = Math.ceil(II.rows.length / 2);
        return [{
          key: `${II.team}-1`,
          group: {
            ...II,
            rows: II.rows.slice(0, eI)
          }
        }, {
          key: `${II.team}-2`,
          group: {
            ...II,
            rows: II.rows.slice(eI)
          }
        }]
      }));
      return (0, HI.jsx)("div", {
        className: XI()("PostMatchScoreboard", {
          SingleTable: 1 === AI.length
        }),
        children: AI.map((II => (0, HI.jsx)(zI, {
          view: LI,
          group: II.group,
          lobbyOutfits: eI
        }, II.key)))
      })
    }

    function zI(II) {
      var LI;
      let {
        view: eI,
        group: AI,
        lobbyOutfits: GI
      } = II;
      const {
        t: TI
      } = (0, aI.C)(), hI = (0, KI.f)("players", uI.c), pI = GI ? hI : uI.c, {
        columns: zI
      } = eI.report, dI = !eI.report.teams;
      return (0, HI.jsxs)("table", {
        className: XI()("PostMatchTable", {
          Won: AI.won
        }),
        style: {
          "--teamColour": null !== (LI = AI.colour) && void 0 !== LI ? LI : void 0
        },
        children: [(0, HI.jsx)("thead", {
          children: (0, HI.jsxs)("tr", {
            children: [(0, HI.jsxs)("th", {
              className: "PostMatchTableName",
              children: [dI && TI("postMatch:player"), !dI && (0, HI.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, HI.jsx)(vI, {
                  report: eI.report,
                  group: AI
                }), AI.won && (0, HI.jsx)(SI.d, {
                  name: "trophy"
                })]
              })]
            }), zI.map((II => (0, HI.jsx)("th", {
              children: (0, HI.jsx)(yI.d, {
                column: II
              })
            }, II.key)))]
          })
        }), (0, HI.jsx)("tbody", {
          children: AI.rows.map((II => {
            const LI = (0, uI.s)(II, pI.byId);
            return (0, HI.jsxs)("tr", {
              className: XI()({
                IsLocal: II.isLocal,
                Won: II.won,
                Left: !0 === II.left
              }),
              children: [(0, HI.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, HI.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [dI && (0, HI.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, uI.q)(II)
                  }), (0, HI.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: LI && (0, HI.jsx)(fI.c, {
                      cosmetics: LI
                    })
                  }), (0, HI.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: II.name
                  }), (0, HI.jsx)(BI, {
                    row: II
                  }), (0, HI.jsx)(cI, {
                    row: II
                  }), (0, HI.jsx)(JI, {
                    row: II
                  })]
                })
              }), zI.map((LI => {
                var eI;
                return (0, HI.jsx)("td", {
                  children: null !== (eI = II.stats[LI.key]) && void 0 !== eI ? eI : 0
                }, LI.key)
              }))]
            }, II.index)
          }))
        })]
      })
    }
  },
  9920: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI
    });
    var AI = eI(1771),
      XI = eI(2706),
      aI = eI(2492),
      KI = eI(1336);

    function SI(II) {
      let {
        column: LI
      } = II;
      const eI = LI.icon;
      return void 0 === eI ? null : "item" in eI ? (0, KI.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, KI.jsx)(XI.b, {
          itemName: eI.item,
          amount: 0
        })
      }) : (0, KI.jsx)(AI.d, {
        className: "PostMatchStatIcon",
        name: eI.icon
      })
    }

    function fI(II) {
      let {
        column: LI
      } = II;
      return (0, KI.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, KI.jsx)(SI, {
          column: LI
        }), (0, KI.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, KI.jsx)(aI.b, {
            text: LI.label
          })
        })]
      })
    }
  },
  9903: (II, LI, eI) => {
    eI.d(LI, {
      e: () => JI,
      f: () => BI
    });
    var AI = eI(9906),
      XI = eI(73),
      aI = eI(1309),
      KI = eI.n(aI),
      SI = eI(2593),
      fI = eI(1771),
      GI = eI(4081),
      uI = eI(2492),
      yI = eI(9911),
      TI = eI(9920),
      HI = eI(6877),
      vI = eI(1336);

    function cI(II) {
      let {
        view: LI,
        lobbyOutfits: eI
      } = II;
      const aI = (0, SI.f)("players", yI.c),
        cI = eI ? aI : yI.c,
        JI = LI.advanced,
        [BI, hI] = (0, XI.useState)((() => new Set)),
        pI = LI.groups.flatMap((II => II.rows)),
        zI = (0, XI.useRef)(null),
        {
          after: dI
        } = (0, HI.g)(zI, "x");
      return (0, vI.jsx)("div", {
        ref: zI,
        className: KI()("PostMatchAdvanced", {
          MoreRight: dI
        }),
        children: (0, vI.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, vI.jsx)("thead", {
            children: (0, vI.jsxs)("tr", {
              children: [(0, vI.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), pI.map((II => {
                var LI;
                const eI = (0, yI.s)(II, cI.byId);
                return (0, vI.jsxs)("th", {
                  className: KI()("PostMatchAdvancedPlayer", {
                    IsLocal: II.isLocal,
                    Left: !0 === II.left
                  }),
                  style: {
                    "--teamColour": null !== (LI = II.colour) && void 0 !== LI ? LI : void 0
                  },
                  children: [(0, vI.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: eI && (0, vI.jsx)(GI.c, {
                      cosmetics: eI
                    })
                  }), (0, vI.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: II.name
                  }), (0, vI.jsx)(AI.n, {
                    row: II
                  }), (0, vI.jsx)(AI.e, {
                    row: II
                  }), (0, vI.jsx)(AI.g, {
                    row: II
                  })]
                }, II.index)
              }))]
            })
          }), (0, vI.jsx)("tbody", {
            children: JI.map((II => {
              const LI = BI.has(II.key);
              return (0, vI.jsxs)(XI.Fragment, {
                children: [(0, vI.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, vI.jsx)("th", {
                    colSpan: pI.length + 1,
                    children: (0, vI.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !LI,
                      onClick: () => {
                        const eI = new Set(BI);
                        LI ? eI.delete(II.key) : eI.add(II.key), hI(eI)
                      },
                      children: [(0, vI.jsx)(fI.d, {
                        name: "angle-down",
                        className: KI()("PostMatchAdvancedChevron", {
                          Folded: LI
                        })
                      }), (0, vI.jsx)(uI.b, {
                        text: II.label
                      })]
                    })
                  })
                }), !LI && II.columns.map((II => (0, vI.jsxs)("tr", {
                  children: [(0, vI.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, vI.jsx)(TI.d, {
                      column: II
                    })
                  }), pI.map((LI => {
                    var eI;
                    return (0, vI.jsx)("td", {
                      className: KI()({
                        IsLocal: LI.isLocal,
                        Left: !0 === LI.left
                      }),
                      children: (null !== (eI = LI.stats[II.key]) && void 0 !== eI ? eI : 0).toLocaleString()
                    }, LI.index)
                  }))]
                }, II.key)))]
              }, II.key)
            }))
          })]
        })
      })
    }
    const JI = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function BI(II) {
      let {
        report: LI,
        view: eI,
        advancedOpen: XI,
        lobbyOutfits: aI = !0
      } = II;
      return (0, vI.jsxs)("div", {
        className: "PostMatchBody",
        children: [XI && (0, vI.jsx)(cI, {
          view: eI,
          lobbyOutfits: aI
        }), !XI && LI.columns.length > 0 && (0, vI.jsx)(AI.i, {
          view: eI,
          lobbyOutfits: aI
        })]
      })
    }
  },
  9911: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      e: () => JI,
      h: () => TI,
      l: () => SI,
      o: () => GI,
      q: () => uI,
      s: () => HI,
      w: () => BI,
      y: () => cI,
      z: () => KI
    });
    var AI = eI(441),
      XI = eI(7023);
    const aI = 4;

    function KI(II) {
      return Math.min(II.winners.length, aI)
    }

    function SI(II, LI) {
      var eI;
      let XI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const aI = new Set(II.winnerIndices),
        KI = new Set(II.svpIndices),
        SI = II.players.map(((eI, SI) => {
          var fI;
          return {
            ...eI,
            index: SI,
            isLocal: null !== LI && eI.id === LI,
            isViewer: null !== XI && XI !== LI && eI.id === XI,
            won: aI.has(SI),
            isMvp: II.mvpIndex === SI,
            isSvp: KI.has(SI),
            colour: II.teams && null !== eI.team && null !== (fI = (0, AI.jb)(eI.team)) && void 0 !== fI ? fI : null
          }
        })),
        GI = null !== (eI = SI.find((II => II.isLocal))) && void 0 !== eI ? eI : null,
        uI = II.teams ? function(II) {
          const LI = new Map;
          for (const AI of II) {
            var eI;
            const II = null !== (eI = AI.team) && void 0 !== eI ? eI : "";
            let XI = LI.get(II);
            void 0 === XI && (XI = {
              team: II,
              colour: AI.colour,
              won: !1,
              rows: []
            }, LI.set(II, XI)), XI.won ||= AI.won, XI.rows.push(AI)
          }
          return [...LI.values()]
        }(SI) : [{
          team: "",
          colour: null,
          won: !1,
          rows: SI
        }];
      return {
        report: II,
        result: fI(II, GI),
        rows: SI,
        local: GI,
        groups: uI,
        winners: SI.filter((II => II.won && !0 !== II.left)),
        winningGroup: II.teams ? uI.find((II => II.won)) : void 0,
        advanced: vI(II, SI)
      }
    }

    function fI(II, LI) {
      switch (II.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === LI ? "over" : LI.won ? "victory" : "defeat"
      }
    }

    function GI(II) {
      return II.players.some((II => null !== II.place))
    }

    function uI(II) {
      var LI;
      return !0 === II.left ? II.index + 1 : null !== (LI = II.place) && void 0 !== LI ? LI : II.index + 1
    }
    const yI = {
      ids: [],
      byId: {},
      localId: null
    };

    function TI(II, LI) {
      var eI, AI;
      const aI = null === (eI = LI[II.id]) || void 0 === eI ? void 0 : eI.cosmetics;
      return aI ? Object.entries((0, XI.q)(aI)) : null !== (AI = II.cosmetics) && void 0 !== AI ? AI : []
    }

    function HI(II, LI) {
      var eI;
      const AI = null === (eI = LI[II.id]) || void 0 === eI ? void 0 : eI.cosmetics;
      return AI || (void 0 !== II.cosmetics ? Object.fromEntries(II.cosmetics) : void 0)
    }

    function vI(II, LI) {
      return II.advanced.map((II => ({
        ...II,
        columns: II.columns.filter((II => LI.some((LI => {
          var eI;
          return 0 !== (null !== (eI = LI.stats[II.key]) && void 0 !== eI ? eI : 0)
        }))))
      }))).filter((II => II.columns.length > 0))
    }

    function cI(II) {
      var LI;
      const eI = null === (LI = II.winningGroup) || void 0 === LI ? void 0 : LI.rows;
      return II.groups.every((II => 1 === II.rows.length)) && 1 === (null === eI || void 0 === eI ? void 0 : eI.length) && !0 !== eI[0].left ? eI[0] : void 0
    }
    const JI = 3e3;

    function BI(II) {
      return "coop" !== II.outcome
    }
  },
  9924: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI
    });
    var AI = eI(7708);
    const XI = 3,
      aI = fI((0, AI.d)("#35436e"));

    function KI(II) {
      const LI = (0, AI.d)(II);
      if (SI(LI)) return II;
      for (let eI = 5; eI < 100; eI += 5) {
        const II = (0, AI.d)((0, AI.f)(LI.map((II => II + (255 - II) * eI / 100))));
        if (SI(II)) return (0, AI.f)(II)
      }
      return "#ffffff"
    }

    function SI(II) {
      return LI = fI(II), eI = aI, (Math.max(LI, eI) + .05) / (Math.min(LI, eI) + .05) >= XI;
      var LI, eI
    }

    function fI(II) {
      const [LI, eI, AI] = II.map((II => {
        const LI = II / 255;
        return LI <= .03928 ? LI / 12.92 : ((LI + .055) / 1.055) ** 2.4
      }));
      return .2126 * LI + .7152 * eI + .0722 * AI
    }
  },
  9960: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => aI
    });
    var AI = eI(9938);
    let XI = {
      open: async () => {
        throw new Error(AI.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function aI(II) {
      XI = II
    }

    function KI() {
      return XI
    }
  },
  9938: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => GI,
      f: () => uI,
      h: () => fI
    });
    var AI = eI(29);
    const XI = 1500,
      aI = 1e3,
      KI = {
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
      SI = new Set(Object.values(KI).filter((II => "Error" === II.type)).map((II => II.text)));

    function fI(II) {
      return II instanceof Error && SI.has(II.message) ? II.message : void 0
    }

    function GI(II) {
      AI.i.zy("hideBottomMessage", II.text)
    }

    function uI(II) {
      var LI;
      const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
      AI.i.zy("showBottomMessage", {
        message: II.text,
        timeoutLength: eI,
        type: II.type
      })
    }
  },
  7708: (II, LI, eI) => {
    function AI(II) {
      return `#${[0,1,2].map((LI=>Math.round(Math.min(255,Math.max(0,II[LI]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function XI(II) {
      return [parseInt(II.slice(1, 3), 16), parseInt(II.slice(3, 5), 16), parseInt(II.slice(5, 7), 16)]
    }
    eI.d(LI, {
      d: () => XI,
      f: () => AI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);