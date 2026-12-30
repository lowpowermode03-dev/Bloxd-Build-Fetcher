export const id = 176;
export const ids = [176];
export const modules = {
  44286: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Px
    });
    Qm(8625), Qm(10323), Qm(10329);
    var am = Qm(54),
      Xm = Qm(1469),
      Om = Qm(8555),
      nm = Qm(1835),
      gm = Qm(1949),
      Ym = Qm(2007),
      cm = Qm(1934),
      Km = Qm(2033),
      ym = Qm(10361),
      em = Qm(10365),
      Fm = Qm(7984),
      bm = Qm(10392),
      Vm = Qm(1523),
      Dm = Qm(1807),
      um = Qm(1394),
      Pm = Qm(922),
      tm = Qm(1349),
      Jm = Qm.n(tm),
      Am = Qm(10417),
      Zm = Qm(5911),
      km = Qm(2307),
      om = Qm(7848),
      Sm = Qm(10645),
      Tm = Qm(10408),
      rm = Qm(1375);
    const dm = 40,
      sm = (0, am.memo)((function(mm) {
        let {
          name: xm,
          assets: Qm,
          picked: am,
          onPick: Xm
        } = mm;
        const Om = (0, Am.h)(xm) ? (0, Tm.h)(xm) : xm;
        return (0, rm.jsx)("button", {
          type: "button",
          className: Jm()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: am
          }),
          title: Om,
          "aria-label": Om,
          "aria-pressed": am,
          onClick: () => {
            Xm(xm)
          },
          children: (0, rm.jsx)(Sm.e, {
            name: xm,
            assets: Qm
          })
        })
      }));

    function Gm(mm) {
      let {
        names: xm,
        assets: Qm,
        picked: am,
        onPick: Xm
      } = mm;
      const Om = (0, om.e)();
      return (0, rm.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (Om ? xm : xm.slice(0, dm)).map((mm => (0, rm.jsx)(sm, {
          name: mm,
          assets: Qm,
          picked: mm === am,
          onPick: Xm
        }, mm)))
      })
    }

    function fm(mm) {
      let {
        picked: xm,
        assets: Qm,
        onPick: Om
      } = mm;
      const {
        t: nm
      } = (0, Xm.A)(), [gm, Ym] = (0, am.useState)((() => (0, Am.h)(xm) ? "symbols" : "items")), [cm, Km] = (0, am.useState)(""), ym = (0, Tm.j)(cm), em = "" !== ym, {
        shown: Fm,
        total: bm
      } = (0, am.useMemo)((() => (0, Tm.c)(gm, ym)), [gm, ym]), Vm = (0, am.useMemo)((() => [{
        value: "items",
        label: nm("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: nm("creatorMonetise:iconKind_symbols")
      }]), [nm]);
      return (0, rm.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, rm.jsx)(km.b, {
          className: "CreatorProductIconSearch",
          placeholderText: nm("creatorMonetise:iconSearch"),
          ariaLabel: nm("creatorMonetise:iconSearch"),
          onValueChange: Km,
          enterKeyHint: "search",
          passEscape: !0
        }), !em && (0, rm.jsx)(Zm.d, {
          className: "CreatorProductIconKind",
          options: Vm,
          value: gm,
          onChange: Ym,
          ariaLabel: nm("creatorMonetise:iconKindLabel")
        }), 0 === bm && (0, rm.jsx)("div", {
          className: "CreatorProductIconNote",
          children: nm("creatorMonetise:iconNone")
        }), (0, rm.jsx)(Gm, {
          names: Fm,
          assets: Qm,
          picked: xm,
          onPick: Om
        }, em ? `search:${ym}` : gm), Fm.length < bm && (0, rm.jsx)("div", {
          className: "CreatorProductIconNote",
          children: nm(em ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: Fm.length,
            total: bm.toLocaleString()
          })
        })]
      })
    }
    var hm = Qm(10401),
      Um = Qm(8663),
      Nm = Qm(738),
      wm = Qm(4965),
      Im = Qm(5129),
      Em = Qm(5124);

    function Bm(mm) {
      let {
        code: xm
      } = mm;
      const {
        t: Qm
      } = (0, Xm.A)(), [Om, gm] = (0, Em.m)(), Ym = (0, am.useRef)(null), cm = Qm(Om ? "general:copied" : "general:copy");
      return (0, rm.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, rm.jsx)("pre", {
          ref: Ym,
          className: "CodeSnippetText",
          children: xm
        }), (0, rm.jsx)("button", {
          type: "button",
          className: Jm()("CodeSnippetCopy", {
            CodeSnippetCopied: Om
          }),
          title: cm,
          "aria-label": cm,
          onClick: () => {
            (0, Im.i)(xm).then(gm, (mm => {
              console.error("Failed to copy a code snippet", mm), document.getSelection().selectAllChildren(Ym.current)
            }))
          },
          children: (0, rm.jsx)(nm.d, {
            name: Om ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var pm = Qm(10327);
    const lm = {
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

    function Mm(mm, xm, Qm) {
      const am = JSON.stringify(xm),
        {
          promptMethod: Xm,
          callback: Om,
          idParam: nm
        } = lm[mm];
      return [`// ${Qm.prompt}`, `// ${Xm}(playerId, ${am})`, "", Om, `\tif (${nm} === ${am}) {`, `\t\t// ${Qm.grant}`, "\t}", "}"].join("\n")
    }

    function im(mm) {
      let {
        kind: xm,
        sku: Qm
      } = mm;
      const {
        t: am
      } = (0, Xm.A)();
      return (0, rm.jsxs)(rm.Fragment, {
        children: [(0, rm.jsx)(Bm, {
          code: Mm(xm, Qm, {
            prompt: am(`creatorMonetise:codePrompt_${xm}`),
            grant: am(`creatorMonetise:codeGrant_${xm}`)
          })
        }), (0, rm.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: pm.j,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: mm => {
            (0, wm.d)(mm, `${Nm.c}${pm.j}`)
          },
          children: [am("creatorMonetise:codeExample"), (0, rm.jsx)(nm.d, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var Wm = Qm(10662),
      jm = Qm(10618);

    function qm(mm) {
      let {
        kind: xm,
        product: Qm,
        statusAction: Om,
        form: gm,
        assets: Ym,
        skuFollowsName: Km,
        iconFollowsName: ym,
        showCode: em,
        problemOf: Fm,
        update: Vm,
        showProblem: Dm,
        onSkuTyped: um,
        onPickIcon: Pm
      } = mm;
      const {
        t: tm
      } = (0, Xm.A)(), Jm = (0, am.useRef)(null), Am = null === Qm, Zm = "membership" === xm && null != (null === Qm || void 0 === Qm ? void 0 : Qm.live), om = Fm("icon");
      return (0, rm.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== Qm && (0, rm.jsx)(Wm.i, {
          product: Qm,
          action: Om
        }), (0, rm.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, rm.jsxs)(cm._, {
            className: "CreatorProductEditorIcon",
            ariaLabel: tm("creatorMonetise:iconChange"),
            onClick: Pm,
            children: [(0, rm.jsx)(Sm.e, {
              name: gm.icon,
              assets: Ym
            }), (0, rm.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, rm.jsx)(nm.d, {
                name: "pen"
              })
            })]
          }), (0, rm.jsx)(Um.g, {
            label: tm("creatorMonetise:nameLabel"),
            problem: Fm("name"),
            children: (0, rm.jsx)(km.b, {
              className: "CreatorProductEditorInput",
              defaultValue: gm.name,
              maxLength: bm.u,
              placeholderText: tm(`creatorMonetise:namePlaceholder_${xm}`),
              onValueChange: mm => {
                const Qm = ym ? {
                  icon: (0, hm.l)(xm, mm)
                } : {};
                if (!Km) return void Vm({
                  name: mm,
                  ...Qm
                });
                const am = (0, hm.n)(mm);
                Jm.current && (Jm.current.value = am), Vm({
                  name: mm,
                  ...Qm,
                  sku: am
                })
              },
              onBlur: () => {
                Dm("name")
              }
            })
          })]
        }), null !== om && (0, rm.jsx)(Um.g, {
          problem: om
        }), (0, rm.jsx)(Um.g, {
          label: tm(`creatorMonetise:descriptionLabel_${xm}`),
          caption: gm.description.length >= .75 * bm.l ? `${gm.description.length} / ${bm.l}` : void 0,
          problem: Fm("description"),
          children: (0, rm.jsx)(km.b, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: gm.description,
            maxLength: bm.l,
            placeholderText: tm(`creatorMonetise:descriptionPlaceholder_${xm}`),
            onValueChange: mm => {
              Vm({
                description: mm
              })
            },
            onBlur: () => {
              Dm("description")
            }
          })
        }), (0, rm.jsx)(zm, {
          kind: xm,
          price: gm.price,
          locked: Zm,
          problem: Fm("price"),
          onChange: mm => {
            Vm({
              price: mm
            })
          },
          onBlur: () => {
            Dm("price")
          }
        }), (0, rm.jsxs)(Um.g, {
          label: tm("creatorMonetise:skuLabel"),
          caption: Am ? tm("creatorMonetise:skuHint") : void 0,
          problem: Fm("sku"),
          children: [Am && (0, rm.jsx)(km.b, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: Jm,
            defaultValue: gm.sku,
            maxLength: bm.z,
            placeholderText: "membership" === xm ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: mm => {
              um(), Vm({
                sku: mm
              })
            },
            onBlur: () => {
              Dm("sku")
            }
          }), !Am && (0, rm.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: gm.sku
          })]
        }), em && (0, rm.jsx)(Um.g, {
          label: tm("creatorMonetise:codeLabel"),
          children: (0, rm.jsx)(im, {
            kind: xm,
            sku: gm.sku
          })
        })]
      })
    }

    function zm(mm) {
      let {
        kind: xm,
        price: Qm,
        locked: am,
        problem: Om,
        onChange: nm,
        onBlur: gm
      } = mm;
      const {
        t: Ym
      } = (0, Xm.A)();
      return (0, rm.jsx)(Um.g, {
        label: Ym(`creatorMonetise:priceLabel_${xm}`),
        caption: Ym(am ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${xm}`, hm.d),
        problem: Om,
        children: (0, rm.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, rm.jsx)(jm.b, {
            kind: xm
          }), am && (0, rm.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: Qm
          }), !am && (0, rm.jsx)(km.b, {
            className: "CreatorProductEditorInput",
            defaultValue: Qm,
            inputMode: "numeric",
            maxLength: bm.y[xm].max.toLocaleString("en").length + 1,
            ariaLabel: Ym(`creatorMonetise:priceLabel_${xm}`),
            onValueChange: nm,
            onBlur: gm
          })]
        })
      })
    }
    var Lm = Qm(10628),
      Cm = Qm(10607),
      Rm = Qm(10378);

    function Hm(mm) {
      let {
        kind: xm,
        game: Qm,
        product: Om,
        assets: nm,
        onSaved: gm,
        close: Ym
      } = mm;
      const {
        t: Km
      } = (0, Xm.A)(), {
        userContext: ym
      } = (0, um.d)(), em = null === Om, [Fm, bm] = (0, am.useState)((() => null === Om ? (0, hm.v)(xm) : (0, hm.c)(Om))), [Vm, tm] = (0, am.useState)(new Set), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(!1), [om, Sm] = (0, am.useState)(!1), [dm, sm] = (0, am.useState)(!1), [Gm, Um] = (0, am.useState)(!1), [Nm, wm] = (0, am.useState)(null);
      (0, am.useEffect)((() => {
        if (em) return (0, Pm.d)((() => {
          (0, Tm.e)()
        }))
      }), [em]);
      const Im = (0, hm.g)(xm, Fm, em ? Qm.products : null),
        Em = Object.keys(Im).length > 0,
        Bm = (0, hm.q)(Om, Fm),
        pm = mm => {
          wm(null), bm((xm => ({
            ...xm,
            ...mm
          })))
        },
        lm = mm => {
          gm(mm), Ym()
        },
        Mm = mm => {
          Um(!0), wm(null), (0, Rm.G)(ym, {
            schematicId: Qm.schematicId,
            sku: Fm.sku,
            kind: xm,
            listing: mm,
            ...null === Om ? {} : {
              expectedVersion: Om.version
            }
          }).then((Qm => {
            if ("saved" !== Qm.outcome) {
              if ("conflict" === Qm.outcome && null !== Qm.product) {
                if (Qm.product.kind === xm && (0, hm.t)(Qm.product, mm) && null === Qm.product.rejectionReason) return void lm(Qm.product);
                gm(Qm.product)
              }
              wm((0, hm.o)(Qm, em)), Um(!1)
            } else lm(Qm.product)
          })).catch((mm => {
            console.error("Failed to save a creator product", mm), wm({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), Um(!1)
          }))
        },
        im = null === Om ? null : Om.live,
        Wm = null !== Om && null !== im && (null !== Om.draft || (0, Cm.p)(Om)) && (0, rm.jsx)(cm._, {
          className: "CreatorProductEditorBackToLive",
          disabled: Gm,
          onClick: () => {
            Mm(im)
          },
          children: Km(null === Om.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        jm = mm => {
          Um(!0), wm(null), mm.then((mm => {
            const {
              product: xm,
              problemKey: Qm
            } = "deleted" in mm ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : mm;
            null !== Qm || null === xm ? (null !== xm && gm(xm), sm(!1), wm({
              field: null,
              key: null !== Qm && void 0 !== Qm ? Qm : "creatorMonetise:saveFailed"
            }), Um(!1)) : lm(xm)
          }))
        },
        zm = null !== Nm && null === Nm.field && (0, rm.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: Km(Nm.key, hm.d)
        }),
        Hm = null !== Om && (0, rm.jsxs)(rm.Fragment, {
          children: [Wm, (0, rm.jsx)(Lm.b, {
            product: Om,
            disabled: Gm,
            asDeveloper: !1,
            askStop: () => {
              wm(null), sm(!0)
            },
            act: jm
          })]
        }),
        mx = `creatorMonetise:${em?"add":"edit"}Title_${xm}`;
      return dm && null !== Om ? (0, rm.jsx)(Lm.e, {
        product: Om,
        saving: Gm,
        answer: zm,
        act: jm,
        onKeep: () => {
          sm(!1)
        }
      }) : (0, rm.jsxs)(Dm.i, {
        close: Ym,
        className: "CreatorProductEditor",
        title: Zm ? "creatorMonetise:iconTitle" : mx,
        padStartsOn: "content",
        confirm: Zm ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: Bm || Gm,
          loading: Gm,
          onClick: () => {
            Em ? tm(new Set(Object.keys(Im))) : Mm((0, hm.h)(Fm))
          }
        },
        cancel: Zm ? {
          text: "general:back",
          onClick: () => {
            km(!1)
          }
        } : {
          text: "general:cancel",
          onClick: Ym
        },
        footer: zm,
        children: [Zm && (0, rm.jsx)(fm, {
          picked: Fm.icon,
          assets: nm,
          onPick: mm => {
            pm({
              icon: mm
            }), Sm(!0), km(!1)
          }
        }), !Zm && (0, rm.jsx)(qm, {
          kind: xm,
          product: Om,
          statusAction: Hm,
          form: Fm,
          assets: nm,
          skuFollowsName: em && !Jm,
          iconFollowsName: em && !om,
          showCode: void 0 === Im.sku,
          problemOf: mm => {
            if ((null === Nm || void 0 === Nm ? void 0 : Nm.field) === mm) return Km(Nm.key, hm.d);
            const xm = Vm.has(mm) ? Im[mm] : void 0;
            return void 0 === xm ? null : Km(xm, hm.d)
          },
          update: pm,
          showProblem: mm => {
            tm((xm => new Set([...xm, mm])))
          },
          onSkuTyped: () => {
            Am(!0)
          },
          onPickIcon: () => {
            km(!0)
          }
        })]
      })
    }
    var mx = Qm(10316),
      xx = Qm(10616);
    const Qx = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function ax(mm) {
      let {
        hG: xm
      } = mm;
      const {
        t: Qm
      } = (0, Xm.A)(), am = (0, mx.p)();
      return (0, rm.jsxs)(Vm.e, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, rm.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: Qx.map(((mm, xm) => (0, rm.jsxs)("li", {
            children: [(0, rm.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: xm + 1
            }), Qm(`creatorMonetise:${mm}`)]
          }, mm)))
        }), (0, rm.jsxs)(cm.l, {
          className: "CreatorProductEmptyAdd",
          disabled: am,
          onClick: am ? void 0 : xm,
          children: [(0, rm.jsx)(nm.d, {
            name: "plus"
          }), Qm("creatorMonetise:add_product")]
        })]
      })
    }

    function Xx(mm) {
      var xm;
      let {
        kind: Qm,
        game: Om,
        countBySku: gm,
        assets: Ym,
        canEdit: Km,
        isDeveloper: ym,
        onProduct: em,
        onDeleted: Fm
      } = mm;
      const {
        t: Vm
      } = (0, Xm.A)(), Dm = (0, mx.p)(), [um, Pm] = (0, am.useState)(void 0), tm = (0, am.useMemo)((() => (0, Cm.D)(Om.products.filter((mm => mm.kind === Qm)))), [Om.products, Qm]), Jm = tm.filter((mm => "approved" === mm.status || "pendingReview" === mm.status)).length >= bm.q[Qm], Am = Km && "product" === Qm && 0 === tm.length, Zm = (0, am.useCallback)((mm => {
        Pm(mm)
      }), []), km = (0, am.useCallback)((() => {
        Pm(null)
      }), []), om = (0, am.useCallback)((() => {
        Pm(void 0)
      }), []), Sm = void 0 === um || null === um ? null : null !== (xm = tm.find((mm => mm.sku === um))) && void 0 !== xm ? xm : null;
      return (0, rm.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, rm.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, rm.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, rm.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, rm.jsx)(jm.b, {
                kind: Qm
              }), Vm(`creatorMonetise:${Qm}sTitle`)]
            }), 0 === tm.length && (0, rm.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: Vm(`creatorMonetise:${Qm}sBody`)
            })]
          }), Km && !Am && (0, rm.jsxs)(cm.f, {
            className: "CreatorProductListAdd",
            disabled: Jm || Dm,
            onClick: Dm ? void 0 : km,
            children: [(0, rm.jsx)(nm.d, {
              name: "plus"
            }), Vm(`creatorMonetise:add_${Qm}`)]
          })]
        }), Km && Jm && (0, rm.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Vm(`creatorMonetise:full_${Qm}`, {
            count: bm.q[Qm]
          })
        }), 0 === tm.length && !Km && (0, rm.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Vm(`creatorMonetise:none_${Qm}`)
        }), Am && (0, rm.jsx)(ax, {
          hG: km
        }), tm.length > 0 && (0, rm.jsx)("ul", {
          className: "CreatorProductRows",
          children: tm.map((mm => {
            var xm;
            return (0, rm.jsx)(xx.b, {
              product: mm,
              count: null === gm ? null : null !== (xm = gm.get(mm.sku)) && void 0 !== xm ? xm : 0,
              assets: Ym,
              isDeveloper: ym,
              onEdit: Km ? Zm : void 0,
              onProduct: em,
              onDeleted: Fm
            }, mm.sku)
          }))
        }), void 0 !== um && (null === um || null !== Sm) && (0, rm.jsx)(Hm, {
          kind: Qm,
          game: Om,
          product: Sm,
          assets: Ym,
          onSaved: em,
          close: om
        })]
      })
    }
    var Ox = Qm(454),
      nx = Qm(4998),
      gx = Qm(10351);
    const Yx = [{
        id: "superGems",
        icon: (0, rm.jsx)(nx.l, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, rm.jsx)(nm.d, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, rm.jsx)(nx.g, {})
      }],
      vx = [{
        id: "total",
        icon: (0, rm.jsx)(nm.d, {
          name: "coins"
        }),
        lead: !0
      }, ...gx.g];

    function cx(mm) {
      let {
        label: xm,
        icon: Qm,
        value: am,
        lead: Xm
      } = mm;
      return (0, rm.jsxs)(Vm.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: Jm()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: Xm
        }),
        children: [(0, rm.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [Qm, xm]
        }), (0, rm.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: am
        })]
      })
    }

    function Kx(mm) {
      let {
        state: xm,
        hasApproved: Qm,
        earnings: am
      } = mm;
      const {
        t: Om
      } = (0, Xm.A)(), gm = "loaded" === xm.status && (xm.data.superGems > 0 || xm.data.bySku.length > 0);
      return Qm || gm || "error" === xm.status ? (0, rm.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, rm.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, rm.jsx)(nm.d, {
            name: "coins"
          }), Om("creatorMonetise:salesTitle")]
        }), (0, rm.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: Yx.map((mm => {
            let {
              id: Qm,
              icon: am,
              lead: Xm
            } = mm;
            return (0, rm.jsx)(cx, {
              label: Om(`creatorMonetise:sales_${Qm}`),
              icon: am,
              value: "loaded" === xm.status ? xm.data[Qm].toLocaleString() : "\u2026",
              lead: Xm
            }, Qm)
          }))
        }), "error" === xm.status && (0, rm.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Om("creatorMonetise:salesFailed")
        }), null !== am && (0, rm.jsxs)(rm.Fragment, {
          children: [(0, rm.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: vx.map((mm => {
              let {
                id: xm,
                icon: Qm,
                lead: Xm
              } = mm;
              return (0, rm.jsx)(cx, {
                label: Om(`creatorMonetise:earningsPerPlayer_${xm}`),
                icon: Qm,
                value: (0, gx.i)(am[xm]),
                lead: Xm
              }, xm)
            }))
          }), (0, rm.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: Om("creatorMonetise:earningsPerPlayerNote", {
              days: Ox.qb
            })
          })]
        }), null === am && (0, rm.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Om("creatorMonetise:earningsPerPlayerNone", {
            days: Ox.qb
          })
        })]
      }) : null
    }
    const yx = [];

    function ex(mm) {
      let {
        status: xm
      } = mm;
      const {
        t: Qm
      } = (0, Xm.A)(), [Om, gm] = (0, am.useState)(!1), Ym = (0, mx.p)(), em = (0, Fm.q)(xm, !Ym).canAccept, bm = (0, rm.jsxs)(rm.Fragment, {
        children: [(0, rm.jsx)(nm.d, {
          name: Fm.o.icon
        }), Qm(Fm.o.labelKey)]
      });
      return (0, rm.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, rm.jsx)("p", {
          children: Qm(null !== xm.agreement ? "creatorMonetise:reacceptLine" : Fm.o.lineKey)
        }), em && (0, rm.jsx)(cm.l, {
          onClick: () => {
            gm(!0)
          },
          children: bm
        }), !em && !Ym && (0, rm.jsx)(cm.l, {
          to: Km.z.monetise,
          children: bm
        }), Ym && (0, rm.jsx)(cm.l, {
          disabled: !0,
          children: bm
        }), Om && (0, rm.jsx)(ym.b, {
          close: () => {
            gm(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function Fx(mm) {
      let {
        schematicId: xm,
        gameName: Qm,
        published: Ym,
        earnings: cm,
        isOwner: Km,
        isDeveloper: ym,
        load: em
      } = mm;
      const {
        t: Fm
      } = (0, Xm.A)(), {
        state: bm,
        onProduct: Vm,
        onDeleted: Dm
      } = em, um = (0, Rm.L)(xm), Pm = (0, am.useMemo)((() => "loaded" === um.status ? new Map(um.data.bySku.map((mm => {
        let {
          sku: xm,
          count: Qm
        } = mm;
        return [xm, Qm]
      }))) : null), [um]), tm = (0, Om.d)(), Jm = "loaded" === bm.status ? bm.data.products : yx, Am = (0, am.useMemo)((() => ({
        schematicId: xm,
        name: Qm,
        published: Ym,
        products: Jm
      })), [xm, Qm, Ym, Jm]);
      if ("loading" === bm.status) return (0, rm.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, rm.jsx)(gm.c, {})
      });
      if ("error" === bm.status) return (0, rm.jsx)("div", {
        className: "StudioPageMessage",
        children: Fm("creatorMonetise:productsFailed")
      });
      const Zm = Jm.some((mm => "approved" === mm.status)),
        km = ym && !Km && Jm.some((mm => (0, Cm.n)(mm)));
      return (0, rm.jsxs)(rm.Fragment, {
        children: [km && (0, rm.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: Fm("creatorMonetise:devOnly")
        }), Zm && !Ym && (0, rm.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, rm.jsx)(nm.d, {
            name: "lock"
          }), Fm("creatorMonetise:gameUnpublished")]
        }), (0, rm.jsx)(Kx, {
          state: um,
          hasApproved: Zm,
          earnings: cm
        }), (0, rm.jsx)(Xx, {
          kind: "product",
          game: Am,
          countBySku: Pm,
          assets: tm,
          canEdit: Km,
          isDeveloper: ym,
          onProduct: Vm,
          onDeleted: Dm
        }), (0, rm.jsx)(Xx, {
          kind: "membership",
          game: Am,
          countBySku: Pm,
          assets: tm,
          canEdit: Km,
          isDeveloper: ym,
          onProduct: Vm,
          onDeleted: Dm
        }), ym && !Km && (0, rm.jsxs)("div", {
          className: "StudioGameMonetiseCreatorLinks",
          children: [(0, rm.jsx)(bx, {
            ownerDbId: bm.data.ownerDbId
          }), (0, rm.jsx)(mx.j, {
            to: (0, pm.f)(xm, !0)
          })]
        })]
      })
    }

    function bx(mm) {
      let {
        ownerDbId: xm
      } = mm;
      const {
        t: Qm
      } = (0, Xm.A)();
      return (0, rm.jsxs)(Ym.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, pm.c)(xm),
        children: [Qm("creatorMonetise:creatorDashboard"), (0, rm.jsx)(nm.d, {
          name: "arrow-right"
        })]
      })
    }

    function Vx(mm) {
      return (0, rm.jsx)(Fx, {
        ...mm,
        load: (0, Rm.H)(mm.schematicId)
      })
    }

    function Dx(mm) {
      let {
        isDeveloper: xm,
        viewed: Qm,
        ...am
      } = mm;
      const {
        t: Om
      } = (0, Xm.A)(), nm = (0, Fm.s)(null === Qm || void 0 === Qm ? void 0 : Qm.owner, {
        refresh: !0
      });
      if ("loading" === nm.kind) return (0, rm.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, rm.jsx)(gm.c, {})
      });
      if ("error" === nm.kind) return (0, rm.jsx)("div", {
        className: "StudioPageMessage",
        children: Om("creatorMonetise:failedToLoad")
      });
      const {
        tab: Ym
      } = nm.status;
      return (0, rm.jsxs)(rm.Fragment, {
        children: ["monetiseManage" === Ym && void 0 === Qm && (0, rm.jsx)(Vx, {
          ...am,
          isOwner: !0,
          isDeveloper: xm
        }), "monetiseManage" === Ym && void 0 !== Qm && (0, rm.jsx)(Fx, {
          ...am,
          isOwner: !0,
          isDeveloper: xm,
          load: Qm.load
        }), "monetiseRevoked" === Ym && (0, rm.jsx)(em.d, {
          status: nm.status
        }), "monetiseOnboarding" === Ym && (0, rm.jsx)(ex, {
          status: nm.status
        })]
      })
    }

    function ux(mm) {
      let {
        onOwnerKnown: xm,
        ...Qm
      } = mm;
      const {
        t: Om
      } = (0, Xm.A)(), nm = (0, Rm.H)(Qm.schematicId), Ym = "loaded" === nm.state.status ? nm.state.data.ownerDbId : null;
      return (0, am.useEffect)((() => {
        null !== Ym && (null === xm || void 0 === xm || xm(Ym))
      }), [Ym, xm]), "loading" === nm.state.status ? (0, rm.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, rm.jsx)(gm.c, {})
      }) : "error" === nm.state.status ? (0, rm.jsx)("div", {
        className: "StudioPageMessage",
        children: Om("creatorMonetise:productsFailed")
      }) : (0, rm.jsx)(Dx, {
        ...Qm,
        isDeveloper: !1,
        viewed: {
          owner: nm.state.data.ownerDbId,
          load: nm
        }
      })
    }

    function Px(mm) {
      let {
        isOwner: xm,
        isDeveloper: Qm,
        onOwnerKnown: am,
        ...Xm
      } = mm;
      const Om = (0, mx.p)();
      return (0, rm.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [Om && (0, rm.jsx)(ux, {
          ...Xm,
          onOwnerKnown: am
        }), !Om && xm && (0, rm.jsx)(Dx, {
          ...Xm,
          isDeveloper: Qm
        }), !Om && !xm && (0, rm.jsx)(Vx, {
          ...Xm,
          isOwner: !1,
          isDeveloper: Qm
        })]
      })
    }
  },
  10351: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      g: () => Km,
      i: () => cm
    });
    var am = Qm(10335),
      Xm = Qm(715),
      Om = Qm(1469),
      nm = Qm(4998),
      gm = Qm(1809),
      Ym = Qm(1375);

    function cm(mm) {
      const xm = (0, am.e)(mm);
      return 0 === xm ? (0, Xm.E)(Math.round(mm)) : mm.toLocaleString(void 0, {
        minimumFractionDigits: xm,
        maximumFractionDigits: xm
      })
    }
    const Km = [{
      id: "superGems",
      icon: (0, Ym.jsx)(nm.l, {})
    }, {
      id: "memberCores",
      icon: (0, Ym.jsx)(nm.g, {})
    }];

    function ym(mm) {
      let {
        earnings: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)();
      return null === xm ? (0, Ym.jsx)("td", {
        children: "-"
      }) : (0, Ym.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Ym.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: cm(xm.total)
        }), (0, Ym.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: Km.map((mm => {
            let {
              id: am,
              icon: Xm
            } = mm;
            const Om = Qm(`creatorMonetise:earningsPerPlayer_${am}`),
              nm = cm(xm[am]);
            return (0, Ym.jsx)(gm.g, {
              tooltipInner: Om,
              hoverOnly: !0,
              children: (0, Ym.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${Om}: ${nm}`,
                children: [Xm, nm]
              })
            }, am)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);