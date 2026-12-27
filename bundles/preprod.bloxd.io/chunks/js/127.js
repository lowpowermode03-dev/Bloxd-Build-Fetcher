export const id = 127;
export const ids = [127];
export const modules = {
  10207: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => CZ
    });
    var aZ = QZ(74),
      sZ = QZ(1509),
      GZ = QZ(1923),
      pZ = QZ(1791),
      yZ = QZ(1909),
      rZ = QZ(8533),
      NZ = QZ(1422),
      gZ = QZ(7784),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        close: fZ,
        mode: QZ
      } = ZZ;
      const {
        t: CZ,
        selectedLanguage: KZ
      } = (0, sZ.J)(), {
        userContext: vZ
      } = (0, NZ.d)(), [uZ, qZ] = (0, aZ.useState)(null), [zZ, hZ] = (0, aZ.useState)(0), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(!1), [bZ, AZ] = (0, aZ.useState)(null), WZ = "ok" === (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) ? uZ.agreement.version : null, SZ = null !== WZ && WZ === oZ, LZ = "read" !== QZ.kind || null !== WZ && WZ !== QZ.accepted.version ? null : QZ.accepted, eZ = (0, aZ.useCallback)((() => {
        nZ(WZ)
      }), [WZ]), MZ = () => {
        hZ((ZZ => ZZ + 1))
      }, XZ = "refused" === (null === bZ || void 0 === bZ ? void 0 : bZ.kind) ? "ok" === (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) && (uZ.agreement.version === bZ.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : bZ && "creatorMonetise:acceptFailed";
      (0, aZ.useEffect)((() => {
        let ZZ = !0;
        return qZ(null), gZ.h.load(vZ).then((fZ => {
          ZZ && qZ(fZ)
        })).catch((() => {
          ZZ && qZ({
            outcome: "failed"
          })
        })), () => {
          ZZ = !1
        }
      }), [vZ, zZ]);
      return (0, IZ.jsxs)(pZ.f, {
        close: fZ,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: LZ ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: LZ ? {
          subtitle: {
            date: (0, sZ.i)(KZ.code, "creatorMonetise:agreementAcceptedOn", LZ.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== LZ,
        confirm: LZ ? void 0 : {
          text: SZ ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !SZ || JZ,
          loading: JZ,
          onClick: () => {
            "ok" === (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) && (cZ(!0), AZ(null), (0, gZ.d)(vZ, uZ.agreement.version).then((ZZ => {
              if ("accepted" === ZZ.outcome) {
                var aZ;
                if ("accept" === QZ.kind) null === (aZ = QZ.onAccepted) || void 0 === aZ || aZ.call(QZ);
                fZ()
              } else "refused" === ZZ.outcome ? (AZ({
                kind: "refused",
                version: uZ.agreement.version
              }), cZ(!1), MZ()) : (AZ({
                kind: "failed"
              }), cZ(!1));
              "failed" !== ZZ.outcome && gZ.n.answered(vZ, ZZ.status)
            })).catch((ZZ => {
              console.error("Failed to accept the creator agreement", ZZ), AZ({
                kind: "failed"
              }), cZ(!1)
            })))
          }
        },
        cancel: LZ ? void 0 : {
          text: "general:cancel",
          onClick: fZ
        },
        footer: XZ && (0, IZ.jsx)("div", {
          className: "CreatorAgreementError",
          children: CZ(XZ)
        }),
        children: ["ok" === (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) && (0, IZ.jsx)(rZ.d, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: eZ,
          children: uZ.agreement.sections.map((ZZ => {
            let {
              title: fZ,
              paragraphs: QZ
            } = ZZ;
            return (0, IZ.jsxs)("section", {
              children: [(0, IZ.jsx)("h3", {
                children: fZ
              }), QZ.map(((ZZ, fZ) => (0, IZ.jsx)("p", {
                children: ZZ
              }, fZ)))]
            }, fZ)
          }))
        }), "ok" !== (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) && (0, IZ.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === uZ && (0, IZ.jsx)(GZ.d, {}), "refused" === (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) && CZ("creatorMonetise:acceptRefused"), "failed" === (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) && (0, IZ.jsxs)(IZ.Fragment, {
            children: [CZ("creatorMonetise:agreementFailed"), (0, IZ.jsx)(yZ.d, {
              padDefaultFocus: !0,
              onClick: MZ,
              children: CZ("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  10212: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ
    });
    QZ(10169);
    var aZ = QZ(1509),
      sZ = QZ(10214),
      GZ = QZ(1395);

    function pZ(ZZ, fZ, QZ) {
      return "deletionPending" === QZ.reason ? ZZ("creatorMonetise:heldDeletionPending") : null === QZ.until ? ZZ("creatorMonetise:heldBanned") : ZZ("creatorMonetise:heldBannedUntil", {
        date: (0, aZ.i)(fZ, "creatorMonetise:heldBannedUntil", QZ.until, {
          dateStyle: "medium"
        })
      })
    }

    function yZ(ZZ) {
      let {
        status: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: yZ
      } = (0, aZ.J)();
      return null === fZ.revokedAt && null !== fZ.hold ? (0, GZ.jsx)("div", {
        className: "StudioPageMessage",
        children: pZ(QZ, yZ.code, fZ.hold)
      }) : (null === fZ.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", fZ.dbId), (0, GZ.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, GZ.jsx)(sZ.b, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10429: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(10249),
      GZ = QZ(1829),
      pZ = QZ(2835),
      yZ = QZ(1395);
    const rZ = (0, aZ.memo)((function(ZZ) {
      var fZ;
      let {
        name: QZ,
        assets: rZ
      } = ZZ;
      const NZ = (0, sZ.m)(QZ),
        gZ = NZ ? null : null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.getItemIconUrl(QZ)) && void 0 !== fZ ? fZ : null,
        IZ = (0, sZ.i)(QZ),
        [CZ, KZ] = (0, aZ.useState)(null),
        vZ = null !== gZ && gZ !== CZ ? gZ : null,
        uZ = () => {
          console.warn(`Creator product icon: could not load ${QZ}'s texture`), KZ(vZ)
        };
      return (0, yZ.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [NZ && (0, yZ.jsx)(GZ.d, {
          name: QZ
        }), null !== vZ && null !== IZ && (0, yZ.jsx)(pZ.e, {
          url: vZ,
          colour: `rgb(${IZ.join(", ")})`,
          alt: "",
          onError: uZ
        }), null !== vZ && null === IZ && (0, yZ.jsx)("img", {
          src: vZ,
          alt: "",
          loading: "lazy",
          onError: uZ
        })]
      })
    }))
  },
  10415: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      e: () => pZ
    });
    var aZ = QZ(4513),
      sZ = QZ(1395);

    function GZ(ZZ) {
      let {
        kind: fZ
      } = ZZ;
      return "product" === fZ ? (0, sZ.jsx)(aZ.g, {}) : (0, sZ.jsx)(aZ.e, {})
    }

    function pZ(ZZ) {
      let {
        kind: fZ,
        price: QZ
      } = ZZ;
      return (0, sZ.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, sZ.jsx)(GZ, {
          kind: fZ
        }), QZ.toLocaleString()]
      })
    }
  },
  10411: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => xZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(10230),
      yZ = QZ(1509),
      rZ = QZ(1829),
      NZ = QZ(1581),
      gZ = QZ(1909),
      IZ = QZ(1422),
      CZ = QZ(167),
      KZ = QZ(1937),
      vZ = QZ(1923),
      uZ = QZ(1791),
      qZ = QZ(5969),
      zZ = QZ(8533),
      hZ = QZ(10009),
      oZ = QZ(10415),
      nZ = QZ(10220),
      JZ = QZ(10421),
      cZ = QZ(1395);

    function bZ(ZZ, fZ) {
      const QZ = Math.floor((Date.now() - fZ) / CZ.e);
      return QZ < 1 ? ZZ("creatorMonetise:memberJoinedToday") : ZZ(1 === QZ ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: QZ
      })
    }
    const AZ = (0, GZ.memo)((function(ZZ) {
      let {
        member: fZ,
        isOwn: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, yZ.J)(), {
        memberSince: sZ,
        cores: GZ,
        renews: pZ
      } = fZ;
      return (0, cZ.jsxs)(NZ.d, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, cZ.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, cZ.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, JZ.b)(aZ, fZ.name, fZ.isCreator, QZ)
          }), (0, cZ.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, cZ.jsx)("span", {
              children: bZ(aZ, sZ)
            }), (0, cZ.jsx)(oZ.e, {
              kind: "membership",
              price: GZ
            })]
          })]
        }), null !== pZ && (0, cZ.jsx)("span", {
          className: pZ ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: aZ(pZ ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function WZ(ZZ) {
      let {
        close: fZ,
        membershipName: QZ,
        isOwn: aZ,
        firstLoad: sZ,
        load: pZ
      } = ZZ;
      const {
        t: rZ
      } = (0, yZ.J)(), [NZ, IZ] = (0, GZ.useState)(0), CZ = (0, hZ.h)((() => 0 === NZ ? sZ : pZ()), [NZ], !0, "Failed to load a membership's members"), KZ = "loaded" === CZ.status && CZ.data.length > 0 ? CZ.data : null;
      return (0, cZ.jsxs)(uZ.f, {
        close: fZ,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: QZ
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== KZ && (0, cZ.jsx)(zZ.d, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, cZ.jsx)(qZ.e, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [KZ],
            children: KZ.map(((ZZ, fZ) => (0, cZ.jsx)(AZ, {
              member: ZZ,
              isOwn: aZ
            }, fZ)))
          })
        }), null === KZ && (0, cZ.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === CZ.status && (0, cZ.jsx)(vZ.d, {}), "loaded" === CZ.status && rZ("creatorMonetise:membersNone"), "error" === CZ.status && (0, cZ.jsxs)(cZ.Fragment, {
            children: [rZ("creatorMonetise:membersFailed"), (0, cZ.jsx)(gZ.d, {
              padDefaultFocus: !0,
              onClick: () => {
                IZ((ZZ => ZZ + 1))
              },
              children: rZ("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function SZ(ZZ) {
      var fZ, QZ;
      let {
        product: aZ,
        label: sZ,
        isOwn: pZ
      } = ZZ;
      const {
        userContext: yZ
      } = (0, IZ.d)(), [rZ, NZ] = (0, GZ.useState)(null), {
        schematicId: gZ,
        sku: CZ
      } = aZ, vZ = (0, GZ.useCallback)((() => (0, nZ.g)(yZ, gZ, CZ)), [yZ, gZ, CZ]), uZ = (0, GZ.useCallback)((() => {
        NZ(null)
      }), []);
      return (0, cZ.jsxs)(cZ.Fragment, {
        children: [(0, cZ.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, KZ.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: CZ
          }),
          onClick: () => {
            const ZZ = vZ();
            ZZ.catch((() => {})), NZ(ZZ)
          },
          children: sZ
        }), null !== rZ && (0, cZ.jsx)(WZ, {
          close: uZ,
          membershipName: null !== (fZ = null === (QZ = aZ.live) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : CZ,
          isOwn: pZ,
          firstLoad: rZ,
          load: vZ
        })]
      })
    }
    var LZ = QZ(10424),
      eZ = QZ(10429),
      MZ = (QZ(10169), QZ(4513)),
      XZ = QZ(10436);
    const dZ = (0, GZ.memo)((function(ZZ) {
      let {
        sale: {
          purchase: fZ,
          priceSuperGems: QZ,
          undone: aZ
        },
        isOwn: GZ
      } = ZZ;
      const {
        t: pZ,
        selectedLanguage: rZ
      } = (0, yZ.J)();
      return (0, cZ.jsxs)(NZ.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, cZ.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, cZ.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: (0, JZ.b)(pZ, fZ.buyerName, fZ.byCreator, GZ)
          }), (0, cZ.jsx)("span", {
            className: "CreatorPayoutLineWhere",
            children: (0, cZ.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, XZ.d)(rZ.code, fZ.at)
            })
          })]
        }), (0, cZ.jsxs)("span", {
          className: sZ()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== aZ
          }),
          children: [(0, cZ.jsx)(MZ.g, {}), QZ.toLocaleString(), null !== aZ && (0, cZ.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: pZ(`creatorPayout:reason_${aZ}`)
          })]
        })]
      })
    }));

    function EZ(ZZ) {
      var fZ;
      let {
        schematicId: QZ,
        sku: aZ,
        name: sZ,
        isOwn: NZ,
        close: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, yZ.J)(), {
        userContext: qZ,
        isUserContextUpdating: zZ
      } = (0, IZ.d)(), [oZ, JZ] = (0, GZ.useState)(0), [bZ, AZ] = (0, hZ.k)((async () => await (0, nZ.k)(qZ, QZ, aZ, null)), [qZ, QZ, aZ, oZ], !zZ, "Failed to load a creator product's sales"), [WZ, SZ] = (0, GZ.useState)(!1), [LZ, eZ] = (0, GZ.useState)(!1), MZ = "loaded" === bZ.status ? bZ.data : null, XZ = null !== (fZ = null === MZ || void 0 === MZ ? void 0 : MZ.before) && void 0 !== fZ ? fZ : null;
      return (0, cZ.jsx)(uZ.f, {
        close: CZ,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: sZ
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, cZ.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === bZ.status && (0, cZ.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, cZ.jsx)(vZ.d, {})
          }), "error" === bZ.status && (0, cZ.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [KZ("creatorMonetise:salesOfFailed"), (0, cZ.jsx)(gZ.d, {
              onClick: () => {
                JZ((ZZ => ZZ + 1))
              },
              children: KZ("general:tryAgain")
            })]
          }), null !== MZ && 0 === MZ.sales.length && (0, cZ.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: KZ("creatorMonetise:salesOfNone")
          }), null !== MZ && MZ.sales.length > 0 && (0, cZ.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: MZ.sales.map((ZZ => (0, cZ.jsx)(dZ, {
              sale: ZZ,
              isOwn: NZ
            }, ZZ.index)))
          }), null !== XZ && (0, cZ.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [LZ && (0, cZ.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: KZ("creatorMonetise:salesOfFailed")
            }), (0, cZ.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: WZ,
              onClick: () => {
                var ZZ;
                ZZ = XZ, SZ(!0), eZ(!1), (0, nZ.k)(qZ, QZ, aZ, ZZ).then((fZ => {
                  AZ((QZ => QZ.before === ZZ ? {
                    sales: [...QZ.sales, ...fZ.sales],
                    before: fZ.before
                  } : QZ))
                })).catch((ZZ => {
                  console.error("Failed to load more of a creator product's sales", ZZ), eZ(!0)
                })).finally((() => {
                  SZ(!1)
                }))
              },
              children: [KZ("creatorPayout:showMore", {
                count: Math.min(XZ, pZ.u)
              }), (0, cZ.jsx)(rZ.d, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function tZ(ZZ) {
      let {
        schematicId: fZ,
        sku: QZ,
        name: aZ,
        count: sZ,
        isOwn: pZ
      } = ZZ;
      const {
        t: rZ
      } = (0, yZ.J)(), [NZ, gZ] = (0, GZ.useState)(!1);
      return (0, cZ.jsxs)(cZ.Fragment, {
        children: [null !== sZ && (0, cZ.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, KZ.getAnalyticsClickAttributes)({
            id: "studio_monetise.product_sales"
          }),
          onClick: () => {
            gZ(!0)
          },
          children: rZ("creatorMonetise:rowSales", {
            count: sZ
          })
        }), NZ && (0, cZ.jsx)(EZ, {
          schematicId: fZ,
          sku: QZ,
          name: aZ,
          isOwn: pZ,
          close: () => {
            gZ(!1)
          }
        })]
      })
    }
    var iZ = QZ(10440),
      HZ = QZ(10427),
      PZ = QZ(10165);

    function UZ(ZZ) {
      let {
        product: fZ,
        write: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, yZ.J)(), {
        userContext: sZ
      } = (0, IZ.d)(), {
        busy: GZ,
        asking: pZ,
        act: NZ,
        ask: CZ
      } = QZ;
      return (0, cZ.jsxs)(gZ.P, {
        disabled: GZ || pZ,
        padDestructive: !0,
        onClick: () => {
          CZ((0, HZ.g)(fZ), (ZZ => {
            ZZ && NZ((0, HZ.m)(sZ, fZ))
          }))
        },
        children: [(0, cZ.jsx)(rZ.d, {
          name: "trash-can"
        }), aZ("general:delete")]
      })
    }

    function kZ(ZZ) {
      let {
        product: fZ,
        draft: QZ,
        write: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, yZ.J)(), {
        userContext: GZ
      } = (0, IZ.d)(), {
        busy: pZ,
        asking: NZ,
        act: CZ
      } = aZ;
      return (0, cZ.jsxs)(gZ.U, {
        disabled: pZ || NZ,
        onClick: () => {
          CZ((0, HZ.r)(GZ, fZ, QZ))
        },
        children: [(0, cZ.jsx)(rZ.d, {
          name: "rotate-right"
        }), sZ("creatorMonetise:resubmit")]
      })
    }

    function VZ(ZZ) {
      let {
        product: fZ,
        write: QZ,
        onEdit: aZ
      } = ZZ;
      const {
        t: GZ
      } = (0, yZ.J)(), NZ = (0, PZ.k)(), IZ = "rejected" === fZ.status ? fZ.draft : null;
      return (0, cZ.jsxs)("div", {
        className: sZ()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== IZ
        }),
        children: [(0, pZ.d)(fZ) && (0, cZ.jsx)(UZ, {
          product: fZ,
          write: QZ
        }), null !== IZ && (0, cZ.jsx)(kZ, {
          product: fZ,
          draft: IZ,
          write: QZ
        }), (0, cZ.jsxs)(gZ.U, {
          disabled: NZ,
          onClick: () => {
            aZ(fZ.sku)
          },
          children: [(0, cZ.jsx)(rZ.d, {
            name: "pen"
          }), GZ("general:edit")]
        })]
      })
    }
    var DZ = QZ(10409);

    function YZ(ZZ) {
      var fZ;
      let {
        listing: QZ,
        sku: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, yZ.J)();
      return (0, cZ.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, cZ.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : aZ
        }), null !== QZ && "" !== QZ.description && (0, cZ.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: QZ.description
        }), (0, cZ.jsx)("div", {
          className: "CreatorProductRowSku",
          children: sZ("creatorMonetise:skuShort", {
            sku: aZ
          })
        })]
      })
    }

    function OZ(ZZ) {
      let {
        field: fZ,
        kind: QZ,
        draft: aZ,
        assets: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, yZ.J)();
      switch (fZ) {
        case "name":
          return (0, cZ.jsx)(cZ.Fragment, {
            children: aZ.name
          });
        case "description":
          return (0, cZ.jsx)(cZ.Fragment, {
            children: "" === aZ.description ? GZ("creatorMonetise:devNoDescription") : aZ.description
          });
        case "icon":
          return (0, cZ.jsx)(eZ.c, {
            name: aZ.icon,
            assets: sZ
          });
        case "price":
          return (0, cZ.jsx)(oZ.e, {
            kind: QZ,
            price: aZ.price
          })
      }
    }

    function FZ(ZZ) {
      let {
        kind: fZ,
        live: QZ,
        draft: aZ,
        assets: sZ
      } = ZZ;
      const {
        t: pZ
      } = (0, yZ.J)();
      return (0, cZ.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, DZ.f)(QZ, aZ).map((ZZ => (0, cZ.jsxs)(GZ.Fragment, {
          children: [(0, cZ.jsx)("dt", {
            children: pZ(`creatorMonetise:devNew_${ZZ}`)
          }), (0, cZ.jsx)("dd", {
            children: (0, cZ.jsx)(OZ, {
              field: ZZ,
              kind: fZ,
              draft: aZ,
              assets: sZ
            })
          })]
        }, ZZ)))
      })
    }

    function TZ(ZZ) {
      let {
        product: fZ,
        assets: QZ,
        write: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, yZ.J)(), {
        userContext: GZ
      } = (0, IZ.d)(), {
        busy: NZ,
        asking: CZ,
        act: KZ,
        ask: vZ
      } = aZ;
      return (0, pZ.e)(fZ) ? (0, cZ.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== fZ.draft && null !== fZ.live && (0, cZ.jsx)(FZ, {
          kind: fZ.kind,
          live: fZ.live,
          draft: fZ.draft,
          assets: QZ
        }), (0, cZ.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, cZ.jsxs)(gZ.k, {
            loading: NZ,
            disabled: CZ,
            onClick: () => {
              KZ((0, HZ.s)(GZ, fZ, "approve"))
            },
            children: [(0, cZ.jsx)(rZ.d, {
              name: "check"
            }), sZ("creatorMonetise:approve")]
          }), (0, cZ.jsxs)(gZ.M, {
            disabled: NZ || CZ,
            onClick: () => {
              vZ((0, HZ.d)(fZ), (ZZ => {
                null !== ZZ && KZ((0, HZ.s)(GZ, fZ, "reject", ZZ))
              }))
            },
            children: [(0, cZ.jsx)(rZ.d, {
              name: "xmark"
            }), sZ("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function RZ(ZZ, fZ, QZ, aZ) {
      return !fZ || aZ || QZ && !ZZ.disabledByDeveloper ? QZ && (0, DZ.c)(ZZ, !1) ? "owner" : null : "developer"
    }

    function mZ(ZZ) {
      let {
        product: fZ,
        seller: QZ,
        write: aZ
      } = ZZ;
      const {
        userContext: sZ
      } = (0, IZ.d)(), {
        busy: GZ,
        asking: pZ,
        act: yZ,
        ask: rZ
      } = aZ;
      return null === QZ ? null : (0, cZ.jsx)(LZ.e, {
        product: fZ,
        disabled: GZ || pZ,
        asDeveloper: "developer" === QZ,
        askStop: () => {
          rZ((0, HZ.j)(fZ), (ZZ => {
            ZZ && yZ((0, HZ.w)(sZ, fZ, !1))
          }))
        },
        act: yZ
      })
    }

    function lZ(ZZ) {
      let {
        product: fZ,
        count: QZ,
        isOwn: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, yZ.J)();
      if (null === fZ.live) return null;
      if ("product" === fZ.kind) return (0, cZ.jsx)(tZ, {
        schematicId: fZ.schematicId,
        sku: fZ.sku,
        name: fZ.live.name,
        count: QZ,
        isOwn: aZ
      });
      if (null === QZ) return null;
      const GZ = sZ(1 === QZ ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: QZ
      });
      return 0 === QZ ? (0, cZ.jsx)("span", {
        className: "CreatorProductRowCount",
        children: GZ
      }) : (0, cZ.jsx)(SZ, {
        product: fZ,
        label: GZ,
        isOwn: aZ
      })
    }
    const xZ = (0, GZ.memo)((function(ZZ) {
      var fZ;
      let {
        product: QZ,
        count: aZ,
        assets: yZ,
        isDeveloper: rZ,
        onEdit: gZ,
        onProduct: IZ,
        onDeleted: CZ,
        inReviewQueue: KZ = !1
      } = ZZ;
      const vZ = (0, PZ.k)(),
        uZ = function(ZZ, fZ) {
          const [QZ, aZ] = (0, GZ.useState)(!1), [sZ, pZ] = (0, GZ.useState)(!1);
          return {
            busy: QZ,
            asking: sZ,
            act: QZ => {
              aZ(!0), QZ.then((QZ => {
                if (aZ(!1), "deleted" in QZ) return void fZ(QZ.deleted);
                const {
                  product: sZ,
                  problemKey: GZ
                } = QZ;
                null !== sZ && ZZ(sZ), null !== GZ && (0, HZ.b)(GZ)
              }))
            },
            ask: (ZZ, fZ) => {
              pZ(!0), ZZ.then((ZZ => {
                pZ(!1), fZ(ZZ)
              }))
            }
          }
        }(IZ, CZ),
        qZ = void 0 !== gZ,
        zZ = null !== (fZ = QZ.live) && void 0 !== fZ ? fZ : QZ.draft;
      return (0, cZ.jsxs)(NZ.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: sZ()("CreatorProductRow", {
          CreatorProductRowReviewing: rZ && (0, pZ.e)(QZ)
        }),
        children: [(0, cZ.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== zZ && (0, cZ.jsx)(eZ.c, {
            name: zZ.icon,
            assets: yZ
          }), (0, cZ.jsx)(YZ, {
            listing: zZ,
            sku: QZ.sku
          }), (0, cZ.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, cZ.jsx)(lZ, {
              product: QZ,
              count: aZ,
              isOwn: qZ
            }), null !== zZ && (0, cZ.jsx)(oZ.e, {
              kind: QZ.kind,
              price: zZ.price
            }), (0, cZ.jsx)(iZ.c, {
              product: QZ,
              inReviewQueue: KZ
            }), (0, cZ.jsx)(mZ, {
              product: QZ,
              seller: RZ(QZ, rZ, qZ, KZ),
              write: uZ
            })]
          }), void 0 !== gZ && (0, cZ.jsx)(VZ, {
            product: QZ,
            write: vZ ? {
              ...uZ,
              busy: !0
            } : uZ,
            onEdit: vZ ? () => {} : gZ
          })]
        }), (0, cZ.jsx)(iZ.g, {
          product: QZ
        }), rZ && (0, cZ.jsx)(TZ, {
          product: QZ,
          assets: yZ,
          write: uZ
        })]
      })
    }))
  },
  10424: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ,
      h: () => KZ
    });
    var aZ = QZ(1509),
      sZ = QZ(1791),
      GZ = QZ(1909),
      pZ = QZ(1422),
      yZ = QZ(10427),
      rZ = QZ(10409),
      NZ = QZ(10165),
      gZ = QZ(1395);

    function IZ(ZZ) {
      let {
        product: fZ,
        disabled: QZ,
        act: sZ
      } = ZZ;
      const {
        t: rZ
      } = (0, aZ.J)(), {
        userContext: IZ
      } = (0, pZ.d)(), CZ = (0, NZ.k)();
      return (0, gZ.jsx)(GZ.d, {
        disabled: QZ || CZ,
        onClick: CZ ? void 0 : () => {
          sZ((0, yZ.w)(IZ, fZ, !0))
        },
        children: rZ("creatorMonetise:sellAgain")
      })
    }

    function CZ(ZZ) {
      let {
        product: fZ,
        disabled: QZ,
        asDeveloper: sZ,
        askStop: NZ,
        act: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, aZ.J)(), {
        userContext: vZ
      } = (0, pZ.d)();
      return (0, rZ.s)(fZ, sZ) ? (0, gZ.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === fZ.status && (0, gZ.jsx)(GZ.P, {
          disabled: QZ,
          padDestructive: !0,
          onClick: NZ,
          children: KZ("creatorMonetise:stop")
        }), (0, rZ.c)(fZ, sZ) && (0, gZ.jsx)(IZ, {
          product: fZ,
          disabled: QZ,
          act: CZ
        }), sZ && (0, rZ.v)(fZ) && (0, gZ.jsx)(GZ.P, {
          disabled: QZ,
          padDestructive: !0,
          onClick: () => {
            CZ((0, yZ.w)(vZ, fZ, !1))
          },
          children: KZ("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function KZ(ZZ) {
      let {
        product: fZ,
        saving: QZ,
        answer: aZ,
        act: GZ,
        onKeep: rZ
      } = ZZ;
      const {
        userContext: NZ
      } = (0, pZ.d)(), {
        confirmText: IZ,
        cancelText: CZ,
        ...KZ
      } = (0, yZ.q)(fZ, !1);
      return (0, gZ.jsx)(sZ.f, {
        close: rZ,
        disablePressBackgroundToClose: QZ,
        className: "CreatorProductEditorStop",
        ...KZ,
        confirm: {
          text: IZ,
          loading: QZ,
          onClick: () => {
            GZ((0, yZ.w)(NZ, fZ, !1))
          }
        },
        cancel: {
          text: CZ,
          disabled: QZ,
          onClick: rZ
        },
        footer: aZ
      })
    }
  },
  10440: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      g: () => IZ,
      j: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1509),
      pZ = QZ(10409),
      yZ = QZ(10415),
      rZ = QZ(10214),
      NZ = QZ(1395);

    function gZ(ZZ) {
      let {
        product: fZ,
        inReviewQueue: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, GZ.J)();
      return (0, NZ.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, pZ.j)(fZ, QZ).map((ZZ => (0, NZ.jsx)("span", {
          className: sZ()("CreatorProductBadge", `CreatorProductBadge_${ZZ}`),
          children: aZ(`creatorMonetise:badge_${ZZ}`)
        }, ZZ)))
      })
    }

    function IZ(ZZ) {
      let {
        product: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)();
      return null === fZ.rejectionReason ? null : (0, NZ.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === fZ.rejectionReason ? QZ("creatorMonetise:rejectedNoReason") : QZ("creatorMonetise:rejectedBecause", {
          reason: fZ.rejectionReason
        })
      })
    }

    function CZ(ZZ) {
      let {
        product: fZ,
        action: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, GZ.J)(), sZ = function(ZZ) {
        return "approved" === ZZ.status ? null !== ZZ.draft ? null : (0, pZ.p)(ZZ) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, pZ.z)(ZZ) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === ZZ.status ? "creatorMonetise:statusLine_rejected" : "disabled" === ZZ.status ? "product" === ZZ.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === ZZ.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(fZ), CZ = (0, pZ.z)(fZ);
      return (0, NZ.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, NZ.jsx)(gZ, {
          product: fZ,
          inReviewQueue: !1
        }), null !== sZ && (0, NZ.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [CZ && (0, NZ.jsx)(rZ.b, {
            translationKey: sZ
          }), !CZ && aZ(sZ)]
        }), null !== fZ.draft && null !== fZ.live && (0, NZ.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [aZ("creatorMonetise:sellingNow", {
            name: fZ.live.name
          }), (0, NZ.jsx)(yZ.e, {
            kind: fZ.kind,
            price: fZ.live.price
          })]
        }), (0, NZ.jsx)(IZ, {
          product: fZ
        }), QZ]
      })
    }
  },
  10214: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ
    });
    QZ(10169);
    var aZ = QZ(1509),
      sZ = QZ(2261),
      GZ = QZ(10165),
      pZ = QZ(1395);
    const yZ = "help@bloxd.io";

    function rZ(ZZ) {
      let {
        translationKey: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, aZ.J)(), rZ = (0, GZ.k)(), [NZ, gZ] = (0, sZ.c)(QZ, fZ, "email");
      return (0, pZ.jsxs)(pZ.Fragment, {
        children: [NZ, rZ && (0, pZ.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff",
          children: yZ
        }), !rZ && (0, pZ.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${yZ}`,
          children: yZ
        }), gZ]
      })
    }
  },
  10427: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => uZ,
      d: () => CZ,
      g: () => gZ,
      j: () => vZ,
      m: () => rZ,
      q: () => KZ,
      r: () => NZ,
      s: () => IZ,
      w: () => yZ
    });
    var aZ = QZ(1782),
      sZ = QZ(10236),
      GZ = QZ(10220);
    async function pZ(ZZ, fZ, QZ) {
      try {
        const ZZ = await QZ();
        return "saved" === ZZ.outcome ? {
          product: ZZ.product,
          problemKey: null
        } : "deleted" === ZZ.outcome || "conflict" === ZZ.outcome && null === ZZ.product ? {
          deleted: fZ
        } : {
          product: "conflict" === ZZ.outcome ? ZZ.product : null,
          problemKey: (0, sZ.w)(ZZ, !1).key
        }
      } catch (aZ) {
        return console.error(`Failed to ${ZZ} a creator product`, aZ), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function yZ(ZZ, fZ, QZ) {
      return await pZ("turn on or off", fZ, (() => (0, GZ.o)(ZZ, {
        schematicId: fZ.schematicId,
        sku: fZ.sku,
        enabled: QZ,
        expectedVersion: fZ.version
      })))
    }
    async function rZ(ZZ, fZ) {
      return await pZ("delete", fZ, (() => (0, GZ.d)(ZZ, {
        schematicId: fZ.schematicId,
        sku: fZ.sku,
        expectedVersion: fZ.version,
        submittedAt: fZ.submittedAt,
        reviewedAt: fZ.reviewedAt
      })))
    }
    async function NZ(ZZ, fZ, QZ) {
      return await pZ("resubmit", fZ, (() => (0, GZ.p)(ZZ, {
        schematicId: fZ.schematicId,
        sku: fZ.sku,
        kind: fZ.kind,
        listing: QZ,
        expectedVersion: fZ.version
      })))
    }
    async function gZ(ZZ) {
      var fZ, QZ;
      return !0 === await aZ.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (fZ = null === (QZ = ZZ.draft) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : ZZ.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function IZ(ZZ, fZ, QZ, aZ) {
      return await pZ(QZ, fZ, (() => (0, GZ.n)(ZZ, {
        schematicId: fZ.schematicId,
        sku: fZ.sku,
        decision: QZ,
        reason: aZ,
        expectedVersion: fZ.version,
        submittedAt: fZ.submittedAt
      })))
    }
    async function CZ(ZZ) {
      var fZ, QZ;
      const sZ = await aZ.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (fZ = null === (QZ = ZZ.draft) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : ZZ.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof sZ && "submit" === (null === sZ || void 0 === sZ ? void 0 : sZ.type) ? sZ.value.trim() : null
    }

    function KZ(ZZ, fZ) {
      var QZ, aZ;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${fZ?"stopLineDev":"stopLine"}_${ZZ.kind}`,
        textOpts: {
          title: {
            name: null !== (QZ = null === (aZ = ZZ.live) || void 0 === aZ ? void 0 : aZ.name) && void 0 !== QZ ? QZ : ZZ.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function vZ(ZZ) {
      return !0 === await aZ.NotificationProvider.showPromptPopup(KZ(ZZ, !0)).getResult()
    }

    function uZ(ZZ) {
      aZ.NotificationProvider.showAlertPopup({
        title: ZZ
      })
    }
  },
  10236: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => hZ,
      C: () => zZ,
      F: () => gZ,
      e: () => CZ,
      i: () => yZ,
      l: () => qZ,
      n: () => uZ,
      r: () => NZ,
      t: () => KZ,
      w: () => nZ
    });
    var aZ = QZ(10230),
      sZ = QZ(10249),
      GZ = QZ(10245),
      pZ = QZ(10409);
    const yZ = {
        nameMax: aZ.p,
        descriptionMax: aZ.h,
        productMin: aZ.q.product.min.toLocaleString(),
        productMax: aZ.q.product.max.toLocaleString(),
        membershipMin: aZ.q.membership.min,
        membershipMax: aZ.q.membership.max,
        skusMax: aZ.l,
        pendingMax: aZ.j
      },
      rZ = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function NZ(ZZ, fZ) {
      var QZ;
      return null !== (QZ = (0, GZ.o)(fZ)) && void 0 !== QZ ? QZ : rZ[ZZ]
    }

    function gZ(ZZ) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: rZ[ZZ],
        price: String(aZ.q[ZZ].min)
      }
    }

    function IZ(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.draft) && void 0 !== fZ ? fZ : ZZ.live
    }

    function CZ(ZZ) {
      const fZ = IZ(ZZ);
      return null === fZ ? {
        ...gZ(ZZ.kind),
        sku: ZZ.sku
      } : {
        sku: ZZ.sku,
        name: fZ.name,
        description: fZ.description,
        icon: fZ.icon,
        price: String(fZ.price)
      }
    }

    function KZ(ZZ) {
      return ZZ.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, aZ.r).replace(/_+$/, "")
    }

    function vZ(ZZ) {
      const fZ = ZZ.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(fZ) ? Number(fZ.replace(/[,.']/g, "")) : NaN
    }

    function uZ(ZZ) {
      return {
        name: ZZ.name.trim(),
        description: ZZ.description.trim(),
        icon: ZZ.icon,
        price: vZ(ZZ.price)
      }
    }

    function qZ(ZZ, fZ, QZ) {
      const GZ = {};
      null !== QZ && ((0, aZ.x)(fZ.sku) ? QZ.some((ZZ => ZZ.sku === fZ.sku)) && (GZ.sku = "creatorMonetise:skuTaken") : GZ.sku = "" === fZ.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const pZ = fZ.name.trim();
      "" === pZ ? GZ.name = "creatorMonetise:nameMissing" : pZ.length > aZ.p && (GZ.name = "creatorMonetise:nameTooLong"), fZ.description.trim().length > aZ.h && (GZ.description = "creatorMonetise:descriptionTooLong");
      const {
        min: yZ,
        max: rZ
      } = aZ.q[ZZ], NZ = vZ(fZ.price);
      return NZ >= yZ && NZ <= rZ || (GZ.price = `creatorMonetise:priceRange_${ZZ}`), (0, sZ.q)(fZ.icon) || (GZ.icon = "creatorMonetise:iconMissing"), GZ
    }

    function zZ(ZZ, fZ) {
      const QZ = IZ(ZZ);
      return null !== QZ && 0 === (0, pZ.f)(QZ, fZ).length
    }

    function hZ(ZZ, fZ) {
      return null !== ZZ && zZ(ZZ, uZ(fZ))
    }

    function oZ(ZZ) {
      switch (ZZ.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${ZZ.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", ZZ), "creatorMonetise:saveFailed"
    }

    function nZ(ZZ, fZ) {
      if ("invalid" === ZZ.outcome) switch (ZZ.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: ZZ.problem, key: `creatorMonetise:invalid_${ZZ.problem}`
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
      return "conflict" === ZZ.outcome && fZ ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: oZ(ZZ)
      }
    }
  },
  10223: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      g: () => sZ
    });
    var aZ = QZ(10230);

    function sZ(ZZ, fZ) {
      return ZZ.some((ZZ => ZZ.sku === fZ.sku)) ? ZZ.map((ZZ => ZZ.sku === fZ.sku ? fZ : ZZ)) : [...ZZ, fZ]
    }

    function GZ(ZZ) {
      return ZZ.reduce(((ZZ, fZ) => ZZ + fZ.products.filter(aZ.e).length), 0)
    }
  },
  10245: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      g: () => uZ,
      j: () => yZ,
      m: () => rZ,
      o: () => zZ
    });
    var aZ = QZ(10249),
      sZ = QZ(10251),
      GZ = QZ(10105);
    const pZ = 120;

    function yZ(ZZ) {
      return ZZ.replace(/-/g, " ")
    }

    function rZ(ZZ) {
      return yZ(ZZ.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function NZ(ZZ, fZ) {
      const QZ = [
        [],
        [],
        []
      ];
      for (const aZ of ZZ) {
        const ZZ = yZ(aZ.toLowerCase()),
          sZ = ZZ.indexOf(fZ); - 1 !== sZ && QZ[ZZ === fZ ? 0 : 0 === sZ || " " === ZZ[sZ - 1] ? 1 : 2].push(aZ)
      }
      return QZ
    }

    function gZ(ZZ, fZ) {
      if ("" === fZ) {
        const fZ = "items" === ZZ ? (0, aZ.e)() : sZ.h;
        return {
          shown: "items" === ZZ ? fZ.slice(0, pZ) : fZ,
          total: fZ.length
        }
      }
      const QZ = NZ((0, aZ.e)(), fZ),
        GZ = NZ(sZ.h, fZ),
        yZ = [];
      let rZ = pZ;
      for (let aZ = 0; aZ < QZ.length; aZ++) {
        const ZZ = QZ[aZ].slice(0, rZ);
        rZ -= ZZ.length, yZ.push(...GZ[aZ], ...ZZ)
      }
      return {
        shown: yZ,
        total: QZ.flat().length + GZ.flat().length
      }
    }

    function IZ(ZZ) {
      return rZ(ZZ).split(" ").map((ZZ => ZZ.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const CZ = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function KZ(ZZ) {
      const fZ = new Map;
      for (const QZ of ZZ) {
        const ZZ = IZ(QZ).join(" ");
        fZ.has(ZZ) || fZ.set(ZZ, QZ)
      }
      return fZ
    }
    let vZ = null;

    function uZ() {
      return vZ ??= {
        items: KZ((0, aZ.e)()),
        symbols: KZ(sZ.h.filter((ZZ => CZ.has(ZZ))))
      }, vZ
    }

    function qZ(ZZ, fZ) {
      for (let QZ = ZZ.length; QZ > 0; QZ--)
        for (let aZ = ZZ.length - QZ; aZ >= 0; aZ--) {
          const sZ = ZZ.slice(aZ, aZ + QZ),
            pZ = sZ[QZ - 1];
          for (const ZZ of new Set([(0, GZ.p)(pZ), pZ])) {
            const QZ = fZ.get([...sZ.slice(0, -1), ZZ].join(" "));
            if (void 0 !== QZ) return QZ
          }
        }
    }

    function zZ(ZZ) {
      var fZ, QZ;
      const {
        items: aZ,
        symbols: sZ
      } = uZ(), GZ = IZ(ZZ);
      return null !== (fZ = null !== (QZ = qZ(GZ, aZ)) && void 0 !== QZ ? QZ : qZ(GZ, sZ)) && void 0 !== fZ ? fZ : null
    }
  },
  10409: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => KZ,
      c: () => NZ,
      f: () => uZ,
      j: () => sZ,
      l: () => IZ,
      p: () => GZ,
      s: () => gZ,
      v: () => yZ,
      w: () => pZ,
      z: () => rZ
    });
    var aZ = QZ(10230);

    function sZ(ZZ, fZ) {
      const QZ = [];
      return "disabled" === ZZ.status ? QZ.push(ZZ.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === ZZ.status || "pendingReview" === ZZ.status && !fZ) && QZ.push(ZZ.status), null === ZZ.draft || null === ZZ.live || fZ ? GZ(ZZ) && QZ.push("changeRejected") : QZ.push("changePending"), QZ
    }

    function GZ(ZZ) {
      return ("approved" === ZZ.status || "disabled" === ZZ.status) && null !== ZZ.rejectionReason
    }

    function pZ(ZZ) {
      return null !== ZZ.rejectionReason
    }

    function yZ(ZZ) {
      return "disabled" === ZZ.status && !ZZ.disabledByDeveloper
    }

    function rZ(ZZ) {
      return "disabled" === ZZ.status && ZZ.disabledByDeveloper
    }

    function NZ(ZZ, fZ) {
      return fZ ? rZ(ZZ) : yZ(ZZ)
    }

    function gZ(ZZ, fZ) {
      return "approved" === ZZ.status || NZ(ZZ, fZ) || fZ && yZ(ZZ)
    }

    function IZ(ZZ) {
      return (0, aZ.e)(ZZ) || gZ(ZZ, !0)
    }
    const CZ = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function KZ(ZZ) {
      return [...ZZ].sort(((ZZ, fZ) => {
        const QZ = pZ(ZZ) ? 0 : 1,
          sZ = pZ(fZ) ? 0 : 1,
          GZ = (0, aZ.e)(ZZ) ? 0 : 1,
          yZ = (0, aZ.e)(fZ) ? 0 : 1;
        return QZ - sZ || CZ[ZZ.status] - CZ[fZ.status] || GZ - yZ || (ZZ.sku < fZ.sku ? -1 : ZZ.sku > fZ.sku ? 1 : 0)
      }))
    }
    const vZ = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function uZ(ZZ, fZ) {
      return vZ.filter((QZ => ZZ[QZ] !== fZ[QZ]))
    }
  },
  10220: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => vZ,
      d: () => gZ,
      e: () => hZ,
      g: () => uZ,
      h: () => CZ,
      j: () => KZ,
      k: () => qZ,
      n: () => IZ,
      o: () => NZ,
      p: () => rZ,
      r: () => oZ,
      u: () => nZ,
      x: () => zZ
    });
    var aZ = QZ(74),
      sZ = QZ(1957),
      GZ = QZ(1422),
      pZ = QZ(10009),
      yZ = QZ(10223);
    async function rZ(ZZ, fZ) {
      return await sZ.c.makeSocialApiRequest("/social/creator-products/upsert", ZZ, fZ)
    }
    async function NZ(ZZ, fZ) {
      return await sZ.c.makeSocialApiRequest("/social/creator-products/set-enabled", ZZ, fZ)
    }
    async function gZ(ZZ, fZ) {
      return await sZ.c.makeSocialApiRequest("/social/creator-products/delete", ZZ, fZ)
    }
    async function IZ(ZZ, fZ) {
      return await sZ.c.makeSocialApiRequest("/social/creator-products/review", ZZ, fZ)
    }
    async function CZ(ZZ, fZ) {
      const QZ = await sZ.c.makeSocialApiRequest("/social/creator-products/review-queue", ZZ, {
        cursor: fZ
      }, {
        retries: 2
      });
      if ("ok" !== QZ.outcome) throw new Error(`Creator product review queue answered ${QZ.outcome}`);
      return {
        items: QZ.items,
        cursor: QZ.cursor
      }
    }
    async function KZ(ZZ, fZ, QZ) {
      const aZ = await sZ.c.makeSocialApiRequest("/social/creator-products/on-sale", ZZ, void 0 === QZ ? {
        cursor: fZ
      } : {
        cursor: fZ,
        schematicId: QZ
      }, {
        retries: 2
      });
      if ("ok" !== aZ.outcome) throw new Error(`Creator products on sale answered ${aZ.outcome}`);
      return {
        items: aZ.items,
        gamesWithMore: aZ.gamesWithMore,
        cursor: aZ.cursor
      }
    }

    function vZ(ZZ) {
      const {
        userContext: fZ,
        isUserContextUpdating: QZ
      } = (0, GZ.d)();
      return (0, pZ.h)((async () => {
        const QZ = await sZ.c.makeSocialApiRequest("/social/creator-sales/summary", fZ, {
          schematicId: ZZ
        }, {
          retries: 2
        });
        if ("ok" !== QZ.outcome) throw new Error(`Creator sales summary answered ${QZ.outcome}`);
        return QZ.summary
      }), [fZ, ZZ], !QZ, "Failed to load creator sales")
    }
    async function uZ(ZZ, fZ, QZ) {
      const aZ = await sZ.c.makeSocialApiRequest("/social/creator-sales/members", ZZ, {
        schematicId: fZ,
        sku: QZ
      }, {
        retries: 2
      });
      if ("ok" !== aZ.outcome) throw new Error(`Creator membership members answered ${aZ.outcome}`);
      return aZ.members
    }
    async function qZ(ZZ, fZ, QZ, aZ) {
      const GZ = await sZ.c.makeSocialApiRequest("/social/creator-sales/of-sku", ZZ, {
        schematicId: fZ,
        sku: QZ,
        before: aZ
      }, {
        retries: 2
      });
      if ("ok" !== GZ.outcome) throw new Error(`Creator sku sales answered ${GZ.outcome}`);
      return GZ.page
    }

    function zZ(ZZ, fZ) {
      const {
        userContext: QZ,
        isUserContextUpdating: aZ
      } = (0, GZ.d)();
      return (0, pZ.h)((async () => {
        const fZ = await sZ.c.makeSocialApiRequest("/social/creator-payout/progress", QZ, void 0 === ZZ ? {} : {
          ownerDbId: ZZ
        }, {
          retries: 2
        });
        if ("ok" !== fZ.outcome) throw new Error(`Creator payout progress answered ${fZ.outcome}`);
        return fZ.progress
      }), [QZ, ZZ], fZ && !aZ, "Failed to load creator payout progress")
    }
    async function hZ(ZZ, fZ) {
      const QZ = await sZ.c.makeSocialApiRequest("/social/creator-products/list", ZZ, {
        schematicId: fZ
      }, {
        retries: 2
      });
      if ("ok" !== QZ.outcome) throw new Error(`Creator products answered ${QZ.outcome}`);
      return {
        schematicId: fZ,
        ownerDbId: QZ.ownerDbId,
        products: QZ.products
      }
    }

    function oZ(ZZ) {
      const {
        userContext: fZ,
        isUserContextUpdating: QZ
      } = (0, GZ.d)(), [sZ, rZ] = (0, pZ.k)((async () => await hZ(fZ, ZZ)), [fZ, ZZ], !QZ, "Failed to load creator products", {
        keepOnReload: fZ => fZ.schematicId === ZZ
      });
      return {
        state: sZ,
        onProduct: (0, aZ.useCallback)((ZZ => {
          rZ((fZ => ({
            ...fZ,
            products: (0, yZ.g)(fZ.products, ZZ)
          })))
        }), [rZ]),
        onDeleted: (0, aZ.useCallback)((ZZ => {
          rZ((fZ => {
            const QZ = fZ.products.filter((fZ => fZ.sku !== ZZ.sku));
            return {
              ...fZ,
              products: QZ
            }
          }))
        }), [rZ])
      }
    }

    function nZ(ZZ, fZ) {
      const {
        userContext: QZ,
        isUserContextUpdating: rZ
      } = (0, GZ.d)(), [NZ, gZ] = (0, pZ.k)((async () => await async function(ZZ, fZ) {
        const QZ = await sZ.c.makeSocialApiRequest("/social/creator-products/games", ZZ, void 0 === fZ ? {} : {
          ownerDbId: fZ
        }, {
          retries: 2
        });
        if ("ok" !== QZ.outcome) throw new Error(`Creator product games answered ${QZ.outcome}`);
        return QZ.games
      }(QZ, ZZ)), [QZ, ZZ], fZ && !rZ, "Failed to load creator products");
      return {
        state: NZ,
        onProduct: (0, aZ.useCallback)((ZZ => {
          gZ((fZ => fZ.map((fZ => fZ.schematicId !== ZZ.schematicId ? fZ : {
            ...fZ,
            products: (0, yZ.g)(fZ.products, ZZ)
          }))))
        }), [gZ])
      }
    }
  },
  10436: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(1509);

    function sZ(ZZ, fZ) {
      const QZ = new Date(fZ).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, aZ.i)(ZZ, "creatorPayout:salesTitle", fZ, {
        day: "numeric",
        month: "short",
        year: QZ,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10421: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ, QZ, aZ) {
      return QZ && aZ ? ZZ("creatorPayout:buyerYou") : null !== fZ && void 0 !== fZ ? fZ : ZZ("creatorPayout:buyerDeleted")
    }
    QZ.d(fZ, {
      b: () => aZ
    })
  },
  8399: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ
    });
    var aZ = QZ(74);
    let sZ = null;

    function GZ() {
      const [ZZ, fZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        let ZZ = !1;
        return sZ ??= Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(39), QZ.e(178)]).then((() => QZ(43537))), sZ.then((QZ => {
          ZZ || fZ(QZ)
        }), (ZZ => {
          console.error("Could not load the default textures", ZZ), sZ = null
        })), () => {
          ZZ = !0
        }
      }), []), ZZ
    }
  },
  10258: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      let fZ = GZ[ZZ];
      const QZ = ZZ.split(" ");
      if (QZ.splice(QZ.length - 2, 2), QZ.length > 0) {
        const ZZ = QZ.join(" "),
          aZ = sZ[ZZ];
        aZ && (fZ = aZ)
      }
      return fZ
    }
    QZ.d(fZ, {
      e: () => GZ,
      i: () => aZ
    });
    const sZ = {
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
      GZ = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10393: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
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
  10249: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => qZ,
      i: () => zZ,
      l: () => vZ,
      m: () => IZ,
      q: () => CZ
    });
    var aZ = QZ(10251),
      sZ = QZ(10260),
      GZ = QZ(10258),
      pZ = QZ(155);
    const yZ = new Set(["Air", "Unloaded", "temp"]),
      rZ = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      NZ = new Set(aZ.h);

    function gZ(ZZ) {
      var fZ;
      return !yZ.has(ZZ) && !rZ.test(ZZ) && (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.name) === ZZ
    }

    function IZ(ZZ) {
      return NZ.has(ZZ)
    }

    function CZ(ZZ) {
      return gZ(ZZ) || IZ(ZZ)
    }
    const KZ = ["SuperGem", "MemberCore"];

    function vZ(ZZ) {
      return KZ.includes(ZZ)
    }
    let uZ = null;

    function qZ() {
      return null === uZ && (sZ.d.finish(), uZ = Object.keys(sZ.e).filter(gZ).sort(((ZZ, fZ) => Number(void 0 === sZ.e[ZZ].type) - Number(void 0 === sZ.e[fZ].type)))), uZ
    }

    function zZ(ZZ) {
      var fZ, QZ;
      return ("GrayscaleArmour" === (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.type) || Object.hasOwn(GZ.e, ZZ)) && null !== (QZ = (0, GZ.i)(ZZ)) && void 0 !== QZ ? QZ : null
    }
  },
  10230: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => KZ,
      e: () => CZ,
      h: () => yZ,
      j: () => IZ,
      k: () => NZ,
      l: () => gZ,
      p: () => pZ,
      q: () => rZ,
      r: () => aZ,
      u: () => vZ,
      x: () => GZ
    });
    const aZ = 32,
      sZ = new RegExp(`^[a-z0-9_]{1,${aZ}}$`);

    function GZ(ZZ) {
      return "string" === typeof ZZ && sZ.test(ZZ)
    }
    const pZ = 40,
      yZ = 200,
      rZ = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      NZ = {
        product: 30,
        membership: 5
      },
      gZ = 100,
      IZ = 20;

    function CZ(ZZ) {
      return void 0 !== ZZ.draft && null !== ZZ.draft && "rejected" !== ZZ.status
    }

    function KZ(ZZ) {
      return void 0 === ZZ.live || null === ZZ.live
    }
    const vZ = 50
  },
  10251: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      h: () => sZ
    });
    const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10380: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      g: () => GZ
    });
    var aZ = QZ(10310);
    const sZ = "Air",
      GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);