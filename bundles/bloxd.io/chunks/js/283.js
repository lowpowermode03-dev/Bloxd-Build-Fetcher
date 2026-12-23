export const id = 283;
export const ids = [283];
export const modules = {
  39106: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => CV
    });
    var kV = FV(76),
      iV = FV(39127),
      lV = FV(21),
      fV = FV(1565),
      KV = FV(4713),
      yV = FV(7270),
      IV = FV(1981),
      dV = FV(2984),
      XV = FV(1988),
      MV = FV(4260),
      LV = FV(1979),
      jV = FV(1683),
      RV = FV(2351),
      eV = FV(2991),
      gV = FV(3024),
      YV = FV(1472),
      wV = FV(453),
      oV = FV(1572),
      OV = FV(1475),
      tV = FV(39111),
      qV = FV(2524);
    const AV = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function TV(VV, GV, FV) {
      let kV, iV;
      try {
        kV = await GV()
      } catch (fV) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", fV), fV instanceof qV.c ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        iV = await VV(tV.c, {
          code: FV,
          trafficCode: kV
        })
      } catch (fV) {
        return fV instanceof wV.e && 435 === fV.httpCode && fV.errorMessageForUser === tV.f ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", fV), {
          ok: !1,
          reason: "failed"
        })
      }
      const lV = function(VV) {
        if ("object" !== typeof VV || null === VV) return null;
        const GV = VV;
        if (!0 === GV.ok) {
          if ("number" !== typeof GV.gems || "number" !== typeof GV.balance) return null;
          const VV = {
            ok: !0,
            gems: GV.gems,
            balance: GV.balance
          };
          return !0 === GV.alreadyRedeemed ? {
            ...VV,
            alreadyRedeemed: !0
          } : VV
        }
        if (!1 !== GV.ok || "string" !== typeof GV.reason) return null;
        switch (GV.reason) {
          case "notYetRedeemable":
            return "number" === typeof GV.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: GV.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof GV.retryAt ? {
              ok: !1,
              reason: GV.reason,
              retryAt: GV.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: AV.has(GV.reason) ? GV.reason : "unavailable"
        }
      }(iV);
      return null === lV ? (console.error("Redeeming a gift card got an answer it can't read:", iV), {
        ok: !1,
        reason: "failed"
      }) : lV
    }
    var cV = FV(39100),
      pV = FV(39119),
      aV = FV(1444);
    const BV = 6e4,
      mV = 5e3;

    function DV(VV) {
      return null === (0, iV.h)(VV) && VV.replace(/[\s-]/g, "").length >= iV.c
    }

    function CV(VV) {
      let {
        initialCode: GV,
        onSpend: FV
      } = VV;
      const {
        t: tV
      } = (0, fV.D)(), qV = function() {
        const VV = (0, cV.e)(),
          [GV, FV] = (0, kV.useState)(!1);
        return (0, kV.useEffect)((() => {
          if (null !== VV) return;
          const GV = setTimeout((() => {
            FV(!0)
          }), mV);
          return () => {
            clearTimeout(GV)
          }
        }), [VV]), null !== VV && void 0 !== VV ? VV : GV ? "on" : null
      }(), {
        userContext: AV,
        isUserContextUpdating: CV
      } = (0, YV.e)(), {
        gameState: UV
      } = (0, lV.l)(["gameState"]), JV = (0, gV.d)(), [EV, uV] = (0, kV.useState)((() => function(VV) {
        if (null === VV) return "";
        const GV = (0, iV.h)(VV);
        return null === GV ? VV : (0, iV.f)(GV)
      }(GV))), [rV, ZV] = (0, kV.useState)({
        kind: "enter"
      }), [WV, vV] = (0, kV.useState)(!1), [SV, PV] = (0, kV.useState)(null), [HV, nV] = (0, kV.useState)(null), [xV, sV] = (0, kV.useState)(0), NV = (0, kV.useRef)(null), zV = (0, kV.useRef)(new Set), bV = (0, iV.h)(EV), hV = AV.isLoggedIn();
      (0, kV.useEffect)((() => {
        PV(null)
      }), [hV]), (0, kV.useEffect)((() => {
        if (null === HV) return;
        const VV = setTimeout((() => {
          nV(null)
        }), BV);
        return () => {
          clearTimeout(VV)
        }
      }), [HV]);
      const QV = null === SV || void 0 === SV ? void 0 : SV.reason;
      if ((0, kV.useEffect)((() => {
          var VV, GV;
          "enter" === rV.kind && "invalid" === QV && (null === (VV = NV.current) || void 0 === VV || VV.focus(), null === (GV = NV.current) || void 0 === GV || GV.select())
        }), [rV.kind, QV]), "on" !== qV) return (0, aV.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, aV.jsx)(jV.d, {
          children: tV("giftCardRedeem:title")
        }), null === qV ? (0, aV.jsx)(XV.c, {}) : (0, aV.jsx)("div", {
          className: "GiftCardRedeemText",
          children: tV("offSite" === qV ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function VG() {
        if (null === bV || WV) return;
        vV(!0), PV(null);
        const VV = await
        function(VV) {
          return TV(((VV, GV) => (0, OV.postJsonWithMetricsCookiesAndJsonResponse)(`${oV.clientSideServerUrls.indexUrl}${VV}`, GV, {
            retries: 1,
            onFailedAttempt: VV => {
              if (!(VV instanceof wV.e && 401 === VV.httpCode)) throw VV
            }
          })), (async () => await (await OV.userContextManager.getCurrentUserContext()).getTrafficCode()), VV)
        }(bV), GV = !0 === VV.ok ? null : VV, FV = "failed" === (null === GV || void 0 === GV ? void 0 : GV.reason) && !0 !== GV.unsent;
        if ((null === GV || FV) && KV.premiumCurrencyWalletStore.refresh(), JV.current) {
          if (vV(!1), FV && zV.current.add(bV), !0 === VV.ok) {
            const GV = !0 === VV.alreadyRedeemed && !zV.current.has(bV);
            return zV.current.delete(bV), ZV({
              kind: "done",
              gems: VV.gems,
              balance: VV.balance,
              alreadyRedeemed: GV
            }), void(GV || sV((VV => VV + 1)))
          }
          PV(GV), (0, pV.j)(GV) && (nV(bV), ZV({
            kind: "enter"
          }))
        }
      }
      const GG = SV && (0, aV.jsx)("div", {
          className: ("notYetRedeemable" === SV.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, pV.b)(tV, SV)
        }),
        FG = (0, aV.jsx)(eV.c, {
          disabled: WV,
          onClick: () => {
            PV(null), ZV({
              kind: "enter"
            })
          },
          children: tV("giftCardRedeem:changeCode")
        });
      if ("done" === rV.kind) return (0, aV.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, aV.jsx)(IV.c, {
          showSignal: xV
        }), rV.alreadyRedeemed ? (0, aV.jsxs)(aV.Fragment, {
          children: [(0, aV.jsx)(jV.d, {
            children: tV("giftCardRedeem:title")
          }), (0, aV.jsx)("div", {
            className: "GiftCardRedeemText",
            children: tV("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, aV.jsxs)(aV.Fragment, {
          children: [(0, aV.jsx)(jV.d, {
            children: tV("giftCardRedeem:doneTitle")
          }), (0, aV.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, aV.jsx)(MV.j, {
              amount: rV.gems
            })]
          })]
        }), (0, aV.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [tV("giftCardRedeem:balance"), " ", (0, aV.jsx)(MV.j, {
            amount: rV.balance
          })]
        }), (0, aV.jsx)(LV.h, {
          className: "GiftCardRedeemPrimary",
          onClick: FV,
          children: tV("giftCardRedeem:spend")
        }), (0, aV.jsx)(eV.c, {
          onClick: () => {
            uV(""), ZV({
              kind: "enter"
            })
          },
          children: tV("giftCardRedeem:another")
        })]
      });
      if ("confirm" === rV.kind && (CV || !hV)) return (0, aV.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, aV.jsx)(jV.d, {
          children: tV("giftCardRedeem:loginTitle")
        }), CV ? (0, aV.jsx)(XV.c, {}) : (0, aV.jsxs)(aV.Fragment, {
          children: [(0, aV.jsx)("div", {
            className: "GiftCardRedeemText",
            children: tV("giftCardRedeem:loginText")
          }), (0, aV.jsx)(dV.e, {
            showProgressUpdateMessage: !1
          })]
        }), FG]
      });
      if ("confirm" === rV.kind && null !== bV) {
        const VV = AV.getPlayerName();
        return (0, aV.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, aV.jsx)(jV.d, {
            children: tV("giftCardRedeem:title")
          }), (0, aV.jsx)("div", {
            className: "GiftCardRedeemText",
            children: tV("giftCardRedeem:confirmTo", {
              name: VV
            })
          }), (0, aV.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, iV.f)(bV)
          }), GG, (0, aV.jsx)(LV.h, {
            className: "GiftCardRedeemPrimary",
            loading: WV,
            padDefaultFocus: !0,
            onClick: () => {
              VG()
            },
            children: tV("giftCardRedeem:redeem")
          }), (0, aV.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [FG, !(0, lV.f)(UV) && (0, aV.jsx)(eV.c, {
              disabled: WV,
              onClick: () => {
                (0, yV.i)(AV.whamm)
              },
              children: tV("giftCardRedeem:switchAccount", {
                name: VV
              })
            })]
          })]
        })
      }
      const kG = null !== bV && bV !== HV,
        iG = () => {
          kG && (PV(null), ZV({
            kind: "confirm"
          }))
        };
      return (0, aV.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, aV.jsx)(jV.d, {
          children: tV("giftCardRedeem:title")
        }), (0, aV.jsx)(RV.c, {
          className: "GiftCardRedeemInput",
          domRef: NV,
          defaultValue: EV,
          placeholderText: tV("giftCardRedeem:codePlaceholder"),
          ariaLabel: tV("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: VV => {
            uV(VV), null === SV || null !== HV && (0, iV.h)(VV) === HV || PV(null)
          },
          onEnter: iG
        }), GG, null === SV && DV(EV) && (0, aV.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: tV("giftCardRedeem:codeShape")
        }), (0, aV.jsx)(LV.h, {
          className: "GiftCardRedeemPrimary",
          disabled: !kG,
          onClick: iG,
          children: tV("general:continue")
        })]
      })
    }
  },
  39100: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      g: () => fV
    });
    var kV = FV(116),
      iV = FV(4236);

    function lV() {
      const VV = kV.featureFlags.isOwnTopLevelSite,
        GV = iV.c.useAnswer(VV);
      return VV ? null === GV ? null : GV ? "on" : "off" : "offSite"
    }

    function fV() {
      return "on" === lV()
    }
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
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);