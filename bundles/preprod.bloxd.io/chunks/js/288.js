export const id = 288;
export const ids = [288];
export const modules = {
  39595: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => ah
    });
    var xh = Bh(52),
      Vh = Bh(39606),
      kh = Bh(19),
      Oh = Bh(1467),
      vh = Bh(5300),
      Zh = Bh(7686),
      Rh = Bh(1931),
      nh = Bh(2981),
      oh = Bh(1937),
      Wh = Bh(4803),
      Th = Bh(1924),
      Hh = Bh(1569),
      th = Bh(2240),
      fh = Bh(2989),
      Xh = Bh(3026),
      Kh = Bh(1388),
      mh = Bh(395),
      wh = Bh(1473),
      lh = Bh(1391),
      Ch = Bh(39602),
      ih = Bh(2527);
    const Yh = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function Qh(hh, bh, Bh) {
      let xh, Vh;
      try {
        xh = await bh()
      } catch (Oh) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", Oh), Oh instanceof ih.b ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        Vh = await hh(Ch.e, {
          code: Bh,
          trafficCode: xh
        })
      } catch (Oh) {
        return Oh instanceof mh.d && 435 === Oh.httpCode && Oh.errorMessageForUser === Ch.h ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", Oh), {
          ok: !1,
          reason: "failed"
        })
      }
      const kh = function(hh) {
        if ("object" !== typeof hh || null === hh) return null;
        const bh = hh;
        if (!0 === bh.ok) {
          if ("number" !== typeof bh.gems || "number" !== typeof bh.balance) return null;
          const hh = {
            ok: !0,
            gems: bh.gems,
            balance: bh.balance
          };
          return !0 === bh.alreadyRedeemed ? {
            ...hh,
            alreadyRedeemed: !0
          } : hh
        }
        if (!1 !== bh.ok || "string" !== typeof bh.reason) return null;
        switch (bh.reason) {
          case "notYetRedeemable":
            return "number" === typeof bh.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: bh.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof bh.retryAt ? {
              ok: !1,
              reason: bh.reason,
              retryAt: bh.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: Yh.has(bh.reason) ? bh.reason : "unavailable"
        }
      }(Vh);
      return null === kh ? (console.error("Redeeming a gift card got an answer it can't read:", Vh), {
        ok: !1,
        reason: "failed"
      }) : kh
    }
    var Lh = Bh(39587),
      ph = Bh(39604),
      dh = Bh(1364);
    const Ih = 6e4,
      Jh = 5e3;

    function Sh(hh) {
      return null === (0, Vh.e)(hh) && hh.replace(/[\s-]/g, "").length >= Vh.b
    }

    function ah(hh) {
      let {
        initialCode: bh,
        onSpend: Bh
      } = hh;
      const {
        t: Ch
      } = (0, Oh.D)(), ih = function() {
        const hh = (0, Lh.d)(),
          [bh, Bh] = (0, xh.useState)(!1);
        return (0, xh.useEffect)((() => {
          if (null !== hh) return;
          const bh = setTimeout((() => {
            Bh(!0)
          }), Jh);
          return () => {
            clearTimeout(bh)
          }
        }), [hh]), null !== hh && void 0 !== hh ? hh : bh ? "on" : null
      }(), {
        userContext: Yh,
        isUserContextUpdating: ah
      } = (0, Kh.e)(), {
        gameState: Nh
      } = (0, kh.m)(["gameState"]), gh = (0, Xh.b)(), [Fh, sh] = (0, xh.useState)((() => function(hh) {
        if (null === hh) return "";
        const bh = (0, Vh.e)(hh);
        return null === bh ? hh : (0, Vh.c)(bh)
      }(bh))), [qh, zh] = (0, xh.useState)({
        kind: "enter"
      }), [ch, Dh] = (0, xh.useState)(!1), [jh, eh] = (0, xh.useState)(null), [Gh, yh] = (0, xh.useState)(null), [Ph, rh] = (0, xh.useState)(0), Uh = (0, xh.useRef)(null), Ah = (0, xh.useRef)(new Set), Mh = (0, Vh.e)(Fh), Eh = Yh.isLoggedIn();
      (0, xh.useEffect)((() => {
        eh(null)
      }), [Eh]), (0, xh.useEffect)((() => {
        if (null === Gh) return;
        const hh = setTimeout((() => {
          yh(null)
        }), Ih);
        return () => {
          clearTimeout(hh)
        }
      }), [Gh]);
      const uh = null === jh || void 0 === jh ? void 0 : jh.reason;
      if ((0, xh.useEffect)((() => {
          var hh, bh;
          "enter" === qh.kind && "invalid" === uh && (null === (hh = Uh.current) || void 0 === hh || hh.focus(), null === (bh = Uh.current) || void 0 === bh || bh.select())
        }), [qh.kind, uh]), "on" !== ih) return (0, dh.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, dh.jsx)(Hh.e, {
          children: Ch("giftCardRedeem:title")
        }), null === ih ? (0, dh.jsx)(oh.c, {}) : (0, dh.jsx)("div", {
          className: "GiftCardRedeemText",
          children: Ch("offSite" === ih ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function hb() {
        if (null === Mh || ch) return;
        Dh(!0), eh(null);
        const hh = await
        function(hh) {
          return Qh(((hh, bh) => (0, lh.postJsonWithMetricsCookiesAndJsonResponse)(`${wh.clientSideServerUrls.indexUrl}${hh}`, bh, {
            retries: 1,
            onFailedAttempt: hh => {
              if (!(hh instanceof mh.d && 401 === hh.httpCode)) throw hh
            }
          })), (async () => await (await lh.userContextManager.getCurrentUserContext()).getTrafficCode()), hh)
        }(Mh), bh = !0 === hh.ok ? null : hh, Bh = "failed" === (null === bh || void 0 === bh ? void 0 : bh.reason) && !0 !== bh.unsent;
        if ((null === bh || Bh) && vh.premiumCurrencyWalletStore.refresh(), gh.current) {
          if (Dh(!1), Bh && Ah.current.add(Mh), !0 === hh.ok) {
            const bh = !0 === hh.alreadyRedeemed && !Ah.current.has(Mh);
            return Ah.current.delete(Mh), zh({
              kind: "done",
              gems: hh.gems,
              balance: hh.balance,
              alreadyRedeemed: bh
            }), void(bh || rh((hh => hh + 1)))
          }
          eh(bh), (0, ph.k)(bh) && (yh(Mh), zh({
            kind: "enter"
          }))
        }
      }
      const bb = jh && (0, dh.jsx)("div", {
          className: ("notYetRedeemable" === jh.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, ph.e)(Ch, jh)
        }),
        Bb = (0, dh.jsx)(fh.b, {
          disabled: ch,
          onClick: () => {
            eh(null), zh({
              kind: "enter"
            })
          },
          children: Ch("giftCardRedeem:changeCode")
        });
      if ("done" === qh.kind) return (0, dh.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, dh.jsx)(Rh.d, {
          showSignal: Ph
        }), qh.alreadyRedeemed ? (0, dh.jsxs)(dh.Fragment, {
          children: [(0, dh.jsx)(Hh.e, {
            children: Ch("giftCardRedeem:title")
          }), (0, dh.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Ch("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, dh.jsxs)(dh.Fragment, {
          children: [(0, dh.jsx)(Hh.e, {
            children: Ch("giftCardRedeem:doneTitle")
          }), (0, dh.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, dh.jsx)(Wh.j, {
              amount: qh.gems
            })]
          })]
        }), (0, dh.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [Ch("giftCardRedeem:balance"), " ", (0, dh.jsx)(Wh.j, {
            amount: qh.balance
          })]
        }), (0, dh.jsx)(Th.l, {
          className: "GiftCardRedeemPrimary",
          onClick: Bh,
          children: Ch("giftCardRedeem:spend")
        }), (0, dh.jsx)(fh.b, {
          onClick: () => {
            sh(""), zh({
              kind: "enter"
            })
          },
          children: Ch("giftCardRedeem:another")
        })]
      });
      if ("confirm" === qh.kind && (ah || !Eh)) return (0, dh.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, dh.jsx)(Hh.e, {
          children: Ch("giftCardRedeem:loginTitle")
        }), ah ? (0, dh.jsx)(oh.c, {}) : (0, dh.jsxs)(dh.Fragment, {
          children: [(0, dh.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Ch("giftCardRedeem:loginText")
          }), (0, dh.jsx)(nh.e, {
            showProgressUpdateMessage: !1
          })]
        }), Bb]
      });
      if ("confirm" === qh.kind && null !== Mh) {
        const hh = Yh.getPlayerName();
        return (0, dh.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, dh.jsx)(Hh.e, {
            children: Ch("giftCardRedeem:title")
          }), (0, dh.jsx)("div", {
            className: "GiftCardRedeemText",
            children: Ch("giftCardRedeem:confirmTo", {
              name: hh
            })
          }), (0, dh.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, Vh.c)(Mh)
          }), bb, (0, dh.jsx)(Th.l, {
            className: "GiftCardRedeemPrimary",
            loading: ch,
            padDefaultFocus: !0,
            onClick: () => {
              hb()
            },
            children: Ch("giftCardRedeem:redeem")
          }), (0, dh.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [Bb, !(0, kh.f)(Nh) && (0, dh.jsx)(fh.b, {
              disabled: ch,
              onClick: () => {
                (0, Zh.g)(Yh.whamm)
              },
              children: Ch("giftCardRedeem:switchAccount", {
                name: hh
              })
            })]
          })]
        })
      }
      const xb = null !== Mh && Mh !== Gh,
        Vb = () => {
          xb && (eh(null), zh({
            kind: "confirm"
          }))
        };
      return (0, dh.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, dh.jsx)(Hh.e, {
          children: Ch("giftCardRedeem:title")
        }), (0, dh.jsx)(th.b, {
          className: "GiftCardRedeemInput",
          domRef: Uh,
          defaultValue: Fh,
          placeholderText: Ch("giftCardRedeem:codePlaceholder"),
          ariaLabel: Ch("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: hh => {
            sh(hh), null === jh || null !== Gh && (0, Vh.e)(hh) === Gh || eh(null)
          },
          onEnter: Vb
        }), bb, null === jh && Sh(Fh) && (0, dh.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: Ch("giftCardRedeem:codeShape")
        }), (0, dh.jsx)(Th.l, {
          className: "GiftCardRedeemPrimary",
          disabled: !xb,
          onClick: Vb,
          children: Ch("general:continue")
        })]
      })
    }
  },
  39587: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      h: () => Oh
    });
    var xh = Bh(87),
      Vh = Bh(4793);

    function kh() {
      const hh = xh.featureFlags.isOwnTopLevelSite,
        bh = Vh.c.useAnswer(hh);
      return hh ? null === bh ? null : bh ? "on" : "off" : "offSite"
    }

    function Oh() {
      return "on" === kh()
    }
  },
  39604: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      h: () => Vh,
      k: () => vh
    });
    var xh = Bh(39602);

    function Vh(hh) {
      return new Date(hh).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function kh(hh) {
      const bh = new Date(hh);
      return bh.toDateString() === (new Date).toDateString() ? bh.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : Vh(hh)
    }

    function Oh(hh, bh) {
      switch (bh.reason) {
        case "notYetRedeemable":
          return hh("giftCardRedeem:notYetRedeemable", {
            time: Vh(bh.redeemableAt)
          });
        case "verifyHuman":
          return hh("accountRecovery:verifyHuman");
        case "tooFast":
          return hh(xh.h);
        case "rateLimited":
        case "dailyLimit":
          return hh(`giftCardRedeem:${bh.reason}`, {
            time: kh(bh.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return hh(`giftCardRedeem:${bh.reason}`)
      }
    }

    function vh(hh) {
      return "invalid" === hh.reason || "notYetRedeemable" === hh.reason
    }
  },
  39602: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      e: () => xh,
      h: () => kh,
      i: () => vh,
      k: () => Oh
    });
    const xh = "/index/gift-cards/redeem",
      Vh = "/index/gift-cards/purchased",
      kh = "giftCardRedeem:tooFast";

    function Oh(hh) {
      return "notRequired" !== (null === hh || void 0 === hh ? void 0 : hh.cancellationWaiver)
    }
    const vh = {
      cancellationWaiver: "1"
    }
  },
  39606: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      c: () => vh,
      e: () => Oh
    });
    const xh = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      Vh = 16,
      kh = 4;

    function Oh(hh) {
      const bh = hh.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (bh.length !== Vh) return null;
      for (const Bh of bh)
        if (!xh.includes(Bh)) return null;
      return bh
    }

    function vh(hh) {
      const bh = [];
      for (let Bh = 0; Bh < hh.length; Bh += kh) bh.push(hh.slice(Bh, Bh + kh));
      return bh.join("-")
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);