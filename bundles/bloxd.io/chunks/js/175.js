export const id = 175;
export const ids = [175];
export const modules = {
  44643: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => sH
    });
    Um(8670), Um(10367), Um(10376);
    var dm = Um(50),
      xm = Um(1471),
      Am = Um(8595),
      Dm = Um(1844),
      Bm = Um(1957),
      Pm = Um(1997),
      Lm = Um(1946),
      Fm = Um(2028),
      hm = Um(10395),
      bm = Um(10400),
      am = Um(7965),
      km = Um(10429),
      Rm = Um(1544),
      lm = Um(1820),
      Im = Um(1376),
      Nm = Um(930),
      sm = Um(1319),
      pm = Um.n(sm),
      Mm = Um(10445),
      Km = Um(5755),
      Qm = Um(2317),
      qm = Um(7834),
      cm = Um(10664),
      Xm = Um(10441),
      tm = Um(1361);
    const jm = 40,
      Zm = (0, dm.memo)((function(mm) {
        let {
          name: Hm,
          assets: Um,
          picked: dm,
          onPick: xm
        } = mm;
        const Am = (0, Mm.m)(Hm) ? (0, Xm.j)(Hm) : Hm;
        return (0, tm.jsx)("button", {
          type: "button",
          className: pm()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: dm
          }),
          title: Am,
          "aria-label": Am,
          "aria-pressed": dm,
          onClick: () => {
            xm(Hm)
          },
          children: (0, tm.jsx)(cm.e, {
            name: Hm,
            assets: Um
          })
        })
      }));

    function Cm(mm) {
      let {
        names: Hm,
        assets: Um,
        picked: dm,
        onPick: xm
      } = mm;
      const Am = (0, qm.e)();
      return (0, tm.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (Am ? Hm : Hm.slice(0, jm)).map((mm => (0, tm.jsx)(Zm, {
          name: mm,
          assets: Um,
          picked: mm === dm,
          onPick: xm
        }, mm)))
      })
    }

    function nm(mm) {
      let {
        picked: Hm,
        assets: Um,
        onPick: Am
      } = mm;
      const {
        t: Dm
      } = (0, xm.I)(), [Bm, Pm] = (0, dm.useState)((() => (0, Mm.m)(Hm) ? "symbols" : "items")), [Lm, Fm] = (0, dm.useState)(""), hm = (0, Xm.l)(Lm), bm = "" !== hm, {
        shown: am,
        total: km
      } = (0, dm.useMemo)((() => (0, Xm.d)(Bm, hm)), [Bm, hm]), Rm = (0, dm.useMemo)((() => [{
        value: "items",
        label: Dm("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: Dm("creatorMonetise:iconKind_symbols")
      }]), [Dm]);
      return (0, tm.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, tm.jsx)(Qm.b, {
          className: "CreatorProductIconSearch",
          placeholderText: Dm("creatorMonetise:iconSearch"),
          ariaLabel: Dm("creatorMonetise:iconSearch"),
          onValueChange: Fm,
          enterKeyHint: "search",
          passEscape: !0
        }), !bm && (0, tm.jsx)(Km.e, {
          className: "CreatorProductIconKind",
          options: Rm,
          value: Bm,
          onChange: Pm,
          ariaLabel: Dm("creatorMonetise:iconKindLabel")
        }), 0 === km && (0, tm.jsx)("div", {
          className: "CreatorProductIconNote",
          children: Dm("creatorMonetise:iconNone")
        }), (0, tm.jsx)(Cm, {
          names: am,
          assets: Um,
          picked: Hm,
          onPick: Am
        }, bm ? `search:${hm}` : Bm), am.length < km && (0, tm.jsx)("div", {
          className: "CreatorProductIconNote",
          children: Dm(bm ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: am.length,
            total: km.toLocaleString()
          })
        })]
      })
    }
    var om = Um(10436),
      zm = Um(8706),
      Jm = Um(799),
      um = Um(4875),
      Tm = Um(6100),
      em = Um(6127);

    function Sm(mm) {
      let {
        code: Hm
      } = mm;
      const {
        t: Um
      } = (0, xm.I)(), [Am, Bm] = (0, em.k)(), Pm = (0, dm.useRef)(null), Lm = Um(Am ? "general:copied" : "general:copy");
      return (0, tm.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, tm.jsx)("pre", {
          ref: Pm,
          className: "CodeSnippetText",
          children: Hm
        }), (0, tm.jsx)("button", {
          type: "button",
          className: pm()("CodeSnippetCopy", {
            CodeSnippetCopied: Am
          }),
          title: Lm,
          "aria-label": Lm,
          onClick: () => {
            (0, Tm.g)(Hm).then(Bm, (mm => {
              console.error("Failed to copy a code snippet", mm), document.getSelection().selectAllChildren(Pm.current)
            }))
          },
          children: (0, tm.jsx)(Dm.d, {
            name: Am ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var rm = Um(10369);
    const gm = {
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

    function ym(mm, Hm, Um) {
      const dm = JSON.stringify(Hm),
        {
          promptMethod: xm,
          callback: Am,
          idParam: Dm
        } = gm[mm];
      return [`// ${Um.prompt}`, `// ${xm}(playerId, ${dm})`, "", Am, `\tif (${Dm} === ${dm}) {`, `\t\t// ${Um.grant}`, "\t}", "}"].join("\n")
    }

    function Em(mm) {
      let {
        kind: Hm,
        sku: Um
      } = mm;
      const {
        t: dm
      } = (0, xm.I)();
      return (0, tm.jsxs)(tm.Fragment, {
        children: [(0, tm.jsx)(Sm, {
          code: ym(Hm, Um, {
            prompt: dm(`creatorMonetise:codePrompt_${Hm}`),
            grant: dm(`creatorMonetise:codeGrant_${Hm}`)
          })
        }), (0, tm.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: rm.j,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: mm => {
            (0, um.f)(mm, `${Jm.b}${rm.j}`)
          },
          children: [dm("creatorMonetise:codeExample"), (0, tm.jsx)(Dm.d, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var Vm = Um(10682),
      Wm = Um(10639);

    function Om(mm) {
      let {
        kind: Hm,
        product: Um,
        statusAction: Am,
        form: Bm,
        assets: Pm,
        skuFollowsName: Fm,
        iconFollowsName: hm,
        showCode: bm,
        problemOf: am,
        update: Rm,
        showProblem: lm,
        onSkuTyped: Im,
        onPickIcon: Nm
      } = mm;
      const {
        t: sm
      } = (0, xm.I)(), pm = (0, dm.useRef)(null), Mm = null === Um, Km = "membership" === Hm && null != (null === Um || void 0 === Um ? void 0 : Um.live), qm = am("icon");
      return (0, tm.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== Um && (0, tm.jsx)(Vm.h, {
          product: Um,
          action: Am
        }), (0, tm.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, tm.jsxs)(Lm.X, {
            className: "CreatorProductEditorIcon",
            ariaLabel: sm("creatorMonetise:iconChange"),
            onClick: Nm,
            children: [(0, tm.jsx)(cm.e, {
              name: Bm.icon,
              assets: Pm
            }), (0, tm.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, tm.jsx)(Dm.d, {
                name: "pen"
              })
            })]
          }), (0, tm.jsx)(zm.c, {
            label: sm("creatorMonetise:nameLabel"),
            problem: am("name"),
            children: (0, tm.jsx)(Qm.b, {
              className: "CreatorProductEditorInput",
              defaultValue: Bm.name,
              maxLength: km.t,
              placeholderText: sm(`creatorMonetise:namePlaceholder_${Hm}`),
              onValueChange: mm => {
                const Um = hm ? {
                  icon: (0, om.n)(Hm, mm)
                } : {};
                if (!Fm) return void Rm({
                  name: mm,
                  ...Um
                });
                const dm = (0, om.r)(mm);
                pm.current && (pm.current.value = dm), Rm({
                  name: mm,
                  ...Um,
                  sku: dm
                })
              },
              onBlur: () => {
                lm("name")
              }
            })
          })]
        }), null !== qm && (0, tm.jsx)(zm.c, {
          problem: qm
        }), (0, tm.jsx)(zm.c, {
          label: sm(`creatorMonetise:descriptionLabel_${Hm}`),
          caption: Bm.description.length >= .75 * km.h ? `${Bm.description.length} / ${km.h}` : void 0,
          problem: am("description"),
          children: (0, tm.jsx)(Qm.b, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: Bm.description,
            maxLength: km.h,
            placeholderText: sm(`creatorMonetise:descriptionPlaceholder_${Hm}`),
            onValueChange: mm => {
              Rm({
                description: mm
              })
            },
            onBlur: () => {
              lm("description")
            }
          })
        }), (0, tm.jsx)(fm, {
          kind: Hm,
          price: Bm.price,
          locked: Km,
          problem: am("price"),
          onChange: mm => {
            Rm({
              price: mm
            })
          },
          onBlur: () => {
            lm("price")
          }
        }), (0, tm.jsxs)(zm.c, {
          label: sm("creatorMonetise:skuLabel"),
          caption: Mm ? sm("creatorMonetise:skuHint") : void 0,
          problem: am("sku"),
          children: [Mm && (0, tm.jsx)(Qm.b, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: pm,
            defaultValue: Bm.sku,
            maxLength: km.z,
            placeholderText: "membership" === Hm ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: mm => {
              Im(), Rm({
                sku: mm
              })
            },
            onBlur: () => {
              lm("sku")
            }
          }), !Mm && (0, tm.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: Bm.sku
          })]
        }), bm && (0, tm.jsx)(zm.c, {
          label: sm("creatorMonetise:codeLabel"),
          children: (0, tm.jsx)(Em, {
            kind: Hm,
            sku: Bm.sku
          })
        })]
      })
    }

    function fm(mm) {
      let {
        kind: Hm,
        price: Um,
        locked: dm,
        problem: Am,
        onChange: Dm,
        onBlur: Bm
      } = mm;
      const {
        t: Pm
      } = (0, xm.I)();
      return (0, tm.jsx)(zm.c, {
        label: Pm(`creatorMonetise:priceLabel_${Hm}`),
        caption: Pm(dm ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${Hm}`, om.h),
        problem: Am,
        children: (0, tm.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, tm.jsx)(Wm.b, {
            kind: Hm
          }), dm && (0, tm.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: Um
          }), !dm && (0, tm.jsx)(Qm.b, {
            className: "CreatorProductEditorInput",
            defaultValue: Um,
            inputMode: "numeric",
            maxLength: km.v[Hm].max.toLocaleString("en").length + 1,
            ariaLabel: Pm(`creatorMonetise:priceLabel_${Hm}`),
            onValueChange: Dm,
            onBlur: Bm
          })]
        })
      })
    }
    var Gm = Um(10654),
      wm = Um(10622),
      Ym = Um(10412);

    function im(mm) {
      let {
        kind: Hm,
        game: Um,
        product: Am,
        assets: Dm,
        onSaved: Bm,
        close: Pm
      } = mm;
      const {
        t: Fm
      } = (0, xm.I)(), {
        userContext: hm
      } = (0, Im.e)(), bm = null === Am, [am, km] = (0, dm.useState)((() => null === Am ? (0, om.x)(Hm) : (0, om.d)(Am))), [Rm, sm] = (0, dm.useState)(new Set), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(!1), [qm, cm] = (0, dm.useState)(!1), [jm, Zm] = (0, dm.useState)(!1), [Cm, zm] = (0, dm.useState)(!1), [Jm, um] = (0, dm.useState)(null);
      (0, dm.useEffect)((() => {
        if (bm) return (0, Nm.e)((() => {
          (0, Xm.h)()
        }))
      }), [bm]);
      const Tm = (0, om.i)(Hm, am, bm ? Um.products : null),
        em = Object.keys(Tm).length > 0,
        Sm = (0, om.u)(Am, am),
        rm = mm => {
          um(null), km((Hm => ({
            ...Hm,
            ...mm
          })))
        },
        gm = mm => {
          Bm(mm), Pm()
        },
        ym = mm => {
          zm(!0), um(null), (0, Ym.D)(hm, {
            schematicId: Um.schematicId,
            sku: am.sku,
            kind: Hm,
            listing: mm,
            ...null === Am ? {} : {
              expectedVersion: Am.version
            }
          }).then((Um => {
            if ("saved" !== Um.outcome) {
              if ("conflict" === Um.outcome && null !== Um.product) {
                if (Um.product.kind === Hm && (0, om.v)(Um.product, mm) && null === Um.product.rejectionReason) return void gm(Um.product);
                Bm(Um.product)
              }
              um((0, om.s)(Um, bm)), zm(!1)
            } else gm(Um.product)
          })).catch((mm => {
            console.error("Failed to save a creator product", mm), um({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), zm(!1)
          }))
        },
        Em = null === Am ? null : Am.live,
        Vm = null !== Am && null !== Em && (null !== Am.draft || (0, wm.n)(Am)) && (0, tm.jsx)(Lm.X, {
          className: "CreatorProductEditorBackToLive",
          disabled: Cm,
          onClick: () => {
            ym(Em)
          },
          children: Fm(null === Am.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        Wm = mm => {
          zm(!0), um(null), mm.then((mm => {
            const {
              product: Hm,
              problemKey: Um
            } = "deleted" in mm ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : mm;
            null !== Um || null === Hm ? (null !== Hm && Bm(Hm), Zm(!1), um({
              field: null,
              key: null !== Um && void 0 !== Um ? Um : "creatorMonetise:saveFailed"
            }), zm(!1)) : gm(Hm)
          }))
        },
        fm = null !== Jm && null === Jm.field && (0, tm.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: Fm(Jm.key, om.h)
        }),
        im = null !== Am && (0, tm.jsxs)(tm.Fragment, {
          children: [Vm, (0, tm.jsx)(Gm.b, {
            product: Am,
            disabled: Cm,
            asDeveloper: !1,
            askStop: () => {
              um(null), Zm(!0)
            },
            act: Wm
          })]
        }),
        mH = `creatorMonetise:${bm?"add":"edit"}Title_${Hm}`;
      return jm && null !== Am ? (0, tm.jsx)(Gm.e, {
        product: Am,
        saving: Cm,
        answer: fm,
        act: Wm,
        onKeep: () => {
          Zm(!1)
        }
      }) : (0, tm.jsxs)(lm.k, {
        close: Pm,
        className: "CreatorProductEditor",
        title: Km ? "creatorMonetise:iconTitle" : mH,
        padStartsOn: "content",
        confirm: Km ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: Sm || Cm,
          loading: Cm,
          onClick: () => {
            em ? sm(new Set(Object.keys(Tm))) : ym((0, om.m)(am))
          }
        },
        cancel: Km ? {
          text: "general:back",
          onClick: () => {
            Qm(!1)
          }
        } : {
          text: "general:cancel",
          onClick: Pm
        },
        footer: fm,
        children: [Km && (0, tm.jsx)(nm, {
          picked: am.icon,
          assets: Dm,
          onPick: mm => {
            rm({
              icon: mm
            }), cm(!0), Qm(!1)
          }
        }), !Km && (0, tm.jsx)(Om, {
          kind: Hm,
          product: Am,
          statusAction: im,
          form: am,
          assets: Dm,
          skuFollowsName: bm && !pm,
          iconFollowsName: bm && !qm,
          showCode: void 0 === Tm.sku,
          problemOf: mm => {
            if ((null === Jm || void 0 === Jm ? void 0 : Jm.field) === mm) return Fm(Jm.key, om.h);
            const Hm = Rm.has(mm) ? Tm[mm] : void 0;
            return void 0 === Hm ? null : Fm(Hm, om.h)
          },
          update: rm,
          showProblem: mm => {
            sm((Hm => new Set([...Hm, mm])))
          },
          onSkuTyped: () => {
            Mm(!0)
          },
          onPickIcon: () => {
            Qm(!0)
          }
        })]
      })
    }
    var mH = Um(10360),
      HH = Um(10630);
    const UH = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function dH(mm) {
      let {
        ZC: Hm
      } = mm;
      const {
        t: Um
      } = (0, xm.I)(), dm = (0, mH.k)();
      return (0, tm.jsxs)(Rm.d, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, tm.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: UH.map(((mm, Hm) => (0, tm.jsxs)("li", {
            children: [(0, tm.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: Hm + 1
            }), Um(`creatorMonetise:${mm}`)]
          }, mm)))
        }), (0, tm.jsxs)(Lm.h, {
          className: "CreatorProductEmptyAdd",
          disabled: dm,
          onClick: dm ? void 0 : Hm,
          children: [(0, tm.jsx)(Dm.d, {
            name: "plus"
          }), Um("creatorMonetise:add_product")]
        })]
      })
    }

    function xH(mm) {
      var Hm;
      let {
        kind: Um,
        game: Am,
        countBySku: Bm,
        assets: Pm,
        canEdit: Fm,
        isDeveloper: hm,
        onProduct: bm,
        onDeleted: am
      } = mm;
      const {
        t: Rm
      } = (0, xm.I)(), lm = (0, mH.k)(), [Im, Nm] = (0, dm.useState)(void 0), sm = (0, dm.useMemo)((() => (0, wm.y)(Am.products.filter((mm => mm.kind === Um)))), [Am.products, Um]), pm = sm.filter((mm => "approved" === mm.status || "pendingReview" === mm.status)).length >= km.l[Um], Mm = Fm && "product" === Um && 0 === sm.length, Km = (0, dm.useCallback)((mm => {
        Nm(mm)
      }), []), Qm = (0, dm.useCallback)((() => {
        Nm(null)
      }), []), qm = (0, dm.useCallback)((() => {
        Nm(void 0)
      }), []), cm = void 0 === Im || null === Im ? null : null !== (Hm = sm.find((mm => mm.sku === Im))) && void 0 !== Hm ? Hm : null;
      return (0, tm.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, tm.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, tm.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, tm.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, tm.jsx)(Wm.b, {
                kind: Um
              }), Rm(`creatorMonetise:${Um}sTitle`)]
            }), 0 === sm.length && (0, tm.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: Rm(`creatorMonetise:${Um}sBody`)
            })]
          }), Fm && !Mm && (0, tm.jsxs)(Lm.d, {
            className: "CreatorProductListAdd",
            disabled: pm || lm,
            onClick: lm ? void 0 : Qm,
            children: [(0, tm.jsx)(Dm.d, {
              name: "plus"
            }), Rm(`creatorMonetise:add_${Um}`)]
          })]
        }), Fm && pm && (0, tm.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Rm(`creatorMonetise:full_${Um}`, {
            count: km.l[Um]
          })
        }), 0 === sm.length && !Fm && (0, tm.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Rm(`creatorMonetise:none_${Um}`)
        }), Mm && (0, tm.jsx)(dH, {
          ZC: Qm
        }), sm.length > 0 && (0, tm.jsx)("ul", {
          className: "CreatorProductRows",
          children: sm.map((mm => {
            var Hm;
            return (0, tm.jsx)(HH.d, {
              product: mm,
              count: null === Bm ? null : null !== (Hm = Bm.get(mm.sku)) && void 0 !== Hm ? Hm : 0,
              assets: Pm,
              isDeveloper: hm,
              onEdit: Fm ? Km : void 0,
              onProduct: bm,
              onDeleted: am
            }, mm.sku)
          }))
        }), void 0 !== Im && (null === Im || null !== cm) && (0, tm.jsx)(im, {
          kind: Um,
          game: Am,
          product: cm,
          assets: Pm,
          onSaved: bm,
          close: qm
        })]
      })
    }
    var AH = Um(483),
      DH = Um(4911),
      BH = Um(10385);
    const PH = [{
        id: "superGems",
        icon: (0, tm.jsx)(DH.g, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, tm.jsx)(Dm.d, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, tm.jsx)(DH.c, {})
      }],
      LH = [{
        id: "total",
        icon: (0, tm.jsx)(Dm.d, {
          name: "coins"
        }),
        lead: !0
      }, ...BH.f];

    function FH(mm) {
      let {
        label: Hm,
        icon: Um,
        value: dm,
        lead: xm
      } = mm;
      return (0, tm.jsxs)(Rm.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: pm()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: xm
        }),
        children: [(0, tm.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [Um, Hm]
        }), (0, tm.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: dm
        })]
      })
    }

    function hH(mm) {
      let {
        state: Hm,
        hasApproved: Um,
        earnings: dm
      } = mm;
      const {
        t: Am
      } = (0, xm.I)(), Bm = "loaded" === Hm.status && (Hm.data.superGems > 0 || Hm.data.bySku.length > 0);
      return Um || Bm || "error" === Hm.status ? (0, tm.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, tm.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, tm.jsx)(Dm.d, {
            name: "coins"
          }), Am("creatorMonetise:salesTitle")]
        }), (0, tm.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: PH.map((mm => {
            let {
              id: Um,
              icon: dm,
              lead: xm
            } = mm;
            return (0, tm.jsx)(FH, {
              label: Am(`creatorMonetise:sales_${Um}`),
              icon: dm,
              value: "loaded" === Hm.status ? Hm.data[Um].toLocaleString() : "\u2026",
              lead: xm
            }, Um)
          }))
        }), "error" === Hm.status && (0, tm.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Am("creatorMonetise:salesFailed")
        }), null !== dm && (0, tm.jsxs)(tm.Fragment, {
          children: [(0, tm.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: LH.map((mm => {
              let {
                id: Hm,
                icon: Um,
                lead: xm
              } = mm;
              return (0, tm.jsx)(FH, {
                label: Am(`creatorMonetise:earningsPerPlayer_${Hm}`),
                icon: Um,
                value: (0, BH.h)(dm[Hm]),
                lead: xm
              }, Hm)
            }))
          }), (0, tm.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: Am("creatorMonetise:earningsPerPlayerNote", {
              days: AH.pb
            })
          })]
        }), null === dm && (0, tm.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Am("creatorMonetise:earningsPerPlayerNone", {
            days: AH.pb
          })
        })]
      }) : null
    }
    const bH = [];

    function aH(mm) {
      let {
        status: Hm
      } = mm;
      const {
        t: Um
      } = (0, xm.I)(), [Am, Bm] = (0, dm.useState)(!1), Pm = (0, mH.k)(), bm = (0, am.w)(Hm, !Pm).canAccept, km = (0, tm.jsxs)(tm.Fragment, {
        children: [(0, tm.jsx)(Dm.d, {
          name: am.t.icon
        }), Um(am.t.labelKey)]
      });
      return (0, tm.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, tm.jsx)("p", {
          children: Um(null !== Hm.agreement ? "creatorMonetise:reacceptLine" : am.t.lineKey)
        }), bm && (0, tm.jsx)(Lm.h, {
          onClick: () => {
            Bm(!0)
          },
          children: km
        }), !bm && !Pm && (0, tm.jsx)(Lm.h, {
          to: Fm.A.monetise,
          children: km
        }), Pm && (0, tm.jsx)(Lm.h, {
          disabled: !0,
          children: km
        }), Am && (0, tm.jsx)(hm.b, {
          close: () => {
            Bm(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function kH(mm) {
      let {
        schematicId: Hm,
        gameName: Um,
        published: Pm,
        earnings: Lm,
        isOwner: Fm,
        isDeveloper: hm,
        load: bm
      } = mm;
      const {
        t: am
      } = (0, xm.I)(), {
        state: km,
        onProduct: Rm,
        onDeleted: lm
      } = bm, Im = (0, Ym.N)(Hm), Nm = (0, dm.useMemo)((() => "loaded" === Im.status ? new Map(Im.data.bySku.map((mm => {
        let {
          sku: Hm,
          count: Um
        } = mm;
        return [Hm, Um]
      }))) : null), [Im]), sm = (0, Am.d)(), pm = "loaded" === km.status ? km.data.products : bH, Mm = (0, dm.useMemo)((() => ({
        schematicId: Hm,
        name: Um,
        published: Pm,
        products: pm
      })), [Hm, Um, Pm, pm]);
      if ("loading" === km.status) return (0, tm.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, tm.jsx)(Bm.e, {})
      });
      if ("error" === km.status) return (0, tm.jsx)("div", {
        className: "StudioPageMessage",
        children: am("creatorMonetise:productsFailed")
      });
      const Km = pm.some((mm => "approved" === mm.status)),
        Qm = hm && !Fm && pm.some((mm => (0, wm.j)(mm)));
      return (0, tm.jsxs)(tm.Fragment, {
        children: [Qm && (0, tm.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: am("creatorMonetise:devOnly")
        }), Km && !Pm && (0, tm.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, tm.jsx)(Dm.d, {
            name: "lock"
          }), am("creatorMonetise:gameUnpublished")]
        }), (0, tm.jsx)(hH, {
          state: Im,
          hasApproved: Km,
          earnings: Lm
        }), (0, tm.jsx)(xH, {
          kind: "product",
          game: Mm,
          countBySku: Nm,
          assets: sm,
          canEdit: Fm,
          isDeveloper: hm,
          onProduct: Rm,
          onDeleted: lm
        }), (0, tm.jsx)(xH, {
          kind: "membership",
          game: Mm,
          countBySku: Nm,
          assets: sm,
          canEdit: Fm,
          isDeveloper: hm,
          onProduct: Rm,
          onDeleted: lm
        }), hm && !Fm && (0, tm.jsxs)("div", {
          className: "StudioGameMonetiseCreatorLinks",
          children: [(0, tm.jsx)(RH, {
            ownerDbId: km.data.ownerDbId
          }), (0, tm.jsx)(mH.g, {
            to: (0, rm.g)(Hm, !0)
          })]
        })]
      })
    }

    function RH(mm) {
      let {
        ownerDbId: Hm
      } = mm;
      const {
        t: Um
      } = (0, xm.I)();
      return (0, tm.jsxs)(Pm.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, rm.e)(Hm),
        children: [Um("creatorMonetise:creatorDashboard"), (0, tm.jsx)(Dm.d, {
          name: "arrow-right"
        })]
      })
    }

    function lH(mm) {
      return (0, tm.jsx)(kH, {
        ...mm,
        load: (0, Ym.F)(mm.schematicId)
      })
    }

    function IH(mm) {
      let {
        isDeveloper: Hm,
        viewed: Um,
        ...dm
      } = mm;
      const {
        t: Am
      } = (0, xm.I)(), Dm = (0, am.y)(null === Um || void 0 === Um ? void 0 : Um.owner, {
        refresh: !0
      });
      if ("loading" === Dm.kind) return (0, tm.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, tm.jsx)(Bm.e, {})
      });
      if ("error" === Dm.kind) return (0, tm.jsx)("div", {
        className: "StudioPageMessage",
        children: Am("creatorMonetise:failedToLoad")
      });
      const {
        tab: Pm
      } = Dm.status;
      return (0, tm.jsxs)(tm.Fragment, {
        children: ["monetiseManage" === Pm && void 0 === Um && (0, tm.jsx)(lH, {
          ...dm,
          isOwner: !0,
          isDeveloper: Hm
        }), "monetiseManage" === Pm && void 0 !== Um && (0, tm.jsx)(kH, {
          ...dm,
          isOwner: !0,
          isDeveloper: Hm,
          load: Um.load
        }), "monetiseRevoked" === Pm && (0, tm.jsx)(bm.c, {
          status: Dm.status
        }), "monetiseOnboarding" === Pm && (0, tm.jsx)(aH, {
          status: Dm.status
        })]
      })
    }

    function NH(mm) {
      let {
        onOwnerKnown: Hm,
        ...Um
      } = mm;
      const {
        t: Am
      } = (0, xm.I)(), Dm = (0, Ym.F)(Um.schematicId), Pm = "loaded" === Dm.state.status ? Dm.state.data.ownerDbId : null;
      return (0, dm.useEffect)((() => {
        null !== Pm && (null === Hm || void 0 === Hm || Hm(Pm))
      }), [Pm, Hm]), "loading" === Dm.state.status ? (0, tm.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, tm.jsx)(Bm.e, {})
      }) : "error" === Dm.state.status ? (0, tm.jsx)("div", {
        className: "StudioPageMessage",
        children: Am("creatorMonetise:productsFailed")
      }) : (0, tm.jsx)(IH, {
        ...Um,
        isDeveloper: !1,
        viewed: {
          owner: Dm.state.data.ownerDbId,
          load: Dm
        }
      })
    }

    function sH(mm) {
      let {
        isOwner: Hm,
        isDeveloper: Um,
        onOwnerKnown: dm,
        ...xm
      } = mm;
      const Am = (0, mH.k)();
      return (0, tm.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [Am && (0, tm.jsx)(NH, {
          ...xm,
          onOwnerKnown: dm
        }), !Am && Hm && (0, tm.jsx)(IH, {
          ...xm,
          isDeveloper: Um
        }), !Am && !Hm && (0, tm.jsx)(lH, {
          ...xm,
          isOwner: !1,
          isDeveloper: Um
        })]
      })
    }
  },
  10385: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => hm,
      f: () => Fm,
      h: () => Lm
    });
    var dm = Um(10380),
      xm = Um(780),
      Am = Um(1471),
      Dm = Um(4911),
      Bm = Um(1822),
      Pm = Um(1361);

    function Lm(mm) {
      const Hm = (0, dm.d)(mm);
      return 0 === Hm ? (0, xm.K)(Math.round(mm)) : mm.toLocaleString(void 0, {
        minimumFractionDigits: Hm,
        maximumFractionDigits: Hm
      })
    }
    const Fm = [{
      id: "superGems",
      icon: (0, Pm.jsx)(Dm.g, {})
    }, {
      id: "memberCores",
      icon: (0, Pm.jsx)(Dm.c, {})
    }];

    function hm(mm) {
      let {
        earnings: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)();
      return null === Hm ? (0, Pm.jsx)("td", {
        children: "-"
      }) : (0, Pm.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Pm.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Lm(Hm.total)
        }), (0, Pm.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: Fm.map((mm => {
            let {
              id: dm,
              icon: xm
            } = mm;
            const Am = Um(`creatorMonetise:earningsPerPlayer_${dm}`),
              Dm = Lm(Hm[dm]);
            return (0, Pm.jsx)(Bm.d, {
              tooltipInner: Am,
              hoverOnly: !0,
              children: (0, Pm.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${Am}: ${Dm}`,
                children: [xm, Dm]
              })
            }, dm)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);