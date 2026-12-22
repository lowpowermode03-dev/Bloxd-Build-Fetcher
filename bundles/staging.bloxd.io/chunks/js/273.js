export const id = 273;
export const ids = [273];
export const modules = {
  39309: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => qk,
      g: () => Ck,
      i: () => pk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(2031),
      xk = Gk(711),
      Hk = Gk(4143),
      Jk = Gk(1424),
      dk = Gk(2672),
      Zk = Gk(1913),
      jk = Gk(2786),
      Mk = Gk(3231),
      nk = Gk(3317),
      ek = Gk(4684),
      Xk = Gk(3942),
      Uk = Gk(4904),
      gk = Gk(5365),
      lk = Gk(1322);

    function pk(kk, mk) {
      (0, dk.usePurchasesAllowed)(), (0, Uk.j)();
      const Gk = mk && (0, ck.h)(xk.f.id, Date.now());
      return (0, Xk.k)() && (!kk || Gk)
    }

    function qk(kk) {
      let {
        waitingCount: mk,
        hasHyperRank: Gk,
        accruing: Qk
      } = kk;
      const {
        t: dk
      } = (0, Jk.F)(), Mk = pk(Gk, Qk), Xk = Qk && (0, ck.h)(xk.f.id, Date.now()), Uk = (0, gk.d)(Mk && Xk);
      if (!Mk) return null;
      const qk = () => {
          (0, ek.e)({
            productId: Hk.g.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Rk = hk()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: Uk
        });
      return Gk ? (0, lk.jsxs)("div", {
        className: Rk,
        children: [(0, lk.jsxs)(Zk.r, {
          className: "SeasonPassHyperUpsellButton",
          onClick: qk,
          children: [nk.e, " ", dk("homePage:giftHyperRank")]
        }), Uk && (0, lk.jsx)(gk.b, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, lk.jsxs)("div", {
        className: Rk,
        children: [mk > 0 && (0, lk.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === mk ? dk("seasonPass:hyperRewardWaiting") : dk("seasonPass:hyperRewardsWaiting", {
            count: mk
          })
        }), (0, lk.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, lk.jsxs)(Zk.r, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              Ck("seasonPass")
            },
            children: [(0, lk.jsx)(jk.d, {}), " ", dk("homePage:getHyperRank")]
          }), mk > 0 && (0, lk.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: mk
          })]
        }), Xk && (0, lk.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, lk.jsxs)(Zk.ab, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: dk("homePage:giftHyperRank"),
            onClick: qk,
            children: [nk.e, Uk ? (0, lk.jsxs)(lk.Fragment, {
              children: [(0, lk.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", dk("homePage:giftHyperRank")]
              }), (0, lk.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", dk("general:gift")]
              })]
            }) : (0, lk.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", dk("general:gift")]
            })]
          }), Uk && (0, lk.jsx)(gk.b, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function Ck(kk) {
      (0, ck.h)(xk.f.id, Date.now()) ? (0, ek.e)({
        productId: Hk.g.id,
        start: "me",
        source: kk
      }) : (0, Mk.p)({
        mode: "self",
        source: kk,
        openItem: "superRank"
      })
    }
  },
  39291: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => fk,
      g: () => Vk,
      k: () => Wk,
      l: () => Nk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(5214),
      Hk = Gk(4504),
      Jk = Gk(722);
    var dk = Gk(1424),
      Zk = Gk(1757),
      jk = Gk(5175),
      Mk = Gk(5372),
      nk = Gk(5399),
      ek = Gk(5240),
      Xk = Gk(1807),
      Uk = Gk(1533),
      gk = Gk(4493),
      lk = Gk(4922),
      pk = Gk(1355),
      qk = Gk(4969),
      Ck = Gk(2786),
      Rk = Gk(5236),
      Pk = Gk(2672),
      Lk = Gk(2132),
      ik = Gk(4204),
      Ik = Gk(1913),
      Tk = Gk(2948),
      vk = Gk(6624),
      Sk = Gk(38809),
      uk = Gk(4576),
      Dk = Gk(3940),
      ak = Gk(1322);

    function wk(kk) {
      let {
        reward: mk
      } = kk;
      const {
        t: Gk
      } = (0, dk.F)(), {
        userContext: Qk
      } = (0, pk.b)(), hk = (0, Dk.e)(), ck = Qk.getOwnedCosmeticPacks(), xk = (0, jk.w)(mk);
      if ("cosmetic" !== mk.kind || null === mk.pack || !ck.includes(mk.pack) || null === xk) return null;
      const Hk = function(kk, mk, Gk) {
        if (0 === Object.keys(Gk.cosmetics).length) return null === Gk.emote ? null : (0, uk.x)(kk).includes(Gk.emote) ? [] : [
          ["emote", (0, uk.k)(kk, Gk.emote)]
        ];
        return (0, uk.u)(kk, Gk.cosmetics, mk)
      }(Qk, ck, xk);
      if (null === Hk) return null;
      const Jk = 0 === Hk.length;
      return (0, ak.jsxs)(Ik.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Jk,
        onClick: () => {
          (0, Sk.c)(Qk, Hk), hk()
        },
        children: [Jk && (0, ak.jsx)(Xk.c, {
          name: "check"
        }), Gk(Jk ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var Ek = Gk(39300),
      Yk = Gk(39309),
      Ok = Gk(5238);

    function Kk(kk) {
      let {
        reward: mk,
        rewardKey: Gk,
        tileState: hk,
        claiming: ck,
        hasHyperRank: xk,
        skipPrice: Hk,
        confirmedSkipPrice: Jk,
        boostChoice: Zk,
        onClaim: jk,
        closePreview: Mk,
        reopenPreview: nk
      } = kk;
      const {
        t: ek,
        selectedLanguage: Uk
      } = (0, dk.F)(), gk = (0, Pk.usePurchasesAllowed)(), [lk, pk] = (0, Qk.useState)(!1), [qk, Rk] = (0, Qk.useState)(null), Sk = (0, Qk.useRef)(!1), uk = (0, Qk.useRef)(!0), Dk = (0, Qk.useRef)(Gk);
      Dk.current = Gk;
      const {
        tier: Kk
      } = Gk, bk = (0, Ok.d)(mk);
      (0, Qk.useEffect)((() => (uk.current = !0, () => {
        uk.current = !1
      })), []), (0, Qk.useEffect)((() => {
        null === Jk || Sk.current || (Sk.current = !0, pk(!0), (0, Ek.e)(Kk, Jk).then((kk => {
          uk.current ? (pk(!1), Rk(kk)) : null !== kk && Lk.i.showMessage({
            translationKey: kk
          })
        })))
      }), [Jk, Kk]);
      return (0, ak.jsxs)(ak.Fragment, {
        children: [(0, ak.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === hk && (0, ak.jsx)(wk, {
            reward: mk
          }), "claimable" === hk && (0, ak.jsx)(Ik.k, {
            loading: ck,
            padDefaultFocus: !0,
            onClick: () => {
              jk(Zk ? "use" : void 0)
            },
            children: ek(Zk ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== Hk || lk) && (0, ak.jsx)(Ik.k, {
            className: "SeasonPassRewardPreviewSkip",
            loading: lk,
            padDefaultFocus: !0,
            onClick: () => {
              null !== Hk && (async kk => {
                Mk();
                const Gk = await (0, Ek.b)(ek, Uk.code, mk, Kk, kk);
                nk(Gk ? kk : null)
              })(Hk)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Kk}:${Hk}`
            },
            children: (0, ak.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [ek("seasonPass:skipToTier", {
                tier: Kk
              }), (0, ak.jsx)("span", {
                children: "\xb7"
              }), (0, ak.jsx)(ik.f, {
                amount: null !== Hk && void 0 !== Hk ? Hk : Jk
              })]
            })
          }), !xk && gk && (0, ak.jsxs)(Ik.r, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Mk(), (0, Yk.g)(`seasonPassLocked:${bk}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: bk
            },
            children: [(0, ak.jsx)(Ck.d, {}), " ", ek("homePage:getHyperRank")]
          })]
        }), "claimable" === hk && Zk && (0, ak.jsxs)(Tk.b, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: ck,
          onClick: () => {
            const kk = Gk;
            jk("save").then((mk => {
              const Gk = Dk.current;
              mk && uk.current && Gk.tier === kk.tier && Gk.track === kk.track && Mk()
            }))
          },
          children: [(0, ak.jsx)(vk.e, {}), ek("seasonPass:saveForLater")]
        }), null !== qk && (0, ak.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, ak.jsx)(Xk.c, {
            name: "triangle-exclamation"
          }), " ", ek(qk)]
        })]
      })
    }
    var bk = Gk(5395),
      tk = Gk(4873);
    let Bk = null;

    function Nk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Wk((0, ak.jsx)(Ak, {
        reward: kk,
        rewardKey: mk,
        confirmedSkipPrice: Gk
      }))
    }

    function Wk(kk) {
      const mk = Zk.NotificationProvider.showCustomPopup({
        body: kk
      });
      Bk = mk, mk.getResult().finally((() => {
        Bk === mk && (Bk = null)
      }))
    }

    function Vk() {
      var kk;
      null === (kk = Bk) || void 0 === kk || kk.tearDownNotification()
    }
    const zk = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Ak(kk) {
      var mk;
      let {
        reward: Gk,
        rewardKey: hk,
        confirmedSkipPrice: Hk
      } = kk;
      const {
        t: Jk,
        selectedLanguage: Zk
      } = (0, dk.F)(), {
        userContext: gk
      } = (0, pk.b)(), qk = (0, nk.h)("listen"), Pk = "loaded" === qk.status ? qk.view : null, Lk = (0, jk.A)(Gk), ik = (0, Qk.useMemo)((() => null === Lk ? (0, jk.w)(Gk) : null), [Gk, Lk]), {
        tier: Ik,
        track: Tk
      } = hk, vk = null !== Pk && Ik === Pk.config.tierCount, Sk = null !== (mk = null === Pk || void 0 === Pk ? void 0 : Pk.tileState(hk)) && void 0 !== mk ? mk : null, uk = (0, ek.e)((0, jk.q)(Gk)), Dk = (0, bk.D)(), wk = "superGemBonus" === Gk.kind && "claimed" === Sk ? Gk.bundleSku : null, {
        bonuses: Ek,
        loading: Yk
      } = (0, tk.b)(null !== wk), Ok = null === wk ? void 0 : Ek.get(wk), Bk = (null === Ok || void 0 === Ok ? void 0 : Ok.track) === Tk ? "held" : Sk;
      return (0, ak.jsxs)("div", {
        className: ck()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Tk}`, {
          SeasonPassRewardPreviewFinal: vk
        }),
        children: [(0, ak.jsx)(Uk.d, {
          children: (0, jk.o)(Gk, Jk, Zk.code)
        }), (0, ak.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, ak.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Jk("seasonPass:previewTier", {
              tier: Ik
            })
          }), (0, ak.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Tk ? (0, ak.jsx)(Ck.d, {}) : (0, ak.jsx)(Xk.c, {
              name: "star"
            }), Jk("hyper" === Tk ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), vk && (0, ak.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Jk("seasonPass:finalReward")
          })]
        }), (0, ak.jsxs)("div", {
          className: ck()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== uk.src
          }),
          style: null !== uk.src ? {
            "--previewGameArt": `url("${uk.src}")`
          } : void 0,
          children: [null !== Lk && (0, ak.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, ak.jsx)(lk.d, {
              profileEffect: Lk,
              name: gk.getPlayerName(),
              cosmetics: gk.getPlayerCosmetics()
            })
          }), null !== ik && (0, ak.jsx)(fk, {
            outfit: ik
          }), null === Lk && null === ik && (0, ak.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, ak.jsx)(Rk.b, {
              reward: Gk
            })
          })]
        }), null !== Pk && null !== Sk && "empty" !== Sk && (0, ak.jsxs)(ak.Fragment, {
          children: [!Yk && null !== Bk && "empty" !== Bk && (0, ak.jsxs)("div", {
            className: ck()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Bk}`),
            children: [(0, ak.jsx)(Xk.c, {
              name: zk[Bk]
            }), yk(Jk, Pk, hk, Bk, Gk)]
          }), (0, ak.jsx)(Kk, {
            reward: Gk,
            rewardKey: hk,
            tileState: Sk,
            claiming: "loaded" === qk.status && qk.claimingKeys.has((0, Mk.s)(hk)),
            hasHyperRank: Pk.state.hasHyperRank,
            skipPrice: (0, Mk.n)(Pk) && ("free" === Tk || Pk.state.hasHyperRank) ? (0, xk.j)(Pk.config, Pk.state.xp, Ik) : null,
            confirmedSkipPrice: Hk,
            boostChoice: (0, Mk.r)(Gk, Pk, Dk),
            onClaim: kk => nk.d.claim(hk, kk),
            closePreview: Vk,
            reopenPreview: kk => {
              Nk(Gk, hk, kk)
            }
          })]
        })]
      })
    }

    function yk(kk, mk, Gk, Qk, hk) {
      let {
        tier: ck,
        track: xk
      } = Gk;
      const Hk = "hyper" === xk && !mk.state.hasHyperRank;
      switch (Qk) {
        case "held":
          return "superGemBonus" === hk.kind ? kk("superGemBonuses:previewHeld", {
            bonus: hk.bonusGems.toLocaleString()
          }) : kk("seasonPass:claimed");
        case "claimed":
          return kk("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === hk.kind ? kk("superGemBonuses:previewClaimable") : kk("seasonPass:previewClaimable");
        case "needsHyper":
          return kk("seasonPass:previewNeedsHyper");
        default:
          return (0, Mk.n)(mk) ? kk(Hk ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: ck
          }) : kk("seasonPass:seasonOver")
      }
    }

    function Fk(kk) {
      return void 0 !== kk && !((mk = kk).endsWith("_none") || mk === Jk.g);
      var mk
    }

    function fk(kk) {
      let {
        outfit: mk,
        fallback: Gk
      } = kk;
      const {
        userContext: hk
      } = (0, pk.b)(), ck = (0, Qk.useRef)(null), {
        previewEmote: xk,
        playEmote: Jk
      } = (0, qk.h)(), [dk, Zk] = (0, Qk.useState)(!1), jk = mk.emote, Mk = Fk(mk.cosmetics.cape) || Fk(mk.cosmetics.back) ? Hk.e.showcase.yaw : null;
      return dk && void 0 !== Gk ? Gk : (0, ak.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, ak.jsx)(gk.b, {
          ref: ck,
          framing: "showcase",
          forcedCosmetics: mk.cosmetics,
          turntableFromYaw: Mk,
          ij: xk.id,
          emotePlaySeq: xk.seq,
          onReady: () => {
            var kk, mk;
            null === (kk = ck.current) || void 0 === kk || kk.resetCamera(), null === (mk = ck.current) || void 0 === mk || mk.setAllCosmetics(hk.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== jk && Jk(jk)
          },
          onSetupFailed: () => {
            Zk(!0)
          }
        })
      })
    }
  },
  39300: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      e: () => jk
    });
    Gk(5370);
    var Qk = Gk(1935),
      hk = Gk(4650),
      ck = Gk(5175),
      xk = Gk(5399),
      Hk = Gk(4726),
      Jk = Gk(5236),
      dk = Gk(1322);

    function Zk(kk, mk, Gk, Qk, hk) {
      const xk = (0, dk.jsxs)(dk.Fragment, {
        children: [(0, dk.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, dk.jsx)(Jk.b, {
            reward: Gk
          })
        }), (0, dk.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, dk.jsx)("b", {
            children: kk("seasonPass:skipCardTitle", {
              tier: Qk
            })
          }), (0, dk.jsx)("span", {
            children: kk("seasonPass:skipCardDetail", {
              reward: (0, ck.o)(Gk, kk, mk)
            })
          })]
        })]
      });
      return (0, Hk.g)(kk("seasonPass:skipTitle"), xk, hk, "seasonPassSkip")
    }
    async function jk(kk, mk) {
      const Gk = await xk.d.skipToTier(kk, mk);
      return hk.premiumCurrencyWalletStore.refresh(), null === Gk && (0, Qk.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${kk}:${mk}`
      }), Gk
    }
  },
  38809: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      d: () => xk
    });
    var Qk = Gk(2579),
      hk = Gk(1958);
    const ck = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(kk, mk) {
        kk !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = kk;
        for (const [Qk, hk] of mk) this.pending.set(Qk, hk);
        if (null !== this.timer) return;
        const Gk = this.lastSentAt + 1100 - Date.now();
        Gk <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Gk), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(kk) {
        const mk = Array.from(this.pending, (kk => {
          let [mk, Gk] = kk;
          return {
            Vk: mk,
            zk: Gk
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Gk = ++this.sends;
        for (const {
            Vk: hk
          }
          of mk) this.latestSend.set(hk, Gk);
        const Qk = kk => {
            for (const {
                Vk: Qk
              }
              of mk) this.latestSend.get(Qk) === Gk && (kk ? this.unsaved.delete(Qk) : this.unsaved.set(Qk, Gk))
          },
          ck = this.heldWaiters;
        this.heldWaiters = [];
        const xk = hk.b.updateCosmetics(kk, mk).then((() => (Qk(!0), !0)), (kk => (console.error("Failed to update cosmetics", kk), Qk(!1), !1))),
          Hk = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Hk, xk]).then((kk => {
          let [mk, Gk] = kk;
          return this.sendsInFlight--, mk && Gk
        })), this.inFlight.then((kk => {
          for (const mk of ck) mk(kk)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(kk) {
        return [...this.unsaved.values()].some((mk => mk > kk))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((kk => {
          this.heldWaiters.push(kk)
        }))
      }
    };

    function xk() {
      const kk = ck.sendCount;
      return {
        whenSaved: async () => {
          const mk = await ck.whenSaved();
          return ck.failedSince(kk) ? "failed" : mk ? "saved" : "unsaved"
        }
      }
    }

    function Hk(kk, mk) {
      for (const [Gk, Qk] of mk) kk.setPlayerCosmetics(Gk, Qk);
      if (null === Qk.gameBridge.latest("connectedGame").websocketUrl) ck.save(kk, mk);
      else
        for (const [Gk, hk] of mk) Qk.gameBridge.send("updateMyCosmetic", {
          Vk: Gk,
          zk: hk
        })
    }
  },
  39316: () => {},
  39319: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);