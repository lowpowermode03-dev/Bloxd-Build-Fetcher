export const id = 266;
export const ids = [266];
export const modules = {
  42386: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      d: () => it,
      e: () => dt,
      g: () => Lt,
      i: () => xt,
      m: () => Mt,
      n: () => gt,
      p: () => Ut
    });
    var kt = Bt(7030);
    let St = !1;
    const Nt = new Set;

    function gt(tt) {
      if (tt !== St) {
        St = tt;
        for (const tt of Nt) tt()
      }
    }

    function Lt(tt) {
      return Nt.add(tt), () => {
        Nt.delete(tt)
      }
    }

    function Yt() {
      return St
    }
    const Dt = new Set;

    function dt() {
      for (const tt of Dt) tt()
    }

    function xt(tt) {
      return Dt.add(tt), () => {
        Dt.delete(tt)
      }
    }
    let nt = null;

    function Ut(tt) {
      nt = tt
    }

    function Mt() {
      null !== nt ? nt() : console.warn("Chat button tapped with no chat box mounted")
    }

    function it() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return St || (0, kt.i)(tt)
    }
  },
  42338: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      f: () => Nt
    });
    let kt = [];

    function St(tt) {
      kt.push(tt)
    }

    function Nt() {
      for (let rt = 0; rt < kt.length; rt++) try {
        kt[rt]()
      } catch (tt) {
        console.error("Error in a game reset callback:", tt)
      }
      kt = []
    }
  },
  42579: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Zt,
      e: () => Kt,
      h: () => Wt,
      j: () => ft
    });
    var kt = Bt(42586),
      St = Bt(42590);
    const Nt = "Plugin|SeasonPass|RewardsCredited",
      gt = 40;
    const Lt = "Plugin|CreatorPurchases";
    var Yt = Bt(13688),
      Dt = Bt(42593),
      dt = Bt(4617),
      xt = Bt(2571),
      nt = Bt(1759),
      Ut = Bt(42338),
      Mt = Bt(19);
    let it = null;

    function Wt(tt) {
      it = tt
    }

    function ft() {
      const tt = it;
      return it = null, tt
    }

    function Kt(tt) {
      return "refetchCode" === tt || tt === kt.f || tt === kt.b || "devDownloadJson" === tt || tt.startsWith("Plugin")
    }

    function Zt(tt, rt) {
      if ("refetchCode" !== tt)
        if (tt !== kt.f)
          if (tt !== kt.b)
            if ("Plugin|WorldBuilder|WorldLinked" !== tt)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== tt)
                if (tt !== St.f && tt !== St.i && tt !== St.c)
                  if (tt !== Dt.f)
                    if (tt !== Nt) {
                      if (tt === Lt) {
                        if (null === (0, nt.b)().websocketUrl) return;
                        let kt = !1;
                        return (0, Ut.b)((() => {
                          kt = !0
                        })), void Promise.all([Bt.e(103), Bt.e(102), Bt.e(104), Bt.e(100), Bt.e(176)]).then((() => Bt(54987))).then((tt => {
                          let {
                            onCreatorPurchaseGameMessage: Bt
                          } = tt;
                          kt || Bt(rt)
                        })).catch((Bt => {
                          console.error(`Game message ${tt} failed`, Bt);
                          const St = rt;
                          kt || "prompt" !== St.cpMsg || xt.gameBridge.send("answerCreatorPurchase", {
                            Dx: St.cpPromptId,
                            accepted: !1,
                            nx: 0
                          })
                        }))
                      }
                      if (tt !== Yt.k) Promise.all([Bt.e(155), Bt.e(152), Bt.e(150)]).then((() => Bt(54996))).then((Bt => {
                        let {
                          runClientGameMessage: kt
                        } = Bt;
                        kt(tt, rt)
                      })).catch((rt => {
                        console.error(`Game message ${tt} failed`, rt)
                      }));
                      else {
                        const kt = (0, Yt.d)(rt);
                        if (null === kt) return;
                        Bt.e(264).then((() => Bt(13677))).then((tt => {
                          let {
                            openRankBenefitPopup: rt
                          } = tt;
                          rt(kt)
                        })).catch((rt => {
                          console.error(`Game message ${tt} failed`, rt)
                        }))
                      }
                    } else {
                      const kt = function(tt) {
                        if (!Array.isArray(tt)) return null;
                        const rt = tt.filter((tt => "string" === typeof(null === tt || void 0 === tt ? void 0 : tt.name) && "number" === typeof(null === tt || void 0 === tt ? void 0 : tt.amount))).slice(0, gt).map((tt => {
                          let {
                            name: rt,
                            amount: Bt
                          } = tt;
                          return {
                            name: rt,
                            amount: Bt
                          }
                        }));
                        return rt.length > 0 ? rt : null
                      }(rt);
                      if (null === kt) return;
                      Bt.e(367).then((() => Bt(54983))).then((tt => {
                        let {
                          openSeasonPassRewardsCreditedPopup: rt
                        } = tt;
                        rt(kt)
                      })).catch((rt => {
                        console.error(`Game message ${tt} failed`, rt)
                      }))
                    }
      else(0, dt.b)() && Promise.all([Bt.e(315), Bt.e(309), Bt.e(293)]).then((() => Bt(44427))).then((tt => {
        let {
          achievementClientState: Bt
        } = tt;
        Bt.applyServerMessage(rt)
      })).catch((tt => {
        console.error("Achievements message failed", tt)
      }));
      else Bt.e(366).then((() => Bt(54974))).then((Bt => {
        let {
          handleLobbyPromoMessage: kt
        } = Bt;
        kt(tt, rt)
      })).catch((rt => {
        console.error(`Game message ${tt} failed`, rt)
      }));
      else Mt.g.Fx("showPetUi", rt);
      else Mt.g.Fx("WorldLinkedSchematic", rt);
      else Mt.g.Fx("codeBlockRun", rt);
      else Mt.g.Fx("worldCodeCallbackActivity", rt);
      else Mt.g.Fx("refetchCode")
    }
  },
  42590: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => St,
      i: () => Nt,
      k: () => Lt,
      o: () => Yt
    });
    var kt = Bt(799);
    const St = "Plugin|LobbyPromo|Offer",
      Nt = "Plugin|LobbyPromo|Open",
      gt = "Plugin|LobbyPromo|Close",
      Lt = "lobbyPromoShown";

    function Yt(tt) {
      if (null === tt || "object" !== typeof tt) return null;
      const rt = tt.pack;
      return (0, kt.C)(rt) ? {
        pack: rt
      } : null
    }
  },
  42593: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St,
      f: () => kt,
      h: () => Lt
    });
    const kt = "Plugin|Achievements",
      St = 8,
      Nt = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function gt(tt) {
      return "object" === typeof tt && null !== tt && !Array.isArray(tt)
    }

    function Lt(tt) {
      return gt(tt) && Nt.includes(tt.achKind) ? tt : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13688: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt,
      h: () => gt,
      k: () => kt
    });
    const kt = "Plugin|RankBenefits|Popup",
      St = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Nt = 32,
      gt = 4e3,
      Lt = 200;

    function Yt(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const {
        benefit: rt,
        titleKey: Bt,
        textKey: kt,
        params: gt,
        lapsed: Yt,
        textKeyNoPurchase: Dt,
        details: dt,
        noteKey: xt,
        onlyWhereSold: nt,
        limitLine: Ut
      } = tt;
      if (Mt = rt, !St.includes(Mt) || "string" !== typeof Bt || "string" !== typeof kt || "boolean" !== typeof Yt) return null;
      var Mt;
      const it = {};
      if ("object" === typeof gt && null !== gt)
        for (const [St, Nt] of Object.entries(gt)) "string" !== typeof Nt && "number" !== typeof Nt || (it[St] = Nt);
      const Wt = Array.isArray(dt) ? dt.filter((tt => "string" === typeof tt)).slice(0, Nt) : [];
      return {
        benefit: rt,
        titleKey: Bt,
        textKey: kt,
        params: it,
        lapsed: Yt,
        ..."string" === typeof Dt ? {
          textKeyNoPurchase: Dt
        } : {},
        ...Wt.length > 0 ? {
          details: Wt
        } : {},
        ..."string" === typeof xt ? {
          noteKey: xt
        } : {},
        ...!0 === nt ? {
          onlyWhereSold: nt
        } : {},
        ..."string" === typeof Ut && "" !== Ut ? {
          limitLine: Ut.slice(0, Lt)
        } : {}
      }
    }
  },
  42586: (tt, rt, Bt) => {
    function kt(tt) {
      return "error" === tt || "notStarted" === tt
    }
    Bt.d(rt, {
      b: () => Yt,
      f: () => Lt,
      j: () => Nt,
      k: () => gt,
      m: () => kt,
      q: () => St
    });
    const St = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      Nt = "init";
    const gt = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      Lt = "worldCodeCallbackActivity",
      Yt = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);