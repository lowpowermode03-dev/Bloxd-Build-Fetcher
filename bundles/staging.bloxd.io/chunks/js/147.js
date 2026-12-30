export const id = 147;
export const ids = [147];
export const modules = {
  10682: (ww, dw, xw) => {
    function sw(ww, dw) {
      return ww.active.reduce(((ww, dw) => ww + dw.cores), dw)
    }

    function Kw(ww, dw, xw) {
      const Kw = dw - ww.freeCores;
      if (Kw <= 0) return null;
      const ow = sw(ww, dw);
      if (ww.ownedCores < dw) return {
        shortBy: Kw,
        kind: "ownTooFew",
        owned: ww.ownedCores,
        delegated: ow - dw,
        upgradeTo: ow
      };
      const vw = ow - ww.ownedCores;
      let Ow = 0;
      const Ww = [],
        Sw = [];
      for (const sw of ww.active) sw.unlocked || sw.lockedUntil <= xw ? (Ow += sw.cores, Ww.push(sw)) : Sw.push(sw);
      if (Ow >= vw) return {
        shortBy: Kw,
        kind: "freeable",
        upgradeTo: ow
      };
      Sw.sort(((ww, dw) => ww.lockedUntil - dw.lockedUntil));
      let Cw = xw;
      for (const sw of Sw) {
        if (Ow >= vw && sw.lockedUntil > Cw) break;
        Cw = sw.lockedUntil, Ww.push(sw), Ow += sw.cores
      }
      Ww.sort(((ww, dw) => dw.cores - ww.cores));
      const Hw = [];
      let bw = 0,
        mw = 0;
      for (const [sw, tw] of Ww.entries()) {
        if (bw >= vw) break;
        Hw.push(tw), bw += tw.cores, mw = sw
      }
      const Dw = Hw[Hw.length - 1],
        Yw = Ww.findLast(((ww, dw) => dw > mw && bw - Dw.cores + ww.cores >= vw));
      return void 0 !== Yw && (Hw[Hw.length - 1] = Yw), {
        shortBy: Kw,
        kind: "locked",
        until: Cw,
        toEnd: Hw,
        upgradeTo: ow
      }
    }

    function ow(ww, dw) {
      return dw && "ownTooFew" === (null === ww || void 0 === ww ? void 0 : ww.kind) && 0 === ww.owned && 0 === ww.delegated
    }

    function vw(ww) {
      return "ownTooFew" === ww.kind && 0 === ww.owned && ww.delegated > 0
    }
    xw.d(dw, {
      d: () => Kw,
      e: () => vw,
      h: () => sw,
      i: () => ow
    })
  },
  10634: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Qw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(7883),
      vw = xw(66),
      Ow = xw(10636),
      Ww = xw(10642),
      Sw = xw(10660),
      Cw = xw(10668),
      Hw = xw(7886),
      bw = xw(1567),
      mw = xw(1943),
      Dw = xw(2059),
      Yw = xw(10670),
      tw = xw(2053),
      Mw = xw(7950),
      nw = xw(1473),
      Vw = xw(5577),
      Iw = xw(10675),
      Nw = xw(10682),
      Pw = xw(10684),
      yw = xw(10686),
      Ew = xw(10696),
      fw = xw(5655),
      Jw = xw(10701),
      pw = xw(1446);

    function Tw(ww) {
      let {
        noneSold: dw,
        startOnCores: xw,
        loadingLevels: sw
      } = ww;
      const {
        t: Kw
      } = (0, bw.I)(), {
        plans: ow,
        loadFailed: vw,
        retry: Ow,
        purchaseUnderWay: Ww,
        subscribeHeld: Cw,
        notice: Hw,
        subscribePlan: mw
      } = (0, Sw.e)(fw.b);
      return vw ? (0, pw.jsx)(Jw.d, {
        retry: Ow
      }) : 0 === (null === ow || void 0 === ow ? void 0 : ow.length) ? dw : null === ow && 0 === sw.length ? null === dw ? null : (0, pw.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, pw.jsx)(Dw.b, {})
      }) : (0, pw.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, pw.jsx)("div", {
          className: "MemberCoresNote",
          children: Kw("memberCores:getNote")
        }), (0, pw.jsx)(Jw.c, {
          plans: ow,
          loadingLevels: sw,
          actionLabel: ww => Kw("payments:subscribe", {
            price: ww
          }),
          busy: Ww,
          paymentPending: Cw,
          notice: Hw,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: xw,
          onChoose: ww => {
            mw(ww, "memberCores")
          }
        })]
      })
    }
    var Uw = xw(2945),
      iw = xw(10651),
      aw = xw(5795),
      Aw = xw(1897),
      jw = xw(3179),
      hw = xw(10691),
      qw = xw(10707);

    function uw(ww) {
      let {
        management: dw,
        renewalMoves: xw,
        ownedCores: sw,
        delegations: Kw
      } = ww;
      const {
        t: ow,
        selectedLanguage: Ow
      } = (0, bw.I)(), [Cw, Hw] = (0, vw.useState)(!1), {
        plans: mw,
        loadFailed: Dw,
        retry: Yw
      } = (0, Sw.e)(fw.b), {
        subscription: tw,
        levels: Mw,
        movingTo: nw
      } = xw, {
        busy: Vw,
        change: Iw
      } = dw, Nw = ww => (0, hw.b)(Ow.code, ww, tw.info.currentPeriodEnd), Pw = null === mw ? null : (0, Ww.f)(mw, Mw), yw = Mw.every((ww => ww < sw)), Ew = tw.actions.planChangedToday;
      return (0, pw.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== nw && (0, pw.jsxs)("div", {
          className: "MemberCoresNote",
          children: [ow("memberCores:movingTo", {
            cores: (0, Uw.E)(nw),
            date: Nw("memberCores:movingTo")
          }), tw.actions.cancelChangeAtRenewal && (0, pw.jsxs)(pw.Fragment, {
            children: [" ", (0, pw.jsx)(jw.b, {
              disabled: Vw,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                Iw({
                  changeAtRenewalTo: null
                })
              },
              children: ow("memberCores:keepPlan", {
                cores: (0, Uw.E)(sw)
              })
            })]
          })]
        }), !Cw && Mw.length > 0 && 0 !== (null === Pw || void 0 === Pw ? void 0 : Pw.length) && (0, pw.jsx)(jw.b, {
          className: "MemberCoresRenewalLink",
          disabled: Vw || Ew,
          onClick: () => {
            Hw(!0)
          },
          children: yw ? ow("memberCores:moveDown") : ow("memberCores:changeAtRenewal", {
            date: Nw("memberCores:changeAtRenewal")
          })
        }), Cw && Dw && (0, pw.jsx)(Jw.d, {
          retry: Yw
        }), Cw && !Dw && (0, pw.jsx)(Jw.c, {
          plans: Pw,
          loadingLevels: Mw,
          actionLabel: () => ow("memberCores:moveOn", {
            date: Nw("memberCores:moveOn")
          }),
          busy: Vw,
          notice: null,
          closed: Ew,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...Mw),
          onChoose: ww => {
            Iw({
              changeAtRenewalTo: ww.pkg.productId
            }, (() => async function(ww, dw, xw, sw, Kw) {
              const ow = (0, Uw.E)(ww.cores),
                vw = (0, Uw.E)(dw),
                Ow = xw.length > 0,
                Ww = 1 === xw.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                Sw = (0, aw.h)(((ww, dw) => (0, bw.D)(sw, ww, dw)), ww.pkg, "long");
              return !0 === await Aw.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: Ow ? Ww : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: ow,
                    date: (0, hw.b)(sw, "memberCores:moveTitle", Kw)
                  },
                  subtitle: Ow ? {
                    owned: vw,
                    cores: ow,
                    price: Sw,
                    memberships: (0, qw.d)(sw, Ww, xw)
                  } : {
                    owned: vw,
                    cores: ow,
                    price: Sw
                  },
                  confirmText: {
                    cores: ow
                  },
                  cancelText: {
                    cores: vw
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: Ow ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(ww, sw, (0, iw.d)(Kw, ww.cores), Ow.code, tw.info.currentPeriodEnd))).then((ww => {
              Hw(ww)
            }))
          }
        })]
      })
    }
    var rw = xw(10715),
      lw = xw(6239);

    function kw(ww) {
      var dw;
      let {
        whereToLook: xw
      } = ww;
      const {
        t: sw
      } = (0, bw.I)(), Kw = null !== (dw = (0, Pw.d)()) && void 0 !== dw ? dw : [];
      return 0 !== Kw.length || xw ? (0, pw.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === Kw.length && (0, pw.jsx)("div", {
          className: "MemberCoresNote",
          children: sw("memberCores:emptyNote")
        }), Kw.length > 0 && (0, pw.jsxs)(pw.Fragment, {
          children: [(0, pw.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: sw("memberCores:storePitch")
          }), (0, pw.jsx)(Iw.b, {
            games: Kw,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function Qw() {
      var ww, dw, xw, sw, Iw;
      const {
        t: fw
      } = (0, bw.I)(), {
        isUserContextUpdating: Jw
      } = (0, nw.b)(), {
        data: Uw,
        failed: iw
      } = (0, Ow.h)(), aw = (0, Cw.i)(Ww.n, !0), Aw = (0, Sw.l)(aw), jw = (0, Sw.h)(aw), hw = (0, lw.i)(), qw = (0, Mw.h)(null !== (ww = null === hw || void 0 === hw ? void 0 : hw.gamePath) && void 0 !== ww ? ww : null), [Qw, Rw] = (0, vw.useState)(!1), zw = null !== (dw = null === Uw || void 0 === Uw ? void 0 : Uw.active) && void 0 !== dw ? dw : [], ew = (0, Ww.m)(aw.subscription, null !== (xw = null === jw || void 0 === jw ? void 0 : jw.movingTo) && void 0 !== xw ? xw : null, zw), Gw = aw.loaded && null === aw.subscription, Fw = (0, Pw.e)(Gw), Zw = (0, Ow.f)(Uw, aw), Xw = null === Uw && (!iw || Jw), Bw = null !== Uw && 0 === Uw.ownedCores && 0 === zw.length, Lw = null !== hw && null !== Uw && Uw.freeCores >= hw.cores, gw = null === hw || null === Uw ? 0 : (0, Nw.h)(Uw, hw.cores), wd = (0, pw.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, pw.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: fw("memberCores:noCores")
        })
      });
      return (0, pw.jsxs)("div", {
        className: Kw()("MemberCoresPage", (0, ow.j)()),
        children: [(0, pw.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, pw.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Hw})`
            }
          })
        }), (0, pw.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, pw.jsx)(tw.c, {
            onClick: qw,
            children: (0, lw.g)()
          })
        }), (0, pw.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, pw.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: fw("memberCores:title")
          }), Xw && (0, pw.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, pw.jsx)(Dw.b, {})
          }), null === Uw && !Xw && (0, pw.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, pw.jsx)(mw.b, {
              name: "face-dizzy"
            }), (0, pw.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: fw("memberCores:loadFailed")
            }), (0, pw.jsx)(tw.f, {
              className: "MemberCoresButton",
              loading: Qw,
              onClick: () => {
                Rw(!0), Ow.d.refresh().finally((() => {
                  Rw(!1)
                }))
              },
              children: fw("general:tryAgain")
            })]
          }), null !== Uw && (0, pw.jsxs)(pw.Fragment, {
            children: [(Uw.ownedCores > 0 || null !== aw.subscription || aw.loadFailed) && (0, pw.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [Uw.ownedCores > 0 && (0, pw.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, pw.jsx)(Ew.b, {
                  mine: Uw,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, pw.jsx)(Yw.c, {
                management: aw,
                backsMemberships: zw.length > 0
              }), (null === (sw = null !== jw && void 0 !== jw ? jw : Aw) || void 0 === sw ? void 0 : sw.subscription.actions.planChangedToday) && (0, pw.jsx)("div", {
                className: "MemberCoresNote",
                children: fw(Vw.g)
              })]
            }), Lw && (0, pw.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, pw.jsx)(tw.m, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: hw.sku
                },
                onClick: qw,
                children: fw("memberCores:backToGame", {
                  game: hw.gameName
                })
              }), (0, pw.jsx)("div", {
                className: "MemberCoresNote",
                children: fw("memberCores:joinOnReturn", {
                  membership: hw.membership
                })
              })]
            }), null !== jw && (0, pw.jsx)(uw, {
              management: aw,
              renewalMoves: jw,
              ownedCores: Uw.ownedCores,
              delegations: zw
            }), zw.length > 0 && (0, pw.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, pw.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: fw("memberCores:memberships")
              }), Zw && (0, pw.jsx)("div", {
                className: "MemberCoresNote",
                children: fw("memberCores:coresEnded")
              }), (0, pw.jsx)("div", {
                className: "MemberCoresList",
                children: zw.map((ww => {
                  var dw;
                  return (0, pw.jsx)(yw.c, {
                    delegation: ww,
                    endsAt: null !== (dw = ew.get(ww.delegationId)) && void 0 !== dw ? dw : null
                  }, ww.delegationId)
                }))
              })]
            }), null !== Aw && (0, pw.jsx)(rw.e, {
              upgrading: Aw,
              startOnCores: gw,
              saysWhyClosed: !1
            }), Gw && (0, pw.jsx)(Tw, {
              noneSold: Bw ? wd : null,
              startOnCores: gw,
              loadingLevels: null !== (Iw = null === Fw || void 0 === Fw ? void 0 : Fw.levels) && void 0 !== Iw ? Iw : []
            }), Bw && !Gw && wd, (Fw || Uw.freeCores > 0) && !Lw && (0, pw.jsx)(kw, {
              whereToLook: Uw.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10707: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    var sw = xw(1567);

    function Kw(ww, dw, xw) {
      const Kw = (0, sw.t)(ww, dw),
        ow = xw.map((ww => {
          let {
            membershipName: dw,
            game: xw
          } = ww;
          return null === xw ? dw : (0, sw.D)(Kw, "memberCores:membershipInGame", {
            membership: dw,
            game: xw.name
          })
        }));
      return new Intl.ListFormat(Kw, {
        type: "conjunction"
      }).format(ow)
    }
  },
  8621: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(2059),
      Ow = xw(5902),
      Ww = xw(879),
      Sw = xw(5874),
      Cw = xw(7122),
      Hw = xw(1446);

    function bw(ww) {
      let {
        game: dw,
        defer: xw = !1
      } = ww;
      const sw = (0, Ww.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bw = (0, Sw.f)(dw, sw),
        mw = (0, Ow.g)(bw, {
          defer: xw
        }),
        Dw = void 0 !== mw.blurhash;
      return (0, Hw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mw.isLoading && !Dw && (0, Hw.jsx)(vw.b, {
          loaderType: "Secondary"
        }), !mw.failed && (null !== mw.src || Dw) && (0, Hw.jsx)("div", {
          className: Kw()("SchematicImage", Cw.i, {
            SchematicImageFadeIn: mw.fadeIn && !Dw
          }),
          style: (0, Cw.e)(mw),
          children: (0, Hw.jsx)(Cw.d, {
            image: mw
          })
        }), mw.failed && (0, Hw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hw.jsx)(ow.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);