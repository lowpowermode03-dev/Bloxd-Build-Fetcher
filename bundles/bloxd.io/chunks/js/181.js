export const id = 181;
export const ids = [181];
export const modules = {
  9824: (II, LI, eI) => {
    function AI(II, LI) {
      return II.active.reduce(((II, LI) => II + LI.cores), LI)
    }

    function XI(II, LI, eI) {
      const XI = LI - II.freeCores;
      if (XI <= 0) return null;
      const aI = AI(II, LI);
      if (II.ownedCores < LI) return {
        shortBy: XI,
        kind: "ownTooFew",
        owned: II.ownedCores,
        delegated: aI - LI,
        upgradeTo: aI
      };
      const KI = aI - II.ownedCores;
      let SI = 0;
      const fI = [],
        GI = [];
      for (const AI of II.active) AI.unlocked || AI.lockedUntil <= eI ? (SI += AI.cores, fI.push(AI)) : GI.push(AI);
      if (SI >= KI) return {
        shortBy: XI,
        kind: "freeable",
        upgradeTo: aI
      };
      GI.sort(((II, LI) => II.lockedUntil - LI.lockedUntil));
      let uI = eI;
      for (const AI of GI) {
        if (SI >= KI && AI.lockedUntil > uI) break;
        uI = AI.lockedUntil, fI.push(AI), SI += AI.cores
      }
      fI.sort(((II, LI) => LI.cores - II.cores));
      const yI = [];
      let TI = 0,
        HI = 0;
      for (const [AI, JI] of fI.entries()) {
        if (TI >= KI) break;
        yI.push(JI), TI += JI.cores, HI = AI
      }
      const vI = yI[yI.length - 1],
        cI = fI.findLast(((II, LI) => LI > HI && TI - vI.cores + II.cores >= KI));
      return void 0 !== cI && (yI[yI.length - 1] = cI), {
        shortBy: XI,
        kind: "locked",
        until: uI,
        toEnd: yI,
        upgradeTo: aI
      }
    }

    function aI(II, LI) {
      return LI && "ownTooFew" === (null === II || void 0 === II ? void 0 : II.kind) && 0 === II.owned && 0 === II.delegated
    }

    function KI(II) {
      return "ownTooFew" === II.kind && 0 === II.owned && II.delegated > 0
    }
    eI.d(LI, {
      c: () => XI,
      d: () => KI,
      h: () => AI,
      j: () => aI
    })
  },
  9765: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => QI
    });
    var AI = eI(73),
      XI = eI(9772),
      aI = eI(9779),
      KI = eI(9792),
      SI = eI(9801),
      fI = eI(7421),
      GI = eI(1438),
      uI = eI(1771),
      yI = eI(1864),
      TI = eI(9809),
      HI = eI(1853),
      vI = eI(9745),
      cI = eI(1367),
      JI = eI(4728),
      BI = eI(9815),
      hI = eI(9824),
      pI = eI(9826),
      zI = eI(9829),
      dI = eI(9840),
      CI = eI(4802),
      wI = eI(9847),
      mI = eI(1336);

    function UI(II) {
      let {
        noneSold: LI,
        startOnCores: eI,
        loadingLevels: AI
      } = II;
      const {
        t: XI
      } = (0, GI.C)(), {
        plans: aI,
        loadFailed: SI,
        retry: fI,
        purchaseUnderWay: uI,
        subscribeHeld: TI,
        notice: HI,
        subscribePlan: vI
      } = (0, KI.e)(CI.e);
      return SI ? (0, mI.jsx)(wI.i, {
        retry: fI
      }) : 0 === (null === aI || void 0 === aI ? void 0 : aI.length) ? LI : null === aI && 0 === AI.length ? null === LI ? null : (0, mI.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, mI.jsx)(yI.e, {})
      }) : (0, mI.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, mI.jsx)("div", {
          className: "MemberCoresNote",
          children: XI("memberCores:getNote")
        }), (0, mI.jsx)(wI.e, {
          plans: aI,
          loadingLevels: AI,
          actionLabel: II => XI("payments:subscribe", {
            price: II
          }),
          busy: uI,
          paymentPending: TI,
          notice: HI,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: eI,
          onChoose: II => {
            vI(II, "memberCores")
          }
        })]
      })
    }
    var sI = eI(2665),
      WI = eI(9787),
      FI = eI(4981),
      lI = eI(1736),
      nI = eI(2896),
      DI = eI(9835),
      OI = eI(9850);

    function MI(II) {
      let {
        management: LI,
        renewalMoves: eI,
        ownedCores: XI,
        delegations: SI
      } = II;
      const {
        t: fI,
        selectedLanguage: uI
      } = (0, GI.C)(), [yI, TI] = (0, AI.useState)(!1), {
        plans: HI,
        loadFailed: vI,
        retry: cI
      } = (0, KI.e)(CI.e), {
        subscription: JI,
        levels: BI,
        movingTo: hI
      } = eI, {
        busy: pI,
        change: zI
      } = LI, dI = II => (0, DI.d)(uI.code, II, JI.info.currentPeriodEnd), UI = null === HI ? null : (0, aI.d)(HI, BI), MI = BI.every((II => II < XI)), NI = JI.actions.planChangedToday;
      return (0, mI.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== hI && (0, mI.jsxs)("div", {
          className: "MemberCoresNote",
          children: [fI("memberCores:movingTo", {
            cores: (0, sI.J)(hI),
            date: dI("memberCores:movingTo")
          }), JI.actions.cancelChangeAtRenewal && (0, mI.jsxs)(mI.Fragment, {
            children: [" ", (0, mI.jsx)(nI.b, {
              disabled: pI,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                zI({
                  changeAtRenewalTo: null
                })
              },
              children: fI("memberCores:keepPlan", {
                cores: (0, sI.J)(XI)
              })
            })]
          })]
        }), !yI && BI.length > 0 && 0 !== (null === UI || void 0 === UI ? void 0 : UI.length) && (0, mI.jsx)(nI.b, {
          className: "MemberCoresRenewalLink",
          disabled: pI || NI,
          onClick: () => {
            TI(!0)
          },
          children: MI ? fI("memberCores:moveDown") : fI("memberCores:changeAtRenewal", {
            date: dI("memberCores:changeAtRenewal")
          })
        }), yI && vI && (0, mI.jsx)(wI.i, {
          retry: cI
        }), yI && !vI && (0, mI.jsx)(wI.e, {
          plans: UI,
          loadingLevels: BI,
          actionLabel: () => fI("memberCores:moveOn", {
            date: dI("memberCores:moveOn")
          }),
          busy: pI,
          notice: null,
          closed: NI,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...BI),
          onChoose: II => {
            zI({
              changeAtRenewalTo: II.pkg.productId
            }, (() => async function(II, LI, eI, AI, XI) {
              const aI = (0, sI.J)(II.cores),
                KI = (0, sI.J)(LI),
                SI = eI.length > 0,
                fI = 1 === eI.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                uI = (0, FI.f)(((II, LI) => (0, GI.y)(AI, II, LI)), II.pkg, "long");
              return !0 === await lI.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: SI ? fI : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: aI,
                    date: (0, DI.d)(AI, "memberCores:moveTitle", XI)
                  },
                  subtitle: SI ? {
                    owned: KI,
                    cores: aI,
                    price: uI,
                    memberships: (0, OI.e)(AI, fI, eI)
                  } : {
                    owned: KI,
                    cores: aI,
                    price: uI
                  },
                  confirmText: {
                    cores: aI
                  },
                  cancelText: {
                    cores: KI
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: SI ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(II, XI, (0, WI.c)(SI, II.cores), uI.code, JI.info.currentPeriodEnd))).then((II => {
              TI(II)
            }))
          }
        })]
      })
    }
    var NI = eI(9857),
      ZI = eI(5527);

    function jI(II) {
      var LI;
      let {
        whereToLook: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)(), XI = null !== (LI = (0, pI.f)()) && void 0 !== LI ? LI : [];
      return 0 !== XI.length || eI ? (0, mI.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === XI.length && (0, mI.jsx)("div", {
          className: "MemberCoresNote",
          children: AI("memberCores:emptyNote")
        }), XI.length > 0 && (0, mI.jsxs)(mI.Fragment, {
          children: [(0, mI.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: AI("memberCores:storePitch")
          }), (0, mI.jsx)(BI.d, {
            games: XI,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function QI() {
      var II, LI, eI, BI, CI;
      const {
        t: wI
      } = (0, GI.C)(), {
        isUserContextUpdating: sI
      } = (0, cI.d)(), {
        data: WI,
        failed: FI
      } = (0, XI.h)(), lI = (0, SI.g)(aI.l, !0), nI = (0, KI.j)(lI), DI = (0, KI.g)(lI), OI = (0, ZI.d)(), QI = (0, vI.d)(null !== (II = null === OI || void 0 === OI ? void 0 : OI.gamePath) && void 0 !== II ? II : null), [iI, VI] = (0, AI.useState)(!1), EI = null !== (LI = null === WI || void 0 === WI ? void 0 : WI.active) && void 0 !== LI ? LI : [], xI = (0, aI.h)(lI.subscription, null !== (eI = null === DI || void 0 === DI ? void 0 : DI.movingTo) && void 0 !== eI ? eI : null, EI), YI = lI.loaded && null === lI.subscription, rI = (0, pI.i)(YI), RI = (0, XI.f)(WI, lI), qI = null === WI && (!FI || sI), tI = null !== WI && 0 === WI.ownedCores && 0 === EI.length, gI = null !== OI && null !== WI && WI.freeCores >= OI.cores, PI = null === OI || null === WI ? 0 : (0, hI.h)(WI, OI.cores), bI = (0, mI.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, mI.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: wI("memberCores:noCores")
        })
      });
      return (0, mI.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, mI.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, mI.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${fI})`
            }
          })
        }), (0, mI.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, mI.jsx)(HI.e, {
            onClick: QI,
            children: null === OI ? wI("general:back") : wI("memberCores:backToGame", {
              game: OI.gameName
            })
          })
        }), (0, mI.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, mI.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: wI("memberCores:title")
          }), qI && (0, mI.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, mI.jsx)(yI.e, {})
          }), null === WI && !qI && (0, mI.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, mI.jsx)(uI.d, {
              name: "face-dizzy"
            }), (0, mI.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: wI("memberCores:loadFailed")
            }), (0, mI.jsx)(HI.f, {
              className: "MemberCoresButton",
              loading: iI,
              onClick: () => {
                VI(!0), XI.e.refresh().finally((() => {
                  VI(!1)
                }))
              },
              children: wI("general:tryAgain")
            })]
          }), null !== WI && (0, mI.jsxs)(mI.Fragment, {
            children: [(WI.ownedCores > 0 || null !== lI.subscription || lI.loadFailed) && (0, mI.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [WI.ownedCores > 0 && (0, mI.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, mI.jsx)(dI.d, {
                  mine: WI,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, mI.jsx)(TI.b, {
                management: lI,
                backsMemberships: EI.length > 0
              }), (null === (BI = null !== DI && void 0 !== DI ? DI : nI) || void 0 === BI ? void 0 : BI.subscription.actions.planChangedToday) && (0, mI.jsx)("div", {
                className: "MemberCoresNote",
                children: wI(JI.i)
              })]
            }), gI && (0, mI.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, mI.jsx)(HI.k, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: OI.sku
                },
                onClick: QI,
                children: wI("memberCores:backToGame", {
                  game: OI.gameName
                })
              }), (0, mI.jsx)("div", {
                className: "MemberCoresNote",
                children: wI("memberCores:joinOnReturn", {
                  membership: OI.membership
                })
              })]
            }), null !== DI && (0, mI.jsx)(MI, {
              management: lI,
              renewalMoves: DI,
              ownedCores: WI.ownedCores,
              delegations: EI
            }), EI.length > 0 && (0, mI.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, mI.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: wI("memberCores:memberships")
              }), RI && (0, mI.jsx)("div", {
                className: "MemberCoresNote",
                children: wI("memberCores:coresEnded")
              }), (0, mI.jsx)("div", {
                className: "MemberCoresList",
                children: EI.map((II => {
                  var LI;
                  return (0, mI.jsx)(zI.d, {
                    delegation: II,
                    endsAt: null !== (LI = xI.get(II.delegationId)) && void 0 !== LI ? LI : null
                  }, II.delegationId)
                }))
              })]
            }), null !== nI && (0, mI.jsx)(NI.c, {
              upgrading: nI,
              startOnCores: PI,
              saysWhyClosed: !1
            }), YI && (0, mI.jsx)(UI, {
              noneSold: tI ? bI : null,
              startOnCores: PI,
              loadingLevels: null !== (CI = null === rI || void 0 === rI ? void 0 : rI.levels) && void 0 !== CI ? CI : []
            }), tI && !YI && bI, (rI || WI.freeCores > 0) && !gI && (0, mI.jsx)(jI, {
              whereToLook: WI.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  9850: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI
    });
    var AI = eI(1438);

    function XI(II, LI, eI) {
      const XI = (0, AI.o)(II, LI),
        aI = eI.map((II => {
          let {
            membershipName: LI,
            game: eI
          } = II;
          return null === eI ? LI : (0, AI.y)(XI, "memberCores:membershipInGame", {
            membership: LI,
            game: eI.name
          })
        }));
      return new Intl.ListFormat(XI, {
        type: "conjunction"
      }).format(aI)
    }
  },
  9747: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI
    });
    var AI = eI(73),
      XI = eI(1929),
      aI = eI(2532),
      KI = eI(1315);

    function SI() {
      const II = (0, XI.r)();
      (0, AI.useEffect)((() => {
        aI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), KI.h.close({
          gameState: "landingPage"
        })
      }), [II.key])
    }
  },
  9745: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI
    });
    var AI = eI(748),
      XI = eI(1921),
      aI = eI(6855),
      KI = eI(9747),
      SI = eI(1367);

    function fI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const LI = (0, XI.useNavigatePreserveSearch)(),
        {
          userContext: eI
        } = (0, SI.d)();
      (0, KI.e)();
      const fI = () => {
        const aI = (0, XI.getPreviousLocation)();
        null !== II ? LI(aI === II ? -1 : II) : null === aI || aI.startsWith("/play") ? LI((0, AI.h)({
          name: eI.getPlayerName()
        })) : LI(-1)
      };
      return (0, aI.e)(fI), fI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);