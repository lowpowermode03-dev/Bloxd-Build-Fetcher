export const id = 292;
export const ids = [292];
export const modules = {
  42123: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => ZL
    });
    var EF = yF(70),
      VF = yF(2014);
    const UF = "newPlayerDeal",
      ZF = 36e5,
      pF = [4, 12, 20, 20, 30];
    const uF = 12 * ZF;

    function HF(FF) {
      return FF - uF
    }

    function NF(FF, LF, yF) {
      const EF = HF(yF);
      return LF >= EF && LF < yF && (null === FF.lastShownAt || FF.lastShownAt < EF)
    }

    function rF(FF, LF) {
      const {
        arrival: yF,
        now: EF,
        endsAt: VF,
        playedOnDevice: UF
      } = LF;
      return !(EF >= VF || !UF) && (!(!NF(FF, EF, VF) && 0 !== FF.shownCount && null !== FF.lastShownAt) || "open" === yF && EF - FF.lastShownAt >= (uF = FF.shownCount, pF[Math.min(Math.max(uF, 1), pF.length) - 1] * ZF));
      var uF
    }
    var AF = yF(430),
      CF = yF(1965),
      JF = yF(15),
      GF = yF(2172),
      eF = yF(2718),
      bF = yF(4718),
      vF = yF(4720),
      QF = yF(2660),
      MF = yF(1484),
      wF = yF(1379);
    var aF = yF(1789),
      RF = yF(36),
      qF = yF(1153),
      gF = yF(3178),
      fF = yF(4545),
      tF = yF(1798),
      XF = yF(4554),
      kF = yF(3234),
      PF = yF(1374),
      nF = yF(6697),
      IF = yF(4616),
      DF = yF(4619),
      WF = yF(1469),
      KF = yF(1936),
      cF = yF(1583),
      mF = yF(4999),
      hF = yF(39424),
      zF = yF(4622),
      BF = yF(39435),
      oF = yF(1343);

    function sF(FF) {
      let {
        shownView: LF,
        close: yF,
        shownAt: VF
      } = FF;
      const {
        t: UF
      } = (0, WF.H)(), ZF = (0, IF.Q)(), {
        purchaseUnderWay: pF,
        notice: uF,
        needsLogin: HF,
        buyPack: NF
      } = (0, BF.g)("popup", (() => {
        yF(!1)
      })), rF = null === ZF;
      (0, EF.useEffect)((() => {
        rF && yF(!1)
      }), [rF, yF]);
      const AF = null !== ZF && void 0 !== ZF ? ZF : LF;
      (0, BF.k)(AF, HF), (0, EF.useLayoutEffect)((() => {
        VF.current = performance.now()
      }), [VF]);
      const CF = FF => {
        (0, zF.k)(VF.current, performance.now()) || FF()
      };
      return (0, oF.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, oF.jsx)(cF.e, {
          children: UF("newPlayerDeal:title")
        }), (0, oF.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: UF("newPlayerDeal:samePrice")
        }), (0, oF.jsx)(hF.c, {
          className: "NewPlayerDealClockBig",
          endsAt: AF.endsAt,
          children: (0, oF.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: UF("newPlayerDeal:limit")
          })
        }), (0, oF.jsx)(hF.e, {
          view: AF,
          needsLogin: HF,
          busy: pF,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: FF => {
            CF((() => {
              NF(AF, FF)
            }))
          }
        }), (0, oF.jsx)(mF.e, {
          notice: uF,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, oF.jsx)(KF.e, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            CF((() => {
              yF(!0)
            }))
          },
          children: UF("newPlayerDeal:noThanks")
        })]
      })
    }

    function SF(FF) {
      let {
        arm: LF,
        children: yF
      } = FF;
      return (0, EF.useEffect)((() => {
        (0, IF.J)(!0)
      }), []), (0, IF.U)(LF, "popup"), yF
    }

    function lF(FF) {
      let LF = null;
      const yF = {
        current: 1 / 0
      };
      let EF = () => {};
      aF.NotificationProvider.showCustomPopup({
        body: VF => (EF = VF, (0, oF.jsx)(SF, {
          arm: FF.arm,
          children: (0, oF.jsx)(sF, {
            shownView: FF,
            close: FF => {
              LF ??= FF, VF()
            },
            shownAt: yF
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, zF.k)(yF.current, performance.now()) || EF()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((yF => {
        (0, IF.J)(!1), !1 !== LF && "notificationTornDown" !== yF && (0, IF.C)("new_player_deal.close", (0, zF.d)(FF.arm, "popup"))
      }))
    }
    const OF = 2500,
      jF = 6e4;
    const YF = 500,
      xF = 6e4;

    function TF(FF) {
      const LF = Date.now() + xF;
      return new Promise((yF => {
        const EF = () => {
          FF() ? (0, XF.f)() || aF.NotificationProvider.hasPopup() || (0, tF.o)() || (0, IF.s)() || (0, GF.q)() ? Date.now() > LF ? yF(!1) : setTimeout(EF, YF) : yF(!0) : yF(!1)
        };
        EF()
      }))
    }
    const iF = "newPlayerDealPointerDeferred_";
    let dF = !1,
      FL = null;

    function LL(FF, LF) {
      var yF;
      return (null === (yF = FL) || void 0 === yF ? void 0 : yF.accountId) === LF && FL.shownCount === FF.shownCount
    }

    function yL(FF, LF, yF) {
      return !!LL(LF, yF) && (FL = null, (0, IF.x)(yF), lF(FF), !0)
    }
    async function EL(FF, LF, yF, EF) {
      if (dF) return !1;
      let VF;
      dF = !0;
      try {
        VF = await async function(FF) {
          const {
            newPlayerDeal: LF,
            counted: yF
          } = await (0, wF.postJsonWithMetricsCookiesAndJsonResponse)(`${MF.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: FF
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: LF,
            counted: !0 === yF
          }
        }(LF.shownCount)
      } catch (UF) {
        return console.error("New player deal: counting a showing of its popup failed", UF), !1
      } finally {
        dF = !1
      }
      return (0, IF.K)(yF, VF.newPlayerDeal), VF.counted && null !== VF.newPlayerDeal && (FL = {
        accountId: EF,
        shownCount: VF.newPlayerDeal.shownCount
      }, (0, gF.g)() && yL(FF, VF.newPlayerDeal, EF)), !0
    }
    let VL = null;

    function UL(FF, LF, yF, UF, ZF) {
      var pF;
      const {
        gameState: uF
      } = (0, JF.k)(["gameState"]), CF = (0, gF.b)(uF, (0, VF.l)().pathname), {
        pointing: GF
      } = (0, fF.h)(), eF = (0, EF.useRef)(GF);
      eF.current = GF;
      const bF = (0, EF.useRef)(FF);
      bF.current = FF;
      const vF = (0, EF.useRef)(LF);
      vF.current = LF;
      const MF = (0, EF.useRef)(yF);
      MF.current = yF;
      const [wF, aF] = (0, EF.useState)(null), tF = (0, EF.useRef)(0), XF = (0, EF.useRef)(0), kF = (0, EF.useRef)(!1), PF = (0, EF.useCallback)((FF => {
        "open" === function(FF) {
          const LF = FF ? (0, qF.getVisitSessionId)() : (0, qF.peekVisitSessionId)(),
            yF = null !== LF && LF === VL ? "return" : "open";
          return VL = LF, yF
        }(FF) && (kF.current = !0), tF.current++, aF({
          seq: tF.current,
          kind: kF.current ? "open" : "return"
        })
      }), []);
      (0, EF.useEffect)((() => {
        if (!CF) return void aF(null);
        PF(!0);
        const FF = () => {
          "visible" === document.visibilityState && PF(!0)
        };
        return document.addEventListener("visibilitychange", FF), () => {
          document.removeEventListener("visibilitychange", FF)
        }
      }), [CF, PF]);
      const nF = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.endsAt) && void 0 !== pF ? pF : null;
      (0, EF.useEffect)((() => {
        if (!CF || null === nF) return;
        const FF = HF(nF) - Date.now();
        if (FF <= 0 || FF > QF.c) return;
        const LF = setTimeout((() => {
          PF(!1)
        }), FF);
        return () => {
          clearTimeout(LF)
        }
      }), [CF, nF, PF]);
      const IF = null !== FF && null !== UF && null === ZF;
      (0, EF.useEffect)((() => {
        if (null === wF || !IF || XF.current >= wF.seq) return;
        const FF = () => tF.current === wF.seq && (0, gF.g)(),
          LF = setTimeout((() => {
            const LF = bF.current,
              yF = vF.current;
            if (null === LF || null === yF || !FF()) return;
            XF.current = wF.seq;
            const EF = Date.now(),
              VF = LL(yF, UF);
            if (!(VF || rF(yF, {
                arrival: wF.kind,
                now: EF,
                endsAt: LF.endsAt,
                playedOnDevice: RF.g.getItem(AF.Zb) > 0
              }))) return void(kF.current = !1);
            const ZF = NF(yF, EF, LF.endsAt);
            TF(FF).then((async FF => {
              const LF = bF.current;
              FF && null !== LF && vF.current === yF && (!eF.current || ZF || function(FF, LF) {
                return RF.g.getItem(iF + FF) === LF
              }(UF, yF.shownCount) ? VF ? yL(LF, yF, UF) && (kF.current = !1) : await EL(LF, yF, MF.current, UF) && (kF.current = !1) : function(FF, LF) {
                RF.g.setItem(iF + FF, LF)
              }(UF, yF.shownCount))
            }))
          }), OF);
        return () => {
          clearTimeout(LF)
        }
      }), [wF, IF, UF])
    }

    function ZL() {
      const {
        userContext: FF
      } = (0, PF.e)(), LF = (0, eF.usePurchasesAllowed)(), [yF, VF] = (0, EF.useState)(DF.k);
      (0, EF.useEffect)((() => (VF((0, DF.k)()), (0, DF.l)(VF))), []);
      const ZF = (0, IF.c)(FF);
      ! function(FF, LF, yF) {
        const [VF, ZF] = (0, EF.useState)(0);
        (0, EF.useEffect)((() => {
          if (!LF || null === FF) return;
          if (null !== yF) return void(0, IF.G)(FF, (0, DF.f)());
          if (null !== (0, IF.h)(FF)) return;
          let EF, VF = !1;
          return (0, vF.getBillingClient)().getOfferings(UF).then((LF => {
            let {
              offering: yF
            } = LF;
            (0, IF.G)(FF, null === yF ? [] : yF.packages.filter(bF.e))
          }), (FF => {
            console.error("New player deal: loading its prices failed", FF), VF || (EF = setTimeout((() => {
              ZF((FF => FF + 1))
            }), jF))
          })), () => {
            VF = !0, clearTimeout(EF)
          }
        }), [FF, LF, yF, VF])
      }(ZF, null !== (0, IF.l)(FF) && (LF || null !== yF), yF);
      const pF = (0, IF.Q)();
      return UL(pF, (0, IF.l)(FF), FF, ZF, yF),
        function() {
          const {
            userContext: FF
          } = (0, PF.e)(), {
            gameState: LF
          } = (0, JF.k)(["gameState"]);
          (0, EF.useEffect)((() => {
            if ("landingPage" !== LF || !FF.isLoggedIn()) return;
            const yF = (0, IF.g)(FF),
              EF = (0, kF.G)((FF => yF.includes(FF.item)));
            null !== EF && ((0, CF.reportAnalyticsClick)({
              id: "store.login_resume",
              value: EF.item
            }), (0, kF.p)({
              mode: "self",
              source: "loginResume",
              highlight: EF.item
            }))
          }), [FF, LF])
        }(),
        function(FF, LF, yF) {
          const VF = (0, EF.useRef)(null);
          (0, EF.useEffect)((() => {
            if (null === yF || null === FF || null === LF || VF.current === yF) return;
            VF.current = yF;
            const EF = FF.packs[0].pack;
            switch (yF.show) {
              case "popup":
                (0, IF.x)(LF), lF(FF);
                break;
              case "store":
                (0, kF.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, kF.p)({
                  mode: "self",
                  source: "loginResume",
                  highlight: EF.packageId
                });
                break;
              case "bought":
                (0, kF.p)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, IF.u)(LF), (0, BF.d)(EF.gems);
                break;
              case "gift":
                (0, kF.p)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, nF.h)()
            }
          }), [yF, FF, LF])
        }(pF, ZF, yF), null
    }
  },
  39424: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => GF,
      e: () => bF
    });
    yF(39429);
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(1546),
      uF = yF(1936),
      HF = yF(4633),
      NF = yF(1824),
      rF = yF(4183),
      AF = yF(4978),
      CF = yF(3239),
      JF = yF(1343);

    function GF(FF) {
      let {
        endsAt: LF,
        className: yF,
        children: EF
      } = FF;
      return (0, JF.jsxs)(pF.d, {
        level: 2,
        as: "span",
        className: UF()("NewPlayerDealClock", yF),
        children: [(0, JF.jsx)(NF.b, {
          name: "hourglass"
        }), (0, JF.jsx)(HF.h, {
          toTime: LF
        }), EF]
      })
    }

    function eF(FF) {
      let {
        offered: LF,
        needsLogin: yF,
        busy: EF,
        highlight: VF,
        lit: HF,
        onBuy: NF
      } = FF;
      const {
        t: GF
      } = (0, ZF.H)(), {
        pack: eF
      } = LF, bF = (0, AF.g)(LF.package), vF = GF("newPlayerDeal:split", {
        usual: eF.usualGems.toLocaleString(),
        bonus: (eF.gems - eF.usualGems).toLocaleString()
      });
      return (0, JF.jsxs)(pF.d, {
        level: 2,
        className: UF()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: VF
        }),
        children: [(0, JF.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [HF && (0, JF.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, JF.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, JF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, JF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, JF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, JF.jsx)("img", {
            src: CF.d[LF.tier],
            alt: "",
            draggable: !1
          }), (0, JF.jsx)(pF.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: GF("newPlayerDeal:tag")
          })]
        }), (0, JF.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, JF.jsx)(rF.j, {
            className: "NewPlayerDealPackAmount",
            amount: eF.gems
          }), HF && (0, JF.jsx)(pF.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: vF
          }), !HF && (0, JF.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: vF
          })]
        }), (0, JF.jsx)(uF.i, {
          className: "NewPlayerDealBuy",
          loading: EF,
          onClick: NF,
          ariaLabel: GF("newPlayerDeal:buyLabel", {
            amount: eF.gems.toLocaleString(),
            price: bF
          }),
          children: GF(yF ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: bF
          })
        })]
      })
    }

    function bF(FF) {
      let {
        view: LF,
        needsLogin: yF,
        busy: VF,
        highlight: uF,
        lit: HF = !1,
        limitBelow: NF = !0,
        onBuy: rF
      } = FF;
      const {
        t: AF
      } = (0, ZF.H)();
      return (0, JF.jsxs)("div", {
        className: UF()("NewPlayerDealPacks", LF.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [LF.packs.map(((FF, LF) => (0, JF.jsxs)(EF.Fragment, {
          children: [LF > 0 && (0, JF.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, JF.jsx)("i", {})
          }), (0, JF.jsx)(eF, {
            offered: FF,
            needsLogin: yF,
            busy: VF,
            highlight: uF === FF.pack.packageId,
            lit: HF,
            onBuy: () => {
              rF(FF)
            }
          })]
        }, FF.pack.packageId))), NF && (0, JF.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, JF.jsx)(pF.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: AF("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39435: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => tF,
      g: () => kF,
      k: () => fF
    });
    yF(39429);
    var EF = yF(4699),
      VF = yF(1965),
      UF = yF(4693),
      ZF = yF(4744),
      pF = yF(4813),
      uF = yF(4799),
      HF = yF(4720),
      NF = yF(1469),
      rF = yF(1789),
      AF = yF(1374),
      CF = yF(1936),
      JF = yF(1824),
      GF = yF(4183),
      eF = yF(4648),
      bF = yF(4753),
      vF = yF(4616),
      QF = yF(4619),
      MF = yF(4622),
      wF = yF(1343);
    const aF = new pF.b(HF.getBillingClient, HF.addPurchaseRecordListener);

    function RF(FF, LF) {
      return (null === FF || !(0, vF.q)(FF)) && ((0, VF.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${LF.pack.packageId}`
      }), null !== FF && (0, vF.u)(FF), (0, bF.o)() || tF(LF.pack.gems), !0)
    }
    const qF = "newPlayerDeal";

    function gF(FF, LF) {
      const yF = FF.packs[LF];
      return void 0 === yF ? null : {
        pkg: yF.package,
        hostInput: (0, uF.b)(qF, null)
      }
    }

    function fF(FF, LF) {
      const yF = null === (0, QF.k)() && !LF;
      (0, uF.h)(yF ? gF(FF, 0) : null), (0, uF.h)(yF ? gF(FF, 1) : null)
    }

    function tF(FF) {
      rF.NotificationProvider.showCustomPopup({
        body: LF => (0, wF.jsx)(XF, {
          gems: FF,
          close: LF
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function XF(FF) {
      let {
        gems: LF,
        close: yF
      } = FF;
      const {
        t: EF
      } = (0, NF.H)();
      return (0, wF.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, wF.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, wF.jsx)(JF.b, {
            name: "circle-check"
          }), (0, wF.jsx)(GF.j, {
            amount: LF
          }), (0, wF.jsx)("span", {
            children: EF("newPlayerDeal:added")
          })]
        }), (0, wF.jsx)(CF.i, {
          className: "NewPlayerDealAddedOk",
          onClick: yF,
          children: EF("general:ok")
        })]
      })
    }

    function kF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: yF
      } = (0, AF.e)(), VF = (FF, yF) => {
        LF(), (0, UF.b)(FF, yF, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: pF,
        notice: uF,
        buy: NF
      } = (0, ZF.b)(VF), rF = (0, HF.usePageBillingEligible)(yF), CF = (0, QF.k)(), JF = null === CF ? !rF : CF.guest && !yF.isLoggedIn();
      return {
        purchaseUnderWay: pF,
        notice: uF,
        needsLogin: JF,
        buyPack: function(LF, UF) {
          (0, vF.C)("new_player_deal.buy", (0, MF.d)(LF.arm, FF, UF.pack.packageId)), null === CF ? NF(function(FF) {
            return {
              sku: FF.pack.packageId,
              tier: FF.tier,
              amount: FF.pack.gems,
              bonusPercent: 0,
              package: FF.package
            }
          }(UF), null, qF, {
            followPending: !1
          }).then((FF => {
            ! function(FF, LF, yF) {
              const VF = (0, vF.c)(LF);
              switch (FF.kind) {
                case "completed":
                  RF(VF, yF);
                  break;
                case "pending":
                case "blocked":
                  aF.followForPage(FF.intentId, (() => {
                    eF.premiumCurrencyWalletStore.refresh(), RF(VF, yF)
                  }));
                  break;
                case "unknownPackage":
                  (0, vF.K)(LF, null);
                  break;
                case "failed":
                  FF.errorKey === EF.i.newPlayerDealUnavailable && (0, vF.K)(LF, null)
              }
            }(FF, yF, UF)
          })) : JF ? VF(UF.pack.packageId, null) : RF((0, vF.c)(yF), UF) && (0, bF.o)() && (0, bF.x)({
            amount: UF.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: UF.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39429: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);