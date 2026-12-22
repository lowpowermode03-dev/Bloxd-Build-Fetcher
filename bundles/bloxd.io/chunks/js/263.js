export const id = 263;
export const ids = [263];
export const modules = {
  42122: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => ck
    });
    let Qk = [];

    function hk(kk) {
      Qk.push(kk)
    }

    function ck() {
      for (let mk = 0; mk < Qk.length; mk++) try {
        Qk[mk]()
      } catch (kk) {
        console.error("Error in a game reset callback:", kk)
      }
      Qk = []
    }
  },
  42489: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => pk,
      f: () => lk,
      i: () => Uk,
      k: () => gk
    });
    var Qk = Gk(42496),
      hk = Gk(42502);
    const ck = "Plugin|SeasonPass|RewardsCredited",
      xk = 40;
    const Hk = "Plugin|CreatorPurchases";
    var Jk = Gk(13502),
      dk = Gk(42511),
      Zk = Gk(4466),
      jk = Gk(2579),
      Mk = Gk(1724),
      nk = Gk(42122),
      ek = Gk(27);
    let Xk = null;

    function Uk(kk) {
      Xk = kk
    }

    function gk() {
      const kk = Xk;
      return Xk = null, kk
    }

    function lk(kk) {
      return "refetchCode" === kk || kk === Qk.f || kk === Qk.e || "devDownloadJson" === kk || kk.startsWith("Plugin")
    }

    function pk(kk, mk) {
      if ("refetchCode" !== kk)
        if (kk !== Qk.f)
          if (kk !== Qk.e)
            if ("Plugin|WorldBuilder|WorldLinked" !== kk)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== kk)
                if (kk !== hk.e && kk !== hk.i && kk !== hk.c)
                  if (kk !== dk.h)
                    if (kk !== ck) {
                      if (kk === Hk) {
                        if (null === (0, Mk.c)().websocketUrl) return;
                        let Qk = !1;
                        return (0, nk.d)((() => {
                          Qk = !0
                        })), void Promise.all([Gk.e(102), Gk.e(101), Gk.e(103), Gk.e(99), Gk.e(173)]).then((() => Gk(54944))).then((kk => {
                          let {
                            onCreatorPurchaseGameMessage: Gk
                          } = kk;
                          Qk || Gk(mk)
                        })).catch((Gk => {
                          console.error(`Game message ${kk} failed`, Gk);
                          const hk = mk;
                          Qk || "prompt" !== hk.cpMsg || jk.gameBridge.send("answerCreatorPurchase", {
                            VH: hk.cpPromptId,
                            accepted: !1,
                            zH: 0
                          })
                        }))
                      }
                      if (kk !== Jk.f) Promise.all([Gk.e(151), Gk.e(147), Gk.e(145)]).then((() => Gk(54950))).then((Gk => {
                        let {
                          runClientGameMessage: Qk
                        } = Gk;
                        Qk(kk, mk)
                      })).catch((mk => {
                        console.error(`Game message ${kk} failed`, mk)
                      }));
                      else {
                        const Qk = (0, Jk.d)(mk);
                        if (null === Qk) return;
                        Gk.e(261).then((() => Gk(13487))).then((kk => {
                          let {
                            openRankBenefitPopup: mk
                          } = kk;
                          mk(Qk)
                        })).catch((mk => {
                          console.error(`Game message ${kk} failed`, mk)
                        }))
                      }
                    } else {
                      const Qk = function(kk) {
                        if (!Array.isArray(kk)) return null;
                        const mk = kk.filter((kk => "string" === typeof(null === kk || void 0 === kk ? void 0 : kk.name) && "number" === typeof(null === kk || void 0 === kk ? void 0 : kk.amount))).slice(0, xk).map((kk => {
                          let {
                            name: mk,
                            amount: Gk
                          } = kk;
                          return {
                            name: mk,
                            amount: Gk
                          }
                        }));
                        return mk.length > 0 ? mk : null
                      }(mk);
                      if (null === Qk) return;
                      Gk.e(366).then((() => Gk(54936))).then((kk => {
                        let {
                          openSeasonPassRewardsCreditedPopup: mk
                        } = kk;
                        mk(Qk)
                      })).catch((mk => {
                        console.error(`Game message ${kk} failed`, mk)
                      }))
                    }
      else(0, Zk.e)() && Promise.all([Gk.e(314), Gk.e(308), Gk.e(293)]).then((() => Gk(44422))).then((kk => {
        let {
          achievementClientState: Gk
        } = kk;
        Gk.applyServerMessage(mk)
      })).catch((kk => {
        console.error("Achievements message failed", kk)
      }));
      else Gk.e(365).then((() => Gk(54927))).then((Gk => {
        let {
          handleLobbyPromoMessage: Qk
        } = Gk;
        Qk(kk, mk)
      })).catch((mk => {
        console.error(`Game message ${kk} failed`, mk)
      }));
      else ek.l.Ij("showPetUi", mk);
      else ek.l.Ij("WorldLinkedSchematic", mk);
      else ek.l.Ij("codeBlockRun", mk);
      else ek.l.Ij("worldCodeCallbackActivity", mk);
      else ek.l.Ij("refetchCode")
    }
  },
  42502: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      e: () => hk,
      i: () => ck,
      k: () => Hk,
      l: () => Jk
    });
    var Qk = Gk(767);
    const hk = "Plugin|LobbyPromo|Offer",
      ck = "Plugin|LobbyPromo|Open",
      xk = "Plugin|LobbyPromo|Close",
      Hk = "lobbyPromoShown";

    function Jk(kk) {
      if (null === kk || "object" !== typeof kk) return null;
      const mk = kk.pack;
      return (0, Qk.G)(mk) ? {
        pack: mk
      } : null
    }
  },
  42511: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => Qk,
      i: () => Hk
    });
    const Qk = "Plugin|Achievements",
      hk = 8,
      ck = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function xk(kk) {
      return "object" === typeof kk && null !== kk && !Array.isArray(kk)
    }

    function Hk(kk) {
      return xk(kk) && ck.includes(kk.achKind) ? kk : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13502: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      e: () => xk,
      f: () => Qk
    });
    const Qk = "Plugin|RankBenefits|Popup",
      hk = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      ck = 32,
      xk = 4e3,
      Hk = 200;

    function Jk(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const {
        benefit: mk,
        titleKey: Gk,
        textKey: Qk,
        params: xk,
        lapsed: Jk,
        textKeyNoPurchase: dk,
        details: Zk,
        noteKey: jk,
        onlyWhereSold: Mk,
        limitLine: nk
      } = kk;
      if (ek = mk, !hk.includes(ek) || "string" !== typeof Gk || "string" !== typeof Qk || "boolean" !== typeof Jk) return null;
      var ek;
      const Xk = {};
      if ("object" === typeof xk && null !== xk)
        for (const [hk, ck] of Object.entries(xk)) "string" !== typeof ck && "number" !== typeof ck || (Xk[hk] = ck);
      const Uk = Array.isArray(Zk) ? Zk.filter((kk => "string" === typeof kk)).slice(0, ck) : [];
      return {
        benefit: mk,
        titleKey: Gk,
        textKey: Qk,
        params: Xk,
        lapsed: Jk,
        ..."string" === typeof dk ? {
          textKeyNoPurchase: dk
        } : {},
        ...Uk.length > 0 ? {
          details: Uk
        } : {},
        ..."string" === typeof jk ? {
          noteKey: jk
        } : {},
        ...!0 === Mk ? {
          onlyWhereSold: Mk
        } : {},
        ..."string" === typeof nk && "" !== nk ? {
          limitLine: nk.slice(0, Hk)
        } : {}
      }
    }
  },
  42496: (kk, mk, Gk) => {
    function Qk(kk) {
      return "error" === kk || "notStarted" === kk
    }
    Gk.d(mk, {
      e: () => Jk,
      f: () => Hk,
      i: () => ck,
      k: () => xk,
      l: () => Qk,
      n: () => hk
    });
    const hk = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      ck = "init";
    const xk = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      Hk = "worldCodeCallbackActivity",
      Jk = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);