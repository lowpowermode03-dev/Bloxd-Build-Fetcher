export const id = 185;
export const ids = [185];
export const modules = {
  10994: (CC, FC, zC) => {
    function IC(CC, FC) {
      return CC.active.reduce(((CC, FC) => CC + FC.cores), FC)
    }

    function wC(CC, FC, zC) {
      const wC = FC - CC.freeCores;
      if (wC <= 0) return null;
      const cC = IC(CC, FC);
      if (CC.ownedCores < FC) return {
        shortBy: wC,
        kind: "ownTooFew",
        owned: CC.ownedCores,
        delegated: cC - FC,
        upgradeTo: cC
      };
      const gC = cC - CC.ownedCores;
      let yC = 0;
      const kC = [],
        GC = [];
      for (const IC of CC.active) IC.unlocked || IC.lockedUntil <= zC ? (yC += IC.cores, kC.push(IC)) : GC.push(IC);
      if (yC >= gC) return {
        shortBy: wC,
        kind: "freeable",
        upgradeTo: cC
      };
      GC.sort(((CC, FC) => CC.lockedUntil - FC.lockedUntil));
      let vC = zC;
      for (const IC of GC) {
        if (yC >= gC && IC.lockedUntil > vC) break;
        vC = IC.lockedUntil, kC.push(IC), yC += IC.cores
      }
      kC.sort(((CC, FC) => FC.cores - CC.cores));
      const pC = [];
      let nC = 0,
        MC = 0;
      for (const [IC, tC] of kC.entries()) {
        if (nC >= gC) break;
        pC.push(tC), nC += tC.cores, MC = IC
      }
      const NC = pC[pC.length - 1],
        iC = kC.findLast(((CC, FC) => FC > MC && nC - NC.cores + CC.cores >= gC));
      return void 0 !== iC && (pC[pC.length - 1] = iC), {
        shortBy: wC,
        kind: "locked",
        until: vC,
        toEnd: pC,
        upgradeTo: cC
      }
    }

    function cC(CC, FC) {
      return FC && "ownTooFew" === (null === CC || void 0 === CC ? void 0 : CC.kind) && 0 === CC.owned && 0 === CC.delegated
    }

    function gC(CC) {
      return "ownTooFew" === CC.kind && 0 === CC.owned && CC.delegated > 0
    }
    zC.d(FC, {
      c: () => wC,
      e: () => gC,
      h: () => IC,
      l: () => cC
    })
  },
  10950: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => LC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(8065),
      gC = zC(81),
      yC = zC(10954),
      kC = zC(10961),
      GC = zC(10967),
      vC = zC(10975),
      pC = zC(8070),
      nC = zC(1598),
      MC = zC(1918),
      NC = zC(2009),
      iC = zC(10981),
      tC = zC(1992),
      JC = zC(8140),
      fC = zC(1473),
      UC = zC(5759),
      SC = zC(10988),
      PC = zC(10994),
      WC = zC(11001),
      VC = zC(11003),
      aC = zC(11015),
      HC = zC(5845),
      RC = zC(6010),
      OC = zC(11024),
      bC = zC(1449);

    function xC(CC) {
      let {
        noneSold: FC,
        startOnCores: zC,
        loadingLevels: IC
      } = CC;
      const {
        t: wC
      } = (0, nC.D)(), {
        plans: cC,
        loadFailed: gC,
        retry: yC,
        purchaseUnderWay: kC,
        subscribeHeld: vC,
        notice: pC,
        subscribePlan: MC
      } = (0, GC.b)(HC.c);
      return gC ? (0, bC.jsx)(OC.d, {
        retry: yC
      }) : 0 === (null === cC || void 0 === cC ? void 0 : cC.length) ? FC : null === cC && 0 === IC.length ? null === FC ? null : (0, bC.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, bC.jsx)(NC.b, {})
      }) : (0, bC.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, bC.jsx)("div", {
          className: "MemberCoresNote",
          children: wC("memberCores:getNote")
        }), (0, bC.jsx)(OC.b, {
          plans: cC,
          loadingLevels: IC,
          actionLabel: CC => wC("payments:subscribe", {
            price: CC
          }),
          busy: kC,
          paymentPending: vC,
          notice: pC,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: zC,
          onChoose: CC => {
            MC(CC, "memberCores")
          }
        }), (0, bC.jsx)(RC.d, {})]
      })
    }
    var ZC = zC(2883),
      EC = zC(10963),
      QC = zC(5993),
      DC = zC(1874),
      uC = zC(3168),
      qC = zC(11010),
      dC = zC(11026);
    async function hC(CC, FC, zC, IC, wC) {
      const cC = (0, ZC.E)(CC.cores),
        gC = (0, ZC.E)(FC),
        yC = zC.length > 0,
        kC = 1 === zC.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
        GC = (0, QC.g)(((CC, FC) => (0, nC.x)(IC, CC, FC)), CC.pkg, "long");
      return !0 === await DC.NotificationProvider.showPromptPopup({
        title: "memberCores:moveTitle",
        subtitle: yC ? kC : "memberCores:moveKeeps",
        textOpts: {
          title: {
            cores: cC,
            date: (0, qC.d)(IC, "memberCores:moveTitle", wC)
          },
          subtitle: yC ? {
            owned: gC,
            cores: cC,
            price: GC,
            memberships: (0, dC.c)(IC, kC, zC)
          } : {
            owned: gC,
            cores: cC,
            price: GC
          },
          confirmText: {
            cores: cC
          },
          cancelText: {
            cores: gC
          }
        },
        confirmText: "memberCores:moveConfirm",
        confirmTooltip: "",
        cancelText: "memberCores:keepPlan",
        cancelTooltip: "",
        tone: yC ? "destructive" : "neutral",
        unlockPointerKey: "memberCoresRenewalMove"
      }).getResult()
    }

    function TC(CC) {
      let {
        management: FC,
        renewalMoves: zC,
        ownedCores: IC,
        delegations: wC
      } = CC;
      const {
        t: cC,
        selectedLanguage: yC
      } = (0, nC.D)(), [vC, pC] = (0, gC.useState)(!1), {
        plans: MC,
        loadFailed: NC,
        retry: iC
      } = (0, GC.b)(HC.c), {
        subscription: tC,
        levels: JC,
        movingTo: fC
      } = zC, {
        busy: UC,
        change: SC
      } = FC, PC = CC => (0, qC.d)(yC.code, CC, tC.info.currentPeriodEnd), WC = null === MC ? null : (0, kC.e)(MC, JC), VC = JC.every((CC => CC < IC)), aC = tC.actions.planChangedToday;
      return (0, bC.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== fC && (0, bC.jsxs)("div", {
          className: "MemberCoresNote",
          children: [cC("memberCores:movingTo", {
            cores: (0, ZC.E)(fC),
            date: PC("memberCores:movingTo")
          }), tC.actions.cancelChangeAtRenewal && (0, bC.jsxs)(bC.Fragment, {
            children: [" ", (0, bC.jsx)(uC.b, {
              disabled: UC,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                SC({
                  changeAtRenewalTo: null
                })
              },
              children: cC("memberCores:keepPlan", {
                cores: (0, ZC.E)(IC)
              })
            })]
          })]
        }), !vC && JC.length > 0 && 0 !== (null === WC || void 0 === WC ? void 0 : WC.length) && (0, bC.jsx)(uC.b, {
          className: "MemberCoresRenewalLink",
          disabled: UC || aC,
          onClick: () => {
            pC(!0)
          },
          children: VC ? cC("memberCores:moveDown") : cC("memberCores:changeAtRenewal", {
            date: PC("memberCores:changeAtRenewal")
          })
        }), vC && NC && (0, bC.jsx)(OC.d, {
          retry: iC
        }), vC && !NC && (0, bC.jsx)(OC.b, {
          plans: WC,
          loadingLevels: JC,
          actionLabel: () => cC("memberCores:moveOn", {
            date: PC("memberCores:moveOn")
          }),
          busy: UC,
          notice: null,
          closed: aC,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...JC),
          onChoose: CC => {
            SC({
              changeAtRenewalTo: CC.pkg.productId
            }, (() => hC(CC, IC, (0, EC.b)(wC, CC.cores), yC.code, tC.info.currentPeriodEnd))).then((CC => {
              pC(CC)
            }))
          }
        })]
      })
    }
    var BC = zC(11034),
      XC = zC(6418);

    function mC(CC) {
      var FC;
      let {
        whereToLook: zC
      } = CC;
      const {
        t: IC
      } = (0, nC.D)(), wC = null !== (FC = (0, WC.d)()) && void 0 !== FC ? FC : [];
      return 0 !== wC.length || zC ? (0, bC.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === wC.length && (0, bC.jsx)("div", {
          className: "MemberCoresNote",
          children: IC("memberCores:emptyNote")
        }), wC.length > 0 && (0, bC.jsxs)(bC.Fragment, {
          children: [(0, bC.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: IC("memberCores:storePitch")
          }), (0, bC.jsx)(SC.e, {
            games: wC,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function LC() {
      var CC, FC, zC, IC, SC;
      const {
        t: HC
      } = (0, nC.D)(), {
        isUserContextUpdating: RC
      } = (0, fC.d)(), {
        data: OC,
        failed: ZC
      } = (0, yC.h)(), EC = (0, vC.g)(kC.m, !0), QC = (0, GC.j)(EC), DC = (0, GC.f)(EC), uC = (0, XC.e)(), qC = (0, JC.d)(null !== (CC = null === uC || void 0 === uC ? void 0 : uC.gamePath) && void 0 !== CC ? CC : null), [dC, hC] = (0, gC.useState)(!1), LC = null !== (FC = null === OC || void 0 === OC ? void 0 : OC.active) && void 0 !== FC ? FC : [], lC = (0, kC.j)(EC.subscription, null !== (zC = null === DC || void 0 === DC ? void 0 : DC.movingTo) && void 0 !== zC ? zC : null, LC), eC = EC.loaded && null === EC.subscription, sC = (0, WC.e)(eC), jC = (0, yC.e)(OC, EC), KC = null === OC && (!ZC || RC), YC = null !== OC && 0 === OC.ownedCores && 0 === LC.length, rC = null !== uC && null !== OC && OC.freeCores >= uC.cores, AC = null === uC || null === OC ? 0 : (0, PC.h)(OC, uC.cores), oC = (0, bC.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, bC.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: HC("memberCores:noCores")
        })
      });
      return (0, bC.jsxs)("div", {
        className: wC()("MemberCoresPage", (0, cC.l)()),
        children: [(0, bC.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, bC.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${pC})`
            }
          })
        }), (0, bC.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, bC.jsx)(tC.d, {
            padBack: !0,
            onClick: qC,
            children: (0, XC.c)()
          })
        }), (0, bC.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, bC.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: HC("memberCores:title")
          }), KC && (0, bC.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, bC.jsx)(NC.b, {})
          }), null === OC && !KC && (0, bC.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, bC.jsx)(MC.d, {
              name: "face-dizzy"
            }), (0, bC.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: HC("memberCores:loadFailed")
            }), (0, bC.jsx)(tC.h, {
              className: "MemberCoresButton",
              loading: dC,
              onClick: () => {
                hC(!0), yC.d.refresh().finally((() => {
                  hC(!1)
                }))
              },
              children: HC("general:tryAgain")
            })]
          }), null !== OC && (0, bC.jsxs)(bC.Fragment, {
            children: [(OC.ownedCores > 0 || null !== EC.subscription || EC.loadFailed) && (0, bC.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [OC.ownedCores > 0 && (0, bC.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, bC.jsx)(aC.c, {
                  mine: OC,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, bC.jsx)(iC.b, {
                management: EC,
                backsMemberships: LC.length > 0
              }), (null === (IC = null !== DC && void 0 !== DC ? DC : QC) || void 0 === IC ? void 0 : IC.subscription.actions.planChangedToday) && (0, bC.jsx)("div", {
                className: "MemberCoresNote",
                children: HC(UC.f)
              })]
            }), rC && (0, bC.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, bC.jsx)(tC.q, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: uC.sku
                },
                onClick: qC,
                children: HC("memberCores:backToGame", {
                  game: uC.gameName
                })
              }), (0, bC.jsx)("div", {
                className: "MemberCoresNote",
                children: HC("memberCores:joinOnReturn", {
                  membership: uC.membership
                })
              })]
            }), null !== DC && (0, bC.jsx)(TC, {
              management: EC,
              renewalMoves: DC,
              ownedCores: OC.ownedCores,
              delegations: LC
            }), LC.length > 0 && (0, bC.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, bC.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: HC("memberCores:memberships")
              }), jC && (0, bC.jsx)("div", {
                className: "MemberCoresNote",
                children: HC("memberCores:coresEnded")
              }), (0, bC.jsx)("div", {
                className: "MemberCoresList",
                children: LC.map((CC => {
                  var FC;
                  return (0, bC.jsx)(VC.e, {
                    delegation: CC,
                    endsAt: null !== (FC = lC.get(CC.delegationId)) && void 0 !== FC ? FC : null
                  }, CC.delegationId)
                }))
              })]
            }), null !== QC && (0, bC.jsx)(BC.c, {
              upgrading: QC,
              startOnCores: AC,
              saysWhyClosed: !1
            }), eC && (0, bC.jsx)(xC, {
              noneSold: YC ? oC : null,
              startOnCores: AC,
              loadingLevels: null !== (SC = null === sC || void 0 === sC ? void 0 : sC.levels) && void 0 !== SC ? SC : []
            }), YC && !eC && oC, (sC || OC.freeCores > 0) && !rC && (0, bC.jsx)(mC, {
              whereToLook: OC.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  11026: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(1598);

    function wC(CC, FC, zC) {
      const wC = (0, IC.q)(CC, FC),
        cC = zC.map((CC => {
          let {
            membershipName: FC,
            game: zC
          } = CC;
          return null === zC ? FC : (0, IC.x)(wC, "memberCores:membershipInGame", {
            membership: FC,
            game: zC.name
          })
        }));
      return new Intl.ListFormat(wC, {
        type: "conjunction"
      }).format(cC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);