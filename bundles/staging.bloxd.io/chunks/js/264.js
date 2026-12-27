export const id = 264;
export const ids = [264, 265];
export const modules = {
  13991: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      openRankBenefitPopup: () => iZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(437),
      yZ = QZ(2021),
      rZ = QZ(4440),
      NZ = QZ(5120),
      gZ = QZ(1937),
      IZ = QZ(2737),
      CZ = QZ(5320),
      KZ = QZ(1509),
      vZ = QZ(1782),
      uZ = QZ(1791),
      qZ = QZ(4513),
      zZ = QZ(1909),
      hZ = QZ(1422),
      oZ = QZ(5739),
      nZ = QZ(5649),
      JZ = QZ(2731),
      cZ = QZ(2838),
      bZ = QZ(4015),
      AZ = QZ(5305),
      WZ = QZ(13999),
      SZ = QZ(14001),
      LZ = QZ(2671),
      eZ = QZ(6049);
    let MZ = null;
    var XZ = QZ(1395);
    let dZ = null;
    const EZ = 4;

    function tZ(ZZ) {
      var fZ, QZ;
      let {
        popup: aZ,
        placement: gZ,
        closePopup: vZ
      } = ZZ;
      const {
        t: SZ
      } = (0, KZ.J)(), {
        userContext: LZ
      } = (0, hZ.d)(), eZ = (0, JZ.d)(), MZ = LZ.getPlayerRanks().includes(pZ.d.rank), dZ = (0, GZ.useRef)(MZ), [tZ, iZ] = (0, GZ.useState)(IZ.subscriptionsSold), HZ = eZ && (0, IZ.subscriptionsSold)() && tZ, PZ = null !== (fZ = aZ.noteKey) && void 0 !== fZ ? fZ : eZ ? function(ZZ) {
        return "homes" !== ZZ.benefit ? null : "rankBenefit:homeLockedTitle" === ZZ.titleKey ? "rankBenefit:homeLockedHint" : ZZ.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(aZ) : null, UZ = eZ && (0, yZ.f)(pZ.d.id, Date.now()), kZ = (0, nZ.j)(UZ && HZ), VZ = (0, nZ.g)(eZ), DZ = function(ZZ, fZ) {
        return null === fZ ? `rankBenefitPopup:${ZZ}` : `rankBenefitPopup:${ZZ}:${fZ}`
      }(aZ.benefit, gZ), YZ = eZ ? HZ || !UZ ? "cancel" : "content" : "confirm";

      function OZ() {
        const ZZ = rZ.l.id;
        (0, WZ.e)(vZ, {
          productId: ZZ,
          logIn: (ZZ, fZ) => {
            (0, bZ.r)(aZ.benefit, DZ), (0, CZ.i)(ZZ, fZ)
          },
          source: DZ,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: fZ => {
            fZ === NZ.d.rankTierNotSold && (0, AZ.e)(ZZ)
          }
        })
      }
      return (0, GZ.useEffect)((() => {
        MZ && !dZ.current && vZ(), dZ.current = MZ
      }), [MZ, vZ]), (0, XZ.jsxs)(uZ.i, {
        className: "RankBenefitPopup",
        title: aZ.titleKey,
        subtitle: eZ ? aZ.textKey : null !== (QZ = aZ.textKeyNoPurchase) && void 0 !== QZ ? QZ : aZ.textKey,
        textOpts: {
          title: aZ.params,
          subtitle: aZ.params
        },
        confirm: eZ ? void 0 : {
          text: "general:ok",
          onClick: vZ
        },
        padStartsOn: YZ,
        cancel: eZ ? {
          text: "rankBenefit:notNow",
          onClick: vZ
        } : void 0,
        footer: eZ && (0, XZ.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            vZ(), (0, bZ.r)(aZ.benefit, DZ)
          },
          children: SZ("rankBenefit:seeAllBenefits")
        }),
        children: [(0, XZ.jsx)(cZ.e, {
          className: "RankBenefitPopupLogo"
        }), aZ.details && (0, XZ.jsx)("ul", {
          className: sZ()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: aZ.details.length > EZ
          }),
          children: aZ.details.map((ZZ => (0, XZ.jsx)("li", {
            children: ZZ
          }, ZZ)))
        }), PZ && (0, XZ.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: SZ(PZ, aZ.params)
        }), eZ && (0, XZ.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, XZ.jsx)(oZ.b, {
            onOfferedChange: iZ,
            gold: !0,
            source: DZ,
            inPopup: !0,
            lapsed: aZ.lapsed,
            prefetch: !0
          }), kZ && (0, XZ.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, XZ.jsx)(nZ.c, {
              days: rZ.l.product.days,
              price: rZ.l.price,
              onClick: OZ
            })
          }), UZ && !kZ && (0, XZ.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, XZ.jsxs)(zZ.g, {
              className: sZ()({
                GemSalientB: VZ
              }),
              padDefaultFocus: "content" === YZ,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: OZ,
              children: [(0, XZ.jsx)("span", {
                className: "StoreCtaLabel",
                children: SZ("store:buyDays", {
                  days: rZ.l.product.days
                })
              }), (0, XZ.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, XZ.jsx)(qZ.f, {
                  amount: rZ.l.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function iZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const QZ = function(ZZ, fZ, QZ) {
        return null !== fZ || ZZ.onlyWhereSold && !QZ() ? void 0 !== ZZ.limitLine && fZ !== ZZ.benefit ? {
          kind: "line",
          line: ZZ.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ZZ, dZ, JZ.b);
      if ("open" !== QZ.kind) return void("line" === QZ.kind && function(ZZ) {
        var fZ;
        eZ.c.addMessage({
          content: [ZZ]
        });
        const QZ = null !== (fZ = LZ.c.get("middleTextLower")) && void 0 !== fZ ? fZ : "";
        let aZ = QZ;
        null !== MZ && (clearTimeout(MZ.timer), QZ === MZ.line && (aZ = MZ.replaced)), LZ.c.apply({
          middleTextLower: ZZ
        });
        const sZ = setTimeout((() => {
          MZ = null, LZ.c.get("middleTextLower") === ZZ && LZ.c.apply({
            middleTextLower: aZ
          })
        }), SZ.g);
        MZ = {
          line: ZZ,
          replaced: aZ,
          timer: sZ
        }
      }(QZ.line));
      dZ = ZZ.benefit, (0, gZ.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ZZ.benefit
      });
      vZ.NotificationProvider.showCustomPopup({
        body: QZ => (0, XZ.jsx)(tZ, {
          popup: ZZ,
          placement: fZ,
          closePopup: QZ
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        dZ = null
      }))
    }
  },
  13999: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ
    });
    var aZ = QZ(1937),
      sZ = QZ(1608),
      GZ = QZ(1782),
      pZ = QZ(4988),
      yZ = QZ(5125),
      rZ = QZ(5313);
    let NZ = !1;

    function gZ(ZZ, fZ) {
      NZ ? ZZ() : ((0, sZ.u)(fZ.pointerKey), ZZ(), async function(ZZ) {
        let {
          productId: fZ,
          logIn: QZ,
          source: gZ,
          doneValue: IZ,
          pointerKey: CZ,
          failedPointerKey: KZ,
          onRefused: vZ
        } = ZZ;
        NZ = !0;
        try {
          const ZZ = await (0, yZ.f)(fZ, null, QZ, gZ);
          if (!ZZ) return;
          const sZ = await pZ.premiumCurrencyWalletStore.purchase(fZ, null, ZZ, gZ);
          if (null !== sZ) return null === vZ || void 0 === vZ || vZ(sZ), void GZ.NotificationProvider.showAlertPopup({
            title: sZ,
            confirmText: "general:ok",
            unlockPointerKey: KZ
          });
          (0, aZ.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: IZ
          }), (0, rZ.e)(fZ)
        } finally {
          NZ = !1, (0, sZ.r)(CZ)
        }
      }(fZ))
    }
  },
  14001: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      g: () => pZ,
      h: () => aZ
    });
    const aZ = "Plugin|RankBenefits|Popup",
      sZ = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      GZ = 32,
      pZ = 4e3,
      yZ = 200;

    function rZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ) return null;
      const {
        benefit: fZ,
        titleKey: QZ,
        textKey: aZ,
        params: pZ,
        lapsed: rZ,
        textKeyNoPurchase: NZ,
        details: gZ,
        noteKey: IZ,
        onlyWhereSold: CZ,
        limitLine: KZ
      } = ZZ;
      if (vZ = fZ, !sZ.includes(vZ) || "string" !== typeof QZ || "string" !== typeof aZ || "boolean" !== typeof rZ) return null;
      var vZ;
      const uZ = {};
      if ("object" === typeof pZ && null !== pZ)
        for (const [sZ, GZ] of Object.entries(pZ)) "string" !== typeof GZ && "number" !== typeof GZ || (uZ[sZ] = GZ);
      const qZ = Array.isArray(gZ) ? gZ.filter((ZZ => "string" === typeof ZZ)).slice(0, GZ) : [];
      return {
        benefit: fZ,
        titleKey: QZ,
        textKey: aZ,
        params: uZ,
        lapsed: rZ,
        ..."string" === typeof NZ ? {
          textKeyNoPurchase: NZ
        } : {},
        ...qZ.length > 0 ? {
          details: qZ
        } : {},
        ..."string" === typeof IZ ? {
          noteKey: IZ
        } : {},
        ...!0 === CZ ? {
          onlyWhereSold: CZ
        } : {},
        ..."string" === typeof KZ && "" !== KZ ? {
          limitLine: KZ.slice(0, yZ)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);