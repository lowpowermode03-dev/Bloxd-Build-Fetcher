export const id = 279;
export const ids = [279];
export const modules = {
  55284: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      CharacterCustomisationUI: () => pH
    });
    var dm = Um(50),
      xm = Um(4741),
      Am = Um(1376),
      Dm = Um(1385),
      Bm = Um(1319),
      Pm = Um.n(Bm),
      Lm = Um(793),
      Fm = Um(451),
      hm = Um(436),
      bm = Um(483),
      am = Um(1471),
      km = Um(3741),
      Rm = Um(2061),
      lm = Um(5303),
      Im = Um(7828),
      Nm = Um(5648),
      sm = Um(2755),
      pm = Um(1946),
      Mm = Um(4850),
      Km = Um(14),
      Qm = Um(55289),
      qm = Um(2052),
      cm = Um(4105),
      Xm = Um(5635),
      tm = Um(4058),
      jm = Um(1844);
    Um(3784), Um(40125), Um(5655);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Um(5895);
    var Zm = Um(2803),
      Cm = Um(5691),
      nm = Um(3734),
      om = Um(3393),
      zm = Um(1988),
      Jm = Um(2202);
    class um {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(mm) {
        null !== mm && mm !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = mm)
      }
      isFor(mm) {
        return null === this.accountId || this.accountId === mm
      }
      overlay(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return mm.map(((mm, Um) => {
          var dm, xm;
          return null !== (dm = null !== (xm = this.slots.get(Um)) && void 0 !== xm ? xm : Hm.get(Um)) && void 0 !== dm ? dm : mm
        }))
      }
    }
    class Tm extends om.c {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new um;
        super("saved outfits", (async Hm => {
          const Um = mm.isFor(Hm.whamm),
            dm = new Map(mm.slots),
            xm = await zm.d.getSavedOutfits(Hm);
          return Um ? mm.overlay(xm, dm) : xm
        })), this.unsaved = mm, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(mm, Hm) {
        var Um, dm;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(mm)) || this.unsaved.before.set(mm, null !== (Um = null === (dm = this.getState().data) || void 0 === dm ? void 0 : dm[mm]) && void 0 !== Um ? Um : {});
        this.unsaved.slots.set(mm, Hm), this.update((Um => Um.map(((Um, dm) => dm === mm ? Hm : Um)))), this.sending || this.sendUnsaved()
      }
      clear(mm) {
        this.save(mm, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let mm = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Um = new Map(this.unsaved.slots);
          let dm = this.getState().accountId;
          try {
            const mm = await Dm.userContextManager.getCurrentUserContext();
            if (dm = mm.whamm, this.unsaved.moveTo(mm.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Hm,
              data: xm
            } = this.getState();
            let Am = xm;
            Hm === mm.whamm && null !== Am || (Am = this.unsaved.overlay(await zm.d.getSavedOutfits(mm)), this.refresh()), await zm.d.setSavedOutfits(mm, Am), this.unsaved.isFor(mm.whamm) && Am.forEach(((mm, Hm) => {
              const dm = this.unsaved.slots.get(Hm);
              void 0 === dm || dm === Um.get(Hm) ? this.unsaved.before.delete(Hm) : this.unsaved.before.set(Hm, mm)
            }))
          } catch (Hm) {
            if (console.error("Failed to save outfits", Hm), this.getState().accountId === dm && [...this.unsaved.slots].every((mm => {
                let [Hm, dm] = mm;
                return Um.get(Hm) === dm
              }))) {
              const Hm = [...Um.values()].every(Im.g);
              Jm.h.showMessage({
                translationKey: Hm ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const dm = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((mm => mm.map(((mm, Hm) => {
                var Um;
                return null !== (Um = dm.get(Hm)) && void 0 !== Um ? Um : mm
              })))), mm = !0
            }
          }
          for (const [mm, Hm] of Um) this.unsaved.slots.get(mm) === Hm && this.unsaved.slots.delete(mm)
        }
        this.sending = !1, mm && this.refresh()
      }
    }
    const em = new Tm;
    var Sm = Um(1814),
      rm = Um(1361);

    function gm(mm) {
      let {
        wornOutfit: Hm,
        onApply: Um
      } = mm;
      const {
        t: xm
      } = (0, am.I)(), {
        accountId: Dm,
        data: Bm
      } = (0, om.f)(em, !1), {
        userContext: Lm
      } = (0, Am.e)();

      function Fm(mm) {
        var Um;
        (0, Im.c)(null !== (Um = em.getState().data) && void 0 !== Um ? Um : [], Hm, mm) ? Jm.h.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): em.save(mm, Hm)
      }
      return (0, dm.useEffect)((() => {
        em.ensureLoaded()
      }), []), null === Bm || Dm !== Lm.whamm ? null : (0, rm.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, rm.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: xm("homePage:myOutfits")
        }), (0, rm.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Bm.map(((mm, dm) => {
            const Am = (0, Im.g)(mm);
            return (0, rm.jsxs)("div", {
              className: Pm()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Am
              }),
              children: [(0, rm.jsxs)("div", {
                ...(0, pm.gb)(),
                role: Am ? "button" : "link",
                "data-pad-focusable": !0,
                className: Pm()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Am,
                  CharacterPresetCardActive: !Am && (0, Im.d)(mm, Hm)
                }),
                onClick: () => {
                  Am ? Fm(dm) : Um(mm)
                },
                children: [Am && (0, rm.jsxs)(rm.Fragment, {
                  children: [(0, rm.jsx)(jm.d, {
                    name: "plus"
                  }), xm("homePage:saveOutfit")]
                }), !Am && (0, rm.jsxs)(rm.Fragment, {
                  children: [(0, rm.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, rm.jsx)(nm.c, {
                      cosmetics: mm
                    })
                  }), (0, rm.jsx)(pm.X, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, Im.d)(Hm, mm) || Fm(dm)
                    },
                    children: xm("general:save")
                  })]
                })]
              }), !Am && (0, rm.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": xm("general:delete"),
                title: xm("general:delete"),
                onClick: () => {
                  !async function(mm, Hm) {
                    const Um = await Sm.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: dm,
                        data: xm
                      } = em.getState();
                    !0 === Um && dm === Dm && null !== xm && (0, Im.f)(xm[mm], Hm) && em.clear(mm)
                  }(dm, mm)
                },
                children: (0, rm.jsx)(jm.d, {
                  name: "trash-can"
                })
              })]
            }, dm)
          }))
        })]
      })
    }
    var ym = Um(151),
      Em = Um(1820),
      Vm = Um(4052);

    function Wm() {
      (0, Vm.r)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function Om(mm) {
      let {
        Hx: Hm,
        Ux: Um,
        missingRanks: dm,
        playerRanks: xm,
        canBuy: Am,
        closePopup: Dm
      } = mm;
      const {
        t: Bm
      } = (0, am.I)(), Pm = (0, Mm.o)(Date.now()), Lm = hm.l.find((mm => xm.includes(mm.rank))), bm = Bm((void 0 === Lm ? Pm : (0, Mm.j)(Lm.id)).nameKey), {
        title: km,
        subtitle: Rm,
        textOpts: lm,
        soldRankUnlocks: Im
      } = function(mm, Hm, Um, dm) {
        const xm = mm.find((mm => !(0, hm.f)(hm.l, mm)));
        if (void 0 === xm) return {
          title: Um.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === xm) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: dm
            }
          },
          soldRankUnlocks: !1
        };
        const Am = {
          rank: Fm.k[xm].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Hm.some(Fm.p) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Am,
            subtitle: {
              ...Am,
              tierRank: dm
            }
          },
          soldRankUnlocks: !1
        }
      }(dm, xm, Pm, bm), Nm = Am && Im;
      return (0, rm.jsx)(Em.m, {
        className: "RankLockedCosmeticPopup",
        title: km,
        subtitle: Rm,
        textOpts: lm,
        confirm: Nm ? {
          text: "general:getItNow",
          onClick: () => {
            Dm(), Wm()
          }
        } : {
          text: "general:ok",
          onClick: Dm
        },
        cancel: Nm ? {
          text: "general:cancel",
          onClick: Dm
        } : void 0,
        children: (0, rm.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, rm.jsx)(Cm.e, {
            Hx: Hm,
            Ux: Um
          })
        })
      })
    }
    var fm = Um(39739),
      Gm = Um(5273);

    function wm(mm, Hm) {
      const Um = (0, km.i)(mm, Hm);
      return void 0 === (null === Um || void 0 === Um ? void 0 : Um.colourGroup) ? null : `${Um.cosmeticPack}_${mm}_${Um.colourGroup}`
    }

    function Ym(mm, Hm) {
      const Um = new Set,
        dm = new Set,
        xm = new Set;
      for (const Am of Object.keys(km.b[mm])) {
        const Dm = wm(mm, Am);
        null !== Dm && ((0, Gm.D)(mm, Am, Hm) ? (dm.add(Dm), (0, Gm.H)((0, km.i)(mm, Am).cosmeticPack, Hm) || xm.add(Dm)) : Um.add(Dm))
      }
      for (const Am of Um) dm.has(Am) && xm.add(Am);
      return xm
    }

    function im(mm, Hm, Um) {
      var dm;
      const xm = (0, km.i)(mm, Hm);
      if (void 0 === (null === xm || void 0 === xm ? void 0 : xm.colourGroup)) return null;
      const Am = null === (dm = qm.c[xm.cosmeticPack].colourGroups) || void 0 === dm ? void 0 : dm[xm.colourGroup];
      return !0 !== (null === Am || void 0 === Am ? void 0 : Am.showSwatchSelector) || Um.has(wm(mm, Hm)) ? null : Am
    }

    function mH(mm, Hm, Um, dm) {
      return !(0, Gm.D)(mm, Hm, Um) || dm && null !== (0, Gm.t)(mm, Hm, Um)
    }

    function HH(mm, Hm, Um, dm) {
      const xm = Ym(mm, Hm),
        Am = [],
        Dm = Object.keys(km.b[mm]).sort(((Hm, Um) => {
          var dm, xm, Am, Dm;
          return (null !== (dm = null === (xm = (0, km.i)(mm, Hm)) || void 0 === xm ? void 0 : xm.clientIdx) && void 0 !== dm ? dm : 0) - (null !== (Am = null === (Dm = (0, km.i)(mm, Um)) || void 0 === Dm ? void 0 : Dm.clientIdx) && void 0 !== Am ? Am : 0)
        }));
      for (const Pm of Dm) {
        var Bm;
        if (!mH(mm, Pm, Hm, Um)) continue;
        const Dm = im(mm, Pm, xm),
          Lm = (0, km.f)(Pm);
        if (null === Dm || !Lm) {
          Am.push({
            Ux: Pm,
            hasColours: !1
          });
          continue
        }
        const Fm = (0, qm.i)(Dm.colours),
          hm = null !== (Bm = dm[wm(mm, Pm)]) && void 0 !== Bm ? Bm : Fm;
        (null === (0, km.i)(mm, `${mm}_${Lm[0]}_${hm}`) ? Fm : hm).toString() === Lm[1].toString() && Am.push({
          Ux: Pm,
          hasColours: !0
        })
      }
      return Am
    }
    const UH = CSS.supports("content-visibility", "auto");
    var dH = Um(3750),
      xH = Um(5682),
      AH = Um(1822);

    function DH(mm) {
      let {
        emotes: Hm,
        equippedEmoteIds: Um,
        ownedPacks: dm,
        onUpdateLoadout: xm,
        onEmoteSelected: Am,
        onEquipPreviewSkin: Dm
      } = mm;
      const {
        t: Bm
      } = (0, am.I)(), Fm = new Set(Um), hm = Um.length >= Lm.j;
      return (0, rm.jsxs)(rm.Fragment, {
        children: [!1, (0, rm.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, rm.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Bm("emotes:equippedCount", {
              count: Um.length,
              max: Lm.j
            })
          }), (0, rm.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Bm("emotes:loadoutHint")
          })]
        }), (0, rm.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: Hm.map((mm => {
            var Hm, Dm;
            let {
              Ux: Lm
            } = mm;
            const bm = Lm,
              am = Um.indexOf(bm),
              km = -1 !== am,
              Rm = (0, Gm.D)("emote", bm, dm),
              lm = Rm || !km && hm;
            return (0, rm.jsxs)("div", {
              className: Pm()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: km
              }),
              "data-click-sound": "on",
              onClick: () => {
                Am(bm)
              },
              children: [(0, rm.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, rm.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,xH.f)("emote",bm)})`
                  },
                  "aria-hidden": !0
                }), (0, rm.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (Hm = null === (Dm = (0, dH.h)(bm)) || void 0 === Dm ? void 0 : Dm.displayName) && void 0 !== Hm ? Hm : bm
                })]
              }), (0, rm.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [km && (0, rm.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: am + 1
                }), Rm && (0, rm.jsx)(jm.d, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, rm.jsx)(AH.d, {
                  tooltipInner: (0, rm.jsx)(rm.Fragment, {
                    children: Bm(km ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, rm.jsx)("div", {
                    className: Pm()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: lm,
                      EmoteCustomPartToggleEquipped: km
                    }),
                    "data-click-sound": lm ? "off" : "on",
                    onClick: mm => {
                      mm.stopPropagation(), lm || function(mm) {
                        Fm.has(mm) ? xm(Um.filter((Hm => Hm !== mm))) : hm || xm([...Um, mm])
                      }(bm)
                    },
                    children: (0, rm.jsx)(jm.d, {
                      name: km ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, bm)
          }))
        })]
      })
    }
    var BH = Um(1544);

    function PH(mm) {
      var Hm;
      let {
        Hx: Um,
        Ux: dm,
        colourGroup: xm,
        onPickColour: Am
      } = mm;
      const Dm = null === (Hm = (0, km.f)(dm)) || void 0 === Hm ? void 0 : Hm[1].toString(),
        Bm = xm.colours.map(((mm, Hm) => ({
          colour: mm,
          index: Hm
        }))).sort(((mm, Hm) => mm.colour.order - Hm.colour.order));
      return (0, rm.jsxs)(BH.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, rm.jsx)(jm.d, {
          className: "CharCustomisationPiecePanelIcon",
          name: bm.R[Um]
        }), (0, rm.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: Bm.map((mm => {
            let {
              colour: Hm,
              index: Um
            } = mm;
            return (0, rm.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Um+1}`,
              className: Pm()("CosmeticColorOption", {
                CosmeticColorOptionSelected: Dm === Um.toString()
              }),
              style: {
                backgroundColor: `rgb(${Hm.rbg.join(",")})`
              },
              onClick: () => {
                Am(Um)
              }
            }, Hm.rbg.join())
          }))
        })]
      })
    }
    var LH = Um(46127),
      FH = Um(7428);

    function hH(mm) {
      let {
        name: Hm
      } = mm;
      const {
        t: Um
      } = (0, am.I)(), {
        clientEscMenuOptions: dm
      } = (0, Km.l)(["clientEscMenuOptions"]), xm = dm.ownCosmeticsInFirstPerson;
      return (0, rm.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [Um("general:showInFirstPerson"), (0, rm.jsx)(FH.b, {
          checked: (0, LH.e)(xm, Hm),
          onChange: mm => {
            Km.d.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...xm,
                [Hm]: mm.target.checked
              }
            })
          }
        })]
      })
    }
    var bH = Um(5596),
      aH = Um(4815);
    const kH = {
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

    function RH(mm) {
      let {
        get: {
          kind: Hm,
          pack: Um
        }
      } = mm;
      const {
        t: dm
      } = (0, am.I)();
      return (0, rm.jsxs)(pm.K, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, bH.c)(Um, "triedOnGet")
        },
        children: [(0, rm.jsx)(jm.d, {
          name: "store"
        }), "characters" === Hm ? dm("homePage:getPack", {
          name: (0, aH.i)(Um)
        }) : dm(kH[Hm])]
      })
    }
    var lH = Um(5280);

    function IH(mm) {
      let {
        locked: Hm,
        children: Um
      } = mm;
      return Hm ? (0, rm.jsx)(NH, {
        children: Um
      }) : Um
    }

    function NH(mm) {
      var Hm;
      let {
        children: Um
      } = mm;
      const {
        t: dm
      } = (0, am.I)(), {
        userContext: xm
      } = (0, Am.e)(), Dm = null !== (Hm = xm.dailyDrop) && void 0 !== Hm && Hm.hidden ? dm("dailyDrop:lockedFromHidden") : dm("dailyDrop:lockedFrom");
      return (0, rm.jsx)(AH.d, {
        tooltipInner: (0, rm.jsx)(rm.Fragment, {
          children: Dm
        }),
        children: Um
      })
    }
    var sH = Um(40001);
    const pH = (0, dm.memo)((function(mm) {
      var Hm, Um, Bm, om, zm, Jm;
      let {
        sections: um,
        jump: Tm,
        onSectionShown: em
      } = mm;
      const {
        t: Em
      } = (0, am.I)(), {
        userContext: Vm,
        isUserContextUpdating: mH
      } = (0, Am.e)(), dH = (0, xm.e)(), {
        gameState: xH
      } = (0, Km.l)(["gameState"]), AH = (0, sH.c)(Vm), [BH, FH] = (0, dm.useState)(null !== (Hm = null === AH || void 0 === AH ? void 0 : AH.triedOn) && void 0 !== Hm ? Hm : {}), [bH, aH] = (0, dm.useState)(null !== (Um = null === AH || void 0 === AH ? void 0 : AH.colourIdx) && void 0 !== Um ? Um : {}), [kH, NH] = (0, dm.useState)(null !== (Bm = null === AH || void 0 === AH ? void 0 : AH.clicked) && void 0 !== Bm ? Bm : null), {
        previewEmote: pH,
        triggerEmote: MH
      } = (0, Nm.g)(), KH = (0, dm.useRef)(Lm.q.reduce(((mm, Hm) => (mm[Hm] = (0, lm.b)(Hm), mm)), {})), QH = (0, dm.useRef)(!1), qH = (0, dm.useRef)(null), {
        listRef: cH,
        listProps: vH,
        isSectionDrawn: XH,
        sectionRef: tH,
        scrollTop: jH
      } = function(mm, Hm, Um) {
        let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Am = (0, dm.useRef)(null),
          Dm = (0, dm.useRef)(null !== xm && void 0 !== xm ? xm : 0),
          Bm = (0, dm.useRef)(xm),
          Pm = (0, dm.useRef)(new Map),
          Lm = (0, dm.useRef)(null),
          Fm = (0, dm.useRef)(null),
          [hm, bm] = (0, dm.useState)(new Set);

        function am() {
          null !== Fm.current && (cancelAnimationFrame(Fm.current), Fm.current = null)
        }

        function km(mm, Hm, Um) {
          let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const Bm = Am.current,
            Pm = Bm.scrollTop,
            Lm = mm();
          Bm.scrollTop = Lm, Dm.current = Hm ? Lm : Bm.scrollTop;
          const hm = Bm.scrollTop === Pm ? dm + 1 : 0;
          if (xm <= 1 || hm > 2 && (!Hm || Math.abs(Bm.scrollTop - Lm) < 1)) return Fm.current = null, void Um();
          Fm.current = requestAnimationFrame((() => {
            km(mm, Hm, Um, hm, xm - 1)
          }))
        }

        function Rm() {
          if (null !== Fm.current) return;
          const Hm = Am.current;
          Dm.current = Hm.scrollTop;
          const dm = Hm.getBoundingClientRect().top,
            xm = Hm.scrollTop + Hm.clientHeight >= Hm.scrollHeight - 2;
          let Bm = mm[0];
          for (const Um of mm) {
            const mm = Pm.current.get(Um);
            mm && (xm || mm.getBoundingClientRect().top <= dm + 48) && (Bm = Um)
          }
          Bm !== Lm.current && (Lm.current = Bm, Um(Bm))
        }
        return (0, dm.useEffect)((() => {
          if (UH) return;
          const mm = new Map;
          for (const [Um, dm] of Pm.current) mm.set(dm, Um);
          const Hm = new IntersectionObserver((Hm => {
            const Um = Hm.filter((mm => mm.isIntersecting));
            Um.length > 0 && bm((Hm => {
              const dm = new Set(Hm);
              for (const xm of Um) dm.add(mm.get(xm.target));
              return dm
            }))
          }), {
            root: Am.current,
            rootMargin: "100% 0px"
          });
          for (const Um of mm.keys()) Hm.observe(Um);
          return () => {
            Hm.disconnect()
          }
        }), [mm]), (0, dm.useLayoutEffect)((() => {
          var dm;
          const xm = Bm.current;
          if (Bm.current = null, null !== xm) return km((() => xm), !0, Rm), am;
          const Dm = 0 === Hm.seq ? mm[0] : mm.includes(Hm.tab) ? Hm.tab : null !== (dm = Lm.current) && void 0 !== dm ? dm : mm[0];
          Lm.current = Dm, Um(Dm);
          const Fm = Pm.current.get(Hm.tab);
          if (0 !== Hm.seq && Fm) {
            const mm = Am.current;
            km((() => mm.scrollTop + Fm.getBoundingClientRect().top - mm.getBoundingClientRect().top), !1, (() => {}))
          }
          return am
        }), [Hm]), {
          listRef: Am,
          scrollTop: () => Dm.current,
          listProps: {
            onScroll: Rm,
            onWheel: am,
            onTouchStart: am,
            onPointerDown: am,
            onKeyDown: am
          },
          isSectionDrawn: mm => UH || hm.has(mm),
          sectionRef: mm => Hm => {
            Hm ? Pm.current.set(mm, Hm) : Pm.current.delete(mm)
          }
        }
      }(um, Tm, em, null !== (om = null === AH || void 0 === AH ? void 0 : AH.scrollTop) && void 0 !== om ? om : null);
      (0, sH.f)(Vm, {
        triedOn: BH,
        clicked: kH,
        colourIdx: bH
      }, jH);
      const [ZH, CH] = (0, dm.useState)(!1), nH = (0, dm.useRef)(null), oH = (0, dm.useRef)(null);

      function zH() {
        null !== nH.current && (clearTimeout(nH.current), nH.current = null);
        const mm = oH.current;
        null !== mm && (oH.current = null, (0, fm.b)(Vm, [
          ["emote", mm]
        ]))
      }

      function JH(mm, Hm, Um) {
        var dm;
        KH.current = {
          ...KH.current,
          [mm]: Hm
        }, dH(), Um && (0, fm.b)(Vm, [
          [mm, Hm]
        ]);
        const xm = (0, km.f)(Hm),
          Am = wm(mm, Hm);
        xm && null !== Am && aH((mm => ({
          ...mm,
          [Am]: parseInt(xm[1])
        }))), null !== (dm = qH.current) && void 0 !== dm && dm.isReady() && qH.current.updateCosmetic(mm, Hm)
      }

      function uH(mm) {
        FH((Hm => {
          const Um = {
            ...Hm
          };
          return delete Um[mm], Um
        }))
      }

      function TH(mm) {
        Object.keys(BH).length > 0 && FH({});
        const Hm = (0, Gm.q)(mm, KH.current, eH, rH);
        for (const [Um, dm] of Hm) JH(Um, dm, !1);
        Hm.length > 0 && (0, fm.b)(Vm, Hm)
      }(0, sm.b)("cosmeticsUpdated", (mm => {
        let Hm = !1;
        for (const {
            local: Um,
            Hx: dm,
            Ux: xm
          }
          of mm) {
          if (!Um) return;
          Hm = !0, QH.current || JH(dm, xm, !1), dH()
        }
        Hm && (QH.current = !0)
      })), (0, dm.useEffect)((() => {
        if (!mH) {
          for (const [mm, Hm] of Object.entries(Vm.getPlayerCosmetics())) JH(mm, Hm, !1);
          dH()
        }
      }), [mH]), (0, dm.useEffect)((() => () => {
        zH()
      }), []);
      const eH = Vm.getOwnedCosmeticPacks(),
        SH = (0, lH.e)(Vm.dailyDrop, eH),
        rH = (mm, Hm) => (0, lH.h)(SH, mm, Hm),
        gH = (0, Zm.usePurchasesAllowed)(),
        yH = (0, dm.useMemo)((() => {
          const mm = new Map;
          for (const Hm of um) "characters" !== Hm && mm.set(Hm, HH(Hm, eH, gH, bH));
          return mm
        }), [um, eH, gH, bH]),
        EH = Vm.getPlayerRanks(),
        VH = Vm === Dm.NULL_USER_CONTEXT ? "" : Vm.getPlayerName(),
        WH = null !== (zm = null !== (Jm = BH.nameColour) && void 0 !== Jm ? Jm : Vm.getPlayerCosmetics().nameColour) && void 0 !== zm ? zm : Fm.e,
        OH = (0, dm.useMemo)((() => ({
          name: VH,
          ranks: EH,
          nameColour: WH
        })), [VH, EH, WH]),
        fH = Object.entries(Rm.c).filter((mm => {
          let [Hm, Um] = mm;
          const dm = qm.c[Um.cosmeticPack],
            xm = (0, cm.z)(Um.cosmetics, eH) || (0, Gm.J)(Um.cosmetics, eH),
            Am = void 0 !== (0, Gm.i)(Hm);
          return !!(dm.clientSelectable || Am || xm) && !((dm.purchasable || Am) && !xm && !gH)
        })),
        GH = "piece" === (null === kH || void 0 === kH ? void 0 : kH.kind) ? kH : null,
        wH = null !== GH && BH[GH.Hx] === GH.Ux,
        YH = null !== GH && !wH && KH.current[GH.Hx] === GH.Ux,
        iH = null === GH ? null : function(mm, Hm, Um) {
          return im(mm, Hm, Ym(mm, Um))
        }(GH.Hx, GH.Ux, eH),
        mU = (wH || YH) && null !== iH ? GH : null,
        HU = gH && null !== kH ? (0, Gm.m)(kH, eH) : null;

      function UU(mm, Hm) {
        let {
          Hx: Um,
          Ux: dm
        } = mm;
        const xm = `${Um}_${(0,km.f)(dm)[0]}_${Hm}`;
        aH((mm => ({
          ...mm,
          [wm(Um, dm)]: Hm
        }))), NH({
          kind: "piece",
          Hx: Um,
          Ux: xm
        }), ((mm, Hm) => (0, Gm.D)(mm, Hm, eH) || rH(mm, Hm))(Um, xm) ? FH((mm => ({
          ...mm,
          [Um]: xm
        }))) : (BH[Um] && uH(Um), JH(Um, xm, !0))
      }

      function dU(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dm = Hm === KH.current[mm],
          xm = BH[mm] === Hm,
          Am = (0, Gm.D)(mm, Hm, eH),
          Dm = !Am && (0, lH.h)(SH, mm, Hm),
          Bm = Am || Dm,
          Lm = Bm || dm ? [] : function(mm, Hm, Um) {
            if ("cape" === mm) {
              const {
                needsSuperRankPerks: mm,
                rank: dm
              } = Fm.j[Hm];
              return [...mm && !(0, hm.c)(Um) ? [hm.p.rank] : [], ...void 0 === dm || Um.includes(dm) ? [] : [dm]]
            }
            return "nameColour" !== mm || (0, ym.Tc)(Um, Hm) ? [] : [hm.p.rank]
          }(mm, Hm, EH),
          bm = 0 === Lm.length;
        return (0, rm.jsx)(IH, {
          locked: Dm,
          children: (0, rm.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Pm()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: dm && !xm,
              TryingOnCharCustomPartWrapper: xm,
              DisabledCharCustomPartWrapper: !bm,
              CharCustomPartWrapperProfileEffect: "profileEffect" === mm
            }),
            onClick: () => {
              if (!bm) return Um = {
                Hx: mm,
                Ux: Hm,
                missingRanks: Lm,
                playerRanks: EH,
                canBuy: gH
              }, void Sm.NotificationProvider.showCustomPopup({
                body: mm => (0, rm.jsx)(Om, {
                  ...Um,
                  closePopup: mm
                }),
                disableExitButton: !0
              });
              var Um;
              if (NH({
                  kind: "piece",
                  Hx: mm,
                  Ux: Hm
                }), Bm) FH((Um => {
                if (Um[mm] === Hm) {
                  const Hm = {
                    ...Um
                  };
                  return delete Hm[mm], Hm
                }
                return {
                  ...Um,
                  [mm]: Hm
                }
              }));
              else {
                var dm;
                if (BH[mm] && uH(mm), Hm === KH.current[mm]) return;
                (ZH || null !== (dm = qH.current) && void 0 !== dm && dm.isReady()) && JH(mm, Hm, !0)
              }
            },
            children: ["profileEffect" === mm && (0, rm.jsx)(Xm.e, {
              profileEffect: Hm,
              name: Vm.getPlayerName(),
              cosmetics: Vm.getPlayerCosmetics()
            }), "profileEffect" !== mm && (0, rm.jsx)(Cm.e, {
              Hx: mm,
              Ux: Hm
            }), Bm && (0, rm.jsx)(jm.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Um && (0, rm.jsx)(jm.d, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, Hm)
      }

      function xU() {
        return (0, rm.jsxs)(rm.Fragment, {
          children: [!1, (0, rm.jsx)(gm, {
            wornOutfit: (0, Im.j)(KH.current),
            onApply: mm => {
              TH(mm)
            }
          }), (0, rm.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: fH.map((mm => {
              let [Hm, Um] = mm;
              const {
                cosmetics: dm
              } = Um, xm = (0, Rm.f)(Um), Am = (0, Gm.F)(dm, eH), Dm = !Am && function(mm, Hm) {
                return Object.entries(Hm).some((Hm => {
                  let [Um, dm] = Hm;
                  return (0, lH.h)(mm, Um, dm)
                }))
              }(SH, dm), Bm = Am || Dm, Lm = (0, Im.d)(xm, BH), Fm = !Lm && (0, Im.d)(dm, KH.current);
              return (0, rm.jsx)(IH, {
                locked: Dm,
                children: (0, rm.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Pm()("CharacterPresetCard", {
                    CharacterPresetCardActive: Fm,
                    CharacterPresetCardTryingOn: Lm
                  }),
                  onClick: () => {
                    NH({
                      kind: "characters",
                      setName: Hm
                    }), Bm && !(0, Gm.J)(dm, eH) ? function(mm) {
                      (0, Im.d)(mm, BH) ? FH({}): FH({
                        ...mm
                      })
                    }(xm) : TH(xm)
                  },
                  children: [(0, rm.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,tm.j)(Hm)})`
                    }
                  }), Bm && (0, rm.jsx)(jm.d, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, Hm)
            }))
          }), fH.map((mm => {
            let [Hm, {
              cosmetics: Um
            }] = mm;
            return (0, Gm.J)(Um, eH) && (0, rm.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Gm.e)(Um).map((mm => {
                let [Hm, Um] = mm;
                return dU(Hm, Um)
              }))
            }, Hm)
          }))]
        })
      }

      function AU(mm) {
        return (0, rm.jsxs)(rm.Fragment, {
          children: [("cape" === mm || "nameColour" === mm) && !(0, hm.c)(EH) && (0, rm.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, rm.jsx)(Mm.g, {}), Em((0, Mm.o)(Date.now()).unlockWithKey), gH && (0, rm.jsx)(pm.h, {
              onClick: () => {
                Wm()
              },
              children: Em("general:getItNow")
            })]
          }), "characters" === mm && xU(), "emote" === mm && (0, rm.jsx)(DH, {
            emotes: yH.get("emote"),
            equippedEmoteIds: (0, Gm.u)(KH.current.emote, eH, rH),
            ownedPacks: eH,
            onUpdateLoadout: mm => {
              const Hm = (0, lm.i)(mm);
              var Um;
              KH.current = {
                ...KH.current,
                emote: Hm
              }, Vm.setPlayerCosmetics("emote", Hm), dH(), Um = Hm, oH.current = Um, null !== nH.current && clearTimeout(nH.current), nH.current = setTimeout(zH, 350)
            },
            onEmoteSelected: mm => {
              MH(mm), NH({
                kind: "piece",
                Hx: "emote",
                Ux: mm
              })
            },
            onEquipPreviewSkin: () => {
              ! function(mm, Hm) {
                for (const Um of Lm.q)(0, Rm.i)(Um) && mm(Um, "skin" === Um ? "skin_preview" : `${Um}_none`, !1);
                Hm()
              }(JH, dH)
            }
          }), "characters" !== mm && "emote" !== mm && (Hm = mm, (0, rm.jsxs)(rm.Fragment, {
            children: [!1, (0, rm.jsx)("div", {
              className: Pm()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === Hm
              }),
              children: yH.get(Hm).map((mm => {
                let {
                  Ux: Um,
                  hasColours: dm
                } = mm;
                return dU(Hm, Um, dm)
              }))
            })]
          }))]
        });
        var Hm
      }
      return (0, rm.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, rm.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, rm.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [ZH && (0, rm.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, rm.jsx)(nm.c, {
                cosmetics: {
                  ...KH.current,
                  ...BH
                }
              })
            }), !ZH && (0, rm.jsx)(Qm.CharacterPreview, {
              ref: qH,
              forcedCosmetics: BH,
              dL: pH.id,
              emotePlaySeq: pH.seq,
              nametag: OH,
              xx: !0,
              loadingOutfit: Vm.getPlayerCosmetics(),
              onReady: () => {
                for (const mm of Lm.q) JH(mm, KH.current[mm], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                CH(!0)
              }
            }), null !== mU && (0, rm.jsx)(PH, {
              Hx: mU.Hx,
              Ux: mU.Ux,
              colourGroup: iH,
              onPickColour: mm => {
                UU(mU, mm)
              }
            }), null !== HU && (0, rm.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, rm.jsx)(RH, {
                get: HU
              })
            })]
          }), (0, rm.jsx)("div", {
            ref: cH,
            className: "CharCustomisPartSelectorWrapper",
            ...vH,
            children: um.map((mm => {
              const Hm = (0, LH.c)(mm, KH.current);
              return (0, rm.jsxs)("section", {
                ref: tH(mm),
                className: Pm()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !XH(mm)
                }),
                children: [(0, rm.jsxs)("h3", {
                  className: Pm()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== Hm
                  }),
                  children: [(0, rm.jsx)(jm.d, {
                    name: bm.R[mm]
                  }), Em(bm.V[mm]), null !== Hm && (0, rm.jsx)(hH, {
                    name: Hm
                  })]
                }), XH(mm) && AU(mm)]
              }, mm)
            }))
          })]
        })
      })
    }))
  },
  39739: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      e: () => Dm
    });
    var dm = Um(2704),
      xm = Um(1988);
    const Am = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(mm, Hm) {
        mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
        for (const [dm, xm] of Hm) this.pending.set(dm, xm);
        if (null !== this.timer) return;
        const Um = this.lastSentAt + 1100 - Date.now();
        Um <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Um), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(mm) {
        const Hm = Array.from(this.pending, (mm => {
          let [Hm, Um] = mm;
          return {
            Hx: Hm,
            Ux: Um
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Um = ++this.sends;
        for (const {
            Hx: xm
          }
          of Hm) this.latestSend.set(xm, Um);
        const dm = mm => {
            for (const {
                Hx: dm
              }
              of Hm) this.latestSend.get(dm) === Um && (mm ? this.unsaved.delete(dm) : this.unsaved.set(dm, Um))
          },
          Am = this.heldWaiters;
        this.heldWaiters = [];
        const Dm = xm.d.updateCosmetics(mm, Hm).then((() => (dm(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), dm(!1), !1))),
          Bm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Bm, Dm]).then((mm => {
          let [Hm, Um] = mm;
          return this.sendsInFlight--, Hm && Um
        })), this.inFlight.then((mm => {
          for (const Hm of Am) Hm(mm)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(mm) {
        return [...this.unsaved.values()].some((Hm => Hm > mm))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((mm => {
          this.heldWaiters.push(mm)
        }))
      }
    };

    function Dm() {
      const mm = Am.sendCount;
      return {
        whenSaved: async () => {
          const Hm = await Am.whenSaved();
          return Am.failedSince(mm) ? "failed" : Hm ? "saved" : "unsaved"
        }
      }
    }

    function Bm(mm, Hm) {
      for (const [Um, dm] of Hm) mm.setPlayerCosmetics(Um, dm);
      if (null === dm.gameBridge.latest("connectedGame").websocketUrl) Am.save(mm, Hm);
      else
        for (const [Um, xm] of Hm) dm.gameBridge.send("updateMyCosmetic", {
          Hx: Um,
          Ux: xm
        })
    }
  },
  40001: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm,
      c: () => Rm,
      f: () => lm
    });
    var dm = Um(50),
      xm = Um(483),
      Am = Um(14),
      Dm = Um(1336),
      Bm = Um(5273),
      Pm = Um(5280),
      Lm = Um(17);
    let Fm = null;

    function hm() {
      Fm = null
    }

    function bm(mm) {
      const Hm = mm.getOwnedCosmeticPacks(),
        Um = (0, Pm.e)(mm.dailyDrop, Hm);
      return (mm, dm) => (0, Bm.D)(mm, dm, Hm) || (0, Pm.h)(Um, mm, dm)
    }

    function am(mm, Hm) {
      const Um = {};
      for (const dm of Object.keys(mm)) {
        const xm = mm[dm];
        void 0 !== xm && Hm(dm, xm) && (Um[dm] = xm)
      }
      return Um
    }

    function km(mm, Hm) {
      return null === Fm || (0, Dm.F)(mm) !== xm.q.CUSTOMISATION || Fm.account !== Hm ? null : Fm
    }

    function Rm(mm) {
      (0, dm.useEffect)((() => {
        hm()
      }), []);
      const [Hm] = (0, dm.useState)((() => {
        const Hm = km(Am.d.get("menuStack"), mm.whamm);
        if (null === Hm) return null;
        const Um = function(mm, Hm, Um, dm, xm) {
          const Am = {},
            Dm = {};
          let Bm = !1,
            Pm = !1;
          for (const Fm of Object.keys(mm)) {
            const Lm = mm[Fm];
            if (void 0 === Lm || Um[Fm] !== dm[Fm]) continue;
            const hm = xm(Fm, Lm);
            Hm[Fm] !== Lm || hm ? (Am[Fm] = Lm, Dm[Fm] = hm, Bm ||= hm) : Pm = !0
          }
          if (!Bm) return {};
          if (!Pm) return Am;
          const Lm = {};
          for (const Fm of Object.keys(Am)) Dm[Fm] && (Lm[Fm] = Am[Fm]);
          return Lm
        }(Hm.triedOn, Hm.lockedThen, Hm.worn, mm.getPlayerCosmetics(), bm(mm));
        return {
          ...Hm,
          triedOn: Um
        }
      }));
      return Hm
    }

    function lm(mm, Hm, Um) {
      const Bm = (0, dm.useRef)({
        userContext: mm,
        state: Hm,
        scrollTop: Um
      });
      Bm.current = {
        userContext: mm,
        state: Hm,
        scrollTop: Um
      }, (0, dm.useEffect)((() => () => {
        const mm = Bm.current;
        ! function(mm, Hm) {
          const Um = (0, Dm.n)(mm, xm.q.CUSTOMISATION) && (0, Dm.F)(mm) !== xm.q.CUSTOMISATION;
          Fm = Um ? Hm : null
        }(Am.d.get("menuStack"), function(mm, Hm, Um, dm) {
          return {
            ...Hm,
            account: mm.whamm,
            scrollTop: Um,
            worn: {
              ...mm.getPlayerCosmetics()
            },
            lockedThen: am(Hm.triedOn, dm)
          }
        }(mm.userContext, mm.state, mm.scrollTop(), bm(mm.userContext)))
      }), [])
    }
    Lm.l.subscribe("appManagerUpdated|menuStack", (mm => {
      ! function(mm) {
        null === Fm || (0, Dm.n)(mm, xm.q.CUSTOMISATION) || (Fm = null)
      }(mm)
    }))
  },
  40100: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm,
      g: () => Pm,
      k: () => Bm
    });
    var dm = Um(135);
    const xm = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Am = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Dm = xm;
    new Map, new Map, new Map;

    function Bm(mm) {
      var Hm;
      return null !== (Hm = (0, dm.c)(Am, mm)) && void 0 !== Hm ? Hm : null
    }

    function Pm(mm) {
      var Hm;
      return null !== (Hm = (0, dm.c)(Dm, mm)) && void 0 !== Hm ? Hm : null
    }

    function Lm(mm, Hm) {
      const Um = mm[Hm];
      return void 0 === Um || null === ("pet" === Hm ? Bm(Um) : Pm(Um)) ? null : Um
    }
  },
  46127: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      e: () => Dm
    });
    var dm = Um(135),
      xm = Um(40100);

    function Am(mm, Hm) {
      return "pet" === mm || "aura" === mm ? (0, xm.e)(Hm, mm) : null
    }

    function Dm(mm, Hm) {
      var Um, Am, Dm;
      return null !== (Um = null !== (Am = (0, dm.c)(mm, Hm)) && void 0 !== Am ? Am : null === (Dm = (0, xm.g)(Hm)) || void 0 === Dm ? void 0 : Dm.ownInFirstPerson) && void 0 !== Um && Um
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);