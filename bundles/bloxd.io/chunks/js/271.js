export const id = 271;
export const ids = [271];
export const modules = {
  43089: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      f: () => FD,
      g: () => ID,
      i: () => vD,
      k: () => uD,
      o: () => CD,
      r: () => TD,
      s: () => SD
    });
    var cD = aD(1618);
    let mD = !1;
    const kD = new Set;

    function TD(DD) {
      if (DD !== mD) {
        mD = DD;
        for (const DD of kD) DD()
      }
    }

    function vD(DD) {
      return kD.add(DD), () => {
        kD.delete(DD)
      }
    }

    function nD() {
      return mD
    }
    const sD = new Set;

    function ID() {
      for (const DD of sD) DD()
    }

    function uD(DD) {
      return sD.add(DD), () => {
        sD.delete(DD)
      }
    }
    let yD = null;

    function SD(DD) {
      yD = DD
    }

    function CD() {
      null !== yD ? yD() : console.warn("Chat button tapped with no chat box mounted")
    }

    function FD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return mD || (0, cD.h)(DD)
    }
  },
  43025: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      f: () => kD
    });
    let cD = [];

    function mD(DD) {
      cD.push(DD)
    }

    function kD() {
      for (let ED = 0; ED < cD.length; ED++) try {
        cD[ED]()
      } catch (DD) {
        console.error("Error in a game reset callback:", DD)
      }
      cD = []
    }
  },
  43250: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => bD,
      g: () => eD,
      k: () => jD,
      o: () => VD
    });
    var cD = aD(43256),
      mD = aD(43265);
    const kD = "Plugin|SeasonPass|RewardsCredited",
      TD = 40;
    const vD = "Plugin|CreatorPurchases";
    var nD = aD(14312),
      sD = aD(43267),
      ID = aD(5191),
      uD = aD(2772),
      yD = aD(1815),
      SD = aD(43025),
      CD = aD(28);
    let FD = null;

    function jD(DD) {
      FD = DD
    }

    function VD() {
      const DD = FD;
      return FD = null, DD
    }

    function eD(DD) {
      return "refetchCode" === DD || DD === cD.e || DD === cD.d || "devDownloadJson" === DD || DD.startsWith("Plugin")
    }

    function bD(DD, ED) {
      if ("refetchCode" !== DD)
        if (DD !== cD.e)
          if (DD !== cD.d)
            if ("Plugin|WorldBuilder|WorldLinked" !== DD)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== DD)
                if (DD !== mD.d && DD !== mD.g && DD !== mD.b)
                  if (DD !== sD.g)
                    if (DD !== kD) {
                      if (DD === vD) {
                        if (null === (0, yD.e)().websocketUrl) return;
                        let cD = !1;
                        return (0, SD.c)((() => {
                          cD = !0
                        })), void Promise.all([aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(177)]).then((() => aD(55894))).then((DD => {
                          let {
                            onCreatorPurchaseGameMessage: aD
                          } = DD;
                          cD || aD(ED)
                        })).catch((aD => {
                          console.error(`Game message ${DD} failed`, aD);
                          const mD = ED;
                          cD || "prompt" !== mD.cpMsg || uD.gameBridge.send("answerCreatorPurchase", {
                            lv: mD.cpPromptId,
                            accepted: !1,
                            hv: 0
                          })
                        }))
                      }
                      if (DD !== nD.f) Promise.all([aD.e(156), aD.e(149), aD.e(147)]).then((() => aD(55901))).then((aD => {
                        let {
                          runClientGameMessage: cD
                        } = aD;
                        cD(DD, ED)
                      })).catch((ED => {
                        console.error(`Game message ${DD} failed`, ED)
                      }));
                      else {
                        const cD = (0, nD.b)(ED);
                        if (null === cD) return;
                        aD.e(269).then((() => aD(14299))).then((DD => {
                          let {
                            openRankBenefitPopup: ED
                          } = DD;
                          ED(cD)
                        })).catch((ED => {
                          console.error(`Game message ${DD} failed`, ED)
                        }))
                      }
                    } else {
                      const cD = function(DD) {
                        if (!Array.isArray(DD)) return null;
                        const ED = DD.filter((DD => "string" === typeof(null === DD || void 0 === DD ? void 0 : DD.name) && "number" === typeof(null === DD || void 0 === DD ? void 0 : DD.amount))).slice(0, TD).map((DD => {
                          let {
                            name: ED,
                            amount: aD
                          } = DD;
                          return {
                            name: ED,
                            amount: aD
                          }
                        }));
                        return ED.length > 0 ? ED : null
                      }(ED);
                      if (null === cD) return;
                      aD.e(373).then((() => aD(55886))).then((DD => {
                        let {
                          openSeasonPassRewardsCreditedPopup: ED
                        } = DD;
                        ED(cD)
                      })).catch((ED => {
                        console.error(`Game message ${DD} failed`, ED)
                      }))
                    }
      else(0, ID.d)() && Promise.all([aD.e(321), aD.e(316), aD.e(298)]).then((() => aD(45266))).then((DD => {
        let {
          achievementClientState: aD
        } = DD;
        aD.applyServerMessage(ED)
      })).catch((DD => {
        console.error("Achievements message failed", DD)
      }));
      else aD.e(372).then((() => aD(55881))).then((aD => {
        let {
          handleLobbyPromoMessage: cD
        } = aD;
        cD(DD, ED)
      })).catch((ED => {
        console.error(`Game message ${DD} failed`, ED)
      }));
      else CD.l.Ou("showPetUi", ED);
      else CD.l.Ou("WorldLinkedSchematic", ED);
      else CD.l.Ou("codeBlockRun", ED);
      else CD.l.Ou("worldCodeCallbackActivity", ED);
      else CD.l.Ou("refetchCode")
    }
  },
  43265: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      d: () => mD,
      g: () => kD,
      j: () => vD,
      n: () => nD
    });
    var cD = aD(727);
    const mD = "Plugin|LobbyPromo|Offer",
      kD = "Plugin|LobbyPromo|Open",
      TD = "Plugin|LobbyPromo|Close",
      vD = "lobbyPromoShown";

    function nD(DD) {
      if (null === DD || "object" !== typeof DD) return null;
      const ED = DD.pack;
      return (0, cD.B)(ED) ? {
        pack: ED
      } : null
    }
  },
  43267: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      g: () => cD,
      k: () => vD
    });
    const cD = "Plugin|Achievements",
      mD = 8,
      kD = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function TD(DD) {
      return "object" === typeof DD && null !== DD && !Array.isArray(DD)
    }

    function vD(DD) {
      return TD(DD) && kD.includes(DD.achKind) ? DD : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  14312: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD,
      d: () => TD,
      f: () => cD
    });
    const cD = "Plugin|RankBenefits|Popup",
      mD = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      kD = 32,
      TD = 4e3,
      vD = 200;

    function nD(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const {
        benefit: ED,
        titleKey: aD,
        textKey: cD,
        params: TD,
        lapsed: nD,
        textKeyNoPurchase: sD,
        details: ID,
        noteKey: uD,
        onlyWhereSold: yD,
        limitLine: SD
      } = DD;
      if (CD = ED, !mD.includes(CD) || "string" !== typeof aD || "string" !== typeof cD || "boolean" !== typeof nD) return null;
      var CD;
      const FD = {};
      if ("object" === typeof TD && null !== TD)
        for (const [mD, kD] of Object.entries(TD)) "string" !== typeof kD && "number" !== typeof kD || (FD[mD] = kD);
      const jD = Array.isArray(ID) ? ID.filter((DD => "string" === typeof DD)).slice(0, kD) : [];
      return {
        benefit: ED,
        titleKey: aD,
        textKey: cD,
        params: FD,
        lapsed: nD,
        ..."string" === typeof sD ? {
          textKeyNoPurchase: sD
        } : {},
        ...jD.length > 0 ? {
          details: jD
        } : {},
        ..."string" === typeof uD ? {
          noteKey: uD
        } : {},
        ...!0 === yD ? {
          onlyWhereSold: yD
        } : {},
        ..."string" === typeof SD && "" !== SD ? {
          limitLine: SD.slice(0, vD)
        } : {}
      }
    }
  },
  43256: (DD, ED, aD) => {
    function cD(DD) {
      return "error" === DD || "notStarted" === DD
    }
    aD.d(ED, {
      d: () => nD,
      e: () => vD,
      g: () => kD,
      i: () => TD,
      m: () => cD,
      q: () => mD
    });
    const mD = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      kD = "init";
    const TD = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      vD = "worldCodeCallbackActivity",
      nD = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);