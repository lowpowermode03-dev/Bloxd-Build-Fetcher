export const id = 125;
export const ids = [125];
export const modules = {
  10131: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Xk,
      d: () => Uk,
      f: () => pk,
      g: () => ek,
      i: () => gk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1424),
      xk = Gk(2629),
      Hk = Gk(1807),
      Jk = Gk(4191),
      dk = Gk(2548),
      Zk = Gk(10139),
      jk = Gk(10147),
      Mk = Gk(10156),
      nk = Gk(1322);

    function ek(kk) {
      var mk;
      let {
        Ej: Gk,
        group: Qk
      } = kk;
      const hk = null === (mk = Gk.teamLabels) || void 0 === mk ? void 0 : mk[Qk.team];
      return (0, nk.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === Qk.colour ? void 0 : (0, Mk.c)(Qk.colour)
        },
        children: [void 0 !== hk && (0, nk.jsx)(dk.d, {
          text: hk
        }), void 0 === hk && Qk.team]
      })
    }

    function Xk(kk) {
      let {
        row: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)();
      return mk.isMvp || mk.isSvp ? (0, nk.jsx)("span", {
        className: hk()("PostMatchTag", mk.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: Gk(mk.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function Uk(kk) {
      let {
        row: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)();
      return !0 !== mk.left ? null : (0, nk.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: Gk("postMatch:left")
      })
    }

    function gk(kk) {
      let {
        row: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)();
      return mk.isViewer ? (0, nk.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: Gk("postMatch:you")
      }) : null
    }
    const lk = 6;

    function pk(kk) {
      let {
        view: mk,
        lobbyOutfits: Gk
      } = kk;
      const Qk = mk.groups.flatMap((kk => {
        if (mk.Ej.teams || kk.rows.length <= lk) return [{
          key: kk.team,
          group: kk
        }];
        const Gk = Math.ceil(kk.rows.length / 2);
        return [{
          key: `${kk.team}-1`,
          group: {
            ...kk,
            rows: kk.rows.slice(0, Gk)
          }
        }, {
          key: `${kk.team}-2`,
          group: {
            ...kk,
            rows: kk.rows.slice(Gk)
          }
        }]
      }));
      return (0, nk.jsx)("div", {
        className: hk()("PostMatchScoreboard", {
          SingleTable: 1 === Qk.length
        }),
        children: Qk.map((kk => (0, nk.jsx)(qk, {
          view: mk,
          group: kk.group,
          lobbyOutfits: Gk
        }, kk.key)))
      })
    }

    function qk(kk) {
      var mk;
      let {
        view: Gk,
        group: Qk,
        lobbyOutfits: dk
      } = kk;
      const {
        t: Mk
      } = (0, ck.F)(), lk = (0, xk.g)("players", Zk.e), pk = dk ? lk : Zk.e, {
        columns: qk
      } = Gk.Ej, Ck = !Gk.Ej.teams;
      return (0, nk.jsxs)("table", {
        className: hk()("PostMatchTable", {
          Won: Qk.won
        }),
        style: {
          "--teamColour": null !== (mk = Qk.colour) && void 0 !== mk ? mk : void 0
        },
        children: [(0, nk.jsx)("thead", {
          children: (0, nk.jsxs)("tr", {
            children: [(0, nk.jsxs)("th", {
              className: "PostMatchTableName",
              children: [Ck && Mk("postMatch:player"), !Ck && (0, nk.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, nk.jsx)(ek, {
                  Ej: Gk.Ej,
                  group: Qk
                }), Qk.won && (0, nk.jsx)(Hk.c, {
                  name: "trophy"
                })]
              })]
            }), qk.map((kk => (0, nk.jsx)("th", {
              children: (0, nk.jsx)(jk.e, {
                column: kk
              })
            }, kk.key)))]
          })
        }), (0, nk.jsx)("tbody", {
          children: Qk.rows.map((kk => {
            const mk = (0, Zk.t)(kk, pk.byId);
            return (0, nk.jsxs)("tr", {
              className: hk()({
                IsLocal: kk.isLocal,
                Won: kk.won,
                Left: !0 === kk.left
              }),
              children: [(0, nk.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, nk.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [Ck && (0, nk.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, Zk.q)(kk)
                  }), (0, nk.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: mk && (0, nk.jsx)(Jk.c, {
                      cosmetics: mk
                    })
                  }), (0, nk.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: kk.name
                  }), (0, nk.jsx)(gk, {
                    row: kk
                  }), (0, nk.jsx)(Xk, {
                    row: kk
                  }), (0, nk.jsx)(Uk, {
                    row: kk
                  })]
                })
              }), qk.map((mk => {
                var Gk;
                return (0, nk.jsx)("td", {
                  children: null !== (Gk = kk.stats[mk.key]) && void 0 !== Gk ? Gk : 0
                }, mk.key)
              }))]
            }, kk.index)
          }))
        })]
      })
    }
  },
  10147: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk
    });
    var Qk = Gk(1807),
      hk = Gk(2748),
      ck = Gk(2548),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        column: mk
      } = kk;
      const Gk = mk.icon;
      return void 0 === Gk ? null : "item" in Gk ? (0, xk.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, xk.jsx)(hk.b, {
          itemName: Gk.item,
          amount: 0
        })
      }) : (0, xk.jsx)(Qk.c, {
        className: "PostMatchStatIcon",
        name: Gk.icon
      })
    }

    function Jk(kk) {
      let {
        column: mk
      } = kk;
      return (0, xk.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, xk.jsx)(Hk, {
          column: mk
        }), (0, xk.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, xk.jsx)(ck.d, {
            text: mk.label
          })
        })]
      })
    }
  },
  10123: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Uk,
      e: () => gk
    });
    var Qk = Gk(10131),
      hk = Gk(68),
      ck = Gk(1291),
      xk = Gk.n(ck),
      Hk = Gk(2629),
      Jk = Gk(1807),
      dk = Gk(4191),
      Zk = Gk(2548),
      jk = Gk(10139),
      Mk = Gk(10147),
      nk = Gk(7014),
      ek = Gk(1322);

    function Xk(kk) {
      let {
        view: mk,
        lobbyOutfits: Gk
      } = kk;
      const ck = (0, Hk.g)("players", jk.e),
        Xk = Gk ? ck : jk.e,
        Uk = mk.advanced,
        [gk, lk] = (0, hk.useState)((() => new Set)),
        pk = mk.groups.flatMap((kk => kk.rows)),
        qk = (0, hk.useRef)(null),
        {
          after: Ck
        } = (0, nk.d)(qk, "x");
      return (0, ek.jsx)("div", {
        ref: qk,
        className: xk()("PostMatchAdvanced", {
          MoreRight: Ck
        }),
        children: (0, ek.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, ek.jsx)("thead", {
            children: (0, ek.jsxs)("tr", {
              children: [(0, ek.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), pk.map((kk => {
                var mk;
                const Gk = (0, jk.t)(kk, Xk.byId);
                return (0, ek.jsxs)("th", {
                  className: xk()("PostMatchAdvancedPlayer", {
                    IsLocal: kk.isLocal,
                    Left: !0 === kk.left
                  }),
                  style: {
                    "--teamColour": null !== (mk = kk.colour) && void 0 !== mk ? mk : void 0
                  },
                  children: [(0, ek.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: Gk && (0, ek.jsx)(dk.c, {
                      cosmetics: Gk
                    })
                  }), (0, ek.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: kk.name
                  }), (0, ek.jsx)(Qk.i, {
                    row: kk
                  }), (0, ek.jsx)(Qk.b, {
                    row: kk
                  }), (0, ek.jsx)(Qk.d, {
                    row: kk
                  })]
                }, kk.index)
              }))]
            })
          }), (0, ek.jsx)("tbody", {
            children: Uk.map((kk => {
              const mk = gk.has(kk.key);
              return (0, ek.jsxs)(hk.Fragment, {
                children: [(0, ek.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, ek.jsx)("th", {
                    colSpan: pk.length + 1,
                    children: (0, ek.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !mk,
                      onClick: () => {
                        const Gk = new Set(gk);
                        mk ? Gk.delete(kk.key) : Gk.add(kk.key), lk(Gk)
                      },
                      children: [(0, ek.jsx)(Jk.c, {
                        name: "angle-down",
                        className: xk()("PostMatchAdvancedChevron", {
                          Folded: mk
                        })
                      }), (0, ek.jsx)(Zk.d, {
                        text: kk.label
                      })]
                    })
                  })
                }), !mk && kk.columns.map((kk => (0, ek.jsxs)("tr", {
                  children: [(0, ek.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, ek.jsx)(Mk.e, {
                      column: kk
                    })
                  }), pk.map((mk => {
                    var Gk;
                    return (0, ek.jsx)("td", {
                      className: xk()({
                        IsLocal: mk.isLocal,
                        Left: !0 === mk.left
                      }),
                      children: (null !== (Gk = mk.stats[kk.key]) && void 0 !== Gk ? Gk : 0).toLocaleString()
                    }, mk.index)
                  }))]
                }, kk.key)))]
              }, kk.key)
            }))
          })]
        })
      })
    }
    const Uk = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function gk(kk) {
      let {
        Ej: mk,
        view: Gk,
        advancedOpen: hk,
        lobbyOutfits: ck = !0
      } = kk;
      return (0, ek.jsxs)("div", {
        className: "PostMatchBody",
        children: [hk && (0, ek.jsx)(Xk, {
          view: Gk,
          lobbyOutfits: ck
        }), !hk && mk.columns.length > 0 && (0, ek.jsx)(Qk.f, {
          view: Gk,
          lobbyOutfits: ck
        })]
      })
    }
  },
  10139: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => xk,
      e: () => jk,
      i: () => Uk,
      k: () => Mk,
      n: () => Hk,
      p: () => dk,
      q: () => Zk,
      t: () => nk,
      u: () => gk,
      w: () => Xk
    });
    var Qk = Gk(450),
      hk = Gk(7179);
    const ck = 4;

    function xk(kk) {
      return Math.min(kk.winners.length, ck)
    }

    function Hk(kk, mk) {
      var Gk;
      let hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ck = new Set(kk.winnerIndices),
        xk = new Set(kk.svpIndices),
        Hk = kk.players.map(((Gk, Hk) => {
          var Jk;
          return {
            ...Gk,
            index: Hk,
            isLocal: null !== mk && Gk.id === mk,
            isViewer: null !== hk && hk !== mk && Gk.id === hk,
            won: ck.has(Hk),
            isMvp: kk.mvpIndex === Hk,
            isSvp: xk.has(Hk),
            colour: kk.teams && null !== Gk.team && null !== (Jk = (0, Qk.fb)(Gk.team)) && void 0 !== Jk ? Jk : null
          }
        })),
        dk = null !== (Gk = Hk.find((kk => kk.isLocal))) && void 0 !== Gk ? Gk : null,
        Zk = kk.teams ? function(kk) {
          const mk = new Map;
          for (const Qk of kk) {
            var Gk;
            const kk = null !== (Gk = Qk.team) && void 0 !== Gk ? Gk : "";
            let hk = mk.get(kk);
            void 0 === hk && (hk = {
              team: kk,
              colour: Qk.colour,
              won: !1,
              rows: []
            }, mk.set(kk, hk)), hk.won ||= Qk.won, hk.rows.push(Qk)
          }
          return [...mk.values()]
        }(Hk) : [{
          team: "",
          colour: null,
          won: !1,
          rows: Hk
        }];
      return {
        Ej: kk,
        result: Jk(kk, dk),
        rows: Hk,
        local: dk,
        groups: Zk,
        winners: Hk.filter((kk => kk.won && !0 !== kk.left)),
        winningGroup: kk.teams ? Zk.find((kk => kk.won)) : void 0,
        advanced: ek(kk, Hk)
      }
    }

    function Jk(kk, mk) {
      switch (kk.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === mk ? "over" : mk.won ? "victory" : "defeat"
      }
    }

    function dk(kk) {
      return kk.players.some((kk => null !== kk.place))
    }

    function Zk(kk) {
      var mk;
      return !0 === kk.left ? kk.index + 1 : null !== (mk = kk.place) && void 0 !== mk ? mk : kk.index + 1
    }
    const jk = {
      ids: [],
      byId: {},
      localId: null
    };

    function Mk(kk, mk) {
      var Gk, Qk;
      const ck = null === (Gk = mk[kk.id]) || void 0 === Gk ? void 0 : Gk.cosmetics;
      return ck ? Object.entries((0, hk.p)(ck)) : null !== (Qk = kk.cosmetics) && void 0 !== Qk ? Qk : []
    }

    function nk(kk, mk) {
      var Gk;
      const Qk = null === (Gk = mk[kk.id]) || void 0 === Gk ? void 0 : Gk.cosmetics;
      return Qk || (void 0 !== kk.cosmetics ? Object.fromEntries(kk.cosmetics) : void 0)
    }

    function ek(kk, mk) {
      return kk.advanced.map((kk => ({
        ...kk,
        columns: kk.columns.filter((kk => mk.some((mk => {
          var Gk;
          return 0 !== (null !== (Gk = mk.stats[kk.key]) && void 0 !== Gk ? Gk : 0)
        }))))
      }))).filter((kk => kk.columns.length > 0))
    }

    function Xk(kk) {
      var mk;
      const Gk = null === (mk = kk.winningGroup) || void 0 === mk ? void 0 : mk.rows;
      return kk.groups.every((kk => 1 === kk.rows.length)) && 1 === (null === Gk || void 0 === Gk ? void 0 : Gk.length) && !0 !== Gk[0].left ? Gk[0] : void 0
    }
    const Uk = 3e3;

    function gk(kk) {
      return "coop" !== kk.outcome
    }
  },
  10156: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(7822);
    const hk = 3,
      ck = Jk((0, Qk.d)("#35436e"));

    function xk(kk) {
      const mk = (0, Qk.d)(kk);
      if (Hk(mk)) return kk;
      for (let Gk = 5; Gk < 100; Gk += 5) {
        const kk = (0, Qk.d)((0, Qk.h)(mk.map((kk => kk + (255 - kk) * Gk / 100))));
        if (Hk(kk)) return (0, Qk.h)(kk)
      }
      return "#ffffff"
    }

    function Hk(kk) {
      return mk = Jk(kk), Gk = ck, (Math.max(mk, Gk) + .05) / (Math.min(mk, Gk) + .05) >= hk;
      var mk, Gk
    }

    function Jk(kk) {
      const [mk, Gk, Qk] = kk.map((kk => {
        const mk = kk / 255;
        return mk <= .03928 ? mk / 12.92 : ((mk + .055) / 1.055) ** 2.4
      }));
      return .2126 * mk + .7152 * Gk + .0722 * Qk
    }
  },
  10185: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      i: () => ck
    });
    var Qk = Gk(10170);
    let hk = {
      open: async () => {
        throw new Error(Qk.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ck(kk) {
      hk = kk
    }

    function xk() {
      return hk
    }
  },
  10170: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => dk,
      k: () => Zk,
      n: () => Jk
    });
    var Qk = Gk(27);
    const hk = 1500,
      ck = 1e3,
      xk = {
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
      Hk = new Set(Object.values(xk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Jk(kk) {
      return kk instanceof Error && Hk.has(kk.message) ? kk.message : void 0
    }

    function dk(kk) {
      Qk.l.Ij("hideBottomMessage", kk.text)
    }

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
      Qk.l.Ij("showBottomMessage", {
        message: kk.text,
        timeoutLength: Gk,
        type: kk.type
      })
    }
  },
  7822: (kk, mk, Gk) => {
    function Qk(kk) {
      return `#${[0,1,2].map((mk=>Math.round(Math.min(255,Math.max(0,kk[mk]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function hk(kk) {
      return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
    }
    Gk.d(mk, {
      d: () => hk,
      h: () => Qk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);