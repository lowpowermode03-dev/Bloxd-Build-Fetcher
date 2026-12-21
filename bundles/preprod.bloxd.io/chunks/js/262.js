export const id = 262;
export const ids = [262];
export const modules = {
  38988: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => TE,
      f: () => yE,
      g: () => JE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(2101),
      lE = XE(728),
      UE = XE(4157),
      DE = XE(1530),
      qE = XE(2714),
      CE = XE(1991),
      IE = XE(2804),
      cE = XE(3223),
      LE = XE(3306),
      ME = XE(4677),
      eE = XE(3960),
      AE = XE(4890),
      PE = XE(5309),
      oE = XE(1412);

    function JE(EE, mE) {
      (0, qE.usePurchasesAllowed)(), (0, AE.i)();
      const XE = mE && (0, pE.f)(lE.f.id, Date.now());
      return (0, eE.i)() && (!EE || XE)
    }

    function TE(EE) {
      let {
        waitingCount: mE,
        hasHyperRank: XE,
        accruing: uE
      } = EE;
      const {
        t: qE
      } = (0, DE.F)(), cE = JE(XE, uE), eE = uE && (0, pE.f)(lE.f.id, Date.now()), AE = (0, PE.d)(cE && eE);
      if (!cE) return null;
      const TE = () => {
          (0, ME.e)({
            productId: UE.j.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        bE = OE()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: AE
        });
      return XE ? (0, oE.jsxs)("div", {
        className: bE,
        children: [(0, oE.jsxs)(CE.s, {
          className: "SeasonPassHyperUpsellButton",
          onClick: TE,
          children: [LE.e, " ", qE("homePage:giftHyperRank")]
        }), AE && (0, oE.jsx)(PE.b, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, oE.jsxs)("div", {
        className: bE,
        children: [mE > 0 && (0, oE.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === mE ? qE("seasonPass:hyperRewardWaiting") : qE("seasonPass:hyperRewardsWaiting", {
            count: mE
          })
        }), (0, oE.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, oE.jsxs)(CE.s, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              yE("seasonPass")
            },
            children: [(0, oE.jsx)(IE.e, {}), " ", qE("homePage:getHyperRank")]
          }), mE > 0 && (0, oE.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: mE
          })]
        }), eE && (0, oE.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, oE.jsxs)(CE.V, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: qE("homePage:giftHyperRank"),
            onClick: TE,
            children: [LE.e, AE ? (0, oE.jsxs)(oE.Fragment, {
              children: [(0, oE.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", qE("homePage:giftHyperRank")]
              }), (0, oE.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", qE("general:gift")]
              })]
            }) : (0, oE.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", qE("general:gift")]
            })]
          }), AE && (0, oE.jsx)(PE.b, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function yE(EE) {
      (0, pE.f)(lE.f.id, Date.now()) ? (0, ME.e)({
        productId: UE.j.id,
        start: "me",
        source: EE
      }) : (0, cE.i)({
        mode: "self",
        source: EE,
        openItem: "superRank"
      })
    }
  },
  38976: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => ZE,
      h: () => nE,
      l: () => vE,
      p: () => GE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(5183),
      UE = XE(4493),
      DE = XE(735);
    var qE = XE(1530),
      CE = XE(1850),
      IE = XE(5136),
      cE = XE(5323),
      LE = XE(5342),
      ME = XE(5207),
      eE = XE(1897),
      AE = XE(1640),
      PE = XE(4487),
      oE = XE(4906),
      JE = XE(1441),
      TE = XE(4955),
      yE = XE(2804),
      bE = XE(5193),
      HE = XE(2714),
      hE = XE(2219),
      jE = XE(4216),
      zE = XE(1991),
      QE = XE(2936),
      SE = XE(6682),
      iE = XE(38375),
      sE = XE(4559),
      RE = XE(3951),
      BE = XE(1412);

    function fE(EE) {
      let {
        reward: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), {
        userContext: uE
      } = (0, JE.d)(), OE = (0, RE.c)(), pE = uE.getOwnedCosmeticPacks(), lE = (0, IE.z)(mE);
      if ("cosmetic" !== mE.kind || null === mE.pack || !pE.includes(mE.pack) || null === lE) return null;
      const UE = function(EE, mE, XE) {
        if (0 === Object.keys(XE.cosmetics).length) return null === XE.emote ? null : (0, sE.v)(EE).includes(XE.emote) ? [] : [
          ["emote", (0, sE.j)(EE, XE.emote)]
        ];
        return (0, sE.s)(EE, XE.cosmetics, mE)
      }(uE, pE, lE);
      if (null === UE) return null;
      const DE = 0 === UE.length;
      return (0, BE.jsxs)(zE.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: DE,
        onClick: () => {
          (0, iE.d)(uE, UE), OE()
        },
        children: [DE && (0, BE.jsx)(eE.d, {
          name: "check"
        }), XE(DE ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var KE = XE(38979),
      gE = XE(38988),
      WE = XE(5198);

    function xE(EE) {
      let {
        reward: mE,
        rewardKey: XE,
        tileState: OE,
        claiming: pE,
        hasHyperRank: lE,
        skipPrice: UE,
        confirmedSkipPrice: DE,
        boostChoice: CE,
        onClaim: IE,
        closePreview: cE,
        reopenPreview: LE
      } = EE;
      const {
        t: ME,
        selectedLanguage: AE
      } = (0, qE.F)(), PE = (0, HE.usePurchasesAllowed)(), [oE, JE] = (0, uE.useState)(!1), [TE, bE] = (0, uE.useState)(null), iE = (0, uE.useRef)(!1), sE = (0, uE.useRef)(!0), RE = (0, uE.useRef)(XE);
      RE.current = XE;
      const {
        tier: xE
      } = XE, NE = (0, WE.d)(mE);
      (0, uE.useEffect)((() => (sE.current = !0, () => {
        sE.current = !1
      })), []), (0, uE.useEffect)((() => {
        null === DE || iE.current || (iE.current = !0, JE(!0), (0, KE.f)(xE, DE).then((EE => {
          sE.current ? (JE(!1), bE(EE)) : null !== EE && hE.g.showMessage({
            translationKey: EE
          })
        })))
      }), [DE, xE]);
      return (0, BE.jsxs)(BE.Fragment, {
        children: [(0, BE.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === OE && (0, BE.jsx)(fE, {
            reward: mE
          }), "claimable" === OE && (0, BE.jsx)(zE.o, {
            loading: pE,
            padDefaultFocus: !0,
            onClick: () => {
              IE(CE ? "use" : void 0)
            },
            children: ME(CE ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== UE || oE) && (0, BE.jsx)(zE.o, {
            className: "SeasonPassRewardPreviewSkip",
            loading: oE,
            padDefaultFocus: !0,
            onClick: () => {
              null !== UE && (async EE => {
                cE();
                const XE = await (0, KE.d)(ME, AE.code, mE, xE, EE);
                LE(XE ? EE : null)
              })(UE)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${xE}:${UE}`
            },
            children: (0, BE.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [ME("seasonPass:skipToTier", {
                tier: xE
              }), (0, BE.jsx)("span", {
                children: "\xb7"
              }), (0, BE.jsx)(jE.f, {
                amount: null !== UE && void 0 !== UE ? UE : DE
              })]
            })
          }), !lE && PE && (0, BE.jsxs)(zE.s, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              cE(), (0, gE.f)(`seasonPassLocked:${NE}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: NE
            },
            children: [(0, BE.jsx)(yE.e, {}), " ", ME("homePage:getHyperRank")]
          })]
        }), "claimable" === OE && CE && (0, BE.jsxs)(QE.e, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: pE,
          onClick: () => {
            const EE = XE;
            IE("save").then((mE => {
              const XE = RE.current;
              mE && sE.current && XE.tier === EE.tier && XE.track === EE.track && cE()
            }))
          },
          children: [(0, BE.jsx)(SE.d, {}), ME("seasonPass:saveForLater")]
        }), null !== TE && (0, BE.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, BE.jsx)(eE.d, {
            name: "triangle-exclamation"
          }), " ", ME(TE)]
        })]
      })
    }
    var NE = XE(5339),
      FE = XE(4864);
    let wE = null;

    function GE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      vE((0, BE.jsx)(YE, {
        reward: EE,
        rewardKey: mE,
        confirmedSkipPrice: XE
      }))
    }

    function vE(EE) {
      const mE = CE.NotificationProvider.showCustomPopup({
        body: EE
      });
      wE = mE, mE.getResult().finally((() => {
        wE === mE && (wE = null)
      }))
    }

    function nE() {
      var EE;
      null === (EE = wE) || void 0 === EE || EE.tearDownNotification()
    }
    const VE = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function YE(EE) {
      var mE;
      let {
        reward: XE,
        rewardKey: OE,
        confirmedSkipPrice: UE
      } = EE;
      const {
        t: DE,
        selectedLanguage: CE
      } = (0, qE.F)(), {
        userContext: PE
      } = (0, JE.d)(), TE = (0, LE.e)("listen"), HE = "loaded" === TE.status ? TE.view : null, hE = (0, IE.F)(XE), jE = (0, uE.useMemo)((() => null === hE ? (0, IE.z)(XE) : null), [XE, hE]), {
        tier: zE,
        track: QE
      } = OE, SE = null !== HE && zE === HE.config.tierCount, iE = null !== (mE = null === HE || void 0 === HE ? void 0 : HE.tileState(OE)) && void 0 !== mE ? mE : null, sE = (0, ME.g)((0, IE.t)(XE)), RE = (0, NE.H)(), fE = "superGemBonus" === XE.kind && "claimed" === iE ? XE.bundleSku : null, {
        bonuses: KE,
        loading: gE
      } = (0, FE.b)(null !== fE), WE = null === fE ? void 0 : KE.get(fE), wE = (null === WE || void 0 === WE ? void 0 : WE.track) === QE ? "held" : iE;
      return (0, BE.jsxs)("div", {
        className: pE()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${QE}`, {
          SeasonPassRewardPreviewFinal: SE
        }),
        children: [(0, BE.jsx)(AE.b, {
          children: (0, IE.p)(XE, DE, CE.code)
        }), (0, BE.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, BE.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: DE("seasonPass:previewTier", {
              tier: zE
            })
          }), (0, BE.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === QE ? (0, BE.jsx)(yE.e, {}) : (0, BE.jsx)(eE.d, {
              name: "star"
            }), DE("hyper" === QE ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), SE && (0, BE.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: DE("seasonPass:finalReward")
          })]
        }), (0, BE.jsxs)("div", {
          className: pE()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== sE.src
          }),
          style: null !== sE.src ? {
            "--previewGameArt": `url("${sE.src}")`
          } : void 0,
          children: [null !== hE && (0, BE.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, BE.jsx)(oE.d, {
              profileEffect: hE,
              name: PE.getPlayerName(),
              cosmetics: PE.getPlayerCosmetics()
            })
          }), null !== jE && (0, BE.jsx)(ZE, {
            outfit: jE
          }), null === hE && null === jE && (0, BE.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, BE.jsx)(bE.d, {
              reward: XE
            })
          })]
        }), null !== HE && null !== iE && "empty" !== iE && (0, BE.jsxs)(BE.Fragment, {
          children: [!gE && null !== wE && "empty" !== wE && (0, BE.jsxs)("div", {
            className: pE()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${wE}`),
            children: [(0, BE.jsx)(eE.d, {
              name: VE[wE]
            }), kE(DE, HE, OE, wE, XE)]
          }), (0, BE.jsx)(xE, {
            reward: XE,
            rewardKey: OE,
            tileState: iE,
            claiming: "loaded" === TE.status && TE.claimingKeys.has((0, cE.s)(OE)),
            hasHyperRank: HE.state.hasHyperRank,
            skipPrice: (0, cE.m)(HE) && ("free" === QE || HE.state.hasHyperRank) ? (0, lE.g)(HE.config, HE.state.xp, zE) : null,
            confirmedSkipPrice: UE,
            boostChoice: (0, cE.p)(XE, HE, RE),
            onClaim: EE => LE.b.claim(OE, EE),
            closePreview: nE,
            reopenPreview: EE => {
              GE(XE, OE, EE)
            }
          })]
        })]
      })
    }

    function kE(EE, mE, XE, uE, OE) {
      let {
        tier: pE,
        track: lE
      } = XE;
      const UE = "hyper" === lE && !mE.state.hasHyperRank;
      switch (uE) {
        case "held":
          return "superGemBonus" === OE.kind ? EE("superGemBonuses:previewHeld", {
            bonus: OE.bonusGems.toLocaleString()
          }) : EE("seasonPass:claimed");
        case "claimed":
          return EE("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === OE.kind ? EE("superGemBonuses:previewClaimable") : EE("seasonPass:previewClaimable");
        case "needsHyper":
          return EE("seasonPass:previewNeedsHyper");
        default:
          return (0, cE.m)(mE) ? EE(UE ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: pE
          }) : EE("seasonPass:seasonOver")
      }
    }

    function rE(EE) {
      return void 0 !== EE && !((mE = EE).endsWith("_none") || mE === DE.f);
      var mE
    }

    function ZE(EE) {
      let {
        outfit: mE,
        fallback: XE
      } = EE;
      const {
        userContext: OE
      } = (0, JE.d)(), pE = (0, uE.useRef)(null), {
        previewEmote: lE,
        playEmote: DE
      } = (0, TE.g)(), [qE, CE] = (0, uE.useState)(!1), IE = mE.emote, cE = rE(mE.cosmetics.cape) || rE(mE.cosmetics.back) ? UE.c.showcase.yaw : null;
      return qE && void 0 !== XE ? XE : (0, BE.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, BE.jsx)(PE.b, {
          ref: pE,
          framing: "showcase",
          forcedCosmetics: mE.cosmetics,
          turntableFromYaw: cE,
          WC: lE.id,
          emotePlaySeq: lE.seq,
          onReady: () => {
            var EE, mE;
            null === (EE = pE.current) || void 0 === EE || EE.resetCamera(), null === (mE = pE.current) || void 0 === mE || mE.setAllCosmetics(OE.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== IE && DE(IE)
          },
          onSetupFailed: () => {
            CE(!0)
          }
        })
      })
    }
  },
  38979: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      f: () => IE
    });
    XE(5314);
    var uE = XE(2018),
      OE = XE(4636),
      pE = XE(5136),
      lE = XE(5342),
      UE = XE(4714),
      DE = XE(5193),
      qE = XE(1412);

    function CE(EE, mE, XE, uE, OE) {
      const lE = (0, qE.jsxs)(qE.Fragment, {
        children: [(0, qE.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, qE.jsx)(DE.d, {
            reward: XE
          })
        }), (0, qE.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, qE.jsx)("b", {
            children: EE("seasonPass:skipCardTitle", {
              tier: uE
            })
          }), (0, qE.jsx)("span", {
            children: EE("seasonPass:skipCardDetail", {
              reward: (0, pE.p)(XE, EE, mE)
            })
          })]
        })]
      });
      return (0, UE.k)(EE("seasonPass:skipTitle"), lE, OE, "seasonPassSkip")
    }
    async function IE(EE, mE) {
      const XE = await lE.b.skipToTier(EE, mE);
      return OE.premiumCurrencyWalletStore.refresh(), null === XE && (0, uE.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${EE}:${mE}`
      }), XE
    }
  },
  38375: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      g: () => lE
    });
    var uE = XE(2630),
      OE = XE(2032);
    const pE = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(EE, mE) {
        EE !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = EE;
        for (const [uE, OE] of mE) this.pending.set(uE, OE);
        if (null !== this.timer) return;
        const XE = this.lastSentAt + 1100 - Date.now();
        XE <= 0 ? this.send(EE) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), XE), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(EE) {
        const mE = Array.from(this.pending, (EE => {
          let [mE, XE] = EE;
          return {
            Vm: mE,
            Ym: XE
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const XE = ++this.sends;
        for (const {
            Vm: OE
          }
          of mE) this.latestSend.set(OE, XE);
        const uE = EE => {
            for (const {
                Vm: uE
              }
              of mE) this.latestSend.get(uE) === XE && (EE ? this.unsaved.delete(uE) : this.unsaved.set(uE, XE))
          },
          pE = this.heldWaiters;
        this.heldWaiters = [];
        const lE = OE.b.updateCosmetics(EE, mE).then((() => (uE(!0), !0)), (EE => (console.error("Failed to update cosmetics", EE), uE(!1), !1))),
          UE = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([UE, lE]).then((EE => {
          let [mE, XE] = EE;
          return this.sendsInFlight--, mE && XE
        })), this.inFlight.then((EE => {
          for (const mE of pE) mE(EE)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(EE) {
        return [...this.unsaved.values()].some((mE => mE > EE))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((EE => {
          this.heldWaiters.push(EE)
        }))
      }
    };

    function lE() {
      const EE = pE.sendCount;
      return {
        whenSaved: async () => {
          const mE = await pE.whenSaved();
          return pE.failedSince(EE) ? "failed" : mE ? "saved" : "unsaved"
        }
      }
    }

    function UE(EE, mE) {
      for (const [XE, uE] of mE) EE.setPlayerCosmetics(XE, uE);
      if (null === uE.gameBridge.latest("connectedGame").websocketUrl) pE.save(EE, mE);
      else
        for (const [XE, OE] of mE) uE.gameBridge.send("updateMyCosmetic", {
          Vm: XE,
          Ym: OE
        })
    }
  },
  38996: () => {},
  38999: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);