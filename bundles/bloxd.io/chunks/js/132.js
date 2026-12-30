export const id = 132;
export const ids = [132];
export const modules = {
  10876: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD,
      d: () => jD,
      g: () => bD,
      j: () => CD,
      n: () => VD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1522),
      TD = aD(2820),
      vD = aD(1911),
      nD = aD(3769),
      sD = aD(2729),
      ID = aD(10880),
      uD = aD(10887),
      yD = aD(10894),
      SD = aD(1435);

    function CD(DD) {
      var ED;
      let {
        report: aD,
        group: cD
      } = DD;
      const mD = null === (ED = aD.teamLabels) || void 0 === ED ? void 0 : ED[cD.team];
      return (0, SD.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === cD.colour ? void 0 : (0, yD.e)(cD.colour)
        },
        children: [void 0 !== mD && (0, SD.jsx)(sD.c, {
          text: mD
        }), void 0 === mD && cD.team]
      })
    }

    function FD(DD) {
      let {
        row: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)();
      return ED.isMvp || ED.isSvp ? (0, SD.jsx)("span", {
        className: mD()("PostMatchTag", ED.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: aD(ED.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function jD(DD) {
      let {
        row: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)();
      return !0 !== ED.left ? null : (0, SD.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: aD("postMatch:left")
      })
    }

    function VD(DD) {
      let {
        row: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)();
      return ED.isViewer ? (0, SD.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: aD("postMatch:you")
      }) : null
    }
    const eD = 6;

    function bD(DD) {
      let {
        view: ED,
        lobbyOutfits: aD
      } = DD;
      const cD = ED.groups.flatMap((DD => {
        if (ED.report.teams || DD.rows.length <= eD) return [{
          key: DD.team,
          group: DD
        }];
        const aD = Math.ceil(DD.rows.length / 2);
        return [{
          key: `${DD.team}-1`,
          group: {
            ...DD,
            rows: DD.rows.slice(0, aD)
          }
        }, {
          key: `${DD.team}-2`,
          group: {
            ...DD,
            rows: DD.rows.slice(aD)
          }
        }]
      }));
      return (0, SD.jsx)("div", {
        className: mD()("PostMatchScoreboard", {
          SingleTable: 1 === cD.length
        }),
        children: cD.map((DD => (0, SD.jsx)(WD, {
          view: ED,
          group: DD.group,
          lobbyOutfits: aD
        }, DD.key)))
      })
    }

    function WD(DD) {
      var ED;
      let {
        view: aD,
        group: cD,
        lobbyOutfits: sD
      } = DD;
      const {
        t: yD
      } = (0, kD.H)(), eD = (0, TD.g)("players", ID.c), bD = sD ? eD : ID.c, {
        columns: WD
      } = aD.report, wD = !aD.report.teams;
      return (0, SD.jsxs)("table", {
        className: mD()("PostMatchTable", {
          Won: cD.won
        }),
        style: {
          "--teamColour": null !== (ED = cD.colour) && void 0 !== ED ? ED : void 0
        },
        children: [(0, SD.jsx)("thead", {
          children: (0, SD.jsxs)("tr", {
            children: [(0, SD.jsxs)("th", {
              className: "PostMatchTableName",
              children: [wD && yD("postMatch:player"), !wD && (0, SD.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, SD.jsx)(CD, {
                  report: aD.report,
                  group: cD
                }), cD.won && (0, SD.jsx)(vD.e, {
                  name: "trophy"
                })]
              })]
            }), WD.map((DD => (0, SD.jsx)("th", {
              children: (0, SD.jsx)(uD.c, {
                column: DD
              })
            }, DD.key)))]
          })
        }), (0, SD.jsx)("tbody", {
          children: cD.rows.map((DD => {
            const ED = (0, ID.s)(DD, bD.byId);
            return (0, SD.jsxs)("tr", {
              className: mD()({
                IsLocal: DD.isLocal,
                Won: DD.won,
                Left: !0 === DD.left
              }),
              children: [(0, SD.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, SD.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [wD && (0, SD.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, ID.r)(DD)
                  }), (0, SD.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: ED && (0, SD.jsx)(nD.e, {
                      cosmetics: ED
                    })
                  }), (0, SD.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: DD.name
                  }), (0, SD.jsx)(VD, {
                    row: DD
                  }), (0, SD.jsx)(FD, {
                    row: DD
                  }), (0, SD.jsx)(jD, {
                    row: DD
                  })]
                })
              }), WD.map((ED => {
                var aD;
                return (0, SD.jsx)("td", {
                  children: null !== (aD = DD.stats[ED.key]) && void 0 !== aD ? aD : 0
                }, ED.key)
              }))]
            }, DD.index)
          }))
        })]
      })
    }
  },
  10887: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD
    });
    var cD = aD(1911),
      mD = aD(2915),
      kD = aD(2729),
      TD = aD(1435);

    function vD(DD) {
      let {
        column: ED
      } = DD;
      const aD = ED.icon;
      return void 0 === aD ? null : "item" in aD ? (0, TD.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, TD.jsx)(mD.e, {
          itemName: aD.item,
          amount: 0
        })
      }) : (0, TD.jsx)(cD.e, {
        className: "PostMatchStatIcon",
        name: aD.icon
      })
    }

    function nD(DD) {
      let {
        column: ED
      } = DD;
      return (0, TD.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, TD.jsx)(vD, {
          column: ED
        }), (0, TD.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, TD.jsx)(kD.c, {
            text: ED.label
          })
        })]
      })
    }
  },
  10870: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      e: () => VD
    });
    var cD = aD(10876),
      mD = aD(70),
      kD = aD(1399),
      TD = aD.n(kD),
      vD = aD(2820),
      nD = aD(1911),
      sD = aD(3769),
      ID = aD(2729),
      uD = aD(10880),
      yD = aD(10887),
      SD = aD(2371),
      CD = aD(1435);

    function FD(DD) {
      let {
        view: ED,
        lobbyOutfits: aD
      } = DD;
      const kD = (0, vD.g)("players", uD.c),
        FD = aD ? kD : uD.c,
        jD = ED.advanced,
        [VD, eD] = (0, mD.useState)((() => new Set)),
        bD = ED.groups.flatMap((DD => DD.rows)),
        WD = (0, mD.useRef)(null),
        {
          after: wD
        } = (0, SD.j)(WD, "x");
      return (0, CD.jsx)("div", {
        ref: WD,
        className: TD()("PostMatchAdvanced", {
          MoreRight: wD
        }),
        children: (0, CD.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, CD.jsx)("thead", {
            children: (0, CD.jsxs)("tr", {
              children: [(0, CD.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), bD.map((DD => {
                var ED;
                const aD = (0, uD.s)(DD, FD.byId);
                return (0, CD.jsxs)("th", {
                  className: TD()("PostMatchAdvancedPlayer", {
                    IsLocal: DD.isLocal,
                    Left: !0 === DD.left
                  }),
                  style: {
                    "--teamColour": null !== (ED = DD.colour) && void 0 !== ED ? ED : void 0
                  },
                  children: [(0, CD.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: aD && (0, CD.jsx)(sD.e, {
                      cosmetics: aD
                    })
                  }), (0, CD.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: DD.name
                  }), (0, CD.jsx)(cD.n, {
                    row: DD
                  }), (0, CD.jsx)(cD.b, {
                    row: DD
                  }), (0, CD.jsx)(cD.d, {
                    row: DD
                  })]
                }, DD.index)
              }))]
            })
          }), (0, CD.jsx)("tbody", {
            children: jD.map((DD => {
              const ED = VD.has(DD.key);
              return (0, CD.jsxs)(mD.Fragment, {
                children: [(0, CD.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, CD.jsx)("th", {
                    colSpan: bD.length + 1,
                    children: (0, CD.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !ED,
                      onClick: () => {
                        const aD = new Set(VD);
                        ED ? aD.delete(DD.key) : aD.add(DD.key), eD(aD)
                      },
                      children: [(0, CD.jsx)(nD.e, {
                        name: "angle-down",
                        className: TD()("PostMatchAdvancedChevron", {
                          Folded: ED
                        })
                      }), (0, CD.jsx)(ID.c, {
                        text: DD.label
                      })]
                    })
                  })
                }), !ED && DD.columns.map((DD => (0, CD.jsxs)("tr", {
                  children: [(0, CD.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, CD.jsx)(yD.c, {
                      column: DD
                    })
                  }), bD.map((ED => {
                    var aD;
                    return (0, CD.jsx)("td", {
                      className: TD()({
                        IsLocal: ED.isLocal,
                        Left: !0 === ED.left
                      }),
                      children: (null !== (aD = ED.stats[DD.key]) && void 0 !== aD ? aD : 0).toLocaleString()
                    }, ED.index)
                  }))]
                }, DD.key)))]
              }, DD.key)
            }))
          })]
        })
      })
    }
    const jD = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function VD(DD) {
      let {
        report: ED,
        view: aD,
        advancedOpen: mD,
        lobbyOutfits: kD = !0
      } = DD;
      return (0, CD.jsxs)("div", {
        className: "PostMatchBody",
        children: [mD && (0, CD.jsx)(FD, {
          view: aD,
          lobbyOutfits: kD
        }), !mD && ED.columns.length > 0 && (0, CD.jsx)(cD.g, {
          view: aD,
          lobbyOutfits: kD
        })]
      })
    }
  },
  10880: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD,
      f: () => jD,
      g: () => yD,
      k: () => vD,
      n: () => sD,
      r: () => ID,
      s: () => SD,
      t: () => VD,
      x: () => FD,
      z: () => TD
    });
    var cD = aD(148),
      mD = aD(7866);
    const kD = 4;

    function TD(DD) {
      return Math.min(DD.winners.length, kD)
    }

    function vD(DD, ED) {
      var aD;
      let mD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kD = new Set(DD.winnerIndices),
        TD = new Set(DD.svpIndices),
        vD = DD.players.map(((aD, vD) => {
          var nD;
          return {
            ...aD,
            index: vD,
            isLocal: null !== ED && aD.id === ED,
            isViewer: null !== mD && mD !== ED && aD.id === mD,
            won: kD.has(vD),
            isMvp: DD.mvpIndex === vD,
            isSvp: TD.has(vD),
            colour: DD.teams && null !== aD.team && null !== (nD = (0, cD.gb)(aD.team)) && void 0 !== nD ? nD : null
          }
        })),
        sD = null !== (aD = vD.find((DD => DD.isLocal))) && void 0 !== aD ? aD : null,
        ID = DD.teams ? function(DD) {
          const ED = new Map;
          for (const cD of DD) {
            var aD;
            const DD = null !== (aD = cD.team) && void 0 !== aD ? aD : "";
            let mD = ED.get(DD);
            void 0 === mD && (mD = {
              team: DD,
              colour: cD.colour,
              won: !1,
              rows: []
            }, ED.set(DD, mD)), mD.won ||= cD.won, mD.rows.push(cD)
          }
          return [...ED.values()]
        }(vD) : [{
          team: "",
          colour: null,
          won: !1,
          rows: vD
        }];
      return {
        report: DD,
        result: nD(DD, sD),
        rows: vD,
        local: sD,
        groups: ID,
        winners: vD.filter((DD => DD.won && !0 !== DD.left)),
        winningGroup: DD.teams ? ID.find((DD => DD.won)) : void 0,
        advanced: CD(DD, vD)
      }
    }

    function nD(DD, ED) {
      switch (DD.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === ED ? "over" : ED.won ? "victory" : "defeat"
      }
    }

    function sD(DD) {
      return DD.players.some((DD => null !== DD.place))
    }

    function ID(DD) {
      var ED;
      return !0 === DD.left ? DD.index + 1 : null !== (ED = DD.place) && void 0 !== ED ? ED : DD.index + 1
    }
    const uD = {
      ids: [],
      byId: {},
      localId: null
    };

    function yD(DD, ED) {
      var aD, cD;
      const kD = null === (aD = ED[DD.id]) || void 0 === aD ? void 0 : aD.cosmetics;
      return kD ? Object.entries((0, mD.p)(kD)) : null !== (cD = DD.cosmetics) && void 0 !== cD ? cD : []
    }

    function SD(DD, ED) {
      var aD;
      const cD = null === (aD = ED[DD.id]) || void 0 === aD ? void 0 : aD.cosmetics;
      return cD || (void 0 !== DD.cosmetics ? Object.fromEntries(DD.cosmetics) : void 0)
    }

    function CD(DD, ED) {
      return DD.advanced.map((DD => ({
        ...DD,
        columns: DD.columns.filter((DD => ED.some((ED => {
          var aD;
          return 0 !== (null !== (aD = ED.stats[DD.key]) && void 0 !== aD ? aD : 0)
        }))))
      }))).filter((DD => DD.columns.length > 0))
    }

    function FD(DD) {
      var ED;
      const aD = null === (ED = DD.winningGroup) || void 0 === ED ? void 0 : ED.rows;
      return DD.groups.every((DD => 1 === DD.rows.length)) && 1 === (null === aD || void 0 === aD ? void 0 : aD.length) && !0 !== aD[0].left ? aD[0] : void 0
    }
    const jD = 3e3;

    function VD(DD) {
      return "coop" !== DD.outcome
    }
  },
  10894: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      i: () => sD
    });
    var cD = aD(8614);
    const mD = "#35436e",
      kD = 3,
      TD = "#35436e",
      vD = 4.5;

    function nD(DD) {
      return ID(DD, mD, kD)
    }

    function sD(DD) {
      return ID(DD, TD, vD)
    }

    function ID(DD, ED, aD) {
      const mD = uD((0, cD.d)(ED)),
        kD = DD => {
          return ED = uD(DD), cD = mD, (Math.max(ED, cD) + .05) / (Math.min(ED, cD) + .05) >= aD;
          var ED, cD
        },
        TD = (0, cD.d)(DD);
      if (kD(TD)) return DD;
      for (let vD = 5; vD < 100; vD += 5) {
        const DD = (0, cD.d)((0, cD.e)(TD.map((DD => DD + (255 - DD) * vD / 100))));
        if (kD(DD)) return (0, cD.e)(DD)
      }
      return "#ffffff"
    }

    function uD(DD) {
      const [ED, aD, cD] = DD.map((DD => {
        const ED = DD / 255;
        return ED <= .03928 ? ED / 12.92 : ((ED + .055) / 1.055) ** 2.4
      }));
      return .2126 * ED + .7152 * aD + .0722 * cD
    }
  },
  10917: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      h: () => kD
    });
    var cD = aD(10903);
    let mD = {
      open: async () => {
        throw new Error(cD.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function kD(DD) {
      mD = DD
    }

    function TD() {
      return mD
    }
  },
  10903: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => sD,
      i: () => ID,
      j: () => nD
    });
    var cD = aD(28);
    const mD = 1500,
      kD = 1e3,
      TD = {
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
      vD = new Set(Object.values(TD).filter((DD => "Error" === DD.type)).map((DD => DD.text)));

    function nD(DD) {
      return DD instanceof Error && vD.has(DD.message) ? DD.message : void 0
    }

    function sD(DD) {
      cD.l.Ou("hideBottomMessage", DD.text)
    }

    function ID(DD) {
      var ED;
      const aD = null !== (ED = DD.timeoutMs) && void 0 !== ED ? ED : "Error" === DD.type ? mD : kD;
      cD.l.Ou("showBottomMessage", {
        message: DD.text,
        timeoutLength: aD,
        type: DD.type
      })
    }
  },
  8614: (DD, ED, aD) => {
    function cD(DD) {
      return `#${[0,1,2].map((ED=>Math.round(Math.min(255,Math.max(0,DD[ED]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function mD(DD) {
      return [parseInt(DD.slice(1, 3), 16), parseInt(DD.slice(3, 5), 16), parseInt(DD.slice(5, 7), 16)]
    }
    aD.d(ED, {
      d: () => mD,
      e: () => cD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);