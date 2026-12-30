export const id = 133;
export const ids = [133];
export const modules = {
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
  10967: (DD, ED, aD) => {
    aD.d(ED, {
      h: () => uD,
      e: () => yD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(7929),
      TD = aD(7934),
      vD = aD(1522),
      nD = aD(2012),
      sD = aD(7739),
      ID = aD(1435);

    function uD(DD) {
      let {
        title: ED,
        owner: aD,
        goBack: cD,
        children: uD
      } = DD;
      const {
        t: yD
      } = (0, vD.H)();
      return (0, sD.b)(cD), (0, ID.jsxs)("div", {
        className: mD()("MatchListPage", (0, kD.p)()),
        children: [(0, ID.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, ID.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${TD})`
            }
          })
        }), (0, ID.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, ID.jsx)(nD.d, {
            padBack: !0,
            onClick: cD,
            children: yD("general:back")
          })
        }), (0, ID.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, ID.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [ED, null !== aD && (0, ID.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: aD
            })]
          }), uD]
        })]
      })
    }

    function yD(DD) {
      let {
        children: ED
      } = DD;
      return (0, ID.jsx)("div", {
        className: "MatchListPageMessage",
        children: ED
      })
    }
  },
  10987: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => SD,
      c: () => FD,
      f: () => CD
    });
    aD(10867);
    var cD = aD(70),
      mD = aD(10964),
      kD = aD(1522),
      TD = aD(1870),
      vD = aD(2040),
      nD = aD(2012),
      sD = aD(1911),
      ID = aD(10946),
      uD = aD(10943),
      yD = aD(1435);

    function SD(DD) {
      let {
        clips: ED,
        saver: aD,
        goTo: TD,
        openFullList: nD
      } = DD;
      const {
        t: sD
      } = (0, kD.H)(), [ID, uD] = (0, cD.useState)(!1), SD = CD(ED);
      if (0 === SD.length) return null;
      const jD = SD.length > mD.g && !ID;
      return (0, yD.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, yD.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: sD("matchHistory:savedMatches")
        }), (0, yD.jsx)(FD, {
          clips: jD ? SD.slice(0, mD.g) : SD,
          saver: aD,
          goTo: TD
        }), jD && (0, yD.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === nD ? uD(!0) : nD()
          },
          ...(0, vD.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: sD("matchHistory:seeMore")
        })]
      })
    }

    function CD(DD) {
      const {
        removed: ED
      } = (0, ID.o)();
      return DD.filter((DD => !ED.has(DD.key)))
    }

    function FD(DD) {
      let {
        clips: ED,
        saver: aD,
        goTo: mD
      } = DD;
      const {
        t: SD,
        selectedLanguage: CD
      } = (0, kD.H)(), [FD, jD] = (0, cD.useState)(new Set), [VD] = (0, cD.useState)(Date.now), eD = (0, kD.p)(CD.code, "homePage:profileTimeAgo");
      return (0, yD.jsx)("div", {
        className: "MatchHistoryRows",
        children: ED.map((DD => {
          const ED = (0, uD.u)(DD.game);
          return (0, yD.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, yD.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                mD((0, uD.G)(DD.key, DD.game))
              },
              ...(0, vD.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: DD.game
              }),
              children: [(0, yD.jsx)(sD.e, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, yD.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, yD.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === ED ? DD.game : SD(ED)
                }), (0, yD.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: SD("homePage:profileTimeAgo", {
                    time: (0, uD.H)(eD, DD.at, VD)
                  })
                })]
              }), (0, yD.jsx)("span", {
                className: "VisuallyHidden",
                children: SD("matchHistory:watch")
              })]
            }), null !== aD && (0, yD.jsx)(nD.R, {
              className: "SavedMatchRowRemove",
              ariaLabel: SD("matchHistory:removeSaved"),
              title: SD("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: FD.has(DD.clipId),
              onClick: () => {
                !async function(DD, ED) {
                  const {
                    clipId: aD
                  } = ED;
                  if (!0 !== await TD.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  jD((DD => new Set([...DD, aD])));
                  const cD = await DD.remove(aD);
                  jD((DD => {
                    const ED = new Set(DD);
                    return ED.delete(aD), ED
                  })), cD ? (0, ID.g)(ED.key) : TD.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(aD, DD)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: DD.game
              },
              children: (0, yD.jsx)(sD.e, {
                name: "trash-can"
              })
            })]
          }, DD.clipId)
        }))
      })
    }
  },
  10981: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => MD
    });
    aD(10867);
    var cD = aD(70),
      mD = aD(2092),
      kD = aD(10946),
      TD = aD(2772),
      vD = aD(1407),
      nD = aD(1522),
      sD = aD(1911),
      ID = aD(2025),
      uD = aD(2079),
      yD = aD(2012),
      SD = aD(7986),
      CD = aD(1454),
      FD = aD(3852),
      jD = aD(10967),
      VD = aD(7984),
      eD = aD(10974),
      bD = aD(10943),
      WD = aD(10987),
      wD = aD(1435);

    function MD() {
      var DD;
      const {
        t: ED
      } = (0, nD.H)(), aD = (0, uD.useNavigatePreserveSearch)(), MD = (0, mD.o)(), {
        urlId: AD = ""
      } = (0, mD.z)(), {
        userContext: PD,
        isUserContextUpdating: ND
      } = (0, CD.d)(), [GD, tD] = (0, cD.useState)({
        status: "loading"
      }), [KD, HD] = (0, cD.useState)(0), QD = (0, kD.o)().version, rD = (0, cD.useRef)(null);
      (0, cD.useEffect)((() => {
        TD.gameBridge.send("leaveGame", {
          reloadPath: null
        }), vD.f.close({
          gameState: "landingPage"
        })
      }), [MD.key]), (0, cD.useEffect)((() => {
        if (ND) return void(rD.current = null);
        let DD = !1;
        const ED = rD.current,
          aD = null !== ED && ED.urlId === AD && ED.userContext === PD && ED.attempt === KD;
        return rD.current = {
          urlId: AD,
          userContext: PD,
          attempt: KD
        }, tD((DD => aD && "loaded" === DD.status ? DD : {
          status: "loading"
        })), QD > 0 && FD.b.invalidate({
          urlId: AD
        }), FD.b.get(PD, {
          urlId: AD
        }).then((ED => {
          DD || tD({
            status: "loaded",
            profile: ED
          })
        }), (ED => {
          console.warn("Failed to load the profile of a Saved matches page", ED), DD || tD((DD => aD && "loaded" === DD.status ? DD : {
            status: "failed"
          }))
        })), () => {
          DD = !0
        }
      }), [AD, PD, ND, KD, QD]);
      const qD = "loaded" !== GD.status || ND ? null : GD.profile,
        BD = null !== (DD = null === qD || void 0 === qD ? void 0 : qD.player.name) && void 0 !== DD ? DD : null,
        JD = null !== BD && PD.getPlayerName().toLowerCase() === BD.toLowerCase(),
        {
          clips: RD,
          saver: XD,
          sample: oD
        } = (0, eD.f)(JD, null === qD ? null : (0, bD.N)(qD)),
        LD = (0, WD.f)(null !== RD && void 0 !== RD ? RD : []),
        xD = (0, VD.g)(MD.pathname),
        iD = (0, SD.h)(xD);
      return (0, wD.jsxs)(jD.h, {
        title: ED("matchHistory:savedMatches"),
        owner: null === BD || JD ? null : BD,
        goBack: iD,
        children: ["failed" === GD.status && (0, wD.jsxs)(jD.e, {
          children: [(0, wD.jsx)(sD.e, {
            name: "face-dizzy"
          }), (0, wD.jsx)("div", {
            children: ED("matchHistory:loadFailed")
          }), (0, wD.jsx)(yD.h, {
            onClick: () => {
              HD(KD + 1)
            },
            children: ED("general:tryAgain")
          })]
        }), "failed" !== GD.status && null === qD && (0, wD.jsx)(jD.e, {
          children: (0, wD.jsx)(ID.c, {})
        }), null !== qD && !oD && !0 === qD.savedMatchesHidden && (0, wD.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ED("matchHistory:hidden", {
            name: qD.player.name
          })
        }), null !== qD && (oD ? null !== RD : !0 !== qD.savedMatchesHidden) && 0 === LD.length && (0, wD.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ED("matchHistory:savedEmpty")
        }), LD.length > 0 && (0, wD.jsx)(WD.c, {
          clips: LD,
          saver: XD,
          goTo: aD
        }, `${AD}:${String(JD)}:${String(oD)}`)]
      })
    }
  },
  10901: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD,
      c: () => CD,
      g: () => SD,
      i: () => uD,
      m: () => yD
    });
    var cD = aD(10905),
      mD = aD(412),
      kD = aD(2062),
      TD = aD(117),
      vD = aD(1456),
      nD = aD(10903);
    const sD = "~potg",
      ID = "~start";

    function uD(DD, ED) {
      const {
        from: aD,
        followEntityId: mD
      } = ED, kD = null !== mD && cD.d.test(mD) ? `~${mD}` : "";
      return "start" === aD ? "" === kD ? DD : `${DD}${ID}${kD}` : `${DD}${sD}${kD}`
    }

    function yD() {
      const DD = TD.currentUrl.getSearchParam(TD.MATCH_REPLAY_PARAM);
      return null === DD ? null : (TD.currentUrl.removeSearchParam(TD.MATCH_REPLAY_PARAM), function(DD) {
        const ED = DD.includes(ID),
          aD = ED ? ID : sD,
          mD = DD.indexOf(aD),
          kD = mD < 0 ? DD : DD.slice(0, mD);
        if (!(0, cD.o)(kD)) return null;
        if (mD < 0) return {
          key: kD,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const TD = DD.slice(mD + aD.length);
        return "" === TD || TD.startsWith("~") ? {
          key: kD,
          start: {
            from: ED ? "start" : "playOfTheGame",
            followEntityId: cD.d.test(TD.slice(1)) ? TD.slice(1) : null
          }
        } : null
      }(DD))
    }

    function SD() {
      return TD.currentUrl.getSearchParam(TD.MATCH_REPLAY_PARAM)
    }

    function CD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SD();
      if (null === ED) return DD;
      const aD = new URL(DD, window.location.origin);
      return aD.searchParams.set(TD.MATCH_REPLAY_PARAM, ED), aD.pathname + aD.search + aD.hash
    }
    async function FD(DD) {
      (0, nD.i)(nD.b.matchDownloading);
      try {
        return {
          bytes: await kD.b.getMatchReplay(await vD.userContextManager.getCurrentUserContext(), DD),
          source: {
            fileName: DD.slice(DD.lastIndexOf("/") + 1),
            matchKey: DD
          }
        }
      } catch (ED) {
        const DD = ED instanceof mD.e && 435 === ED.httpCode && (0, cD.k)(ED.responseBody) ? nD.b.matchNotKept : nD.b.matchDownloadFailed;
        throw new Error(DD.text, {
          cause: ED
        })
      } finally {
        (0, nD.f)(nD.b.matchDownloading)
      }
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
  },
  10905: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      g: () => TD,
      k: () => mD,
      o: () => yD
    });
    const cD = {
      reason: "matchNotKept"
    };

    function mD(DD) {
      return "object" === typeof DD && null !== DD && DD.reason === cD.reason
    }
    const kD = "replays/m/",
      TD = 7776e6,
      vD = "A-Za-z0-9_",
      nD = new RegExp(`^${kD.replace(/\//g,"\\/")}\\d{8}\\/[${vD}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function sD(DD) {
      return "string" === typeof DD && nD.test(DD)
    }
    const ID = /^[0-9A-Za-z_-]{1,24}$/;
    const uD = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${nD.source})|(${uD.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function yD(DD) {
      return sD(DD) || function(DD) {
        return "string" === typeof DD && uD.test(DD)
      }(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);