export const id = 132;
export const ids = [132];
export const modules = {
  10997: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => KU,
      e: () => VU,
      g: () => rU,
      i: () => MU,
      j: () => bU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1609),
      dU = aU(2820),
      HU = aU(1932),
      sU = aU(3787),
      hU = aU(2716),
      DU = aU(11003),
      vU = aU(11005),
      AU = aU(11012),
      nU = aU(1455);

    function MU(UU) {
      var pU;
      let {
        report: aU,
        group: EU
      } = UU;
      const cU = null === (pU = aU.teamLabels) || void 0 === pU ? void 0 : pU[EU.team];
      return (0, nU.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === EU.colour ? void 0 : (0, AU.b)(EU.colour)
        },
        children: [void 0 !== cU && (0, nU.jsx)(hU.c, {
          text: cU
        }), void 0 === cU && EU.team]
      })
    }

    function KU(UU) {
      let {
        row: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)();
      return pU.isMvp || pU.isSvp ? (0, nU.jsx)("span", {
        className: cU()("PostMatchTag", pU.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: aU(pU.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function VU(UU) {
      let {
        row: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)();
      return !0 !== pU.left ? null : (0, nU.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: aU("postMatch:left")
      })
    }

    function bU(UU) {
      let {
        row: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)();
      return pU.isViewer ? (0, nU.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: aU("postMatch:you")
      }) : null
    }
    const CU = 6;

    function rU(UU) {
      let {
        view: pU,
        lobbyOutfits: aU
      } = UU;
      const EU = pU.groups.flatMap((UU => {
        if (pU.report.teams || UU.rows.length <= CU) return [{
          key: UU.team,
          group: UU
        }];
        const aU = Math.ceil(UU.rows.length / 2);
        return [{
          key: `${UU.team}-1`,
          group: {
            ...UU,
            rows: UU.rows.slice(0, aU)
          }
        }, {
          key: `${UU.team}-2`,
          group: {
            ...UU,
            rows: UU.rows.slice(aU)
          }
        }]
      }));
      return (0, nU.jsx)("div", {
        className: cU()("PostMatchScoreboard", {
          SingleTable: 1 === EU.length
        }),
        children: EU.map((UU => (0, nU.jsx)(TU, {
          view: pU,
          group: UU.group,
          lobbyOutfits: aU
        }, UU.key)))
      })
    }

    function TU(UU) {
      var pU;
      let {
        view: aU,
        group: EU,
        lobbyOutfits: hU
      } = UU;
      const {
        t: AU
      } = (0, XU.J)(), CU = (0, dU.f)("players", DU.b), rU = hU ? CU : DU.b, {
        columns: TU
      } = aU.report, fU = !aU.report.teams;
      return (0, nU.jsxs)("table", {
        className: cU()("PostMatchTable", {
          Won: EU.won
        }),
        style: {
          "--teamColour": null !== (pU = EU.colour) && void 0 !== pU ? pU : void 0
        },
        children: [(0, nU.jsx)("thead", {
          children: (0, nU.jsxs)("tr", {
            children: [(0, nU.jsxs)("th", {
              className: "PostMatchTableName",
              children: [fU && AU("postMatch:player"), !fU && (0, nU.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, nU.jsx)(MU, {
                  report: aU.report,
                  group: EU
                }), EU.won && (0, nU.jsx)(HU.d, {
                  name: "trophy"
                })]
              })]
            }), TU.map((UU => (0, nU.jsx)("th", {
              children: (0, nU.jsx)(vU.d, {
                column: UU
              })
            }, UU.key)))]
          })
        }), (0, nU.jsx)("tbody", {
          children: EU.rows.map((UU => {
            const pU = (0, DU.o)(UU, rU.byId);
            return (0, nU.jsxs)("tr", {
              className: cU()({
                IsLocal: UU.isLocal,
                Won: UU.won,
                Left: !0 === UU.left
              }),
              children: [(0, nU.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, nU.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [fU && (0, nU.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, DU.n)(UU)
                  }), (0, nU.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: pU && (0, nU.jsx)(sU.e, {
                      cosmetics: pU
                    })
                  }), (0, nU.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: UU.name
                  }), (0, nU.jsx)(bU, {
                    row: UU
                  }), (0, nU.jsx)(KU, {
                    row: UU
                  }), (0, nU.jsx)(VU, {
                    row: UU
                  })]
                })
              }), TU.map((pU => {
                var aU;
                return (0, nU.jsx)("td", {
                  children: null !== (aU = UU.stats[pU.key]) && void 0 !== aU ? aU : 0
                }, pU.key)
              }))]
            }, UU.index)
          }))
        })]
      })
    }
  },
  11005: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU
    });
    var EU = aU(1932),
      cU = aU(2926),
      XU = aU(2716),
      dU = aU(1455);

    function HU(UU) {
      let {
        column: pU
      } = UU;
      const aU = pU.icon;
      return void 0 === aU ? null : "item" in aU ? (0, dU.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, dU.jsx)(cU.d, {
          itemName: aU.item,
          amount: 0
        })
      }) : (0, dU.jsx)(EU.d, {
        className: "PostMatchStatIcon",
        name: aU.icon
      })
    }

    function sU(UU) {
      let {
        column: pU
      } = UU;
      return (0, dU.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, dU.jsx)(HU, {
          column: pU
        }), (0, dU.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, dU.jsx)(XU.c, {
            text: pU.label
          })
        })]
      })
    }
  },
  10995: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => bU
    });
    var EU = aU(10997),
      cU = aU(76),
      XU = aU(1423),
      dU = aU.n(XU),
      HU = aU(2820),
      sU = aU(1932),
      hU = aU(3787),
      DU = aU(2716),
      vU = aU(11003),
      AU = aU(11005),
      nU = aU(2378),
      MU = aU(1455);

    function KU(UU) {
      let {
        view: pU,
        lobbyOutfits: aU
      } = UU;
      const XU = (0, HU.f)("players", vU.b),
        KU = aU ? XU : vU.b,
        VU = pU.advanced,
        [bU, CU] = (0, cU.useState)((() => new Set)),
        rU = pU.groups.flatMap((UU => UU.rows)),
        TU = (0, cU.useRef)(null),
        {
          after: fU
        } = (0, nU.i)(TU, "x");
      return (0, MU.jsx)("div", {
        ref: TU,
        className: dU()("PostMatchAdvanced", {
          MoreRight: fU
        }),
        children: (0, MU.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, MU.jsx)("thead", {
            children: (0, MU.jsxs)("tr", {
              children: [(0, MU.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), rU.map((UU => {
                var pU;
                const aU = (0, vU.o)(UU, KU.byId);
                return (0, MU.jsxs)("th", {
                  className: dU()("PostMatchAdvancedPlayer", {
                    IsLocal: UU.isLocal,
                    Left: !0 === UU.left
                  }),
                  style: {
                    "--teamColour": null !== (pU = UU.colour) && void 0 !== pU ? pU : void 0
                  },
                  children: [(0, MU.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: aU && (0, MU.jsx)(hU.e, {
                      cosmetics: aU
                    })
                  }), (0, MU.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: UU.name
                  }), (0, MU.jsx)(EU.j, {
                    row: UU
                  }), (0, MU.jsx)(EU.c, {
                    row: UU
                  }), (0, MU.jsx)(EU.e, {
                    row: UU
                  })]
                }, UU.index)
              }))]
            })
          }), (0, MU.jsx)("tbody", {
            children: VU.map((UU => {
              const pU = bU.has(UU.key);
              return (0, MU.jsxs)(cU.Fragment, {
                children: [(0, MU.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, MU.jsx)("th", {
                    colSpan: rU.length + 1,
                    children: (0, MU.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !pU,
                      onClick: () => {
                        const aU = new Set(bU);
                        pU ? aU.delete(UU.key) : aU.add(UU.key), CU(aU)
                      },
                      children: [(0, MU.jsx)(sU.d, {
                        name: "angle-down",
                        className: dU()("PostMatchAdvancedChevron", {
                          Folded: pU
                        })
                      }), (0, MU.jsx)(DU.c, {
                        text: UU.label
                      })]
                    })
                  })
                }), !pU && UU.columns.map((UU => (0, MU.jsxs)("tr", {
                  children: [(0, MU.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, MU.jsx)(AU.d, {
                      column: UU
                    })
                  }), rU.map((pU => {
                    var aU;
                    return (0, MU.jsx)("td", {
                      className: dU()({
                        IsLocal: pU.isLocal,
                        Left: !0 === pU.left
                      }),
                      children: (null !== (aU = pU.stats[UU.key]) && void 0 !== aU ? aU : 0).toLocaleString()
                    }, pU.index)
                  }))]
                }, UU.key)))]
              }, UU.key)
            }))
          })]
        })
      })
    }
    const VU = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function bU(UU) {
      let {
        report: pU,
        view: aU,
        advancedOpen: cU,
        lobbyOutfits: XU = !0
      } = UU;
      return (0, MU.jsxs)("div", {
        className: "PostMatchBody",
        children: [cU && (0, MU.jsx)(KU, {
          view: aU,
          lobbyOutfits: XU
        }), !cU && pU.columns.length > 0 && (0, MU.jsx)(EU.g, {
          view: aU,
          lobbyOutfits: XU
        })]
      })
    }
  },
  11003: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU,
      c: () => bU,
      g: () => nU,
      i: () => HU,
      k: () => DU,
      n: () => vU,
      o: () => MU,
      s: () => CU,
      u: () => VU,
      v: () => dU
    });
    var EU = aU(153),
      cU = aU(7992);
    const XU = 4;

    function dU(UU) {
      return Math.min(UU.winners.length, XU)
    }

    function HU(UU, pU) {
      var aU;
      let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const XU = new Set(UU.winnerIndices),
        dU = new Set(UU.svpIndices),
        HU = UU.players.map(((aU, HU) => {
          var sU;
          return {
            ...aU,
            index: HU,
            isLocal: null !== pU && aU.id === pU,
            isViewer: null !== cU && cU !== pU && aU.id === cU,
            won: XU.has(HU),
            isMvp: UU.mvpIndex === HU,
            isSvp: dU.has(HU),
            colour: UU.teams && null !== aU.team && null !== (sU = (0, EU.kb)(aU.team)) && void 0 !== sU ? sU : null
          }
        })),
        DU = null !== (aU = HU.find((UU => UU.isLocal))) && void 0 !== aU ? aU : null,
        vU = UU.teams ? hU(HU) : [{
          team: "",
          colour: null,
          won: !1,
          rows: HU
        }];
      return {
        report: UU,
        result: sU(UU, DU),
        rows: HU,
        local: DU,
        groups: vU,
        winners: HU.filter((UU => UU.won && !0 !== UU.left)),
        winningGroup: UU.teams ? vU.find((UU => UU.won)) : void 0,
        advanced: KU(UU, HU)
      }
    }

    function sU(UU, pU) {
      switch (UU.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === pU ? "over" : pU.won ? "victory" : "defeat"
      }
    }

    function hU(UU) {
      const pU = new Map;
      for (const EU of UU) {
        var aU;
        const UU = null !== (aU = EU.team) && void 0 !== aU ? aU : "";
        let cU = pU.get(UU);
        void 0 === cU && (cU = {
          team: UU,
          colour: EU.colour,
          won: !1,
          rows: []
        }, pU.set(UU, cU)), cU.won ||= EU.won, cU.rows.push(EU)
      }
      return [...pU.values()]
    }

    function DU(UU) {
      return UU.players.some((UU => null !== UU.place))
    }

    function vU(UU) {
      var pU;
      return !0 === UU.left ? UU.index + 1 : null !== (pU = UU.place) && void 0 !== pU ? pU : UU.index + 1
    }
    const AU = {
      ids: [],
      byId: {},
      localId: null
    };

    function nU(UU, pU) {
      var aU, EU;
      const XU = null === (aU = pU[UU.id]) || void 0 === aU ? void 0 : aU.cosmetics;
      return XU ? Object.entries((0, cU.p)(XU)) : null !== (EU = UU.cosmetics) && void 0 !== EU ? EU : []
    }

    function MU(UU, pU) {
      var aU;
      const EU = null === (aU = pU[UU.id]) || void 0 === aU ? void 0 : aU.cosmetics;
      return EU || (void 0 !== UU.cosmetics ? Object.fromEntries(UU.cosmetics) : void 0)
    }

    function KU(UU, pU) {
      return UU.advanced.map((UU => ({
        ...UU,
        columns: UU.columns.filter((UU => pU.some((pU => {
          var aU;
          return 0 !== (null !== (aU = pU.stats[UU.key]) && void 0 !== aU ? aU : 0)
        }))))
      }))).filter((UU => UU.columns.length > 0))
    }

    function VU(UU) {
      var pU;
      const aU = null === (pU = UU.winningGroup) || void 0 === pU ? void 0 : pU.rows;
      return UU.groups.every((UU => 1 === UU.rows.length)) && 1 === (null === aU || void 0 === aU ? void 0 : aU.length) && !0 !== aU[0].left ? aU[0] : void 0
    }
    const bU = 3e3;

    function CU(UU) {
      return "coop" !== UU.outcome
    }
  },
  11012: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      e: () => hU
    });
    var EU = aU(8700);
    const cU = "#35436e",
      XU = 3,
      dU = "#35436e",
      HU = 4.5;

    function sU(UU) {
      return DU(UU, cU, XU)
    }

    function hU(UU) {
      return DU(UU, dU, HU)
    }

    function DU(UU, pU, aU) {
      const cU = vU((0, EU.e)(pU)),
        XU = UU => {
          return pU = vU(UU), EU = cU, (Math.max(pU, EU) + .05) / (Math.min(pU, EU) + .05) >= aU;
          var pU, EU
        },
        dU = (0, EU.e)(UU);
      if (XU(dU)) return UU;
      for (let HU = 5; HU < 100; HU += 5) {
        const UU = (0, EU.e)((0, EU.i)(dU.map((UU => UU + (255 - UU) * HU / 100))));
        if (XU(UU)) return (0, EU.i)(UU)
      }
      return "#ffffff"
    }

    function vU(UU) {
      const [pU, aU, EU] = UU.map((UU => {
        const pU = UU / 255;
        return pU <= .03928 ? pU / 12.92 : ((pU + .055) / 1.055) ** 2.4
      }));
      return .2126 * pU + .7152 * aU + .0722 * EU
    }
  },
  11045: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      d: () => XU
    });
    var EU = aU(11029);
    let cU = {
      open: async () => {
        throw new Error(EU.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function XU(UU) {
      cU = UU
    }

    function dU() {
      return cU
    }
  },
  11029: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => hU,
      g: () => DU,
      k: () => sU
    });
    var EU = aU(31);
    const cU = 1500,
      XU = 1e3,
      dU = {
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
      HU = new Set(Object.values(dU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function sU(UU) {
      return UU instanceof Error && HU.has(UU.message) ? UU.message : void 0
    }

    function hU(UU) {
      EU.n.Ov("hideBottomMessage", UU.text)
    }

    function DU(UU) {
      var pU;
      const aU = null !== (pU = UU.timeoutMs) && void 0 !== pU ? pU : "Error" === UU.type ? cU : XU;
      EU.n.Ov("showBottomMessage", {
        message: UU.text,
        timeoutLength: aU,
        type: UU.type
      })
    }
  },
  11048: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU,
      g: () => HU,
      i: () => hU
    });
    var EU = aU(11034);
    const cU = (new TextEncoder).encode("BLXFOLLO"),
      XU = "w",
      dU = "m";

    function HU(UU, pU) {
      if (null === pU || !EU.c.test(pU.Uc)) return UU;
      const aU = (new TextEncoder).encode(`${pU.whole?XU:dU}${pU.Uc}`),
        HU = new Uint8Array(UU.length + aU.length + 1 + cU.length);
      return HU.set(UU), HU.set(aU, UU.length), HU[UU.length + aU.length] = aU.length, HU.set(cU, UU.length + aU.length + 1), HU
    }

    function sU(UU) {
      const pU = UU.length - cU.length - 1,
        aU = cU.every(((aU, EU) => UU[pU + 1 + EU] === aU));
      return pU < 0 || !aU || UU[pU] > pU ? -1 : pU
    }

    function hU(UU) {
      const pU = sU(UU);
      return pU < 0 ? UU : UU.subarray(0, pU - UU[pU])
    }

    function DU(UU) {
      const pU = sU(UU);
      if (pU < 0) return null;
      const aU = (new TextDecoder).decode(UU.subarray(pU - UU[pU], pU)),
        cU = aU.slice(1);
      return (aU[0] === XU || aU[0] === dU) && EU.c.test(cU) ? {
        Uc: cU,
        whole: aU[0] === XU
      } : null
    }

    function vU(UU, pU) {
      var aU;
      const EU = null !== (aU = pU.followEntityId) && void 0 !== aU ? aU : null;
      return null !== EU ? {
        Uc: EU,
        whole: !0 === pU.fromStart
      } : void 0 === pU.matchKey ? DU(UU) : null
    }
  },
  8700: (UU, pU, aU) => {
    function EU(UU) {
      return `#${[0,1,2].map((pU=>Math.round(Math.min(255,Math.max(0,UU[pU]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function cU(UU) {
      return [parseInt(UU.slice(1, 3), 16), parseInt(UU.slice(3, 5), 16), parseInt(UU.slice(5, 7), 16)]
    }
    aU.d(pU, {
      e: () => cU,
      i: () => EU
    })
  },
  11034: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      g: () => dU,
      k: () => cU,
      o: () => nU
    });
    const EU = {
      reason: "matchNotKept"
    };

    function cU(UU) {
      return "object" === typeof UU && null !== UU && UU.reason === EU.reason
    }
    const XU = "replays/m/",
      dU = 7776e6,
      HU = "A-Za-z0-9_",
      sU = new RegExp(`^${XU.replace(/\//g,"\\/")}\\d{8}\\/[${HU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function hU(UU) {
      return "string" === typeof UU && sU.test(UU)
    }
    const DU = /^[0-9A-Za-z_-]{1,24}$/;
    const vU = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${sU.source})|(${vU.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function AU(UU) {
      return "string" === typeof UU && vU.test(UU)
    }

    function nU(UU) {
      return hU(UU) || AU(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);