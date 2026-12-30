export const id = 129;
export const ids = [129];
export const modules = {
  10441: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD
    });
    var cD = aD(70),
      mD = aD(1522),
      kD = aD(2025),
      TD = aD(1877),
      vD = aD(2012),
      nD = aD(8743),
      sD = aD(1454),
      ID = aD(7997),
      uD = aD(1435);

    function yD(DD) {
      let {
        close: ED,
        mode: aD
      } = DD;
      const {
        t: yD,
        selectedLanguage: SD
      } = (0, mD.H)(), {
        userContext: CD
      } = (0, sD.d)(), [FD, jD] = (0, cD.useState)(null), [VD, eD] = (0, cD.useState)(0), [bD, WD] = (0, cD.useState)(null), [wD, MD] = (0, cD.useState)(!1), [AD, PD] = (0, cD.useState)(null), ND = "ok" === (null === FD || void 0 === FD ? void 0 : FD.outcome) ? FD.agreement.version : null, GD = null !== ND && ND === bD, tD = "read" !== aD.kind || null !== ND && ND !== aD.accepted.version ? null : aD.accepted, KD = (0, cD.useCallback)((() => {
        WD(ND)
      }), [ND]), HD = () => {
        eD((DD => DD + 1))
      }, QD = "refused" === (null === AD || void 0 === AD ? void 0 : AD.kind) ? "ok" === (null === FD || void 0 === FD ? void 0 : FD.outcome) && (FD.agreement.version === AD.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : AD && "creatorMonetise:acceptFailed";
      (0, cD.useEffect)((() => {
        let DD = !0;
        return jD(null), ID.h.load(CD).then((ED => {
          DD && jD(ED)
        })).catch((() => {
          DD && jD({
            outcome: "failed"
          })
        })), () => {
          DD = !1
        }
      }), [CD, VD]);
      return (0, uD.jsxs)(TD.h, {
        close: ED,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: tD ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: tD ? {
          subtitle: {
            date: (0, mD.d)(SD.code, "creatorMonetise:agreementAcceptedOn", tD.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== tD,
        confirm: tD ? void 0 : {
          text: GD ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !GD || wD,
          loading: wD,
          onClick: () => {
            "ok" === (null === FD || void 0 === FD ? void 0 : FD.outcome) && (MD(!0), PD(null), (0, ID.e)(CD, FD.agreement.version).then((DD => {
              if ("accepted" === DD.outcome) {
                var cD;
                if ("accept" === aD.kind) null === (cD = aD.onAccepted) || void 0 === cD || cD.call(aD);
                ED()
              } else "refused" === DD.outcome ? (PD({
                kind: "refused",
                version: FD.agreement.version
              }), MD(!1), HD()) : (PD({
                kind: "failed"
              }), MD(!1));
              "failed" !== DD.outcome && ID.l.answered(CD, DD.status)
            })).catch((DD => {
              console.error("Failed to accept the creator agreement", DD), PD({
                kind: "failed"
              }), MD(!1)
            })))
          }
        },
        cancel: tD ? void 0 : {
          text: "general:cancel",
          onClick: ED
        },
        footer: QD && (0, uD.jsx)("div", {
          className: "CreatorAgreementError",
          children: yD(QD)
        }),
        children: ["ok" === (null === FD || void 0 === FD ? void 0 : FD.outcome) && (0, uD.jsx)(nD.b, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: KD,
          children: FD.agreement.sections.map((DD => {
            let {
              title: ED,
              paragraphs: aD
            } = DD;
            return (0, uD.jsxs)("section", {
              children: [(0, uD.jsx)("h3", {
                children: ED
              }), aD.map(((DD, ED) => (0, uD.jsx)("p", {
                children: DD
              }, ED)))]
            }, ED)
          }))
        }), "ok" !== (null === FD || void 0 === FD ? void 0 : FD.outcome) && (0, uD.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === FD && (0, uD.jsx)(kD.c, {}), "refused" === (null === FD || void 0 === FD ? void 0 : FD.outcome) && yD("creatorMonetise:acceptRefused"), "failed" === (null === FD || void 0 === FD ? void 0 : FD.outcome) && (0, uD.jsxs)(uD.Fragment, {
            children: [yD("creatorMonetise:agreementFailed"), (0, uD.jsx)(vD.h, {
              padDefaultFocus: !0,
              onClick: HD,
              children: yD("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  10447: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD
    });
    aD(10411);
    var cD = aD(1522),
      mD = aD(10452),
      kD = aD(1435);

    function TD(DD, ED, aD) {
      return "deletionPending" === aD.reason ? DD("creatorMonetise:heldDeletionPending") : null === aD.until ? DD("creatorMonetise:heldBanned") : DD("creatorMonetise:heldBannedUntil", {
        date: (0, cD.d)(ED, "creatorMonetise:heldBannedUntil", aD.until, {
          dateStyle: "medium"
        })
      })
    }

    function vD(DD) {
      let {
        status: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: vD
      } = (0, cD.H)();
      return null === ED.revokedAt && null !== ED.hold ? (0, kD.jsx)("div", {
        className: "StudioPageMessage",
        children: TD(aD, vD.code, ED.hold)
      }) : (null === ED.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", ED.dbId), (0, kD.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, kD.jsx)(mD.d, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10706: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD
    });
    var cD = aD(70),
      mD = aD(10489),
      kD = aD(1911),
      TD = aD(2932),
      vD = aD(1435);
    const nD = (0, cD.memo)((function(DD) {
      var ED;
      let {
        name: aD,
        assets: nD
      } = DD;
      const sD = (0, mD.j)(aD),
        ID = sD ? null : null !== (ED = null === nD || void 0 === nD ? void 0 : nD.getItemIconUrl(aD)) && void 0 !== ED ? ED : null,
        uD = (0, mD.e)(aD),
        [yD, SD] = (0, cD.useState)(null),
        CD = null !== ID && ID !== yD ? ID : null,
        FD = () => {
          console.warn(`Creator product icon: could not load ${aD}'s texture`), SD(CD)
        };
      return (0, vD.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [sD && (0, vD.jsx)(kD.e, {
          name: aD
        }), null !== CD && null !== uD && (0, vD.jsx)(TD.e, {
          url: CD,
          colour: `rgb(${uD.join(", ")})`,
          alt: "",
          onError: FD
        }), null !== CD && null === uD && (0, vD.jsx)("img", {
          src: CD,
          alt: "",
          loading: "lazy",
          onError: FD
        })]
      })
    }))
  },
  10680: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      i: () => TD
    });
    var cD = aD(4904),
      mD = aD(1435);

    function kD(DD) {
      let {
        kind: ED
      } = DD;
      return "product" === ED ? (0, mD.jsx)(cD.g, {}) : (0, mD.jsx)(cD.e, {})
    }

    function TD(DD) {
      let {
        kind: ED,
        price: aD
      } = DD;
      return (0, mD.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, mD.jsx)(kD, {
          kind: ED
        }), aD.toLocaleString()]
      })
    }
  },
  10673: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => hD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(10471),
      vD = aD(1522),
      nD = aD(1911),
      sD = aD(1583),
      ID = aD(2012),
      uD = aD(1454),
      yD = aD(148),
      SD = aD(2040),
      CD = aD(2025),
      FD = aD(1877),
      jD = aD(4008),
      VD = aD(8743),
      eD = aD(10254),
      bD = aD(10680),
      WD = aD(10459),
      wD = aD(10686),
      MD = aD(1435);

    function AD(DD, ED) {
      const aD = Math.floor((Date.now() - ED) / yD.g);
      return aD < 1 ? DD("creatorMonetise:memberJoinedToday") : DD(1 === aD ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: aD
      })
    }
    const PD = (0, kD.memo)((function(DD) {
      let {
        member: ED,
        isOwn: aD
      } = DD;
      const {
        t: cD
      } = (0, vD.H)(), {
        memberSince: mD,
        cores: kD,
        renews: TD
      } = ED;
      return (0, MD.jsxs)(sD.c, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, MD.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, MD.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, wD.b)(cD, ED.name, ED.isCreator, aD)
          }), (0, MD.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, MD.jsx)("span", {
              children: AD(cD, mD)
            }), (0, MD.jsx)(bD.i, {
              kind: "membership",
              price: kD
            })]
          })]
        }), null !== TD && (0, MD.jsx)("span", {
          className: TD ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: cD(TD ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function ND(DD) {
      let {
        close: ED,
        membershipName: aD,
        isOwn: cD,
        firstLoad: mD,
        load: TD
      } = DD;
      const {
        t: nD
      } = (0, vD.H)(), [sD, uD] = (0, kD.useState)(0), yD = (0, eD.d)((() => 0 === sD ? mD : TD()), [sD], !0, "Failed to load a membership's members"), SD = "loaded" === yD.status && yD.data.length > 0 ? yD.data : null;
      return (0, MD.jsxs)(FD.h, {
        close: ED,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: aD
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== SD && (0, MD.jsx)(VD.b, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, MD.jsx)(jD.e, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [SD],
            children: SD.map(((DD, ED) => (0, MD.jsx)(PD, {
              member: DD,
              isOwn: cD
            }, ED)))
          })
        }), null === SD && (0, MD.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === yD.status && (0, MD.jsx)(CD.c, {}), "loaded" === yD.status && nD("creatorMonetise:membersNone"), "error" === yD.status && (0, MD.jsxs)(MD.Fragment, {
            children: [nD("creatorMonetise:membersFailed"), (0, MD.jsx)(ID.h, {
              padDefaultFocus: !0,
              onClick: () => {
                uD((DD => DD + 1))
              },
              children: nD("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function GD(DD) {
      var ED, aD;
      let {
        product: cD,
        label: mD,
        isOwn: TD
      } = DD;
      const {
        userContext: vD
      } = (0, uD.d)(), [nD, sD] = (0, kD.useState)(null), {
        schematicId: ID,
        sku: yD
      } = cD, CD = (0, kD.useCallback)((() => (0, WD.t)(vD, ID, yD)), [vD, ID, yD]), FD = (0, kD.useCallback)((() => {
        sD(null)
      }), []);
      return (0, MD.jsxs)(MD.Fragment, {
        children: [(0, MD.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, SD.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: yD
          }),
          onClick: () => {
            const DD = CD();
            DD.catch((() => {})), sD(DD)
          },
          children: mD
        }), null !== nD && (0, MD.jsx)(ND, {
          close: FD,
          membershipName: null !== (ED = null === (aD = cD.live) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : yD,
          isOwn: TD,
          firstLoad: nD,
          load: CD
        })]
      })
    }
    var tD = aD(10692),
      KD = aD(10706),
      HD = aD(10713),
      QD = aD(10722),
      rD = aD(10698),
      qD = aD(10404);

    function BD(DD) {
      let {
        product: ED,
        write: aD
      } = DD;
      const {
        t: cD
      } = (0, vD.H)(), {
        userContext: mD
      } = (0, uD.d)(), {
        busy: kD,
        asking: TD,
        act: sD,
        ask: yD
      } = aD;
      return (0, MD.jsxs)(ID.U, {
        disabled: kD || TD,
        padDestructive: !0,
        onClick: () => {
          yD((0, rD.i)(ED), (DD => {
            DD && sD((0, rD.m)(mD, ED))
          }))
        },
        children: [(0, MD.jsx)(nD.e, {
          name: "trash-can"
        }), cD("general:delete")]
      })
    }

    function JD(DD) {
      let {
        product: ED,
        draft: aD,
        write: cD
      } = DD;
      const {
        t: mD
      } = (0, vD.H)(), {
        userContext: kD
      } = (0, uD.d)(), {
        busy: TD,
        asking: sD,
        act: yD
      } = cD;
      return (0, MD.jsxs)(ID.Y, {
        disabled: TD || sD,
        onClick: () => {
          yD((0, rD.q)(kD, ED, aD))
        },
        children: [(0, MD.jsx)(nD.e, {
          name: "rotate-right"
        }), mD("creatorMonetise:resubmit")]
      })
    }

    function RD(DD) {
      let {
        product: ED,
        write: aD,
        onEdit: cD
      } = DD;
      const {
        t: kD
      } = (0, vD.H)(), sD = (0, qD.j)(), uD = "rejected" === ED.status ? ED.draft : null;
      return (0, MD.jsxs)("div", {
        className: mD()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== uD
        }),
        children: [(0, TD.b)(ED) && (0, MD.jsx)(BD, {
          product: ED,
          write: aD
        }), null !== uD && (0, MD.jsx)(JD, {
          product: ED,
          draft: uD,
          write: aD
        }), (0, MD.jsxs)(ID.Y, {
          disabled: sD,
          onClick: () => {
            cD(ED.sku)
          },
          children: [(0, MD.jsx)(nD.e, {
            name: "pen"
          }), kD("general:edit")]
        })]
      })
    }
    var XD = aD(10660);

    function oD(DD) {
      var ED;
      let {
        listing: aD,
        sku: cD
      } = DD;
      const {
        t: mD
      } = (0, vD.H)();
      return (0, MD.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, MD.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (ED = null === aD || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : cD
        }), null !== aD && "" !== aD.description && (0, MD.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: aD.description
        }), (0, MD.jsx)("div", {
          className: "CreatorProductRowSku",
          children: mD("creatorMonetise:skuShort", {
            sku: cD
          })
        })]
      })
    }

    function LD(DD) {
      let {
        field: ED,
        kind: aD,
        draft: cD,
        assets: mD
      } = DD;
      const {
        t: kD
      } = (0, vD.H)();
      switch (ED) {
        case "name":
          return (0, MD.jsx)(MD.Fragment, {
            children: cD.name
          });
        case "description":
          return (0, MD.jsx)(MD.Fragment, {
            children: "" === cD.description ? kD("creatorMonetise:devNoDescription") : cD.description
          });
        case "icon":
          return (0, MD.jsx)(KD.e, {
            name: cD.icon,
            assets: mD
          });
        case "price":
          return (0, MD.jsx)(bD.i, {
            kind: aD,
            price: cD.price
          })
      }
    }

    function xD(DD) {
      let {
        kind: ED,
        live: aD,
        draft: cD,
        assets: mD
      } = DD;
      const {
        t: TD
      } = (0, vD.H)();
      return (0, MD.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, XD.h)(aD, cD).map((DD => (0, MD.jsxs)(kD.Fragment, {
          children: [(0, MD.jsx)("dt", {
            children: TD(`creatorMonetise:devNew_${DD}`)
          }), (0, MD.jsx)("dd", {
            children: (0, MD.jsx)(LD, {
              field: DD,
              kind: ED,
              draft: cD,
              assets: mD
            })
          })]
        }, DD)))
      })
    }

    function iD(DD) {
      let {
        product: ED,
        assets: aD,
        write: cD
      } = DD;
      const {
        t: mD
      } = (0, vD.H)(), {
        userContext: kD
      } = (0, uD.d)(), {
        busy: sD,
        asking: yD,
        act: SD,
        ask: CD
      } = cD;
      return (0, TD.h)(ED) ? (0, MD.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== ED.draft && null !== ED.live && (0, MD.jsx)(xD, {
          kind: ED.kind,
          live: ED.live,
          draft: ED.draft,
          assets: aD
        }), (0, MD.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, MD.jsxs)(ID.m, {
            loading: sD,
            disabled: yD,
            onClick: () => {
              SD((0, rD.t)(kD, ED, "approve"))
            },
            children: [(0, MD.jsx)(nD.e, {
              name: "check"
            }), mD("creatorMonetise:approve")]
          }), (0, MD.jsxs)(ID.R, {
            disabled: sD || yD,
            onClick: () => {
              CD((0, rD.e)(ED), (DD => {
                null !== DD && SD((0, rD.t)(kD, ED, "reject", DD))
              }))
            },
            children: [(0, MD.jsx)(nD.e, {
              name: "xmark"
            }), mD("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function zD(DD, ED, aD, cD) {
      return !ED || cD || aD && !DD.disabledByDeveloper ? aD && (0, XD.e)(DD, !1) ? "owner" : null : "developer"
    }

    function fD(DD) {
      let {
        product: ED,
        seller: aD,
        write: cD
      } = DD;
      const {
        userContext: mD
      } = (0, uD.d)(), {
        busy: kD,
        asking: TD,
        act: vD,
        ask: nD
      } = cD;
      return null === aD ? null : (0, MD.jsx)(tD.d, {
        product: ED,
        disabled: kD || TD,
        asDeveloper: "developer" === aD,
        askStop: () => {
          nD((0, rD.k)(ED), (DD => {
            DD && vD((0, rD.v)(mD, ED, !1))
          }))
        },
        act: vD
      })
    }

    function lD(DD) {
      let {
        product: ED,
        count: aD,
        isOwn: cD
      } = DD;
      const {
        t: mD
      } = (0, vD.H)();
      if (null === ED.live) return null;
      if ("product" === ED.kind) return (0, MD.jsx)(HD.g, {
        schematicId: ED.schematicId,
        sku: ED.sku,
        name: ED.live.name,
        count: aD,
        isOwn: cD
      });
      if (null === aD) return null;
      const kD = mD(1 === aD ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: aD
      });
      return 0 === aD ? (0, MD.jsx)("span", {
        className: "CreatorProductRowCount",
        children: kD
      }) : (0, MD.jsx)(GD, {
        product: ED,
        label: kD,
        isOwn: cD
      })
    }
    const hD = (0, kD.memo)((function(DD) {
      var ED;
      let {
        product: aD,
        count: cD,
        assets: vD,
        isDeveloper: nD,
        onEdit: ID,
        onProduct: uD,
        onDeleted: yD,
        inReviewQueue: SD = !1
      } = DD;
      const CD = (0, qD.j)(),
        FD = function(DD, ED) {
          const [aD, cD] = (0, kD.useState)(!1), [mD, TD] = (0, kD.useState)(!1);
          return {
            busy: aD,
            asking: mD,
            act: aD => {
              cD(!0), aD.then((aD => {
                if (cD(!1), "deleted" in aD) return void ED(aD.deleted);
                const {
                  product: mD,
                  problemKey: kD
                } = aD;
                null !== mD && DD(mD), null !== kD && (0, rD.b)(kD)
              }))
            },
            ask: (DD, ED) => {
              TD(!0), DD.then((DD => {
                TD(!1), ED(DD)
              }))
            }
          }
        }(uD, yD),
        jD = void 0 !== ID,
        VD = null !== (ED = aD.live) && void 0 !== ED ? ED : aD.draft;
      return (0, MD.jsxs)(sD.c, {
        level: 2,
        surface: "card",
        as: "li",
        className: mD()("CreatorProductRow", {
          CreatorProductRowReviewing: nD && (0, TD.h)(aD)
        }),
        children: [(0, MD.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== VD && (0, MD.jsx)(KD.e, {
            name: VD.icon,
            assets: vD
          }), (0, MD.jsx)(oD, {
            listing: VD,
            sku: aD.sku
          }), (0, MD.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, MD.jsx)(lD, {
              product: aD,
              count: cD,
              isOwn: jD
            }), null !== VD && (0, MD.jsx)(bD.i, {
              kind: aD.kind,
              price: VD.price
            }), (0, MD.jsx)(QD.c, {
              product: aD,
              inReviewQueue: SD
            }), (0, MD.jsx)(fD, {
              product: aD,
              seller: zD(aD, nD, jD, SD),
              write: FD
            })]
          }), void 0 !== ID && (0, MD.jsx)(RD, {
            product: aD,
            write: CD ? {
              ...FD,
              busy: !0
            } : FD,
            onEdit: CD ? () => {} : ID
          })]
        }), (0, MD.jsx)(QD.e, {
          product: aD
        }), nD && (0, MD.jsx)(iD, {
          product: aD,
          assets: vD,
          write: FD
        })]
      })
    }))
  },
  10692: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD,
      e: () => SD
    });
    var cD = aD(1522),
      mD = aD(1877),
      kD = aD(2012),
      TD = aD(1454),
      vD = aD(10698),
      nD = aD(10660),
      sD = aD(10404),
      ID = aD(1435);

    function uD(DD) {
      let {
        product: ED,
        disabled: aD,
        act: mD
      } = DD;
      const {
        t: nD
      } = (0, cD.H)(), {
        userContext: uD
      } = (0, TD.d)(), yD = (0, sD.j)();
      return (0, ID.jsx)(kD.h, {
        disabled: aD || yD,
        onClick: yD ? void 0 : () => {
          mD((0, vD.v)(uD, ED, !0))
        },
        children: nD("creatorMonetise:sellAgain")
      })
    }

    function yD(DD) {
      let {
        product: ED,
        disabled: aD,
        asDeveloper: mD,
        askStop: sD,
        act: yD
      } = DD;
      const {
        t: SD
      } = (0, cD.H)(), {
        userContext: CD
      } = (0, TD.d)();
      return (0, nD.u)(ED, mD) ? (0, ID.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === ED.status && (0, ID.jsx)(kD.U, {
          disabled: aD,
          padDestructive: !0,
          onClick: sD,
          children: SD("creatorMonetise:stop")
        }), (0, nD.e)(ED, mD) && (0, ID.jsx)(uD, {
          product: ED,
          disabled: aD,
          act: yD
        }), mD && (0, nD.v)(ED) && (0, ID.jsx)(kD.U, {
          disabled: aD,
          padDestructive: !0,
          onClick: () => {
            yD((0, vD.v)(CD, ED, !1))
          },
          children: SD("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function SD(DD) {
      let {
        product: ED,
        saving: aD,
        answer: cD,
        act: kD,
        onKeep: nD
      } = DD;
      const {
        userContext: sD
      } = (0, TD.d)(), {
        confirmText: uD,
        cancelText: yD,
        ...SD
      } = (0, vD.n)(ED, !1);
      return (0, ID.jsx)(mD.h, {
        close: nD,
        disablePressBackgroundToClose: aD,
        className: "CreatorProductEditorStop",
        ...SD,
        confirm: {
          text: uD,
          loading: aD,
          onClick: () => {
            kD((0, vD.v)(sD, ED, !1))
          }
        },
        cancel: {
          text: yD,
          disabled: aD,
          onClick: nD
        },
        footer: cD
      })
    }
  },
  10713: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => KD,
      g: () => tD
    });
    aD(10411);
    var cD = aD(70),
      mD = aD(2040),
      kD = aD(1522),
      TD = aD(1399),
      vD = aD.n(TD),
      nD = aD(10471),
      sD = aD(1911),
      ID = aD(2025),
      uD = aD(1877),
      yD = aD(4904),
      SD = aD(1583),
      CD = aD(2012),
      FD = aD(1454),
      jD = aD(10254),
      VD = aD(10667),
      eD = aD(10459),
      bD = aD(10719),
      WD = aD(10686),
      wD = aD(1435);
    const MD = (0, cD.memo)((function(DD) {
      let {
        sale: {
          title: ED,
          purchase: aD,
          priceSuperGems: cD,
          undone: mD
        },
        isOwn: TD
      } = DD;
      const {
        t: nD,
        selectedLanguage: sD
      } = (0, kD.H)(), ID = (0, WD.b)(nD, aD.buyerName, aD.byCreator, TD);
      return (0, wD.jsxs)(SD.c, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, wD.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, wD.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: null !== ED && void 0 !== ED ? ED : ID
          }), (0, wD.jsxs)("span", {
            className: "CreatorPayoutLineWhere",
            children: [void 0 !== ED && (0, wD.jsx)("span", {
              className: "CreatorPayoutLineWho",
              children: (0, wD.jsx)("span", {
                className: "CreatorPayoutLineBuyer",
                children: ID
              })
            }), (0, wD.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, bD.d)(sD.code, aD.at)
            })]
          })]
        }), (0, wD.jsxs)("span", {
          className: vD()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== mD
          }),
          children: [(0, wD.jsx)(yD.g, {}), cD.toLocaleString(), null !== mD && (0, wD.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: nD(`creatorPayout:reason_${mD}`)
          })]
        })]
      })
    }));

    function AD(DD) {
      var ED;
      let {
        name: aD,
        isOwn: mD,
        getPage: TD,
        close: vD
      } = DD;
      const {
        t: yD
      } = (0, kD.H)(), {
        isUserContextUpdating: SD
      } = (0, FD.d)(), [VD, eD] = (0, cD.useState)(0), [bD, WD] = (0, jD.f)((async () => await TD(null)), [TD, VD], !SD, "Failed to load a creator's sales"), [AD, PD] = (0, cD.useState)(!1), [ND, GD] = (0, cD.useState)(!1), tD = "loaded" === bD.status ? bD.data : null, KD = null !== (ED = null === tD || void 0 === tD ? void 0 : tD.before) && void 0 !== ED ? ED : null;
      return (0, wD.jsx)(uD.h, {
        close: vD,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: aD
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, wD.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === bD.status && (0, wD.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, wD.jsx)(ID.c, {})
          }), "error" === bD.status && (0, wD.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [yD("creatorMonetise:salesOfFailed"), (0, wD.jsx)(CD.h, {
              onClick: () => {
                eD((DD => DD + 1))
              },
              children: yD("general:tryAgain")
            })]
          }), null !== tD && 0 === tD.sales.length && (0, wD.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: yD("creatorMonetise:salesOfNone")
          }), void 0 !== (null === tD || void 0 === tD ? void 0 : tD.totals) && tD.sales.length > 0 && (0, wD.jsx)("p", {
            className: "CreatorSkuSalesTotals",
            children: yD(tD.totals.undone > 0 ? "creatorMonetise:salesOfTotalUndone" : "creatorMonetise:rowSales", {
              count: tD.totals.sold,
              undone: tD.totals.undone
            })
          }), null !== tD && tD.sales.length > 0 && (0, wD.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: tD.sales.map((DD => (0, wD.jsx)(MD, {
              sale: DD,
              isOwn: mD
            }, DD.index)))
          }), null !== KD && (0, wD.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [ND && (0, wD.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: yD("creatorMonetise:salesOfFailed")
            }), (0, wD.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: AD,
              onClick: () => {
                var DD;
                DD = KD, PD(!0), GD(!1), TD(DD).then((ED => {
                  WD((aD => aD.before === DD ? {
                    ...aD,
                    sales: [...aD.sales, ...ED.sales],
                    before: ED.before
                  } : aD))
                })).catch((DD => {
                  console.error("Failed to load more of a creator's sales", DD), GD(!0)
                })).finally((() => {
                  PD(!1)
                }))
              },
              children: [yD("creatorPayout:showMore", {
                count: Math.min(KD, nD.B)
              }), (0, wD.jsx)(sD.e, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function PD(DD) {
      let {
        schematicId: ED,
        sku: aD,
        name: mD,
        isOwn: kD,
        close: TD
      } = DD;
      const {
        userContext: vD
      } = (0, FD.d)(), nD = (0, cD.useCallback)((DD => (0, eD.B)(vD, ED, aD, DD)), [vD, ED, aD]);
      return (0, wD.jsx)(AD, {
        name: mD,
        isOwn: kD,
        getPage: nD,
        close: TD
      })
    }

    function ND(DD) {
      let {
        schematicId: ED,
        name: aD,
        onSold: mD,
        close: kD
      } = DD;
      const {
        userContext: TD
      } = (0, FD.d)(), vD = (0, cD.useCallback)((async DD => {
        const aD = await (0, eD.j)(TD, ED, DD);
        return null === DD && (mD(aD.sold), (0, VD.e)(TD, ED, aD.sold)), {
          sales: aD.sales.map((DD => {
            var ED;
            return {
              ...DD,
              title: null !== (ED = DD.productName) && void 0 !== ED ? ED : DD.sku
            }
          })),
          before: aD.before,
          totals: {
            sold: aD.sold,
            undone: aD.undone
          }
        }
      }), [TD, ED, mD]);
      return (0, wD.jsx)(AD, {
        name: aD,
        isOwn: !1,
        getPage: vD,
        close: kD
      })
    }

    function GD(DD) {
      let {
        count: ED,
        analyticsId: aD,
        renderPopup: TD
      } = DD;
      const {
        t: vD
      } = (0, kD.H)(), [nD, sD] = (0, cD.useState)(!1);
      return (0, wD.jsxs)(wD.Fragment, {
        children: [null !== ED && (0, wD.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, mD.getAnalyticsClickAttributes)({
            id: aD
          }),
          onClick: () => {
            sD(!0)
          },
          children: vD("creatorMonetise:rowSales", {
            count: ED
          })
        }), nD && TD((() => {
          sD(!1)
        }))]
      })
    }

    function tD(DD) {
      let {
        schematicId: ED,
        sku: aD,
        name: cD,
        count: mD,
        isOwn: kD
      } = DD;
      return (0, wD.jsx)(GD, {
        count: mD,
        analyticsId: "studio_monetise.product_sales",
        renderPopup: DD => (0, wD.jsx)(PD, {
          schematicId: ED,
          sku: aD,
          name: cD,
          isOwn: kD,
          close: DD
        })
      })
    }

    function KD(DD) {
      let {
        schematicId: ED,
        name: aD,
        count: mD
      } = DD;
      const [kD, TD] = (0, cD.useState)(mD);
      return (0, cD.useEffect)((() => {
        TD(mD)
      }), [mD]), (0, wD.jsx)(GD, {
        count: kD,
        analyticsId: "studio_monetise.game_sales",
        renderPopup: DD => (0, wD.jsx)(ND, {
          schematicId: ED,
          name: aD,
          onSold: TD,
          close: DD
        })
      })
    }
  },
  10722: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      e: () => uD,
      f: () => yD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1522),
      TD = aD(10660),
      vD = aD(10680),
      nD = aD(10452),
      sD = aD(1435);

    function ID(DD) {
      let {
        product: ED,
        inReviewQueue: aD
      } = DD;
      const {
        t: cD
      } = (0, kD.H)();
      return (0, sD.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, TD.l)(ED, aD).map((DD => (0, sD.jsx)("span", {
          className: mD()("CreatorProductBadge", `CreatorProductBadge_${DD}`),
          children: cD(`creatorMonetise:badge_${DD}`)
        }, DD)))
      })
    }

    function uD(DD) {
      let {
        product: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)();
      return null === ED.rejectionReason ? null : (0, sD.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === ED.rejectionReason ? aD("creatorMonetise:rejectedNoReason") : aD("creatorMonetise:rejectedBecause", {
          reason: ED.rejectionReason
        })
      })
    }

    function yD(DD) {
      let {
        product: ED,
        action: aD
      } = DD;
      const {
        t: cD
      } = (0, kD.H)(), mD = function(DD) {
        return "approved" === DD.status ? null !== DD.draft ? null : (0, TD.q)(DD) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, TD.B)(DD) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === DD.status ? "creatorMonetise:statusLine_rejected" : "disabled" === DD.status ? "product" === DD.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === DD.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(ED), yD = (0, TD.B)(ED);
      return (0, sD.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, sD.jsx)(ID, {
          product: ED,
          inReviewQueue: !1
        }), null !== mD && (0, sD.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [yD && (0, sD.jsx)(nD.d, {
            translationKey: mD
          }), !yD && cD(mD)]
        }), null !== ED.draft && null !== ED.live && (0, sD.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [cD("creatorMonetise:sellingNow", {
            name: ED.live.name
          }), (0, sD.jsx)(vD.i, {
            kind: ED.kind,
            price: ED.live.price
          })]
        }), (0, sD.jsx)(uD, {
          product: ED
        }), aD]
      })
    }
  },
  10452: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD
    });
    aD(10411);
    var cD = aD(1522),
      mD = aD(2368),
      kD = aD(10404),
      TD = aD(1435);
    const vD = "help@bloxd.io";

    function nD(DD) {
      let {
        translationKey: ED
      } = DD;
      const {
        t: aD
      } = (0, cD.H)(), nD = (0, kD.j)(), [sD, ID] = (0, mD.c)(aD, ED, "email");
      return (0, TD.jsxs)(TD.Fragment, {
        children: [sD, nD && (0, TD.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff",
          children: vD
        }), !nD && (0, TD.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${vD}`,
          children: vD
        }), ID]
      })
    }
  },
  10667: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => uD,
      i: () => yD
    });
    var cD = aD(70),
      mD = aD(10471),
      kD = aD(1454),
      TD = aD(10459);
    const vD = 3e4,
      nD = 3e5;

    function sD(DD) {
      const ED = [];
      for (let aD = 0; aD < DD.length; aD += mD.e) ED.push(DD.slice(aD, aD + mD.e));
      return ED
    }
    const ID = new WeakMap;
    async function uD(DD, ED, aD) {
      var cD, mD;
      const kD = ID.get(DD),
        TD = await (null === kD || void 0 === kD || null === (cD = kD.get(ED)) || void 0 === cD ? void 0 : cD.answer);
      (null === TD || void 0 === TD || null === (mD = TD.get(ED)) || void 0 === mD ? void 0 : mD.sold) !== aD && (null === kD || void 0 === kD || kD.delete(ED))
    }

    function yD(DD) {
      const {
        userContext: ED
      } = (0, kD.d)(), [aD, mD] = (0, cD.useState)(new Map), [uD, yD] = (0, cD.useState)(new Map), SD = DD.map((DD => {
        let {
          schematicId: ED
        } = DD;
        return ED
      })).join(",");
      return (0, cD.useEffect)((() => {
        if ("" === SD) return;
        const DD = SD.split(",");
        let aD = !1;
        for (const vD of function(DD, ED) {
            var aD;
            const cD = Date.now(),
              mD = null !== (aD = ID.get(DD)) && void 0 !== aD ? aD : new Map;
            ID.set(DD, mD);
            const kD = async ED => {
              const aD = new Map;
              try {
                for (const cD of await (0, TD.p)(DD, ED)) aD.set(cD.schematicId, cD)
              } catch (cD) {
                console.error("Failed to load games' sales counts", cD)
              }
              for (const DD of ED) aD.has(DD) || mD.delete(DD);
              return aD
            }, vD = ED.filter((DD => {
              var ED, aD;
              return cD - (null !== (ED = null === (aD = mD.get(DD)) || void 0 === aD ? void 0 : aD.readAt) && void 0 !== ED ? ED : -1 / 0) >= nD
            }));
            for (const TD of sD(vD)) {
              const DD = kD(TD);
              for (const ED of TD) mD.set(ED, {
                readAt: cD,
                answer: DD
              })
            }
            return [...new Set(ED.map((DD => mD.get(DD).answer)))]
          }(ED, DD)) vD.then((DD => {
          aD || mD((ED => new Map([...ED, ...DD])))
        }));
        const cD = () => {
          (async function(DD, ED) {
            const aD = await Promise.all(sD(ED).map((ED => (0, TD.l)(DD, ED))));
            return new Map(aD.flat().map((DD => {
              let {
                schematicId: ED,
                players: aD
              } = DD;
              return [ED, aD]
            })))
          })(ED, DD).then((DD => {
            aD || yD(DD)
          })).catch((DD => {
            console.error("Failed to load games' live players", DD)
          }))
        };
        cD();
        const kD = setInterval(cD, vD);
        return () => {
          aD = !0, clearInterval(kD)
        }
      }), [ED, SD]), DD => {
        var ED, cD;
        return {
          counts: null !== (ED = aD.get(DD)) && void 0 !== ED ? ED : null,
          players: null !== (cD = uD.get(DD)) && void 0 !== cD ? cD : null
        }
      }
    }
  },
  10698: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD,
      e: () => yD,
      i: () => ID,
      k: () => CD,
      m: () => nD,
      n: () => SD,
      q: () => sD,
      t: () => uD,
      v: () => vD
    });
    var cD = aD(1870),
      mD = aD(10480),
      kD = aD(10459);
    async function TD(DD, ED, aD) {
      try {
        const DD = await aD();
        return "saved" === DD.outcome ? {
          product: DD.product,
          problemKey: null
        } : "deleted" === DD.outcome || "conflict" === DD.outcome && null === DD.product ? {
          deleted: ED
        } : {
          product: "conflict" === DD.outcome ? DD.product : null,
          problemKey: (0, mD.t)(DD, !1).key
        }
      } catch (cD) {
        return console.error(`Failed to ${DD} a creator product`, cD), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function vD(DD, ED, aD) {
      return await TD("turn on or off", ED, (() => (0, kD.H)(DD, {
        schematicId: ED.schematicId,
        sku: ED.sku,
        enabled: aD,
        expectedVersion: ED.version
      })))
    }
    async function nD(DD, ED) {
      return await TD("delete", ED, (() => (0, kD.c)(DD, {
        schematicId: ED.schematicId,
        sku: ED.sku,
        expectedVersion: ED.version,
        submittedAt: ED.submittedAt,
        reviewedAt: ED.reviewedAt
      })))
    }
    async function sD(DD, ED, aD) {
      return await TD("resubmit", ED, (() => (0, kD.I)(DD, {
        schematicId: ED.schematicId,
        sku: ED.sku,
        kind: ED.kind,
        listing: aD,
        expectedVersion: ED.version
      })))
    }
    async function ID(DD) {
      var ED, aD;
      return !0 === await cD.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (ED = null === (aD = DD.draft) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : DD.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function uD(DD, ED, aD, cD) {
      return await TD(aD, ED, (() => (0, kD.D)(DD, {
        schematicId: ED.schematicId,
        sku: ED.sku,
        decision: aD,
        reason: cD,
        expectedVersion: ED.version,
        submittedAt: ED.submittedAt
      })))
    }
    async function yD(DD) {
      var ED, aD;
      const mD = await cD.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (ED = null === (aD = DD.draft) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : DD.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof mD && "submit" === (null === mD || void 0 === mD ? void 0 : mD.type) ? mD.value.trim() : null
    }

    function SD(DD, ED) {
      var aD, cD;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${ED?"stopLineDev":"stopLine"}_${DD.kind}`,
        textOpts: {
          title: {
            name: null !== (aD = null === (cD = DD.live) || void 0 === cD ? void 0 : cD.name) && void 0 !== aD ? aD : DD.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function CD(DD) {
      return !0 === await cD.NotificationProvider.showPromptPopup(SD(DD, !0)).getResult()
    }

    function FD(DD) {
      cD.NotificationProvider.showAlertPopup({
        title: DD
      })
    }
  },
  10480: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => VD,
      F: () => ID,
      b: () => yD,
      e: () => vD,
      h: () => jD,
      k: () => FD,
      n: () => sD,
      r: () => SD,
      t: () => WD,
      x: () => eD
    });
    var cD = aD(10471),
      mD = aD(10489),
      kD = aD(10484),
      TD = aD(10660);
    const vD = {
        nameMax: cD.s,
        descriptionMax: cD.j,
        productMin: cD.w.product.min.toLocaleString(),
        productMax: cD.w.product.max.toLocaleString(),
        membershipMin: cD.w.membership.min,
        membershipMax: cD.w.membership.max,
        skusMax: cD.q,
        pendingMax: cD.n
      },
      nD = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function sD(DD, ED) {
      var aD;
      return null !== (aD = (0, kD.o)(ED)) && void 0 !== aD ? aD : nD[DD]
    }

    function ID(DD) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: nD[DD],
        price: String(cD.w[DD].min)
      }
    }

    function uD(DD) {
      var ED;
      return null !== (ED = DD.draft) && void 0 !== ED ? ED : DD.live
    }

    function yD(DD) {
      const ED = uD(DD);
      return null === ED ? {
        ...ID(DD.kind),
        sku: DD.sku
      } : {
        sku: DD.sku,
        name: ED.name,
        description: ED.description,
        icon: ED.icon,
        price: String(ED.price)
      }
    }

    function SD(DD) {
      return DD.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, cD.z).replace(/_+$/, "")
    }

    function CD(DD) {
      const ED = DD.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(ED) ? Number(ED.replace(/[,.']/g, "")) : NaN
    }

    function FD(DD) {
      return {
        name: DD.name.trim(),
        description: DD.description.trim(),
        icon: DD.icon,
        price: CD(DD.price)
      }
    }

    function jD(DD, ED, aD) {
      const kD = {};
      null !== aD && ((0, cD.C)(ED.sku) ? aD.some((DD => DD.sku === ED.sku)) && (kD.sku = "creatorMonetise:skuTaken") : kD.sku = "" === ED.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const TD = ED.name.trim();
      "" === TD ? kD.name = "creatorMonetise:nameMissing" : TD.length > cD.s && (kD.name = "creatorMonetise:nameTooLong"), ED.description.trim().length > cD.j && (kD.description = "creatorMonetise:descriptionTooLong");
      const {
        min: vD,
        max: nD
      } = cD.w[DD], sD = CD(ED.price);
      return sD >= vD && sD <= nD || (kD.price = `creatorMonetise:priceRange_${DD}`), (0, mD.n)(ED.icon) || (kD.icon = "creatorMonetise:iconMissing"), kD
    }

    function VD(DD, ED) {
      const aD = uD(DD);
      return null !== aD && 0 === (0, TD.h)(aD, ED).length
    }

    function eD(DD, ED) {
      return null !== DD && VD(DD, FD(ED))
    }

    function bD(DD) {
      switch (DD.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${DD.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", DD), "creatorMonetise:saveFailed"
    }

    function WD(DD, ED) {
      if ("invalid" === DD.outcome) switch (DD.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: DD.problem, key: `creatorMonetise:invalid_${DD.problem}`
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
      return "conflict" === DD.outcome && ED ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: bD(DD)
      }
    }
  },
  10465: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      d: () => mD
    });
    var cD = aD(10471);

    function mD(DD, ED) {
      return DD.some((DD => DD.sku === ED.sku)) ? DD.map((DD => DD.sku === ED.sku ? ED : DD)) : [...DD, ED]
    }

    function kD(DD) {
      return DD.reduce(((DD, ED) => DD + ED.products.filter(cD.h).length), 0)
    }
  },
  10484: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      h: () => FD,
      l: () => vD,
      m: () => nD,
      o: () => VD
    });
    var cD = aD(10489),
      mD = aD(10491),
      kD = aD(10317);
    const TD = 120;

    function vD(DD) {
      return DD.replace(/-/g, " ")
    }

    function nD(DD) {
      return vD(DD.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function sD(DD, ED) {
      const aD = [
        [],
        [],
        []
      ];
      for (const cD of DD) {
        const DD = vD(cD.toLowerCase()),
          mD = DD.indexOf(ED); - 1 !== mD && aD[DD === ED ? 0 : 0 === mD || " " === DD[mD - 1] ? 1 : 2].push(cD)
      }
      return aD
    }

    function ID(DD, ED) {
      if ("" === ED) {
        const ED = "items" === DD ? (0, cD.b)() : mD.e;
        return {
          shown: "items" === DD ? ED.slice(0, TD) : ED,
          total: ED.length
        }
      }
      const aD = sD((0, cD.b)(), ED),
        kD = sD(mD.e, ED),
        vD = [];
      let nD = TD;
      for (let cD = 0; cD < aD.length; cD++) {
        const DD = aD[cD].slice(0, nD);
        nD -= DD.length, vD.push(...kD[cD], ...DD)
      }
      return {
        shown: vD,
        total: aD.flat().length + kD.flat().length
      }
    }

    function uD(DD) {
      return nD(DD).split(" ").map((DD => DD.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const yD = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function SD(DD) {
      const ED = new Map;
      for (const aD of DD) {
        const DD = uD(aD).join(" ");
        ED.has(DD) || ED.set(DD, aD)
      }
      return ED
    }
    let CD = null;

    function FD() {
      return CD ??= {
        items: SD((0, cD.b)()),
        symbols: SD(mD.e.filter((DD => yD.has(DD))))
      }, CD
    }

    function jD(DD, ED) {
      for (let aD = DD.length; aD > 0; aD--)
        for (let cD = DD.length - aD; cD >= 0; cD--) {
          const mD = DD.slice(cD, cD + aD),
            TD = mD[aD - 1];
          for (const DD of new Set([(0, kD.q)(TD), TD])) {
            const aD = ED.get([...mD.slice(0, -1), DD].join(" "));
            if (void 0 !== aD) return aD
          }
        }
    }

    function VD(DD) {
      var ED, aD;
      const {
        items: cD,
        symbols: mD
      } = FD(), kD = uD(DD);
      return null !== (ED = null !== (aD = jD(kD, cD)) && void 0 !== aD ? aD : jD(kD, mD)) && void 0 !== ED ? ED : null
    }
  },
  10660: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => nD,
      C: () => SD,
      e: () => sD,
      h: () => FD,
      l: () => mD,
      p: () => uD,
      q: () => kD,
      u: () => ID,
      v: () => vD,
      z: () => TD
    });
    var cD = aD(10471);

    function mD(DD, ED) {
      const aD = [];
      return "disabled" === DD.status ? aD.push(DD.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === DD.status || "pendingReview" === DD.status && !ED) && aD.push(DD.status), null === DD.draft || null === DD.live || ED ? kD(DD) && aD.push("changeRejected") : aD.push("changePending"), aD
    }

    function kD(DD) {
      return ("approved" === DD.status || "disabled" === DD.status) && null !== DD.rejectionReason
    }

    function TD(DD) {
      return null !== DD.rejectionReason
    }

    function vD(DD) {
      return "disabled" === DD.status && !DD.disabledByDeveloper
    }

    function nD(DD) {
      return "disabled" === DD.status && DD.disabledByDeveloper
    }

    function sD(DD, ED) {
      return ED ? nD(DD) : vD(DD)
    }

    function ID(DD, ED) {
      return "approved" === DD.status || sD(DD, ED) || ED && vD(DD)
    }

    function uD(DD) {
      return (0, cD.h)(DD) || ID(DD, !0)
    }
    const yD = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function SD(DD) {
      return [...DD].sort(((DD, ED) => {
        const aD = TD(DD) ? 0 : 1,
          mD = TD(ED) ? 0 : 1,
          kD = (0, cD.h)(DD) ? 0 : 1,
          vD = (0, cD.h)(ED) ? 0 : 1;
        return aD - mD || yD[DD.status] - yD[ED.status] || kD - vD || (DD.sku < ED.sku ? -1 : DD.sku > ED.sku ? 1 : 0)
      }))
    }
    const CD = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function FD(DD, ED) {
      return CD.filter((aD => DD[aD] !== ED[aD]))
    }
  },
  10459: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => jD,
      D: () => uD,
      H: () => sD,
      I: () => nD,
      K: () => AD,
      L: () => PD,
      O: () => wD,
      S: () => CD,
      c: () => ID,
      g: () => MD,
      j: () => eD,
      l: () => WD,
      p: () => bD,
      t: () => FD,
      w: () => yD,
      z: () => SD
    });
    var cD = aD(70),
      mD = aD(2062),
      kD = aD(1454),
      TD = aD(10254),
      vD = aD(10465);
    async function nD(DD, ED) {
      return await mD.b.makeSocialApiRequest("/social/creator-products/upsert", DD, ED)
    }
    async function sD(DD, ED) {
      return await mD.b.makeSocialApiRequest("/social/creator-products/set-enabled", DD, ED)
    }
    async function ID(DD, ED) {
      return await mD.b.makeSocialApiRequest("/social/creator-products/delete", DD, ED)
    }
    async function uD(DD, ED) {
      return await mD.b.makeSocialApiRequest("/social/creator-products/review", DD, ED)
    }
    async function yD(DD, ED) {
      const aD = await mD.b.makeSocialApiRequest("/social/creator-products/review-queue", DD, {
        cursor: ED
      }, {
        retries: 2
      });
      if ("ok" !== aD.outcome) throw new Error(`Creator product review queue answered ${aD.outcome}`);
      return {
        items: aD.items,
        cursor: aD.cursor
      }
    }
    async function SD(DD, ED, aD) {
      const cD = await mD.b.makeSocialApiRequest("/social/creator-products/on-sale", DD, void 0 === aD ? {
        cursor: ED
      } : {
        cursor: ED,
        schematicId: aD
      }, {
        retries: 2
      });
      if ("ok" !== cD.outcome) throw new Error(`Creator products on sale answered ${cD.outcome}`);
      return {
        items: cD.items,
        gamesWithMore: cD.gamesWithMore,
        cursor: cD.cursor
      }
    }

    function CD(DD) {
      const {
        userContext: ED,
        isUserContextUpdating: aD
      } = (0, kD.d)();
      return (0, TD.d)((async () => {
        const aD = await mD.b.makeSocialApiRequest("/social/creator-sales/summary", ED, {
          schematicId: DD
        }, {
          retries: 2
        });
        if ("ok" !== aD.outcome) throw new Error(`Creator sales summary answered ${aD.outcome}`);
        return aD.summary
      }), [ED, DD], !aD, "Failed to load creator sales")
    }
    async function FD(DD, ED, aD) {
      const cD = await mD.b.makeSocialApiRequest("/social/creator-sales/members", DD, {
        schematicId: ED,
        sku: aD
      }, {
        retries: 2
      });
      if ("ok" !== cD.outcome) throw new Error(`Creator membership members answered ${cD.outcome}`);
      return cD.members
    }
    async function jD(DD, ED, aD, cD) {
      const kD = await mD.b.makeSocialApiRequest("/social/creator-sales/of-sku", DD, {
        schematicId: ED,
        sku: aD,
        before: cD
      }, {
        retries: 2
      });
      if ("ok" !== kD.outcome) throw new Error(`Creator sku sales answered ${kD.outcome}`);
      return kD.page
    }
    async function VD(DD, ED, aD, cD) {
      const kD = await mD.b.makeSocialApiRequest(ED, DD, aD, {
        retries: cD
      });
      if ("ok" !== kD.outcome) throw new Error(`${ED} answered ${kD.outcome}`);
      return kD
    }
    async function eD(DD, ED, aD) {
      return (await VD(DD, "/social/creator-sales/of-game", {
        schematicId: ED,
        before: aD
      }, 2)).page
    }
    async function bD(DD, ED) {
      return (await VD(DD, "/social/creator-sales/counts", {
        schematicIds: ED
      }, 2)).games
    }
    async function WD(DD, ED) {
      return (await VD(DD, "/social/creator-products/live-players", {
        schematicIds: ED
      }, 0)).games
    }

    function wD(DD, ED) {
      const {
        userContext: aD,
        isUserContextUpdating: cD
      } = (0, kD.d)();
      return (0, TD.d)((async () => {
        const ED = await mD.b.makeSocialApiRequest("/social/creator-payout/progress", aD, void 0 === DD ? {} : {
          ownerDbId: DD
        }, {
          retries: 2
        });
        if ("ok" !== ED.outcome) throw new Error(`Creator payout progress answered ${ED.outcome}`);
        return ED.progress
      }), [aD, DD], ED && !cD, "Failed to load creator payout progress")
    }
    async function MD(DD, ED) {
      const aD = await mD.b.makeSocialApiRequest("/social/creator-products/list", DD, {
        schematicId: ED
      }, {
        retries: 2
      });
      if ("ok" !== aD.outcome) throw new Error(`Creator products answered ${aD.outcome}`);
      return {
        schematicId: ED,
        ownerDbId: aD.ownerDbId,
        products: aD.products
      }
    }

    function AD(DD) {
      const {
        userContext: ED,
        isUserContextUpdating: aD
      } = (0, kD.d)(), [mD, nD] = (0, TD.f)((async () => await MD(ED, DD)), [ED, DD], !aD, "Failed to load creator products", {
        keepOnReload: ED => ED.schematicId === DD
      });
      return {
        state: mD,
        onProduct: (0, cD.useCallback)((DD => {
          nD((ED => ({
            ...ED,
            products: (0, vD.d)(ED.products, DD)
          })))
        }), [nD]),
        onDeleted: (0, cD.useCallback)((DD => {
          nD((ED => {
            const aD = ED.products.filter((ED => ED.sku !== DD.sku));
            return {
              ...ED,
              products: aD
            }
          }))
        }), [nD])
      }
    }

    function PD(DD, ED) {
      const {
        userContext: aD,
        isUserContextUpdating: nD
      } = (0, kD.d)(), [sD, ID] = (0, TD.f)((async () => await async function(DD, ED) {
        const aD = await mD.b.makeSocialApiRequest("/social/creator-products/games", DD, void 0 === ED ? {} : {
          ownerDbId: ED
        }, {
          retries: 2
        });
        if ("ok" !== aD.outcome) throw new Error(`Creator product games answered ${aD.outcome}`);
        return aD.games
      }(aD, DD)), [aD, DD], ED && !nD, "Failed to load creator products");
      return {
        state: sD,
        onProduct: (0, cD.useCallback)((DD => {
          ID((ED => ED.map((ED => ED.schematicId !== DD.schematicId ? ED : {
            ...ED,
            products: (0, vD.d)(ED.products, DD)
          }))))
        }), [ID])
      }
    }
  },
  10719: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(1522);

    function mD(DD, ED) {
      const aD = new Date(ED).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, cD.d)(DD, "creatorPayout:salesTitle", ED, {
        day: "numeric",
        month: "short",
        year: aD,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10686: (DD, ED, aD) => {
    function cD(DD, ED, aD, cD) {
      return aD && cD ? DD("creatorPayout:buyerYou") : null !== ED && void 0 !== ED ? ED : DD("creatorPayout:buyerDeleted")
    }
    aD.d(ED, {
      b: () => cD
    })
  },
  8598: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(70);
    let mD = null;

    function kD() {
      const [DD, ED] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        let DD = !1;
        return mD ??= Promise.all([aD.e(103), aD.e(102), aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(39), aD.e(180)]).then((() => aD(43750))), mD.then((aD => {
          DD || ED(aD)
        }), (DD => {
          console.error("Could not load the default textures", DD), mD = null
        })), () => {
          DD = !0
        }
      }), []), DD
    }
  },
  10494: (DD, ED, aD) => {
    function cD(DD) {
      let ED = kD[DD];
      const aD = DD.split(" ");
      if (aD.splice(aD.length - 2, 2), aD.length > 0) {
        const DD = aD.join(" "),
          cD = mD[DD];
        cD && (ED = cD)
      }
      return ED
    }
    aD.d(ED, {
      d: () => kD,
      f: () => cD
    });
    const mD = {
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
      kD = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10649: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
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
  10489: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      e: () => VD,
      f: () => CD,
      j: () => uD,
      n: () => yD
    });
    var cD = aD(10491),
      mD = aD(10498),
      kD = aD(10494),
      TD = aD(140);
    const vD = new Set(["Air", "Unloaded", "temp"]),
      nD = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      sD = new Set(cD.e);

    function ID(DD) {
      var ED;
      return !vD.has(DD) && !nD.test(DD) && (null === (ED = (0, TD.b)(mD.i, DD)) || void 0 === ED ? void 0 : ED.name) === DD
    }

    function uD(DD) {
      return sD.has(DD)
    }

    function yD(DD) {
      return ID(DD) || uD(DD)
    }
    const SD = ["SuperGem", "MemberCore"];

    function CD(DD) {
      return SD.includes(DD)
    }
    let FD = null;

    function jD() {
      return null === FD && (mD.h.finish(), FD = Object.keys(mD.i).filter(ID).sort(((DD, ED) => Number(void 0 === mD.i[DD].type) - Number(void 0 === mD.i[ED].type)))), FD
    }

    function VD(DD) {
      var ED, aD;
      return ("GrayscaleArmour" === (null === (ED = (0, TD.b)(mD.i, DD)) || void 0 === ED ? void 0 : ED.type) || Object.hasOwn(kD.d, DD)) && null !== (aD = (0, kD.f)(DD)) && void 0 !== aD ? aD : null
    }
  },
  10471: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => CD,
      C: () => kD,
      b: () => SD,
      e: () => FD,
      h: () => yD,
      j: () => vD,
      n: () => uD,
      p: () => sD,
      q: () => ID,
      s: () => TD,
      w: () => nD,
      z: () => cD
    });
    const cD = 32,
      mD = new RegExp(`^[a-z0-9_]{1,${cD}}$`);

    function kD(DD) {
      return "string" === typeof DD && mD.test(DD)
    }
    const TD = 40,
      vD = 200,
      nD = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      sD = {
        product: 30,
        membership: 5
      },
      ID = 100,
      uD = 20;

    function yD(DD) {
      return void 0 !== DD.draft && null !== DD.draft && "rejected" !== DD.status
    }

    function SD(DD) {
      return void 0 === DD.live || null === DD.live
    }
    const CD = 50,
      FD = 50
  },
  10491: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      e: () => mD
    });
    const cD = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      mD = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10632: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => kD
    });
    var cD = aD(10551);
    const mD = "Air",
      kD = new cD.f(mD, 0, "", (0, cD.k)(""))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);