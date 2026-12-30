export const id = 289;
export const ids = [289];
export const modules = {
  43170: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => bw
    });
    iK(43172);
    var pK = iK(2134),
      aK = iK(1496),
      AK = iK(5309),
      XK = iK(6770),
      VK = iK(7943),
      rK = iK(2029),
      QK = iK(39903),
      WK = iK(1574),
      UK = (iK(5788), iK(59)),
      vK = iK(1340),
      sK = iK.n(vK),
      jK = iK(5798),
      tK = iK(5808),
      RK = iK(1974),
      cK = iK(7487),
      PK = iK(1606),
      uK = iK(78),
      YK = iK(1856),
      qK = iK(1969),
      gK = iK(1368);

    function IK(KK) {
      let {
        close: wK,
        children: iK
      } = KK;
      return (0, uK.createPortal)((0, gK.jsx)(YK.c, {
        close: wK,
        body: iK
      }), (0, qK.f)())
    }

    function LK(KK) {
      let {
        title: wK,
        close: iK,
        onContinue: pK
      } = KK;
      const {
        t: AK
      } = (0, aK.C)(), [XK, VK] = (0, UK.useState)(!1);
      return (0, gK.jsx)(IK, {
        close: iK,
        children: (0, gK.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, gK.jsx)(PK.d, {
            children: wK
          }), (0, gK.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, gK.jsx)(cK.d, {
              checked: XK,
              onChange: KK => {
                VK(KK.target.checked)
              }
            }), AK("giftCard:consent")]
          }), (0, gK.jsx)(RK.k, {
            className: "GiftCardCheckoutContinue",
            disabled: !XK,
            onClick: pK,
            children: AK("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var HK = iK(39653),
      hK = iK(39662),
      NK = iK(2365),
      bK = iK(6021),
      CK = iK(2337),
      DK = iK(40011);
    const JK = 40,
      MK = 200,
      OK = "GiftCardPrinting";

    function dK(KK) {
      let {
        card: wK,
        to: iK,
        from: pK,
        message: AK
      } = KK;
      const {
        t: XK
      } = (0, aK.C)();
      return (0, gK.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, gK.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== iK && (0, gK.jsx)("div", {
          children: XK("giftCard:printCardTo", {
            name: iK
          })
        }), (0, gK.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: XK("giftCard:codeGems", {
            gems: wK.gems.toLocaleString()
          })
        }), "" !== AK && (0, gK.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: AK
        }), "" !== pK && (0, gK.jsx)("div", {
          children: XK("giftCard:printCardFrom", {
            name: pK
          })
        }), (0, gK.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, HK.g)(wK.code)
        }), (0, gK.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: XK("giftCard:printCardRedeem")
        })]
      })
    }

    function fK(KK) {
      var wK;
      let {
        cards: iK
      } = KK;
      const {
        t: pK
      } = (0, aK.C)(), [AK, XK] = (0, UK.useState)(iK[0].code), [VK, rK] = (0, UK.useState)(""), [QK, WK] = (0, UK.useState)(""), [vK, sK] = (0, UK.useState)(""), jK = null !== (wK = iK.find((KK => KK.code === AK))) && void 0 !== wK ? wK : iK[0];
      (0, DK.c)(OK, !0);
      const tK = KK => `${pK("giftCard:codeGems",{gems:KK.gems.toLocaleString()})} \xb7 ${(0,HK.g)(KK.code)}`,
        cK = {
          card: jK,
          to: VK,
          from: QK,
          message: vK
        };
      return (0, gK.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, gK.jsx)("h2", {
          children: pK("giftCard:printTitle")
        }), (0, gK.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [iK.length > 1 && (0, gK.jsx)(bK.d, {
            options: iK.map((KK => ({
              value: KK.code,
              label: tK(KK)
            }))),
            value: jK.code,
            onChange: KK => {
              XK(KK.value)
            },
            keyboard: !0,
            ariaLabel: `${pK("giftCard:printPick")}: ${tK(jK)}`
          }), (0, gK.jsx)(CK.d, {
            placeholderText: pK("giftCard:printTo"),
            ariaLabel: pK("giftCard:printTo"),
            maxLength: JK,
            onValueChange: rK
          }), (0, gK.jsx)(CK.d, {
            placeholderText: pK("giftCard:printFrom"),
            ariaLabel: pK("giftCard:printFrom"),
            maxLength: JK,
            onValueChange: WK
          }), (0, gK.jsx)(CK.d, {
            placeholderText: pK("giftCard:printMessage"),
            ariaLabel: pK("giftCard:printMessage"),
            maxLength: MK,
            useTextarea: !0,
            onValueChange: sK
          })]
        }), (0, gK.jsx)(dK, {
          ...cK
        }), (0, gK.jsx)(NK.c, {
          className: "GiftCardPrintRoot",
          children: (0, gK.jsx)(dK, {
            ...cK
          })
        }), (0, gK.jsx)(RK.k, {
          onClick: () => {
            window.print()
          },
          children: pK("giftCard:print")
        })]
      })
    }
    var eK = iK(39644),
      oK = iK(39638),
      FK = iK(1505),
      ZK = iK(1403);
    const xK = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      yK = [3e3, 6e3, 12e3, 24e3];

    function zK(KK, wK) {
      const iK = wK.filter((wK => void 0 !== wK.intentId && KK.includes(wK.intentId))),
        pK = new Set(iK.map((KK => KK.intentId)));
      return {
        bought: iK,
        unlisted: KK.filter((KK => !pK.has(KK)))
      }
    }

    function SK(KK) {
      let {
        card: wK
      } = KK;
      const {
        t: iK
      } = (0, aK.C)(), pK = wK.gems.toLocaleString();
      return (0, gK.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, gK.jsx)("span", {
          className: "SmallTextBold",
          children: iK("giftCard:codeGems", {
            gems: pK
          })
        }), "active" === wK.status ? (0, gK.jsx)(hK.d, {
          text: (0, HK.g)(wK.code)
        }) : (0, gK.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: iK(xK[wK.status])
        }), "active" === wK.status && wK.redeemableAt > Date.now() && (0, gK.jsx)("span", {
          className: "GiftCardCodeWait",
          children: iK("giftCard:redeemableFrom", {
            time: (0, eK.d)(wK.redeemableAt)
          })
        })]
      })
    }

    function mK(KK) {
      let {
        intentIds: wK
      } = KK;
      const {
        t: iK
      } = (0, aK.C)(), [pK, AK] = (0, UK.useState)(null), [XK, VK] = (0, UK.useState)(!1), [rK, QK] = (0, UK.useState)(!0), [WK, vK] = (0, UK.useState)(0), [sK, jK] = (0, UK.useState)(wK);
      sK !== wK && (jK(wK), vK(0)), (0, UK.useEffect)((() => {
        let KK, iK = !1;
        QK(!0);
        const pK = wK => {
          QK(!1);
          const iK = yK[WK];
          wK || void 0 === iK || (KK = setTimeout((() => {
            vK(WK + 1)
          }), iK))
        };
        return async function() {
          return (await (0, ZK.postJsonWithMetricsCookiesAndJsonResponse)(`${FK.clientSideServerUrls.indexUrl}${oK.b}`, {}, {
            retries: 1
          })).cards
        }().then((KK => {
          iK || (AK(KK), VK(!1), pK(0 === zK(wK, KK).unlisted.length))
        }), (KK => {
          console.warn("Gift cards: loading the codes bought failed:", KK), iK || (VK(!0), pK(!1))
        })), () => {
          iK = !0, clearTimeout(KK)
        }
      }), [WK, wK]);
      const {
        bought: cK,
        unlisted: PK
      } = zK(wK, null !== pK && void 0 !== pK ? pK : []), uK = cK.filter((KK => "active" === KK.status)).sort(((KK, wK) => wK.purchasedAt - KK.purchasedAt)), YK = (XK ? wK : null === pK ? [] : PK).at(-1);
      return (0, gK.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, gK.jsx)("h2", {
          children: iK("giftCard:codesTitle")
        }), uK.length > 0 && (0, gK.jsx)("p", {
          className: "GiftCardCodesLead",
          children: iK("giftCard:codesLead")
        }), void 0 !== YK && (0, gK.jsxs)(gK.Fragment, {
          children: [(0, gK.jsx)(tK.e, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, gK.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, gK.jsx)("span", {
              className: "SmallTextBold",
              children: iK("giftCard:orderReference")
            }), (0, gK.jsx)(hK.d, {
              text: YK
            })]
          }), (0, gK.jsx)(RK.f, {
            loading: rK,
            onClick: () => {
              vK(WK + 1)
            },
            children: iK("giftCard:checkAgain")
          })]
        }), cK.length > 0 && (0, gK.jsx)("ul", {
          className: "GiftCardCodeList",
          children: cK.map((KK => (0, gK.jsx)(SK, {
            card: KK
          }, KK.code)))
        }), uK.length > 0 && (0, gK.jsx)(fK, {
          cards: uK
        })]
      })
    }
    var TK = iK(39909),
      GK = iK(2125),
      EK = iK(2872),
      kK = iK(4038),
      lK = iK(5559),
      nK = iK(5551),
      BK = iK(5561),
      Kw = iK(5783);
    const ww = 15e3,
      iw = new Map(GK.b.map((KK => {
        const wK = EK.m.findIndex((wK => {
          let {
            usdPrice: iK,
            amount: pK
          } = wK;
          return iK === KK.usdPrice && pK === KK.gems
        }));
        return -1 === wK && console.error(`Gift card ${KK.sku} matches no Store bundle, so draws the smallest's tile`), [KK.sku, Math.max(0, wK)]
      })));
    let pw = null;

    function aw() {
      return pw ??= async function() {
        var KK;
        await ZK.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: wK
        } = await (0, BK.getBillingClient)().getOfferings(GK.c);
        return {
          packages: new Map((null !== (KK = null === wK || void 0 === wK ? void 0 : wK.packages) && void 0 !== KK ? KK : []).filter(nK.g).map((KK => [KK.productId, KK]))),
          waiverRequired: (0, oK.j)(null === wK || void 0 === wK ? void 0 : wK.hostDetails)
        }
      }().catch((KK => {
        throw pw = null, KK
      })), pw
    }

    function Aw(KK, wK, iK, pK) {
      var aK;
      return {
        definition: KK,
        tier: null !== (aK = iw.get(KK.sku)) && void 0 !== aK ? aK : 0,
        bonusPercent: (0, kK.b)({
          usdPrice: KK.usdPrice,
          amount: KK.gems
        }, pK),
        package: wK,
        price: iK
      }
    }
    var Xw = iK(5533),
      Vw = iK(146);
    const rw = {
      day: Vw.d,
      week: 7 * Vw.d
    };
    Vw.h;

    function Qw(KK, wK) {
      const iK = rw[KK];
      return (Math.floor(wK / iK) + 1) * iK
    }
    var Ww = iK(5669),
      Uw = iK(5625),
      vw = iK(5682),
      sw = iK(29),
      jw = iK(1538);
    const tw = 6e5;
    let Rw = !1;

    function Pw(KK) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: KK
        }
      }
    }

    function uw() {
      const KK = (0, vw.c)(),
        [wK, iK] = (0, UK.useState)(null),
        [pK, aK] = (0, UK.useState)([]),
        [AK, XK] = (0, UK.useState)((() => Rw)),
        [VK] = (0, UK.useState)((() => new Ww.d(BK.getBillingClient, BK.addPurchaseRecordOrTimerListener))),
        rK = (0, UK.useRef)(new Set),
        QK = (0, UK.useRef)(!1);

      function WK(KK) {
        aK((wK => wK.includes(KK) ? wK : [...wK, KK]))
      }(0, UK.useEffect)((() => {
        QK.current = !0;
        const KK = VK.listen(),
          wK = rK.current;
        return () => {
          QK.current = !1, KK();
          for (const KK of wK) clearTimeout(KK);
          wK.clear()
        }
      }), [VK]);
      const vK = void 0 !== (null === wK || void 0 === wK ? void 0 : wK.pendingIntentId);
      return {
        buyHeld: KK || vK,
        notice: wK,
        boughtIntentIds: pK,
        waiverRefused: AK,
        buy: async function(KK, wK) {
          iK(null), sw.m.OU("purchaseStarted", {
            product: KK.productId
          });
          const pK = await async function(KK, wK, iK, pK) {
            try {
              const {
                intentId: aK
              } = await KK.purchasePackage(wK, {
                hostInput: {
                  source: "giftCardPage",
                  ...iK ? oK.i : {}
                },
                language: jw.g.get().getCurrentLanguageCode(),
                onConfirmingPayment: pK
              });
              return {
                kind: "completed",
                intentId: aK
              }
            } catch (aK) {
              return (0, Uw.l)(aK, null)
            }
          }((0, BK.getBillingClient)(), KK, wK, (() => {
            iK(Uw.h)
          }));
          switch (sw.m.OU("purchaseEnded", {
              outcome: pK.kind
            }), iK((0, Uw.p)(pK, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: Uw.e
              }
            })), pK.kind) {
            case "completed":
              WK(pK.intentId);
              break;
            case "loginRequired":
              iK({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: KK
              } = pK, wK = "pending" === pK.kind;
              if (VK.follow(KK, (() => {
                  iK((0, Uw.u)(KK, null)), WK(KK)
                }), (() => {
                  wK && iK((0, Uw.u)(KK, Pw(KK)))
                })), wK && QK.current) {
                const wK = setTimeout((() => {
                  rK.current.delete(wK), iK((0, Uw.u)(KK, Pw(KK)))
                }), tw);
                rK.current.add(wK)
              }
              break
            }
            case "failed": {
              if (pK.errorKey === Xw.d.giftCardWaiverRequired) return Rw = !0, XK(!0), iK(null), !0;
              const KK = function(KK) {
                const wK = (0, Xw.b)(KK);
                if (void 0 === wK) return null;
                const {
                  window: iK,
                  openCheckouts: pK
                } = wK;
                return pK ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, eK.d)(Qw(iK, Date.now()))
                  }
                }
              }(pK.errorKey);
              null !== KK && iK(KK);
              break
            }
          }
          return !1
        }
      }
    }

    function Yw(KK) {
      const wK = Math.max(1, KK);
      return {
        "--gift-card-columns": wK,
        "--gift-card-phone-columns": 4 === wK ? 2 : wK
      }
    }

    function qw() {
      const {
        t: KK
      } = (0, aK.C)(), {
        onSale: wK,
        cards: iK,
        waiverRequired: pK
      } = function() {
        var KK, wK, iK;
        const pK = null !== (KK = (0, lK.f)().hidden) && void 0 !== KK && KK,
          [aK, AK] = (0, UK.useState)(null),
          [XK, VK] = (0, UK.useState)(!0),
          [rK, QK] = (0, UK.useState)(0);
        (0, UK.useEffect)((() => {
          let KK, wK = !1;
          return aw().then((KK => {
            wK || (AK(KK), VK(!1))
          }), (iK => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", iK), wK || (VK(!1), KK = setTimeout((() => {
              QK((KK => KK + 1))
            }), ww))
          })), () => {
            wK = !0, clearTimeout(KK)
          }
        }), [rK]);
        const WK = null !== (wK = null === aK || void 0 === aK ? void 0 : aK.packages) && void 0 !== wK ? wK : null,
          vK = null !== WK && WK.size > 0;
        let sK;
        return sK = vK ? GK.b.flatMap((KK => {
          const wK = WK.get(KK.sku);
          return wK ? [Aw(KK, wK, (0, Kw.g)(wK), pK)] : []
        })) : GK.b.map((KK => Aw(KK, null, XK ? null : (0, Kw.h)(KK.usdPrice, "USD"), pK))), {
          onSale: vK,
          cards: sK,
          waiverRequired: null === (iK = null === aK || void 0 === aK ? void 0 : aK.waiverRequired) || void 0 === iK || iK
        }
      }(), {
        buyHeld: AK,
        notice: XK,
        boughtIntentIds: VK,
        waiverRefused: rK,
        buy: QK
      } = uw(), WK = pK || rK, [vK, cK] = (0, UK.useState)(null);
      if (VK.length > 0) return (0, gK.jsx)(mK, {
        intentIds: VK
      });
      return (0, gK.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!wK && (0, gK.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: KK("giftCard:comingSoon")
        }), (0, gK.jsx)(tK.e, {
          notice: XK,
          className: "SmallTextBold"
        }), (0, gK.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: Yw(iK.length),
          children: iK.map((wK => {
            var iK, pK;
            const aK = wK.definition.gems.toLocaleString(),
              XK = wK.package,
              VK = KK("giftCard:buyLabel", {
                amount: aK,
                price: null !== (iK = wK.price) && void 0 !== iK ? iK : "\u2026"
              }),
              rK = null === XK || AK ? void 0 : () => {
                (KK => {
                  WK ? cK(KK) : QK(KK.pkg, !1).then((wK => {
                    wK && cK(KK)
                  }))
                })({
                  pkg: XK,
                  title: VK
                })
              };
            return (0, gK.jsx)(jK.c, {
              bundle: {
                tier: wK.tier,
                amount: wK.definition.gems
              },
              bonusPercent: wK.bonusPercent,
              artUrl: (0, TK.c)(wK.definition.gems),
              className: sK()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== rK
              }),
              onClick: rK,
              children: (0, gK.jsx)(RK.k, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === XK,
                loading: AK,
                ariaLabel: VK,
                onClick: KK => {
                  KK.stopPropagation(), null === rK || void 0 === rK || rK()
                },
                children: null !== (pK = wK.price) && void 0 !== pK ? pK : (0, gK.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, wK.definition.sku)
          }))
        }), null !== vK && (0, gK.jsx)(LK, {
          title: vK.title,
          close: () => {
            cK(null)
          },
          onContinue: () => {
            cK(null), QK(vK.pkg, !0)
          }
        }, vK.pkg.productId)]
      })
    }
    var gw = iK(4927),
      Iw = iK(3135);
    const Lw = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function Hw() {
      const {
        t: KK
      } = (0, aK.C)(), [wK, iK] = (0, UK.useState)(!1);
      return (0, gK.jsxs)(gK.Fragment, {
        children: [(0, gK.jsx)(Iw.c, {
          onClick: () => {
            iK(!0)
          },
          children: KK("giftCard:termsTitle")
        }), wK && (0, gK.jsx)(IK, {
          close: () => {
            iK(!1)
          },
          children: (0, gK.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, gK.jsx)(PK.d, {
              children: KK("giftCard:termsTitle")
            }), (0, gK.jsx)("ul", {
              children: Lw.map((wK => (0, gK.jsx)("li", {
                children: KK(wK)
              }, wK)))
            })]
          })
        })]
      })
    }
    const hw = ["giftCard:what1", "giftCard:what2"],
      Nw = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function bw() {
      const {
        t: KK
      } = (0, aK.C)();
      return (0, gw.q)() ? (0, gK.jsxs)(VK.g, {
        children: [(0, gK.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, gK.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, gK.jsx)("h1", {
              className: "FullyFancyText",
              children: KK("giftCard:heading")
            }), (0, gK.jsx)("p", {
              className: "SmallTextBold",
              children: KK("giftCard:subline")
            })]
          }), (0, gK.jsx)(qw, {}), (0, gK.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, gK.jsxs)("section", {
              children: [(0, gK.jsx)(QK.d, {
                title: KK("giftCard:whatTitle")
              }), (0, gK.jsx)("p", {
                className: "GiftCardPageLead",
                children: KK("giftCard:whatLead")
              }), (0, gK.jsxs)("ul", {
                children: [hw.map((wK => (0, gK.jsx)("li", {
                  children: KK(wK)
                }, wK))), (0, gK.jsx)(Cw, {})]
              })]
            }), (0, gK.jsxs)("section", {
              children: [(0, gK.jsx)(QK.d, {
                title: KK("giftCard:redeemTitle")
              }), (0, gK.jsx)("ol", {
                children: Nw.map((wK => (0, gK.jsx)("li", {
                  children: KK(wK)
                }, wK)))
              }), (0, gK.jsx)(rK.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: pK.f,
                children: KK("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, gK.jsxs)("section", {
            children: [(0, gK.jsx)(QK.d, {
              title: KK("giftCard:missingCodeTitle")
            }), (0, gK.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: KK("giftCard:missingCodeText")
            })]
          }), (0, gK.jsxs)(WK.d, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, gK.jsx)("h2", {
              children: KK("giftCard:scamTitle")
            }), (0, gK.jsx)("p", {
              children: KK("giftCard:scamText")
            })]
          }), (0, gK.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, gK.jsx)(Hw, {}), (0, gK.jsx)(rK.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: KK("homePage:termsOfService")
            }), (0, gK.jsx)(rK.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: KK("homePage:privacyPolicy")
            })]
          })]
        }), (0, gK.jsx)(XK.e, {})]
      }) : (0, gK.jsx)(VK.g, {
        children: (0, gK.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, gK.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, gK.jsx)("h1", {
              className: "FullyFancyText",
              children: KK("giftCard:heading")
            }), (0, gK.jsx)("p", {
              className: "SmallTextBold",
              children: KK("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function Cw() {
      const {
        t: KK
      } = (0, aK.C)();
      return null === (0, AK.d)() ? null : (0, gK.jsx)("li", {
        children: KK("giftCard:what3")
      })
    }
  },
  39909: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK,
      g: () => WK
    });
    const pK = iK.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      aK = iK.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      AK = iK.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      XK = iK.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      VK = iK.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      rK = new Map([
        [2100, pK],
        [5250, AK],
        [11e3, XK],
        [22e3, VK]
      ]);

    function QK(KK) {
      return rK.get(KK)
    }
    const WK = aK
  },
  39644: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      d: () => aK,
      e: () => VK
    });
    var pK = iK(39638);

    function aK(KK) {
      return new Date(KK).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function AK(KK) {
      const wK = new Date(KK);
      return wK.toDateString() === (new Date).toDateString() ? wK.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : aK(KK)
    }

    function XK(KK, wK) {
      switch (wK.reason) {
        case "notYetRedeemable":
          return KK("giftCardRedeem:notYetRedeemable", {
            time: aK(wK.redeemableAt)
          });
        case "verifyHuman":
          return KK("accountRecovery:verifyHuman");
        case "tooFast":
          return KK(pK.h);
        case "rateLimited":
        case "dailyLimit":
          return KK(`giftCardRedeem:${wK.reason}`, {
            time: AK(wK.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return KK(`giftCardRedeem:${wK.reason}`)
      }
    }

    function VK(KK) {
      return "invalid" === KK.reason || "notYetRedeemable" === KK.reason
    }
  },
  39903: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    var pK = iK(1368);

    function aK(KK) {
      let {
        title: wK
      } = KK;
      return (0, pK.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, pK.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: wK
        })
      })
    }
  },
  39662: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK
    });
    var pK = iK(6135),
      aK = iK(1496),
      AK = iK(6171),
      XK = iK(1974),
      VK = iK(1368);

    function rK(KK) {
      let {
        text: wK,
        shareLabel: iK
      } = KK;
      const {
        t: rK
      } = (0, aK.C)(), [QK, WK] = (0, AK.n)(), UK = void 0 !== iK && (0, AK.f)();
      return (0, VK.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, VK.jsx)("div", {
          className: "CopyTextRowText",
          children: wK
        }), (0, VK.jsx)(XK.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            UK ? (0, AK.j)(wK, {
              useShareSheet: !0,
              onOutcome: KK => {
                "copied" === KK && WK()
              }
            }) : (0, pK.h)(wK).then(WK, (KK => {
              console.error("Failed to copy text:", KK)
            }))
          },
          disabled: QK,
          children: QK ? rK("general:copied") : UK ? iK : rK("general:copy")
        })]
      })
    }
  },
  40011: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(59);

    function aK(KK, wK) {
      (0, pK.useLayoutEffect)((() => {
        if (!wK) return;
        const iK = document.documentElement.classList;
        return iK.add(KK), () => {
          iK.remove(KK)
        }
      }), [KK, wK])
    }
  },
  39638: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      e: () => pK,
      h: () => AK,
      i: () => VK,
      j: () => XK
    });
    const pK = "/index/gift-cards/redeem",
      aK = "/index/gift-cards/purchased",
      AK = "giftCardRedeem:tooFast";

    function XK(KK) {
      return "notRequired" !== (null === KK || void 0 === KK ? void 0 : KK.cancellationWaiver)
    }
    const VK = {
      cancellationWaiver: "1"
    }
  },
  39653: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK,
      g: () => VK,
      i: () => XK
    });
    const pK = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      aK = 16,
      AK = 4;

    function XK(KK) {
      const wK = KK.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (wK.length !== aK) return null;
      for (const iK of wK)
        if (!pK.includes(iK)) return null;
      return wK
    }

    function VK(KK) {
      const wK = [];
      for (let iK = 0; iK < KK.length; iK += AK) wK.push(KK.slice(iK, iK + AK));
      return wK.join("-")
    }
  },
  43172: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);