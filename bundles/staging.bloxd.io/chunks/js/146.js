export const id = 146;
export const ids = [146];
export const modules = {
  10049: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => gk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(2711),
      Hk = Gk(757),
      Jk = Gk(2010),
      dk = Gk(10009),
      Zk = Gk(1424),
      jk = Gk(1757),
      Mk = Gk(1976),
      nk = Gk(7909),
      ek = Gk(1913),
      Xk = Gk(10051),
      Uk = Gk(1322);
    const gk = (0, ck.memo)((function(kk) {
      var mk;
      let {
        delegation: Gk,
        endsAt: Qk,
        compact: gk = !1
      } = kk;
      const {
        t: lk,
        selectedLanguage: pk
      } = (0, Zk.F)(), [qk, Ck] = (0, ck.useState)(!1), [Rk, Pk] = (0, ck.useState)(null), {
        delegationId: Lk,
        game: ik,
        membershipName: Ik,
        cores: Tk,
        lockedUntil: vk,
        unlocked: Sk
      } = Gk, uk = null !== (mk = null === ik || void 0 === ik ? void 0 : ik.name) && void 0 !== mk ? mk : lk("memberCores:unavailableGame"), Dk = (0, xk.C)(Tk), ak = Sk || Date.now() >= vk, wk = kk => lk("memberCores:lockedUntil", {
        date: (0, Xk.c)(pk.code, "memberCores:lockedUntil", kk)
      });
      let Ek = null;
      null !== Qk ? Ek = lk("memberCores:endsOn", {
        date: (0, Xk.c)(pk.code, "memberCores:endsOn", Qk)
      }) : ak || (Ek = wk(vk));
      const Yk = async () => {
        var kk;
        if (await async function(kk, mk, Gk) {
            return !0 === await jk.NotificationProvider.showPromptPopup({
              title: null === mk ? "memberCores:endTitle" : "memberCores:endTitleInGame",
              subtitle: "memberCores:endSubtitle",
              textOpts: {
                title: {
                  membership: kk,
                  game: mk
                },
                subtitle: {
                  cores: Gk
                },
                cancelText: {
                  membership: kk
                }
              },
              confirmText: "memberCores:end",
              confirmTooltip: "",
              cancelText: "memberCores:keep",
              cancelTooltip: "",
              tone: "destructive",
              unlockPointerKey: "memberCoreEnd"
            }).getResult()
          }(Ik, null !== (kk = null === ik || void 0 === ik ? void 0 : ik.name) && void 0 !== kk ? kk : null, Dk)) {
          Ck(!0), Pk(null);
          try {
            const kk = await dk.d.end(Lk);
            "locked" === kk.outcome && Pk(wk(kk.lockedUntil))
          } catch (mk) {
            console.error("MemberCores: ending a delegation failed:", mk), Pk(lk("memberCores:endFailed"))
          } finally {
            Ck(!1)
          }
        }
      };
      return (0, Uk.jsxs)("div", {
        className: hk()("MemberCoreDelegation", {
          MemberCoreDelegationCompact: gk
        }),
        children: [!gk && null !== ik && (0, Uk.jsx)(Mk.LinkPreserveSearch, {
          "aria-label": ik.name,
          to: (0, Jk.w)((0, Hk.A)(ik.schematicId), null === ik.urlId ? null : {
            urlId: ik.urlId,
            name: ik.name
          }),
          children: (0, Uk.jsx)("div", {
            className: "MemberCoreDelegationImage",
            children: (0, Uk.jsx)(nk.d, {
              game: ik
            })
          })
        }), !gk && null === ik && (0, Uk.jsx)("div", {
          className: "MemberCoreDelegationImage"
        }), (0, Uk.jsxs)("div", {
          className: "MemberCoreDelegationText",
          children: [(0, Uk.jsx)("div", {
            className: "MemberCoreDelegationName",
            children: Ik
          }), (0, Uk.jsx)("div", {
            className: "MemberCoreDelegationGameName",
            children: uk
          }), (0, Uk.jsx)("div", {
            className: "MemberCoreDelegationStatus",
            children: null === Ek ? Dk : `${Dk} \xb7 ${Ek}`
          }), null !== Rk && (0, Uk.jsx)("div", {
            className: "MemberCoreDelegationError",
            children: Rk
          })]
        }), (0, Uk.jsxs)("div", {
          className: "MemberCoreDelegationActions",
          children: [ak && (0, Uk.jsx)(ek.S, {
            className: "MemberCoreDelegationButton",
            loading: qk,
            padDestructive: !0,
            onClick: () => {
              Yk()
            },
            children: lk("memberCores:end")
          }), !1]
        })]
      })
    }))
  },
  10063: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => lk,
      f: () => qk,
      i: () => gk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(2711),
      Hk = Gk(5104),
      Jk = Gk(10014),
      dk = Gk(1424),
      Zk = Gk(5012),
      jk = Gk(5044),
      Mk = Gk(4204),
      nk = Gk(5347),
      ek = Gk(1913),
      Xk = Gk(5353),
      Uk = Gk(1322);

    function gk(kk, mk) {
      var Gk, Qk, hk;
      let ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return null === kk ? null : null !== (Gk = null !== (Qk = null !== (hk = kk.find((kk => kk.cores === mk))) && void 0 !== hk ? hk : (0, Jk.s)(kk, ck)) && void 0 !== Qk ? Qk : kk.at(-1)) && void 0 !== Gk ? Gk : null
    }

    function lk(kk) {
      var mk;
      let {
        plans: Gk,
        loadingLevels: Qk = xk.v,
        actionLabel: hk,
        busy: Jk,
        paymentPending: Mk = !1,
        notice: lk,
        closed: qk = !1,
        analyticsClick: Ck,
        quiet: Rk = !1,
        startOnCores: Pk = 0,
        Ue: Lk,
        onChoose: ik
      } = kk;
      const {
        t: Ik
      } = (0, dk.F)(), Tk = Rk ? ek.d : ek.k, [vk, Sk] = (0, ck.useState)(null), uk = void 0 === Lk ? vk : Lk.cores, Dk = gk(Gk, uk, Pk), ak = null === Dk ? "\u2026" : (0, Hk.h)(Ik, Dk.pkg, "short"), wk = null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.map((kk => ({
        cores: kk.cores,
        pkg: kk.pkg
      })))) && void 0 !== mk ? mk : Qk.map((kk => ({
        cores: kk,
        pkg: null
      })));
      return (0, Uk.jsxs)(Uk.Fragment, {
        children: [(0, Uk.jsx)("div", {
          className: "MemberCorePlans",
          children: wk.map((kk => {
            let {
              cores: mk,
              pkg: Qk
            } = kk;
            return (0, Uk.jsx)(pk, {
              cores: mk,
              pkg: Qk,
              picked: !qk && mk === (null === Dk || void 0 === Dk ? void 0 : Dk.cores),
              off: qk,
              disabled: null === Gk || Jk || Mk || qk,
              onPick: void 0 === Lk ? Sk : Lk.set
            }, mk)
          }))
        }), (0, Uk.jsx)(Tk, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === Dk || Mk || qk,
          loading: Jk,
          onClick: () => {
            const kk = Dk;
            Sk(kk.cores), ik(kk)
          },
          analyticsClick: Ck,
          children: (0, Uk.jsxs)("span", {
            className: "MemberCorePlanActionLabel",
            children: [(0, Uk.jsx)("span", {
              children: (0, Uk.jsx)(Xk.b, {
                label: hk(ak),
                price: null === Dk ? ak : (0, Zk.i)(Dk.pkg)
              })
            }), (0, Uk.jsx)("span", {
              className: "MemberCorePlanRecurring",
              children: Ik("payments:recurring")
            })]
          })
        }), (0, Uk.jsx)(jk.c, {
          notice: lk,
          className: "SmallTextBold MemberCorePlansNotice"
        }), (null === lk || void 0 === lk ? void 0 : lk.offersRestore) && (0, Uk.jsx)(nk.c, {})]
      })
    }
    const pk = (0, ck.memo)((function(kk) {
      let {
        cores: mk,
        pkg: Gk,
        picked: Qk,
        off: ck,
        disabled: Jk,
        onPick: jk
      } = kk;
      const {
        t: nk
      } = (0, dk.F)(), ek = null === Gk ? null : {
        price: (0, Zk.i)(Gk),
        label: (0, Hk.h)(nk, Gk, "short")
      };
      return (0, Uk.jsxs)("button", {
        type: "button",
        className: hk()("MemberCorePlan", {
          Selected: Qk,
          Off: ck
        }),
        "aria-pressed": Qk,
        "aria-label": null === ek ? (0, xk.C)(mk) : `${(0,xk.C)(mk)}, ${ek.label}`,
        disabled: Jk,
        onClick: () => {
          jk(mk)
        },
        children: [(0, Uk.jsx)(Mk.c, {
          amount: mk,
          className: "MemberCorePlanCount"
        }), (0, Uk.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === ek && "\u2026", null !== ek && (0, Uk.jsx)(Xk.b, {
            ...ek
          })]
        })]
      })
    }));

    function qk(kk) {
      let {
        retry: mk
      } = kk;
      return (0, Uk.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, Uk.jsx)(jk.f, {
          messageKey: "memberCores:plansLoadFailed",
          retry: mk,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }
  },
  10077: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk
    });
    var Qk = Gk(10014),
      hk = Gk(4819),
      ck = Gk(4915),
      xk = Gk(10021),
      Hk = Gk(1424),
      Jk = Gk(10063),
      dk = Gk(1322);

    function Zk(kk) {
      let {
        upgrading: mk,
        quiet: Gk = !1,
        Ue: Zk,
        startOnCores: jk = 0,
        saysWhyClosed: Mk = !0
      } = kk;
      const {
        t: nk
      } = (0, Hk.F)(), {
        plans: ek,
        loadFailed: Xk,
        retry: Uk,
        purchaseUnderWay: gk,
        subscribeHeld: lk,
        notice: pk,
        changePlan: qk
      } = (0, xk.d)(ck.d), Ck = null === ek ? null : (0, Qk.g)(ek, mk.levels), Rk = mk.subscription.actions.planChangedToday;
      return Xk ? (0, dk.jsx)(Jk.f, {
        retry: Uk
      }) : 0 === (null === Ck || void 0 === Ck ? void 0 : Ck.length) ? null : (0, dk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, dk.jsx)("h2", {
          className: "MemberCoresSectionTitle",
          children: nk("memberCores:biggerPlans")
        }), (0, dk.jsx)("div", {
          className: "MemberCoresNote",
          children: nk("memberCores:upgradeStartsToday")
        }), (0, dk.jsx)(Jk.d, {
          plans: Ck,
          loadingLevels: mk.levels,
          quiet: Gk,
          Ue: Zk,
          startOnCores: !0 === (null === Ck || void 0 === Ck ? void 0 : Ck.some((kk => kk.cores >= jk))) ? jk : 0,
          actionLabel: kk => nk("payments:upgrade", {
            price: kk
          }),
          busy: gk,
          paymentPending: lk,
          notice: null !== pk && void 0 !== pk ? pk : Rk && Mk ? {
            kind: "info",
            key: hk.h
          } : null,
          closed: Rk,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: kk => {
            qk(mk, kk, "memberCores").then((kk => {
              "failed" === (null === kk || void 0 === kk ? void 0 : kk.kind) && kk.errorKey === hk.g && mk.reload()
            }))
          }
        })]
      })
    }
  },
  10054: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk
    });
    var Qk = Gk(1424),
      hk = Gk(4204),
      ck = Gk(1322);

    function xk(kk) {
      let {
        mine: mk,
        amountClassName: Gk
      } = kk;
      const {
        t: xk
      } = (0, Qk.F)();
      return (0, ck.jsxs)(ck.Fragment, {
        children: [(0, ck.jsx)(hk.c, {
          amount: mk.freeCores,
          className: Gk
        }), xk(1 === mk.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
          owned: String(mk.ownedCores)
        })]
      })
    }
  },
  10025: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk
    });
    var Qk = Gk(1424),
      hk = Gk(5145),
      ck = Gk(1322);
    const xk = {
        keepsUntil: "memberCores:cancelKeepsUntil",
        endsNow: "memberCores:cancelEndsNow"
      },
      Hk = {
        appStore: {
          manage: "memberCores:changeOrCancelInStore"
        },
        googlePlay: {
          renewingNote: "memberCores:newPlanAfterCancel"
        }
      };

    function Jk(kk) {
      let {
        management: mk,
        backsMemberships: Gk
      } = kk;
      const {
        t: Jk
      } = (0, Qk.F)();
      return (0, ck.jsx)(hk.i, {
        management: mk,
        name: Jk("memberCores:planName"),
        cancelSubtitleKeys: Gk ? xk : void 0,
        storePageKeys: Hk
      })
    }
  },
  10051: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk
    });
    var Qk = Gk(1424);

    function hk(kk, mk, Gk) {
      return (0, Qk.e)(kk, mk, function(kk) {
        return 6e4 * Math.ceil(kk / 6e4)
      }(Gk), {
        month: "short",
        day: "numeric"
      })
    }
  },
  7909: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1807),
      xk = Gk(1922),
      Hk = Gk(5240),
      Jk = Gk(822),
      dk = Gk(5189),
      Zk = Gk(6507),
      jk = Gk(1322);

    function Mk(kk) {
      let {
        game: mk
      } = kk;
      const Gk = (0, Jk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Qk = (0, dk.c)(mk, Gk),
        Mk = (0, Hk.e)(Qk),
        nk = void 0 !== Mk.blurhash;
      return (0, jk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
          loaderType: "Secondary"
        }), !Mk.failed && (null !== Mk.src || nk) && (0, jk.jsx)("div", {
          className: hk()("SchematicImage", Zk.f, {
            SchematicImageFadeIn: Mk.fadeIn && !nk
          }),
          style: (0, Zk.d)(Mk),
          children: (0, jk.jsx)(Zk.b, {
            image: Mk
          })
        }), Mk.failed && (0, jk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, jk.jsx)(ck.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10033: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Uk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(2711),
      Hk = Gk(757),
      Jk = Gk(2010),
      dk = Gk(1935),
      Zk = Gk(1424),
      jk = Gk(4204),
      Mk = Gk(1976),
      nk = Gk(7909),
      ek = Gk(1322);
    const Xk = (0, ck.memo)((function(kk) {
      let {
        entry: {
          game: mk,
          fewestCores: Gk
        },
        lit: Qk,
        analyticsValue: ck,
        onClick: Xk
      } = kk;
      const {
        t: Uk
      } = (0, Zk.F)(), {
        schematicId: gk,
        name: lk
      } = mk, pk = Uk("memberCores:gameFrom", {
        cores: (0, xk.C)(Gk)
      });
      return (0, ek.jsx)("li", {
        className: hk()("MemberCoresGameTile", {
          MemberCoresGameTileLit: Qk
        }),
        children: (0, ek.jsxs)(Mk.LinkPreserveSearch, {
          className: "MemberCoresGameTileLink",
          to: (0, Jk.w)((0, Hk.A)(gk), mk),
          showPress: !0,
          title: lk,
          ...(0, dk.getAnalyticsClickAttributes)({
            id: "store.member_cores",
            value: ck
          }),
          onClick: Xk,
          children: [(0, ek.jsxs)("span", {
            className: "MemberCoresGameTileImage",
            children: [(0, ek.jsx)(nk.d, {
              game: mk
            }), (0, ek.jsx)("span", {
              className: "MemberCoresGameTileCores",
              "aria-hidden": !0,
              children: (0, ek.jsx)(jk.c, {
                amount: Gk
              })
            })]
          }), (0, ek.jsx)("span", {
            className: "MemberCoresGameTileName",
            children: lk
          }), (0, ek.jsx)("span", {
            className: "VisuallyHidden",
            children: pk
          })]
        })
      })
    }));

    function Uk(kk) {
      let {
        games: mk,
        layout: Gk,
        joinable: Qk,
        analyticsValue: ck,
        onClick: xk
      } = kk;
      return (0, ek.jsx)("ul", {
        className: hk()("MemberCoresGameTiles", {
          MemberCoresGameTilesPage: "page" === Gk,
          MemberCoresGameTilesFew: "card" === Gk && mk.length <= 3
        }),
        children: mk.map((kk => {
          var mk;
          return (0, ek.jsx)(Xk, {
            entry: kk,
            lit: null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk(kk)) && void 0 !== mk && mk,
            analyticsValue: ck,
            onClick: xk
          }, kk.game.schematicId)
        }))
      })
    }
  },
  10045: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ek,
      e: () => gk,
      f: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(2711),
      ck = Gk(2672),
      xk = Gk(10009),
      Hk = Gk(10014),
      Jk = Gk(4738),
      dk = Gk(1958),
      Zk = Gk(1362),
      jk = Gk(2702);

    function Mk(kk, mk) {
      var Gk;
      const Qk = null !== (Gk = kk.settledGames) && void 0 !== Gk ? Gk : null;
      if (null === Qk) return null;
      if (!mk) return kk.gamesOnly ??= {
        games: Qk,
        plans: []
      }, kk.gamesOnly;
      const hk = kk.settledPlans;
      return void 0 === hk ? null : (kk.withPlans ??= {
        games: Qk,
        plans: hk
      }, kk.withPlans)
    }
    const nk = new class {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.fetchGames = kk, this.fetchPlans = mk, this.now = Gk, this.current = null
      }
      peek(kk) {
        const mk = this.fresh();
        return null === mk ? null : Mk(mk, kk)
      }
      async load(kk) {
        var mk;
        const Gk = null !== (mk = this.fresh()) && void 0 !== mk ? mk : this.start();
        return kk && (Gk.plans ??= this.fetchPlans().then((kk => (Gk.settledPlans = kk, kk)))), await Promise.all([Gk.games, kk ? Gk.plans : null]), Mk(Gk, kk)
      }
      fresh() {
        return null !== this.current && this.now() < this.current.staleAt ? this.current : null
      }
      start() {
        const kk = {
          staleAt: this.now() + jk.c,
          games: this.fetchGames().then((mk => {
            let {
              games: Gk
            } = mk;
            return kk.settledGames = Gk, Gk
          }), (mk => (console.error("MemberCores: loading the games to spend MemberCores in failed:", mk), kk.settledGames = null, kk.staleAt = this.now() + 6e4, null)))
        };
        return this.current = kk, kk
      }
    }((async () => await dk.b.makeSocialApiRequest("/social/membercore-games", await Zk.userContextManager.getCurrentUserContext(), {}, {
      retries: 1,
      minTimeout: 3e3
    })), (async () => (0, Hk.j)(await (0, Jk.i)(hk.J))));

    function ek() {
      if (!(0, ck.memberCorePlansSold)()) return;
      nk.load(!0);
      const {
        data: kk,
        failed: mk
      } = xk.d.getState();
      null !== kk || mk || xk.d.refreshUnlessFetching()
    }

    function Xk(kk, mk) {
      const [Gk, hk] = (0, Qk.useState)((() => kk ? nk.peek(mk) : null));
      return (0, Qk.useEffect)((() => {
        if (!kk) return;
        let Gk = !1;
        return nk.load(mk).then((kk => {
          Gk || hk(kk)
        })), () => {
          Gk = !0
        }
      }), [kk, mk]), kk ? Gk : null
    }

    function Uk() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const mk = (0, ck.useMemberCorePlansSold)(),
        Gk = Xk(kk && mk, !0);
      return (0, Qk.useMemo)((() => null === Gk ? null : function(kk, mk) {
        const [Gk] = mk;
        return void 0 === Gk ? null : {
          games: kk,
          levels: mk.map((kk => {
            let {
              cores: mk
            } = kk;
            return mk
          })),
          smallestPlan: Gk.pkg
        }
      }(Gk.games, Gk.plans)), [Gk])
    }

    function gk() {
      var kk, mk;
      return null !== (kk = null === (mk = Xk(!0, !1)) || void 0 === mk ? void 0 : mk.games) && void 0 !== kk ? kk : null
    }
  },
  10009: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      f: () => Mk,
      j: () => jk
    });
    var Qk = Gk(68),
      hk = Gk(4658),
      ck = Gk(1958),
      xk = Gk(2122),
      Hk = Gk(1355),
      Jk = Gk(1362);
    class dk extends hk.b {
      constructor() {
        super("MemberCore delegations", ((kk, mk) => ck.b.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
          retries: mk ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(xk.d, "memberships")
      }
      async end(kk) {
        const mk = {
            delegationId: kk
          },
          Gk = await this.send("/social/membercores/end", mk);
        return "ended" === Gk.outcome && this.refresh(), Gk
      }
      async endLockNow(kk) {
        const mk = {
          delegationId: kk
        };
        await this.send("/social/membercores/end-lock-now", mk), this.refresh()
      }
      async send(kk, mk) {
        return await ck.b.makeSocialApiRequest(kk, await Jk.userContextManager.getCurrentUserContext(), mk, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Zk = new dk;

    function jk() {
      const {
        userContext: kk
      } = (0, Hk.b)();
      (0, Qk.useEffect)((() => Zk.refetchWhileShown()), []);
      const mk = (0, hk.h)(Zk, !0);
      return mk.accountId === kk.whamm ? mk : {
        ...mk,
        data: null
      }
    }

    function Mk(kk, mk) {
      return null !== kk && 0 === kk.ownedCores && mk.loaded && null === mk.subscription
    }
  },
  10014: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      g: () => dk,
      j: () => xk,
      n: () => Zk,
      o: () => Hk,
      s: () => ck
    });
    var Qk = Gk(2711),
      hk = Gk(10016);

    function ck(kk, mk) {
      var Gk;
      return null !== (Gk = kk.find((kk => kk.cores >= mk))) && void 0 !== Gk ? Gk : null
    }

    function xk(kk) {
      return kk.flatMap((kk => {
        const mk = (0, Qk.G)(kk.productId);
        return null === mk ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
          cores: mk,
          pkg: kk
        }]
      })).sort(((kk, mk) => kk.cores - mk.cores))
    }
    const Hk = {
      entitlementId: Qk.y,
      placementId: Qk.J
    };

    function Jk(kk) {
      return kk.flatMap((kk => {
        const mk = (0, Qk.G)(kk);
        return null === mk ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [mk]
      }))
    }

    function dk(kk, mk) {
      return kk.filter((kk => mk.includes(kk.cores)))
    }

    function Zk(kk, mk, Gk) {
      if (null === kk) return new Map;
      let Qk = [];
      return kk.date.renews ? null !== mk && (Qk = (0, hk.b)(Gk, mk)) : Qk = Gk, new Map(Qk.map((mk => {
        let {
          delegationId: Gk
        } = mk;
        return [Gk, kk.date.at]
      })))
    }
  },
  10021: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Xk,
      e: () => nk,
      h: () => Mk
    });
    var Qk = Gk(68),
      hk = Gk(2711),
      ck = Gk(5095),
      xk = Gk(2672),
      Hk = Gk(10009),
      Jk = Gk(10014),
      dk = Gk(5343);

    function Zk(kk) {
      return null !== kk && kk.info.store === (0, xk.getBillingStore)()
    }

    function jk(kk) {
      return (0, Qk.useMemo)((() => null === kk ? [] : (0, Jk.c)(kk)), [kk])
    }

    function Mk(kk) {
      let {
        subscription: mk,
        reload: Gk
      } = kk;
      const Qk = jk(Zk(mk) ? mk.actions.changeTo : null);
      return xk.memberCoreUpgradesOffered && null !== mk && 0 !== Qk.length ? {
        subscription: mk,
        levels: Qk,
        reload: Gk
      } : null
    }

    function nk(kk) {
      let {
        subscription: mk
      } = kk;
      const Gk = Zk(mk),
        Qk = jk(Gk ? mk.actions.changeAtRenewalTo : null),
        ck = Gk ? mk.info.pendingProductId : null,
        xk = null === ck ? null : (0, hk.G)(ck);
      return null === mk || 0 === Qk.length && null === xk ? null : {
        subscription: mk,
        levels: Qk,
        movingTo: xk
      }
    }
    const ek = {
      placementId: hk.J,
      plan: {
        item: hk.J
      },
      loadPreview: null
    };

    function Xk(kk) {
      let {
        inPopup: mk = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Gk = (0, xk.useMemberCorePlansSold)(),
        {
          offer: Zk,
          purchaseUnderWay: jk,
          notice: Mk,
          subscribeHeld: nk,
          mountedRef: Xk,
          checkOut: Uk,
          retry: gk
        } = (0, dk.i)(ek, kk),
        [lk, pk] = (0, Qk.useState)(!1);
      let qk = null;
      return Gk && "unavailable" !== (null === Zk || void 0 === Zk ? void 0 : Zk.kind) ? "loaded" === (null === Zk || void 0 === Zk ? void 0 : Zk.kind) && (qk = (0, Jk.j)(Zk.packages)) : qk = [], {
        plans: qk,
        loadFailed: Gk && "loadFailed" === (null === Zk || void 0 === Zk ? void 0 : Zk.kind),
        retry: gk,
        purchaseUnderWay: jk || lk,
        subscribeHeld: nk,
        notice: Mk,
        subscribePlan: async function(kk, Gk) {
          if ((0, ck.d)() && !mk) {
            pk(!0);
            const mk = await (0, ck.g)((0, hk.C)(kk.cores), kk.pkg);
            if (!Xk.current) return null;
            if (pk(!1), !mk) return null
          }
          const Qk = await Uk(kk.pkg, Gk);
          return "completed" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && Hk.d.refresh(), Qk
        },
        changePlan: async function(kk, mk, Gk) {
          const Qk = await Uk(mk.pkg, Gk, kk.subscription.key);
          return "completed" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && (Hk.d.refresh(), Xk.current && kk.reload()), Qk
        }
      }
    }
  },
  10023: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => gk,
      e: () => lk
    });
    var Qk = Gk(68),
      hk = Gk(4761),
      ck = Gk(4757),
      xk = Gk(151),
      Hk = Gk(1355),
      Jk = Gk(2122),
      dk = Gk(2672),
      Zk = Gk(4810),
      jk = Gk(5136),
      Mk = Gk(5142),
      nk = Gk(5112),
      ek = Gk(4738),
      Xk = Gk(4747);

    function Uk(kk, mk) {
      let {
        customerInfo: Gk
      } = kk;
      const Qk = (0, xk.e)(Gk.entitlements, mk);
      if (void 0 !== Qk) return Object.entries(Gk.subscriptions).find((kk => {
        let [, mk] = kk;
        return mk.productId === Qk.productId && mk.store === Qk.store && !(0, hk.k)(mk.status)
      }))
    }

    function gk(kk) {
      var mk;
      return null !== (mk = kk.pendingProductId) && void 0 !== mk ? mk : kk.productId
    }

    function lk(kk, mk) {
      var Gk;
      const {
        userContext: hk
      } = (0, Hk.b)(), lk = (0, dk.usePurchasesAllowed)(), pk = mk && lk, qk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== Gk ? Gk : null, Ck = (0, Qk.useRef)(kk);
      Ck.current = kk;
      const [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Tk] = (0, Qk.useState)(!1), [vk, Sk] = (0, Qk.useState)(null), [uk, Dk] = (0, Qk.useState)(0);
      (0, Qk.useEffect)((() => {
        if (!pk) return;
        let kk = !1;
        const mk = () => {
          (async function(kk) {
            var mk, Gk;
            const [Qk, hk] = await Promise.all([(0, Xk.getBillingClient)().getSubscriptions(), null === kk ? [] : (0, ek.i)(kk.placementId)]), ck = void 0 === (null === kk || void 0 === kk ? void 0 : kk.renewalPlacementIdOf) ? void 0 : Uk(Qk, kk.entitlementId), xk = void 0 === ck ? null : null !== (mk = null === kk || void 0 === kk || null === (Gk = kk.renewalPlacementIdOf) || void 0 === Gk ? void 0 : Gk.call(kk, gk(ck[1]))) && void 0 !== mk ? mk : null;
            return [Qk, null === xk ? hk : await (0, ek.i)(xk)]
          })(Ck.current).then((mk => {
            let [Gk, Qk] = mk;
            kk || (Pk({
              for: hk,
              answer: Gk,
              packages: Qk
            }), ik(!1))
          }), (mk => {
            console.error("Billing: loading the player's subscriptions failed:", mk), kk || ik(!0)
          }))
        };
        mk();
        const Gk = Jk.d.addRefetchListener("billing", mk);
        return () => {
          kk = !0, Gk()
        }
      }), [pk, hk, qk, uk]);
      const ak = pk && null !== kk && null !== Rk && Rk.for === hk,
        wk = ak ? function(kk, mk, Gk, Qk) {
          var hk, Hk;
          const Jk = (0, nk.b)(kk.customerInfo, mk, Qk),
            Zk = null === Jk ? void 0 : Uk(kk, mk);
          if (null === Jk || void 0 === Zk) return null;
          const [Mk, ek] = Zk, Xk = (0, dk.getBillingStore)(), lk = (0, dk.getBillingSurface)(), pk = gk(ek), qk = ek.store === Xk && null !== (hk = Gk.find((kk => kk.productId === pk))) && void 0 !== hk ? hk : null;
          return {
            key: Mk,
            info: ek,
            actions: (0, jk.o)(null !== (Hk = (0, xk.e)(kk.actions, Mk)) && void 0 !== Hk ? Hk : ck.t, ek, lk),
            date: Jk,
            pkg: qk,
            storePage: (0, jk.h)(ek, lk)
          }
        }(Rk.answer, kk.entitlementId, Rk.packages, Date.now()) : null;
      const Ek = pk && null !== kk && Lk;
      return {
        subscription: wk,
        loaded: ak,
        loading: pk && null !== kk && !ak && !Ek,
        loadFailed: Ek,
        busy: Ik,
        errorKey: vk,
        change: async function(kk, mk) {
          if (null === wk || Ik || (0, Mk.d)(hk)) return !1;
          if (void 0 !== mk && !await mk()) return !1;
          Tk(!0), Sk(null);
          try {
            const mk = await
            function(kk, mk) {
              const Gk = (0, Xk.getBillingClient)();
              switch (mk) {
                case "cancel":
                  return Gk.cancelSubscription(kk);
                case "resume":
                  return Gk.resumeSubscription(kk);
                default:
                  return Gk.changeSubscriptionAtRenewal(kk, mk.changeAtRenewalTo)
              }
            }(wk.key, kk);
            return Pk((kk => null === kk ? null : {
              ...kk,
              for: hk,
              answer: mk
            })), (0, Zk.f)(), !1
          } catch (Gk) {
            return (0, Mk.k)(Gk, Sk), !0
          } finally {
            Tk(!1)
          }
        },
        openManagePage: async function() {
          if (null !== wk && !Ik && !(0, Mk.d)(hk)) {
            Tk(!0), Sk(null);
            try {
              await (0, Mk.g)(wk.key)
            } catch (kk) {
              (0, Mk.k)(kk, Sk)
            } finally {
              Tk(!1)
            }
          }
        },
        reload: function() {
          ik(!1), Dk((kk => kk + 1))
        }
      }
    }
  },
  10016: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      let Gk = function(kk) {
        let mk = 0;
        for (const {
            cores: Gk
          }
          of kk) mk += Gk;
        return mk
      }(kk);
      const Qk = [],
        hk = [...kk].sort(((kk, mk) => mk.startedAt - kk.startedAt));
      for (const ck of hk) {
        if (Gk <= mk) break;
        Qk.push(ck), Gk -= ck.cores
      }
      return Qk
    }
    Gk.d(mk, {
      b: () => Qk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);