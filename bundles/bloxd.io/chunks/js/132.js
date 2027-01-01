export const id = 132;
export const ids = [132];
export const modules = {
  11091: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => iC,
      f: () => tC,
      h: () => UC,
      l: () => NC,
      n: () => JC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1598),
      gC = zC(2808),
      yC = zC(1918),
      kC = zC(3819),
      GC = zC(2715),
      vC = zC(11098),
      pC = zC(11102),
      nC = zC(11110),
      MC = zC(1449);

    function NC(CC) {
      var FC;
      let {
        report: zC,
        group: IC
      } = CC;
      const wC = null === (FC = zC.teamLabels) || void 0 === FC ? void 0 : FC[IC.team];
      return (0, MC.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === IC.colour ? void 0 : (0, nC.d)(IC.colour)
        },
        children: [void 0 !== wC && (0, MC.jsx)(GC.d, {
          text: wC
        }), void 0 === wC && IC.team]
      })
    }

    function iC(CC) {
      let {
        row: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)();
      return FC.isMvp || FC.isSvp ? (0, MC.jsx)("span", {
        className: wC()("PostMatchTag", FC.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: zC(FC.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function tC(CC) {
      let {
        row: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)();
      return !0 !== FC.left ? null : (0, MC.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: zC("postMatch:left")
      })
    }

    function JC(CC) {
      let {
        row: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)();
      return FC.isViewer ? (0, MC.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: zC("postMatch:you")
      }) : null
    }
    const fC = 6;

    function UC(CC) {
      let {
        view: FC,
        lobbyOutfits: zC
      } = CC;
      const IC = FC.groups.flatMap((CC => {
        if (FC.report.teams || CC.rows.length <= fC) return [{
          key: CC.team,
          group: CC
        }];
        const zC = Math.ceil(CC.rows.length / 2);
        return [{
          key: `${CC.team}-1`,
          group: {
            ...CC,
            rows: CC.rows.slice(0, zC)
          }
        }, {
          key: `${CC.team}-2`,
          group: {
            ...CC,
            rows: CC.rows.slice(zC)
          }
        }]
      }));
      return (0, MC.jsx)("div", {
        className: wC()("PostMatchScoreboard", {
          SingleTable: 1 === IC.length
        }),
        children: IC.map((CC => (0, MC.jsx)(SC, {
          view: FC,
          group: CC.group,
          lobbyOutfits: zC
        }, CC.key)))
      })
    }

    function SC(CC) {
      var FC;
      let {
        view: zC,
        group: IC,
        lobbyOutfits: GC
      } = CC;
      const {
        t: nC
      } = (0, cC.D)(), fC = (0, gC.f)("players", vC.d), UC = GC ? fC : vC.d, {
        columns: SC
      } = zC.report, PC = !zC.report.teams;
      return (0, MC.jsxs)("table", {
        className: wC()("PostMatchTable", {
          Won: IC.won
        }),
        style: {
          "--teamColour": null !== (FC = IC.colour) && void 0 !== FC ? FC : void 0
        },
        children: [(0, MC.jsx)("thead", {
          children: (0, MC.jsxs)("tr", {
            children: [(0, MC.jsxs)("th", {
              className: "PostMatchTableName",
              children: [PC && nC("postMatch:player"), !PC && (0, MC.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, MC.jsx)(NC, {
                  report: zC.report,
                  group: IC
                }), IC.won && (0, MC.jsx)(yC.d, {
                  name: "trophy"
                })]
              })]
            }), SC.map((CC => (0, MC.jsx)("th", {
              children: (0, MC.jsx)(pC.c, {
                column: CC
              })
            }, CC.key)))]
          })
        }), (0, MC.jsx)("tbody", {
          children: IC.rows.map((CC => {
            const FC = (0, vC.t)(CC, UC.byId);
            return (0, MC.jsxs)("tr", {
              className: wC()({
                IsLocal: CC.isLocal,
                Won: CC.won,
                Left: !0 === CC.left
              }),
              children: [(0, MC.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, MC.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [PC && (0, MC.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, vC.s)(CC)
                  }), (0, MC.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: FC && (0, MC.jsx)(kC.c, {
                      cosmetics: FC
                    })
                  }), (0, MC.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: CC.name
                  }), (0, MC.jsx)(JC, {
                    row: CC
                  }), (0, MC.jsx)(iC, {
                    row: CC
                  }), (0, MC.jsx)(tC, {
                    row: CC
                  })]
                })
              }), SC.map((FC => {
                var zC;
                return (0, MC.jsx)("td", {
                  children: null !== (zC = CC.stats[FC.key]) && void 0 !== zC ? zC : 0
                }, FC.key)
              }))]
            }, CC.index)
          }))
        })]
      })
    }
  },
  11102: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC
    });
    var IC = zC(1918),
      wC = zC(2925),
      cC = zC(2715),
      gC = zC(1449);

    function yC(CC) {
      let {
        column: FC
      } = CC;
      const zC = FC.icon;
      return void 0 === zC ? null : "item" in zC ? (0, gC.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, gC.jsx)(wC.b, {
          itemName: zC.item,
          amount: 0
        })
      }) : (0, gC.jsx)(IC.d, {
        className: "PostMatchStatIcon",
        name: zC.icon
      })
    }

    function kC(CC) {
      let {
        column: FC
      } = CC;
      return (0, gC.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, gC.jsx)(yC, {
          column: FC
        }), (0, gC.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, gC.jsx)(cC.d, {
            text: FC.label
          })
        })]
      })
    }
  },
  11088: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tC,
      f: () => JC
    });
    var IC = zC(11091),
      wC = zC(81),
      cC = zC(1420),
      gC = zC.n(cC),
      yC = zC(2808),
      kC = zC(1918),
      GC = zC(3819),
      vC = zC(2715),
      pC = zC(11098),
      nC = zC(11102),
      MC = zC(2365),
      NC = zC(1449);

    function iC(CC) {
      let {
        view: FC,
        lobbyOutfits: zC
      } = CC;
      const cC = (0, yC.f)("players", pC.d),
        iC = zC ? cC : pC.d,
        tC = FC.advanced,
        [JC, fC] = (0, wC.useState)((() => new Set)),
        UC = FC.groups.flatMap((CC => CC.rows)),
        SC = (0, wC.useRef)(null),
        {
          after: PC
        } = (0, MC.j)(SC, "x");
      return (0, NC.jsx)("div", {
        ref: SC,
        className: gC()("PostMatchAdvanced", {
          MoreRight: PC
        }),
        children: (0, NC.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, NC.jsx)("thead", {
            children: (0, NC.jsxs)("tr", {
              children: [(0, NC.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), UC.map((CC => {
                var FC;
                const zC = (0, pC.t)(CC, iC.byId);
                return (0, NC.jsxs)("th", {
                  className: gC()("PostMatchAdvancedPlayer", {
                    IsLocal: CC.isLocal,
                    Left: !0 === CC.left
                  }),
                  style: {
                    "--teamColour": null !== (FC = CC.colour) && void 0 !== FC ? FC : void 0
                  },
                  children: [(0, NC.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: zC && (0, NC.jsx)(GC.c, {
                      cosmetics: zC
                    })
                  }), (0, NC.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: CC.name
                  }), (0, NC.jsx)(IC.n, {
                    row: CC
                  }), (0, NC.jsx)(IC.e, {
                    row: CC
                  }), (0, NC.jsx)(IC.f, {
                    row: CC
                  })]
                }, CC.index)
              }))]
            })
          }), (0, NC.jsx)("tbody", {
            children: tC.map((CC => {
              const FC = JC.has(CC.key);
              return (0, NC.jsxs)(wC.Fragment, {
                children: [(0, NC.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, NC.jsx)("th", {
                    colSpan: UC.length + 1,
                    children: (0, NC.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !FC,
                      onClick: () => {
                        const zC = new Set(JC);
                        FC ? zC.delete(CC.key) : zC.add(CC.key), fC(zC)
                      },
                      children: [(0, NC.jsx)(kC.d, {
                        name: "angle-down",
                        className: gC()("PostMatchAdvancedChevron", {
                          Folded: FC
                        })
                      }), (0, NC.jsx)(vC.d, {
                        text: CC.label
                      })]
                    })
                  })
                }), !FC && CC.columns.map((CC => (0, NC.jsxs)("tr", {
                  children: [(0, NC.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, NC.jsx)(nC.c, {
                      column: CC
                    })
                  }), UC.map((FC => {
                    var zC;
                    return (0, NC.jsx)("td", {
                      className: gC()({
                        IsLocal: FC.isLocal,
                        Left: !0 === FC.left
                      }),
                      children: (null !== (zC = FC.stats[CC.key]) && void 0 !== zC ? zC : 0).toLocaleString()
                    }, FC.index)
                  }))]
                }, CC.key)))]
              }, CC.key)
            }))
          })]
        })
      })
    }
    const tC = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function JC(CC) {
      let {
        report: FC,
        view: zC,
        advancedOpen: wC,
        lobbyOutfits: cC = !0
      } = CC;
      return (0, NC.jsxs)("div", {
        className: "PostMatchBody",
        children: [wC && (0, NC.jsx)(iC, {
          view: zC,
          lobbyOutfits: cC
        }), !wC && FC.columns.length > 0 && (0, NC.jsx)(IC.h, {
          view: zC,
          lobbyOutfits: cC
        })]
      })
    }
  },
  11098: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      g: () => JC,
      k: () => MC,
      l: () => yC,
      o: () => vC,
      s: () => pC,
      t: () => NC,
      v: () => fC,
      w: () => tC,
      x: () => gC
    });
    var IC = zC(169),
      wC = zC(7998);
    const cC = 4;

    function gC(CC) {
      return Math.min(CC.winners.length, cC)
    }

    function yC(CC, FC) {
      var zC;
      let wC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const cC = new Set(CC.winnerIndices),
        gC = new Set(CC.svpIndices),
        yC = CC.players.map(((zC, yC) => {
          var kC;
          return {
            ...zC,
            index: yC,
            isLocal: null !== FC && zC.id === FC,
            isViewer: null !== wC && wC !== FC && zC.id === wC,
            won: cC.has(yC),
            isMvp: CC.mvpIndex === yC,
            isSvp: gC.has(yC),
            colour: CC.teams && null !== zC.team && null !== (kC = (0, IC.hb)(zC.team)) && void 0 !== kC ? kC : null
          }
        })),
        vC = null !== (zC = yC.find((CC => CC.isLocal))) && void 0 !== zC ? zC : null,
        pC = CC.teams ? GC(yC) : [{
          team: "",
          colour: null,
          won: !1,
          rows: yC
        }];
      return {
        report: CC,
        result: kC(CC, vC),
        rows: yC,
        local: vC,
        groups: pC,
        winners: yC.filter((CC => CC.won && !0 !== CC.left)),
        winningGroup: CC.teams ? pC.find((CC => CC.won)) : void 0,
        advanced: iC(CC, yC)
      }
    }

    function kC(CC, FC) {
      switch (CC.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === FC ? "over" : FC.won ? "victory" : "defeat"
      }
    }

    function GC(CC) {
      const FC = new Map;
      for (const IC of CC) {
        var zC;
        const CC = null !== (zC = IC.team) && void 0 !== zC ? zC : "";
        let wC = FC.get(CC);
        void 0 === wC && (wC = {
          team: CC,
          colour: IC.colour,
          won: !1,
          rows: []
        }, FC.set(CC, wC)), wC.won ||= IC.won, wC.rows.push(IC)
      }
      return [...FC.values()]
    }

    function vC(CC) {
      return CC.players.some((CC => null !== CC.place))
    }

    function pC(CC) {
      var FC;
      return !0 === CC.left ? CC.index + 1 : null !== (FC = CC.place) && void 0 !== FC ? FC : CC.index + 1
    }
    const nC = {
      ids: [],
      byId: {},
      localId: null
    };

    function MC(CC, FC) {
      var zC, IC;
      const cC = null === (zC = FC[CC.id]) || void 0 === zC ? void 0 : zC.cosmetics;
      return cC ? Object.entries((0, wC.o)(cC)) : null !== (IC = CC.cosmetics) && void 0 !== IC ? IC : []
    }

    function NC(CC, FC) {
      var zC;
      const IC = null === (zC = FC[CC.id]) || void 0 === zC ? void 0 : zC.cosmetics;
      return IC || (void 0 !== CC.cosmetics ? Object.fromEntries(CC.cosmetics) : void 0)
    }

    function iC(CC, FC) {
      return CC.advanced.map((CC => ({
        ...CC,
        columns: CC.columns.filter((CC => FC.some((FC => {
          var zC;
          return 0 !== (null !== (zC = FC.stats[CC.key]) && void 0 !== zC ? zC : 0)
        }))))
      }))).filter((CC => CC.columns.length > 0))
    }

    function tC(CC) {
      var FC;
      const zC = null === (FC = CC.winningGroup) || void 0 === FC ? void 0 : FC.rows;
      return CC.groups.every((CC => 1 === CC.rows.length)) && 1 === (null === zC || void 0 === zC ? void 0 : zC.length) && !0 !== zC[0].left ? zC[0] : void 0
    }
    const JC = 3e3;

    function fC(CC) {
      return "coop" !== CC.outcome
    }
  },
  11110: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => GC
    });
    var IC = zC(8744);
    const wC = "#35436e",
      cC = 3,
      gC = "#35436e",
      yC = 4.5;

    function kC(CC) {
      return vC(CC, wC, cC)
    }

    function GC(CC) {
      return vC(CC, gC, yC)
    }

    function vC(CC, FC, zC) {
      const wC = pC((0, IC.c)(FC)),
        cC = CC => {
          return FC = pC(CC), IC = wC, (Math.max(FC, IC) + .05) / (Math.min(FC, IC) + .05) >= zC;
          var FC, IC
        },
        gC = (0, IC.c)(CC);
      if (cC(gC)) return CC;
      for (let yC = 5; yC < 100; yC += 5) {
        const CC = (0, IC.c)((0, IC.d)(gC.map((CC => CC + (255 - CC) * yC / 100))));
        if (cC(CC)) return (0, IC.d)(CC)
      }
      return "#ffffff"
    }

    function pC(CC) {
      const [FC, zC, IC] = CC.map((CC => {
        const FC = CC / 255;
        return FC <= .03928 ? FC / 12.92 : ((FC + .055) / 1.055) ** 2.4
      }));
      return .2126 * FC + .7152 * zC + .0722 * IC
    }
  },
  11144: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      g: () => cC
    });
    var IC = zC(11124);
    let wC = {
      open: async () => {
        throw new Error(IC.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function cC(CC) {
      wC = CC
    }

    function gC() {
      return wC
    }
  },
  11124: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => GC,
      h: () => vC,
      l: () => kC
    });
    var IC = zC(37);
    const wC = 1500,
      cC = 1e3,
      gC = {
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
      yC = new Set(Object.values(gC).filter((CC => "Error" === CC.type)).map((CC => CC.text)));

    function kC(CC) {
      return CC instanceof Error && yC.has(CC.message) ? CC.message : void 0
    }

    function GC(CC) {
      IC.k.sp("hideBottomMessage", CC.text)
    }

    function vC(CC) {
      var FC;
      const zC = null !== (FC = CC.timeoutMs) && void 0 !== FC ? FC : "Error" === CC.type ? wC : cC;
      IC.k.sp("showBottomMessage", {
        message: CC.text,
        timeoutLength: zC,
        type: CC.type
      })
    }
  },
  11150: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      g: () => yC,
      k: () => GC
    });
    var IC = zC(11126);
    const wC = (new TextEncoder).encode("BLXFOLLO"),
      cC = "w",
      gC = "m";

    function yC(CC, FC) {
      if (null === FC || !IC.d.test(FC.Fw)) return CC;
      const zC = (new TextEncoder).encode(`${FC.whole?cC:gC}${FC.Fw}`),
        yC = new Uint8Array(CC.length + zC.length + 1 + wC.length);
      return yC.set(CC), yC.set(zC, CC.length), yC[CC.length + zC.length] = zC.length, yC.set(wC, CC.length + zC.length + 1), yC
    }

    function kC(CC) {
      const FC = CC.length - wC.length - 1,
        zC = wC.every(((zC, IC) => CC[FC + 1 + IC] === zC));
      return FC < 0 || !zC || CC[FC] > FC ? -1 : FC
    }

    function GC(CC) {
      const FC = kC(CC);
      return FC < 0 ? CC : CC.subarray(0, FC - CC[FC])
    }

    function vC(CC) {
      const FC = kC(CC);
      if (FC < 0) return null;
      const zC = (new TextDecoder).decode(CC.subarray(FC - CC[FC], FC)),
        wC = zC.slice(1);
      return (zC[0] === cC || zC[0] === gC) && IC.d.test(wC) ? {
        Fw: wC,
        whole: zC[0] === cC
      } : null
    }

    function pC(CC, FC) {
      var zC;
      const IC = null !== (zC = FC.followEntityId) && void 0 !== zC ? zC : null;
      return null !== IC ? {
        Fw: IC,
        whole: !0 === FC.fromStart
      } : void 0 === FC.matchKey ? vC(CC) : null
    }
  },
  8744: (CC, FC, zC) => {
    function IC(CC) {
      return `#${[0,1,2].map((FC=>Math.round(Math.min(255,Math.max(0,CC[FC]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function wC(CC) {
      return [parseInt(CC.slice(1, 3), 16), parseInt(CC.slice(3, 5), 16), parseInt(CC.slice(5, 7), 16)]
    }
    zC.d(FC, {
      c: () => wC,
      d: () => IC
    })
  },
  11126: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC,
      g: () => gC,
      j: () => wC,
      n: () => MC
    });
    const IC = {
      reason: "matchNotKept"
    };

    function wC(CC) {
      return "object" === typeof CC && null !== CC && CC.reason === IC.reason
    }
    const cC = "replays/m/",
      gC = 7776e6,
      yC = "A-Za-z0-9_",
      kC = new RegExp(`^${cC.replace(/\//g,"\\/")}\\d{8}\\/[${yC}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function GC(CC) {
      return "string" === typeof CC && kC.test(CC)
    }
    const vC = /^[0-9A-Za-z_-]{1,24}$/;
    const pC = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${kC.source})|(${pC.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function nC(CC) {
      return "string" === typeof CC && pC.test(CC)
    }

    function MC(CC) {
      return GC(CC) || nC(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);