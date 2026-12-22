export const id = 284;
export const ids = [284];
export const modules = {
  42730: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => CL
    });
    eI(42738);
    var AI = eI(2031),
      XI = eI(1438),
      aI = eI(7149),
      KI = eI(5978),
      SI = eI(1921),
      fI = eI(39284),
      GI = eI(1533),
      uI = (eI(4921), eI(73)),
      yI = eI(1309),
      TI = eI.n(yI),
      HI = eI(4926),
      vI = eI(4938),
      cI = eI(1853),
      JI = eI(6636),
      BI = eI(1559),
      hI = eI(97),
      pI = eI(1743),
      zI = eI(1336);

    function dI(II) {
      let {
        close: LI,
        children: eI
      } = II;
      return (0, hI.createPortal)((0, zI.jsx)(pI.d, {
        close: LI,
        body: eI
      }), document.body)
    }

    function CI(II) {
      let {
        title: LI,
        close: eI,
        onContinue: AI
      } = II;
      const {
        t: aI
      } = (0, XI.C)(), [KI, SI] = (0, uI.useState)(!1);
      return (0, zI.jsx)(dI, {
        close: eI,
        children: (0, zI.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, zI.jsx)(BI.c, {
            children: LI
          }), (0, zI.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, zI.jsx)(JI.e, {
              checked: KI,
              onChange: II => {
                SI(II.target.checked)
              }
            }), aI("giftCard:consent")]
          }), (0, zI.jsx)(cI.k, {
            className: "GiftCardCheckoutContinue",
            disabled: !KI,
            onClick: AI,
            children: aI("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var wI = eI(39062),
      mI = eI(39069),
      UI = eI(5136),
      sI = eI(2203),
      WI = eI(39380);
    const FI = 40,
      lI = 200,
      nI = "GiftCardPrinting";

    function DI(II) {
      let {
        card: LI,
        to: eI,
        from: AI,
        message: aI
      } = II;
      const {
        t: KI
      } = (0, XI.C)();
      return (0, zI.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, zI.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== eI && (0, zI.jsx)("div", {
          children: KI("giftCard:printCardTo", {
            name: eI
          })
        }), (0, zI.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: KI("giftCard:codeGems", {
            gems: LI.gems.toLocaleString()
          })
        }), "" !== aI && (0, zI.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: aI
        }), "" !== AI && (0, zI.jsx)("div", {
          children: KI("giftCard:printCardFrom", {
            name: AI
          })
        }), (0, zI.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, wI.d)(LI.code)
        }), (0, zI.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: KI("giftCard:printCardRedeem")
        })]
      })
    }

    function OI(II) {
      var LI;
      let {
        cards: eI
      } = II;
      const {
        t: AI
      } = (0, XI.C)(), [aI, KI] = (0, uI.useState)(eI[0].code), [SI, fI] = (0, uI.useState)(""), [GI, yI] = (0, uI.useState)(""), [TI, HI] = (0, uI.useState)(""), vI = null !== (LI = eI.find((II => II.code === aI))) && void 0 !== LI ? LI : eI[0];
      (0, WI.b)(nI, !0);
      const JI = II => `${AI("giftCard:codeGems",{gems:II.gems.toLocaleString()})} \xb7 ${(0,wI.d)(II.code)}`,
        BI = {
          card: vI,
          to: SI,
          from: GI,
          message: TI
        };
      return (0, zI.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, zI.jsx)("h2", {
          children: AI("giftCard:printTitle")
        }), (0, zI.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [eI.length > 1 && (0, zI.jsx)(UI.c, {
            options: eI.map((II => ({
              value: II.code,
              label: JI(II)
            }))),
            value: vI.code,
            onChange: II => {
              KI(II.value)
            },
            keyboard: !0,
            ariaLabel: `${AI("giftCard:printPick")}: ${JI(vI)}`
          }), (0, zI.jsx)(sI.c, {
            placeholderText: AI("giftCard:printTo"),
            ariaLabel: AI("giftCard:printTo"),
            maxLength: FI,
            onValueChange: fI
          }), (0, zI.jsx)(sI.c, {
            placeholderText: AI("giftCard:printFrom"),
            ariaLabel: AI("giftCard:printFrom"),
            maxLength: FI,
            onValueChange: yI
          }), (0, zI.jsx)(sI.c, {
            placeholderText: AI("giftCard:printMessage"),
            ariaLabel: AI("giftCard:printMessage"),
            maxLength: lI,
            useTextarea: !0,
            onValueChange: HI
          })]
        }), (0, zI.jsx)(DI, {
          ...BI
        }), (0, hI.createPortal)((0, zI.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, zI.jsx)(DI, {
            ...BI
          })
        }), document.body), (0, zI.jsx)(cI.k, {
          onClick: () => {
            window.print()
          },
          children: AI("giftCard:print")
        })]
      })
    }
    var MI = eI(39056),
      NI = eI(39052),
      ZI = eI(1451),
      jI = eI(1374);
    const QI = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      iI = [3e3, 6e3, 12e3, 24e3];

    function VI(II, LI) {
      const eI = LI.filter((LI => void 0 !== LI.intentId && II.includes(LI.intentId))),
        AI = new Set(eI.map((II => II.intentId)));
      return {
        bought: eI,
        unlisted: II.filter((II => !AI.has(II)))
      }
    }

    function EI(II) {
      let {
        card: LI
      } = II;
      const {
        t: eI
      } = (0, XI.C)(), AI = LI.gems.toLocaleString();
      return (0, zI.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, zI.jsx)("span", {
          className: "SmallTextBold",
          children: eI("giftCard:codeGems", {
            gems: AI
          })
        }), "active" === LI.status ? (0, zI.jsx)(mI.c, {
          text: (0, wI.d)(LI.code)
        }) : (0, zI.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: eI(QI[LI.status])
        }), "active" === LI.status && LI.redeemableAt > Date.now() && (0, zI.jsx)("span", {
          className: "GiftCardCodeWait",
          children: eI("giftCard:redeemableFrom", {
            time: (0, MI.h)(LI.redeemableAt)
          })
        })]
      })
    }

    function xI(II) {
      let {
        intentIds: LI
      } = II;
      const {
        t: eI
      } = (0, XI.C)(), [AI, aI] = (0, uI.useState)(null), [KI, SI] = (0, uI.useState)(!1), [fI, GI] = (0, uI.useState)(!0), [yI, TI] = (0, uI.useState)(0), [HI, JI] = (0, uI.useState)(LI);
      HI !== LI && (JI(LI), TI(0)), (0, uI.useEffect)((() => {
        let II, eI = !1;
        GI(!0);
        const AI = LI => {
          GI(!1);
          const eI = iI[yI];
          LI || void 0 === eI || (II = setTimeout((() => {
            TI(yI + 1)
          }), eI))
        };
        return async function() {
          return (await (0, jI.postJsonWithMetricsCookiesAndJsonResponse)(`${ZI.clientSideServerUrls.indexUrl}${NI.b}`, {}, {
            retries: 1
          })).cards
        }().then((II => {
          eI || (aI(II), SI(!1), AI(0 === VI(LI, II).unlisted.length))
        }), (II => {
          console.warn("Gift cards: loading the codes bought failed:", II), eI || (SI(!0), AI(!1))
        })), () => {
          eI = !0, clearTimeout(II)
        }
      }), [yI, LI]);
      const {
        bought: BI,
        unlisted: hI
      } = VI(LI, null !== AI && void 0 !== AI ? AI : []), pI = BI.filter((II => "active" === II.status)).sort(((II, LI) => LI.purchasedAt - II.purchasedAt)), dI = (KI ? LI : null === AI ? [] : hI).at(-1);
      return (0, zI.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, zI.jsx)("h2", {
          children: eI("giftCard:codesTitle")
        }), pI.length > 0 && (0, zI.jsx)("p", {
          className: "GiftCardCodesLead",
          children: eI("giftCard:codesLead")
        }), void 0 !== dI && (0, zI.jsxs)(zI.Fragment, {
          children: [(0, zI.jsx)(vI.d, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, zI.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, zI.jsx)("span", {
              className: "SmallTextBold",
              children: eI("giftCard:orderReference")
            }), (0, zI.jsx)(mI.c, {
              text: dI
            })]
          }), (0, zI.jsx)(cI.f, {
            loading: fI,
            onClick: () => {
              TI(yI + 1)
            },
            children: eI("giftCard:checkAgain")
          })]
        }), BI.length > 0 && (0, zI.jsx)("ul", {
          className: "GiftCardCodeList",
          children: BI.map((II => (0, zI.jsx)(EI, {
            card: II
          }, II.code)))
        }), pI.length > 0 && (0, zI.jsx)(OI, {
          cards: pI
        })]
      })
    }
    var YI = eI(39292),
      rI = eI(2027),
      RI = eI(2674),
      qI = eI(4638),
      tI = eI(4640),
      gI = eI(4917);
    const PI = 15e3,
      bI = new Map(rI.e.map((II => {
        const LI = RI.g.findIndex((LI => {
          let {
            usdPrice: eI,
            amount: AI
          } = LI;
          return eI === II.usdPrice && AI === II.gems
        }));
        return -1 === LI && console.error(`Gift card ${II.sku} matches no Store bundle, so draws the smallest's tile`), [II.sku, Math.max(0, LI)]
      })));
    let kI = null;

    function oI() {
      return kI ??= async function() {
        var II;
        await jI.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: LI
        } = await (0, tI.getBillingClient)().getOfferings(rI.g);
        return {
          packages: new Map((null !== (II = null === LI || void 0 === LI ? void 0 : LI.packages) && void 0 !== II ? II : []).filter(qI.h).map((II => [II.productId, II]))),
          waiverRequired: (0, NI.j)(null === LI || void 0 === LI ? void 0 : LI.hostDetails)
        }
      }().catch((II => {
        throw kI = null, II
      })), kI
    }

    function IL(II, LI, eI) {
      var AI;
      return {
        definition: II,
        tier: null !== (AI = bI.get(II.sku)) && void 0 !== AI ? AI : 0,
        bonusPercent: (0, RI.d)(II.usdPrice, II.gems),
        package: LI,
        price: eI
      }
    }
    var LL = eI(4616),
      eL = eI(441);
    const AL = {
      day: eL.f,
      week: 7 * eL.f
    };
    eL.g;

    function XL(II, LI) {
      const eI = AL[II];
      return (Math.floor(LI / eI) + 1) * eI
    }
    var aL = eI(4753),
      KL = eI(4701),
      SL = eI(4763),
      fL = eI(29),
      GL = eI(1493);
    const uL = 6e5;
    let yL = !1;

    function TL(II) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: II
        }
      }
    }

    function HL() {
      const II = (0, SL.c)(),
        [LI, eI] = (0, uI.useState)(null),
        [AI, XI] = (0, uI.useState)([]),
        [aI, KI] = (0, uI.useState)((() => yL)),
        [SI] = (0, uI.useState)((() => new aL.e(tI.getBillingClient, tI.addPurchaseRecordOrTimerListener))),
        fI = (0, uI.useRef)(new Set),
        GI = (0, uI.useRef)(!1);

      function yI(II) {
        XI((LI => LI.includes(II) ? LI : [...LI, II]))
      }(0, uI.useEffect)((() => {
        GI.current = !0;
        const II = SI.listen(),
          LI = fI.current;
        return () => {
          GI.current = !1, II();
          for (const II of LI) clearTimeout(II);
          LI.clear()
        }
      }), [SI]);
      const TI = void 0 !== (null === LI || void 0 === LI ? void 0 : LI.pendingIntentId);
      return {
        buyHeld: II || TI,
        notice: LI,
        boughtIntentIds: AI,
        waiverRefused: aI,
        buy: async function(II, LI) {
          eI(null), fL.i.zy("purchaseStarted", {
            product: II.productId
          });
          const AI = await async function(II, LI, eI, AI) {
            try {
              const {
                intentId: XI
              } = await II.purchasePackage(LI, {
                hostInput: {
                  source: "giftCardPage",
                  ...eI ? NI.g : {}
                },
                language: GL.i.get().getCurrentLanguageCode(),
                onConfirmingPayment: AI
              });
              return {
                kind: "completed",
                intentId: XI
              }
            } catch (XI) {
              return (0, KL.i)(XI, null)
            }
          }((0, tI.getBillingClient)(), II, LI, (() => {
            eI(KL.e)
          }));
          switch (fL.i.zy("purchaseEnded", {
              outcome: AI.kind
            }), eI((0, KL.m)(AI, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: KL.c
              }
            })), AI.kind) {
            case "completed":
              yI(AI.intentId);
              break;
            case "loginRequired":
              eI({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: II
              } = AI, LI = "pending" === AI.kind;
              if (SI.follow(II, (() => {
                  eI((0, KL.u)(II, null)), yI(II)
                }), (() => {
                  LI && eI((0, KL.u)(II, TL(II)))
                })), LI && GI.current) {
                const LI = setTimeout((() => {
                  fI.current.delete(LI), eI((0, KL.u)(II, TL(II)))
                }), uL);
                fI.current.add(LI)
              }
              break
            }
            case "failed": {
              if (AI.errorKey === LL.f.giftCardWaiverRequired) return yL = !0, KI(!0), eI(null), !0;
              const II = function(II) {
                const LI = (0, LL.c)(II);
                if (void 0 === LI) return null;
                const {
                  window: eI,
                  openCheckouts: AI
                } = LI;
                return AI ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, MI.h)(XL(eI, Date.now()))
                  }
                }
              }(AI.errorKey);
              null !== II && eI(II);
              break
            }
          }
          return !1
        }
      }
    }

    function vL(II) {
      const LI = Math.max(1, II);
      return {
        "--gift-card-columns": LI,
        "--gift-card-phone-columns": 4 === LI ? 2 : LI
      }
    }

    function cL() {
      const {
        t: II
      } = (0, XI.C)(), {
        onSale: LI,
        cards: eI,
        waiverRequired: AI
      } = function() {
        var II, LI;
        const [eI, AI] = (0, uI.useState)(null), [XI, aI] = (0, uI.useState)(!0), [KI, SI] = (0, uI.useState)(0);
        (0, uI.useEffect)((() => {
          let II, LI = !1;
          return oI().then((II => {
            LI || (AI(II), aI(!1))
          }), (eI => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", eI), LI || (aI(!1), II = setTimeout((() => {
              SI((II => II + 1))
            }), PI))
          })), () => {
            LI = !0, clearTimeout(II)
          }
        }), [KI]);
        const fI = null !== (II = null === eI || void 0 === eI ? void 0 : eI.packages) && void 0 !== II ? II : null,
          GI = null !== fI && fI.size > 0;
        let yI;
        return yI = GI ? rI.e.flatMap((II => {
          const LI = fI.get(II.sku);
          return LI ? [IL(II, LI, (0, gI.g)(LI))] : []
        })) : rI.e.map((II => IL(II, null, XI ? null : (0, gI.i)(II.usdPrice, "USD")))), {
          onSale: GI,
          cards: yI,
          waiverRequired: null === (LI = null === eI || void 0 === eI ? void 0 : eI.waiverRequired) || void 0 === LI || LI
        }
      }(), {
        buyHeld: aI,
        notice: KI,
        boughtIntentIds: SI,
        waiverRefused: fI,
        buy: GI
      } = HL(), yI = AI || fI, [JI, BI] = (0, uI.useState)(null);
      if (SI.length > 0) return (0, zI.jsx)(xI, {
        intentIds: SI
      });
      return (0, zI.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!LI && (0, zI.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: II("giftCard:comingSoon")
        }), (0, zI.jsx)(vI.d, {
          notice: KI,
          className: "SmallTextBold"
        }), (0, zI.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: vL(eI.length),
          children: eI.map((LI => {
            var eI, AI;
            const XI = LI.definition.gems.toLocaleString(),
              KI = LI.package,
              SI = II("giftCard:buyLabel", {
                amount: XI,
                price: null !== (eI = LI.price) && void 0 !== eI ? eI : "\u2026"
              }),
              fI = null === KI || aI ? void 0 : () => {
                (II => {
                  yI ? BI(II) : GI(II.pkg, !1).then((LI => {
                    LI && BI(II)
                  }))
                })({
                  pkg: KI,
                  title: SI
                })
              };
            return (0, zI.jsx)(HI.b, {
              bundle: {
                tier: LI.tier,
                amount: LI.definition.gems
              },
              bonusPercent: LI.bonusPercent,
              artUrl: (0, YI.b)(LI.definition.gems),
              className: TI()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== fI
              }),
              onClick: fI,
              children: (0, zI.jsx)(cI.k, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === KI,
                loading: aI,
                ariaLabel: SI,
                onClick: II => {
                  II.stopPropagation(), null === fI || void 0 === fI || fI()
                },
                children: null !== (AI = LI.price) && void 0 !== AI ? AI : (0, zI.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, LI.definition.sku)
          }))
        }), null !== JI && (0, zI.jsx)(CI, {
          title: JI.title,
          close: () => {
            BI(null)
          },
          onContinue: () => {
            BI(null), GI(JI.pkg, !0)
          }
        }, JI.pkg.productId)]
      })
    }
    var JL = eI(4065),
      BL = eI(2896);
    const hL = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function pL() {
      const {
        t: II
      } = (0, XI.C)(), [LI, eI] = (0, uI.useState)(!1);
      return (0, zI.jsxs)(zI.Fragment, {
        children: [(0, zI.jsx)(BL.b, {
          onClick: () => {
            eI(!0)
          },
          children: II("giftCard:termsTitle")
        }), LI && (0, zI.jsx)(dI, {
          close: () => {
            eI(!1)
          },
          children: (0, zI.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, zI.jsx)(BI.c, {
              children: II("giftCard:termsTitle")
            }), (0, zI.jsx)("ul", {
              children: hL.map((LI => (0, zI.jsx)("li", {
                children: II(LI)
              }, LI)))
            })]
          })
        })]
      })
    }
    const zL = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      dL = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function CL() {
      const {
        t: II
      } = (0, XI.C)();
      return (0, JL.m)() ? (0, zI.jsxs)(aI.c, {
        children: [(0, zI.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, zI.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, zI.jsx)("h1", {
              className: "FullyFancyText",
              children: II("giftCard:heading")
            }), (0, zI.jsx)("p", {
              className: "SmallTextBold",
              children: II("giftCard:subline")
            })]
          }), (0, zI.jsx)(cL, {}), (0, zI.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, zI.jsxs)("section", {
              children: [(0, zI.jsx)(fI.d, {
                title: II("giftCard:whatTitle")
              }), (0, zI.jsx)("p", {
                className: "GiftCardPageLead",
                children: II("giftCard:whatLead")
              }), (0, zI.jsx)("ul", {
                children: zL.map((LI => (0, zI.jsx)("li", {
                  children: II(LI)
                }, LI)))
              })]
            }), (0, zI.jsxs)("section", {
              children: [(0, zI.jsx)(fI.d, {
                title: II("giftCard:redeemTitle")
              }), (0, zI.jsx)("ol", {
                children: dL.map((LI => (0, zI.jsx)("li", {
                  children: II(LI)
                }, LI)))
              }), (0, zI.jsx)(SI.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: AI.g,
                children: II("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, zI.jsxs)("section", {
            children: [(0, zI.jsx)(fI.d, {
              title: II("giftCard:missingCodeTitle")
            }), (0, zI.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: II("giftCard:missingCodeText")
            })]
          }), (0, zI.jsxs)(GI.b, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, zI.jsx)("h2", {
              children: II("giftCard:scamTitle")
            }), (0, zI.jsx)("p", {
              children: II("giftCard:scamText")
            })]
          }), (0, zI.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, zI.jsx)(pL, {}), (0, zI.jsx)(SI.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: II("homePage:termsOfService")
            }), (0, zI.jsx)(SI.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: II("homePage:privacyPolicy")
            })]
          })]
        }), (0, zI.jsx)(KI.b, {})]
      }) : (0, zI.jsx)(aI.c, {
        children: (0, zI.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, zI.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, zI.jsx)("h1", {
              className: "FullyFancyText",
              children: II("giftCard:heading")
            }), (0, zI.jsx)("p", {
              className: "SmallTextBold",
              children: II("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  39292: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI,
      e: () => uI
    });
    const AI = eI.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      XI = eI.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      aI = eI.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      KI = eI.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      SI = eI.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      fI = new Map([
        [2100, AI],
        [5250, aI],
        [11e3, KI],
        [22e3, SI]
      ]);

    function GI(II) {
      return fI.get(II)
    }
    const uI = XI
  },
  39056: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      h: () => XI,
      j: () => SI
    });
    var AI = eI(39052);

    function XI(II) {
      return new Date(II).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function aI(II) {
      const LI = new Date(II);
      return LI.toDateString() === (new Date).toDateString() ? LI.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : XI(II)
    }

    function KI(II, LI) {
      switch (LI.reason) {
        case "notYetRedeemable":
          return II("giftCardRedeem:notYetRedeemable", {
            time: XI(LI.redeemableAt)
          });
        case "verifyHuman":
          return II("accountRecovery:verifyHuman");
        case "tooFast":
          return II(AI.e);
        case "rateLimited":
        case "dailyLimit":
          return II(`giftCardRedeem:${LI.reason}`, {
            time: aI(LI.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return II(`giftCardRedeem:${LI.reason}`)
      }
    }

    function SI(II) {
      return "invalid" === II.reason || "notYetRedeemable" === II.reason
    }
  },
  39284: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    var AI = eI(1336);

    function XI(II) {
      let {
        title: LI
      } = II;
      return (0, AI.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, AI.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: LI
        })
      })
    }
  },
  39069: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI
    });
    var AI = eI(5282),
      XI = eI(1438),
      aI = eI(5322),
      KI = eI(1853),
      SI = eI(1336);

    function fI(II) {
      let {
        text: LI,
        shareLabel: eI
      } = II;
      const {
        t: fI
      } = (0, XI.C)(), [GI, uI] = (0, aI.i)(), yI = void 0 !== eI && (0, aI.e)();
      return (0, SI.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, SI.jsx)("div", {
          className: "CopyTextRowText",
          children: LI
        }), (0, SI.jsx)(KI.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            yI ? (0, aI.g)(LI, {
              useShareSheet: !0,
              onOutcome: II => {
                "copied" === II && uI()
              }
            }) : ((0, AI.f)(LI).catch((II => {
              console.error("Failed to copy text:", II)
            })), uI())
          },
          disabled: GI,
          children: GI ? fI("general:copied") : yI ? eI : fI("general:copy")
        })]
      })
    }
  },
  39380: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(73);

    function XI(II, LI) {
      (0, AI.useLayoutEffect)((() => {
        if (!LI) return;
        const eI = document.documentElement.classList;
        return eI.add(II), () => {
          eI.remove(II)
        }
      }), [II, LI])
    }
  },
  39052: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      c: () => AI,
      e: () => aI,
      g: () => SI,
      j: () => KI
    });
    const AI = "/index/gift-cards/redeem",
      XI = "/index/gift-cards/purchased",
      aI = "giftCardRedeem:tooFast";

    function KI(II) {
      return "notRequired" !== (null === II || void 0 === II ? void 0 : II.cancellationWaiver)
    }
    const SI = {
      cancellationWaiver: "1"
    }
  },
  39062: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => SI,
      h: () => KI
    });
    const AI = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      XI = 16,
      aI = 4;

    function KI(II) {
      const LI = II.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (LI.length !== XI) return null;
      for (const eI of LI)
        if (!AI.includes(eI)) return null;
      return LI
    }

    function SI(II) {
      const LI = [];
      for (let eI = 0; eI < II.length; eI += aI) LI.push(II.slice(eI, eI + aI));
      return LI.join("-")
    }
  },
  42738: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);