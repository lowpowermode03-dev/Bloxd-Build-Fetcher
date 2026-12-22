export const id = 284;
export const ids = [284];
export const modules = {
  42750: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Rm
    });
    Gk(42759);
    var Qk = Gk(2063),
      hk = Gk(1424),
      ck = Gk(7291),
      xk = Gk(6134),
      Hk = Gk(1976),
      Jk = Gk(39234),
      dk = Gk(1500),
      Zk = (Gk(5021), Gk(68)),
      jk = Gk(1291),
      Mk = Gk.n(jk),
      nk = Gk(5036),
      ek = Gk(5044),
      Xk = Gk(1913),
      Uk = Gk(6769),
      gk = Gk(1533),
      lk = Gk(87),
      pk = Gk(1762),
      qk = Gk(1322);

    function Ck(kk) {
      let {
        close: mk,
        children: Gk
      } = kk;
      return (0, lk.createPortal)((0, qk.jsx)(pk.e, {
        close: mk,
        body: Gk
      }), document.body)
    }

    function Rk(kk) {
      let {
        title: mk,
        close: Gk,
        onContinue: Qk
      } = kk;
      const {
        t: ck
      } = (0, hk.F)(), [xk, Hk] = (0, Zk.useState)(!1);
      return (0, qk.jsx)(Ck, {
        close: Gk,
        children: (0, qk.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, qk.jsx)(gk.d, {
            children: mk
          }), (0, qk.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, qk.jsx)(Uk.d, {
              checked: xk,
              onChange: kk => {
                Hk(kk.target.checked)
              }
            }), ck("giftCard:consent")]
          }), (0, qk.jsx)(Xk.k, {
            className: "GiftCardCheckoutContinue",
            disabled: !xk,
            onClick: Qk,
            children: ck("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var Pk = Gk(38992),
      Lk = Gk(39004),
      ik = Gk(5296),
      Ik = Gk(2214),
      Tk = Gk(39338);
    const vk = 40,
      Sk = 200,
      uk = "GiftCardPrinting";

    function Dk(kk) {
      let {
        card: mk,
        to: Gk,
        from: Qk,
        message: ck
      } = kk;
      const {
        t: xk
      } = (0, hk.F)();
      return (0, qk.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, qk.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== Gk && (0, qk.jsx)("div", {
          children: xk("giftCard:printCardTo", {
            name: Gk
          })
        }), (0, qk.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: xk("giftCard:codeGems", {
            gems: mk.gems.toLocaleString()
          })
        }), "" !== ck && (0, qk.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: ck
        }), "" !== Qk && (0, qk.jsx)("div", {
          children: xk("giftCard:printCardFrom", {
            name: Qk
          })
        }), (0, qk.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, Pk.e)(mk.code)
        }), (0, qk.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: xk("giftCard:printCardRedeem")
        })]
      })
    }

    function ak(kk) {
      var mk;
      let {
        cards: Gk
      } = kk;
      const {
        t: Qk
      } = (0, hk.F)(), [ck, xk] = (0, Zk.useState)(Gk[0].code), [Hk, Jk] = (0, Zk.useState)(""), [dk, jk] = (0, Zk.useState)(""), [Mk, nk] = (0, Zk.useState)(""), ek = null !== (mk = Gk.find((kk => kk.code === ck))) && void 0 !== mk ? mk : Gk[0];
      (0, Tk.e)(uk, !0);
      const Uk = kk => `${Qk("giftCard:codeGems",{gems:kk.gems.toLocaleString()})} \xb7 ${(0,Pk.e)(kk.code)}`,
        gk = {
          card: ek,
          to: Hk,
          from: dk,
          message: Mk
        };
      return (0, qk.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, qk.jsx)("h2", {
          children: Qk("giftCard:printTitle")
        }), (0, qk.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [Gk.length > 1 && (0, qk.jsx)(ik.b, {
            options: Gk.map((kk => ({
              value: kk.code,
              label: Uk(kk)
            }))),
            value: ek.code,
            onChange: kk => {
              xk(kk.value)
            },
            keyboard: !0,
            ariaLabel: `${Qk("giftCard:printPick")}: ${Uk(ek)}`
          }), (0, qk.jsx)(Ik.d, {
            placeholderText: Qk("giftCard:printTo"),
            ariaLabel: Qk("giftCard:printTo"),
            maxLength: vk,
            onValueChange: Jk
          }), (0, qk.jsx)(Ik.d, {
            placeholderText: Qk("giftCard:printFrom"),
            ariaLabel: Qk("giftCard:printFrom"),
            maxLength: vk,
            onValueChange: jk
          }), (0, qk.jsx)(Ik.d, {
            placeholderText: Qk("giftCard:printMessage"),
            ariaLabel: Qk("giftCard:printMessage"),
            maxLength: Sk,
            useTextarea: !0,
            onValueChange: nk
          })]
        }), (0, qk.jsx)(Dk, {
          ...gk
        }), (0, lk.createPortal)((0, qk.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, qk.jsx)(Dk, {
            ...gk
          })
        }), document.body), (0, qk.jsx)(Xk.k, {
          onClick: () => {
            window.print()
          },
          children: Qk("giftCard:print")
        })]
      })
    }
    var wk = Gk(38989),
      Ek = Gk(38980),
      Yk = Gk(1439),
      Ok = Gk(1362);
    const Kk = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      bk = [3e3, 6e3, 12e3, 24e3];

    function tk(kk, mk) {
      const Gk = mk.filter((mk => void 0 !== mk.intentId && kk.includes(mk.intentId))),
        Qk = new Set(Gk.map((kk => kk.intentId)));
      return {
        bought: Gk,
        unlisted: kk.filter((kk => !Qk.has(kk)))
      }
    }

    function Bk(kk) {
      let {
        card: mk
      } = kk;
      const {
        t: Gk
      } = (0, hk.F)(), Qk = mk.gems.toLocaleString();
      return (0, qk.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, qk.jsx)("span", {
          className: "SmallTextBold",
          children: Gk("giftCard:codeGems", {
            gems: Qk
          })
        }), "active" === mk.status ? (0, qk.jsx)(Lk.c, {
          text: (0, Pk.e)(mk.code)
        }) : (0, qk.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: Gk(Kk[mk.status])
        }), "active" === mk.status && mk.redeemableAt > Date.now() && (0, qk.jsx)("span", {
          className: "GiftCardCodeWait",
          children: Gk("giftCard:redeemableFrom", {
            time: (0, wk.h)(mk.redeemableAt)
          })
        })]
      })
    }

    function Nk(kk) {
      let {
        intentIds: mk
      } = kk;
      const {
        t: Gk
      } = (0, hk.F)(), [Qk, ck] = (0, Zk.useState)(null), [xk, Hk] = (0, Zk.useState)(!1), [Jk, dk] = (0, Zk.useState)(!0), [jk, Mk] = (0, Zk.useState)(0), [nk, Uk] = (0, Zk.useState)(mk);
      nk !== mk && (Uk(mk), Mk(0)), (0, Zk.useEffect)((() => {
        let kk, Gk = !1;
        dk(!0);
        const Qk = mk => {
          dk(!1);
          const Gk = bk[jk];
          mk || void 0 === Gk || (kk = setTimeout((() => {
            Mk(jk + 1)
          }), Gk))
        };
        return async function() {
          return (await (0, Ok.postJsonWithMetricsCookiesAndJsonResponse)(`${Yk.clientSideServerUrls.indexUrl}${Ek.c}`, {}, {
            retries: 1
          })).cards
        }().then((kk => {
          Gk || (ck(kk), Hk(!1), Qk(0 === tk(mk, kk).unlisted.length))
        }), (kk => {
          console.warn("Gift cards: loading the codes bought failed:", kk), Gk || (Hk(!0), Qk(!1))
        })), () => {
          Gk = !0, clearTimeout(kk)
        }
      }), [jk, mk]);
      const {
        bought: gk,
        unlisted: lk
      } = tk(mk, null !== Qk && void 0 !== Qk ? Qk : []), pk = gk.filter((kk => "active" === kk.status)).sort(((kk, mk) => mk.purchasedAt - kk.purchasedAt)), Ck = (xk ? mk : null === Qk ? [] : lk).at(-1);
      return (0, qk.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, qk.jsx)("h2", {
          children: Gk("giftCard:codesTitle")
        }), pk.length > 0 && (0, qk.jsx)("p", {
          className: "GiftCardCodesLead",
          children: Gk("giftCard:codesLead")
        }), void 0 !== Ck && (0, qk.jsxs)(qk.Fragment, {
          children: [(0, qk.jsx)(ek.c, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, qk.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, qk.jsx)("span", {
              className: "SmallTextBold",
              children: Gk("giftCard:orderReference")
            }), (0, qk.jsx)(Lk.c, {
              text: Ck
            })]
          }), (0, qk.jsx)(Xk.d, {
            loading: Jk,
            onClick: () => {
              Mk(jk + 1)
            },
            children: Gk("giftCard:checkAgain")
          })]
        }), gk.length > 0 && (0, qk.jsx)("ul", {
          className: "GiftCardCodeList",
          children: gk.map((kk => (0, qk.jsx)(Bk, {
            card: kk
          }, kk.code)))
        }), pk.length > 0 && (0, qk.jsx)(ak, {
          cards: pk
        })]
      })
    }
    var Wk = Gk(39236),
      Vk = Gk(2058),
      zk = Gk(2714),
      Ak = Gk(4738),
      yk = Gk(4747),
      Fk = Gk(5012);
    const fk = 15e3,
      rk = new Map(Vk.b.map((kk => {
        const mk = zk.h.findIndex((mk => {
          let {
            usdPrice: Gk,
            amount: Qk
          } = mk;
          return Gk === kk.usdPrice && Qk === kk.gems
        }));
        return -1 === mk && console.error(`Gift card ${kk.sku} matches no Store bundle, so draws the smallest's tile`), [kk.sku, Math.max(0, mk)]
      })));
    let sk = null;

    function km() {
      return sk ??= async function() {
        var kk;
        await Ok.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: mk
        } = await (0, yk.getBillingClient)().getOfferings(Vk.c);
        return {
          packages: new Map((null !== (kk = null === mk || void 0 === mk ? void 0 : mk.packages) && void 0 !== kk ? kk : []).filter(Ak.f).map((kk => [kk.productId, kk]))),
          waiverRequired: (0, Ek.n)(null === mk || void 0 === mk ? void 0 : mk.hostDetails)
        }
      }().catch((kk => {
        throw sk = null, kk
      })), sk
    }

    function mm(kk, mk, Gk) {
      var Qk;
      return {
        definition: kk,
        tier: null !== (Qk = rk.get(kk.sku)) && void 0 !== Qk ? Qk : 0,
        bonusPercent: (0, zk.e)(kk.usdPrice, kk.gems),
        package: mk,
        price: Gk
      }
    }
    var Gm = Gk(4719),
      Qm = Gk(450);
    const hm = {
      day: Qm.h,
      week: 7 * Qm.h
    };
    Qm.j;

    function cm(kk, mk) {
      const Gk = hm[kk];
      return (Math.floor(mk / Gk) + 1) * Gk
    }
    var xm = Gk(4845),
      Hm = Gk(4797),
      Jm = Gk(4864),
      dm = Gk(27),
      Zm = Gk(1480);
    const jm = 6e5;
    let Mm = !1;

    function nm(kk) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: kk
        }
      }
    }

    function em() {
      const kk = (0, Jm.c)(),
        [mk, Gk] = (0, Zk.useState)(null),
        [Qk, hk] = (0, Zk.useState)([]),
        [ck, xk] = (0, Zk.useState)((() => Mm)),
        [Hk] = (0, Zk.useState)((() => new xm.c(yk.getBillingClient, yk.addPurchaseRecordOrTimerListener))),
        Jk = (0, Zk.useRef)(new Set),
        dk = (0, Zk.useRef)(!1);

      function jk(kk) {
        hk((mk => mk.includes(kk) ? mk : [...mk, kk]))
      }(0, Zk.useEffect)((() => {
        dk.current = !0;
        const kk = Hk.listen(),
          mk = Jk.current;
        return () => {
          dk.current = !1, kk();
          for (const kk of mk) clearTimeout(kk);
          mk.clear()
        }
      }), [Hk]);
      const Mk = void 0 !== (null === mk || void 0 === mk ? void 0 : mk.pendingIntentId);
      return {
        buyHeld: kk || Mk,
        notice: mk,
        boughtIntentIds: Qk,
        waiverRefused: ck,
        buy: async function(kk, mk) {
          Gk(null), dm.l.Ij("purchaseStarted", {
            product: kk.productId
          });
          const Qk = await async function(kk, mk, Gk, Qk) {
            try {
              const {
                intentId: hk
              } = await kk.purchasePackage(mk, {
                hostInput: {
                  source: "giftCardPage",
                  ...Gk ? Ek.l : {}
                },
                language: Zm.e.get().getCurrentLanguageCode(),
                onConfirmingPayment: Qk
              });
              return {
                kind: "completed",
                intentId: hk
              }
            } catch (hk) {
              return (0, Hm.g)(hk, null)
            }
          }((0, yk.getBillingClient)(), kk, mk, (() => {
            Gk(Hm.c)
          }));
          switch (dm.l.Ij("purchaseEnded", {
              outcome: Qk.kind
            }), Gk((0, Hm.k)(Qk, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: Hm.b
              }
            })), Qk.kind) {
            case "completed":
              jk(Qk.intentId);
              break;
            case "loginRequired":
              Gk({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: kk
              } = Qk, mk = "pending" === Qk.kind;
              if (Hk.follow(kk, (() => {
                  Gk((0, Hm.o)(kk, null)), jk(kk)
                }), (() => {
                  mk && Gk((0, Hm.o)(kk, nm(kk)))
                })), mk && dk.current) {
                const mk = setTimeout((() => {
                  Jk.current.delete(mk), Gk((0, Hm.o)(kk, nm(kk)))
                }), jm);
                Jk.current.add(mk)
              }
              break
            }
            case "failed": {
              if (Qk.errorKey === Gm.g.giftCardWaiverRequired) return Mm = !0, xk(!0), Gk(null), !0;
              const kk = function(kk) {
                const mk = (0, Gm.e)(kk);
                if (void 0 === mk) return null;
                const {
                  window: Gk,
                  openCheckouts: Qk
                } = mk;
                return Qk ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, wk.h)(cm(Gk, Date.now()))
                  }
                }
              }(Qk.errorKey);
              null !== kk && Gk(kk);
              break
            }
          }
          return !1
        }
      }
    }

    function Xm(kk) {
      const mk = Math.max(1, kk);
      return {
        "--gift-card-columns": mk,
        "--gift-card-phone-columns": 4 === mk ? 2 : mk
      }
    }

    function Um() {
      const {
        t: kk
      } = (0, hk.F)(), {
        onSale: mk,
        cards: Gk,
        waiverRequired: Qk
      } = function() {
        var kk, mk;
        const [Gk, Qk] = (0, Zk.useState)(null), [hk, ck] = (0, Zk.useState)(!0), [xk, Hk] = (0, Zk.useState)(0);
        (0, Zk.useEffect)((() => {
          let kk, mk = !1;
          return km().then((kk => {
            mk || (Qk(kk), ck(!1))
          }), (Gk => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Gk), mk || (ck(!1), kk = setTimeout((() => {
              Hk((kk => kk + 1))
            }), fk))
          })), () => {
            mk = !0, clearTimeout(kk)
          }
        }), [xk]);
        const Jk = null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.packages) && void 0 !== kk ? kk : null,
          dk = null !== Jk && Jk.size > 0;
        let jk;
        return jk = dk ? Vk.b.flatMap((kk => {
          const mk = Jk.get(kk.sku);
          return mk ? [mm(kk, mk, (0, Fk.i)(mk))] : []
        })) : Vk.b.map((kk => mm(kk, null, hk ? null : (0, Fk.k)(kk.usdPrice, "USD")))), {
          onSale: dk,
          cards: jk,
          waiverRequired: null === (mk = null === Gk || void 0 === Gk ? void 0 : Gk.waiverRequired) || void 0 === mk || mk
        }
      }(), {
        buyHeld: ck,
        notice: xk,
        boughtIntentIds: Hk,
        waiverRefused: Jk,
        buy: dk
      } = em(), jk = Qk || Jk, [Uk, gk] = (0, Zk.useState)(null);
      if (Hk.length > 0) return (0, qk.jsx)(Nk, {
        intentIds: Hk
      });
      return (0, qk.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!mk && (0, qk.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: kk("giftCard:comingSoon")
        }), (0, qk.jsx)(ek.c, {
          notice: xk,
          className: "SmallTextBold"
        }), (0, qk.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: Xm(Gk.length),
          children: Gk.map((mk => {
            var Gk, Qk;
            const hk = mk.definition.gems.toLocaleString(),
              xk = mk.package,
              Hk = kk("giftCard:buyLabel", {
                amount: hk,
                price: null !== (Gk = mk.price) && void 0 !== Gk ? Gk : "\u2026"
              }),
              Jk = null === xk || ck ? void 0 : () => {
                (kk => {
                  jk ? gk(kk) : dk(kk.pkg, !1).then((mk => {
                    mk && gk(kk)
                  }))
                })({
                  pkg: xk,
                  title: Hk
                })
              };
            return (0, qk.jsx)(nk.b, {
              bundle: {
                tier: mk.tier,
                amount: mk.definition.gems
              },
              bonusPercent: mk.bonusPercent,
              artUrl: (0, Wk.b)(mk.definition.gems),
              className: Mk()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== Jk
              }),
              onClick: Jk,
              children: (0, qk.jsx)(Xk.k, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === xk,
                loading: ck,
                ariaLabel: Hk,
                onClick: kk => {
                  kk.stopPropagation(), null === Jk || void 0 === Jk || Jk()
                },
                children: null !== (Qk = mk.price) && void 0 !== Qk ? Qk : (0, qk.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, mk.definition.sku)
          }))
        }), null !== Uk && (0, qk.jsx)(Rk, {
          title: Uk.title,
          close: () => {
            gk(null)
          },
          onContinue: () => {
            gk(null), dk(Uk.pkg, !0)
          }
        }, Uk.pkg.productId)]
      })
    }
    var gm = Gk(4176),
      lm = Gk(2948);
    const pm = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function qm() {
      const {
        t: kk
      } = (0, hk.F)(), [mk, Gk] = (0, Zk.useState)(!1);
      return (0, qk.jsxs)(qk.Fragment, {
        children: [(0, qk.jsx)(lm.b, {
          onClick: () => {
            Gk(!0)
          },
          children: kk("giftCard:termsTitle")
        }), mk && (0, qk.jsx)(Ck, {
          close: () => {
            Gk(!1)
          },
          children: (0, qk.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, qk.jsx)(gk.d, {
              children: kk("giftCard:termsTitle")
            }), (0, qk.jsx)("ul", {
              children: pm.map((mk => (0, qk.jsx)("li", {
                children: kk(mk)
              }, mk)))
            })]
          })
        })]
      })
    }
    const Cm = ["giftCard:what1", "giftCard:what2", "giftCard:what3"],
      om = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function Rm() {
      const {
        t: kk
      } = (0, hk.F)();
      return (0, gm.o)() ? (0, qk.jsxs)(ck.d, {
        children: [(0, qk.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, qk.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, qk.jsx)("h1", {
              className: "FullyFancyText",
              children: kk("giftCard:heading")
            }), (0, qk.jsx)("p", {
              className: "SmallTextBold",
              children: kk("giftCard:subline")
            })]
          }), (0, qk.jsx)(Um, {}), (0, qk.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, qk.jsxs)("section", {
              children: [(0, qk.jsx)(Jk.d, {
                title: kk("giftCard:whatTitle")
              }), (0, qk.jsx)("p", {
                className: "GiftCardPageLead",
                children: kk("giftCard:whatLead")
              }), (0, qk.jsx)("ul", {
                children: Cm.map((mk => (0, qk.jsx)("li", {
                  children: kk(mk)
                }, mk)))
              })]
            }), (0, qk.jsxs)("section", {
              children: [(0, qk.jsx)(Jk.d, {
                title: kk("giftCard:redeemTitle")
              }), (0, qk.jsx)("ol", {
                children: om.map((mk => (0, qk.jsx)("li", {
                  children: kk(mk)
                }, mk)))
              }), (0, qk.jsx)(Hk.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: Qk.h,
                children: kk("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, qk.jsxs)("section", {
            children: [(0, qk.jsx)(Jk.d, {
              title: kk("giftCard:missingCodeTitle")
            }), (0, qk.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: kk("giftCard:missingCodeText")
            })]
          }), (0, qk.jsxs)(dk.c, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, qk.jsx)("h2", {
              children: kk("giftCard:scamTitle")
            }), (0, qk.jsx)("p", {
              children: kk("giftCard:scamText")
            })]
          }), (0, qk.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, qk.jsx)(qm, {}), (0, qk.jsx)(Hk.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: kk("homePage:termsOfService")
            }), (0, qk.jsx)(Hk.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: kk("homePage:privacyPolicy")
            })]
          })]
        }), (0, qk.jsx)(xk.c, {})]
      }) : (0, qk.jsx)(ck.d, {
        children: (0, qk.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, qk.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, qk.jsx)("h1", {
              className: "FullyFancyText",
              children: kk("giftCard:heading")
            }), (0, qk.jsx)("p", {
              className: "SmallTextBold",
              children: kk("giftCard:notSoldHere")
            })]
          })
        })
      })
    }
  },
  39236: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      e: () => Zk
    });
    const Qk = Gk.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      hk = Gk.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      ck = Gk.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      xk = Gk.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      Hk = Gk.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Jk = new Map([
        [2100, Qk],
        [5250, ck],
        [11e3, xk],
        [22e3, Hk]
      ]);

    function dk(kk) {
      return Jk.get(kk)
    }
    const Zk = hk
  },
  38989: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      h: () => hk,
      j: () => Hk
    });
    var Qk = Gk(38980);

    function hk(kk) {
      return new Date(kk).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function ck(kk) {
      const mk = new Date(kk);
      return mk.toDateString() === (new Date).toDateString() ? mk.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : hk(kk)
    }

    function xk(kk, mk) {
      switch (mk.reason) {
        case "notYetRedeemable":
          return kk("giftCardRedeem:notYetRedeemable", {
            time: hk(mk.redeemableAt)
          });
        case "verifyHuman":
          return kk("accountRecovery:verifyHuman");
        case "tooFast":
          return kk(Qk.h);
        case "rateLimited":
        case "dailyLimit":
          return kk(`giftCardRedeem:${mk.reason}`, {
            time: ck(mk.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return kk(`giftCardRedeem:${mk.reason}`)
      }
    }

    function Hk(kk) {
      return "invalid" === kk.reason || "notYetRedeemable" === kk.reason
    }
  },
  39234: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(1322);

    function hk(kk) {
      let {
        title: mk
      } = kk;
      return (0, Qk.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Qk.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: mk
        })
      })
    }
  },
  39004: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk
    });
    var Qk = Gk(5436),
      hk = Gk(1424),
      ck = Gk(5482),
      xk = Gk(1913),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        text: mk,
        shareLabel: Gk
      } = kk;
      const {
        t: Jk
      } = (0, hk.F)(), [dk, Zk] = (0, ck.m)(), jk = void 0 !== Gk && (0, ck.i)();
      return (0, Hk.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Hk.jsx)("div", {
          className: "CopyTextRowText",
          children: mk
        }), (0, Hk.jsx)(xk.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            jk ? (0, ck.k)(mk, {
              useShareSheet: !0,
              onOutcome: kk => {
                "copied" === kk && Zk()
              }
            }) : ((0, Qk.g)(mk).catch((kk => {
              console.error("Failed to copy text:", kk)
            })), Zk())
          },
          disabled: dk,
          children: dk ? Jk("general:copied") : jk ? Gk : Jk("general:copy")
        })]
      })
    }
  },
  39338: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk
    });
    var Qk = Gk(68);

    function hk(kk, mk) {
      (0, Qk.useLayoutEffect)((() => {
        if (!mk) return;
        const Gk = document.documentElement.classList;
        return Gk.add(kk), () => {
          Gk.remove(kk)
        }
      }), [kk, mk])
    }
  },
  38980: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      g: () => Qk,
      h: () => ck,
      l: () => Hk,
      n: () => xk
    });
    const Qk = "/index/gift-cards/redeem",
      hk = "/index/gift-cards/purchased",
      ck = "giftCardRedeem:tooFast";

    function xk(kk) {
      return "notRequired" !== (null === kk || void 0 === kk ? void 0 : kk.cancellationWaiver)
    }
    const Hk = {
      cancellationWaiver: "1"
    }
  },
  38992: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      e: () => Hk,
      i: () => xk
    });
    const Qk = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      hk = 16,
      ck = 4;

    function xk(kk) {
      const mk = kk.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (mk.length !== hk) return null;
      for (const Gk of mk)
        if (!Qk.includes(Gk)) return null;
      return mk
    }

    function Hk(kk) {
      const mk = [];
      for (let Gk = 0; Gk < kk.length; Gk += ck) mk.push(kk.slice(Gk, Gk + ck));
      return mk.join("-")
    }
  },
  42759: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);