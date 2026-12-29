export const id = 147;
export const ids = [147];
export const modules = {
  10573: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return hh.active.reduce(((hh, bh) => hh + bh.cores), bh)
    }

    function Vh(hh, bh, Bh) {
      const Vh = bh - hh.freeCores;
      if (Vh <= 0) return null;
      const kh = xh(hh, bh);
      if (hh.ownedCores < bh) return {
        shortBy: Vh,
        kind: "ownTooFew",
        owned: hh.ownedCores,
        delegated: kh - bh,
        upgradeTo: kh
      };
      const Oh = kh - hh.ownedCores;
      let vh = 0;
      const Zh = [],
        Rh = [];
      for (const xh of hh.active) xh.unlocked || xh.lockedUntil <= Bh ? (vh += xh.cores, Zh.push(xh)) : Rh.push(xh);
      if (vh >= Oh) return {
        shortBy: Vh,
        kind: "freeable",
        upgradeTo: kh
      };
      Rh.sort(((hh, bh) => hh.lockedUntil - bh.lockedUntil));
      let nh = Bh;
      for (const xh of Rh) {
        if (vh >= Oh && xh.lockedUntil > nh) break;
        nh = xh.lockedUntil, Zh.push(xh), vh += xh.cores
      }
      Zh.sort(((hh, bh) => bh.cores - hh.cores));
      const oh = [];
      let Wh = 0,
        Th = 0;
      for (const [xh, fh] of Zh.entries()) {
        if (Wh >= Oh) break;
        oh.push(fh), Wh += fh.cores, Th = xh
      }
      const Hh = oh[oh.length - 1],
        th = Zh.findLast(((hh, bh) => bh > Th && Wh - Hh.cores + hh.cores >= Oh));
      return void 0 !== th && (oh[oh.length - 1] = th), {
        shortBy: Vh,
        kind: "locked",
        until: nh,
        toEnd: oh,
        upgradeTo: kh
      }
    }

    function kh(hh, bh) {
      return bh && "ownTooFew" === (null === hh || void 0 === hh ? void 0 : hh.kind) && 0 === hh.owned && 0 === hh.delegated
    }

    function Oh(hh) {
      return "ownTooFew" === hh.kind && 0 === hh.owned && hh.delegated > 0
    }
    Bh.d(bh, {
      d: () => Vh,
      g: () => Oh,
      k: () => xh,
      o: () => kh
    })
  },
  10526: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Dh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(7724),
      Oh = Bh(52),
      vh = Bh(10534),
      Zh = Bh(10539),
      Rh = Bh(10550),
      nh = Bh(10555),
      oh = Bh(7726),
      Wh = Bh(1467),
      Th = Bh(1835),
      Hh = Bh(1937),
      th = Bh(10559),
      fh = Bh(1924),
      Xh = Bh(7792),
      Kh = Bh(1388),
      mh = Bh(5469),
      wh = Bh(10567),
      lh = Bh(10573),
      Ch = Bh(10576),
      ih = Bh(10583),
      Yh = Bh(10597),
      Qh = Bh(5548),
      Lh = Bh(10602),
      ph = Bh(1364);

    function dh(hh) {
      let {
        noneSold: bh,
        startOnCores: Bh,
        loadingLevels: xh
      } = hh;
      const {
        t: Vh
      } = (0, Wh.D)(), {
        plans: kh,
        loadFailed: Oh,
        retry: vh,
        purchaseUnderWay: Zh,
        subscribeHeld: nh,
        notice: oh,
        subscribePlan: Th
      } = (0, Rh.c)(Qh.c);
      return Oh ? (0, ph.jsx)(Lh.g, {
        retry: vh
      }) : 0 === (null === kh || void 0 === kh ? void 0 : kh.length) ? bh : null === kh && 0 === xh.length ? null === bh ? null : (0, ph.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, ph.jsx)(Hh.c, {})
      }) : (0, ph.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, ph.jsx)("div", {
          className: "MemberCoresNote",
          children: Vh("memberCores:getNote")
        }), (0, ph.jsx)(Lh.e, {
          plans: kh,
          loadingLevels: xh,
          actionLabel: hh => Vh("payments:subscribe", {
            price: hh
          }),
          busy: Zh,
          paymentPending: nh,
          notice: oh,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: Bh,
          onChoose: hh => {
            Th(hh, "memberCores")
          }
        })]
      })
    }
    var Ih = Bh(2773),
      Jh = Bh(10547),
      Sh = Bh(5695),
      ah = Bh(1804),
      Nh = Bh(2989),
      gh = Bh(10591),
      Fh = Bh(10606);

    function sh(hh) {
      let {
        management: bh,
        renewalMoves: Bh,
        ownedCores: xh,
        delegations: Vh
      } = hh;
      const {
        t: kh,
        selectedLanguage: vh
      } = (0, Wh.D)(), [nh, oh] = (0, Oh.useState)(!1), {
        plans: Th,
        loadFailed: Hh,
        retry: th
      } = (0, Rh.c)(Qh.c), {
        subscription: fh,
        levels: Xh,
        movingTo: Kh
      } = Bh, {
        busy: mh,
        change: wh
      } = bh, lh = hh => (0, gh.b)(vh.code, hh, fh.info.currentPeriodEnd), Ch = null === Th ? null : (0, Zh.g)(Th, Xh), ih = Xh.every((hh => hh < xh)), Yh = fh.actions.planChangedToday;
      return (0, ph.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== Kh && (0, ph.jsxs)("div", {
          className: "MemberCoresNote",
          children: [kh("memberCores:movingTo", {
            cores: (0, Ih.H)(Kh),
            date: lh("memberCores:movingTo")
          }), fh.actions.cancelChangeAtRenewal && (0, ph.jsxs)(ph.Fragment, {
            children: [" ", (0, ph.jsx)(Nh.b, {
              disabled: mh,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                wh({
                  changeAtRenewalTo: null
                })
              },
              children: kh("memberCores:keepPlan", {
                cores: (0, Ih.H)(xh)
              })
            })]
          })]
        }), !nh && Xh.length > 0 && 0 !== (null === Ch || void 0 === Ch ? void 0 : Ch.length) && (0, ph.jsx)(Nh.b, {
          className: "MemberCoresRenewalLink",
          disabled: mh || Yh,
          onClick: () => {
            oh(!0)
          },
          children: ih ? kh("memberCores:moveDown") : kh("memberCores:changeAtRenewal", {
            date: lh("memberCores:changeAtRenewal")
          })
        }), nh && Hh && (0, ph.jsx)(Lh.g, {
          retry: th
        }), nh && !Hh && (0, ph.jsx)(Lh.e, {
          plans: Ch,
          loadingLevels: Xh,
          actionLabel: () => kh("memberCores:moveOn", {
            date: lh("memberCores:moveOn")
          }),
          busy: mh,
          notice: null,
          closed: Yh,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...Xh),
          onChoose: hh => {
            wh({
              changeAtRenewalTo: hh.pkg.productId
            }, (() => async function(hh, bh, Bh, xh, Vh) {
              const kh = (0, Ih.H)(hh.cores),
                Oh = (0, Ih.H)(bh),
                vh = Bh.length > 0,
                Zh = 1 === Bh.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                Rh = (0, Sh.f)(((hh, bh) => (0, Wh.w)(xh, hh, bh)), hh.pkg, "long");
              return !0 === await ah.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: vh ? Zh : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: kh,
                    date: (0, gh.b)(xh, "memberCores:moveTitle", Vh)
                  },
                  subtitle: vh ? {
                    owned: Oh,
                    cores: kh,
                    price: Rh,
                    memberships: (0, Fh.d)(xh, Zh, Bh)
                  } : {
                    owned: Oh,
                    cores: kh,
                    price: Rh
                  },
                  confirmText: {
                    cores: kh
                  },
                  cancelText: {
                    cores: Oh
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: vh ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(hh, xh, (0, Jh.e)(Vh, hh.cores), vh.code, fh.info.currentPeriodEnd))).then((hh => {
              oh(hh)
            }))
          }
        })]
      })
    }
    var qh = Bh(10610),
      zh = Bh(6132);

    function ch(hh) {
      var bh;
      let {
        whereToLook: Bh
      } = hh;
      const {
        t: xh
      } = (0, Wh.D)(), Vh = null !== (bh = (0, Ch.d)()) && void 0 !== bh ? bh : [];
      return 0 !== Vh.length || Bh ? (0, ph.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === Vh.length && (0, ph.jsx)("div", {
          className: "MemberCoresNote",
          children: xh("memberCores:emptyNote")
        }), Vh.length > 0 && (0, ph.jsxs)(ph.Fragment, {
          children: [(0, ph.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: xh("memberCores:storePitch")
          }), (0, ph.jsx)(wh.d, {
            games: Vh,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function Dh() {
      var hh, bh, Bh, xh, wh;
      const {
        t: Qh
      } = (0, Wh.D)(), {
        isUserContextUpdating: Lh
      } = (0, Kh.e)(), {
        data: Ih,
        failed: Jh
      } = (0, vh.i)(), Sh = (0, nh.f)(Zh.m, !0), ah = (0, Rh.i)(Sh), Nh = (0, Rh.e)(Sh), gh = (0, zh.g)(), Fh = (0, Xh.c)(null !== (hh = null === gh || void 0 === gh ? void 0 : gh.gamePath) && void 0 !== hh ? hh : null), [Dh, jh] = (0, Oh.useState)(!1), eh = null !== (bh = null === Ih || void 0 === Ih ? void 0 : Ih.active) && void 0 !== bh ? bh : [], Gh = (0, Zh.j)(Sh.subscription, null !== (Bh = null === Nh || void 0 === Nh ? void 0 : Nh.movingTo) && void 0 !== Bh ? Bh : null, eh), yh = Sh.loaded && null === Sh.subscription, Ph = (0, Ch.e)(yh), rh = (0, vh.g)(Ih, Sh), Uh = null === Ih && (!Jh || Lh), Ah = null !== Ih && 0 === Ih.ownedCores && 0 === eh.length, Mh = null !== gh && null !== Ih && Ih.freeCores >= gh.cores, Eh = null === gh || null === Ih ? 0 : (0, lh.k)(Ih, gh.cores), uh = (0, ph.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, ph.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: Qh("memberCores:noCores")
        })
      });
      return (0, ph.jsxs)("div", {
        className: Vh()("MemberCoresPage", (0, kh.o)()),
        children: [(0, ph.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, ph.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${oh})`
            }
          })
        }), (0, ph.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, ph.jsx)(fh.b, {
            onClick: Fh,
            children: (0, zh.c)()
          })
        }), (0, ph.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, ph.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: Qh("memberCores:title")
          }), Uh && (0, ph.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, ph.jsx)(Hh.c, {})
          }), null === Ih && !Uh && (0, ph.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, ph.jsx)(Th.b, {
              name: "face-dizzy"
            }), (0, ph.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: Qh("memberCores:loadFailed")
            }), (0, ph.jsx)(fh.c, {
              className: "MemberCoresButton",
              loading: Dh,
              onClick: () => {
                jh(!0), vh.c.refresh().finally((() => {
                  jh(!1)
                }))
              },
              children: Qh("general:tryAgain")
            })]
          }), null !== Ih && (0, ph.jsxs)(ph.Fragment, {
            children: [(Ih.ownedCores > 0 || null !== Sh.subscription || Sh.loadFailed) && (0, ph.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [Ih.ownedCores > 0 && (0, ph.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, ph.jsx)(Yh.c, {
                  mine: Ih,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, ph.jsx)(th.b, {
                management: Sh,
                backsMemberships: eh.length > 0
              }), (null === (xh = null !== Nh && void 0 !== Nh ? Nh : ah) || void 0 === xh ? void 0 : xh.subscription.actions.planChangedToday) && (0, ph.jsx)("div", {
                className: "MemberCoresNote",
                children: Qh(mh.h)
              })]
            }), Mh && (0, ph.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, ph.jsx)(fh.l, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: gh.sku
                },
                onClick: Fh,
                children: Qh("memberCores:backToGame", {
                  game: gh.gameName
                })
              }), (0, ph.jsx)("div", {
                className: "MemberCoresNote",
                children: Qh("memberCores:joinOnReturn", {
                  membership: gh.membership
                })
              })]
            }), null !== Nh && (0, ph.jsx)(sh, {
              management: Sh,
              renewalMoves: Nh,
              ownedCores: Ih.ownedCores,
              delegations: eh
            }), eh.length > 0 && (0, ph.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, ph.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: Qh("memberCores:memberships")
              }), rh && (0, ph.jsx)("div", {
                className: "MemberCoresNote",
                children: Qh("memberCores:coresEnded")
              }), (0, ph.jsx)("div", {
                className: "MemberCoresList",
                children: eh.map((hh => {
                  var bh;
                  return (0, ph.jsx)(ih.b, {
                    delegation: hh,
                    endsAt: null !== (bh = Gh.get(hh.delegationId)) && void 0 !== bh ? bh : null
                  }, hh.delegationId)
                }))
              })]
            }), null !== ah && (0, ph.jsx)(qh.e, {
              upgrading: ah,
              startOnCores: Eh,
              saysWhyClosed: !1
            }), yh && (0, ph.jsx)(dh, {
              noneSold: Ah ? uh : null,
              startOnCores: Eh,
              loadingLevels: null !== (wh = null === Ph || void 0 === Ph ? void 0 : Ph.levels) && void 0 !== wh ? wh : []
            }), Ah && !yh && uh, (Ph || Ih.freeCores > 0) && !Mh && (0, ph.jsx)(ch, {
              whereToLook: Ih.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10606: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(1467);

    function Vh(hh, bh, Bh) {
      const Vh = (0, xh.p)(hh, bh),
        kh = Bh.map((hh => {
          let {
            membershipName: bh,
            game: Bh
          } = hh;
          return null === Bh ? bh : (0, xh.w)(Vh, "memberCores:membershipInGame", {
            membership: bh,
            game: Bh.name
          })
        }));
      return new Intl.ListFormat(Vh, {
        type: "conjunction"
      }).format(kh)
    }
  },
  8484: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(1937),
      vh = Bh(5793),
      Zh = Bh(810),
      Rh = Bh(5768),
      nh = Bh(7014),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        game: bh,
        defer: Bh = !1
      } = hh;
      const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Wh = (0, Rh.e)(bh, xh),
        Th = (0, vh.f)(Wh, {
          defer: Bh
        }),
        Hh = void 0 !== Th.blurhash;
      return (0, oh.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
          loaderType: "Secondary"
        }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
          className: Vh()("SchematicImage", nh.e, {
            SchematicImageFadeIn: Th.fadeIn && !Hh
          }),
          style: (0, nh.d)(Th),
          children: (0, oh.jsx)(nh.b, {
            image: Th
          })
        }), Th.failed && (0, oh.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oh.jsx)(kh.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);