export const id = 127;
export const ids = [127];
export const modules = {
  9931: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt
    });
    var kt = Bt(69),
      St = Bt(1452),
      Nt = Bt(1912),
      gt = Bt(1784),
      Lt = Bt(1902),
      Yt = Bt(8256),
      Dt = Bt(1366),
      dt = Bt(8193),
      xt = Bt(1338);

    function nt(tt) {
      let {
        close: rt,
        mode: Bt
      } = tt;
      const {
        t: nt,
        selectedLanguage: Ut
      } = (0, St.B)(), {
        userContext: Mt
      } = (0, Dt.e)(), [it, Wt] = (0, kt.useState)(null), [ft, Kt] = (0, kt.useState)(0), [Zt, Xt] = (0, kt.useState)(null), [Qt, wt] = (0, kt.useState)(!1), [ht, Ot] = (0, kt.useState)(null), jt = "ok" === (null === it || void 0 === it ? void 0 : it.outcome) ? it.agreement.version : null, Pt = null !== jt && jt === Zt, ct = "read" !== Bt.kind || null !== jt && jt !== Bt.accepted.version ? null : Bt.accepted, bt = (0, kt.useCallback)((() => {
        Xt(jt)
      }), [jt]), mt = () => {
        Kt((tt => tt + 1))
      }, yt = "refused" === (null === ht || void 0 === ht ? void 0 : ht.kind) ? "ok" === (null === it || void 0 === it ? void 0 : it.outcome) && (it.agreement.version === ht.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : ht && "creatorMonetise:acceptFailed";
      (0, kt.useEffect)((() => {
        let tt = !0;
        return Wt(null), dt.e.load(Mt).then((rt => {
          tt && Wt(rt)
        })).catch((() => {
          tt && Wt({
            outcome: "failed"
          })
        })), () => {
          tt = !1
        }
      }), [Mt, ft]);
      return (0, xt.jsxs)(gt.g, {
        close: rt,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: ct ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: ct ? {
          subtitle: {
            date: (0, St.e)(Ut.code, "creatorMonetise:agreementAcceptedOn", ct.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== ct,
        confirm: ct ? void 0 : {
          text: Pt ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !Pt || Qt,
          loading: Qt,
          onClick: () => {
            "ok" === (null === it || void 0 === it ? void 0 : it.outcome) && (wt(!0), Ot(null), (0, dt.b)(Mt, it.agreement.version).then((tt => {
              if ("accepted" === tt.outcome) {
                var kt;
                if ("accept" === Bt.kind) null === (kt = Bt.onAccepted) || void 0 === kt || kt.call(Bt);
                rt()
              } else "refused" === tt.outcome ? (Ot({
                kind: "refused",
                version: it.agreement.version
              }), wt(!1), mt()) : (Ot({
                kind: "failed"
              }), wt(!1));
              "failed" !== tt.outcome && dt.j.answered(Mt, tt.status)
            })).catch((tt => {
              console.error("Failed to accept the creator agreement", tt), Ot({
                kind: "failed"
              }), wt(!1)
            })))
          }
        },
        cancel: ct ? void 0 : {
          text: "general:cancel",
          onClick: rt
        },
        footer: yt && (0, xt.jsx)("div", {
          className: "CreatorAgreementError",
          children: nt(yt)
        }),
        children: ["ok" === (null === it || void 0 === it ? void 0 : it.outcome) && (0, xt.jsx)(Yt.c, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: bt,
          children: it.agreement.sections.map((tt => {
            let {
              title: rt,
              paragraphs: Bt
            } = tt;
            return (0, xt.jsxs)("section", {
              children: [(0, xt.jsx)("h3", {
                children: rt
              }), Bt.map(((tt, rt) => (0, xt.jsx)("p", {
                children: tt
              }, rt)))]
            }, rt)
          }))
        }), "ok" !== (null === it || void 0 === it ? void 0 : it.outcome) && (0, xt.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === it && (0, xt.jsx)(Nt.c, {}), "refused" === (null === it || void 0 === it ? void 0 : it.outcome) && nt("creatorMonetise:acceptRefused"), "failed" === (null === it || void 0 === it ? void 0 : it.outcome) && (0, xt.jsxs)(xt.Fragment, {
            children: [nt("creatorMonetise:agreementFailed"), (0, xt.jsx)(Lt.g, {
              padDefaultFocus: !0,
              onClick: mt,
              children: nt("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  9938: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt
    });
    Bt(9944);
    var kt = Bt(1452),
      St = Bt(9948),
      Nt = Bt(1338);

    function gt(tt, rt, Bt) {
      return "deletionPending" === Bt.reason ? tt("creatorMonetise:heldDeletionPending") : null === Bt.until ? tt("creatorMonetise:heldBanned") : tt("creatorMonetise:heldBannedUntil", {
        date: (0, kt.e)(rt, "creatorMonetise:heldBannedUntil", Bt.until, {
          dateStyle: "medium"
        })
      })
    }

    function Lt(tt) {
      let {
        status: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: Lt
      } = (0, kt.B)();
      return null === rt.revokedAt && null !== rt.hold ? (0, Nt.jsx)("div", {
        className: "StudioPageMessage",
        children: gt(Bt, Lt.code, rt.hold)
      }) : (null === rt.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", rt.dbId), (0, Nt.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, Nt.jsx)(St.c, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10192: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt
    });
    var kt = Bt(69),
      St = Bt(9982),
      Nt = Bt(1815),
      gt = Bt(2773),
      Lt = Bt(1338);
    const Yt = (0, kt.memo)((function(tt) {
      var rt;
      let {
        name: Bt,
        assets: Yt
      } = tt;
      const Dt = (0, St.i)(Bt),
        dt = Dt ? null : null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.getItemIconUrl(Bt)) && void 0 !== rt ? rt : null,
        xt = (0, St.d)(Bt),
        [nt, Ut] = (0, kt.useState)(null),
        Mt = null !== dt && dt !== nt ? dt : null,
        it = () => {
          console.warn(`Creator product icon: could not load ${Bt}'s texture`), Ut(Mt)
        };
      return (0, Lt.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [Dt && (0, Lt.jsx)(Nt.b, {
          name: Bt
        }), null !== Mt && null !== xt && (0, Lt.jsx)(gt.b, {
          url: Mt,
          colour: `rgb(${xt.join(", ")})`,
          alt: "",
          onError: it
        }), null !== Mt && null === xt && (0, Lt.jsx)("img", {
          src: Mt,
          alt: "",
          loading: "lazy",
          onError: it
        })]
      })
    }))
  },
  10174: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      g: () => gt
    });
    var kt = Bt(4354),
      St = Bt(1338);

    function Nt(tt) {
      let {
        kind: rt
      } = tt;
      return "product" === rt ? (0, St.jsx)(kt.i, {}) : (0, St.jsx)(kt.f, {})
    }

    function gt(tt) {
      let {
        kind: rt,
        price: Bt
      } = tt;
      return (0, St.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, St.jsx)(Nt, {
          kind: rt
        }), Bt.toLocaleString()]
      })
    }
  },
  10166: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => It
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(9968),
      Lt = Bt(1452),
      Yt = Bt(1815),
      Dt = Bt(1540),
      dt = Bt(1902),
      xt = Bt(1366),
      nt = Bt(155),
      Ut = Bt(1938),
      Mt = Bt(1912),
      it = Bt(1784),
      Wt = Bt(5718),
      ft = Bt(8256),
      Kt = Bt(9746),
      Zt = Bt(10174),
      Xt = Bt(9957),
      Qt = Bt(10179),
      wt = Bt(1338);

    function ht(tt, rt) {
      const Bt = Math.floor((Date.now() - rt) / nt.d);
      return Bt < 1 ? tt("creatorMonetise:memberJoinedToday") : tt(1 === Bt ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: Bt
      })
    }
    const Ot = (0, Nt.memo)((function(tt) {
      let {
        member: rt,
        isOwn: Bt
      } = tt;
      const {
        t: kt
      } = (0, Lt.B)(), {
        memberSince: St,
        cores: Nt,
        renews: gt
      } = rt;
      return (0, wt.jsxs)(Dt.d, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, wt.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, wt.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, Qt.c)(kt, rt.name, rt.isCreator, Bt)
          }), (0, wt.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, wt.jsx)("span", {
              children: ht(kt, St)
            }), (0, wt.jsx)(Zt.g, {
              kind: "membership",
              price: Nt
            })]
          })]
        }), null !== gt && (0, wt.jsx)("span", {
          className: gt ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: kt(gt ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function jt(tt) {
      let {
        close: rt,
        membershipName: Bt,
        isOwn: kt,
        firstLoad: St,
        load: gt
      } = tt;
      const {
        t: Yt
      } = (0, Lt.B)(), [Dt, xt] = (0, Nt.useState)(0), nt = (0, Kt.c)((() => 0 === Dt ? St : gt()), [Dt], !0, "Failed to load a membership's members"), Ut = "loaded" === nt.status && nt.data.length > 0 ? nt.data : null;
      return (0, wt.jsxs)(it.g, {
        close: rt,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: Bt
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== Ut && (0, wt.jsx)(ft.c, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, wt.jsx)(Wt.d, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [Ut],
            children: Ut.map(((tt, rt) => (0, wt.jsx)(Ot, {
              member: tt,
              isOwn: kt
            }, rt)))
          })
        }), null === Ut && (0, wt.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === nt.status && (0, wt.jsx)(Mt.c, {}), "loaded" === nt.status && Yt("creatorMonetise:membersNone"), "error" === nt.status && (0, wt.jsxs)(wt.Fragment, {
            children: [Yt("creatorMonetise:membersFailed"), (0, wt.jsx)(dt.g, {
              padDefaultFocus: !0,
              onClick: () => {
                xt((tt => tt + 1))
              },
              children: Yt("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function Pt(tt) {
      var rt, Bt;
      let {
        product: kt,
        label: St,
        isOwn: gt
      } = tt;
      const {
        userContext: Lt
      } = (0, xt.e)(), [Yt, Dt] = (0, Nt.useState)(null), {
        schematicId: dt,
        sku: nt
      } = kt, Mt = (0, Nt.useCallback)((() => (0, Xt.g)(Lt, dt, nt)), [Lt, dt, nt]), it = (0, Nt.useCallback)((() => {
        Dt(null)
      }), []);
      return (0, wt.jsxs)(wt.Fragment, {
        children: [(0, wt.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Ut.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: nt
          }),
          onClick: () => {
            const tt = Mt();
            tt.catch((() => {})), Dt(tt)
          },
          children: St
        }), null !== Yt && (0, wt.jsx)(jt, {
          close: it,
          membershipName: null !== (rt = null === (Bt = kt.live) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : nt,
          isOwn: gt,
          firstLoad: Yt,
          load: Mt
        })]
      })
    }
    var ct = Bt(10187),
      bt = Bt(10192),
      mt = (Bt(9944), Bt(4354)),
      yt = Bt(10198);
    const Ft = (0, Nt.memo)((function(tt) {
      let {
        sale: {
          purchase: rt,
          priceSuperGems: Bt,
          undone: kt
        },
        isOwn: Nt
      } = tt;
      const {
        t: gt,
        selectedLanguage: Yt
      } = (0, Lt.B)();
      return (0, wt.jsxs)(Dt.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, wt.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, wt.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: (0, Qt.c)(gt, rt.buyerName, rt.byCreator, Nt)
          }), (0, wt.jsx)("span", {
            className: "CreatorPayoutLineWhere",
            children: (0, wt.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, yt.c)(Yt.code, rt.at)
            })
          })]
        }), (0, wt.jsxs)("span", {
          className: St()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== kt
          }),
          children: [(0, wt.jsx)(mt.i, {}), Bt.toLocaleString(), null !== kt && (0, wt.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: gt(`creatorPayout:reason_${kt}`)
          })]
        })]
      })
    }));

    function pt(tt) {
      var rt;
      let {
        schematicId: Bt,
        sku: kt,
        name: St,
        isOwn: Dt,
        close: nt
      } = tt;
      const {
        t: Ut
      } = (0, Lt.B)(), {
        userContext: Wt,
        isUserContextUpdating: ft
      } = (0, xt.e)(), [Zt, Qt] = (0, Nt.useState)(0), [ht, Ot] = (0, Kt.e)((async () => await (0, Xt.o)(Wt, Bt, kt, null)), [Wt, Bt, kt, Zt], !ft, "Failed to load a creator product's sales"), [jt, Pt] = (0, Nt.useState)(!1), [ct, bt] = (0, Nt.useState)(!1), mt = "loaded" === ht.status ? ht.data : null, yt = null !== (rt = null === mt || void 0 === mt ? void 0 : mt.before) && void 0 !== rt ? rt : null;
      return (0, wt.jsx)(it.g, {
        close: nt,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: St
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, wt.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === ht.status && (0, wt.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, wt.jsx)(Mt.c, {})
          }), "error" === ht.status && (0, wt.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [Ut("creatorMonetise:salesOfFailed"), (0, wt.jsx)(dt.g, {
              onClick: () => {
                Qt((tt => tt + 1))
              },
              children: Ut("general:tryAgain")
            })]
          }), null !== mt && 0 === mt.sales.length && (0, wt.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: Ut("creatorMonetise:salesOfNone")
          }), null !== mt && mt.sales.length > 0 && (0, wt.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: mt.sales.map((tt => (0, wt.jsx)(Ft, {
              sale: tt,
              isOwn: Dt
            }, tt.index)))
          }), null !== yt && (0, wt.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [ct && (0, wt.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: Ut("creatorMonetise:salesOfFailed")
            }), (0, wt.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: jt,
              onClick: () => {
                var tt;
                tt = yt, Pt(!0), bt(!1), (0, Xt.o)(Wt, Bt, kt, tt).then((rt => {
                  Ot((Bt => Bt.before === tt ? {
                    sales: [...Bt.sales, ...rt.sales],
                    before: rt.before
                  } : Bt))
                })).catch((tt => {
                  console.error("Failed to load more of a creator product's sales", tt), bt(!0)
                })).finally((() => {
                  Pt(!1)
                }))
              },
              children: [Ut("creatorPayout:showMore", {
                count: Math.min(yt, gt.w)
              }), (0, wt.jsx)(Yt.b, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function st(tt) {
      let {
        schematicId: rt,
        sku: Bt,
        name: kt,
        count: St,
        isOwn: gt
      } = tt;
      const {
        t: Yt
      } = (0, Lt.B)(), [Dt, dt] = (0, Nt.useState)(!1);
      return (0, wt.jsxs)(wt.Fragment, {
        children: [null !== St && (0, wt.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Ut.getAnalyticsClickAttributes)({
            id: "studio_monetise.product_sales"
          }),
          onClick: () => {
            dt(!0)
          },
          children: Yt("creatorMonetise:rowSales", {
            count: St
          })
        }), Dt && (0, wt.jsx)(pt, {
          schematicId: rt,
          sku: Bt,
          name: kt,
          isOwn: gt,
          close: () => {
            dt(!1)
          }
        })]
      })
    }
    var Ct = Bt(10207),
      Vt = Bt(10190);

    function Tt(tt) {
      let {
        product: rt,
        write: Bt
      } = tt;
      const {
        t: kt
      } = (0, Lt.B)(), {
        userContext: St
      } = (0, xt.e)(), {
        busy: Nt,
        asking: gt,
        act: Dt,
        ask: nt
      } = Bt;
      return (0, wt.jsxs)(dt.T, {
        disabled: Nt || gt,
        padDestructive: !0,
        onClick: () => {
          nt((0, Vt.i)(rt), (tt => {
            tt && Dt((0, Vt.m)(St, rt))
          }))
        },
        children: [(0, wt.jsx)(Yt.b, {
          name: "trash-can"
        }), kt("general:delete")]
      })
    }

    function ut(tt) {
      let {
        product: rt,
        draft: Bt,
        write: kt
      } = tt;
      const {
        t: St
      } = (0, Lt.B)(), {
        userContext: Nt
      } = (0, xt.e)(), {
        busy: gt,
        asking: Dt,
        act: nt
      } = kt;
      return (0, wt.jsxs)(dt.X, {
        disabled: gt || Dt,
        onClick: () => {
          nt((0, Vt.q)(Nt, rt, Bt))
        },
        children: [(0, wt.jsx)(Yt.b, {
          name: "rotate-right"
        }), St("creatorMonetise:resubmit")]
      })
    }

    function Jt(tt) {
      let {
        product: rt,
        write: Bt,
        onEdit: kt
      } = tt;
      const {
        t: Nt
      } = (0, Lt.B)(), Dt = "rejected" === rt.status ? rt.draft : null;
      return (0, wt.jsxs)("div", {
        className: St()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== Dt
        }),
        children: [(0, gt.b)(rt) && (0, wt.jsx)(Tt, {
          product: rt,
          write: Bt
        }), null !== Dt && (0, wt.jsx)(ut, {
          product: rt,
          draft: Dt,
          write: Bt
        }), (0, wt.jsxs)(dt.X, {
          onClick: () => {
            kt(rt.sku)
          },
          children: [(0, wt.jsx)(Yt.b, {
            name: "pen"
          }), Nt("general:edit")]
        })]
      })
    }
    var At = Bt(10148);

    function qt(tt) {
      var rt;
      let {
        listing: Bt,
        sku: kt
      } = tt;
      const {
        t: St
      } = (0, Lt.B)();
      return (0, wt.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, wt.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : kt
        }), null !== Bt && "" !== Bt.description && (0, wt.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: Bt.description
        }), (0, wt.jsx)("div", {
          className: "CreatorProductRowSku",
          children: St("creatorMonetise:skuShort", {
            sku: kt
          })
        })]
      })
    }

    function zt(tt) {
      let {
        field: rt,
        kind: Bt,
        draft: kt,
        assets: St
      } = tt;
      const {
        t: Nt
      } = (0, Lt.B)();
      switch (rt) {
        case "name":
          return (0, wt.jsx)(wt.Fragment, {
            children: kt.name
          });
        case "description":
          return (0, wt.jsx)(wt.Fragment, {
            children: "" === kt.description ? Nt("creatorMonetise:devNoDescription") : kt.description
          });
        case "icon":
          return (0, wt.jsx)(bt.c, {
            name: kt.icon,
            assets: St
          });
        case "price":
          return (0, wt.jsx)(Zt.g, {
            kind: Bt,
            price: kt.price
          })
      }
    }

    function lt(tt) {
      let {
        kind: rt,
        live: Bt,
        draft: kt,
        assets: St
      } = tt;
      const {
        t: gt
      } = (0, Lt.B)();
      return (0, wt.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, At.g)(Bt, kt).map((tt => (0, wt.jsxs)(Nt.Fragment, {
          children: [(0, wt.jsx)("dt", {
            children: gt(`creatorMonetise:devNew_${tt}`)
          }), (0, wt.jsx)("dd", {
            children: (0, wt.jsx)(zt, {
              field: tt,
              kind: rt,
              draft: kt,
              assets: St
            })
          })]
        }, tt)))
      })
    }

    function ot(tt) {
      let {
        product: rt,
        assets: Bt,
        write: kt
      } = tt;
      const {
        t: St
      } = (0, Lt.B)(), {
        userContext: Nt
      } = (0, xt.e)(), {
        busy: Dt,
        asking: nt,
        act: Ut,
        ask: Mt
      } = kt;
      return (0, gt.c)(rt) ? (0, wt.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== rt.draft && null !== rt.live && (0, wt.jsx)(lt, {
          kind: rt.kind,
          live: rt.live,
          draft: rt.draft,
          assets: Bt
        }), (0, wt.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, wt.jsxs)(dt.l, {
            loading: Dt,
            disabled: nt,
            onClick: () => {
              Ut((0, Vt.r)(Nt, rt, "approve"))
            },
            children: [(0, wt.jsx)(Yt.b, {
              name: "check"
            }), St("creatorMonetise:approve")]
          }), (0, wt.jsxs)(dt.R, {
            disabled: Dt || nt,
            onClick: () => {
              Mt((0, Vt.e)(rt), (tt => {
                null !== tt && Ut((0, Vt.r)(Nt, rt, "reject", tt))
              }))
            },
            children: [(0, wt.jsx)(Yt.b, {
              name: "xmark"
            }), St("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function et(tt, rt, Bt, kt) {
      return !rt || kt || Bt && !tt.disabledByDeveloper ? Bt && (0, At.d)(tt, !1) ? "owner" : null : "developer"
    }

    function Ht(tt) {
      let {
        product: rt,
        seller: Bt,
        write: kt
      } = tt;
      const {
        userContext: St
      } = (0, xt.e)(), {
        busy: Nt,
        asking: gt,
        act: Lt,
        ask: Yt
      } = kt;
      return null === Bt ? null : (0, wt.jsx)(ct.b, {
        product: rt,
        disabled: Nt || gt,
        asDeveloper: "developer" === Bt,
        askStop: () => {
          Yt((0, Vt.j)(rt), (tt => {
            tt && Lt((0, Vt.u)(St, rt, !1))
          }))
        },
        act: Lt
      })
    }

    function vt(tt) {
      let {
        product: rt,
        count: Bt,
        isOwn: kt
      } = tt;
      const {
        t: St
      } = (0, Lt.B)();
      if (null === rt.live) return null;
      if ("product" === rt.kind) return (0, wt.jsx)(st, {
        schematicId: rt.schematicId,
        sku: rt.sku,
        name: rt.live.name,
        count: Bt,
        isOwn: kt
      });
      if (null === Bt) return null;
      const Nt = St(1 === Bt ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: Bt
      });
      return 0 === Bt ? (0, wt.jsx)("span", {
        className: "CreatorProductRowCount",
        children: Nt
      }) : (0, wt.jsx)(Pt, {
        product: rt,
        label: Nt,
        isOwn: kt
      })
    }
    const It = (0, Nt.memo)((function(tt) {
      var rt;
      let {
        product: Bt,
        count: kt,
        assets: Lt,
        isDeveloper: Yt,
        onEdit: dt,
        onProduct: xt,
        onDeleted: nt,
        inReviewQueue: Ut = !1
      } = tt;
      const Mt = function(tt, rt) {
          const [Bt, kt] = (0, Nt.useState)(!1), [St, gt] = (0, Nt.useState)(!1);
          return {
            busy: Bt,
            asking: St,
            act: Bt => {
              kt(!0), Bt.then((Bt => {
                if (kt(!1), "deleted" in Bt) return void rt(Bt.deleted);
                const {
                  product: St,
                  problemKey: Nt
                } = Bt;
                null !== St && tt(St), null !== Nt && (0, Vt.b)(Nt)
              }))
            },
            ask: (tt, rt) => {
              gt(!0), tt.then((tt => {
                gt(!1), rt(tt)
              }))
            }
          }
        }(xt, nt),
        it = void 0 !== dt,
        Wt = null !== (rt = Bt.live) && void 0 !== rt ? rt : Bt.draft;
      return (0, wt.jsxs)(Dt.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: St()("CreatorProductRow", {
          CreatorProductRowReviewing: Yt && (0, gt.c)(Bt)
        }),
        children: [(0, wt.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== Wt && (0, wt.jsx)(bt.c, {
            name: Wt.icon,
            assets: Lt
          }), (0, wt.jsx)(qt, {
            listing: Wt,
            sku: Bt.sku
          }), (0, wt.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, wt.jsx)(vt, {
              product: Bt,
              count: kt,
              isOwn: it
            }), null !== Wt && (0, wt.jsx)(Zt.g, {
              kind: Bt.kind,
              price: Wt.price
            }), (0, wt.jsx)(Ct.e, {
              product: Bt,
              inReviewQueue: Ut
            }), (0, wt.jsx)(Ht, {
              product: Bt,
              seller: et(Bt, Yt, it, Ut),
              write: Mt
            })]
          }), void 0 !== dt && (0, wt.jsx)(Jt, {
            product: Bt,
            write: Mt,
            onEdit: dt
          })]
        }), (0, wt.jsx)(Ct.f, {
          product: Bt
        }), Yt && (0, wt.jsx)(ot, {
          product: Bt,
          assets: Lt,
          write: Mt
        })]
      })
    }))
  },
  10187: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => xt,
      e: () => nt
    });
    var kt = Bt(1452),
      St = Bt(1784),
      Nt = Bt(1902),
      gt = Bt(1366),
      Lt = Bt(10190),
      Yt = Bt(10148),
      Dt = Bt(1338);

    function dt(tt) {
      let {
        product: rt,
        disabled: Bt,
        act: St
      } = tt;
      const {
        t: Yt
      } = (0, kt.B)(), {
        userContext: dt
      } = (0, gt.e)();
      return (0, Dt.jsx)(Nt.g, {
        disabled: Bt,
        onClick: () => {
          St((0, Lt.u)(dt, rt, !0))
        },
        children: Yt("creatorMonetise:sellAgain")
      })
    }

    function xt(tt) {
      let {
        product: rt,
        disabled: Bt,
        asDeveloper: St,
        askStop: xt,
        act: nt
      } = tt;
      const {
        t: Ut
      } = (0, kt.B)(), {
        userContext: Mt
      } = (0, gt.e)();
      return (0, Yt.n)(rt, St) ? (0, Dt.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === rt.status && (0, Dt.jsx)(Nt.T, {
          disabled: Bt,
          padDestructive: !0,
          onClick: xt,
          children: Ut("creatorMonetise:stop")
        }), (0, Yt.d)(rt, St) && (0, Dt.jsx)(dt, {
          product: rt,
          disabled: Bt,
          act: nt
        }), St && (0, Yt.p)(rt) && (0, Dt.jsx)(Nt.T, {
          disabled: Bt,
          padDestructive: !0,
          onClick: () => {
            nt((0, Lt.u)(Mt, rt, !1))
          },
          children: Ut("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function nt(tt) {
      let {
        product: rt,
        saving: Bt,
        answer: kt,
        act: Nt,
        onKeep: Yt
      } = tt;
      const {
        userContext: dt
      } = (0, gt.e)(), {
        confirmText: xt,
        cancelText: nt,
        ...Ut
      } = (0, Lt.p)(rt, !1);
      return (0, Dt.jsx)(St.g, {
        close: Yt,
        disablePressBackgroundToClose: Bt,
        className: "CreatorProductEditorStop",
        ...Ut,
        confirm: {
          text: xt,
          loading: Bt,
          onClick: () => {
            Nt((0, Lt.u)(dt, rt, !1))
          }
        },
        cancel: {
          text: nt,
          disabled: Bt,
          onClick: Yt
        },
        footer: kt
      })
    }
  },
  10207: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      f: () => xt,
      i: () => nt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1452),
      gt = Bt(10148),
      Lt = Bt(10174),
      Yt = Bt(9948),
      Dt = Bt(1338);

    function dt(tt) {
      let {
        product: rt,
        inReviewQueue: Bt
      } = tt;
      const {
        t: kt
      } = (0, Nt.B)();
      return (0, Dt.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, gt.i)(rt, Bt).map((tt => (0, Dt.jsx)("span", {
          className: St()("CreatorProductBadge", `CreatorProductBadge_${tt}`),
          children: kt(`creatorMonetise:badge_${tt}`)
        }, tt)))
      })
    }

    function xt(tt) {
      let {
        product: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)();
      return null === rt.rejectionReason ? null : (0, Dt.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === rt.rejectionReason ? Bt("creatorMonetise:rejectedNoReason") : Bt("creatorMonetise:rejectedBecause", {
          reason: rt.rejectionReason
        })
      })
    }

    function nt(tt) {
      let {
        product: rt,
        action: Bt
      } = tt;
      const {
        t: kt
      } = (0, Nt.B)(), St = function(tt) {
        return "approved" === tt.status ? null !== tt.draft ? null : (0, gt.m)(tt) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, gt.x)(tt) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === tt.status ? "creatorMonetise:statusLine_rejected" : "disabled" === tt.status ? "product" === tt.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === tt.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(rt), nt = (0, gt.x)(rt);
      return (0, Dt.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, Dt.jsx)(dt, {
          product: rt,
          inReviewQueue: !1
        }), null !== St && (0, Dt.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [nt && (0, Dt.jsx)(Yt.c, {
            translationKey: St
          }), !nt && kt(St)]
        }), null !== rt.draft && null !== rt.live && (0, Dt.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [kt("creatorMonetise:sellingNow", {
            name: rt.live.name
          }), (0, Dt.jsx)(Lt.g, {
            kind: rt.kind,
            price: rt.live.price
          })]
        }), (0, Dt.jsx)(xt, {
          product: rt
        }), Bt]
      })
    }
  },
  9948: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    Bt(9944);
    var kt = Bt(1452),
      St = Bt(2249),
      Nt = Bt(1338);
    const gt = "help@bloxd.io";

    function Lt(tt) {
      let {
        translationKey: rt
      } = tt;
      const {
        t: Bt
      } = (0, kt.B)(), [Lt, Yt] = (0, St.e)(Bt, rt, "email");
      return (0, Nt.jsxs)(Nt.Fragment, {
        children: [Lt, (0, Nt.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${gt}`,
          children: gt
        }), Yt]
      })
    }
  },
  8193: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Wt,
      e: () => nt,
      f: () => Ut,
      j: () => Dt,
      n: () => it,
      o: () => xt,
      r: () => Mt,
      u: () => dt
    });
    var kt = Bt(69),
      St = Bt(1960),
      Nt = Bt(4957),
      gt = Bt(1366);
    const Lt = {
        kind: "loading"
      },
      Yt = "own";
    const Dt = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      load(tt, rt, Bt) {
        tt !== this.userContext && (this.userContext = tt, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const kt = this.states.get(rt);
        if (this.fetching.has(rt) || "loaded" === (null === kt || void 0 === kt ? void 0 : kt.kind) && !Bt) return;
        this.fetching.add(rt), "loaded" !== (null === kt || void 0 === kt ? void 0 : kt.kind) && this.set(rt, Lt);
        const Nt = rt === Yt ? {} : {
            dbId: rt
          },
          gt = this.generations.get(rt),
          Dt = Bt => {
            var kt;
            tt === this.userContext && (this.fetching.delete(rt), gt === this.generations.get(rt) && ("loaded" !== Bt.kind && "loaded" === (null === (kt = this.states.get(rt)) || void 0 === kt ? void 0 : kt.kind) || this.set(rt, Bt)))
          };
        St.e.makeSocialApiRequest("/social/creator-monetisation/status", tt, Nt, {
          retries: 2
        }).then((tt => {
          Dt("ok" === tt.outcome ? {
            kind: "loaded",
            status: tt.status
          } : {
            kind: "error"
          })
        })).catch((tt => {
          console.error("Failed to load creator monetisation status", tt), Dt({
            kind: "error"
          })
        }))
      }
      answered(tt, rt) {
        tt === this.userContext && (this.setAnswer(rt.dbId, rt), this.setAnswer(Yt, rt))
      }
      setAnswer(tt, rt) {
        var Bt;
        this.generations.set(tt, (null !== (Bt = this.generations.get(tt)) && void 0 !== Bt ? Bt : 0) + 1), this.set(tt, {
          kind: "loaded",
          status: rt
        })
      }
      set(tt, rt) {
        this.states = new Map(this.states).set(tt, rt);
        for (const Bt of this.listeners) Bt()
      }
    };

    function dt(tt) {
      var rt;
      let {
        refresh: Bt = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: St,
        isUserContextUpdating: dt
      } = (0, gt.e)(), xt = null !== tt && void 0 !== tt ? tt : Yt, nt = (0, Nt.c)(Dt);
      return (0, kt.useEffect)((() => {
        dt || Dt.load(St, xt, Bt)
      }), [St, dt, xt, Bt]), null !== (rt = nt.get(xt)) && void 0 !== rt ? rt : Lt
    }
    const xt = {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    };
    const nt = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(tt) {
          const rt = {
            userContext: tt,
            response: this.fetch(tt)
          };
          this.prefetched = rt;
          const Bt = () => {
            this.prefetched === rt && (this.prefetched = null)
          };
          return rt.response.then((tt => {
            "ok" !== tt.outcome && Bt()
          }), Bt), Bt
        }
        load(tt) {
          const rt = this.prefetched;
          return this.prefetched = null, (null === rt || void 0 === rt ? void 0 : rt.userContext) === tt ? rt.response : this.fetch(tt)
        }
        fetch(tt) {
          const rt = St.e.makeSocialApiRequest("/social/creator-monetisation/agreement", tt, {}, {
            retries: 2
          });
          return rt.catch((tt => {
            console.error("Failed to load the creator agreement", tt)
          })), rt
        }
      },
      Ut = ["accountLogin", "creatorRank"];

    function Mt(tt, rt) {
      const {
        userContext: Bt
      } = (0, gt.e)(), St = null !== tt.agreement ? 0 : Ut.filter((rt => !tt.requirements[rt])).length, Nt = rt && 0 === St;
      return (0, kt.useEffect)((() => {
        if (Nt) return nt.prefetch(Bt)
      }), [Nt, Bt]), {
        unmetCount: St,
        canAccept: Nt
      }
    }

    function it(tt, rt) {
      var Bt;
      return tt("creatorMonetise:creatorTitle", {
        name: null !== (Bt = rt.name) && void 0 !== Bt ? Bt : rt.dbId
      })
    }
    async function Wt(tt, rt) {
      return await St.e.makeSocialApiRequest("/social/creator-monetisation/accept", tt, {
        agreementVersion: rt
      }, {
        retries: 1
      })
    }
  },
  10190: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      e: () => nt,
      i: () => dt,
      j: () => Mt,
      m: () => Yt,
      p: () => Ut,
      q: () => Dt,
      r: () => xt,
      u: () => Lt
    });
    var kt = Bt(1781),
      St = Bt(9974),
      Nt = Bt(9957);
    async function gt(tt, rt, Bt) {
      try {
        const tt = await Bt();
        return "saved" === tt.outcome ? {
          product: tt.product,
          problemKey: null
        } : "deleted" === tt.outcome || "conflict" === tt.outcome && null === tt.product ? {
          deleted: rt
        } : {
          product: "conflict" === tt.outcome ? tt.product : null,
          problemKey: (0, St.q)(tt, !1).key
        }
      } catch (kt) {
        return console.error(`Failed to ${tt} a creator product`, kt), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function Lt(tt, rt, Bt) {
      return await gt("turn on or off", rt, (() => (0, Nt.v)(tt, {
        schematicId: rt.schematicId,
        sku: rt.sku,
        enabled: Bt,
        expectedVersion: rt.version
      })))
    }
    async function Yt(tt, rt) {
      return await gt("delete", rt, (() => (0, Nt.c)(tt, {
        schematicId: rt.schematicId,
        sku: rt.sku,
        expectedVersion: rt.version,
        submittedAt: rt.submittedAt,
        reviewedAt: rt.reviewedAt
      })))
    }
    async function Dt(tt, rt, Bt) {
      return await gt("resubmit", rt, (() => (0, Nt.x)(tt, {
        schematicId: rt.schematicId,
        sku: rt.sku,
        kind: rt.kind,
        listing: Bt,
        expectedVersion: rt.version
      })))
    }
    async function dt(tt) {
      var rt, Bt;
      return !0 === await kt.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (rt = null === (Bt = tt.draft) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : tt.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function xt(tt, rt, Bt, kt) {
      return await gt(Bt, rt, (() => (0, Nt.r)(tt, {
        schematicId: rt.schematicId,
        sku: rt.sku,
        decision: Bt,
        reason: kt,
        expectedVersion: rt.version,
        submittedAt: rt.submittedAt
      })))
    }
    async function nt(tt) {
      var rt, Bt;
      const St = await kt.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (rt = null === (Bt = tt.draft) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : tt.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof St && "submit" === (null === St || void 0 === St ? void 0 : St.type) ? St.value.trim() : null
    }

    function Ut(tt, rt) {
      var Bt, kt;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${rt?"stopLineDev":"stopLine"}_${tt.kind}`,
        textOpts: {
          title: {
            name: null !== (Bt = null === (kt = tt.live) || void 0 === kt ? void 0 : kt.name) && void 0 !== Bt ? Bt : tt.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function Mt(tt) {
      return !0 === await kt.NotificationProvider.showPromptPopup(Ut(tt, !0)).getResult()
    }

    function it(tt) {
      kt.NotificationProvider.showAlertPopup({
        title: tt
      })
    }
  },
  9974: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt,
      h: () => Lt,
      l: () => Wt,
      m: () => it,
      n: () => Dt,
      p: () => Ut,
      q: () => Xt,
      r: () => Kt,
      v: () => ft,
      x: () => dt
    });
    var kt = Bt(9968),
      St = Bt(9982),
      Nt = Bt(9979),
      gt = Bt(10148);
    const Lt = {
        nameMax: kt.q,
        descriptionMax: kt.g,
        productMin: kt.t.product.min.toLocaleString(),
        productMax: kt.t.product.max.toLocaleString(),
        membershipMin: kt.t.membership.min,
        membershipMax: kt.t.membership.max,
        skusMax: kt.o,
        pendingMax: kt.j
      },
      Yt = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function Dt(tt, rt) {
      var Bt;
      return null !== (Bt = (0, Nt.l)(rt)) && void 0 !== Bt ? Bt : Yt[tt]
    }

    function dt(tt) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: Yt[tt],
        price: String(kt.t[tt].min)
      }
    }

    function xt(tt) {
      var rt;
      return null !== (rt = tt.draft) && void 0 !== rt ? rt : tt.live
    }

    function nt(tt) {
      const rt = xt(tt);
      return null === rt ? {
        ...dt(tt.kind),
        sku: tt.sku
      } : {
        sku: tt.sku,
        name: rt.name,
        description: rt.description,
        icon: rt.icon,
        price: String(rt.price)
      }
    }

    function Ut(tt) {
      return tt.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, kt.u).replace(/_+$/, "")
    }

    function Mt(tt) {
      const rt = tt.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(rt) ? Number(rt.replace(/[,.']/g, "")) : NaN
    }

    function it(tt) {
      return {
        name: tt.name.trim(),
        description: tt.description.trim(),
        icon: tt.icon,
        price: Mt(tt.price)
      }
    }

    function Wt(tt, rt, Bt) {
      const Nt = {};
      null !== Bt && ((0, kt.x)(rt.sku) ? Bt.some((tt => tt.sku === rt.sku)) && (Nt.sku = "creatorMonetise:skuTaken") : Nt.sku = "" === rt.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const gt = rt.name.trim();
      "" === gt ? Nt.name = "creatorMonetise:nameMissing" : gt.length > kt.q && (Nt.name = "creatorMonetise:nameTooLong"), rt.description.trim().length > kt.g && (Nt.description = "creatorMonetise:descriptionTooLong");
      const {
        min: Lt,
        max: Yt
      } = kt.t[tt], Dt = Mt(rt.price);
      return Dt >= Lt && Dt <= Yt || (Nt.price = `creatorMonetise:priceRange_${tt}`), (0, St.m)(rt.icon) || (Nt.icon = "creatorMonetise:iconMissing"), Nt
    }

    function ft(tt, rt) {
      const Bt = xt(tt);
      return null !== Bt && 0 === (0, gt.g)(Bt, rt).length
    }

    function Kt(tt, rt) {
      return null !== tt && ft(tt, it(rt))
    }

    function Zt(tt) {
      switch (tt.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${tt.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", tt), "creatorMonetise:saveFailed"
    }

    function Xt(tt, rt) {
      if ("invalid" === tt.outcome) switch (tt.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: tt.problem, key: `creatorMonetise:invalid_${tt.problem}`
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
      return "conflict" === tt.outcome && rt ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: Zt(tt)
      }
    }
  },
  9959: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => St
    });
    var kt = Bt(9968);

    function St(tt, rt) {
      return tt.some((tt => tt.sku === rt.sku)) ? tt.map((tt => tt.sku === rt.sku ? rt : tt)) : [...tt, rt]
    }

    function Nt(tt) {
      return tt.reduce(((tt, rt) => tt + rt.products.filter(kt.c).length), 0)
    }
  },
  9979: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      e: () => it,
      g: () => Lt,
      i: () => Yt,
      l: () => ft
    });
    var kt = Bt(9982),
      St = Bt(9985),
      Nt = Bt(9835);
    const gt = 120;

    function Lt(tt) {
      return tt.replace(/-/g, " ")
    }

    function Yt(tt) {
      return Lt(tt.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function Dt(tt, rt) {
      const Bt = [
        [],
        [],
        []
      ];
      for (const kt of tt) {
        const tt = Lt(kt.toLowerCase()),
          St = tt.indexOf(rt); - 1 !== St && Bt[tt === rt ? 0 : 0 === St || " " === tt[St - 1] ? 1 : 2].push(kt)
      }
      return Bt
    }

    function dt(tt, rt) {
      if ("" === rt) {
        const rt = "items" === tt ? (0, kt.c)() : St.h;
        return {
          shown: "items" === tt ? rt.slice(0, gt) : rt,
          total: rt.length
        }
      }
      const Bt = Dt((0, kt.c)(), rt),
        Nt = Dt(St.h, rt),
        Lt = [];
      let Yt = gt;
      for (let kt = 0; kt < Bt.length; kt++) {
        const tt = Bt[kt].slice(0, Yt);
        Yt -= tt.length, Lt.push(...Nt[kt], ...tt)
      }
      return {
        shown: Lt,
        total: Bt.flat().length + Nt.flat().length
      }
    }

    function xt(tt) {
      return Yt(tt).split(" ").map((tt => tt.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const nt = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function Ut(tt) {
      const rt = new Map;
      for (const Bt of tt) {
        const tt = xt(Bt).join(" ");
        rt.has(tt) || rt.set(tt, Bt)
      }
      return rt
    }
    let Mt = null;

    function it() {
      return Mt ??= {
        items: Ut((0, kt.c)()),
        symbols: Ut(St.h.filter((tt => nt.has(tt))))
      }, Mt
    }

    function Wt(tt, rt) {
      for (let Bt = tt.length; Bt > 0; Bt--)
        for (let kt = tt.length - Bt; kt >= 0; kt--) {
          const St = tt.slice(kt, kt + Bt),
            gt = St[Bt - 1];
          for (const tt of new Set([(0, Nt.o)(gt), gt])) {
            const Bt = rt.get([...St.slice(0, -1), tt].join(" "));
            if (void 0 !== Bt) return Bt
          }
        }
    }

    function ft(tt) {
      var rt, Bt;
      const {
        items: kt,
        symbols: St
      } = it(), Nt = xt(tt);
      return null !== (rt = null !== (Bt = Wt(Nt, kt)) && void 0 !== Bt ? Bt : Wt(Nt, St)) && void 0 !== rt ? rt : null
    }
  },
  10148: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      g: () => it,
      i: () => St,
      k: () => xt,
      m: () => Nt,
      n: () => dt,
      p: () => Lt,
      t: () => gt,
      x: () => Yt,
      z: () => Ut
    });
    var kt = Bt(9968);

    function St(tt, rt) {
      const Bt = [];
      return "disabled" === tt.status ? Bt.push(tt.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === tt.status || "pendingReview" === tt.status && !rt) && Bt.push(tt.status), null === tt.draft || null === tt.live || rt ? Nt(tt) && Bt.push("changeRejected") : Bt.push("changePending"), Bt
    }

    function Nt(tt) {
      return ("approved" === tt.status || "disabled" === tt.status) && null !== tt.rejectionReason
    }

    function gt(tt) {
      return null !== tt.rejectionReason
    }

    function Lt(tt) {
      return "disabled" === tt.status && !tt.disabledByDeveloper
    }

    function Yt(tt) {
      return "disabled" === tt.status && tt.disabledByDeveloper
    }

    function Dt(tt, rt) {
      return rt ? Yt(tt) : Lt(tt)
    }

    function dt(tt, rt) {
      return "approved" === tt.status || Dt(tt, rt) || rt && Lt(tt)
    }

    function xt(tt) {
      return (0, kt.c)(tt) || dt(tt, !0)
    }
    const nt = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function Ut(tt) {
      return [...tt].sort(((tt, rt) => {
        const Bt = gt(tt) ? 0 : 1,
          St = gt(rt) ? 0 : 1,
          Nt = (0, kt.c)(tt) ? 0 : 1,
          Lt = (0, kt.c)(rt) ? 0 : 1;
        return Bt - St || nt[tt.status] - nt[rt.status] || Nt - Lt || (tt.sku < rt.sku ? -1 : tt.sku > rt.sku ? 1 : 0)
      }))
    }
    const Mt = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function it(tt, rt) {
      return Mt.filter((Bt => tt[Bt] !== rt[Bt]))
    }
  },
  9957: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Kt,
      D: () => Zt,
      E: () => ft,
      H: () => Mt,
      c: () => dt,
      g: () => it,
      i: () => nt,
      l: () => Ut,
      o: () => Wt,
      r: () => xt,
      v: () => Dt,
      x: () => Yt
    });
    var kt = Bt(69),
      St = Bt(1960),
      Nt = Bt(1366),
      gt = Bt(9746),
      Lt = Bt(9959);
    async function Yt(tt, rt) {
      return await St.e.makeSocialApiRequest("/social/creator-products/upsert", tt, rt)
    }
    async function Dt(tt, rt) {
      return await St.e.makeSocialApiRequest("/social/creator-products/set-enabled", tt, rt)
    }
    async function dt(tt, rt) {
      return await St.e.makeSocialApiRequest("/social/creator-products/delete", tt, rt)
    }
    async function xt(tt, rt) {
      return await St.e.makeSocialApiRequest("/social/creator-products/review", tt, rt)
    }
    async function nt(tt, rt) {
      const Bt = await St.e.makeSocialApiRequest("/social/creator-products/review-queue", tt, {
        cursor: rt
      }, {
        retries: 2
      });
      if ("ok" !== Bt.outcome) throw new Error(`Creator product review queue answered ${Bt.outcome}`);
      return {
        items: Bt.items,
        cursor: Bt.cursor
      }
    }
    async function Ut(tt, rt, Bt) {
      const kt = await St.e.makeSocialApiRequest("/social/creator-products/on-sale", tt, void 0 === Bt ? {
        cursor: rt
      } : {
        cursor: rt,
        schematicId: Bt
      }, {
        retries: 2
      });
      if ("ok" !== kt.outcome) throw new Error(`Creator products on sale answered ${kt.outcome}`);
      return {
        items: kt.items,
        gamesWithMore: kt.gamesWithMore,
        cursor: kt.cursor
      }
    }

    function Mt(tt) {
      const {
        userContext: rt,
        isUserContextUpdating: Bt
      } = (0, Nt.e)();
      return (0, gt.c)((async () => {
        const Bt = await St.e.makeSocialApiRequest("/social/creator-sales/summary", rt, {
          schematicId: tt
        }, {
          retries: 2
        });
        if ("ok" !== Bt.outcome) throw new Error(`Creator sales summary answered ${Bt.outcome}`);
        return Bt.summary
      }), [rt, tt], !Bt, "Failed to load creator sales")
    }
    async function it(tt, rt, Bt) {
      const kt = await St.e.makeSocialApiRequest("/social/creator-sales/members", tt, {
        schematicId: rt,
        sku: Bt
      }, {
        retries: 2
      });
      if ("ok" !== kt.outcome) throw new Error(`Creator membership members answered ${kt.outcome}`);
      return kt.members
    }
    async function Wt(tt, rt, Bt, kt) {
      const Nt = await St.e.makeSocialApiRequest("/social/creator-sales/of-sku", tt, {
        schematicId: rt,
        sku: Bt,
        before: kt
      }, {
        retries: 2
      });
      if ("ok" !== Nt.outcome) throw new Error(`Creator sku sales answered ${Nt.outcome}`);
      return Nt.page
    }

    function ft(tt, rt) {
      const {
        userContext: Bt,
        isUserContextUpdating: kt
      } = (0, Nt.e)();
      return (0, gt.c)((async () => {
        const rt = await St.e.makeSocialApiRequest("/social/creator-payout/progress", Bt, void 0 === tt ? {} : {
          ownerDbId: tt
        }, {
          retries: 2
        });
        if ("ok" !== rt.outcome) throw new Error(`Creator payout progress answered ${rt.outcome}`);
        return rt.progress
      }), [Bt, tt], rt && !kt, "Failed to load creator payout progress")
    }

    function Kt(tt) {
      const {
        userContext: rt,
        isUserContextUpdating: Bt
      } = (0, Nt.e)(), [Yt, Dt] = (0, gt.e)((async () => await async function(tt, rt) {
        const Bt = await St.e.makeSocialApiRequest("/social/creator-products/list", tt, {
          schematicId: rt
        }, {
          retries: 2
        });
        if ("ok" !== Bt.outcome) throw new Error(`Creator products answered ${Bt.outcome}`);
        return {
          schematicId: rt,
          ownerDbId: Bt.ownerDbId,
          products: Bt.products
        }
      }(rt, tt)), [rt, tt], !Bt, "Failed to load creator products", {
        keepOnReload: rt => rt.schematicId === tt
      });
      return {
        state: Yt,
        onProduct: (0, kt.useCallback)((tt => {
          Dt((rt => ({
            ...rt,
            products: (0, Lt.d)(rt.products, tt)
          })))
        }), [Dt]),
        onDeleted: (0, kt.useCallback)((tt => {
          Dt((rt => {
            const Bt = rt.products.filter((rt => rt.sku !== tt.sku));
            return {
              ...rt,
              products: Bt
            }
          }))
        }), [Dt])
      }
    }

    function Zt(tt, rt) {
      const {
        userContext: Bt,
        isUserContextUpdating: Yt
      } = (0, Nt.e)(), [Dt, dt] = (0, gt.e)((async () => await async function(tt, rt) {
        const Bt = await St.e.makeSocialApiRequest("/social/creator-products/games", tt, void 0 === rt ? {} : {
          ownerDbId: rt
        }, {
          retries: 2
        });
        if ("ok" !== Bt.outcome) throw new Error(`Creator product games answered ${Bt.outcome}`);
        return Bt.games
      }(Bt, tt)), [Bt, tt], rt && !Yt, "Failed to load creator products");
      return {
        state: Dt,
        onProduct: (0, kt.useCallback)((tt => {
          dt((rt => rt.map((rt => rt.schematicId !== tt.schematicId ? rt : {
            ...rt,
            products: (0, Lt.d)(rt.products, tt)
          }))))
        }), [dt])
      }
    }
  },
  10198: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(1452);

    function St(tt, rt) {
      const Bt = new Date(rt).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, kt.e)(tt, "creatorPayout:salesTitle", rt, {
        day: "numeric",
        month: "short",
        year: Bt,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10157: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      f: () => Nt,
      h: () => Lt
    });
    var kt = Bt(1289),
      St = Bt(2002);

    function Nt(tt) {
      return (0, St.p)((0, kt.e)(tt), "monetise")
    }

    function gt(tt) {
      return `${St.s.monetise}/${encodeURIComponent(tt)}`
    }
    const Lt = "/docs/how-to-monetise-your-game"
  },
  10179: (tt, rt, Bt) => {
    function kt(tt, rt, Bt, kt) {
      return Bt && kt ? tt("creatorPayout:buyerYou") : null !== rt && void 0 !== rt ? rt : tt("creatorPayout:buyerDeleted")
    }
    Bt.d(rt, {
      c: () => kt
    })
  },
  8113: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    var kt = Bt(69);
    let St = null;

    function Nt() {
      const [tt, rt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        let tt = !1;
        return St ??= Promise.all([Bt.e(101), Bt.e(103), Bt.e(102), Bt.e(104), Bt.e(100), Bt.e(39), Bt.e(179)]).then((() => Bt(43054))), St.then((Bt => {
          tt || rt(Bt)
        }), (tt => {
          console.error("Could not load the default textures", tt), St = null
        })), () => {
          tt = !0
        }
      }), []), tt
    }
  },
  9987: (tt, rt, Bt) => {
    function kt(tt) {
      let rt = Nt[tt];
      const Bt = tt.split(" ");
      if (Bt.splice(Bt.length - 2, 2), Bt.length > 0) {
        const tt = Bt.join(" "),
          kt = St[tt];
        kt && (rt = kt)
      }
      return rt
    }
    Bt.d(rt, {
      e: () => Nt,
      g: () => kt
    });
    const St = {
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
      Nt = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10144: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = {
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
  9982: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Wt,
      d: () => ft,
      g: () => Mt,
      i: () => xt,
      m: () => nt
    });
    var kt = Bt(9985),
      St = Bt(9991),
      Nt = Bt(9987),
      gt = Bt(147);
    const Lt = new Set(["Air", "Unloaded", "temp"]),
      Yt = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Dt = new Set(kt.h);

    function dt(tt) {
      var rt;
      return !Lt.has(tt) && !Yt.test(tt) && (null === (rt = (0, gt.c)(St.f, tt)) || void 0 === rt ? void 0 : rt.name) === tt
    }

    function xt(tt) {
      return Dt.has(tt)
    }

    function nt(tt) {
      return dt(tt) || xt(tt)
    }
    const Ut = ["SuperGem", "MemberCore"];

    function Mt(tt) {
      return Ut.includes(tt)
    }
    let it = null;

    function Wt() {
      return null === it && (St.d.finish(), it = Object.keys(St.f).filter(dt).sort(((tt, rt) => Number(void 0 === St.f[tt].type) - Number(void 0 === St.f[rt].type)))), it
    }

    function ft(tt) {
      var rt, Bt;
      return ("GrayscaleArmour" === (null === (rt = (0, gt.c)(St.f, tt)) || void 0 === rt ? void 0 : rt.type) || Object.hasOwn(Nt.e, tt)) && null !== (Bt = (0, Nt.g)(tt)) && void 0 !== Bt ? Bt : null
    }
  },
  9968: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Ut,
      c: () => nt,
      g: () => Lt,
      j: () => xt,
      k: () => Dt,
      o: () => dt,
      q: () => gt,
      t: () => Yt,
      u: () => kt,
      w: () => Mt,
      x: () => Nt
    });
    const kt = 32,
      St = new RegExp(`^[a-z0-9_]{1,${kt}}$`);

    function Nt(tt) {
      return "string" === typeof tt && St.test(tt)
    }
    const gt = 40,
      Lt = 200,
      Yt = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      Dt = {
        product: 30,
        membership: 5
      },
      dt = 100,
      xt = 20;

    function nt(tt) {
      return void 0 !== tt.draft && null !== tt.draft && "rejected" !== tt.status
    }

    function Ut(tt) {
      return void 0 === tt.live || null === tt.live
    }
    const Mt = 50
  },
  9985: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      h: () => St
    });
    const kt = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      St = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10115: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      e: () => Nt
    });
    var kt = Bt(10033);
    const St = "Air",
      Nt = Object.freeze(new kt.d(St, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9944: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);