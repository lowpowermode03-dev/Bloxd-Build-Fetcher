export const id = 274;
export const ids = [274];
export const modules = {
  54386: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      CharacterCustomisationUI: () => wG
    });
    var kV = FV(76),
      iV = FV(3989),
      lV = FV(1472),
      fV = FV(1475),
      KV = FV(1414),
      yV = FV.n(KV),
      IV = FV(799),
      dV = FV(448),
      XV = FV(430),
      MV = FV(481),
      LV = FV(1565),
      jV = FV(3315),
      RV = FV(2099),
      eV = FV(4661),
      gV = FV(7227),
      YV = FV(5010),
      wV = FV(2696),
      oV = FV(1979),
      OV = FV(4189),
      tV = FV(21),
      qV = FV(54394),
      AV = FV(2091),
      TV = FV(3309),
      cV = FV(4967),
      pV = FV(3258),
      aV = FV(1897);
    FV(4554), FV(39350), FV(5014);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    FV(5243);
    var BV = FV(2727),
      mV = FV(5031),
      DV = FV(4254),
      CV = FV(4722),
      UV = FV(2019),
      JV = FV(2235);
    class EV {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(VV) {
        null !== VV && VV !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = VV)
      }
      isFor(VV) {
        return null === this.accountId || this.accountId === VV
      }
      overlay(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return VV.map(((VV, FV) => {
          var kV, iV;
          return null !== (kV = null !== (iV = this.slots.get(FV)) && void 0 !== iV ? iV : GV.get(FV)) && void 0 !== kV ? kV : VV
        }))
      }
    }
    class uV extends CV.d {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new EV;
        super("saved outfits", (async GV => {
          const FV = VV.isFor(GV.whamm),
            kV = new Map(VV.slots),
            iV = await UV.e.getSavedOutfits(GV);
          return FV ? VV.overlay(iV, kV) : iV
        })), this.unsaved = VV, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(VV, GV) {
        var FV, kV;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(VV)) || this.unsaved.before.set(VV, null !== (FV = null === (kV = this.getState().data) || void 0 === kV ? void 0 : kV[VV]) && void 0 !== FV ? FV : {});
        this.unsaved.slots.set(VV, GV), this.update((FV => FV.map(((FV, kV) => kV === VV ? GV : FV)))), this.sending || this.sendUnsaved()
      }
      clear(VV) {
        this.save(VV, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let VV = !1;
        for (; this.unsaved.slots.size > 0;) {
          const FV = new Map(this.unsaved.slots);
          let kV = this.getState().accountId;
          try {
            const VV = await fV.userContextManager.getCurrentUserContext();
            if (kV = VV.whamm, this.unsaved.moveTo(VV.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: GV,
              data: iV
            } = this.getState();
            let lV = iV;
            GV === VV.whamm && null !== lV || (lV = this.unsaved.overlay(await UV.e.getSavedOutfits(VV)), this.refresh()), await UV.e.setSavedOutfits(VV, lV), this.unsaved.isFor(VV.whamm) && lV.forEach(((VV, GV) => {
              const kV = this.unsaved.slots.get(GV);
              void 0 === kV || kV === FV.get(GV) ? this.unsaved.before.delete(GV) : this.unsaved.before.set(GV, VV)
            }))
          } catch (GV) {
            if (console.error("Failed to save outfits", GV), this.getState().accountId === kV && [...this.unsaved.slots].every((VV => {
                let [GV, kV] = VV;
                return FV.get(GV) === kV
              }))) {
              const GV = [...FV.values()].every(gV.m);
              JV.i.showMessage({
                translationKey: GV ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const kV = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((VV => VV.map(((VV, GV) => {
                var FV;
                return null !== (FV = kV.get(GV)) && void 0 !== FV ? FV : VV
              })))), VV = !0
            }
          }
          for (const [VV, GV] of FV) this.unsaved.slots.get(VV) === GV && this.unsaved.slots.delete(VV)
        }
        this.sending = !1, VV && this.refresh()
      }
    }
    const rV = new uV;
    var ZV = FV(1863),
      WV = FV(1444);

    function vV(VV) {
      let {
        wornOutfit: GV,
        onApply: FV
      } = VV;
      const {
        t: iV
      } = (0, LV.D)(), {
        accountId: fV,
        data: KV
      } = (0, CV.i)(rV, !1), {
        userContext: IV
      } = (0, lV.e)();

      function dV(VV) {
        var FV;
        (0, gV.e)(null !== (FV = rV.getState().data) && void 0 !== FV ? FV : [], GV, VV) ? JV.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): rV.save(VV, GV)
      }
      return (0, kV.useEffect)((() => {
        rV.ensureLoaded()
      }), []), null === KV || fV !== IV.whamm ? null : (0, WV.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, WV.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: iV("homePage:myOutfits")
        }), (0, WV.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: KV.map(((VV, kV) => {
            const lV = (0, gV.m)(VV);
            return (0, WV.jsxs)("div", {
              className: yV()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !lV
              }),
              children: [(0, WV.jsxs)("div", {
                ...(0, oV.ib)(),
                role: lV ? "button" : "link",
                "data-pad-focusable": !0,
                className: yV()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: lV,
                  CharacterPresetCardActive: !lV && (0, gV.f)(VV, GV)
                }),
                onClick: () => {
                  lV ? dV(kV) : FV(VV)
                },
                children: [lV && (0, WV.jsxs)(WV.Fragment, {
                  children: [(0, WV.jsx)(aV.e, {
                    name: "plus"
                  }), iV("homePage:saveOutfit")]
                }), !lV && (0, WV.jsxs)(WV.Fragment, {
                  children: [(0, WV.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, WV.jsx)(DV.d, {
                      cosmetics: VV
                    })
                  }), (0, WV.jsx)(oV.W, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, gV.f)(GV, VV) || dV(kV)
                    },
                    children: iV("general:save")
                  })]
                })]
              }), !lV && (0, WV.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": iV("general:delete"),
                title: iV("general:delete"),
                onClick: () => {
                  !async function(VV, GV) {
                    const FV = await ZV.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: kV,
                        data: iV
                      } = rV.getState();
                    !0 === FV && kV === fV && null !== iV && (0, gV.j)(iV[VV], GV) && rV.clear(VV)
                  }(kV, VV)
                },
                children: (0, WV.jsx)(aV.e, {
                  name: "trash-can"
                })
              })]
            }, kV)
          }))
        })]
      })
    }
    var SV = FV(169),
      PV = FV(1870),
      HV = FV(3249);

    function nV() {
      (0, HV.p)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function xV(VV) {
      let {
        Ii: GV,
        di: FV,
        missingRanks: kV,
        playerRanks: iV,
        canBuy: lV,
        closePopup: fV
      } = VV;
      const {
        t: KV
      } = (0, LV.D)(), yV = (0, OV.q)(Date.now()), IV = XV.p.find((VV => iV.includes(VV.rank))), MV = KV((void 0 === IV ? yV : (0, OV.l)(IV.id)).nameKey), {
        title: jV,
        subtitle: RV,
        textOpts: eV,
        soldRankUnlocks: gV
      } = function(VV, GV, FV, kV) {
        const iV = VV.find((VV => !(0, XV.i)(XV.p, VV)));
        if (void 0 === iV) return {
          title: FV.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === iV) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: kV
            }
          },
          soldRankUnlocks: !1
        };
        const lV = {
          rank: dV.o[iV].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: GV.some(dV.t) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: lV,
            subtitle: {
              ...lV,
              tierRank: kV
            }
          },
          soldRankUnlocks: !1
        }
      }(kV, iV, yV, MV), YV = lV && gV;
      return (0, WV.jsx)(PV.k, {
        className: "RankLockedCosmeticPopup",
        title: jV,
        subtitle: RV,
        textOpts: eV,
        confirm: YV ? {
          text: "general:getItNow",
          onClick: () => {
            fV(), nV()
          }
        } : {
          text: "general:ok",
          onClick: fV
        },
        cancel: YV ? {
          text: "general:cancel",
          onClick: fV
        } : void 0,
        children: (0, WV.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, WV.jsx)(mV.e, {
            Ii: GV,
            di: FV
          })
        })
      })
    }
    var sV = FV(38945),
      NV = FV(4634);

    function zV(VV, GV) {
      const FV = (0, jV.f)(VV, GV);
      return void 0 === (null === FV || void 0 === FV ? void 0 : FV.colourGroup) ? null : `${FV.cosmeticPack}_${VV}_${FV.colourGroup}`
    }

    function bV(VV, GV) {
      const FV = new Set,
        kV = new Set,
        iV = new Set;
      for (const lV of Object.keys(jV.d[VV])) {
        const fV = zV(VV, lV);
        null !== fV && ((0, NV.y)(VV, lV, GV) ? (kV.add(fV), (0, NV.C)((0, jV.f)(VV, lV).cosmeticPack, GV) || iV.add(fV)) : FV.add(fV))
      }
      for (const lV of FV) kV.has(lV) && iV.add(lV);
      return iV
    }

    function hV(VV, GV, FV) {
      var kV;
      const iV = (0, jV.f)(VV, GV);
      if (void 0 === (null === iV || void 0 === iV ? void 0 : iV.colourGroup)) return null;
      const lV = null === (kV = AV.b[iV.cosmeticPack].colourGroups) || void 0 === kV ? void 0 : kV[iV.colourGroup];
      return !0 !== (null === lV || void 0 === lV ? void 0 : lV.showSwatchSelector) || FV.has(zV(VV, GV)) ? null : lV
    }

    function QV(VV, GV, FV, kV) {
      return !(0, NV.y)(VV, GV, FV) || kV && null !== (0, NV.p)(VV, GV, FV)
    }

    function VG(VV, GV, FV, kV) {
      const iV = bV(VV, GV),
        lV = [],
        fV = Object.keys(jV.d[VV]).sort(((GV, FV) => {
          var kV, iV, lV, fV;
          return (null !== (kV = null === (iV = (0, jV.f)(VV, GV)) || void 0 === iV ? void 0 : iV.clientIdx) && void 0 !== kV ? kV : 0) - (null !== (lV = null === (fV = (0, jV.f)(VV, FV)) || void 0 === fV ? void 0 : fV.clientIdx) && void 0 !== lV ? lV : 0)
        }));
      for (const yV of fV) {
        var KV;
        if (!QV(VV, yV, GV, FV)) continue;
        const fV = hV(VV, yV, iV),
          IV = (0, jV.e)(yV);
        if (null === fV || !IV) {
          lV.push({
            di: yV,
            hasColours: !1
          });
          continue
        }
        const dV = (0, AV.d)(fV.colours),
          XV = null !== (KV = kV[zV(VV, yV)]) && void 0 !== KV ? KV : dV;
        (null === (0, jV.f)(VV, `${VV}_${IV[0]}_${XV}`) ? dV : XV).toString() === IV[1].toString() && lV.push({
          di: yV,
          hasColours: !0
        })
      }
      return lV
    }
    const GG = CSS.supports("content-visibility", "auto");
    var FG = FV(3319),
      kG = FV(5029),
      iG = FV(1878);

    function lG(VV) {
      let {
        emotes: GV,
        equippedEmoteIds: FV,
        ownedPacks: kV,
        onUpdateLoadout: iV,
        onEmoteSelected: lV,
        onEquipPreviewSkin: fV
      } = VV;
      const {
        t: KV
      } = (0, LV.D)(), dV = new Set(FV), XV = FV.length >= IV.j;
      return (0, WV.jsxs)(WV.Fragment, {
        children: [!1, (0, WV.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, WV.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: KV("emotes:equippedCount", {
              count: FV.length,
              max: IV.j
            })
          }), (0, WV.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: KV("emotes:loadoutHint")
          })]
        }), (0, WV.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: GV.map((VV => {
            var GV, fV;
            let {
              di: IV
            } = VV;
            const MV = IV,
              LV = FV.indexOf(MV),
              jV = -1 !== LV,
              RV = (0, NV.y)("emote", MV, kV),
              eV = RV || !jV && XV;
            return (0, WV.jsxs)("div", {
              className: yV()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: jV
              }),
              onClick: () => {
                lV(MV)
              },
              children: [(0, WV.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, WV.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,kG.g)("emote",MV)})`
                  },
                  "aria-hidden": !0
                }), (0, WV.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (GV = null === (fV = (0, FG.i)(MV)) || void 0 === fV ? void 0 : fV.displayName) && void 0 !== GV ? GV : MV
                })]
              }), (0, WV.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [jV && (0, WV.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: LV + 1
                }), RV && (0, WV.jsx)(aV.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, WV.jsx)(iG.i, {
                  tooltipInner: (0, WV.jsx)(WV.Fragment, {
                    children: KV(jV ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, WV.jsx)("div", {
                    className: yV()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: eV,
                      EmoteCustomPartToggleEquipped: jV
                    }),
                    onClick: VV => {
                      VV.stopPropagation(), eV || function(VV) {
                        dV.has(VV) ? iV(FV.filter((GV => GV !== VV))) : XV || iV([...FV, VV])
                      }(MV)
                    },
                    children: (0, WV.jsx)(aV.e, {
                      name: jV ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, MV)
          }))
        })]
      })
    }
    var fG = FV(1649);

    function KG(VV) {
      var GV;
      let {
        Ii: FV,
        di: kV,
        colourGroup: iV,
        onPickColour: lV
      } = VV;
      const fV = null === (GV = (0, jV.e)(kV)) || void 0 === GV ? void 0 : GV[1].toString(),
        KV = iV.colours.map(((VV, GV) => ({
          colour: VV,
          index: GV
        }))).sort(((VV, GV) => VV.colour.order - GV.colour.order));
      return (0, WV.jsxs)(fG.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, WV.jsx)(aV.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: MV.O[FV]
        }), (0, WV.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: KV.map((VV => {
            let {
              colour: GV,
              index: FV
            } = VV;
            return (0, WV.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${FV+1}`,
              className: yV()("CosmeticColorOption", {
                CosmeticColorOptionSelected: fV === FV.toString()
              }),
              style: {
                backgroundColor: `rgb(${GV.rbg.join(",")})`
              },
              onClick: () => {
                lV(FV)
              }
            }, GV.rbg.join())
          }))
        })]
      })
    }
    var yG = FV(45281),
      IG = FV(6816);

    function dG(VV) {
      let {
        name: GV
      } = VV;
      const {
        t: FV
      } = (0, LV.D)(), {
        clientEscMenuOptions: kV
      } = (0, tV.l)(["clientEscMenuOptions"]), iV = kV.ownCosmeticsInFirstPerson;
      return (0, WV.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [FV("general:showInFirstPerson"), (0, WV.jsx)(IG.e, {
          checked: (0, yG.i)(iV, GV),
          onChange: VV => {
            tV.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...iV,
                [GV]: VV.target.checked
              }
            })
          }
        })]
      })
    }
    var XG = FV(4942),
      MG = FV(4052);
    const LG = {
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

    function jG(VV) {
      let {
        get: {
          kind: GV,
          pack: FV
        }
      } = VV;
      const {
        t: kV
      } = (0, LV.D)();
      return (0, WV.jsxs)(oV.M, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, XG.h)(FV, "triedOnGet")
        },
        children: [(0, WV.jsx)(aV.e, {
          name: "store"
        }), "characters" === GV ? kV("homePage:getPack", {
          name: (0, MG.d)(FV)
        }) : kV(LG[GV])]
      })
    }
    var RG = FV(4642);

    function eG(VV) {
      let {
        locked: GV,
        children: FV
      } = VV;
      return GV ? (0, WV.jsx)(gG, {
        children: FV
      }) : FV
    }

    function gG(VV) {
      var GV;
      let {
        children: FV
      } = VV;
      const {
        t: kV
      } = (0, LV.D)(), {
        userContext: iV
      } = (0, lV.e)(), fV = null !== (GV = iV.dailyDrop) && void 0 !== GV && GV.hidden ? kV("dailyDrop:lockedFromHidden") : kV("dailyDrop:lockedFrom");
      return (0, WV.jsx)(iG.i, {
        tooltipInner: (0, WV.jsx)(WV.Fragment, {
          children: fV
        }),
        children: FV
      })
    }
    var YG = FV(39244);
    const wG = (0, kV.memo)((function(VV) {
      var GV, FV, KV, CV, UV, JV;
      let {
        sections: EV,
        jump: uV,
        onSectionShown: rV
      } = VV;
      const {
        t: PV
      } = (0, LV.D)(), {
        userContext: HV,
        isUserContextUpdating: QV
      } = (0, lV.e)(), FG = (0, iV.b)(), {
        gameState: kG
      } = (0, tV.l)(["gameState"]), iG = (0, YG.i)(HV), [fG, IG] = (0, kV.useState)(null !== (GV = null === iG || void 0 === iG ? void 0 : iG.triedOn) && void 0 !== GV ? GV : {}), [XG, MG] = (0, kV.useState)(null !== (FV = null === iG || void 0 === iG ? void 0 : iG.colourIdx) && void 0 !== FV ? FV : {}), [LG, gG] = (0, kV.useState)(null !== (KV = null === iG || void 0 === iG ? void 0 : iG.clicked) && void 0 !== KV ? KV : null), {
        previewEmote: wG,
        triggerEmote: oG
      } = (0, YV.f)(), OG = (0, kV.useRef)(IV.p.reduce(((VV, GV) => (VV[GV] = (0, eV.d)(GV), VV)), {})), tG = (0, kV.useRef)(!1), qG = (0, kV.useRef)(null), {
        listRef: AG,
        listProps: TG,
        isSectionDrawn: cG,
        sectionRef: pG,
        scrollTop: aG
      } = function(VV, GV, FV) {
        let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const lV = (0, kV.useRef)(null),
          fV = (0, kV.useRef)(null !== iV && void 0 !== iV ? iV : 0),
          KV = (0, kV.useRef)(iV),
          yV = (0, kV.useRef)(new Map),
          IV = (0, kV.useRef)(null),
          dV = (0, kV.useRef)(null),
          [XV, MV] = (0, kV.useState)(new Set);

        function LV() {
          null !== dV.current && (cancelAnimationFrame(dV.current), dV.current = null)
        }

        function jV(VV, GV, FV) {
          let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const KV = lV.current,
            yV = KV.scrollTop,
            IV = VV();
          KV.scrollTop = IV, fV.current = GV ? IV : KV.scrollTop;
          const XV = KV.scrollTop === yV ? kV + 1 : 0;
          if (iV <= 1 || XV > 2 && (!GV || Math.abs(KV.scrollTop - IV) < 1)) return dV.current = null, void FV();
          dV.current = requestAnimationFrame((() => {
            jV(VV, GV, FV, XV, iV - 1)
          }))
        }

        function RV() {
          if (null !== dV.current) return;
          const GV = lV.current;
          fV.current = GV.scrollTop;
          const kV = GV.getBoundingClientRect().top,
            iV = GV.scrollTop + GV.clientHeight >= GV.scrollHeight - 2;
          let KV = VV[0];
          for (const FV of VV) {
            const VV = yV.current.get(FV);
            VV && (iV || VV.getBoundingClientRect().top <= kV + 48) && (KV = FV)
          }
          KV !== IV.current && (IV.current = KV, FV(KV))
        }
        return (0, kV.useEffect)((() => {
          if (GG) return;
          const VV = new Map;
          for (const [FV, kV] of yV.current) VV.set(kV, FV);
          const GV = new IntersectionObserver((GV => {
            const FV = GV.filter((VV => VV.isIntersecting));
            FV.length > 0 && MV((GV => {
              const kV = new Set(GV);
              for (const iV of FV) kV.add(VV.get(iV.target));
              return kV
            }))
          }), {
            root: lV.current,
            rootMargin: "100% 0px"
          });
          for (const FV of VV.keys()) GV.observe(FV);
          return () => {
            GV.disconnect()
          }
        }), [VV]), (0, kV.useLayoutEffect)((() => {
          var kV;
          const iV = KV.current;
          if (KV.current = null, null !== iV) return jV((() => iV), !0, RV), LV;
          const fV = 0 === GV.seq ? VV[0] : VV.includes(GV.tab) ? GV.tab : null !== (kV = IV.current) && void 0 !== kV ? kV : VV[0];
          IV.current = fV, FV(fV);
          const dV = yV.current.get(GV.tab);
          if (0 !== GV.seq && dV) {
            const VV = lV.current;
            jV((() => VV.scrollTop + dV.getBoundingClientRect().top - VV.getBoundingClientRect().top), !1, (() => {}))
          }
          return LV
        }), [GV]), {
          listRef: lV,
          scrollTop: () => fV.current,
          listProps: {
            onScroll: RV,
            onWheel: LV,
            onTouchStart: LV,
            onPointerDown: LV,
            onKeyDown: LV
          },
          isSectionDrawn: VV => GG || XV.has(VV),
          sectionRef: VV => GV => {
            GV ? yV.current.set(VV, GV) : yV.current.delete(VV)
          }
        }
      }(EV, uV, rV, null !== (CV = null === iG || void 0 === iG ? void 0 : iG.scrollTop) && void 0 !== CV ? CV : null);
      (0, YG.l)(HV, {
        triedOn: fG,
        clicked: LG,
        colourIdx: XG
      }, aG);
      const [BG, mG] = (0, kV.useState)(!1), DG = (0, kV.useRef)(null), CG = (0, kV.useRef)(null);

      function UG() {
        null !== DG.current && (clearTimeout(DG.current), DG.current = null);
        const VV = CG.current;
        null !== VV && (CG.current = null, (0, sV.e)(HV, [
          ["emote", VV]
        ]))
      }

      function JG(VV, GV, FV) {
        var kV;
        OG.current = {
          ...OG.current,
          [VV]: GV
        }, FG(), FV && (0, sV.e)(HV, [
          [VV, GV]
        ]);
        const iV = (0, jV.e)(GV),
          lV = zV(VV, GV);
        iV && null !== lV && MG((VV => ({
          ...VV,
          [lV]: parseInt(iV[1])
        }))), null !== (kV = qG.current) && void 0 !== kV && kV.isReady() && qG.current.updateCosmetic(VV, GV)
      }

      function EG(VV) {
        IG((GV => {
          const FV = {
            ...GV
          };
          return delete FV[VV], FV
        }))
      }

      function uG(VV) {
        Object.keys(fG).length > 0 && IG({});
        const GV = (0, NV.l)(VV, OG.current, rG, WG);
        for (const [FV, kV] of GV) JG(FV, kV, !1);
        GV.length > 0 && (0, sV.e)(HV, GV)
      }(0, wV.c)("cosmeticsUpdated", (VV => {
        let GV = !1;
        for (const {
            local: FV,
            Ii: kV,
            di: iV
          }
          of VV) {
          if (!FV) return;
          GV = !0, tG.current || JG(kV, iV, !1), FG()
        }
        GV && (tG.current = !0)
      })), (0, kV.useEffect)((() => {
        if (!QV) {
          for (const [VV, GV] of Object.entries(HV.getPlayerCosmetics())) JG(VV, GV, !1);
          FG()
        }
      }), [QV]), (0, kV.useEffect)((() => () => {
        UG()
      }), []);
      const rG = HV.getOwnedCosmeticPacks(),
        ZG = (0, RG.d)(HV.dailyDrop, rG),
        WG = (VV, GV) => (0, RG.e)(ZG, VV, GV),
        vG = (0, BV.usePurchasesAllowed)(),
        SG = (0, kV.useMemo)((() => {
          const VV = new Map;
          for (const GV of EV) "characters" !== GV && VV.set(GV, VG(GV, rG, vG, XG));
          return VV
        }), [EV, rG, vG, XG]),
        PG = HV.getPlayerRanks(),
        HG = HV === fV.NULL_USER_CONTEXT ? "" : HV.getPlayerName(),
        nG = null !== (UV = null !== (JV = fG.nameColour) && void 0 !== JV ? JV : HV.getPlayerCosmetics().nameColour) && void 0 !== UV ? UV : dV.e,
        xG = (0, kV.useMemo)((() => ({
          name: HG,
          ranks: PG,
          nameColour: nG
        })), [HG, PG, nG]),
        sG = Object.entries(RV.b).filter((VV => {
          let [GV, FV] = VV;
          const kV = AV.b[FV.cosmeticPack],
            iV = (0, TV.F)(FV.cosmetics, rG) || (0, NV.E)(FV.cosmetics, rG),
            lV = void 0 !== (0, NV.f)(GV);
          return !!(kV.clientSelectable || lV || iV) && !((kV.purchasable || lV) && !iV && !vG)
        })),
        NG = "piece" === (null === LG || void 0 === LG ? void 0 : LG.kind) ? LG : null,
        zG = null !== NG && fG[NG.Ii] === NG.di,
        bG = null !== NG && !zG && OG.current[NG.Ii] === NG.di,
        hG = null === NG ? null : function(VV, GV, FV) {
          return hV(VV, GV, bV(VV, FV))
        }(NG.Ii, NG.di, rG),
        QG = (zG || bG) && null !== hG ? NG : null,
        VF = vG && null !== LG ? (0, NV.h)(LG, rG) : null;

      function GF(VV, GV) {
        let {
          Ii: FV,
          di: kV
        } = VV;
        const iV = `${FV}_${(0,jV.e)(kV)[0]}_${GV}`;
        MG((VV => ({
          ...VV,
          [zV(FV, kV)]: GV
        }))), gG({
          kind: "piece",
          Ii: FV,
          di: iV
        }), ((VV, GV) => (0, NV.y)(VV, GV, rG) || WG(VV, GV))(FV, iV) ? IG((VV => ({
          ...VV,
          [FV]: iV
        }))) : (fG[FV] && EG(FV), JG(FV, iV, !0))
      }

      function FF(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kV = GV === OG.current[VV],
          iV = fG[VV] === GV,
          lV = (0, NV.y)(VV, GV, rG),
          fV = !lV && (0, RG.e)(ZG, VV, GV),
          KV = lV || fV,
          IV = KV || kV ? [] : function(VV, GV, FV) {
            if ("cape" === VV) {
              const {
                needsSuperRankPerks: VV,
                rank: kV
              } = dV.l[GV];
              return [...VV && !(0, XV.d)(FV) ? [XV.s.rank] : [], ...void 0 === kV || FV.includes(kV) ? [] : [kV]]
            }
            return "nameColour" !== VV || (0, SV.Pc)(FV, GV) ? [] : [XV.s.rank]
          }(VV, GV, PG),
          MV = 0 === IV.length;
        return (0, WV.jsx)(eG, {
          locked: fV,
          children: (0, WV.jsxs)("div", {
            "data-pad-focusable": !0,
            className: yV()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: kV && !iV,
              TryingOnCharCustomPartWrapper: iV,
              DisabledCharCustomPartWrapper: !MV,
              CharCustomPartWrapperProfileEffect: "profileEffect" === VV
            }),
            onClick: () => {
              if (!MV) return FV = {
                Ii: VV,
                di: GV,
                missingRanks: IV,
                playerRanks: PG,
                canBuy: vG
              }, void ZV.NotificationProvider.showCustomPopup({
                body: VV => (0, WV.jsx)(xV, {
                  ...FV,
                  closePopup: VV
                }),
                disableExitButton: !0
              });
              var FV;
              if (gG({
                  kind: "piece",
                  Ii: VV,
                  di: GV
                }), KV) IG((FV => {
                if (FV[VV] === GV) {
                  const GV = {
                    ...FV
                  };
                  return delete GV[VV], GV
                }
                return {
                  ...FV,
                  [VV]: GV
                }
              }));
              else {
                var kV;
                if (fG[VV] && EG(VV), GV === OG.current[VV]) return;
                (BG || null !== (kV = qG.current) && void 0 !== kV && kV.isReady()) && JG(VV, GV, !0)
              }
            },
            children: ["profileEffect" === VV && (0, WV.jsx)(cV.d, {
              profileEffect: GV,
              name: HV.getPlayerName(),
              cosmetics: HV.getPlayerCosmetics()
            }), "profileEffect" !== VV && (0, WV.jsx)(mV.e, {
              Ii: VV,
              di: GV
            }), KV && (0, WV.jsx)(aV.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), FV && (0, WV.jsx)(aV.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, GV)
      }

      function kF() {
        return (0, WV.jsxs)(WV.Fragment, {
          children: [!1, (0, WV.jsx)(vV, {
            wornOutfit: (0, gV.p)(OG.current),
            onApply: VV => {
              uG(VV)
            }
          }), (0, WV.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: sG.map((VV => {
              let [GV, FV] = VV;
              const {
                cosmetics: kV
              } = FV, iV = (0, RV.e)(FV), lV = (0, NV.z)(kV, rG), fV = !lV && function(VV, GV) {
                return Object.entries(GV).some((GV => {
                  let [FV, kV] = GV;
                  return (0, RG.e)(VV, FV, kV)
                }))
              }(ZG, kV), KV = lV || fV, IV = (0, gV.f)(iV, fG), dV = !IV && (0, gV.f)(kV, OG.current);
              return (0, WV.jsx)(eG, {
                locked: fV,
                children: (0, WV.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: yV()("CharacterPresetCard", {
                    CharacterPresetCardActive: dV,
                    CharacterPresetCardTryingOn: IV
                  }),
                  onClick: () => {
                    gG({
                      kind: "characters",
                      setName: GV
                    }), KV && !(0, NV.E)(kV, rG) ? function(VV) {
                      (0, gV.f)(VV, fG) ? IG({}): IG({
                        ...VV
                      })
                    }(iV) : uG(iV)
                  },
                  children: [(0, WV.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,pV.i)(GV)})`
                    }
                  }), KV && (0, WV.jsx)(aV.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, GV)
            }))
          }), sG.map((VV => {
            let [GV, {
              cosmetics: FV
            }] = VV;
            return (0, NV.E)(FV, rG) && (0, WV.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, NV.d)(FV).map((VV => {
                let [GV, FV] = VV;
                return FF(GV, FV)
              }))
            }, GV)
          }))]
        })
      }

      function iF(VV) {
        return (0, WV.jsxs)(WV.Fragment, {
          children: [("cape" === VV || "nameColour" === VV) && !(0, XV.d)(PG) && (0, WV.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, WV.jsx)(OV.h, {}), PV((0, OV.q)(Date.now()).unlockWithKey), vG && (0, WV.jsx)(oV.h, {
              onClick: () => {
                nV()
              },
              children: PV("general:getItNow")
            })]
          }), "characters" === VV && kF(), "emote" === VV && (0, WV.jsx)(lG, {
            emotes: SG.get("emote"),
            equippedEmoteIds: (0, NV.s)(OG.current.emote, rG, WG),
            ownedPacks: rG,
            onUpdateLoadout: VV => {
              const GV = (0, eV.k)(VV);
              var FV;
              OG.current = {
                ...OG.current,
                emote: GV
              }, HV.setPlayerCosmetics("emote", GV), FG(), FV = GV, CG.current = FV, null !== DG.current && clearTimeout(DG.current), DG.current = setTimeout(UG, 350)
            },
            onEmoteSelected: VV => {
              oG(VV), gG({
                kind: "piece",
                Ii: "emote",
                di: VV
              })
            },
            onEquipPreviewSkin: () => {
              ! function(VV, GV) {
                for (const FV of IV.p)(0, RV.g)(FV) && VV(FV, "skin" === FV ? "skin_preview" : `${FV}_none`, !1);
                GV()
              }(JG, FG)
            }
          }), "characters" !== VV && "emote" !== VV && (GV = VV, (0, WV.jsxs)(WV.Fragment, {
            children: [!1, (0, WV.jsx)("div", {
              className: yV()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === GV
              }),
              children: SG.get(GV).map((VV => {
                let {
                  di: FV,
                  hasColours: kV
                } = VV;
                return FF(GV, FV, kV)
              }))
            })]
          }))]
        });
        var GV
      }
      return (0, WV.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, WV.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, WV.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [BG && (0, WV.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, WV.jsx)(DV.d, {
                cosmetics: {
                  ...OG.current,
                  ...fG
                }
              })
            }), !BG && (0, WV.jsx)(qV.CharacterPreview, {
              ref: qG,
              forcedCosmetics: fG,
              Qd: wG.id,
              emotePlaySeq: wG.seq,
              nametag: xG,
              OF: !0,
              loadingOutfit: HV.getPlayerCosmetics(),
              onReady: () => {
                for (const VV of IV.p) JG(VV, OG.current[VV], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                mG(!0)
              }
            }), null !== QG && (0, WV.jsx)(KG, {
              Ii: QG.Ii,
              di: QG.di,
              colourGroup: hG,
              onPickColour: VV => {
                GF(QG, VV)
              }
            }), null !== VF && (0, WV.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, WV.jsx)(jG, {
                get: VF
              })
            })]
          }), (0, WV.jsx)("div", {
            ref: AG,
            className: "CharCustomisPartSelectorWrapper",
            ...TG,
            children: EV.map((VV => {
              const GV = (0, yG.e)(VV, OG.current);
              return (0, WV.jsxs)("section", {
                ref: pG(VV),
                className: yV()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !cG(VV)
                }),
                children: [(0, WV.jsxs)("h3", {
                  className: yV()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== GV
                  }),
                  children: [(0, WV.jsx)(aV.e, {
                    name: MV.O[VV]
                  }), PV(MV.S[VV]), null !== GV && (0, WV.jsx)(dG, {
                    name: GV
                  })]
                }), cG(VV) && iF(VV)]
              }, VV)
            }))
          })]
        })
      })
    }))
  },
  38945: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => fV
    });
    var kV = FV(2645),
      iV = FV(2019);
    const lV = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(VV, GV) {
        VV !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = VV;
        for (const [kV, iV] of GV) this.pending.set(kV, iV);
        if (null !== this.timer) return;
        const FV = this.lastSentAt + 1100 - Date.now();
        FV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(VV) {
        const GV = Array.from(this.pending, (VV => {
          let [GV, FV] = VV;
          return {
            Ii: GV,
            di: FV
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const FV = ++this.sends;
        for (const {
            Ii: iV
          }
          of GV) this.latestSend.set(iV, FV);
        const kV = VV => {
            for (const {
                Ii: kV
              }
              of GV) this.latestSend.get(kV) === FV && (VV ? this.unsaved.delete(kV) : this.unsaved.set(kV, FV))
          },
          lV = this.heldWaiters;
        this.heldWaiters = [];
        const fV = iV.e.updateCosmetics(VV, GV).then((() => (kV(!0), !0)), (VV => (console.error("Failed to update cosmetics", VV), kV(!1), !1))),
          KV = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([KV, fV]).then((VV => {
          let [GV, FV] = VV;
          return this.sendsInFlight--, GV && FV
        })), this.inFlight.then((VV => {
          for (const GV of lV) GV(VV)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(VV) {
        return [...this.unsaved.values()].some((GV => GV > VV))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((VV => {
          this.heldWaiters.push(VV)
        }))
      }
    };

    function fV() {
      const VV = lV.sendCount;
      return {
        whenSaved: async () => {
          const GV = await lV.whenSaved();
          return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
        }
      }
    }

    function KV(VV, GV) {
      for (const [FV, kV] of GV) VV.setPlayerCosmetics(FV, kV);
      if (null === kV.gameBridge.latest("connectedGame").websocketUrl) lV.save(VV, GV);
      else
        for (const [FV, iV] of GV) kV.gameBridge.send("updateMyCosmetic", {
          Ii: FV,
          di: iV
        })
    }
  },
  39244: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => XV,
      i: () => RV,
      l: () => eV
    });
    var kV = FV(76),
      iV = FV(481),
      lV = FV(21),
      fV = FV(1428),
      KV = FV(4634),
      yV = FV(4642),
      IV = FV(27);
    let dV = null;

    function XV() {
      dV = null
    }

    function MV(VV) {
      const GV = VV.getOwnedCosmeticPacks(),
        FV = (0, yV.d)(VV.dailyDrop, GV);
      return (VV, kV) => (0, KV.y)(VV, kV, GV) || (0, yV.e)(FV, VV, kV)
    }

    function LV(VV, GV) {
      const FV = {};
      for (const kV of Object.keys(VV)) {
        const iV = VV[kV];
        void 0 !== iV && GV(kV, iV) && (FV[kV] = iV)
      }
      return FV
    }

    function jV(VV, GV) {
      return null === dV || (0, fV.B)(VV) !== iV.j.CUSTOMISATION || dV.account !== GV ? null : dV
    }

    function RV(VV) {
      (0, kV.useEffect)((() => {
        XV()
      }), []);
      const [GV] = (0, kV.useState)((() => {
        const GV = jV(lV.e.get("menuStack"), VV.whamm);
        if (null === GV) return null;
        const FV = function(VV, GV, FV, kV, iV) {
          const lV = {},
            fV = {};
          let KV = !1,
            yV = !1;
          for (const dV of Object.keys(VV)) {
            const IV = VV[dV];
            if (void 0 === IV || FV[dV] !== kV[dV]) continue;
            const XV = iV(dV, IV);
            GV[dV] !== IV || XV ? (lV[dV] = IV, fV[dV] = XV, KV ||= XV) : yV = !0
          }
          if (!KV) return {};
          if (!yV) return lV;
          const IV = {};
          for (const dV of Object.keys(lV)) fV[dV] && (IV[dV] = lV[dV]);
          return IV
        }(GV.triedOn, GV.lockedThen, GV.worn, VV.getPlayerCosmetics(), MV(VV));
        return {
          ...GV,
          triedOn: FV
        }
      }));
      return GV
    }

    function eV(VV, GV, FV) {
      const KV = (0, kV.useRef)({
        userContext: VV,
        state: GV,
        scrollTop: FV
      });
      KV.current = {
        userContext: VV,
        state: GV,
        scrollTop: FV
      }, (0, kV.useEffect)((() => () => {
        const VV = KV.current;
        ! function(VV, GV) {
          const FV = (0, fV.l)(VV, iV.j.CUSTOMISATION) && (0, fV.B)(VV) !== iV.j.CUSTOMISATION;
          dV = FV ? GV : null
        }(lV.e.get("menuStack"), function(VV, GV, FV, kV) {
          return {
            ...GV,
            account: VV.whamm,
            scrollTop: FV,
            worn: {
              ...VV.getPlayerCosmetics()
            },
            lockedThen: LV(GV.triedOn, kV)
          }
        }(VV.userContext, VV.state, VV.scrollTop(), MV(VV.userContext)))
      }), [])
    }
    IV.i.subscribe("appManagerUpdated|menuStack", (VV => {
      ! function(VV) {
        null === dV || (0, fV.l)(VV, iV.j.CUSTOMISATION) || (dV = null)
      }(VV)
    }))
  },
  39330: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => IV,
      g: () => yV,
      h: () => KV
    });
    var kV = FV(162);
    const iV = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let lV = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      fV = iV;
    new Map, new Map, new Map;

    function KV(VV) {
      var GV;
      return null !== (GV = (0, kV.d)(lV, VV)) && void 0 !== GV ? GV : null
    }

    function yV(VV) {
      var GV;
      return null !== (GV = (0, kV.d)(fV, VV)) && void 0 !== GV ? GV : null
    }

    function IV(VV, GV) {
      const FV = VV[GV];
      return void 0 === FV || null === ("pet" === GV ? KV(FV) : yV(FV)) ? null : FV
    }
  },
  45281: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      i: () => fV
    });
    var kV = FV(162),
      iV = FV(39330);

    function lV(VV, GV) {
      return "pet" === VV || "aura" === VV ? (0, iV.e)(GV, VV) : null
    }

    function fV(VV, GV) {
      var FV, lV, fV;
      return null !== (FV = null !== (lV = (0, kV.d)(VV, GV)) && void 0 !== lV ? lV : null === (fV = (0, iV.g)(GV)) || void 0 === fV ? void 0 : fV.ownInFirstPerson) && void 0 !== FV && FV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);