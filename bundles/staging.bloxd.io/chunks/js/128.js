export const id = 128;
export const ids = [128];
export const modules = {
  10321: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw
    });
    var sw = xw(66),
      Kw = xw(1567),
      ow = xw(2059),
      vw = xw(1904),
      Ow = xw(2053),
      Ww = xw(8686),
      Sw = xw(1473),
      Cw = xw(7955),
      Hw = xw(1446);

    function bw(ww) {
      let {
        close: dw,
        mode: xw
      } = ww;
      const {
        t: bw,
        selectedLanguage: mw
      } = (0, Kw.I)(), {
        userContext: Dw
      } = (0, Sw.b)(), [Yw, tw] = (0, sw.useState)(null), [Mw, nw] = (0, sw.useState)(0), [Vw, Iw] = (0, sw.useState)(null), [Nw, Pw] = (0, sw.useState)(!1), [yw, Ew] = (0, sw.useState)(null), fw = "ok" === (null === Yw || void 0 === Yw ? void 0 : Yw.outcome) ? Yw.agreement.version : null, Jw = null !== fw && fw === Vw, pw = "read" !== xw.kind || null !== fw && fw !== xw.accepted.version ? null : xw.accepted, Tw = (0, sw.useCallback)((() => {
        Iw(fw)
      }), [fw]), Uw = () => {
        nw((ww => ww + 1))
      }, iw = "refused" === (null === yw || void 0 === yw ? void 0 : yw.kind) ? "ok" === (null === Yw || void 0 === Yw ? void 0 : Yw.outcome) && (Yw.agreement.version === yw.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : yw && "creatorMonetise:acceptFailed";
      (0, sw.useEffect)((() => {
        let ww = !0;
        return tw(null), Cw.f.load(Dw).then((dw => {
          ww && tw(dw)
        })).catch((() => {
          ww && tw({
            outcome: "failed"
          })
        })), () => {
          ww = !1
        }
      }), [Dw, Mw]);
      return (0, Hw.jsxs)(vw.f, {
        close: dw,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: pw ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: pw ? {
          subtitle: {
            date: (0, Kw.h)(mw.code, "creatorMonetise:agreementAcceptedOn", pw.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== pw,
        confirm: pw ? void 0 : {
          text: Jw ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !Jw || Nw,
          loading: Nw,
          onClick: () => {
            "ok" === (null === Yw || void 0 === Yw ? void 0 : Yw.outcome) && (Pw(!0), Ew(null), (0, Cw.b)(Dw, Yw.agreement.version).then((ww => {
              if ("accepted" === ww.outcome) {
                var sw;
                if ("accept" === xw.kind) null === (sw = xw.onAccepted) || void 0 === sw || sw.call(xw);
                dw()
              } else "refused" === ww.outcome ? (Ew({
                kind: "refused",
                version: Yw.agreement.version
              }), Pw(!1), Uw()) : (Ew({
                kind: "failed"
              }), Pw(!1));
              "failed" !== ww.outcome && Cw.k.answered(Dw, ww.status)
            })).catch((ww => {
              console.error("Failed to accept the creator agreement", ww), Ew({
                kind: "failed"
              }), Pw(!1)
            })))
          }
        },
        cancel: pw ? void 0 : {
          text: "general:cancel",
          onClick: dw
        },
        footer: iw && (0, Hw.jsx)("div", {
          className: "CreatorAgreementError",
          children: bw(iw)
        }),
        children: ["ok" === (null === Yw || void 0 === Yw ? void 0 : Yw.outcome) && (0, Hw.jsx)(Ww.d, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: Tw,
          children: Yw.agreement.sections.map((ww => {
            let {
              title: dw,
              paragraphs: xw
            } = ww;
            return (0, Hw.jsxs)("section", {
              children: [(0, Hw.jsx)("h3", {
                children: dw
              }), xw.map(((ww, dw) => (0, Hw.jsx)("p", {
                children: ww
              }, dw)))]
            }, dw)
          }))
        }), "ok" !== (null === Yw || void 0 === Yw ? void 0 : Yw.outcome) && (0, Hw.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === Yw && (0, Hw.jsx)(ow.b, {}), "refused" === (null === Yw || void 0 === Yw ? void 0 : Yw.outcome) && bw("creatorMonetise:acceptRefused"), "failed" === (null === Yw || void 0 === Yw ? void 0 : Yw.outcome) && (0, Hw.jsxs)(Hw.Fragment, {
            children: [bw("creatorMonetise:agreementFailed"), (0, Hw.jsx)(Ow.f, {
              padDefaultFocus: !0,
              onClick: Uw,
              children: bw("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  10324: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow
    });
    xw(10286);
    var sw = xw(1567),
      Kw = xw(10332),
      ow = xw(1446);

    function vw(ww, dw, xw) {
      return "deletionPending" === xw.reason ? ww("creatorMonetise:heldDeletionPending") : null === xw.until ? ww("creatorMonetise:heldBanned") : ww("creatorMonetise:heldBannedUntil", {
        date: (0, sw.h)(dw, "creatorMonetise:heldBannedUntil", xw.until, {
          dateStyle: "medium"
        })
      })
    }

    function Ow(ww) {
      let {
        status: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: Ow
      } = (0, sw.I)();
      return null === dw.revokedAt && null !== dw.hold ? (0, ow.jsx)("div", {
        className: "StudioPageMessage",
        children: vw(xw, Ow.code, dw.hold)
      }) : (null === dw.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", dw.dbId), (0, ow.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, ow.jsx)(Kw.c, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10580: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww
    });
    var sw = xw(66),
      Kw = xw(10369),
      ow = xw(1943),
      vw = xw(3013),
      Ow = xw(1446);
    const Ww = (0, sw.memo)((function(ww) {
      var dw;
      let {
        name: xw,
        assets: Ww
      } = ww;
      const Sw = (0, Kw.o)(xw),
        Cw = Sw ? null : null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.getItemIconUrl(xw)) && void 0 !== dw ? dw : null,
        Hw = (0, Kw.i)(xw),
        [bw, mw] = (0, sw.useState)(null),
        Dw = null !== Cw && Cw !== bw ? Cw : null,
        Yw = () => {
          console.warn(`Creator product icon: could not load ${xw}'s texture`), mw(Dw)
        };
      return (0, Ow.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [Sw && (0, Ow.jsx)(ow.b, {
          name: xw
        }), null !== Dw && null !== Hw && (0, Ow.jsx)(vw.e, {
          url: Dw,
          colour: `rgb(${Hw.join(", ")})`,
          alt: "",
          onError: Yw
        }), null !== Dw && null === Hw && (0, Ow.jsx)("img", {
          src: Dw,
          alt: "",
          loading: "lazy",
          onError: Yw
        })]
      })
    }))
  },
  10559: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      g: () => vw
    });
    var sw = xw(4943),
      Kw = xw(1446);

    function ow(ww) {
      let {
        kind: dw
      } = ww;
      return "product" === dw ? (0, Kw.jsx)(sw.m, {}) : (0, Kw.jsx)(sw.g, {})
    }

    function vw(ww) {
      let {
        kind: dw,
        price: xw
      } = ww;
      return (0, Kw.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, Kw.jsx)(ow, {
          kind: dw
        }), xw.toLocaleString()]
      })
    }
  },
  10552: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Gw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(10352),
      Ow = xw(1567),
      Ww = xw(1943),
      Sw = xw(1649),
      Cw = xw(2053),
      Hw = xw(1473),
      bw = xw(161),
      mw = xw(2073),
      Dw = xw(2059),
      Yw = xw(1904),
      tw = xw(4006),
      Mw = xw(8686),
      nw = xw(10121),
      Vw = xw(10559),
      Iw = xw(10336),
      Nw = xw(10563),
      Pw = xw(1446);

    function yw(ww, dw) {
      const xw = Math.floor((Date.now() - dw) / bw.h);
      return xw < 1 ? ww("creatorMonetise:memberJoinedToday") : ww(1 === xw ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: xw
      })
    }
    const Ew = (0, ow.memo)((function(ww) {
      let {
        member: dw,
        isOwn: xw
      } = ww;
      const {
        t: sw
      } = (0, Ow.I)(), {
        memberSince: Kw,
        cores: ow,
        renews: vw
      } = dw;
      return (0, Pw.jsxs)(Sw.e, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, Pw.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, Pw.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, Nw.e)(sw, dw.name, dw.isCreator, xw)
          }), (0, Pw.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, Pw.jsx)("span", {
              children: yw(sw, Kw)
            }), (0, Pw.jsx)(Vw.g, {
              kind: "membership",
              price: ow
            })]
          })]
        }), null !== vw && (0, Pw.jsx)("span", {
          className: vw ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: sw(vw ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function fw(ww) {
      let {
        close: dw,
        membershipName: xw,
        isOwn: sw,
        firstLoad: Kw,
        load: vw
      } = ww;
      const {
        t: Ww
      } = (0, Ow.I)(), [Sw, Hw] = (0, ow.useState)(0), bw = (0, nw.e)((() => 0 === Sw ? Kw : vw()), [Sw], !0, "Failed to load a membership's members"), mw = "loaded" === bw.status && bw.data.length > 0 ? bw.data : null;
      return (0, Pw.jsxs)(Yw.f, {
        close: dw,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: xw
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== mw && (0, Pw.jsx)(Mw.d, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, Pw.jsx)(tw.d, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [mw],
            children: mw.map(((ww, dw) => (0, Pw.jsx)(Ew, {
              member: ww,
              isOwn: sw
            }, dw)))
          })
        }), null === mw && (0, Pw.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === bw.status && (0, Pw.jsx)(Dw.b, {}), "loaded" === bw.status && Ww("creatorMonetise:membersNone"), "error" === bw.status && (0, Pw.jsxs)(Pw.Fragment, {
            children: [Ww("creatorMonetise:membersFailed"), (0, Pw.jsx)(Cw.f, {
              padDefaultFocus: !0,
              onClick: () => {
                Hw((ww => ww + 1))
              },
              children: Ww("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function Jw(ww) {
      var dw, xw;
      let {
        product: sw,
        label: Kw,
        isOwn: vw
      } = ww;
      const {
        userContext: Ow
      } = (0, Hw.b)(), [Ww, Sw] = (0, ow.useState)(null), {
        schematicId: Cw,
        sku: bw
      } = sw, Dw = (0, ow.useCallback)((() => (0, Iw.t)(Ow, Cw, bw)), [Ow, Cw, bw]), Yw = (0, ow.useCallback)((() => {
        Sw(null)
      }), []);
      return (0, Pw.jsxs)(Pw.Fragment, {
        children: [(0, Pw.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, mw.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: bw
          }),
          onClick: () => {
            const ww = Dw();
            ww.catch((() => {})), Sw(ww)
          },
          children: Kw
        }), null !== Ww && (0, Pw.jsx)(fw, {
          close: Yw,
          membershipName: null !== (dw = null === (xw = sw.live) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : bw,
          isOwn: vw,
          firstLoad: Ww,
          load: Dw
        })]
      })
    }
    var pw = xw(10567),
      Tw = xw(10580),
      Uw = xw(10587),
      iw = xw(10603),
      aw = xw(10574),
      Aw = xw(10279);

    function jw(ww) {
      let {
        product: dw,
        write: xw
      } = ww;
      const {
        t: sw
      } = (0, Ow.I)(), {
        userContext: Kw
      } = (0, Hw.b)(), {
        busy: ow,
        asking: vw,
        act: Sw,
        ask: bw
      } = xw;
      return (0, Pw.jsxs)(Cw.S, {
        disabled: ow || vw,
        padDestructive: !0,
        onClick: () => {
          bw((0, aw.j)(dw), (ww => {
            ww && Sw((0, aw.q)(Kw, dw))
          }))
        },
        children: [(0, Pw.jsx)(Ww.b, {
          name: "trash-can"
        }), sw("general:delete")]
      })
    }

    function hw(ww) {
      let {
        product: dw,
        draft: xw,
        write: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ow.I)(), {
        userContext: ow
      } = (0, Hw.b)(), {
        busy: vw,
        asking: Sw,
        act: bw
      } = sw;
      return (0, Pw.jsxs)(Cw.Y, {
        disabled: vw || Sw,
        onClick: () => {
          bw((0, aw.x)(ow, dw, xw))
        },
        children: [(0, Pw.jsx)(Ww.b, {
          name: "rotate-right"
        }), Kw("creatorMonetise:resubmit")]
      })
    }

    function qw(ww) {
      let {
        product: dw,
        write: xw,
        onEdit: sw
      } = ww;
      const {
        t: ow
      } = (0, Ow.I)(), Sw = (0, Aw.o)(), Hw = "rejected" === dw.status ? dw.draft : null;
      return (0, Pw.jsxs)("div", {
        className: Kw()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== Hw
        }),
        children: [(0, vw.c)(dw) && (0, Pw.jsx)(jw, {
          product: dw,
          write: xw
        }), null !== Hw && (0, Pw.jsx)(hw, {
          product: dw,
          draft: Hw,
          write: xw
        }), (0, Pw.jsxs)(Cw.Y, {
          disabled: Sw,
          onClick: () => {
            sw(dw.sku)
          },
          children: [(0, Pw.jsx)(Ww.b, {
            name: "pen"
          }), ow("general:edit")]
        })]
      })
    }
    var uw = xw(10544);

    function rw(ww) {
      var dw;
      let {
        listing: xw,
        sku: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ow.I)();
      return (0, Pw.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, Pw.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (dw = null === xw || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : sw
        }), null !== xw && "" !== xw.description && (0, Pw.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: xw.description
        }), (0, Pw.jsx)("div", {
          className: "CreatorProductRowSku",
          children: Kw("creatorMonetise:skuShort", {
            sku: sw
          })
        })]
      })
    }

    function lw(ww) {
      let {
        field: dw,
        kind: xw,
        draft: sw,
        assets: Kw
      } = ww;
      const {
        t: ow
      } = (0, Ow.I)();
      switch (dw) {
        case "name":
          return (0, Pw.jsx)(Pw.Fragment, {
            children: sw.name
          });
        case "description":
          return (0, Pw.jsx)(Pw.Fragment, {
            children: "" === sw.description ? ow("creatorMonetise:devNoDescription") : sw.description
          });
        case "icon":
          return (0, Pw.jsx)(Tw.e, {
            name: sw.icon,
            assets: Kw
          });
        case "price":
          return (0, Pw.jsx)(Vw.g, {
            kind: xw,
            price: sw.price
          })
      }
    }

    function kw(ww) {
      let {
        kind: dw,
        live: xw,
        draft: sw,
        assets: Kw
      } = ww;
      const {
        t: vw
      } = (0, Ow.I)();
      return (0, Pw.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, uw.i)(xw, sw).map((ww => (0, Pw.jsxs)(ow.Fragment, {
          children: [(0, Pw.jsx)("dt", {
            children: vw(`creatorMonetise:devNew_${ww}`)
          }), (0, Pw.jsx)("dd", {
            children: (0, Pw.jsx)(lw, {
              field: ww,
              kind: dw,
              draft: sw,
              assets: Kw
            })
          })]
        }, ww)))
      })
    }

    function Qw(ww) {
      let {
        product: dw,
        assets: xw,
        write: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ow.I)(), {
        userContext: ow
      } = (0, Hw.b)(), {
        busy: Sw,
        asking: bw,
        act: mw,
        ask: Dw
      } = sw;
      return (0, vw.j)(dw) ? (0, Pw.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== dw.draft && null !== dw.live && (0, Pw.jsx)(kw, {
          kind: dw.kind,
          live: dw.live,
          draft: dw.draft,
          assets: xw
        }), (0, Pw.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, Pw.jsxs)(Cw.m, {
            loading: Sw,
            disabled: bw,
            onClick: () => {
              mw((0, aw.y)(ow, dw, "approve"))
            },
            children: [(0, Pw.jsx)(Ww.b, {
              name: "check"
            }), Kw("creatorMonetise:approve")]
          }), (0, Pw.jsxs)(Cw.P, {
            disabled: Sw || bw,
            onClick: () => {
              Dw((0, aw.g)(dw), (ww => {
                null !== ww && mw((0, aw.y)(ow, dw, "reject", ww))
              }))
            },
            children: [(0, Pw.jsx)(Ww.b, {
              name: "xmark"
            }), Kw("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function Rw(ww, dw, xw, sw) {
      return !dw || sw || xw && !ww.disabledByDeveloper ? xw && (0, uw.e)(ww, !1) ? "owner" : null : "developer"
    }

    function zw(ww) {
      let {
        product: dw,
        seller: xw,
        write: sw
      } = ww;
      const {
        userContext: Kw
      } = (0, Hw.b)(), {
        busy: ow,
        asking: vw,
        act: Ow,
        ask: Ww
      } = sw;
      return null === xw ? null : (0, Pw.jsx)(pw.d, {
        product: dw,
        disabled: ow || vw,
        asDeveloper: "developer" === xw,
        askStop: () => {
          Ww((0, aw.n)(dw), (ww => {
            ww && Ow((0, aw.z)(Kw, dw, !1))
          }))
        },
        act: Ow
      })
    }

    function ew(ww) {
      let {
        product: dw,
        count: xw,
        isOwn: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ow.I)();
      if (null === dw.live) return null;
      if ("product" === dw.kind) return (0, Pw.jsx)(Uw.i, {
        schematicId: dw.schematicId,
        sku: dw.sku,
        name: dw.live.name,
        count: xw,
        isOwn: sw
      });
      if (null === xw) return null;
      const ow = Kw(1 === xw ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: xw
      });
      return 0 === xw ? (0, Pw.jsx)("span", {
        className: "CreatorProductRowCount",
        children: ow
      }) : (0, Pw.jsx)(Jw, {
        product: dw,
        label: ow,
        isOwn: sw
      })
    }
    const Gw = (0, ow.memo)((function(ww) {
      var dw;
      let {
        product: xw,
        count: sw,
        assets: Ow,
        isDeveloper: Ww,
        onEdit: Cw,
        onProduct: Hw,
        onDeleted: bw,
        inReviewQueue: mw = !1
      } = ww;
      const Dw = (0, Aw.o)(),
        Yw = function(ww, dw) {
          const [xw, sw] = (0, ow.useState)(!1), [Kw, vw] = (0, ow.useState)(!1);
          return {
            busy: xw,
            asking: Kw,
            act: xw => {
              sw(!0), xw.then((xw => {
                if (sw(!1), "deleted" in xw) return void dw(xw.deleted);
                const {
                  product: Kw,
                  problemKey: ow
                } = xw;
                null !== Kw && ww(Kw), null !== ow && (0, aw.e)(ow)
              }))
            },
            ask: (ww, dw) => {
              vw(!0), ww.then((ww => {
                vw(!1), dw(ww)
              }))
            }
          }
        }(Hw, bw),
        tw = void 0 !== Cw,
        Mw = null !== (dw = xw.live) && void 0 !== dw ? dw : xw.draft;
      return (0, Pw.jsxs)(Sw.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: Kw()("CreatorProductRow", {
          CreatorProductRowReviewing: Ww && (0, vw.j)(xw)
        }),
        children: [(0, Pw.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== Mw && (0, Pw.jsx)(Tw.e, {
            name: Mw.icon,
            assets: Ow
          }), (0, Pw.jsx)(rw, {
            listing: Mw,
            sku: xw.sku
          }), (0, Pw.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, Pw.jsx)(ew, {
              product: xw,
              count: sw,
              isOwn: tw
            }), null !== Mw && (0, Pw.jsx)(Vw.g, {
              kind: xw.kind,
              price: Mw.price
            }), (0, Pw.jsx)(iw.d, {
              product: xw,
              inReviewQueue: mw
            }), (0, Pw.jsx)(zw, {
              product: xw,
              seller: Rw(xw, Ww, tw, mw),
              write: Yw
            })]
          }), void 0 !== Cw && (0, Pw.jsx)(qw, {
            product: xw,
            write: Dw ? {
              ...Yw,
              busy: !0
            } : Yw,
            onEdit: Dw ? () => {} : Cw
          })]
        }), (0, Pw.jsx)(iw.f, {
          product: xw
        }), Ww && (0, Pw.jsx)(Qw, {
          product: xw,
          assets: Ow,
          write: Yw
        })]
      })
    }))
  },
  10567: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      f: () => mw
    });
    var sw = xw(1567),
      Kw = xw(1904),
      ow = xw(2053),
      vw = xw(1473),
      Ow = xw(10574),
      Ww = xw(10544),
      Sw = xw(10279),
      Cw = xw(1446);

    function Hw(ww) {
      let {
        product: dw,
        disabled: xw,
        act: Kw
      } = ww;
      const {
        t: Ww
      } = (0, sw.I)(), {
        userContext: Hw
      } = (0, vw.b)(), bw = (0, Sw.o)();
      return (0, Cw.jsx)(ow.f, {
        disabled: xw || bw,
        onClick: bw ? void 0 : () => {
          Kw((0, Ow.z)(Hw, dw, !0))
        },
        children: Ww("creatorMonetise:sellAgain")
      })
    }

    function bw(ww) {
      let {
        product: dw,
        disabled: xw,
        asDeveloper: Kw,
        askStop: Sw,
        act: bw
      } = ww;
      const {
        t: mw
      } = (0, sw.I)(), {
        userContext: Dw
      } = (0, vw.b)();
      return (0, Ww.u)(dw, Kw) ? (0, Cw.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === dw.status && (0, Cw.jsx)(ow.S, {
          disabled: xw,
          padDestructive: !0,
          onClick: Sw,
          children: mw("creatorMonetise:stop")
        }), (0, Ww.e)(dw, Kw) && (0, Cw.jsx)(Hw, {
          product: dw,
          disabled: xw,
          act: bw
        }), Kw && (0, Ww.v)(dw) && (0, Cw.jsx)(ow.S, {
          disabled: xw,
          padDestructive: !0,
          onClick: () => {
            bw((0, Ow.z)(Dw, dw, !1))
          },
          children: mw("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function mw(ww) {
      let {
        product: dw,
        saving: xw,
        answer: sw,
        act: ow,
        onKeep: Ww
      } = ww;
      const {
        userContext: Sw
      } = (0, vw.b)(), {
        confirmText: Hw,
        cancelText: bw,
        ...mw
      } = (0, Ow.t)(dw, !1);
      return (0, Cw.jsx)(Kw.f, {
        close: Ww,
        disablePressBackgroundToClose: xw,
        className: "CreatorProductEditorStop",
        ...mw,
        confirm: {
          text: Hw,
          loading: xw,
          onClick: () => {
            ow((0, Ow.z)(Sw, dw, !1))
          }
        },
        cancel: {
          text: bw,
          disabled: xw,
          onClick: Ww
        },
        footer: sw
      })
    }
  },
  10587: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Tw,
      i: () => pw
    });
    xw(10286);
    var sw = xw(66),
      Kw = xw(2073),
      ow = xw(1567),
      vw = xw(1412),
      Ow = xw.n(vw),
      Ww = xw(10352),
      Sw = xw(1943),
      Cw = xw(2059),
      Hw = xw(1904),
      bw = xw(4943),
      mw = xw(1649),
      Dw = xw(2053),
      Yw = xw(1473),
      tw = xw(10121),
      Mw = xw(10547),
      nw = xw(10336),
      Vw = xw(10594),
      Iw = xw(10563),
      Nw = xw(1446);
    const Pw = (0, sw.memo)((function(ww) {
      let {
        sale: {
          title: dw,
          purchase: xw,
          priceSuperGems: sw,
          undone: Kw
        },
        isOwn: vw
      } = ww;
      const {
        t: Ww,
        selectedLanguage: Sw
      } = (0, ow.I)(), Cw = (0, Iw.e)(Ww, xw.buyerName, xw.byCreator, vw);
      return (0, Nw.jsxs)(mw.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, Nw.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, Nw.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: null !== dw && void 0 !== dw ? dw : Cw
          }), (0, Nw.jsxs)("span", {
            className: "CreatorPayoutLineWhere",
            children: [void 0 !== dw && (0, Nw.jsx)("span", {
              className: "CreatorPayoutLineWho",
              children: (0, Nw.jsx)("span", {
                className: "CreatorPayoutLineBuyer",
                children: Cw
              })
            }), (0, Nw.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, Vw.e)(Sw.code, xw.at)
            })]
          })]
        }), (0, Nw.jsxs)("span", {
          className: Ow()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== Kw
          }),
          children: [(0, Nw.jsx)(bw.m, {}), sw.toLocaleString(), null !== Kw && (0, Nw.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: Ww(`creatorPayout:reason_${Kw}`)
          })]
        })]
      })
    }));

    function yw(ww) {
      var dw;
      let {
        name: xw,
        isOwn: Kw,
        getPage: vw,
        close: Ow
      } = ww;
      const {
        t: bw
      } = (0, ow.I)(), {
        isUserContextUpdating: mw
      } = (0, Yw.b)(), [Mw, nw] = (0, sw.useState)(0), [Vw, Iw] = (0, tw.i)((async () => await vw(null)), [vw, Mw], !mw, "Failed to load a creator's sales"), [yw, Ew] = (0, sw.useState)(!1), [fw, Jw] = (0, sw.useState)(!1), pw = "loaded" === Vw.status ? Vw.data : null, Tw = null !== (dw = null === pw || void 0 === pw ? void 0 : pw.before) && void 0 !== dw ? dw : null;
      return (0, Nw.jsx)(Hw.f, {
        close: Ow,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: xw
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, Nw.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === Vw.status && (0, Nw.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, Nw.jsx)(Cw.b, {})
          }), "error" === Vw.status && (0, Nw.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [bw("creatorMonetise:salesOfFailed"), (0, Nw.jsx)(Dw.f, {
              onClick: () => {
                nw((ww => ww + 1))
              },
              children: bw("general:tryAgain")
            })]
          }), null !== pw && 0 === pw.sales.length && (0, Nw.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: bw("creatorMonetise:salesOfNone")
          }), void 0 !== (null === pw || void 0 === pw ? void 0 : pw.totals) && pw.sales.length > 0 && (0, Nw.jsx)("p", {
            className: "CreatorSkuSalesTotals",
            children: bw(pw.totals.undone > 0 ? "creatorMonetise:salesOfTotalUndone" : "creatorMonetise:rowSales", {
              count: pw.totals.sold,
              undone: pw.totals.undone
            })
          }), null !== pw && pw.sales.length > 0 && (0, Nw.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: pw.sales.map((ww => (0, Nw.jsx)(Pw, {
              sale: ww,
              isOwn: Kw
            }, ww.index)))
          }), null !== Tw && (0, Nw.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [fw && (0, Nw.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: bw("creatorMonetise:salesOfFailed")
            }), (0, Nw.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: yw,
              onClick: () => {
                var ww;
                ww = Tw, Ew(!0), Jw(!1), vw(ww).then((dw => {
                  Iw((xw => xw.before === ww ? {
                    ...xw,
                    sales: [...xw.sales, ...dw.sales],
                    before: dw.before
                  } : xw))
                })).catch((ww => {
                  console.error("Failed to load more of a creator's sales", ww), Jw(!0)
                })).finally((() => {
                  Ew(!1)
                }))
              },
              children: [bw("creatorPayout:showMore", {
                count: Math.min(Tw, Ww.G)
              }), (0, Nw.jsx)(Sw.b, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function Ew(ww) {
      let {
        schematicId: dw,
        sku: xw,
        name: Kw,
        isOwn: ow,
        close: vw
      } = ww;
      const {
        userContext: Ow
      } = (0, Yw.b)(), Ww = (0, sw.useCallback)((ww => (0, nw.D)(Ow, dw, xw, ww)), [Ow, dw, xw]);
      return (0, Nw.jsx)(yw, {
        name: Kw,
        isOwn: ow,
        getPage: Ww,
        close: vw
      })
    }

    function fw(ww) {
      let {
        schematicId: dw,
        name: xw,
        onSold: Kw,
        close: ow
      } = ww;
      const {
        userContext: vw
      } = (0, Yw.b)(), Ow = (0, sw.useCallback)((async ww => {
        const xw = await (0, nw.k)(vw, dw, ww);
        return null === ww && (Kw(xw.sold), (0, Mw.c)(vw, dw, xw.sold)), {
          sales: xw.sales.map((ww => {
            var dw;
            return {
              ...ww,
              title: null !== (dw = ww.productName) && void 0 !== dw ? dw : ww.sku
            }
          })),
          before: xw.before,
          totals: {
            sold: xw.sold,
            undone: xw.undone
          }
        }
      }), [vw, dw, Kw]);
      return (0, Nw.jsx)(yw, {
        name: xw,
        isOwn: !1,
        getPage: Ow,
        close: ow
      })
    }

    function Jw(ww) {
      let {
        count: dw,
        analyticsId: xw,
        renderPopup: vw
      } = ww;
      const {
        t: Ow
      } = (0, ow.I)(), [Ww, Sw] = (0, sw.useState)(!1);
      return (0, Nw.jsxs)(Nw.Fragment, {
        children: [null !== dw && (0, Nw.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Kw.getAnalyticsClickAttributes)({
            id: xw
          }),
          onClick: () => {
            Sw(!0)
          },
          children: Ow("creatorMonetise:rowSales", {
            count: dw
          })
        }), Ww && vw((() => {
          Sw(!1)
        }))]
      })
    }

    function pw(ww) {
      let {
        schematicId: dw,
        sku: xw,
        name: sw,
        count: Kw,
        isOwn: ow
      } = ww;
      return (0, Nw.jsx)(Jw, {
        count: Kw,
        analyticsId: "studio_monetise.product_sales",
        renderPopup: ww => (0, Nw.jsx)(Ew, {
          schematicId: dw,
          sku: xw,
          name: sw,
          isOwn: ow,
          close: ww
        })
      })
    }

    function Tw(ww) {
      let {
        schematicId: dw,
        name: xw,
        count: Kw
      } = ww;
      const [ow, vw] = (0, sw.useState)(Kw);
      return (0, sw.useEffect)((() => {
        vw(Kw)
      }), [Kw]), (0, Nw.jsx)(Jw, {
        count: ow,
        analyticsId: "studio_monetise.game_sales",
        renderPopup: ww => (0, Nw.jsx)(fw, {
          schematicId: dw,
          name: xw,
          onSold: vw,
          close: ww
        })
      })
    }
  },
  10603: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      f: () => Hw,
      i: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1567),
      vw = xw(10544),
      Ow = xw(10559),
      Ww = xw(10332),
      Sw = xw(1446);

    function Cw(ww) {
      let {
        product: dw,
        inReviewQueue: xw
      } = ww;
      const {
        t: sw
      } = (0, ow.I)();
      return (0, Sw.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, vw.l)(dw, xw).map((ww => (0, Sw.jsx)("span", {
          className: Kw()("CreatorProductBadge", `CreatorProductBadge_${ww}`),
          children: sw(`creatorMonetise:badge_${ww}`)
        }, ww)))
      })
    }

    function Hw(ww) {
      let {
        product: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)();
      return null === dw.rejectionReason ? null : (0, Sw.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === dw.rejectionReason ? xw("creatorMonetise:rejectedNoReason") : xw("creatorMonetise:rejectedBecause", {
          reason: dw.rejectionReason
        })
      })
    }

    function bw(ww) {
      let {
        product: dw,
        action: xw
      } = ww;
      const {
        t: sw
      } = (0, ow.I)(), Kw = function(ww) {
        return "approved" === ww.status ? null !== ww.draft ? null : (0, vw.s)(ww) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, vw.z)(ww) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === ww.status ? "creatorMonetise:statusLine_rejected" : "disabled" === ww.status ? "product" === ww.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === ww.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(dw), bw = (0, vw.z)(dw);
      return (0, Sw.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, Sw.jsx)(Cw, {
          product: dw,
          inReviewQueue: !1
        }), null !== Kw && (0, Sw.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [bw && (0, Sw.jsx)(Ww.c, {
            translationKey: Kw
          }), !bw && sw(Kw)]
        }), null !== dw.draft && null !== dw.live && (0, Sw.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [sw("creatorMonetise:sellingNow", {
            name: dw.live.name
          }), (0, Sw.jsx)(Ow.g, {
            kind: dw.kind,
            price: dw.live.price
          })]
        }), (0, Sw.jsx)(Hw, {
          product: dw
        }), xw]
      })
    }
  },
  10332: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww
    });
    xw(10286);
    var sw = xw(1567),
      Kw = xw(2467),
      ow = xw(10279),
      vw = xw(1446);
    const Ow = "help@bloxd.io";

    function Ww(ww) {
      let {
        translationKey: dw
      } = ww;
      const {
        t: xw
      } = (0, sw.I)(), Ww = (0, ow.o)(), [Sw, Cw] = (0, Kw.c)(xw, dw, "email");
      return (0, vw.jsxs)(vw.Fragment, {
        children: [Sw, Ww && (0, vw.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff",
          children: Ow
        }), !Ww && (0, vw.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${Ow}`,
          children: Ow
        }), Cw]
      })
    }
  },
  10547: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Hw,
      g: () => bw
    });
    var sw = xw(66),
      Kw = xw(10352),
      ow = xw(1473),
      vw = xw(10336);
    const Ow = 3e4,
      Ww = 3e5;

    function Sw(ww) {
      const dw = [];
      for (let xw = 0; xw < ww.length; xw += Kw.g) dw.push(ww.slice(xw, xw + Kw.g));
      return dw
    }
    const Cw = new WeakMap;
    async function Hw(ww, dw, xw) {
      var sw, Kw;
      const ow = Cw.get(ww),
        vw = await (null === ow || void 0 === ow || null === (sw = ow.get(dw)) || void 0 === sw ? void 0 : sw.answer);
      (null === vw || void 0 === vw || null === (Kw = vw.get(dw)) || void 0 === Kw ? void 0 : Kw.sold) !== xw && (null === ow || void 0 === ow || ow.delete(dw))
    }

    function bw(ww) {
      const {
        userContext: dw
      } = (0, ow.b)(), [xw, Kw] = (0, sw.useState)(new Map), [Hw, bw] = (0, sw.useState)(new Map), mw = ww.map((ww => {
        let {
          schematicId: dw
        } = ww;
        return dw
      })).join(",");
      return (0, sw.useEffect)((() => {
        if ("" === mw) return;
        const ww = mw.split(",");
        let xw = !1;
        for (const Ow of function(ww, dw) {
            var xw;
            const sw = Date.now(),
              Kw = null !== (xw = Cw.get(ww)) && void 0 !== xw ? xw : new Map;
            Cw.set(ww, Kw);
            const ow = async dw => {
              const xw = new Map;
              try {
                for (const sw of await (0, vw.r)(ww, dw)) xw.set(sw.schematicId, sw)
              } catch (sw) {
                console.error("Failed to load games' sales counts", sw)
              }
              for (const ww of dw) xw.has(ww) || Kw.delete(ww);
              return xw
            }, Ow = dw.filter((ww => {
              var dw, xw;
              return sw - (null !== (dw = null === (xw = Kw.get(ww)) || void 0 === xw ? void 0 : xw.readAt) && void 0 !== dw ? dw : -1 / 0) >= Ww
            }));
            for (const vw of Sw(Ow)) {
              const ww = ow(vw);
              for (const dw of vw) Kw.set(dw, {
                readAt: sw,
                answer: ww
              })
            }
            return [...new Set(dw.map((ww => Kw.get(ww).answer)))]
          }(dw, ww)) Ow.then((ww => {
          xw || Kw((dw => new Map([...dw, ...ww])))
        }));
        const sw = () => {
          (async function(ww, dw) {
            const xw = await Promise.all(Sw(dw).map((dw => (0, vw.n)(ww, dw))));
            return new Map(xw.flat().map((ww => {
              let {
                schematicId: dw,
                players: xw
              } = ww;
              return [dw, xw]
            })))
          })(dw, ww).then((ww => {
            xw || bw(ww)
          })).catch((ww => {
            console.error("Failed to load games' live players", ww)
          }))
        };
        sw();
        const ow = setInterval(sw, Ow);
        return () => {
          xw = !0, clearInterval(ow)
        }
      }), [dw, mw]), ww => {
        var dw, sw;
        return {
          counts: null !== (dw = xw.get(ww)) && void 0 !== dw ? dw : null,
          players: null !== (sw = Hw.get(ww)) && void 0 !== sw ? sw : null
        }
      }
    }
  },
  10574: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      g: () => bw,
      j: () => Cw,
      n: () => Dw,
      q: () => Ww,
      t: () => mw,
      x: () => Sw,
      y: () => Hw,
      z: () => Ow
    });
    var sw = xw(1897),
      Kw = xw(10361),
      ow = xw(10336);
    async function vw(ww, dw, xw) {
      try {
        const ww = await xw();
        return "saved" === ww.outcome ? {
          product: ww.product,
          problemKey: null
        } : "deleted" === ww.outcome || "conflict" === ww.outcome && null === ww.product ? {
          deleted: dw
        } : {
          product: "conflict" === ww.outcome ? ww.product : null,
          problemKey: (0, Kw.k)(ww, !1).key
        }
      } catch (sw) {
        return console.error(`Failed to ${ww} a creator product`, sw), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function Ow(ww, dw, xw) {
      return await vw("turn on or off", dw, (() => (0, ow.I)(ww, {
        schematicId: dw.schematicId,
        sku: dw.sku,
        enabled: xw,
        expectedVersion: dw.version
      })))
    }
    async function Ww(ww, dw) {
      return await vw("delete", dw, (() => (0, ow.c)(ww, {
        schematicId: dw.schematicId,
        sku: dw.sku,
        expectedVersion: dw.version,
        submittedAt: dw.submittedAt,
        reviewedAt: dw.reviewedAt
      })))
    }
    async function Sw(ww, dw, xw) {
      return await vw("resubmit", dw, (() => (0, ow.J)(ww, {
        schematicId: dw.schematicId,
        sku: dw.sku,
        kind: dw.kind,
        listing: xw,
        expectedVersion: dw.version
      })))
    }
    async function Cw(ww) {
      var dw, xw;
      return !0 === await sw.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (dw = null === (xw = ww.draft) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : ww.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function Hw(ww, dw, xw, sw) {
      return await vw(xw, dw, (() => (0, ow.E)(ww, {
        schematicId: dw.schematicId,
        sku: dw.sku,
        decision: xw,
        reason: sw,
        expectedVersion: dw.version,
        submittedAt: dw.submittedAt
      })))
    }
    async function bw(ww) {
      var dw, xw;
      const Kw = await sw.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (dw = null === (xw = ww.draft) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : ww.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof Kw && "submit" === (null === Kw || void 0 === Kw ? void 0 : Kw.type) ? Kw.value.trim() : null
    }

    function mw(ww, dw) {
      var xw, sw;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${dw?"stopLineDev":"stopLine"}_${ww.kind}`,
        textOpts: {
          title: {
            name: null !== (xw = null === (sw = ww.live) || void 0 === sw ? void 0 : sw.name) && void 0 !== xw ? xw : ww.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function Dw(ww) {
      return !0 === await sw.NotificationProvider.showPromptPopup(mw(ww, !0)).getResult()
    }

    function Yw(ww) {
      sw.NotificationProvider.showAlertPopup({
        title: ww
      })
    }
  },
  10361: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw,
      c: () => Ow,
      d: () => tw,
      g: () => Yw,
      h: () => Sw,
      j: () => mw,
      k: () => Iw,
      o: () => nw,
      s: () => Mw,
      w: () => Cw
    });
    var sw = xw(10352),
      Kw = xw(10369),
      ow = xw(10367),
      vw = xw(10544);
    const Ow = {
        nameMax: sw.y,
        descriptionMax: sw.m,
        productMin: sw.B.product.min.toLocaleString(),
        productMax: sw.B.product.max.toLocaleString(),
        membershipMin: sw.B.membership.min,
        membershipMax: sw.B.membership.max,
        skusMax: sw.u,
        pendingMax: sw.o
      },
      Ww = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function Sw(ww, dw) {
      var xw;
      return null !== (xw = (0, ow.m)(dw)) && void 0 !== xw ? xw : Ww[ww]
    }

    function Cw(ww) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: Ww[ww],
        price: String(sw.B[ww].min)
      }
    }

    function Hw(ww) {
      var dw;
      return null !== (dw = ww.draft) && void 0 !== dw ? dw : ww.live
    }

    function bw(ww) {
      const dw = Hw(ww);
      return null === dw ? {
        ...Cw(ww.kind),
        sku: ww.sku
      } : {
        sku: ww.sku,
        name: dw.name,
        description: dw.description,
        icon: dw.icon,
        price: String(dw.price)
      }
    }

    function mw(ww) {
      return ww.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, sw.C).replace(/_+$/, "")
    }

    function Dw(ww) {
      const dw = ww.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(dw) ? Number(dw.replace(/[,.']/g, "")) : NaN
    }

    function Yw(ww) {
      return {
        name: ww.name.trim(),
        description: ww.description.trim(),
        icon: ww.icon,
        price: Dw(ww.price)
      }
    }

    function tw(ww, dw, xw) {
      const ow = {};
      null !== xw && ((0, sw.H)(dw.sku) ? xw.some((ww => ww.sku === dw.sku)) && (ow.sku = "creatorMonetise:skuTaken") : ow.sku = "" === dw.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const vw = dw.name.trim();
      "" === vw ? ow.name = "creatorMonetise:nameMissing" : vw.length > sw.y && (ow.name = "creatorMonetise:nameTooLong"), dw.description.trim().length > sw.m && (ow.description = "creatorMonetise:descriptionTooLong");
      const {
        min: Ow,
        max: Ww
      } = sw.B[ww], Sw = Dw(dw.price);
      return Sw >= Ow && Sw <= Ww || (ow.price = `creatorMonetise:priceRange_${ww}`), (0, Kw.p)(dw.icon) || (ow.icon = "creatorMonetise:iconMissing"), ow
    }

    function Mw(ww, dw) {
      const xw = Hw(ww);
      return null !== xw && 0 === (0, vw.i)(xw, dw).length
    }

    function nw(ww, dw) {
      return null !== ww && Mw(ww, Yw(dw))
    }

    function Vw(ww) {
      switch (ww.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${ww.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", ww), "creatorMonetise:saveFailed"
    }

    function Iw(ww, dw) {
      if ("invalid" === ww.outcome) switch (ww.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: ww.problem, key: `creatorMonetise:invalid_${ww.problem}`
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
      return "conflict" === ww.outcome && dw ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: Vw(ww)
      }
    }
  },
  10344: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      e: () => Kw
    });
    var sw = xw(10352);

    function Kw(ww, dw) {
      return ww.some((ww => ww.sku === dw.sku)) ? ww.map((ww => ww.sku === dw.sku ? dw : ww)) : [...ww, dw]
    }

    function ow(ww) {
      return ww.reduce(((ww, dw) => ww + dw.products.filter(sw.j).length), 0)
    }
  },
  10367: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      f: () => Yw,
      h: () => Ow,
      k: () => Ww,
      m: () => Mw
    });
    var sw = xw(10369),
      Kw = xw(10376),
      ow = xw(10215);
    const vw = 120;

    function Ow(ww) {
      return ww.replace(/-/g, " ")
    }

    function Ww(ww) {
      return Ow(ww.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function Sw(ww, dw) {
      const xw = [
        [],
        [],
        []
      ];
      for (const sw of ww) {
        const ww = Ow(sw.toLowerCase()),
          Kw = ww.indexOf(dw); - 1 !== Kw && xw[ww === dw ? 0 : 0 === Kw || " " === ww[Kw - 1] ? 1 : 2].push(sw)
      }
      return xw
    }

    function Cw(ww, dw) {
      if ("" === dw) {
        const dw = "items" === ww ? (0, sw.e)() : Kw.d;
        return {
          shown: "items" === ww ? dw.slice(0, vw) : dw,
          total: dw.length
        }
      }
      const xw = Sw((0, sw.e)(), dw),
        ow = Sw(Kw.d, dw),
        Ow = [];
      let Ww = vw;
      for (let sw = 0; sw < xw.length; sw++) {
        const ww = xw[sw].slice(0, Ww);
        Ww -= ww.length, Ow.push(...ow[sw], ...ww)
      }
      return {
        shown: Ow,
        total: xw.flat().length + ow.flat().length
      }
    }

    function Hw(ww) {
      return Ww(ww).split(" ").map((ww => ww.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const bw = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function mw(ww) {
      const dw = new Map;
      for (const xw of ww) {
        const ww = Hw(xw).join(" ");
        dw.has(ww) || dw.set(ww, xw)
      }
      return dw
    }
    let Dw = null;

    function Yw() {
      return Dw ??= {
        items: mw((0, sw.e)()),
        symbols: mw(Kw.d.filter((ww => bw.has(ww))))
      }, Dw
    }

    function tw(ww, dw) {
      for (let xw = ww.length; xw > 0; xw--)
        for (let sw = ww.length - xw; sw >= 0; sw--) {
          const Kw = ww.slice(sw, sw + xw),
            vw = Kw[xw - 1];
          for (const ww of new Set([(0, ow.m)(vw), vw])) {
            const xw = dw.get([...Kw.slice(0, -1), ww].join(" "));
            if (void 0 !== xw) return xw
          }
        }
    }

    function Mw(ww) {
      var dw, xw;
      const {
        items: sw,
        symbols: Kw
      } = Yw(), ow = Hw(ww);
      return null !== (dw = null !== (xw = tw(ow, sw)) && void 0 !== xw ? xw : tw(ow, Kw)) && void 0 !== dw ? dw : null
    }
  },
  10544: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => mw,
      e: () => Sw,
      i: () => Yw,
      l: () => Kw,
      o: () => Hw,
      s: () => ow,
      u: () => Cw,
      v: () => Ow,
      x: () => vw,
      z: () => Ww
    });
    var sw = xw(10352);

    function Kw(ww, dw) {
      const xw = [];
      return "disabled" === ww.status ? xw.push(ww.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === ww.status || "pendingReview" === ww.status && !dw) && xw.push(ww.status), null === ww.draft || null === ww.live || dw ? ow(ww) && xw.push("changeRejected") : xw.push("changePending"), xw
    }

    function ow(ww) {
      return ("approved" === ww.status || "disabled" === ww.status) && null !== ww.rejectionReason
    }

    function vw(ww) {
      return null !== ww.rejectionReason
    }

    function Ow(ww) {
      return "disabled" === ww.status && !ww.disabledByDeveloper
    }

    function Ww(ww) {
      return "disabled" === ww.status && ww.disabledByDeveloper
    }

    function Sw(ww, dw) {
      return dw ? Ww(ww) : Ow(ww)
    }

    function Cw(ww, dw) {
      return "approved" === ww.status || Sw(ww, dw) || dw && Ow(ww)
    }

    function Hw(ww) {
      return (0, sw.j)(ww) || Cw(ww, !0)
    }
    const bw = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function mw(ww) {
      return [...ww].sort(((ww, dw) => {
        const xw = vw(ww) ? 0 : 1,
          Kw = vw(dw) ? 0 : 1,
          ow = (0, sw.j)(ww) ? 0 : 1,
          Ow = (0, sw.j)(dw) ? 0 : 1;
        return xw - Kw || bw[ww.status] - bw[dw.status] || ow - Ow || (ww.sku < dw.sku ? -1 : ww.sku > dw.sku ? 1 : 0)
      }))
    }
    const Dw = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function Yw(ww, dw) {
      return Dw.filter((xw => ww[xw] !== dw[xw]))
    }
  },
  10336: (ww, dw, xw) => {
    xw.d(dw, {
      D: () => tw,
      E: () => Hw,
      I: () => Sw,
      J: () => Ww,
      M: () => yw,
      N: () => Ew,
      P: () => Nw,
      T: () => Dw,
      c: () => Cw,
      g: () => Pw,
      k: () => nw,
      n: () => Iw,
      r: () => Vw,
      t: () => Yw,
      v: () => bw,
      z: () => mw
    });
    var sw = xw(66),
      Kw = xw(2100),
      ow = xw(1473),
      vw = xw(10121),
      Ow = xw(10344);
    async function Ww(ww, dw) {
      return await Kw.d.makeSocialApiRequest("/social/creator-products/upsert", ww, dw)
    }
    async function Sw(ww, dw) {
      return await Kw.d.makeSocialApiRequest("/social/creator-products/set-enabled", ww, dw)
    }
    async function Cw(ww, dw) {
      return await Kw.d.makeSocialApiRequest("/social/creator-products/delete", ww, dw)
    }
    async function Hw(ww, dw) {
      return await Kw.d.makeSocialApiRequest("/social/creator-products/review", ww, dw)
    }
    async function bw(ww, dw) {
      const xw = await Kw.d.makeSocialApiRequest("/social/creator-products/review-queue", ww, {
        cursor: dw
      }, {
        retries: 2
      });
      if ("ok" !== xw.outcome) throw new Error(`Creator product review queue answered ${xw.outcome}`);
      return {
        items: xw.items,
        cursor: xw.cursor
      }
    }
    async function mw(ww, dw, xw) {
      const sw = await Kw.d.makeSocialApiRequest("/social/creator-products/on-sale", ww, void 0 === xw ? {
        cursor: dw
      } : {
        cursor: dw,
        schematicId: xw
      }, {
        retries: 2
      });
      if ("ok" !== sw.outcome) throw new Error(`Creator products on sale answered ${sw.outcome}`);
      return {
        items: sw.items,
        gamesWithMore: sw.gamesWithMore,
        cursor: sw.cursor
      }
    }

    function Dw(ww) {
      const {
        userContext: dw,
        isUserContextUpdating: xw
      } = (0, ow.b)();
      return (0, vw.e)((async () => {
        const xw = await Kw.d.makeSocialApiRequest("/social/creator-sales/summary", dw, {
          schematicId: ww
        }, {
          retries: 2
        });
        if ("ok" !== xw.outcome) throw new Error(`Creator sales summary answered ${xw.outcome}`);
        return xw.summary
      }), [dw, ww], !xw, "Failed to load creator sales")
    }
    async function Yw(ww, dw, xw) {
      const sw = await Kw.d.makeSocialApiRequest("/social/creator-sales/members", ww, {
        schematicId: dw,
        sku: xw
      }, {
        retries: 2
      });
      if ("ok" !== sw.outcome) throw new Error(`Creator membership members answered ${sw.outcome}`);
      return sw.members
    }
    async function tw(ww, dw, xw, sw) {
      const ow = await Kw.d.makeSocialApiRequest("/social/creator-sales/of-sku", ww, {
        schematicId: dw,
        sku: xw,
        before: sw
      }, {
        retries: 2
      });
      if ("ok" !== ow.outcome) throw new Error(`Creator sku sales answered ${ow.outcome}`);
      return ow.page
    }
    async function Mw(ww, dw, xw, sw) {
      const ow = await Kw.d.makeSocialApiRequest(dw, ww, xw, {
        retries: sw
      });
      if ("ok" !== ow.outcome) throw new Error(`${dw} answered ${ow.outcome}`);
      return ow
    }
    async function nw(ww, dw, xw) {
      return (await Mw(ww, "/social/creator-sales/of-game", {
        schematicId: dw,
        before: xw
      }, 2)).page
    }
    async function Vw(ww, dw) {
      return (await Mw(ww, "/social/creator-sales/counts", {
        schematicIds: dw
      }, 2)).games
    }
    async function Iw(ww, dw) {
      return (await Mw(ww, "/social/creator-products/live-players", {
        schematicIds: dw
      }, 0)).games
    }

    function Nw(ww, dw) {
      const {
        userContext: xw,
        isUserContextUpdating: sw
      } = (0, ow.b)();
      return (0, vw.e)((async () => {
        const dw = await Kw.d.makeSocialApiRequest("/social/creator-payout/progress", xw, void 0 === ww ? {} : {
          ownerDbId: ww
        }, {
          retries: 2
        });
        if ("ok" !== dw.outcome) throw new Error(`Creator payout progress answered ${dw.outcome}`);
        return dw.progress
      }), [xw, ww], dw && !sw, "Failed to load creator payout progress")
    }
    async function Pw(ww, dw) {
      const xw = await Kw.d.makeSocialApiRequest("/social/creator-products/list", ww, {
        schematicId: dw
      }, {
        retries: 2
      });
      if ("ok" !== xw.outcome) throw new Error(`Creator products answered ${xw.outcome}`);
      return {
        schematicId: dw,
        ownerDbId: xw.ownerDbId,
        products: xw.products
      }
    }

    function yw(ww) {
      const {
        userContext: dw,
        isUserContextUpdating: xw
      } = (0, ow.b)(), [Kw, Ww] = (0, vw.i)((async () => await Pw(dw, ww)), [dw, ww], !xw, "Failed to load creator products", {
        keepOnReload: dw => dw.schematicId === ww
      });
      return {
        state: Kw,
        onProduct: (0, sw.useCallback)((ww => {
          Ww((dw => ({
            ...dw,
            products: (0, Ow.e)(dw.products, ww)
          })))
        }), [Ww]),
        onDeleted: (0, sw.useCallback)((ww => {
          Ww((dw => {
            const xw = dw.products.filter((dw => dw.sku !== ww.sku));
            return {
              ...dw,
              products: xw
            }
          }))
        }), [Ww])
      }
    }

    function Ew(ww, dw) {
      const {
        userContext: xw,
        isUserContextUpdating: Ww
      } = (0, ow.b)(), [Sw, Cw] = (0, vw.i)((async () => await async function(ww, dw) {
        const xw = await Kw.d.makeSocialApiRequest("/social/creator-products/games", ww, void 0 === dw ? {} : {
          ownerDbId: dw
        }, {
          retries: 2
        });
        if ("ok" !== xw.outcome) throw new Error(`Creator product games answered ${xw.outcome}`);
        return xw.games
      }(xw, ww)), [xw, ww], dw && !Ww, "Failed to load creator products");
      return {
        state: Sw,
        onProduct: (0, sw.useCallback)((ww => {
          Cw((dw => dw.map((dw => dw.schematicId !== ww.schematicId ? dw : {
            ...dw,
            products: (0, Ow.e)(dw.products, ww)
          }))))
        }), [Cw])
      }
    }
  },
  10594: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw
    });
    var sw = xw(1567);

    function Kw(ww, dw) {
      const xw = new Date(dw).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, sw.h)(ww, "creatorPayout:salesTitle", dw, {
        day: "numeric",
        month: "short",
        year: xw,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10563: (ww, dw, xw) => {
    function sw(ww, dw, xw, sw) {
      return xw && sw ? ww("creatorPayout:buyerYou") : null !== dw && void 0 !== dw ? dw : ww("creatorPayout:buyerDeleted")
    }
    xw.d(dw, {
      e: () => sw
    })
  },
  8539: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(66);
    let Kw = null;

    function ow() {
      const [ww, dw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        let ww = !1;
        return Kw ??= Promise.all([xw.e(102), xw.e(104), xw.e(103), xw.e(105), xw.e(101), xw.e(39), xw.e(179)]).then((() => xw(43497))), Kw.then((xw => {
          ww || dw(xw)
        }), (ww => {
          console.error("Could not load the default textures", ww), Kw = null
        })), () => {
          ww = !0
        }
      }), []), ww
    }
  },
  10384: (ww, dw, xw) => {
    function sw(ww) {
      let dw = ow[ww];
      const xw = ww.split(" ");
      if (xw.splice(xw.length - 2, 2), xw.length > 0) {
        const ww = xw.join(" "),
          sw = Kw[ww];
        sw && (dw = sw)
      }
      return dw
    }
    xw.d(dw, {
      e: () => ow,
      h: () => sw
    });
    const Kw = {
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
      ow = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10532: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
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
  10369: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      i: () => Mw,
      k: () => Dw,
      o: () => Hw,
      p: () => bw
    });
    var sw = xw(10376),
      Kw = xw(10386),
      ow = xw(10384),
      vw = xw(149);
    const Ow = new Set(["Air", "Unloaded", "temp"]),
      Ww = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Sw = new Set(sw.d);

    function Cw(ww) {
      var dw;
      return !Ow.has(ww) && !Ww.test(ww) && (null === (dw = (0, vw.e)(Kw.g, ww)) || void 0 === dw ? void 0 : dw.name) === ww
    }

    function Hw(ww) {
      return Sw.has(ww)
    }

    function bw(ww) {
      return Cw(ww) || Hw(ww)
    }
    const mw = ["SuperGem", "MemberCore"];

    function Dw(ww) {
      return mw.includes(ww)
    }
    let Yw = null;

    function tw() {
      return null === Yw && (Kw.d.finish(), Yw = Object.keys(Kw.g).filter(Cw).sort(((ww, dw) => Number(void 0 === Kw.g[ww].type) - Number(void 0 === Kw.g[dw].type)))), Yw
    }

    function Mw(ww) {
      var dw, xw;
      return ("GrayscaleArmour" === (null === (dw = (0, vw.e)(Kw.g, ww)) || void 0 === dw ? void 0 : dw.type) || Object.hasOwn(ow.e, ww)) && null !== (xw = (0, ow.h)(ww)) && void 0 !== xw ? xw : null
    }
  },
  10352: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Ww,
      C: () => sw,
      G: () => Dw,
      H: () => ow,
      c: () => mw,
      g: () => Yw,
      j: () => bw,
      m: () => Ow,
      o: () => Hw,
      r: () => Sw,
      u: () => Cw,
      y: () => vw
    });
    const sw = 32,
      Kw = new RegExp(`^[a-z0-9_]{1,${sw}}$`);

    function ow(ww) {
      return "string" === typeof ww && Kw.test(ww)
    }
    const vw = 40,
      Ow = 200,
      Ww = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      Sw = {
        product: 30,
        membership: 5
      },
      Cw = 100,
      Hw = 20;

    function bw(ww) {
      return void 0 !== ww.draft && null !== ww.draft && "rejected" !== ww.status
    }

    function mw(ww) {
      return void 0 === ww.live || null === ww.live
    }
    const Dw = 50,
      Yw = 50
  },
  10376: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      d: () => Kw
    });
    const sw = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Kw = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10508: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      f: () => ow
    });
    var sw = xw(10431);
    const Kw = "Air",
      ow = new sw.g(Kw, 0, "", (0, sw.q)(""))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);