export const id = 298;
export const ids = [298];
export const modules = {
  42876: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => NF
    });
    var IC = zC(81),
      wC = zC(2081);
    const cC = "newPlayerDeal",
      gC = 36e5,
      yC = [4, 12, 20, 20, 30];
    const kC = 12 * gC;

    function GC(CC) {
      return CC - kC
    }

    function vC(CC, FC, zC) {
      const IC = GC(zC);
      return FC >= IC && FC < zC && (null === CC.lastShownAt || CC.lastShownAt < IC)
    }

    function pC(CC, FC) {
      const {
        arrival: zC,
        now: IC,
        endsAt: wC,
        playedOnDevice: cC
      } = FC;
      return !(IC >= wC || !cC) && (!(!vC(CC, IC, wC) && 0 !== CC.shownCount && null !== CC.lastShownAt) || "open" === zC && IC - CC.lastShownAt >= (kC = CC.shownCount, yC[Math.min(Math.max(kC, 1), yC.length) - 1] * gC));
      var kC
    }
    var nC = zC(481),
      MC = zC(2028),
      NC = zC(29),
      iC = zC(2229),
      tC = zC(2846),
      JC = zC(5639),
      fC = zC(5645),
      UC = zC(2771),
      SC = zC(1558),
      PC = zC(1479);
    async function WC(CC) {
      const {
        newPlayerDeal: FC,
        counted: zC
      } = await (0, PC.postJsonWithMetricsCookiesAndJsonResponse)(`${SC.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
        shownCount: CC
      }, {
        retries: 1
      });
      return {
        newPlayerDeal: FC,
        counted: !0 === zC
      }
    }
    var VC = zC(1874),
      aC = zC(53),
      HC = zC(1312),
      RC = zC(3396),
      OC = zC(5378),
      bC = zC(1880),
      xC = zC(5387),
      ZC = zC(4113),
      EC = zC(1473),
      QC = zC(7569),
      DC = zC(5515),
      uC = zC(5523),
      qC = zC(1598),
      dC = zC(3148),
      hC = zC(1992),
      TC = zC(1692),
      BC = zC(5926),
      XC = zC(40174),
      mC = zC(5525),
      LC = zC(40180),
      lC = zC(1449);

    function eC(CC) {
      let {
        shownView: FC,
        close: zC,
        shownAt: wC
      } = CC;
      const {
        t: cC
      } = (0, qC.D)(), gC = (0, DC.Z)(), {
        purchaseUnderWay: yC,
        notice: kC,
        needsLogin: GC,
        buyPack: vC
      } = (0, LC.d)("popup", (() => {
        zC(!1)
      })), pC = null === gC;
      (0, IC.useEffect)((() => {
        pC && zC(!1)
      }), [pC, zC]);
      const nC = null !== gC && void 0 !== gC ? gC : FC;
      return (0, LC.f)(nC, GC), (0, IC.useLayoutEffect)((() => {
        wC.current = performance.now()
      }), [wC]), (0, lC.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, lC.jsx)(TC.c, {
          children: cC("newPlayerDeal:title")
        }), (0, lC.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: cC("newPlayerDeal:samePrice")
        }), (0, lC.jsx)(XC.b, {
          className: "NewPlayerDealClockBig",
          endsAt: nC.endsAt,
          children: (0, lC.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: cC("newPlayerDeal:limit")
          })
        }), (0, lC.jsx)(XC.e, {
          view: nC,
          needsLogin: GC,
          busy: yC,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: CC => {
            (0, dC.h)(wC, (() => {
              vC(nC, CC)
            }))
          }
        }), (0, lC.jsx)(BC.b, {
          notice: kC,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, lC.jsx)(hC.k, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            (0, dC.h)(wC, (() => {
              zC(!0)
            }))
          },
          children: cC("newPlayerDeal:noThanks")
        })]
      })
    }

    function sC(CC) {
      let {
        arm: FC,
        children: zC
      } = CC;
      return (0, IC.useEffect)((() => {
        (0, DC.S)(!0)
      }), []), (0, DC.$)(FC, "popup"), zC
    }

    function jC(CC) {
      let FC = null;
      const zC = {
        current: 1 / 0
      };
      let IC = () => {};
      VC.NotificationProvider.showCustomPopup({
        body: wC => (IC = wC, (0, lC.jsx)(sC, {
          arm: CC.arm,
          children: (0, lC.jsx)(eC, {
            shownView: CC,
            close: CC => {
              FC ??= CC, wC()
            },
            shownAt: zC
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, dC.h)(zC, (() => {
            IC()
          }))
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((zC => {
        (0, DC.S)(!1), !1 !== FC && "notificationTornDown" !== zC && (0, DC.N)("new_player_deal.close", (0, mC.d)(CC.arm, "popup"))
      }))
    }
    const KC = 2500,
      YC = 6e4;

    function rC(CC, FC, zC) {
      const [wC, gC] = (0, IC.useState)(0);
      (0, IC.useEffect)((() => {
        if (!FC || null === CC) return;
        if (null !== zC) return void(0, DC.O)(CC, (0, uC.f)());
        if (null !== (0, DC.k)(CC)) return;
        let IC, wC = !1;
        return (0, fC.getBillingClient)().getOfferings(cC).then((FC => {
          let {
            offering: zC
          } = FC;
          (0, DC.O)(CC, null === zC ? [] : zC.packages.filter(JC.g))
        }), (CC => {
          console.error("New player deal: loading its prices failed", CC), wC || (IC = setTimeout((() => {
            gC((CC => CC + 1))
          }), YC))
        })), () => {
          wC = !0, clearTimeout(IC)
        }
      }), [CC, FC, zC, wC])
    }
    const AC = 500,
      oC = 6e4;

    function CF(CC) {
      const FC = Date.now() + oC;
      return new Promise((zC => {
        const IC = () => {
          CC() ? (0, xC.d)() || VC.NotificationProvider.hasPopup() || (0, bC.k)() || (0, DC.A)() || (0, iC.t)() ? Date.now() > FC ? zC(!1) : setTimeout(IC, AC) : zC(!0) : zC(!1)
        };
        IC()
      }))
    }
    const FF = "newPlayerDealPointerDeferred_";

    function zF(CC, FC) {
      return aC.k.getItem(FF + CC) === FC
    }

    function IF(CC, FC) {
      aC.k.setItem(FF + CC, FC)
    }
    let wF = !1,
      cF = null;

    function gF(CC, FC) {
      var zC;
      return (null === (zC = cF) || void 0 === zC ? void 0 : zC.accountId) === FC && cF.shownCount === CC.shownCount
    }

    function yF(CC, FC, zC) {
      return !!gF(FC, zC) && (cF = null, (0, DC.I)(zC), jC(CC), !0)
    }
    async function kF(CC, FC, zC, IC) {
      if (wF) return !1;
      let wC;
      wF = !0;
      try {
        wC = await WC(FC.shownCount)
      } catch (cC) {
        return console.error("New player deal: counting a showing of its popup failed", cC), !1
      } finally {
        wF = !1
      }
      return (0, DC.W)(zC, wC.newPlayerDeal), wC.counted && null !== wC.newPlayerDeal && (cF = {
        accountId: IC,
        shownCount: wC.newPlayerDeal.shownCount
      }, (0, RC.f)() && yF(CC, wC.newPlayerDeal, IC)), !0
    }
    let GF = null;

    function vF(CC) {
      const FC = CC ? (0, HC.j)() : (0, HC.t)(),
        zC = null !== FC && FC === GF ? "return" : "open";
      return GF = FC, zC
    }

    function pF(CC, FC, zC, cC, gC) {
      var yC;
      const {
        gameState: kC
      } = (0, NC.q)(["gameState"]), MC = (0, RC.b)(kC, (0, wC.t)().pathname), {
        pointing: iC
      } = (0, OC.d)(), tC = (0, IC.useRef)(iC);
      tC.current = iC;
      const JC = (0, IC.useRef)(CC);
      JC.current = CC;
      const fC = (0, IC.useRef)(FC);
      fC.current = FC;
      const SC = (0, IC.useRef)(zC);
      SC.current = zC;
      const [PC, WC] = (0, IC.useState)(null), VC = (0, IC.useRef)(0), HC = (0, IC.useRef)(0), bC = (0, IC.useRef)(!1), xC = (0, IC.useCallback)((CC => {
        "open" === vF(CC) && (bC.current = !0), VC.current++, WC({
          seq: VC.current,
          kind: bC.current ? "open" : "return"
        })
      }), []);
      (0, IC.useEffect)((() => {
        if (!MC) return void WC(null);
        xC(!0);
        const CC = () => {
          "visible" === document.visibilityState && xC(!0)
        };
        return document.addEventListener("visibilitychange", CC), () => {
          document.removeEventListener("visibilitychange", CC)
        }
      }), [MC, xC]);
      const ZC = null !== (yC = null === CC || void 0 === CC ? void 0 : CC.endsAt) && void 0 !== yC ? yC : null;
      (0, IC.useEffect)((() => {
        if (!MC || null === ZC) return;
        const CC = GC(ZC) - Date.now();
        if (CC <= 0 || CC > UC.e) return;
        const FC = setTimeout((() => {
          xC(!1)
        }), CC);
        return () => {
          clearTimeout(FC)
        }
      }), [MC, ZC, xC]);
      const EC = null !== CC && null !== cC && null === gC;
      (0, IC.useEffect)((() => {
        if (null === PC || !EC || HC.current >= PC.seq) return;
        const CC = () => VC.current === PC.seq && (0, RC.f)(),
          FC = setTimeout((() => {
            const FC = JC.current,
              zC = fC.current;
            if (null === FC || null === zC || !CC()) return;
            HC.current = PC.seq;
            const IC = Date.now(),
              wC = gF(zC, cC);
            if (!(wC || pC(zC, {
                arrival: PC.kind,
                now: IC,
                endsAt: FC.endsAt,
                playedOnDevice: aC.k.getItem(nC.Zb) > 0
              }))) return void(bC.current = !1);
            const gC = vC(zC, IC, FC.endsAt);
            CF(CC).then((async CC => {
              const FC = JC.current;
              CC && null !== FC && fC.current === zC && (!tC.current || gC || zF(cC, zC.shownCount) ? wC ? yF(FC, zC, cC) && (bC.current = !1) : await kF(FC, zC, SC.current, cC) && (bC.current = !1) : IF(cC, zC.shownCount))
            }))
          }), KC);
        return () => {
          clearTimeout(FC)
        }
      }), [PC, EC, cC])
    }

    function nF() {
      const {
        userContext: CC
      } = (0, EC.d)(), {
        gameState: FC
      } = (0, NC.q)(["gameState"]);
      (0, IC.useEffect)((() => {
        if ("landingPage" !== FC || !CC.isLoggedIn()) return;
        const zC = (0, DC.g)(CC),
          IC = (0, ZC.z)((CC => zC.includes(CC.item)));
        null !== IC && ((0, MC.reportAnalyticsClick)({
          id: "store.login_resume",
          value: IC.item
        }), (0, ZC.o)({
          mode: "self",
          source: "loginResume",
          highlight: IC.item
        }))
      }), [CC, FC])
    }

    function MF(CC, FC, zC) {
      const wC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => {
        if (null === zC || null === CC || null === FC || wC.current === zC) return;
        wC.current = zC;
        const IC = CC.packs[0].pack;
        switch (zC.show) {
          case "popup":
            (0, DC.I)(FC), jC(CC);
            break;
          case "store":
            (0, ZC.o)({
              mode: "self",
              source: "newPlayerDeal"
            });
            break;
          case "resume":
            (0, ZC.o)({
              mode: "self",
              source: "loginResume",
              highlight: IC.packageId
            });
            break;
          case "bought":
            (0, ZC.o)({
              mode: "self",
              source: "newPlayerDeal"
            }), (0, DC.E)(FC), (0, LC.b)(IC.gems);
            break;
          case "gift":
            (0, ZC.o)({
              mode: "gift",
              source: "newPlayerDeal",
              giftRecipientName: "Friend"
            });
            break;
          case "notNew":
            (0, QC.g)()
        }
      }), [zC, CC, FC])
    }

    function NF() {
      const {
        userContext: CC
      } = (0, EC.d)(), FC = (0, tC.usePurchasesAllowed)(), [zC, wC] = (0, IC.useState)(uC.l);
      (0, IC.useEffect)((() => (wC((0, uC.l)()), (0, uC.n)(wC))), []);
      const cC = (0, DC.d)(CC);
      rC(cC, null !== (0, DC.o)(CC) && (FC || null !== zC), zC);
      const gC = (0, DC.Z)();
      return pF(gC, (0, DC.o)(CC), CC, cC, zC), nF(), MF(gC, cC, zC), null
    }
  },
  40174: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      e: () => JC
    });
    zC(40177);
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(1644),
      kC = zC(1992),
      GC = zC(5531),
      vC = zC(1918),
      pC = zC(5043),
      nC = zC(5905),
      MC = zC(4117),
      NC = zC(1449);

    function iC(CC) {
      let {
        endsAt: FC,
        className: zC,
        children: IC
      } = CC;
      return (0, NC.jsxs)(yC.d, {
        level: 2,
        as: "span",
        className: cC()("NewPlayerDealClock", zC),
        children: [(0, NC.jsx)(vC.d, {
          name: "hourglass"
        }), (0, NC.jsx)(GC.g, {
          toTime: FC
        }), IC]
      })
    }

    function tC(CC) {
      let {
        offered: FC,
        needsLogin: zC,
        busy: IC,
        highlight: wC,
        lit: GC,
        onBuy: vC
      } = CC;
      const {
        t: iC
      } = (0, gC.D)(), {
        pack: tC
      } = FC, JC = (0, nC.d)(FC.package), fC = iC("newPlayerDeal:split", {
        usual: tC.usualGems.toLocaleString(),
        bonus: (tC.gems - tC.usualGems).toLocaleString()
      });
      return (0, NC.jsxs)(yC.d, {
        level: 2,
        className: cC()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: wC
        }),
        children: [(0, NC.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [GC && (0, NC.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, NC.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, NC.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, NC.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, NC.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, NC.jsx)("img", {
            src: MC.d[FC.tier],
            alt: "",
            draggable: !1
          }), (0, NC.jsx)(yC.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: iC("newPlayerDeal:tag")
          })]
        }), (0, NC.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, NC.jsx)(pC.g, {
            className: "NewPlayerDealPackAmount",
            amount: tC.gems
          }), GC && (0, NC.jsx)(yC.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: fC
          }), !GC && (0, NC.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: fC
          })]
        }), (0, NC.jsx)(kC.q, {
          className: "NewPlayerDealBuy",
          loading: IC,
          onClick: vC,
          ariaLabel: iC("newPlayerDeal:buyLabel", {
            amount: tC.gems.toLocaleString(),
            price: JC
          }),
          children: iC(zC ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: JC
          })
        })]
      })
    }

    function JC(CC) {
      let {
        view: FC,
        needsLogin: zC,
        busy: wC,
        highlight: kC,
        lit: GC = !1,
        limitBelow: vC = !0,
        onBuy: pC
      } = CC;
      const {
        t: nC
      } = (0, gC.D)();
      return (0, NC.jsxs)("div", {
        className: cC()("NewPlayerDealPacks", FC.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [FC.packs.map(((CC, FC) => (0, NC.jsxs)(IC.Fragment, {
          children: [FC > 0 && (0, NC.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, NC.jsx)("i", {})
          }), (0, NC.jsx)(tC, {
            offered: CC,
            needsLogin: zC,
            busy: wC,
            highlight: kC === CC.pack.packageId,
            lit: GC,
            onBuy: () => {
              pC(CC)
            }
          })]
        }, CC.pack.packageId))), vC && (0, NC.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, NC.jsx)(yC.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: nC("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40180: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => xC,
      d: () => EC,
      f: () => OC
    });
    zC(40177);
    var IC = zC(5628),
      wC = zC(2028),
      cC = zC(5616),
      gC = zC(5703),
      yC = zC(5777),
      kC = zC(5763),
      GC = zC(5645),
      vC = zC(1598),
      pC = zC(1874),
      nC = zC(1473),
      MC = zC(1992),
      NC = zC(1918),
      iC = zC(5043),
      tC = zC(5539),
      JC = zC(5713),
      fC = zC(5515),
      UC = zC(5523),
      SC = zC(5525),
      PC = zC(1449);
    const WC = new yC.c(GC.getBillingClient, GC.addPurchaseRecordListener);

    function VC(CC, FC) {
      return (null === CC || !(0, fC.w)(CC)) && ((0, wC.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${FC.pack.packageId}`
      }), null !== CC && (0, fC.E)(CC), (0, JC.v)() || xC(FC.pack.gems), !0)
    }

    function aC(CC, FC, zC) {
      const wC = (0, fC.d)(FC);
      switch (CC.kind) {
        case "completed":
          VC(wC, zC);
          break;
        case "pending":
        case "blocked":
          WC.followForPage(CC.intentId, (() => {
            tC.premiumCurrencyWalletStore.refresh(), VC(wC, zC)
          }));
          break;
        case "unknownPackage":
          (0, fC.W)(FC, null);
          break;
        case "failed":
          CC.errorKey === IC.c.newPlayerDealUnavailable && (0, fC.W)(FC, null)
      }
    }
    const HC = "newPlayerDeal";

    function RC(CC, FC) {
      const zC = CC.packs[FC];
      return void 0 === zC ? null : {
        pkg: zC.package,
        hostInput: (0, kC.e)(HC, null)
      }
    }

    function OC(CC, FC) {
      const zC = null === (0, UC.l)() && !FC;
      (0, kC.o)(zC ? RC(CC, 0) : null), (0, kC.o)(zC ? RC(CC, 1) : null)
    }

    function bC(CC) {
      return {
        sku: CC.pack.packageId,
        tier: CC.tier,
        amount: CC.pack.gems,
        bonusPercent: 0,
        package: CC.package
      }
    }

    function xC(CC) {
      pC.NotificationProvider.showCustomPopup({
        body: FC => (0, PC.jsx)(ZC, {
          gems: CC,
          close: FC
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ZC(CC) {
      let {
        gems: FC,
        close: zC
      } = CC;
      const {
        t: IC
      } = (0, vC.D)();
      return (0, PC.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, PC.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, PC.jsx)(NC.d, {
            name: "circle-check"
          }), (0, PC.jsx)(iC.g, {
            amount: FC
          }), (0, PC.jsx)("span", {
            children: IC("newPlayerDeal:added")
          })]
        }), (0, PC.jsx)(MC.q, {
          className: "NewPlayerDealAddedOk",
          onClick: zC,
          children: IC("general:ok")
        })]
      })
    }

    function EC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: zC
      } = (0, nC.d)(), IC = (CC, zC) => {
        FC(), (0, cC.e)(CC, zC, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: wC,
        notice: yC,
        buy: kC
      } = (0, gC.b)(IC), vC = (0, GC.usePageBillingEligible)(zC), pC = (0, UC.l)(), MC = null === pC ? !vC : pC.guest && !zC.isLoggedIn();
      return {
        purchaseUnderWay: wC,
        notice: yC,
        needsLogin: MC,
        buyPack: function(FC, wC) {
          (0, fC.N)("new_player_deal.buy", (0, SC.d)(FC.arm, CC, wC.pack.packageId)), null === pC ? kC(bC(wC), null, HC, {
            followPending: !1
          }).then((CC => {
            aC(CC, zC, wC)
          })) : MC ? IC(wC.pack.packageId, null) : VC((0, fC.d)(zC), wC) && (0, JC.v)() && (0, JC.I)({
            amount: wC.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: wC.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40177: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);