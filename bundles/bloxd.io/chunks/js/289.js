export const id = 289;
export const ids = [289];
export const modules = {
  43212: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => pd
    });
    xw(43215);
    var sw = xw(2244),
      Kw = xw(1567),
      ow = xw(5275),
      vw = xw(6698),
      Ow = xw(7873),
      Ww = xw(2125),
      Sw = xw(39995),
      Cw = xw(1649),
      Hw = (xw(5727), xw(66)),
      bw = xw(1412),
      mw = xw.n(bw),
      Dw = xw(5731),
      Yw = xw(5743),
      tw = xw(2053),
      Mw = xw(7419),
      nw = xw(1685),
      Vw = xw(77),
      Iw = xw(1904),
      Nw = xw(2044),
      Pw = xw(1446);

    function yw(ww) {
      let {
        close: dw,
        children: xw
      } = ww;
      return (0, Vw.createPortal)((0, Pw.jsx)(Iw.c, {
        close: dw,
        body: xw
      }), (0, Nw.d)())
    }

    function Ew(ww) {
      let {
        title: dw,
        close: xw,
        onContinue: sw
      } = ww;
      const {
        t: ow
      } = (0, Kw.I)(), [vw, Ow] = (0, Hw.useState)(!1);
      return (0, Pw.jsx)(yw, {
        close: xw,
        children: (0, Pw.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, Pw.jsx)(nw.d, {
            children: dw
          }), (0, Pw.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, Pw.jsx)(Mw.e, {
              checked: vw,
              onChange: ww => {
                Ow(ww.target.checked)
              }
            }), ow("giftCard:consent")]
          }), (0, Pw.jsx)(tw.m, {
            className: "GiftCardCheckoutContinue",
            disabled: !vw,
            onClick: sw,
            children: ow("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var fw = xw(39737),
      Jw = xw(39749),
      pw = xw(2477),
      Tw = xw(5981),
      Uw = xw(2456),
      iw = xw(40096);
    const aw = 40,
      Aw = 200,
      jw = "GiftCardPrinting";

    function hw(ww) {
      let {
        card: dw,
        to: xw,
        from: sw,
        message: ow
      } = ww;
      const {
        t: vw
      } = (0, Kw.I)();
      return (0, Pw.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, Pw.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== xw && (0, Pw.jsx)("div", {
          children: vw("giftCard:printCardTo", {
            name: xw
          })
        }), (0, Pw.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: vw("giftCard:codeGems", {
            gems: dw.gems.toLocaleString()
          })
        }), "" !== ow && (0, Pw.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: ow
        }), "" !== sw && (0, Pw.jsx)("div", {
          children: vw("giftCard:printCardFrom", {
            name: sw
          })
        }), (0, Pw.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, fw.e)(dw.code)
        }), (0, Pw.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: vw("giftCard:printCardRedeem")
        })]
      })
    }

    function qw(ww) {
      var dw;
      let {
        cards: xw
      } = ww;
      const {
        t: sw
      } = (0, Kw.I)(), [ow, vw] = (0, Hw.useState)(xw[0].code), [Ow, Ww] = (0, Hw.useState)(""), [Sw, Cw] = (0, Hw.useState)(""), [bw, mw] = (0, Hw.useState)(""), Dw = null !== (dw = xw.find((ww => ww.code === ow))) && void 0 !== dw ? dw : xw[0];
      (0, iw.c)(jw, !0);
      const Yw = ww => `${sw("giftCard:codeGems",{gems:ww.gems.toLocaleString()})} \xb7 ${(0,fw.e)(ww.code)}`,
        Mw = {
          card: Dw,
          to: Ow,
          from: Sw,
          message: bw
        };
      return (0, Pw.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, Pw.jsx)("h2", {
          children: sw("giftCard:printTitle")
        }), (0, Pw.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [xw.length > 1 && (0, Pw.jsx)(Tw.c, {
            options: xw.map((ww => ({
              value: ww.code,
              label: Yw(ww)
            }))),
            value: Dw.code,
            onChange: ww => {
              vw(ww.value)
            },
            keyboard: !0,
            ariaLabel: `${sw("giftCard:printPick")}: ${Yw(Dw)}`
          }), (0, Pw.jsx)(Uw.b, {
            placeholderText: sw("giftCard:printTo"),
            ariaLabel: sw("giftCard:printTo"),
            maxLength: aw,
            onValueChange: Ww
          }), (0, Pw.jsx)(Uw.b, {
            placeholderText: sw("giftCard:printFrom"),
            ariaLabel: sw("giftCard:printFrom"),
            maxLength: aw,
            onValueChange: Cw
          }), (0, Pw.jsx)(Uw.b, {
            placeholderText: sw("giftCard:printMessage"),
            ariaLabel: sw("giftCard:printMessage"),
            maxLength: Aw,
            useTextarea: !0,
            onValueChange: mw
          })]
        }), (0, Pw.jsx)(hw, {
          ...Mw
        }), (0, Pw.jsx)(pw.e, {
          className: "GiftCardPrintRoot",
          children: (0, Pw.jsx)(hw, {
            ...Mw
          })
        }), (0, Pw.jsx)(tw.m, {
          onClick: () => {
            window.print()
          },
          children: sw("giftCard:print")
        })]
      })
    }
    var uw = xw(39735),
      rw = xw(39729),
      lw = xw(1584),
      kw = xw(1481);
    const Qw = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      Rw = [3e3, 6e3, 12e3, 24e3];

    function zw(ww, dw) {
      const xw = dw.filter((dw => void 0 !== dw.intentId && ww.includes(dw.intentId))),
        sw = new Set(xw.map((ww => ww.intentId)));
      return {
        bought: xw,
        unlisted: ww.filter((ww => !sw.has(ww)))
      }
    }

    function ew(ww) {
      let {
        card: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)(), sw = dw.gems.toLocaleString();
      return (0, Pw.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, Pw.jsx)("span", {
          className: "SmallTextBold",
          children: xw("giftCard:codeGems", {
            gems: sw
          })
        }), "active" === dw.status ? (0, Pw.jsx)(Jw.c, {
          text: (0, fw.e)(dw.code)
        }) : (0, Pw.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: xw(Qw[dw.status])
        }), "active" === dw.status && dw.redeemableAt > Date.now() && (0, Pw.jsx)("span", {
          className: "GiftCardCodeWait",
          children: xw("giftCard:redeemableFrom", {
            time: (0, uw.g)(dw.redeemableAt)
          })
        })]
      })
    }

    function Gw(ww) {
      let {
        intentIds: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)(), [sw, ow] = (0, Hw.useState)(null), [vw, Ow] = (0, Hw.useState)(!1), [Ww, Sw] = (0, Hw.useState)(!0), [Cw, bw] = (0, Hw.useState)(0), [mw, Dw] = (0, Hw.useState)(dw);
      mw !== dw && (Dw(dw), bw(0)), (0, Hw.useEffect)((() => {
        let ww, xw = !1;
        Sw(!0);
        const sw = dw => {
          Sw(!1);
          const xw = Rw[Cw];
          dw || void 0 === xw || (ww = setTimeout((() => {
            bw(Cw + 1)
          }), xw))
        };
        return async function() {
          return (await (0, kw.postJsonWithMetricsCookiesAndJsonResponse)(`${lw.clientSideServerUrls.indexUrl}${rw.d}`, {}, {
            retries: 1
          })).cards
        }().then((ww => {
          xw || (ow(ww), Ow(!1), sw(0 === zw(dw, ww).unlisted.length))
        }), (ww => {
          console.warn("Gift cards: loading the codes bought failed:", ww), xw || (Ow(!0), sw(!1))
        })), () => {
          xw = !0, clearTimeout(ww)
        }
      }), [Cw, dw]);
      const {
        bought: Mw,
        unlisted: nw
      } = zw(dw, null !== sw && void 0 !== sw ? sw : []), Vw = Mw.filter((ww => "active" === ww.status)).sort(((ww, dw) => dw.purchasedAt - ww.purchasedAt)), Iw = (vw ? dw : null === sw ? [] : nw).at(-1);
      return (0, Pw.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, Pw.jsx)("h2", {
          children: xw("giftCard:codesTitle")
        }), Vw.length > 0 && (0, Pw.jsx)("p", {
          className: "GiftCardCodesLead",
          children: xw("giftCard:codesLead")
        }), void 0 !== Iw && (0, Pw.jsxs)(Pw.Fragment, {
          children: [(0, Pw.jsx)(Yw.b, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, Pw.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, Pw.jsx)("span", {
              className: "SmallTextBold",
              children: xw("giftCard:orderReference")
            }), (0, Pw.jsx)(Jw.c, {
              text: Iw
            })]
          }), (0, Pw.jsx)(tw.f, {
            loading: Ww,
            onClick: () => {
              bw(Cw + 1)
            },
            children: xw("giftCard:checkAgain")
          })]
        }), Mw.length > 0 && (0, Pw.jsx)("ul", {
          className: "GiftCardCodeList",
          children: Mw.map((ww => (0, Pw.jsx)(ew, {
            card: ww
          }, ww.code)))
        }), Vw.length > 0 && (0, Pw.jsx)(qw, {
          cards: Vw
        })]
      })
    }
    var Fw = xw(39998),
      Zw = xw(2242),
      Xw = xw(2953),
      Bw = xw(4080),
      Lw = xw(5496),
      gw = xw(5493),
      wd = xw(5499),
      dd = xw(5718);
    const xd = 15e3,
      sd = new Map(Zw.b.map((ww => {
        const dw = Xw.l.findIndex((dw => {
          let {
            usdPrice: xw,
            amount: sw
          } = dw;
          return xw === ww.usdPrice && sw === ww.gems
        }));
        return -1 === dw && console.error(`Gift card ${ww.sku} matches no Store bundle, so draws the smallest's tile`), [ww.sku, Math.max(0, dw)]
      })));
    let Kd = null;

    function od() {
      return Kd ??= async function() {
        var ww;
        await kw.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: dw
        } = await (0, wd.getBillingClient)().getOfferings(Zw.f);
        return {
          packages: new Map((null !== (ww = null === dw || void 0 === dw ? void 0 : dw.packages) && void 0 !== ww ? ww : []).filter(gw.d).map((ww => [ww.productId, ww]))),
          waiverRequired: (0, rw.l)(null === dw || void 0 === dw ? void 0 : dw.hostDetails)
        }
      }().catch((ww => {
        throw Kd = null, ww
      })), Kd
    }

    function vd(ww, dw, xw, sw) {
      var Kw;
      return {
        definition: ww,
        tier: null !== (Kw = sd.get(ww.sku)) && void 0 !== Kw ? Kw : 0,
        bonusPercent: (0, Bw.b)({
          usdPrice: ww.usdPrice,
          amount: ww.gems
        }, sw),
        package: dw,
        price: xw
      }
    }
    var Od = xw(5461),
      Wd = xw(161);
    const Sd = {
      day: Wd.h,
      week: 7 * Wd.h
    };
    Wd.j;

    function Cd(ww, dw) {
      const xw = Sd[ww];
      return (Math.floor(dw / xw) + 1) * xw
    }
    var Hd = xw(5599),
      bd = xw(5556),
      md = xw(5615),
      Dd = xw(17),
      Yd = xw(1619);
    const td = 6e5;
    let cd = !1;

    function Md(ww) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: ww
        }
      }
    }

    function nd() {
      const ww = (0, md.b)(),
        [dw, xw] = (0, Hw.useState)(null),
        [sw, Kw] = (0, Hw.useState)([]),
        [ow, vw] = (0, Hw.useState)((() => cd)),
        [Ow] = (0, Hw.useState)((() => new Hd.e(wd.getBillingClient, wd.addPurchaseRecordOrTimerListener))),
        Ww = (0, Hw.useRef)(new Set),
        Sw = (0, Hw.useRef)(!1);

      function Cw(ww) {
        Kw((dw => dw.includes(ww) ? dw : [...dw, ww]))
      }(0, Hw.useEffect)((() => {
        Sw.current = !0;
        const ww = Ow.listen(),
          dw = Ww.current;
        return () => {
          Sw.current = !1, ww();
          for (const ww of dw) clearTimeout(ww);
          dw.clear()
        }
      }), [Ow]);
      const bw = void 0 !== (null === dw || void 0 === dw ? void 0 : dw.pendingIntentId);
      return {
        buyHeld: ww || bw,
        notice: dw,
        boughtIntentIds: sw,
        waiverRefused: ow,
        buy: async function(ww, dw) {
          xw(null), Dd.m.Mb("purchaseStarted", {
            product: ww.productId
          });
          const sw = await async function(ww, dw, xw, sw) {
            try {
              const {
                intentId: Kw
              } = await ww.purchasePackage(dw, {
                hostInput: {
                  source: "giftCardPage",
                  ...xw ? rw.j : {}
                },
                language: Yd.f.get().getCurrentLanguageCode(),
                onConfirmingPayment: sw
              });
              return {
                kind: "completed",
                intentId: Kw
              }
            } catch (Kw) {
              return (0, bd.n)(Kw, null)
            }
          }((0, wd.getBillingClient)(), ww, dw, (() => {
            xw(bd.i)
          }));
          switch (Dd.m.Mb("purchaseEnded", {
              outcome: sw.kind
            }), xw((0, bd.o)(sw, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: bd.e
              }
            })), sw.kind) {
            case "completed":
              Cw(sw.intentId);
              break;
            case "loginRequired":
              xw({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: ww
              } = sw, dw = "pending" === sw.kind;
              if (Ow.follow(ww, (() => {
                  xw((0, bd.x)(ww, null)), Cw(ww)
                }), (() => {
                  dw && xw((0, bd.x)(ww, Md(ww)))
                })), dw && Sw.current) {
                const dw = setTimeout((() => {
                  Ww.current.delete(dw), xw((0, bd.x)(ww, Md(ww)))
                }), td);
                Ww.current.add(dw)
              }
              break
            }
            case "failed": {
              if (sw.errorKey === Od.d.giftCardWaiverRequired) return cd = !0, vw(!0), xw(null), !0;
              const ww = function(ww) {
                const dw = (0, Od.c)(ww);
                if (void 0 === dw) return null;
                const {
                  window: xw,
                  openCheckouts: sw
                } = dw;
                return sw ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, uw.g)(Cd(xw, Date.now()))
                  }
                }
              }(sw.errorKey);
              null !== ww && xw(ww);
              break
            }
          }
          return !1
        }
      }
    }

    function Vd(ww) {
      const dw = Math.max(1, ww);
      return {
        "--gift-card-columns": dw,
        "--gift-card-phone-columns": 4 === dw ? 2 : dw
      }
    }

    function Id() {
      const {
        t: ww
      } = (0, Kw.I)(), {
        onSale: dw,
        cards: xw,
        waiverRequired: sw
      } = function() {
        var ww, dw, xw;
        const sw = null !== (ww = (0, Lw.h)().hidden) && void 0 !== ww && ww,
          [Kw, ow] = (0, Hw.useState)(null),
          [vw, Ow] = (0, Hw.useState)(!0),
          [Ww, Sw] = (0, Hw.useState)(0);
        (0, Hw.useEffect)((() => {
          let ww, dw = !1;
          return od().then((ww => {
            dw || (ow(ww), Ow(!1))
          }), (xw => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", xw), dw || (Ow(!1), ww = setTimeout((() => {
              Sw((ww => ww + 1))
            }), xd))
          })), () => {
            dw = !0, clearTimeout(ww)
          }
        }), [Ww]);
        const Cw = null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.packages) && void 0 !== dw ? dw : null,
          bw = null !== Cw && Cw.size > 0;
        let mw;
        return mw = bw ? Zw.b.flatMap((ww => {
          const dw = Cw.get(ww.sku);
          return dw ? [vd(ww, dw, (0, dd.e)(dw), sw)] : []
        })) : Zw.b.map((ww => vd(ww, null, vw ? null : (0, dd.i)(ww.usdPrice, "USD"), sw))), {
          onSale: bw,
          cards: mw,
          waiverRequired: null === (xw = null === Kw || void 0 === Kw ? void 0 : Kw.waiverRequired) || void 0 === xw || xw
        }
      }(), {
        buyHeld: ow,
        notice: vw,
        boughtIntentIds: Ow,
        waiverRefused: Ww,
        buy: Sw
      } = nd(), Cw = sw || Ww, [bw, Mw] = (0, Hw.useState)(null);
      if (Ow.length > 0) return (0, Pw.jsx)(Gw, {
        intentIds: Ow
      });
      return (0, Pw.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!dw && (0, Pw.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: ww("giftCard:comingSoon")
        }), (0, Pw.jsx)(Yw.b, {
          notice: vw,
          className: "SmallTextBold"
        }), (0, Pw.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: Vd(xw.length),
          children: xw.map((dw => {
            var xw, sw;
            const Kw = dw.definition.gems.toLocaleString(),
              vw = dw.package,
              Ow = ww("giftCard:buyLabel", {
                amount: Kw,
                price: null !== (xw = dw.price) && void 0 !== xw ? xw : "\u2026"
              }),
              Ww = null === vw || ow ? void 0 : () => {
                (ww => {
                  Cw ? Mw(ww) : Sw(ww.pkg, !1).then((dw => {
                    dw && Mw(ww)
                  }))
                })({
                  pkg: vw,
                  title: Ow
                })
              };
            return (0, Pw.jsx)(Dw.b, {
              bundle: {
                tier: dw.tier,
                amount: dw.definition.gems
              },
              bonusPercent: dw.bonusPercent,
              artUrl: (0, Fw.c)(dw.definition.gems),
              className: mw()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== Ww
              }),
              onClick: Ww,
              children: (0, Pw.jsx)(tw.m, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === vw,
                loading: ow,
                ariaLabel: Ow,
                onClick: ww => {
                  ww.stopPropagation(), null === Ww || void 0 === Ww || Ww()
                },
                children: null !== (sw = dw.price) && void 0 !== sw ? sw : (0, Pw.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, dw.definition.sku)
          }))
        }), null !== bw && (0, Pw.jsx)(Ew, {
          title: bw.title,
          close: () => {
            Mw(null)
          },
          onContinue: () => {
            Mw(null), Sw(bw.pkg, !0)
          }
        }, bw.pkg.productId)]
      })
    }
    var Nd = xw(4923),
      Pd = xw(3179);
    const yd = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function Ed() {
      const {
        t: ww
      } = (0, Kw.I)(), [dw, xw] = (0, Hw.useState)(!1);
      return (0, Pw.jsxs)(Pw.Fragment, {
        children: [(0, Pw.jsx)(Pd.b, {
          onClick: () => {
            xw(!0)
          },
          children: ww("giftCard:termsTitle")
        }), dw && (0, Pw.jsx)(yw, {
          close: () => {
            xw(!1)
          },
          children: (0, Pw.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, Pw.jsx)(nw.d, {
              children: ww("giftCard:termsTitle")
            }), (0, Pw.jsx)("ul", {
              children: yd.map((dw => (0, Pw.jsx)("li", {
                children: ww(dw)
              }, dw)))
            })]
          })
        })]
      })
    }
    const fd = ["giftCard:what1", "giftCard:what2"],
      Jd = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function pd() {
      const {
        t: ww
      } = (0, Kw.I)();
      return (0, Nd.p)() ? (0, Pw.jsxs)(Ow.c, {
        children: [(0, Pw.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, Pw.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Pw.jsx)("h1", {
              className: "FullyFancyText",
              children: ww("giftCard:heading")
            }), (0, Pw.jsx)("p", {
              className: "SmallTextBold",
              children: ww("giftCard:subline")
            })]
          }), (0, Pw.jsx)(Id, {}), (0, Pw.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, Pw.jsxs)("section", {
              children: [(0, Pw.jsx)(Sw.d, {
                title: ww("giftCard:whatTitle")
              }), (0, Pw.jsx)("p", {
                className: "GiftCardPageLead",
                children: ww("giftCard:whatLead")
              }), (0, Pw.jsxs)("ul", {
                children: [fd.map((dw => (0, Pw.jsx)("li", {
                  children: ww(dw)
                }, dw))), (0, Pw.jsx)(Td, {})]
              })]
            }), (0, Pw.jsxs)("section", {
              children: [(0, Pw.jsx)(Sw.d, {
                title: ww("giftCard:redeemTitle")
              }), (0, Pw.jsx)("ol", {
                children: Jd.map((dw => (0, Pw.jsx)("li", {
                  children: ww(dw)
                }, dw)))
              }), (0, Pw.jsx)(Ww.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: sw.i,
                children: ww("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, Pw.jsxs)("section", {
            children: [(0, Pw.jsx)(Sw.d, {
              title: ww("giftCard:missingCodeTitle")
            }), (0, Pw.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: ww("giftCard:missingCodeText")
            })]
          }), (0, Pw.jsxs)(Cw.e, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, Pw.jsx)("h2", {
              children: ww("giftCard:scamTitle")
            }), (0, Pw.jsx)("p", {
              children: ww("giftCard:scamText")
            })]
          }), (0, Pw.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, Pw.jsx)(Ed, {}), (0, Pw.jsx)(Ww.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: ww("homePage:termsOfService")
            }), (0, Pw.jsx)(Ww.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: ww("homePage:privacyPolicy")
            })]
          })]
        }), (0, Pw.jsx)(vw.b, {})]
      }) : (0, Pw.jsx)(Ow.c, {
        children: (0, Pw.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, Pw.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Pw.jsx)("h1", {
              className: "FullyFancyText",
              children: ww("giftCard:heading")
            }), (0, Pw.jsx)("p", {
              className: "SmallTextBold",
              children: ww("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function Td() {
      const {
        t: ww
      } = (0, Kw.I)();
      return null === (0, ow.f)() ? null : (0, Pw.jsx)("li", {
        children: ww("giftCard:what3")
      })
    }
  },
  39998: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw,
      d: () => Cw
    });
    const sw = xw.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Kw = xw.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      ow = xw.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      vw = xw.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      Ow = xw.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Ww = new Map([
        [2100, sw],
        [5250, ow],
        [11e3, vw],
        [22e3, Ow]
      ]);

    function Sw(ww) {
      return Ww.get(ww)
    }
    const Cw = Kw
  },
  39735: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      g: () => Kw,
      i: () => Ow
    });
    var sw = xw(39729);

    function Kw(ww) {
      return new Date(ww).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function ow(ww) {
      const dw = new Date(ww);
      return dw.toDateString() === (new Date).toDateString() ? dw.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : Kw(ww)
    }

    function vw(ww, dw) {
      switch (dw.reason) {
        case "notYetRedeemable":
          return ww("giftCardRedeem:notYetRedeemable", {
            time: Kw(dw.redeemableAt)
          });
        case "verifyHuman":
          return ww("accountRecovery:verifyHuman");
        case "tooFast":
          return ww(sw.h);
        case "rateLimited":
        case "dailyLimit":
          return ww(`giftCardRedeem:${dw.reason}`, {
            time: ow(dw.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return ww(`giftCardRedeem:${dw.reason}`)
      }
    }

    function Ow(ww) {
      return "invalid" === ww.reason || "notYetRedeemable" === ww.reason
    }
  },
  39995: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    var sw = xw(1446);

    function Kw(ww) {
      let {
        title: dw
      } = ww;
      return (0, sw.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, sw.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: dw
        })
      })
    }
  },
  39749: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww
    });
    var sw = xw(6096),
      Kw = xw(1567),
      ow = xw(6129),
      vw = xw(2053),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        text: dw,
        shareLabel: xw
      } = ww;
      const {
        t: Ww
      } = (0, Kw.I)(), [Sw, Cw] = (0, ow.k)(), Hw = void 0 !== xw && (0, ow.f)();
      return (0, Ow.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Ow.jsx)("div", {
          className: "CopyTextRowText",
          children: dw
        }), (0, Ow.jsx)(vw.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            Hw ? (0, ow.j)(dw, {
              useShareSheet: !0,
              onOutcome: ww => {
                "copied" === ww && Cw()
              }
            }) : (0, sw.g)(dw).then(Cw, (ww => {
              console.error("Failed to copy text:", ww)
            }))
          },
          disabled: Sw,
          children: Sw ? Ww("general:copied") : Hw ? xw : Ww("general:copy")
        })]
      })
    }
  },
  40096: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(66);

    function Kw(ww, dw) {
      (0, sw.useLayoutEffect)((() => {
        if (!dw) return;
        const xw = document.documentElement.classList;
        return xw.add(ww), () => {
          xw.remove(ww)
        }
      }), [ww, dw])
    }
  },
  39729: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      f: () => sw,
      h: () => ow,
      j: () => Ow,
      l: () => vw
    });
    const sw = "/index/gift-cards/redeem",
      Kw = "/index/gift-cards/purchased",
      ow = "giftCardRedeem:tooFast";

    function vw(ww) {
      return "notRequired" !== (null === ww || void 0 === ww ? void 0 : ww.cancellationWaiver)
    }
    const Ow = {
      cancellationWaiver: "1"
    }
  },
  39737: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      e: () => Ow,
      g: () => vw
    });
    const sw = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      Kw = 16,
      ow = 4;

    function vw(ww) {
      const dw = ww.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (dw.length !== Kw) return null;
      for (const xw of dw)
        if (!sw.includes(xw)) return null;
      return dw
    }

    function Ow(ww) {
      const dw = [];
      for (let xw = 0; xw < ww.length; xw += ow) dw.push(ww.slice(xw, xw + ow));
      return dw.join("-")
    }
  },
  43215: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);