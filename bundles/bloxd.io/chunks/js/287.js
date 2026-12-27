export const id = 287;
export const ids = [287];
export const modules = {
  43271: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => Sf
    });
    QZ(43275);
    var aZ = QZ(2075),
      sZ = QZ(1509),
      GZ = QZ(5055),
      pZ = QZ(6551),
      yZ = QZ(7682),
      rZ = QZ(1970),
      NZ = QZ(39911),
      gZ = QZ(1581),
      IZ = (QZ(5422), QZ(74)),
      CZ = QZ(1360),
      KZ = QZ.n(CZ),
      vZ = QZ(5435),
      uZ = QZ(5447),
      qZ = QZ(1909),
      zZ = QZ(7242),
      hZ = QZ(1599),
      oZ = QZ(92),
      nZ = QZ(1791),
      JZ = QZ(1902),
      cZ = QZ(1395);

    function bZ(ZZ) {
      let {
        close: fZ,
        children: QZ
      } = ZZ;
      return (0, oZ.createPortal)((0, cZ.jsx)(nZ.b, {
        close: fZ,
        body: QZ
      }), (0, JZ.f)())
    }

    function AZ(ZZ) {
      let {
        title: fZ,
        close: QZ,
        onContinue: aZ
      } = ZZ;
      const {
        t: GZ
      } = (0, sZ.J)(), [pZ, yZ] = (0, IZ.useState)(!1);
      return (0, cZ.jsx)(bZ, {
        close: QZ,
        children: (0, cZ.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, cZ.jsx)(hZ.d, {
            children: fZ
          }), (0, cZ.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, cZ.jsx)(zZ.c, {
              checked: pZ,
              onChange: ZZ => {
                yZ(ZZ.target.checked)
              }
            }), GZ("giftCard:consent")]
          }), (0, cZ.jsx)(qZ.k, {
            className: "GiftCardCheckoutContinue",
            disabled: !pZ,
            onClick: aZ,
            children: GZ("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var WZ = QZ(39688),
      SZ = QZ(39697),
      LZ = QZ(2273),
      eZ = QZ(5697),
      MZ = QZ(2253),
      XZ = QZ(40020);
    const dZ = 40,
      EZ = 200,
      tZ = "GiftCardPrinting";

    function iZ(ZZ) {
      let {
        card: fZ,
        to: QZ,
        from: aZ,
        message: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, sZ.J)();
      return (0, cZ.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, cZ.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== QZ && (0, cZ.jsx)("div", {
          children: pZ("giftCard:printCardTo", {
            name: QZ
          })
        }), (0, cZ.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: pZ("giftCard:codeGems", {
            gems: fZ.gems.toLocaleString()
          })
        }), "" !== GZ && (0, cZ.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: GZ
        }), "" !== aZ && (0, cZ.jsx)("div", {
          children: pZ("giftCard:printCardFrom", {
            name: aZ
          })
        }), (0, cZ.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, WZ.f)(fZ.code)
        }), (0, cZ.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: pZ("giftCard:printCardRedeem")
        })]
      })
    }

    function HZ(ZZ) {
      var fZ;
      let {
        cards: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, sZ.J)(), [GZ, pZ] = (0, IZ.useState)(QZ[0].code), [yZ, rZ] = (0, IZ.useState)(""), [NZ, gZ] = (0, IZ.useState)(""), [CZ, KZ] = (0, IZ.useState)(""), vZ = null !== (fZ = QZ.find((ZZ => ZZ.code === GZ))) && void 0 !== fZ ? fZ : QZ[0];
      (0, XZ.b)(tZ, !0);
      const uZ = ZZ => `${aZ("giftCard:codeGems",{gems:ZZ.gems.toLocaleString()})} \xb7 ${(0,WZ.f)(ZZ.code)}`,
        zZ = {
          card: vZ,
          to: yZ,
          from: NZ,
          message: CZ
        };
      return (0, cZ.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, cZ.jsx)("h2", {
          children: aZ("giftCard:printTitle")
        }), (0, cZ.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [QZ.length > 1 && (0, cZ.jsx)(eZ.c, {
            options: QZ.map((ZZ => ({
              value: ZZ.code,
              label: uZ(ZZ)
            }))),
            value: vZ.code,
            onChange: ZZ => {
              pZ(ZZ.value)
            },
            keyboard: !0,
            ariaLabel: `${aZ("giftCard:printPick")}: ${uZ(vZ)}`
          }), (0, cZ.jsx)(MZ.e, {
            placeholderText: aZ("giftCard:printTo"),
            ariaLabel: aZ("giftCard:printTo"),
            maxLength: dZ,
            onValueChange: rZ
          }), (0, cZ.jsx)(MZ.e, {
            placeholderText: aZ("giftCard:printFrom"),
            ariaLabel: aZ("giftCard:printFrom"),
            maxLength: dZ,
            onValueChange: gZ
          }), (0, cZ.jsx)(MZ.e, {
            placeholderText: aZ("giftCard:printMessage"),
            ariaLabel: aZ("giftCard:printMessage"),
            maxLength: EZ,
            useTextarea: !0,
            onValueChange: KZ
          })]
        }), (0, cZ.jsx)(iZ, {
          ...zZ
        }), (0, cZ.jsx)(LZ.c, {
          className: "GiftCardPrintRoot",
          children: (0, cZ.jsx)(iZ, {
            ...zZ
          })
        }), (0, cZ.jsx)(qZ.k, {
          onClick: () => {
            window.print()
          },
          children: aZ("giftCard:print")
        })]
      })
    }
    var PZ = QZ(39681),
      UZ = QZ(39675),
      kZ = QZ(1514),
      VZ = QZ(1428);
    const DZ = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      YZ = [3e3, 6e3, 12e3, 24e3];

    function OZ(ZZ, fZ) {
      const QZ = fZ.filter((fZ => void 0 !== fZ.intentId && ZZ.includes(fZ.intentId))),
        aZ = new Set(QZ.map((ZZ => ZZ.intentId)));
      return {
        bought: QZ,
        unlisted: ZZ.filter((ZZ => !aZ.has(ZZ)))
      }
    }

    function FZ(ZZ) {
      let {
        card: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, sZ.J)(), aZ = fZ.gems.toLocaleString();
      return (0, cZ.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, cZ.jsx)("span", {
          className: "SmallTextBold",
          children: QZ("giftCard:codeGems", {
            gems: aZ
          })
        }), "active" === fZ.status ? (0, cZ.jsx)(SZ.d, {
          text: (0, WZ.f)(fZ.code)
        }) : (0, cZ.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: QZ(DZ[fZ.status])
        }), "active" === fZ.status && fZ.redeemableAt > Date.now() && (0, cZ.jsx)("span", {
          className: "GiftCardCodeWait",
          children: QZ("giftCard:redeemableFrom", {
            time: (0, PZ.h)(fZ.redeemableAt)
          })
        })]
      })
    }

    function TZ(ZZ) {
      let {
        intentIds: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, sZ.J)(), [aZ, GZ] = (0, IZ.useState)(null), [pZ, yZ] = (0, IZ.useState)(!1), [rZ, NZ] = (0, IZ.useState)(!0), [gZ, CZ] = (0, IZ.useState)(0), [KZ, vZ] = (0, IZ.useState)(fZ);
      KZ !== fZ && (vZ(fZ), CZ(0)), (0, IZ.useEffect)((() => {
        let ZZ, QZ = !1;
        NZ(!0);
        const aZ = fZ => {
          NZ(!1);
          const QZ = YZ[gZ];
          fZ || void 0 === QZ || (ZZ = setTimeout((() => {
            CZ(gZ + 1)
          }), QZ))
        };
        return async function() {
          return (await (0, VZ.postJsonWithMetricsCookiesAndJsonResponse)(`${kZ.clientSideServerUrls.indexUrl}${UZ.b}`, {}, {
            retries: 1
          })).cards
        }().then((ZZ => {
          QZ || (GZ(ZZ), yZ(!1), aZ(0 === OZ(fZ, ZZ).unlisted.length))
        }), (ZZ => {
          console.warn("Gift cards: loading the codes bought failed:", ZZ), QZ || (yZ(!0), aZ(!1))
        })), () => {
          QZ = !0, clearTimeout(ZZ)
        }
      }), [gZ, fZ]);
      const {
        bought: zZ,
        unlisted: hZ
      } = OZ(fZ, null !== aZ && void 0 !== aZ ? aZ : []), oZ = zZ.filter((ZZ => "active" === ZZ.status)).sort(((ZZ, fZ) => fZ.purchasedAt - ZZ.purchasedAt)), nZ = (pZ ? fZ : null === aZ ? [] : hZ).at(-1);
      return (0, cZ.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, cZ.jsx)("h2", {
          children: QZ("giftCard:codesTitle")
        }), oZ.length > 0 && (0, cZ.jsx)("p", {
          className: "GiftCardCodesLead",
          children: QZ("giftCard:codesLead")
        }), void 0 !== nZ && (0, cZ.jsxs)(cZ.Fragment, {
          children: [(0, cZ.jsx)(uZ.b, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, cZ.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, cZ.jsx)("span", {
              className: "SmallTextBold",
              children: QZ("giftCard:orderReference")
            }), (0, cZ.jsx)(SZ.d, {
              text: nZ
            })]
          }), (0, cZ.jsx)(qZ.d, {
            loading: rZ,
            onClick: () => {
              CZ(gZ + 1)
            },
            children: QZ("giftCard:checkAgain")
          })]
        }), zZ.length > 0 && (0, cZ.jsx)("ul", {
          className: "GiftCardCodeList",
          children: zZ.map((ZZ => (0, cZ.jsx)(FZ, {
            card: ZZ
          }, ZZ.code)))
        }), oZ.length > 0 && (0, cZ.jsx)(HZ, {
          cards: oZ
        })]
      })
    }
    var RZ = QZ(39920),
      mZ = QZ(2071),
      lZ = QZ(2784),
      xZ = QZ(5137),
      wZ = QZ(5141),
      jZ = QZ(5414);
    const BZ = 15e3,
      Zf = new Map(mZ.b.map((ZZ => {
        const fZ = lZ.q.findIndex((fZ => {
          let {
            usdPrice: QZ,
            amount: aZ
          } = fZ;
          return QZ === ZZ.usdPrice && aZ === ZZ.gems
        }));
        return -1 === fZ && console.error(`Gift card ${ZZ.sku} matches no Store bundle, so draws the smallest's tile`), [ZZ.sku, Math.max(0, fZ)]
      })));
    let ff = null;

    function Qf() {
      return ff ??= async function() {
        var ZZ;
        await VZ.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: fZ
        } = await (0, wZ.getBillingClient)().getOfferings(mZ.c);
        return {
          packages: new Map((null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.packages) && void 0 !== ZZ ? ZZ : []).filter(xZ.e).map((ZZ => [ZZ.productId, ZZ]))),
          waiverRequired: (0, UZ.k)(null === fZ || void 0 === fZ ? void 0 : fZ.hostDetails)
        }
      }().catch((ZZ => {
        throw ff = null, ZZ
      })), ff
    }

    function af(ZZ, fZ, QZ) {
      var aZ;
      return {
        definition: ZZ,
        tier: null !== (aZ = Zf.get(ZZ.sku)) && void 0 !== aZ ? aZ : 0,
        bonusPercent: (0, lZ.j)(ZZ.usdPrice, ZZ.gems),
        package: fZ,
        price: QZ
      }
    }
    var sf = QZ(5120),
      Gf = QZ(167);
    const pf = {
      day: Gf.e,
      week: 7 * Gf.e
    };
    Gf.f;

    function yf(ZZ, fZ) {
      const QZ = pf[ZZ];
      return (Math.floor(fZ / QZ) + 1) * QZ
    }
    var rf = QZ(5261),
      Nf = QZ(5207),
      gf = QZ(5269),
      If = QZ(23),
      Cf = QZ(1559);
    const Kf = 6e5;
    let vf = !1;

    function uf(ZZ) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: ZZ
        }
      }
    }

    function qf() {
      const ZZ = (0, gf.c)(),
        [fZ, QZ] = (0, IZ.useState)(null),
        [aZ, sZ] = (0, IZ.useState)([]),
        [GZ, pZ] = (0, IZ.useState)((() => vf)),
        [yZ] = (0, IZ.useState)((() => new rf.c(wZ.getBillingClient, wZ.addPurchaseRecordOrTimerListener))),
        rZ = (0, IZ.useRef)(new Set),
        NZ = (0, IZ.useRef)(!1);

      function gZ(ZZ) {
        sZ((fZ => fZ.includes(ZZ) ? fZ : [...fZ, ZZ]))
      }(0, IZ.useEffect)((() => {
        NZ.current = !0;
        const ZZ = yZ.listen(),
          fZ = rZ.current;
        return () => {
          NZ.current = !1, ZZ();
          for (const ZZ of fZ) clearTimeout(ZZ);
          fZ.clear()
        }
      }), [yZ]);
      const CZ = void 0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.pendingIntentId);
      return {
        buyHeld: ZZ || CZ,
        notice: fZ,
        boughtIntentIds: aZ,
        waiverRefused: GZ,
        buy: async function(ZZ, fZ) {
          QZ(null), If.l.jI("purchaseStarted", {
            product: ZZ.productId
          });
          const aZ = await async function(ZZ, fZ, QZ, aZ) {
            try {
              const {
                intentId: sZ
              } = await ZZ.purchasePackage(fZ, {
                hostInput: {
                  source: "giftCardPage",
                  ...QZ ? UZ.h : {}
                },
                language: Cf.f.get().getCurrentLanguageCode(),
                onConfirmingPayment: aZ
              });
              return {
                kind: "completed",
                intentId: sZ
              }
            } catch (sZ) {
              return (0, Nf.j)(sZ, null)
            }
          }((0, wZ.getBillingClient)(), ZZ, fZ, (() => {
            QZ(Nf.h)
          }));
          switch (If.l.jI("purchaseEnded", {
              outcome: aZ.kind
            }), QZ((0, Nf.n)(aZ, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: Nf.d
              }
            })), aZ.kind) {
            case "completed":
              gZ(aZ.intentId);
              break;
            case "loginRequired":
              QZ({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: ZZ
              } = aZ, fZ = "pending" === aZ.kind;
              if (yZ.follow(ZZ, (() => {
                  QZ((0, Nf.u)(ZZ, null)), gZ(ZZ)
                }), (() => {
                  fZ && QZ((0, Nf.u)(ZZ, uf(ZZ)))
                })), fZ && NZ.current) {
                const fZ = setTimeout((() => {
                  rZ.current.delete(fZ), QZ((0, Nf.u)(ZZ, uf(ZZ)))
                }), Kf);
                rZ.current.add(fZ)
              }
              break
            }
            case "failed": {
              if (aZ.errorKey === sf.d.giftCardWaiverRequired) return vf = !0, pZ(!0), QZ(null), !0;
              const ZZ = function(ZZ) {
                const fZ = (0, sf.c)(ZZ);
                if (void 0 === fZ) return null;
                const {
                  window: QZ,
                  openCheckouts: aZ
                } = fZ;
                return aZ ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, PZ.h)(yf(QZ, Date.now()))
                  }
                }
              }(aZ.errorKey);
              null !== ZZ && QZ(ZZ);
              break
            }
          }
          return !1
        }
      }
    }

    function zf(ZZ) {
      const fZ = Math.max(1, ZZ);
      return {
        "--gift-card-columns": fZ,
        "--gift-card-phone-columns": 4 === fZ ? 2 : fZ
      }
    }

    function hf() {
      const {
        t: ZZ
      } = (0, sZ.J)(), {
        onSale: fZ,
        cards: QZ,
        waiverRequired: aZ
      } = function() {
        var ZZ, fZ;
        const [QZ, aZ] = (0, IZ.useState)(null), [sZ, GZ] = (0, IZ.useState)(!0), [pZ, yZ] = (0, IZ.useState)(0);
        (0, IZ.useEffect)((() => {
          let ZZ, fZ = !1;
          return Qf().then((ZZ => {
            fZ || (aZ(ZZ), GZ(!1))
          }), (QZ => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", QZ), fZ || (GZ(!1), ZZ = setTimeout((() => {
              yZ((ZZ => ZZ + 1))
            }), BZ))
          })), () => {
            fZ = !0, clearTimeout(ZZ)
          }
        }), [pZ]);
        const rZ = null !== (ZZ = null === QZ || void 0 === QZ ? void 0 : QZ.packages) && void 0 !== ZZ ? ZZ : null,
          NZ = null !== rZ && rZ.size > 0;
        let gZ;
        return gZ = NZ ? mZ.b.flatMap((ZZ => {
          const fZ = rZ.get(ZZ.sku);
          return fZ ? [af(ZZ, fZ, (0, jZ.e)(fZ))] : []
        })) : mZ.b.map((ZZ => af(ZZ, null, sZ ? null : (0, jZ.i)(ZZ.usdPrice, "USD")))), {
          onSale: NZ,
          cards: gZ,
          waiverRequired: null === (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.waiverRequired) || void 0 === fZ || fZ
        }
      }(), {
        buyHeld: GZ,
        notice: pZ,
        boughtIntentIds: yZ,
        waiverRefused: rZ,
        buy: NZ
      } = qf(), gZ = aZ || rZ, [CZ, zZ] = (0, IZ.useState)(null);
      if (yZ.length > 0) return (0, cZ.jsx)(TZ, {
        intentIds: yZ
      });
      return (0, cZ.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!fZ && (0, cZ.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: ZZ("giftCard:comingSoon")
        }), (0, cZ.jsx)(uZ.b, {
          notice: pZ,
          className: "SmallTextBold"
        }), (0, cZ.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: zf(QZ.length),
          children: QZ.map((fZ => {
            var QZ, aZ;
            const sZ = fZ.definition.gems.toLocaleString(),
              pZ = fZ.package,
              yZ = ZZ("giftCard:buyLabel", {
                amount: sZ,
                price: null !== (QZ = fZ.price) && void 0 !== QZ ? QZ : "\u2026"
              }),
              rZ = null === pZ || GZ ? void 0 : () => {
                (ZZ => {
                  gZ ? zZ(ZZ) : NZ(ZZ.pkg, !1).then((fZ => {
                    fZ && zZ(ZZ)
                  }))
                })({
                  pkg: pZ,
                  title: yZ
                })
              };
            return (0, cZ.jsx)(vZ.c, {
              bundle: {
                tier: fZ.tier,
                amount: fZ.definition.gems
              },
              bonusPercent: fZ.bonusPercent,
              artUrl: (0, RZ.e)(fZ.definition.gems),
              className: KZ()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== rZ
              }),
              onClick: rZ,
              children: (0, cZ.jsx)(qZ.k, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === pZ,
                loading: GZ,
                ariaLabel: yZ,
                onClick: ZZ => {
                  ZZ.stopPropagation(), null === rZ || void 0 === rZ || rZ()
                },
                children: null !== (aZ = fZ.price) && void 0 !== aZ ? aZ : (0, cZ.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, fZ.definition.sku)
          }))
        }), null !== CZ && (0, cZ.jsx)(AZ, {
          title: CZ.title,
          close: () => {
            zZ(null)
          },
          onContinue: () => {
            zZ(null), NZ(CZ.pkg, !0)
          }
        }, CZ.pkg.productId)]
      })
    }
    var of = QZ(4484), nf = QZ(3012);
    const Jf = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function bf() {
      const {
        t: ZZ
      } = (0, sZ.J)(), [fZ, QZ] = (0, IZ.useState)(!1);
      return (0, cZ.jsxs)(cZ.Fragment, {
        children: [(0, cZ.jsx)(nf.b, {
          onClick: () => {
            QZ(!0)
          },
          children: ZZ("giftCard:termsTitle")
        }), fZ && (0, cZ.jsx)(bZ, {
          close: () => {
            QZ(!1)
          },
          children: (0, cZ.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, cZ.jsx)(hZ.d, {
              children: ZZ("giftCard:termsTitle")
            }), (0, cZ.jsx)("ul", {
              children: Jf.map((fZ => (0, cZ.jsx)("li", {
                children: ZZ(fZ)
              }, fZ)))
            })]
          })
        })]
      })
    }
    const Af = ["giftCard:what1", "giftCard:what2"],
      Wf = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function Sf() {
      const {
        t: ZZ
      } = (0, sZ.J)();
      return (0, of.r)() ? (0, cZ.jsxs)(yZ.e, {
        children: [(0, cZ.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, cZ.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, cZ.jsx)("h1", {
              className: "FullyFancyText",
              children: ZZ("giftCard:heading")
            }), (0, cZ.jsx)("p", {
              className: "SmallTextBold",
              children: ZZ("giftCard:subline")
            })]
          }), (0, cZ.jsx)(hf, {}), (0, cZ.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, cZ.jsxs)("section", {
              children: [(0, cZ.jsx)(NZ.c, {
                title: ZZ("giftCard:whatTitle")
              }), (0, cZ.jsx)("p", {
                className: "GiftCardPageLead",
                children: ZZ("giftCard:whatLead")
              }), (0, cZ.jsxs)("ul", {
                children: [Af.map((fZ => (0, cZ.jsx)("li", {
                  children: ZZ(fZ)
                }, fZ))), (0, cZ.jsx)(Lf, {})]
              })]
            }), (0, cZ.jsxs)("section", {
              children: [(0, cZ.jsx)(NZ.c, {
                title: ZZ("giftCard:redeemTitle")
              }), (0, cZ.jsx)("ol", {
                children: Wf.map((fZ => (0, cZ.jsx)("li", {
                  children: ZZ(fZ)
                }, fZ)))
              }), (0, cZ.jsx)(rZ.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: aZ.k,
                children: ZZ("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, cZ.jsxs)("section", {
            children: [(0, cZ.jsx)(NZ.c, {
              title: ZZ("giftCard:missingCodeTitle")
            }), (0, cZ.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: ZZ("giftCard:missingCodeText")
            })]
          }), (0, cZ.jsxs)(gZ.d, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, cZ.jsx)("h2", {
              children: ZZ("giftCard:scamTitle")
            }), (0, cZ.jsx)("p", {
              children: ZZ("giftCard:scamText")
            })]
          }), (0, cZ.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, cZ.jsx)(bf, {}), (0, cZ.jsx)(rZ.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: ZZ("homePage:termsOfService")
            }), (0, cZ.jsx)(rZ.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: ZZ("homePage:privacyPolicy")
            })]
          })]
        }), (0, cZ.jsx)(pZ.e, {})]
      }) : (0, cZ.jsx)(yZ.e, {
        children: (0, cZ.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, cZ.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, cZ.jsx)("h1", {
              className: "FullyFancyText",
              children: ZZ("giftCard:heading")
            }), (0, cZ.jsx)("p", {
              className: "SmallTextBold",
              children: ZZ("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function Lf() {
      const {
        t: ZZ
      } = (0, sZ.J)();
      return null === (0, GZ.d)() ? null : (0, cZ.jsx)("li", {
        children: ZZ("giftCard:what3")
      })
    }
  },
  39920: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ,
      h: () => gZ
    });
    const aZ = QZ.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      sZ = QZ.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      GZ = QZ.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      pZ = QZ.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      yZ = QZ.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      rZ = new Map([
        [2100, aZ],
        [5250, GZ],
        [11e3, pZ],
        [22e3, yZ]
      ]);

    function NZ(ZZ) {
      return rZ.get(ZZ)
    }
    const gZ = sZ
  },
  39681: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      h: () => sZ,
      k: () => yZ
    });
    var aZ = QZ(39675);

    function sZ(ZZ) {
      return new Date(ZZ).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function GZ(ZZ) {
      const fZ = new Date(ZZ);
      return fZ.toDateString() === (new Date).toDateString() ? fZ.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : sZ(ZZ)
    }

    function pZ(ZZ, fZ) {
      switch (fZ.reason) {
        case "notYetRedeemable":
          return ZZ("giftCardRedeem:notYetRedeemable", {
            time: sZ(fZ.redeemableAt)
          });
        case "verifyHuman":
          return ZZ("accountRecovery:verifyHuman");
        case "tooFast":
          return ZZ(aZ.d);
        case "rateLimited":
        case "dailyLimit":
          return ZZ(`giftCardRedeem:${fZ.reason}`, {
            time: GZ(fZ.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return ZZ(`giftCardRedeem:${fZ.reason}`)
      }
    }

    function yZ(ZZ) {
      return "invalid" === ZZ.reason || "notYetRedeemable" === ZZ.reason
    }
  },
  39911: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(1395);

    function sZ(ZZ) {
      let {
        title: fZ
      } = ZZ;
      return (0, aZ.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, aZ.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: fZ
        })
      })
    }
  },
  39697: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ
    });
    var aZ = QZ(5822),
      sZ = QZ(1509),
      GZ = QZ(5876),
      pZ = QZ(1909),
      yZ = QZ(1395);

    function rZ(ZZ) {
      let {
        text: fZ,
        shareLabel: QZ
      } = ZZ;
      const {
        t: rZ
      } = (0, sZ.J)(), [NZ, gZ] = (0, GZ.l)(), IZ = void 0 !== QZ && (0, GZ.e)();
      return (0, yZ.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, yZ.jsx)("div", {
          className: "CopyTextRowText",
          children: fZ
        }), (0, yZ.jsx)(pZ.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            IZ ? (0, GZ.h)(fZ, {
              useShareSheet: !0,
              onOutcome: ZZ => {
                "copied" === ZZ && gZ()
              }
            }) : (0, aZ.h)(fZ).then(gZ, (ZZ => {
              console.error("Failed to copy text:", ZZ)
            }))
          },
          disabled: NZ,
          children: NZ ? rZ("general:copied") : IZ ? QZ : rZ("general:copy")
        })]
      })
    }
  },
  40020: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    var aZ = QZ(74);

    function sZ(ZZ, fZ) {
      (0, aZ.useLayoutEffect)((() => {
        if (!fZ) return;
        const QZ = document.documentElement.classList;
        return QZ.add(ZZ), () => {
          QZ.remove(ZZ)
        }
      }), [ZZ, fZ])
    }
  },
  39675: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      c: () => aZ,
      d: () => GZ,
      h: () => yZ,
      k: () => pZ
    });
    const aZ = "/index/gift-cards/redeem",
      sZ = "/index/gift-cards/purchased",
      GZ = "giftCardRedeem:tooFast";

    function pZ(ZZ) {
      return "notRequired" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.cancellationWaiver)
    }
    const yZ = {
      cancellationWaiver: "1"
    }
  },
  39688: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      f: () => yZ,
      g: () => pZ
    });
    const aZ = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      sZ = 16,
      GZ = 4;

    function pZ(ZZ) {
      const fZ = ZZ.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (fZ.length !== sZ) return null;
      for (const QZ of fZ)
        if (!aZ.includes(QZ)) return null;
      return fZ
    }

    function yZ(ZZ) {
      const fZ = [];
      for (let QZ = 0; QZ < ZZ.length; QZ += GZ) fZ.push(ZZ.slice(QZ, QZ + GZ));
      return fZ.join("-")
    }
  },
  43275: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);