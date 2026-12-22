export const id = 181;
export const ids = [181];
export const modules = {
  10041: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return kk.active.reduce(((kk, mk) => kk + mk.cores), mk)
    }

    function hk(kk, mk, Gk) {
      const hk = mk - kk.freeCores;
      if (hk <= 0) return null;
      const ck = Qk(kk, mk);
      if (kk.ownedCores < mk) return {
        shortBy: hk,
        kind: "ownTooFew",
        owned: kk.ownedCores,
        delegated: ck - mk,
        upgradeTo: ck
      };
      const xk = ck - kk.ownedCores;
      let Hk = 0;
      const Jk = [],
        dk = [];
      for (const Qk of kk.active) Qk.unlocked || Qk.lockedUntil <= Gk ? (Hk += Qk.cores, Jk.push(Qk)) : dk.push(Qk);
      if (Hk >= xk) return {
        shortBy: hk,
        kind: "freeable",
        upgradeTo: ck
      };
      dk.sort(((kk, mk) => kk.lockedUntil - mk.lockedUntil));
      let Zk = Gk;
      for (const Qk of dk) {
        if (Hk >= xk && Qk.lockedUntil > Zk) break;
        Zk = Qk.lockedUntil, Jk.push(Qk), Hk += Qk.cores
      }
      Jk.sort(((kk, mk) => mk.cores - kk.cores));
      const jk = [];
      let Mk = 0,
        nk = 0;
      for (const [Qk, Uk] of Jk.entries()) {
        if (Mk >= xk) break;
        jk.push(Uk), Mk += Uk.cores, nk = Qk
      }
      const ek = jk[jk.length - 1],
        Xk = Jk.findLast(((kk, mk) => mk > nk && Mk - ek.cores + kk.cores >= xk));
      return void 0 !== Xk && (jk[jk.length - 1] = Xk), {
        shortBy: hk,
        kind: "locked",
        until: Zk,
        toEnd: jk,
        upgradeTo: ck
      }
    }

    function ck(kk, mk) {
      return mk && "ownTooFew" === (null === kk || void 0 === kk ? void 0 : kk.kind) && 0 === kk.owned && 0 === kk.delegated
    }

    function xk(kk) {
      return "ownTooFew" === kk.kind && 0 === kk.owned && kk.delegated > 0
    }
    Gk.d(mk, {
      d: () => hk,
      g: () => xk,
      j: () => Qk,
      k: () => ck
    })
  },
  10002: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Kk
    });
    var Qk = Gk(68),
      hk = Gk(10009),
      ck = Gk(10014),
      xk = Gk(10021),
      Hk = Gk(10023),
      Jk = Gk(7534),
      dk = Gk(1424),
      Zk = Gk(1807),
      jk = Gk(1922),
      Mk = Gk(10025),
      nk = Gk(1913),
      ek = Gk(9976),
      Xk = Gk(1355),
      Uk = Gk(4819),
      gk = Gk(10033),
      lk = Gk(10041),
      pk = Gk(10045),
      qk = Gk(10049),
      Ck = Gk(10054),
      Rk = Gk(4915),
      Pk = Gk(10063),
      Lk = Gk(1322);

    function ik(kk) {
      let {
        noneSold: mk,
        startOnCores: Gk,
        loadingLevels: Qk
      } = kk;
      const {
        t: hk
      } = (0, dk.F)(), {
        plans: ck,
        loadFailed: Hk,
        retry: Jk,
        purchaseUnderWay: Zk,
        subscribeHeld: Mk,
        notice: nk,
        subscribePlan: ek
      } = (0, xk.d)(Rk.d);
      return Hk ? (0, Lk.jsx)(Pk.f, {
        retry: Jk
      }) : 0 === (null === ck || void 0 === ck ? void 0 : ck.length) ? mk : null === ck && 0 === Qk.length ? null === mk ? null : (0, Lk.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, Lk.jsx)(jk.b, {})
      }) : (0, Lk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, Lk.jsx)("div", {
          className: "MemberCoresNote",
          children: hk("memberCores:getNote")
        }), (0, Lk.jsx)(Pk.d, {
          plans: ck,
          loadingLevels: Qk,
          actionLabel: kk => hk("payments:subscribe", {
            price: kk
          }),
          busy: Zk,
          paymentPending: Mk,
          notice: nk,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: Gk,
          onChoose: kk => {
            ek(kk, "memberCores")
          }
        })]
      })
    }
    var Ik = Gk(2711),
      Tk = Gk(10016),
      vk = Gk(5104),
      Sk = Gk(1757),
      uk = Gk(2948),
      Dk = Gk(10051),
      ak = Gk(10072);

    function wk(kk) {
      let {
        management: mk,
        renewalMoves: Gk,
        ownedCores: hk,
        delegations: Hk
      } = kk;
      const {
        t: Jk,
        selectedLanguage: Zk
      } = (0, dk.F)(), [jk, Mk] = (0, Qk.useState)(!1), {
        plans: nk,
        loadFailed: ek,
        retry: Xk
      } = (0, xk.d)(Rk.d), {
        subscription: Uk,
        levels: gk,
        movingTo: lk
      } = Gk, {
        busy: pk,
        change: qk
      } = mk, Ck = kk => (0, Dk.c)(Zk.code, kk, Uk.info.currentPeriodEnd), ik = null === nk ? null : (0, ck.g)(nk, gk), wk = gk.every((kk => kk < hk)), Ek = Uk.actions.planChangedToday;
      return (0, Lk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== lk && (0, Lk.jsxs)("div", {
          className: "MemberCoresNote",
          children: [Jk("memberCores:movingTo", {
            cores: (0, Ik.C)(lk),
            date: Ck("memberCores:movingTo")
          }), Uk.actions.cancelChangeAtRenewal && (0, Lk.jsxs)(Lk.Fragment, {
            children: [" ", (0, Lk.jsx)(uk.b, {
              disabled: pk,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                qk({
                  changeAtRenewalTo: null
                })
              },
              children: Jk("memberCores:keepPlan", {
                cores: (0, Ik.C)(hk)
              })
            })]
          })]
        }), !jk && gk.length > 0 && 0 !== (null === ik || void 0 === ik ? void 0 : ik.length) && (0, Lk.jsx)(uk.b, {
          className: "MemberCoresRenewalLink",
          disabled: pk || Ek,
          onClick: () => {
            Mk(!0)
          },
          children: wk ? Jk("memberCores:moveDown") : Jk("memberCores:changeAtRenewal", {
            date: Ck("memberCores:changeAtRenewal")
          })
        }), jk && ek && (0, Lk.jsx)(Pk.f, {
          retry: Xk
        }), jk && !ek && (0, Lk.jsx)(Pk.d, {
          plans: ik,
          loadingLevels: gk,
          actionLabel: () => Jk("memberCores:moveOn", {
            date: Ck("memberCores:moveOn")
          }),
          busy: pk,
          notice: null,
          closed: Ek,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...gk),
          onChoose: kk => {
            qk({
              changeAtRenewalTo: kk.pkg.productId
            }, (() => async function(kk, mk, Gk, Qk, hk) {
              const ck = (0, Ik.C)(kk.cores),
                xk = (0, Ik.C)(mk),
                Hk = Gk.length > 0,
                Jk = 1 === Gk.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                Zk = (0, vk.h)(((kk, mk) => (0, dk.y)(Qk, kk, mk)), kk.pkg, "long");
              return !0 === await Sk.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: Hk ? Jk : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: ck,
                    date: (0, Dk.c)(Qk, "memberCores:moveTitle", hk)
                  },
                  subtitle: Hk ? {
                    owned: xk,
                    cores: ck,
                    price: Zk,
                    memberships: (0, ak.b)(Qk, Jk, Gk)
                  } : {
                    owned: xk,
                    cores: ck,
                    price: Zk
                  },
                  confirmText: {
                    cores: ck
                  },
                  cancelText: {
                    cores: xk
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: Hk ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(kk, hk, (0, Tk.b)(Hk, kk.cores), Zk.code, Uk.info.currentPeriodEnd))).then((kk => {
              Mk(kk)
            }))
          }
        })]
      })
    }
    var Ek = Gk(10077),
      Yk = Gk(5684);

    function Ok(kk) {
      var mk;
      let {
        whereToLook: Gk
      } = kk;
      const {
        t: Qk
      } = (0, dk.F)(), hk = null !== (mk = (0, pk.e)()) && void 0 !== mk ? mk : [];
      return 0 !== hk.length || Gk ? (0, Lk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === hk.length && (0, Lk.jsx)("div", {
          className: "MemberCoresNote",
          children: Qk("memberCores:emptyNote")
        }), hk.length > 0 && (0, Lk.jsxs)(Lk.Fragment, {
          children: [(0, Lk.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: Qk("memberCores:storePitch")
          }), (0, Lk.jsx)(gk.e, {
            games: hk,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function Kk() {
      var kk, mk, Gk, gk, Rk;
      const {
        t: Pk
      } = (0, dk.F)(), {
        isUserContextUpdating: Ik
      } = (0, Xk.b)(), {
        data: Tk,
        failed: vk
      } = (0, hk.j)(), Sk = (0, Hk.e)(ck.o, !0), uk = (0, xk.h)(Sk), Dk = (0, xk.e)(Sk), ak = (0, Yk.f)(), Kk = (0, ek.e)(null !== (kk = null === ak || void 0 === ak ? void 0 : ak.gamePath) && void 0 !== kk ? kk : null), [bk, tk] = (0, Qk.useState)(!1), Bk = null !== (mk = null === Tk || void 0 === Tk ? void 0 : Tk.active) && void 0 !== mk ? mk : [], Nk = (0, ck.n)(Sk.subscription, null !== (Gk = null === Dk || void 0 === Dk ? void 0 : Dk.movingTo) && void 0 !== Gk ? Gk : null, Bk), Wk = Sk.loaded && null === Sk.subscription, Vk = (0, pk.f)(Wk), zk = (0, hk.f)(Tk, Sk), Ak = null === Tk && (!vk || Ik), yk = null !== Tk && 0 === Tk.ownedCores && 0 === Bk.length, Fk = null !== ak && null !== Tk && Tk.freeCores >= ak.cores, fk = null === ak || null === Tk ? 0 : (0, lk.j)(Tk, ak.cores), rk = (0, Lk.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, Lk.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: Pk("memberCores:noCores")
        })
      });
      return (0, Lk.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, Lk.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, Lk.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Jk})`
            }
          })
        }), (0, Lk.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, Lk.jsx)(nk.b, {
            onClick: Kk,
            children: null === ak ? Pk("general:back") : Pk("memberCores:backToGame", {
              game: ak.gameName
            })
          })
        }), (0, Lk.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, Lk.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: Pk("memberCores:title")
          }), Ak && (0, Lk.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, Lk.jsx)(jk.b, {})
          }), null === Tk && !Ak && (0, Lk.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, Lk.jsx)(Zk.c, {
              name: "face-dizzy"
            }), (0, Lk.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: Pk("memberCores:loadFailed")
            }), (0, Lk.jsx)(nk.d, {
              className: "MemberCoresButton",
              loading: bk,
              onClick: () => {
                tk(!0), hk.d.refresh().finally((() => {
                  tk(!1)
                }))
              },
              children: Pk("general:tryAgain")
            })]
          }), null !== Tk && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(Tk.ownedCores > 0 || null !== Sk.subscription || Sk.loadFailed) && (0, Lk.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [Tk.ownedCores > 0 && (0, Lk.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, Lk.jsx)(Ck.d, {
                  mine: Tk,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, Lk.jsx)(Mk.b, {
                management: Sk,
                backsMemberships: Bk.length > 0
              }), (null === (gk = null !== Dk && void 0 !== Dk ? Dk : uk) || void 0 === gk ? void 0 : gk.subscription.actions.planChangedToday) && (0, Lk.jsx)("div", {
                className: "MemberCoresNote",
                children: Pk(Uk.h)
              })]
            }), Fk && (0, Lk.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, Lk.jsx)(nk.k, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: ak.sku
                },
                onClick: Kk,
                children: Pk("memberCores:backToGame", {
                  game: ak.gameName
                })
              }), (0, Lk.jsx)("div", {
                className: "MemberCoresNote",
                children: Pk("memberCores:joinOnReturn", {
                  membership: ak.membership
                })
              })]
            }), null !== Dk && (0, Lk.jsx)(wk, {
              management: Sk,
              renewalMoves: Dk,
              ownedCores: Tk.ownedCores,
              delegations: Bk
            }), Bk.length > 0 && (0, Lk.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, Lk.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: Pk("memberCores:memberships")
              }), zk && (0, Lk.jsx)("div", {
                className: "MemberCoresNote",
                children: Pk("memberCores:coresEnded")
              }), (0, Lk.jsx)("div", {
                className: "MemberCoresList",
                children: Bk.map((kk => {
                  var mk;
                  return (0, Lk.jsx)(qk.c, {
                    delegation: kk,
                    endsAt: null !== (mk = Nk.get(kk.delegationId)) && void 0 !== mk ? mk : null
                  }, kk.delegationId)
                }))
              })]
            }), null !== uk && (0, Lk.jsx)(Ek.b, {
              upgrading: uk,
              startOnCores: fk,
              saysWhyClosed: !1
            }), Wk && (0, Lk.jsx)(ik, {
              noneSold: yk ? rk : null,
              startOnCores: fk,
              loadingLevels: null !== (Rk = null === Vk || void 0 === Vk ? void 0 : Vk.levels) && void 0 !== Rk ? Rk : []
            }), yk && !Wk && rk, (Vk || Tk.freeCores > 0) && !Fk && (0, Lk.jsx)(Ok, {
              whereToLook: Tk.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10072: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    var Qk = Gk(1424);

    function hk(kk, mk, Gk) {
      const hk = (0, Qk.o)(kk, mk),
        ck = Gk.map((kk => {
          let {
            membershipName: mk,
            game: Gk
          } = kk;
          return null === Gk ? mk : (0, Qk.y)(hk, "memberCores:membershipInGame", {
            membership: mk,
            game: Gk.name
          })
        }));
      return new Intl.ListFormat(hk, {
        type: "conjunction"
      }).format(ck)
    }
  },
  9981: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(1991),
      ck = Gk(2579),
      xk = Gk(1298);

    function Hk() {
      const kk = (0, hk.n)();
      (0, Qk.useEffect)((() => {
        ck.gameBridge.send("leaveGame", {
          reloadPath: null
        }), xk.f.close({
          gameState: "landingPage"
        })
      }), [kk.key])
    }
  },
  9976: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk
    });
    var Qk = Gk(763),
      hk = Gk(1976),
      ck = Gk(6983),
      xk = Gk(9981),
      Hk = Gk(1355);

    function Jk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const mk = (0, hk.useNavigatePreserveSearch)(),
        {
          userContext: Gk
        } = (0, Hk.b)();
      (0, xk.b)();
      const Jk = () => {
        const ck = (0, hk.getPreviousLocation)();
        null !== kk ? mk(ck === kk ? -1 : kk) : null === ck || ck.startsWith("/play") ? mk((0, Qk.d)({
          name: Gk.getPlayerName()
        })) : mk(-1)
      };
      return (0, ck.c)(Jk), Jk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);