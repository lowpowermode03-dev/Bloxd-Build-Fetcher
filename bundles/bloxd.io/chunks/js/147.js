export const id = 147;
export const ids = [147];
export const modules = {
  10760: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return mm.active.reduce(((mm, Hm) => mm + Hm.cores), Hm)
    }

    function xm(mm, Hm, Um) {
      const xm = Hm - mm.freeCores;
      if (xm <= 0) return null;
      const Am = dm(mm, Hm);
      if (mm.ownedCores < Hm) return {
        shortBy: xm,
        kind: "ownTooFew",
        owned: mm.ownedCores,
        delegated: Am - Hm,
        upgradeTo: Am
      };
      const Dm = Am - mm.ownedCores;
      let Bm = 0;
      const Pm = [],
        Lm = [];
      for (const dm of mm.active) dm.unlocked || dm.lockedUntil <= Um ? (Bm += dm.cores, Pm.push(dm)) : Lm.push(dm);
      if (Bm >= Dm) return {
        shortBy: xm,
        kind: "freeable",
        upgradeTo: Am
      };
      Lm.sort(((mm, Hm) => mm.lockedUntil - Hm.lockedUntil));
      let Fm = Um;
      for (const dm of Lm) {
        if (Bm >= Dm && dm.lockedUntil > Fm) break;
        Fm = dm.lockedUntil, Pm.push(dm), Bm += dm.cores
      }
      Pm.sort(((mm, Hm) => Hm.cores - mm.cores));
      const hm = [];
      let bm = 0,
        am = 0;
      for (const [dm, lm] of Pm.entries()) {
        if (bm >= Dm) break;
        hm.push(lm), bm += lm.cores, am = dm
      }
      const km = hm[hm.length - 1],
        Rm = Pm.findLast(((mm, Hm) => Hm > am && bm - km.cores + mm.cores >= Dm));
      return void 0 !== Rm && (hm[hm.length - 1] = Rm), {
        shortBy: xm,
        kind: "locked",
        until: Fm,
        toEnd: hm,
        upgradeTo: Am
      }
    }

    function Am(mm, Hm) {
      return Hm && "ownTooFew" === (null === mm || void 0 === mm ? void 0 : mm.kind) && 0 === mm.owned && 0 === mm.delegated
    }

    function Dm(mm) {
      return "ownTooFew" === mm.kind && 0 === mm.owned && mm.delegated > 0
    }
    Um.d(Hm, {
      b: () => xm,
      f: () => Dm,
      j: () => dm,
      k: () => Am
    })
  },
  10723: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => gm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(7897),
      Dm = Um(50),
      Bm = Um(10725),
      Pm = Um(10733),
      Lm = Um(10738),
      Fm = Um(10740),
      hm = Um(7903),
      bm = Um(1471),
      am = Um(1844),
      km = Um(1957),
      Rm = Um(10747),
      lm = Um(1946),
      Im = Um(7958),
      Nm = Um(1376),
      sm = Um(5530),
      pm = Um(10756),
      Mm = Um(10760),
      Km = Um(10765),
      Qm = Um(10771),
      qm = Um(10778),
      cm = Um(5626),
      Xm = Um(10786),
      tm = Um(1361);

    function jm(mm) {
      let {
        noneSold: Hm,
        startOnCores: Um,
        loadingLevels: dm
      } = mm;
      const {
        t: xm
      } = (0, bm.I)(), {
        plans: Am,
        loadFailed: Dm,
        retry: Bm,
        purchaseUnderWay: Pm,
        subscribeHeld: Fm,
        notice: hm,
        subscribePlan: am
      } = (0, Lm.c)(cm.e);
      return Dm ? (0, tm.jsx)(Xm.e, {
        retry: Bm
      }) : 0 === (null === Am || void 0 === Am ? void 0 : Am.length) ? Hm : null === Am && 0 === dm.length ? null === Hm ? null : (0, tm.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, tm.jsx)(km.e, {})
      }) : (0, tm.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, tm.jsx)("div", {
          className: "MemberCoresNote",
          children: xm("memberCores:getNote")
        }), (0, tm.jsx)(Xm.c, {
          plans: Am,
          loadingLevels: dm,
          actionLabel: mm => xm("payments:subscribe", {
            price: mm
          }),
          busy: Pm,
          paymentPending: Fm,
          notice: hm,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: Um,
          onChoose: mm => {
            am(mm, "memberCores")
          }
        })]
      })
    }
    var Zm = Um(2838),
      Cm = Um(10736),
      nm = Um(5790),
      om = Um(1814),
      zm = Um(3097),
      Jm = Um(10775),
      um = Um(10792);

    function Tm(mm) {
      let {
        management: Hm,
        renewalMoves: Um,
        ownedCores: dm,
        delegations: xm
      } = mm;
      const {
        t: Am,
        selectedLanguage: Bm
      } = (0, bm.I)(), [Fm, hm] = (0, Dm.useState)(!1), {
        plans: am,
        loadFailed: km,
        retry: Rm
      } = (0, Lm.c)(cm.e), {
        subscription: lm,
        levels: Im,
        movingTo: Nm
      } = Um, {
        busy: sm,
        change: pm
      } = Hm, Mm = mm => (0, Jm.e)(Bm.code, mm, lm.info.currentPeriodEnd), Km = null === am ? null : (0, Pm.h)(am, Im), Qm = Im.every((mm => mm < dm)), qm = lm.actions.planChangedToday;
      return (0, tm.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== Nm && (0, tm.jsxs)("div", {
          className: "MemberCoresNote",
          children: [Am("memberCores:movingTo", {
            cores: (0, Zm.N)(Nm),
            date: Mm("memberCores:movingTo")
          }), lm.actions.cancelChangeAtRenewal && (0, tm.jsxs)(tm.Fragment, {
            children: [" ", (0, tm.jsx)(zm.b, {
              disabled: sm,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                pm({
                  changeAtRenewalTo: null
                })
              },
              children: Am("memberCores:keepPlan", {
                cores: (0, Zm.N)(dm)
              })
            })]
          })]
        }), !Fm && Im.length > 0 && 0 !== (null === Km || void 0 === Km ? void 0 : Km.length) && (0, tm.jsx)(zm.b, {
          className: "MemberCoresRenewalLink",
          disabled: sm || qm,
          onClick: () => {
            hm(!0)
          },
          children: Qm ? Am("memberCores:moveDown") : Am("memberCores:changeAtRenewal", {
            date: Mm("memberCores:changeAtRenewal")
          })
        }), Fm && km && (0, tm.jsx)(Xm.e, {
          retry: Rm
        }), Fm && !km && (0, tm.jsx)(Xm.c, {
          plans: Km,
          loadingLevels: Im,
          actionLabel: () => Am("memberCores:moveOn", {
            date: Mm("memberCores:moveOn")
          }),
          busy: sm,
          notice: null,
          closed: qm,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...Im),
          onChoose: mm => {
            pm({
              changeAtRenewalTo: mm.pkg.productId
            }, (() => async function(mm, Hm, Um, dm, xm) {
              const Am = (0, Zm.N)(mm.cores),
                Dm = (0, Zm.N)(Hm),
                Bm = Um.length > 0,
                Pm = 1 === Um.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                Lm = (0, nm.e)(((mm, Hm) => (0, bm.F)(dm, mm, Hm)), mm.pkg, "long");
              return !0 === await om.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: Bm ? Pm : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: Am,
                    date: (0, Jm.e)(dm, "memberCores:moveTitle", xm)
                  },
                  subtitle: Bm ? {
                    owned: Dm,
                    cores: Am,
                    price: Lm,
                    memberships: (0, um.d)(dm, Pm, Um)
                  } : {
                    owned: Dm,
                    cores: Am,
                    price: Lm
                  },
                  confirmText: {
                    cores: Am
                  },
                  cancelText: {
                    cores: Dm
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: Bm ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(mm, dm, (0, Cm.b)(xm, mm.cores), Bm.code, lm.info.currentPeriodEnd))).then((mm => {
              hm(mm)
            }))
          }
        })]
      })
    }
    var em = Um(10797),
      Sm = Um(6234);

    function rm(mm) {
      var Hm;
      let {
        whereToLook: Um
      } = mm;
      const {
        t: dm
      } = (0, bm.I)(), xm = null !== (Hm = (0, Km.g)()) && void 0 !== Hm ? Hm : [];
      return 0 !== xm.length || Um ? (0, tm.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === xm.length && (0, tm.jsx)("div", {
          className: "MemberCoresNote",
          children: dm("memberCores:emptyNote")
        }), xm.length > 0 && (0, tm.jsxs)(tm.Fragment, {
          children: [(0, tm.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: dm("memberCores:storePitch")
          }), (0, tm.jsx)(pm.e, {
            games: xm,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function gm() {
      var mm, Hm, Um, dm, pm;
      const {
        t: cm
      } = (0, bm.I)(), {
        isUserContextUpdating: Xm
      } = (0, Nm.e)(), {
        data: Zm,
        failed: Cm
      } = (0, Bm.g)(), nm = (0, Fm.g)(Pm.p, !0), om = (0, Lm.h)(nm), zm = (0, Lm.g)(nm), Jm = (0, Sm.g)(), um = (0, Im.h)(null !== (mm = null === Jm || void 0 === Jm ? void 0 : Jm.gamePath) && void 0 !== mm ? mm : null), [gm, ym] = (0, Dm.useState)(!1), Em = null !== (Hm = null === Zm || void 0 === Zm ? void 0 : Zm.active) && void 0 !== Hm ? Hm : [], Vm = (0, Pm.n)(nm.subscription, null !== (Um = null === zm || void 0 === zm ? void 0 : zm.movingTo) && void 0 !== Um ? Um : null, Em), Wm = nm.loaded && null === nm.subscription, Om = (0, Km.i)(Wm), fm = (0, Bm.e)(Zm, nm), Gm = null === Zm && (!Cm || Xm), wm = null !== Zm && 0 === Zm.ownedCores && 0 === Em.length, Ym = null !== Jm && null !== Zm && Zm.freeCores >= Jm.cores, im = null === Jm || null === Zm ? 0 : (0, Mm.j)(Zm, Jm.cores), mH = (0, tm.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, tm.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: cm("memberCores:noCores")
        })
      });
      return (0, tm.jsxs)("div", {
        className: xm()("MemberCoresPage", (0, Am.k)()),
        children: [(0, tm.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, tm.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${hm})`
            }
          })
        }), (0, tm.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, tm.jsx)(lm.b, {
            onClick: um,
            children: (0, Sm.e)()
          })
        }), (0, tm.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, tm.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: cm("memberCores:title")
          }), Gm && (0, tm.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, tm.jsx)(km.e, {})
          }), null === Zm && !Gm && (0, tm.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, tm.jsx)(am.d, {
              name: "face-dizzy"
            }), (0, tm.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: cm("memberCores:loadFailed")
            }), (0, tm.jsx)(lm.d, {
              className: "MemberCoresButton",
              loading: gm,
              onClick: () => {
                ym(!0), Bm.d.refresh().finally((() => {
                  ym(!1)
                }))
              },
              children: cm("general:tryAgain")
            })]
          }), null !== Zm && (0, tm.jsxs)(tm.Fragment, {
            children: [(Zm.ownedCores > 0 || null !== nm.subscription || nm.loadFailed) && (0, tm.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [Zm.ownedCores > 0 && (0, tm.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, tm.jsx)(qm.b, {
                  mine: Zm,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, tm.jsx)(Rm.e, {
                management: nm,
                backsMemberships: Em.length > 0
              }), (null === (dm = null !== zm && void 0 !== zm ? zm : om) || void 0 === dm ? void 0 : dm.subscription.actions.planChangedToday) && (0, tm.jsx)("div", {
                className: "MemberCoresNote",
                children: cm(sm.g)
              })]
            }), Ym && (0, tm.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, tm.jsx)(lm.h, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: Jm.sku
                },
                onClick: um,
                children: cm("memberCores:backToGame", {
                  game: Jm.gameName
                })
              }), (0, tm.jsx)("div", {
                className: "MemberCoresNote",
                children: cm("memberCores:joinOnReturn", {
                  membership: Jm.membership
                })
              })]
            }), null !== zm && (0, tm.jsx)(Tm, {
              management: nm,
              renewalMoves: zm,
              ownedCores: Zm.ownedCores,
              delegations: Em
            }), Em.length > 0 && (0, tm.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, tm.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: cm("memberCores:memberships")
              }), fm && (0, tm.jsx)("div", {
                className: "MemberCoresNote",
                children: cm("memberCores:coresEnded")
              }), (0, tm.jsx)("div", {
                className: "MemberCoresList",
                children: Em.map((mm => {
                  var Hm;
                  return (0, tm.jsx)(Qm.c, {
                    delegation: mm,
                    endsAt: null !== (Hm = Vm.get(mm.delegationId)) && void 0 !== Hm ? Hm : null
                  }, mm.delegationId)
                }))
              })]
            }), null !== om && (0, tm.jsx)(em.e, {
              upgrading: om,
              startOnCores: im,
              saysWhyClosed: !1
            }), Wm && (0, tm.jsx)(jm, {
              noneSold: wm ? mH : null,
              startOnCores: im,
              loadingLevels: null !== (pm = null === Om || void 0 === Om ? void 0 : Om.levels) && void 0 !== pm ? pm : []
            }), wm && !Wm && mH, (Om || Zm.freeCores > 0) && !Ym && (0, tm.jsx)(rm, {
              whereToLook: Zm.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10792: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(1471);

    function xm(mm, Hm, Um) {
      const xm = (0, dm.s)(mm, Hm),
        Am = Um.map((mm => {
          let {
            membershipName: Hm,
            game: Um
          } = mm;
          return null === Um ? Hm : (0, dm.F)(xm, "memberCores:membershipInGame", {
            membership: Hm,
            game: Um.name
          })
        }));
      return new Intl.ListFormat(xm, {
        type: "conjunction"
      }).format(Am)
    }
  },
  8672: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1844),
      Dm = Um(1957),
      Bm = Um(5891),
      Pm = Um(843),
      Lm = Um(5862),
      Fm = Um(7144),
      hm = Um(1361);

    function bm(mm) {
      let {
        game: Hm,
        defer: Um = !1
      } = mm;
      const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bm = (0, Lm.g)(Hm, dm),
        am = (0, Bm.e)(bm, {
          defer: Um
        }),
        km = void 0 !== am.blurhash;
      return (0, hm.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
          loaderType: "Secondary"
        }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
          className: xm()("SchematicImage", Fm.k, {
            SchematicImageFadeIn: am.fadeIn && !km
          }),
          style: (0, Fm.g)(am),
          children: (0, hm.jsx)(Fm.e, {
            image: am
          })
        }), am.failed && (0, hm.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hm.jsx)(Am.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);