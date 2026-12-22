export const id = 123;
export const ids = [123];
export const modules = {
  9473: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI
    });
    var AI = eI(73),
      XI = eI(1438),
      aI = eI(1864),
      KI = eI(1743),
      SI = eI(1853),
      fI = eI(7851),
      GI = eI(1367),
      uI = eI(7758),
      yI = eI(1336);

    function TI(II) {
      let {
        close: LI,
        mode: eI
      } = II;
      const {
        t: TI,
        selectedLanguage: HI
      } = (0, XI.C)(), {
        userContext: vI
      } = (0, GI.d)(), [cI, JI] = (0, AI.useState)(null), [BI, hI] = (0, AI.useState)(0), [pI, zI] = (0, AI.useState)(null), [dI, CI] = (0, AI.useState)(!1), [wI, mI] = (0, AI.useState)(null), UI = "ok" === (null === cI || void 0 === cI ? void 0 : cI.outcome) ? cI.agreement.version : null, sI = null !== UI && UI === pI, WI = "read" !== eI.kind || null !== UI && UI !== eI.accepted.version ? null : eI.accepted, FI = (0, AI.useCallback)((() => {
        zI(UI)
      }), [UI]), lI = () => {
        hI((II => II + 1))
      }, nI = "refused" === (null === wI || void 0 === wI ? void 0 : wI.kind) ? "ok" === (null === cI || void 0 === cI ? void 0 : cI.outcome) && (cI.agreement.version === wI.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : wI && "creatorMonetise:acceptFailed";
      (0, AI.useEffect)((() => {
        let II = !0;
        return JI(null), uI.g.load(vI).then((LI => {
          II && JI(LI)
        })).catch((() => {
          II && JI({
            outcome: "failed"
          })
        })), () => {
          II = !1
        }
      }), [vI, BI]);
      return (0, yI.jsxs)(KI.j, {
        close: LI,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: WI ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: WI ? {
          subtitle: {
            date: (0, XI.c)(HI.code, "creatorMonetise:agreementAcceptedOn", WI.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== WI,
        confirm: WI ? void 0 : {
          text: sI ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !sI || dI,
          loading: dI,
          onClick: () => {
            "ok" === (null === cI || void 0 === cI ? void 0 : cI.outcome) && (CI(!0), mI(null), (0, uI.c)(vI, cI.agreement.version).then((II => {
              if ("accepted" === II.outcome) {
                var AI;
                if ("accept" === eI.kind) null === (AI = eI.onAccepted) || void 0 === AI || AI.call(eI);
                LI()
              } else "refused" === II.outcome ? (mI({
                kind: "refused",
                version: cI.agreement.version
              }), CI(!1), lI()) : (mI({
                kind: "failed"
              }), CI(!1));
              "failed" !== II.outcome && uI.k.answered(vI, II.status)
            })).catch((II => {
              console.error("Failed to accept the creator agreement", II), mI({
                kind: "failed"
              }), CI(!1)
            })))
          }
        },
        cancel: WI ? void 0 : {
          text: "general:cancel",
          onClick: LI
        },
        footer: nI && (0, yI.jsx)("div", {
          className: "CreatorAgreementError",
          children: TI(nI)
        }),
        children: ["ok" === (null === cI || void 0 === cI ? void 0 : cI.outcome) && (0, yI.jsx)(fI.c, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: FI,
          children: cI.agreement.sections.map((II => {
            let {
              title: LI,
              paragraphs: eI
            } = II;
            return (0, yI.jsxs)("section", {
              children: [(0, yI.jsx)("h3", {
                children: LI
              }), eI.map(((II, LI) => (0, yI.jsx)("p", {
                children: II
              }, LI)))]
            }, LI)
          }))
        }), "ok" !== (null === cI || void 0 === cI ? void 0 : cI.outcome) && (0, yI.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === cI && (0, yI.jsx)(aI.e, {}), "refused" === (null === cI || void 0 === cI ? void 0 : cI.outcome) && TI("creatorMonetise:acceptRefused"), "failed" === (null === cI || void 0 === cI ? void 0 : cI.outcome) && (0, yI.jsxs)(yI.Fragment, {
            children: [TI("creatorMonetise:agreementFailed"), (0, yI.jsx)(SI.f, {
              padDefaultFocus: !0,
              onClick: lI,
              children: TI("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  9478: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI
    });
    eI(9485);
    var AI = eI(1438),
      XI = eI(9488),
      aI = eI(1336);

    function KI(II, LI, eI) {
      return "deletionPending" === eI.reason ? II("creatorMonetise:heldDeletionPending") : null === eI.until ? II("creatorMonetise:heldBanned") : II("creatorMonetise:heldBannedUntil", {
        date: (0, AI.c)(LI, "creatorMonetise:heldBannedUntil", eI.until, {
          dateStyle: "medium"
        })
      })
    }

    function SI(II) {
      let {
        status: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: SI
      } = (0, AI.C)();
      return null === LI.revokedAt && null !== LI.hold ? (0, aI.jsx)("div", {
        className: "StudioPageMessage",
        children: KI(eI, SI.code, LI.hold)
      }) : (null === LI.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", LI.dbId), (0, aI.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, aI.jsx)(XI.d, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  9720: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI
    });
    var AI = eI(73),
      XI = eI(9522),
      aI = eI(1771),
      KI = eI(2728),
      SI = eI(1336);
    const fI = (0, AI.memo)((function(II) {
      var LI;
      let {
        name: eI,
        assets: fI
      } = II;
      const GI = (0, XI.o)(eI),
        uI = GI ? null : null !== (LI = null === fI || void 0 === fI ? void 0 : fI.getItemIconUrl(eI)) && void 0 !== LI ? LI : null,
        yI = (0, XI.g)(eI),
        [TI, HI] = (0, AI.useState)(null),
        vI = null !== uI && uI !== TI ? uI : null,
        cI = () => {
          console.warn(`Creator product icon: could not load ${eI}'s texture`), HI(vI)
        };
      return (0, SI.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [GI && (0, SI.jsx)(aI.d, {
          name: eI
        }), null !== vI && null !== yI && (0, SI.jsx)(KI.c, {
          url: vI,
          colour: `rgb(${yI.join(", ")})`,
          alt: "",
          onError: cI
        }), null !== vI && null === yI && (0, SI.jsx)("img", {
          src: vI,
          alt: "",
          loading: "lazy",
          onError: cI
        })]
      })
    }))
  },
  9723: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      f: () => KI
    });
    var AI = eI(4089),
      XI = eI(1336);

    function aI(II) {
      let {
        kind: LI
      } = II;
      return "product" === LI ? (0, XI.jsx)(AI.l, {}) : (0, XI.jsx)(AI.g, {})
    }

    function KI(II) {
      let {
        kind: LI,
        price: eI
      } = II;
      return (0, XI.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, XI.jsx)(aI, {
          kind: LI
        }), eI.toLocaleString()]
      })
    }
  },
  9705: (II, LI, eI) => {
    eI.d(LI, {
      c: () => WI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(9505),
      SI = eI(1438),
      fI = eI(1771),
      GI = eI(1533),
      uI = eI(1853),
      yI = eI(1367),
      TI = eI(9709),
      HI = eI(9720),
      vI = eI(9723),
      cI = eI(9725),
      JI = eI(9716),
      BI = eI(9687);
    var hI = eI(1336);

    function pI(II) {
      var LI;
      let {
        listing: eI,
        sku: AI
      } = II;
      const {
        t: XI
      } = (0, SI.C)();
      return (0, hI.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, hI.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (LI = null === eI || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : AI
        }), null !== eI && "" !== eI.description && (0, hI.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: eI.description
        }), (0, hI.jsx)("div", {
          className: "CreatorProductRowSku",
          children: XI("creatorMonetise:skuShort", {
            sku: AI
          })
        })]
      })
    }

    function zI(II) {
      let {
        field: LI,
        kind: eI,
        draft: AI,
        assets: XI
      } = II;
      const {
        t: aI
      } = (0, SI.C)();
      switch (LI) {
        case "name":
          return (0, hI.jsx)(hI.Fragment, {
            children: AI.name
          });
        case "description":
          return (0, hI.jsx)(hI.Fragment, {
            children: "" === AI.description ? aI("creatorMonetise:devNoDescription") : AI.description
          });
        case "icon":
          return (0, hI.jsx)(HI.c, {
            name: AI.icon,
            assets: XI
          });
        case "price":
          return (0, hI.jsx)(vI.f, {
            kind: eI,
            price: AI.price
          })
      }
    }

    function dI(II) {
      let {
        kind: LI,
        live: eI,
        draft: AI,
        assets: XI
      } = II;
      const {
        t: KI
      } = (0, SI.C)();
      return (0, hI.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, BI.d)(eI, AI).map((II => (0, hI.jsxs)(aI.Fragment, {
          children: [(0, hI.jsx)("dt", {
            children: KI(`creatorMonetise:devNew_${II}`)
          }), (0, hI.jsx)("dd", {
            children: (0, hI.jsx)(zI, {
              field: II,
              kind: LI,
              draft: AI,
              assets: XI
            })
          })]
        }, II)))
      })
    }

    function CI(II) {
      let {
        product: LI,
        assets: eI,
        write: AI
      } = II;
      const {
        t: XI
      } = (0, SI.C)(), {
        userContext: aI
      } = (0, yI.d)(), {
        busy: GI,
        asking: TI,
        act: HI,
        ask: vI
      } = AI;
      return (0, KI.d)(LI) ? (0, hI.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== LI.draft && null !== LI.live && (0, hI.jsx)(dI, {
          kind: LI.kind,
          live: LI.live,
          draft: LI.draft,
          assets: eI
        }), (0, hI.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, hI.jsxs)(uI.k, {
            loading: GI,
            disabled: TI,
            onClick: () => {
              HI((0, JI.y)(aI, LI, "approve"))
            },
            children: [(0, hI.jsx)(fI.d, {
              name: "check"
            }), XI("creatorMonetise:approve")]
          }), (0, hI.jsxs)(uI.N, {
            disabled: GI || TI,
            onClick: () => {
              vI((0, JI.f)(LI), (II => {
                null !== II && HI((0, JI.y)(aI, LI, "reject", II))
              }))
            },
            children: [(0, hI.jsx)(fI.d, {
              name: "xmark"
            }), XI("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function wI(II, LI, eI, AI) {
      return !LI || AI || eI && !II.disabledByDeveloper ? eI && (0, BI.b)(II, !1) ? "owner" : null : "developer"
    }

    function mI(II) {
      let {
        product: LI,
        seller: eI,
        write: AI
      } = II;
      const {
        userContext: XI
      } = (0, yI.d)(), {
        busy: aI,
        asking: KI,
        act: SI,
        ask: fI
      } = AI;
      return null === eI ? null : (0, hI.jsx)(TI.d, {
        product: LI,
        disabled: aI || KI,
        asDeveloper: "developer" === eI,
        askStop: () => {
          fI((0, JI.n)(LI), (II => {
            II && SI((0, JI.C)(XI, LI, !1))
          }))
        },
        act: SI
      })
    }

    function UI(II) {
      let {
        product: LI,
        write: eI
      } = II;
      const {
        t: AI
      } = (0, SI.C)(), {
        userContext: XI
      } = (0, yI.d)(), {
        busy: aI,
        asking: KI,
        act: GI,
        ask: TI
      } = eI;
      return (0, hI.jsxs)(uI.P, {
        disabled: aI || KI,
        padDestructive: !0,
        onClick: () => {
          TI((0, JI.j)(LI), (II => {
            II && GI((0, JI.r)(XI, LI))
          }))
        },
        children: [(0, hI.jsx)(fI.d, {
          name: "trash-can"
        }), AI("general:delete")]
      })
    }

    function sI(II) {
      let {
        product: LI,
        count: eI
      } = II;
      const {
        t: AI
      } = (0, SI.C)();
      if (null === eI || null === LI.live) return null;
      const XI = 1 === eI ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other",
        aI = "membership" === LI.kind ? XI : "creatorMonetise:rowSales";
      return (0, hI.jsx)("span", {
        className: "CreatorProductRowCount",
        children: AI(aI, {
          count: eI
        })
      })
    }
    const WI = (0, aI.memo)((function(II) {
      var LI;
      let {
        product: eI,
        count: AI,
        assets: yI,
        isDeveloper: TI,
        onEdit: BI,
        onProduct: zI,
        onDeleted: dI,
        inReviewQueue: WI = !1
      } = II;
      const {
        t: FI
      } = (0, SI.C)(), lI = function(II, LI) {
        const [eI, AI] = (0, aI.useState)(!1), [XI, KI] = (0, aI.useState)(!1);
        return {
          busy: eI,
          asking: XI,
          act: eI => {
            AI(!0), eI.then((eI => {
              if (AI(!1), "deleted" in eI) return void LI(eI.deleted);
              const {
                product: XI,
                problemKey: aI
              } = eI;
              null !== XI && II(XI), null !== aI && (0, JI.c)(aI)
            }))
          },
          ask: (II, LI) => {
            KI(!0), II.then((II => {
              KI(!1), LI(II)
            }))
          }
        }
      }(zI, dI), nI = null !== (LI = eI.live) && void 0 !== LI ? LI : eI.draft;
      return (0, hI.jsxs)(GI.b, {
        level: 2,
        surface: "card",
        as: "li",
        className: XI()("CreatorProductRow", {
          CreatorProductRowReviewing: TI && (0, KI.d)(eI)
        }),
        children: [(0, hI.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== nI && (0, hI.jsx)(HI.c, {
            name: nI.icon,
            assets: yI
          }), (0, hI.jsx)(pI, {
            listing: nI,
            sku: eI.sku
          }), (0, hI.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, hI.jsx)(sI, {
              product: eI,
              count: AI
            }), null !== nI && (0, hI.jsx)(vI.f, {
              kind: eI.kind,
              price: nI.price
            }), (0, hI.jsx)(cI.d, {
              product: eI,
              inReviewQueue: WI
            }), (0, hI.jsx)(mI, {
              product: eI,
              seller: wI(eI, TI, void 0 !== BI, WI),
              write: lI
            })]
          }), void 0 !== BI && (0, hI.jsxs)("div", {
            className: "CreatorProductRowOwner",
            children: [(0, KI.c)(eI) && (0, hI.jsx)(UI, {
              product: eI,
              write: lI
            }), (0, hI.jsxs)(uI.W, {
              onClick: () => {
                BI(eI.sku)
              },
              children: [(0, hI.jsx)(fI.d, {
                name: "pen"
              }), FI("general:edit")]
            })]
          })]
        }), (0, hI.jsx)(cI.h, {
          product: eI
        }), TI && (0, hI.jsx)(CI, {
          product: eI,
          assets: yI,
          write: lI
        })]
      })
    }))
  },
  9709: (II, LI, eI) => {
    eI.d(LI, {
      d: () => yI,
      f: () => TI
    });
    var AI = eI(1438),
      XI = eI(1743),
      aI = eI(1853),
      KI = eI(1367),
      SI = eI(9716),
      fI = eI(9687),
      GI = eI(1336);

    function uI(II) {
      let {
        product: LI,
        disabled: eI,
        act: XI
      } = II;
      const {
        t: fI
      } = (0, AI.C)(), {
        userContext: uI
      } = (0, KI.d)();
      return (0, GI.jsx)(aI.f, {
        disabled: eI,
        onClick: () => {
          XI((0, SI.C)(uI, LI, !0))
        },
        children: fI("creatorMonetise:sellAgain")
      })
    }

    function yI(II) {
      let {
        product: LI,
        disabled: eI,
        asDeveloper: XI,
        askStop: yI,
        act: TI
      } = II;
      const {
        t: HI
      } = (0, AI.C)(), {
        userContext: vI
      } = (0, KI.d)();
      return (0, fI.p)(LI, XI) ? (0, GI.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === LI.status && (0, GI.jsx)(aI.P, {
          disabled: eI,
          padDestructive: !0,
          onClick: yI,
          children: HI("creatorMonetise:stop")
        }), (0, fI.b)(LI, XI) && (0, GI.jsx)(uI, {
          product: LI,
          disabled: eI,
          act: TI
        }), XI && (0, fI.t)(LI) && (0, GI.jsx)(aI.P, {
          disabled: eI,
          padDestructive: !0,
          onClick: () => {
            TI((0, SI.C)(vI, LI, !1))
          },
          children: HI("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function TI(II) {
      let {
        product: LI,
        saving: eI,
        answer: AI,
        act: aI,
        onKeep: fI
      } = II;
      const {
        userContext: uI
      } = (0, KI.d)(), {
        confirmText: yI,
        cancelText: TI,
        ...HI
      } = (0, SI.u)(LI, !1);
      return (0, GI.jsx)(XI.j, {
        close: fI,
        disablePressBackgroundToClose: eI,
        className: "CreatorProductEditorStop",
        ...HI,
        confirm: {
          text: yI,
          loading: eI,
          onClick: () => {
            aI((0, SI.C)(uI, LI, !1))
          }
        },
        cancel: {
          text: TI,
          disabled: eI,
          onClick: fI
        },
        footer: AI
      })
    }
  },
  9725: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      h: () => yI,
      k: () => TI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1438),
      KI = eI(9687),
      SI = eI(9723),
      fI = eI(9488),
      GI = eI(1336);

    function uI(II) {
      let {
        product: LI,
        inReviewQueue: eI
      } = II;
      const {
        t: AI
      } = (0, aI.C)();
      return (0, GI.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, KI.g)(LI, eI).map((II => (0, GI.jsx)("span", {
          className: XI()("CreatorProductBadge", `CreatorProductBadge_${II}`),
          children: AI(`creatorMonetise:badge_${II}`)
        }, II)))
      })
    }

    function yI(II) {
      let {
        product: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)();
      return null === LI.rejectionReason ? null : (0, GI.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === LI.rejectionReason ? eI("creatorMonetise:rejectedNoReason") : eI("creatorMonetise:rejectedBecause", {
          reason: LI.rejectionReason
        })
      })
    }

    function TI(II) {
      let {
        product: LI,
        action: eI
      } = II;
      const {
        t: AI
      } = (0, aI.C)(), XI = function(II) {
        return "approved" === II.status ? null !== II.draft ? null : (0, KI.m)(II) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, KI.y)(II) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === II.status ? "creatorMonetise:statusLine_rejected" : "disabled" === II.status ? "product" === II.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === II.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(LI), TI = (0, KI.y)(LI);
      return (0, GI.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, GI.jsx)(uI, {
          product: LI,
          inReviewQueue: !1
        }), null !== XI && (0, GI.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [TI && (0, GI.jsx)(fI.d, {
            translationKey: XI
          }), !TI && AI(XI)]
        }), null !== LI.draft && null !== LI.live && (0, GI.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [AI("creatorMonetise:sellingNow", {
            name: LI.live.name
          }), (0, GI.jsx)(SI.f, {
            kind: LI.kind,
            price: LI.live.price
          })]
        }), (0, GI.jsx)(yI, {
          product: LI
        }), eI]
      })
    }
  },
  9488: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI
    });
    eI(9485);
    var AI = eI(1438),
      XI = eI(2217),
      aI = eI(1336);
    const KI = "help@bloxd.io";

    function SI(II) {
      let {
        translationKey: LI
      } = II;
      const {
        t: eI
      } = (0, AI.C)(), [SI, fI] = (0, XI.c)(eI, LI, "email");
      return (0, aI.jsxs)(aI.Fragment, {
        children: [SI, (0, aI.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${KI}`,
          children: KI
        }), fI]
      })
    }
  },
  9716: (II, LI, eI) => {
    eI.d(LI, {
      C: () => SI,
      c: () => vI,
      f: () => yI,
      j: () => GI,
      n: () => HI,
      r: () => fI,
      u: () => TI,
      y: () => uI
    });
    var AI = eI(1736),
      XI = eI(9510),
      aI = eI(9494);
    async function KI(II, LI, eI) {
      try {
        const II = await eI();
        return "saved" === II.outcome ? {
          product: II.product,
          problemKey: null
        } : "deleted" === II.outcome || "conflict" === II.outcome && null === II.product ? {
          deleted: LI
        } : {
          product: "conflict" === II.outcome ? II.product : null,
          problemKey: (0, XI.m)(II)
        }
      } catch (AI) {
        return console.error(`Failed to ${II} a creator product`, AI), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function SI(II, LI, eI) {
      return await KI("turn on or off", LI, (() => (0, aI.m)(II, {
        schematicId: LI.schematicId,
        sku: LI.sku,
        enabled: eI,
        expectedVersion: LI.version
      })))
    }
    async function fI(II, LI) {
      return await KI("delete", LI, (() => (0, aI.b)(II, {
        schematicId: LI.schematicId,
        sku: LI.sku,
        expectedVersion: LI.version,
        submittedAt: LI.submittedAt
      })))
    }
    async function GI(II) {
      var LI, eI;
      return !0 === await AI.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (LI = null === (eI = II.draft) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : II.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function uI(II, LI, eI, AI) {
      return await KI(eI, LI, (() => (0, aI.i)(II, {
        schematicId: LI.schematicId,
        sku: LI.sku,
        decision: eI,
        reason: AI,
        expectedVersion: LI.version,
        submittedAt: LI.submittedAt
      })))
    }
    async function yI(II) {
      var LI, eI;
      const XI = await AI.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (LI = null === (eI = II.draft) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : II.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof XI && "submit" === (null === XI || void 0 === XI ? void 0 : XI.type) ? XI.value.trim() : null
    }

    function TI(II, LI) {
      var eI, AI;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${LI?"stopLineDev":"stopLine"}_${II.kind}`,
        textOpts: {
          title: {
            name: null !== (eI = null === (AI = II.live) || void 0 === AI ? void 0 : AI.name) && void 0 !== eI ? eI : II.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function HI(II) {
      return !0 === await AI.NotificationProvider.showPromptPopup(TI(II, !0)).getResult()
    }

    function vI(II) {
      AI.NotificationProvider.showAlertPopup({
        title: II
      })
    }
  },
  9510: (II, LI, eI) => {
    eI.d(LI, {
      B: () => uI,
      d: () => TI,
      g: () => SI,
      h: () => JI,
      l: () => cI,
      m: () => pI,
      p: () => GI,
      q: () => HI,
      s: () => zI,
      w: () => hI,
      z: () => BI
    });
    var AI = eI(9505),
      XI = eI(9522),
      aI = eI(9514),
      KI = eI(9687);
    const SI = {
        nameMax: AI.r,
        descriptionMax: AI.g,
        productMin: AI.t.product.min.toLocaleString(),
        productMax: AI.t.product.max.toLocaleString(),
        membershipMin: AI.t.membership.min,
        membershipMax: AI.t.membership.max,
        skusMax: AI.n,
        pendingMax: AI.j
      },
      fI = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function GI(II, LI) {
      var eI;
      return null !== (eI = (0, aI.o)(LI)) && void 0 !== eI ? eI : fI[II]
    }

    function uI(II) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: fI[II],
        price: String(AI.t[II].min)
      }
    }

    function yI(II) {
      var LI;
      return null !== (LI = II.draft) && void 0 !== LI ? LI : II.live
    }

    function TI(II) {
      const LI = yI(II);
      return null === LI ? {
        ...uI(II.kind),
        sku: II.sku
      } : {
        sku: II.sku,
        name: LI.name,
        description: LI.description,
        icon: LI.icon,
        price: String(LI.price)
      }
    }

    function HI(II) {
      return II.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, AI.x).replace(/_+$/, "")
    }

    function vI(II) {
      const LI = II.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(LI) ? Number(LI.replace(/[,.']/g, "")) : NaN
    }

    function cI(II) {
      return {
        name: II.name.trim(),
        description: II.description.trim(),
        icon: II.icon,
        price: vI(II.price)
      }
    }

    function JI(II, LI, eI) {
      const aI = {};
      null !== eI && ((0, AI.y)(LI.sku) ? eI.some((II => II.sku === LI.sku)) && (aI.sku = "creatorMonetise:skuTaken") : aI.sku = "" === LI.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const KI = LI.name.trim();
      "" === KI ? aI.name = "creatorMonetise:nameMissing" : KI.length > AI.r && (aI.name = "creatorMonetise:nameTooLong"), LI.description.trim().length > AI.g && (aI.description = "creatorMonetise:descriptionTooLong");
      const {
        min: SI,
        max: fI
      } = AI.t[II], GI = vI(LI.price);
      return GI >= SI && GI <= fI || (aI.price = `creatorMonetise:priceRange_${II}`), (0, XI.s)(LI.icon) || (aI.icon = "creatorMonetise:iconMissing"), aI
    }

    function BI(II, LI) {
      const eI = yI(II);
      return null !== eI && 0 === (0, KI.d)(eI, LI).length
    }

    function hI(II, LI) {
      return null !== II && BI(II, cI(LI))
    }

    function pI(II) {
      switch (II.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${II.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", II), "creatorMonetise:saveFailed"
    }

    function zI(II, LI) {
      if ("invalid" === II.outcome) switch (II.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: II.problem, key: `creatorMonetise:invalid_${II.problem}`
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
      return "conflict" === II.outcome && LI ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: pI(II)
      }
    }
  },
  9500: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      f: () => XI
    });
    var AI = eI(9505);

    function XI(II, LI) {
      return II.some((II => II.sku === LI.sku)) ? II.map((II => II.sku === LI.sku ? LI : II)) : [...II, LI]
    }

    function aI(II) {
      return II.reduce(((II, LI) => II + LI.products.filter(AI.d).length), 0)
    }
  },
  9514: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      f: () => cI,
      h: () => SI,
      l: () => fI,
      o: () => BI
    });
    var AI = eI(9522),
      XI = eI(9528),
      aI = eI(9386);
    const KI = 120;

    function SI(II) {
      return II.replace(/-/g, " ")
    }

    function fI(II) {
      return SI(II.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function GI(II, LI) {
      const eI = [
        [],
        [],
        []
      ];
      for (const AI of II) {
        const II = SI(AI.toLowerCase()),
          XI = II.indexOf(LI); - 1 !== XI && eI[II === LI ? 0 : 0 === XI || " " === II[XI - 1] ? 1 : 2].push(AI)
      }
      return eI
    }

    function uI(II, LI) {
      if ("" === LI) {
        const LI = "items" === II ? (0, AI.d)() : XI.g;
        return {
          shown: "items" === II ? LI.slice(0, KI) : LI,
          total: LI.length
        }
      }
      const eI = GI((0, AI.d)(), LI),
        aI = GI(XI.g, LI),
        SI = [];
      let fI = KI;
      for (let AI = 0; AI < eI.length; AI++) {
        const II = eI[AI].slice(0, fI);
        fI -= II.length, SI.push(...aI[AI], ...II)
      }
      return {
        shown: SI,
        total: eI.flat().length + aI.flat().length
      }
    }

    function yI(II) {
      return fI(II).split(" ").map((II => II.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const TI = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function HI(II) {
      const LI = new Map;
      for (const eI of II) {
        const II = yI(eI).join(" ");
        LI.has(II) || LI.set(II, eI)
      }
      return LI
    }
    let vI = null;

    function cI() {
      return vI ??= {
        items: HI((0, AI.d)()),
        symbols: HI(XI.g.filter((II => TI.has(II))))
      }, vI
    }

    function JI(II, LI) {
      for (let eI = II.length; eI > 0; eI--)
        for (let AI = II.length - eI; AI >= 0; AI--) {
          const XI = II.slice(AI, AI + eI),
            KI = XI[eI - 1];
          for (const II of new Set([(0, aI.i)(KI), KI])) {
            const eI = LI.get([...XI.slice(0, -1), II].join(" "));
            if (void 0 !== eI) return eI
          }
        }
    }

    function BI(II) {
      var LI, eI;
      const {
        items: AI,
        symbols: XI
      } = cI(), aI = yI(II);
      return null !== (LI = null !== (eI = JI(aI, AI)) && void 0 !== eI ? eI : JI(aI, XI)) && void 0 !== LI ? LI : null
    }
  },
  9687: (II, LI, eI) => {
    eI.d(LI, {
      B: () => HI,
      b: () => GI,
      d: () => cI,
      g: () => XI,
      i: () => yI,
      m: () => aI,
      p: () => uI,
      t: () => SI,
      x: () => KI,
      y: () => fI
    });
    var AI = eI(9505);

    function XI(II, LI) {
      const eI = [];
      return "disabled" === II.status ? eI.push(II.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === II.status || "pendingReview" === II.status && !LI) && eI.push(II.status), null === II.draft || null === II.live || LI ? aI(II) && eI.push("changeRejected") : eI.push("changePending"), eI
    }

    function aI(II) {
      return ("approved" === II.status || "disabled" === II.status) && null !== II.rejectionReason
    }

    function KI(II) {
      return null !== II.rejectionReason
    }

    function SI(II) {
      return "disabled" === II.status && !II.disabledByDeveloper
    }

    function fI(II) {
      return "disabled" === II.status && II.disabledByDeveloper
    }

    function GI(II, LI) {
      return LI ? fI(II) : SI(II)
    }

    function uI(II, LI) {
      return "approved" === II.status || GI(II, LI) || LI && SI(II)
    }

    function yI(II) {
      return (0, AI.d)(II) || uI(II, !0)
    }
    const TI = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function HI(II) {
      return [...II].sort(((II, LI) => {
        const eI = KI(II) ? 0 : 1,
          XI = KI(LI) ? 0 : 1,
          aI = (0, AI.d)(II) ? 0 : 1,
          SI = (0, AI.d)(LI) ? 0 : 1;
        return eI - XI || TI[II.status] - TI[LI.status] || aI - SI || (II.sku < LI.sku ? -1 : II.sku > LI.sku ? 1 : 0)
      }))
    }
    const vI = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function cI(II, LI) {
      return vI.filter((eI => II[eI] !== LI[eI]))
    }
  },
  9494: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      f: () => TI,
      i: () => yI,
      m: () => GI,
      o: () => fI,
      p: () => cI,
      q: () => JI,
      u: () => vI,
      y: () => HI
    });
    var AI = eI(73),
      XI = eI(1905),
      aI = eI(1367),
      KI = eI(9307),
      SI = eI(9500);
    async function fI(II, LI) {
      return await XI.b.makeSocialApiRequest("/social/creator-products/upsert", II, LI)
    }
    async function GI(II, LI) {
      return await XI.b.makeSocialApiRequest("/social/creator-products/set-enabled", II, LI)
    }
    async function uI(II, LI) {
      return await XI.b.makeSocialApiRequest("/social/creator-products/delete", II, LI)
    }
    async function yI(II, LI) {
      return await XI.b.makeSocialApiRequest("/social/creator-products/review", II, LI)
    }
    async function TI(II, LI) {
      const eI = await XI.b.makeSocialApiRequest("/social/creator-products/review-queue", II, {
        cursor: LI
      }, {
        retries: 2
      });
      if ("ok" !== eI.outcome) throw new Error(`Creator product review queue answered ${eI.outcome}`);
      return {
        items: eI.items,
        cursor: eI.cursor
      }
    }

    function HI(II) {
      const {
        userContext: LI,
        isUserContextUpdating: eI
      } = (0, aI.d)();
      return (0, KI.f)((async () => {
        const eI = await XI.b.makeSocialApiRequest("/social/creator-sales/summary", LI, {
          schematicId: II
        }, {
          retries: 2
        });
        if ("ok" !== eI.outcome) throw new Error(`Creator sales summary answered ${eI.outcome}`);
        return eI.summary
      }), [LI, II], !eI, "Failed to load creator sales")
    }

    function vI(II, LI) {
      const {
        userContext: eI,
        isUserContextUpdating: AI
      } = (0, aI.d)();
      return (0, KI.f)((async () => {
        const LI = await XI.b.makeSocialApiRequest("/social/creator-payout/progress", eI, void 0 === II ? {} : {
          ownerDbId: II
        }, {
          retries: 2
        });
        if ("ok" !== LI.outcome) throw new Error(`Creator payout progress answered ${LI.outcome}`);
        return LI.progress
      }), [eI, II], LI && !AI, "Failed to load creator payout progress")
    }

    function cI(II) {
      const {
        userContext: LI,
        isUserContextUpdating: eI
      } = (0, aI.d)(), [fI, GI] = (0, KI.j)((async () => await async function(II, LI) {
        const eI = await XI.b.makeSocialApiRequest("/social/creator-products/list", II, {
          schematicId: LI
        }, {
          retries: 2
        });
        if ("ok" !== eI.outcome) throw new Error(`Creator products answered ${eI.outcome}`);
        return {
          schematicId: LI,
          ownerDbId: eI.ownerDbId,
          products: eI.products
        }
      }(LI, II)), [LI, II], !eI, "Failed to load creator products", {
        keepOnReload: LI => LI.schematicId === II
      });
      return {
        state: fI,
        onProduct: (0, AI.useCallback)((II => {
          GI((LI => ({
            ...LI,
            products: (0, SI.f)(LI.products, II)
          })))
        }), [GI]),
        onDeleted: (0, AI.useCallback)((II => {
          GI((LI => {
            const eI = LI.products.filter((LI => LI.sku !== II.sku));
            return {
              ...LI,
              products: eI
            }
          }))
        }), [GI])
      }
    }

    function JI(II, LI) {
      const {
        userContext: eI,
        isUserContextUpdating: fI
      } = (0, aI.d)(), [GI, uI] = (0, KI.j)((async () => await async function(II, LI) {
        const eI = await XI.b.makeSocialApiRequest("/social/creator-products/games", II, void 0 === LI ? {} : {
          ownerDbId: LI
        }, {
          retries: 2
        });
        if ("ok" !== eI.outcome) throw new Error(`Creator product games answered ${eI.outcome}`);
        return eI.games
      }(eI, II)), [eI, II], LI && !fI, "Failed to load creator products");
      return {
        state: GI,
        onProduct: (0, AI.useCallback)((II => {
          uI((LI => LI.map((LI => LI.schematicId !== II.schematicId ? LI : {
            ...LI,
            products: (0, SI.f)(LI.products, II)
          }))))
        }), [uI])
      }
    }
  },
  9694: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      f: () => aI,
      i: () => SI
    });
    var AI = eI(1285),
      XI = eI(1950);

    function aI(II) {
      return (0, XI.u)((0, AI.e)(II), "monetise")
    }

    function KI(II) {
      return `${XI.x.monetise}/${encodeURIComponent(II)}`
    }
    const SI = "/docs/how-to-monetise-your-game"
  },
  7695: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI
    });
    var AI = eI(73);
    let XI = null;

    function aI() {
      const [II, LI] = (0, AI.useState)(null);
      return (0, AI.useEffect)((() => {
        let II = !1;
        return XI ??= Promise.all([eI.e(100), eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(39), eI.e(176)]).then((() => eI(42986))), XI.then((eI => {
          II || LI(eI)
        }), (II => {
          console.error("Could not load the default textures", II), XI = null
        })), () => {
          II = !0
        }
      }), []), II
    }
  },
  9533: (II, LI, eI) => {
    function AI(II) {
      let LI = aI[II];
      const eI = II.split(" ");
      if (eI.splice(eI.length - 2, 2), eI.length > 0) {
        const II = eI.join(" "),
          AI = XI[II];
        AI && (LI = AI)
      }
      return LI
    }
    eI.d(LI, {
      b: () => aI,
      f: () => AI
    });
    const XI = {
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
      aI = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9678: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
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
  9522: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      g: () => BI,
      k: () => vI,
      o: () => yI,
      s: () => TI
    });
    var AI = eI(9528),
      XI = eI(9537),
      aI = eI(9533),
      KI = eI(162);
    const SI = new Set(["Air", "Unloaded", "temp"]),
      fI = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      GI = new Set(AI.g);

    function uI(II) {
      var LI;
      return !SI.has(II) && !fI.test(II) && (null === (LI = (0, KI.b)(XI.h, II)) || void 0 === LI ? void 0 : LI.name) === II
    }

    function yI(II) {
      return GI.has(II)
    }

    function TI(II) {
      return uI(II) || yI(II)
    }
    const HI = ["SuperGem", "MemberCore"];

    function vI(II) {
      return HI.includes(II)
    }
    let cI = null;

    function JI() {
      return cI ??= Object.keys(XI.h).filter(uI).sort(((II, LI) => Number(void 0 === XI.h[II].type) - Number(void 0 === XI.h[LI].type))), cI
    }

    function BI(II) {
      var LI, eI;
      return ("GrayscaleArmour" === (null === (LI = (0, KI.b)(XI.h, II)) || void 0 === LI ? void 0 : LI.type) || Object.hasOwn(aI.b, II)) && null !== (eI = (0, aI.f)(II)) && void 0 !== eI ? eI : null
    }
  },
  9505: (II, LI, eI) => {
    eI.d(LI, {
      c: () => HI,
      d: () => TI,
      g: () => SI,
      j: () => yI,
      l: () => GI,
      n: () => uI,
      r: () => KI,
      t: () => fI,
      x: () => AI,
      y: () => aI
    });
    const AI = 32,
      XI = new RegExp(`^[a-z0-9_]{1,${AI}}$`);

    function aI(II) {
      return "string" === typeof II && XI.test(II)
    }
    const KI = 40,
      SI = 200,
      fI = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      GI = {
        product: 30,
        membership: 5
      },
      uI = 100,
      yI = 20;

    function TI(II) {
      return void 0 !== II.draft && null !== II.draft && "rejected" !== II.status
    }

    function HI(II) {
      return "pendingReview" === II.status && (void 0 === II.reviewedAt || null === II.reviewedAt)
    }
  },
  9528: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI,
      g: () => XI
    });
    const AI = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      XI = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  9662: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      g: () => aI
    });
    var AI = eI(9580);
    const XI = "Air",
      aI = Object.freeze(new AI.g(XI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9485: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);