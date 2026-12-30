export const id = 269;
export const ids = [269];
export const modules = {
  42846: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww,
      h: () => Yw,
      l: () => Cw,
      o: () => Ow,
      p: () => Hw,
      r: () => Dw,
      u: () => vw,
      x: () => mw
    });
    var sw = xw(7539);
    let Kw = !1;
    const ow = new Set;

    function vw(ww) {
      if (ww !== Kw) {
        Kw = ww;
        for (const ww of ow) ww()
      }
    }

    function Ow(ww) {
      return ow.add(ww), () => {
        ow.delete(ww)
      }
    }

    function Ww() {
      return Kw
    }
    const Sw = new Set;

    function Cw() {
      for (const ww of Sw) ww()
    }

    function Hw(ww) {
      return Sw.add(ww), () => {
        Sw.delete(ww)
      }
    }
    let bw = null;

    function mw(ww) {
      bw = ww
    }

    function Dw() {
      null !== bw ? bw() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Yw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Kw || (0, sw.f)(ww)
    }
  },
  42795: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      f: () => ow
    });
    let sw = [];

    function Kw(ww) {
      sw.push(ww)
    }

    function ow() {
      for (let dw = 0; dw < sw.length; dw++) try {
        sw[dw]()
      } catch (ww) {
        console.error("Error in a game reset callback:", ww)
      }
      sw = []
    }
  },
  42994: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Vw,
      f: () => nw,
      g: () => tw,
      j: () => Mw
    });
    var sw = xw(43e3),
      Kw = xw(43002);
    const ow = "Plugin|SeasonPass|RewardsCredited",
      vw = 40;
    const Ow = "Plugin|CreatorPurchases";
    var Ww = xw(14165),
      Sw = xw(43009),
      Cw = xw(5192),
      Hw = xw(2826),
      bw = xw(1847),
      mw = xw(42795),
      Dw = xw(17);
    let Yw = null;

    function tw(ww) {
      Yw = ww
    }

    function Mw() {
      const ww = Yw;
      return Yw = null, ww
    }

    function nw(ww) {
      return "refetchCode" === ww || ww === sw.h || ww === sw.e || "devDownloadJson" === ww || ww.startsWith("Plugin")
    }

    function Vw(ww, dw) {
      if ("refetchCode" !== ww)
        if (ww !== sw.h)
          if (ww !== sw.e)
            if ("Plugin|WorldBuilder|WorldLinked" !== ww)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== ww)
                if (ww !== Kw.e && ww !== Kw.i && ww !== Kw.d)
                  if (ww !== Sw.f)
                    if (ww !== ow) {
                      if (ww === Ow) {
                        if (null === (0, bw.e)().websocketUrl) return;
                        let sw = !1;
                        return (0, mw.b)((() => {
                          sw = !0
                        })), void Promise.all([xw.e(104), xw.e(103), xw.e(105), xw.e(101), xw.e(176)]).then((() => xw(55528))).then((ww => {
                          let {
                            onCreatorPurchaseGameMessage: xw
                          } = ww;
                          sw || xw(dw)
                        })).catch((xw => {
                          console.error(`Game message ${ww} failed`, xw);
                          const Kw = dw;
                          sw || "prompt" !== Kw.cpMsg || Hw.gameBridge.send("answerCreatorPurchase", {
                            gO: Kw.cpPromptId,
                            accepted: !1,
                            wW: 0
                          })
                        }))
                      }
                      if (ww !== Ww.h) Promise.all([xw.e(155), xw.e(148), xw.e(146)]).then((() => xw(55534))).then((xw => {
                        let {
                          runClientGameMessage: sw
                        } = xw;
                        sw(ww, dw)
                      })).catch((dw => {
                        console.error(`Game message ${ww} failed`, dw)
                      }));
                      else {
                        const sw = (0, Ww.c)(dw);
                        if (null === sw) return;
                        xw.e(267).then((() => xw(14157))).then((ww => {
                          let {
                            openRankBenefitPopup: dw
                          } = ww;
                          dw(sw)
                        })).catch((dw => {
                          console.error(`Game message ${ww} failed`, dw)
                        }))
                      }
                    } else {
                      const sw = function(ww) {
                        if (!Array.isArray(ww)) return null;
                        const dw = ww.filter((ww => "string" === typeof(null === ww || void 0 === ww ? void 0 : ww.name) && "number" === typeof(null === ww || void 0 === ww ? void 0 : ww.amount))).slice(0, vw).map((ww => {
                          let {
                            name: dw,
                            amount: xw
                          } = ww;
                          return {
                            name: dw,
                            amount: xw
                          }
                        }));
                        return dw.length > 0 ? dw : null
                      }(dw);
                      if (null === sw) return;
                      xw.e(371).then((() => xw(55519))).then((ww => {
                        let {
                          openSeasonPassRewardsCreditedPopup: dw
                        } = ww;
                        dw(sw)
                      })).catch((dw => {
                        console.error(`Game message ${ww} failed`, dw)
                      }))
                    }
      else(0, Cw.d)() && Promise.all([xw.e(319), xw.e(314), xw.e(296)]).then((() => xw(44966))).then((ww => {
        let {
          achievementClientState: xw
        } = ww;
        xw.applyServerMessage(dw)
      })).catch((ww => {
        console.error("Achievements message failed", ww)
      }));
      else xw.e(370).then((() => xw(55516))).then((xw => {
        let {
          handleLobbyPromoMessage: sw
        } = xw;
        sw(ww, dw)
      })).catch((dw => {
        console.error(`Game message ${ww} failed`, dw)
      }));
      else Dw.m.Mb("showPetUi", dw);
      else Dw.m.Mb("WorldLinkedSchematic", dw);
      else Dw.m.Mb("codeBlockRun", dw);
      else Dw.m.Mb("worldCodeCallbackActivity", dw);
      else Dw.m.Mb("refetchCode")
    }
  },
  43002: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      e: () => Kw,
      i: () => ow,
      l: () => Ow,
      p: () => Ww
    });
    var sw = xw(821);
    const Kw = "Plugin|LobbyPromo|Offer",
      ow = "Plugin|LobbyPromo|Open",
      vw = "Plugin|LobbyPromo|Close",
      Ow = "lobbyPromoShown";

    function Ww(ww) {
      if (null === ww || "object" !== typeof ww) return null;
      const dw = ww.pack;
      return (0, sw.L)(dw) ? {
        pack: dw
      } : null
    }
  },
  43009: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      f: () => sw,
      h: () => Ow
    });
    const sw = "Plugin|Achievements",
      Kw = 8,
      ow = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function vw(ww) {
      return "object" === typeof ww && null !== ww && !Array.isArray(ww)
    }

    function Ow(ww) {
      return vw(ww) && ow.includes(ww.achKind) ? ww : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  14165: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      d: () => vw,
      h: () => sw
    });
    const sw = "Plugin|RankBenefits|Popup",
      Kw = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      ow = 32,
      vw = 4e3,
      Ow = 200;

    function Ww(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const {
        benefit: dw,
        titleKey: xw,
        textKey: sw,
        params: vw,
        lapsed: Ww,
        textKeyNoPurchase: Sw,
        details: Cw,
        noteKey: Hw,
        onlyWhereSold: bw,
        limitLine: mw
      } = ww;
      if (Dw = dw, !Kw.includes(Dw) || "string" !== typeof xw || "string" !== typeof sw || "boolean" !== typeof Ww) return null;
      var Dw;
      const Yw = {};
      if ("object" === typeof vw && null !== vw)
        for (const [Kw, ow] of Object.entries(vw)) "string" !== typeof ow && "number" !== typeof ow || (Yw[Kw] = ow);
      const tw = Array.isArray(Cw) ? Cw.filter((ww => "string" === typeof ww)).slice(0, ow) : [];
      return {
        benefit: dw,
        titleKey: xw,
        textKey: sw,
        params: Yw,
        lapsed: Ww,
        ..."string" === typeof Sw ? {
          textKeyNoPurchase: Sw
        } : {},
        ...tw.length > 0 ? {
          details: tw
        } : {},
        ..."string" === typeof Hw ? {
          noteKey: Hw
        } : {},
        ...!0 === bw ? {
          onlyWhereSold: bw
        } : {},
        ..."string" === typeof mw && "" !== mw ? {
          limitLine: mw.slice(0, Ow)
        } : {}
      }
    }
  },
  43e3: (ww, dw, xw) => {
    function sw(ww) {
      return "error" === ww || "notStarted" === ww
    }
    xw.d(dw, {
      e: () => Ww,
      h: () => Ow,
      k: () => ow,
      l: () => vw,
      o: () => sw,
      q: () => Kw
    });
    const Kw = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      ow = "init";
    const vw = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      Ow = "worldCodeCallbackActivity",
      Ww = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);