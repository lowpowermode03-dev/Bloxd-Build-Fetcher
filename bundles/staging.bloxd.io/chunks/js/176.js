export const id = 176;
export const ids = [176];
export const modules = {
  44624: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => fF
    });
    zC(8806), zC(10566), zC(10582);
    var IC = zC(81),
      wC = zC(1598),
      cC = zC(8731),
      gC = zC(1918),
      yC = zC(2009),
      kC = zC(2068),
      GC = zC(1992),
      vC = zC(2099),
      pC = zC(10611),
      nC = zC(10616),
      MC = zC(8151),
      NC = zC(10637),
      iC = zC(1644),
      tC = zC(1880),
      JC = zC(1473),
      fC = zC(1021),
      UC = zC(1420),
      SC = zC.n(UC),
      PC = zC(10655),
      WC = zC(5950),
      VC = zC(2346),
      aC = zC(8003),
      HC = zC(10899),
      RC = zC(10648),
      OC = zC(1449);
    const bC = 40,
      xC = (0, IC.memo)((function(CC) {
        let {
          name: FC,
          assets: zC,
          picked: IC,
          onPick: wC
        } = CC;
        const cC = (0, PC.j)(FC) ? (0, RC.j)(FC) : FC;
        return (0, OC.jsx)("button", {
          type: "button",
          className: SC()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: IC
          }),
          title: cC,
          "aria-label": cC,
          "aria-pressed": IC,
          onClick: () => {
            wC(FC)
          },
          children: (0, OC.jsx)(HC.d, {
            name: FC,
            assets: zC
          })
        })
      }));

    function ZC(CC) {
      let {
        names: FC,
        assets: zC,
        picked: IC,
        onPick: wC
      } = CC;
      const cC = (0, aC.c)();
      return (0, OC.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (cC ? FC : FC.slice(0, bC)).map((CC => (0, OC.jsx)(xC, {
          name: CC,
          assets: zC,
          picked: CC === IC,
          onPick: wC
        }, CC)))
      })
    }

    function EC(CC) {
      let {
        picked: FC,
        assets: zC,
        onPick: cC
      } = CC;
      const {
        t: gC
      } = (0, wC.D)(), [yC, kC] = (0, IC.useState)((() => (0, PC.j)(FC) ? "symbols" : "items")), [GC, vC] = (0, IC.useState)(""), pC = (0, RC.l)(GC), nC = "" !== pC, {
        shown: MC,
        total: NC
      } = (0, IC.useMemo)((() => (0, RC.e)(yC, pC)), [yC, pC]), iC = (0, IC.useMemo)((() => [{
        value: "items",
        label: gC("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: gC("creatorMonetise:iconKind_symbols")
      }]), [gC]);
      return (0, OC.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, OC.jsx)(VC.e, {
          className: "CreatorProductIconSearch",
          placeholderText: gC("creatorMonetise:iconSearch"),
          ariaLabel: gC("creatorMonetise:iconSearch"),
          onValueChange: vC,
          enterKeyHint: "search",
          passEscape: !0
        }), !nC && (0, OC.jsx)(WC.d, {
          className: "CreatorProductIconKind",
          options: iC,
          value: yC,
          onChange: kC,
          ariaLabel: gC("creatorMonetise:iconKindLabel")
        }), 0 === NC && (0, OC.jsx)("div", {
          className: "CreatorProductIconNote",
          children: gC("creatorMonetise:iconNone")
        }), (0, OC.jsx)(ZC, {
          names: MC,
          assets: zC,
          picked: FC,
          onPick: cC
        }, nC ? `search:${pC}` : yC), MC.length < NC && (0, OC.jsx)("div", {
          className: "CreatorProductIconNote",
          children: gC(nC ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: MC.length,
            total: NC.toLocaleString()
          })
        })]
      })
    }
    var QC = zC(10642),
      DC = zC(8835),
      uC = zC(834),
      qC = zC(5012),
      dC = zC(5159),
      hC = zC(5155);

    function TC(CC) {
      let {
        code: FC
      } = CC;
      const {
        t: zC
      } = (0, wC.D)(), [cC, yC] = (0, hC.h)(), kC = (0, IC.useRef)(null), GC = zC(cC ? "general:copied" : "general:copy");
      return (0, OC.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, OC.jsx)("pre", {
          ref: kC,
          className: "CodeSnippetText",
          children: FC
        }), (0, OC.jsx)("button", {
          type: "button",
          className: SC()("CodeSnippetCopy", {
            CodeSnippetCopied: cC
          }),
          title: GC,
          "aria-label": GC,
          onClick: () => {
            (0, dC.k)(FC).then(yC, (CC => {
              console.error("Failed to copy a code snippet", CC), document.getSelection().selectAllChildren(kC.current)
            }))
          },
          children: (0, OC.jsx)(gC.d, {
            name: cC ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var BC = zC(10574);
    const XC = {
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

    function mC(CC, FC, zC) {
      const IC = JSON.stringify(FC),
        {
          promptMethod: wC,
          callback: cC,
          idParam: gC
        } = XC[CC];
      return [`// ${zC.prompt}`, `// ${wC}(playerId, ${IC})`, "", cC, `\tif (${gC} === ${IC}) {`, `\t\t// ${zC.grant}`, "\t}", "}"].join("\n")
    }

    function LC(CC) {
      let {
        kind: FC,
        sku: zC
      } = CC;
      const {
        t: IC
      } = (0, wC.D)();
      return (0, OC.jsxs)(OC.Fragment, {
        children: [(0, OC.jsx)(TC, {
          code: mC(FC, zC, {
            prompt: IC(`creatorMonetise:codePrompt_${FC}`),
            grant: IC(`creatorMonetise:codeGrant_${FC}`)
          })
        }), (0, OC.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: BC.h,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: CC => {
            (0, qC.g)(CC, `${uC.c}${BC.h}`)
          },
          children: [IC("creatorMonetise:codeExample"), (0, OC.jsx)(gC.d, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var lC = zC(10919),
      eC = zC(10875);

    function sC(CC) {
      let {
        kind: FC,
        product: zC,
        statusAction: cC,
        form: yC,
        assets: kC,
        skuFollowsName: vC,
        iconFollowsName: pC,
        showCode: nC,
        problemOf: MC,
        update: iC,
        showProblem: tC,
        onSkuTyped: JC,
        onPickIcon: fC
      } = CC;
      const {
        t: UC
      } = (0, wC.D)(), SC = (0, IC.useRef)(null), PC = null === zC, WC = "membership" === FC && null != (null === zC || void 0 === zC ? void 0 : zC.live), aC = MC("icon");
      return (0, OC.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== zC && (0, OC.jsx)(lC.h, {
          product: zC,
          action: cC
        }), (0, OC.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, OC.jsxs)(GC.bb, {
            className: "CreatorProductEditorIcon",
            ariaLabel: UC("creatorMonetise:iconChange"),
            onClick: fC,
            children: [(0, OC.jsx)(HC.d, {
              name: yC.icon,
              assets: kC
            }), (0, OC.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, OC.jsx)(gC.d, {
                name: "pen"
              })
            })]
          }), (0, OC.jsx)(DC.e, {
            label: UC("creatorMonetise:nameLabel"),
            problem: MC("name"),
            children: (0, OC.jsx)(VC.e, {
              className: "CreatorProductEditorInput",
              defaultValue: yC.name,
              maxLength: NC.w,
              placeholderText: UC(`creatorMonetise:namePlaceholder_${FC}`),
              onValueChange: CC => {
                const zC = pC ? {
                  icon: (0, QC.k)(FC, CC)
                } : {};
                if (!vC) return void iC({
                  name: CC,
                  ...zC
                });
                const IC = (0, QC.o)(CC);
                SC.current && (SC.current.value = IC), iC({
                  name: CC,
                  ...zC,
                  sku: IC
                })
              },
              onBlur: () => {
                tC("name")
              }
            })
          })]
        }), null !== aC && (0, OC.jsx)(DC.e, {
          problem: aC
        }), (0, OC.jsx)(DC.e, {
          label: UC(`creatorMonetise:descriptionLabel_${FC}`),
          caption: yC.description.length >= .75 * NC.o ? `${yC.description.length} / ${NC.o}` : void 0,
          problem: MC("description"),
          children: (0, OC.jsx)(VC.e, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: yC.description,
            maxLength: NC.o,
            placeholderText: UC(`creatorMonetise:descriptionPlaceholder_${FC}`),
            onValueChange: CC => {
              iC({
                description: CC
              })
            },
            onBlur: () => {
              tC("description")
            }
          })
        }), (0, OC.jsx)(jC, {
          kind: FC,
          price: yC.price,
          locked: WC,
          problem: MC("price"),
          onChange: CC => {
            iC({
              price: CC
            })
          },
          onBlur: () => {
            tC("price")
          }
        }), (0, OC.jsxs)(DC.e, {
          label: UC("creatorMonetise:skuLabel"),
          caption: PC ? UC("creatorMonetise:skuHint") : void 0,
          problem: MC("sku"),
          children: [PC && (0, OC.jsx)(VC.e, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: SC,
            defaultValue: yC.sku,
            maxLength: NC.A,
            placeholderText: "membership" === FC ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: CC => {
              JC(), iC({
                sku: CC
              })
            },
            onBlur: () => {
              tC("sku")
            }
          }), !PC && (0, OC.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: yC.sku
          })]
        }), nC && (0, OC.jsx)(DC.e, {
          label: UC("creatorMonetise:codeLabel"),
          children: (0, OC.jsx)(LC, {
            kind: FC,
            sku: yC.sku
          })
        })]
      })
    }

    function jC(CC) {
      let {
        kind: FC,
        price: zC,
        locked: IC,
        problem: cC,
        onChange: gC,
        onBlur: yC
      } = CC;
      const {
        t: kC
      } = (0, wC.D)();
      return (0, OC.jsx)(DC.e, {
        label: kC(`creatorMonetise:priceLabel_${FC}`),
        caption: kC(IC ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${FC}`, QC.c),
        problem: cC,
        children: (0, OC.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, OC.jsx)(eC.c, {
            kind: FC
          }), IC && (0, OC.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: zC
          }), !IC && (0, OC.jsx)(VC.e, {
            className: "CreatorProductEditorInput",
            defaultValue: zC,
            inputMode: "numeric",
            maxLength: NC.x[FC].max.toLocaleString("en").length + 1,
            ariaLabel: kC(`creatorMonetise:priceLabel_${FC}`),
            onValueChange: gC,
            onBlur: yC
          })]
        })
      })
    }
    var KC = zC(10892),
      YC = zC(10862),
      rC = zC(10627);

    function AC(CC) {
      let {
        kind: FC,
        game: zC,
        product: cC,
        assets: gC,
        onSaved: yC,
        close: kC
      } = CC;
      const {
        t: vC
      } = (0, wC.D)(), {
        userContext: pC
      } = (0, JC.d)(), nC = null === cC, [MC, NC] = (0, IC.useState)((() => null === cC ? (0, QC.w)(FC) : (0, QC.b)(cC))), [iC, UC] = (0, IC.useState)(new Set), [SC, PC] = (0, IC.useState)(!1), [WC, VC] = (0, IC.useState)(!1), [aC, HC] = (0, IC.useState)(!1), [bC, xC] = (0, IC.useState)(!1), [ZC, DC] = (0, IC.useState)(!1), [uC, qC] = (0, IC.useState)(null);
      (0, IC.useEffect)((() => {
        if (nC) return (0, fC.g)((() => {
          (0, RC.g)()
        }))
      }), [nC]);
      const dC = (0, QC.e)(FC, MC, nC ? zC.products : null),
        hC = Object.keys(dC).length > 0,
        TC = (0, QC.r)(cC, MC),
        BC = CC => {
          qC(null), NC((FC => ({
            ...FC,
            ...CC
          })))
        },
        XC = CC => {
          yC(CC), kC()
        },
        mC = CC => {
          DC(!0), qC(null), (0, rC.x)(pC, {
            schematicId: zC.schematicId,
            sku: MC.sku,
            kind: FC,
            listing: CC,
            ...null === cC ? {} : {
              expectedVersion: cC.version
            }
          }).then((zC => {
            if ("saved" !== zC.outcome) {
              if ("conflict" === zC.outcome && null !== zC.product) {
                if (zC.product.kind === FC && (0, QC.s)(zC.product, CC) && null === zC.product.rejectionReason) return void XC(zC.product);
                yC(zC.product)
              }
              qC((0, QC.p)(zC, nC)), DC(!1)
            } else XC(zC.product)
          })).catch((CC => {
            console.error("Failed to save a creator product", CC), qC({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), DC(!1)
          }))
        },
        LC = null === cC ? null : cC.live,
        lC = null !== cC && null !== LC && (null !== cC.draft || (0, YC.m)(cC)) && (0, OC.jsx)(GC.bb, {
          className: "CreatorProductEditorBackToLive",
          disabled: ZC,
          onClick: () => {
            mC(LC)
          },
          children: vC(null === cC.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        eC = CC => {
          DC(!0), qC(null), CC.then((CC => {
            const {
              product: FC,
              problemKey: zC
            } = "deleted" in CC ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : CC;
            null !== zC || null === FC ? (null !== FC && yC(FC), xC(!1), qC({
              field: null,
              key: null !== zC && void 0 !== zC ? zC : "creatorMonetise:saveFailed"
            }), DC(!1)) : XC(FC)
          }))
        },
        jC = null !== uC && null === uC.field && (0, OC.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: vC(uC.key, QC.c)
        }),
        AC = null !== cC && (0, OC.jsxs)(OC.Fragment, {
          children: [lC, (0, OC.jsx)(KC.d, {
            product: cC,
            disabled: ZC,
            asDeveloper: !1,
            askStop: () => {
              qC(null), xC(!0)
            },
            act: eC
          })]
        }),
        oC = `creatorMonetise:${nC?"add":"edit"}Title_${FC}`;
      return bC && null !== cC ? (0, OC.jsx)(KC.f, {
        product: cC,
        saving: ZC,
        answer: jC,
        act: eC,
        onKeep: () => {
          xC(!1)
        }
      }) : (0, OC.jsxs)(tC.f, {
        close: kC,
        className: "CreatorProductEditor",
        title: WC ? "creatorMonetise:iconTitle" : oC,
        padStartsOn: "content",
        confirm: WC ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: TC || ZC,
          loading: ZC,
          onClick: () => {
            hC ? UC(new Set(Object.keys(dC))) : mC((0, QC.g)(MC))
          }
        },
        cancel: WC ? {
          text: "general:back",
          onClick: () => {
            VC(!1)
          }
        } : {
          text: "general:cancel",
          onClick: kC
        },
        footer: jC,
        children: [WC && (0, OC.jsx)(EC, {
          picked: MC.icon,
          assets: gC,
          onPick: CC => {
            BC({
              icon: CC
            }), HC(!0), VC(!1)
          }
        }), !WC && (0, OC.jsx)(sC, {
          kind: FC,
          product: cC,
          statusAction: AC,
          form: MC,
          assets: gC,
          skuFollowsName: nC && !SC,
          iconFollowsName: nC && !aC,
          showCode: void 0 === dC.sku,
          problemOf: CC => {
            if ((null === uC || void 0 === uC ? void 0 : uC.field) === CC) return vC(uC.key, QC.c);
            const FC = iC.has(CC) ? dC[CC] : void 0;
            return void 0 === FC ? null : vC(FC, QC.c)
          },
          update: BC,
          showProblem: CC => {
            UC((FC => new Set([...FC, CC])))
          },
          onSkuTyped: () => {
            PC(!0)
          },
          onPickIcon: () => {
            VC(!0)
          }
        })]
      })
    }
    var oC = zC(10559),
      CF = zC(10873);
    const FF = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function zF(CC) {
      let {
        Kx: FC
      } = CC;
      const {
        t: zC
      } = (0, wC.D)(), IC = (0, oC.m)();
      return (0, OC.jsxs)(iC.d, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, OC.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: FF.map(((CC, FC) => (0, OC.jsxs)("li", {
            children: [(0, OC.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: FC + 1
            }), zC(`creatorMonetise:${CC}`)]
          }, CC)))
        }), (0, OC.jsxs)(GC.q, {
          className: "CreatorProductEmptyAdd",
          disabled: IC,
          onClick: IC ? void 0 : FC,
          children: [(0, OC.jsx)(gC.d, {
            name: "plus"
          }), zC("creatorMonetise:add_product")]
        })]
      })
    }

    function IF(CC) {
      var FC;
      let {
        kind: zC,
        game: cC,
        countBySku: yC,
        assets: kC,
        canEdit: vC,
        isDeveloper: pC,
        onProduct: nC,
        onDeleted: MC
      } = CC;
      const {
        t: iC
      } = (0, wC.D)(), tC = (0, oC.m)(), [JC, fC] = (0, IC.useState)(void 0), UC = (0, IC.useMemo)((() => (0, YC.z)(cC.products.filter((CC => CC.kind === zC)))), [cC.products, zC]), SC = UC.filter((CC => "approved" === CC.status || "pendingReview" === CC.status)).length >= NC.q[zC], PC = vC && "product" === zC && 0 === UC.length, WC = (0, IC.useCallback)((CC => {
        fC(CC)
      }), []), VC = (0, IC.useCallback)((() => {
        fC(null)
      }), []), aC = (0, IC.useCallback)((() => {
        fC(void 0)
      }), []), HC = void 0 === JC || null === JC ? null : null !== (FC = UC.find((CC => CC.sku === JC))) && void 0 !== FC ? FC : null;
      return (0, OC.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, OC.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, OC.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, OC.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, OC.jsx)(eC.c, {
                kind: zC
              }), iC(`creatorMonetise:${zC}sTitle`)]
            }), 0 === UC.length && (0, OC.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: iC(`creatorMonetise:${zC}sBody`)
            })]
          }), vC && !PC && (0, OC.jsxs)(GC.h, {
            className: "CreatorProductListAdd",
            disabled: SC || tC,
            onClick: tC ? void 0 : VC,
            children: [(0, OC.jsx)(gC.d, {
              name: "plus"
            }), iC(`creatorMonetise:add_${zC}`)]
          })]
        }), vC && SC && (0, OC.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: iC(`creatorMonetise:full_${zC}`, {
            count: NC.q[zC]
          })
        }), 0 === UC.length && !vC && (0, OC.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: iC(`creatorMonetise:none_${zC}`)
        }), PC && (0, OC.jsx)(zF, {
          Kx: VC
        }), UC.length > 0 && (0, OC.jsx)("ul", {
          className: "CreatorProductRows",
          children: UC.map((CC => {
            var FC;
            return (0, OC.jsx)(CF.e, {
              product: CC,
              count: null === yC ? null : null !== (FC = yC.get(CC.sku)) && void 0 !== FC ? FC : 0,
              assets: kC,
              isDeveloper: pC,
              onEdit: vC ? WC : void 0,
              onProduct: nC,
              onDeleted: MC
            }, CC.sku)
          }))
        }), void 0 !== JC && (null === JC || null !== HC) && (0, OC.jsx)(AC, {
          kind: zC,
          game: cC,
          product: HC,
          assets: kC,
          onSaved: nC,
          close: aC
        })]
      })
    }
    var wF = zC(481),
      cF = zC(5043),
      gF = zC(10599);
    const yF = [{
        id: "superGems",
        icon: (0, OC.jsx)(cF.h, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, OC.jsx)(gC.d, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, OC.jsx)(cF.e, {})
      }],
      kF = [{
        id: "total",
        icon: (0, OC.jsx)(gC.d, {
          name: "coins"
        }),
        lead: !0
      }, ...gF.i];

    function GF(CC) {
      let {
        label: FC,
        icon: zC,
        value: IC,
        lead: wC
      } = CC;
      return (0, OC.jsxs)(iC.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: SC()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: wC
        }),
        children: [(0, OC.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [zC, FC]
        }), (0, OC.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: IC
        })]
      })
    }

    function vF(CC) {
      let {
        state: FC,
        hasApproved: zC,
        earnings: IC
      } = CC;
      const {
        t: cC
      } = (0, wC.D)(), yC = "loaded" === FC.status && (FC.data.superGems > 0 || FC.data.bySku.length > 0);
      return zC || yC || "error" === FC.status ? (0, OC.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, OC.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, OC.jsx)(gC.d, {
            name: "coins"
          }), cC("creatorMonetise:salesTitle")]
        }), (0, OC.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: yF.map((CC => {
            let {
              id: zC,
              icon: IC,
              lead: wC
            } = CC;
            return (0, OC.jsx)(GF, {
              label: cC(`creatorMonetise:sales_${zC}`),
              icon: IC,
              value: "loaded" === FC.status ? FC.data[zC].toLocaleString() : "\u2026",
              lead: wC
            }, zC)
          }))
        }), "error" === FC.status && (0, OC.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: cC("creatorMonetise:salesFailed")
        }), null !== IC && (0, OC.jsxs)(OC.Fragment, {
          children: [(0, OC.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: kF.map((CC => {
              let {
                id: FC,
                icon: zC,
                lead: wC
              } = CC;
              return (0, OC.jsx)(GF, {
                label: cC(`creatorMonetise:earningsPerPlayer_${FC}`),
                icon: zC,
                value: (0, gF.k)(IC[FC]),
                lead: wC
              }, FC)
            }))
          }), (0, OC.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: cC("creatorMonetise:earningsPerPlayerNote", {
              days: wF.lb
            })
          })]
        }), null === IC && (0, OC.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: cC("creatorMonetise:earningsPerPlayerNone", {
            days: wF.lb
          })
        })]
      }) : null
    }
    const pF = [];

    function nF(CC) {
      let {
        status: FC
      } = CC;
      const {
        t: zC
      } = (0, wC.D)(), [cC, yC] = (0, IC.useState)(!1), kC = (0, oC.m)(), nC = (0, MC.s)(FC, !kC).canAccept, NC = (0, OC.jsxs)(OC.Fragment, {
        children: [(0, OC.jsx)(gC.d, {
          name: MC.o.icon
        }), zC(MC.o.labelKey)]
      });
      return (0, OC.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, OC.jsx)("p", {
          children: zC(null !== FC.agreement ? "creatorMonetise:reacceptLine" : MC.o.lineKey)
        }), nC && (0, OC.jsx)(GC.q, {
          onClick: () => {
            yC(!0)
          },
          children: NC
        }), !nC && !kC && (0, OC.jsx)(GC.q, {
          to: vC.u.monetise,
          children: NC
        }), kC && (0, OC.jsx)(GC.q, {
          disabled: !0,
          children: NC
        }), cC && (0, OC.jsx)(pC.b, {
          close: () => {
            yC(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function MF(CC) {
      let {
        schematicId: FC,
        gameName: zC,
        published: kC,
        earnings: GC,
        isOwner: vC,
        isDeveloper: pC,
        load: nC
      } = CC;
      const {
        t: MC
      } = (0, wC.D)(), {
        state: NC,
        onProduct: iC,
        onDeleted: tC
      } = nC, JC = (0, rC.J)(FC), fC = (0, IC.useMemo)((() => "loaded" === JC.status ? new Map(JC.data.bySku.map((CC => {
        let {
          sku: FC,
          count: zC
        } = CC;
        return [FC, zC]
      }))) : null), [JC]), UC = (0, cC.d)(), SC = "loaded" === NC.status ? NC.data.products : pF, PC = (0, IC.useMemo)((() => ({
        schematicId: FC,
        name: zC,
        published: kC,
        products: SC
      })), [FC, zC, kC, SC]);
      if ("loading" === NC.status) return (0, OC.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, OC.jsx)(yC.b, {})
      });
      if ("error" === NC.status) return (0, OC.jsx)("div", {
        className: "StudioPageMessage",
        children: MC("creatorMonetise:productsFailed")
      });
      const WC = SC.some((CC => "approved" === CC.status)),
        VC = pC && !vC && SC.some((CC => (0, YC.j)(CC)));
      return (0, OC.jsxs)(OC.Fragment, {
        children: [VC && (0, OC.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: MC("creatorMonetise:devOnly")
        }), WC && !kC && (0, OC.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, OC.jsx)(gC.d, {
            name: "lock"
          }), MC("creatorMonetise:gameUnpublished")]
        }), (0, OC.jsx)(vF, {
          state: JC,
          hasApproved: WC,
          earnings: GC
        }), (0, OC.jsx)(IF, {
          kind: "product",
          game: PC,
          countBySku: fC,
          assets: UC,
          canEdit: vC,
          isDeveloper: pC,
          onProduct: iC,
          onDeleted: tC
        }), (0, OC.jsx)(IF, {
          kind: "membership",
          game: PC,
          countBySku: fC,
          assets: UC,
          canEdit: vC,
          isDeveloper: pC,
          onProduct: iC,
          onDeleted: tC
        }), pC && !vC && (0, OC.jsxs)("div", {
          className: "StudioGameMonetiseCreatorLinks",
          children: [(0, OC.jsx)(NF, {
            ownerDbId: NC.data.ownerDbId
          }), (0, OC.jsx)(oC.j, {
            to: (0, BC.f)(FC, !0)
          })]
        })]
      })
    }

    function NF(CC) {
      let {
        ownerDbId: FC
      } = CC;
      const {
        t: zC
      } = (0, wC.D)();
      return (0, OC.jsxs)(kC.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, BC.b)(FC),
        children: [zC("creatorMonetise:creatorDashboard"), (0, OC.jsx)(gC.d, {
          name: "arrow-right"
        })]
      })
    }

    function iF(CC) {
      return (0, OC.jsx)(MF, {
        ...CC,
        load: (0, rC.z)(CC.schematicId)
      })
    }

    function tF(CC) {
      let {
        isDeveloper: FC,
        viewed: zC,
        ...IC
      } = CC;
      const {
        t: cC
      } = (0, wC.D)(), gC = (0, MC.w)(null === zC || void 0 === zC ? void 0 : zC.owner, {
        refresh: !0
      });
      if ("loading" === gC.kind) return (0, OC.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, OC.jsx)(yC.b, {})
      });
      if ("error" === gC.kind) return (0, OC.jsx)("div", {
        className: "StudioPageMessage",
        children: cC("creatorMonetise:failedToLoad")
      });
      const {
        tab: kC
      } = gC.status;
      return (0, OC.jsxs)(OC.Fragment, {
        children: ["monetiseManage" === kC && void 0 === zC && (0, OC.jsx)(iF, {
          ...IC,
          isOwner: !0,
          isDeveloper: FC
        }), "monetiseManage" === kC && void 0 !== zC && (0, OC.jsx)(MF, {
          ...IC,
          isOwner: !0,
          isDeveloper: FC,
          load: zC.load
        }), "monetiseRevoked" === kC && (0, OC.jsx)(nC.b, {
          status: gC.status
        }), "monetiseOnboarding" === kC && (0, OC.jsx)(nF, {
          status: gC.status
        })]
      })
    }

    function JF(CC) {
      let {
        onOwnerKnown: FC,
        ...zC
      } = CC;
      const {
        t: cC
      } = (0, wC.D)(), gC = (0, rC.z)(zC.schematicId), kC = "loaded" === gC.state.status ? gC.state.data.ownerDbId : null;
      return (0, IC.useEffect)((() => {
        null !== kC && (null === FC || void 0 === FC || FC(kC))
      }), [kC, FC]), "loading" === gC.state.status ? (0, OC.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, OC.jsx)(yC.b, {})
      }) : "error" === gC.state.status ? (0, OC.jsx)("div", {
        className: "StudioPageMessage",
        children: cC("creatorMonetise:productsFailed")
      }) : (0, OC.jsx)(tF, {
        ...zC,
        isDeveloper: !1,
        viewed: {
          owner: gC.state.data.ownerDbId,
          load: gC
        }
      })
    }

    function fF(CC) {
      let {
        isOwner: FC,
        isDeveloper: zC,
        onOwnerKnown: IC,
        ...wC
      } = CC;
      const cC = (0, oC.m)();
      return (0, OC.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [cC && (0, OC.jsx)(JF, {
          ...wC,
          onOwnerKnown: IC
        }), !cC && FC && (0, OC.jsx)(tF, {
          ...wC,
          isDeveloper: zC
        }), !cC && !FC && (0, OC.jsx)(iF, {
          ...wC,
          isOwner: !1,
          isDeveloper: zC
        })]
      })
    }
  },
  10599: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => pC,
      i: () => vC,
      k: () => GC
    });
    var IC = zC(10589),
      wC = zC(810),
      cC = zC(1598),
      gC = zC(5043),
      yC = zC(1889),
      kC = zC(1449);

    function GC(CC) {
      const FC = (0, IC.d)(CC);
      return 0 === FC ? (0, wC.J)(Math.round(CC)) : CC.toLocaleString(void 0, {
        minimumFractionDigits: FC,
        maximumFractionDigits: FC
      })
    }
    const vC = [{
      id: "superGems",
      icon: (0, kC.jsx)(gC.h, {})
    }, {
      id: "memberCores",
      icon: (0, kC.jsx)(gC.e, {})
    }];

    function pC(CC) {
      let {
        earnings: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)();
      return null === FC ? (0, kC.jsx)("td", {
        children: "-"
      }) : (0, kC.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, kC.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: GC(FC.total)
        }), (0, kC.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: vC.map((CC => {
            let {
              id: IC,
              icon: wC
            } = CC;
            const cC = zC(`creatorMonetise:earningsPerPlayer_${IC}`),
              gC = GC(FC[IC]);
            return (0, kC.jsx)(yC.g, {
              tooltipInner: cC,
              hoverOnly: !0,
              children: (0, kC.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${cC}: ${gC}`,
                children: [wC, gC]
              })
            }, IC)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);