export const id = 284;
export const ids = [284];
export const modules = {
  42826: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => aL
    });
    yF(42831);
    var EF = yF(2119),
      VF = yF(1469),
      UF = yF(7275),
      ZF = yF(6139),
      pF = yF(2001),
      uF = yF(39387),
      HF = yF(1546),
      NF = (yF(4985), yF(70)),
      rF = yF(1302),
      AF = yF.n(rF),
      CF = yF(4995),
      JF = yF(4999),
      GF = yF(1936),
      eF = yF(6751),
      bF = yF(1583),
      vF = yF(87),
      QF = yF(1798),
      MF = yF(1343);

    function wF(FF) {
      let {
        close: LF,
        children: yF
      } = FF;
      return (0, vF.createPortal)((0, MF.jsx)(QF.e, {
        close: LF,
        body: yF
      }), document.body)
    }

    function aF(FF) {
      let {
        title: LF,
        close: yF,
        onContinue: EF
      } = FF;
      const {
        t: UF
      } = (0, VF.H)(), [ZF, pF] = (0, NF.useState)(!1);
      return (0, MF.jsx)(wF, {
        close: yF,
        children: (0, MF.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, MF.jsx)(bF.e, {
            children: LF
          }), (0, MF.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, MF.jsx)(eF.e, {
              checked: ZF,
              onChange: FF => {
                pF(FF.target.checked)
              }
            }), UF("giftCard:consent")]
          }), (0, MF.jsx)(GF.i, {
            className: "GiftCardCheckoutContinue",
            disabled: !ZF,
            onClick: EF,
            children: UF("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var RF = yF(39146),
      qF = yF(39160),
      gF = yF(5245),
      fF = yF(2289),
      tF = yF(39506);
    const XF = 40,
      kF = 200,
      PF = "GiftCardPrinting";

    function nF(FF) {
      let {
        card: LF,
        to: yF,
        from: EF,
        message: UF
      } = FF;
      const {
        t: ZF
      } = (0, VF.H)();
      return (0, MF.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, MF.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== yF && (0, MF.jsx)("div", {
          children: ZF("giftCard:printCardTo", {
            name: yF
          })
        }), (0, MF.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: ZF("giftCard:codeGems", {
            gems: LF.gems.toLocaleString()
          })
        }), "" !== UF && (0, MF.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: UF
        }), "" !== EF && (0, MF.jsx)("div", {
          children: ZF("giftCard:printCardFrom", {
            name: EF
          })
        }), (0, MF.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, RF.e)(LF.code)
        }), (0, MF.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: ZF("giftCard:printCardRedeem")
        })]
      })
    }

    function IF(FF) {
      var LF;
      let {
        cards: yF
      } = FF;
      const {
        t: EF
      } = (0, VF.H)(), [UF, ZF] = (0, NF.useState)(yF[0].code), [pF, uF] = (0, NF.useState)(""), [HF, rF] = (0, NF.useState)(""), [AF, CF] = (0, NF.useState)(""), JF = null !== (LF = yF.find((FF => FF.code === UF))) && void 0 !== LF ? LF : yF[0];
      (0, tF.b)(PF, !0);
      const eF = FF => `${EF("giftCard:codeGems",{gems:FF.gems.toLocaleString()})} \xb7 ${(0,RF.e)(FF.code)}`,
        bF = {
          card: JF,
          to: pF,
          from: HF,
          message: AF
        };
      return (0, MF.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, MF.jsx)("h2", {
          children: EF("giftCard:printTitle")
        }), (0, MF.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [yF.length > 1 && (0, MF.jsx)(gF.b, {
            options: yF.map((FF => ({
              value: FF.code,
              label: eF(FF)
            }))),
            value: JF.code,
            onChange: FF => {
              ZF(FF.value)
            },
            keyboard: !0,
            ariaLabel: `${EF("giftCard:printPick")}: ${eF(JF)}`
          }), (0, MF.jsx)(fF.e, {
            placeholderText: EF("giftCard:printTo"),
            ariaLabel: EF("giftCard:printTo"),
            maxLength: XF,
            onValueChange: uF
          }), (0, MF.jsx)(fF.e, {
            placeholderText: EF("giftCard:printFrom"),
            ariaLabel: EF("giftCard:printFrom"),
            maxLength: XF,
            onValueChange: rF
          }), (0, MF.jsx)(fF.e, {
            placeholderText: EF("giftCard:printMessage"),
            ariaLabel: EF("giftCard:printMessage"),
            maxLength: kF,
            useTextarea: !0,
            onValueChange: CF
          })]
        }), (0, MF.jsx)(nF, {
          ...bF
        }), (0, vF.createPortal)((0, MF.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, MF.jsx)(nF, {
            ...bF
          })
        }), document.body), (0, MF.jsx)(GF.i, {
          onClick: () => {
            window.print()
          },
          children: EF("giftCard:print")
        })]
      })
    }
    var DF = yF(39141),
      WF = yF(39134),
      KF = yF(1484),
      cF = yF(1379);
    const mF = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      hF = [3e3, 6e3, 12e3, 24e3];

    function zF(FF, LF) {
      const yF = LF.filter((LF => void 0 !== LF.intentId && FF.includes(LF.intentId))),
        EF = new Set(yF.map((FF => FF.intentId)));
      return {
        bought: yF,
        unlisted: FF.filter((FF => !EF.has(FF)))
      }
    }

    function BF(FF) {
      let {
        card: LF
      } = FF;
      const {
        t: yF
      } = (0, VF.H)(), EF = LF.gems.toLocaleString();
      return (0, MF.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, MF.jsx)("span", {
          className: "SmallTextBold",
          children: yF("giftCard:codeGems", {
            gems: EF
          })
        }), "active" === LF.status ? (0, MF.jsx)(qF.c, {
          text: (0, RF.e)(LF.code)
        }) : (0, MF.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: yF(mF[LF.status])
        }), "active" === LF.status && LF.redeemableAt > Date.now() && (0, MF.jsx)("span", {
          className: "GiftCardCodeWait",
          children: yF("giftCard:redeemableFrom", {
            time: (0, DF.f)(LF.redeemableAt)
          })
        })]
      })
    }

    function oF(FF) {
      let {
        intentIds: LF
      } = FF;
      const {
        t: yF
      } = (0, VF.H)(), [EF, UF] = (0, NF.useState)(null), [ZF, pF] = (0, NF.useState)(!1), [uF, HF] = (0, NF.useState)(!0), [rF, AF] = (0, NF.useState)(0), [CF, eF] = (0, NF.useState)(LF);
      CF !== LF && (eF(LF), AF(0)), (0, NF.useEffect)((() => {
        let FF, yF = !1;
        HF(!0);
        const EF = LF => {
          HF(!1);
          const yF = hF[rF];
          LF || void 0 === yF || (FF = setTimeout((() => {
            AF(rF + 1)
          }), yF))
        };
        return async function() {
          return (await (0, cF.postJsonWithMetricsCookiesAndJsonResponse)(`${KF.clientSideServerUrls.indexUrl}${WF.e}`, {}, {
            retries: 1
          })).cards
        }().then((FF => {
          yF || (UF(FF), pF(!1), EF(0 === zF(LF, FF).unlisted.length))
        }), (FF => {
          console.warn("Gift cards: loading the codes bought failed:", FF), yF || (pF(!0), EF(!1))
        })), () => {
          yF = !0, clearTimeout(FF)
        }
      }), [rF, LF]);
      const {
        bought: bF,
        unlisted: vF
      } = zF(LF, null !== EF && void 0 !== EF ? EF : []), QF = bF.filter((FF => "active" === FF.status)).sort(((FF, LF) => LF.purchasedAt - FF.purchasedAt)), wF = (ZF ? LF : null === EF ? [] : vF).at(-1);
      return (0, MF.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, MF.jsx)("h2", {
          children: yF("giftCard:codesTitle")
        }), QF.length > 0 && (0, MF.jsx)("p", {
          className: "GiftCardCodesLead",
          children: yF("giftCard:codesLead")
        }), void 0 !== wF && (0, MF.jsxs)(MF.Fragment, {
          children: [(0, MF.jsx)(JF.e, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, MF.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, MF.jsx)("span", {
              className: "SmallTextBold",
              children: yF("giftCard:orderReference")
            }), (0, MF.jsx)(qF.c, {
              text: wF
            })]
          }), (0, MF.jsx)(GF.d, {
            loading: uF,
            onClick: () => {
              AF(rF + 1)
            },
            children: yF("giftCard:checkAgain")
          })]
        }), bF.length > 0 && (0, MF.jsx)("ul", {
          className: "GiftCardCodeList",
          children: bF.map((FF => (0, MF.jsx)(BF, {
            card: FF
          }, FF.code)))
        }), QF.length > 0 && (0, MF.jsx)(IF, {
          cards: QF
        })]
      })
    }
    var sF = yF(39393),
      SF = yF(2114),
      lF = yF(2755),
      OF = yF(4718),
      jF = yF(4720),
      YF = yF(4978);
    const xF = 15e3,
      TF = new Map(SF.b.map((FF => {
        const LF = lF.j.findIndex((LF => {
          let {
            usdPrice: yF,
            amount: EF
          } = LF;
          return yF === FF.usdPrice && EF === FF.gems
        }));
        return -1 === LF && console.error(`Gift card ${FF.sku} matches no Store bundle, so draws the smallest's tile`), [FF.sku, Math.max(0, LF)]
      })));
    let iF = null;

    function dF() {
      return iF ??= async function() {
        var FF;
        await cF.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: LF
        } = await (0, jF.getBillingClient)().getOfferings(SF.c);
        return {
          packages: new Map((null !== (FF = null === LF || void 0 === LF ? void 0 : LF.packages) && void 0 !== FF ? FF : []).filter(OF.e).map((FF => [FF.productId, FF]))),
          waiverRequired: (0, WF.p)(null === LF || void 0 === LF ? void 0 : LF.hostDetails)
        }
      }().catch((FF => {
        throw iF = null, FF
      })), iF
    }

    function FL(FF, LF, yF) {
      var EF;
      return {
        definition: FF,
        tier: null !== (EF = TF.get(FF.sku)) && void 0 !== EF ? EF : 0,
        bonusPercent: (0, lF.g)(FF.usdPrice, FF.gems),
        package: LF,
        price: yF
      }
    }
    var LL = yF(4699),
      yL = yF(439);
    const EL = {
      day: yL.e,
      week: 7 * yL.e
    };
    yL.i;

    function VL(FF, LF) {
      const yF = EL[FF];
      return (Math.floor(LF / yF) + 1) * yF
    }
    var UL = yF(4813),
      ZL = yF(4763),
      pL = yF(4830),
      uL = yF(22),
      HL = yF(1516);
    const NL = 6e5;
    let rL = !1;

    function AL(FF) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: FF
        }
      }
    }

    function CL() {
      const FF = (0, pL.b)(),
        [LF, yF] = (0, NF.useState)(null),
        [EF, VF] = (0, NF.useState)([]),
        [UF, ZF] = (0, NF.useState)((() => rL)),
        [pF] = (0, NF.useState)((() => new UL.b(jF.getBillingClient, jF.addPurchaseRecordOrTimerListener))),
        uF = (0, NF.useRef)(new Set),
        HF = (0, NF.useRef)(!1);

      function rF(FF) {
        VF((LF => LF.includes(FF) ? LF : [...LF, FF]))
      }(0, NF.useEffect)((() => {
        HF.current = !0;
        const FF = pF.listen(),
          LF = uF.current;
        return () => {
          HF.current = !1, FF();
          for (const FF of LF) clearTimeout(FF);
          LF.clear()
        }
      }), [pF]);
      const AF = void 0 !== (null === LF || void 0 === LF ? void 0 : LF.pendingIntentId);
      return {
        buyHeld: FF || AF,
        notice: LF,
        boughtIntentIds: EF,
        waiverRefused: UF,
        buy: async function(FF, LF) {
          yF(null), uL.j.Hr("purchaseStarted", {
            product: FF.productId
          });
          const EF = await async function(FF, LF, yF, EF) {
            try {
              const {
                intentId: VF
              } = await FF.purchasePackage(LF, {
                hostInput: {
                  source: "giftCardPage",
                  ...yF ? WF.o : {}
                },
                language: HL.f.get().getCurrentLanguageCode(),
                onConfirmingPayment: EF
              });
              return {
                kind: "completed",
                intentId: VF
              }
            } catch (VF) {
              return (0, ZL.h)(VF, null)
            }
          }((0, jF.getBillingClient)(), FF, LF, (() => {
            yF(ZL.f)
          }));
          switch (uL.j.Hr("purchaseEnded", {
              outcome: EF.kind
            }), yF((0, ZL.j)(EF, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: ZL.c
              }
            })), EF.kind) {
            case "completed":
              rF(EF.intentId);
              break;
            case "loginRequired":
              yF({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: FF
              } = EF, LF = "pending" === EF.kind;
              if (pF.follow(FF, (() => {
                  yF((0, ZL.p)(FF, null)), rF(FF)
                }), (() => {
                  LF && yF((0, ZL.p)(FF, AL(FF)))
                })), LF && HF.current) {
                const LF = setTimeout((() => {
                  uF.current.delete(LF), yF((0, ZL.p)(FF, AL(FF)))
                }), NL);
                uF.current.add(LF)
              }
              break
            }
            case "failed": {
              if (EF.errorKey === LL.i.giftCardWaiverRequired) return rL = !0, ZF(!0), yF(null), !0;
              const FF = function(FF) {
                const LF = (0, LL.e)(FF);
                if (void 0 === LF) return null;
                const {
                  window: yF,
                  openCheckouts: EF
                } = LF;
                return EF ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, DF.f)(VL(yF, Date.now()))
                  }
                }
              }(EF.errorKey);
              null !== FF && yF(FF);
              break
            }
          }
          return !1
        }
      }
    }

    function JL(FF) {
      const LF = Math.max(1, FF);
      return {
        "--gift-card-columns": LF,
        "--gift-card-phone-columns": 4 === LF ? 2 : LF
      }
    }

    function GL() {
      const {
        t: FF
      } = (0, VF.H)(), {
        onSale: LF,
        cards: yF,
        waiverRequired: EF
      } = function() {
        var FF, LF;
        const [yF, EF] = (0, NF.useState)(null), [VF, UF] = (0, NF.useState)(!0), [ZF, pF] = (0, NF.useState)(0);
        (0, NF.useEffect)((() => {
          let FF, LF = !1;
          return dF().then((FF => {
            LF || (EF(FF), UF(!1))
          }), (yF => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", yF), LF || (UF(!1), FF = setTimeout((() => {
              pF((FF => FF + 1))
            }), xF))
          })), () => {
            LF = !0, clearTimeout(FF)
          }
        }), [ZF]);
        const uF = null !== (FF = null === yF || void 0 === yF ? void 0 : yF.packages) && void 0 !== FF ? FF : null,
          HF = null !== uF && uF.size > 0;
        let rF;
        return rF = HF ? SF.b.flatMap((FF => {
          const LF = uF.get(FF.sku);
          return LF ? [FL(FF, LF, (0, YF.g)(LF))] : []
        })) : SF.b.map((FF => FL(FF, null, VF ? null : (0, YF.i)(FF.usdPrice, "USD")))), {
          onSale: HF,
          cards: rF,
          waiverRequired: null === (LF = null === yF || void 0 === yF ? void 0 : yF.waiverRequired) || void 0 === LF || LF
        }
      }(), {
        buyHeld: UF,
        notice: ZF,
        boughtIntentIds: pF,
        waiverRefused: uF,
        buy: HF
      } = CL(), rF = EF || uF, [eF, bF] = (0, NF.useState)(null);
      if (pF.length > 0) return (0, MF.jsx)(oF, {
        intentIds: pF
      });
      return (0, MF.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!LF && (0, MF.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: FF("giftCard:comingSoon")
        }), (0, MF.jsx)(JF.e, {
          notice: ZF,
          className: "SmallTextBold"
        }), (0, MF.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: JL(yF.length),
          children: yF.map((LF => {
            var yF, EF;
            const VF = LF.definition.gems.toLocaleString(),
              ZF = LF.package,
              pF = FF("giftCard:buyLabel", {
                amount: VF,
                price: null !== (yF = LF.price) && void 0 !== yF ? yF : "\u2026"
              }),
              uF = null === ZF || UF ? void 0 : () => {
                (FF => {
                  rF ? bF(FF) : HF(FF.pkg, !1).then((LF => {
                    LF && bF(FF)
                  }))
                })({
                  pkg: ZF,
                  title: pF
                })
              };
            return (0, MF.jsx)(CF.e, {
              bundle: {
                tier: LF.tier,
                amount: LF.definition.gems
              },
              bonusPercent: LF.bonusPercent,
              artUrl: (0, sF.d)(LF.definition.gems),
              className: AF()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== uF
              }),
              onClick: uF,
              children: (0, MF.jsx)(GF.i, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === ZF,
                loading: UF,
                ariaLabel: pF,
                onClick: FF => {
                  FF.stopPropagation(), null === uF || void 0 === uF || uF()
                },
                children: null !== (EF = LF.price) && void 0 !== EF ? EF : (0, MF.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, LF.definition.sku)
          }))
        }), null !== eF && (0, MF.jsx)(aF, {
          title: eF.title,
          close: () => {
            bF(null)
          },
          onContinue: () => {
            bF(null), HF(eF.pkg, !0)
          }
        }, eF.pkg.productId)]
      })
    }
    var eL = yF(4144),
      bL = yF(2950);
    const vL = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function QL() {
      const {
        t: FF
      } = (0, VF.H)(), [LF, yF] = (0, NF.useState)(!1);
      return (0, MF.jsxs)(MF.Fragment, {
        children: [(0, MF.jsx)(bL.e, {
          onClick: () => {
            yF(!0)
          },
          children: FF("giftCard:termsTitle")
        }), LF && (0, MF.jsx)(wF, {
          close: () => {
            yF(!1)
          },
          children: (0, MF.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, MF.jsx)(bF.e, {
              children: FF("giftCard:termsTitle")
            }), (0, MF.jsx)("ul", {
              children: vL.map((LF => (0, MF.jsx)("li", {
                children: FF(LF)
              }, LF)))
            })]
          })
        })]
      })
    }
    const ML = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      wL = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function aL() {
      const {
        t: FF
      } = (0, VF.H)();
      return (0, eL.k)() ? (0, MF.jsxs)(UF.b, {
        children: [(0, MF.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, MF.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, MF.jsx)("h1", {
              className: "FullyFancyText",
              children: FF("giftCard:heading")
            }), (0, MF.jsx)("p", {
              className: "SmallTextBold",
              children: FF("giftCard:subline")
            })]
          }), (0, MF.jsx)(GL, {}), (0, MF.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, MF.jsxs)("section", {
              children: [(0, MF.jsx)(uF.b, {
                title: FF("giftCard:whatTitle")
              }), (0, MF.jsx)("p", {
                className: "GiftCardPageLead",
                children: FF("giftCard:whatLead")
              }), (0, MF.jsx)("ul", {
                children: ML.map((LF => (0, MF.jsx)("li", {
                  children: FF(LF)
                }, LF)))
              })]
            }), (0, MF.jsxs)("section", {
              children: [(0, MF.jsx)(uF.b, {
                title: FF("giftCard:redeemTitle")
              }), (0, MF.jsx)("ol", {
                children: wL.map((LF => (0, MF.jsx)("li", {
                  children: FF(LF)
                }, LF)))
              }), (0, MF.jsx)(pF.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: EF.i,
                children: FF("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, MF.jsxs)("section", {
            children: [(0, MF.jsx)(uF.b, {
              title: FF("giftCard:missingCodeTitle")
            }), (0, MF.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: FF("giftCard:missingCodeText")
            })]
          }), (0, MF.jsxs)(HF.d, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, MF.jsx)("h2", {
              children: FF("giftCard:scamTitle")
            }), (0, MF.jsx)("p", {
              children: FF("giftCard:scamText")
            })]
          }), (0, MF.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, MF.jsx)(QL, {}), (0, MF.jsx)(pF.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: FF("homePage:termsOfService")
            }), (0, MF.jsx)(pF.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: FF("homePage:privacyPolicy")
            })]
          })]
        }), (0, MF.jsx)(ZF.b, {})]
      }) : (0, MF.jsx)(UF.b, {
        children: (0, MF.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, MF.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, MF.jsx)("h1", {
              className: "FullyFancyText",
              children: FF("giftCard:heading")
            }), (0, MF.jsx)("p", {
              className: "SmallTextBold",
              children: FF("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  39393: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => HF,
      g: () => NF
    });
    const EF = yF.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      VF = yF.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      UF = yF.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      ZF = yF.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      pF = yF.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      uF = new Map([
        [2100, EF],
        [5250, UF],
        [11e3, ZF],
        [22e3, pF]
      ]);

    function HF(FF) {
      return uF.get(FF)
    }
    const NF = VF
  },
  39141: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      f: () => VF,
      h: () => pF
    });
    var EF = yF(39134);

    function VF(FF) {
      return new Date(FF).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function UF(FF) {
      const LF = new Date(FF);
      return LF.toDateString() === (new Date).toDateString() ? LF.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : VF(FF)
    }

    function ZF(FF, LF) {
      switch (LF.reason) {
        case "notYetRedeemable":
          return FF("giftCardRedeem:notYetRedeemable", {
            time: VF(LF.redeemableAt)
          });
        case "verifyHuman":
          return FF("accountRecovery:verifyHuman");
        case "tooFast":
          return FF(EF.l);
        case "rateLimited":
        case "dailyLimit":
          return FF(`giftCardRedeem:${LF.reason}`, {
            time: UF(LF.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return FF(`giftCardRedeem:${LF.reason}`)
      }
    }

    function pF(FF) {
      return "invalid" === FF.reason || "notYetRedeemable" === FF.reason
    }
  },
  39387: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    var EF = yF(1343);

    function VF(FF) {
      let {
        title: LF
      } = FF;
      return (0, EF.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, EF.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: LF
        })
      })
    }
  },
  39160: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF
    });
    var EF = yF(5405),
      VF = yF(1469),
      UF = yF(5446),
      ZF = yF(1936),
      pF = yF(1343);

    function uF(FF) {
      let {
        text: LF,
        shareLabel: yF
      } = FF;
      const {
        t: uF
      } = (0, VF.H)(), [HF, NF] = (0, UF.n)(), rF = void 0 !== yF && (0, UF.f)();
      return (0, pF.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, pF.jsx)("div", {
          className: "CopyTextRowText",
          children: LF
        }), (0, pF.jsx)(ZF.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            rF ? (0, UF.j)(LF, {
              useShareSheet: !0,
              onOutcome: FF => {
                "copied" === FF && NF()
              }
            }) : ((0, EF.f)(LF).catch((FF => {
              console.error("Failed to copy text:", FF)
            })), NF())
          },
          disabled: HF,
          children: HF ? uF("general:copied") : rF ? yF : uF("general:copy")
        })]
      })
    }
  },
  39506: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    var EF = yF(70);

    function VF(FF, LF) {
      (0, EF.useLayoutEffect)((() => {
        if (!LF) return;
        const yF = document.documentElement.classList;
        return yF.add(FF), () => {
          yF.remove(FF)
        }
      }), [FF, LF])
    }
  },
  39134: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      i: () => EF,
      l: () => UF,
      o: () => pF,
      p: () => ZF
    });
    const EF = "/index/gift-cards/redeem",
      VF = "/index/gift-cards/purchased",
      UF = "giftCardRedeem:tooFast";

    function ZF(FF) {
      return "notRequired" !== (null === FF || void 0 === FF ? void 0 : FF.cancellationWaiver)
    }
    const pF = {
      cancellationWaiver: "1"
    }
  },
  39146: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF,
      e: () => pF,
      h: () => ZF
    });
    const EF = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      VF = 16,
      UF = 4;

    function ZF(FF) {
      const LF = FF.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (LF.length !== VF) return null;
      for (const yF of LF)
        if (!EF.includes(yF)) return null;
      return LF
    }

    function pF(FF) {
      const LF = [];
      for (let yF = 0; yF < FF.length; yF += UF) LF.push(FF.slice(yF, yF + UF));
      return LF.join("-")
    }
  },
  42831: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);