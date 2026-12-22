export const id = 172;
export const ids = [172];
export const modules = {
  43805: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => JL
    });
    eI(7778), eI(9485), eI(9449);
    var AI = eI(73),
      XI = eI(7766),
      aI = eI(1438),
      KI = eI(7695),
      SI = eI(1771),
      fI = eI(1864),
      GI = eI(1921),
      uI = eI(1853),
      yI = eI(1950),
      TI = eI(9473),
      HI = eI(9478),
      vI = eI(7758),
      cI = eI(9505),
      JI = eI(1533),
      BI = eI(1743),
      hI = eI(1367),
      pI = eI(915),
      zI = eI(1309),
      dI = eI.n(zI),
      CI = eI(9522),
      wI = eI(4953),
      mI = eI(2203),
      UI = eI(7032),
      sI = eI(9720),
      WI = eI(9514),
      FI = eI(1336);
    const lI = 40,
      nI = (0, AI.memo)((function(II) {
        let {
          name: LI,
          assets: eI,
          picked: AI,
          onPick: XI
        } = II;
        const aI = (0, CI.o)(LI) ? (0, WI.h)(LI) : LI;
        return (0, FI.jsx)("button", {
          type: "button",
          className: dI()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: AI
          }),
          title: aI,
          "aria-label": aI,
          "aria-pressed": AI,
          onClick: () => {
            XI(LI)
          },
          children: (0, FI.jsx)(sI.c, {
            name: LI,
            assets: eI
          })
        })
      }));

    function DI(II) {
      let {
        names: LI,
        assets: eI,
        picked: AI,
        onPick: XI
      } = II;
      const aI = (0, UI.c)();
      return (0, FI.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (aI ? LI : LI.slice(0, lI)).map((II => (0, FI.jsx)(nI, {
          name: II,
          assets: eI,
          picked: II === AI,
          onPick: XI
        }, II)))
      })
    }

    function OI(II) {
      let {
        picked: LI,
        assets: eI,
        onPick: XI
      } = II;
      const {
        t: KI
      } = (0, aI.C)(), [SI, fI] = (0, AI.useState)((() => (0, CI.o)(LI) ? "symbols" : "items")), [GI, uI] = (0, AI.useState)(""), yI = (0, WI.l)(GI), TI = "" !== yI, {
        shown: HI,
        total: vI
      } = (0, AI.useMemo)((() => (0, WI.d)(SI, yI)), [SI, yI]), cI = (0, AI.useMemo)((() => [{
        value: "items",
        label: KI("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: KI("creatorMonetise:iconKind_symbols")
      }]), [KI]);
      return (0, FI.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, FI.jsx)(mI.c, {
          className: "CreatorProductIconSearch",
          placeholderText: KI("creatorMonetise:iconSearch"),
          ariaLabel: KI("creatorMonetise:iconSearch"),
          onValueChange: uI,
          enterKeyHint: "search",
          passEscape: !0
        }), !TI && (0, FI.jsx)(wI.b, {
          className: "CreatorProductIconKind",
          options: cI,
          value: SI,
          onChange: fI,
          ariaLabel: KI("creatorMonetise:iconKindLabel")
        }), 0 === vI && (0, FI.jsx)("div", {
          className: "CreatorProductIconNote",
          children: KI("creatorMonetise:iconNone")
        }), (0, FI.jsx)(DI, {
          names: HI,
          assets: eI,
          picked: LI,
          onPick: XI
        }, TI ? `search:${yI}` : SI), HI.length < vI && (0, FI.jsx)("div", {
          className: "CreatorProductIconNote",
          children: KI(TI ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: HI.length,
            total: vI.toLocaleString()
          })
        })]
      })
    }
    var MI = eI(9510),
      NI = eI(7818),
      ZI = eI(763),
      jI = eI(4046),
      QI = eI(5282),
      iI = eI(5322);

    function VI(II) {
      let {
        code: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)(), [XI, KI] = (0, iI.i)(), fI = (0, AI.useRef)(null), GI = eI(XI ? "general:copied" : "general:copy");
      return (0, FI.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, FI.jsx)("pre", {
          ref: fI,
          className: "CodeSnippetText",
          children: LI
        }), (0, FI.jsx)("button", {
          type: "button",
          className: dI()("CodeSnippetCopy", {
            CodeSnippetCopied: XI
          }),
          title: GI,
          "aria-label": GI,
          onClick: () => {
            (0, QI.f)(LI).then(KI, (II => {
              console.error("Failed to copy a code snippet", II), document.getSelection().selectAllChildren(fI.current)
            }))
          },
          children: (0, FI.jsx)(SI.d, {
            name: XI ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var EI = eI(9694);
    const xI = {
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

    function YI(II, LI, eI) {
      const AI = JSON.stringify(LI),
        {
          promptMethod: XI,
          callback: aI,
          idParam: KI
        } = xI[II];
      return [`// ${eI.prompt}`, `// ${XI}(playerId, ${AI})`, "", aI, `\tif (${KI} === ${AI}) {`, `\t\t// ${eI.grant}`, "\t}", "}"].join("\n")
    }

    function rI(II) {
      let {
        kind: LI,
        sku: eI
      } = II;
      const {
        t: AI
      } = (0, aI.C)();
      return (0, FI.jsxs)(FI.Fragment, {
        children: [(0, FI.jsx)(VI, {
          code: YI(LI, eI, {
            prompt: AI(`creatorMonetise:codePrompt_${LI}`),
            grant: AI(`creatorMonetise:codeGrant_${LI}`)
          })
        }), (0, FI.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: EI.i,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: II => {
            (0, jI.e)(II, `${ZI.e}${EI.i}`)
          },
          children: [AI("creatorMonetise:codeExample"), (0, FI.jsx)(SI.d, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var RI = eI(9725),
      qI = eI(9723);

    function tI(II) {
      let {
        kind: LI,
        product: eI,
        statusAction: XI,
        form: KI,
        assets: fI,
        skuFollowsName: GI,
        iconFollowsName: yI,
        showCode: TI,
        problemOf: HI,
        update: vI,
        showProblem: JI,
        onSkuTyped: BI,
        onPickIcon: hI
      } = II;
      const {
        t: pI
      } = (0, aI.C)(), zI = (0, AI.useRef)(null), dI = null === eI, CI = "membership" === LI && null != (null === eI || void 0 === eI ? void 0 : eI.live), wI = HI("icon");
      return (0, FI.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== eI && (0, FI.jsx)(RI.k, {
          product: eI,
          action: XI
        }), (0, FI.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, FI.jsxs)(uI.W, {
            className: "CreatorProductEditorIcon",
            ariaLabel: pI("creatorMonetise:iconChange"),
            onClick: hI,
            children: [(0, FI.jsx)(sI.c, {
              name: KI.icon,
              assets: fI
            }), (0, FI.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, FI.jsx)(SI.d, {
                name: "pen"
              })
            })]
          }), (0, FI.jsx)(NI.g, {
            label: pI("creatorMonetise:nameLabel"),
            problem: HI("name"),
            children: (0, FI.jsx)(mI.c, {
              className: "CreatorProductEditorInput",
              defaultValue: KI.name,
              maxLength: cI.r,
              placeholderText: pI(`creatorMonetise:namePlaceholder_${LI}`),
              onValueChange: II => {
                const eI = yI ? {
                  icon: (0, MI.p)(LI, II)
                } : {};
                if (!GI) return void vI({
                  name: II,
                  ...eI
                });
                const AI = (0, MI.q)(II);
                zI.current && (zI.current.value = AI), vI({
                  name: II,
                  ...eI,
                  sku: AI
                })
              },
              onBlur: () => {
                JI("name")
              }
            })
          })]
        }), null !== wI && (0, FI.jsx)(NI.g, {
          problem: wI
        }), (0, FI.jsx)(NI.g, {
          label: pI(`creatorMonetise:descriptionLabel_${LI}`),
          caption: KI.description.length >= .75 * cI.g ? `${KI.description.length} / ${cI.g}` : void 0,
          problem: HI("description"),
          children: (0, FI.jsx)(mI.c, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: KI.description,
            maxLength: cI.g,
            placeholderText: pI(`creatorMonetise:descriptionPlaceholder_${LI}`),
            onValueChange: II => {
              vI({
                description: II
              })
            },
            onBlur: () => {
              JI("description")
            }
          })
        }), (0, FI.jsx)(gI, {
          kind: LI,
          price: KI.price,
          locked: CI,
          problem: HI("price"),
          onChange: II => {
            vI({
              price: II
            })
          },
          onBlur: () => {
            JI("price")
          }
        }), (0, FI.jsxs)(NI.g, {
          label: pI("creatorMonetise:skuLabel"),
          caption: dI ? pI("creatorMonetise:skuHint") : void 0,
          problem: HI("sku"),
          children: [dI && (0, FI.jsx)(mI.c, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: zI,
            defaultValue: KI.sku,
            maxLength: cI.x,
            placeholderText: "membership" === LI ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: II => {
              BI(), vI({
                sku: II
              })
            },
            onBlur: () => {
              JI("sku")
            }
          }), !dI && (0, FI.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: KI.sku
          })]
        }), TI && (0, FI.jsx)(NI.g, {
          label: pI("creatorMonetise:codeLabel"),
          children: (0, FI.jsx)(rI, {
            kind: LI,
            sku: KI.sku
          })
        })]
      })
    }

    function gI(II) {
      let {
        kind: LI,
        price: eI,
        locked: AI,
        problem: XI,
        onChange: KI,
        onBlur: SI
      } = II;
      const {
        t: fI
      } = (0, aI.C)();
      return (0, FI.jsx)(NI.g, {
        label: fI(`creatorMonetise:priceLabel_${LI}`),
        caption: fI(AI ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${LI}`, MI.g),
        problem: XI,
        children: (0, FI.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, FI.jsx)(qI.c, {
            kind: LI
          }), AI && (0, FI.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: eI
          }), !AI && (0, FI.jsx)(mI.c, {
            className: "CreatorProductEditorInput",
            defaultValue: eI,
            inputMode: "numeric",
            maxLength: cI.t[LI].max.toLocaleString("en").length + 1,
            ariaLabel: fI(`creatorMonetise:priceLabel_${LI}`),
            onValueChange: KI,
            onBlur: SI
          })]
        })
      })
    }
    var PI = eI(9709),
      bI = eI(9687),
      kI = eI(9494);

    function oI(II) {
      let {
        kind: LI,
        game: eI,
        product: XI,
        assets: KI,
        onSaved: SI,
        close: fI
      } = II;
      const {
        t: GI
      } = (0, aI.C)(), {
        userContext: yI
      } = (0, hI.d)(), TI = null === XI, [HI, vI] = (0, AI.useState)((() => null === XI ? (0, MI.B)(LI) : (0, MI.d)(XI))), [cI, JI] = (0, AI.useState)(new Set), [zI, dI] = (0, AI.useState)(!1), [CI, wI] = (0, AI.useState)(!1), [mI, UI] = (0, AI.useState)(!1), [sI, lI] = (0, AI.useState)(!1), [nI, DI] = (0, AI.useState)(!1), [NI, ZI] = (0, AI.useState)(null);
      (0, AI.useEffect)((() => {
        if (TI) return (0, pI.f)((() => {
          (0, WI.f)()
        }))
      }), [TI]);
      const jI = (0, MI.h)(LI, HI, TI ? eI.products : null),
        QI = Object.keys(jI).length > 0,
        iI = (0, MI.w)(XI, HI),
        VI = II => {
          ZI(null), vI((LI => ({
            ...LI,
            ...II
          })))
        },
        EI = II => {
          SI(II), fI()
        },
        xI = II => {
          DI(!0), ZI(null), (0, kI.o)(yI, {
            schematicId: eI.schematicId,
            sku: HI.sku,
            kind: LI,
            listing: II,
            ...null === XI ? {} : {
              expectedVersion: XI.version
            }
          }).then((eI => {
            if ("saved" !== eI.outcome) {
              if ("conflict" === eI.outcome && null !== eI.product) {
                if (eI.product.kind === LI && (0, MI.z)(eI.product, II) && null === eI.product.rejectionReason) return void EI(eI.product);
                SI(eI.product)
              }
              ZI((0, MI.s)(eI, TI)), DI(!1)
            } else EI(eI.product)
          })).catch((II => {
            console.error("Failed to save a creator product", II), ZI({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), DI(!1)
          }))
        },
        YI = null === XI ? null : XI.live,
        rI = null !== XI && null !== YI && (null !== XI.draft || (0, bI.m)(XI)) && (0, FI.jsx)(uI.W, {
          className: "CreatorProductEditorBackToLive",
          disabled: nI,
          onClick: () => {
            xI(YI)
          },
          children: GI(null === XI.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        RI = II => {
          DI(!0), ZI(null), II.then((II => {
            const {
              product: LI,
              problemKey: eI
            } = "deleted" in II ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : II;
            null !== eI || null === LI ? (null !== LI && SI(LI), lI(!1), ZI({
              field: null,
              key: null !== eI && void 0 !== eI ? eI : "creatorMonetise:saveFailed"
            }), DI(!1)) : EI(LI)
          }))
        },
        qI = null !== NI && null === NI.field && (0, FI.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: GI(NI.key, MI.g)
        }),
        gI = null !== XI && (0, FI.jsxs)(FI.Fragment, {
          children: [rI, (0, FI.jsx)(PI.d, {
            product: XI,
            disabled: nI,
            asDeveloper: !1,
            askStop: () => {
              ZI(null), lI(!0)
            },
            act: RI
          })]
        }),
        oI = `creatorMonetise:${TI?"add":"edit"}Title_${LI}`;
      return sI && null !== XI ? (0, FI.jsx)(PI.f, {
        product: XI,
        saving: nI,
        answer: qI,
        act: RI,
        onKeep: () => {
          lI(!1)
        }
      }) : (0, FI.jsxs)(BI.j, {
        close: fI,
        className: "CreatorProductEditor",
        title: CI ? "creatorMonetise:iconTitle" : oI,
        padStartsOn: "content",
        confirm: CI ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: iI || nI,
          loading: nI,
          onClick: () => {
            QI ? JI(new Set(Object.keys(jI))) : xI((0, MI.l)(HI))
          }
        },
        cancel: CI ? {
          text: "general:back",
          onClick: () => {
            wI(!1)
          }
        } : {
          text: "general:cancel",
          onClick: fI
        },
        footer: qI,
        children: [CI && (0, FI.jsx)(OI, {
          picked: HI.icon,
          assets: KI,
          onPick: II => {
            VI({
              icon: II
            }), UI(!0), wI(!1)
          }
        }), !CI && (0, FI.jsx)(tI, {
          kind: LI,
          product: XI,
          statusAction: gI,
          form: HI,
          assets: KI,
          skuFollowsName: TI && !zI,
          iconFollowsName: TI && !mI,
          showCode: void 0 === jI.sku,
          problemOf: II => {
            if ((null === NI || void 0 === NI ? void 0 : NI.field) === II) return GI(NI.key, MI.g);
            const LI = cI.has(II) ? jI[II] : void 0;
            return void 0 === LI ? null : GI(LI, MI.g)
          },
          update: VI,
          showProblem: II => {
            JI((LI => new Set([...LI, II])))
          },
          onSkuTyped: () => {
            dI(!0)
          },
          onPickIcon: () => {
            wI(!0)
          }
        })]
      })
    }
    var IL = eI(9705);
    const LL = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function eL(II) {
      let {
        fn: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)();
      return (0, FI.jsxs)(JI.b, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, FI.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: LL.map(((II, LI) => (0, FI.jsxs)("li", {
            children: [(0, FI.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: LI + 1
            }), eI(`creatorMonetise:${II}`)]
          }, II)))
        }), (0, FI.jsxs)(uI.k, {
          className: "CreatorProductEmptyAdd",
          onClick: LI,
          children: [(0, FI.jsx)(SI.d, {
            name: "plus"
          }), eI("creatorMonetise:add_product")]
        })]
      })
    }

    function AL(II) {
      var LI;
      let {
        kind: eI,
        game: XI,
        countBySku: KI,
        assets: fI,
        canEdit: GI,
        isDeveloper: yI,
        onProduct: TI,
        onDeleted: HI
      } = II;
      const {
        t: vI
      } = (0, aI.C)(), [JI, BI] = (0, AI.useState)(void 0), hI = (0, AI.useMemo)((() => (0, bI.B)(XI.products.filter((II => II.kind === eI)))), [XI.products, eI]), pI = hI.filter((II => "approved" === II.status || "pendingReview" === II.status)).length >= cI.l[eI], zI = GI && "product" === eI && 0 === hI.length, dI = (0, AI.useCallback)((II => {
        BI(II)
      }), []), CI = (0, AI.useCallback)((() => {
        BI(null)
      }), []), wI = (0, AI.useCallback)((() => {
        BI(void 0)
      }), []), mI = void 0 === JI || null === JI ? null : null !== (LI = hI.find((II => II.sku === JI))) && void 0 !== LI ? LI : null;
      return (0, FI.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, FI.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, FI.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, FI.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, FI.jsx)(qI.c, {
                kind: eI
              }), vI(`creatorMonetise:${eI}sTitle`)]
            }), 0 === hI.length && (0, FI.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: vI(`creatorMonetise:${eI}sBody`)
            }), "membership" === eI && GI && (0, FI.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: vI("creatorMonetise:membershipsBarSoon")
            })]
          }), GI && !zI && (0, FI.jsxs)(uI.f, {
            className: "CreatorProductListAdd",
            disabled: pI,
            onClick: CI,
            children: [(0, FI.jsx)(SI.d, {
              name: "plus"
            }), vI(`creatorMonetise:add_${eI}`)]
          })]
        }), GI && pI && (0, FI.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: vI(`creatorMonetise:full_${eI}`, {
            count: cI.l[eI]
          })
        }), 0 === hI.length && !GI && (0, FI.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: vI(`creatorMonetise:none_${eI}`)
        }), zI && (0, FI.jsx)(eL, {
          fn: CI
        }), hI.length > 0 && (0, FI.jsx)("ul", {
          className: "CreatorProductRows",
          children: hI.map((II => {
            var LI;
            return (0, FI.jsx)(IL.c, {
              product: II,
              count: null === KI ? null : null !== (LI = KI.get(II.sku)) && void 0 !== LI ? LI : 0,
              assets: fI,
              isDeveloper: yI,
              onEdit: GI ? dI : void 0,
              onProduct: TI,
              onDeleted: HI
            }, II.sku)
          }))
        }), void 0 !== JI && (null === JI || null !== mI) && (0, FI.jsx)(oI, {
          kind: eI,
          game: XI,
          product: mI,
          assets: fI,
          onSaved: TI,
          close: wI
        })]
      })
    }
    var XL = eI(435),
      aL = eI(4089),
      KL = eI(9464);
    const SL = [{
        id: "superGems",
        icon: (0, FI.jsx)(aL.l, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, FI.jsx)(SI.d, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, FI.jsx)(aL.g, {})
      }],
      fL = [{
        id: "total",
        icon: (0, FI.jsx)(SI.d, {
          name: "coins"
        }),
        lead: !0
      }, ...KL.f];

    function GL(II) {
      let {
        label: LI,
        icon: eI,
        value: AI,
        lead: XI
      } = II;
      return (0, FI.jsxs)(JI.b, {
        level: 2,
        surface: "card",
        as: "li",
        className: dI()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: XI
        }),
        children: [(0, FI.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [eI, LI]
        }), (0, FI.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: AI
        })]
      })
    }

    function uL(II) {
      let {
        state: LI,
        hasApproved: eI,
        earnings: AI
      } = II;
      const {
        t: XI
      } = (0, aI.C)(), KI = "loaded" === LI.status && (LI.data.superGems > 0 || LI.data.bySku.length > 0);
      return eI || KI || "error" === LI.status ? (0, FI.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, FI.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, FI.jsx)(SI.d, {
            name: "coins"
          }), XI("creatorMonetise:salesTitle")]
        }), (0, FI.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: SL.map((II => {
            let {
              id: eI,
              icon: AI,
              lead: aI
            } = II;
            return (0, FI.jsx)(GL, {
              label: XI(`creatorMonetise:sales_${eI}`),
              icon: AI,
              value: "loaded" === LI.status ? LI.data[eI].toLocaleString() : "\u2026",
              lead: aI
            }, eI)
          }))
        }), "error" === LI.status && (0, FI.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: XI("creatorMonetise:salesFailed")
        }), null !== AI && (0, FI.jsxs)(FI.Fragment, {
          children: [(0, FI.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: fL.map((II => {
              let {
                id: LI,
                icon: eI,
                lead: aI
              } = II;
              return (0, FI.jsx)(GL, {
                label: XI(`creatorMonetise:earningsPerPlayer_${LI}`),
                icon: eI,
                value: (0, KL.i)(AI[LI]),
                lead: aI
              }, LI)
            }))
          }), (0, FI.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: XI("creatorMonetise:earningsPerPlayerNote", {
              days: XL.nb
            })
          })]
        }), null === AI && (0, FI.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: XI("creatorMonetise:earningsPerPlayerNone", {
            days: XL.nb
          })
        })]
      }) : null
    }
    const yL = [];

    function TL(II) {
      let {
        status: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)(), [KI, fI] = (0, AI.useState)(!1), GI = (0, vI.w)(LI, !0).canAccept && XI.b, HI = (0, FI.jsxs)(FI.Fragment, {
        children: [(0, FI.jsx)(SI.d, {
          name: vI.s.icon
        }), eI(vI.s.labelKey)]
      });
      return (0, FI.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, FI.jsx)("p", {
          children: eI(null !== LI.agreement ? "creatorMonetise:reacceptLine" : vI.s.lineKey)
        }), GI && (0, FI.jsx)(uI.k, {
          onClick: () => {
            fI(!0)
          },
          children: HI
        }), !GI && (0, FI.jsx)(uI.k, {
          to: yI.x.monetise,
          children: HI
        }), KI && (0, FI.jsx)(TI.d, {
          close: () => {
            fI(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function HL(II) {
      let {
        schematicId: LI,
        gameName: eI,
        published: XI,
        earnings: GI,
        isOwner: uI,
        isDeveloper: yI
      } = II;
      const {
        t: TI
      } = (0, aI.C)(), {
        state: HI,
        onProduct: vI,
        onDeleted: cI
      } = (0, kI.p)(LI), JI = (0, kI.y)(LI), BI = (0, AI.useMemo)((() => "loaded" === JI.status ? new Map(JI.data.bySku.map((II => {
        let {
          sku: LI,
          count: eI
        } = II;
        return [LI, eI]
      }))) : null), [JI]), hI = (0, KI.b)(), pI = "loaded" === HI.status ? HI.data.products : yL, zI = (0, AI.useMemo)((() => ({
        schematicId: LI,
        name: eI,
        published: XI,
        products: pI
      })), [LI, eI, XI, pI]);
      if ("loading" === HI.status) return (0, FI.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, FI.jsx)(fI.e, {})
      });
      if ("error" === HI.status) return (0, FI.jsx)("div", {
        className: "StudioPageMessage",
        children: TI("creatorMonetise:productsFailed")
      });
      const dI = pI.some((II => "approved" === II.status)),
        CI = yI && !uI && pI.some((II => (0, bI.i)(II)));
      return (0, FI.jsxs)(FI.Fragment, {
        children: [CI && (0, FI.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: TI("creatorMonetise:devOnly")
        }), dI && !XI && (0, FI.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, FI.jsx)(SI.d, {
            name: "lock"
          }), TI("creatorMonetise:gameUnpublished")]
        }), (0, FI.jsx)(uL, {
          state: JI,
          hasApproved: dI,
          earnings: GI
        }), (0, FI.jsx)(AL, {
          kind: "product",
          game: zI,
          countBySku: BI,
          assets: hI,
          canEdit: uI,
          isDeveloper: yI,
          onProduct: vI,
          onDeleted: cI
        }), (0, FI.jsx)(AL, {
          kind: "membership",
          game: zI,
          countBySku: BI,
          assets: hI,
          canEdit: uI,
          isDeveloper: yI,
          onProduct: vI,
          onDeleted: cI
        }), yI && !uI && (0, FI.jsx)(vL, {
          ownerDbId: HI.data.ownerDbId
        })]
      })
    }

    function vL(II) {
      let {
        ownerDbId: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)();
      return (0, FI.jsxs)(GI.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, EI.e)(LI),
        children: [eI("creatorMonetise:creatorDashboard"), (0, FI.jsx)(SI.d, {
          name: "arrow-right"
        })]
      })
    }

    function cL(II) {
      let {
        isDeveloper: LI,
        ...eI
      } = II;
      const {
        t: AI
      } = (0, aI.C)(), XI = (0, vI.x)(void 0, {
        refresh: !0
      });
      if ("loading" === XI.kind) return (0, FI.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, FI.jsx)(fI.e, {})
      });
      if ("error" === XI.kind) return (0, FI.jsx)("div", {
        className: "StudioPageMessage",
        children: AI("creatorMonetise:failedToLoad")
      });
      const {
        tab: KI
      } = XI.status;
      return (0, FI.jsxs)(FI.Fragment, {
        children: ["monetiseManage" === KI && (0, FI.jsx)(HL, {
          ...eI,
          isOwner: !0,
          isDeveloper: LI
        }), "monetiseRevoked" === KI && (0, FI.jsx)(HI.c, {
          status: XI.status
        }), "monetiseOnboarding" === KI && (0, FI.jsx)(TL, {
          status: XI.status
        }), null === KI && (0, FI.jsx)("div", {
          className: "StudioPageMessage",
          children: AI("creatorMonetise:notOpenYet")
        })]
      })
    }

    function JL(II) {
      let {
        isOwner: LI,
        isDeveloper: eI,
        ...AI
      } = II;
      return (0, FI.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [LI && (0, FI.jsx)(cL, {
          ...AI,
          isDeveloper: eI
        }), !LI && (0, FI.jsx)(HL, {
          ...AI,
          isOwner: !1,
          isDeveloper: eI
        })]
      })
    }
  },
  9464: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      f: () => uI,
      i: () => GI
    });
    var AI = eI(9451),
      XI = eI(424),
      aI = eI(1438),
      KI = eI(4089),
      SI = eI(1745),
      fI = eI(1336);

    function GI(II) {
      const LI = (0, AI.c)(II);
      return 0 === LI ? (0, XI.D)(Math.round(II)) : II.toLocaleString(void 0, {
        minimumFractionDigits: LI,
        maximumFractionDigits: LI
      })
    }
    const uI = [{
      id: "superGems",
      icon: (0, fI.jsx)(KI.l, {})
    }, {
      id: "memberCores",
      icon: (0, fI.jsx)(KI.g, {})
    }];

    function yI(II) {
      let {
        earnings: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)();
      return null === LI ? (0, fI.jsx)("td", {
        children: "-"
      }) : (0, fI.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, fI.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: GI(LI.total)
        }), (0, fI.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: uI.map((II => {
            let {
              id: AI,
              icon: XI
            } = II;
            const aI = eI(`creatorMonetise:earningsPerPlayer_${AI}`),
              KI = GI(LI[AI]);
            return (0, fI.jsx)(SI.c, {
              tooltipInner: aI,
              hoverOnly: !0,
              children: (0, fI.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${aI}: ${KI}`,
                children: [XI, KI]
              })
            }, AI)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);