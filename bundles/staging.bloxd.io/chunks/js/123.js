export const id = 123;
export const ids = [123];
export const modules = {
  9657: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE
    });
    XE(9659);
    var uE = XE(1530),
      OE = XE(2317),
      pE = XE(1412);
    const lE = "help@bloxd.io";

    function UE(EE, mE, XE) {
      return "deletionPending" === XE.reason ? EE("creatorMonetise:heldDeletionPending") : null === XE.until ? EE("creatorMonetise:heldBanned") : EE("creatorMonetise:heldBannedUntil", {
        date: (0, uE.e)(mE, "creatorMonetise:heldBannedUntil", XE.until, {
          dateStyle: "medium"
        })
      })
    }

    function DE(EE) {
      let {
        status: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: DE
      } = (0, uE.F)();
      if (null === mE.revokedAt && null !== mE.hold) return (0, pE.jsx)("div", {
        className: "StudioPageMessage",
        children: UE(XE, DE.code, mE.hold)
      });
      null === mE.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", mE.dbId);
      const [qE, CE] = (0, OE.e)(XE, "creatorMonetise:revokedLine", "email");
      return (0, pE.jsxs)("div", {
        className: "StudioPageMessage",
        children: [qE, (0, pE.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${lE}`,
          children: lE
        }), CE]
      })
    }
  },
  9868: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE
    });
    var uE = XE(86),
      OE = XE(9682),
      pE = XE(1897),
      lE = XE(2799),
      UE = XE(1412);
    const DE = (0, uE.memo)((function(EE) {
      var mE;
      let {
        name: XE,
        assets: DE
      } = EE;
      const qE = (0, OE.k)(XE),
        CE = qE ? null : null !== (mE = null === DE || void 0 === DE ? void 0 : DE.getItemIconUrl(XE)) && void 0 !== mE ? mE : null,
        IE = (0, OE.f)(XE),
        [cE, LE] = (0, uE.useState)(null),
        ME = null !== CE && CE !== cE ? CE : null,
        eE = () => {
          console.warn(`Creator product icon: could not load ${XE}'s texture`), LE(ME)
        };
      return (0, UE.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [qE && (0, UE.jsx)(pE.d, {
          name: XE
        }), null !== ME && null !== IE && (0, UE.jsx)(lE.d, {
          url: ME,
          colour: `rgb(${IE.join(", ")})`,
          alt: "",
          onError: eE
        }), null !== ME && null === IE && (0, UE.jsx)("img", {
          src: ME,
          alt: "",
          loading: "lazy",
          onError: eE
        })]
      })
    }))
  },
  9876: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      d: () => lE
    });
    var uE = XE(4216),
      OE = XE(1412);

    function pE(EE) {
      let {
        kind: mE
      } = EE;
      return "product" === mE ? (0, OE.jsx)(uE.g, {}) : (0, OE.jsx)(uE.d, {})
    }

    function lE(EE) {
      let {
        kind: mE,
        price: XE
      } = EE;
      return (0, OE.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, OE.jsx)(pE, {
          kind: mE
        }), XE.toLocaleString()]
      })
    }
  },
  9855: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => yE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(9674),
      UE = XE(1530),
      DE = XE(1897),
      qE = XE(1607),
      CE = XE(1991),
      IE = XE(1441),
      cE = XE(9858),
      LE = XE(9868),
      ME = XE(9876),
      eE = XE(9884),
      AE = XE(9866),
      PE = XE(9888),
      oE = XE(1412);

    function JE(EE) {
      var mE;
      let {
        listing: XE,
        sku: uE
      } = EE;
      const {
        t: OE
      } = (0, UE.F)();
      return (0, oE.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, oE.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (mE = null === XE || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : uE
        }), null !== XE && "" !== XE.description && (0, oE.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: XE.description
        }), (0, oE.jsx)("div", {
          className: "CreatorProductRowSku",
          children: OE("creatorMonetise:skuShort", {
            sku: uE
          })
        })]
      })
    }

    function TE(EE) {
      let {
        product: mE,
        assets: XE,
        withSaleActions: uE,
        onProduct: OE
      } = EE;
      const {
        t: qE
      } = (0, UE.F)(), {
        userContext: eE
      } = (0, IE.d)(), [TE, yE] = (0, pE.useState)(!1), [bE, HE] = (0, pE.useState)(!1);
      if (!(0, PE.f)(mE, uE)) return null;
      const hE = uE && (0, PE.b)(mE),
        jE = (0, lE.c)(mE),
        zE = EE => {
          yE(!0), EE.then((EE => {
            let {
              product: mE,
              problemKey: XE
            } = EE;
            yE(!1), null !== mE && OE(mE), null !== XE && (0, AE.b)(XE)
          }))
        };
      return (0, oE.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== mE.draft && null !== mE.live && (0, oE.jsxs)("div", {
          className: "CreatorProductDevChange",
          children: [(0, oE.jsx)("span", {
            className: "CreatorProductDevChangeLabel",
            children: qE("creatorMonetise:devChange")
          }), (0, oE.jsx)(LE.c, {
            name: mE.draft.icon,
            assets: XE
          }), (0, oE.jsx)(JE, {
            listing: mE.draft,
            sku: mE.sku
          }), (0, oE.jsx)(ME.d, {
            kind: mE.kind,
            price: mE.draft.price
          })]
        }), jE && (0, oE.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, oE.jsxs)(CE.o, {
            loading: TE,
            disabled: bE,
            onClick: () => {
              zE((0, AE.q)(eE, mE, "approve"))
            },
            children: [(0, oE.jsx)(DE.d, {
              name: "check"
            }), qE("creatorMonetise:approve")]
          }), (0, oE.jsxs)(CE.P, {
            disabled: TE || bE,
            onClick: () => {
              HE(!0), (0, AE.f)(mE).then((EE => {
                HE(!1), null !== EE && zE((0, AE.q)(eE, mE, "reject", EE))
              }))
            },
            children: [(0, oE.jsx)(DE.d, {
              name: "xmark"
            }), qE("creatorMonetise:reject")]
          })]
        }), hE && (0, oE.jsx)(cE.e, {
          product: mE,
          disabled: TE || bE,
          asDeveloper: !0,
          askStop: () => {
            HE(!0), (0, AE.j)(mE).then((EE => {
              HE(!1), EE && zE((0, AE.r)(eE, mE, !1))
            }))
          },
          act: zE
        })]
      })
    }
    const yE = (0, pE.memo)((function(EE) {
      var mE;
      let {
        product: XE,
        assets: uE,
        isDeveloper: pE,
        onEdit: IE,
        onProduct: cE,
        inReviewQueue: AE = !1
      } = EE;
      const {
        t: PE
      } = (0, UE.F)(), yE = null !== (mE = XE.live) && void 0 !== mE ? mE : XE.draft;
      return (0, oE.jsxs)(qE.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: OE()("CreatorProductRow", {
          CreatorProductRowReviewing: pE && (0, lE.c)(XE)
        }),
        children: [(0, oE.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== yE && (0, oE.jsx)(LE.c, {
            name: yE.icon,
            assets: uE
          }), (0, oE.jsx)(JE, {
            listing: yE,
            sku: XE.sku
          }), (0, oE.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [null !== yE && (0, oE.jsx)(ME.d, {
              kind: XE.kind,
              price: yE.price
            }), (0, oE.jsx)(eE.e, {
              product: XE,
              inReviewQueue: AE
            })]
          }), void 0 !== IE && (0, oE.jsxs)(CE.V, {
            className: "CreatorProductRowEdit",
            onClick: () => {
              IE(XE.sku)
            },
            children: [(0, oE.jsx)(DE.d, {
              name: "pen"
            }), PE("general:edit")]
          })]
        }), (0, oE.jsx)(eE.g, {
          product: XE
        }), pE && (0, oE.jsx)(TE, {
          product: XE,
          assets: uE,
          withSaleActions: !AE && (void 0 === IE || XE.disabledByDeveloper),
          onProduct: cE
        })]
      })
    }))
  },
  9858: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qE,
      h: () => CE
    });
    var uE = XE(1530),
      OE = XE(1859),
      pE = XE(1991),
      lE = XE(1441),
      UE = XE(9866),
      DE = XE(1412);

    function qE(EE) {
      let {
        product: mE,
        disabled: XE,
        asDeveloper: OE,
        askStop: qE,
        act: CE
      } = EE;
      const {
        t: IE
      } = (0, uE.F)(), {
        userContext: cE
      } = (0, lE.d)(), LE = "disabled" === mE.status && !mE.disabledByDeveloper;
      return (0, DE.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === mE.status && (0, DE.jsx)(pE.Q, {
          disabled: XE,
          padDestructive: !0,
          onClick: qE,
          children: IE("creatorMonetise:stop")
        }), "disabled" === mE.status && (OE || LE) && (0, DE.jsx)(pE.f, {
          disabled: XE,
          onClick: () => {
            CE((0, UE.r)(cE, mE, !0))
          },
          children: IE("creatorMonetise:sellAgain")
        }), OE && LE && (0, DE.jsx)(pE.Q, {
          disabled: XE,
          padDestructive: !0,
          onClick: () => {
            CE((0, UE.r)(cE, mE, !1))
          },
          children: IE("creatorMonetise:lockOffSale")
        })]
      })
    }

    function CE(EE) {
      let {
        product: mE,
        saving: XE,
        answer: uE,
        act: pE,
        onKeep: qE
      } = EE;
      const {
        userContext: CE
      } = (0, lE.d)(), {
        confirmText: IE,
        cancelText: cE,
        ...LE
      } = (0, UE.n)(mE);
      return (0, DE.jsx)(OE.i, {
        close: qE,
        disablePressBackgroundToClose: XE,
        className: "CreatorProductEditorStop",
        ...LE,
        confirm: {
          text: IE,
          loading: XE,
          onClick: () => {
            pE((0, UE.r)(CE, mE, !1))
          }
        },
        cancel: {
          text: cE,
          disabled: XE,
          onClick: qE
        },
        footer: uE
      })
    }
  },
  9884: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qE,
      g: () => IE,
      i: () => cE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1530),
      lE = XE(9888),
      UE = XE(9876),
      DE = XE(1412);

    function qE(EE) {
      let {
        product: mE,
        inReviewQueue: XE
      } = EE;
      const {
        t: uE
      } = (0, pE.F)();
      return (0, DE.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, lE.c)(mE, XE).map((EE => (0, DE.jsx)("span", {
          className: OE()("CreatorProductBadge", `CreatorProductBadge_${EE}`),
          children: uE(`creatorMonetise:badge_${EE}`)
        }, EE)))
      })
    }

    function CE(EE) {
      return "approved" === EE.status ? null === EE.draft ? "creatorMonetise:statusLine_approved" : "creatorMonetise:statusLine_editPending" : "disabled" === EE.status ? EE.disabledByDeveloper ? "creatorMonetise:statusLine_disabledByDeveloper" : "creatorMonetise:statusLine_disabled" : `creatorMonetise:statusLine_${EE.status}`
    }

    function IE(EE) {
      let {
        product: mE
      } = EE;
      const {
        t: XE
      } = (0, pE.F)();
      return null === mE.rejectionReason ? null : (0, DE.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === mE.rejectionReason ? XE("creatorMonetise:rejectedNoReason") : XE("creatorMonetise:rejectedBecause", {
          reason: mE.rejectionReason
        })
      })
    }

    function cE(EE) {
      let {
        product: mE
      } = EE;
      const {
        t: XE
      } = (0, pE.F)();
      return (0, DE.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, DE.jsx)(qE, {
          product: mE,
          inReviewQueue: !1
        }), (0, DE.jsx)("span", {
          className: "CreatorProductStatusLineText",
          children: XE(CE(mE))
        }), null !== mE.draft && null !== mE.live && (0, DE.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [XE("creatorMonetise:sellingNow", {
            name: mE.live.name
          }), (0, DE.jsx)(UE.d, {
            kind: mE.kind,
            price: mE.live.price
          })]
        }), (0, DE.jsx)(IE, {
          product: mE
        })]
      })
    }
  },
  9866: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => cE,
      f: () => qE,
      j: () => IE,
      n: () => CE,
      q: () => DE,
      r: () => UE
    });
    var uE = XE(1850),
      OE = XE(9678),
      pE = XE(9664);
    async function lE(EE, mE) {
      try {
        const EE = await mE();
        return "saved" === EE.outcome ? {
          product: EE.product,
          problemKey: null
        } : {
          product: "conflict" === EE.outcome ? EE.product : null,
          problemKey: (0, OE.m)(EE)
        }
      } catch (XE) {
        return console.error(`Failed to ${EE} a creator product`, XE), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function UE(EE, mE, XE) {
      return await lE("turn on or off", (() => (0, pE.g)(EE, {
        schematicId: mE.schematicId,
        sku: mE.sku,
        enabled: XE,
        expectedVersion: mE.version
      })))
    }
    async function DE(EE, mE, XE, uE) {
      return await lE(XE, (() => (0, pE.f)(EE, {
        schematicId: mE.schematicId,
        sku: mE.sku,
        decision: XE,
        reason: uE,
        expectedVersion: mE.version
      })))
    }
    async function qE(EE) {
      var mE, XE;
      const OE = await uE.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (mE = null === (XE = EE.draft) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : EE.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof OE && "submit" === (null === OE || void 0 === OE ? void 0 : OE.type) ? OE.value.trim() : null
    }

    function CE(EE) {
      var mE, XE;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:stopLine_${EE.kind}`,
        textOpts: {
          title: {
            name: null !== (mE = null === (XE = EE.live) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : EE.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function IE(EE) {
      return !0 === await uE.NotificationProvider.showPromptPopup(CE(EE)).getResult()
    }

    function cE(EE) {
      uE.NotificationProvider.showAlertPopup({
        title: EE
      })
    }
  },
  9678: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      h: () => pE,
      j: () => LE,
      k: () => cE,
      m: () => eE,
      o: () => CE,
      s: () => AE,
      t: () => ME,
      v: () => UE
    });
    var uE = XE(9674),
      OE = XE(9682);
    const pE = {
        nameMax: uE.n,
        descriptionMax: uE.e,
        productMin: uE.p.product.min.toLocaleString(),
        productMax: uE.p.product.max.toLocaleString(),
        membershipMin: uE.p.membership.min,
        membershipMax: uE.p.membership.max,
        skusMax: uE.l,
        pendingMax: uE.g
      },
      lE = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function UE(EE) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: lE[EE],
        price: String(uE.p[EE].min)
      }
    }

    function DE(EE) {
      var mE;
      return null !== (mE = EE.draft) && void 0 !== mE ? mE : EE.live
    }

    function qE(EE) {
      const mE = DE(EE);
      return null === mE ? {
        ...UE(EE.kind),
        sku: EE.sku
      } : {
        sku: EE.sku,
        name: mE.name,
        description: mE.description,
        icon: mE.icon,
        price: String(mE.price)
      }
    }

    function CE(EE) {
      return EE.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, uE.s).replace(/_+$/, "")
    }

    function IE(EE) {
      const mE = EE.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(mE) ? Number(mE.replace(/[,.']/g, "")) : NaN
    }

    function cE(EE) {
      return {
        name: EE.name.trim(),
        description: EE.description.trim(),
        icon: EE.icon,
        price: IE(EE.price)
      }
    }

    function LE(EE, mE, XE) {
      const pE = {};
      null !== XE && ((0, uE.w)(mE.sku) ? XE.some((EE => EE.sku === mE.sku)) && (pE.sku = "creatorMonetise:skuTaken") : pE.sku = "" === mE.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const lE = mE.name.trim();
      "" === lE ? pE.name = "creatorMonetise:nameMissing" : lE.length > uE.n && (pE.name = "creatorMonetise:nameTooLong"), mE.description.trim().length > uE.e && (pE.description = "creatorMonetise:descriptionTooLong");
      const {
        min: UE,
        max: DE
      } = uE.p[EE], qE = IE(mE.price);
      return qE >= UE && qE <= DE || (pE.price = `creatorMonetise:priceRange_${EE}`), (0, OE.l)(mE.icon) || (pE.icon = "creatorMonetise:iconMissing"), pE
    }

    function ME(EE, mE) {
      const XE = EE && DE(EE);
      if (!XE) return !1;
      const uE = cE(mE);
      return uE.name === XE.name && uE.description === XE.description && uE.icon === XE.icon && uE.price === XE.price
    }

    function eE(EE) {
      switch (EE.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${EE.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", EE), "creatorMonetise:saveFailed"
    }

    function AE(EE, mE) {
      if ("invalid" === EE.outcome) switch (EE.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: EE.problem, key: `creatorMonetise:invalid_${EE.problem}`
          };
        case "membershipPrice":
          return {
            field: "price", key: "creatorMonetise:membershipPriceLocked"
          };
        case "kindChange":
          return {
            field: null, key: "creatorMonetise:saveConflict"
          }
      }
      return "conflict" === EE.outcome && mE ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: eE(EE)
      }
    }
  },
  9668: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      h: () => OE
    });
    var uE = XE(9674);

    function OE(EE, mE) {
      return EE.some((EE => EE.sku === mE.sku)) ? EE.map((EE => EE.sku === mE.sku ? mE : EE)) : [...EE, mE]
    }

    function pE(EE) {
      return EE.reduce(((EE, mE) => EE + mE.products.filter(uE.c).length), 0)
    }
  },
  9888: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      c: () => OE,
      f: () => lE,
      g: () => DE
    });
    var uE = XE(9674);

    function OE(EE, mE) {
      const XE = [];
      return "disabled" === EE.status ? XE.push(EE.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === EE.status || "pendingReview" === EE.status && !mE) && XE.push(EE.status), null === EE.draft || null === EE.live || mE || XE.push("editPending"), XE
    }

    function pE(EE) {
      return "approved" === EE.status || "disabled" === EE.status
    }

    function lE(EE, mE) {
      return (0, uE.c)(EE) || mE && pE(EE)
    }
    const UE = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function DE(EE) {
      return [...EE].sort(((EE, mE) => {
        const XE = (0, uE.c)(EE) ? 0 : 1,
          OE = (0, uE.c)(mE) ? 0 : 1;
        return UE[EE.status] - UE[mE.status] || XE - OE
      }))
    }
  },
  9664: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => IE,
      e: () => cE,
      f: () => CE,
      g: () => qE,
      k: () => DE,
      n: () => LE,
      r: () => ME
    });
    var uE = XE(86),
      OE = XE(2032),
      pE = XE(1441),
      lE = XE(9510),
      UE = XE(9668);
    async function DE(EE, mE) {
      return await OE.b.makeSocialApiRequest("/social/creator-products/upsert", EE, mE)
    }
    async function qE(EE, mE) {
      return await OE.b.makeSocialApiRequest("/social/creator-products/set-enabled", EE, mE)
    }
    async function CE(EE, mE) {
      return await OE.b.makeSocialApiRequest("/social/creator-products/review", EE, mE)
    }
    async function IE(EE, mE) {
      const XE = await OE.b.makeSocialApiRequest("/social/creator-products/review-queue", EE, {
        cursor: mE
      }, {
        retries: 2
      });
      if ("ok" !== XE.outcome) throw new Error(`Creator product review queue answered ${XE.outcome}`);
      return {
        items: XE.items,
        cursor: XE.cursor
      }
    }
    async function cE(EE, mE) {
      return await OE.b.makeSocialApiRequest("/social/creator-sales/summary", EE, {
        schematicId: mE
      }, {
        retries: 2
      })
    }

    function LE(EE) {
      const {
        userContext: mE,
        isUserContextUpdating: XE
      } = (0, pE.d)(), [DE, qE] = (0, lE.h)((async () => await async function(EE, mE) {
        const XE = await OE.b.makeSocialApiRequest("/social/creator-products/list", EE, {
          schematicId: mE
        }, {
          retries: 2
        });
        if ("ok" !== XE.outcome) throw new Error(`Creator products answered ${XE.outcome}`);
        return {
          schematicId: mE,
          ownerDbId: XE.ownerDbId,
          products: XE.products
        }
      }(mE, EE)), [mE, EE], !XE, "Failed to load creator products", {
        keepOnReload: mE => mE.schematicId === EE
      });
      return {
        state: DE,
        onProduct: (0, uE.useCallback)((EE => {
          qE((mE => ({
            ...mE,
            products: (0, UE.h)(mE.products, EE)
          })))
        }), [qE])
      }
    }

    function ME(EE, mE) {
      const {
        userContext: XE,
        isUserContextUpdating: DE
      } = (0, pE.d)(), [qE, CE] = (0, lE.h)((async () => await async function(EE, mE) {
        const XE = await OE.b.makeSocialApiRequest("/social/creator-products/games", EE, void 0 === mE ? {} : {
          ownerDbId: mE
        }, {
          retries: 2
        });
        if ("ok" !== XE.outcome) throw new Error(`Creator product games answered ${XE.outcome}`);
        return XE.games
      }(XE, EE)), [XE, EE], mE && !DE, "Failed to load creator products");
      return {
        state: qE,
        onProduct: (0, uE.useCallback)((EE => {
          CE((mE => mE.map((mE => mE.schematicId !== EE.schematicId ? mE : {
            ...mE,
            products: (0, UE.h)(mE.products, EE)
          }))))
        }), [CE])
      }
    }
  },
  9847: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      c: () => pE,
      e: () => UE
    });
    var uE = XE(1362),
      OE = XE(2071);

    function pE(EE) {
      return (0, OE.r)((0, uE.d)(EE), "monetise")
    }

    function lE(EE) {
      return `${OE.y.monetise}/${encodeURIComponent(EE)}`
    }
    const UE = "/docs/how-to-monetise-your-game"
  },
  7869: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE
    });
    var uE = XE(86);
    let OE = null;

    function pE() {
      const [EE, mE] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        let EE = !1;
        return OE ??= Promise.all([XE.e(100), XE.e(102), XE.e(101), XE.e(103), XE.e(99), XE.e(39), XE.e(170)]).then((() => XE(42588))), OE.then((XE => {
          EE || mE(XE)
        }), (EE => {
          console.error("Could not load the default textures", EE), OE = null
        })), () => {
          EE = !0
        }
      }), []), EE
    }
  },
  9696: (EE, mE, XE) => {
    function uE(EE) {
      let mE = pE[EE];
      const XE = EE.split(" ");
      if (XE.splice(XE.length - 2, 2), XE.length > 0) {
        const EE = XE.join(" "),
          uE = OE[EE];
        uE && (mE = uE)
      }
      return mE
    }
    XE.d(mE, {
      d: () => pE,
      f: () => uE
    });
    const OE = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      pE = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9835: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  9682: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => AE,
      f: () => PE,
      h: () => ME,
      k: () => IE,
      l: () => cE
    });
    var uE = XE(9691),
      OE = XE(9701),
      pE = XE(9696),
      lE = XE(170);
    const UE = new Set(["Air", "Unloaded", "temp"]),
      DE = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      qE = new Set(uE.f);

    function CE(EE) {
      var mE;
      return !UE.has(EE) && !DE.test(EE) && (null === (mE = (0, lE.e)(OE.f, EE)) || void 0 === mE ? void 0 : mE.name) === EE
    }

    function IE(EE) {
      return qE.has(EE)
    }

    function cE(EE) {
      return CE(EE) || IE(EE)
    }
    const LE = ["SuperGem", "MemberCore"];

    function ME(EE) {
      return LE.includes(EE)
    }
    let eE = null;

    function AE() {
      return eE ??= Object.keys(OE.f).filter(CE).sort(((EE, mE) => Number(void 0 === OE.f[EE].type) - Number(void 0 === OE.f[mE].type))), eE
    }

    function PE(EE) {
      var mE, XE;
      return ("GrayscaleArmour" === (null === (mE = (0, lE.e)(OE.f, EE)) || void 0 === mE ? void 0 : mE.type) || Object.hasOwn(pE.d, EE)) && null !== (XE = (0, pE.f)(EE)) && void 0 !== XE ? XE : null
    }
  },
  9674: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE,
      e: () => UE,
      g: () => IE,
      j: () => qE,
      l: () => CE,
      n: () => lE,
      p: () => DE,
      s: () => uE,
      w: () => pE
    });
    const uE = 32,
      OE = new RegExp(`^[a-z0-9_]{1,${uE}}$`);

    function pE(EE) {
      return "string" === typeof EE && OE.test(EE)
    }
    const lE = 40,
      UE = 200,
      DE = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      qE = {
        product: 30,
        membership: 5
      },
      CE = 100,
      IE = 20;

    function cE(EE) {
      return void 0 !== EE.draft && null !== EE.draft && "rejected" !== EE.status
    }
  },
  9691: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE
    });
    const uE = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      OE = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  9813: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      g: () => pE
    });
    var uE = XE(9741);
    const OE = "Air",
      pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9659: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);