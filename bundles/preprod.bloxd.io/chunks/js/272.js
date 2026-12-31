export const id = 272;
export const ids = [272];
export const modules = {
  43280: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => XU
    });
    let EU = [];

    function cU(UU) {
      EU.push(UU)
    }

    function XU() {
      for (let pU = 0; pU < EU.length; pU++) try {
        EU[pU]()
      } catch (UU) {
        console.error("Error in a game reset callback:", UU)
      }
      EU = []
    }
  },
  43503: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => TU,
      d: () => rU,
      e: () => bU,
      i: () => CU
    });
    var EU = aU(43507),
      cU = aU(43509);
    const XU = "Plugin|SeasonPass|RewardsCredited",
      dU = 40;

    function HU(UU) {
      if (!Array.isArray(UU)) return null;
      const pU = UU.filter((UU => "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.name) && "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.amount))).slice(0, dU).map((UU => {
        let {
          name: pU,
          amount: aU
        } = UU;
        return {
          name: pU,
          amount: aU
        }
      }));
      return pU.length > 0 ? pU : null
    }
    const sU = "Plugin|CreatorPurchases";
    var hU = aU(14436),
      DU = aU(43518),
      vU = aU(5328),
      AU = aU(2760),
      nU = aU(1846),
      MU = aU(43280),
      KU = aU(31);
    let VU = null;

    function bU(UU) {
      VU = UU
    }

    function CU() {
      const UU = VU;
      return VU = null, UU
    }

    function rU(UU) {
      return "refetchCode" === UU || UU === EU.g || UU === EU.e || "devDownloadJson" === UU || UU.startsWith("Plugin")
    }

    function TU(UU, pU) {
      if ("refetchCode" !== UU)
        if (UU !== EU.g)
          if (UU !== EU.e)
            if ("Plugin|WorldBuilder|WorldLinked" !== UU)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== UU)
                if (UU !== cU.g && UU !== cU.h && UU !== cU.d)
                  if (UU !== DU.e)
                    if (UU !== XU) {
                      if (UU === sU) {
                        if (null === (0, nU.b)().websocketUrl) return;
                        let EU = !1;
                        return (0, MU.e)((() => {
                          EU = !0
                        })), void Promise.all([aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(177)]).then((() => aU(56141))).then((UU => {
                          let {
                            onCreatorPurchaseGameMessage: aU
                          } = UU;
                          EU || aU(pU)
                        })).catch((aU => {
                          console.error(`Game message ${UU} failed`, aU);
                          const cU = pU;
                          EU || "prompt" !== cU.cpMsg || AU.gameBridge.send("answerCreatorPurchase", {
                            YH: cU.cpPromptId,
                            accepted: !1,
                            NH: 0
                          })
                        }))
                      }
                      if (UU !== hU.j) Promise.all([aU.e(156), aU.e(149), aU.e(147)]).then((() => aU(56150))).then((aU => {
                        let {
                          runClientGameMessage: EU
                        } = aU;
                        EU(UU, pU)
                      })).catch((pU => {
                        console.error(`Game message ${UU} failed`, pU)
                      }));
                      else {
                        const EU = (0, hU.b)(pU);
                        if (null === EU) return;
                        aU.e(270).then((() => aU(14424))).then((UU => {
                          let {
                            openRankBenefitPopup: pU
                          } = UU;
                          pU(EU)
                        })).catch((pU => {
                          console.error(`Game message ${UU} failed`, pU)
                        }))
                      }
                    } else {
                      const EU = HU(pU);
                      if (null === EU) return;
                      aU.e(375).then((() => aU(56134))).then((UU => {
                        let {
                          openSeasonPassRewardsCreditedPopup: pU
                        } = UU;
                        pU(EU)
                      })).catch((pU => {
                        console.error(`Game message ${UU} failed`, pU)
                      }))
                    }
      else(0, vU.c)() && Promise.all([aU.e(322), aU.e(317), aU.e(299)]).then((() => aU(45428))).then((UU => {
        let {
          achievementClientState: aU
        } = UU;
        aU.applyServerMessage(pU)
      })).catch((UU => {
        console.error("Achievements message failed", UU)
      }));
      else aU.e(374).then((() => aU(56127))).then((aU => {
        let {
          handleLobbyPromoMessage: EU
        } = aU;
        EU(UU, pU)
      })).catch((pU => {
        console.error(`Game message ${UU} failed`, pU)
      }));
      else KU.n.Ov("showPetUi", pU);
      else KU.n.Ov("WorldLinkedSchematic", pU);
      else KU.n.Ov("codeBlockRun", pU);
      else KU.n.Ov("worldCodeCallbackActivity", pU);
      else KU.n.Ov("refetchCode")
    }
  },
  43509: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      g: () => cU,
      h: () => XU,
      i: () => HU,
      m: () => sU
    });
    var EU = aU(789);
    const cU = "Plugin|LobbyPromo|Offer",
      XU = "Plugin|LobbyPromo|Open",
      dU = "Plugin|LobbyPromo|Close",
      HU = "lobbyPromoShown";

    function sU(UU) {
      if (null === UU || "object" !== typeof UU) return null;
      const pU = UU.pack;
      return (0, EU.w)(pU) ? {
        pack: pU
      } : null
    }
  },
  43518: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      e: () => EU,
      g: () => HU
    });
    const EU = "Plugin|Achievements",
      cU = 8,
      XU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function dU(UU) {
      return "object" === typeof UU && null !== UU && !Array.isArray(UU)
    }

    function HU(UU) {
      return dU(UU) && XU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  14436: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      f: () => dU,
      j: () => EU
    });
    const EU = "Plugin|RankBenefits|Popup",
      cU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      XU = 32,
      dU = 4e3,
      HU = 200;

    function sU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const {
        benefit: pU,
        titleKey: aU,
        textKey: EU,
        params: dU,
        lapsed: sU,
        textKeyNoPurchase: hU,
        details: DU,
        noteKey: vU,
        onlyWhereSold: AU,
        limitLine: nU
      } = UU;
      if (MU = pU, !cU.includes(MU) || "string" !== typeof aU || "string" !== typeof EU || "boolean" !== typeof sU) return null;
      var MU;
      const KU = {};
      if ("object" === typeof dU && null !== dU)
        for (const [cU, XU] of Object.entries(dU)) "string" !== typeof XU && "number" !== typeof XU || (KU[cU] = XU);
      const VU = Array.isArray(DU) ? DU.filter((UU => "string" === typeof UU)).slice(0, XU) : [];
      return {
        benefit: pU,
        titleKey: aU,
        textKey: EU,
        params: KU,
        lapsed: sU,
        ..."string" === typeof hU ? {
          textKeyNoPurchase: hU
        } : {},
        ...VU.length > 0 ? {
          details: VU
        } : {},
        ..."string" === typeof vU ? {
          noteKey: vU
        } : {},
        ...!0 === AU ? {
          onlyWhereSold: AU
        } : {},
        ..."string" === typeof nU && "" !== nU ? {
          limitLine: nU.slice(0, HU)
        } : {}
      }
    }
  },
  43507: (UU, pU, aU) => {
    function EU(UU) {
      return "error" === UU || "notStarted" === UU
    }
    aU.d(pU, {
      e: () => sU,
      g: () => HU,
      j: () => XU,
      n: () => dU,
      q: () => EU,
      u: () => cU
    });
    const cU = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      XU = "init";
    const dU = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      HU = "worldCodeCallbackActivity",
      sU = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);