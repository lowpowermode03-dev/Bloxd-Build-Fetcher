export const id = 288;
export const ids = [288];
export const modules = {
  39872: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => om
    });
    var dm = Um(50),
      xm = Um(39889),
      Am = Um(14),
      Dm = Um(1471),
      Bm = Um(5352),
      Pm = Um(7861),
      Lm = Um(1953),
      Fm = Um(3076),
      hm = Um(1957),
      bm = Um(4911),
      am = Um(1946),
      km = Um(1585),
      Rm = Um(2317),
      lm = Um(3097),
      Im = Um(3135),
      Nm = Um(1376),
      sm = Um(454),
      pm = Um(1478),
      Mm = Um(1385),
      Km = Um(39878),
      Qm = Um(2569);
    const qm = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function cm(mm, Hm, Um) {
      let dm, xm;
      try {
        dm = await Hm()
      } catch (Dm) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", Dm), Dm instanceof Qm.d ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        xm = await mm(Km.g, {
          code: Um,
          trafficCode: dm
        })
      } catch (Dm) {
        return Dm instanceof sm.b && 435 === Dm.httpCode && Dm.errorMessageForUser === Km.i ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", Dm), {
          ok: !1,
          reason: "failed"
        })
      }
      const Am = function(mm) {
        if ("object" !== typeof mm || null === mm) return null;
        const Hm = mm;
        if (!0 === Hm.ok) {
          if ("number" !== typeof Hm.gems || "number" !== typeof Hm.balance) return null;
          const mm = {
            ok: !0,
            gems: Hm.gems,
            balance: Hm.balance
          };
          return !0 === Hm.alreadyRedeemed ? {
            ...mm,
            alreadyRedeemed: !0
          } : mm
        }
        if (!1 !== Hm.ok || "string" !== typeof Hm.reason) return null;
        switch (Hm.reason) {
          case "notYetRedeemable":
            return "number" === typeof Hm.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: Hm.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof Hm.retryAt ? {
              ok: !1,
              reason: Hm.reason,
              retryAt: Hm.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: qm.has(Hm.reason) ? Hm.reason : "unavailable"
        }
      }(xm);
      return null === Am ? (console.error("Redeeming a gift card got an answer it can't read:", xm), {
        ok: !1,
        reason: "failed"
      }) : Am
    }
    var Xm = Um(39870),
      tm = Um(39882),
      jm = Um(1361);
    const Zm = 6e4,
      Cm = 5e3;

    function nm(mm) {
      return null === (0, xm.j)(mm) && mm.replace(/[\s-]/g, "").length >= xm.e
    }

    function om(mm) {
      let {
        initialCode: Hm,
        onSpend: Um
      } = mm;
      const {
        t: Km
      } = (0, Dm.I)(), Qm = function() {
        const mm = (0, Xm.d)(),
          [Hm, Um] = (0, dm.useState)(!1);
        return (0, dm.useEffect)((() => {
          if (null !== mm) return;
          const Hm = setTimeout((() => {
            Um(!0)
          }), Cm);
          return () => {
            clearTimeout(Hm)
          }
        }), [mm]), null !== mm && void 0 !== mm ? mm : Hm ? "on" : null
      }(), {
        userContext: qm,
        isUserContextUpdating: om
      } = (0, Nm.e)(), {
        gameState: zm
      } = (0, Am.l)(["gameState"]), Jm = (0, Im.b)(), [um, Tm] = (0, dm.useState)((() => function(mm) {
        if (null === mm) return "";
        const Hm = (0, xm.j)(mm);
        return null === Hm ? mm : (0, xm.g)(Hm)
      }(Hm))), [em, Sm] = (0, dm.useState)({
        kind: "enter"
      }), [rm, gm] = (0, dm.useState)(!1), [ym, Em] = (0, dm.useState)(null), [Vm, Wm] = (0, dm.useState)(null), [Om, fm] = (0, dm.useState)(0), Gm = (0, dm.useRef)(null), wm = (0, dm.useRef)(new Set), Ym = (0, xm.j)(um), im = qm.isLoggedIn();
      (0, dm.useEffect)((() => {
        Em(null)
      }), [im]), (0, dm.useEffect)((() => {
        if (null === Vm) return;
        const mm = setTimeout((() => {
          Wm(null)
        }), Zm);
        return () => {
          clearTimeout(mm)
        }
      }), [Vm]);
      const mH = null === ym || void 0 === ym ? void 0 : ym.reason;
      if ((0, dm.useEffect)((() => {
          var mm, Hm;
          "enter" === em.kind && "invalid" === mH && (null === (mm = Gm.current) || void 0 === mm || mm.focus(), null === (Hm = Gm.current) || void 0 === Hm || Hm.select())
        }), [em.kind, mH]), "on" !== Qm) return (0, jm.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, jm.jsx)(km.b, {
          children: Km("giftCardRedeem:title")
        }), null === Qm ? (0, jm.jsx)(hm.e, {}) : (0, jm.jsx)("div", {
          className: "GiftCardRedeemText",
          children: Km("offSite" === Qm ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function HH() {
        if (null === Ym || rm) return;
        gm(!0), Em(null);
        const mm = await
        function(mm) {
          return cm(((mm, Hm) => (0, Mm.postJsonWithMetricsCookiesAndJsonResponse)(`${pm.clientSideServerUrls.indexUrl}${mm}`, Hm, {
            retries: 1,
            onFailedAttempt: mm => {
              if (!(mm instanceof sm.b && 401 === mm.httpCode)) throw mm
            }
          })), (async () => await (await Mm.userContextManager.getCurrentUserContext()).getTrafficCode()), mm)
        }(Ym), Hm = !0 === mm.ok ? null : mm, Um = "failed" === (null === Hm || void 0 === Hm ? void 0 : Hm.reason) && !0 !== Hm.unsent;
        if ((null === Hm || Um) && Bm.premiumCurrencyWalletStore.refresh(), Jm.current) {
          if (gm(!1), Um && wm.current.add(Ym), !0 === mm.ok) {
            const Hm = !0 === mm.alreadyRedeemed && !wm.current.has(Ym);
            return wm.current.delete(Ym), Sm({
              kind: "done",
              gems: mm.gems,
              balance: mm.balance,
              alreadyRedeemed: Hm
            }), void(Hm || fm((mm => mm + 1)))
          }
          Em(Hm), (0, tm.m)(Hm) && (Wm(Ym), Sm({
            kind: "enter"
          }))
        }
      }
      const UH = ym && (0, jm.jsx)("div", {
          className: ("notYetRedeemable" === ym.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, tm.e)(Km, ym)
        }),
        dH = (0, jm.jsx)(lm.b, {
          disabled: rm,
          onClick: () => {
            Em(null), Sm({
              kind: "enter"
            })
          },
          children: Km("giftCardRedeem:changeCode")
        });
      if ("done" === em.kind) return (0, jm.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, jm.jsx)(Lm.b, {
          showSignal: Om
        }), em.alreadyRedeemed ? (0, jm.jsxs)(jm.Fragment, {
          children: [(0, jm.jsx)(km.b, {
            children: Km("giftCardRedeem:title")
          }), (0, jm.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Km("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, jm.jsxs)(jm.Fragment, {
          children: [(0, jm.jsx)(km.b, {
            children: Km("giftCardRedeem:doneTitle")
          }), (0, jm.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, jm.jsx)(bm.d, {
              amount: em.gems
            })]
          })]
        }), (0, jm.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [Km("giftCardRedeem:balance"), " ", (0, jm.jsx)(bm.d, {
            amount: em.balance
          })]
        }), (0, jm.jsx)(am.h, {
          className: "GiftCardRedeemPrimary",
          onClick: Um,
          children: Km("giftCardRedeem:spend")
        }), (0, jm.jsx)(lm.b, {
          onClick: () => {
            Tm(""), Sm({
              kind: "enter"
            })
          },
          children: Km("giftCardRedeem:another")
        })]
      });
      if ("confirm" === em.kind && (om || !im)) return (0, jm.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, jm.jsx)(km.b, {
          children: Km("giftCardRedeem:loginTitle")
        }), om ? (0, jm.jsx)(hm.e, {}) : (0, jm.jsxs)(jm.Fragment, {
          children: [(0, jm.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Km("giftCardRedeem:loginText")
          }), (0, jm.jsx)(Fm.d, {
            showProgressUpdateMessage: !1
          })]
        }), dH]
      });
      if ("confirm" === em.kind && null !== Ym) {
        const mm = qm.getPlayerName();
        return (0, jm.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, jm.jsx)(km.b, {
            children: Km("giftCardRedeem:title")
          }), (0, jm.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Km("giftCardRedeem:confirmTo", {
              name: mm
            })
          }), (0, jm.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, xm.g)(Ym)
          }), UH, (0, jm.jsx)(am.h, {
            className: "GiftCardRedeemPrimary",
            loading: rm,
            padDefaultFocus: !0,
            onClick: () => {
              HH()
            },
            children: Km("giftCardRedeem:redeem")
          }), (0, jm.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [dH, !(0, Am.e)(zm) && (0, jm.jsx)(lm.b, {
              disabled: rm,
              onClick: () => {
                (0, Pm.f)(qm.whamm)
              },
              children: Km("giftCardRedeem:switchAccount", {
                name: mm
              })
            })]
          })]
        })
      }
      const xH = null !== Ym && Ym !== Vm,
        AH = () => {
          xH && (Em(null), Sm({
            kind: "confirm"
          }))
        };
      return (0, jm.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, jm.jsx)(km.b, {
          children: Km("giftCardRedeem:title")
        }), (0, jm.jsx)(Rm.b, {
          className: "GiftCardRedeemInput",
          domRef: Gm,
          defaultValue: um,
          placeholderText: Km("giftCardRedeem:codePlaceholder"),
          ariaLabel: Km("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: mm => {
            Tm(mm), null === ym || null !== Vm && (0, xm.j)(mm) === Vm || Em(null)
          },
          onEnter: AH
        }), UH, null === ym && nm(um) && (0, jm.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: Km("giftCardRedeem:codeShape")
        }), (0, jm.jsx)(am.h, {
          className: "GiftCardRedeemPrimary",
          disabled: !xH,
          onClick: AH,
          children: Km("general:continue")
        })]
      })
    }
  },
  39870: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      g: () => Dm
    });
    var dm = Um(92),
      xm = Um(4893);

    function Am() {
      const mm = dm.featureFlags.isOwnTopLevelSite,
        Hm = xm.c.useAnswer(mm);
      return mm ? null === Hm ? null : Hm ? "on" : "off" : "offSite"
    }

    function Dm() {
      return "on" === Am()
    }
  },
  39882: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      i: () => xm,
      m: () => Bm
    });
    var dm = Um(39878);

    function xm(mm) {
      return new Date(mm).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function Am(mm) {
      const Hm = new Date(mm);
      return Hm.toDateString() === (new Date).toDateString() ? Hm.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : xm(mm)
    }

    function Dm(mm, Hm) {
      switch (Hm.reason) {
        case "notYetRedeemable":
          return mm("giftCardRedeem:notYetRedeemable", {
            time: xm(Hm.redeemableAt)
          });
        case "verifyHuman":
          return mm("accountRecovery:verifyHuman");
        case "tooFast":
          return mm(dm.i);
        case "rateLimited":
        case "dailyLimit":
          return mm(`giftCardRedeem:${Hm.reason}`, {
            time: Am(Hm.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return mm(`giftCardRedeem:${Hm.reason}`)
      }
    }

    function Bm(mm) {
      return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
    }
  },
  39878: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      g: () => dm,
      i: () => Am,
      k: () => Bm,
      n: () => Dm
    });
    const dm = "/index/gift-cards/redeem",
      xm = "/index/gift-cards/purchased",
      Am = "giftCardRedeem:tooFast";

    function Dm(mm) {
      return "notRequired" !== (null === mm || void 0 === mm ? void 0 : mm.cancellationWaiver)
    }
    const Bm = {
      cancellationWaiver: "1"
    }
  },
  39889: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      g: () => Bm,
      j: () => Dm
    });
    const dm = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      xm = 16,
      Am = 4;

    function Dm(mm) {
      const Hm = mm.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (Hm.length !== xm) return null;
      for (const Um of Hm)
        if (!dm.includes(Um)) return null;
      return Hm
    }

    function Bm(mm) {
      const Hm = [];
      for (let Um = 0; Um < mm.length; Um += Am) Hm.push(mm.slice(Um, Um + Am));
      return Hm.join("-")
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);