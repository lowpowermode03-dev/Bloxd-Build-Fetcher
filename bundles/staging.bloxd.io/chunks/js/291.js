export const id = 291;
export const ids = [291];
export const modules = {
  42012: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => fG
    });
    var kV = FV(76),
      iV = FV(2054);
    const lV = "newPlayerDeal",
      fV = 36e5,
      KV = [4, 12, 20, 20, 30];
    const yV = 12 * fV;

    function IV(VV) {
      return VV - yV
    }

    function dV(VV, GV, FV) {
      const kV = IV(FV);
      return GV >= kV && GV < FV && (null === VV.lastShownAt || VV.lastShownAt < kV)
    }

    function XV(VV, GV) {
      const {
        arrival: FV,
        now: kV,
        endsAt: iV,
        playedOnDevice: lV
      } = GV;
      return !(kV >= iV || !lV) && (!(!dV(VV, kV, iV) && 0 !== VV.shownCount && null !== VV.lastShownAt) || "open" === FV && kV - VV.lastShownAt >= (yV = VV.shownCount, KV[Math.min(Math.max(yV, 1), KV.length) - 1] * fV));
      var yV
    }
    var MV = FV(481),
      LV = FV(1996),
      jV = FV(21),
      RV = FV(2208),
      eV = FV(2727),
      gV = FV(4801),
      YV = FV(4808),
      wV = FV(2671),
      oV = FV(1572),
      OV = FV(1475);
    var tV = FV(1863),
      qV = FV(36),
      AV = FV(1257),
      TV = FV(3189),
      cV = FV(4624),
      pV = FV(1870),
      aV = FV(4629),
      BV = FV(3249),
      mV = FV(1472),
      DV = FV(6754),
      CV = FV(4683),
      UV = FV(4685),
      JV = FV(1565),
      EV = FV(1979),
      uV = FV(1683),
      rV = FV(5068),
      ZV = FV(39410),
      WV = FV(4692),
      vV = FV(39422),
      SV = FV(1444);

    function PV(VV) {
      let {
        shownView: GV,
        close: FV,
        shownAt: iV
      } = VV;
      const {
        t: lV
      } = (0, JV.D)(), fV = (0, CV.U)(), {
        purchaseUnderWay: KV,
        notice: yV,
        needsLogin: IV,
        buyPack: dV
      } = (0, vV.f)("popup", (() => {
        FV(!1)
      })), XV = null === fV;
      (0, kV.useEffect)((() => {
        XV && FV(!1)
      }), [XV, FV]);
      const MV = null !== fV && void 0 !== fV ? fV : GV;
      (0, vV.g)(MV, IV), (0, kV.useLayoutEffect)((() => {
        iV.current = performance.now()
      }), [iV]);
      const LV = VV => {
        (0, WV.j)(iV.current, performance.now()) || VV()
      };
      return (0, SV.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, SV.jsx)(uV.d, {
          children: lV("newPlayerDeal:title")
        }), (0, SV.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: lV("newPlayerDeal:samePrice")
        }), (0, SV.jsx)(ZV.e, {
          className: "NewPlayerDealClockBig",
          endsAt: MV.endsAt,
          children: (0, SV.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: lV("newPlayerDeal:limit")
          })
        }), (0, SV.jsx)(ZV.h, {
          view: MV,
          needsLogin: IV,
          busy: KV,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: VV => {
            LV((() => {
              dV(MV, VV)
            }))
          }
        }), (0, SV.jsx)(rV.b, {
          notice: yV,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, SV.jsx)(EV.e, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            LV((() => {
              FV(!0)
            }))
          },
          children: lV("newPlayerDeal:noThanks")
        })]
      })
    }

    function HV(VV) {
      let {
        arm: GV,
        children: FV
      } = VV;
      return (0, kV.useEffect)((() => {
        (0, CV.N)(!0)
      }), []), (0, CV.V)(GV, "popup"), FV
    }

    function nV(VV) {
      let GV = null;
      const FV = {
        current: 1 / 0
      };
      let kV = () => {};
      tV.NotificationProvider.showCustomPopup({
        body: iV => (kV = iV, (0, SV.jsx)(HV, {
          arm: VV.arm,
          children: (0, SV.jsx)(PV, {
            shownView: VV,
            close: VV => {
              GV ??= VV, iV()
            },
            shownAt: FV
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, WV.j)(FV.current, performance.now()) || kV()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((FV => {
        (0, CV.N)(!1), !1 !== GV && "notificationTornDown" !== FV && (0, CV.G)("new_player_deal.close", (0, WV.c)(VV.arm, "popup"))
      }))
    }
    const xV = 2500,
      sV = 6e4;
    const NV = 500,
      zV = 6e4;

    function bV(VV) {
      const GV = Date.now() + zV;
      return new Promise((FV => {
        const kV = () => {
          VV() ? (0, aV.g)() || tV.NotificationProvider.hasPopup() || (0, pV.m)() || (0, CV.s)() || (0, RV.p)() ? Date.now() > GV ? FV(!1) : setTimeout(kV, NV) : FV(!0) : FV(!1)
        };
        kV()
      }))
    }
    const hV = "newPlayerDealPointerDeferred_";
    let QV = !1,
      VG = null;

    function GG(VV, GV) {
      var FV;
      return (null === (FV = VG) || void 0 === FV ? void 0 : FV.accountId) === GV && VG.shownCount === VV.shownCount
    }

    function FG(VV, GV, FV) {
      return !!GG(GV, FV) && (VG = null, (0, CV.A)(FV), nV(VV), !0)
    }
    async function kG(VV, GV, FV, kV) {
      if (QV) return !1;
      let iV;
      QV = !0;
      try {
        iV = await async function(VV) {
          const {
            newPlayerDeal: GV,
            counted: FV
          } = await (0, OV.postJsonWithMetricsCookiesAndJsonResponse)(`${oV.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: VV
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: GV,
            counted: !0 === FV
          }
        }(GV.shownCount)
      } catch (lV) {
        return console.error("New player deal: counting a showing of its popup failed", lV), !1
      } finally {
        QV = !1
      }
      return (0, CV.P)(FV, iV.newPlayerDeal), iV.counted && null !== iV.newPlayerDeal && (VG = {
        accountId: kV,
        shownCount: iV.newPlayerDeal.shownCount
      }, (0, TV.i)() && FG(VV, iV.newPlayerDeal, kV)), !0
    }
    let iG = null;

    function lG(VV, GV, FV, lV, fV) {
      var KV;
      const {
        gameState: yV
      } = (0, jV.l)(["gameState"]), LV = (0, TV.d)(yV, (0, iV.o)().pathname), {
        pointing: RV
      } = (0, cV.g)(), eV = (0, kV.useRef)(RV);
      eV.current = RV;
      const gV = (0, kV.useRef)(VV);
      gV.current = VV;
      const YV = (0, kV.useRef)(GV);
      YV.current = GV;
      const oV = (0, kV.useRef)(FV);
      oV.current = FV;
      const [OV, tV] = (0, kV.useState)(null), pV = (0, kV.useRef)(0), aV = (0, kV.useRef)(0), BV = (0, kV.useRef)(!1), mV = (0, kV.useCallback)((VV => {
        "open" === function(VV) {
          const GV = VV ? (0, AV.getVisitSessionId)() : (0, AV.peekVisitSessionId)(),
            FV = null !== GV && GV === iG ? "return" : "open";
          return iG = GV, FV
        }(VV) && (BV.current = !0), pV.current++, tV({
          seq: pV.current,
          kind: BV.current ? "open" : "return"
        })
      }), []);
      (0, kV.useEffect)((() => {
        if (!LV) return void tV(null);
        mV(!0);
        const VV = () => {
          "visible" === document.visibilityState && mV(!0)
        };
        return document.addEventListener("visibilitychange", VV), () => {
          document.removeEventListener("visibilitychange", VV)
        }
      }), [LV, mV]);
      const DV = null !== (KV = null === VV || void 0 === VV ? void 0 : VV.endsAt) && void 0 !== KV ? KV : null;
      (0, kV.useEffect)((() => {
        if (!LV || null === DV) return;
        const VV = IV(DV) - Date.now();
        if (VV <= 0 || VV > wV.c) return;
        const GV = setTimeout((() => {
          mV(!1)
        }), VV);
        return () => {
          clearTimeout(GV)
        }
      }), [LV, DV, mV]);
      const CV = null !== VV && null !== lV && null === fV;
      (0, kV.useEffect)((() => {
        if (null === OV || !CV || aV.current >= OV.seq) return;
        const VV = () => pV.current === OV.seq && (0, TV.i)(),
          GV = setTimeout((() => {
            const GV = gV.current,
              FV = YV.current;
            if (null === GV || null === FV || !VV()) return;
            aV.current = OV.seq;
            const kV = Date.now(),
              iV = GG(FV, lV);
            if (!(iV || XV(FV, {
                arrival: OV.kind,
                now: kV,
                endsAt: GV.endsAt,
                playedOnDevice: qV.j.getItem(MV.nc) > 0
              }))) return void(BV.current = !1);
            const fV = dV(FV, kV, GV.endsAt);
            bV(VV).then((async VV => {
              const GV = gV.current;
              VV && null !== GV && YV.current === FV && (!eV.current || fV || function(VV, GV) {
                return qV.j.getItem(hV + VV) === GV
              }(lV, FV.shownCount) ? iV ? FG(GV, FV, lV) && (BV.current = !1) : await kG(GV, FV, oV.current, lV) && (BV.current = !1) : function(VV, GV) {
                qV.j.setItem(hV + VV, GV)
              }(lV, FV.shownCount))
            }))
          }), xV);
        return () => {
          clearTimeout(GV)
        }
      }), [OV, CV, lV])
    }

    function fG() {
      const {
        userContext: VV
      } = (0, mV.e)(), GV = (0, eV.usePurchasesAllowed)(), [FV, iV] = (0, kV.useState)(UV.i);
      (0, kV.useEffect)((() => (iV((0, UV.i)()), (0, UV.l)(iV))), []);
      const fV = (0, CV.b)(VV);
      ! function(VV, GV, FV) {
        const [iV, fV] = (0, kV.useState)(0);
        (0, kV.useEffect)((() => {
          if (!GV || null === VV) return;
          if (null !== FV) return void(0, CV.K)(VV, (0, UV.d)());
          if (null !== (0, CV.h)(VV)) return;
          let kV, iV = !1;
          return (0, YV.getBillingClient)().getOfferings(lV).then((GV => {
            let {
              offering: FV
            } = GV;
            (0, CV.K)(VV, null === FV ? [] : FV.packages.filter(gV.f))
          }), (VV => {
            console.error("New player deal: loading its prices failed", VV), iV || (kV = setTimeout((() => {
              fV((VV => VV + 1))
            }), sV))
          })), () => {
            iV = !0, clearTimeout(kV)
          }
        }), [VV, GV, FV, iV])
      }(fV, null !== (0, CV.j)(VV) && (GV || null !== FV), FV);
      const KV = (0, CV.U)();
      return lG(KV, (0, CV.j)(VV), VV, fV, FV),
        function() {
          const {
            userContext: VV
          } = (0, mV.e)(), {
            gameState: GV
          } = (0, jV.l)(["gameState"]);
          (0, kV.useEffect)((() => {
            if ("landingPage" !== GV || !VV.isLoggedIn()) return;
            const FV = (0, CV.e)(VV),
              kV = (0, BV.C)((VV => FV.includes(VV.item)));
            null !== kV && ((0, LV.reportAnalyticsClick)({
              id: "store.login_resume",
              value: kV.item
            }), (0, BV.p)({
              mode: "self",
              source: "loginResume",
              highlight: kV.item
            }))
          }), [VV, GV])
        }(),
        function(VV, GV, FV) {
          const iV = (0, kV.useRef)(null);
          (0, kV.useEffect)((() => {
            if (null === FV || null === VV || null === GV || iV.current === FV) return;
            iV.current = FV;
            const kV = VV.packs[0].pack;
            switch (FV.show) {
              case "popup":
                (0, CV.A)(GV), nV(VV);
                break;
              case "store":
                (0, BV.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, BV.p)({
                  mode: "self",
                  source: "loginResume",
                  highlight: kV.packageId
                });
                break;
              case "bought":
                (0, BV.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, CV.w)(GV), (0, vV.e)(kV.gems);
                break;
              case "gift":
                (0, BV.p)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, DV.f)()
            }
          }), [FV, VV, GV])
        }(KV, fV, FV), null
    }
  },
  39410: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => RV,
      h: () => gV
    });
    FV(39415);
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(1649),
      yV = FV(1979),
      IV = FV(4703),
      dV = FV(1897),
      XV = FV(4260),
      MV = FV(5038),
      LV = FV(3258),
      jV = FV(1444);

    function RV(VV) {
      let {
        endsAt: GV,
        className: FV,
        children: kV
      } = VV;
      return (0, jV.jsxs)(KV.e, {
        level: 2,
        as: "span",
        className: lV()("NewPlayerDealClock", FV),
        children: [(0, jV.jsx)(dV.e, {
          name: "hourglass"
        }), (0, jV.jsx)(IV.e, {
          toTime: GV
        }), kV]
      })
    }

    function eV(VV) {
      let {
        offered: GV,
        needsLogin: FV,
        busy: kV,
        highlight: iV,
        lit: IV,
        onBuy: dV
      } = VV;
      const {
        t: RV
      } = (0, fV.D)(), {
        pack: eV
      } = GV, gV = (0, MV.g)(GV.package), YV = RV("newPlayerDeal:split", {
        usual: eV.usualGems.toLocaleString(),
        bonus: (eV.gems - eV.usualGems).toLocaleString()
      });
      return (0, jV.jsxs)(KV.e, {
        level: 2,
        className: lV()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: iV
        }),
        children: [(0, jV.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [IV && (0, jV.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, jV.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, jV.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, jV.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, jV.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, jV.jsx)("img", {
            src: LV.c[GV.tier],
            alt: "",
            draggable: !1
          }), (0, jV.jsx)(KV.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: RV("newPlayerDeal:tag")
          })]
        }), (0, jV.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, jV.jsx)(XV.j, {
            className: "NewPlayerDealPackAmount",
            amount: eV.gems
          }), IV && (0, jV.jsx)(KV.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: YV
          }), !IV && (0, jV.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: YV
          })]
        }), (0, jV.jsx)(yV.h, {
          className: "NewPlayerDealBuy",
          loading: kV,
          onClick: dV,
          ariaLabel: RV("newPlayerDeal:buyLabel", {
            amount: eV.gems.toLocaleString(),
            price: gV
          }),
          children: RV(FV ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: gV
          })
        })]
      })
    }

    function gV(VV) {
      let {
        view: GV,
        needsLogin: FV,
        busy: iV,
        highlight: yV,
        lit: IV = !1,
        limitBelow: dV = !0,
        onBuy: XV
      } = VV;
      const {
        t: MV
      } = (0, fV.D)();
      return (0, jV.jsxs)("div", {
        className: lV()("NewPlayerDealPacks", GV.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [GV.packs.map(((VV, GV) => (0, jV.jsxs)(kV.Fragment, {
          children: [GV > 0 && (0, jV.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, jV.jsx)("i", {})
          }), (0, jV.jsx)(eV, {
            offered: VV,
            needsLogin: FV,
            busy: iV,
            highlight: yV === VV.pack.packageId,
            lit: IV,
            onBuy: () => {
              XV(VV)
            }
          })]
        }, VV.pack.packageId))), dV && (0, jV.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, jV.jsx)(KV.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: MV("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39422: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => pV,
      f: () => BV,
      g: () => cV
    });
    FV(39415);
    var kV = FV(4776),
      iV = FV(1996),
      lV = FV(4764),
      fV = FV(4841),
      KV = FV(4907),
      yV = FV(4896),
      IV = FV(4808),
      dV = FV(1565),
      XV = FV(1863),
      MV = FV(1472),
      LV = FV(1979),
      jV = FV(1897),
      RV = FV(4260),
      eV = FV(4713),
      gV = FV(4847),
      YV = FV(4683),
      wV = FV(4685),
      oV = FV(4692),
      OV = FV(1444);
    const tV = new KV.c(IV.getBillingClient, IV.addPurchaseRecordListener);

    function qV(VV, GV) {
      return (null === VV || !(0, YV.r)(VV)) && ((0, iV.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${GV.pack.packageId}`
      }), null !== VV && (0, YV.w)(VV), (0, gV.w)() || pV(GV.pack.gems), !0)
    }
    const AV = "newPlayerDeal";

    function TV(VV, GV) {
      const FV = VV.packs[GV];
      return void 0 === FV ? null : {
        pkg: FV.package,
        hostInput: (0, yV.b)(AV, null)
      }
    }

    function cV(VV, GV) {
      const FV = null === (0, wV.i)() && !GV;
      (0, yV.k)(FV ? TV(VV, 0) : null), (0, yV.k)(FV ? TV(VV, 1) : null)
    }

    function pV(VV) {
      XV.NotificationProvider.showCustomPopup({
        body: GV => (0, OV.jsx)(aV, {
          gems: VV,
          close: GV
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function aV(VV) {
      let {
        gems: GV,
        close: FV
      } = VV;
      const {
        t: kV
      } = (0, dV.D)();
      return (0, OV.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, OV.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, OV.jsx)(jV.e, {
            name: "circle-check"
          }), (0, OV.jsx)(RV.j, {
            amount: GV
          }), (0, OV.jsx)("span", {
            children: kV("newPlayerDeal:added")
          })]
        }), (0, OV.jsx)(LV.h, {
          className: "NewPlayerDealAddedOk",
          onClick: FV,
          children: kV("general:ok")
        })]
      })
    }

    function BV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: FV
      } = (0, MV.e)(), iV = (VV, FV) => {
        GV(), (0, lV.c)(VV, FV, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: KV,
        notice: yV,
        buy: dV
      } = (0, fV.b)(iV), XV = (0, IV.usePageBillingEligible)(FV), LV = (0, wV.i)(), jV = null === LV ? !XV : LV.guest && !FV.isLoggedIn();
      return {
        purchaseUnderWay: KV,
        notice: yV,
        needsLogin: jV,
        buyPack: function(GV, lV) {
          (0, YV.G)("new_player_deal.buy", (0, oV.c)(GV.arm, VV, lV.pack.packageId)), null === LV ? dV(function(VV) {
            return {
              sku: VV.pack.packageId,
              tier: VV.tier,
              amount: VV.pack.gems,
              bonusPercent: 0,
              package: VV.package
            }
          }(lV), null, AV, {
            followPending: !1
          }).then((VV => {
            ! function(VV, GV, FV) {
              const iV = (0, YV.b)(GV);
              switch (VV.kind) {
                case "completed":
                  qV(iV, FV);
                  break;
                case "pending":
                case "blocked":
                  tV.followForPage(VV.intentId, (() => {
                    eV.premiumCurrencyWalletStore.refresh(), qV(iV, FV)
                  }));
                  break;
                case "unknownPackage":
                  (0, YV.P)(GV, null);
                  break;
                case "failed":
                  VV.errorKey === kV.d.newPlayerDealUnavailable && (0, YV.P)(GV, null)
              }
            }(VV, FV, lV)
          })) : jV ? iV(lV.pack.packageId, null) : qV((0, YV.b)(FV), lV) && (0, gV.w)() && (0, gV.F)({
            amount: lV.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: lV.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39415: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);