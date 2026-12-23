export const id = 123;
export const ids = [123];
export const modules = {
  9727: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV
    });
    var kV = FV(76),
      iV = FV(1565),
      lV = FV(1988),
      fV = FV(1870),
      KV = FV(1979),
      yV = FV(8051),
      IV = FV(1472),
      dV = FV(7969),
      XV = FV(1444);

    function MV(VV) {
      let {
        close: GV,
        mode: FV
      } = VV;
      const {
        t: MV,
        selectedLanguage: LV
      } = (0, iV.D)(), {
        userContext: jV
      } = (0, IV.e)(), [RV, eV] = (0, kV.useState)(null), [gV, YV] = (0, kV.useState)(0), [wV, oV] = (0, kV.useState)(null), [OV, tV] = (0, kV.useState)(!1), [qV, AV] = (0, kV.useState)(null), TV = "ok" === (null === RV || void 0 === RV ? void 0 : RV.outcome) ? RV.agreement.version : null, cV = null !== TV && TV === wV, pV = "read" !== FV.kind || null !== TV && TV !== FV.accepted.version ? null : FV.accepted, aV = (0, kV.useCallback)((() => {
        oV(TV)
      }), [TV]), BV = () => {
        YV((VV => VV + 1))
      }, mV = "refused" === (null === qV || void 0 === qV ? void 0 : qV.kind) ? "ok" === (null === RV || void 0 === RV ? void 0 : RV.outcome) && (RV.agreement.version === qV.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : qV && "creatorMonetise:acceptFailed";
      (0, kV.useEffect)((() => {
        let VV = !0;
        return eV(null), dV.d.load(jV).then((GV => {
          VV && eV(GV)
        })).catch((() => {
          VV && eV({
            outcome: "failed"
          })
        })), () => {
          VV = !1
        }
      }), [jV, gV]);
      return (0, XV.jsxs)(fV.i, {
        close: GV,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: pV ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: pV ? {
          subtitle: {
            date: (0, iV.i)(LV.code, "creatorMonetise:agreementAcceptedOn", pV.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== pV,
        confirm: pV ? void 0 : {
          text: cV ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !cV || OV,
          loading: OV,
          onClick: () => {
            "ok" === (null === RV || void 0 === RV ? void 0 : RV.outcome) && (tV(!0), AV(null), (0, dV.b)(jV, RV.agreement.version).then((VV => {
              if ("accepted" === VV.outcome) {
                var kV;
                if ("accept" === FV.kind) null === (kV = FV.onAccepted) || void 0 === kV || kV.call(FV);
                GV()
              } else "refused" === VV.outcome ? (AV({
                kind: "refused",
                version: RV.agreement.version
              }), tV(!1), BV()) : (AV({
                kind: "failed"
              }), tV(!1));
              "failed" !== VV.outcome && dV.h.answered(jV, VV.status)
            })).catch((VV => {
              console.error("Failed to accept the creator agreement", VV), AV({
                kind: "failed"
              }), tV(!1)
            })))
          }
        },
        cancel: pV ? void 0 : {
          text: "general:cancel",
          onClick: GV
        },
        footer: mV && (0, XV.jsx)("div", {
          className: "CreatorAgreementError",
          children: MV(mV)
        }),
        children: ["ok" === (null === RV || void 0 === RV ? void 0 : RV.outcome) && (0, XV.jsx)(yV.b, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: aV,
          children: RV.agreement.sections.map((VV => {
            let {
              title: GV,
              paragraphs: FV
            } = VV;
            return (0, XV.jsxs)("section", {
              children: [(0, XV.jsx)("h3", {
                children: GV
              }), FV.map(((VV, GV) => (0, XV.jsx)("p", {
                children: VV
              }, GV)))]
            }, GV)
          }))
        }), "ok" !== (null === RV || void 0 === RV ? void 0 : RV.outcome) && (0, XV.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === RV && (0, XV.jsx)(lV.c, {}), "refused" === (null === RV || void 0 === RV ? void 0 : RV.outcome) && MV("creatorMonetise:acceptRefused"), "failed" === (null === RV || void 0 === RV ? void 0 : RV.outcome) && (0, XV.jsxs)(XV.Fragment, {
            children: [MV("creatorMonetise:agreementFailed"), (0, XV.jsx)(KV.d, {
              padDefaultFocus: !0,
              onClick: BV,
              children: MV("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  9733: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV
    });
    FV(9736);
    var kV = FV(1565),
      iV = FV(9738),
      lV = FV(1444);

    function fV(VV, GV, FV) {
      return "deletionPending" === FV.reason ? VV("creatorMonetise:heldDeletionPending") : null === FV.until ? VV("creatorMonetise:heldBanned") : VV("creatorMonetise:heldBannedUntil", {
        date: (0, kV.i)(GV, "creatorMonetise:heldBannedUntil", FV.until, {
          dateStyle: "medium"
        })
      })
    }

    function KV(VV) {
      let {
        status: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: KV
      } = (0, kV.D)();
      return null === GV.revokedAt && null !== GV.hold ? (0, lV.jsx)("div", {
        className: "StudioPageMessage",
        children: fV(FV, KV.code, GV.hold)
      }) : (null === GV.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", GV.dbId), (0, lV.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, lV.jsx)(iV.c, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10010: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(76),
      iV = FV(9775),
      lV = FV(1897),
      fV = FV(2835),
      KV = FV(1444);
    const yV = (0, kV.memo)((function(VV) {
      var GV;
      let {
        name: FV,
        assets: yV
      } = VV;
      const IV = (0, iV.m)(FV),
        dV = IV ? null : null !== (GV = null === yV || void 0 === yV ? void 0 : yV.getItemIconUrl(FV)) && void 0 !== GV ? GV : null,
        XV = (0, iV.g)(FV),
        [MV, LV] = (0, kV.useState)(null),
        jV = null !== dV && dV !== MV ? dV : null,
        RV = () => {
          console.warn(`Creator product icon: could not load ${FV}'s texture`), LV(jV)
        };
      return (0, KV.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [IV && (0, KV.jsx)(lV.e, {
          name: FV
        }), null !== jV && null !== XV && (0, KV.jsx)(fV.b, {
          url: jV,
          colour: `rgb(${XV.join(", ")})`,
          alt: "",
          onError: RV
        }), null !== jV && null === XV && (0, KV.jsx)("img", {
          src: jV,
          alt: "",
          loading: "lazy",
          onError: RV
        })]
      })
    }))
  },
  9998: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      g: () => fV
    });
    var kV = FV(4260),
      iV = FV(1444);

    function lV(VV) {
      let {
        kind: GV
      } = VV;
      return "product" === GV ? (0, iV.jsx)(kV.l, {}) : (0, iV.jsx)(kV.i, {})
    }

    function fV(VV) {
      let {
        kind: GV,
        price: FV
      } = VV;
      return (0, iV.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, iV.jsx)(lV, {
          kind: GV
        }), FV.toLocaleString()]
      })
    }
  },
  9994: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => xV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(9755),
      KV = FV(1565),
      yV = FV(1897),
      IV = FV(1649),
      dV = FV(1979),
      XV = FV(1472),
      MV = FV(169),
      LV = FV(1996),
      jV = FV(1988),
      RV = FV(1870),
      eV = FV(5570),
      gV = FV(8051),
      YV = FV(9556),
      wV = FV(9998),
      oV = FV(9741),
      OV = FV(9986),
      tV = FV(1444);

    function qV(VV, GV) {
      const FV = Math.floor((Date.now() - GV) / MV.f);
      return FV < 1 ? VV("creatorMonetise:memberJoinedToday") : VV(1 === FV ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: FV
      })
    }
    const AV = (0, lV.memo)((function(VV) {
      let {
        member: GV,
        isOwn: FV
      } = VV;
      const {
        t: kV
      } = (0, KV.D)(), {
        memberSince: iV,
        cores: lV,
        renews: fV
      } = GV;
      return (0, tV.jsxs)(IV.e, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, tV.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, tV.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, OV.b)(kV, GV.name, GV.isCreator, FV)
          }), (0, tV.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, tV.jsx)("span", {
              children: qV(kV, iV)
            }), (0, tV.jsx)(wV.g, {
              kind: "membership",
              price: lV
            })]
          })]
        }), null !== fV && (0, tV.jsx)("span", {
          className: fV ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: kV(fV ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function TV(VV) {
      let {
        close: GV,
        membershipName: FV,
        isOwn: kV,
        firstLoad: iV,
        load: fV
      } = VV;
      const {
        t: yV
      } = (0, KV.D)(), [IV, XV] = (0, lV.useState)(0), MV = (0, YV.e)((() => 0 === IV ? iV : fV()), [IV], !0, "Failed to load a membership's members"), LV = "loaded" === MV.status && MV.data.length > 0 ? MV.data : null;
      return (0, tV.jsxs)(RV.i, {
        close: GV,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: FV
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== LV && (0, tV.jsx)(gV.b, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, tV.jsx)(eV.e, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [LV],
            children: LV.map(((VV, GV) => (0, tV.jsx)(AV, {
              member: VV,
              isOwn: kV
            }, GV)))
          })
        }), null === LV && (0, tV.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === MV.status && (0, tV.jsx)(jV.c, {}), "loaded" === MV.status && yV("creatorMonetise:membersNone"), "error" === MV.status && (0, tV.jsxs)(tV.Fragment, {
            children: [yV("creatorMonetise:membersFailed"), (0, tV.jsx)(dV.d, {
              padDefaultFocus: !0,
              onClick: () => {
                XV((VV => VV + 1))
              },
              children: yV("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function cV(VV) {
      var GV, FV;
      let {
        product: kV,
        label: iV,
        isOwn: fV
      } = VV;
      const {
        userContext: KV
      } = (0, XV.e)(), [yV, IV] = (0, lV.useState)(null), {
        schematicId: dV,
        sku: MV
      } = kV, jV = (0, lV.useCallback)((() => (0, oV.g)(KV, dV, MV)), [KV, dV, MV]), RV = (0, lV.useCallback)((() => {
        IV(null)
      }), []);
      return (0, tV.jsxs)(tV.Fragment, {
        children: [(0, tV.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, LV.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: MV
          }),
          onClick: () => {
            const VV = jV();
            VV.catch((() => {})), IV(VV)
          },
          children: iV
        }), null !== yV && (0, tV.jsx)(TV, {
          close: RV,
          membershipName: null !== (GV = null === (FV = kV.live) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : MV,
          isOwn: fV,
          firstLoad: yV,
          load: jV
        })]
      })
    }
    var pV = FV(10003),
      aV = FV(10010),
      BV = (FV(9736), FV(4260)),
      mV = FV(9981);
    const DV = (0, lV.memo)((function(VV) {
      let {
        sale: {
          purchase: GV,
          priceSuperGems: FV,
          undone: kV
        },
        isOwn: lV
      } = VV;
      const {
        t: fV,
        selectedLanguage: yV
      } = (0, KV.D)();
      return (0, tV.jsxs)(IV.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, tV.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, tV.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: (0, OV.b)(fV, GV.buyerName, GV.byCreator, lV)
          }), (0, tV.jsx)("span", {
            className: "CreatorPayoutLineWhere",
            children: (0, tV.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, mV.b)(yV.code, GV.at)
            })
          })]
        }), (0, tV.jsxs)("span", {
          className: iV()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== kV
          }),
          children: [(0, tV.jsx)(BV.l, {}), FV.toLocaleString(), null !== kV && (0, tV.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: fV(`creatorPayout:reason_${kV}`)
          })]
        })]
      })
    }));

    function CV(VV) {
      var GV;
      let {
        schematicId: FV,
        sku: kV,
        name: iV,
        isOwn: IV,
        close: MV
      } = VV;
      const {
        t: LV
      } = (0, KV.D)(), {
        userContext: eV,
        isUserContextUpdating: gV
      } = (0, XV.e)(), [wV, OV] = (0, lV.useState)(0), [qV, AV] = (0, YV.i)((async () => await (0, oV.n)(eV, FV, kV, null)), [eV, FV, kV, wV], !gV, "Failed to load a creator product's sales"), [TV, cV] = (0, lV.useState)(!1), [pV, aV] = (0, lV.useState)(!1), BV = "loaded" === qV.status ? qV.data : null, mV = null !== (GV = null === BV || void 0 === BV ? void 0 : BV.before) && void 0 !== GV ? GV : null;
      return (0, tV.jsx)(RV.i, {
        close: MV,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: iV
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, tV.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === qV.status && (0, tV.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, tV.jsx)(jV.c, {})
          }), "error" === qV.status && (0, tV.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [LV("creatorMonetise:salesOfFailed"), (0, tV.jsx)(dV.d, {
              onClick: () => {
                OV((VV => VV + 1))
              },
              children: LV("general:tryAgain")
            })]
          }), null !== BV && 0 === BV.sales.length && (0, tV.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: LV("creatorMonetise:salesOfNone")
          }), null !== BV && BV.sales.length > 0 && (0, tV.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: BV.sales.map((VV => (0, tV.jsx)(DV, {
              sale: VV,
              isOwn: IV
            }, VV.index)))
          }), null !== mV && (0, tV.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [pV && (0, tV.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: LV("creatorMonetise:salesOfFailed")
            }), (0, tV.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: TV,
              onClick: () => {
                var VV;
                VV = mV, cV(!0), aV(!1), (0, oV.n)(eV, FV, kV, VV).then((GV => {
                  AV((FV => FV.before === VV ? {
                    sales: [...FV.sales, ...GV.sales],
                    before: GV.before
                  } : FV))
                })).catch((VV => {
                  console.error("Failed to load more of a creator product's sales", VV), aV(!0)
                })).finally((() => {
                  cV(!1)
                }))
              },
              children: [LV("creatorPayout:showMore", {
                count: Math.min(mV, fV.u)
              }), (0, tV.jsx)(yV.e, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function UV(VV) {
      let {
        schematicId: GV,
        sku: FV,
        name: kV,
        count: iV,
        isOwn: fV
      } = VV;
      const {
        t: yV
      } = (0, KV.D)(), [IV, dV] = (0, lV.useState)(!1);
      return (0, tV.jsxs)(tV.Fragment, {
        children: [null !== iV && (0, tV.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, LV.getAnalyticsClickAttributes)({
            id: "studio_monetise.product_sales"
          }),
          onClick: () => {
            dV(!0)
          },
          children: yV("creatorMonetise:rowSales", {
            count: iV
          })
        }), IV && (0, tV.jsx)(CV, {
          schematicId: GV,
          sku: FV,
          name: kV,
          isOwn: fV,
          close: () => {
            dV(!1)
          }
        })]
      })
    }
    var JV = FV(10013),
      EV = FV(10005),
      uV = FV(9964);

    function rV(VV) {
      var GV;
      let {
        listing: FV,
        sku: kV
      } = VV;
      const {
        t: iV
      } = (0, KV.D)();
      return (0, tV.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, tV.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (GV = null === FV || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : kV
        }), null !== FV && "" !== FV.description && (0, tV.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: FV.description
        }), (0, tV.jsx)("div", {
          className: "CreatorProductRowSku",
          children: iV("creatorMonetise:skuShort", {
            sku: kV
          })
        })]
      })
    }

    function ZV(VV) {
      let {
        field: GV,
        kind: FV,
        draft: kV,
        assets: iV
      } = VV;
      const {
        t: lV
      } = (0, KV.D)();
      switch (GV) {
        case "name":
          return (0, tV.jsx)(tV.Fragment, {
            children: kV.name
          });
        case "description":
          return (0, tV.jsx)(tV.Fragment, {
            children: "" === kV.description ? lV("creatorMonetise:devNoDescription") : kV.description
          });
        case "icon":
          return (0, tV.jsx)(aV.c, {
            name: kV.icon,
            assets: iV
          });
        case "price":
          return (0, tV.jsx)(wV.g, {
            kind: FV,
            price: kV.price
          })
      }
    }

    function WV(VV) {
      let {
        kind: GV,
        live: FV,
        draft: kV,
        assets: iV
      } = VV;
      const {
        t: fV
      } = (0, KV.D)();
      return (0, tV.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, uV.i)(FV, kV).map((VV => (0, tV.jsxs)(lV.Fragment, {
          children: [(0, tV.jsx)("dt", {
            children: fV(`creatorMonetise:devNew_${VV}`)
          }), (0, tV.jsx)("dd", {
            children: (0, tV.jsx)(ZV, {
              field: VV,
              kind: GV,
              draft: kV,
              assets: iV
            })
          })]
        }, VV)))
      })
    }

    function vV(VV) {
      let {
        product: GV,
        assets: FV,
        write: kV
      } = VV;
      const {
        t: iV
      } = (0, KV.D)(), {
        userContext: lV
      } = (0, XV.e)(), {
        busy: IV,
        asking: MV,
        act: LV,
        ask: jV
      } = kV;
      return (0, fV.f)(GV) ? (0, tV.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== GV.draft && null !== GV.live && (0, tV.jsx)(WV, {
          kind: GV.kind,
          live: GV.live,
          draft: GV.draft,
          assets: FV
        }), (0, tV.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, tV.jsxs)(dV.h, {
            loading: IV,
            disabled: MV,
            onClick: () => {
              LV((0, EV.t)(lV, GV, "approve"))
            },
            children: [(0, tV.jsx)(yV.e, {
              name: "check"
            }), iV("creatorMonetise:approve")]
          }), (0, tV.jsxs)(dV.N, {
            disabled: IV || MV,
            onClick: () => {
              jV((0, EV.i)(GV), (VV => {
                null !== VV && LV((0, EV.t)(lV, GV, "reject", VV))
              }))
            },
            children: [(0, tV.jsx)(yV.e, {
              name: "xmark"
            }), iV("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function SV(VV, GV, FV, kV) {
      return !GV || kV || FV && !VV.disabledByDeveloper ? FV && (0, uV.e)(VV, !1) ? "owner" : null : "developer"
    }

    function PV(VV) {
      let {
        product: GV,
        seller: FV,
        write: kV
      } = VV;
      const {
        userContext: iV
      } = (0, XV.e)(), {
        busy: lV,
        asking: fV,
        act: KV,
        ask: yV
      } = kV;
      return null === FV ? null : (0, tV.jsx)(pV.b, {
        product: GV,
        disabled: lV || fV,
        asDeveloper: "developer" === FV,
        askStop: () => {
          yV((0, EV.p)(GV), (VV => {
            VV && KV((0, EV.w)(iV, GV, !1))
          }))
        },
        act: KV
      })
    }

    function HV(VV) {
      let {
        product: GV,
        write: FV
      } = VV;
      const {
        t: kV
      } = (0, KV.D)(), {
        userContext: iV
      } = (0, XV.e)(), {
        busy: lV,
        asking: fV,
        act: IV,
        ask: MV
      } = FV;
      return (0, tV.jsxs)(dV.P, {
        disabled: lV || fV,
        padDestructive: !0,
        onClick: () => {
          MV((0, EV.m)(GV), (VV => {
            VV && IV((0, EV.q)(iV, GV))
          }))
        },
        children: [(0, tV.jsx)(yV.e, {
          name: "trash-can"
        }), kV("general:delete")]
      })
    }

    function nV(VV) {
      let {
        product: GV,
        count: FV,
        isOwn: kV
      } = VV;
      const {
        t: iV
      } = (0, KV.D)();
      if (null === GV.live) return null;
      if ("product" === GV.kind) return (0, tV.jsx)(UV, {
        schematicId: GV.schematicId,
        sku: GV.sku,
        name: GV.live.name,
        count: FV,
        isOwn: kV
      });
      if (null === FV) return null;
      const lV = iV(1 === FV ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: FV
      });
      return 0 === FV ? (0, tV.jsx)("span", {
        className: "CreatorProductRowCount",
        children: lV
      }) : (0, tV.jsx)(cV, {
        product: GV,
        label: lV,
        isOwn: kV
      })
    }
    const xV = (0, lV.memo)((function(VV) {
      var GV;
      let {
        product: FV,
        count: kV,
        assets: XV,
        isDeveloper: MV,
        onEdit: LV,
        onProduct: jV,
        onDeleted: RV,
        inReviewQueue: eV = !1
      } = VV;
      const {
        t: gV
      } = (0, KV.D)(), YV = function(VV, GV) {
        const [FV, kV] = (0, lV.useState)(!1), [iV, fV] = (0, lV.useState)(!1);
        return {
          busy: FV,
          asking: iV,
          act: FV => {
            kV(!0), FV.then((FV => {
              if (kV(!1), "deleted" in FV) return void GV(FV.deleted);
              const {
                product: iV,
                problemKey: lV
              } = FV;
              null !== iV && VV(iV), null !== lV && (0, EV.e)(lV)
            }))
          },
          ask: (VV, GV) => {
            fV(!0), VV.then((VV => {
              fV(!1), GV(VV)
            }))
          }
        }
      }(jV, RV), oV = void 0 !== LV, OV = null !== (GV = FV.live) && void 0 !== GV ? GV : FV.draft;
      return (0, tV.jsxs)(IV.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: iV()("CreatorProductRow", {
          CreatorProductRowReviewing: MV && (0, fV.f)(FV)
        }),
        children: [(0, tV.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== OV && (0, tV.jsx)(aV.c, {
            name: OV.icon,
            assets: XV
          }), (0, tV.jsx)(rV, {
            listing: OV,
            sku: FV.sku
          }), (0, tV.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, tV.jsx)(nV, {
              product: FV,
              count: kV,
              isOwn: oV
            }), null !== OV && (0, tV.jsx)(wV.g, {
              kind: FV.kind,
              price: OV.price
            }), (0, tV.jsx)(JV.d, {
              product: FV,
              inReviewQueue: eV
            }), (0, tV.jsx)(PV, {
              product: FV,
              seller: SV(FV, MV, oV, eV),
              write: YV
            })]
          }), void 0 !== LV && (0, tV.jsxs)("div", {
            className: "CreatorProductRowOwner",
            children: [(0, fV.b)(FV) && (0, tV.jsx)(HV, {
              product: FV,
              write: YV
            }), (0, tV.jsxs)(dV.W, {
              onClick: () => {
                LV(FV.sku)
              },
              children: [(0, tV.jsx)(yV.e, {
                name: "pen"
              }), gV("general:edit")]
            })]
          })]
        }), (0, tV.jsx)(JV.f, {
          product: FV
        }), MV && (0, tV.jsx)(vV, {
          product: FV,
          assets: XV,
          write: YV
        })]
      })
    }))
  },
  10003: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV,
      f: () => MV
    });
    var kV = FV(1565),
      iV = FV(1870),
      lV = FV(1979),
      fV = FV(1472),
      KV = FV(10005),
      yV = FV(9964),
      IV = FV(1444);

    function dV(VV) {
      let {
        product: GV,
        disabled: FV,
        act: iV
      } = VV;
      const {
        t: yV
      } = (0, kV.D)(), {
        userContext: dV
      } = (0, fV.e)();
      return (0, IV.jsx)(lV.d, {
        disabled: FV,
        onClick: () => {
          iV((0, KV.w)(dV, GV, !0))
        },
        children: yV("creatorMonetise:sellAgain")
      })
    }

    function XV(VV) {
      let {
        product: GV,
        disabled: FV,
        asDeveloper: iV,
        askStop: XV,
        act: MV
      } = VV;
      const {
        t: LV
      } = (0, kV.D)(), {
        userContext: jV
      } = (0, fV.e)();
      return (0, yV.r)(GV, iV) ? (0, IV.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === GV.status && (0, IV.jsx)(lV.P, {
          disabled: FV,
          padDestructive: !0,
          onClick: XV,
          children: LV("creatorMonetise:stop")
        }), (0, yV.e)(GV, iV) && (0, IV.jsx)(dV, {
          product: GV,
          disabled: FV,
          act: MV
        }), iV && (0, yV.t)(GV) && (0, IV.jsx)(lV.P, {
          disabled: FV,
          padDestructive: !0,
          onClick: () => {
            MV((0, KV.w)(jV, GV, !1))
          },
          children: LV("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function MV(VV) {
      let {
        product: GV,
        saving: FV,
        answer: kV,
        act: lV,
        onKeep: yV
      } = VV;
      const {
        userContext: dV
      } = (0, fV.e)(), {
        confirmText: XV,
        cancelText: MV,
        ...LV
      } = (0, KV.s)(GV, !1);
      return (0, IV.jsx)(iV.i, {
        close: yV,
        disablePressBackgroundToClose: FV,
        className: "CreatorProductEditorStop",
        ...LV,
        confirm: {
          text: XV,
          loading: FV,
          onClick: () => {
            lV((0, KV.w)(dV, GV, !1))
          }
        },
        cancel: {
          text: MV,
          disabled: FV,
          onClick: yV
        },
        footer: kV
      })
    }
  },
  10013: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      f: () => XV,
      h: () => MV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1565),
      fV = FV(9964),
      KV = FV(9998),
      yV = FV(9738),
      IV = FV(1444);

    function dV(VV) {
      let {
        product: GV,
        inReviewQueue: FV
      } = VV;
      const {
        t: kV
      } = (0, lV.D)();
      return (0, IV.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, fV.l)(GV, FV).map((VV => (0, IV.jsx)("span", {
          className: iV()("CreatorProductBadge", `CreatorProductBadge_${VV}`),
          children: kV(`creatorMonetise:badge_${VV}`)
        }, VV)))
      })
    }

    function XV(VV) {
      let {
        product: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)();
      return null === GV.rejectionReason ? null : (0, IV.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === GV.rejectionReason ? FV("creatorMonetise:rejectedNoReason") : FV("creatorMonetise:rejectedBecause", {
          reason: GV.rejectionReason
        })
      })
    }

    function MV(VV) {
      let {
        product: GV,
        action: FV
      } = VV;
      const {
        t: kV
      } = (0, lV.D)(), iV = function(VV) {
        return "approved" === VV.status ? null !== VV.draft ? null : (0, fV.q)(VV) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, fV.x)(VV) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === VV.status ? "creatorMonetise:statusLine_rejected" : "disabled" === VV.status ? "product" === VV.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === VV.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(GV), MV = (0, fV.x)(GV);
      return (0, IV.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, IV.jsx)(dV, {
          product: GV,
          inReviewQueue: !1
        }), null !== iV && (0, IV.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [MV && (0, IV.jsx)(yV.c, {
            translationKey: iV
          }), !MV && kV(iV)]
        }), null !== GV.draft && null !== GV.live && (0, IV.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [kV("creatorMonetise:sellingNow", {
            name: GV.live.name
          }), (0, IV.jsx)(KV.g, {
            kind: GV.kind,
            price: GV.live.price
          })]
        }), (0, IV.jsx)(XV, {
          product: GV
        }), FV]
      })
    }
  },
  9738: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV
    });
    FV(9736);
    var kV = FV(1565),
      iV = FV(2363),
      lV = FV(1444);
    const fV = "help@bloxd.io";

    function KV(VV) {
      let {
        translationKey: GV
      } = VV;
      const {
        t: FV
      } = (0, kV.D)(), [KV, yV] = (0, iV.e)(FV, GV, "email");
      return (0, lV.jsxs)(lV.Fragment, {
        children: [KV, (0, lV.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${fV}`,
          children: fV
        }), yV]
      })
    }
  },
  10005: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => jV,
      i: () => XV,
      m: () => IV,
      p: () => LV,
      q: () => yV,
      s: () => MV,
      t: () => dV,
      w: () => KV
    });
    var kV = FV(1863),
      iV = FV(9758),
      lV = FV(9741);
    async function fV(VV, GV, FV) {
      try {
        const VV = await FV();
        return "saved" === VV.outcome ? {
          product: VV.product,
          problemKey: null
        } : "deleted" === VV.outcome || "conflict" === VV.outcome && null === VV.product ? {
          deleted: GV
        } : {
          product: "conflict" === VV.outcome ? VV.product : null,
          problemKey: (0, iV.s)(VV)
        }
      } catch (kV) {
        return console.error(`Failed to ${VV} a creator product`, kV), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function KV(VV, GV, FV) {
      return await fV("turn on or off", GV, (() => (0, lV.v)(VV, {
        schematicId: GV.schematicId,
        sku: GV.sku,
        enabled: FV,
        expectedVersion: GV.version
      })))
    }
    async function yV(VV, GV) {
      return await fV("delete", GV, (() => (0, lV.c)(VV, {
        schematicId: GV.schematicId,
        sku: GV.sku,
        expectedVersion: GV.version,
        submittedAt: GV.submittedAt
      })))
    }
    async function IV(VV) {
      var GV, FV;
      return !0 === await kV.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (GV = null === (FV = VV.draft) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : VV.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function dV(VV, GV, FV, kV) {
      return await fV(FV, GV, (() => (0, lV.r)(VV, {
        schematicId: GV.schematicId,
        sku: GV.sku,
        decision: FV,
        reason: kV,
        expectedVersion: GV.version,
        submittedAt: GV.submittedAt
      })))
    }
    async function XV(VV) {
      var GV, FV;
      const iV = await kV.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (GV = null === (FV = VV.draft) || void 0 === FV ? void 0 : FV.name) && void 0 !== GV ? GV : VV.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof iV && "submit" === (null === iV || void 0 === iV ? void 0 : iV.type) ? iV.value.trim() : null
    }

    function MV(VV, GV) {
      var FV, kV;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${GV?"stopLineDev":"stopLine"}_${VV.kind}`,
        textOpts: {
          title: {
            name: null !== (FV = null === (kV = VV.live) || void 0 === kV ? void 0 : kV.name) && void 0 !== FV ? FV : VV.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function LV(VV) {
      return !0 === await kV.NotificationProvider.showPromptPopup(MV(VV, !0)).getResult()
    }

    function jV(VV) {
      kV.NotificationProvider.showAlertPopup({
        title: VV
      })
    }
  },
  9758: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => oV,
      D: () => YV,
      F: () => gV,
      G: () => dV,
      e: () => MV,
      g: () => KV,
      k: () => eV,
      o: () => RV,
      s: () => wV,
      t: () => IV,
      w: () => LV
    });
    var kV = FV(9755),
      iV = FV(9775),
      lV = FV(9767),
      fV = FV(9964);
    const KV = {
        nameMax: kV.o,
        descriptionMax: kV.g,
        productMin: kV.r.product.min.toLocaleString(),
        productMax: kV.r.product.max.toLocaleString(),
        membershipMin: kV.r.membership.min,
        membershipMax: kV.r.membership.max,
        skusMax: kV.m,
        pendingMax: kV.h
      },
      yV = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function IV(VV, GV) {
      var FV;
      return null !== (FV = (0, lV.l)(GV)) && void 0 !== FV ? FV : yV[VV]
    }

    function dV(VV) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: yV[VV],
        price: String(kV.r[VV].min)
      }
    }

    function XV(VV) {
      var GV;
      return null !== (GV = VV.draft) && void 0 !== GV ? GV : VV.live
    }

    function MV(VV) {
      const GV = XV(VV);
      return null === GV ? {
        ...dV(VV.kind),
        sku: VV.sku
      } : {
        sku: VV.sku,
        name: GV.name,
        description: GV.description,
        icon: GV.icon,
        price: String(GV.price)
      }
    }

    function LV(VV) {
      return VV.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, kV.s).replace(/_+$/, "")
    }

    function jV(VV) {
      const GV = VV.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(GV) ? Number(GV.replace(/[,.']/g, "")) : NaN
    }

    function RV(VV) {
      return {
        name: VV.name.trim(),
        description: VV.description.trim(),
        icon: VV.icon,
        price: jV(VV.price)
      }
    }

    function eV(VV, GV, FV) {
      const lV = {};
      null !== FV && ((0, kV.w)(GV.sku) ? FV.some((VV => VV.sku === GV.sku)) && (lV.sku = "creatorMonetise:skuTaken") : lV.sku = "" === GV.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const fV = GV.name.trim();
      "" === fV ? lV.name = "creatorMonetise:nameMissing" : fV.length > kV.o && (lV.name = "creatorMonetise:nameTooLong"), GV.description.trim().length > kV.g && (lV.description = "creatorMonetise:descriptionTooLong");
      const {
        min: KV,
        max: yV
      } = kV.r[VV], IV = jV(GV.price);
      return IV >= KV && IV <= yV || (lV.price = `creatorMonetise:priceRange_${VV}`), (0, iV.p)(GV.icon) || (lV.icon = "creatorMonetise:iconMissing"), lV
    }

    function gV(VV, GV) {
      const FV = XV(VV);
      return null !== FV && 0 === (0, fV.i)(FV, GV).length
    }

    function YV(VV, GV) {
      return null !== VV && gV(VV, RV(GV))
    }

    function wV(VV) {
      switch (VV.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${VV.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", VV), "creatorMonetise:saveFailed"
    }

    function oV(VV, GV) {
      if ("invalid" === VV.outcome) switch (VV.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: VV.problem, key: `creatorMonetise:invalid_${VV.problem}`
          };
        case "membershipPrice":
          return {
            field: "price", key: "creatorMonetise:membershipPriceLocked"
          };
        case "kindChange":
          return {
            field: null, key: "creatorMonetise:saveConflict"
          }
      }
      return "conflict" === VV.outcome && GV ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: wV(VV)
      }
    }
  },
  9750: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      e: () => iV
    });
    var kV = FV(9755);

    function iV(VV, GV) {
      return VV.some((VV => VV.sku === GV.sku)) ? VV.map((VV => VV.sku === GV.sku ? GV : VV)) : [...VV, GV]
    }

    function lV(VV) {
      return VV.reduce(((VV, GV) => VV + GV.products.filter(kV.f).length), 0)
    }
  },
  9767: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      f: () => RV,
      i: () => KV,
      k: () => yV,
      l: () => gV
    });
    var kV = FV(9775),
      iV = FV(9778),
      lV = FV(9640);
    const fV = 120;

    function KV(VV) {
      return VV.replace(/-/g, " ")
    }

    function yV(VV) {
      return KV(VV.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function IV(VV, GV) {
      const FV = [
        [],
        [],
        []
      ];
      for (const kV of VV) {
        const VV = KV(kV.toLowerCase()),
          iV = VV.indexOf(GV); - 1 !== iV && FV[VV === GV ? 0 : 0 === iV || " " === VV[iV - 1] ? 1 : 2].push(kV)
      }
      return FV
    }

    function dV(VV, GV) {
      if ("" === GV) {
        const GV = "items" === VV ? (0, kV.d)() : iV.f;
        return {
          shown: "items" === VV ? GV.slice(0, fV) : GV,
          total: GV.length
        }
      }
      const FV = IV((0, kV.d)(), GV),
        lV = IV(iV.f, GV),
        KV = [];
      let yV = fV;
      for (let kV = 0; kV < FV.length; kV++) {
        const VV = FV[kV].slice(0, yV);
        yV -= VV.length, KV.push(...lV[kV], ...VV)
      }
      return {
        shown: KV,
        total: FV.flat().length + lV.flat().length
      }
    }

    function XV(VV) {
      return yV(VV).split(" ").map((VV => VV.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const MV = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function LV(VV) {
      const GV = new Map;
      for (const FV of VV) {
        const VV = XV(FV).join(" ");
        GV.has(VV) || GV.set(VV, FV)
      }
      return GV
    }
    let jV = null;

    function RV() {
      return jV ??= {
        items: LV((0, kV.d)()),
        symbols: LV(iV.f.filter((VV => MV.has(VV))))
      }, jV
    }

    function eV(VV, GV) {
      for (let FV = VV.length; FV > 0; FV--)
        for (let kV = VV.length - FV; kV >= 0; kV--) {
          const iV = VV.slice(kV, kV + FV),
            fV = iV[FV - 1];
          for (const VV of new Set([(0, lV.l)(fV), fV])) {
            const FV = GV.get([...iV.slice(0, -1), VV].join(" "));
            if (void 0 !== FV) return FV
          }
        }
    }

    function gV(VV) {
      var GV, FV;
      const {
        items: kV,
        symbols: iV
      } = RV(), lV = XV(VV);
      return null !== (GV = null !== (FV = eV(lV, kV)) && void 0 !== FV ? FV : eV(lV, iV)) && void 0 !== GV ? GV : null
    }
  },
  9964: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => LV,
      e: () => IV,
      i: () => RV,
      l: () => iV,
      p: () => XV,
      q: () => lV,
      r: () => dV,
      t: () => KV,
      v: () => fV,
      x: () => yV
    });
    var kV = FV(9755);

    function iV(VV, GV) {
      const FV = [];
      return "disabled" === VV.status ? FV.push(VV.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === VV.status || "pendingReview" === VV.status && !GV) && FV.push(VV.status), null === VV.draft || null === VV.live || GV ? lV(VV) && FV.push("changeRejected") : FV.push("changePending"), FV
    }

    function lV(VV) {
      return ("approved" === VV.status || "disabled" === VV.status) && null !== VV.rejectionReason
    }

    function fV(VV) {
      return null !== VV.rejectionReason
    }

    function KV(VV) {
      return "disabled" === VV.status && !VV.disabledByDeveloper
    }

    function yV(VV) {
      return "disabled" === VV.status && VV.disabledByDeveloper
    }

    function IV(VV, GV) {
      return GV ? yV(VV) : KV(VV)
    }

    function dV(VV, GV) {
      return "approved" === VV.status || IV(VV, GV) || GV && KV(VV)
    }

    function XV(VV) {
      return (0, kV.f)(VV) || dV(VV, !0)
    }
    const MV = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function LV(VV) {
      return [...VV].sort(((VV, GV) => {
        const FV = fV(VV) ? 0 : 1,
          iV = fV(GV) ? 0 : 1,
          lV = (0, kV.f)(VV) ? 0 : 1,
          KV = (0, kV.f)(GV) ? 0 : 1;
        return FV - iV || MV[VV.status] - MV[GV.status] || lV - KV || (VV.sku < GV.sku ? -1 : VV.sku > GV.sku ? 1 : 0)
      }))
    }
    const jV = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function RV(VV, GV) {
      return jV.filter((FV => VV[FV] !== GV[FV]))
    }
  },
  9741: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => gV,
      E: () => YV,
      I: () => eV,
      L: () => LV,
      c: () => dV,
      g: () => jV,
      j: () => MV,
      n: () => RV,
      r: () => XV,
      v: () => IV,
      x: () => yV
    });
    var kV = FV(76),
      iV = FV(2019),
      lV = FV(1472),
      fV = FV(9556),
      KV = FV(9750);
    async function yV(VV, GV) {
      return await iV.e.makeSocialApiRequest("/social/creator-products/upsert", VV, GV)
    }
    async function IV(VV, GV) {
      return await iV.e.makeSocialApiRequest("/social/creator-products/set-enabled", VV, GV)
    }
    async function dV(VV, GV) {
      return await iV.e.makeSocialApiRequest("/social/creator-products/delete", VV, GV)
    }
    async function XV(VV, GV) {
      return await iV.e.makeSocialApiRequest("/social/creator-products/review", VV, GV)
    }
    async function MV(VV, GV) {
      const FV = await iV.e.makeSocialApiRequest("/social/creator-products/review-queue", VV, {
        cursor: GV
      }, {
        retries: 2
      });
      if ("ok" !== FV.outcome) throw new Error(`Creator product review queue answered ${FV.outcome}`);
      return {
        items: FV.items,
        cursor: FV.cursor
      }
    }

    function LV(VV) {
      const {
        userContext: GV,
        isUserContextUpdating: FV
      } = (0, lV.e)();
      return (0, fV.e)((async () => {
        const FV = await iV.e.makeSocialApiRequest("/social/creator-sales/summary", GV, {
          schematicId: VV
        }, {
          retries: 2
        });
        if ("ok" !== FV.outcome) throw new Error(`Creator sales summary answered ${FV.outcome}`);
        return FV.summary
      }), [GV, VV], !FV, "Failed to load creator sales")
    }
    async function jV(VV, GV, FV) {
      const kV = await iV.e.makeSocialApiRequest("/social/creator-sales/members", VV, {
        schematicId: GV,
        sku: FV
      }, {
        retries: 2
      });
      if ("ok" !== kV.outcome) throw new Error(`Creator membership members answered ${kV.outcome}`);
      return kV.members
    }
    async function RV(VV, GV, FV, kV) {
      const lV = await iV.e.makeSocialApiRequest("/social/creator-sales/of-sku", VV, {
        schematicId: GV,
        sku: FV,
        before: kV
      }, {
        retries: 2
      });
      if ("ok" !== lV.outcome) throw new Error(`Creator sku sales answered ${lV.outcome}`);
      return lV.page
    }

    function eV(VV, GV) {
      const {
        userContext: FV,
        isUserContextUpdating: kV
      } = (0, lV.e)();
      return (0, fV.e)((async () => {
        const GV = await iV.e.makeSocialApiRequest("/social/creator-payout/progress", FV, void 0 === VV ? {} : {
          ownerDbId: VV
        }, {
          retries: 2
        });
        if ("ok" !== GV.outcome) throw new Error(`Creator payout progress answered ${GV.outcome}`);
        return GV.progress
      }), [FV, VV], GV && !kV, "Failed to load creator payout progress")
    }

    function gV(VV) {
      const {
        userContext: GV,
        isUserContextUpdating: FV
      } = (0, lV.e)(), [yV, IV] = (0, fV.i)((async () => await async function(VV, GV) {
        const FV = await iV.e.makeSocialApiRequest("/social/creator-products/list", VV, {
          schematicId: GV
        }, {
          retries: 2
        });
        if ("ok" !== FV.outcome) throw new Error(`Creator products answered ${FV.outcome}`);
        return {
          schematicId: GV,
          ownerDbId: FV.ownerDbId,
          products: FV.products
        }
      }(GV, VV)), [GV, VV], !FV, "Failed to load creator products", {
        keepOnReload: GV => GV.schematicId === VV
      });
      return {
        state: yV,
        onProduct: (0, kV.useCallback)((VV => {
          IV((GV => ({
            ...GV,
            products: (0, KV.e)(GV.products, VV)
          })))
        }), [IV]),
        onDeleted: (0, kV.useCallback)((VV => {
          IV((GV => {
            const FV = GV.products.filter((GV => GV.sku !== VV.sku));
            return {
              ...GV,
              products: FV
            }
          }))
        }), [IV])
      }
    }

    function YV(VV, GV) {
      const {
        userContext: FV,
        isUserContextUpdating: yV
      } = (0, lV.e)(), [IV, dV] = (0, fV.i)((async () => await async function(VV, GV) {
        const FV = await iV.e.makeSocialApiRequest("/social/creator-products/games", VV, void 0 === GV ? {} : {
          ownerDbId: GV
        }, {
          retries: 2
        });
        if ("ok" !== FV.outcome) throw new Error(`Creator product games answered ${FV.outcome}`);
        return FV.games
      }(FV, VV)), [FV, VV], GV && !yV, "Failed to load creator products");
      return {
        state: IV,
        onProduct: (0, kV.useCallback)((VV => {
          dV((GV => GV.map((GV => GV.schematicId !== VV.schematicId ? GV : {
            ...GV,
            products: (0, KV.e)(GV.products, VV)
          }))))
        }), [dV])
      }
    }
  },
  9981: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    var kV = FV(1565);

    function iV(VV, GV) {
      const FV = new Date(GV).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, kV.i)(VV, "creatorPayout:salesTitle", GV, {
        day: "numeric",
        month: "short",
        year: FV,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  9969: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      d: () => lV,
      f: () => KV
    });
    var kV = FV(1387),
      iV = FV(2069);

    function lV(VV) {
      return (0, iV.q)((0, kV.c)(VV), "monetise")
    }

    function fV(VV) {
      return `${iV.u.monetise}/${encodeURIComponent(VV)}`
    }
    const KV = "/docs/how-to-monetise-your-game"
  },
  9986: (VV, GV, FV) => {
    function kV(VV, GV, FV, kV) {
      return FV && kV ? VV("creatorPayout:buyerYou") : null !== GV && void 0 !== GV ? GV : VV("creatorPayout:buyerDeleted")
    }
    FV.d(GV, {
      b: () => kV
    })
  },
  7890: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV
    });
    var kV = FV(76);
    let iV = null;

    function lV() {
      const [VV, GV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        let VV = !1;
        return iV ??= Promise.all([FV.e(100), FV.e(102), FV.e(101), FV.e(103), FV.e(99), FV.e(39), FV.e(177)]).then((() => FV(42988))), iV.then((FV => {
          VV || GV(FV)
        }), (VV => {
          console.error("Could not load the default textures", VV), iV = null
        })), () => {
          VV = !0
        }
      }), []), VV
    }
  },
  9784: (VV, GV, FV) => {
    function kV(VV) {
      let GV = lV[VV];
      const FV = VV.split(" ");
      if (FV.splice(FV.length - 2, 2), FV.length > 0) {
        const VV = FV.join(" "),
          kV = iV[VV];
        kV && (GV = kV)
      }
      return GV
    }
    FV.d(GV, {
      b: () => lV,
      d: () => kV
    });
    const iV = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      lV = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9951: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  9775: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => eV,
      g: () => gV,
      i: () => jV,
      m: () => XV,
      p: () => MV
    });
    var kV = FV(9778),
      iV = FV(9791),
      lV = FV(9784),
      fV = FV(162);
    const KV = new Set(["Air", "Unloaded", "temp"]),
      yV = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      IV = new Set(kV.f);

    function dV(VV) {
      var GV;
      return !KV.has(VV) && !yV.test(VV) && (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.name) === VV
    }

    function XV(VV) {
      return IV.has(VV)
    }

    function MV(VV) {
      return dV(VV) || XV(VV)
    }
    const LV = ["SuperGem", "MemberCore"];

    function jV(VV) {
      return LV.includes(VV)
    }
    let RV = null;

    function eV() {
      return null === RV && (iV.i.finish(), RV = Object.keys(iV.m).filter(dV).sort(((VV, GV) => Number(void 0 === iV.m[VV].type) - Number(void 0 === iV.m[GV].type)))), RV
    }

    function gV(VV) {
      var GV, FV;
      return ("GrayscaleArmour" === (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.type) || Object.hasOwn(lV.b, VV)) && null !== (FV = (0, lV.d)(VV)) && void 0 !== FV ? FV : null
    }
  },
  9755: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => LV,
      f: () => MV,
      g: () => KV,
      h: () => XV,
      l: () => IV,
      m: () => dV,
      o: () => fV,
      r: () => yV,
      s: () => kV,
      u: () => jV,
      w: () => lV
    });
    const kV = 32,
      iV = new RegExp(`^[a-z0-9_]{1,${kV}}$`);

    function lV(VV) {
      return "string" === typeof VV && iV.test(VV)
    }
    const fV = 40,
      KV = 200,
      yV = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      IV = {
        product: 30,
        membership: 5
      },
      dV = 100,
      XV = 20;

    function MV(VV) {
      return void 0 !== VV.draft && null !== VV.draft && "rejected" !== VV.status
    }

    function LV(VV) {
      return "pendingReview" === VV.status && (void 0 === VV.reviewedAt || null === VV.reviewedAt)
    }
    const jV = 50
  },
  9778: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      f: () => iV
    });
    const kV = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      iV = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  9924: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      e: () => lV
    });
    var kV = FV(9845);
    const iV = "Air",
      lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9736: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);