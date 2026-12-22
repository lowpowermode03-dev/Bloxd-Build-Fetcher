export const id = 181;
export const ids = [181];
export const modules = {
  9986: (FF, LF, yF) => {
    function EF(FF, LF) {
      return FF.active.reduce(((FF, LF) => FF + LF.cores), LF)
    }

    function VF(FF, LF, yF) {
      const VF = LF - FF.freeCores;
      if (VF <= 0) return null;
      const UF = EF(FF, LF);
      if (FF.ownedCores < LF) return {
        shortBy: VF,
        kind: "ownTooFew",
        owned: FF.ownedCores,
        delegated: UF - LF,
        upgradeTo: UF
      };
      const ZF = UF - FF.ownedCores;
      let pF = 0;
      const uF = [],
        HF = [];
      for (const EF of FF.active) EF.unlocked || EF.lockedUntil <= yF ? (pF += EF.cores, uF.push(EF)) : HF.push(EF);
      if (pF >= ZF) return {
        shortBy: VF,
        kind: "freeable",
        upgradeTo: UF
      };
      HF.sort(((FF, LF) => FF.lockedUntil - LF.lockedUntil));
      let NF = yF;
      for (const EF of HF) {
        if (pF >= ZF && EF.lockedUntil > NF) break;
        NF = EF.lockedUntil, uF.push(EF), pF += EF.cores
      }
      uF.sort(((FF, LF) => LF.cores - FF.cores));
      const rF = [];
      let AF = 0,
        CF = 0;
      for (const [EF, eF] of uF.entries()) {
        if (AF >= ZF) break;
        rF.push(eF), AF += eF.cores, CF = EF
      }
      const JF = rF[rF.length - 1],
        GF = uF.findLast(((FF, LF) => LF > CF && AF - JF.cores + FF.cores >= ZF));
      return void 0 !== GF && (rF[rF.length - 1] = GF), {
        shortBy: VF,
        kind: "locked",
        until: NF,
        toEnd: rF,
        upgradeTo: UF
      }
    }

    function UF(FF, LF) {
      return LF && "ownTooFew" === (null === FF || void 0 === FF ? void 0 : FF.kind) && 0 === FF.owned && 0 === FF.delegated
    }

    function ZF(FF) {
      return "ownTooFew" === FF.kind && 0 === FF.owned && FF.delegated > 0
    }
    yF.d(LF, {
      d: () => VF,
      g: () => ZF,
      k: () => EF,
      o: () => UF
    })
  },
  9944: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => mF
    });
    var EF = yF(70),
      VF = yF(9951),
      UF = yF(9953),
      ZF = yF(9964),
      pF = yF(9972),
      uF = yF(7540),
      HF = yF(1469),
      NF = yF(1824),
      rF = yF(1945),
      AF = yF(9974),
      CF = yF(1936),
      JF = yF(9923),
      GF = yF(1374),
      eF = yF(4788),
      bF = yF(9980),
      vF = yF(9986),
      QF = yF(9994),
      MF = yF(9996),
      wF = yF(10013),
      aF = yF(4877),
      RF = yF(10021),
      qF = yF(1343);

    function gF(FF) {
      let {
        noneSold: LF,
        startOnCores: yF,
        loadingLevels: EF
      } = FF;
      const {
        t: VF
      } = (0, HF.H)(), {
        plans: UF,
        loadFailed: pF,
        retry: uF,
        purchaseUnderWay: NF,
        subscribeHeld: AF,
        notice: CF,
        subscribePlan: JF
      } = (0, ZF.c)(aF.e);
      return pF ? (0, qF.jsx)(RF.f, {
        retry: uF
      }) : 0 === (null === UF || void 0 === UF ? void 0 : UF.length) ? LF : null === UF && 0 === EF.length ? null === LF ? null : (0, qF.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, qF.jsx)(rF.c, {})
      }) : (0, qF.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, qF.jsx)("div", {
          className: "MemberCoresNote",
          children: VF("memberCores:getNote")
        }), (0, qF.jsx)(RF.e, {
          plans: UF,
          loadingLevels: EF,
          actionLabel: FF => VF("payments:subscribe", {
            price: FF
          }),
          busy: NF,
          paymentPending: AF,
          notice: CF,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: yF,
          onChoose: FF => {
            JF(FF, "memberCores")
          }
        })]
      })
    }
    var fF = yF(2753),
      tF = yF(9955),
      XF = yF(5062),
      kF = yF(1789),
      PF = yF(2950),
      nF = yF(10004),
      IF = yF(10028);

    function DF(FF) {
      let {
        management: LF,
        renewalMoves: yF,
        ownedCores: VF,
        delegations: pF
      } = FF;
      const {
        t: uF,
        selectedLanguage: NF
      } = (0, HF.H)(), [rF, AF] = (0, EF.useState)(!1), {
        plans: CF,
        loadFailed: JF,
        retry: GF
      } = (0, ZF.c)(aF.e), {
        subscription: eF,
        levels: bF,
        movingTo: vF
      } = yF, {
        busy: QF,
        change: MF
      } = LF, wF = FF => (0, nF.c)(NF.code, FF, eF.info.currentPeriodEnd), gF = null === CF ? null : (0, UF.c)(CF, bF), DF = bF.every((FF => FF < VF)), WF = eF.actions.planChangedToday;
      return (0, qF.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== vF && (0, qF.jsxs)("div", {
          className: "MemberCoresNote",
          children: [uF("memberCores:movingTo", {
            cores: (0, fF.I)(vF),
            date: wF("memberCores:movingTo")
          }), eF.actions.cancelChangeAtRenewal && (0, qF.jsxs)(qF.Fragment, {
            children: [" ", (0, qF.jsx)(PF.e, {
              disabled: QF,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                MF({
                  changeAtRenewalTo: null
                })
              },
              children: uF("memberCores:keepPlan", {
                cores: (0, fF.I)(VF)
              })
            })]
          })]
        }), !rF && bF.length > 0 && 0 !== (null === gF || void 0 === gF ? void 0 : gF.length) && (0, qF.jsx)(PF.e, {
          className: "MemberCoresRenewalLink",
          disabled: QF || WF,
          onClick: () => {
            AF(!0)
          },
          children: DF ? uF("memberCores:moveDown") : uF("memberCores:changeAtRenewal", {
            date: wF("memberCores:changeAtRenewal")
          })
        }), rF && JF && (0, qF.jsx)(RF.f, {
          retry: GF
        }), rF && !JF && (0, qF.jsx)(RF.e, {
          plans: gF,
          loadingLevels: bF,
          actionLabel: () => uF("memberCores:moveOn", {
            date: wF("memberCores:moveOn")
          }),
          busy: QF,
          notice: null,
          closed: WF,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...bF),
          onChoose: FF => {
            MF({
              changeAtRenewalTo: FF.pkg.productId
            }, (() => async function(FF, LF, yF, EF, VF) {
              const UF = (0, fF.I)(FF.cores),
                ZF = (0, fF.I)(LF),
                pF = yF.length > 0,
                uF = 1 === yF.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                NF = (0, XF.f)(((FF, LF) => (0, HF.A)(EF, FF, LF)), FF.pkg, "long");
              return !0 === await kF.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: pF ? uF : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: UF,
                    date: (0, nF.c)(EF, "memberCores:moveTitle", VF)
                  },
                  subtitle: pF ? {
                    owned: ZF,
                    cores: UF,
                    price: NF,
                    memberships: (0, IF.d)(EF, uF, yF)
                  } : {
                    owned: ZF,
                    cores: UF,
                    price: NF
                  },
                  confirmText: {
                    cores: UF
                  },
                  cancelText: {
                    cores: ZF
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: pF ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(FF, VF, (0, tF.e)(pF, FF.cores), NF.code, eF.info.currentPeriodEnd))).then((FF => {
              AF(FF)
            }))
          }
        })]
      })
    }
    var WF = yF(10037),
      KF = yF(5660);

    function cF(FF) {
      var LF;
      let {
        whereToLook: yF
      } = FF;
      const {
        t: EF
      } = (0, HF.H)(), VF = null !== (LF = (0, QF.d)()) && void 0 !== LF ? LF : [];
      return 0 !== VF.length || yF ? (0, qF.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === VF.length && (0, qF.jsx)("div", {
          className: "MemberCoresNote",
          children: EF("memberCores:emptyNote")
        }), VF.length > 0 && (0, qF.jsxs)(qF.Fragment, {
          children: [(0, qF.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: EF("memberCores:storePitch")
          }), (0, qF.jsx)(bF.c, {
            games: VF,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function mF() {
      var FF, LF, yF, bF, aF;
      const {
        t: RF
      } = (0, HF.H)(), {
        isUserContextUpdating: fF
      } = (0, GF.e)(), {
        data: tF,
        failed: XF
      } = (0, VF.i)(), kF = (0, pF.e)(UF.h, !0), PF = (0, ZF.h)(kF), nF = (0, ZF.f)(kF), IF = (0, KF.e)(), mF = (0, JF.e)(null !== (FF = null === IF || void 0 === IF ? void 0 : IF.gamePath) && void 0 !== FF ? FF : null), [hF, zF] = (0, EF.useState)(!1), BF = null !== (LF = null === tF || void 0 === tF ? void 0 : tF.active) && void 0 !== LF ? LF : [], oF = (0, UF.g)(kF.subscription, null !== (yF = null === nF || void 0 === nF ? void 0 : nF.movingTo) && void 0 !== yF ? yF : null, BF), sF = kF.loaded && null === kF.subscription, SF = (0, QF.h)(sF), lF = (0, VF.g)(tF, kF), OF = null === tF && (!XF || fF), jF = null !== tF && 0 === tF.ownedCores && 0 === BF.length, YF = null !== IF && null !== tF && tF.freeCores >= IF.cores, xF = null === IF || null === tF ? 0 : (0, vF.k)(tF, IF.cores), TF = (0, qF.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, qF.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: RF("memberCores:noCores")
        })
      });
      return (0, qF.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, qF.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, qF.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${uF})`
            }
          })
        }), (0, qF.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, qF.jsx)(CF.c, {
            onClick: mF,
            children: null === IF ? RF("general:back") : RF("memberCores:backToGame", {
              game: IF.gameName
            })
          })
        }), (0, qF.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, qF.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: RF("memberCores:title")
          }), OF && (0, qF.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, qF.jsx)(rF.c, {})
          }), null === tF && !OF && (0, qF.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, qF.jsx)(NF.b, {
              name: "face-dizzy"
            }), (0, qF.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: RF("memberCores:loadFailed")
            }), (0, qF.jsx)(CF.d, {
              className: "MemberCoresButton",
              loading: hF,
              onClick: () => {
                zF(!0), VF.c.refresh().finally((() => {
                  zF(!1)
                }))
              },
              children: RF("general:tryAgain")
            })]
          }), null !== tF && (0, qF.jsxs)(qF.Fragment, {
            children: [(tF.ownedCores > 0 || null !== kF.subscription || kF.loadFailed) && (0, qF.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [tF.ownedCores > 0 && (0, qF.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, qF.jsx)(wF.c, {
                  mine: tF,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, qF.jsx)(AF.b, {
                management: kF,
                backsMemberships: BF.length > 0
              }), (null === (bF = null !== nF && void 0 !== nF ? nF : PF) || void 0 === bF ? void 0 : bF.subscription.actions.planChangedToday) && (0, qF.jsx)("div", {
                className: "MemberCoresNote",
                children: RF(eF.i)
              })]
            }), YF && (0, qF.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, qF.jsx)(CF.i, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: IF.sku
                },
                onClick: mF,
                children: RF("memberCores:backToGame", {
                  game: IF.gameName
                })
              }), (0, qF.jsx)("div", {
                className: "MemberCoresNote",
                children: RF("memberCores:joinOnReturn", {
                  membership: IF.membership
                })
              })]
            }), null !== nF && (0, qF.jsx)(DF, {
              management: kF,
              renewalMoves: nF,
              ownedCores: tF.ownedCores,
              delegations: BF
            }), BF.length > 0 && (0, qF.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, qF.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: RF("memberCores:memberships")
              }), lF && (0, qF.jsx)("div", {
                className: "MemberCoresNote",
                children: RF("memberCores:coresEnded")
              }), (0, qF.jsx)("div", {
                className: "MemberCoresList",
                children: BF.map((FF => {
                  var LF;
                  return (0, qF.jsx)(MF.e, {
                    delegation: FF,
                    endsAt: null !== (LF = oF.get(FF.delegationId)) && void 0 !== LF ? LF : null
                  }, FF.delegationId)
                }))
              })]
            }), null !== PF && (0, qF.jsx)(WF.b, {
              upgrading: PF,
              startOnCores: xF,
              saysWhyClosed: !1
            }), sF && (0, qF.jsx)(gF, {
              noneSold: jF ? TF : null,
              startOnCores: xF,
              loadingLevels: null !== (aF = null === SF || void 0 === SF ? void 0 : SF.levels) && void 0 !== aF ? aF : []
            }), jF && !sF && TF, (SF || tF.freeCores > 0) && !YF && (0, qF.jsx)(cF, {
              whereToLook: tF.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10028: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(1469);

    function VF(FF, LF, yF) {
      const VF = (0, EF.q)(FF, LF),
        UF = yF.map((FF => {
          let {
            membershipName: LF,
            game: yF
          } = FF;
          return null === yF ? LF : (0, EF.A)(VF, "memberCores:membershipInGame", {
            membership: LF,
            game: yF.name
          })
        }));
      return new Intl.ListFormat(VF, {
        type: "conjunction"
      }).format(UF)
    }
  },
  9932: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    var EF = yF(70),
      VF = yF(2014),
      UF = yF(2639),
      ZF = yF(1309);

    function pF() {
      const FF = (0, VF.l)();
      (0, EF.useEffect)((() => {
        UF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), ZF.e.close({
          gameState: "landingPage"
        })
      }), [FF.key])
    }
  },
  9923: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF
    });
    var EF = yF(725),
      VF = yF(2001),
      UF = yF(7023),
      ZF = yF(9932),
      pF = yF(1374);

    function uF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const LF = (0, VF.useNavigatePreserveSearch)(),
        {
          userContext: yF
        } = (0, pF.e)();
      (0, ZF.d)();
      const uF = () => {
        const UF = (0, VF.getPreviousLocation)();
        null !== FF ? LF(UF === FF ? -1 : FF) : null === UF || UF.startsWith("/play") ? LF((0, EF.g)({
          name: yF.getPlayerName()
        })) : LF(-1)
      };
      return (0, UF.b)(uF), uF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);