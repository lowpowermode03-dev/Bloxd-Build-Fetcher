export const id = 277;
export const ids = [277];
export const modules = {
  39508: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Xt,
      i: () => Qt,
      m: () => Zt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(2020),
      gt = Bt(446),
      Lt = Bt(4292),
      Yt = Bt(1452),
      Dt = Bt(2662),
      dt = Bt(1902),
      xt = Bt(2779),
      nt = Bt(3180),
      Ut = Bt(3256),
      Mt = Bt(4860),
      it = Bt(3873),
      Wt = Bt(5051),
      ft = Bt(5531),
      Kt = Bt(1338);

    function Zt(tt, rt) {
      (0, Dt.usePurchasesAllowed)(), (0, Wt.h)();
      const Bt = rt && (0, Nt.g)(gt.c.id, Date.now());
      return (0, it.n)() && (!tt || Bt)
    }

    function Xt(tt) {
      let {
        waitingCount: rt,
        hasHyperRank: Bt,
        accruing: kt
      } = tt;
      const {
        t: Dt
      } = (0, Yt.B)(), nt = Zt(Bt, kt), it = kt && (0, Nt.g)(gt.c.id, Date.now()), Wt = (0, ft.e)(nt && it);
      if (!nt) return null;
      const Xt = () => {
          (0, Mt.b)({
            productId: Lt.g.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        wt = St()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: Wt
        });
      return Bt ? (0, Kt.jsxs)("div", {
        className: wt,
        children: [(0, Kt.jsxs)(dt.q, {
          className: "SeasonPassHyperUpsellButton",
          onClick: Xt,
          children: [Ut.c, " ", Dt("homePage:giftHyperRank")]
        }), Wt && (0, Kt.jsx)(ft.b, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Kt.jsxs)("div", {
        className: wt,
        children: [rt > 0 && (0, Kt.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === rt ? Dt("seasonPass:hyperRewardWaiting") : Dt("seasonPass:hyperRewardsWaiting", {
            count: rt
          })
        }), (0, Kt.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Kt.jsxs)(dt.q, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              Qt("seasonPass")
            },
            children: [(0, Kt.jsx)(xt.e, {}), " ", Dt("homePage:getHyperRank")]
          }), rt > 0 && (0, Kt.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: rt
          })]
        }), it && (0, Kt.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Kt.jsxs)(dt.X, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: Dt("homePage:giftHyperRank"),
            onClick: Xt,
            children: [Ut.c, Wt ? (0, Kt.jsxs)(Kt.Fragment, {
              children: [(0, Kt.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", Dt("homePage:giftHyperRank")]
              }), (0, Kt.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", Dt("general:gift")]
              })]
            }) : (0, Kt.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", Dt("general:gift")]
            })]
          }), Wt && (0, Kt.jsx)(ft.b, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function Qt(tt) {
      (0, Nt.g)(gt.c.id, Date.now()) ? (0, Mt.b)({
        productId: Lt.g.id,
        start: "me",
        source: tt
      }) : (0, nt.m)({
        mode: "self",
        source: tt,
        openItem: "superRank"
      })
    }
  },
  39500: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Gt,
      f: () => ot,
      i: () => lt,
      k: () => zt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(5347),
      Lt = Bt(4675),
      Yt = Bt(455);
    var Dt = Bt(1452),
      dt = Bt(1781),
      xt = Bt(5304),
      nt = Bt(5366),
      Ut = Bt(5359),
      Mt = Bt(5407),
      it = Bt(1815),
      Wt = Bt(1577),
      ft = Bt(4670),
      Kt = Bt(5065),
      Zt = Bt(1366),
      Xt = Bt(5116),
      Qt = Bt(2779),
      wt = Bt(5393),
      ht = Bt(2662),
      Ot = Bt(2153),
      jt = Bt(4354),
      Pt = Bt(1902),
      ct = Bt(2939),
      bt = Bt(6787),
      mt = Bt(39033),
      yt = Bt(4747),
      Ft = Bt(3871),
      pt = Bt(1338);

    function st(tt) {
      let {
        reward: rt
      } = tt;
      const {
        t: Bt
      } = (0, Dt.B)(), {
        userContext: kt
      } = (0, Zt.e)(), St = (0, Ft.e)(), Nt = kt.getOwnedCosmeticPacks(), gt = (0, xt.t)(rt);
      if ("cosmetic" !== rt.kind || null === rt.pack || !Nt.includes(rt.pack) || null === gt) return null;
      const Lt = function(tt, rt, Bt) {
        if (0 === Object.keys(Bt.cosmetics).length) return null === Bt.emote ? null : (0, yt.t)(tt).includes(Bt.emote) ? [] : [
          ["emote", (0, yt.g)(tt, Bt.emote)]
        ];
        return (0, yt.q)(tt, Bt.cosmetics, rt)
      }(kt, Nt, gt);
      if (null === Lt) return null;
      const Yt = 0 === Lt.length;
      return (0, pt.jsxs)(Pt.g, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Yt,
        onClick: () => {
          (0, mt.e)(kt, Lt), St()
        },
        children: [Yt && (0, pt.jsx)(it.b, {
          name: "check"
        }), Bt(Yt ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var Ct = Bt(39504),
      Vt = Bt(39508),
      Tt = Bt(5401);

    function ut(tt) {
      let {
        reward: rt,
        rewardKey: Bt,
        tileState: St,
        claiming: Nt,
        hasHyperRank: gt,
        skipPrice: Lt,
        confirmedSkipPrice: Yt,
        boostChoice: dt,
        onClaim: xt,
        closePreview: nt,
        reopenPreview: Ut
      } = tt;
      const {
        t: Mt,
        selectedLanguage: Wt
      } = (0, Dt.B)(), ft = (0, ht.usePurchasesAllowed)(), [Kt, Zt] = (0, kt.useState)(!1), [Xt, wt] = (0, kt.useState)(null), mt = (0, kt.useRef)(!1), yt = (0, kt.useRef)(!0), Ft = (0, kt.useRef)(Bt);
      Ft.current = Bt;
      const {
        tier: ut
      } = Bt, Jt = (0, Tt.c)(rt);
      (0, kt.useEffect)((() => (yt.current = !0, () => {
        yt.current = !1
      })), []), (0, kt.useEffect)((() => {
        null === Yt || mt.current || (mt.current = !0, Zt(!0), (0, Ct.d)(ut, Yt).then((tt => {
          yt.current ? (Zt(!1), wt(tt)) : null !== tt && Ot.m.showMessage({
            translationKey: tt
          })
        })))
      }), [Yt, ut]);
      return (0, pt.jsxs)(pt.Fragment, {
        children: [(0, pt.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === St && (0, pt.jsx)(st, {
            reward: rt
          }), "claimable" === St && (0, pt.jsx)(Pt.l, {
            loading: Nt,
            padDefaultFocus: !0,
            onClick: () => {
              xt(dt ? "use" : void 0)
            },
            children: Mt(dt ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== Lt || Kt) && (0, pt.jsx)(Pt.l, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Kt,
            padDefaultFocus: !0,
            onClick: () => {
              null !== Lt && (async tt => {
                nt();
                const Bt = await (0, Ct.b)(Mt, Wt.code, rt, ut, tt);
                Ut(Bt ? tt : null)
              })(Lt)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${ut}:${Lt}`
            },
            children: (0, pt.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Mt("seasonPass:skipToTier", {
                tier: ut
              }), (0, pt.jsx)("span", {
                children: "\xb7"
              }), (0, pt.jsx)(jt.h, {
                amount: null !== Lt && void 0 !== Lt ? Lt : Yt
              })]
            })
          }), !gt && ft && (0, pt.jsxs)(Pt.q, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              nt(), (0, Vt.i)(`seasonPassLocked:${Jt}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: Jt
            },
            children: [(0, pt.jsx)(Qt.e, {}), " ", Mt("homePage:getHyperRank")]
          })]
        }), "claimable" === St && dt && (0, pt.jsxs)(ct.e, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: Nt,
          onClick: () => {
            const tt = Bt;
            xt("save").then((rt => {
              const Bt = Ft.current;
              rt && yt.current && Bt.tier === tt.tier && Bt.track === tt.track && nt()
            }))
          },
          children: [(0, pt.jsx)(bt.b, {}), Mt("seasonPass:saveForLater")]
        }), null !== Xt && (0, pt.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, pt.jsx)(it.b, {
            name: "triangle-exclamation"
          }), " ", Mt(Xt)]
        })]
      })
    }
    var Jt = Bt(5387),
      At = Bt(5029);
    let qt = null;

    function zt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      lt((0, pt.jsx)(Ht, {
        reward: tt,
        rewardKey: rt,
        confirmedSkipPrice: Bt
      }))
    }

    function lt(tt) {
      const rt = dt.NotificationProvider.showCustomPopup({
        body: tt
      });
      qt = rt, rt.getResult().finally((() => {
        qt === rt && (qt = null)
      }))
    }

    function ot() {
      var tt;
      null === (tt = qt) || void 0 === tt || tt.tearDownNotification()
    }
    const et = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Ht(tt) {
      var rt;
      let {
        reward: Bt,
        rewardKey: St,
        confirmedSkipPrice: Lt
      } = tt;
      const {
        t: Yt,
        selectedLanguage: dt
      } = (0, Dt.B)(), {
        userContext: ft
      } = (0, Zt.e)(), Xt = (0, Ut.j)("listen"), ht = "loaded" === Xt.status ? Xt.view : null, Ot = (0, xt.z)(Bt), jt = (0, kt.useMemo)((() => null === Ot ? (0, xt.t)(Bt) : null), [Bt, Ot]), {
        tier: Pt,
        track: ct
      } = St, bt = null !== ht && Pt === ht.config.tierCount, mt = null !== (rt = null === ht || void 0 === ht ? void 0 : ht.tileState(St)) && void 0 !== rt ? rt : null, yt = (0, Mt.c)((0, xt.q)(Bt)), Ft = (0, Jt.x)(), st = "superGemBonus" === Bt.kind && "claimed" === mt ? Bt.bundleSku : null, {
        bonuses: Ct,
        loading: Vt
      } = (0, At.d)(null !== st), Tt = null === st ? void 0 : Ct.get(st), qt = (null === Tt || void 0 === Tt ? void 0 : Tt.track) === ct ? "held" : mt;
      return (0, pt.jsxs)("div", {
        className: Nt()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${ct}`, {
          SeasonPassRewardPreviewFinal: bt
        }),
        children: [(0, pt.jsx)(Wt.e, {
          children: (0, xt.o)(Bt, Yt, dt.code)
        }), (0, pt.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, pt.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Yt("seasonPass:previewTier", {
              tier: Pt
            })
          }), (0, pt.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === ct ? (0, pt.jsx)(Qt.e, {}) : (0, pt.jsx)(it.b, {
              name: "star"
            }), Yt("hyper" === ct ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), bt && (0, pt.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Yt("seasonPass:finalReward")
          })]
        }), (0, pt.jsxs)("div", {
          className: Nt()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== yt.src
          }),
          style: null !== yt.src ? {
            "--previewGameArt": `url("${yt.src}")`
          } : void 0,
          children: [null !== Ot && (0, pt.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, pt.jsx)(Kt.d, {
              profileEffect: Ot,
              name: ft.getPlayerName(),
              cosmetics: ft.getPlayerCosmetics()
            })
          }), null !== jt && (0, pt.jsx)(Gt, {
            outfit: jt
          }), null === Ot && null === jt && (0, pt.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, pt.jsx)(wt.b, {
              reward: Bt
            })
          })]
        }), null !== ht && null !== mt && "empty" !== mt && (0, pt.jsxs)(pt.Fragment, {
          children: [!Vt && null !== qt && "empty" !== qt && (0, pt.jsxs)("div", {
            className: Nt()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${qt}`),
            children: [(0, pt.jsx)(it.b, {
              name: et[qt]
            }), vt(Yt, ht, St, qt, Bt)]
          }), (0, pt.jsx)(ut, {
            reward: Bt,
            rewardKey: St,
            tileState: mt,
            claiming: "loaded" === Xt.status && Xt.claimingKeys.has((0, nt.z)(St)),
            hasHyperRank: ht.state.hasHyperRank,
            skipPrice: (0, nt.r)(ht) && ("free" === ct || ht.state.hasHyperRank) ? (0, gt.j)(ht.config, ht.state.xp, Pt) : null,
            confirmedSkipPrice: Lt,
            boostChoice: (0, nt.v)(Bt, ht, Ft),
            onClaim: tt => Ut.d.claim(St, tt),
            closePreview: ot,
            reopenPreview: tt => {
              zt(Bt, St, tt)
            }
          })]
        })]
      })
    }

    function vt(tt, rt, Bt, kt, St) {
      let {
        tier: Nt,
        track: gt
      } = Bt;
      const Lt = "hyper" === gt && !rt.state.hasHyperRank;
      switch (kt) {
        case "held":
          return "superGemBonus" === St.kind ? tt("superGemBonuses:previewHeld", {
            bonus: St.bonusGems.toLocaleString()
          }) : tt("seasonPass:claimed");
        case "claimed":
          return tt("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === St.kind ? tt("superGemBonuses:previewClaimable") : tt("seasonPass:previewClaimable");
        case "needsHyper":
          return tt("seasonPass:previewNeedsHyper");
        default:
          return (0, nt.r)(rt) ? tt(Lt ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Nt
          }) : tt("seasonPass:seasonOver")
      }
    }

    function It(tt) {
      return void 0 !== tt && !((rt = tt).endsWith("_none") || rt === Yt.e);
      var rt
    }

    function Gt(tt) {
      let {
        outfit: rt,
        fallback: Bt
      } = tt;
      const {
        userContext: St
      } = (0, Zt.e)(), Nt = (0, kt.useRef)(null), {
        previewEmote: gt,
        playEmote: Yt
      } = (0, Xt.h)(), [Dt, dt] = (0, kt.useState)(!1), xt = rt.emote, nt = It(rt.cosmetics.cape) || It(rt.cosmetics.back) ? Lt.d.showcase.yaw : null;
      return Dt && void 0 !== Bt ? Bt : (0, pt.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, pt.jsx)(ft.e, {
          ref: Nt,
          framing: "showcase",
          forcedCosmetics: rt.cosmetics,
          turntableFromYaw: nt,
          Gd: gt.id,
          emotePlaySeq: gt.seq,
          onReady: () => {
            var tt, rt;
            null === (tt = Nt.current) || void 0 === tt || tt.resetCamera(), null === (rt = Nt.current) || void 0 === rt || rt.setAllCosmetics(St.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== xt && Yt(xt)
          },
          onSetupFailed: () => {
            dt(!0)
          }
        })
      })
    }
  },
  39504: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt,
      d: () => Ut
    });
    Bt(5534);
    var kt = Bt(69),
      St = Bt(1938),
      Nt = Bt(4825),
      gt = Bt(5304),
      Lt = Bt(5359),
      Yt = Bt(4893),
      Dt = Bt(5393),
      dt = Bt(1338);

    function xt(tt) {
      let {
        cancel: rt
      } = tt;
      const Bt = null === (0, Lt.g)();
      return (0, kt.useEffect)((() => {
        Bt && rt()
      }), [Bt]), null
    }

    function nt(tt, rt, Bt, kt, St) {
      return (0, Yt.n)(tt("seasonPass:skipTitle"), (St => (0, dt.jsxs)(dt.Fragment, {
        children: [(0, dt.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, dt.jsx)(Dt.b, {
            reward: Bt
          })
        }), (0, dt.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, dt.jsx)("b", {
            children: tt("seasonPass:skipCardTitle", {
              tier: kt
            })
          }), (0, dt.jsx)("span", {
            children: tt("seasonPass:skipCardDetail", {
              reward: (0, gt.o)(Bt, tt, rt)
            })
          })]
        }), (0, dt.jsx)(xt, {
          cancel: St
        })]
      })), St, "seasonPassSkip")
    }
    async function Ut(tt, rt) {
      const Bt = await Lt.d.skipToTier(tt, rt);
      return Nt.premiumCurrencyWalletStore.refresh(), null === Bt && (0, St.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${tt}:${rt}`
      }), Bt
    }
  },
  39033: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      h: () => gt
    });
    var kt = Bt(2571),
      St = Bt(1960);
    const Nt = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(tt, rt) {
        tt !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = tt;
        for (const [kt, St] of rt) this.pending.set(kt, St);
        if (null !== this.timer) return;
        const Bt = this.lastSentAt + 1100 - Date.now();
        Bt <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Bt), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(tt) {
        const rt = Array.from(this.pending, (tt => {
          let [rt, Bt] = tt;
          return {
            UB: rt,
            iB: Bt
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Bt = ++this.sends;
        for (const {
            UB: St
          }
          of rt) this.latestSend.set(St, Bt);
        const kt = tt => {
            for (const {
                UB: kt
              }
              of rt) this.latestSend.get(kt) === Bt && (tt ? this.unsaved.delete(kt) : this.unsaved.set(kt, Bt))
          },
          Nt = this.heldWaiters;
        this.heldWaiters = [];
        const gt = St.e.updateCosmetics(tt, rt).then((() => (kt(!0), !0)), (tt => (console.error("Failed to update cosmetics", tt), kt(!1), !1))),
          Lt = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Lt, gt]).then((tt => {
          let [rt, Bt] = tt;
          return this.sendsInFlight--, rt && Bt
        })), this.inFlight.then((tt => {
          for (const rt of Nt) rt(tt)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(tt) {
        return [...this.unsaved.values()].some((rt => rt > tt))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((tt => {
          this.heldWaiters.push(tt)
        }))
      }
    };

    function gt() {
      const tt = Nt.sendCount;
      return {
        whenSaved: async () => {
          const rt = await Nt.whenSaved();
          return Nt.failedSince(tt) ? "failed" : rt ? "saved" : "unsaved"
        }
      }
    }

    function Lt(tt, rt) {
      for (const [Bt, kt] of rt) tt.setPlayerCosmetics(Bt, kt);
      if (null === kt.gameBridge.latest("connectedGame").websocketUrl) Nt.save(tt, rt);
      else
        for (const [Bt, St] of rt) kt.gameBridge.send("updateMyCosmetic", {
          UB: Bt,
          iB: St
        })
    }
  },
  39525: () => {},
  39533: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);