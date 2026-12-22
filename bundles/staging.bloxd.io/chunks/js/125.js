export const id = 125;
export const ids = [125];
export const modules = {
  10093: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => GF,
      f: () => eF,
      g: () => QF,
      j: () => JF,
      n: () => bF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1469),
      ZF = yF(2687),
      pF = yF(1824),
      uF = yF(4166),
      HF = yF(2597),
      NF = yF(10098),
      rF = yF(10107),
      AF = yF(10116),
      CF = yF(1343);

    function JF(FF) {
      var LF;
      let {
        br: yF,
        group: EF
      } = FF;
      const VF = null === (LF = yF.teamLabels) || void 0 === LF ? void 0 : LF[EF.team];
      return (0, CF.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === EF.colour ? void 0 : (0, AF.d)(EF.colour)
        },
        children: [void 0 !== VF && (0, CF.jsx)(HF.b, {
          text: VF
        }), void 0 === VF && EF.team]
      })
    }

    function GF(FF) {
      let {
        row: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)();
      return LF.isMvp || LF.isSvp ? (0, CF.jsx)("span", {
        className: VF()("PostMatchTag", LF.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: yF(LF.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function eF(FF) {
      let {
        row: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)();
      return !0 !== LF.left ? null : (0, CF.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: yF("postMatch:left")
      })
    }

    function bF(FF) {
      let {
        row: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)();
      return LF.isViewer ? (0, CF.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: yF("postMatch:you")
      }) : null
    }
    const vF = 6;

    function QF(FF) {
      let {
        view: LF,
        lobbyOutfits: yF
      } = FF;
      const EF = LF.groups.flatMap((FF => {
        if (LF.br.teams || FF.rows.length <= vF) return [{
          key: FF.team,
          group: FF
        }];
        const yF = Math.ceil(FF.rows.length / 2);
        return [{
          key: `${FF.team}-1`,
          group: {
            ...FF,
            rows: FF.rows.slice(0, yF)
          }
        }, {
          key: `${FF.team}-2`,
          group: {
            ...FF,
            rows: FF.rows.slice(yF)
          }
        }]
      }));
      return (0, CF.jsx)("div", {
        className: VF()("PostMatchScoreboard", {
          SingleTable: 1 === EF.length
        }),
        children: EF.map((FF => (0, CF.jsx)(MF, {
          view: LF,
          group: FF.group,
          lobbyOutfits: yF
        }, FF.key)))
      })
    }

    function MF(FF) {
      var LF;
      let {
        view: yF,
        group: EF,
        lobbyOutfits: HF
      } = FF;
      const {
        t: AF
      } = (0, UF.H)(), vF = (0, ZF.d)("players", NF.b), QF = HF ? vF : NF.b, {
        columns: MF
      } = yF.br, wF = !yF.br.teams;
      return (0, CF.jsxs)("table", {
        className: VF()("PostMatchTable", {
          Won: EF.won
        }),
        style: {
          "--teamColour": null !== (LF = EF.colour) && void 0 !== LF ? LF : void 0
        },
        children: [(0, CF.jsx)("thead", {
          children: (0, CF.jsxs)("tr", {
            children: [(0, CF.jsxs)("th", {
              className: "PostMatchTableName",
              children: [wF && AF("postMatch:player"), !wF && (0, CF.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, CF.jsx)(JF, {
                  br: yF.br,
                  group: EF
                }), EF.won && (0, CF.jsx)(pF.b, {
                  name: "trophy"
                })]
              })]
            }), MF.map((FF => (0, CF.jsx)("th", {
              children: (0, CF.jsx)(rF.b, {
                column: FF
              })
            }, FF.key)))]
          })
        }), (0, CF.jsx)("tbody", {
          children: EF.rows.map((FF => {
            const LF = (0, NF.r)(FF, QF.byId);
            return (0, CF.jsxs)("tr", {
              className: VF()({
                IsLocal: FF.isLocal,
                Won: FF.won,
                Left: !0 === FF.left
              }),
              children: [(0, CF.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, CF.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [wF && (0, CF.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, NF.o)(FF)
                  }), (0, CF.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: LF && (0, CF.jsx)(uF.b, {
                      cosmetics: LF
                    })
                  }), (0, CF.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: FF.name
                  }), (0, CF.jsx)(bF, {
                    row: FF
                  }), (0, CF.jsx)(GF, {
                    row: FF
                  }), (0, CF.jsx)(eF, {
                    row: FF
                  })]
                })
              }), MF.map((LF => {
                var yF;
                return (0, CF.jsx)("td", {
                  children: null !== (yF = FF.stats[LF.key]) && void 0 !== yF ? yF : 0
                }, LF.key)
              }))]
            }, FF.index)
          }))
        })]
      })
    }
  },
  10107: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF
    });
    var EF = yF(1824),
      VF = yF(2783),
      UF = yF(2597),
      ZF = yF(1343);

    function pF(FF) {
      let {
        column: LF
      } = FF;
      const yF = LF.icon;
      return void 0 === yF ? null : "item" in yF ? (0, ZF.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, ZF.jsx)(VF.d, {
          itemName: yF.item,
          amount: 0
        })
      }) : (0, ZF.jsx)(EF.b, {
        className: "PostMatchStatIcon",
        name: yF.icon
      })
    }

    function uF(FF) {
      let {
        column: LF
      } = FF;
      return (0, ZF.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, ZF.jsx)(pF, {
          column: LF
        }), (0, ZF.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, ZF.jsx)(UF.b, {
            text: LF.label
          })
        })]
      })
    }
  },
  10088: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => eF,
      f: () => bF
    });
    var EF = yF(10093),
      VF = yF(70),
      UF = yF(1302),
      ZF = yF.n(UF),
      pF = yF(2687),
      uF = yF(1824),
      HF = yF(4166),
      NF = yF(2597),
      rF = yF(10098),
      AF = yF(10107),
      CF = yF(7046),
      JF = yF(1343);

    function GF(FF) {
      let {
        view: LF,
        lobbyOutfits: yF
      } = FF;
      const UF = (0, pF.d)("players", rF.b),
        GF = yF ? UF : rF.b,
        eF = LF.advanced,
        [bF, vF] = (0, VF.useState)((() => new Set)),
        QF = LF.groups.flatMap((FF => FF.rows)),
        MF = (0, VF.useRef)(null),
        {
          after: wF
        } = (0, CF.d)(MF, "x");
      return (0, JF.jsx)("div", {
        ref: MF,
        className: ZF()("PostMatchAdvanced", {
          MoreRight: wF
        }),
        children: (0, JF.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, JF.jsx)("thead", {
            children: (0, JF.jsxs)("tr", {
              children: [(0, JF.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), QF.map((FF => {
                var LF;
                const yF = (0, rF.r)(FF, GF.byId);
                return (0, JF.jsxs)("th", {
                  className: ZF()("PostMatchAdvancedPlayer", {
                    IsLocal: FF.isLocal,
                    Left: !0 === FF.left
                  }),
                  style: {
                    "--teamColour": null !== (LF = FF.colour) && void 0 !== LF ? LF : void 0
                  },
                  children: [(0, JF.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: yF && (0, JF.jsx)(HF.b, {
                      cosmetics: yF
                    })
                  }), (0, JF.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: FF.name
                  }), (0, JF.jsx)(EF.n, {
                    row: FF
                  }), (0, JF.jsx)(EF.c, {
                    row: FF
                  }), (0, JF.jsx)(EF.f, {
                    row: FF
                  })]
                }, FF.index)
              }))]
            })
          }), (0, JF.jsx)("tbody", {
            children: eF.map((FF => {
              const LF = bF.has(FF.key);
              return (0, JF.jsxs)(VF.Fragment, {
                children: [(0, JF.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, JF.jsx)("th", {
                    colSpan: QF.length + 1,
                    children: (0, JF.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !LF,
                      onClick: () => {
                        const yF = new Set(bF);
                        LF ? yF.delete(FF.key) : yF.add(FF.key), vF(yF)
                      },
                      children: [(0, JF.jsx)(uF.b, {
                        name: "angle-down",
                        className: ZF()("PostMatchAdvancedChevron", {
                          Folded: LF
                        })
                      }), (0, JF.jsx)(NF.b, {
                        text: FF.label
                      })]
                    })
                  })
                }), !LF && FF.columns.map((FF => (0, JF.jsxs)("tr", {
                  children: [(0, JF.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, JF.jsx)(AF.b, {
                      column: FF
                    })
                  }), QF.map((LF => {
                    var yF;
                    return (0, JF.jsx)("td", {
                      className: ZF()({
                        IsLocal: LF.isLocal,
                        Left: !0 === LF.left
                      }),
                      children: (null !== (yF = LF.stats[FF.key]) && void 0 !== yF ? yF : 0).toLocaleString()
                    }, LF.index)
                  }))]
                }, FF.key)))]
              }, FF.key)
            }))
          })]
        })
      })
    }
    const eF = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function bF(FF) {
      let {
        br: LF,
        view: yF,
        advancedOpen: VF,
        lobbyOutfits: UF = !0
      } = FF;
      return (0, JF.jsxs)("div", {
        className: "PostMatchBody",
        children: [VF && (0, JF.jsx)(GF, {
          view: yF,
          lobbyOutfits: UF
        }), !VF && LF.columns.length > 0 && (0, JF.jsx)(EF.g, {
          view: yF,
          lobbyOutfits: UF
        })]
      })
    }
  },
  10098: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      c: () => eF,
      f: () => AF,
      j: () => pF,
      l: () => HF,
      o: () => NF,
      r: () => CF,
      t: () => bF,
      u: () => GF,
      w: () => ZF
    });
    var EF = yF(439),
      VF = yF(7174);
    const UF = 4;

    function ZF(FF) {
      return Math.min(FF.winners.length, UF)
    }

    function pF(FF, LF) {
      var yF;
      let VF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const UF = new Set(FF.winnerIndices),
        ZF = new Set(FF.svpIndices),
        pF = FF.players.map(((yF, pF) => {
          var uF;
          return {
            ...yF,
            index: pF,
            isLocal: null !== LF && yF.id === LF,
            isViewer: null !== VF && VF !== LF && yF.id === VF,
            won: UF.has(pF),
            isMvp: FF.mvpIndex === pF,
            isSvp: ZF.has(pF),
            colour: FF.teams && null !== yF.team && null !== (uF = (0, EF.gb)(yF.team)) && void 0 !== uF ? uF : null
          }
        })),
        HF = null !== (yF = pF.find((FF => FF.isLocal))) && void 0 !== yF ? yF : null,
        NF = FF.teams ? function(FF) {
          const LF = new Map;
          for (const EF of FF) {
            var yF;
            const FF = null !== (yF = EF.team) && void 0 !== yF ? yF : "";
            let VF = LF.get(FF);
            void 0 === VF && (VF = {
              team: FF,
              colour: EF.colour,
              won: !1,
              rows: []
            }, LF.set(FF, VF)), VF.won ||= EF.won, VF.rows.push(EF)
          }
          return [...LF.values()]
        }(pF) : [{
          team: "",
          colour: null,
          won: !1,
          rows: pF
        }];
      return {
        br: FF,
        result: uF(FF, HF),
        rows: pF,
        local: HF,
        groups: NF,
        winners: pF.filter((FF => FF.won && !0 !== FF.left)),
        winningGroup: FF.teams ? NF.find((FF => FF.won)) : void 0,
        advanced: JF(FF, pF)
      }
    }

    function uF(FF, LF) {
      switch (FF.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === LF ? "over" : LF.won ? "victory" : "defeat"
      }
    }

    function HF(FF) {
      return FF.players.some((FF => null !== FF.place))
    }

    function NF(FF) {
      var LF;
      return !0 === FF.left ? FF.index + 1 : null !== (LF = FF.place) && void 0 !== LF ? LF : FF.index + 1
    }
    const rF = {
      ids: [],
      byId: {},
      localId: null
    };

    function AF(FF, LF) {
      var yF, EF;
      const UF = null === (yF = LF[FF.id]) || void 0 === yF ? void 0 : yF.cosmetics;
      return UF ? Object.entries((0, VF.j)(UF)) : null !== (EF = FF.cosmetics) && void 0 !== EF ? EF : []
    }

    function CF(FF, LF) {
      var yF;
      const EF = null === (yF = LF[FF.id]) || void 0 === yF ? void 0 : yF.cosmetics;
      return EF || (void 0 !== FF.cosmetics ? Object.fromEntries(FF.cosmetics) : void 0)
    }

    function JF(FF, LF) {
      return FF.advanced.map((FF => ({
        ...FF,
        columns: FF.columns.filter((FF => LF.some((LF => {
          var yF;
          return 0 !== (null !== (yF = LF.stats[FF.key]) && void 0 !== yF ? yF : 0)
        }))))
      }))).filter((FF => FF.columns.length > 0))
    }

    function GF(FF) {
      var LF;
      const yF = null === (LF = FF.winningGroup) || void 0 === LF ? void 0 : LF.rows;
      return FF.groups.every((FF => 1 === FF.rows.length)) && 1 === (null === yF || void 0 === yF ? void 0 : yF.length) && !0 !== yF[0].left ? yF[0] : void 0
    }
    const eF = 3e3;

    function bF(FF) {
      return "coop" !== FF.outcome
    }
  },
  10116: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(7791);
    const VF = 3,
      UF = uF((0, EF.c)("#35436e"));

    function ZF(FF) {
      const LF = (0, EF.c)(FF);
      if (pF(LF)) return FF;
      for (let yF = 5; yF < 100; yF += 5) {
        const FF = (0, EF.c)((0, EF.g)(LF.map((FF => FF + (255 - FF) * yF / 100))));
        if (pF(FF)) return (0, EF.g)(FF)
      }
      return "#ffffff"
    }

    function pF(FF) {
      return LF = uF(FF), yF = UF, (Math.max(LF, yF) + .05) / (Math.min(LF, yF) + .05) >= VF;
      var LF, yF
    }

    function uF(FF) {
      const [LF, yF, EF] = FF.map((FF => {
        const LF = FF / 255;
        return LF <= .03928 ? LF / 12.92 : ((LF + .055) / 1.055) ** 2.4
      }));
      return .2126 * LF + .7152 * yF + .0722 * EF
    }
  },
  10144: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => UF
    });
    var EF = yF(10131);
    let VF = {
      open: async () => {
        throw new Error(EF.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function UF(FF) {
      VF = FF
    }

    function ZF() {
      return VF
    }
  },
  10131: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => HF,
      g: () => NF,
      j: () => uF
    });
    var EF = yF(22);
    const VF = 1500,
      UF = 1e3,
      ZF = {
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
      pF = new Set(Object.values(ZF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function uF(FF) {
      return FF instanceof Error && pF.has(FF.message) ? FF.message : void 0
    }

    function HF(FF) {
      EF.j.Hr("hideBottomMessage", FF.text)
    }

    function NF(FF) {
      var LF;
      const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
      EF.j.Hr("showBottomMessage", {
        message: FF.text,
        timeoutLength: yF,
        type: FF.type
      })
    }
  },
  7791: (FF, LF, yF) => {
    function EF(FF) {
      return `#${[0,1,2].map((LF=>Math.round(Math.min(255,Math.max(0,FF[LF]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function VF(FF) {
      return [parseInt(FF.slice(1, 3), 16), parseInt(FF.slice(3, 5), 16), parseInt(FF.slice(5, 7), 16)]
    }
    yF.d(LF, {
      c: () => VF,
      g: () => EF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);