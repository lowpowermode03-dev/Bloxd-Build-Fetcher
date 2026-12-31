export const id = 129;
export const ids = [129];
export const modules = {
  10531: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU
    });
    var EU = aU(76),
      cU = aU(1609),
      XU = aU(2027),
      dU = aU(1901),
      HU = aU(2018),
      sU = aU(8824),
      hU = aU(1482),
      DU = aU(8126),
      vU = aU(1455);

    function AU(UU) {
      let {
        close: pU,
        mode: aU
      } = UU;
      const {
        t: AU,
        selectedLanguage: nU
      } = (0, cU.J)(), {
        userContext: MU
      } = (0, hU.d)(), [KU, VU] = (0, EU.useState)(null), [bU, CU] = (0, EU.useState)(0), [rU, TU] = (0, EU.useState)(null), [fU, WU] = (0, EU.useState)(!1), [qU, lU] = (0, EU.useState)(null), RU = "ok" === (null === KU || void 0 === KU ? void 0 : KU.outcome) ? KU.agreement.version : null, FU = null !== RU && RU === rU, PU = "read" !== aU.kind || null !== RU && RU !== aU.accepted.version ? null : aU.accepted, IU = (0, EU.useCallback)((() => {
        TU(RU)
      }), [RU]), ZU = () => {
        CU((UU => UU + 1))
      }, xU = "refused" === (null === qU || void 0 === qU ? void 0 : qU.kind) ? "ok" === (null === KU || void 0 === KU ? void 0 : KU.outcome) && (KU.agreement.version === qU.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : qU && "creatorMonetise:acceptFailed";
      (0, EU.useEffect)((() => {
        let UU = !0;
        return VU(null), DU.g.load(MU).then((pU => {
          UU && VU(pU)
        })).catch((() => {
          UU && VU({
            outcome: "failed"
          })
        })), () => {
          UU = !1
        }
      }), [MU, bU]);
      return (0, vU.jsxs)(dU.g, {
        close: pU,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: PU ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: PU ? {
          subtitle: {
            date: (0, cU.g)(nU.code, "creatorMonetise:agreementAcceptedOn", PU.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== PU,
        confirm: PU ? void 0 : {
          text: FU ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !FU || fU,
          loading: fU,
          onClick: () => {
            "ok" === (null === KU || void 0 === KU ? void 0 : KU.outcome) && (WU(!0), lU(null), (0, DU.e)(MU, KU.agreement.version).then((UU => {
              if ("accepted" === UU.outcome) {
                var EU;
                if ("accept" === aU.kind) null === (EU = aU.onAccepted) || void 0 === EU || EU.call(aU);
                pU()
              } else "refused" === UU.outcome ? (lU({
                kind: "refused",
                version: KU.agreement.version
              }), WU(!1), ZU()) : (lU({
                kind: "failed"
              }), WU(!1));
              "failed" !== UU.outcome && DU.m.answered(MU, UU.status)
            })).catch((UU => {
              console.error("Failed to accept the creator agreement", UU), lU({
                kind: "failed"
              }), WU(!1)
            })))
          }
        },
        cancel: PU ? void 0 : {
          text: "general:cancel",
          onClick: pU
        },
        footer: xU && (0, vU.jsx)("div", {
          className: "CreatorAgreementError",
          children: AU(xU)
        }),
        children: ["ok" === (null === KU || void 0 === KU ? void 0 : KU.outcome) && (0, vU.jsx)(sU.d, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: IU,
          children: KU.agreement.sections.map((UU => {
            let {
              title: pU,
              paragraphs: aU
            } = UU;
            return (0, vU.jsxs)("section", {
              children: [(0, vU.jsx)("h3", {
                children: pU
              }), aU.map(((UU, pU) => (0, vU.jsx)("p", {
                children: UU
              }, pU)))]
            }, pU)
          }))
        }), "ok" !== (null === KU || void 0 === KU ? void 0 : KU.outcome) && (0, vU.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === KU && (0, vU.jsx)(XU.c, {}), "refused" === (null === KU || void 0 === KU ? void 0 : KU.outcome) && AU("creatorMonetise:acceptRefused"), "failed" === (null === KU || void 0 === KU ? void 0 : KU.outcome) && (0, vU.jsxs)(vU.Fragment, {
            children: [AU("creatorMonetise:agreementFailed"), (0, vU.jsx)(HU.c, {
              padDefaultFocus: !0,
              onClick: ZU,
              children: AU("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  10536: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU
    });
    aU(10490);
    var EU = aU(1609),
      cU = aU(10543),
      XU = aU(1455);

    function dU(UU, pU, aU) {
      return "deletionPending" === aU.reason ? UU("creatorMonetise:heldDeletionPending") : null === aU.until ? UU("creatorMonetise:heldBanned") : UU("creatorMonetise:heldBannedUntil", {
        date: (0, EU.g)(pU, "creatorMonetise:heldBannedUntil", aU.until, {
          dateStyle: "medium"
        })
      })
    }

    function HU(UU) {
      let {
        status: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: HU
      } = (0, EU.J)();
      return null === pU.revokedAt && null !== pU.hold ? (0, XU.jsx)("div", {
        className: "StudioPageMessage",
        children: dU(aU, HU.code, pU.hold)
      }) : (null === pU.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", pU.dbId), (0, XU.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, XU.jsx)(cU.b, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10826: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU
    });
    var EU = aU(76),
      cU = aU(10582),
      XU = aU(1932),
      dU = aU(2947),
      HU = aU(1455);
    const sU = (0, EU.memo)((function(UU) {
      var pU;
      let {
        name: aU,
        assets: sU
      } = UU;
      const hU = (0, cU.j)(aU),
        DU = hU ? null : null !== (pU = null === sU || void 0 === sU ? void 0 : sU.getItemIconUrl(aU)) && void 0 !== pU ? pU : null,
        vU = (0, cU.d)(aU),
        [AU, nU] = (0, EU.useState)(null),
        MU = null !== DU && DU !== AU ? DU : null,
        KU = () => {
          console.warn(`Creator product icon: could not load ${aU}'s texture`), nU(MU)
        };
      return (0, HU.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [hU && (0, HU.jsx)(XU.d, {
          name: aU
        }), null !== MU && null !== vU && (0, HU.jsx)(dU.e, {
          url: MU,
          colour: `rgb(${vU.join(", ")})`,
          alt: "",
          onError: KU
        }), null !== MU && null === vU && (0, HU.jsx)("img", {
          src: MU,
          alt: "",
          loading: "lazy",
          onError: KU
        })]
      })
    }))
  },
  10805: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      c: () => dU
    });
    var EU = aU(5038),
      cU = aU(1455);

    function XU(UU) {
      let {
        kind: pU
      } = UU;
      return "product" === pU ? (0, cU.jsx)(EU.n, {}) : (0, cU.jsx)(EU.f, {})
    }

    function dU(UU) {
      let {
        kind: pU,
        price: aU
      } = UU;
      return (0, cU.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, cU.jsx)(XU, {
          kind: pU
        }), aU.toLocaleString()]
      })
    }
  },
  10801: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => yU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(10562),
      HU = aU(1609),
      sU = aU(1932),
      hU = aU(1651),
      DU = aU(2018),
      vU = aU(1482),
      AU = aU(153),
      nU = aU(2038),
      MU = aU(2027),
      KU = aU(1901),
      VU = aU(4031),
      bU = aU(8824),
      CU = aU(10333),
      rU = aU(10805),
      TU = aU(10546),
      fU = aU(10807),
      WU = aU(1455);

    function qU(UU, pU) {
      const aU = Math.floor((Date.now() - pU) / AU.h);
      return aU < 1 ? UU("creatorMonetise:memberJoinedToday") : UU(1 === aU ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: aU
      })
    }
    const lU = (0, XU.memo)((function(UU) {
      let {
        member: pU,
        isOwn: aU
      } = UU;
      const {
        t: EU
      } = (0, HU.J)(), {
        memberSince: cU,
        cores: XU,
        renews: dU
      } = pU;
      return (0, WU.jsxs)(hU.e, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, WU.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, WU.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, fU.e)(EU, pU.name, pU.isCreator, aU)
          }), (0, WU.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, WU.jsx)("span", {
              children: qU(EU, cU)
            }), (0, WU.jsx)(rU.c, {
              kind: "membership",
              price: XU
            })]
          })]
        }), null !== dU && (0, WU.jsx)("span", {
          className: dU ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: EU(dU ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function RU(UU) {
      let {
        close: pU,
        membershipName: aU,
        isOwn: EU,
        firstLoad: cU,
        load: dU
      } = UU;
      const {
        t: sU
      } = (0, HU.J)(), [hU, vU] = (0, XU.useState)(0), AU = (0, CU.e)((() => 0 === hU ? cU : dU()), [hU], !0, "Failed to load a membership's members"), nU = "loaded" === AU.status && AU.data.length > 0 ? AU.data : null;
      return (0, WU.jsxs)(KU.g, {
        close: pU,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: aU
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== nU && (0, WU.jsx)(bU.d, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, WU.jsx)(VU.c, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [nU],
            children: nU.map(((UU, pU) => (0, WU.jsx)(lU, {
              member: UU,
              isOwn: EU
            }, pU)))
          })
        }), null === nU && (0, WU.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === AU.status && (0, WU.jsx)(MU.c, {}), "loaded" === AU.status && sU("creatorMonetise:membersNone"), "error" === AU.status && (0, WU.jsxs)(WU.Fragment, {
            children: [sU("creatorMonetise:membersFailed"), (0, WU.jsx)(DU.c, {
              padDefaultFocus: !0,
              onClick: () => {
                vU((UU => UU + 1))
              },
              children: sU("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function FU(UU) {
      var pU, aU;
      let {
        product: EU,
        label: cU,
        isOwn: dU
      } = UU;
      const {
        userContext: HU
      } = (0, vU.d)(), [sU, hU] = (0, XU.useState)(null), {
        schematicId: DU,
        sku: AU
      } = EU, MU = (0, XU.useCallback)((() => (0, TU.p)(HU, DU, AU)), [HU, DU, AU]), KU = (0, XU.useCallback)((() => {
        hU(null)
      }), []);
      return (0, WU.jsxs)(WU.Fragment, {
        children: [(0, WU.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, nU.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: AU
          }),
          onClick: () => {
            const UU = MU();
            UU.catch((() => {})), hU(UU)
          },
          children: cU
        }), null !== sU && (0, WU.jsx)(RU, {
          close: KU,
          membershipName: null !== (pU = null === (aU = EU.live) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : AU,
          isOwn: dU,
          firstLoad: sU,
          load: MU
        })]
      })
    }
    var PU = aU(10814),
      IU = aU(10826),
      ZU = aU(10828),
      xU = aU(10833),
      zU = aU(10821),
      BU = aU(10484);

    function uU(UU) {
      let {
        product: pU,
        write: aU
      } = UU;
      const {
        t: EU
      } = (0, HU.J)(), {
        userContext: cU
      } = (0, vU.d)(), {
        busy: XU,
        asking: dU,
        act: hU,
        ask: AU
      } = aU;
      return (0, WU.jsxs)(DU.O, {
        disabled: XU || dU,
        padDestructive: !0,
        onClick: () => {
          AU((0, zU.l)(pU), (UU => {
            UU && hU((0, zU.q)(cU, pU))
          }))
        },
        children: [(0, WU.jsx)(sU.d, {
          name: "trash-can"
        }), EU("general:delete")]
      })
    }

    function YU(UU) {
      let {
        product: pU,
        draft: aU,
        write: EU
      } = UU;
      const {
        t: cU
      } = (0, HU.J)(), {
        userContext: XU
      } = (0, vU.d)(), {
        busy: dU,
        asking: hU,
        act: AU
      } = EU;
      return (0, WU.jsxs)(DU.V, {
        disabled: dU || hU,
        onClick: () => {
          AU((0, zU.v)(XU, pU, aU))
        },
        children: [(0, WU.jsx)(sU.d, {
          name: "rotate-right"
        }), cU("creatorMonetise:resubmit")]
      })
    }

    function NU(UU) {
      let {
        product: pU,
        write: aU,
        onEdit: EU
      } = UU;
      const {
        t: XU
      } = (0, HU.J)(), hU = (0, BU.p)(), vU = "rejected" === pU.status ? pU.draft : null;
      return (0, WU.jsxs)("div", {
        className: cU()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== vU
        }),
        children: [(0, dU.b)(pU) && (0, WU.jsx)(uU, {
          product: pU,
          write: aU
        }), null !== vU && (0, WU.jsx)(YU, {
          product: pU,
          draft: vU,
          write: aU
        }), (0, WU.jsxs)(DU.V, {
          disabled: hU,
          onClick: () => {
            EU(pU.sku)
          },
          children: [(0, WU.jsx)(sU.d, {
            name: "pen"
          }), XU("general:edit")]
        })]
      })
    }
    var LU = aU(10785);

    function GU(UU, pU) {
      const [aU, EU] = (0, XU.useState)(!1), [cU, dU] = (0, XU.useState)(!1);
      return {
        busy: aU,
        asking: cU,
        act: aU => {
          EU(!0), aU.then((aU => {
            if (EU(!1), "deleted" in aU) return void pU(aU.deleted);
            const {
              product: cU,
              problemKey: XU
            } = aU;
            null !== cU && UU(cU), null !== XU && (0, zU.e)(XU)
          }))
        },
        ask: (UU, pU) => {
          dU(!0), UU.then((UU => {
            dU(!1), pU(UU)
          }))
        }
      }
    }

    function SU(UU) {
      var pU;
      let {
        listing: aU,
        sku: EU
      } = UU;
      const {
        t: cU
      } = (0, HU.J)();
      return (0, WU.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, WU.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (pU = null === aU || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : EU
        }), null !== aU && "" !== aU.description && (0, WU.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: aU.description
        }), (0, WU.jsx)("div", {
          className: "CreatorProductRowSku",
          children: cU("creatorMonetise:skuShort", {
            sku: EU
          })
        })]
      })
    }

    function iU(UU) {
      let {
        field: pU,
        kind: aU,
        draft: EU,
        assets: cU
      } = UU;
      const {
        t: XU
      } = (0, HU.J)();
      switch (pU) {
        case "name":
          return (0, WU.jsx)(WU.Fragment, {
            children: EU.name
          });
        case "description":
          return (0, WU.jsx)(WU.Fragment, {
            children: "" === EU.description ? XU("creatorMonetise:devNoDescription") : EU.description
          });
        case "icon":
          return (0, WU.jsx)(IU.b, {
            name: EU.icon,
            assets: cU
          });
        case "price":
          return (0, WU.jsx)(rU.c, {
            kind: aU,
            price: EU.price
          })
      }
    }

    function jU(UU) {
      let {
        kind: pU,
        live: aU,
        draft: EU,
        assets: cU
      } = UU;
      const {
        t: dU
      } = (0, HU.J)();
      return (0, WU.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, LU.c)(aU, EU).map((UU => (0, WU.jsxs)(XU.Fragment, {
          children: [(0, WU.jsx)("dt", {
            children: dU(`creatorMonetise:devNew_${UU}`)
          }), (0, WU.jsx)("dd", {
            children: (0, WU.jsx)(iU, {
              field: UU,
              kind: pU,
              draft: EU,
              assets: cU
            })
          })]
        }, UU)))
      })
    }

    function eU(UU) {
      let {
        product: pU,
        assets: aU,
        write: EU
      } = UU;
      const {
        t: cU
      } = (0, HU.J)(), {
        userContext: XU
      } = (0, vU.d)(), {
        busy: hU,
        asking: AU,
        act: nU,
        ask: MU
      } = EU;
      return (0, dU.f)(pU) ? (0, WU.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== pU.draft && null !== pU.live && (0, WU.jsx)(jU, {
          kind: pU.kind,
          live: pU.live,
          draft: pU.draft,
          assets: aU
        }), (0, WU.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, WU.jsxs)(DU.j, {
            loading: hU,
            disabled: AU,
            onClick: () => {
              nU((0, zU.y)(XU, pU, "approve"))
            },
            children: [(0, WU.jsx)(sU.d, {
              name: "check"
            }), cU("creatorMonetise:approve")]
          }), (0, WU.jsxs)(DU.K, {
            disabled: hU || AU,
            onClick: () => {
              MU((0, zU.i)(pU), (UU => {
                null !== UU && nU((0, zU.y)(XU, pU, "reject", UU))
              }))
            },
            children: [(0, WU.jsx)(sU.d, {
              name: "xmark"
            }), cU("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function QU(UU, pU, aU, EU) {
      return !pU || EU || aU && !UU.disabledByDeveloper ? aU && (0, LU.b)(UU, !1) ? "owner" : null : "developer"
    }

    function tU(UU) {
      let {
        product: pU,
        seller: aU,
        write: EU
      } = UU;
      const {
        userContext: cU
      } = (0, vU.d)(), {
        busy: XU,
        asking: dU,
        act: HU,
        ask: sU
      } = EU;
      return null === aU ? null : (0, WU.jsx)(PU.e, {
        product: pU,
        disabled: XU || dU,
        asDeveloper: "developer" === aU,
        askStop: () => {
          sU((0, zU.n)(pU), (UU => {
            UU && HU((0, zU.A)(cU, pU, !1))
          }))
        },
        act: HU
      })
    }

    function JU(UU) {
      let {
        product: pU,
        count: aU,
        isOwn: EU
      } = UU;
      const {
        t: cU
      } = (0, HU.J)();
      if (null === pU.live) return null;
      if ("product" === pU.kind) return (0, WU.jsx)(ZU.e, {
        schematicId: pU.schematicId,
        sku: pU.sku,
        name: pU.live.name,
        count: aU,
        isOwn: EU
      });
      if (null === aU) return null;
      const XU = cU(1 === aU ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: aU
      });
      return 0 === aU ? (0, WU.jsx)("span", {
        className: "CreatorProductRowCount",
        children: XU
      }) : (0, WU.jsx)(FU, {
        product: pU,
        label: XU,
        isOwn: EU
      })
    }
    const yU = (0, XU.memo)((function(UU) {
      var pU;
      let {
        product: aU,
        count: EU,
        assets: XU,
        isDeveloper: HU,
        onEdit: sU,
        onProduct: DU,
        onDeleted: vU,
        inReviewQueue: AU = !1
      } = UU;
      const nU = (0, BU.p)(),
        MU = GU(DU, vU),
        KU = void 0 !== sU,
        VU = null !== (pU = aU.live) && void 0 !== pU ? pU : aU.draft;
      return (0, WU.jsxs)(hU.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: cU()("CreatorProductRow", {
          CreatorProductRowReviewing: HU && (0, dU.f)(aU)
        }),
        children: [(0, WU.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== VU && (0, WU.jsx)(IU.b, {
            name: VU.icon,
            assets: XU
          }), (0, WU.jsx)(SU, {
            listing: VU,
            sku: aU.sku
          }), (0, WU.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, WU.jsx)(JU, {
              product: aU,
              count: EU,
              isOwn: KU
            }), null !== VU && (0, WU.jsx)(rU.c, {
              kind: aU.kind,
              price: VU.price
            }), (0, WU.jsx)(xU.e, {
              product: aU,
              inReviewQueue: AU
            }), (0, WU.jsx)(tU, {
              product: aU,
              seller: QU(aU, HU, KU, AU),
              write: MU
            })]
          }), void 0 !== sU && (0, WU.jsx)(NU, {
            product: aU,
            write: nU ? {
              ...MU,
              busy: !0
            } : MU,
            onEdit: nU ? () => {} : sU
          })]
        }), (0, WU.jsx)(xU.f, {
          product: aU
        }), HU && (0, WU.jsx)(eU, {
          product: aU,
          assets: XU,
          write: MU
        })]
      })
    }))
  },
  10814: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      g: () => nU
    });
    var EU = aU(1609),
      cU = aU(1901),
      XU = aU(2018),
      dU = aU(1482),
      HU = aU(10821),
      sU = aU(10785),
      hU = aU(10484),
      DU = aU(1455);

    function vU(UU) {
      let {
        product: pU,
        disabled: aU,
        act: cU
      } = UU;
      const {
        t: sU
      } = (0, EU.J)(), {
        userContext: vU
      } = (0, dU.d)(), AU = (0, hU.p)();
      return (0, DU.jsx)(XU.c, {
        disabled: aU || AU,
        onClick: AU ? void 0 : () => {
          cU((0, HU.A)(vU, pU, !0))
        },
        children: sU("creatorMonetise:sellAgain")
      })
    }

    function AU(UU) {
      let {
        product: pU,
        disabled: aU,
        asDeveloper: cU,
        askStop: hU,
        act: AU
      } = UU;
      const {
        t: nU
      } = (0, EU.J)(), {
        userContext: MU
      } = (0, dU.d)();
      return (0, sU.n)(pU, cU) ? (0, DU.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === pU.status && (0, DU.jsx)(XU.O, {
          disabled: aU,
          padDestructive: !0,
          onClick: hU,
          children: nU("creatorMonetise:stop")
        }), (0, sU.b)(pU, cU) && (0, DU.jsx)(vU, {
          product: pU,
          disabled: aU,
          act: AU
        }), cU && (0, sU.r)(pU) && (0, DU.jsx)(XU.O, {
          disabled: aU,
          padDestructive: !0,
          onClick: () => {
            AU((0, HU.A)(MU, pU, !1))
          },
          children: nU("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function nU(UU) {
      let {
        product: pU,
        saving: aU,
        answer: EU,
        act: XU,
        onKeep: sU
      } = UU;
      const {
        userContext: hU
      } = (0, dU.d)(), {
        confirmText: vU,
        cancelText: AU,
        ...nU
      } = (0, HU.s)(pU, !1);
      return (0, DU.jsx)(cU.g, {
        close: sU,
        disablePressBackgroundToClose: aU,
        className: "CreatorProductEditorStop",
        ...nU,
        confirm: {
          text: vU,
          loading: aU,
          onClick: () => {
            XU((0, HU.A)(hU, pU, !1))
          }
        },
        cancel: {
          text: AU,
          disabled: aU,
          onClick: sU
        },
        footer: EU
      })
    }
  },
  10828: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => IU,
      e: () => PU
    });
    aU(10490);
    var EU = aU(76),
      cU = aU(2038),
      XU = aU(1609),
      dU = aU(1423),
      HU = aU.n(dU),
      sU = aU(10562),
      hU = aU(1932),
      DU = aU(2027),
      vU = aU(1901),
      AU = aU(5038),
      nU = aU(1651),
      MU = aU(2018),
      KU = aU(1482),
      VU = aU(10333),
      bU = aU(10792),
      CU = aU(10546),
      rU = aU(10831),
      TU = aU(10807),
      fU = aU(1455);
    const WU = (0, EU.memo)((function(UU) {
      let {
        sale: {
          title: pU,
          purchase: aU,
          priceSuperGems: EU,
          undone: cU
        },
        isOwn: dU
      } = UU;
      const {
        t: sU,
        selectedLanguage: hU
      } = (0, XU.J)(), DU = (0, TU.e)(sU, aU.buyerName, aU.byCreator, dU);
      return (0, fU.jsxs)(nU.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, fU.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, fU.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: null !== pU && void 0 !== pU ? pU : DU
          }), (0, fU.jsxs)("span", {
            className: "CreatorPayoutLineWhere",
            children: [void 0 !== pU && (0, fU.jsx)("span", {
              className: "CreatorPayoutLineWho",
              children: (0, fU.jsx)("span", {
                className: "CreatorPayoutLineBuyer",
                children: DU
              })
            }), (0, fU.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, rU.d)(hU.code, aU.at)
            })]
          })]
        }), (0, fU.jsxs)("span", {
          className: HU()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== cU
          }),
          children: [(0, fU.jsx)(AU.n, {}), EU.toLocaleString(), null !== cU && (0, fU.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: sU(`creatorPayout:reason_${cU}`)
          })]
        })]
      })
    }));

    function qU(UU) {
      var pU;
      let {
        name: aU,
        isOwn: cU,
        getPage: dU,
        close: HU
      } = UU;
      const {
        t: AU
      } = (0, XU.J)(), {
        isUserContextUpdating: nU
      } = (0, KU.d)(), [bU, CU] = (0, EU.useState)(0), [rU, TU] = (0, VU.h)((async () => await dU(null)), [dU, bU], !nU, "Failed to load a creator's sales"), [qU, lU] = (0, EU.useState)(!1), [RU, FU] = (0, EU.useState)(!1), PU = "loaded" === rU.status ? rU.data : null, IU = null !== (pU = null === PU || void 0 === PU ? void 0 : PU.before) && void 0 !== pU ? pU : null;
      return (0, fU.jsx)(vU.g, {
        close: HU,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: aU
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, fU.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === rU.status && (0, fU.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, fU.jsx)(DU.c, {})
          }), "error" === rU.status && (0, fU.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [AU("creatorMonetise:salesOfFailed"), (0, fU.jsx)(MU.c, {
              onClick: () => {
                CU((UU => UU + 1))
              },
              children: AU("general:tryAgain")
            })]
          }), null !== PU && 0 === PU.sales.length && (0, fU.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: AU("creatorMonetise:salesOfNone")
          }), void 0 !== (null === PU || void 0 === PU ? void 0 : PU.totals) && PU.sales.length > 0 && (0, fU.jsx)("p", {
            className: "CreatorSkuSalesTotals",
            children: AU(PU.totals.undone > 0 ? "creatorMonetise:salesOfTotalUndone" : "creatorMonetise:rowSales", {
              count: PU.totals.sold,
              undone: PU.totals.undone
            })
          }), null !== PU && PU.sales.length > 0 && (0, fU.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: PU.sales.map((UU => (0, fU.jsx)(WU, {
              sale: UU,
              isOwn: cU
            }, UU.index)))
          }), null !== IU && (0, fU.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [RU && (0, fU.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: AU("creatorMonetise:salesOfFailed")
            }), (0, fU.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: qU,
              onClick: () => {
                var UU;
                UU = IU, lU(!0), FU(!1), dU(UU).then((pU => {
                  TU((aU => aU.before === UU ? {
                    ...aU,
                    sales: [...aU.sales, ...pU.sales],
                    before: pU.before
                  } : aU))
                })).catch((UU => {
                  console.error("Failed to load more of a creator's sales", UU), FU(!0)
                })).finally((() => {
                  lU(!1)
                }))
              },
              children: [AU("creatorPayout:showMore", {
                count: Math.min(IU, sU.x)
              }), (0, fU.jsx)(hU.d, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function lU(UU) {
      let {
        schematicId: pU,
        sku: aU,
        name: cU,
        isOwn: XU,
        close: dU
      } = UU;
      const {
        userContext: HU
      } = (0, KU.d)(), sU = (0, EU.useCallback)((UU => (0, CU.x)(HU, pU, aU, UU)), [HU, pU, aU]);
      return (0, fU.jsx)(qU, {
        name: cU,
        isOwn: XU,
        getPage: sU,
        close: dU
      })
    }

    function RU(UU) {
      let {
        schematicId: pU,
        name: aU,
        onSold: cU,
        close: XU
      } = UU;
      const {
        userContext: dU
      } = (0, KU.d)(), HU = (0, EU.useCallback)((async UU => {
        const aU = await (0, CU.j)(dU, pU, UU);
        return null === UU && (cU(aU.sold), (0, bU.c)(dU, pU, aU.sold)), {
          sales: aU.sales.map((UU => {
            var pU;
            return {
              ...UU,
              title: null !== (pU = UU.productName) && void 0 !== pU ? pU : UU.sku
            }
          })),
          before: aU.before,
          totals: {
            sold: aU.sold,
            undone: aU.undone
          }
        }
      }), [dU, pU, cU]);
      return (0, fU.jsx)(qU, {
        name: aU,
        isOwn: !1,
        getPage: HU,
        close: XU
      })
    }

    function FU(UU) {
      let {
        count: pU,
        analyticsId: aU,
        renderPopup: dU
      } = UU;
      const {
        t: HU
      } = (0, XU.J)(), [sU, hU] = (0, EU.useState)(!1);
      return (0, fU.jsxs)(fU.Fragment, {
        children: [null !== pU && (0, fU.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, cU.getAnalyticsClickAttributes)({
            id: aU
          }),
          onClick: () => {
            hU(!0)
          },
          children: HU("creatorMonetise:rowSales", {
            count: pU
          })
        }), sU && dU((() => {
          hU(!1)
        }))]
      })
    }

    function PU(UU) {
      let {
        schematicId: pU,
        sku: aU,
        name: EU,
        count: cU,
        isOwn: XU
      } = UU;
      return (0, fU.jsx)(FU, {
        count: cU,
        analyticsId: "studio_monetise.product_sales",
        renderPopup: UU => (0, fU.jsx)(lU, {
          schematicId: pU,
          sku: aU,
          name: EU,
          isOwn: XU,
          close: UU
        })
      })
    }

    function IU(UU) {
      let {
        schematicId: pU,
        name: aU,
        count: cU
      } = UU;
      const [XU, dU] = (0, EU.useState)(cU);
      return (0, EU.useEffect)((() => {
        dU(cU)
      }), [cU]), (0, fU.jsx)(FU, {
        count: XU,
        analyticsId: "studio_monetise.game_sales",
        renderPopup: UU => (0, fU.jsx)(RU, {
          schematicId: pU,
          name: aU,
          onSold: dU,
          close: UU
        })
      })
    }
  },
  10833: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      f: () => AU,
      g: () => nU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1609),
      dU = aU(10785),
      HU = aU(10805),
      sU = aU(10543),
      hU = aU(1455);

    function DU(UU) {
      let {
        product: pU,
        inReviewQueue: aU
      } = UU;
      const {
        t: EU
      } = (0, XU.J)();
      return (0, hU.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, dU.e)(pU, aU).map((UU => (0, hU.jsx)("span", {
          className: cU()("CreatorProductBadge", `CreatorProductBadge_${UU}`),
          children: EU(`creatorMonetise:badge_${UU}`)
        }, UU)))
      })
    }

    function vU(UU) {
      return "approved" === UU.status ? null !== UU.draft ? null : (0, dU.m)(UU) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, dU.w)(UU) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === UU.status ? "creatorMonetise:statusLine_rejected" : "disabled" === UU.status ? "product" === UU.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === UU.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
    }

    function AU(UU) {
      let {
        product: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)();
      return null === pU.rejectionReason ? null : (0, hU.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === pU.rejectionReason ? aU("creatorMonetise:rejectedNoReason") : aU("creatorMonetise:rejectedBecause", {
          reason: pU.rejectionReason
        })
      })
    }

    function nU(UU) {
      let {
        product: pU,
        action: aU
      } = UU;
      const {
        t: EU
      } = (0, XU.J)(), cU = vU(pU), nU = (0, dU.w)(pU);
      return (0, hU.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, hU.jsx)(DU, {
          product: pU,
          inReviewQueue: !1
        }), null !== cU && (0, hU.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [nU && (0, hU.jsx)(sU.b, {
            translationKey: cU
          }), !nU && EU(cU)]
        }), null !== pU.draft && null !== pU.live && (0, hU.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [EU("creatorMonetise:sellingNow", {
            name: pU.live.name
          }), (0, hU.jsx)(HU.c, {
            kind: pU.kind,
            price: pU.live.price
          })]
        }), (0, hU.jsx)(AU, {
          product: pU
        }), aU]
      })
    }
  },
  10543: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU
    });
    aU(10490);
    var EU = aU(1609),
      cU = aU(2376),
      XU = aU(10484),
      dU = aU(1455);
    const HU = "help@bloxd.io";

    function sU(UU) {
      let {
        translationKey: pU
      } = UU;
      const {
        t: aU
      } = (0, EU.J)(), sU = (0, XU.p)(), [hU, DU] = (0, cU.d)(aU, pU, "email");
      return (0, dU.jsxs)(dU.Fragment, {
        children: [hU, sU && (0, dU.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff",
          children: HU
        }), !sU && (0, dU.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${HU}`,
          children: HU
        }), DU]
      })
    }
  },
  10792: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU,
      f: () => MU
    });
    var EU = aU(76),
      cU = aU(10562),
      XU = aU(1482),
      dU = aU(10546);
    const HU = 3e4,
      sU = 3e5;

    function hU(UU) {
      const pU = [];
      for (let aU = 0; aU < UU.length; aU += cU.c) pU.push(UU.slice(aU, aU + cU.c));
      return pU
    }
    const DU = new WeakMap;

    function vU(UU, pU) {
      var aU;
      const EU = Date.now(),
        cU = null !== (aU = DU.get(UU)) && void 0 !== aU ? aU : new Map;
      DU.set(UU, cU);
      const XU = async pU => {
        const aU = new Map;
        try {
          for (const EU of await (0, dU.n)(UU, pU)) aU.set(EU.schematicId, EU)
        } catch (EU) {
          console.error("Failed to load games' sales counts", EU)
        }
        for (const UU of pU) aU.has(UU) || cU.delete(UU);
        return aU
      }, HU = pU.filter((UU => {
        var pU, aU;
        return EU - (null !== (pU = null === (aU = cU.get(UU)) || void 0 === aU ? void 0 : aU.readAt) && void 0 !== pU ? pU : -1 / 0) >= sU
      }));
      for (const dU of hU(HU)) {
        const UU = XU(dU);
        for (const pU of dU) cU.set(pU, {
          readAt: EU,
          answer: UU
        })
      }
      return [...new Set(pU.map((UU => cU.get(UU).answer)))]
    }
    async function AU(UU, pU, aU) {
      var EU, cU;
      const XU = DU.get(UU),
        dU = await (null === XU || void 0 === XU || null === (EU = XU.get(pU)) || void 0 === EU ? void 0 : EU.answer);
      (null === dU || void 0 === dU || null === (cU = dU.get(pU)) || void 0 === cU ? void 0 : cU.sold) !== aU && (null === XU || void 0 === XU || XU.delete(pU))
    }
    async function nU(UU, pU) {
      const aU = await Promise.all(hU(pU).map((pU => (0, dU.m)(UU, pU))));
      return new Map(aU.flat().map((UU => {
        let {
          schematicId: pU,
          players: aU
        } = UU;
        return [pU, aU]
      })))
    }

    function MU(UU) {
      const {
        userContext: pU
      } = (0, XU.d)(), [aU, cU] = (0, EU.useState)(new Map), [dU, sU] = (0, EU.useState)(new Map), hU = UU.map((UU => {
        let {
          schematicId: pU
        } = UU;
        return pU
      })).join(",");
      return (0, EU.useEffect)((() => {
        if ("" === hU) return;
        const UU = hU.split(",");
        let aU = !1;
        for (const dU of vU(pU, UU)) dU.then((UU => {
          aU || cU((pU => new Map([...pU, ...UU])))
        }));
        const EU = () => {
          nU(pU, UU).then((UU => {
            aU || sU(UU)
          })).catch((UU => {
            console.error("Failed to load games' live players", UU)
          }))
        };
        EU();
        const XU = setInterval(EU, HU);
        return () => {
          aU = !0, clearInterval(XU)
        }
      }), [pU, hU]), UU => {
        var pU, EU;
        return {
          counts: null !== (pU = aU.get(UU)) && void 0 !== pU ? pU : null,
          players: null !== (EU = dU.get(UU)) && void 0 !== EU ? EU : null
        }
      }
    }
  },
  10821: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => HU,
      e: () => KU,
      i: () => AU,
      l: () => DU,
      n: () => MU,
      q: () => sU,
      s: () => nU,
      v: () => hU,
      y: () => vU
    });
    var EU = aU(1897),
      cU = aU(10568),
      XU = aU(10546);
    async function dU(UU, pU, aU) {
      try {
        const UU = await aU();
        return "saved" === UU.outcome ? {
          product: UU.product,
          problemKey: null
        } : "deleted" === UU.outcome || "conflict" === UU.outcome && null === UU.product ? {
          deleted: pU
        } : {
          product: "conflict" === UU.outcome ? UU.product : null,
          problemKey: (0, cU.t)(UU, !1).key
        }
      } catch (EU) {
        return console.error(`Failed to ${UU} a creator product`, EU), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function HU(UU, pU, aU) {
      return await dU("turn on or off", pU, (() => (0, XU.C)(UU, {
        schematicId: pU.schematicId,
        sku: pU.sku,
        enabled: aU,
        expectedVersion: pU.version
      })))
    }
    async function sU(UU, pU) {
      return await dU("delete", pU, (() => (0, XU.e)(UU, {
        schematicId: pU.schematicId,
        sku: pU.sku,
        expectedVersion: pU.version,
        submittedAt: pU.submittedAt,
        reviewedAt: pU.reviewedAt
      })))
    }
    async function hU(UU, pU, aU) {
      return await dU("resubmit", pU, (() => (0, XU.E)(UU, {
        schematicId: pU.schematicId,
        sku: pU.sku,
        kind: pU.kind,
        listing: aU,
        expectedVersion: pU.version
      })))
    }
    async function DU(UU) {
      var pU, aU;
      return !0 === await EU.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (pU = null === (aU = UU.draft) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : UU.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function vU(UU, pU, aU, EU) {
      return await dU(aU, pU, (() => (0, XU.B)(UU, {
        schematicId: pU.schematicId,
        sku: pU.sku,
        decision: aU,
        reason: EU,
        expectedVersion: pU.version,
        submittedAt: pU.submittedAt
      })))
    }
    async function AU(UU) {
      var pU, aU;
      const cU = await EU.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (pU = null === (aU = UU.draft) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : UU.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof cU && "submit" === (null === cU || void 0 === cU ? void 0 : cU.type) ? cU.value.trim() : null
    }

    function nU(UU, pU) {
      var aU, EU;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${pU?"stopLineDev":"stopLine"}_${UU.kind}`,
        textOpts: {
          title: {
            name: null !== (aU = null === (EU = UU.live) || void 0 === EU ? void 0 : EU.name) && void 0 !== aU ? aU : UU.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function MU(UU) {
      return !0 === await EU.NotificationProvider.showPromptPopup(nU(UU, !0)).getResult()
    }

    function KU(UU) {
      EU.NotificationProvider.showAlertPopup({
        title: UU
      })
    }
  },
  10568: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => DU,
      d: () => AU,
      h: () => HU,
      i: () => VU,
      j: () => KU,
      n: () => hU,
      q: () => nU,
      t: () => TU,
      v: () => CU,
      y: () => bU
    });
    var EU = aU(10562),
      cU = aU(10582),
      XU = aU(10576),
      dU = aU(10785);
    const HU = {
        nameMax: EU.u,
        descriptionMax: EU.i,
        productMin: EU.v.product.min.toLocaleString(),
        productMax: EU.v.product.max.toLocaleString(),
        membershipMin: EU.v.membership.min,
        membershipMax: EU.v.membership.max,
        skusMax: EU.q,
        pendingMax: EU.l
      },
      sU = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function hU(UU, pU) {
      var aU;
      return null !== (aU = (0, XU.n)(pU)) && void 0 !== aU ? aU : sU[UU]
    }

    function DU(UU) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: sU[UU],
        price: String(EU.v[UU].min)
      }
    }

    function vU(UU) {
      var pU;
      return null !== (pU = UU.draft) && void 0 !== pU ? pU : UU.live
    }

    function AU(UU) {
      const pU = vU(UU);
      return null === pU ? {
        ...DU(UU.kind),
        sku: UU.sku
      } : {
        sku: UU.sku,
        name: pU.name,
        description: pU.description,
        icon: pU.icon,
        price: String(pU.price)
      }
    }

    function nU(UU) {
      return UU.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, EU.w).replace(/_+$/, "")
    }

    function MU(UU) {
      const pU = UU.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(pU) ? Number(pU.replace(/[,.']/g, "")) : NaN
    }

    function KU(UU) {
      return {
        name: UU.name.trim(),
        description: UU.description.trim(),
        icon: UU.icon,
        price: MU(UU.price)
      }
    }

    function VU(UU, pU, aU) {
      const XU = {};
      null !== aU && ((0, EU.B)(pU.sku) ? aU.some((UU => UU.sku === pU.sku)) && (XU.sku = "creatorMonetise:skuTaken") : XU.sku = "" === pU.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const dU = pU.name.trim();
      "" === dU ? XU.name = "creatorMonetise:nameMissing" : dU.length > EU.u && (XU.name = "creatorMonetise:nameTooLong"), pU.description.trim().length > EU.i && (XU.description = "creatorMonetise:descriptionTooLong");
      const {
        min: HU,
        max: sU
      } = EU.v[UU], hU = MU(pU.price);
      return hU >= HU && hU <= sU || (XU.price = `creatorMonetise:priceRange_${UU}`), (0, cU.n)(pU.icon) || (XU.icon = "creatorMonetise:iconMissing"), XU
    }

    function bU(UU, pU) {
      const aU = vU(UU);
      return null !== aU && 0 === (0, dU.c)(aU, pU).length
    }

    function CU(UU, pU) {
      return null !== UU && bU(UU, KU(pU))
    }

    function rU(UU) {
      switch (UU.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${UU.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", UU), "creatorMonetise:saveFailed"
    }

    function TU(UU, pU) {
      if ("invalid" === UU.outcome) switch (UU.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: UU.problem, key: `creatorMonetise:invalid_${UU.problem}`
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
      return "conflict" === UU.outcome && pU ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: rU(UU)
      }
    }
  },
  10553: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      e: () => cU
    });
    var EU = aU(10562);

    function cU(UU, pU) {
      return UU.some((UU => UU.sku === pU.sku)) ? UU.map((UU => UU.sku === pU.sku ? pU : UU)) : [...UU, pU]
    }

    function XU(UU) {
      return UU.reduce(((UU, pU) => UU + pU.products.filter(EU.f).length), 0)
    }
  },
  10576: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      h: () => KU,
      j: () => HU,
      l: () => sU,
      n: () => bU
    });
    var EU = aU(10582),
      cU = aU(10591),
      XU = aU(10412);
    const dU = 120;

    function HU(UU) {
      return UU.replace(/-/g, " ")
    }

    function sU(UU) {
      return HU(UU.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function hU(UU, pU) {
      const aU = [
        [],
        [],
        []
      ];
      for (const EU of UU) {
        const UU = HU(EU.toLowerCase()),
          cU = UU.indexOf(pU); - 1 !== cU && aU[UU === pU ? 0 : 0 === cU || " " === UU[cU - 1] ? 1 : 2].push(EU)
      }
      return aU
    }

    function DU(UU, pU) {
      if ("" === pU) {
        const pU = "items" === UU ? (0, EU.c)() : cU.f;
        return {
          shown: "items" === UU ? pU.slice(0, dU) : pU,
          total: pU.length
        }
      }
      const aU = hU((0, EU.c)(), pU),
        XU = hU(cU.f, pU),
        HU = [];
      let sU = dU;
      for (let EU = 0; EU < aU.length; EU++) {
        const UU = aU[EU].slice(0, sU);
        sU -= UU.length, HU.push(...XU[EU], ...UU)
      }
      return {
        shown: HU,
        total: aU.flat().length + XU.flat().length
      }
    }

    function vU(UU) {
      return sU(UU).split(" ").map((UU => UU.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const AU = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function nU(UU) {
      const pU = new Map;
      for (const aU of UU) {
        const UU = vU(aU).join(" ");
        pU.has(UU) || pU.set(UU, aU)
      }
      return pU
    }
    let MU = null;

    function KU() {
      return MU ??= {
        items: nU((0, EU.c)()),
        symbols: nU(cU.f.filter((UU => AU.has(UU))))
      }, MU
    }

    function VU(UU, pU) {
      for (let aU = UU.length; aU > 0; aU--)
        for (let EU = UU.length - aU; EU >= 0; EU--) {
          const cU = UU.slice(EU, EU + aU),
            dU = cU[aU - 1];
          for (const UU of new Set([(0, XU.n)(dU), dU])) {
            const aU = pU.get([...cU.slice(0, -1), UU].join(" "));
            if (void 0 !== aU) return aU
          }
        }
    }

    function bU(UU) {
      var pU, aU;
      const {
        items: EU,
        symbols: cU
      } = KU(), XU = vU(UU);
      return null !== (pU = null !== (aU = VU(XU, EU)) && void 0 !== aU ? aU : VU(XU, cU)) && void 0 !== pU ? pU : null
    }
  },
  10785: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => nU,
      b: () => hU,
      c: () => KU,
      e: () => cU,
      i: () => vU,
      m: () => XU,
      n: () => DU,
      r: () => HU,
      t: () => dU,
      w: () => sU
    });
    var EU = aU(10562);

    function cU(UU, pU) {
      const aU = [];
      return "disabled" === UU.status ? aU.push(UU.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === UU.status || "pendingReview" === UU.status && !pU) && aU.push(UU.status), null === UU.draft || null === UU.live || pU ? XU(UU) && aU.push("changeRejected") : aU.push("changePending"), aU
    }

    function XU(UU) {
      return ("approved" === UU.status || "disabled" === UU.status) && null !== UU.rejectionReason
    }

    function dU(UU) {
      return null !== UU.rejectionReason
    }

    function HU(UU) {
      return "disabled" === UU.status && !UU.disabledByDeveloper
    }

    function sU(UU) {
      return "disabled" === UU.status && UU.disabledByDeveloper
    }

    function hU(UU, pU) {
      return pU ? sU(UU) : HU(UU)
    }

    function DU(UU, pU) {
      return "approved" === UU.status || hU(UU, pU) || pU && HU(UU)
    }

    function vU(UU) {
      return (0, EU.f)(UU) || DU(UU, !0)
    }
    const AU = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function nU(UU) {
      return [...UU].sort(((UU, pU) => {
        const aU = dU(UU) ? 0 : 1,
          cU = dU(pU) ? 0 : 1,
          XU = (0, EU.f)(UU) ? 0 : 1,
          HU = (0, EU.f)(pU) ? 0 : 1;
        return aU - cU || AU[UU.status] - AU[pU.status] || XU - HU || (UU.sku < pU.sku ? -1 : UU.sku > pU.sku ? 1 : 0)
      }))
    }
    const MU = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function KU(UU, pU) {
      return MU.filter((aU => UU[aU] !== pU[aU]))
    }
  },
  10546: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => vU,
      C: () => hU,
      E: () => sU,
      I: () => lU,
      K: () => RU,
      N: () => WU,
      Q: () => MU,
      e: () => DU,
      f: () => qU,
      j: () => CU,
      m: () => TU,
      n: () => rU,
      p: () => KU,
      s: () => AU,
      u: () => nU,
      x: () => VU
    });
    var EU = aU(76),
      cU = aU(2056),
      XU = aU(1482),
      dU = aU(10333),
      HU = aU(10553);
    async function sU(UU, pU) {
      return await cU.e.makeSocialApiRequest("/social/creator-products/upsert", UU, pU)
    }
    async function hU(UU, pU) {
      return await cU.e.makeSocialApiRequest("/social/creator-products/set-enabled", UU, pU)
    }
    async function DU(UU, pU) {
      return await cU.e.makeSocialApiRequest("/social/creator-products/delete", UU, pU)
    }
    async function vU(UU, pU) {
      return await cU.e.makeSocialApiRequest("/social/creator-products/review", UU, pU)
    }
    async function AU(UU, pU) {
      const aU = await cU.e.makeSocialApiRequest("/social/creator-products/review-queue", UU, {
        cursor: pU
      }, {
        retries: 2
      });
      if ("ok" !== aU.outcome) throw new Error(`Creator product review queue answered ${aU.outcome}`);
      return {
        items: aU.items,
        cursor: aU.cursor
      }
    }
    async function nU(UU, pU, aU) {
      const EU = await cU.e.makeSocialApiRequest("/social/creator-products/on-sale", UU, void 0 === aU ? {
        cursor: pU
      } : {
        cursor: pU,
        schematicId: aU
      }, {
        retries: 2
      });
      if ("ok" !== EU.outcome) throw new Error(`Creator products on sale answered ${EU.outcome}`);
      return {
        items: EU.items,
        gamesWithMore: EU.gamesWithMore,
        cursor: EU.cursor
      }
    }

    function MU(UU) {
      const {
        userContext: pU,
        isUserContextUpdating: aU
      } = (0, XU.d)();
      return (0, dU.e)((async () => {
        const aU = await cU.e.makeSocialApiRequest("/social/creator-sales/summary", pU, {
          schematicId: UU
        }, {
          retries: 2
        });
        if ("ok" !== aU.outcome) throw new Error(`Creator sales summary answered ${aU.outcome}`);
        return aU.summary
      }), [pU, UU], !aU, "Failed to load creator sales")
    }
    async function KU(UU, pU, aU) {
      const EU = await cU.e.makeSocialApiRequest("/social/creator-sales/members", UU, {
        schematicId: pU,
        sku: aU
      }, {
        retries: 2
      });
      if ("ok" !== EU.outcome) throw new Error(`Creator membership members answered ${EU.outcome}`);
      return EU.members
    }
    async function VU(UU, pU, aU, EU) {
      const XU = await cU.e.makeSocialApiRequest("/social/creator-sales/of-sku", UU, {
        schematicId: pU,
        sku: aU,
        before: EU
      }, {
        retries: 2
      });
      if ("ok" !== XU.outcome) throw new Error(`Creator sku sales answered ${XU.outcome}`);
      return XU.page
    }
    async function bU(UU, pU, aU, EU) {
      const XU = await cU.e.makeSocialApiRequest(pU, UU, aU, {
        retries: EU
      });
      if ("ok" !== XU.outcome) throw new Error(`${pU} answered ${XU.outcome}`);
      return XU
    }
    async function CU(UU, pU, aU) {
      return (await bU(UU, "/social/creator-sales/of-game", {
        schematicId: pU,
        before: aU
      }, 2)).page
    }
    async function rU(UU, pU) {
      return (await bU(UU, "/social/creator-sales/counts", {
        schematicIds: pU
      }, 2)).games
    }
    async function TU(UU, pU) {
      return (await bU(UU, "/social/creator-products/live-players", {
        schematicIds: pU
      }, 0)).games
    }
    async function fU(UU, pU) {
      const aU = await cU.e.makeSocialApiRequest("/social/creator-products/games", UU, void 0 === pU ? {} : {
        ownerDbId: pU
      }, {
        retries: 2
      });
      if ("ok" !== aU.outcome) throw new Error(`Creator product games answered ${aU.outcome}`);
      return aU.games
    }

    function WU(UU, pU) {
      const {
        userContext: aU,
        isUserContextUpdating: EU
      } = (0, XU.d)();
      return (0, dU.e)((async () => {
        const pU = await cU.e.makeSocialApiRequest("/social/creator-payout/progress", aU, void 0 === UU ? {} : {
          ownerDbId: UU
        }, {
          retries: 2
        });
        if ("ok" !== pU.outcome) throw new Error(`Creator payout progress answered ${pU.outcome}`);
        return pU.progress
      }), [aU, UU], pU && !EU, "Failed to load creator payout progress")
    }
    async function qU(UU, pU) {
      const aU = await cU.e.makeSocialApiRequest("/social/creator-products/list", UU, {
        schematicId: pU
      }, {
        retries: 2
      });
      if ("ok" !== aU.outcome) throw new Error(`Creator products answered ${aU.outcome}`);
      return {
        schematicId: pU,
        ownerDbId: aU.ownerDbId,
        products: aU.products
      }
    }

    function lU(UU) {
      const {
        userContext: pU,
        isUserContextUpdating: aU
      } = (0, XU.d)(), [cU, sU] = (0, dU.h)((async () => await qU(pU, UU)), [pU, UU], !aU, "Failed to load creator products", {
        keepOnReload: pU => pU.schematicId === UU
      });
      return {
        state: cU,
        onProduct: (0, EU.useCallback)((UU => {
          sU((pU => ({
            ...pU,
            products: (0, HU.e)(pU.products, UU)
          })))
        }), [sU]),
        onDeleted: (0, EU.useCallback)((UU => {
          sU((pU => {
            const aU = pU.products.filter((pU => pU.sku !== UU.sku));
            return {
              ...pU,
              products: aU
            }
          }))
        }), [sU])
      }
    }

    function RU(UU, pU) {
      const {
        userContext: aU,
        isUserContextUpdating: cU
      } = (0, XU.d)(), [sU, hU] = (0, dU.h)((async () => await fU(aU, UU)), [aU, UU], pU && !cU, "Failed to load creator products");
      return {
        state: sU,
        onProduct: (0, EU.useCallback)((UU => {
          hU((pU => pU.map((pU => pU.schematicId !== UU.schematicId ? pU : {
            ...pU,
            products: (0, HU.e)(pU.products, UU)
          }))))
        }), [hU])
      }
    }
  },
  10831: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU
    });
    var EU = aU(1609);

    function cU(UU, pU) {
      const aU = new Date(pU).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, EU.g)(UU, "creatorPayout:salesTitle", pU, {
        day: "numeric",
        month: "short",
        year: aU,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10807: (UU, pU, aU) => {
    function EU(UU, pU, aU, EU) {
      return aU && EU ? UU("creatorPayout:buyerYou") : null !== pU && void 0 !== pU ? pU : UU("creatorPayout:buyerDeleted")
    }
    aU.d(pU, {
      e: () => EU
    })
  },
  8689: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(76);
    let cU = null;

    function XU() {
      const [UU, pU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        let UU = !1;
        return cU ??= Promise.all([aU.e(103), aU.e(102), aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(39), aU.e(180)]).then((() => aU(43989))), cU.then((aU => {
          UU || pU(aU)
        }), (UU => {
          console.error("Could not load the default textures", UU), cU = null
        })), () => {
          UU = !0
        }
      }), []), UU
    }
  },
  10594: (UU, pU, aU) => {
    function EU(UU) {
      let pU = XU[UU];
      const aU = UU.split(" ");
      if (aU.splice(aU.length - 2, 2), aU.length > 0) {
        const UU = aU.join(" "),
          EU = cU[UU];
        EU && (pU = EU)
      }
      return pU
    }
    aU.d(pU, {
      b: () => XU,
      c: () => EU
    });
    const cU = {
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
      XU = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10776: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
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
  10582: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => bU,
      h: () => MU,
      j: () => vU,
      n: () => AU
    });
    var EU = aU(10591),
      cU = aU(10602),
      XU = aU(10594),
      dU = aU(139);
    const HU = new Set(["Air", "Unloaded", "temp"]),
      sU = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      hU = new Set(EU.f);

    function DU(UU) {
      var pU;
      return !HU.has(UU) && !sU.test(UU) && (null === (pU = (0, dU.c)(cU.i, UU)) || void 0 === pU ? void 0 : pU.name) === UU
    }

    function vU(UU) {
      return hU.has(UU)
    }

    function AU(UU) {
      return DU(UU) || vU(UU)
    }
    const nU = ["SuperGem", "MemberCore"];

    function MU(UU) {
      return nU.includes(UU)
    }
    let KU = null;

    function VU() {
      return null === KU && (cU.h.finish(), KU = Object.keys(cU.i).filter(DU).sort(((UU, pU) => Number(void 0 === cU.i[UU].type) - Number(void 0 === cU.i[pU].type)))), KU
    }

    function bU(UU) {
      var pU, aU;
      return ("GrayscaleArmour" === (null === (pU = (0, dU.c)(cU.i, UU)) || void 0 === pU ? void 0 : pU.type) || Object.hasOwn(XU.b, UU)) && null !== (aU = (0, XU.c)(UU)) && void 0 !== aU ? aU : null
    }
  },
  10562: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => XU,
      b: () => nU,
      c: () => KU,
      f: () => AU,
      i: () => HU,
      l: () => vU,
      m: () => hU,
      q: () => DU,
      u: () => dU,
      v: () => sU,
      w: () => EU,
      x: () => MU
    });
    const EU = 32,
      cU = new RegExp(`^[a-z0-9_]{1,${EU}}$`);

    function XU(UU) {
      return "string" === typeof UU && cU.test(UU)
    }
    const dU = 40,
      HU = 200,
      sU = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      hU = {
        product: 30,
        membership: 5
      },
      DU = 100,
      vU = 20;

    function AU(UU) {
      return void 0 !== UU.draft && null !== UU.draft && "rejected" !== UU.status
    }

    function nU(UU) {
      return void 0 === UU.live || null === UU.live
    }
    const MU = 50,
      KU = 50
  },
  10591: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => cU
    });
    const EU = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      cU = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10752: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      d: () => XU
    });
    var EU = aU(10663);
    const cU = "Air",
      XU = new EU.d(cU, 0, "", (0, EU.o)(""))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);