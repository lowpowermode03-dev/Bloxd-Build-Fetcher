export const id = 286;
export const ids = [286];
export const modules = {
  39671: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => EZ
    });
    var aZ = QZ(74),
      sZ = QZ(39688),
      GZ = QZ(20),
      pZ = QZ(1509),
      yZ = QZ(4988),
      rZ = QZ(7652),
      NZ = QZ(1918),
      gZ = QZ(2994),
      IZ = QZ(1923),
      CZ = QZ(4513),
      KZ = QZ(1909),
      vZ = QZ(1599),
      uZ = QZ(2253),
      qZ = QZ(3012),
      zZ = QZ(3040),
      hZ = QZ(1422),
      oZ = QZ(459),
      nZ = QZ(1514),
      JZ = QZ(1428),
      cZ = QZ(39675),
      bZ = QZ(2486);
    const AZ = new Set(Object.keys({
      invalid: !0,
      notYetRedeemable: !0,
      loginRequired: !0,
      verifyHuman: !0,
      rateLimited: !0,
      dailyLimit: !0,
      notEligible: !0,
      unavailable: !0
    }));
    async function WZ(ZZ, fZ, QZ) {
      let aZ, sZ;
      try {
        aZ = await fZ()
      } catch (pZ) {
        return console.error("Redeeming a gift card couldn't get a traffic code:", pZ), pZ instanceof bZ.b ? {
          ok: !1,
          reason: "verifyHuman"
        } : {
          ok: !1,
          reason: "failed",
          unsent: !0
        }
      }
      try {
        sZ = await ZZ(cZ.c, {
          code: QZ,
          trafficCode: aZ
        })
      } catch (pZ) {
        return pZ instanceof oZ.e && 435 === pZ.httpCode && pZ.errorMessageForUser === cZ.d ? {
          ok: !1,
          reason: "tooFast"
        } : (console.error("Redeeming a gift card failed:", pZ), {
          ok: !1,
          reason: "failed"
        })
      }
      const GZ = function(ZZ) {
        if ("object" !== typeof ZZ || null === ZZ) return null;
        const fZ = ZZ;
        if (!0 === fZ.ok) {
          if ("number" !== typeof fZ.gems || "number" !== typeof fZ.balance) return null;
          const ZZ = {
            ok: !0,
            gems: fZ.gems,
            balance: fZ.balance
          };
          return !0 === fZ.alreadyRedeemed ? {
            ...ZZ,
            alreadyRedeemed: !0
          } : ZZ
        }
        if (!1 !== fZ.ok || "string" !== typeof fZ.reason) return null;
        switch (fZ.reason) {
          case "notYetRedeemable":
            return "number" === typeof fZ.redeemableAt ? {
              ok: !1,
              reason: "notYetRedeemable",
              redeemableAt: fZ.redeemableAt
            } : null;
          case "rateLimited":
          case "dailyLimit":
            return "number" === typeof fZ.retryAt ? {
              ok: !1,
              reason: fZ.reason,
              retryAt: fZ.retryAt
            } : null
        }
        return {
          ok: !1,
          reason: AZ.has(fZ.reason) ? fZ.reason : "unavailable"
        }
      }(sZ);
      return null === GZ ? (console.error("Redeeming a gift card got an answer it can't read:", sZ), {
        ok: !1,
        reason: "failed"
      }) : GZ
    }
    var SZ = QZ(39663),
      LZ = QZ(39681),
      eZ = QZ(1395);
    const MZ = 6e4,
      XZ = 5e3;

    function dZ(ZZ) {
      return null === (0, sZ.g)(ZZ) && ZZ.replace(/[\s-]/g, "").length >= sZ.b
    }

    function EZ(ZZ) {
      let {
        initialCode: fZ,
        onSpend: QZ
      } = ZZ;
      const {
        t: cZ
      } = (0, pZ.J)(), bZ = function() {
        const ZZ = (0, SZ.b)(),
          [fZ, QZ] = (0, aZ.useState)(!1);
        return (0, aZ.useEffect)((() => {
          if (null !== ZZ) return;
          const fZ = setTimeout((() => {
            QZ(!0)
          }), XZ);
          return () => {
            clearTimeout(fZ)
          }
        }), [ZZ]), null !== ZZ && void 0 !== ZZ ? ZZ : fZ ? "on" : null
      }(), {
        userContext: AZ,
        isUserContextUpdating: EZ
      } = (0, hZ.d)(), {
        gameState: tZ
      } = (0, GZ.p)(["gameState"]), iZ = (0, zZ.b)(), [HZ, PZ] = (0, aZ.useState)((() => function(ZZ) {
        if (null === ZZ) return "";
        const fZ = (0, sZ.g)(ZZ);
        return null === fZ ? ZZ : (0, sZ.f)(fZ)
      }(fZ))), [UZ, kZ] = (0, aZ.useState)({
        kind: "enter"
      }), [VZ, DZ] = (0, aZ.useState)(!1), [YZ, OZ] = (0, aZ.useState)(null), [FZ, TZ] = (0, aZ.useState)(null), [RZ, mZ] = (0, aZ.useState)(0), lZ = (0, aZ.useRef)(null), xZ = (0, aZ.useRef)(new Set), wZ = (0, sZ.g)(HZ), jZ = AZ.isLoggedIn();
      (0, aZ.useEffect)((() => {
        OZ(null)
      }), [jZ]), (0, aZ.useEffect)((() => {
        if (null === FZ) return;
        const ZZ = setTimeout((() => {
          TZ(null)
        }), MZ);
        return () => {
          clearTimeout(ZZ)
        }
      }), [FZ]);
      const BZ = null === YZ || void 0 === YZ ? void 0 : YZ.reason;
      if ((0, aZ.useEffect)((() => {
          var ZZ, fZ;
          "enter" === UZ.kind && "invalid" === BZ && (null === (ZZ = lZ.current) || void 0 === ZZ || ZZ.focus(), null === (fZ = lZ.current) || void 0 === fZ || fZ.select())
        }), [UZ.kind, BZ]), "on" !== bZ) return (0, eZ.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, eZ.jsx)(vZ.d, {
          children: cZ("giftCardRedeem:title")
        }), null === bZ ? (0, eZ.jsx)(IZ.d, {}) : (0, eZ.jsx)("div", {
          className: "GiftCardRedeemText",
          children: cZ("offSite" === bZ ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
        })]
      });
      async function Zf() {
        if (null === wZ || VZ) return;
        DZ(!0), OZ(null);
        const ZZ = await
        function(ZZ) {
          return WZ(((ZZ, fZ) => (0, JZ.postJsonWithMetricsCookiesAndJsonResponse)(`${nZ.clientSideServerUrls.indexUrl}${ZZ}`, fZ, {
            retries: 1,
            onFailedAttempt: ZZ => {
              if (!(ZZ instanceof oZ.e && 401 === ZZ.httpCode)) throw ZZ
            }
          })), (async () => await (await JZ.userContextManager.getCurrentUserContext()).getTrafficCode()), ZZ)
        }(wZ), fZ = !0 === ZZ.ok ? null : ZZ, QZ = "failed" === (null === fZ || void 0 === fZ ? void 0 : fZ.reason) && !0 !== fZ.unsent;
        if ((null === fZ || QZ) && yZ.premiumCurrencyWalletStore.refresh(), iZ.current) {
          if (DZ(!1), QZ && xZ.current.add(wZ), !0 === ZZ.ok) {
            const fZ = !0 === ZZ.alreadyRedeemed && !xZ.current.has(wZ);
            return xZ.current.delete(wZ), kZ({
              kind: "done",
              gems: ZZ.gems,
              balance: ZZ.balance,
              alreadyRedeemed: fZ
            }), void(fZ || mZ((ZZ => ZZ + 1)))
          }
          OZ(fZ), (0, LZ.k)(fZ) && (TZ(wZ), kZ({
            kind: "enter"
          }))
        }
      }
      const ff = YZ && (0, eZ.jsx)("div", {
          className: ("notYetRedeemable" === YZ.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
          children: (0, LZ.d)(cZ, YZ)
        }),
        Qf = (0, eZ.jsx)(qZ.b, {
          disabled: VZ,
          onClick: () => {
            OZ(null), kZ({
              kind: "enter"
            })
          },
          children: cZ("giftCardRedeem:changeCode")
        });
      if ("done" === UZ.kind) return (0, eZ.jsxs)("div", {
        className: "GiftCardRedeemStep GiftCardRedeemDone",
        children: [(0, eZ.jsx)(NZ.c, {
          showSignal: RZ
        }), UZ.alreadyRedeemed ? (0, eZ.jsxs)(eZ.Fragment, {
          children: [(0, eZ.jsx)(vZ.d, {
            children: cZ("giftCardRedeem:title")
          }), (0, eZ.jsx)("div", {
            className: "GiftCardRedeemText",
            children: cZ("giftCardRedeem:alreadyRedeemed")
          })]
        }) : (0, eZ.jsxs)(eZ.Fragment, {
          children: [(0, eZ.jsx)(vZ.d, {
            children: cZ("giftCardRedeem:doneTitle")
          }), (0, eZ.jsxs)("div", {
            className: "GiftCardRedeemAdded",
            children: ["+", (0, eZ.jsx)(CZ.f, {
              amount: UZ.gems
            })]
          })]
        }), (0, eZ.jsxs)("div", {
          className: "GiftCardRedeemBalance SmallTextBold",
          children: [cZ("giftCardRedeem:balance"), " ", (0, eZ.jsx)(CZ.f, {
            amount: UZ.balance
          })]
        }), (0, eZ.jsx)(KZ.k, {
          className: "GiftCardRedeemPrimary",
          onClick: QZ,
          children: cZ("giftCardRedeem:spend")
        }), (0, eZ.jsx)(qZ.b, {
          onClick: () => {
            PZ(""), kZ({
              kind: "enter"
            })
          },
          children: cZ("giftCardRedeem:another")
        })]
      });
      if ("confirm" === UZ.kind && (EZ || !jZ)) return (0, eZ.jsxs)("div", {
        className: "GiftCardRedeemStep",
        children: [(0, eZ.jsx)(vZ.d, {
          children: cZ("giftCardRedeem:loginTitle")
        }), EZ ? (0, eZ.jsx)(IZ.d, {}) : (0, eZ.jsxs)(eZ.Fragment, {
          children: [(0, eZ.jsx)("div", {
            className: "GiftCardRedeemText",
            children: cZ("giftCardRedeem:loginText")
          }), (0, eZ.jsx)(gZ.c, {
            showProgressUpdateMessage: !1
          })]
        }), Qf]
      });
      if ("confirm" === UZ.kind && null !== wZ) {
        const ZZ = AZ.getPlayerName();
        return (0, eZ.jsxs)("div", {
          className: "GiftCardRedeemStep",
          children: [(0, eZ.jsx)(vZ.d, {
            children: cZ("giftCardRedeem:title")
          }), (0, eZ.jsx)("div", {
            className: "GiftCardRedeemText",
            children: cZ("giftCardRedeem:confirmTo", {
              name: ZZ
            })
          }), (0, eZ.jsx)("div", {
            className: "GiftCardRedeemCode",
            children: (0, sZ.f)(wZ)
          }), ff, (0, eZ.jsx)(KZ.k, {
            className: "GiftCardRedeemPrimary",
            loading: VZ,
            padDefaultFocus: !0,
            onClick: () => {
              Zf()
            },
            children: cZ("giftCardRedeem:redeem")
          }), (0, eZ.jsxs)("div", {
            className: "GiftCardRedeemLinks",
            children: [Qf, !(0, GZ.h)(tZ) && (0, eZ.jsx)(qZ.b, {
              disabled: VZ,
              onClick: () => {
                (0, rZ.g)(AZ.whamm)
              },
              children: cZ("giftCardRedeem:switchAccount", {
                name: ZZ
              })
            })]
          })]
        })
      }
      const af = null !== wZ && wZ !== FZ,
        sf = () => {
          af && (OZ(null), kZ({
            kind: "confirm"
          }))
        };
      return (0, eZ.jsxs)("div", {
        className: "GiftCardRedeemStep",
        "data-replay-mask-input": !0,
        children: [(0, eZ.jsx)(vZ.d, {
          children: cZ("giftCardRedeem:title")
        }), (0, eZ.jsx)(uZ.e, {
          className: "GiftCardRedeemInput",
          domRef: lZ,
          defaultValue: HZ,
          placeholderText: cZ("giftCardRedeem:codePlaceholder"),
          ariaLabel: cZ("giftCardRedeem:codeLabel"),
          maxLength: 32,
          autoCapitalize: "characters",
          autoCorrect: "off",
          enterKeyHint: "go",
          onValueChange: ZZ => {
            PZ(ZZ), null === YZ || null !== FZ && (0, sZ.g)(ZZ) === FZ || OZ(null)
          },
          onEnter: sf
        }), ff, null === YZ && dZ(HZ) && (0, eZ.jsx)("div", {
          className: "GiftCardRedeemError SmallTextBold",
          children: cZ("giftCardRedeem:codeShape")
        }), (0, eZ.jsx)(KZ.k, {
          className: "GiftCardRedeemPrimary",
          disabled: !af,
          onClick: sf,
          children: cZ("general:continue")
        })]
      })
    }
  },
  39663: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => pZ
    });
    var aZ = QZ(116),
      sZ = QZ(4484);

    function GZ() {
      const ZZ = aZ.featureFlags.isOwnTopLevelSite,
        fZ = sZ.e.useAnswer(ZZ);
      return ZZ ? null === fZ ? null : fZ ? "on" : "off" : "offSite"
    }

    function pZ() {
      return "on" === GZ()
    }
  },
  39681: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      h: () => sZ,
      k: () => yZ
    });
    var aZ = QZ(39675);

    function sZ(ZZ) {
      return new Date(ZZ).toLocaleString(void 0, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    }

    function GZ(ZZ) {
      const fZ = new Date(ZZ);
      return fZ.toDateString() === (new Date).toDateString() ? fZ.toLocaleTimeString(void 0, {
        timeStyle: "short"
      }) : sZ(ZZ)
    }

    function pZ(ZZ, fZ) {
      switch (fZ.reason) {
        case "notYetRedeemable":
          return ZZ("giftCardRedeem:notYetRedeemable", {
            time: sZ(fZ.redeemableAt)
          });
        case "verifyHuman":
          return ZZ("accountRecovery:verifyHuman");
        case "tooFast":
          return ZZ(aZ.d);
        case "rateLimited":
        case "dailyLimit":
          return ZZ(`giftCardRedeem:${fZ.reason}`, {
            time: GZ(fZ.retryAt)
          });
        case "invalid":
        case "loginRequired":
        case "notEligible":
        case "unavailable":
        case "failed":
          return ZZ(`giftCardRedeem:${fZ.reason}`)
      }
    }

    function yZ(ZZ) {
      return "invalid" === ZZ.reason || "notYetRedeemable" === ZZ.reason
    }
  },
  39675: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      c: () => aZ,
      d: () => GZ,
      h: () => yZ,
      k: () => pZ
    });
    const aZ = "/index/gift-cards/redeem",
      sZ = "/index/gift-cards/purchased",
      GZ = "giftCardRedeem:tooFast";

    function pZ(ZZ) {
      return "notRequired" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.cancellationWaiver)
    }
    const yZ = {
      cancellationWaiver: "1"
    }
  },
  39688: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      f: () => yZ,
      g: () => pZ
    });
    const aZ = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
      sZ = 16,
      GZ = 4;

    function pZ(ZZ) {
      const fZ = ZZ.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
      if (fZ.length !== sZ) return null;
      for (const QZ of fZ)
        if (!aZ.includes(QZ)) return null;
      return fZ
    }

    function yZ(ZZ) {
      const fZ = [];
      for (let QZ = 0; QZ < ZZ.length; QZ += GZ) fZ.push(ZZ.slice(QZ, QZ + GZ));
      return fZ.join("-")
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);