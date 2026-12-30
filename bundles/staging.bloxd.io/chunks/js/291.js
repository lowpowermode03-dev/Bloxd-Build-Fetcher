export const id = 291;
export const ids = [291];
export const modules = {
  43483: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => tE
    });
    aD(43491);
    var cD = aD(2189),
      mD = aD(1522),
      kD = aD(5288),
      TD = aD(6817),
      vD = aD(7922),
      nD = aD(2079),
      sD = aD(40174),
      ID = aD(1583),
      uD = (aD(5824), aD(70)),
      yD = aD(1399),
      SD = aD.n(yD),
      CD = aD(5838),
      FD = aD(5847),
      jD = aD(2012),
      VD = aD(7544),
      eD = aD(1642),
      bD = aD(85),
      WD = aD(1877),
      wD = aD(2007),
      MD = aD(1435);

    function AD(DD) {
      let {
        close: ED,
        children: aD
      } = DD;
      return (0, bD.createPortal)((0, MD.jsx)(WD.b, {
        close: ED,
        body: aD
      }), (0, wD.d)())
    }

    function PD(DD) {
      let {
        title: ED,
        close: aD,
        onContinue: cD
      } = DD;
      const {
        t: kD
      } = (0, mD.H)(), [TD, vD] = (0, uD.useState)(!1);
      return (0, MD.jsx)(AD, {
        close: aD,
        children: (0, MD.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, MD.jsx)(eD.e, {
            children: ED
          }), (0, MD.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, MD.jsx)(VD.d, {
              checked: TD,
              onChange: DD => {
                vD(DD.target.checked)
              }
            }), kD("giftCard:consent")]
          }), (0, MD.jsx)(jD.m, {
            className: "GiftCardCheckoutContinue",
            disabled: !TD,
            onClick: cD,
            children: kD("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var ND = aD(39917),
      GD = aD(40310),
      tD = aD(2375),
      KD = aD(6082),
      HD = aD(2361),
      QD = aD(40280);
    const rD = 40,
      qD = 200,
      BD = "GiftCardPrinting";

    function JD(DD) {
      let {
        card: ED,
        to: aD,
        from: cD,
        message: kD
      } = DD;
      const {
        t: TD
      } = (0, mD.H)();
      return (0, MD.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, MD.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== aD && (0, MD.jsx)("div", {
          children: TD("giftCard:printCardTo", {
            name: aD
          })
        }), (0, MD.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: TD("giftCard:codeGems", {
            gems: ED.gems.toLocaleString()
          })
        }), "" !== kD && (0, MD.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: kD
        }), "" !== cD && (0, MD.jsx)("div", {
          children: TD("giftCard:printCardFrom", {
            name: cD
          })
        }), (0, MD.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, ND.e)(ED.code)
        }), (0, MD.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: TD("giftCard:printCardRedeem")
        })]
      })
    }

    function RD(DD) {
      var ED;
      let {
        cards: aD
      } = DD;
      const {
        t: cD
      } = (0, mD.H)(), [kD, TD] = (0, uD.useState)(aD[0].code), [vD, nD] = (0, uD.useState)(""), [sD, ID] = (0, uD.useState)(""), [yD, SD] = (0, uD.useState)(""), CD = null !== (ED = aD.find((DD => DD.code === kD))) && void 0 !== ED ? ED : aD[0];
      (0, QD.d)(BD, !0);
      const FD = DD => `${cD("giftCard:codeGems",{gems:DD.gems.toLocaleString()})} \xb7 ${(0,ND.e)(DD.code)}`,
        VD = {
          card: CD,
          to: vD,
          from: sD,
          message: yD
        };
      return (0, MD.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, MD.jsx)("h2", {
          children: cD("giftCard:printTitle")
        }), (0, MD.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [aD.length > 1 && (0, MD.jsx)(KD.c, {
            options: aD.map((DD => ({
              value: DD.code,
              label: FD(DD)
            }))),
            value: CD.code,
            onChange: DD => {
              TD(DD.value)
            },
            keyboard: !0,
            ariaLabel: `${cD("giftCard:printPick")}: ${FD(CD)}`
          }), (0, MD.jsx)(HD.c, {
            placeholderText: cD("giftCard:printTo"),
            ariaLabel: cD("giftCard:printTo"),
            maxLength: rD,
            onValueChange: nD
          }), (0, MD.jsx)(HD.c, {
            placeholderText: cD("giftCard:printFrom"),
            ariaLabel: cD("giftCard:printFrom"),
            maxLength: rD,
            onValueChange: ID
          }), (0, MD.jsx)(HD.c, {
            placeholderText: cD("giftCard:printMessage"),
            ariaLabel: cD("giftCard:printMessage"),
            maxLength: qD,
            useTextarea: !0,
            onValueChange: SD
          })]
        }), (0, MD.jsx)(JD, {
          ...VD
        }), (0, MD.jsx)(tD.b, {
          className: "GiftCardPrintRoot",
          children: (0, MD.jsx)(JD, {
            ...VD
          })
        }), (0, MD.jsx)(jD.m, {
          onClick: () => {
            window.print()
          },
          children: cD("giftCard:print")
        })]
      })
    }
    var XD = aD(39910),
      oD = aD(39906),
      LD = aD(1530),
      xD = aD(1456);
    const iD = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      zD = [3e3, 6e3, 12e3, 24e3];

    function fD(DD, ED) {
      const aD = ED.filter((ED => void 0 !== ED.intentId && DD.includes(ED.intentId))),
        cD = new Set(aD.map((DD => DD.intentId)));
      return {
        bought: aD,
        unlisted: DD.filter((DD => !cD.has(DD)))
      }
    }

    function lD(DD) {
      let {
        card: ED
      } = DD;
      const {
        t: aD
      } = (0, mD.H)(), cD = ED.gems.toLocaleString();
      return (0, MD.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, MD.jsx)("span", {
          className: "SmallTextBold",
          children: aD("giftCard:codeGems", {
            gems: cD
          })
        }), "active" === ED.status ? (0, MD.jsx)(GD.d, {
          text: (0, ND.e)(ED.code)
        }) : (0, MD.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: aD(iD[ED.status])
        }), "active" === ED.status && ED.redeemableAt > Date.now() && (0, MD.jsx)("span", {
          className: "GiftCardCodeWait",
          children: aD("giftCard:redeemableFrom", {
            time: (0, XD.f)(ED.redeemableAt)
          })
        })]
      })
    }

    function hD(DD) {
      let {
        intentIds: ED
      } = DD;
      const {
        t: aD
      } = (0, mD.H)(), [cD, kD] = (0, uD.useState)(null), [TD, vD] = (0, uD.useState)(!1), [nD, sD] = (0, uD.useState)(!0), [ID, yD] = (0, uD.useState)(0), [SD, CD] = (0, uD.useState)(ED);
      SD !== ED && (CD(ED), yD(0)), (0, uD.useEffect)((() => {
        let DD, aD = !1;
        sD(!0);
        const cD = ED => {
          sD(!1);
          const aD = zD[ID];
          ED || void 0 === aD || (DD = setTimeout((() => {
            yD(ID + 1)
          }), aD))
        };
        return async function() {
          return (await (0, xD.postJsonWithMetricsCookiesAndJsonResponse)(`${LD.clientSideServerUrls.indexUrl}${oD.e}`, {}, {
            retries: 1
          })).cards
        }().then((DD => {
          aD || (kD(DD), vD(!1), cD(0 === fD(ED, DD).unlisted.length))
        }), (DD => {
          console.warn("Gift cards: loading the codes bought failed:", DD), aD || (vD(!0), cD(!1))
        })), () => {
          aD = !0, clearTimeout(DD)
        }
      }), [ID, ED]);
      const {
        bought: VD,
        unlisted: eD
      } = fD(ED, null !== cD && void 0 !== cD ? cD : []), bD = VD.filter((DD => "active" === DD.status)).sort(((DD, ED) => ED.purchasedAt - DD.purchasedAt)), WD = (TD ? ED : null === cD ? [] : eD).at(-1);
      return (0, MD.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, MD.jsx)("h2", {
          children: aD("giftCard:codesTitle")
        }), bD.length > 0 && (0, MD.jsx)("p", {
          className: "GiftCardCodesLead",
          children: aD("giftCard:codesLead")
        }), void 0 !== WD && (0, MD.jsxs)(MD.Fragment, {
          children: [(0, MD.jsx)(FD.e, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, MD.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, MD.jsx)("span", {
              className: "SmallTextBold",
              children: aD("giftCard:orderReference")
            }), (0, MD.jsx)(GD.d, {
              text: WD
            })]
          }), (0, MD.jsx)(jD.h, {
            loading: nD,
            onClick: () => {
              yD(ID + 1)
            },
            children: aD("giftCard:checkAgain")
          })]
        }), VD.length > 0 && (0, MD.jsx)("ul", {
          className: "GiftCardCodeList",
          children: VD.map((DD => (0, MD.jsx)(lD, {
            card: DD
          }, DD.code)))
        }), bD.length > 0 && (0, MD.jsx)(RD, {
          cards: bD
        })]
      })
    }
    var YD = aD(40181),
      UD = aD(2185),
      pD = aD(2887),
      gD = aD(4084),
      ZD = aD(5543),
      OD = aD(5539),
      dD = aD(5550),
      DE = aD(5819);
    const EE = 15e3,
      aE = new Map(UD.b.map((DD => {
        const ED = pD.n.findIndex((ED => {
          let {
            usdPrice: aD,
            amount: cD
          } = ED;
          return aD === DD.usdPrice && cD === DD.gems
        }));
        return -1 === ED && console.error(`Gift card ${DD.sku} matches no Store bundle, so draws the smallest's tile`), [DD.sku, Math.max(0, ED)]
      })));
    let cE = null;

    function mE() {
      return cE ??= async function() {
        var DD;
        await xD.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: ED
        } = await (0, dD.getBillingClient)().getOfferings(UD.f);
        return {
          packages: new Map((null !== (DD = null === ED || void 0 === ED ? void 0 : ED.packages) && void 0 !== DD ? DD : []).filter(OD.h).map((DD => [DD.productId, DD]))),
          waiverRequired: (0, oD.i)(null === ED || void 0 === ED ? void 0 : ED.hostDetails)
        }
      }().catch((DD => {
        throw cE = null, DD
      })), cE
    }

    function kE(DD, ED, aD, cD) {
      var mD;
      return {
        definition: DD,
        tier: null !== (mD = aE.get(DD.sku)) && void 0 !== mD ? mD : 0,
        bonusPercent: (0, gD.d)({
          usdPrice: DD.usdPrice,
          amount: DD.gems
        }, cD),
        package: ED,
        price: aD
      }
    }
    var TE = aD(5510),
      vE = aD(148);
    const nE = {
      day: vE.g,
      week: 7 * vE.g
    };
    vE.i;

    function sE(DD, ED) {
      const aD = nE[DD];
      return (Math.floor(ED / aD) + 1) * aD
    }
    var IE = aD(5686),
      uE = aD(5639),
      yE = aD(5704),
      SE = aD(28),
      CE = aD(1559);
    const FE = 6e5;
    let jE = !1;

    function VE(DD) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: DD
        }
      }
    }

    function eE() {
      const DD = (0, yE.b)(),
        [ED, aD] = (0, uD.useState)(null),
        [cD, mD] = (0, uD.useState)([]),
        [kD, TD] = (0, uD.useState)((() => jE)),
        [vD] = (0, uD.useState)((() => new IE.b(dD.getBillingClient, dD.addPurchaseRecordOrTimerListener))),
        nD = (0, uD.useRef)(new Set),
        sD = (0, uD.useRef)(!1);

      function ID(DD) {
        mD((ED => ED.includes(DD) ? ED : [...ED, DD]))
      }(0, uD.useEffect)((() => {
        sD.current = !0;
        const DD = vD.listen(),
          ED = nD.current;
        return () => {
          sD.current = !1, DD();
          for (const DD of ED) clearTimeout(DD);
          ED.clear()
        }
      }), [vD]);
      const yD = void 0 !== (null === ED || void 0 === ED ? void 0 : ED.pendingIntentId);
      return {
        buyHeld: DD || yD,
        notice: ED,
        boughtIntentIds: cD,
        waiverRefused: kD,
        buy: async function(DD, ED) {
          aD(null), SE.l.Ou("purchaseStarted", {
            product: DD.productId
          });
          const cD = await async function(DD, ED, aD, cD) {
            try {
              const {
                intentId: mD
              } = await DD.purchasePackage(ED, {
                hostInput: {
                  source: "giftCardPage",
                  ...aD ? oD.h : {}
                },
                language: CE.g.get().getCurrentLanguageCode(),
                onConfirmingPayment: cD
              });
              return {
                kind: "completed",
                intentId: mD
              }
            } catch (mD) {
              return (0, uE.i)(mD, null)
            }
          }((0, dD.getBillingClient)(), DD, ED, (() => {
            aD(uE.d)
          }));
          switch (SE.l.Ou("purchaseEnded", {
              outcome: cD.kind
            }), aD((0, uE.j)(cD, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: uE.c
              }
            })), cD.kind) {
            case "completed":
              ID(cD.intentId);
              break;
            case "loginRequired":
              aD({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: DD
              } = cD, ED = "pending" === cD.kind;
              if (vD.follow(DD, (() => {
                  aD((0, uE.o)(DD, null)), ID(DD)
                }), (() => {
                  ED && aD((0, uE.o)(DD, VE(DD)))
                })), ED && sD.current) {
                const ED = setTimeout((() => {
                  nD.current.delete(ED), aD((0, uE.o)(DD, VE(DD)))
                }), FE);
                nD.current.add(ED)
              }
              break
            }
            case "failed": {
              if (cD.errorKey === TE.h.giftCardWaiverRequired) return jE = !0, TD(!0), aD(null), !0;
              const DD = function(DD) {
                const ED = (0, TE.e)(DD);
                if (void 0 === ED) return null;
                const {
                  window: aD,
                  openCheckouts: cD
                } = ED;
                return cD ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, XD.f)(sE(aD, Date.now()))
                  }
                }
              }(cD.errorKey);
              null !== DD && aD(DD);
              break
            }
          }
          return !1
        }
      }
    }

    function bE(DD) {
      const ED = Math.max(1, DD);
      return {
        "--gift-card-columns": ED,
        "--gift-card-phone-columns": 4 === ED ? 2 : ED
      }
    }

    function WE() {
      const {
        t: DD
      } = (0, mD.H)(), {
        onSale: ED,
        cards: aD,
        waiverRequired: cD
      } = function() {
        var DD, ED, aD;
        const cD = null !== (DD = (0, ZD.f)().hidden) && void 0 !== DD && DD,
          [mD, kD] = (0, uD.useState)(null),
          [TD, vD] = (0, uD.useState)(!0),
          [nD, sD] = (0, uD.useState)(0);
        (0, uD.useEffect)((() => {
          let DD, ED = !1;
          return mE().then((DD => {
            ED || (kD(DD), vD(!1))
          }), (aD => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", aD), ED || (vD(!1), DD = setTimeout((() => {
              sD((DD => DD + 1))
            }), EE))
          })), () => {
            ED = !0, clearTimeout(DD)
          }
        }), [nD]);
        const ID = null !== (ED = null === mD || void 0 === mD ? void 0 : mD.packages) && void 0 !== ED ? ED : null,
          yD = null !== ID && ID.size > 0;
        let SD;
        return SD = yD ? UD.b.flatMap((DD => {
          const ED = ID.get(DD.sku);
          return ED ? [kE(DD, ED, (0, DE.e)(ED), cD)] : []
        })) : UD.b.map((DD => kE(DD, null, TD ? null : (0, DE.i)(DD.usdPrice, "USD"), cD))), {
          onSale: yD,
          cards: SD,
          waiverRequired: null === (aD = null === mD || void 0 === mD ? void 0 : mD.waiverRequired) || void 0 === aD || aD
        }
      }(), {
        buyHeld: kD,
        notice: TD,
        boughtIntentIds: vD,
        waiverRefused: nD,
        buy: sD
      } = eE(), ID = cD || nD, [yD, VD] = (0, uD.useState)(null);
      if (vD.length > 0) return (0, MD.jsx)(hD, {
        intentIds: vD
      });
      return (0, MD.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!ED && (0, MD.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: DD("giftCard:comingSoon")
        }), (0, MD.jsx)(FD.e, {
          notice: TD,
          className: "SmallTextBold"
        }), (0, MD.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: bE(aD.length),
          children: aD.map((ED => {
            var aD, cD;
            const mD = ED.definition.gems.toLocaleString(),
              TD = ED.package,
              vD = DD("giftCard:buyLabel", {
                amount: mD,
                price: null !== (aD = ED.price) && void 0 !== aD ? aD : "\u2026"
              }),
              nD = null === TD || kD ? void 0 : () => {
                (DD => {
                  ID ? VD(DD) : sD(DD.pkg, !1).then((ED => {
                    ED && VD(DD)
                  }))
                })({
                  pkg: TD,
                  title: vD
                })
              };
            return (0, MD.jsx)(CD.c, {
              bundle: {
                tier: ED.tier,
                amount: ED.definition.gems
              },
              bonusPercent: ED.bonusPercent,
              artUrl: (0, YD.d)(ED.definition.gems),
              className: SD()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== nD
              }),
              onClick: nD,
              children: (0, MD.jsx)(jD.m, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === TD,
                loading: kD,
                ariaLabel: vD,
                onClick: DD => {
                  DD.stopPropagation(), null === nD || void 0 === nD || nD()
                },
                children: null !== (cD = ED.price) && void 0 !== cD ? cD : (0, MD.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, ED.definition.sku)
          }))
        }), null !== yD && (0, MD.jsx)(PD, {
          title: yD.title,
          close: () => {
            VD(null)
          },
          onContinue: () => {
            VD(null), sD(yD.pkg, !0)
          }
        }, yD.pkg.productId)]
      })
    }
    var wE = aD(4887),
      ME = aD(3132);
    const AE = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function PE() {
      const {
        t: DD
      } = (0, mD.H)(), [ED, aD] = (0, uD.useState)(!1);
      return (0, MD.jsxs)(MD.Fragment, {
        children: [(0, MD.jsx)(ME.e, {
          onClick: () => {
            aD(!0)
          },
          children: DD("giftCard:termsTitle")
        }), ED && (0, MD.jsx)(AD, {
          close: () => {
            aD(!1)
          },
          children: (0, MD.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, MD.jsx)(eD.e, {
              children: DD("giftCard:termsTitle")
            }), (0, MD.jsx)("ul", {
              children: AE.map((ED => (0, MD.jsx)("li", {
                children: DD(ED)
              }, ED)))
            })]
          })
        })]
      })
    }
    const NE = ["giftCard:what1", "giftCard:what2"],
      GE = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function tE() {
      const {
        t: DD
      } = (0, mD.H)();
      return (0, wE.q)() ? (0, MD.jsxs)(vD.g, {
        children: [(0, MD.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, MD.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, MD.jsx)("h1", {
              className: "FullyFancyText",
              children: DD("giftCard:heading")
            }), (0, MD.jsx)("p", {
              className: "SmallTextBold",
              children: DD("giftCard:subline")
            })]
          }), (0, MD.jsx)(WE, {}), (0, MD.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, MD.jsxs)("section", {
              children: [(0, MD.jsx)(sD.e, {
                title: DD("giftCard:whatTitle")
              }), (0, MD.jsx)("p", {
                className: "GiftCardPageLead",
                children: DD("giftCard:whatLead")
              }), (0, MD.jsxs)("ul", {
                children: [NE.map((ED => (0, MD.jsx)("li", {
                  children: DD(ED)
                }, ED))), (0, MD.jsx)(KE, {})]
              })]
            }), (0, MD.jsxs)("section", {
              children: [(0, MD.jsx)(sD.e, {
                title: DD("giftCard:redeemTitle")
              }), (0, MD.jsx)("ol", {
                children: GE.map((ED => (0, MD.jsx)("li", {
                  children: DD(ED)
                }, ED)))
              }), (0, MD.jsx)(nD.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: cD.i,
                children: DD("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, MD.jsxs)("section", {
            children: [(0, MD.jsx)(sD.e, {
              title: DD("giftCard:missingCodeTitle")
            }), (0, MD.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: DD("giftCard:missingCodeText")
            })]
          }), (0, MD.jsxs)(ID.c, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, MD.jsx)("h2", {
              children: DD("giftCard:scamTitle")
            }), (0, MD.jsx)("p", {
              children: DD("giftCard:scamText")
            })]
          }), (0, MD.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, MD.jsx)(PE, {}), (0, MD.jsx)(nD.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: DD("homePage:termsOfService")
            }), (0, MD.jsx)(nD.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: DD("homePage:privacyPolicy")
            })]
          })]
        }), (0, MD.jsx)(TD.e, {})]
      }) : (0, MD.jsx)(vD.g, {
        children: (0, MD.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, MD.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, MD.jsx)("h1", {
              className: "FullyFancyText",
              children: DD("giftCard:heading")
            }), (0, MD.jsx)("p", {
              className: "SmallTextBold",
              children: DD("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function KE() {
      const {
        t: DD
      } = (0, mD.H)();
      return null === (0, kD.h)() ? null : (0, MD.jsx)("li", {
        children: DD("giftCard:what3")
      })
    }
  },
  40181: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD,
      g: () => ID
    });
    const cD = aD.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      mD = aD.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      kD = aD.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      TD = aD.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      vD = aD.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      nD = new Map([
        [2100, cD],
        [5250, kD],
        [11e3, TD],
        [22e3, vD]
      ]);

    function sD(DD) {
      return nD.get(DD)
    }
    const ID = mD
  },
  39910: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => mD,
      i: () => vD
    });
    var cD = aD(39906);

    function mD(DD) {
      return new Date(DD).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function kD(DD) {
      const ED = new Date(DD);
      return ED.toDateString() === (new Date).toDateString() ? ED.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : mD(DD)
    }

    function TD(DD, ED) {
      switch (ED.reason) {
        case "notYetRedeemable":
          return DD("giftCardRedeem:notYetRedeemable", {
            time: mD(ED.redeemableAt)
          });
        case "verifyHuman":
          return DD("accountRecovery:verifyHuman");
        case "tooFast":
          return DD(cD.g);
        case "rateLimited":
        case "dailyLimit":
          return DD(`giftCardRedeem:${ED.reason}`, {
            time: kD(ED.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return DD(`giftCardRedeem:${ED.reason}`)
      }
    }

    function vD(DD) {
      return "invalid" === DD.reason || "notYetRedeemable" === DD.reason
    }
  },
  40174: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(1435);

    function mD(DD) {
      let {
        title: ED
      } = DD;
      return (0, cD.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, cD.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: ED
        })
      })
    }
  },
  40310: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD
    });
    var cD = aD(5024),
      mD = aD(1522),
      kD = aD(5020),
      TD = aD(2012),
      vD = aD(1435);

    function nD(DD) {
      let {
        text: ED,
        shareLabel: aD
      } = DD;
      const {
        t: nD
      } = (0, mD.H)(), [sD, ID] = (0, kD.l)(), uD = void 0 !== aD && (0, kD.f)();
      return (0, vD.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, vD.jsx)("div", {
          className: "CopyTextRowText",
          children: ED
        }), (0, vD.jsx)(TD.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            uD ? (0, kD.i)(ED, {
              useShareSheet: !0,
              onOutcome: DD => {
                "copied" === DD && ID()
              }
            }) : (0, cD.j)(ED).then(ID, (DD => {
              console.error("Failed to copy text:", DD)
            }))
          },
          disabled: sD,
          children: sD ? nD("general:copied") : uD ? aD : nD("general:copy")
        })]
      })
    }
  },
  40280: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(70);

    function mD(DD, ED) {
      (0, cD.useLayoutEffect)((() => {
        if (!ED) return;
        const aD = document.documentElement.classList;
        return aD.add(DD), () => {
          aD.remove(DD)
        }
      }), [DD, ED])
    }
  },
  39906: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      f: () => cD,
      g: () => kD,
      h: () => vD,
      i: () => TD
    });
    const cD = "/index/gift-cards/redeem",
      mD = "/index/gift-cards/purchased",
      kD = "giftCardRedeem:tooFast";

    function TD(DD) {
      return "notRequired" !== (null === DD || void 0 === DD ? void 0 : DD.cancellationWaiver)
    }
    const vD = {
      cancellationWaiver: "1"
    }
  },
  39917: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      e: () => vD,
      f: () => TD
    });
    const cD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      mD = 16,
      kD = 4;

    function TD(DD) {
      const ED = DD.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (ED.length !== mD) return null;
      for (const aD of ED)
        if (!cD.includes(aD)) return null;
      return ED
    }

    function vD(DD) {
      const ED = [];
      for (let aD = 0; aD < DD.length; aD += kD) ED.push(DD.slice(aD, aD + kD));
      return ED.join("-")
    }
  },
  43491: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);