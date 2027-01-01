export const id = 272;
export const ids = [272];
export const modules = {
  43016: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      f: () => cC
    });
    let IC = [];

    function wC(CC) {
      IC.push(CC)
    }

    function cC() {
      for (let FC = 0; FC < IC.length; FC++) try {
        IC[FC]()
      } catch (CC) {
        console.error("Error in a game reset callback:", CC)
      }
      IC = []
    }
  },
  43231: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => SC,
      f: () => UC,
      i: () => JC,
      l: () => fC
    });
    var IC = zC(43239),
      wC = zC(43246);
    const cC = "Plugin|SeasonPass|RewardsCredited",
      gC = 40;

    function yC(CC) {
      if (!Array.isArray(CC)) return null;
      const FC = CC.filter((CC => "string" === typeof(null === CC || void 0 === CC ? void 0 : CC.name) && "number" === typeof(null === CC || void 0 === CC ? void 0 : CC.amount))).slice(0, gC).map((CC => {
        let {
          name: FC,
          amount: zC
        } = CC;
        return {
          name: FC,
          amount: zC
        }
      }));
      return FC.length > 0 ? FC : null
    }
    const kC = "Plugin|CreatorPurchases";
    var GC = zC(14520),
      vC = zC(43250),
      pC = zC(5311),
      nC = zC(2744),
      MC = zC(1817),
      NC = zC(43016),
      iC = zC(37);
    let tC = null;

    function JC(CC) {
      tC = CC
    }

    function fC() {
      const CC = tC;
      return tC = null, CC
    }

    function UC(CC) {
      return "refetchCode" === CC || CC === IC.f || CC === IC.b || "devDownloadJson" === CC || CC.startsWith("Plugin")
    }

    function SC(CC, FC) {
      if ("refetchCode" !== CC)
        if (CC !== IC.f)
          if (CC !== IC.b)
            if ("Plugin|WorldBuilder|WorldLinked" !== CC)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== CC)
                if (CC !== wC.c && CC !== wC.e && CC !== wC.b)
                  if (CC !== vC.d)
                    if (CC !== cC) {
                      if (CC === kC) {
                        if (null === (0, MC.b)().websocketUrl) return;
                        let IC = !1;
                        return (0, NC.c)((() => {
                          IC = !0
                        })), void Promise.all([zC.e(105), zC.e(104), zC.e(106), zC.e(101), zC.e(177)]).then((() => zC(55722))).then((CC => {
                          let {
                            onCreatorPurchaseGameMessage: zC
                          } = CC;
                          IC || zC(FC)
                        })).catch((zC => {
                          console.error(`Game message ${CC} failed`, zC);
                          const wC = FC;
                          IC || "prompt" !== wC.cpMsg || nC.gameBridge.send("answerCreatorPurchase", {
                            By: wC.cpPromptId,
                            accepted: !1,
                            Xy: 0
                          })
                        }))
                      }
                      if (CC !== GC.i) Promise.all([zC.e(156), zC.e(149), zC.e(147)]).then((() => zC(55730))).then((zC => {
                        let {
                          runClientGameMessage: IC
                        } = zC;
                        IC(CC, FC)
                      })).catch((FC => {
                        console.error(`Game message ${CC} failed`, FC)
                      }));
                      else {
                        const IC = (0, GC.d)(FC);
                        if (null === IC) return;
                        zC.e(270).then((() => zC(14509))).then((CC => {
                          let {
                            openRankBenefitPopup: FC
                          } = CC;
                          FC(IC)
                        })).catch((FC => {
                          console.error(`Game message ${CC} failed`, FC)
                        }))
                      }
                    } else {
                      const IC = yC(FC);
                      if (null === IC) return;
                      zC.e(375).then((() => zC(55717))).then((CC => {
                        let {
                          openSeasonPassRewardsCreditedPopup: FC
                        } = CC;
                        FC(IC)
                      })).catch((FC => {
                        console.error(`Game message ${CC} failed`, FC)
                      }))
                    }
      else(0, pC.e)() && Promise.all([zC.e(322), zC.e(317), zC.e(299)]).then((() => zC(45192))).then((CC => {
        let {
          achievementClientState: zC
        } = CC;
        zC.applyServerMessage(FC)
      })).catch((CC => {
        console.error("Achievements message failed", CC)
      }));
      else zC.e(374).then((() => zC(55710))).then((zC => {
        let {
          handleLobbyPromoMessage: IC
        } = zC;
        IC(CC, FC)
      })).catch((FC => {
        console.error(`Game message ${CC} failed`, FC)
      }));
      else iC.k.sp("showPetUi", FC);
      else iC.k.sp("WorldLinkedSchematic", FC);
      else iC.k.sp("codeBlockRun", FC);
      else iC.k.sp("worldCodeCallbackActivity", FC);
      else iC.k.sp("refetchCode")
    }
  },
  43246: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => wC,
      e: () => cC,
      i: () => yC,
      j: () => kC
    });
    var IC = zC(830);
    const wC = "Plugin|LobbyPromo|Offer",
      cC = "Plugin|LobbyPromo|Open",
      gC = "Plugin|LobbyPromo|Close",
      yC = "lobbyPromoShown";

    function kC(CC) {
      if (null === CC || "object" !== typeof CC) return null;
      const FC = CC.pack;
      return (0, IC.x)(FC) ? {
        pack: FC
      } : null
    }
  },
  43250: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      d: () => IC,
      e: () => yC
    });
    const IC = "Plugin|Achievements",
      wC = 8,
      cC = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function gC(CC) {
      return "object" === typeof CC && null !== CC && !Array.isArray(CC)
    }

    function yC(CC) {
      return gC(CC) && cC.includes(CC.achKind) ? CC : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  14520: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      g: () => gC,
      i: () => IC
    });
    const IC = "Plugin|RankBenefits|Popup",
      wC = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      cC = 32,
      gC = 4e3,
      yC = 200;

    function kC(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const {
        benefit: FC,
        titleKey: zC,
        textKey: IC,
        params: gC,
        lapsed: kC,
        textKeyNoPurchase: GC,
        details: vC,
        noteKey: pC,
        onlyWhereSold: nC,
        limitLine: MC
      } = CC;
      if (NC = FC, !wC.includes(NC) || "string" !== typeof zC || "string" !== typeof IC || "boolean" !== typeof kC) return null;
      var NC;
      const iC = {};
      if ("object" === typeof gC && null !== gC)
        for (const [wC, cC] of Object.entries(gC)) "string" !== typeof cC && "number" !== typeof cC || (iC[wC] = cC);
      const tC = Array.isArray(vC) ? vC.filter((CC => "string" === typeof CC)).slice(0, cC) : [];
      return {
        benefit: FC,
        titleKey: zC,
        textKey: IC,
        params: iC,
        lapsed: kC,
        ..."string" === typeof GC ? {
          textKeyNoPurchase: GC
        } : {},
        ...tC.length > 0 ? {
          details: tC
        } : {},
        ..."string" === typeof pC ? {
          noteKey: pC
        } : {},
        ...!0 === nC ? {
          onlyWhereSold: nC
        } : {},
        ..."string" === typeof MC && "" !== MC ? {
          limitLine: MC.slice(0, yC)
        } : {}
      }
    }
  },
  43239: (CC, FC, zC) => {
    function IC(CC) {
      return "error" === CC || "notStarted" === CC
    }
    zC.d(FC, {
      b: () => kC,
      f: () => yC,
      h: () => cC,
      k: () => gC,
      l: () => IC,
      o: () => wC
    });
    const wC = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      cC = "init";
    const gC = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      yC = "worldCodeCallbackActivity",
      kC = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);