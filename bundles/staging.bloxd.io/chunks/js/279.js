export const id = 279;
export const ids = [279];
export const modules = {
  55045: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      CharacterCustomisationUI: () => Vd
    });
    var sw = xw(66),
      Kw = xw(4781),
      ow = xw(1473),
      vw = xw(1481),
      Ow = xw(1412),
      Ww = xw.n(Ow),
      Sw = xw(821),
      Cw = xw(448),
      Hw = xw(435),
      bw = xw(486),
      mw = xw(1567),
      Dw = xw(3770),
      Yw = xw(2185),
      tw = xw(5363),
      Mw = xw(7809),
      nw = xw(5668),
      Vw = xw(2877),
      Iw = xw(2053),
      Nw = xw(4896),
      Pw = xw(14),
      yw = xw(55054),
      Ew = xw(2179),
      fw = xw(4119),
      Jw = xw(5664),
      pw = xw(4069),
      Tw = xw(1943);
    xw(3805), xw(39971), xw(5672);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    xw(5906);
    var Uw = xw(2911),
      iw = xw(5710),
      aw = xw(3765),
      Aw = xw(3426),
      jw = xw(2100),
      hw = xw(2337);
    class qw {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(ww) {
        null !== ww && ww !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = ww)
      }
      isFor(ww) {
        return null === this.accountId || this.accountId === ww
      }
      overlay(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ww.map(((ww, xw) => {
          var sw, Kw;
          return null !== (sw = null !== (Kw = this.slots.get(xw)) && void 0 !== Kw ? Kw : dw.get(xw)) && void 0 !== sw ? sw : ww
        }))
      }
    }
    class uw extends Aw.b {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new qw;
        super("saved outfits", (async dw => {
          const xw = ww.isFor(dw.whamm),
            sw = new Map(ww.slots),
            Kw = await jw.d.getSavedOutfits(dw);
          return xw ? ww.overlay(Kw, sw) : Kw
        })), this.unsaved = ww, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ww, dw) {
        var xw, sw;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ww)) || this.unsaved.before.set(ww, null !== (xw = null === (sw = this.getState().data) || void 0 === sw ? void 0 : sw[ww]) && void 0 !== xw ? xw : {});
        this.unsaved.slots.set(ww, dw), this.update((xw => xw.map(((xw, sw) => sw === ww ? dw : xw)))), this.sending || this.sendUnsaved()
      }
      clear(ww) {
        this.save(ww, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ww = !1;
        for (; this.unsaved.slots.size > 0;) {
          const xw = new Map(this.unsaved.slots);
          let sw = this.getState().accountId;
          try {
            const ww = await vw.userContextManager.getCurrentUserContext();
            if (sw = ww.whamm, this.unsaved.moveTo(ww.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: dw,
              data: Kw
            } = this.getState();
            let ow = Kw;
            dw === ww.whamm && null !== ow || (ow = this.unsaved.overlay(await jw.d.getSavedOutfits(ww)), this.refresh()), await jw.d.setSavedOutfits(ww, ow), this.unsaved.isFor(ww.whamm) && ow.forEach(((ww, dw) => {
              const sw = this.unsaved.slots.get(dw);
              void 0 === sw || sw === xw.get(dw) ? this.unsaved.before.delete(dw) : this.unsaved.before.set(dw, ww)
            }))
          } catch (dw) {
            if (console.error("Failed to save outfits", dw), this.getState().accountId === sw && [...this.unsaved.slots].every((ww => {
                let [dw, sw] = ww;
                return xw.get(dw) === sw
              }))) {
              const dw = [...xw.values()].every(Mw.p);
              hw.f.showMessage({
                translationKey: dw ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const sw = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ww => ww.map(((ww, dw) => {
                var xw;
                return null !== (xw = sw.get(dw)) && void 0 !== xw ? xw : ww
              })))), ww = !0
            }
          }
          for (const [ww, dw] of xw) this.unsaved.slots.get(ww) === dw && this.unsaved.slots.delete(ww)
        }
        this.sending = !1, ww && this.refresh()
      }
    }
    const rw = new uw;
    var lw = xw(1897),
      kw = xw(1446);

    function Qw(ww) {
      let {
        wornOutfit: dw,
        onApply: xw
      } = ww;
      const {
        t: Kw
      } = (0, mw.I)(), {
        accountId: vw,
        data: Ow
      } = (0, Aw.h)(rw, !1), {
        userContext: Sw
      } = (0, ow.b)();

      function Cw(ww) {
        var xw;
        (0, Mw.e)(null !== (xw = rw.getState().data) && void 0 !== xw ? xw : [], dw, ww) ? hw.f.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): rw.save(ww, dw)
      }
      return (0, sw.useEffect)((() => {
        rw.ensureLoaded()
      }), []), null === Ow || vw !== Sw.whamm ? null : (0, kw.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, kw.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: Kw("homePage:myOutfits")
        }), (0, kw.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Ow.map(((ww, sw) => {
            const ow = (0, Mw.p)(ww);
            return (0, kw.jsxs)("div", {
              className: Ww()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !ow
              }),
              children: [(0, kw.jsxs)("div", {
                ...(0, Iw.hb)(),
                role: ow ? "button" : "link",
                "data-pad-focusable": !0,
                className: Ww()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: ow,
                  CharacterPresetCardActive: !ow && (0, Mw.i)(ww, dw)
                }),
                onClick: () => {
                  ow ? Cw(sw) : xw(ww)
                },
                children: [ow && (0, kw.jsxs)(kw.Fragment, {
                  children: [(0, kw.jsx)(Tw.b, {
                    name: "plus"
                  }), Kw("homePage:saveOutfit")]
                }), !ow && (0, kw.jsxs)(kw.Fragment, {
                  children: [(0, kw.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, kw.jsx)(aw.e, {
                      cosmetics: ww
                    })
                  }), (0, kw.jsx)(Iw.Y, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, Mw.i)(dw, ww) || Cw(sw)
                    },
                    children: Kw("general:save")
                  })]
                })]
              }), !ow && (0, kw.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Kw("general:delete"),
                title: Kw("general:delete"),
                onClick: () => {
                  !async function(ww, dw) {
                    const xw = await lw.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: sw,
                        data: Kw
                      } = rw.getState();
                    !0 === xw && sw === vw && null !== Kw && (0, Mw.m)(Kw[ww], dw) && rw.clear(ww)
                  }(sw, ww)
                },
                children: (0, kw.jsx)(Tw.b, {
                  name: "trash-can"
                })
              })]
            }, sw)
          }))
        })]
      })
    }
    var Rw = xw(161),
      zw = xw(1904),
      ew = xw(4065);

    function Gw() {
      (0, ew.t)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function Fw(ww) {
      let {
        nK: dw,
        VK: xw,
        missingRanks: sw,
        playerRanks: Kw,
        canBuy: ow,
        closePopup: vw
      } = ww;
      const {
        t: Ow
      } = (0, mw.I)(), Ww = (0, Nw.p)(Date.now()), Sw = Hw.u.find((ww => Kw.includes(ww.rank))), bw = Ow((void 0 === Sw ? Ww : (0, Nw.l)(Sw.id)).nameKey), {
        title: Dw,
        subtitle: Yw,
        textOpts: tw,
        soldRankUnlocks: Mw
      } = function(ww, dw, xw, sw) {
        const Kw = ww.find((ww => !(0, Hw.j)(Hw.u, ww)));
        if (void 0 === Kw) return {
          title: xw.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Kw) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: sw
            }
          },
          soldRankUnlocks: !1
        };
        const ow = {
          rank: Cw.h[Kw].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: dw.some(Cw.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: ow,
            subtitle: {
              ...ow,
              tierRank: sw
            }
          },
          soldRankUnlocks: !1
        }
      }(sw, Kw, Ww, bw), nw = ow && Mw;
      return (0, kw.jsx)(zw.j, {
        className: "RankLockedCosmeticPopup",
        title: Dw,
        subtitle: Yw,
        textOpts: tw,
        confirm: nw ? {
          text: "general:getItNow",
          onClick: () => {
            vw(), Gw()
          }
        } : {
          text: "general:ok",
          onClick: vw
        },
        cancel: nw ? {
          text: "general:cancel",
          onClick: vw
        } : void 0,
        children: (0, kw.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, kw.jsx)(iw.c, {
            nK: dw,
            VK: xw
          })
        })
      })
    }
    var Zw = xw(39586),
      Xw = xw(5330);

    function Bw(ww, dw) {
      const xw = (0, Dw.j)(ww, dw);
      return void 0 === (null === xw || void 0 === xw ? void 0 : xw.colourGroup) ? null : `${xw.cosmeticPack}_${ww}_${xw.colourGroup}`
    }

    function Lw(ww, dw) {
      const xw = new Set,
        sw = new Set,
        Kw = new Set;
      for (const ow of Object.keys(Dw.d[ww])) {
        const vw = Bw(ww, ow);
        null !== vw && ((0, Xw.z)(ww, ow, dw) ? (sw.add(vw), (0, Xw.C)((0, Dw.j)(ww, ow).cosmeticPack, dw) || Kw.add(vw)) : xw.add(vw))
      }
      for (const ow of xw) sw.has(ow) && Kw.add(ow);
      return Kw
    }

    function gw(ww, dw, xw) {
      var sw;
      const Kw = (0, Dw.j)(ww, dw);
      if (void 0 === (null === Kw || void 0 === Kw ? void 0 : Kw.colourGroup)) return null;
      const ow = null === (sw = Ew.b[Kw.cosmeticPack].colourGroups) || void 0 === sw ? void 0 : sw[Kw.colourGroup];
      return !0 !== (null === ow || void 0 === ow ? void 0 : ow.showSwatchSelector) || xw.has(Bw(ww, dw)) ? null : ow
    }

    function wd(ww, dw, xw, sw) {
      return !(0, Xw.z)(ww, dw, xw) || sw && null !== (0, Xw.p)(ww, dw, xw)
    }

    function dd(ww, dw, xw, sw) {
      const Kw = Lw(ww, dw),
        ow = [],
        vw = Object.keys(Dw.d[ww]).sort(((dw, xw) => {
          var sw, Kw, ow, vw;
          return (null !== (sw = null === (Kw = (0, Dw.j)(ww, dw)) || void 0 === Kw ? void 0 : Kw.clientIdx) && void 0 !== sw ? sw : 0) - (null !== (ow = null === (vw = (0, Dw.j)(ww, xw)) || void 0 === vw ? void 0 : vw.clientIdx) && void 0 !== ow ? ow : 0)
        }));
      for (const Ww of vw) {
        var Ow;
        if (!wd(ww, Ww, dw, xw)) continue;
        const vw = gw(ww, Ww, Kw),
          Sw = (0, Dw.h)(Ww);
        if (null === vw || !Sw) {
          ow.push({
            VK: Ww,
            hasColours: !1
          });
          continue
        }
        const Cw = (0, Ew.i)(vw.colours),
          Hw = null !== (Ow = sw[Bw(ww, Ww)]) && void 0 !== Ow ? Ow : Cw;
        (null === (0, Dw.j)(ww, `${ww}_${Sw[0]}_${Hw}`) ? Cw : Hw).toString() === Sw[1].toString() && ow.push({
          VK: Ww,
          hasColours: !0
        })
      }
      return ow
    }
    const xd = CSS.supports("content-visibility", "auto");
    var sd = xw(3777),
      Kd = xw(5703),
      od = xw(1912);

    function vd(ww) {
      let {
        emotes: dw,
        equippedEmoteIds: xw,
        ownedPacks: sw,
        onUpdateLoadout: Kw,
        onEmoteSelected: ow,
        onEquipPreviewSkin: vw
      } = ww;
      const {
        t: Ow
      } = (0, mw.I)(), Cw = new Set(xw), Hw = xw.length >= Sw.n;
      return (0, kw.jsxs)(kw.Fragment, {
        children: [!1, (0, kw.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, kw.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Ow("emotes:equippedCount", {
              count: xw.length,
              max: Sw.n
            })
          }), (0, kw.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Ow("emotes:loadoutHint")
          })]
        }), (0, kw.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: dw.map((ww => {
            var dw, vw;
            let {
              VK: Sw
            } = ww;
            const bw = Sw,
              mw = xw.indexOf(bw),
              Dw = -1 !== mw,
              Yw = (0, Xw.z)("emote", bw, sw),
              tw = Yw || !Dw && Hw;
            return (0, kw.jsxs)("div", {
              className: Ww()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: Dw
              }),
              "data-click-sound": "on",
              onClick: () => {
                ow(bw)
              },
              children: [(0, kw.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, kw.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,Kd.h)("emote",bw)})`
                  },
                  "aria-hidden": !0
                }), (0, kw.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (dw = null === (vw = (0, sd.f)(bw)) || void 0 === vw ? void 0 : vw.displayName) && void 0 !== dw ? dw : bw
                })]
              }), (0, kw.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [Dw && (0, kw.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: mw + 1
                }), Yw && (0, kw.jsx)(Tw.b, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, kw.jsx)(od.g, {
                  tooltipInner: (0, kw.jsx)(kw.Fragment, {
                    children: Ow(Dw ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, kw.jsx)("div", {
                    className: Ww()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: tw,
                      EmoteCustomPartToggleEquipped: Dw
                    }),
                    "data-click-sound": tw ? "off" : "on",
                    onClick: ww => {
                      ww.stopPropagation(), tw || function(ww) {
                        Cw.has(ww) ? Kw(xw.filter((dw => dw !== ww))) : Hw || Kw([...xw, ww])
                      }(bw)
                    },
                    children: (0, kw.jsx)(Tw.b, {
                      name: Dw ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, bw)
          }))
        })]
      })
    }
    var Od = xw(1649);

    function Wd(ww) {
      var dw;
      let {
        nK: xw,
        VK: sw,
        colourGroup: Kw,
        onPickColour: ow
      } = ww;
      const vw = null === (dw = (0, Dw.h)(sw)) || void 0 === dw ? void 0 : dw[1].toString(),
        Ow = Kw.colours.map(((ww, dw) => ({
          colour: ww,
          index: dw
        }))).sort(((ww, dw) => ww.colour.order - dw.colour.order));
      return (0, kw.jsxs)(Od.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, kw.jsx)(Tw.b, {
          className: "CharCustomisationPiecePanelIcon",
          name: bw.Z[xw]
        }), (0, kw.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: Ow.map((ww => {
            let {
              colour: dw,
              index: xw
            } = ww;
            return (0, kw.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${xw+1}`,
              className: Ww()("CosmeticColorOption", {
                CosmeticColorOptionSelected: vw === xw.toString()
              }),
              style: {
                backgroundColor: `rgb(${dw.rbg.join(",")})`
              },
              onClick: () => {
                ow(xw)
              }
            }, dw.rbg.join())
          }))
        })]
      })
    }
    var Sd = xw(45838),
      Cd = xw(7419);

    function Hd(ww) {
      let {
        name: dw
      } = ww;
      const {
        t: xw
      } = (0, mw.I)(), {
        clientEscMenuOptions: sw
      } = (0, Pw.o)(["clientEscMenuOptions"]), Kw = sw.ownCosmeticsInFirstPerson;
      return (0, kw.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [xw("general:showInFirstPerson"), (0, kw.jsx)(Cd.e, {
          checked: (0, Sd.d)(Kw, dw),
          onChange: ww => {
            Pw.c.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...Kw,
                [dw]: ww.target.checked
              }
            })
          }
        })]
      })
    }
    var bd = xw(5631),
      md = xw(4855);
    const Dd = {
      skin: "homePage:getTriedOnSkin",
      hat: "homePage:getTriedOnHat",
      head: "homePage:getTriedOnHead",
      eyebrows: "homePage:getTriedOnEyebrows",
      eyes: "homePage:getTriedOnEyes",
      back: "homePage:getTriedOnBack",
      body: "homePage:getTriedOnBody",
      legs: "homePage:getTriedOnLegs",
      shoes: "homePage:getTriedOnShoes",
      cape: "homePage:getTriedOnCape",
      nameColour: "homePage:getTriedOnNameColour",
      profileEffect: "homePage:getTriedOnProfileEffect",
      emote: "homePage:getTriedOnEmote",
      pet: "homePage:getTriedOnPet",
      aura: "homePage:getTriedOnAura",
      hands: "homePage:getTriedOnHands",
      walk: "homePage:getTriedOnWalk"
    };

    function Yd(ww) {
      let {
        get: {
          kind: dw,
          pack: xw
        }
      } = ww;
      const {
        t: sw
      } = (0, mw.I)();
      return (0, kw.jsxs)(Iw.O, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, bd.e)(xw, "triedOnGet")
        },
        children: [(0, kw.jsx)(Tw.b, {
          name: "store"
        }), "characters" === dw ? sw("homePage:getPack", {
          name: (0, md.l)(xw)
        }) : sw(Dd[dw])]
      })
    }
    var td = xw(5338);

    function cd(ww) {
      let {
        locked: dw,
        children: xw
      } = ww;
      return dw ? (0, kw.jsx)(Md, {
        children: xw
      }) : xw
    }

    function Md(ww) {
      var dw;
      let {
        children: xw
      } = ww;
      const {
        t: sw
      } = (0, mw.I)(), {
        userContext: Kw
      } = (0, ow.b)(), vw = null !== (dw = Kw.dailyDrop) && void 0 !== dw && dw.hidden ? sw("dailyDrop:lockedFromHidden") : sw("dailyDrop:lockedFrom");
      return (0, kw.jsx)(od.g, {
        tooltipInner: (0, kw.jsx)(kw.Fragment, {
          children: vw
        }),
        children: xw
      })
    }
    var nd = xw(39858);
    const Vd = (0, sw.memo)((function(ww) {
      var dw, xw, Ow, Aw, jw, hw;
      let {
        sections: qw,
        jump: uw,
        onSectionShown: rw
      } = ww;
      const {
        t: zw
      } = (0, mw.I)(), {
        userContext: ew,
        isUserContextUpdating: wd
      } = (0, ow.b)(), sd = (0, Kw.e)(), {
        gameState: Kd
      } = (0, Pw.o)(["gameState"]), od = (0, nd.g)(ew), [Od, Cd] = (0, sw.useState)(null !== (dw = null === od || void 0 === od ? void 0 : od.triedOn) && void 0 !== dw ? dw : {}), [bd, md] = (0, sw.useState)(null !== (xw = null === od || void 0 === od ? void 0 : od.colourIdx) && void 0 !== xw ? xw : {}), [Dd, Md] = (0, sw.useState)(null !== (Ow = null === od || void 0 === od ? void 0 : od.clicked) && void 0 !== Ow ? Ow : null), {
        previewEmote: Vd,
        triggerEmote: Id
      } = (0, nw.h)(), Nd = (0, sw.useRef)(Sw.y.reduce(((ww, dw) => (ww[dw] = (0, tw.d)(dw), ww)), {})), Pd = (0, sw.useRef)(!1), yd = (0, sw.useRef)(null), {
        listRef: Ed,
        listProps: fd,
        isSectionDrawn: Jd,
        sectionRef: pd,
        scrollTop: Td
      } = function(ww, dw, xw) {
        let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ow = (0, sw.useRef)(null),
          vw = (0, sw.useRef)(null !== Kw && void 0 !== Kw ? Kw : 0),
          Ow = (0, sw.useRef)(Kw),
          Ww = (0, sw.useRef)(new Map),
          Sw = (0, sw.useRef)(null),
          Cw = (0, sw.useRef)(null),
          [Hw, bw] = (0, sw.useState)(new Set);

        function mw() {
          null !== Cw.current && (cancelAnimationFrame(Cw.current), Cw.current = null)
        }

        function Dw(ww, dw, xw) {
          let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const Ow = ow.current,
            Ww = Ow.scrollTop,
            Sw = ww();
          Ow.scrollTop = Sw, vw.current = dw ? Sw : Ow.scrollTop;
          const Hw = Ow.scrollTop === Ww ? sw + 1 : 0;
          if (Kw <= 1 || Hw > 2 && (!dw || Math.abs(Ow.scrollTop - Sw) < 1)) return Cw.current = null, void xw();
          Cw.current = requestAnimationFrame((() => {
            Dw(ww, dw, xw, Hw, Kw - 1)
          }))
        }

        function Yw() {
          if (null !== Cw.current) return;
          const dw = ow.current;
          vw.current = dw.scrollTop;
          const sw = dw.getBoundingClientRect().top,
            Kw = dw.scrollTop + dw.clientHeight >= dw.scrollHeight - 2;
          let Ow = ww[0];
          for (const xw of ww) {
            const ww = Ww.current.get(xw);
            ww && (Kw || ww.getBoundingClientRect().top <= sw + 48) && (Ow = xw)
          }
          Ow !== Sw.current && (Sw.current = Ow, xw(Ow))
        }
        return (0, sw.useEffect)((() => {
          if (xd) return;
          const ww = new Map;
          for (const [xw, sw] of Ww.current) ww.set(sw, xw);
          const dw = new IntersectionObserver((dw => {
            const xw = dw.filter((ww => ww.isIntersecting));
            xw.length > 0 && bw((dw => {
              const sw = new Set(dw);
              for (const Kw of xw) sw.add(ww.get(Kw.target));
              return sw
            }))
          }), {
            root: ow.current,
            rootMargin: "100% 0px"
          });
          for (const xw of ww.keys()) dw.observe(xw);
          return () => {
            dw.disconnect()
          }
        }), [ww]), (0, sw.useLayoutEffect)((() => {
          var sw;
          const Kw = Ow.current;
          if (Ow.current = null, null !== Kw) return Dw((() => Kw), !0, Yw), mw;
          const vw = 0 === dw.seq ? ww[0] : ww.includes(dw.tab) ? dw.tab : null !== (sw = Sw.current) && void 0 !== sw ? sw : ww[0];
          Sw.current = vw, xw(vw);
          const Cw = Ww.current.get(dw.tab);
          if (0 !== dw.seq && Cw) {
            const ww = ow.current;
            Dw((() => ww.scrollTop + Cw.getBoundingClientRect().top - ww.getBoundingClientRect().top), !1, (() => {}))
          }
          return mw
        }), [dw]), {
          listRef: ow,
          scrollTop: () => vw.current,
          listProps: {
            onScroll: Yw,
            onWheel: mw,
            onTouchStart: mw,
            onPointerDown: mw,
            onKeyDown: mw
          },
          isSectionDrawn: ww => xd || Hw.has(ww),
          sectionRef: ww => dw => {
            dw ? Ww.current.set(ww, dw) : Ww.current.delete(ww)
          }
        }
      }(qw, uw, rw, null !== (Aw = null === od || void 0 === od ? void 0 : od.scrollTop) && void 0 !== Aw ? Aw : null);
      (0, nd.i)(ew, {
        triedOn: Od,
        clicked: Dd,
        colourIdx: bd
      }, Td);
      const [Ud, Ad] = (0, sw.useState)(!1), jd = (0, sw.useRef)(null), hd = (0, sw.useRef)(null);

      function qd() {
        null !== jd.current && (clearTimeout(jd.current), jd.current = null);
        const ww = hd.current;
        null !== ww && (hd.current = null, (0, Zw.e)(ew, [
          ["emote", ww]
        ]))
      }

      function ud(ww, dw, xw) {
        var sw;
        Nd.current = {
          ...Nd.current,
          [ww]: dw
        }, sd(), xw && (0, Zw.e)(ew, [
          [ww, dw]
        ]);
        const Kw = (0, Dw.h)(dw),
          ow = Bw(ww, dw);
        Kw && null !== ow && md((ww => ({
          ...ww,
          [ow]: parseInt(Kw[1])
        }))), null !== (sw = yd.current) && void 0 !== sw && sw.isReady() && yd.current.updateCosmetic(ww, dw)
      }

      function rd(ww) {
        Cd((dw => {
          const xw = {
            ...dw
          };
          return delete xw[ww], xw
        }))
      }

      function ld(ww) {
        Object.keys(Od).length > 0 && Cd({});
        const dw = (0, Xw.l)(ww, Nd.current, kd, Rd);
        for (const [xw, sw] of dw) ud(xw, sw, !1);
        dw.length > 0 && (0, Zw.e)(ew, dw)
      }(0, Vw.e)("cosmeticsUpdated", (ww => {
        let dw = !1;
        for (const {
            local: xw,
            nK: sw,
            VK: Kw
          }
          of ww) {
          if (!xw) return;
          dw = !0, Pd.current || ud(sw, Kw, !1), sd()
        }
        dw && (Pd.current = !0)
      })), (0, sw.useEffect)((() => {
        if (!wd) {
          for (const [ww, dw] of Object.entries(ew.getPlayerCosmetics())) ud(ww, dw, !1);
          sd()
        }
      }), [wd]), (0, sw.useEffect)((() => () => {
        qd()
      }), []);
      const kd = ew.getOwnedCosmeticPacks(),
        Qd = (0, td.d)(ew.dailyDrop, kd),
        Rd = (ww, dw) => (0, td.f)(Qd, ww, dw),
        zd = (0, Uw.usePurchasesAllowed)(),
        ed = (0, sw.useMemo)((() => {
          const ww = new Map;
          for (const dw of qw) "characters" !== dw && ww.set(dw, dd(dw, kd, zd, bd));
          return ww
        }), [qw, kd, zd, bd]),
        Gd = ew.getPlayerRanks(),
        Fd = ew === vw.NULL_USER_CONTEXT ? "" : ew.getPlayerName(),
        Zd = null !== (jw = null !== (hw = Od.nameColour) && void 0 !== hw ? hw : ew.getPlayerCosmetics().nameColour) && void 0 !== jw ? jw : Cw.b,
        Xd = (0, sw.useMemo)((() => ({
          name: Fd,
          ranks: Gd,
          nameColour: Zd
        })), [Fd, Gd, Zd]),
        Bd = Object.entries(Yw.b).filter((ww => {
          let [dw, xw] = ww;
          const sw = Ew.b[xw.cosmeticPack],
            Kw = (0, fw.C)(xw.cosmetics, kd) || (0, Xw.F)(xw.cosmetics, kd),
            ow = void 0 !== (0, Xw.f)(dw);
          return !!(sw.clientSelectable || ow || Kw) && !((sw.purchasable || ow) && !Kw && !zd)
        })),
        Ld = "piece" === (null === Dd || void 0 === Dd ? void 0 : Dd.kind) ? Dd : null,
        gd = null !== Ld && Od[Ld.nK] === Ld.VK,
        wx = null !== Ld && !gd && Nd.current[Ld.nK] === Ld.VK,
        dx = null === Ld ? null : function(ww, dw, xw) {
          return gw(ww, dw, Lw(ww, xw))
        }(Ld.nK, Ld.VK, kd),
        xx = (gd || wx) && null !== dx ? Ld : null,
        sx = zd && null !== Dd ? (0, Xw.j)(Dd, kd) : null;

      function Kx(ww, dw) {
        let {
          nK: xw,
          VK: sw
        } = ww;
        const Kw = `${xw}_${(0,Dw.h)(sw)[0]}_${dw}`;
        md((ww => ({
          ...ww,
          [Bw(xw, sw)]: dw
        }))), Md({
          kind: "piece",
          nK: xw,
          VK: Kw
        }), ((ww, dw) => (0, Xw.z)(ww, dw, kd) || Rd(ww, dw))(xw, Kw) ? Cd((ww => ({
          ...ww,
          [xw]: Kw
        }))) : (Od[xw] && rd(xw), ud(xw, Kw, !0))
      }

      function ox(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const sw = dw === Nd.current[ww],
          Kw = Od[ww] === dw,
          ow = (0, Xw.z)(ww, dw, kd),
          vw = !ow && (0, td.f)(Qd, ww, dw),
          Ow = ow || vw,
          Sw = Ow || sw ? [] : function(ww, dw, xw) {
            if ("cape" === ww) {
              const {
                needsSuperRankPerks: ww,
                rank: sw
              } = Cw.f[dw];
              return [...ww && !(0, Hw.e)(xw) ? [Hw.w.rank] : [], ...void 0 === sw || xw.includes(sw) ? [] : [sw]]
            }
            return "nameColour" !== ww || (0, Rw.Tc)(xw, dw) ? [] : [Hw.w.rank]
          }(ww, dw, Gd),
          bw = 0 === Sw.length;
        return (0, kw.jsx)(cd, {
          locked: vw,
          children: (0, kw.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Ww()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: sw && !Kw,
              TryingOnCharCustomPartWrapper: Kw,
              DisabledCharCustomPartWrapper: !bw,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ww
            }),
            onClick: () => {
              if (!bw) return xw = {
                nK: ww,
                VK: dw,
                missingRanks: Sw,
                playerRanks: Gd,
                canBuy: zd
              }, void lw.NotificationProvider.showCustomPopup({
                body: ww => (0, kw.jsx)(Fw, {
                  ...xw,
                  closePopup: ww
                }),
                disableExitButton: !0
              });
              var xw;
              if (Md({
                  kind: "piece",
                  nK: ww,
                  VK: dw
                }), Ow) Cd((xw => {
                if (xw[ww] === dw) {
                  const dw = {
                    ...xw
                  };
                  return delete dw[ww], dw
                }
                return {
                  ...xw,
                  [ww]: dw
                }
              }));
              else {
                var sw;
                if (Od[ww] && rd(ww), dw === Nd.current[ww]) return;
                (Ud || null !== (sw = yd.current) && void 0 !== sw && sw.isReady()) && ud(ww, dw, !0)
              }
            },
            children: ["profileEffect" === ww && (0, kw.jsx)(Jw.b, {
              profileEffect: dw,
              name: ew.getPlayerName(),
              cosmetics: ew.getPlayerCosmetics()
            }), "profileEffect" !== ww && (0, kw.jsx)(iw.c, {
              nK: ww,
              VK: dw
            }), Ow && (0, kw.jsx)(Tw.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), xw && (0, kw.jsx)(Tw.b, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, dw)
      }

      function vx() {
        return (0, kw.jsxs)(kw.Fragment, {
          children: [!1, (0, kw.jsx)(Qw, {
            wornOutfit: (0, Mw.q)(Nd.current),
            onApply: ww => {
              ld(ww)
            }
          }), (0, kw.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: Bd.map((ww => {
              let [dw, xw] = ww;
              const {
                cosmetics: sw
              } = xw, Kw = (0, Yw.d)(xw), ow = (0, Xw.B)(sw, kd), vw = !ow && function(ww, dw) {
                return Object.entries(dw).some((dw => {
                  let [xw, sw] = dw;
                  return (0, td.f)(ww, xw, sw)
                }))
              }(Qd, sw), Ow = ow || vw, Sw = (0, Mw.i)(Kw, Od), Cw = !Sw && (0, Mw.i)(sw, Nd.current);
              return (0, kw.jsx)(cd, {
                locked: vw,
                children: (0, kw.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Ww()("CharacterPresetCard", {
                    CharacterPresetCardActive: Cw,
                    CharacterPresetCardTryingOn: Sw
                  }),
                  onClick: () => {
                    Md({
                      kind: "characters",
                      setName: dw
                    }), Ow && !(0, Xw.F)(sw, kd) ? function(ww) {
                      (0, Mw.i)(ww, Od) ? Cd({}): Cd({
                        ...ww
                      })
                    }(Kw) : ld(Kw)
                  },
                  children: [(0, kw.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,pw.g)(dw)})`
                    }
                  }), Ow && (0, kw.jsx)(Tw.b, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, dw)
            }))
          }), Bd.map((ww => {
            let [dw, {
              cosmetics: xw
            }] = ww;
            return (0, Xw.F)(xw, kd) && (0, kw.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Xw.d)(xw).map((ww => {
                let [dw, xw] = ww;
                return ox(dw, xw)
              }))
            }, dw)
          }))]
        })
      }

      function Ox(ww) {
        return (0, kw.jsxs)(kw.Fragment, {
          children: [("cape" === ww || "nameColour" === ww) && !(0, Hw.e)(Gd) && (0, kw.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, kw.jsx)(Nw.h, {}), zw((0, Nw.p)(Date.now()).unlockWithKey), zd && (0, kw.jsx)(Iw.m, {
              onClick: () => {
                Gw()
              },
              children: zw("general:getItNow")
            })]
          }), "characters" === ww && vx(), "emote" === ww && (0, kw.jsx)(vd, {
            emotes: ed.get("emote"),
            equippedEmoteIds: (0, Xw.s)(Nd.current.emote, kd, Rd),
            ownedPacks: kd,
            onUpdateLoadout: ww => {
              const dw = (0, tw.k)(ww);
              var xw;
              Nd.current = {
                ...Nd.current,
                emote: dw
              }, ew.setPlayerCosmetics("emote", dw), sd(), xw = dw, hd.current = xw, null !== jd.current && clearTimeout(jd.current), jd.current = setTimeout(qd, 350)
            },
            onEmoteSelected: ww => {
              Id(ww), Md({
                kind: "piece",
                nK: "emote",
                VK: ww
              })
            },
            onEquipPreviewSkin: () => {
              ! function(ww, dw) {
                for (const xw of Sw.y)(0, Yw.f)(xw) && ww(xw, "skin" === xw ? "skin_preview" : `${xw}_none`, !1);
                dw()
              }(ud, sd)
            }
          }), "characters" !== ww && "emote" !== ww && (dw = ww, (0, kw.jsxs)(kw.Fragment, {
            children: [!1, (0, kw.jsx)("div", {
              className: Ww()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === dw
              }),
              children: ed.get(dw).map((ww => {
                let {
                  VK: xw,
                  hasColours: sw
                } = ww;
                return ox(dw, xw, sw)
              }))
            })]
          }))]
        });
        var dw
      }
      return (0, kw.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, kw.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, kw.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [Ud && (0, kw.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, kw.jsx)(aw.e, {
                cosmetics: {
                  ...Nd.current,
                  ...Od
                }
              })
            }), !Ud && (0, kw.jsx)(yw.CharacterPreview, {
              ref: yd,
              forcedCosmetics: Od,
              nS: Vd.id,
              emotePlaySeq: Vd.seq,
              nametag: Xd,
              xx: !0,
              loadingOutfit: ew.getPlayerCosmetics(),
              onReady: () => {
                for (const ww of Sw.y) ud(ww, Nd.current[ww], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                Ad(!0)
              }
            }), null !== xx && (0, kw.jsx)(Wd, {
              nK: xx.nK,
              VK: xx.VK,
              colourGroup: dx,
              onPickColour: ww => {
                Kx(xx, ww)
              }
            }), null !== sx && (0, kw.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, kw.jsx)(Yd, {
                get: sx
              })
            })]
          }), (0, kw.jsx)("div", {
            ref: Ed,
            className: "CharCustomisPartSelectorWrapper",
            ...fd,
            children: qw.map((ww => {
              const dw = (0, Sd.b)(ww, Nd.current);
              return (0, kw.jsxs)("section", {
                ref: pd(ww),
                className: Ww()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !Jd(ww)
                }),
                children: [(0, kw.jsxs)("h3", {
                  className: Ww()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== dw
                  }),
                  children: [(0, kw.jsx)(Tw.b, {
                    name: bw.Z[ww]
                  }), zw(bw.ab[ww]), null !== dw && (0, kw.jsx)(Hd, {
                    name: dw
                  })]
                }), Jd(ww) && Ox(ww)]
              }, ww)
            }))
          })]
        })
      })
    }))
  },
  39586: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      g: () => vw
    });
    var sw = xw(2826),
      Kw = xw(2100);
    const ow = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ww, dw) {
        ww !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ww;
        for (const [sw, Kw] of dw) this.pending.set(sw, Kw);
        if (null !== this.timer) return;
        const xw = this.lastSentAt + 1100 - Date.now();
        xw <= 0 ? this.send(ww) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), xw), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ww) {
        const dw = Array.from(this.pending, (ww => {
          let [dw, xw] = ww;
          return {
            nK: dw,
            VK: xw
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const xw = ++this.sends;
        for (const {
            nK: Kw
          }
          of dw) this.latestSend.set(Kw, xw);
        const sw = ww => {
            for (const {
                nK: sw
              }
              of dw) this.latestSend.get(sw) === xw && (ww ? this.unsaved.delete(sw) : this.unsaved.set(sw, xw))
          },
          ow = this.heldWaiters;
        this.heldWaiters = [];
        const vw = Kw.d.updateCosmetics(ww, dw).then((() => (sw(!0), !0)), (ww => (console.error("Failed to update cosmetics", ww), sw(!1), !1))),
          Ow = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Ow, vw]).then((ww => {
          let [dw, xw] = ww;
          return this.sendsInFlight--, dw && xw
        })), this.inFlight.then((ww => {
          for (const dw of ow) dw(ww)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ww) {
        return [...this.unsaved.values()].some((dw => dw > ww))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ww => {
          this.heldWaiters.push(ww)
        }))
      }
    };

    function vw() {
      const ww = ow.sendCount;
      return {
        whenSaved: async () => {
          const dw = await ow.whenSaved();
          return ow.failedSince(ww) ? "failed" : dw ? "saved" : "unsaved"
        }
      }
    }

    function Ow(ww, dw) {
      for (const [xw, sw] of dw) ww.setPlayerCosmetics(xw, sw);
      if (null === sw.gameBridge.latest("connectedGame").websocketUrl) ow.save(ww, dw);
      else
        for (const [xw, Kw] of dw) sw.gameBridge.send("updateMyCosmetic", {
          nK: xw,
          VK: Kw
        })
    }
  },
  39858: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw,
      g: () => Yw,
      i: () => tw
    });
    var sw = xw(66),
      Kw = xw(486),
      ow = xw(14),
      vw = xw(1428),
      Ow = xw(5330),
      Ww = xw(5338),
      Sw = xw(17);
    let Cw = null;

    function Hw() {
      Cw = null
    }

    function bw(ww) {
      const dw = ww.getOwnedCosmeticPacks(),
        xw = (0, Ww.d)(ww.dailyDrop, dw);
      return (ww, sw) => (0, Ow.z)(ww, sw, dw) || (0, Ww.f)(xw, ww, sw)
    }

    function mw(ww, dw) {
      const xw = {};
      for (const sw of Object.keys(ww)) {
        const Kw = ww[sw];
        void 0 !== Kw && dw(sw, Kw) && (xw[sw] = Kw)
      }
      return xw
    }

    function Dw(ww, dw) {
      return null === Cw || (0, vw.G)(ww) !== Kw.r.CUSTOMISATION || Cw.account !== dw ? null : Cw
    }

    function Yw(ww) {
      (0, sw.useEffect)((() => {
        Hw()
      }), []);
      const [dw] = (0, sw.useState)((() => {
        const dw = Dw(ow.c.get("menuStack"), ww.whamm);
        if (null === dw) return null;
        const xw = function(ww, dw, xw, sw, Kw) {
          const ow = {},
            vw = {};
          let Ow = !1,
            Ww = !1;
          for (const Cw of Object.keys(ww)) {
            const Sw = ww[Cw];
            if (void 0 === Sw || xw[Cw] !== sw[Cw]) continue;
            const Hw = Kw(Cw, Sw);
            dw[Cw] !== Sw || Hw ? (ow[Cw] = Sw, vw[Cw] = Hw, Ow ||= Hw) : Ww = !0
          }
          if (!Ow) return {};
          if (!Ww) return ow;
          const Sw = {};
          for (const Cw of Object.keys(ow)) vw[Cw] && (Sw[Cw] = ow[Cw]);
          return Sw
        }(dw.triedOn, dw.lockedThen, dw.worn, ww.getPlayerCosmetics(), bw(ww));
        return {
          ...dw,
          triedOn: xw
        }
      }));
      return dw
    }

    function tw(ww, dw, xw) {
      const Ow = (0, sw.useRef)({
        userContext: ww,
        state: dw,
        scrollTop: xw
      });
      Ow.current = {
        userContext: ww,
        state: dw,
        scrollTop: xw
      }, (0, sw.useEffect)((() => () => {
        const ww = Ow.current;
        ! function(ww, dw) {
          const xw = (0, vw.r)(ww, Kw.r.CUSTOMISATION) && (0, vw.G)(ww) !== Kw.r.CUSTOMISATION;
          Cw = xw ? dw : null
        }(ow.c.get("menuStack"), function(ww, dw, xw, sw) {
          return {
            ...dw,
            account: ww.whamm,
            scrollTop: xw,
            worn: {
              ...ww.getPlayerCosmetics()
            },
            lockedThen: mw(dw.triedOn, sw)
          }
        }(ww.userContext, ww.state, ww.scrollTop(), bw(ww.userContext)))
      }), [])
    }
    Sw.m.subscribe("appManagerUpdated|menuStack", (ww => {
      ! function(ww) {
        null === Cw || (0, vw.r)(ww, Kw.r.CUSTOMISATION) || (Cw = null)
      }(ww)
    }))
  },
  39954: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      h: () => Ww,
      i: () => Ow
    });
    var sw = xw(149);
    const Kw = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let ow = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      vw = Kw;
    new Map, new Map, new Map;

    function Ow(ww) {
      var dw;
      return null !== (dw = (0, sw.e)(ow, ww)) && void 0 !== dw ? dw : null
    }

    function Ww(ww) {
      var dw;
      return null !== (dw = (0, sw.e)(vw, ww)) && void 0 !== dw ? dw : null
    }

    function Sw(ww, dw) {
      const xw = ww[dw];
      return void 0 === xw || null === ("pet" === dw ? Ow(xw) : Ww(xw)) ? null : xw
    }
  },
  45838: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      d: () => vw
    });
    var sw = xw(149),
      Kw = xw(39954);

    function ow(ww, dw) {
      return "pet" === ww || "aura" === ww ? (0, Kw.d)(dw, ww) : null
    }

    function vw(ww, dw) {
      var xw, ow, vw;
      return null !== (xw = null !== (ow = (0, sw.e)(ww, dw)) && void 0 !== ow ? ow : null === (vw = (0, Kw.h)(dw)) || void 0 === vw ? void 0 : vw.ownInFirstPerson) && void 0 !== xw && xw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);