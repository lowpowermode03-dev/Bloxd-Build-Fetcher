export const id = 272;
export const ids = [272];
export const modules = {
  54593: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      CharacterCustomisationUI: () => pL
    });
    var AI = eI(73),
      XI = eI(3846),
      aI = eI(1367),
      KI = eI(1374),
      SI = eI(1309),
      fI = eI.n(SI),
      GI = eI(757),
      uI = eI(703),
      yI = eI(692),
      TI = eI(435),
      HI = eI(1438),
      vI = eI(3200),
      cI = eI(1977),
      JI = eI(4503),
      BI = eI(7023),
      hI = eI(4856),
      pI = eI(2593),
      zI = eI(1853),
      dI = eI(4034),
      CI = eI(26),
      wI = eI(54601),
      mI = eI(1968),
      UI = eI(3197),
      sI = eI(4804),
      WI = eI(3143),
      FI = eI(1771);
    eI(4388), eI(39272), eI(4865);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    eI(5087);
    var lI = eI(2629),
      nI = eI(4903),
      DI = eI(4081),
      OI = eI(4563),
      MI = eI(1905),
      NI = eI(2120);
    class ZI {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(II) {
        null !== II && II !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = II)
      }
      isFor(II) {
        return null === this.accountId || this.accountId === II
      }
      overlay(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return II.map(((II, eI) => {
          var AI, XI;
          return null !== (AI = null !== (XI = this.slots.get(eI)) && void 0 !== XI ? XI : LI.get(eI)) && void 0 !== AI ? AI : II
        }))
      }
    }
    class jI extends OI.e {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ZI;
        super("saved outfits", (async LI => {
          const eI = II.isFor(LI.whamm),
            AI = new Map(II.slots),
            XI = await MI.b.getSavedOutfits(LI);
          return eI ? II.overlay(XI, AI) : XI
        })), this.unsaved = II, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(II, LI) {
        var eI, AI;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(II)) || this.unsaved.before.set(II, null !== (eI = null === (AI = this.getState().data) || void 0 === AI ? void 0 : AI[II]) && void 0 !== eI ? eI : {});
        this.unsaved.slots.set(II, LI), this.update((eI => eI.map(((eI, AI) => AI === II ? LI : eI)))), this.sending || this.sendUnsaved()
      }
      clear(II) {
        this.save(II, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let II = !1;
        for (; this.unsaved.slots.size > 0;) {
          const eI = new Map(this.unsaved.slots);
          let AI = this.getState().accountId;
          try {
            const II = await KI.userContextManager.getCurrentUserContext();
            if (AI = II.whamm, this.unsaved.moveTo(II.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: LI,
              data: XI
            } = this.getState();
            let aI = XI;
            LI === II.whamm && null !== aI || (aI = this.unsaved.overlay(await MI.b.getSavedOutfits(II)), this.refresh()), await MI.b.setSavedOutfits(II, aI), this.unsaved.isFor(II.whamm) && aI.forEach(((II, LI) => {
              const AI = this.unsaved.slots.get(LI);
              void 0 === AI || AI === eI.get(LI) ? this.unsaved.before.delete(LI) : this.unsaved.before.set(LI, II)
            }))
          } catch (LI) {
            if (console.error("Failed to save outfits", LI), this.getState().accountId === AI && [...this.unsaved.slots].every((II => {
                let [LI, AI] = II;
                return eI.get(LI) === AI
              }))) {
              const LI = [...eI.values()].every(BI.n);
              NI.i.showMessage({
                translationKey: LI ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const AI = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((II => II.map(((II, LI) => {
                var eI;
                return null !== (eI = AI.get(LI)) && void 0 !== eI ? eI : II
              })))), II = !0
            }
          }
          for (const [II, LI] of eI) this.unsaved.slots.get(II) === LI && this.unsaved.slots.delete(II)
        }
        this.sending = !1, II && this.refresh()
      }
    }
    const QI = new jI;
    var iI = eI(1736),
      VI = eI(1336);

    function EI(II) {
      let {
        wornOutfit: LI,
        onApply: eI
      } = II;
      const {
        t: XI
      } = (0, HI.C)(), {
        accountId: KI,
        data: SI
      } = (0, OI.i)(QI, !1), {
        userContext: GI
      } = (0, aI.d)();

      function uI(II) {
        var eI;
        (0, BI.d)(null !== (eI = QI.getState().data) && void 0 !== eI ? eI : [], LI, II) ? NI.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): QI.save(II, LI)
      }
      return (0, AI.useEffect)((() => {
        QI.ensureLoaded()
      }), []), null === SI || KI !== GI.whamm ? null : (0, VI.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, VI.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: XI("homePage:myOutfits")
        }), (0, VI.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: SI.map(((II, AI) => {
            const aI = (0, BI.n)(II);
            return (0, VI.jsxs)("div", {
              className: fI()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !aI
              }),
              children: [(0, VI.jsxs)("div", {
                ...(0, zI.fb)(),
                role: aI ? "button" : "link",
                "data-pad-focusable": !0,
                className: fI()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: aI,
                  CharacterPresetCardActive: !aI && (0, BI.g)(II, LI)
                }),
                onClick: () => {
                  aI ? uI(AI) : eI(II)
                },
                children: [aI && (0, VI.jsxs)(VI.Fragment, {
                  children: [(0, VI.jsx)(FI.d, {
                    name: "plus"
                  }), XI("homePage:saveOutfit")]
                }), !aI && (0, VI.jsxs)(VI.Fragment, {
                  children: [(0, VI.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, VI.jsx)(DI.c, {
                      cosmetics: II
                    })
                  }), (0, VI.jsx)(zI.W, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, BI.g)(LI, II) || uI(AI)
                    },
                    children: XI("general:save")
                  })]
                })]
              }), !aI && (0, VI.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": XI("general:delete"),
                title: XI("general:delete"),
                onClick: () => {
                  !async function(II, LI) {
                    const eI = await iI.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: AI,
                        data: XI
                      } = QI.getState();
                    !0 === eI && AI === KI && null !== XI && (0, BI.k)(XI[II], LI) && QI.clear(II)
                  }(AI, II)
                },
                children: (0, VI.jsx)(FI.d, {
                  name: "trash-can"
                })
              })]
            }, AI)
          }))
        })]
      })
    }
    var xI = eI(441),
      YI = eI(1743),
      rI = eI(3137);

    function RI() {
      (0, rI.r)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function qI(II) {
      let {
        rI: LI,
        RI: eI,
        missingRanks: AI,
        playerRanks: XI,
        canBuy: aI,
        closePopup: KI
      } = II;
      const {
        t: SI
      } = (0, HI.C)(), fI = (0, dI.n)(Date.now()), GI = yI.p.find((II => XI.includes(II.rank))), TI = SI((void 0 === GI ? fI : (0, dI.i)(GI.id)).nameKey), {
        title: vI,
        subtitle: cI,
        textOpts: JI,
        soldRankUnlocks: BI
      } = function(II, LI, eI, AI) {
        const XI = II.find((II => !(0, yI.i)(yI.p, II)));
        if (void 0 === XI) return {
          title: eI.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === XI) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: AI
            }
          },
          soldRankUnlocks: !1
        };
        const aI = {
          rank: uI.g[XI].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: LI.some(uI.n) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: aI,
            subtitle: {
              ...aI,
              tierRank: AI
            }
          },
          soldRankUnlocks: !1
        }
      }(AI, XI, fI, TI), hI = aI && BI;
      return (0, VI.jsx)(YI.m, {
        className: "RankLockedCosmeticPopup",
        title: vI,
        subtitle: cI,
        textOpts: JI,
        confirm: hI ? {
          text: "general:getItNow",
          onClick: () => {
            KI(), RI()
          }
        } : {
          text: "general:ok",
          onClick: KI
        },
        cancel: hI ? {
          text: "general:cancel",
          onClick: KI
        } : void 0,
        children: (0, VI.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, VI.jsx)(nI.e, {
            rI: LI,
            RI: eI
          })
        })
      })
    }
    var tI = eI(38864),
      gI = eI(4473);

    function PI(II, LI) {
      const eI = (0, vI.j)(II, LI);
      return void 0 === (null === eI || void 0 === eI ? void 0 : eI.colourGroup) ? null : `${eI.cosmeticPack}_${II}_${eI.colourGroup}`
    }

    function bI(II, LI) {
      const eI = new Set,
        AI = new Set,
        XI = new Set;
      for (const aI of Object.keys(vI.b[II])) {
        const KI = PI(II, aI);
        null !== KI && ((0, gI.v)(II, aI, LI) ? (AI.add(KI), (0, gI.z)((0, vI.j)(II, aI).cosmeticPack, LI) || XI.add(KI)) : eI.add(KI))
      }
      for (const aI of eI) AI.has(aI) && XI.add(aI);
      return XI
    }

    function kI(II, LI, eI) {
      var AI;
      const XI = (0, vI.j)(II, LI);
      if (void 0 === (null === XI || void 0 === XI ? void 0 : XI.colourGroup)) return null;
      const aI = null === (AI = mI.e[XI.cosmeticPack].colourGroups) || void 0 === AI ? void 0 : AI[XI.colourGroup];
      return !0 !== (null === aI || void 0 === aI ? void 0 : aI.showSwatchSelector) || eI.has(PI(II, LI)) ? null : aI
    }

    function oI(II, LI, eI, AI) {
      return !(0, gI.v)(II, LI, eI) || AI && null !== (0, gI.m)(II, LI, eI)
    }

    function IL(II, LI, eI, AI) {
      const XI = bI(II, LI),
        aI = [],
        KI = Object.keys(vI.b[II]).sort(((LI, eI) => {
          var AI, XI, aI, KI;
          return (null !== (AI = null === (XI = (0, vI.j)(II, LI)) || void 0 === XI ? void 0 : XI.clientIdx) && void 0 !== AI ? AI : 0) - (null !== (aI = null === (KI = (0, vI.j)(II, eI)) || void 0 === KI ? void 0 : KI.clientIdx) && void 0 !== aI ? aI : 0)
        }));
      for (const fI of KI) {
        var SI;
        if (!oI(II, fI, LI, eI)) continue;
        const KI = kI(II, fI, XI),
          GI = (0, vI.f)(fI);
        if (null === KI || !GI) {
          aI.push({
            RI: fI,
            hasColours: !1
          });
          continue
        }
        const uI = (0, mI.g)(KI.colours),
          yI = null !== (SI = AI[PI(II, fI)]) && void 0 !== SI ? SI : uI;
        (null === (0, vI.j)(II, `${II}_${GI[0]}_${yI}`) ? uI : yI).toString() === GI[1].toString() && aI.push({
          RI: fI,
          hasColours: !0
        })
      }
      return aI
    }
    const LL = CSS.supports("content-visibility", "auto");
    var eL = eI(3202),
      AL = eI(4895),
      XL = eI(1745);

    function aL(II) {
      let {
        emotes: LI,
        equippedEmoteIds: eI,
        ownedPacks: AI,
        onUpdateLoadout: XI,
        onEmoteSelected: aI,
        onEquipPreviewSkin: KI
      } = II;
      const {
        t: SI
      } = (0, HI.C)(), uI = new Set(eI), yI = eI.length >= GI.i;
      return (0, VI.jsxs)(VI.Fragment, {
        children: [!1, (0, VI.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, VI.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: SI("emotes:equippedCount", {
              count: eI.length,
              max: GI.i
            })
          }), (0, VI.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: SI("emotes:loadoutHint")
          })]
        }), (0, VI.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: LI.map((II => {
            var LI, KI;
            let {
              RI: GI
            } = II;
            const TI = GI,
              HI = eI.indexOf(TI),
              vI = -1 !== HI,
              cI = (0, gI.v)("emote", TI, AI),
              JI = cI || !vI && yI;
            return (0, VI.jsxs)("div", {
              className: fI()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: vI
              }),
              onClick: () => {
                aI(TI)
              },
              children: [(0, VI.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, VI.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,AL.g)("emote",TI)})`
                  },
                  "aria-hidden": !0
                }), (0, VI.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (LI = null === (KI = (0, eL.h)(TI)) || void 0 === KI ? void 0 : KI.displayName) && void 0 !== LI ? LI : TI
                })]
              }), (0, VI.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [vI && (0, VI.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: HI + 1
                }), cI && (0, VI.jsx)(FI.d, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, VI.jsx)(XL.c, {
                  tooltipInner: (0, VI.jsx)(VI.Fragment, {
                    children: SI(vI ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, VI.jsx)("div", {
                    className: fI()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: JI,
                      EmoteCustomPartToggleEquipped: vI
                    }),
                    onClick: II => {
                      II.stopPropagation(), JI || function(II) {
                        uI.has(II) ? XI(eI.filter((LI => LI !== II))) : yI || XI([...eI, II])
                      }(TI)
                    },
                    children: (0, VI.jsx)(FI.d, {
                      name: vI ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, TI)
          }))
        })]
      })
    }
    var KL = eI(1533);

    function SL(II) {
      var LI;
      let {
        rI: eI,
        RI: AI,
        colourGroup: XI,
        onPickColour: aI
      } = II;
      const KI = null === (LI = (0, vI.f)(AI)) || void 0 === LI ? void 0 : LI[1].toString(),
        SI = XI.colours.map(((II, LI) => ({
          colour: II,
          index: LI
        }))).sort(((II, LI) => II.colour.order - LI.colour.order));
      return (0, VI.jsxs)(KL.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, VI.jsx)(FI.d, {
          className: "CharCustomisationPiecePanelIcon",
          name: TI.Q[eI]
        }), (0, VI.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: SI.map((II => {
            let {
              colour: LI,
              index: eI
            } = II;
            return (0, VI.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${eI+1}`,
              className: fI()("CosmeticColorOption", {
                CosmeticColorOptionSelected: KI === eI.toString()
              }),
              style: {
                backgroundColor: `rgb(${LI.rbg.join(",")})`
              },
              onClick: () => {
                aI(eI)
              }
            }, LI.rbg.join())
          }))
        })]
      })
    }
    var fL = eI(45214),
      GL = eI(6636);

    function uL(II) {
      let {
        name: LI
      } = II;
      const {
        t: eI
      } = (0, HI.C)(), {
        clientEscMenuOptions: AI
      } = (0, CI.n)(["clientEscMenuOptions"]), XI = AI.ownCosmeticsInFirstPerson;
      return (0, VI.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [eI("general:showInFirstPerson"), (0, VI.jsx)(GL.e, {
          checked: (0, fL.c)(XI, LI),
          onChange: II => {
            CI.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...XI,
                [LI]: II.target.checked
              }
            })
          }
        })]
      })
    }
    var yL = eI(4784),
      TL = eI(3917);
    const HL = {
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

    function vL(II) {
      let {
        get: {
          kind: LI,
          pack: eI
        }
      } = II;
      const {
        t: AI
      } = (0, HI.C)();
      return (0, VI.jsxs)(zI.L, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, yL.f)(eI, "triedOnGet")
        },
        children: [(0, VI.jsx)(FI.d, {
          name: "store"
        }), "characters" === LI ? AI("homePage:getPack", {
          name: (0, TL.g)(eI)
        }) : AI(HL[LI])]
      })
    }
    var cL = eI(4482);

    function JL(II) {
      let {
        locked: LI,
        children: eI
      } = II;
      return LI ? (0, VI.jsx)(BL, {
        children: eI
      }) : eI
    }

    function BL(II) {
      var LI;
      let {
        children: eI
      } = II;
      const {
        t: AI
      } = (0, HI.C)(), {
        userContext: XI
      } = (0, aI.d)(), KI = null !== (LI = XI.dailyDrop) && void 0 !== LI && LI.hidden ? AI("dailyDrop:lockedFromHidden") : AI("dailyDrop:lockedFrom");
      return (0, VI.jsx)(XL.c, {
        tooltipInner: (0, VI.jsx)(VI.Fragment, {
          children: KI
        }),
        children: eI
      })
    }
    var hL = eI(39168);
    const pL = (0, AI.memo)((function(II) {
      var LI, eI, SI, OI, MI, NI;
      let {
        sections: ZI,
        jump: jI,
        onSectionShown: QI
      } = II;
      const {
        t: YI
      } = (0, HI.C)(), {
        userContext: rI,
        isUserContextUpdating: oI
      } = (0, aI.d)(), eL = (0, XI.b)(), {
        gameState: AL
      } = (0, CI.n)(["gameState"]), XL = (0, hL.e)(rI), [KL, GL] = (0, AI.useState)(null !== (LI = null === XL || void 0 === XL ? void 0 : XL.triedOn) && void 0 !== LI ? LI : {}), [yL, TL] = (0, AI.useState)(null !== (eI = null === XL || void 0 === XL ? void 0 : XL.colourIdx) && void 0 !== eI ? eI : {}), [HL, BL] = (0, AI.useState)(null !== (SI = null === XL || void 0 === XL ? void 0 : XL.clicked) && void 0 !== SI ? SI : null), {
        previewEmote: pL,
        triggerEmote: zL
      } = (0, hI.f)(), dL = (0, AI.useRef)(GI.r.reduce(((II, LI) => (II[LI] = (0, JI.c)(LI), II)), {})), CL = (0, AI.useRef)(!1), wL = (0, AI.useRef)(null), {
        listRef: mL,
        listProps: UL,
        isSectionDrawn: sL,
        sectionRef: WL,
        scrollTop: FL
      } = function(II, LI, eI) {
        let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const aI = (0, AI.useRef)(null),
          KI = (0, AI.useRef)(null !== XI && void 0 !== XI ? XI : 0),
          SI = (0, AI.useRef)(XI),
          fI = (0, AI.useRef)(new Map),
          GI = (0, AI.useRef)(null),
          uI = (0, AI.useRef)(null),
          [yI, TI] = (0, AI.useState)(new Set);

        function HI() {
          null !== uI.current && (cancelAnimationFrame(uI.current), uI.current = null)
        }

        function vI(II, LI, eI) {
          let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const SI = aI.current,
            fI = SI.scrollTop,
            GI = II();
          SI.scrollTop = GI, KI.current = LI ? GI : SI.scrollTop;
          const yI = SI.scrollTop === fI ? AI + 1 : 0;
          if (XI <= 1 || yI > 2 && (!LI || Math.abs(SI.scrollTop - GI) < 1)) return uI.current = null, void eI();
          uI.current = requestAnimationFrame((() => {
            vI(II, LI, eI, yI, XI - 1)
          }))
        }

        function cI() {
          if (null !== uI.current) return;
          const LI = aI.current;
          KI.current = LI.scrollTop;
          const AI = LI.getBoundingClientRect().top,
            XI = LI.scrollTop + LI.clientHeight >= LI.scrollHeight - 2;
          let SI = II[0];
          for (const eI of II) {
            const II = fI.current.get(eI);
            II && (XI || II.getBoundingClientRect().top <= AI + 48) && (SI = eI)
          }
          SI !== GI.current && (GI.current = SI, eI(SI))
        }
        return (0, AI.useEffect)((() => {
          if (LL) return;
          const II = new Map;
          for (const [eI, AI] of fI.current) II.set(AI, eI);
          const LI = new IntersectionObserver((LI => {
            const eI = LI.filter((II => II.isIntersecting));
            eI.length > 0 && TI((LI => {
              const AI = new Set(LI);
              for (const XI of eI) AI.add(II.get(XI.target));
              return AI
            }))
          }), {
            root: aI.current,
            rootMargin: "100% 0px"
          });
          for (const eI of II.keys()) LI.observe(eI);
          return () => {
            LI.disconnect()
          }
        }), [II]), (0, AI.useLayoutEffect)((() => {
          var AI;
          const XI = SI.current;
          if (SI.current = null, null !== XI) return vI((() => XI), !0, cI), HI;
          const KI = 0 === LI.seq ? II[0] : II.includes(LI.tab) ? LI.tab : null !== (AI = GI.current) && void 0 !== AI ? AI : II[0];
          GI.current = KI, eI(KI);
          const uI = fI.current.get(LI.tab);
          if (0 !== LI.seq && uI) {
            const II = aI.current;
            vI((() => II.scrollTop + uI.getBoundingClientRect().top - II.getBoundingClientRect().top), !1, (() => {}))
          }
          return HI
        }), [LI]), {
          listRef: aI,
          scrollTop: () => KI.current,
          listProps: {
            onScroll: cI,
            onWheel: HI,
            onTouchStart: HI,
            onPointerDown: HI,
            onKeyDown: HI
          },
          isSectionDrawn: II => LL || yI.has(II),
          sectionRef: II => LI => {
            LI ? fI.current.set(II, LI) : fI.current.delete(II)
          }
        }
      }(ZI, jI, QI, null !== (OI = null === XL || void 0 === XL ? void 0 : XL.scrollTop) && void 0 !== OI ? OI : null);
      (0, hL.i)(rI, {
        triedOn: KL,
        clicked: HL,
        colourIdx: yL
      }, FL);
      const [lL, nL] = (0, AI.useState)(!1), DL = (0, AI.useRef)(null), OL = (0, AI.useRef)(null);

      function ML() {
        null !== DL.current && (clearTimeout(DL.current), DL.current = null);
        const II = OL.current;
        null !== II && (OL.current = null, (0, tI.e)(rI, [
          ["emote", II]
        ]))
      }

      function NL(II, LI, eI) {
        var AI;
        dL.current = {
          ...dL.current,
          [II]: LI
        }, eL(), eI && (0, tI.e)(rI, [
          [II, LI]
        ]);
        const XI = (0, vI.f)(LI),
          aI = PI(II, LI);
        XI && null !== aI && TL((II => ({
          ...II,
          [aI]: parseInt(XI[1])
        }))), null !== (AI = wL.current) && void 0 !== AI && AI.isReady() && wL.current.updateCosmetic(II, LI)
      }

      function ZL(II) {
        GL((LI => {
          const eI = {
            ...LI
          };
          return delete eI[II], eI
        }))
      }

      function jL(II) {
        Object.keys(KL).length > 0 && GL({});
        const LI = (0, gI.i)(II, dL.current, QL, VL);
        for (const [eI, AI] of LI) NL(eI, AI, !1);
        LI.length > 0 && (0, tI.e)(rI, LI)
      }(0, pI.c)("cosmeticsUpdated", (II => {
        let LI = !1;
        for (const {
            local: eI,
            rI: AI,
            RI: XI
          }
          of II) {
          if (!eI) return;
          LI = !0, CL.current || NL(AI, XI, !1), eL()
        }
        LI && (CL.current = !0)
      })), (0, AI.useEffect)((() => {
        if (!oI) {
          for (const [II, LI] of Object.entries(rI.getPlayerCosmetics())) NL(II, LI, !1);
          eL()
        }
      }), [oI]), (0, AI.useEffect)((() => () => {
        ML()
      }), []);
      const QL = rI.getOwnedCosmeticPacks(),
        iL = (0, cL.b)(rI.dailyDrop, QL),
        VL = (II, LI) => (0, cL.f)(iL, II, LI),
        EL = (0, lI.usePurchasesAllowed)(),
        xL = (0, AI.useMemo)((() => {
          const II = new Map;
          for (const LI of ZI) "characters" !== LI && II.set(LI, IL(LI, QL, EL, yL));
          return II
        }), [ZI, QL, EL, yL]),
        YL = rI.getPlayerRanks(),
        rL = rI === KI.NULL_USER_CONTEXT ? "" : rI.getPlayerName(),
        RL = null !== (MI = null !== (NI = KL.nameColour) && void 0 !== NI ? NI : rI.getPlayerCosmetics().nameColour) && void 0 !== MI ? MI : uI.c,
        qL = (0, AI.useMemo)((() => ({
          name: rL,
          ranks: YL,
          nameColour: RL
        })), [rL, YL, RL]),
        tL = Object.entries(cI.c).filter((II => {
          let [LI, eI] = II;
          const AI = mI.e[eI.cosmeticPack],
            XI = (0, UI.G)(eI.cosmetics, QL) || (0, gI.B)(eI.cosmetics, QL),
            aI = void 0 !== (0, gI.d)(LI);
          return !!(AI.clientSelectable || aI || XI) && !((AI.purchasable || aI) && !XI && !EL)
        })),
        gL = "piece" === (null === HL || void 0 === HL ? void 0 : HL.kind) ? HL : null,
        PL = null !== gL && KL[gL.rI] === gL.RI,
        bL = null !== gL && !PL && dL.current[gL.rI] === gL.RI,
        kL = null === gL ? null : function(II, LI, eI) {
          return kI(II, LI, bI(II, eI))
        }(gL.rI, gL.RI, QL),
        oL = (PL || bL) && null !== kL ? gL : null,
        Ie = EL && null !== HL ? (0, gI.e)(HL, QL) : null;

      function Le(II, LI) {
        let {
          rI: eI,
          RI: AI
        } = II;
        const XI = `${eI}_${(0,vI.f)(AI)[0]}_${LI}`;
        TL((II => ({
          ...II,
          [PI(eI, AI)]: LI
        }))), BL({
          kind: "piece",
          rI: eI,
          RI: XI
        }), ((II, LI) => (0, gI.v)(II, LI, QL) || VL(II, LI))(eI, XI) ? GL((II => ({
          ...II,
          [eI]: XI
        }))) : (KL[eI] && ZL(eI), NL(eI, XI, !0))
      }

      function ee(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AI = LI === dL.current[II],
          XI = KL[II] === LI,
          aI = (0, gI.v)(II, LI, QL),
          KI = !aI && (0, cL.f)(iL, II, LI),
          SI = aI || KI,
          GI = SI || AI ? [] : function(II, LI, eI) {
            if ("cape" === II) {
              const {
                needsSuperRankPerks: II,
                rank: AI
              } = uI.e[LI];
              return [...II && !(0, yI.d)(eI) ? [yI.q.rank] : [], ...void 0 === AI || eI.includes(AI) ? [] : [AI]]
            }
            return "nameColour" !== II || (0, xI.cd)(eI, LI) ? [] : [yI.q.rank]
          }(II, LI, YL),
          TI = 0 === GI.length;
        return (0, VI.jsx)(JL, {
          locked: KI,
          children: (0, VI.jsxs)("div", {
            "data-pad-focusable": !0,
            className: fI()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: AI && !XI,
              TryingOnCharCustomPartWrapper: XI,
              DisabledCharCustomPartWrapper: !TI,
              CharCustomPartWrapperProfileEffect: "profileEffect" === II
            }),
            onClick: () => {
              if (!TI) return eI = {
                rI: II,
                RI: LI,
                missingRanks: GI,
                playerRanks: YL,
                canBuy: EL
              }, void iI.NotificationProvider.showCustomPopup({
                body: II => (0, VI.jsx)(qI, {
                  ...eI,
                  closePopup: II
                }),
                disableExitButton: !0
              });
              var eI;
              if (BL({
                  kind: "piece",
                  rI: II,
                  RI: LI
                }), SI) GL((eI => {
                if (eI[II] === LI) {
                  const LI = {
                    ...eI
                  };
                  return delete LI[II], LI
                }
                return {
                  ...eI,
                  [II]: LI
                }
              }));
              else {
                var AI;
                if (KL[II] && ZL(II), LI === dL.current[II]) return;
                (lL || null !== (AI = wL.current) && void 0 !== AI && AI.isReady()) && NL(II, LI, !0)
              }
            },
            children: ["profileEffect" === II && (0, VI.jsx)(sI.e, {
              profileEffect: LI,
              name: rI.getPlayerName(),
              cosmetics: rI.getPlayerCosmetics()
            }), "profileEffect" !== II && (0, VI.jsx)(nI.e, {
              rI: II,
              RI: LI
            }), SI && (0, VI.jsx)(FI.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), eI && (0, VI.jsx)(FI.d, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, LI)
      }

      function Ae() {
        return (0, VI.jsxs)(VI.Fragment, {
          children: [!1, (0, VI.jsx)(EI, {
            wornOutfit: (0, BI.q)(dL.current),
            onApply: II => {
              jL(II)
            }
          }), (0, VI.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: tL.map((II => {
              let [LI, eI] = II;
              const {
                cosmetics: AI
              } = eI, XI = (0, cI.g)(eI), aI = (0, gI.y)(AI, QL), KI = !aI && function(II, LI) {
                return Object.entries(LI).some((LI => {
                  let [eI, AI] = LI;
                  return (0, cL.f)(II, eI, AI)
                }))
              }(iL, AI), SI = aI || KI, GI = (0, BI.g)(XI, KL), uI = !GI && (0, BI.g)(AI, dL.current);
              return (0, VI.jsx)(JL, {
                locked: KI,
                children: (0, VI.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: fI()("CharacterPresetCard", {
                    CharacterPresetCardActive: uI,
                    CharacterPresetCardTryingOn: GI
                  }),
                  onClick: () => {
                    BL({
                      kind: "characters",
                      setName: LI
                    }), SI && !(0, gI.B)(AI, QL) ? function(II) {
                      (0, BI.g)(II, KL) ? GL({}): GL({
                        ...II
                      })
                    }(XI) : jL(XI)
                  },
                  children: [(0, VI.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,WI.h)(LI)})`
                    }
                  }), SI && (0, VI.jsx)(FI.d, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, LI)
            }))
          }), tL.map((II => {
            let [LI, {
              cosmetics: eI
            }] = II;
            return (0, gI.B)(eI, QL) && (0, VI.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, gI.c)(eI).map((II => {
                let [LI, eI] = II;
                return ee(LI, eI)
              }))
            }, LI)
          }))]
        })
      }

      function Xe(II) {
        return (0, VI.jsxs)(VI.Fragment, {
          children: [("cape" === II || "nameColour" === II) && !(0, yI.d)(YL) && (0, VI.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, VI.jsx)(dI.e, {}), YI((0, dI.n)(Date.now()).unlockWithKey), EL && (0, VI.jsx)(zI.k, {
              onClick: () => {
                RI()
              },
              children: YI("general:getItNow")
            })]
          }), "characters" === II && Ae(), "emote" === II && (0, VI.jsx)(aL, {
            emotes: xL.get("emote"),
            equippedEmoteIds: (0, gI.p)(dL.current.emote, QL, VL),
            ownedPacks: QL,
            onUpdateLoadout: II => {
              const LI = (0, JI.j)(II);
              var eI;
              dL.current = {
                ...dL.current,
                emote: LI
              }, rI.setPlayerCosmetics("emote", LI), eL(), eI = LI, OL.current = eI, null !== DL.current && clearTimeout(DL.current), DL.current = setTimeout(ML, 350)
            },
            onEmoteSelected: II => {
              zL(II), BL({
                kind: "piece",
                rI: "emote",
                RI: II
              })
            },
            onEquipPreviewSkin: () => {
              ! function(II, LI) {
                for (const eI of GI.r)(0, cI.k)(eI) && II(eI, "skin" === eI ? "skin_preview" : `${eI}_none`, !1);
                LI()
              }(NL, eL)
            }
          }), "characters" !== II && "emote" !== II && (LI = II, (0, VI.jsxs)(VI.Fragment, {
            children: [!1, (0, VI.jsx)("div", {
              className: fI()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === LI
              }),
              children: xL.get(LI).map((II => {
                let {
                  RI: eI,
                  hasColours: AI
                } = II;
                return ee(LI, eI, AI)
              }))
            })]
          }))]
        });
        var LI
      }
      return (0, VI.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, VI.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, VI.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [lL && (0, VI.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, VI.jsx)(DI.c, {
                cosmetics: {
                  ...dL.current,
                  ...KL
                }
              })
            }), !lL && (0, VI.jsx)(wI.CharacterPreview, {
              ref: wL,
              forcedCosmetics: KL,
              py: pL.id,
              emotePlaySeq: pL.seq,
              nametag: qL,
              IS: !0,
              loadingOutfit: rI.getPlayerCosmetics(),
              onReady: () => {
                for (const II of GI.r) NL(II, dL.current[II], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                nL(!0)
              }
            }), null !== oL && (0, VI.jsx)(SL, {
              rI: oL.rI,
              RI: oL.RI,
              colourGroup: kL,
              onPickColour: II => {
                Le(oL, II)
              }
            }), null !== Ie && (0, VI.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, VI.jsx)(vL, {
                get: Ie
              })
            })]
          }), (0, VI.jsx)("div", {
            ref: mL,
            className: "CharCustomisPartSelectorWrapper",
            ...UL,
            children: ZI.map((II => {
              const LI = (0, fL.b)(II, dL.current);
              return (0, VI.jsxs)("section", {
                ref: WL(II),
                className: fI()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !sL(II)
                }),
                children: [(0, VI.jsxs)("h3", {
                  className: fI()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== LI
                  }),
                  children: [(0, VI.jsx)(FI.d, {
                    name: TI.Q[II]
                  }), YI(TI.S[II]), null !== LI && (0, VI.jsx)(uL, {
                    name: LI
                  })]
                }), sL(II) && Xe(II)]
              }, II)
            }))
          })]
        })
      })
    }))
  },
  38864: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => KI
    });
    var AI = eI(2532),
      XI = eI(1905);
    const aI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(II, LI) {
        II !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = II;
        for (const [AI, XI] of LI) this.pending.set(AI, XI);
        if (null !== this.timer) return;
        const eI = this.lastSentAt + 1100 - Date.now();
        eI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const LI = Array.from(this.pending, (II => {
          let [LI, eI] = II;
          return {
            rI: LI,
            RI: eI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const eI = ++this.sends;
        for (const {
            rI: XI
          }
          of LI) this.latestSend.set(XI, eI);
        const AI = II => {
            for (const {
                rI: AI
              }
              of LI) this.latestSend.get(AI) === eI && (II ? this.unsaved.delete(AI) : this.unsaved.set(AI, eI))
          },
          aI = this.heldWaiters;
        this.heldWaiters = [];
        const KI = XI.b.updateCosmetics(II, LI).then((() => (AI(!0), !0)), (II => (console.error("Failed to update cosmetics", II), AI(!1), !1))),
          SI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([SI, KI]).then((II => {
          let [LI, eI] = II;
          return this.sendsInFlight--, LI && eI
        })), this.inFlight.then((II => {
          for (const LI of aI) LI(II)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(II) {
        return [...this.unsaved.values()].some((LI => LI > II))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((II => {
          this.heldWaiters.push(II)
        }))
      }
    };

    function KI() {
      const II = aI.sendCount;
      return {
        whenSaved: async () => {
          const LI = await aI.whenSaved();
          return aI.failedSince(II) ? "failed" : LI ? "saved" : "unsaved"
        }
      }
    }

    function SI(II, LI) {
      for (const [eI, AI] of LI) II.setPlayerCosmetics(eI, AI);
      if (null === AI.gameBridge.latest("connectedGame").websocketUrl) aI.save(II, LI);
      else
        for (const [eI, XI] of LI) AI.gameBridge.send("updateMyCosmetic", {
          rI: eI,
          RI: XI
        })
    }
  },
  39168: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      e: () => cI,
      i: () => JI
    });
    var AI = eI(73),
      XI = eI(435),
      aI = eI(26),
      KI = eI(1326),
      SI = eI(4473),
      fI = eI(4482),
      GI = eI(29);
    let uI = null;

    function yI() {
      uI = null
    }

    function TI(II) {
      const LI = II.getOwnedCosmeticPacks(),
        eI = (0, fI.b)(II.dailyDrop, LI);
      return (II, AI) => (0, SI.v)(II, AI, LI) || (0, fI.f)(eI, II, AI)
    }

    function HI(II, LI) {
      const eI = {};
      for (const AI of Object.keys(II)) {
        const XI = II[AI];
        void 0 !== XI && LI(AI, XI) && (eI[AI] = XI)
      }
      return eI
    }

    function vI(II, LI) {
      return null === uI || (0, KI.u)(II) !== XI.r.CUSTOMISATION || uI.account !== LI ? null : uI
    }

    function cI(II) {
      (0, AI.useEffect)((() => {
        yI()
      }), []);
      const [LI] = (0, AI.useState)((() => {
        const LI = vI(aI.e.get("menuStack"), II.whamm);
        if (null === LI) return null;
        const eI = function(II, LI, eI, AI, XI) {
          const aI = {},
            KI = {};
          let SI = !1,
            fI = !1;
          for (const uI of Object.keys(II)) {
            const GI = II[uI];
            if (void 0 === GI || eI[uI] !== AI[uI]) continue;
            const yI = XI(uI, GI);
            LI[uI] !== GI || yI ? (aI[uI] = GI, KI[uI] = yI, SI ||= yI) : fI = !0
          }
          if (!SI) return {};
          if (!fI) return aI;
          const GI = {};
          for (const uI of Object.keys(aI)) KI[uI] && (GI[uI] = aI[uI]);
          return GI
        }(LI.triedOn, LI.lockedThen, LI.worn, II.getPlayerCosmetics(), TI(II));
        return {
          ...LI,
          triedOn: eI
        }
      }));
      return LI
    }

    function JI(II, LI, eI) {
      const SI = (0, AI.useRef)({
        userContext: II,
        state: LI,
        scrollTop: eI
      });
      SI.current = {
        userContext: II,
        state: LI,
        scrollTop: eI
      }, (0, AI.useEffect)((() => () => {
        const II = SI.current;
        ! function(II, LI) {
          const eI = (0, KI.i)(II, XI.r.CUSTOMISATION) && (0, KI.u)(II) !== XI.r.CUSTOMISATION;
          uI = eI ? LI : null
        }(aI.e.get("menuStack"), function(II, LI, eI, AI) {
          return {
            ...LI,
            account: II.whamm,
            scrollTop: eI,
            worn: {
              ...II.getPlayerCosmetics()
            },
            lockedThen: HI(LI.triedOn, AI)
          }
        }(II.userContext, II.state, II.scrollTop(), TI(II.userContext)))
      }), [])
    }
    GI.i.subscribe("appManagerUpdated|menuStack", (II => {
      ! function(II) {
        null === uI || (0, KI.i)(II, XI.r.CUSTOMISATION) || (uI = null)
      }(II)
    }))
  },
  39243: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI,
      f: () => fI,
      h: () => SI
    });
    var AI = eI(162);
    const XI = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let aI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      KI = XI;
    new Map, new Map, new Map;

    function SI(II) {
      var LI;
      return null !== (LI = (0, AI.b)(aI, II)) && void 0 !== LI ? LI : null
    }

    function fI(II) {
      var LI;
      return null !== (LI = (0, AI.b)(KI, II)) && void 0 !== LI ? LI : null
    }

    function GI(II, LI) {
      const eI = II[LI];
      return void 0 === eI || null === ("pet" === LI ? SI(eI) : fI(eI)) ? null : eI
    }
  },
  45214: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      c: () => KI
    });
    var AI = eI(162),
      XI = eI(39243);

    function aI(II, LI) {
      return "pet" === II || "aura" === II ? (0, XI.c)(LI, II) : null
    }

    function KI(II, LI) {
      var eI, aI, KI;
      return null !== (eI = null !== (aI = (0, AI.b)(II, LI)) && void 0 !== aI ? aI : null === (KI = (0, XI.f)(LI)) || void 0 === KI ? void 0 : KI.ownInFirstPerson) && void 0 !== eI && eI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);