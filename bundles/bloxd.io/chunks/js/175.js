export const id = 175;
export const ids = [175];
export const modules = {
  44355: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => nd
    });
    xw(8617), xw(10286), xw(10294);
    var sw = xw(66),
      Kw = xw(1567),
      ow = xw(8539),
      vw = xw(1943),
      Ow = xw(2059),
      Ww = xw(2125),
      Sw = xw(2053),
      Cw = xw(2164),
      Hw = xw(10321),
      bw = xw(10324),
      mw = xw(7955),
      Dw = xw(10352),
      Yw = xw(1649),
      tw = xw(1904),
      Mw = xw(1473),
      nw = xw(986),
      Vw = xw(1412),
      Iw = xw.n(Vw),
      Nw = xw(10369),
      Pw = xw(5756),
      yw = xw(2456),
      Ew = xw(7812),
      fw = xw(10580),
      Jw = xw(10367),
      pw = xw(1446);
    const Tw = 40,
      Uw = (0, sw.memo)((function(ww) {
        let {
          name: dw,
          assets: xw,
          picked: sw,
          onPick: Kw
        } = ww;
        const ow = (0, Nw.o)(dw) ? (0, Jw.h)(dw) : dw;
        return (0, pw.jsx)("button", {
          type: "button",
          className: Iw()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: sw
          }),
          title: ow,
          "aria-label": ow,
          "aria-pressed": sw,
          onClick: () => {
            Kw(dw)
          },
          children: (0, pw.jsx)(fw.e, {
            name: dw,
            assets: xw
          })
        })
      }));

    function iw(ww) {
      let {
        names: dw,
        assets: xw,
        picked: sw,
        onPick: Kw
      } = ww;
      const ow = (0, Ew.b)();
      return (0, pw.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (ow ? dw : dw.slice(0, Tw)).map((ww => (0, pw.jsx)(Uw, {
          name: ww,
          assets: xw,
          picked: ww === sw,
          onPick: Kw
        }, ww)))
      })
    }

    function aw(ww) {
      let {
        picked: dw,
        assets: xw,
        onPick: ow
      } = ww;
      const {
        t: vw
      } = (0, Kw.I)(), [Ow, Ww] = (0, sw.useState)((() => (0, Nw.o)(dw) ? "symbols" : "items")), [Sw, Cw] = (0, sw.useState)(""), Hw = (0, Jw.k)(Sw), bw = "" !== Hw, {
        shown: mw,
        total: Dw
      } = (0, sw.useMemo)((() => (0, Jw.e)(Ow, Hw)), [Ow, Hw]), Yw = (0, sw.useMemo)((() => [{
        value: "items",
        label: vw("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: vw("creatorMonetise:iconKind_symbols")
      }]), [vw]);
      return (0, pw.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, pw.jsx)(yw.b, {
          className: "CreatorProductIconSearch",
          placeholderText: vw("creatorMonetise:iconSearch"),
          ariaLabel: vw("creatorMonetise:iconSearch"),
          onValueChange: Cw,
          enterKeyHint: "search",
          passEscape: !0
        }), !bw && (0, pw.jsx)(Pw.b, {
          className: "CreatorProductIconKind",
          options: Yw,
          value: Ow,
          onChange: Ww,
          ariaLabel: vw("creatorMonetise:iconKindLabel")
        }), 0 === Dw && (0, pw.jsx)("div", {
          className: "CreatorProductIconNote",
          children: vw("creatorMonetise:iconNone")
        }), (0, pw.jsx)(iw, {
          names: mw,
          assets: xw,
          picked: dw,
          onPick: ow
        }, bw ? `search:${Hw}` : Ow), mw.length < Dw && (0, pw.jsx)("div", {
          className: "CreatorProductIconNote",
          children: vw(bw ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: mw.length,
            total: Dw.toLocaleString()
          })
        })]
      })
    }
    var Aw = xw(10361),
      jw = xw(8645),
      hw = xw(827),
      qw = xw(4916),
      uw = xw(6096),
      rw = xw(6129);

    function lw(ww) {
      let {
        code: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)(), [ow, Ow] = (0, rw.k)(), Ww = (0, sw.useRef)(null), Sw = xw(ow ? "general:copied" : "general:copy");
      return (0, pw.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, pw.jsx)("pre", {
          ref: Ww,
          className: "CodeSnippetText",
          children: dw
        }), (0, pw.jsx)("button", {
          type: "button",
          className: Iw()("CodeSnippetCopy", {
            CodeSnippetCopied: ow
          }),
          title: Sw,
          "aria-label": Sw,
          onClick: () => {
            (0, uw.g)(dw).then(Ow, (ww => {
              console.error("Failed to copy a code snippet", ww), document.getSelection().selectAllChildren(Ww.current)
            }))
          },
          children: (0, pw.jsx)(vw.b, {
            name: ow ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var kw = xw(10288);
    const Qw = {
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

    function Rw(ww, dw, xw) {
      const sw = JSON.stringify(dw),
        {
          promptMethod: Kw,
          callback: ow,
          idParam: vw
        } = Qw[ww];
      return [`// ${xw.prompt}`, `// ${Kw}(playerId, ${sw})`, "", ow, `\tif (${vw} === ${sw}) {`, `\t\t// ${xw.grant}`, "\t}", "}"].join("\n")
    }

    function zw(ww) {
      let {
        kind: dw,
        sku: xw
      } = ww;
      const {
        t: sw
      } = (0, Kw.I)();
      return (0, pw.jsxs)(pw.Fragment, {
        children: [(0, pw.jsx)(lw, {
          code: Rw(dw, xw, {
            prompt: sw(`creatorMonetise:codePrompt_${dw}`),
            grant: sw(`creatorMonetise:codeGrant_${dw}`)
          })
        }), (0, pw.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: kw.j,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: ww => {
            (0, qw.f)(ww, `${hw.b}${kw.j}`)
          },
          children: [sw("creatorMonetise:codeExample"), (0, pw.jsx)(vw.b, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var ew = xw(10603),
      Gw = xw(10559);

    function Fw(ww) {
      let {
        kind: dw,
        product: xw,
        statusAction: ow,
        form: Ow,
        assets: Ww,
        skuFollowsName: Cw,
        iconFollowsName: Hw,
        showCode: bw,
        problemOf: mw,
        update: Yw,
        showProblem: tw,
        onSkuTyped: Mw,
        onPickIcon: nw
      } = ww;
      const {
        t: Vw
      } = (0, Kw.I)(), Iw = (0, sw.useRef)(null), Nw = null === xw, Pw = "membership" === dw && null != (null === xw || void 0 === xw ? void 0 : xw.live), Ew = mw("icon");
      return (0, pw.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== xw && (0, pw.jsx)(ew.i, {
          product: xw,
          action: ow
        }), (0, pw.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, pw.jsxs)(Sw.Y, {
            className: "CreatorProductEditorIcon",
            ariaLabel: Vw("creatorMonetise:iconChange"),
            onClick: nw,
            children: [(0, pw.jsx)(fw.e, {
              name: Ow.icon,
              assets: Ww
            }), (0, pw.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, pw.jsx)(vw.b, {
                name: "pen"
              })
            })]
          }), (0, pw.jsx)(jw.c, {
            label: Vw("creatorMonetise:nameLabel"),
            problem: mw("name"),
            children: (0, pw.jsx)(yw.b, {
              className: "CreatorProductEditorInput",
              defaultValue: Ow.name,
              maxLength: Dw.y,
              placeholderText: Vw(`creatorMonetise:namePlaceholder_${dw}`),
              onValueChange: ww => {
                const xw = Hw ? {
                  icon: (0, Aw.h)(dw, ww)
                } : {};
                if (!Cw) return void Yw({
                  name: ww,
                  ...xw
                });
                const sw = (0, Aw.j)(ww);
                Iw.current && (Iw.current.value = sw), Yw({
                  name: ww,
                  ...xw,
                  sku: sw
                })
              },
              onBlur: () => {
                tw("name")
              }
            })
          })]
        }), null !== Ew && (0, pw.jsx)(jw.c, {
          problem: Ew
        }), (0, pw.jsx)(jw.c, {
          label: Vw(`creatorMonetise:descriptionLabel_${dw}`),
          caption: Ow.description.length >= .75 * Dw.m ? `${Ow.description.length} / ${Dw.m}` : void 0,
          problem: mw("description"),
          children: (0, pw.jsx)(yw.b, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: Ow.description,
            maxLength: Dw.m,
            placeholderText: Vw(`creatorMonetise:descriptionPlaceholder_${dw}`),
            onValueChange: ww => {
              Yw({
                description: ww
              })
            },
            onBlur: () => {
              tw("description")
            }
          })
        }), (0, pw.jsx)(Zw, {
          kind: dw,
          price: Ow.price,
          locked: Pw,
          problem: mw("price"),
          onChange: ww => {
            Yw({
              price: ww
            })
          },
          onBlur: () => {
            tw("price")
          }
        }), (0, pw.jsxs)(jw.c, {
          label: Vw("creatorMonetise:skuLabel"),
          caption: Nw ? Vw("creatorMonetise:skuHint") : void 0,
          problem: mw("sku"),
          children: [Nw && (0, pw.jsx)(yw.b, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: Iw,
            defaultValue: Ow.sku,
            maxLength: Dw.C,
            placeholderText: "membership" === dw ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: ww => {
              Mw(), Yw({
                sku: ww
              })
            },
            onBlur: () => {
              tw("sku")
            }
          }), !Nw && (0, pw.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: Ow.sku
          })]
        }), bw && (0, pw.jsx)(jw.c, {
          label: Vw("creatorMonetise:codeLabel"),
          children: (0, pw.jsx)(zw, {
            kind: dw,
            sku: Ow.sku
          })
        })]
      })
    }

    function Zw(ww) {
      let {
        kind: dw,
        price: xw,
        locked: sw,
        problem: ow,
        onChange: vw,
        onBlur: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Kw.I)();
      return (0, pw.jsx)(jw.c, {
        label: Ww(`creatorMonetise:priceLabel_${dw}`),
        caption: Ww(sw ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${dw}`, Aw.c),
        problem: ow,
        children: (0, pw.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, pw.jsx)(Gw.e, {
            kind: dw
          }), sw && (0, pw.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: xw
          }), !sw && (0, pw.jsx)(yw.b, {
            className: "CreatorProductEditorInput",
            defaultValue: xw,
            inputMode: "numeric",
            maxLength: Dw.B[dw].max.toLocaleString("en").length + 1,
            ariaLabel: Ww(`creatorMonetise:priceLabel_${dw}`),
            onValueChange: vw,
            onBlur: Ow
          })]
        })
      })
    }
    var Xw = xw(10567),
      Bw = xw(10544),
      Lw = xw(10336);

    function gw(ww) {
      let {
        kind: dw,
        game: xw,
        product: ow,
        assets: vw,
        onSaved: Ow,
        close: Ww
      } = ww;
      const {
        t: Cw
      } = (0, Kw.I)(), {
        userContext: Hw
      } = (0, Mw.b)(), bw = null === ow, [mw, Dw] = (0, sw.useState)((() => null === ow ? (0, Aw.w)(dw) : (0, Aw.b)(ow))), [Yw, Vw] = (0, sw.useState)(new Set), [Iw, Nw] = (0, sw.useState)(!1), [Pw, yw] = (0, sw.useState)(!1), [Ew, fw] = (0, sw.useState)(!1), [Tw, Uw] = (0, sw.useState)(!1), [iw, jw] = (0, sw.useState)(!1), [hw, qw] = (0, sw.useState)(null);
      (0, sw.useEffect)((() => {
        if (bw) return (0, nw.e)((() => {
          (0, Jw.f)()
        }))
      }), [bw]);
      const uw = (0, Aw.d)(dw, mw, bw ? xw.products : null),
        rw = Object.keys(uw).length > 0,
        lw = (0, Aw.o)(ow, mw),
        kw = ww => {
          qw(null), Dw((dw => ({
            ...dw,
            ...ww
          })))
        },
        Qw = ww => {
          Ow(ww), Ww()
        },
        Rw = ww => {
          jw(!0), qw(null), (0, Lw.J)(Hw, {
            schematicId: xw.schematicId,
            sku: mw.sku,
            kind: dw,
            listing: ww,
            ...null === ow ? {} : {
              expectedVersion: ow.version
            }
          }).then((xw => {
            if ("saved" !== xw.outcome) {
              if ("conflict" === xw.outcome && null !== xw.product) {
                if (xw.product.kind === dw && (0, Aw.s)(xw.product, ww) && null === xw.product.rejectionReason) return void Qw(xw.product);
                Ow(xw.product)
              }
              qw((0, Aw.k)(xw, bw)), jw(!1)
            } else Qw(xw.product)
          })).catch((ww => {
            console.error("Failed to save a creator product", ww), qw({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), jw(!1)
          }))
        },
        zw = null === ow ? null : ow.live,
        ew = null !== ow && null !== zw && (null !== ow.draft || (0, Bw.s)(ow)) && (0, pw.jsx)(Sw.Y, {
          className: "CreatorProductEditorBackToLive",
          disabled: iw,
          onClick: () => {
            Rw(zw)
          },
          children: Cw(null === ow.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        Gw = ww => {
          jw(!0), qw(null), ww.then((ww => {
            const {
              product: dw,
              problemKey: xw
            } = "deleted" in ww ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : ww;
            null !== xw || null === dw ? (null !== dw && Ow(dw), Uw(!1), qw({
              field: null,
              key: null !== xw && void 0 !== xw ? xw : "creatorMonetise:saveFailed"
            }), jw(!1)) : Qw(dw)
          }))
        },
        Zw = null !== hw && null === hw.field && (0, pw.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: Cw(hw.key, Aw.c)
        }),
        gw = null !== ow && (0, pw.jsxs)(pw.Fragment, {
          children: [ew, (0, pw.jsx)(Xw.d, {
            product: ow,
            disabled: iw,
            asDeveloper: !1,
            askStop: () => {
              qw(null), Uw(!0)
            },
            act: Gw
          })]
        }),
        wd = `creatorMonetise:${bw?"add":"edit"}Title_${dw}`;
      return Tw && null !== ow ? (0, pw.jsx)(Xw.f, {
        product: ow,
        saving: iw,
        answer: Zw,
        act: Gw,
        onKeep: () => {
          Uw(!1)
        }
      }) : (0, pw.jsxs)(tw.f, {
        close: Ww,
        className: "CreatorProductEditor",
        title: Pw ? "creatorMonetise:iconTitle" : wd,
        padStartsOn: "content",
        confirm: Pw ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: lw || iw,
          loading: iw,
          onClick: () => {
            rw ? Vw(new Set(Object.keys(uw))) : Rw((0, Aw.g)(mw))
          }
        },
        cancel: Pw ? {
          text: "general:back",
          onClick: () => {
            yw(!1)
          }
        } : {
          text: "general:cancel",
          onClick: Ww
        },
        footer: Zw,
        children: [Pw && (0, pw.jsx)(aw, {
          picked: mw.icon,
          assets: vw,
          onPick: ww => {
            kw({
              icon: ww
            }), fw(!0), yw(!1)
          }
        }), !Pw && (0, pw.jsx)(Fw, {
          kind: dw,
          product: ow,
          statusAction: gw,
          form: mw,
          assets: vw,
          skuFollowsName: bw && !Iw,
          iconFollowsName: bw && !Ew,
          showCode: void 0 === uw.sku,
          problemOf: ww => {
            if ((null === hw || void 0 === hw ? void 0 : hw.field) === ww) return Cw(hw.key, Aw.c);
            const dw = Yw.has(ww) ? uw[ww] : void 0;
            return void 0 === dw ? null : Cw(dw, Aw.c)
          },
          update: kw,
          showProblem: ww => {
            Vw((dw => new Set([...dw, ww])))
          },
          onSkuTyped: () => {
            Nw(!0)
          },
          onPickIcon: () => {
            yw(!0)
          }
        })]
      })
    }
    var wd = xw(10279),
      dd = xw(10552);
    const xd = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function sd(ww) {
      let {
        gJ: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)(), sw = (0, wd.o)();
      return (0, pw.jsxs)(Yw.e, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, pw.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: xd.map(((ww, dw) => (0, pw.jsxs)("li", {
            children: [(0, pw.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: dw + 1
            }), xw(`creatorMonetise:${ww}`)]
          }, ww)))
        }), (0, pw.jsxs)(Sw.m, {
          className: "CreatorProductEmptyAdd",
          disabled: sw,
          onClick: sw ? void 0 : dw,
          children: [(0, pw.jsx)(vw.b, {
            name: "plus"
          }), xw("creatorMonetise:add_product")]
        })]
      })
    }

    function Kd(ww) {
      var dw;
      let {
        kind: xw,
        game: ow,
        countBySku: Ow,
        assets: Ww,
        canEdit: Cw,
        isDeveloper: Hw,
        onProduct: bw,
        onDeleted: mw
      } = ww;
      const {
        t: Yw
      } = (0, Kw.I)(), tw = (0, wd.o)(), [Mw, nw] = (0, sw.useState)(void 0), Vw = (0, sw.useMemo)((() => (0, Bw.A)(ow.products.filter((ww => ww.kind === xw)))), [ow.products, xw]), Iw = Vw.filter((ww => "approved" === ww.status || "pendingReview" === ww.status)).length >= Dw.r[xw], Nw = Cw && "product" === xw && 0 === Vw.length, Pw = (0, sw.useCallback)((ww => {
        nw(ww)
      }), []), yw = (0, sw.useCallback)((() => {
        nw(null)
      }), []), Ew = (0, sw.useCallback)((() => {
        nw(void 0)
      }), []), fw = void 0 === Mw || null === Mw ? null : null !== (dw = Vw.find((ww => ww.sku === Mw))) && void 0 !== dw ? dw : null;
      return (0, pw.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, pw.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, pw.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, pw.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, pw.jsx)(Gw.e, {
                kind: xw
              }), Yw(`creatorMonetise:${xw}sTitle`)]
            }), 0 === Vw.length && (0, pw.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: Yw(`creatorMonetise:${xw}sBody`)
            })]
          }), Cw && !Nw && (0, pw.jsxs)(Sw.f, {
            className: "CreatorProductListAdd",
            disabled: Iw || tw,
            onClick: tw ? void 0 : yw,
            children: [(0, pw.jsx)(vw.b, {
              name: "plus"
            }), Yw(`creatorMonetise:add_${xw}`)]
          })]
        }), Cw && Iw && (0, pw.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Yw(`creatorMonetise:full_${xw}`, {
            count: Dw.r[xw]
          })
        }), 0 === Vw.length && !Cw && (0, pw.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Yw(`creatorMonetise:none_${xw}`)
        }), Nw && (0, pw.jsx)(sd, {
          gJ: yw
        }), Vw.length > 0 && (0, pw.jsx)("ul", {
          className: "CreatorProductRows",
          children: Vw.map((ww => {
            var dw;
            return (0, pw.jsx)(dd.d, {
              product: ww,
              count: null === Ow ? null : null !== (dw = Ow.get(ww.sku)) && void 0 !== dw ? dw : 0,
              assets: Ww,
              isDeveloper: Hw,
              onEdit: Cw ? Pw : void 0,
              onProduct: bw,
              onDeleted: mw
            }, ww.sku)
          }))
        }), void 0 !== Mw && (null === Mw || null !== fw) && (0, pw.jsx)(gw, {
          kind: xw,
          game: ow,
          product: fw,
          assets: Ww,
          onSaved: bw,
          close: Ew
        })]
      })
    }
    var od = xw(486),
      vd = xw(4943),
      Od = xw(10310);
    const Wd = [{
        id: "superGems",
        icon: (0, pw.jsx)(vd.m, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, pw.jsx)(vw.b, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, pw.jsx)(vd.g, {})
      }],
      Sd = [{
        id: "total",
        icon: (0, pw.jsx)(vw.b, {
          name: "coins"
        }),
        lead: !0
      }, ...Od.f];

    function Cd(ww) {
      let {
        label: dw,
        icon: xw,
        value: sw,
        lead: Kw
      } = ww;
      return (0, pw.jsxs)(Yw.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: Iw()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: Kw
        }),
        children: [(0, pw.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [xw, dw]
        }), (0, pw.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: sw
        })]
      })
    }

    function Hd(ww) {
      let {
        state: dw,
        hasApproved: xw,
        earnings: sw
      } = ww;
      const {
        t: ow
      } = (0, Kw.I)(), Ow = "loaded" === dw.status && (dw.data.superGems > 0 || dw.data.bySku.length > 0);
      return xw || Ow || "error" === dw.status ? (0, pw.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, pw.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, pw.jsx)(vw.b, {
            name: "coins"
          }), ow("creatorMonetise:salesTitle")]
        }), (0, pw.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: Wd.map((ww => {
            let {
              id: xw,
              icon: sw,
              lead: Kw
            } = ww;
            return (0, pw.jsx)(Cd, {
              label: ow(`creatorMonetise:sales_${xw}`),
              icon: sw,
              value: "loaded" === dw.status ? dw.data[xw].toLocaleString() : "\u2026",
              lead: Kw
            }, xw)
          }))
        }), "error" === dw.status && (0, pw.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: ow("creatorMonetise:salesFailed")
        }), null !== sw && (0, pw.jsxs)(pw.Fragment, {
          children: [(0, pw.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: Sd.map((ww => {
              let {
                id: dw,
                icon: xw,
                lead: Kw
              } = ww;
              return (0, pw.jsx)(Cd, {
                label: ow(`creatorMonetise:earningsPerPlayer_${dw}`),
                icon: xw,
                value: (0, Od.i)(sw[dw]),
                lead: Kw
              }, dw)
            }))
          }), (0, pw.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: ow("creatorMonetise:earningsPerPlayerNote", {
              days: od.zb
            })
          })]
        }), null === sw && (0, pw.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: ow("creatorMonetise:earningsPerPlayerNone", {
            days: od.zb
          })
        })]
      }) : null
    }
    const bd = [];

    function md(ww) {
      let {
        status: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)(), [ow, Ow] = (0, sw.useState)(!1), Ww = (0, wd.o)(), bw = (0, mw.x)(dw, !Ww).canAccept, Dw = (0, pw.jsxs)(pw.Fragment, {
        children: [(0, pw.jsx)(vw.b, {
          name: mw.u.icon
        }), xw(mw.u.labelKey)]
      });
      return (0, pw.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, pw.jsx)("p", {
          children: xw(null !== dw.agreement ? "creatorMonetise:reacceptLine" : mw.u.lineKey)
        }), bw && (0, pw.jsx)(Sw.m, {
          onClick: () => {
            Ow(!0)
          },
          children: Dw
        }), !bw && !Ww && (0, pw.jsx)(Sw.m, {
          to: Cw.v.monetise,
          children: Dw
        }), Ww && (0, pw.jsx)(Sw.m, {
          disabled: !0,
          children: Dw
        }), ow && (0, pw.jsx)(Hw.b, {
          close: () => {
            Ow(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function Dd(ww) {
      let {
        schematicId: dw,
        gameName: xw,
        published: Ww,
        earnings: Sw,
        isOwner: Cw,
        isDeveloper: Hw,
        load: bw
      } = ww;
      const {
        t: mw
      } = (0, Kw.I)(), {
        state: Dw,
        onProduct: Yw,
        onDeleted: tw
      } = bw, Mw = (0, Lw.T)(dw), nw = (0, sw.useMemo)((() => "loaded" === Mw.status ? new Map(Mw.data.bySku.map((ww => {
        let {
          sku: dw,
          count: xw
        } = ww;
        return [dw, xw]
      }))) : null), [Mw]), Vw = (0, ow.c)(), Iw = "loaded" === Dw.status ? Dw.data.products : bd, Nw = (0, sw.useMemo)((() => ({
        schematicId: dw,
        name: xw,
        published: Ww,
        products: Iw
      })), [dw, xw, Ww, Iw]);
      if ("loading" === Dw.status) return (0, pw.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, pw.jsx)(Ow.b, {})
      });
      if ("error" === Dw.status) return (0, pw.jsx)("div", {
        className: "StudioPageMessage",
        children: mw("creatorMonetise:productsFailed")
      });
      const Pw = Iw.some((ww => "approved" === ww.status)),
        yw = Hw && !Cw && Iw.some((ww => (0, Bw.o)(ww)));
      return (0, pw.jsxs)(pw.Fragment, {
        children: [yw && (0, pw.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: mw("creatorMonetise:devOnly")
        }), Pw && !Ww && (0, pw.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, pw.jsx)(vw.b, {
            name: "lock"
          }), mw("creatorMonetise:gameUnpublished")]
        }), (0, pw.jsx)(Hd, {
          state: Mw,
          hasApproved: Pw,
          earnings: Sw
        }), (0, pw.jsx)(Kd, {
          kind: "product",
          game: Nw,
          countBySku: nw,
          assets: Vw,
          canEdit: Cw,
          isDeveloper: Hw,
          onProduct: Yw,
          onDeleted: tw
        }), (0, pw.jsx)(Kd, {
          kind: "membership",
          game: Nw,
          countBySku: nw,
          assets: Vw,
          canEdit: Cw,
          isDeveloper: Hw,
          onProduct: Yw,
          onDeleted: tw
        }), Hw && !Cw && (0, pw.jsxs)("div", {
          className: "StudioGameMonetiseCreatorLinks",
          children: [(0, pw.jsx)(Yd, {
            ownerDbId: Dw.data.ownerDbId
          }), (0, pw.jsx)(wd.j, {
            to: (0, kw.f)(dw, !0)
          })]
        })]
      })
    }

    function Yd(ww) {
      let {
        ownerDbId: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)();
      return (0, pw.jsxs)(Ww.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, kw.c)(dw),
        children: [xw("creatorMonetise:creatorDashboard"), (0, pw.jsx)(vw.b, {
          name: "arrow-right"
        })]
      })
    }

    function td(ww) {
      return (0, pw.jsx)(Dd, {
        ...ww,
        load: (0, Lw.M)(ww.schematicId)
      })
    }

    function cd(ww) {
      let {
        isDeveloper: dw,
        viewed: xw,
        ...sw
      } = ww;
      const {
        t: ow
      } = (0, Kw.I)(), vw = (0, mw.z)(null === xw || void 0 === xw ? void 0 : xw.owner, {
        refresh: !0
      });
      if ("loading" === vw.kind) return (0, pw.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, pw.jsx)(Ow.b, {})
      });
      if ("error" === vw.kind) return (0, pw.jsx)("div", {
        className: "StudioPageMessage",
        children: ow("creatorMonetise:failedToLoad")
      });
      const {
        tab: Ww
      } = vw.status;
      return (0, pw.jsxs)(pw.Fragment, {
        children: ["monetiseManage" === Ww && void 0 === xw && (0, pw.jsx)(td, {
          ...sw,
          isOwner: !0,
          isDeveloper: dw
        }), "monetiseManage" === Ww && void 0 !== xw && (0, pw.jsx)(Dd, {
          ...sw,
          isOwner: !0,
          isDeveloper: dw,
          load: xw.load
        }), "monetiseRevoked" === Ww && (0, pw.jsx)(bw.e, {
          status: vw.status
        }), "monetiseOnboarding" === Ww && (0, pw.jsx)(md, {
          status: vw.status
        })]
      })
    }

    function Md(ww) {
      let {
        onOwnerKnown: dw,
        ...xw
      } = ww;
      const {
        t: ow
      } = (0, Kw.I)(), vw = (0, Lw.M)(xw.schematicId), Ww = "loaded" === vw.state.status ? vw.state.data.ownerDbId : null;
      return (0, sw.useEffect)((() => {
        null !== Ww && (null === dw || void 0 === dw || dw(Ww))
      }), [Ww, dw]), "loading" === vw.state.status ? (0, pw.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, pw.jsx)(Ow.b, {})
      }) : "error" === vw.state.status ? (0, pw.jsx)("div", {
        className: "StudioPageMessage",
        children: ow("creatorMonetise:productsFailed")
      }) : (0, pw.jsx)(cd, {
        ...xw,
        isDeveloper: !1,
        viewed: {
          owner: vw.state.data.ownerDbId,
          load: vw
        }
      })
    }

    function nd(ww) {
      let {
        isOwner: dw,
        isDeveloper: xw,
        onOwnerKnown: sw,
        ...Kw
      } = ww;
      const ow = (0, wd.o)();
      return (0, pw.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [ow && (0, pw.jsx)(Md, {
          ...Kw,
          onOwnerKnown: sw
        }), !ow && dw && (0, pw.jsx)(cd, {
          ...Kw,
          isDeveloper: xw
        }), !ow && !dw && (0, pw.jsx)(td, {
          ...Kw,
          isOwner: !1,
          isDeveloper: xw
        })]
      })
    }
  },
  10310: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      f: () => Cw,
      i: () => Sw
    });
    var sw = xw(10300),
      Kw = xw(801),
      ow = xw(1567),
      vw = xw(4943),
      Ow = xw(1912),
      Ww = xw(1446);

    function Sw(ww) {
      const dw = (0, sw.e)(ww);
      return 0 === dw ? (0, Kw.J)(Math.round(ww)) : ww.toLocaleString(void 0, {
        minimumFractionDigits: dw,
        maximumFractionDigits: dw
      })
    }
    const Cw = [{
      id: "superGems",
      icon: (0, Ww.jsx)(vw.m, {})
    }, {
      id: "memberCores",
      icon: (0, Ww.jsx)(vw.g, {})
    }];

    function Hw(ww) {
      let {
        earnings: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)();
      return null === dw ? (0, Ww.jsx)("td", {
        children: "-"
      }) : (0, Ww.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Ww.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Sw(dw.total)
        }), (0, Ww.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: Cw.map((ww => {
            let {
              id: sw,
              icon: Kw
            } = ww;
            const ow = xw(`creatorMonetise:earningsPerPlayer_${sw}`),
              vw = Sw(dw[sw]);
            return (0, Ww.jsx)(Ow.g, {
              tooltipInner: ow,
              hoverOnly: !0,
              children: (0, Ww.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${ow}: ${vw}`,
                children: [Kw, vw]
              })
            }, sw)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);