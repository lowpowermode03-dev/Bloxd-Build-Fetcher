export const id = 291;
export const ids = [291];
export const modules = {
  39852: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => dC
    });
    var IC = zC(81),
      wC = zC(39868),
      cC = zC(29),
      gC = zC(1598),
      yC = zC(5539),
      kC = zC(8020),
      GC = zC(2e3),
      vC = zC(3150),
      pC = zC(2009),
      nC = zC(5043),
      MC = zC(1992),
      NC = zC(1692),
      iC = zC(2346),
      tC = zC(3168),
      JC = zC(3209),
      fC = zC(1473),
      UC = zC(453),
      SC = zC(1558),
      PC = zC(1479),
      WC = zC(39860),
      VC = zC(2616);
    const aC = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));

    function HC(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const FC = CC;
      if (!0 === FC.ok) {
        if ("number" !== typeof FC.gems || "number" !== typeof FC.balance) return null;
        const CC = {
          ok: !0,
          gems: FC.gems,
          balance: FC.balance
        };
        return !0 === FC.alreadyRedeemed ? {
          ...CC,
          alreadyRedeemed: !0
        } : CC
      }
      if (!1 !== FC.ok || "string" !== typeof FC.reason) return null;
      switch (FC.reason) {
        case "notYetRedeemable":
          return "number" === typeof FC.redeemableAt ? {
            ok: !1,
            reason: "notYetRedeemable",
            redeemableAt: FC.redeemableAt
          } : null;
        case "rateLimited":
        case "dailyLimit":
          return "number" === typeof FC.retryAt ? {
            ok: !1,
            reason: FC.reason,
            retryAt: FC.retryAt
          } : null
      }
      return {
        ok: !1,
        reason: aC.has(FC.reason) ? FC.reason : "unavailable"
      }
    }
    async function RC(CC, FC, zC) {
      let IC, wC;
      try {
        IC = await FC()
      } catch (gC) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", gC), gC instanceof VC.d ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        wC = await CC(WC.f, {
          code: zC,
          trafficCode: IC
        })
      } catch (gC) {
        return gC instanceof UC.b && 435 === gC.httpCode && gC.errorMessageForUser === WC.h ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", gC), {
          ok: !1,
          reason: "failed"
        })
      }
      const cC = HC(wC);
      return null === cC ? (console.error("Redeeming a gift card got an answer it can't read:", wC), {
        ok: !1,
        reason: "failed"
      }) : cC
    }

    function OC(CC) {
      return RC(((CC, FC) => (0, PC.postJsonWithMetricsCookiesAndJsonResponse)(`${SC.clientSideServerUrls.indexUrl}${CC}`, FC, {
        retries: 1,
        onFailedAttempt: CC => {
          if (!(CC instanceof UC.b && 401 === CC.httpCode)) throw CC
        }
      })), (async () => await (await PC.userContextManager.getCurrentUserContext()).getTrafficCode()), CC)
    }
    var bC = zC(39847),
      xC = zC(39862),
      ZC = zC(1449);
    const EC = 6e4,
      QC = 5e3;

    function DC(CC) {
      if (null === CC) return "";
      const FC = (0, wC.k)(CC);
      return null === FC ? CC : (0, wC.h)(FC)
    }

    function uC(CC) {
      return null === (0, wC.k)(CC) && CC.replace(/[\s-]/g, "").length >= wC.e
    }

    function qC() {
      const CC = (0, bC.e)(),
        [FC, zC] = (0, IC.useState)(!1);
      return (0, IC.useEffect)((() => {
        if (null !== CC) return;
        const FC = setTimeout((() => {
          zC(!0)
        }), QC);
        return () => {
          clearTimeout(FC)
        }
      }), [CC]), null !== CC && void 0 !== CC ? CC : FC ? "on" : null
    }

    function dC(CC) {
      let {
        initialCode: FC,
        onSpend: zC
      } = CC;
      const {
        t: UC
      } = (0, gC.D)(), SC = qC(), {
        userContext: PC,
        isUserContextUpdating: WC
      } = (0, fC.d)(), {
        gameState: VC
      } = (0, cC.q)(["gameState"]), aC = (0, JC.c)(), [HC, RC] = (0, IC.useState)((() => DC(FC))), [bC, QC] = (0, IC.useState)({
        kind: "enter"
      }), [dC, hC] = (0, IC.useState)(!1), [TC, BC] = (0, IC.useState)(null), [XC, mC] = (0, IC.useState)(null), [LC, lC] = (0, IC.useState)(0), eC = (0, IC.useRef)(null), sC = (0, IC.useRef)(new Set), jC = (0, wC.k)(HC), KC = PC.isLoggedIn();
      (0, IC.useEffect)((() => {
        BC(null)
      }), [KC]), (0, IC.useEffect)((() => {
        if (null === XC) return;
        const CC = setTimeout((() => {
          mC(null)
        }), EC);
        return () => {
          clearTimeout(CC)
        }
      }), [XC]);
      const YC = null === TC || void 0 === TC ? void 0 : TC.reason;
      if ((0, IC.useEffect)((() => {
          var CC, FC;
          "enter" === bC.kind && "invalid" === YC && (null === (CC = eC.current) || void 0 === CC || CC.focus(), null === (FC = eC.current) || void 0 === FC || FC.select())
        }), [bC.kind, YC]), "on" !== SC) return (0, ZC.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, ZC.jsx)(NC.c, {
          children: UC("giftCardRedeem:title")
        }), null === SC ? (0, ZC.jsx)(pC.b, {}) : (0, ZC.jsx)("div", {
          className: "GiftCardRedeemText",
          children: UC("offSite" === SC ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function rC() {
        if (null === jC || dC) return;
        hC(!0), BC(null);
        const CC = await OC(jC),
          FC = !0 === CC.ok ? null : CC,
          zC = "failed" === (null === FC || void 0 === FC ? void 0 : FC.reason) && !0 !== FC.unsent;
        if ((null === FC || zC) && yC.premiumCurrencyWalletStore.refresh(), aC.current) {
          if (hC(!1), zC && sC.current.add(jC), !0 === CC.ok) {
            const FC = !0 === CC.alreadyRedeemed && !sC.current.has(jC);
            return sC.current.delete(jC), QC({
              kind: "done",
              gems: CC.gems,
              balance: CC.balance,
              alreadyRedeemed: FC
            }), void(FC || lC((CC => CC + 1)))
          }
          BC(FC), (0, xC.k)(FC) && (mC(jC), QC({
            kind: "enter"
          }))
        }
      }
      const AC = TC && (0, ZC.jsx)("div", {
          className: ("notYetRedeemable" === TC.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, xC.e)(UC, TC)
        }),
        oC = (0, ZC.jsx)(tC.b, {
          disabled: dC,
          onClick: () => {
            BC(null), QC({
              kind: "enter"
            })
          },
          children: UC("giftCardRedeem:changeCode")
        });
      if ("done" === bC.kind) return (0, ZC.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, ZC.jsx)(GC.e, {
          showSignal: LC
        }), bC.alreadyRedeemed ? (0, ZC.jsxs)(ZC.Fragment, {
          children: [(0, ZC.jsx)(NC.c, {
            children: UC("giftCardRedeem:title")
          }), (0, ZC.jsx)("div", {
            className: "GiftCardRedeemText",
            children: UC("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, ZC.jsxs)(ZC.Fragment, {
          children: [(0, ZC.jsx)(NC.c, {
            children: UC("giftCardRedeem:doneTitle")
          }), (0, ZC.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, ZC.jsx)(nC.g, {
              amount: bC.gems
            })]
          })]
        }), (0, ZC.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [UC("giftCardRedeem:balance"), " ", (0, ZC.jsx)(nC.g, {
            amount: bC.balance
          })]
        }), (0, ZC.jsx)(MC.q, {
          className: "GiftCardRedeemPrimary",
          onClick: zC,
          children: UC("giftCardRedeem:spend")
        }), (0, ZC.jsx)(tC.b, {
          onClick: () => {
            RC(""), QC({
              kind: "enter"
            })
          },
          children: UC("giftCardRedeem:another")
        })]
      });
      if ("confirm" === bC.kind && (WC || !KC)) return (0, ZC.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, ZC.jsx)(NC.c, {
          children: UC("giftCardRedeem:loginTitle")
        }), WC ? (0, ZC.jsx)(pC.b, {}) : (0, ZC.jsxs)(ZC.Fragment, {
          children: [(0, ZC.jsx)("div", {
            className: "GiftCardRedeemText",
            children: UC("giftCardRedeem:loginText")
          }), (0, ZC.jsx)(vC.d, {
            showProgressUpdateMessage: !1
          })]
        }), oC]
      });
      if ("confirm" === bC.kind && null !== jC) {
        const CC = PC.getPlayerName();
        return (0, ZC.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, ZC.jsx)(NC.c, {
            children: UC("giftCardRedeem:title")
          }), (0, ZC.jsx)("div", {
            className: "GiftCardRedeemText",
            children: UC("giftCardRedeem:confirmTo", {
              name: CC
            })
          }), (0, ZC.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, wC.h)(jC)
          }), AC, (0, ZC.jsx)(MC.q, {
            className: "GiftCardRedeemPrimary",
            loading: dC,
            padDefaultFocus: !0,
            onClick: () => {
              rC()
            },
            children: UC("giftCardRedeem:redeem")
          }), (0, ZC.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [oC, !(0, cC.f)(VC) && (0, ZC.jsx)(tC.b, {
              disabled: dC,
              onClick: () => {
                (0, kC.e)(PC.whamm)
              },
              children: UC("giftCardRedeem:switchAccount", {
                name: CC
              })
            })]
          })]
        })
      }
      const CF = null !== jC && jC !== XC,
        FF = () => {
          CF && (BC(null), QC({
            kind: "confirm"
          }))
        };
      return (0, ZC.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, ZC.jsx)(NC.c, {
          children: UC("giftCardRedeem:title")
        }), (0, ZC.jsx)(iC.e, {
          className: "GiftCardRedeemInput",
          domRef: eC,
          defaultValue: HC,
          placeholderText: UC("giftCardRedeem:codePlaceholder"),
          ariaLabel: UC("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: CC => {
            RC(CC), null === TC || null !== XC && (0, wC.k)(CC) === XC || BC(null)
          },
          onEnter: FF
        }), AC, null === TC && uC(HC) && (0, ZC.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: UC("giftCardRedeem:codeShape")
        }), (0, ZC.jsx)(MC.q, {
          className: "GiftCardRedeemPrimary",
          disabled: !CF,
          onClick: FF,
          children: UC("general:continue")
        })]
      })
    }
  },
  39847: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      h: () => gC
    });
    var IC = zC(119),
      wC = zC(5027);

    function cC() {
      const CC = IC.featureFlags.isOwnTopLevelSite,
        FC = wC.c.useAnswer(CC);
      return CC ? null === FC ? null : FC ? "on" : "off" : "offSite"
    }

    function gC() {
      return "on" === cC()
    }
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
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);