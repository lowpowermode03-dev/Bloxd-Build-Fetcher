export const id = 288;
export const ids = [288];
export const modules = {
  39632: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => MK
    });
    var pK = iK(59),
      aK = iK(39653),
      AK = iK(26),
      XK = iK(1496),
      VK = iK(5454),
      rK = iK(7917),
      QK = iK(1983),
      WK = iK(3113),
      UK = iK(1988),
      vK = iK(4942),
      sK = iK(1974),
      jK = iK(1606),
      tK = iK(2337),
      RK = iK(3135),
      cK = iK(3165),
      PK = iK(1397),
      uK = iK(414),
      YK = iK(1505),
      qK = iK(1403),
      gK = iK(39638),
      IK = iK(2610);
    const LK = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function HK(KK, wK, iK) {
      let pK, aK;
      try {
        pK = await wK()
      } catch (XK) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", XK), XK instanceof IK.e ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        aK = await KK(gK.e, {
          code: iK,
          trafficCode: pK
        })
      } catch (XK) {
        return XK instanceof uK.b && 435 === XK.httpCode && XK.errorMessageForUser === gK.h ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", XK), {
          ok: !1,
          reason: "failed"
        })
      }
      const AK = function(KK) {
        if ("object" !== typeof KK || null === KK) return null;
        const wK = KK;
        if (!0 === wK.ok) {
          if ("number" !== typeof wK.gems || "number" !== typeof wK.balance) return null;
          const KK = {
            ok: !0,
            gems: wK.gems,
            balance: wK.balance
          };
          return !0 === wK.alreadyRedeemed ? {
            ...KK,
            alreadyRedeemed: !0
          } : KK
        }
        if (!1 !== wK.ok || "string" !== typeof wK.reason) return null;
        switch (wK.reason) {
          case "notYetRedeemable":
            return "number" === typeof wK.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: wK.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof wK.retryAt ? {
              ok: !1,
              reason: wK.reason,
              retryAt: wK.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: LK.has(wK.reason) ? wK.reason : "unavailable"
        }
      }(aK);
      return null === AK ? (console.error("Redeeming a gift card got an answer it can't read:", aK), {
        ok: !1,
        reason: "failed"
      }) : AK
    }
    var hK = iK(39629),
      NK = iK(39644),
      bK = iK(1368);
    const CK = 6e4,
      DK = 5e3;

    function JK(KK) {
      return null === (0, aK.i)(KK) && KK.replace(/[\s-]/g, "").length >= aK.d
    }

    function MK(KK) {
      let {
        initialCode: wK,
        onSpend: iK
      } = KK;
      const {
        t: gK
      } = (0, XK.C)(), IK = function() {
        const KK = (0, hK.e)(),
          [wK, iK] = (0, pK.useState)(!1);
        return (0, pK.useEffect)((() => {
          if (null !== KK) return;
          const wK = setTimeout((() => {
            iK(!0)
          }), DK);
          return () => {
            clearTimeout(wK)
          }
        }), [KK]), null !== KK && void 0 !== KK ? KK : wK ? "on" : null
      }(), {
        userContext: LK,
        isUserContextUpdating: MK
      } = (0, PK.c)(), {
        gameState: OK
      } = (0, AK.t)(["gameState"]), dK = (0, cK.e)(), [fK, eK] = (0, pK.useState)((() => function(KK) {
        if (null === KK) return "";
        const wK = (0, aK.i)(KK);
        return null === wK ? KK : (0, aK.g)(wK)
      }(wK))), [oK, FK] = (0, pK.useState)({
        kind: "enter"
      }), [ZK, xK] = (0, pK.useState)(!1), [yK, zK] = (0, pK.useState)(null), [SK, mK] = (0, pK.useState)(null), [TK, GK] = (0, pK.useState)(0), EK = (0, pK.useRef)(null), kK = (0, pK.useRef)(new Set), lK = (0, aK.i)(fK), nK = LK.isLoggedIn();
      (0, pK.useEffect)((() => {
        zK(null)
      }), [nK]), (0, pK.useEffect)((() => {
        if (null === SK) return;
        const KK = setTimeout((() => {
          mK(null)
        }), CK);
        return () => {
          clearTimeout(KK)
        }
      }), [SK]);
      const BK = null === yK || void 0 === yK ? void 0 : yK.reason;
      if ((0, pK.useEffect)((() => {
          var KK, wK;
          "enter" === oK.kind && "invalid" === BK && (null === (KK = EK.current) || void 0 === KK || KK.focus(), null === (wK = EK.current) || void 0 === wK || wK.select())
        }), [oK.kind, BK]), "on" !== IK) return (0, bK.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, bK.jsx)(jK.d, {
          children: gK("giftCardRedeem:title")
        }), null === IK ? (0, bK.jsx)(UK.e, {}) : (0, bK.jsx)("div", {
          className: "GiftCardRedeemText",
          children: gK("offSite" === IK ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function Kw() {
        if (null === lK || ZK) return;
        xK(!0), zK(null);
        const KK = await
        function(KK) {
          return HK(((KK, wK) => (0, qK.postJsonWithMetricsCookiesAndJsonResponse)(`${YK.clientSideServerUrls.indexUrl}${KK}`, wK, {
            retries: 1,
            onFailedAttempt: KK => {
              if (!(KK instanceof uK.b && 401 === KK.httpCode)) throw KK
            }
          })), (async () => await (await qK.userContextManager.getCurrentUserContext()).getTrafficCode()), KK)
        }(lK), wK = !0 === KK.ok ? null : KK, iK = "failed" === (null === wK || void 0 === wK ? void 0 : wK.reason) && !0 !== wK.unsent;
        if ((null === wK || iK) && VK.premiumCurrencyWalletStore.refresh(), dK.current) {
          if (xK(!1), iK && kK.current.add(lK), !0 === KK.ok) {
            const wK = !0 === KK.alreadyRedeemed && !kK.current.has(lK);
            return kK.current.delete(lK), FK({
              kind: "done",
              gems: KK.gems,
              balance: KK.balance,
              alreadyRedeemed: wK
            }), void(wK || GK((KK => KK + 1)))
          }
          zK(wK), (0, NK.e)(wK) && (mK(lK), FK({
            kind: "enter"
          }))
        }
      }
      const ww = yK && (0, bK.jsx)("div", {
          className: ("notYetRedeemable" === yK.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, NK.b)(gK, yK)
        }),
        iw = (0, bK.jsx)(RK.c, {
          disabled: ZK,
          onClick: () => {
            zK(null), FK({
              kind: "enter"
            })
          },
          children: gK("giftCardRedeem:changeCode")
        });
      if ("done" === oK.kind) return (0, bK.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, bK.jsx)(QK.c, {
          showSignal: TK
        }), oK.alreadyRedeemed ? (0, bK.jsxs)(bK.Fragment, {
          children: [(0, bK.jsx)(jK.d, {
            children: gK("giftCardRedeem:title")
          }), (0, bK.jsx)("div", {
            className: "GiftCardRedeemText",
            children: gK("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, bK.jsxs)(bK.Fragment, {
          children: [(0, bK.jsx)(jK.d, {
            children: gK("giftCardRedeem:doneTitle")
          }), (0, bK.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, bK.jsx)(vK.k, {
              amount: oK.gems
            })]
          })]
        }), (0, bK.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [gK("giftCardRedeem:balance"), " ", (0, bK.jsx)(vK.k, {
            amount: oK.balance
          })]
        }), (0, bK.jsx)(sK.k, {
          className: "GiftCardRedeemPrimary",
          onClick: iK,
          children: gK("giftCardRedeem:spend")
        }), (0, bK.jsx)(RK.c, {
          onClick: () => {
            eK(""), FK({
              kind: "enter"
            })
          },
          children: gK("giftCardRedeem:another")
        })]
      });
      if ("confirm" === oK.kind && (MK || !nK)) return (0, bK.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, bK.jsx)(jK.d, {
          children: gK("giftCardRedeem:loginTitle")
        }), MK ? (0, bK.jsx)(UK.e, {}) : (0, bK.jsxs)(bK.Fragment, {
          children: [(0, bK.jsx)("div", {
            className: "GiftCardRedeemText",
            children: gK("giftCardRedeem:loginText")
          }), (0, bK.jsx)(WK.d, {
            showProgressUpdateMessage: !1
          })]
        }), iw]
      });
      if ("confirm" === oK.kind && null !== lK) {
        const KK = LK.getPlayerName();
        return (0, bK.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, bK.jsx)(jK.d, {
            children: gK("giftCardRedeem:title")
          }), (0, bK.jsx)("div", {
            className: "GiftCardRedeemText",
            children: gK("giftCardRedeem:confirmTo", {
              name: KK
            })
          }), (0, bK.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, aK.g)(lK)
          }), ww, (0, bK.jsx)(sK.k, {
            className: "GiftCardRedeemPrimary",
            loading: ZK,
            padDefaultFocus: !0,
            onClick: () => {
              Kw()
            },
            children: gK("giftCardRedeem:redeem")
          }), (0, bK.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [iw, !(0, AK.h)(OK) && (0, bK.jsx)(RK.c, {
              disabled: ZK,
              onClick: () => {
                (0, rK.c)(LK.whamm)
              },
              children: gK("giftCardRedeem:switchAccount", {
                name: KK
              })
            })]
          })]
        })
      }
      const pw = null !== lK && lK !== SK,
        aw = () => {
          pw && (zK(null), FK({
            kind: "confirm"
          }))
        };
      return (0, bK.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, bK.jsx)(jK.d, {
          children: gK("giftCardRedeem:title")
        }), (0, bK.jsx)(tK.d, {
          className: "GiftCardRedeemInput",
          domRef: EK,
          defaultValue: fK,
          placeholderText: gK("giftCardRedeem:codePlaceholder"),
          ariaLabel: gK("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: KK => {
            eK(KK), null === yK || null !== SK && (0, aK.i)(KK) === SK || zK(null)
          },
          onEnter: aw
        }), ww, null === yK && JK(fK) && (0, bK.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: gK("giftCardRedeem:codeShape")
        }), (0, bK.jsx)(sK.k, {
          className: "GiftCardRedeemPrimary",
          disabled: !pw,
          onClick: aw,
          children: gK("general:continue")
        })]
      })
    }
  },
  39629: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => XK
    });
    var pK = iK(96),
      aK = iK(4927);

    function AK() {
      const KK = pK.featureFlags.isOwnTopLevelSite,
        wK = aK.e.useAnswer(KK);
      return KK ? null === wK ? null : wK ? "on" : "off" : "offSite"
    }

    function XK() {
      return "on" === AK()
    }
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
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);