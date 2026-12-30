export const id = 271;
export const ids = [271];
export const modules = {
  42728: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      d: () => Vm,
      g: () => Km,
      i: () => gm,
      m: () => ym,
      n: () => bm,
      p: () => nm,
      t: () => Fm
    });
    var am = Qm(1557);
    let Xm = !1;
    const Om = new Set;

    function nm(mm) {
      if (mm !== Xm) {
        Xm = mm;
        for (const mm of Om) mm()
      }
    }

    function gm(mm) {
      return Om.add(mm), () => {
        Om.delete(mm)
      }
    }

    function Ym() {
      return Xm
    }
    const cm = new Set;

    function Km() {
      for (const mm of cm) mm()
    }

    function ym(mm) {
      return cm.add(mm), () => {
        cm.delete(mm)
      }
    }
    let em = null;

    function Fm(mm) {
      em = mm
    }

    function bm() {
      null !== em ? em() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Vm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Xm || (0, am.g)(mm)
    }
  },
  42654: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      c: () => Om
    });
    let am = [];

    function Xm(mm) {
      am.push(mm)
    }

    function Om() {
      for (let xm = 0; xm < am.length; xm++) try {
        am[xm]()
      } catch (mm) {
        console.error("Error in a game reset callback:", mm)
      }
      am = []
    }
  },
  42900: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => tm,
      e: () => Pm,
      h: () => Dm,
      k: () => um
    });
    var am = Qm(42906),
      Xm = Qm(42914);
    const Om = "Plugin|SeasonPass|RewardsCredited",
      nm = 40;
    const gm = "Plugin|CreatorPurchases";
    var Ym = Qm(14159),
      cm = Qm(42916),
      Km = Qm(5275),
      ym = Qm(2695),
      em = Qm(1747),
      Fm = Qm(42654),
      bm = Qm(23);
    let Vm = null;

    function Dm(mm) {
      Vm = mm
    }

    function um() {
      const mm = Vm;
      return Vm = null, mm
    }

    function Pm(mm) {
      return "refetchCode" === mm || mm === am.e || mm === am.b || "devDownloadJson" === mm || mm.startsWith("Plugin")
    }

    function tm(mm, xm) {
      if ("refetchCode" !== mm)
        if (mm !== am.e)
          if (mm !== am.b)
            if ("Plugin|WorldBuilder|WorldLinked" !== mm)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== mm)
                if (mm !== Xm.d && mm !== Xm.g && mm !== Xm.c)
                  if (mm !== cm.e)
                    if (mm !== Om) {
                      if (mm === gm) {
                        if (null === (0, em.e)().websocketUrl) return;
                        let am = !1;
                        return (0, Fm.b)((() => {
                          am = !0
                        })), void Promise.all([Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(177)]).then((() => Qm(55472))).then((mm => {
                          let {
                            onCreatorPurchaseGameMessage: Qm
                          } = mm;
                          am || Qm(xm)
                        })).catch((Qm => {
                          console.error(`Game message ${mm} failed`, Qm);
                          const Xm = xm;
                          am || "prompt" !== Xm.cpMsg || ym.gameBridge.send("answerCreatorPurchase", {
                            XY: Xm.cpPromptId,
                            accepted: !1,
                            OY: 0
                          })
                        }))
                      }
                      if (mm !== Ym.g) Promise.all([Qm.e(156), Qm.e(149), Qm.e(147)]).then((() => Qm(55474))).then((Qm => {
                        let {
                          runClientGameMessage: am
                        } = Qm;
                        am(mm, xm)
                      })).catch((xm => {
                        console.error(`Game message ${mm} failed`, xm)
                      }));
                      else {
                        const am = (0, Ym.b)(xm);
                        if (null === am) return;
                        Qm.e(269).then((() => Qm(14153))).then((mm => {
                          let {
                            openRankBenefitPopup: xm
                          } = mm;
                          xm(am)
                        })).catch((xm => {
                          console.error(`Game message ${mm} failed`, xm)
                        }))
                      }
                    } else {
                      const am = function(mm) {
                        if (!Array.isArray(mm)) return null;
                        const xm = mm.filter((mm => "string" === typeof(null === mm || void 0 === mm ? void 0 : mm.name) && "number" === typeof(null === mm || void 0 === mm ? void 0 : mm.amount))).slice(0, nm).map((mm => {
                          let {
                            name: xm,
                            amount: Qm
                          } = mm;
                          return {
                            name: xm,
                            amount: Qm
                          }
                        }));
                        return xm.length > 0 ? xm : null
                      }(xm);
                      if (null === am) return;
                      Qm.e(373).then((() => Qm(55466))).then((mm => {
                        let {
                          openSeasonPassRewardsCreditedPopup: xm
                        } = mm;
                        xm(am)
                      })).catch((xm => {
                        console.error(`Game message ${mm} failed`, xm)
                      }))
                    }
      else(0, Km.d)() && Promise.all([Qm.e(321), Qm.e(316), Qm.e(298)]).then((() => Qm(44834))).then((mm => {
        let {
          achievementClientState: Qm
        } = mm;
        Qm.applyServerMessage(xm)
      })).catch((mm => {
        console.error("Achievements message failed", mm)
      }));
      else Qm.e(372).then((() => Qm(55457))).then((Qm => {
        let {
          handleLobbyPromoMessage: am
        } = Qm;
        am(mm, xm)
      })).catch((xm => {
        console.error(`Game message ${mm} failed`, xm)
      }));
      else bm.k.LK("showPetUi", xm);
      else bm.k.LK("WorldLinkedSchematic", xm);
      else bm.k.LK("codeBlockRun", xm);
      else bm.k.LK("worldCodeCallbackActivity", xm);
      else bm.k.LK("refetchCode")
    }
  },
  42914: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      d: () => Xm,
      g: () => Om,
      h: () => gm,
      i: () => Ym
    });
    var am = Qm(729);
    const Xm = "Plugin|LobbyPromo|Offer",
      Om = "Plugin|LobbyPromo|Open",
      nm = "Plugin|LobbyPromo|Close",
      gm = "lobbyPromoShown";

    function Ym(mm) {
      if (null === mm || "object" !== typeof mm) return null;
      const xm = mm.pack;
      return (0, am.x)(xm) ? {
        pack: xm
      } : null
    }
  },
  42916: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      e: () => am,
      h: () => gm
    });
    const am = "Plugin|Achievements",
      Xm = 8,
      Om = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function nm(mm) {
      return "object" === typeof mm && null !== mm && !Array.isArray(mm)
    }

    function gm(mm) {
      return nm(mm) && Om.includes(mm.achKind) ? mm : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  14159: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      d: () => nm,
      g: () => am
    });
    const am = "Plugin|RankBenefits|Popup",
      Xm = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Om = 32,
      nm = 4e3,
      gm = 200;

    function Ym(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const {
        benefit: xm,
        titleKey: Qm,
        textKey: am,
        params: nm,
        lapsed: Ym,
        textKeyNoPurchase: cm,
        details: Km,
        noteKey: ym,
        onlyWhereSold: em,
        limitLine: Fm
      } = mm;
      if (bm = xm, !Xm.includes(bm) || "string" !== typeof Qm || "string" !== typeof am || "boolean" !== typeof Ym) return null;
      var bm;
      const Vm = {};
      if ("object" === typeof nm && null !== nm)
        for (const [Xm, Om] of Object.entries(nm)) "string" !== typeof Om && "number" !== typeof Om || (Vm[Xm] = Om);
      const Dm = Array.isArray(Km) ? Km.filter((mm => "string" === typeof mm)).slice(0, Om) : [];
      return {
        benefit: xm,
        titleKey: Qm,
        textKey: am,
        params: Vm,
        lapsed: Ym,
        ..."string" === typeof cm ? {
          textKeyNoPurchase: cm
        } : {},
        ...Dm.length > 0 ? {
          details: Dm
        } : {},
        ..."string" === typeof ym ? {
          noteKey: ym
        } : {},
        ...!0 === em ? {
          onlyWhereSold: em
        } : {},
        ..."string" === typeof Fm && "" !== Fm ? {
          limitLine: Fm.slice(0, gm)
        } : {}
      }
    }
  },
  42906: (mm, xm, Qm) => {
    function am(mm) {
      return "error" === mm || "notStarted" === mm
    }
    Qm.d(xm, {
      b: () => Ym,
      e: () => gm,
      h: () => Om,
      i: () => nm,
      m: () => am,
      p: () => Xm
    });
    const Xm = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      Om = "init";
    const nm = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      gm = "worldCodeCallbackActivity",
      Ym = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);