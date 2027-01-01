export const id = 292;
export const ids = [292];
export const modules = {
  43472: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => EF
    });
    zC(43480);
    var IC = zC(2179),
      wC = zC(1598),
      cC = zC(5406),
      gC = zC(6952),
      yC = zC(8052),
      kC = zC(2068),
      GC = zC(40142),
      vC = zC(1644),
      pC = (zC(5907), zC(81)),
      nC = zC(1420),
      MC = zC.n(nC),
      NC = zC(5917),
      iC = zC(5926),
      tC = zC(1992),
      JC = zC(7639),
      fC = zC(1692),
      UC = zC(98),
      SC = zC(1880),
      PC = zC(1985),
      WC = zC(1449);

    function VC(CC) {
      let {
        close: FC,
        children: zC
      } = CC;
      return (0, UC.createPortal)((0, WC.jsx)(SC.b, {
        close: FC,
        body: zC
      }), (0, PC.h)())
    }

    function aC(CC) {
      let {
        title: FC,
        close: zC,
        onContinue: IC
      } = CC;
      const {
        t: cC
      } = (0, wC.D)(), [gC, yC] = (0, pC.useState)(!1);
      return (0, WC.jsx)(VC, {
        close: zC,
        children: (0, WC.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, WC.jsx)(fC.c, {
            children: FC
          }), (0, WC.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, WC.jsx)(JC.c, {
              checked: gC,
              onChange: CC => {
                yC(CC.target.checked)
              }
            }), cC("giftCard:consent")]
          }), (0, WC.jsx)(tC.q, {
            className: "GiftCardCheckoutContinue",
            disabled: !gC,
            onClick: IC,
            children: cC("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var HC = zC(39868),
      RC = zC(40272),
      OC = zC(2368),
      bC = zC(6171),
      xC = zC(2346),
      ZC = zC(40235);
    const EC = 40,
      QC = 200,
      DC = "GiftCardPrinting";

    function uC(CC) {
      let {
        card: FC,
        to: zC,
        from: IC,
        message: cC
      } = CC;
      const {
        t: gC
      } = (0, wC.D)();
      return (0, WC.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, WC.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== zC && (0, WC.jsx)("div", {
          children: gC("giftCard:printCardTo", {
            name: zC
          })
        }), (0, WC.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: gC("giftCard:codeGems", {
            gems: FC.gems.toLocaleString()
          })
        }), "" !== cC && (0, WC.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: cC
        }), "" !== IC && (0, WC.jsx)("div", {
          children: gC("giftCard:printCardFrom", {
            name: IC
          })
        }), (0, WC.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, HC.h)(FC.code)
        }), (0, WC.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: gC("giftCard:printCardRedeem")
        })]
      })
    }

    function qC(CC) {
      var FC;
      let {
        cards: zC
      } = CC;
      const {
        t: IC
      } = (0, wC.D)(), [cC, gC] = (0, pC.useState)(zC[0].code), [yC, kC] = (0, pC.useState)(""), [GC, vC] = (0, pC.useState)(""), [nC, MC] = (0, pC.useState)(""), NC = null !== (FC = zC.find((CC => CC.code === cC))) && void 0 !== FC ? FC : zC[0];
      (0, ZC.b)(DC, !0);
      const iC = CC => `${IC("giftCard:codeGems",{gems:CC.gems.toLocaleString()})} \xb7 ${(0,HC.h)(CC.code)}`,
        JC = {
          card: NC,
          to: yC,
          from: GC,
          message: nC
        };
      return (0, WC.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, WC.jsx)("h2", {
          children: IC("giftCard:printTitle")
        }), (0, WC.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [zC.length > 1 && (0, WC.jsx)(bC.d, {
            options: zC.map((CC => ({
              value: CC.code,
              label: iC(CC)
            }))),
            value: NC.code,
            onChange: CC => {
              gC(CC.value)
            },
            keyboard: !0,
            ariaLabel: `${IC("giftCard:printPick")}: ${iC(NC)}`
          }), (0, WC.jsx)(xC.e, {
            placeholderText: IC("giftCard:printTo"),
            ariaLabel: IC("giftCard:printTo"),
            maxLength: EC,
            onValueChange: kC
          }), (0, WC.jsx)(xC.e, {
            placeholderText: IC("giftCard:printFrom"),
            ariaLabel: IC("giftCard:printFrom"),
            maxLength: EC,
            onValueChange: vC
          }), (0, WC.jsx)(xC.e, {
            placeholderText: IC("giftCard:printMessage"),
            ariaLabel: IC("giftCard:printMessage"),
            maxLength: QC,
            useTextarea: !0,
            onValueChange: MC
          })]
        }), (0, WC.jsx)(uC, {
          ...JC
        }), (0, WC.jsx)(OC.e, {
          className: "GiftCardPrintRoot",
          children: (0, WC.jsx)(uC, {
            ...JC
          })
        }), (0, WC.jsx)(tC.q, {
          onClick: () => {
            window.print()
          },
          children: IC("giftCard:print")
        })]
      })
    }
    var dC = zC(39862),
      hC = zC(39860),
      TC = zC(1558),
      BC = zC(1479);
    async function XC() {
      return (await (0, BC.postJsonWithMetricsCookiesAndJsonResponse)(`${TC.clientSideServerUrls.indexUrl}${hC.b}`, {}, {
        retries: 1
      })).cards
    }
    const mC = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      LC = [3e3, 6e3, 12e3, 24e3];

    function lC(CC, FC) {
      const zC = FC.filter((FC => void 0 !== FC.intentId && CC.includes(FC.intentId))),
        IC = new Set(zC.map((CC => CC.intentId)));
      return {
        bought: zC,
        unlisted: CC.filter((CC => !IC.has(CC)))
      }
    }

    function eC(CC) {
      let {
        card: FC
      } = CC;
      const {
        t: zC
      } = (0, wC.D)(), IC = FC.gems.toLocaleString();
      return (0, WC.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, WC.jsx)("span", {
          className: "SmallTextBold",
          children: zC("giftCard:codeGems", {
            gems: IC
          })
        }), "active" === FC.status ? (0, WC.jsx)(RC.c, {
          text: (0, HC.h)(FC.code)
        }) : (0, WC.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: zC(mC[FC.status])
        }), "active" === FC.status && FC.redeemableAt > Date.now() && (0, WC.jsx)("span", {
          className: "GiftCardCodeWait",
          children: zC("giftCard:redeemableFrom", {
            time: (0, dC.i)(FC.redeemableAt)
          })
        })]
      })
    }

    function sC(CC) {
      let {
        intentIds: FC
      } = CC;
      const {
        t: zC
      } = (0, wC.D)(), [IC, cC] = (0, pC.useState)(null), [gC, yC] = (0, pC.useState)(!1), [kC, GC] = (0, pC.useState)(!0), [vC, nC] = (0, pC.useState)(0), [MC, NC] = (0, pC.useState)(FC);
      MC !== FC && (NC(FC), nC(0)), (0, pC.useEffect)((() => {
        let CC, zC = !1;
        GC(!0);
        const IC = FC => {
          GC(!1);
          const zC = LC[vC];
          FC || void 0 === zC || (CC = setTimeout((() => {
            nC(vC + 1)
          }), zC))
        };
        return XC().then((CC => {
          zC || (cC(CC), yC(!1), IC(0 === lC(FC, CC).unlisted.length))
        }), (CC => {
          console.warn("Gift cards: loading the codes bought failed:", CC), zC || (yC(!0), IC(!1))
        })), () => {
          zC = !0, clearTimeout(CC)
        }
      }), [vC, FC]);
      const {
        bought: JC,
        unlisted: fC
      } = lC(FC, null !== IC && void 0 !== IC ? IC : []), UC = JC.filter((CC => "active" === CC.status)).sort(((CC, FC) => FC.purchasedAt - CC.purchasedAt)), SC = (gC ? FC : null === IC ? [] : fC).at(-1);
      return (0, WC.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, WC.jsx)("h2", {
          children: zC("giftCard:codesTitle")
        }), UC.length > 0 && (0, WC.jsx)("p", {
          className: "GiftCardCodesLead",
          children: zC("giftCard:codesLead")
        }), void 0 !== SC && (0, WC.jsxs)(WC.Fragment, {
          children: [(0, WC.jsx)(iC.b, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, WC.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, WC.jsx)("span", {
              className: "SmallTextBold",
              children: zC("giftCard:orderReference")
            }), (0, WC.jsx)(RC.c, {
              text: SC
            })]
          }), (0, WC.jsx)(tC.h, {
            loading: kC,
            onClick: () => {
              nC(vC + 1)
            },
            children: zC("giftCard:checkAgain")
          })]
        }), JC.length > 0 && (0, WC.jsx)("ul", {
          className: "GiftCardCodeList",
          children: JC.map((CC => (0, WC.jsx)(eC, {
            card: CC
          }, CC.code)))
        }), UC.length > 0 && (0, WC.jsx)(qC, {
          cards: UC
        })]
      })
    }
    var jC = zC(40146),
      KC = zC(2170),
      YC = zC(2891),
      rC = zC(4132),
      AC = zC(5643),
      oC = zC(5639),
      CF = zC(5645),
      FF = zC(5905);
    const zF = 15e3,
      IF = new Map(KC.c.map((CC => {
        const FC = YC.n.findIndex((FC => {
          let {
            usdPrice: zC,
            amount: IC
          } = FC;
          return zC === CC.usdPrice && IC === CC.gems
        }));
        return -1 === FC && console.error(`Gift card ${CC.sku} matches no Store bundle, so draws the smallest's tile`), [CC.sku, Math.max(0, FC)]
      })));
    let wF = null;
    async function cF() {
      var CC;
      await BC.userContextManager.getCurrentUserContext().catch((() => {}));
      const {
        offering: FC
      } = await (0, CF.getBillingClient)().getOfferings(KC.e);
      return {
        packages: new Map((null !== (CC = null === FC || void 0 === FC ? void 0 : FC.packages) && void 0 !== CC ? CC : []).filter(oC.g).map((CC => [CC.productId, CC]))),
        waiverRequired: (0, hC.p)(null === FC || void 0 === FC ? void 0 : FC.hostDetails)
      }
    }

    function gF(CC, FC, zC, IC) {
      var wC;
      return {
        definition: CC,
        tier: null !== (wC = IF.get(CC.sku)) && void 0 !== wC ? wC : 0,
        bonusPercent: (0, rC.b)({
          usdPrice: CC.usdPrice,
          amount: CC.gems
        }, IC),
        package: FC,
        price: zC
      }
    }

    function yF() {
      var CC, FC, zC;
      const IC = null !== (CC = (0, AC.e)().hidden) && void 0 !== CC && CC,
        [wC, cC] = (0, pC.useState)(null),
        [gC, yC] = (0, pC.useState)(!0),
        [kC, GC] = (0, pC.useState)(0);
      (0, pC.useEffect)((() => {
        let CC, FC = !1;
        return (wF ??= cF().catch((CC => {
          throw wF = null, CC
        })), wF).then((CC => {
          FC || (cC(CC), yC(!1))
        }), (zC => {
          console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", zC), FC || (yC(!1), CC = setTimeout((() => {
            GC((CC => CC + 1))
          }), zF))
        })), () => {
          FC = !0, clearTimeout(CC)
        }
      }), [kC]);
      const vC = null !== (FC = null === wC || void 0 === wC ? void 0 : wC.packages) && void 0 !== FC ? FC : null,
        nC = null !== vC && vC.size > 0;
      let MC;
      return MC = nC ? KC.c.flatMap((CC => {
        const FC = vC.get(CC.sku);
        return FC ? [gF(CC, FC, (0, FF.d)(FC), IC)] : []
      })) : KC.c.map((CC => gF(CC, null, gC ? null : (0, FF.f)(CC.usdPrice, "USD"), IC))), {
        onSale: nC,
        cards: MC,
        waiverRequired: null === (zC = null === wC || void 0 === wC ? void 0 : wC.waiverRequired) || void 0 === zC || zC
      }
    }
    var kF = zC(5628),
      GF = zC(169);
    const vF = {
      day: GF.h,
      week: 7 * GF.h
    };
    GF.l;

    function pF(CC, FC) {
      const zC = vF[CC];
      return (Math.floor(FC / zC) + 1) * zC
    }
    var nF = zC(5777),
      MF = zC(5735),
      NF = zC(5797),
      iF = zC(37),
      tF = zC(1623);
    async function JF(CC, FC, zC, IC) {
      try {
        const {
          intentId: wC
        } = await CC.purchasePackage(FC, {
          hostInput: {
            source: "giftCardPage",
            ...zC ? hC.l : {}
          },
          language: tF.e.get().getCurrentLanguageCode(),
          onConfirmingPayment: IC
        });
        return {
          kind: "completed",
          intentId: wC
        }
      } catch (wC) {
        return (0, MF.j)(wC, null)
      }
    }
    const fF = 6e5;
    let UF = !1;

    function SF(CC) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: CC
        }
      }
    }

    function PF(CC) {
      const FC = (0, kF.b)(CC);
      if (void 0 === FC) return null;
      const {
        window: zC,
        openCheckouts: IC
      } = FC;
      return IC ? {
        kind: "error",
        key: "giftCard:capOpenCheckouts"
      } : {
        kind: "error",
        key: "giftCard:capReached",
        values: {
          time: (0, dC.i)(pF(zC, Date.now()))
        }
      }
    }

    function WF() {
      const CC = (0, NF.b)(),
        [FC, zC] = (0, pC.useState)(null),
        [IC, wC] = (0, pC.useState)([]),
        [cC, gC] = (0, pC.useState)((() => UF)),
        [yC] = (0, pC.useState)((() => new nF.c(CF.getBillingClient, CF.addPurchaseRecordOrTimerListener))),
        kC = (0, pC.useRef)(new Set),
        GC = (0, pC.useRef)(!1);

      function vC(CC) {
        wC((FC => FC.includes(CC) ? FC : [...FC, CC]))
      }(0, pC.useEffect)((() => {
        GC.current = !0;
        const CC = yC.listen(),
          FC = kC.current;
        return () => {
          GC.current = !1, CC();
          for (const CC of FC) clearTimeout(CC);
          FC.clear()
        }
      }), [yC]);
      const nC = void 0 !== (null === FC || void 0 === FC ? void 0 : FC.pendingIntentId);
      return {
        buyHeld: CC || nC,
        notice: FC,
        boughtIntentIds: IC,
        waiverRefused: cC,
        buy: async function(CC, FC) {
          zC(null), iF.k.sp("purchaseStarted", {
            product: CC.productId
          });
          const IC = await JF((0, CF.getBillingClient)(), CC, FC, (() => {
            zC(MF.f)
          }));
          switch (iF.k.sp("purchaseEnded", {
              outcome: IC.kind
            }), zC((0, MF.k)(IC, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: MF.b
              }
            })), IC.kind) {
            case "completed":
              vC(IC.intentId);
              break;
            case "loginRequired":
              zC({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: CC
              } = IC, FC = "pending" === IC.kind;
              if (yC.follow(CC, (() => {
                  zC((0, MF.s)(CC, null)), vC(CC)
                }), (() => {
                  FC && zC((0, MF.s)(CC, SF(CC)))
                })), FC && GC.current) {
                const FC = setTimeout((() => {
                  kC.current.delete(FC), zC((0, MF.s)(CC, SF(CC)))
                }), fF);
                kC.current.add(FC)
              }
              break
            }
            case "failed": {
              if (IC.errorKey === kF.c.giftCardWaiverRequired) return UF = !0, gC(!0), zC(null), !0;
              const CC = PF(IC.errorKey);
              null !== CC && zC(CC);
              break
            }
          }
          return !1
        }
      }
    }

    function VF(CC) {
      const FC = Math.max(1, CC);
      return {
        "--gift-card-columns": FC,
        "--gift-card-phone-columns": 4 === FC ? 2 : FC
      }
    }

    function aF() {
      const {
        t: CC
      } = (0, wC.D)(), {
        onSale: FC,
        cards: zC,
        waiverRequired: IC
      } = yF(), {
        buyHeld: cC,
        notice: gC,
        boughtIntentIds: yC,
        waiverRefused: kC,
        buy: GC
      } = WF(), vC = IC || kC, [nC, JC] = (0, pC.useState)(null);
      if (yC.length > 0) return (0, WC.jsx)(sC, {
        intentIds: yC
      });
      const fC = CC => {
        vC ? JC(CC) : GC(CC.pkg, !1).then((FC => {
          FC && JC(CC)
        }))
      };
      return (0, WC.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!FC && (0, WC.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: CC("giftCard:comingSoon")
        }), (0, WC.jsx)(iC.b, {
          notice: gC,
          className: "SmallTextBold"
        }), (0, WC.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: VF(zC.length),
          children: zC.map((FC => {
            var zC, IC;
            const wC = FC.definition.gems.toLocaleString(),
              gC = FC.package,
              yC = CC("giftCard:buyLabel", {
                amount: wC,
                price: null !== (zC = FC.price) && void 0 !== zC ? zC : "\u2026"
              }),
              kC = null === gC || cC ? void 0 : () => {
                fC({
                  pkg: gC,
                  title: yC
                })
              };
            return (0, WC.jsx)(NC.d, {
              bundle: {
                tier: FC.tier,
                amount: FC.definition.gems
              },
              bonusPercent: FC.bonusPercent,
              artUrl: (0, jC.b)(FC.definition.gems),
              className: MC()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== kC
              }),
              onClick: kC,
              children: (0, WC.jsx)(tC.q, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === gC,
                loading: cC,
                ariaLabel: yC,
                onClick: CC => {
                  CC.stopPropagation(), null === kC || void 0 === kC || kC()
                },
                children: null !== (IC = FC.price) && void 0 !== IC ? IC : (0, WC.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, FC.definition.sku)
          }))
        }), null !== nC && (0, WC.jsx)(aC, {
          title: nC.title,
          close: () => {
            JC(null)
          },
          onContinue: () => {
            JC(null), GC(nC.pkg, !0)
          }
        }, nC.pkg.productId)]
      })
    }
    var HF = zC(5027),
      RF = zC(3168);
    const OF = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function bF() {
      const {
        t: CC
      } = (0, wC.D)(), [FC, zC] = (0, pC.useState)(!1);
      return (0, WC.jsxs)(WC.Fragment, {
        children: [(0, WC.jsx)(RF.b, {
          onClick: () => {
            zC(!0)
          },
          children: CC("giftCard:termsTitle")
        }), FC && (0, WC.jsx)(VC, {
          close: () => {
            zC(!1)
          },
          children: (0, WC.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, WC.jsx)(fC.c, {
              children: CC("giftCard:termsTitle")
            }), (0, WC.jsx)("ul", {
              children: OF.map((FC => (0, WC.jsx)("li", {
                children: CC(FC)
              }, FC)))
            })]
          })
        })]
      })
    }
    const xF = ["giftCard:what1", "giftCard:what2"],
      ZF = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function EF() {
      const {
        t: CC
      } = (0, wC.D)();
      return (0, HF.p)() ? (0, WC.jsxs)(yC.f, {
        children: [(0, WC.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, WC.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, WC.jsx)("h1", {
              className: "FullyFancyText",
              children: CC("giftCard:heading")
            }), (0, WC.jsx)("p", {
              className: "SmallTextBold",
              children: CC("giftCard:subline")
            })]
          }), (0, WC.jsx)(aF, {}), (0, WC.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, WC.jsxs)("section", {
              children: [(0, WC.jsx)(GC.e, {
                title: CC("giftCard:whatTitle")
              }), (0, WC.jsx)("p", {
                className: "GiftCardPageLead",
                children: CC("giftCard:whatLead")
              }), (0, WC.jsxs)("ul", {
                children: [xF.map((FC => (0, WC.jsx)("li", {
                  children: CC(FC)
                }, FC))), (0, WC.jsx)(QF, {})]
              })]
            }), (0, WC.jsxs)("section", {
              children: [(0, WC.jsx)(GC.e, {
                title: CC("giftCard:redeemTitle")
              }), (0, WC.jsx)("ol", {
                children: ZF.map((FC => (0, WC.jsx)("li", {
                  children: CC(FC)
                }, FC)))
              }), (0, WC.jsx)(kC.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: IC.i,
                children: CC("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, WC.jsxs)("section", {
            children: [(0, WC.jsx)(GC.e, {
              title: CC("giftCard:missingCodeTitle")
            }), (0, WC.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: CC("giftCard:missingCodeText")
            })]
          }), (0, WC.jsxs)(vC.d, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, WC.jsx)("h2", {
              children: CC("giftCard:scamTitle")
            }), (0, WC.jsx)("p", {
              children: CC("giftCard:scamText")
            })]
          }), (0, WC.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, WC.jsx)(bF, {}), (0, WC.jsx)(kC.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: CC("homePage:termsOfService")
            }), (0, WC.jsx)(kC.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: CC("homePage:privacyPolicy")
            })]
          })]
        }), (0, WC.jsx)(gC.d, {})]
      }) : (0, WC.jsx)(yC.f, {
        children: (0, WC.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, WC.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, WC.jsx)("h1", {
              className: "FullyFancyText",
              children: CC("giftCard:heading")
            }), (0, WC.jsx)("p", {
              className: "SmallTextBold",
              children: CC("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function QF() {
      const {
        t: CC
      } = (0, wC.D)();
      return null === (0, cC.e)() ? null : (0, WC.jsx)("li", {
        children: CC("giftCard:what3")
      })
    }
  },
  40146: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC,
      f: () => vC
    });
    const IC = zC.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      wC = zC.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      cC = zC.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      gC = zC.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      yC = zC.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      kC = new Map([
        [2100, IC],
        [5250, cC],
        [11e3, gC],
        [22e3, yC]
      ]);

    function GC(CC) {
      return kC.get(CC)
    }
    const vC = wC
  },
  39862: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      i: () => wC,
      k: () => yC
    });
    var IC = zC(39860);

    function wC(CC) {
      return new Date(CC).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function cC(CC) {
      const FC = new Date(CC);
      return FC.toDateString() === (new Date).toDateString() ? FC.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : wC(CC)
    }

    function gC(CC, FC) {
      switch (FC.reason) {
        case "notYetRedeemable":
          return CC("giftCardRedeem:notYetRedeemable", {
            time: wC(FC.redeemableAt)
          });
        case "verifyHuman":
          return CC("accountRecovery:verifyHuman");
        case "tooFast":
          return CC(IC.h);
        case "rateLimited":
        case "dailyLimit":
          return CC(`giftCardRedeem:${FC.reason}`, {
            time: cC(FC.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return CC(`giftCardRedeem:${FC.reason}`)
      }
    }

    function yC(CC) {
      return "invalid" === CC.reason || "notYetRedeemable" === CC.reason
    }
  },
  40142: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC
    });
    var IC = zC(1449);

    function wC(CC) {
      let {
        title: FC
      } = CC;
      return (0, IC.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, IC.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: FC
        })
      })
    }
  },
  40272: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC
    });
    var IC = zC(5159),
      wC = zC(1598),
      cC = zC(5155),
      gC = zC(1992),
      yC = zC(1449);

    function kC(CC) {
      let {
        text: FC,
        shareLabel: zC
      } = CC;
      const {
        t: kC
      } = (0, wC.D)(), [GC, vC] = (0, cC.h)(), pC = void 0 !== zC && (0, cC.e)();
      return (0, yC.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, yC.jsx)("div", {
          className: "CopyTextRowText",
          children: FC
        }), (0, yC.jsx)(gC.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            pC ? (0, cC.g)(FC, {
              useShareSheet: !0,
              onOutcome: CC => {
                "copied" === CC && vC()
              }
            }) : (0, IC.k)(FC).then(vC, (CC => {
              console.error("Failed to copy text:", CC)
            }))
          },
          disabled: GC,
          children: GC ? kC("general:copied") : pC ? zC : kC("general:copy")
        })]
      })
    }
  },
  40235: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(81);

    function wC(CC, FC) {
      (0, IC.useLayoutEffect)((() => {
        if (!FC) return;
        const zC = document.documentElement.classList;
        return zC.add(CC), () => {
          zC.remove(CC)
        }
      }), [CC, FC])
    }
  },
  39860: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      f: () => IC,
      h: () => cC,
      l: () => yC,
      p: () => gC
    });
    const IC = "/index/gift-cards/redeem",
      wC = "/index/gift-cards/purchased",
      cC = "giftCardRedeem:tooFast";

    function gC(CC) {
      return "notRequired" !== (null === CC || void 0 === CC ? void 0 : CC.cancellationWaiver)
    }
    const yC = {
      cancellationWaiver: "1"
    }
  },
  39868: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC,
      h: () => yC,
      k: () => gC
    });
    const IC = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      wC = 16,
      cC = 4;

    function gC(CC) {
      const FC = CC.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (FC.length !== wC) return null;
      for (const zC of FC)
        if (!IC.includes(zC)) return null;
      return FC
    }

    function yC(CC) {
      const FC = [];
      for (let zC = 0; zC < CC.length; zC += cC) FC.push(CC.slice(zC, zC + cC));
      return FC.join("-")
    }
  },
  43480: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);