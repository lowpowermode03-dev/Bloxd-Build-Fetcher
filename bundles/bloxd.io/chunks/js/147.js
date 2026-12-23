export const id = 147;
export const ids = [147];
export const modules = {
  10094: (VV, GV, FV) => {
    function kV(VV, GV) {
      return VV.active.reduce(((VV, GV) => VV + GV.cores), GV)
    }

    function iV(VV, GV, FV) {
      const iV = GV - VV.freeCores;
      if (iV <= 0) return null;
      const lV = kV(VV, GV);
      if (VV.ownedCores < GV) return {
        shortBy: iV,
        kind: "ownTooFew",
        owned: VV.ownedCores,
        delegated: lV - GV,
        upgradeTo: lV
      };
      const fV = lV - VV.ownedCores;
      let KV = 0;
      const yV = [],
        IV = [];
      for (const kV of VV.active) kV.unlocked || kV.lockedUntil <= FV ? (KV += kV.cores, yV.push(kV)) : IV.push(kV);
      if (KV >= fV) return {
        shortBy: iV,
        kind: "freeable",
        upgradeTo: lV
      };
      IV.sort(((VV, GV) => VV.lockedUntil - GV.lockedUntil));
      let dV = FV;
      for (const kV of IV) {
        if (KV >= fV && kV.lockedUntil > dV) break;
        dV = kV.lockedUntil, yV.push(kV), KV += kV.cores
      }
      yV.sort(((VV, GV) => GV.cores - VV.cores));
      const XV = [];
      let MV = 0,
        LV = 0;
      for (const [kV, eV] of yV.entries()) {
        if (MV >= fV) break;
        XV.push(eV), MV += eV.cores, LV = kV
      }
      const jV = XV[XV.length - 1],
        RV = yV.findLast(((VV, GV) => GV > LV && MV - jV.cores + VV.cores >= fV));
      return void 0 !== RV && (XV[XV.length - 1] = RV), {
        shortBy: iV,
        kind: "locked",
        until: dV,
        toEnd: XV,
        upgradeTo: lV
      }
    }

    function lV(VV, GV) {
      return GV && "ownTooFew" === (null === VV || void 0 === VV ? void 0 : VV.kind) && 0 === VV.owned && 0 === VV.delegated
    }

    function fV(VV) {
      return "ownTooFew" === VV.kind && 0 === VV.owned && VV.delegated > 0
    }
    FV.d(GV, {
      c: () => iV,
      f: () => fV,
      i: () => kV,
      j: () => lV
    })
  },
  10060: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => rV
    });
    var kV = FV(76),
      iV = FV(10066),
      lV = FV(10068),
      fV = FV(10076),
      KV = FV(10078),
      yV = FV(7623),
      IV = FV(1565),
      dV = FV(1897),
      XV = FV(1988),
      MV = FV(10083),
      LV = FV(1979),
      jV = FV(10036),
      RV = FV(1472),
      eV = FV(4886),
      gV = FV(10091),
      YV = FV(10094),
      wV = FV(10102),
      oV = FV(10104),
      OV = FV(10108),
      tV = FV(4964),
      qV = FV(10115),
      AV = FV(1444);

    function TV(VV) {
      let {
        noneSold: GV,
        startOnCores: FV,
        loadingLevels: kV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)(), {
        plans: lV,
        loadFailed: KV,
        retry: yV,
        purchaseUnderWay: dV,
        subscribeHeld: MV,
        notice: LV,
        subscribePlan: jV
      } = (0, fV.e)(tV.c);
      return KV ? (0, AV.jsx)(qV.h, {
        retry: yV
      }) : 0 === (null === lV || void 0 === lV ? void 0 : lV.length) ? GV : null === lV && 0 === kV.length ? null === GV ? null : (0, AV.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, AV.jsx)(XV.c, {})
      }) : (0, AV.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, AV.jsx)("div", {
          className: "MemberCoresNote",
          children: iV("memberCores:getNote")
        }), (0, AV.jsx)(qV.d, {
          plans: lV,
          loadingLevels: kV,
          actionLabel: VV => iV("payments:subscribe", {
            price: VV
          }),
          busy: dV,
          paymentPending: MV,
          notice: LV,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: FV,
          onChoose: VV => {
            jV(VV, "memberCores")
          }
        })]
      })
    }
    var cV = FV(2762),
      pV = FV(10071),
      aV = FV(5106),
      BV = FV(1863),
      mV = FV(2991),
      DV = FV(10106),
      CV = FV(10120);

    function UV(VV) {
      let {
        management: GV,
        renewalMoves: FV,
        ownedCores: iV,
        delegations: KV
      } = VV;
      const {
        t: yV,
        selectedLanguage: dV
      } = (0, IV.D)(), [XV, MV] = (0, kV.useState)(!1), {
        plans: LV,
        loadFailed: jV,
        retry: RV
      } = (0, fV.e)(tV.c), {
        subscription: eV,
        levels: gV,
        movingTo: YV
      } = FV, {
        busy: wV,
        change: oV
      } = GV, OV = VV => (0, DV.d)(dV.code, VV, eV.info.currentPeriodEnd), TV = null === LV ? null : (0, lV.d)(LV, gV), UV = gV.every((VV => VV < iV)), JV = eV.actions.planChangedToday;
      return (0, AV.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== YV && (0, AV.jsxs)("div", {
          className: "MemberCoresNote",
          children: [yV("memberCores:movingTo", {
            cores: (0, cV.G)(YV),
            date: OV("memberCores:movingTo")
          }), eV.actions.cancelChangeAtRenewal && (0, AV.jsxs)(AV.Fragment, {
            children: [" ", (0, AV.jsx)(mV.c, {
              disabled: wV,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                oV({
                  changeAtRenewalTo: null
                })
              },
              children: yV("memberCores:keepPlan", {
                cores: (0, cV.G)(iV)
              })
            })]
          })]
        }), !XV && gV.length > 0 && 0 !== (null === TV || void 0 === TV ? void 0 : TV.length) && (0, AV.jsx)(mV.c, {
          className: "MemberCoresRenewalLink",
          disabled: wV || JV,
          onClick: () => {
            MV(!0)
          },
          children: UV ? yV("memberCores:moveDown") : yV("memberCores:changeAtRenewal", {
            date: OV("memberCores:changeAtRenewal")
          })
        }), XV && jV && (0, AV.jsx)(qV.h, {
          retry: RV
        }), XV && !jV && (0, AV.jsx)(qV.d, {
          plans: TV,
          loadingLevels: gV,
          actionLabel: () => yV("memberCores:moveOn", {
            date: OV("memberCores:moveOn")
          }),
          busy: wV,
          notice: null,
          closed: JV,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...gV),
          onChoose: VV => {
            oV({
              changeAtRenewalTo: VV.pkg.productId
            }, (() => async function(VV, GV, FV, kV, iV) {
              const lV = (0, cV.G)(VV.cores),
                fV = (0, cV.G)(GV),
                KV = FV.length > 0,
                yV = 1 === FV.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                dV = (0, aV.d)(((VV, GV) => (0, IV.A)(kV, VV, GV)), VV.pkg, "long");
              return !0 === await BV.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: KV ? yV : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: lV,
                    date: (0, DV.d)(kV, "memberCores:moveTitle", iV)
                  },
                  subtitle: KV ? {
                    owned: fV,
                    cores: lV,
                    price: dV,
                    memberships: (0, CV.e)(kV, yV, FV)
                  } : {
                    owned: fV,
                    cores: lV,
                    price: dV
                  },
                  confirmText: {
                    cores: lV
                  },
                  cancelText: {
                    cores: fV
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: KV ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(VV, iV, (0, pV.d)(KV, VV.cores), dV.code, eV.info.currentPeriodEnd))).then((VV => {
              MV(VV)
            }))
          }
        })]
      })
    }
    var JV = FV(10126),
      EV = FV(5679);

    function uV(VV) {
      var GV;
      let {
        whereToLook: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), iV = null !== (GV = (0, wV.e)()) && void 0 !== GV ? GV : [];
      return 0 !== iV.length || FV ? (0, AV.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === iV.length && (0, AV.jsx)("div", {
          className: "MemberCoresNote",
          children: kV("memberCores:emptyNote")
        }), iV.length > 0 && (0, AV.jsxs)(AV.Fragment, {
          children: [(0, AV.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: kV("memberCores:storePitch")
          }), (0, AV.jsx)(gV.b, {
            games: iV,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function rV() {
      var VV, GV, FV, gV, tV;
      const {
        t: qV
      } = (0, IV.D)(), {
        isUserContextUpdating: cV
      } = (0, RV.e)(), {
        data: pV,
        failed: aV
      } = (0, iV.j)(), BV = (0, KV.h)(lV.i, !0), mV = (0, fV.k)(BV), DV = (0, fV.g)(BV), CV = (0, EV.e)(), rV = (0, jV.e)(null !== (VV = null === CV || void 0 === CV ? void 0 : CV.gamePath) && void 0 !== VV ? VV : null), [ZV, WV] = (0, kV.useState)(!1), vV = null !== (GV = null === pV || void 0 === pV ? void 0 : pV.active) && void 0 !== GV ? GV : [], SV = (0, lV.h)(BV.subscription, null !== (FV = null === DV || void 0 === DV ? void 0 : DV.movingTo) && void 0 !== FV ? FV : null, vV), PV = BV.loaded && null === BV.subscription, HV = (0, wV.h)(PV), nV = (0, iV.f)(pV, BV), xV = null === pV && (!aV || cV), sV = null !== pV && 0 === pV.ownedCores && 0 === vV.length, NV = null !== CV && null !== pV && pV.freeCores >= CV.cores, zV = null === CV || null === pV ? 0 : (0, YV.i)(pV, CV.cores), bV = (0, AV.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, AV.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: qV("memberCores:noCores")
        })
      });
      return (0, AV.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, AV.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, AV.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${yV})`
            }
          })
        }), (0, AV.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, AV.jsx)(LV.c, {
            onClick: rV,
            children: null === CV ? qV("general:back") : qV("memberCores:backToGame", {
              game: CV.gameName
            })
          })
        }), (0, AV.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, AV.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: qV("memberCores:title")
          }), xV && (0, AV.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, AV.jsx)(XV.c, {})
          }), null === pV && !xV && (0, AV.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, AV.jsx)(dV.e, {
              name: "face-dizzy"
            }), (0, AV.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: qV("memberCores:loadFailed")
            }), (0, AV.jsx)(LV.d, {
              className: "MemberCoresButton",
              loading: ZV,
              onClick: () => {
                WV(!0), iV.b.refresh().finally((() => {
                  WV(!1)
                }))
              },
              children: qV("general:tryAgain")
            })]
          }), null !== pV && (0, AV.jsxs)(AV.Fragment, {
            children: [(pV.ownedCores > 0 || null !== BV.subscription || BV.loadFailed) && (0, AV.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [pV.ownedCores > 0 && (0, AV.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, AV.jsx)(OV.e, {
                  mine: pV,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, AV.jsx)(MV.d, {
                management: BV,
                backsMemberships: vV.length > 0
              }), (null === (gV = null !== DV && void 0 !== DV ? DV : mV) || void 0 === gV ? void 0 : gV.subscription.actions.planChangedToday) && (0, AV.jsx)("div", {
                className: "MemberCoresNote",
                children: qV(eV.g)
              })]
            }), NV && (0, AV.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, AV.jsx)(LV.h, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: CV.sku
                },
                onClick: rV,
                children: qV("memberCores:backToGame", {
                  game: CV.gameName
                })
              }), (0, AV.jsx)("div", {
                className: "MemberCoresNote",
                children: qV("memberCores:joinOnReturn", {
                  membership: CV.membership
                })
              })]
            }), null !== DV && (0, AV.jsx)(UV, {
              management: BV,
              renewalMoves: DV,
              ownedCores: pV.ownedCores,
              delegations: vV
            }), vV.length > 0 && (0, AV.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, AV.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: qV("memberCores:memberships")
              }), nV && (0, AV.jsx)("div", {
                className: "MemberCoresNote",
                children: qV("memberCores:coresEnded")
              }), (0, AV.jsx)("div", {
                className: "MemberCoresList",
                children: vV.map((VV => {
                  var GV;
                  return (0, AV.jsx)(oV.e, {
                    delegation: VV,
                    endsAt: null !== (GV = SV.get(VV.delegationId)) && void 0 !== GV ? GV : null
                  }, VV.delegationId)
                }))
              })]
            }), null !== mV && (0, AV.jsx)(JV.d, {
              upgrading: mV,
              startOnCores: zV,
              saysWhyClosed: !1
            }), PV && (0, AV.jsx)(TV, {
              noneSold: sV ? bV : null,
              startOnCores: zV,
              loadingLevels: null !== (tV = null === HV || void 0 === HV ? void 0 : HV.levels) && void 0 !== tV ? tV : []
            }), sV && !PV && bV, (HV || pV.freeCores > 0) && !NV && (0, AV.jsx)(uV, {
              whereToLook: pV.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10120: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = FV(1565);

    function iV(VV, GV, FV) {
      const iV = (0, kV.p)(VV, GV),
        lV = FV.map((VV => {
          let {
            membershipName: GV,
            game: FV
          } = VV;
          return null === FV ? GV : (0, kV.A)(iV, "memberCores:membershipInGame", {
            membership: GV,
            game: FV.name
          })
        }));
      return new Intl.ListFormat(iV, {
        type: "conjunction"
      }).format(lV)
    }
  },
  7988: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1897),
      fV = FV(1988),
      KV = FV(5241),
      yV = FV(862),
      IV = FV(5179),
      dV = FV(6555),
      XV = FV(1444);

    function MV(VV) {
      let {
        game: GV
      } = VV;
      const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kV = (0, IV.h)(GV, FV),
        MV = (0, KV.g)(kV),
        LV = void 0 !== MV.blurhash;
      return (0, XV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
          loaderType: "Secondary"
        }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
          className: iV()("SchematicImage", dV.h, {
            SchematicImageFadeIn: MV.fadeIn && !LV
          }),
          style: (0, dV.g)(MV),
          children: (0, XV.jsx)(dV.d, {
            image: MV
          })
        }), MV.failed && (0, XV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, XV.jsx)(lV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10038: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(76),
      iV = FV(2054),
      lV = FV(2645),
      fV = FV(1422);

    function KV() {
      const VV = (0, iV.o)();
      (0, kV.useEffect)((() => {
        lV.gameBridge.send("leaveGame", {
          reloadPath: null
        }), fV.f.close({
          gameState: "landingPage"
        })
      }), [VV.key])
    }
  },
  10036: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV
    });
    var kV = FV(797),
      iV = FV(2043),
      lV = FV(7053),
      fV = FV(10038),
      KV = FV(1472);

    function yV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const GV = (0, iV.useNavigatePreserveSearch)(),
        {
          userContext: FV
        } = (0, KV.e)();
      (0, fV.d)();
      const yV = () => {
        const lV = (0, iV.getPreviousLocation)();
        null !== VV ? GV(lV === VV ? -1 : VV) : null === lV || lV.startsWith("/play") ? GV((0, kV.h)({
          name: FV.getPlayerName()
        })) : GV(-1)
      };
      return (0, lV.e)(yV), yV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);