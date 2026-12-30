export const id = 279;
export const ids = [279];
export const modules = {
  55192: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      CharacterCustomisationUI: () => Yw
    });
    var pK = iK(59),
      aK = iK(4756),
      AK = iK(1397),
      XK = iK(1403),
      VK = iK(1340),
      rK = iK.n(VK),
      QK = iK(722),
      WK = iK(407),
      UK = iK(400),
      vK = iK(438),
      sK = iK(1496),
      jK = iK(3748),
      tK = iK(2083),
      RK = iK(5405),
      cK = iK(7886),
      PK = iK(5744),
      uK = iK(2796),
      YK = iK(1974),
      qK = iK(4885),
      gK = iK(26),
      IK = iK(55198),
      LK = iK(2076),
      HK = iK(4074),
      hK = iK(5737),
      NK = iK(4031),
      bK = iK(1884);
    iK(3794), iK(39887), iK(5748);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    iK(5961);
    var CK = iK(2836),
      DK = iK(5775),
      JK = iK(3745),
      MK = iK(3389),
      OK = iK(2018),
      dK = iK(2219);
    class fK {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(KK) {
        null !== KK && KK !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = KK)
      }
      isFor(KK) {
        return null === this.accountId || this.accountId === KK
      }
      overlay(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return KK.map(((KK, iK) => {
          var pK, aK;
          return null !== (pK = null !== (aK = this.slots.get(iK)) && void 0 !== aK ? aK : wK.get(iK)) && void 0 !== pK ? pK : KK
        }))
      }
    }
    class eK extends MK.d {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new fK;
        super("saved outfits", (async wK => {
          const iK = KK.isFor(wK.whamm),
            pK = new Map(KK.slots),
            aK = await OK.e.getSavedOutfits(wK);
          return iK ? KK.overlay(aK, pK) : aK
        })), this.unsaved = KK, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(KK, wK) {
        var iK, pK;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(KK)) || this.unsaved.before.set(KK, null !== (iK = null === (pK = this.getState().data) || void 0 === pK ? void 0 : pK[KK]) && void 0 !== iK ? iK : {});
        this.unsaved.slots.set(KK, wK), this.update((iK => iK.map(((iK, pK) => pK === KK ? wK : iK)))), this.sending || this.sendUnsaved()
      }
      clear(KK) {
        this.save(KK, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let KK = !1;
        for (; this.unsaved.slots.size > 0;) {
          const iK = new Map(this.unsaved.slots);
          let pK = this.getState().accountId;
          try {
            const KK = await XK.userContextManager.getCurrentUserContext();
            if (pK = KK.whamm, this.unsaved.moveTo(KK.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: wK,
              data: aK
            } = this.getState();
            let AK = aK;
            wK === KK.whamm && null !== AK || (AK = this.unsaved.overlay(await OK.e.getSavedOutfits(KK)), this.refresh()), await OK.e.setSavedOutfits(KK, AK), this.unsaved.isFor(KK.whamm) && AK.forEach(((KK, wK) => {
              const pK = this.unsaved.slots.get(wK);
              void 0 === pK || pK === iK.get(wK) ? this.unsaved.before.delete(wK) : this.unsaved.before.set(wK, KK)
            }))
          } catch (wK) {
            if (console.error("Failed to save outfits", wK), this.getState().accountId === pK && [...this.unsaved.slots].every((KK => {
                let [wK, pK] = KK;
                return iK.get(wK) === pK
              }))) {
              const wK = [...iK.values()].every(cK.l);
              dK.i.showMessage({
                translationKey: wK ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const pK = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((KK => KK.map(((KK, wK) => {
                var iK;
                return null !== (iK = pK.get(wK)) && void 0 !== iK ? iK : KK
              })))), KK = !0
            }
          }
          for (const [KK, wK] of iK) this.unsaved.slots.get(KK) === wK && this.unsaved.slots.delete(KK)
        }
        this.sending = !1, KK && this.refresh()
      }
    }
    const oK = new eK;
    var FK = iK(1854),
      ZK = iK(1368);

    function xK(KK) {
      let {
        wornOutfit: wK,
        onApply: iK
      } = KK;
      const {
        t: aK
      } = (0, sK.C)(), {
        accountId: XK,
        data: VK
      } = (0, MK.g)(oK, !1), {
        userContext: QK
      } = (0, AK.c)();

      function WK(KK) {
        var iK;
        (0, cK.c)(null !== (iK = oK.getState().data) && void 0 !== iK ? iK : [], wK, KK) ? dK.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): oK.save(KK, wK)
      }
      return (0, pK.useEffect)((() => {
        oK.ensureLoaded()
      }), []), null === VK || XK !== QK.whamm ? null : (0, ZK.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, ZK.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: aK("homePage:myOutfits")
        }), (0, ZK.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: VK.map(((KK, pK) => {
            const AK = (0, cK.l)(KK);
            return (0, ZK.jsxs)("div", {
              className: rK()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !AK
              }),
              children: [(0, ZK.jsxs)("div", {
                ...(0, YK.kb)(),
                role: AK ? "button" : "link",
                "data-pad-focusable": !0,
                className: rK()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: AK,
                  CharacterPresetCardActive: !AK && (0, cK.e)(KK, wK)
                }),
                onClick: () => {
                  AK ? WK(pK) : iK(KK)
                },
                children: [AK && (0, ZK.jsxs)(ZK.Fragment, {
                  children: [(0, ZK.jsx)(bK.b, {
                    name: "plus"
                  }), aK("homePage:saveOutfit")]
                }), !AK && (0, ZK.jsxs)(ZK.Fragment, {
                  children: [(0, ZK.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, ZK.jsx)(JK.b, {
                      cosmetics: KK
                    })
                  }), (0, ZK.jsx)(YK._, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, cK.e)(wK, KK) || WK(pK)
                    },
                    children: aK("general:save")
                  })]
                })]
              }), !AK && (0, ZK.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": aK("general:delete"),
                title: aK("general:delete"),
                onClick: () => {
                  !async function(KK, wK) {
                    const iK = await FK.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: pK,
                        data: aK
                      } = oK.getState();
                    !0 === iK && pK === XK && null !== aK && (0, cK.h)(aK[KK], wK) && oK.clear(KK)
                  }(pK, KK)
                },
                children: (0, ZK.jsx)(bK.b, {
                  name: "trash-can"
                })
              })]
            }, pK)
          }))
        })]
      })
    }
    var yK = iK(146),
      zK = iK(1856),
      SK = iK(4029);

    function mK() {
      (0, SK.r)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function TK(KK) {
      let {
        wa: wK,
        ia: iK,
        missingRanks: pK,
        playerRanks: aK,
        canBuy: AK,
        closePopup: XK
      } = KK;
      const {
        t: VK
      } = (0, sK.C)(), rK = (0, qK.v)(Date.now()), QK = UK.p.find((KK => aK.includes(KK.rank))), vK = VK((void 0 === QK ? rK : (0, qK.q)(QK.id)).nameKey), {
        title: jK,
        subtitle: tK,
        textOpts: RK,
        soldRankUnlocks: cK
      } = function(KK, wK, iK, pK) {
        const aK = KK.find((KK => !(0, UK.h)(UK.p, KK)));
        if (void 0 === aK) return {
          title: iK.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === aK) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: pK
            }
          },
          soldRankUnlocks: !1
        };
        const AK = {
          rank: WK.k[aK].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: wK.some(WK.o) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: AK,
            subtitle: {
              ...AK,
              tierRank: pK
            }
          },
          soldRankUnlocks: !1
        }
      }(pK, aK, rK, vK), PK = AK && cK;
      return (0, ZK.jsx)(zK.j, {
        className: "RankLockedCosmeticPopup",
        title: jK,
        subtitle: tK,
        textOpts: RK,
        confirm: PK ? {
          text: "general:getItNow",
          onClick: () => {
            XK(), mK()
          }
        } : {
          text: "general:ok",
          onClick: XK
        },
        cancel: PK ? {
          text: "general:cancel",
          onClick: XK
        } : void 0,
        children: (0, ZK.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, ZK.jsx)(DK.e, {
            wa: wK,
            ia: iK
          })
        })
      })
    }
    var GK = iK(39494),
      EK = iK(5373);

    function kK(KK, wK) {
      const iK = (0, jK.i)(KK, wK);
      return void 0 === (null === iK || void 0 === iK ? void 0 : iK.colourGroup) ? null : `${iK.cosmeticPack}_${KK}_${iK.colourGroup}`
    }

    function lK(KK, wK) {
      const iK = new Set,
        pK = new Set,
        aK = new Set;
      for (const AK of Object.keys(jK.b[KK])) {
        const XK = kK(KK, AK);
        null !== XK && ((0, EK.w)(KK, AK, wK) ? (pK.add(XK), (0, EK.z)((0, jK.i)(KK, AK).cosmeticPack, wK) || aK.add(XK)) : iK.add(XK))
      }
      for (const AK of iK) pK.has(AK) && aK.add(AK);
      return aK
    }

    function nK(KK, wK, iK) {
      var pK;
      const aK = (0, jK.i)(KK, wK);
      if (void 0 === (null === aK || void 0 === aK ? void 0 : aK.colourGroup)) return null;
      const AK = null === (pK = LK.c[aK.cosmeticPack].colourGroups) || void 0 === pK ? void 0 : pK[aK.colourGroup];
      return !0 !== (null === AK || void 0 === AK ? void 0 : AK.showSwatchSelector) || iK.has(kK(KK, wK)) ? null : AK
    }

    function BK(KK, wK, iK, pK) {
      return !(0, EK.w)(KK, wK, iK) || pK && null !== (0, EK.o)(KK, wK, iK)
    }

    function Kw(KK, wK, iK, pK) {
      const aK = lK(KK, wK),
        AK = [],
        XK = Object.keys(jK.b[KK]).sort(((wK, iK) => {
          var pK, aK, AK, XK;
          return (null !== (pK = null === (aK = (0, jK.i)(KK, wK)) || void 0 === aK ? void 0 : aK.clientIdx) && void 0 !== pK ? pK : 0) - (null !== (AK = null === (XK = (0, jK.i)(KK, iK)) || void 0 === XK ? void 0 : XK.clientIdx) && void 0 !== AK ? AK : 0)
        }));
      for (const rK of XK) {
        var VK;
        if (!BK(KK, rK, wK, iK)) continue;
        const XK = nK(KK, rK, aK),
          QK = (0, jK.f)(rK);
        if (null === XK || !QK) {
          AK.push({
            ia: rK,
            hasColours: !1
          });
          continue
        }
        const WK = (0, LK.h)(XK.colours),
          UK = null !== (VK = pK[kK(KK, rK)]) && void 0 !== VK ? VK : WK;
        (null === (0, jK.i)(KK, `${KK}_${QK[0]}_${UK}`) ? WK : UK).toString() === QK[1].toString() && AK.push({
          ia: rK,
          hasColours: !0
        })
      }
      return AK
    }
    const ww = CSS.supports("content-visibility", "auto");
    var iw = iK(3757),
      pw = iK(5766),
      aw = iK(1862);

    function Aw(KK) {
      let {
        emotes: wK,
        equippedEmoteIds: iK,
        ownedPacks: pK,
        onUpdateLoadout: aK,
        onEmoteSelected: AK,
        onEquipPreviewSkin: XK
      } = KK;
      const {
        t: VK
      } = (0, sK.C)(), WK = new Set(iK), UK = iK.length >= QK.i;
      return (0, ZK.jsxs)(ZK.Fragment, {
        children: [!1, (0, ZK.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, ZK.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: VK("emotes:equippedCount", {
              count: iK.length,
              max: QK.i
            })
          }), (0, ZK.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: VK("emotes:loadoutHint")
          })]
        }), (0, ZK.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: wK.map((KK => {
            var wK, XK;
            let {
              ia: QK
            } = KK;
            const vK = QK,
              sK = iK.indexOf(vK),
              jK = -1 !== sK,
              tK = (0, EK.w)("emote", vK, pK),
              RK = tK || !jK && UK;
            return (0, ZK.jsxs)("div", {
              className: rK()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: jK
              }),
              "data-click-sound": "on",
              onClick: () => {
                AK(vK)
              },
              children: [(0, ZK.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, ZK.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,pw.e)("emote",vK)})`
                  },
                  "aria-hidden": !0
                }), (0, ZK.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (wK = null === (XK = (0, iw.h)(vK)) || void 0 === XK ? void 0 : XK.displayName) && void 0 !== wK ? wK : vK
                })]
              }), (0, ZK.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [jK && (0, ZK.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: sK + 1
                }), tK && (0, ZK.jsx)(bK.b, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, ZK.jsx)(aw.d, {
                  tooltipInner: (0, ZK.jsx)(ZK.Fragment, {
                    children: VK(jK ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, ZK.jsx)("div", {
                    className: rK()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: RK,
                      EmoteCustomPartToggleEquipped: jK
                    }),
                    "data-click-sound": RK ? "off" : "on",
                    onClick: KK => {
                      KK.stopPropagation(), RK || function(KK) {
                        WK.has(KK) ? aK(iK.filter((wK => wK !== KK))) : UK || aK([...iK, KK])
                      }(vK)
                    },
                    children: (0, ZK.jsx)(bK.b, {
                      name: jK ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, vK)
          }))
        })]
      })
    }
    var Xw = iK(1574);

    function Vw(KK) {
      var wK;
      let {
        wa: iK,
        ia: pK,
        colourGroup: aK,
        onPickColour: AK
      } = KK;
      const XK = null === (wK = (0, jK.f)(pK)) || void 0 === wK ? void 0 : wK[1].toString(),
        VK = aK.colours.map(((KK, wK) => ({
          colour: KK,
          index: wK
        }))).sort(((KK, wK) => KK.colour.order - wK.colour.order));
      return (0, ZK.jsxs)(Xw.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, ZK.jsx)(bK.b, {
          className: "CharCustomisationPiecePanelIcon",
          name: vK.X[iK]
        }), (0, ZK.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: VK.map((KK => {
            let {
              colour: wK,
              index: iK
            } = KK;
            return (0, ZK.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${iK+1}`,
              className: rK()("CosmeticColorOption", {
                CosmeticColorOptionSelected: XK === iK.toString()
              }),
              style: {
                backgroundColor: `rgb(${wK.rbg.join(",")})`
              },
              onClick: () => {
                AK(iK)
              }
            }, wK.rbg.join())
          }))
        })]
      })
    }
    var rw = iK(45799),
      Qw = iK(7487);

    function Ww(KK) {
      let {
        name: wK
      } = KK;
      const {
        t: iK
      } = (0, sK.C)(), {
        clientEscMenuOptions: pK
      } = (0, gK.t)(["clientEscMenuOptions"]), aK = pK.ownCosmeticsInFirstPerson;
      return (0, ZK.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [iK("general:showInFirstPerson"), (0, ZK.jsx)(Qw.d, {
          checked: (0, rw.i)(aK, wK),
          onChange: KK => {
            gK.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...aK,
                [wK]: KK.target.checked
              }
            })
          }
        })]
      })
    }
    var Uw = iK(5710),
      vw = iK(4844);
    const sw = {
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

    function jw(KK) {
      let {
        get: {
          kind: wK,
          pack: iK
        }
      } = KK;
      const {
        t: pK
      } = (0, sK.C)();
      return (0, ZK.jsxs)(YK.N, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, Uw.i)(iK, "triedOnGet")
        },
        children: [(0, ZK.jsx)(bK.b, {
          name: "store"
        }), "characters" === wK ? pK("homePage:getPack", {
          name: (0, vw.k)(iK)
        }) : pK(sw[wK])]
      })
    }
    var tw = iK(5382);

    function Rw(KK) {
      let {
        locked: wK,
        children: iK
      } = KK;
      return wK ? (0, ZK.jsx)(Pw, {
        children: iK
      }) : iK
    }

    function Pw(KK) {
      var wK;
      let {
        children: iK
      } = KK;
      const {
        t: pK
      } = (0, sK.C)(), {
        userContext: aK
      } = (0, AK.c)(), XK = null !== (wK = aK.dailyDrop) && void 0 !== wK && wK.hidden ? pK("dailyDrop:lockedFromHidden") : pK("dailyDrop:lockedFrom");
      return (0, ZK.jsx)(aw.d, {
        tooltipInner: (0, ZK.jsx)(ZK.Fragment, {
          children: XK
        }),
        children: iK
      })
    }
    var uw = iK(39777);
    const Yw = (0, pK.memo)((function(KK) {
      var wK, iK, VK, MK, OK, dK;
      let {
        sections: fK,
        jump: eK,
        onSectionShown: oK
      } = KK;
      const {
        t: zK
      } = (0, sK.C)(), {
        userContext: SK,
        isUserContextUpdating: BK
      } = (0, AK.c)(), iw = (0, aK.e)(), {
        gameState: pw
      } = (0, gK.t)(["gameState"]), aw = (0, uw.e)(SK), [Xw, Qw] = (0, pK.useState)(null !== (wK = null === aw || void 0 === aw ? void 0 : aw.triedOn) && void 0 !== wK ? wK : {}), [Uw, vw] = (0, pK.useState)(null !== (iK = null === aw || void 0 === aw ? void 0 : aw.colourIdx) && void 0 !== iK ? iK : {}), [sw, Pw] = (0, pK.useState)(null !== (VK = null === aw || void 0 === aw ? void 0 : aw.clicked) && void 0 !== VK ? VK : null), {
        previewEmote: Yw,
        triggerEmote: qw
      } = (0, PK.i)(), gw = (0, pK.useRef)(QK.t.reduce(((KK, wK) => (KK[wK] = (0, RK.b)(wK), KK)), {})), Iw = (0, pK.useRef)(!1), Lw = (0, pK.useRef)(null), {
        listRef: Hw,
        listProps: hw,
        isSectionDrawn: Nw,
        sectionRef: bw,
        scrollTop: Cw
      } = function(KK, wK, iK) {
        let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const AK = (0, pK.useRef)(null),
          XK = (0, pK.useRef)(null !== aK && void 0 !== aK ? aK : 0),
          VK = (0, pK.useRef)(aK),
          rK = (0, pK.useRef)(new Map),
          QK = (0, pK.useRef)(null),
          WK = (0, pK.useRef)(null),
          [UK, vK] = (0, pK.useState)(new Set);

        function sK() {
          null !== WK.current && (cancelAnimationFrame(WK.current), WK.current = null)
        }

        function jK(KK, wK, iK) {
          let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const VK = AK.current,
            rK = VK.scrollTop,
            QK = KK();
          VK.scrollTop = QK, XK.current = wK ? QK : VK.scrollTop;
          const UK = VK.scrollTop === rK ? pK + 1 : 0;
          if (aK <= 1 || UK > 2 && (!wK || Math.abs(VK.scrollTop - QK) < 1)) return WK.current = null, void iK();
          WK.current = requestAnimationFrame((() => {
            jK(KK, wK, iK, UK, aK - 1)
          }))
        }

        function tK() {
          if (null !== WK.current) return;
          const wK = AK.current;
          XK.current = wK.scrollTop;
          const pK = wK.getBoundingClientRect().top,
            aK = wK.scrollTop + wK.clientHeight >= wK.scrollHeight - 2;
          let VK = KK[0];
          for (const iK of KK) {
            const KK = rK.current.get(iK);
            KK && (aK || KK.getBoundingClientRect().top <= pK + 48) && (VK = iK)
          }
          VK !== QK.current && (QK.current = VK, iK(VK))
        }
        return (0, pK.useEffect)((() => {
          if (ww) return;
          const KK = new Map;
          for (const [iK, pK] of rK.current) KK.set(pK, iK);
          const wK = new IntersectionObserver((wK => {
            const iK = wK.filter((KK => KK.isIntersecting));
            iK.length > 0 && vK((wK => {
              const pK = new Set(wK);
              for (const aK of iK) pK.add(KK.get(aK.target));
              return pK
            }))
          }), {
            root: AK.current,
            rootMargin: "100% 0px"
          });
          for (const iK of KK.keys()) wK.observe(iK);
          return () => {
            wK.disconnect()
          }
        }), [KK]), (0, pK.useLayoutEffect)((() => {
          var pK;
          const aK = VK.current;
          if (VK.current = null, null !== aK) return jK((() => aK), !0, tK), sK;
          const XK = 0 === wK.seq ? KK[0] : KK.includes(wK.tab) ? wK.tab : null !== (pK = QK.current) && void 0 !== pK ? pK : KK[0];
          QK.current = XK, iK(XK);
          const WK = rK.current.get(wK.tab);
          if (0 !== wK.seq && WK) {
            const KK = AK.current;
            jK((() => KK.scrollTop + WK.getBoundingClientRect().top - KK.getBoundingClientRect().top), !1, (() => {}))
          }
          return sK
        }), [wK]), {
          listRef: AK,
          scrollTop: () => XK.current,
          listProps: {
            onScroll: tK,
            onWheel: sK,
            onTouchStart: sK,
            onPointerDown: sK,
            onKeyDown: sK
          },
          isSectionDrawn: KK => ww || UK.has(KK),
          sectionRef: KK => wK => {
            wK ? rK.current.set(KK, wK) : rK.current.delete(KK)
          }
        }
      }(fK, eK, oK, null !== (MK = null === aw || void 0 === aw ? void 0 : aw.scrollTop) && void 0 !== MK ? MK : null);
      (0, uw.i)(SK, {
        triedOn: Xw,
        clicked: sw,
        colourIdx: Uw
      }, Cw);
      const [Dw, Jw] = (0, pK.useState)(!1), Mw = (0, pK.useRef)(null), Ow = (0, pK.useRef)(null);

      function dw() {
        null !== Mw.current && (clearTimeout(Mw.current), Mw.current = null);
        const KK = Ow.current;
        null !== KK && (Ow.current = null, (0, GK.d)(SK, [
          ["emote", KK]
        ]))
      }

      function fw(KK, wK, iK) {
        var pK;
        gw.current = {
          ...gw.current,
          [KK]: wK
        }, iw(), iK && (0, GK.d)(SK, [
          [KK, wK]
        ]);
        const aK = (0, jK.f)(wK),
          AK = kK(KK, wK);
        aK && null !== AK && vw((KK => ({
          ...KK,
          [AK]: parseInt(aK[1])
        }))), null !== (pK = Lw.current) && void 0 !== pK && pK.isReady() && Lw.current.updateCosmetic(KK, wK)
      }

      function ew(KK) {
        Qw((wK => {
          const iK = {
            ...wK
          };
          return delete iK[KK], iK
        }))
      }

      function ow(KK) {
        Object.keys(Xw).length > 0 && Qw({});
        const wK = (0, EK.l)(KK, gw.current, Fw, xw);
        for (const [iK, pK] of wK) fw(iK, pK, !1);
        wK.length > 0 && (0, GK.d)(SK, wK)
      }(0, uK.c)("cosmeticsUpdated", (KK => {
        let wK = !1;
        for (const {
            local: iK,
            wa: pK,
            ia: aK
          }
          of KK) {
          if (!iK) return;
          wK = !0, Iw.current || fw(pK, aK, !1), iw()
        }
        wK && (Iw.current = !0)
      })), (0, pK.useEffect)((() => {
        if (!BK) {
          for (const [KK, wK] of Object.entries(SK.getPlayerCosmetics())) fw(KK, wK, !1);
          iw()
        }
      }), [BK]), (0, pK.useEffect)((() => () => {
        dw()
      }), []);
      const Fw = SK.getOwnedCosmeticPacks(),
        Zw = (0, tw.c)(SK.dailyDrop, Fw),
        xw = (KK, wK) => (0, tw.d)(Zw, KK, wK),
        yw = (0, CK.usePurchasesAllowed)(),
        zw = (0, pK.useMemo)((() => {
          const KK = new Map;
          for (const wK of fK) "characters" !== wK && KK.set(wK, Kw(wK, Fw, yw, Uw));
          return KK
        }), [fK, Fw, yw, Uw]),
        Sw = SK.getPlayerRanks(),
        mw = SK === XK.NULL_USER_CONTEXT ? "" : SK.getPlayerName(),
        Tw = null !== (OK = null !== (dK = Xw.nameColour) && void 0 !== dK ? dK : SK.getPlayerCosmetics().nameColour) && void 0 !== OK ? OK : WK.b,
        Gw = (0, pK.useMemo)((() => ({
          name: mw,
          ranks: Sw,
          nameColour: Tw
        })), [mw, Sw, Tw]),
        Ew = Object.entries(tK.d).filter((KK => {
          let [wK, iK] = KK;
          const pK = LK.c[iK.cosmeticPack],
            aK = (0, HK.D)(iK.cosmetics, Fw) || (0, EK.B)(iK.cosmetics, Fw),
            AK = void 0 !== (0, EK.e)(wK);
          return !!(pK.clientSelectable || AK || aK) && !((pK.purchasable || AK) && !aK && !yw)
        })),
        kw = "piece" === (null === sw || void 0 === sw ? void 0 : sw.kind) ? sw : null,
        lw = null !== kw && Xw[kw.wa] === kw.ia,
        nw = null !== kw && !lw && gw.current[kw.wa] === kw.ia,
        Bw = null === kw ? null : function(KK, wK, iK) {
          return nK(KK, wK, lK(KK, iK))
        }(kw.wa, kw.ia, Fw),
        Ki = (lw || nw) && null !== Bw ? kw : null,
        wi = yw && null !== sw ? (0, EK.g)(sw, Fw) : null;

      function ii(KK, wK) {
        let {
          wa: iK,
          ia: pK
        } = KK;
        const aK = `${iK}_${(0,jK.f)(pK)[0]}_${wK}`;
        vw((KK => ({
          ...KK,
          [kK(iK, pK)]: wK
        }))), Pw({
          kind: "piece",
          wa: iK,
          ia: aK
        }), ((KK, wK) => (0, EK.w)(KK, wK, Fw) || xw(KK, wK))(iK, aK) ? Qw((KK => ({
          ...KK,
          [iK]: aK
        }))) : (Xw[iK] && ew(iK), fw(iK, aK, !0))
      }

      function ai(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pK = wK === gw.current[KK],
          aK = Xw[KK] === wK,
          AK = (0, EK.w)(KK, wK, Fw),
          XK = !AK && (0, tw.d)(Zw, KK, wK),
          VK = AK || XK,
          QK = VK || pK ? [] : function(KK, wK, iK) {
            if ("cape" === KK) {
              const {
                needsSuperRankPerks: KK,
                rank: pK
              } = WK.j[wK];
              return [...KK && !(0, UK.c)(iK) ? [UK.t.rank] : [], ...void 0 === pK || iK.includes(pK) ? [] : [pK]]
            }
            return "nameColour" !== KK || (0, yK.Qc)(iK, wK) ? [] : [UK.t.rank]
          }(KK, wK, Sw),
          vK = 0 === QK.length;
        return (0, ZK.jsx)(Rw, {
          locked: XK,
          children: (0, ZK.jsxs)("div", {
            "data-pad-focusable": !0,
            className: rK()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: pK && !aK,
              TryingOnCharCustomPartWrapper: aK,
              DisabledCharCustomPartWrapper: !vK,
              CharCustomPartWrapperProfileEffect: "profileEffect" === KK
            }),
            onClick: () => {
              if (!vK) return iK = {
                wa: KK,
                ia: wK,
                missingRanks: QK,
                playerRanks: Sw,
                canBuy: yw
              }, void FK.NotificationProvider.showCustomPopup({
                body: KK => (0, ZK.jsx)(TK, {
                  ...iK,
                  closePopup: KK
                }),
                disableExitButton: !0
              });
              var iK;
              if (Pw({
                  kind: "piece",
                  wa: KK,
                  ia: wK
                }), VK) Qw((iK => {
                if (iK[KK] === wK) {
                  const wK = {
                    ...iK
                  };
                  return delete wK[KK], wK
                }
                return {
                  ...iK,
                  [KK]: wK
                }
              }));
              else {
                var pK;
                if (Xw[KK] && ew(KK), wK === gw.current[KK]) return;
                (Dw || null !== (pK = Lw.current) && void 0 !== pK && pK.isReady()) && fw(KK, wK, !0)
              }
            },
            children: ["profileEffect" === KK && (0, ZK.jsx)(hK.d, {
              profileEffect: wK,
              name: SK.getPlayerName(),
              cosmetics: SK.getPlayerCosmetics()
            }), "profileEffect" !== KK && (0, ZK.jsx)(DK.e, {
              wa: KK,
              ia: wK
            }), VK && (0, ZK.jsx)(bK.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), iK && (0, ZK.jsx)(bK.b, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, wK)
      }

      function Ai() {
        return (0, ZK.jsxs)(ZK.Fragment, {
          children: [!1, (0, ZK.jsx)(xK, {
            wornOutfit: (0, cK.n)(gw.current),
            onApply: KK => {
              ow(KK)
            }
          }), (0, ZK.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: Ew.map((KK => {
              let [wK, iK] = KK;
              const {
                cosmetics: pK
              } = iK, aK = (0, tK.e)(iK), AK = (0, EK.x)(pK, Fw), XK = !AK && function(KK, wK) {
                return Object.entries(wK).some((wK => {
                  let [iK, pK] = wK;
                  return (0, tw.d)(KK, iK, pK)
                }))
              }(Zw, pK), VK = AK || XK, QK = (0, cK.e)(aK, Xw), WK = !QK && (0, cK.e)(pK, gw.current);
              return (0, ZK.jsx)(Rw, {
                locked: XK,
                children: (0, ZK.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: rK()("CharacterPresetCard", {
                    CharacterPresetCardActive: WK,
                    CharacterPresetCardTryingOn: QK
                  }),
                  onClick: () => {
                    Pw({
                      kind: "characters",
                      setName: wK
                    }), VK && !(0, EK.B)(pK, Fw) ? function(KK) {
                      (0, cK.e)(KK, Xw) ? Qw({}): Qw({
                        ...KK
                      })
                    }(aK) : ow(aK)
                  },
                  children: [(0, ZK.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,NK.k)(wK)})`
                    }
                  }), VK && (0, ZK.jsx)(bK.b, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, wK)
            }))
          }), Ew.map((KK => {
            let [wK, {
              cosmetics: iK
            }] = KK;
            return (0, EK.B)(iK, Fw) && (0, ZK.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, EK.c)(iK).map((KK => {
                let [wK, iK] = KK;
                return ai(wK, iK)
              }))
            }, wK)
          }))]
        })
      }

      function Xi(KK) {
        return (0, ZK.jsxs)(ZK.Fragment, {
          children: [("cape" === KK || "nameColour" === KK) && !(0, UK.c)(Sw) && (0, ZK.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, ZK.jsx)(qK.k, {}), zK((0, qK.v)(Date.now()).unlockWithKey), yw && (0, ZK.jsx)(YK.k, {
              onClick: () => {
                mK()
              },
              children: zK("general:getItNow")
            })]
          }), "characters" === KK && Ai(), "emote" === KK && (0, ZK.jsx)(Aw, {
            emotes: zw.get("emote"),
            equippedEmoteIds: (0, EK.q)(gw.current.emote, Fw, xw),
            ownedPacks: Fw,
            onUpdateLoadout: KK => {
              const wK = (0, RK.h)(KK);
              var iK;
              gw.current = {
                ...gw.current,
                emote: wK
              }, SK.setPlayerCosmetics("emote", wK), iw(), iK = wK, Ow.current = iK, null !== Mw.current && clearTimeout(Mw.current), Mw.current = setTimeout(dw, 350)
            },
            onEmoteSelected: KK => {
              qw(KK), Pw({
                kind: "piece",
                wa: "emote",
                ia: KK
              })
            },
            onEquipPreviewSkin: () => {
              ! function(KK, wK) {
                for (const iK of QK.t)(0, tK.g)(iK) && KK(iK, "skin" === iK ? "skin_preview" : `${iK}_none`, !1);
                wK()
              }(fw, iw)
            }
          }), "characters" !== KK && "emote" !== KK && (wK = KK, (0, ZK.jsxs)(ZK.Fragment, {
            children: [!1, (0, ZK.jsx)("div", {
              className: rK()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === wK
              }),
              children: zw.get(wK).map((KK => {
                let {
                  ia: iK,
                  hasColours: pK
                } = KK;
                return ai(wK, iK, pK)
              }))
            })]
          }))]
        });
        var wK
      }
      return (0, ZK.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, ZK.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, ZK.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [Dw && (0, ZK.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, ZK.jsx)(JK.b, {
                cosmetics: {
                  ...gw.current,
                  ...Xw
                }
              })
            }), !Dw && (0, ZK.jsx)(IK.CharacterPreview, {
              ref: Lw,
              forcedCosmetics: Xw,
              Tr: Yw.id,
              emotePlaySeq: Yw.seq,
              nametag: Gw,
              ip: !0,
              loadingOutfit: SK.getPlayerCosmetics(),
              onReady: () => {
                for (const KK of QK.t) fw(KK, gw.current[KK], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                Jw(!0)
              }
            }), null !== Ki && (0, ZK.jsx)(Vw, {
              wa: Ki.wa,
              ia: Ki.ia,
              colourGroup: Bw,
              onPickColour: KK => {
                ii(Ki, KK)
              }
            }), null !== wi && (0, ZK.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, ZK.jsx)(jw, {
                get: wi
              })
            })]
          }), (0, ZK.jsx)("div", {
            ref: Hw,
            className: "CharCustomisPartSelectorWrapper",
            ...hw,
            children: fK.map((KK => {
              const wK = (0, rw.e)(KK, gw.current);
              return (0, ZK.jsxs)("section", {
                ref: bw(KK),
                className: rK()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !Nw(KK)
                }),
                children: [(0, ZK.jsxs)("h3", {
                  className: rK()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== wK
                  }),
                  children: [(0, ZK.jsx)(bK.b, {
                    name: vK.X[KK]
                  }), zK(vK._[KK]), null !== wK && (0, ZK.jsx)(Ww, {
                    name: wK
                  })]
                }), Nw(KK) && Xi(KK)]
              }, KK)
            }))
          })]
        })
      })
    }))
  },
  39494: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      f: () => XK
    });
    var pK = iK(2742),
      aK = iK(2018);
    const AK = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(KK, wK) {
        KK !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = KK;
        for (const [pK, aK] of wK) this.pending.set(pK, aK);
        if (null !== this.timer) return;
        const iK = this.lastSentAt + 1100 - Date.now();
        iK <= 0 ? this.send(KK) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), iK), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(KK) {
        const wK = Array.from(this.pending, (KK => {
          let [wK, iK] = KK;
          return {
            wa: wK,
            ia: iK
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const iK = ++this.sends;
        for (const {
            wa: aK
          }
          of wK) this.latestSend.set(aK, iK);
        const pK = KK => {
            for (const {
                wa: pK
              }
              of wK) this.latestSend.get(pK) === iK && (KK ? this.unsaved.delete(pK) : this.unsaved.set(pK, iK))
          },
          AK = this.heldWaiters;
        this.heldWaiters = [];
        const XK = aK.e.updateCosmetics(KK, wK).then((() => (pK(!0), !0)), (KK => (console.error("Failed to update cosmetics", KK), pK(!1), !1))),
          VK = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([VK, XK]).then((KK => {
          let [wK, iK] = KK;
          return this.sendsInFlight--, wK && iK
        })), this.inFlight.then((KK => {
          for (const wK of AK) wK(KK)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(KK) {
        return [...this.unsaved.values()].some((wK => wK > KK))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((KK => {
          this.heldWaiters.push(KK)
        }))
      }
    };

    function XK() {
      const KK = AK.sendCount;
      return {
        whenSaved: async () => {
          const wK = await AK.whenSaved();
          return AK.failedSince(KK) ? "failed" : wK ? "saved" : "unsaved"
        }
      }
    }

    function VK(KK, wK) {
      for (const [iK, pK] of wK) KK.setPlayerCosmetics(iK, pK);
      if (null === pK.gameBridge.latest("connectedGame").websocketUrl) AK.save(KK, wK);
      else
        for (const [iK, aK] of wK) pK.gameBridge.send("updateMyCosmetic", {
          wa: iK,
          ia: aK
        })
    }
  },
  39777: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK,
      e: () => tK,
      i: () => RK
    });
    var pK = iK(59),
      aK = iK(438),
      AK = iK(26),
      XK = iK(1353),
      VK = iK(5373),
      rK = iK(5382),
      QK = iK(29);
    let WK = null;

    function UK() {
      WK = null
    }

    function vK(KK) {
      const wK = KK.getOwnedCosmeticPacks(),
        iK = (0, rK.c)(KK.dailyDrop, wK);
      return (KK, pK) => (0, VK.w)(KK, pK, wK) || (0, rK.d)(iK, KK, pK)
    }

    function sK(KK, wK) {
      const iK = {};
      for (const pK of Object.keys(KK)) {
        const aK = KK[pK];
        void 0 !== aK && wK(pK, aK) && (iK[pK] = aK)
      }
      return iK
    }

    function jK(KK, wK) {
      return null === WK || (0, XK.B)(KK) !== aK.q.CUSTOMISATION || WK.account !== wK ? null : WK
    }

    function tK(KK) {
      (0, pK.useEffect)((() => {
        UK()
      }), []);
      const [wK] = (0, pK.useState)((() => {
        const wK = jK(AK.e.get("menuStack"), KK.whamm);
        if (null === wK) return null;
        const iK = function(KK, wK, iK, pK, aK) {
          const AK = {},
            XK = {};
          let VK = !1,
            rK = !1;
          for (const WK of Object.keys(KK)) {
            const QK = KK[WK];
            if (void 0 === QK || iK[WK] !== pK[WK]) continue;
            const UK = aK(WK, QK);
            wK[WK] !== QK || UK ? (AK[WK] = QK, XK[WK] = UK, VK ||= UK) : rK = !0
          }
          if (!VK) return {};
          if (!rK) return AK;
          const QK = {};
          for (const WK of Object.keys(AK)) XK[WK] && (QK[WK] = AK[WK]);
          return QK
        }(wK.triedOn, wK.lockedThen, wK.worn, KK.getPlayerCosmetics(), vK(KK));
        return {
          ...wK,
          triedOn: iK
        }
      }));
      return wK
    }

    function RK(KK, wK, iK) {
      const VK = (0, pK.useRef)({
        userContext: KK,
        state: wK,
        scrollTop: iK
      });
      VK.current = {
        userContext: KK,
        state: wK,
        scrollTop: iK
      }, (0, pK.useEffect)((() => () => {
        const KK = VK.current;
        ! function(KK, wK) {
          const iK = (0, XK.k)(KK, aK.q.CUSTOMISATION) && (0, XK.B)(KK) !== aK.q.CUSTOMISATION;
          WK = iK ? wK : null
        }(AK.e.get("menuStack"), function(KK, wK, iK, pK) {
          return {
            ...wK,
            account: KK.whamm,
            scrollTop: iK,
            worn: {
              ...KK.getPlayerCosmetics()
            },
            lockedThen: sK(wK.triedOn, pK)
          }
        }(KK.userContext, KK.state, KK.scrollTop(), vK(KK.userContext)))
      }), [])
    }
    QK.m.subscribe("appManagerUpdated|menuStack", (KK => {
      ! function(KK) {
        null === WK || (0, XK.k)(KK, aK.q.CUSTOMISATION) || (WK = null)
      }(KK)
    }))
  },
  39863: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK,
      e: () => rK,
      g: () => VK
    });
    var pK = iK(137);
    const aK = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let AK = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      XK = aK;
    new Map, new Map, new Map;

    function VK(KK) {
      var wK;
      return null !== (wK = (0, pK.b)(AK, KK)) && void 0 !== wK ? wK : null
    }

    function rK(KK) {
      var wK;
      return null !== (wK = (0, pK.b)(XK, KK)) && void 0 !== wK ? wK : null
    }

    function QK(KK, wK) {
      const iK = KK[wK];
      return void 0 === iK || null === ("pet" === wK ? VK(iK) : rK(iK)) ? null : iK
    }
  },
  45799: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => XK
    });
    var pK = iK(137),
      aK = iK(39863);

    function AK(KK, wK) {
      return "pet" === KK || "aura" === KK ? (0, aK.c)(wK, KK) : null
    }

    function XK(KK, wK) {
      var iK, AK, XK;
      return null !== (iK = null !== (AK = (0, pK.b)(KK, wK)) && void 0 !== AK ? AK : null === (XK = (0, aK.e)(wK)) || void 0 === XK ? void 0 : XK.ownInFirstPerson) && void 0 !== iK && iK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);