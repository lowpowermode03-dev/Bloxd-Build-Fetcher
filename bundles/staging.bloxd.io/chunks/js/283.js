export const id = 283;
export const ids = [283];
export const modules = {
  39125: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => IF
    });
    var EF = yF(70),
      VF = yF(39146),
      UF = yF(15),
      ZF = yF(1469),
      pF = yF(4648),
      uF = yF(7210),
      HF = yF(1938),
      NF = yF(2946),
      rF = yF(1945),
      AF = yF(4183),
      CF = yF(1936),
      JF = yF(1583),
      GF = yF(2289),
      eF = yF(2950),
      bF = yF(2992),
      vF = yF(1374),
      QF = yF(683),
      MF = yF(1484),
      wF = yF(1379),
      aF = yF(39134),
      RF = yF(2493);
    const qF = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function gF(FF, LF, yF) {
      let EF, VF;
      try {
        EF = await LF()
      } catch (ZF) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", ZF), ZF instanceof RF.c ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        VF = await FF(aF.i, {
          code: yF,
          trafficCode: EF
        })
      } catch (ZF) {
        return ZF instanceof QF.d && 435 === ZF.httpCode && ZF.errorMessageForUser === aF.l ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", ZF), {
          ok: !1,
          reason: "failed"
        })
      }
      const UF = function(FF) {
        if ("object" !== typeof FF || null === FF) return null;
        const LF = FF;
        if (!0 === LF.ok) {
          if ("number" !== typeof LF.gems || "number" !== typeof LF.balance) return null;
          const FF = {
            ok: !0,
            gems: LF.gems,
            balance: LF.balance
          };
          return !0 === LF.alreadyRedeemed ? {
            ...FF,
            alreadyRedeemed: !0
          } : FF
        }
        if (!1 !== LF.ok || "string" !== typeof LF.reason) return null;
        switch (LF.reason) {
          case "notYetRedeemable":
            return "number" === typeof LF.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: LF.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof LF.retryAt ? {
              ok: !1,
              reason: LF.reason,
              retryAt: LF.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: qF.has(LF.reason) ? LF.reason : "unavailable"
        }
      }(VF);
      return null === UF ? (console.error("Redeeming a gift card got an answer it can't read:", VF), {
        ok: !1,
        reason: "failed"
      }) : UF
    }
    var fF = yF(39118),
      tF = yF(39141),
      XF = yF(1343);
    const kF = 6e4,
      PF = 5e3;

    function nF(FF) {
      return null === (0, VF.h)(FF) && FF.replace(/[\s-]/g, "").length >= VF.d
    }

    function IF(FF) {
      let {
        initialCode: LF,
        onSpend: yF
      } = FF;
      const {
        t: aF
      } = (0, ZF.H)(), RF = function() {
        const FF = (0, fF.d)(),
          [LF, yF] = (0, EF.useState)(!1);
        return (0, EF.useEffect)((() => {
          if (null !== FF) return;
          const LF = setTimeout((() => {
            yF(!0)
          }), PF);
          return () => {
            clearTimeout(LF)
          }
        }), [FF]), null !== FF && void 0 !== FF ? FF : LF ? "on" : null
      }(), {
        userContext: qF,
        isUserContextUpdating: IF
      } = (0, vF.e)(), {
        gameState: DF
      } = (0, UF.k)(["gameState"]), WF = (0, bF.c)(), [KF, cF] = (0, EF.useState)((() => function(FF) {
        if (null === FF) return "";
        const LF = (0, VF.h)(FF);
        return null === LF ? FF : (0, VF.e)(LF)
      }(LF))), [mF, hF] = (0, EF.useState)({
        kind: "enter"
      }), [zF, BF] = (0, EF.useState)(!1), [oF, sF] = (0, EF.useState)(null), [SF, lF] = (0, EF.useState)(null), [OF, jF] = (0, EF.useState)(0), YF = (0, EF.useRef)(null), xF = (0, EF.useRef)(new Set), TF = (0, VF.h)(KF), iF = qF.isLoggedIn();
      (0, EF.useEffect)((() => {
        sF(null)
      }), [iF]), (0, EF.useEffect)((() => {
        if (null === SF) return;
        const FF = setTimeout((() => {
          lF(null)
        }), kF);
        return () => {
          clearTimeout(FF)
        }
      }), [SF]);
      const dF = null === oF || void 0 === oF ? void 0 : oF.reason;
      if ((0, EF.useEffect)((() => {
          var FF, LF;
          "enter" === mF.kind && "invalid" === dF && (null === (FF = YF.current) || void 0 === FF || FF.focus(), null === (LF = YF.current) || void 0 === LF || LF.select())
        }), [mF.kind, dF]), "on" !== RF) return (0, XF.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, XF.jsx)(JF.e, {
          children: aF("giftCardRedeem:title")
        }), null === RF ? (0, XF.jsx)(rF.c, {}) : (0, XF.jsx)("div", {
          className: "GiftCardRedeemText",
          children: aF("offSite" === RF ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function FL() {
        if (null === TF || zF) return;
        BF(!0), sF(null);
        const FF = await
        function(FF) {
          return gF(((FF, LF) => (0, wF.postJsonWithMetricsCookiesAndJsonResponse)(`${MF.clientSideServerUrls.indexUrl}${FF}`, LF, {
            retries: 1,
            onFailedAttempt: FF => {
              if (!(FF instanceof QF.d && 401 === FF.httpCode)) throw FF
            }
          })), (async () => await (await wF.userContextManager.getCurrentUserContext()).getTrafficCode()), FF)
        }(TF), LF = !0 === FF.ok ? null : FF, yF = "failed" === (null === LF || void 0 === LF ? void 0 : LF.reason) && !0 !== LF.unsent;
        if ((null === LF || yF) && pF.premiumCurrencyWalletStore.refresh(), WF.current) {
          if (BF(!1), yF && xF.current.add(TF), !0 === FF.ok) {
            const LF = !0 === FF.alreadyRedeemed && !xF.current.has(TF);
            return xF.current.delete(TF), hF({
              kind: "done",
              gems: FF.gems,
              balance: FF.balance,
              alreadyRedeemed: LF
            }), void(LF || jF((FF => FF + 1)))
          }
          sF(LF), (0, tF.h)(LF) && (lF(TF), hF({
            kind: "enter"
          }))
        }
      }
      const LL = oF && (0, XF.jsx)("div", {
          className: ("notYetRedeemable" === oF.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, tF.c)(aF, oF)
        }),
        yL = (0, XF.jsx)(eF.e, {
          disabled: zF,
          onClick: () => {
            sF(null), hF({
              kind: "enter"
            })
          },
          children: aF("giftCardRedeem:changeCode")
        });
      if ("done" === mF.kind) return (0, XF.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, XF.jsx)(HF.b, {
          showSignal: OF
        }), mF.alreadyRedeemed ? (0, XF.jsxs)(XF.Fragment, {
          children: [(0, XF.jsx)(JF.e, {
            children: aF("giftCardRedeem:title")
          }), (0, XF.jsx)("div", {
            className: "GiftCardRedeemText",
            children: aF("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, XF.jsxs)(XF.Fragment, {
          children: [(0, XF.jsx)(JF.e, {
            children: aF("giftCardRedeem:doneTitle")
          }), (0, XF.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, XF.jsx)(AF.j, {
              amount: mF.gems
            })]
          })]
        }), (0, XF.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [aF("giftCardRedeem:balance"), " ", (0, XF.jsx)(AF.j, {
            amount: mF.balance
          })]
        }), (0, XF.jsx)(CF.i, {
          className: "GiftCardRedeemPrimary",
          onClick: yF,
          children: aF("giftCardRedeem:spend")
        }), (0, XF.jsx)(eF.e, {
          onClick: () => {
            cF(""), hF({
              kind: "enter"
            })
          },
          children: aF("giftCardRedeem:another")
        })]
      });
      if ("confirm" === mF.kind && (IF || !iF)) return (0, XF.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, XF.jsx)(JF.e, {
          children: aF("giftCardRedeem:loginTitle")
        }), IF ? (0, XF.jsx)(rF.c, {}) : (0, XF.jsxs)(XF.Fragment, {
          children: [(0, XF.jsx)("div", {
            className: "GiftCardRedeemText",
            children: aF("giftCardRedeem:loginText")
          }), (0, XF.jsx)(NF.e, {
            showProgressUpdateMessage: !1
          })]
        }), yL]
      });
      if ("confirm" === mF.kind && null !== TF) {
        const FF = qF.getPlayerName();
        return (0, XF.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, XF.jsx)(JF.e, {
            children: aF("giftCardRedeem:title")
          }), (0, XF.jsx)("div", {
            className: "GiftCardRedeemText",
            children: aF("giftCardRedeem:confirmTo", {
              name: FF
            })
          }), (0, XF.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, VF.e)(TF)
          }), LL, (0, XF.jsx)(CF.i, {
            className: "GiftCardRedeemPrimary",
            loading: zF,
            padDefaultFocus: !0,
            onClick: () => {
              FL()
            },
            children: aF("giftCardRedeem:redeem")
          }), (0, XF.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [yL, !(0, UF.e)(DF) && (0, XF.jsx)(eF.e, {
              disabled: zF,
              onClick: () => {
                (0, uF.h)(qF.whamm)
              },
              children: aF("giftCardRedeem:switchAccount", {
                name: FF
              })
            })]
          })]
        })
      }
      const EL = null !== TF && TF !== SF,
        VL = () => {
          EL && (sF(null), hF({
            kind: "confirm"
          }))
        };
      return (0, XF.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, XF.jsx)(JF.e, {
          children: aF("giftCardRedeem:title")
        }), (0, XF.jsx)(GF.e, {
          className: "GiftCardRedeemInput",
          domRef: YF,
          defaultValue: KF,
          placeholderText: aF("giftCardRedeem:codePlaceholder"),
          ariaLabel: aF("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: FF => {
            cF(FF), null === oF || null !== SF && (0, VF.h)(FF) === SF || sF(null)
          },
          onEnter: VL
        }), LL, null === oF && nF(KF) && (0, XF.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: aF("giftCardRedeem:codeShape")
        }), (0, XF.jsx)(CF.i, {
          className: "GiftCardRedeemPrimary",
          disabled: !EL,
          onClick: VL,
          children: aF("general:continue")
        })]
      })
    }
  },
  39118: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      h: () => ZF
    });
    var EF = yF(104),
      VF = yF(4144);

    function UF() {
      const FF = EF.featureFlags.isOwnTopLevelSite,
        LF = VF.b.useAnswer(FF);
      return FF ? null === LF ? null : LF ? "on" : "off" : "offSite"
    }

    function ZF() {
      return "on" === UF()
    }
  },
  39141: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      f: () => VF,
      h: () => pF
    });
    var EF = yF(39134);

    function VF(FF) {
      return new Date(FF).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function UF(FF) {
      const LF = new Date(FF);
      return LF.toDateString() === (new Date).toDateString() ? LF.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : VF(FF)
    }

    function ZF(FF, LF) {
      switch (LF.reason) {
        case "notYetRedeemable":
          return FF("giftCardRedeem:notYetRedeemable", {
            time: VF(LF.redeemableAt)
          });
        case "verifyHuman":
          return FF("accountRecovery:verifyHuman");
        case "tooFast":
          return FF(EF.l);
        case "rateLimited":
        case "dailyLimit":
          return FF(`giftCardRedeem:${LF.reason}`, {
            time: UF(LF.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return FF(`giftCardRedeem:${LF.reason}`)
      }
    }

    function pF(FF) {
      return "invalid" === FF.reason || "notYetRedeemable" === FF.reason
    }
  },
  39134: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      i: () => EF,
      l: () => UF,
      o: () => pF,
      p: () => ZF
    });
    const EF = "/index/gift-cards/redeem",
      VF = "/index/gift-cards/purchased",
      UF = "giftCardRedeem:tooFast";

    function ZF(FF) {
      return "notRequired" !== (null === FF || void 0 === FF ? void 0 : FF.cancellationWaiver)
    }
    const pF = {
      cancellationWaiver: "1"
    }
  },
  39146: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF,
      e: () => pF,
      h: () => ZF
    });
    const EF = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      VF = 16,
      UF = 4;

    function ZF(FF) {
      const LF = FF.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (LF.length !== VF) return null;
      for (const yF of LF)
        if (!EF.includes(yF)) return null;
      return LF
    }

    function pF(FF) {
      const LF = [];
      for (let yF = 0; yF < FF.length; yF += UF) LF.push(FF.slice(yF, yF + UF));
      return LF.join("-")
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);