export const id = 263;
export const ids = [263];
export const modules = {
  42139: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      c: () => aI
    });
    let AI = [];

    function XI(II) {
      AI.push(II)
    }

    function aI() {
      for (let LI = 0; LI < AI.length; LI++) try {
        AI[LI]()
      } catch (II) {
        console.error("Error in a game reset callback:", II)
      }
      AI = []
    }
  },
  42505: (II, LI, eI) => {
    eI.d(LI, {
      e: () => pI,
      i: () => hI,
      j: () => JI,
      l: () => BI
    });
    var AI = eI(42514),
      XI = eI(42521);
    const aI = "Plugin|SeasonPass|RewardsCredited",
      KI = 40;
    const SI = "Plugin|CreatorPurchases";
    var fI = eI(13297),
      GI = eI(42527),
      uI = eI(4340),
      yI = eI(2532),
      TI = eI(1713),
      HI = eI(42139),
      vI = eI(29);
    let cI = null;

    function JI(II) {
      cI = II
    }

    function BI() {
      const II = cI;
      return cI = null, II
    }

    function hI(II) {
      return "refetchCode" === II || II === AI.h || II === AI.d || "devDownloadJson" === II || II.startsWith("Plugin")
    }

    function pI(II, LI) {
      if ("refetchCode" !== II)
        if (II !== AI.h)
          if (II !== AI.d)
            if ("Plugin|WorldBuilder|WorldLinked" !== II)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== II)
                if (II !== XI.g && II !== XI.j && II !== XI.c)
                  if (II !== GI.c)
                    if (II !== aI) {
                      if (II === SI) {
                        if (null === (0, TI.d)().websocketUrl) return;
                        let AI = !1;
                        return (0, HI.b)((() => {
                          AI = !0
                        })), void Promise.all([eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(173)]).then((() => eI(55051))).then((II => {
                          let {
                            onCreatorPurchaseGameMessage: eI
                          } = II;
                          AI || eI(LI)
                        })).catch((eI => {
                          console.error(`Game message ${II} failed`, eI);
                          const XI = LI;
                          AI || "prompt" !== XI.cpMsg || yI.gameBridge.send("answerCreatorPurchase", {
                            FS: XI.cpPromptId,
                            accepted: !1,
                            lS: 0
                          })
                        }))
                      }
                      if (II !== fI.h) Promise.all([eI.e(151), eI.e(147), eI.e(145)]).then((() => eI(55054))).then((eI => {
                        let {
                          runClientGameMessage: AI
                        } = eI;
                        AI(II, LI)
                      })).catch((LI => {
                        console.error(`Game message ${II} failed`, LI)
                      }));
                      else {
                        const AI = (0, fI.e)(LI);
                        if (null === AI) return;
                        eI.e(261).then((() => eI(13288))).then((II => {
                          let {
                            openRankBenefitPopup: LI
                          } = II;
                          LI(AI)
                        })).catch((LI => {
                          console.error(`Game message ${II} failed`, LI)
                        }))
                      }
                    } else {
                      const AI = function(II) {
                        if (!Array.isArray(II)) return null;
                        const LI = II.filter((II => "string" === typeof(null === II || void 0 === II ? void 0 : II.name) && "number" === typeof(null === II || void 0 === II ? void 0 : II.amount))).slice(0, KI).map((II => {
                          let {
                            name: LI,
                            amount: eI
                          } = II;
                          return {
                            name: LI,
                            amount: eI
                          }
                        }));
                        return LI.length > 0 ? LI : null
                      }(LI);
                      if (null === AI) return;
                      eI.e(366).then((() => eI(55049))).then((II => {
                        let {
                          openSeasonPassRewardsCreditedPopup: LI
                        } = II;
                        LI(AI)
                      })).catch((LI => {
                        console.error(`Game message ${II} failed`, LI)
                      }))
                    }
      else(0, uI.d)() && Promise.all([eI.e(314), eI.e(308), eI.e(293)]).then((() => eI(44371))).then((II => {
        let {
          achievementClientState: eI
        } = II;
        eI.applyServerMessage(LI)
      })).catch((II => {
        console.error("Achievements message failed", II)
      }));
      else eI.e(365).then((() => eI(55046))).then((eI => {
        let {
          handleLobbyPromoMessage: AI
        } = eI;
        AI(II, LI)
      })).catch((LI => {
        console.error(`Game message ${II} failed`, LI)
      }));
      else vI.i.zy("showPetUi", LI);
      else vI.i.zy("WorldLinkedSchematic", LI);
      else vI.i.zy("codeBlockRun", LI);
      else vI.i.zy("worldCodeCallbackActivity", LI);
      else vI.i.zy("refetchCode")
    }
  },
  42521: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      g: () => XI,
      j: () => aI,
      k: () => SI,
      o: () => fI
    });
    var AI = eI(757);
    const XI = "Plugin|LobbyPromo|Offer",
      aI = "Plugin|LobbyPromo|Open",
      KI = "Plugin|LobbyPromo|Close",
      SI = "lobbyPromoShown";

    function fI(II) {
      if (null === II || "object" !== typeof II) return null;
      const LI = II.pack;
      return (0, AI.G)(LI) ? {
        pack: LI
      } : null
    }
  },
  42527: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      c: () => AI,
      d: () => SI
    });
    const AI = "Plugin|Achievements",
      XI = 8,
      aI = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function KI(II) {
      return "object" === typeof II && null !== II && !Array.isArray(II)
    }

    function SI(II) {
      return KI(II) && aI.includes(II.achKind) ? II : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13297: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      g: () => KI,
      h: () => AI
    });
    const AI = "Plugin|RankBenefits|Popup",
      XI = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      aI = 32,
      KI = 4e3,
      SI = 200;

    function fI(II) {
      if ("object" !== typeof II || null === II) return null;
      const {
        benefit: LI,
        titleKey: eI,
        textKey: AI,
        params: KI,
        lapsed: fI,
        textKeyNoPurchase: GI,
        details: uI,
        noteKey: yI,
        onlyWhereSold: TI,
        limitLine: HI
      } = II;
      if (vI = LI, !XI.includes(vI) || "string" !== typeof eI || "string" !== typeof AI || "boolean" !== typeof fI) return null;
      var vI;
      const cI = {};
      if ("object" === typeof KI && null !== KI)
        for (const [XI, aI] of Object.entries(KI)) "string" !== typeof aI && "number" !== typeof aI || (cI[XI] = aI);
      const JI = Array.isArray(uI) ? uI.filter((II => "string" === typeof II)).slice(0, aI) : [];
      return {
        benefit: LI,
        titleKey: eI,
        textKey: AI,
        params: cI,
        lapsed: fI,
        ..."string" === typeof GI ? {
          textKeyNoPurchase: GI
        } : {},
        ...JI.length > 0 ? {
          details: JI
        } : {},
        ..."string" === typeof yI ? {
          noteKey: yI
        } : {},
        ...!0 === TI ? {
          onlyWhereSold: TI
        } : {},
        ..."string" === typeof HI && "" !== HI ? {
          limitLine: HI.slice(0, SI)
        } : {}
      }
    }
  },
  42514: (II, LI, eI) => {
    function AI(II) {
      return "error" === II || "notStarted" === II
    }
    eI.d(LI, {
      d: () => fI,
      h: () => SI,
      k: () => aI,
      m: () => KI,
      q: () => AI,
      t: () => XI
    });
    const XI = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      aI = "init";
    const KI = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      SI = "worldCodeCallbackActivity",
      fI = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);