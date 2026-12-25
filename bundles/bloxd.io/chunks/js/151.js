export const id = 151;
export const ids = [151];
export const modules = {
  10302: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return tt.active.reduce(((tt, rt) => tt + rt.cores), rt)
    }

    function St(tt, rt, Bt) {
      const St = rt - tt.freeCores;
      if (St <= 0) return null;
      const Nt = kt(tt, rt);
      if (tt.ownedCores < rt) return {
        shortBy: St,
        kind: "ownTooFew",
        owned: tt.ownedCores,
        delegated: Nt - rt,
        upgradeTo: Nt
      };
      const gt = Nt - tt.ownedCores;
      let Lt = 0;
      const Yt = [],
        Dt = [];
      for (const kt of tt.active) kt.unlocked || kt.lockedUntil <= Bt ? (Lt += kt.cores, Yt.push(kt)) : Dt.push(kt);
      if (Lt >= gt) return {
        shortBy: St,
        kind: "freeable",
        upgradeTo: Nt
      };
      Dt.sort(((tt, rt) => tt.lockedUntil - rt.lockedUntil));
      let dt = Bt;
      for (const kt of Dt) {
        if (Lt >= gt && kt.lockedUntil > dt) break;
        dt = kt.lockedUntil, Yt.push(kt), Lt += kt.cores
      }
      Yt.sort(((tt, rt) => rt.cores - tt.cores));
      const xt = [];
      let nt = 0,
        Ut = 0;
      for (const [kt, Wt] of Yt.entries()) {
        if (nt >= gt) break;
        xt.push(Wt), nt += Wt.cores, Ut = kt
      }
      const Mt = xt[xt.length - 1],
        it = Yt.findLast(((tt, rt) => rt > Ut && nt - Mt.cores + tt.cores >= gt));
      return void 0 !== it && (xt[xt.length - 1] = it), {
        shortBy: St,
        kind: "locked",
        until: dt,
        toEnd: xt,
        upgradeTo: Nt
      }
    }

    function Nt(tt, rt) {
      return rt && "ownTooFew" === (null === tt || void 0 === tt ? void 0 : tt.kind) && 0 === tt.owned && 0 === tt.delegated
    }

    function gt(tt) {
      return "ownTooFew" === tt.kind && 0 === tt.owned && tt.delegated > 0
    }
    Bt.d(rt, {
      c: () => St,
      e: () => gt,
      f: () => kt,
      i: () => Nt
    })
  },
  10255: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => ut
    });
    var kt = Bt(69),
      St = Bt(10262),
      Nt = Bt(10264),
      gt = Bt(10280),
      Lt = Bt(10287),
      Yt = Bt(7762),
      Dt = Bt(1452),
      dt = Bt(1815),
      xt = Bt(1912),
      nt = Bt(10291),
      Ut = Bt(1902),
      Mt = Bt(10233),
      it = Bt(1366),
      Wt = Bt(4987),
      ft = Bt(10294),
      Kt = Bt(10302),
      Zt = Bt(10308),
      Xt = Bt(10315),
      Qt = Bt(10330),
      wt = Bt(5057),
      ht = Bt(10338),
      Ot = Bt(1338);

    function jt(tt) {
      let {
        noneSold: rt,
        startOnCores: Bt,
        loadingLevels: kt
      } = tt;
      const {
        t: St
      } = (0, Dt.B)(), {
        plans: Nt,
        loadFailed: Lt,
        retry: Yt,
        purchaseUnderWay: dt,
        subscribeHeld: nt,
        notice: Ut,
        subscribePlan: Mt
      } = (0, gt.d)(wt.c);
      return Lt ? (0, Ot.jsx)(ht.g, {
        retry: Yt
      }) : 0 === (null === Nt || void 0 === Nt ? void 0 : Nt.length) ? rt : null === Nt && 0 === kt.length ? null === rt ? null : (0, Ot.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, Ot.jsx)(xt.c, {})
      }) : (0, Ot.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, Ot.jsx)("div", {
          className: "MemberCoresNote",
          children: St("memberCores:getNote")
        }), (0, Ot.jsx)(ht.c, {
          plans: Nt,
          loadingLevels: kt,
          actionLabel: tt => St("payments:subscribe", {
            price: tt
          }),
          busy: dt,
          paymentPending: nt,
          notice: Ut,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: Bt,
          onChoose: tt => {
            Mt(tt, "memberCores")
          }
        })]
      })
    }
    var Pt = Bt(2706),
      ct = Bt(10271),
      bt = Bt(5237),
      mt = Bt(1781),
      yt = Bt(2939),
      Ft = Bt(10321),
      pt = Bt(10340);

    function st(tt) {
      let {
        management: rt,
        renewalMoves: Bt,
        ownedCores: St,
        delegations: Lt
      } = tt;
      const {
        t: Yt,
        selectedLanguage: dt
      } = (0, Dt.B)(), [xt, nt] = (0, kt.useState)(!1), {
        plans: Ut,
        loadFailed: Mt,
        retry: it
      } = (0, gt.d)(wt.c), {
        subscription: Wt,
        levels: ft,
        movingTo: Kt
      } = Bt, {
        busy: Zt,
        change: Xt
      } = rt, Qt = tt => (0, Ft.d)(dt.code, tt, Wt.info.currentPeriodEnd), jt = null === Ut ? null : (0, Nt.f)(Ut, ft), st = ft.every((tt => tt < St)), Ct = Wt.actions.planChangedToday;
      return (0, Ot.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== Kt && (0, Ot.jsxs)("div", {
          className: "MemberCoresNote",
          children: [Yt("memberCores:movingTo", {
            cores: (0, Pt.K)(Kt),
            date: Qt("memberCores:movingTo")
          }), Wt.actions.cancelChangeAtRenewal && (0, Ot.jsxs)(Ot.Fragment, {
            children: [" ", (0, Ot.jsx)(yt.e, {
              disabled: Zt,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                Xt({
                  changeAtRenewalTo: null
                })
              },
              children: Yt("memberCores:keepPlan", {
                cores: (0, Pt.K)(St)
              })
            })]
          })]
        }), !xt && ft.length > 0 && 0 !== (null === jt || void 0 === jt ? void 0 : jt.length) && (0, Ot.jsx)(yt.e, {
          className: "MemberCoresRenewalLink",
          disabled: Zt || Ct,
          onClick: () => {
            nt(!0)
          },
          children: st ? Yt("memberCores:moveDown") : Yt("memberCores:changeAtRenewal", {
            date: Qt("memberCores:changeAtRenewal")
          })
        }), xt && Mt && (0, Ot.jsx)(ht.g, {
          retry: it
        }), xt && !Mt && (0, Ot.jsx)(ht.c, {
          plans: jt,
          loadingLevels: ft,
          actionLabel: () => Yt("memberCores:moveOn", {
            date: Qt("memberCores:moveOn")
          }),
          busy: Zt,
          notice: null,
          closed: Ct,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...ft),
          onChoose: tt => {
            Xt({
              changeAtRenewalTo: tt.pkg.productId
            }, (() => async function(tt, rt, Bt, kt, St) {
              const Nt = (0, Pt.K)(tt.cores),
                gt = (0, Pt.K)(rt),
                Lt = Bt.length > 0,
                Yt = 1 === Bt.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                dt = (0, bt.f)(((tt, rt) => (0, Dt.w)(kt, tt, rt)), tt.pkg, "long");
              return !0 === await mt.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: Lt ? Yt : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: Nt,
                    date: (0, Ft.d)(kt, "memberCores:moveTitle", St)
                  },
                  subtitle: Lt ? {
                    owned: gt,
                    cores: Nt,
                    price: dt,
                    memberships: (0, pt.b)(kt, Yt, Bt)
                  } : {
                    owned: gt,
                    cores: Nt,
                    price: dt
                  },
                  confirmText: {
                    cores: Nt
                  },
                  cancelText: {
                    cores: gt
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: Lt ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(tt, St, (0, ct.e)(Lt, tt.cores), dt.code, Wt.info.currentPeriodEnd))).then((tt => {
              nt(tt)
            }))
          }
        })]
      })
    }
    var Ct = Bt(10344),
      Vt = Bt(5817);

    function Tt(tt) {
      var rt;
      let {
        whereToLook: Bt
      } = tt;
      const {
        t: kt
      } = (0, Dt.B)(), St = null !== (rt = (0, Zt.h)()) && void 0 !== rt ? rt : [];
      return 0 !== St.length || Bt ? (0, Ot.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === St.length && (0, Ot.jsx)("div", {
          className: "MemberCoresNote",
          children: kt("memberCores:emptyNote")
        }), St.length > 0 && (0, Ot.jsxs)(Ot.Fragment, {
          children: [(0, Ot.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: kt("memberCores:storePitch")
          }), (0, Ot.jsx)(ft.b, {
            games: St,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function ut() {
      var tt, rt, Bt, ft, wt;
      const {
        t: ht
      } = (0, Dt.B)(), {
        isUserContextUpdating: Pt
      } = (0, it.e)(), {
        data: ct,
        failed: bt
      } = (0, St.h)(), mt = (0, Lt.f)(Nt.l, !0), yt = (0, gt.h)(mt), Ft = (0, gt.g)(mt), pt = (0, Vt.g)(), ut = (0, Mt.b)(null !== (tt = null === pt || void 0 === pt ? void 0 : pt.gamePath) && void 0 !== tt ? tt : null), [Jt, At] = (0, kt.useState)(!1), qt = null !== (rt = null === ct || void 0 === ct ? void 0 : ct.active) && void 0 !== rt ? rt : [], zt = (0, Nt.j)(mt.subscription, null !== (Bt = null === Ft || void 0 === Ft ? void 0 : Ft.movingTo) && void 0 !== Bt ? Bt : null, qt), lt = mt.loaded && null === mt.subscription, ot = (0, Zt.j)(lt), et = (0, St.e)(ct, mt), Ht = null === ct && (!bt || Pt), vt = null !== ct && 0 === ct.ownedCores && 0 === qt.length, It = null !== pt && null !== ct && ct.freeCores >= pt.cores, Gt = null === pt || null === ct ? 0 : (0, Kt.f)(ct, pt.cores), Rt = (0, Ot.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, Ot.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: ht("memberCores:noCores")
        })
      });
      return (0, Ot.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, Ot.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, Ot.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Yt})`
            }
          })
        }), (0, Ot.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, Ot.jsx)(Ut.e, {
            onClick: ut,
            children: null === pt ? ht("general:back") : ht("memberCores:backToGame", {
              game: pt.gameName
            })
          })
        }), (0, Ot.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, Ot.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: ht("memberCores:title")
          }), Ht && (0, Ot.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, Ot.jsx)(xt.c, {})
          }), null === ct && !Ht && (0, Ot.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, Ot.jsx)(dt.b, {
              name: "face-dizzy"
            }), (0, Ot.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: ht("memberCores:loadFailed")
            }), (0, Ot.jsx)(Ut.g, {
              className: "MemberCoresButton",
              loading: Jt,
              onClick: () => {
                At(!0), St.b.refresh().finally((() => {
                  At(!1)
                }))
              },
              children: ht("general:tryAgain")
            })]
          }), null !== ct && (0, Ot.jsxs)(Ot.Fragment, {
            children: [(ct.ownedCores > 0 || null !== mt.subscription || mt.loadFailed) && (0, Ot.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [ct.ownedCores > 0 && (0, Ot.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, Ot.jsx)(Qt.c, {
                  mine: ct,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, Ot.jsx)(nt.e, {
                management: mt,
                backsMemberships: qt.length > 0
              }), (null === (ft = null !== Ft && void 0 !== Ft ? Ft : yt) || void 0 === ft ? void 0 : ft.subscription.actions.planChangedToday) && (0, Ot.jsx)("div", {
                className: "MemberCoresNote",
                children: ht(Wt.j)
              })]
            }), It && (0, Ot.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, Ot.jsx)(Ut.l, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: pt.sku
                },
                onClick: ut,
                children: ht("memberCores:backToGame", {
                  game: pt.gameName
                })
              }), (0, Ot.jsx)("div", {
                className: "MemberCoresNote",
                children: ht("memberCores:joinOnReturn", {
                  membership: pt.membership
                })
              })]
            }), null !== Ft && (0, Ot.jsx)(st, {
              management: mt,
              renewalMoves: Ft,
              ownedCores: ct.ownedCores,
              delegations: qt
            }), qt.length > 0 && (0, Ot.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, Ot.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: ht("memberCores:memberships")
              }), et && (0, Ot.jsx)("div", {
                className: "MemberCoresNote",
                children: ht("memberCores:coresEnded")
              }), (0, Ot.jsx)("div", {
                className: "MemberCoresList",
                children: qt.map((tt => {
                  var rt;
                  return (0, Ot.jsx)(Xt.b, {
                    delegation: tt,
                    endsAt: null !== (rt = zt.get(tt.delegationId)) && void 0 !== rt ? rt : null
                  }, tt.delegationId)
                }))
              })]
            }), null !== yt && (0, Ot.jsx)(Ct.b, {
              upgrading: yt,
              startOnCores: Gt,
              saysWhyClosed: !1
            }), lt && (0, Ot.jsx)(jt, {
              noneSold: vt ? Rt : null,
              startOnCores: Gt,
              loadingLevels: null !== (wt = null === ot || void 0 === ot ? void 0 : ot.levels) && void 0 !== wt ? wt : []
            }), vt && !lt && Rt, (ot || ct.freeCores > 0) && !It && (0, Ot.jsx)(Tt, {
              whereToLook: ct.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10340: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(1452);

    function St(tt, rt, Bt) {
      const St = (0, kt.m)(tt, rt),
        Nt = Bt.map((tt => {
          let {
            membershipName: rt,
            game: Bt
          } = tt;
          return null === Bt ? rt : (0, kt.w)(St, "memberCores:membershipInGame", {
            membership: rt,
            game: Bt.name
          })
        }));
      return new Intl.ListFormat(St, {
        type: "conjunction"
      }).format(Nt)
    }
  },
  8199: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1815),
      gt = Bt(1912),
      Lt = Bt(5407),
      Yt = Bt(855),
      Dt = Bt(5314),
      dt = Bt(6635),
      xt = Bt(1338);

    function nt(tt) {
      let {
        game: rt
      } = tt;
      const Bt = (0, Yt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kt = (0, Dt.g)(rt, Bt),
        nt = (0, Lt.c)(kt),
        Ut = void 0 !== nt.blurhash;
      return (0, xt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nt.isLoading && !Ut && (0, xt.jsx)(gt.c, {
          loaderType: "Secondary"
        }), !nt.failed && (null !== nt.src || Ut) && (0, xt.jsx)("div", {
          className: St()("SchematicImage", dt.h, {
            SchematicImageFadeIn: nt.fadeIn && !Ut
          }),
          style: (0, dt.g)(nt),
          children: (0, xt.jsx)(dt.c, {
            image: nt
          })
        }), nt.failed && (0, xt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xt.jsx)(Nt.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10237: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt
    });
    var kt = Bt(69),
      St = Bt(1989),
      Nt = Bt(2571),
      gt = Bt(1316);

    function Lt() {
      const tt = (0, St.q)();
      (0, kt.useEffect)((() => {
        Nt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), gt.g.close({
          gameState: "landingPage"
        })
      }), [tt.key])
    }
  },
  10233: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(790),
      St = Bt(1977),
      Nt = Bt(7174),
      gt = Bt(10237),
      Lt = Bt(1366);

    function Yt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const rt = (0, St.useNavigatePreserveSearch)(),
        {
          userContext: Bt
        } = (0, Lt.e)();
      (0, gt.b)();
      const Yt = () => {
        const Nt = (0, St.getPreviousLocation)();
        null !== tt ? rt(Nt === tt ? -1 : tt) : null === Nt || Nt.startsWith("/play") ? rt((0, kt.h)({
          name: Bt.getPlayerName()
        })) : rt(-1)
      };
      return (0, Nt.e)(Yt), Yt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);