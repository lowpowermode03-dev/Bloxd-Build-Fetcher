export const id = 172;
export const ids = [172];
export const modules = {
  43971: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => eL
    });
    yF(7883), yF(9635), yF(9593);
    var EF = yF(70),
      VF = yF(7875),
      UF = yF(1469),
      ZF = yF(7780),
      pF = yF(1824),
      uF = yF(1945),
      HF = yF(2001),
      NF = yF(1936),
      rF = yF(2038),
      AF = yF(9623),
      CF = yF(9628),
      JF = yF(7869),
      GF = yF(9652),
      eF = yF(1546),
      bF = yF(1798),
      vF = yF(1374),
      QF = yF(894),
      MF = yF(1302),
      wF = yF.n(MF),
      aF = yF(9670),
      RF = yF(5022),
      qF = yF(2289),
      gF = yF(7178),
      fF = yF(9892),
      tF = yF(9666),
      XF = yF(1343);
    const kF = 40,
      PF = (0, EF.memo)((function(FF) {
        let {
          name: LF,
          assets: yF,
          picked: EF,
          onPick: VF
        } = FF;
        const UF = (0, aF.m)(LF) ? (0, tF.j)(LF) : LF;
        return (0, XF.jsx)("button", {
          type: "button",
          className: wF()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: EF
          }),
          title: UF,
          "aria-label": UF,
          "aria-pressed": EF,
          onClick: () => {
            VF(LF)
          },
          children: (0, XF.jsx)(fF.e, {
            name: LF,
            assets: yF
          })
        })
      }));

    function nF(FF) {
      let {
        names: LF,
        assets: yF,
        picked: EF,
        onPick: VF
      } = FF;
      const UF = (0, gF.b)();
      return (0, XF.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (UF ? LF : LF.slice(0, kF)).map((FF => (0, XF.jsx)(PF, {
          name: FF,
          assets: yF,
          picked: FF === EF,
          onPick: VF
        }, FF)))
      })
    }

    function IF(FF) {
      let {
        picked: LF,
        assets: yF,
        onPick: VF
      } = FF;
      const {
        t: ZF
      } = (0, UF.H)(), [pF, uF] = (0, EF.useState)((() => (0, aF.m)(LF) ? "symbols" : "items")), [HF, NF] = (0, EF.useState)(""), rF = (0, tF.k)(HF), AF = "" !== rF, {
        shown: CF,
        total: JF
      } = (0, EF.useMemo)((() => (0, tF.e)(pF, rF)), [pF, rF]), GF = (0, EF.useMemo)((() => [{
        value: "items",
        label: ZF("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: ZF("creatorMonetise:iconKind_symbols")
      }]), [ZF]);
      return (0, XF.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, XF.jsx)(qF.e, {
          className: "CreatorProductIconSearch",
          placeholderText: ZF("creatorMonetise:iconSearch"),
          ariaLabel: ZF("creatorMonetise:iconSearch"),
          onValueChange: NF,
          enterKeyHint: "search",
          passEscape: !0
        }), !AF && (0, XF.jsx)(RF.b, {
          className: "CreatorProductIconKind",
          options: GF,
          value: pF,
          onChange: uF,
          ariaLabel: ZF("creatorMonetise:iconKindLabel")
        }), 0 === JF && (0, XF.jsx)("div", {
          className: "CreatorProductIconNote",
          children: ZF("creatorMonetise:iconNone")
        }), (0, XF.jsx)(nF, {
          names: CF,
          assets: yF,
          picked: LF,
          onPick: VF
        }, AF ? `search:${rF}` : pF), CF.length < JF && (0, XF.jsx)("div", {
          className: "CreatorProductIconNote",
          children: ZF(AF ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: CF.length,
            total: JF.toLocaleString()
          })
        })]
      })
    }
    var DF = yF(9657),
      WF = yF(7916),
      KF = yF(731),
      cF = yF(4129),
      mF = yF(5405),
      hF = yF(5446);

    function zF(FF) {
      let {
        code: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)(), [VF, ZF] = (0, hF.n)(), uF = (0, EF.useRef)(null), HF = yF(VF ? "general:copied" : "general:copy");
      return (0, XF.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, XF.jsx)("pre", {
          ref: uF,
          className: "CodeSnippetText",
          children: LF
        }), (0, XF.jsx)("button", {
          type: "button",
          className: wF()("CodeSnippetCopy", {
            CodeSnippetCopied: VF
          }),
          title: HF,
          "aria-label": HF,
          onClick: () => {
            (0, mF.f)(LF).then(ZF, (FF => {
              console.error("Failed to copy a code snippet", FF), document.getSelection().selectAllChildren(uF.current)
            }))
          },
          children: (0, XF.jsx)(pF.b, {
            name: VF ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var BF = yF(9854);
    const oF = {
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

    function sF(FF, LF, yF) {
      const EF = JSON.stringify(LF),
        {
          promptMethod: VF,
          callback: UF,
          idParam: ZF
        } = oF[FF];
      return [`// ${yF.prompt}`, `// ${VF}(playerId, ${EF})`, "", UF, `\tif (${ZF} === ${EF}) {`, `\t\t// ${yF.grant}`, "\t}", "}"].join("\n")
    }

    function SF(FF) {
      let {
        kind: LF,
        sku: yF
      } = FF;
      const {
        t: EF
      } = (0, UF.H)();
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)(zF, {
          code: sF(LF, yF, {
            prompt: EF(`creatorMonetise:codePrompt_${LF}`),
            grant: EF(`creatorMonetise:codeGrant_${LF}`)
          })
        }), (0, XF.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: BF.i,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: FF => {
            (0, cF.f)(FF, `${KF.c}${BF.i}`)
          },
          children: [EF("creatorMonetise:codeExample"), (0, XF.jsx)(pF.b, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var lF = yF(9903),
      OF = yF(9901);

    function jF(FF) {
      let {
        kind: LF,
        product: yF,
        statusAction: VF,
        form: ZF,
        assets: uF,
        skuFollowsName: HF,
        iconFollowsName: rF,
        showCode: AF,
        problemOf: CF,
        update: JF,
        showProblem: eF,
        onSkuTyped: bF,
        onPickIcon: vF
      } = FF;
      const {
        t: QF
      } = (0, UF.H)(), MF = (0, EF.useRef)(null), wF = null === yF, aF = "membership" === LF && null != (null === yF || void 0 === yF ? void 0 : yF.live), RF = CF("icon");
      return (0, XF.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== yF && (0, XF.jsx)(lF.h, {
          product: yF,
          action: VF
        }), (0, XF.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, XF.jsxs)(NF.R, {
            className: "CreatorProductEditorIcon",
            ariaLabel: QF("creatorMonetise:iconChange"),
            onClick: vF,
            children: [(0, XF.jsx)(fF.e, {
              name: ZF.icon,
              assets: uF
            }), (0, XF.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, XF.jsx)(pF.b, {
                name: "pen"
              })
            })]
          }), (0, XF.jsx)(WF.e, {
            label: QF("creatorMonetise:nameLabel"),
            problem: CF("name"),
            children: (0, XF.jsx)(qF.e, {
              className: "CreatorProductEditorInput",
              defaultValue: ZF.name,
              maxLength: GF.v,
              placeholderText: QF(`creatorMonetise:namePlaceholder_${LF}`),
              onValueChange: FF => {
                const yF = rF ? {
                  icon: (0, DF.m)(LF, FF)
                } : {};
                if (!HF) return void JF({
                  name: FF,
                  ...yF
                });
                const EF = (0, DF.p)(FF);
                MF.current && (MF.current.value = EF), JF({
                  name: FF,
                  ...yF,
                  sku: EF
                })
              },
              onBlur: () => {
                eF("name")
              }
            })
          })]
        }), null !== RF && (0, XF.jsx)(WF.e, {
          problem: RF
        }), (0, XF.jsx)(WF.e, {
          label: QF(`creatorMonetise:descriptionLabel_${LF}`),
          caption: ZF.description.length >= .75 * GF.k ? `${ZF.description.length} / ${GF.k}` : void 0,
          problem: CF("description"),
          children: (0, XF.jsx)(qF.e, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: ZF.description,
            maxLength: GF.k,
            placeholderText: QF(`creatorMonetise:descriptionPlaceholder_${LF}`),
            onValueChange: FF => {
              JF({
                description: FF
              })
            },
            onBlur: () => {
              eF("description")
            }
          })
        }), (0, XF.jsx)(YF, {
          kind: LF,
          price: ZF.price,
          locked: aF,
          problem: CF("price"),
          onChange: FF => {
            JF({
              price: FF
            })
          },
          onBlur: () => {
            eF("price")
          }
        }), (0, XF.jsxs)(WF.e, {
          label: QF("creatorMonetise:skuLabel"),
          caption: wF ? QF("creatorMonetise:skuHint") : void 0,
          problem: CF("sku"),
          children: [wF && (0, XF.jsx)(qF.e, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: MF,
            defaultValue: ZF.sku,
            maxLength: GF.A,
            placeholderText: "membership" === LF ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: FF => {
              bF(), JF({
                sku: FF
              })
            },
            onBlur: () => {
              eF("sku")
            }
          }), !wF && (0, XF.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: ZF.sku
          })]
        }), AF && (0, XF.jsx)(WF.e, {
          label: QF("creatorMonetise:codeLabel"),
          children: (0, XF.jsx)(SF, {
            kind: LF,
            sku: ZF.sku
          })
        })]
      })
    }

    function YF(FF) {
      let {
        kind: LF,
        price: yF,
        locked: EF,
        problem: VF,
        onChange: ZF,
        onBlur: pF
      } = FF;
      const {
        t: uF
      } = (0, UF.H)();
      return (0, XF.jsx)(WF.e, {
        label: uF(`creatorMonetise:priceLabel_${LF}`),
        caption: uF(EF ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${LF}`, DF.e),
        problem: VF,
        children: (0, XF.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, XF.jsx)(OF.e, {
            kind: LF
          }), EF && (0, XF.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: yF
          }), !EF && (0, XF.jsx)(qF.e, {
            className: "CreatorProductEditorInput",
            defaultValue: yF,
            inputMode: "numeric",
            maxLength: GF.x[LF].max.toLocaleString("en").length + 1,
            ariaLabel: uF(`creatorMonetise:priceLabel_${LF}`),
            onValueChange: ZF,
            onBlur: pF
          })]
        })
      })
    }
    var xF = yF(9875),
      TF = yF(9851),
      iF = yF(9648);

    function dF(FF) {
      let {
        kind: LF,
        game: yF,
        product: VF,
        assets: ZF,
        onSaved: pF,
        close: uF
      } = FF;
      const {
        t: HF
      } = (0, UF.H)(), {
        userContext: rF
      } = (0, vF.e)(), AF = null === VF, [CF, JF] = (0, EF.useState)((() => null === VF ? (0, DF.y)(LF) : (0, DF.c)(VF))), [GF, eF] = (0, EF.useState)(new Set), [MF, wF] = (0, EF.useState)(!1), [aF, RF] = (0, EF.useState)(!1), [qF, gF] = (0, EF.useState)(!1), [fF, kF] = (0, EF.useState)(!1), [PF, nF] = (0, EF.useState)(!1), [WF, KF] = (0, EF.useState)(null);
      (0, EF.useEffect)((() => {
        if (AF) return (0, QF.i)((() => {
          (0, tF.h)()
        }))
      }), [AF]);
      const cF = (0, DF.f)(LF, CF, AF ? yF.products : null),
        mF = Object.keys(cF).length > 0,
        hF = (0, DF.t)(VF, CF),
        zF = FF => {
          KF(null), JF((LF => ({
            ...LF,
            ...FF
          })))
        },
        BF = FF => {
          pF(FF), uF()
        },
        oF = FF => {
          nF(!0), KF(null), (0, iF.n)(rF, {
            schematicId: yF.schematicId,
            sku: CF.sku,
            kind: LF,
            listing: FF,
            ...null === VF ? {} : {
              expectedVersion: VF.version
            }
          }).then((yF => {
            if ("saved" !== yF.outcome) {
              if ("conflict" === yF.outcome && null !== yF.product) {
                if (yF.product.kind === LF && (0, DF.w)(yF.product, FF) && null === yF.product.rejectionReason) return void BF(yF.product);
                pF(yF.product)
              }
              KF((0, DF.q)(yF, AF)), nF(!1)
            } else BF(yF.product)
          })).catch((FF => {
            console.error("Failed to save a creator product", FF), KF({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), nF(!1)
          }))
        },
        sF = null === VF ? null : VF.live,
        SF = null !== VF && null !== sF && (null !== VF.draft || (0, TF.l)(VF)) && (0, XF.jsx)(NF.R, {
          className: "CreatorProductEditorBackToLive",
          disabled: PF,
          onClick: () => {
            oF(sF)
          },
          children: HF(null === VF.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        lF = FF => {
          nF(!0), KF(null), FF.then((FF => {
            const {
              product: LF,
              problemKey: yF
            } = "deleted" in FF ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : FF;
            null !== yF || null === LF ? (null !== LF && pF(LF), kF(!1), KF({
              field: null,
              key: null !== yF && void 0 !== yF ? yF : "creatorMonetise:saveFailed"
            }), nF(!1)) : BF(LF)
          }))
        },
        OF = null !== WF && null === WF.field && (0, XF.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: HF(WF.key, DF.e)
        }),
        YF = null !== VF && (0, XF.jsxs)(XF.Fragment, {
          children: [SF, (0, XF.jsx)(xF.e, {
            product: VF,
            disabled: PF,
            asDeveloper: !1,
            askStop: () => {
              KF(null), kF(!0)
            },
            act: lF
          })]
        }),
        dF = `creatorMonetise:${AF?"add":"edit"}Title_${LF}`;
      return fF && null !== VF ? (0, XF.jsx)(xF.g, {
        product: VF,
        saving: PF,
        answer: OF,
        act: lF,
        onKeep: () => {
          kF(!1)
        }
      }) : (0, XF.jsxs)(bF.h, {
        close: uF,
        className: "CreatorProductEditor",
        title: aF ? "creatorMonetise:iconTitle" : dF,
        padStartsOn: "content",
        confirm: aF ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: hF || PF,
          loading: PF,
          onClick: () => {
            mF ? eF(new Set(Object.keys(cF))) : oF((0, DF.h)(CF))
          }
        },
        cancel: aF ? {
          text: "general:back",
          onClick: () => {
            RF(!1)
          }
        } : {
          text: "general:cancel",
          onClick: uF
        },
        footer: OF,
        children: [aF && (0, XF.jsx)(IF, {
          picked: CF.icon,
          assets: ZF,
          onPick: FF => {
            zF({
              icon: FF
            }), gF(!0), RF(!1)
          }
        }), !aF && (0, XF.jsx)(jF, {
          kind: LF,
          product: VF,
          statusAction: YF,
          form: CF,
          assets: ZF,
          skuFollowsName: AF && !MF,
          iconFollowsName: AF && !qF,
          showCode: void 0 === cF.sku,
          problemOf: FF => {
            if ((null === WF || void 0 === WF ? void 0 : WF.field) === FF) return HF(WF.key, DF.e);
            const LF = GF.has(FF) ? cF[FF] : void 0;
            return void 0 === LF ? null : HF(LF, DF.e)
          },
          update: zF,
          showProblem: FF => {
            eF((LF => new Set([...LF, FF])))
          },
          onSkuTyped: () => {
            wF(!0)
          },
          onPickIcon: () => {
            RF(!0)
          }
        })]
      })
    }
    var FL = yF(9866);
    const LL = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function yL(FF) {
      let {
        cD: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)();
      return (0, XF.jsxs)(eF.d, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, XF.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: LL.map(((FF, LF) => (0, XF.jsxs)("li", {
            children: [(0, XF.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: LF + 1
            }), yF(`creatorMonetise:${FF}`)]
          }, FF)))
        }), (0, XF.jsxs)(NF.i, {
          className: "CreatorProductEmptyAdd",
          onClick: LF,
          children: [(0, XF.jsx)(pF.b, {
            name: "plus"
          }), yF("creatorMonetise:add_product")]
        })]
      })
    }

    function EL(FF) {
      var LF;
      let {
        kind: yF,
        game: VF,
        countBySku: ZF,
        assets: uF,
        canEdit: HF,
        isDeveloper: rF,
        onProduct: AF,
        onDeleted: CF
      } = FF;
      const {
        t: JF
      } = (0, UF.H)(), [eF, bF] = (0, EF.useState)(void 0), vF = (0, EF.useMemo)((() => (0, TF.y)(VF.products.filter((FF => FF.kind === yF)))), [VF.products, yF]), QF = vF.filter((FF => "approved" === FF.status || "pendingReview" === FF.status)).length >= GF.p[yF], MF = HF && "product" === yF && 0 === vF.length, wF = (0, EF.useCallback)((FF => {
        bF(FF)
      }), []), aF = (0, EF.useCallback)((() => {
        bF(null)
      }), []), RF = (0, EF.useCallback)((() => {
        bF(void 0)
      }), []), qF = void 0 === eF || null === eF ? null : null !== (LF = vF.find((FF => FF.sku === eF))) && void 0 !== LF ? LF : null;
      return (0, XF.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, XF.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, XF.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, XF.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, XF.jsx)(OF.e, {
                kind: yF
              }), JF(`creatorMonetise:${yF}sTitle`)]
            }), 0 === vF.length && (0, XF.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: JF(`creatorMonetise:${yF}sBody`)
            }), "membership" === yF && HF && (0, XF.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: JF("creatorMonetise:membershipsBarSoon")
            })]
          }), HF && !MF && (0, XF.jsxs)(NF.d, {
            className: "CreatorProductListAdd",
            disabled: QF,
            onClick: aF,
            children: [(0, XF.jsx)(pF.b, {
              name: "plus"
            }), JF(`creatorMonetise:add_${yF}`)]
          })]
        }), HF && QF && (0, XF.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: JF(`creatorMonetise:full_${yF}`, {
            count: GF.p[yF]
          })
        }), 0 === vF.length && !HF && (0, XF.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: JF(`creatorMonetise:none_${yF}`)
        }), MF && (0, XF.jsx)(yL, {
          cD: aF
        }), vF.length > 0 && (0, XF.jsx)("ul", {
          className: "CreatorProductRows",
          children: vF.map((FF => {
            var LF;
            return (0, XF.jsx)(FL.e, {
              product: FF,
              count: null === ZF ? null : null !== (LF = ZF.get(FF.sku)) && void 0 !== LF ? LF : 0,
              assets: uF,
              isDeveloper: rF,
              onEdit: HF ? wF : void 0,
              onProduct: AF,
              onDeleted: CF
            }, FF.sku)
          }))
        }), void 0 !== eF && (null === eF || null !== qF) && (0, XF.jsx)(dF, {
          kind: yF,
          game: VF,
          product: qF,
          assets: uF,
          onSaved: AF,
          close: RF
        })]
      })
    }
    var VL = yF(430),
      UL = yF(4183),
      ZL = yF(9609);
    const pL = [{
        id: "superGems",
        icon: (0, XF.jsx)(UL.n, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, XF.jsx)(pF.b, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, XF.jsx)(UL.h, {})
      }],
      uL = [{
        id: "total",
        icon: (0, XF.jsx)(pF.b, {
          name: "coins"
        }),
        lead: !0
      }, ...ZL.g];

    function HL(FF) {
      let {
        label: LF,
        icon: yF,
        value: EF,
        lead: VF
      } = FF;
      return (0, XF.jsxs)(eF.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: wF()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: VF
        }),
        children: [(0, XF.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [yF, LF]
        }), (0, XF.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: EF
        })]
      })
    }

    function NL(FF) {
      let {
        state: LF,
        hasApproved: yF,
        earnings: EF
      } = FF;
      const {
        t: VF
      } = (0, UF.H)(), ZF = "loaded" === LF.status && (LF.data.superGems > 0 || LF.data.bySku.length > 0);
      return yF || ZF || "error" === LF.status ? (0, XF.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, XF.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, XF.jsx)(pF.b, {
            name: "coins"
          }), VF("creatorMonetise:salesTitle")]
        }), (0, XF.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: pL.map((FF => {
            let {
              id: yF,
              icon: EF,
              lead: UF
            } = FF;
            return (0, XF.jsx)(HL, {
              label: VF(`creatorMonetise:sales_${yF}`),
              icon: EF,
              value: "loaded" === LF.status ? LF.data[yF].toLocaleString() : "\u2026",
              lead: UF
            }, yF)
          }))
        }), "error" === LF.status && (0, XF.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: VF("creatorMonetise:salesFailed")
        }), null !== EF && (0, XF.jsxs)(XF.Fragment, {
          children: [(0, XF.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: uL.map((FF => {
              let {
                id: LF,
                icon: yF,
                lead: UF
              } = FF;
              return (0, XF.jsx)(HL, {
                label: VF(`creatorMonetise:earningsPerPlayer_${LF}`),
                icon: yF,
                value: (0, ZL.j)(EF[LF]),
                lead: UF
              }, LF)
            }))
          }), (0, XF.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: VF("creatorMonetise:earningsPerPlayerNote", {
              days: VL.jb
            })
          })]
        }), null === EF && (0, XF.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: VF("creatorMonetise:earningsPerPlayerNone", {
            days: VL.jb
          })
        })]
      }) : null
    }
    const rL = [];

    function AL(FF) {
      let {
        status: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)(), [ZF, uF] = (0, EF.useState)(!1), HF = (0, JF.x)(LF, !0).canAccept && VF.d, CF = (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)(pF.b, {
          name: JF.u.icon
        }), yF(JF.u.labelKey)]
      });
      return (0, XF.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, XF.jsx)("p", {
          children: yF(null !== LF.agreement ? "creatorMonetise:reacceptLine" : JF.u.lineKey)
        }), HF && (0, XF.jsx)(NF.i, {
          onClick: () => {
            uF(!0)
          },
          children: CF
        }), !HF && (0, XF.jsx)(NF.i, {
          to: rF.r.monetise,
          children: CF
        }), ZF && (0, XF.jsx)(AF.b, {
          close: () => {
            uF(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function CL(FF) {
      let {
        schematicId: LF,
        gameName: yF,
        published: VF,
        earnings: HF,
        isOwner: NF,
        isDeveloper: rF
      } = FF;
      const {
        t: AF
      } = (0, UF.H)(), {
        state: CF,
        onProduct: JF,
        onDeleted: GF
      } = (0, iF.q)(LF), eF = (0, iF.w)(LF), bF = (0, EF.useMemo)((() => "loaded" === eF.status ? new Map(eF.data.bySku.map((FF => {
        let {
          sku: LF,
          count: yF
        } = FF;
        return [LF, yF]
      }))) : null), [eF]), vF = (0, ZF.d)(), QF = "loaded" === CF.status ? CF.data.products : rL, MF = (0, EF.useMemo)((() => ({
        schematicId: LF,
        name: yF,
        published: VF,
        products: QF
      })), [LF, yF, VF, QF]);
      if ("loading" === CF.status) return (0, XF.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, XF.jsx)(uF.c, {})
      });
      if ("error" === CF.status) return (0, XF.jsx)("div", {
        className: "StudioPageMessage",
        children: AF("creatorMonetise:productsFailed")
      });
      const wF = QF.some((FF => "approved" === FF.status)),
        aF = rF && !NF && QF.some((FF => (0, TF.j)(FF)));
      return (0, XF.jsxs)(XF.Fragment, {
        children: [aF && (0, XF.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: AF("creatorMonetise:devOnly")
        }), wF && !VF && (0, XF.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, XF.jsx)(pF.b, {
            name: "lock"
          }), AF("creatorMonetise:gameUnpublished")]
        }), (0, XF.jsx)(NL, {
          state: eF,
          hasApproved: wF,
          earnings: HF
        }), (0, XF.jsx)(EL, {
          kind: "product",
          game: MF,
          countBySku: bF,
          assets: vF,
          canEdit: NF,
          isDeveloper: rF,
          onProduct: JF,
          onDeleted: GF
        }), (0, XF.jsx)(EL, {
          kind: "membership",
          game: MF,
          countBySku: bF,
          assets: vF,
          canEdit: NF,
          isDeveloper: rF,
          onProduct: JF,
          onDeleted: GF
        }), rF && !NF && (0, XF.jsx)(JL, {
          ownerDbId: CF.data.ownerDbId
        })]
      })
    }

    function JL(FF) {
      let {
        ownerDbId: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)();
      return (0, XF.jsxs)(HF.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, BF.b)(LF),
        children: [yF("creatorMonetise:creatorDashboard"), (0, XF.jsx)(pF.b, {
          name: "arrow-right"
        })]
      })
    }

    function GL(FF) {
      let {
        isDeveloper: LF,
        ...yF
      } = FF;
      const {
        t: EF
      } = (0, UF.H)(), VF = (0, JF.A)(void 0, {
        refresh: !0
      });
      if ("loading" === VF.kind) return (0, XF.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, XF.jsx)(uF.c, {})
      });
      if ("error" === VF.kind) return (0, XF.jsx)("div", {
        className: "StudioPageMessage",
        children: EF("creatorMonetise:failedToLoad")
      });
      const {
        tab: ZF
      } = VF.status;
      return (0, XF.jsxs)(XF.Fragment, {
        children: ["monetiseManage" === ZF && (0, XF.jsx)(CL, {
          ...yF,
          isOwner: !0,
          isDeveloper: LF
        }), "monetiseRevoked" === ZF && (0, XF.jsx)(CF.b, {
          status: VF.status
        }), "monetiseOnboarding" === ZF && (0, XF.jsx)(AL, {
          status: VF.status
        }), null === ZF && (0, XF.jsx)("div", {
          className: "StudioPageMessage",
          children: EF("creatorMonetise:notOpenYet")
        })]
      })
    }

    function eL(FF) {
      let {
        isOwner: LF,
        isDeveloper: yF,
        ...EF
      } = FF;
      return (0, XF.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [LF && (0, XF.jsx)(GL, {
          ...EF,
          isDeveloper: yF
        }), !LF && (0, XF.jsx)(CL, {
          ...EF,
          isOwner: !1,
          isDeveloper: yF
        })]
      })
    }
  },
  9609: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => rF,
      g: () => NF,
      j: () => HF
    });
    var EF = yF(9597),
      VF = yF(419),
      UF = yF(1469),
      ZF = yF(4183),
      pF = yF(1803),
      uF = yF(1343);

    function HF(FF) {
      const LF = (0, EF.d)(FF);
      return 0 === LF ? (0, VF.C)(Math.round(FF)) : FF.toLocaleString(void 0, {
        minimumFractionDigits: LF,
        maximumFractionDigits: LF
      })
    }
    const NF = [{
      id: "superGems",
      icon: (0, uF.jsx)(ZF.n, {})
    }, {
      id: "memberCores",
      icon: (0, uF.jsx)(ZF.h, {})
    }];

    function rF(FF) {
      let {
        earnings: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)();
      return null === LF ? (0, uF.jsx)("td", {
        children: "-"
      }) : (0, uF.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, uF.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: HF(LF.total)
        }), (0, uF.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: NF.map((FF => {
            let {
              id: EF,
              icon: VF
            } = FF;
            const UF = yF(`creatorMonetise:earningsPerPlayer_${EF}`),
              ZF = HF(LF[EF]);
            return (0, uF.jsx)(pF.e, {
              tooltipInner: UF,
              hoverOnly: !0,
              children: (0, uF.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${UF}: ${ZF}`,
                children: [VF, ZF]
              })
            }, EF)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);