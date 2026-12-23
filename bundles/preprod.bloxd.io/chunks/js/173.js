export const id = 173;
export const ids = [173];
export const modules = {
  43857: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => eG
    });
    FV(7981), FV(9736), FV(9699);
    var kV = FV(76),
      iV = FV(7972),
      lV = FV(1565),
      fV = FV(7890),
      KV = FV(1897),
      yV = FV(1988),
      IV = FV(2043),
      dV = FV(1979),
      XV = FV(2069),
      MV = FV(9727),
      LV = FV(9733),
      jV = FV(7969),
      RV = FV(9755),
      eV = FV(1649),
      gV = FV(1870),
      YV = FV(1472),
      wV = FV(971),
      oV = FV(1414),
      OV = FV.n(oV),
      tV = FV(9775),
      qV = FV(5086),
      AV = FV(2351),
      TV = FV(7231),
      cV = FV(10010),
      pV = FV(9767),
      aV = FV(1444);
    const BV = 40,
      mV = (0, kV.memo)((function(VV) {
        let {
          name: GV,
          assets: FV,
          picked: kV,
          onPick: iV
        } = VV;
        const lV = (0, tV.m)(GV) ? (0, pV.i)(GV) : GV;
        return (0, aV.jsx)("button", {
          type: "button",
          className: OV()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: kV
          }),
          title: lV,
          "aria-label": lV,
          "aria-pressed": kV,
          onClick: () => {
            iV(GV)
          },
          children: (0, aV.jsx)(cV.c, {
            name: GV,
            assets: FV
          })
        })
      }));

    function DV(VV) {
      let {
        names: GV,
        assets: FV,
        picked: kV,
        onPick: iV
      } = VV;
      const lV = (0, TV.b)();
      return (0, aV.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (lV ? GV : GV.slice(0, BV)).map((VV => (0, aV.jsx)(mV, {
          name: VV,
          assets: FV,
          picked: VV === kV,
          onPick: iV
        }, VV)))
      })
    }

    function CV(VV) {
      let {
        picked: GV,
        assets: FV,
        onPick: iV
      } = VV;
      const {
        t: fV
      } = (0, lV.D)(), [KV, yV] = (0, kV.useState)((() => (0, tV.m)(GV) ? "symbols" : "items")), [IV, dV] = (0, kV.useState)(""), XV = (0, pV.k)(IV), MV = "" !== XV, {
        shown: LV,
        total: jV
      } = (0, kV.useMemo)((() => (0, pV.d)(KV, XV)), [KV, XV]), RV = (0, kV.useMemo)((() => [{
        value: "items",
        label: fV("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: fV("creatorMonetise:iconKind_symbols")
      }]), [fV]);
      return (0, aV.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, aV.jsx)(AV.c, {
          className: "CreatorProductIconSearch",
          placeholderText: fV("creatorMonetise:iconSearch"),
          ariaLabel: fV("creatorMonetise:iconSearch"),
          onValueChange: dV,
          enterKeyHint: "search",
          passEscape: !0
        }), !MV && (0, aV.jsx)(qV.c, {
          className: "CreatorProductIconKind",
          options: RV,
          value: KV,
          onChange: yV,
          ariaLabel: fV("creatorMonetise:iconKindLabel")
        }), 0 === jV && (0, aV.jsx)("div", {
          className: "CreatorProductIconNote",
          children: fV("creatorMonetise:iconNone")
        }), (0, aV.jsx)(DV, {
          names: LV,
          assets: FV,
          picked: GV,
          onPick: iV
        }, MV ? `search:${XV}` : KV), LV.length < jV && (0, aV.jsx)("div", {
          className: "CreatorProductIconNote",
          children: fV(MV ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: LV.length,
            total: jV.toLocaleString()
          })
        })]
      })
    }
    var UV = FV(9758),
      JV = FV(8014),
      EV = FV(806),
      uV = FV(4220),
      rV = FV(5448),
      ZV = FV(5488);

    function WV(VV) {
      let {
        code: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)(), [iV, fV] = (0, ZV.j)(), yV = (0, kV.useRef)(null), IV = FV(iV ? "general:copied" : "general:copy");
      return (0, aV.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, aV.jsx)("pre", {
          ref: yV,
          className: "CodeSnippetText",
          children: GV
        }), (0, aV.jsx)("button", {
          type: "button",
          className: OV()("CodeSnippetCopy", {
            CodeSnippetCopied: iV
          }),
          title: IV,
          "aria-label": IV,
          onClick: () => {
            (0, rV.f)(GV).then(fV, (VV => {
              console.error("Failed to copy a code snippet", VV), document.getSelection().selectAllChildren(yV.current)
            }))
          },
          children: (0, aV.jsx)(KV.e, {
            name: iV ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var vV = FV(9969);
    const SV = {
      product: {
        promptMethod: "api.promptProductPurchase",
        callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
        idParam: "productId"
      },
      membership: {
        promptMethod: "api.promptMembershipPurchase",
        callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
        idParam: "membershipId"
      }
    };

    function PV(VV, GV, FV) {
      const kV = JSON.stringify(GV),
        {
          promptMethod: iV,
          callback: lV,
          idParam: fV
        } = SV[VV];
      return [`// ${FV.prompt}`, `// ${iV}(playerId, ${kV})`, "", lV, `\tif (${fV} === ${kV}) {`, `\t\t// ${FV.grant}`, "\t}", "}"].join("\n")
    }

    function HV(VV) {
      let {
        kind: GV,
        sku: FV
      } = VV;
      const {
        t: kV
      } = (0, lV.D)();
      return (0, aV.jsxs)(aV.Fragment, {
        children: [(0, aV.jsx)(WV, {
          code: PV(GV, FV, {
            prompt: kV(`creatorMonetise:codePrompt_${GV}`),
            grant: kV(`creatorMonetise:codeGrant_${GV}`)
          })
        }), (0, aV.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: vV.f,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: VV => {
            (0, uV.g)(VV, `${EV.c}${vV.f}`)
          },
          children: [kV("creatorMonetise:codeExample"), (0, aV.jsx)(KV.e, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var nV = FV(10013),
      xV = FV(9998);

    function sV(VV) {
      let {
        kind: GV,
        product: FV,
        statusAction: iV,
        form: fV,
        assets: yV,
        skuFollowsName: IV,
        iconFollowsName: XV,
        showCode: MV,
        problemOf: LV,
        update: jV,
        showProblem: eV,
        onSkuTyped: gV,
        onPickIcon: YV
      } = VV;
      const {
        t: wV
      } = (0, lV.D)(), oV = (0, kV.useRef)(null), OV = null === FV, tV = "membership" === GV && null != (null === FV || void 0 === FV ? void 0 : FV.live), qV = LV("icon");
      return (0, aV.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== FV && (0, aV.jsx)(nV.h, {
          product: FV,
          action: iV
        }), (0, aV.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, aV.jsxs)(dV.W, {
            className: "CreatorProductEditorIcon",
            ariaLabel: wV("creatorMonetise:iconChange"),
            onClick: YV,
            children: [(0, aV.jsx)(cV.c, {
              name: fV.icon,
              assets: yV
            }), (0, aV.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, aV.jsx)(KV.e, {
                name: "pen"
              })
            })]
          }), (0, aV.jsx)(JV.c, {
            label: wV("creatorMonetise:nameLabel"),
            problem: LV("name"),
            children: (0, aV.jsx)(AV.c, {
              className: "CreatorProductEditorInput",
              defaultValue: fV.name,
              maxLength: RV.o,
              placeholderText: wV(`creatorMonetise:namePlaceholder_${GV}`),
              onValueChange: VV => {
                const FV = XV ? {
                  icon: (0, UV.t)(GV, VV)
                } : {};
                if (!IV) return void jV({
                  name: VV,
                  ...FV
                });
                const kV = (0, UV.w)(VV);
                oV.current && (oV.current.value = kV), jV({
                  name: VV,
                  ...FV,
                  sku: kV
                })
              },
              onBlur: () => {
                eV("name")
              }
            })
          })]
        }), null !== qV && (0, aV.jsx)(JV.c, {
          problem: qV
        }), (0, aV.jsx)(JV.c, {
          label: wV(`creatorMonetise:descriptionLabel_${GV}`),
          caption: fV.description.length >= .75 * RV.g ? `${fV.description.length} / ${RV.g}` : void 0,
          problem: LV("description"),
          children: (0, aV.jsx)(AV.c, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: fV.description,
            maxLength: RV.g,
            placeholderText: wV(`creatorMonetise:descriptionPlaceholder_${GV}`),
            onValueChange: VV => {
              jV({
                description: VV
              })
            },
            onBlur: () => {
              eV("description")
            }
          })
        }), (0, aV.jsx)(NV, {
          kind: GV,
          price: fV.price,
          locked: tV,
          problem: LV("price"),
          onChange: VV => {
            jV({
              price: VV
            })
          },
          onBlur: () => {
            eV("price")
          }
        }), (0, aV.jsxs)(JV.c, {
          label: wV("creatorMonetise:skuLabel"),
          caption: OV ? wV("creatorMonetise:skuHint") : void 0,
          problem: LV("sku"),
          children: [OV && (0, aV.jsx)(AV.c, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: oV,
            defaultValue: fV.sku,
            maxLength: RV.s,
            placeholderText: "membership" === GV ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: VV => {
              gV(), jV({
                sku: VV
              })
            },
            onBlur: () => {
              eV("sku")
            }
          }), !OV && (0, aV.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: fV.sku
          })]
        }), MV && (0, aV.jsx)(JV.c, {
          label: wV("creatorMonetise:codeLabel"),
          children: (0, aV.jsx)(HV, {
            kind: GV,
            sku: fV.sku
          })
        })]
      })
    }

    function NV(VV) {
      let {
        kind: GV,
        price: FV,
        locked: kV,
        problem: iV,
        onChange: fV,
        onBlur: KV
      } = VV;
      const {
        t: yV
      } = (0, lV.D)();
      return (0, aV.jsx)(JV.c, {
        label: yV(`creatorMonetise:priceLabel_${GV}`),
        caption: yV(kV ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${GV}`, UV.g),
        problem: iV,
        children: (0, aV.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, aV.jsx)(xV.e, {
            kind: GV
          }), kV && (0, aV.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: FV
          }), !kV && (0, aV.jsx)(AV.c, {
            className: "CreatorProductEditorInput",
            defaultValue: FV,
            inputMode: "numeric",
            maxLength: RV.r[GV].max.toLocaleString("en").length + 1,
            ariaLabel: yV(`creatorMonetise:priceLabel_${GV}`),
            onValueChange: fV,
            onBlur: KV
          })]
        })
      })
    }
    var zV = FV(10003),
      bV = FV(9964),
      hV = FV(9741);

    function QV(VV) {
      let {
        kind: GV,
        game: FV,
        product: iV,
        assets: fV,
        onSaved: KV,
        close: yV
      } = VV;
      const {
        t: IV
      } = (0, lV.D)(), {
        userContext: XV
      } = (0, YV.e)(), MV = null === iV, [LV, jV] = (0, kV.useState)((() => null === iV ? (0, UV.G)(GV) : (0, UV.e)(iV))), [RV, eV] = (0, kV.useState)(new Set), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(!1), [AV, TV] = (0, kV.useState)(!1), [cV, BV] = (0, kV.useState)(!1), [mV, DV] = (0, kV.useState)(!1), [JV, EV] = (0, kV.useState)(null);
      (0, kV.useEffect)((() => {
        if (MV) return (0, wV.d)((() => {
          (0, pV.f)()
        }))
      }), [MV]);
      const uV = (0, UV.k)(GV, LV, MV ? FV.products : null),
        rV = Object.keys(uV).length > 0,
        ZV = (0, UV.D)(iV, LV),
        WV = VV => {
          EV(null), jV((GV => ({
            ...GV,
            ...VV
          })))
        },
        vV = VV => {
          KV(VV), yV()
        },
        SV = VV => {
          DV(!0), EV(null), (0, hV.x)(XV, {
            schematicId: FV.schematicId,
            sku: LV.sku,
            kind: GV,
            listing: VV,
            ...null === iV ? {} : {
              expectedVersion: iV.version
            }
          }).then((FV => {
            if ("saved" !== FV.outcome) {
              if ("conflict" === FV.outcome && null !== FV.product) {
                if (FV.product.kind === GV && (0, UV.F)(FV.product, VV) && null === FV.product.rejectionReason) return void vV(FV.product);
                KV(FV.product)
              }
              EV((0, UV.A)(FV, MV)), DV(!1)
            } else vV(FV.product)
          })).catch((VV => {
            console.error("Failed to save a creator product", VV), EV({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), DV(!1)
          }))
        },
        PV = null === iV ? null : iV.live,
        HV = null !== iV && null !== PV && (null !== iV.draft || (0, bV.q)(iV)) && (0, aV.jsx)(dV.W, {
          className: "CreatorProductEditorBackToLive",
          disabled: mV,
          onClick: () => {
            SV(PV)
          },
          children: IV(null === iV.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        nV = VV => {
          DV(!0), EV(null), VV.then((VV => {
            const {
              product: GV,
              problemKey: FV
            } = "deleted" in VV ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : VV;
            null !== FV || null === GV ? (null !== GV && KV(GV), BV(!1), EV({
              field: null,
              key: null !== FV && void 0 !== FV ? FV : "creatorMonetise:saveFailed"
            }), DV(!1)) : vV(GV)
          }))
        },
        xV = null !== JV && null === JV.field && (0, aV.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: IV(JV.key, UV.g)
        }),
        NV = null !== iV && (0, aV.jsxs)(aV.Fragment, {
          children: [HV, (0, aV.jsx)(zV.b, {
            product: iV,
            disabled: mV,
            asDeveloper: !1,
            askStop: () => {
              EV(null), BV(!0)
            },
            act: nV
          })]
        }),
        QV = `creatorMonetise:${MV?"add":"edit"}Title_${GV}`;
      return cV && null !== iV ? (0, aV.jsx)(zV.f, {
        product: iV,
        saving: mV,
        answer: xV,
        act: nV,
        onKeep: () => {
          BV(!1)
        }
      }) : (0, aV.jsxs)(gV.i, {
        close: yV,
        className: "CreatorProductEditor",
        title: tV ? "creatorMonetise:iconTitle" : QV,
        padStartsOn: "content",
        confirm: tV ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: ZV || mV,
          loading: mV,
          onClick: () => {
            rV ? eV(new Set(Object.keys(uV))) : SV((0, UV.o)(LV))
          }
        },
        cancel: tV ? {
          text: "general:back",
          onClick: () => {
            qV(!1)
          }
        } : {
          text: "general:cancel",
          onClick: yV
        },
        footer: xV,
        children: [tV && (0, aV.jsx)(CV, {
          picked: LV.icon,
          assets: fV,
          onPick: VV => {
            WV({
              icon: VV
            }), TV(!0), qV(!1)
          }
        }), !tV && (0, aV.jsx)(sV, {
          kind: GV,
          product: iV,
          statusAction: NV,
          form: LV,
          assets: fV,
          skuFollowsName: MV && !oV,
          iconFollowsName: MV && !AV,
          showCode: void 0 === uV.sku,
          problemOf: VV => {
            if ((null === JV || void 0 === JV ? void 0 : JV.field) === VV) return IV(JV.key, UV.g);
            const GV = RV.has(VV) ? uV[VV] : void 0;
            return void 0 === GV ? null : IV(GV, UV.g)
          },
          update: WV,
          showProblem: VV => {
            eV((GV => new Set([...GV, VV])))
          },
          onSkuTyped: () => {
            OV(!0)
          },
          onPickIcon: () => {
            qV(!0)
          }
        })]
      })
    }
    var VG = FV(9994);
    const GG = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function FG(VV) {
      let {
        JC: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)();
      return (0, aV.jsxs)(eV.e, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, aV.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: GG.map(((VV, GV) => (0, aV.jsxs)("li", {
            children: [(0, aV.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: GV + 1
            }), FV(`creatorMonetise:${VV}`)]
          }, VV)))
        }), (0, aV.jsxs)(dV.h, {
          className: "CreatorProductEmptyAdd",
          onClick: GV,
          children: [(0, aV.jsx)(KV.e, {
            name: "plus"
          }), FV("creatorMonetise:add_product")]
        })]
      })
    }

    function kG(VV) {
      var GV;
      let {
        kind: FV,
        game: iV,
        countBySku: fV,
        assets: yV,
        canEdit: IV,
        isDeveloper: XV,
        onProduct: MV,
        onDeleted: LV
      } = VV;
      const {
        t: jV
      } = (0, lV.D)(), [eV, gV] = (0, kV.useState)(void 0), YV = (0, kV.useMemo)((() => (0, bV.A)(iV.products.filter((VV => VV.kind === FV)))), [iV.products, FV]), wV = YV.filter((VV => "approved" === VV.status || "pendingReview" === VV.status)).length >= RV.l[FV], oV = IV && "product" === FV && 0 === YV.length, OV = (0, kV.useCallback)((VV => {
        gV(VV)
      }), []), tV = (0, kV.useCallback)((() => {
        gV(null)
      }), []), qV = (0, kV.useCallback)((() => {
        gV(void 0)
      }), []), AV = void 0 === eV || null === eV ? null : null !== (GV = YV.find((VV => VV.sku === eV))) && void 0 !== GV ? GV : null;
      return (0, aV.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, aV.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, aV.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, aV.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, aV.jsx)(xV.e, {
                kind: FV
              }), jV(`creatorMonetise:${FV}sTitle`)]
            }), 0 === YV.length && (0, aV.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: jV(`creatorMonetise:${FV}sBody`)
            })]
          }), IV && !oV && (0, aV.jsxs)(dV.d, {
            className: "CreatorProductListAdd",
            disabled: wV,
            onClick: tV,
            children: [(0, aV.jsx)(KV.e, {
              name: "plus"
            }), jV(`creatorMonetise:add_${FV}`)]
          })]
        }), IV && wV && (0, aV.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: jV(`creatorMonetise:full_${FV}`, {
            count: RV.l[FV]
          })
        }), 0 === YV.length && !IV && (0, aV.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: jV(`creatorMonetise:none_${FV}`)
        }), oV && (0, aV.jsx)(FG, {
          JC: tV
        }), YV.length > 0 && (0, aV.jsx)("ul", {
          className: "CreatorProductRows",
          children: YV.map((VV => {
            var GV;
            return (0, aV.jsx)(VG.e, {
              product: VV,
              count: null === fV ? null : null !== (GV = fV.get(VV.sku)) && void 0 !== GV ? GV : 0,
              assets: yV,
              isDeveloper: XV,
              onEdit: IV ? OV : void 0,
              onProduct: MV,
              onDeleted: LV
            }, VV.sku)
          }))
        }), void 0 !== eV && (null === eV || null !== AV) && (0, aV.jsx)(QV, {
          kind: FV,
          game: iV,
          product: AV,
          assets: yV,
          onSaved: MV,
          close: qV
        })]
      })
    }
    var iG = FV(481),
      lG = FV(4260),
      fG = FV(9716);
    const KG = [{
        id: "superGems",
        icon: (0, aV.jsx)(lG.l, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, aV.jsx)(KV.e, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, aV.jsx)(lG.i, {})
      }],
      yG = [{
        id: "total",
        icon: (0, aV.jsx)(KV.e, {
          name: "coins"
        }),
        lead: !0
      }, ...fG.f];

    function IG(VV) {
      let {
        label: GV,
        icon: FV,
        value: kV,
        lead: iV
      } = VV;
      return (0, aV.jsxs)(eV.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: OV()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: iV
        }),
        children: [(0, aV.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [FV, GV]
        }), (0, aV.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: kV
        })]
      })
    }

    function dG(VV) {
      let {
        state: GV,
        hasApproved: FV,
        earnings: kV
      } = VV;
      const {
        t: iV
      } = (0, lV.D)(), fV = "loaded" === GV.status && (GV.data.superGems > 0 || GV.data.bySku.length > 0);
      return FV || fV || "error" === GV.status ? (0, aV.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, aV.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, aV.jsx)(KV.e, {
            name: "coins"
          }), iV("creatorMonetise:salesTitle")]
        }), (0, aV.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: KG.map((VV => {
            let {
              id: FV,
              icon: kV,
              lead: lV
            } = VV;
            return (0, aV.jsx)(IG, {
              label: iV(`creatorMonetise:sales_${FV}`),
              icon: kV,
              value: "loaded" === GV.status ? GV.data[FV].toLocaleString() : "\u2026",
              lead: lV
            }, FV)
          }))
        }), "error" === GV.status && (0, aV.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: iV("creatorMonetise:salesFailed")
        }), null !== kV && (0, aV.jsxs)(aV.Fragment, {
          children: [(0, aV.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: yG.map((VV => {
              let {
                id: GV,
                icon: FV,
                lead: lV
              } = VV;
              return (0, aV.jsx)(IG, {
                label: iV(`creatorMonetise:earningsPerPlayer_${GV}`),
                icon: FV,
                value: (0, fG.j)(kV[GV]),
                lead: lV
              }, GV)
            }))
          }), (0, aV.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: iV("creatorMonetise:earningsPerPlayerNote", {
              days: iG.ob
            })
          })]
        }), null === kV && (0, aV.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: iV("creatorMonetise:earningsPerPlayerNone", {
            days: iG.ob
          })
        })]
      }) : null
    }
    const XG = [];

    function MG(VV) {
      let {
        status: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)(), [fV, yV] = (0, kV.useState)(!1), IV = (0, jV.r)(GV, !0).canAccept && iV.e, LV = (0, aV.jsxs)(aV.Fragment, {
        children: [(0, aV.jsx)(KV.e, {
          name: jV.o.icon
        }), FV(jV.o.labelKey)]
      });
      return (0, aV.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, aV.jsx)("p", {
          children: FV(null !== GV.agreement ? "creatorMonetise:reacceptLine" : jV.o.lineKey)
        }), IV && (0, aV.jsx)(dV.h, {
          onClick: () => {
            yV(!0)
          },
          children: LV
        }), !IV && (0, aV.jsx)(dV.h, {
          to: XV.u.monetise,
          children: LV
        }), fV && (0, aV.jsx)(MV.b, {
          close: () => {
            yV(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function LG(VV) {
      let {
        schematicId: GV,
        gameName: FV,
        published: iV,
        earnings: IV,
        isOwner: dV,
        isDeveloper: XV
      } = VV;
      const {
        t: MV
      } = (0, lV.D)(), {
        state: LV,
        onProduct: jV,
        onDeleted: RV
      } = (0, hV.A)(GV), eV = (0, hV.L)(GV), gV = (0, kV.useMemo)((() => "loaded" === eV.status ? new Map(eV.data.bySku.map((VV => {
        let {
          sku: GV,
          count: FV
        } = VV;
        return [GV, FV]
      }))) : null), [eV]), YV = (0, fV.c)(), wV = "loaded" === LV.status ? LV.data.products : XG, oV = (0, kV.useMemo)((() => ({
        schematicId: GV,
        name: FV,
        published: iV,
        products: wV
      })), [GV, FV, iV, wV]);
      if ("loading" === LV.status) return (0, aV.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, aV.jsx)(yV.c, {})
      });
      if ("error" === LV.status) return (0, aV.jsx)("div", {
        className: "StudioPageMessage",
        children: MV("creatorMonetise:productsFailed")
      });
      const OV = wV.some((VV => "approved" === VV.status)),
        tV = XV && !dV && wV.some((VV => (0, bV.p)(VV)));
      return (0, aV.jsxs)(aV.Fragment, {
        children: [tV && (0, aV.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: MV("creatorMonetise:devOnly")
        }), OV && !iV && (0, aV.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, aV.jsx)(KV.e, {
            name: "lock"
          }), MV("creatorMonetise:gameUnpublished")]
        }), (0, aV.jsx)(dG, {
          state: eV,
          hasApproved: OV,
          earnings: IV
        }), (0, aV.jsx)(kG, {
          kind: "product",
          game: oV,
          countBySku: gV,
          assets: YV,
          canEdit: dV,
          isDeveloper: XV,
          onProduct: jV,
          onDeleted: RV
        }), (0, aV.jsx)(kG, {
          kind: "membership",
          game: oV,
          countBySku: gV,
          assets: YV,
          canEdit: dV,
          isDeveloper: XV,
          onProduct: jV,
          onDeleted: RV
        }), XV && !dV && (0, aV.jsx)(jG, {
          ownerDbId: LV.data.ownerDbId
        })]
      })
    }

    function jG(VV) {
      let {
        ownerDbId: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)();
      return (0, aV.jsxs)(IV.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, vV.c)(GV),
        children: [FV("creatorMonetise:creatorDashboard"), (0, aV.jsx)(KV.e, {
          name: "arrow-right"
        })]
      })
    }

    function RG(VV) {
      let {
        isDeveloper: GV,
        ...FV
      } = VV;
      const {
        t: kV
      } = (0, lV.D)(), iV = (0, jV.v)(void 0, {
        refresh: !0
      });
      if ("loading" === iV.kind) return (0, aV.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, aV.jsx)(yV.c, {})
      });
      if ("error" === iV.kind) return (0, aV.jsx)("div", {
        className: "StudioPageMessage",
        children: kV("creatorMonetise:failedToLoad")
      });
      const {
        tab: fV
      } = iV.status;
      return (0, aV.jsxs)(aV.Fragment, {
        children: ["monetiseManage" === fV && (0, aV.jsx)(LG, {
          ...FV,
          isOwner: !0,
          isDeveloper: GV
        }), "monetiseRevoked" === fV && (0, aV.jsx)(LV.c, {
          status: iV.status
        }), "monetiseOnboarding" === fV && (0, aV.jsx)(MG, {
          status: iV.status
        }), null === fV && (0, aV.jsx)("div", {
          className: "StudioPageMessage",
          children: kV("creatorMonetise:notOpenYet")
        })]
      })
    }

    function eG(VV) {
      let {
        isOwner: GV,
        isDeveloper: FV,
        ...kV
      } = VV;
      return (0, aV.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [GV && (0, aV.jsx)(RG, {
          ...kV,
          isDeveloper: FV
        }), !GV && (0, aV.jsx)(LG, {
          ...kV,
          isOwner: !1,
          isDeveloper: FV
        })]
      })
    }
  },
  9716: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV,
      f: () => dV,
      j: () => IV
    });
    var kV = FV(9704),
      iV = FV(786),
      lV = FV(1565),
      fV = FV(4260),
      KV = FV(1878),
      yV = FV(1444);

    function IV(VV) {
      const GV = (0, kV.b)(VV);
      return 0 === GV ? (0, iV.I)(Math.round(VV)) : VV.toLocaleString(void 0, {
        minimumFractionDigits: GV,
        maximumFractionDigits: GV
      })
    }
    const dV = [{
      id: "superGems",
      icon: (0, yV.jsx)(fV.l, {})
    }, {
      id: "memberCores",
      icon: (0, yV.jsx)(fV.i, {})
    }];

    function XV(VV) {
      let {
        earnings: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)();
      return null === GV ? (0, yV.jsx)("td", {
        children: "-"
      }) : (0, yV.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, yV.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: IV(GV.total)
        }), (0, yV.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: dV.map((VV => {
            let {
              id: kV,
              icon: iV
            } = VV;
            const lV = FV(`creatorMonetise:earningsPerPlayer_${kV}`),
              fV = IV(GV[kV]);
            return (0, yV.jsx)(KV.i, {
              tooltipInner: lV,
              hoverOnly: !0,
              children: (0, yV.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${lV}: ${fV}`,
                children: [iV, fV]
              })
            }, kV)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);