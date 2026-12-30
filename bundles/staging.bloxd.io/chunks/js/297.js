export const id = 297;
export const ids = [297];
export const modules = {
  42891: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => vE
    });
    var cD = aD(70),
      mD = aD(2092);
    const kD = "newPlayerDeal",
      TD = 36e5,
      vD = [4, 12, 20, 20, 30];
    const nD = 12 * TD;

    function sD(DD) {
      return DD - nD
    }

    function ID(DD, ED, aD) {
      const cD = sD(aD);
      return ED >= cD && ED < aD && (null === DD.lastShownAt || DD.lastShownAt < cD)
    }

    function uD(DD, ED) {
      const {
        arrival: aD,
        now: cD,
        endsAt: mD,
        playedOnDevice: kD
      } = ED;
      return !(cD >= mD || !kD) && (!(!ID(DD, cD, mD) && 0 !== DD.shownCount && null !== DD.lastShownAt) || "open" === aD && cD - DD.lastShownAt >= (nD = DD.shownCount, vD[Math.min(Math.max(nD, 1), vD.length) - 1] * TD));
      var nD
    }
    var yD = aD(442),
      SD = aD(2040),
      CD = aD(25),
      FD = aD(2238),
      jD = aD(2852),
      VD = aD(5539),
      eD = aD(5550),
      bD = aD(2788),
      WD = aD(1530),
      wD = aD(1456);
    var MD = aD(1870),
      AD = aD(44),
      PD = aD(1254),
      ND = aD(3335),
      GD = aD(5263),
      tD = aD(1877),
      KD = aD(5265),
      HD = aD(4070),
      QD = aD(1454),
      rD = aD(7480),
      qD = aD(5397),
      BD = aD(5404),
      JD = aD(1522),
      RD = aD(7348),
      XD = aD(2012),
      oD = aD(1642),
      LD = aD(5847),
      xD = aD(40216),
      iD = aD(5409),
      zD = aD(40225),
      fD = aD(1435);

    function lD(DD) {
      let {
        shownView: ED,
        close: aD,
        shownAt: mD
      } = DD;
      const {
        t: kD
      } = (0, JD.H)(), TD = (0, qD.H)(), {
        purchaseUnderWay: vD,
        notice: nD,
        needsLogin: sD,
        buyPack: ID
      } = (0, zD.e)("popup", (() => {
        aD(!1)
      })), uD = null === TD;
      (0, cD.useEffect)((() => {
        uD && aD(!1)
      }), [uD, aD]);
      const yD = null !== TD && void 0 !== TD ? TD : ED;
      return (0, zD.h)(yD, sD), (0, cD.useLayoutEffect)((() => {
        mD.current = performance.now()
      }), [mD]), (0, fD.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, fD.jsx)(oD.e, {
          children: kD("newPlayerDeal:title")
        }), (0, fD.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: kD("newPlayerDeal:samePrice")
        }), (0, fD.jsx)(xD.d, {
          className: "NewPlayerDealClockBig",
          endsAt: yD.endsAt,
          children: (0, fD.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: kD("newPlayerDeal:limit")
          })
        }), (0, fD.jsx)(xD.e, {
          view: yD,
          needsLogin: sD,
          busy: vD,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: DD => {
            (0, RD.c)(mD, (() => {
              ID(yD, DD)
            }))
          }
        }), (0, fD.jsx)(LD.e, {
          notice: nD,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, fD.jsx)(XD.i, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            (0, RD.c)(mD, (() => {
              aD(!0)
            }))
          },
          children: kD("newPlayerDeal:noThanks")
        })]
      })
    }

    function hD(DD) {
      let {
        arm: ED,
        children: aD
      } = DD;
      return (0, cD.useEffect)((() => {
        (0, qD.z)(!0)
      }), []), (0, qD.J)(ED, "popup"), aD
    }

    function YD(DD) {
      let ED = null;
      const aD = {
        current: 1 / 0
      };
      let cD = () => {};
      MD.NotificationProvider.showCustomPopup({
        body: mD => (cD = mD, (0, fD.jsx)(hD, {
          arm: DD.arm,
          children: (0, fD.jsx)(lD, {
            shownView: DD,
            close: DD => {
              ED ??= DD, mD()
            },
            shownAt: aD
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, RD.c)(aD, (() => {
            cD()
          }))
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((aD => {
        (0, qD.z)(!1), !1 !== ED && "notificationTornDown" !== aD && (0, qD.t)("new_player_deal.close", (0, iD.b)(DD.arm, "popup"))
      }))
    }
    const UD = 2500,
      pD = 6e4;
    const gD = 500,
      ZD = 6e4;

    function OD(DD) {
      const ED = Date.now() + ZD;
      return new Promise((aD => {
        const cD = () => {
          DD() ? (0, KD.f)() || MD.NotificationProvider.hasPopup() || (0, tD.o)() || (0, qD.p)() || (0, FD.x)() ? Date.now() > ED ? aD(!1) : setTimeout(cD, gD) : aD(!0) : aD(!1)
        };
        cD()
      }))
    }
    const dD = "newPlayerDealPointerDeferred_";
    let DE = !1,
      EE = null;

    function aE(DD, ED) {
      var aD;
      return (null === (aD = EE) || void 0 === aD ? void 0 : aD.accountId) === ED && EE.shownCount === DD.shownCount
    }

    function cE(DD, ED, aD) {
      return !!aE(ED, aD) && (EE = null, (0, qD.r)(aD), YD(DD), !0)
    }
    async function mE(DD, ED, aD, cD) {
      if (DE) return !1;
      let mD;
      DE = !0;
      try {
        mD = await async function(DD) {
          const {
            newPlayerDeal: ED,
            counted: aD
          } = await (0, wD.postJsonWithMetricsCookiesAndJsonResponse)(`${WD.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: DD
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: ED,
            counted: !0 === aD
          }
        }(ED.shownCount)
      } catch (kD) {
        return console.error("New player deal: counting a showing of its popup failed", kD), !1
      } finally {
        DE = !1
      }
      return (0, qD.C)(aD, mD.newPlayerDeal), mD.counted && null !== mD.newPlayerDeal && (EE = {
        accountId: cD,
        shownCount: mD.newPlayerDeal.shownCount
      }, (0, ND.j)() && cE(DD, mD.newPlayerDeal, cD)), !0
    }
    let kE = null;

    function TE(DD, ED, aD, kD, TD) {
      var vD;
      const {
        gameState: nD
      } = (0, CD.n)(["gameState"]), SD = (0, ND.d)(nD, (0, mD.o)().pathname), {
        pointing: FD
      } = (0, GD.i)(), jD = (0, cD.useRef)(FD);
      jD.current = FD;
      const VD = (0, cD.useRef)(DD);
      VD.current = DD;
      const eD = (0, cD.useRef)(ED);
      eD.current = ED;
      const WD = (0, cD.useRef)(aD);
      WD.current = aD;
      const [wD, MD] = (0, cD.useState)(null), tD = (0, cD.useRef)(0), KD = (0, cD.useRef)(0), HD = (0, cD.useRef)(!1), QD = (0, cD.useCallback)((DD => {
        "open" === function(DD) {
          const ED = DD ? (0, PD.j)() : (0, PD.v)(),
            aD = null !== ED && ED === kE ? "return" : "open";
          return kE = ED, aD
        }(DD) && (HD.current = !0), tD.current++, MD({
          seq: tD.current,
          kind: HD.current ? "open" : "return"
        })
      }), []);
      (0, cD.useEffect)((() => {
        if (!SD) return void MD(null);
        QD(!0);
        const DD = () => {
          "visible" === document.visibilityState && QD(!0)
        };
        return document.addEventListener("visibilitychange", DD), () => {
          document.removeEventListener("visibilitychange", DD)
        }
      }), [SD, QD]);
      const rD = null !== (vD = null === DD || void 0 === DD ? void 0 : DD.endsAt) && void 0 !== vD ? vD : null;
      (0, cD.useEffect)((() => {
        if (!SD || null === rD) return;
        const DD = sD(rD) - Date.now();
        if (DD <= 0 || DD > bD.c) return;
        const ED = setTimeout((() => {
          QD(!1)
        }), DD);
        return () => {
          clearTimeout(ED)
        }
      }), [SD, rD, QD]);
      const qD = null !== DD && null !== kD && null === TD;
      (0, cD.useEffect)((() => {
        if (null === wD || !qD || KD.current >= wD.seq) return;
        const DD = () => tD.current === wD.seq && (0, ND.j)(),
          ED = setTimeout((() => {
            const ED = VD.current,
              aD = eD.current;
            if (null === ED || null === aD || !DD()) return;
            KD.current = wD.seq;
            const cD = Date.now(),
              mD = aE(aD, kD);
            if (!(mD || uD(aD, {
                arrival: wD.kind,
                now: cD,
                endsAt: ED.endsAt,
                playedOnDevice: AD.h.getItem(yD.$b) > 0
              }))) return void(HD.current = !1);
            const TD = ID(aD, cD, ED.endsAt);
            OD(DD).then((async DD => {
              const ED = VD.current;
              DD && null !== ED && eD.current === aD && (!jD.current || TD || function(DD, ED) {
                return AD.h.getItem(dD + DD) === ED
              }(kD, aD.shownCount) ? mD ? cE(ED, aD, kD) && (HD.current = !1) : await mE(ED, aD, WD.current, kD) && (HD.current = !1) : function(DD, ED) {
                AD.h.setItem(dD + DD, ED)
              }(kD, aD.shownCount))
            }))
          }), UD);
        return () => {
          clearTimeout(ED)
        }
      }), [wD, qD, kD])
    }

    function vE() {
      const {
        userContext: DD
      } = (0, QD.d)(), ED = (0, jD.usePurchasesAllowed)(), [aD, mD] = (0, cD.useState)(BD.k);
      (0, cD.useEffect)((() => (mD((0, BD.k)()), (0, BD.o)(mD))), []);
      const TD = (0, qD.c)(DD);
      ! function(DD, ED, aD) {
        const [mD, TD] = (0, cD.useState)(0);
        (0, cD.useEffect)((() => {
          if (!ED || null === DD) return;
          if (null !== aD) return void(0, qD.w)(DD, (0, BD.i)());
          if (null !== (0, qD.g)(DD)) return;
          let cD, mD = !1;
          return (0, eD.getBillingClient)().getOfferings(kD).then((ED => {
            let {
              offering: aD
            } = ED;
            (0, qD.w)(DD, null === aD ? [] : aD.packages.filter(VD.h))
          }), (DD => {
            console.error("New player deal: loading its prices failed", DD), mD || (cD = setTimeout((() => {
              TD((DD => DD + 1))
            }), pD))
          })), () => {
            mD = !0, clearTimeout(cD)
          }
        }), [DD, ED, aD, mD])
      }(TD, null !== (0, qD.i)(DD) && (ED || null !== aD), aD);
      const vD = (0, qD.H)();
      return TE(vD, (0, qD.i)(DD), DD, TD, aD),
        function() {
          const {
            userContext: DD
          } = (0, QD.d)(), {
            gameState: ED
          } = (0, CD.n)(["gameState"]);
          (0, cD.useEffect)((() => {
            if ("landingPage" !== ED || !DD.isLoggedIn()) return;
            const aD = (0, qD.e)(DD),
              cD = (0, HD.H)((DD => aD.includes(DD.item)));
            null !== cD && ((0, SD.reportAnalyticsClick)({
              id: "store.login_resume",
              value: cD.item
            }), (0, HD.s)({
              mode: "self",
              source: "loginResume",
              highlight: cD.item
            }))
          }), [DD, ED])
        }(),
        function(DD, ED, aD) {
          const mD = (0, cD.useRef)(null);
          (0, cD.useEffect)((() => {
            if (null === aD || null === DD || null === ED || mD.current === aD) return;
            mD.current = aD;
            const cD = DD.packs[0].pack;
            switch (aD.show) {
              case "popup":
                (0, qD.r)(ED), YD(DD);
                break;
              case "store":
                (0, HD.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, HD.s)({
                  mode: "self",
                  source: "loginResume",
                  highlight: cD.packageId
                });
                break;
              case "bought":
                (0, HD.s)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, qD.q)(ED), (0, zD.c)(cD.gems);
                break;
              case "gift":
                (0, HD.s)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, rD.e)()
            }
          }), [aD, DD, ED])
        }(vD, TD, aD), null
    }
  },
  40216: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD,
      e: () => VD
    });
    aD(40218);
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(1583),
      nD = aD(2012),
      sD = aD(5418),
      ID = aD(1911),
      uD = aD(4904),
      yD = aD(5819),
      SD = aD(4072),
      CD = aD(1435);

    function FD(DD) {
      let {
        endsAt: ED,
        className: aD,
        children: cD
      } = DD;
      return (0, CD.jsxs)(vD.c, {
        level: 2,
        as: "span",
        className: kD()("NewPlayerDealClock", aD),
        children: [(0, CD.jsx)(ID.e, {
          name: "hourglass"
        }), (0, CD.jsx)(sD.d, {
          toTime: ED
        }), cD]
      })
    }

    function jD(DD) {
      let {
        offered: ED,
        needsLogin: aD,
        busy: cD,
        highlight: mD,
        lit: sD,
        onBuy: ID
      } = DD;
      const {
        t: FD
      } = (0, TD.H)(), {
        pack: jD
      } = ED, VD = (0, yD.e)(ED.package), eD = FD("newPlayerDeal:split", {
        usual: jD.usualGems.toLocaleString(),
        bonus: (jD.gems - jD.usualGems).toLocaleString()
      });
      return (0, CD.jsxs)(vD.c, {
        level: 2,
        className: kD()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: mD
        }),
        children: [(0, CD.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [sD && (0, CD.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, CD.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, CD.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, CD.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, CD.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, CD.jsx)("img", {
            src: SD.c[ED.tier],
            alt: "",
            draggable: !1
          }), (0, CD.jsx)(vD.c, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: FD("newPlayerDeal:tag")
          })]
        }), (0, CD.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, CD.jsx)(uD.f, {
            className: "NewPlayerDealPackAmount",
            amount: jD.gems
          }), sD && (0, CD.jsx)(vD.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: eD
          }), !sD && (0, CD.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: eD
          })]
        }), (0, CD.jsx)(nD.m, {
          className: "NewPlayerDealBuy",
          loading: cD,
          onClick: ID,
          ariaLabel: FD("newPlayerDeal:buyLabel", {
            amount: jD.gems.toLocaleString(),
            price: VD
          }),
          children: FD(aD ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: VD
          })
        })]
      })
    }

    function VD(DD) {
      let {
        view: ED,
        needsLogin: aD,
        busy: mD,
        highlight: nD,
        lit: sD = !1,
        limitBelow: ID = !0,
        onBuy: uD
      } = DD;
      const {
        t: yD
      } = (0, TD.H)();
      return (0, CD.jsxs)("div", {
        className: kD()("NewPlayerDealPacks", ED.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ED.packs.map(((DD, ED) => (0, CD.jsxs)(cD.Fragment, {
          children: [ED > 0 && (0, CD.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, CD.jsx)("i", {})
          }), (0, CD.jsx)(jD, {
            offered: DD,
            needsLogin: aD,
            busy: mD,
            highlight: nD === DD.pack.packageId,
            lit: sD,
            onBuy: () => {
              uD(DD)
            }
          })]
        }, DD.pack.packageId))), ID && (0, CD.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, CD.jsx)(vD.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: yD("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40225: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => tD,
      e: () => HD,
      h: () => GD
    });
    aD(40218);
    var cD = aD(5510),
      mD = aD(2040),
      kD = aD(5502),
      TD = aD(5602),
      vD = aD(5686),
      nD = aD(5667),
      sD = aD(5550),
      ID = aD(1522),
      uD = aD(1870),
      yD = aD(1454),
      SD = aD(2012),
      CD = aD(1911),
      FD = aD(4904),
      jD = aD(5435),
      VD = aD(5614),
      eD = aD(5397),
      bD = aD(5404),
      WD = aD(5409),
      wD = aD(1435);
    const MD = new vD.b(sD.getBillingClient, sD.addPurchaseRecordListener);

    function AD(DD, ED) {
      return (null === DD || !(0, eD.m)(DD)) && ((0, mD.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ED.pack.packageId}`
      }), null !== DD && (0, eD.q)(DD), (0, VD.s)() || tD(ED.pack.gems), !0)
    }
    const PD = "newPlayerDeal";

    function ND(DD, ED) {
      const aD = DD.packs[ED];
      return void 0 === aD ? null : {
        pkg: aD.package,
        hostInput: (0, nD.b)(PD, null)
      }
    }

    function GD(DD, ED) {
      const aD = null === (0, bD.k)() && !ED;
      (0, nD.h)(aD ? ND(DD, 0) : null), (0, nD.h)(aD ? ND(DD, 1) : null)
    }

    function tD(DD) {
      uD.NotificationProvider.showCustomPopup({
        body: ED => (0, wD.jsx)(KD, {
          gems: DD,
          close: ED
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function KD(DD) {
      let {
        gems: ED,
        close: aD
      } = DD;
      const {
        t: cD
      } = (0, ID.H)();
      return (0, wD.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, wD.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, wD.jsx)(CD.e, {
            name: "circle-check"
          }), (0, wD.jsx)(FD.f, {
            amount: ED
          }), (0, wD.jsx)("span", {
            children: cD("newPlayerDeal:added")
          })]
        }), (0, wD.jsx)(SD.m, {
          className: "NewPlayerDealAddedOk",
          onClick: aD,
          children: cD("general:ok")
        })]
      })
    }

    function HD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: aD
      } = (0, yD.d)(), mD = (DD, aD) => {
        ED(), (0, kD.b)(DD, aD, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: vD,
        notice: nD,
        buy: ID
      } = (0, TD.e)(mD), uD = (0, sD.usePageBillingEligible)(aD), SD = (0, bD.k)(), CD = null === SD ? !uD : SD.guest && !aD.isLoggedIn();
      return {
        purchaseUnderWay: vD,
        notice: nD,
        needsLogin: CD,
        buyPack: function(ED, kD) {
          (0, eD.t)("new_player_deal.buy", (0, WD.b)(ED.arm, DD, kD.pack.packageId)), null === SD ? ID(function(DD) {
            return {
              sku: DD.pack.packageId,
              tier: DD.tier,
              amount: DD.pack.gems,
              bonusPercent: 0,
              package: DD.package
            }
          }(kD), null, PD, {
            followPending: !1
          }).then((DD => {
            ! function(DD, ED, aD) {
              const mD = (0, eD.c)(ED);
              switch (DD.kind) {
                case "completed":
                  AD(mD, aD);
                  break;
                case "pending":
                case "blocked":
                  MD.followForPage(DD.intentId, (() => {
                    jD.premiumCurrencyWalletStore.refresh(), AD(mD, aD)
                  }));
                  break;
                case "unknownPackage":
                  (0, eD.C)(ED, null);
                  break;
                case "failed":
                  DD.errorKey === cD.h.newPlayerDealUnavailable && (0, eD.C)(ED, null)
              }
            }(DD, aD, kD)
          })) : CD ? mD(kD.pack.packageId, null) : AD((0, eD.c)(aD), kD) && (0, VD.s)() && (0, VD.A)({
            amount: kD.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: kD.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40218: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);