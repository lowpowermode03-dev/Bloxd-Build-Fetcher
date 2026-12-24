export const id = 175;
export const ids = [175];
export const modules = {
  43834: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => zu
    });
    Ui(8242), Ui(9931), Ui(9902);
    var ei = Ui(80),
      Ri = Ui(1470),
      Wi = Ui(8144),
      mi = Ui(1845),
      li = Ui(1956),
      Gi = Ui(2013),
      Ii = Ui(1939),
      vi = Ui(2038),
      Si = Ui(9925),
      Pi = Ui(9929),
      Di = Ui(8225),
      Zi = Ui(9952),
      Xi = Ui(1557),
      Qi = Ui(1807),
      zi = Ui(1397),
      Yi = Ui(952),
      di = Ui(1320),
      si = Ui.n(di),
      Oi = Ui(9974),
      ti = Ui(5328),
      Ti = Ui(2304),
      qi = Ui(7470),
      gi = Ui(10212),
      ri = Ui(9966),
      ki = Ui(1366);
    const ji = 40,
      ni = (0, ei.memo)((function(ii) {
        let {
          name: ui,
          assets: Ui,
          picked: ei,
          onPick: Ri
        } = ii;
        const Wi = (0, Oi.l)(ui) ? (0, ri.g)(ui) : ui;
        return (0, ki.jsx)("button", {
          type: "button",
          className: si()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: ei
          }),
          title: Wi,
          "aria-label": Wi,
          "aria-pressed": ei,
          onClick: () => {
            Ri(ui)
          },
          children: (0, ki.jsx)(gi.d, {
            name: ui,
            assets: Ui
          })
        })
      }));

    function Vi(ii) {
      let {
        names: ui,
        assets: Ui,
        picked: ei,
        onPick: Ri
      } = ii;
      const Wi = (0, qi.b)();
      return (0, ki.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (Wi ? ui : ui.slice(0, ji)).map((ii => (0, ki.jsx)(ni, {
          name: ii,
          assets: Ui,
          picked: ii === ei,
          onPick: Ri
        }, ii)))
      })
    }

    function Hi(ii) {
      let {
        picked: ui,
        assets: Ui,
        onPick: Wi
      } = ii;
      const {
        t: mi
      } = (0, Ri.H)(), [li, Gi] = (0, ei.useState)((() => (0, Oi.l)(ui) ? "symbols" : "items")), [Ii, vi] = (0, ei.useState)(""), Si = (0, ri.k)(Ii), Pi = "" !== Si, {
        shown: Di,
        total: Zi
      } = (0, ei.useMemo)((() => (0, ri.b)(li, Si)), [li, Si]), Xi = (0, ei.useMemo)((() => [{
        value: "items",
        label: mi("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: mi("creatorMonetise:iconKind_symbols")
      }]), [mi]);
      return (0, ki.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, ki.jsx)(Ti.c, {
          className: "CreatorProductIconSearch",
          placeholderText: mi("creatorMonetise:iconSearch"),
          ariaLabel: mi("creatorMonetise:iconSearch"),
          onValueChange: vi,
          enterKeyHint: "search",
          passEscape: !0
        }), !Pi && (0, ki.jsx)(ti.e, {
          className: "CreatorProductIconKind",
          options: Xi,
          value: li,
          onChange: Gi,
          ariaLabel: mi("creatorMonetise:iconKindLabel")
        }), 0 === Zi && (0, ki.jsx)("div", {
          className: "CreatorProductIconNote",
          children: mi("creatorMonetise:iconNone")
        }), (0, ki.jsx)(Vi, {
          names: Di,
          assets: Ui,
          picked: ui,
          onPick: Wi
        }, Pi ? `search:${Si}` : li), Di.length < Zi && (0, ki.jsx)("div", {
          className: "CreatorProductIconNote",
          children: mi(Pi ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: Di.length,
            total: Zi.toLocaleString()
          })
        })]
      })
    }
    var Ei = Ui(9960),
      fi = Ui(8280),
      Ni = Ui(782),
      yi = Ui(4418),
      Ki = Ui(5711),
      ci = Ui(5753);

    function oi(ii) {
      let {
        code: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ri.H)(), [Wi, li] = (0, ci.k)(), Gi = (0, ei.useRef)(null), Ii = Ui(Wi ? "general:copied" : "general:copy");
      return (0, ki.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, ki.jsx)("pre", {
          ref: Gi,
          className: "CodeSnippetText",
          children: ui
        }), (0, ki.jsx)("button", {
          type: "button",
          className: si()("CodeSnippetCopy", {
            CodeSnippetCopied: Wi
          }),
          title: Ii,
          "aria-label": Ii,
          onClick: () => {
            (0, Ki.j)(ui).then(li, (ii => {
              console.error("Failed to copy a code snippet", ii), document.getSelection().selectAllChildren(Gi.current)
            }))
          },
          children: (0, ki.jsx)(mi.e, {
            name: Wi ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var Fi = Ui(10185);
    const xi = {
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

    function ai(ii, ui, Ui) {
      const ei = JSON.stringify(ui),
        {
          promptMethod: Ri,
          callback: Wi,
          idParam: mi
        } = xi[ii];
      return [`// ${Ui.prompt}`, `// ${Ri}(playerId, ${ei})`, "", Wi, `\tif (${mi} === ${ei}) {`, `\t\t// ${Ui.grant}`, "\t}", "}"].join("\n")
    }

    function Ai(ii) {
      let {
        kind: ui,
        sku: Ui
      } = ii;
      const {
        t: ei
      } = (0, Ri.H)();
      return (0, ki.jsxs)(ki.Fragment, {
        children: [(0, ki.jsx)(oi, {
          code: ai(ui, Ui, {
            prompt: ei(`creatorMonetise:codePrompt_${ui}`),
            grant: ei(`creatorMonetise:codeGrant_${ui}`)
          })
        }), (0, ki.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: Fi.k,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: ii => {
            (0, yi.h)(ii, `${Ni.d}${Fi.k}`)
          },
          children: [ei("creatorMonetise:codeExample"), (0, ki.jsx)(mi.e, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var Mi = Ui(10227),
      bi = Ui(10195);

    function Ji(ii) {
      let {
        kind: ui,
        product: Ui,
        statusAction: Wi,
        form: li,
        assets: Gi,
        skuFollowsName: vi,
        iconFollowsName: Si,
        showCode: Pi,
        problemOf: Di,
        update: Xi,
        showProblem: Qi,
        onSkuTyped: zi,
        onPickIcon: Yi
      } = ii;
      const {
        t: di
      } = (0, Ri.H)(), si = (0, ei.useRef)(null), Oi = null === Ui, ti = "membership" === ui && null != (null === Ui || void 0 === Ui ? void 0 : Ui.live), qi = Di("icon");
      return (0, ki.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== Ui && (0, ki.jsx)(Mi.h, {
          product: Ui,
          action: Wi
        }), (0, ki.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, ki.jsxs)(Ii.U, {
            className: "CreatorProductEditorIcon",
            ariaLabel: di("creatorMonetise:iconChange"),
            onClick: Yi,
            children: [(0, ki.jsx)(gi.d, {
              name: li.icon,
              assets: Gi
            }), (0, ki.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, ki.jsx)(mi.e, {
                name: "pen"
              })
            })]
          }), (0, ki.jsx)(fi.g, {
            label: di("creatorMonetise:nameLabel"),
            problem: Di("name"),
            children: (0, ki.jsx)(Ti.c, {
              className: "CreatorProductEditorInput",
              defaultValue: li.name,
              maxLength: Zi.o,
              placeholderText: di(`creatorMonetise:namePlaceholder_${ui}`),
              onValueChange: ii => {
                const Ui = Si ? {
                  icon: (0, Ei.i)(ui, ii)
                } : {};
                if (!vi) return void Xi({
                  name: ii,
                  ...Ui
                });
                const ei = (0, Ei.j)(ii);
                si.current && (si.current.value = ei), Xi({
                  name: ii,
                  ...Ui,
                  sku: ei
                })
              },
              onBlur: () => {
                Qi("name")
              }
            })
          })]
        }), null !== qi && (0, ki.jsx)(fi.g, {
          problem: qi
        }), (0, ki.jsx)(fi.g, {
          label: di(`creatorMonetise:descriptionLabel_${ui}`),
          caption: li.description.length >= .75 * Zi.e ? `${li.description.length} / ${Zi.e}` : void 0,
          problem: Di("description"),
          children: (0, ki.jsx)(Ti.c, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: li.description,
            maxLength: Zi.e,
            placeholderText: di(`creatorMonetise:descriptionPlaceholder_${ui}`),
            onValueChange: ii => {
              Xi({
                description: ii
              })
            },
            onBlur: () => {
              Qi("description")
            }
          })
        }), (0, ki.jsx)(wi, {
          kind: ui,
          price: li.price,
          locked: ti,
          problem: Di("price"),
          onChange: ii => {
            Xi({
              price: ii
            })
          },
          onBlur: () => {
            Qi("price")
          }
        }), (0, ki.jsxs)(fi.g, {
          label: di("creatorMonetise:skuLabel"),
          caption: Oi ? di("creatorMonetise:skuHint") : void 0,
          problem: Di("sku"),
          children: [Oi && (0, ki.jsx)(Ti.c, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: si,
            defaultValue: li.sku,
            maxLength: Zi.r,
            placeholderText: "membership" === ui ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: ii => {
              zi(), Xi({
                sku: ii
              })
            },
            onBlur: () => {
              Qi("sku")
            }
          }), !Oi && (0, ki.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: li.sku
          })]
        }), Pi && (0, ki.jsx)(fi.g, {
          label: di("creatorMonetise:codeLabel"),
          children: (0, ki.jsx)(Ai, {
            kind: ui,
            sku: li.sku
          })
        })]
      })
    }

    function wi(ii) {
      let {
        kind: ui,
        price: Ui,
        locked: ei,
        problem: Wi,
        onChange: mi,
        onBlur: li
      } = ii;
      const {
        t: Gi
      } = (0, Ri.H)();
      return (0, ki.jsx)(fi.g, {
        label: Gi(`creatorMonetise:priceLabel_${ui}`),
        caption: Gi(ei ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${ui}`, Ei.d),
        problem: Wi,
        children: (0, ki.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, ki.jsx)(bi.b, {
            kind: ui
          }), ei && (0, ki.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: Ui
          }), !ei && (0, ki.jsx)(Ti.c, {
            className: "CreatorProductEditorInput",
            defaultValue: Ui,
            inputMode: "numeric",
            maxLength: Zi.q[ui].max.toLocaleString("en").length + 1,
            ariaLabel: Gi(`creatorMonetise:priceLabel_${ui}`),
            onValueChange: mi,
            onBlur: li
          })]
        })
      })
    }
    var Bi = Ui(10203),
      Li = Ui(10176),
      Ci = Ui(9941);

    function iu(ii) {
      let {
        kind: ui,
        game: Ui,
        product: Wi,
        assets: mi,
        onSaved: li,
        close: Gi
      } = ii;
      const {
        t: vi
      } = (0, Ri.H)(), {
        userContext: Si
      } = (0, zi.d)(), Pi = null === Wi, [Di, Zi] = (0, ei.useState)((() => null === Wi ? (0, Ei.s)(ui) : (0, Ei.c)(Wi))), [Xi, di] = (0, ei.useState)(new Set), [si, Oi] = (0, ei.useState)(!1), [ti, Ti] = (0, ei.useState)(!1), [qi, gi] = (0, ei.useState)(!1), [ji, ni] = (0, ei.useState)(!1), [Vi, fi] = (0, ei.useState)(!1), [Ni, yi] = (0, ei.useState)(null);
      (0, ei.useEffect)((() => {
        if (Pi) return (0, Yi.f)((() => {
          (0, ri.e)()
        }))
      }), [Pi]);
      const Ki = (0, Ei.e)(ui, Di, Pi ? Ui.products : null),
        ci = Object.keys(Ki).length > 0,
        oi = (0, Ei.q)(Wi, Di),
        Fi = ii => {
          yi(null), Zi((ui => ({
            ...ui,
            ...ii
          })))
        },
        xi = ii => {
          li(ii), Gi()
        },
        ai = ii => {
          fi(!0), yi(null), (0, Ci.v)(Si, {
            schematicId: Ui.schematicId,
            sku: Di.sku,
            kind: ui,
            listing: ii,
            ...null === Wi ? {} : {
              expectedVersion: Wi.version
            }
          }).then((Ui => {
            if ("saved" !== Ui.outcome) {
              if ("conflict" === Ui.outcome && null !== Ui.product) {
                if (Ui.product.kind === ui && (0, Ei.r)(Ui.product, ii) && null === Ui.product.rejectionReason) return void xi(Ui.product);
                li(Ui.product)
              }
              yi((0, Ei.m)(Ui, Pi)), fi(!1)
            } else xi(Ui.product)
          })).catch((ii => {
            console.error("Failed to save a creator product", ii), yi({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), fi(!1)
          }))
        },
        Ai = null === Wi ? null : Wi.live,
        Mi = null !== Wi && null !== Ai && (null !== Wi.draft || (0, Li.k)(Wi)) && (0, ki.jsx)(Ii.U, {
          className: "CreatorProductEditorBackToLive",
          disabled: Vi,
          onClick: () => {
            ai(Ai)
          },
          children: vi(null === Wi.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        bi = ii => {
          fi(!0), yi(null), ii.then((ii => {
            const {
              product: ui,
              problemKey: Ui
            } = "deleted" in ii ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : ii;
            null !== Ui || null === ui ? (null !== ui && li(ui), ni(!1), yi({
              field: null,
              key: null !== Ui && void 0 !== Ui ? Ui : "creatorMonetise:saveFailed"
            }), fi(!1)) : xi(ui)
          }))
        },
        wi = null !== Ni && null === Ni.field && (0, ki.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: vi(Ni.key, Ei.d)
        }),
        iu = null !== Wi && (0, ki.jsxs)(ki.Fragment, {
          children: [Mi, (0, ki.jsx)(Bi.b, {
            product: Wi,
            disabled: Vi,
            asDeveloper: !1,
            askStop: () => {
              yi(null), ni(!0)
            },
            act: bi
          })]
        }),
        uu = `creatorMonetise:${Pi?"add":"edit"}Title_${ui}`;
      return ji && null !== Wi ? (0, ki.jsx)(Bi.e, {
        product: Wi,
        saving: Vi,
        answer: wi,
        act: bi,
        onKeep: () => {
          ni(!1)
        }
      }) : (0, ki.jsxs)(Qi.h, {
        close: Gi,
        className: "CreatorProductEditor",
        title: ti ? "creatorMonetise:iconTitle" : uu,
        padStartsOn: "content",
        confirm: ti ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: oi || Vi,
          loading: Vi,
          onClick: () => {
            ci ? di(new Set(Object.keys(Ki))) : ai((0, Ei.g)(Di))
          }
        },
        cancel: ti ? {
          text: "general:back",
          onClick: () => {
            Ti(!1)
          }
        } : {
          text: "general:cancel",
          onClick: Gi
        },
        footer: wi,
        children: [ti && (0, ki.jsx)(Hi, {
          picked: Di.icon,
          assets: mi,
          onPick: ii => {
            Fi({
              icon: ii
            }), gi(!0), Ti(!1)
          }
        }), !ti && (0, ki.jsx)(Ji, {
          kind: ui,
          product: Wi,
          statusAction: iu,
          form: Di,
          assets: mi,
          skuFollowsName: Pi && !si,
          iconFollowsName: Pi && !qi,
          showCode: void 0 === Ki.sku,
          problemOf: ii => {
            if ((null === Ni || void 0 === Ni ? void 0 : Ni.field) === ii) return vi(Ni.key, Ei.d);
            const ui = Xi.has(ii) ? Ki[ii] : void 0;
            return void 0 === ui ? null : vi(ui, Ei.d)
          },
          update: Fi,
          showProblem: ii => {
            di((ui => new Set([...ui, ii])))
          },
          onSkuTyped: () => {
            Oi(!0)
          },
          onPickIcon: () => {
            Ti(!0)
          }
        })]
      })
    }
    var uu = Ui(10188);
    const Uu = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function eu(ii) {
      let {
        TE: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ri.H)();
      return (0, ki.jsxs)(Xi.e, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, ki.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: Uu.map(((ii, ui) => (0, ki.jsxs)("li", {
            children: [(0, ki.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: ui + 1
            }), Ui(`creatorMonetise:${ii}`)]
          }, ii)))
        }), (0, ki.jsxs)(Ii.j, {
          className: "CreatorProductEmptyAdd",
          onClick: ui,
          children: [(0, ki.jsx)(mi.e, {
            name: "plus"
          }), Ui("creatorMonetise:add_product")]
        })]
      })
    }

    function Ru(ii) {
      var ui;
      let {
        kind: Ui,
        game: Wi,
        countBySku: li,
        assets: Gi,
        canEdit: vi,
        isDeveloper: Si,
        onProduct: Pi,
        onDeleted: Di
      } = ii;
      const {
        t: Xi
      } = (0, Ri.H)(), [Qi, zi] = (0, ei.useState)(void 0), Yi = (0, ei.useMemo)((() => (0, Li.y)(Wi.products.filter((ii => ii.kind === Ui)))), [Wi.products, Ui]), di = Yi.filter((ii => "approved" === ii.status || "pendingReview" === ii.status)).length >= Zi.j[Ui], si = vi && "product" === Ui && 0 === Yi.length, Oi = (0, ei.useCallback)((ii => {
        zi(ii)
      }), []), ti = (0, ei.useCallback)((() => {
        zi(null)
      }), []), Ti = (0, ei.useCallback)((() => {
        zi(void 0)
      }), []), qi = void 0 === Qi || null === Qi ? null : null !== (ui = Yi.find((ii => ii.sku === Qi))) && void 0 !== ui ? ui : null;
      return (0, ki.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, ki.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, ki.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, ki.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, ki.jsx)(bi.b, {
                kind: Ui
              }), Xi(`creatorMonetise:${Ui}sTitle`)]
            }), 0 === Yi.length && (0, ki.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: Xi(`creatorMonetise:${Ui}sBody`)
            })]
          }), vi && !si && (0, ki.jsxs)(Ii.e, {
            className: "CreatorProductListAdd",
            disabled: di,
            onClick: ti,
            children: [(0, ki.jsx)(mi.e, {
              name: "plus"
            }), Xi(`creatorMonetise:add_${Ui}`)]
          })]
        }), vi && di && (0, ki.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Xi(`creatorMonetise:full_${Ui}`, {
            count: Zi.j[Ui]
          })
        }), 0 === Yi.length && !vi && (0, ki.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Xi(`creatorMonetise:none_${Ui}`)
        }), si && (0, ki.jsx)(eu, {
          TE: ti
        }), Yi.length > 0 && (0, ki.jsx)("ul", {
          className: "CreatorProductRows",
          children: Yi.map((ii => {
            var ui;
            return (0, ki.jsx)(uu.b, {
              product: ii,
              count: null === li ? null : null !== (ui = li.get(ii.sku)) && void 0 !== ui ? ui : 0,
              assets: Gi,
              isDeveloper: Si,
              onEdit: vi ? Oi : void 0,
              onProduct: Pi,
              onDeleted: Di
            }, ii.sku)
          }))
        }), void 0 !== Qi && (null === Qi || null !== qi) && (0, ki.jsx)(iu, {
          kind: Ui,
          game: Wi,
          product: qi,
          assets: Gi,
          onSaved: Pi,
          close: Ti
        })]
      })
    }
    var Wu = Ui(476),
      mu = Ui(4469),
      lu = Ui(9910);
    const Gu = [{
        id: "superGems",
        icon: (0, ki.jsx)(mu.k, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, ki.jsx)(mi.e, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, ki.jsx)(mu.d, {})
      }],
      Iu = [{
        id: "total",
        icon: (0, ki.jsx)(mi.e, {
          name: "coins"
        }),
        lead: !0
      }, ...lu.e];

    function vu(ii) {
      let {
        label: ui,
        icon: Ui,
        value: ei,
        lead: Ri
      } = ii;
      return (0, ki.jsxs)(Xi.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: si()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: Ri
        }),
        children: [(0, ki.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [Ui, ui]
        }), (0, ki.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: ei
        })]
      })
    }

    function Su(ii) {
      let {
        state: ui,
        hasApproved: Ui,
        earnings: ei
      } = ii;
      const {
        t: Wi
      } = (0, Ri.H)(), li = "loaded" === ui.status && (ui.data.superGems > 0 || ui.data.bySku.length > 0);
      return Ui || li || "error" === ui.status ? (0, ki.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, ki.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, ki.jsx)(mi.e, {
            name: "coins"
          }), Wi("creatorMonetise:salesTitle")]
        }), (0, ki.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: Gu.map((ii => {
            let {
              id: Ui,
              icon: ei,
              lead: Ri
            } = ii;
            return (0, ki.jsx)(vu, {
              label: Wi(`creatorMonetise:sales_${Ui}`),
              icon: ei,
              value: "loaded" === ui.status ? ui.data[Ui].toLocaleString() : "\u2026",
              lead: Ri
            }, Ui)
          }))
        }), "error" === ui.status && (0, ki.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Wi("creatorMonetise:salesFailed")
        }), null !== ei && (0, ki.jsxs)(ki.Fragment, {
          children: [(0, ki.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: Iu.map((ii => {
              let {
                id: ui,
                icon: Ui,
                lead: Ri
              } = ii;
              return (0, ki.jsx)(vu, {
                label: Wi(`creatorMonetise:earningsPerPlayer_${ui}`),
                icon: Ui,
                value: (0, lu.g)(ei[ui]),
                lead: Ri
              }, ui)
            }))
          }), (0, ki.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: Wi("creatorMonetise:earningsPerPlayerNote", {
              days: Wu.tb
            })
          })]
        }), null === ei && (0, ki.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Wi("creatorMonetise:earningsPerPlayerNone", {
            days: Wu.tb
          })
        })]
      }) : null
    }
    const Pu = [];

    function Du(ii) {
      let {
        status: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ri.H)(), [Wi, li] = (0, ei.useState)(!1), Gi = (0, Di.p)(ui, !0).canAccept, Pi = (0, ki.jsxs)(ki.Fragment, {
        children: [(0, ki.jsx)(mi.e, {
          name: Di.n.icon
        }), Ui(Di.n.labelKey)]
      });
      return (0, ki.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, ki.jsx)("p", {
          children: Ui(null !== ui.agreement ? "creatorMonetise:reacceptLine" : Di.n.lineKey)
        }), Gi && (0, ki.jsx)(Ii.j, {
          onClick: () => {
            li(!0)
          },
          children: Pi
        }), !Gi && (0, ki.jsx)(Ii.j, {
          to: vi.A.monetise,
          children: Pi
        }), Wi && (0, ki.jsx)(Si.c, {
          close: () => {
            li(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function Zu(ii) {
      let {
        schematicId: ui,
        gameName: Ui,
        published: Gi,
        earnings: Ii,
        isOwner: vi,
        isDeveloper: Si
      } = ii;
      const {
        t: Pi
      } = (0, Ri.H)(), {
        state: Di,
        onProduct: Zi,
        onDeleted: Xi
      } = (0, Ci.y)(ui), Qi = (0, Ci.F)(ui), zi = (0, ei.useMemo)((() => "loaded" === Qi.status ? new Map(Qi.data.bySku.map((ii => {
        let {
          sku: ui,
          count: Ui
        } = ii;
        return [ui, Ui]
      }))) : null), [Qi]), Yi = (0, Wi.d)(), di = "loaded" === Di.status ? Di.data.products : Pu, si = (0, ei.useMemo)((() => ({
        schematicId: ui,
        name: Ui,
        published: Gi,
        products: di
      })), [ui, Ui, Gi, di]);
      if ("loading" === Di.status) return (0, ki.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, ki.jsx)(li.e, {})
      });
      if ("error" === Di.status) return (0, ki.jsx)("div", {
        className: "StudioPageMessage",
        children: Pi("creatorMonetise:productsFailed")
      });
      const Oi = di.some((ii => "approved" === ii.status)),
        ti = Si && !vi && di.some((ii => (0, Li.j)(ii)));
      return (0, ki.jsxs)(ki.Fragment, {
        children: [ti && (0, ki.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: Pi("creatorMonetise:devOnly")
        }), Oi && !Gi && (0, ki.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, ki.jsx)(mi.e, {
            name: "lock"
          }), Pi("creatorMonetise:gameUnpublished")]
        }), (0, ki.jsx)(Su, {
          state: Qi,
          hasApproved: Oi,
          earnings: Ii
        }), (0, ki.jsx)(Ru, {
          kind: "product",
          game: si,
          countBySku: zi,
          assets: Yi,
          canEdit: vi,
          isDeveloper: Si,
          onProduct: Zi,
          onDeleted: Xi
        }), (0, ki.jsx)(Ru, {
          kind: "membership",
          game: si,
          countBySku: zi,
          assets: Yi,
          canEdit: vi,
          isDeveloper: Si,
          onProduct: Zi,
          onDeleted: Xi
        }), Si && !vi && (0, ki.jsx)(Xu, {
          ownerDbId: Di.data.ownerDbId
        })]
      })
    }

    function Xu(ii) {
      let {
        ownerDbId: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ri.H)();
      return (0, ki.jsxs)(Gi.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, Fi.d)(ui),
        children: [Ui("creatorMonetise:creatorDashboard"), (0, ki.jsx)(mi.e, {
          name: "arrow-right"
        })]
      })
    }

    function Qu(ii) {
      let {
        isDeveloper: ui,
        ...Ui
      } = ii;
      const {
        t: ei
      } = (0, Ri.H)(), Wi = (0, Di.t)(void 0, {
        refresh: !0
      });
      if ("loading" === Wi.kind) return (0, ki.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, ki.jsx)(li.e, {})
      });
      if ("error" === Wi.kind) return (0, ki.jsx)("div", {
        className: "StudioPageMessage",
        children: ei("creatorMonetise:failedToLoad")
      });
      const {
        tab: mi
      } = Wi.status;
      return (0, ki.jsxs)(ki.Fragment, {
        children: ["monetiseManage" === mi && (0, ki.jsx)(Zu, {
          ...Ui,
          isOwner: !0,
          isDeveloper: ui
        }), "monetiseRevoked" === mi && (0, ki.jsx)(Pi.e, {
          status: Wi.status
        }), "monetiseOnboarding" === mi && (0, ki.jsx)(Du, {
          status: Wi.status
        })]
      })
    }

    function zu(ii) {
      let {
        isOwner: ui,
        isDeveloper: Ui,
        ...ei
      } = ii;
      return (0, ki.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [ui && (0, ki.jsx)(Qu, {
          ...ei,
          isDeveloper: Ui
        }), !ui && (0, ki.jsx)(Zu, {
          ...ei,
          isOwner: !1,
          isDeveloper: Ui
        })]
      })
    }
  },
  9910: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      e: () => vi,
      g: () => Ii
    });
    var ei = Ui(9905),
      Ri = Ui(764),
      Wi = Ui(1470),
      mi = Ui(4469),
      li = Ui(1815),
      Gi = Ui(1366);

    function Ii(ii) {
      const ui = (0, ei.e)(ii);
      return 0 === ui ? (0, Ri.Q)(Math.round(ii)) : ii.toLocaleString(void 0, {
        minimumFractionDigits: ui,
        maximumFractionDigits: ui
      })
    }
    const vi = [{
      id: "superGems",
      icon: (0, Gi.jsx)(mi.k, {})
    }, {
      id: "memberCores",
      icon: (0, Gi.jsx)(mi.d, {})
    }];

    function Si(ii) {
      let {
        earnings: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)();
      return null === ui ? (0, Gi.jsx)("td", {
        children: "-"
      }) : (0, Gi.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Gi.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Ii(ui.total)
        }), (0, Gi.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: vi.map((ii => {
            let {
              id: ei,
              icon: Ri
            } = ii;
            const Wi = Ui(`creatorMonetise:earningsPerPlayer_${ei}`),
              mi = Ii(ui[ei]);
            return (0, Gi.jsx)(li.i, {
              tooltipInner: Wi,
              hoverOnly: !0,
              children: (0, Gi.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${Wi}: ${mi}`,
                children: [Ri, mi]
              })
            }, ei)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);