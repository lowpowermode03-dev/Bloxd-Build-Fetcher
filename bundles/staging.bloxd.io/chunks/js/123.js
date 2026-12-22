export const id = 123;
export const ids = [123];
export const modules = {
  9623: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => AF
    });
    var EF = yF(70),
      VF = yF(1469),
      UF = yF(1945),
      ZF = yF(1798),
      pF = yF(1936),
      uF = yF(7948),
      HF = yF(1374),
      NF = yF(7869),
      rF = yF(1343);

    function AF(FF) {
      let {
        close: LF,
        mode: yF
      } = FF;
      const {
        t: AF,
        selectedLanguage: CF
      } = (0, VF.H)(), {
        userContext: JF
      } = (0, HF.e)(), [GF, eF] = (0, EF.useState)(null), [bF, vF] = (0, EF.useState)(0), [QF, MF] = (0, EF.useState)(null), [wF, aF] = (0, EF.useState)(!1), [RF, qF] = (0, EF.useState)(null), gF = "ok" === (null === GF || void 0 === GF ? void 0 : GF.outcome) ? GF.agreement.version : null, fF = null !== gF && gF === QF, tF = "read" !== yF.kind || null !== gF && gF !== yF.accepted.version ? null : yF.accepted, XF = (0, EF.useCallback)((() => {
        MF(gF)
      }), [gF]), kF = () => {
        vF((FF => FF + 1))
      }, PF = "refused" === (null === RF || void 0 === RF ? void 0 : RF.kind) ? "ok" === (null === GF || void 0 === GF ? void 0 : GF.outcome) && (GF.agreement.version === RF.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : RF && "creatorMonetise:acceptFailed";
      (0, EF.useEffect)((() => {
        let FF = !0;
        return eF(null), NF.g.load(JF).then((LF => {
          FF && eF(LF)
        })).catch((() => {
          FF && eF({
            outcome: "failed"
          })
        })), () => {
          FF = !1
        }
      }), [JF, bF]);
      return (0, rF.jsxs)(ZF.h, {
        close: LF,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: tF ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: tF ? {
          subtitle: {
            date: (0, VF.f)(CF.code, "creatorMonetise:agreementAcceptedOn", tF.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== tF,
        confirm: tF ? void 0 : {
          text: fF ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !fF || wF,
          loading: wF,
          onClick: () => {
            "ok" === (null === GF || void 0 === GF ? void 0 : GF.outcome) && (aF(!0), qF(null), (0, NF.e)(JF, GF.agreement.version).then((FF => {
              if ("accepted" === FF.outcome) {
                var EF;
                if ("accept" === yF.kind) null === (EF = yF.onAccepted) || void 0 === EF || EF.call(yF);
                LF()
              } else "refused" === FF.outcome ? (qF({
                kind: "refused",
                version: GF.agreement.version
              }), aF(!1), kF()) : (qF({
                kind: "failed"
              }), aF(!1));
              "failed" !== FF.outcome && NF.o.answered(JF, FF.status)
            })).catch((FF => {
              console.error("Failed to accept the creator agreement", FF), qF({
                kind: "failed"
              }), aF(!1)
            })))
          }
        },
        cancel: tF ? void 0 : {
          text: "general:cancel",
          onClick: LF
        },
        footer: PF && (0, rF.jsx)("div", {
          className: "CreatorAgreementError",
          children: AF(PF)
        }),
        children: ["ok" === (null === GF || void 0 === GF ? void 0 : GF.outcome) && (0, rF.jsx)(uF.d, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: XF,
          children: GF.agreement.sections.map((FF => {
            let {
              title: LF,
              paragraphs: yF
            } = FF;
            return (0, rF.jsxs)("section", {
              children: [(0, rF.jsx)("h3", {
                children: LF
              }), yF.map(((FF, LF) => (0, rF.jsx)("p", {
                children: FF
              }, LF)))]
            }, LF)
          }))
        }), "ok" !== (null === GF || void 0 === GF ? void 0 : GF.outcome) && (0, rF.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === GF && (0, rF.jsx)(UF.c, {}), "refused" === (null === GF || void 0 === GF ? void 0 : GF.outcome) && AF("creatorMonetise:acceptRefused"), "failed" === (null === GF || void 0 === GF ? void 0 : GF.outcome) && (0, rF.jsxs)(rF.Fragment, {
            children: [AF("creatorMonetise:agreementFailed"), (0, rF.jsx)(pF.d, {
              padDefaultFocus: !0,
              onClick: kF,
              children: AF("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  9628: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF
    });
    yF(9635);
    var EF = yF(1469),
      VF = yF(9642),
      UF = yF(1343);

    function ZF(FF, LF, yF) {
      return "deletionPending" === yF.reason ? FF("creatorMonetise:heldDeletionPending") : null === yF.until ? FF("creatorMonetise:heldBanned") : FF("creatorMonetise:heldBannedUntil", {
        date: (0, EF.f)(LF, "creatorMonetise:heldBannedUntil", yF.until, {
          dateStyle: "medium"
        })
      })
    }

    function pF(FF) {
      let {
        status: LF
      } = FF;
      const {
        t: yF,
        selectedLanguage: pF
      } = (0, EF.H)();
      return null === LF.revokedAt && null !== LF.hold ? (0, UF.jsx)("div", {
        className: "StudioPageMessage",
        children: ZF(yF, pF.code, LF.hold)
      }) : (null === LF.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", LF.dbId), (0, UF.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, UF.jsx)(VF.b, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  9892: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF
    });
    var EF = yF(70),
      VF = yF(9670),
      UF = yF(1824),
      ZF = yF(2806),
      pF = yF(1343);
    const uF = (0, EF.memo)((function(FF) {
      var LF;
      let {
        name: yF,
        assets: uF
      } = FF;
      const HF = (0, VF.m)(yF),
        NF = HF ? null : null !== (LF = null === uF || void 0 === uF ? void 0 : uF.getItemIconUrl(yF)) && void 0 !== LF ? LF : null,
        rF = (0, VF.f)(yF),
        [AF, CF] = (0, EF.useState)(null),
        JF = null !== NF && NF !== AF ? NF : null,
        GF = () => {
          console.warn(`Creator product icon: could not load ${yF}'s texture`), CF(JF)
        };
      return (0, pF.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [HF && (0, pF.jsx)(UF.b, {
          name: yF
        }), null !== JF && null !== rF && (0, pF.jsx)(ZF.e, {
          url: JF,
          colour: `rgb(${rF.join(", ")})`,
          alt: "",
          onError: GF
        }), null !== JF && null === rF && (0, pF.jsx)("img", {
          src: JF,
          alt: "",
          loading: "lazy",
          onError: GF
        })]
      })
    }))
  },
  9901: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      g: () => ZF
    });
    var EF = yF(4183),
      VF = yF(1343);

    function UF(FF) {
      let {
        kind: LF
      } = FF;
      return "product" === LF ? (0, VF.jsx)(EF.n, {}) : (0, VF.jsx)(EF.h, {})
    }

    function ZF(FF) {
      let {
        kind: LF,
        price: yF
      } = FF;
      return (0, VF.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, VF.jsx)(UF, {
          kind: LF
        }), yF.toLocaleString()]
      })
    }
  },
  9866: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => tF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(9652),
      pF = yF(1469),
      uF = yF(1824),
      HF = yF(1546),
      NF = yF(1936),
      rF = yF(1374),
      AF = yF(9875),
      CF = yF(9892),
      JF = yF(9901),
      GF = yF(9903),
      eF = yF(9884),
      bF = yF(9851);
    var vF = yF(1343);

    function QF(FF) {
      var LF;
      let {
        listing: yF,
        sku: EF
      } = FF;
      const {
        t: VF
      } = (0, pF.H)();
      return (0, vF.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, vF.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (LF = null === yF || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : EF
        }), null !== yF && "" !== yF.description && (0, vF.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: yF.description
        }), (0, vF.jsx)("div", {
          className: "CreatorProductRowSku",
          children: VF("creatorMonetise:skuShort", {
            sku: EF
          })
        })]
      })
    }

    function MF(FF) {
      let {
        field: LF,
        kind: yF,
        draft: EF,
        assets: VF
      } = FF;
      const {
        t: UF
      } = (0, pF.H)();
      switch (LF) {
        case "name":
          return (0, vF.jsx)(vF.Fragment, {
            children: EF.name
          });
        case "description":
          return (0, vF.jsx)(vF.Fragment, {
            children: "" === EF.description ? UF("creatorMonetise:devNoDescription") : EF.description
          });
        case "icon":
          return (0, vF.jsx)(CF.e, {
            name: EF.icon,
            assets: VF
          });
        case "price":
          return (0, vF.jsx)(JF.g, {
            kind: yF,
            price: EF.price
          })
      }
    }

    function wF(FF) {
      let {
        kind: LF,
        live: yF,
        draft: EF,
        assets: VF
      } = FF;
      const {
        t: ZF
      } = (0, pF.H)();
      return (0, vF.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, bF.e)(yF, EF).map((FF => (0, vF.jsxs)(UF.Fragment, {
          children: [(0, vF.jsx)("dt", {
            children: ZF(`creatorMonetise:devNew_${FF}`)
          }), (0, vF.jsx)("dd", {
            children: (0, vF.jsx)(MF, {
              field: FF,
              kind: LF,
              draft: EF,
              assets: VF
            })
          })]
        }, FF)))
      })
    }

    function aF(FF) {
      let {
        product: LF,
        assets: yF,
        write: EF
      } = FF;
      const {
        t: VF
      } = (0, pF.H)(), {
        userContext: UF
      } = (0, rF.e)(), {
        busy: HF,
        asking: AF,
        act: CF,
        ask: JF
      } = EF;
      return (0, ZF.h)(LF) ? (0, vF.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== LF.draft && null !== LF.live && (0, vF.jsx)(wF, {
          kind: LF.kind,
          live: LF.live,
          draft: LF.draft,
          assets: yF
        }), (0, vF.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, vF.jsxs)(NF.i, {
            loading: HF,
            disabled: AF,
            onClick: () => {
              CF((0, eF.x)(UF, LF, "approve"))
            },
            children: [(0, vF.jsx)(uF.b, {
              name: "check"
            }), VF("creatorMonetise:approve")]
          }), (0, vF.jsxs)(NF.I, {
            disabled: HF || AF,
            onClick: () => {
              JF((0, eF.e)(LF), (FF => {
                null !== FF && CF((0, eF.x)(UF, LF, "reject", FF))
              }))
            },
            children: [(0, vF.jsx)(uF.b, {
              name: "xmark"
            }), VF("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function RF(FF, LF, yF, EF) {
      return !LF || EF || yF && !FF.disabledByDeveloper ? yF && (0, bF.d)(FF, !1) ? "owner" : null : "developer"
    }

    function qF(FF) {
      let {
        product: LF,
        seller: yF,
        write: EF
      } = FF;
      const {
        userContext: VF
      } = (0, rF.e)(), {
        busy: UF,
        asking: ZF,
        act: pF,
        ask: uF
      } = EF;
      return null === yF ? null : (0, vF.jsx)(AF.e, {
        product: LF,
        disabled: UF || ZF,
        asDeveloper: "developer" === yF,
        askStop: () => {
          uF((0, eF.l)(LF), (FF => {
            FF && pF((0, eF.A)(VF, LF, !1))
          }))
        },
        act: pF
      })
    }

    function gF(FF) {
      let {
        product: LF,
        write: yF
      } = FF;
      const {
        t: EF
      } = (0, pF.H)(), {
        userContext: VF
      } = (0, rF.e)(), {
        busy: UF,
        asking: ZF,
        act: HF,
        ask: AF
      } = yF;
      return (0, vF.jsxs)(NF.M, {
        disabled: UF || ZF,
        padDestructive: !0,
        onClick: () => {
          AF((0, eF.i)(LF), (FF => {
            FF && HF((0, eF.p)(VF, LF))
          }))
        },
        children: [(0, vF.jsx)(uF.b, {
          name: "trash-can"
        }), EF("general:delete")]
      })
    }

    function fF(FF) {
      let {
        product: LF,
        count: yF
      } = FF;
      const {
        t: EF
      } = (0, pF.H)();
      if (null === yF || null === LF.live) return null;
      const VF = 1 === yF ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other",
        UF = "membership" === LF.kind ? VF : "creatorMonetise:rowSales";
      return (0, vF.jsx)("span", {
        className: "CreatorProductRowCount",
        children: EF(UF, {
          count: yF
        })
      })
    }
    const tF = (0, UF.memo)((function(FF) {
      var LF;
      let {
        product: yF,
        count: EF,
        assets: rF,
        isDeveloper: AF,
        onEdit: bF,
        onProduct: MF,
        onDeleted: wF,
        inReviewQueue: tF = !1
      } = FF;
      const {
        t: XF
      } = (0, pF.H)(), kF = function(FF, LF) {
        const [yF, EF] = (0, UF.useState)(!1), [VF, ZF] = (0, UF.useState)(!1);
        return {
          busy: yF,
          asking: VF,
          act: yF => {
            EF(!0), yF.then((yF => {
              if (EF(!1), "deleted" in yF) return void LF(yF.deleted);
              const {
                product: VF,
                problemKey: UF
              } = yF;
              null !== VF && FF(VF), null !== UF && (0, eF.b)(UF)
            }))
          },
          ask: (FF, LF) => {
            ZF(!0), FF.then((FF => {
              ZF(!1), LF(FF)
            }))
          }
        }
      }(MF, wF), PF = null !== (LF = yF.live) && void 0 !== LF ? LF : yF.draft;
      return (0, vF.jsxs)(HF.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: VF()("CreatorProductRow", {
          CreatorProductRowReviewing: AF && (0, ZF.h)(yF)
        }),
        children: [(0, vF.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== PF && (0, vF.jsx)(CF.e, {
            name: PF.icon,
            assets: rF
          }), (0, vF.jsx)(QF, {
            listing: PF,
            sku: yF.sku
          }), (0, vF.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, vF.jsx)(fF, {
              product: yF,
              count: EF
            }), null !== PF && (0, vF.jsx)(JF.g, {
              kind: yF.kind,
              price: PF.price
            }), (0, vF.jsx)(GF.b, {
              product: yF,
              inReviewQueue: tF
            }), (0, vF.jsx)(qF, {
              product: yF,
              seller: RF(yF, AF, void 0 !== bF, tF),
              write: kF
            })]
          }), void 0 !== bF && (0, vF.jsxs)("div", {
            className: "CreatorProductRowOwner",
            children: [(0, ZF.e)(yF) && (0, vF.jsx)(gF, {
              product: yF,
              write: kF
            }), (0, vF.jsxs)(NF.R, {
              onClick: () => {
                bF(yF.sku)
              },
              children: [(0, vF.jsx)(uF.b, {
                name: "pen"
              }), XF("general:edit")]
            })]
          })]
        }), (0, vF.jsx)(GF.d, {
          product: yF
        }), AF && (0, vF.jsx)(aF, {
          product: yF,
          assets: rF,
          write: kF
        })]
      })
    }))
  },
  9875: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => rF,
      g: () => AF
    });
    var EF = yF(1469),
      VF = yF(1798),
      UF = yF(1936),
      ZF = yF(1374),
      pF = yF(9884),
      uF = yF(9851),
      HF = yF(1343);

    function NF(FF) {
      let {
        product: LF,
        disabled: yF,
        act: VF
      } = FF;
      const {
        t: uF
      } = (0, EF.H)(), {
        userContext: NF
      } = (0, ZF.e)();
      return (0, HF.jsx)(UF.d, {
        disabled: yF,
        onClick: () => {
          VF((0, pF.A)(NF, LF, !0))
        },
        children: uF("creatorMonetise:sellAgain")
      })
    }

    function rF(FF) {
      let {
        product: LF,
        disabled: yF,
        asDeveloper: VF,
        askStop: rF,
        act: AF
      } = FF;
      const {
        t: CF
      } = (0, EF.H)(), {
        userContext: JF
      } = (0, ZF.e)();
      return (0, uF.p)(LF, VF) ? (0, HF.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === LF.status && (0, HF.jsx)(UF.M, {
          disabled: yF,
          padDestructive: !0,
          onClick: rF,
          children: CF("creatorMonetise:stop")
        }), (0, uF.d)(LF, VF) && (0, HF.jsx)(NF, {
          product: LF,
          disabled: yF,
          act: AF
        }), VF && (0, uF.r)(LF) && (0, HF.jsx)(UF.M, {
          disabled: yF,
          padDestructive: !0,
          onClick: () => {
            AF((0, pF.A)(JF, LF, !1))
          },
          children: CF("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function AF(FF) {
      let {
        product: LF,
        saving: yF,
        answer: EF,
        act: UF,
        onKeep: uF
      } = FF;
      const {
        userContext: NF
      } = (0, ZF.e)(), {
        confirmText: rF,
        cancelText: AF,
        ...CF
      } = (0, pF.t)(LF, !1);
      return (0, HF.jsx)(VF.h, {
        close: uF,
        disablePressBackgroundToClose: yF,
        className: "CreatorProductEditorStop",
        ...CF,
        confirm: {
          text: rF,
          loading: yF,
          onClick: () => {
            UF((0, pF.A)(NF, LF, !1))
          }
        },
        cancel: {
          text: AF,
          disabled: yF,
          onClick: uF
        },
        footer: EF
      })
    }
  },
  9903: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      d: () => rF,
      h: () => AF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1469),
      ZF = yF(9851),
      pF = yF(9901),
      uF = yF(9642),
      HF = yF(1343);

    function NF(FF) {
      let {
        product: LF,
        inReviewQueue: yF
      } = FF;
      const {
        t: EF
      } = (0, UF.H)();
      return (0, HF.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, ZF.i)(LF, yF).map((FF => (0, HF.jsx)("span", {
          className: VF()("CreatorProductBadge", `CreatorProductBadge_${FF}`),
          children: EF(`creatorMonetise:badge_${FF}`)
        }, FF)))
      })
    }

    function rF(FF) {
      let {
        product: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)();
      return null === LF.rejectionReason ? null : (0, HF.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === LF.rejectionReason ? yF("creatorMonetise:rejectedNoReason") : yF("creatorMonetise:rejectedBecause", {
          reason: LF.rejectionReason
        })
      })
    }

    function AF(FF) {
      let {
        product: LF,
        action: yF
      } = FF;
      const {
        t: EF
      } = (0, UF.H)(), VF = function(FF) {
        return "approved" === FF.status ? null !== FF.draft ? null : (0, ZF.l)(FF) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, ZF.u)(FF) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === FF.status ? "creatorMonetise:statusLine_rejected" : "disabled" === FF.status ? "product" === FF.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === FF.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(LF), AF = (0, ZF.u)(LF);
      return (0, HF.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, HF.jsx)(NF, {
          product: LF,
          inReviewQueue: !1
        }), null !== VF && (0, HF.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [AF && (0, HF.jsx)(uF.b, {
            translationKey: VF
          }), !AF && EF(VF)]
        }), null !== LF.draft && null !== LF.live && (0, HF.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [EF("creatorMonetise:sellingNow", {
            name: LF.live.name
          }), (0, HF.jsx)(pF.g, {
            kind: LF.kind,
            price: LF.live.price
          })]
        }), (0, HF.jsx)(rF, {
          product: LF
        }), yF]
      })
    }
  },
  9642: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF
    });
    yF(9635);
    var EF = yF(1469),
      VF = yF(2303),
      UF = yF(1343);
    const ZF = "help@bloxd.io";

    function pF(FF) {
      let {
        translationKey: LF
      } = FF;
      const {
        t: yF
      } = (0, EF.H)(), [pF, uF] = (0, VF.d)(yF, LF, "email");
      return (0, UF.jsxs)(UF.Fragment, {
        children: [pF, (0, UF.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${ZF}`,
          children: ZF
        }), uF]
      })
    }
  },
  9884: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => pF,
      b: () => JF,
      e: () => rF,
      i: () => HF,
      l: () => CF,
      p: () => uF,
      t: () => AF,
      x: () => NF
    });
    var EF = yF(1789),
      VF = yF(9657),
      UF = yF(9648);
    async function ZF(FF, LF, yF) {
      try {
        const FF = await yF();
        return "saved" === FF.outcome ? {
          product: FF.product,
          problemKey: null
        } : "deleted" === FF.outcome || "conflict" === FF.outcome && null === FF.product ? {
          deleted: LF
        } : {
          product: "conflict" === FF.outcome ? FF.product : null,
          problemKey: (0, VF.i)(FF)
        }
      } catch (EF) {
        return console.error(`Failed to ${FF} a creator product`, EF), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function pF(FF, LF, yF) {
      return await ZF("turn on or off", LF, (() => (0, UF.l)(FF, {
        schematicId: LF.schematicId,
        sku: LF.sku,
        enabled: yF,
        expectedVersion: LF.version
      })))
    }
    async function uF(FF, LF) {
      return await ZF("delete", LF, (() => (0, UF.e)(FF, {
        schematicId: LF.schematicId,
        sku: LF.sku,
        expectedVersion: LF.version,
        submittedAt: LF.submittedAt
      })))
    }
    async function HF(FF) {
      var LF, yF;
      return !0 === await EF.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (LF = null === (yF = FF.draft) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : FF.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function NF(FF, LF, yF, EF) {
      return await ZF(yF, LF, (() => (0, UF.k)(FF, {
        schematicId: LF.schematicId,
        sku: LF.sku,
        decision: yF,
        reason: EF,
        expectedVersion: LF.version,
        submittedAt: LF.submittedAt
      })))
    }
    async function rF(FF) {
      var LF, yF;
      const VF = await EF.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (LF = null === (yF = FF.draft) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : FF.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof VF && "submit" === (null === VF || void 0 === VF ? void 0 : VF.type) ? VF.value.trim() : null
    }

    function AF(FF, LF) {
      var yF, EF;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${LF?"stopLineDev":"stopLine"}_${FF.kind}`,
        textOpts: {
          title: {
            name: null !== (yF = null === (EF = FF.live) || void 0 === EF ? void 0 : EF.name) && void 0 !== yF ? yF : FF.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function CF(FF) {
      return !0 === await EF.NotificationProvider.showPromptPopup(AF(FF, !0)).getResult()
    }

    function JF(FF) {
      EF.NotificationProvider.showAlertPopup({
        title: FF
      })
    }
  },
  9657: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF,
      e: () => pF,
      f: () => eF,
      h: () => GF,
      i: () => QF,
      m: () => HF,
      p: () => CF,
      q: () => MF,
      t: () => vF,
      w: () => bF,
      y: () => NF
    });
    var EF = yF(9652),
      VF = yF(9670),
      UF = yF(9666),
      ZF = yF(9851);
    const pF = {
        nameMax: EF.v,
        descriptionMax: EF.k,
        productMin: EF.x.product.min.toLocaleString(),
        productMax: EF.x.product.max.toLocaleString(),
        membershipMin: EF.x.membership.min,
        membershipMax: EF.x.membership.max,
        skusMax: EF.s,
        pendingMax: EF.l
      },
      uF = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function HF(FF, LF) {
      var yF;
      return null !== (yF = (0, UF.l)(LF)) && void 0 !== yF ? yF : uF[FF]
    }

    function NF(FF) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: uF[FF],
        price: String(EF.x[FF].min)
      }
    }

    function rF(FF) {
      var LF;
      return null !== (LF = FF.draft) && void 0 !== LF ? LF : FF.live
    }

    function AF(FF) {
      const LF = rF(FF);
      return null === LF ? {
        ...NF(FF.kind),
        sku: FF.sku
      } : {
        sku: FF.sku,
        name: LF.name,
        description: LF.description,
        icon: LF.icon,
        price: String(LF.price)
      }
    }

    function CF(FF) {
      return FF.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, EF.A).replace(/_+$/, "")
    }

    function JF(FF) {
      const LF = FF.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(LF) ? Number(LF.replace(/[,.']/g, "")) : NaN
    }

    function GF(FF) {
      return {
        name: FF.name.trim(),
        description: FF.description.trim(),
        icon: FF.icon,
        price: JF(FF.price)
      }
    }

    function eF(FF, LF, yF) {
      const UF = {};
      null !== yF && ((0, EF.B)(LF.sku) ? yF.some((FF => FF.sku === LF.sku)) && (UF.sku = "creatorMonetise:skuTaken") : UF.sku = "" === LF.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const ZF = LF.name.trim();
      "" === ZF ? UF.name = "creatorMonetise:nameMissing" : ZF.length > EF.v && (UF.name = "creatorMonetise:nameTooLong"), LF.description.trim().length > EF.k && (UF.description = "creatorMonetise:descriptionTooLong");
      const {
        min: pF,
        max: uF
      } = EF.x[FF], HF = JF(LF.price);
      return HF >= pF && HF <= uF || (UF.price = `creatorMonetise:priceRange_${FF}`), (0, VF.q)(LF.icon) || (UF.icon = "creatorMonetise:iconMissing"), UF
    }

    function bF(FF, LF) {
      const yF = rF(FF);
      return null !== yF && 0 === (0, ZF.e)(yF, LF).length
    }

    function vF(FF, LF) {
      return null !== FF && bF(FF, GF(LF))
    }

    function QF(FF) {
      switch (FF.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${FF.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", FF), "creatorMonetise:saveFailed"
    }

    function MF(FF, LF) {
      if ("invalid" === FF.outcome) switch (FF.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: FF.problem, key: `creatorMonetise:invalid_${FF.problem}`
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
      return "conflict" === FF.outcome && LF ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: QF(FF)
      }
    }
  },
  9650: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      d: () => VF
    });
    var EF = yF(9652);

    function VF(FF, LF) {
      return FF.some((FF => FF.sku === LF.sku)) ? FF.map((FF => FF.sku === LF.sku ? LF : FF)) : [...FF, LF]
    }

    function UF(FF) {
      return FF.reduce(((FF, LF) => FF + LF.products.filter(EF.h).length), 0)
    }
  },
  9666: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      h: () => GF,
      j: () => pF,
      k: () => uF,
      l: () => bF
    });
    var EF = yF(9670),
      VF = yF(9676),
      UF = yF(9517);
    const ZF = 120;

    function pF(FF) {
      return FF.replace(/-/g, " ")
    }

    function uF(FF) {
      return pF(FF.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function HF(FF, LF) {
      const yF = [
        [],
        [],
        []
      ];
      for (const EF of FF) {
        const FF = pF(EF.toLowerCase()),
          VF = FF.indexOf(LF); - 1 !== VF && yF[FF === LF ? 0 : 0 === VF || " " === FF[VF - 1] ? 1 : 2].push(EF)
      }
      return yF
    }

    function NF(FF, LF) {
      if ("" === LF) {
        const LF = "items" === FF ? (0, EF.d)() : VF.e;
        return {
          shown: "items" === FF ? LF.slice(0, ZF) : LF,
          total: LF.length
        }
      }
      const yF = HF((0, EF.d)(), LF),
        UF = HF(VF.e, LF),
        pF = [];
      let uF = ZF;
      for (let EF = 0; EF < yF.length; EF++) {
        const FF = yF[EF].slice(0, uF);
        uF -= FF.length, pF.push(...UF[EF], ...FF)
      }
      return {
        shown: pF,
        total: yF.flat().length + UF.flat().length
      }
    }

    function rF(FF) {
      return uF(FF).split(" ").map((FF => FF.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const AF = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function CF(FF) {
      const LF = new Map;
      for (const yF of FF) {
        const FF = rF(yF).join(" ");
        LF.has(FF) || LF.set(FF, yF)
      }
      return LF
    }
    let JF = null;

    function GF() {
      return JF ??= {
        items: CF((0, EF.d)()),
        symbols: CF(VF.e.filter((FF => AF.has(FF))))
      }, JF
    }

    function eF(FF, LF) {
      for (let yF = FF.length; yF > 0; yF--)
        for (let EF = FF.length - yF; EF >= 0; EF--) {
          const VF = FF.slice(EF, EF + yF),
            ZF = VF[yF - 1];
          for (const FF of new Set([(0, UF.m)(ZF), ZF])) {
            const yF = LF.get([...VF.slice(0, -1), FF].join(" "));
            if (void 0 !== yF) return yF
          }
        }
    }

    function bF(FF) {
      var LF, yF;
      const {
        items: EF,
        symbols: VF
      } = GF(), UF = rF(FF);
      return null !== (LF = null !== (yF = eF(UF, EF)) && void 0 !== yF ? yF : eF(UF, VF)) && void 0 !== LF ? LF : null
    }
  },
  9851: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => HF,
      e: () => GF,
      i: () => VF,
      j: () => rF,
      l: () => UF,
      p: () => NF,
      r: () => pF,
      t: () => ZF,
      u: () => uF,
      y: () => CF
    });
    var EF = yF(9652);

    function VF(FF, LF) {
      const yF = [];
      return "disabled" === FF.status ? yF.push(FF.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === FF.status || "pendingReview" === FF.status && !LF) && yF.push(FF.status), null === FF.draft || null === FF.live || LF ? UF(FF) && yF.push("changeRejected") : yF.push("changePending"), yF
    }

    function UF(FF) {
      return ("approved" === FF.status || "disabled" === FF.status) && null !== FF.rejectionReason
    }

    function ZF(FF) {
      return null !== FF.rejectionReason
    }

    function pF(FF) {
      return "disabled" === FF.status && !FF.disabledByDeveloper
    }

    function uF(FF) {
      return "disabled" === FF.status && FF.disabledByDeveloper
    }

    function HF(FF, LF) {
      return LF ? uF(FF) : pF(FF)
    }

    function NF(FF, LF) {
      return "approved" === FF.status || HF(FF, LF) || LF && pF(FF)
    }

    function rF(FF) {
      return (0, EF.h)(FF) || NF(FF, !0)
    }
    const AF = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function CF(FF) {
      return [...FF].sort(((FF, LF) => {
        const yF = ZF(FF) ? 0 : 1,
          VF = ZF(LF) ? 0 : 1,
          UF = (0, EF.h)(FF) ? 0 : 1,
          pF = (0, EF.h)(LF) ? 0 : 1;
        return yF - VF || AF[FF.status] - AF[LF.status] || UF - pF || (FF.sku < LF.sku ? -1 : FF.sku > LF.sku ? 1 : 0)
      }))
    }
    const JF = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function GF(FF, LF) {
      return JF.filter((yF => FF[yF] !== LF[yF]))
    }
  },
  9648: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      h: () => AF,
      k: () => rF,
      l: () => HF,
      n: () => uF,
      q: () => GF,
      r: () => eF,
      v: () => JF,
      w: () => CF
    });
    var EF = yF(70),
      VF = yF(1984),
      UF = yF(1374),
      ZF = yF(9448),
      pF = yF(9650);
    async function uF(FF, LF) {
      return await VF.b.makeSocialApiRequest("/social/creator-products/upsert", FF, LF)
    }
    async function HF(FF, LF) {
      return await VF.b.makeSocialApiRequest("/social/creator-products/set-enabled", FF, LF)
    }
    async function NF(FF, LF) {
      return await VF.b.makeSocialApiRequest("/social/creator-products/delete", FF, LF)
    }
    async function rF(FF, LF) {
      return await VF.b.makeSocialApiRequest("/social/creator-products/review", FF, LF)
    }
    async function AF(FF, LF) {
      const yF = await VF.b.makeSocialApiRequest("/social/creator-products/review-queue", FF, {
        cursor: LF
      }, {
        retries: 2
      });
      if ("ok" !== yF.outcome) throw new Error(`Creator product review queue answered ${yF.outcome}`);
      return {
        items: yF.items,
        cursor: yF.cursor
      }
    }

    function CF(FF) {
      const {
        userContext: LF,
        isUserContextUpdating: yF
      } = (0, UF.e)();
      return (0, ZF.d)((async () => {
        const yF = await VF.b.makeSocialApiRequest("/social/creator-sales/summary", LF, {
          schematicId: FF
        }, {
          retries: 2
        });
        if ("ok" !== yF.outcome) throw new Error(`Creator sales summary answered ${yF.outcome}`);
        return yF.summary
      }), [LF, FF], !yF, "Failed to load creator sales")
    }

    function JF(FF, LF) {
      const {
        userContext: yF,
        isUserContextUpdating: EF
      } = (0, UF.e)();
      return (0, ZF.d)((async () => {
        const LF = await VF.b.makeSocialApiRequest("/social/creator-payout/progress", yF, void 0 === FF ? {} : {
          ownerDbId: FF
        }, {
          retries: 2
        });
        if ("ok" !== LF.outcome) throw new Error(`Creator payout progress answered ${LF.outcome}`);
        return LF.progress
      }), [yF, FF], LF && !EF, "Failed to load creator payout progress")
    }

    function GF(FF) {
      const {
        userContext: LF,
        isUserContextUpdating: yF
      } = (0, UF.e)(), [uF, HF] = (0, ZF.f)((async () => await async function(FF, LF) {
        const yF = await VF.b.makeSocialApiRequest("/social/creator-products/list", FF, {
          schematicId: LF
        }, {
          retries: 2
        });
        if ("ok" !== yF.outcome) throw new Error(`Creator products answered ${yF.outcome}`);
        return {
          schematicId: LF,
          ownerDbId: yF.ownerDbId,
          products: yF.products
        }
      }(LF, FF)), [LF, FF], !yF, "Failed to load creator products", {
        keepOnReload: LF => LF.schematicId === FF
      });
      return {
        state: uF,
        onProduct: (0, EF.useCallback)((FF => {
          HF((LF => ({
            ...LF,
            products: (0, pF.d)(LF.products, FF)
          })))
        }), [HF]),
        onDeleted: (0, EF.useCallback)((FF => {
          HF((LF => {
            const yF = LF.products.filter((LF => LF.sku !== FF.sku));
            return {
              ...LF,
              products: yF
            }
          }))
        }), [HF])
      }
    }

    function eF(FF, LF) {
      const {
        userContext: yF,
        isUserContextUpdating: uF
      } = (0, UF.e)(), [HF, NF] = (0, ZF.f)((async () => await async function(FF, LF) {
        const yF = await VF.b.makeSocialApiRequest("/social/creator-products/games", FF, void 0 === LF ? {} : {
          ownerDbId: LF
        }, {
          retries: 2
        });
        if ("ok" !== yF.outcome) throw new Error(`Creator product games answered ${yF.outcome}`);
        return yF.games
      }(yF, FF)), [yF, FF], LF && !uF, "Failed to load creator products");
      return {
        state: HF,
        onProduct: (0, EF.useCallback)((FF => {
          NF((LF => LF.map((LF => LF.schematicId !== FF.schematicId ? LF : {
            ...LF,
            products: (0, pF.d)(LF.products, FF)
          }))))
        }), [NF])
      }
    }
  },
  9854: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      f: () => UF,
      i: () => pF
    });
    var EF = yF(1275),
      VF = yF(2038);

    function UF(FF) {
      return (0, VF.p)((0, EF.e)(FF), "monetise")
    }

    function ZF(FF) {
      return `${VF.r.monetise}/${encodeURIComponent(FF)}`
    }
    const pF = "/docs/how-to-monetise-your-game"
  },
  7780: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF
    });
    var EF = yF(70);
    let VF = null;

    function UF() {
      const [FF, LF] = (0, EF.useState)(null);
      return (0, EF.useEffect)((() => {
        let FF = !1;
        return VF ??= Promise.all([yF.e(100), yF.e(102), yF.e(101), yF.e(103), yF.e(99), yF.e(39), yF.e(176)]).then((() => yF(43122))), VF.then((yF => {
          FF || LF(yF)
        }), (FF => {
          console.error("Could not load the default textures", FF), VF = null
        })), () => {
          FF = !0
        }
      }), []), FF
    }
  },
  9684: (FF, LF, yF) => {
    function EF(FF) {
      let LF = UF[FF];
      const yF = FF.split(" ");
      if (yF.splice(yF.length - 2, 2), yF.length > 0) {
        const FF = yF.join(" "),
          EF = VF[FF];
        EF && (LF = EF)
      }
      return LF
    }
    yF.d(LF, {
      e: () => UF,
      f: () => EF
    });
    const VF = {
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
      UF = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9838: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = {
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
  9670: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => eF,
      f: () => bF,
      j: () => JF,
      m: () => rF,
      q: () => AF
    });
    var EF = yF(9676),
      VF = yF(9686),
      UF = yF(9684),
      ZF = yF(144);
    const pF = new Set(["Air", "Unloaded", "temp"]),
      uF = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      HF = new Set(EF.e);

    function NF(FF) {
      var LF;
      return !pF.has(FF) && !uF.test(FF) && (null === (LF = (0, ZF.b)(VF.g, FF)) || void 0 === LF ? void 0 : LF.name) === FF
    }

    function rF(FF) {
      return HF.has(FF)
    }

    function AF(FF) {
      return NF(FF) || rF(FF)
    }
    const CF = ["SuperGem", "MemberCore"];

    function JF(FF) {
      return CF.includes(FF)
    }
    let GF = null;

    function eF() {
      return GF ??= Object.keys(VF.g).filter(NF).sort(((FF, LF) => Number(void 0 === VF.g[FF].type) - Number(void 0 === VF.g[LF].type))), GF
    }

    function bF(FF) {
      var LF, yF;
      return ("GrayscaleArmour" === (null === (LF = (0, ZF.b)(VF.g, FF)) || void 0 === LF ? void 0 : LF.type) || Object.hasOwn(UF.e, FF)) && null !== (yF = (0, UF.f)(FF)) && void 0 !== yF ? yF : null
    }
  },
  9652: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => EF,
      B: () => UF,
      e: () => CF,
      h: () => AF,
      k: () => pF,
      l: () => rF,
      p: () => HF,
      s: () => NF,
      v: () => ZF,
      x: () => uF
    });
    const EF = 32,
      VF = new RegExp(`^[a-z0-9_]{1,${EF}}$`);

    function UF(FF) {
      return "string" === typeof FF && VF.test(FF)
    }
    const ZF = 40,
      pF = 200,
      uF = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      HF = {
        product: 30,
        membership: 5
      },
      NF = 100,
      rF = 20;

    function AF(FF) {
      return void 0 !== FF.draft && null !== FF.draft && "rejected" !== FF.status
    }

    function CF(FF) {
      return "pendingReview" === FF.status && (void 0 === FF.reviewedAt || null === FF.reviewedAt)
    }
  },
  9676: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => VF
    });
    const EF = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      VF = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  9810: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      e: () => UF
    });
    var EF = yF(9733);
    const VF = "Air",
      UF = Object.freeze(new EF.e(VF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9635: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);