export const id = 272;
export const ids = [272];
export const modules = {
  54527: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      CharacterCustomisationUI: () => QL
    });
    var EF = yF(70),
      VF = yF(3907),
      UF = yF(1374),
      ZF = yF(1379),
      pF = yF(1302),
      uF = yF.n(pF),
      HF = yF(727),
      NF = yF(681),
      rF = yF(669),
      AF = yF(430),
      CF = yF(1469),
      JF = yF(3302),
      GF = yF(2063),
      eF = yF(4598),
      bF = yF(7174),
      vF = yF(4937),
      QF = yF(2687),
      MF = yF(1936),
      wF = yF(4100),
      aF = yF(15),
      RF = yF(54529),
      qF = yF(2055),
      gF = yF(3298),
      fF = yF(4884),
      tF = yF(3239),
      XF = yF(1824);
    yF(4483), yF(39377), yF(4940);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    yF(5190);
    var kF = yF(2718),
      PF = yF(4971),
      nF = yF(4166),
      IF = yF(4656),
      DF = yF(1984),
      WF = yF(2194);
    class KF {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(FF) {
        null !== FF && FF !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = FF)
      }
      isFor(FF) {
        return null === this.accountId || this.accountId === FF
      }
      overlay(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return FF.map(((FF, yF) => {
          var EF, VF;
          return null !== (EF = null !== (VF = this.slots.get(yF)) && void 0 !== VF ? VF : LF.get(yF)) && void 0 !== EF ? EF : FF
        }))
      }
    }
    class cF extends IF.b {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new KF;
        super("saved outfits", (async LF => {
          const yF = FF.isFor(LF.whamm),
            EF = new Map(FF.slots),
            VF = await DF.b.getSavedOutfits(LF);
          return yF ? FF.overlay(VF, EF) : VF
        })), this.unsaved = FF, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(FF, LF) {
        var yF, EF;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(FF)) || this.unsaved.before.set(FF, null !== (yF = null === (EF = this.getState().data) || void 0 === EF ? void 0 : EF[FF]) && void 0 !== yF ? yF : {});
        this.unsaved.slots.set(FF, LF), this.update((yF => yF.map(((yF, EF) => EF === FF ? LF : yF)))), this.sending || this.sendUnsaved()
      }
      clear(FF) {
        this.save(FF, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let FF = !1;
        for (; this.unsaved.slots.size > 0;) {
          const yF = new Map(this.unsaved.slots);
          let EF = this.getState().accountId;
          try {
            const FF = await ZF.userContextManager.getCurrentUserContext();
            if (EF = FF.whamm, this.unsaved.moveTo(FF.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: LF,
              data: VF
            } = this.getState();
            let UF = VF;
            LF === FF.whamm && null !== UF || (UF = this.unsaved.overlay(await DF.b.getSavedOutfits(FF)), this.refresh()), await DF.b.setSavedOutfits(FF, UF), this.unsaved.isFor(FF.whamm) && UF.forEach(((FF, LF) => {
              const EF = this.unsaved.slots.get(LF);
              void 0 === EF || EF === yF.get(LF) ? this.unsaved.before.delete(LF) : this.unsaved.before.set(LF, FF)
            }))
          } catch (LF) {
            if (console.error("Failed to save outfits", LF), this.getState().accountId === EF && [...this.unsaved.slots].every((FF => {
                let [LF, EF] = FF;
                return yF.get(LF) === EF
              }))) {
              const LF = [...yF.values()].every(bF.h);
              WF.g.showMessage({
                translationKey: LF ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const EF = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((FF => FF.map(((FF, LF) => {
                var yF;
                return null !== (yF = EF.get(LF)) && void 0 !== yF ? yF : FF
              })))), FF = !0
            }
          }
          for (const [FF, LF] of yF) this.unsaved.slots.get(FF) === LF && this.unsaved.slots.delete(FF)
        }
        this.sending = !1, FF && this.refresh()
      }
    }
    const mF = new cF;
    var hF = yF(1789),
      zF = yF(1343);

    function BF(FF) {
      let {
        wornOutfit: LF,
        onApply: yF
      } = FF;
      const {
        t: VF
      } = (0, CF.H)(), {
        accountId: ZF,
        data: pF
      } = (0, IF.h)(mF, !1), {
        userContext: HF
      } = (0, UF.e)();

      function NF(FF) {
        var yF;
        (0, bF.c)(null !== (yF = mF.getState().data) && void 0 !== yF ? yF : [], LF, FF) ? WF.g.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): mF.save(FF, LF)
      }
      return (0, EF.useEffect)((() => {
        mF.ensureLoaded()
      }), []), null === pF || ZF !== HF.whamm ? null : (0, zF.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, zF.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: VF("homePage:myOutfits")
        }), (0, zF.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: pF.map(((FF, EF) => {
            const UF = (0, bF.h)(FF);
            return (0, zF.jsxs)("div", {
              className: uF()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !UF
              }),
              children: [(0, zF.jsxs)("div", {
                ...(0, MF.cb)(),
                role: UF ? "button" : "link",
                "data-pad-focusable": !0,
                className: uF()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: UF,
                  CharacterPresetCardActive: !UF && (0, bF.e)(FF, LF)
                }),
                onClick: () => {
                  UF ? NF(EF) : yF(FF)
                },
                children: [UF && (0, zF.jsxs)(zF.Fragment, {
                  children: [(0, zF.jsx)(XF.b, {
                    name: "plus"
                  }), VF("homePage:saveOutfit")]
                }), !UF && (0, zF.jsxs)(zF.Fragment, {
                  children: [(0, zF.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, zF.jsx)(nF.b, {
                      cosmetics: FF
                    })
                  }), (0, zF.jsx)(MF.R, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, bF.e)(LF, FF) || NF(EF)
                    },
                    children: VF("general:save")
                  })]
                })]
              }), !UF && (0, zF.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": VF("general:delete"),
                title: VF("general:delete"),
                onClick: () => {
                  !async function(FF, LF) {
                    const yF = await hF.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: EF,
                        data: VF
                      } = mF.getState();
                    !0 === yF && EF === ZF && null !== VF && (0, bF.f)(VF[FF], LF) && mF.clear(FF)
                  }(EF, FF)
                },
                children: (0, zF.jsx)(XF.b, {
                  name: "trash-can"
                })
              })]
            }, EF)
          }))
        })]
      })
    }
    var oF = yF(439),
      sF = yF(1798),
      SF = yF(3234);

    function lF() {
      (0, SF.p)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function OF(FF) {
      let {
        SF: LF,
        lF: yF,
        missingRanks: EF,
        playerRanks: VF,
        canBuy: UF,
        closePopup: ZF
      } = FF;
      const {
        t: pF
      } = (0, CF.H)(), uF = (0, wF.s)(Date.now()), HF = rF.r.find((FF => VF.includes(FF.rank))), AF = pF((void 0 === HF ? uF : (0, wF.k)(HF.id)).nameKey), {
        title: JF,
        subtitle: GF,
        textOpts: eF,
        soldRankUnlocks: bF
      } = function(FF, LF, yF, EF) {
        const VF = FF.find((FF => !(0, rF.j)(rF.r, FF)));
        if (void 0 === VF) return {
          title: yF.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === VF) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: EF
            }
          },
          soldRankUnlocks: !1
        };
        const UF = {
          rank: NF.g[VF].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: LF.some(NF.l) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: UF,
            subtitle: {
              ...UF,
              tierRank: EF
            }
          },
          soldRankUnlocks: !1
        }
      }(EF, VF, uF, AF), vF = UF && bF;
      return (0, zF.jsx)(sF.l, {
        className: "RankLockedCosmeticPopup",
        title: JF,
        subtitle: GF,
        textOpts: eF,
        confirm: vF ? {
          text: "general:getItNow",
          onClick: () => {
            ZF(), lF()
          }
        } : {
          text: "general:ok",
          onClick: ZF
        },
        cancel: vF ? {
          text: "general:cancel",
          onClick: ZF
        } : void 0,
        children: (0, zF.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, zF.jsx)(PF.c, {
            SF: LF,
            lF: yF
          })
        })
      })
    }
    var jF = yF(38949),
      YF = yF(4570);

    function xF(FF, LF) {
      const yF = (0, JF.g)(FF, LF);
      return void 0 === (null === yF || void 0 === yF ? void 0 : yF.colourGroup) ? null : `${yF.cosmeticPack}_${FF}_${yF.colourGroup}`
    }

    function TF(FF, LF) {
      const yF = new Set,
        EF = new Set,
        VF = new Set;
      for (const UF of Object.keys(JF.e[FF])) {
        const ZF = xF(FF, UF);
        null !== ZF && ((0, YF.A)(FF, UF, LF) ? (EF.add(ZF), (0, YF.F)((0, JF.g)(FF, UF).cosmeticPack, LF) || VF.add(ZF)) : yF.add(ZF))
      }
      for (const UF of yF) EF.has(UF) && VF.add(UF);
      return VF
    }

    function iF(FF, LF, yF) {
      var EF;
      const VF = (0, JF.g)(FF, LF);
      if (void 0 === (null === VF || void 0 === VF ? void 0 : VF.colourGroup)) return null;
      const UF = null === (EF = qF.b[VF.cosmeticPack].colourGroups) || void 0 === EF ? void 0 : EF[VF.colourGroup];
      return !0 !== (null === UF || void 0 === UF ? void 0 : UF.showSwatchSelector) || yF.has(xF(FF, LF)) ? null : UF
    }

    function dF(FF, LF, yF, EF) {
      return !(0, YF.A)(FF, LF, yF) || EF && null !== (0, YF.q)(FF, LF, yF)
    }

    function FL(FF, LF, yF, EF) {
      const VF = TF(FF, LF),
        UF = [],
        ZF = Object.keys(JF.e[FF]).sort(((LF, yF) => {
          var EF, VF, UF, ZF;
          return (null !== (EF = null === (VF = (0, JF.g)(FF, LF)) || void 0 === VF ? void 0 : VF.clientIdx) && void 0 !== EF ? EF : 0) - (null !== (UF = null === (ZF = (0, JF.g)(FF, yF)) || void 0 === ZF ? void 0 : ZF.clientIdx) && void 0 !== UF ? UF : 0)
        }));
      for (const uF of ZF) {
        var pF;
        if (!dF(FF, uF, LF, yF)) continue;
        const ZF = iF(FF, uF, VF),
          HF = (0, JF.f)(uF);
        if (null === ZF || !HF) {
          UF.push({
            lF: uF,
            hasColours: !1
          });
          continue
        }
        const NF = (0, qF.g)(ZF.colours),
          rF = null !== (pF = EF[xF(FF, uF)]) && void 0 !== pF ? pF : NF;
        (null === (0, JF.g)(FF, `${FF}_${HF[0]}_${rF}`) ? NF : rF).toString() === HF[1].toString() && UF.push({
          lF: uF,
          hasColours: !0
        })
      }
      return UF
    }
    const LL = CSS.supports("content-visibility", "auto");
    var yL = yF(3305),
      EL = yF(4963),
      VL = yF(1803);

    function UL(FF) {
      let {
        emotes: LF,
        equippedEmoteIds: yF,
        ownedPacks: EF,
        onUpdateLoadout: VF,
        onEmoteSelected: UF,
        onEquipPreviewSkin: ZF
      } = FF;
      const {
        t: pF
      } = (0, CF.H)(), NF = new Set(yF), rF = yF.length >= HF.j;
      return (0, zF.jsxs)(zF.Fragment, {
        children: [!1, (0, zF.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, zF.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: pF("emotes:equippedCount", {
              count: yF.length,
              max: HF.j
            })
          }), (0, zF.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: pF("emotes:loadoutHint")
          })]
        }), (0, zF.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: LF.map((FF => {
            var LF, ZF;
            let {
              lF: HF
            } = FF;
            const AF = HF,
              CF = yF.indexOf(AF),
              JF = -1 !== CF,
              GF = (0, YF.A)("emote", AF, EF),
              eF = GF || !JF && rF;
            return (0, zF.jsxs)("div", {
              className: uF()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: JF
              }),
              onClick: () => {
                UF(AF)
              },
              children: [(0, zF.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, zF.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,EL.d)("emote",AF)})`
                  },
                  "aria-hidden": !0
                }), (0, zF.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (LF = null === (ZF = (0, yL.i)(AF)) || void 0 === ZF ? void 0 : ZF.displayName) && void 0 !== LF ? LF : AF
                })]
              }), (0, zF.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [JF && (0, zF.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: CF + 1
                }), GF && (0, zF.jsx)(XF.b, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, zF.jsx)(VL.e, {
                  tooltipInner: (0, zF.jsx)(zF.Fragment, {
                    children: pF(JF ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, zF.jsx)("div", {
                    className: uF()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: eF,
                      EmoteCustomPartToggleEquipped: JF
                    }),
                    onClick: FF => {
                      FF.stopPropagation(), eF || function(FF) {
                        NF.has(FF) ? VF(yF.filter((LF => LF !== FF))) : rF || VF([...yF, FF])
                      }(AF)
                    },
                    children: (0, zF.jsx)(XF.b, {
                      name: JF ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, AF)
          }))
        })]
      })
    }
    var ZL = yF(1546);

    function pL(FF) {
      var LF;
      let {
        SF: yF,
        lF: EF,
        colourGroup: VF,
        onPickColour: UF
      } = FF;
      const ZF = null === (LF = (0, JF.f)(EF)) || void 0 === LF ? void 0 : LF[1].toString(),
        pF = VF.colours.map(((FF, LF) => ({
          colour: FF,
          index: LF
        }))).sort(((FF, LF) => FF.colour.order - LF.colour.order));
      return (0, zF.jsxs)(ZL.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, zF.jsx)(XF.b, {
          className: "CharCustomisationPiecePanelIcon",
          name: AF.L[yF]
        }), (0, zF.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: pF.map((FF => {
            let {
              colour: LF,
              index: yF
            } = FF;
            return (0, zF.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${yF+1}`,
              className: uF()("CosmeticColorOption", {
                CosmeticColorOptionSelected: ZF === yF.toString()
              }),
              style: {
                backgroundColor: `rgb(${LF.rbg.join(",")})`
              },
              onClick: () => {
                UF(yF)
              }
            }, LF.rbg.join())
          }))
        })]
      })
    }
    var uL = yF(45388),
      HL = yF(6751);

    function NL(FF) {
      let {
        name: LF
      } = FF;
      const {
        t: yF
      } = (0, CF.H)(), {
        clientEscMenuOptions: EF
      } = (0, aF.k)(["clientEscMenuOptions"]), VF = EF.ownCosmeticsInFirstPerson;
      return (0, zF.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [yF("general:showInFirstPerson"), (0, zF.jsx)(HL.e, {
          checked: (0, uL.i)(VF, LF),
          onChange: FF => {
            aF.b.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...VF,
                [LF]: FF.target.checked
              }
            })
          }
        })]
      })
    }
    var rL = yF(4849),
      AL = yF(3960);
    const CL = {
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

    function JL(FF) {
      let {
        get: {
          kind: LF,
          pack: yF
        }
      } = FF;
      const {
        t: EF
      } = (0, CF.H)();
      return (0, zF.jsxs)(MF.G, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, rL.i)(yF, "triedOnGet")
        },
        children: [(0, zF.jsx)(XF.b, {
          name: "store"
        }), "characters" === LF ? EF("homePage:getPack", {
          name: (0, AL.i)(yF)
        }) : EF(CL[LF])]
      })
    }
    var GL = yF(4578);

    function eL(FF) {
      let {
        locked: LF,
        children: yF
      } = FF;
      return LF ? (0, zF.jsx)(bL, {
        children: yF
      }) : yF
    }

    function bL(FF) {
      var LF;
      let {
        children: yF
      } = FF;
      const {
        t: EF
      } = (0, CF.H)(), {
        userContext: VF
      } = (0, UF.e)(), ZF = null !== (LF = VF.dailyDrop) && void 0 !== LF && LF.hidden ? EF("dailyDrop:lockedFromHidden") : EF("dailyDrop:lockedFrom");
      return (0, zF.jsx)(VL.e, {
        tooltipInner: (0, zF.jsx)(zF.Fragment, {
          children: ZF
        }),
        children: yF
      })
    }
    var vL = yF(39261);
    const QL = (0, EF.memo)((function(FF) {
      var LF, yF, pF, IF, DF, WF;
      let {
        sections: KF,
        jump: cF,
        onSectionShown: mF
      } = FF;
      const {
        t: sF
      } = (0, CF.H)(), {
        userContext: SF,
        isUserContextUpdating: dF
      } = (0, UF.e)(), yL = (0, VF.e)(), {
        gameState: EL
      } = (0, aF.k)(["gameState"]), VL = (0, vL.d)(SF), [ZL, HL] = (0, EF.useState)(null !== (LF = null === VL || void 0 === VL ? void 0 : VL.triedOn) && void 0 !== LF ? LF : {}), [rL, AL] = (0, EF.useState)(null !== (yF = null === VL || void 0 === VL ? void 0 : VL.colourIdx) && void 0 !== yF ? yF : {}), [CL, bL] = (0, EF.useState)(null !== (pF = null === VL || void 0 === VL ? void 0 : VL.clicked) && void 0 !== pF ? pF : null), {
        previewEmote: QL,
        triggerEmote: ML
      } = (0, vF.g)(), wL = (0, EF.useRef)(HF.r.reduce(((FF, LF) => (FF[LF] = (0, eF.c)(LF), FF)), {})), aL = (0, EF.useRef)(!1), RL = (0, EF.useRef)(null), {
        listRef: qL,
        listProps: gL,
        isSectionDrawn: fL,
        sectionRef: tL,
        scrollTop: XL
      } = function(FF, LF, yF) {
        let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const UF = (0, EF.useRef)(null),
          ZF = (0, EF.useRef)(null !== VF && void 0 !== VF ? VF : 0),
          pF = (0, EF.useRef)(VF),
          uF = (0, EF.useRef)(new Map),
          HF = (0, EF.useRef)(null),
          NF = (0, EF.useRef)(null),
          [rF, AF] = (0, EF.useState)(new Set);

        function CF() {
          null !== NF.current && (cancelAnimationFrame(NF.current), NF.current = null)
        }

        function JF(FF, LF, yF) {
          let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const pF = UF.current,
            uF = pF.scrollTop,
            HF = FF();
          pF.scrollTop = HF, ZF.current = LF ? HF : pF.scrollTop;
          const rF = pF.scrollTop === uF ? EF + 1 : 0;
          if (VF <= 1 || rF > 2 && (!LF || Math.abs(pF.scrollTop - HF) < 1)) return NF.current = null, void yF();
          NF.current = requestAnimationFrame((() => {
            JF(FF, LF, yF, rF, VF - 1)
          }))
        }

        function GF() {
          if (null !== NF.current) return;
          const LF = UF.current;
          ZF.current = LF.scrollTop;
          const EF = LF.getBoundingClientRect().top,
            VF = LF.scrollTop + LF.clientHeight >= LF.scrollHeight - 2;
          let pF = FF[0];
          for (const yF of FF) {
            const FF = uF.current.get(yF);
            FF && (VF || FF.getBoundingClientRect().top <= EF + 48) && (pF = yF)
          }
          pF !== HF.current && (HF.current = pF, yF(pF))
        }
        return (0, EF.useEffect)((() => {
          if (LL) return;
          const FF = new Map;
          for (const [yF, EF] of uF.current) FF.set(EF, yF);
          const LF = new IntersectionObserver((LF => {
            const yF = LF.filter((FF => FF.isIntersecting));
            yF.length > 0 && AF((LF => {
              const EF = new Set(LF);
              for (const VF of yF) EF.add(FF.get(VF.target));
              return EF
            }))
          }), {
            root: UF.current,
            rootMargin: "100% 0px"
          });
          for (const yF of FF.keys()) LF.observe(yF);
          return () => {
            LF.disconnect()
          }
        }), [FF]), (0, EF.useLayoutEffect)((() => {
          var EF;
          const VF = pF.current;
          if (pF.current = null, null !== VF) return JF((() => VF), !0, GF), CF;
          const ZF = 0 === LF.seq ? FF[0] : FF.includes(LF.tab) ? LF.tab : null !== (EF = HF.current) && void 0 !== EF ? EF : FF[0];
          HF.current = ZF, yF(ZF);
          const NF = uF.current.get(LF.tab);
          if (0 !== LF.seq && NF) {
            const FF = UF.current;
            JF((() => FF.scrollTop + NF.getBoundingClientRect().top - FF.getBoundingClientRect().top), !1, (() => {}))
          }
          return CF
        }), [LF]), {
          listRef: UF,
          scrollTop: () => ZF.current,
          listProps: {
            onScroll: GF,
            onWheel: CF,
            onTouchStart: CF,
            onPointerDown: CF,
            onKeyDown: CF
          },
          isSectionDrawn: FF => LL || rF.has(FF),
          sectionRef: FF => LF => {
            LF ? uF.current.set(FF, LF) : uF.current.delete(FF)
          }
        }
      }(KF, cF, mF, null !== (IF = null === VL || void 0 === VL ? void 0 : VL.scrollTop) && void 0 !== IF ? IF : null);
      (0, vL.e)(SF, {
        triedOn: ZL,
        clicked: CL,
        colourIdx: rL
      }, XL);
      const [kL, PL] = (0, EF.useState)(!1), nL = (0, EF.useRef)(null), IL = (0, EF.useRef)(null);

      function DL() {
        null !== nL.current && (clearTimeout(nL.current), nL.current = null);
        const FF = IL.current;
        null !== FF && (IL.current = null, (0, jF.b)(SF, [
          ["emote", FF]
        ]))
      }

      function WL(FF, LF, yF) {
        var EF;
        wL.current = {
          ...wL.current,
          [FF]: LF
        }, yL(), yF && (0, jF.b)(SF, [
          [FF, LF]
        ]);
        const VF = (0, JF.f)(LF),
          UF = xF(FF, LF);
        VF && null !== UF && AL((FF => ({
          ...FF,
          [UF]: parseInt(VF[1])
        }))), null !== (EF = RL.current) && void 0 !== EF && EF.isReady() && RL.current.updateCosmetic(FF, LF)
      }

      function KL(FF) {
        HL((LF => {
          const yF = {
            ...LF
          };
          return delete yF[FF], yF
        }))
      }

      function cL(FF) {
        Object.keys(ZL).length > 0 && HL({});
        const LF = (0, YF.p)(FF, wL.current, mL, zL);
        for (const [yF, EF] of LF) WL(yF, EF, !1);
        LF.length > 0 && (0, jF.b)(SF, LF)
      }(0, QF.c)("cosmeticsUpdated", (FF => {
        let LF = !1;
        for (const {
            local: yF,
            SF: EF,
            lF: VF
          }
          of FF) {
          if (!yF) return;
          LF = !0, aL.current || WL(EF, VF, !1), yL()
        }
        LF && (aL.current = !0)
      })), (0, EF.useEffect)((() => {
        if (!dF) {
          for (const [FF, LF] of Object.entries(SF.getPlayerCosmetics())) WL(FF, LF, !1);
          yL()
        }
      }), [dF]), (0, EF.useEffect)((() => () => {
        DL()
      }), []);
      const mL = SF.getOwnedCosmeticPacks(),
        hL = (0, GL.e)(SF.dailyDrop, mL),
        zL = (FF, LF) => (0, GL.i)(hL, FF, LF),
        BL = (0, kF.usePurchasesAllowed)(),
        oL = (0, EF.useMemo)((() => {
          const FF = new Map;
          for (const LF of KF) "characters" !== LF && FF.set(LF, FL(LF, mL, BL, rL));
          return FF
        }), [KF, mL, BL, rL]),
        sL = SF.getPlayerRanks(),
        SL = SF === ZF.NULL_USER_CONTEXT ? "" : SF.getPlayerName(),
        lL = null !== (DF = null !== (WF = ZL.nameColour) && void 0 !== WF ? WF : SF.getPlayerCosmetics().nameColour) && void 0 !== DF ? DF : NF.b,
        OL = (0, EF.useMemo)((() => ({
          name: SL,
          ranks: sL,
          nameColour: lL
        })), [SL, sL, lL]),
        jL = Object.entries(GF.b).filter((FF => {
          let [LF, yF] = FF;
          const EF = qF.b[yF.cosmeticPack],
            VF = (0, gF.E)(yF.cosmetics, mL) || (0, YF.G)(yF.cosmetics, mL),
            UF = void 0 !== (0, YF.h)(LF);
          return !!(EF.clientSelectable || UF || VF) && !((EF.purchasable || UF) && !VF && !BL)
        })),
        YL = "piece" === (null === CL || void 0 === CL ? void 0 : CL.kind) ? CL : null,
        xL = null !== YL && ZL[YL.SF] === YL.lF,
        TL = null !== YL && !xL && wL.current[YL.SF] === YL.lF,
        iL = null === YL ? null : function(FF, LF, yF) {
          return iF(FF, LF, TF(FF, yF))
        }(YL.SF, YL.lF, mL),
        dL = (xL || TL) && null !== iL ? YL : null,
        Fy = BL && null !== CL ? (0, YF.k)(CL, mL) : null;

      function Ly(FF, LF) {
        let {
          SF: yF,
          lF: EF
        } = FF;
        const VF = `${yF}_${(0,JF.f)(EF)[0]}_${LF}`;
        AL((FF => ({
          ...FF,
          [xF(yF, EF)]: LF
        }))), bL({
          kind: "piece",
          SF: yF,
          lF: VF
        }), ((FF, LF) => (0, YF.A)(FF, LF, mL) || zL(FF, LF))(yF, VF) ? HL((FF => ({
          ...FF,
          [yF]: VF
        }))) : (ZL[yF] && KL(yF), WL(yF, VF, !0))
      }

      function yy(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EF = LF === wL.current[FF],
          VF = ZL[FF] === LF,
          UF = (0, YF.A)(FF, LF, mL),
          ZF = !UF && (0, GL.i)(hL, FF, LF),
          pF = UF || ZF,
          HF = pF || EF ? [] : function(FF, LF, yF) {
            if ("cape" === FF) {
              const {
                needsSuperRankPerks: FF,
                rank: EF
              } = NF.f[LF];
              return [...FF && !(0, rF.e)(yF) ? [rF.v.rank] : [], ...void 0 === EF || yF.includes(EF) ? [] : [EF]]
            }
            return "nameColour" !== FF || (0, oF._c)(yF, LF) ? [] : [rF.v.rank]
          }(FF, LF, sL),
          AF = 0 === HF.length;
        return (0, zF.jsx)(eL, {
          locked: ZF,
          children: (0, zF.jsxs)("div", {
            "data-pad-focusable": !0,
            className: uF()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: EF && !VF,
              TryingOnCharCustomPartWrapper: VF,
              DisabledCharCustomPartWrapper: !AF,
              CharCustomPartWrapperProfileEffect: "profileEffect" === FF
            }),
            onClick: () => {
              if (!AF) return yF = {
                SF: FF,
                lF: LF,
                missingRanks: HF,
                playerRanks: sL,
                canBuy: BL
              }, void hF.NotificationProvider.showCustomPopup({
                body: FF => (0, zF.jsx)(OF, {
                  ...yF,
                  closePopup: FF
                }),
                disableExitButton: !0
              });
              var yF;
              if (bL({
                  kind: "piece",
                  SF: FF,
                  lF: LF
                }), pF) HL((yF => {
                if (yF[FF] === LF) {
                  const LF = {
                    ...yF
                  };
                  return delete LF[FF], LF
                }
                return {
                  ...yF,
                  [FF]: LF
                }
              }));
              else {
                var EF;
                if (ZL[FF] && KL(FF), LF === wL.current[FF]) return;
                (kL || null !== (EF = RL.current) && void 0 !== EF && EF.isReady()) && WL(FF, LF, !0)
              }
            },
            children: ["profileEffect" === FF && (0, zF.jsx)(fF.d, {
              profileEffect: LF,
              name: SF.getPlayerName(),
              cosmetics: SF.getPlayerCosmetics()
            }), "profileEffect" !== FF && (0, zF.jsx)(PF.c, {
              SF: FF,
              lF: LF
            }), pF && (0, zF.jsx)(XF.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), yF && (0, zF.jsx)(XF.b, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, LF)
      }

      function Ey() {
        return (0, zF.jsxs)(zF.Fragment, {
          children: [!1, (0, zF.jsx)(BF, {
            wornOutfit: (0, bF.j)(wL.current),
            onApply: FF => {
              cL(FF)
            }
          }), (0, zF.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: jL.map((FF => {
              let [LF, yF] = FF;
              const {
                cosmetics: EF
              } = yF, VF = (0, GF.e)(yF), UF = (0, YF.B)(EF, mL), ZF = !UF && function(FF, LF) {
                return Object.entries(LF).some((LF => {
                  let [yF, EF] = LF;
                  return (0, GL.i)(FF, yF, EF)
                }))
              }(hL, EF), pF = UF || ZF, HF = (0, bF.e)(VF, ZL), NF = !HF && (0, bF.e)(EF, wL.current);
              return (0, zF.jsx)(eL, {
                locked: ZF,
                children: (0, zF.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: uF()("CharacterPresetCard", {
                    CharacterPresetCardActive: NF,
                    CharacterPresetCardTryingOn: HF
                  }),
                  onClick: () => {
                    bL({
                      kind: "characters",
                      setName: LF
                    }), pF && !(0, YF.G)(EF, mL) ? function(FF) {
                      (0, bF.e)(FF, ZL) ? HL({}): HL({
                        ...FF
                      })
                    }(VF) : cL(VF)
                  },
                  children: [(0, zF.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,tF.h)(LF)})`
                    }
                  }), pF && (0, zF.jsx)(XF.b, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, LF)
            }))
          }), jL.map((FF => {
            let [LF, {
              cosmetics: yF
            }] = FF;
            return (0, YF.G)(yF, mL) && (0, zF.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, YF.d)(yF).map((FF => {
                let [LF, yF] = FF;
                return yy(LF, yF)
              }))
            }, LF)
          }))]
        })
      }

      function Vy(FF) {
        return (0, zF.jsxs)(zF.Fragment, {
          children: [("cape" === FF || "nameColour" === FF) && !(0, rF.e)(sL) && (0, zF.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, zF.jsx)(wF.d, {}), sF((0, wF.s)(Date.now()).unlockWithKey), BL && (0, zF.jsx)(MF.i, {
              onClick: () => {
                lF()
              },
              children: sF("general:getItNow")
            })]
          }), "characters" === FF && Ey(), "emote" === FF && (0, zF.jsx)(UL, {
            emotes: oL.get("emote"),
            equippedEmoteIds: (0, YF.s)(wL.current.emote, mL, zL),
            ownedPacks: mL,
            onUpdateLoadout: FF => {
              const LF = (0, eF.i)(FF);
              var yF;
              wL.current = {
                ...wL.current,
                emote: LF
              }, SF.setPlayerCosmetics("emote", LF), yL(), yF = LF, IL.current = yF, null !== nL.current && clearTimeout(nL.current), nL.current = setTimeout(DL, 350)
            },
            onEmoteSelected: FF => {
              ML(FF), bL({
                kind: "piece",
                SF: "emote",
                lF: FF
              })
            },
            onEquipPreviewSkin: () => {
              ! function(FF, LF) {
                for (const yF of HF.r)(0, GF.h)(yF) && FF(yF, "skin" === yF ? "skin_preview" : `${yF}_none`, !1);
                LF()
              }(WL, yL)
            }
          }), "characters" !== FF && "emote" !== FF && (LF = FF, (0, zF.jsxs)(zF.Fragment, {
            children: [!1, (0, zF.jsx)("div", {
              className: uF()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === LF
              }),
              children: oL.get(LF).map((FF => {
                let {
                  lF: yF,
                  hasColours: EF
                } = FF;
                return yy(LF, yF, EF)
              }))
            })]
          }))]
        });
        var LF
      }
      return (0, zF.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, zF.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, zF.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [kL && (0, zF.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, zF.jsx)(nF.b, {
                cosmetics: {
                  ...wL.current,
                  ...ZL
                }
              })
            }), !kL && (0, zF.jsx)(RF.CharacterPreview, {
              ref: RL,
              forcedCosmetics: ZL,
              ur: QL.id,
              emotePlaySeq: QL.seq,
              nametag: OL,
              OF: !0,
              loadingOutfit: SF.getPlayerCosmetics(),
              onReady: () => {
                for (const FF of HF.r) WL(FF, wL.current[FF], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                PL(!0)
              }
            }), null !== dL && (0, zF.jsx)(pL, {
              SF: dL.SF,
              lF: dL.lF,
              colourGroup: iL,
              onPickColour: FF => {
                Ly(dL, FF)
              }
            }), null !== Fy && (0, zF.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, zF.jsx)(JL, {
                get: Fy
              })
            })]
          }), (0, zF.jsx)("div", {
            ref: qL,
            className: "CharCustomisPartSelectorWrapper",
            ...gL,
            children: KF.map((FF => {
              const LF = (0, uL.e)(FF, wL.current);
              return (0, zF.jsxs)("section", {
                ref: tL(FF),
                className: uF()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !fL(FF)
                }),
                children: [(0, zF.jsxs)("h3", {
                  className: uF()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== LF
                  }),
                  children: [(0, zF.jsx)(XF.b, {
                    name: AF.L[FF]
                  }), sF(AF.O[FF]), null !== LF && (0, zF.jsx)(NL, {
                    name: LF
                  })]
                }), fL(FF) && Vy(FF)]
              }, FF)
            }))
          })]
        })
      })
    }))
  },
  38949: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      d: () => ZF
    });
    var EF = yF(2639),
      VF = yF(1984);
    const UF = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(FF, LF) {
        FF !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = FF;
        for (const [EF, VF] of LF) this.pending.set(EF, VF);
        if (null !== this.timer) return;
        const yF = this.lastSentAt + 1100 - Date.now();
        yF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), yF), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(FF) {
        const LF = Array.from(this.pending, (FF => {
          let [LF, yF] = FF;
          return {
            SF: LF,
            lF: yF
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const yF = ++this.sends;
        for (const {
            SF: VF
          }
          of LF) this.latestSend.set(VF, yF);
        const EF = FF => {
            for (const {
                SF: EF
              }
              of LF) this.latestSend.get(EF) === yF && (FF ? this.unsaved.delete(EF) : this.unsaved.set(EF, yF))
          },
          UF = this.heldWaiters;
        this.heldWaiters = [];
        const ZF = VF.b.updateCosmetics(FF, LF).then((() => (EF(!0), !0)), (FF => (console.error("Failed to update cosmetics", FF), EF(!1), !1))),
          pF = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([pF, ZF]).then((FF => {
          let [LF, yF] = FF;
          return this.sendsInFlight--, LF && yF
        })), this.inFlight.then((FF => {
          for (const LF of UF) LF(FF)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(FF) {
        return [...this.unsaved.values()].some((LF => LF > FF))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((FF => {
          this.heldWaiters.push(FF)
        }))
      }
    };

    function ZF() {
      const FF = UF.sendCount;
      return {
        whenSaved: async () => {
          const LF = await UF.whenSaved();
          return UF.failedSince(FF) ? "failed" : LF ? "saved" : "unsaved"
        }
      }
    }

    function pF(FF, LF) {
      for (const [yF, EF] of LF) FF.setPlayerCosmetics(yF, EF);
      if (null === EF.gameBridge.latest("connectedGame").websocketUrl) UF.save(FF, LF);
      else
        for (const [yF, VF] of LF) EF.gameBridge.send("updateMyCosmetic", {
          SF: yF,
          lF: VF
        })
    }
  },
  39261: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      d: () => GF,
      e: () => eF
    });
    var EF = yF(70),
      VF = yF(430),
      UF = yF(15),
      ZF = yF(1325),
      pF = yF(4570),
      uF = yF(4578),
      HF = yF(22);
    let NF = null;

    function rF() {
      NF = null
    }

    function AF(FF) {
      const LF = FF.getOwnedCosmeticPacks(),
        yF = (0, uF.e)(FF.dailyDrop, LF);
      return (FF, EF) => (0, pF.A)(FF, EF, LF) || (0, uF.i)(yF, FF, EF)
    }

    function CF(FF, LF) {
      const yF = {};
      for (const EF of Object.keys(FF)) {
        const VF = FF[EF];
        void 0 !== VF && LF(EF, VF) && (yF[EF] = VF)
      }
      return yF
    }

    function JF(FF, LF) {
      return null === NF || (0, ZF.A)(FF) !== VF.m.CUSTOMISATION || NF.account !== LF ? null : NF
    }

    function GF(FF) {
      (0, EF.useEffect)((() => {
        rF()
      }), []);
      const [LF] = (0, EF.useState)((() => {
        const LF = JF(UF.b.get("menuStack"), FF.whamm);
        if (null === LF) return null;
        const yF = function(FF, LF, yF, EF, VF) {
          const UF = {},
            ZF = {};
          let pF = !1,
            uF = !1;
          for (const NF of Object.keys(FF)) {
            const HF = FF[NF];
            if (void 0 === HF || yF[NF] !== EF[NF]) continue;
            const rF = VF(NF, HF);
            LF[NF] !== HF || rF ? (UF[NF] = HF, ZF[NF] = rF, pF ||= rF) : uF = !0
          }
          if (!pF) return {};
          if (!uF) return UF;
          const HF = {};
          for (const NF of Object.keys(UF)) ZF[NF] && (HF[NF] = UF[NF]);
          return HF
        }(LF.triedOn, LF.lockedThen, LF.worn, FF.getPlayerCosmetics(), AF(FF));
        return {
          ...LF,
          triedOn: yF
        }
      }));
      return LF
    }

    function eF(FF, LF, yF) {
      const pF = (0, EF.useRef)({
        userContext: FF,
        state: LF,
        scrollTop: yF
      });
      pF.current = {
        userContext: FF,
        state: LF,
        scrollTop: yF
      }, (0, EF.useEffect)((() => () => {
        const FF = pF.current;
        ! function(FF, LF) {
          const yF = (0, ZF.j)(FF, VF.m.CUSTOMISATION) && (0, ZF.A)(FF) !== VF.m.CUSTOMISATION;
          NF = yF ? LF : null
        }(UF.b.get("menuStack"), function(FF, LF, yF, EF) {
          return {
            ...LF,
            account: FF.whamm,
            scrollTop: yF,
            worn: {
              ...FF.getPlayerCosmetics()
            },
            lockedThen: CF(LF.triedOn, EF)
          }
        }(FF.userContext, FF.state, FF.scrollTop(), AF(FF.userContext)))
      }), [])
    }
    HF.j.subscribe("appManagerUpdated|menuStack", (FF => {
      ! function(FF) {
        null === NF || (0, ZF.j)(FF, VF.m.CUSTOMISATION) || (NF = null)
      }(FF)
    }))
  },
  39353: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF,
      f: () => uF,
      i: () => pF
    });
    var EF = yF(144);
    const VF = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let UF = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      ZF = VF;
    new Map, new Map, new Map;

    function pF(FF) {
      var LF;
      return null !== (LF = (0, EF.b)(UF, FF)) && void 0 !== LF ? LF : null
    }

    function uF(FF) {
      var LF;
      return null !== (LF = (0, EF.b)(ZF, FF)) && void 0 !== LF ? LF : null
    }

    function HF(FF, LF) {
      const yF = FF[LF];
      return void 0 === yF || null === ("pet" === LF ? pF(yF) : uF(yF)) ? null : yF
    }
  },
  45388: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      i: () => ZF
    });
    var EF = yF(144),
      VF = yF(39353);

    function UF(FF, LF) {
      return "pet" === FF || "aura" === FF ? (0, VF.e)(LF, FF) : null
    }

    function ZF(FF, LF) {
      var yF, UF, ZF;
      return null !== (yF = null !== (UF = (0, EF.b)(FF, LF)) && void 0 !== UF ? UF : null === (ZF = (0, VF.f)(LF)) || void 0 === ZF ? void 0 : ZF.ownInFirstPerson) && void 0 !== yF && yF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);