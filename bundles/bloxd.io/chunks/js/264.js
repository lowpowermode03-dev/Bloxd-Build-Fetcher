export const id = 264;
export const ids = [264];
export const modules = {
  42162: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      f: () => lV
    });
    let kV = [];

    function iV(VV) {
      kV.push(VV)
    }

    function lV() {
      for (let GV = 0; GV < kV.length; GV++) try {
        kV[GV]()
      } catch (VV) {
        console.error("Error in a game reset callback:", VV)
      }
      kV = []
    }
  },
  42489: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => wV,
      e: () => YV,
      h: () => eV,
      i: () => gV
    });
    var kV = FV(42491),
      iV = FV(42499);
    const lV = "Plugin|SeasonPass|RewardsCredited",
      fV = 40;
    const KV = "Plugin|CreatorPurchases";
    var yV = FV(13524),
      IV = FV(42505),
      dV = FV(4503),
      XV = FV(2645),
      MV = FV(1837),
      LV = FV(42162),
      jV = FV(27);
    let RV = null;

    function eV(VV) {
      RV = VV
    }

    function gV() {
      const VV = RV;
      return RV = null, VV
    }

    function YV(VV) {
      return "refetchCode" === VV || VV === kV.h || VV === kV.e || "devDownloadJson" === VV || VV.startsWith("Plugin")
    }

    function wV(VV, GV) {
      if ("refetchCode" !== VV)
        if (VV !== kV.h)
          if (VV !== kV.e)
            if ("Plugin|WorldBuilder|WorldLinked" !== VV)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== VV)
                if (VV !== iV.h && VV !== iV.l && VV !== iV.e)
                  if (VV !== IV.h)
                    if (VV !== lV) {
                      if (VV === KV) {
                        if (null === (0, MV.b)().websocketUrl) return;
                        let kV = !1;
                        return (0, LV.d)((() => {
                          kV = !0
                        })), void Promise.all([FV.e(102), FV.e(101), FV.e(103), FV.e(99), FV.e(174)]).then((() => FV(54804))).then((VV => {
                          let {
                            onCreatorPurchaseGameMessage: FV
                          } = VV;
                          kV || FV(GV)
                        })).catch((FV => {
                          console.error(`Game message ${VV} failed`, FV);
                          const iV = GV;
                          kV || "prompt" !== iV.cpMsg || XV.gameBridge.send("answerCreatorPurchase", {
                            xK: iV.cpPromptId,
                            accepted: !1,
                            sK: 0
                          })
                        }))
                      }
                      if (VV !== yV.j) Promise.all([FV.e(153), FV.e(149), FV.e(146)]).then((() => FV(54809))).then((FV => {
                        let {
                          runClientGameMessage: kV
                        } = FV;
                        kV(VV, GV)
                      })).catch((GV => {
                        console.error(`Game message ${VV} failed`, GV)
                      }));
                      else {
                        const kV = (0, yV.d)(GV);
                        if (null === kV) return;
                        FV.e(262).then((() => FV(13515))).then((VV => {
                          let {
                            openRankBenefitPopup: GV
                          } = VV;
                          GV(kV)
                        })).catch((GV => {
                          console.error(`Game message ${VV} failed`, GV)
                        }))
                      }
                    } else {
                      const kV = function(VV) {
                        if (!Array.isArray(VV)) return null;
                        const GV = VV.filter((VV => "string" === typeof(null === VV || void 0 === VV ? void 0 : VV.name) && "number" === typeof(null === VV || void 0 === VV ? void 0 : VV.amount))).slice(0, fV).map((VV => {
                          let {
                            name: GV,
                            amount: FV
                          } = VV;
                          return {
                            name: GV,
                            amount: FV
                          }
                        }));
                        return GV.length > 0 ? GV : null
                      }(GV);
                      if (null === kV) return;
                      FV.e(365).then((() => FV(54802))).then((VV => {
                        let {
                          openSeasonPassRewardsCreditedPopup: GV
                        } = VV;
                        GV(kV)
                      })).catch((GV => {
                        console.error(`Game message ${VV} failed`, GV)
                      }))
                    }
      else(0, dV.d)() && Promise.all([FV.e(313), FV.e(307), FV.e(292)]).then((() => FV(44411))).then((VV => {
        let {
          achievementClientState: FV
        } = VV;
        FV.applyServerMessage(GV)
      })).catch((VV => {
        console.error("Achievements message failed", VV)
      }));
      else FV.e(364).then((() => FV(54799))).then((FV => {
        let {
          handleLobbyPromoMessage: kV
        } = FV;
        kV(VV, GV)
      })).catch((GV => {
        console.error(`Game message ${VV} failed`, GV)
      }));
      else jV.i.wX("showPetUi", GV);
      else jV.i.wX("WorldLinkedSchematic", GV);
      else jV.i.wX("codeBlockRun", GV);
      else jV.i.wX("worldCodeCallbackActivity", GV);
      else jV.i.wX("refetchCode")
    }
  },
  42499: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      h: () => iV,
      l: () => lV,
      o: () => KV,
      q: () => yV
    });
    var kV = FV(799);
    const iV = "Plugin|LobbyPromo|Offer",
      lV = "Plugin|LobbyPromo|Open",
      fV = "Plugin|LobbyPromo|Close",
      KV = "lobbyPromoShown";

    function yV(VV) {
      if (null === VV || "object" !== typeof VV) return null;
      const GV = VV.pack;
      return (0, kV.F)(GV) ? {
        pack: GV
      } : null
    }
  },
  42505: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      h: () => kV,
      l: () => KV
    });
    const kV = "Plugin|Achievements",
      iV = 8,
      lV = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function fV(VV) {
      return "object" === typeof VV && null !== VV && !Array.isArray(VV)
    }

    function KV(VV) {
      return fV(VV) && lV.includes(VV.achKind) ? VV : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13524: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      g: () => fV,
      j: () => kV
    });
    const kV = "Plugin|RankBenefits|Popup",
      iV = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      lV = 32,
      fV = 4e3,
      KV = 200;

    function yV(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const {
        benefit: GV,
        titleKey: FV,
        textKey: kV,
        params: fV,
        lapsed: yV,
        textKeyNoPurchase: IV,
        details: dV,
        noteKey: XV,
        onlyWhereSold: MV,
        limitLine: LV
      } = VV;
      if (jV = GV, !iV.includes(jV) || "string" !== typeof FV || "string" !== typeof kV || "boolean" !== typeof yV) return null;
      var jV;
      const RV = {};
      if ("object" === typeof fV && null !== fV)
        for (const [iV, lV] of Object.entries(fV)) "string" !== typeof lV && "number" !== typeof lV || (RV[iV] = lV);
      const eV = Array.isArray(dV) ? dV.filter((VV => "string" === typeof VV)).slice(0, lV) : [];
      return {
        benefit: GV,
        titleKey: FV,
        textKey: kV,
        params: RV,
        lapsed: yV,
        ..."string" === typeof IV ? {
          textKeyNoPurchase: IV
        } : {},
        ...eV.length > 0 ? {
          details: eV
        } : {},
        ..."string" === typeof XV ? {
          noteKey: XV
        } : {},
        ...!0 === MV ? {
          onlyWhereSold: MV
        } : {},
        ..."string" === typeof LV && "" !== LV ? {
          limitLine: LV.slice(0, KV)
        } : {}
      }
    }
  },
  42491: (VV, GV, FV) => {
    function kV(VV) {
      return "error" === VV || "notStarted" === VV
    }
    FV.d(GV, {
      e: () => yV,
      h: () => KV,
      i: () => lV,
      k: () => fV,
      n: () => kV,
      q: () => iV
    });
    const iV = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      lV = "init";
    const fV = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      KV = "worldCodeCallbackActivity",
      yV = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);