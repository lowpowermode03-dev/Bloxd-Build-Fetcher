export const id = 278;
export const ids = [278];
export const modules = {
  39985: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => nZ,
      g: () => JZ,
      j: () => oZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(2021),
      pZ = QZ(437),
      yZ = QZ(4440),
      rZ = QZ(1509),
      NZ = QZ(2737),
      gZ = QZ(1909),
      IZ = QZ(2838),
      CZ = QZ(3283),
      KZ = QZ(3365),
      vZ = QZ(5022),
      uZ = QZ(4015),
      qZ = QZ(5305),
      zZ = QZ(5779),
      hZ = QZ(1395);

    function oZ(ZZ, fZ) {
      (0, NZ.usePurchasesAllowed)(), (0, qZ.i)();
      const QZ = fZ && (0, GZ.f)(pZ.d.id, Date.now());
      return (0, uZ.h)() && (!ZZ || QZ)
    }

    function nZ(ZZ) {
      let {
        waitingCount: fZ,
        hasHyperRank: QZ,
        accruing: aZ
      } = ZZ;
      const {
        t: NZ
      } = (0, rZ.J)(), CZ = oZ(QZ, aZ), uZ = aZ && (0, GZ.f)(pZ.d.id, Date.now()), qZ = (0, zZ.e)(CZ && uZ);
      if (!CZ) return null;
      const nZ = () => {
          (0, vZ.e)({
            productId: yZ.l.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        cZ = sZ()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: qZ
        });
      return QZ ? (0, hZ.jsxs)("div", {
        className: cZ,
        children: [(0, hZ.jsxs)(gZ.q, {
          className: "SeasonPassHyperUpsellButton",
          onClick: nZ,
          children: [KZ.d, " ", NZ("homePage:giftHyperRank")]
        }), qZ && (0, hZ.jsx)(zZ.c, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, hZ.jsxs)("div", {
        className: cZ,
        children: [fZ > 0 && (0, hZ.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === fZ ? NZ("seasonPass:hyperRewardWaiting") : NZ("seasonPass:hyperRewardsWaiting", {
            count: fZ
          })
        }), (0, hZ.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, hZ.jsxs)(gZ.q, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              JZ("seasonPass")
            },
            children: [(0, hZ.jsx)(IZ.e, {}), " ", NZ("homePage:getHyperRank")]
          }), fZ > 0 && (0, hZ.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: fZ
          })]
        }), uZ && (0, hZ.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, hZ.jsxs)(gZ.U, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: NZ("homePage:giftHyperRank"),
            onClick: nZ,
            children: [KZ.d, qZ ? (0, hZ.jsxs)(hZ.Fragment, {
              children: [(0, hZ.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", NZ("homePage:giftHyperRank")]
              }), (0, hZ.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", NZ("general:gift")]
              })]
            }) : (0, hZ.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", NZ("general:gift")]
            })]
          }), qZ && (0, hZ.jsx)(zZ.c, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function JZ(ZZ) {
      (0, GZ.f)(pZ.d.id, Date.now()) ? (0, vZ.e)({
        productId: yZ.l.id,
        start: "me",
        source: ZZ
      }) : (0, CZ.t)({
        mode: "self",
        source: ZZ,
        openItem: "superRank"
      })
    }
  },
  39969: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => xZ,
      e: () => FZ,
      i: () => OZ,
      m: () => YZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(5091),
      yZ = QZ(4822),
      rZ = QZ(450);
    var NZ = QZ(1509),
      gZ = QZ(1782),
      IZ = QZ(5591),
      CZ = QZ(5064),
      KZ = QZ(5055),
      vZ = QZ(5619),
      uZ = QZ(1829),
      qZ = QZ(1599),
      zZ = QZ(4811),
      hZ = QZ(5328),
      oZ = QZ(1422),
      nZ = QZ(5367),
      JZ = QZ(2838),
      cZ = QZ(5609),
      bZ = QZ(2737),
      AZ = QZ(2158),
      WZ = QZ(4513),
      SZ = QZ(1909),
      LZ = QZ(3012),
      eZ = QZ(7108),
      MZ = QZ(39508),
      XZ = QZ(4910),
      dZ = QZ(4008),
      EZ = QZ(1395);

    function tZ(ZZ) {
      let {
        reward: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, NZ.J)(), {
        userContext: aZ
      } = (0, oZ.d)(), sZ = (0, dZ.b)(), GZ = aZ.getOwnedCosmeticPacks(), pZ = (0, IZ.u)(fZ);
      if ("cosmetic" !== fZ.kind || null === fZ.pack || !GZ.includes(fZ.pack) || null === pZ) return null;
      const yZ = function(ZZ, fZ, QZ) {
        if (0 === Object.keys(QZ.cosmetics).length) return null === QZ.emote ? null : (0, XZ.s)(ZZ).includes(QZ.emote) ? [] : [
          ["emote", (0, XZ.h)(ZZ, QZ.emote)]
        ];
        return (0, XZ.p)(ZZ, QZ.cosmetics, fZ)
      }(aZ, GZ, pZ);
      if (null === yZ) return null;
      const rZ = 0 === yZ.length;
      return (0, EZ.jsxs)(SZ.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: rZ,
        onClick: () => {
          (0, MZ.e)(aZ, yZ), sZ()
        },
        children: [rZ && (0, EZ.jsx)(uZ.d, {
          name: "check"
        }), QZ(rZ ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var iZ = QZ(39977),
      HZ = QZ(39985),
      PZ = QZ(5616);

    function UZ(ZZ) {
      let {
        reward: fZ,
        rewardKey: QZ,
        tileState: sZ,
        claiming: GZ,
        hasHyperRank: pZ,
        skipPrice: yZ,
        confirmedSkipPrice: rZ,
        boostChoice: gZ,
        onClaim: IZ,
        closePreview: CZ,
        reopenPreview: KZ
      } = ZZ;
      const {
        t: vZ,
        selectedLanguage: qZ
      } = (0, NZ.J)(), zZ = (0, bZ.usePurchasesAllowed)(), [hZ, oZ] = (0, aZ.useState)(!1), [nZ, cZ] = (0, aZ.useState)(null), MZ = (0, aZ.useRef)(!1), XZ = (0, aZ.useRef)(!0), dZ = (0, aZ.useRef)(QZ);
      dZ.current = QZ;
      const {
        tier: UZ
      } = QZ, kZ = (0, PZ.e)(fZ);
      (0, aZ.useEffect)((() => (XZ.current = !0, () => {
        XZ.current = !1
      })), []), (0, aZ.useEffect)((() => {
        null === rZ || MZ.current || (MZ.current = !0, oZ(!0), (0, iZ.f)(UZ, rZ).then((ZZ => {
          XZ.current ? (oZ(!1), cZ(ZZ)) : null !== ZZ && AZ.k.showMessage({
            translationKey: ZZ
          })
        })))
      }), [rZ, UZ]);
      return (0, EZ.jsxs)(EZ.Fragment, {
        children: [(0, EZ.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === sZ && (0, EZ.jsx)(tZ, {
            reward: fZ
          }), "claimable" === sZ && (0, EZ.jsx)(SZ.k, {
            loading: GZ,
            padDefaultFocus: !0,
            onClick: () => {
              IZ(gZ ? "use" : void 0)
            },
            children: vZ(gZ ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== yZ || hZ) && (0, EZ.jsx)(SZ.k, {
            className: "SeasonPassRewardPreviewSkip",
            loading: hZ,
            padDefaultFocus: !0,
            onClick: () => {
              null !== yZ && (async ZZ => {
                CZ();
                const QZ = await (0, iZ.c)(vZ, qZ.code, fZ, UZ, ZZ);
                KZ(QZ ? ZZ : null)
              })(yZ)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${UZ}:${yZ}`
            },
            children: (0, EZ.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [vZ("seasonPass:skipToTier", {
                tier: UZ
              }), (0, EZ.jsx)("span", {
                children: "\xb7"
              }), (0, EZ.jsx)(WZ.f, {
                amount: null !== yZ && void 0 !== yZ ? yZ : rZ
              })]
            })
          }), !pZ && zZ && (0, EZ.jsxs)(SZ.q, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              CZ(), (0, HZ.g)(`seasonPassLocked:${kZ}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: kZ
            },
            children: [(0, EZ.jsx)(JZ.e, {}), " ", vZ("homePage:getHyperRank")]
          })]
        }), "claimable" === sZ && gZ && (0, EZ.jsxs)(LZ.b, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: GZ,
          onClick: () => {
            const ZZ = QZ;
            IZ("save").then((fZ => {
              const QZ = dZ.current;
              fZ && XZ.current && QZ.tier === ZZ.tier && QZ.track === ZZ.track && CZ()
            }))
          },
          children: [(0, EZ.jsx)(eZ.d, {}), vZ("seasonPass:saveForLater")]
        }), null !== nZ && (0, EZ.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, EZ.jsx)(uZ.d, {
            name: "triangle-exclamation"
          }), " ", vZ(nZ)]
        })]
      })
    }
    var kZ = QZ(5100),
      VZ = QZ(5276);
    let DZ = null;

    function YZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      OZ((0, EZ.jsx)(RZ, {
        reward: ZZ,
        rewardKey: fZ,
        confirmedSkipPrice: QZ
      }))
    }

    function OZ(ZZ) {
      const fZ = gZ.NotificationProvider.showCustomPopup({
        body: ZZ
      });
      DZ = fZ, fZ.getResult().finally((() => {
        DZ === fZ && (DZ = null)
      }))
    }

    function FZ() {
      var ZZ;
      null === (ZZ = DZ) || void 0 === ZZ || ZZ.tearDownNotification()
    }
    const TZ = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function RZ(ZZ) {
      var fZ;
      let {
        reward: QZ,
        rewardKey: sZ,
        confirmedSkipPrice: yZ
      } = ZZ;
      const {
        t: rZ,
        selectedLanguage: gZ
      } = (0, NZ.J)(), {
        userContext: zZ
      } = (0, oZ.d)(), nZ = (0, KZ.k)("listen"), bZ = "loaded" === nZ.status ? nZ.view : null, AZ = (0, IZ.z)(QZ), WZ = (0, aZ.useMemo)((() => null === AZ ? (0, IZ.u)(QZ) : null), [QZ, AZ]), {
        tier: SZ,
        track: LZ
      } = sZ, eZ = null !== bZ && SZ === bZ.config.tierCount, MZ = null !== (fZ = null === bZ || void 0 === bZ ? void 0 : bZ.tileState(sZ)) && void 0 !== fZ ? fZ : null, XZ = (0, vZ.g)((0, IZ.p)(QZ)), dZ = (0, kZ.z)(), tZ = "superGemBonus" === QZ.kind && "claimed" === MZ ? QZ.bundleSku : null, {
        bonuses: iZ,
        loading: HZ
      } = (0, VZ.e)(null !== tZ), PZ = null === tZ ? void 0 : iZ.get(tZ), DZ = (null === PZ || void 0 === PZ ? void 0 : PZ.track) === LZ ? "held" : MZ;
      return (0, EZ.jsxs)("div", {
        className: GZ()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${LZ}`, {
          SeasonPassRewardPreviewFinal: eZ
        }),
        children: [(0, EZ.jsx)(qZ.d, {
          children: (0, IZ.o)(QZ, rZ, gZ.code)
        }), (0, EZ.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, EZ.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: rZ("seasonPass:previewTier", {
              tier: SZ
            })
          }), (0, EZ.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === LZ ? (0, EZ.jsx)(JZ.e, {}) : (0, EZ.jsx)(uZ.d, {
              name: "star"
            }), rZ("hyper" === LZ ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), eZ && (0, EZ.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: rZ("seasonPass:finalReward")
          })]
        }), (0, EZ.jsxs)("div", {
          className: GZ()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== XZ.src
          }),
          style: null !== XZ.src ? {
            "--previewGameArt": `url("${XZ.src}")`
          } : void 0,
          children: [null !== AZ && (0, EZ.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, EZ.jsx)(hZ.b, {
              profileEffect: AZ,
              name: zZ.getPlayerName(),
              cosmetics: zZ.getPlayerCosmetics()
            })
          }), null !== WZ && (0, EZ.jsx)(xZ, {
            outfit: WZ
          }), null === AZ && null === WZ && (0, EZ.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, EZ.jsx)(cZ.d, {
              reward: QZ
            })
          })]
        }), null !== bZ && null !== MZ && "empty" !== MZ && (0, EZ.jsxs)(EZ.Fragment, {
          children: [!HZ && null !== DZ && "empty" !== DZ && (0, EZ.jsxs)("div", {
            className: GZ()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${DZ}`),
            children: [(0, EZ.jsx)(uZ.d, {
              name: TZ[DZ]
            }), mZ(rZ, bZ, sZ, DZ, QZ)]
          }), (0, EZ.jsx)(UZ, {
            reward: QZ,
            rewardKey: sZ,
            tileState: MZ,
            claiming: "loaded" === nZ.status && nZ.claimingKeys.has((0, CZ.z)(sZ)),
            hasHyperRank: bZ.state.hasHyperRank,
            skipPrice: (0, CZ.u)(bZ) && ("free" === LZ || bZ.state.hasHyperRank) ? (0, pZ.l)(bZ.config, bZ.state.xp, SZ) : null,
            confirmedSkipPrice: yZ,
            boostChoice: (0, CZ.y)(QZ, bZ, dZ),
            onClaim: ZZ => KZ.b.claim(sZ, ZZ),
            closePreview: FZ,
            reopenPreview: ZZ => {
              YZ(QZ, sZ, ZZ)
            }
          })]
        })]
      })
    }

    function mZ(ZZ, fZ, QZ, aZ, sZ) {
      let {
        tier: GZ,
        track: pZ
      } = QZ;
      const yZ = "hyper" === pZ && !fZ.state.hasHyperRank;
      switch (aZ) {
        case "held":
          return "superGemBonus" === sZ.kind ? ZZ("superGemBonuses:previewHeld", {
            bonus: sZ.bonusGems.toLocaleString()
          }) : ZZ("seasonPass:claimed");
        case "claimed":
          return ZZ("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === sZ.kind ? ZZ("superGemBonuses:previewClaimable") : ZZ("seasonPass:previewClaimable");
        case "needsHyper":
          return ZZ("seasonPass:previewNeedsHyper");
        default:
          return (0, CZ.u)(fZ) ? ZZ(yZ ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: GZ
          }) : ZZ("seasonPass:seasonOver")
      }
    }

    function lZ(ZZ) {
      return void 0 !== ZZ && !((fZ = ZZ).endsWith("_none") || fZ === rZ.f);
      var fZ
    }

    function xZ(ZZ) {
      let {
        outfit: fZ,
        fallback: QZ
      } = ZZ;
      const {
        userContext: sZ
      } = (0, oZ.d)(), GZ = (0, aZ.useRef)(null), {
        previewEmote: pZ,
        playEmote: rZ
      } = (0, nZ.f)(), [NZ, gZ] = (0, aZ.useState)(!1), IZ = fZ.emote, CZ = lZ(fZ.cosmetics.cape) || lZ(fZ.cosmetics.back) ? yZ.c.showcase.yaw : null;
      return NZ && void 0 !== QZ ? QZ : (0, EZ.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, EZ.jsx)(zZ.b, {
          ref: GZ,
          framing: "showcase",
          forcedCosmetics: fZ.cosmetics,
          turntableFromYaw: CZ,
          Xy: pZ.id,
          emotePlaySeq: pZ.seq,
          onReady: () => {
            var ZZ, fZ;
            null === (ZZ = GZ.current) || void 0 === ZZ || ZZ.resetCamera(), null === (fZ = GZ.current) || void 0 === fZ || fZ.setAllCosmetics(sZ.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== IZ && rZ(IZ)
          },
          onSetupFailed: () => {
            gZ(!0)
          }
        })
      })
    }
  },
  39977: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ,
      f: () => KZ
    });
    QZ(5786);
    var aZ = QZ(74),
      sZ = QZ(1937),
      GZ = QZ(4988),
      pZ = QZ(5591),
      yZ = QZ(5055),
      rZ = QZ(5125),
      NZ = QZ(5609),
      gZ = QZ(1395);

    function IZ(ZZ) {
      let {
        cancel: fZ
      } = ZZ;
      const QZ = null === (0, yZ.d)();
      return (0, aZ.useEffect)((() => {
        QZ && fZ()
      }), [QZ]), null
    }

    function CZ(ZZ, fZ, QZ, aZ, sZ) {
      return (0, rZ.j)(ZZ("seasonPass:skipTitle"), (sZ => (0, gZ.jsxs)(gZ.Fragment, {
        children: [(0, gZ.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, gZ.jsx)(NZ.d, {
            reward: QZ
          })
        }), (0, gZ.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, gZ.jsx)("b", {
            children: ZZ("seasonPass:skipCardTitle", {
              tier: aZ
            })
          }), (0, gZ.jsx)("span", {
            children: ZZ("seasonPass:skipCardDetail", {
              reward: (0, pZ.o)(QZ, ZZ, fZ)
            })
          })]
        }), (0, gZ.jsx)(IZ, {
          cancel: sZ
        })]
      })), sZ, "seasonPassSkip")
    }
    async function KZ(ZZ, fZ) {
      const QZ = await yZ.b.skipToTier(ZZ, fZ);
      return GZ.premiumCurrencyWalletStore.refresh(), null === QZ && (0, sZ.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ZZ}:${fZ}`
      }), QZ
    }
  },
  39508: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      i: () => pZ
    });
    var aZ = QZ(2637),
      sZ = QZ(1957);
    const GZ = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ZZ, fZ) {
        ZZ !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ZZ;
        for (const [aZ, sZ] of fZ) this.pending.set(aZ, sZ);
        if (null !== this.timer) return;
        const QZ = this.lastSentAt + 1100 - Date.now();
        QZ <= 0 ? this.send(ZZ) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), QZ), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ZZ) {
        const fZ = Array.from(this.pending, (ZZ => {
          let [fZ, QZ] = ZZ;
          return {
            JZ: fZ,
            cZ: QZ
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const QZ = ++this.sends;
        for (const {
            JZ: sZ
          }
          of fZ) this.latestSend.set(sZ, QZ);
        const aZ = ZZ => {
            for (const {
                JZ: aZ
              }
              of fZ) this.latestSend.get(aZ) === QZ && (ZZ ? this.unsaved.delete(aZ) : this.unsaved.set(aZ, QZ))
          },
          GZ = this.heldWaiters;
        this.heldWaiters = [];
        const pZ = sZ.c.updateCosmetics(ZZ, fZ).then((() => (aZ(!0), !0)), (ZZ => (console.error("Failed to update cosmetics", ZZ), aZ(!1), !1))),
          yZ = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([yZ, pZ]).then((ZZ => {
          let [fZ, QZ] = ZZ;
          return this.sendsInFlight--, fZ && QZ
        })), this.inFlight.then((ZZ => {
          for (const fZ of GZ) fZ(ZZ)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ZZ) {
        return [...this.unsaved.values()].some((fZ => fZ > ZZ))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ZZ => {
          this.heldWaiters.push(ZZ)
        }))
      }
    };

    function pZ() {
      const ZZ = GZ.sendCount;
      return {
        whenSaved: async () => {
          const fZ = await GZ.whenSaved();
          return GZ.failedSince(ZZ) ? "failed" : fZ ? "saved" : "unsaved"
        }
      }
    }

    function yZ(ZZ, fZ) {
      for (const [QZ, aZ] of fZ) ZZ.setPlayerCosmetics(QZ, aZ);
      if (null === aZ.gameBridge.latest("connectedGame").websocketUrl) GZ.save(ZZ, fZ);
      else
        for (const [QZ, sZ] of fZ) aZ.gameBridge.send("updateMyCosmetic", {
          JZ: QZ,
          cZ: sZ
        })
    }
  },
  39993: () => {},
  39997: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);