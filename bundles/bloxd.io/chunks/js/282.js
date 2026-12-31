export const id = 282;
export const ids = [282];
export const modules = {
  55616: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      CharacterCustomisationUI: () => lp
    });
    var EU = aU(76),
      cU = aU(4831),
      XU = aU(1482),
      dU = aU(1484),
      HU = aU(1423),
      sU = aU.n(HU),
      hU = aU(789),
      DU = aU(428),
      vU = aU(419),
      AU = aU(467),
      nU = aU(1609),
      MU = aU(3791),
      KU = aU(2125),
      VU = aU(5509),
      bU = aU(7992),
      CU = aU(5883),
      rU = aU(2820),
      TU = aU(2018),
      fU = aU(4987),
      WU = aU(28),
      qU = aU(55623),
      lU = aU(2116),
      RU = aU(4186),
      FU = aU(5874),
      PU = aU(4129),
      IU = aU(1932);
    aU(3828), aU(40427), aU(5890);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;

    function ZU(UU, pU) {
      for (const aU of hU.o) {
        if (!(0, KU.f)(aU)) continue;
        UU(aU, "skin" === aU ? "skin_preview" : `${aU}_none`, !1)
      }
      pU()
    }
    aU(6117);
    var xU = aU(2865),
      zU = aU(5924),
      BU = aU(3787),
      uU = aU(3436),
      YU = aU(2056),
      NU = aU(2265);
    class LU {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(UU) {
        null !== UU && UU !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = UU)
      }
      isFor(UU) {
        return null === this.accountId || this.accountId === UU
      }
      overlay(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return UU.map(((UU, aU) => {
          var EU, cU;
          return null !== (EU = null !== (cU = this.slots.get(aU)) && void 0 !== cU ? cU : pU.get(aU)) && void 0 !== EU ? EU : UU
        }))
      }
    }
    class GU extends uU.b {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new LU;
        super("saved outfits", (async pU => {
          const aU = UU.isFor(pU.whamm),
            EU = new Map(UU.slots),
            cU = await YU.e.getSavedOutfits(pU);
          return aU ? UU.overlay(cU, EU) : cU
        })), this.unsaved = UU, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(UU, pU) {
        var aU, EU;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(UU)) || this.unsaved.before.set(UU, null !== (aU = null === (EU = this.getState().data) || void 0 === EU ? void 0 : EU[UU]) && void 0 !== aU ? aU : {});
        this.unsaved.slots.set(UU, pU), this.update((aU => aU.map(((aU, EU) => EU === UU ? pU : aU)))), this.sending || this.sendUnsaved()
      }
      clear(UU) {
        this.save(UU, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let UU = !1;
        for (; this.unsaved.slots.size > 0;) {
          const aU = new Map(this.unsaved.slots);
          let EU = this.getState().accountId;
          try {
            const UU = await dU.userContextManager.getCurrentUserContext();
            if (EU = UU.whamm, this.unsaved.moveTo(UU.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: pU,
              data: cU
            } = this.getState();
            let XU = cU;
            pU === UU.whamm && null !== XU || (XU = this.unsaved.overlay(await YU.e.getSavedOutfits(UU)), this.refresh()), await YU.e.setSavedOutfits(UU, XU), this.unsaved.isFor(UU.whamm) && XU.forEach(((UU, pU) => {
              const EU = this.unsaved.slots.get(pU);
              void 0 === EU || EU === aU.get(pU) ? this.unsaved.before.delete(pU) : this.unsaved.before.set(pU, UU)
            }))
          } catch (pU) {
            if (console.error("Failed to save outfits", pU), this.getState().accountId === EU && [...this.unsaved.slots].every((UU => {
                let [pU, EU] = UU;
                return aU.get(pU) === EU
              }))) {
              const pU = [...aU.values()].every(bU.l);
              NU.k.showMessage({
                translationKey: pU ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const EU = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((UU => UU.map(((UU, pU) => {
                var aU;
                return null !== (aU = EU.get(pU)) && void 0 !== aU ? aU : UU
              })))), UU = !0
            }
          }
          for (const [UU, pU] of aU) this.unsaved.slots.get(UU) === pU && this.unsaved.slots.delete(UU)
        }
        this.sending = !1, UU && this.refresh()
      }
    }
    const SU = new GU;
    var iU = aU(1897),
      jU = aU(1455);

    function eU(UU) {
      let {
        wornOutfit: pU,
        onApply: aU
      } = UU;
      const {
        t: cU
      } = (0, nU.J)(), {
        accountId: dU,
        data: HU
      } = (0, uU.f)(SU, !1), {
        userContext: hU
      } = (0, XU.d)();

      function DU(UU) {
        var aU;
        (0, bU.d)(null !== (aU = SU.getState().data) && void 0 !== aU ? aU : [], pU, UU) ? NU.k.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): SU.save(UU, pU)
      }
      async function vU(UU, pU) {
        const aU = await iU.NotificationProvider.showPromptPopup({
            title: "homePage:deleteOutfitConfirm",
            confirmText: "general:delete",
            cancelText: "general:cancel",
            tone: "destructive"
          }).getResult(),
          {
            accountId: EU,
            data: cU
          } = SU.getState();
        !0 === aU && EU === dU && null !== cU && (0, bU.i)(cU[UU], pU) && SU.clear(UU)
      }
      return (0, EU.useEffect)((() => {
        SU.ensureLoaded()
      }), []), null === HU || dU !== hU.whamm ? null : (0, jU.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, jU.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: cU("homePage:myOutfits")
        }), (0, jU.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: HU.map(((UU, EU) => {
            const XU = (0, bU.l)(UU);
            return (0, jU.jsxs)("div", {
              className: sU()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !XU
              }),
              children: [(0, jU.jsxs)("div", {
                ...(0, TU.bb)(),
                role: XU ? "button" : "link",
                "data-pad-focusable": !0,
                className: sU()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: XU,
                  CharacterPresetCardActive: !XU && (0, bU.e)(UU, pU)
                }),
                onClick: () => {
                  XU ? DU(EU) : aU(UU)
                },
                children: [XU && (0, jU.jsxs)(jU.Fragment, {
                  children: [(0, jU.jsx)(IU.d, {
                    name: "plus"
                  }), cU("homePage:saveOutfit")]
                }), !XU && (0, jU.jsxs)(jU.Fragment, {
                  children: [(0, jU.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, jU.jsx)(BU.e, {
                      cosmetics: UU
                    })
                  }), (0, jU.jsx)(TU.V, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, bU.e)(pU, UU) || DU(EU)
                    },
                    children: cU("general:save")
                  })]
                })]
              }), !XU && (0, jU.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": cU("general:delete"),
                title: cU("general:delete"),
                onClick: () => {
                  vU(EU, UU)
                },
                children: (0, jU.jsx)(IU.d, {
                  name: "trash-can"
                })
              })]
            }, EU)
          }))
        })]
      })
    }
    var QU = aU(153),
      tU = aU(1901),
      JU = aU(4122);

    function yU(UU, pU, aU) {
      if ("cape" === UU) {
        const {
          needsSuperRankPerks: UU,
          rank: EU
        } = DU.d[pU];
        return [...UU && !(0, vU.d)(aU) ? [vU.t.rank] : [], ...void 0 === EU || aU.includes(EU) ? [] : [EU]]
      }
      return "nameColour" !== UU || (0, QU.id)(aU, pU) ? [] : [vU.t.rank]
    }

    function kU() {
      (0, JU.v)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function oU(UU, pU, aU, EU) {
      const cU = UU.find((UU => !(0, vU.i)(vU.p, UU)));
      if (void 0 === cU) return {
        title: aU.unlockWithKey,
        soldRankUnlocks: !0
      };
      if ("youtuber" === cU) return {
        title: "homePage:youtuberCape",
        subtitle: "homePage:youtuberCapeHow",
        textOpts: {
          subtitle: {
            tierRank: EU
          }
        },
        soldRankUnlocks: !1
      };
      const XU = {
        rank: DU.f[cU].chatTag[0].str
      };
      return {
        title: "homePage:creatorCape",
        subtitle: pU.some(DU.j) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
        textOpts: {
          title: XU,
          subtitle: {
            ...XU,
            tierRank: EU
          }
        },
        soldRankUnlocks: !1
      }
    }

    function gU(UU) {
      let {
        rX: pU,
        TX: aU,
        missingRanks: EU,
        playerRanks: cU,
        canBuy: XU,
        closePopup: dU
      } = UU;
      const {
        t: HU
      } = (0, nU.J)(), sU = (0, fU.q)(Date.now()), hU = vU.p.find((UU => cU.includes(UU.rank))), DU = HU((void 0 === hU ? sU : (0, fU.k)(hU.id)).nameKey), {
        title: AU,
        subtitle: MU,
        textOpts: KU,
        soldRankUnlocks: VU
      } = oU(EU, cU, sU, DU), bU = XU && VU;
      return (0, jU.jsx)(tU.i, {
        className: "RankLockedCosmeticPopup",
        title: AU,
        subtitle: MU,
        textOpts: KU,
        confirm: bU ? {
          text: "general:getItNow",
          onClick: () => {
            dU(), kU()
          }
        } : {
          text: "general:ok",
          onClick: dU
        },
        cancel: bU ? {
          text: "general:cancel",
          onClick: dU
        } : void 0,
        children: (0, jU.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, jU.jsx)(zU.c, {
            rX: pU,
            TX: aU
          })
        })
      })
    }
    var mU = aU(40021),
      wU = aU(5483);

    function OU(UU, pU) {
      const aU = (0, MU.k)(UU, pU);
      return void 0 === (null === aU || void 0 === aU ? void 0 : aU.colourGroup) ? null : `${aU.cosmeticPack}_${UU}_${aU.colourGroup}`
    }

    function Up(UU, pU) {
      const aU = new Set,
        EU = new Set,
        cU = new Set;
      for (const XU of Object.keys(MU.e[UU])) {
        const dU = OU(UU, XU);
        null !== dU && ((0, wU.u)(UU, XU, pU) ? (EU.add(dU), (0, wU.z)((0, MU.k)(UU, XU).cosmeticPack, pU) || cU.add(dU)) : aU.add(dU))
      }
      for (const XU of aU) EU.has(XU) && cU.add(XU);
      return cU
    }

    function pp(UU, pU, aU) {
      var EU;
      const cU = (0, MU.k)(UU, pU);
      if (void 0 === (null === cU || void 0 === cU ? void 0 : cU.colourGroup)) return null;
      const XU = null === (EU = lU.b[cU.cosmeticPack].colourGroups) || void 0 === EU ? void 0 : EU[cU.colourGroup];
      return !0 !== (null === XU || void 0 === XU ? void 0 : XU.showSwatchSelector) || aU.has(OU(UU, pU)) ? null : XU
    }

    function ap(UU, pU, aU) {
      return pp(UU, pU, Up(UU, aU))
    }

    function Ep(UU, pU, aU, EU) {
      return !(0, wU.u)(UU, pU, aU) || EU && null !== (0, wU.o)(UU, pU, aU)
    }

    function cp(UU, pU, aU, EU) {
      const cU = Up(UU, pU),
        XU = [],
        dU = Object.keys(MU.e[UU]).sort(((pU, aU) => {
          var EU, cU, XU, dU;
          return (null !== (EU = null === (cU = (0, MU.k)(UU, pU)) || void 0 === cU ? void 0 : cU.clientIdx) && void 0 !== EU ? EU : 0) - (null !== (XU = null === (dU = (0, MU.k)(UU, aU)) || void 0 === dU ? void 0 : dU.clientIdx) && void 0 !== XU ? XU : 0)
        }));
      for (const sU of dU) {
        var HU;
        if (!Ep(UU, sU, pU, aU)) continue;
        const dU = pp(UU, sU, cU),
          hU = (0, MU.g)(sU);
        if (null === dU || !hU) {
          XU.push({
            TX: sU,
            hasColours: !1
          });
          continue
        }
        const DU = (0, lU.h)(dU.colours),
          vU = null !== (HU = EU[OU(UU, sU)]) && void 0 !== HU ? HU : DU;
        (null === (0, MU.k)(UU, `${UU}_${hU[0]}_${vU}`) ? DU : vU).toString() === hU[1].toString() && XU.push({
          TX: sU,
          hasColours: !0
        })
      }
      return XU
    }
    var Xp = aU(40321),
      dp = aU(3799),
      Hp = aU(5915),
      sp = aU(1906);

    function hp(UU) {
      let {
        emotes: pU,
        equippedEmoteIds: aU,
        ownedPacks: EU,
        onUpdateLoadout: cU,
        onEmoteSelected: XU,
        onEquipPreviewSkin: dU
      } = UU;
      const {
        t: HU
      } = (0, nU.J)(), DU = new Set(aU), vU = aU.length >= hU.j;

      function AU(UU) {
        DU.has(UU) ? cU(aU.filter((pU => pU !== UU))) : vU || cU([...aU, UU])
      }
      return (0, jU.jsxs)(jU.Fragment, {
        children: [!1, (0, jU.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, jU.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: HU("emotes:equippedCount", {
              count: aU.length,
              max: hU.j
            })
          }), (0, jU.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: HU("emotes:loadoutHint")
          })]
        }), (0, jU.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: pU.map((UU => {
            var pU, cU;
            let {
              TX: dU
            } = UU;
            const hU = dU,
              DU = aU.indexOf(hU),
              nU = -1 !== DU,
              MU = (0, wU.u)("emote", hU, EU),
              KU = MU || !nU && vU;
            return (0, jU.jsxs)("div", {
              className: sU()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: nU
              }),
              "data-click-sound": "on",
              onClick: () => {
                XU(hU)
              },
              children: [(0, jU.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, jU.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,Hp.i)("emote",hU)})`
                  },
                  "aria-hidden": !0
                }), (0, jU.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (pU = null === (cU = (0, dp.g)(hU)) || void 0 === cU ? void 0 : cU.displayName) && void 0 !== pU ? pU : hU
                })]
              }), (0, jU.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [nU && (0, jU.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: DU + 1
                }), MU && (0, jU.jsx)(IU.d, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, jU.jsx)(sp.g, {
                  tooltipInner: (0, jU.jsx)(jU.Fragment, {
                    children: HU(nU ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, jU.jsx)("div", {
                    className: sU()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: KU,
                      EmoteCustomPartToggleEquipped: nU
                    }),
                    "data-click-sound": KU ? "off" : "on",
                    onClick: UU => {
                      UU.stopPropagation(), KU || AU(hU)
                    },
                    children: (0, jU.jsx)(IU.d, {
                      name: nU ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, hU)
          }))
        })]
      })
    }
    var Dp = aU(1651);

    function vp(UU) {
      var pU;
      let {
        rX: aU,
        TX: EU,
        colourGroup: cU,
        onPickColour: XU
      } = UU;
      const dU = null === (pU = (0, MU.g)(EU)) || void 0 === pU ? void 0 : pU[1].toString(),
        HU = cU.colours.map(((UU, pU) => ({
          colour: UU,
          index: pU
        }))).sort(((UU, pU) => UU.colour.order - pU.colour.order));
      return (0, jU.jsxs)(Dp.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, jU.jsx)(IU.d, {
          className: "CharCustomisationPiecePanelIcon",
          name: AU.Q[aU]
        }), (0, jU.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: HU.map((UU => {
            let {
              colour: pU,
              index: aU
            } = UU;
            return (0, jU.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${aU+1}`,
              className: sU()("CosmeticColorOption", {
                CosmeticColorOptionSelected: dU === aU.toString()
              }),
              style: {
                backgroundColor: `rgb(${pU.rbg.join(",")})`
              },
              onClick: () => {
                XU(aU)
              }
            }, pU.rbg.join())
          }))
        })]
      })
    }
    var Ap = aU(46355),
      np = aU(7609);

    function Mp(UU) {
      let {
        name: pU
      } = UU;
      const {
        t: aU
      } = (0, nU.J)(), {
        clientEscMenuOptions: EU
      } = (0, WU.o)(["clientEscMenuOptions"]), cU = EU.ownCosmeticsInFirstPerson;
      return (0, jU.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [aU("general:showInFirstPerson"), (0, jU.jsx)(np.b, {
          checked: (0, Ap.d)(cU, pU),
          onChange: UU => {
            WU.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...cU,
                [pU]: UU.target.checked
              }
            })
          }
        })]
      })
    }
    var Kp = aU(5847),
      Vp = aU(4937);
    const bp = {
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

    function Cp(UU) {
      let {
        get: {
          kind: pU,
          pack: aU
        }
      } = UU;
      const {
        t: EU
      } = (0, nU.J)();
      return (0, jU.jsxs)(TU.J, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, Kp.g)(aU, "triedOnGet")
        },
        children: [(0, jU.jsx)(IU.d, {
          name: "store"
        }), "characters" === pU ? EU("homePage:getPack", {
          name: (0, Vp.h)(aU)
        }) : EU(bp[pU])]
      })
    }
    var rp = aU(5489);

    function Tp(UU, pU) {
      return Object.entries(pU).some((pU => {
        let [aU, EU] = pU;
        return (0, rp.d)(UU, aU, EU)
      }))
    }

    function fp(UU) {
      let {
        locked: pU,
        children: aU
      } = UU;
      return pU ? (0, jU.jsx)(Wp, {
        children: aU
      }) : aU
    }

    function Wp(UU) {
      var pU;
      let {
        children: aU
      } = UU;
      const {
        t: EU
      } = (0, nU.J)(), {
        userContext: cU
      } = (0, XU.d)(), dU = null !== (pU = cU.dailyDrop) && void 0 !== pU && pU.hidden ? EU("dailyDrop:lockedFromHidden") : EU("dailyDrop:lockedFrom");
      return (0, jU.jsx)(sp.g, {
        tooltipInner: (0, jU.jsx)(jU.Fragment, {
          children: dU
        }),
        children: aU
      })
    }
    var qp = aU(40312);
    const lp = (0, EU.memo)((function(UU) {
      var pU, aU, HU, uU, YU, NU;
      let {
        sections: LU,
        jump: GU,
        onSectionShown: SU
      } = UU;
      const {
        t: QU
      } = (0, nU.J)(), {
        userContext: tU,
        isUserContextUpdating: JU
      } = (0, XU.d)(), oU = (0, cU.e)(), {
        gameState: Up
      } = (0, WU.o)(["gameState"]), pp = (0, qp.k)(tU), [Ep, dp] = (0, EU.useState)(null !== (pU = null === pp || void 0 === pp ? void 0 : pp.triedOn) && void 0 !== pU ? pU : {}), [Hp, sp] = (0, EU.useState)(null !== (aU = null === pp || void 0 === pp ? void 0 : pp.colourIdx) && void 0 !== aU ? aU : {}), [Dp, np] = (0, EU.useState)(null !== (HU = null === pp || void 0 === pp ? void 0 : pp.clicked) && void 0 !== HU ? HU : null), {
        previewEmote: Kp,
        triggerEmote: Vp
      } = (0, CU.f)(), bp = (0, EU.useRef)(hU.o.reduce(((UU, pU) => (UU[pU] = (0, VU.b)(pU), UU)), {})), Wp = (0, EU.useRef)(!1), lp = (0, EU.useRef)(null), {
        listRef: Rp,
        listProps: Fp,
        isSectionDrawn: Pp,
        sectionRef: Ip,
        scrollTop: Zp
      } = (0, Xp.f)(LU, GU, SU, null !== (uU = null === pp || void 0 === pp ? void 0 : pp.scrollTop) && void 0 !== uU ? uU : null);
      (0, qp.m)(tU, {
        triedOn: Ep,
        clicked: Dp,
        colourIdx: Hp
      }, Zp);
      const [xp, zp] = (0, EU.useState)(!1), Bp = (0, EU.useRef)(null), Yp = (0, EU.useRef)(null);

      function Np() {
        null !== Bp.current && (clearTimeout(Bp.current), Bp.current = null);
        const UU = Yp.current;
        null !== UU && (Yp.current = null, (0, mU.b)(tU, [
          ["emote", UU]
        ]))
      }

      function Lp(UU, pU, aU) {
        var EU;
        bp.current = {
          ...bp.current,
          [UU]: pU
        }, oU(), aU && (0, mU.b)(tU, [
          [UU, pU]
        ]);
        const cU = (0, MU.g)(pU),
          XU = OU(UU, pU);
        cU && null !== XU && sp((UU => ({
          ...UU,
          [XU]: parseInt(cU[1])
        }))), null !== (EU = lp.current) && void 0 !== EU && EU.isReady() && lp.current.updateCosmetic(UU, pU)
      }

      function Gp(UU) {
        (0, bU.e)(UU, Ep) ? dp({}): dp({
          ...UU
        })
      }

      function Sp(UU) {
        dp((pU => {
          const aU = {
            ...pU
          };
          return delete aU[UU], aU
        }))
      }

      function ip(UU) {
        Object.keys(Ep).length > 0 && dp({});
        const pU = (0, wU.m)(UU, bp.current, jp, Qp);
        for (const [aU, EU] of pU) Lp(aU, EU, !1);
        pU.length > 0 && (0, mU.b)(tU, pU)
      }(0, rU.b)("cosmeticsUpdated", (UU => {
        let pU = !1;
        for (const {
            local: aU,
            rX: EU,
            TX: cU
          }
          of UU) {
          if (!aU) return;
          pU = !0, Wp.current || Lp(EU, cU, !1), oU()
        }
        pU && (Wp.current = !0)
      })), (0, EU.useEffect)((() => {
        if (!JU) {
          for (const [UU, pU] of Object.entries(tU.getPlayerCosmetics())) Lp(UU, pU, !1);
          oU()
        }
      }), [JU]), (0, EU.useEffect)((() => () => {
        Np()
      }), []);
      const jp = tU.getOwnedCosmeticPacks(),
        ep = (0, rp.c)(tU.dailyDrop, jp),
        Qp = (UU, pU) => (0, rp.d)(ep, UU, pU),
        tp = (UU, pU) => (0, wU.u)(UU, pU, jp) || Qp(UU, pU),
        Jp = (0, xU.usePurchasesAllowed)(),
        yp = (0, EU.useMemo)((() => {
          const UU = new Map;
          for (const pU of LU) "characters" !== pU && UU.set(pU, cp(pU, jp, Jp, Hp));
          return UU
        }), [LU, jp, Jp, Hp]),
        kp = tU.getPlayerRanks(),
        op = tU === dU.NULL_USER_CONTEXT ? "" : tU.getPlayerName(),
        gp = null !== (YU = null !== (NU = Ep.nameColour) && void 0 !== NU ? NU : tU.getPlayerCosmetics().nameColour) && void 0 !== YU ? YU : DU.b,
        mp = (0, EU.useMemo)((() => ({
          name: op,
          ranks: kp,
          nameColour: gp
        })), [op, kp, gp]),
        wp = Object.entries(KU.c).filter((UU => {
          let [pU, aU] = UU;
          const EU = lU.b[aU.cosmeticPack],
            cU = (0, RU.B)(aU.cosmetics, jp) || (0, wU.D)(aU.cosmetics, jp),
            XU = void 0 !== (0, wU.f)(pU);
          return !!(EU.clientSelectable || XU || cU) && !((EU.purchasable || XU) && !cU && !Jp)
        })),
        Op = "piece" === (null === Dp || void 0 === Dp ? void 0 : Dp.kind) ? Dp : null,
        Ua = null !== Op && Ep[Op.rX] === Op.TX,
        pa = null !== Op && !Ua && bp.current[Op.rX] === Op.TX,
        aa = null === Op ? null : ap(Op.rX, Op.TX, jp),
        Ea = (Ua || pa) && null !== aa ? Op : null,
        ca = Jp && null !== Dp ? (0, wU.g)(Dp, jp) : null;

      function Xa(UU, pU) {
        let {
          rX: aU,
          TX: EU
        } = UU;
        const cU = `${aU}_${(0,MU.g)(EU)[0]}_${pU}`;
        sp((UU => ({
          ...UU,
          [OU(aU, EU)]: pU
        }))), np({
          kind: "piece",
          rX: aU,
          TX: cU
        }), tp(aU, cU) ? dp((UU => ({
          ...UU,
          [aU]: cU
        }))) : (Ep[aU] && Sp(aU), Lp(aU, cU, !0))
      }

      function da(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EU = pU === bp.current[UU],
          cU = Ep[UU] === pU,
          XU = (0, wU.u)(UU, pU, jp),
          dU = !XU && (0, rp.d)(ep, UU, pU),
          HU = XU || dU,
          hU = HU || EU ? [] : yU(UU, pU, kp),
          DU = 0 === hU.length;
        return (0, jU.jsx)(fp, {
          locked: dU,
          children: (0, jU.jsxs)("div", {
            "data-pad-focusable": !0,
            className: sU()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: EU && !cU,
              TryingOnCharCustomPartWrapper: cU,
              DisabledCharCustomPartWrapper: !DU,
              CharCustomPartWrapperProfileEffect: "profileEffect" === UU
            }),
            onClick: () => {
              if (!DU) return aU = {
                rX: UU,
                TX: pU,
                missingRanks: hU,
                playerRanks: kp,
                canBuy: Jp
              }, void iU.NotificationProvider.showCustomPopup({
                body: UU => (0, jU.jsx)(gU, {
                  ...aU,
                  closePopup: UU
                }),
                disableExitButton: !0
              });
              var aU;
              if (np({
                  kind: "piece",
                  rX: UU,
                  TX: pU
                }), HU) dp((aU => {
                if (aU[UU] === pU) {
                  const pU = {
                    ...aU
                  };
                  return delete pU[UU], pU
                }
                return {
                  ...aU,
                  [UU]: pU
                }
              }));
              else {
                var EU;
                if (Ep[UU] && Sp(UU), pU === bp.current[UU]) return;
                (xp || null !== (EU = lp.current) && void 0 !== EU && EU.isReady()) && Lp(UU, pU, !0)
              }
            },
            children: ["profileEffect" === UU && (0, jU.jsx)(FU.e, {
              profileEffect: pU,
              name: tU.getPlayerName(),
              cosmetics: tU.getPlayerCosmetics()
            }), "profileEffect" !== UU && (0, jU.jsx)(zU.c, {
              rX: UU,
              TX: pU
            }), HU && (0, jU.jsx)(IU.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), aU && (0, jU.jsx)(IU.d, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, pU)
      }

      function Ha(UU) {
        return (0, jU.jsxs)(jU.Fragment, {
          children: [("cape" === UU || "nameColour" === UU) && !(0, vU.d)(kp) && (0, jU.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, jU.jsx)(fU.h, {}), QU((0, fU.q)(Date.now()).unlockWithKey), Jp && (0, jU.jsx)(TU.j, {
              onClick: () => {
                kU()
              },
              children: QU("general:getItNow")
            })]
          }), "characters" === UU && (0, jU.jsxs)(jU.Fragment, {
            children: [!1, (0, jU.jsx)(eU, {
              wornOutfit: (0, bU.p)(bp.current),
              onApply: UU => {
                ip(UU)
              }
            }), (0, jU.jsx)("div", {
              className: "CharacterPresetsGrid",
              children: wp.map((UU => {
                let [pU, aU] = UU;
                const {
                  cosmetics: EU
                } = aU, cU = (0, KU.d)(aU), XU = (0, wU.x)(EU, jp), dU = !XU && Tp(ep, EU), HU = XU || dU, hU = (0, bU.e)(cU, Ep), DU = !hU && (0, bU.e)(EU, bp.current);
                return (0, jU.jsx)(fp, {
                  locked: dU,
                  children: (0, jU.jsxs)("div", {
                    "data-pad-focusable": !0,
                    className: sU()("CharacterPresetCard", {
                      CharacterPresetCardActive: DU,
                      CharacterPresetCardTryingOn: hU
                    }),
                    onClick: () => {
                      np({
                        kind: "characters",
                        setName: pU
                      }), HU && !(0, wU.D)(EU, jp) ? Gp(cU) : ip(cU)
                    },
                    children: [(0, jU.jsx)("div", {
                      className: "CharacterPresetCardPreview",
                      style: {
                        backgroundImage: `url(${(0,PU.g)(pU)})`
                      }
                    }), HU && (0, jU.jsx)(IU.d, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    })]
                  })
                }, pU)
              }))
            }), wp.map((UU => {
              let [pU, {
                cosmetics: aU
              }] = UU;
              return (0, wU.D)(aU, jp) && (0, jU.jsx)("div", {
                className: "CharCustomisationSectionItems",
                children: (0, wU.c)(aU).map((UU => {
                  let [pU, aU] = UU;
                  return da(pU, aU)
                }))
              }, pU)
            }))]
          }), "emote" === UU && (0, jU.jsx)(hp, {
            emotes: yp.get("emote"),
            equippedEmoteIds: (0, wU.p)(bp.current.emote, jp, Qp),
            ownedPacks: jp,
            onUpdateLoadout: UU => {
              const pU = (0, VU.g)(UU);
              var aU;
              bp.current = {
                ...bp.current,
                emote: pU
              }, tU.setPlayerCosmetics("emote", pU), oU(), aU = pU, Yp.current = aU, null !== Bp.current && clearTimeout(Bp.current), Bp.current = setTimeout(Np, 350)
            },
            onEmoteSelected: UU => {
              Vp(UU), np({
                kind: "piece",
                rX: "emote",
                TX: UU
              })
            },
            onEquipPreviewSkin: () => {
              ZU(Lp, oU)
            }
          }), "characters" !== UU && "emote" !== UU && (pU = UU, (0, jU.jsxs)(jU.Fragment, {
            children: [!1, (0, jU.jsx)("div", {
              className: sU()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === pU
              }),
              children: yp.get(pU).map((UU => {
                let {
                  TX: aU,
                  hasColours: EU
                } = UU;
                return da(pU, aU, EU)
              }))
            })]
          }))]
        });
        var pU
      }
      return (0, jU.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, jU.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, jU.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [xp && (0, jU.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, jU.jsx)(BU.e, {
                cosmetics: {
                  ...bp.current,
                  ...Ep
                }
              })
            }), !xp && (0, jU.jsx)(qU.CharacterPreview, {
              ref: lp,
              forcedCosmetics: Ep,
              rs: Kp.id,
              emotePlaySeq: Kp.seq,
              nametag: mp,
              ip: !0,
              loadingOutfit: tU.getPlayerCosmetics(),
              onReady: () => {
                for (const UU of hU.o) Lp(UU, bp.current[UU], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                zp(!0)
              }
            }), null !== Ea && (0, jU.jsx)(vp, {
              rX: Ea.rX,
              TX: Ea.TX,
              colourGroup: aa,
              onPickColour: UU => {
                Xa(Ea, UU)
              }
            }), null !== ca && (0, jU.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, jU.jsx)(Cp, {
                get: ca
              })
            })]
          }), (0, jU.jsx)("div", {
            ref: Rp,
            className: "CharCustomisPartSelectorWrapper",
            ...Fp,
            children: LU.map((UU => {
              const pU = (0, Ap.c)(UU, bp.current);
              return (0, jU.jsxs)("section", {
                ref: Ip(UU),
                className: sU()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !Pp(UU)
                }),
                children: [(0, jU.jsxs)("h3", {
                  className: sU()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== pU
                  }),
                  children: [(0, jU.jsx)(IU.d, {
                    name: AU.Q[UU]
                  }), QU(AU.T[UU]), null !== pU && (0, jU.jsx)(Mp, {
                    name: pU
                  })]
                }), Pp(UU) && Ha(UU)]
              }, UU)
            }))
          })]
        })
      })
    }))
  },
  40021: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      c: () => dU
    });
    var EU = aU(2760),
      cU = aU(2056);
    const XU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(UU, pU) {
        UU !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = UU;
        for (const [EU, cU] of pU) this.pending.set(EU, cU);
        if (null !== this.timer) return;
        const aU = this.lastSentAt + 1100 - Date.now();
        aU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), aU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const pU = Array.from(this.pending, (UU => {
          let [pU, aU] = UU;
          return {
            rX: pU,
            TX: aU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const aU = ++this.sends;
        for (const {
            rX: cU
          }
          of pU) this.latestSend.set(cU, aU);
        const EU = UU => {
            for (const {
                rX: EU
              }
              of pU) this.latestSend.get(EU) === aU && (UU ? this.unsaved.delete(EU) : this.unsaved.set(EU, aU))
          },
          XU = this.heldWaiters;
        this.heldWaiters = [];
        const dU = cU.e.updateCosmetics(UU, pU).then((() => (EU(!0), !0)), (UU => (console.error("Failed to update cosmetics", UU), EU(!1), !1))),
          HU = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([HU, dU]).then((UU => {
          let [pU, aU] = UU;
          return this.sendsInFlight--, pU && aU
        })), this.inFlight.then((UU => {
          for (const pU of XU) pU(UU)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(UU) {
        return [...this.unsaved.values()].some((pU => pU > UU))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((UU => {
          this.heldWaiters.push(UU)
        }))
      }
    };

    function dU() {
      const UU = XU.sendCount;
      return {
        whenSaved: async () => {
          const pU = await XU.whenSaved();
          return XU.failedSince(UU) ? "failed" : pU ? "saved" : "unsaved"
        }
      }
    }

    function HU(UU, pU) {
      for (const [aU, EU] of pU) UU.setPlayerCosmetics(aU, EU);
      if (null === EU.gameBridge.latest("connectedGame").websocketUrl) XU.save(UU, pU);
      else
        for (const [aU, cU] of pU) EU.gameBridge.send("updateMyCosmetic", {
          rX: aU,
          TX: cU
        })
    }
  },
  40312: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => CU,
      f: () => nU,
      g: () => bU,
      k: () => rU,
      m: () => fU
    });
    var EU = aU(76),
      cU = aU(467),
      XU = aU(28),
      dU = aU(1436),
      HU = aU(5483),
      sU = aU(5489),
      hU = aU(31);
    let DU = null;

    function vU(UU, pU) {
      const aU = (0, dU.m)(UU, cU.t.CUSTOMISATION) && (0, dU.B)(UU) !== cU.t.CUSTOMISATION;
      DU = aU ? pU : null
    }

    function AU(UU) {
      null === DU || (0, dU.m)(UU, cU.t.CUSTOMISATION) || (DU = null)
    }

    function nU() {
      DU = null
    }

    function MU(UU) {
      const pU = UU.getOwnedCosmeticPacks(),
        aU = (0, sU.c)(UU.dailyDrop, pU);
      return (UU, EU) => (0, HU.u)(UU, EU, pU) || (0, sU.d)(aU, UU, EU)
    }

    function KU(UU, pU) {
      const aU = {};
      for (const EU of Object.keys(UU)) {
        const cU = UU[EU];
        void 0 !== cU && pU(EU, cU) && (aU[EU] = cU)
      }
      return aU
    }

    function VU(UU, pU, aU, EU, cU) {
      const XU = {},
        dU = {};
      let HU = !1,
        sU = !1;
      for (const DU of Object.keys(UU)) {
        const hU = UU[DU];
        if (void 0 === hU || aU[DU] !== EU[DU]) continue;
        const vU = cU(DU, hU);
        pU[DU] !== hU || vU ? (XU[DU] = hU, dU[DU] = vU, HU ||= vU) : sU = !0
      }
      if (!HU) return {};
      if (!sU) return XU;
      const hU = {};
      for (const DU of Object.keys(XU)) dU[DU] && (hU[DU] = XU[DU]);
      return hU
    }

    function bU(UU, pU) {
      return null === DU || (0, dU.B)(UU) !== cU.t.CUSTOMISATION || DU.account !== pU ? null : DU
    }

    function CU(UU) {
      const pU = bU(XU.e.get("menuStack"), UU.whamm);
      if (null === pU) return null;
      const aU = VU(pU.triedOn, pU.lockedThen, pU.worn, UU.getPlayerCosmetics(), MU(UU));
      return {
        ...pU,
        triedOn: aU
      }
    }

    function rU(UU) {
      (0, EU.useEffect)((() => {
        nU()
      }), []);
      const [pU] = (0, EU.useState)((() => CU(UU)));
      return pU
    }

    function TU(UU, pU, aU, EU) {
      return {
        ...pU,
        account: UU.whamm,
        scrollTop: aU,
        worn: {
          ...UU.getPlayerCosmetics()
        },
        lockedThen: KU(pU.triedOn, EU)
      }
    }

    function fU(UU, pU, aU) {
      const cU = (0, EU.useRef)({
        userContext: UU,
        state: pU,
        scrollTop: aU
      });
      cU.current = {
        userContext: UU,
        state: pU,
        scrollTop: aU
      }, (0, EU.useEffect)((() => () => {
        const UU = cU.current;
        vU(XU.e.get("menuStack"), TU(UU.userContext, UU.state, UU.scrollTop(), MU(UU.userContext)))
      }), [])
    }
    hU.n.subscribe("appManagerUpdated|menuStack", (UU => {
      AU(UU)
    }))
  },
  40321: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      f: () => hU
    });
    var EU = aU(76);
    const cU = 48,
      XU = 2,
      dU = 30,
      HU = CSS.supports("content-visibility", "auto");

    function sU(UU, pU) {
      return 0 !== pU.seq && UU.includes(pU.tab) ? pU.tab : UU[0]
    }

    function hU(UU, pU, aU) {
      let hU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const DU = (0, EU.useRef)(null),
        vU = (0, EU.useRef)(null !== hU && void 0 !== hU ? hU : 0),
        AU = (0, EU.useRef)(hU),
        nU = (0, EU.useRef)(new Map),
        MU = (0, EU.useRef)(null),
        KU = (0, EU.useRef)(null),
        [VU, bU] = (0, EU.useState)(new Set);

      function CU() {
        null !== KU.current && (cancelAnimationFrame(KU.current), KU.current = null)
      }

      function rU(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dU;
        const HU = DU.current,
          sU = HU.scrollTop,
          hU = UU();
        HU.scrollTop = hU, vU.current = pU ? hU : HU.scrollTop;
        const AU = HU.scrollTop === sU ? EU + 1 : 0;
        if (cU <= 1 || AU > XU && (!pU || Math.abs(HU.scrollTop - hU) < 1)) return KU.current = null, void aU();
        KU.current = requestAnimationFrame((() => {
          rU(UU, pU, aU, AU, cU - 1)
        }))
      }

      function TU() {
        if (null !== KU.current) return;
        const pU = DU.current;
        vU.current = pU.scrollTop;
        const EU = pU.getBoundingClientRect().top,
          XU = pU.scrollTop + pU.clientHeight >= pU.scrollHeight - 2;
        let dU = UU[0];
        for (const aU of UU) {
          const UU = nU.current.get(aU);
          UU && (XU || UU.getBoundingClientRect().top <= EU + cU) && (dU = aU)
        }
        dU !== MU.current && (MU.current = dU, aU(dU))
      }
      return (0, EU.useEffect)((() => {
        if (HU) return;
        const UU = new Map;
        for (const [aU, EU] of nU.current) UU.set(EU, aU);
        const pU = new IntersectionObserver((pU => {
          const aU = pU.filter((UU => UU.isIntersecting));
          aU.length > 0 && bU((pU => {
            const EU = new Set(pU);
            for (const cU of aU) EU.add(UU.get(cU.target));
            return EU
          }))
        }), {
          root: DU.current,
          rootMargin: "100% 0px"
        });
        for (const aU of UU.keys()) pU.observe(aU);
        return () => {
          pU.disconnect()
        }
      }), [UU]), (0, EU.useLayoutEffect)((() => {
        const EU = AU.current;
        if (AU.current = null, null !== EU) return rU((() => EU), !0, TU), CU;
        const cU = 0 === pU.seq || UU.includes(pU.tab) || null === MU.current ? sU(UU, pU) : MU.current;
        MU.current = cU, aU(cU);
        const XU = nU.current.get(pU.tab);
        if (0 !== pU.seq && XU) {
          const UU = DU.current;
          rU((() => UU.scrollTop + XU.getBoundingClientRect().top - UU.getBoundingClientRect().top), !1, (() => {}))
        }
        return CU
      }), [pU]), {
        listRef: DU,
        scrollTop: () => vU.current,
        listProps: {
          onScroll: TU,
          onWheel: CU,
          onTouchStart: CU,
          onPointerDown: CU,
          onKeyDown: CU
        },
        isSectionDrawn: UU => HU || VU.has(UU),
        sectionRef: UU => pU => {
          pU ? nU.current.set(UU, pU) : nU.current.delete(UU)
        }
      }
    }
  },
  40413: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      h: () => sU,
      k: () => HU
    });
    var EU = aU(139);
    const cU = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let XU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      dU = cU;
    new Map, new Map, new Map;

    function HU(UU) {
      var pU;
      return null !== (pU = (0, EU.c)(XU, UU)) && void 0 !== pU ? pU : null
    }

    function sU(UU) {
      var pU;
      return null !== (pU = (0, EU.c)(dU, UU)) && void 0 !== pU ? pU : null
    }

    function hU(UU, pU) {
      const aU = UU[pU];
      return void 0 === aU || null === ("pet" === pU ? HU(aU) : sU(aU)) ? null : aU
    }
  },
  46355: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      d: () => dU
    });
    var EU = aU(139),
      cU = aU(40413);

    function XU(UU, pU) {
      return "pet" === UU || "aura" === UU ? (0, cU.d)(pU, UU) : null
    }

    function dU(UU, pU) {
      var aU, XU, dU;
      return null !== (aU = null !== (XU = (0, EU.c)(UU, pU)) && void 0 !== XU ? XU : null === (dU = (0, cU.h)(pU)) || void 0 === dU ? void 0 : dU.ownInFirstPerson) && void 0 !== aU && aU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);