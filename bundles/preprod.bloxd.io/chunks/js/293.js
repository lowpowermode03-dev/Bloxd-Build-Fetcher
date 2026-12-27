export const id = 293;
export const ids = [293];
export const modules = {
  42644: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => pf
    });
    var aZ = QZ(74),
      sZ = QZ(1979);
    const GZ = "newPlayerDeal",
      pZ = 36e5,
      yZ = [4, 12, 20, 20, 30];
    const rZ = 12 * pZ;

    function NZ(ZZ) {
      return ZZ - rZ
    }

    function gZ(ZZ, fZ, QZ) {
      const aZ = NZ(QZ);
      return fZ >= aZ && fZ < QZ && (null === ZZ.lastShownAt || ZZ.lastShownAt < aZ)
    }

    function IZ(ZZ, fZ) {
      const {
        arrival: QZ,
        now: aZ,
        endsAt: sZ,
        playedOnDevice: GZ
      } = fZ;
      return !(aZ >= sZ || !GZ) && (!(!gZ(ZZ, aZ, sZ) && 0 !== ZZ.shownCount && null !== ZZ.lastShownAt) || "open" === QZ && aZ - ZZ.lastShownAt >= (rZ = ZZ.shownCount, yZ[Math.min(Math.max(rZ, 1), yZ.length) - 1] * pZ));
      var rZ
    }
    var CZ = QZ(481),
      KZ = QZ(1937),
      vZ = QZ(20),
      uZ = QZ(2126),
      qZ = QZ(2737),
      zZ = QZ(5137),
      hZ = QZ(5141),
      oZ = QZ(2662),
      nZ = QZ(1514),
      JZ = QZ(1428);
    var cZ = QZ(1782),
      bZ = QZ(34),
      AZ = QZ(1230),
      WZ = QZ(3233),
      SZ = QZ(4889),
      LZ = QZ(1791),
      eZ = QZ(4893),
      MZ = QZ(3283),
      XZ = QZ(1422),
      dZ = QZ(7192),
      EZ = QZ(4960),
      tZ = QZ(4966),
      iZ = QZ(1509),
      HZ = QZ(1909),
      PZ = QZ(1599),
      UZ = QZ(5447),
      kZ = QZ(39954),
      VZ = QZ(4969),
      DZ = QZ(39960),
      YZ = QZ(1395);

    function OZ(ZZ) {
      let {
        shownView: fZ,
        close: QZ,
        shownAt: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, iZ.J)(), pZ = (0, EZ.O)(), {
        purchaseUnderWay: yZ,
        notice: rZ,
        needsLogin: NZ,
        buyPack: gZ
      } = (0, DZ.e)("popup", (() => {
        QZ(!1)
      })), IZ = null === pZ;
      (0, aZ.useEffect)((() => {
        IZ && QZ(!1)
      }), [IZ, QZ]);
      const CZ = null !== pZ && void 0 !== pZ ? pZ : fZ;
      (0, DZ.f)(CZ, NZ), (0, aZ.useLayoutEffect)((() => {
        sZ.current = performance.now()
      }), [sZ]);
      const KZ = ZZ => {
        (0, VZ.i)(sZ.current, performance.now()) || ZZ()
      };
      return (0, YZ.jsxs)("div", {
        className: "NewPlayerDealPopup",
        children: [(0, YZ.jsx)(PZ.d, {
          children: GZ("newPlayerDeal:title")
        }), (0, YZ.jsx)("div", {
          className: "NewPlayerDealPopupSub",
          children: GZ("newPlayerDeal:samePrice")
        }), (0, YZ.jsx)(kZ.c, {
          className: "NewPlayerDealClockBig",
          endsAt: CZ.endsAt,
          children: (0, YZ.jsx)("span", {
            className: "NewPlayerDealClockLimit",
            children: GZ("newPlayerDeal:limit")
          })
        }), (0, YZ.jsx)(kZ.f, {
          view: CZ,
          needsLogin: NZ,
          busy: yZ,
          highlight: null,
          lit: !0,
          limitBelow: !1,
          onBuy: ZZ => {
            KZ((() => {
              gZ(CZ, ZZ)
            }))
          }
        }), (0, YZ.jsx)(UZ.b, {
          notice: rZ,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        }), (0, YZ.jsx)(HZ.g, {
          className: "NewPlayerDealNoThanks",
          padDestructive: !0,
          onClick: () => {
            KZ((() => {
              QZ(!0)
            }))
          },
          children: GZ("newPlayerDeal:noThanks")
        })]
      })
    }

    function FZ(ZZ) {
      let {
        arm: fZ,
        children: QZ
      } = ZZ;
      return (0, aZ.useEffect)((() => {
        (0, EZ.I)(!0)
      }), []), (0, EZ.R)(fZ, "popup"), QZ
    }

    function TZ(ZZ) {
      let fZ = null;
      const QZ = {
        current: 1 / 0
      };
      let aZ = () => {};
      cZ.NotificationProvider.showCustomPopup({
        body: sZ => (aZ = sZ, (0, YZ.jsx)(FZ, {
          arm: ZZ.arm,
          children: (0, YZ.jsx)(OZ, {
            shownView: ZZ,
            close: ZZ => {
              fZ ??= ZZ, sZ()
            },
            shownAt: QZ
          })
        })),
        middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
        middleScreenPopupClassName: "NewPlayerDealPopupPanel",
        dismiss: () => {
          (0, VZ.i)(QZ.current, performance.now()) || aZ()
        },
        unlockPointerKey: "NewPlayerDealPopup"
      }).getResult().then((QZ => {
        (0, EZ.I)(!1), !1 !== fZ && "notificationTornDown" !== QZ && (0, EZ.E)("new_player_deal.close", (0, VZ.d)(ZZ.arm, "popup"))
      }))
    }
    const RZ = 2500,
      mZ = 6e4;
    const lZ = 500,
      xZ = 6e4;

    function wZ(ZZ) {
      const fZ = Date.now() + xZ;
      return new Promise((QZ => {
        const aZ = () => {
          ZZ() ? (0, eZ.f)() || cZ.NotificationProvider.hasPopup() || (0, LZ.j)() || (0, EZ.v)() || (0, uZ.s)() ? Date.now() > fZ ? QZ(!1) : setTimeout(aZ, lZ) : QZ(!0) : QZ(!1)
        };
        aZ()
      }))
    }
    const jZ = "newPlayerDealPointerDeferred_";
    let BZ = !1,
      Zf = null;

    function ff(ZZ, fZ) {
      var QZ;
      return (null === (QZ = Zf) || void 0 === QZ ? void 0 : QZ.accountId) === fZ && Zf.shownCount === ZZ.shownCount
    }

    function Qf(ZZ, fZ, QZ) {
      return !!ff(fZ, QZ) && (Zf = null, (0, EZ.A)(QZ), TZ(ZZ), !0)
    }
    async function af(ZZ, fZ, QZ, aZ) {
      if (BZ) return !1;
      let sZ;
      BZ = !0;
      try {
        sZ = await async function(ZZ) {
          const {
            newPlayerDeal: fZ,
            counted: QZ
          } = await (0, JZ.postJsonWithMetricsCookiesAndJsonResponse)(`${nZ.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
            shownCount: ZZ
          }, {
            retries: 1
          });
          return {
            newPlayerDeal: fZ,
            counted: !0 === QZ
          }
        }(fZ.shownCount)
      } catch (GZ) {
        return console.error("New player deal: counting a showing of its popup failed", GZ), !1
      } finally {
        BZ = !1
      }
      return (0, EZ.J)(QZ, sZ.newPlayerDeal), sZ.counted && null !== sZ.newPlayerDeal && (Zf = {
        accountId: aZ,
        shownCount: sZ.newPlayerDeal.shownCount
      }, (0, WZ.g)() && Qf(ZZ, sZ.newPlayerDeal, aZ)), !0
    }
    let sf = null;

    function Gf(ZZ, fZ, QZ, GZ, pZ) {
      var yZ;
      const {
        gameState: rZ
      } = (0, vZ.p)(["gameState"]), KZ = (0, WZ.c)(rZ, (0, sZ.y)().pathname), {
        pointing: uZ
      } = (0, SZ.g)(), qZ = (0, aZ.useRef)(uZ);
      qZ.current = uZ;
      const zZ = (0, aZ.useRef)(ZZ);
      zZ.current = ZZ;
      const hZ = (0, aZ.useRef)(fZ);
      hZ.current = fZ;
      const nZ = (0, aZ.useRef)(QZ);
      nZ.current = QZ;
      const [JZ, cZ] = (0, aZ.useState)(null), LZ = (0, aZ.useRef)(0), eZ = (0, aZ.useRef)(0), MZ = (0, aZ.useRef)(!1), XZ = (0, aZ.useCallback)((ZZ => {
        "open" === function(ZZ) {
          const fZ = ZZ ? (0, AZ.getVisitSessionId)() : (0, AZ.peekVisitSessionId)(),
            QZ = null !== fZ && fZ === sf ? "return" : "open";
          return sf = fZ, QZ
        }(ZZ) && (MZ.current = !0), LZ.current++, cZ({
          seq: LZ.current,
          kind: MZ.current ? "open" : "return"
        })
      }), []);
      (0, aZ.useEffect)((() => {
        if (!KZ) return void cZ(null);
        XZ(!0);
        const ZZ = () => {
          "visible" === document.visibilityState && XZ(!0)
        };
        return document.addEventListener("visibilitychange", ZZ), () => {
          document.removeEventListener("visibilitychange", ZZ)
        }
      }), [KZ, XZ]);
      const dZ = null !== (yZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.endsAt) && void 0 !== yZ ? yZ : null;
      (0, aZ.useEffect)((() => {
        if (!KZ || null === dZ) return;
        const ZZ = NZ(dZ) - Date.now();
        if (ZZ <= 0 || ZZ > oZ.c) return;
        const fZ = setTimeout((() => {
          XZ(!1)
        }), ZZ);
        return () => {
          clearTimeout(fZ)
        }
      }), [KZ, dZ, XZ]);
      const EZ = null !== ZZ && null !== GZ && null === pZ;
      (0, aZ.useEffect)((() => {
        if (null === JZ || !EZ || eZ.current >= JZ.seq) return;
        const ZZ = () => LZ.current === JZ.seq && (0, WZ.g)(),
          fZ = setTimeout((() => {
            const fZ = zZ.current,
              QZ = hZ.current;
            if (null === fZ || null === QZ || !ZZ()) return;
            eZ.current = JZ.seq;
            const aZ = Date.now(),
              sZ = ff(QZ, GZ);
            if (!(sZ || IZ(QZ, {
                arrival: JZ.kind,
                now: aZ,
                endsAt: fZ.endsAt,
                playedOnDevice: bZ.j.getItem(CZ.fc) > 0
              }))) return void(MZ.current = !1);
            const pZ = gZ(QZ, aZ, fZ.endsAt);
            wZ(ZZ).then((async ZZ => {
              const fZ = zZ.current;
              ZZ && null !== fZ && hZ.current === QZ && (!qZ.current || pZ || function(ZZ, fZ) {
                return bZ.j.getItem(jZ + ZZ) === fZ
              }(GZ, QZ.shownCount) ? sZ ? Qf(fZ, QZ, GZ) && (MZ.current = !1) : await af(fZ, QZ, nZ.current, GZ) && (MZ.current = !1) : function(ZZ, fZ) {
                bZ.j.setItem(jZ + ZZ, fZ)
              }(GZ, QZ.shownCount))
            }))
          }), RZ);
        return () => {
          clearTimeout(fZ)
        }
      }), [JZ, EZ, GZ])
    }

    function pf() {
      const {
        userContext: ZZ
      } = (0, XZ.d)(), fZ = (0, qZ.usePurchasesAllowed)(), [QZ, sZ] = (0, aZ.useState)(tZ.g);
      (0, aZ.useEffect)((() => (sZ((0, tZ.g)()), (0, tZ.j)(sZ))), []);
      const pZ = (0, EZ.d)(ZZ);
      ! function(ZZ, fZ, QZ) {
        const [sZ, pZ] = (0, aZ.useState)(0);
        (0, aZ.useEffect)((() => {
          if (!fZ || null === ZZ) return;
          if (null !== QZ) return void(0, EZ.G)(ZZ, (0, tZ.e)());
          if (null !== (0, EZ.i)(ZZ)) return;
          let aZ, sZ = !1;
          return (0, hZ.getBillingClient)().getOfferings(GZ).then((fZ => {
            let {
              offering: QZ
            } = fZ;
            (0, EZ.G)(ZZ, null === QZ ? [] : QZ.packages.filter(zZ.e))
          }), (ZZ => {
            console.error("New player deal: loading its prices failed", ZZ), sZ || (aZ = setTimeout((() => {
              pZ((ZZ => ZZ + 1))
            }), mZ))
          })), () => {
            sZ = !0, clearTimeout(aZ)
          }
        }), [ZZ, fZ, QZ, sZ])
      }(pZ, null !== (0, EZ.m)(ZZ) && (fZ || null !== QZ), QZ);
      const yZ = (0, EZ.O)();
      return Gf(yZ, (0, EZ.m)(ZZ), ZZ, pZ, QZ),
        function() {
          const {
            userContext: ZZ
          } = (0, XZ.d)(), {
            gameState: fZ
          } = (0, vZ.p)(["gameState"]);
          (0, aZ.useEffect)((() => {
            if ("landingPage" !== fZ || !ZZ.isLoggedIn()) return;
            const QZ = (0, EZ.g)(ZZ),
              aZ = (0, MZ.I)((ZZ => QZ.includes(ZZ.item)));
            null !== aZ && ((0, KZ.reportAnalyticsClick)({
              id: "store.login_resume",
              value: aZ.item
            }), (0, MZ.t)({
              mode: "self",
              source: "loginResume",
              highlight: aZ.item
            }))
          }), [ZZ, fZ])
        }(),
        function(ZZ, fZ, QZ) {
          const sZ = (0, aZ.useRef)(null);
          (0, aZ.useEffect)((() => {
            if (null === QZ || null === ZZ || null === fZ || sZ.current === QZ) return;
            sZ.current = QZ;
            const aZ = ZZ.packs[0].pack;
            switch (QZ.show) {
              case "popup":
                (0, EZ.A)(fZ), TZ(ZZ);
                break;
              case "store":
                (0, MZ.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                });
                break;
              case "resume":
                (0, MZ.t)({
                  mode: "self",
                  source: "loginResume",
                  highlight: aZ.packageId
                });
                break;
              case "bought":
                (0, MZ.t)({
                  mode: "self",
                  source: "newPlayerDeal"
                }), (0, EZ.z)(fZ), (0, DZ.d)(aZ.gems);
                break;
              case "gift":
                (0, MZ.t)({
                  mode: "gift",
                  source: "newPlayerDeal",
                  giftRecipientName: "Friend"
                });
                break;
              case "notNew":
                (0, dZ.g)()
            }
          }), [QZ, ZZ, fZ])
        }(yZ, pZ, QZ), null
    }
  },
  39954: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ,
      f: () => zZ
    });
    QZ(39957);
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(1581),
      rZ = QZ(1909),
      NZ = QZ(4977),
      gZ = QZ(1829),
      IZ = QZ(4513),
      CZ = QZ(5414),
      KZ = QZ(3289),
      vZ = QZ(1395);

    function uZ(ZZ) {
      let {
        endsAt: fZ,
        className: QZ,
        children: aZ
      } = ZZ;
      return (0, vZ.jsxs)(yZ.d, {
        level: 2,
        as: "span",
        className: GZ()("NewPlayerDealClock", QZ),
        children: [(0, vZ.jsx)(gZ.d, {
          name: "hourglass"
        }), (0, vZ.jsx)(NZ.e, {
          toTime: fZ
        }), aZ]
      })
    }

    function qZ(ZZ) {
      let {
        offered: fZ,
        needsLogin: QZ,
        busy: aZ,
        highlight: sZ,
        lit: NZ,
        onBuy: gZ
      } = ZZ;
      const {
        t: uZ
      } = (0, pZ.J)(), {
        pack: qZ
      } = fZ, zZ = (0, CZ.e)(fZ.package), hZ = uZ("newPlayerDeal:split", {
        usual: qZ.usualGems.toLocaleString(),
        bonus: (qZ.gems - qZ.usualGems).toLocaleString()
      });
      return (0, vZ.jsxs)(yZ.d, {
        level: 2,
        className: GZ()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: sZ
        }),
        children: [(0, vZ.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [NZ && (0, vZ.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, vZ.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, vZ.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vZ.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vZ.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, vZ.jsx)("img", {
            src: KZ.e[fZ.tier],
            alt: "",
            draggable: !1
          }), (0, vZ.jsx)(yZ.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: uZ("newPlayerDeal:tag")
          })]
        }), (0, vZ.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, vZ.jsx)(IZ.f, {
            className: "NewPlayerDealPackAmount",
            amount: qZ.gems
          }), NZ && (0, vZ.jsx)(yZ.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: hZ
          }), !NZ && (0, vZ.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: hZ
          })]
        }), (0, vZ.jsx)(rZ.k, {
          className: "NewPlayerDealBuy",
          loading: aZ,
          onClick: gZ,
          ariaLabel: uZ("newPlayerDeal:buyLabel", {
            amount: qZ.gems.toLocaleString(),
            price: zZ
          }),
          children: uZ(QZ ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: zZ
          })
        })]
      })
    }

    function zZ(ZZ) {
      let {
        view: fZ,
        needsLogin: QZ,
        busy: sZ,
        highlight: rZ,
        lit: NZ = !1,
        limitBelow: gZ = !0,
        onBuy: IZ
      } = ZZ;
      const {
        t: CZ
      } = (0, pZ.J)();
      return (0, vZ.jsxs)("div", {
        className: GZ()("NewPlayerDealPacks", fZ.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [fZ.packs.map(((ZZ, fZ) => (0, vZ.jsxs)(aZ.Fragment, {
          children: [fZ > 0 && (0, vZ.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, vZ.jsx)("i", {})
          }), (0, vZ.jsx)(qZ, {
            offered: ZZ,
            needsLogin: QZ,
            busy: sZ,
            highlight: rZ === ZZ.pack.packageId,
            lit: NZ,
            onBuy: () => {
              IZ(ZZ)
            }
          })]
        }, ZZ.pack.packageId))), gZ && (0, vZ.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, vZ.jsx)(yZ.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: CZ("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39960: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => LZ,
      e: () => MZ,
      f: () => SZ
    });
    QZ(39957);
    var aZ = QZ(5120),
      sZ = QZ(1937),
      GZ = QZ(5105),
      pZ = QZ(5176),
      yZ = QZ(5261),
      rZ = QZ(5240),
      NZ = QZ(5141),
      gZ = QZ(1509),
      IZ = QZ(1782),
      CZ = QZ(1422),
      KZ = QZ(1909),
      vZ = QZ(1829),
      uZ = QZ(4513),
      qZ = QZ(4988),
      zZ = QZ(5191),
      hZ = QZ(4960),
      oZ = QZ(4966),
      nZ = QZ(4969),
      JZ = QZ(1395);
    const cZ = new yZ.c(NZ.getBillingClient, NZ.addPurchaseRecordListener);

    function bZ(ZZ, fZ) {
      return (null === ZZ || !(0, hZ.t)(ZZ)) && ((0, sZ.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${fZ.pack.packageId}`
      }), null !== ZZ && (0, hZ.z)(ZZ), (0, zZ.n)() || LZ(fZ.pack.gems), !0)
    }
    const AZ = "newPlayerDeal";

    function WZ(ZZ, fZ) {
      const QZ = ZZ.packs[fZ];
      return void 0 === QZ ? null : {
        pkg: QZ.package,
        hostInput: (0, rZ.b)(AZ, null)
      }
    }

    function SZ(ZZ, fZ) {
      const QZ = null === (0, oZ.g)() && !fZ;
      (0, rZ.i)(QZ ? WZ(ZZ, 0) : null), (0, rZ.i)(QZ ? WZ(ZZ, 1) : null)
    }

    function LZ(ZZ) {
      IZ.NotificationProvider.showCustomPopup({
        body: fZ => (0, JZ.jsx)(eZ, {
          gems: ZZ,
          close: fZ
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function eZ(ZZ) {
      let {
        gems: fZ,
        close: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, gZ.J)();
      return (0, JZ.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, JZ.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, JZ.jsx)(vZ.d, {
            name: "circle-check"
          }), (0, JZ.jsx)(uZ.f, {
            amount: fZ
          }), (0, JZ.jsx)("span", {
            children: aZ("newPlayerDeal:added")
          })]
        }), (0, JZ.jsx)(KZ.k, {
          className: "NewPlayerDealAddedOk",
          onClick: QZ,
          children: aZ("general:ok")
        })]
      })
    }

    function MZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: QZ
      } = (0, CZ.d)(), sZ = (ZZ, QZ) => {
        fZ(), (0, GZ.d)(ZZ, QZ, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: yZ,
        notice: rZ,
        buy: gZ
      } = (0, pZ.e)(sZ), IZ = (0, NZ.usePageBillingEligible)(QZ), KZ = (0, oZ.g)(), vZ = null === KZ ? !IZ : KZ.guest && !QZ.isLoggedIn();
      return {
        purchaseUnderWay: yZ,
        notice: rZ,
        needsLogin: vZ,
        buyPack: function(fZ, GZ) {
          (0, hZ.E)("new_player_deal.buy", (0, nZ.d)(fZ.arm, ZZ, GZ.pack.packageId)), null === KZ ? gZ(function(ZZ) {
            return {
              sku: ZZ.pack.packageId,
              tier: ZZ.tier,
              amount: ZZ.pack.gems,
              bonusPercent: 0,
              package: ZZ.package
            }
          }(GZ), null, AZ, {
            followPending: !1
          }).then((ZZ => {
            ! function(ZZ, fZ, QZ) {
              const sZ = (0, hZ.d)(fZ);
              switch (ZZ.kind) {
                case "completed":
                  bZ(sZ, QZ);
                  break;
                case "pending":
                case "blocked":
                  cZ.followForPage(ZZ.intentId, (() => {
                    qZ.premiumCurrencyWalletStore.refresh(), bZ(sZ, QZ)
                  }));
                  break;
                case "unknownPackage":
                  (0, hZ.J)(fZ, null);
                  break;
                case "failed":
                  ZZ.errorKey === aZ.d.newPlayerDealUnavailable && (0, hZ.J)(fZ, null)
              }
            }(ZZ, QZ, GZ)
          })) : vZ ? sZ(GZ.pack.packageId, null) : bZ((0, hZ.d)(QZ), GZ) && (0, zZ.n)() && (0, zZ.v)({
            amount: GZ.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: GZ.tier,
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
for (const ZZ in modules) Object.freeze(modules[ZZ]);