export const id = 284;
export const ids = [284];
export const modules = {
  42711: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => tG
    });
    FV(42713);
    var kV = FV(2152),
      iV = FV(1565),
      lV = FV(7336),
      fV = FV(6141),
      KV = FV(2043),
      yV = FV(39359),
      IV = FV(1649),
      dV = (FV(5045), FV(76)),
      XV = FV(1414),
      MV = FV.n(XV),
      LV = FV(5056),
      jV = FV(5068),
      RV = FV(1979),
      eV = FV(6816),
      gV = FV(1683),
      YV = FV(89),
      wV = FV(1870),
      oV = FV(1444);

    function OV(VV) {
      let {
        close: GV,
        children: FV
      } = VV;
      return (0, YV.createPortal)((0, oV.jsx)(wV.b, {
        close: GV,
        body: FV
      }), document.body)
    }

    function tV(VV) {
      let {
        title: GV,
        close: FV,
        onContinue: kV
      } = VV;
      const {
        t: lV
      } = (0, iV.D)(), [fV, KV] = (0, dV.useState)(!1);
      return (0, oV.jsx)(OV, {
        close: FV,
        children: (0, oV.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, oV.jsx)(gV.d, {
            children: GV
          }), (0, oV.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, oV.jsx)(eV.e, {
              checked: fV,
              onChange: VV => {
                KV(VV.target.checked)
              }
            }), lV("giftCard:consent")]
          }), (0, oV.jsx)(RV.h, {
            className: "GiftCardCheckoutContinue",
            disabled: !fV,
            onClick: kV,
            children: lV("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var qV = FV(39127),
      AV = FV(39138),
      TV = FV(5288),
      cV = FV(2351),
      pV = FV(39486);
    const aV = 40,
      BV = 200,
      mV = "GiftCardPrinting";

    function DV(VV) {
      let {
        card: GV,
        to: FV,
        from: kV,
        message: lV
      } = VV;
      const {
        t: fV
      } = (0, iV.D)();
      return (0, oV.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, oV.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== FV && (0, oV.jsx)("div", {
          children: fV("giftCard:printCardTo", {
            name: FV
          })
        }), (0, oV.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: fV("giftCard:codeGems", {
            gems: GV.gems.toLocaleString()
          })
        }), "" !== lV && (0, oV.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: lV
        }), "" !== kV && (0, oV.jsx)("div", {
          children: fV("giftCard:printCardFrom", {
            name: kV
          })
        }), (0, oV.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, qV.f)(GV.code)
        }), (0, oV.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: fV("giftCard:printCardRedeem")
        })]
      })
    }

    function CV(VV) {
      var GV;
      let {
        cards: FV
      } = VV;
      const {
        t: kV
      } = (0, iV.D)(), [lV, fV] = (0, dV.useState)(FV[0].code), [KV, yV] = (0, dV.useState)(""), [IV, XV] = (0, dV.useState)(""), [MV, LV] = (0, dV.useState)(""), jV = null !== (GV = FV.find((VV => VV.code === lV))) && void 0 !== GV ? GV : FV[0];
      (0, pV.b)(mV, !0);
      const eV = VV => `${kV("giftCard:codeGems",{gems:VV.gems.toLocaleString()})} \xb7 ${(0,qV.f)(VV.code)}`,
        gV = {
          card: jV,
          to: KV,
          from: IV,
          message: MV
        };
      return (0, oV.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, oV.jsx)("h2", {
          children: kV("giftCard:printTitle")
        }), (0, oV.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [FV.length > 1 && (0, oV.jsx)(TV.b, {
            options: FV.map((VV => ({
              value: VV.code,
              label: eV(VV)
            }))),
            value: jV.code,
            onChange: VV => {
              fV(VV.value)
            },
            keyboard: !0,
            ariaLabel: `${kV("giftCard:printPick")}: ${eV(jV)}`
          }), (0, oV.jsx)(cV.c, {
            placeholderText: kV("giftCard:printTo"),
            ariaLabel: kV("giftCard:printTo"),
            maxLength: aV,
            onValueChange: yV
          }), (0, oV.jsx)(cV.c, {
            placeholderText: kV("giftCard:printFrom"),
            ariaLabel: kV("giftCard:printFrom"),
            maxLength: aV,
            onValueChange: XV
          }), (0, oV.jsx)(cV.c, {
            placeholderText: kV("giftCard:printMessage"),
            ariaLabel: kV("giftCard:printMessage"),
            maxLength: BV,
            useTextarea: !0,
            onValueChange: LV
          })]
        }), (0, oV.jsx)(DV, {
          ...gV
        }), (0, YV.createPortal)((0, oV.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, oV.jsx)(DV, {
            ...gV
          })
        }), document.body), (0, oV.jsx)(RV.h, {
          onClick: () => {
            window.print()
          },
          children: kV("giftCard:print")
        })]
      })
    }
    var UV = FV(39119),
      JV = FV(39111),
      EV = FV(1572),
      uV = FV(1475);
    const rV = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      ZV = [3e3, 6e3, 12e3, 24e3];

    function WV(VV, GV) {
      const FV = GV.filter((GV => void 0 !== GV.intentId && VV.includes(GV.intentId))),
        kV = new Set(FV.map((VV => VV.intentId)));
      return {
        bought: FV,
        unlisted: VV.filter((VV => !kV.has(VV)))
      }
    }

    function vV(VV) {
      let {
        card: GV
      } = VV;
      const {
        t: FV
      } = (0, iV.D)(), kV = GV.gems.toLocaleString();
      return (0, oV.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, oV.jsx)("span", {
          className: "SmallTextBold",
          children: FV("giftCard:codeGems", {
            gems: kV
          })
        }), "active" === GV.status ? (0, oV.jsx)(AV.c, {
          text: (0, qV.f)(GV.code)
        }) : (0, oV.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: FV(rV[GV.status])
        }), "active" === GV.status && GV.redeemableAt > Date.now() && (0, oV.jsx)("span", {
          className: "GiftCardCodeWait",
          children: FV("giftCard:redeemableFrom", {
            time: (0, UV.f)(GV.redeemableAt)
          })
        })]
      })
    }

    function SV(VV) {
      let {
        intentIds: GV
      } = VV;
      const {
        t: FV
      } = (0, iV.D)(), [kV, lV] = (0, dV.useState)(null), [fV, KV] = (0, dV.useState)(!1), [yV, IV] = (0, dV.useState)(!0), [XV, MV] = (0, dV.useState)(0), [LV, eV] = (0, dV.useState)(GV);
      LV !== GV && (eV(GV), MV(0)), (0, dV.useEffect)((() => {
        let VV, FV = !1;
        IV(!0);
        const kV = GV => {
          IV(!1);
          const FV = ZV[XV];
          GV || void 0 === FV || (VV = setTimeout((() => {
            MV(XV + 1)
          }), FV))
        };
        return async function() {
          return (await (0, uV.postJsonWithMetricsCookiesAndJsonResponse)(`${EV.clientSideServerUrls.indexUrl}${JV.b}`, {}, {
            retries: 1
          })).cards
        }().then((VV => {
          FV || (lV(VV), KV(!1), kV(0 === WV(GV, VV).unlisted.length))
        }), (VV => {
          console.warn("Gift cards: loading the codes bought failed:", VV), FV || (KV(!0), kV(!1))
        })), () => {
          FV = !0, clearTimeout(VV)
        }
      }), [XV, GV]);
      const {
        bought: gV,
        unlisted: YV
      } = WV(GV, null !== kV && void 0 !== kV ? kV : []), wV = gV.filter((VV => "active" === VV.status)).sort(((VV, GV) => GV.purchasedAt - VV.purchasedAt)), OV = (fV ? GV : null === kV ? [] : YV).at(-1);
      return (0, oV.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, oV.jsx)("h2", {
          children: FV("giftCard:codesTitle")
        }), wV.length > 0 && (0, oV.jsx)("p", {
          className: "GiftCardCodesLead",
          children: FV("giftCard:codesLead")
        }), void 0 !== OV && (0, oV.jsxs)(oV.Fragment, {
          children: [(0, oV.jsx)(jV.b, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, oV.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, oV.jsx)("span", {
              className: "SmallTextBold",
              children: FV("giftCard:orderReference")
            }), (0, oV.jsx)(AV.c, {
              text: OV
            })]
          }), (0, oV.jsx)(RV.d, {
            loading: yV,
            onClick: () => {
              MV(XV + 1)
            },
            children: FV("giftCard:checkAgain")
          })]
        }), gV.length > 0 && (0, oV.jsx)("ul", {
          className: "GiftCardCodeList",
          children: gV.map((VV => (0, oV.jsx)(vV, {
            card: VV
          }, VV.code)))
        }), wV.length > 0 && (0, oV.jsx)(CV, {
          cards: wV
        })]
      })
    }
    var PV = FV(39362),
      HV = FV(2143),
      nV = FV(2770),
      xV = FV(4801),
      sV = FV(4808),
      NV = FV(5038);
    const zV = 15e3,
      bV = new Map(HV.b.map((VV => {
        const GV = nV.m.findIndex((GV => {
          let {
            usdPrice: FV,
            amount: kV
          } = GV;
          return FV === VV.usdPrice && kV === VV.gems
        }));
        return -1 === GV && console.error(`Gift card ${VV.sku} matches no Store bundle, so draws the smallest's tile`), [VV.sku, Math.max(0, GV)]
      })));
    let hV = null;

    function QV() {
      return hV ??= async function() {
        var VV;
        await uV.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: GV
        } = await (0, sV.getBillingClient)().getOfferings(HV.c);
        return {
          packages: new Map((null !== (VV = null === GV || void 0 === GV ? void 0 : GV.packages) && void 0 !== VV ? VV : []).filter(xV.f).map((VV => [VV.productId, VV]))),
          waiverRequired: (0, JV.l)(null === GV || void 0 === GV ? void 0 : GV.hostDetails)
        }
      }().catch((VV => {
        throw hV = null, VV
      })), hV
    }

    function VG(VV, GV, FV) {
      var kV;
      return {
        definition: VV,
        tier: null !== (kV = bV.get(VV.sku)) && void 0 !== kV ? kV : 0,
        bonusPercent: (0, nV.j)(VV.usdPrice, VV.gems),
        package: GV,
        price: FV
      }
    }
    var GG = FV(4776),
      FG = FV(169);
    const kG = {
      day: FG.f,
      week: 7 * FG.f
    };
    FG.g;

    function iG(VV, GV) {
      const FV = kG[VV];
      return (Math.floor(GV / FV) + 1) * FV
    }
    var lG = FV(4907),
      fG = FV(4866),
      KG = FV(4920),
      yG = FV(27),
      IG = FV(1623);
    const dG = 6e5;
    let XG = !1;

    function MG(VV) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: VV
        }
      }
    }

    function LG() {
      const VV = (0, KG.c)(),
        [GV, FV] = (0, dV.useState)(null),
        [kV, iV] = (0, dV.useState)([]),
        [lV, fV] = (0, dV.useState)((() => XG)),
        [KV] = (0, dV.useState)((() => new lG.c(sV.getBillingClient, sV.addPurchaseRecordOrTimerListener))),
        yV = (0, dV.useRef)(new Set),
        IV = (0, dV.useRef)(!1);

      function XV(VV) {
        iV((GV => GV.includes(VV) ? GV : [...GV, VV]))
      }(0, dV.useEffect)((() => {
        IV.current = !0;
        const VV = KV.listen(),
          GV = yV.current;
        return () => {
          IV.current = !1, VV();
          for (const VV of GV) clearTimeout(VV);
          GV.clear()
        }
      }), [KV]);
      const MV = void 0 !== (null === GV || void 0 === GV ? void 0 : GV.pendingIntentId);
      return {
        buyHeld: VV || MV,
        notice: GV,
        boughtIntentIds: kV,
        waiverRefused: lV,
        buy: async function(VV, GV) {
          FV(null), yG.i.wX("purchaseStarted", {
            product: VV.productId
          });
          const kV = await async function(VV, GV, FV, kV) {
            try {
              const {
                intentId: iV
              } = await VV.purchasePackage(GV, {
                hostInput: {
                  source: "giftCardPage",
                  ...FV ? JV.i : {}
                },
                language: IG.f.get().getCurrentLanguageCode(),
                onConfirmingPayment: kV
              });
              return {
                kind: "completed",
                intentId: iV
              }
            } catch (iV) {
              return (0, fG.i)(iV, null)
            }
          }((0, sV.getBillingClient)(), VV, GV, (() => {
            FV(fG.h)
          }));
          switch (yG.i.wX("purchaseEnded", {
              outcome: kV.kind
            }), FV((0, fG.m)(kV, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: fG.d
              }
            })), kV.kind) {
            case "completed":
              XV(kV.intentId);
              break;
            case "loginRequired":
              FV({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: VV
              } = kV, GV = "pending" === kV.kind;
              if (KV.follow(VV, (() => {
                  FV((0, fG.s)(VV, null)), XV(VV)
                }), (() => {
                  GV && FV((0, fG.s)(VV, MG(VV)))
                })), GV && IV.current) {
                const GV = setTimeout((() => {
                  yV.current.delete(GV), FV((0, fG.s)(VV, MG(VV)))
                }), dG);
                yV.current.add(GV)
              }
              break
            }
            case "failed": {
              if (kV.errorKey === GG.d.giftCardWaiverRequired) return XG = !0, fV(!0), FV(null), !0;
              const VV = function(VV) {
                const GV = (0, GG.c)(VV);
                if (void 0 === GV) return null;
                const {
                  window: FV,
                  openCheckouts: kV
                } = GV;
                return kV ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, UV.f)(iG(FV, Date.now()))
                  }
                }
              }(kV.errorKey);
              null !== VV && FV(VV);
              break
            }
          }
          return !1
        }
      }
    }

    function jG(VV) {
      const GV = Math.max(1, VV);
      return {
        "--gift-card-columns": GV,
        "--gift-card-phone-columns": 4 === GV ? 2 : GV
      }
    }

    function RG() {
      const {
        t: VV
      } = (0, iV.D)(), {
        onSale: GV,
        cards: FV,
        waiverRequired: kV
      } = function() {
        var VV, GV;
        const [FV, kV] = (0, dV.useState)(null), [iV, lV] = (0, dV.useState)(!0), [fV, KV] = (0, dV.useState)(0);
        (0, dV.useEffect)((() => {
          let VV, GV = !1;
          return QV().then((VV => {
            GV || (kV(VV), lV(!1))
          }), (FV => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", FV), GV || (lV(!1), VV = setTimeout((() => {
              KV((VV => VV + 1))
            }), zV))
          })), () => {
            GV = !0, clearTimeout(VV)
          }
        }), [fV]);
        const yV = null !== (VV = null === FV || void 0 === FV ? void 0 : FV.packages) && void 0 !== VV ? VV : null,
          IV = null !== yV && yV.size > 0;
        let XV;
        return XV = IV ? HV.b.flatMap((VV => {
          const GV = yV.get(VV.sku);
          return GV ? [VG(VV, GV, (0, NV.g)(GV))] : []
        })) : HV.b.map((VV => VG(VV, null, iV ? null : (0, NV.k)(VV.usdPrice, "USD")))), {
          onSale: IV,
          cards: XV,
          waiverRequired: null === (GV = null === FV || void 0 === FV ? void 0 : FV.waiverRequired) || void 0 === GV || GV
        }
      }(), {
        buyHeld: lV,
        notice: fV,
        boughtIntentIds: KV,
        waiverRefused: yV,
        buy: IV
      } = LG(), XV = kV || yV, [eV, gV] = (0, dV.useState)(null);
      if (KV.length > 0) return (0, oV.jsx)(SV, {
        intentIds: KV
      });
      return (0, oV.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!GV && (0, oV.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: VV("giftCard:comingSoon")
        }), (0, oV.jsx)(jV.b, {
          notice: fV,
          className: "SmallTextBold"
        }), (0, oV.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: jG(FV.length),
          children: FV.map((GV => {
            var FV, kV;
            const iV = GV.definition.gems.toLocaleString(),
              fV = GV.package,
              KV = VV("giftCard:buyLabel", {
                amount: iV,
                price: null !== (FV = GV.price) && void 0 !== FV ? FV : "\u2026"
              }),
              yV = null === fV || lV ? void 0 : () => {
                (VV => {
                  XV ? gV(VV) : IV(VV.pkg, !1).then((GV => {
                    GV && gV(VV)
                  }))
                })({
                  pkg: fV,
                  title: KV
                })
              };
            return (0, oV.jsx)(LV.e, {
              bundle: {
                tier: GV.tier,
                amount: GV.definition.gems
              },
              bonusPercent: GV.bonusPercent,
              artUrl: (0, PV.c)(GV.definition.gems),
              className: MV()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== yV
              }),
              onClick: yV,
              children: (0, oV.jsx)(RV.h, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === fV,
                loading: lV,
                ariaLabel: KV,
                onClick: VV => {
                  VV.stopPropagation(), null === yV || void 0 === yV || yV()
                },
                children: null !== (kV = GV.price) && void 0 !== kV ? kV : (0, oV.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, GV.definition.sku)
          }))
        }), null !== eV && (0, oV.jsx)(tV, {
          title: eV.title,
          close: () => {
            gV(null)
          },
          onContinue: () => {
            gV(null), IV(eV.pkg, !0)
          }
        }, eV.pkg.productId)]
      })
    }
    var eG = FV(4236),
      gG = FV(2991);
    const YG = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function wG() {
      const {
        t: VV
      } = (0, iV.D)(), [GV, FV] = (0, dV.useState)(!1);
      return (0, oV.jsxs)(oV.Fragment, {
        children: [(0, oV.jsx)(gG.c, {
          onClick: () => {
            FV(!0)
          },
          children: VV("giftCard:termsTitle")
        }), GV && (0, oV.jsx)(OV, {
          close: () => {
            FV(!1)
          },
          children: (0, oV.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, oV.jsx)(gV.d, {
              children: VV("giftCard:termsTitle")
            }), (0, oV.jsx)("ul", {
              children: YG.map((GV => (0, oV.jsx)("li", {
                children: VV(GV)
              }, GV)))
            })]
          })
        })]
      })
    }
    const oG = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      OG = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function tG() {
      const {
        t: VV
      } = (0, iV.D)();
      return (0, eG.q)() ? (0, oV.jsxs)(lV.b, {
        children: [(0, oV.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, oV.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, oV.jsx)("h1", {
              className: "FullyFancyText",
              children: VV("giftCard:heading")
            }), (0, oV.jsx)("p", {
              className: "SmallTextBold",
              children: VV("giftCard:subline")
            })]
          }), (0, oV.jsx)(RG, {}), (0, oV.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, oV.jsxs)("section", {
              children: [(0, oV.jsx)(yV.e, {
                title: VV("giftCard:whatTitle")
              }), (0, oV.jsx)("p", {
                className: "GiftCardPageLead",
                children: VV("giftCard:whatLead")
              }), (0, oV.jsx)("ul", {
                children: oG.map((GV => (0, oV.jsx)("li", {
                  children: VV(GV)
                }, GV)))
              })]
            }), (0, oV.jsxs)("section", {
              children: [(0, oV.jsx)(yV.e, {
                title: VV("giftCard:redeemTitle")
              }), (0, oV.jsx)("ol", {
                children: OG.map((GV => (0, oV.jsx)("li", {
                  children: VV(GV)
                }, GV)))
              }), (0, oV.jsx)(KV.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: kV.h,
                children: VV("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, oV.jsxs)("section", {
            children: [(0, oV.jsx)(yV.e, {
              title: VV("giftCard:missingCodeTitle")
            }), (0, oV.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: VV("giftCard:missingCodeText")
            })]
          }), (0, oV.jsxs)(IV.e, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, oV.jsx)("h2", {
              children: VV("giftCard:scamTitle")
            }), (0, oV.jsx)("p", {
              children: VV("giftCard:scamText")
            })]
          }), (0, oV.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, oV.jsx)(wG, {}), (0, oV.jsx)(KV.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: VV("homePage:termsOfService")
            }), (0, oV.jsx)(KV.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: VV("homePage:privacyPolicy")
            })]
          })]
        }), (0, oV.jsx)(fV.e, {})]
      }) : (0, oV.jsx)(lV.b, {
        children: (0, oV.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, oV.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, oV.jsx)("h1", {
              className: "FullyFancyText",
              children: VV("giftCard:heading")
            }), (0, oV.jsx)("p", {
              className: "SmallTextBold",
              children: VV("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  39362: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV,
      f: () => dV
    });
    const kV = FV.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      iV = FV.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      lV = FV.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      fV = FV.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      KV = FV.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      yV = new Map([
        [2100, kV],
        [5250, lV],
        [11e3, fV],
        [22e3, KV]
      ]);

    function IV(VV) {
      return yV.get(VV)
    }
    const dV = iV
  },
  39119: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      f: () => iV,
      j: () => KV
    });
    var kV = FV(39111);

    function iV(VV) {
      return new Date(VV).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function lV(VV) {
      const GV = new Date(VV);
      return GV.toDateString() === (new Date).toDateString() ? GV.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : iV(VV)
    }

    function fV(VV, GV) {
      switch (GV.reason) {
        case "notYetRedeemable":
          return VV("giftCardRedeem:notYetRedeemable", {
            time: iV(GV.redeemableAt)
          });
        case "verifyHuman":
          return VV("accountRecovery:verifyHuman");
        case "tooFast":
          return VV(kV.f);
        case "rateLimited":
        case "dailyLimit":
          return VV(`giftCardRedeem:${GV.reason}`, {
            time: lV(GV.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return VV(`giftCardRedeem:${GV.reason}`)
      }
    }

    function KV(VV) {
      return "invalid" === VV.reason || "notYetRedeemable" === VV.reason
    }
  },
  39359: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = FV(1444);

    function iV(VV) {
      let {
        title: GV
      } = VV;
      return (0, kV.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, kV.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: GV
        })
      })
    }
  },
  39138: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(5448),
      iV = FV(1565),
      lV = FV(5488),
      fV = FV(1979),
      KV = FV(1444);

    function yV(VV) {
      let {
        text: GV,
        shareLabel: FV
      } = VV;
      const {
        t: yV
      } = (0, iV.D)(), [IV, dV] = (0, lV.j)(), XV = void 0 !== FV && (0, lV.f)();
      return (0, KV.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, KV.jsx)("div", {
          className: "CopyTextRowText",
          children: GV
        }), (0, KV.jsx)(fV.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            XV ? (0, lV.g)(GV, {
              useShareSheet: !0,
              onOutcome: VV => {
                "copied" === VV && dV()
              }
            }) : ((0, kV.f)(GV).catch((VV => {
              console.error("Failed to copy text:", VV)
            })), dV())
          },
          disabled: IV,
          children: IV ? yV("general:copied") : XV ? FV : yV("general:copy")
        })]
      })
    }
  },
  39486: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    var kV = FV(76);

    function iV(VV, GV) {
      (0, kV.useLayoutEffect)((() => {
        if (!GV) return;
        const FV = document.documentElement.classList;
        return FV.add(VV), () => {
          FV.remove(VV)
        }
      }), [VV, GV])
    }
  },
  39111: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      c: () => kV,
      f: () => lV,
      i: () => KV,
      l: () => fV
    });
    const kV = "/index/gift-cards/redeem",
      iV = "/index/gift-cards/purchased",
      lV = "giftCardRedeem:tooFast";

    function fV(VV) {
      return "notRequired" !== (null === VV || void 0 === VV ? void 0 : VV.cancellationWaiver)
    }
    const KV = {
      cancellationWaiver: "1"
    }
  },
  39127: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV,
      f: () => KV,
      h: () => fV
    });
    const kV = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      iV = 16,
      lV = 4;

    function fV(VV) {
      const GV = VV.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (GV.length !== iV) return null;
      for (const FV of GV)
        if (!kV.includes(FV)) return null;
      return GV
    }

    function KV(VV) {
      const GV = [];
      for (let FV = 0; FV < VV.length; FV += lV) GV.push(VV.slice(FV, FV + lV));
      return GV.join("-")
    }
  },
  42713: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);