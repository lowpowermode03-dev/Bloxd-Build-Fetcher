export const id = 176;
export const ids = [176];
export const modules = {
  44826: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => Cp
    });
    aU(8759), aU(10490), aU(10504);
    var EU = aU(76),
      cU = aU(1609),
      XU = aU(8689),
      dU = aU(1932),
      HU = aU(2027),
      sU = aU(2071),
      hU = aU(2018),
      DU = aU(2097),
      vU = aU(10531),
      AU = aU(10536),
      nU = aU(8126),
      MU = aU(10562),
      KU = aU(1651),
      VU = aU(1901),
      bU = aU(1482),
      CU = aU(979),
      rU = aU(1423),
      TU = aU.n(rU),
      fU = aU(10582),
      WU = aU(5980),
      qU = aU(2370),
      lU = aU(7997),
      RU = aU(10826),
      FU = aU(10576),
      PU = aU(1455);
    const IU = 40,
      ZU = (0, EU.memo)((function(UU) {
        let {
          name: pU,
          assets: aU,
          picked: EU,
          onPick: cU
        } = UU;
        const XU = (0, fU.j)(pU) ? (0, FU.j)(pU) : pU;
        return (0, PU.jsx)("button", {
          type: "button",
          className: TU()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: EU
          }),
          title: XU,
          "aria-label": XU,
          "aria-pressed": EU,
          onClick: () => {
            cU(pU)
          },
          children: (0, PU.jsx)(RU.b, {
            name: pU,
            assets: aU
          })
        })
      }));

    function xU(UU) {
      let {
        names: pU,
        assets: aU,
        picked: EU,
        onPick: cU
      } = UU;
      const XU = (0, lU.e)();
      return (0, PU.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (XU ? pU : pU.slice(0, IU)).map((UU => (0, PU.jsx)(ZU, {
          name: UU,
          assets: aU,
          picked: UU === EU,
          onPick: cU
        }, UU)))
      })
    }

    function zU(UU) {
      let {
        picked: pU,
        assets: aU,
        onPick: XU
      } = UU;
      const {
        t: dU
      } = (0, cU.J)(), [HU, sU] = (0, EU.useState)((() => (0, fU.j)(pU) ? "symbols" : "items")), [hU, DU] = (0, EU.useState)(""), vU = (0, FU.l)(hU), AU = "" !== vU, {
        shown: nU,
        total: MU
      } = (0, EU.useMemo)((() => (0, FU.e)(HU, vU)), [HU, vU]), KU = (0, EU.useMemo)((() => [{
        value: "items",
        label: dU("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: dU("creatorMonetise:iconKind_symbols")
      }]), [dU]);
      return (0, PU.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, PU.jsx)(qU.e, {
          className: "CreatorProductIconSearch",
          placeholderText: dU("creatorMonetise:iconSearch"),
          ariaLabel: dU("creatorMonetise:iconSearch"),
          onValueChange: DU,
          enterKeyHint: "search",
          passEscape: !0
        }), !AU && (0, PU.jsx)(WU.e, {
          className: "CreatorProductIconKind",
          options: KU,
          value: HU,
          onChange: sU,
          ariaLabel: dU("creatorMonetise:iconKindLabel")
        }), 0 === MU && (0, PU.jsx)("div", {
          className: "CreatorProductIconNote",
          children: dU("creatorMonetise:iconNone")
        }), (0, PU.jsx)(xU, {
          names: nU,
          assets: aU,
          picked: pU,
          onPick: XU
        }, AU ? `search:${vU}` : HU), nU.length < MU && (0, PU.jsx)("div", {
          className: "CreatorProductIconNote",
          children: dU(AU ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: nU.length,
            total: MU.toLocaleString()
          })
        })]
      })
    }
    var BU = aU(10568),
      uU = aU(8786),
      YU = aU(793),
      NU = aU(5005),
      LU = aU(5157),
      GU = aU(5155);

    function SU(UU) {
      let {
        code: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)(), [XU, HU] = (0, GU.l)(), sU = (0, EU.useRef)(null), hU = aU(XU ? "general:copied" : "general:copy");
      return (0, PU.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, PU.jsx)("pre", {
          ref: sU,
          className: "CodeSnippetText",
          children: pU
        }), (0, PU.jsx)("button", {
          type: "button",
          className: TU()("CodeSnippetCopy", {
            CodeSnippetCopied: XU
          }),
          title: hU,
          "aria-label": hU,
          onClick: () => {
            (0, LU.h)(pU).then(HU, (UU => {
              console.error("Failed to copy a code snippet", UU), document.getSelection().selectAllChildren(sU.current)
            }))
          },
          children: (0, PU.jsx)(dU.d, {
            name: XU ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var iU = aU(10498);
    const jU = {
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

    function eU(UU, pU, aU) {
      const EU = JSON.stringify(pU),
        {
          promptMethod: cU,
          callback: XU,
          idParam: dU
        } = jU[UU];
      return [`// ${aU.prompt}`, `// ${cU}(playerId, ${EU})`, "", XU, `\tif (${dU} === ${EU}) {`, `\t\t// ${aU.grant}`, "\t}", "}"].join("\n")
    }

    function QU(UU) {
      let {
        kind: pU,
        sku: aU
      } = UU;
      const {
        t: EU
      } = (0, cU.J)();
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsx)(SU, {
          code: eU(pU, aU, {
            prompt: EU(`creatorMonetise:codePrompt_${pU}`),
            grant: EU(`creatorMonetise:codeGrant_${pU}`)
          })
        }), (0, PU.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: iU.h,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: UU => {
            (0, NU.d)(UU, `${YU.c}${iU.h}`)
          },
          children: [EU("creatorMonetise:codeExample"), (0, PU.jsx)(dU.d, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var tU = aU(10833),
      JU = aU(10805);

    function yU(UU) {
      let {
        kind: pU,
        product: aU,
        statusAction: XU,
        form: HU,
        assets: sU,
        skuFollowsName: DU,
        iconFollowsName: vU,
        showCode: AU,
        problemOf: nU,
        update: KU,
        showProblem: VU,
        onSkuTyped: bU,
        onPickIcon: CU
      } = UU;
      const {
        t: rU
      } = (0, cU.J)(), TU = (0, EU.useRef)(null), fU = null === aU, WU = "membership" === pU && null != (null === aU || void 0 === aU ? void 0 : aU.live), lU = nU("icon");
      return (0, PU.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== aU && (0, PU.jsx)(tU.g, {
          product: aU,
          action: XU
        }), (0, PU.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, PU.jsxs)(hU.V, {
            className: "CreatorProductEditorIcon",
            ariaLabel: rU("creatorMonetise:iconChange"),
            onClick: CU,
            children: [(0, PU.jsx)(RU.b, {
              name: HU.icon,
              assets: sU
            }), (0, PU.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, PU.jsx)(dU.d, {
                name: "pen"
              })
            })]
          }), (0, PU.jsx)(uU.g, {
            label: rU("creatorMonetise:nameLabel"),
            problem: nU("name"),
            children: (0, PU.jsx)(qU.e, {
              className: "CreatorProductEditorInput",
              defaultValue: HU.name,
              maxLength: MU.u,
              placeholderText: rU(`creatorMonetise:namePlaceholder_${pU}`),
              onValueChange: UU => {
                const aU = vU ? {
                  icon: (0, BU.n)(pU, UU)
                } : {};
                if (!DU) return void KU({
                  name: UU,
                  ...aU
                });
                const EU = (0, BU.q)(UU);
                TU.current && (TU.current.value = EU), KU({
                  name: UU,
                  ...aU,
                  sku: EU
                })
              },
              onBlur: () => {
                VU("name")
              }
            })
          })]
        }), null !== lU && (0, PU.jsx)(uU.g, {
          problem: lU
        }), (0, PU.jsx)(uU.g, {
          label: rU(`creatorMonetise:descriptionLabel_${pU}`),
          caption: HU.description.length >= .75 * MU.i ? `${HU.description.length} / ${MU.i}` : void 0,
          problem: nU("description"),
          children: (0, PU.jsx)(qU.e, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: HU.description,
            maxLength: MU.i,
            placeholderText: rU(`creatorMonetise:descriptionPlaceholder_${pU}`),
            onValueChange: UU => {
              KU({
                description: UU
              })
            },
            onBlur: () => {
              VU("description")
            }
          })
        }), (0, PU.jsx)(kU, {
          kind: pU,
          price: HU.price,
          locked: WU,
          problem: nU("price"),
          onChange: UU => {
            KU({
              price: UU
            })
          },
          onBlur: () => {
            VU("price")
          }
        }), (0, PU.jsxs)(uU.g, {
          label: rU("creatorMonetise:skuLabel"),
          caption: fU ? rU("creatorMonetise:skuHint") : void 0,
          problem: nU("sku"),
          children: [fU && (0, PU.jsx)(qU.e, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: TU,
            defaultValue: HU.sku,
            maxLength: MU.w,
            placeholderText: "membership" === pU ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: UU => {
              bU(), KU({
                sku: UU
              })
            },
            onBlur: () => {
              VU("sku")
            }
          }), !fU && (0, PU.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: HU.sku
          })]
        }), AU && (0, PU.jsx)(uU.g, {
          label: rU("creatorMonetise:codeLabel"),
          children: (0, PU.jsx)(QU, {
            kind: pU,
            sku: HU.sku
          })
        })]
      })
    }

    function kU(UU) {
      let {
        kind: pU,
        price: aU,
        locked: EU,
        problem: XU,
        onChange: dU,
        onBlur: HU
      } = UU;
      const {
        t: sU
      } = (0, cU.J)();
      return (0, PU.jsx)(uU.g, {
        label: sU(`creatorMonetise:priceLabel_${pU}`),
        caption: sU(EU ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${pU}`, BU.h),
        problem: XU,
        children: (0, PU.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, PU.jsx)(JU.b, {
            kind: pU
          }), EU && (0, PU.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: aU
          }), !EU && (0, PU.jsx)(qU.e, {
            className: "CreatorProductEditorInput",
            defaultValue: aU,
            inputMode: "numeric",
            maxLength: MU.v[pU].max.toLocaleString("en").length + 1,
            ariaLabel: sU(`creatorMonetise:priceLabel_${pU}`),
            onValueChange: dU,
            onBlur: HU
          })]
        })
      })
    }
    var oU = aU(10814),
      gU = aU(10785),
      mU = aU(10546);

    function wU(UU) {
      let {
        kind: pU,
        game: aU,
        product: XU,
        assets: dU,
        onSaved: HU,
        close: sU
      } = UU;
      const {
        t: DU
      } = (0, cU.J)(), {
        userContext: vU
      } = (0, bU.d)(), AU = null === XU, [nU, MU] = (0, EU.useState)((() => null === XU ? (0, BU.A)(pU) : (0, BU.d)(XU))), [KU, rU] = (0, EU.useState)(new Set), [TU, fU] = (0, EU.useState)(!1), [WU, qU] = (0, EU.useState)(!1), [lU, RU] = (0, EU.useState)(!1), [IU, ZU] = (0, EU.useState)(!1), [xU, uU] = (0, EU.useState)(!1), [YU, NU] = (0, EU.useState)(null);
      (0, EU.useEffect)((() => {
        if (AU) return (0, CU.i)((() => {
          (0, FU.h)()
        }))
      }), [AU]);
      const LU = (0, BU.i)(pU, nU, AU ? aU.products : null),
        GU = Object.keys(LU).length > 0,
        SU = (0, BU.v)(XU, nU),
        iU = UU => {
          NU(null), MU((pU => ({
            ...pU,
            ...UU
          })))
        },
        jU = UU => {
          HU(UU), sU()
        },
        eU = UU => {
          uU(!0), NU(null), (0, mU.E)(vU, {
            schematicId: aU.schematicId,
            sku: nU.sku,
            kind: pU,
            listing: UU,
            ...null === XU ? {} : {
              expectedVersion: XU.version
            }
          }).then((aU => {
            if ("saved" !== aU.outcome) {
              if ("conflict" === aU.outcome && null !== aU.product) {
                if (aU.product.kind === pU && (0, BU.y)(aU.product, UU) && null === aU.product.rejectionReason) return void jU(aU.product);
                HU(aU.product)
              }
              NU((0, BU.t)(aU, AU)), uU(!1)
            } else jU(aU.product)
          })).catch((UU => {
            console.error("Failed to save a creator product", UU), NU({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), uU(!1)
          }))
        },
        QU = null === XU ? null : XU.live,
        tU = null !== XU && null !== QU && (null !== XU.draft || (0, gU.m)(XU)) && (0, PU.jsx)(hU.V, {
          className: "CreatorProductEditorBackToLive",
          disabled: xU,
          onClick: () => {
            eU(QU)
          },
          children: DU(null === XU.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        JU = UU => {
          uU(!0), NU(null), UU.then((UU => {
            const {
              product: pU,
              problemKey: aU
            } = "deleted" in UU ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : UU;
            null !== aU || null === pU ? (null !== pU && HU(pU), ZU(!1), NU({
              field: null,
              key: null !== aU && void 0 !== aU ? aU : "creatorMonetise:saveFailed"
            }), uU(!1)) : jU(pU)
          }))
        },
        kU = null !== YU && null === YU.field && (0, PU.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: DU(YU.key, BU.h)
        }),
        wU = null !== XU && (0, PU.jsxs)(PU.Fragment, {
          children: [tU, (0, PU.jsx)(oU.e, {
            product: XU,
            disabled: xU,
            asDeveloper: !1,
            askStop: () => {
              NU(null), ZU(!0)
            },
            act: JU
          })]
        }),
        OU = `creatorMonetise:${AU?"add":"edit"}Title_${pU}`;
      return IU && null !== XU ? (0, PU.jsx)(oU.g, {
        product: XU,
        saving: xU,
        answer: kU,
        act: JU,
        onKeep: () => {
          ZU(!1)
        }
      }) : (0, PU.jsxs)(VU.g, {
        close: sU,
        className: "CreatorProductEditor",
        title: WU ? "creatorMonetise:iconTitle" : OU,
        padStartsOn: "content",
        confirm: WU ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: SU || xU,
          loading: xU,
          onClick: () => {
            GU ? rU(new Set(Object.keys(LU))) : eU((0, BU.j)(nU))
          }
        },
        cancel: WU ? {
          text: "general:back",
          onClick: () => {
            qU(!1)
          }
        } : {
          text: "general:cancel",
          onClick: sU
        },
        footer: kU,
        children: [WU && (0, PU.jsx)(zU, {
          picked: nU.icon,
          assets: dU,
          onPick: UU => {
            iU({
              icon: UU
            }), RU(!0), qU(!1)
          }
        }), !WU && (0, PU.jsx)(yU, {
          kind: pU,
          product: XU,
          statusAction: wU,
          form: nU,
          assets: dU,
          skuFollowsName: AU && !TU,
          iconFollowsName: AU && !lU,
          showCode: void 0 === LU.sku,
          problemOf: UU => {
            if ((null === YU || void 0 === YU ? void 0 : YU.field) === UU) return DU(YU.key, BU.h);
            const pU = KU.has(UU) ? LU[UU] : void 0;
            return void 0 === pU ? null : DU(pU, BU.h)
          },
          update: iU,
          showProblem: UU => {
            rU((pU => new Set([...pU, UU])))
          },
          onSkuTyped: () => {
            fU(!0)
          },
          onPickIcon: () => {
            qU(!0)
          }
        })]
      })
    }
    var OU = aU(10484),
      Up = aU(10801);
    const pp = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function ap(UU) {
      let {
        uF: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)(), EU = (0, OU.p)();
      return (0, PU.jsxs)(KU.e, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, PU.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: pp.map(((UU, pU) => (0, PU.jsxs)("li", {
            children: [(0, PU.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: pU + 1
            }), aU(`creatorMonetise:${UU}`)]
          }, UU)))
        }), (0, PU.jsxs)(hU.j, {
          className: "CreatorProductEmptyAdd",
          disabled: EU,
          onClick: EU ? void 0 : pU,
          children: [(0, PU.jsx)(dU.d, {
            name: "plus"
          }), aU("creatorMonetise:add_product")]
        })]
      })
    }

    function Ep(UU) {
      var pU;
      let {
        kind: aU,
        game: XU,
        countBySku: HU,
        assets: sU,
        canEdit: DU,
        isDeveloper: vU,
        onProduct: AU,
        onDeleted: nU
      } = UU;
      const {
        t: KU
      } = (0, cU.J)(), VU = (0, OU.p)(), [bU, CU] = (0, EU.useState)(void 0), rU = (0, EU.useMemo)((() => (0, gU.A)(XU.products.filter((UU => UU.kind === aU)))), [XU.products, aU]), TU = rU.filter((UU => "approved" === UU.status || "pendingReview" === UU.status)).length >= MU.m[aU], fU = DU && "product" === aU && 0 === rU.length, WU = (0, EU.useCallback)((UU => {
        CU(UU)
      }), []), qU = (0, EU.useCallback)((() => {
        CU(null)
      }), []), lU = (0, EU.useCallback)((() => {
        CU(void 0)
      }), []), RU = void 0 === bU || null === bU ? null : null !== (pU = rU.find((UU => UU.sku === bU))) && void 0 !== pU ? pU : null;
      return (0, PU.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, PU.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, PU.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, PU.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, PU.jsx)(JU.b, {
                kind: aU
              }), KU(`creatorMonetise:${aU}sTitle`)]
            }), 0 === rU.length && (0, PU.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: KU(`creatorMonetise:${aU}sBody`)
            })]
          }), DU && !fU && (0, PU.jsxs)(hU.c, {
            className: "CreatorProductListAdd",
            disabled: TU || VU,
            onClick: VU ? void 0 : qU,
            children: [(0, PU.jsx)(dU.d, {
              name: "plus"
            }), KU(`creatorMonetise:add_${aU}`)]
          })]
        }), DU && TU && (0, PU.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: KU(`creatorMonetise:full_${aU}`, {
            count: MU.m[aU]
          })
        }), 0 === rU.length && !DU && (0, PU.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: KU(`creatorMonetise:none_${aU}`)
        }), fU && (0, PU.jsx)(ap, {
          uF: qU
        }), rU.length > 0 && (0, PU.jsx)("ul", {
          className: "CreatorProductRows",
          children: rU.map((UU => {
            var pU;
            return (0, PU.jsx)(Up.b, {
              product: UU,
              count: null === HU ? null : null !== (pU = HU.get(UU.sku)) && void 0 !== pU ? pU : 0,
              assets: sU,
              isDeveloper: vU,
              onEdit: DU ? WU : void 0,
              onProduct: AU,
              onDeleted: nU
            }, UU.sku)
          }))
        }), void 0 !== bU && (null === bU || null !== RU) && (0, PU.jsx)(wU, {
          kind: aU,
          game: XU,
          product: RU,
          assets: sU,
          onSaved: AU,
          close: lU
        })]
      })
    }
    var cp = aU(467),
      Xp = aU(5038),
      dp = aU(10514);
    const Hp = [{
        id: "superGems",
        icon: (0, PU.jsx)(Xp.n, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, PU.jsx)(dU.d, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, PU.jsx)(Xp.f, {})
      }],
      sp = [{
        id: "total",
        icon: (0, PU.jsx)(dU.d, {
          name: "coins"
        }),
        lead: !0
      }, ...dp.g];

    function hp(UU) {
      let {
        label: pU,
        icon: aU,
        value: EU,
        lead: cU
      } = UU;
      return (0, PU.jsxs)(KU.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: TU()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: cU
        }),
        children: [(0, PU.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [aU, pU]
        }), (0, PU.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: EU
        })]
      })
    }

    function Dp(UU) {
      let {
        state: pU,
        hasApproved: aU,
        earnings: EU
      } = UU;
      const {
        t: XU
      } = (0, cU.J)(), HU = "loaded" === pU.status && (pU.data.superGems > 0 || pU.data.bySku.length > 0);
      return aU || HU || "error" === pU.status ? (0, PU.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, PU.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, PU.jsx)(dU.d, {
            name: "coins"
          }), XU("creatorMonetise:salesTitle")]
        }), (0, PU.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: Hp.map((UU => {
            let {
              id: aU,
              icon: EU,
              lead: cU
            } = UU;
            return (0, PU.jsx)(hp, {
              label: XU(`creatorMonetise:sales_${aU}`),
              icon: EU,
              value: "loaded" === pU.status ? pU.data[aU].toLocaleString() : "\u2026",
              lead: cU
            }, aU)
          }))
        }), "error" === pU.status && (0, PU.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: XU("creatorMonetise:salesFailed")
        }), null !== EU && (0, PU.jsxs)(PU.Fragment, {
          children: [(0, PU.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: sp.map((UU => {
              let {
                id: pU,
                icon: aU,
                lead: cU
              } = UU;
              return (0, PU.jsx)(hp, {
                label: XU(`creatorMonetise:earningsPerPlayer_${pU}`),
                icon: aU,
                value: (0, dp.k)(EU[pU]),
                lead: cU
              }, pU)
            }))
          }), (0, PU.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: XU("creatorMonetise:earningsPerPlayerNote", {
              days: cp.sb
            })
          })]
        }), null === EU && (0, PU.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: XU("creatorMonetise:earningsPerPlayerNone", {
            days: cp.sb
          })
        })]
      }) : null
    }
    const vp = [];

    function Ap(UU) {
      let {
        status: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)(), [XU, HU] = (0, EU.useState)(!1), sU = (0, OU.p)(), AU = (0, nU.u)(pU, !sU).canAccept, MU = (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsx)(dU.d, {
          name: nU.r.icon
        }), aU(nU.r.labelKey)]
      });
      return (0, PU.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, PU.jsx)("p", {
          children: aU(null !== pU.agreement ? "creatorMonetise:reacceptLine" : nU.r.lineKey)
        }), AU && (0, PU.jsx)(hU.j, {
          onClick: () => {
            HU(!0)
          },
          children: MU
        }), !AU && !sU && (0, PU.jsx)(hU.j, {
          to: DU.A.monetise,
          children: MU
        }), sU && (0, PU.jsx)(hU.j, {
          disabled: !0,
          children: MU
        }), XU && (0, PU.jsx)(vU.b, {
          close: () => {
            HU(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function np(UU) {
      let {
        schematicId: pU,
        gameName: aU,
        published: sU,
        earnings: hU,
        isOwner: DU,
        isDeveloper: vU,
        load: AU
      } = UU;
      const {
        t: nU
      } = (0, cU.J)(), {
        state: MU,
        onProduct: KU,
        onDeleted: VU
      } = AU, bU = (0, mU.Q)(pU), CU = (0, EU.useMemo)((() => "loaded" === bU.status ? new Map(bU.data.bySku.map((UU => {
        let {
          sku: pU,
          count: aU
        } = UU;
        return [pU, aU]
      }))) : null), [bU]), rU = (0, XU.c)(), TU = "loaded" === MU.status ? MU.data.products : vp, fU = (0, EU.useMemo)((() => ({
        schematicId: pU,
        name: aU,
        published: sU,
        products: TU
      })), [pU, aU, sU, TU]);
      if ("loading" === MU.status) return (0, PU.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, PU.jsx)(HU.c, {})
      });
      if ("error" === MU.status) return (0, PU.jsx)("div", {
        className: "StudioPageMessage",
        children: nU("creatorMonetise:productsFailed")
      });
      const WU = TU.some((UU => "approved" === UU.status)),
        qU = vU && !DU && TU.some((UU => (0, gU.i)(UU)));
      return (0, PU.jsxs)(PU.Fragment, {
        children: [qU && (0, PU.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: nU("creatorMonetise:devOnly")
        }), WU && !sU && (0, PU.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, PU.jsx)(dU.d, {
            name: "lock"
          }), nU("creatorMonetise:gameUnpublished")]
        }), (0, PU.jsx)(Dp, {
          state: bU,
          hasApproved: WU,
          earnings: hU
        }), (0, PU.jsx)(Ep, {
          kind: "product",
          game: fU,
          countBySku: CU,
          assets: rU,
          canEdit: DU,
          isDeveloper: vU,
          onProduct: KU,
          onDeleted: VU
        }), (0, PU.jsx)(Ep, {
          kind: "membership",
          game: fU,
          countBySku: CU,
          assets: rU,
          canEdit: DU,
          isDeveloper: vU,
          onProduct: KU,
          onDeleted: VU
        }), vU && !DU && (0, PU.jsxs)("div", {
          className: "StudioGameMonetiseCreatorLinks",
          children: [(0, PU.jsx)(Mp, {
            ownerDbId: MU.data.ownerDbId
          }), (0, PU.jsx)(OU.h, {
            to: (0, iU.f)(pU, !0)
          })]
        })]
      })
    }

    function Mp(UU) {
      let {
        ownerDbId: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)();
      return (0, PU.jsxs)(sU.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, iU.d)(pU),
        children: [aU("creatorMonetise:creatorDashboard"), (0, PU.jsx)(dU.d, {
          name: "arrow-right"
        })]
      })
    }

    function Kp(UU) {
      return (0, PU.jsx)(np, {
        ...UU,
        load: (0, mU.I)(UU.schematicId)
      })
    }

    function Vp(UU) {
      let {
        isDeveloper: pU,
        viewed: aU,
        ...EU
      } = UU;
      const {
        t: XU
      } = (0, cU.J)(), dU = (0, nU.w)(null === aU || void 0 === aU ? void 0 : aU.owner, {
        refresh: !0
      });
      if ("loading" === dU.kind) return (0, PU.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, PU.jsx)(HU.c, {})
      });
      if ("error" === dU.kind) return (0, PU.jsx)("div", {
        className: "StudioPageMessage",
        children: XU("creatorMonetise:failedToLoad")
      });
      const {
        tab: sU
      } = dU.status;
      return (0, PU.jsxs)(PU.Fragment, {
        children: ["monetiseManage" === sU && void 0 === aU && (0, PU.jsx)(Kp, {
          ...EU,
          isOwner: !0,
          isDeveloper: pU
        }), "monetiseManage" === sU && void 0 !== aU && (0, PU.jsx)(np, {
          ...EU,
          isOwner: !0,
          isDeveloper: pU,
          load: aU.load
        }), "monetiseRevoked" === sU && (0, PU.jsx)(AU.d, {
          status: dU.status
        }), "monetiseOnboarding" === sU && (0, PU.jsx)(Ap, {
          status: dU.status
        })]
      })
    }

    function bp(UU) {
      let {
        onOwnerKnown: pU,
        ...aU
      } = UU;
      const {
        t: XU
      } = (0, cU.J)(), dU = (0, mU.I)(aU.schematicId), sU = "loaded" === dU.state.status ? dU.state.data.ownerDbId : null;
      return (0, EU.useEffect)((() => {
        null !== sU && (null === pU || void 0 === pU || pU(sU))
      }), [sU, pU]), "loading" === dU.state.status ? (0, PU.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, PU.jsx)(HU.c, {})
      }) : "error" === dU.state.status ? (0, PU.jsx)("div", {
        className: "StudioPageMessage",
        children: XU("creatorMonetise:productsFailed")
      }) : (0, PU.jsx)(Vp, {
        ...aU,
        isDeveloper: !1,
        viewed: {
          owner: dU.state.data.ownerDbId,
          load: dU
        }
      })
    }

    function Cp(UU) {
      let {
        isOwner: pU,
        isDeveloper: aU,
        onOwnerKnown: EU,
        ...cU
      } = UU;
      const XU = (0, OU.p)();
      return (0, PU.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [XU && (0, PU.jsx)(bp, {
          ...cU,
          onOwnerKnown: EU
        }), !XU && pU && (0, PU.jsx)(Vp, {
          ...cU,
          isDeveloper: aU
        }), !XU && !pU && (0, PU.jsx)(Kp, {
          ...cU,
          isOwner: !1,
          isDeveloper: aU
        })]
      })
    }
  },
  10514: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => vU,
      g: () => DU,
      k: () => hU
    });
    var EU = aU(10506),
      cU = aU(768),
      XU = aU(1609),
      dU = aU(5038),
      HU = aU(1906),
      sU = aU(1455);

    function hU(UU) {
      const pU = (0, EU.c)(UU);
      return 0 === pU ? (0, cU.H)(Math.round(UU)) : UU.toLocaleString(void 0, {
        minimumFractionDigits: pU,
        maximumFractionDigits: pU
      })
    }
    const DU = [{
      id: "superGems",
      icon: (0, sU.jsx)(dU.n, {})
    }, {
      id: "memberCores",
      icon: (0, sU.jsx)(dU.f, {})
    }];

    function vU(UU) {
      let {
        earnings: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)();
      return null === pU ? (0, sU.jsx)("td", {
        children: "-"
      }) : (0, sU.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, sU.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: hU(pU.total)
        }), (0, sU.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: DU.map((UU => {
            let {
              id: EU,
              icon: cU
            } = UU;
            const XU = aU(`creatorMonetise:earningsPerPlayer_${EU}`),
              dU = hU(pU[EU]);
            return (0, sU.jsx)(HU.g, {
              tooltipInner: XU,
              hoverOnly: !0,
              children: (0, sU.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${XU}: ${dU}`,
                children: [cU, dU]
              })
            }, EU)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);