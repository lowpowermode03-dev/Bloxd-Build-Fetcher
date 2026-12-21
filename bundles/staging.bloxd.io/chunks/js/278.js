export const id = 278;
export const ids = [278];
export const modules = {
  42317: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => Hm
    });
    XE(42319);
    var uE = XE(2151),
      OE = XE(1530),
      pE = XE(7327),
      lE = XE(6179),
      UE = XE(2050),
      DE = XE(38921),
      qE = XE(1607),
      CE = (XE(5006), XE(86)),
      IE = XE(1392),
      cE = XE.n(IE),
      LE = XE(5016),
      ME = XE(5026),
      eE = XE(1991),
      AE = XE(6828),
      PE = XE(1640),
      oE = XE(105),
      JE = XE(1859),
      TE = XE(1412);

    function yE(EE) {
      let {
        close: mE,
        children: XE
      } = EE;
      return (0, oE.createPortal)((0, TE.jsx)(JE.d, {
        close: mE,
        body: XE
      }), document.body)
    }

    function bE(EE) {
      let {
        title: mE,
        close: XE,
        onContinue: uE
      } = EE;
      const {
        t: pE
      } = (0, OE.F)(), [lE, UE] = (0, CE.useState)(!1);
      return (0, TE.jsx)(yE, {
        close: XE,
        children: (0, TE.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, TE.jsx)(PE.b, {
            children: mE
          }), (0, TE.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, TE.jsx)(AE.c, {
              checked: lE,
              onChange: EE => {
                UE(EE.target.checked)
              }
            }), pE("giftCard:consent")]
          }), (0, TE.jsx)(eE.o, {
            className: "GiftCardCheckoutContinue",
            disabled: !lE,
            onClick: uE,
            children: pE("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var HE = XE(38664),
      hE = XE(38681),
      jE = XE(5262),
      zE = XE(2306),
      QE = XE(39014);
    const SE = 40,
      iE = 200,
      sE = "GiftCardPrinting";

    function RE(EE) {
      let {
        card: mE,
        to: XE,
        from: uE,
        message: pE
      } = EE;
      const {
        t: lE
      } = (0, OE.F)();
      return (0, TE.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, TE.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== XE && (0, TE.jsx)("div", {
          children: lE("giftCard:printCardTo", {
            name: XE
          })
        }), (0, TE.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: lE("giftCard:codeGems", {
            gems: mE.gems.toLocaleString()
          })
        }), "" !== pE && (0, TE.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: pE
        }), "" !== uE && (0, TE.jsx)("div", {
          children: lE("giftCard:printCardFrom", {
            name: uE
          })
        }), (0, TE.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, HE.f)(mE.code)
        }), (0, TE.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: lE("giftCard:printCardRedeem")
        })]
      })
    }

    function BE(EE) {
      var mE;
      let {
        cards: XE
      } = EE;
      const {
        t: uE
      } = (0, OE.F)(), [pE, lE] = (0, CE.useState)(XE[0].code), [UE, DE] = (0, CE.useState)(""), [qE, IE] = (0, CE.useState)(""), [cE, LE] = (0, CE.useState)(""), ME = null !== (mE = XE.find((EE => EE.code === pE))) && void 0 !== mE ? mE : XE[0];
      (0, QE.b)(sE, !0);
      const AE = EE => `${uE("giftCard:codeGems",{gems:EE.gems.toLocaleString()})} \xb7 ${(0,HE.f)(EE.code)}`,
        PE = {
          card: ME,
          to: UE,
          from: qE,
          message: cE
        };
      return (0, TE.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, TE.jsx)("h2", {
          children: uE("giftCard:printTitle")
        }), (0, TE.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [XE.length > 1 && (0, TE.jsx)(jE.e, {
            options: XE.map((EE => ({
              value: EE.code,
              label: AE(EE)
            }))),
            value: ME.code,
            onChange: EE => {
              lE(EE.value)
            },
            keyboard: !0,
            ariaLabel: `${uE("giftCard:printPick")}: ${AE(ME)}`
          }), (0, TE.jsx)(zE.e, {
            placeholderText: uE("giftCard:printTo"),
            ariaLabel: uE("giftCard:printTo"),
            maxLength: SE,
            onValueChange: DE
          }), (0, TE.jsx)(zE.e, {
            placeholderText: uE("giftCard:printFrom"),
            ariaLabel: uE("giftCard:printFrom"),
            maxLength: SE,
            onValueChange: IE
          }), (0, TE.jsx)(zE.e, {
            placeholderText: uE("giftCard:printMessage"),
            ariaLabel: uE("giftCard:printMessage"),
            maxLength: iE,
            useTextarea: !0,
            onValueChange: LE
          })]
        }), (0, TE.jsx)(RE, {
          ...PE
        }), (0, oE.createPortal)((0, TE.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, TE.jsx)(RE, {
            ...PE
          })
        }), document.body), (0, TE.jsx)(eE.o, {
          onClick: () => {
            window.print()
          },
          children: uE("giftCard:print")
        })]
      })
    }
    var fE = XE(38656),
      KE = XE(38648),
      gE = XE(1547),
      WE = XE(1448);
    const xE = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      NE = [3e3, 6e3, 12e3, 24e3];

    function FE(EE, mE) {
      const XE = mE.filter((mE => void 0 !== mE.intentId && EE.includes(mE.intentId))),
        uE = new Set(XE.map((EE => EE.intentId)));
      return {
        bought: XE,
        unlisted: EE.filter((EE => !uE.has(EE)))
      }
    }

    function wE(EE) {
      let {
        card: mE
      } = EE;
      const {
        t: XE
      } = (0, OE.F)(), uE = mE.gems.toLocaleString();
      return (0, TE.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, TE.jsx)("span", {
          className: "SmallTextBold",
          children: XE("giftCard:codeGems", {
            gems: uE
          })
        }), "active" === mE.status ? (0, TE.jsx)(hE.c, {
          text: (0, HE.f)(mE.code)
        }) : (0, TE.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: XE(xE[mE.status])
        }), "active" === mE.status && mE.redeemableAt > Date.now() && (0, TE.jsx)("span", {
          className: "GiftCardCodeWait",
          children: XE("giftCard:redeemableFrom", {
            time: (0, fE.e)(mE.redeemableAt)
          })
        })]
      })
    }

    function GE(EE) {
      let {
        intentIds: mE
      } = EE;
      const {
        t: XE
      } = (0, OE.F)(), [uE, pE] = (0, CE.useState)(null), [lE, UE] = (0, CE.useState)(!1), [DE, qE] = (0, CE.useState)(!0), [IE, cE] = (0, CE.useState)(0), [LE, AE] = (0, CE.useState)(mE);
      LE !== mE && (AE(mE), cE(0)), (0, CE.useEffect)((() => {
        let EE, XE = !1;
        qE(!0);
        const uE = mE => {
          qE(!1);
          const XE = NE[IE];
          mE || void 0 === XE || (EE = setTimeout((() => {
            cE(IE + 1)
          }), XE))
        };
        return async function() {
          return (await (0, WE.postJsonWithMetricsCookiesAndJsonResponse)(`${gE.clientSideServerUrls.indexUrl}${KE.e}`, {}, {
            retries: 1
          })).cards
        }().then((EE => {
          XE || (pE(EE), UE(!1), uE(0 === FE(mE, EE).unlisted.length))
        }), (EE => {
          console.warn("Gift cards: loading the codes bought failed:", EE), XE || (UE(!0), uE(!1))
        })), () => {
          XE = !0, clearTimeout(EE)
        }
      }), [IE, mE]);
      const {
        bought: PE,
        unlisted: oE
      } = FE(mE, null !== uE && void 0 !== uE ? uE : []), JE = PE.filter((EE => "active" === EE.status)).sort(((EE, mE) => mE.purchasedAt - EE.purchasedAt)), yE = (lE ? mE : null === uE ? [] : oE).at(-1);
      return (0, TE.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, TE.jsx)("h2", {
          children: XE("giftCard:codesTitle")
        }), JE.length > 0 && (0, TE.jsx)("p", {
          className: "GiftCardCodesLead",
          children: XE("giftCard:codesLead")
        }), void 0 !== yE && (0, TE.jsxs)(TE.Fragment, {
          children: [(0, TE.jsx)(ME.e, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, TE.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, TE.jsx)("span", {
              className: "SmallTextBold",
              children: XE("giftCard:orderReference")
            }), (0, TE.jsx)(hE.c, {
              text: yE
            })]
          }), (0, TE.jsx)(eE.f, {
            loading: DE,
            onClick: () => {
              cE(IE + 1)
            },
            children: XE("giftCard:checkAgain")
          })]
        }), PE.length > 0 && (0, TE.jsx)("ul", {
          className: "GiftCardCodeList",
          children: PE.map((EE => (0, TE.jsx)(wE, {
            card: EE
          }, EE.code)))
        }), JE.length > 0 && (0, TE.jsx)(BE, {
          cards: JE
        })]
      })
    }
    var vE = XE(38924),
      nE = XE(2147),
      VE = XE(2745),
      YE = XE(4731),
      kE = XE(4735),
      rE = XE(4998);
    const ZE = new Intl.NumberFormat(void 0, {
        style: "currency",
        currency: "USD"
      }),
      dE = 15e3,
      aE = new Map(nE.d.map((EE => {
        const mE = VE.l.findIndex((mE => {
          let {
            usdPrice: XE,
            amount: uE
          } = mE;
          return XE === EE.usdPrice && uE === EE.gems
        }));
        return -1 === mE && console.error(`Gift card ${EE.sku} matches no Store bundle, so draws the smallest's tile`), [EE.sku, Math.max(0, mE)]
      })));
    let tE = null;

    function Em() {
      return tE ??= async function() {
        var EE;
        await WE.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: mE
        } = await (0, kE.getBillingClient)().getOfferings(nE.h);
        return {
          packages: new Map((null !== (EE = null === mE || void 0 === mE ? void 0 : mE.packages) && void 0 !== EE ? EE : []).filter(YE.g).map((EE => [EE.productId, EE]))),
          waiverRequired: (0, KE.n)(null === mE || void 0 === mE ? void 0 : mE.hostDetails)
        }
      }().catch((EE => {
        throw tE = null, EE
      })), tE
    }

    function mm(EE, mE, XE) {
      var uE;
      return {
        definition: EE,
        tier: null !== (uE = aE.get(EE.sku)) && void 0 !== uE ? uE : 0,
        bonusPercent: (0, VE.i)(EE.usdPrice, EE.gems),
        package: mE,
        price: XE
      }
    }
    var Xm = XE(4711),
      um = XE(460);
    const Om = {
      day: um.f,
      week: 7 * um.f
    };
    um.g;

    function pm(EE, mE) {
      const XE = Om[EE];
      return (Math.floor(mE / XE) + 1) * XE
    }
    var lm = XE(4838),
      Um = XE(4792),
      Dm = XE(4856),
      qm = XE(33),
      Cm = XE(1580);
    const Im = 6e5;
    let cm = !1;

    function Lm(EE) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: EE
        }
      }
    }

    function Mm() {
      const EE = (0, Dm.d)(),
        [mE, XE] = (0, CE.useState)(null),
        [uE, OE] = (0, CE.useState)([]),
        [pE, lE] = (0, CE.useState)((() => cm)),
        [UE] = (0, CE.useState)((() => new lm.b(kE.getBillingClient, kE.addPurchaseRecordOrTimerListener))),
        DE = (0, CE.useRef)(new Set),
        qE = (0, CE.useRef)(!1);

      function IE(EE) {
        OE((mE => mE.includes(EE) ? mE : [...mE, EE]))
      }(0, CE.useEffect)((() => {
        qE.current = !0;
        const EE = UE.listen(),
          mE = DE.current;
        return () => {
          qE.current = !1, EE();
          for (const EE of mE) clearTimeout(EE);
          mE.clear()
        }
      }), [UE]);
      const cE = void 0 !== (null === mE || void 0 === mE ? void 0 : mE.pendingIntentId);
      return {
        buyHeld: EE || cE,
        notice: mE,
        boughtIntentIds: uE,
        waiverRefused: pE,
        buy: async function(EE, mE) {
          XE(null), qm.n.DI("purchaseStarted", {
            product: EE.productId
          });
          const uE = await async function(EE, mE, XE, uE) {
            try {
              const {
                intentId: OE
              } = await EE.purchasePackage(mE, {
                hostInput: {
                  source: "giftCardPage",
                  ...XE ? KE.m : {}
                },
                language: Cm.c.get().getCurrentLanguageCode(),
                onConfirmingPayment: uE
              });
              return {
                kind: "completed",
                intentId: OE
              }
            } catch (OE) {
              return (0, Um.h)(OE, null)
            }
          }((0, kE.getBillingClient)(), EE, mE, (() => {
            XE(Um.f)
          }));
          switch (qm.n.DI("purchaseEnded", {
              outcome: uE.kind
            }), XE((0, Um.i)(uE, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: Um.d
              }
            })), uE.kind) {
            case "completed":
              IE(uE.intentId);
              break;
            case "loginRequired":
              XE({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: EE
              } = uE, mE = "pending" === uE.kind;
              if (UE.follow(EE, (() => {
                  XE((0, Um.s)(EE, null)), IE(EE)
                }), (() => {
                  mE && XE((0, Um.s)(EE, Lm(EE)))
                })), mE && qE.current) {
                const mE = setTimeout((() => {
                  DE.current.delete(mE), XE((0, Um.s)(EE, Lm(EE)))
                }), Im);
                DE.current.add(mE)
              }
              break
            }
            case "failed": {
              if (uE.errorKey === Xm.f.giftCardWaiverRequired) return cm = !0, lE(!0), XE(null), !0;
              const EE = function(EE) {
                const mE = (0, Xm.d)(EE);
                if (void 0 === mE) return null;
                const {
                  window: XE,
                  openCheckouts: uE
                } = mE;
                return uE ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, fE.e)(pm(XE, Date.now()))
                  }
                }
              }(uE.errorKey);
              null !== EE && XE(EE);
              break
            }
          }
          return !1
        }
      }
    }

    function em(EE) {
      const mE = Math.max(1, EE);
      return {
        "--gift-card-columns": mE,
        "--gift-card-phone-columns": 4 === mE ? 2 : mE
      }
    }

    function Am() {
      const {
        t: EE
      } = (0, OE.F)(), {
        onSale: mE,
        cards: XE,
        waiverRequired: uE
      } = function() {
        var EE, mE;
        const [XE, uE] = (0, CE.useState)(null), [OE, pE] = (0, CE.useState)(!0), [lE, UE] = (0, CE.useState)(0);
        (0, CE.useEffect)((() => {
          let EE, mE = !1;
          return Em().then((EE => {
            mE || (uE(EE), pE(!1))
          }), (XE => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", XE), mE || (pE(!1), EE = setTimeout((() => {
              UE((EE => EE + 1))
            }), dE))
          })), () => {
            mE = !0, clearTimeout(EE)
          }
        }), [lE]);
        const DE = null !== (EE = null === XE || void 0 === XE ? void 0 : XE.packages) && void 0 !== EE ? EE : null,
          qE = null !== DE && DE.size > 0;
        let IE;
        return IE = qE ? nE.d.flatMap((EE => {
          const mE = DE.get(EE.sku);
          return mE ? [mm(EE, mE, (0, rE.g)(mE))] : []
        })) : nE.d.map((EE => mm(EE, null, OE ? null : ZE.format(EE.usdPrice)))), {
          onSale: qE,
          cards: IE,
          waiverRequired: null === (mE = null === XE || void 0 === XE ? void 0 : XE.waiverRequired) || void 0 === mE || mE
        }
      }(), {
        buyHeld: pE,
        notice: lE,
        boughtIntentIds: UE,
        waiverRefused: DE,
        buy: qE
      } = Mm(), IE = uE || DE, [AE, PE] = (0, CE.useState)(null);
      if (UE.length > 0) return (0, TE.jsx)(GE, {
        intentIds: UE
      });
      return (0, TE.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!mE && (0, TE.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: EE("giftCard:comingSoon")
        }), (0, TE.jsx)(ME.e, {
          notice: lE,
          className: "SmallTextBold"
        }), (0, TE.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: em(XE.length),
          children: XE.map((mE => {
            var XE, uE;
            const OE = mE.definition.gems.toLocaleString(),
              lE = mE.package,
              UE = EE("giftCard:buyLabel", {
                amount: OE,
                price: null !== (XE = mE.price) && void 0 !== XE ? XE : "\u2026"
              }),
              DE = null === lE || pE ? void 0 : () => {
                (EE => {
                  IE ? PE(EE) : qE(EE.pkg, !1).then((mE => {
                    mE && PE(EE)
                  }))
                })({
                  pkg: lE,
                  title: UE
                })
              };
            return (0, TE.jsx)(LE.c, {
              bundle: {
                tier: mE.tier,
                amount: mE.definition.gems
              },
              bonusPercent: mE.bonusPercent,
              artUrl: (0, vE.d)(mE.definition.gems),
              className: cE()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== DE
              }),
              onClick: DE,
              children: (0, TE.jsx)(eE.o, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === lE,
                loading: pE,
                ariaLabel: UE,
                onClick: EE => {
                  EE.stopPropagation(), null === DE || void 0 === DE || DE()
                },
                children: null !== (uE = mE.price) && void 0 !== uE ? uE : (0, TE.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, mE.definition.sku)
          }))
        }), null !== AE && (0, TE.jsx)(bE, {
          title: AE.title,
          close: () => {
            PE(null)
          },
          onContinue: () => {
            PE(null), qE(AE.pkg, !0)
          }
        }, AE.pkg.productId)]
      })
    }
    var Pm = XE(4188),
      om = XE(2936);
    const Jm = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function Tm() {
      const {
        t: EE
      } = (0, OE.F)(), [mE, XE] = (0, CE.useState)(!1);
      return (0, TE.jsxs)(TE.Fragment, {
        children: [(0, TE.jsx)(om.e, {
          onClick: () => {
            XE(!0)
          },
          children: EE("giftCard:termsTitle")
        }), mE && (0, TE.jsx)(yE, {
          close: () => {
            XE(!1)
          },
          children: (0, TE.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, TE.jsx)(PE.b, {
              children: EE("giftCard:termsTitle")
            }), (0, TE.jsx)("ul", {
              children: Jm.map((mE => (0, TE.jsx)("li", {
                children: EE(mE)
              }, mE)))
            })]
          })
        })]
      })
    }
    const ym = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      bm = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function Hm() {
      const {
        t: EE
      } = (0, OE.F)();
      return (0, Pm.p)() ? (0, TE.jsxs)(pE.d, {
        children: [(0, TE.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, TE.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, TE.jsx)("h1", {
              className: "FullyFancyText",
              children: EE("giftCard:heading")
            }), (0, TE.jsx)("p", {
              className: "SmallTextBold",
              children: EE("giftCard:subline")
            })]
          }), (0, TE.jsx)(Am, {}), (0, TE.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, TE.jsxs)("section", {
              children: [(0, TE.jsx)(DE.e, {
                title: EE("giftCard:whatTitle")
              }), (0, TE.jsx)("p", {
                className: "GiftCardPageLead",
                children: EE("giftCard:whatLead")
              }), (0, TE.jsx)("ul", {
                children: ym.map((mE => (0, TE.jsx)("li", {
                  children: EE(mE)
                }, mE)))
              })]
            }), (0, TE.jsxs)("section", {
              children: [(0, TE.jsx)(DE.e, {
                title: EE("giftCard:redeemTitle")
              }), (0, TE.jsx)("ol", {
                children: bm.map((mE => (0, TE.jsx)("li", {
                  children: EE(mE)
                }, mE)))
              }), (0, TE.jsx)(UE.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: uE.h,
                children: EE("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, TE.jsxs)("section", {
            children: [(0, TE.jsx)(DE.e, {
              title: EE("giftCard:missingCodeTitle")
            }), (0, TE.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: EE("giftCard:missingCodeText")
            })]
          }), (0, TE.jsxs)(qE.e, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, TE.jsx)("h2", {
              children: EE("giftCard:scamTitle")
            }), (0, TE.jsx)("p", {
              children: EE("giftCard:scamText")
            })]
          }), (0, TE.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, TE.jsx)(Tm, {}), (0, TE.jsx)(UE.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: EE("homePage:termsOfService")
            }), (0, TE.jsx)(UE.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: EE("homePage:privacyPolicy")
            })]
          })]
        }), (0, TE.jsx)(lE.c, {})]
      }) : (0, TE.jsx)(pE.d, {
        children: (0, TE.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, TE.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, TE.jsx)("h1", {
              className: "FullyFancyText",
              children: EE("giftCard:heading")
            }), (0, TE.jsx)("p", {
              className: "SmallTextBold",
              children: EE("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  38924: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      e: () => CE
    });
    const uE = XE.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      OE = XE.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      pE = XE.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      lE = XE.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      UE = XE.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      DE = new Map([
        [2100, uE],
        [5250, pE],
        [11e3, lE],
        [22e3, UE]
      ]);

    function qE(EE) {
      return DE.get(EE)
    }
    const CE = OE
  },
  38656: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      e: () => OE,
      h: () => UE
    });
    var uE = XE(38648);

    function OE(EE) {
      return new Date(EE).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function pE(EE) {
      const mE = new Date(EE);
      return mE.toDateString() === (new Date).toDateString() ? mE.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : OE(EE)
    }

    function lE(EE, mE) {
      switch (mE.reason) {
        case "notYetRedeemable":
          return EE("giftCardRedeem:notYetRedeemable", {
            time: OE(mE.redeemableAt)
          });
        case "verifyHuman":
          return EE("accountRecovery:verifyHuman");
        case "tooFast":
          return EE(uE.i);
        case "rateLimited":
        case "dailyLimit":
          return EE(`giftCardRedeem:${mE.reason}`, {
            time: pE(mE.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return EE(`giftCardRedeem:${mE.reason}`)
      }
    }

    function UE(EE) {
      return "invalid" === EE.reason || "notYetRedeemable" === EE.reason
    }
  },
  38921: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE
    });
    var uE = XE(1412);

    function OE(EE) {
      let {
        title: mE
      } = EE;
      return (0, uE.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, uE.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: mE
        })
      })
    }
  },
  38681: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE
    });
    var uE = XE(5388),
      OE = XE(1530),
      pE = XE(5421),
      lE = XE(1991),
      UE = XE(1412);

    function DE(EE) {
      let {
        text: mE,
        shareLabel: XE
      } = EE;
      const {
        t: DE
      } = (0, OE.F)(), [qE, CE] = (0, pE.k)(), IE = void 0 !== XE && (0, pE.e)();
      return (0, UE.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, UE.jsx)("div", {
          className: "CopyTextRowText",
          children: mE
        }), (0, UE.jsx)(lE.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            IE ? (0, pE.g)(mE, {
              useShareSheet: !0,
              onOutcome: EE => {
                "copied" === EE && CE()
              }
            }) : ((0, uE.e)(mE).catch((EE => {
              console.error("Failed to copy text:", EE)
            })), CE())
          },
          disabled: qE,
          children: qE ? DE("general:copied") : IE ? XE : DE("general:copy")
        })]
      })
    }
  },
  39014: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE
    });
    var uE = XE(86);

    function OE(EE, mE) {
      (0, uE.useLayoutEffect)((() => {
        if (!mE) return;
        const XE = document.documentElement.classList;
        return XE.add(EE), () => {
          XE.remove(EE)
        }
      }), [EE, mE])
    }
  },
  38648: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      g: () => uE,
      i: () => pE,
      m: () => UE,
      n: () => lE
    });
    const uE = "/index/gift-cards/redeem",
      OE = "/index/gift-cards/purchased",
      pE = "giftCardRedeem:tooFast";

    function lE(EE) {
      return "notRequired" !== (null === EE || void 0 === EE ? void 0 : EE.cancellationWaiver)
    }
    const UE = {
      cancellationWaiver: "1"
    }
  },
  38664: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      f: () => UE,
      j: () => lE
    });
    const uE = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      OE = 16,
      pE = 4;

    function lE(EE) {
      const mE = EE.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (mE.length !== OE) return null;
      for (const XE of mE)
        if (!uE.includes(XE)) return null;
      return mE
    }

    function UE(EE) {
      const mE = [];
      for (let XE = 0; XE < EE.length; XE += pE) mE.push(EE.slice(XE, XE + pE));
      return mE.join("-")
    }
  },
  42319: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);