export const id = 130;
export const ids = [130];
export const modules = {
  10621: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => uZ,
      e: () => qZ,
      h: () => oZ,
      i: () => vZ,
      j: () => zZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1509),
      pZ = QZ(2696),
      yZ = QZ(1829),
      rZ = QZ(4500),
      NZ = QZ(2593),
      gZ = QZ(10630),
      IZ = QZ(10635),
      CZ = QZ(10638),
      KZ = QZ(1395);

    function vZ(ZZ) {
      var fZ;
      let {
        report: QZ,
        group: aZ
      } = ZZ;
      const sZ = null === (fZ = QZ.teamLabels) || void 0 === fZ ? void 0 : fZ[aZ.team];
      return (0, KZ.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === aZ.colour ? void 0 : (0, CZ.b)(aZ.colour)
        },
        children: [void 0 !== sZ && (0, KZ.jsx)(NZ.c, {
          text: sZ
        }), void 0 === sZ && aZ.team]
      })
    }

    function uZ(ZZ) {
      let {
        row: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)();
      return fZ.isMvp || fZ.isSvp ? (0, KZ.jsx)("span", {
        className: sZ()("PostMatchTag", fZ.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: QZ(fZ.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function qZ(ZZ) {
      let {
        row: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)();
      return !0 !== fZ.left ? null : (0, KZ.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: QZ("postMatch:left")
      })
    }

    function zZ(ZZ) {
      let {
        row: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)();
      return fZ.isViewer ? (0, KZ.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: QZ("postMatch:you")
      }) : null
    }
    const hZ = 6;

    function oZ(ZZ) {
      let {
        view: fZ,
        lobbyOutfits: QZ
      } = ZZ;
      const aZ = fZ.groups.flatMap((ZZ => {
        if (fZ.report.teams || ZZ.rows.length <= hZ) return [{
          key: ZZ.team,
          group: ZZ
        }];
        const QZ = Math.ceil(ZZ.rows.length / 2);
        return [{
          key: `${ZZ.team}-1`,
          group: {
            ...ZZ,
            rows: ZZ.rows.slice(0, QZ)
          }
        }, {
          key: `${ZZ.team}-2`,
          group: {
            ...ZZ,
            rows: ZZ.rows.slice(QZ)
          }
        }]
      }));
      return (0, KZ.jsx)("div", {
        className: sZ()("PostMatchScoreboard", {
          SingleTable: 1 === aZ.length
        }),
        children: aZ.map((ZZ => (0, KZ.jsx)(nZ, {
          view: fZ,
          group: ZZ.group,
          lobbyOutfits: QZ
        }, ZZ.key)))
      })
    }

    function nZ(ZZ) {
      var fZ;
      let {
        view: QZ,
        group: aZ,
        lobbyOutfits: NZ
      } = ZZ;
      const {
        t: CZ
      } = (0, GZ.J)(), hZ = (0, pZ.d)("players", gZ.b), oZ = NZ ? hZ : gZ.b, {
        columns: nZ
      } = QZ.report, JZ = !QZ.report.teams;
      return (0, KZ.jsxs)("table", {
        className: sZ()("PostMatchTable", {
          Won: aZ.won
        }),
        style: {
          "--teamColour": null !== (fZ = aZ.colour) && void 0 !== fZ ? fZ : void 0
        },
        children: [(0, KZ.jsx)("thead", {
          children: (0, KZ.jsxs)("tr", {
            children: [(0, KZ.jsxs)("th", {
              className: "PostMatchTableName",
              children: [JZ && CZ("postMatch:player"), !JZ && (0, KZ.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, KZ.jsx)(vZ, {
                  report: QZ.report,
                  group: aZ
                }), aZ.won && (0, KZ.jsx)(yZ.d, {
                  name: "trophy"
                })]
              })]
            }), nZ.map((ZZ => (0, KZ.jsx)("th", {
              children: (0, KZ.jsx)(IZ.b, {
                column: ZZ
              })
            }, ZZ.key)))]
          })
        }), (0, KZ.jsx)("tbody", {
          children: aZ.rows.map((ZZ => {
            const fZ = (0, gZ.n)(ZZ, oZ.byId);
            return (0, KZ.jsxs)("tr", {
              className: sZ()({
                IsLocal: ZZ.isLocal,
                Won: ZZ.won,
                Left: !0 === ZZ.left
              }),
              children: [(0, KZ.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, KZ.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [JZ && (0, KZ.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, gZ.l)(ZZ)
                  }), (0, KZ.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: fZ && (0, KZ.jsx)(rZ.d, {
                      cosmetics: fZ
                    })
                  }), (0, KZ.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: ZZ.name
                  }), (0, KZ.jsx)(zZ, {
                    row: ZZ
                  }), (0, KZ.jsx)(uZ, {
                    row: ZZ
                  }), (0, KZ.jsx)(qZ, {
                    row: ZZ
                  })]
                })
              }), nZ.map((fZ => {
                var QZ;
                return (0, KZ.jsx)("td", {
                  children: null !== (QZ = ZZ.stats[fZ.key]) && void 0 !== QZ ? QZ : 0
                }, fZ.key)
              }))]
            }, ZZ.index)
          }))
        })]
      })
    }
  },
  10635: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ
    });
    var aZ = QZ(1829),
      sZ = QZ(2820),
      GZ = QZ(2593),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        column: fZ
      } = ZZ;
      const QZ = fZ.icon;
      return void 0 === QZ ? null : "item" in QZ ? (0, pZ.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, pZ.jsx)(sZ.d, {
          itemName: QZ.item,
          amount: 0
        })
      }) : (0, pZ.jsx)(aZ.d, {
        className: "PostMatchStatIcon",
        name: QZ.icon
      })
    }

    function rZ(ZZ) {
      let {
        column: fZ
      } = ZZ;
      return (0, pZ.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, pZ.jsx)(yZ, {
          column: fZ
        }), (0, pZ.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, pZ.jsx)(GZ.c, {
            text: fZ.label
          })
        })]
      })
    }
  },
  10618: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => qZ,
      f: () => zZ
    });
    var aZ = QZ(10621),
      sZ = QZ(74),
      GZ = QZ(1360),
      pZ = QZ.n(GZ),
      yZ = QZ(2696),
      rZ = QZ(1829),
      NZ = QZ(4500),
      gZ = QZ(2593),
      IZ = QZ(10630),
      CZ = QZ(10635),
      KZ = QZ(2269),
      vZ = QZ(1395);

    function uZ(ZZ) {
      let {
        view: fZ,
        lobbyOutfits: QZ
      } = ZZ;
      const GZ = (0, yZ.d)("players", IZ.b),
        uZ = QZ ? GZ : IZ.b,
        qZ = fZ.advanced,
        [zZ, hZ] = (0, sZ.useState)((() => new Set)),
        oZ = fZ.groups.flatMap((ZZ => ZZ.rows)),
        nZ = (0, sZ.useRef)(null),
        {
          after: JZ
        } = (0, KZ.k)(nZ, "x");
      return (0, vZ.jsx)("div", {
        ref: nZ,
        className: pZ()("PostMatchAdvanced", {
          MoreRight: JZ
        }),
        children: (0, vZ.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, vZ.jsx)("thead", {
            children: (0, vZ.jsxs)("tr", {
              children: [(0, vZ.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), oZ.map((ZZ => {
                var fZ;
                const QZ = (0, IZ.n)(ZZ, uZ.byId);
                return (0, vZ.jsxs)("th", {
                  className: pZ()("PostMatchAdvancedPlayer", {
                    IsLocal: ZZ.isLocal,
                    Left: !0 === ZZ.left
                  }),
                  style: {
                    "--teamColour": null !== (fZ = ZZ.colour) && void 0 !== fZ ? fZ : void 0
                  },
                  children: [(0, vZ.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: QZ && (0, vZ.jsx)(NZ.d, {
                      cosmetics: QZ
                    })
                  }), (0, vZ.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: ZZ.name
                  }), (0, vZ.jsx)(aZ.j, {
                    row: ZZ
                  }), (0, vZ.jsx)(aZ.b, {
                    row: ZZ
                  }), (0, vZ.jsx)(aZ.e, {
                    row: ZZ
                  })]
                }, ZZ.index)
              }))]
            })
          }), (0, vZ.jsx)("tbody", {
            children: qZ.map((ZZ => {
              const fZ = zZ.has(ZZ.key);
              return (0, vZ.jsxs)(sZ.Fragment, {
                children: [(0, vZ.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, vZ.jsx)("th", {
                    colSpan: oZ.length + 1,
                    children: (0, vZ.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !fZ,
                      onClick: () => {
                        const QZ = new Set(zZ);
                        fZ ? QZ.delete(ZZ.key) : QZ.add(ZZ.key), hZ(QZ)
                      },
                      children: [(0, vZ.jsx)(rZ.d, {
                        name: "angle-down",
                        className: pZ()("PostMatchAdvancedChevron", {
                          Folded: fZ
                        })
                      }), (0, vZ.jsx)(gZ.c, {
                        text: ZZ.label
                      })]
                    })
                  })
                }), !fZ && ZZ.columns.map((ZZ => (0, vZ.jsxs)("tr", {
                  children: [(0, vZ.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, vZ.jsx)(CZ.b, {
                      column: ZZ
                    })
                  }), oZ.map((fZ => {
                    var QZ;
                    return (0, vZ.jsx)("td", {
                      className: pZ()({
                        IsLocal: fZ.isLocal,
                        Left: !0 === fZ.left
                      }),
                      children: (null !== (QZ = fZ.stats[ZZ.key]) && void 0 !== QZ ? QZ : 0).toLocaleString()
                    }, fZ.index)
                  }))]
                }, ZZ.key)))]
              }, ZZ.key)
            }))
          })]
        })
      })
    }
    const qZ = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function zZ(ZZ) {
      let {
        report: fZ,
        view: QZ,
        advancedOpen: sZ,
        lobbyOutfits: GZ = !0
      } = ZZ;
      return (0, vZ.jsxs)("div", {
        className: "PostMatchBody",
        children: [sZ && (0, vZ.jsx)(uZ, {
          view: QZ,
          lobbyOutfits: GZ
        }), !sZ && fZ.columns.length > 0 && (0, vZ.jsx)(aZ.h, {
          view: QZ,
          lobbyOutfits: GZ
        })]
      })
    }
  },
  10630: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      d: () => qZ,
      f: () => CZ,
      g: () => yZ,
      h: () => NZ,
      l: () => gZ,
      n: () => KZ,
      o: () => zZ,
      q: () => uZ,
      s: () => pZ
    });
    var aZ = QZ(167),
      sZ = QZ(7618);
    const GZ = 4;

    function pZ(ZZ) {
      return Math.min(ZZ.winners.length, GZ)
    }

    function yZ(ZZ, fZ) {
      var QZ;
      let sZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const GZ = new Set(ZZ.winnerIndices),
        pZ = new Set(ZZ.svpIndices),
        yZ = ZZ.players.map(((QZ, yZ) => {
          var rZ;
          return {
            ...QZ,
            index: yZ,
            isLocal: null !== fZ && QZ.id === fZ,
            isViewer: null !== sZ && sZ !== fZ && QZ.id === sZ,
            won: GZ.has(yZ),
            isMvp: ZZ.mvpIndex === yZ,
            isSvp: pZ.has(yZ),
            colour: ZZ.teams && null !== QZ.team && null !== (rZ = (0, aZ.mb)(QZ.team)) && void 0 !== rZ ? rZ : null
          }
        })),
        NZ = null !== (QZ = yZ.find((ZZ => ZZ.isLocal))) && void 0 !== QZ ? QZ : null,
        gZ = ZZ.teams ? function(ZZ) {
          const fZ = new Map;
          for (const aZ of ZZ) {
            var QZ;
            const ZZ = null !== (QZ = aZ.team) && void 0 !== QZ ? QZ : "";
            let sZ = fZ.get(ZZ);
            void 0 === sZ && (sZ = {
              team: ZZ,
              colour: aZ.colour,
              won: !1,
              rows: []
            }, fZ.set(ZZ, sZ)), sZ.won ||= aZ.won, sZ.rows.push(aZ)
          }
          return [...fZ.values()]
        }(yZ) : [{
          team: "",
          colour: null,
          won: !1,
          rows: yZ
        }];
      return {
        report: ZZ,
        result: rZ(ZZ, NZ),
        rows: yZ,
        local: NZ,
        groups: gZ,
        winners: yZ.filter((ZZ => ZZ.won && !0 !== ZZ.left)),
        winningGroup: ZZ.teams ? gZ.find((ZZ => ZZ.won)) : void 0,
        advanced: vZ(ZZ, yZ)
      }
    }

    function rZ(ZZ, fZ) {
      switch (ZZ.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === fZ ? "over" : fZ.won ? "victory" : "defeat"
      }
    }

    function NZ(ZZ) {
      return ZZ.players.some((ZZ => null !== ZZ.place))
    }

    function gZ(ZZ) {
      var fZ;
      return !0 === ZZ.left ? ZZ.index + 1 : null !== (fZ = ZZ.place) && void 0 !== fZ ? fZ : ZZ.index + 1
    }
    const IZ = {
      ids: [],
      byId: {},
      localId: null
    };

    function CZ(ZZ, fZ) {
      var QZ, aZ;
      const GZ = null === (QZ = fZ[ZZ.id]) || void 0 === QZ ? void 0 : QZ.cosmetics;
      return GZ ? Object.entries((0, sZ.m)(GZ)) : null !== (aZ = ZZ.cosmetics) && void 0 !== aZ ? aZ : []
    }

    function KZ(ZZ, fZ) {
      var QZ;
      const aZ = null === (QZ = fZ[ZZ.id]) || void 0 === QZ ? void 0 : QZ.cosmetics;
      return aZ || (void 0 !== ZZ.cosmetics ? Object.fromEntries(ZZ.cosmetics) : void 0)
    }

    function vZ(ZZ, fZ) {
      return ZZ.advanced.map((ZZ => ({
        ...ZZ,
        columns: ZZ.columns.filter((ZZ => fZ.some((fZ => {
          var QZ;
          return 0 !== (null !== (QZ = fZ.stats[ZZ.key]) && void 0 !== QZ ? QZ : 0)
        }))))
      }))).filter((ZZ => ZZ.columns.length > 0))
    }

    function uZ(ZZ) {
      var fZ;
      const QZ = null === (fZ = ZZ.winningGroup) || void 0 === fZ ? void 0 : fZ.rows;
      return ZZ.groups.every((ZZ => 1 === ZZ.rows.length)) && 1 === (null === QZ || void 0 === QZ ? void 0 : QZ.length) && !0 !== QZ[0].left ? QZ[0] : void 0
    }
    const qZ = 3e3;

    function zZ(ZZ) {
      return "coop" !== ZZ.outcome
    }
  },
  10638: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      e: () => NZ
    });
    var aZ = QZ(8405);
    const sZ = "#35436e",
      GZ = 3,
      pZ = "#35436e",
      yZ = 4.5;

    function rZ(ZZ) {
      return gZ(ZZ, sZ, GZ)
    }

    function NZ(ZZ) {
      return gZ(ZZ, pZ, yZ)
    }

    function gZ(ZZ, fZ, QZ) {
      const sZ = IZ((0, aZ.b)(fZ)),
        GZ = ZZ => {
          return fZ = IZ(ZZ), aZ = sZ, (Math.max(fZ, aZ) + .05) / (Math.min(fZ, aZ) + .05) >= QZ;
          var fZ, aZ
        },
        pZ = (0, aZ.b)(ZZ);
      if (GZ(pZ)) return ZZ;
      for (let yZ = 5; yZ < 100; yZ += 5) {
        const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
        if (GZ(ZZ)) return (0, aZ.d)(ZZ)
      }
      return "#ffffff"
    }

    function IZ(ZZ) {
      const [fZ, QZ, aZ] = ZZ.map((ZZ => {
        const fZ = ZZ / 255;
        return fZ <= .03928 ? fZ / 12.92 : ((fZ + .055) / 1.055) ** 2.4
      }));
      return .2126 * fZ + .7152 * QZ + .0722 * aZ
    }
  },
  10671: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      d: () => GZ
    });
    var aZ = QZ(10648);
    let sZ = {
      open: async () => {
        throw new Error(aZ.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function GZ(ZZ) {
      sZ = ZZ
    }

    function pZ() {
      return sZ
    }
  },
  10648: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      i: () => NZ,
      l: () => gZ,
      n: () => rZ
    });
    var aZ = QZ(23);
    const sZ = 1500,
      GZ = 1e3,
      pZ = {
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
      yZ = new Set(Object.values(pZ).filter((ZZ => "Error" === ZZ.type)).map((ZZ => ZZ.text)));

    function rZ(ZZ) {
      return ZZ instanceof Error && yZ.has(ZZ.message) ? ZZ.message : void 0
    }

    function NZ(ZZ) {
      aZ.l.jI("hideBottomMessage", ZZ.text)
    }

    function gZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
      aZ.l.jI("showBottomMessage", {
        message: ZZ.text,
        timeoutLength: QZ,
        type: ZZ.type
      })
    }
  },
  8405: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function sZ(ZZ) {
      return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
    }
    QZ.d(fZ, {
      b: () => sZ,
      d: () => aZ
    })
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);