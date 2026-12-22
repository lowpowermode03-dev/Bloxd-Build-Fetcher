export const id = 263;
export const ids = [263];
export const modules = {
  42255: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      c: () => UF
    });
    let EF = [];

    function VF(FF) {
      EF.push(FF)
    }

    function UF() {
      for (let LF = 0; LF < EF.length; LF++) try {
        EF[LF]()
      } catch (FF) {
        console.error("Error in a game reset callback:", FF)
      }
      EF = []
    }
  },
  42586: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => QF,
      i: () => vF,
      j: () => eF,
      n: () => bF
    });
    var EF = yF(42588),
      VF = yF(42592);
    const UF = "Plugin|SeasonPass|RewardsCredited",
      ZF = 40;
    const pF = "Plugin|CreatorPurchases";
    var uF = yF(13477),
      HF = yF(42600),
      NF = yF(4430),
      rF = yF(2639),
      AF = yF(1765),
      CF = yF(42255),
      JF = yF(22);
    let GF = null;

    function eF(FF) {
      GF = FF
    }

    function bF() {
      const FF = GF;
      return GF = null, FF
    }

    function vF(FF) {
      return "refetchCode" === FF || FF === EF.h || FF === EF.e || "devDownloadJson" === FF || FF.startsWith("Plugin")
    }

    function QF(FF, LF) {
      if ("refetchCode" !== FF)
        if (FF !== EF.h)
          if (FF !== EF.e)
            if ("Plugin|WorldBuilder|WorldLinked" !== FF)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== FF)
                if (FF !== VF.d && FF !== VF.h && FF !== VF.c)
                  if (FF !== HF.f)
                    if (FF !== UF) {
                      if (FF === pF) {
                        if (null === (0, AF.b)().websocketUrl) return;
                        let EF = !1;
                        return (0, CF.b)((() => {
                          EF = !0
                        })), void Promise.all([yF.e(102), yF.e(101), yF.e(103), yF.e(99), yF.e(173)]).then((() => yF(54963))).then((FF => {
                          let {
                            onCreatorPurchaseGameMessage: yF
                          } = FF;
                          EF || yF(LF)
                        })).catch((yF => {
                          console.error(`Game message ${FF} failed`, yF);
                          const VF = LF;
                          EF || "prompt" !== VF.cpMsg || rF.gameBridge.send("answerCreatorPurchase", {
                            qp: VF.cpPromptId,
                            accepted: !1,
                            gp: 0
                          })
                        }))
                      }
                      if (FF !== uF.g) Promise.all([yF.e(151), yF.e(147), yF.e(145)]).then((() => yF(54967))).then((yF => {
                        let {
                          runClientGameMessage: EF
                        } = yF;
                        EF(FF, LF)
                      })).catch((LF => {
                        console.error(`Game message ${FF} failed`, LF)
                      }));
                      else {
                        const EF = (0, uF.c)(LF);
                        if (null === EF) return;
                        yF.e(261).then((() => yF(13470))).then((FF => {
                          let {
                            openRankBenefitPopup: LF
                          } = FF;
                          LF(EF)
                        })).catch((LF => {
                          console.error(`Game message ${FF} failed`, LF)
                        }))
                      }
                    } else {
                      const EF = function(FF) {
                        if (!Array.isArray(FF)) return null;
                        const LF = FF.filter((FF => "string" === typeof(null === FF || void 0 === FF ? void 0 : FF.name) && "number" === typeof(null === FF || void 0 === FF ? void 0 : FF.amount))).slice(0, ZF).map((FF => {
                          let {
                            name: LF,
                            amount: yF
                          } = FF;
                          return {
                            name: LF,
                            amount: yF
                          }
                        }));
                        return LF.length > 0 ? LF : null
                      }(LF);
                      if (null === EF) return;
                      yF.e(366).then((() => yF(54959))).then((FF => {
                        let {
                          openSeasonPassRewardsCreditedPopup: LF
                        } = FF;
                        LF(EF)
                      })).catch((LF => {
                        console.error(`Game message ${FF} failed`, LF)
                      }))
                    }
      else(0, NF.b)() && Promise.all([yF.e(314), yF.e(308), yF.e(293)]).then((() => yF(44512))).then((FF => {
        let {
          achievementClientState: yF
        } = FF;
        yF.applyServerMessage(LF)
      })).catch((FF => {
        console.error("Achievements message failed", FF)
      }));
      else yF.e(365).then((() => yF(54952))).then((yF => {
        let {
          handleLobbyPromoMessage: EF
        } = yF;
        EF(FF, LF)
      })).catch((LF => {
        console.error(`Game message ${FF} failed`, LF)
      }));
      else JF.j.Hr("showPetUi", LF);
      else JF.j.Hr("WorldLinkedSchematic", LF);
      else JF.j.Hr("codeBlockRun", LF);
      else JF.j.Hr("worldCodeCallbackActivity", LF);
      else JF.j.Hr("refetchCode")
    }
  },
  42592: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      d: () => VF,
      h: () => UF,
      j: () => pF,
      n: () => uF
    });
    var EF = yF(727);
    const VF = "Plugin|LobbyPromo|Offer",
      UF = "Plugin|LobbyPromo|Open",
      ZF = "Plugin|LobbyPromo|Close",
      pF = "lobbyPromoShown";

    function uF(FF) {
      if (null === FF || "object" !== typeof FF) return null;
      const LF = FF.pack;
      return (0, EF.C)(LF) ? {
        pack: LF
      } : null
    }
  },
  42600: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      f: () => EF,
      j: () => pF
    });
    const EF = "Plugin|Achievements",
      VF = 8,
      UF = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function ZF(FF) {
      return "object" === typeof FF && null !== FF && !Array.isArray(FF)
    }

    function pF(FF) {
      return ZF(FF) && UF.includes(FF.achKind) ? FF : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13477: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      d: () => ZF,
      g: () => EF
    });
    const EF = "Plugin|RankBenefits|Popup",
      VF = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      UF = 32,
      ZF = 4e3,
      pF = 200;

    function uF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const {
        benefit: LF,
        titleKey: yF,
        textKey: EF,
        params: ZF,
        lapsed: uF,
        textKeyNoPurchase: HF,
        details: NF,
        noteKey: rF,
        onlyWhereSold: AF,
        limitLine: CF
      } = FF;
      if (JF = LF, !VF.includes(JF) || "string" !== typeof yF || "string" !== typeof EF || "boolean" !== typeof uF) return null;
      var JF;
      const GF = {};
      if ("object" === typeof ZF && null !== ZF)
        for (const [VF, UF] of Object.entries(ZF)) "string" !== typeof UF && "number" !== typeof UF || (GF[VF] = UF);
      const eF = Array.isArray(NF) ? NF.filter((FF => "string" === typeof FF)).slice(0, UF) : [];
      return {
        benefit: LF,
        titleKey: yF,
        textKey: EF,
        params: GF,
        lapsed: uF,
        ..."string" === typeof HF ? {
          textKeyNoPurchase: HF
        } : {},
        ...eF.length > 0 ? {
          details: eF
        } : {},
        ..."string" === typeof rF ? {
          noteKey: rF
        } : {},
        ...!0 === AF ? {
          onlyWhereSold: AF
        } : {},
        ..."string" === typeof CF && "" !== CF ? {
          limitLine: CF.slice(0, pF)
        } : {}
      }
    }
  },
  42588: (FF, LF, yF) => {
    function EF(FF) {
      return "error" === FF || "notStarted" === FF
    }
    yF.d(LF, {
      e: () => uF,
      h: () => pF,
      i: () => UF,
      l: () => ZF,
      n: () => EF,
      r: () => VF
    });
    const VF = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      UF = "init";
    const ZF = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      pF = "worldCodeCallbackActivity",
      uF = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);