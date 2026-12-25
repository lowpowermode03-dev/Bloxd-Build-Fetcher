export const id = 175;
export const ids = [175];
export const modules = {
  43885: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Wr
    });
    Bt(8197), Bt(9944), Bt(9907);
    var kt = Bt(69),
      St = Bt(1452),
      Nt = Bt(8113),
      gt = Bt(1815),
      Lt = Bt(1912),
      Yt = Bt(1977),
      Dt = Bt(1902),
      dt = Bt(2002),
      xt = Bt(9931),
      nt = Bt(9938),
      Ut = Bt(8193),
      Mt = Bt(9968),
      it = Bt(1540),
      Wt = Bt(1784),
      ft = Bt(1366),
      Kt = Bt(956),
      Zt = Bt(1313),
      Xt = Bt.n(Zt),
      Qt = Bt(9982),
      wt = Bt(5200),
      ht = Bt(2241),
      Ot = Bt(7350),
      jt = Bt(10192),
      Pt = Bt(9979),
      ct = Bt(1338);
    const bt = 40,
      mt = (0, kt.memo)((function(tt) {
        let {
          name: rt,
          assets: Bt,
          picked: kt,
          onPick: St
        } = tt;
        const Nt = (0, Qt.i)(rt) ? (0, Pt.g)(rt) : rt;
        return (0, ct.jsx)("button", {
          type: "button",
          className: Xt()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: kt
          }),
          title: Nt,
          "aria-label": Nt,
          "aria-pressed": kt,
          onClick: () => {
            St(rt)
          },
          children: (0, ct.jsx)(jt.c, {
            name: rt,
            assets: Bt
          })
        })
      }));

    function yt(tt) {
      let {
        names: rt,
        assets: Bt,
        picked: kt,
        onPick: St
      } = tt;
      const Nt = (0, Ot.b)();
      return (0, ct.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (Nt ? rt : rt.slice(0, bt)).map((tt => (0, ct.jsx)(mt, {
          name: tt,
          assets: Bt,
          picked: tt === kt,
          onPick: St
        }, tt)))
      })
    }

    function Ft(tt) {
      let {
        picked: rt,
        assets: Bt,
        onPick: Nt
      } = tt;
      const {
        t: gt
      } = (0, St.B)(), [Lt, Yt] = (0, kt.useState)((() => (0, Qt.i)(rt) ? "symbols" : "items")), [Dt, dt] = (0, kt.useState)(""), xt = (0, Pt.i)(Dt), nt = "" !== xt, {
        shown: Ut,
        total: Mt
      } = (0, kt.useMemo)((() => (0, Pt.b)(Lt, xt)), [Lt, xt]), it = (0, kt.useMemo)((() => [{
        value: "items",
        label: gt("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: gt("creatorMonetise:iconKind_symbols")
      }]), [gt]);
      return (0, ct.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, ct.jsx)(ht.e, {
          className: "CreatorProductIconSearch",
          placeholderText: gt("creatorMonetise:iconSearch"),
          ariaLabel: gt("creatorMonetise:iconSearch"),
          onValueChange: dt,
          enterKeyHint: "search",
          passEscape: !0
        }), !nt && (0, ct.jsx)(wt.c, {
          className: "CreatorProductIconKind",
          options: it,
          value: Lt,
          onChange: Yt,
          ariaLabel: gt("creatorMonetise:iconKindLabel")
        }), 0 === Mt && (0, ct.jsx)("div", {
          className: "CreatorProductIconNote",
          children: gt("creatorMonetise:iconNone")
        }), (0, ct.jsx)(yt, {
          names: Ut,
          assets: Bt,
          picked: rt,
          onPick: Nt
        }, nt ? `search:${xt}` : Lt), Ut.length < Mt && (0, ct.jsx)("div", {
          className: "CreatorProductIconNote",
          children: gt(nt ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: Ut.length,
            total: Mt.toLocaleString()
          })
        })]
      })
    }
    var pt = Bt(9974),
      st = Bt(8223),
      Ct = Bt(808),
      Vt = Bt(4310),
      Tt = Bt(5585),
      ut = Bt(5620);

    function Jt(tt) {
      let {
        code: rt
      } = tt;
      const {
        t: Bt
      } = (0, St.B)(), [Nt, Lt] = (0, ut.l)(), Yt = (0, kt.useRef)(null), Dt = Bt(Nt ? "general:copied" : "general:copy");
      return (0, ct.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, ct.jsx)("pre", {
          ref: Yt,
          className: "CodeSnippetText",
          children: rt
        }), (0, ct.jsx)("button", {
          type: "button",
          className: Xt()("CodeSnippetCopy", {
            CodeSnippetCopied: Nt
          }),
          title: Dt,
          "aria-label": Dt,
          onClick: () => {
            (0, Tt.l)(rt).then(Lt, (tt => {
              console.error("Failed to copy a code snippet", tt), document.getSelection().selectAllChildren(Yt.current)
            }))
          },
          children: (0, ct.jsx)(gt.b, {
            name: Nt ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var At = Bt(10157);
    const qt = {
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

    function zt(tt, rt, Bt) {
      const kt = JSON.stringify(rt),
        {
          promptMethod: St,
          callback: Nt,
          idParam: gt
        } = qt[tt];
      return [`// ${Bt.prompt}`, `// ${St}(playerId, ${kt})`, "", Nt, `\tif (${gt} === ${kt}) {`, `\t\t// ${Bt.grant}`, "\t}", "}"].join("\n")
    }

    function lt(tt) {
      let {
        kind: rt,
        sku: Bt
      } = tt;
      const {
        t: kt
      } = (0, St.B)();
      return (0, ct.jsxs)(ct.Fragment, {
        children: [(0, ct.jsx)(Jt, {
          code: zt(rt, Bt, {
            prompt: kt(`creatorMonetise:codePrompt_${rt}`),
            grant: kt(`creatorMonetise:codeGrant_${rt}`)
          })
        }), (0, ct.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: At.h,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: tt => {
            (0, Vt.e)(tt, `${Ct.e}${At.h}`)
          },
          children: [kt("creatorMonetise:codeExample"), (0, ct.jsx)(gt.b, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var ot = Bt(10207),
      et = Bt(10174);

    function Ht(tt) {
      let {
        kind: rt,
        product: Bt,
        statusAction: Nt,
        form: Lt,
        assets: Yt,
        skuFollowsName: dt,
        iconFollowsName: xt,
        showCode: nt,
        problemOf: Ut,
        update: it,
        showProblem: Wt,
        onSkuTyped: ft,
        onPickIcon: Kt
      } = tt;
      const {
        t: Zt
      } = (0, St.B)(), Xt = (0, kt.useRef)(null), Qt = null === Bt, wt = "membership" === rt && null != (null === Bt || void 0 === Bt ? void 0 : Bt.live), Ot = Ut("icon");
      return (0, ct.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== Bt && (0, ct.jsx)(ot.i, {
          product: Bt,
          action: Nt
        }), (0, ct.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, ct.jsxs)(Dt.X, {
            className: "CreatorProductEditorIcon",
            ariaLabel: Zt("creatorMonetise:iconChange"),
            onClick: Kt,
            children: [(0, ct.jsx)(jt.c, {
              name: Lt.icon,
              assets: Yt
            }), (0, ct.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, ct.jsx)(gt.b, {
                name: "pen"
              })
            })]
          }), (0, ct.jsx)(st.g, {
            label: Zt("creatorMonetise:nameLabel"),
            problem: Ut("name"),
            children: (0, ct.jsx)(ht.e, {
              className: "CreatorProductEditorInput",
              defaultValue: Lt.name,
              maxLength: Mt.q,
              placeholderText: Zt(`creatorMonetise:namePlaceholder_${rt}`),
              onValueChange: tt => {
                const Bt = xt ? {
                  icon: (0, pt.n)(rt, tt)
                } : {};
                if (!dt) return void it({
                  name: tt,
                  ...Bt
                });
                const kt = (0, pt.p)(tt);
                Xt.current && (Xt.current.value = kt), it({
                  name: tt,
                  ...Bt,
                  sku: kt
                })
              },
              onBlur: () => {
                Wt("name")
              }
            })
          })]
        }), null !== Ot && (0, ct.jsx)(st.g, {
          problem: Ot
        }), (0, ct.jsx)(st.g, {
          label: Zt(`creatorMonetise:descriptionLabel_${rt}`),
          caption: Lt.description.length >= .75 * Mt.g ? `${Lt.description.length} / ${Mt.g}` : void 0,
          problem: Ut("description"),
          children: (0, ct.jsx)(ht.e, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: Lt.description,
            maxLength: Mt.g,
            placeholderText: Zt(`creatorMonetise:descriptionPlaceholder_${rt}`),
            onValueChange: tt => {
              it({
                description: tt
              })
            },
            onBlur: () => {
              Wt("description")
            }
          })
        }), (0, ct.jsx)(vt, {
          kind: rt,
          price: Lt.price,
          locked: wt,
          problem: Ut("price"),
          onChange: tt => {
            it({
              price: tt
            })
          },
          onBlur: () => {
            Wt("price")
          }
        }), (0, ct.jsxs)(st.g, {
          label: Zt("creatorMonetise:skuLabel"),
          caption: Qt ? Zt("creatorMonetise:skuHint") : void 0,
          problem: Ut("sku"),
          children: [Qt && (0, ct.jsx)(ht.e, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: Xt,
            defaultValue: Lt.sku,
            maxLength: Mt.u,
            placeholderText: "membership" === rt ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: tt => {
              ft(), it({
                sku: tt
              })
            },
            onBlur: () => {
              Wt("sku")
            }
          }), !Qt && (0, ct.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: Lt.sku
          })]
        }), nt && (0, ct.jsx)(st.g, {
          label: Zt("creatorMonetise:codeLabel"),
          children: (0, ct.jsx)(lt, {
            kind: rt,
            sku: Lt.sku
          })
        })]
      })
    }

    function vt(tt) {
      let {
        kind: rt,
        price: Bt,
        locked: kt,
        problem: Nt,
        onChange: gt,
        onBlur: Lt
      } = tt;
      const {
        t: Yt
      } = (0, St.B)();
      return (0, ct.jsx)(st.g, {
        label: Yt(`creatorMonetise:priceLabel_${rt}`),
        caption: Yt(kt ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${rt}`, pt.h),
        problem: Nt,
        children: (0, ct.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, ct.jsx)(et.e, {
            kind: rt
          }), kt && (0, ct.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: Bt
          }), !kt && (0, ct.jsx)(ht.e, {
            className: "CreatorProductEditorInput",
            defaultValue: Bt,
            inputMode: "numeric",
            maxLength: Mt.t[rt].max.toLocaleString("en").length + 1,
            ariaLabel: Yt(`creatorMonetise:priceLabel_${rt}`),
            onValueChange: gt,
            onBlur: Lt
          })]
        })
      })
    }
    var It = Bt(10187),
      Gt = Bt(10148),
      Rt = Bt(9957);

    function Et(tt) {
      let {
        kind: rt,
        game: Bt,
        product: Nt,
        assets: gt,
        onSaved: Lt,
        close: Yt
      } = tt;
      const {
        t: dt
      } = (0, St.B)(), {
        userContext: xt
      } = (0, ft.e)(), nt = null === Nt, [Ut, Mt] = (0, kt.useState)((() => null === Nt ? (0, pt.x)(rt) : (0, pt.d)(Nt))), [it, Zt] = (0, kt.useState)(new Set), [Xt, Qt] = (0, kt.useState)(!1), [wt, ht] = (0, kt.useState)(!1), [Ot, jt] = (0, kt.useState)(!1), [bt, mt] = (0, kt.useState)(!1), [yt, st] = (0, kt.useState)(!1), [Ct, Vt] = (0, kt.useState)(null);
      (0, kt.useEffect)((() => {
        if (nt) return (0, Kt.c)((() => {
          (0, Pt.e)()
        }))
      }), [nt]);
      const Tt = (0, pt.l)(rt, Ut, nt ? Bt.products : null),
        ut = Object.keys(Tt).length > 0,
        Jt = (0, pt.r)(Nt, Ut),
        At = tt => {
          Vt(null), Mt((rt => ({
            ...rt,
            ...tt
          })))
        },
        qt = tt => {
          Lt(tt), Yt()
        },
        zt = tt => {
          st(!0), Vt(null), (0, Rt.x)(xt, {
            schematicId: Bt.schematicId,
            sku: Ut.sku,
            kind: rt,
            listing: tt,
            ...null === Nt ? {} : {
              expectedVersion: Nt.version
            }
          }).then((Bt => {
            if ("saved" !== Bt.outcome) {
              if ("conflict" === Bt.outcome && null !== Bt.product) {
                if (Bt.product.kind === rt && (0, pt.v)(Bt.product, tt) && null === Bt.product.rejectionReason) return void qt(Bt.product);
                Lt(Bt.product)
              }
              Vt((0, pt.q)(Bt, nt)), st(!1)
            } else qt(Bt.product)
          })).catch((tt => {
            console.error("Failed to save a creator product", tt), Vt({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), st(!1)
          }))
        },
        lt = null === Nt ? null : Nt.live,
        ot = null !== Nt && null !== lt && (null !== Nt.draft || (0, Gt.m)(Nt)) && (0, ct.jsx)(Dt.X, {
          className: "CreatorProductEditorBackToLive",
          disabled: yt,
          onClick: () => {
            zt(lt)
          },
          children: dt(null === Nt.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        et = tt => {
          st(!0), Vt(null), tt.then((tt => {
            const {
              product: rt,
              problemKey: Bt
            } = "deleted" in tt ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : tt;
            null !== Bt || null === rt ? (null !== rt && Lt(rt), mt(!1), Vt({
              field: null,
              key: null !== Bt && void 0 !== Bt ? Bt : "creatorMonetise:saveFailed"
            }), st(!1)) : qt(rt)
          }))
        },
        vt = null !== Ct && null === Ct.field && (0, ct.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: dt(Ct.key, pt.h)
        }),
        Et = null !== Nt && (0, ct.jsxs)(ct.Fragment, {
          children: [ot, (0, ct.jsx)(It.b, {
            product: Nt,
            disabled: yt,
            asDeveloper: !1,
            askStop: () => {
              Vt(null), mt(!0)
            },
            act: et
          })]
        }),
        tr = `creatorMonetise:${nt?"add":"edit"}Title_${rt}`;
      return bt && null !== Nt ? (0, ct.jsx)(It.e, {
        product: Nt,
        saving: yt,
        answer: vt,
        act: et,
        onKeep: () => {
          mt(!1)
        }
      }) : (0, ct.jsxs)(Wt.g, {
        close: Yt,
        className: "CreatorProductEditor",
        title: wt ? "creatorMonetise:iconTitle" : tr,
        padStartsOn: "content",
        confirm: wt ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: Jt || yt,
          loading: yt,
          onClick: () => {
            ut ? Zt(new Set(Object.keys(Tt))) : zt((0, pt.m)(Ut))
          }
        },
        cancel: wt ? {
          text: "general:back",
          onClick: () => {
            ht(!1)
          }
        } : {
          text: "general:cancel",
          onClick: Yt
        },
        footer: vt,
        children: [wt && (0, ct.jsx)(Ft, {
          picked: Ut.icon,
          assets: gt,
          onPick: tt => {
            At({
              icon: tt
            }), jt(!0), ht(!1)
          }
        }), !wt && (0, ct.jsx)(Ht, {
          kind: rt,
          product: Nt,
          statusAction: Et,
          form: Ut,
          assets: gt,
          skuFollowsName: nt && !Xt,
          iconFollowsName: nt && !Ot,
          showCode: void 0 === Tt.sku,
          problemOf: tt => {
            if ((null === Ct || void 0 === Ct ? void 0 : Ct.field) === tt) return dt(Ct.key, pt.h);
            const rt = it.has(tt) ? Tt[tt] : void 0;
            return void 0 === rt ? null : dt(rt, pt.h)
          },
          update: At,
          showProblem: tt => {
            Zt((rt => new Set([...rt, tt])))
          },
          onSkuTyped: () => {
            Qt(!0)
          },
          onPickIcon: () => {
            ht(!0)
          }
        })]
      })
    }
    var tr = Bt(10166);
    const rr = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function Br(tt) {
      let {
        Xp: rt
      } = tt;
      const {
        t: Bt
      } = (0, St.B)();
      return (0, ct.jsxs)(it.d, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, ct.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: rr.map(((tt, rt) => (0, ct.jsxs)("li", {
            children: [(0, ct.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: rt + 1
            }), Bt(`creatorMonetise:${tt}`)]
          }, tt)))
        }), (0, ct.jsxs)(Dt.l, {
          className: "CreatorProductEmptyAdd",
          onClick: rt,
          children: [(0, ct.jsx)(gt.b, {
            name: "plus"
          }), Bt("creatorMonetise:add_product")]
        })]
      })
    }

    function kr(tt) {
      var rt;
      let {
        kind: Bt,
        game: Nt,
        countBySku: Lt,
        assets: Yt,
        canEdit: dt,
        isDeveloper: xt,
        onProduct: nt,
        onDeleted: Ut
      } = tt;
      const {
        t: it
      } = (0, St.B)(), [Wt, ft] = (0, kt.useState)(void 0), Kt = (0, kt.useMemo)((() => (0, Gt.z)(Nt.products.filter((tt => tt.kind === Bt)))), [Nt.products, Bt]), Zt = Kt.filter((tt => "approved" === tt.status || "pendingReview" === tt.status)).length >= Mt.k[Bt], Xt = dt && "product" === Bt && 0 === Kt.length, Qt = (0, kt.useCallback)((tt => {
        ft(tt)
      }), []), wt = (0, kt.useCallback)((() => {
        ft(null)
      }), []), ht = (0, kt.useCallback)((() => {
        ft(void 0)
      }), []), Ot = void 0 === Wt || null === Wt ? null : null !== (rt = Kt.find((tt => tt.sku === Wt))) && void 0 !== rt ? rt : null;
      return (0, ct.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, ct.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, ct.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, ct.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, ct.jsx)(et.e, {
                kind: Bt
              }), it(`creatorMonetise:${Bt}sTitle`)]
            }), 0 === Kt.length && (0, ct.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: it(`creatorMonetise:${Bt}sBody`)
            })]
          }), dt && !Xt && (0, ct.jsxs)(Dt.g, {
            className: "CreatorProductListAdd",
            disabled: Zt,
            onClick: wt,
            children: [(0, ct.jsx)(gt.b, {
              name: "plus"
            }), it(`creatorMonetise:add_${Bt}`)]
          })]
        }), dt && Zt && (0, ct.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: it(`creatorMonetise:full_${Bt}`, {
            count: Mt.k[Bt]
          })
        }), 0 === Kt.length && !dt && (0, ct.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: it(`creatorMonetise:none_${Bt}`)
        }), Xt && (0, ct.jsx)(Br, {
          Xp: wt
        }), Kt.length > 0 && (0, ct.jsx)("ul", {
          className: "CreatorProductRows",
          children: Kt.map((tt => {
            var rt;
            return (0, ct.jsx)(tr.e, {
              product: tt,
              count: null === Lt ? null : null !== (rt = Lt.get(tt.sku)) && void 0 !== rt ? rt : 0,
              assets: Yt,
              isDeveloper: xt,
              onEdit: dt ? Qt : void 0,
              onProduct: nt,
              onDeleted: Ut
            }, tt.sku)
          }))
        }), void 0 !== Wt && (null === Wt || null !== Ot) && (0, ct.jsx)(Et, {
          kind: Bt,
          game: Nt,
          product: Ot,
          assets: Yt,
          onSaved: nt,
          close: ht
        })]
      })
    }
    var Sr = Bt(471),
      Nr = Bt(4354),
      gr = Bt(9921);
    const Lr = [{
        id: "superGems",
        icon: (0, ct.jsx)(Nr.i, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, ct.jsx)(gt.b, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, ct.jsx)(Nr.f, {})
      }],
      Yr = [{
        id: "total",
        icon: (0, ct.jsx)(gt.b, {
          name: "coins"
        }),
        lead: !0
      }, ...gr.i];

    function Dr(tt) {
      let {
        label: rt,
        icon: Bt,
        value: kt,
        lead: St
      } = tt;
      return (0, ct.jsxs)(it.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: Xt()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: St
        }),
        children: [(0, ct.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [Bt, rt]
        }), (0, ct.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: kt
        })]
      })
    }

    function dr(tt) {
      let {
        state: rt,
        hasApproved: Bt,
        earnings: kt
      } = tt;
      const {
        t: Nt
      } = (0, St.B)(), Lt = "loaded" === rt.status && (rt.data.superGems > 0 || rt.data.bySku.length > 0);
      return Bt || Lt || "error" === rt.status ? (0, ct.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, ct.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, ct.jsx)(gt.b, {
            name: "coins"
          }), Nt("creatorMonetise:salesTitle")]
        }), (0, ct.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: Lr.map((tt => {
            let {
              id: Bt,
              icon: kt,
              lead: St
            } = tt;
            return (0, ct.jsx)(Dr, {
              label: Nt(`creatorMonetise:sales_${Bt}`),
              icon: kt,
              value: "loaded" === rt.status ? rt.data[Bt].toLocaleString() : "\u2026",
              lead: St
            }, Bt)
          }))
        }), "error" === rt.status && (0, ct.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Nt("creatorMonetise:salesFailed")
        }), null !== kt && (0, ct.jsxs)(ct.Fragment, {
          children: [(0, ct.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: Yr.map((tt => {
              let {
                id: rt,
                icon: Bt,
                lead: St
              } = tt;
              return (0, ct.jsx)(Dr, {
                label: Nt(`creatorMonetise:earningsPerPlayer_${rt}`),
                icon: Bt,
                value: (0, gr.l)(kt[rt]),
                lead: St
              }, rt)
            }))
          }), (0, ct.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: Nt("creatorMonetise:earningsPerPlayerNote", {
              days: Sr.mb
            })
          })]
        }), null === kt && (0, ct.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Nt("creatorMonetise:earningsPerPlayerNone", {
            days: Sr.mb
          })
        })]
      }) : null
    }
    const xr = [];

    function nr(tt) {
      let {
        status: rt
      } = tt;
      const {
        t: Bt
      } = (0, St.B)(), [Nt, Lt] = (0, kt.useState)(!1), Yt = (0, Ut.r)(rt, !0).canAccept, nt = (0, ct.jsxs)(ct.Fragment, {
        children: [(0, ct.jsx)(gt.b, {
          name: Ut.o.icon
        }), Bt(Ut.o.labelKey)]
      });
      return (0, ct.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, ct.jsx)("p", {
          children: Bt(null !== rt.agreement ? "creatorMonetise:reacceptLine" : Ut.o.lineKey)
        }), Yt && (0, ct.jsx)(Dt.l, {
          onClick: () => {
            Lt(!0)
          },
          children: nt
        }), !Yt && (0, ct.jsx)(Dt.l, {
          to: dt.s.monetise,
          children: nt
        }), Nt && (0, ct.jsx)(xt.d, {
          close: () => {
            Lt(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function Ur(tt) {
      let {
        schematicId: rt,
        gameName: Bt,
        published: Yt,
        earnings: Dt,
        isOwner: dt,
        isDeveloper: xt
      } = tt;
      const {
        t: nt
      } = (0, St.B)(), {
        state: Ut,
        onProduct: Mt,
        onDeleted: it
      } = (0, Rt.A)(rt), Wt = (0, Rt.H)(rt), ft = (0, kt.useMemo)((() => "loaded" === Wt.status ? new Map(Wt.data.bySku.map((tt => {
        let {
          sku: rt,
          count: Bt
        } = tt;
        return [rt, Bt]
      }))) : null), [Wt]), Kt = (0, Nt.d)(), Zt = "loaded" === Ut.status ? Ut.data.products : xr, Xt = (0, kt.useMemo)((() => ({
        schematicId: rt,
        name: Bt,
        published: Yt,
        products: Zt
      })), [rt, Bt, Yt, Zt]);
      if ("loading" === Ut.status) return (0, ct.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, ct.jsx)(Lt.c, {})
      });
      if ("error" === Ut.status) return (0, ct.jsx)("div", {
        className: "StudioPageMessage",
        children: nt("creatorMonetise:productsFailed")
      });
      const Qt = Zt.some((tt => "approved" === tt.status)),
        wt = xt && !dt && Zt.some((tt => (0, Gt.k)(tt)));
      return (0, ct.jsxs)(ct.Fragment, {
        children: [wt && (0, ct.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: nt("creatorMonetise:devOnly")
        }), Qt && !Yt && (0, ct.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, ct.jsx)(gt.b, {
            name: "lock"
          }), nt("creatorMonetise:gameUnpublished")]
        }), (0, ct.jsx)(dr, {
          state: Wt,
          hasApproved: Qt,
          earnings: Dt
        }), (0, ct.jsx)(kr, {
          kind: "product",
          game: Xt,
          countBySku: ft,
          assets: Kt,
          canEdit: dt,
          isDeveloper: xt,
          onProduct: Mt,
          onDeleted: it
        }), (0, ct.jsx)(kr, {
          kind: "membership",
          game: Xt,
          countBySku: ft,
          assets: Kt,
          canEdit: dt,
          isDeveloper: xt,
          onProduct: Mt,
          onDeleted: it
        }), xt && !dt && (0, ct.jsx)(Mr, {
          ownerDbId: Ut.data.ownerDbId
        })]
      })
    }

    function Mr(tt) {
      let {
        ownerDbId: rt
      } = tt;
      const {
        t: Bt
      } = (0, St.B)();
      return (0, ct.jsxs)(Yt.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, At.d)(rt),
        children: [Bt("creatorMonetise:creatorDashboard"), (0, ct.jsx)(gt.b, {
          name: "arrow-right"
        })]
      })
    }

    function ir(tt) {
      let {
        isDeveloper: rt,
        ...Bt
      } = tt;
      const {
        t: kt
      } = (0, St.B)(), Nt = (0, Ut.u)(void 0, {
        refresh: !0
      });
      if ("loading" === Nt.kind) return (0, ct.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, ct.jsx)(Lt.c, {})
      });
      if ("error" === Nt.kind) return (0, ct.jsx)("div", {
        className: "StudioPageMessage",
        children: kt("creatorMonetise:failedToLoad")
      });
      const {
        tab: gt
      } = Nt.status;
      return (0, ct.jsxs)(ct.Fragment, {
        children: ["monetiseManage" === gt && (0, ct.jsx)(Ur, {
          ...Bt,
          isOwner: !0,
          isDeveloper: rt
        }), "monetiseRevoked" === gt && (0, ct.jsx)(nt.d, {
          status: Nt.status
        }), "monetiseOnboarding" === gt && (0, ct.jsx)(nr, {
          status: Nt.status
        })]
      })
    }

    function Wr(tt) {
      let {
        isOwner: rt,
        isDeveloper: Bt,
        ...kt
      } = tt;
      return (0, ct.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [rt && (0, ct.jsx)(ir, {
          ...kt,
          isDeveloper: Bt
        }), !rt && (0, ct.jsx)(Ur, {
          ...kt,
          isOwner: !1,
          isDeveloper: Bt
        })]
      })
    }
  },
  9921: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      i: () => dt,
      l: () => Dt
    });
    var kt = Bt(9915),
      St = Bt(778),
      Nt = Bt(1452),
      gt = Bt(4354),
      Lt = Bt(1787),
      Yt = Bt(1338);

    function Dt(tt) {
      const rt = (0, kt.b)(tt);
      return 0 === rt ? (0, St.J)(Math.round(tt)) : tt.toLocaleString(void 0, {
        minimumFractionDigits: rt,
        maximumFractionDigits: rt
      })
    }
    const dt = [{
      id: "superGems",
      icon: (0, Yt.jsx)(gt.i, {})
    }, {
      id: "memberCores",
      icon: (0, Yt.jsx)(gt.f, {})
    }];

    function xt(tt) {
      let {
        earnings: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)();
      return null === rt ? (0, Yt.jsx)("td", {
        children: "-"
      }) : (0, Yt.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Yt.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Dt(rt.total)
        }), (0, Yt.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: dt.map((tt => {
            let {
              id: kt,
              icon: St
            } = tt;
            const Nt = Bt(`creatorMonetise:earningsPerPlayer_${kt}`),
              gt = Dt(rt[kt]);
            return (0, Yt.jsx)(Lt.h, {
              tooltipInner: Nt,
              hoverOnly: !0,
              children: (0, Yt.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${Nt}: ${gt}`,
                children: [St, gt]
              })
            }, kt)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);