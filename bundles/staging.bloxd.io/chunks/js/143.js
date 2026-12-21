export const id = 143;
export const ids = [143];
export const modules = {
  9938: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => GE
    });
    var uE = XE(86),
      OE = XE(2714),
      pE = XE(9945),
      lE = XE(9950),
      UE = XE(9956),
      DE = XE(9958),
      qE = XE(7593),
      CE = XE(1530),
      IE = XE(1897),
      cE = XE(2001),
      LE = XE(9963),
      ME = XE(1991),
      eE = XE(9908),
      AE = XE(1441),
      PE = XE(9966),
      oE = XE(4216),
      JE = XE(9968),
      TE = XE(9977),
      yE = XE(4904),
      bE = XE(1392),
      HE = XE.n(bE),
      hE = XE(2742),
      jE = XE(4998),
      zE = XE(5026),
      QE = XE(5295),
      SE = XE(1412);

    function iE(EE) {
      var mE, XE, OE;
      let {
        plans: pE,
        loadingLevels: lE = hE.C,
        actionLabel: UE,
        busy: DE,
        notice: qE,
        analyticsClick: CE,
        quiet: IE = !1,
        startOnLargest: cE = !1,
        onChoose: LE
      } = EE;
      const eE = IE ? ME.f : ME.o,
        [AE, PE] = (0, uE.useState)(null),
        oE = null !== (mE = null !== (XE = null === pE || void 0 === pE ? void 0 : pE.find((EE => EE.cores === AE))) && void 0 !== XE ? XE : cE ? null === pE || void 0 === pE ? void 0 : pE.at(-1) : null === pE || void 0 === pE ? void 0 : pE[0]) && void 0 !== mE ? mE : null,
        JE = null === oE ? "\u2026" : (0, jE.g)(oE.pkg),
        TE = null !== (OE = null === pE || void 0 === pE ? void 0 : pE.map((EE => ({
          cores: EE.cores,
          price: (0, jE.g)(EE.pkg)
        })))) && void 0 !== OE ? OE : lE.map((EE => ({
          cores: EE,
          price: null
        })));
      return (0, SE.jsxs)(SE.Fragment, {
        children: [(0, SE.jsx)("div", {
          className: "MemberCorePlans",
          children: TE.map((EE => {
            let {
              cores: mE,
              price: XE
            } = EE;
            return (0, SE.jsx)(sE, {
              cores: mE,
              price: XE,
              picked: mE === (null === oE || void 0 === oE ? void 0 : oE.cores),
              disabled: null === pE || DE,
              onPick: PE
            }, mE)
          }))
        }), (0, SE.jsx)(eE, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === oE,
          loading: DE,
          onClick: () => {
            LE(oE)
          },
          analyticsClick: CE,
          children: (0, SE.jsx)(QE.b, {
            label: UE(JE),
            price: JE
          })
        }), (0, SE.jsx)(zE.e, {
          notice: qE,
          className: "SmallTextBold MemberCorePlansNotice"
        })]
      })
    }
    const sE = (0, uE.memo)((function(EE) {
      let {
        cores: mE,
        price: XE,
        picked: uE,
        disabled: OE,
        onPick: pE
      } = EE;
      const {
        t: lE
      } = (0, CE.F)(), UE = null === XE ? null : {
        price: XE,
        label: lE("store:pricePerMonth", {
          price: XE
        })
      };
      return (0, SE.jsxs)("button", {
        type: "button",
        className: HE()("MemberCorePlan", {
          Selected: uE
        }),
        "aria-pressed": uE,
        "aria-label": null === UE ? (0, hE.I)(mE) : `${(0,hE.I)(mE)}, ${UE.label}`,
        disabled: OE,
        onClick: () => {
          pE(mE)
        },
        children: [(0, SE.jsx)(oE.b, {
          amount: mE,
          className: "MemberCorePlanCount"
        }), (0, SE.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === UE && "\u2026", null !== UE && (0, SE.jsx)(QE.b, {
            ...UE
          })]
        })]
      })
    }));

    function RE(EE) {
      let {
        retry: mE
      } = EE;
      return (0, SE.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, SE.jsx)(zE.i, {
          messageKey: "memberCores:plansLoadFailed",
          retry: mE,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }

    function BE(EE) {
      let {
        noneSold: mE
      } = EE;
      const {
        t: XE
      } = (0, CE.F)(), {
        plans: uE,
        loadFailed: OE,
        retry: pE,
        purchaseUnderWay: lE,
        notice: DE,
        subscribePlan: qE
      } = (0, UE.e)(yE.b);
      return OE ? (0, SE.jsx)(RE, {
        retry: pE
      }) : 0 === (null === uE || void 0 === uE ? void 0 : uE.length) ? mE : (0, SE.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, SE.jsx)("div", {
          className: "MemberCoresNote",
          children: XE("memberCores:getNote")
        }), (0, SE.jsx)(iE, {
          plans: uE,
          actionLabel: EE => XE("payments:subscribe", {
            price: EE
          }),
          busy: lE,
          notice: DE,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          onChoose: EE => {
            qE(EE, "memberCores")
          }
        })]
      })
    }
    var fE = XE(1850),
      KE = XE(2936);
    const gE = {
      year: "numeric",
      month: "short",
      day: "numeric"
    };

    function WE(EE) {
      let {
        management: mE,
        renewalMoves: XE,
        ownedCores: OE,
        delegatedCores: pE
      } = EE;
      const {
        t: DE,
        selectedLanguage: qE
      } = (0, CE.F)(), [IE, cE] = (0, uE.useState)(!1), {
        plans: LE,
        loadFailed: ME,
        retry: eE
      } = (0, UE.e)(yE.b), {
        subscription: AE,
        levels: PE,
        movingTo: oE
      } = XE, {
        busy: JE,
        change: TE
      } = mE, bE = (0, CE.e)(qE.code, "memberCores:movingTo", AE.info.currentPeriodEnd, gE), HE = null === LE ? null : (0, lE.h)(LE, PE), zE = PE.every((EE => EE < OE));
      return (0, SE.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== oE && (0, SE.jsxs)("div", {
          className: "MemberCoresNote",
          children: [DE("memberCores:movingTo", {
            cores: (0, hE.I)(oE),
            date: bE
          }), AE.actions.cancelChangeAtRenewal && (0, SE.jsxs)(SE.Fragment, {
            children: [" ", (0, SE.jsx)(KE.e, {
              disabled: JE,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                TE({
                  changeAtRenewalTo: null
                })
              },
              children: DE("memberCores:keepPlan", {
                cores: (0, hE.I)(OE)
              })
            })]
          })]
        }), !IE && PE.length > 0 && 0 !== (null === HE || void 0 === HE ? void 0 : HE.length) && (0, SE.jsx)(KE.e, {
          className: "MemberCoresRenewalLink",
          disabled: JE,
          onClick: () => {
            cE(!0)
          },
          children: zE ? DE("memberCores:moveDown") : DE("memberCores:changeAtRenewal", {
            date: bE
          })
        }), IE && ME && (0, SE.jsx)(RE, {
          retry: eE
        }), IE && !ME && (0, SE.jsx)(iE, {
          plans: HE,
          loadingLevels: PE,
          actionLabel: () => DE("memberCores:moveOn", {
            date: bE
          }),
          busy: JE,
          notice: null,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnLargest: !0,
          onChoose: EE => {
            TE({
              changeAtRenewalTo: EE.pkg.productId
            }, (() => async function(EE, mE, XE, uE) {
              const OE = (0, hE.I)(EE.cores),
                pE = (0, hE.I)(mE),
                lE = XE > EE.cores;
              return !0 === await fE.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: lE ? "memberCores:moveEnds" : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: OE,
                    date: uE
                  },
                  subtitle: {
                    owned: pE,
                    cores: OE,
                    price: (0, jE.g)(EE.pkg)
                  },
                  confirmText: {
                    cores: OE
                  },
                  cancelText: {
                    cores: pE
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: lE ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(EE, OE, pE, bE))).then((EE => {
              cE(EE)
            }))
          }
        })]
      })
    }
    var xE = XE(4792);

    function NE(EE) {
      let {
        upgrading: mE
      } = EE;
      const {
        t: XE
      } = (0, CE.F)(), {
        plans: uE,
        loadFailed: OE,
        retry: pE,
        purchaseUnderWay: DE,
        notice: qE,
        changePlan: IE
      } = (0, UE.e)(yE.b), cE = null === uE ? null : (0, lE.h)(uE, mE.levels);
      return OE ? (0, SE.jsx)(RE, {
        retry: pE
      }) : 0 === (null === cE || void 0 === cE ? void 0 : cE.length) ? null : (0, SE.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, SE.jsx)(iE, {
          plans: cE,
          loadingLevels: mE.levels,
          actionLabel: EE => XE("payments:upgrade", {
            price: EE
          }),
          busy: DE,
          notice: qE,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: EE => {
            IE(mE, EE, "memberCores").then((EE => {
              "failed" === (null === EE || void 0 === EE ? void 0 : EE.kind) && EE.errorKey === xE.p && mE.reload()
            }))
          }
        })
      })
    }
    var FE = XE(5605);

    function wE(EE) {
      var mE;
      let {
        whereToLook: XE
      } = EE;
      const {
        t: uE
      } = (0, CE.F)(), OE = null !== (mE = (0, JE.f)()) && void 0 !== mE ? mE : [];
      return 0 !== OE.length || XE ? (0, SE.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === OE.length && (0, SE.jsx)("div", {
          className: "MemberCoresNote",
          children: uE("memberCores:emptyNote")
        }), OE.length > 0 && (0, SE.jsxs)(SE.Fragment, {
          children: [(0, SE.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: uE("memberCores:storePitch")
          }), (0, SE.jsx)(PE.b, {
            games: OE,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function GE() {
      var EE, mE;
      const {
        t: XE
      } = (0, CE.F)(), {
        isUserContextUpdating: PE
      } = (0, AE.d)(), {
        data: JE,
        failed: yE
      } = (0, pE.j)(), bE = (0, DE.f)(lE.m, !0), HE = (0, UE.m)(bE), hE = (0, UE.i)(bE), jE = (0, FE.e)(), zE = (0, eE.b)(null !== (EE = null === jE || void 0 === jE ? void 0 : jE.gamePath) && void 0 !== EE ? EE : null), [QE, iE] = (0, uE.useState)(!1), sE = null !== (mE = null === JE || void 0 === JE ? void 0 : JE.active) && void 0 !== mE ? mE : [], RE = bE.loaded && null === bE.subscription, fE = (0, OE.useMemberCorePlansSold)(), KE = (0, pE.i)(JE, bE), gE = null === JE && (!yE || PE), xE = null !== JE && 0 === JE.ownedCores && 0 === sE.length, GE = null !== jE && null !== JE && JE.freeCores >= jE.cores, vE = (0, SE.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, SE.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: XE("memberCores:noCores")
        })
      });
      return (0, SE.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, SE.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, SE.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${qE})`
            }
          })
        }), (0, SE.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, SE.jsx)(ME.d, {
            onClick: zE,
            children: null === jE ? XE("general:back") : XE("memberCores:backToGame", {
              game: jE.gameName
            })
          })
        }), (0, SE.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, SE.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: XE("memberCores:title")
          }), gE && (0, SE.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, SE.jsx)(cE.b, {})
          }), null === JE && !gE && (0, SE.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, SE.jsx)(IE.d, {
              name: "face-dizzy"
            }), (0, SE.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: XE("memberCores:loadFailed")
            }), (0, SE.jsx)(ME.f, {
              className: "MemberCoresButton",
              loading: QE,
              onClick: () => {
                iE(!0), pE.e.refresh().finally((() => {
                  iE(!1)
                }))
              },
              children: XE("general:tryAgain")
            })]
          }), null !== JE && (0, SE.jsxs)(SE.Fragment, {
            children: [(JE.ownedCores > 0 || null !== bE.subscription || bE.loadFailed) && (0, SE.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [JE.ownedCores > 0 && (0, SE.jsxs)("div", {
                className: "MemberCoresCount",
                children: [(0, SE.jsx)(oE.b, {
                  amount: JE.freeCores,
                  className: "MemberCoresCountFree"
                }), XE(1 === JE.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
                  owned: String(JE.ownedCores)
                })]
              }), (0, SE.jsx)(LE.e, {
                management: bE,
                backsMemberships: sE.length > 0
              })]
            }), GE && (0, SE.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, SE.jsx)(ME.o, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: jE.sku
                },
                onClick: zE,
                children: XE("memberCores:backToGame", {
                  game: jE.gameName
                })
              }), (0, SE.jsx)("div", {
                className: "MemberCoresNote",
                children: XE("memberCores:joinOnReturn", {
                  membership: jE.membership
                })
              })]
            }), null !== HE && (0, SE.jsx)(NE, {
              upgrading: HE
            }), null !== hE && (0, SE.jsx)(WE, {
              management: bE,
              renewalMoves: hE,
              ownedCores: JE.ownedCores,
              delegatedCores: JE.ownedCores - JE.freeCores
            }), RE && (0, SE.jsx)(BE, {
              noneSold: xE ? vE : null
            }), xE && !RE && vE, sE.length > 0 && (0, SE.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, SE.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: XE("memberCores:memberships")
              }), KE && (0, SE.jsx)("div", {
                className: "MemberCoresNote",
                children: XE("memberCores:coresEnded")
              }), (0, SE.jsx)("div", {
                className: "MemberCoresList",
                children: sE.map((EE => (0, SE.jsx)(TE.c, {
                  delegation: EE
                }, EE.delegationId)))
              })]
            }), (RE && fE || JE.freeCores > 0) && !GE && (0, SE.jsx)(wE, {
              whereToLook: JE.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  7961: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1897),
      lE = XE(2001),
      UE = XE(5207),
      DE = XE(848),
      qE = XE(5154),
      CE = XE(6553),
      IE = XE(1412);

    function cE(EE) {
      let {
        game: mE
      } = EE;
      const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uE = (0, qE.e)(mE, XE),
        cE = (0, UE.g)(uE),
        LE = void 0 !== cE.blurhash;
      return (0, IE.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
          loaderType: "Secondary"
        }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
          className: OE()("SchematicImage", CE.k, {
            SchematicImageFadeIn: cE.fadeIn && !LE
          }),
          style: (0, CE.g)(cE),
          children: (0, IE.jsx)(CE.d, {
            image: cE
          })
        }), cE.failed && (0, IE.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IE.jsx)(pE.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9916: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE
    });
    var uE = XE(86),
      OE = XE(2059),
      pE = XE(2630),
      lE = XE(1394);

    function UE() {
      const EE = (0, OE.w)();
      (0, uE.useEffect)((() => {
        pE.gameBridge.send("leaveGame", {
          reloadPath: null
        }), lE.f.close({
          gameState: "landingPage"
        })
      }), [EE.key])
    }
  },
  9908: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE
    });
    var uE = XE(780),
      OE = XE(2050),
      pE = XE(7050),
      lE = XE(9916),
      UE = XE(1441);

    function DE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const mE = (0, OE.useNavigatePreserveSearch)(),
        {
          userContext: XE
        } = (0, UE.d)();
      (0, lE.d)();
      const DE = () => {
        const pE = (0, OE.getPreviousLocation)();
        null !== EE ? mE(pE === EE ? -1 : EE) : null === pE || pE.startsWith("/play") ? mE((0, uE.i)({
          name: XE.getPlayerName()
        })) : mE(-1)
      };
      return (0, pE.d)(DE), DE
    }
  },
  9956: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => LE,
      i: () => IE,
      m: () => CE
    });
    var uE = XE(86),
      OE = XE(2742),
      pE = XE(2714),
      lE = XE(9950),
      UE = XE(5285);

    function DE(EE) {
      return null !== EE && EE.info.store === (0, pE.getBillingStore)()
    }

    function qE(EE) {
      return (0, uE.useMemo)((() => null === EE ? [] : (0, lE.d)(EE)), [EE])
    }

    function CE(EE) {
      let {
        subscription: mE,
        reload: XE
      } = EE;
      const uE = qE(DE(mE) ? mE.actions.changeTo : null);
      return null === mE || 0 === uE.length ? null : {
        subscription: mE,
        levels: uE,
        reload: XE
      }
    }

    function IE(EE) {
      var mE;
      let {
        subscription: XE
      } = EE;
      const uE = DE(XE),
        pE = qE(uE ? XE.actions.changeAtRenewalTo : null),
        lE = uE ? XE.info.pendingProductId : null,
        UE = null === lE ? null : null !== (mE = (0, OE.K)(lE)) && void 0 !== mE ? mE : null;
      return null === XE || 0 === pE.length && null === UE ? null : {
        subscription: XE,
        levels: pE,
        movingTo: UE
      }
    }
    const cE = {
      placementId: OE.N,
      plan: {
        item: OE.N
      },
      loadPreview: null
    };

    function LE(EE) {
      const mE = (0, pE.useMemberCorePlansSold)(),
        {
          offer: XE,
          purchaseUnderWay: uE,
          notice: OE,
          subscribeHeld: DE,
          mountedRef: qE,
          checkOut: CE,
          retry: IE
        } = (0, UE.h)(cE, EE);
      let LE = null;
      return mE && "unavailable" !== (null === XE || void 0 === XE ? void 0 : XE.kind) ? "loaded" === (null === XE || void 0 === XE ? void 0 : XE.kind) && (LE = (0, lE.j)(XE.packages)) : LE = [], {
        plans: LE,
        loadFailed: mE && "loadFailed" === (null === XE || void 0 === XE ? void 0 : XE.kind),
        retry: IE,
        purchaseUnderWay: uE || DE,
        notice: OE,
        subscribePlan: function(EE, mE) {
          return CE(EE.pkg, mE)
        },
        changePlan: async function(EE, mE, XE) {
          const uE = await CE(mE.pkg, XE, EE.subscription.key);
          return qE.current && "completed" === (null === uE || void 0 === uE ? void 0 : uE.kind) && EE.reload(), uE
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);