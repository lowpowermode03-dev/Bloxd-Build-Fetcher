export const id = 181;
export const ids = [181];
export const modules = {
  10241: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      f: () => Yt
    });
    var kt = Bt(5139),
      St = Bt(3929),
      Nt = Bt(5393),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        item: rt
      } = tt;
      if ("giftVoucher" === rt.kind) {
        const tt = (0, kt.b)(rt.pack);
        return null === tt ? null : (0, gt.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: tt,
          alt: "",
          draggable: !1
        })
      }
      const Bt = function(tt) {
        switch (tt.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: tt.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: tt.currency, amount: tt.amount
            };
          default:
            return null
        }
      }(rt);
      return null === Bt ? null : (0, gt.jsx)(Nt.b, {
        reward: Bt
      })
    }

    function Yt(tt, rt) {
      switch (tt.kind) {
        case "giftVoucher":
          return {
            title: (0, St.h)(tt.pack), detail: rt("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: rt("metaInventory:xpBoostTitle", {
              multiplier: tt.multiplier
            }), detail: rt("metaInventory:xpBoostDetail", {
              minutes: tt.minutes
            })
          };
        case "gameGold":
          return {
            title: rt(`metaInventory:goldTitle_${tt.currency}`, {
              amount: tt.amount
            }), detail: rt(`metaInventory:goldArrives_${tt.currency}`)
          }
      }
    }
  },
  10218: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Vt
    });
    Bt(10227);
    var kt = Bt(69),
      St = Bt(790),
      Nt = Bt(7762),
      gt = Bt(1452),
      Lt = Bt(2153),
      Yt = Bt(1815),
      Dt = Bt(1912),
      dt = Bt(1977),
      xt = Bt(1902),
      nt = Bt(10233),
      Ut = Bt(1366),
      Mt = Bt(6787),
      it = Bt(1525),
      Wt = Bt(2139),
      ft = Bt(1781),
      Kt = Bt(3929),
      Zt = Bt(5572),
      Xt = Bt(2241),
      Qt = Bt(5471),
      wt = Bt(5475),
      ht = Bt(10241),
      Ot = Bt(5387),
      jt = Bt(1338);

    function Pt(tt) {
      let {
        item: rt,
        close: Bt
      } = tt;
      const {
        t: St
      } = (0, gt.B)(), {
        userContext: Nt
      } = (0, Ut.e)(), {
        friends: Dt
      } = (0, Wt.p)(), dt = (0, kt.useMemo)((() => (0, Wt.h)(Dt).slice(0, 5)), [Dt]), [nt, Mt] = (0, kt.useState)(""), [ft, Pt] = (0, kt.useState)(null), [ct, bt] = (0, kt.useState)(null), mt = (0, kt.useRef)(null), yt = (0, wt.h)(), {
        suggestions: Ft,
        loaded: pt
      } = (0, wt.i)({
        selfName: Nt.getPlayerName(),
        max: yt ? void 0 : 0
      }), [st, Ct] = (0, kt.useState)(null), {
        showPicker: Vt,
        showChooseFriendLink: Tt,
        typeNameInstead: ut,
        chooseFriendInstead: Jt
      } = (0, wt.f)({
        pickerOn: yt,
        suggestions: Ft,
        loaded: pt,
        typedName: !1,
        friendChosen: !1,
        inputRef: mt
      }), At = async tt => {
        const kt = tt.trim();
        if ("" === kt || null !== ft) return;
        Pt(kt), bt(null);
        const gt = await (0, Ot.d)(Nt, rt.id, kt);
        if (Pt(null), "gifted" === gt) return Lt.m.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: kt
          }
        }), void Bt();
        bt(St(`metaInventory:giftError_${gt}`))
      };
      return (0, jt.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, jt.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, jt.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, jt.jsx)(ht.d, {
              item: rt
            })
          }), (0, jt.jsxs)("div", {
            children: [(0, jt.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: St("metaInventory:giftTitle", {
                name: (0, Kt.h)(rt.pack)
              })
            }), (0, jt.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: St("metaInventory:giftFree")
            })]
          })]
        }), Vt && (0, jt.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, jt.jsx)(Qt.e, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: Ft,
            loaded: pt,
            chosenName: st,
            onChoose: tt => {
              Ct(tt.name), bt(null)
            },
            onTypeNameInstead: () => {
              Mt(""), bt(null), ut()
            },
            disabled: null !== ft
          }), (0, jt.jsx)(xt.g, {
            disabled: null !== ft || null === st,
            loading: null !== ft && ft === st,
            onClick: () => {
              null !== st && At(st)
            },
            children: St("metaInventory:gift")
          })]
        }), !yt && dt.map((tt => tt.isError ? null : (0, jt.jsx)(Zt.d, {
          playerSocialPreview: tt,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, jt.jsx)(xt.g, {
            disabled: null !== ft,
            loading: ft === tt.name,
            onClick: () => {
              At(tt.name)
            },
            children: St("metaInventory:gift")
          })
        }, tt.name))), !Vt && (0, jt.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, jt.jsx)(Xt.e, {
            className: "MetaInventoryGiftPopupInput",
            domRef: mt,
            placeholderText: St("metaInventory:giftSearch"),
            maxLength: it.h,
            ariaLabel: St("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: tt => {
              Mt(tt)
            },
            onEnter: () => {
              At(nt)
            }
          }), (0, jt.jsx)(xt.g, {
            disabled: null !== ft || "" === nt.trim(),
            loading: null !== ft && ft === nt.trim(),
            onClick: () => {
              At(nt)
            },
            children: St("metaInventory:gift")
          })]
        }), Tt && (0, jt.jsx)(Qt.c, {
          disabled: null !== ft,
          onClick: () => {
            Mt(""), bt(null), Jt()
          }
        }), null !== ct && (0, jt.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, jt.jsx)(Yt.b, {
            name: "triangle-exclamation"
          }), " ", ct]
        })]
      })
    }
    var ct = Bt(5311);

    function bt(tt, rt, Bt) {
      if (null === tt.expiresAt) return rt("metaInventory:noExpiry");
      if (tt.expiresAt <= Bt) return rt("metaInventory:expired");
      const kt = (0, ct.c)(Math.ceil((tt.expiresAt - Bt) / 6e4));
      return "blockPass" === tt.source ? rt("metaInventory:expiresWithSeason", {
        time: kt
      }) : rt("metaInventory:expiresIn", {
        time: kt
      })
    }
    var mt = Bt(10248);

    function yt(tt) {
      let {
        item: rt,
        busy: Bt,
        onAct: kt
      } = tt;
      const {
        t: St
      } = (0, gt.B)(), Nt = () => {
        kt(rt)
      };
      switch (rt.kind) {
        case "xpBoost":
          return (0, jt.jsx)(xt.l, {
            className: "MetaInventoryItemAction",
            disabled: Bt,
            onClick: Nt,
            children: St("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, jt.jsx)(xt.g, {
            className: "MetaInventoryItemAction",
            disabled: Bt,
            onClick: Nt,
            children: St("giftVoucher" === rt.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const Ft = new Set;

    function pt(tt) {
      let {
        stack: rt,
        busy: Bt,
        newIds: St,
        onAct: Nt
      } = tt;
      const {
        t: Lt
      } = (0, gt.B)(), [Yt, Dt] = (0, kt.useState)(!1), [dt] = rt.items, nt = rt.items.some((tt => St.has(tt.id))), {
        title: Ut,
        detail: Mt
      } = (0, ht.f)(dt, Lt), it = () => {
        Dt((tt => !tt))
      };
      return (0, jt.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: it,
        children: [nt && (0, jt.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: Lt("metaInventory:new")
        }), (0, jt.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, jt.jsx)(ht.d, {
            item: dt
          }), rt.items.length > 1 && (0, jt.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", rt.items.length]
          })]
        }), (0, jt.jsxs)("div", {
          ...(0, xt.jb)(),
          "data-pad-focusable": !0,
          "aria-expanded": Yt,
          className: "MetaInventoryItemText",
          onClick: tt => {
            tt.stopPropagation(), it()
          },
          children: [(0, jt.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: Ut
          }), (0, jt.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Mt
          }), Yt && (0, jt.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: bt(dt, Lt, Date.now())
          })]
        }), (0, jt.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: tt => {
            tt.stopPropagation()
          },
          children: (0, jt.jsx)(yt, {
            item: dt,
            busy: Bt,
            onAct: Nt
          })
        })]
      })
    }

    function st(tt) {
      let {
        boost: rt
      } = tt;
      const {
        t: Bt
      } = (0, gt.B)();
      return (0, jt.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: Bt("metaInventory:running", {
          multiplier: rt.multiplier,
          minutes: Math.max(1, Math.ceil(rt.endsInMs / 6e4))
        })
      })
    }

    function Ct(tt) {
      let {
        title: rt,
        stacks: Bt,
        busy: kt,
        newIds: St,
        onAct: Nt,
        note: gt
      } = tt;
      return 0 === Bt.length ? null : (0, jt.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, jt.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [rt, gt]
        }), (0, jt.jsx)("div", {
          className: "MetaInventoryGrid",
          children: Bt.map((tt => (0, jt.jsx)(pt, {
            stack: tt,
            busy: kt,
            newIds: St,
            onAct: Nt
          }, tt.key)))
        })]
      })
    }

    function Vt() {
      const {
        t: tt
      } = (0, gt.B)(), rt = (0, dt.useNavigatePreserveSearch)(), {
        userContext: Bt,
        isUserContextUpdating: it
      } = (0, Ut.e)(), Wt = (0, Ot.y)(Bt), Kt = (0, Ot.l)(), [Zt, Xt] = (0, kt.useState)(!1), Qt = (0, nt.b)(), wt = (0, Ot.t)();
      (0, kt.useEffect)((() => {
        wt && rt((0, St.h)({
          name: Bt.getPlayerName()
        }), {
          replace: !0
        })
      }), [wt, rt, Bt]);
      const [ht, ct] = (0, kt.useState)(null);
      (0, kt.useEffect)((() => {
        ct(null)
      }), [Bt]), (0, kt.useEffect)((() => {
        if (null === Wt || null !== ht) return;
        const tt = Wt.items.filter((tt => tt.isNew));
        ct(tt.length < Wt.items.length ? new Set(tt.map((tt => tt.id))) : Ft), (0, Ot.j)(Bt, !0)
      }), [Wt, ht, Bt]);
      const bt = async tt => {
        if ("giftVoucher" !== tt.kind) {
          if (Xt(!0), "xpBoost" === tt.kind) {
            const rt = await (0, Ot.p)(Bt, tt.id);
            Lt.m.showMessage("used" === rt ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(tt.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${rt}`
            })
          } else {
            const rt = await (0, Ot.c)(Bt, tt.id);
            Lt.m.showMessage("claimed" === rt ? {
              translationKey: `metaInventory:goldClaimed_${tt.currency}`,
              params: {
                amount: String(tt.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${rt}`
            })
          }
          Xt(!1)
        } else ! function(tt) {
          ft.NotificationProvider.showCustomPopup({
            body: rt => (0, jt.jsx)(Pt, {
              item: tt,
              close: rt
            })
          })
        }(tt)
      }, yt = tt => {
        bt(tt)
      }, pt = null === Wt ? [] : (0, mt.e)(Wt.items), Vt = function() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        return pt.filter((tt => rt.includes(tt.items[0].kind)))
      }, Tt = null === Wt && (!Kt || it), ut = null !== ht && void 0 !== ht ? ht : Ft;
      return (0, jt.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, jt.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, jt.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Nt})`
            }
          })
        }), (0, jt.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, jt.jsx)(xt.e, {
            onClick: Qt,
            children: tt("general:back")
          })
        }), (0, jt.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, jt.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, jt.jsx)(Mt.b, {}), tt("metaInventory:title")]
          }), Tt && (0, jt.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, jt.jsx)(Dt.c, {})
          }), null === Wt && !Tt && (0, jt.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, jt.jsx)(Yt.b, {
              name: "face-dizzy"
            }), (0, jt.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: tt("metaInventory:loadFailed")
            }), (0, jt.jsx)(xt.g, {
              onClick: () => {
                (0, Ot.n)(Bt)
              },
              children: tt("general:tryAgain")
            })]
          }), null !== Wt && 0 === pt.length && (0, jt.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, jt.jsx)(Mt.b, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, jt.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: tt("metaInventory:empty")
            }), (0, jt.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: tt("metaInventory:emptyDetail")
            })]
          }), null !== Wt && (0, jt.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, jt.jsx)(Ct, {
              title: tt("metaInventory:boosts"),
              stacks: Vt("xpBoost"),
              busy: Zt,
              newIds: ut,
              onAct: yt,
              note: null !== Wt.runningBoost && (0, jt.jsx)(st, {
                boost: Wt.runningBoost
              })
            }), (0, jt.jsx)(Ct, {
              title: tt("metaInventory:toGift"),
              stacks: Vt("giftVoucher"),
              busy: Zt,
              newIds: ut,
              onAct: yt
            }), (0, jt.jsx)(Ct, {
              title: tt("metaInventory:gold"),
              stacks: Vt("gameGold"),
              busy: Zt,
              newIds: ut,
              onAct: yt
            })]
          })]
        })]
      })
    }
  },
  10248: (tt, rt, Bt) => {
    function kt(tt) {
      switch (tt.kind) {
        case "giftVoucher":
          return `voucher:${tt.pack}`;
        case "xpBoost":
          return `boost:${tt.multiplier}:${tt.minutes}`;
        case "gameGold":
          return `gold:${tt.currency}:${tt.amount}`
      }
    }

    function St(tt) {
      const rt = new Map;
      for (const St of tt) {
        var Bt;
        const tt = kt(St);
        rt.set(tt, [...null !== (Bt = rt.get(tt)) && void 0 !== Bt ? Bt : [], St])
      }
      return [...rt.entries()].map((tt => {
        let [rt, Bt] = tt;
        return {
          key: rt,
          items: [...Bt].sort(((tt, rt) => {
            var Bt, kt;
            return (null !== (Bt = tt.expiresAt) && void 0 !== Bt ? Bt : 1 / 0) - (null !== (kt = rt.expiresAt) && void 0 !== kt ? kt : 1 / 0) || tt.createdAt - rt.createdAt
          }))
        }
      }))
    }
    Bt.d(rt, {
      e: () => St
    })
  },
  10237: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt
    });
    var kt = Bt(69),
      St = Bt(1989),
      Nt = Bt(2571),
      gt = Bt(1316);

    function Lt() {
      const tt = (0, St.q)();
      (0, kt.useEffect)((() => {
        Nt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), gt.g.close({
          gameState: "landingPage"
        })
      }), [tt.key])
    }
  },
  10233: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(790),
      St = Bt(1977),
      Nt = Bt(7174),
      gt = Bt(10237),
      Lt = Bt(1366);

    function Yt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const rt = (0, St.useNavigatePreserveSearch)(),
        {
          userContext: Bt
        } = (0, Lt.e)();
      (0, gt.b)();
      const Yt = () => {
        const Nt = (0, St.getPreviousLocation)();
        null !== tt ? rt(Nt === tt ? -1 : tt) : null === Nt || Nt.startsWith("/play") ? rt((0, kt.h)({
          name: Bt.getPlayerName()
        })) : rt(-1)
      };
      return (0, Nt.e)(Yt), Yt
    }
  },
  10227: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);