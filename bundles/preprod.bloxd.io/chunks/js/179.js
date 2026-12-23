export const id = 179;
export const ids = [179];
export const modules = {
  10047: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      d: () => yV
    });
    var kV = FV(5029),
      iV = FV(4052),
      lV = FV(5232),
      fV = FV(1444);

    function KV(VV) {
      let {
        item: GV
      } = VV;
      if ("giftVoucher" === GV.kind) {
        const VV = (0, kV.d)(GV.pack);
        return null === VV ? null : (0, fV.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: VV,
          alt: "",
          draggable: !1
        })
      }
      const FV = function(VV) {
        switch (VV.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: VV.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: VV.currency, amount: VV.amount
            };
          default:
            return null
        }
      }(GV);
      return null === FV ? null : (0, fV.jsx)(lV.e, {
        reward: FV
      })
    }

    function yV(VV, GV) {
      switch (VV.kind) {
        case "giftVoucher":
          return {
            title: (0, iV.d)(VV.pack), detail: GV("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: GV("metaInventory:xpBoostTitle", {
              multiplier: VV.multiplier
            }), detail: GV("metaInventory:xpBoostDetail", {
              minutes: VV.minutes
            })
          };
        case "gameGold":
          return {
            title: GV(`metaInventory:goldTitle_${VV.currency}`, {
              amount: VV.amount
            }), detail: GV(`metaInventory:goldArrives_${VV.currency}`)
          }
      }
    }
  },
  10020: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => EV
    });
    FV(10029);
    var kV = FV(76),
      iV = FV(797),
      lV = FV(7623),
      fV = FV(1565),
      KV = FV(2235),
      yV = FV(1897),
      IV = FV(1988),
      dV = FV(2043),
      XV = FV(1979),
      MV = FV(10036),
      LV = FV(1472),
      jV = FV(6681),
      RV = FV(1634),
      eV = FV(2223),
      gV = FV(1863),
      YV = FV(4052),
      wV = FV(5431),
      oV = FV(2351),
      OV = FV(5295),
      tV = FV(5299),
      qV = FV(10047),
      AV = FV(5385),
      TV = FV(1444);

    function cV(VV) {
      let {
        item: GV,
        close: FV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)(), {
        userContext: lV
      } = (0, LV.e)(), {
        friends: IV
      } = (0, eV.j)(), dV = (0, kV.useMemo)((() => (0, eV.g)(IV).slice(0, 5)), [IV]), [MV, jV] = (0, kV.useState)(""), [gV, cV] = (0, kV.useState)(null), [pV, aV] = (0, kV.useState)(null), BV = (0, kV.useRef)(null), mV = (0, tV.f)(), {
        suggestions: DV,
        loaded: CV
      } = (0, tV.g)({
        selfName: lV.getPlayerName(),
        max: mV ? void 0 : 0
      }), [UV, JV] = (0, kV.useState)(null), {
        showPicker: EV,
        showChooseFriendLink: uV,
        typeNameInstead: rV,
        chooseFriendInstead: ZV
      } = (0, tV.c)({
        pickerOn: mV,
        suggestions: DV,
        loaded: CV,
        typedName: !1,
        friendChosen: !1,
        inputRef: BV
      }), WV = async VV => {
        const kV = VV.trim();
        if ("" === kV || null !== gV) return;
        cV(kV), aV(null);
        const fV = await (0, AV.f)(lV, GV.id, kV);
        if (cV(null), "gifted" === fV) return KV.i.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: kV
          }
        }), void FV();
        aV(iV(`metaInventory:giftError_${fV}`))
      };
      return (0, TV.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, TV.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, TV.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, TV.jsx)(qV.c, {
              item: GV
            })
          }), (0, TV.jsxs)("div", {
            children: [(0, TV.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: iV("metaInventory:giftTitle", {
                name: (0, YV.d)(GV.pack)
              })
            }), (0, TV.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: iV("metaInventory:giftFree")
            })]
          })]
        }), EV && (0, TV.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, TV.jsx)(OV.e, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: DV,
            loaded: CV,
            chosenName: UV,
            onChoose: VV => {
              JV(VV.name), aV(null)
            },
            onTypeNameInstead: () => {
              jV(""), aV(null), rV()
            },
            disabled: null !== gV
          }), (0, TV.jsx)(XV.d, {
            disabled: null !== gV || null === UV,
            loading: null !== gV && gV === UV,
            onClick: () => {
              null !== UV && WV(UV)
            },
            children: iV("metaInventory:gift")
          })]
        }), !mV && dV.map((VV => VV.isError ? null : (0, TV.jsx)(wV.g, {
          playerSocialPreview: VV,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, TV.jsx)(XV.d, {
            disabled: null !== gV,
            loading: gV === VV.name,
            onClick: () => {
              WV(VV.name)
            },
            children: iV("metaInventory:gift")
          })
        }, VV.name))), !EV && (0, TV.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, TV.jsx)(oV.c, {
            className: "MetaInventoryGiftPopupInput",
            domRef: BV,
            placeholderText: iV("metaInventory:giftSearch"),
            maxLength: RV.k,
            ariaLabel: iV("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: VV => {
              jV(VV)
            },
            onEnter: () => {
              WV(MV)
            }
          }), (0, TV.jsx)(XV.d, {
            disabled: null !== gV || "" === MV.trim(),
            loading: null !== gV && gV === MV.trim(),
            onClick: () => {
              WV(MV)
            },
            children: iV("metaInventory:gift")
          })]
        }), uV && (0, TV.jsx)(OV.d, {
          disabled: null !== gV,
          onClick: () => {
            jV(""), aV(null), ZV()
          }
        }), null !== pV && (0, TV.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, TV.jsx)(yV.e, {
            name: "triangle-exclamation"
          }), " ", pV]
        })]
      })
    }
    var pV = FV(5171);

    function aV(VV, GV, FV) {
      if (null === VV.expiresAt) return GV("metaInventory:noExpiry");
      if (VV.expiresAt <= FV) return GV("metaInventory:expired");
      const kV = (0, pV.c)(Math.ceil((VV.expiresAt - FV) / 6e4));
      return "blockPass" === VV.source ? GV("metaInventory:expiresWithSeason", {
        time: kV
      }) : GV("metaInventory:expiresIn", {
        time: kV
      })
    }
    var BV = FV(10054);

    function mV(VV) {
      let {
        item: GV,
        busy: FV,
        onAct: kV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)(), lV = () => {
        kV(GV)
      };
      switch (GV.kind) {
        case "xpBoost":
          return (0, TV.jsx)(XV.h, {
            className: "MetaInventoryItemAction",
            disabled: FV,
            onClick: lV,
            children: iV("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, TV.jsx)(XV.d, {
            className: "MetaInventoryItemAction",
            disabled: FV,
            onClick: lV,
            children: iV("giftVoucher" === GV.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const DV = new Set;

    function CV(VV) {
      let {
        stack: GV,
        busy: FV,
        newIds: iV,
        onAct: lV
      } = VV;
      const {
        t: KV
      } = (0, fV.D)(), [yV, IV] = (0, kV.useState)(!1), [dV] = GV.items, MV = GV.items.some((VV => iV.has(VV.id))), {
        title: LV,
        detail: jV
      } = (0, qV.d)(dV, KV), RV = () => {
        IV((VV => !VV))
      };
      return (0, TV.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: RV,
        children: [MV && (0, TV.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: KV("metaInventory:new")
        }), (0, TV.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, TV.jsx)(qV.c, {
            item: dV
          }), GV.items.length > 1 && (0, TV.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", GV.items.length]
          })]
        }), (0, TV.jsxs)("div", {
          ...(0, XV.ib)(),
          "data-pad-focusable": !0,
          "aria-expanded": yV,
          className: "MetaInventoryItemText",
          onClick: VV => {
            VV.stopPropagation(), RV()
          },
          children: [(0, TV.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: LV
          }), (0, TV.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: jV
          }), yV && (0, TV.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: aV(dV, KV, Date.now())
          })]
        }), (0, TV.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: VV => {
            VV.stopPropagation()
          },
          children: (0, TV.jsx)(mV, {
            item: dV,
            busy: FV,
            onAct: lV
          })
        })]
      })
    }

    function UV(VV) {
      let {
        boost: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)();
      return (0, TV.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: FV("metaInventory:running", {
          multiplier: GV.multiplier,
          minutes: Math.max(1, Math.ceil(GV.endsInMs / 6e4))
        })
      })
    }

    function JV(VV) {
      let {
        title: GV,
        stacks: FV,
        busy: kV,
        newIds: iV,
        onAct: lV,
        note: fV
      } = VV;
      return 0 === FV.length ? null : (0, TV.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, TV.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [GV, fV]
        }), (0, TV.jsx)("div", {
          className: "MetaInventoryGrid",
          children: FV.map((VV => (0, TV.jsx)(CV, {
            stack: VV,
            busy: kV,
            newIds: iV,
            onAct: lV
          }, VV.key)))
        })]
      })
    }

    function EV() {
      const {
        t: VV
      } = (0, fV.D)(), GV = (0, dV.useNavigatePreserveSearch)(), {
        userContext: FV,
        isUserContextUpdating: RV
      } = (0, LV.e)(), eV = (0, AV.E)(FV), YV = (0, AV.m)(), [wV, oV] = (0, kV.useState)(!1), OV = (0, MV.e)(), tV = (0, AV.w)();
      (0, kV.useEffect)((() => {
        tV && GV((0, iV.h)({
          name: FV.getPlayerName()
        }), {
          replace: !0
        })
      }), [tV, GV, FV]);
      const [qV, pV] = (0, kV.useState)(null);
      (0, kV.useEffect)((() => {
        pV(null)
      }), [FV]), (0, kV.useEffect)((() => {
        if (null === eV || null !== qV) return;
        const VV = eV.items.filter((VV => VV.isNew));
        pV(VV.length < eV.items.length ? new Set(VV.map((VV => VV.id))) : DV), (0, AV.l)(FV, !0)
      }), [eV, qV, FV]);
      const aV = async VV => {
        if ("giftVoucher" !== VV.kind) {
          if (oV(!0), "xpBoost" === VV.kind) {
            const GV = await (0, AV.s)(FV, VV.id);
            KV.i.showMessage("used" === GV ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(VV.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${GV}`
            })
          } else {
            const GV = await (0, AV.d)(FV, VV.id);
            KV.i.showMessage("claimed" === GV ? {
              translationKey: `metaInventory:goldClaimed_${VV.currency}`,
              params: {
                amount: String(VV.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${GV}`
            })
          }
          oV(!1)
        } else ! function(VV) {
          gV.NotificationProvider.showCustomPopup({
            body: GV => (0, TV.jsx)(cV, {
              item: VV,
              close: GV
            })
          })
        }(VV)
      }, mV = VV => {
        aV(VV)
      }, CV = null === eV ? [] : (0, BV.d)(eV.items), EV = function() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        return CV.filter((VV => GV.includes(VV.items[0].kind)))
      }, uV = null === eV && (!YV || RV), rV = null !== qV && void 0 !== qV ? qV : DV;
      return (0, TV.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, TV.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, TV.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${lV})`
            }
          })
        }), (0, TV.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, TV.jsx)(XV.c, {
            onClick: OV,
            children: VV("general:back")
          })
        }), (0, TV.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, TV.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, TV.jsx)(jV.c, {}), VV("metaInventory:title")]
          }), uV && (0, TV.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, TV.jsx)(IV.c, {})
          }), null === eV && !uV && (0, TV.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, TV.jsx)(yV.e, {
              name: "face-dizzy"
            }), (0, TV.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: VV("metaInventory:loadFailed")
            }), (0, TV.jsx)(XV.d, {
              onClick: () => {
                (0, AV.q)(FV)
              },
              children: VV("general:tryAgain")
            })]
          }), null !== eV && 0 === CV.length && (0, TV.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, TV.jsx)(jV.c, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, TV.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: VV("metaInventory:empty")
            }), (0, TV.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: VV("metaInventory:emptyDetail")
            })]
          }), null !== eV && (0, TV.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, TV.jsx)(JV, {
              title: VV("metaInventory:boosts"),
              stacks: EV("xpBoost"),
              busy: wV,
              newIds: rV,
              onAct: mV,
              note: null !== eV.runningBoost && (0, TV.jsx)(UV, {
                boost: eV.runningBoost
              })
            }), (0, TV.jsx)(JV, {
              title: VV("metaInventory:toGift"),
              stacks: EV("giftVoucher"),
              busy: wV,
              newIds: rV,
              onAct: mV
            }), (0, TV.jsx)(JV, {
              title: VV("metaInventory:gold"),
              stacks: EV("gameGold"),
              busy: wV,
              newIds: rV,
              onAct: mV
            })]
          })]
        })]
      })
    }
  },
  10054: (VV, GV, FV) => {
    function kV(VV) {
      switch (VV.kind) {
        case "giftVoucher":
          return `voucher:${VV.pack}`;
        case "xpBoost":
          return `boost:${VV.multiplier}:${VV.minutes}`;
        case "gameGold":
          return `gold:${VV.currency}:${VV.amount}`
      }
    }

    function iV(VV) {
      const GV = new Map;
      for (const iV of VV) {
        var FV;
        const VV = kV(iV);
        GV.set(VV, [...null !== (FV = GV.get(VV)) && void 0 !== FV ? FV : [], iV])
      }
      return [...GV.entries()].map((VV => {
        let [GV, FV] = VV;
        return {
          key: GV,
          items: [...FV].sort(((VV, GV) => {
            var FV, kV;
            return (null !== (FV = VV.expiresAt) && void 0 !== FV ? FV : 1 / 0) - (null !== (kV = GV.expiresAt) && void 0 !== kV ? kV : 1 / 0) || VV.createdAt - GV.createdAt
          }))
        }
      }))
    }
    FV.d(GV, {
      d: () => iV
    })
  },
  10038: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(76),
      iV = FV(2054),
      lV = FV(2645),
      fV = FV(1422);

    function KV() {
      const VV = (0, iV.o)();
      (0, kV.useEffect)((() => {
        lV.gameBridge.send("leaveGame", {
          reloadPath: null
        }), fV.f.close({
          gameState: "landingPage"
        })
      }), [VV.key])
    }
  },
  10036: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV
    });
    var kV = FV(797),
      iV = FV(2043),
      lV = FV(7053),
      fV = FV(10038),
      KV = FV(1472);

    function yV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const GV = (0, iV.useNavigatePreserveSearch)(),
        {
          userContext: FV
        } = (0, KV.e)();
      (0, fV.d)();
      const yV = () => {
        const lV = (0, iV.getPreviousLocation)();
        null !== VV ? GV(lV === VV ? -1 : VV) : null === lV || lV.startsWith("/play") ? GV((0, kV.h)({
          name: FV.getPlayerName()
        })) : GV(-1)
      };
      return (0, lV.e)(yV), yV
    }
  },
  10029: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);