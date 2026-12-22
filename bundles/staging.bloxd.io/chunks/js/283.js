export const id = 283;
export const ids = [283];
export const modules = {
  38975: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ak
    });
    var Qk = Gk(68),
      hk = Gk(38992),
      ck = Gk(19),
      xk = Gk(1424),
      Hk = Gk(4650),
      Jk = Gk(7216),
      dk = Gk(1919),
      Zk = Gk(2940),
      jk = Gk(1922),
      Mk = Gk(4204),
      nk = Gk(1913),
      ek = Gk(1533),
      Xk = Gk(2214),
      Uk = Gk(2948),
      gk = Gk(2983),
      lk = Gk(1355),
      pk = Gk(730),
      qk = Gk(1439),
      Ck = Gk(1362),
      Rk = Gk(38980),
      Pk = Gk(2435);
    const Lk = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function ik(kk, mk, Gk) {
      let Qk, hk;
      try {
        Qk = await mk()
      } catch (xk) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", xk), xk instanceof Pk.b ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        hk = await kk(Rk.g, {
          code: Gk,
          trafficCode: Qk
        })
      } catch (xk) {
        return xk instanceof pk.b && 435 === xk.httpCode && xk.errorMessageForUser === Rk.h ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", xk), {
          ok: !1,
          reason: "failed"
        })
      }
      const ck = function(kk) {
        if ("object" !== typeof kk || null === kk) return null;
        const mk = kk;
        if (!0 === mk.ok) {
          if ("number" !== typeof mk.gems || "number" !== typeof mk.balance) return null;
          const kk = {
            ok: !0,
            gems: mk.gems,
            balance: mk.balance
          };
          return !0 === mk.alreadyRedeemed ? {
            ...kk,
            alreadyRedeemed: !0
          } : kk
        }
        if (!1 !== mk.ok || "string" !== typeof mk.reason) return null;
        switch (mk.reason) {
          case "notYetRedeemable":
            return "number" === typeof mk.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: mk.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof mk.retryAt ? {
              ok: !1,
              reason: mk.reason,
              retryAt: mk.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: Lk.has(mk.reason) ? mk.reason : "unavailable"
        }
      }(hk);
      return null === ck ? (console.error("Redeeming a gift card got an answer it can't read:", hk), {
        ok: !1,
        reason: "failed"
      }) : ck
    }
    var Ik = Gk(38973),
      Tk = Gk(38989),
      vk = Gk(1322);
    const Sk = 6e4,
      uk = 5e3;

    function Dk(kk) {
      return null === (0, hk.i)(kk) && kk.replace(/[\s-]/g, "").length >= hk.b
    }

    function ak(kk) {
      let {
        initialCode: mk,
        onSpend: Gk
      } = kk;
      const {
        t: Rk
      } = (0, xk.F)(), Pk = function() {
        const kk = (0, Ik.e)(),
          [mk, Gk] = (0, Qk.useState)(!1);
        return (0, Qk.useEffect)((() => {
          if (null !== kk) return;
          const mk = setTimeout((() => {
            Gk(!0)
          }), uk);
          return () => {
            clearTimeout(mk)
          }
        }), [kk]), null !== kk && void 0 !== kk ? kk : mk ? "on" : null
      }(), {
        userContext: Lk,
        isUserContextUpdating: ak
      } = (0, lk.b)(), {
        gameState: wk
      } = (0, ck.o)(["gameState"]), Ek = (0, gk.b)(), [Yk, Ok] = (0, Qk.useState)((() => function(kk) {
        if (null === kk) return "";
        const mk = (0, hk.i)(kk);
        return null === mk ? kk : (0, hk.e)(mk)
      }(mk))), [Kk, bk] = (0, Qk.useState)({
        kind: "enter"
      }), [tk, Bk] = (0, Qk.useState)(!1), [Nk, Wk] = (0, Qk.useState)(null), [Vk, zk] = (0, Qk.useState)(null), [Ak, yk] = (0, Qk.useState)(0), Fk = (0, Qk.useRef)(null), fk = (0, Qk.useRef)(new Set), rk = (0, hk.i)(Yk), sk = Lk.isLoggedIn();
      (0, Qk.useEffect)((() => {
        Wk(null)
      }), [sk]), (0, Qk.useEffect)((() => {
        if (null === Vk) return;
        const kk = setTimeout((() => {
          zk(null)
        }), Sk);
        return () => {
          clearTimeout(kk)
        }
      }), [Vk]);
      const km = null === Nk || void 0 === Nk ? void 0 : Nk.reason;
      if ((0, Qk.useEffect)((() => {
          var kk, mk;
          "enter" === Kk.kind && "invalid" === km && (null === (kk = Fk.current) || void 0 === kk || kk.focus(), null === (mk = Fk.current) || void 0 === mk || mk.select())
        }), [Kk.kind, km]), "on" !== Pk) return (0, vk.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, vk.jsx)(ek.d, {
          children: Rk("giftCardRedeem:title")
        }), null === Pk ? (0, vk.jsx)(jk.b, {}) : (0, vk.jsx)("div", {
          className: "GiftCardRedeemText",
          children: Rk("offSite" === Pk ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function mm() {
        if (null === rk || tk) return;
        Bk(!0), Wk(null);
        const kk = await
        function(kk) {
          return ik(((kk, mk) => (0, Ck.postJsonWithMetricsCookiesAndJsonResponse)(`${qk.clientSideServerUrls.indexUrl}${kk}`, mk, {
            retries: 1,
            onFailedAttempt: kk => {
              if (!(kk instanceof pk.b && 401 === kk.httpCode)) throw kk
            }
          })), (async () => await (await Ck.userContextManager.getCurrentUserContext()).getTrafficCode()), kk)
        }(rk), mk = !0 === kk.ok ? null : kk, Gk = "failed" === (null === mk || void 0 === mk ? void 0 : mk.reason) && !0 !== mk.unsent;
        if ((null === mk || Gk) && Hk.premiumCurrencyWalletStore.refresh(), Ek.current) {
          if (Bk(!1), Gk && fk.current.add(rk), !0 === kk.ok) {
            const mk = !0 === kk.alreadyRedeemed && !fk.current.has(rk);
            return fk.current.delete(rk), bk({
              kind: "done",
              gems: kk.gems,
              balance: kk.balance,
              alreadyRedeemed: mk
            }), void(mk || yk((kk => kk + 1)))
          }
          Wk(mk), (0, Tk.j)(mk) && (zk(rk), bk({
            kind: "enter"
          }))
        }
      }
      const Gm = Nk && (0, vk.jsx)("div", {
          className: ("notYetRedeemable" === Nk.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, Tk.e)(Rk, Nk)
        }),
        Qm = (0, vk.jsx)(Uk.b, {
          disabled: tk,
          onClick: () => {
            Wk(null), bk({
              kind: "enter"
            })
          },
          children: Rk("giftCardRedeem:changeCode")
        });
      if ("done" === Kk.kind) return (0, vk.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, vk.jsx)(dk.c, {
          showSignal: Ak
        }), Kk.alreadyRedeemed ? (0, vk.jsxs)(vk.Fragment, {
          children: [(0, vk.jsx)(ek.d, {
            children: Rk("giftCardRedeem:title")
          }), (0, vk.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Rk("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, vk.jsxs)(vk.Fragment, {
          children: [(0, vk.jsx)(ek.d, {
            children: Rk("giftCardRedeem:doneTitle")
          }), (0, vk.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, vk.jsx)(Mk.f, {
              amount: Kk.gems
            })]
          })]
        }), (0, vk.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [Rk("giftCardRedeem:balance"), " ", (0, vk.jsx)(Mk.f, {
            amount: Kk.balance
          })]
        }), (0, vk.jsx)(nk.k, {
          className: "GiftCardRedeemPrimary",
          onClick: Gk,
          children: Rk("giftCardRedeem:spend")
        }), (0, vk.jsx)(Uk.b, {
          onClick: () => {
            Ok(""), bk({
              kind: "enter"
            })
          },
          children: Rk("giftCardRedeem:another")
        })]
      });
      if ("confirm" === Kk.kind && (ak || !sk)) return (0, vk.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, vk.jsx)(ek.d, {
          children: Rk("giftCardRedeem:loginTitle")
        }), ak ? (0, vk.jsx)(jk.b, {}) : (0, vk.jsxs)(vk.Fragment, {
          children: [(0, vk.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Rk("giftCardRedeem:loginText")
          }), (0, vk.jsx)(Zk.d, {
            showProgressUpdateMessage: !1
          })]
        }), Qm]
      });
      if ("confirm" === Kk.kind && null !== rk) {
        const kk = Lk.getPlayerName();
        return (0, vk.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, vk.jsx)(ek.d, {
            children: Rk("giftCardRedeem:title")
          }), (0, vk.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Rk("giftCardRedeem:confirmTo", {
              name: kk
            })
          }), (0, vk.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, hk.e)(rk)
          }), Gm, (0, vk.jsx)(nk.k, {
            className: "GiftCardRedeemPrimary",
            loading: tk,
            padDefaultFocus: !0,
            onClick: () => {
              mm()
            },
            children: Rk("giftCardRedeem:redeem")
          }), (0, vk.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [Qm, !(0, ck.e)(wk) && (0, vk.jsx)(Uk.b, {
              disabled: tk,
              onClick: () => {
                (0, Jk.d)(Lk.whamm)
              },
              children: Rk("giftCardRedeem:switchAccount", {
                name: kk
              })
            })]
          })]
        })
      }
      const hm = null !== rk && rk !== Vk,
        cm = () => {
          hm && (Wk(null), bk({
            kind: "confirm"
          }))
        };
      return (0, vk.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, vk.jsx)(ek.d, {
          children: Rk("giftCardRedeem:title")
        }), (0, vk.jsx)(Xk.d, {
          className: "GiftCardRedeemInput",
          domRef: Fk,
          defaultValue: Yk,
          placeholderText: Rk("giftCardRedeem:codePlaceholder"),
          ariaLabel: Rk("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: kk => {
            Ok(kk), null === Nk || null !== Vk && (0, hk.i)(kk) === Vk || Wk(null)
          },
          onEnter: cm
        }), Gm, null === Nk && Dk(Yk) && (0, vk.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: Rk("giftCardRedeem:codeShape")
        }), (0, vk.jsx)(nk.k, {
          className: "GiftCardRedeemPrimary",
          disabled: !hm,
          onClick: cm,
          children: Rk("general:continue")
        })]
      })
    }
  },
  38973: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      g: () => xk
    });
    var Qk = Gk(110),
      hk = Gk(4176);

    function ck() {
      const kk = Qk.featureFlags.isOwnTopLevelSite,
        mk = hk.c.useAnswer(kk);
      return kk ? null === mk ? null : mk ? "on" : "off" : "offSite"
    }

    function xk() {
      return "on" === ck()
    }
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);