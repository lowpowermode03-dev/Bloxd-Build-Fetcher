export const id = 148;
export const ids = [148];
export const modules = {
  10791: (DD, ED, aD) => {
    function cD(DD, ED) {
      return DD.active.reduce(((DD, ED) => DD + ED.cores), ED)
    }

    function mD(DD, ED, aD) {
      const mD = ED - DD.freeCores;
      if (mD <= 0) return null;
      const kD = cD(DD, ED);
      if (DD.ownedCores < ED) return {
        shortBy: mD,
        kind: "ownTooFew",
        owned: DD.ownedCores,
        delegated: kD - ED,
        upgradeTo: kD
      };
      const TD = kD - DD.ownedCores;
      let vD = 0;
      const nD = [],
        sD = [];
      for (const cD of DD.active) cD.unlocked || cD.lockedUntil <= aD ? (vD += cD.cores, nD.push(cD)) : sD.push(cD);
      if (vD >= TD) return {
        shortBy: mD,
        kind: "freeable",
        upgradeTo: kD
      };
      sD.sort(((DD, ED) => DD.lockedUntil - ED.lockedUntil));
      let ID = aD;
      for (const cD of sD) {
        if (vD >= TD && cD.lockedUntil > ID) break;
        ID = cD.lockedUntil, nD.push(cD), vD += cD.cores
      }
      nD.sort(((DD, ED) => ED.cores - DD.cores));
      const uD = [];
      let yD = 0,
        SD = 0;
      for (const [cD, jD] of nD.entries()) {
        if (yD >= TD) break;
        uD.push(jD), yD += jD.cores, SD = cD
      }
      const CD = uD[uD.length - 1],
        FD = nD.findLast(((DD, ED) => ED > SD && yD - CD.cores + DD.cores >= TD));
      return void 0 !== FD && (uD[uD.length - 1] = FD), {
        shortBy: mD,
        kind: "locked",
        until: ID,
        toEnd: uD,
        upgradeTo: kD
      }
    }

    function kD(DD, ED) {
      return ED && "ownTooFew" === (null === DD || void 0 === DD ? void 0 : DD.kind) && 0 === DD.owned && 0 === DD.delegated
    }

    function TD(DD) {
      return "ownTooFew" === DD.kind && 0 === DD.owned && DD.delegated > 0
    }
    aD.d(ED, {
      d: () => mD,
      h: () => TD,
      l: () => cD,
      o: () => kD
    })
  },
  10752: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => iD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(7929),
      TD = aD(70),
      vD = aD(10754),
      nD = aD(10758),
      sD = aD(10769),
      ID = aD(10778),
      uD = aD(7934),
      yD = aD(1522),
      SD = aD(1911),
      CD = aD(2025),
      FD = aD(10786),
      jD = aD(2012),
      VD = aD(7986),
      eD = aD(1454),
      bD = aD(5658),
      WD = aD(10789),
      wD = aD(10791),
      MD = aD(10795),
      AD = aD(10798),
      PD = aD(10807),
      ND = aD(5756),
      GD = aD(10810),
      tD = aD(1435);

    function KD(DD) {
      let {
        noneSold: ED,
        startOnCores: aD,
        loadingLevels: cD
      } = DD;
      const {
        t: mD
      } = (0, yD.H)(), {
        plans: kD,
        loadFailed: TD,
        retry: vD,
        purchaseUnderWay: nD,
        subscribeHeld: ID,
        notice: uD,
        subscribePlan: SD
      } = (0, sD.e)(ND.d);
      return TD ? (0, tD.jsx)(GD.g, {
        retry: vD
      }) : 0 === (null === kD || void 0 === kD ? void 0 : kD.length) ? ED : null === kD && 0 === cD.length ? null === ED ? null : (0, tD.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, tD.jsx)(CD.c, {})
      }) : (0, tD.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, tD.jsx)("div", {
          className: "MemberCoresNote",
          children: mD("memberCores:getNote")
        }), (0, tD.jsx)(GD.e, {
          plans: kD,
          loadingLevels: cD,
          actionLabel: DD => mD("payments:subscribe", {
            price: DD
          }),
          busy: nD,
          paymentPending: ID,
          notice: uD,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: aD,
          onChoose: DD => {
            SD(DD, "memberCores")
          }
        })]
      })
    }
    var HD = aD(2883),
      QD = aD(10762),
      rD = aD(5903),
      qD = aD(1870),
      BD = aD(3132),
      JD = aD(10800),
      RD = aD(10816);

    function XD(DD) {
      let {
        management: ED,
        renewalMoves: aD,
        ownedCores: cD,
        delegations: mD
      } = DD;
      const {
        t: kD,
        selectedLanguage: vD
      } = (0, yD.H)(), [ID, uD] = (0, TD.useState)(!1), {
        plans: SD,
        loadFailed: CD,
        retry: FD
      } = (0, sD.e)(ND.d), {
        subscription: jD,
        levels: VD,
        movingTo: eD
      } = aD, {
        busy: bD,
        change: WD
      } = ED, wD = DD => (0, JD.e)(vD.code, DD, jD.info.currentPeriodEnd), MD = null === SD ? null : (0, nD.f)(SD, VD), AD = VD.every((DD => DD < cD)), PD = jD.actions.planChangedToday;
      return (0, tD.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== eD && (0, tD.jsxs)("div", {
          className: "MemberCoresNote",
          children: [kD("memberCores:movingTo", {
            cores: (0, HD.L)(eD),
            date: wD("memberCores:movingTo")
          }), jD.actions.cancelChangeAtRenewal && (0, tD.jsxs)(tD.Fragment, {
            children: [" ", (0, tD.jsx)(BD.e, {
              disabled: bD,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                WD({
                  changeAtRenewalTo: null
                })
              },
              children: kD("memberCores:keepPlan", {
                cores: (0, HD.L)(cD)
              })
            })]
          })]
        }), !ID && VD.length > 0 && 0 !== (null === MD || void 0 === MD ? void 0 : MD.length) && (0, tD.jsx)(BD.e, {
          className: "MemberCoresRenewalLink",
          disabled: bD || PD,
          onClick: () => {
            uD(!0)
          },
          children: AD ? kD("memberCores:moveDown") : kD("memberCores:changeAtRenewal", {
            date: wD("memberCores:changeAtRenewal")
          })
        }), ID && CD && (0, tD.jsx)(GD.g, {
          retry: FD
        }), ID && !CD && (0, tD.jsx)(GD.e, {
          plans: MD,
          loadingLevels: VD,
          actionLabel: () => kD("memberCores:moveOn", {
            date: wD("memberCores:moveOn")
          }),
          busy: bD,
          notice: null,
          closed: PD,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...VD),
          onChoose: DD => {
            WD({
              changeAtRenewalTo: DD.pkg.productId
            }, (() => async function(DD, ED, aD, cD, mD) {
              const kD = (0, HD.L)(DD.cores),
                TD = (0, HD.L)(ED),
                vD = aD.length > 0,
                nD = 1 === aD.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                sD = (0, rD.d)(((DD, ED) => (0, yD.z)(cD, DD, ED)), DD.pkg, "long");
              return !0 === await qD.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: vD ? nD : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: kD,
                    date: (0, JD.e)(cD, "memberCores:moveTitle", mD)
                  },
                  subtitle: vD ? {
                    owned: TD,
                    cores: kD,
                    price: sD,
                    memberships: (0, RD.e)(cD, nD, aD)
                  } : {
                    owned: TD,
                    cores: kD,
                    price: sD
                  },
                  confirmText: {
                    cores: kD
                  },
                  cancelText: {
                    cores: TD
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: vD ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(DD, cD, (0, QD.e)(mD, DD.cores), vD.code, jD.info.currentPeriodEnd))).then((DD => {
              uD(DD)
            }))
          }
        })]
      })
    }
    var oD = aD(10818),
      LD = aD(6326);

    function xD(DD) {
      var ED;
      let {
        whereToLook: aD
      } = DD;
      const {
        t: cD
      } = (0, yD.H)(), mD = null !== (ED = (0, MD.i)()) && void 0 !== ED ? ED : [];
      return 0 !== mD.length || aD ? (0, tD.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === mD.length && (0, tD.jsx)("div", {
          className: "MemberCoresNote",
          children: cD("memberCores:emptyNote")
        }), mD.length > 0 && (0, tD.jsxs)(tD.Fragment, {
          children: [(0, tD.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: cD("memberCores:storePitch")
          }), (0, tD.jsx)(WD.d, {
            games: mD,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function iD() {
      var DD, ED, aD, cD, WD;
      const {
        t: ND
      } = (0, yD.H)(), {
        isUserContextUpdating: GD
      } = (0, eD.d)(), {
        data: HD,
        failed: QD
      } = (0, vD.h)(), rD = (0, ID.i)(nD.k, !0), qD = (0, sD.k)(rD), BD = (0, sD.g)(rD), JD = (0, LD.i)(), RD = (0, VD.d)(null !== (DD = null === JD || void 0 === JD ? void 0 : JD.gamePath) && void 0 !== DD ? DD : null), [iD, zD] = (0, TD.useState)(!1), fD = null !== (ED = null === HD || void 0 === HD ? void 0 : HD.active) && void 0 !== ED ? ED : [], lD = (0, nD.i)(rD.subscription, null !== (aD = null === BD || void 0 === BD ? void 0 : BD.movingTo) && void 0 !== aD ? aD : null, fD), hD = rD.loaded && null === rD.subscription, YD = (0, MD.l)(hD), UD = (0, vD.g)(HD, rD), pD = null === HD && (!QD || GD), gD = null !== HD && 0 === HD.ownedCores && 0 === fD.length, ZD = null !== JD && null !== HD && HD.freeCores >= JD.cores, OD = null === JD || null === HD ? 0 : (0, wD.l)(HD, JD.cores), dD = (0, tD.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, tD.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: ND("memberCores:noCores")
        })
      });
      return (0, tD.jsxs)("div", {
        className: mD()("MemberCoresPage", (0, kD.p)()),
        children: [(0, tD.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, tD.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${uD})`
            }
          })
        }), (0, tD.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, tD.jsx)(jD.d, {
            padBack: !0,
            onClick: RD,
            children: (0, LD.g)()
          })
        }), (0, tD.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, tD.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: ND("memberCores:title")
          }), pD && (0, tD.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, tD.jsx)(CD.c, {})
          }), null === HD && !pD && (0, tD.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, tD.jsx)(SD.e, {
              name: "face-dizzy"
            }), (0, tD.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: ND("memberCores:loadFailed")
            }), (0, tD.jsx)(jD.h, {
              className: "MemberCoresButton",
              loading: iD,
              onClick: () => {
                zD(!0), vD.d.refresh().finally((() => {
                  zD(!1)
                }))
              },
              children: ND("general:tryAgain")
            })]
          }), null !== HD && (0, tD.jsxs)(tD.Fragment, {
            children: [(HD.ownedCores > 0 || null !== rD.subscription || rD.loadFailed) && (0, tD.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [HD.ownedCores > 0 && (0, tD.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, tD.jsx)(PD.c, {
                  mine: HD,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, tD.jsx)(FD.c, {
                management: rD,
                backsMemberships: fD.length > 0
              }), (null === (cD = null !== BD && void 0 !== BD ? BD : qD) || void 0 === cD ? void 0 : cD.subscription.actions.planChangedToday) && (0, tD.jsx)("div", {
                className: "MemberCoresNote",
                children: ND(bD.f)
              })]
            }), ZD && (0, tD.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, tD.jsx)(jD.m, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: JD.sku
                },
                onClick: RD,
                children: ND("memberCores:backToGame", {
                  game: JD.gameName
                })
              }), (0, tD.jsx)("div", {
                className: "MemberCoresNote",
                children: ND("memberCores:joinOnReturn", {
                  membership: JD.membership
                })
              })]
            }), null !== BD && (0, tD.jsx)(XD, {
              management: rD,
              renewalMoves: BD,
              ownedCores: HD.ownedCores,
              delegations: fD
            }), fD.length > 0 && (0, tD.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, tD.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: ND("memberCores:memberships")
              }), UD && (0, tD.jsx)("div", {
                className: "MemberCoresNote",
                children: ND("memberCores:coresEnded")
              }), (0, tD.jsx)("div", {
                className: "MemberCoresList",
                children: fD.map((DD => {
                  var ED;
                  return (0, tD.jsx)(AD.d, {
                    delegation: DD,
                    endsAt: null !== (ED = lD.get(DD.delegationId)) && void 0 !== ED ? ED : null
                  }, DD.delegationId)
                }))
              })]
            }), null !== qD && (0, tD.jsx)(oD.d, {
              upgrading: qD,
              startOnCores: OD,
              saysWhyClosed: !1
            }), hD && (0, tD.jsx)(KD, {
              noneSold: gD ? dD : null,
              startOnCores: OD,
              loadingLevels: null !== (WD = null === YD || void 0 === YD ? void 0 : YD.levels) && void 0 !== WD ? WD : []
            }), gD && !hD && dD, (YD || HD.freeCores > 0) && !ZD && (0, tD.jsx)(xD, {
              whereToLook: HD.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10816: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(1522);

    function mD(DD, ED, aD) {
      const mD = (0, cD.p)(DD, ED),
        kD = aD.map((DD => {
          let {
            membershipName: ED,
            game: aD
          } = DD;
          return null === aD ? ED : (0, cD.z)(mD, "memberCores:membershipInGame", {
            membership: ED,
            game: aD.name
          })
        }));
      return new Intl.ListFormat(mD, {
        type: "conjunction"
      }).format(kD)
    }
  },
  8683: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1911),
      TD = aD(2025),
      vD = aD(6015),
      nD = aD(806),
      sD = aD(5988),
      ID = aD(7240),
      uD = aD(1435);

    function yD(DD) {
      let {
        game: ED,
        defer: aD = !1
      } = DD;
      const cD = (0, nD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        yD = (0, sD.f)(ED, cD),
        SD = (0, vD.h)(yD, {
          defer: aD
        }),
        CD = void 0 !== SD.blurhash;
      return (0, uD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [SD.isLoading && !CD && (0, uD.jsx)(TD.c, {
          loaderType: "Secondary"
        }), !SD.failed && (null !== SD.src || CD) && (0, uD.jsx)("div", {
          className: mD()("SchematicImage", ID.m, {
            SchematicImageFadeIn: SD.fadeIn && !CD
          }),
          style: (0, ID.i)(SD),
          children: (0, uD.jsx)(ID.e, {
            image: SD
          })
        }), SD.failed && (0, uD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uD.jsx)(kD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);