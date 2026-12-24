export const id = 151;
export const ids = [151];
export const modules = {
  10315: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return ii.active.reduce(((ii, ui) => ii + ui.cores), ui)
    }

    function Ri(ii, ui, Ui) {
      const Ri = ui - ii.freeCores;
      if (Ri <= 0) return null;
      const Wi = ei(ii, ui);
      if (ii.ownedCores < ui) return {
        shortBy: Ri,
        kind: "ownTooFew",
        owned: ii.ownedCores,
        delegated: Wi - ui,
        upgradeTo: Wi
      };
      const mi = Wi - ii.ownedCores;
      let li = 0;
      const Gi = [],
        Ii = [];
      for (const ei of ii.active) ei.unlocked || ei.lockedUntil <= Ui ? (li += ei.cores, Gi.push(ei)) : Ii.push(ei);
      if (li >= mi) return {
        shortBy: Ri,
        kind: "freeable",
        upgradeTo: Wi
      };
      Ii.sort(((ii, ui) => ii.lockedUntil - ui.lockedUntil));
      let vi = Ui;
      for (const ei of Ii) {
        if (li >= mi && ei.lockedUntil > vi) break;
        vi = ei.lockedUntil, Gi.push(ei), li += ei.cores
      }
      Gi.sort(((ii, ui) => ui.cores - ii.cores));
      const Si = [];
      let Pi = 0,
        Di = 0;
      for (const [ei, Qi] of Gi.entries()) {
        if (Pi >= mi) break;
        Si.push(Qi), Pi += Qi.cores, Di = ei
      }
      const Zi = Si[Si.length - 1],
        Xi = Gi.findLast(((ii, ui) => ui > Di && Pi - Zi.cores + ii.cores >= mi));
      return void 0 !== Xi && (Si[Si.length - 1] = Xi), {
        shortBy: Ri,
        kind: "locked",
        until: vi,
        toEnd: Si,
        upgradeTo: Wi
      }
    }

    function Wi(ii, ui) {
      return ui && "ownTooFew" === (null === ii || void 0 === ii ? void 0 : ii.kind) && 0 === ii.owned && 0 === ii.delegated
    }

    function mi(ii) {
      return "ownTooFew" === ii.kind && 0 === ii.owned && ii.delegated > 0
    }
    Ui.d(ui, {
      b: () => Ri,
      d: () => mi,
      g: () => ei,
      j: () => Wi
    })
  },
  10267: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => ci
    });
    var ei = Ui(80),
      Ri = Ui(10270),
      Wi = Ui(10278),
      mi = Ui(10292),
      li = Ui(10297),
      Gi = Ui(7820),
      Ii = Ui(1470),
      vi = Ui(1845),
      Si = Ui(1956),
      Pi = Ui(10304),
      Di = Ui(1939),
      Zi = Ui(10242),
      Xi = Ui(1397),
      Qi = Ui(5097),
      zi = Ui(10313),
      Yi = Ui(10315),
      di = Ui(10318),
      si = Ui(10324),
      Oi = Ui(10337),
      ti = Ui(5180),
      Ti = Ui(10341),
      qi = Ui(1366);

    function gi(ii) {
      let {
        noneSold: ui,
        startOnCores: Ui,
        loadingLevels: ei
      } = ii;
      const {
        t: Ri
      } = (0, Ii.H)(), {
        plans: Wi,
        loadFailed: li,
        retry: Gi,
        purchaseUnderWay: vi,
        subscribeHeld: Pi,
        notice: Di,
        subscribePlan: Zi
      } = (0, mi.d)(ti.d);
      return li ? (0, qi.jsx)(Ti.h, {
        retry: Gi
      }) : 0 === (null === Wi || void 0 === Wi ? void 0 : Wi.length) ? ui : null === Wi && 0 === ei.length ? null === ui ? null : (0, qi.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, qi.jsx)(Si.e, {})
      }) : (0, qi.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, qi.jsx)("div", {
          className: "MemberCoresNote",
          children: Ri("memberCores:getNote")
        }), (0, qi.jsx)(Ti.d, {
          plans: Wi,
          loadingLevels: ei,
          actionLabel: ii => Ri("payments:subscribe", {
            price: ii
          }),
          busy: vi,
          paymentPending: Pi,
          notice: Di,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: Ui,
          onChoose: ii => {
            Zi(ii, "memberCores")
          }
        })]
      })
    }
    var ri = Ui(2735),
      ki = Ui(10283),
      ji = Ui(5361),
      ni = Ui(1803),
      Vi = Ui(2990),
      Hi = Ui(10332),
      Ei = Ui(10344);

    function fi(ii) {
      let {
        management: ui,
        renewalMoves: Ui,
        ownedCores: Ri,
        delegations: li
      } = ii;
      const {
        t: Gi,
        selectedLanguage: vi
      } = (0, Ii.H)(), [Si, Pi] = (0, ei.useState)(!1), {
        plans: Di,
        loadFailed: Zi,
        retry: Xi
      } = (0, mi.d)(ti.d), {
        subscription: Qi,
        levels: zi,
        movingTo: Yi
      } = Ui, {
        busy: di,
        change: si
      } = ui, Oi = ii => (0, Hi.d)(vi.code, ii, Qi.info.currentPeriodEnd), gi = null === Di ? null : (0, Wi.i)(Di, zi), fi = zi.every((ii => ii < Ri)), Ni = Qi.actions.planChangedToday;
      return (0, qi.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== Yi && (0, qi.jsxs)("div", {
          className: "MemberCoresNote",
          children: [Gi("memberCores:movingTo", {
            cores: (0, ri.C)(Yi),
            date: Oi("memberCores:movingTo")
          }), Qi.actions.cancelChangeAtRenewal && (0, qi.jsxs)(qi.Fragment, {
            children: [" ", (0, qi.jsx)(Vi.d, {
              disabled: di,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                si({
                  changeAtRenewalTo: null
                })
              },
              children: Gi("memberCores:keepPlan", {
                cores: (0, ri.C)(Ri)
              })
            })]
          })]
        }), !Si && zi.length > 0 && 0 !== (null === gi || void 0 === gi ? void 0 : gi.length) && (0, qi.jsx)(Vi.d, {
          className: "MemberCoresRenewalLink",
          disabled: di || Ni,
          onClick: () => {
            Pi(!0)
          },
          children: fi ? Gi("memberCores:moveDown") : Gi("memberCores:changeAtRenewal", {
            date: Oi("memberCores:changeAtRenewal")
          })
        }), Si && Zi && (0, qi.jsx)(Ti.h, {
          retry: Xi
        }), Si && !Zi && (0, qi.jsx)(Ti.d, {
          plans: gi,
          loadingLevels: zi,
          actionLabel: () => Gi("memberCores:moveOn", {
            date: Oi("memberCores:moveOn")
          }),
          busy: di,
          notice: null,
          closed: Ni,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...zi),
          onChoose: ii => {
            si({
              changeAtRenewalTo: ii.pkg.productId
            }, (() => async function(ii, ui, Ui, ei, Ri) {
              const Wi = (0, ri.C)(ii.cores),
                mi = (0, ri.C)(ui),
                li = Ui.length > 0,
                Gi = 1 === Ui.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                vi = (0, ji.d)(((ii, ui) => (0, Ii.C)(ei, ii, ui)), ii.pkg, "long");
              return !0 === await ni.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: li ? Gi : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: Wi,
                    date: (0, Hi.d)(ei, "memberCores:moveTitle", Ri)
                  },
                  subtitle: li ? {
                    owned: mi,
                    cores: Wi,
                    price: vi,
                    memberships: (0, Ei.b)(ei, Gi, Ui)
                  } : {
                    owned: mi,
                    cores: Wi,
                    price: vi
                  },
                  confirmText: {
                    cores: Wi
                  },
                  cancelText: {
                    cores: mi
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: li ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(ii, Ri, (0, ki.d)(li, ii.cores), vi.code, Qi.info.currentPeriodEnd))).then((ii => {
              Pi(ii)
            }))
          }
        })]
      })
    }
    var Ni = Ui(10347),
      yi = Ui(5961);

    function Ki(ii) {
      var ui;
      let {
        whereToLook: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ii.H)(), Ri = null !== (ui = (0, di.c)()) && void 0 !== ui ? ui : [];
      return 0 !== Ri.length || Ui ? (0, qi.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === Ri.length && (0, qi.jsx)("div", {
          className: "MemberCoresNote",
          children: ei("memberCores:emptyNote")
        }), Ri.length > 0 && (0, qi.jsxs)(qi.Fragment, {
          children: [(0, qi.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: ei("memberCores:storePitch")
          }), (0, qi.jsx)(zi.c, {
            games: Ri,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function ci() {
      var ii, ui, Ui, zi, ti;
      const {
        t: Ti
      } = (0, Ii.H)(), {
        isUserContextUpdating: ri
      } = (0, Xi.d)(), {
        data: ki,
        failed: ji
      } = (0, Ri.g)(), ni = (0, li.d)(Wi.u, !0), Vi = (0, mi.g)(ni), Hi = (0, mi.f)(ni), Ei = (0, yi.f)(), ci = (0, Zi.c)(null !== (ii = null === Ei || void 0 === Ei ? void 0 : Ei.gamePath) && void 0 !== ii ? ii : null), [oi, Fi] = (0, ei.useState)(!1), xi = null !== (ui = null === ki || void 0 === ki ? void 0 : ki.active) && void 0 !== ui ? ui : [], ai = (0, Wi.q)(ni.subscription, null !== (Ui = null === Hi || void 0 === Hi ? void 0 : Hi.movingTo) && void 0 !== Ui ? Ui : null, xi), Ai = ni.loaded && null === ni.subscription, Mi = (0, di.g)(Ai), bi = (0, Ri.e)(ki, ni), Ji = null === ki && (!ji || ri), wi = null !== ki && 0 === ki.ownedCores && 0 === xi.length, Bi = null !== Ei && null !== ki && ki.freeCores >= Ei.cores, Li = null === Ei || null === ki ? 0 : (0, Yi.g)(ki, Ei.cores), Ci = (0, qi.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, qi.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: Ti("memberCores:noCores")
        })
      });
      return (0, qi.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, qi.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, qi.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Gi})`
            }
          })
        }), (0, qi.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, qi.jsx)(Di.b, {
            onClick: ci,
            children: null === Ei ? Ti("general:back") : Ti("memberCores:backToGame", {
              game: Ei.gameName
            })
          })
        }), (0, qi.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, qi.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: Ti("memberCores:title")
          }), Ji && (0, qi.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, qi.jsx)(Si.e, {})
          }), null === ki && !Ji && (0, qi.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, qi.jsx)(vi.e, {
              name: "face-dizzy"
            }), (0, qi.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: Ti("memberCores:loadFailed")
            }), (0, qi.jsx)(Di.e, {
              className: "MemberCoresButton",
              loading: oi,
              onClick: () => {
                Fi(!0), Ri.b.refresh().finally((() => {
                  Fi(!1)
                }))
              },
              children: Ti("general:tryAgain")
            })]
          }), null !== ki && (0, qi.jsxs)(qi.Fragment, {
            children: [(ki.ownedCores > 0 || null !== ni.subscription || ni.loadFailed) && (0, qi.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [ki.ownedCores > 0 && (0, qi.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, qi.jsx)(Oi.d, {
                  mine: ki,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, qi.jsx)(Pi.b, {
                management: ni,
                backsMemberships: xi.length > 0
              }), (null === (zi = null !== Hi && void 0 !== Hi ? Hi : Vi) || void 0 === zi ? void 0 : zi.subscription.actions.planChangedToday) && (0, qi.jsx)("div", {
                className: "MemberCoresNote",
                children: Ti(Qi.g)
              })]
            }), Bi && (0, qi.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, qi.jsx)(Di.j, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: Ei.sku
                },
                onClick: ci,
                children: Ti("memberCores:backToGame", {
                  game: Ei.gameName
                })
              }), (0, qi.jsx)("div", {
                className: "MemberCoresNote",
                children: Ti("memberCores:joinOnReturn", {
                  membership: Ei.membership
                })
              })]
            }), null !== Hi && (0, qi.jsx)(fi, {
              management: ni,
              renewalMoves: Hi,
              ownedCores: ki.ownedCores,
              delegations: xi
            }), xi.length > 0 && (0, qi.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, qi.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: Ti("memberCores:memberships")
              }), bi && (0, qi.jsx)("div", {
                className: "MemberCoresNote",
                children: Ti("memberCores:coresEnded")
              }), (0, qi.jsx)("div", {
                className: "MemberCoresList",
                children: xi.map((ii => {
                  var ui;
                  return (0, qi.jsx)(si.c, {
                    delegation: ii,
                    endsAt: null !== (ui = ai.get(ii.delegationId)) && void 0 !== ui ? ui : null
                  }, ii.delegationId)
                }))
              })]
            }), null !== Vi && (0, qi.jsx)(Ni.c, {
              upgrading: Vi,
              startOnCores: Li,
              saysWhyClosed: !1
            }), Ai && (0, qi.jsx)(gi, {
              noneSold: wi ? Ci : null,
              startOnCores: Li,
              loadingLevels: null !== (ti = null === Mi || void 0 === Mi ? void 0 : Mi.levels) && void 0 !== ti ? ti : []
            }), wi && !Ai && Ci, (Mi || ki.freeCores > 0) && !Bi && (0, qi.jsx)(Ki, {
              whereToLook: ki.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10344: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(1470);

    function Ri(ii, ui, Ui) {
      const Ri = (0, ei.s)(ii, ui),
        Wi = Ui.map((ii => {
          let {
            membershipName: ui,
            game: Ui
          } = ii;
          return null === Ui ? ui : (0, ei.C)(Ri, "memberCores:membershipInGame", {
            membership: ui,
            game: Ui.name
          })
        }));
      return new Intl.ListFormat(Ri, {
        type: "conjunction"
      }).format(Wi)
    }
  },
  8251: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1845),
      mi = Ui(1956),
      li = Ui(5526),
      Gi = Ui(829),
      Ii = Ui(5444),
      vi = Ui(6831),
      Si = Ui(1366);

    function Pi(ii) {
      let {
        game: ui
      } = ii;
      const Ui = (0, Gi.is99NightsCrazyGamesBundle)() ? "large" : "small",
        ei = (0, Ii.c)(ui, Ui),
        Pi = (0, li.f)(ei),
        Di = void 0 !== Pi.blurhash;
      return (0, Si.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Pi.isLoading && !Di && (0, Si.jsx)(mi.e, {
          loaderType: "Secondary"
        }), !Pi.failed && (null !== Pi.src || Di) && (0, Si.jsx)("div", {
          className: Ri()("SchematicImage", vi.j, {
            SchematicImageFadeIn: Pi.fadeIn && !Di
          }),
          style: (0, vi.g)(Pi),
          children: (0, Si.jsx)(vi.d, {
            image: Pi
          })
        }), Pi.failed && (0, Si.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Si.jsx)(Wi.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10248: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li
    });
    var ei = Ui(80),
      Ri = Ui(2020),
      Wi = Ui(2616),
      mi = Ui(1329);

    function li() {
      const ii = (0, Ri.x)();
      (0, ei.useEffect)((() => {
        Wi.gameBridge.send("leaveGame", {
          reloadPath: null
        }), mi.h.close({
          gameState: "landingPage"
        })
      }), [ii.key])
    }
  },
  10242: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi
    });
    var ei = Ui(778),
      Ri = Ui(2013),
      Wi = Ui(7315),
      mi = Ui(10248),
      li = Ui(1397);

    function Gi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const ui = (0, Ri.useNavigatePreserveSearch)(),
        {
          userContext: Ui
        } = (0, li.d)();
      (0, mi.b)();
      const Gi = () => {
        const Wi = (0, Ri.getPreviousLocation)();
        null !== ii ? ui(Wi === ii ? -1 : ii) : null === Wi || Wi.startsWith("/play") ? ui((0, ei.k)({
          name: Ui.getPlayerName()
        })) : ui(-1)
      };
      return (0, Wi.d)(Gi), Gi
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);