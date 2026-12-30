export const id = 147;
export const ids = [147];
export const modules = {
  10894: (KK, wK, iK) => {
    function pK(KK, wK) {
      return KK.active.reduce(((KK, wK) => KK + wK.cores), wK)
    }

    function aK(KK, wK, iK) {
      const aK = wK - KK.freeCores;
      if (aK <= 0) return null;
      const AK = pK(KK, wK);
      if (KK.ownedCores < wK) return {
        shortBy: aK,
        kind: "ownTooFew",
        owned: KK.ownedCores,
        delegated: AK - wK,
        upgradeTo: AK
      };
      const XK = AK - KK.ownedCores;
      let VK = 0;
      const rK = [],
        QK = [];
      for (const pK of KK.active) pK.unlocked || pK.lockedUntil <= iK ? (VK += pK.cores, rK.push(pK)) : QK.push(pK);
      if (VK >= XK) return {
        shortBy: aK,
        kind: "freeable",
        upgradeTo: AK
      };
      QK.sort(((KK, wK) => KK.lockedUntil - wK.lockedUntil));
      let WK = iK;
      for (const pK of QK) {
        if (VK >= XK && pK.lockedUntil > WK) break;
        WK = pK.lockedUntil, rK.push(pK), VK += pK.cores
      }
      rK.sort(((KK, wK) => wK.cores - KK.cores));
      const UK = [];
      let vK = 0,
        sK = 0;
      for (const [pK, RK] of rK.entries()) {
        if (vK >= XK) break;
        UK.push(RK), vK += RK.cores, sK = pK
      }
      const jK = UK[UK.length - 1],
        tK = rK.findLast(((KK, wK) => wK > sK && vK - jK.cores + KK.cores >= XK));
      return void 0 !== tK && (UK[UK.length - 1] = tK), {
        shortBy: aK,
        kind: "locked",
        until: WK,
        toEnd: UK,
        upgradeTo: AK
      }
    }

    function AK(KK, wK) {
      return wK && "ownTooFew" === (null === KK || void 0 === KK ? void 0 : KK.kind) && 0 === KK.owned && 0 === KK.delegated
    }

    function XK(KK) {
      return "ownTooFew" === KK.kind && 0 === KK.owned && KK.delegated > 0
    }
    iK.d(wK, {
      c: () => aK,
      e: () => XK,
      g: () => pK,
      h: () => AK
    })
  },
  10855: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => xK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(7949),
      XK = iK(59),
      VK = iK(10859),
      rK = iK(10864),
      QK = iK(10870),
      WK = iK(10879),
      UK = iK(7958),
      vK = iK(1496),
      sK = iK(1884),
      jK = iK(1988),
      tK = iK(10884),
      RK = iK(1974),
      cK = iK(8030),
      PK = iK(1397),
      uK = iK(5646),
      YK = iK(10890),
      qK = iK(10894),
      gK = iK(10900),
      IK = iK(10909),
      LK = iK(10915),
      HK = iK(5733),
      hK = iK(10919),
      NK = iK(1368);

    function bK(KK) {
      let {
        noneSold: wK,
        startOnCores: iK,
        loadingLevels: pK
      } = KK;
      const {
        t: aK
      } = (0, vK.C)(), {
        plans: AK,
        loadFailed: XK,
        retry: VK,
        purchaseUnderWay: rK,
        subscribeHeld: WK,
        notice: UK,
        subscribePlan: sK
      } = (0, QK.e)(HK.b);
      return XK ? (0, NK.jsx)(hK.e, {
        retry: VK
      }) : 0 === (null === AK || void 0 === AK ? void 0 : AK.length) ? wK : null === AK && 0 === pK.length ? null === wK ? null : (0, NK.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, NK.jsx)(jK.e, {})
      }) : (0, NK.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, NK.jsx)("div", {
          className: "MemberCoresNote",
          children: aK("memberCores:getNote")
        }), (0, NK.jsx)(hK.d, {
          plans: AK,
          loadingLevels: pK,
          actionLabel: KK => aK("payments:subscribe", {
            price: KK
          }),
          busy: rK,
          paymentPending: WK,
          notice: UK,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: iK,
          onChoose: KK => {
            sK(KK, "memberCores")
          }
        })]
      })
    }
    var CK = iK(2867),
      DK = iK(10866),
      JK = iK(5854),
      MK = iK(1854),
      OK = iK(3135),
      dK = iK(10913),
      fK = iK(10921);

    function eK(KK) {
      let {
        management: wK,
        renewalMoves: iK,
        ownedCores: pK,
        delegations: aK
      } = KK;
      const {
        t: AK,
        selectedLanguage: VK
      } = (0, vK.C)(), [WK, UK] = (0, XK.useState)(!1), {
        plans: sK,
        loadFailed: jK,
        retry: tK
      } = (0, QK.e)(HK.b), {
        subscription: RK,
        levels: cK,
        movingTo: PK
      } = iK, {
        busy: uK,
        change: YK
      } = wK, qK = KK => (0, dK.c)(VK.code, KK, RK.info.currentPeriodEnd), gK = null === sK ? null : (0, rK.f)(sK, cK), IK = cK.every((KK => KK < pK)), LK = RK.actions.planChangedToday;
      return (0, NK.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== PK && (0, NK.jsxs)("div", {
          className: "MemberCoresNote",
          children: [AK("memberCores:movingTo", {
            cores: (0, CK.I)(PK),
            date: qK("memberCores:movingTo")
          }), RK.actions.cancelChangeAtRenewal && (0, NK.jsxs)(NK.Fragment, {
            children: [" ", (0, NK.jsx)(OK.c, {
              disabled: uK,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                YK({
                  changeAtRenewalTo: null
                })
              },
              children: AK("memberCores:keepPlan", {
                cores: (0, CK.I)(pK)
              })
            })]
          })]
        }), !WK && cK.length > 0 && 0 !== (null === gK || void 0 === gK ? void 0 : gK.length) && (0, NK.jsx)(OK.c, {
          className: "MemberCoresRenewalLink",
          disabled: uK || LK,
          onClick: () => {
            UK(!0)
          },
          children: IK ? AK("memberCores:moveDown") : AK("memberCores:changeAtRenewal", {
            date: qK("memberCores:changeAtRenewal")
          })
        }), WK && jK && (0, NK.jsx)(hK.e, {
          retry: tK
        }), WK && !jK && (0, NK.jsx)(hK.d, {
          plans: gK,
          loadingLevels: cK,
          actionLabel: () => AK("memberCores:moveOn", {
            date: qK("memberCores:moveOn")
          }),
          busy: uK,
          notice: null,
          closed: LK,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...cK),
          onChoose: KK => {
            YK({
              changeAtRenewalTo: KK.pkg.productId
            }, (() => async function(KK, wK, iK, pK, aK) {
              const AK = (0, CK.I)(KK.cores),
                XK = (0, CK.I)(wK),
                VK = iK.length > 0,
                rK = 1 === iK.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                QK = (0, JK.h)(((KK, wK) => (0, vK.z)(pK, KK, wK)), KK.pkg, "long");
              return !0 === await MK.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: VK ? rK : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: AK,
                    date: (0, dK.c)(pK, "memberCores:moveTitle", aK)
                  },
                  subtitle: VK ? {
                    owned: XK,
                    cores: AK,
                    price: QK,
                    memberships: (0, fK.d)(pK, rK, iK)
                  } : {
                    owned: XK,
                    cores: AK,
                    price: QK
                  },
                  confirmText: {
                    cores: AK
                  },
                  cancelText: {
                    cores: XK
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: VK ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(KK, pK, (0, DK.d)(aK, KK.cores), VK.code, RK.info.currentPeriodEnd))).then((KK => {
              UK(KK)
            }))
          }
        })]
      })
    }
    var oK = iK(10924),
      FK = iK(6295);

    function ZK(KK) {
      var wK;
      let {
        whereToLook: iK
      } = KK;
      const {
        t: pK
      } = (0, vK.C)(), aK = null !== (wK = (0, gK.f)()) && void 0 !== wK ? wK : [];
      return 0 !== aK.length || iK ? (0, NK.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === aK.length && (0, NK.jsx)("div", {
          className: "MemberCoresNote",
          children: pK("memberCores:emptyNote")
        }), aK.length > 0 && (0, NK.jsxs)(NK.Fragment, {
          children: [(0, NK.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: pK("memberCores:storePitch")
          }), (0, NK.jsx)(YK.c, {
            games: aK,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function xK() {
      var KK, wK, iK, pK, YK;
      const {
        t: HK
      } = (0, vK.C)(), {
        isUserContextUpdating: hK
      } = (0, PK.c)(), {
        data: CK,
        failed: DK
      } = (0, VK.g)(), JK = (0, WK.i)(rK.o, !0), MK = (0, QK.j)(JK), OK = (0, QK.h)(JK), dK = (0, FK.k)(), fK = (0, cK.e)(null !== (KK = null === dK || void 0 === dK ? void 0 : dK.gamePath) && void 0 !== KK ? KK : null), [xK, yK] = (0, XK.useState)(!1), zK = null !== (wK = null === CK || void 0 === CK ? void 0 : CK.active) && void 0 !== wK ? wK : [], SK = (0, rK.k)(JK.subscription, null !== (iK = null === OK || void 0 === OK ? void 0 : OK.movingTo) && void 0 !== iK ? iK : null, zK), mK = JK.loaded && null === JK.subscription, TK = (0, gK.j)(mK), GK = (0, VK.e)(CK, JK), EK = null === CK && (!DK || hK), kK = null !== CK && 0 === CK.ownedCores && 0 === zK.length, lK = null !== dK && null !== CK && CK.freeCores >= dK.cores, nK = null === dK || null === CK ? 0 : (0, qK.g)(CK, dK.cores), BK = (0, NK.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, NK.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: HK("memberCores:noCores")
        })
      });
      return (0, NK.jsxs)("div", {
        className: aK()("MemberCoresPage", (0, AK.o)()),
        children: [(0, NK.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, NK.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${UK})`
            }
          })
        }), (0, NK.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, NK.jsx)(RK.b, {
            onClick: fK,
            children: (0, FK.g)()
          })
        }), (0, NK.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, NK.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: HK("memberCores:title")
          }), EK && (0, NK.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, NK.jsx)(jK.e, {})
          }), null === CK && !EK && (0, NK.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, NK.jsx)(sK.b, {
              name: "face-dizzy"
            }), (0, NK.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: HK("memberCores:loadFailed")
            }), (0, NK.jsx)(RK.f, {
              className: "MemberCoresButton",
              loading: xK,
              onClick: () => {
                yK(!0), VK.d.refresh().finally((() => {
                  yK(!1)
                }))
              },
              children: HK("general:tryAgain")
            })]
          }), null !== CK && (0, NK.jsxs)(NK.Fragment, {
            children: [(CK.ownedCores > 0 || null !== JK.subscription || JK.loadFailed) && (0, NK.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [CK.ownedCores > 0 && (0, NK.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, NK.jsx)(LK.e, {
                  mine: CK,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, NK.jsx)(tK.e, {
                management: JK,
                backsMemberships: zK.length > 0
              }), (null === (pK = null !== OK && void 0 !== OK ? OK : MK) || void 0 === pK ? void 0 : pK.subscription.actions.planChangedToday) && (0, NK.jsx)("div", {
                className: "MemberCoresNote",
                children: HK(uK.j)
              })]
            }), lK && (0, NK.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, NK.jsx)(RK.k, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: dK.sku
                },
                onClick: fK,
                children: HK("memberCores:backToGame", {
                  game: dK.gameName
                })
              }), (0, NK.jsx)("div", {
                className: "MemberCoresNote",
                children: HK("memberCores:joinOnReturn", {
                  membership: dK.membership
                })
              })]
            }), null !== OK && (0, NK.jsx)(eK, {
              management: JK,
              renewalMoves: OK,
              ownedCores: CK.ownedCores,
              delegations: zK
            }), zK.length > 0 && (0, NK.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, NK.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: HK("memberCores:memberships")
              }), GK && (0, NK.jsx)("div", {
                className: "MemberCoresNote",
                children: HK("memberCores:coresEnded")
              }), (0, NK.jsx)("div", {
                className: "MemberCoresList",
                children: zK.map((KK => {
                  var wK;
                  return (0, NK.jsx)(IK.c, {
                    delegation: KK,
                    endsAt: null !== (wK = SK.get(KK.delegationId)) && void 0 !== wK ? wK : null
                  }, KK.delegationId)
                }))
              })]
            }), null !== MK && (0, NK.jsx)(oK.e, {
              upgrading: MK,
              startOnCores: nK,
              saysWhyClosed: !1
            }), mK && (0, NK.jsx)(bK, {
              noneSold: kK ? BK : null,
              startOnCores: nK,
              loadingLevels: null !== (YK = null === TK || void 0 === TK ? void 0 : TK.levels) && void 0 !== YK ? YK : []
            }), kK && !mK && BK, (TK || CK.freeCores > 0) && !lK && (0, NK.jsx)(ZK, {
              whereToLook: CK.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10921: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    var pK = iK(1496);

    function aK(KK, wK, iK) {
      const aK = (0, pK.m)(KK, wK),
        AK = iK.map((KK => {
          let {
            membershipName: wK,
            game: iK
          } = KK;
          return null === iK ? wK : (0, pK.z)(aK, "memberCores:membershipInGame", {
            membership: wK,
            game: iK.name
          })
        }));
      return new Intl.ListFormat(aK, {
        type: "conjunction"
      }).format(AK)
    }
  },
  8732: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1884),
      XK = iK(1988),
      VK = iK(5956),
      rK = iK(775),
      QK = iK(5933),
      WK = iK(7173),
      UK = iK(1368);

    function vK(KK) {
      let {
        game: wK,
        defer: iK = !1
      } = KK;
      const pK = (0, rK.is99NightsCrazyGamesBundle)() ? "large" : "small",
        vK = (0, QK.e)(wK, pK),
        sK = (0, VK.g)(vK, {
          defer: iK
        }),
        jK = void 0 !== sK.blurhash;
      return (0, UK.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [sK.isLoading && !jK && (0, UK.jsx)(XK.e, {
          loaderType: "Secondary"
        }), !sK.failed && (null !== sK.src || jK) && (0, UK.jsx)("div", {
          className: aK()("SchematicImage", WK.j, {
            SchematicImageFadeIn: sK.fadeIn && !jK
          }),
          style: (0, WK.i)(sK),
          children: (0, UK.jsx)(WK.e, {
            image: sK
          })
        }), sK.failed && (0, UK.jsx)("div", {
          className: "SchematicImageError",
          children: (0, UK.jsx)(AK.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);