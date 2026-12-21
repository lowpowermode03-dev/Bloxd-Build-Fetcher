export const id = 253;
export const ids = [253];
export const modules = {
  42084: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => JE,
      f: () => oE,
      j: () => AE,
      n: () => PE
    });
    var uE = XE(42089),
      OE = XE(42093);
    const pE = "Plugin|SeasonPass|RewardsCredited",
      lE = 40;
    const UE = "Plugin|CreatorPurchases";
    var DE = XE(13274),
      qE = XE(42100),
      CE = XE(4449),
      IE = XE(2630),
      cE = XE(1817),
      LE = XE(3406),
      ME = XE(33);
    let eE = null;

    function AE(EE) {
      eE = EE
    }

    function PE() {
      const EE = eE;
      return eE = null, EE
    }

    function oE(EE) {
      return "refetchCode" === EE || EE === uE.d || EE === uE.c || "devDownloadJson" === EE || EE.startsWith("Plugin")
    }

    function JE(EE, mE) {
      if ("refetchCode" !== EE)
        if (EE !== uE.d)
          if (EE !== uE.c)
            if ("Plugin|WorldBuilder|WorldLinked" !== EE)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== EE)
                if (EE !== OE.c && EE !== OE.f && EE !== OE.b)
                  if (EE !== qE.h)
                    if (EE !== pE) {
                      if (EE === UE) {
                        if (null === (0, cE.d)().websocketUrl) return;
                        let uE = !1;
                        return (0, LE.e)((() => {
                          uE = !0
                        })), void Promise.all([XE.e(102), XE.e(101), XE.e(103), XE.e(99), XE.e(167)]).then((() => XE(54377))).then((EE => {
                          let {
                            onCreatorPurchaseGameMessage: XE
                          } = EE;
                          uE || XE(mE)
                        })).catch((XE => {
                          console.error(`Game message ${EE} failed`, XE);
                          const OE = mE;
                          uE || "prompt" !== OE.cpMsg || IE.gameBridge.send("answerCreatorPurchase", {
                            mC: OE.cpPromptId,
                            accepted: !1,
                            XC: 0
                          })
                        }))
                      }
                      if (EE !== DE.j) Promise.all([XE.e(150), XE.e(147), XE.e(142)]).then((() => XE(54379))).then((XE => {
                        let {
                          runClientGameMessage: uE
                        } = XE;
                        uE(EE, mE)
                      })).catch((mE => {
                        console.error(`Game message ${EE} failed`, mE)
                      }));
                      else {
                        const uE = (0, DE.c)(mE);
                        if (null === uE) return;
                        XE.e(251).then((() => XE(13262))).then((EE => {
                          let {
                            openRankBenefitPopup: mE
                          } = EE;
                          mE(uE)
                        })).catch((mE => {
                          console.error(`Game message ${EE} failed`, mE)
                        }))
                      }
                    } else {
                      const uE = function(EE) {
                        if (!Array.isArray(EE)) return null;
                        const mE = EE.filter((EE => "string" === typeof(null === EE || void 0 === EE ? void 0 : EE.name) && "number" === typeof(null === EE || void 0 === EE ? void 0 : EE.amount))).slice(0, lE).map((EE => {
                          let {
                            name: mE,
                            amount: XE
                          } = EE;
                          return {
                            name: mE,
                            amount: XE
                          }
                        }));
                        return mE.length > 0 ? mE : null
                      }(mE);
                      if (null === uE) return;
                      XE.e(359).then((() => XE(54369))).then((EE => {
                        let {
                          openSeasonPassRewardsCreditedPopup: mE
                        } = EE;
                        mE(uE)
                      })).catch((mE => {
                        console.error(`Game message ${EE} failed`, mE)
                      }))
                    }
      else(0, CE.b)() && Promise.all([XE.e(307), XE.e(301), XE.e(287)]).then((() => XE(43983))).then((EE => {
        let {
          achievementClientState: XE
        } = EE;
        XE.applyServerMessage(mE)
      })).catch((EE => {
        console.error("Achievements message failed", EE)
      }));
      else XE.e(358).then((() => XE(54367))).then((XE => {
        let {
          handleLobbyPromoMessage: uE
        } = XE;
        uE(EE, mE)
      })).catch((mE => {
        console.error(`Game message ${EE} failed`, mE)
      }));
      else ME.n.DI("showPetUi", mE);
      else ME.n.DI("WorldLinkedSchematic", mE);
      else ME.n.DI("codeBlockRun", mE);
      else ME.n.DI("worldCodeCallbackActivity", mE);
      else ME.n.DI("refetchCode")
    }
  },
  42093: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      c: () => OE,
      f: () => pE,
      g: () => UE,
      k: () => DE
    });
    var uE = XE(787);
    const OE = "Plugin|LobbyPromo|Offer",
      pE = "Plugin|LobbyPromo|Open",
      lE = "Plugin|LobbyPromo|Close",
      UE = "lobbyPromoShown";

    function DE(EE) {
      if (null === EE || "object" !== typeof EE) return null;
      const mE = EE.pack;
      return (0, uE.H)(mE) ? {
        pack: mE
      } : null
    }
  },
  42100: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      h: () => uE,
      j: () => UE
    });
    const uE = "Plugin|Achievements",
      OE = 8,
      pE = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function lE(EE) {
      return "object" === typeof EE && null !== EE && !Array.isArray(EE)
    }

    function UE(EE) {
      return lE(EE) && pE.includes(EE.achKind) ? EE : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13274: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      f: () => lE,
      j: () => uE
    });
    const uE = "Plugin|RankBenefits|Popup",
      OE = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      pE = 32,
      lE = 4e3,
      UE = 200;

    function DE(EE) {
      if ("object" !== typeof EE || null === EE) return null;
      const {
        benefit: mE,
        titleKey: XE,
        textKey: uE,
        params: lE,
        lapsed: DE,
        textKeyNoPurchase: qE,
        details: CE,
        noteKey: IE,
        onlyWhereSold: cE,
        limitLine: LE
      } = EE;
      if (ME = mE, !OE.includes(ME) || "string" !== typeof XE || "string" !== typeof uE || "boolean" !== typeof DE) return null;
      var ME;
      const eE = {};
      if ("object" === typeof lE && null !== lE)
        for (const [OE, pE] of Object.entries(lE)) "string" !== typeof pE && "number" !== typeof pE || (eE[OE] = pE);
      const AE = Array.isArray(CE) ? CE.filter((EE => "string" === typeof EE)).slice(0, pE) : [];
      return {
        benefit: mE,
        titleKey: XE,
        textKey: uE,
        params: eE,
        lapsed: DE,
        ..."string" === typeof qE ? {
          textKeyNoPurchase: qE
        } : {},
        ...AE.length > 0 ? {
          details: AE
        } : {},
        ..."string" === typeof IE ? {
          noteKey: IE
        } : {},
        ...!0 === cE ? {
          onlyWhereSold: cE
        } : {},
        ..."string" === typeof LE && "" !== LE ? {
          limitLine: LE.slice(0, UE)
        } : {}
      }
    }
  },
  42089: (EE, mE, XE) => {
    function uE(EE) {
      return "error" === EE || "notStarted" === EE
    }
    XE.d(mE, {
      c: () => DE,
      d: () => UE,
      g: () => pE,
      k: () => lE,
      l: () => uE,
      o: () => OE
    });
    const OE = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      pE = "init";
    const lE = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      UE = "worldCodeCallbackActivity",
      DE = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);