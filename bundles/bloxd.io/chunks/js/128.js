export const id = 128;
export const ids = [128];
export const modules = {
  10226: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Wh
    });
    var xh = Bh(52),
      Vh = Bh(1467),
      kh = Bh(1937),
      Oh = Bh(1806),
      vh = Bh(1924),
      Zh = Bh(8547),
      Rh = Bh(1388),
      nh = Bh(7804),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        close: bh,
        mode: Bh
      } = hh;
      const {
        t: Wh,
        selectedLanguage: Th
      } = (0, Vh.D)(), {
        userContext: Hh
      } = (0, Rh.e)(), [th, fh] = (0, xh.useState)(null), [Xh, Kh] = (0, xh.useState)(0), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(!1), [ih, Yh] = (0, xh.useState)(null), Qh = "ok" === (null === th || void 0 === th ? void 0 : th.outcome) ? th.agreement.version : null, Lh = null !== Qh && Qh === mh, ph = "read" !== Bh.kind || null !== Qh && Qh !== Bh.accepted.version ? null : Bh.accepted, dh = (0, xh.useCallback)((() => {
        wh(Qh)
      }), [Qh]), Ih = () => {
        Kh((hh => hh + 1))
      }, Jh = "refused" === (null === ih || void 0 === ih ? void 0 : ih.kind) ? "ok" === (null === th || void 0 === th ? void 0 : th.outcome) && (th.agreement.version === ih.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : ih && "creatorMonetise:acceptFailed";
      (0, xh.useEffect)((() => {
        let hh = !0;
        return fh(null), nh.f.load(Hh).then((bh => {
          hh && fh(bh)
        })).catch((() => {
          hh && fh({
            outcome: "failed"
          })
        })), () => {
          hh = !1
        }
      }), [Hh, Xh]);
      return (0, oh.jsxs)(Oh.h, {
        close: bh,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: ph ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: ph ? {
          subtitle: {
            date: (0, Vh.g)(Th.code, "creatorMonetise:agreementAcceptedOn", ph.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== ph,
        confirm: ph ? void 0 : {
          text: Lh ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !Lh || lh,
          loading: lh,
          onClick: () => {
            "ok" === (null === th || void 0 === th ? void 0 : th.outcome) && (Ch(!0), Yh(null), (0, nh.d)(Hh, th.agreement.version).then((hh => {
              if ("accepted" === hh.outcome) {
                var xh;
                if ("accept" === Bh.kind) null === (xh = Bh.onAccepted) || void 0 === xh || xh.call(Bh);
                bh()
              } else "refused" === hh.outcome ? (Yh({
                kind: "refused",
                version: th.agreement.version
              }), Ch(!1), Ih()) : (Yh({
                kind: "failed"
              }), Ch(!1));
              "failed" !== hh.outcome && nh.k.answered(Hh, hh.status)
            })).catch((hh => {
              console.error("Failed to accept the creator agreement", hh), Yh({
                kind: "failed"
              }), Ch(!1)
            })))
          }
        },
        cancel: ph ? void 0 : {
          text: "general:cancel",
          onClick: bh
        },
        footer: Jh && (0, oh.jsx)("div", {
          className: "CreatorAgreementError",
          children: Wh(Jh)
        }),
        children: ["ok" === (null === th || void 0 === th ? void 0 : th.outcome) && (0, oh.jsx)(Zh.d, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: dh,
          children: th.agreement.sections.map((hh => {
            let {
              title: bh,
              paragraphs: Bh
            } = hh;
            return (0, oh.jsxs)("section", {
              children: [(0, oh.jsx)("h3", {
                children: bh
              }), Bh.map(((hh, bh) => (0, oh.jsx)("p", {
                children: hh
              }, bh)))]
            }, bh)
          }))
        }), "ok" !== (null === th || void 0 === th ? void 0 : th.outcome) && (0, oh.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === th && (0, oh.jsx)(kh.c, {}), "refused" === (null === th || void 0 === th ? void 0 : th.outcome) && Wh("creatorMonetise:acceptRefused"), "failed" === (null === th || void 0 === th ? void 0 : th.outcome) && (0, oh.jsxs)(oh.Fragment, {
            children: [Wh("creatorMonetise:agreementFailed"), (0, oh.jsx)(vh.c, {
              padDefaultFocus: !0,
              onClick: Ih,
              children: Wh("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  10229: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh
    });
    Bh(10190);
    var xh = Bh(1467),
      Vh = Bh(10232),
      kh = Bh(1364);

    function Oh(hh, bh, Bh) {
      return "deletionPending" === Bh.reason ? hh("creatorMonetise:heldDeletionPending") : null === Bh.until ? hh("creatorMonetise:heldBanned") : hh("creatorMonetise:heldBannedUntil", {
        date: (0, xh.g)(bh, "creatorMonetise:heldBannedUntil", Bh.until, {
          dateStyle: "medium"
        })
      })
    }

    function vh(hh) {
      let {
        status: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: vh
      } = (0, xh.D)();
      return null === bh.revokedAt && null !== bh.hold ? (0, kh.jsx)("div", {
        className: "StudioPageMessage",
        children: Oh(Bh, vh.code, bh.hold)
      }) : (null === bh.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", bh.dbId), (0, kh.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, kh.jsx)(Vh.b, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10484: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(10266),
      kh = Bh(1835),
      Oh = Bh(2819),
      vh = Bh(1364);
    const Zh = (0, xh.memo)((function(hh) {
      var bh;
      let {
        name: Bh,
        assets: Zh
      } = hh;
      const Rh = (0, Vh.j)(Bh),
        nh = Rh ? null : null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.getItemIconUrl(Bh)) && void 0 !== bh ? bh : null,
        oh = (0, Vh.g)(Bh),
        [Wh, Th] = (0, xh.useState)(null),
        Hh = null !== nh && nh !== Wh ? nh : null,
        th = () => {
          console.warn(`Creator product icon: could not load ${Bh}'s texture`), Th(Hh)
        };
      return (0, vh.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [Rh && (0, vh.jsx)(kh.b, {
          name: Bh
        }), null !== Hh && null !== oh && (0, vh.jsx)(Oh.b, {
          url: Hh,
          colour: `rgb(${oh.join(", ")})`,
          alt: "",
          onError: th
        }), null !== Hh && null === oh && (0, vh.jsx)("img", {
          src: Hh,
          alt: "",
          loading: "lazy",
          onError: th
        })]
      })
    }))
  },
  10464: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      g: () => Oh
    });
    var xh = Bh(4803),
      Vh = Bh(1364);

    function kh(hh) {
      let {
        kind: bh
      } = hh;
      return "product" === bh ? (0, Vh.jsx)(xh.n, {}) : (0, Vh.jsx)(xh.f, {})
    }

    function Oh(hh) {
      let {
        kind: bh,
        price: Bh
      } = hh;
      return (0, Vh.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, Vh.jsx)(kh, {
          kind: bh
        }), Bh.toLocaleString()]
      })
    }
  },
  10460: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => yh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(10251),
      vh = Bh(1467),
      Zh = Bh(1835),
      Rh = Bh(1546),
      nh = Bh(1924),
      oh = Bh(1388),
      Wh = Bh(133),
      Th = Bh(1950),
      Hh = Bh(1937),
      th = Bh(1806),
      fh = Bh(3853),
      Xh = Bh(8547),
      Kh = Bh(10051),
      mh = Bh(10464),
      wh = Bh(10240),
      lh = Bh(10470),
      Ch = Bh(1364);

    function ih(hh, bh) {
      const Bh = Math.floor((Date.now() - bh) / Wh.g);
      return Bh < 1 ? hh("creatorMonetise:memberJoinedToday") : hh(1 === Bh ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: Bh
      })
    }
    const Yh = (0, kh.memo)((function(hh) {
      let {
        member: bh,
        isOwn: Bh
      } = hh;
      const {
        t: xh
      } = (0, vh.D)(), {
        memberSince: Vh,
        cores: kh,
        renews: Oh
      } = bh;
      return (0, Ch.jsxs)(Rh.c, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, Ch.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, Ch.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, lh.e)(xh, bh.name, bh.isCreator, Bh)
          }), (0, Ch.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, Ch.jsx)("span", {
              children: ih(xh, Vh)
            }), (0, Ch.jsx)(mh.g, {
              kind: "membership",
              price: kh
            })]
          })]
        }), null !== Oh && (0, Ch.jsx)("span", {
          className: Oh ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: xh(Oh ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function Qh(hh) {
      let {
        close: bh,
        membershipName: Bh,
        isOwn: xh,
        firstLoad: Vh,
        load: Oh
      } = hh;
      const {
        t: Zh
      } = (0, vh.D)(), [Rh, oh] = (0, kh.useState)(0), Wh = (0, Kh.d)((() => 0 === Rh ? Vh : Oh()), [Rh], !0, "Failed to load a membership's members"), Th = "loaded" === Wh.status && Wh.data.length > 0 ? Wh.data : null;
      return (0, Ch.jsxs)(th.h, {
        close: bh,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: Bh
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== Th && (0, Ch.jsx)(Xh.d, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, Ch.jsx)(fh.e, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [Th],
            children: Th.map(((hh, bh) => (0, Ch.jsx)(Yh, {
              member: hh,
              isOwn: xh
            }, bh)))
          })
        }), null === Th && (0, Ch.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === Wh.status && (0, Ch.jsx)(Hh.c, {}), "loaded" === Wh.status && Zh("creatorMonetise:membersNone"), "error" === Wh.status && (0, Ch.jsxs)(Ch.Fragment, {
            children: [Zh("creatorMonetise:membersFailed"), (0, Ch.jsx)(nh.c, {
              padDefaultFocus: !0,
              onClick: () => {
                oh((hh => hh + 1))
              },
              children: Zh("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function Lh(hh) {
      var bh, Bh;
      let {
        product: xh,
        label: Vh,
        isOwn: Oh
      } = hh;
      const {
        userContext: vh
      } = (0, oh.e)(), [Zh, Rh] = (0, kh.useState)(null), {
        schematicId: nh,
        sku: Wh
      } = xh, Hh = (0, kh.useCallback)((() => (0, wh.r)(vh, nh, Wh)), [vh, nh, Wh]), th = (0, kh.useCallback)((() => {
        Rh(null)
      }), []);
      return (0, Ch.jsxs)(Ch.Fragment, {
        children: [(0, Ch.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Th.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: Wh
          }),
          onClick: () => {
            const hh = Hh();
            hh.catch((() => {})), Rh(hh)
          },
          children: Vh
        }), null !== Zh && (0, Ch.jsx)(Qh, {
          close: th,
          membershipName: null !== (bh = null === (Bh = xh.live) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : Wh,
          isOwn: Oh,
          firstLoad: Zh,
          load: Hh
        })]
      })
    }
    var ph = Bh(10477),
      dh = Bh(10484),
      Ih = Bh(10488),
      Jh = Bh(10501),
      Sh = Bh(10479),
      ah = Bh(10183);

    function Nh(hh) {
      let {
        product: bh,
        write: Bh
      } = hh;
      const {
        t: xh
      } = (0, vh.D)(), {
        userContext: Vh
      } = (0, oh.e)(), {
        busy: kh,
        asking: Oh,
        act: Rh,
        ask: Wh
      } = Bh;
      return (0, Ch.jsxs)(nh.U, {
        disabled: kh || Oh,
        padDestructive: !0,
        onClick: () => {
          Wh((0, Sh.j)(bh), (hh => {
            hh && Rh((0, Sh.l)(Vh, bh))
          }))
        },
        children: [(0, Ch.jsx)(Zh.b, {
          name: "trash-can"
        }), xh("general:delete")]
      })
    }

    function gh(hh) {
      let {
        product: bh,
        draft: Bh,
        write: xh
      } = hh;
      const {
        t: Vh
      } = (0, vh.D)(), {
        userContext: kh
      } = (0, oh.e)(), {
        busy: Oh,
        asking: Rh,
        act: Wh
      } = xh;
      return (0, Ch.jsxs)(nh._, {
        disabled: Oh || Rh,
        onClick: () => {
          Wh((0, Sh.o)(kh, bh, Bh))
        },
        children: [(0, Ch.jsx)(Zh.b, {
          name: "rotate-right"
        }), Vh("creatorMonetise:resubmit")]
      })
    }

    function Fh(hh) {
      let {
        product: bh,
        write: Bh,
        onEdit: xh
      } = hh;
      const {
        t: kh
      } = (0, vh.D)(), Rh = (0, ah.l)(), oh = "rejected" === bh.status ? bh.draft : null;
      return (0, Ch.jsxs)("div", {
        className: Vh()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== oh
        }),
        children: [(0, Oh.e)(bh) && (0, Ch.jsx)(Nh, {
          product: bh,
          write: Bh
        }), null !== oh && (0, Ch.jsx)(gh, {
          product: bh,
          draft: oh,
          write: Bh
        }), (0, Ch.jsxs)(nh._, {
          disabled: Rh,
          onClick: () => {
            xh(bh.sku)
          },
          children: [(0, Ch.jsx)(Zh.b, {
            name: "pen"
          }), kh("general:edit")]
        })]
      })
    }
    var sh = Bh(10453);

    function qh(hh) {
      var bh;
      let {
        listing: Bh,
        sku: xh
      } = hh;
      const {
        t: Vh
      } = (0, vh.D)();
      return (0, Ch.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, Ch.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : xh
        }), null !== Bh && "" !== Bh.description && (0, Ch.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: Bh.description
        }), (0, Ch.jsx)("div", {
          className: "CreatorProductRowSku",
          children: Vh("creatorMonetise:skuShort", {
            sku: xh
          })
        })]
      })
    }

    function zh(hh) {
      let {
        field: bh,
        kind: Bh,
        draft: xh,
        assets: Vh
      } = hh;
      const {
        t: kh
      } = (0, vh.D)();
      switch (bh) {
        case "name":
          return (0, Ch.jsx)(Ch.Fragment, {
            children: xh.name
          });
        case "description":
          return (0, Ch.jsx)(Ch.Fragment, {
            children: "" === xh.description ? kh("creatorMonetise:devNoDescription") : xh.description
          });
        case "icon":
          return (0, Ch.jsx)(dh.e, {
            name: xh.icon,
            assets: Vh
          });
        case "price":
          return (0, Ch.jsx)(mh.g, {
            kind: Bh,
            price: xh.price
          })
      }
    }

    function ch(hh) {
      let {
        kind: bh,
        live: Bh,
        draft: xh,
        assets: Vh
      } = hh;
      const {
        t: Oh
      } = (0, vh.D)();
      return (0, Ch.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, sh.g)(Bh, xh).map((hh => (0, Ch.jsxs)(kh.Fragment, {
          children: [(0, Ch.jsx)("dt", {
            children: Oh(`creatorMonetise:devNew_${hh}`)
          }), (0, Ch.jsx)("dd", {
            children: (0, Ch.jsx)(zh, {
              field: hh,
              kind: bh,
              draft: xh,
              assets: Vh
            })
          })]
        }, hh)))
      })
    }

    function Dh(hh) {
      let {
        product: bh,
        assets: Bh,
        write: xh
      } = hh;
      const {
        t: Vh
      } = (0, vh.D)(), {
        userContext: kh
      } = (0, oh.e)(), {
        busy: Rh,
        asking: Wh,
        act: Th,
        ask: Hh
      } = xh;
      return (0, Oh.m)(bh) ? (0, Ch.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== bh.draft && null !== bh.live && (0, Ch.jsx)(ch, {
          kind: bh.kind,
          live: bh.live,
          draft: bh.draft,
          assets: Bh
        }), (0, Ch.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, Ch.jsxs)(nh.l, {
            loading: Rh,
            disabled: Wh,
            onClick: () => {
              Th((0, Sh.r)(kh, bh, "approve"))
            },
            children: [(0, Ch.jsx)(Zh.b, {
              name: "check"
            }), Vh("creatorMonetise:approve")]
          }), (0, Ch.jsxs)(nh.R, {
            disabled: Rh || Wh,
            onClick: () => {
              Hh((0, Sh.f)(bh), (hh => {
                null !== hh && Th((0, Sh.r)(kh, bh, "reject", hh))
              }))
            },
            children: [(0, Ch.jsx)(Zh.b, {
              name: "xmark"
            }), Vh("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function jh(hh, bh, Bh, xh) {
      return !bh || xh || Bh && !hh.disabledByDeveloper ? Bh && (0, sh.e)(hh, !1) ? "owner" : null : "developer"
    }

    function eh(hh) {
      let {
        product: bh,
        seller: Bh,
        write: xh
      } = hh;
      const {
        userContext: Vh
      } = (0, oh.e)(), {
        busy: kh,
        asking: Oh,
        act: vh,
        ask: Zh
      } = xh;
      return null === Bh ? null : (0, Ch.jsx)(ph.d, {
        product: bh,
        disabled: kh || Oh,
        asDeveloper: "developer" === Bh,
        askStop: () => {
          Zh((0, Sh.k)(bh), (hh => {
            hh && vh((0, Sh.u)(Vh, bh, !1))
          }))
        },
        act: vh
      })
    }

    function Gh(hh) {
      let {
        product: bh,
        count: Bh,
        isOwn: xh
      } = hh;
      const {
        t: Vh
      } = (0, vh.D)();
      if (null === bh.live) return null;
      if ("product" === bh.kind) return (0, Ch.jsx)(Ih.f, {
        schematicId: bh.schematicId,
        sku: bh.sku,
        name: bh.live.name,
        count: Bh,
        isOwn: xh
      });
      if (null === Bh) return null;
      const kh = Vh(1 === Bh ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: Bh
      });
      return 0 === Bh ? (0, Ch.jsx)("span", {
        className: "CreatorProductRowCount",
        children: kh
      }) : (0, Ch.jsx)(Lh, {
        product: bh,
        label: kh,
        isOwn: xh
      })
    }
    const yh = (0, kh.memo)((function(hh) {
      var bh;
      let {
        product: Bh,
        count: xh,
        assets: vh,
        isDeveloper: Zh,
        onEdit: nh,
        onProduct: oh,
        onDeleted: Wh,
        inReviewQueue: Th = !1
      } = hh;
      const Hh = (0, ah.l)(),
        th = function(hh, bh) {
          const [Bh, xh] = (0, kh.useState)(!1), [Vh, Oh] = (0, kh.useState)(!1);
          return {
            busy: Bh,
            asking: Vh,
            act: Bh => {
              xh(!0), Bh.then((Bh => {
                if (xh(!1), "deleted" in Bh) return void bh(Bh.deleted);
                const {
                  product: Vh,
                  problemKey: kh
                } = Bh;
                null !== Vh && hh(Vh), null !== kh && (0, Sh.c)(kh)
              }))
            },
            ask: (hh, bh) => {
              Oh(!0), hh.then((hh => {
                Oh(!1), bh(hh)
              }))
            }
          }
        }(oh, Wh),
        fh = void 0 !== nh,
        Xh = null !== (bh = Bh.live) && void 0 !== bh ? bh : Bh.draft;
      return (0, Ch.jsxs)(Rh.c, {
        level: 2,
        surface: "card",
        as: "li",
        className: Vh()("CreatorProductRow", {
          CreatorProductRowReviewing: Zh && (0, Oh.m)(Bh)
        }),
        children: [(0, Ch.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== Xh && (0, Ch.jsx)(dh.e, {
            name: Xh.icon,
            assets: vh
          }), (0, Ch.jsx)(qh, {
            listing: Xh,
            sku: Bh.sku
          }), (0, Ch.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, Ch.jsx)(Gh, {
              product: Bh,
              count: xh,
              isOwn: fh
            }), null !== Xh && (0, Ch.jsx)(mh.g, {
              kind: Bh.kind,
              price: Xh.price
            }), (0, Ch.jsx)(Jh.e, {
              product: Bh,
              inReviewQueue: Th
            }), (0, Ch.jsx)(eh, {
              product: Bh,
              seller: jh(Bh, Zh, fh, Th),
              write: th
            })]
          }), void 0 !== nh && (0, Ch.jsx)(Fh, {
            product: Bh,
            write: Hh ? {
              ...th,
              busy: !0
            } : th,
            onEdit: Hh ? () => {} : nh
          })]
        }), (0, Ch.jsx)(Jh.i, {
          product: Bh
        }), Zh && (0, Ch.jsx)(Dh, {
          product: Bh,
          assets: vh,
          write: th
        })]
      })
    }))
  },
  10477: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Wh,
      e: () => Th
    });
    var xh = Bh(1467),
      Vh = Bh(1806),
      kh = Bh(1924),
      Oh = Bh(1388),
      vh = Bh(10479),
      Zh = Bh(10453),
      Rh = Bh(10183),
      nh = Bh(1364);

    function oh(hh) {
      let {
        product: bh,
        disabled: Bh,
        act: Vh
      } = hh;
      const {
        t: Zh
      } = (0, xh.D)(), {
        userContext: oh
      } = (0, Oh.e)(), Wh = (0, Rh.l)();
      return (0, nh.jsx)(kh.c, {
        disabled: Bh || Wh,
        onClick: Wh ? void 0 : () => {
          Vh((0, vh.u)(oh, bh, !0))
        },
        children: Zh("creatorMonetise:sellAgain")
      })
    }

    function Wh(hh) {
      let {
        product: bh,
        disabled: Bh,
        asDeveloper: Vh,
        askStop: Rh,
        act: Wh
      } = hh;
      const {
        t: Th
      } = (0, xh.D)(), {
        userContext: Hh
      } = (0, Oh.e)();
      return (0, Zh.o)(bh, Vh) ? (0, nh.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === bh.status && (0, nh.jsx)(kh.U, {
          disabled: Bh,
          padDestructive: !0,
          onClick: Rh,
          children: Th("creatorMonetise:stop")
        }), (0, Zh.e)(bh, Vh) && (0, nh.jsx)(oh, {
          product: bh,
          disabled: Bh,
          act: Wh
        }), Vh && (0, Zh.r)(bh) && (0, nh.jsx)(kh.U, {
          disabled: Bh,
          padDestructive: !0,
          onClick: () => {
            Wh((0, vh.u)(Hh, bh, !1))
          },
          children: Th("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function Th(hh) {
      let {
        product: bh,
        saving: Bh,
        answer: xh,
        act: kh,
        onKeep: Zh
      } = hh;
      const {
        userContext: Rh
      } = (0, Oh.e)(), {
        confirmText: oh,
        cancelText: Wh,
        ...Th
      } = (0, vh.m)(bh, !1);
      return (0, nh.jsx)(Vh.h, {
        close: Zh,
        disablePressBackgroundToClose: Bh,
        className: "CreatorProductEditorStop",
        ...Th,
        confirm: {
          text: oh,
          loading: Bh,
          onClick: () => {
            kh((0, vh.u)(Rh, bh, !1))
          }
        },
        cancel: {
          text: Wh,
          disabled: Bh,
          onClick: Zh
        },
        footer: xh
      })
    }
  },
  10488: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => dh,
      f: () => ph
    });
    Bh(10190);
    var xh = Bh(52),
      Vh = Bh(1950),
      kh = Bh(1467),
      Oh = Bh(1326),
      vh = Bh.n(Oh),
      Zh = Bh(10251),
      Rh = Bh(1835),
      nh = Bh(1937),
      oh = Bh(1806),
      Wh = Bh(4803),
      Th = Bh(1546),
      Hh = Bh(1924),
      th = Bh(1388),
      fh = Bh(10051),
      Xh = Bh(10456),
      Kh = Bh(10240),
      mh = Bh(10493),
      wh = Bh(10470),
      lh = Bh(1364);
    const Ch = (0, xh.memo)((function(hh) {
      let {
        sale: {
          title: bh,
          purchase: Bh,
          priceSuperGems: xh,
          undone: Vh
        },
        isOwn: Oh
      } = hh;
      const {
        t: Zh,
        selectedLanguage: Rh
      } = (0, kh.D)(), nh = (0, wh.e)(Zh, Bh.buyerName, Bh.byCreator, Oh);
      return (0, lh.jsxs)(Th.c, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, lh.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, lh.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: null !== bh && void 0 !== bh ? bh : nh
          }), (0, lh.jsxs)("span", {
            className: "CreatorPayoutLineWhere",
            children: [void 0 !== bh && (0, lh.jsx)("span", {
              className: "CreatorPayoutLineWho",
              children: (0, lh.jsx)("span", {
                className: "CreatorPayoutLineBuyer",
                children: nh
              })
            }), (0, lh.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, mh.b)(Rh.code, Bh.at)
            })]
          })]
        }), (0, lh.jsxs)("span", {
          className: vh()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== Vh
          }),
          children: [(0, lh.jsx)(Wh.n, {}), xh.toLocaleString(), null !== Vh && (0, lh.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: Zh(`creatorPayout:reason_${Vh}`)
          })]
        })]
      })
    }));

    function ih(hh) {
      var bh;
      let {
        name: Bh,
        isOwn: Vh,
        getPage: Oh,
        close: vh
      } = hh;
      const {
        t: Wh
      } = (0, kh.D)(), {
        isUserContextUpdating: Th
      } = (0, th.e)(), [Xh, Kh] = (0, xh.useState)(0), [mh, wh] = (0, fh.g)((async () => await Oh(null)), [Oh, Xh], !Th, "Failed to load a creator's sales"), [ih, Yh] = (0, xh.useState)(!1), [Qh, Lh] = (0, xh.useState)(!1), ph = "loaded" === mh.status ? mh.data : null, dh = null !== (bh = null === ph || void 0 === ph ? void 0 : ph.before) && void 0 !== bh ? bh : null;
      return (0, lh.jsx)(oh.h, {
        close: vh,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: Bh
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, lh.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === mh.status && (0, lh.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, lh.jsx)(nh.c, {})
          }), "error" === mh.status && (0, lh.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [Wh("creatorMonetise:salesOfFailed"), (0, lh.jsx)(Hh.c, {
              onClick: () => {
                Kh((hh => hh + 1))
              },
              children: Wh("general:tryAgain")
            })]
          }), null !== ph && 0 === ph.sales.length && (0, lh.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: Wh("creatorMonetise:salesOfNone")
          }), void 0 !== (null === ph || void 0 === ph ? void 0 : ph.totals) && ph.sales.length > 0 && (0, lh.jsx)("p", {
            className: "CreatorSkuSalesTotals",
            children: Wh(ph.totals.undone > 0 ? "creatorMonetise:salesOfTotalUndone" : "creatorMonetise:rowSales", {
              count: ph.totals.sold,
              undone: ph.totals.undone
            })
          }), null !== ph && ph.sales.length > 0 && (0, lh.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: ph.sales.map((hh => (0, lh.jsx)(Ch, {
              sale: hh,
              isOwn: Vh
            }, hh.index)))
          }), null !== dh && (0, lh.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [Qh && (0, lh.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: Wh("creatorMonetise:salesOfFailed")
            }), (0, lh.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: ih,
              onClick: () => {
                var hh;
                hh = dh, Yh(!0), Lh(!1), Oh(hh).then((bh => {
                  wh((Bh => Bh.before === hh ? {
                    ...Bh,
                    sales: [...Bh.sales, ...bh.sales],
                    before: bh.before
                  } : Bh))
                })).catch((hh => {
                  console.error("Failed to load more of a creator's sales", hh), Lh(!0)
                })).finally((() => {
                  Yh(!1)
                }))
              },
              children: [Wh("creatorPayout:showMore", {
                count: Math.min(dh, Zh.I)
              }), (0, lh.jsx)(Rh.b, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function Yh(hh) {
      let {
        schematicId: bh,
        sku: Bh,
        name: Vh,
        isOwn: kh,
        close: Oh
      } = hh;
      const {
        userContext: vh
      } = (0, th.e)(), Zh = (0, xh.useCallback)((hh => (0, Kh.z)(vh, bh, Bh, hh)), [vh, bh, Bh]);
      return (0, lh.jsx)(ih, {
        name: Vh,
        isOwn: kh,
        getPage: Zh,
        close: Oh
      })
    }

    function Qh(hh) {
      let {
        schematicId: bh,
        name: Bh,
        onSold: Vh,
        close: kh
      } = hh;
      const {
        userContext: Oh
      } = (0, th.e)(), vh = (0, xh.useCallback)((async hh => {
        const Bh = await (0, Kh.i)(Oh, bh, hh);
        return null === hh && (Vh(Bh.sold), (0, Xh.b)(Oh, bh, Bh.sold)), {
          sales: Bh.sales.map((hh => {
            var bh;
            return {
              ...hh,
              title: null !== (bh = hh.productName) && void 0 !== bh ? bh : hh.sku
            }
          })),
          before: Bh.before,
          totals: {
            sold: Bh.sold,
            undone: Bh.undone
          }
        }
      }), [Oh, bh, Vh]);
      return (0, lh.jsx)(ih, {
        name: Bh,
        isOwn: !1,
        getPage: vh,
        close: kh
      })
    }

    function Lh(hh) {
      let {
        count: bh,
        analyticsId: Bh,
        renderPopup: Oh
      } = hh;
      const {
        t: vh
      } = (0, kh.D)(), [Zh, Rh] = (0, xh.useState)(!1);
      return (0, lh.jsxs)(lh.Fragment, {
        children: [null !== bh && (0, lh.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Vh.getAnalyticsClickAttributes)({
            id: Bh
          }),
          onClick: () => {
            Rh(!0)
          },
          children: vh("creatorMonetise:rowSales", {
            count: bh
          })
        }), Zh && Oh((() => {
          Rh(!1)
        }))]
      })
    }

    function ph(hh) {
      let {
        schematicId: bh,
        sku: Bh,
        name: xh,
        count: Vh,
        isOwn: kh
      } = hh;
      return (0, lh.jsx)(Lh, {
        count: Vh,
        analyticsId: "studio_monetise.product_sales",
        renderPopup: hh => (0, lh.jsx)(Yh, {
          schematicId: bh,
          sku: Bh,
          name: xh,
          isOwn: kh,
          close: hh
        })
      })
    }

    function dh(hh) {
      let {
        schematicId: bh,
        name: Bh,
        count: Vh
      } = hh;
      const [kh, Oh] = (0, xh.useState)(Vh);
      return (0, xh.useEffect)((() => {
        Oh(Vh)
      }), [Vh]), (0, lh.jsx)(Lh, {
        count: kh,
        analyticsId: "studio_monetise.game_sales",
        renderPopup: hh => (0, lh.jsx)(Qh, {
          schematicId: bh,
          name: Bh,
          onSold: Oh,
          close: hh
        })
      })
    }
  },
  10501: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      i: () => oh,
      j: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1467),
      Oh = Bh(10453),
      vh = Bh(10464),
      Zh = Bh(10232),
      Rh = Bh(1364);

    function nh(hh) {
      let {
        product: bh,
        inReviewQueue: Bh
      } = hh;
      const {
        t: xh
      } = (0, kh.D)();
      return (0, Rh.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, Oh.h)(bh, Bh).map((hh => (0, Rh.jsx)("span", {
          className: Vh()("CreatorProductBadge", `CreatorProductBadge_${hh}`),
          children: xh(`creatorMonetise:badge_${hh}`)
        }, hh)))
      })
    }

    function oh(hh) {
      let {
        product: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)();
      return null === bh.rejectionReason ? null : (0, Rh.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === bh.rejectionReason ? Bh("creatorMonetise:rejectedNoReason") : Bh("creatorMonetise:rejectedBecause", {
          reason: bh.rejectionReason
        })
      })
    }

    function Wh(hh) {
      let {
        product: bh,
        action: Bh
      } = hh;
      const {
        t: xh
      } = (0, kh.D)(), Vh = function(hh) {
        return "approved" === hh.status ? null !== hh.draft ? null : (0, Oh.k)(hh) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, Oh.w)(hh) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === hh.status ? "creatorMonetise:statusLine_rejected" : "disabled" === hh.status ? "product" === hh.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === hh.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(bh), Wh = (0, Oh.w)(bh);
      return (0, Rh.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, Rh.jsx)(nh, {
          product: bh,
          inReviewQueue: !1
        }), null !== Vh && (0, Rh.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [Wh && (0, Rh.jsx)(Zh.b, {
            translationKey: Vh
          }), !Wh && xh(Vh)]
        }), null !== bh.draft && null !== bh.live && (0, Rh.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [xh("creatorMonetise:sellingNow", {
            name: bh.live.name
          }), (0, Rh.jsx)(vh.g, {
            kind: bh.kind,
            price: bh.live.price
          })]
        }), (0, Rh.jsx)(oh, {
          product: bh
        }), Bh]
      })
    }
  },
  10232: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh
    });
    Bh(10190);
    var xh = Bh(1467),
      Vh = Bh(2253),
      kh = Bh(10183),
      Oh = Bh(1364);
    const vh = "help@bloxd.io";

    function Zh(hh) {
      let {
        translationKey: bh
      } = hh;
      const {
        t: Bh
      } = (0, xh.D)(), Zh = (0, kh.l)(), [Rh, nh] = (0, Vh.c)(Bh, bh, "email");
      return (0, Oh.jsxs)(Oh.Fragment, {
        children: [Rh, Zh && (0, Oh.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff",
          children: vh
        }), !Zh && (0, Oh.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${vh}`,
          children: vh
        }), nh]
      })
    }
  },
  10456: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh,
      e: () => Wh
    });
    var xh = Bh(52),
      Vh = Bh(10251),
      kh = Bh(1388),
      Oh = Bh(10240);
    const vh = 3e4,
      Zh = 3e5;

    function Rh(hh) {
      const bh = [];
      for (let Bh = 0; Bh < hh.length; Bh += Vh.i) bh.push(hh.slice(Bh, Bh + Vh.i));
      return bh
    }
    const nh = new WeakMap;
    async function oh(hh, bh, Bh) {
      var xh, Vh;
      const kh = nh.get(hh),
        Oh = await (null === kh || void 0 === kh || null === (xh = kh.get(bh)) || void 0 === xh ? void 0 : xh.answer);
      (null === Oh || void 0 === Oh || null === (Vh = Oh.get(bh)) || void 0 === Vh ? void 0 : Vh.sold) !== Bh && (null === kh || void 0 === kh || kh.delete(bh))
    }

    function Wh(hh) {
      const {
        userContext: bh
      } = (0, kh.e)(), [Bh, Vh] = (0, xh.useState)(new Map), [oh, Wh] = (0, xh.useState)(new Map), Th = hh.map((hh => {
        let {
          schematicId: bh
        } = hh;
        return bh
      })).join(",");
      return (0, xh.useEffect)((() => {
        if ("" === Th) return;
        const hh = Th.split(",");
        let Bh = !1;
        for (const vh of function(hh, bh) {
            var Bh;
            const xh = Date.now(),
              Vh = null !== (Bh = nh.get(hh)) && void 0 !== Bh ? Bh : new Map;
            nh.set(hh, Vh);
            const kh = async bh => {
              const Bh = new Map;
              try {
                for (const xh of await (0, Oh.q)(hh, bh)) Bh.set(xh.schematicId, xh)
              } catch (xh) {
                console.error("Failed to load games' sales counts", xh)
              }
              for (const hh of bh) Bh.has(hh) || Vh.delete(hh);
              return Bh
            }, vh = bh.filter((hh => {
              var bh, Bh;
              return xh - (null !== (bh = null === (Bh = Vh.get(hh)) || void 0 === Bh ? void 0 : Bh.readAt) && void 0 !== bh ? bh : -1 / 0) >= Zh
            }));
            for (const Oh of Rh(vh)) {
              const hh = kh(Oh);
              for (const bh of Oh) Vh.set(bh, {
                readAt: xh,
                answer: hh
              })
            }
            return [...new Set(bh.map((hh => Vh.get(hh).answer)))]
          }(bh, hh)) vh.then((hh => {
          Bh || Vh((bh => new Map([...bh, ...hh])))
        }));
        const xh = () => {
          (async function(hh, bh) {
            const Bh = await Promise.all(Rh(bh).map((bh => (0, Oh.m)(hh, bh))));
            return new Map(Bh.flat().map((hh => {
              let {
                schematicId: bh,
                players: Bh
              } = hh;
              return [bh, Bh]
            })))
          })(bh, hh).then((hh => {
            Bh || Wh(hh)
          })).catch((hh => {
            console.error("Failed to load games' live players", hh)
          }))
        };
        xh();
        const kh = setInterval(xh, vh);
        return () => {
          Bh = !0, clearInterval(kh)
        }
      }), [bh, Th]), hh => {
        var bh, xh;
        return {
          counts: null !== (bh = Bh.get(hh)) && void 0 !== bh ? bh : null,
          players: null !== (xh = oh.get(hh)) && void 0 !== xh ? xh : null
        }
      }
    }
  },
  10479: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th,
      f: () => Wh,
      j: () => nh,
      k: () => Hh,
      l: () => Zh,
      m: () => Th,
      o: () => Rh,
      r: () => oh,
      u: () => vh
    });
    var xh = Bh(1804),
      Vh = Bh(10256),
      kh = Bh(10240);
    async function Oh(hh, bh, Bh) {
      try {
        const hh = await Bh();
        return "saved" === hh.outcome ? {
          product: hh.product,
          problemKey: null
        } : "deleted" === hh.outcome || "conflict" === hh.outcome && null === hh.product ? {
          deleted: bh
        } : {
          product: "conflict" === hh.outcome ? hh.product : null,
          problemKey: (0, Vh.s)(hh, !1).key
        }
      } catch (xh) {
        return console.error(`Failed to ${hh} a creator product`, xh), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function vh(hh, bh, Bh) {
      return await Oh("turn on or off", bh, (() => (0, kh.D)(hh, {
        schematicId: bh.schematicId,
        sku: bh.sku,
        enabled: Bh,
        expectedVersion: bh.version
      })))
    }
    async function Zh(hh, bh) {
      return await Oh("delete", bh, (() => (0, kh.c)(hh, {
        schematicId: bh.schematicId,
        sku: bh.sku,
        expectedVersion: bh.version,
        submittedAt: bh.submittedAt,
        reviewedAt: bh.reviewedAt
      })))
    }
    async function Rh(hh, bh, Bh) {
      return await Oh("resubmit", bh, (() => (0, kh.H)(hh, {
        schematicId: bh.schematicId,
        sku: bh.sku,
        kind: bh.kind,
        listing: Bh,
        expectedVersion: bh.version
      })))
    }
    async function nh(hh) {
      var bh, Bh;
      return !0 === await xh.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (bh = null === (Bh = hh.draft) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : hh.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function oh(hh, bh, Bh, xh) {
      return await Oh(Bh, bh, (() => (0, kh.A)(hh, {
        schematicId: bh.schematicId,
        sku: bh.sku,
        decision: Bh,
        reason: xh,
        expectedVersion: bh.version,
        submittedAt: bh.submittedAt
      })))
    }
    async function Wh(hh) {
      var bh, Bh;
      const Vh = await xh.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (bh = null === (Bh = hh.draft) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : hh.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof Vh && "submit" === (null === Vh || void 0 === Vh ? void 0 : Vh.type) ? Vh.value.trim() : null
    }

    function Th(hh, bh) {
      var Bh, xh;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${bh?"stopLineDev":"stopLine"}_${hh.kind}`,
        textOpts: {
          title: {
            name: null !== (Bh = null === (xh = hh.live) || void 0 === xh ? void 0 : xh.name) && void 0 !== Bh ? Bh : hh.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function Hh(hh) {
      return !0 === await xh.NotificationProvider.showPromptPopup(Th(hh, !0)).getResult()
    }

    function th(hh) {
      xh.NotificationProvider.showAlertPopup({
        title: hh
      })
    }
  },
  10256: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => nh,
      e: () => Wh,
      i: () => vh,
      j: () => fh,
      k: () => th,
      m: () => Rh,
      q: () => Th,
      s: () => wh,
      v: () => Kh,
      z: () => Xh
    });
    var xh = Bh(10251),
      Vh = Bh(10266),
      kh = Bh(10262),
      Oh = Bh(10453);
    const vh = {
        nameMax: xh.A,
        descriptionMax: xh.o,
        productMin: xh.C.product.min.toLocaleString(),
        productMax: xh.C.product.max.toLocaleString(),
        membershipMin: xh.C.membership.min,
        membershipMax: xh.C.membership.max,
        skusMax: xh.x,
        pendingMax: xh.r
      },
      Zh = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function Rh(hh, bh) {
      var Bh;
      return null !== (Bh = (0, kh.m)(bh)) && void 0 !== Bh ? Bh : Zh[hh]
    }

    function nh(hh) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: Zh[hh],
        price: String(xh.C[hh].min)
      }
    }

    function oh(hh) {
      var bh;
      return null !== (bh = hh.draft) && void 0 !== bh ? bh : hh.live
    }

    function Wh(hh) {
      const bh = oh(hh);
      return null === bh ? {
        ...nh(hh.kind),
        sku: hh.sku
      } : {
        sku: hh.sku,
        name: bh.name,
        description: bh.description,
        icon: bh.icon,
        price: String(bh.price)
      }
    }

    function Th(hh) {
      return hh.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, xh.E).replace(/_+$/, "")
    }

    function Hh(hh) {
      const bh = hh.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(bh) ? Number(bh.replace(/[,.']/g, "")) : NaN
    }

    function th(hh) {
      return {
        name: hh.name.trim(),
        description: hh.description.trim(),
        icon: hh.icon,
        price: Hh(hh.price)
      }
    }

    function fh(hh, bh, Bh) {
      const kh = {};
      null !== Bh && ((0, xh.M)(bh.sku) ? Bh.some((hh => hh.sku === bh.sku)) && (kh.sku = "creatorMonetise:skuTaken") : kh.sku = "" === bh.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const Oh = bh.name.trim();
      "" === Oh ? kh.name = "creatorMonetise:nameMissing" : Oh.length > xh.A && (kh.name = "creatorMonetise:nameTooLong"), bh.description.trim().length > xh.o && (kh.description = "creatorMonetise:descriptionTooLong");
      const {
        min: vh,
        max: Zh
      } = xh.C[hh], Rh = Hh(bh.price);
      return Rh >= vh && Rh <= Zh || (kh.price = `creatorMonetise:priceRange_${hh}`), (0, Vh.n)(bh.icon) || (kh.icon = "creatorMonetise:iconMissing"), kh
    }

    function Xh(hh, bh) {
      const Bh = oh(hh);
      return null !== Bh && 0 === (0, Oh.g)(Bh, bh).length
    }

    function Kh(hh, bh) {
      return null !== hh && Xh(hh, th(bh))
    }

    function mh(hh) {
      switch (hh.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${hh.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", hh), "creatorMonetise:saveFailed"
    }

    function wh(hh, bh) {
      if ("invalid" === hh.outcome) switch (hh.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: hh.problem, key: `creatorMonetise:invalid_${hh.problem}`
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
      return "conflict" === hh.outcome && bh ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: mh(hh)
      }
    }
  },
  10245: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      f: () => Vh
    });
    var xh = Bh(10251);

    function Vh(hh, bh) {
      return hh.some((hh => hh.sku === bh.sku)) ? hh.map((hh => hh.sku === bh.sku ? bh : hh)) : [...hh, bh]
    }

    function kh(hh) {
      return hh.reduce(((hh, bh) => hh + bh.products.filter(xh.m).length), 0)
    }
  },
  10262: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      f: () => th,
      i: () => vh,
      j: () => Zh,
      m: () => Xh
    });
    var xh = Bh(10266),
      Vh = Bh(10274),
      kh = Bh(10125);
    const Oh = 120;

    function vh(hh) {
      return hh.replace(/-/g, " ")
    }

    function Zh(hh) {
      return vh(hh.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function Rh(hh, bh) {
      const Bh = [
        [],
        [],
        []
      ];
      for (const xh of hh) {
        const hh = vh(xh.toLowerCase()),
          Vh = hh.indexOf(bh); - 1 !== Vh && Bh[hh === bh ? 0 : 0 === Vh || " " === hh[Vh - 1] ? 1 : 2].push(xh)
      }
      return Bh
    }

    function nh(hh, bh) {
      if ("" === bh) {
        const bh = "items" === hh ? (0, xh.c)() : Vh.g;
        return {
          shown: "items" === hh ? bh.slice(0, Oh) : bh,
          total: bh.length
        }
      }
      const Bh = Rh((0, xh.c)(), bh),
        kh = Rh(Vh.g, bh),
        vh = [];
      let Zh = Oh;
      for (let xh = 0; xh < Bh.length; xh++) {
        const hh = Bh[xh].slice(0, Zh);
        Zh -= hh.length, vh.push(...kh[xh], ...hh)
      }
      return {
        shown: vh,
        total: Bh.flat().length + kh.flat().length
      }
    }

    function oh(hh) {
      return Zh(hh).split(" ").map((hh => hh.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const Wh = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function Th(hh) {
      const bh = new Map;
      for (const Bh of hh) {
        const hh = oh(Bh).join(" ");
        bh.has(hh) || bh.set(hh, Bh)
      }
      return bh
    }
    let Hh = null;

    function th() {
      return Hh ??= {
        items: Th((0, xh.c)()),
        symbols: Th(Vh.g.filter((hh => Wh.has(hh))))
      }, Hh
    }

    function fh(hh, bh) {
      for (let Bh = hh.length; Bh > 0; Bh--)
        for (let xh = hh.length - Bh; xh >= 0; xh--) {
          const Vh = hh.slice(xh, xh + Bh),
            Oh = Vh[Bh - 1];
          for (const hh of new Set([(0, kh.g)(Oh), Oh])) {
            const Bh = bh.get([...Vh.slice(0, -1), hh].join(" "));
            if (void 0 !== Bh) return Bh
          }
        }
    }

    function Xh(hh) {
      var bh, Bh;
      const {
        items: xh,
        symbols: Vh
      } = th(), kh = oh(hh);
      return null !== (bh = null !== (Bh = fh(kh, xh)) && void 0 !== Bh ? Bh : fh(kh, Vh)) && void 0 !== bh ? bh : null
    }
  },
  10453: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Rh,
      g: () => th,
      h: () => Vh,
      j: () => oh,
      k: () => kh,
      o: () => nh,
      r: () => vh,
      s: () => Oh,
      w: () => Zh,
      z: () => Th
    });
    var xh = Bh(10251);

    function Vh(hh, bh) {
      const Bh = [];
      return "disabled" === hh.status ? Bh.push(hh.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === hh.status || "pendingReview" === hh.status && !bh) && Bh.push(hh.status), null === hh.draft || null === hh.live || bh ? kh(hh) && Bh.push("changeRejected") : Bh.push("changePending"), Bh
    }

    function kh(hh) {
      return ("approved" === hh.status || "disabled" === hh.status) && null !== hh.rejectionReason
    }

    function Oh(hh) {
      return null !== hh.rejectionReason
    }

    function vh(hh) {
      return "disabled" === hh.status && !hh.disabledByDeveloper
    }

    function Zh(hh) {
      return "disabled" === hh.status && hh.disabledByDeveloper
    }

    function Rh(hh, bh) {
      return bh ? Zh(hh) : vh(hh)
    }

    function nh(hh, bh) {
      return "approved" === hh.status || Rh(hh, bh) || bh && vh(hh)
    }

    function oh(hh) {
      return (0, xh.m)(hh) || nh(hh, !0)
    }
    const Wh = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function Th(hh) {
      return [...hh].sort(((hh, bh) => {
        const Bh = Oh(hh) ? 0 : 1,
          Vh = Oh(bh) ? 0 : 1,
          kh = (0, xh.m)(hh) ? 0 : 1,
          vh = (0, xh.m)(bh) ? 0 : 1;
        return Bh - Vh || Wh[hh.status] - Wh[bh.status] || kh - vh || (hh.sku < bh.sku ? -1 : hh.sku > bh.sku ? 1 : 0)
      }))
    }
    const Hh = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function th(hh, bh) {
      return Hh.filter((Bh => hh[Bh] !== bh[Bh]))
    }
  },
  10240: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => oh,
      D: () => Rh,
      H: () => Zh,
      J: () => ih,
      K: () => Yh,
      L: () => lh,
      N: () => Hh,
      c: () => nh,
      e: () => Ch,
      i: () => Kh,
      m: () => wh,
      q: () => mh,
      r: () => th,
      u: () => Wh,
      v: () => Th,
      z: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(1965),
      kh = Bh(1388),
      Oh = Bh(10051),
      vh = Bh(10245);
    async function Zh(hh, bh) {
      return await Vh.c.makeSocialApiRequest("/social/creator-products/upsert", hh, bh)
    }
    async function Rh(hh, bh) {
      return await Vh.c.makeSocialApiRequest("/social/creator-products/set-enabled", hh, bh)
    }
    async function nh(hh, bh) {
      return await Vh.c.makeSocialApiRequest("/social/creator-products/delete", hh, bh)
    }
    async function oh(hh, bh) {
      return await Vh.c.makeSocialApiRequest("/social/creator-products/review", hh, bh)
    }
    async function Wh(hh, bh) {
      const Bh = await Vh.c.makeSocialApiRequest("/social/creator-products/review-queue", hh, {
        cursor: bh
      }, {
        retries: 2
      });
      if ("ok" !== Bh.outcome) throw new Error(`Creator product review queue answered ${Bh.outcome}`);
      return {
        items: Bh.items,
        cursor: Bh.cursor
      }
    }
    async function Th(hh, bh, Bh) {
      const xh = await Vh.c.makeSocialApiRequest("/social/creator-products/on-sale", hh, void 0 === Bh ? {
        cursor: bh
      } : {
        cursor: bh,
        schematicId: Bh
      }, {
        retries: 2
      });
      if ("ok" !== xh.outcome) throw new Error(`Creator products on sale answered ${xh.outcome}`);
      return {
        items: xh.items,
        gamesWithMore: xh.gamesWithMore,
        cursor: xh.cursor
      }
    }

    function Hh(hh) {
      const {
        userContext: bh,
        isUserContextUpdating: Bh
      } = (0, kh.e)();
      return (0, Oh.d)((async () => {
        const Bh = await Vh.c.makeSocialApiRequest("/social/creator-sales/summary", bh, {
          schematicId: hh
        }, {
          retries: 2
        });
        if ("ok" !== Bh.outcome) throw new Error(`Creator sales summary answered ${Bh.outcome}`);
        return Bh.summary
      }), [bh, hh], !Bh, "Failed to load creator sales")
    }
    async function th(hh, bh, Bh) {
      const xh = await Vh.c.makeSocialApiRequest("/social/creator-sales/members", hh, {
        schematicId: bh,
        sku: Bh
      }, {
        retries: 2
      });
      if ("ok" !== xh.outcome) throw new Error(`Creator membership members answered ${xh.outcome}`);
      return xh.members
    }
    async function fh(hh, bh, Bh, xh) {
      const kh = await Vh.c.makeSocialApiRequest("/social/creator-sales/of-sku", hh, {
        schematicId: bh,
        sku: Bh,
        before: xh
      }, {
        retries: 2
      });
      if ("ok" !== kh.outcome) throw new Error(`Creator sku sales answered ${kh.outcome}`);
      return kh.page
    }
    async function Xh(hh, bh, Bh, xh) {
      const kh = await Vh.c.makeSocialApiRequest(bh, hh, Bh, {
        retries: xh
      });
      if ("ok" !== kh.outcome) throw new Error(`${bh} answered ${kh.outcome}`);
      return kh
    }
    async function Kh(hh, bh, Bh) {
      return (await Xh(hh, "/social/creator-sales/of-game", {
        schematicId: bh,
        before: Bh
      }, 2)).page
    }
    async function mh(hh, bh) {
      return (await Xh(hh, "/social/creator-sales/counts", {
        schematicIds: bh
      }, 2)).games
    }
    async function wh(hh, bh) {
      return (await Xh(hh, "/social/creator-products/live-players", {
        schematicIds: bh
      }, 0)).games
    }

    function lh(hh, bh) {
      const {
        userContext: Bh,
        isUserContextUpdating: xh
      } = (0, kh.e)();
      return (0, Oh.d)((async () => {
        const bh = await Vh.c.makeSocialApiRequest("/social/creator-payout/progress", Bh, void 0 === hh ? {} : {
          ownerDbId: hh
        }, {
          retries: 2
        });
        if ("ok" !== bh.outcome) throw new Error(`Creator payout progress answered ${bh.outcome}`);
        return bh.progress
      }), [Bh, hh], bh && !xh, "Failed to load creator payout progress")
    }
    async function Ch(hh, bh) {
      const Bh = await Vh.c.makeSocialApiRequest("/social/creator-products/list", hh, {
        schematicId: bh
      }, {
        retries: 2
      });
      if ("ok" !== Bh.outcome) throw new Error(`Creator products answered ${Bh.outcome}`);
      return {
        schematicId: bh,
        ownerDbId: Bh.ownerDbId,
        products: Bh.products
      }
    }

    function ih(hh) {
      const {
        userContext: bh,
        isUserContextUpdating: Bh
      } = (0, kh.e)(), [Vh, Zh] = (0, Oh.g)((async () => await Ch(bh, hh)), [bh, hh], !Bh, "Failed to load creator products", {
        keepOnReload: bh => bh.schematicId === hh
      });
      return {
        state: Vh,
        onProduct: (0, xh.useCallback)((hh => {
          Zh((bh => ({
            ...bh,
            products: (0, vh.f)(bh.products, hh)
          })))
        }), [Zh]),
        onDeleted: (0, xh.useCallback)((hh => {
          Zh((bh => {
            const Bh = bh.products.filter((bh => bh.sku !== hh.sku));
            return {
              ...bh,
              products: Bh
            }
          }))
        }), [Zh])
      }
    }

    function Yh(hh, bh) {
      const {
        userContext: Bh,
        isUserContextUpdating: Zh
      } = (0, kh.e)(), [Rh, nh] = (0, Oh.g)((async () => await async function(hh, bh) {
        const Bh = await Vh.c.makeSocialApiRequest("/social/creator-products/games", hh, void 0 === bh ? {} : {
          ownerDbId: bh
        }, {
          retries: 2
        });
        if ("ok" !== Bh.outcome) throw new Error(`Creator product games answered ${Bh.outcome}`);
        return Bh.games
      }(Bh, hh)), [Bh, hh], bh && !Zh, "Failed to load creator products");
      return {
        state: Rh,
        onProduct: (0, xh.useCallback)((hh => {
          nh((bh => bh.map((bh => bh.schematicId !== hh.schematicId ? bh : {
            ...bh,
            products: (0, vh.f)(bh.products, hh)
          }))))
        }), [nh])
      }
    }
  },
  10493: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    var xh = Bh(1467);

    function Vh(hh, bh) {
      const Bh = new Date(bh).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, xh.g)(hh, "creatorPayout:salesTitle", bh, {
        day: "numeric",
        month: "short",
        year: Bh,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10470: (hh, bh, Bh) => {
    function xh(hh, bh, Bh, xh) {
      return Bh && xh ? hh("creatorPayout:buyerYou") : null !== bh && void 0 !== bh ? bh : hh("creatorPayout:buyerDeleted")
    }
    Bh.d(bh, {
      e: () => xh
    })
  },
  8411: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh
    });
    var xh = Bh(52);
    let Vh = null;

    function kh() {
      const [hh, bh] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        let hh = !1;
        return Vh ??= Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(39), Bh.e(179)]).then((() => Bh(43419))), Vh.then((Bh => {
          hh || bh(Bh)
        }), (hh => {
          console.error("Could not load the default textures", hh), Vh = null
        })), () => {
          hh = !0
        }
      }), []), hh
    }
  },
  10281: (hh, bh, Bh) => {
    function xh(hh) {
      let bh = kh[hh];
      const Bh = hh.split(" ");
      if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
        const hh = Bh.join(" "),
          xh = Vh[hh];
        xh && (bh = xh)
      }
      return bh
    }
    Bh.d(bh, {
      e: () => kh,
      g: () => xh
    });
    const Vh = {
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
      kh = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10438: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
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
  10266: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      g: () => Xh,
      i: () => Hh,
      j: () => oh,
      n: () => Wh
    });
    var xh = Bh(10274),
      Vh = Bh(10283),
      kh = Bh(10281),
      Oh = Bh(119);
    const vh = new Set(["Air", "Unloaded", "temp"]),
      Zh = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Rh = new Set(xh.g);

    function nh(hh) {
      var bh;
      return !vh.has(hh) && !Zh.test(hh) && (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.name) === hh
    }

    function oh(hh) {
      return Rh.has(hh)
    }

    function Wh(hh) {
      return nh(hh) || oh(hh)
    }
    const Th = ["SuperGem", "MemberCore"];

    function Hh(hh) {
      return Th.includes(hh)
    }
    let th = null;

    function fh() {
      return null === th && (Vh.e.finish(), th = Object.keys(Vh.f).filter(nh).sort(((hh, bh) => Number(void 0 === Vh.f[hh].type) - Number(void 0 === Vh.f[bh].type)))), th
    }

    function Xh(hh) {
      var bh, Bh;
      return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
    }
  },
  10251: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Oh,
      C: () => Zh,
      E: () => xh,
      I: () => Hh,
      M: () => kh,
      e: () => Th,
      i: () => th,
      m: () => Wh,
      o: () => vh,
      r: () => oh,
      v: () => Rh,
      x: () => nh
    });
    const xh = 32,
      Vh = new RegExp(`^[a-z0-9_]{1,${xh}}$`);

    function kh(hh) {
      return "string" === typeof hh && Vh.test(hh)
    }
    const Oh = 40,
      vh = 200,
      Zh = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      Rh = {
        product: 30,
        membership: 5
      },
      nh = 100,
      oh = 20;

    function Wh(hh) {
      return void 0 !== hh.draft && null !== hh.draft && "rejected" !== hh.status
    }

    function Th(hh) {
      return void 0 === hh.live || null === hh.live
    }
    const Hh = 50,
      th = 50
  },
  10274: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      g: () => Vh
    });
    const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10422: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      g: () => kh
    });
    var xh = Bh(10324);
    const Vh = "Air",
      kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);