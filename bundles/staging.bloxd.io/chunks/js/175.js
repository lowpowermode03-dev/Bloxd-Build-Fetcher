export const id = 175;
export const ids = [175];
export const modules = {
  44321: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => uw
    });
    iK(8724), iK(10476), iK(10485);
    var pK = iK(59),
      aK = iK(1496),
      AK = iK(8662),
      XK = iK(1884),
      VK = iK(1988),
      rK = iK(2029),
      QK = iK(1974),
      WK = iK(2060),
      UK = iK(10519),
      vK = iK(10525),
      sK = iK(8047),
      jK = iK(10553),
      tK = iK(1574),
      RK = iK(1856),
      cK = iK(1397),
      PK = iK(896),
      uK = iK(1340),
      YK = iK.n(uK),
      qK = iK(10572),
      gK = iK(5819),
      IK = iK(2337),
      LK = iK(7892),
      HK = iK(10803),
      hK = iK(10565),
      NK = iK(1368);
    const bK = 40,
      CK = (0, pK.memo)((function(KK) {
        let {
          name: wK,
          assets: iK,
          picked: pK,
          onPick: aK
        } = KK;
        const AK = (0, qK.j)(wK) ? (0, hK.f)(wK) : wK;
        return (0, NK.jsx)("button", {
          type: "button",
          className: YK()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: pK
          }),
          title: AK,
          "aria-label": AK,
          "aria-pressed": pK,
          onClick: () => {
            aK(wK)
          },
          children: (0, NK.jsx)(HK.c, {
            name: wK,
            assets: iK
          })
        })
      }));

    function DK(KK) {
      let {
        names: wK,
        assets: iK,
        picked: pK,
        onPick: aK
      } = KK;
      const AK = (0, LK.e)();
      return (0, NK.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (AK ? wK : wK.slice(0, bK)).map((KK => (0, NK.jsx)(CK, {
          name: KK,
          assets: iK,
          picked: KK === pK,
          onPick: aK
        }, KK)))
      })
    }

    function JK(KK) {
      let {
        picked: wK,
        assets: iK,
        onPick: AK
      } = KK;
      const {
        t: XK
      } = (0, aK.C)(), [VK, rK] = (0, pK.useState)((() => (0, qK.j)(wK) ? "symbols" : "items")), [QK, WK] = (0, pK.useState)(""), UK = (0, hK.g)(QK), vK = "" !== UK, {
        shown: sK,
        total: jK
      } = (0, pK.useMemo)((() => (0, hK.b)(VK, UK)), [VK, UK]), tK = (0, pK.useMemo)((() => [{
        value: "items",
        label: XK("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: XK("creatorMonetise:iconKind_symbols")
      }]), [XK]);
      return (0, NK.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, NK.jsx)(IK.d, {
          className: "CreatorProductIconSearch",
          placeholderText: XK("creatorMonetise:iconSearch"),
          ariaLabel: XK("creatorMonetise:iconSearch"),
          onValueChange: WK,
          enterKeyHint: "search",
          passEscape: !0
        }), !vK && (0, NK.jsx)(gK.e, {
          className: "CreatorProductIconKind",
          options: tK,
          value: VK,
          onChange: rK,
          ariaLabel: XK("creatorMonetise:iconKindLabel")
        }), 0 === jK && (0, NK.jsx)("div", {
          className: "CreatorProductIconNote",
          children: XK("creatorMonetise:iconNone")
        }), (0, NK.jsx)(DK, {
          names: sK,
          assets: iK,
          picked: wK,
          onPick: AK
        }, vK ? `search:${UK}` : VK), sK.length < jK && (0, NK.jsx)("div", {
          className: "CreatorProductIconNote",
          children: XK(vK ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: sK.length,
            total: jK.toLocaleString()
          })
        })]
      })
    }
    var MK = iK(10557),
      OK = iK(8753),
      dK = iK(730),
      fK = iK(4912),
      eK = iK(6135),
      oK = iK(6171);

    function FK(KK) {
      let {
        code: wK
      } = KK;
      const {
        t: iK
      } = (0, aK.C)(), [AK, VK] = (0, oK.n)(), rK = (0, pK.useRef)(null), QK = iK(AK ? "general:copied" : "general:copy");
      return (0, NK.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, NK.jsx)("pre", {
          ref: rK,
          className: "CodeSnippetText",
          children: wK
        }), (0, NK.jsx)("button", {
          type: "button",
          className: YK()("CodeSnippetCopy", {
            CodeSnippetCopied: AK
          }),
          title: QK,
          "aria-label": QK,
          onClick: () => {
            (0, eK.h)(wK).then(VK, (KK => {
              console.error("Failed to copy a code snippet", KK), document.getSelection().selectAllChildren(rK.current)
            }))
          },
          children: (0, NK.jsx)(XK.b, {
            name: AK ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var ZK = iK(10478);
    const xK = {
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

    function yK(KK, wK, iK) {
      const pK = JSON.stringify(wK),
        {
          promptMethod: aK,
          callback: AK,
          idParam: XK
        } = xK[KK];
      return [`// ${iK.prompt}`, `// ${aK}(playerId, ${pK})`, "", AK, `\tif (${XK} === ${pK}) {`, `\t\t// ${iK.grant}`, "\t}", "}"].join("\n")
    }

    function zK(KK) {
      let {
        kind: wK,
        sku: iK
      } = KK;
      const {
        t: pK
      } = (0, aK.C)();
      return (0, NK.jsxs)(NK.Fragment, {
        children: [(0, NK.jsx)(FK, {
          code: yK(wK, iK, {
            prompt: pK(`creatorMonetise:codePrompt_${wK}`),
            grant: pK(`creatorMonetise:codeGrant_${wK}`)
          })
        }), (0, NK.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: ZK.h,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: KK => {
            (0, fK.f)(KK, `${dK.c}${ZK.h}`)
          },
          children: [pK("creatorMonetise:codeExample"), (0, NK.jsx)(XK.b, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var SK = iK(10825),
      mK = iK(10777);

    function TK(KK) {
      let {
        kind: wK,
        product: iK,
        statusAction: AK,
        form: VK,
        assets: rK,
        skuFollowsName: WK,
        iconFollowsName: UK,
        showCode: vK,
        problemOf: sK,
        update: tK,
        showProblem: RK,
        onSkuTyped: cK,
        onPickIcon: PK
      } = KK;
      const {
        t: uK
      } = (0, aK.C)(), YK = (0, pK.useRef)(null), qK = null === iK, gK = "membership" === wK && null != (null === iK || void 0 === iK ? void 0 : iK.live), LK = sK("icon");
      return (0, NK.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== iK && (0, NK.jsx)(SK.i, {
          product: iK,
          action: AK
        }), (0, NK.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, NK.jsxs)(QK._, {
            className: "CreatorProductEditorIcon",
            ariaLabel: uK("creatorMonetise:iconChange"),
            onClick: PK,
            children: [(0, NK.jsx)(HK.c, {
              name: VK.icon,
              assets: rK
            }), (0, NK.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, NK.jsx)(XK.b, {
                name: "pen"
              })
            })]
          }), (0, NK.jsx)(OK.e, {
            label: uK("creatorMonetise:nameLabel"),
            problem: sK("name"),
            children: (0, NK.jsx)(IK.d, {
              className: "CreatorProductEditorInput",
              defaultValue: VK.name,
              maxLength: jK.v,
              placeholderText: uK(`creatorMonetise:namePlaceholder_${wK}`),
              onValueChange: KK => {
                const iK = UK ? {
                  icon: (0, MK.n)(wK, KK)
                } : {};
                if (!WK) return void tK({
                  name: KK,
                  ...iK
                });
                const pK = (0, MK.q)(KK);
                YK.current && (YK.current.value = pK), tK({
                  name: KK,
                  ...iK,
                  sku: pK
                })
              },
              onBlur: () => {
                RK("name")
              }
            })
          })]
        }), null !== LK && (0, NK.jsx)(OK.e, {
          problem: LK
        }), (0, NK.jsx)(OK.e, {
          label: uK(`creatorMonetise:descriptionLabel_${wK}`),
          caption: VK.description.length >= .75 * jK.n ? `${VK.description.length} / ${jK.n}` : void 0,
          problem: sK("description"),
          children: (0, NK.jsx)(IK.d, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: VK.description,
            maxLength: jK.n,
            placeholderText: uK(`creatorMonetise:descriptionPlaceholder_${wK}`),
            onValueChange: KK => {
              tK({
                description: KK
              })
            },
            onBlur: () => {
              RK("description")
            }
          })
        }), (0, NK.jsx)(GK, {
          kind: wK,
          price: VK.price,
          locked: gK,
          problem: sK("price"),
          onChange: KK => {
            tK({
              price: KK
            })
          },
          onBlur: () => {
            RK("price")
          }
        }), (0, NK.jsxs)(OK.e, {
          label: uK("creatorMonetise:skuLabel"),
          caption: qK ? uK("creatorMonetise:skuHint") : void 0,
          problem: sK("sku"),
          children: [qK && (0, NK.jsx)(IK.d, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: YK,
            defaultValue: VK.sku,
            maxLength: jK.y,
            placeholderText: "membership" === wK ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: KK => {
              cK(), tK({
                sku: KK
              })
            },
            onBlur: () => {
              RK("sku")
            }
          }), !qK && (0, NK.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: VK.sku
          })]
        }), vK && (0, NK.jsx)(OK.e, {
          label: uK("creatorMonetise:codeLabel"),
          children: (0, NK.jsx)(zK, {
            kind: wK,
            sku: VK.sku
          })
        })]
      })
    }

    function GK(KK) {
      let {
        kind: wK,
        price: iK,
        locked: pK,
        problem: AK,
        onChange: XK,
        onBlur: VK
      } = KK;
      const {
        t: rK
      } = (0, aK.C)();
      return (0, NK.jsx)(OK.e, {
        label: rK(`creatorMonetise:priceLabel_${wK}`),
        caption: rK(pK ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${wK}`, MK.g),
        problem: AK,
        children: (0, NK.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, NK.jsx)(mK.e, {
            kind: wK
          }), pK && (0, NK.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: iK
          }), !pK && (0, NK.jsx)(IK.d, {
            className: "CreatorProductEditorInput",
            defaultValue: iK,
            inputMode: "numeric",
            maxLength: jK.x[wK].max.toLocaleString("en").length + 1,
            ariaLabel: rK(`creatorMonetise:priceLabel_${wK}`),
            onValueChange: XK,
            onBlur: VK
          })]
        })
      })
    }
    var EK = iK(10785),
      kK = iK(10763),
      lK = iK(10537);

    function nK(KK) {
      let {
        kind: wK,
        game: iK,
        product: AK,
        assets: XK,
        onSaved: VK,
        close: rK
      } = KK;
      const {
        t: WK
      } = (0, aK.C)(), {
        userContext: UK
      } = (0, cK.c)(), vK = null === AK, [sK, jK] = (0, pK.useState)((() => null === AK ? (0, MK.F)(wK) : (0, MK.e)(AK))), [tK, uK] = (0, pK.useState)(new Set), [YK, qK] = (0, pK.useState)(!1), [gK, IK] = (0, pK.useState)(!1), [LK, HK] = (0, pK.useState)(!1), [bK, CK] = (0, pK.useState)(!1), [DK, OK] = (0, pK.useState)(!1), [dK, fK] = (0, pK.useState)(null);
      (0, pK.useEffect)((() => {
        if (vK) return (0, PK.f)((() => {
          (0, hK.c)()
        }))
      }), [vK]);
      const eK = (0, MK.i)(wK, sK, vK ? iK.products : null),
        oK = Object.keys(eK).length > 0,
        FK = (0, MK.y)(AK, sK),
        ZK = KK => {
          fK(null), jK((wK => ({
            ...wK,
            ...KK
          })))
        },
        xK = KK => {
          VK(KK), rK()
        },
        yK = KK => {
          OK(!0), fK(null), (0, lK.F)(UK, {
            schematicId: iK.schematicId,
            sku: sK.sku,
            kind: wK,
            listing: KK,
            ...null === AK ? {} : {
              expectedVersion: AK.version
            }
          }).then((iK => {
            if ("saved" !== iK.outcome) {
              if ("conflict" === iK.outcome && null !== iK.product) {
                if (iK.product.kind === wK && (0, MK.B)(iK.product, KK) && null === iK.product.rejectionReason) return void xK(iK.product);
                VK(iK.product)
              }
              fK((0, MK.u)(iK, vK)), OK(!1)
            } else xK(iK.product)
          })).catch((KK => {
            console.error("Failed to save a creator product", KK), fK({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), OK(!1)
          }))
        },
        zK = null === AK ? null : AK.live,
        SK = null !== AK && null !== zK && (null !== AK.draft || (0, kK.m)(AK)) && (0, NK.jsx)(QK._, {
          className: "CreatorProductEditorBackToLive",
          disabled: DK,
          onClick: () => {
            yK(zK)
          },
          children: WK(null === AK.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        mK = KK => {
          OK(!0), fK(null), KK.then((KK => {
            const {
              product: wK,
              problemKey: iK
            } = "deleted" in KK ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : KK;
            null !== iK || null === wK ? (null !== wK && VK(wK), CK(!1), fK({
              field: null,
              key: null !== iK && void 0 !== iK ? iK : "creatorMonetise:saveFailed"
            }), OK(!1)) : xK(wK)
          }))
        },
        GK = null !== dK && null === dK.field && (0, NK.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: WK(dK.key, MK.g)
        }),
        nK = null !== AK && (0, NK.jsxs)(NK.Fragment, {
          children: [SK, (0, NK.jsx)(EK.d, {
            product: AK,
            disabled: DK,
            asDeveloper: !1,
            askStop: () => {
              fK(null), CK(!0)
            },
            act: mK
          })]
        }),
        BK = `creatorMonetise:${vK?"add":"edit"}Title_${wK}`;
      return bK && null !== AK ? (0, NK.jsx)(EK.e, {
        product: AK,
        saving: DK,
        answer: GK,
        act: mK,
        onKeep: () => {
          CK(!1)
        }
      }) : (0, NK.jsxs)(RK.f, {
        close: rK,
        className: "CreatorProductEditor",
        title: gK ? "creatorMonetise:iconTitle" : BK,
        padStartsOn: "content",
        confirm: gK ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: FK || DK,
          loading: DK,
          onClick: () => {
            oK ? uK(new Set(Object.keys(eK))) : yK((0, MK.k)(sK))
          }
        },
        cancel: gK ? {
          text: "general:back",
          onClick: () => {
            IK(!1)
          }
        } : {
          text: "general:cancel",
          onClick: rK
        },
        footer: GK,
        children: [gK && (0, NK.jsx)(JK, {
          picked: sK.icon,
          assets: XK,
          onPick: KK => {
            ZK({
              icon: KK
            }), HK(!0), IK(!1)
          }
        }), !gK && (0, NK.jsx)(TK, {
          kind: wK,
          product: AK,
          statusAction: nK,
          form: sK,
          assets: XK,
          skuFollowsName: vK && !YK,
          iconFollowsName: vK && !LK,
          showCode: void 0 === eK.sku,
          problemOf: KK => {
            if ((null === dK || void 0 === dK ? void 0 : dK.field) === KK) return WK(dK.key, MK.g);
            const wK = tK.has(KK) ? eK[KK] : void 0;
            return void 0 === wK ? null : WK(wK, MK.g)
          },
          update: ZK,
          showProblem: KK => {
            uK((wK => new Set([...wK, KK])))
          },
          onSkuTyped: () => {
            qK(!0)
          },
          onPickIcon: () => {
            IK(!0)
          }
        })]
      })
    }
    var BK = iK(10469),
      Kw = iK(10774);
    const ww = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function iw(KK) {
      let {
        cD: wK
      } = KK;
      const {
        t: iK
      } = (0, aK.C)(), pK = (0, BK.p)();
      return (0, NK.jsxs)(tK.d, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, NK.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: ww.map(((KK, wK) => (0, NK.jsxs)("li", {
            children: [(0, NK.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: wK + 1
            }), iK(`creatorMonetise:${KK}`)]
          }, KK)))
        }), (0, NK.jsxs)(QK.k, {
          className: "CreatorProductEmptyAdd",
          disabled: pK,
          onClick: pK ? void 0 : wK,
          children: [(0, NK.jsx)(XK.b, {
            name: "plus"
          }), iK("creatorMonetise:add_product")]
        })]
      })
    }

    function pw(KK) {
      var wK;
      let {
        kind: iK,
        game: AK,
        countBySku: VK,
        assets: rK,
        canEdit: WK,
        isDeveloper: UK,
        onProduct: vK,
        onDeleted: sK
      } = KK;
      const {
        t: tK
      } = (0, aK.C)(), RK = (0, BK.p)(), [cK, PK] = (0, pK.useState)(void 0), uK = (0, pK.useMemo)((() => (0, kK.B)(AK.products.filter((KK => KK.kind === iK)))), [AK.products, iK]), YK = uK.filter((KK => "approved" === KK.status || "pendingReview" === KK.status)).length >= jK.r[iK], qK = WK && "product" === iK && 0 === uK.length, gK = (0, pK.useCallback)((KK => {
        PK(KK)
      }), []), IK = (0, pK.useCallback)((() => {
        PK(null)
      }), []), LK = (0, pK.useCallback)((() => {
        PK(void 0)
      }), []), HK = void 0 === cK || null === cK ? null : null !== (wK = uK.find((KK => KK.sku === cK))) && void 0 !== wK ? wK : null;
      return (0, NK.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, NK.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, NK.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, NK.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, NK.jsx)(mK.e, {
                kind: iK
              }), tK(`creatorMonetise:${iK}sTitle`)]
            }), 0 === uK.length && (0, NK.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: tK(`creatorMonetise:${iK}sBody`)
            })]
          }), WK && !qK && (0, NK.jsxs)(QK.f, {
            className: "CreatorProductListAdd",
            disabled: YK || RK,
            onClick: RK ? void 0 : IK,
            children: [(0, NK.jsx)(XK.b, {
              name: "plus"
            }), tK(`creatorMonetise:add_${iK}`)]
          })]
        }), WK && YK && (0, NK.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: tK(`creatorMonetise:full_${iK}`, {
            count: jK.r[iK]
          })
        }), 0 === uK.length && !WK && (0, NK.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: tK(`creatorMonetise:none_${iK}`)
        }), qK && (0, NK.jsx)(iw, {
          cD: IK
        }), uK.length > 0 && (0, NK.jsx)("ul", {
          className: "CreatorProductRows",
          children: uK.map((KK => {
            var wK;
            return (0, NK.jsx)(Kw.b, {
              product: KK,
              count: null === VK ? null : null !== (wK = VK.get(KK.sku)) && void 0 !== wK ? wK : 0,
              assets: rK,
              isDeveloper: UK,
              onEdit: WK ? gK : void 0,
              onProduct: vK,
              onDeleted: sK
            }, KK.sku)
          }))
        }), void 0 !== cK && (null === cK || null !== HK) && (0, NK.jsx)(nK, {
          kind: iK,
          game: AK,
          product: HK,
          assets: rK,
          onSaved: vK,
          close: LK
        })]
      })
    }
    var aw = iK(438),
      Aw = iK(4942),
      Xw = iK(10508);
    const Vw = [{
        id: "superGems",
        icon: (0, NK.jsx)(Aw.n, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, NK.jsx)(XK.b, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, NK.jsx)(Aw.g, {})
      }],
      rw = [{
        id: "total",
        icon: (0, NK.jsx)(XK.b, {
          name: "coins"
        }),
        lead: !0
      }, ...Xw.i];

    function Qw(KK) {
      let {
        label: wK,
        icon: iK,
        value: pK,
        lead: aK
      } = KK;
      return (0, NK.jsxs)(tK.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: YK()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: aK
        }),
        children: [(0, NK.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [iK, wK]
        }), (0, NK.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: pK
        })]
      })
    }

    function Ww(KK) {
      let {
        state: wK,
        hasApproved: iK,
        earnings: pK
      } = KK;
      const {
        t: AK
      } = (0, aK.C)(), VK = "loaded" === wK.status && (wK.data.superGems > 0 || wK.data.bySku.length > 0);
      return iK || VK || "error" === wK.status ? (0, NK.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, NK.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, NK.jsx)(XK.b, {
            name: "coins"
          }), AK("creatorMonetise:salesTitle")]
        }), (0, NK.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: Vw.map((KK => {
            let {
              id: iK,
              icon: pK,
              lead: aK
            } = KK;
            return (0, NK.jsx)(Qw, {
              label: AK(`creatorMonetise:sales_${iK}`),
              icon: pK,
              value: "loaded" === wK.status ? wK.data[iK].toLocaleString() : "\u2026",
              lead: aK
            }, iK)
          }))
        }), "error" === wK.status && (0, NK.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: AK("creatorMonetise:salesFailed")
        }), null !== pK && (0, NK.jsxs)(NK.Fragment, {
          children: [(0, NK.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: rw.map((KK => {
              let {
                id: wK,
                icon: iK,
                lead: aK
              } = KK;
              return (0, NK.jsx)(Qw, {
                label: AK(`creatorMonetise:earningsPerPlayer_${wK}`),
                icon: iK,
                value: (0, Xw.m)(pK[wK]),
                lead: aK
              }, wK)
            }))
          }), (0, NK.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: AK("creatorMonetise:earningsPerPlayerNote", {
              days: aw.zb
            })
          })]
        }), null === pK && (0, NK.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: AK("creatorMonetise:earningsPerPlayerNone", {
            days: aw.zb
          })
        })]
      }) : null
    }
    const Uw = [];

    function vw(KK) {
      let {
        status: wK
      } = KK;
      const {
        t: iK
      } = (0, aK.C)(), [AK, VK] = (0, pK.useState)(!1), rK = (0, BK.p)(), vK = (0, sK.s)(wK, !rK).canAccept, jK = (0, NK.jsxs)(NK.Fragment, {
        children: [(0, NK.jsx)(XK.b, {
          name: sK.o.icon
        }), iK(sK.o.labelKey)]
      });
      return (0, NK.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, NK.jsx)("p", {
          children: iK(null !== wK.agreement ? "creatorMonetise:reacceptLine" : sK.o.lineKey)
        }), vK && (0, NK.jsx)(QK.k, {
          onClick: () => {
            VK(!0)
          },
          children: jK
        }), !vK && !rK && (0, NK.jsx)(QK.k, {
          to: WK.B.monetise,
          children: jK
        }), rK && (0, NK.jsx)(QK.k, {
          disabled: !0,
          children: jK
        }), AK && (0, NK.jsx)(UK.e, {
          close: () => {
            VK(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function sw(KK) {
      let {
        schematicId: wK,
        gameName: iK,
        published: rK,
        earnings: QK,
        isOwner: WK,
        isDeveloper: UK,
        load: vK
      } = KK;
      const {
        t: sK
      } = (0, aK.C)(), {
        state: jK,
        onProduct: tK,
        onDeleted: RK
      } = vK, cK = (0, lK.P)(wK), PK = (0, pK.useMemo)((() => "loaded" === cK.status ? new Map(cK.data.bySku.map((KK => {
        let {
          sku: wK,
          count: iK
        } = KK;
        return [wK, iK]
      }))) : null), [cK]), uK = (0, AK.b)(), YK = "loaded" === jK.status ? jK.data.products : Uw, qK = (0, pK.useMemo)((() => ({
        schematicId: wK,
        name: iK,
        published: rK,
        products: YK
      })), [wK, iK, rK, YK]);
      if ("loading" === jK.status) return (0, NK.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, NK.jsx)(VK.e, {})
      });
      if ("error" === jK.status) return (0, NK.jsx)("div", {
        className: "StudioPageMessage",
        children: sK("creatorMonetise:productsFailed")
      });
      const gK = YK.some((KK => "approved" === KK.status)),
        IK = UK && !WK && YK.some((KK => (0, kK.l)(KK)));
      return (0, NK.jsxs)(NK.Fragment, {
        children: [IK && (0, NK.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: sK("creatorMonetise:devOnly")
        }), gK && !rK && (0, NK.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, NK.jsx)(XK.b, {
            name: "lock"
          }), sK("creatorMonetise:gameUnpublished")]
        }), (0, NK.jsx)(Ww, {
          state: cK,
          hasApproved: gK,
          earnings: QK
        }), (0, NK.jsx)(pw, {
          kind: "product",
          game: qK,
          countBySku: PK,
          assets: uK,
          canEdit: WK,
          isDeveloper: UK,
          onProduct: tK,
          onDeleted: RK
        }), (0, NK.jsx)(pw, {
          kind: "membership",
          game: qK,
          countBySku: PK,
          assets: uK,
          canEdit: WK,
          isDeveloper: UK,
          onProduct: tK,
          onDeleted: RK
        }), UK && !WK && (0, NK.jsxs)("div", {
          className: "StudioGameMonetiseCreatorLinks",
          children: [(0, NK.jsx)(jw, {
            ownerDbId: jK.data.ownerDbId
          }), (0, NK.jsx)(BK.i, {
            to: (0, ZK.g)(wK, !0)
          })]
        })]
      })
    }

    function jw(KK) {
      let {
        ownerDbId: wK
      } = KK;
      const {
        t: iK
      } = (0, aK.C)();
      return (0, NK.jsxs)(rK.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, ZK.e)(wK),
        children: [iK("creatorMonetise:creatorDashboard"), (0, NK.jsx)(XK.b, {
          name: "arrow-right"
        })]
      })
    }

    function tw(KK) {
      return (0, NK.jsx)(sw, {
        ...KK,
        load: (0, lK.G)(KK.schematicId)
      })
    }

    function Rw(KK) {
      let {
        isDeveloper: wK,
        viewed: iK,
        ...pK
      } = KK;
      const {
        t: AK
      } = (0, aK.C)(), XK = (0, sK.v)(null === iK || void 0 === iK ? void 0 : iK.owner, {
        refresh: !0
      });
      if ("loading" === XK.kind) return (0, NK.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, NK.jsx)(VK.e, {})
      });
      if ("error" === XK.kind) return (0, NK.jsx)("div", {
        className: "StudioPageMessage",
        children: AK("creatorMonetise:failedToLoad")
      });
      const {
        tab: rK
      } = XK.status;
      return (0, NK.jsxs)(NK.Fragment, {
        children: ["monetiseManage" === rK && void 0 === iK && (0, NK.jsx)(tw, {
          ...pK,
          isOwner: !0,
          isDeveloper: wK
        }), "monetiseManage" === rK && void 0 !== iK && (0, NK.jsx)(sw, {
          ...pK,
          isOwner: !0,
          isDeveloper: wK,
          load: iK.load
        }), "monetiseRevoked" === rK && (0, NK.jsx)(vK.d, {
          status: XK.status
        }), "monetiseOnboarding" === rK && (0, NK.jsx)(vw, {
          status: XK.status
        })]
      })
    }

    function Pw(KK) {
      let {
        onOwnerKnown: wK,
        ...iK
      } = KK;
      const {
        t: AK
      } = (0, aK.C)(), XK = (0, lK.G)(iK.schematicId), rK = "loaded" === XK.state.status ? XK.state.data.ownerDbId : null;
      return (0, pK.useEffect)((() => {
        null !== rK && (null === wK || void 0 === wK || wK(rK))
      }), [rK, wK]), "loading" === XK.state.status ? (0, NK.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, NK.jsx)(VK.e, {})
      }) : "error" === XK.state.status ? (0, NK.jsx)("div", {
        className: "StudioPageMessage",
        children: AK("creatorMonetise:productsFailed")
      }) : (0, NK.jsx)(Rw, {
        ...iK,
        isDeveloper: !1,
        viewed: {
          owner: XK.state.data.ownerDbId,
          load: XK
        }
      })
    }

    function uw(KK) {
      let {
        isOwner: wK,
        isDeveloper: iK,
        onOwnerKnown: pK,
        ...aK
      } = KK;
      const AK = (0, BK.p)();
      return (0, NK.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [AK && (0, NK.jsx)(Pw, {
          ...aK,
          onOwnerKnown: pK
        }), !AK && wK && (0, NK.jsx)(Rw, {
          ...aK,
          isDeveloper: iK
        }), !AK && !wK && (0, NK.jsx)(tw, {
          ...aK,
          isOwner: !1,
          isDeveloper: iK
        })]
      })
    }
  },
  10508: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK,
      i: () => WK,
      m: () => QK
    });
    var pK = iK(10494),
      aK = iK(710),
      AK = iK(1496),
      XK = iK(4942),
      VK = iK(1862),
      rK = iK(1368);

    function QK(KK) {
      const wK = (0, pK.b)(KK);
      return 0 === wK ? (0, aK.I)(Math.round(KK)) : KK.toLocaleString(void 0, {
        minimumFractionDigits: wK,
        maximumFractionDigits: wK
      })
    }
    const WK = [{
      id: "superGems",
      icon: (0, rK.jsx)(XK.n, {})
    }, {
      id: "memberCores",
      icon: (0, rK.jsx)(XK.g, {})
    }];

    function UK(KK) {
      let {
        earnings: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)();
      return null === wK ? (0, rK.jsx)("td", {
        children: "-"
      }) : (0, rK.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, rK.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: QK(wK.total)
        }), (0, rK.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: WK.map((KK => {
            let {
              id: pK,
              icon: aK
            } = KK;
            const AK = iK(`creatorMonetise:earningsPerPlayer_${pK}`),
              XK = QK(wK[pK]);
            return (0, rK.jsx)(VK.d, {
              tooltipInner: AK,
              hoverOnly: !0,
              children: (0, rK.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${AK}: ${XK}`,
                children: [aK, XK]
              })
            }, pK)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);