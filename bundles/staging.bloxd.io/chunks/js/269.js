export const id = 269;
export const ids = [269];
export const modules = {
  43124: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      f: () => Rm,
      h: () => Fm,
      j: () => Bm,
      l: () => hm,
      p: () => km,
      r: () => Dm,
      v: () => am
    });
    var dm = Um(7555);
    let xm = !1;
    const Am = new Set;

    function Dm(mm) {
      if (mm !== xm) {
        xm = mm;
        for (const mm of Am) mm()
      }
    }

    function Bm(mm) {
      return Am.add(mm), () => {
        Am.delete(mm)
      }
    }

    function Pm() {
      return xm
    }
    const Lm = new Set;

    function Fm() {
      for (const mm of Lm) mm()
    }

    function hm(mm) {
      return Lm.add(mm), () => {
        Lm.delete(mm)
      }
    }
    let bm = null;

    function am(mm) {
      bm = mm
    }

    function km() {
      null !== bm ? bm() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Rm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return xm || (0, dm.i)(mm)
    }
  },
  43067: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      e: () => Am
    });
    let dm = [];

    function xm(mm) {
      dm.push(mm)
    }

    function Am() {
      for (let Hm = 0; Hm < dm.length; Hm++) try {
        dm[Hm]()
      } catch (mm) {
        console.error("Error in a game reset callback:", mm)
      }
      dm = []
    }
  },
  43282: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => sm,
      f: () => Nm,
      g: () => lm,
      i: () => Im
    });
    var dm = Um(43285),
      xm = Um(43289);
    const Am = "Plugin|SeasonPass|RewardsCredited",
      Dm = 40;
    const Bm = "Plugin|CreatorPurchases";
    var Pm = Um(14267),
      Lm = Um(43294),
      Fm = Um(5138),
      hm = Um(2704),
      bm = Um(1762),
      am = Um(43067),
      km = Um(17);
    let Rm = null;

    function lm(mm) {
      Rm = mm
    }

    function Im() {
      const mm = Rm;
      return Rm = null, mm
    }

    function Nm(mm) {
      return "refetchCode" === mm || mm === dm.f || mm === dm.c || "devDownloadJson" === mm || mm.startsWith("Plugin")
    }

    function sm(mm, Hm) {
      if ("refetchCode" !== mm)
        if (mm !== dm.f)
          if (mm !== dm.c)
            if ("Plugin|WorldBuilder|WorldLinked" !== mm)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== mm)
                if (mm !== xm.f && mm !== xm.h && mm !== xm.d)
                  if (mm !== Lm.f)
                    if (mm !== Am) {
                      if (mm === Bm) {
                        if (null === (0, bm.b)().websocketUrl) return;
                        let dm = !1;
                        return (0, am.b)((() => {
                          dm = !0
                        })), void Promise.all([Um.e(104), Um.e(103), Um.e(105), Um.e(101), Um.e(176)]).then((() => Um(55749))).then((mm => {
                          let {
                            onCreatorPurchaseGameMessage: Um
                          } = mm;
                          dm || Um(Hm)
                        })).catch((Um => {
                          console.error(`Game message ${mm} failed`, Um);
                          const xm = Hm;
                          dm || "prompt" !== xm.cpMsg || hm.gameBridge.send("answerCreatorPurchase", {
                            JB: xm.cpPromptId,
                            accepted: !1,
                            uB: 0
                          })
                        }))
                      }
                      if (mm !== Pm.g) Promise.all([Um.e(155), Um.e(148), Um.e(146)]).then((() => Um(55753))).then((Um => {
                        let {
                          runClientGameMessage: dm
                        } = Um;
                        dm(mm, Hm)
                      })).catch((Hm => {
                        console.error(`Game message ${mm} failed`, Hm)
                      }));
                      else {
                        const dm = (0, Pm.c)(Hm);
                        if (null === dm) return;
                        Um.e(267).then((() => Um(14261))).then((mm => {
                          let {
                            openRankBenefitPopup: Hm
                          } = mm;
                          Hm(dm)
                        })).catch((Hm => {
                          console.error(`Game message ${mm} failed`, Hm)
                        }))
                      }
                    } else {
                      const dm = function(mm) {
                        if (!Array.isArray(mm)) return null;
                        const Hm = mm.filter((mm => "string" === typeof(null === mm || void 0 === mm ? void 0 : mm.name) && "number" === typeof(null === mm || void 0 === mm ? void 0 : mm.amount))).slice(0, Dm).map((mm => {
                          let {
                            name: Hm,
                            amount: Um
                          } = mm;
                          return {
                            name: Hm,
                            amount: Um
                          }
                        }));
                        return Hm.length > 0 ? Hm : null
                      }(Hm);
                      if (null === dm) return;
                      Um.e(371).then((() => Um(55740))).then((mm => {
                        let {
                          openSeasonPassRewardsCreditedPopup: Hm
                        } = mm;
                        Hm(dm)
                      })).catch((Hm => {
                        console.error(`Game message ${mm} failed`, Hm)
                      }))
                    }
      else(0, Fm.d)() && Promise.all([Um.e(319), Um.e(314), Um.e(296)]).then((() => Um(45238))).then((mm => {
        let {
          achievementClientState: Um
        } = mm;
        Um.applyServerMessage(Hm)
      })).catch((mm => {
        console.error("Achievements message failed", mm)
      }));
      else Um.e(370).then((() => Um(55733))).then((Um => {
        let {
          handleLobbyPromoMessage: dm
        } = Um;
        dm(mm, Hm)
      })).catch((Hm => {
        console.error(`Game message ${mm} failed`, Hm)
      }));
      else km.l.Oh("showPetUi", Hm);
      else km.l.Oh("WorldLinkedSchematic", Hm);
      else km.l.Oh("codeBlockRun", Hm);
      else km.l.Oh("worldCodeCallbackActivity", Hm);
      else km.l.Oh("refetchCode")
    }
  },
  43289: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      f: () => xm,
      h: () => Am,
      i: () => Bm,
      k: () => Pm
    });
    var dm = Um(793);
    const xm = "Plugin|LobbyPromo|Offer",
      Am = "Plugin|LobbyPromo|Open",
      Dm = "Plugin|LobbyPromo|Close",
      Bm = "lobbyPromoShown";

    function Pm(mm) {
      if (null === mm || "object" !== typeof mm) return null;
      const Hm = mm.pack;
      return (0, dm.A)(Hm) ? {
        pack: Hm
      } : null
    }
  },
  43294: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      f: () => dm,
      j: () => Bm
    });
    const dm = "Plugin|Achievements",
      xm = 8,
      Am = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Dm(mm) {
      return "object" === typeof mm && null !== mm && !Array.isArray(mm)
    }

    function Bm(mm) {
      return Dm(mm) && Am.includes(mm.achKind) ? mm : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  14267: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      f: () => Dm,
      g: () => dm
    });
    const dm = "Plugin|RankBenefits|Popup",
      xm = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Am = 32,
      Dm = 4e3,
      Bm = 200;

    function Pm(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const {
        benefit: Hm,
        titleKey: Um,
        textKey: dm,
        params: Dm,
        lapsed: Pm,
        textKeyNoPurchase: Lm,
        details: Fm,
        noteKey: hm,
        onlyWhereSold: bm,
        limitLine: am
      } = mm;
      if (km = Hm, !xm.includes(km) || "string" !== typeof Um || "string" !== typeof dm || "boolean" !== typeof Pm) return null;
      var km;
      const Rm = {};
      if ("object" === typeof Dm && null !== Dm)
        for (const [xm, Am] of Object.entries(Dm)) "string" !== typeof Am && "number" !== typeof Am || (Rm[xm] = Am);
      const lm = Array.isArray(Fm) ? Fm.filter((mm => "string" === typeof mm)).slice(0, Am) : [];
      return {
        benefit: Hm,
        titleKey: Um,
        textKey: dm,
        params: Rm,
        lapsed: Pm,
        ..."string" === typeof Lm ? {
          textKeyNoPurchase: Lm
        } : {},
        ...lm.length > 0 ? {
          details: lm
        } : {},
        ..."string" === typeof hm ? {
          noteKey: hm
        } : {},
        ...!0 === bm ? {
          onlyWhereSold: bm
        } : {},
        ..."string" === typeof am && "" !== am ? {
          limitLine: am.slice(0, Bm)
        } : {}
      }
    }
  },
  43285: (mm, Hm, Um) => {
    function dm(mm) {
      return "error" === mm || "notStarted" === mm
    }
    Um.d(Hm, {
      c: () => Pm,
      f: () => Bm,
      j: () => Am,
      n: () => Dm,
      r: () => dm,
      u: () => xm
    });
    const xm = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      Am = "init";
    const Dm = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      Bm = "worldCodeCallbackActivity",
      Pm = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);