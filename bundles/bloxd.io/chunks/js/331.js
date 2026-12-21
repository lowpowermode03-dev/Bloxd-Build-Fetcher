export const id = 331;
export const ids = [331];
export const modules = {
  43471: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => Lm
    });
    XE(7955), XE(9659), XE(9642);
    var uE = XE(86),
      OE = XE(1530),
      pE = XE(7869),
      lE = XE(1897),
      UE = XE(2001),
      DE = XE(2050),
      qE = XE(1991),
      CE = XE(2071),
      IE = XE(9657),
      cE = XE(7944),
      LE = XE(9674),
      ME = XE(1607),
      eE = XE(1859),
      AE = XE(1441),
      PE = XE(1392),
      oE = XE.n(PE),
      JE = XE(9682),
      TE = XE(5044),
      yE = XE(2306),
      bE = XE(7216),
      HE = XE(9868),
      hE = XE(9691);
    const jE = 120;

    function zE(EE) {
      return EE.replace(/-/g, " ")
    }

    function QE(EE, mE) {
      const XE = [
        [],
        [],
        []
      ];
      for (const uE of EE) {
        const EE = zE(uE.toLowerCase()),
          OE = EE.indexOf(mE); - 1 !== OE && XE[EE === mE ? 0 : 0 === OE || " " === EE[OE - 1] ? 1 : 2].push(uE)
      }
      return XE
    }
    var SE = XE(1412);
    const iE = 40,
      sE = (0, uE.memo)((function(EE) {
        let {
          name: mE,
          assets: XE,
          picked: uE,
          onPick: OE
        } = EE;
        const pE = (0, JE.k)(mE) ? zE(mE) : mE;
        return (0, SE.jsx)("button", {
          type: "button",
          className: oE()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: uE
          }),
          title: pE,
          "aria-label": pE,
          "aria-pressed": uE,
          onClick: () => {
            OE(mE)
          },
          children: (0, SE.jsx)(HE.c, {
            name: mE,
            assets: XE
          })
        })
      }));

    function RE(EE) {
      let {
        names: mE,
        assets: XE,
        picked: uE,
        onPick: OE
      } = EE;
      const pE = (0, bE.c)();
      return (0, SE.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (pE ? mE : mE.slice(0, iE)).map((EE => (0, SE.jsx)(sE, {
          name: EE,
          assets: XE,
          picked: EE === uE,
          onPick: OE
        }, EE)))
      })
    }

    function BE(EE) {
      let {
        picked: mE,
        assets: XE,
        onPick: pE
      } = EE;
      const {
        t: lE
      } = (0, OE.F)(), [UE, DE] = (0, uE.useState)((() => (0, JE.k)(mE) ? "symbols" : "items")), [qE, CE] = (0, uE.useState)(""), IE = function(EE) {
        return zE(EE.toLowerCase()).replace(/\s+/g, " ").trim()
      }(qE), cE = "" !== IE, {
        shown: LE,
        total: ME
      } = (0, uE.useMemo)((() => function(EE, mE) {
        if ("" === mE) {
          const mE = "items" === EE ? (0, JE.b)() : hE.f;
          return {
            shown: "items" === EE ? mE.slice(0, jE) : mE,
            total: mE.length
          }
        }
        const XE = QE((0, JE.b)(), mE),
          uE = QE(hE.f, mE),
          OE = [];
        let pE = jE;
        for (let lE = 0; lE < XE.length; lE++) {
          const EE = XE[lE].slice(0, pE);
          pE -= EE.length, OE.push(...uE[lE], ...EE)
        }
        return {
          shown: OE,
          total: XE.flat().length + uE.flat().length
        }
      }(UE, IE)), [UE, IE]), eE = (0, uE.useMemo)((() => [{
        value: "items",
        label: lE("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: lE("creatorMonetise:iconKind_symbols")
      }]), [lE]);
      return (0, SE.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, SE.jsx)(yE.e, {
          className: "CreatorProductIconSearch",
          placeholderText: lE("creatorMonetise:iconSearch"),
          ariaLabel: lE("creatorMonetise:iconSearch"),
          onValueChange: CE,
          enterKeyHint: "search",
          passEscape: !0
        }), !cE && (0, SE.jsx)(TE.c, {
          className: "CreatorProductIconKind",
          options: eE,
          value: UE,
          onChange: DE,
          ariaLabel: lE("creatorMonetise:iconKindLabel")
        }), 0 === ME && (0, SE.jsx)("div", {
          className: "CreatorProductIconNote",
          children: lE("creatorMonetise:iconNone")
        }), (0, SE.jsx)(RE, {
          names: LE,
          assets: XE,
          picked: mE,
          onPick: pE
        }, cE ? `search:${IE}` : UE), LE.length < ME && (0, SE.jsx)("div", {
          className: "CreatorProductIconNote",
          children: lE(cE ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: LE.length,
            total: ME.toLocaleString()
          })
        })]
      })
    }
    var fE = XE(9678),
      KE = XE(7996),
      gE = XE(791),
      WE = XE(4171),
      xE = XE(5388),
      NE = XE(5421);

    function FE(EE) {
      let {
        code: mE
      } = EE;
      const {
        t: XE
      } = (0, OE.F)(), [pE, UE] = (0, NE.k)(), DE = (0, uE.useRef)(null), qE = XE(pE ? "general:copied" : "general:copy");
      return (0, SE.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, SE.jsx)("pre", {
          ref: DE,
          className: "CodeSnippetText",
          children: mE
        }), (0, SE.jsx)("button", {
          type: "button",
          className: oE()("CodeSnippetCopy", {
            CodeSnippetCopied: pE
          }),
          title: qE,
          "aria-label": qE,
          onClick: () => {
            (0, xE.e)(mE).then(UE, (EE => {
              console.error("Failed to copy a code snippet", EE), document.getSelection().selectAllChildren(DE.current)
            }))
          },
          children: (0, SE.jsx)(lE.d, {
            name: pE ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var wE = XE(9847);
    const GE = {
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

    function vE(EE, mE, XE) {
      const uE = JSON.stringify(mE),
        {
          promptMethod: OE,
          callback: pE,
          idParam: lE
        } = GE[EE];
      return [`// ${XE.prompt}`, `// ${OE}(playerId, ${uE})`, "", pE, `\tif (${lE} === ${uE}) {`, `\t\t// ${XE.grant}`, "\t}", "}"].join("\n")
    }

    function nE(EE) {
      let {
        kind: mE,
        sku: XE
      } = EE;
      const {
        t: uE
      } = (0, OE.F)();
      return (0, SE.jsxs)(SE.Fragment, {
        children: [(0, SE.jsx)(FE, {
          code: vE(mE, XE, {
            prompt: uE(`creatorMonetise:codePrompt_${mE}`),
            grant: uE(`creatorMonetise:codeGrant_${mE}`)
          })
        }), (0, SE.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: wE.e,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: EE => {
            (0, WE.f)(EE, `${gE.c}${wE.e}`)
          },
          children: [uE("creatorMonetise:codeExample"), (0, SE.jsx)(lE.d, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var VE = XE(9884),
      YE = XE(9876);

    function kE(EE) {
      let {
        kind: mE,
        product: XE,
        form: pE,
        assets: UE,
        skuFollowsName: DE,
        showCode: CE,
        problemOf: IE,
        update: cE,
        showProblem: ME,
        onSkuTyped: eE,
        onPickIcon: AE
      } = EE;
      const {
        t: PE
      } = (0, OE.F)(), oE = (0, uE.useRef)(null), JE = null === XE, TE = "membership" === mE && null != (null === XE || void 0 === XE ? void 0 : XE.live), bE = IE("icon");
      return (0, SE.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== XE && (0, SE.jsx)(VE.i, {
          product: XE
        }), (0, SE.jsxs)("div", {
          className: "CreatorProductEditorTop",
          children: [(0, SE.jsxs)(qE.V, {
            className: "CreatorProductEditorIcon",
            ariaLabel: PE("creatorMonetise:iconChange"),
            onClick: AE,
            children: [(0, SE.jsx)(HE.c, {
              name: pE.icon,
              assets: UE
            }), (0, SE.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, SE.jsx)(lE.d, {
                name: "pen"
              })
            })]
          }), (0, SE.jsx)(KE.d, {
            label: PE("creatorMonetise:nameLabel"),
            problem: IE("name"),
            children: (0, SE.jsx)(yE.e, {
              className: "CreatorProductEditorInput",
              defaultValue: pE.name,
              maxLength: LE.n,
              placeholderText: PE(`creatorMonetise:namePlaceholder_${mE}`),
              onValueChange: EE => {
                if (!DE) return void cE({
                  name: EE
                });
                const mE = (0, fE.o)(EE);
                oE.current && (oE.current.value = mE), cE({
                  name: EE,
                  sku: mE
                })
              },
              onBlur: () => {
                ME("name")
              }
            })
          })]
        }), null !== bE && (0, SE.jsx)(KE.d, {
          problem: bE
        }), (0, SE.jsx)(KE.d, {
          label: PE(`creatorMonetise:descriptionLabel_${mE}`),
          caption: pE.description.length >= .75 * LE.e ? `${pE.description.length} / ${LE.e}` : void 0,
          problem: IE("description"),
          children: (0, SE.jsx)(yE.e, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: pE.description,
            maxLength: LE.e,
            placeholderText: PE(`creatorMonetise:descriptionPlaceholder_${mE}`),
            onValueChange: EE => {
              cE({
                description: EE
              })
            },
            onBlur: () => {
              ME("description")
            }
          })
        }), (0, SE.jsx)(rE, {
          kind: mE,
          price: pE.price,
          locked: TE,
          problem: IE("price"),
          onChange: EE => {
            cE({
              price: EE
            })
          },
          onBlur: () => {
            ME("price")
          }
        }), (0, SE.jsxs)(KE.d, {
          label: PE("creatorMonetise:skuLabel"),
          caption: JE ? PE("creatorMonetise:skuHint") : void 0,
          problem: IE("sku"),
          children: [JE && (0, SE.jsx)(yE.e, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: oE,
            defaultValue: pE.sku,
            maxLength: LE.s,
            placeholderText: "membership" === mE ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: EE => {
              eE(), cE({
                sku: EE
              })
            },
            onBlur: () => {
              ME("sku")
            }
          }), !JE && (0, SE.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: pE.sku
          })]
        }), CE && (0, SE.jsx)(KE.d, {
          label: PE("creatorMonetise:codeLabel"),
          children: (0, SE.jsx)(nE, {
            kind: mE,
            sku: pE.sku
          })
        })]
      })
    }

    function rE(EE) {
      let {
        kind: mE,
        price: XE,
        locked: uE,
        problem: pE,
        onChange: lE,
        onBlur: UE
      } = EE;
      const {
        t: DE
      } = (0, OE.F)();
      return (0, SE.jsx)(KE.d, {
        label: DE(`creatorMonetise:priceLabel_${mE}`),
        caption: DE(uE ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${mE}`, fE.h),
        problem: pE,
        children: (0, SE.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, SE.jsx)(YE.b, {
            kind: mE
          }), uE && (0, SE.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: XE
          }), !uE && (0, SE.jsx)(yE.e, {
            className: "CreatorProductEditorInput",
            defaultValue: XE,
            inputMode: "numeric",
            maxLength: LE.p[mE].max.toLocaleString("en").length + 1,
            ariaLabel: DE(`creatorMonetise:priceLabel_${mE}`),
            onValueChange: lE,
            onBlur: UE
          })]
        })
      })
    }
    var ZE = XE(9858),
      dE = XE(9664);

    function aE(EE) {
      let {
        kind: mE,
        game: XE,
        product: pE,
        assets: lE,
        onSaved: UE,
        close: DE
      } = EE;
      const {
        t: qE
      } = (0, OE.F)(), {
        userContext: CE
      } = (0, AE.d)(), IE = null === pE, [cE, LE] = (0, uE.useState)((() => null === pE ? (0, fE.v)(mE) : (0, fE.d)(pE))), [ME, PE] = (0, uE.useState)(new Set), [oE, JE] = (0, uE.useState)(!1), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(!1), [hE, jE] = (0, uE.useState)(!1), [zE, QE] = (0, uE.useState)(null), iE = (0, fE.j)(mE, cE, IE ? XE.products : null), sE = Object.keys(iE).length > 0, RE = (0, fE.t)(pE, cE), KE = EE => {
        QE(null), LE((mE => ({
          ...mE,
          ...EE
        })))
      }, gE = EE => {
        UE(EE), DE()
      }, WE = EE => {
        jE(!0), QE(null), EE.then((EE => {
          let {
            product: mE,
            problemKey: XE
          } = EE;
          null !== XE || null === mE ? (null !== mE && UE(mE), HE(!1), QE({
            field: null,
            key: null !== XE && void 0 !== XE ? XE : "creatorMonetise:saveFailed"
          }), jE(!1)) : gE(mE)
        }))
      }, xE = null !== zE && null === zE.field && (0, SE.jsx)("div", {
        className: "CreatorProductEditorAnswer",
        children: qE(zE.key, fE.h)
      }), NE = (0, SE.jsxs)(SE.Fragment, {
        children: [xE, null !== pE && !TE && (0, SE.jsx)(ZE.e, {
          product: pE,
          disabled: hE,
          asDeveloper: !1,
          askStop: () => {
            QE(null), HE(!0)
          },
          act: WE
        })]
      }), FE = `creatorMonetise:${IE?"add":"edit"}Title_${mE}`;
      return bE && null !== pE ? (0, SE.jsx)(ZE.h, {
        product: pE,
        saving: hE,
        answer: xE,
        act: WE,
        onKeep: () => {
          HE(!1)
        }
      }) : (0, SE.jsxs)(eE.i, {
        close: DE,
        className: "CreatorProductEditor",
        title: TE ? "creatorMonetise:iconTitle" : FE,
        padStartsOn: "content",
        confirm: TE ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: RE || hE,
          loading: hE,
          onClick: () => {
            sE ? PE(new Set(Object.keys(iE))) : (jE(!0), QE(null), (0, dE.k)(CE, {
              schematicId: XE.schematicId,
              sku: cE.sku,
              kind: mE,
              listing: (0, fE.k)(cE),
              ...null === pE ? {} : {
                expectedVersion: pE.version
              }
            }).then((EE => {
              if ("saved" !== EE.outcome) {
                if ("conflict" === EE.outcome && null !== EE.product) {
                  if (EE.product.kind === mE && (0, fE.t)(EE.product, cE)) return void gE(EE.product);
                  UE(EE.product)
                }
                QE((0, fE.s)(EE, IE)), jE(!1)
              } else gE(EE.product)
            })).catch((EE => {
              console.error("Failed to save a creator product", EE), QE({
                field: null,
                key: "creatorMonetise:saveFailed"
              }), jE(!1)
            })))
          }
        },
        cancel: TE ? {
          text: "general:back",
          onClick: () => {
            yE(!1)
          }
        } : {
          text: "general:cancel",
          onClick: DE
        },
        footer: NE,
        children: [TE && (0, SE.jsx)(BE, {
          picked: cE.icon,
          assets: lE,
          onPick: EE => {
            KE({
              icon: EE
            }), yE(!1)
          }
        }), !TE && (0, SE.jsx)(kE, {
          kind: mE,
          product: pE,
          form: cE,
          assets: lE,
          skuFollowsName: IE && !oE,
          showCode: void 0 === iE.sku,
          problemOf: EE => {
            if ((null === zE || void 0 === zE ? void 0 : zE.field) === EE) return qE(zE.key, fE.h);
            const mE = ME.has(EE) ? iE[EE] : void 0;
            return void 0 === mE ? null : qE(mE, fE.h)
          },
          update: KE,
          showProblem: EE => {
            PE((mE => new Set([...mE, EE])))
          },
          onSkuTyped: () => {
            JE(!0)
          },
          onPickIcon: () => {
            yE(!0)
          }
        })]
      })
    }
    var tE = XE(9888),
      Em = XE(9855);
    const mm = ["emptyStepAdd", "emptyStepReview", "emptyStepSell"];

    function Xm(EE) {
      let {
        kind: mE,
        canEdit: XE,
        pW: uE
      } = EE;
      const {
        t: pE
      } = (0, OE.F)();
      return XE ? (0, SE.jsxs)(ME.e, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, SE.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: mm.map(((EE, XE) => (0, SE.jsxs)("li", {
            children: [(0, SE.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: XE + 1
            }), pE(`creatorMonetise:${EE}_${mE}`)]
          }, EE)))
        }), (0, SE.jsxs)(qE.o, {
          className: "CreatorProductEmptyAdd",
          onClick: uE,
          children: [(0, SE.jsx)(lE.d, {
            name: "plus"
          }), pE(`creatorMonetise:addFirst_${mE}`)]
        })]
      }) : (0, SE.jsx)("div", {
        className: "StudioMonetiseSectionNone",
        children: pE(`creatorMonetise:none_${mE}`)
      })
    }

    function um(EE) {
      var mE;
      let {
        kind: XE,
        game: pE,
        assets: UE,
        canEdit: DE,
        isDeveloper: CE,
        onProduct: IE
      } = EE;
      const {
        t: cE
      } = (0, OE.F)(), [eE, AE] = (0, uE.useState)(void 0), PE = (0, uE.useMemo)((() => (0, tE.g)(pE.products.filter((EE => EE.kind === XE)))), [pE.products, XE]), oE = PE.filter((EE => "approved" === EE.status || "pendingReview" === EE.status)).length >= LE.j[XE], JE = (0, uE.useCallback)((EE => {
        AE(EE)
      }), []), TE = (0, uE.useCallback)((() => {
        AE(null)
      }), []), yE = (0, uE.useCallback)((() => {
        AE(void 0)
      }), []), bE = void 0 === eE || null === eE ? null : null !== (mE = PE.find((EE => EE.sku === eE))) && void 0 !== mE ? mE : null;
      return (0, SE.jsxs)(ME.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection",
        children: [(0, SE.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, SE.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, SE.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, SE.jsx)(YE.b, {
                kind: XE
              }), cE(`creatorMonetise:${XE}sTitle`)]
            }), 0 === PE.length && (0, SE.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: cE(`creatorMonetise:${XE}sBody`)
            })]
          }), DE && PE.length > 0 && (0, SE.jsxs)(qE.f, {
            className: "CreatorProductListAdd",
            disabled: oE,
            onClick: TE,
            children: [(0, SE.jsx)(lE.d, {
              name: "plus"
            }), cE(`creatorMonetise:add_${XE}`)]
          })]
        }), DE && oE && (0, SE.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: cE(`creatorMonetise:full_${XE}`, {
            count: LE.j[XE]
          })
        }), 0 === PE.length && (0, SE.jsx)(Xm, {
          kind: XE,
          canEdit: DE,
          pW: TE
        }), PE.length > 0 && (0, SE.jsx)("ul", {
          className: "CreatorProductRows",
          children: PE.map((EE => (0, SE.jsx)(Em.d, {
            product: EE,
            assets: UE,
            isDeveloper: CE,
            onEdit: DE ? JE : void 0,
            onProduct: IE
          }, EE.sku)))
        }), void 0 !== eE && (null === eE || null !== bE) && (0, SE.jsx)(aE, {
          kind: XE,
          game: pE,
          product: bE,
          assets: UE,
          onSaved: IE,
          close: yE
        })]
      })
    }
    var Om = XE(4216),
      pm = XE(9510);
    const lm = [{
      id: "gemsAvailable",
      icon: (0, SE.jsx)(Om.g, {}),
      lead: !0
    }, {
      id: "members",
      icon: (0, SE.jsx)(lE.d, {
        name: "user-group"
      })
    }, {
      id: "coresDelegated",
      icon: (0, SE.jsx)(Om.d, {})
    }];

    function Um(EE) {
      let {
        schematicId: mE,
        hasApproved: XE
      } = EE;
      const {
        t: uE
      } = (0, OE.F)(), {
        userContext: pE,
        isUserContextUpdating: UE
      } = (0, AE.d)(), DE = (0, pm.d)((async () => {
        const EE = await (0, dE.e)(pE, mE);
        if ("ok" !== EE.outcome) throw new Error(`Creator sales summary answered ${EE.outcome}`);
        return EE.summary
      }), [pE, mE], !UE, "Failed to load creator sales"), qE = "loaded" === DE.status && Object.values(DE.data).some((EE => EE > 0));
      return XE || qE || "error" === DE.status ? (0, SE.jsxs)(ME.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, SE.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, SE.jsx)(lE.d, {
            name: "coins"
          }), uE("creatorMonetise:salesTitle")]
        }), (0, SE.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: lm.map((EE => {
            let {
              id: mE,
              icon: XE,
              lead: OE
            } = EE;
            return (0, SE.jsxs)(ME.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: oE()("StudioMonetiseSalesStat", {
                StudioMonetiseSalesStatLead: OE
              }),
              children: [(0, SE.jsxs)("span", {
                className: "StudioMonetiseSalesStatLabel",
                children: [XE, uE(`creatorMonetise:sales_${mE}`)]
              }), (0, SE.jsx)("span", {
                className: "StudioMonetiseSalesStatValue",
                children: "loaded" === DE.status ? DE.data[mE].toLocaleString() : "\u2026"
              }), OE && "loaded" === DE.status && DE.data.gemsPending > 0 && (0, SE.jsx)("span", {
                className: "StudioMonetiseSalesStatMore",
                children: uE("creatorMonetise:salesPending", {
                  amount: DE.data.gemsPending.toLocaleString()
                })
              })]
            }, mE)
          }))
        }), "error" === DE.status && (0, SE.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: uE("creatorMonetise:salesFailed")
        })]
      }) : null
    }
    const Dm = [];

    function qm() {
      const {
        t: EE
      } = (0, OE.F)();
      return (0, SE.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, SE.jsx)("p", {
          children: EE("creatorMonetise:enableLine")
        }), (0, SE.jsxs)(qE.o, {
          to: CE.y.monetise,
          children: [(0, SE.jsx)(lE.d, {
            name: "sparkle"
          }), EE("creatorMonetise:enableButton")]
        })]
      })
    }

    function Cm(EE) {
      let {
        schematicId: mE,
        gameName: XE,
        published: DE,
        isOwner: qE,
        isDeveloper: CE
      } = EE;
      const {
        t: IE
      } = (0, OE.F)(), {
        state: cE,
        onProduct: LE
      } = (0, dE.n)(mE), ME = (0, pE.d)(), eE = "loaded" === cE.status ? cE.data.products : Dm, AE = (0, uE.useMemo)((() => ({
        schematicId: mE,
        name: XE,
        published: DE,
        products: eE
      })), [mE, XE, DE, eE]);
      if ("loading" === cE.status) return (0, SE.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, SE.jsx)(UE.b, {})
      });
      if ("error" === cE.status) return (0, SE.jsx)("div", {
        className: "StudioPageMessage",
        children: IE("creatorMonetise:productsFailed")
      });
      const PE = eE.some((EE => "approved" === EE.status)),
        oE = CE && !qE && eE.some((EE => (0, tE.f)(EE, !0)));
      return (0, SE.jsxs)(SE.Fragment, {
        children: [oE && (0, SE.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: IE("creatorMonetise:devOnly")
        }), PE && !DE && (0, SE.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, SE.jsx)(lE.d, {
            name: "lock"
          }), IE("creatorMonetise:gameUnpublished")]
        }), (0, SE.jsx)(Um, {
          schematicId: mE,
          hasApproved: PE
        }), (0, SE.jsx)(um, {
          kind: "product",
          game: AE,
          assets: ME,
          canEdit: qE,
          isDeveloper: CE,
          onProduct: LE
        }), (0, SE.jsx)(um, {
          kind: "membership",
          game: AE,
          assets: ME,
          canEdit: qE,
          isDeveloper: CE,
          onProduct: LE
        }), CE && !qE && (0, SE.jsx)(Im, {
          ownerDbId: cE.data.ownerDbId
        })]
      })
    }

    function Im(EE) {
      let {
        ownerDbId: mE
      } = EE;
      const {
        t: XE
      } = (0, OE.F)();
      return (0, SE.jsxs)(DE.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, wE.b)(mE),
        children: [XE("creatorMonetise:creatorDashboard"), (0, SE.jsx)(lE.d, {
          name: "arrow-right"
        })]
      })
    }

    function cm(EE) {
      let {
        isDeveloper: mE,
        ...XE
      } = EE;
      const {
        t: uE
      } = (0, OE.F)(), pE = (0, cE.o)();
      if ("loading" === pE.kind) return (0, SE.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, SE.jsx)(UE.b, {})
      });
      if ("error" === pE.kind) return (0, SE.jsx)("div", {
        className: "StudioPageMessage",
        children: uE("creatorMonetise:failedToLoad")
      });
      const {
        tab: lE
      } = pE.status;
      return (0, SE.jsxs)(SE.Fragment, {
        children: ["monetiseManage" === lE && (0, SE.jsx)(Cm, {
          ...XE,
          isOwner: !0,
          isDeveloper: mE
        }), "monetiseRevoked" === lE && (0, SE.jsx)(IE.b, {
          status: pE.status
        }), "monetiseOnboarding" === lE && (0, SE.jsx)(qm, {}), null === lE && (0, SE.jsx)("div", {
          className: "StudioPageMessage",
          children: uE("creatorMonetise:notOpenYet")
        })]
      })
    }

    function Lm(EE) {
      let {
        isOwner: mE,
        isDeveloper: XE,
        ...uE
      } = EE;
      return (0, SE.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [mE && (0, SE.jsx)(cm, {
          ...uE,
          isDeveloper: XE
        }), !mE && (0, SE.jsx)(Cm, {
          ...uE,
          isOwner: !1,
          isDeveloper: XE
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);