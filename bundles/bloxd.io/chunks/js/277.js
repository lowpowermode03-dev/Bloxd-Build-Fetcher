export const id = 277;
export const ids = [277];
export const modules = {
  39479: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => si,
      f: () => Oi,
      j: () => di
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(2076),
      mi = Ui(413),
      li = Ui(4397),
      Gi = Ui(1470),
      Ii = Ui(2696),
      vi = Ui(1939),
      Si = Ui(2801),
      Pi = Ui(3235),
      Di = Ui(3324),
      Zi = Ui(4966),
      Xi = Ui(4013),
      Qi = Ui(5168),
      zi = Ui(5654),
      Yi = Ui(1366);

    function di(ii, ui) {
      (0, Ii.usePurchasesAllowed)(), (0, Qi.i)();
      const Ui = ui && (0, Wi.g)(mi.f.id, Date.now());
      return (0, Xi.j)() && (!ii || Ui)
    }

    function si(ii) {
      let {
        waitingCount: ui,
        hasHyperRank: Ui,
        accruing: ei
      } = ii;
      const {
        t: Ii
      } = (0, Gi.H)(), Pi = di(Ui, ei), Xi = ei && (0, Wi.g)(mi.f.id, Date.now()), Qi = (0, zi.g)(Pi && Xi);
      if (!Pi) return null;
      const si = () => {
          (0, Zi.b)({
            productId: li.k.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        ti = Ri()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: Qi
        });
      return Ui ? (0, Yi.jsxs)("div", {
        className: ti,
        children: [(0, Yi.jsxs)(vi.r, {
          className: "SeasonPassHyperUpsellButton",
          onClick: si,
          children: [Di.e, " ", Ii("homePage:giftHyperRank")]
        }), Qi && (0, Yi.jsx)(zi.c, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Yi.jsxs)("div", {
        className: ti,
        children: [ui > 0 && (0, Yi.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === ui ? Ii("seasonPass:hyperRewardWaiting") : Ii("seasonPass:hyperRewardsWaiting", {
            count: ui
          })
        }), (0, Yi.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Yi.jsxs)(vi.r, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              Oi("seasonPass")
            },
            children: [(0, Yi.jsx)(Si.b, {}), " ", Ii("homePage:getHyperRank")]
          }), ui > 0 && (0, Yi.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: ui
          })]
        }), Xi && (0, Yi.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Yi.jsxs)(vi.U, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: Ii("homePage:giftHyperRank"),
            onClick: si,
            children: [Di.e, Qi ? (0, Yi.jsxs)(Yi.Fragment, {
              children: [(0, Yi.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", Ii("homePage:giftHyperRank")]
              }), (0, Yi.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", Ii("general:gift")]
              })]
            }) : (0, Yi.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", Ii("general:gift")]
            })]
          }), Qi && (0, Yi.jsx)(zi.c, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function Oi(ii) {
      (0, Wi.g)(mi.f.id, Date.now()) ? (0, Zi.b)({
        productId: li.k.id,
        start: "me",
        source: ii
      }) : (0, Pi.s)({
        mode: "self",
        source: ii,
        openItem: "superRank"
      })
    }
  },
  39463: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Li,
      g: () => Mi,
      k: () => Ai,
      m: () => ai
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(5470),
      li = Ui(4785),
      Gi = Ui(424);
    var Ii = Ui(1470),
      vi = Ui(1803),
      Si = Ui(5434),
      Pi = Ui(5484),
      Di = Ui(5476),
      Zi = Ui(5526),
      Xi = Ui(1845),
      Qi = Ui(1590),
      zi = Ui(4776),
      Yi = Ui(5189),
      di = Ui(1397),
      si = Ui(5226),
      Oi = Ui(2801),
      ti = Ui(5516),
      Ti = Ui(2696),
      qi = Ui(2209),
      gi = Ui(4469),
      ri = Ui(1939),
      ki = Ui(2990),
      ji = Ui(6956),
      ni = Ui(38983),
      Vi = Ui(4864),
      Hi = Ui(4006),
      Ei = Ui(1366);

    function fi(ii) {
      let {
        reward: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ii.H)(), {
        userContext: ei
      } = (0, di.d)(), Ri = (0, Hi.b)(), Wi = ei.getOwnedCosmeticPacks(), mi = (0, Si.x)(ui);
      if ("cosmetic" !== ui.kind || null === ui.pack || !Wi.includes(ui.pack) || null === mi) return null;
      const li = function(ii, ui, Ui) {
        if (0 === Object.keys(Ui.cosmetics).length) return null === Ui.emote ? null : (0, Vi.w)(ii).includes(Ui.emote) ? [] : [
          ["emote", (0, Vi.l)(ii, Ui.emote)]
        ];
        return (0, Vi.u)(ii, Ui.cosmetics, ui)
      }(ei, Wi, mi);
      if (null === li) return null;
      const Gi = 0 === li.length;
      return (0, Ei.jsxs)(ri.e, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Gi,
        onClick: () => {
          (0, ni.e)(ei, li), Ri()
        },
        children: [Gi && (0, Ei.jsx)(Xi.e, {
          name: "check"
        }), Ui(Gi ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var Ni = Ui(39472),
      yi = Ui(39479),
      Ki = Ui(5519);

    function ci(ii) {
      let {
        reward: ui,
        rewardKey: Ui,
        tileState: Ri,
        claiming: Wi,
        hasHyperRank: mi,
        skipPrice: li,
        confirmedSkipPrice: Gi,
        boostChoice: vi,
        onClaim: Si,
        closePreview: Pi,
        reopenPreview: Di
      } = ii;
      const {
        t: Zi,
        selectedLanguage: Qi
      } = (0, Ii.H)(), zi = (0, Ti.usePurchasesAllowed)(), [Yi, di] = (0, ei.useState)(!1), [si, ti] = (0, ei.useState)(null), ni = (0, ei.useRef)(!1), Vi = (0, ei.useRef)(!0), Hi = (0, ei.useRef)(Ui);
      Hi.current = Ui;
      const {
        tier: ci
      } = Ui, oi = (0, Ki.b)(ui);
      (0, ei.useEffect)((() => (Vi.current = !0, () => {
        Vi.current = !1
      })), []), (0, ei.useEffect)((() => {
        null === Gi || ni.current || (ni.current = !0, di(!0), (0, Ni.f)(ci, Gi).then((ii => {
          Vi.current ? (di(!1), ti(ii)) : null !== ii && qi.h.showMessage({
            translationKey: ii
          })
        })))
      }), [Gi, ci]);
      return (0, Ei.jsxs)(Ei.Fragment, {
        children: [(0, Ei.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Ri && (0, Ei.jsx)(fi, {
            reward: ui
          }), "claimable" === Ri && (0, Ei.jsx)(ri.j, {
            loading: Wi,
            padDefaultFocus: !0,
            onClick: () => {
              Si(vi ? "use" : void 0)
            },
            children: Zi(vi ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== li || Yi) && (0, Ei.jsx)(ri.j, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Yi,
            padDefaultFocus: !0,
            onClick: () => {
              null !== li && (async ii => {
                Pi();
                const Ui = await (0, Ni.d)(Zi, Qi.code, ui, ci, ii);
                Di(Ui ? ii : null)
              })(li)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${ci}:${li}`
            },
            children: (0, Ei.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Zi("seasonPass:skipToTier", {
                tier: ci
              }), (0, Ei.jsx)("span", {
                children: "\xb7"
              }), (0, Ei.jsx)(gi.h, {
                amount: null !== li && void 0 !== li ? li : Gi
              })]
            })
          }), !mi && zi && (0, Ei.jsxs)(ri.r, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Pi(), (0, yi.f)(`seasonPassLocked:${oi}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: oi
            },
            children: [(0, Ei.jsx)(Oi.b, {}), " ", Zi("homePage:getHyperRank")]
          })]
        }), "claimable" === Ri && vi && (0, Ei.jsxs)(ki.d, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: Wi,
          onClick: () => {
            const ii = Ui;
            Si("save").then((ui => {
              const Ui = Hi.current;
              ui && Vi.current && Ui.tier === ii.tier && Ui.track === ii.track && Pi()
            }))
          },
          children: [(0, Ei.jsx)(ji.b, {}), Zi("seasonPass:saveForLater")]
        }), null !== si && (0, Ei.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, Ei.jsx)(Xi.e, {
            name: "triangle-exclamation"
          }), " ", Zi(si)]
        })]
      })
    }
    var oi = Ui(5508),
      Fi = Ui(5142);
    let xi = null;

    function ai(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Ai((0, Ei.jsx)(Ji, {
        reward: ii,
        rewardKey: ui,
        confirmedSkipPrice: Ui
      }))
    }

    function Ai(ii) {
      const ui = vi.NotificationProvider.showCustomPopup({
        body: ii
      });
      xi = ui, ui.getResult().finally((() => {
        xi === ui && (xi = null)
      }))
    }

    function Mi() {
      var ii;
      null === (ii = xi) || void 0 === ii || ii.tearDownNotification()
    }
    const bi = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Ji(ii) {
      var ui;
      let {
        reward: Ui,
        rewardKey: Ri,
        confirmedSkipPrice: li
      } = ii;
      const {
        t: Gi,
        selectedLanguage: vi
      } = (0, Ii.H)(), {
        userContext: zi
      } = (0, di.d)(), si = (0, Di.k)("listen"), Ti = "loaded" === si.status ? si.view : null, qi = (0, Si.C)(Ui), gi = (0, ei.useMemo)((() => null === qi ? (0, Si.x)(Ui) : null), [Ui, qi]), {
        tier: ri,
        track: ki
      } = Ri, ji = null !== Ti && ri === Ti.config.tierCount, ni = null !== (ui = null === Ti || void 0 === Ti ? void 0 : Ti.tileState(Ri)) && void 0 !== ui ? ui : null, Vi = (0, Zi.f)((0, Si.r)(Ui)), Hi = (0, oi.A)(), fi = "superGemBonus" === Ui.kind && "claimed" === ni ? Ui.bundleSku : null, {
        bonuses: Ni,
        loading: yi
      } = (0, Fi.d)(null !== fi), Ki = null === fi ? void 0 : Ni.get(fi), xi = (null === Ki || void 0 === Ki ? void 0 : Ki.track) === ki ? "held" : ni;
      return (0, Ei.jsxs)("div", {
        className: Wi()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${ki}`, {
          SeasonPassRewardPreviewFinal: ji
        }),
        children: [(0, Ei.jsx)(Qi.c, {
          children: (0, Si.p)(Ui, Gi, vi.code)
        }), (0, Ei.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Ei.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Gi("seasonPass:previewTier", {
              tier: ri
            })
          }), (0, Ei.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === ki ? (0, Ei.jsx)(Oi.b, {}) : (0, Ei.jsx)(Xi.e, {
              name: "star"
            }), Gi("hyper" === ki ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), ji && (0, Ei.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Gi("seasonPass:finalReward")
          })]
        }), (0, Ei.jsxs)("div", {
          className: Wi()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Vi.src
          }),
          style: null !== Vi.src ? {
            "--previewGameArt": `url("${Vi.src}")`
          } : void 0,
          children: [null !== qi && (0, Ei.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, Ei.jsx)(Yi.e, {
              profileEffect: qi,
              name: zi.getPlayerName(),
              cosmetics: zi.getPlayerCosmetics()
            })
          }), null !== gi && (0, Ei.jsx)(Li, {
            outfit: gi
          }), null === qi && null === gi && (0, Ei.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Ei.jsx)(ti.d, {
              reward: Ui
            })
          })]
        }), null !== Ti && null !== ni && "empty" !== ni && (0, Ei.jsxs)(Ei.Fragment, {
          children: [!yi && null !== xi && "empty" !== xi && (0, Ei.jsxs)("div", {
            className: Wi()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${xi}`),
            children: [(0, Ei.jsx)(Xi.e, {
              name: bi[xi]
            }), wi(Gi, Ti, Ri, xi, Ui)]
          }), (0, Ei.jsx)(ci, {
            reward: Ui,
            rewardKey: Ri,
            tileState: ni,
            claiming: "loaded" === si.status && si.claimingKeys.has((0, Pi.u)(Ri)),
            hasHyperRank: Ti.state.hasHyperRank,
            skipPrice: (0, Pi.q)(Ti) && ("free" === ki || Ti.state.hasHyperRank) ? (0, mi.j)(Ti.config, Ti.state.xp, ri) : null,
            confirmedSkipPrice: li,
            boostChoice: (0, Pi.s)(Ui, Ti, Hi),
            onClaim: ii => Di.b.claim(Ri, ii),
            closePreview: Mi,
            reopenPreview: ii => {
              ai(Ui, Ri, ii)
            }
          })]
        })]
      })
    }

    function wi(ii, ui, Ui, ei, Ri) {
      let {
        tier: Wi,
        track: mi
      } = Ui;
      const li = "hyper" === mi && !ui.state.hasHyperRank;
      switch (ei) {
        case "held":
          return "superGemBonus" === Ri.kind ? ii("superGemBonuses:previewHeld", {
            bonus: Ri.bonusGems.toLocaleString()
          }) : ii("seasonPass:claimed");
        case "claimed":
          return ii("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === Ri.kind ? ii("superGemBonuses:previewClaimable") : ii("seasonPass:previewClaimable");
        case "needsHyper":
          return ii("seasonPass:previewNeedsHyper");
        default:
          return (0, Pi.q)(ui) ? ii(li ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Wi
          }) : ii("seasonPass:seasonOver")
      }
    }

    function Bi(ii) {
      return void 0 !== ii && !((ui = ii).endsWith("_none") || ui === Gi.e);
      var ui
    }

    function Li(ii) {
      let {
        outfit: ui,
        fallback: Ui
      } = ii;
      const {
        userContext: Ri
      } = (0, di.d)(), Wi = (0, ei.useRef)(null), {
        previewEmote: mi,
        playEmote: Gi
      } = (0, si.c)(), [Ii, vi] = (0, ei.useState)(!1), Si = ui.emote, Pi = Bi(ui.cosmetics.cape) || Bi(ui.cosmetics.back) ? li.e.showcase.yaw : null;
      return Ii && void 0 !== Ui ? Ui : (0, Ei.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Ei.jsx)(zi.b, {
          ref: Wi,
          framing: "showcase",
          forcedCosmetics: ui.cosmetics,
          turntableFromYaw: Pi,
          Fv: mi.id,
          emotePlaySeq: mi.seq,
          onReady: () => {
            var ii, ui;
            null === (ii = Wi.current) || void 0 === ii || ii.resetCamera(), null === (ui = Wi.current) || void 0 === ui || ui.setAllCosmetics(Ri.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== Si && Gi(Si)
          },
          onSetupFailed: () => {
            vi(!0)
          }
        })
      })
    }
  },
  39472: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Pi,
      f: () => Di
    });
    Ui(5662);
    var ei = Ui(80),
      Ri = Ui(1970),
      Wi = Ui(4941),
      mi = Ui(5434),
      li = Ui(5476),
      Gi = Ui(4993),
      Ii = Ui(5516),
      vi = Ui(1366);

    function Si(ii) {
      let {
        cancel: ui
      } = ii;
      const Ui = null === (0, li.f)();
      return (0, ei.useEffect)((() => {
        Ui && ui()
      }), [Ui]), null
    }

    function Pi(ii, ui, Ui, ei, Ri) {
      return (0, Gi.k)(ii("seasonPass:skipTitle"), (Ri => (0, vi.jsxs)(vi.Fragment, {
        children: [(0, vi.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, vi.jsx)(Ii.d, {
            reward: Ui
          })
        }), (0, vi.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, vi.jsx)("b", {
            children: ii("seasonPass:skipCardTitle", {
              tier: ei
            })
          }), (0, vi.jsx)("span", {
            children: ii("seasonPass:skipCardDetail", {
              reward: (0, mi.p)(Ui, ii, ui)
            })
          })]
        }), (0, vi.jsx)(Si, {
          cancel: Ri
        })]
      })), Ri, "seasonPassSkip")
    }
    async function Di(ii, ui) {
      const Ui = await li.b.skipToTier(ii, ui);
      return Wi.premiumCurrencyWalletStore.refresh(), null === Ui && (0, Ri.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ii}:${ui}`
      }), Ui
    }
  },
  38983: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      h: () => mi
    });
    var ei = Ui(2616),
      Ri = Ui(1996);
    const Wi = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ii, ui) {
        ii !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ii;
        for (const [ei, Ri] of ui) this.pending.set(ei, Ri);
        if (null !== this.timer) return;
        const Ui = this.lastSentAt + 1100 - Date.now();
        Ui <= 0 ? this.send(ii) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ui), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ii) {
        const ui = Array.from(this.pending, (ii => {
          let [ui, Ui] = ii;
          return {
            lU: ui,
            GU: Ui
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Ui = ++this.sends;
        for (const {
            lU: Ri
          }
          of ui) this.latestSend.set(Ri, Ui);
        const ei = ii => {
            for (const {
                lU: ei
              }
              of ui) this.latestSend.get(ei) === Ui && (ii ? this.unsaved.delete(ei) : this.unsaved.set(ei, Ui))
          },
          Wi = this.heldWaiters;
        this.heldWaiters = [];
        const mi = Ri.d.updateCosmetics(ii, ui).then((() => (ei(!0), !0)), (ii => (console.error("Failed to update cosmetics", ii), ei(!1), !1))),
          li = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([li, mi]).then((ii => {
          let [ui, Ui] = ii;
          return this.sendsInFlight--, ui && Ui
        })), this.inFlight.then((ii => {
          for (const ui of Wi) ui(ii)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ii) {
        return [...this.unsaved.values()].some((ui => ui > ii))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ii => {
          this.heldWaiters.push(ii)
        }))
      }
    };

    function mi() {
      const ii = Wi.sendCount;
      return {
        whenSaved: async () => {
          const ui = await Wi.whenSaved();
          return Wi.failedSince(ii) ? "failed" : ui ? "saved" : "unsaved"
        }
      }
    }

    function li(ii, ui) {
      for (const [Ui, ei] of ui) ii.setPlayerCosmetics(Ui, ei);
      if (null === ei.gameBridge.latest("connectedGame").websocketUrl) Wi.save(ii, ui);
      else
        for (const [Ui, Ri] of ui) ei.gameBridge.send("updateMyCosmetic", {
          lU: Ui,
          GU: Ri
        })
    }
  },
  39497: () => {},
  39499: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);