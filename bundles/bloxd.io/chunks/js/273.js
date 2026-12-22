export const id = 273;
export const ids = [273];
export const modules = {
  39461: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => MF,
      d: () => wF,
      f: () => QF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(2069),
      ZF = yF(669),
      pF = yF(4106),
      uF = yF(1469),
      HF = yF(2718),
      NF = yF(1936),
      rF = yF(2811),
      AF = yF(3234),
      CF = yF(3315),
      JF = yF(4678),
      GF = yF(3909),
      eF = yF(4865),
      bF = yF(5326),
      vF = yF(1343);

    function QF(FF, LF) {
      (0, HF.usePurchasesAllowed)(), (0, eF.j)();
      const yF = LF && (0, UF.e)(ZF.f.id, Date.now());
      return (0, GF.k)() && (!FF || yF)
    }

    function MF(FF) {
      let {
        waitingCount: LF,
        hasHyperRank: yF,
        accruing: EF
      } = FF;
      const {
        t: HF
      } = (0, uF.H)(), AF = QF(yF, EF), GF = EF && (0, UF.e)(ZF.f.id, Date.now()), eF = (0, bF.h)(AF && GF);
      if (!AF) return null;
      const MF = () => {
          (0, JF.c)({
            productId: pF.l.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        aF = VF()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: eF
        });
      return yF ? (0, vF.jsxs)("div", {
        className: aF,
        children: [(0, vF.jsxs)(NF.o, {
          className: "SeasonPassHyperUpsellButton",
          onClick: MF,
          children: [CF.b, " ", HF("homePage:giftHyperRank")]
        }), eF && (0, vF.jsx)(bF.e, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, vF.jsxs)("div", {
        className: aF,
        children: [LF > 0 && (0, vF.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === LF ? HF("seasonPass:hyperRewardWaiting") : HF("seasonPass:hyperRewardsWaiting", {
            count: LF
          })
        }), (0, vF.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, vF.jsxs)(NF.o, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              wF("seasonPass")
            },
            children: [(0, vF.jsx)(rF.e, {}), " ", HF("homePage:getHyperRank")]
          }), LF > 0 && (0, vF.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: LF
          })]
        }), GF && (0, vF.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, vF.jsxs)(NF.R, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: HF("homePage:giftHyperRank"),
            onClick: MF,
            children: [CF.b, eF ? (0, vF.jsxs)(vF.Fragment, {
              children: [(0, vF.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", HF("homePage:giftHyperRank")]
              }), (0, vF.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", HF("general:gift")]
              })]
            }) : (0, vF.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", HF("general:gift")]
            })]
          }), eF && (0, vF.jsx)(bF.e, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function wF(FF) {
      (0, UF.e)(ZF.f.id, Date.now()) ? (0, JF.c)({
        productId: pF.l.id,
        start: "me",
        source: FF
      }) : (0, AF.p)({
        mode: "self",
        source: FF,
        openItem: "superRank"
      })
    }
  },
  39447: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => xF,
      f: () => SF,
      i: () => sF,
      l: () => oF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(5153),
      pF = yF(4483),
      uF = yF(681);
    var HF = yF(1469),
      NF = yF(1789),
      rF = yF(5120),
      AF = yF(5335),
      CF = yF(5356),
      JF = yF(5181),
      GF = yF(1824),
      eF = yF(1583),
      bF = yF(4469),
      vF = yF(4884),
      QF = yF(1374),
      MF = yF(4937),
      wF = yF(2811),
      aF = yF(5170),
      RF = yF(2718),
      qF = yF(2194),
      gF = yF(4183),
      fF = yF(1936),
      tF = yF(2950),
      XF = yF(6622),
      kF = yF(38949),
      PF = yF(4570),
      nF = yF(3907),
      IF = yF(1343);

    function DF(FF) {
      let {
        reward: LF
      } = FF;
      const {
        t: yF
      } = (0, HF.H)(), {
        userContext: EF
      } = (0, QF.e)(), VF = (0, nF.e)(), UF = EF.getOwnedCosmeticPacks(), ZF = (0, rF.v)(LF);
      if ("cosmetic" !== LF.kind || null === LF.pack || !UF.includes(LF.pack) || null === ZF) return null;
      const pF = function(FF, LF, yF) {
        if (0 === Object.keys(yF.cosmetics).length) return null === yF.emote ? null : (0, PF.y)(FF).includes(yF.emote) ? [] : [
          ["emote", (0, PF.o)(FF, yF.emote)]
        ];
        return (0, PF.w)(FF, yF.cosmetics, LF)
      }(EF, UF, ZF);
      if (null === pF) return null;
      const uF = 0 === pF.length;
      return (0, IF.jsxs)(fF.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: uF,
        onClick: () => {
          (0, kF.b)(EF, pF), VF()
        },
        children: [uF && (0, IF.jsx)(GF.b, {
          name: "check"
        }), yF(uF ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var WF = yF(39453),
      KF = yF(39461),
      cF = yF(5176);

    function mF(FF) {
      let {
        reward: LF,
        rewardKey: yF,
        tileState: VF,
        claiming: UF,
        hasHyperRank: ZF,
        skipPrice: pF,
        confirmedSkipPrice: uF,
        boostChoice: NF,
        onClaim: rF,
        closePreview: AF,
        reopenPreview: CF
      } = FF;
      const {
        t: JF,
        selectedLanguage: eF
      } = (0, HF.H)(), bF = (0, RF.usePurchasesAllowed)(), [vF, QF] = (0, EF.useState)(!1), [MF, aF] = (0, EF.useState)(null), kF = (0, EF.useRef)(!1), PF = (0, EF.useRef)(!0), nF = (0, EF.useRef)(yF);
      nF.current = yF;
      const {
        tier: mF
      } = yF, hF = (0, cF.c)(LF);
      (0, EF.useEffect)((() => (PF.current = !0, () => {
        PF.current = !1
      })), []), (0, EF.useEffect)((() => {
        null === uF || kF.current || (kF.current = !0, QF(!0), (0, WF.e)(mF, uF).then((FF => {
          PF.current ? (QF(!1), aF(FF)) : null !== FF && qF.g.showMessage({
            translationKey: FF
          })
        })))
      }), [uF, mF]);
      return (0, IF.jsxs)(IF.Fragment, {
        children: [(0, IF.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === VF && (0, IF.jsx)(DF, {
            reward: LF
          }), "claimable" === VF && (0, IF.jsx)(fF.i, {
            loading: UF,
            padDefaultFocus: !0,
            onClick: () => {
              rF(NF ? "use" : void 0)
            },
            children: JF(NF ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== pF || vF) && (0, IF.jsx)(fF.i, {
            className: "SeasonPassRewardPreviewSkip",
            loading: vF,
            padDefaultFocus: !0,
            onClick: () => {
              null !== pF && (async FF => {
                AF();
                const yF = await (0, WF.c)(JF, eF.code, LF, mF, FF);
                CF(yF ? FF : null)
              })(pF)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${mF}:${pF}`
            },
            children: (0, IF.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [JF("seasonPass:skipToTier", {
                tier: mF
              }), (0, IF.jsx)("span", {
                children: "\xb7"
              }), (0, IF.jsx)(gF.j, {
                amount: null !== pF && void 0 !== pF ? pF : uF
              })]
            })
          }), !ZF && bF && (0, IF.jsxs)(fF.o, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              AF(), (0, KF.d)(`seasonPassLocked:${hF}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: hF
            },
            children: [(0, IF.jsx)(wF.e, {}), " ", JF("homePage:getHyperRank")]
          })]
        }), "claimable" === VF && NF && (0, IF.jsxs)(tF.e, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: UF,
          onClick: () => {
            const FF = yF;
            rF("save").then((LF => {
              const yF = nF.current;
              LF && PF.current && yF.tier === FF.tier && yF.track === FF.track && AF()
            }))
          },
          children: [(0, IF.jsx)(XF.e, {}), JF("seasonPass:saveForLater")]
        }), null !== MF && (0, IF.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, IF.jsx)(GF.b, {
            name: "triangle-exclamation"
          }), " ", JF(MF)]
        })]
      })
    }
    var hF = yF(5350),
      zF = yF(4833);
    let BF = null;

    function oF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      sF((0, IF.jsx)(OF, {
        reward: FF,
        rewardKey: LF,
        confirmedSkipPrice: yF
      }))
    }

    function sF(FF) {
      const LF = NF.NotificationProvider.showCustomPopup({
        body: FF
      });
      BF = LF, LF.getResult().finally((() => {
        BF === LF && (BF = null)
      }))
    }

    function SF() {
      var FF;
      null === (FF = BF) || void 0 === FF || FF.tearDownNotification()
    }
    const lF = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function OF(FF) {
      var LF;
      let {
        reward: yF,
        rewardKey: VF,
        confirmedSkipPrice: pF
      } = FF;
      const {
        t: uF,
        selectedLanguage: NF
      } = (0, HF.H)(), {
        userContext: bF
      } = (0, QF.e)(), MF = (0, CF.f)("listen"), RF = "loaded" === MF.status ? MF.view : null, qF = (0, rF.A)(yF), gF = (0, EF.useMemo)((() => null === qF ? (0, rF.v)(yF) : null), [yF, qF]), {
        tier: fF,
        track: tF
      } = VF, XF = null !== RF && fF === RF.config.tierCount, kF = null !== (LF = null === RF || void 0 === RF ? void 0 : RF.tileState(VF)) && void 0 !== LF ? LF : null, PF = (0, JF.e)((0, rF.q)(yF)), nF = (0, hF.B)(), DF = "superGemBonus" === yF.kind && "claimed" === kF ? yF.bundleSku : null, {
        bonuses: WF,
        loading: KF
      } = (0, zF.d)(null !== DF), cF = null === DF ? void 0 : WF.get(DF), BF = (null === cF || void 0 === cF ? void 0 : cF.track) === tF ? "held" : kF;
      return (0, IF.jsxs)("div", {
        className: UF()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${tF}`, {
          SeasonPassRewardPreviewFinal: XF
        }),
        children: [(0, IF.jsx)(eF.e, {
          children: (0, rF.m)(yF, uF, NF.code)
        }), (0, IF.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, IF.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: uF("seasonPass:previewTier", {
              tier: fF
            })
          }), (0, IF.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === tF ? (0, IF.jsx)(wF.e, {}) : (0, IF.jsx)(GF.b, {
              name: "star"
            }), uF("hyper" === tF ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), XF && (0, IF.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: uF("seasonPass:finalReward")
          })]
        }), (0, IF.jsxs)("div", {
          className: UF()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== PF.src
          }),
          style: null !== PF.src ? {
            "--previewGameArt": `url("${PF.src}")`
          } : void 0,
          children: [null !== qF && (0, IF.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, IF.jsx)(vF.d, {
              profileEffect: qF,
              name: bF.getPlayerName(),
              cosmetics: bF.getPlayerCosmetics()
            })
          }), null !== gF && (0, IF.jsx)(xF, {
            outfit: gF
          }), null === qF && null === gF && (0, IF.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, IF.jsx)(aF.c, {
              reward: yF
            })
          })]
        }), null !== RF && null !== kF && "empty" !== kF && (0, IF.jsxs)(IF.Fragment, {
          children: [!KF && null !== BF && "empty" !== BF && (0, IF.jsxs)("div", {
            className: UF()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${BF}`),
            children: [(0, IF.jsx)(GF.b, {
              name: lF[BF]
            }), jF(uF, RF, VF, BF, yF)]
          }), (0, IF.jsx)(mF, {
            reward: yF,
            rewardKey: VF,
            tileState: kF,
            claiming: "loaded" === MF.status && MF.claimingKeys.has((0, AF.q)(VF)),
            hasHyperRank: RF.state.hasHyperRank,
            skipPrice: (0, AF.m)(RF) && ("free" === tF || RF.state.hasHyperRank) ? (0, ZF.h)(RF.config, RF.state.xp, fF) : null,
            confirmedSkipPrice: pF,
            boostChoice: (0, AF.p)(yF, RF, nF),
            onClaim: FF => CF.d.claim(VF, FF),
            closePreview: SF,
            reopenPreview: FF => {
              oF(yF, VF, FF)
            }
          })]
        })]
      })
    }

    function jF(FF, LF, yF, EF, VF) {
      let {
        tier: UF,
        track: ZF
      } = yF;
      const pF = "hyper" === ZF && !LF.state.hasHyperRank;
      switch (EF) {
        case "held":
          return "superGemBonus" === VF.kind ? FF("superGemBonuses:previewHeld", {
            bonus: VF.bonusGems.toLocaleString()
          }) : FF("seasonPass:claimed");
        case "claimed":
          return FF("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === VF.kind ? FF("superGemBonuses:previewClaimable") : FF("seasonPass:previewClaimable");
        case "needsHyper":
          return FF("seasonPass:previewNeedsHyper");
        default:
          return (0, AF.m)(LF) ? FF(pF ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: UF
          }) : FF("seasonPass:seasonOver")
      }
    }

    function YF(FF) {
      return void 0 !== FF && !((LF = FF).endsWith("_none") || LF === uF.c);
      var LF
    }

    function xF(FF) {
      let {
        outfit: LF,
        fallback: yF
      } = FF;
      const {
        userContext: VF
      } = (0, QF.e)(), UF = (0, EF.useRef)(null), {
        previewEmote: ZF,
        playEmote: uF
      } = (0, MF.g)(), [HF, NF] = (0, EF.useState)(!1), rF = LF.emote, AF = YF(LF.cosmetics.cape) || YF(LF.cosmetics.back) ? pF.c.showcase.yaw : null;
      return HF && void 0 !== yF ? yF : (0, IF.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, IF.jsx)(bF.b, {
          ref: UF,
          framing: "showcase",
          forcedCosmetics: LF.cosmetics,
          turntableFromYaw: AF,
          ur: ZF.id,
          emotePlaySeq: ZF.seq,
          onReady: () => {
            var FF, LF;
            null === (FF = UF.current) || void 0 === FF || FF.resetCamera(), null === (LF = UF.current) || void 0 === LF || LF.setAllCosmetics(VF.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== rF && uF(rF)
          },
          onSetupFailed: () => {
            NF(!0)
          }
        })
      })
    }
  },
  39453: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      e: () => rF
    });
    yF(5332);
    var EF = yF(1965),
      VF = yF(4648),
      UF = yF(5120),
      ZF = yF(5356),
      pF = yF(4706),
      uF = yF(5170),
      HF = yF(1343);

    function NF(FF, LF, yF, EF, VF) {
      const ZF = (0, HF.jsxs)(HF.Fragment, {
        children: [(0, HF.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, HF.jsx)(uF.c, {
            reward: yF
          })
        }), (0, HF.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, HF.jsx)("b", {
            children: FF("seasonPass:skipCardTitle", {
              tier: EF
            })
          }), (0, HF.jsx)("span", {
            children: FF("seasonPass:skipCardDetail", {
              reward: (0, UF.m)(yF, FF, LF)
            })
          })]
        })]
      });
      return (0, pF.l)(FF("seasonPass:skipTitle"), ZF, VF, "seasonPassSkip")
    }
    async function rF(FF, LF) {
      const yF = await ZF.d.skipToTier(FF, LF);
      return VF.premiumCurrencyWalletStore.refresh(), null === yF && (0, EF.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${FF}:${LF}`
      }), yF
    }
  },
  38949: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      d: () => ZF
    });
    var EF = yF(2639),
      VF = yF(1984);
    const UF = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(FF, LF) {
        FF !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = FF;
        for (const [EF, VF] of LF) this.pending.set(EF, VF);
        if (null !== this.timer) return;
        const yF = this.lastSentAt + 1100 - Date.now();
        yF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), yF), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(FF) {
        const LF = Array.from(this.pending, (FF => {
          let [LF, yF] = FF;
          return {
            SF: LF,
            lF: yF
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const yF = ++this.sends;
        for (const {
            SF: VF
          }
          of LF) this.latestSend.set(VF, yF);
        const EF = FF => {
            for (const {
                SF: EF
              }
              of LF) this.latestSend.get(EF) === yF && (FF ? this.unsaved.delete(EF) : this.unsaved.set(EF, yF))
          },
          UF = this.heldWaiters;
        this.heldWaiters = [];
        const ZF = VF.b.updateCosmetics(FF, LF).then((() => (EF(!0), !0)), (FF => (console.error("Failed to update cosmetics", FF), EF(!1), !1))),
          pF = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([pF, ZF]).then((FF => {
          let [LF, yF] = FF;
          return this.sendsInFlight--, LF && yF
        })), this.inFlight.then((FF => {
          for (const LF of UF) LF(FF)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(FF) {
        return [...this.unsaved.values()].some((LF => LF > FF))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((FF => {
          this.heldWaiters.push(FF)
        }))
      }
    };

    function ZF() {
      const FF = UF.sendCount;
      return {
        whenSaved: async () => {
          const LF = await UF.whenSaved();
          return UF.failedSince(FF) ? "failed" : LF ? "saved" : "unsaved"
        }
      }
    }

    function pF(FF, LF) {
      for (const [yF, EF] of LF) FF.setPlayerCosmetics(yF, EF);
      if (null === EF.gameBridge.latest("connectedGame").websocketUrl) UF.save(FF, LF);
      else
        for (const [yF, VF] of LF) EF.gameBridge.send("updateMyCosmetic", {
          SF: yF,
          lF: VF
        })
    }
  },
  39479: () => {},
  39483: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);