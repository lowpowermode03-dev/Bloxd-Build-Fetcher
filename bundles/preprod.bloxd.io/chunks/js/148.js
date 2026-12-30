export const id = 148;
export const ids = [148];
export const modules = {
  10742: (mm, xm, Qm) => {
    function am(mm, xm) {
      return mm.active.reduce(((mm, xm) => mm + xm.cores), xm)
    }

    function Xm(mm, xm, Qm) {
      const Xm = xm - mm.freeCores;
      if (Xm <= 0) return null;
      const Om = am(mm, xm);
      if (mm.ownedCores < xm) return {
        shortBy: Xm,
        kind: "ownTooFew",
        owned: mm.ownedCores,
        delegated: Om - xm,
        upgradeTo: Om
      };
      const nm = Om - mm.ownedCores;
      let gm = 0;
      const Ym = [],
        cm = [];
      for (const am of mm.active) am.unlocked || am.lockedUntil <= Qm ? (gm += am.cores, Ym.push(am)) : cm.push(am);
      if (gm >= nm) return {
        shortBy: Xm,
        kind: "freeable",
        upgradeTo: Om
      };
      cm.sort(((mm, xm) => mm.lockedUntil - xm.lockedUntil));
      let Km = Qm;
      for (const am of cm) {
        if (gm >= nm && am.lockedUntil > Km) break;
        Km = am.lockedUntil, Ym.push(am), gm += am.cores
      }
      Ym.sort(((mm, xm) => xm.cores - mm.cores));
      const ym = [];
      let em = 0,
        Fm = 0;
      for (const [am, Dm] of Ym.entries()) {
        if (em >= nm) break;
        ym.push(Dm), em += Dm.cores, Fm = am
      }
      const bm = ym[ym.length - 1],
        Vm = Ym.findLast(((mm, xm) => xm > Fm && em - bm.cores + mm.cores >= nm));
      return void 0 !== Vm && (ym[ym.length - 1] = Vm), {
        shortBy: Xm,
        kind: "locked",
        until: Km,
        toEnd: ym,
        upgradeTo: Om
      }
    }

    function Om(mm, xm) {
      return xm && "ownTooFew" === (null === mm || void 0 === mm ? void 0 : mm.kind) && 0 === mm.owned && 0 === mm.delegated
    }

    function nm(mm) {
      return "ownTooFew" === mm.kind && 0 === mm.owned && mm.delegated > 0
    }
    Qm.d(xm, {
      d: () => Xm,
      h: () => nm,
      l: () => am,
      m: () => Om
    })
  },
  10702: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => lm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(7907),
      nm = Qm(54),
      gm = Qm(10707),
      Ym = Qm(10712),
      cm = Qm(10719),
      Km = Qm(10725),
      ym = Qm(7912),
      em = Qm(1469),
      Fm = Qm(1835),
      bm = Qm(1949),
      Vm = Qm(10729),
      Dm = Qm(1934),
      um = Qm(7978),
      Pm = Qm(1394),
      tm = Qm(5737),
      Jm = Qm(10734),
      Am = Qm(10742),
      Zm = Qm(10749),
      km = Qm(10753),
      om = Qm(10766),
      Sm = Qm(5811),
      Tm = Qm(10768),
      rm = Qm(1375);

    function dm(mm) {
      let {
        noneSold: xm,
        startOnCores: Qm,
        loadingLevels: am
      } = mm;
      const {
        t: Xm
      } = (0, em.A)(), {
        plans: Om,
        loadFailed: nm,
        retry: gm,
        purchaseUnderWay: Ym,
        subscribeHeld: Km,
        notice: ym,
        subscribePlan: Fm
      } = (0, cm.b)(Sm.c);
      return nm ? (0, rm.jsx)(Tm.f, {
        retry: gm
      }) : 0 === (null === Om || void 0 === Om ? void 0 : Om.length) ? xm : null === Om && 0 === am.length ? null === xm ? null : (0, rm.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, rm.jsx)(bm.c, {})
      }) : (0, rm.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, rm.jsx)("div", {
          className: "MemberCoresNote",
          children: Xm("memberCores:getNote")
        }), (0, rm.jsx)(Tm.d, {
          plans: Om,
          loadingLevels: am,
          actionLabel: mm => Xm("payments:subscribe", {
            price: mm
          }),
          busy: Ym,
          paymentPending: Km,
          notice: ym,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: Qm,
          onChoose: mm => {
            Fm(mm, "memberCores")
          }
        })]
      })
    }
    var sm = Qm(2833),
      Gm = Qm(10716),
      fm = Qm(5942),
      hm = Qm(1805),
      Um = Qm(3062),
      Nm = Qm(10760),
      wm = Qm(10770);

    function Im(mm) {
      let {
        management: xm,
        renewalMoves: Qm,
        ownedCores: am,
        delegations: Xm
      } = mm;
      const {
        t: Om,
        selectedLanguage: gm
      } = (0, em.A)(), [Km, ym] = (0, nm.useState)(!1), {
        plans: Fm,
        loadFailed: bm,
        retry: Vm
      } = (0, cm.b)(Sm.c), {
        subscription: Dm,
        levels: um,
        movingTo: Pm
      } = Qm, {
        busy: tm,
        change: Jm
      } = xm, Am = mm => (0, Nm.d)(gm.code, mm, Dm.info.currentPeriodEnd), Zm = null === Fm ? null : (0, Ym.f)(Fm, um), km = um.every((mm => mm < am)), om = Dm.actions.planChangedToday;
      return (0, rm.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== Pm && (0, rm.jsxs)("div", {
          className: "MemberCoresNote",
          children: [Om("memberCores:movingTo", {
            cores: (0, sm.L)(Pm),
            date: Am("memberCores:movingTo")
          }), Dm.actions.cancelChangeAtRenewal && (0, rm.jsxs)(rm.Fragment, {
            children: [" ", (0, rm.jsx)(Um.e, {
              disabled: tm,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                Jm({
                  changeAtRenewalTo: null
                })
              },
              children: Om("memberCores:keepPlan", {
                cores: (0, sm.L)(am)
              })
            })]
          })]
        }), !Km && um.length > 0 && 0 !== (null === Zm || void 0 === Zm ? void 0 : Zm.length) && (0, rm.jsx)(Um.e, {
          className: "MemberCoresRenewalLink",
          disabled: tm || om,
          onClick: () => {
            ym(!0)
          },
          children: km ? Om("memberCores:moveDown") : Om("memberCores:changeAtRenewal", {
            date: Am("memberCores:changeAtRenewal")
          })
        }), Km && bm && (0, rm.jsx)(Tm.f, {
          retry: Vm
        }), Km && !bm && (0, rm.jsx)(Tm.d, {
          plans: Zm,
          loadingLevels: um,
          actionLabel: () => Om("memberCores:moveOn", {
            date: Am("memberCores:moveOn")
          }),
          busy: tm,
          notice: null,
          closed: om,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...um),
          onChoose: mm => {
            Jm({
              changeAtRenewalTo: mm.pkg.productId
            }, (() => async function(mm, xm, Qm, am, Xm) {
              const Om = (0, sm.L)(mm.cores),
                nm = (0, sm.L)(xm),
                gm = Qm.length > 0,
                Ym = 1 === Qm.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                cm = (0, fm.f)(((mm, xm) => (0, em.u)(am, mm, xm)), mm.pkg, "long");
              return !0 === await hm.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: gm ? Ym : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: Om,
                    date: (0, Nm.d)(am, "memberCores:moveTitle", Xm)
                  },
                  subtitle: gm ? {
                    owned: nm,
                    cores: Om,
                    price: cm,
                    memberships: (0, wm.c)(am, Ym, Qm)
                  } : {
                    owned: nm,
                    cores: Om,
                    price: cm
                  },
                  confirmText: {
                    cores: Om
                  },
                  cancelText: {
                    cores: nm
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: gm ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(mm, am, (0, Gm.b)(Xm, mm.cores), gm.code, Dm.info.currentPeriodEnd))).then((mm => {
              ym(mm)
            }))
          }
        })]
      })
    }
    var Em = Qm(10778),
      Bm = Qm(6334);

    function pm(mm) {
      var xm;
      let {
        whereToLook: Qm
      } = mm;
      const {
        t: am
      } = (0, em.A)(), Xm = null !== (xm = (0, Zm.g)()) && void 0 !== xm ? xm : [];
      return 0 !== Xm.length || Qm ? (0, rm.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === Xm.length && (0, rm.jsx)("div", {
          className: "MemberCoresNote",
          children: am("memberCores:emptyNote")
        }), Xm.length > 0 && (0, rm.jsxs)(rm.Fragment, {
          children: [(0, rm.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: am("memberCores:storePitch")
          }), (0, rm.jsx)(Jm.c, {
            games: Xm,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function lm() {
      var mm, xm, Qm, am, Jm;
      const {
        t: Sm
      } = (0, em.A)(), {
        isUserContextUpdating: Tm
      } = (0, Pm.d)(), {
        data: sm,
        failed: Gm
      } = (0, gm.g)(), fm = (0, Km.f)(Ym.n, !0), hm = (0, cm.h)(fm), Um = (0, cm.f)(fm), Nm = (0, Bm.e)(), wm = (0, um.h)(null !== (mm = null === Nm || void 0 === Nm ? void 0 : Nm.gamePath) && void 0 !== mm ? mm : null), [lm, Mm] = (0, nm.useState)(!1), im = null !== (xm = null === sm || void 0 === sm ? void 0 : sm.active) && void 0 !== xm ? xm : [], Wm = (0, Ym.j)(fm.subscription, null !== (Qm = null === Um || void 0 === Um ? void 0 : Um.movingTo) && void 0 !== Qm ? Qm : null, im), jm = fm.loaded && null === fm.subscription, qm = (0, Zm.k)(jm), zm = (0, gm.c)(sm, fm), Lm = null === sm && (!Gm || Tm), Cm = null !== sm && 0 === sm.ownedCores && 0 === im.length, Rm = null !== Nm && null !== sm && sm.freeCores >= Nm.cores, Hm = null === Nm || null === sm ? 0 : (0, Am.l)(sm, Nm.cores), mx = (0, rm.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, rm.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: Sm("memberCores:noCores")
        })
      });
      return (0, rm.jsxs)("div", {
        className: Xm()("MemberCoresPage", (0, Om.o)()),
        children: [(0, rm.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, rm.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${ym})`
            }
          })
        }), (0, rm.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, rm.jsx)(Dm.e, {
            padBack: !0,
            onClick: wm,
            children: (0, Bm.d)()
          })
        }), (0, rm.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, rm.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: Sm("memberCores:title")
          }), Lm && (0, rm.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, rm.jsx)(bm.c, {})
          }), null === sm && !Lm && (0, rm.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, rm.jsx)(Fm.d, {
              name: "face-dizzy"
            }), (0, rm.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: Sm("memberCores:loadFailed")
            }), (0, rm.jsx)(Dm.f, {
              className: "MemberCoresButton",
              loading: lm,
              onClick: () => {
                Mm(!0), gm.b.refresh().finally((() => {
                  Mm(!1)
                }))
              },
              children: Sm("general:tryAgain")
            })]
          }), null !== sm && (0, rm.jsxs)(rm.Fragment, {
            children: [(sm.ownedCores > 0 || null !== fm.subscription || fm.loadFailed) && (0, rm.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [sm.ownedCores > 0 && (0, rm.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, rm.jsx)(om.c, {
                  mine: sm,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, rm.jsx)(Vm.c, {
                management: fm,
                backsMemberships: im.length > 0
              }), (null === (am = null !== Um && void 0 !== Um ? Um : hm) || void 0 === am ? void 0 : am.subscription.actions.planChangedToday) && (0, rm.jsx)("div", {
                className: "MemberCoresNote",
                children: Sm(tm.l)
              })]
            }), Rm && (0, rm.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, rm.jsx)(Dm.l, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: Nm.sku
                },
                onClick: wm,
                children: Sm("memberCores:backToGame", {
                  game: Nm.gameName
                })
              }), (0, rm.jsx)("div", {
                className: "MemberCoresNote",
                children: Sm("memberCores:joinOnReturn", {
                  membership: Nm.membership
                })
              })]
            }), null !== Um && (0, rm.jsx)(Im, {
              management: fm,
              renewalMoves: Um,
              ownedCores: sm.ownedCores,
              delegations: im
            }), im.length > 0 && (0, rm.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, rm.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: Sm("memberCores:memberships")
              }), zm && (0, rm.jsx)("div", {
                className: "MemberCoresNote",
                children: Sm("memberCores:coresEnded")
              }), (0, rm.jsx)("div", {
                className: "MemberCoresList",
                children: im.map((mm => {
                  var xm;
                  return (0, rm.jsx)(km.c, {
                    delegation: mm,
                    endsAt: null !== (xm = Wm.get(mm.delegationId)) && void 0 !== xm ? xm : null
                  }, mm.delegationId)
                }))
              })]
            }), null !== hm && (0, rm.jsx)(Em.d, {
              upgrading: hm,
              startOnCores: Hm,
              saysWhyClosed: !1
            }), jm && (0, rm.jsx)(dm, {
              noneSold: Cm ? mx : null,
              startOnCores: Hm,
              loadingLevels: null !== (Jm = null === qm || void 0 === qm ? void 0 : qm.levels) && void 0 !== Jm ? Jm : []
            }), Cm && !jm && mx, (qm || sm.freeCores > 0) && !Rm && (0, rm.jsx)(pm, {
              whereToLook: sm.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10770: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    var am = Qm(1469);

    function Xm(mm, xm, Qm) {
      const Xm = (0, am.n)(mm, xm),
        Om = Qm.map((mm => {
          let {
            membershipName: xm,
            game: Qm
          } = mm;
          return null === Qm ? xm : (0, am.u)(Xm, "memberCores:membershipInGame", {
            membership: xm,
            game: Qm.name
          })
        }));
      return new Intl.ListFormat(Xm, {
        type: "conjunction"
      }).format(Om)
    }
  },
  8632: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1835),
      nm = Qm(1949),
      gm = Qm(6055),
      Ym = Qm(822),
      cm = Qm(6025),
      Km = Qm(7164),
      ym = Qm(1375);

    function em(mm) {
      let {
        game: xm,
        defer: Qm = !1
      } = mm;
      const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
        em = (0, cm.f)(xm, am),
        Fm = (0, gm.c)(em, {
          defer: Qm
        }),
        bm = void 0 !== Fm.blurhash;
      return (0, ym.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
          loaderType: "Secondary"
        }), !Fm.failed && (null !== Fm.src || bm) && (0, ym.jsx)("div", {
          className: Xm()("SchematicImage", Km.j, {
            SchematicImageFadeIn: Fm.fadeIn && !bm
          }),
          style: (0, Km.g)(Fm),
          children: (0, ym.jsx)(Km.c, {
            image: Fm
          })
        }), Fm.failed && (0, ym.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ym.jsx)(Om.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);