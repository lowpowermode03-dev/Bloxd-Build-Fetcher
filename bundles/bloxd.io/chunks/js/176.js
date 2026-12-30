export const id = 176;
export const ids = [176];
export const modules = {
  44658: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => eE
    });
    aD(8675), aD(10411), aD(10416);
    var cD = aD(70),
      mD = aD(1522),
      kD = aD(8598),
      TD = aD(1911),
      vD = aD(2025),
      nD = aD(2079),
      sD = aD(2012),
      ID = aD(2108),
      uD = aD(10441),
      yD = aD(10447),
      SD = aD(7997),
      CD = aD(10471),
      FD = aD(1583),
      jD = aD(1877),
      VD = aD(1454),
      eD = aD(905),
      bD = aD(1399),
      WD = aD.n(bD),
      wD = aD(10489),
      MD = aD(5867),
      AD = aD(2361),
      PD = aD(7871),
      ND = aD(10706),
      GD = aD(10484),
      tD = aD(1435);
    const KD = 40,
      HD = (0, cD.memo)((function(DD) {
        let {
          name: ED,
          assets: aD,
          picked: cD,
          onPick: mD
        } = DD;
        const kD = (0, wD.j)(ED) ? (0, GD.l)(ED) : ED;
        return (0, tD.jsx)("button", {
          type: "button",
          className: WD()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: cD
          }),
          title: kD,
          "aria-label": kD,
          "aria-pressed": cD,
          onClick: () => {
            mD(ED)
          },
          children: (0, tD.jsx)(ND.e, {
            name: ED,
            assets: aD
          })
        })
      }));

    function QD(DD) {
      let {
        names: ED,
        assets: aD,
        picked: cD,
        onPick: mD
      } = DD;
      const kD = (0, PD.d)();
      return (0, tD.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (kD ? ED : ED.slice(0, KD)).map((DD => (0, tD.jsx)(HD, {
          name: DD,
          assets: aD,
          picked: DD === cD,
          onPick: mD
        }, DD)))
      })
    }

    function rD(DD) {
      let {
        picked: ED,
        assets: aD,
        onPick: kD
      } = DD;
      const {
        t: TD
      } = (0, mD.H)(), [vD, nD] = (0, cD.useState)((() => (0, wD.j)(ED) ? "symbols" : "items")), [sD, ID] = (0, cD.useState)(""), uD = (0, GD.m)(sD), yD = "" !== uD, {
        shown: SD,
        total: CD
      } = (0, cD.useMemo)((() => (0, GD.e)(vD, uD)), [vD, uD]), FD = (0, cD.useMemo)((() => [{
        value: "items",
        label: TD("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: TD("creatorMonetise:iconKind_symbols")
      }]), [TD]);
      return (0, tD.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, tD.jsx)(AD.c, {
          className: "CreatorProductIconSearch",
          placeholderText: TD("creatorMonetise:iconSearch"),
          ariaLabel: TD("creatorMonetise:iconSearch"),
          onValueChange: ID,
          enterKeyHint: "search",
          passEscape: !0
        }), !yD && (0, tD.jsx)(MD.c, {
          className: "CreatorProductIconKind",
          options: FD,
          value: vD,
          onChange: nD,
          ariaLabel: TD("creatorMonetise:iconKindLabel")
        }), 0 === CD && (0, tD.jsx)("div", {
          className: "CreatorProductIconNote",
          children: TD("creatorMonetise:iconNone")
        }), (0, tD.jsx)(QD, {
          names: SD,
          assets: aD,
          picked: ED,
          onPick: kD
        }, yD ? `search:${uD}` : vD), SD.length < CD && (0, tD.jsx)("div", {
          className: "CreatorProductIconNote",
          children: TD(yD ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: SD.length,
            total: CD.toLocaleString()
          })
        })]
      })
    }
    var qD = aD(10480),
      BD = aD(8710),
      JD = aD(730),
      RD = aD(4865),
      XD = aD(5024),
      oD = aD(5020);

    function LD(DD) {
      let {
        code: ED
      } = DD;
      const {
        t: aD
      } = (0, mD.H)(), [kD, vD] = (0, oD.l)(), nD = (0, cD.useRef)(null), sD = aD(kD ? "general:copied" : "general:copy");
      return (0, tD.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, tD.jsx)("pre", {
          ref: nD,
          className: "CodeSnippetText",
          children: ED
        }), (0, tD.jsx)("button", {
          type: "button",
          className: WD()("CodeSnippetCopy", {
            CodeSnippetCopied: kD
          }),
          title: sD,
          "aria-label": sD,
          onClick: () => {
            (0, XD.j)(ED).then(vD, (DD => {
              console.error("Failed to copy a code snippet", DD), document.getSelection().selectAllChildren(nD.current)
            }))
          },
          children: (0, tD.jsx)(TD.e, {
            name: kD ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var xD = aD(10413);
    const iD = {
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

    function zD(DD, ED, aD) {
      const cD = JSON.stringify(ED),
        {
          promptMethod: mD,
          callback: kD,
          idParam: TD
        } = iD[DD];
      return [`// ${aD.prompt}`, `// ${mD}(playerId, ${cD})`, "", kD, `\tif (${TD} === ${cD}) {`, `\t\t// ${aD.grant}`, "\t}", "}"].join("\n")
    }

    function fD(DD) {
      let {
        kind: ED,
        sku: aD
      } = DD;
      const {
        t: cD
      } = (0, mD.H)();
      return (0, tD.jsxs)(tD.Fragment, {
        children: [(0, tD.jsx)(LD, {
          code: zD(ED, aD, {
            prompt: cD(`creatorMonetise:codePrompt_${ED}`),
            grant: cD(`creatorMonetise:codeGrant_${ED}`)
          })
        }), (0, tD.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: xD.m,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: DD => {
            (0, RD.g)(DD, `${JD.d}${xD.m}`)
          },
          children: [cD("creatorMonetise:codeExample"), (0, tD.jsx)(TD.e, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var lD = aD(10722),
      hD = aD(10680);

    function YD(DD) {
      let {
        kind: ED,
        product: aD,
        statusAction: kD,
        form: vD,
        assets: nD,
        skuFollowsName: ID,
        iconFollowsName: uD,
        showCode: yD,
        problemOf: SD,
        update: FD,
        showProblem: jD,
        onSkuTyped: VD,
        onPickIcon: eD
      } = DD;
      const {
        t: bD
      } = (0, mD.H)(), WD = (0, cD.useRef)(null), wD = null === aD, MD = "membership" === ED && null != (null === aD || void 0 === aD ? void 0 : aD.live), PD = SD("icon");
      return (0, tD.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== aD && (0, tD.jsx)(lD.f, {
          product: aD,
          action: kD
        }), (0, tD.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, tD.jsxs)(sD.Y, {
            className: "CreatorProductEditorIcon",
            ariaLabel: bD("creatorMonetise:iconChange"),
            onClick: eD,
            children: [(0, tD.jsx)(ND.e, {
              name: vD.icon,
              assets: nD
            }), (0, tD.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, tD.jsx)(TD.e, {
                name: "pen"
              })
            })]
          }), (0, tD.jsx)(BD.e, {
            label: bD("creatorMonetise:nameLabel"),
            problem: SD("name"),
            children: (0, tD.jsx)(AD.c, {
              className: "CreatorProductEditorInput",
              defaultValue: vD.name,
              maxLength: CD.s,
              placeholderText: bD(`creatorMonetise:namePlaceholder_${ED}`),
              onValueChange: DD => {
                const aD = uD ? {
                  icon: (0, qD.n)(ED, DD)
                } : {};
                if (!ID) return void FD({
                  name: DD,
                  ...aD
                });
                const cD = (0, qD.r)(DD);
                WD.current && (WD.current.value = cD), FD({
                  name: DD,
                  ...aD,
                  sku: cD
                })
              },
              onBlur: () => {
                jD("name")
              }
            })
          })]
        }), null !== PD && (0, tD.jsx)(BD.e, {
          problem: PD
        }), (0, tD.jsx)(BD.e, {
          label: bD(`creatorMonetise:descriptionLabel_${ED}`),
          caption: vD.description.length >= .75 * CD.j ? `${vD.description.length} / ${CD.j}` : void 0,
          problem: SD("description"),
          children: (0, tD.jsx)(AD.c, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: vD.description,
            maxLength: CD.j,
            placeholderText: bD(`creatorMonetise:descriptionPlaceholder_${ED}`),
            onValueChange: DD => {
              FD({
                description: DD
              })
            },
            onBlur: () => {
              jD("description")
            }
          })
        }), (0, tD.jsx)(UD, {
          kind: ED,
          price: vD.price,
          locked: MD,
          problem: SD("price"),
          onChange: DD => {
            FD({
              price: DD
            })
          },
          onBlur: () => {
            jD("price")
          }
        }), (0, tD.jsxs)(BD.e, {
          label: bD("creatorMonetise:skuLabel"),
          caption: wD ? bD("creatorMonetise:skuHint") : void 0,
          problem: SD("sku"),
          children: [wD && (0, tD.jsx)(AD.c, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: WD,
            defaultValue: vD.sku,
            maxLength: CD.z,
            placeholderText: "membership" === ED ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: DD => {
              VD(), FD({
                sku: DD
              })
            },
            onBlur: () => {
              jD("sku")
            }
          }), !wD && (0, tD.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: vD.sku
          })]
        }), yD && (0, tD.jsx)(BD.e, {
          label: bD("creatorMonetise:codeLabel"),
          children: (0, tD.jsx)(fD, {
            kind: ED,
            sku: vD.sku
          })
        })]
      })
    }

    function UD(DD) {
      let {
        kind: ED,
        price: aD,
        locked: cD,
        problem: kD,
        onChange: TD,
        onBlur: vD
      } = DD;
      const {
        t: nD
      } = (0, mD.H)();
      return (0, tD.jsx)(BD.e, {
        label: nD(`creatorMonetise:priceLabel_${ED}`),
        caption: nD(cD ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${ED}`, qD.e),
        problem: kD,
        children: (0, tD.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, tD.jsx)(hD.e, {
            kind: ED
          }), cD && (0, tD.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: aD
          }), !cD && (0, tD.jsx)(AD.c, {
            className: "CreatorProductEditorInput",
            defaultValue: aD,
            inputMode: "numeric",
            maxLength: CD.w[ED].max.toLocaleString("en").length + 1,
            ariaLabel: nD(`creatorMonetise:priceLabel_${ED}`),
            onValueChange: TD,
            onBlur: vD
          })]
        })
      })
    }
    var pD = aD(10692),
      gD = aD(10660),
      ZD = aD(10459);

    function OD(DD) {
      let {
        kind: ED,
        game: aD,
        product: kD,
        assets: TD,
        onSaved: vD,
        close: nD
      } = DD;
      const {
        t: ID
      } = (0, mD.H)(), {
        userContext: uD
      } = (0, VD.d)(), yD = null === kD, [SD, CD] = (0, cD.useState)((() => null === kD ? (0, qD.F)(ED) : (0, qD.b)(kD))), [FD, bD] = (0, cD.useState)(new Set), [WD, wD] = (0, cD.useState)(!1), [MD, AD] = (0, cD.useState)(!1), [PD, ND] = (0, cD.useState)(!1), [KD, HD] = (0, cD.useState)(!1), [QD, BD] = (0, cD.useState)(!1), [JD, RD] = (0, cD.useState)(null);
      (0, cD.useEffect)((() => {
        if (yD) return (0, eD.f)((() => {
          (0, GD.h)()
        }))
      }), [yD]);
      const XD = (0, qD.h)(ED, SD, yD ? aD.products : null),
        oD = Object.keys(XD).length > 0,
        LD = (0, qD.x)(kD, SD),
        xD = DD => {
          RD(null), CD((ED => ({
            ...ED,
            ...DD
          })))
        },
        iD = DD => {
          vD(DD), nD()
        },
        zD = DD => {
          BD(!0), RD(null), (0, ZD.I)(uD, {
            schematicId: aD.schematicId,
            sku: SD.sku,
            kind: ED,
            listing: DD,
            ...null === kD ? {} : {
              expectedVersion: kD.version
            }
          }).then((aD => {
            if ("saved" !== aD.outcome) {
              if ("conflict" === aD.outcome && null !== aD.product) {
                if (aD.product.kind === ED && (0, qD.B)(aD.product, DD) && null === aD.product.rejectionReason) return void iD(aD.product);
                vD(aD.product)
              }
              RD((0, qD.t)(aD, yD)), BD(!1)
            } else iD(aD.product)
          })).catch((DD => {
            console.error("Failed to save a creator product", DD), RD({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), BD(!1)
          }))
        },
        fD = null === kD ? null : kD.live,
        lD = null !== kD && null !== fD && (null !== kD.draft || (0, gD.q)(kD)) && (0, tD.jsx)(sD.Y, {
          className: "CreatorProductEditorBackToLive",
          disabled: QD,
          onClick: () => {
            zD(fD)
          },
          children: ID(null === kD.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        hD = DD => {
          BD(!0), RD(null), DD.then((DD => {
            const {
              product: ED,
              problemKey: aD
            } = "deleted" in DD ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : DD;
            null !== aD || null === ED ? (null !== ED && vD(ED), HD(!1), RD({
              field: null,
              key: null !== aD && void 0 !== aD ? aD : "creatorMonetise:saveFailed"
            }), BD(!1)) : iD(ED)
          }))
        },
        UD = null !== JD && null === JD.field && (0, tD.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: ID(JD.key, qD.e)
        }),
        OD = null !== kD && (0, tD.jsxs)(tD.Fragment, {
          children: [lD, (0, tD.jsx)(pD.d, {
            product: kD,
            disabled: QD,
            asDeveloper: !1,
            askStop: () => {
              RD(null), HD(!0)
            },
            act: hD
          })]
        }),
        dD = `creatorMonetise:${yD?"add":"edit"}Title_${ED}`;
      return KD && null !== kD ? (0, tD.jsx)(pD.e, {
        product: kD,
        saving: QD,
        answer: UD,
        act: hD,
        onKeep: () => {
          HD(!1)
        }
      }) : (0, tD.jsxs)(jD.h, {
        close: nD,
        className: "CreatorProductEditor",
        title: MD ? "creatorMonetise:iconTitle" : dD,
        padStartsOn: "content",
        confirm: MD ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: LD || QD,
          loading: QD,
          onClick: () => {
            oD ? bD(new Set(Object.keys(XD))) : zD((0, qD.k)(SD))
          }
        },
        cancel: MD ? {
          text: "general:back",
          onClick: () => {
            AD(!1)
          }
        } : {
          text: "general:cancel",
          onClick: nD
        },
        footer: UD,
        children: [MD && (0, tD.jsx)(rD, {
          picked: SD.icon,
          assets: TD,
          onPick: DD => {
            xD({
              icon: DD
            }), ND(!0), AD(!1)
          }
        }), !MD && (0, tD.jsx)(YD, {
          kind: ED,
          product: kD,
          statusAction: OD,
          form: SD,
          assets: TD,
          skuFollowsName: yD && !WD,
          iconFollowsName: yD && !PD,
          showCode: void 0 === XD.sku,
          problemOf: DD => {
            if ((null === JD || void 0 === JD ? void 0 : JD.field) === DD) return ID(JD.key, qD.e);
            const ED = FD.has(DD) ? XD[DD] : void 0;
            return void 0 === ED ? null : ID(ED, qD.e)
          },
          update: xD,
          showProblem: DD => {
            bD((ED => new Set([...ED, DD])))
          },
          onSkuTyped: () => {
            wD(!0)
          },
          onPickIcon: () => {
            AD(!0)
          }
        })]
      })
    }
    var dD = aD(10404),
      DE = aD(10673);
    const EE = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function aE(DD) {
      let {
        iK: ED
      } = DD;
      const {
        t: aD
      } = (0, mD.H)(), cD = (0, dD.j)();
      return (0, tD.jsxs)(FD.c, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, tD.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: EE.map(((DD, ED) => (0, tD.jsxs)("li", {
            children: [(0, tD.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: ED + 1
            }), aD(`creatorMonetise:${DD}`)]
          }, DD)))
        }), (0, tD.jsxs)(sD.m, {
          className: "CreatorProductEmptyAdd",
          disabled: cD,
          onClick: cD ? void 0 : ED,
          children: [(0, tD.jsx)(TD.e, {
            name: "plus"
          }), aD("creatorMonetise:add_product")]
        })]
      })
    }

    function cE(DD) {
      var ED;
      let {
        kind: aD,
        game: kD,
        countBySku: vD,
        assets: nD,
        canEdit: ID,
        isDeveloper: uD,
        onProduct: yD,
        onDeleted: SD
      } = DD;
      const {
        t: FD
      } = (0, mD.H)(), jD = (0, dD.j)(), [VD, eD] = (0, cD.useState)(void 0), bD = (0, cD.useMemo)((() => (0, gD.C)(kD.products.filter((DD => DD.kind === aD)))), [kD.products, aD]), WD = bD.filter((DD => "approved" === DD.status || "pendingReview" === DD.status)).length >= CD.p[aD], wD = ID && "product" === aD && 0 === bD.length, MD = (0, cD.useCallback)((DD => {
        eD(DD)
      }), []), AD = (0, cD.useCallback)((() => {
        eD(null)
      }), []), PD = (0, cD.useCallback)((() => {
        eD(void 0)
      }), []), ND = void 0 === VD || null === VD ? null : null !== (ED = bD.find((DD => DD.sku === VD))) && void 0 !== ED ? ED : null;
      return (0, tD.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, tD.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, tD.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, tD.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, tD.jsx)(hD.e, {
                kind: aD
              }), FD(`creatorMonetise:${aD}sTitle`)]
            }), 0 === bD.length && (0, tD.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: FD(`creatorMonetise:${aD}sBody`)
            })]
          }), ID && !wD && (0, tD.jsxs)(sD.h, {
            className: "CreatorProductListAdd",
            disabled: WD || jD,
            onClick: jD ? void 0 : AD,
            children: [(0, tD.jsx)(TD.e, {
              name: "plus"
            }), FD(`creatorMonetise:add_${aD}`)]
          })]
        }), ID && WD && (0, tD.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: FD(`creatorMonetise:full_${aD}`, {
            count: CD.p[aD]
          })
        }), 0 === bD.length && !ID && (0, tD.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: FD(`creatorMonetise:none_${aD}`)
        }), wD && (0, tD.jsx)(aE, {
          iK: AD
        }), bD.length > 0 && (0, tD.jsx)("ul", {
          className: "CreatorProductRows",
          children: bD.map((DD => {
            var ED;
            return (0, tD.jsx)(DE.c, {
              product: DD,
              count: null === vD ? null : null !== (ED = vD.get(DD.sku)) && void 0 !== ED ? ED : 0,
              assets: nD,
              isDeveloper: uD,
              onEdit: ID ? MD : void 0,
              onProduct: yD,
              onDeleted: SD
            }, DD.sku)
          }))
        }), void 0 !== VD && (null === VD || null !== ND) && (0, tD.jsx)(OD, {
          kind: aD,
          game: kD,
          product: ND,
          assets: nD,
          onSaved: yD,
          close: PD
        })]
      })
    }
    var mE = aD(442),
      kE = aD(4904),
      TE = aD(10429);
    const vE = [{
        id: "superGems",
        icon: (0, tD.jsx)(kE.g, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, tD.jsx)(TD.e, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, tD.jsx)(kE.e, {})
      }],
      nE = [{
        id: "total",
        icon: (0, tD.jsx)(TD.e, {
          name: "coins"
        }),
        lead: !0
      }, ...TE.f];

    function sE(DD) {
      let {
        label: ED,
        icon: aD,
        value: cD,
        lead: mD
      } = DD;
      return (0, tD.jsxs)(FD.c, {
        level: 2,
        surface: "card",
        as: "li",
        className: WD()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: mD
        }),
        children: [(0, tD.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [aD, ED]
        }), (0, tD.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: cD
        })]
      })
    }

    function IE(DD) {
      let {
        state: ED,
        hasApproved: aD,
        earnings: cD
      } = DD;
      const {
        t: kD
      } = (0, mD.H)(), vD = "loaded" === ED.status && (ED.data.superGems > 0 || ED.data.bySku.length > 0);
      return aD || vD || "error" === ED.status ? (0, tD.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, tD.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, tD.jsx)(TD.e, {
            name: "coins"
          }), kD("creatorMonetise:salesTitle")]
        }), (0, tD.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: vE.map((DD => {
            let {
              id: aD,
              icon: cD,
              lead: mD
            } = DD;
            return (0, tD.jsx)(sE, {
              label: kD(`creatorMonetise:sales_${aD}`),
              icon: cD,
              value: "loaded" === ED.status ? ED.data[aD].toLocaleString() : "\u2026",
              lead: mD
            }, aD)
          }))
        }), "error" === ED.status && (0, tD.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: kD("creatorMonetise:salesFailed")
        }), null !== cD && (0, tD.jsxs)(tD.Fragment, {
          children: [(0, tD.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: nE.map((DD => {
              let {
                id: ED,
                icon: aD,
                lead: mD
              } = DD;
              return (0, tD.jsx)(sE, {
                label: kD(`creatorMonetise:earningsPerPlayer_${ED}`),
                icon: aD,
                value: (0, TE.h)(cD[ED]),
                lead: mD
              }, ED)
            }))
          }), (0, tD.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: kD("creatorMonetise:earningsPerPlayerNote", {
              days: mE.hb
            })
          })]
        }), null === cD && (0, tD.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: kD("creatorMonetise:earningsPerPlayerNone", {
            days: mE.hb
          })
        })]
      }) : null
    }
    const uE = [];

    function yE(DD) {
      let {
        status: ED
      } = DD;
      const {
        t: aD
      } = (0, mD.H)(), [kD, vD] = (0, cD.useState)(!1), nD = (0, dD.j)(), yD = (0, SD.w)(ED, !nD).canAccept, CD = (0, tD.jsxs)(tD.Fragment, {
        children: [(0, tD.jsx)(TD.e, {
          name: SD.t.icon
        }), aD(SD.t.labelKey)]
      });
      return (0, tD.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, tD.jsx)("p", {
          children: aD(null !== ED.agreement ? "creatorMonetise:reacceptLine" : SD.t.lineKey)
        }), yD && (0, tD.jsx)(sD.m, {
          onClick: () => {
            vD(!0)
          },
          children: CD
        }), !yD && !nD && (0, tD.jsx)(sD.m, {
          to: ID.u.monetise,
          children: CD
        }), nD && (0, tD.jsx)(sD.m, {
          disabled: !0,
          children: CD
        }), kD && (0, tD.jsx)(uD.c, {
          close: () => {
            vD(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function SE(DD) {
      let {
        schematicId: ED,
        gameName: aD,
        published: nD,
        earnings: sD,
        isOwner: ID,
        isDeveloper: uD,
        load: yD
      } = DD;
      const {
        t: SD
      } = (0, mD.H)(), {
        state: CD,
        onProduct: FD,
        onDeleted: jD
      } = yD, VD = (0, ZD.S)(ED), eD = (0, cD.useMemo)((() => "loaded" === VD.status ? new Map(VD.data.bySku.map((DD => {
        let {
          sku: ED,
          count: aD
        } = DD;
        return [ED, aD]
      }))) : null), [VD]), bD = (0, kD.e)(), WD = "loaded" === CD.status ? CD.data.products : uE, wD = (0, cD.useMemo)((() => ({
        schematicId: ED,
        name: aD,
        published: nD,
        products: WD
      })), [ED, aD, nD, WD]);
      if ("loading" === CD.status) return (0, tD.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, tD.jsx)(vD.c, {})
      });
      if ("error" === CD.status) return (0, tD.jsx)("div", {
        className: "StudioPageMessage",
        children: SD("creatorMonetise:productsFailed")
      });
      const MD = WD.some((DD => "approved" === DD.status)),
        AD = uD && !ID && WD.some((DD => (0, gD.p)(DD)));
      return (0, tD.jsxs)(tD.Fragment, {
        children: [AD && (0, tD.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: SD("creatorMonetise:devOnly")
        }), MD && !nD && (0, tD.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, tD.jsx)(TD.e, {
            name: "lock"
          }), SD("creatorMonetise:gameUnpublished")]
        }), (0, tD.jsx)(IE, {
          state: VD,
          hasApproved: MD,
          earnings: sD
        }), (0, tD.jsx)(cE, {
          kind: "product",
          game: wD,
          countBySku: eD,
          assets: bD,
          canEdit: ID,
          isDeveloper: uD,
          onProduct: FD,
          onDeleted: jD
        }), (0, tD.jsx)(cE, {
          kind: "membership",
          game: wD,
          countBySku: eD,
          assets: bD,
          canEdit: ID,
          isDeveloper: uD,
          onProduct: FD,
          onDeleted: jD
        }), uD && !ID && (0, tD.jsxs)("div", {
          className: "StudioGameMonetiseCreatorLinks",
          children: [(0, tD.jsx)(CE, {
            ownerDbId: CD.data.ownerDbId
          }), (0, tD.jsx)(dD.e, {
            to: (0, xD.i)(ED, !0)
          })]
        })]
      })
    }

    function CE(DD) {
      let {
        ownerDbId: ED
      } = DD;
      const {
        t: aD
      } = (0, mD.H)();
      return (0, tD.jsxs)(nD.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, xD.e)(ED),
        children: [aD("creatorMonetise:creatorDashboard"), (0, tD.jsx)(TD.e, {
          name: "arrow-right"
        })]
      })
    }

    function FE(DD) {
      return (0, tD.jsx)(SE, {
        ...DD,
        load: (0, ZD.K)(DD.schematicId)
      })
    }

    function jE(DD) {
      let {
        isDeveloper: ED,
        viewed: aD,
        ...cD
      } = DD;
      const {
        t: kD
      } = (0, mD.H)(), TD = (0, SD.y)(null === aD || void 0 === aD ? void 0 : aD.owner, {
        refresh: !0
      });
      if ("loading" === TD.kind) return (0, tD.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, tD.jsx)(vD.c, {})
      });
      if ("error" === TD.kind) return (0, tD.jsx)("div", {
        className: "StudioPageMessage",
        children: kD("creatorMonetise:failedToLoad")
      });
      const {
        tab: nD
      } = TD.status;
      return (0, tD.jsxs)(tD.Fragment, {
        children: ["monetiseManage" === nD && void 0 === aD && (0, tD.jsx)(FE, {
          ...cD,
          isOwner: !0,
          isDeveloper: ED
        }), "monetiseManage" === nD && void 0 !== aD && (0, tD.jsx)(SE, {
          ...cD,
          isOwner: !0,
          isDeveloper: ED,
          load: aD.load
        }), "monetiseRevoked" === nD && (0, tD.jsx)(yD.d, {
          status: TD.status
        }), "monetiseOnboarding" === nD && (0, tD.jsx)(yE, {
          status: TD.status
        })]
      })
    }

    function VE(DD) {
      let {
        onOwnerKnown: ED,
        ...aD
      } = DD;
      const {
        t: kD
      } = (0, mD.H)(), TD = (0, ZD.K)(aD.schematicId), nD = "loaded" === TD.state.status ? TD.state.data.ownerDbId : null;
      return (0, cD.useEffect)((() => {
        null !== nD && (null === ED || void 0 === ED || ED(nD))
      }), [nD, ED]), "loading" === TD.state.status ? (0, tD.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, tD.jsx)(vD.c, {})
      }) : "error" === TD.state.status ? (0, tD.jsx)("div", {
        className: "StudioPageMessage",
        children: kD("creatorMonetise:productsFailed")
      }) : (0, tD.jsx)(jE, {
        ...aD,
        isDeveloper: !1,
        viewed: {
          owner: TD.state.data.ownerDbId,
          load: TD
        }
      })
    }

    function eE(DD) {
      let {
        isOwner: ED,
        isDeveloper: aD,
        onOwnerKnown: cD,
        ...mD
      } = DD;
      const kD = (0, dD.j)();
      return (0, tD.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [kD && (0, tD.jsx)(VE, {
          ...mD,
          onOwnerKnown: cD
        }), !kD && ED && (0, tD.jsx)(jE, {
          ...mD,
          isDeveloper: aD
        }), !kD && !ED && (0, tD.jsx)(FE, {
          ...mD,
          isOwner: !1,
          isDeveloper: aD
        })]
      })
    }
  },
  10429: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => uD,
      f: () => ID,
      h: () => sD
    });
    var cD = aD(10419),
      mD = aD(715),
      kD = aD(1522),
      TD = aD(4904),
      vD = aD(1883),
      nD = aD(1435);

    function sD(DD) {
      const ED = (0, cD.c)(DD);
      return 0 === ED ? (0, mD.I)(Math.round(DD)) : DD.toLocaleString(void 0, {
        minimumFractionDigits: ED,
        maximumFractionDigits: ED
      })
    }
    const ID = [{
      id: "superGems",
      icon: (0, nD.jsx)(TD.g, {})
    }, {
      id: "memberCores",
      icon: (0, nD.jsx)(TD.e, {})
    }];

    function uD(DD) {
      let {
        earnings: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)();
      return null === ED ? (0, nD.jsx)("td", {
        children: "-"
      }) : (0, nD.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, nD.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: sD(ED.total)
        }), (0, nD.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: ID.map((DD => {
            let {
              id: cD,
              icon: mD
            } = DD;
            const kD = aD(`creatorMonetise:earningsPerPlayer_${cD}`),
              TD = sD(ED[cD]);
            return (0, nD.jsx)(vD.d, {
              tooltipInner: kD,
              hoverOnly: !0,
              children: (0, nD.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${kD}: ${TD}`,
                children: [mD, TD]
              })
            }, cD)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);