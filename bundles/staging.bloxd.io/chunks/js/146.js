export const id = 146;
export const ids = [146];
export const modules = {
  10530: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return ZZ.active.reduce(((ZZ, fZ) => ZZ + fZ.cores), fZ)
    }

    function sZ(ZZ, fZ, QZ) {
      const sZ = fZ - ZZ.freeCores;
      if (sZ <= 0) return null;
      const GZ = aZ(ZZ, fZ);
      if (ZZ.ownedCores < fZ) return {
        shortBy: sZ,
        kind: "ownTooFew",
        owned: ZZ.ownedCores,
        delegated: GZ - fZ,
        upgradeTo: GZ
      };
      const pZ = GZ - ZZ.ownedCores;
      let yZ = 0;
      const rZ = [],
        NZ = [];
      for (const aZ of ZZ.active) aZ.unlocked || aZ.lockedUntil <= QZ ? (yZ += aZ.cores, rZ.push(aZ)) : NZ.push(aZ);
      if (yZ >= pZ) return {
        shortBy: sZ,
        kind: "freeable",
        upgradeTo: GZ
      };
      NZ.sort(((ZZ, fZ) => ZZ.lockedUntil - fZ.lockedUntil));
      let gZ = QZ;
      for (const aZ of NZ) {
        if (yZ >= pZ && aZ.lockedUntil > gZ) break;
        gZ = aZ.lockedUntil, rZ.push(aZ), yZ += aZ.cores
      }
      rZ.sort(((ZZ, fZ) => fZ.cores - ZZ.cores));
      const IZ = [];
      let CZ = 0,
        KZ = 0;
      for (const [aZ, qZ] of rZ.entries()) {
        if (CZ >= pZ) break;
        IZ.push(qZ), CZ += qZ.cores, KZ = aZ
      }
      const vZ = IZ[IZ.length - 1],
        uZ = rZ.findLast(((ZZ, fZ) => fZ > KZ && CZ - vZ.cores + ZZ.cores >= pZ));
      return void 0 !== uZ && (IZ[IZ.length - 1] = uZ), {
        shortBy: sZ,
        kind: "locked",
        until: gZ,
        toEnd: IZ,
        upgradeTo: GZ
      }
    }

    function GZ(ZZ, fZ) {
      return fZ && "ownTooFew" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && 0 === ZZ.owned && 0 === ZZ.delegated
    }

    function pZ(ZZ) {
      return "ownTooFew" === ZZ.kind && 0 === ZZ.owned && ZZ.delegated > 0
    }
    QZ.d(fZ, {
      c: () => sZ,
      d: () => pZ,
      g: () => aZ,
      i: () => GZ
    })
  },
  10479: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => DZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(7695),
      pZ = QZ(74),
      yZ = QZ(10487),
      rZ = QZ(10492),
      NZ = QZ(10503),
      gZ = QZ(10508),
      IZ = QZ(7703),
      CZ = QZ(1509),
      KZ = QZ(1829),
      vZ = QZ(1923),
      uZ = QZ(10517),
      qZ = QZ(1909),
      zZ = QZ(7772),
      hZ = QZ(1422),
      oZ = QZ(5231),
      nZ = QZ(10523),
      JZ = QZ(10530),
      cZ = QZ(10536),
      bZ = QZ(10545),
      AZ = QZ(10557),
      WZ = QZ(5320),
      SZ = QZ(10559),
      LZ = QZ(1395);

    function eZ(ZZ) {
      let {
        noneSold: fZ,
        startOnCores: QZ,
        loadingLevels: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, CZ.J)(), {
        plans: GZ,
        loadFailed: pZ,
        retry: yZ,
        purchaseUnderWay: rZ,
        subscribeHeld: gZ,
        notice: IZ,
        subscribePlan: KZ
      } = (0, NZ.c)(WZ.e);
      return pZ ? (0, LZ.jsx)(SZ.h, {
        retry: yZ
      }) : 0 === (null === GZ || void 0 === GZ ? void 0 : GZ.length) ? fZ : null === GZ && 0 === aZ.length ? null === fZ ? null : (0, LZ.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, LZ.jsx)(vZ.d, {})
      }) : (0, LZ.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, LZ.jsx)("div", {
          className: "MemberCoresNote",
          children: sZ("memberCores:getNote")
        }), (0, LZ.jsx)(SZ.e, {
          plans: GZ,
          loadingLevels: aZ,
          actionLabel: ZZ => sZ("payments:subscribe", {
            price: ZZ
          }),
          busy: rZ,
          paymentPending: gZ,
          notice: IZ,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: QZ,
          onChoose: ZZ => {
            KZ(ZZ, "memberCores")
          }
        })]
      })
    }
    var MZ = QZ(2780),
      XZ = QZ(10501),
      dZ = QZ(5511),
      EZ = QZ(1782),
      tZ = QZ(3012),
      iZ = QZ(10554),
      HZ = QZ(10566);

    function PZ(ZZ) {
      let {
        management: fZ,
        renewalMoves: QZ,
        ownedCores: aZ,
        delegations: sZ
      } = ZZ;
      const {
        t: GZ,
        selectedLanguage: yZ
      } = (0, CZ.J)(), [gZ, IZ] = (0, pZ.useState)(!1), {
        plans: KZ,
        loadFailed: vZ,
        retry: uZ
      } = (0, NZ.c)(WZ.e), {
        subscription: qZ,
        levels: zZ,
        movingTo: hZ
      } = QZ, {
        busy: oZ,
        change: nZ
      } = fZ, JZ = ZZ => (0, iZ.b)(yZ.code, ZZ, qZ.info.currentPeriodEnd), cZ = null === KZ ? null : (0, rZ.f)(KZ, zZ), bZ = zZ.every((ZZ => ZZ < aZ)), AZ = qZ.actions.planChangedToday;
      return (0, LZ.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== hZ && (0, LZ.jsxs)("div", {
          className: "MemberCoresNote",
          children: [GZ("memberCores:movingTo", {
            cores: (0, MZ.G)(hZ),
            date: JZ("memberCores:movingTo")
          }), qZ.actions.cancelChangeAtRenewal && (0, LZ.jsxs)(LZ.Fragment, {
            children: [" ", (0, LZ.jsx)(tZ.b, {
              disabled: oZ,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                nZ({
                  changeAtRenewalTo: null
                })
              },
              children: GZ("memberCores:keepPlan", {
                cores: (0, MZ.G)(aZ)
              })
            })]
          })]
        }), !gZ && zZ.length > 0 && 0 !== (null === cZ || void 0 === cZ ? void 0 : cZ.length) && (0, LZ.jsx)(tZ.b, {
          className: "MemberCoresRenewalLink",
          disabled: oZ || AZ,
          onClick: () => {
            IZ(!0)
          },
          children: bZ ? GZ("memberCores:moveDown") : GZ("memberCores:changeAtRenewal", {
            date: JZ("memberCores:changeAtRenewal")
          })
        }), gZ && vZ && (0, LZ.jsx)(SZ.h, {
          retry: uZ
        }), gZ && !vZ && (0, LZ.jsx)(SZ.e, {
          plans: cZ,
          loadingLevels: zZ,
          actionLabel: () => GZ("memberCores:moveOn", {
            date: JZ("memberCores:moveOn")
          }),
          busy: oZ,
          notice: null,
          closed: AZ,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...zZ),
          onChoose: ZZ => {
            nZ({
              changeAtRenewalTo: ZZ.pkg.productId
            }, (() => async function(ZZ, fZ, QZ, aZ, sZ) {
              const GZ = (0, MZ.G)(ZZ.cores),
                pZ = (0, MZ.G)(fZ),
                yZ = QZ.length > 0,
                rZ = 1 === QZ.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                NZ = (0, dZ.f)(((ZZ, fZ) => (0, CZ.C)(aZ, ZZ, fZ)), ZZ.pkg, "long");
              return !0 === await EZ.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: yZ ? rZ : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: GZ,
                    date: (0, iZ.b)(aZ, "memberCores:moveTitle", sZ)
                  },
                  subtitle: yZ ? {
                    owned: pZ,
                    cores: GZ,
                    price: NZ,
                    memberships: (0, HZ.c)(aZ, rZ, QZ)
                  } : {
                    owned: pZ,
                    cores: GZ,
                    price: NZ
                  },
                  confirmText: {
                    cores: GZ
                  },
                  cancelText: {
                    cores: pZ
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: yZ ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(ZZ, aZ, (0, XZ.b)(sZ, ZZ.cores), yZ.code, qZ.info.currentPeriodEnd))).then((ZZ => {
              IZ(ZZ)
            }))
          }
        })]
      })
    }
    var UZ = QZ(10570),
      kZ = QZ(6082);

    function VZ(ZZ) {
      var fZ;
      let {
        whereToLook: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, CZ.J)(), sZ = null !== (fZ = (0, cZ.g)()) && void 0 !== fZ ? fZ : [];
      return 0 !== sZ.length || QZ ? (0, LZ.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === sZ.length && (0, LZ.jsx)("div", {
          className: "MemberCoresNote",
          children: aZ("memberCores:emptyNote")
        }), sZ.length > 0 && (0, LZ.jsxs)(LZ.Fragment, {
          children: [(0, LZ.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: aZ("memberCores:storePitch")
          }), (0, LZ.jsx)(nZ.d, {
            games: sZ,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function DZ() {
      var ZZ, fZ, QZ, aZ, nZ;
      const {
        t: WZ
      } = (0, CZ.J)(), {
        isUserContextUpdating: SZ
      } = (0, hZ.d)(), {
        data: MZ,
        failed: XZ
      } = (0, yZ.e)(), dZ = (0, gZ.e)(rZ.m, !0), EZ = (0, NZ.g)(dZ), tZ = (0, NZ.f)(dZ), iZ = (0, kZ.g)(), HZ = (0, zZ.c)(null !== (ZZ = null === iZ || void 0 === iZ ? void 0 : iZ.gamePath) && void 0 !== ZZ ? ZZ : null), [DZ, YZ] = (0, pZ.useState)(!1), OZ = null !== (fZ = null === MZ || void 0 === MZ ? void 0 : MZ.active) && void 0 !== fZ ? fZ : [], FZ = (0, rZ.j)(dZ.subscription, null !== (QZ = null === tZ || void 0 === tZ ? void 0 : tZ.movingTo) && void 0 !== QZ ? QZ : null, OZ), TZ = dZ.loaded && null === dZ.subscription, RZ = (0, cZ.h)(TZ), mZ = (0, yZ.d)(MZ, dZ), lZ = null === MZ && (!XZ || SZ), xZ = null !== MZ && 0 === MZ.ownedCores && 0 === OZ.length, wZ = null !== iZ && null !== MZ && MZ.freeCores >= iZ.cores, jZ = null === iZ || null === MZ ? 0 : (0, JZ.g)(MZ, iZ.cores), BZ = (0, LZ.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, LZ.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: WZ("memberCores:noCores")
        })
      });
      return (0, LZ.jsxs)("div", {
        className: sZ()("MemberCoresPage", (0, GZ.n)()),
        children: [(0, LZ.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, LZ.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${IZ})`
            }
          })
        }), (0, LZ.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, LZ.jsx)(qZ.b, {
            onClick: HZ,
            children: (0, kZ.f)()
          })
        }), (0, LZ.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, LZ.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: WZ("memberCores:title")
          }), lZ && (0, LZ.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, LZ.jsx)(vZ.d, {})
          }), null === MZ && !lZ && (0, LZ.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, LZ.jsx)(KZ.d, {
              name: "face-dizzy"
            }), (0, LZ.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: WZ("memberCores:loadFailed")
            }), (0, LZ.jsx)(qZ.d, {
              className: "MemberCoresButton",
              loading: DZ,
              onClick: () => {
                YZ(!0), yZ.c.refresh().finally((() => {
                  YZ(!1)
                }))
              },
              children: WZ("general:tryAgain")
            })]
          }), null !== MZ && (0, LZ.jsxs)(LZ.Fragment, {
            children: [(MZ.ownedCores > 0 || null !== dZ.subscription || dZ.loadFailed) && (0, LZ.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [MZ.ownedCores > 0 && (0, LZ.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, LZ.jsx)(AZ.e, {
                  mine: MZ,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, LZ.jsx)(uZ.e, {
                management: dZ,
                backsMemberships: OZ.length > 0
              }), (null === (aZ = null !== tZ && void 0 !== tZ ? tZ : EZ) || void 0 === aZ ? void 0 : aZ.subscription.actions.planChangedToday) && (0, LZ.jsx)("div", {
                className: "MemberCoresNote",
                children: WZ(oZ.g)
              })]
            }), wZ && (0, LZ.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, LZ.jsx)(qZ.k, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: iZ.sku
                },
                onClick: HZ,
                children: WZ("memberCores:backToGame", {
                  game: iZ.gameName
                })
              }), (0, LZ.jsx)("div", {
                className: "MemberCoresNote",
                children: WZ("memberCores:joinOnReturn", {
                  membership: iZ.membership
                })
              })]
            }), null !== tZ && (0, LZ.jsx)(PZ, {
              management: dZ,
              renewalMoves: tZ,
              ownedCores: MZ.ownedCores,
              delegations: OZ
            }), OZ.length > 0 && (0, LZ.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, LZ.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: WZ("memberCores:memberships")
              }), mZ && (0, LZ.jsx)("div", {
                className: "MemberCoresNote",
                children: WZ("memberCores:coresEnded")
              }), (0, LZ.jsx)("div", {
                className: "MemberCoresList",
                children: OZ.map((ZZ => {
                  var fZ;
                  return (0, LZ.jsx)(bZ.b, {
                    delegation: ZZ,
                    endsAt: null !== (fZ = FZ.get(ZZ.delegationId)) && void 0 !== fZ ? fZ : null
                  }, ZZ.delegationId)
                }))
              })]
            }), null !== EZ && (0, LZ.jsx)(UZ.b, {
              upgrading: EZ,
              startOnCores: jZ,
              saysWhyClosed: !1
            }), TZ && (0, LZ.jsx)(eZ, {
              noneSold: xZ ? BZ : null,
              startOnCores: jZ,
              loadingLevels: null !== (nZ = null === RZ || void 0 === RZ ? void 0 : RZ.levels) && void 0 !== nZ ? nZ : []
            }), xZ && !TZ && BZ, (RZ || MZ.freeCores > 0) && !wZ && (0, LZ.jsx)(VZ, {
              whereToLook: MZ.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10566: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(1509);

    function sZ(ZZ, fZ, QZ) {
      const sZ = (0, aZ.r)(ZZ, fZ),
        GZ = QZ.map((ZZ => {
          let {
            membershipName: fZ,
            game: QZ
          } = ZZ;
          return null === QZ ? fZ : (0, aZ.C)(sZ, "memberCores:membershipInGame", {
            membership: fZ,
            game: QZ.name
          })
        }));
      return new Intl.ListFormat(sZ, {
        type: "conjunction"
      }).format(GZ)
    }
  },
  8475: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1829),
      pZ = QZ(1923),
      yZ = QZ(5619),
      rZ = QZ(826),
      NZ = QZ(5596),
      gZ = QZ(6945),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        game: fZ
      } = ZZ;
      const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
        aZ = (0, NZ.d)(fZ, QZ),
        CZ = (0, yZ.g)(aZ),
        KZ = void 0 !== CZ.blurhash;
      return (0, IZ.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
          loaderType: "Secondary"
        }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
          className: sZ()("SchematicImage", gZ.i, {
            SchematicImageFadeIn: CZ.fadeIn && !KZ
          }),
          style: (0, gZ.e)(CZ),
          children: (0, IZ.jsx)(gZ.c, {
            image: CZ
          })
        }), CZ.failed && (0, IZ.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IZ.jsx)(GZ.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);