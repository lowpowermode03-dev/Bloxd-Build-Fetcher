export const id = 275;
export const ids = [275];
export const modules = {
  39447: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => oV,
      e: () => OV,
      i: () => wV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(2102),
      fV = FV(430),
      KV = FV(4198),
      yV = FV(1565),
      IV = FV(2727),
      dV = FV(1979),
      XV = FV(2841),
      MV = FV(3249),
      LV = FV(3329),
      jV = FV(4748),
      RV = FV(3993),
      eV = FV(4955),
      gV = FV(5356),
      YV = FV(1444);

    function wV(VV, GV) {
      (0, IV.usePurchasesAllowed)(), (0, eV.d)();
      const FV = GV && (0, lV.f)(fV.e.id, Date.now());
      return (0, RV.j)() && (!VV || FV)
    }

    function oV(VV) {
      let {
        waitingCount: GV,
        hasHyperRank: FV,
        accruing: kV
      } = VV;
      const {
        t: IV
      } = (0, yV.D)(), MV = wV(FV, kV), RV = kV && (0, lV.f)(fV.e.id, Date.now()), eV = (0, gV.g)(MV && RV);
      if (!MV) return null;
      const oV = () => {
          (0, jV.b)({
            productId: KV.o.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        tV = iV()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: eV
        });
      return FV ? (0, YV.jsxs)("div", {
        className: tV,
        children: [(0, YV.jsxs)(dV.m, {
          className: "SeasonPassHyperUpsellButton",
          onClick: oV,
          children: [LV.c, " ", IV("homePage:giftHyperRank")]
        }), eV && (0, YV.jsx)(gV.e, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, YV.jsxs)("div", {
        className: tV,
        children: [GV > 0 && (0, YV.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === GV ? IV("seasonPass:hyperRewardWaiting") : IV("seasonPass:hyperRewardsWaiting", {
            count: GV
          })
        }), (0, YV.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, YV.jsxs)(dV.m, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              OV("seasonPass")
            },
            children: [(0, YV.jsx)(XV.c, {}), " ", IV("homePage:getHyperRank")]
          }), GV > 0 && (0, YV.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: GV
          })]
        }), RV && (0, YV.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, YV.jsxs)(dV.W, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: IV("homePage:giftHyperRank"),
            onClick: oV,
            children: [LV.c, eV ? (0, YV.jsxs)(YV.Fragment, {
              children: [(0, YV.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", IV("homePage:giftHyperRank")]
              }), (0, YV.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", IV("general:gift")]
              })]
            }) : (0, YV.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", IV("general:gift")]
            })]
          }), eV && (0, YV.jsx)(gV.e, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function OV(VV) {
      (0, lV.f)(fV.e.id, Date.now()) ? (0, jV.b)({
        productId: KV.o.id,
        start: "me",
        source: VV
      }) : (0, MV.p)({
        mode: "self",
        source: VV,
        openItem: "superRank"
      })
    }
  },
  39434: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => zV,
      f: () => HV,
      i: () => PV,
      m: () => SV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(5215),
      KV = FV(4554),
      yV = FV(448);
    var IV = FV(1565),
      dV = FV(1863),
      XV = FV(5167),
      MV = FV(5368),
      LV = FV(5387),
      jV = FV(5241),
      RV = FV(1897),
      eV = FV(1683),
      gV = FV(4544),
      YV = FV(4967),
      wV = FV(1472),
      oV = FV(5010),
      OV = FV(2841),
      tV = FV(5232),
      qV = FV(2727),
      AV = FV(2235),
      TV = FV(4260),
      cV = FV(1979),
      pV = FV(2991),
      aV = FV(6681),
      BV = FV(38945),
      mV = FV(4634),
      DV = FV(3989),
      CV = FV(1444);

    function UV(VV) {
      let {
        reward: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), {
        userContext: kV
      } = (0, wV.e)(), iV = (0, DV.b)(), lV = kV.getOwnedCosmeticPacks(), fV = (0, XV.u)(GV);
      if ("cosmetic" !== GV.kind || null === GV.pack || !lV.includes(GV.pack) || null === fV) return null;
      const KV = function(VV, GV, FV) {
        if (0 === Object.keys(FV.cosmetics).length) return null === FV.emote ? null : (0, mV.x)(VV).includes(FV.emote) ? [] : [
          ["emote", (0, mV.k)(VV, FV.emote)]
        ];
        return (0, mV.t)(VV, FV.cosmetics, GV)
      }(kV, lV, fV);
      if (null === KV) return null;
      const yV = 0 === KV.length;
      return (0, CV.jsxs)(cV.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: yV,
        onClick: () => {
          (0, BV.e)(kV, KV), iV()
        },
        children: [yV && (0, CV.jsx)(RV.e, {
          name: "check"
        }), FV(yV ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var JV = FV(39442),
      EV = FV(39447),
      uV = FV(5235);

    function rV(VV) {
      let {
        reward: GV,
        rewardKey: FV,
        tileState: iV,
        claiming: lV,
        hasHyperRank: fV,
        skipPrice: KV,
        confirmedSkipPrice: yV,
        boostChoice: dV,
        onClaim: XV,
        closePreview: MV,
        reopenPreview: LV
      } = VV;
      const {
        t: jV,
        selectedLanguage: eV
      } = (0, IV.D)(), gV = (0, qV.usePurchasesAllowed)(), [YV, wV] = (0, kV.useState)(!1), [oV, tV] = (0, kV.useState)(null), BV = (0, kV.useRef)(!1), mV = (0, kV.useRef)(!0), DV = (0, kV.useRef)(FV);
      DV.current = FV;
      const {
        tier: rV
      } = FV, ZV = (0, uV.b)(GV);
      (0, kV.useEffect)((() => (mV.current = !0, () => {
        mV.current = !1
      })), []), (0, kV.useEffect)((() => {
        null === yV || BV.current || (BV.current = !0, wV(!0), (0, JV.d)(rV, yV).then((VV => {
          mV.current ? (wV(!1), tV(VV)) : null !== VV && AV.i.showMessage({
            translationKey: VV
          })
        })))
      }), [yV, rV]);
      return (0, CV.jsxs)(CV.Fragment, {
        children: [(0, CV.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === iV && (0, CV.jsx)(UV, {
            reward: GV
          }), "claimable" === iV && (0, CV.jsx)(cV.h, {
            loading: lV,
            padDefaultFocus: !0,
            onClick: () => {
              XV(dV ? "use" : void 0)
            },
            children: jV(dV ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== KV || YV) && (0, CV.jsx)(cV.h, {
            className: "SeasonPassRewardPreviewSkip",
            loading: YV,
            padDefaultFocus: !0,
            onClick: () => {
              null !== KV && (async VV => {
                MV();
                const FV = await (0, JV.c)(jV, eV.code, GV, rV, VV);
                LV(FV ? VV : null)
              })(KV)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${rV}:${KV}`
            },
            children: (0, CV.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [jV("seasonPass:skipToTier", {
                tier: rV
              }), (0, CV.jsx)("span", {
                children: "\xb7"
              }), (0, CV.jsx)(TV.j, {
                amount: null !== KV && void 0 !== KV ? KV : yV
              })]
            })
          }), !fV && gV && (0, CV.jsxs)(cV.m, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              MV(), (0, EV.e)(`seasonPassLocked:${ZV}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: ZV
            },
            children: [(0, CV.jsx)(OV.c, {}), " ", jV("homePage:getHyperRank")]
          })]
        }), "claimable" === iV && dV && (0, CV.jsxs)(pV.c, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: lV,
          onClick: () => {
            const VV = FV;
            XV("save").then((GV => {
              const FV = DV.current;
              GV && mV.current && FV.tier === VV.tier && FV.track === VV.track && MV()
            }))
          },
          children: [(0, CV.jsx)(aV.c, {}), jV("seasonPass:saveForLater")]
        }), null !== oV && (0, CV.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, CV.jsx)(RV.e, {
            name: "triangle-exclamation"
          }), " ", jV(oV)]
        })]
      })
    }
    var ZV = FV(5385),
      WV = FV(4925);
    let vV = null;

    function SV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      PV((0, CV.jsx)(xV, {
        reward: VV,
        rewardKey: GV,
        confirmedSkipPrice: FV
      }))
    }

    function PV(VV) {
      const GV = dV.NotificationProvider.showCustomPopup({
        body: VV
      });
      vV = GV, GV.getResult().finally((() => {
        vV === GV && (vV = null)
      }))
    }

    function HV() {
      var VV;
      null === (VV = vV) || void 0 === VV || VV.tearDownNotification()
    }
    const nV = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function xV(VV) {
      var GV;
      let {
        reward: FV,
        rewardKey: iV,
        confirmedSkipPrice: KV
      } = VV;
      const {
        t: yV,
        selectedLanguage: dV
      } = (0, IV.D)(), {
        userContext: gV
      } = (0, wV.e)(), oV = (0, LV.d)("listen"), qV = "loaded" === oV.status ? oV.view : null, AV = (0, XV.C)(FV), TV = (0, kV.useMemo)((() => null === AV ? (0, XV.u)(FV) : null), [FV, AV]), {
        tier: cV,
        track: pV
      } = iV, aV = null !== qV && cV === qV.config.tierCount, BV = null !== (GV = null === qV || void 0 === qV ? void 0 : qV.tileState(iV)) && void 0 !== GV ? GV : null, mV = (0, jV.g)((0, XV.r)(FV)), DV = (0, ZV.A)(), UV = "superGemBonus" === FV.kind && "claimed" === BV ? FV.bundleSku : null, {
        bonuses: JV,
        loading: EV
      } = (0, WV.d)(null !== UV), uV = null === UV ? void 0 : JV.get(UV), vV = (null === uV || void 0 === uV ? void 0 : uV.track) === pV ? "held" : BV;
      return (0, CV.jsxs)("div", {
        className: lV()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${pV}`, {
          SeasonPassRewardPreviewFinal: aV
        }),
        children: [(0, CV.jsx)(eV.d, {
          children: (0, XV.n)(FV, yV, dV.code)
        }), (0, CV.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, CV.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: yV("seasonPass:previewTier", {
              tier: cV
            })
          }), (0, CV.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === pV ? (0, CV.jsx)(OV.c, {}) : (0, CV.jsx)(RV.e, {
              name: "star"
            }), yV("hyper" === pV ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), aV && (0, CV.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: yV("seasonPass:finalReward")
          })]
        }), (0, CV.jsxs)("div", {
          className: lV()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== mV.src
          }),
          style: null !== mV.src ? {
            "--previewGameArt": `url("${mV.src}")`
          } : void 0,
          children: [null !== AV && (0, CV.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, CV.jsx)(YV.d, {
              profileEffect: AV,
              name: gV.getPlayerName(),
              cosmetics: gV.getPlayerCosmetics()
            })
          }), null !== TV && (0, CV.jsx)(zV, {
            outfit: TV
          }), null === AV && null === TV && (0, CV.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, CV.jsx)(tV.e, {
              reward: FV
            })
          })]
        }), null !== qV && null !== BV && "empty" !== BV && (0, CV.jsxs)(CV.Fragment, {
          children: [!EV && null !== vV && "empty" !== vV && (0, CV.jsxs)("div", {
            className: lV()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${vV}`),
            children: [(0, CV.jsx)(RV.e, {
              name: nV[vV]
            }), sV(yV, qV, iV, vV, FV)]
          }), (0, CV.jsx)(rV, {
            reward: FV,
            rewardKey: iV,
            tileState: BV,
            claiming: "loaded" === oV.status && oV.claimingKeys.has((0, MV.w)(iV)),
            hasHyperRank: qV.state.hasHyperRank,
            skipPrice: (0, MV.s)(qV) && ("free" === pV || qV.state.hasHyperRank) ? (0, fV.h)(qV.config, qV.state.xp, cV) : null,
            confirmedSkipPrice: KV,
            boostChoice: (0, MV.v)(FV, qV, DV),
            onClaim: VV => LV.b.claim(iV, VV),
            closePreview: HV,
            reopenPreview: VV => {
              SV(FV, iV, VV)
            }
          })]
        })]
      })
    }

    function sV(VV, GV, FV, kV, iV) {
      let {
        tier: lV,
        track: fV
      } = FV;
      const KV = "hyper" === fV && !GV.state.hasHyperRank;
      switch (kV) {
        case "held":
          return "superGemBonus" === iV.kind ? VV("superGemBonuses:previewHeld", {
            bonus: iV.bonusGems.toLocaleString()
          }) : VV("seasonPass:claimed");
        case "claimed":
          return VV("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === iV.kind ? VV("superGemBonuses:previewClaimable") : VV("seasonPass:previewClaimable");
        case "needsHyper":
          return VV("seasonPass:previewNeedsHyper");
        default:
          return (0, MV.s)(GV) ? VV(KV ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: lV
          }) : VV("seasonPass:seasonOver")
      }
    }

    function NV(VV) {
      return void 0 !== VV && !((GV = VV).endsWith("_none") || GV === yV.i);
      var GV
    }

    function zV(VV) {
      let {
        outfit: GV,
        fallback: FV
      } = VV;
      const {
        userContext: iV
      } = (0, wV.e)(), lV = (0, kV.useRef)(null), {
        previewEmote: fV,
        playEmote: yV
      } = (0, oV.f)(), [IV, dV] = (0, kV.useState)(!1), XV = GV.emote, MV = NV(GV.cosmetics.cape) || NV(GV.cosmetics.back) ? KV.e.showcase.yaw : null;
      return IV && void 0 !== FV ? FV : (0, CV.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, CV.jsx)(gV.b, {
          ref: lV,
          framing: "showcase",
          forcedCosmetics: GV.cosmetics,
          turntableFromYaw: MV,
          Qd: fV.id,
          emotePlaySeq: fV.seq,
          onReady: () => {
            var VV, GV;
            null === (VV = lV.current) || void 0 === VV || VV.resetCamera(), null === (GV = lV.current) || void 0 === GV || GV.setAllCosmetics(iV.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== XV && yV(XV)
          },
          onSetupFailed: () => {
            dV(!0)
          }
        })
      })
    }
  },
  39442: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      d: () => XV
    });
    FV(5364);
    var kV = FV(1996),
      iV = FV(4713),
      lV = FV(5167),
      fV = FV(5387),
      KV = FV(4784),
      yV = FV(5232),
      IV = FV(1444);

    function dV(VV, GV, FV, kV, iV) {
      const fV = (0, IV.jsxs)(IV.Fragment, {
        children: [(0, IV.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, IV.jsx)(yV.e, {
            reward: FV
          })
        }), (0, IV.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, IV.jsx)("b", {
            children: VV("seasonPass:skipCardTitle", {
              tier: kV
            })
          }), (0, IV.jsx)("span", {
            children: VV("seasonPass:skipCardDetail", {
              reward: (0, lV.n)(FV, VV, GV)
            })
          })]
        })]
      });
      return (0, KV.h)(VV("seasonPass:skipTitle"), fV, iV, "seasonPassSkip")
    }
    async function XV(VV, GV) {
      const FV = await fV.b.skipToTier(VV, GV);
      return iV.premiumCurrencyWalletStore.refresh(), null === FV && (0, kV.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${VV}:${GV}`
      }), FV
    }
  },
  38945: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => fV
    });
    var kV = FV(2645),
      iV = FV(2019);
    const lV = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(VV, GV) {
        VV !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = VV;
        for (const [kV, iV] of GV) this.pending.set(kV, iV);
        if (null !== this.timer) return;
        const FV = this.lastSentAt + 1100 - Date.now();
        FV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(VV) {
        const GV = Array.from(this.pending, (VV => {
          let [GV, FV] = VV;
          return {
            Ii: GV,
            di: FV
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const FV = ++this.sends;
        for (const {
            Ii: iV
          }
          of GV) this.latestSend.set(iV, FV);
        const kV = VV => {
            for (const {
                Ii: kV
              }
              of GV) this.latestSend.get(kV) === FV && (VV ? this.unsaved.delete(kV) : this.unsaved.set(kV, FV))
          },
          lV = this.heldWaiters;
        this.heldWaiters = [];
        const fV = iV.e.updateCosmetics(VV, GV).then((() => (kV(!0), !0)), (VV => (console.error("Failed to update cosmetics", VV), kV(!1), !1))),
          KV = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([KV, fV]).then((VV => {
          let [GV, FV] = VV;
          return this.sendsInFlight--, GV && FV
        })), this.inFlight.then((VV => {
          for (const GV of lV) GV(VV)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(VV) {
        return [...this.unsaved.values()].some((GV => GV > VV))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((VV => {
          this.heldWaiters.push(VV)
        }))
      }
    };

    function fV() {
      const VV = lV.sendCount;
      return {
        whenSaved: async () => {
          const GV = await lV.whenSaved();
          return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
        }
      }
    }

    function KV(VV, GV) {
      for (const [FV, kV] of GV) VV.setPlayerCosmetics(FV, kV);
      if (null === kV.gameBridge.latest("connectedGame").websocketUrl) lV.save(VV, GV);
      else
        for (const [FV, iV] of GV) kV.gameBridge.send("updateMyCosmetic", {
          Ii: FV,
          di: iV
        })
    }
  },
  39460: () => {},
  39469: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);