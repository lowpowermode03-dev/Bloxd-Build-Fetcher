export const id = 266;
export const ids = [266];
export const modules = {
  42307: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      c: () => Xi,
      e: () => vi,
      g: () => li,
      h: () => Si,
      i: () => Zi,
      m: () => mi,
      q: () => Di
    });
    var ei = Ui(7205);
    let Ri = !1;
    const Wi = new Set;

    function mi(ii) {
      if (ii !== Ri) {
        Ri = ii;
        for (const ii of Wi) ii()
      }
    }

    function li(ii) {
      return Wi.add(ii), () => {
        Wi.delete(ii)
      }
    }

    function Gi() {
      return Ri
    }
    const Ii = new Set;

    function vi() {
      for (const ii of Ii) ii()
    }

    function Si(ii) {
      return Ii.add(ii), () => {
        Ii.delete(ii)
      }
    }
    let Pi = null;

    function Di(ii) {
      Pi = ii
    }

    function Zi() {
      null !== Pi ? Pi() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Xi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Ri || (0, ei.h)(ii)
    }
  },
  42258: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      f: () => Wi
    });
    let ei = [];

    function Ri(ii) {
      ei.push(ii)
    }

    function Wi() {
      for (let ui = 0; ui < ei.length; ui++) try {
        ei[ui]()
      } catch (ii) {
        console.error("Error in a game reset callback:", ii)
      }
      ei = []
    }
  },
  42471: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => di,
      d: () => Yi,
      f: () => Qi,
      h: () => zi
    });
    var ei = Ui(42476),
      Ri = Ui(42478);
    const Wi = "Plugin|SeasonPass|RewardsCredited",
      mi = 40;
    const li = "Plugin|CreatorPurchases";
    var Gi = Ui(13822),
      Ii = Ui(42484),
      vi = Ui(4733),
      Si = Ui(2616),
      Pi = Ui(1771),
      Di = Ui(42258),
      Zi = Ui(31);
    let Xi = null;

    function Qi(ii) {
      Xi = ii
    }

    function zi() {
      const ii = Xi;
      return Xi = null, ii
    }

    function Yi(ii) {
      return "refetchCode" === ii || ii === ei.e || ii === ei.d || "devDownloadJson" === ii || ii.startsWith("Plugin")
    }

    function di(ii, ui) {
      if ("refetchCode" !== ii)
        if (ii !== ei.e)
          if (ii !== ei.d)
            if ("Plugin|WorldBuilder|WorldLinked" !== ii)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== ii)
                if (ii !== Ri.f && ii !== Ri.g && ii !== Ri.c)
                  if (ii !== Ii.g)
                    if (ii !== Wi) {
                      if (ii === li) {
                        if (null === (0, Pi.b)().websocketUrl) return;
                        let ei = !1;
                        return (0, Di.c)((() => {
                          ei = !0
                        })), void Promise.all([Ui.e(103), Ui.e(102), Ui.e(104), Ui.e(100), Ui.e(176)]).then((() => Ui(55125))).then((ii => {
                          let {
                            onCreatorPurchaseGameMessage: Ui
                          } = ii;
                          ei || Ui(ui)
                        })).catch((Ui => {
                          console.error(`Game message ${ii} failed`, Ui);
                          const Ri = ui;
                          ei || "prompt" !== Ri.cpMsg || Si.gameBridge.send("answerCreatorPurchase", {
                            Lv: Ri.cpPromptId,
                            accepted: !1,
                            Cv: 0
                          })
                        }))
                      }
                      if (ii !== Gi.i) Promise.all([Ui.e(155), Ui.e(152), Ui.e(150)]).then((() => Ui(55129))).then((Ui => {
                        let {
                          runClientGameMessage: ei
                        } = Ui;
                        ei(ii, ui)
                      })).catch((ui => {
                        console.error(`Game message ${ii} failed`, ui)
                      }));
                      else {
                        const ei = (0, Gi.d)(ui);
                        if (null === ei) return;
                        Ui.e(264).then((() => Ui(13809))).then((ii => {
                          let {
                            openRankBenefitPopup: ui
                          } = ii;
                          ui(ei)
                        })).catch((ui => {
                          console.error(`Game message ${ii} failed`, ui)
                        }))
                      }
                    } else {
                      const ei = function(ii) {
                        if (!Array.isArray(ii)) return null;
                        const ui = ii.filter((ii => "string" === typeof(null === ii || void 0 === ii ? void 0 : ii.name) && "number" === typeof(null === ii || void 0 === ii ? void 0 : ii.amount))).slice(0, mi).map((ii => {
                          let {
                            name: ui,
                            amount: Ui
                          } = ii;
                          return {
                            name: ui,
                            amount: Ui
                          }
                        }));
                        return ui.length > 0 ? ui : null
                      }(ui);
                      if (null === ei) return;
                      Ui.e(367).then((() => Ui(55121))).then((ii => {
                        let {
                          openSeasonPassRewardsCreditedPopup: ui
                        } = ii;
                        ui(ei)
                      })).catch((ui => {
                        console.error(`Game message ${ii} failed`, ui)
                      }))
                    }
      else(0, vi.d)() && Promise.all([Ui.e(315), Ui.e(309), Ui.e(293)]).then((() => Ui(44385))).then((ii => {
        let {
          achievementClientState: Ui
        } = ii;
        Ui.applyServerMessage(ui)
      })).catch((ii => {
        console.error("Achievements message failed", ii)
      }));
      else Ui.e(366).then((() => Ui(55113))).then((Ui => {
        let {
          handleLobbyPromoMessage: ei
        } = Ui;
        ei(ii, ui)
      })).catch((ui => {
        console.error(`Game message ${ii} failed`, ui)
      }));
      else Zi.h.dS("showPetUi", ui);
      else Zi.h.dS("WorldLinkedSchematic", ui);
      else Zi.h.dS("codeBlockRun", ui);
      else Zi.h.dS("worldCodeCallbackActivity", ui);
      else Zi.h.dS("refetchCode")
    }
  },
  42478: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      f: () => Ri,
      g: () => Wi,
      j: () => li,
      m: () => Gi
    });
    var ei = Ui(780);
    const Ri = "Plugin|LobbyPromo|Offer",
      Wi = "Plugin|LobbyPromo|Open",
      mi = "Plugin|LobbyPromo|Close",
      li = "lobbyPromoShown";

    function Gi(ii) {
      if (null === ii || "object" !== typeof ii) return null;
      const ui = ii.pack;
      return (0, ei.G)(ui) ? {
        pack: ui
      } : null
    }
  },
  42484: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      g: () => ei,
      k: () => li
    });
    const ei = "Plugin|Achievements",
      Ri = 8,
      Wi = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function mi(ii) {
      return "object" === typeof ii && null !== ii && !Array.isArray(ii)
    }

    function li(ii) {
      return mi(ii) && Wi.includes(ii.achKind) ? ii : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13822: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Gi,
      g: () => mi,
      i: () => ei
    });
    const ei = "Plugin|RankBenefits|Popup",
      Ri = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Wi = 32,
      mi = 4e3,
      li = 200;

    function Gi(ii) {
      if ("object" !== typeof ii || null === ii) return null;
      const {
        benefit: ui,
        titleKey: Ui,
        textKey: ei,
        params: mi,
        lapsed: Gi,
        textKeyNoPurchase: Ii,
        details: vi,
        noteKey: Si,
        onlyWhereSold: Pi,
        limitLine: Di
      } = ii;
      if (Zi = ui, !Ri.includes(Zi) || "string" !== typeof Ui || "string" !== typeof ei || "boolean" !== typeof Gi) return null;
      var Zi;
      const Xi = {};
      if ("object" === typeof mi && null !== mi)
        for (const [Ri, Wi] of Object.entries(mi)) "string" !== typeof Wi && "number" !== typeof Wi || (Xi[Ri] = Wi);
      const Qi = Array.isArray(vi) ? vi.filter((ii => "string" === typeof ii)).slice(0, Wi) : [];
      return {
        benefit: ui,
        titleKey: Ui,
        textKey: ei,
        params: Xi,
        lapsed: Gi,
        ..."string" === typeof Ii ? {
          textKeyNoPurchase: Ii
        } : {},
        ...Qi.length > 0 ? {
          details: Qi
        } : {},
        ..."string" === typeof Si ? {
          noteKey: Si
        } : {},
        ...!0 === Pi ? {
          onlyWhereSold: Pi
        } : {},
        ..."string" === typeof Di && "" !== Di ? {
          limitLine: Di.slice(0, li)
        } : {}
      }
    }
  },
  42476: (ii, ui, Ui) => {
    function ei(ii) {
      return "error" === ii || "notStarted" === ii
    }
    Ui.d(ui, {
      d: () => Gi,
      e: () => li,
      i: () => Wi,
      m: () => mi,
      q: () => ei,
      r: () => Ri
    });
    const Ri = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      Wi = "init";
    const mi = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      li = "worldCodeCallbackActivity",
      Gi = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);