export const id = 172;
export const ids = [172];
export const modules = {
  43895: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => gm
    });
    Gk(7901), Gk(9701), Gk(9657);
    var Qk = Gk(68),
      hk = Gk(7888),
      ck = Gk(1424),
      xk = Gk(7810),
      Hk = Gk(1807),
      Jk = Gk(1922),
      dk = Gk(1976),
      Zk = Gk(1913),
      jk = Gk(2005),
      Mk = Gk(9685),
      nk = Gk(9692),
      ek = Gk(7884),
      Xk = Gk(9720),
      Uk = Gk(1500),
      gk = Gk(1762),
      lk = Gk(1355),
      pk = Gk(932),
      qk = Gk(1291),
      Ck = Gk.n(qk),
      Rk = Gk(9736),
      Pk = Gk(5066),
      Lk = Gk(2214),
      ik = Gk(7187),
      Ik = Gk(9947),
      Tk = Gk(9732),
      vk = Gk(1322);
    const Sk = 40,
      uk = (0, Qk.memo)((function(kk) {
        let {
          name: mk,
          assets: Gk,
          picked: Qk,
          onPick: hk
        } = kk;
        const ck = (0, Rk.j)(mk) ? (0, Tk.k)(mk) : mk;
        return (0, vk.jsx)("button", {
          type: "button",
          className: Ck()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: Qk
          }),
          title: ck,
          "aria-label": ck,
          "aria-pressed": Qk,
          onClick: () => {
            hk(mk)
          },
          children: (0, vk.jsx)(Ik.d, {
            name: mk,
            assets: Gk
          })
        })
      }));

    function Dk(kk) {
      let {
        names: mk,
        assets: Gk,
        picked: Qk,
        onPick: hk
      } = kk;
      const ck = (0, ik.b)();
      return (0, vk.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (ck ? mk : mk.slice(0, Sk)).map((kk => (0, vk.jsx)(uk, {
          name: kk,
          assets: Gk,
          picked: kk === Qk,
          onPick: hk
        }, kk)))
      })
    }

    function ak(kk) {
      let {
        picked: mk,
        assets: Gk,
        onPick: hk
      } = kk;
      const {
        t: xk
      } = (0, ck.F)(), [Hk, Jk] = (0, Qk.useState)((() => (0, Rk.j)(mk) ? "symbols" : "items")), [dk, Zk] = (0, Qk.useState)(""), jk = (0, Tk.m)(dk), Mk = "" !== jk, {
        shown: nk,
        total: ek
      } = (0, Qk.useMemo)((() => (0, Tk.c)(Hk, jk)), [Hk, jk]), Xk = (0, Qk.useMemo)((() => [{
        value: "items",
        label: xk("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: xk("creatorMonetise:iconKind_symbols")
      }]), [xk]);
      return (0, vk.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, vk.jsx)(Lk.d, {
          className: "CreatorProductIconSearch",
          placeholderText: xk("creatorMonetise:iconSearch"),
          ariaLabel: xk("creatorMonetise:iconSearch"),
          onValueChange: Zk,
          enterKeyHint: "search",
          passEscape: !0
        }), !Mk && (0, vk.jsx)(Pk.d, {
          className: "CreatorProductIconKind",
          options: Xk,
          value: Hk,
          onChange: Jk,
          ariaLabel: xk("creatorMonetise:iconKindLabel")
        }), 0 === ek && (0, vk.jsx)("div", {
          className: "CreatorProductIconNote",
          children: xk("creatorMonetise:iconNone")
        }), (0, vk.jsx)(Dk, {
          names: nk,
          assets: Gk,
          picked: mk,
          onPick: hk
        }, Mk ? `search:${jk}` : Hk), nk.length < ek && (0, vk.jsx)("div", {
          className: "CreatorProductIconNote",
          children: xk(Mk ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: nk.length,
            total: ek.toLocaleString()
          })
        })]
      })
    }
    var wk = Gk(9729),
      Ek = Gk(7939),
      Yk = Gk(771),
      Ok = Gk(4156),
      Kk = Gk(5436),
      bk = Gk(5482);

    function tk(kk) {
      let {
        code: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)(), [hk, xk] = (0, bk.m)(), Jk = (0, Qk.useRef)(null), dk = Gk(hk ? "general:copied" : "general:copy");
      return (0, vk.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, vk.jsx)("pre", {
          ref: Jk,
          className: "CodeSnippetText",
          children: mk
        }), (0, vk.jsx)("button", {
          type: "button",
          className: Ck()("CodeSnippetCopy", {
            CodeSnippetCopied: hk
          }),
          title: dk,
          "aria-label": dk,
          onClick: () => {
            (0, Kk.g)(mk).then(xk, (kk => {
              console.error("Failed to copy a code snippet", kk), document.getSelection().selectAllChildren(Jk.current)
            }))
          },
          children: (0, vk.jsx)(Hk.c, {
            name: hk ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var Bk = Gk(9920);
    const Nk = {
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

    function Wk(kk, mk, Gk) {
      const Qk = JSON.stringify(mk),
        {
          promptMethod: hk,
          callback: ck,
          idParam: xk
        } = Nk[kk];
      return [`// ${Gk.prompt}`, `// ${hk}(playerId, ${Qk})`, "", ck, `\tif (${xk} === ${Qk}) {`, `\t\t// ${Gk.grant}`, "\t}", "}"].join("\n")
    }

    function Vk(kk) {
      let {
        kind: mk,
        sku: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ck.F)();
      return (0, vk.jsxs)(vk.Fragment, {
        children: [(0, vk.jsx)(tk, {
          code: Wk(mk, Gk, {
            prompt: Qk(`creatorMonetise:codePrompt_${mk}`),
            grant: Qk(`creatorMonetise:codeGrant_${mk}`)
          })
        }), (0, vk.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: Bk.h,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: kk => {
            (0, Ok.f)(kk, `${Yk.e}${Bk.h}`)
          },
          children: [Qk("creatorMonetise:codeExample"), (0, vk.jsx)(Hk.c, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var zk = Gk(9957),
      Ak = Gk(9954);

    function yk(kk) {
      let {
        kind: mk,
        product: Gk,
        statusAction: hk,
        form: xk,
        assets: Jk,
        skuFollowsName: dk,
        iconFollowsName: jk,
        showCode: Mk,
        problemOf: nk,
        update: ek,
        showProblem: Uk,
        onSkuTyped: gk,
        onPickIcon: lk
      } = kk;
      const {
        t: pk
      } = (0, ck.F)(), qk = (0, Qk.useRef)(null), Ck = null === Gk, Rk = "membership" === mk && null != (null === Gk || void 0 === Gk ? void 0 : Gk.live), Pk = nk("icon");
      return (0, vk.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== Gk && (0, vk.jsx)(zk.k, {
          product: Gk,
          action: hk
        }), (0, vk.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, vk.jsxs)(Zk.ab, {
            className: "CreatorProductEditorIcon",
            ariaLabel: pk("creatorMonetise:iconChange"),
            onClick: lk,
            children: [(0, vk.jsx)(Ik.d, {
              name: xk.icon,
              assets: Jk
            }), (0, vk.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, vk.jsx)(Hk.c, {
                name: "pen"
              })
            })]
          }), (0, vk.jsx)(Ek.f, {
            label: pk("creatorMonetise:nameLabel"),
            problem: nk("name"),
            children: (0, vk.jsx)(Lk.d, {
              className: "CreatorProductEditorInput",
              defaultValue: xk.name,
              maxLength: Xk.p,
              placeholderText: pk(`creatorMonetise:namePlaceholder_${mk}`),
              onValueChange: kk => {
                const Gk = jk ? {
                  icon: (0, wk.r)(mk, kk)
                } : {};
                if (!dk) return void ek({
                  name: kk,
                  ...Gk
                });
                const Qk = (0, wk.t)(kk);
                qk.current && (qk.current.value = Qk), ek({
                  name: kk,
                  ...Gk,
                  sku: Qk
                })
              },
              onBlur: () => {
                Uk("name")
              }
            })
          })]
        }), null !== Pk && (0, vk.jsx)(Ek.f, {
          problem: Pk
        }), (0, vk.jsx)(Ek.f, {
          label: pk(`creatorMonetise:descriptionLabel_${mk}`),
          caption: xk.description.length >= .75 * Xk.f ? `${xk.description.length} / ${Xk.f}` : void 0,
          problem: nk("description"),
          children: (0, vk.jsx)(Lk.d, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: xk.description,
            maxLength: Xk.f,
            placeholderText: pk(`creatorMonetise:descriptionPlaceholder_${mk}`),
            onValueChange: kk => {
              ek({
                description: kk
              })
            },
            onBlur: () => {
              Uk("description")
            }
          })
        }), (0, vk.jsx)(Fk, {
          kind: mk,
          price: xk.price,
          locked: Rk,
          problem: nk("price"),
          onChange: kk => {
            ek({
              price: kk
            })
          },
          onBlur: () => {
            Uk("price")
          }
        }), (0, vk.jsxs)(Ek.f, {
          label: pk("creatorMonetise:skuLabel"),
          caption: Ck ? pk("creatorMonetise:skuHint") : void 0,
          problem: nk("sku"),
          children: [Ck && (0, vk.jsx)(Lk.d, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: qk,
            defaultValue: xk.sku,
            maxLength: Xk.v,
            placeholderText: "membership" === mk ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: kk => {
              gk(), ek({
                sku: kk
              })
            },
            onBlur: () => {
              Uk("sku")
            }
          }), !Ck && (0, vk.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: xk.sku
          })]
        }), Mk && (0, vk.jsx)(Ek.f, {
          label: pk("creatorMonetise:codeLabel"),
          children: (0, vk.jsx)(Vk, {
            kind: mk,
            sku: xk.sku
          })
        })]
      })
    }

    function Fk(kk) {
      let {
        kind: mk,
        price: Gk,
        locked: Qk,
        problem: hk,
        onChange: xk,
        onBlur: Hk
      } = kk;
      const {
        t: Jk
      } = (0, ck.F)();
      return (0, vk.jsx)(Ek.f, {
        label: Jk(`creatorMonetise:priceLabel_${mk}`),
        caption: Jk(Qk ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${mk}`, wk.g),
        problem: hk,
        children: (0, vk.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, vk.jsx)(Ak.b, {
            kind: mk
          }), Qk && (0, vk.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: Gk
          }), !Qk && (0, vk.jsx)(Lk.d, {
            className: "CreatorProductEditorInput",
            defaultValue: Gk,
            inputMode: "numeric",
            maxLength: Xk.t[mk].max.toLocaleString("en").length + 1,
            ariaLabel: Jk(`creatorMonetise:priceLabel_${mk}`),
            onValueChange: xk,
            onBlur: Hk
          })]
        })
      })
    }
    var fk = Gk(9933),
      rk = Gk(9913),
      sk = Gk(9708);

    function km(kk) {
      let {
        kind: mk,
        game: Gk,
        product: hk,
        assets: xk,
        onSaved: Hk,
        close: Jk
      } = kk;
      const {
        t: dk
      } = (0, ck.F)(), {
        userContext: jk
      } = (0, lk.b)(), Mk = null === hk, [nk, ek] = (0, Qk.useState)((() => null === hk ? (0, wk.x)(mk) : (0, wk.d)(hk))), [Xk, Uk] = (0, Qk.useState)(new Set), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(!1), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Sk] = (0, Qk.useState)(!1), [uk, Dk] = (0, Qk.useState)(!1), [Ek, Yk] = (0, Qk.useState)(null);
      (0, Qk.useEffect)((() => {
        if (Mk) return (0, pk.h)((() => {
          (0, Tk.g)()
        }))
      }), [Mk]);
      const Ok = (0, wk.i)(mk, nk, Mk ? Gk.products : null),
        Kk = Object.keys(Ok).length > 0,
        bk = (0, wk.v)(hk, nk),
        tk = kk => {
          Yk(null), ek((mk => ({
            ...mk,
            ...kk
          })))
        },
        Bk = kk => {
          Hk(kk), Jk()
        },
        Nk = kk => {
          Dk(!0), Yk(null), (0, sk.l)(jk, {
            schematicId: Gk.schematicId,
            sku: nk.sku,
            kind: mk,
            listing: kk,
            ...null === hk ? {} : {
              expectedVersion: hk.version
            }
          }).then((Gk => {
            if ("saved" !== Gk.outcome) {
              if ("conflict" === Gk.outcome && null !== Gk.product) {
                if (Gk.product.kind === mk && (0, wk.w)(Gk.product, kk) && null === Gk.product.rejectionReason) return void Bk(Gk.product);
                Hk(Gk.product)
              }
              Yk((0, wk.u)(Gk, Mk)), Dk(!1)
            } else Bk(Gk.product)
          })).catch((kk => {
            console.error("Failed to save a creator product", kk), Yk({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), Dk(!1)
          }))
        },
        Wk = null === hk ? null : hk.live,
        Vk = null !== hk && null !== Wk && (null !== hk.draft || (0, rk.s)(hk)) && (0, vk.jsx)(Zk.ab, {
          className: "CreatorProductEditorBackToLive",
          disabled: uk,
          onClick: () => {
            Nk(Wk)
          },
          children: dk(null === hk.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        zk = kk => {
          Dk(!0), Yk(null), kk.then((kk => {
            const {
              product: mk,
              problemKey: Gk
            } = "deleted" in kk ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : kk;
            null !== Gk || null === mk ? (null !== mk && Hk(mk), Sk(!1), Yk({
              field: null,
              key: null !== Gk && void 0 !== Gk ? Gk : "creatorMonetise:saveFailed"
            }), Dk(!1)) : Bk(mk)
          }))
        },
        Ak = null !== Ek && null === Ek.field && (0, vk.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: dk(Ek.key, wk.g)
        }),
        Fk = null !== hk && (0, vk.jsxs)(vk.Fragment, {
          children: [Vk, (0, vk.jsx)(fk.b, {
            product: hk,
            disabled: uk,
            asDeveloper: !1,
            askStop: () => {
              Yk(null), Sk(!0)
            },
            act: zk
          })]
        }),
        km = `creatorMonetise:${Mk?"add":"edit"}Title_${mk}`;
      return Ik && null !== hk ? (0, vk.jsx)(fk.e, {
        product: hk,
        saving: uk,
        answer: Ak,
        act: zk,
        onKeep: () => {
          Sk(!1)
        }
      }) : (0, vk.jsxs)(gk.i, {
        close: Jk,
        className: "CreatorProductEditor",
        title: Rk ? "creatorMonetise:iconTitle" : km,
        padStartsOn: "content",
        confirm: Rk ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: bk || uk,
          loading: uk,
          onClick: () => {
            Kk ? Uk(new Set(Object.keys(Ok))) : Nk((0, wk.l)(nk))
          }
        },
        cancel: Rk ? {
          text: "general:back",
          onClick: () => {
            Pk(!1)
          }
        } : {
          text: "general:cancel",
          onClick: Jk
        },
        footer: Ak,
        children: [Rk && (0, vk.jsx)(ak, {
          picked: nk.icon,
          assets: xk,
          onPick: kk => {
            tk({
              icon: kk
            }), ik(!0), Pk(!1)
          }
        }), !Rk && (0, vk.jsx)(yk, {
          kind: mk,
          product: hk,
          statusAction: Fk,
          form: nk,
          assets: xk,
          skuFollowsName: Mk && !qk,
          iconFollowsName: Mk && !Lk,
          showCode: void 0 === Ok.sku,
          problemOf: kk => {
            if ((null === Ek || void 0 === Ek ? void 0 : Ek.field) === kk) return dk(Ek.key, wk.g);
            const mk = Xk.has(kk) ? Ok[kk] : void 0;
            return void 0 === mk ? null : dk(mk, wk.g)
          },
          update: tk,
          showProblem: kk => {
            Uk((mk => new Set([...mk, kk])))
          },
          onSkuTyped: () => {
            Ck(!0)
          },
          onPickIcon: () => {
            Pk(!0)
          }
        })]
      })
    }
    var mm = Gk(9930);
    const Gm = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function Qm(kk) {
      let {
        rD: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)();
      return (0, vk.jsxs)(Uk.c, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, vk.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: Gm.map(((kk, mk) => (0, vk.jsxs)("li", {
            children: [(0, vk.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: mk + 1
            }), Gk(`creatorMonetise:${kk}`)]
          }, kk)))
        }), (0, vk.jsxs)(Zk.k, {
          className: "CreatorProductEmptyAdd",
          onClick: mk,
          children: [(0, vk.jsx)(Hk.c, {
            name: "plus"
          }), Gk("creatorMonetise:add_product")]
        })]
      })
    }

    function hm(kk) {
      var mk;
      let {
        kind: Gk,
        game: hk,
        countBySku: xk,
        assets: Jk,
        canEdit: dk,
        isDeveloper: jk,
        onProduct: Mk,
        onDeleted: nk
      } = kk;
      const {
        t: ek
      } = (0, ck.F)(), [Uk, gk] = (0, Qk.useState)(void 0), lk = (0, Qk.useMemo)((() => (0, rk.D)(hk.products.filter((kk => kk.kind === Gk)))), [hk.products, Gk]), pk = lk.filter((kk => "approved" === kk.status || "pendingReview" === kk.status)).length >= Xk.h[Gk], qk = dk && "product" === Gk && 0 === lk.length, Ck = (0, Qk.useCallback)((kk => {
        gk(kk)
      }), []), Rk = (0, Qk.useCallback)((() => {
        gk(null)
      }), []), Pk = (0, Qk.useCallback)((() => {
        gk(void 0)
      }), []), Lk = void 0 === Uk || null === Uk ? null : null !== (mk = lk.find((kk => kk.sku === Uk))) && void 0 !== mk ? mk : null;
      return (0, vk.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, vk.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, vk.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, vk.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, vk.jsx)(Ak.b, {
                kind: Gk
              }), ek(`creatorMonetise:${Gk}sTitle`)]
            }), 0 === lk.length && (0, vk.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: ek(`creatorMonetise:${Gk}sBody`)
            }), "membership" === Gk && dk && (0, vk.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: ek("creatorMonetise:membershipsBarSoon")
            })]
          }), dk && !qk && (0, vk.jsxs)(Zk.d, {
            className: "CreatorProductListAdd",
            disabled: pk,
            onClick: Rk,
            children: [(0, vk.jsx)(Hk.c, {
              name: "plus"
            }), ek(`creatorMonetise:add_${Gk}`)]
          })]
        }), dk && pk && (0, vk.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: ek(`creatorMonetise:full_${Gk}`, {
            count: Xk.h[Gk]
          })
        }), 0 === lk.length && !dk && (0, vk.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: ek(`creatorMonetise:none_${Gk}`)
        }), qk && (0, vk.jsx)(Qm, {
          rD: Rk
        }), lk.length > 0 && (0, vk.jsx)("ul", {
          className: "CreatorProductRows",
          children: lk.map((kk => {
            var mk;
            return (0, vk.jsx)(mm.b, {
              product: kk,
              count: null === xk ? null : null !== (mk = xk.get(kk.sku)) && void 0 !== mk ? mk : 0,
              assets: Jk,
              isDeveloper: jk,
              onEdit: dk ? Ck : void 0,
              onProduct: Mk,
              onDeleted: nk
            }, kk.sku)
          }))
        }), void 0 !== Uk && (null === Uk || null !== Lk) && (0, vk.jsx)(km, {
          kind: Gk,
          game: hk,
          product: Lk,
          assets: Jk,
          onSaved: Mk,
          close: Pk
        })]
      })
    }
    var cm = Gk(439),
      xm = Gk(4204),
      Hm = Gk(9672);
    const Jm = [{
        id: "superGems",
        icon: (0, vk.jsx)(xm.g, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, vk.jsx)(Hk.c, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, vk.jsx)(xm.e, {})
      }],
      dm = [{
        id: "total",
        icon: (0, vk.jsx)(Hk.c, {
          name: "coins"
        }),
        lead: !0
      }, ...Hm.f];

    function Zm(kk) {
      let {
        label: mk,
        icon: Gk,
        value: Qk,
        lead: hk
      } = kk;
      return (0, vk.jsxs)(Uk.c, {
        level: 2,
        surface: "card",
        as: "li",
        className: Ck()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: hk
        }),
        children: [(0, vk.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [Gk, mk]
        }), (0, vk.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: Qk
        })]
      })
    }

    function jm(kk) {
      let {
        state: mk,
        hasApproved: Gk,
        earnings: Qk
      } = kk;
      const {
        t: hk
      } = (0, ck.F)(), xk = "loaded" === mk.status && (mk.data.superGems > 0 || mk.data.bySku.length > 0);
      return Gk || xk || "error" === mk.status ? (0, vk.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, vk.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, vk.jsx)(Hk.c, {
            name: "coins"
          }), hk("creatorMonetise:salesTitle")]
        }), (0, vk.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: Jm.map((kk => {
            let {
              id: Gk,
              icon: Qk,
              lead: ck
            } = kk;
            return (0, vk.jsx)(Zm, {
              label: hk(`creatorMonetise:sales_${Gk}`),
              icon: Qk,
              value: "loaded" === mk.status ? mk.data[Gk].toLocaleString() : "\u2026",
              lead: ck
            }, Gk)
          }))
        }), "error" === mk.status && (0, vk.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: hk("creatorMonetise:salesFailed")
        }), null !== Qk && (0, vk.jsxs)(vk.Fragment, {
          children: [(0, vk.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: dm.map((kk => {
              let {
                id: mk,
                icon: Gk,
                lead: ck
              } = kk;
              return (0, vk.jsx)(Zm, {
                label: hk(`creatorMonetise:earningsPerPlayer_${mk}`),
                icon: Gk,
                value: (0, Hm.g)(Qk[mk]),
                lead: ck
              }, mk)
            }))
          }), (0, vk.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: hk("creatorMonetise:earningsPerPlayerNote", {
              days: cm.nb
            })
          })]
        }), null === Qk && (0, vk.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: hk("creatorMonetise:earningsPerPlayerNone", {
            days: cm.nb
          })
        })]
      }) : null
    }
    const Mm = [];

    function nm(kk) {
      let {
        status: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)(), [xk, Jk] = (0, Qk.useState)(!1), dk = (0, ek.o)(mk, !0).canAccept && hk.e, nk = (0, vk.jsxs)(vk.Fragment, {
        children: [(0, vk.jsx)(Hk.c, {
          name: ek.n.icon
        }), Gk(ek.n.labelKey)]
      });
      return (0, vk.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, vk.jsx)("p", {
          children: Gk(null !== mk.agreement ? "creatorMonetise:reacceptLine" : ek.n.lineKey)
        }), dk && (0, vk.jsx)(Zk.k, {
          onClick: () => {
            Jk(!0)
          },
          children: nk
        }), !dk && (0, vk.jsx)(Zk.k, {
          to: jk.u.monetise,
          children: nk
        }), xk && (0, vk.jsx)(Mk.b, {
          close: () => {
            Jk(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function em(kk) {
      let {
        schematicId: mk,
        gameName: Gk,
        published: hk,
        earnings: dk,
        isOwner: Zk,
        isDeveloper: jk
      } = kk;
      const {
        t: Mk
      } = (0, ck.F)(), {
        state: nk,
        onProduct: ek,
        onDeleted: Xk
      } = (0, sk.m)(mk), Uk = (0, sk.s)(mk), gk = (0, Qk.useMemo)((() => "loaded" === Uk.status ? new Map(Uk.data.bySku.map((kk => {
        let {
          sku: mk,
          count: Gk
        } = kk;
        return [mk, Gk]
      }))) : null), [Uk]), lk = (0, xk.e)(), pk = "loaded" === nk.status ? nk.data.products : Mm, qk = (0, Qk.useMemo)((() => ({
        schematicId: mk,
        name: Gk,
        published: hk,
        products: pk
      })), [mk, Gk, hk, pk]);
      if ("loading" === nk.status) return (0, vk.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, vk.jsx)(Jk.b, {})
      });
      if ("error" === nk.status) return (0, vk.jsx)("div", {
        className: "StudioPageMessage",
        children: Mk("creatorMonetise:productsFailed")
      });
      const Ck = pk.some((kk => "approved" === kk.status)),
        Rk = jk && !Zk && pk.some((kk => (0, rk.p)(kk)));
      return (0, vk.jsxs)(vk.Fragment, {
        children: [Rk && (0, vk.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: Mk("creatorMonetise:devOnly")
        }), Ck && !hk && (0, vk.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, vk.jsx)(Hk.c, {
            name: "lock"
          }), Mk("creatorMonetise:gameUnpublished")]
        }), (0, vk.jsx)(jm, {
          state: Uk,
          hasApproved: Ck,
          earnings: dk
        }), (0, vk.jsx)(hm, {
          kind: "product",
          game: qk,
          countBySku: gk,
          assets: lk,
          canEdit: Zk,
          isDeveloper: jk,
          onProduct: ek,
          onDeleted: Xk
        }), (0, vk.jsx)(hm, {
          kind: "membership",
          game: qk,
          countBySku: gk,
          assets: lk,
          canEdit: Zk,
          isDeveloper: jk,
          onProduct: ek,
          onDeleted: Xk
        }), jk && !Zk && (0, vk.jsx)(Xm, {
          ownerDbId: nk.data.ownerDbId
        })]
      })
    }

    function Xm(kk) {
      let {
        ownerDbId: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)();
      return (0, vk.jsxs)(dk.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, Bk.c)(mk),
        children: [Gk("creatorMonetise:creatorDashboard"), (0, vk.jsx)(Hk.c, {
          name: "arrow-right"
        })]
      })
    }

    function Um(kk) {
      let {
        isDeveloper: mk,
        ...Gk
      } = kk;
      const {
        t: Qk
      } = (0, ck.F)(), hk = (0, ek.r)(void 0, {
        refresh: !0
      });
      if ("loading" === hk.kind) return (0, vk.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, vk.jsx)(Jk.b, {})
      });
      if ("error" === hk.kind) return (0, vk.jsx)("div", {
        className: "StudioPageMessage",
        children: Qk("creatorMonetise:failedToLoad")
      });
      const {
        tab: xk
      } = hk.status;
      return (0, vk.jsxs)(vk.Fragment, {
        children: ["monetiseManage" === xk && (0, vk.jsx)(em, {
          ...Gk,
          isOwner: !0,
          isDeveloper: mk
        }), "monetiseRevoked" === xk && (0, vk.jsx)(nk.c, {
          status: hk.status
        }), "monetiseOnboarding" === xk && (0, vk.jsx)(nm, {
          status: hk.status
        }), null === xk && (0, vk.jsx)("div", {
          className: "StudioPageMessage",
          children: Qk("creatorMonetise:notOpenYet")
        })]
      })
    }

    function gm(kk) {
      let {
        isOwner: mk,
        isDeveloper: Gk,
        ...Qk
      } = kk;
      return (0, vk.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [mk && (0, vk.jsx)(Um, {
          ...Qk,
          isDeveloper: Gk
        }), !mk && (0, vk.jsx)(em, {
          ...Qk,
          isOwner: !1,
          isDeveloper: Gk
        })]
      })
    }
  },
  9672: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      f: () => Zk,
      g: () => dk
    });
    var Qk = Gk(9661),
      hk = Gk(434),
      ck = Gk(1424),
      xk = Gk(4204),
      Hk = Gk(1770),
      Jk = Gk(1322);

    function dk(kk) {
      const mk = (0, Qk.b)(kk);
      return 0 === mk ? (0, hk.x)(Math.round(kk)) : kk.toLocaleString(void 0, {
        minimumFractionDigits: mk,
        maximumFractionDigits: mk
      })
    }
    const Zk = [{
      id: "superGems",
      icon: (0, Jk.jsx)(xk.g, {})
    }, {
      id: "memberCores",
      icon: (0, Jk.jsx)(xk.e, {})
    }];

    function jk(kk) {
      let {
        earnings: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)();
      return null === mk ? (0, Jk.jsx)("td", {
        children: "-"
      }) : (0, Jk.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Jk.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: dk(mk.total)
        }), (0, Jk.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: Zk.map((kk => {
            let {
              id: Qk,
              icon: hk
            } = kk;
            const ck = Gk(`creatorMonetise:earningsPerPlayer_${Qk}`),
              xk = dk(mk[Qk]);
            return (0, Jk.jsx)(Hk.h, {
              tooltipInner: ck,
              hoverOnly: !0,
              children: (0, Jk.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${ck}: ${xk}`,
                children: [hk, xk]
              })
            }, Qk)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);