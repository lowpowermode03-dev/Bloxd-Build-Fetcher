export const id = 295;
export const ids = [295];
export const modules = {
  42583: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => Vw
    });
    var pK = iK(59),
      aK = iK(2037);
    const AK = "newPlayerDeal",
      XK = 36e5,
      VK = [4, 12, 20, 20, 30];
    const rK = 12 * XK;

    function QK(KK) {
      return KK - rK
    }

    function WK(KK, wK, iK) {
      const pK = QK(iK);
      return wK >= pK && wK < iK && (null === KK.lastShownAt || KK.lastShownAt < pK)
    }

    function UK(KK, wK) {
      const {
        arrival: iK,
        now: pK,
        endsAt: aK,
        playedOnDevice: AK
      } = wK;
      return !(pK >= aK || !AK) && (!(!WK(KK, pK, aK) && 0 !== KK.shownCount && null !== KK.lastShownAt) || "open" === iK && pK - KK.lastShownAt >= (rK = KK.shownCount, VK[Math.min(Math.max(rK, 1), VK.length) - 1] * XK));
      var rK
    }
    var vK = iK(438),
      sK = iK(2004),
      jK = iK(26),
      tK = iK(2190),
      RK = iK(2836),
      cK = iK(5551),
      PK = iK(5561),
      uK = iK(2763),
      YK = iK(1505),
      qK = iK(1403);
    var gK = iK(1854),
      IK = iK(36),
      LK = iK(1193),
      HK = iK(3341),
      hK = iK(5285),
      NK = iK(1856),
      bK = iK(5287),
      CK = iK(4029),
      DK = iK(1397),
      JK = iK(7416),
      MK = iK(5420),
      OK = iK(5422),
      dK = iK(1496),
      fK = iK(7291),
      eK = iK(1974),
      oK = iK(1606),
      FK = iK(5808),
      ZK = iK(39954),
      xK = iK(5429),
      yK = iK(39963),
      zK = iK(1368);

    function SK(KK) {
      let {
        shownView: wK,
        close: iK,
        shownAt: aK
      } = KK;
      const {
        t: AK
      } = (0, dK.C)(), XK = (0, MK.J)(), {
        purchaseUnderWay: VK,
        notice: rK,
        needsLogin: QK,
        buyPack: WK
      } = (0, yK.i)("popup", (() => {
        iK(!1)
      })), UK = null === XK;
      (0, pK.useEffect)((() => {
        UK && iK(!1)
      }), [UK, iK]);
      const vK = null !== XK && void 0 !== XK ? XK : wK;
      return (0, yK.l)(vK, QK), (0, pK.useLayoutEffect)((() => {
        aK.current = performance.now()
      }), [aK]), (0, zK.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, zK.jsx)(oK.d, {
          children: AK("newPlayerDeal:title")
        }), (0, zK.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: AK("newPlayerDeal:samePrice")
        }), (0, zK.jsx)(ZK.c, {
          className: "NewPlayerDealClockBig",
          endsAt: vK.endsAt,
          children: (0, zK.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: AK("newPlayerDeal:limit")
          })
        }), (0, zK.jsx)(ZK.d, {
          view: vK,
          needsLogin: QK,
          busy: VK,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: KK => {
            (0, fK.e)(aK, (() => {
              WK(vK, KK)
            }))
          }
        }), (0, zK.jsx)(FK.e, {
          notice: rK,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, zK.jsx)(eK.h, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            (0, fK.e)(aK, (() => {
              iK(!0)
            }))
          },
          children: AK("newPlayerDeal:noThanks")
        })]
      })
    }

    function mK(KK) {
      let {
        arm: wK,
        children: iK
      } = KK;
      return (0, pK.useEffect)((() => {
        (0, MK.E)(!0)
      }), []), (0, MK.N)(wK, "popup"), iK
    }

    function TK(KK) {
      let wK = null;
      const iK = {
        current: 1 / 0
      };
      let pK = () => {};
      gK.NotificationProvider.showCustomPopup({
        body: aK => (pK = aK, (0, zK.jsx)(mK, {
          arm: KK.arm,
          children: (0, zK.jsx)(SK, {
            shownView: KK,
            close: KK => {
              wK ??= KK, aK()
            },
            shownAt: iK
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, fK.e)(iK, (() => {
            pK()
          }))
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((iK => {
        (0, MK.E)(!1), !1 !== wK && "notificationTornDown" !== iK && (0, MK.C)("new_player_deal.close", (0, xK.b)(KK.arm, "popup"))
      }))
    }
    const GK = 2500,
      EK = 6e4;
    const kK = 500,
      lK = 6e4;

    function nK(KK) {
      const wK = Date.now() + lK;
      return new Promise((iK => {
        const pK = () => {
          KK() ? (0, bK.f)() || gK.NotificationProvider.hasPopup() || (0, NK.k)() || (0, MK.p)() || (0, tK.w)() ? Date.now() > wK ? iK(!1) : setTimeout(pK, kK) : iK(!0) : iK(!1)
        };
        pK()
      }))
    }
    const BK = "newPlayerDealPointerDeferred_";
    let Kw = !1,
      ww = null;

    function iw(KK, wK) {
      var iK;
      return (null === (iK = ww) || void 0 === iK ? void 0 : iK.accountId) === wK && ww.shownCount === KK.shownCount
    }

    function pw(KK, wK, iK) {
      return !!iw(wK, iK) && (ww = null, (0, MK.v)(iK), TK(KK), !0)
    }
    async function aw(KK, wK, iK, pK) {
      if (Kw) return !1;
      let aK;
      Kw = !0;
      try {
        aK = await async function(KK) {
          const {
            newPlayerDeal: wK,
            counted: iK
          } = await (0, qK.postJsonWithMetricsCookiesAndJsonResponse)(`${YK.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: KK
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: wK,
            counted: !0 === iK
          }
        }(wK.shownCount)
      } catch (AK) {
        return console.error("New player deal: counting a showing of its popup failed", AK), !1
      } finally {
        Kw = !1
      }
      return (0, MK.F)(iK, aK.newPlayerDeal), aK.counted && null !== aK.newPlayerDeal && (ww = {
        accountId: pK,
        shownCount: aK.newPlayerDeal.shownCount
      }, (0, HK.k)() && pw(KK, aK.newPlayerDeal, pK)), !0
    }
    let Aw = null;

    function Xw(KK, wK, iK, AK, XK) {
      var VK;
      const {
        gameState: rK
      } = (0, jK.t)(["gameState"]), sK = (0, HK.e)(rK, (0, aK.r)().pathname), {
        pointing: tK
      } = (0, hK.h)(), RK = (0, pK.useRef)(tK);
      RK.current = tK;
      const cK = (0, pK.useRef)(KK);
      cK.current = KK;
      const PK = (0, pK.useRef)(wK);
      PK.current = wK;
      const YK = (0, pK.useRef)(iK);
      YK.current = iK;
      const [qK, gK] = (0, pK.useState)(null), NK = (0, pK.useRef)(0), bK = (0, pK.useRef)(0), CK = (0, pK.useRef)(!1), DK = (0, pK.useCallback)((KK => {
        "open" === function(KK) {
          const wK = KK ? (0, LK.m)() : (0, LK.v)(),
            iK = null !== wK && wK === Aw ? "return" : "open";
          return Aw = wK, iK
        }(KK) && (CK.current = !0), NK.current++, gK({
          seq: NK.current,
          kind: CK.current ? "open" : "return"
        })
      }), []);
      (0, pK.useEffect)((() => {
        if (!sK) return void gK(null);
        DK(!0);
        const KK = () => {
          "visible" === document.visibilityState && DK(!0)
        };
        return document.addEventListener("visibilitychange", KK), () => {
          document.removeEventListener("visibilitychange", KK)
        }
      }), [sK, DK]);
      const JK = null !== (VK = null === KK || void 0 === KK ? void 0 : KK.endsAt) && void 0 !== VK ? VK : null;
      (0, pK.useEffect)((() => {
        if (!sK || null === JK) return;
        const KK = QK(JK) - Date.now();
        if (KK <= 0 || KK > uK.b) return;
        const wK = setTimeout((() => {
          DK(!1)
        }), KK);
        return () => {
          clearTimeout(wK)
        }
      }), [sK, JK, DK]);
      const MK = null !== KK && null !== AK && null === XK;
      (0, pK.useEffect)((() => {
        if (null === qK || !MK || bK.current >= qK.seq) return;
        const KK = () => NK.current === qK.seq && (0, HK.k)(),
          wK = setTimeout((() => {
            const wK = cK.current,
              iK = PK.current;
            if (null === wK || null === iK || !KK()) return;
            bK.current = qK.seq;
            const pK = Date.now(),
              aK = iw(iK, AK);
            if (!(aK || UK(iK, {
                arrival: qK.kind,
                now: pK,
                endsAt: wK.endsAt,
                playedOnDevice: IK.f.getItem(vK.rc) > 0
              }))) return void(CK.current = !1);
            const XK = WK(iK, pK, wK.endsAt);
            nK(KK).then((async KK => {
              const wK = cK.current;
              KK && null !== wK && PK.current === iK && (!RK.current || XK || function(KK, wK) {
                return IK.f.getItem(BK + KK) === wK
              }(AK, iK.shownCount) ? aK ? pw(wK, iK, AK) && (CK.current = !1) : await aw(wK, iK, YK.current, AK) && (CK.current = !1) : function(KK, wK) {
                IK.f.setItem(BK + KK, wK)
              }(AK, iK.shownCount))
            }))
          }), GK);
        return () => {
          clearTimeout(wK)
        }
      }), [qK, MK, AK])
    }

    function Vw() {
      const {
        userContext: KK
      } = (0, DK.c)(), wK = (0, RK.usePurchasesAllowed)(), [iK, aK] = (0, pK.useState)(OK.l);
      (0, pK.useEffect)((() => (aK((0, OK.l)()), (0, OK.p)(aK))), []);
      const XK = (0, MK.c)(KK);
      ! function(KK, wK, iK) {
        const [aK, XK] = (0, pK.useState)(0);
        (0, pK.useEffect)((() => {
          if (!wK || null === KK) return;
          if (null !== iK) return void(0, MK.D)(KK, (0, OK.g)());
          if (null !== (0, MK.h)(KK)) return;
          let pK, aK = !1;
          return (0, PK.getBillingClient)().getOfferings(AK).then((wK => {
            let {
              offering: iK
            } = wK;
            (0, MK.D)(KK, null === iK ? [] : iK.packages.filter(cK.g))
          }), (KK => {
            console.error("New player deal: loading its prices failed", KK), aK || (pK = setTimeout((() => {
              XK((KK => KK + 1))
            }), EK))
          })), () => {
            aK = !0, clearTimeout(pK)
          }
        }), [KK, wK, iK, aK])
      }(XK, null !== (0, MK.i)(KK) && (wK || null !== iK), iK);
      const VK = (0, MK.J)();
      return Xw(VK, (0, MK.i)(KK), KK, XK, iK),
        function() {
          const {
            userContext: KK
          } = (0, DK.c)(), {
            gameState: wK
          } = (0, jK.t)(["gameState"]);
          (0, pK.useEffect)((() => {
            if ("landingPage" !== wK || !KK.isLoggedIn()) return;
            const iK = (0, MK.d)(KK),
              pK = (0, CK.G)((KK => iK.includes(KK.item)));
            null !== pK && ((0, sK.reportAnalyticsClick)({
              id: "store.login_resume",
              value: pK.item
            }), (0, CK.r)({
              mode: "self",
              source: "loginResume",
              highlight: pK.item
            }))
          }), [KK, wK])
        }(),
        function(KK, wK, iK) {
          const aK = (0, pK.useRef)(null);
          (0, pK.useEffect)((() => {
            if (null === iK || null === KK || null === wK || aK.current === iK) return;
            aK.current = iK;
            const pK = KK.packs[0].pack;
            switch (iK.show) {
              case "popup":
                (0, MK.v)(wK), TK(KK);
                break;
              case "store":
                (0, CK.r)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, CK.r)({
                  mode: "self",
                  source: "loginResume",
                  highlight: pK.packageId
                });
                break;
              case "bought":
                (0, CK.r)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, MK.s)(wK), (0, yK.e)(pK.gems);
                break;
              case "gift":
                (0, CK.r)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, JK.f)()
            }
          }), [iK, KK, wK])
        }(VK, XK, iK), null
    }
  },
  39954: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => tK,
      d: () => cK
    });
    iK(39957);
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(1574),
      rK = iK(1974),
      QK = iK(5444),
      WK = iK(1884),
      UK = iK(4942),
      vK = iK(5783),
      sK = iK(4031),
      jK = iK(1368);

    function tK(KK) {
      let {
        endsAt: wK,
        className: iK,
        children: pK
      } = KK;
      return (0, jK.jsxs)(VK.d, {
        level: 2,
        as: "span",
        className: AK()("NewPlayerDealClock", iK),
        children: [(0, jK.jsx)(WK.b, {
          name: "hourglass"
        }), (0, jK.jsx)(QK.g, {
          toTime: wK
        }), pK]
      })
    }

    function RK(KK) {
      let {
        offered: wK,
        needsLogin: iK,
        busy: pK,
        highlight: aK,
        lit: QK,
        onBuy: WK
      } = KK;
      const {
        t: tK
      } = (0, XK.C)(), {
        pack: RK
      } = wK, cK = (0, vK.g)(wK.package), PK = tK("newPlayerDeal:split", {
        usual: RK.usualGems.toLocaleString(),
        bonus: (RK.gems - RK.usualGems).toLocaleString()
      });
      return (0, jK.jsxs)(VK.d, {
        level: 2,
        className: AK()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: aK
        }),
        children: [(0, jK.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [QK && (0, jK.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, jK.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, jK.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, jK.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, jK.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, jK.jsx)("img", {
            src: sK.c[wK.tier],
            alt: "",
            draggable: !1
          }), (0, jK.jsx)(VK.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: tK("newPlayerDeal:tag")
          })]
        }), (0, jK.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, jK.jsx)(UK.k, {
            className: "NewPlayerDealPackAmount",
            amount: RK.gems
          }), QK && (0, jK.jsx)(VK.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: PK
          }), !QK && (0, jK.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: PK
          })]
        }), (0, jK.jsx)(rK.k, {
          className: "NewPlayerDealBuy",
          loading: pK,
          onClick: WK,
          ariaLabel: tK("newPlayerDeal:buyLabel", {
            amount: RK.gems.toLocaleString(),
            price: cK
          }),
          children: tK(iK ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: cK
          })
        })]
      })
    }

    function cK(KK) {
      let {
        view: wK,
        needsLogin: iK,
        busy: aK,
        highlight: rK,
        lit: QK = !1,
        limitBelow: WK = !0,
        onBuy: UK
      } = KK;
      const {
        t: vK
      } = (0, XK.C)();
      return (0, jK.jsxs)("div", {
        className: AK()("NewPlayerDealPacks", wK.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [wK.packs.map(((KK, wK) => (0, jK.jsxs)(pK.Fragment, {
          children: [wK > 0 && (0, jK.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, jK.jsx)("i", {})
          }), (0, jK.jsx)(RK, {
            offered: KK,
            needsLogin: iK,
            busy: aK,
            highlight: rK === KK.pack.packageId,
            lit: QK,
            onBuy: () => {
              UK(KK)
            }
          })]
        }, KK.pack.packageId))), WK && (0, jK.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, jK.jsx)(VK.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: vK("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39963: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => NK,
      i: () => CK,
      l: () => hK
    });
    iK(39957);
    var pK = iK(5533),
      aK = iK(2004),
      AK = iK(5517),
      XK = iK(5597),
      VK = iK(5669),
      rK = iK(5648),
      QK = iK(5561),
      WK = iK(1496),
      UK = iK(1854),
      vK = iK(1397),
      sK = iK(1974),
      jK = iK(1884),
      tK = iK(4942),
      RK = iK(5454),
      cK = iK(5609),
      PK = iK(5420),
      uK = iK(5422),
      YK = iK(5429),
      qK = iK(1368);
    const gK = new VK.d(QK.getBillingClient, QK.addPurchaseRecordListener);

    function IK(KK, wK) {
      return (null === KK || !(0, PK.m)(KK)) && ((0, aK.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${wK.pack.packageId}`
      }), null !== KK && (0, PK.s)(KK), (0, cK.r)() || NK(wK.pack.gems), !0)
    }
    const LK = "newPlayerDeal";

    function HK(KK, wK) {
      const iK = KK.packs[wK];
      return void 0 === iK ? null : {
        pkg: iK.package,
        hostInput: (0, rK.d)(LK, null)
      }
    }

    function hK(KK, wK) {
      const iK = null === (0, uK.l)() && !wK;
      (0, rK.j)(iK ? HK(KK, 0) : null), (0, rK.j)(iK ? HK(KK, 1) : null)
    }

    function NK(KK) {
      UK.NotificationProvider.showCustomPopup({
        body: wK => (0, qK.jsx)(bK, {
          gems: KK,
          close: wK
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function bK(KK) {
      let {
        gems: wK,
        close: iK
      } = KK;
      const {
        t: pK
      } = (0, WK.C)();
      return (0, qK.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, qK.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, qK.jsx)(jK.b, {
            name: "circle-check"
          }), (0, qK.jsx)(tK.k, {
            amount: wK
          }), (0, qK.jsx)("span", {
            children: pK("newPlayerDeal:added")
          })]
        }), (0, qK.jsx)(sK.k, {
          className: "NewPlayerDealAddedOk",
          onClick: iK,
          children: pK("general:ok")
        })]
      })
    }

    function CK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: iK
      } = (0, vK.c)(), aK = (KK, iK) => {
        wK(), (0, AK.e)(KK, iK, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: VK,
        notice: rK,
        buy: WK
      } = (0, XK.e)(aK), UK = (0, QK.usePageBillingEligible)(iK), sK = (0, uK.l)(), jK = null === sK ? !UK : sK.guest && !iK.isLoggedIn();
      return {
        purchaseUnderWay: VK,
        notice: rK,
        needsLogin: jK,
        buyPack: function(wK, AK) {
          (0, PK.C)("new_player_deal.buy", (0, YK.b)(wK.arm, KK, AK.pack.packageId)), null === sK ? WK(function(KK) {
            return {
              sku: KK.pack.packageId,
              tier: KK.tier,
              amount: KK.pack.gems,
              bonusPercent: 0,
              package: KK.package
            }
          }(AK), null, LK, {
            followPending: !1
          }).then((KK => {
            ! function(KK, wK, iK) {
              const aK = (0, PK.c)(wK);
              switch (KK.kind) {
                case "completed":
                  IK(aK, iK);
                  break;
                case "pending":
                case "blocked":
                  gK.followForPage(KK.intentId, (() => {
                    RK.premiumCurrencyWalletStore.refresh(), IK(aK, iK)
                  }));
                  break;
                case "unknownPackage":
                  (0, PK.F)(wK, null);
                  break;
                case "failed":
                  KK.errorKey === pK.d.newPlayerDealUnavailable && (0, PK.F)(wK, null)
              }
            }(KK, iK, AK)
          })) : jK ? aK(AK.pack.packageId, null) : IK((0, PK.c)(iK), AK) && (0, cK.r)() && (0, cK.C)({
            amount: AK.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: AK.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39957: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);