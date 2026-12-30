export const id = 269;
export const ids = [269];
export const modules = {
  42792: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      h: () => tK,
      i: () => WK,
      j: () => VK,
      k: () => UK,
      m: () => jK,
      n: () => XK,
      r: () => sK
    });
    var pK = iK(7609);
    let aK = !1;
    const AK = new Set;

    function XK(KK) {
      if (KK !== aK) {
        aK = KK;
        for (const KK of AK) KK()
      }
    }

    function VK(KK) {
      return AK.add(KK), () => {
        AK.delete(KK)
      }
    }

    function rK() {
      return aK
    }
    const QK = new Set;

    function WK() {
      for (const KK of QK) KK()
    }

    function UK(KK) {
      return QK.add(KK), () => {
        QK.delete(KK)
      }
    }
    let vK = null;

    function sK(KK) {
      vK = KK
    }

    function jK() {
      null !== vK ? vK() : console.warn("Chat button tapped with no chat box mounted")
    }

    function tK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return aK || (0, pK.f)(KK)
    }
  },
  42725: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => AK
    });
    let pK = [];

    function aK(KK) {
      pK.push(KK)
    }

    function AK() {
      for (let wK = 0; wK < pK.length; wK++) try {
        pK[wK]()
      } catch (KK) {
        console.error("Error in a game reset callback:", KK)
      }
      pK = []
    }
  },
  42936: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => uK,
      h: () => PK,
      j: () => RK,
      k: () => cK
    });
    var pK = iK(42943),
      aK = iK(42947);
    const AK = "Plugin|SeasonPass|RewardsCredited",
      XK = 40;
    const VK = "Plugin|CreatorPurchases";
    var rK = iK(14438),
      QK = iK(42949),
      WK = iK(5217),
      UK = iK(2742),
      vK = iK(1787),
      sK = iK(42725),
      jK = iK(29);
    let tK = null;

    function RK(KK) {
      tK = KK
    }

    function cK() {
      const KK = tK;
      return tK = null, KK
    }

    function PK(KK) {
      return "refetchCode" === KK || KK === pK.e || KK === pK.b || "devDownloadJson" === KK || KK.startsWith("Plugin")
    }

    function uK(KK, wK) {
      if ("refetchCode" !== KK)
        if (KK !== pK.e)
          if (KK !== pK.b)
            if ("Plugin|WorldBuilder|WorldLinked" !== KK)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== KK)
                if (KK !== aK.c && KK !== aK.f && KK !== aK.b)
                  if (KK !== QK.f)
                    if (KK !== AK) {
                      if (KK === VK) {
                        if (null === (0, vK.b)().websocketUrl) return;
                        let pK = !1;
                        return (0, sK.b)((() => {
                          pK = !0
                        })), void Promise.all([iK.e(104), iK.e(103), iK.e(105), iK.e(101), iK.e(176)]).then((() => iK(55669))).then((KK => {
                          let {
                            onCreatorPurchaseGameMessage: iK
                          } = KK;
                          pK || iK(wK)
                        })).catch((iK => {
                          console.error(`Game message ${KK} failed`, iK);
                          const aK = wK;
                          pK || "prompt" !== aK.cpMsg || UK.gameBridge.send("answerCreatorPurchase", {
                            gV: aK.cpPromptId,
                            accepted: !1,
                            IV: 0
                          })
                        }))
                      }
                      if (KK !== rK.j) Promise.all([iK.e(155), iK.e(148), iK.e(146)]).then((() => iK(55673))).then((iK => {
                        let {
                          runClientGameMessage: pK
                        } = iK;
                        pK(KK, wK)
                      })).catch((wK => {
                        console.error(`Game message ${KK} failed`, wK)
                      }));
                      else {
                        const pK = (0, rK.e)(wK);
                        if (null === pK) return;
                        iK.e(267).then((() => iK(14434))).then((KK => {
                          let {
                            openRankBenefitPopup: wK
                          } = KK;
                          wK(pK)
                        })).catch((wK => {
                          console.error(`Game message ${KK} failed`, wK)
                        }))
                      }
                    } else {
                      const pK = function(KK) {
                        if (!Array.isArray(KK)) return null;
                        const wK = KK.filter((KK => "string" === typeof(null === KK || void 0 === KK ? void 0 : KK.name) && "number" === typeof(null === KK || void 0 === KK ? void 0 : KK.amount))).slice(0, XK).map((KK => {
                          let {
                            name: wK,
                            amount: iK
                          } = KK;
                          return {
                            name: wK,
                            amount: iK
                          }
                        }));
                        return wK.length > 0 ? wK : null
                      }(wK);
                      if (null === pK) return;
                      iK.e(371).then((() => iK(55662))).then((KK => {
                        let {
                          openSeasonPassRewardsCreditedPopup: wK
                        } = KK;
                        wK(pK)
                      })).catch((wK => {
                        console.error(`Game message ${KK} failed`, wK)
                      }))
                    }
      else(0, WK.c)() && Promise.all([iK.e(319), iK.e(314), iK.e(296)]).then((() => iK(44918))).then((KK => {
        let {
          achievementClientState: iK
        } = KK;
        iK.applyServerMessage(wK)
      })).catch((KK => {
        console.error("Achievements message failed", KK)
      }));
      else iK.e(370).then((() => iK(55654))).then((iK => {
        let {
          handleLobbyPromoMessage: pK
        } = iK;
        pK(KK, wK)
      })).catch((wK => {
        console.error(`Game message ${KK} failed`, wK)
      }));
      else jK.m.OU("showPetUi", wK);
      else jK.m.OU("WorldLinkedSchematic", wK);
      else jK.m.OU("codeBlockRun", wK);
      else jK.m.OU("worldCodeCallbackActivity", wK);
      else jK.m.OU("refetchCode")
    }
  },
  42947: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      c: () => aK,
      f: () => AK,
      i: () => VK,
      k: () => rK
    });
    var pK = iK(722);
    const aK = "Plugin|LobbyPromo|Offer",
      AK = "Plugin|LobbyPromo|Open",
      XK = "Plugin|LobbyPromo|Close",
      VK = "lobbyPromoShown";

    function rK(KK) {
      if (null === KK || "object" !== typeof KK) return null;
      const wK = KK.pack;
      return (0, pK.J)(wK) ? {
        pack: wK
      } : null
    }
  },
  42949: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      f: () => pK,
      i: () => VK
    });
    const pK = "Plugin|Achievements",
      aK = 8,
      AK = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function XK(KK) {
      return "object" === typeof KK && null !== KK && !Array.isArray(KK)
    }

    function VK(KK) {
      return XK(KK) && AK.includes(KK.achKind) ? KK : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  14438: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      h: () => XK,
      j: () => pK
    });
    const pK = "Plugin|RankBenefits|Popup",
      aK = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      AK = 32,
      XK = 4e3,
      VK = 200;

    function rK(KK) {
      if ("object" !== typeof KK || null === KK) return null;
      const {
        benefit: wK,
        titleKey: iK,
        textKey: pK,
        params: XK,
        lapsed: rK,
        textKeyNoPurchase: QK,
        details: WK,
        noteKey: UK,
        onlyWhereSold: vK,
        limitLine: sK
      } = KK;
      if (jK = wK, !aK.includes(jK) || "string" !== typeof iK || "string" !== typeof pK || "boolean" !== typeof rK) return null;
      var jK;
      const tK = {};
      if ("object" === typeof XK && null !== XK)
        for (const [aK, AK] of Object.entries(XK)) "string" !== typeof AK && "number" !== typeof AK || (tK[aK] = AK);
      const RK = Array.isArray(WK) ? WK.filter((KK => "string" === typeof KK)).slice(0, AK) : [];
      return {
        benefit: wK,
        titleKey: iK,
        textKey: pK,
        params: tK,
        lapsed: rK,
        ..."string" === typeof QK ? {
          textKeyNoPurchase: QK
        } : {},
        ...RK.length > 0 ? {
          details: RK
        } : {},
        ..."string" === typeof UK ? {
          noteKey: UK
        } : {},
        ...!0 === vK ? {
          onlyWhereSold: vK
        } : {},
        ..."string" === typeof sK && "" !== sK ? {
          limitLine: sK.slice(0, VK)
        } : {}
      }
    }
  },
  42943: (KK, wK, iK) => {
    function pK(KK) {
      return "error" === KK || "notStarted" === KK
    }
    iK.d(wK, {
      b: () => rK,
      e: () => VK,
      g: () => AK,
      k: () => XK,
      o: () => pK,
      s: () => aK
    });
    const aK = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      AK = "init";
    const XK = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      VK = "worldCodeCallbackActivity",
      rK = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);