export const id = 392;
export const ids = [392];
export const modules = {
  66824: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      WorldCodeAiOutOfUsage: () => WZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(1909),
      rZ = QZ(2838),
      NZ = QZ(1599),
      gZ = QZ(1415),
      IZ = QZ(1829),
      CZ = QZ(55416),
      KZ = QZ(55408),
      vZ = QZ(1957),
      uZ = QZ(1428),
      qZ = QZ(4988);
    const zZ = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ZZ, fZ) {
        const QZ = await uZ.userContextManager.getCurrentUserContext(),
          aZ = this.unanswered.get(QZ.whamm),
          sZ = (null === aZ || void 0 === aZ ? void 0 : aZ.gems) === ZZ && aZ.usagePointsPerGem === fZ ? aZ : {
            purchaseId: crypto.randomUUID(),
            gems: ZZ,
            usagePointsPerGem: fZ
          };
        let GZ;
        this.unanswered.set(QZ.whamm, sZ);
        try {
          GZ = await vZ.c.makeSocialApiRequest("/social/super-bot-xd/top-up", QZ, sZ, {
            retries: 2
          })
        } catch (pZ) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", pZ), GZ = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== GZ.outcome && "unreachable" !== GZ.outcome && this.unanswered.get(QZ.whamm) === sZ && this.unanswered.delete(QZ.whamm), GZ.outcome) {
          case "toppedUp": {
            qZ.premiumCurrencyWalletStore.refresh();
            const ZZ = await CZ.M.refresh({
              fresh: !0
            });
            return {
              ...GZ,
              usageLeft: null === ZZ ? null : (0, CZ.J)(ZZ)
            }
          }
          case "notEnoughGems":
            await qZ.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await CZ.M.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            qZ.premiumCurrencyWalletStore.refresh(), CZ.M.refresh()
        }
        return GZ
      }
    };
    var hZ = QZ(55443),
      oZ = QZ(2253),
      nZ = QZ(4513),
      JZ = QZ(1395);
    const cZ = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function bZ(ZZ) {
      let {
        title: fZ,
        typedGems: QZ,
        usagePointsPerGem: sZ,
        topUp: rZ,
        extraButtons: NZ,
        onToppedUp: gZ,
        onNotEnoughGems: IZ
      } = ZZ;
      const {
        t: CZ
      } = (0, pZ.J)(), vZ = (0, qZ.usePremiumCurrencyBalance)(), uZ = (0, aZ.useRef)(null), [zZ, hZ] = (0, aZ.useState)(null === QZ ? null : String(QZ)), bZ = null !== zZ && void 0 !== zZ ? zZ : String(function(ZZ) {
        return Math.max(KZ.n, Math.min(100, null !== ZZ && void 0 !== ZZ ? ZZ : 100))
      }(vZ));
      (0, aZ.useEffect)((() => {
        null === zZ && null !== vZ && null !== uZ.current && (uZ.current.value = bZ, hZ(bZ))
      }), [zZ, vZ, bZ]);
      const [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(null), eZ = function(ZZ) {
        return /^\d+$/.test(ZZ.trim()) ? Number(ZZ.trim()) : 0
      }(bZ), MZ = eZ < KZ.n, XZ = async () => {
        if (MZ || null === sZ || AZ) return;
        WZ(!0), LZ(null), hZ(bZ);
        const ZZ = await rZ.buy(eZ, sZ);
        switch (WZ(!1), ZZ.outcome) {
          case "toppedUp":
            return void gZ(ZZ.usageLeft);
          case "notEnoughGems":
            return void IZ(eZ);
          default:
            LZ(ZZ.outcome)
        }
      };
      return (0, JZ.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, JZ.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, JZ.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: fZ
          }), (0, JZ.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [CZ("superBotXdTopUp:youHave"), " ", (0, JZ.jsx)(nZ.f, {
              className: "WorldCodeAiGemAmount",
              amount: vZ
            })]
          })]
        }), (0, JZ.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, JZ.jsx)(nZ.g, {
            className: "WorldCodeAiTopUpGem"
          }), (0, JZ.jsx)(oZ.e, {
            domRef: uZ,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: bZ,
            ariaLabel: CZ("superBotXdTopUp:gemsToSpend"),
            onValueChange: ZZ => {
              hZ(ZZ), LZ(null)
            },
            onEnter: () => {
              XZ()
            }
          }), null !== sZ && (0, JZ.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: CZ("superBotXdTopUp:usagePreview", {
              usage: (dZ = eZ * sZ, (Math.round(100 * dZ) / 100).toLocaleString())
            })
          })]
        }), (0, JZ.jsx)("div", {
          className: GZ()("WorldCodeAiTopUpRule", MZ && "WorldCodeAiTopUpRule-warning"),
          children: CZ("superBotXdTopUp:rule", {
            min: KZ.n
          })
        }), null === sZ && (0, JZ.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: CZ("superBotXdTopUp:notSold")
        }), null !== SZ && null !== sZ && (0, JZ.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: CZ(cZ[SZ])
        }), (0, JZ.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [NZ, (0, JZ.jsx)(yZ.k, {
            className: "WorldCodeAiTopUpBuy",
            disabled: MZ || null === sZ,
            loading: AZ,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              XZ()
            },
            children: (0, JZ.jsxs)("span", {
              className: GZ()("WorldCodeAiTopUpBuyLabel", AZ && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [CZ("superBotXdTopUp:topUp"), (0, JZ.jsx)("span", {
                children: "\xb7"
              }), (0, JZ.jsx)(nZ.f, {
                amount: eZ
              })]
            })
          })]
        })]
      });
      var dZ
    }
    var AZ = QZ(55469);
    QZ(66833);

    function WZ(ZZ) {
      var fZ, QZ;
      let {
        kind: sZ,
        typedGems: KZ,
        onGetHyperRank: vZ,
        onNotEnoughGems: uZ,
        onUseBotXd: qZ,
        onAskChatGpt: oZ,
        onAsk: nZ
      } = ZZ;
      const {
        t: cZ
      } = (0, pZ.J)(), WZ = (0, CZ.O)(), {
        status: SZ,
        canBuySuperRank: LZ
      } = WZ, eZ = null !== (fZ = null === (QZ = (0, hZ.n)()) || void 0 === QZ ? void 0 : QZ.availability) && void 0 !== fZ ? fZ : "unavailable", MZ = "ok" === eZ, XZ = null !== oZ && AZ.f[eZ], dZ = (0, gZ.s)(), [EZ, tZ] = (0, aZ.useState)(null);
      if (null !== EZ) return (0, JZ.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, JZ.jsx)(NZ.d, {
          children: cZ("superBotXdTopUp:topUpTitle")
        }), (0, JZ.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, JZ.jsx)(IZ.d, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, JZ.jsx)("span", {
            children: null === EZ.usageLeft ? cZ("superBotXdTopUp:doneNoCount") : cZ("superBotXdTopUp:done", {
              left: EZ.usageLeft
            })
          })]
        }), (0, JZ.jsx)(yZ.k, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: nZ,
          children: cZ("superBotXdTopUp:ask")
        })]
      });
      const iZ = (0, CZ.I)(SZ, WZ),
        HZ = (ZZ, fZ) => (0, JZ.jsx)(bZ, {
          title: ZZ,
          typedGems: KZ,
          usagePointsPerGem: iZ ? SZ.usagePointsPerGem : null,
          topUp: zZ,
          onToppedUp: ZZ => {
            tZ({
              usageLeft: ZZ
            })
          },
          onNotEnoughGems: uZ,
          extraButtons: fZ && PZ
        }),
        PZ = (MZ || XZ) && (0, JZ.jsxs)(JZ.Fragment, {
          children: [MZ && (0, JZ.jsx)(yZ.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: qZ,
            children: cZ("superBotXdTopUp:useBotXd")
          }), XZ && (0, JZ.jsx)(yZ.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: oZ,
            children: cZ("superBotXdTopUp:askChatGpt")
          })]
        }),
        UZ = (0, JZ.jsxs)(yZ.q, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: vZ,
          children: [(0, JZ.jsx)(rZ.e, {}), " ", cZ("homePage:getHyperRank")]
        }),
        kZ = "outOfUsage" === sZ && !1 === (null === SZ || void 0 === SZ ? void 0 : SZ.isSuper) && !0 === LZ,
        VZ = kZ && iZ,
        DZ = null !== SZ && void 0 !== SZ && SZ.isSuper ? (0, CZ.H)(SZ.resetsAt, Date.now()) : null;
      return (0, JZ.jsxs)("div", {
        className: GZ()("WorldCodeAiOutOfUsage", VZ && !dZ && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, JZ.jsx)(NZ.d, {
          children: cZ("topUp" === sZ ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), kZ && (0, JZ.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: cZ("noUsageLeft" === SZ.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), kZ && dZ && (0, JZ.jsxs)(JZ.Fragment, {
          children: [(0, JZ.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [UZ, (0, JZ.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: cZ("superBotXdTopUp:hyperRankPitch")
            })]
          }), VZ && (0, JZ.jsxs)(JZ.Fragment, {
            children: [(0, JZ.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: cZ("superBotXdTopUp:or")
            }), HZ(cZ("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), kZ && !dZ && (0, JZ.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, JZ.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, JZ.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, JZ.jsx)(rZ.e, {}), " ", cZ("homePage:hyperRank")]
            }), (0, JZ.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: cZ("superBotXdTopUp:hyperRankPitch")
            }), (0, JZ.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: UZ
            })]
          }), VZ && (0, JZ.jsxs)(JZ.Fragment, {
            children: [(0, JZ.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: cZ("superBotXdTopUp:or")
            }), (0, JZ.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: HZ(cZ("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), kZ && PZ && (0, JZ.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: PZ
        }), "topUp" === sZ && HZ(cZ("superBotXdTopUp:superGems"), !1), !kZ && "outOfUsage" === sZ && (0, JZ.jsxs)(JZ.Fragment, {
          children: [(0, JZ.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, JZ.jsx)(IZ.d, {
              name: "hourglass"
            }), (0, JZ.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, JZ.jsx)("b", {
                children: cZ(null !== SZ && void 0 !== SZ && SZ.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== DZ && (0, JZ.jsx)("span", {
                children: DZ
              })]
            })]
          }), HZ(cZ("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66833: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);