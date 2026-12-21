export const id = 261;
export const ids = [261];
export const modules = {
  53938: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      CharacterCustomisationUI: () => Jm
    });
    var uE = XE(86),
      OE = XE(3951),
      pE = XE(1441),
      lE = XE(1448),
      UE = XE(1392),
      DE = XE.n(UE),
      qE = XE(787),
      CE = XE(735),
      IE = XE(728),
      cE = XE(452),
      LE = XE(1530),
      ME = XE(3285),
      eE = XE(2093),
      AE = XE(4586),
      PE = XE(7212),
      oE = XE(4955),
      JE = XE(2682),
      TE = XE(1991),
      yE = XE(4155),
      bE = XE(25),
      HE = XE(53942),
      hE = XE(2091),
      jE = XE(3283),
      zE = XE(4906),
      QE = XE(3229),
      SE = XE(1897);
    XE(4493), XE(38912), XE(4958);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    XE(5213);
    var iE = XE(2714),
      sE = XE(4983),
      RE = XE(4206),
      BE = XE(4642),
      fE = XE(2032),
      KE = XE(2219);
    class gE {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(EE) {
        null !== EE && EE !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = EE)
      }
      isFor(EE) {
        return null === this.accountId || this.accountId === EE
      }
      overlay(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return EE.map(((EE, XE) => {
          var uE, OE;
          return null !== (uE = null !== (OE = this.slots.get(XE)) && void 0 !== OE ? OE : mE.get(XE)) && void 0 !== uE ? uE : EE
        }))
      }
    }
    class WE extends BE.e {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new gE;
        super("saved outfits", (async mE => {
          const XE = EE.isFor(mE.whamm),
            uE = new Map(EE.slots),
            OE = await fE.b.getSavedOutfits(mE);
          return XE ? EE.overlay(OE, uE) : OE
        })), this.unsaved = EE, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(EE, mE) {
        var XE, uE;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(EE)) || this.unsaved.before.set(EE, null !== (XE = null === (uE = this.getState().data) || void 0 === uE ? void 0 : uE[EE]) && void 0 !== XE ? XE : {});
        this.unsaved.slots.set(EE, mE), this.update((XE => XE.map(((XE, uE) => uE === EE ? mE : XE)))), this.sending || this.sendUnsaved()
      }
      clear(EE) {
        this.save(EE, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let EE = !1;
        for (; this.unsaved.slots.size > 0;) {
          const XE = new Map(this.unsaved.slots);
          let uE = this.getState().accountId;
          try {
            const EE = await lE.userContextManager.getCurrentUserContext();
            if (uE = EE.whamm, this.unsaved.moveTo(EE.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: mE,
              data: OE
            } = this.getState();
            let pE = OE;
            mE === EE.whamm && null !== pE || (pE = this.unsaved.overlay(await fE.b.getSavedOutfits(EE)), this.refresh()), await fE.b.setSavedOutfits(EE, pE), this.unsaved.isFor(EE.whamm) && pE.forEach(((EE, mE) => {
              const uE = this.unsaved.slots.get(mE);
              void 0 === uE || uE === XE.get(mE) ? this.unsaved.before.delete(mE) : this.unsaved.before.set(mE, EE)
            }))
          } catch (mE) {
            if (console.error("Failed to save outfits", mE), this.getState().accountId === uE && [...this.unsaved.slots].every((EE => {
                let [mE, uE] = EE;
                return XE.get(mE) === uE
              }))) {
              const mE = [...XE.values()].every(PE.h);
              KE.g.showMessage({
                translationKey: mE ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const uE = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((EE => EE.map(((EE, mE) => {
                var XE;
                return null !== (XE = uE.get(mE)) && void 0 !== XE ? XE : EE
              })))), EE = !0
            }
          }
          for (const [EE, mE] of XE) this.unsaved.slots.get(EE) === mE && this.unsaved.slots.delete(EE)
        }
        this.sending = !1, EE && this.refresh()
      }
    }
    const xE = new WE;
    var NE = XE(1850),
      FE = XE(1412);

    function wE(EE) {
      let {
        wornOutfit: mE,
        onApply: XE
      } = EE;
      const {
        t: OE
      } = (0, LE.F)(), {
        accountId: lE,
        data: UE
      } = (0, BE.h)(xE, !1), {
        userContext: qE
      } = (0, pE.d)();

      function CE(EE) {
        var XE;
        (0, PE.c)(null !== (XE = xE.getState().data) && void 0 !== XE ? XE : [], mE, EE) ? KE.g.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): xE.save(EE, mE)
      }
      return (0, uE.useEffect)((() => {
        xE.ensureLoaded()
      }), []), null === UE || lE !== qE.whamm ? null : (0, FE.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, FE.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: OE("homePage:myOutfits")
        }), (0, FE.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: UE.map(((EE, uE) => {
            const pE = (0, PE.h)(EE);
            return (0, FE.jsxs)("div", {
              className: DE()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !pE
              }),
              children: [(0, FE.jsxs)("div", {
                ...(0, TE.db)(),
                role: pE ? "button" : "link",
                "data-pad-focusable": !0,
                className: DE()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: pE,
                  CharacterPresetCardActive: !pE && (0, PE.d)(EE, mE)
                }),
                onClick: () => {
                  pE ? CE(uE) : XE(EE)
                },
                children: [pE && (0, FE.jsxs)(FE.Fragment, {
                  children: [(0, FE.jsx)(SE.d, {
                    name: "plus"
                  }), OE("homePage:saveOutfit")]
                }), !pE && (0, FE.jsxs)(FE.Fragment, {
                  children: [(0, FE.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, FE.jsx)(RE.e, {
                      cosmetics: EE
                    })
                  }), (0, FE.jsx)(TE.V, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, PE.d)(mE, EE) || CE(uE)
                    },
                    children: OE("general:save")
                  })]
                })]
              }), !pE && (0, FE.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": OE("general:delete"),
                title: OE("general:delete"),
                onClick: () => {
                  !async function(EE, mE) {
                    const XE = await NE.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: uE,
                        data: OE
                      } = xE.getState();
                    !0 === XE && uE === lE && null !== OE && (0, PE.g)(OE[EE], mE) && xE.clear(EE)
                  }(uE, EE)
                },
                children: (0, FE.jsx)(SE.d, {
                  name: "trash-can"
                })
              })]
            }, uE)
          }))
        })]
      })
    }
    var GE = XE(460),
      vE = XE(1859),
      nE = XE(3223);

    function VE() {
      (0, nE.i)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function YE(EE) {
      let {
        Vm: mE,
        Ym: XE,
        missingRanks: uE,
        playerRanks: OE,
        canBuy: pE,
        closePopup: lE
      } = EE;
      const {
        t: UE
      } = (0, LE.F)(), DE = (0, yE.q)(Date.now()), qE = IE.o.find((EE => OE.includes(EE.rank))), cE = UE((void 0 === qE ? DE : (0, yE.l)(qE.id)).nameKey), {
        title: ME,
        subtitle: eE,
        textOpts: AE,
        soldRankUnlocks: PE
      } = function(EE, mE, XE, uE) {
        const OE = EE.find((EE => !(0, IE.h)(IE.o, EE)));
        if (void 0 === OE) return {
          title: XE.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === OE) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: uE
            }
          },
          soldRankUnlocks: !1
        };
        const pE = {
          rank: CE.k[OE].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: mE.some(CE.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: pE,
            subtitle: {
              ...pE,
              tierRank: uE
            }
          },
          soldRankUnlocks: !1
        }
      }(uE, OE, DE, cE), oE = pE && PE;
      return (0, FE.jsx)(vE.k, {
        className: "RankLockedCosmeticPopup",
        title: ME,
        subtitle: eE,
        textOpts: AE,
        confirm: oE ? {
          text: "general:getItNow",
          onClick: () => {
            lE(), VE()
          }
        } : {
          text: "general:ok",
          onClick: lE
        },
        cancel: oE ? {
          text: "general:cancel",
          onClick: lE
        } : void 0,
        children: (0, FE.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, FE.jsx)(sE.d, {
            Vm: mE,
            Ym: XE
          })
        })
      })
    }
    var kE = XE(38375),
      rE = XE(4559);

    function ZE(EE, mE) {
      const XE = (0, ME.i)(EE, mE);
      return void 0 === (null === XE || void 0 === XE ? void 0 : XE.colourGroup) ? null : `${XE.cosmeticPack}_${EE}_${XE.colourGroup}`
    }

    function dE(EE, mE) {
      const XE = new Set,
        uE = new Set,
        OE = new Set;
      for (const pE of Object.keys(ME.e[EE])) {
        const lE = ZE(EE, pE);
        null !== lE && ((0, rE.y)(EE, pE, mE) ? (uE.add(lE), (0, rE.A)((0, ME.i)(EE, pE).cosmeticPack, mE) || OE.add(lE)) : XE.add(lE))
      }
      for (const pE of XE) uE.has(pE) && OE.add(pE);
      return OE
    }

    function aE(EE, mE, XE) {
      var uE;
      const OE = (0, ME.i)(EE, mE);
      if (void 0 === (null === OE || void 0 === OE ? void 0 : OE.colourGroup)) return null;
      const pE = null === (uE = hE.d[OE.cosmeticPack].colourGroups) || void 0 === uE ? void 0 : uE[OE.colourGroup];
      return !0 !== (null === pE || void 0 === pE ? void 0 : pE.showSwatchSelector) || XE.has(ZE(EE, mE)) ? null : pE
    }

    function tE(EE, mE, XE, uE) {
      return !(0, rE.y)(EE, mE, XE) || uE && null !== (0, rE.o)(EE, mE, XE)
    }

    function Em(EE, mE, XE, uE) {
      const OE = dE(EE, mE),
        pE = [],
        lE = Object.keys(ME.e[EE]).sort(((mE, XE) => {
          var uE, OE, pE, lE;
          return (null !== (uE = null === (OE = (0, ME.i)(EE, mE)) || void 0 === OE ? void 0 : OE.clientIdx) && void 0 !== uE ? uE : 0) - (null !== (pE = null === (lE = (0, ME.i)(EE, XE)) || void 0 === lE ? void 0 : lE.clientIdx) && void 0 !== pE ? pE : 0)
        }));
      for (const DE of lE) {
        var UE;
        if (!tE(EE, DE, mE, XE)) continue;
        const lE = aE(EE, DE, OE),
          qE = (0, ME.h)(DE);
        if (null === lE || !qE) {
          pE.push({
            Ym: DE,
            hasColours: !1
          });
          continue
        }
        const CE = (0, hE.f)(lE.colours),
          IE = null !== (UE = uE[ZE(EE, DE)]) && void 0 !== UE ? UE : CE;
        (null === (0, ME.i)(EE, `${EE}_${qE[0]}_${IE}`) ? CE : IE).toString() === qE[1].toString() && pE.push({
          Ym: DE,
          hasColours: !0
        })
      }
      return pE
    }
    const mm = CSS.supports("content-visibility", "auto");
    var Xm = XE(3291),
      um = XE(4976),
      Om = XE(1865);

    function pm(EE) {
      let {
        emotes: mE,
        equippedEmoteIds: XE,
        ownedPacks: uE,
        onUpdateLoadout: OE,
        onEmoteSelected: pE,
        onEquipPreviewSkin: lE
      } = EE;
      const {
        t: UE
      } = (0, LE.F)(), CE = new Set(XE), IE = XE.length >= qE.o;
      return (0, FE.jsxs)(FE.Fragment, {
        children: [!1, (0, FE.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, FE.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: UE("emotes:equippedCount", {
              count: XE.length,
              max: qE.o
            })
          }), (0, FE.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: UE("emotes:loadoutHint")
          })]
        }), (0, FE.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: mE.map((EE => {
            var mE, lE;
            let {
              Ym: qE
            } = EE;
            const cE = qE,
              LE = XE.indexOf(cE),
              ME = -1 !== LE,
              eE = (0, rE.y)("emote", cE, uE),
              AE = eE || !ME && IE;
            return (0, FE.jsxs)("div", {
              className: DE()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: ME
              }),
              onClick: () => {
                pE(cE)
              },
              children: [(0, FE.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, FE.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,um.e)("emote",cE)})`
                  },
                  "aria-hidden": !0
                }), (0, FE.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (mE = null === (lE = (0, Xm.l)(cE)) || void 0 === lE ? void 0 : lE.displayName) && void 0 !== mE ? mE : cE
                })]
              }), (0, FE.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [ME && (0, FE.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: LE + 1
                }), eE && (0, FE.jsx)(SE.d, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, FE.jsx)(Om.g, {
                  tooltipInner: (0, FE.jsx)(FE.Fragment, {
                    children: UE(ME ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, FE.jsx)("div", {
                    className: DE()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: AE,
                      EmoteCustomPartToggleEquipped: ME
                    }),
                    onClick: EE => {
                      EE.stopPropagation(), AE || function(EE) {
                        CE.has(EE) ? OE(XE.filter((mE => mE !== EE))) : IE || OE([...XE, EE])
                      }(cE)
                    },
                    children: (0, FE.jsx)(SE.d, {
                      name: ME ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, cE)
          }))
        })]
      })
    }
    var lm = XE(1607);

    function Um(EE) {
      var mE;
      let {
        Vm: XE,
        Ym: uE,
        colourGroup: OE,
        onPickColour: pE
      } = EE;
      const lE = null === (mE = (0, ME.h)(uE)) || void 0 === mE ? void 0 : mE[1].toString(),
        UE = OE.colours.map(((EE, mE) => ({
          colour: EE,
          index: mE
        }))).sort(((EE, mE) => EE.colour.order - mE.colour.order));
      return (0, FE.jsxs)(lm.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, FE.jsx)(SE.d, {
          className: "CharCustomisationPiecePanelIcon",
          name: cE.O[XE]
        }), (0, FE.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: UE.map((EE => {
            let {
              colour: mE,
              index: XE
            } = EE;
            return (0, FE.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${XE+1}`,
              className: DE()("CosmeticColorOption", {
                CosmeticColorOptionSelected: lE === XE.toString()
              }),
              style: {
                backgroundColor: `rgb(${mE.rbg.join(",")})`
              },
              onClick: () => {
                pE(XE)
              }
            }, mE.rbg.join())
          }))
        })]
      })
    }
    var Dm = XE(44827),
      qm = XE(6828);

    function Cm(EE) {
      let {
        name: mE
      } = EE;
      const {
        t: XE
      } = (0, LE.F)(), {
        clientEscMenuOptions: uE
      } = (0, bE.m)(["clientEscMenuOptions"]), OE = uE.ownCosmeticsInFirstPerson;
      return (0, FE.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [XE("general:showInFirstPerson"), (0, FE.jsx)(qm.c, {
          checked: (0, Dm.e)(OE, mE),
          onChange: EE => {
            bE.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...OE,
                [mE]: EE.target.checked
              }
            })
          }
        })]
      })
    }
    var Im = XE(4879),
      cm = XE(4016);
    const Lm = {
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

    function Mm(EE) {
      let {
        get: {
          kind: mE,
          pack: XE
        }
      } = EE;
      const {
        t: uE
      } = (0, LE.F)();
      return (0, FE.jsxs)(TE.M, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, Im.i)(XE, "triedOnGet")
        },
        children: [(0, FE.jsx)(SE.d, {
          name: "store"
        }), "characters" === mE ? uE("homePage:getPack", {
          name: (0, cm.e)(XE)
        }) : uE(Lm[mE])]
      })
    }
    var em = XE(4566);

    function Am(EE) {
      let {
        locked: mE,
        children: XE
      } = EE;
      return mE ? (0, FE.jsx)(Pm, {
        children: XE
      }) : XE
    }

    function Pm(EE) {
      var mE;
      let {
        children: XE
      } = EE;
      const {
        t: uE
      } = (0, LE.F)(), {
        userContext: OE
      } = (0, pE.d)(), lE = null !== (mE = OE.dailyDrop) && void 0 !== mE && mE.hidden ? uE("dailyDrop:lockedFromHidden") : uE("dailyDrop:lockedFrom");
      return (0, FE.jsx)(Om.g, {
        tooltipInner: (0, FE.jsx)(FE.Fragment, {
          children: lE
        }),
        children: XE
      })
    }
    var om = XE(38807);
    const Jm = (0, uE.memo)((function(EE) {
      var mE, XE, UE, BE, fE, KE;
      let {
        sections: gE,
        jump: WE,
        onSectionShown: xE
      } = EE;
      const {
        t: vE
      } = (0, LE.F)(), {
        userContext: nE,
        isUserContextUpdating: tE
      } = (0, pE.d)(), Xm = (0, OE.c)(), {
        gameState: um
      } = (0, bE.m)(["gameState"]), Om = (0, om.g)(nE), [lm, qm] = (0, uE.useState)(null !== (mE = null === Om || void 0 === Om ? void 0 : Om.triedOn) && void 0 !== mE ? mE : {}), [Im, cm] = (0, uE.useState)(null !== (XE = null === Om || void 0 === Om ? void 0 : Om.colourIdx) && void 0 !== XE ? XE : {}), [Lm, Pm] = (0, uE.useState)(null !== (UE = null === Om || void 0 === Om ? void 0 : Om.clicked) && void 0 !== UE ? UE : null), {
        previewEmote: Jm,
        triggerEmote: Tm
      } = (0, oE.g)(), ym = (0, uE.useRef)(qE.y.reduce(((EE, mE) => (EE[mE] = (0, AE.d)(mE), EE)), {})), bm = (0, uE.useRef)(!1), Hm = (0, uE.useRef)(null), {
        listRef: hm,
        listProps: jm,
        isSectionDrawn: zm,
        sectionRef: Qm,
        scrollTop: Sm
      } = function(EE, mE, XE) {
        let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const pE = (0, uE.useRef)(null),
          lE = (0, uE.useRef)(null !== OE && void 0 !== OE ? OE : 0),
          UE = (0, uE.useRef)(OE),
          DE = (0, uE.useRef)(new Map),
          qE = (0, uE.useRef)(null),
          CE = (0, uE.useRef)(null),
          [IE, cE] = (0, uE.useState)(new Set);

        function LE() {
          null !== CE.current && (cancelAnimationFrame(CE.current), CE.current = null)
        }

        function ME(EE, mE, XE) {
          let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const UE = pE.current,
            DE = UE.scrollTop,
            qE = EE();
          UE.scrollTop = qE, lE.current = mE ? qE : UE.scrollTop;
          const IE = UE.scrollTop === DE ? uE + 1 : 0;
          if (OE <= 1 || IE > 2 && (!mE || Math.abs(UE.scrollTop - qE) < 1)) return CE.current = null, void XE();
          CE.current = requestAnimationFrame((() => {
            ME(EE, mE, XE, IE, OE - 1)
          }))
        }

        function eE() {
          if (null !== CE.current) return;
          const mE = pE.current;
          lE.current = mE.scrollTop;
          const uE = mE.getBoundingClientRect().top,
            OE = mE.scrollTop + mE.clientHeight >= mE.scrollHeight - 2;
          let UE = EE[0];
          for (const XE of EE) {
            const EE = DE.current.get(XE);
            EE && (OE || EE.getBoundingClientRect().top <= uE + 48) && (UE = XE)
          }
          UE !== qE.current && (qE.current = UE, XE(UE))
        }
        return (0, uE.useEffect)((() => {
          if (mm) return;
          const EE = new Map;
          for (const [XE, uE] of DE.current) EE.set(uE, XE);
          const mE = new IntersectionObserver((mE => {
            const XE = mE.filter((EE => EE.isIntersecting));
            XE.length > 0 && cE((mE => {
              const uE = new Set(mE);
              for (const OE of XE) uE.add(EE.get(OE.target));
              return uE
            }))
          }), {
            root: pE.current,
            rootMargin: "100% 0px"
          });
          for (const XE of EE.keys()) mE.observe(XE);
          return () => {
            mE.disconnect()
          }
        }), [EE]), (0, uE.useLayoutEffect)((() => {
          var uE;
          const OE = UE.current;
          if (UE.current = null, null !== OE) return ME((() => OE), !0, eE), LE;
          const lE = 0 === mE.seq ? EE[0] : EE.includes(mE.tab) ? mE.tab : null !== (uE = qE.current) && void 0 !== uE ? uE : EE[0];
          qE.current = lE, XE(lE);
          const CE = DE.current.get(mE.tab);
          if (0 !== mE.seq && CE) {
            const EE = pE.current;
            ME((() => EE.scrollTop + CE.getBoundingClientRect().top - EE.getBoundingClientRect().top), !1, (() => {}))
          }
          return LE
        }), [mE]), {
          listRef: pE,
          scrollTop: () => lE.current,
          listProps: {
            onScroll: eE,
            onWheel: LE,
            onTouchStart: LE,
            onPointerDown: LE,
            onKeyDown: LE
          },
          isSectionDrawn: EE => mm || IE.has(EE),
          sectionRef: EE => mE => {
            mE ? DE.current.set(EE, mE) : DE.current.delete(EE)
          }
        }
      }(gE, WE, xE, null !== (BE = null === Om || void 0 === Om ? void 0 : Om.scrollTop) && void 0 !== BE ? BE : null);
      (0, om.j)(nE, {
        triedOn: lm,
        clicked: Lm,
        colourIdx: Im
      }, Sm);
      const [im, sm] = (0, uE.useState)(!1), Rm = (0, uE.useRef)(null), Bm = (0, uE.useRef)(null);

      function fm() {
        null !== Rm.current && (clearTimeout(Rm.current), Rm.current = null);
        const EE = Bm.current;
        null !== EE && (Bm.current = null, (0, kE.d)(nE, [
          ["emote", EE]
        ]))
      }

      function Km(EE, mE, XE) {
        var uE;
        ym.current = {
          ...ym.current,
          [EE]: mE
        }, Xm(), XE && (0, kE.d)(nE, [
          [EE, mE]
        ]);
        const OE = (0, ME.h)(mE),
          pE = ZE(EE, mE);
        OE && null !== pE && cm((EE => ({
          ...EE,
          [pE]: parseInt(OE[1])
        }))), null !== (uE = Hm.current) && void 0 !== uE && uE.isReady() && Hm.current.updateCosmetic(EE, mE)
      }

      function gm(EE) {
        qm((mE => {
          const XE = {
            ...mE
          };
          return delete XE[EE], XE
        }))
      }

      function Wm(EE) {
        Object.keys(lm).length > 0 && qm({});
        const mE = (0, rE.l)(EE, ym.current, xm, Fm);
        for (const [XE, uE] of mE) Km(XE, uE, !1);
        mE.length > 0 && (0, kE.d)(nE, mE)
      }(0, JE.e)("cosmeticsUpdated", (EE => {
        let mE = !1;
        for (const {
            local: XE,
            Vm: uE,
            Ym: OE
          }
          of EE) {
          if (!XE) return;
          mE = !0, bm.current || Km(uE, OE, !1), Xm()
        }
        mE && (bm.current = !0)
      })), (0, uE.useEffect)((() => {
        if (!tE) {
          for (const [EE, mE] of Object.entries(nE.getPlayerCosmetics())) Km(EE, mE, !1);
          Xm()
        }
      }), [tE]), (0, uE.useEffect)((() => () => {
        fm()
      }), []);
      const xm = nE.getOwnedCosmeticPacks(),
        Nm = (0, em.c)(nE.dailyDrop, xm),
        Fm = (EE, mE) => (0, em.f)(Nm, EE, mE),
        wm = (0, iE.usePurchasesAllowed)(),
        Gm = (0, uE.useMemo)((() => {
          const EE = new Map;
          for (const mE of gE) "characters" !== mE && EE.set(mE, Em(mE, xm, wm, Im));
          return EE
        }), [gE, xm, wm, Im]),
        nm = nE.getPlayerRanks(),
        Vm = nE === lE.NULL_USER_CONTEXT ? "" : nE.getPlayerName(),
        Ym = null !== (fE = null !== (KE = lm.nameColour) && void 0 !== KE ? KE : nE.getPlayerCosmetics().nameColour) && void 0 !== fE ? fE : CE.e,
        km = (0, uE.useMemo)((() => ({
          name: Vm,
          ranks: nm,
          nameColour: Ym
        })), [Vm, nm, Ym]),
        rm = Object.entries(eE.d).filter((EE => {
          let [mE, XE] = EE;
          const uE = hE.d[XE.cosmeticPack],
            OE = (0, jE.z)(XE.cosmetics, xm) || (0, rE.B)(XE.cosmetics, xm),
            pE = void 0 !== (0, rE.f)(mE);
          return !!(uE.clientSelectable || pE || OE) && !((uE.purchasable || pE) && !OE && !wm)
        })),
        Zm = "piece" === (null === Lm || void 0 === Lm ? void 0 : Lm.kind) ? Lm : null,
        dm = null !== Zm && lm[Zm.Vm] === Zm.Ym,
        am = null !== Zm && !dm && ym.current[Zm.Vm] === Zm.Ym,
        tm = null === Zm ? null : function(EE, mE, XE) {
          return aE(EE, mE, dE(EE, XE))
        }(Zm.Vm, Zm.Ym, xm),
        EX = (dm || am) && null !== tm ? Zm : null,
        mX = wm && null !== Lm ? (0, rE.g)(Lm, xm) : null;

      function XX(EE, mE) {
        let {
          Vm: XE,
          Ym: uE
        } = EE;
        const OE = `${XE}_${(0,ME.h)(uE)[0]}_${mE}`;
        cm((EE => ({
          ...EE,
          [ZE(XE, uE)]: mE
        }))), Pm({
          kind: "piece",
          Vm: XE,
          Ym: OE
        }), ((EE, mE) => (0, rE.y)(EE, mE, xm) || Fm(EE, mE))(XE, OE) ? qm((EE => ({
          ...EE,
          [XE]: OE
        }))) : (lm[XE] && gm(XE), Km(XE, OE, !0))
      }

      function uX(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const uE = mE === ym.current[EE],
          OE = lm[EE] === mE,
          pE = (0, rE.y)(EE, mE, xm),
          lE = !pE && (0, em.f)(Nm, EE, mE),
          UE = pE || lE,
          qE = UE || uE ? [] : function(EE, mE, XE) {
            if ("cape" === EE) {
              const {
                needsSuperRankPerks: EE,
                rank: uE
              } = CE.i[mE];
              return [...EE && !(0, IE.d)(XE) ? [IE.r.rank] : [], ...void 0 === uE || XE.includes(uE) ? [] : [uE]]
            }
            return "nameColour" !== EE || (0, GE.Wc)(XE, mE) ? [] : [IE.r.rank]
          }(EE, mE, nm),
          cE = 0 === qE.length;
        return (0, FE.jsx)(Am, {
          locked: lE,
          children: (0, FE.jsxs)("div", {
            "data-pad-focusable": !0,
            className: DE()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: uE && !OE,
              TryingOnCharCustomPartWrapper: OE,
              DisabledCharCustomPartWrapper: !cE,
              CharCustomPartWrapperProfileEffect: "profileEffect" === EE
            }),
            onClick: () => {
              if (!cE) return XE = {
                Vm: EE,
                Ym: mE,
                missingRanks: qE,
                playerRanks: nm,
                canBuy: wm
              }, void NE.NotificationProvider.showCustomPopup({
                body: EE => (0, FE.jsx)(YE, {
                  ...XE,
                  closePopup: EE
                }),
                disableExitButton: !0
              });
              var XE;
              if (Pm({
                  kind: "piece",
                  Vm: EE,
                  Ym: mE
                }), UE) qm((XE => {
                if (XE[EE] === mE) {
                  const mE = {
                    ...XE
                  };
                  return delete mE[EE], mE
                }
                return {
                  ...XE,
                  [EE]: mE
                }
              }));
              else {
                var uE;
                if (lm[EE] && gm(EE), mE === ym.current[EE]) return;
                (im || null !== (uE = Hm.current) && void 0 !== uE && uE.isReady()) && Km(EE, mE, !0)
              }
            },
            children: ["profileEffect" === EE && (0, FE.jsx)(zE.d, {
              profileEffect: mE,
              name: nE.getPlayerName(),
              cosmetics: nE.getPlayerCosmetics()
            }), "profileEffect" !== EE && (0, FE.jsx)(sE.d, {
              Vm: EE,
              Ym: mE
            }), UE && (0, FE.jsx)(SE.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), XE && (0, FE.jsx)(SE.d, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, mE)
      }

      function OX() {
        return (0, FE.jsxs)(FE.Fragment, {
          children: [!1, (0, FE.jsx)(wE, {
            wornOutfit: (0, PE.k)(ym.current),
            onApply: EE => {
              Wm(EE)
            }
          }), (0, FE.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: rm.map((EE => {
              let [mE, XE] = EE;
              const {
                cosmetics: uE
              } = XE, OE = (0, eE.h)(XE), pE = (0, rE.z)(uE, xm), lE = !pE && function(EE, mE) {
                return Object.entries(mE).some((mE => {
                  let [XE, uE] = mE;
                  return (0, em.f)(EE, XE, uE)
                }))
              }(Nm, uE), UE = pE || lE, qE = (0, PE.d)(OE, lm), CE = !qE && (0, PE.d)(uE, ym.current);
              return (0, FE.jsx)(Am, {
                locked: lE,
                children: (0, FE.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: DE()("CharacterPresetCard", {
                    CharacterPresetCardActive: CE,
                    CharacterPresetCardTryingOn: qE
                  }),
                  onClick: () => {
                    Pm({
                      kind: "characters",
                      setName: mE
                    }), UE && !(0, rE.B)(uE, xm) ? function(EE) {
                      (0, PE.d)(EE, lm) ? qm({}): qm({
                        ...EE
                      })
                    }(OE) : Wm(OE)
                  },
                  children: [(0, FE.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,QE.i)(mE)})`
                    }
                  }), UE && (0, FE.jsx)(SE.d, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, mE)
            }))
          }), rm.map((EE => {
            let [mE, {
              cosmetics: XE
            }] = EE;
            return (0, rE.B)(XE, xm) && (0, FE.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, rE.c)(XE).map((EE => {
                let [mE, XE] = EE;
                return uX(mE, XE)
              }))
            }, mE)
          }))]
        })
      }

      function pX(EE) {
        return (0, FE.jsxs)(FE.Fragment, {
          children: [("cape" === EE || "nameColour" === EE) && !(0, IE.d)(nm) && (0, FE.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, FE.jsx)(yE.g, {}), vE((0, yE.q)(Date.now()).unlockWithKey), wm && (0, FE.jsx)(TE.o, {
              onClick: () => {
                VE()
              },
              children: vE("general:getItNow")
            })]
          }), "characters" === EE && OX(), "emote" === EE && (0, FE.jsx)(pm, {
            emotes: Gm.get("emote"),
            equippedEmoteIds: (0, rE.p)(ym.current.emote, xm, Fm),
            ownedPacks: xm,
            onUpdateLoadout: EE => {
              const mE = (0, AE.m)(EE);
              var XE;
              ym.current = {
                ...ym.current,
                emote: mE
              }, nE.setPlayerCosmetics("emote", mE), Xm(), XE = mE, Bm.current = XE, null !== Rm.current && clearTimeout(Rm.current), Rm.current = setTimeout(fm, 350)
            },
            onEmoteSelected: EE => {
              Tm(EE), Pm({
                kind: "piece",
                Vm: "emote",
                Ym: EE
              })
            },
            onEquipPreviewSkin: () => {
              ! function(EE, mE) {
                for (const XE of qE.y)(0, eE.k)(XE) && EE(XE, "skin" === XE ? "skin_preview" : `${XE}_none`, !1);
                mE()
              }(Km, Xm)
            }
          }), "characters" !== EE && "emote" !== EE && (mE = EE, (0, FE.jsxs)(FE.Fragment, {
            children: [!1, (0, FE.jsx)("div", {
              className: DE()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === mE
              }),
              children: Gm.get(mE).map((EE => {
                let {
                  Ym: XE,
                  hasColours: uE
                } = EE;
                return uX(mE, XE, uE)
              }))
            })]
          }))]
        });
        var mE
      }
      return (0, FE.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, FE.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, FE.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [im && (0, FE.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, FE.jsx)(RE.e, {
                cosmetics: {
                  ...ym.current,
                  ...lm
                }
              })
            }), !im && (0, FE.jsx)(HE.CharacterPreview, {
              ref: Hm,
              forcedCosmetics: lm,
              WC: Jm.id,
              emotePlaySeq: Jm.seq,
              nametag: km,
              TO: !0,
              loadingOutfit: nE.getPlayerCosmetics(),
              onReady: () => {
                for (const EE of qE.y) Km(EE, ym.current[EE], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                sm(!0)
              }
            }), null !== EX && (0, FE.jsx)(Um, {
              Vm: EX.Vm,
              Ym: EX.Ym,
              colourGroup: tm,
              onPickColour: EE => {
                XX(EX, EE)
              }
            }), null !== mX && (0, FE.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, FE.jsx)(Mm, {
                get: mX
              })
            })]
          }), (0, FE.jsx)("div", {
            ref: hm,
            className: "CharCustomisPartSelectorWrapper",
            ...jm,
            children: gE.map((EE => {
              const mE = (0, Dm.d)(EE, ym.current);
              return (0, FE.jsxs)("section", {
                ref: Qm(EE),
                className: DE()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !zm(EE)
                }),
                children: [(0, FE.jsxs)("h3", {
                  className: DE()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== mE
                  }),
                  children: [(0, FE.jsx)(SE.d, {
                    name: cE.O[EE]
                  }), vE(cE.R[EE]), null !== mE && (0, FE.jsx)(Cm, {
                    name: mE
                  })]
                }), zm(EE) && pX(EE)]
              }, EE)
            }))
          })]
        })
      })
    }))
  },
  38375: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      g: () => lE
    });
    var uE = XE(2630),
      OE = XE(2032);
    const pE = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(EE, mE) {
        EE !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = EE;
        for (const [uE, OE] of mE) this.pending.set(uE, OE);
        if (null !== this.timer) return;
        const XE = this.lastSentAt + 1100 - Date.now();
        XE <= 0 ? this.send(EE) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), XE), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(EE) {
        const mE = Array.from(this.pending, (EE => {
          let [mE, XE] = EE;
          return {
            Vm: mE,
            Ym: XE
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const XE = ++this.sends;
        for (const {
            Vm: OE
          }
          of mE) this.latestSend.set(OE, XE);
        const uE = EE => {
            for (const {
                Vm: uE
              }
              of mE) this.latestSend.get(uE) === XE && (EE ? this.unsaved.delete(uE) : this.unsaved.set(uE, XE))
          },
          pE = this.heldWaiters;
        this.heldWaiters = [];
        const lE = OE.b.updateCosmetics(EE, mE).then((() => (uE(!0), !0)), (EE => (console.error("Failed to update cosmetics", EE), uE(!1), !1))),
          UE = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([UE, lE]).then((EE => {
          let [mE, XE] = EE;
          return this.sendsInFlight--, mE && XE
        })), this.inFlight.then((EE => {
          for (const mE of pE) mE(EE)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(EE) {
        return [...this.unsaved.values()].some((mE => mE > EE))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((EE => {
          this.heldWaiters.push(EE)
        }))
      }
    };

    function lE() {
      const EE = pE.sendCount;
      return {
        whenSaved: async () => {
          const mE = await pE.whenSaved();
          return pE.failedSince(EE) ? "failed" : mE ? "saved" : "unsaved"
        }
      }
    }

    function UE(EE, mE) {
      for (const [XE, uE] of mE) EE.setPlayerCosmetics(XE, uE);
      if (null === uE.gameBridge.latest("connectedGame").websocketUrl) pE.save(EE, mE);
      else
        for (const [XE, OE] of mE) uE.gameBridge.send("updateMyCosmetic", {
          Vm: XE,
          Ym: OE
        })
    }
  },
  38807: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => IE,
      g: () => eE,
      j: () => AE
    });
    var uE = XE(86),
      OE = XE(452),
      pE = XE(25),
      lE = XE(1401),
      UE = XE(4559),
      DE = XE(4566),
      qE = XE(33);
    let CE = null;

    function IE() {
      CE = null
    }

    function cE(EE) {
      const mE = EE.getOwnedCosmeticPacks(),
        XE = (0, DE.c)(EE.dailyDrop, mE);
      return (EE, uE) => (0, UE.y)(EE, uE, mE) || (0, DE.f)(XE, EE, uE)
    }

    function LE(EE, mE) {
      const XE = {};
      for (const uE of Object.keys(EE)) {
        const OE = EE[uE];
        void 0 !== OE && mE(uE, OE) && (XE[uE] = OE)
      }
      return XE
    }

    function ME(EE, mE) {
      return null === CE || (0, lE.x)(EE) !== OE.o.CUSTOMISATION || CE.account !== mE ? null : CE
    }

    function eE(EE) {
      (0, uE.useEffect)((() => {
        IE()
      }), []);
      const [mE] = (0, uE.useState)((() => {
        const mE = ME(pE.e.get("menuStack"), EE.whamm);
        if (null === mE) return null;
        const XE = function(EE, mE, XE, uE, OE) {
          const pE = {},
            lE = {};
          let UE = !1,
            DE = !1;
          for (const CE of Object.keys(EE)) {
            const qE = EE[CE];
            if (void 0 === qE || XE[CE] !== uE[CE]) continue;
            const IE = OE(CE, qE);
            mE[CE] !== qE || IE ? (pE[CE] = qE, lE[CE] = IE, UE ||= IE) : DE = !0
          }
          if (!UE) return {};
          if (!DE) return pE;
          const qE = {};
          for (const CE of Object.keys(pE)) lE[CE] && (qE[CE] = pE[CE]);
          return qE
        }(mE.triedOn, mE.lockedThen, mE.worn, EE.getPlayerCosmetics(), cE(EE));
        return {
          ...mE,
          triedOn: XE
        }
      }));
      return mE
    }

    function AE(EE, mE, XE) {
      const UE = (0, uE.useRef)({
        userContext: EE,
        state: mE,
        scrollTop: XE
      });
      UE.current = {
        userContext: EE,
        state: mE,
        scrollTop: XE
      }, (0, uE.useEffect)((() => () => {
        const EE = UE.current;
        ! function(EE, mE) {
          const XE = (0, lE.l)(EE, OE.o.CUSTOMISATION) && (0, lE.x)(EE) !== OE.o.CUSTOMISATION;
          CE = XE ? mE : null
        }(pE.e.get("menuStack"), function(EE, mE, XE, uE) {
          return {
            ...mE,
            account: EE.whamm,
            scrollTop: XE,
            worn: {
              ...EE.getPlayerCosmetics()
            },
            lockedThen: LE(mE.triedOn, uE)
          }
        }(EE.userContext, EE.state, EE.scrollTop(), cE(EE.userContext)))
      }), [])
    }
    qE.n.subscribe("appManagerUpdated|menuStack", (EE => {
      ! function(EE) {
        null === CE || (0, lE.l)(EE, OE.o.CUSTOMISATION) || (CE = null)
      }(EE)
    }))
  },
  38891: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      g: () => DE,
      k: () => UE
    });
    var uE = XE(170);
    const OE = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let pE = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      lE = OE;
    new Map, new Map, new Map;

    function UE(EE) {
      var mE;
      return null !== (mE = (0, uE.e)(pE, EE)) && void 0 !== mE ? mE : null
    }

    function DE(EE) {
      var mE;
      return null !== (mE = (0, uE.e)(lE, EE)) && void 0 !== mE ? mE : null
    }

    function qE(EE, mE) {
      const XE = EE[mE];
      return void 0 === XE || null === ("pet" === mE ? UE(XE) : DE(XE)) ? null : XE
    }
  },
  44827: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      e: () => lE
    });
    var uE = XE(170),
      OE = XE(38891);

    function pE(EE, mE) {
      return "pet" === EE || "aura" === EE ? (0, OE.d)(mE, EE) : null
    }

    function lE(EE, mE) {
      var XE, pE, lE;
      return null !== (XE = null !== (pE = (0, uE.e)(EE, mE)) && void 0 !== pE ? pE : null === (lE = (0, OE.g)(mE)) || void 0 === lE ? void 0 : lE.ownInFirstPerson) && void 0 !== XE && XE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);