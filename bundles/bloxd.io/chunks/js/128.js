export const id = 128;
export const ids = [128];
export const modules = {
  10519: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK
    });
    var pK = iK(59),
      aK = iK(1496),
      AK = iK(1988),
      XK = iK(1856),
      VK = iK(1974),
      rK = iK(8796),
      QK = iK(1397),
      WK = iK(8047),
      UK = iK(1368);

    function vK(KK) {
      let {
        close: wK,
        mode: iK
      } = KK;
      const {
        t: vK,
        selectedLanguage: sK
      } = (0, aK.C)(), {
        userContext: jK
      } = (0, QK.c)(), [tK, RK] = (0, pK.useState)(null), [cK, PK] = (0, pK.useState)(0), [uK, YK] = (0, pK.useState)(null), [qK, gK] = (0, pK.useState)(!1), [IK, LK] = (0, pK.useState)(null), HK = "ok" === (null === tK || void 0 === tK ? void 0 : tK.outcome) ? tK.agreement.version : null, hK = null !== HK && HK === uK, NK = "read" !== iK.kind || null !== HK && HK !== iK.accepted.version ? null : iK.accepted, bK = (0, pK.useCallback)((() => {
        YK(HK)
      }), [HK]), CK = () => {
        PK((KK => KK + 1))
      }, DK = "refused" === (null === IK || void 0 === IK ? void 0 : IK.kind) ? "ok" === (null === tK || void 0 === tK ? void 0 : tK.outcome) && (tK.agreement.version === IK.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : IK && "creatorMonetise:acceptFailed";
      (0, pK.useEffect)((() => {
        let KK = !0;
        return RK(null), WK.c.load(jK).then((wK => {
          KK && RK(wK)
        })).catch((() => {
          KK && RK({
            outcome: "failed"
          })
        })), () => {
          KK = !1
        }
      }), [jK, cK]);
      return (0, UK.jsxs)(XK.f, {
        close: wK,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: NK ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: NK ? {
          subtitle: {
            date: (0, aK.g)(sK.code, "creatorMonetise:agreementAcceptedOn", NK.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== NK,
        confirm: NK ? void 0 : {
          text: hK ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !hK || qK,
          loading: qK,
          onClick: () => {
            "ok" === (null === tK || void 0 === tK ? void 0 : tK.outcome) && (gK(!0), LK(null), (0, WK.b)(jK, tK.agreement.version).then((KK => {
              if ("accepted" === KK.outcome) {
                var pK;
                if ("accept" === iK.kind) null === (pK = iK.onAccepted) || void 0 === pK || pK.call(iK);
                wK()
              } else "refused" === KK.outcome ? (LK({
                kind: "refused",
                version: tK.agreement.version
              }), gK(!1), CK()) : (LK({
                kind: "failed"
              }), gK(!1));
              "failed" !== KK.outcome && WK.j.answered(jK, KK.status)
            })).catch((KK => {
              console.error("Failed to accept the creator agreement", KK), LK({
                kind: "failed"
              }), gK(!1)
            })))
          }
        },
        cancel: NK ? void 0 : {
          text: "general:cancel",
          onClick: wK
        },
        footer: DK && (0, UK.jsx)("div", {
          className: "CreatorAgreementError",
          children: vK(DK)
        }),
        children: ["ok" === (null === tK || void 0 === tK ? void 0 : tK.outcome) && (0, UK.jsx)(rK.e, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: bK,
          children: tK.agreement.sections.map((KK => {
            let {
              title: wK,
              paragraphs: iK
            } = KK;
            return (0, UK.jsxs)("section", {
              children: [(0, UK.jsx)("h3", {
                children: wK
              }), iK.map(((KK, wK) => (0, UK.jsx)("p", {
                children: KK
              }, wK)))]
            }, wK)
          }))
        }), "ok" !== (null === tK || void 0 === tK ? void 0 : tK.outcome) && (0, UK.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === tK && (0, UK.jsx)(AK.e, {}), "refused" === (null === tK || void 0 === tK ? void 0 : tK.outcome) && vK("creatorMonetise:acceptRefused"), "failed" === (null === tK || void 0 === tK ? void 0 : tK.outcome) && (0, UK.jsxs)(UK.Fragment, {
            children: [vK("creatorMonetise:agreementFailed"), (0, UK.jsx)(VK.f, {
              padDefaultFocus: !0,
              onClick: CK,
              children: vK("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  10525: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK
    });
    iK(10476);
    var pK = iK(1496),
      aK = iK(10533),
      AK = iK(1368);

    function XK(KK, wK, iK) {
      return "deletionPending" === iK.reason ? KK("creatorMonetise:heldDeletionPending") : null === iK.until ? KK("creatorMonetise:heldBanned") : KK("creatorMonetise:heldBannedUntil", {
        date: (0, pK.g)(wK, "creatorMonetise:heldBannedUntil", iK.until, {
          dateStyle: "medium"
        })
      })
    }

    function VK(KK) {
      let {
        status: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: VK
      } = (0, pK.C)();
      return null === wK.revokedAt && null !== wK.hold ? (0, AK.jsx)("div", {
        className: "StudioPageMessage",
        children: XK(iK, VK.code, wK.hold)
      }) : (null === wK.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", wK.dbId), (0, AK.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, AK.jsx)(aK.e, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10803: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK
    });
    var pK = iK(59),
      aK = iK(10572),
      AK = iK(1884),
      XK = iK(2929),
      VK = iK(1368);
    const rK = (0, pK.memo)((function(KK) {
      var wK;
      let {
        name: iK,
        assets: rK
      } = KK;
      const QK = (0, aK.j)(iK),
        WK = QK ? null : null !== (wK = null === rK || void 0 === rK ? void 0 : rK.getItemIconUrl(iK)) && void 0 !== wK ? wK : null,
        UK = (0, aK.f)(iK),
        [vK, sK] = (0, pK.useState)(null),
        jK = null !== WK && WK !== vK ? WK : null,
        tK = () => {
          console.warn(`Creator product icon: could not load ${iK}'s texture`), sK(jK)
        };
      return (0, VK.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [QK && (0, VK.jsx)(AK.b, {
          name: iK
        }), null !== jK && null !== UK && (0, VK.jsx)(XK.c, {
          url: jK,
          colour: `rgb(${UK.join(", ")})`,
          alt: "",
          onError: tK
        }), null !== jK && null === UK && (0, VK.jsx)("img", {
          src: jK,
          alt: "",
          loading: "lazy",
          onError: tK
        })]
      })
    }))
  },
  10777: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => XK
    });
    var pK = iK(4942),
      aK = iK(1368);

    function AK(KK) {
      let {
        kind: wK
      } = KK;
      return "product" === wK ? (0, aK.jsx)(pK.n, {}) : (0, aK.jsx)(pK.g, {})
    }

    function XK(KK) {
      let {
        kind: wK,
        price: iK
      } = KK;
      return (0, aK.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, aK.jsx)(AK, {
          kind: wK
        }), iK.toLocaleString()]
      })
    }
  },
  10774: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => mK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(10553),
      VK = iK(1496),
      rK = iK(1884),
      QK = iK(1574),
      WK = iK(1974),
      UK = iK(1397),
      vK = iK(146),
      sK = iK(2004),
      jK = iK(1988),
      tK = iK(1856),
      RK = iK(3969),
      cK = iK(8796),
      PK = iK(10290),
      uK = iK(10777),
      YK = iK(10537),
      qK = iK(10779),
      gK = iK(1368);

    function IK(KK, wK) {
      const iK = Math.floor((Date.now() - wK) / vK.d);
      return iK < 1 ? KK("creatorMonetise:memberJoinedToday") : KK(1 === iK ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: iK
      })
    }
    const LK = (0, AK.memo)((function(KK) {
      let {
        member: wK,
        isOwn: iK
      } = KK;
      const {
        t: pK
      } = (0, VK.C)(), {
        memberSince: aK,
        cores: AK,
        renews: XK
      } = wK;
      return (0, gK.jsxs)(QK.d, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, gK.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, gK.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, qK.b)(pK, wK.name, wK.isCreator, iK)
          }), (0, gK.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, gK.jsx)("span", {
              children: IK(pK, aK)
            }), (0, gK.jsx)(uK.i, {
              kind: "membership",
              price: AK
            })]
          })]
        }), null !== XK && (0, gK.jsx)("span", {
          className: XK ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: pK(XK ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function HK(KK) {
      let {
        close: wK,
        membershipName: iK,
        isOwn: pK,
        firstLoad: aK,
        load: XK
      } = KK;
      const {
        t: rK
      } = (0, VK.C)(), [QK, UK] = (0, AK.useState)(0), vK = (0, PK.h)((() => 0 === QK ? aK : XK()), [QK], !0, "Failed to load a membership's members"), sK = "loaded" === vK.status && vK.data.length > 0 ? vK.data : null;
      return (0, gK.jsxs)(tK.f, {
        close: wK,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: iK
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== sK && (0, gK.jsx)(cK.e, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, gK.jsx)(RK.b, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [sK],
            children: sK.map(((KK, wK) => (0, gK.jsx)(LK, {
              member: KK,
              isOwn: pK
            }, wK)))
          })
        }), null === sK && (0, gK.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === vK.status && (0, gK.jsx)(jK.e, {}), "loaded" === vK.status && rK("creatorMonetise:membersNone"), "error" === vK.status && (0, gK.jsxs)(gK.Fragment, {
            children: [rK("creatorMonetise:membersFailed"), (0, gK.jsx)(WK.f, {
              padDefaultFocus: !0,
              onClick: () => {
                UK((KK => KK + 1))
              },
              children: rK("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function hK(KK) {
      var wK, iK;
      let {
        product: pK,
        label: aK,
        isOwn: XK
      } = KK;
      const {
        userContext: VK
      } = (0, UK.c)(), [rK, QK] = (0, AK.useState)(null), {
        schematicId: WK,
        sku: vK
      } = pK, jK = (0, AK.useCallback)((() => (0, YK.r)(VK, WK, vK)), [VK, WK, vK]), tK = (0, AK.useCallback)((() => {
        QK(null)
      }), []);
      return (0, gK.jsxs)(gK.Fragment, {
        children: [(0, gK.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, sK.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: vK
          }),
          onClick: () => {
            const KK = jK();
            KK.catch((() => {})), QK(KK)
          },
          children: aK
        }), null !== rK && (0, gK.jsx)(HK, {
          close: tK,
          membershipName: null !== (wK = null === (iK = pK.live) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : vK,
          isOwn: XK,
          firstLoad: rK,
          load: jK
        })]
      })
    }
    var NK = iK(10785),
      bK = iK(10803),
      CK = iK(10810),
      DK = iK(10825),
      JK = iK(10794),
      MK = iK(10469);

    function OK(KK) {
      let {
        product: wK,
        write: iK
      } = KK;
      const {
        t: pK
      } = (0, VK.C)(), {
        userContext: aK
      } = (0, UK.c)(), {
        busy: AK,
        asking: XK,
        act: QK,
        ask: vK
      } = iK;
      return (0, gK.jsxs)(WK.V, {
        disabled: AK || XK,
        padDestructive: !0,
        onClick: () => {
          vK((0, JK.f)(wK), (KK => {
            KK && QK((0, JK.j)(aK, wK))
          }))
        },
        children: [(0, gK.jsx)(rK.b, {
          name: "trash-can"
        }), pK("general:delete")]
      })
    }

    function dK(KK) {
      let {
        product: wK,
        draft: iK,
        write: pK
      } = KK;
      const {
        t: aK
      } = (0, VK.C)(), {
        userContext: AK
      } = (0, UK.c)(), {
        busy: XK,
        asking: QK,
        act: vK
      } = pK;
      return (0, gK.jsxs)(WK._, {
        disabled: XK || QK,
        onClick: () => {
          vK((0, JK.q)(AK, wK, iK))
        },
        children: [(0, gK.jsx)(rK.b, {
          name: "rotate-right"
        }), aK("creatorMonetise:resubmit")]
      })
    }

    function fK(KK) {
      let {
        product: wK,
        write: iK,
        onEdit: pK
      } = KK;
      const {
        t: AK
      } = (0, VK.C)(), QK = (0, MK.p)(), UK = "rejected" === wK.status ? wK.draft : null;
      return (0, gK.jsxs)("div", {
        className: aK()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== UK
        }),
        children: [(0, XK.e)(wK) && (0, gK.jsx)(OK, {
          product: wK,
          write: iK
        }), null !== UK && (0, gK.jsx)(dK, {
          product: wK,
          draft: UK,
          write: iK
        }), (0, gK.jsxs)(WK._, {
          disabled: QK,
          onClick: () => {
            pK(wK.sku)
          },
          children: [(0, gK.jsx)(rK.b, {
            name: "pen"
          }), AK("general:edit")]
        })]
      })
    }
    var eK = iK(10763);

    function oK(KK) {
      var wK;
      let {
        listing: iK,
        sku: pK
      } = KK;
      const {
        t: aK
      } = (0, VK.C)();
      return (0, gK.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, gK.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (wK = null === iK || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : pK
        }), null !== iK && "" !== iK.description && (0, gK.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: iK.description
        }), (0, gK.jsx)("div", {
          className: "CreatorProductRowSku",
          children: aK("creatorMonetise:skuShort", {
            sku: pK
          })
        })]
      })
    }

    function FK(KK) {
      let {
        field: wK,
        kind: iK,
        draft: pK,
        assets: aK
      } = KK;
      const {
        t: AK
      } = (0, VK.C)();
      switch (wK) {
        case "name":
          return (0, gK.jsx)(gK.Fragment, {
            children: pK.name
          });
        case "description":
          return (0, gK.jsx)(gK.Fragment, {
            children: "" === pK.description ? AK("creatorMonetise:devNoDescription") : pK.description
          });
        case "icon":
          return (0, gK.jsx)(bK.c, {
            name: pK.icon,
            assets: aK
          });
        case "price":
          return (0, gK.jsx)(uK.i, {
            kind: iK,
            price: pK.price
          })
      }
    }

    function ZK(KK) {
      let {
        kind: wK,
        live: iK,
        draft: pK,
        assets: aK
      } = KK;
      const {
        t: XK
      } = (0, VK.C)();
      return (0, gK.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, eK.e)(iK, pK).map((KK => (0, gK.jsxs)(AK.Fragment, {
          children: [(0, gK.jsx)("dt", {
            children: XK(`creatorMonetise:devNew_${KK}`)
          }), (0, gK.jsx)("dd", {
            children: (0, gK.jsx)(FK, {
              field: KK,
              kind: wK,
              draft: pK,
              assets: aK
            })
          })]
        }, KK)))
      })
    }

    function xK(KK) {
      let {
        product: wK,
        assets: iK,
        write: pK
      } = KK;
      const {
        t: aK
      } = (0, VK.C)(), {
        userContext: AK
      } = (0, UK.c)(), {
        busy: QK,
        asking: vK,
        act: sK,
        ask: jK
      } = pK;
      return (0, XK.l)(wK) ? (0, gK.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== wK.draft && null !== wK.live && (0, gK.jsx)(ZK, {
          kind: wK.kind,
          live: wK.live,
          draft: wK.draft,
          assets: iK
        }), (0, gK.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, gK.jsxs)(WK.k, {
            loading: QK,
            disabled: vK,
            onClick: () => {
              sK((0, JK.s)(AK, wK, "approve"))
            },
            children: [(0, gK.jsx)(rK.b, {
              name: "check"
            }), aK("creatorMonetise:approve")]
          }), (0, gK.jsxs)(WK.R, {
            disabled: QK || vK,
            onClick: () => {
              jK((0, JK.c)(wK), (KK => {
                null !== KK && sK((0, JK.s)(AK, wK, "reject", KK))
              }))
            },
            children: [(0, gK.jsx)(rK.b, {
              name: "xmark"
            }), aK("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function yK(KK, wK, iK, pK) {
      return !wK || pK || iK && !KK.disabledByDeveloper ? iK && (0, eK.d)(KK, !1) ? "owner" : null : "developer"
    }

    function zK(KK) {
      let {
        product: wK,
        seller: iK,
        write: pK
      } = KK;
      const {
        userContext: aK
      } = (0, UK.c)(), {
        busy: AK,
        asking: XK,
        act: VK,
        ask: rK
      } = pK;
      return null === iK ? null : (0, gK.jsx)(NK.d, {
        product: wK,
        disabled: AK || XK,
        asDeveloper: "developer" === iK,
        askStop: () => {
          rK((0, JK.i)(wK), (KK => {
            KK && VK((0, JK.w)(aK, wK, !1))
          }))
        },
        act: VK
      })
    }

    function SK(KK) {
      let {
        product: wK,
        count: iK,
        isOwn: pK
      } = KK;
      const {
        t: aK
      } = (0, VK.C)();
      if (null === wK.live) return null;
      if ("product" === wK.kind) return (0, gK.jsx)(CK.f, {
        schematicId: wK.schematicId,
        sku: wK.sku,
        name: wK.live.name,
        count: iK,
        isOwn: pK
      });
      if (null === iK) return null;
      const AK = aK(1 === iK ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: iK
      });
      return 0 === iK ? (0, gK.jsx)("span", {
        className: "CreatorProductRowCount",
        children: AK
      }) : (0, gK.jsx)(hK, {
        product: wK,
        label: AK,
        isOwn: pK
      })
    }
    const mK = (0, AK.memo)((function(KK) {
      var wK;
      let {
        product: iK,
        count: pK,
        assets: VK,
        isDeveloper: rK,
        onEdit: WK,
        onProduct: UK,
        onDeleted: vK,
        inReviewQueue: sK = !1
      } = KK;
      const jK = (0, MK.p)(),
        tK = function(KK, wK) {
          const [iK, pK] = (0, AK.useState)(!1), [aK, XK] = (0, AK.useState)(!1);
          return {
            busy: iK,
            asking: aK,
            act: iK => {
              pK(!0), iK.then((iK => {
                if (pK(!1), "deleted" in iK) return void wK(iK.deleted);
                const {
                  product: aK,
                  problemKey: AK
                } = iK;
                null !== aK && KK(aK), null !== AK && (0, JK.b)(AK)
              }))
            },
            ask: (KK, wK) => {
              XK(!0), KK.then((KK => {
                XK(!1), wK(KK)
              }))
            }
          }
        }(UK, vK),
        RK = void 0 !== WK,
        cK = null !== (wK = iK.live) && void 0 !== wK ? wK : iK.draft;
      return (0, gK.jsxs)(QK.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: aK()("CreatorProductRow", {
          CreatorProductRowReviewing: rK && (0, XK.l)(iK)
        }),
        children: [(0, gK.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== cK && (0, gK.jsx)(bK.c, {
            name: cK.icon,
            assets: VK
          }), (0, gK.jsx)(oK, {
            listing: cK,
            sku: iK.sku
          }), (0, gK.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, gK.jsx)(SK, {
              product: iK,
              count: pK,
              isOwn: RK
            }), null !== cK && (0, gK.jsx)(uK.i, {
              kind: iK.kind,
              price: cK.price
            }), (0, gK.jsx)(DK.d, {
              product: iK,
              inReviewQueue: sK
            }), (0, gK.jsx)(zK, {
              product: iK,
              seller: yK(iK, rK, RK, sK),
              write: tK
            })]
          }), void 0 !== WK && (0, gK.jsx)(fK, {
            product: iK,
            write: jK ? {
              ...tK,
              busy: !0
            } : tK,
            onEdit: jK ? () => {} : WK
          })]
        }), (0, gK.jsx)(DK.h, {
          product: iK
        }), rK && (0, gK.jsx)(xK, {
          product: iK,
          assets: VK,
          write: tK
        })]
      })
    }))
  },
  10785: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK,
      e: () => sK
    });
    var pK = iK(1496),
      aK = iK(1856),
      AK = iK(1974),
      XK = iK(1397),
      VK = iK(10794),
      rK = iK(10763),
      QK = iK(10469),
      WK = iK(1368);

    function UK(KK) {
      let {
        product: wK,
        disabled: iK,
        act: aK
      } = KK;
      const {
        t: rK
      } = (0, pK.C)(), {
        userContext: UK
      } = (0, XK.c)(), vK = (0, QK.p)();
      return (0, WK.jsx)(AK.f, {
        disabled: iK || vK,
        onClick: vK ? void 0 : () => {
          aK((0, VK.w)(UK, wK, !0))
        },
        children: rK("creatorMonetise:sellAgain")
      })
    }

    function vK(KK) {
      let {
        product: wK,
        disabled: iK,
        asDeveloper: aK,
        askStop: QK,
        act: vK
      } = KK;
      const {
        t: sK
      } = (0, pK.C)(), {
        userContext: jK
      } = (0, XK.c)();
      return (0, rK.o)(wK, aK) ? (0, WK.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === wK.status && (0, WK.jsx)(AK.V, {
          disabled: iK,
          padDestructive: !0,
          onClick: QK,
          children: sK("creatorMonetise:stop")
        }), (0, rK.d)(wK, aK) && (0, WK.jsx)(UK, {
          product: wK,
          disabled: iK,
          act: vK
        }), aK && (0, rK.q)(wK) && (0, WK.jsx)(AK.V, {
          disabled: iK,
          padDestructive: !0,
          onClick: () => {
            vK((0, VK.w)(jK, wK, !1))
          },
          children: sK("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function sK(KK) {
      let {
        product: wK,
        saving: iK,
        answer: pK,
        act: AK,
        onKeep: rK
      } = KK;
      const {
        userContext: QK
      } = (0, XK.c)(), {
        confirmText: UK,
        cancelText: vK,
        ...sK
      } = (0, VK.m)(wK, !1);
      return (0, WK.jsx)(aK.f, {
        close: rK,
        disablePressBackgroundToClose: iK,
        className: "CreatorProductEditorStop",
        ...sK,
        confirm: {
          text: UK,
          loading: iK,
          onClick: () => {
            AK((0, VK.w)(QK, wK, !1))
          }
        },
        cancel: {
          text: vK,
          disabled: iK,
          onClick: rK
        },
        footer: pK
      })
    }
  },
  10810: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => bK,
      f: () => NK
    });
    iK(10476);
    var pK = iK(59),
      aK = iK(2004),
      AK = iK(1496),
      XK = iK(1340),
      VK = iK.n(XK),
      rK = iK(10553),
      QK = iK(1884),
      WK = iK(1988),
      UK = iK(1856),
      vK = iK(4942),
      sK = iK(1574),
      jK = iK(1974),
      tK = iK(1397),
      RK = iK(10290),
      cK = iK(10772),
      PK = iK(10537),
      uK = iK(10816),
      YK = iK(10779),
      qK = iK(1368);
    const gK = (0, pK.memo)((function(KK) {
      let {
        sale: {
          title: wK,
          purchase: iK,
          priceSuperGems: pK,
          undone: aK
        },
        isOwn: XK
      } = KK;
      const {
        t: rK,
        selectedLanguage: QK
      } = (0, AK.C)(), WK = (0, YK.b)(rK, iK.buyerName, iK.byCreator, XK);
      return (0, qK.jsxs)(sK.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, qK.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, qK.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: null !== wK && void 0 !== wK ? wK : WK
          }), (0, qK.jsxs)("span", {
            className: "CreatorPayoutLineWhere",
            children: [void 0 !== wK && (0, qK.jsx)("span", {
              className: "CreatorPayoutLineWho",
              children: (0, qK.jsx)("span", {
                className: "CreatorPayoutLineBuyer",
                children: WK
              })
            }), (0, qK.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, uK.d)(QK.code, iK.at)
            })]
          })]
        }), (0, qK.jsxs)("span", {
          className: VK()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== aK
          }),
          children: [(0, qK.jsx)(vK.n, {}), pK.toLocaleString(), null !== aK && (0, qK.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: rK(`creatorPayout:reason_${aK}`)
          })]
        })]
      })
    }));

    function IK(KK) {
      var wK;
      let {
        name: iK,
        isOwn: aK,
        getPage: XK,
        close: VK
      } = KK;
      const {
        t: vK
      } = (0, AK.C)(), {
        isUserContextUpdating: sK
      } = (0, tK.c)(), [cK, PK] = (0, pK.useState)(0), [uK, YK] = (0, RK.k)((async () => await XK(null)), [XK, cK], !sK, "Failed to load a creator's sales"), [IK, LK] = (0, pK.useState)(!1), [HK, hK] = (0, pK.useState)(!1), NK = "loaded" === uK.status ? uK.data : null, bK = null !== (wK = null === NK || void 0 === NK ? void 0 : NK.before) && void 0 !== wK ? wK : null;
      return (0, qK.jsx)(UK.f, {
        close: VK,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: iK
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, qK.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === uK.status && (0, qK.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, qK.jsx)(WK.e, {})
          }), "error" === uK.status && (0, qK.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [vK("creatorMonetise:salesOfFailed"), (0, qK.jsx)(jK.f, {
              onClick: () => {
                PK((KK => KK + 1))
              },
              children: vK("general:tryAgain")
            })]
          }), null !== NK && 0 === NK.sales.length && (0, qK.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: vK("creatorMonetise:salesOfNone")
          }), void 0 !== (null === NK || void 0 === NK ? void 0 : NK.totals) && NK.sales.length > 0 && (0, qK.jsx)("p", {
            className: "CreatorSkuSalesTotals",
            children: vK(NK.totals.undone > 0 ? "creatorMonetise:salesOfTotalUndone" : "creatorMonetise:rowSales", {
              count: NK.totals.sold,
              undone: NK.totals.undone
            })
          }), null !== NK && NK.sales.length > 0 && (0, qK.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: NK.sales.map((KK => (0, qK.jsx)(gK, {
              sale: KK,
              isOwn: aK
            }, KK.index)))
          }), null !== bK && (0, qK.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [HK && (0, qK.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: vK("creatorMonetise:salesOfFailed")
            }), (0, qK.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: IK,
              onClick: () => {
                var KK;
                KK = bK, LK(!0), hK(!1), XK(KK).then((wK => {
                  YK((iK => iK.before === KK ? {
                    ...iK,
                    sales: [...iK.sales, ...wK.sales],
                    before: wK.before
                  } : iK))
                })).catch((KK => {
                  console.error("Failed to load more of a creator's sales", KK), hK(!0)
                })).finally((() => {
                  LK(!1)
                }))
              },
              children: [vK("creatorPayout:showMore", {
                count: Math.min(bK, rK.C)
              }), (0, qK.jsx)(QK.b, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function LK(KK) {
      let {
        schematicId: wK,
        sku: iK,
        name: aK,
        isOwn: AK,
        close: XK
      } = KK;
      const {
        userContext: VK
      } = (0, tK.c)(), rK = (0, pK.useCallback)((KK => (0, PK.w)(VK, wK, iK, KK)), [VK, wK, iK]);
      return (0, qK.jsx)(IK, {
        name: aK,
        isOwn: AK,
        getPage: rK,
        close: XK
      })
    }

    function HK(KK) {
      let {
        schematicId: wK,
        name: iK,
        onSold: aK,
        close: AK
      } = KK;
      const {
        userContext: XK
      } = (0, tK.c)(), VK = (0, pK.useCallback)((async KK => {
        const iK = await (0, PK.i)(XK, wK, KK);
        return null === KK && (aK(iK.sold), (0, cK.e)(XK, wK, iK.sold)), {
          sales: iK.sales.map((KK => {
            var wK;
            return {
              ...KK,
              title: null !== (wK = KK.productName) && void 0 !== wK ? wK : KK.sku
            }
          })),
          before: iK.before,
          totals: {
            sold: iK.sold,
            undone: iK.undone
          }
        }
      }), [XK, wK, aK]);
      return (0, qK.jsx)(IK, {
        name: iK,
        isOwn: !1,
        getPage: VK,
        close: AK
      })
    }

    function hK(KK) {
      let {
        count: wK,
        analyticsId: iK,
        renderPopup: XK
      } = KK;
      const {
        t: VK
      } = (0, AK.C)(), [rK, QK] = (0, pK.useState)(!1);
      return (0, qK.jsxs)(qK.Fragment, {
        children: [null !== wK && (0, qK.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, aK.getAnalyticsClickAttributes)({
            id: iK
          }),
          onClick: () => {
            QK(!0)
          },
          children: VK("creatorMonetise:rowSales", {
            count: wK
          })
        }), rK && XK((() => {
          QK(!1)
        }))]
      })
    }

    function NK(KK) {
      let {
        schematicId: wK,
        sku: iK,
        name: pK,
        count: aK,
        isOwn: AK
      } = KK;
      return (0, qK.jsx)(hK, {
        count: aK,
        analyticsId: "studio_monetise.product_sales",
        renderPopup: KK => (0, qK.jsx)(LK, {
          schematicId: wK,
          sku: iK,
          name: pK,
          isOwn: AK,
          close: KK
        })
      })
    }

    function bK(KK) {
      let {
        schematicId: wK,
        name: iK,
        count: aK
      } = KK;
      const [AK, XK] = (0, pK.useState)(aK);
      return (0, pK.useEffect)((() => {
        XK(aK)
      }), [aK]), (0, qK.jsx)(hK, {
        count: AK,
        analyticsId: "studio_monetise.game_sales",
        renderPopup: KK => (0, qK.jsx)(HK, {
          schematicId: wK,
          name: iK,
          onSold: XK,
          close: KK
        })
      })
    }
  },
  10825: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      h: () => UK,
      i: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1496),
      XK = iK(10763),
      VK = iK(10777),
      rK = iK(10533),
      QK = iK(1368);

    function WK(KK) {
      let {
        product: wK,
        inReviewQueue: iK
      } = KK;
      const {
        t: pK
      } = (0, AK.C)();
      return (0, QK.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, XK.h)(wK, iK).map((KK => (0, QK.jsx)("span", {
          className: aK()("CreatorProductBadge", `CreatorProductBadge_${KK}`),
          children: pK(`creatorMonetise:badge_${KK}`)
        }, KK)))
      })
    }

    function UK(KK) {
      let {
        product: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)();
      return null === wK.rejectionReason ? null : (0, QK.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === wK.rejectionReason ? iK("creatorMonetise:rejectedNoReason") : iK("creatorMonetise:rejectedBecause", {
          reason: wK.rejectionReason
        })
      })
    }

    function vK(KK) {
      let {
        product: wK,
        action: iK
      } = KK;
      const {
        t: pK
      } = (0, AK.C)(), aK = function(KK) {
        return "approved" === KK.status ? null !== KK.draft ? null : (0, XK.m)(KK) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, XK.x)(KK) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === KK.status ? "creatorMonetise:statusLine_rejected" : "disabled" === KK.status ? "product" === KK.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === KK.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(wK), vK = (0, XK.x)(wK);
      return (0, QK.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, QK.jsx)(WK, {
          product: wK,
          inReviewQueue: !1
        }), null !== aK && (0, QK.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [vK && (0, QK.jsx)(rK.e, {
            translationKey: aK
          }), !vK && pK(aK)]
        }), null !== wK.draft && null !== wK.live && (0, QK.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [pK("creatorMonetise:sellingNow", {
            name: wK.live.name
          }), (0, QK.jsx)(VK.i, {
            kind: wK.kind,
            price: wK.live.price
          })]
        }), (0, QK.jsx)(UK, {
          product: wK
        }), iK]
      })
    }
  },
  10533: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK
    });
    iK(10476);
    var pK = iK(1496),
      aK = iK(2352),
      AK = iK(10469),
      XK = iK(1368);
    const VK = "help@bloxd.io";

    function rK(KK) {
      let {
        translationKey: wK
      } = KK;
      const {
        t: iK
      } = (0, pK.C)(), rK = (0, AK.p)(), [QK, WK] = (0, aK.e)(iK, wK, "email");
      return (0, XK.jsxs)(XK.Fragment, {
        children: [QK, rK && (0, XK.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff",
          children: VK
        }), !rK && (0, XK.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${VK}`,
          children: VK
        }), WK]
      })
    }
  },
  10772: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK,
      f: () => vK
    });
    var pK = iK(59),
      aK = iK(10553),
      AK = iK(1397),
      XK = iK(10537);
    const VK = 3e4,
      rK = 3e5;

    function QK(KK) {
      const wK = [];
      for (let iK = 0; iK < KK.length; iK += aK.i) wK.push(KK.slice(iK, iK + aK.i));
      return wK
    }
    const WK = new WeakMap;
    async function UK(KK, wK, iK) {
      var pK, aK;
      const AK = WK.get(KK),
        XK = await (null === AK || void 0 === AK || null === (pK = AK.get(wK)) || void 0 === pK ? void 0 : pK.answer);
      (null === XK || void 0 === XK || null === (aK = XK.get(wK)) || void 0 === aK ? void 0 : aK.sold) !== iK && (null === AK || void 0 === AK || AK.delete(wK))
    }

    function vK(KK) {
      const {
        userContext: wK
      } = (0, AK.c)(), [iK, aK] = (0, pK.useState)(new Map), [UK, vK] = (0, pK.useState)(new Map), sK = KK.map((KK => {
        let {
          schematicId: wK
        } = KK;
        return wK
      })).join(",");
      return (0, pK.useEffect)((() => {
        if ("" === sK) return;
        const KK = sK.split(",");
        let iK = !1;
        for (const VK of function(KK, wK) {
            var iK;
            const pK = Date.now(),
              aK = null !== (iK = WK.get(KK)) && void 0 !== iK ? iK : new Map;
            WK.set(KK, aK);
            const AK = async wK => {
              const iK = new Map;
              try {
                for (const pK of await (0, XK.n)(KK, wK)) iK.set(pK.schematicId, pK)
              } catch (pK) {
                console.error("Failed to load games' sales counts", pK)
              }
              for (const KK of wK) iK.has(KK) || aK.delete(KK);
              return iK
            }, VK = wK.filter((KK => {
              var wK, iK;
              return pK - (null !== (wK = null === (iK = aK.get(KK)) || void 0 === iK ? void 0 : iK.readAt) && void 0 !== wK ? wK : -1 / 0) >= rK
            }));
            for (const XK of QK(VK)) {
              const KK = AK(XK);
              for (const wK of XK) aK.set(wK, {
                readAt: pK,
                answer: KK
              })
            }
            return [...new Set(wK.map((KK => aK.get(KK).answer)))]
          }(wK, KK)) VK.then((KK => {
          iK || aK((wK => new Map([...wK, ...KK])))
        }));
        const pK = () => {
          (async function(KK, wK) {
            const iK = await Promise.all(QK(wK).map((wK => (0, XK.k)(KK, wK))));
            return new Map(iK.flat().map((KK => {
              let {
                schematicId: wK,
                players: iK
              } = KK;
              return [wK, iK]
            })))
          })(wK, KK).then((KK => {
            iK || vK(KK)
          })).catch((KK => {
            console.error("Failed to load games' live players", KK)
          }))
        };
        pK();
        const AK = setInterval(pK, VK);
        return () => {
          iK = !0, clearInterval(AK)
        }
      }), [wK, sK]), KK => {
        var wK, pK;
        return {
          counts: null !== (wK = iK.get(KK)) && void 0 !== wK ? wK : null,
          players: null !== (pK = UK.get(KK)) && void 0 !== pK ? pK : null
        }
      }
    }
  },
  10794: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => tK,
      c: () => vK,
      f: () => WK,
      i: () => jK,
      j: () => rK,
      m: () => sK,
      q: () => QK,
      s: () => UK,
      w: () => VK
    });
    var pK = iK(1854),
      aK = iK(10557),
      AK = iK(10537);
    async function XK(KK, wK, iK) {
      try {
        const KK = await iK();
        return "saved" === KK.outcome ? {
          product: KK.product,
          problemKey: null
        } : "deleted" === KK.outcome || "conflict" === KK.outcome && null === KK.product ? {
          deleted: wK
        } : {
          product: "conflict" === KK.outcome ? KK.product : null,
          problemKey: (0, aK.u)(KK, !1).key
        }
      } catch (pK) {
        return console.error(`Failed to ${KK} a creator product`, pK), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function VK(KK, wK, iK) {
      return await XK("turn on or off", wK, (() => (0, AK.B)(KK, {
        schematicId: wK.schematicId,
        sku: wK.sku,
        enabled: iK,
        expectedVersion: wK.version
      })))
    }
    async function rK(KK, wK) {
      return await XK("delete", wK, (() => (0, AK.b)(KK, {
        schematicId: wK.schematicId,
        sku: wK.sku,
        expectedVersion: wK.version,
        submittedAt: wK.submittedAt,
        reviewedAt: wK.reviewedAt
      })))
    }
    async function QK(KK, wK, iK) {
      return await XK("resubmit", wK, (() => (0, AK.F)(KK, {
        schematicId: wK.schematicId,
        sku: wK.sku,
        kind: wK.kind,
        listing: iK,
        expectedVersion: wK.version
      })))
    }
    async function WK(KK) {
      var wK, iK;
      return !0 === await pK.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (wK = null === (iK = KK.draft) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : KK.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function UK(KK, wK, iK, pK) {
      return await XK(iK, wK, (() => (0, AK.z)(KK, {
        schematicId: wK.schematicId,
        sku: wK.sku,
        decision: iK,
        reason: pK,
        expectedVersion: wK.version,
        submittedAt: wK.submittedAt
      })))
    }
    async function vK(KK) {
      var wK, iK;
      const aK = await pK.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (wK = null === (iK = KK.draft) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : KK.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof aK && "submit" === (null === aK || void 0 === aK ? void 0 : aK.type) ? aK.value.trim() : null
    }

    function sK(KK, wK) {
      var iK, pK;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${wK?"stopLineDev":"stopLine"}_${KK.kind}`,
        textOpts: {
          title: {
            name: null !== (iK = null === (pK = KK.live) || void 0 === pK ? void 0 : pK.name) && void 0 !== iK ? iK : KK.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function jK(KK) {
      return !0 === await pK.NotificationProvider.showPromptPopup(sK(KK, !0)).getResult()
    }

    function tK(KK) {
      pK.NotificationProvider.showAlertPopup({
        title: KK
      })
    }
  },
  10557: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => cK,
      F: () => WK,
      e: () => vK,
      g: () => VK,
      i: () => RK,
      k: () => tK,
      n: () => QK,
      q: () => sK,
      u: () => YK,
      y: () => PK
    });
    var pK = iK(10553),
      aK = iK(10572),
      AK = iK(10565),
      XK = iK(10763);
    const VK = {
        nameMax: pK.v,
        descriptionMax: pK.n,
        productMin: pK.x.product.min.toLocaleString(),
        productMax: pK.x.product.max.toLocaleString(),
        membershipMin: pK.x.membership.min,
        membershipMax: pK.x.membership.max,
        skusMax: pK.u,
        pendingMax: pK.q
      },
      rK = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function QK(KK, wK) {
      var iK;
      return null !== (iK = (0, AK.h)(wK)) && void 0 !== iK ? iK : rK[KK]
    }

    function WK(KK) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: rK[KK],
        price: String(pK.x[KK].min)
      }
    }

    function UK(KK) {
      var wK;
      return null !== (wK = KK.draft) && void 0 !== wK ? wK : KK.live
    }

    function vK(KK) {
      const wK = UK(KK);
      return null === wK ? {
        ...WK(KK.kind),
        sku: KK.sku
      } : {
        sku: KK.sku,
        name: wK.name,
        description: wK.description,
        icon: wK.icon,
        price: String(wK.price)
      }
    }

    function sK(KK) {
      return KK.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, pK.y).replace(/_+$/, "")
    }

    function jK(KK) {
      const wK = KK.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(wK) ? Number(wK.replace(/[,.']/g, "")) : NaN
    }

    function tK(KK) {
      return {
        name: KK.name.trim(),
        description: KK.description.trim(),
        icon: KK.icon,
        price: jK(KK.price)
      }
    }

    function RK(KK, wK, iK) {
      const AK = {};
      null !== iK && ((0, pK.D)(wK.sku) ? iK.some((KK => KK.sku === wK.sku)) && (AK.sku = "creatorMonetise:skuTaken") : AK.sku = "" === wK.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const XK = wK.name.trim();
      "" === XK ? AK.name = "creatorMonetise:nameMissing" : XK.length > pK.v && (AK.name = "creatorMonetise:nameTooLong"), wK.description.trim().length > pK.n && (AK.description = "creatorMonetise:descriptionTooLong");
      const {
        min: VK,
        max: rK
      } = pK.x[KK], QK = jK(wK.price);
      return QK >= VK && QK <= rK || (AK.price = `creatorMonetise:priceRange_${KK}`), (0, aK.k)(wK.icon) || (AK.icon = "creatorMonetise:iconMissing"), AK
    }

    function cK(KK, wK) {
      const iK = UK(KK);
      return null !== iK && 0 === (0, XK.e)(iK, wK).length
    }

    function PK(KK, wK) {
      return null !== KK && cK(KK, tK(wK))
    }

    function uK(KK) {
      switch (KK.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${KK.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", KK), "creatorMonetise:saveFailed"
    }

    function YK(KK, wK) {
      if ("invalid" === KK.outcome) switch (KK.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: KK.problem, key: `creatorMonetise:invalid_${KK.problem}`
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
      return "conflict" === KK.outcome && wK ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: uK(KK)
      }
    }
  },
  10546: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      f: () => aK
    });
    var pK = iK(10553);

    function aK(KK, wK) {
      return KK.some((KK => KK.sku === wK.sku)) ? KK.map((KK => KK.sku === wK.sku ? wK : KK)) : [...KK, wK]
    }

    function AK(KK) {
      return KK.reduce(((KK, wK) => KK + wK.products.filter(pK.l).length), 0)
    }
  },
  10565: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK,
      c: () => tK,
      f: () => VK,
      g: () => rK,
      h: () => cK
    });
    var pK = iK(10572),
      aK = iK(10577),
      AK = iK(10390);
    const XK = 120;

    function VK(KK) {
      return KK.replace(/-/g, " ")
    }

    function rK(KK) {
      return VK(KK.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function QK(KK, wK) {
      const iK = [
        [],
        [],
        []
      ];
      for (const pK of KK) {
        const KK = VK(pK.toLowerCase()),
          aK = KK.indexOf(wK); - 1 !== aK && iK[KK === wK ? 0 : 0 === aK || " " === KK[aK - 1] ? 1 : 2].push(pK)
      }
      return iK
    }

    function WK(KK, wK) {
      if ("" === wK) {
        const wK = "items" === KK ? (0, pK.d)() : aK.d;
        return {
          shown: "items" === KK ? wK.slice(0, XK) : wK,
          total: wK.length
        }
      }
      const iK = QK((0, pK.d)(), wK),
        AK = QK(aK.d, wK),
        VK = [];
      let rK = XK;
      for (let pK = 0; pK < iK.length; pK++) {
        const KK = iK[pK].slice(0, rK);
        rK -= KK.length, VK.push(...AK[pK], ...KK)
      }
      return {
        shown: VK,
        total: iK.flat().length + AK.flat().length
      }
    }

    function UK(KK) {
      return rK(KK).split(" ").map((KK => KK.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const vK = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function sK(KK) {
      const wK = new Map;
      for (const iK of KK) {
        const KK = UK(iK).join(" ");
        wK.has(KK) || wK.set(KK, iK)
      }
      return wK
    }
    let jK = null;

    function tK() {
      return jK ??= {
        items: sK((0, pK.d)()),
        symbols: sK(aK.d.filter((KK => vK.has(KK))))
      }, jK
    }

    function RK(KK, wK) {
      for (let iK = KK.length; iK > 0; iK--)
        for (let pK = KK.length - iK; pK >= 0; pK--) {
          const aK = KK.slice(pK, pK + iK),
            XK = aK[iK - 1];
          for (const KK of new Set([(0, AK.o)(XK), XK])) {
            const iK = wK.get([...aK.slice(0, -1), KK].join(" "));
            if (void 0 !== iK) return iK
          }
        }
    }

    function cK(KK) {
      var wK, iK;
      const {
        items: pK,
        symbols: aK
      } = tK(), AK = UK(KK);
      return null !== (wK = null !== (iK = RK(AK, pK)) && void 0 !== iK ? iK : RK(AK, aK)) && void 0 !== wK ? wK : null
    }
  },
  10763: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => sK,
      d: () => QK,
      e: () => tK,
      h: () => aK,
      l: () => UK,
      m: () => AK,
      o: () => WK,
      q: () => VK,
      t: () => XK,
      x: () => rK
    });
    var pK = iK(10553);

    function aK(KK, wK) {
      const iK = [];
      return "disabled" === KK.status ? iK.push(KK.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === KK.status || "pendingReview" === KK.status && !wK) && iK.push(KK.status), null === KK.draft || null === KK.live || wK ? AK(KK) && iK.push("changeRejected") : iK.push("changePending"), iK
    }

    function AK(KK) {
      return ("approved" === KK.status || "disabled" === KK.status) && null !== KK.rejectionReason
    }

    function XK(KK) {
      return null !== KK.rejectionReason
    }

    function VK(KK) {
      return "disabled" === KK.status && !KK.disabledByDeveloper
    }

    function rK(KK) {
      return "disabled" === KK.status && KK.disabledByDeveloper
    }

    function QK(KK, wK) {
      return wK ? rK(KK) : VK(KK)
    }

    function WK(KK, wK) {
      return "approved" === KK.status || QK(KK, wK) || wK && VK(KK)
    }

    function UK(KK) {
      return (0, pK.l)(KK) || WK(KK, !0)
    }
    const vK = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function sK(KK) {
      return [...KK].sort(((KK, wK) => {
        const iK = XK(KK) ? 0 : 1,
          aK = XK(wK) ? 0 : 1,
          AK = (0, pK.l)(KK) ? 0 : 1,
          VK = (0, pK.l)(wK) ? 0 : 1;
        return iK - aK || vK[KK.status] - vK[wK.status] || AK - VK || (KK.sku < wK.sku ? -1 : KK.sku > wK.sku ? 1 : 0)
      }))
    }
    const jK = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function tK(KK, wK) {
      return jK.filter((iK => KK[iK] !== wK[iK]))
    }
  },
  10537: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => QK,
      F: () => rK,
      G: () => IK,
      I: () => LK,
      M: () => qK,
      P: () => jK,
      b: () => WK,
      e: () => gK,
      i: () => PK,
      k: () => YK,
      n: () => uK,
      r: () => tK,
      u: () => vK,
      v: () => sK,
      w: () => RK,
      z: () => UK
    });
    var pK = iK(59),
      aK = iK(2018),
      AK = iK(1397),
      XK = iK(10290),
      VK = iK(10546);
    async function rK(KK, wK) {
      return await aK.e.makeSocialApiRequest("/social/creator-products/upsert", KK, wK)
    }
    async function QK(KK, wK) {
      return await aK.e.makeSocialApiRequest("/social/creator-products/set-enabled", KK, wK)
    }
    async function WK(KK, wK) {
      return await aK.e.makeSocialApiRequest("/social/creator-products/delete", KK, wK)
    }
    async function UK(KK, wK) {
      return await aK.e.makeSocialApiRequest("/social/creator-products/review", KK, wK)
    }
    async function vK(KK, wK) {
      const iK = await aK.e.makeSocialApiRequest("/social/creator-products/review-queue", KK, {
        cursor: wK
      }, {
        retries: 2
      });
      if ("ok" !== iK.outcome) throw new Error(`Creator product review queue answered ${iK.outcome}`);
      return {
        items: iK.items,
        cursor: iK.cursor
      }
    }
    async function sK(KK, wK, iK) {
      const pK = await aK.e.makeSocialApiRequest("/social/creator-products/on-sale", KK, void 0 === iK ? {
        cursor: wK
      } : {
        cursor: wK,
        schematicId: iK
      }, {
        retries: 2
      });
      if ("ok" !== pK.outcome) throw new Error(`Creator products on sale answered ${pK.outcome}`);
      return {
        items: pK.items,
        gamesWithMore: pK.gamesWithMore,
        cursor: pK.cursor
      }
    }

    function jK(KK) {
      const {
        userContext: wK,
        isUserContextUpdating: iK
      } = (0, AK.c)();
      return (0, XK.h)((async () => {
        const iK = await aK.e.makeSocialApiRequest("/social/creator-sales/summary", wK, {
          schematicId: KK
        }, {
          retries: 2
        });
        if ("ok" !== iK.outcome) throw new Error(`Creator sales summary answered ${iK.outcome}`);
        return iK.summary
      }), [wK, KK], !iK, "Failed to load creator sales")
    }
    async function tK(KK, wK, iK) {
      const pK = await aK.e.makeSocialApiRequest("/social/creator-sales/members", KK, {
        schematicId: wK,
        sku: iK
      }, {
        retries: 2
      });
      if ("ok" !== pK.outcome) throw new Error(`Creator membership members answered ${pK.outcome}`);
      return pK.members
    }
    async function RK(KK, wK, iK, pK) {
      const AK = await aK.e.makeSocialApiRequest("/social/creator-sales/of-sku", KK, {
        schematicId: wK,
        sku: iK,
        before: pK
      }, {
        retries: 2
      });
      if ("ok" !== AK.outcome) throw new Error(`Creator sku sales answered ${AK.outcome}`);
      return AK.page
    }
    async function cK(KK, wK, iK, pK) {
      const AK = await aK.e.makeSocialApiRequest(wK, KK, iK, {
        retries: pK
      });
      if ("ok" !== AK.outcome) throw new Error(`${wK} answered ${AK.outcome}`);
      return AK
    }
    async function PK(KK, wK, iK) {
      return (await cK(KK, "/social/creator-sales/of-game", {
        schematicId: wK,
        before: iK
      }, 2)).page
    }
    async function uK(KK, wK) {
      return (await cK(KK, "/social/creator-sales/counts", {
        schematicIds: wK
      }, 2)).games
    }
    async function YK(KK, wK) {
      return (await cK(KK, "/social/creator-products/live-players", {
        schematicIds: wK
      }, 0)).games
    }

    function qK(KK, wK) {
      const {
        userContext: iK,
        isUserContextUpdating: pK
      } = (0, AK.c)();
      return (0, XK.h)((async () => {
        const wK = await aK.e.makeSocialApiRequest("/social/creator-payout/progress", iK, void 0 === KK ? {} : {
          ownerDbId: KK
        }, {
          retries: 2
        });
        if ("ok" !== wK.outcome) throw new Error(`Creator payout progress answered ${wK.outcome}`);
        return wK.progress
      }), [iK, KK], wK && !pK, "Failed to load creator payout progress")
    }
    async function gK(KK, wK) {
      const iK = await aK.e.makeSocialApiRequest("/social/creator-products/list", KK, {
        schematicId: wK
      }, {
        retries: 2
      });
      if ("ok" !== iK.outcome) throw new Error(`Creator products answered ${iK.outcome}`);
      return {
        schematicId: wK,
        ownerDbId: iK.ownerDbId,
        products: iK.products
      }
    }

    function IK(KK) {
      const {
        userContext: wK,
        isUserContextUpdating: iK
      } = (0, AK.c)(), [aK, rK] = (0, XK.k)((async () => await gK(wK, KK)), [wK, KK], !iK, "Failed to load creator products", {
        keepOnReload: wK => wK.schematicId === KK
      });
      return {
        state: aK,
        onProduct: (0, pK.useCallback)((KK => {
          rK((wK => ({
            ...wK,
            products: (0, VK.f)(wK.products, KK)
          })))
        }), [rK]),
        onDeleted: (0, pK.useCallback)((KK => {
          rK((wK => {
            const iK = wK.products.filter((wK => wK.sku !== KK.sku));
            return {
              ...wK,
              products: iK
            }
          }))
        }), [rK])
      }
    }

    function LK(KK, wK) {
      const {
        userContext: iK,
        isUserContextUpdating: rK
      } = (0, AK.c)(), [QK, WK] = (0, XK.k)((async () => await async function(KK, wK) {
        const iK = await aK.e.makeSocialApiRequest("/social/creator-products/games", KK, void 0 === wK ? {} : {
          ownerDbId: wK
        }, {
          retries: 2
        });
        if ("ok" !== iK.outcome) throw new Error(`Creator product games answered ${iK.outcome}`);
        return iK.games
      }(iK, KK)), [iK, KK], wK && !rK, "Failed to load creator products");
      return {
        state: QK,
        onProduct: (0, pK.useCallback)((KK => {
          WK((wK => wK.map((wK => wK.schematicId !== KK.schematicId ? wK : {
            ...wK,
            products: (0, VK.f)(wK.products, KK)
          }))))
        }), [WK])
      }
    }
  },
  10816: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    var pK = iK(1496);

    function aK(KK, wK) {
      const iK = new Date(wK).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, pK.g)(KK, "creatorPayout:salesTitle", wK, {
        day: "numeric",
        month: "short",
        year: iK,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10779: (KK, wK, iK) => {
    function pK(KK, wK, iK, pK) {
      return iK && pK ? KK("creatorPayout:buyerYou") : null !== wK && void 0 !== wK ? wK : KK("creatorPayout:buyerDeleted")
    }
    iK.d(wK, {
      b: () => pK
    })
  },
  8662: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK
    });
    var pK = iK(59);
    let aK = null;

    function AK() {
      const [KK, wK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        let KK = !1;
        return aK ??= Promise.all([iK.e(102), iK.e(104), iK.e(103), iK.e(105), iK.e(101), iK.e(39), iK.e(179)]).then((() => iK(43433))), aK.then((iK => {
          KK || wK(iK)
        }), (KK => {
          console.error("Could not load the default textures", KK), aK = null
        })), () => {
          KK = !0
        }
      }), []), KK
    }
  },
  10580: (KK, wK, iK) => {
    function pK(KK) {
      let wK = AK[KK];
      const iK = KK.split(" ");
      if (iK.splice(iK.length - 2, 2), iK.length > 0) {
        const KK = iK.join(" "),
          pK = aK[KK];
        pK && (wK = pK)
      }
      return wK
    }
    iK.d(wK, {
      c: () => AK,
      d: () => pK
    });
    const aK = {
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
      AK = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10752: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK
    });
    const pK = {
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
  10572: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => RK,
      f: () => cK,
      h: () => jK,
      j: () => UK,
      k: () => vK
    });
    var pK = iK(10577),
      aK = iK(10583),
      AK = iK(10580),
      XK = iK(137);
    const VK = new Set(["Air", "Unloaded", "temp"]),
      rK = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      QK = new Set(pK.d);

    function WK(KK) {
      var wK;
      return !VK.has(KK) && !rK.test(KK) && (null === (wK = (0, XK.b)(aK.g, KK)) || void 0 === wK ? void 0 : wK.name) === KK
    }

    function UK(KK) {
      return QK.has(KK)
    }

    function vK(KK) {
      return WK(KK) || UK(KK)
    }
    const sK = ["SuperGem", "MemberCore"];

    function jK(KK) {
      return sK.includes(KK)
    }
    let tK = null;

    function RK() {
      return null === tK && (aK.f.finish(), tK = Object.keys(aK.g).filter(WK).sort(((KK, wK) => Number(void 0 === aK.g[KK].type) - Number(void 0 === aK.g[wK].type)))), tK
    }

    function cK(KK) {
      var wK, iK;
      return ("GrayscaleArmour" === (null === (wK = (0, XK.b)(aK.g, KK)) || void 0 === wK ? void 0 : wK.type) || Object.hasOwn(AK.c, KK)) && null !== (iK = (0, AK.d)(KK)) && void 0 !== iK ? iK : null
    }
  },
  10553: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => jK,
      D: () => AK,
      e: () => sK,
      i: () => tK,
      l: () => vK,
      n: () => VK,
      q: () => UK,
      r: () => QK,
      u: () => WK,
      v: () => XK,
      x: () => rK,
      y: () => pK
    });
    const pK = 32,
      aK = new RegExp(`^[a-z0-9_]{1,${pK}}$`);

    function AK(KK) {
      return "string" === typeof KK && aK.test(KK)
    }
    const XK = 40,
      VK = 200,
      rK = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      QK = {
        product: 30,
        membership: 5
      },
      WK = 100,
      UK = 20;

    function vK(KK) {
      return void 0 !== KK.draft && null !== KK.draft && "rejected" !== KK.status
    }

    function sK(KK) {
      return void 0 === KK.live || null === KK.live
    }
    const jK = 50,
      tK = 50
  },
  10577: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      d: () => aK
    });
    const pK = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      aK = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10730: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => AK
    });
    var pK = iK(10646);
    const aK = "Air",
      AK = new pK.f(aK, 0, "", (0, pK.l)(""))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);