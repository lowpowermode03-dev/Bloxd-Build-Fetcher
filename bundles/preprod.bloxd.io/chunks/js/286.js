export const id = 286;
export const ids = [286];
export const modules = {
  42706: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => hu
    });
    Ui(42712);
    var ei = Ui(2128),
      Ri = Ui(1470),
      Wi = Ui(5476),
      mi = Ui(6462),
      li = Ui(7566),
      Gi = Ui(2013),
      Ii = Ui(39401),
      vi = Ui(1557),
      Si = (Ui(5283), Ui(80)),
      Pi = Ui(1320),
      Di = Ui.n(Pi),
      Zi = Ui(5294),
      Xi = Ui(5312),
      Qi = Ui(1939),
      zi = Ui(7103),
      Yi = Ui(1590),
      di = Ui(96),
      si = Ui(1807),
      Oi = Ui(1366);

    function ti(ii) {
      let {
        close: ui,
        children: Ui
      } = ii;
      return (0, di.createPortal)((0, Oi.jsx)(si.c, {
        close: ui,
        body: Ui
      }), document.body)
    }

    function Ti(ii) {
      let {
        title: ui,
        close: Ui,
        onContinue: ei
      } = ii;
      const {
        t: Wi
      } = (0, Ri.H)(), [mi, li] = (0, Si.useState)(!1);
      return (0, Oi.jsx)(ti, {
        close: Ui,
        children: (0, Oi.jsxs)("div", {
          className: "GiftCardCheckoutStep",
          children: [(0, Oi.jsx)(Yi.c, {
            children: ui
          }), (0, Oi.jsxs)("label", {
            className: "GiftCardConsent",
            children: [(0, Oi.jsx)(zi.d, {
              checked: mi,
              onChange: ii => {
                li(ii.target.checked)
              }
            }), Wi("giftCard:consent")]
          }), (0, Oi.jsx)(Qi.j, {
            className: "GiftCardCheckoutContinue",
            disabled: !mi,
            onClick: ei,
            children: Wi("giftCard:continueToCheckout")
          })]
        })
      })
    }
    var qi = Ui(39166),
      gi = Ui(39175),
      ri = Ui(5583),
      ki = Ui(2304),
      ji = Ui(39508);
    const ni = 40,
      Vi = 200,
      Hi = "GiftCardPrinting";

    function Ei(ii) {
      let {
        card: ui,
        to: Ui,
        from: ei,
        message: Wi
      } = ii;
      const {
        t: mi
      } = (0, Ri.H)();
      return (0, Oi.jsxs)("div", {
        className: "GiftCardPrintCard",
        children: [(0, Oi.jsx)("div", {
          className: "GiftCardPrintCardBrand",
          children: "bloxd.io"
        }), "" !== Ui && (0, Oi.jsx)("div", {
          children: mi("giftCard:printCardTo", {
            name: Ui
          })
        }), (0, Oi.jsx)("div", {
          className: "GiftCardPrintCardGems",
          children: mi("giftCard:codeGems", {
            gems: ui.gems.toLocaleString()
          })
        }), "" !== Wi && (0, Oi.jsx)("p", {
          className: "GiftCardPrintCardMessage",
          children: Wi
        }), "" !== ei && (0, Oi.jsx)("div", {
          children: mi("giftCard:printCardFrom", {
            name: ei
          })
        }), (0, Oi.jsx)("div", {
          className: "GiftCardPrintCardCode",
          children: (0, qi.f)(ui.code)
        }), (0, Oi.jsx)("div", {
          className: "GiftCardPrintCardRedeem",
          children: mi("giftCard:printCardRedeem")
        })]
      })
    }

    function fi(ii) {
      var ui;
      let {
        cards: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ri.H)(), [Wi, mi] = (0, Si.useState)(Ui[0].code), [li, Gi] = (0, Si.useState)(""), [Ii, vi] = (0, Si.useState)(""), [Pi, Di] = (0, Si.useState)(""), Zi = null !== (ui = Ui.find((ii => ii.code === Wi))) && void 0 !== ui ? ui : Ui[0];
      (0, ji.d)(Hi, !0);
      const Xi = ii => `${ei("giftCard:codeGems",{gems:ii.gems.toLocaleString()})} \xb7 ${(0,qi.f)(ii.code)}`,
        zi = {
          card: Zi,
          to: li,
          from: Ii,
          message: Pi
        };
      return (0, Oi.jsxs)("div", {
        className: "GiftCardPrint",
        children: [(0, Oi.jsx)("h2", {
          children: ei("giftCard:printTitle")
        }), (0, Oi.jsxs)("div", {
          className: "GiftCardPrintFields",
          children: [Ui.length > 1 && (0, Oi.jsx)(ri.e, {
            options: Ui.map((ii => ({
              value: ii.code,
              label: Xi(ii)
            }))),
            value: Zi.code,
            onChange: ii => {
              mi(ii.value)
            },
            keyboard: !0,
            ariaLabel: `${ei("giftCard:printPick")}: ${Xi(Zi)}`
          }), (0, Oi.jsx)(ki.c, {
            placeholderText: ei("giftCard:printTo"),
            ariaLabel: ei("giftCard:printTo"),
            maxLength: ni,
            onValueChange: Gi
          }), (0, Oi.jsx)(ki.c, {
            placeholderText: ei("giftCard:printFrom"),
            ariaLabel: ei("giftCard:printFrom"),
            maxLength: ni,
            onValueChange: vi
          }), (0, Oi.jsx)(ki.c, {
            placeholderText: ei("giftCard:printMessage"),
            ariaLabel: ei("giftCard:printMessage"),
            maxLength: Vi,
            useTextarea: !0,
            onValueChange: Di
          })]
        }), (0, Oi.jsx)(Ei, {
          ...zi
        }), (0, di.createPortal)((0, Oi.jsx)("div", {
          className: "GiftCardPrintRoot",
          children: (0, Oi.jsx)(Ei, {
            ...zi
          })
        }), document.body), (0, Oi.jsx)(Qi.j, {
          onClick: () => {
            window.print()
          },
          children: ei("giftCard:print")
        })]
      })
    }
    var Ni = Ui(39163),
      yi = Ui(39156),
      Ki = Ui(1478),
      ci = Ui(1399);
    const oi = {
        redeemed: "giftCard:statusRedeemed",
        voided: "giftCard:statusVoided"
      },
      Fi = [3e3, 6e3, 12e3, 24e3];

    function xi(ii, ui) {
      const Ui = ui.filter((ui => void 0 !== ui.intentId && ii.includes(ui.intentId))),
        ei = new Set(Ui.map((ii => ii.intentId)));
      return {
        bought: Ui,
        unlisted: ii.filter((ii => !ei.has(ii)))
      }
    }

    function ai(ii) {
      let {
        card: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ri.H)(), ei = ui.gems.toLocaleString();
      return (0, Oi.jsxs)("li", {
        className: "GiftCardCode",
        children: [(0, Oi.jsx)("span", {
          className: "SmallTextBold",
          children: Ui("giftCard:codeGems", {
            gems: ei
          })
        }), "active" === ui.status ? (0, Oi.jsx)(gi.c, {
          text: (0, qi.f)(ui.code)
        }) : (0, Oi.jsx)("span", {
          className: "GiftCardCodeStatus",
          children: Ui(oi[ui.status])
        }), "active" === ui.status && ui.redeemableAt > Date.now() && (0, Oi.jsx)("span", {
          className: "GiftCardCodeWait",
          children: Ui("giftCard:redeemableFrom", {
            time: (0, Ni.e)(ui.redeemableAt)
          })
        })]
      })
    }

    function Ai(ii) {
      let {
        intentIds: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ri.H)(), [ei, Wi] = (0, Si.useState)(null), [mi, li] = (0, Si.useState)(!1), [Gi, Ii] = (0, Si.useState)(!0), [vi, Pi] = (0, Si.useState)(0), [Di, Zi] = (0, Si.useState)(ui);
      Di !== ui && (Zi(ui), Pi(0)), (0, Si.useEffect)((() => {
        let ii, Ui = !1;
        Ii(!0);
        const ei = ui => {
          Ii(!1);
          const Ui = Fi[vi];
          ui || void 0 === Ui || (ii = setTimeout((() => {
            Pi(vi + 1)
          }), Ui))
        };
        return async function() {
          return (await (0, ci.postJsonWithMetricsCookiesAndJsonResponse)(`${Ki.clientSideServerUrls.indexUrl}${yi.d}`, {}, {
            retries: 1
          })).cards
        }().then((ii => {
          Ui || (Wi(ii), li(!1), ei(0 === xi(ui, ii).unlisted.length))
        }), (ii => {
          console.warn("Gift cards: loading the codes bought failed:", ii), Ui || (li(!0), ei(!1))
        })), () => {
          Ui = !0, clearTimeout(ii)
        }
      }), [vi, ui]);
      const {
        bought: zi,
        unlisted: Yi
      } = xi(ui, null !== ei && void 0 !== ei ? ei : []), di = zi.filter((ii => "active" === ii.status)).sort(((ii, ui) => ui.purchasedAt - ii.purchasedAt)), si = (mi ? ui : null === ei ? [] : Yi).at(-1);
      return (0, Oi.jsxs)("section", {
        className: "GiftCardCodes",
        children: [(0, Oi.jsx)("h2", {
          children: Ui("giftCard:codesTitle")
        }), di.length > 0 && (0, Oi.jsx)("p", {
          className: "GiftCardCodesLead",
          children: Ui("giftCard:codesLead")
        }), void 0 !== si && (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsx)(Xi.e, {
            notice: {
              kind: "info",
              key: "giftCard:codeOnItsWay"
            },
            className: "SmallTextBold"
          }), (0, Oi.jsxs)("div", {
            className: "GiftCardCodesReference",
            children: [(0, Oi.jsx)("span", {
              className: "SmallTextBold",
              children: Ui("giftCard:orderReference")
            }), (0, Oi.jsx)(gi.c, {
              text: si
            })]
          }), (0, Oi.jsx)(Qi.e, {
            loading: Gi,
            onClick: () => {
              Pi(vi + 1)
            },
            children: Ui("giftCard:checkAgain")
          })]
        }), zi.length > 0 && (0, Oi.jsx)("ul", {
          className: "GiftCardCodeList",
          children: zi.map((ii => (0, Oi.jsx)(ai, {
            card: ii
          }, ii.code)))
        }), di.length > 0 && (0, Oi.jsx)(fi, {
          cards: di
        })]
      })
    }
    var Mi = Ui(39410),
      bi = Ui(2119),
      Ji = Ui(2738),
      wi = Ui(5011),
      Bi = Ui(5020),
      Li = Ui(5280);
    const Ci = 15e3,
      iu = new Map(bi.d.map((ii => {
        const ui = Ji.o.findIndex((ui => {
          let {
            usdPrice: Ui,
            amount: ei
          } = ui;
          return Ui === ii.usdPrice && ei === ii.gems
        }));
        return -1 === ui && console.error(`Gift card ${ii.sku} matches no Store bundle, so draws the smallest's tile`), [ii.sku, Math.max(0, ui)]
      })));
    let uu = null;

    function Uu() {
      return uu ??= async function() {
        var ii;
        await ci.userContextManager.getCurrentUserContext().catch((() => {}));
        const {
          offering: ui
        } = await (0, Bi.getBillingClient)().getOfferings(bi.h);
        return {
          packages: new Map((null !== (ii = null === ui || void 0 === ui ? void 0 : ui.packages) && void 0 !== ii ? ii : []).filter(wi.d).map((ii => [ii.productId, ii]))),
          waiverRequired: (0, yi.n)(null === ui || void 0 === ui ? void 0 : ui.hostDetails)
        }
      }().catch((ii => {
        throw uu = null, ii
      })), uu
    }

    function eu(ii, ui, Ui) {
      var ei;
      return {
        definition: ii,
        tier: null !== (ei = iu.get(ii.sku)) && void 0 !== ei ? ei : 0,
        bonusPercent: (0, Ji.j)(ii.usdPrice, ii.gems),
        package: ui,
        price: Ui
      }
    }
    var Ru = Ui(4990),
      Wu = Ui(171);
    const mu = {
      day: Wu.f,
      week: 7 * Wu.f
    };
    Wu.g;

    function lu(ii, ui) {
      const Ui = mu[ii];
      return (Math.floor(ui / Ui) + 1) * Ui
    }
    var Gu = Ui(5117),
      Iu = Ui(5070),
      vu = Ui(5139),
      Su = Ui(31),
      Pu = Ui(1521);
    const Du = 6e5;
    let Zu = !1;

    function Xu(ii) {
      return {
        kind: "info",
        key: "giftCard:paymentUnconfirmed",
        values: {
          reference: ii
        }
      }
    }

    function Qu() {
      const ii = (0, vu.c)(),
        [ui, Ui] = (0, Si.useState)(null),
        [ei, Ri] = (0, Si.useState)([]),
        [Wi, mi] = (0, Si.useState)((() => Zu)),
        [li] = (0, Si.useState)((() => new Gu.b(Bi.getBillingClient, Bi.addPurchaseRecordOrTimerListener))),
        Gi = (0, Si.useRef)(new Set),
        Ii = (0, Si.useRef)(!1);

      function vi(ii) {
        Ri((ui => ui.includes(ii) ? ui : [...ui, ii]))
      }(0, Si.useEffect)((() => {
        Ii.current = !0;
        const ii = li.listen(),
          ui = Gi.current;
        return () => {
          Ii.current = !1, ii();
          for (const ii of ui) clearTimeout(ii);
          ui.clear()
        }
      }), [li]);
      const Pi = void 0 !== (null === ui || void 0 === ui ? void 0 : ui.pendingIntentId);
      return {
        buyHeld: ii || Pi,
        notice: ui,
        boughtIntentIds: ei,
        waiverRefused: Wi,
        buy: async function(ii, ui) {
          Ui(null), Su.h.dS("purchaseStarted", {
            product: ii.productId
          });
          const ei = await async function(ii, ui, Ui, ei) {
            try {
              const {
                intentId: Ri
              } = await ii.purchasePackage(ui, {
                hostInput: {
                  source: "giftCardPage",
                  ...Ui ? yi.k : {}
                },
                language: Pu.d.get().getCurrentLanguageCode(),
                onConfirmingPayment: ei
              });
              return {
                kind: "completed",
                intentId: Ri
              }
            } catch (Ri) {
              return (0, Iu.g)(Ri, null)
            }
          }((0, Bi.getBillingClient)(), ii, ui, (() => {
            Ui(Iu.f)
          }));
          switch (Su.h.dS("purchaseEnded", {
              outcome: ei.kind
            }), Ui((0, Iu.h)(ei, {
              awaitingApproval: "giftCard:purchasePending",
              processing: "giftCard:purchasePending",
              alreadyOwned: {
                kind: "error",
                key: Iu.d
              }
            })), ei.kind) {
            case "completed":
              vi(ei.intentId);
              break;
            case "loginRequired":
              Ui({
                kind: "error",
                key: "giftCard:loginRequired"
              });
              break;
            case "pending":
            case "blocked": {
              const {
                intentId: ii
              } = ei, ui = "pending" === ei.kind;
              if (li.follow(ii, (() => {
                  Ui((0, Iu.p)(ii, null)), vi(ii)
                }), (() => {
                  ui && Ui((0, Iu.p)(ii, Xu(ii)))
                })), ui && Ii.current) {
                const ui = setTimeout((() => {
                  Gi.current.delete(ui), Ui((0, Iu.p)(ii, Xu(ii)))
                }), Du);
                Gi.current.add(ui)
              }
              break
            }
            case "failed": {
              if (ei.errorKey === Ru.e.giftCardWaiverRequired) return Zu = !0, mi(!0), Ui(null), !0;
              const ii = function(ii) {
                const ui = (0, Ru.c)(ii);
                if (void 0 === ui) return null;
                const {
                  window: Ui,
                  openCheckouts: ei
                } = ui;
                return ei ? {
                  kind: "error",
                  key: "giftCard:capOpenCheckouts"
                } : {
                  kind: "error",
                  key: "giftCard:capReached",
                  values: {
                    time: (0, Ni.e)(lu(Ui, Date.now()))
                  }
                }
              }(ei.errorKey);
              null !== ii && Ui(ii);
              break
            }
          }
          return !1
        }
      }
    }

    function zu(ii) {
      const ui = Math.max(1, ii);
      return {
        "--gift-card-columns": ui,
        "--gift-card-phone-columns": 4 === ui ? 2 : ui
      }
    }

    function Yu() {
      const {
        t: ii
      } = (0, Ri.H)(), {
        onSale: ui,
        cards: Ui,
        waiverRequired: ei
      } = function() {
        var ii, ui;
        const [Ui, ei] = (0, Si.useState)(null), [Ri, Wi] = (0, Si.useState)(!0), [mi, li] = (0, Si.useState)(0);
        (0, Si.useEffect)((() => {
          let ii, ui = !1;
          return Uu().then((ii => {
            ui || (ei(ii), Wi(!1))
          }), (Ui => {
            console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", Ui), ui || (Wi(!1), ii = setTimeout((() => {
              li((ii => ii + 1))
            }), Ci))
          })), () => {
            ui = !0, clearTimeout(ii)
          }
        }), [mi]);
        const Gi = null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.packages) && void 0 !== ii ? ii : null,
          Ii = null !== Gi && Gi.size > 0;
        let vi;
        return vi = Ii ? bi.d.flatMap((ii => {
          const ui = Gi.get(ii.sku);
          return ui ? [eu(ii, ui, (0, Li.e)(ui))] : []
        })) : bi.d.map((ii => eu(ii, null, Ri ? null : (0, Li.i)(ii.usdPrice, "USD")))), {
          onSale: Ii,
          cards: vi,
          waiverRequired: null === (ui = null === Ui || void 0 === Ui ? void 0 : Ui.waiverRequired) || void 0 === ui || ui
        }
      }(), {
        buyHeld: Wi,
        notice: mi,
        boughtIntentIds: li,
        waiverRefused: Gi,
        buy: Ii
      } = Qu(), vi = ei || Gi, [Pi, zi] = (0, Si.useState)(null);
      if (li.length > 0) return (0, Oi.jsx)(Ai, {
        intentIds: li
      });
      return (0, Oi.jsxs)("div", {
        className: "PremiumCurrencyBundles GiftCardPicker",
        children: [!ui && (0, Oi.jsx)("p", {
          className: "GiftCardComingSoon SmallTextBold",
          children: ii("giftCard:comingSoon")
        }), (0, Oi.jsx)(Xi.e, {
          notice: mi,
          className: "SmallTextBold"
        }), (0, Oi.jsx)("div", {
          className: "PremiumCurrencyBundleGrid",
          style: zu(Ui.length),
          children: Ui.map((ui => {
            var Ui, ei;
            const Ri = ui.definition.gems.toLocaleString(),
              mi = ui.package,
              li = ii("giftCard:buyLabel", {
                amount: Ri,
                price: null !== (Ui = ui.price) && void 0 !== Ui ? Ui : "\u2026"
              }),
              Gi = null === mi || Wi ? void 0 : () => {
                (ii => {
                  vi ? zi(ii) : Ii(ii.pkg, !1).then((ui => {
                    ui && zi(ii)
                  }))
                })({
                  pkg: mi,
                  title: li
                })
              };
            return (0, Oi.jsx)(Zi.c, {
              bundle: {
                tier: ui.tier,
                amount: ui.definition.gems
              },
              bonusPercent: ui.bonusPercent,
              artUrl: (0, Mi.d)(ui.definition.gems),
              className: Di()("GiftCardTile", {
                GiftCardTileBuyable: void 0 !== Gi
              }),
              onClick: Gi,
              children: (0, Oi.jsx)(Qi.j, {
                className: "PremiumCurrencyBundleBuy",
                disabled: null === mi,
                loading: Wi,
                ariaLabel: li,
                onClick: ii => {
                  ii.stopPropagation(), null === Gi || void 0 === Gi || Gi()
                },
                children: null !== (ei = ui.price) && void 0 !== ei ? ei : (0, Oi.jsx)("span", {
                  className: "PremiumCurrencyBundlePricePending"
                })
              })
            }, ui.definition.sku)
          }))
        }), null !== Pi && (0, Oi.jsx)(Ti, {
          title: Pi.title,
          close: () => {
            zi(null)
          },
          onContinue: () => {
            zi(null), Ii(Pi.pkg, !0)
          }
        }, Pi.pkg.productId)]
      })
    }
    var du = Ui(4439),
      su = Ui(2990);
    const Ou = ["giftCard:terms1", "giftCard:terms2", "giftCard:terms3", "giftCard:terms4", "giftCard:terms5", "giftCard:terms6", "giftCard:terms7"];

    function tu() {
      const {
        t: ii
      } = (0, Ri.H)(), [ui, Ui] = (0, Si.useState)(!1);
      return (0, Oi.jsxs)(Oi.Fragment, {
        children: [(0, Oi.jsx)(su.d, {
          onClick: () => {
            Ui(!0)
          },
          children: ii("giftCard:termsTitle")
        }), ui && (0, Oi.jsx)(ti, {
          close: () => {
            Ui(!1)
          },
          children: (0, Oi.jsxs)("div", {
            className: "GiftCardTerms",
            children: [(0, Oi.jsx)(Yi.c, {
              children: ii("giftCard:termsTitle")
            }), (0, Oi.jsx)("ul", {
              children: Ou.map((ui => (0, Oi.jsx)("li", {
                children: ii(ui)
              }, ui)))
            })]
          })
        })]
      })
    }
    const Tu = ["giftCard:what1", "giftCard:what2"],
      qu = ["giftCard:redeemStep1", "giftCard:redeemStep2", "giftCard:redeemStep3"];

    function hu() {
      const {
        t: ii
      } = (0, Ri.H)();
      return (0, du.p)() ? (0, Oi.jsxs)(li.e, {
        children: [(0, Oi.jsxs)("main", {
          className: "GiftCardPageBody",
          children: [(0, Oi.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Oi.jsx)("h1", {
              className: "FullyFancyText",
              children: ii("giftCard:heading")
            }), (0, Oi.jsx)("p", {
              className: "SmallTextBold",
              children: ii("giftCard:subline")
            })]
          }), (0, Oi.jsx)(Yu, {}), (0, Oi.jsxs)("div", {
            className: "GiftCardPageColumns",
            children: [(0, Oi.jsxs)("section", {
              children: [(0, Oi.jsx)(Ii.d, {
                title: ii("giftCard:whatTitle")
              }), (0, Oi.jsx)("p", {
                className: "GiftCardPageLead",
                children: ii("giftCard:whatLead")
              }), (0, Oi.jsxs)("ul", {
                children: [Tu.map((ui => (0, Oi.jsx)("li", {
                  children: ii(ui)
                }, ui))), (0, Oi.jsx)(gu, {})]
              })]
            }), (0, Oi.jsxs)("section", {
              children: [(0, Oi.jsx)(Ii.d, {
                title: ii("giftCard:redeemTitle")
              }), (0, Oi.jsx)("ol", {
                children: qu.map((ui => (0, Oi.jsx)("li", {
                  children: ii(ui)
                }, ui)))
              }), (0, Oi.jsx)(Gi.LinkPreserveSearch, {
                className: "GiftCardPageRedeemLink",
                to: ei.f,
                children: ii("giftCardRedeem:pageLink")
              })]
            })]
          }), (0, Oi.jsxs)("section", {
            children: [(0, Oi.jsx)(Ii.d, {
              title: ii("giftCard:missingCodeTitle")
            }), (0, Oi.jsx)("p", {
              className: "GiftCardPageMissingCode",
              children: ii("giftCard:missingCodeText")
            })]
          }), (0, Oi.jsxs)(vi.e, {
            as: "aside",
            level: 2,
            surface: "panel",
            className: "GiftCardPageScam",
            children: [(0, Oi.jsx)("h2", {
              children: ii("giftCard:scamTitle")
            }), (0, Oi.jsx)("p", {
              children: ii("giftCard:scamText")
            })]
          }), (0, Oi.jsxs)("nav", {
            className: "GiftCardPageLegalLinks",
            children: [(0, Oi.jsx)(tu, {}), (0, Oi.jsx)(Gi.LinkPreserveSearch, {
              to: "/terms-of-service",
              children: ii("homePage:termsOfService")
            }), (0, Oi.jsx)(Gi.LinkPreserveSearch, {
              to: "/privacy-policy",
              children: ii("homePage:privacyPolicy")
            })]
          })]
        }), (0, Oi.jsx)(mi.c, {})]
      }) : (0, Oi.jsx)(li.e, {
        children: (0, Oi.jsx)("main", {
          className: "GiftCardPageBody",
          children: (0, Oi.jsxs)("header", {
            className: "GiftCardPageHeader",
            children: [(0, Oi.jsx)("h1", {
              className: "FullyFancyText",
              children: ii("giftCard:heading")
            }), (0, Oi.jsx)("p", {
              className: "SmallTextBold",
              children: ii("giftCard:notSoldHere")
            })]
          })
        })
      })
    }

    function gu() {
      const {
        t: ii
      } = (0, Ri.H)();
      return null === (0, Wi.f)() ? null : (0, Oi.jsx)("li", {
        children: ii("giftCard:what3")
      })
    }
  },
  39410: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii,
      h: () => vi
    });
    const ei = Ui.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Ri = Ui.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Wi = Ui.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      mi = Ui.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      li = Ui.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Gi = new Map([
        [2100, ei],
        [5250, Wi],
        [11e3, mi],
        [22e3, li]
      ]);

    function Ii(ii) {
      return Gi.get(ii)
    }
    const vi = Ri
  },
  39163: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      e: () => Ri,
      f: () => li
    });
    var ei = Ui(39156);

    function Ri(ii) {
      return new Date(ii).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function Wi(ii) {
      const ui = new Date(ii);
      return ui.toDateString() === (new Date).toDateString() ? ui.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : Ri(ii)
    }

    function mi(ii, ui) {
      switch (ui.reason) {
        case "notYetRedeemable":
          return ii("giftCardRedeem:notYetRedeemable", {
            time: Ri(ui.redeemableAt)
          });
        case "verifyHuman":
          return ii("accountRecovery:verifyHuman");
        case "tooFast":
          return ii(ei.i);
        case "rateLimited":
        case "dailyLimit":
          return ii(`giftCardRedeem:${ui.reason}`, {
            time: Wi(ui.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return ii(`giftCardRedeem:${ui.reason}`)
      }
    }

    function li(ii) {
      return "invalid" === ii.reason || "notYetRedeemable" === ii.reason
    }
  },
  39401: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(1366);

    function Ri(ii) {
      let {
        title: ui
      } = ii;
      return (0, ei.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, ei.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: ui
        })
      })
    }
  },
  39175: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi
    });
    var ei = Ui(5711),
      Ri = Ui(1470),
      Wi = Ui(5753),
      mi = Ui(1939),
      li = Ui(1366);

    function Gi(ii) {
      let {
        text: ui,
        shareLabel: Ui
      } = ii;
      const {
        t: Gi
      } = (0, Ri.H)(), [Ii, vi] = (0, Wi.k)(), Si = void 0 !== Ui && (0, Wi.f)();
      return (0, li.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, li.jsx)("div", {
          className: "CopyTextRowText",
          children: ui
        }), (0, li.jsx)(mi.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            Si ? (0, Wi.j)(ui, {
              useShareSheet: !0,
              onOutcome: ii => {
                "copied" === ii && vi()
              }
            }) : ((0, ei.j)(ui).catch((ii => {
              console.error("Failed to copy text:", ii)
            })), vi())
          },
          disabled: Ii,
          children: Ii ? Gi("general:copied") : Si ? Ui : Gi("general:copy")
        })]
      })
    }
  },
  39508: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(80);

    function Ri(ii, ui) {
      (0, ei.useLayoutEffect)((() => {
        if (!ui) return;
        const Ui = document.documentElement.classList;
        return Ui.add(ii), () => {
          Ui.remove(ii)
        }
      }), [ii, ui])
    }
  },
  39156: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      h: () => ei,
      i: () => Wi,
      k: () => li,
      n: () => mi
    });
    const ei = "/index/gift-cards/redeem",
      Ri = "/index/gift-cards/purchased",
      Wi = "giftCardRedeem:tooFast";

    function mi(ii) {
      return "notRequired" !== (null === ii || void 0 === ii ? void 0 : ii.cancellationWaiver)
    }
    const li = {
      cancellationWaiver: "1"
    }
  },
  39166: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      f: () => li,
      i: () => mi
    });
    const ei = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      Ri = 16,
      Wi = 4;

    function mi(ii) {
      const ui = ii.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (ui.length !== Ri) return null;
      for (const Ui of ui)
        if (!ei.includes(Ui)) return null;
      return ui
    }

    function li(ii) {
      const ui = [];
      for (let Ui = 0; Ui < ii.length; Ui += Wi) ui.push(ii.slice(Ui, Ui + Wi));
      return ui.join("-")
    }
  },
  42712: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);