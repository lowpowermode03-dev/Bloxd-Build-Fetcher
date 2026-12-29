export const id = 175;
export const ids = [175];
export const modules = {
  44304: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Kb
    });
    Bh(8482), Bh(10190), Bh(10205);
    var xh = Bh(52),
      Vh = Bh(1467),
      kh = Bh(8411),
      Oh = Bh(1835),
      vh = Bh(1937),
      Zh = Bh(1974),
      Rh = Bh(1924),
      nh = Bh(2007),
      oh = Bh(10226),
      Wh = Bh(10229),
      Th = Bh(7804),
      Hh = Bh(10251),
      th = Bh(1546),
      fh = Bh(1806),
      Xh = Bh(1388),
      Kh = Bh(913),
      mh = Bh(1326),
      wh = Bh.n(mh),
      lh = Bh(10266),
      Ch = Bh(5662),
      ih = Bh(2240),
      Yh = Bh(7666),
      Qh = Bh(10484),
      Lh = Bh(10262),
      ph = Bh(1364);
    const dh = 40,
      Ih = (0, xh.memo)((function(hh) {
        let {
          name: bh,
          assets: Bh,
          picked: xh,
          onPick: Vh
        } = hh;
        const kh = (0, lh.j)(bh) ? (0, Lh.i)(bh) : bh;
        return (0, ph.jsx)("button", {
          type: "button",
          className: wh()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: xh
          }),
          title: kh,
          "aria-label": kh,
          "aria-pressed": xh,
          onClick: () => {
            Vh(bh)
          },
          children: (0, ph.jsx)(Qh.e, {
            name: bh,
            assets: Bh
          })
        })
      }));

    function Jh(hh) {
      let {
        names: bh,
        assets: Bh,
        picked: xh,
        onPick: Vh
      } = hh;
      const kh = (0, Yh.b)();
      return (0, ph.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (kh ? bh : bh.slice(0, dh)).map((hh => (0, ph.jsx)(Ih, {
          name: hh,
          assets: Bh,
          picked: hh === xh,
          onPick: Vh
        }, hh)))
      })
    }

    function Sh(hh) {
      let {
        picked: bh,
        assets: Bh,
        onPick: kh
      } = hh;
      const {
        t: Oh
      } = (0, Vh.D)(), [vh, Zh] = (0, xh.useState)((() => (0, lh.j)(bh) ? "symbols" : "items")), [Rh, nh] = (0, xh.useState)(""), oh = (0, Lh.j)(Rh), Wh = "" !== oh, {
        shown: Th,
        total: Hh
      } = (0, xh.useMemo)((() => (0, Lh.c)(vh, oh)), [vh, oh]), th = (0, xh.useMemo)((() => [{
        value: "items",
        label: Oh("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: Oh("creatorMonetise:iconKind_symbols")
      }]), [Oh]);
      return (0, ph.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, ph.jsx)(ih.b, {
          className: "CreatorProductIconSearch",
          placeholderText: Oh("creatorMonetise:iconSearch"),
          ariaLabel: Oh("creatorMonetise:iconSearch"),
          onValueChange: nh,
          enterKeyHint: "search",
          passEscape: !0
        }), !Wh && (0, ph.jsx)(Ch.d, {
          className: "CreatorProductIconKind",
          options: th,
          value: vh,
          onChange: Zh,
          ariaLabel: Oh("creatorMonetise:iconKindLabel")
        }), 0 === Hh && (0, ph.jsx)("div", {
          className: "CreatorProductIconNote",
          children: Oh("creatorMonetise:iconNone")
        }), (0, ph.jsx)(Jh, {
          names: Th,
          assets: Bh,
          picked: bh,
          onPick: kh
        }, Wh ? `search:${oh}` : vh), Th.length < Hh && (0, ph.jsx)("div", {
          className: "CreatorProductIconNote",
          children: Oh(Wh ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: Th.length,
            total: Hh.toLocaleString()
          })
        })]
      })
    }
    var ah = Bh(10256),
      Nh = Bh(8516),
      gh = Bh(754),
      Fh = Bh(4776),
      sh = Bh(5993),
      qh = Bh(6017);

    function zh(hh) {
      let {
        code: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)(), [kh, vh] = (0, qh.k)(), Zh = (0, xh.useRef)(null), Rh = Bh(kh ? "general:copied" : "general:copy");
      return (0, ph.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, ph.jsx)("pre", {
          ref: Zh,
          className: "CodeSnippetText",
          children: bh
        }), (0, ph.jsx)("button", {
          type: "button",
          className: wh()("CodeSnippetCopy", {
            CodeSnippetCopied: kh
          }),
          title: Rh,
          "aria-label": Rh,
          onClick: () => {
            (0, sh.j)(bh).then(vh, (hh => {
              console.error("Failed to copy a code snippet", hh), document.getSelection().selectAllChildren(Zh.current)
            }))
          },
          children: (0, ph.jsx)(Oh.b, {
            name: kh ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var ch = Bh(10199);
    const Dh = {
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

    function jh(hh, bh, Bh) {
      const xh = JSON.stringify(bh),
        {
          promptMethod: Vh,
          callback: kh,
          idParam: Oh
        } = Dh[hh];
      return [`// ${Bh.prompt}`, `// ${Vh}(playerId, ${xh})`, "", kh, `\tif (${Oh} === ${xh}) {`, `\t\t// ${Bh.grant}`, "\t}", "}"].join("\n")
    }

    function eh(hh) {
      let {
        kind: bh,
        sku: Bh
      } = hh;
      const {
        t: xh
      } = (0, Vh.D)();
      return (0, ph.jsxs)(ph.Fragment, {
        children: [(0, ph.jsx)(zh, {
          code: jh(bh, Bh, {
            prompt: xh(`creatorMonetise:codePrompt_${bh}`),
            grant: xh(`creatorMonetise:codeGrant_${bh}`)
          })
        }), (0, ph.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: ch.j,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: hh => {
            (0, Fh.f)(hh, `${gh.e}${ch.j}`)
          },
          children: [xh("creatorMonetise:codeExample"), (0, ph.jsx)(Oh.b, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var Gh = Bh(10501),
      yh = Bh(10464);

    function Ph(hh) {
      let {
        kind: bh,
        product: Bh,
        statusAction: kh,
        form: vh,
        assets: Zh,
        skuFollowsName: nh,
        iconFollowsName: oh,
        showCode: Wh,
        problemOf: Th,
        update: th,
        showProblem: fh,
        onSkuTyped: Xh,
        onPickIcon: Kh
      } = hh;
      const {
        t: mh
      } = (0, Vh.D)(), wh = (0, xh.useRef)(null), lh = null === Bh, Ch = "membership" === bh && null != (null === Bh || void 0 === Bh ? void 0 : Bh.live), Yh = Th("icon");
      return (0, ph.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== Bh && (0, ph.jsx)(Gh.j, {
          product: Bh,
          action: kh
        }), (0, ph.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, ph.jsxs)(Rh._, {
            className: "CreatorProductEditorIcon",
            ariaLabel: mh("creatorMonetise:iconChange"),
            onClick: Kh,
            children: [(0, ph.jsx)(Qh.e, {
              name: vh.icon,
              assets: Zh
            }), (0, ph.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, ph.jsx)(Oh.b, {
                name: "pen"
              })
            })]
          }), (0, ph.jsx)(Nh.c, {
            label: mh("creatorMonetise:nameLabel"),
            problem: Th("name"),
            children: (0, ph.jsx)(ih.b, {
              className: "CreatorProductEditorInput",
              defaultValue: vh.name,
              maxLength: Hh.A,
              placeholderText: mh(`creatorMonetise:namePlaceholder_${bh}`),
              onValueChange: hh => {
                const Bh = oh ? {
                  icon: (0, ah.m)(bh, hh)
                } : {};
                if (!nh) return void th({
                  name: hh,
                  ...Bh
                });
                const xh = (0, ah.q)(hh);
                wh.current && (wh.current.value = xh), th({
                  name: hh,
                  ...Bh,
                  sku: xh
                })
              },
              onBlur: () => {
                fh("name")
              }
            })
          })]
        }), null !== Yh && (0, ph.jsx)(Nh.c, {
          problem: Yh
        }), (0, ph.jsx)(Nh.c, {
          label: mh(`creatorMonetise:descriptionLabel_${bh}`),
          caption: vh.description.length >= .75 * Hh.o ? `${vh.description.length} / ${Hh.o}` : void 0,
          problem: Th("description"),
          children: (0, ph.jsx)(ih.b, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: vh.description,
            maxLength: Hh.o,
            placeholderText: mh(`creatorMonetise:descriptionPlaceholder_${bh}`),
            onValueChange: hh => {
              th({
                description: hh
              })
            },
            onBlur: () => {
              fh("description")
            }
          })
        }), (0, ph.jsx)(rh, {
          kind: bh,
          price: vh.price,
          locked: Ch,
          problem: Th("price"),
          onChange: hh => {
            th({
              price: hh
            })
          },
          onBlur: () => {
            fh("price")
          }
        }), (0, ph.jsxs)(Nh.c, {
          label: mh("creatorMonetise:skuLabel"),
          caption: lh ? mh("creatorMonetise:skuHint") : void 0,
          problem: Th("sku"),
          children: [lh && (0, ph.jsx)(ih.b, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: wh,
            defaultValue: vh.sku,
            maxLength: Hh.E,
            placeholderText: "membership" === bh ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: hh => {
              Xh(), th({
                sku: hh
              })
            },
            onBlur: () => {
              fh("sku")
            }
          }), !lh && (0, ph.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: vh.sku
          })]
        }), Wh && (0, ph.jsx)(Nh.c, {
          label: mh("creatorMonetise:codeLabel"),
          children: (0, ph.jsx)(eh, {
            kind: bh,
            sku: vh.sku
          })
        })]
      })
    }

    function rh(hh) {
      let {
        kind: bh,
        price: Bh,
        locked: xh,
        problem: kh,
        onChange: Oh,
        onBlur: vh
      } = hh;
      const {
        t: Zh
      } = (0, Vh.D)();
      return (0, ph.jsx)(Nh.c, {
        label: Zh(`creatorMonetise:priceLabel_${bh}`),
        caption: Zh(xh ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${bh}`, ah.i),
        problem: kh,
        children: (0, ph.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, ph.jsx)(yh.c, {
            kind: bh
          }), xh && (0, ph.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: Bh
          }), !xh && (0, ph.jsx)(ih.b, {
            className: "CreatorProductEditorInput",
            defaultValue: Bh,
            inputMode: "numeric",
            maxLength: Hh.C[bh].max.toLocaleString("en").length + 1,
            ariaLabel: Zh(`creatorMonetise:priceLabel_${bh}`),
            onValueChange: Oh,
            onBlur: vh
          })]
        })
      })
    }
    var Uh = Bh(10477),
      Ah = Bh(10453),
      Mh = Bh(10240);

    function Eh(hh) {
      let {
        kind: bh,
        game: Bh,
        product: kh,
        assets: Oh,
        onSaved: vh,
        close: Zh
      } = hh;
      const {
        t: nh
      } = (0, Vh.D)(), {
        userContext: oh
      } = (0, Xh.e)(), Wh = null === kh, [Th, Hh] = (0, xh.useState)((() => null === kh ? (0, ah.A)(bh) : (0, ah.e)(kh))), [th, mh] = (0, xh.useState)(new Set), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(!1), [Yh, Qh] = (0, xh.useState)(!1), [dh, Ih] = (0, xh.useState)(!1), [Jh, Nh] = (0, xh.useState)(!1), [gh, Fh] = (0, xh.useState)(null);
      (0, xh.useEffect)((() => {
        if (Wh) return (0, Kh.h)((() => {
          (0, Lh.f)()
        }))
      }), [Wh]);
      const sh = (0, ah.j)(bh, Th, Wh ? Bh.products : null),
        qh = Object.keys(sh).length > 0,
        zh = (0, ah.v)(kh, Th),
        ch = hh => {
          Fh(null), Hh((bh => ({
            ...bh,
            ...hh
          })))
        },
        Dh = hh => {
          vh(hh), Zh()
        },
        jh = hh => {
          Nh(!0), Fh(null), (0, Mh.H)(oh, {
            schematicId: Bh.schematicId,
            sku: Th.sku,
            kind: bh,
            listing: hh,
            ...null === kh ? {} : {
              expectedVersion: kh.version
            }
          }).then((Bh => {
            if ("saved" !== Bh.outcome) {
              if ("conflict" === Bh.outcome && null !== Bh.product) {
                if (Bh.product.kind === bh && (0, ah.z)(Bh.product, hh) && null === Bh.product.rejectionReason) return void Dh(Bh.product);
                vh(Bh.product)
              }
              Fh((0, ah.s)(Bh, Wh)), Nh(!1)
            } else Dh(Bh.product)
          })).catch((hh => {
            console.error("Failed to save a creator product", hh), Fh({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), Nh(!1)
          }))
        },
        eh = null === kh ? null : kh.live,
        Gh = null !== kh && null !== eh && (null !== kh.draft || (0, Ah.k)(kh)) && (0, ph.jsx)(Rh._, {
          className: "CreatorProductEditorBackToLive",
          disabled: Jh,
          onClick: () => {
            jh(eh)
          },
          children: nh(null === kh.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        yh = hh => {
          Nh(!0), Fh(null), hh.then((hh => {
            const {
              product: bh,
              problemKey: Bh
            } = "deleted" in hh ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : hh;
            null !== Bh || null === bh ? (null !== bh && vh(bh), Ih(!1), Fh({
              field: null,
              key: null !== Bh && void 0 !== Bh ? Bh : "creatorMonetise:saveFailed"
            }), Nh(!1)) : Dh(bh)
          }))
        },
        rh = null !== gh && null === gh.field && (0, ph.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: nh(gh.key, ah.i)
        }),
        Eh = null !== kh && (0, ph.jsxs)(ph.Fragment, {
          children: [Gh, (0, ph.jsx)(Uh.d, {
            product: kh,
            disabled: Jh,
            asDeveloper: !1,
            askStop: () => {
              Fh(null), Ih(!0)
            },
            act: yh
          })]
        }),
        uh = `creatorMonetise:${Wh?"add":"edit"}Title_${bh}`;
      return dh && null !== kh ? (0, ph.jsx)(Uh.e, {
        product: kh,
        saving: Jh,
        answer: rh,
        act: yh,
        onKeep: () => {
          Ih(!1)
        }
      }) : (0, ph.jsxs)(fh.h, {
        close: Zh,
        className: "CreatorProductEditor",
        title: Ch ? "creatorMonetise:iconTitle" : uh,
        padStartsOn: "content",
        confirm: Ch ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: zh || Jh,
          loading: Jh,
          onClick: () => {
            qh ? mh(new Set(Object.keys(sh))) : jh((0, ah.k)(Th))
          }
        },
        cancel: Ch ? {
          text: "general:back",
          onClick: () => {
            ih(!1)
          }
        } : {
          text: "general:cancel",
          onClick: Zh
        },
        footer: rh,
        children: [Ch && (0, ph.jsx)(Sh, {
          picked: Th.icon,
          assets: Oh,
          onPick: hh => {
            ch({
              icon: hh
            }), Qh(!0), ih(!1)
          }
        }), !Ch && (0, ph.jsx)(Ph, {
          kind: bh,
          product: kh,
          statusAction: Eh,
          form: Th,
          assets: Oh,
          skuFollowsName: Wh && !wh,
          iconFollowsName: Wh && !Yh,
          showCode: void 0 === sh.sku,
          problemOf: hh => {
            if ((null === gh || void 0 === gh ? void 0 : gh.field) === hh) return nh(gh.key, ah.i);
            const bh = th.has(hh) ? sh[hh] : void 0;
            return void 0 === bh ? null : nh(bh, ah.i)
          },
          update: ch,
          showProblem: hh => {
            mh((bh => new Set([...bh, hh])))
          },
          onSkuTyped: () => {
            lh(!0)
          },
          onPickIcon: () => {
            ih(!0)
          }
        })]
      })
    }
    var uh = Bh(10183),
      hb = Bh(10460);
    const bb = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function Bb(hh) {
      let {
        kS: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)(), xh = (0, uh.l)();
      return (0, ph.jsxs)(th.c, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, ph.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: bb.map(((hh, bh) => (0, ph.jsxs)("li", {
            children: [(0, ph.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: bh + 1
            }), Bh(`creatorMonetise:${hh}`)]
          }, hh)))
        }), (0, ph.jsxs)(Rh.l, {
          className: "CreatorProductEmptyAdd",
          disabled: xh,
          onClick: xh ? void 0 : bh,
          children: [(0, ph.jsx)(Oh.b, {
            name: "plus"
          }), Bh("creatorMonetise:add_product")]
        })]
      })
    }

    function xb(hh) {
      var bh;
      let {
        kind: Bh,
        game: kh,
        countBySku: vh,
        assets: Zh,
        canEdit: nh,
        isDeveloper: oh,
        onProduct: Wh,
        onDeleted: Th
      } = hh;
      const {
        t: th
      } = (0, Vh.D)(), fh = (0, uh.l)(), [Xh, Kh] = (0, xh.useState)(void 0), mh = (0, xh.useMemo)((() => (0, Ah.z)(kh.products.filter((hh => hh.kind === Bh)))), [kh.products, Bh]), wh = mh.filter((hh => "approved" === hh.status || "pendingReview" === hh.status)).length >= Hh.v[Bh], lh = nh && "product" === Bh && 0 === mh.length, Ch = (0, xh.useCallback)((hh => {
        Kh(hh)
      }), []), ih = (0, xh.useCallback)((() => {
        Kh(null)
      }), []), Yh = (0, xh.useCallback)((() => {
        Kh(void 0)
      }), []), Qh = void 0 === Xh || null === Xh ? null : null !== (bh = mh.find((hh => hh.sku === Xh))) && void 0 !== bh ? bh : null;
      return (0, ph.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, ph.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, ph.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, ph.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, ph.jsx)(yh.c, {
                kind: Bh
              }), th(`creatorMonetise:${Bh}sTitle`)]
            }), 0 === mh.length && (0, ph.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: th(`creatorMonetise:${Bh}sBody`)
            })]
          }), nh && !lh && (0, ph.jsxs)(Rh.c, {
            className: "CreatorProductListAdd",
            disabled: wh || fh,
            onClick: fh ? void 0 : ih,
            children: [(0, ph.jsx)(Oh.b, {
              name: "plus"
            }), th(`creatorMonetise:add_${Bh}`)]
          })]
        }), nh && wh && (0, ph.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: th(`creatorMonetise:full_${Bh}`, {
            count: Hh.v[Bh]
          })
        }), 0 === mh.length && !nh && (0, ph.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: th(`creatorMonetise:none_${Bh}`)
        }), lh && (0, ph.jsx)(Bb, {
          kS: ih
        }), mh.length > 0 && (0, ph.jsx)("ul", {
          className: "CreatorProductRows",
          children: mh.map((hh => {
            var bh;
            return (0, ph.jsx)(hb.e, {
              product: hh,
              count: null === vh ? null : null !== (bh = vh.get(hh.sku)) && void 0 !== bh ? bh : 0,
              assets: Zh,
              isDeveloper: oh,
              onEdit: nh ? Ch : void 0,
              onProduct: Wh,
              onDeleted: Th
            }, hh.sku)
          }))
        }), void 0 !== Xh && (null === Xh || null !== Qh) && (0, ph.jsx)(Eh, {
          kind: Bh,
          game: kh,
          product: Qh,
          assets: Zh,
          onSaved: Wh,
          close: Yh
        })]
      })
    }
    var Vb = Bh(429),
      kb = Bh(4803),
      Ob = Bh(10216);
    const vb = [{
        id: "superGems",
        icon: (0, ph.jsx)(kb.n, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, ph.jsx)(Oh.b, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, ph.jsx)(kb.f, {})
      }],
      Zb = [{
        id: "total",
        icon: (0, ph.jsx)(Oh.b, {
          name: "coins"
        }),
        lead: !0
      }, ...Ob.f];

    function Rb(hh) {
      let {
        label: bh,
        icon: Bh,
        value: xh,
        lead: Vh
      } = hh;
      return (0, ph.jsxs)(th.c, {
        level: 2,
        surface: "card",
        as: "li",
        className: wh()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: Vh
        }),
        children: [(0, ph.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [Bh, bh]
        }), (0, ph.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: xh
        })]
      })
    }

    function nb(hh) {
      let {
        state: bh,
        hasApproved: Bh,
        earnings: xh
      } = hh;
      const {
        t: kh
      } = (0, Vh.D)(), vh = "loaded" === bh.status && (bh.data.superGems > 0 || bh.data.bySku.length > 0);
      return Bh || vh || "error" === bh.status ? (0, ph.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, ph.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, ph.jsx)(Oh.b, {
            name: "coins"
          }), kh("creatorMonetise:salesTitle")]
        }), (0, ph.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: vb.map((hh => {
            let {
              id: Bh,
              icon: xh,
              lead: Vh
            } = hh;
            return (0, ph.jsx)(Rb, {
              label: kh(`creatorMonetise:sales_${Bh}`),
              icon: xh,
              value: "loaded" === bh.status ? bh.data[Bh].toLocaleString() : "\u2026",
              lead: Vh
            }, Bh)
          }))
        }), "error" === bh.status && (0, ph.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: kh("creatorMonetise:salesFailed")
        }), null !== xh && (0, ph.jsxs)(ph.Fragment, {
          children: [(0, ph.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: Zb.map((hh => {
              let {
                id: bh,
                icon: Bh,
                lead: Vh
              } = hh;
              return (0, ph.jsx)(Rb, {
                label: kh(`creatorMonetise:earningsPerPlayer_${bh}`),
                icon: Bh,
                value: (0, Ob.h)(xh[bh]),
                lead: Vh
              }, bh)
            }))
          }), (0, ph.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: kh("creatorMonetise:earningsPerPlayerNote", {
              days: Vb.vb
            })
          })]
        }), null === xh && (0, ph.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: kh("creatorMonetise:earningsPerPlayerNone", {
            days: Vb.vb
          })
        })]
      }) : null
    }
    const ob = [];

    function Wb(hh) {
      let {
        status: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)(), [kh, vh] = (0, xh.useState)(!1), Zh = (0, uh.l)(), Wh = (0, Th.v)(bh, !Zh).canAccept, Hh = (0, ph.jsxs)(ph.Fragment, {
        children: [(0, ph.jsx)(Oh.b, {
          name: Th.s.icon
        }), Bh(Th.s.labelKey)]
      });
      return (0, ph.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, ph.jsx)("p", {
          children: Bh(null !== bh.agreement ? "creatorMonetise:reacceptLine" : Th.s.lineKey)
        }), Wh && (0, ph.jsx)(Rh.l, {
          onClick: () => {
            vh(!0)
          },
          children: Hh
        }), !Wh && !Zh && (0, ph.jsx)(Rh.l, {
          to: nh.p.monetise,
          children: Hh
        }), Zh && (0, ph.jsx)(Rh.l, {
          disabled: !0,
          children: Hh
        }), kh && (0, ph.jsx)(oh.b, {
          close: () => {
            vh(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function Tb(hh) {
      let {
        schematicId: bh,
        gameName: Bh,
        published: Zh,
        earnings: Rh,
        isOwner: nh,
        isDeveloper: oh,
        load: Wh
      } = hh;
      const {
        t: Th
      } = (0, Vh.D)(), {
        state: Hh,
        onProduct: th,
        onDeleted: fh
      } = Wh, Xh = (0, Mh.N)(bh), Kh = (0, xh.useMemo)((() => "loaded" === Xh.status ? new Map(Xh.data.bySku.map((hh => {
        let {
          sku: bh,
          count: Bh
        } = hh;
        return [bh, Bh]
      }))) : null), [Xh]), mh = (0, kh.c)(), wh = "loaded" === Hh.status ? Hh.data.products : ob, lh = (0, xh.useMemo)((() => ({
        schematicId: bh,
        name: Bh,
        published: Zh,
        products: wh
      })), [bh, Bh, Zh, wh]);
      if ("loading" === Hh.status) return (0, ph.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, ph.jsx)(vh.c, {})
      });
      if ("error" === Hh.status) return (0, ph.jsx)("div", {
        className: "StudioPageMessage",
        children: Th("creatorMonetise:productsFailed")
      });
      const Ch = wh.some((hh => "approved" === hh.status)),
        ih = oh && !nh && wh.some((hh => (0, Ah.j)(hh)));
      return (0, ph.jsxs)(ph.Fragment, {
        children: [ih && (0, ph.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: Th("creatorMonetise:devOnly")
        }), Ch && !Zh && (0, ph.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, ph.jsx)(Oh.b, {
            name: "lock"
          }), Th("creatorMonetise:gameUnpublished")]
        }), (0, ph.jsx)(nb, {
          state: Xh,
          hasApproved: Ch,
          earnings: Rh
        }), (0, ph.jsx)(xb, {
          kind: "product",
          game: lh,
          countBySku: Kh,
          assets: mh,
          canEdit: nh,
          isDeveloper: oh,
          onProduct: th,
          onDeleted: fh
        }), (0, ph.jsx)(xb, {
          kind: "membership",
          game: lh,
          countBySku: Kh,
          assets: mh,
          canEdit: nh,
          isDeveloper: oh,
          onProduct: th,
          onDeleted: fh
        }), oh && !nh && (0, ph.jsxs)("div", {
          className: "StudioGameMonetiseCreatorLinks",
          children: [(0, ph.jsx)(Hb, {
            ownerDbId: Hh.data.ownerDbId
          }), (0, ph.jsx)(uh.h, {
            to: (0, ch.g)(bh, !0)
          })]
        })]
      })
    }

    function Hb(hh) {
      let {
        ownerDbId: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)();
      return (0, ph.jsxs)(Zh.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, ch.c)(bh),
        children: [Bh("creatorMonetise:creatorDashboard"), (0, ph.jsx)(Oh.b, {
          name: "arrow-right"
        })]
      })
    }

    function tb(hh) {
      return (0, ph.jsx)(Tb, {
        ...hh,
        load: (0, Mh.J)(hh.schematicId)
      })
    }

    function fb(hh) {
      let {
        isDeveloper: bh,
        viewed: Bh,
        ...xh
      } = hh;
      const {
        t: kh
      } = (0, Vh.D)(), Oh = (0, Th.x)(null === Bh || void 0 === Bh ? void 0 : Bh.owner, {
        refresh: !0
      });
      if ("loading" === Oh.kind) return (0, ph.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, ph.jsx)(vh.c, {})
      });
      if ("error" === Oh.kind) return (0, ph.jsx)("div", {
        className: "StudioPageMessage",
        children: kh("creatorMonetise:failedToLoad")
      });
      const {
        tab: Zh
      } = Oh.status;
      return (0, ph.jsxs)(ph.Fragment, {
        children: ["monetiseManage" === Zh && void 0 === Bh && (0, ph.jsx)(tb, {
          ...xh,
          isOwner: !0,
          isDeveloper: bh
        }), "monetiseManage" === Zh && void 0 !== Bh && (0, ph.jsx)(Tb, {
          ...xh,
          isOwner: !0,
          isDeveloper: bh,
          load: Bh.load
        }), "monetiseRevoked" === Zh && (0, ph.jsx)(Wh.c, {
          status: Oh.status
        }), "monetiseOnboarding" === Zh && (0, ph.jsx)(Wb, {
          status: Oh.status
        })]
      })
    }

    function Xb(hh) {
      let {
        onOwnerKnown: bh,
        ...Bh
      } = hh;
      const {
        t: kh
      } = (0, Vh.D)(), Oh = (0, Mh.J)(Bh.schematicId), Zh = "loaded" === Oh.state.status ? Oh.state.data.ownerDbId : null;
      return (0, xh.useEffect)((() => {
        null !== Zh && (null === bh || void 0 === bh || bh(Zh))
      }), [Zh, bh]), "loading" === Oh.state.status ? (0, ph.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, ph.jsx)(vh.c, {})
      }) : "error" === Oh.state.status ? (0, ph.jsx)("div", {
        className: "StudioPageMessage",
        children: kh("creatorMonetise:productsFailed")
      }) : (0, ph.jsx)(fb, {
        ...Bh,
        isDeveloper: !1,
        viewed: {
          owner: Oh.state.data.ownerDbId,
          load: Oh
        }
      })
    }

    function Kb(hh) {
      let {
        isOwner: bh,
        isDeveloper: Bh,
        onOwnerKnown: xh,
        ...Vh
      } = hh;
      const kh = (0, uh.l)();
      return (0, ph.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [kh && (0, ph.jsx)(Xb, {
          ...Vh,
          onOwnerKnown: xh
        }), !kh && bh && (0, ph.jsx)(fb, {
          ...Vh,
          isDeveloper: Bh
        }), !kh && !bh && (0, ph.jsx)(tb, {
          ...Vh,
          isOwner: !1,
          isDeveloper: Bh
        })]
      })
    }
  },
  10216: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      f: () => nh,
      h: () => Rh
    });
    var xh = Bh(10209),
      Vh = Bh(734),
      kh = Bh(1467),
      Oh = Bh(4803),
      vh = Bh(1815),
      Zh = Bh(1364);

    function Rh(hh) {
      const bh = (0, xh.b)(hh);
      return 0 === bh ? (0, Vh.B)(Math.round(hh)) : hh.toLocaleString(void 0, {
        minimumFractionDigits: bh,
        maximumFractionDigits: bh
      })
    }
    const nh = [{
      id: "superGems",
      icon: (0, Zh.jsx)(Oh.n, {})
    }, {
      id: "memberCores",
      icon: (0, Zh.jsx)(Oh.f, {})
    }];

    function oh(hh) {
      let {
        earnings: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)();
      return null === bh ? (0, Zh.jsx)("td", {
        children: "-"
      }) : (0, Zh.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Zh.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Rh(bh.total)
        }), (0, Zh.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: nh.map((hh => {
            let {
              id: xh,
              icon: Vh
            } = hh;
            const kh = Bh(`creatorMonetise:earningsPerPlayer_${xh}`),
              Oh = Rh(bh[xh]);
            return (0, Zh.jsx)(vh.f, {
              tooltipInner: kh,
              hoverOnly: !0,
              children: (0, Zh.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${kh}: ${Oh}`,
                children: [Vh, Oh]
              })
            }, xh)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);