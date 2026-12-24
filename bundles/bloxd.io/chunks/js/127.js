export const id = 127;
export const ids = [127];
export const modules = {
  9925: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi
    });
    var ei = Ui(80),
      Ri = Ui(1470),
      Wi = Ui(1956),
      mi = Ui(1807),
      li = Ui(1939),
      Gi = Ui(8311),
      Ii = Ui(1397),
      vi = Ui(8225),
      Si = Ui(1366);

    function Pi(ii) {
      let {
        close: ui,
        mode: Ui
      } = ii;
      const {
        t: Pi,
        selectedLanguage: Di
      } = (0, Ri.H)(), {
        userContext: Zi
      } = (0, Ii.d)(), [Xi, Qi] = (0, ei.useState)(null), [zi, Yi] = (0, ei.useState)(0), [di, si] = (0, ei.useState)(null), [Oi, ti] = (0, ei.useState)(!1), [Ti, qi] = (0, ei.useState)(null), gi = "ok" === (null === Xi || void 0 === Xi ? void 0 : Xi.outcome) ? Xi.agreement.version : null, ri = null !== gi && gi === di, ki = "read" !== Ui.kind || null !== gi && gi !== Ui.accepted.version ? null : Ui.accepted, ji = (0, ei.useCallback)((() => {
        si(gi)
      }), [gi]), ni = () => {
        Yi((ii => ii + 1))
      }, Vi = "refused" === (null === Ti || void 0 === Ti ? void 0 : Ti.kind) ? "ok" === (null === Xi || void 0 === Xi ? void 0 : Xi.outcome) && (Xi.agreement.version === Ti.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : Ti && "creatorMonetise:acceptFailed";
      (0, ei.useEffect)((() => {
        let ii = !0;
        return Qi(null), vi.f.load(Zi).then((ui => {
          ii && Qi(ui)
        })).catch((() => {
          ii && Qi({
            outcome: "failed"
          })
        })), () => {
          ii = !1
        }
      }), [Zi, zi]);
      return (0, Si.jsxs)(mi.h, {
        close: ui,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: ki ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: ki ? {
          subtitle: {
            date: (0, Ri.g)(Di.code, "creatorMonetise:agreementAcceptedOn", ki.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== ki,
        confirm: ki ? void 0 : {
          text: ri ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !ri || Oi,
          loading: Oi,
          onClick: () => {
            "ok" === (null === Xi || void 0 === Xi ? void 0 : Xi.outcome) && (ti(!0), qi(null), (0, vi.c)(Zi, Xi.agreement.version).then((ii => {
              if ("accepted" === ii.outcome) {
                var ei;
                if ("accept" === Ui.kind) null === (ei = Ui.onAccepted) || void 0 === ei || ei.call(Ui);
                ui()
              } else "refused" === ii.outcome ? (qi({
                kind: "refused",
                version: Xi.agreement.version
              }), ti(!1), ni()) : (qi({
                kind: "failed"
              }), ti(!1));
              "failed" !== ii.outcome && vi.k.answered(Zi, ii.status)
            })).catch((ii => {
              console.error("Failed to accept the creator agreement", ii), qi({
                kind: "failed"
              }), ti(!1)
            })))
          }
        },
        cancel: ki ? void 0 : {
          text: "general:cancel",
          onClick: ui
        },
        footer: Vi && (0, Si.jsx)("div", {
          className: "CreatorAgreementError",
          children: Pi(Vi)
        }),
        children: ["ok" === (null === Xi || void 0 === Xi ? void 0 : Xi.outcome) && (0, Si.jsx)(Gi.e, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: ji,
          children: Xi.agreement.sections.map((ii => {
            let {
              title: ui,
              paragraphs: Ui
            } = ii;
            return (0, Si.jsxs)("section", {
              children: [(0, Si.jsx)("h3", {
                children: ui
              }), Ui.map(((ii, ui) => (0, Si.jsx)("p", {
                children: ii
              }, ui)))]
            }, ui)
          }))
        }), "ok" !== (null === Xi || void 0 === Xi ? void 0 : Xi.outcome) && (0, Si.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === Xi && (0, Si.jsx)(Wi.e, {}), "refused" === (null === Xi || void 0 === Xi ? void 0 : Xi.outcome) && Pi("creatorMonetise:acceptRefused"), "failed" === (null === Xi || void 0 === Xi ? void 0 : Xi.outcome) && (0, Si.jsxs)(Si.Fragment, {
            children: [Pi("creatorMonetise:agreementFailed"), (0, Si.jsx)(li.e, {
              padDefaultFocus: !0,
              onClick: ni,
              children: Pi("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  9929: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li
    });
    Ui(9931);
    var ei = Ui(1470),
      Ri = Ui(9933),
      Wi = Ui(1366);

    function mi(ii, ui, Ui) {
      return "deletionPending" === Ui.reason ? ii("creatorMonetise:heldDeletionPending") : null === Ui.until ? ii("creatorMonetise:heldBanned") : ii("creatorMonetise:heldBannedUntil", {
        date: (0, ei.g)(ui, "creatorMonetise:heldBannedUntil", Ui.until, {
          dateStyle: "medium"
        })
      })
    }

    function li(ii) {
      let {
        status: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: li
      } = (0, ei.H)();
      return null === ui.revokedAt && null !== ui.hold ? (0, Wi.jsx)("div", {
        className: "StudioPageMessage",
        children: mi(Ui, li.code, ui.hold)
      }) : (null === ui.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", ui.dbId), (0, Wi.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, Wi.jsx)(Ri.d, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10212: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(9974),
      Wi = Ui(1845),
      mi = Ui(2798),
      li = Ui(1366);
    const Gi = (0, ei.memo)((function(ii) {
      var ui;
      let {
        name: Ui,
        assets: Gi
      } = ii;
      const Ii = (0, Ri.l)(Ui),
        vi = Ii ? null : null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.getItemIconUrl(Ui)) && void 0 !== ui ? ui : null,
        Si = (0, Ri.h)(Ui),
        [Pi, Di] = (0, ei.useState)(null),
        Zi = null !== vi && vi !== Pi ? vi : null,
        Xi = () => {
          console.warn(`Creator product icon: could not load ${Ui}'s texture`), Di(Zi)
        };
      return (0, li.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [Ii && (0, li.jsx)(Wi.e, {
          name: Ui
        }), null !== Zi && null !== Si && (0, li.jsx)(mi.e, {
          url: Zi,
          colour: `rgb(${Si.join(", ")})`,
          alt: "",
          onError: Xi
        }), null !== Zi && null === Si && (0, li.jsx)("img", {
          src: Zi,
          alt: "",
          loading: "lazy",
          onError: Xi
        })]
      })
    }))
  },
  10195: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      c: () => mi
    });
    var ei = Ui(4469),
      Ri = Ui(1366);

    function Wi(ii) {
      let {
        kind: ui
      } = ii;
      return "product" === ui ? (0, Ri.jsx)(ei.k, {}) : (0, Ri.jsx)(ei.d, {})
    }

    function mi(ii) {
      let {
        kind: ui,
        price: Ui
      } = ii;
      return (0, Ri.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, Ri.jsx)(Wi, {
          kind: ui
        }), Ui.toLocaleString()]
      })
    }
  },
  10188: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Bi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(9952),
      li = Ui(1470),
      Gi = Ui(1845),
      Ii = Ui(1557),
      vi = Ui(1939),
      Si = Ui(1397),
      Pi = Ui(171),
      Di = Ui(1970),
      Zi = Ui(1956),
      Xi = Ui(1807),
      Qi = Ui(5844),
      zi = Ui(8311),
      Yi = Ui(9757),
      di = Ui(10195),
      si = Ui(9941),
      Oi = Ui(10198),
      ti = Ui(1366);

    function Ti(ii, ui) {
      const Ui = Math.floor((Date.now() - ui) / Pi.f);
      return Ui < 1 ? ii("creatorMonetise:memberJoinedToday") : ii(1 === Ui ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: Ui
      })
    }
    const qi = (0, Wi.memo)((function(ii) {
      let {
        member: ui,
        isOwn: Ui
      } = ii;
      const {
        t: ei
      } = (0, li.H)(), {
        memberSince: Ri,
        cores: Wi,
        renews: mi
      } = ui;
      return (0, ti.jsxs)(Ii.e, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, ti.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, ti.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, Oi.d)(ei, ui.name, ui.isCreator, Ui)
          }), (0, ti.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, ti.jsx)("span", {
              children: Ti(ei, Ri)
            }), (0, ti.jsx)(di.c, {
              kind: "membership",
              price: Wi
            })]
          })]
        }), null !== mi && (0, ti.jsx)("span", {
          className: mi ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: ei(mi ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function gi(ii) {
      let {
        close: ui,
        membershipName: Ui,
        isOwn: ei,
        firstLoad: Ri,
        load: mi
      } = ii;
      const {
        t: Gi
      } = (0, li.H)(), [Ii, Si] = (0, Wi.useState)(0), Pi = (0, Yi.g)((() => 0 === Ii ? Ri : mi()), [Ii], !0, "Failed to load a membership's members"), Di = "loaded" === Pi.status && Pi.data.length > 0 ? Pi.data : null;
      return (0, ti.jsxs)(Xi.h, {
        close: ui,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: Ui
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== Di && (0, ti.jsx)(zi.e, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, ti.jsx)(Qi.b, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [Di],
            children: Di.map(((ii, ui) => (0, ti.jsx)(qi, {
              member: ii,
              isOwn: ei
            }, ui)))
          })
        }), null === Di && (0, ti.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === Pi.status && (0, ti.jsx)(Zi.e, {}), "loaded" === Pi.status && Gi("creatorMonetise:membersNone"), "error" === Pi.status && (0, ti.jsxs)(ti.Fragment, {
            children: [Gi("creatorMonetise:membersFailed"), (0, ti.jsx)(vi.e, {
              padDefaultFocus: !0,
              onClick: () => {
                Si((ii => ii + 1))
              },
              children: Gi("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function ri(ii) {
      var ui, Ui;
      let {
        product: ei,
        label: Ri,
        isOwn: mi
      } = ii;
      const {
        userContext: li
      } = (0, Si.d)(), [Gi, Ii] = (0, Wi.useState)(null), {
        schematicId: vi,
        sku: Pi
      } = ei, Zi = (0, Wi.useCallback)((() => (0, si.h)(li, vi, Pi)), [li, vi, Pi]), Xi = (0, Wi.useCallback)((() => {
        Ii(null)
      }), []);
      return (0, ti.jsxs)(ti.Fragment, {
        children: [(0, ti.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Di.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: Pi
          }),
          onClick: () => {
            const ii = Zi();
            ii.catch((() => {})), Ii(ii)
          },
          children: Ri
        }), null !== Gi && (0, ti.jsx)(gi, {
          close: Xi,
          membershipName: null !== (ui = null === (Ui = ei.live) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : Pi,
          isOwn: mi,
          firstLoad: Gi,
          load: Zi
        })]
      })
    }
    var ki = Ui(10203),
      ji = Ui(10212),
      ni = (Ui(9931), Ui(4469)),
      Vi = Ui(10220);
    const Hi = (0, Wi.memo)((function(ii) {
      let {
        sale: {
          purchase: ui,
          priceSuperGems: Ui,
          undone: ei
        },
        isOwn: Wi
      } = ii;
      const {
        t: mi,
        selectedLanguage: Gi
      } = (0, li.H)();
      return (0, ti.jsxs)(Ii.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, ti.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, ti.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: (0, Oi.d)(mi, ui.buyerName, ui.byCreator, Wi)
          }), (0, ti.jsx)("span", {
            className: "CreatorPayoutLineWhere",
            children: (0, ti.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, Vi.b)(Gi.code, ui.at)
            })
          })]
        }), (0, ti.jsxs)("span", {
          className: Ri()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== ei
          }),
          children: [(0, ti.jsx)(ni.k, {}), Ui.toLocaleString(), null !== ei && (0, ti.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: mi(`creatorPayout:reason_${ei}`)
          })]
        })]
      })
    }));

    function Ei(ii) {
      var ui;
      let {
        schematicId: Ui,
        sku: ei,
        name: Ri,
        isOwn: Ii,
        close: Pi
      } = ii;
      const {
        t: Di
      } = (0, li.H)(), {
        userContext: Qi,
        isUserContextUpdating: zi
      } = (0, Si.d)(), [di, Oi] = (0, Wi.useState)(0), [Ti, qi] = (0, Yi.h)((async () => await (0, si.m)(Qi, Ui, ei, null)), [Qi, Ui, ei, di], !zi, "Failed to load a creator product's sales"), [gi, ri] = (0, Wi.useState)(!1), [ki, ji] = (0, Wi.useState)(!1), ni = "loaded" === Ti.status ? Ti.data : null, Vi = null !== (ui = null === ni || void 0 === ni ? void 0 : ni.before) && void 0 !== ui ? ui : null;
      return (0, ti.jsx)(Xi.h, {
        close: Pi,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: Ri
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, ti.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === Ti.status && (0, ti.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, ti.jsx)(Zi.e, {})
          }), "error" === Ti.status && (0, ti.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [Di("creatorMonetise:salesOfFailed"), (0, ti.jsx)(vi.e, {
              onClick: () => {
                Oi((ii => ii + 1))
              },
              children: Di("general:tryAgain")
            })]
          }), null !== ni && 0 === ni.sales.length && (0, ti.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: Di("creatorMonetise:salesOfNone")
          }), null !== ni && ni.sales.length > 0 && (0, ti.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: ni.sales.map((ii => (0, ti.jsx)(Hi, {
              sale: ii,
              isOwn: Ii
            }, ii.index)))
          }), null !== Vi && (0, ti.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [ki && (0, ti.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: Di("creatorMonetise:salesOfFailed")
            }), (0, ti.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: gi,
              onClick: () => {
                var ii;
                ii = Vi, ri(!0), ji(!1), (0, si.m)(Qi, Ui, ei, ii).then((ui => {
                  qi((Ui => Ui.before === ii ? {
                    sales: [...Ui.sales, ...ui.sales],
                    before: ui.before
                  } : Ui))
                })).catch((ii => {
                  console.error("Failed to load more of a creator product's sales", ii), ji(!0)
                })).finally((() => {
                  ri(!1)
                }))
              },
              children: [Di("creatorPayout:showMore", {
                count: Math.min(Vi, mi.s)
              }), (0, ti.jsx)(Gi.e, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function fi(ii) {
      let {
        schematicId: ui,
        sku: Ui,
        name: ei,
        count: Ri,
        isOwn: mi
      } = ii;
      const {
        t: Gi
      } = (0, li.H)(), [Ii, vi] = (0, Wi.useState)(!1);
      return (0, ti.jsxs)(ti.Fragment, {
        children: [null !== Ri && (0, ti.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Di.getAnalyticsClickAttributes)({
            id: "studio_monetise.product_sales"
          }),
          onClick: () => {
            vi(!0)
          },
          children: Gi("creatorMonetise:rowSales", {
            count: Ri
          })
        }), Ii && (0, ti.jsx)(Ei, {
          schematicId: ui,
          sku: Ui,
          name: ei,
          isOwn: mi,
          close: () => {
            vi(!1)
          }
        })]
      })
    }
    var Ni = Ui(10227),
      yi = Ui(10208);

    function Ki(ii) {
      let {
        product: ui,
        write: Ui
      } = ii;
      const {
        t: ei
      } = (0, li.H)(), {
        userContext: Ri
      } = (0, Si.d)(), {
        busy: Wi,
        asking: mi,
        act: Ii,
        ask: Pi
      } = Ui;
      return (0, ti.jsxs)(vi.P, {
        disabled: Wi || mi,
        padDestructive: !0,
        onClick: () => {
          Pi((0, yi.j)(ui), (ii => {
            ii && Ii((0, yi.m)(Ri, ui))
          }))
        },
        children: [(0, ti.jsx)(Gi.e, {
          name: "trash-can"
        }), ei("general:delete")]
      })
    }

    function ci(ii) {
      let {
        product: ui,
        draft: Ui,
        write: ei
      } = ii;
      const {
        t: Ri
      } = (0, li.H)(), {
        userContext: Wi
      } = (0, Si.d)(), {
        busy: mi,
        asking: Ii,
        act: Pi
      } = ei;
      return (0, ti.jsxs)(vi.U, {
        disabled: mi || Ii,
        onClick: () => {
          Pi((0, yi.p)(Wi, ui, Ui))
        },
        children: [(0, ti.jsx)(Gi.e, {
          name: "rotate-right"
        }), Ri("creatorMonetise:resubmit")]
      })
    }

    function oi(ii) {
      let {
        product: ui,
        write: Ui,
        onEdit: ei
      } = ii;
      const {
        t: Wi
      } = (0, li.H)(), Ii = "rejected" === ui.status ? ui.draft : null;
      return (0, ti.jsxs)("div", {
        className: Ri()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== Ii
        }),
        children: [(0, mi.b)(ui) && (0, ti.jsx)(Ki, {
          product: ui,
          write: Ui
        }), null !== Ii && (0, ti.jsx)(ci, {
          product: ui,
          draft: Ii,
          write: Ui
        }), (0, ti.jsxs)(vi.U, {
          onClick: () => {
            ei(ui.sku)
          },
          children: [(0, ti.jsx)(Gi.e, {
            name: "pen"
          }), Wi("general:edit")]
        })]
      })
    }
    var Fi = Ui(10176);

    function xi(ii) {
      var ui;
      let {
        listing: Ui,
        sku: ei
      } = ii;
      const {
        t: Ri
      } = (0, li.H)();
      return (0, ti.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, ti.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : ei
        }), null !== Ui && "" !== Ui.description && (0, ti.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: Ui.description
        }), (0, ti.jsx)("div", {
          className: "CreatorProductRowSku",
          children: Ri("creatorMonetise:skuShort", {
            sku: ei
          })
        })]
      })
    }

    function ai(ii) {
      let {
        field: ui,
        kind: Ui,
        draft: ei,
        assets: Ri
      } = ii;
      const {
        t: Wi
      } = (0, li.H)();
      switch (ui) {
        case "name":
          return (0, ti.jsx)(ti.Fragment, {
            children: ei.name
          });
        case "description":
          return (0, ti.jsx)(ti.Fragment, {
            children: "" === ei.description ? Wi("creatorMonetise:devNoDescription") : ei.description
          });
        case "icon":
          return (0, ti.jsx)(ji.d, {
            name: ei.icon,
            assets: Ri
          });
        case "price":
          return (0, ti.jsx)(di.c, {
            kind: Ui,
            price: ei.price
          })
      }
    }

    function Ai(ii) {
      let {
        kind: ui,
        live: Ui,
        draft: ei,
        assets: Ri
      } = ii;
      const {
        t: mi
      } = (0, li.H)();
      return (0, ti.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, Fi.d)(Ui, ei).map((ii => (0, ti.jsxs)(Wi.Fragment, {
          children: [(0, ti.jsx)("dt", {
            children: mi(`creatorMonetise:devNew_${ii}`)
          }), (0, ti.jsx)("dd", {
            children: (0, ti.jsx)(ai, {
              field: ii,
              kind: ui,
              draft: ei,
              assets: Ri
            })
          })]
        }, ii)))
      })
    }

    function Mi(ii) {
      let {
        product: ui,
        assets: Ui,
        write: ei
      } = ii;
      const {
        t: Ri
      } = (0, li.H)(), {
        userContext: Wi
      } = (0, Si.d)(), {
        busy: Ii,
        asking: Pi,
        act: Di,
        ask: Zi
      } = ei;
      return (0, mi.d)(ui) ? (0, ti.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== ui.draft && null !== ui.live && (0, ti.jsx)(Ai, {
          kind: ui.kind,
          live: ui.live,
          draft: ui.draft,
          assets: Ui
        }), (0, ti.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, ti.jsxs)(vi.j, {
            loading: Ii,
            disabled: Pi,
            onClick: () => {
              Di((0, yi.s)(Wi, ui, "approve"))
            },
            children: [(0, ti.jsx)(Gi.e, {
              name: "check"
            }), Ri("creatorMonetise:approve")]
          }), (0, ti.jsxs)(vi.N, {
            disabled: Ii || Pi,
            onClick: () => {
              Zi((0, yi.h)(ui), (ii => {
                null !== ii && Di((0, yi.s)(Wi, ui, "reject", ii))
              }))
            },
            children: [(0, ti.jsx)(Gi.e, {
              name: "xmark"
            }), Ri("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function bi(ii, ui, Ui, ei) {
      return !ui || ei || Ui && !ii.disabledByDeveloper ? Ui && (0, Fi.c)(ii, !1) ? "owner" : null : "developer"
    }

    function Ji(ii) {
      let {
        product: ui,
        seller: Ui,
        write: ei
      } = ii;
      const {
        userContext: Ri
      } = (0, Si.d)(), {
        busy: Wi,
        asking: mi,
        act: li,
        ask: Gi
      } = ei;
      return null === Ui ? null : (0, ti.jsx)(ki.b, {
        product: ui,
        disabled: Wi || mi,
        asDeveloper: "developer" === Ui,
        askStop: () => {
          Gi((0, yi.k)(ui), (ii => {
            ii && li((0, yi.t)(Ri, ui, !1))
          }))
        },
        act: li
      })
    }

    function wi(ii) {
      let {
        product: ui,
        count: Ui,
        isOwn: ei
      } = ii;
      const {
        t: Ri
      } = (0, li.H)();
      if (null === ui.live) return null;
      if ("product" === ui.kind) return (0, ti.jsx)(fi, {
        schematicId: ui.schematicId,
        sku: ui.sku,
        name: ui.live.name,
        count: Ui,
        isOwn: ei
      });
      if (null === Ui) return null;
      const Wi = Ri(1 === Ui ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: Ui
      });
      return 0 === Ui ? (0, ti.jsx)("span", {
        className: "CreatorProductRowCount",
        children: Wi
      }) : (0, ti.jsx)(ri, {
        product: ui,
        label: Wi,
        isOwn: ei
      })
    }
    const Bi = (0, Wi.memo)((function(ii) {
      var ui;
      let {
        product: Ui,
        count: ei,
        assets: li,
        isDeveloper: Gi,
        onEdit: vi,
        onProduct: Si,
        onDeleted: Pi,
        inReviewQueue: Di = !1
      } = ii;
      const Zi = function(ii, ui) {
          const [Ui, ei] = (0, Wi.useState)(!1), [Ri, mi] = (0, Wi.useState)(!1);
          return {
            busy: Ui,
            asking: Ri,
            act: Ui => {
              ei(!0), Ui.then((Ui => {
                if (ei(!1), "deleted" in Ui) return void ui(Ui.deleted);
                const {
                  product: Ri,
                  problemKey: Wi
                } = Ui;
                null !== Ri && ii(Ri), null !== Wi && (0, yi.e)(Wi)
              }))
            },
            ask: (ii, ui) => {
              mi(!0), ii.then((ii => {
                mi(!1), ui(ii)
              }))
            }
          }
        }(Si, Pi),
        Xi = void 0 !== vi,
        Qi = null !== (ui = Ui.live) && void 0 !== ui ? ui : Ui.draft;
      return (0, ti.jsxs)(Ii.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: Ri()("CreatorProductRow", {
          CreatorProductRowReviewing: Gi && (0, mi.d)(Ui)
        }),
        children: [(0, ti.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== Qi && (0, ti.jsx)(ji.d, {
            name: Qi.icon,
            assets: li
          }), (0, ti.jsx)(xi, {
            listing: Qi,
            sku: Ui.sku
          }), (0, ti.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, ti.jsx)(wi, {
              product: Ui,
              count: ei,
              isOwn: Xi
            }), null !== Qi && (0, ti.jsx)(di.c, {
              kind: Ui.kind,
              price: Qi.price
            }), (0, ti.jsx)(Ni.d, {
              product: Ui,
              inReviewQueue: Di
            }), (0, ti.jsx)(Ji, {
              product: Ui,
              seller: bi(Ui, Gi, Xi, Di),
              write: Zi
            })]
          }), void 0 !== vi && (0, ti.jsx)(oi, {
            product: Ui,
            write: Zi,
            onEdit: vi
          })]
        }), (0, ti.jsx)(Ni.f, {
          product: Ui
        }), Gi && (0, ti.jsx)(Mi, {
          product: Ui,
          assets: li,
          write: Zi
        })]
      })
    }))
  },
  10203: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si,
      e: () => Pi
    });
    var ei = Ui(1470),
      Ri = Ui(1807),
      Wi = Ui(1939),
      mi = Ui(1397),
      li = Ui(10208),
      Gi = Ui(10176),
      Ii = Ui(1366);

    function vi(ii) {
      let {
        product: ui,
        disabled: Ui,
        act: Ri
      } = ii;
      const {
        t: Gi
      } = (0, ei.H)(), {
        userContext: vi
      } = (0, mi.d)();
      return (0, Ii.jsx)(Wi.e, {
        disabled: Ui,
        onClick: () => {
          Ri((0, li.t)(vi, ui, !0))
        },
        children: Gi("creatorMonetise:sellAgain")
      })
    }

    function Si(ii) {
      let {
        product: ui,
        disabled: Ui,
        asDeveloper: Ri,
        askStop: Si,
        act: Pi
      } = ii;
      const {
        t: Di
      } = (0, ei.H)(), {
        userContext: Zi
      } = (0, mi.d)();
      return (0, Gi.o)(ui, Ri) ? (0, Ii.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === ui.status && (0, Ii.jsx)(Wi.P, {
          disabled: Ui,
          padDestructive: !0,
          onClick: Si,
          children: Di("creatorMonetise:stop")
        }), (0, Gi.c)(ui, Ri) && (0, Ii.jsx)(vi, {
          product: ui,
          disabled: Ui,
          act: Pi
        }), Ri && (0, Gi.s)(ui) && (0, Ii.jsx)(Wi.P, {
          disabled: Ui,
          padDestructive: !0,
          onClick: () => {
            Pi((0, li.t)(Zi, ui, !1))
          },
          children: Di("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function Pi(ii) {
      let {
        product: ui,
        saving: Ui,
        answer: ei,
        act: Wi,
        onKeep: Gi
      } = ii;
      const {
        userContext: vi
      } = (0, mi.d)(), {
        confirmText: Si,
        cancelText: Pi,
        ...Di
      } = (0, li.o)(ui, !1);
      return (0, Ii.jsx)(Ri.h, {
        close: Gi,
        disablePressBackgroundToClose: Ui,
        className: "CreatorProductEditorStop",
        ...Di,
        confirm: {
          text: Si,
          loading: Ui,
          onClick: () => {
            Wi((0, li.t)(vi, ui, !1))
          }
        },
        cancel: {
          text: Pi,
          disabled: Ui,
          onClick: Gi
        },
        footer: ei
      })
    }
  },
  10227: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      f: () => Si,
      h: () => Pi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1470),
      mi = Ui(10176),
      li = Ui(10195),
      Gi = Ui(9933),
      Ii = Ui(1366);

    function vi(ii) {
      let {
        product: ui,
        inReviewQueue: Ui
      } = ii;
      const {
        t: ei
      } = (0, Wi.H)();
      return (0, Ii.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, mi.g)(ui, Ui).map((ii => (0, Ii.jsx)("span", {
          className: Ri()("CreatorProductBadge", `CreatorProductBadge_${ii}`),
          children: ei(`creatorMonetise:badge_${ii}`)
        }, ii)))
      })
    }

    function Si(ii) {
      let {
        product: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)();
      return null === ui.rejectionReason ? null : (0, Ii.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === ui.rejectionReason ? Ui("creatorMonetise:rejectedNoReason") : Ui("creatorMonetise:rejectedBecause", {
          reason: ui.rejectionReason
        })
      })
    }

    function Pi(ii) {
      let {
        product: ui,
        action: Ui
      } = ii;
      const {
        t: ei
      } = (0, Wi.H)(), Ri = function(ii) {
        return "approved" === ii.status ? null !== ii.draft ? null : (0, mi.k)(ii) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, mi.x)(ii) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === ii.status ? "creatorMonetise:statusLine_rejected" : "disabled" === ii.status ? "product" === ii.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === ii.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(ui), Pi = (0, mi.x)(ui);
      return (0, Ii.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, Ii.jsx)(vi, {
          product: ui,
          inReviewQueue: !1
        }), null !== Ri && (0, Ii.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [Pi && (0, Ii.jsx)(Gi.d, {
            translationKey: Ri
          }), !Pi && ei(Ri)]
        }), null !== ui.draft && null !== ui.live && (0, Ii.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [ei("creatorMonetise:sellingNow", {
            name: ui.live.name
          }), (0, Ii.jsx)(li.c, {
            kind: ui.kind,
            price: ui.live.price
          })]
        }), (0, Ii.jsx)(Si, {
          product: ui
        }), Ui]
      })
    }
  },
  9933: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li
    });
    Ui(9931);
    var ei = Ui(1470),
      Ri = Ui(2311),
      Wi = Ui(1366);
    const mi = "help@bloxd.io";

    function li(ii) {
      let {
        translationKey: ui
      } = ii;
      const {
        t: Ui
      } = (0, ei.H)(), [li, Gi] = (0, Ri.c)(Ui, ui, "email");
      return (0, Wi.jsxs)(Wi.Fragment, {
        children: [li, (0, Wi.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${mi}`,
          children: mi
        }), Gi]
      })
    }
  },
  8225: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      f: () => Pi,
      i: () => Di,
      k: () => Ii,
      l: () => Xi,
      n: () => Si,
      p: () => Zi,
      t: () => vi
    });
    var ei = Ui(80),
      Ri = Ui(1996),
      Wi = Ui(5062),
      mi = Ui(1397);
    const li = {
        kind: "loading"
      },
      Gi = "own";
    const Ii = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      load(ii, ui, Ui) {
        ii !== this.userContext && (this.userContext = ii, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const ei = this.states.get(ui);
        if (this.fetching.has(ui) || "loaded" === (null === ei || void 0 === ei ? void 0 : ei.kind) && !Ui) return;
        this.fetching.add(ui), "loaded" !== (null === ei || void 0 === ei ? void 0 : ei.kind) && this.set(ui, li);
        const Wi = ui === Gi ? {} : {
            dbId: ui
          },
          mi = this.generations.get(ui),
          Ii = Ui => {
            var ei;
            ii === this.userContext && (this.fetching.delete(ui), mi === this.generations.get(ui) && ("loaded" !== Ui.kind && "loaded" === (null === (ei = this.states.get(ui)) || void 0 === ei ? void 0 : ei.kind) || this.set(ui, Ui)))
          };
        Ri.d.makeSocialApiRequest("/social/creator-monetisation/status", ii, Wi, {
          retries: 2
        }).then((ii => {
          Ii("ok" === ii.outcome ? {
            kind: "loaded",
            status: ii.status
          } : {
            kind: "error"
          })
        })).catch((ii => {
          console.error("Failed to load creator monetisation status", ii), Ii({
            kind: "error"
          })
        }))
      }
      answered(ii, ui) {
        ii === this.userContext && (this.setAnswer(ui.dbId, ui), this.setAnswer(Gi, ui))
      }
      setAnswer(ii, ui) {
        var Ui;
        this.generations.set(ii, (null !== (Ui = this.generations.get(ii)) && void 0 !== Ui ? Ui : 0) + 1), this.set(ii, {
          kind: "loaded",
          status: ui
        })
      }
      set(ii, ui) {
        this.states = new Map(this.states).set(ii, ui);
        for (const Ui of this.listeners) Ui()
      }
    };

    function vi(ii) {
      var ui;
      let {
        refresh: Ui = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Ri,
        isUserContextUpdating: vi
      } = (0, mi.d)(), Si = null !== ii && void 0 !== ii ? ii : Gi, Pi = (0, Wi.d)(Ii);
      return (0, ei.useEffect)((() => {
        vi || Ii.load(Ri, Si, Ui)
      }), [Ri, vi, Si, Ui]), null !== (ui = Pi.get(Si)) && void 0 !== ui ? ui : li
    }
    const Si = {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    };
    const Pi = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(ii) {
          const ui = {
            userContext: ii,
            response: this.fetch(ii)
          };
          this.prefetched = ui;
          const Ui = () => {
            this.prefetched === ui && (this.prefetched = null)
          };
          return ui.response.then((ii => {
            "ok" !== ii.outcome && Ui()
          }), Ui), Ui
        }
        load(ii) {
          const ui = this.prefetched;
          return this.prefetched = null, (null === ui || void 0 === ui ? void 0 : ui.userContext) === ii ? ui.response : this.fetch(ii)
        }
        fetch(ii) {
          const ui = Ri.d.makeSocialApiRequest("/social/creator-monetisation/agreement", ii, {}, {
            retries: 2
          });
          return ui.catch((ii => {
            console.error("Failed to load the creator agreement", ii)
          })), ui
        }
      },
      Di = ["accountLogin", "creatorRank"];

    function Zi(ii, ui) {
      const {
        userContext: Ui
      } = (0, mi.d)(), Ri = null !== ii.agreement ? 0 : Di.filter((ui => !ii.requirements[ui])).length, Wi = ui && 0 === Ri;
      return (0, ei.useEffect)((() => {
        if (Wi) return Pi.prefetch(Ui)
      }), [Wi, Ui]), {
        unmetCount: Ri,
        canAccept: Wi
      }
    }

    function Xi(ii, ui) {
      var Ui;
      return ii("creatorMonetise:creatorTitle", {
        name: null !== (Ui = ui.name) && void 0 !== Ui ? Ui : ui.dbId
      })
    }
    async function Qi(ii, ui) {
      return await Ri.d.makeSocialApiRequest("/social/creator-monetisation/accept", ii, {
        agreementVersion: ui
      }, {
        retries: 1
      })
    }
  },
  10208: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      h: () => Pi,
      j: () => vi,
      k: () => Zi,
      m: () => Gi,
      o: () => Di,
      p: () => Ii,
      s: () => Si,
      t: () => li
    });
    var ei = Ui(1803),
      Ri = Ui(9960),
      Wi = Ui(9941);
    async function mi(ii, ui, Ui) {
      try {
        const ii = await Ui();
        return "saved" === ii.outcome ? {
          product: ii.product,
          problemKey: null
        } : "deleted" === ii.outcome || "conflict" === ii.outcome && null === ii.product ? {
          deleted: ui
        } : {
          product: "conflict" === ii.outcome ? ii.product : null,
          problemKey: (0, Ri.m)(ii, !1).key
        }
      } catch (ei) {
        return console.error(`Failed to ${ii} a creator product`, ei), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function li(ii, ui, Ui) {
      return await mi("turn on or off", ui, (() => (0, Wi.r)(ii, {
        schematicId: ui.schematicId,
        sku: ui.sku,
        enabled: Ui,
        expectedVersion: ui.version
      })))
    }
    async function Gi(ii, ui) {
      return await mi("delete", ui, (() => (0, Wi.d)(ii, {
        schematicId: ui.schematicId,
        sku: ui.sku,
        expectedVersion: ui.version,
        submittedAt: ui.submittedAt,
        reviewedAt: ui.reviewedAt
      })))
    }
    async function Ii(ii, ui, Ui) {
      return await mi("resubmit", ui, (() => (0, Wi.v)(ii, {
        schematicId: ui.schematicId,
        sku: ui.sku,
        kind: ui.kind,
        listing: Ui,
        expectedVersion: ui.version
      })))
    }
    async function vi(ii) {
      var ui, Ui;
      return !0 === await ei.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (ui = null === (Ui = ii.draft) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : ii.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function Si(ii, ui, Ui, ei) {
      return await mi(Ui, ui, (() => (0, Wi.p)(ii, {
        schematicId: ui.schematicId,
        sku: ui.sku,
        decision: Ui,
        reason: ei,
        expectedVersion: ui.version,
        submittedAt: ui.submittedAt
      })))
    }
    async function Pi(ii) {
      var ui, Ui;
      const Ri = await ei.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (ui = null === (Ui = ii.draft) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : ii.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof Ri && "submit" === (null === Ri || void 0 === Ri ? void 0 : Ri.type) ? Ri.value.trim() : null
    }

    function Di(ii, ui) {
      var Ui, ei;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${ui?"stopLineDev":"stopLine"}_${ii.kind}`,
        textOpts: {
          title: {
            name: null !== (Ui = null === (ei = ii.live) || void 0 === ei ? void 0 : ei.name) && void 0 !== Ui ? Ui : ii.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function Zi(ii) {
      return !0 === await ei.NotificationProvider.showPromptPopup(Di(ii, !0)).getResult()
    }

    function Xi(ii) {
      ei.NotificationProvider.showAlertPopup({
        title: ii
      })
    }
  },
  9960: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      d: () => li,
      e: () => Qi,
      g: () => Xi,
      i: () => Ii,
      j: () => Di,
      m: () => si,
      q: () => Yi,
      r: () => zi,
      s: () => vi
    });
    var ei = Ui(9952),
      Ri = Ui(9974),
      Wi = Ui(9966),
      mi = Ui(10176);
    const li = {
        nameMax: ei.o,
        descriptionMax: ei.e,
        productMin: ei.q.product.min.toLocaleString(),
        productMax: ei.q.product.max.toLocaleString(),
        membershipMin: ei.q.membership.min,
        membershipMax: ei.q.membership.max,
        skusMax: ei.n,
        pendingMax: ei.g
      },
      Gi = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function Ii(ii, ui) {
      var Ui;
      return null !== (Ui = (0, Wi.l)(ui)) && void 0 !== Ui ? Ui : Gi[ii]
    }

    function vi(ii) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: Gi[ii],
        price: String(ei.q[ii].min)
      }
    }

    function Si(ii) {
      var ui;
      return null !== (ui = ii.draft) && void 0 !== ui ? ui : ii.live
    }

    function Pi(ii) {
      const ui = Si(ii);
      return null === ui ? {
        ...vi(ii.kind),
        sku: ii.sku
      } : {
        sku: ii.sku,
        name: ui.name,
        description: ui.description,
        icon: ui.icon,
        price: String(ui.price)
      }
    }

    function Di(ii) {
      return ii.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, ei.r).replace(/_+$/, "")
    }

    function Zi(ii) {
      const ui = ii.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(ui) ? Number(ui.replace(/[,.']/g, "")) : NaN
    }

    function Xi(ii) {
      return {
        name: ii.name.trim(),
        description: ii.description.trim(),
        icon: ii.icon,
        price: Zi(ii.price)
      }
    }

    function Qi(ii, ui, Ui) {
      const Wi = {};
      null !== Ui && ((0, ei.u)(ui.sku) ? Ui.some((ii => ii.sku === ui.sku)) && (Wi.sku = "creatorMonetise:skuTaken") : Wi.sku = "" === ui.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const mi = ui.name.trim();
      "" === mi ? Wi.name = "creatorMonetise:nameMissing" : mi.length > ei.o && (Wi.name = "creatorMonetise:nameTooLong"), ui.description.trim().length > ei.e && (Wi.description = "creatorMonetise:descriptionTooLong");
      const {
        min: li,
        max: Gi
      } = ei.q[ii], Ii = Zi(ui.price);
      return Ii >= li && Ii <= Gi || (Wi.price = `creatorMonetise:priceRange_${ii}`), (0, Ri.p)(ui.icon) || (Wi.icon = "creatorMonetise:iconMissing"), Wi
    }

    function zi(ii, ui) {
      const Ui = Si(ii);
      return null !== Ui && 0 === (0, mi.d)(Ui, ui).length
    }

    function Yi(ii, ui) {
      return null !== ii && zi(ii, Xi(ui))
    }

    function di(ii) {
      switch (ii.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${ii.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", ii), "creatorMonetise:saveFailed"
    }

    function si(ii, ui) {
      if ("invalid" === ii.outcome) switch (ii.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: ii.problem, key: `creatorMonetise:invalid_${ii.problem}`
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
      return "conflict" === ii.outcome && ui ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: di(ii)
      }
    }
  },
  9944: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      g: () => Ri
    });
    var ei = Ui(9952);

    function Ri(ii, ui) {
      return ii.some((ii => ii.sku === ui.sku)) ? ii.map((ii => ii.sku === ui.sku ? ui : ii)) : [...ii, ui]
    }

    function Wi(ii) {
      return ii.reduce(((ii, ui) => ii + ui.products.filter(ei.d).length), 0)
    }
  },
  9966: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      e: () => Xi,
      g: () => li,
      k: () => Gi,
      l: () => zi
    });
    var ei = Ui(9974),
      Ri = Ui(9982),
      Wi = Ui(9836);
    const mi = 120;

    function li(ii) {
      return ii.replace(/-/g, " ")
    }

    function Gi(ii) {
      return li(ii.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function Ii(ii, ui) {
      const Ui = [
        [],
        [],
        []
      ];
      for (const ei of ii) {
        const ii = li(ei.toLowerCase()),
          Ri = ii.indexOf(ui); - 1 !== Ri && Ui[ii === ui ? 0 : 0 === Ri || " " === ii[Ri - 1] ? 1 : 2].push(ei)
      }
      return Ui
    }

    function vi(ii, ui) {
      if ("" === ui) {
        const ui = "items" === ii ? (0, ei.e)() : Ri.g;
        return {
          shown: "items" === ii ? ui.slice(0, mi) : ui,
          total: ui.length
        }
      }
      const Ui = Ii((0, ei.e)(), ui),
        Wi = Ii(Ri.g, ui),
        li = [];
      let Gi = mi;
      for (let ei = 0; ei < Ui.length; ei++) {
        const ii = Ui[ei].slice(0, Gi);
        Gi -= ii.length, li.push(...Wi[ei], ...ii)
      }
      return {
        shown: li,
        total: Ui.flat().length + Wi.flat().length
      }
    }

    function Si(ii) {
      return Gi(ii).split(" ").map((ii => ii.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const Pi = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function Di(ii) {
      const ui = new Map;
      for (const Ui of ii) {
        const ii = Si(Ui).join(" ");
        ui.has(ii) || ui.set(ii, Ui)
      }
      return ui
    }
    let Zi = null;

    function Xi() {
      return Zi ??= {
        items: Di((0, ei.e)()),
        symbols: Di(Ri.g.filter((ii => Pi.has(ii))))
      }, Zi
    }

    function Qi(ii, ui) {
      for (let Ui = ii.length; Ui > 0; Ui--)
        for (let ei = ii.length - Ui; ei >= 0; ei--) {
          const Ri = ii.slice(ei, ei + Ui),
            mi = Ri[Ui - 1];
          for (const ii of new Set([(0, Wi.j)(mi), mi])) {
            const Ui = ui.get([...Ri.slice(0, -1), ii].join(" "));
            if (void 0 !== Ui) return Ui
          }
        }
    }

    function zi(ii) {
      var ui, Ui;
      const {
        items: ei,
        symbols: Ri
      } = Xi(), Wi = Si(ii);
      return null !== (ui = null !== (Ui = Qi(Wi, ei)) && void 0 !== Ui ? Ui : Qi(Wi, Ri)) && void 0 !== ui ? ui : null
    }
  },
  10176: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii,
      d: () => Xi,
      g: () => Ri,
      j: () => Si,
      k: () => Wi,
      o: () => vi,
      s: () => li,
      v: () => mi,
      x: () => Gi,
      y: () => Di
    });
    var ei = Ui(9952);

    function Ri(ii, ui) {
      const Ui = [];
      return "disabled" === ii.status ? Ui.push(ii.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === ii.status || "pendingReview" === ii.status && !ui) && Ui.push(ii.status), null === ii.draft || null === ii.live || ui ? Wi(ii) && Ui.push("changeRejected") : Ui.push("changePending"), Ui
    }

    function Wi(ii) {
      return ("approved" === ii.status || "disabled" === ii.status) && null !== ii.rejectionReason
    }

    function mi(ii) {
      return null !== ii.rejectionReason
    }

    function li(ii) {
      return "disabled" === ii.status && !ii.disabledByDeveloper
    }

    function Gi(ii) {
      return "disabled" === ii.status && ii.disabledByDeveloper
    }

    function Ii(ii, ui) {
      return ui ? Gi(ii) : li(ii)
    }

    function vi(ii, ui) {
      return "approved" === ii.status || Ii(ii, ui) || ui && li(ii)
    }

    function Si(ii) {
      return (0, ei.d)(ii) || vi(ii, !0)
    }
    const Pi = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function Di(ii) {
      return [...ii].sort(((ii, ui) => {
        const Ui = mi(ii) ? 0 : 1,
          Ri = mi(ui) ? 0 : 1,
          Wi = (0, ei.d)(ii) ? 0 : 1,
          li = (0, ei.d)(ui) ? 0 : 1;
        return Ui - Ri || Pi[ii.status] - Pi[ui.status] || Wi - li || (ii.sku < ui.sku ? -1 : ii.sku > ui.sku ? 1 : 0)
      }))
    }
    const Zi = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function Xi(ii, ui) {
      return Zi.filter((Ui => ii[Ui] !== ui[Ui]))
    }
  },
  9941: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => di,
      D: () => zi,
      F: () => Zi,
      d: () => vi,
      h: () => Xi,
      i: () => Pi,
      j: () => Di,
      m: () => Qi,
      p: () => Si,
      r: () => Ii,
      v: () => Gi,
      y: () => Yi
    });
    var ei = Ui(80),
      Ri = Ui(1996),
      Wi = Ui(1397),
      mi = Ui(9757),
      li = Ui(9944);
    async function Gi(ii, ui) {
      return await Ri.d.makeSocialApiRequest("/social/creator-products/upsert", ii, ui)
    }
    async function Ii(ii, ui) {
      return await Ri.d.makeSocialApiRequest("/social/creator-products/set-enabled", ii, ui)
    }
    async function vi(ii, ui) {
      return await Ri.d.makeSocialApiRequest("/social/creator-products/delete", ii, ui)
    }
    async function Si(ii, ui) {
      return await Ri.d.makeSocialApiRequest("/social/creator-products/review", ii, ui)
    }
    async function Pi(ii, ui) {
      const Ui = await Ri.d.makeSocialApiRequest("/social/creator-products/review-queue", ii, {
        cursor: ui
      }, {
        retries: 2
      });
      if ("ok" !== Ui.outcome) throw new Error(`Creator product review queue answered ${Ui.outcome}`);
      return {
        items: Ui.items,
        cursor: Ui.cursor
      }
    }
    async function Di(ii, ui, Ui) {
      const ei = await Ri.d.makeSocialApiRequest("/social/creator-products/on-sale", ii, void 0 === Ui ? {
        cursor: ui
      } : {
        cursor: ui,
        schematicId: Ui
      }, {
        retries: 2
      });
      if ("ok" !== ei.outcome) throw new Error(`Creator products on sale answered ${ei.outcome}`);
      return {
        items: ei.items,
        gamesWithMore: ei.gamesWithMore,
        cursor: ei.cursor
      }
    }

    function Zi(ii) {
      const {
        userContext: ui,
        isUserContextUpdating: Ui
      } = (0, Wi.d)();
      return (0, mi.g)((async () => {
        const Ui = await Ri.d.makeSocialApiRequest("/social/creator-sales/summary", ui, {
          schematicId: ii
        }, {
          retries: 2
        });
        if ("ok" !== Ui.outcome) throw new Error(`Creator sales summary answered ${Ui.outcome}`);
        return Ui.summary
      }), [ui, ii], !Ui, "Failed to load creator sales")
    }
    async function Xi(ii, ui, Ui) {
      const ei = await Ri.d.makeSocialApiRequest("/social/creator-sales/members", ii, {
        schematicId: ui,
        sku: Ui
      }, {
        retries: 2
      });
      if ("ok" !== ei.outcome) throw new Error(`Creator membership members answered ${ei.outcome}`);
      return ei.members
    }
    async function Qi(ii, ui, Ui, ei) {
      const Wi = await Ri.d.makeSocialApiRequest("/social/creator-sales/of-sku", ii, {
        schematicId: ui,
        sku: Ui,
        before: ei
      }, {
        retries: 2
      });
      if ("ok" !== Wi.outcome) throw new Error(`Creator sku sales answered ${Wi.outcome}`);
      return Wi.page
    }

    function zi(ii, ui) {
      const {
        userContext: Ui,
        isUserContextUpdating: ei
      } = (0, Wi.d)();
      return (0, mi.g)((async () => {
        const ui = await Ri.d.makeSocialApiRequest("/social/creator-payout/progress", Ui, void 0 === ii ? {} : {
          ownerDbId: ii
        }, {
          retries: 2
        });
        if ("ok" !== ui.outcome) throw new Error(`Creator payout progress answered ${ui.outcome}`);
        return ui.progress
      }), [Ui, ii], ui && !ei, "Failed to load creator payout progress")
    }

    function Yi(ii) {
      const {
        userContext: ui,
        isUserContextUpdating: Ui
      } = (0, Wi.d)(), [Gi, Ii] = (0, mi.h)((async () => await async function(ii, ui) {
        const Ui = await Ri.d.makeSocialApiRequest("/social/creator-products/list", ii, {
          schematicId: ui
        }, {
          retries: 2
        });
        if ("ok" !== Ui.outcome) throw new Error(`Creator products answered ${Ui.outcome}`);
        return {
          schematicId: ui,
          ownerDbId: Ui.ownerDbId,
          products: Ui.products
        }
      }(ui, ii)), [ui, ii], !Ui, "Failed to load creator products", {
        keepOnReload: ui => ui.schematicId === ii
      });
      return {
        state: Gi,
        onProduct: (0, ei.useCallback)((ii => {
          Ii((ui => ({
            ...ui,
            products: (0, li.g)(ui.products, ii)
          })))
        }), [Ii]),
        onDeleted: (0, ei.useCallback)((ii => {
          Ii((ui => {
            const Ui = ui.products.filter((ui => ui.sku !== ii.sku));
            return {
              ...ui,
              products: Ui
            }
          }))
        }), [Ii])
      }
    }

    function di(ii, ui) {
      const {
        userContext: Ui,
        isUserContextUpdating: Gi
      } = (0, Wi.d)(), [Ii, vi] = (0, mi.h)((async () => await async function(ii, ui) {
        const Ui = await Ri.d.makeSocialApiRequest("/social/creator-products/games", ii, void 0 === ui ? {} : {
          ownerDbId: ui
        }, {
          retries: 2
        });
        if ("ok" !== Ui.outcome) throw new Error(`Creator product games answered ${Ui.outcome}`);
        return Ui.games
      }(Ui, ii)), [Ui, ii], ui && !Gi, "Failed to load creator products");
      return {
        state: Ii,
        onProduct: (0, ei.useCallback)((ii => {
          vi((ui => ui.map((ui => ui.schematicId !== ii.schematicId ? ui : {
            ...ui,
            products: (0, li.g)(ui.products, ii)
          }))))
        }), [vi])
      }
    }
  },
  10220: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(1470);

    function Ri(ii, ui) {
      const Ui = new Date(ui).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, ei.g)(ii, "creatorPayout:salesTitle", ui, {
        day: "numeric",
        month: "short",
        year: Ui,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10185: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      g: () => Wi,
      k: () => li
    });
    var ei = Ui(1294),
      Ri = Ui(2038);

    function Wi(ii) {
      return (0, Ri.w)((0, ei.b)(ii), "monetise")
    }

    function mi(ii) {
      return `${Ri.A.monetise}/${encodeURIComponent(ii)}`
    }
    const li = "/docs/how-to-monetise-your-game"
  },
  10198: (ii, ui, Ui) => {
    function ei(ii, ui, Ui, ei) {
      return Ui && ei ? ii("creatorPayout:buyerYou") : null !== ui && void 0 !== ui ? ui : ii("creatorPayout:buyerDeleted")
    }
    Ui.d(ui, {
      d: () => ei
    })
  },
  8144: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = Ui(80);
    let Ri = null;

    function Wi() {
      const [ii, ui] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        let ii = !1;
        return Ri ??= Promise.all([Ui.e(101), Ui.e(103), Ui.e(102), Ui.e(104), Ui.e(100), Ui.e(39), Ui.e(179)]).then((() => Ui(42965))), Ri.then((Ui => {
          ii || ui(Ui)
        }), (ii => {
          console.error("Could not load the default textures", ii), Ri = null
        })), () => {
          ii = !0
        }
      }), []), ii
    }
  },
  9990: (ii, ui, Ui) => {
    function ei(ii) {
      let ui = Wi[ii];
      const Ui = ii.split(" ");
      if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
        const ii = Ui.join(" "),
          ei = Ri[ii];
        ei && (ui = ei)
      }
      return ui
    }
    Ui.d(ui, {
      d: () => Wi,
      f: () => ei
    });
    const Ri = {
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
      Wi = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10161: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = {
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
  9974: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Qi,
      h: () => zi,
      i: () => Zi,
      l: () => Si,
      p: () => Pi
    });
    var ei = Ui(9982),
      Ri = Ui(9997),
      Wi = Ui(9990),
      mi = Ui(159);
    const li = new Set(["Air", "Unloaded", "temp"]),
      Gi = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Ii = new Set(ei.g);

    function vi(ii) {
      var ui;
      return !li.has(ii) && !Gi.test(ii) && (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.name) === ii
    }

    function Si(ii) {
      return Ii.has(ii)
    }

    function Pi(ii) {
      return vi(ii) || Si(ii)
    }
    const Di = ["SuperGem", "MemberCore"];

    function Zi(ii) {
      return Di.includes(ii)
    }
    let Xi = null;

    function Qi() {
      return null === Xi && (Ri.i.finish(), Xi = Object.keys(Ri.l).filter(vi).sort(((ii, ui) => Number(void 0 === Ri.l[ii].type) - Number(void 0 === Ri.l[ui].type)))), Xi
    }

    function zi(ii) {
      var ui, Ui;
      return ("GrayscaleArmour" === (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.type) || Object.hasOwn(Wi.d, ii)) && null !== (Ui = (0, Wi.f)(ii)) && void 0 !== Ui ? Ui : null
    }
  },
  9952: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Di,
      d: () => Pi,
      e: () => li,
      g: () => Si,
      j: () => Ii,
      n: () => vi,
      o: () => mi,
      q: () => Gi,
      r: () => ei,
      s: () => Zi,
      u: () => Wi
    });
    const ei = 32,
      Ri = new RegExp(`^[a-z0-9_]{1,${ei}}$`);

    function Wi(ii) {
      return "string" === typeof ii && Ri.test(ii)
    }
    const mi = 40,
      li = 200,
      Gi = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      Ii = {
        product: 30,
        membership: 5
      },
      vi = 100,
      Si = 20;

    function Pi(ii) {
      return void 0 !== ii.draft && null !== ii.draft && "rejected" !== ii.status
    }

    function Di(ii) {
      return void 0 === ii.live || null === ii.live
    }
    const Zi = 50
  },
  9982: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      g: () => Ri
    });
    const ei = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Ri = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10132: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      h: () => Wi
    });
    var ei = Ui(10042);
    const Ri = "Air",
      Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9931: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);