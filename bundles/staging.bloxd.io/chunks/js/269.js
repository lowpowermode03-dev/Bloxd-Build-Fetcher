export const id = 269;
export const ids = [269];
export const modules = {
  42804: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Zh,
      f: () => th,
      g: () => nh,
      j: () => vh,
      n: () => oh,
      p: () => Hh,
      t: () => Oh,
      u: () => Th
    });
    var xh = Bh(7411);
    let Vh = !1;
    const kh = new Set;

    function Oh(hh) {
      if (hh !== Vh) {
        Vh = hh;
        for (const hh of kh) hh()
      }
    }

    function vh(hh) {
      return kh.add(hh), () => {
        kh.delete(hh)
      }
    }

    function Zh() {
      return Vh
    }
    const Rh = new Set;

    function nh() {
      for (const hh of Rh) hh()
    }

    function oh(hh) {
      return Rh.add(hh), () => {
        Rh.delete(hh)
      }
    }
    let Wh = null;

    function Th(hh) {
      Wh = hh
    }

    function Hh() {
      null !== Wh ? Wh() : console.warn("Chat button tapped with no chat box mounted")
    }

    function th() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Vh || (0, xh.j)(hh)
    }
  },
  42746: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      d: () => kh
    });
    let xh = [];

    function Vh(hh) {
      xh.push(hh)
    }

    function kh() {
      for (let bh = 0; bh < xh.length; bh++) try {
        xh[bh]()
      } catch (hh) {
        console.error("Error in a game reset callback:", hh)
      }
      xh = []
    }
  },
  42950: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => mh,
      e: () => Kh,
      i: () => fh,
      j: () => Xh
    });
    var xh = Bh(42957),
      Vh = Bh(42960);
    const kh = "Plugin|SeasonPass|RewardsCredited",
      Oh = 40;
    const vh = "Plugin|CreatorPurchases";
    var Zh = Bh(14198),
      Rh = Bh(42963),
      nh = Bh(5060),
      oh = Bh(2639),
      Wh = Bh(1748),
      Th = Bh(42746),
      Hh = Bh(23);
    let th = null;

    function fh(hh) {
      th = hh
    }

    function Xh() {
      const hh = th;
      return th = null, hh
    }

    function Kh(hh) {
      return "refetchCode" === hh || hh === xh.f || hh === xh.e || "devDownloadJson" === hh || hh.startsWith("Plugin")
    }

    function mh(hh, bh) {
      if ("refetchCode" !== hh)
        if (hh !== xh.f)
          if (hh !== xh.e)
            if ("Plugin|WorldBuilder|WorldLinked" !== hh)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== hh)
                if (hh !== Vh.d && hh !== Vh.e && hh !== Vh.b)
                  if (hh !== Rh.f)
                    if (hh !== kh) {
                      if (hh === vh) {
                        if (null === (0, Wh.c)().websocketUrl) return;
                        let xh = !1;
                        return (0, Th.b)((() => {
                          xh = !0
                        })), void Promise.all([Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(176)]).then((() => Bh(55619))).then((hh => {
                          let {
                            onCreatorPurchaseGameMessage: Bh
                          } = hh;
                          xh || Bh(bh)
                        })).catch((Bh => {
                          console.error(`Game message ${hh} failed`, Bh);
                          const Vh = bh;
                          xh || "prompt" !== Vh.cpMsg || oh.gameBridge.send("answerCreatorPurchase", {
                            Sv: Vh.cpPromptId,
                            accepted: !1,
                            av: 0
                          })
                        }))
                      }
                      if (hh !== Zh.i) Promise.all([Bh.e(155), Bh.e(148), Bh.e(146)]).then((() => Bh(55627))).then((Bh => {
                        let {
                          runClientGameMessage: xh
                        } = Bh;
                        xh(hh, bh)
                      })).catch((bh => {
                        console.error(`Game message ${hh} failed`, bh)
                      }));
                      else {
                        const xh = (0, Zh.e)(bh);
                        if (null === xh) return;
                        Bh.e(267).then((() => Bh(14192))).then((hh => {
                          let {
                            openRankBenefitPopup: bh
                          } = hh;
                          bh(xh)
                        })).catch((bh => {
                          console.error(`Game message ${hh} failed`, bh)
                        }))
                      }
                    } else {
                      const xh = function(hh) {
                        if (!Array.isArray(hh)) return null;
                        const bh = hh.filter((hh => "string" === typeof(null === hh || void 0 === hh ? void 0 : hh.name) && "number" === typeof(null === hh || void 0 === hh ? void 0 : hh.amount))).slice(0, Oh).map((hh => {
                          let {
                            name: bh,
                            amount: Bh
                          } = hh;
                          return {
                            name: bh,
                            amount: Bh
                          }
                        }));
                        return bh.length > 0 ? bh : null
                      }(bh);
                      if (null === xh) return;
                      Bh.e(371).then((() => Bh(55612))).then((hh => {
                        let {
                          openSeasonPassRewardsCreditedPopup: bh
                        } = hh;
                        bh(xh)
                      })).catch((bh => {
                        console.error(`Game message ${hh} failed`, bh)
                      }))
                    }
      else(0, nh.c)() && Promise.all([Bh.e(319), Bh.e(314), Bh.e(296)]).then((() => Bh(44890))).then((hh => {
        let {
          achievementClientState: Bh
        } = hh;
        Bh.applyServerMessage(bh)
      })).catch((hh => {
        console.error("Achievements message failed", hh)
      }));
      else Bh.e(370).then((() => Bh(55607))).then((Bh => {
        let {
          handleLobbyPromoMessage: xh
        } = Bh;
        xh(hh, bh)
      })).catch((bh => {
        console.error(`Game message ${hh} failed`, bh)
      }));
      else Hh.i.OW("showPetUi", bh);
      else Hh.i.OW("WorldLinkedSchematic", bh);
      else Hh.i.OW("codeBlockRun", bh);
      else Hh.i.OW("worldCodeCallbackActivity", bh);
      else Hh.i.OW("refetchCode")
    }
  },
  42960: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      d: () => Vh,
      e: () => kh,
      g: () => vh,
      i: () => Zh
    });
    var xh = Bh(747);
    const Vh = "Plugin|LobbyPromo|Offer",
      kh = "Plugin|LobbyPromo|Open",
      Oh = "Plugin|LobbyPromo|Close",
      vh = "lobbyPromoShown";

    function Zh(hh) {
      if (null === hh || "object" !== typeof hh) return null;
      const bh = hh.pack;
      return (0, xh.I)(bh) ? {
        pack: bh
      } : null
    }
  },
  42963: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      f: () => xh,
      g: () => vh
    });
    const xh = "Plugin|Achievements",
      Vh = 8,
      kh = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Oh(hh) {
      return "object" === typeof hh && null !== hh && !Array.isArray(hh)
    }

    function vh(hh) {
      return Oh(hh) && kh.includes(hh.achKind) ? hh : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  14198: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      h: () => Oh,
      i: () => xh
    });
    const xh = "Plugin|RankBenefits|Popup",
      Vh = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      kh = 32,
      Oh = 4e3,
      vh = 200;

    function Zh(hh) {
      if ("object" !== typeof hh || null === hh) return null;
      const {
        benefit: bh,
        titleKey: Bh,
        textKey: xh,
        params: Oh,
        lapsed: Zh,
        textKeyNoPurchase: Rh,
        details: nh,
        noteKey: oh,
        onlyWhereSold: Wh,
        limitLine: Th
      } = hh;
      if (Hh = bh, !Vh.includes(Hh) || "string" !== typeof Bh || "string" !== typeof xh || "boolean" !== typeof Zh) return null;
      var Hh;
      const th = {};
      if ("object" === typeof Oh && null !== Oh)
        for (const [Vh, kh] of Object.entries(Oh)) "string" !== typeof kh && "number" !== typeof kh || (th[Vh] = kh);
      const fh = Array.isArray(nh) ? nh.filter((hh => "string" === typeof hh)).slice(0, kh) : [];
      return {
        benefit: bh,
        titleKey: Bh,
        textKey: xh,
        params: th,
        lapsed: Zh,
        ..."string" === typeof Rh ? {
          textKeyNoPurchase: Rh
        } : {},
        ...fh.length > 0 ? {
          details: fh
        } : {},
        ..."string" === typeof oh ? {
          noteKey: oh
        } : {},
        ...!0 === Wh ? {
          onlyWhereSold: Wh
        } : {},
        ..."string" === typeof Th && "" !== Th ? {
          limitLine: Th.slice(0, vh)
        } : {}
      }
    }
  },
  42957: (hh, bh, Bh) => {
    function xh(hh) {
      return "error" === hh || "notStarted" === hh
    }
    Bh.d(bh, {
      e: () => Zh,
      f: () => vh,
      h: () => kh,
      j: () => Oh,
      k: () => xh,
      m: () => Vh
    });
    const Vh = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      kh = "init";
    const Oh = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      vh = "worldCodeCallbackActivity",
      Zh = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);