export const id = 181;
export const ids = [181];
export const modules = {
  10257: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      f: () => Gi
    });
    var ei = Ui(5259),
      Ri = Ui(4054),
      Wi = Ui(5516),
      mi = Ui(1366);

    function li(ii) {
      let {
        item: ui
      } = ii;
      if ("giftVoucher" === ui.kind) {
        const ii = (0, ei.c)(ui.pack);
        return null === ii ? null : (0, mi.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: ii,
          alt: "",
          draggable: !1
        })
      }
      const Ui = function(ii) {
        switch (ii.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: ii.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: ii.currency, amount: ii.amount
            };
          default:
            return null
        }
      }(ui);
      return null === Ui ? null : (0, mi.jsx)(Wi.d, {
        reward: Ui
      })
    }

    function Gi(ii, ui) {
      switch (ii.kind) {
        case "giftVoucher":
          return {
            title: (0, Ri.k)(ii.pack), detail: ui("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: ui("metaInventory:xpBoostTitle", {
              multiplier: ii.multiplier
            }), detail: ui("metaInventory:xpBoostDetail", {
              minutes: ii.minutes
            })
          };
        case "gameGold":
          return {
            title: ui(`metaInventory:goldTitle_${ii.currency}`, {
              amount: ii.amount
            }), detail: ui(`metaInventory:goldArrives_${ii.currency}`)
          }
      }
    }
  },
  10237: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => yi
    });
    Ui(10240);
    var ei = Ui(80),
      Ri = Ui(778),
      Wi = Ui(7820),
      mi = Ui(1470),
      li = Ui(2209),
      Gi = Ui(1845),
      Ii = Ui(1956),
      vi = Ui(2013),
      Si = Ui(1939),
      Pi = Ui(10242),
      Di = Ui(1397),
      Zi = Ui(6956),
      Xi = Ui(1545),
      Qi = Ui(2199),
      zi = Ui(1803),
      Yi = Ui(4054),
      di = Ui(5701),
      si = Ui(2304),
      Oi = Ui(5595),
      ti = Ui(5600),
      Ti = Ui(10257),
      qi = Ui(5508),
      gi = Ui(1366);

    function ri(ii) {
      let {
        item: ui,
        close: Ui
      } = ii;
      const {
        t: Ri
      } = (0, mi.H)(), {
        userContext: Wi
      } = (0, Di.d)(), {
        friends: Ii
      } = (0, Qi.j)(), vi = (0, ei.useMemo)((() => (0, Qi.e)(Ii).slice(0, 5)), [Ii]), [Pi, Zi] = (0, ei.useState)(""), [zi, ri] = (0, ei.useState)(null), [ki, ji] = (0, ei.useState)(null), ni = (0, ei.useRef)(null), Vi = (0, ti.j)(), {
        suggestions: Hi,
        loaded: Ei
      } = (0, ti.n)({
        selfName: Wi.getPlayerName(),
        max: Vi ? void 0 : 0
      }), [fi, Ni] = (0, ei.useState)(null), {
        showPicker: yi,
        showChooseFriendLink: Ki,
        typeNameInstead: ci,
        chooseFriendInstead: oi
      } = (0, ti.f)({
        pickerOn: Vi,
        suggestions: Hi,
        loaded: Ei,
        typedName: !1,
        friendChosen: !1,
        inputRef: ni
      }), Fi = async ii => {
        const ei = ii.trim();
        if ("" === ei || null !== zi) return;
        ri(ei), ji(null);
        const mi = await (0, qi.e)(Wi, ui.id, ei);
        if (ri(null), "gifted" === mi) return li.h.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: ei
          }
        }), void Ui();
        ji(Ri(`metaInventory:giftError_${mi}`))
      };
      return (0, gi.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, gi.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, gi.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, gi.jsx)(Ti.c, {
              item: ui
            })
          }), (0, gi.jsxs)("div", {
            children: [(0, gi.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: Ri("metaInventory:giftTitle", {
                name: (0, Yi.k)(ui.pack)
              })
            }), (0, gi.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: Ri("metaInventory:giftFree")
            })]
          })]
        }), yi && (0, gi.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, gi.jsx)(Oi.g, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: Hi,
            loaded: Ei,
            chosenName: fi,
            onChoose: ii => {
              Ni(ii.name), ji(null)
            },
            onTypeNameInstead: () => {
              Zi(""), ji(null), ci()
            },
            disabled: null !== zi
          }), (0, gi.jsx)(Si.e, {
            disabled: null !== zi || null === fi,
            loading: null !== zi && zi === fi,
            onClick: () => {
              null !== fi && Fi(fi)
            },
            children: Ri("metaInventory:gift")
          })]
        }), !Vi && vi.map((ii => ii.isError ? null : (0, gi.jsx)(di.d, {
          playerSocialPreview: ii,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, gi.jsx)(Si.e, {
            disabled: null !== zi,
            loading: zi === ii.name,
            onClick: () => {
              Fi(ii.name)
            },
            children: Ri("metaInventory:gift")
          })
        }, ii.name))), !yi && (0, gi.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, gi.jsx)(si.c, {
            className: "MetaInventoryGiftPopupInput",
            domRef: ni,
            placeholderText: Ri("metaInventory:giftSearch"),
            maxLength: Xi.k,
            ariaLabel: Ri("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: ii => {
              Zi(ii)
            },
            onEnter: () => {
              Fi(Pi)
            }
          }), (0, gi.jsx)(Si.e, {
            disabled: null !== zi || "" === Pi.trim(),
            loading: null !== zi && zi === Pi.trim(),
            onClick: () => {
              Fi(Pi)
            },
            children: Ri("metaInventory:gift")
          })]
        }), Ki && (0, gi.jsx)(Oi.e, {
          disabled: null !== zi,
          onClick: () => {
            Zi(""), ji(null), oi()
          }
        }), null !== ki && (0, gi.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, gi.jsx)(Gi.e, {
            name: "triangle-exclamation"
          }), " ", ki]
        })]
      })
    }
    var ki = Ui(5438);

    function ji(ii, ui, Ui) {
      if (null === ii.expiresAt) return ui("metaInventory:noExpiry");
      if (ii.expiresAt <= Ui) return ui("metaInventory:expired");
      const ei = (0, ki.c)(Math.ceil((ii.expiresAt - Ui) / 6e4));
      return "blockPass" === ii.source ? ui("metaInventory:expiresWithSeason", {
        time: ei
      }) : ui("metaInventory:expiresIn", {
        time: ei
      })
    }
    var ni = Ui(10263);

    function Vi(ii) {
      let {
        item: ui,
        busy: Ui,
        onAct: ei
      } = ii;
      const {
        t: Ri
      } = (0, mi.H)(), Wi = () => {
        ei(ui)
      };
      switch (ui.kind) {
        case "xpBoost":
          return (0, gi.jsx)(Si.j, {
            className: "MetaInventoryItemAction",
            disabled: Ui,
            onClick: Wi,
            children: Ri("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, gi.jsx)(Si.e, {
            className: "MetaInventoryItemAction",
            disabled: Ui,
            onClick: Wi,
            children: Ri("giftVoucher" === ui.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const Hi = new Set;

    function Ei(ii) {
      let {
        stack: ui,
        busy: Ui,
        newIds: Ri,
        onAct: Wi
      } = ii;
      const {
        t: li
      } = (0, mi.H)(), [Gi, Ii] = (0, ei.useState)(!1), [vi] = ui.items, Pi = ui.items.some((ii => Ri.has(ii.id))), {
        title: Di,
        detail: Zi
      } = (0, Ti.f)(vi, li), Xi = () => {
        Ii((ii => !ii))
      };
      return (0, gi.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: Xi,
        children: [Pi && (0, gi.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: li("metaInventory:new")
        }), (0, gi.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, gi.jsx)(Ti.c, {
            item: vi
          }), ui.items.length > 1 && (0, gi.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", ui.items.length]
          })]
        }), (0, gi.jsxs)("div", {
          ...(0, Si.cb)(),
          "data-pad-focusable": !0,
          "aria-expanded": Gi,
          className: "MetaInventoryItemText",
          onClick: ii => {
            ii.stopPropagation(), Xi()
          },
          children: [(0, gi.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: Di
          }), (0, gi.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Zi
          }), Gi && (0, gi.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: ji(vi, li, Date.now())
          })]
        }), (0, gi.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: ii => {
            ii.stopPropagation()
          },
          children: (0, gi.jsx)(Vi, {
            item: vi,
            busy: Ui,
            onAct: Wi
          })
        })]
      })
    }

    function fi(ii) {
      let {
        boost: ui
      } = ii;
      const {
        t: Ui
      } = (0, mi.H)();
      return (0, gi.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: Ui("metaInventory:running", {
          multiplier: ui.multiplier,
          minutes: Math.max(1, Math.ceil(ui.endsInMs / 6e4))
        })
      })
    }

    function Ni(ii) {
      let {
        title: ui,
        stacks: Ui,
        busy: ei,
        newIds: Ri,
        onAct: Wi,
        note: mi
      } = ii;
      return 0 === Ui.length ? null : (0, gi.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, gi.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [ui, mi]
        }), (0, gi.jsx)("div", {
          className: "MetaInventoryGrid",
          children: Ui.map((ii => (0, gi.jsx)(Ei, {
            stack: ii,
            busy: ei,
            newIds: Ri,
            onAct: Wi
          }, ii.key)))
        })]
      })
    }

    function yi() {
      const {
        t: ii
      } = (0, mi.H)(), ui = (0, vi.useNavigatePreserveSearch)(), {
        userContext: Ui,
        isUserContextUpdating: Xi
      } = (0, Di.d)(), Qi = (0, qi.B)(Ui), Yi = (0, qi.o)(), [di, si] = (0, ei.useState)(!1), Oi = (0, Pi.c)(), ti = (0, qi.x)();
      (0, ei.useEffect)((() => {
        ti && ui((0, Ri.k)({
          name: Ui.getPlayerName()
        }), {
          replace: !0
        })
      }), [ti, ui, Ui]);
      const [Ti, ki] = (0, ei.useState)(null);
      (0, ei.useEffect)((() => {
        ki(null)
      }), [Ui]), (0, ei.useEffect)((() => {
        if (null === Qi || null !== Ti) return;
        const ii = Qi.items.filter((ii => ii.isNew));
        ki(ii.length < Qi.items.length ? new Set(ii.map((ii => ii.id))) : Hi), (0, qi.k)(Ui, !0)
      }), [Qi, Ti, Ui]);
      const ji = async ii => {
        if ("giftVoucher" !== ii.kind) {
          if (si(!0), "xpBoost" === ii.kind) {
            const ui = await (0, qi.v)(Ui, ii.id);
            li.h.showMessage("used" === ui ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(ii.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${ui}`
            })
          } else {
            const ui = await (0, qi.d)(Ui, ii.id);
            li.h.showMessage("claimed" === ui ? {
              translationKey: `metaInventory:goldClaimed_${ii.currency}`,
              params: {
                amount: String(ii.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${ui}`
            })
          }
          si(!1)
        } else ! function(ii) {
          zi.NotificationProvider.showCustomPopup({
            body: ui => (0, gi.jsx)(ri, {
              item: ii,
              close: ui
            })
          })
        }(ii)
      }, Vi = ii => {
        ji(ii)
      }, Ei = null === Qi ? [] : (0, ni.e)(Qi.items), yi = function() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        return Ei.filter((ii => ui.includes(ii.items[0].kind)))
      }, Ki = null === Qi && (!Yi || Xi), ci = null !== Ti && void 0 !== Ti ? Ti : Hi;
      return (0, gi.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, gi.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, gi.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Wi})`
            }
          })
        }), (0, gi.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, gi.jsx)(Si.b, {
            onClick: Oi,
            children: ii("general:back")
          })
        }), (0, gi.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, gi.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, gi.jsx)(Zi.b, {}), ii("metaInventory:title")]
          }), Ki && (0, gi.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, gi.jsx)(Ii.e, {})
          }), null === Qi && !Ki && (0, gi.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, gi.jsx)(Gi.e, {
              name: "face-dizzy"
            }), (0, gi.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: ii("metaInventory:loadFailed")
            }), (0, gi.jsx)(Si.e, {
              onClick: () => {
                (0, qi.t)(Ui)
              },
              children: ii("general:tryAgain")
            })]
          }), null !== Qi && 0 === Ei.length && (0, gi.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, gi.jsx)(Zi.b, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, gi.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: ii("metaInventory:empty")
            }), (0, gi.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: ii("metaInventory:emptyDetail")
            })]
          }), null !== Qi && (0, gi.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, gi.jsx)(Ni, {
              title: ii("metaInventory:boosts"),
              stacks: yi("xpBoost"),
              busy: di,
              newIds: ci,
              onAct: Vi,
              note: null !== Qi.runningBoost && (0, gi.jsx)(fi, {
                boost: Qi.runningBoost
              })
            }), (0, gi.jsx)(Ni, {
              title: ii("metaInventory:toGift"),
              stacks: yi("giftVoucher"),
              busy: di,
              newIds: ci,
              onAct: Vi
            }), (0, gi.jsx)(Ni, {
              title: ii("metaInventory:gold"),
              stacks: yi("gameGold"),
              busy: di,
              newIds: ci,
              onAct: Vi
            })]
          })]
        })]
      })
    }
  },
  10263: (ii, ui, Ui) => {
    function ei(ii) {
      switch (ii.kind) {
        case "giftVoucher":
          return `voucher:${ii.pack}`;
        case "xpBoost":
          return `boost:${ii.multiplier}:${ii.minutes}`;
        case "gameGold":
          return `gold:${ii.currency}:${ii.amount}`
      }
    }

    function Ri(ii) {
      const ui = new Map;
      for (const Ri of ii) {
        var Ui;
        const ii = ei(Ri);
        ui.set(ii, [...null !== (Ui = ui.get(ii)) && void 0 !== Ui ? Ui : [], Ri])
      }
      return [...ui.entries()].map((ii => {
        let [ui, Ui] = ii;
        return {
          key: ui,
          items: [...Ui].sort(((ii, ui) => {
            var Ui, ei;
            return (null !== (Ui = ii.expiresAt) && void 0 !== Ui ? Ui : 1 / 0) - (null !== (ei = ui.expiresAt) && void 0 !== ei ? ei : 1 / 0) || ii.createdAt - ui.createdAt
          }))
        }
      }))
    }
    Ui.d(ui, {
      e: () => Ri
    })
  },
  10248: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li
    });
    var ei = Ui(80),
      Ri = Ui(2020),
      Wi = Ui(2616),
      mi = Ui(1329);

    function li() {
      const ii = (0, Ri.x)();
      (0, ei.useEffect)((() => {
        Wi.gameBridge.send("leaveGame", {
          reloadPath: null
        }), mi.h.close({
          gameState: "landingPage"
        })
      }), [ii.key])
    }
  },
  10242: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi
    });
    var ei = Ui(778),
      Ri = Ui(2013),
      Wi = Ui(7315),
      mi = Ui(10248),
      li = Ui(1397);

    function Gi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const ui = (0, Ri.useNavigatePreserveSearch)(),
        {
          userContext: Ui
        } = (0, li.d)();
      (0, mi.b)();
      const Gi = () => {
        const Wi = (0, Ri.getPreviousLocation)();
        null !== ii ? ui(Wi === ii ? -1 : ii) : null === Wi || Wi.startsWith("/play") ? ui((0, ei.k)({
          name: Ui.getPlayerName()
        })) : ui(-1)
      };
      return (0, Wi.d)(Gi), Gi
    }
  },
  10240: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);