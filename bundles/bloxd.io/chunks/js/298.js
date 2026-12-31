export const id = 298;
export const ids = [298];
export const modules = {
  43138: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => Mp
    });
    var EU = aU(76),
      cU = aU(2082);
    const XU = "newPlayerDeal",
      dU = 36e5,
      HU = [4, 12, 20, 20, 30];
    const sU = 12 * dU;

    function hU(UU) {
      return UU - sU
    }

    function DU(UU, pU, aU) {
      const EU = hU(aU);
      return pU >= EU && pU < aU && (null === UU.lastShownAt || UU.lastShownAt < EU)
    }

    function vU(UU, pU) {
      const {
        arrival: aU,
        now: EU,
        endsAt: cU,
        playedOnDevice: XU
      } = pU;
      return !(EU >= cU || !XU) && (!(!DU(UU, EU, cU) && 0 !== UU.shownCount && null !== UU.lastShownAt) || "open" === aU && EU - UU.lastShownAt >= (sU = UU.shownCount, HU[Math.min(Math.max(sU, 1), HU.length) - 1] * dU));
      var sU
    }
    var AU = aU(467),
      nU = aU(2038),
      MU = aU(28),
      KU = aU(2231),
      VU = aU(2865),
      bU = aU(5660),
      CU = aU(5676),
      rU = aU(2788),
      TU = aU(1577),
      fU = aU(1484);
    async function WU(UU) {
      const {
        newPlayerDeal: pU,
        counted: aU
      } = await (0, fU.postJsonWithMetricsCookiesAndJsonResponse)(`${TU.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
        shownCount: UU
      }, {
        retries: 1
      });
      return {
        newPlayerDeal: pU,
        counted: !0 === aU
      }
    }
    var qU = aU(1897),
      lU = aU(43),
      RU = aU(1274),
      FU = aU(3388),
      PU = aU(5390),
      IU = aU(1901),
      ZU = aU(5397),
      xU = aU(4122),
      zU = aU(1482),
      BU = aU(7554),
      uU = aU(5530),
      YU = aU(5532),
      NU = aU(1609),
      LU = aU(3142),
      GU = aU(2018),
      SU = aU(1702),
      iU = aU(5962),
      jU = aU(40480),
      eU = aU(5536),
      QU = aU(40490),
      tU = aU(1455);

    function JU(UU) {
      let {
        shownView: pU,
        close: aU,
        shownAt: cU
      } = UU;
      const {
        t: XU
      } = (0, NU.J)(), dU = (0, uU.O)(), {
        purchaseUnderWay: HU,
        notice: sU,
        needsLogin: hU,
        buyPack: DU
      } = (0, QU.d)("popup", (() => {
        aU(!1)
      })), vU = null === dU;
      (0, EU.useEffect)((() => {
        vU && aU(!1)
      }), [vU, aU]);
      const AU = null !== dU && void 0 !== dU ? dU : pU;
      return (0, QU.g)(AU, hU), (0, EU.useLayoutEffect)((() => {
        cU.current = performance.now()
      }), [cU]), (0, tU.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, tU.jsx)(SU.c, {
          children: XU("newPlayerDeal:title")
        }), (0, tU.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: XU("newPlayerDeal:samePrice")
        }), (0, tU.jsx)(jU.d, {
          className: "NewPlayerDealClockBig",
          endsAt: AU.endsAt,
          children: (0, tU.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: XU("newPlayerDeal:limit")
          })
        }), (0, tU.jsx)(jU.f, {
          view: AU,
          needsLogin: hU,
          busy: HU,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: UU => {
            (0, LU.f)(cU, (() => {
              DU(AU, UU)
            }))
          }
        }), (0, tU.jsx)(iU.c, {
          notice: sU,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, tU.jsx)(GU.e, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            (0, LU.f)(cU, (() => {
              aU(!0)
            }))
          },
          children: XU("newPlayerDeal:noThanks")
        })]
      })
    }

    function yU(UU) {
      let {
        arm: pU,
        children: aU
      } = UU;
      return (0, EU.useEffect)((() => {
        (0, uU.H)(!0)
      }), []), (0, uU.S)(pU, "popup"), aU
    }

    function kU(UU) {
      let pU = null;
      const aU = {
        current: 1 / 0
      };
      let EU = () => {};
      qU.NotificationProvider.showCustomPopup({
        body: cU => (EU = cU, (0, tU.jsx)(yU, {
          arm: UU.arm,
          children: (0, tU.jsx)(JU, {
            shownView: UU,
            close: UU => {
              pU ??= UU, cU()
            },
            shownAt: aU
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, LU.f)(aU, (() => {
            EU()
          }))
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((aU => {
        (0, uU.H)(!1), !1 !== pU && "notificationTornDown" !== aU && (0, uU.E)("new_player_deal.close", (0, eU.b)(UU.arm, "popup"))
      }))
    }
    const oU = 2500,
      gU = 6e4;

    function mU(UU, pU, aU) {
      const [cU, dU] = (0, EU.useState)(0);
      (0, EU.useEffect)((() => {
        if (!pU || null === UU) return;
        if (null !== aU) return void(0, uU.F)(UU, (0, YU.e)());
        if (null !== (0, uU.i)(UU)) return;
        let EU, cU = !1;
        return (0, CU.getBillingClient)().getOfferings(XU).then((pU => {
          let {
            offering: aU
          } = pU;
          (0, uU.F)(UU, null === aU ? [] : aU.packages.filter(bU.d))
        }), (UU => {
          console.error("New player deal: loading its prices failed", UU), cU || (EU = setTimeout((() => {
            dU((UU => UU + 1))
          }), gU))
        })), () => {
          cU = !0, clearTimeout(EU)
        }
      }), [UU, pU, aU, cU])
    }
    const wU = 500,
      OU = 6e4;

    function Up(UU) {
      const pU = Date.now() + OU;
      return new Promise((aU => {
        const EU = () => {
          UU() ? (0, ZU.c)() || qU.NotificationProvider.hasPopup() || (0, IU.k)() || (0, uU.v)() || (0, KU.u)() ? Date.now() > pU ? aU(!1) : setTimeout(EU, wU) : aU(!0) : aU(!1)
        };
        EU()
      }))
    }
    const pp = "newPlayerDealPointerDeferred_";

    function ap(UU, pU) {
      return lU.g.getItem(pp + UU) === pU
    }

    function Ep(UU, pU) {
      lU.g.setItem(pp + UU, pU)
    }
    let cp = !1,
      Xp = null;

    function dp(UU, pU) {
      var aU;
      return (null === (aU = Xp) || void 0 === aU ? void 0 : aU.accountId) === pU && Xp.shownCount === UU.shownCount
    }

    function Hp(UU, pU, aU) {
      return !!dp(pU, aU) && (Xp = null, (0, uU.z)(aU), kU(UU), !0)
    }
    async function sp(UU, pU, aU, EU) {
      if (cp) return !1;
      let cU;
      cp = !0;
      try {
        cU = await WU(pU.shownCount)
      } catch (XU) {
        return console.error("New player deal: counting a showing of its popup failed", XU), !1
      } finally {
        cp = !1
      }
      return (0, uU.K)(aU, cU.newPlayerDeal), cU.counted && null !== cU.newPlayerDeal && (Xp = {
        accountId: EU,
        shownCount: cU.newPlayerDeal.shownCount
      }, (0, FU.d)() && Hp(UU, cU.newPlayerDeal, EU)), !0
    }
    let hp = null;

    function Dp(UU) {
      const pU = UU ? (0, RU.l)() : (0, RU.x)(),
        aU = null !== pU && pU === hp ? "return" : "open";
      return hp = pU, aU
    }

    function vp(UU, pU, aU, XU, dU) {
      var HU;
      const {
        gameState: sU
      } = (0, MU.o)(["gameState"]), nU = (0, FU.b)(sU, (0, cU.u)().pathname), {
        pointing: KU
      } = (0, PU.e)(), VU = (0, EU.useRef)(KU);
      VU.current = KU;
      const bU = (0, EU.useRef)(UU);
      bU.current = UU;
      const CU = (0, EU.useRef)(pU);
      CU.current = pU;
      const TU = (0, EU.useRef)(aU);
      TU.current = aU;
      const [fU, WU] = (0, EU.useState)(null), qU = (0, EU.useRef)(0), RU = (0, EU.useRef)(0), IU = (0, EU.useRef)(!1), ZU = (0, EU.useCallback)((UU => {
        "open" === Dp(UU) && (IU.current = !0), qU.current++, WU({
          seq: qU.current,
          kind: IU.current ? "open" : "return"
        })
      }), []);
      (0, EU.useEffect)((() => {
        if (!nU) return void WU(null);
        ZU(!0);
        const UU = () => {
          "visible" === document.visibilityState && ZU(!0)
        };
        return document.addEventListener("visibilitychange", UU), () => {
          document.removeEventListener("visibilitychange", UU)
        }
      }), [nU, ZU]);
      const xU = null !== (HU = null === UU || void 0 === UU ? void 0 : UU.endsAt) && void 0 !== HU ? HU : null;
      (0, EU.useEffect)((() => {
        if (!nU || null === xU) return;
        const UU = hU(xU) - Date.now();
        if (UU <= 0 || UU > rU.e) return;
        const pU = setTimeout((() => {
          ZU(!1)
        }), UU);
        return () => {
          clearTimeout(pU)
        }
      }), [nU, xU, ZU]);
      const zU = null !== UU && null !== XU && null === dU;
      (0, EU.useEffect)((() => {
        if (null === fU || !zU || RU.current >= fU.seq) return;
        const UU = () => qU.current === fU.seq && (0, FU.d)(),
          pU = setTimeout((() => {
            const pU = bU.current,
              aU = CU.current;
            if (null === pU || null === aU || !UU()) return;
            RU.current = fU.seq;
            const EU = Date.now(),
              cU = dp(aU, XU);
            if (!(cU || vU(aU, {
                arrival: fU.kind,
                now: EU,
                endsAt: pU.endsAt,
                playedOnDevice: lU.g.getItem(AU.jc) > 0
              }))) return void(IU.current = !1);
            const dU = DU(aU, EU, pU.endsAt);
            Up(UU).then((async UU => {
              const pU = bU.current;
              UU && null !== pU && CU.current === aU && (!VU.current || dU || ap(XU, aU.shownCount) ? cU ? Hp(pU, aU, XU) && (IU.current = !1) : await sp(pU, aU, TU.current, XU) && (IU.current = !1) : Ep(XU, aU.shownCount))
            }))
          }), oU);
        return () => {
          clearTimeout(pU)
        }
      }), [fU, zU, XU])
    }

    function Ap() {
      const {
        userContext: UU
      } = (0, zU.d)(), {
        gameState: pU
      } = (0, MU.o)(["gameState"]);
      (0, EU.useEffect)((() => {
        if ("landingPage" !== pU || !UU.isLoggedIn()) return;
        const aU = (0, uU.f)(UU),
          EU = (0, xU.B)((UU => aU.includes(UU.item)));
        null !== EU && ((0, nU.reportAnalyticsClick)({
          id: "store.login_resume",
          value: EU.item
        }), (0, xU.v)({
          mode: "self",
          source: "loginResume",
          highlight: EU.item
        }))
      }), [UU, pU])
    }

    function np(UU, pU, aU) {
      const cU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => {
        if (null === aU || null === UU || null === pU || cU.current === aU) return;
        cU.current = aU;
        const EU = UU.packs[0].pack;
        switch (aU.show) {
          case "popup":
            (0, uU.z)(pU), kU(UU);
            break;
          case "store":
            (0, xU.v)({
              mode: "self",
              source: "newPlayerDeal"
            });
            break;
          case "resume":
            (0, xU.v)({
              mode: "self",
              source: "loginResume",
              highlight: EU.packageId
            });
            break;
          case "bought":
            (0, xU.v)({
              mode: "self",
              source: "newPlayerDeal"
            }), (0, uU.x)(pU), (0, QU.b)(EU.gems);
            break;
          case "gift":
            (0, xU.v)({
              mode: "gift",
              source: "newPlayerDeal",
              giftRecipientName: "Friend"
            });
            break;
          case "notNew":
            (0, BU.e)()
        }
      }), [aU, UU, pU])
    }

    function Mp() {
      const {
        userContext: UU
      } = (0, zU.d)(), pU = (0, VU.usePurchasesAllowed)(), [aU, cU] = (0, EU.useState)(YU.m);
      (0, EU.useEffect)((() => (cU((0, YU.m)()), (0, YU.q)(cU))), []);
      const XU = (0, uU.b)(UU);
      mU(XU, null !== (0, uU.l)(UU) && (pU || null !== aU), aU);
      const dU = (0, uU.O)();
      return vp(dU, (0, uU.l)(UU), UU, XU, aU), Ap(), np(dU, XU, aU), null
    }
  },
  40480: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => KU,
      f: () => bU
    });
    aU(40485);
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(1651),
      sU = aU(2018),
      hU = aU(5548),
      DU = aU(1932),
      vU = aU(5038),
      AU = aU(5941),
      nU = aU(4129),
      MU = aU(1455);

    function KU(UU) {
      let {
        endsAt: pU,
        className: aU,
        children: EU
      } = UU;
      return (0, MU.jsxs)(HU.e, {
        level: 2,
        as: "span",
        className: XU()("NewPlayerDealClock", aU),
        children: [(0, MU.jsx)(DU.d, {
          name: "hourglass"
        }), (0, MU.jsx)(hU.f, {
          toTime: pU
        }), EU]
      })
    }

    function VU(UU) {
      let {
        offered: pU,
        needsLogin: aU,
        busy: EU,
        highlight: cU,
        lit: hU,
        onBuy: DU
      } = UU;
      const {
        t: KU
      } = (0, dU.J)(), {
        pack: VU
      } = pU, bU = (0, AU.f)(pU.package), CU = KU("newPlayerDeal:split", {
        usual: VU.usualGems.toLocaleString(),
        bonus: (VU.gems - VU.usualGems).toLocaleString()
      });
      return (0, MU.jsxs)(HU.e, {
        level: 2,
        className: XU()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: cU
        }),
        children: [(0, MU.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [hU && (0, MU.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, MU.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, MU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, MU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, MU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, MU.jsx)("img", {
            src: nU.d[pU.tier],
            alt: "",
            draggable: !1
          }), (0, MU.jsx)(HU.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: KU("newPlayerDeal:tag")
          })]
        }), (0, MU.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, MU.jsx)(vU.j, {
            className: "NewPlayerDealPackAmount",
            amount: VU.gems
          }), hU && (0, MU.jsx)(HU.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: CU
          }), !hU && (0, MU.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: CU
          })]
        }), (0, MU.jsx)(sU.j, {
          className: "NewPlayerDealBuy",
          loading: EU,
          onClick: DU,
          ariaLabel: KU("newPlayerDeal:buyLabel", {
            amount: VU.gems.toLocaleString(),
            price: bU
          }),
          children: KU(aU ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: bU
          })
        })]
      })
    }

    function bU(UU) {
      let {
        view: pU,
        needsLogin: aU,
        busy: cU,
        highlight: sU,
        lit: hU = !1,
        limitBelow: DU = !0,
        onBuy: vU
      } = UU;
      const {
        t: AU
      } = (0, dU.J)();
      return (0, MU.jsxs)("div", {
        className: XU()("NewPlayerDealPacks", pU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [pU.packs.map(((UU, pU) => (0, MU.jsxs)(EU.Fragment, {
          children: [pU > 0 && (0, MU.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, MU.jsx)("i", {})
          }), (0, MU.jsx)(VU, {
            offered: UU,
            needsLogin: aU,
            busy: cU,
            highlight: sU === UU.pack.packageId,
            lit: hU,
            onBuy: () => {
              vU(UU)
            }
          })]
        }, UU.pack.packageId))), DU && (0, MU.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, MU.jsx)(HU.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: AU("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40490: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => ZU,
      d: () => zU,
      g: () => PU
    });
    aU(40485);
    var EU = aU(5641),
      cU = aU(2038),
      XU = aU(5633),
      dU = aU(5729),
      HU = aU(5808),
      sU = aU(5784),
      hU = aU(5676),
      DU = aU(1609),
      vU = aU(1897),
      AU = aU(1482),
      nU = aU(2018),
      MU = aU(1932),
      KU = aU(5038),
      VU = aU(5559),
      bU = aU(5735),
      CU = aU(5530),
      rU = aU(5532),
      TU = aU(5536),
      fU = aU(1455);
    const WU = new HU.c(hU.getBillingClient, hU.addPurchaseRecordListener);

    function qU(UU, pU) {
      return (null === UU || !(0, CU.s)(UU)) && ((0, cU.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${pU.pack.packageId}`
      }), null !== UU && (0, CU.x)(UU), (0, bU.o)() || ZU(pU.pack.gems), !0)
    }

    function lU(UU, pU, aU) {
      const cU = (0, CU.b)(pU);
      switch (UU.kind) {
        case "completed":
          qU(cU, aU);
          break;
        case "pending":
        case "blocked":
          WU.followForPage(UU.intentId, (() => {
            VU.premiumCurrencyWalletStore.refresh(), qU(cU, aU)
          }));
          break;
        case "unknownPackage":
          (0, CU.K)(pU, null);
          break;
        case "failed":
          UU.errorKey === EU.h.newPlayerDealUnavailable && (0, CU.K)(pU, null)
      }
    }
    const RU = "newPlayerDeal";

    function FU(UU, pU) {
      const aU = UU.packs[pU];
      return void 0 === aU ? null : {
        pkg: aU.package,
        hostInput: (0, sU.d)(RU, null)
      }
    }

    function PU(UU, pU) {
      const aU = null === (0, rU.m)() && !pU;
      (0, sU.j)(aU ? FU(UU, 0) : null), (0, sU.j)(aU ? FU(UU, 1) : null)
    }

    function IU(UU) {
      return {
        sku: UU.pack.packageId,
        tier: UU.tier,
        amount: UU.pack.gems,
        bonusPercent: 0,
        package: UU.package
      }
    }

    function ZU(UU) {
      vU.NotificationProvider.showCustomPopup({
        body: pU => (0, fU.jsx)(xU, {
          gems: UU,
          close: pU
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function xU(UU) {
      let {
        gems: pU,
        close: aU
      } = UU;
      const {
        t: EU
      } = (0, DU.J)();
      return (0, fU.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, fU.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, fU.jsx)(MU.d, {
            name: "circle-check"
          }), (0, fU.jsx)(KU.j, {
            amount: pU
          }), (0, fU.jsx)("span", {
            children: EU("newPlayerDeal:added")
          })]
        }), (0, fU.jsx)(nU.j, {
          className: "NewPlayerDealAddedOk",
          onClick: aU,
          children: EU("general:ok")
        })]
      })
    }

    function zU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: aU
      } = (0, AU.d)(), EU = (UU, aU) => {
        pU(), (0, XU.d)(UU, aU, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: cU,
        notice: HU,
        buy: sU
      } = (0, dU.e)(EU), DU = (0, hU.usePageBillingEligible)(aU), vU = (0, rU.m)(), nU = null === vU ? !DU : vU.guest && !aU.isLoggedIn();
      return {
        purchaseUnderWay: cU,
        notice: HU,
        needsLogin: nU,
        buyPack: function(pU, cU) {
          (0, CU.E)("new_player_deal.buy", (0, TU.b)(pU.arm, UU, cU.pack.packageId)), null === vU ? sU(IU(cU), null, RU, {
            followPending: !1
          }).then((UU => {
            lU(UU, aU, cU)
          })) : nU ? EU(cU.pack.packageId, null) : qU((0, CU.b)(aU), cU) && (0, bU.o)() && (0, bU.v)({
            amount: cU.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: cU.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40485: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);