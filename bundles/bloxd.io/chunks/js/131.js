export const id = 131;
export const ids = [131];
export const modules = {
  10654: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => th,
      e: () => fh,
      g: () => mh,
      h: () => Hh,
      k: () => Xh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1467),
      Oh = Bh(2706),
      vh = Bh(1835),
      Zh = Bh(3636),
      Rh = Bh(2601),
      nh = Bh(10657),
      oh = Bh(10666),
      Wh = Bh(10673),
      Th = Bh(1364);

    function Hh(hh) {
      var bh;
      let {
        report: Bh,
        group: xh
      } = hh;
      const Vh = null === (bh = Bh.teamLabels) || void 0 === bh ? void 0 : bh[xh.team];
      return (0, Th.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === xh.colour ? void 0 : (0, Wh.e)(xh.colour)
        },
        children: [void 0 !== Vh && (0, Th.jsx)(Rh.c, {
          text: Vh
        }), void 0 === Vh && xh.team]
      })
    }

    function th(hh) {
      let {
        row: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)();
      return bh.isMvp || bh.isSvp ? (0, Th.jsx)("span", {
        className: Vh()("PostMatchTag", bh.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: Bh(bh.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function fh(hh) {
      let {
        row: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)();
      return !0 !== bh.left ? null : (0, Th.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: Bh("postMatch:left")
      })
    }

    function Xh(hh) {
      let {
        row: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)();
      return bh.isViewer ? (0, Th.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: Bh("postMatch:you")
      }) : null
    }
    const Kh = 6;

    function mh(hh) {
      let {
        view: bh,
        lobbyOutfits: Bh
      } = hh;
      const xh = bh.groups.flatMap((hh => {
        if (bh.report.teams || hh.rows.length <= Kh) return [{
          key: hh.team,
          group: hh
        }];
        const Bh = Math.ceil(hh.rows.length / 2);
        return [{
          key: `${hh.team}-1`,
          group: {
            ...hh,
            rows: hh.rows.slice(0, Bh)
          }
        }, {
          key: `${hh.team}-2`,
          group: {
            ...hh,
            rows: hh.rows.slice(Bh)
          }
        }]
      }));
      return (0, Th.jsx)("div", {
        className: Vh()("PostMatchScoreboard", {
          SingleTable: 1 === xh.length
        }),
        children: xh.map((hh => (0, Th.jsx)(wh, {
          view: bh,
          group: hh.group,
          lobbyOutfits: Bh
        }, hh.key)))
      })
    }

    function wh(hh) {
      var bh;
      let {
        view: Bh,
        group: xh,
        lobbyOutfits: Rh
      } = hh;
      const {
        t: Wh
      } = (0, kh.D)(), Kh = (0, Oh.f)("players", nh.d), mh = Rh ? Kh : nh.d, {
        columns: wh
      } = Bh.report, lh = !Bh.report.teams;
      return (0, Th.jsxs)("table", {
        className: Vh()("PostMatchTable", {
          Won: xh.won
        }),
        style: {
          "--teamColour": null !== (bh = xh.colour) && void 0 !== bh ? bh : void 0
        },
        children: [(0, Th.jsx)("thead", {
          children: (0, Th.jsxs)("tr", {
            children: [(0, Th.jsxs)("th", {
              className: "PostMatchTableName",
              children: [lh && Wh("postMatch:player"), !lh && (0, Th.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, Th.jsx)(Hh, {
                  report: Bh.report,
                  group: xh
                }), xh.won && (0, Th.jsx)(vh.b, {
                  name: "trophy"
                })]
              })]
            }), wh.map((hh => (0, Th.jsx)("th", {
              children: (0, Th.jsx)(oh.c, {
                column: hh
              })
            }, hh.key)))]
          })
        }), (0, Th.jsx)("tbody", {
          children: xh.rows.map((hh => {
            const bh = (0, nh.q)(hh, mh.byId);
            return (0, Th.jsxs)("tr", {
              className: Vh()({
                IsLocal: hh.isLocal,
                Won: hh.won,
                Left: !0 === hh.left
              }),
              children: [(0, Th.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, Th.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [lh && (0, Th.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, nh.n)(hh)
                  }), (0, Th.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: bh && (0, Th.jsx)(Zh.e, {
                      cosmetics: bh
                    })
                  }), (0, Th.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: hh.name
                  }), (0, Th.jsx)(Xh, {
                    row: hh
                  }), (0, Th.jsx)(th, {
                    row: hh
                  }), (0, Th.jsx)(fh, {
                    row: hh
                  })]
                })
              }), wh.map((bh => {
                var Bh;
                return (0, Th.jsx)("td", {
                  children: null !== (Bh = hh.stats[bh.key]) && void 0 !== Bh ? Bh : 0
                }, bh.key)
              }))]
            }, hh.index)
          }))
        })]
      })
    }
  },
  10666: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Zh
    });
    var xh = Bh(1835),
      Vh = Bh(2802),
      kh = Bh(2601),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        column: bh
      } = hh;
      const Bh = bh.icon;
      return void 0 === Bh ? null : "item" in Bh ? (0, Oh.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, Oh.jsx)(Vh.e, {
          itemName: Bh.item,
          amount: 0
        })
      }) : (0, Oh.jsx)(xh.b, {
        className: "PostMatchStatIcon",
        name: Bh.icon
      })
    }

    function Zh(hh) {
      let {
        column: bh
      } = hh;
      return (0, Oh.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, Oh.jsx)(vh, {
          column: bh
        }), (0, Oh.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, Oh.jsx)(kh.c, {
            text: bh.label
          })
        })]
      })
    }
  },
  10651: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => fh,
      g: () => Xh
    });
    var xh = Bh(10654),
      Vh = Bh(52),
      kh = Bh(1326),
      Oh = Bh.n(kh),
      vh = Bh(2706),
      Zh = Bh(1835),
      Rh = Bh(3636),
      nh = Bh(2601),
      oh = Bh(10657),
      Wh = Bh(10666),
      Th = Bh(2260),
      Hh = Bh(1364);

    function th(hh) {
      let {
        view: bh,
        lobbyOutfits: Bh
      } = hh;
      const kh = (0, vh.f)("players", oh.d),
        th = Bh ? kh : oh.d,
        fh = bh.advanced,
        [Xh, Kh] = (0, Vh.useState)((() => new Set)),
        mh = bh.groups.flatMap((hh => hh.rows)),
        wh = (0, Vh.useRef)(null),
        {
          after: lh
        } = (0, Th.k)(wh, "x");
      return (0, Hh.jsx)("div", {
        ref: wh,
        className: Oh()("PostMatchAdvanced", {
          MoreRight: lh
        }),
        children: (0, Hh.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, Hh.jsx)("thead", {
            children: (0, Hh.jsxs)("tr", {
              children: [(0, Hh.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), mh.map((hh => {
                var bh;
                const Bh = (0, oh.q)(hh, th.byId);
                return (0, Hh.jsxs)("th", {
                  className: Oh()("PostMatchAdvancedPlayer", {
                    IsLocal: hh.isLocal,
                    Left: !0 === hh.left
                  }),
                  style: {
                    "--teamColour": null !== (bh = hh.colour) && void 0 !== bh ? bh : void 0
                  },
                  children: [(0, Hh.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: Bh && (0, Hh.jsx)(Rh.e, {
                      cosmetics: Bh
                    })
                  }), (0, Hh.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: hh.name
                  }), (0, Hh.jsx)(xh.k, {
                    row: hh
                  }), (0, Hh.jsx)(xh.d, {
                    row: hh
                  }), (0, Hh.jsx)(xh.e, {
                    row: hh
                  })]
                }, hh.index)
              }))]
            })
          }), (0, Hh.jsx)("tbody", {
            children: fh.map((hh => {
              const bh = Xh.has(hh.key);
              return (0, Hh.jsxs)(Vh.Fragment, {
                children: [(0, Hh.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, Hh.jsx)("th", {
                    colSpan: mh.length + 1,
                    children: (0, Hh.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !bh,
                      onClick: () => {
                        const Bh = new Set(Xh);
                        bh ? Bh.delete(hh.key) : Bh.add(hh.key), Kh(Bh)
                      },
                      children: [(0, Hh.jsx)(Zh.b, {
                        name: "angle-down",
                        className: Oh()("PostMatchAdvancedChevron", {
                          Folded: bh
                        })
                      }), (0, Hh.jsx)(nh.c, {
                        text: hh.label
                      })]
                    })
                  })
                }), !bh && hh.columns.map((hh => (0, Hh.jsxs)("tr", {
                  children: [(0, Hh.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, Hh.jsx)(Wh.c, {
                      column: hh
                    })
                  }), mh.map((bh => {
                    var Bh;
                    return (0, Hh.jsx)("td", {
                      className: Oh()({
                        IsLocal: bh.isLocal,
                        Left: !0 === bh.left
                      }),
                      children: (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0).toLocaleString()
                    }, bh.index)
                  }))]
                }, hh.key)))]
              }, hh.key)
            }))
          })]
        })
      })
    }
    const fh = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function Xh(hh) {
      let {
        report: bh,
        view: Bh,
        advancedOpen: Vh,
        lobbyOutfits: kh = !0
      } = hh;
      return (0, Hh.jsxs)("div", {
        className: "PostMatchBody",
        children: [Vh && (0, Hh.jsx)(th, {
          view: Bh,
          lobbyOutfits: kh
        }), !Vh && bh.columns.length > 0 && (0, Hh.jsx)(xh.g, {
          view: Bh,
          lobbyOutfits: kh
        })]
      })
    }
  },
  10657: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Oh,
      d: () => oh,
      e: () => fh,
      f: () => Wh,
      i: () => vh,
      l: () => Rh,
      n: () => nh,
      q: () => Th,
      u: () => Xh,
      y: () => th
    });
    var xh = Bh(133),
      Vh = Bh(7659);
    const kh = 4;

    function Oh(hh) {
      return Math.min(hh.winners.length, kh)
    }

    function vh(hh, bh) {
      var Bh;
      let Vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kh = new Set(hh.winnerIndices),
        Oh = new Set(hh.svpIndices),
        vh = hh.players.map(((Bh, vh) => {
          var Zh;
          return {
            ...Bh,
            index: vh,
            isLocal: null !== bh && Bh.id === bh,
            isViewer: null !== Vh && Vh !== bh && Bh.id === Vh,
            won: kh.has(vh),
            isMvp: hh.mvpIndex === vh,
            isSvp: Oh.has(vh),
            colour: hh.teams && null !== Bh.team && null !== (Zh = (0, xh.db)(Bh.team)) && void 0 !== Zh ? Zh : null
          }
        })),
        Rh = null !== (Bh = vh.find((hh => hh.isLocal))) && void 0 !== Bh ? Bh : null,
        nh = hh.teams ? function(hh) {
          const bh = new Map;
          for (const xh of hh) {
            var Bh;
            const hh = null !== (Bh = xh.team) && void 0 !== Bh ? Bh : "";
            let Vh = bh.get(hh);
            void 0 === Vh && (Vh = {
              team: hh,
              colour: xh.colour,
              won: !1,
              rows: []
            }, bh.set(hh, Vh)), Vh.won ||= xh.won, Vh.rows.push(xh)
          }
          return [...bh.values()]
        }(vh) : [{
          team: "",
          colour: null,
          won: !1,
          rows: vh
        }];
      return {
        report: hh,
        result: Zh(hh, Rh),
        rows: vh,
        local: Rh,
        groups: nh,
        winners: vh.filter((hh => hh.won && !0 !== hh.left)),
        winningGroup: hh.teams ? nh.find((hh => hh.won)) : void 0,
        advanced: Hh(hh, vh)
      }
    }

    function Zh(hh, bh) {
      switch (hh.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === bh ? "over" : bh.won ? "victory" : "defeat"
      }
    }

    function Rh(hh) {
      return hh.players.some((hh => null !== hh.place))
    }

    function nh(hh) {
      var bh;
      return !0 === hh.left ? hh.index + 1 : null !== (bh = hh.place) && void 0 !== bh ? bh : hh.index + 1
    }
    const oh = {
      ids: [],
      byId: {},
      localId: null
    };

    function Wh(hh, bh) {
      var Bh, xh;
      const kh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
      return kh ? Object.entries((0, Vh.m)(kh)) : null !== (xh = hh.cosmetics) && void 0 !== xh ? xh : []
    }

    function Th(hh, bh) {
      var Bh;
      const xh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
      return xh || (void 0 !== hh.cosmetics ? Object.fromEntries(hh.cosmetics) : void 0)
    }

    function Hh(hh, bh) {
      return hh.advanced.map((hh => ({
        ...hh,
        columns: hh.columns.filter((hh => bh.some((bh => {
          var Bh;
          return 0 !== (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0)
        }))))
      }))).filter((hh => hh.columns.length > 0))
    }

    function th(hh) {
      var bh;
      const Bh = null === (bh = hh.winningGroup) || void 0 === bh ? void 0 : bh.rows;
      return hh.groups.every((hh => 1 === hh.rows.length)) && 1 === (null === Bh || void 0 === Bh ? void 0 : Bh.length) && !0 !== Bh[0].left ? Bh[0] : void 0
    }
    const fh = 3e3;

    function Xh(hh) {
      return "coop" !== hh.outcome
    }
  },
  10673: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      f: () => Rh
    });
    var xh = Bh(8428);
    const Vh = "#35436e",
      kh = 3,
      Oh = "#35436e",
      vh = 4.5;

    function Zh(hh) {
      return nh(hh, Vh, kh)
    }

    function Rh(hh) {
      return nh(hh, Oh, vh)
    }

    function nh(hh, bh, Bh) {
      const Vh = oh((0, xh.e)(bh)),
        kh = hh => {
          return bh = oh(hh), xh = Vh, (Math.max(bh, xh) + .05) / (Math.min(bh, xh) + .05) >= Bh;
          var bh, xh
        },
        Oh = (0, xh.e)(hh);
      if (kh(Oh)) return hh;
      for (let vh = 5; vh < 100; vh += 5) {
        const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
        if (kh(hh)) return (0, xh.f)(hh)
      }
      return "#ffffff"
    }

    function oh(hh) {
      const [bh, Bh, xh] = hh.map((hh => {
        const bh = hh / 255;
        return bh <= .03928 ? bh / 12.92 : ((bh + .055) / 1.055) ** 2.4
      }));
      return .2126 * bh + .7152 * Bh + .0722 * xh
    }
  },
  10701: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => kh
    });
    var xh = Bh(10688);
    let Vh = {
      open: async () => {
        throw new Error(xh.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function kh(hh) {
      Vh = hh
    }

    function Oh() {
      return Vh
    }
  },
  10688: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => Rh,
      j: () => nh,
      l: () => Zh
    });
    var xh = Bh(23);
    const Vh = 1500,
      kh = 1e3,
      Oh = {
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
      vh = new Set(Object.values(Oh).filter((hh => "Error" === hh.type)).map((hh => hh.text)));

    function Zh(hh) {
      return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
    }

    function Rh(hh) {
      xh.i.OW("hideBottomMessage", hh.text)
    }

    function nh(hh) {
      var bh;
      const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
      xh.i.OW("showBottomMessage", {
        message: hh.text,
        timeoutLength: Bh,
        type: hh.type
      })
    }
  },
  8428: (hh, bh, Bh) => {
    function xh(hh) {
      return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Vh(hh) {
      return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
    }
    Bh.d(bh, {
      e: () => Vh,
      f: () => xh
    })
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);