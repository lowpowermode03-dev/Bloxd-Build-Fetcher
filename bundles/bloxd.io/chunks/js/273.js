export const id = 273;
export const ids = [273];
export const modules = {
  39354: (II, LI, eI) => {
    eI.d(LI, {
      e: () => zI,
      h: () => dI,
      k: () => pI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1985),
      KI = eI(692),
      SI = eI(4036),
      fI = eI(1438),
      GI = eI(2629),
      uI = eI(1853),
      yI = eI(2734),
      TI = eI(3137),
      HI = eI(3210),
      vI = eI(4588),
      cI = eI(3853),
      JI = eI(4793),
      BI = eI(5203),
      hI = eI(1336);

    function pI(II, LI) {
      (0, GI.usePurchasesAllowed)(), (0, JI.j)();
      const eI = LI && (0, aI.f)(KI.e.id, Date.now());
      return (0, cI.k)() && (!II || eI)
    }

    function zI(II) {
      let {
        waitingCount: LI,
        hasHyperRank: eI,
        accruing: AI
      } = II;
      const {
        t: GI
      } = (0, fI.C)(), TI = pI(eI, AI), cI = AI && (0, aI.f)(KI.e.id, Date.now()), JI = (0, BI.f)(TI && cI);
      if (!TI) return null;
      const zI = () => {
          (0, vI.d)({
            productId: SI.j.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        CI = XI()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: JI
        });
      return eI ? (0, hI.jsxs)("div", {
        className: CI,
        children: [(0, hI.jsxs)(uI.q, {
          className: "SeasonPassHyperUpsellButton",
          onClick: zI,
          children: [HI.d, " ", GI("homePage:giftHyperRank")]
        }), JI && (0, hI.jsx)(BI.d, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, hI.jsxs)("div", {
        className: CI,
        children: [LI > 0 && (0, hI.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === LI ? GI("seasonPass:hyperRewardWaiting") : GI("seasonPass:hyperRewardsWaiting", {
            count: LI
          })
        }), (0, hI.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, hI.jsxs)(uI.q, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              dI("seasonPass")
            },
            children: [(0, hI.jsx)(yI.b, {}), " ", GI("homePage:getHyperRank")]
          }), LI > 0 && (0, hI.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: LI
          })]
        }), cI && (0, hI.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, hI.jsxs)(uI.W, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: GI("homePage:giftHyperRank"),
            onClick: zI,
            children: [HI.d, JI ? (0, hI.jsxs)(hI.Fragment, {
              children: [(0, hI.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", GI("homePage:giftHyperRank")]
              }), (0, hI.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", GI("general:gift")]
              })]
            }) : (0, hI.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", GI("general:gift")]
            })]
          }), JI && (0, hI.jsx)(BI.d, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function dI(II) {
      (0, aI.f)(KI.e.id, Date.now()) ? (0, vI.d)({
        productId: SI.j.id,
        start: "me",
        source: II
      }) : (0, TI.r)({
        mode: "self",
        source: II,
        openItem: "superRank"
      })
    }
  },
  39342: (II, LI, eI) => {
    eI.d(LI, {
      c: () => PI,
      g: () => rI,
      j: () => YI,
      k: () => xI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(5062),
      SI = eI(4388),
      fI = eI(703);
    var GI = eI(1438),
      uI = eI(1736),
      yI = eI(5034),
      TI = eI(5213),
      HI = eI(5236),
      vI = eI(5083),
      cI = eI(1771),
      JI = eI(1559),
      BI = eI(4380),
      hI = eI(4804),
      pI = eI(1367),
      zI = eI(4856),
      dI = eI(2734),
      CI = eI(5076),
      wI = eI(2629),
      mI = eI(2120),
      UI = eI(4089),
      sI = eI(1853),
      WI = eI(2896),
      FI = eI(6493),
      lI = eI(38864),
      nI = eI(4473),
      DI = eI(3846),
      OI = eI(1336);

    function MI(II) {
      let {
        reward: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), {
        userContext: AI
      } = (0, pI.d)(), XI = (0, DI.b)(), aI = AI.getOwnedCosmeticPacks(), KI = (0, yI.s)(LI);
      if ("cosmetic" !== LI.kind || null === LI.pack || !aI.includes(LI.pack) || null === KI) return null;
      const SI = function(II, LI, eI) {
        if (0 === Object.keys(eI.cosmetics).length) return null === eI.emote ? null : (0, nI.u)(II).includes(eI.emote) ? [] : [
          ["emote", (0, nI.h)(II, eI.emote)]
        ];
        return (0, nI.q)(II, eI.cosmetics, LI)
      }(AI, aI, KI);
      if (null === SI) return null;
      const fI = 0 === SI.length;
      return (0, OI.jsxs)(sI.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: fI,
        onClick: () => {
          (0, lI.e)(AI, SI), XI()
        },
        children: [fI && (0, OI.jsx)(cI.d, {
          name: "check"
        }), eI(fI ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var NI = eI(39351),
      ZI = eI(39354),
      jI = eI(5080);

    function QI(II) {
      let {
        reward: LI,
        rewardKey: eI,
        tileState: XI,
        claiming: aI,
        hasHyperRank: KI,
        skipPrice: SI,
        confirmedSkipPrice: fI,
        boostChoice: uI,
        onClaim: yI,
        closePreview: TI,
        reopenPreview: HI
      } = II;
      const {
        t: vI,
        selectedLanguage: JI
      } = (0, GI.C)(), BI = (0, wI.usePurchasesAllowed)(), [hI, pI] = (0, AI.useState)(!1), [zI, CI] = (0, AI.useState)(null), lI = (0, AI.useRef)(!1), nI = (0, AI.useRef)(!0), DI = (0, AI.useRef)(eI);
      DI.current = eI;
      const {
        tier: QI
      } = eI, iI = (0, jI.d)(LI);
      (0, AI.useEffect)((() => (nI.current = !0, () => {
        nI.current = !1
      })), []), (0, AI.useEffect)((() => {
        null === fI || lI.current || (lI.current = !0, pI(!0), (0, NI.d)(QI, fI).then((II => {
          nI.current ? (pI(!1), CI(II)) : null !== II && mI.i.showMessage({
            translationKey: II
          })
        })))
      }), [fI, QI]);
      return (0, OI.jsxs)(OI.Fragment, {
        children: [(0, OI.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === XI && (0, OI.jsx)(MI, {
            reward: LI
          }), "claimable" === XI && (0, OI.jsx)(sI.k, {
            loading: aI,
            padDefaultFocus: !0,
            onClick: () => {
              yI(uI ? "use" : void 0)
            },
            children: vI(uI ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== SI || hI) && (0, OI.jsx)(sI.k, {
            className: "SeasonPassRewardPreviewSkip",
            loading: hI,
            padDefaultFocus: !0,
            onClick: () => {
              null !== SI && (async II => {
                TI();
                const eI = await (0, NI.b)(vI, JI.code, LI, QI, II);
                HI(eI ? II : null)
              })(SI)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${QI}:${SI}`
            },
            children: (0, OI.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [vI("seasonPass:skipToTier", {
                tier: QI
              }), (0, OI.jsx)("span", {
                children: "\xb7"
              }), (0, OI.jsx)(UI.k, {
                amount: null !== SI && void 0 !== SI ? SI : fI
              })]
            })
          }), !KI && BI && (0, OI.jsxs)(sI.q, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              TI(), (0, ZI.h)(`seasonPassLocked:${iI}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: iI
            },
            children: [(0, OI.jsx)(dI.b, {}), " ", vI("homePage:getHyperRank")]
          })]
        }), "claimable" === XI && uI && (0, OI.jsxs)(WI.b, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: aI,
          onClick: () => {
            const II = eI;
            yI("save").then((LI => {
              const eI = DI.current;
              LI && nI.current && eI.tier === II.tier && eI.track === II.track && TI()
            }))
          },
          children: [(0, OI.jsx)(FI.d, {}), vI("seasonPass:saveForLater")]
        }), null !== zI && (0, OI.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, OI.jsx)(cI.d, {
            name: "triangle-exclamation"
          }), " ", vI(zI)]
        })]
      })
    }
    var iI = eI(5231),
      VI = eI(4770);
    let EI = null;

    function xI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      YI((0, OI.jsx)(qI, {
        reward: II,
        rewardKey: LI,
        confirmedSkipPrice: eI
      }))
    }

    function YI(II) {
      const LI = uI.NotificationProvider.showCustomPopup({
        body: II
      });
      EI = LI, LI.getResult().finally((() => {
        EI === LI && (EI = null)
      }))
    }

    function rI() {
      var II;
      null === (II = EI) || void 0 === II || II.tearDownNotification()
    }
    const RI = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function qI(II) {
      var LI;
      let {
        reward: eI,
        rewardKey: XI,
        confirmedSkipPrice: SI
      } = II;
      const {
        t: fI,
        selectedLanguage: uI
      } = (0, GI.C)(), {
        userContext: BI
      } = (0, pI.d)(), zI = (0, HI.d)("listen"), wI = "loaded" === zI.status ? zI.view : null, mI = (0, yI.A)(eI), UI = (0, AI.useMemo)((() => null === mI ? (0, yI.s)(eI) : null), [eI, mI]), {
        tier: sI,
        track: WI
      } = XI, FI = null !== wI && sI === wI.config.tierCount, lI = null !== (LI = null === wI || void 0 === wI ? void 0 : wI.tileState(XI)) && void 0 !== LI ? LI : null, nI = (0, vI.c)((0, yI.m)(eI)), DI = (0, iI.w)(), MI = "superGemBonus" === eI.kind && "claimed" === lI ? eI.bundleSku : null, {
        bonuses: NI,
        loading: ZI
      } = (0, VI.b)(null !== MI), jI = null === MI ? void 0 : NI.get(MI), EI = (null === jI || void 0 === jI ? void 0 : jI.track) === WI ? "held" : lI;
      return (0, OI.jsxs)("div", {
        className: aI()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${WI}`, {
          SeasonPassRewardPreviewFinal: FI
        }),
        children: [(0, OI.jsx)(JI.c, {
          children: (0, yI.k)(eI, fI, uI.code)
        }), (0, OI.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, OI.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: fI("seasonPass:previewTier", {
              tier: sI
            })
          }), (0, OI.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === WI ? (0, OI.jsx)(dI.b, {}) : (0, OI.jsx)(cI.d, {
              name: "star"
            }), fI("hyper" === WI ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), FI && (0, OI.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: fI("seasonPass:finalReward")
          })]
        }), (0, OI.jsxs)("div", {
          className: aI()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== nI.src
          }),
          style: null !== nI.src ? {
            "--previewGameArt": `url("${nI.src}")`
          } : void 0,
          children: [null !== mI && (0, OI.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, OI.jsx)(hI.e, {
              profileEffect: mI,
              name: BI.getPlayerName(),
              cosmetics: BI.getPlayerCosmetics()
            })
          }), null !== UI && (0, OI.jsx)(PI, {
            outfit: UI
          }), null === mI && null === UI && (0, OI.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, OI.jsx)(CI.d, {
              reward: eI
            })
          })]
        }), null !== wI && null !== lI && "empty" !== lI && (0, OI.jsxs)(OI.Fragment, {
          children: [!ZI && null !== EI && "empty" !== EI && (0, OI.jsxs)("div", {
            className: aI()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${EI}`),
            children: [(0, OI.jsx)(cI.d, {
              name: RI[EI]
            }), tI(fI, wI, XI, EI, eI)]
          }), (0, OI.jsx)(QI, {
            reward: eI,
            rewardKey: XI,
            tileState: lI,
            claiming: "loaded" === zI.status && zI.claimingKeys.has((0, TI.t)(XI)),
            hasHyperRank: wI.state.hasHyperRank,
            skipPrice: (0, TI.l)(wI) && ("free" === WI || wI.state.hasHyperRank) ? (0, KI.e)(wI.config, wI.state.xp, sI) : null,
            confirmedSkipPrice: SI,
            boostChoice: (0, TI.p)(eI, wI, DI),
            onClaim: II => HI.c.claim(XI, II),
            closePreview: rI,
            reopenPreview: II => {
              xI(eI, XI, II)
            }
          })]
        })]
      })
    }

    function tI(II, LI, eI, AI, XI) {
      let {
        tier: aI,
        track: KI
      } = eI;
      const SI = "hyper" === KI && !LI.state.hasHyperRank;
      switch (AI) {
        case "held":
          return "superGemBonus" === XI.kind ? II("superGemBonuses:previewHeld", {
            bonus: XI.bonusGems.toLocaleString()
          }) : II("seasonPass:claimed");
        case "claimed":
          return II("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === XI.kind ? II("superGemBonuses:previewClaimable") : II("seasonPass:previewClaimable");
        case "needsHyper":
          return II("seasonPass:previewNeedsHyper");
        default:
          return (0, TI.l)(LI) ? II(SI ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: aI
          }) : II("seasonPass:seasonOver")
      }
    }

    function gI(II) {
      return void 0 !== II && !((LI = II).endsWith("_none") || LI === fI.d);
      var LI
    }

    function PI(II) {
      let {
        outfit: LI,
        fallback: eI
      } = II;
      const {
        userContext: XI
      } = (0, pI.d)(), aI = (0, AI.useRef)(null), {
        previewEmote: KI,
        playEmote: fI
      } = (0, zI.f)(), [GI, uI] = (0, AI.useState)(!1), yI = LI.emote, TI = gI(LI.cosmetics.cape) || gI(LI.cosmetics.back) ? SI.b.showcase.yaw : null;
      return GI && void 0 !== eI ? eI : (0, OI.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, OI.jsx)(BI.c, {
          ref: aI,
          framing: "showcase",
          forcedCosmetics: LI.cosmetics,
          turntableFromYaw: TI,
          py: KI.id,
          emotePlaySeq: KI.seq,
          onReady: () => {
            var II, LI;
            null === (II = aI.current) || void 0 === II || II.resetCamera(), null === (LI = aI.current) || void 0 === LI || LI.setAllCosmetics(XI.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== yI && fI(yI)
          },
          onSetupFailed: () => {
            uI(!0)
          }
        })
      })
    }
  },
  39351: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      d: () => yI
    });
    eI(5208);
    var AI = eI(1887),
      XI = eI(4558),
      aI = eI(5034),
      KI = eI(5236),
      SI = eI(4622),
      fI = eI(5076),
      GI = eI(1336);

    function uI(II, LI, eI, AI, XI) {
      const KI = (0, GI.jsxs)(GI.Fragment, {
        children: [(0, GI.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, GI.jsx)(fI.d, {
            reward: eI
          })
        }), (0, GI.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, GI.jsx)("b", {
            children: II("seasonPass:skipCardTitle", {
              tier: AI
            })
          }), (0, GI.jsx)("span", {
            children: II("seasonPass:skipCardDetail", {
              reward: (0, aI.k)(eI, II, LI)
            })
          })]
        })]
      });
      return (0, SI.i)(II("seasonPass:skipTitle"), KI, XI, "seasonPassSkip")
    }
    async function yI(II, LI) {
      const eI = await KI.c.skipToTier(II, LI);
      return XI.premiumCurrencyWalletStore.refresh(), null === eI && (0, AI.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${II}:${LI}`
      }), eI
    }
  },
  38864: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => KI
    });
    var AI = eI(2532),
      XI = eI(1905);
    const aI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(II, LI) {
        II !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = II;
        for (const [AI, XI] of LI) this.pending.set(AI, XI);
        if (null !== this.timer) return;
        const eI = this.lastSentAt + 1100 - Date.now();
        eI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const LI = Array.from(this.pending, (II => {
          let [LI, eI] = II;
          return {
            rI: LI,
            RI: eI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const eI = ++this.sends;
        for (const {
            rI: XI
          }
          of LI) this.latestSend.set(XI, eI);
        const AI = II => {
            for (const {
                rI: AI
              }
              of LI) this.latestSend.get(AI) === eI && (II ? this.unsaved.delete(AI) : this.unsaved.set(AI, eI))
          },
          aI = this.heldWaiters;
        this.heldWaiters = [];
        const KI = XI.b.updateCosmetics(II, LI).then((() => (AI(!0), !0)), (II => (console.error("Failed to update cosmetics", II), AI(!1), !1))),
          SI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([SI, KI]).then((II => {
          let [LI, eI] = II;
          return this.sendsInFlight--, LI && eI
        })), this.inFlight.then((II => {
          for (const LI of aI) LI(II)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(II) {
        return [...this.unsaved.values()].some((LI => LI > II))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((II => {
          this.heldWaiters.push(II)
        }))
      }
    };

    function KI() {
      const II = aI.sendCount;
      return {
        whenSaved: async () => {
          const LI = await aI.whenSaved();
          return aI.failedSince(II) ? "failed" : LI ? "saved" : "unsaved"
        }
      }
    }

    function SI(II, LI) {
      for (const [eI, AI] of LI) II.setPlayerCosmetics(eI, AI);
      if (null === AI.gameBridge.latest("connectedGame").websocketUrl) aI.save(II, LI);
      else
        for (const [eI, XI] of LI) AI.gameBridge.send("updateMyCosmetic", {
          rI: eI,
          RI: XI
        })
    }
  },
  39364: () => {},
  39366: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);