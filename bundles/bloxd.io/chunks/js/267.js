export const id = 267;
export const ids = [267];
export const modules = {
  42852: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      d: () => uZ,
      h: () => gZ,
      i: () => yZ,
      l: () => IZ,
      o: () => vZ,
      p: () => pZ,
      s: () => KZ
    });
    var aZ = QZ(7364);
    let sZ = !1;
    const GZ = new Set;

    function pZ(ZZ) {
      if (ZZ !== sZ) {
        sZ = ZZ;
        for (const ZZ of GZ) ZZ()
      }
    }

    function yZ(ZZ) {
      return GZ.add(ZZ), () => {
        GZ.delete(ZZ)
      }
    }

    function rZ() {
      return sZ
    }
    const NZ = new Set;

    function gZ() {
      for (const ZZ of NZ) ZZ()
    }

    function IZ(ZZ) {
      return NZ.add(ZZ), () => {
        NZ.delete(ZZ)
      }
    }
    let CZ = null;

    function KZ(ZZ) {
      CZ = ZZ
    }

    function vZ() {
      null !== CZ ? CZ() : console.warn("Chat button tapped with no chat box mounted")
    }

    function uZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return sZ || (0, aZ.k)(ZZ)
    }
  },
  42790: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      g: () => GZ
    });
    let aZ = [];

    function sZ(ZZ) {
      aZ.push(ZZ)
    }

    function GZ() {
      for (let fZ = 0; fZ < aZ.length; fZ++) try {
        aZ[fZ]()
      } catch (ZZ) {
        console.error("Error in a game reset callback:", ZZ)
      }
      aZ = []
    }
  },
  43028: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => oZ,
      g: () => hZ,
      i: () => qZ,
      l: () => zZ
    });
    var aZ = QZ(43030),
      sZ = QZ(43037);
    const GZ = "Plugin|SeasonPass|RewardsCredited",
      pZ = 40;
    const yZ = "Plugin|CreatorPurchases";
    var rZ = QZ(14001),
      NZ = QZ(43044),
      gZ = QZ(4783),
      IZ = QZ(2637),
      CZ = QZ(1756),
      KZ = QZ(42790),
      vZ = QZ(23);
    let uZ = null;

    function qZ(ZZ) {
      uZ = ZZ
    }

    function zZ() {
      const ZZ = uZ;
      return uZ = null, ZZ
    }

    function hZ(ZZ) {
      return "refetchCode" === ZZ || ZZ === aZ.f || ZZ === aZ.b || "devDownloadJson" === ZZ || ZZ.startsWith("Plugin")
    }

    function oZ(ZZ, fZ) {
      if ("refetchCode" !== ZZ)
        if (ZZ !== aZ.f)
          if (ZZ !== aZ.b)
            if ("Plugin|WorldBuilder|WorldLinked" !== ZZ)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== ZZ)
                if (ZZ !== sZ.f && ZZ !== sZ.g && ZZ !== sZ.e)
                  if (ZZ !== NZ.f)
                    if (ZZ !== GZ) {
                      if (ZZ === yZ) {
                        if (null === (0, CZ.e)().websocketUrl) return;
                        let aZ = !1;
                        return (0, KZ.d)((() => {
                          aZ = !0
                        })), void Promise.all([QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(175)]).then((() => QZ(55485))).then((ZZ => {
                          let {
                            onCreatorPurchaseGameMessage: QZ
                          } = ZZ;
                          aZ || QZ(fZ)
                        })).catch((QZ => {
                          console.error(`Game message ${ZZ} failed`, QZ);
                          const sZ = fZ;
                          aZ || "prompt" !== sZ.cpMsg || IZ.gameBridge.send("answerCreatorPurchase", {
                            tp: sZ.cpPromptId,
                            accepted: !1,
                            Hp: 0
                          })
                        }))
                      }
                      if (ZZ !== rZ.h) Promise.all([QZ.e(154), QZ.e(147), QZ.e(145)]).then((() => QZ(55492))).then((QZ => {
                        let {
                          runClientGameMessage: aZ
                        } = QZ;
                        aZ(ZZ, fZ)
                      })).catch((fZ => {
                        console.error(`Game message ${ZZ} failed`, fZ)
                      }));
                      else {
                        const aZ = (0, rZ.d)(fZ);
                        if (null === aZ) return;
                        QZ.e(265).then((() => QZ(13991))).then((ZZ => {
                          let {
                            openRankBenefitPopup: fZ
                          } = ZZ;
                          fZ(aZ)
                        })).catch((fZ => {
                          console.error(`Game message ${ZZ} failed`, fZ)
                        }))
                      }
                    } else {
                      const aZ = function(ZZ) {
                        if (!Array.isArray(ZZ)) return null;
                        const fZ = ZZ.filter((ZZ => "string" === typeof(null === ZZ || void 0 === ZZ ? void 0 : ZZ.name) && "number" === typeof(null === ZZ || void 0 === ZZ ? void 0 : ZZ.amount))).slice(0, pZ).map((ZZ => {
                          let {
                            name: fZ,
                            amount: QZ
                          } = ZZ;
                          return {
                            name: fZ,
                            amount: QZ
                          }
                        }));
                        return fZ.length > 0 ? fZ : null
                      }(fZ);
                      if (null === aZ) return;
                      QZ.e(367).then((() => QZ(55481))).then((ZZ => {
                        let {
                          openSeasonPassRewardsCreditedPopup: fZ
                        } = ZZ;
                        fZ(aZ)
                      })).catch((fZ => {
                        console.error(`Game message ${ZZ} failed`, fZ)
                      }))
                    }
      else(0, gZ.b)() && Promise.all([QZ.e(316), QZ.e(310), QZ.e(294)]).then((() => QZ(44959))).then((ZZ => {
        let {
          achievementClientState: QZ
        } = ZZ;
        QZ.applyServerMessage(fZ)
      })).catch((ZZ => {
        console.error("Achievements message failed", ZZ)
      }));
      else QZ.e(366).then((() => QZ(55478))).then((QZ => {
        let {
          handleLobbyPromoMessage: aZ
        } = QZ;
        aZ(ZZ, fZ)
      })).catch((fZ => {
        console.error(`Game message ${ZZ} failed`, fZ)
      }));
      else vZ.l.jI("showPetUi", fZ);
      else vZ.l.jI("WorldLinkedSchematic", fZ);
      else vZ.l.jI("codeBlockRun", fZ);
      else vZ.l.jI("worldCodeCallbackActivity", fZ);
      else vZ.l.jI("refetchCode")
    }
  },
  43037: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      f: () => sZ,
      g: () => GZ,
      j: () => yZ,
      l: () => rZ
    });
    var aZ = QZ(764);
    const sZ = "Plugin|LobbyPromo|Offer",
      GZ = "Plugin|LobbyPromo|Open",
      pZ = "Plugin|LobbyPromo|Close",
      yZ = "lobbyPromoShown";

    function rZ(ZZ) {
      if (null === ZZ || "object" !== typeof ZZ) return null;
      const fZ = ZZ.pack;
      return (0, aZ.B)(fZ) ? {
        pack: fZ
      } : null
    }
  },
  43044: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      f: () => aZ,
      j: () => yZ
    });
    const aZ = "Plugin|Achievements",
      sZ = 8,
      GZ = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function pZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ && !Array.isArray(ZZ)
    }

    function yZ(ZZ) {
      return pZ(ZZ) && GZ.includes(ZZ.achKind) ? ZZ : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  14001: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      g: () => pZ,
      h: () => aZ
    });
    const aZ = "Plugin|RankBenefits|Popup",
      sZ = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      GZ = 32,
      pZ = 4e3,
      yZ = 200;

    function rZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ) return null;
      const {
        benefit: fZ,
        titleKey: QZ,
        textKey: aZ,
        params: pZ,
        lapsed: rZ,
        textKeyNoPurchase: NZ,
        details: gZ,
        noteKey: IZ,
        onlyWhereSold: CZ,
        limitLine: KZ
      } = ZZ;
      if (vZ = fZ, !sZ.includes(vZ) || "string" !== typeof QZ || "string" !== typeof aZ || "boolean" !== typeof rZ) return null;
      var vZ;
      const uZ = {};
      if ("object" === typeof pZ && null !== pZ)
        for (const [sZ, GZ] of Object.entries(pZ)) "string" !== typeof GZ && "number" !== typeof GZ || (uZ[sZ] = GZ);
      const qZ = Array.isArray(gZ) ? gZ.filter((ZZ => "string" === typeof ZZ)).slice(0, GZ) : [];
      return {
        benefit: fZ,
        titleKey: QZ,
        textKey: aZ,
        params: uZ,
        lapsed: rZ,
        ..."string" === typeof NZ ? {
          textKeyNoPurchase: NZ
        } : {},
        ...qZ.length > 0 ? {
          details: qZ
        } : {},
        ..."string" === typeof IZ ? {
          noteKey: IZ
        } : {},
        ...!0 === CZ ? {
          onlyWhereSold: CZ
        } : {},
        ..."string" === typeof KZ && "" !== KZ ? {
          limitLine: KZ.slice(0, yZ)
        } : {}
      }
    }
  },
  43030: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return "error" === ZZ || "notStarted" === ZZ
    }
    QZ.d(fZ, {
      b: () => rZ,
      f: () => yZ,
      i: () => GZ,
      j: () => pZ,
      n: () => aZ,
      p: () => sZ
    });
    const sZ = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      GZ = "init";
    const pZ = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      yZ = "worldCodeCallbackActivity",
      rZ = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);