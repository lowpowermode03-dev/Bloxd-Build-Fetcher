export const id = 282;
export const ids = [282];
export const modules = {
  55264: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      CharacterCustomisationUI: () => aF
    });
    var IC = zC(81),
      wC = zC(4841),
      cC = zC(1473),
      gC = zC(1479),
      yC = zC(1420),
      kC = zC.n(yC),
      GC = zC(830),
      vC = zC(450),
      pC = zC(433),
      nC = zC(481),
      MC = zC(1598),
      NC = zC(3822),
      iC = zC(2124),
      tC = zC(5500),
      JC = zC(7998),
      fC = zC(5858),
      UC = zC(2808),
      SC = zC(1992),
      PC = zC(4990),
      WC = zC(29),
      VC = zC(55266),
      aC = zC(2121),
      HC = zC(4177),
      RC = zC(5848),
      OC = zC(4117),
      bC = zC(1918);
    zC(3857), zC(40123), zC(5860);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;

    function xC(CC, FC) {
      for (const zC of GC.r) {
        if (!(0, iC.f)(zC)) continue;
        CC(zC, "skin" === zC ? "skin_preview" : `${zC}_none`, !1)
      }
      FC()
    }
    zC(6111);
    var ZC = zC(2846),
      EC = zC(5893),
      QC = zC(3819),
      DC = zC(3467),
      uC = zC(2052),
      qC = zC(2251);
    class dC {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(CC) {
        null !== CC && CC !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = CC)
      }
      isFor(CC) {
        return null === this.accountId || this.accountId === CC
      }
      overlay(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return CC.map(((CC, zC) => {
          var IC, wC;
          return null !== (IC = null !== (wC = this.slots.get(zC)) && void 0 !== wC ? wC : FC.get(zC)) && void 0 !== IC ? IC : CC
        }))
      }
    }
    class hC extends DC.d {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new dC;
        super("saved outfits", (async FC => {
          const zC = CC.isFor(FC.whamm),
            IC = new Map(CC.slots),
            wC = await uC.d.getSavedOutfits(FC);
          return zC ? CC.overlay(wC, IC) : wC
        })), this.unsaved = CC, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(CC, FC) {
        var zC, IC;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(CC)) || this.unsaved.before.set(CC, null !== (zC = null === (IC = this.getState().data) || void 0 === IC ? void 0 : IC[CC]) && void 0 !== zC ? zC : {});
        this.unsaved.slots.set(CC, FC), this.update((zC => zC.map(((zC, IC) => IC === CC ? FC : zC)))), this.sending || this.sendUnsaved()
      }
      clear(CC) {
        this.save(CC, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let CC = !1;
        for (; this.unsaved.slots.size > 0;) {
          const zC = new Map(this.unsaved.slots);
          let IC = this.getState().accountId;
          try {
            const CC = await gC.userContextManager.getCurrentUserContext();
            if (IC = CC.whamm, this.unsaved.moveTo(CC.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: FC,
              data: wC
            } = this.getState();
            let cC = wC;
            FC === CC.whamm && null !== cC || (cC = this.unsaved.overlay(await uC.d.getSavedOutfits(CC)), this.refresh()), await uC.d.setSavedOutfits(CC, cC), this.unsaved.isFor(CC.whamm) && cC.forEach(((CC, FC) => {
              const IC = this.unsaved.slots.get(FC);
              void 0 === IC || IC === zC.get(FC) ? this.unsaved.before.delete(FC) : this.unsaved.before.set(FC, CC)
            }))
          } catch (FC) {
            if (console.error("Failed to save outfits", FC), this.getState().accountId === IC && [...this.unsaved.slots].every((CC => {
                let [FC, IC] = CC;
                return zC.get(FC) === IC
              }))) {
              const FC = [...zC.values()].every(JC.m);
              qC.f.showMessage({
                translationKey: FC ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const IC = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((CC => CC.map(((CC, FC) => {
                var zC;
                return null !== (zC = IC.get(FC)) && void 0 !== zC ? zC : CC
              })))), CC = !0
            }
          }
          for (const [CC, FC] of zC) this.unsaved.slots.get(CC) === FC && this.unsaved.slots.delete(CC)
        }
        this.sending = !1, CC && this.refresh()
      }
    }
    const TC = new hC;
    var BC = zC(1874),
      XC = zC(1449);

    function mC(CC) {
      let {
        wornOutfit: FC,
        onApply: zC
      } = CC;
      const {
        t: wC
      } = (0, MC.D)(), {
        accountId: gC,
        data: yC
      } = (0, DC.k)(TC, !1), {
        userContext: GC
      } = (0, cC.d)();

      function vC(CC) {
        var zC;
        (0, JC.e)(null !== (zC = TC.getState().data) && void 0 !== zC ? zC : [], FC, CC) ? qC.f.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): TC.save(CC, FC)
      }
      async function pC(CC, FC) {
        const zC = await BC.NotificationProvider.showPromptPopup({
            title: "homePage:deleteOutfitConfirm",
            confirmText: "general:delete",
            cancelText: "general:cancel",
            tone: "destructive"
          }).getResult(),
          {
            accountId: IC,
            data: wC
          } = TC.getState();
        !0 === zC && IC === gC && null !== wC && (0, JC.k)(wC[CC], FC) && TC.clear(CC)
      }
      return (0, IC.useEffect)((() => {
        TC.ensureLoaded()
      }), []), null === yC || gC !== GC.whamm ? null : (0, XC.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, XC.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: wC("homePage:myOutfits")
        }), (0, XC.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: yC.map(((CC, IC) => {
            const cC = (0, JC.m)(CC);
            return (0, XC.jsxs)("div", {
              className: kC()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !cC
              }),
              children: [(0, XC.jsxs)("div", {
                ...(0, SC.mb)(),
                role: cC ? "button" : "link",
                "data-pad-focusable": !0,
                className: kC()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: cC,
                  CharacterPresetCardActive: !cC && (0, JC.h)(CC, FC)
                }),
                onClick: () => {
                  cC ? vC(IC) : zC(CC)
                },
                children: [cC && (0, XC.jsxs)(XC.Fragment, {
                  children: [(0, XC.jsx)(bC.d, {
                    name: "plus"
                  }), wC("homePage:saveOutfit")]
                }), !cC && (0, XC.jsxs)(XC.Fragment, {
                  children: [(0, XC.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, XC.jsx)(QC.c, {
                      cosmetics: CC
                    })
                  }), (0, XC.jsx)(SC.bb, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, JC.h)(FC, CC) || vC(IC)
                    },
                    children: wC("general:save")
                  })]
                })]
              }), !cC && (0, XC.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": wC("general:delete"),
                title: wC("general:delete"),
                onClick: () => {
                  pC(IC, CC)
                },
                children: (0, XC.jsx)(bC.d, {
                  name: "trash-can"
                })
              })]
            }, IC)
          }))
        })]
      })
    }
    var LC = zC(169),
      lC = zC(1880),
      eC = zC(4113);

    function sC(CC, FC, zC) {
      if ("cape" === CC) {
        const {
          needsSuperRankPerks: CC,
          rank: IC
        } = vC.i[FC];
        return [...CC && !(0, pC.b)(zC) ? [pC.q.rank] : [], ...void 0 === IC || zC.includes(IC) ? [] : [IC]]
      }
      return "nameColour" !== CC || (0, LC.Tc)(zC, FC) ? [] : [pC.q.rank]
    }

    function jC() {
      (0, eC.o)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function KC(CC, FC, zC, IC) {
      const wC = CC.find((CC => !(0, pC.h)(pC.n, CC)));
      if (void 0 === wC) return {
        title: zC.unlockWithKey,
        soldRankUnlocks: !0
      };
      if ("youtuber" === wC) return {
        title: "homePage:youtuberCape",
        subtitle: "homePage:youtuberCapeHow",
        textOpts: {
          subtitle: {
            tierRank: IC
          }
        },
        soldRankUnlocks: !1
      };
      const cC = {
        rank: vC.k[wC].chatTag[0].str
      };
      return {
        title: "homePage:creatorCape",
        subtitle: FC.some(vC.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
        textOpts: {
          title: cC,
          subtitle: {
            ...cC,
            tierRank: IC
          }
        },
        soldRankUnlocks: !1
      }
    }

    function YC(CC) {
      let {
        Pc: FC,
        Wc: zC,
        missingRanks: IC,
        playerRanks: wC,
        canBuy: cC,
        closePopup: gC
      } = CC;
      const {
        t: yC
      } = (0, MC.D)(), kC = (0, PC.w)(Date.now()), GC = pC.n.find((CC => wC.includes(CC.rank))), vC = yC((void 0 === GC ? kC : (0, PC.r)(GC.id)).nameKey), {
        title: nC,
        subtitle: NC,
        textOpts: iC,
        soldRankUnlocks: tC
      } = KC(IC, wC, kC, vC), JC = cC && tC;
      return (0, XC.jsx)(lC.g, {
        className: "RankLockedCosmeticPopup",
        title: nC,
        subtitle: NC,
        textOpts: iC,
        confirm: JC ? {
          text: "general:getItNow",
          onClick: () => {
            gC(), jC()
          }
        } : {
          text: "general:ok",
          onClick: gC
        },
        cancel: JC ? {
          text: "general:cancel",
          onClick: gC
        } : void 0,
        children: (0, XC.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, XC.jsx)(EC.e, {
            Pc: FC,
            Wc: zC
          })
        })
      })
    }
    var rC = zC(39703),
      AC = zC(5466);

    function oC(CC, FC) {
      const zC = (0, NC.j)(CC, FC);
      return void 0 === (null === zC || void 0 === zC ? void 0 : zC.colourGroup) ? null : `${zC.cosmeticPack}_${CC}_${zC.colourGroup}`
    }

    function CF(CC, FC) {
      const zC = new Set,
        IC = new Set,
        wC = new Set;
      for (const cC of Object.keys(NC.d[CC])) {
        const gC = oC(CC, cC);
        null !== gC && ((0, AC.z)(CC, cC, FC) ? (IC.add(gC), (0, AC.F)((0, NC.j)(CC, cC).cosmeticPack, FC) || wC.add(gC)) : zC.add(gC))
      }
      for (const cC of zC) IC.has(cC) && wC.add(cC);
      return wC
    }

    function FF(CC, FC, zC) {
      var IC;
      const wC = (0, NC.j)(CC, FC);
      if (void 0 === (null === wC || void 0 === wC ? void 0 : wC.colourGroup)) return null;
      const cC = null === (IC = aC.b[wC.cosmeticPack].colourGroups) || void 0 === IC ? void 0 : IC[wC.colourGroup];
      return !0 !== (null === cC || void 0 === cC ? void 0 : cC.showSwatchSelector) || zC.has(oC(CC, FC)) ? null : cC
    }

    function zF(CC, FC, zC) {
      return FF(CC, FC, CF(CC, zC))
    }

    function IF(CC, FC, zC, IC) {
      return !(0, AC.z)(CC, FC, zC) || IC && null !== (0, AC.o)(CC, FC, zC)
    }

    function wF(CC, FC, zC, IC) {
      const wC = CF(CC, FC),
        cC = [],
        gC = Object.keys(NC.d[CC]).sort(((FC, zC) => {
          var IC, wC, cC, gC;
          return (null !== (IC = null === (wC = (0, NC.j)(CC, FC)) || void 0 === wC ? void 0 : wC.clientIdx) && void 0 !== IC ? IC : 0) - (null !== (cC = null === (gC = (0, NC.j)(CC, zC)) || void 0 === gC ? void 0 : gC.clientIdx) && void 0 !== cC ? cC : 0)
        }));
      for (const kC of gC) {
        var yC;
        if (!IF(CC, kC, FC, zC)) continue;
        const gC = FF(CC, kC, wC),
          GC = (0, NC.g)(kC);
        if (null === gC || !GC) {
          cC.push({
            Wc: kC,
            hasColours: !1
          });
          continue
        }
        const vC = (0, aC.i)(gC.colours),
          pC = null !== (yC = IC[oC(CC, kC)]) && void 0 !== yC ? yC : vC;
        (null === (0, NC.j)(CC, `${CC}_${GC[0]}_${pC}`) ? vC : pC).toString() === GC[1].toString() && cC.push({
          Wc: kC,
          hasColours: !0
        })
      }
      return cC
    }
    var cF = zC(40029),
      gF = zC(3824),
      yF = zC(5884),
      kF = zC(1889);

    function GF(CC) {
      let {
        emotes: FC,
        equippedEmoteIds: zC,
        ownedPacks: IC,
        onUpdateLoadout: wC,
        onEmoteSelected: cC,
        onEquipPreviewSkin: gC
      } = CC;
      const {
        t: yC
      } = (0, MC.D)(), vC = new Set(zC), pC = zC.length >= GC.m;

      function nC(CC) {
        vC.has(CC) ? wC(zC.filter((FC => FC !== CC))) : pC || wC([...zC, CC])
      }
      return (0, XC.jsxs)(XC.Fragment, {
        children: [!1, (0, XC.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, XC.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: yC("emotes:equippedCount", {
              count: zC.length,
              max: GC.m
            })
          }), (0, XC.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: yC("emotes:loadoutHint")
          })]
        }), (0, XC.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: FC.map((CC => {
            var FC, wC;
            let {
              Wc: gC
            } = CC;
            const GC = gC,
              vC = zC.indexOf(GC),
              MC = -1 !== vC,
              NC = (0, AC.z)("emote", GC, IC),
              iC = NC || !MC && pC;
            return (0, XC.jsxs)("div", {
              className: kC()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: MC
              }),
              "data-click-sound": "on",
              onClick: () => {
                cC(GC)
              },
              children: [(0, XC.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, XC.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,yF.g)("emote",GC)})`
                  },
                  "aria-hidden": !0
                }), (0, XC.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (FC = null === (wC = (0, gF.h)(GC)) || void 0 === wC ? void 0 : wC.displayName) && void 0 !== FC ? FC : GC
                })]
              }), (0, XC.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [MC && (0, XC.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: vC + 1
                }), NC && (0, XC.jsx)(bC.d, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, XC.jsx)(kF.g, {
                  tooltipInner: (0, XC.jsx)(XC.Fragment, {
                    children: yC(MC ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, XC.jsx)("div", {
                    className: kC()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: iC,
                      EmoteCustomPartToggleEquipped: MC
                    }),
                    "data-click-sound": iC ? "off" : "on",
                    onClick: CC => {
                      CC.stopPropagation(), iC || nC(GC)
                    },
                    children: (0, XC.jsx)(bC.d, {
                      name: MC ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, GC)
          }))
        })]
      })
    }
    var vF = zC(1644);

    function pF(CC) {
      var FC;
      let {
        Pc: zC,
        Wc: IC,
        colourGroup: wC,
        onPickColour: cC
      } = CC;
      const gC = null === (FC = (0, NC.g)(IC)) || void 0 === FC ? void 0 : FC[1].toString(),
        yC = wC.colours.map(((CC, FC) => ({
          colour: CC,
          index: FC
        }))).sort(((CC, FC) => CC.colour.order - FC.colour.order));
      return (0, XC.jsxs)(vF.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, XC.jsx)(bC.d, {
          className: "CharCustomisationPiecePanelIcon",
          name: nC.Q[zC]
        }), (0, XC.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: yC.map((CC => {
            let {
              colour: FC,
              index: zC
            } = CC;
            return (0, XC.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${zC+1}`,
              className: kC()("CosmeticColorOption", {
                CosmeticColorOptionSelected: gC === zC.toString()
              }),
              style: {
                backgroundColor: `rgb(${FC.rbg.join(",")})`
              },
              onClick: () => {
                cC(zC)
              }
            }, FC.rbg.join())
          }))
        })]
      })
    }
    var nF = zC(46022),
      MF = zC(7639);

    function NF(CC) {
      let {
        name: FC
      } = CC;
      const {
        t: zC
      } = (0, MC.D)(), {
        clientEscMenuOptions: IC
      } = (0, WC.q)(["clientEscMenuOptions"]), wC = IC.ownCosmeticsInFirstPerson;
      return (0, XC.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [zC("general:showInFirstPerson"), (0, XC.jsx)(MF.c, {
          checked: (0, nF.h)(wC, FC),
          onChange: CC => {
            WC.b.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...wC,
                [FC]: CC.target.checked
              }
            })
          }
        })]
      })
    }
    var iF = zC(5818),
      tF = zC(4947);
    const JF = {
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

    function fF(CC) {
      let {
        get: {
          kind: FC,
          pack: zC
        }
      } = CC;
      const {
        t: IC
      } = (0, MC.D)();
      return (0, XC.jsxs)(SC.U, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, iF.i)(zC, "triedOnGet")
        },
        children: [(0, XC.jsx)(bC.d, {
          name: "store"
        }), "characters" === FC ? IC("homePage:getPack", {
          name: (0, tF.j)(zC)
        }) : IC(JF[FC])]
      })
    }
    var UF = zC(5475);

    function SF(CC, FC) {
      return Object.entries(FC).some((FC => {
        let [zC, IC] = FC;
        return (0, UF.g)(CC, zC, IC)
      }))
    }

    function PF(CC) {
      let {
        locked: FC,
        children: zC
      } = CC;
      return FC ? (0, XC.jsx)(WF, {
        children: zC
      }) : zC
    }

    function WF(CC) {
      var FC;
      let {
        children: zC
      } = CC;
      const {
        t: IC
      } = (0, MC.D)(), {
        userContext: wC
      } = (0, cC.d)(), gC = null !== (FC = wC.dailyDrop) && void 0 !== FC && FC.hidden ? IC("dailyDrop:lockedFromHidden") : IC("dailyDrop:lockedFrom");
      return (0, XC.jsx)(kF.g, {
        tooltipInner: (0, XC.jsx)(XC.Fragment, {
          children: gC
        }),
        children: zC
      })
    }
    var VF = zC(40020);
    const aF = (0, IC.memo)((function(CC) {
      var FC, zC, yC, DC, uC, qC;
      let {
        sections: dC,
        jump: hC,
        onSectionShown: TC
      } = CC;
      const {
        t: LC
      } = (0, MC.D)(), {
        userContext: lC,
        isUserContextUpdating: eC
      } = (0, cC.d)(), KC = (0, wC.e)(), {
        gameState: CF
      } = (0, WC.q)(["gameState"]), FF = (0, VF.k)(lC), [IF, gF] = (0, IC.useState)(null !== (FC = null === FF || void 0 === FF ? void 0 : FF.triedOn) && void 0 !== FC ? FC : {}), [yF, kF] = (0, IC.useState)(null !== (zC = null === FF || void 0 === FF ? void 0 : FF.colourIdx) && void 0 !== zC ? zC : {}), [vF, MF] = (0, IC.useState)(null !== (yC = null === FF || void 0 === FF ? void 0 : FF.clicked) && void 0 !== yC ? yC : null), {
        previewEmote: iF,
        triggerEmote: tF
      } = (0, fC.e)(), JF = (0, IC.useRef)(GC.r.reduce(((CC, FC) => (CC[FC] = (0, tC.c)(FC), CC)), {})), WF = (0, IC.useRef)(!1), aF = (0, IC.useRef)(null), {
        listRef: HF,
        listProps: RF,
        isSectionDrawn: OF,
        sectionRef: bF,
        scrollTop: xF
      } = (0, cF.g)(dC, hC, TC, null !== (DC = null === FF || void 0 === FF ? void 0 : FF.scrollTop) && void 0 !== DC ? DC : null);
      (0, VF.o)(lC, {
        triedOn: IF,
        clicked: vF,
        colourIdx: yF
      }, xF);
      const [ZF, EF] = (0, IC.useState)(!1), QF = (0, IC.useRef)(null), DF = (0, IC.useRef)(null);

      function uF() {
        null !== QF.current && (clearTimeout(QF.current), QF.current = null);
        const CC = DF.current;
        null !== CC && (DF.current = null, (0, rC.b)(lC, [
          ["emote", CC]
        ]))
      }

      function qF(CC, FC, zC) {
        var IC;
        JF.current = {
          ...JF.current,
          [CC]: FC
        }, KC(), zC && (0, rC.b)(lC, [
          [CC, FC]
        ]);
        const wC = (0, NC.g)(FC),
          cC = oC(CC, FC);
        wC && null !== cC && kF((CC => ({
          ...CC,
          [cC]: parseInt(wC[1])
        }))), null !== (IC = aF.current) && void 0 !== IC && IC.isReady() && aF.current.updateCosmetic(CC, FC)
      }

      function dF(CC) {
        (0, JC.h)(CC, IF) ? gF({}): gF({
          ...CC
        })
      }

      function hF(CC) {
        gF((FC => {
          const zC = {
            ...FC
          };
          return delete zC[CC], zC
        }))
      }

      function TF(CC) {
        Object.keys(IF).length > 0 && gF({});
        const FC = (0, AC.m)(CC, JF.current, BF, mF);
        for (const [zC, IC] of FC) qF(zC, IC, !1);
        FC.length > 0 && (0, rC.b)(lC, FC)
      }(0, UC.e)("cosmeticsUpdated", (CC => {
        let FC = !1;
        for (const {
            local: zC,
            Pc: IC,
            Wc: wC
          }
          of CC) {
          if (!zC) return;
          FC = !0, WF.current || qF(IC, wC, !1), KC()
        }
        FC && (WF.current = !0)
      })), (0, IC.useEffect)((() => {
        if (!eC) {
          for (const [CC, FC] of Object.entries(lC.getPlayerCosmetics())) qF(CC, FC, !1);
          KC()
        }
      }), [eC]), (0, IC.useEffect)((() => () => {
        uF()
      }), []);
      const BF = lC.getOwnedCosmeticPacks(),
        XF = (0, UF.e)(lC.dailyDrop, BF),
        mF = (CC, FC) => (0, UF.g)(XF, CC, FC),
        LF = (CC, FC) => (0, AC.z)(CC, FC, BF) || mF(CC, FC),
        lF = (0, ZC.usePurchasesAllowed)(),
        eF = (0, IC.useMemo)((() => {
          const CC = new Map;
          for (const FC of dC) "characters" !== FC && CC.set(FC, wF(FC, BF, lF, yF));
          return CC
        }), [dC, BF, lF, yF]),
        sF = lC.getPlayerRanks(),
        jF = lC === gC.NULL_USER_CONTEXT ? "" : lC.getPlayerName(),
        KF = null !== (uC = null !== (qC = IF.nameColour) && void 0 !== qC ? qC : lC.getPlayerCosmetics().nameColour) && void 0 !== uC ? uC : vC.c,
        YF = (0, IC.useMemo)((() => ({
          name: jF,
          ranks: sF,
          nameColour: KF
        })), [jF, sF, KF]),
        rF = Object.entries(iC.c).filter((CC => {
          let [FC, zC] = CC;
          const IC = aC.b[zC.cosmeticPack],
            wC = (0, HC.G)(zC.cosmetics, BF) || (0, AC.H)(zC.cosmetics, BF),
            cC = void 0 !== (0, AC.f)(FC);
          return !!(IC.clientSelectable || cC || wC) && !((IC.purchasable || cC) && !wC && !lF)
        })),
        AF = "piece" === (null === vF || void 0 === vF ? void 0 : vF.kind) ? vF : null,
        oF = null !== AF && IF[AF.Pc] === AF.Wc,
        Cz = null !== AF && !oF && JF.current[AF.Pc] === AF.Wc,
        Fz = null === AF ? null : zF(AF.Pc, AF.Wc, BF),
        zz = (oF || Cz) && null !== Fz ? AF : null,
        Iz = lF && null !== vF ? (0, AC.g)(vF, BF) : null;

      function wz(CC, FC) {
        let {
          Pc: zC,
          Wc: IC
        } = CC;
        const wC = `${zC}_${(0,NC.g)(IC)[0]}_${FC}`;
        kF((CC => ({
          ...CC,
          [oC(zC, IC)]: FC
        }))), MF({
          kind: "piece",
          Pc: zC,
          Wc: wC
        }), LF(zC, wC) ? gF((CC => ({
          ...CC,
          [zC]: wC
        }))) : (IF[zC] && hF(zC), qF(zC, wC, !0))
      }

      function cz(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const IC = FC === JF.current[CC],
          wC = IF[CC] === FC,
          cC = (0, AC.z)(CC, FC, BF),
          gC = !cC && (0, UF.g)(XF, CC, FC),
          yC = cC || gC,
          GC = yC || IC ? [] : sC(CC, FC, sF),
          vC = 0 === GC.length;
        return (0, XC.jsx)(PF, {
          locked: gC,
          children: (0, XC.jsxs)("div", {
            "data-pad-focusable": !0,
            className: kC()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: IC && !wC,
              TryingOnCharCustomPartWrapper: wC,
              DisabledCharCustomPartWrapper: !vC,
              CharCustomPartWrapperProfileEffect: "profileEffect" === CC
            }),
            onClick: () => {
              if (!vC) return zC = {
                Pc: CC,
                Wc: FC,
                missingRanks: GC,
                playerRanks: sF,
                canBuy: lF
              }, void BC.NotificationProvider.showCustomPopup({
                body: CC => (0, XC.jsx)(YC, {
                  ...zC,
                  closePopup: CC
                }),
                disableExitButton: !0
              });
              var zC;
              if (MF({
                  kind: "piece",
                  Pc: CC,
                  Wc: FC
                }), yC) gF((zC => {
                if (zC[CC] === FC) {
                  const FC = {
                    ...zC
                  };
                  return delete FC[CC], FC
                }
                return {
                  ...zC,
                  [CC]: FC
                }
              }));
              else {
                var IC;
                if (IF[CC] && hF(CC), FC === JF.current[CC]) return;
                (ZF || null !== (IC = aF.current) && void 0 !== IC && IC.isReady()) && qF(CC, FC, !0)
              }
            },
            children: ["profileEffect" === CC && (0, XC.jsx)(RC.d, {
              profileEffect: FC,
              name: lC.getPlayerName(),
              cosmetics: lC.getPlayerCosmetics()
            }), "profileEffect" !== CC && (0, XC.jsx)(EC.e, {
              Pc: CC,
              Wc: FC
            }), yC && (0, XC.jsx)(bC.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), zC && (0, XC.jsx)(bC.d, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, FC)
      }

      function gz(CC) {
        return (0, XC.jsxs)(XC.Fragment, {
          children: [("cape" === CC || "nameColour" === CC) && !(0, pC.b)(sF) && (0, XC.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, XC.jsx)(PC.j, {}), LC((0, PC.w)(Date.now()).unlockWithKey), lF && (0, XC.jsx)(SC.q, {
              onClick: () => {
                jC()
              },
              children: LC("general:getItNow")
            })]
          }), "characters" === CC && (0, XC.jsxs)(XC.Fragment, {
            children: [!1, (0, XC.jsx)(mC, {
              wornOutfit: (0, JC.o)(JF.current),
              onApply: CC => {
                TF(CC)
              }
            }), (0, XC.jsx)("div", {
              className: "CharacterPresetsGrid",
              children: rF.map((CC => {
                let [FC, zC] = CC;
                const {
                  cosmetics: IC
                } = zC, wC = (0, iC.d)(zC), cC = (0, AC.D)(IC, BF), gC = !cC && SF(XF, IC), yC = cC || gC, GC = (0, JC.h)(wC, IF), vC = !GC && (0, JC.h)(IC, JF.current);
                return (0, XC.jsx)(PF, {
                  locked: gC,
                  children: (0, XC.jsxs)("div", {
                    "data-pad-focusable": !0,
                    className: kC()("CharacterPresetCard", {
                      CharacterPresetCardActive: vC,
                      CharacterPresetCardTryingOn: GC
                    }),
                    onClick: () => {
                      MF({
                        kind: "characters",
                        setName: FC
                      }), yC && !(0, AC.H)(IC, BF) ? dF(wC) : TF(wC)
                    },
                    children: [(0, XC.jsx)("div", {
                      className: "CharacterPresetCardPreview",
                      style: {
                        backgroundImage: `url(${(0,OC.i)(FC)})`
                      }
                    }), yC && (0, XC.jsx)(bC.d, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    })]
                  })
                }, FC)
              }))
            }), rF.map((CC => {
              let [FC, {
                cosmetics: zC
              }] = CC;
              return (0, AC.H)(zC, BF) && (0, XC.jsx)("div", {
                className: "CharCustomisationSectionItems",
                children: (0, AC.e)(zC).map((CC => {
                  let [FC, zC] = CC;
                  return cz(FC, zC)
                }))
              }, FC)
            }))]
          }), "emote" === CC && (0, XC.jsx)(GF, {
            emotes: eF.get("emote"),
            equippedEmoteIds: (0, AC.s)(JF.current.emote, BF, mF),
            ownedPacks: BF,
            onUpdateLoadout: CC => {
              const FC = (0, tC.j)(CC);
              var zC;
              JF.current = {
                ...JF.current,
                emote: FC
              }, lC.setPlayerCosmetics("emote", FC), KC(), zC = FC, DF.current = zC, null !== QF.current && clearTimeout(QF.current), QF.current = setTimeout(uF, 350)
            },
            onEmoteSelected: CC => {
              tF(CC), MF({
                kind: "piece",
                Pc: "emote",
                Wc: CC
              })
            },
            onEquipPreviewSkin: () => {
              xC(qF, KC)
            }
          }), "characters" !== CC && "emote" !== CC && (FC = CC, (0, XC.jsxs)(XC.Fragment, {
            children: [!1, (0, XC.jsx)("div", {
              className: kC()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === FC
              }),
              children: eF.get(FC).map((CC => {
                let {
                  Wc: zC,
                  hasColours: IC
                } = CC;
                return cz(FC, zC, IC)
              }))
            })]
          }))]
        });
        var FC
      }
      return (0, XC.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, XC.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, XC.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [ZF && (0, XC.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, XC.jsx)(QC.c, {
                cosmetics: {
                  ...JF.current,
                  ...IF
                }
              })
            }), !ZF && (0, XC.jsx)(VC.CharacterPreview, {
              ref: aF,
              forcedCosmetics: IF,
              Wk: iF.id,
              emotePlaySeq: iF.seq,
              nametag: YF,
              OF: !0,
              loadingOutfit: lC.getPlayerCosmetics(),
              onReady: () => {
                for (const CC of GC.r) qF(CC, JF.current[CC], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                EF(!0)
              }
            }), null !== zz && (0, XC.jsx)(pF, {
              Pc: zz.Pc,
              Wc: zz.Wc,
              colourGroup: Fz,
              onPickColour: CC => {
                wz(zz, CC)
              }
            }), null !== Iz && (0, XC.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, XC.jsx)(fF, {
                get: Iz
              })
            })]
          }), (0, XC.jsx)("div", {
            ref: HF,
            className: "CharCustomisPartSelectorWrapper",
            ...RF,
            children: dC.map((CC => {
              const FC = (0, nF.d)(CC, JF.current);
              return (0, XC.jsxs)("section", {
                ref: bF(CC),
                className: kC()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !OF(CC)
                }),
                children: [(0, XC.jsxs)("h3", {
                  className: kC()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== FC
                  }),
                  children: [(0, XC.jsx)(bC.d, {
                    name: nC.Q[CC]
                  }), LC(nC.R[CC]), null !== FC && (0, XC.jsx)(NF, {
                    name: FC
                  })]
                }), OF(CC) && gz(CC)]
              }, CC)
            }))
          })]
        })
      })
    }))
  },
  39703: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      f: () => gC
    });
    var IC = zC(2744),
      wC = zC(2052);
    const cC = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(CC, FC) {
        CC !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = CC;
        for (const [IC, wC] of FC) this.pending.set(IC, wC);
        if (null !== this.timer) return;
        const zC = this.lastSentAt + 1100 - Date.now();
        zC <= 0 ? this.send(CC) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), zC), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(CC) {
        const FC = Array.from(this.pending, (CC => {
          let [FC, zC] = CC;
          return {
            Pc: FC,
            Wc: zC
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const zC = ++this.sends;
        for (const {
            Pc: wC
          }
          of FC) this.latestSend.set(wC, zC);
        const IC = CC => {
            for (const {
                Pc: IC
              }
              of FC) this.latestSend.get(IC) === zC && (CC ? this.unsaved.delete(IC) : this.unsaved.set(IC, zC))
          },
          cC = this.heldWaiters;
        this.heldWaiters = [];
        const gC = wC.d.updateCosmetics(CC, FC).then((() => (IC(!0), !0)), (CC => (console.error("Failed to update cosmetics", CC), IC(!1), !1))),
          yC = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([yC, gC]).then((CC => {
          let [FC, zC] = CC;
          return this.sendsInFlight--, FC && zC
        })), this.inFlight.then((CC => {
          for (const FC of cC) FC(CC)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(CC) {
        return [...this.unsaved.values()].some((FC => FC > CC))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((CC => {
          this.heldWaiters.push(CC)
        }))
      }
    };

    function gC() {
      const CC = cC.sendCount;
      return {
        whenSaved: async () => {
          const FC = await cC.whenSaved();
          return cC.failedSince(CC) ? "failed" : FC ? "saved" : "unsaved"
        }
      }
    }

    function yC(CC, FC) {
      for (const [zC, IC] of FC) CC.setPlayerCosmetics(zC, IC);
      if (null === IC.gameBridge.latest("connectedGame").websocketUrl) cC.save(CC, FC);
      else
        for (const [zC, wC] of FC) IC.gameBridge.send("updateMyCosmetic", {
          Pc: zC,
          Wc: wC
        })
    }
  },
  40020: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => fC,
      e: () => MC,
      h: () => JC,
      k: () => UC,
      o: () => PC
    });
    var IC = zC(81),
      wC = zC(481),
      cC = zC(29),
      gC = zC(1435),
      yC = zC(5466),
      kC = zC(5475),
      GC = zC(37);
    let vC = null;

    function pC(CC, FC) {
      const zC = (0, gC.k)(CC, wC.v.CUSTOMISATION) && (0, gC.x)(CC) !== wC.v.CUSTOMISATION;
      vC = zC ? FC : null
    }

    function nC(CC) {
      null === vC || (0, gC.k)(CC, wC.v.CUSTOMISATION) || (vC = null)
    }

    function MC() {
      vC = null
    }

    function NC(CC) {
      const FC = CC.getOwnedCosmeticPacks(),
        zC = (0, kC.e)(CC.dailyDrop, FC);
      return (CC, IC) => (0, yC.z)(CC, IC, FC) || (0, kC.g)(zC, CC, IC)
    }

    function iC(CC, FC) {
      const zC = {};
      for (const IC of Object.keys(CC)) {
        const wC = CC[IC];
        void 0 !== wC && FC(IC, wC) && (zC[IC] = wC)
      }
      return zC
    }

    function tC(CC, FC, zC, IC, wC) {
      const cC = {},
        gC = {};
      let yC = !1,
        kC = !1;
      for (const vC of Object.keys(CC)) {
        const GC = CC[vC];
        if (void 0 === GC || zC[vC] !== IC[vC]) continue;
        const pC = wC(vC, GC);
        FC[vC] !== GC || pC ? (cC[vC] = GC, gC[vC] = pC, yC ||= pC) : kC = !0
      }
      if (!yC) return {};
      if (!kC) return cC;
      const GC = {};
      for (const vC of Object.keys(cC)) gC[vC] && (GC[vC] = cC[vC]);
      return GC
    }

    function JC(CC, FC) {
      return null === vC || (0, gC.x)(CC) !== wC.v.CUSTOMISATION || vC.account !== FC ? null : vC
    }

    function fC(CC) {
      const FC = JC(cC.b.get("menuStack"), CC.whamm);
      if (null === FC) return null;
      const zC = tC(FC.triedOn, FC.lockedThen, FC.worn, CC.getPlayerCosmetics(), NC(CC));
      return {
        ...FC,
        triedOn: zC
      }
    }

    function UC(CC) {
      (0, IC.useEffect)((() => {
        MC()
      }), []);
      const [FC] = (0, IC.useState)((() => fC(CC)));
      return FC
    }

    function SC(CC, FC, zC, IC) {
      return {
        ...FC,
        account: CC.whamm,
        scrollTop: zC,
        worn: {
          ...CC.getPlayerCosmetics()
        },
        lockedThen: iC(FC.triedOn, IC)
      }
    }

    function PC(CC, FC, zC) {
      const wC = (0, IC.useRef)({
        userContext: CC,
        state: FC,
        scrollTop: zC
      });
      wC.current = {
        userContext: CC,
        state: FC,
        scrollTop: zC
      }, (0, IC.useEffect)((() => () => {
        const CC = wC.current;
        pC(cC.b.get("menuStack"), SC(CC.userContext, CC.state, CC.scrollTop(), NC(CC.userContext)))
      }), [])
    }
    GC.k.subscribe("appManagerUpdated|menuStack", (CC => {
      nC(CC)
    }))
  },
  40029: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      g: () => GC
    });
    var IC = zC(81);
    const wC = 48,
      cC = 2,
      gC = 30,
      yC = CSS.supports("content-visibility", "auto");

    function kC(CC, FC) {
      return 0 !== FC.seq && CC.includes(FC.tab) ? FC.tab : CC[0]
    }

    function GC(CC, FC, zC) {
      let GC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const vC = (0, IC.useRef)(null),
        pC = (0, IC.useRef)(null !== GC && void 0 !== GC ? GC : 0),
        nC = (0, IC.useRef)(GC),
        MC = (0, IC.useRef)(new Map),
        NC = (0, IC.useRef)(null),
        iC = (0, IC.useRef)(null),
        [tC, JC] = (0, IC.useState)(new Set);

      function fC() {
        null !== iC.current && (cancelAnimationFrame(iC.current), iC.current = null)
      }

      function UC(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : gC;
        const yC = vC.current,
          kC = yC.scrollTop,
          GC = CC();
        yC.scrollTop = GC, pC.current = FC ? GC : yC.scrollTop;
        const nC = yC.scrollTop === kC ? IC + 1 : 0;
        if (wC <= 1 || nC > cC && (!FC || Math.abs(yC.scrollTop - GC) < 1)) return iC.current = null, void zC();
        iC.current = requestAnimationFrame((() => {
          UC(CC, FC, zC, nC, wC - 1)
        }))
      }

      function SC() {
        if (null !== iC.current) return;
        const FC = vC.current;
        pC.current = FC.scrollTop;
        const IC = FC.getBoundingClientRect().top,
          cC = FC.scrollTop + FC.clientHeight >= FC.scrollHeight - 2;
        let gC = CC[0];
        for (const zC of CC) {
          const CC = MC.current.get(zC);
          CC && (cC || CC.getBoundingClientRect().top <= IC + wC) && (gC = zC)
        }
        gC !== NC.current && (NC.current = gC, zC(gC))
      }
      return (0, IC.useEffect)((() => {
        if (yC) return;
        const CC = new Map;
        for (const [zC, IC] of MC.current) CC.set(IC, zC);
        const FC = new IntersectionObserver((FC => {
          const zC = FC.filter((CC => CC.isIntersecting));
          zC.length > 0 && JC((FC => {
            const IC = new Set(FC);
            for (const wC of zC) IC.add(CC.get(wC.target));
            return IC
          }))
        }), {
          root: vC.current,
          rootMargin: "100% 0px"
        });
        for (const zC of CC.keys()) FC.observe(zC);
        return () => {
          FC.disconnect()
        }
      }), [CC]), (0, IC.useLayoutEffect)((() => {
        const IC = nC.current;
        if (nC.current = null, null !== IC) return UC((() => IC), !0, SC), fC;
        const wC = 0 === FC.seq || CC.includes(FC.tab) || null === NC.current ? kC(CC, FC) : NC.current;
        NC.current = wC, zC(wC);
        const cC = MC.current.get(FC.tab);
        if (0 !== FC.seq && cC) {
          const CC = vC.current;
          UC((() => CC.scrollTop + cC.getBoundingClientRect().top - CC.getBoundingClientRect().top), !1, (() => {}))
        }
        return fC
      }), [FC]), {
        listRef: vC,
        scrollTop: () => pC.current,
        listProps: {
          onScroll: SC,
          onWheel: fC,
          onTouchStart: fC,
          onPointerDown: fC,
          onKeyDown: fC
        },
        isSectionDrawn: CC => yC || tC.has(CC),
        sectionRef: CC => FC => {
          FC ? MC.current.set(CC, FC) : MC.current.delete(CC)
        }
      }
    }
  },
  40106: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC,
      i: () => kC,
      j: () => yC
    });
    var IC = zC(156);
    const wC = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let cC = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gC = wC;
    new Map, new Map, new Map;

    function yC(CC) {
      var FC;
      return null !== (FC = (0, IC.b)(cC, CC)) && void 0 !== FC ? FC : null
    }

    function kC(CC) {
      var FC;
      return null !== (FC = (0, IC.b)(gC, CC)) && void 0 !== FC ? FC : null
    }

    function GC(CC, FC) {
      const zC = CC[FC];
      return void 0 === zC || null === ("pet" === FC ? yC(zC) : kC(zC)) ? null : zC
    }
  },
  46022: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      h: () => gC
    });
    var IC = zC(156),
      wC = zC(40106);

    function cC(CC, FC) {
      return "pet" === CC || "aura" === CC ? (0, wC.e)(FC, CC) : null
    }

    function gC(CC, FC) {
      var zC, cC, gC;
      return null !== (zC = null !== (cC = (0, IC.b)(CC, FC)) && void 0 !== cC ? cC : null === (gC = (0, wC.i)(FC)) || void 0 === gC ? void 0 : gC.ownInFirstPerson) && void 0 !== zC && zC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);