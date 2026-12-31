export const id = 185;
export const ids = [185];
export const modules = {
  10908: (UU, pU, aU) => {
    function EU(UU, pU) {
      return UU.active.reduce(((UU, pU) => UU + pU.cores), pU)
    }

    function cU(UU, pU, aU) {
      const cU = pU - UU.freeCores;
      if (cU <= 0) return null;
      const XU = EU(UU, pU);
      if (UU.ownedCores < pU) return {
        shortBy: cU,
        kind: "ownTooFew",
        owned: UU.ownedCores,
        delegated: XU - pU,
        upgradeTo: XU
      };
      const dU = XU - UU.ownedCores;
      let HU = 0;
      const sU = [],
        hU = [];
      for (const EU of UU.active) EU.unlocked || EU.lockedUntil <= aU ? (HU += EU.cores, sU.push(EU)) : hU.push(EU);
      if (HU >= dU) return {
        shortBy: cU,
        kind: "freeable",
        upgradeTo: XU
      };
      hU.sort(((UU, pU) => UU.lockedUntil - pU.lockedUntil));
      let DU = aU;
      for (const EU of hU) {
        if (HU >= dU && EU.lockedUntil > DU) break;
        DU = EU.lockedUntil, sU.push(EU), HU += EU.cores
      }
      sU.sort(((UU, pU) => pU.cores - UU.cores));
      const vU = [];
      let AU = 0,
        nU = 0;
      for (const [EU, VU] of sU.entries()) {
        if (AU >= dU) break;
        vU.push(VU), AU += VU.cores, nU = EU
      }
      const MU = vU[vU.length - 1],
        KU = sU.findLast(((UU, pU) => pU > nU && AU - MU.cores + UU.cores >= dU));
      return void 0 !== KU && (vU[vU.length - 1] = KU), {
        shortBy: cU,
        kind: "locked",
        until: DU,
        toEnd: vU,
        upgradeTo: XU
      }
    }

    function XU(UU, pU) {
      return pU && "ownTooFew" === (null === UU || void 0 === UU ? void 0 : UU.kind) && 0 === UU.owned && 0 === UU.delegated
    }

    function dU(UU) {
      return "ownTooFew" === UU.kind && 0 === UU.owned && UU.delegated > 0
    }
    aU.d(pU, {
      c: () => cU,
      e: () => dU,
      g: () => EU,
      j: () => XU
    })
  },
  10863: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => QU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(8060),
      dU = aU(76),
      HU = aU(10871),
      sU = aU(10880),
      hU = aU(10887),
      DU = aU(10889),
      vU = aU(8067),
      AU = aU(1609),
      nU = aU(1932),
      MU = aU(2027),
      KU = aU(10895),
      VU = aU(2018),
      bU = aU(8121),
      CU = aU(1482),
      rU = aU(5782),
      TU = aU(10902),
      fU = aU(10908),
      WU = aU(10914),
      qU = aU(10920),
      lU = aU(10931),
      RU = aU(5869),
      FU = aU(6028),
      PU = aU(10940),
      IU = aU(1455);

    function ZU(UU) {
      let {
        noneSold: pU,
        startOnCores: aU,
        loadingLevels: EU
      } = UU;
      const {
        t: cU
      } = (0, AU.J)(), {
        plans: XU,
        loadFailed: dU,
        retry: HU,
        purchaseUnderWay: sU,
        subscribeHeld: DU,
        notice: vU,
        subscribePlan: nU
      } = (0, hU.b)(RU.c);
      return dU ? (0, IU.jsx)(PU.e, {
        retry: HU
      }) : 0 === (null === XU || void 0 === XU ? void 0 : XU.length) ? pU : null === XU && 0 === EU.length ? null === pU ? null : (0, IU.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, IU.jsx)(MU.c, {})
      }) : (0, IU.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, IU.jsx)("div", {
          className: "MemberCoresNote",
          children: cU("memberCores:getNote")
        }), (0, IU.jsx)(PU.d, {
          plans: XU,
          loadingLevels: EU,
          actionLabel: UU => cU("payments:subscribe", {
            price: UU
          }),
          busy: sU,
          paymentPending: DU,
          notice: vU,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: aU,
          onChoose: UU => {
            nU(UU, "memberCores")
          }
        }), (0, IU.jsx)(FU.c, {})]
      })
    }
    var xU = aU(2894),
      zU = aU(10882),
      BU = aU(6017),
      uU = aU(1897),
      YU = aU(3166),
      NU = aU(10922),
      LU = aU(10942);
    async function GU(UU, pU, aU, EU, cU) {
      const XU = (0, xU.O)(UU.cores),
        dU = (0, xU.O)(pU),
        HU = aU.length > 0,
        sU = 1 === aU.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
        hU = (0, BU.c)(((UU, pU) => (0, AU.G)(EU, UU, pU)), UU.pkg, "long");
      return !0 === await uU.NotificationProvider.showPromptPopup({
        title: "memberCores:moveTitle",
        subtitle: HU ? sU : "memberCores:moveKeeps",
        textOpts: {
          title: {
            cores: XU,
            date: (0, NU.c)(EU, "memberCores:moveTitle", cU)
          },
          subtitle: HU ? {
            owned: dU,
            cores: XU,
            price: hU,
            memberships: (0, LU.d)(EU, sU, aU)
          } : {
            owned: dU,
            cores: XU,
            price: hU
          },
          confirmText: {
            cores: XU
          },
          cancelText: {
            cores: dU
          }
        },
        confirmText: "memberCores:moveConfirm",
        confirmTooltip: "",
        cancelText: "memberCores:keepPlan",
        cancelTooltip: "",
        tone: HU ? "destructive" : "neutral",
        unlockPointerKey: "memberCoresRenewalMove"
      }).getResult()
    }

    function SU(UU) {
      let {
        management: pU,
        renewalMoves: aU,
        ownedCores: EU,
        delegations: cU
      } = UU;
      const {
        t: XU,
        selectedLanguage: HU
      } = (0, AU.J)(), [DU, vU] = (0, dU.useState)(!1), {
        plans: nU,
        loadFailed: MU,
        retry: KU
      } = (0, hU.b)(RU.c), {
        subscription: VU,
        levels: bU,
        movingTo: CU
      } = aU, {
        busy: rU,
        change: TU
      } = pU, fU = UU => (0, NU.c)(HU.code, UU, VU.info.currentPeriodEnd), WU = null === nU ? null : (0, sU.i)(nU, bU), qU = bU.every((UU => UU < EU)), lU = VU.actions.planChangedToday;
      return (0, IU.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== CU && (0, IU.jsxs)("div", {
          className: "MemberCoresNote",
          children: [XU("memberCores:movingTo", {
            cores: (0, xU.O)(CU),
            date: fU("memberCores:movingTo")
          }), VU.actions.cancelChangeAtRenewal && (0, IU.jsxs)(IU.Fragment, {
            children: [" ", (0, IU.jsx)(YU.d, {
              disabled: rU,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                TU({
                  changeAtRenewalTo: null
                })
              },
              children: XU("memberCores:keepPlan", {
                cores: (0, xU.O)(EU)
              })
            })]
          })]
        }), !DU && bU.length > 0 && 0 !== (null === WU || void 0 === WU ? void 0 : WU.length) && (0, IU.jsx)(YU.d, {
          className: "MemberCoresRenewalLink",
          disabled: rU || lU,
          onClick: () => {
            vU(!0)
          },
          children: qU ? XU("memberCores:moveDown") : XU("memberCores:changeAtRenewal", {
            date: fU("memberCores:changeAtRenewal")
          })
        }), DU && MU && (0, IU.jsx)(PU.e, {
          retry: KU
        }), DU && !MU && (0, IU.jsx)(PU.d, {
          plans: WU,
          loadingLevels: bU,
          actionLabel: () => XU("memberCores:moveOn", {
            date: fU("memberCores:moveOn")
          }),
          busy: rU,
          notice: null,
          closed: lU,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...bU),
          onChoose: UU => {
            TU({
              changeAtRenewalTo: UU.pkg.productId
            }, (() => GU(UU, EU, (0, zU.e)(cU, UU.cores), HU.code, VU.info.currentPeriodEnd))).then((UU => {
              vU(UU)
            }))
          }
        })]
      })
    }
    var iU = aU(10945),
      jU = aU(6430);

    function eU(UU) {
      var pU;
      let {
        whereToLook: aU
      } = UU;
      const {
        t: EU
      } = (0, AU.J)(), cU = null !== (pU = (0, WU.e)()) && void 0 !== pU ? pU : [];
      return 0 !== cU.length || aU ? (0, IU.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === cU.length && (0, IU.jsx)("div", {
          className: "MemberCoresNote",
          children: EU("memberCores:emptyNote")
        }), cU.length > 0 && (0, IU.jsxs)(IU.Fragment, {
          children: [(0, IU.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: EU("memberCores:storePitch")
          }), (0, IU.jsx)(TU.b, {
            games: cU,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function QU() {
      var UU, pU, aU, EU, TU;
      const {
        t: RU
      } = (0, AU.J)(), {
        isUserContextUpdating: FU
      } = (0, CU.d)(), {
        data: PU,
        failed: xU
      } = (0, HU.k)(), zU = (0, DU.f)(sU.s, !0), BU = (0, hU.i)(zU), uU = (0, hU.e)(zU), YU = (0, jU.i)(), NU = (0, bU.h)(null !== (UU = null === YU || void 0 === YU ? void 0 : YU.gamePath) && void 0 !== UU ? UU : null), [LU, GU] = (0, dU.useState)(!1), QU = null !== (pU = null === PU || void 0 === PU ? void 0 : PU.active) && void 0 !== pU ? pU : [], tU = (0, sU.p)(zU.subscription, null !== (aU = null === uU || void 0 === uU ? void 0 : uU.movingTo) && void 0 !== aU ? aU : null, QU), JU = zU.loaded && null === zU.subscription, yU = (0, WU.g)(JU), kU = (0, HU.g)(PU, zU), oU = null === PU && (!xU || FU), gU = null !== PU && 0 === PU.ownedCores && 0 === QU.length, mU = null !== YU && null !== PU && PU.freeCores >= YU.cores, wU = null === YU || null === PU ? 0 : (0, fU.g)(PU, YU.cores), OU = (0, IU.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, IU.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: RU("memberCores:noCores")
        })
      });
      return (0, IU.jsxs)("div", {
        className: cU()("MemberCoresPage", (0, XU.k)()),
        children: [(0, IU.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, IU.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${vU})`
            }
          })
        }), (0, IU.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, IU.jsx)(VU.b, {
            padBack: !0,
            onClick: NU,
            children: (0, jU.g)()
          })
        }), (0, IU.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, IU.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: RU("memberCores:title")
          }), oU && (0, IU.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, IU.jsx)(MU.c, {})
          }), null === PU && !oU && (0, IU.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, IU.jsx)(nU.d, {
              name: "face-dizzy"
            }), (0, IU.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: RU("memberCores:loadFailed")
            }), (0, IU.jsx)(VU.c, {
              className: "MemberCoresButton",
              loading: LU,
              onClick: () => {
                GU(!0), HU.e.refresh().finally((() => {
                  GU(!1)
                }))
              },
              children: RU("general:tryAgain")
            })]
          }), null !== PU && (0, IU.jsxs)(IU.Fragment, {
            children: [(PU.ownedCores > 0 || null !== zU.subscription || zU.loadFailed) && (0, IU.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [PU.ownedCores > 0 && (0, IU.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, IU.jsx)(lU.b, {
                  mine: PU,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, IU.jsx)(KU.d, {
                management: zU,
                backsMemberships: QU.length > 0
              }), (null === (EU = null !== uU && void 0 !== uU ? uU : BU) || void 0 === EU ? void 0 : EU.subscription.actions.planChangedToday) && (0, IU.jsx)("div", {
                className: "MemberCoresNote",
                children: RU(rU.g)
              })]
            }), mU && (0, IU.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, IU.jsx)(VU.j, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: YU.sku
                },
                onClick: NU,
                children: RU("memberCores:backToGame", {
                  game: YU.gameName
                })
              }), (0, IU.jsx)("div", {
                className: "MemberCoresNote",
                children: RU("memberCores:joinOnReturn", {
                  membership: YU.membership
                })
              })]
            }), null !== uU && (0, IU.jsx)(SU, {
              management: zU,
              renewalMoves: uU,
              ownedCores: PU.ownedCores,
              delegations: QU
            }), QU.length > 0 && (0, IU.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, IU.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: RU("memberCores:memberships")
              }), kU && (0, IU.jsx)("div", {
                className: "MemberCoresNote",
                children: RU("memberCores:coresEnded")
              }), (0, IU.jsx)("div", {
                className: "MemberCoresList",
                children: QU.map((UU => {
                  var pU;
                  return (0, IU.jsx)(qU.d, {
                    delegation: UU,
                    endsAt: null !== (pU = tU.get(UU.delegationId)) && void 0 !== pU ? pU : null
                  }, UU.delegationId)
                }))
              })]
            }), null !== BU && (0, IU.jsx)(iU.d, {
              upgrading: BU,
              startOnCores: wU,
              saysWhyClosed: !1
            }), JU && (0, IU.jsx)(ZU, {
              noneSold: gU ? OU : null,
              startOnCores: wU,
              loadingLevels: null !== (TU = null === yU || void 0 === yU ? void 0 : yU.levels) && void 0 !== TU ? TU : []
            }), gU && !JU && OU, (yU || PU.freeCores > 0) && !mU && (0, IU.jsx)(eU, {
              whereToLook: PU.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10942: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU
    });
    var EU = aU(1609);

    function cU(UU, pU, aU) {
      const cU = (0, EU.s)(UU, pU),
        XU = aU.map((UU => {
          let {
            membershipName: pU,
            game: aU
          } = UU;
          return null === aU ? pU : (0, EU.G)(cU, "memberCores:membershipInGame", {
            membership: pU,
            game: aU.name
          })
        }));
      return new Intl.ListFormat(cU, {
        type: "conjunction"
      }).format(XU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);