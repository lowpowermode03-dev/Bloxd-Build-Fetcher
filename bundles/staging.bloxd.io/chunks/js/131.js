export const id = 131;
export const ids = [131];
export const modules = {
  10967: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => tK,
      f: () => RK,
      h: () => uK,
      j: () => jK,
      l: () => cK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1496),
      XK = iK(2796),
      VK = iK(1884),
      rK = iK(3745),
      QK = iK(2713),
      WK = iK(10973),
      UK = iK(10976),
      vK = iK(10979),
      sK = iK(1368);

    function jK(KK) {
      var wK;
      let {
        report: iK,
        group: pK
      } = KK;
      const aK = null === (wK = iK.teamLabels) || void 0 === wK ? void 0 : wK[pK.team];
      return (0, sK.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === pK.colour ? void 0 : (0, vK.d)(pK.colour)
        },
        children: [void 0 !== aK && (0, sK.jsx)(QK.b, {
          text: aK
        }), void 0 === aK && pK.team]
      })
    }

    function tK(KK) {
      let {
        row: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)();
      return wK.isMvp || wK.isSvp ? (0, sK.jsx)("span", {
        className: aK()("PostMatchTag", wK.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: iK(wK.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function RK(KK) {
      let {
        row: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)();
      return !0 !== wK.left ? null : (0, sK.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: iK("postMatch:left")
      })
    }

    function cK(KK) {
      let {
        row: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)();
      return wK.isViewer ? (0, sK.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: iK("postMatch:you")
      }) : null
    }
    const PK = 6;

    function uK(KK) {
      let {
        view: wK,
        lobbyOutfits: iK
      } = KK;
      const pK = wK.groups.flatMap((KK => {
        if (wK.report.teams || KK.rows.length <= PK) return [{
          key: KK.team,
          group: KK
        }];
        const iK = Math.ceil(KK.rows.length / 2);
        return [{
          key: `${KK.team}-1`,
          group: {
            ...KK,
            rows: KK.rows.slice(0, iK)
          }
        }, {
          key: `${KK.team}-2`,
          group: {
            ...KK,
            rows: KK.rows.slice(iK)
          }
        }]
      }));
      return (0, sK.jsx)("div", {
        className: aK()("PostMatchScoreboard", {
          SingleTable: 1 === pK.length
        }),
        children: pK.map((KK => (0, sK.jsx)(YK, {
          view: wK,
          group: KK.group,
          lobbyOutfits: iK
        }, KK.key)))
      })
    }

    function YK(KK) {
      var wK;
      let {
        view: iK,
        group: pK,
        lobbyOutfits: QK
      } = KK;
      const {
        t: vK
      } = (0, AK.C)(), PK = (0, XK.e)("players", WK.d), uK = QK ? PK : WK.d, {
        columns: YK
      } = iK.report, qK = !iK.report.teams;
      return (0, sK.jsxs)("table", {
        className: aK()("PostMatchTable", {
          Won: pK.won
        }),
        style: {
          "--teamColour": null !== (wK = pK.colour) && void 0 !== wK ? wK : void 0
        },
        children: [(0, sK.jsx)("thead", {
          children: (0, sK.jsxs)("tr", {
            children: [(0, sK.jsxs)("th", {
              className: "PostMatchTableName",
              children: [qK && vK("postMatch:player"), !qK && (0, sK.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, sK.jsx)(jK, {
                  report: iK.report,
                  group: pK
                }), pK.won && (0, sK.jsx)(VK.b, {
                  name: "trophy"
                })]
              })]
            }), YK.map((KK => (0, sK.jsx)("th", {
              children: (0, sK.jsx)(UK.c, {
                column: KK
              })
            }, KK.key)))]
          })
        }), (0, sK.jsx)("tbody", {
          children: pK.rows.map((KK => {
            const wK = (0, WK.r)(KK, uK.byId);
            return (0, sK.jsxs)("tr", {
              className: aK()({
                IsLocal: KK.isLocal,
                Won: KK.won,
                Left: !0 === KK.left
              }),
              children: [(0, sK.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, sK.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [qK && (0, sK.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, WK.q)(KK)
                  }), (0, sK.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: wK && (0, sK.jsx)(rK.b, {
                      cosmetics: wK
                    })
                  }), (0, sK.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: KK.name
                  }), (0, sK.jsx)(cK, {
                    row: KK
                  }), (0, sK.jsx)(tK, {
                    row: KK
                  }), (0, sK.jsx)(RK, {
                    row: KK
                  })]
                })
              }), YK.map((wK => {
                var iK;
                return (0, sK.jsx)("td", {
                  children: null !== (iK = KK.stats[wK.key]) && void 0 !== iK ? iK : 0
                }, wK.key)
              }))]
            }, KK.index)
          }))
        })]
      })
    }
  },
  10976: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK
    });
    var pK = iK(1884),
      aK = iK(2908),
      AK = iK(2713),
      XK = iK(1368);

    function VK(KK) {
      let {
        column: wK
      } = KK;
      const iK = wK.icon;
      return void 0 === iK ? null : "item" in iK ? (0, XK.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, XK.jsx)(aK.e, {
          itemName: iK.item,
          amount: 0
        })
      }) : (0, XK.jsx)(pK.b, {
        className: "PostMatchStatIcon",
        name: iK.icon
      })
    }

    function rK(KK) {
      let {
        column: wK
      } = KK;
      return (0, XK.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, XK.jsx)(VK, {
          column: wK
        }), (0, XK.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, XK.jsx)(AK.b, {
            text: wK.label
          })
        })]
      })
    }
  },
  10960: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => RK,
      h: () => cK
    });
    var pK = iK(10967),
      aK = iK(59),
      AK = iK(1340),
      XK = iK.n(AK),
      VK = iK(2796),
      rK = iK(1884),
      QK = iK(3745),
      WK = iK(2713),
      UK = iK(10973),
      vK = iK(10976),
      sK = iK(2357),
      jK = iK(1368);

    function tK(KK) {
      let {
        view: wK,
        lobbyOutfits: iK
      } = KK;
      const AK = (0, VK.e)("players", UK.d),
        tK = iK ? AK : UK.d,
        RK = wK.advanced,
        [cK, PK] = (0, aK.useState)((() => new Set)),
        uK = wK.groups.flatMap((KK => KK.rows)),
        YK = (0, aK.useRef)(null),
        {
          after: qK
        } = (0, sK.f)(YK, "x");
      return (0, jK.jsx)("div", {
        ref: YK,
        className: XK()("PostMatchAdvanced", {
          MoreRight: qK
        }),
        children: (0, jK.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, jK.jsx)("thead", {
            children: (0, jK.jsxs)("tr", {
              children: [(0, jK.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), uK.map((KK => {
                var wK;
                const iK = (0, UK.r)(KK, tK.byId);
                return (0, jK.jsxs)("th", {
                  className: XK()("PostMatchAdvancedPlayer", {
                    IsLocal: KK.isLocal,
                    Left: !0 === KK.left
                  }),
                  style: {
                    "--teamColour": null !== (wK = KK.colour) && void 0 !== wK ? wK : void 0
                  },
                  children: [(0, jK.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: iK && (0, jK.jsx)(QK.b, {
                      cosmetics: iK
                    })
                  }), (0, jK.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: KK.name
                  }), (0, jK.jsx)(pK.l, {
                    row: KK
                  }), (0, jK.jsx)(pK.e, {
                    row: KK
                  }), (0, jK.jsx)(pK.f, {
                    row: KK
                  })]
                }, KK.index)
              }))]
            })
          }), (0, jK.jsx)("tbody", {
            children: RK.map((KK => {
              const wK = cK.has(KK.key);
              return (0, jK.jsxs)(aK.Fragment, {
                children: [(0, jK.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, jK.jsx)("th", {
                    colSpan: uK.length + 1,
                    children: (0, jK.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !wK,
                      onClick: () => {
                        const iK = new Set(cK);
                        wK ? iK.delete(KK.key) : iK.add(KK.key), PK(iK)
                      },
                      children: [(0, jK.jsx)(rK.b, {
                        name: "angle-down",
                        className: XK()("PostMatchAdvancedChevron", {
                          Folded: wK
                        })
                      }), (0, jK.jsx)(WK.b, {
                        text: KK.label
                      })]
                    })
                  })
                }), !wK && KK.columns.map((KK => (0, jK.jsxs)("tr", {
                  children: [(0, jK.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, jK.jsx)(vK.c, {
                      column: KK
                    })
                  }), uK.map((wK => {
                    var iK;
                    return (0, jK.jsx)("td", {
                      className: XK()({
                        IsLocal: wK.isLocal,
                        Left: !0 === wK.left
                      }),
                      children: (null !== (iK = wK.stats[KK.key]) && void 0 !== iK ? iK : 0).toLocaleString()
                    }, wK.index)
                  }))]
                }, KK.key)))]
              }, KK.key)
            }))
          })]
        })
      })
    }
    const RK = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function cK(KK) {
      let {
        report: wK,
        view: iK,
        advancedOpen: aK,
        lobbyOutfits: AK = !0
      } = KK;
      return (0, jK.jsxs)("div", {
        className: "PostMatchBody",
        children: [aK && (0, jK.jsx)(tK, {
          view: iK,
          lobbyOutfits: AK
        }), !aK && wK.columns.length > 0 && (0, jK.jsx)(pK.h, {
          view: iK,
          lobbyOutfits: AK
        })]
      })
    }
  },
  10973: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK,
      g: () => RK,
      h: () => vK,
      i: () => VK,
      m: () => QK,
      q: () => WK,
      r: () => sK,
      u: () => cK,
      x: () => tK,
      y: () => XK
    });
    var pK = iK(146),
      aK = iK(7886);
    const AK = 4;

    function XK(KK) {
      return Math.min(KK.winners.length, AK)
    }

    function VK(KK, wK) {
      var iK;
      let aK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const AK = new Set(KK.winnerIndices),
        XK = new Set(KK.svpIndices),
        VK = KK.players.map(((iK, VK) => {
          var rK;
          return {
            ...iK,
            index: VK,
            isLocal: null !== wK && iK.id === wK,
            isViewer: null !== aK && aK !== wK && iK.id === aK,
            won: AK.has(VK),
            isMvp: KK.mvpIndex === VK,
            isSvp: XK.has(VK),
            colour: KK.teams && null !== iK.team && null !== (rK = (0, pK.db)(iK.team)) && void 0 !== rK ? rK : null
          }
        })),
        QK = null !== (iK = VK.find((KK => KK.isLocal))) && void 0 !== iK ? iK : null,
        WK = KK.teams ? function(KK) {
          const wK = new Map;
          for (const pK of KK) {
            var iK;
            const KK = null !== (iK = pK.team) && void 0 !== iK ? iK : "";
            let aK = wK.get(KK);
            void 0 === aK && (aK = {
              team: KK,
              colour: pK.colour,
              won: !1,
              rows: []
            }, wK.set(KK, aK)), aK.won ||= pK.won, aK.rows.push(pK)
          }
          return [...wK.values()]
        }(VK) : [{
          team: "",
          colour: null,
          won: !1,
          rows: VK
        }];
      return {
        report: KK,
        result: rK(KK, QK),
        rows: VK,
        local: QK,
        groups: WK,
        winners: VK.filter((KK => KK.won && !0 !== KK.left)),
        winningGroup: KK.teams ? WK.find((KK => KK.won)) : void 0,
        advanced: jK(KK, VK)
      }
    }

    function rK(KK, wK) {
      switch (KK.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === wK ? "over" : wK.won ? "victory" : "defeat"
      }
    }

    function QK(KK) {
      return KK.players.some((KK => null !== KK.place))
    }

    function WK(KK) {
      var wK;
      return !0 === KK.left ? KK.index + 1 : null !== (wK = KK.place) && void 0 !== wK ? wK : KK.index + 1
    }
    const UK = {
      ids: [],
      byId: {},
      localId: null
    };

    function vK(KK, wK) {
      var iK, pK;
      const AK = null === (iK = wK[KK.id]) || void 0 === iK ? void 0 : iK.cosmetics;
      return AK ? Object.entries((0, aK.n)(AK)) : null !== (pK = KK.cosmetics) && void 0 !== pK ? pK : []
    }

    function sK(KK, wK) {
      var iK;
      const pK = null === (iK = wK[KK.id]) || void 0 === iK ? void 0 : iK.cosmetics;
      return pK || (void 0 !== KK.cosmetics ? Object.fromEntries(KK.cosmetics) : void 0)
    }

    function jK(KK, wK) {
      return KK.advanced.map((KK => ({
        ...KK,
        columns: KK.columns.filter((KK => wK.some((wK => {
          var iK;
          return 0 !== (null !== (iK = wK.stats[KK.key]) && void 0 !== iK ? iK : 0)
        }))))
      }))).filter((KK => KK.columns.length > 0))
    }

    function tK(KK) {
      var wK;
      const iK = null === (wK = KK.winningGroup) || void 0 === wK ? void 0 : wK.rows;
      return KK.groups.every((KK => 1 === KK.rows.length)) && 1 === (null === iK || void 0 === iK ? void 0 : iK.length) && !0 !== iK[0].left ? iK[0] : void 0
    }
    const RK = 3e3;

    function cK(KK) {
      return "coop" !== KK.outcome
    }
  },
  10979: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      h: () => QK
    });
    var pK = iK(8677);
    const aK = "#35436e",
      AK = 3,
      XK = "#35436e",
      VK = 4.5;

    function rK(KK) {
      return WK(KK, aK, AK)
    }

    function QK(KK) {
      return WK(KK, XK, VK)
    }

    function WK(KK, wK, iK) {
      const aK = UK((0, pK.c)(wK)),
        AK = KK => {
          return wK = UK(KK), pK = aK, (Math.max(wK, pK) + .05) / (Math.min(wK, pK) + .05) >= iK;
          var wK, pK
        },
        XK = (0, pK.c)(KK);
      if (AK(XK)) return KK;
      for (let VK = 5; VK < 100; VK += 5) {
        const KK = (0, pK.c)((0, pK.f)(XK.map((KK => KK + (255 - KK) * VK / 100))));
        if (AK(KK)) return (0, pK.f)(KK)
      }
      return "#ffffff"
    }

    function UK(KK) {
      const [wK, iK, pK] = KK.map((KK => {
        const wK = KK / 255;
        return wK <= .03928 ? wK / 12.92 : ((wK + .055) / 1.055) ** 2.4
      }));
      return .2126 * wK + .7152 * iK + .0722 * pK
    }
  },
  11011: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      d: () => AK
    });
    var pK = iK(11001);
    let aK = {
      open: async () => {
        throw new Error(pK.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function AK(KK) {
      aK = KK
    }

    function XK() {
      return aK
    }
  },
  11001: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => QK,
      f: () => WK,
      j: () => rK
    });
    var pK = iK(29);
    const aK = 1500,
      AK = 1e3,
      XK = {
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
      VK = new Set(Object.values(XK).filter((KK => "Error" === KK.type)).map((KK => KK.text)));

    function rK(KK) {
      return KK instanceof Error && VK.has(KK.message) ? KK.message : void 0
    }

    function QK(KK) {
      pK.m.OU("hideBottomMessage", KK.text)
    }

    function WK(KK) {
      var wK;
      const iK = null !== (wK = KK.timeoutMs) && void 0 !== wK ? wK : "Error" === KK.type ? aK : AK;
      pK.m.OU("showBottomMessage", {
        message: KK.text,
        timeoutLength: iK,
        type: KK.type
      })
    }
  },
  8677: (KK, wK, iK) => {
    function pK(KK) {
      return `#${[0,1,2].map((wK=>Math.round(Math.min(255,Math.max(0,KK[wK]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function aK(KK) {
      return [parseInt(KK.slice(1, 3), 16), parseInt(KK.slice(3, 5), 16), parseInt(KK.slice(5, 7), 16)]
    }
    iK.d(wK, {
      c: () => aK,
      f: () => pK
    })
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);