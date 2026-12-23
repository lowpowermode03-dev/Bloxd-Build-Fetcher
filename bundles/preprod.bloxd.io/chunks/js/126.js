export const id = 126;
export const ids = [126];
export const modules = {
  10187: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RV,
      e: () => eV,
      h: () => wV,
      l: () => jV,
      n: () => gV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1565),
      fV = FV(2696),
      KV = FV(1897),
      yV = FV(4254),
      IV = FV(2605),
      dV = FV(10189),
      XV = FV(10191),
      MV = FV(10196),
      LV = FV(1444);

    function jV(VV) {
      var GV;
      let {
        report: FV,
        group: kV
      } = VV;
      const iV = null === (GV = FV.teamLabels) || void 0 === GV ? void 0 : GV[kV.team];
      return (0, LV.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === kV.colour ? void 0 : (0, MV.d)(kV.colour)
        },
        children: [void 0 !== iV && (0, LV.jsx)(IV.c, {
          text: iV
        }), void 0 === iV && kV.team]
      })
    }

    function RV(VV) {
      let {
        row: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)();
      return GV.isMvp || GV.isSvp ? (0, LV.jsx)("span", {
        className: iV()("PostMatchTag", GV.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: FV(GV.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function eV(VV) {
      let {
        row: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)();
      return !0 !== GV.left ? null : (0, LV.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: FV("postMatch:left")
      })
    }

    function gV(VV) {
      let {
        row: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)();
      return GV.isViewer ? (0, LV.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: FV("postMatch:you")
      }) : null
    }
    const YV = 6;

    function wV(VV) {
      let {
        view: GV,
        lobbyOutfits: FV
      } = VV;
      const kV = GV.groups.flatMap((VV => {
        if (GV.report.teams || VV.rows.length <= YV) return [{
          key: VV.team,
          group: VV
        }];
        const FV = Math.ceil(VV.rows.length / 2);
        return [{
          key: `${VV.team}-1`,
          group: {
            ...VV,
            rows: VV.rows.slice(0, FV)
          }
        }, {
          key: `${VV.team}-2`,
          group: {
            ...VV,
            rows: VV.rows.slice(FV)
          }
        }]
      }));
      return (0, LV.jsx)("div", {
        className: iV()("PostMatchScoreboard", {
          SingleTable: 1 === kV.length
        }),
        children: kV.map((VV => (0, LV.jsx)(oV, {
          view: GV,
          group: VV.group,
          lobbyOutfits: FV
        }, VV.key)))
      })
    }

    function oV(VV) {
      var GV;
      let {
        view: FV,
        group: kV,
        lobbyOutfits: IV
      } = VV;
      const {
        t: MV
      } = (0, lV.D)(), YV = (0, fV.e)("players", dV.c), wV = IV ? YV : dV.c, {
        columns: oV
      } = FV.report, OV = !FV.report.teams;
      return (0, LV.jsxs)("table", {
        className: iV()("PostMatchTable", {
          Won: kV.won
        }),
        style: {
          "--teamColour": null !== (GV = kV.colour) && void 0 !== GV ? GV : void 0
        },
        children: [(0, LV.jsx)("thead", {
          children: (0, LV.jsxs)("tr", {
            children: [(0, LV.jsxs)("th", {
              className: "PostMatchTableName",
              children: [OV && MV("postMatch:player"), !OV && (0, LV.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, LV.jsx)(jV, {
                  report: FV.report,
                  group: kV
                }), kV.won && (0, LV.jsx)(KV.e, {
                  name: "trophy"
                })]
              })]
            }), oV.map((VV => (0, LV.jsx)("th", {
              children: (0, LV.jsx)(XV.c, {
                column: VV
              })
            }, VV.key)))]
          })
        }), (0, LV.jsx)("tbody", {
          children: kV.rows.map((VV => {
            const GV = (0, dV.o)(VV, wV.byId);
            return (0, LV.jsxs)("tr", {
              className: iV()({
                IsLocal: VV.isLocal,
                Won: VV.won,
                Left: !0 === VV.left
              }),
              children: [(0, LV.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, LV.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [OV && (0, LV.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, dV.m)(VV)
                  }), (0, LV.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: GV && (0, LV.jsx)(yV.d, {
                      cosmetics: GV
                    })
                  }), (0, LV.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: VV.name
                  }), (0, LV.jsx)(gV, {
                    row: VV
                  }), (0, LV.jsx)(RV, {
                    row: VV
                  }), (0, LV.jsx)(eV, {
                    row: VV
                  })]
                })
              }), oV.map((GV => {
                var FV;
                return (0, LV.jsx)("td", {
                  children: null !== (FV = VV.stats[GV.key]) && void 0 !== FV ? FV : 0
                }, GV.key)
              }))]
            }, VV.index)
          }))
        })]
      })
    }
  },
  10191: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(1897),
      iV = FV(2812),
      lV = FV(2605),
      fV = FV(1444);

    function KV(VV) {
      let {
        column: GV
      } = VV;
      const FV = GV.icon;
      return void 0 === FV ? null : "item" in FV ? (0, fV.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, fV.jsx)(iV.e, {
          itemName: FV.item,
          amount: 0
        })
      }) : (0, fV.jsx)(kV.e, {
        className: "PostMatchStatIcon",
        name: FV.icon
      })
    }

    function yV(VV) {
      let {
        column: GV
      } = VV;
      return (0, fV.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, fV.jsx)(KV, {
          column: GV
        }), (0, fV.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, fV.jsx)(lV.c, {
            text: GV.label
          })
        })]
      })
    }
  },
  10184: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => eV,
      h: () => gV
    });
    var kV = FV(10187),
      iV = FV(76),
      lV = FV(1414),
      fV = FV.n(lV),
      KV = FV(2696),
      yV = FV(1897),
      IV = FV(4254),
      dV = FV(2605),
      XV = FV(10189),
      MV = FV(10191),
      LV = FV(7080),
      jV = FV(1444);

    function RV(VV) {
      let {
        view: GV,
        lobbyOutfits: FV
      } = VV;
      const lV = (0, KV.e)("players", XV.c),
        RV = FV ? lV : XV.c,
        eV = GV.advanced,
        [gV, YV] = (0, iV.useState)((() => new Set)),
        wV = GV.groups.flatMap((VV => VV.rows)),
        oV = (0, iV.useRef)(null),
        {
          after: OV
        } = (0, LV.g)(oV, "x");
      return (0, jV.jsx)("div", {
        ref: oV,
        className: fV()("PostMatchAdvanced", {
          MoreRight: OV
        }),
        children: (0, jV.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, jV.jsx)("thead", {
            children: (0, jV.jsxs)("tr", {
              children: [(0, jV.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), wV.map((VV => {
                var GV;
                const FV = (0, XV.o)(VV, RV.byId);
                return (0, jV.jsxs)("th", {
                  className: fV()("PostMatchAdvancedPlayer", {
                    IsLocal: VV.isLocal,
                    Left: !0 === VV.left
                  }),
                  style: {
                    "--teamColour": null !== (GV = VV.colour) && void 0 !== GV ? GV : void 0
                  },
                  children: [(0, jV.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: FV && (0, jV.jsx)(IV.d, {
                      cosmetics: FV
                    })
                  }), (0, jV.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: VV.name
                  }), (0, jV.jsx)(kV.n, {
                    row: VV
                  }), (0, jV.jsx)(kV.d, {
                    row: VV
                  }), (0, jV.jsx)(kV.e, {
                    row: VV
                  })]
                }, VV.index)
              }))]
            })
          }), (0, jV.jsx)("tbody", {
            children: eV.map((VV => {
              const GV = gV.has(VV.key);
              return (0, jV.jsxs)(iV.Fragment, {
                children: [(0, jV.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, jV.jsx)("th", {
                    colSpan: wV.length + 1,
                    children: (0, jV.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !GV,
                      onClick: () => {
                        const FV = new Set(gV);
                        GV ? FV.delete(VV.key) : FV.add(VV.key), YV(FV)
                      },
                      children: [(0, jV.jsx)(yV.e, {
                        name: "angle-down",
                        className: fV()("PostMatchAdvancedChevron", {
                          Folded: GV
                        })
                      }), (0, jV.jsx)(dV.c, {
                        text: VV.label
                      })]
                    })
                  })
                }), !GV && VV.columns.map((VV => (0, jV.jsxs)("tr", {
                  children: [(0, jV.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, jV.jsx)(MV.c, {
                      column: VV
                    })
                  }), wV.map((GV => {
                    var FV;
                    return (0, jV.jsx)("td", {
                      className: fV()({
                        IsLocal: GV.isLocal,
                        Left: !0 === GV.left
                      }),
                      children: (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0).toLocaleString()
                    }, GV.index)
                  }))]
                }, VV.key)))]
              }, VV.key)
            }))
          })]
        })
      })
    }
    const eV = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function gV(VV) {
      let {
        report: GV,
        view: FV,
        advancedOpen: iV,
        lobbyOutfits: lV = !0
      } = VV;
      return (0, jV.jsxs)("div", {
        className: "PostMatchBody",
        children: [iV && (0, jV.jsx)(RV, {
          view: FV,
          lobbyOutfits: lV
        }), !iV && GV.columns.length > 0 && (0, jV.jsx)(kV.h, {
          view: FV,
          lobbyOutfits: lV
        })]
      })
    }
  },
  10189: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => XV,
      e: () => eV,
      i: () => MV,
      j: () => KV,
      l: () => IV,
      m: () => dV,
      o: () => LV,
      q: () => gV,
      r: () => RV,
      t: () => fV
    });
    var kV = FV(169),
      iV = FV(7227);
    const lV = 4;

    function fV(VV) {
      return Math.min(VV.winners.length, lV)
    }

    function KV(VV, GV) {
      var FV;
      let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const lV = new Set(VV.winnerIndices),
        fV = new Set(VV.svpIndices),
        KV = VV.players.map(((FV, KV) => {
          var yV;
          return {
            ...FV,
            index: KV,
            isLocal: null !== GV && FV.id === GV,
            isViewer: null !== iV && iV !== GV && FV.id === iV,
            won: lV.has(KV),
            isMvp: VV.mvpIndex === KV,
            isSvp: fV.has(KV),
            colour: VV.teams && null !== FV.team && null !== (yV = (0, kV.hb)(FV.team)) && void 0 !== yV ? yV : null
          }
        })),
        IV = null !== (FV = KV.find((VV => VV.isLocal))) && void 0 !== FV ? FV : null,
        dV = VV.teams ? function(VV) {
          const GV = new Map;
          for (const kV of VV) {
            var FV;
            const VV = null !== (FV = kV.team) && void 0 !== FV ? FV : "";
            let iV = GV.get(VV);
            void 0 === iV && (iV = {
              team: VV,
              colour: kV.colour,
              won: !1,
              rows: []
            }, GV.set(VV, iV)), iV.won ||= kV.won, iV.rows.push(kV)
          }
          return [...GV.values()]
        }(KV) : [{
          team: "",
          colour: null,
          won: !1,
          rows: KV
        }];
      return {
        report: VV,
        result: yV(VV, IV),
        rows: KV,
        local: IV,
        groups: dV,
        winners: KV.filter((VV => VV.won && !0 !== VV.left)),
        winningGroup: VV.teams ? dV.find((VV => VV.won)) : void 0,
        advanced: jV(VV, KV)
      }
    }

    function yV(VV, GV) {
      switch (VV.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === GV ? "over" : GV.won ? "victory" : "defeat"
      }
    }

    function IV(VV) {
      return VV.players.some((VV => null !== VV.place))
    }

    function dV(VV) {
      var GV;
      return !0 === VV.left ? VV.index + 1 : null !== (GV = VV.place) && void 0 !== GV ? GV : VV.index + 1
    }
    const XV = {
      ids: [],
      byId: {},
      localId: null
    };

    function MV(VV, GV) {
      var FV, kV;
      const lV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
      return lV ? Object.entries((0, iV.p)(lV)) : null !== (kV = VV.cosmetics) && void 0 !== kV ? kV : []
    }

    function LV(VV, GV) {
      var FV;
      const kV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
      return kV || (void 0 !== VV.cosmetics ? Object.fromEntries(VV.cosmetics) : void 0)
    }

    function jV(VV, GV) {
      return VV.advanced.map((VV => ({
        ...VV,
        columns: VV.columns.filter((VV => GV.some((GV => {
          var FV;
          return 0 !== (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0)
        }))))
      }))).filter((VV => VV.columns.length > 0))
    }

    function RV(VV) {
      var GV;
      const FV = null === (GV = VV.winningGroup) || void 0 === GV ? void 0 : GV.rows;
      return VV.groups.every((VV => 1 === VV.rows.length)) && 1 === (null === FV || void 0 === FV ? void 0 : FV.length) && !0 !== FV[0].left ? FV[0] : void 0
    }
    const eV = 3e3;

    function gV(VV) {
      return "coop" !== VV.outcome
    }
  },
  10196: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      e: () => IV
    });
    var kV = FV(7907);
    const iV = "#35436e",
      lV = 3,
      fV = "#35436e",
      KV = 4.5;

    function yV(VV) {
      return dV(VV, iV, lV)
    }

    function IV(VV) {
      return dV(VV, fV, KV)
    }

    function dV(VV, GV, FV) {
      const iV = XV((0, kV.d)(GV)),
        lV = VV => {
          return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
          var GV, kV
        },
        fV = (0, kV.d)(VV);
      if (lV(fV)) return VV;
      for (let KV = 5; KV < 100; KV += 5) {
        const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
        if (lV(VV)) return (0, kV.f)(VV)
      }
      return "#ffffff"
    }

    function XV(VV) {
      const [GV, FV, kV] = VV.map((VV => {
        const GV = VV / 255;
        return GV <= .03928 ? GV / 12.92 : ((GV + .055) / 1.055) ** 2.4
      }));
      return .2126 * GV + .7152 * FV + .0722 * kV
    }
  },
  10221: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      g: () => lV
    });
    var kV = FV(10210);
    let iV = {
      open: async () => {
        throw new Error(kV.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function lV(VV) {
      iV = VV
    }

    function fV() {
      return iV
    }
  },
  10210: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      e: () => IV,
      g: () => dV,
      h: () => yV
    });
    var kV = FV(27);
    const iV = 1500,
      lV = 1e3,
      fV = {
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
      KV = new Set(Object.values(fV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));

    function yV(VV) {
      return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
    }

    function IV(VV) {
      kV.i.wX("hideBottomMessage", VV.text)
    }

    function dV(VV) {
      var GV;
      const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
      kV.i.wX("showBottomMessage", {
        message: VV.text,
        timeoutLength: FV,
        type: VV.type
      })
    }
  },
  7907: (VV, GV, FV) => {
    function kV(VV) {
      return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function iV(VV) {
      return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
    }
    FV.d(GV, {
      d: () => iV,
      f: () => kV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);