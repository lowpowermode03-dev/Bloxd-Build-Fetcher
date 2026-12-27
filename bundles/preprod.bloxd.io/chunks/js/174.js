export const id = 174;
export const ids = [174];
export const modules = {
  44382: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => hf
    });
    QZ(8472), QZ(10169), QZ(10175);
    var aZ = QZ(74),
      sZ = QZ(1509),
      GZ = QZ(8399),
      pZ = QZ(1829),
      yZ = QZ(1923),
      rZ = QZ(1970),
      NZ = QZ(1909),
      gZ = QZ(1994),
      IZ = QZ(10207),
      CZ = QZ(10212),
      KZ = QZ(7784),
      vZ = QZ(10230),
      uZ = QZ(1581),
      qZ = QZ(1791),
      zZ = QZ(1422),
      hZ = QZ(944),
      oZ = QZ(1360),
      nZ = QZ.n(oZ),
      JZ = QZ(10249),
      cZ = QZ(5467),
      bZ = QZ(2253),
      AZ = QZ(7620),
      WZ = QZ(10429),
      SZ = QZ(10245),
      LZ = QZ(1395);
    const eZ = 40,
      MZ = (0, aZ.memo)((function(ZZ) {
        let {
          name: fZ,
          assets: QZ,
          picked: aZ,
          onPick: sZ
        } = ZZ;
        const GZ = (0, JZ.m)(fZ) ? (0, SZ.j)(fZ) : fZ;
        return (0, LZ.jsx)("button", {
          type: "button",
          className: nZ()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: aZ
          }),
          title: GZ,
          "aria-label": GZ,
          "aria-pressed": aZ,
          onClick: () => {
            sZ(fZ)
          },
          children: (0, LZ.jsx)(WZ.c, {
            name: fZ,
            assets: QZ
          })
        })
      }));

    function XZ(ZZ) {
      let {
        names: fZ,
        assets: QZ,
        picked: aZ,
        onPick: sZ
      } = ZZ;
      const GZ = (0, AZ.c)();
      return (0, LZ.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (GZ ? fZ : fZ.slice(0, eZ)).map((ZZ => (0, LZ.jsx)(MZ, {
          name: ZZ,
          assets: QZ,
          picked: ZZ === aZ,
          onPick: sZ
        }, ZZ)))
      })
    }

    function dZ(ZZ) {
      let {
        picked: fZ,
        assets: QZ,
        onPick: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, sZ.J)(), [yZ, rZ] = (0, aZ.useState)((() => (0, JZ.m)(fZ) ? "symbols" : "items")), [NZ, gZ] = (0, aZ.useState)(""), IZ = (0, SZ.m)(NZ), CZ = "" !== IZ, {
        shown: KZ,
        total: vZ
      } = (0, aZ.useMemo)((() => (0, SZ.d)(yZ, IZ)), [yZ, IZ]), uZ = (0, aZ.useMemo)((() => [{
        value: "items",
        label: pZ("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: pZ("creatorMonetise:iconKind_symbols")
      }]), [pZ]);
      return (0, LZ.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, LZ.jsx)(bZ.e, {
          className: "CreatorProductIconSearch",
          placeholderText: pZ("creatorMonetise:iconSearch"),
          ariaLabel: pZ("creatorMonetise:iconSearch"),
          onValueChange: gZ,
          enterKeyHint: "search",
          passEscape: !0
        }), !CZ && (0, LZ.jsx)(cZ.d, {
          className: "CreatorProductIconKind",
          options: uZ,
          value: yZ,
          onChange: rZ,
          ariaLabel: pZ("creatorMonetise:iconKindLabel")
        }), 0 === vZ && (0, LZ.jsx)("div", {
          className: "CreatorProductIconNote",
          children: pZ("creatorMonetise:iconNone")
        }), (0, LZ.jsx)(XZ, {
          names: KZ,
          assets: QZ,
          picked: fZ,
          onPick: GZ
        }, CZ ? `search:${IZ}` : yZ), KZ.length < vZ && (0, LZ.jsx)("div", {
          className: "CreatorProductIconNote",
          children: pZ(CZ ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: KZ.length,
            total: vZ.toLocaleString()
          })
        })]
      })
    }
    var EZ = QZ(10236),
      tZ = QZ(8504),
      iZ = QZ(767),
      HZ = QZ(4459),
      PZ = QZ(5822),
      UZ = QZ(5876);

    function kZ(ZZ) {
      let {
        code: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, sZ.J)(), [GZ, yZ] = (0, UZ.l)(), rZ = (0, aZ.useRef)(null), NZ = QZ(GZ ? "general:copied" : "general:copy");
      return (0, LZ.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, LZ.jsx)("pre", {
          ref: rZ,
          className: "CodeSnippetText",
          children: fZ
        }), (0, LZ.jsx)("button", {
          type: "button",
          className: nZ()("CodeSnippetCopy", {
            CodeSnippetCopied: GZ
          }),
          title: NZ,
          "aria-label": NZ,
          onClick: () => {
            (0, PZ.h)(fZ).then(yZ, (ZZ => {
              console.error("Failed to copy a code snippet", ZZ), document.getSelection().selectAllChildren(rZ.current)
            }))
          },
          children: (0, LZ.jsx)(pZ.d, {
            name: GZ ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var VZ = QZ(10172);
    const DZ = {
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

    function YZ(ZZ, fZ, QZ) {
      const aZ = JSON.stringify(fZ),
        {
          promptMethod: sZ,
          callback: GZ,
          idParam: pZ
        } = DZ[ZZ];
      return [`// ${QZ.prompt}`, `// ${sZ}(playerId, ${aZ})`, "", GZ, `\tif (${pZ} === ${aZ}) {`, `\t\t// ${QZ.grant}`, "\t}", "}"].join("\n")
    }

    function OZ(ZZ) {
      let {
        kind: fZ,
        sku: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, sZ.J)();
      return (0, LZ.jsxs)(LZ.Fragment, {
        children: [(0, LZ.jsx)(kZ, {
          code: YZ(fZ, QZ, {
            prompt: aZ(`creatorMonetise:codePrompt_${fZ}`),
            grant: aZ(`creatorMonetise:codeGrant_${fZ}`)
          })
        }), (0, LZ.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: VZ.j,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: ZZ => {
            (0, HZ.f)(ZZ, `${iZ.e}${VZ.j}`)
          },
          children: [aZ("creatorMonetise:codeExample"), (0, LZ.jsx)(pZ.d, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var FZ = QZ(10440),
      TZ = QZ(10415);

    function RZ(ZZ) {
      let {
        kind: fZ,
        product: QZ,
        statusAction: GZ,
        form: yZ,
        assets: rZ,
        skuFollowsName: gZ,
        iconFollowsName: IZ,
        showCode: CZ,
        problemOf: KZ,
        update: uZ,
        showProblem: qZ,
        onSkuTyped: zZ,
        onPickIcon: hZ
      } = ZZ;
      const {
        t: oZ
      } = (0, sZ.J)(), nZ = (0, aZ.useRef)(null), JZ = null === QZ, cZ = "membership" === fZ && null != (null === QZ || void 0 === QZ ? void 0 : QZ.live), AZ = KZ("icon");
      return (0, LZ.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== QZ && (0, LZ.jsx)(FZ.j, {
          product: QZ,
          action: GZ
        }), (0, LZ.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, LZ.jsxs)(NZ.U, {
            className: "CreatorProductEditorIcon",
            ariaLabel: oZ("creatorMonetise:iconChange"),
            onClick: hZ,
            children: [(0, LZ.jsx)(WZ.c, {
              name: yZ.icon,
              assets: rZ
            }), (0, LZ.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, LZ.jsx)(pZ.d, {
                name: "pen"
              })
            })]
          }), (0, LZ.jsx)(tZ.c, {
            label: oZ("creatorMonetise:nameLabel"),
            problem: KZ("name"),
            children: (0, LZ.jsx)(bZ.e, {
              className: "CreatorProductEditorInput",
              defaultValue: yZ.name,
              maxLength: vZ.p,
              placeholderText: oZ(`creatorMonetise:namePlaceholder_${fZ}`),
              onValueChange: ZZ => {
                const QZ = IZ ? {
                  icon: (0, EZ.r)(fZ, ZZ)
                } : {};
                if (!gZ) return void uZ({
                  name: ZZ,
                  ...QZ
                });
                const aZ = (0, EZ.t)(ZZ);
                nZ.current && (nZ.current.value = aZ), uZ({
                  name: ZZ,
                  ...QZ,
                  sku: aZ
                })
              },
              onBlur: () => {
                qZ("name")
              }
            })
          })]
        }), null !== AZ && (0, LZ.jsx)(tZ.c, {
          problem: AZ
        }), (0, LZ.jsx)(tZ.c, {
          label: oZ(`creatorMonetise:descriptionLabel_${fZ}`),
          caption: yZ.description.length >= .75 * vZ.h ? `${yZ.description.length} / ${vZ.h}` : void 0,
          problem: KZ("description"),
          children: (0, LZ.jsx)(bZ.e, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: yZ.description,
            maxLength: vZ.h,
            placeholderText: oZ(`creatorMonetise:descriptionPlaceholder_${fZ}`),
            onValueChange: ZZ => {
              uZ({
                description: ZZ
              })
            },
            onBlur: () => {
              qZ("description")
            }
          })
        }), (0, LZ.jsx)(mZ, {
          kind: fZ,
          price: yZ.price,
          locked: cZ,
          problem: KZ("price"),
          onChange: ZZ => {
            uZ({
              price: ZZ
            })
          },
          onBlur: () => {
            qZ("price")
          }
        }), (0, LZ.jsxs)(tZ.c, {
          label: oZ("creatorMonetise:skuLabel"),
          caption: JZ ? oZ("creatorMonetise:skuHint") : void 0,
          problem: KZ("sku"),
          children: [JZ && (0, LZ.jsx)(bZ.e, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: nZ,
            defaultValue: yZ.sku,
            maxLength: vZ.r,
            placeholderText: "membership" === fZ ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: ZZ => {
              zZ(), uZ({
                sku: ZZ
              })
            },
            onBlur: () => {
              qZ("sku")
            }
          }), !JZ && (0, LZ.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: yZ.sku
          })]
        }), CZ && (0, LZ.jsx)(tZ.c, {
          label: oZ("creatorMonetise:codeLabel"),
          children: (0, LZ.jsx)(OZ, {
            kind: fZ,
            sku: yZ.sku
          })
        })]
      })
    }

    function mZ(ZZ) {
      let {
        kind: fZ,
        price: QZ,
        locked: aZ,
        problem: GZ,
        onChange: pZ,
        onBlur: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, sZ.J)();
      return (0, LZ.jsx)(tZ.c, {
        label: rZ(`creatorMonetise:priceLabel_${fZ}`),
        caption: rZ(aZ ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${fZ}`, EZ.i),
        problem: GZ,
        children: (0, LZ.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, LZ.jsx)(TZ.b, {
            kind: fZ
          }), aZ && (0, LZ.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: QZ
          }), !aZ && (0, LZ.jsx)(bZ.e, {
            className: "CreatorProductEditorInput",
            defaultValue: QZ,
            inputMode: "numeric",
            maxLength: vZ.q[fZ].max.toLocaleString("en").length + 1,
            ariaLabel: rZ(`creatorMonetise:priceLabel_${fZ}`),
            onValueChange: pZ,
            onBlur: yZ
          })]
        })
      })
    }
    var lZ = QZ(10424),
      xZ = QZ(10409),
      wZ = QZ(10220);

    function jZ(ZZ) {
      let {
        kind: fZ,
        game: QZ,
        product: GZ,
        assets: pZ,
        onSaved: yZ,
        close: rZ
      } = ZZ;
      const {
        t: gZ
      } = (0, sZ.J)(), {
        userContext: IZ
      } = (0, zZ.d)(), CZ = null === GZ, [KZ, vZ] = (0, aZ.useState)((() => null === GZ ? (0, EZ.F)(fZ) : (0, EZ.e)(GZ))), [uZ, oZ] = (0, aZ.useState)(new Set), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), [AZ, WZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(!1), [XZ, tZ] = (0, aZ.useState)(!1), [iZ, HZ] = (0, aZ.useState)(null);
      (0, aZ.useEffect)((() => {
        if (CZ) return (0, hZ.i)((() => {
          (0, SZ.g)()
        }))
      }), [CZ]);
      const PZ = (0, EZ.l)(fZ, KZ, CZ ? QZ.products : null),
        UZ = Object.keys(PZ).length > 0,
        kZ = (0, EZ.A)(GZ, KZ),
        VZ = ZZ => {
          HZ(null), vZ((fZ => ({
            ...fZ,
            ...ZZ
          })))
        },
        DZ = ZZ => {
          yZ(ZZ), rZ()
        },
        YZ = ZZ => {
          tZ(!0), HZ(null), (0, wZ.p)(IZ, {
            schematicId: QZ.schematicId,
            sku: KZ.sku,
            kind: fZ,
            listing: ZZ,
            ...null === GZ ? {} : {
              expectedVersion: GZ.version
            }
          }).then((QZ => {
            if ("saved" !== QZ.outcome) {
              if ("conflict" === QZ.outcome && null !== QZ.product) {
                if (QZ.product.kind === fZ && (0, EZ.C)(QZ.product, ZZ) && null === QZ.product.rejectionReason) return void DZ(QZ.product);
                yZ(QZ.product)
              }
              HZ((0, EZ.w)(QZ, CZ)), tZ(!1)
            } else DZ(QZ.product)
          })).catch((ZZ => {
            console.error("Failed to save a creator product", ZZ), HZ({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), tZ(!1)
          }))
        },
        OZ = null === GZ ? null : GZ.live,
        FZ = null !== GZ && null !== OZ && (null !== GZ.draft || (0, xZ.p)(GZ)) && (0, LZ.jsx)(NZ.U, {
          className: "CreatorProductEditorBackToLive",
          disabled: XZ,
          onClick: () => {
            YZ(OZ)
          },
          children: gZ(null === GZ.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        TZ = ZZ => {
          tZ(!0), HZ(null), ZZ.then((ZZ => {
            const {
              product: fZ,
              problemKey: QZ
            } = "deleted" in ZZ ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : ZZ;
            null !== QZ || null === fZ ? (null !== fZ && yZ(fZ), MZ(!1), HZ({
              field: null,
              key: null !== QZ && void 0 !== QZ ? QZ : "creatorMonetise:saveFailed"
            }), tZ(!1)) : DZ(fZ)
          }))
        },
        mZ = null !== iZ && null === iZ.field && (0, LZ.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: gZ(iZ.key, EZ.i)
        }),
        jZ = null !== GZ && (0, LZ.jsxs)(LZ.Fragment, {
          children: [FZ, (0, LZ.jsx)(lZ.e, {
            product: GZ,
            disabled: XZ,
            asDeveloper: !1,
            askStop: () => {
              HZ(null), MZ(!0)
            },
            act: TZ
          })]
        }),
        BZ = `creatorMonetise:${CZ?"add":"edit"}Title_${fZ}`;
      return eZ && null !== GZ ? (0, LZ.jsx)(lZ.h, {
        product: GZ,
        saving: XZ,
        answer: mZ,
        act: TZ,
        onKeep: () => {
          MZ(!1)
        }
      }) : (0, LZ.jsxs)(qZ.f, {
        close: rZ,
        className: "CreatorProductEditor",
        title: cZ ? "creatorMonetise:iconTitle" : BZ,
        padStartsOn: "content",
        confirm: cZ ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: kZ || XZ,
          loading: XZ,
          onClick: () => {
            UZ ? oZ(new Set(Object.keys(PZ))) : YZ((0, EZ.n)(KZ))
          }
        },
        cancel: cZ ? {
          text: "general:back",
          onClick: () => {
            bZ(!1)
          }
        } : {
          text: "general:cancel",
          onClick: rZ
        },
        footer: mZ,
        children: [cZ && (0, LZ.jsx)(dZ, {
          picked: KZ.icon,
          assets: pZ,
          onPick: ZZ => {
            VZ({
              icon: ZZ
            }), WZ(!0), bZ(!1)
          }
        }), !cZ && (0, LZ.jsx)(RZ, {
          kind: fZ,
          product: GZ,
          statusAction: jZ,
          form: KZ,
          assets: pZ,
          skuFollowsName: CZ && !nZ,
          iconFollowsName: CZ && !AZ,
          showCode: void 0 === PZ.sku,
          problemOf: ZZ => {
            if ((null === iZ || void 0 === iZ ? void 0 : iZ.field) === ZZ) return gZ(iZ.key, EZ.i);
            const fZ = uZ.has(ZZ) ? PZ[ZZ] : void 0;
            return void 0 === fZ ? null : gZ(fZ, EZ.i)
          },
          update: VZ,
          showProblem: ZZ => {
            oZ((fZ => new Set([...fZ, ZZ])))
          },
          onSkuTyped: () => {
            JZ(!0)
          },
          onPickIcon: () => {
            bZ(!0)
          }
        })]
      })
    }
    var BZ = QZ(10165),
      Zf = QZ(10411);
    const ff = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function Qf(ZZ) {
      let {
        qP: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, sZ.J)(), aZ = (0, BZ.k)();
      return (0, LZ.jsxs)(uZ.d, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, LZ.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: ff.map(((ZZ, fZ) => (0, LZ.jsxs)("li", {
            children: [(0, LZ.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: fZ + 1
            }), QZ(`creatorMonetise:${ZZ}`)]
          }, ZZ)))
        }), (0, LZ.jsxs)(NZ.k, {
          className: "CreatorProductEmptyAdd",
          disabled: aZ,
          onClick: aZ ? void 0 : fZ,
          children: [(0, LZ.jsx)(pZ.d, {
            name: "plus"
          }), QZ("creatorMonetise:add_product")]
        })]
      })
    }

    function af(ZZ) {
      var fZ;
      let {
        kind: QZ,
        game: GZ,
        countBySku: yZ,
        assets: rZ,
        canEdit: gZ,
        isDeveloper: IZ,
        onProduct: CZ,
        onDeleted: KZ
      } = ZZ;
      const {
        t: uZ
      } = (0, sZ.J)(), qZ = (0, BZ.k)(), [zZ, hZ] = (0, aZ.useState)(void 0), oZ = (0, aZ.useMemo)((() => (0, xZ.A)(GZ.products.filter((ZZ => ZZ.kind === QZ)))), [GZ.products, QZ]), nZ = oZ.filter((ZZ => "approved" === ZZ.status || "pendingReview" === ZZ.status)).length >= vZ.k[QZ], JZ = gZ && "product" === QZ && 0 === oZ.length, cZ = (0, aZ.useCallback)((ZZ => {
        hZ(ZZ)
      }), []), bZ = (0, aZ.useCallback)((() => {
        hZ(null)
      }), []), AZ = (0, aZ.useCallback)((() => {
        hZ(void 0)
      }), []), WZ = void 0 === zZ || null === zZ ? null : null !== (fZ = oZ.find((ZZ => ZZ.sku === zZ))) && void 0 !== fZ ? fZ : null;
      return (0, LZ.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, LZ.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, LZ.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, LZ.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, LZ.jsx)(TZ.b, {
                kind: QZ
              }), uZ(`creatorMonetise:${QZ}sTitle`)]
            }), 0 === oZ.length && (0, LZ.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: uZ(`creatorMonetise:${QZ}sBody`)
            })]
          }), gZ && !JZ && (0, LZ.jsxs)(NZ.d, {
            className: "CreatorProductListAdd",
            disabled: nZ || qZ,
            onClick: qZ ? void 0 : bZ,
            children: [(0, LZ.jsx)(pZ.d, {
              name: "plus"
            }), uZ(`creatorMonetise:add_${QZ}`)]
          })]
        }), gZ && nZ && (0, LZ.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: uZ(`creatorMonetise:full_${QZ}`, {
            count: vZ.k[QZ]
          })
        }), 0 === oZ.length && !gZ && (0, LZ.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: uZ(`creatorMonetise:none_${QZ}`)
        }), JZ && (0, LZ.jsx)(Qf, {
          qP: bZ
        }), oZ.length > 0 && (0, LZ.jsx)("ul", {
          className: "CreatorProductRows",
          children: oZ.map((ZZ => {
            var fZ;
            return (0, LZ.jsx)(Zf.c, {
              product: ZZ,
              count: null === yZ ? null : null !== (fZ = yZ.get(ZZ.sku)) && void 0 !== fZ ? fZ : 0,
              assets: rZ,
              isDeveloper: IZ,
              onEdit: gZ ? cZ : void 0,
              onProduct: CZ,
              onDeleted: KZ
            }, ZZ.sku)
          }))
        }), void 0 !== zZ && (null === zZ || null !== WZ) && (0, LZ.jsx)(jZ, {
          kind: QZ,
          game: GZ,
          product: WZ,
          assets: rZ,
          onSaved: CZ,
          close: AZ
        })]
      })
    }
    var sf = QZ(481),
      Gf = QZ(4513),
      pf = QZ(10191);
    const yf = [{
        id: "superGems",
        icon: (0, LZ.jsx)(Gf.g, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, LZ.jsx)(pZ.d, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, LZ.jsx)(Gf.e, {})
      }],
      rf = [{
        id: "total",
        icon: (0, LZ.jsx)(pZ.d, {
          name: "coins"
        }),
        lead: !0
      }, ...pf.d];

    function Nf(ZZ) {
      let {
        label: fZ,
        icon: QZ,
        value: aZ,
        lead: sZ
      } = ZZ;
      return (0, LZ.jsxs)(uZ.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: nZ()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: sZ
        }),
        children: [(0, LZ.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [QZ, fZ]
        }), (0, LZ.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: aZ
        })]
      })
    }

    function gf(ZZ) {
      let {
        state: fZ,
        hasApproved: QZ,
        earnings: aZ
      } = ZZ;
      const {
        t: GZ
      } = (0, sZ.J)(), yZ = "loaded" === fZ.status && (fZ.data.superGems > 0 || fZ.data.bySku.length > 0);
      return QZ || yZ || "error" === fZ.status ? (0, LZ.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, LZ.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, LZ.jsx)(pZ.d, {
            name: "coins"
          }), GZ("creatorMonetise:salesTitle")]
        }), (0, LZ.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: yf.map((ZZ => {
            let {
              id: QZ,
              icon: aZ,
              lead: sZ
            } = ZZ;
            return (0, LZ.jsx)(Nf, {
              label: GZ(`creatorMonetise:sales_${QZ}`),
              icon: aZ,
              value: "loaded" === fZ.status ? fZ.data[QZ].toLocaleString() : "\u2026",
              lead: sZ
            }, QZ)
          }))
        }), "error" === fZ.status && (0, LZ.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: GZ("creatorMonetise:salesFailed")
        }), null !== aZ && (0, LZ.jsxs)(LZ.Fragment, {
          children: [(0, LZ.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: rf.map((ZZ => {
              let {
                id: fZ,
                icon: QZ,
                lead: sZ
              } = ZZ;
              return (0, LZ.jsx)(Nf, {
                label: GZ(`creatorMonetise:earningsPerPlayer_${fZ}`),
                icon: QZ,
                value: (0, pf.h)(aZ[fZ]),
                lead: sZ
              }, fZ)
            }))
          }), (0, LZ.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: GZ("creatorMonetise:earningsPerPlayerNote", {
              days: sf.lb
            })
          })]
        }), null === aZ && (0, LZ.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: GZ("creatorMonetise:earningsPerPlayerNone", {
            days: sf.lb
          })
        })]
      }) : null
    }
    const If = [];

    function Cf(ZZ) {
      let {
        status: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, sZ.J)(), [GZ, yZ] = (0, aZ.useState)(!1), rZ = (0, BZ.k)(), CZ = (0, KZ.x)(fZ, !rZ).canAccept, vZ = (0, LZ.jsxs)(LZ.Fragment, {
        children: [(0, LZ.jsx)(pZ.d, {
          name: KZ.u.icon
        }), QZ(KZ.u.labelKey)]
      });
      return (0, LZ.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, LZ.jsx)("p", {
          children: QZ(null !== fZ.agreement ? "creatorMonetise:reacceptLine" : KZ.u.lineKey)
        }), CZ && (0, LZ.jsx)(NZ.k, {
          onClick: () => {
            yZ(!0)
          },
          children: vZ
        }), !CZ && !rZ && (0, LZ.jsx)(NZ.k, {
          to: gZ.A.monetise,
          children: vZ
        }), rZ && (0, LZ.jsx)(NZ.k, {
          disabled: !0,
          children: vZ
        }), GZ && (0, LZ.jsx)(IZ.d, {
          close: () => {
            yZ(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function Kf(ZZ) {
      let {
        schematicId: fZ,
        gameName: QZ,
        published: rZ,
        earnings: NZ,
        isOwner: gZ,
        isDeveloper: IZ,
        load: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, sZ.J)(), {
        state: vZ,
        onProduct: uZ,
        onDeleted: qZ
      } = CZ, zZ = (0, wZ.A)(fZ), hZ = (0, aZ.useMemo)((() => "loaded" === zZ.status ? new Map(zZ.data.bySku.map((ZZ => {
        let {
          sku: fZ,
          count: QZ
        } = ZZ;
        return [fZ, QZ]
      }))) : null), [zZ]), oZ = (0, GZ.d)(), nZ = "loaded" === vZ.status ? vZ.data.products : If, JZ = (0, aZ.useMemo)((() => ({
        schematicId: fZ,
        name: QZ,
        published: rZ,
        products: nZ
      })), [fZ, QZ, rZ, nZ]);
      if ("loading" === vZ.status) return (0, LZ.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, LZ.jsx)(yZ.d, {})
      });
      if ("error" === vZ.status) return (0, LZ.jsx)("div", {
        className: "StudioPageMessage",
        children: KZ("creatorMonetise:productsFailed")
      });
      const cZ = nZ.some((ZZ => "approved" === ZZ.status)),
        bZ = IZ && !gZ && nZ.some((ZZ => (0, xZ.l)(ZZ)));
      return (0, LZ.jsxs)(LZ.Fragment, {
        children: [bZ && (0, LZ.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: KZ("creatorMonetise:devOnly")
        }), cZ && !rZ && (0, LZ.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, LZ.jsx)(pZ.d, {
            name: "lock"
          }), KZ("creatorMonetise:gameUnpublished")]
        }), (0, LZ.jsx)(gf, {
          state: zZ,
          hasApproved: cZ,
          earnings: NZ
        }), (0, LZ.jsx)(af, {
          kind: "product",
          game: JZ,
          countBySku: hZ,
          assets: oZ,
          canEdit: gZ,
          isDeveloper: IZ,
          onProduct: uZ,
          onDeleted: qZ
        }), (0, LZ.jsx)(af, {
          kind: "membership",
          game: JZ,
          countBySku: hZ,
          assets: oZ,
          canEdit: gZ,
          isDeveloper: IZ,
          onProduct: uZ,
          onDeleted: qZ
        }), IZ && !gZ && (0, LZ.jsxs)("div", {
          className: "StudioGameMonetiseCreatorLinks",
          children: [(0, LZ.jsx)(vf, {
            ownerDbId: vZ.data.ownerDbId
          }), (0, LZ.jsx)(BZ.f, {
            to: (0, VZ.g)(fZ, !0)
          })]
        })]
      })
    }

    function vf(ZZ) {
      let {
        ownerDbId: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, sZ.J)();
      return (0, LZ.jsxs)(rZ.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, VZ.e)(fZ),
        children: [QZ("creatorMonetise:creatorDashboard"), (0, LZ.jsx)(pZ.d, {
          name: "arrow-right"
        })]
      })
    }

    function uf(ZZ) {
      return (0, LZ.jsx)(Kf, {
        ...ZZ,
        load: (0, wZ.r)(ZZ.schematicId)
      })
    }

    function qf(ZZ) {
      let {
        isDeveloper: fZ,
        viewed: QZ,
        ...aZ
      } = ZZ;
      const {
        t: GZ
      } = (0, sZ.J)(), pZ = (0, KZ.A)(null === QZ || void 0 === QZ ? void 0 : QZ.owner, {
        refresh: !0
      });
      if ("loading" === pZ.kind) return (0, LZ.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, LZ.jsx)(yZ.d, {})
      });
      if ("error" === pZ.kind) return (0, LZ.jsx)("div", {
        className: "StudioPageMessage",
        children: GZ("creatorMonetise:failedToLoad")
      });
      const {
        tab: rZ
      } = pZ.status;
      return (0, LZ.jsxs)(LZ.Fragment, {
        children: ["monetiseManage" === rZ && void 0 === QZ && (0, LZ.jsx)(uf, {
          ...aZ,
          isOwner: !0,
          isDeveloper: fZ
        }), "monetiseManage" === rZ && void 0 !== QZ && (0, LZ.jsx)(Kf, {
          ...aZ,
          isOwner: !0,
          isDeveloper: fZ,
          load: QZ.load
        }), "monetiseRevoked" === rZ && (0, LZ.jsx)(CZ.d, {
          status: pZ.status
        }), "monetiseOnboarding" === rZ && (0, LZ.jsx)(Cf, {
          status: pZ.status
        })]
      })
    }

    function zf(ZZ) {
      let {
        onOwnerKnown: fZ,
        ...QZ
      } = ZZ;
      const {
        t: GZ
      } = (0, sZ.J)(), pZ = (0, wZ.r)(QZ.schematicId), rZ = "loaded" === pZ.state.status ? pZ.state.data.ownerDbId : null;
      return (0, aZ.useEffect)((() => {
        null !== rZ && (null === fZ || void 0 === fZ || fZ(rZ))
      }), [rZ, fZ]), "loading" === pZ.state.status ? (0, LZ.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, LZ.jsx)(yZ.d, {})
      }) : "error" === pZ.state.status ? (0, LZ.jsx)("div", {
        className: "StudioPageMessage",
        children: GZ("creatorMonetise:productsFailed")
      }) : (0, LZ.jsx)(qf, {
        ...QZ,
        isDeveloper: !1,
        viewed: {
          owner: pZ.state.data.ownerDbId,
          load: pZ
        }
      })
    }

    function hf(ZZ) {
      let {
        isOwner: fZ,
        isDeveloper: QZ,
        onOwnerKnown: aZ,
        ...sZ
      } = ZZ;
      const GZ = (0, BZ.k)();
      return (0, LZ.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [GZ && (0, LZ.jsx)(zf, {
          ...sZ,
          onOwnerKnown: aZ
        }), !GZ && fZ && (0, LZ.jsx)(qf, {
          ...sZ,
          isDeveloper: QZ
        }), !GZ && !fZ && (0, LZ.jsx)(uf, {
          ...sZ,
          isOwner: !1,
          isDeveloper: QZ
        })]
      })
    }
  },
  10191: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      d: () => gZ,
      h: () => NZ
    });
    var aZ = QZ(10180),
      sZ = QZ(746),
      GZ = QZ(1509),
      pZ = QZ(4513),
      yZ = QZ(1794),
      rZ = QZ(1395);

    function NZ(ZZ) {
      const fZ = (0, aZ.d)(ZZ);
      return 0 === fZ ? (0, sZ.M)(Math.round(ZZ)) : ZZ.toLocaleString(void 0, {
        minimumFractionDigits: fZ,
        maximumFractionDigits: fZ
      })
    }
    const gZ = [{
      id: "superGems",
      icon: (0, rZ.jsx)(pZ.g, {})
    }, {
      id: "memberCores",
      icon: (0, rZ.jsx)(pZ.e, {})
    }];

    function IZ(ZZ) {
      let {
        earnings: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)();
      return null === fZ ? (0, rZ.jsx)("td", {
        children: "-"
      }) : (0, rZ.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, rZ.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: NZ(fZ.total)
        }), (0, rZ.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: gZ.map((ZZ => {
            let {
              id: aZ,
              icon: sZ
            } = ZZ;
            const GZ = QZ(`creatorMonetise:earningsPerPlayer_${aZ}`),
              pZ = NZ(fZ[aZ]);
            return (0, rZ.jsx)(yZ.h, {
              tooltipInner: GZ,
              hoverOnly: !0,
              children: (0, rZ.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${GZ}: ${pZ}`,
                children: [sZ, pZ]
              })
            }, aZ)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);