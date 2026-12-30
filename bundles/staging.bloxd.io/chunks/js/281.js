export const id = 281;
export const ids = [281];
export const modules = {
  55437: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      CharacterCustomisationUI: () => bE
    });
    var cD = aD(70),
      mD = aD(4711),
      kD = aD(1454),
      TD = aD(1456),
      vD = aD(1399),
      nD = aD.n(vD),
      sD = aD(727),
      ID = aD(409),
      uD = aD(398),
      yD = aD(442),
      SD = aD(1522),
      CD = aD(3777),
      FD = aD(2134),
      jD = aD(5382),
      VD = aD(7866),
      eD = aD(5771),
      bD = aD(2820),
      WD = aD(2012),
      wD = aD(4843),
      MD = aD(25),
      AD = aD(55444),
      PD = aD(2132),
      ND = aD(4111),
      GD = aD(5762),
      tD = aD(4072),
      KD = aD(1911);
    aD(3814), aD(40156), aD(5775);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    aD(6023);
    var HD = aD(2852),
      QD = aD(5808),
      rD = aD(3769),
      qD = aD(3388),
      BD = aD(2062),
      JD = aD(2255);
    class RD {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(DD) {
        null !== DD && DD !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = DD)
      }
      isFor(DD) {
        return null === this.accountId || this.accountId === DD
      }
      overlay(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return DD.map(((DD, aD) => {
          var cD, mD;
          return null !== (cD = null !== (mD = this.slots.get(aD)) && void 0 !== mD ? mD : ED.get(aD)) && void 0 !== cD ? cD : DD
        }))
      }
    }
    class XD extends qD.e {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new RD;
        super("saved outfits", (async ED => {
          const aD = DD.isFor(ED.whamm),
            cD = new Map(DD.slots),
            mD = await BD.b.getSavedOutfits(ED);
          return aD ? DD.overlay(mD, cD) : mD
        })), this.unsaved = DD, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(DD, ED) {
        var aD, cD;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(DD)) || this.unsaved.before.set(DD, null !== (aD = null === (cD = this.getState().data) || void 0 === cD ? void 0 : cD[DD]) && void 0 !== aD ? aD : {});
        this.unsaved.slots.set(DD, ED), this.update((aD => aD.map(((aD, cD) => cD === DD ? ED : aD)))), this.sending || this.sendUnsaved()
      }
      clear(DD) {
        this.save(DD, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let DD = !1;
        for (; this.unsaved.slots.size > 0;) {
          const aD = new Map(this.unsaved.slots);
          let cD = this.getState().accountId;
          try {
            const DD = await TD.userContextManager.getCurrentUserContext();
            if (cD = DD.whamm, this.unsaved.moveTo(DD.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: ED,
              data: mD
            } = this.getState();
            let kD = mD;
            ED === DD.whamm && null !== kD || (kD = this.unsaved.overlay(await BD.b.getSavedOutfits(DD)), this.refresh()), await BD.b.setSavedOutfits(DD, kD), this.unsaved.isFor(DD.whamm) && kD.forEach(((DD, ED) => {
              const cD = this.unsaved.slots.get(ED);
              void 0 === cD || cD === aD.get(ED) ? this.unsaved.before.delete(ED) : this.unsaved.before.set(ED, DD)
            }))
          } catch (ED) {
            if (console.error("Failed to save outfits", ED), this.getState().accountId === cD && [...this.unsaved.slots].every((DD => {
                let [ED, cD] = DD;
                return aD.get(ED) === cD
              }))) {
              const ED = [...aD.values()].every(VD.l);
              JD.h.showMessage({
                translationKey: ED ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const cD = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((DD => DD.map(((DD, ED) => {
                var aD;
                return null !== (aD = cD.get(ED)) && void 0 !== aD ? aD : DD
              })))), DD = !0
            }
          }
          for (const [DD, ED] of aD) this.unsaved.slots.get(DD) === ED && this.unsaved.slots.delete(DD)
        }
        this.sending = !1, DD && this.refresh()
      }
    }
    const oD = new XD;
    var LD = aD(1870),
      xD = aD(1435);

    function iD(DD) {
      let {
        wornOutfit: ED,
        onApply: aD
      } = DD;
      const {
        t: mD
      } = (0, SD.H)(), {
        accountId: TD,
        data: vD
      } = (0, qD.i)(oD, !1), {
        userContext: sD
      } = (0, kD.d)();

      function ID(DD) {
        var aD;
        (0, VD.d)(null !== (aD = oD.getState().data) && void 0 !== aD ? aD : [], ED, DD) ? JD.h.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): oD.save(DD, ED)
      }
      return (0, cD.useEffect)((() => {
        oD.ensureLoaded()
      }), []), null === vD || TD !== sD.whamm ? null : (0, xD.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, xD.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: mD("homePage:myOutfits")
        }), (0, xD.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: vD.map(((DD, cD) => {
            const kD = (0, VD.l)(DD);
            return (0, xD.jsxs)("div", {
              className: nD()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !kD
              }),
              children: [(0, xD.jsxs)("div", {
                ...(0, WD.cb)(),
                role: kD ? "button" : "link",
                "data-pad-focusable": !0,
                className: nD()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: kD,
                  CharacterPresetCardActive: !kD && (0, VD.g)(DD, ED)
                }),
                onClick: () => {
                  kD ? ID(cD) : aD(DD)
                },
                children: [kD && (0, xD.jsxs)(xD.Fragment, {
                  children: [(0, xD.jsx)(KD.e, {
                    name: "plus"
                  }), mD("homePage:saveOutfit")]
                }), !kD && (0, xD.jsxs)(xD.Fragment, {
                  children: [(0, xD.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, xD.jsx)(rD.e, {
                      cosmetics: DD
                    })
                  }), (0, xD.jsx)(WD.Y, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, VD.g)(ED, DD) || ID(cD)
                    },
                    children: mD("general:save")
                  })]
                })]
              }), !kD && (0, xD.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": mD("general:delete"),
                title: mD("general:delete"),
                onClick: () => {
                  !async function(DD, ED) {
                    const aD = await LD.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: cD,
                        data: mD
                      } = oD.getState();
                    !0 === aD && cD === TD && null !== mD && (0, VD.j)(mD[DD], ED) && oD.clear(DD)
                  }(cD, DD)
                },
                children: (0, xD.jsx)(KD.e, {
                  name: "trash-can"
                })
              })]
            }, cD)
          }))
        })]
      })
    }
    var zD = aD(148),
      fD = aD(1877),
      lD = aD(4070);

    function hD() {
      (0, lD.s)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function YD(DD) {
      let {
        La: ED,
        xa: aD,
        missingRanks: cD,
        playerRanks: mD,
        canBuy: kD,
        closePopup: TD
      } = DD;
      const {
        t: vD
      } = (0, SD.H)(), nD = (0, wD.s)(Date.now()), sD = uD.p.find((DD => mD.includes(DD.rank))), yD = vD((void 0 === sD ? nD : (0, wD.m)(sD.id)).nameKey), {
        title: CD,
        subtitle: FD,
        textOpts: jD,
        soldRankUnlocks: VD
      } = function(DD, ED, aD, cD) {
        const mD = DD.find((DD => !(0, uD.g)(uD.p, DD)));
        if (void 0 === mD) return {
          title: aD.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === mD) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: cD
            }
          },
          soldRankUnlocks: !1
        };
        const kD = {
          rank: ID.n[mD].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: ED.some(ID.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: kD,
            subtitle: {
              ...kD,
              tierRank: cD
            }
          },
          soldRankUnlocks: !1
        }
      }(cD, mD, nD, yD), eD = kD && VD;
      return (0, xD.jsx)(fD.k, {
        className: "RankLockedCosmeticPopup",
        title: CD,
        subtitle: FD,
        textOpts: jD,
        confirm: eD ? {
          text: "general:getItNow",
          onClick: () => {
            TD(), hD()
          }
        } : {
          text: "general:ok",
          onClick: TD
        },
        cancel: eD ? {
          text: "general:cancel",
          onClick: TD
        } : void 0,
        children: (0, xD.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, xD.jsx)(QD.e, {
            La: ED,
            xa: aD
          })
        })
      })
    }
    var UD = aD(39753),
      pD = aD(5362);

    function gD(DD, ED) {
      const aD = (0, CD.i)(DD, ED);
      return void 0 === (null === aD || void 0 === aD ? void 0 : aD.colourGroup) ? null : `${aD.cosmeticPack}_${DD}_${aD.colourGroup}`
    }

    function ZD(DD, ED) {
      const aD = new Set,
        cD = new Set,
        mD = new Set;
      for (const kD of Object.keys(CD.c[DD])) {
        const TD = gD(DD, kD);
        null !== TD && ((0, pD.w)(DD, kD, ED) ? (cD.add(TD), (0, pD.C)((0, CD.i)(DD, kD).cosmeticPack, ED) || mD.add(TD)) : aD.add(TD))
      }
      for (const kD of aD) cD.has(kD) && mD.add(kD);
      return mD
    }

    function OD(DD, ED, aD) {
      var cD;
      const mD = (0, CD.i)(DD, ED);
      if (void 0 === (null === mD || void 0 === mD ? void 0 : mD.colourGroup)) return null;
      const kD = null === (cD = PD.b[mD.cosmeticPack].colourGroups) || void 0 === cD ? void 0 : cD[mD.colourGroup];
      return !0 !== (null === kD || void 0 === kD ? void 0 : kD.showSwatchSelector) || aD.has(gD(DD, ED)) ? null : kD
    }

    function dD(DD, ED, aD, cD) {
      return !(0, pD.w)(DD, ED, aD) || cD && null !== (0, pD.m)(DD, ED, aD)
    }

    function DE(DD, ED, aD, cD) {
      const mD = ZD(DD, ED),
        kD = [],
        TD = Object.keys(CD.c[DD]).sort(((ED, aD) => {
          var cD, mD, kD, TD;
          return (null !== (cD = null === (mD = (0, CD.i)(DD, ED)) || void 0 === mD ? void 0 : mD.clientIdx) && void 0 !== cD ? cD : 0) - (null !== (kD = null === (TD = (0, CD.i)(DD, aD)) || void 0 === TD ? void 0 : TD.clientIdx) && void 0 !== kD ? kD : 0)
        }));
      for (const nD of TD) {
        var vD;
        if (!dD(DD, nD, ED, aD)) continue;
        const TD = OD(DD, nD, mD),
          sD = (0, CD.g)(nD);
        if (null === TD || !sD) {
          kD.push({
            xa: nD,
            hasColours: !1
          });
          continue
        }
        const ID = (0, PD.g)(TD.colours),
          uD = null !== (vD = cD[gD(DD, nD)]) && void 0 !== vD ? vD : ID;
        (null === (0, CD.i)(DD, `${DD}_${sD[0]}_${uD}`) ? ID : uD).toString() === sD[1].toString() && kD.push({
          xa: nD,
          hasColours: !0
        })
      }
      return kD
    }
    var EE = aD(40055),
      aE = aD(3786),
      cE = aD(5801),
      mE = aD(1883);

    function kE(DD) {
      let {
        emotes: ED,
        equippedEmoteIds: aD,
        ownedPacks: cD,
        onUpdateLoadout: mD,
        onEmoteSelected: kD,
        onEquipPreviewSkin: TD
      } = DD;
      const {
        t: vD
      } = (0, SD.H)(), ID = new Set(aD), uD = aD.length >= sD.n;
      return (0, xD.jsxs)(xD.Fragment, {
        children: [!1, (0, xD.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, xD.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: vD("emotes:equippedCount", {
              count: aD.length,
              max: sD.n
            })
          }), (0, xD.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: vD("emotes:loadoutHint")
          })]
        }), (0, xD.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: ED.map((DD => {
            var ED, TD;
            let {
              xa: sD
            } = DD;
            const yD = sD,
              SD = aD.indexOf(yD),
              CD = -1 !== SD,
              FD = (0, pD.w)("emote", yD, cD),
              jD = FD || !CD && uD;
            return (0, xD.jsxs)("div", {
              className: nD()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: CD
              }),
              "data-click-sound": "on",
              onClick: () => {
                kD(yD)
              },
              children: [(0, xD.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, xD.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,cE.f)("emote",yD)})`
                  },
                  "aria-hidden": !0
                }), (0, xD.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (ED = null === (TD = (0, aE.e)(yD)) || void 0 === TD ? void 0 : TD.displayName) && void 0 !== ED ? ED : yD
                })]
              }), (0, xD.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [CD && (0, xD.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: SD + 1
                }), FD && (0, xD.jsx)(KD.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, xD.jsx)(mE.d, {
                  tooltipInner: (0, xD.jsx)(xD.Fragment, {
                    children: vD(CD ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, xD.jsx)("div", {
                    className: nD()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: jD,
                      EmoteCustomPartToggleEquipped: CD
                    }),
                    "data-click-sound": jD ? "off" : "on",
                    onClick: DD => {
                      DD.stopPropagation(), jD || function(DD) {
                        ID.has(DD) ? mD(aD.filter((ED => ED !== DD))) : uD || mD([...aD, DD])
                      }(yD)
                    },
                    children: (0, xD.jsx)(KD.e, {
                      name: CD ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, yD)
          }))
        })]
      })
    }
    var TE = aD(1583);

    function vE(DD) {
      var ED;
      let {
        La: aD,
        xa: cD,
        colourGroup: mD,
        onPickColour: kD
      } = DD;
      const TD = null === (ED = (0, CD.g)(cD)) || void 0 === ED ? void 0 : ED[1].toString(),
        vD = mD.colours.map(((DD, ED) => ({
          colour: DD,
          index: ED
        }))).sort(((DD, ED) => DD.colour.order - ED.colour.order));
      return (0, xD.jsxs)(TE.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, xD.jsx)(KD.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: yD.P[aD]
        }), (0, xD.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: vD.map((DD => {
            let {
              colour: ED,
              index: aD
            } = DD;
            return (0, xD.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${aD+1}`,
              className: nD()("CosmeticColorOption", {
                CosmeticColorOptionSelected: TD === aD.toString()
              }),
              style: {
                backgroundColor: `rgb(${ED.rbg.join(",")})`
              },
              onClick: () => {
                kD(aD)
              }
            }, ED.rbg.join())
          }))
        })]
      })
    }
    var nE = aD(46161),
      sE = aD(7544);

    function IE(DD) {
      let {
        name: ED
      } = DD;
      const {
        t: aD
      } = (0, SD.H)(), {
        clientEscMenuOptions: cD
      } = (0, MD.n)(["clientEscMenuOptions"]), mD = cD.ownCosmeticsInFirstPerson;
      return (0, xD.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [aD("general:showInFirstPerson"), (0, xD.jsx)(sE.d, {
          checked: (0, nE.d)(mD, ED),
          onChange: DD => {
            MD.d.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...mD,
                [ED]: DD.target.checked
              }
            })
          }
        })]
      })
    }
    var uE = aD(5729),
      yE = aD(4800);
    const SE = {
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

    function CE(DD) {
      let {
        get: {
          kind: ED,
          pack: aD
        }
      } = DD;
      const {
        t: cD
      } = (0, SD.H)();
      return (0, xD.jsxs)(WD.O, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, uE.e)(aD, "triedOnGet")
        },
        children: [(0, xD.jsx)(KD.e, {
          name: "store"
        }), "characters" === ED ? cD("homePage:getPack", {
          name: (0, yE.k)(aD)
        }) : cD(SE[ED])]
      })
    }
    var FE = aD(5364);

    function jE(DD) {
      let {
        locked: ED,
        children: aD
      } = DD;
      return ED ? (0, xD.jsx)(VE, {
        children: aD
      }) : aD
    }

    function VE(DD) {
      var ED;
      let {
        children: aD
      } = DD;
      const {
        t: cD
      } = (0, SD.H)(), {
        userContext: mD
      } = (0, kD.d)(), TD = null !== (ED = mD.dailyDrop) && void 0 !== ED && ED.hidden ? cD("dailyDrop:lockedFromHidden") : cD("dailyDrop:lockedFrom");
      return (0, xD.jsx)(mE.d, {
        tooltipInner: (0, xD.jsx)(xD.Fragment, {
          children: TD
        }),
        children: aD
      })
    }
    var eE = aD(40050);
    const bE = (0, cD.memo)((function(DD) {
      var ED, aD, vD, qD, BD, JD;
      let {
        sections: RD,
        jump: XD,
        onSectionShown: oD
      } = DD;
      const {
        t: fD
      } = (0, SD.H)(), {
        userContext: lD,
        isUserContextUpdating: dD
      } = (0, kD.d)(), aE = (0, mD.b)(), {
        gameState: cE
      } = (0, MD.n)(["gameState"]), mE = (0, eE.m)(lD), [TE, sE] = (0, cD.useState)(null !== (ED = null === mE || void 0 === mE ? void 0 : mE.triedOn) && void 0 !== ED ? ED : {}), [uE, yE] = (0, cD.useState)(null !== (aD = null === mE || void 0 === mE ? void 0 : mE.colourIdx) && void 0 !== aD ? aD : {}), [SE, VE] = (0, cD.useState)(null !== (vD = null === mE || void 0 === mE ? void 0 : mE.clicked) && void 0 !== vD ? vD : null), {
        previewEmote: bE,
        triggerEmote: WE
      } = (0, eD.i)(), wE = (0, cD.useRef)(sD.t.reduce(((DD, ED) => (DD[ED] = (0, jD.c)(ED), DD)), {})), ME = (0, cD.useRef)(!1), AE = (0, cD.useRef)(null), {
        listRef: PE,
        listProps: NE,
        isSectionDrawn: GE,
        sectionRef: tE,
        scrollTop: KE
      } = (0, EE.h)(RD, XD, oD, null !== (qD = null === mE || void 0 === mE ? void 0 : mE.scrollTop) && void 0 !== qD ? qD : null);
      (0, eE.n)(lD, {
        triedOn: TE,
        clicked: SE,
        colourIdx: uE
      }, KE);
      const [HE, QE] = (0, cD.useState)(!1), rE = (0, cD.useRef)(null), qE = (0, cD.useRef)(null);

      function BE() {
        null !== rE.current && (clearTimeout(rE.current), rE.current = null);
        const DD = qE.current;
        null !== DD && (qE.current = null, (0, UD.d)(lD, [
          ["emote", DD]
        ]))
      }

      function JE(DD, ED, aD) {
        var cD;
        wE.current = {
          ...wE.current,
          [DD]: ED
        }, aE(), aD && (0, UD.d)(lD, [
          [DD, ED]
        ]);
        const mD = (0, CD.g)(ED),
          kD = gD(DD, ED);
        mD && null !== kD && yE((DD => ({
          ...DD,
          [kD]: parseInt(mD[1])
        }))), null !== (cD = AE.current) && void 0 !== cD && cD.isReady() && AE.current.updateCosmetic(DD, ED)
      }

      function RE(DD) {
        sE((ED => {
          const aD = {
            ...ED
          };
          return delete aD[DD], aD
        }))
      }

      function XE(DD) {
        Object.keys(TE).length > 0 && sE({});
        const ED = (0, pD.i)(DD, wE.current, oE, xE);
        for (const [aD, cD] of ED) JE(aD, cD, !1);
        ED.length > 0 && (0, UD.d)(lD, ED)
      }(0, bD.e)("cosmeticsUpdated", (DD => {
        let ED = !1;
        for (const {
            local: aD,
            La: cD,
            xa: mD
          }
          of DD) {
          if (!aD) return;
          ED = !0, ME.current || JE(cD, mD, !1), aE()
        }
        ED && (ME.current = !0)
      })), (0, cD.useEffect)((() => {
        if (!dD) {
          for (const [DD, ED] of Object.entries(lD.getPlayerCosmetics())) JE(DD, ED, !1);
          aE()
        }
      }), [dD]), (0, cD.useEffect)((() => () => {
        BE()
      }), []);
      const oE = lD.getOwnedCosmeticPacks(),
        LE = (0, FE.e)(lD.dailyDrop, oE),
        xE = (DD, ED) => (0, FE.h)(LE, DD, ED),
        iE = (0, HD.usePurchasesAllowed)(),
        zE = (0, cD.useMemo)((() => {
          const DD = new Map;
          for (const ED of RD) "characters" !== ED && DD.set(ED, DE(ED, oE, iE, uE));
          return DD
        }), [RD, oE, iE, uE]),
        fE = lD.getPlayerRanks(),
        lE = lD === TD.NULL_USER_CONTEXT ? "" : lD.getPlayerName(),
        hE = null !== (BD = null !== (JD = TE.nameColour) && void 0 !== JD ? JD : lD.getPlayerCosmetics().nameColour) && void 0 !== BD ? BD : ID.d,
        YE = (0, cD.useMemo)((() => ({
          name: lE,
          ranks: fE,
          nameColour: hE
        })), [lE, fE, hE]),
        UE = Object.entries(FD.d).filter((DD => {
          let [ED, aD] = DD;
          const cD = PD.b[aD.cosmeticPack],
            mD = (0, ND.A)(aD.cosmetics, oE) || (0, pD.F)(aD.cosmetics, oE),
            kD = void 0 !== (0, pD.e)(ED);
          return !!(cD.clientSelectable || kD || mD) && !((cD.purchasable || kD) && !mD && !iE)
        })),
        pE = "piece" === (null === SE || void 0 === SE ? void 0 : SE.kind) ? SE : null,
        gE = null !== pE && TE[pE.La] === pE.xa,
        ZE = null !== pE && !gE && wE.current[pE.La] === pE.xa,
        OE = null === pE ? null : function(DD, ED, aD) {
          return OD(DD, ED, ZD(DD, aD))
        }(pE.La, pE.xa, oE),
        dE = (gE || ZE) && null !== OE ? pE : null,
        Da = iE && null !== SE ? (0, pD.f)(SE, oE) : null;

      function Ea(DD, ED) {
        let {
          La: aD,
          xa: cD
        } = DD;
        const mD = `${aD}_${(0,CD.g)(cD)[0]}_${ED}`;
        yE((DD => ({
          ...DD,
          [gD(aD, cD)]: ED
        }))), VE({
          kind: "piece",
          La: aD,
          xa: mD
        }), ((DD, ED) => (0, pD.w)(DD, ED, oE) || xE(DD, ED))(aD, mD) ? sE((DD => ({
          ...DD,
          [aD]: mD
        }))) : (TE[aD] && RE(aD), JE(aD, mD, !0))
      }

      function aa(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const cD = ED === wE.current[DD],
          mD = TE[DD] === ED,
          kD = (0, pD.w)(DD, ED, oE),
          TD = !kD && (0, FE.h)(LE, DD, ED),
          vD = kD || TD,
          sD = vD || cD ? [] : function(DD, ED, aD) {
            if ("cape" === DD) {
              const {
                needsSuperRankPerks: DD,
                rank: cD
              } = ID.k[ED];
              return [...DD && !(0, uD.c)(aD) ? [uD.q.rank] : [], ...void 0 === cD || aD.includes(cD) ? [] : [cD]]
            }
            return "nameColour" !== DD || (0, zD.Yc)(aD, ED) ? [] : [uD.q.rank]
          }(DD, ED, fE),
          yD = 0 === sD.length;
        return (0, xD.jsx)(jE, {
          locked: TD,
          children: (0, xD.jsxs)("div", {
            "data-pad-focusable": !0,
            className: nD()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: cD && !mD,
              TryingOnCharCustomPartWrapper: mD,
              DisabledCharCustomPartWrapper: !yD,
              CharCustomPartWrapperProfileEffect: "profileEffect" === DD
            }),
            onClick: () => {
              if (!yD) return aD = {
                La: DD,
                xa: ED,
                missingRanks: sD,
                playerRanks: fE,
                canBuy: iE
              }, void LD.NotificationProvider.showCustomPopup({
                body: DD => (0, xD.jsx)(YD, {
                  ...aD,
                  closePopup: DD
                }),
                disableExitButton: !0
              });
              var aD;
              if (VE({
                  kind: "piece",
                  La: DD,
                  xa: ED
                }), vD) sE((aD => {
                if (aD[DD] === ED) {
                  const ED = {
                    ...aD
                  };
                  return delete ED[DD], ED
                }
                return {
                  ...aD,
                  [DD]: ED
                }
              }));
              else {
                var cD;
                if (TE[DD] && RE(DD), ED === wE.current[DD]) return;
                (HE || null !== (cD = AE.current) && void 0 !== cD && cD.isReady()) && JE(DD, ED, !0)
              }
            },
            children: ["profileEffect" === DD && (0, xD.jsx)(GD.e, {
              profileEffect: ED,
              name: lD.getPlayerName(),
              cosmetics: lD.getPlayerCosmetics()
            }), "profileEffect" !== DD && (0, xD.jsx)(QD.e, {
              La: DD,
              xa: ED
            }), vD && (0, xD.jsx)(KD.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), aD && (0, xD.jsx)(KD.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, ED)
      }

      function ca() {
        return (0, xD.jsxs)(xD.Fragment, {
          children: [!1, (0, xD.jsx)(iD, {
            wornOutfit: (0, VD.p)(wE.current),
            onApply: DD => {
              XE(DD)
            }
          }), (0, xD.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: UE.map((DD => {
              let [ED, aD] = DD;
              const {
                cosmetics: cD
              } = aD, mD = (0, FD.h)(aD), kD = (0, pD.z)(cD, oE), TD = !kD && function(DD, ED) {
                return Object.entries(ED).some((ED => {
                  let [aD, cD] = ED;
                  return (0, FE.h)(DD, aD, cD)
                }))
              }(LE, cD), vD = kD || TD, sD = (0, VD.g)(mD, TE), ID = !sD && (0, VD.g)(cD, wE.current);
              return (0, xD.jsx)(jE, {
                locked: TD,
                children: (0, xD.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: nD()("CharacterPresetCard", {
                    CharacterPresetCardActive: ID,
                    CharacterPresetCardTryingOn: sD
                  }),
                  onClick: () => {
                    VE({
                      kind: "characters",
                      setName: ED
                    }), vD && !(0, pD.F)(cD, oE) ? function(DD) {
                      (0, VD.g)(DD, TE) ? sE({}): sE({
                        ...DD
                      })
                    }(mD) : XE(mD)
                  },
                  children: [(0, xD.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,tD.h)(ED)})`
                    }
                  }), vD && (0, xD.jsx)(KD.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, ED)
            }))
          }), UE.map((DD => {
            let [ED, {
              cosmetics: aD
            }] = DD;
            return (0, pD.F)(aD, oE) && (0, xD.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, pD.c)(aD).map((DD => {
                let [ED, aD] = DD;
                return aa(ED, aD)
              }))
            }, ED)
          }))]
        })
      }

      function ma(DD) {
        return (0, xD.jsxs)(xD.Fragment, {
          children: [("cape" === DD || "nameColour" === DD) && !(0, uD.c)(fE) && (0, xD.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, xD.jsx)(wD.g, {}), fD((0, wD.s)(Date.now()).unlockWithKey), iE && (0, xD.jsx)(WD.m, {
              onClick: () => {
                hD()
              },
              children: fD("general:getItNow")
            })]
          }), "characters" === DD && ca(), "emote" === DD && (0, xD.jsx)(kE, {
            emotes: zE.get("emote"),
            equippedEmoteIds: (0, pD.p)(wE.current.emote, oE, xE),
            ownedPacks: oE,
            onUpdateLoadout: DD => {
              const ED = (0, jD.l)(DD);
              var aD;
              wE.current = {
                ...wE.current,
                emote: ED
              }, lD.setPlayerCosmetics("emote", ED), aE(), aD = ED, qE.current = aD, null !== rE.current && clearTimeout(rE.current), rE.current = setTimeout(BE, 350)
            },
            onEmoteSelected: DD => {
              WE(DD), VE({
                kind: "piece",
                La: "emote",
                xa: DD
              })
            },
            onEquipPreviewSkin: () => {
              ! function(DD, ED) {
                for (const aD of sD.t)(0, FD.i)(aD) && DD(aD, "skin" === aD ? "skin_preview" : `${aD}_none`, !1);
                ED()
              }(JE, aE)
            }
          }), "characters" !== DD && "emote" !== DD && (ED = DD, (0, xD.jsxs)(xD.Fragment, {
            children: [!1, (0, xD.jsx)("div", {
              className: nD()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === ED
              }),
              children: zE.get(ED).map((DD => {
                let {
                  xa: aD,
                  hasColours: cD
                } = DD;
                return aa(ED, aD, cD)
              }))
            })]
          }))]
        });
        var ED
      }
      return (0, xD.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, xD.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, xD.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [HE && (0, xD.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, xD.jsx)(rD.e, {
                cosmetics: {
                  ...wE.current,
                  ...TE
                }
              })
            }), !HE && (0, xD.jsx)(AD.CharacterPreview, {
              ref: AE,
              forcedCosmetics: TE,
              nn: bE.id,
              emotePlaySeq: bE.seq,
              nametag: YE,
              Ny: !0,
              loadingOutfit: lD.getPlayerCosmetics(),
              onReady: () => {
                for (const DD of sD.t) JE(DD, wE.current[DD], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                QE(!0)
              }
            }), null !== dE && (0, xD.jsx)(vE, {
              La: dE.La,
              xa: dE.xa,
              colourGroup: OE,
              onPickColour: DD => {
                Ea(dE, DD)
              }
            }), null !== Da && (0, xD.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, xD.jsx)(CE, {
                get: Da
              })
            })]
          }), (0, xD.jsx)("div", {
            ref: PE,
            className: "CharCustomisPartSelectorWrapper",
            ...NE,
            children: RD.map((DD => {
              const ED = (0, nE.b)(DD, wE.current);
              return (0, xD.jsxs)("section", {
                ref: tE(DD),
                className: nD()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !GE(DD)
                }),
                children: [(0, xD.jsxs)("h3", {
                  className: nD()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== ED
                  }),
                  children: [(0, xD.jsx)(KD.e, {
                    name: yD.P[DD]
                  }), fD(yD.S[DD]), null !== ED && (0, xD.jsx)(IE, {
                    name: ED
                  })]
                }), GE(DD) && ma(DD)]
              }, DD)
            }))
          })]
        })
      })
    }))
  },
  39753: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      f: () => TD
    });
    var cD = aD(2772),
      mD = aD(2062);
    const kD = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(DD, ED) {
        DD !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = DD;
        for (const [cD, mD] of ED) this.pending.set(cD, mD);
        if (null !== this.timer) return;
        const aD = this.lastSentAt + 1100 - Date.now();
        aD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), aD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(DD) {
        const ED = Array.from(this.pending, (DD => {
          let [ED, aD] = DD;
          return {
            La: ED,
            xa: aD
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const aD = ++this.sends;
        for (const {
            La: mD
          }
          of ED) this.latestSend.set(mD, aD);
        const cD = DD => {
            for (const {
                La: cD
              }
              of ED) this.latestSend.get(cD) === aD && (DD ? this.unsaved.delete(cD) : this.unsaved.set(cD, aD))
          },
          kD = this.heldWaiters;
        this.heldWaiters = [];
        const TD = mD.b.updateCosmetics(DD, ED).then((() => (cD(!0), !0)), (DD => (console.error("Failed to update cosmetics", DD), cD(!1), !1))),
          vD = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([vD, TD]).then((DD => {
          let [ED, aD] = DD;
          return this.sendsInFlight--, ED && aD
        })), this.inFlight.then((DD => {
          for (const ED of kD) ED(DD)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(DD) {
        return [...this.unsaved.values()].some((ED => ED > DD))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((DD => {
          this.heldWaiters.push(DD)
        }))
      }
    };

    function TD() {
      const DD = kD.sendCount;
      return {
        whenSaved: async () => {
          const ED = await kD.whenSaved();
          return kD.failedSince(DD) ? "failed" : ED ? "saved" : "unsaved"
        }
      }
    }

    function vD(DD, ED) {
      for (const [aD, cD] of ED) DD.setPlayerCosmetics(aD, cD);
      if (null === cD.gameBridge.latest("connectedGame").websocketUrl) kD.save(DD, ED);
      else
        for (const [aD, mD] of ED) cD.gameBridge.send("updateMyCosmetic", {
          La: aD,
          xa: mD
        })
    }
  },
  40050: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => FD,
      i: () => uD,
      k: () => CD,
      m: () => jD,
      n: () => VD
    });
    var cD = aD(70),
      mD = aD(442),
      kD = aD(25),
      TD = aD(1415),
      vD = aD(5362),
      nD = aD(5364),
      sD = aD(28);
    let ID = null;

    function uD() {
      ID = null
    }

    function yD(DD) {
      const ED = DD.getOwnedCosmeticPacks(),
        aD = (0, nD.e)(DD.dailyDrop, ED);
      return (DD, cD) => (0, vD.w)(DD, cD, ED) || (0, nD.h)(aD, DD, cD)
    }

    function SD(DD, ED) {
      const aD = {};
      for (const cD of Object.keys(DD)) {
        const mD = DD[cD];
        void 0 !== mD && ED(cD, mD) && (aD[cD] = mD)
      }
      return aD
    }

    function CD(DD, ED) {
      return null === ID || (0, TD.y)(DD) !== mD.p.CUSTOMISATION || ID.account !== ED ? null : ID
    }

    function FD(DD) {
      const ED = CD(kD.d.get("menuStack"), DD.whamm);
      if (null === ED) return null;
      const aD = function(DD, ED, aD, cD, mD) {
        const kD = {},
          TD = {};
        let vD = !1,
          nD = !1;
        for (const ID of Object.keys(DD)) {
          const sD = DD[ID];
          if (void 0 === sD || aD[ID] !== cD[ID]) continue;
          const uD = mD(ID, sD);
          ED[ID] !== sD || uD ? (kD[ID] = sD, TD[ID] = uD, vD ||= uD) : nD = !0
        }
        if (!vD) return {};
        if (!nD) return kD;
        const sD = {};
        for (const ID of Object.keys(kD)) TD[ID] && (sD[ID] = kD[ID]);
        return sD
      }(ED.triedOn, ED.lockedThen, ED.worn, DD.getPlayerCosmetics(), yD(DD));
      return {
        ...ED,
        triedOn: aD
      }
    }

    function jD(DD) {
      (0, cD.useEffect)((() => {
        uD()
      }), []);
      const [ED] = (0, cD.useState)((() => FD(DD)));
      return ED
    }

    function VD(DD, ED, aD) {
      const vD = (0, cD.useRef)({
        userContext: DD,
        state: ED,
        scrollTop: aD
      });
      vD.current = {
        userContext: DD,
        state: ED,
        scrollTop: aD
      }, (0, cD.useEffect)((() => () => {
        const DD = vD.current;
        ! function(DD, ED) {
          const aD = (0, TD.g)(DD, mD.p.CUSTOMISATION) && (0, TD.y)(DD) !== mD.p.CUSTOMISATION;
          ID = aD ? ED : null
        }(kD.d.get("menuStack"), function(DD, ED, aD, cD) {
          return {
            ...ED,
            account: DD.whamm,
            scrollTop: aD,
            worn: {
              ...DD.getPlayerCosmetics()
            },
            lockedThen: SD(ED.triedOn, cD)
          }
        }(DD.userContext, DD.state, DD.scrollTop(), yD(DD.userContext)))
      }), [])
    }
    sD.l.subscribe("appManagerUpdated|menuStack", (DD => {
      ! function(DD) {
        null === ID || (0, TD.g)(DD, mD.p.CUSTOMISATION) || (ID = null)
      }(DD)
    }))
  },
  40055: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      h: () => sD
    });
    var cD = aD(70);
    const mD = 48,
      kD = 2,
      TD = 30,
      vD = CSS.supports("content-visibility", "auto");

    function nD(DD, ED) {
      return 0 !== ED.seq && DD.includes(ED.tab) ? ED.tab : DD[0]
    }

    function sD(DD, ED, aD) {
      let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ID = (0, cD.useRef)(null),
        uD = (0, cD.useRef)(null !== sD && void 0 !== sD ? sD : 0),
        yD = (0, cD.useRef)(sD),
        SD = (0, cD.useRef)(new Map),
        CD = (0, cD.useRef)(null),
        FD = (0, cD.useRef)(null),
        [jD, VD] = (0, cD.useState)(new Set);

      function eD() {
        null !== FD.current && (cancelAnimationFrame(FD.current), FD.current = null)
      }

      function bD(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TD;
        const vD = ID.current,
          nD = vD.scrollTop,
          sD = DD();
        vD.scrollTop = sD, uD.current = ED ? sD : vD.scrollTop;
        const yD = vD.scrollTop === nD ? cD + 1 : 0;
        if (mD <= 1 || yD > kD && (!ED || Math.abs(vD.scrollTop - sD) < 1)) return FD.current = null, void aD();
        FD.current = requestAnimationFrame((() => {
          bD(DD, ED, aD, yD, mD - 1)
        }))
      }

      function WD() {
        if (null !== FD.current) return;
        const ED = ID.current;
        uD.current = ED.scrollTop;
        const cD = ED.getBoundingClientRect().top,
          kD = ED.scrollTop + ED.clientHeight >= ED.scrollHeight - 2;
        let TD = DD[0];
        for (const aD of DD) {
          const DD = SD.current.get(aD);
          DD && (kD || DD.getBoundingClientRect().top <= cD + mD) && (TD = aD)
        }
        TD !== CD.current && (CD.current = TD, aD(TD))
      }
      return (0, cD.useEffect)((() => {
        if (vD) return;
        const DD = new Map;
        for (const [aD, cD] of SD.current) DD.set(cD, aD);
        const ED = new IntersectionObserver((ED => {
          const aD = ED.filter((DD => DD.isIntersecting));
          aD.length > 0 && VD((ED => {
            const cD = new Set(ED);
            for (const mD of aD) cD.add(DD.get(mD.target));
            return cD
          }))
        }), {
          root: ID.current,
          rootMargin: "100% 0px"
        });
        for (const aD of DD.keys()) ED.observe(aD);
        return () => {
          ED.disconnect()
        }
      }), [DD]), (0, cD.useLayoutEffect)((() => {
        const cD = yD.current;
        if (yD.current = null, null !== cD) return bD((() => cD), !0, WD), eD;
        const mD = 0 === ED.seq || DD.includes(ED.tab) || null === CD.current ? nD(DD, ED) : CD.current;
        CD.current = mD, aD(mD);
        const kD = SD.current.get(ED.tab);
        if (0 !== ED.seq && kD) {
          const DD = ID.current;
          bD((() => DD.scrollTop + kD.getBoundingClientRect().top - DD.getBoundingClientRect().top), !1, (() => {}))
        }
        return eD
      }), [ED]), {
        listRef: ID,
        scrollTop: () => uD.current,
        listProps: {
          onScroll: WD,
          onWheel: eD,
          onTouchStart: eD,
          onPointerDown: eD,
          onKeyDown: eD
        },
        isSectionDrawn: DD => vD || jD.has(DD),
        sectionRef: DD => ED => {
          ED ? SD.current.set(DD, ED) : SD.current.delete(DD)
        }
      }
    }
  },
  40138: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      f: () => nD,
      g: () => vD
    });
    var cD = aD(140);
    const mD = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let kD = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      TD = mD;
    new Map, new Map, new Map;

    function vD(DD) {
      var ED;
      return null !== (ED = (0, cD.b)(kD, DD)) && void 0 !== ED ? ED : null
    }

    function nD(DD) {
      var ED;
      return null !== (ED = (0, cD.b)(TD, DD)) && void 0 !== ED ? ED : null
    }

    function sD(DD, ED) {
      const aD = DD[ED];
      return void 0 === aD || null === ("pet" === ED ? vD(aD) : nD(aD)) ? null : aD
    }
  },
  46161: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      d: () => TD
    });
    var cD = aD(140),
      mD = aD(40138);

    function kD(DD, ED) {
      return "pet" === DD || "aura" === DD ? (0, mD.b)(ED, DD) : null
    }

    function TD(DD, ED) {
      var aD, kD, TD;
      return null !== (aD = null !== (kD = (0, cD.b)(DD, ED)) && void 0 !== kD ? kD : null === (TD = (0, mD.f)(ED)) || void 0 === TD ? void 0 : TD.ownInFirstPerson) && void 0 !== aD && aD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);