export const id = 281;
export const ids = [281];
export const modules = {
  54991: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      CharacterCustomisationUI: () => tx
    });
    var am = Qm(54),
      Xm = Qm(4813),
      Om = Qm(1394),
      nm = Qm(1397),
      gm = Qm(1349),
      Ym = Qm.n(gm),
      cm = Qm(729),
      Km = Qm(428),
      ym = Qm(414),
      em = Qm(454),
      Fm = Qm(1469),
      bm = Qm(3765),
      Vm = Qm(2059),
      Dm = Qm(5470),
      um = Qm(7844),
      Pm = Qm(5824),
      tm = Qm(2762),
      Jm = Qm(1934),
      Am = Qm(4944),
      Zm = Qm(16),
      km = Qm(54996),
      om = Qm(2052),
      Sm = Qm(4121),
      Tm = Qm(5818),
      rm = Qm(4073),
      dm = Qm(1835);
    Qm(3804), Qm(39832), Qm(5829);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Qm(6060);
    var sm = Qm(2798),
      Gm = Qm(5865),
      fm = Qm(3758),
      hm = Qm(3370),
      Um = Qm(1994),
      Nm = Qm(2196);
    class wm {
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
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return mm.map(((mm, Qm) => {
          var am, Xm;
          return null !== (am = null !== (Xm = this.slots.get(Qm)) && void 0 !== Xm ? Xm : xm.get(Qm)) && void 0 !== am ? am : mm
        }))
      }
    }
    class Im extends hm.b {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new wm;
        super("saved outfits", (async xm => {
          const Qm = mm.isFor(xm.whamm),
            am = new Map(mm.slots),
            Xm = await Um.b.getSavedOutfits(xm);
          return Qm ? mm.overlay(Xm, am) : Xm
        })), this.unsaved = mm, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(mm, xm) {
        var Qm, am;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(mm)) || this.unsaved.before.set(mm, null !== (Qm = null === (am = this.getState().data) || void 0 === am ? void 0 : am[mm]) && void 0 !== Qm ? Qm : {});
        this.unsaved.slots.set(mm, xm), this.update((Qm => Qm.map(((Qm, am) => am === mm ? xm : Qm)))), this.sending || this.sendUnsaved()
      }
      clear(mm) {
        this.save(mm, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let mm = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Qm = new Map(this.unsaved.slots);
          let am = this.getState().accountId;
          try {
            const mm = await nm.userContextManager.getCurrentUserContext();
            if (am = mm.whamm, this.unsaved.moveTo(mm.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: xm,
              data: Xm
            } = this.getState();
            let Om = Xm;
            xm === mm.whamm && null !== Om || (Om = this.unsaved.overlay(await Um.b.getSavedOutfits(mm)), this.refresh()), await Um.b.setSavedOutfits(mm, Om), this.unsaved.isFor(mm.whamm) && Om.forEach(((mm, xm) => {
              const am = this.unsaved.slots.get(xm);
              void 0 === am || am === Qm.get(xm) ? this.unsaved.before.delete(xm) : this.unsaved.before.set(xm, mm)
            }))
          } catch (xm) {
            if (console.error("Failed to save outfits", xm), this.getState().accountId === am && [...this.unsaved.slots].every((mm => {
                let [xm, am] = mm;
                return Qm.get(xm) === am
              }))) {
              const xm = [...Qm.values()].every(um.l);
              Nm.i.showMessage({
                translationKey: xm ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const am = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((mm => mm.map(((mm, xm) => {
                var Qm;
                return null !== (Qm = am.get(xm)) && void 0 !== Qm ? Qm : mm
              })))), mm = !0
            }
          }
          for (const [mm, xm] of Qm) this.unsaved.slots.get(mm) === xm && this.unsaved.slots.delete(mm)
        }
        this.sending = !1, mm && this.refresh()
      }
    }
    const Em = new Im;
    var Bm = Qm(1805),
      pm = Qm(1375);

    function lm(mm) {
      let {
        wornOutfit: xm,
        onApply: Qm
      } = mm;
      const {
        t: Xm
      } = (0, Fm.A)(), {
        accountId: nm,
        data: gm
      } = (0, hm.f)(Em, !1), {
        userContext: cm
      } = (0, Om.d)();

      function Km(mm) {
        var Qm;
        (0, um.d)(null !== (Qm = Em.getState().data) && void 0 !== Qm ? Qm : [], xm, mm) ? Nm.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): Em.save(mm, xm)
      }
      return (0, am.useEffect)((() => {
        Em.ensureLoaded()
      }), []), null === gm || nm !== cm.whamm ? null : (0, pm.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, pm.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: Xm("homePage:myOutfits")
        }), (0, pm.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: gm.map(((mm, am) => {
            const Om = (0, um.l)(mm);
            return (0, pm.jsxs)("div", {
              className: Ym()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Om
              }),
              children: [(0, pm.jsxs)("div", {
                ...(0, Jm.ib)(),
                role: Om ? "button" : "link",
                "data-pad-focusable": !0,
                className: Ym()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Om,
                  CharacterPresetCardActive: !Om && (0, um.f)(mm, xm)
                }),
                onClick: () => {
                  Om ? Km(am) : Qm(mm)
                },
                children: [Om && (0, pm.jsxs)(pm.Fragment, {
                  children: [(0, pm.jsx)(dm.d, {
                    name: "plus"
                  }), Xm("homePage:saveOutfit")]
                }), !Om && (0, pm.jsxs)(pm.Fragment, {
                  children: [(0, pm.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, pm.jsx)(fm.d, {
                      cosmetics: mm
                    })
                  }), (0, pm.jsx)(Jm._, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, um.f)(xm, mm) || Km(am)
                    },
                    children: Xm("general:save")
                  })]
                })]
              }), !Om && (0, pm.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Xm("general:delete"),
                title: Xm("general:delete"),
                onClick: () => {
                  !async function(mm, xm) {
                    const Qm = await Bm.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: am,
                        data: Xm
                      } = Em.getState();
                    !0 === Qm && am === nm && null !== Xm && (0, um.j)(Xm[mm], xm) && Em.clear(mm)
                  }(am, mm)
                },
                children: (0, pm.jsx)(dm.d, {
                  name: "trash-can"
                })
              })]
            }, am)
          }))
        })]
      })
    }
    var Mm = Qm(135),
      im = Qm(1807),
      Wm = Qm(4068);

    function jm() {
      (0, Wm.t)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function qm(mm) {
      let {
        CQ: xm,
        RQ: Qm,
        missingRanks: am,
        playerRanks: Xm,
        canBuy: Om,
        closePopup: nm
      } = mm;
      const {
        t: gm
      } = (0, Fm.A)(), Ym = (0, Am.v)(Date.now()), cm = ym.r.find((mm => Xm.includes(mm.rank))), em = gm((void 0 === cm ? Ym : (0, Am.p)(cm.id)).nameKey), {
        title: bm,
        subtitle: Vm,
        textOpts: Dm,
        soldRankUnlocks: um
      } = function(mm, xm, Qm, am) {
        const Xm = mm.find((mm => !(0, ym.k)(ym.r, mm)));
        if (void 0 === Xm) return {
          title: Qm.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Xm) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: am
            }
          },
          soldRankUnlocks: !1
        };
        const Om = {
          rank: Km.k[Xm].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: xm.some(Km.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Om,
            subtitle: {
              ...Om,
              tierRank: am
            }
          },
          soldRankUnlocks: !1
        }
      }(am, Xm, Ym, em), Pm = Om && um;
      return (0, pm.jsx)(im.j, {
        className: "RankLockedCosmeticPopup",
        title: bm,
        subtitle: Vm,
        textOpts: Dm,
        confirm: Pm ? {
          text: "general:getItNow",
          onClick: () => {
            nm(), jm()
          }
        } : {
          text: "general:ok",
          onClick: nm
        },
        cancel: Pm ? {
          text: "general:cancel",
          onClick: nm
        } : void 0,
        children: (0, pm.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, pm.jsx)(Gm.b, {
            CQ: xm,
            RQ: Qm
          })
        })
      })
    }
    var zm = Qm(39441),
      Lm = Qm(5440);

    function Cm(mm, xm) {
      const Qm = (0, bm.f)(mm, xm);
      return void 0 === (null === Qm || void 0 === Qm ? void 0 : Qm.colourGroup) ? null : `${Qm.cosmeticPack}_${mm}_${Qm.colourGroup}`
    }

    function Rm(mm, xm) {
      const Qm = new Set,
        am = new Set,
        Xm = new Set;
      for (const Om of Object.keys(bm.b[mm])) {
        const nm = Cm(mm, Om);
        null !== nm && ((0, Lm.y)(mm, Om, xm) ? (am.add(nm), (0, Lm.D)((0, bm.f)(mm, Om).cosmeticPack, xm) || Xm.add(nm)) : Qm.add(nm))
      }
      for (const Om of Qm) am.has(Om) && Xm.add(Om);
      return Xm
    }

    function Hm(mm, xm, Qm) {
      var am;
      const Xm = (0, bm.f)(mm, xm);
      if (void 0 === (null === Xm || void 0 === Xm ? void 0 : Xm.colourGroup)) return null;
      const Om = null === (am = om.e[Xm.cosmeticPack].colourGroups) || void 0 === am ? void 0 : am[Xm.colourGroup];
      return !0 !== (null === Om || void 0 === Om ? void 0 : Om.showSwatchSelector) || Qm.has(Cm(mm, xm)) ? null : Om
    }

    function mx(mm, xm, Qm, am) {
      return !(0, Lm.y)(mm, xm, Qm) || am && null !== (0, Lm.m)(mm, xm, Qm)
    }

    function xx(mm, xm, Qm, am) {
      const Xm = Rm(mm, xm),
        Om = [],
        nm = Object.keys(bm.b[mm]).sort(((xm, Qm) => {
          var am, Xm, Om, nm;
          return (null !== (am = null === (Xm = (0, bm.f)(mm, xm)) || void 0 === Xm ? void 0 : Xm.clientIdx) && void 0 !== am ? am : 0) - (null !== (Om = null === (nm = (0, bm.f)(mm, Qm)) || void 0 === nm ? void 0 : nm.clientIdx) && void 0 !== Om ? Om : 0)
        }));
      for (const Ym of nm) {
        var gm;
        if (!mx(mm, Ym, xm, Qm)) continue;
        const nm = Hm(mm, Ym, Xm),
          cm = (0, bm.d)(Ym);
        if (null === nm || !cm) {
          Om.push({
            RQ: Ym,
            hasColours: !1
          });
          continue
        }
        const Km = (0, om.h)(nm.colours),
          ym = null !== (gm = am[Cm(mm, Ym)]) && void 0 !== gm ? gm : Km;
        (null === (0, bm.f)(mm, `${mm}_${cm[0]}_${ym}`) ? Km : ym).toString() === cm[1].toString() && Om.push({
          RQ: Ym,
          hasColours: !0
        })
      }
      return Om
    }
    var Qx = Qm(39725),
      ax = Qm(3771),
      Xx = Qm(5862),
      Ox = Qm(1809);

    function nx(mm) {
      let {
        emotes: xm,
        equippedEmoteIds: Qm,
        ownedPacks: am,
        onUpdateLoadout: Xm,
        onEmoteSelected: Om,
        onEquipPreviewSkin: nm
      } = mm;
      const {
        t: gm
      } = (0, Fm.A)(), Km = new Set(Qm), ym = Qm.length >= cm.j;
      return (0, pm.jsxs)(pm.Fragment, {
        children: [!1, (0, pm.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, pm.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: gm("emotes:equippedCount", {
              count: Qm.length,
              max: cm.j
            })
          }), (0, pm.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: gm("emotes:loadoutHint")
          })]
        }), (0, pm.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: xm.map((mm => {
            var xm, nm;
            let {
              RQ: cm
            } = mm;
            const em = cm,
              Fm = Qm.indexOf(em),
              bm = -1 !== Fm,
              Vm = (0, Lm.y)("emote", em, am),
              Dm = Vm || !bm && ym;
            return (0, pm.jsxs)("div", {
              className: Ym()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: bm
              }),
              "data-click-sound": "on",
              onClick: () => {
                Om(em)
              },
              children: [(0, pm.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, pm.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,Xx.e)("emote",em)})`
                  },
                  "aria-hidden": !0
                }), (0, pm.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (xm = null === (nm = (0, ax.h)(em)) || void 0 === nm ? void 0 : nm.displayName) && void 0 !== xm ? xm : em
                })]
              }), (0, pm.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [bm && (0, pm.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Fm + 1
                }), Vm && (0, pm.jsx)(dm.d, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, pm.jsx)(Ox.g, {
                  tooltipInner: (0, pm.jsx)(pm.Fragment, {
                    children: gm(bm ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, pm.jsx)("div", {
                    className: Ym()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Dm,
                      EmoteCustomPartToggleEquipped: bm
                    }),
                    "data-click-sound": Dm ? "off" : "on",
                    onClick: mm => {
                      mm.stopPropagation(), Dm || function(mm) {
                        Km.has(mm) ? Xm(Qm.filter((xm => xm !== mm))) : ym || Xm([...Qm, mm])
                      }(em)
                    },
                    children: (0, pm.jsx)(dm.d, {
                      name: bm ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, em)
          }))
        })]
      })
    }
    var gx = Qm(1523);

    function Yx(mm) {
      var xm;
      let {
        CQ: Qm,
        RQ: am,
        colourGroup: Xm,
        onPickColour: Om
      } = mm;
      const nm = null === (xm = (0, bm.d)(am)) || void 0 === xm ? void 0 : xm[1].toString(),
        gm = Xm.colours.map(((mm, xm) => ({
          colour: mm,
          index: xm
        }))).sort(((mm, xm) => mm.colour.order - xm.colour.order));
      return (0, pm.jsxs)(gx.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, pm.jsx)(dm.d, {
          className: "CharCustomisationPiecePanelIcon",
          name: em.U[Qm]
        }), (0, pm.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: gm.map((mm => {
            let {
              colour: xm,
              index: Qm
            } = mm;
            return (0, pm.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Qm+1}`,
              className: Ym()("CosmeticColorOption", {
                CosmeticColorOptionSelected: nm === Qm.toString()
              }),
              style: {
                backgroundColor: `rgb(${xm.rbg.join(",")})`
              },
              onClick: () => {
                Om(Qm)
              }
            }, xm.rbg.join())
          }))
        })]
      })
    }
    var vx = Qm(45696),
      cx = Qm(7469);

    function Kx(mm) {
      let {
        name: xm
      } = mm;
      const {
        t: Qm
      } = (0, Fm.A)(), {
        clientEscMenuOptions: am
      } = (0, Zm.s)(["clientEscMenuOptions"]), Xm = am.ownCosmeticsInFirstPerson;
      return (0, pm.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [Qm("general:showInFirstPerson"), (0, pm.jsx)(cx.c, {
          checked: (0, vx.f)(Xm, xm),
          onChange: mm => {
            Zm.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...Xm,
                [xm]: mm.target.checked
              }
            })
          }
        })]
      })
    }
    var yx = Qm(5794),
      ex = Qm(4893);
    const Fx = {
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

    function bx(mm) {
      let {
        get: {
          kind: xm,
          pack: Qm
        }
      } = mm;
      const {
        t: am
      } = (0, Fm.A)();
      return (0, pm.jsxs)(Jm.S, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, yx.h)(Qm, "triedOnGet")
        },
        children: [(0, pm.jsx)(dm.d, {
          name: "store"
        }), "characters" === xm ? am("homePage:getPack", {
          name: (0, ex.k)(Qm)
        }) : am(Fx[xm])]
      })
    }
    var Vx = Qm(5449);

    function Dx(mm) {
      let {
        locked: xm,
        children: Qm
      } = mm;
      return xm ? (0, pm.jsx)(ux, {
        children: Qm
      }) : Qm
    }

    function ux(mm) {
      var xm;
      let {
        children: Qm
      } = mm;
      const {
        t: am
      } = (0, Fm.A)(), {
        userContext: Xm
      } = (0, Om.d)(), nm = null !== (xm = Xm.dailyDrop) && void 0 !== xm && xm.hidden ? am("dailyDrop:lockedFromHidden") : am("dailyDrop:lockedFrom");
      return (0, pm.jsx)(Ox.g, {
        tooltipInner: (0, pm.jsx)(pm.Fragment, {
          children: nm
        }),
        children: Qm
      })
    }
    var Px = Qm(39722);
    const tx = (0, am.memo)((function(mm) {
      var xm, Qm, gm, hm, Um, Nm;
      let {
        sections: wm,
        jump: Im,
        onSectionShown: Em
      } = mm;
      const {
        t: im
      } = (0, Fm.A)(), {
        userContext: Wm,
        isUserContextUpdating: mx
      } = (0, Om.d)(), ax = (0, Xm.d)(), {
        gameState: Xx
      } = (0, Zm.s)(["gameState"]), Ox = (0, Px.h)(Wm), [gx, cx] = (0, am.useState)(null !== (xm = null === Ox || void 0 === Ox ? void 0 : Ox.triedOn) && void 0 !== xm ? xm : {}), [yx, ex] = (0, am.useState)(null !== (Qm = null === Ox || void 0 === Ox ? void 0 : Ox.colourIdx) && void 0 !== Qm ? Qm : {}), [Fx, ux] = (0, am.useState)(null !== (gm = null === Ox || void 0 === Ox ? void 0 : Ox.clicked) && void 0 !== gm ? gm : null), {
        previewEmote: tx,
        triggerEmote: Jx
      } = (0, Pm.f)(), Ax = (0, am.useRef)(cm.n.reduce(((mm, xm) => (mm[xm] = (0, Dm.b)(xm), mm)), {})), Zx = (0, am.useRef)(!1), kx = (0, am.useRef)(null), {
        listRef: ox,
        listProps: Sx,
        isSectionDrawn: Tx,
        sectionRef: rx,
        scrollTop: dx
      } = (0, Qx.g)(wm, Im, Em, null !== (hm = null === Ox || void 0 === Ox ? void 0 : Ox.scrollTop) && void 0 !== hm ? hm : null);
      (0, Px.k)(Wm, {
        triedOn: gx,
        clicked: Fx,
        colourIdx: yx
      }, dx);
      const [sx, Gx] = (0, am.useState)(!1), fx = (0, am.useRef)(null), hx = (0, am.useRef)(null);

      function Ux() {
        null !== fx.current && (clearTimeout(fx.current), fx.current = null);
        const mm = hx.current;
        null !== mm && (hx.current = null, (0, zm.e)(Wm, [
          ["emote", mm]
        ]))
      }

      function Nx(mm, xm, Qm) {
        var am;
        Ax.current = {
          ...Ax.current,
          [mm]: xm
        }, ax(), Qm && (0, zm.e)(Wm, [
          [mm, xm]
        ]);
        const Xm = (0, bm.d)(xm),
          Om = Cm(mm, xm);
        Xm && null !== Om && ex((mm => ({
          ...mm,
          [Om]: parseInt(Xm[1])
        }))), null !== (am = kx.current) && void 0 !== am && am.isReady() && kx.current.updateCosmetic(mm, xm)
      }

      function wx(mm) {
        cx((xm => {
          const Qm = {
            ...xm
          };
          return delete Qm[mm], Qm
        }))
      }

      function Ix(mm) {
        Object.keys(gx).length > 0 && cx({});
        const xm = (0, Lm.j)(mm, Ax.current, Ex, px);
        for (const [Qm, am] of xm) Nx(Qm, am, !1);
        xm.length > 0 && (0, zm.e)(Wm, xm)
      }(0, tm.c)("cosmeticsUpdated", (mm => {
        let xm = !1;
        for (const {
            local: Qm,
            CQ: am,
            RQ: Xm
          }
          of mm) {
          if (!Qm) return;
          xm = !0, Zx.current || Nx(am, Xm, !1), ax()
        }
        xm && (Zx.current = !0)
      })), (0, am.useEffect)((() => {
        if (!mx) {
          for (const [mm, xm] of Object.entries(Wm.getPlayerCosmetics())) Nx(mm, xm, !1);
          ax()
        }
      }), [mx]), (0, am.useEffect)((() => () => {
        Ux()
      }), []);
      const Ex = Wm.getOwnedCosmeticPacks(),
        Bx = (0, Vx.e)(Wm.dailyDrop, Ex),
        px = (mm, xm) => (0, Vx.i)(Bx, mm, xm),
        lx = (0, sm.usePurchasesAllowed)(),
        Mx = (0, am.useMemo)((() => {
          const mm = new Map;
          for (const xm of wm) "characters" !== xm && mm.set(xm, xx(xm, Ex, lx, yx));
          return mm
        }), [wm, Ex, lx, yx]),
        ix = Wm.getPlayerRanks(),
        Wx = Wm === nm.NULL_USER_CONTEXT ? "" : Wm.getPlayerName(),
        jx = null !== (Um = null !== (Nm = gx.nameColour) && void 0 !== Nm ? Nm : Wm.getPlayerCosmetics().nameColour) && void 0 !== Um ? Um : Km.b,
        qx = (0, am.useMemo)((() => ({
          name: Wx,
          ranks: ix,
          nameColour: jx
        })), [Wx, ix, jx]),
        zx = Object.entries(Vm.d).filter((mm => {
          let [xm, Qm] = mm;
          const am = om.e[Qm.cosmeticPack],
            Xm = (0, Sm.u)(Qm.cosmetics, Ex) || (0, Lm.H)(Qm.cosmetics, Ex),
            Om = void 0 !== (0, Lm.d)(xm);
          return !!(am.clientSelectable || Om || Xm) && !((am.purchasable || Om) && !Xm && !lx)
        })),
        Lx = "piece" === (null === Fx || void 0 === Fx ? void 0 : Fx.kind) ? Fx : null,
        Cx = null !== Lx && gx[Lx.CQ] === Lx.RQ,
        Rx = null !== Lx && !Cx && Ax.current[Lx.CQ] === Lx.RQ,
        Hx = null === Lx ? null : function(mm, xm, Qm) {
          return Hm(mm, xm, Rm(mm, Qm))
        }(Lx.CQ, Lx.RQ, Ex),
        mQ = (Cx || Rx) && null !== Hx ? Lx : null,
        xQ = lx && null !== Fx ? (0, Lm.e)(Fx, Ex) : null;

      function QQ(mm, xm) {
        let {
          CQ: Qm,
          RQ: am
        } = mm;
        const Xm = `${Qm}_${(0,bm.d)(am)[0]}_${xm}`;
        ex((mm => ({
          ...mm,
          [Cm(Qm, am)]: xm
        }))), ux({
          kind: "piece",
          CQ: Qm,
          RQ: Xm
        }), ((mm, xm) => (0, Lm.y)(mm, xm, Ex) || px(mm, xm))(Qm, Xm) ? cx((mm => ({
          ...mm,
          [Qm]: Xm
        }))) : (gx[Qm] && wx(Qm), Nx(Qm, Xm, !0))
      }

      function aQ(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const am = xm === Ax.current[mm],
          Xm = gx[mm] === xm,
          Om = (0, Lm.y)(mm, xm, Ex),
          nm = !Om && (0, Vx.i)(Bx, mm, xm),
          gm = Om || nm,
          cm = gm || am ? [] : function(mm, xm, Qm) {
            if ("cape" === mm) {
              const {
                needsSuperRankPerks: mm,
                rank: am
              } = Km.i[xm];
              return [...mm && !(0, ym.d)(Qm) ? [ym.u.rank] : [], ...void 0 === am || Qm.includes(am) ? [] : [am]]
            }
            return "nameColour" !== mm || (0, Mm.Tc)(Qm, xm) ? [] : [ym.u.rank]
          }(mm, xm, ix),
          em = 0 === cm.length;
        return (0, pm.jsx)(Dx, {
          locked: nm,
          children: (0, pm.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Ym()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: am && !Xm,
              TryingOnCharCustomPartWrapper: Xm,
              DisabledCharCustomPartWrapper: !em,
              CharCustomPartWrapperProfileEffect: "profileEffect" === mm
            }),
            onClick: () => {
              if (!em) return Qm = {
                CQ: mm,
                RQ: xm,
                missingRanks: cm,
                playerRanks: ix,
                canBuy: lx
              }, void Bm.NotificationProvider.showCustomPopup({
                body: mm => (0, pm.jsx)(qm, {
                  ...Qm,
                  closePopup: mm
                }),
                disableExitButton: !0
              });
              var Qm;
              if (ux({
                  kind: "piece",
                  CQ: mm,
                  RQ: xm
                }), gm) cx((Qm => {
                if (Qm[mm] === xm) {
                  const xm = {
                    ...Qm
                  };
                  return delete xm[mm], xm
                }
                return {
                  ...Qm,
                  [mm]: xm
                }
              }));
              else {
                var am;
                if (gx[mm] && wx(mm), xm === Ax.current[mm]) return;
                (sx || null !== (am = kx.current) && void 0 !== am && am.isReady()) && Nx(mm, xm, !0)
              }
            },
            children: ["profileEffect" === mm && (0, pm.jsx)(Tm.d, {
              profileEffect: xm,
              name: Wm.getPlayerName(),
              cosmetics: Wm.getPlayerCosmetics()
            }), "profileEffect" !== mm && (0, pm.jsx)(Gm.b, {
              CQ: mm,
              RQ: xm
            }), gm && (0, pm.jsx)(dm.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Qm && (0, pm.jsx)(dm.d, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, xm)
      }

      function XQ() {
        return (0, pm.jsxs)(pm.Fragment, {
          children: [!1, (0, pm.jsx)(lm, {
            wornOutfit: (0, um.m)(Ax.current),
            onApply: mm => {
              Ix(mm)
            }
          }), (0, pm.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: zx.map((mm => {
              let [xm, Qm] = mm;
              const {
                cosmetics: am
              } = Qm, Xm = (0, Vm.g)(Qm), Om = (0, Lm.A)(am, Ex), nm = !Om && function(mm, xm) {
                return Object.entries(xm).some((xm => {
                  let [Qm, am] = xm;
                  return (0, Vx.i)(mm, Qm, am)
                }))
              }(Bx, am), gm = Om || nm, cm = (0, um.f)(Xm, gx), Km = !cm && (0, um.f)(am, Ax.current);
              return (0, pm.jsx)(Dx, {
                locked: nm,
                children: (0, pm.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Ym()("CharacterPresetCard", {
                    CharacterPresetCardActive: Km,
                    CharacterPresetCardTryingOn: cm
                  }),
                  onClick: () => {
                    ux({
                      kind: "characters",
                      setName: xm
                    }), gm && !(0, Lm.H)(am, Ex) ? function(mm) {
                      (0, um.f)(mm, gx) ? cx({}): cx({
                        ...mm
                      })
                    }(Xm) : Ix(Xm)
                  },
                  children: [(0, pm.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,rm.h)(xm)})`
                    }
                  }), gm && (0, pm.jsx)(dm.d, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, xm)
            }))
          }), zx.map((mm => {
            let [xm, {
              cosmetics: Qm
            }] = mm;
            return (0, Lm.H)(Qm, Ex) && (0, pm.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Lm.b)(Qm).map((mm => {
                let [xm, Qm] = mm;
                return aQ(xm, Qm)
              }))
            }, xm)
          }))]
        })
      }

      function OQ(mm) {
        return (0, pm.jsxs)(pm.Fragment, {
          children: [("cape" === mm || "nameColour" === mm) && !(0, ym.d)(ix) && (0, pm.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, pm.jsx)(Am.j, {}), im((0, Am.v)(Date.now()).unlockWithKey), lx && (0, pm.jsx)(Jm.l, {
              onClick: () => {
                jm()
              },
              children: im("general:getItNow")
            })]
          }), "characters" === mm && XQ(), "emote" === mm && (0, pm.jsx)(nx, {
            emotes: Mx.get("emote"),
            equippedEmoteIds: (0, Lm.p)(Ax.current.emote, Ex, px),
            ownedPacks: Ex,
            onUpdateLoadout: mm => {
              const xm = (0, Dm.g)(mm);
              var Qm;
              Ax.current = {
                ...Ax.current,
                emote: xm
              }, Wm.setPlayerCosmetics("emote", xm), ax(), Qm = xm, hx.current = Qm, null !== fx.current && clearTimeout(fx.current), fx.current = setTimeout(Ux, 350)
            },
            onEmoteSelected: mm => {
              Jx(mm), ux({
                kind: "piece",
                CQ: "emote",
                RQ: mm
              })
            },
            onEquipPreviewSkin: () => {
              ! function(mm, xm) {
                for (const Qm of cm.n)(0, Vm.h)(Qm) && mm(Qm, "skin" === Qm ? "skin_preview" : `${Qm}_none`, !1);
                xm()
              }(Nx, ax)
            }
          }), "characters" !== mm && "emote" !== mm && (xm = mm, (0, pm.jsxs)(pm.Fragment, {
            children: [!1, (0, pm.jsx)("div", {
              className: Ym()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === xm
              }),
              children: Mx.get(xm).map((mm => {
                let {
                  RQ: Qm,
                  hasColours: am
                } = mm;
                return aQ(xm, Qm, am)
              }))
            })]
          }))]
        });
        var xm
      }
      return (0, pm.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, pm.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, pm.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [sx && (0, pm.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, pm.jsx)(fm.d, {
                cosmetics: {
                  ...Ax.current,
                  ...gx
                }
              })
            }), !sx && (0, pm.jsx)(km.CharacterPreview, {
              ref: kx,
              forcedCosmetics: gx,
              tY: tx.id,
              emotePlaySeq: tx.seq,
              nametag: qx,
              xx: !0,
              loadingOutfit: Wm.getPlayerCosmetics(),
              onReady: () => {
                for (const mm of cm.n) Nx(mm, Ax.current[mm], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                Gx(!0)
              }
            }), null !== mQ && (0, pm.jsx)(Yx, {
              CQ: mQ.CQ,
              RQ: mQ.RQ,
              colourGroup: Hx,
              onPickColour: mm => {
                QQ(mQ, mm)
              }
            }), null !== xQ && (0, pm.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, pm.jsx)(bx, {
                get: xQ
              })
            })]
          }), (0, pm.jsx)("div", {
            ref: ox,
            className: "CharCustomisPartSelectorWrapper",
            ...Sx,
            children: wm.map((mm => {
              const xm = (0, vx.c)(mm, Ax.current);
              return (0, pm.jsxs)("section", {
                ref: rx(mm),
                className: Ym()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !Tx(mm)
                }),
                children: [(0, pm.jsxs)("h3", {
                  className: Ym()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== xm
                  }),
                  children: [(0, pm.jsx)(dm.d, {
                    name: em.U[mm]
                  }), im(em.X[mm]), null !== xm && (0, pm.jsx)(Kx, {
                    name: xm
                  })]
                }), Tx(mm) && OQ(mm)]
              }, mm)
            }))
          })]
        })
      })
    }))
  },
  39441: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      f: () => nm
    });
    var am = Qm(2695),
      Xm = Qm(1994);
    const Om = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(mm, xm) {
        mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
        for (const [am, Xm] of xm) this.pending.set(am, Xm);
        if (null !== this.timer) return;
        const Qm = this.lastSentAt + 1100 - Date.now();
        Qm <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Qm), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(mm) {
        const xm = Array.from(this.pending, (mm => {
          let [xm, Qm] = mm;
          return {
            CQ: xm,
            RQ: Qm
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Qm = ++this.sends;
        for (const {
            CQ: Xm
          }
          of xm) this.latestSend.set(Xm, Qm);
        const am = mm => {
            for (const {
                CQ: am
              }
              of xm) this.latestSend.get(am) === Qm && (mm ? this.unsaved.delete(am) : this.unsaved.set(am, Qm))
          },
          Om = this.heldWaiters;
        this.heldWaiters = [];
        const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
          gm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([gm, nm]).then((mm => {
          let [xm, Qm] = mm;
          return this.sendsInFlight--, xm && Qm
        })), this.inFlight.then((mm => {
          for (const xm of Om) xm(mm)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(mm) {
        return [...this.unsaved.values()].some((xm => xm > mm))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((mm => {
          this.heldWaiters.push(mm)
        }))
      }
    };

    function nm() {
      const mm = Om.sendCount;
      return {
        whenSaved: async () => {
          const xm = await Om.whenSaved();
          return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
        }
      }
    }

    function gm(mm, xm) {
      for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
      if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
      else
        for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
          CQ: Qm,
          RQ: Xm
        })
    }
  },
  39722: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Vm,
      d: () => ym,
      f: () => bm,
      h: () => Dm,
      k: () => um
    });
    var am = Qm(54),
      Xm = Qm(454),
      Om = Qm(16),
      nm = Qm(1361),
      gm = Qm(5440),
      Ym = Qm(5449),
      cm = Qm(23);
    let Km = null;

    function ym() {
      Km = null
    }

    function em(mm) {
      const xm = mm.getOwnedCosmeticPacks(),
        Qm = (0, Ym.e)(mm.dailyDrop, xm);
      return (mm, am) => (0, gm.y)(mm, am, xm) || (0, Ym.i)(Qm, mm, am)
    }

    function Fm(mm, xm) {
      const Qm = {};
      for (const am of Object.keys(mm)) {
        const Xm = mm[am];
        void 0 !== Xm && xm(am, Xm) && (Qm[am] = Xm)
      }
      return Qm
    }

    function bm(mm, xm) {
      return null === Km || (0, nm.C)(mm) !== Xm.r.CUSTOMISATION || Km.account !== xm ? null : Km
    }

    function Vm(mm) {
      const xm = bm(Om.e.get("menuStack"), mm.whamm);
      if (null === xm) return null;
      const Qm = function(mm, xm, Qm, am, Xm) {
        const Om = {},
          nm = {};
        let gm = !1,
          Ym = !1;
        for (const Km of Object.keys(mm)) {
          const cm = mm[Km];
          if (void 0 === cm || Qm[Km] !== am[Km]) continue;
          const ym = Xm(Km, cm);
          xm[Km] !== cm || ym ? (Om[Km] = cm, nm[Km] = ym, gm ||= ym) : Ym = !0
        }
        if (!gm) return {};
        if (!Ym) return Om;
        const cm = {};
        for (const Km of Object.keys(Om)) nm[Km] && (cm[Km] = Om[Km]);
        return cm
      }(xm.triedOn, xm.lockedThen, xm.worn, mm.getPlayerCosmetics(), em(mm));
      return {
        ...xm,
        triedOn: Qm
      }
    }

    function Dm(mm) {
      (0, am.useEffect)((() => {
        ym()
      }), []);
      const [xm] = (0, am.useState)((() => Vm(mm)));
      return xm
    }

    function um(mm, xm, Qm) {
      const gm = (0, am.useRef)({
        userContext: mm,
        state: xm,
        scrollTop: Qm
      });
      gm.current = {
        userContext: mm,
        state: xm,
        scrollTop: Qm
      }, (0, am.useEffect)((() => () => {
        const mm = gm.current;
        ! function(mm, xm) {
          const Qm = (0, nm.o)(mm, Xm.r.CUSTOMISATION) && (0, nm.C)(mm) !== Xm.r.CUSTOMISATION;
          Km = Qm ? xm : null
        }(Om.e.get("menuStack"), function(mm, xm, Qm, am) {
          return {
            ...xm,
            account: mm.whamm,
            scrollTop: Qm,
            worn: {
              ...mm.getPlayerCosmetics()
            },
            lockedThen: Fm(xm.triedOn, am)
          }
        }(mm.userContext, mm.state, mm.scrollTop(), em(mm.userContext)))
      }), [])
    }
    cm.k.subscribe("appManagerUpdated|menuStack", (mm => {
      ! function(mm) {
        null === Km || (0, nm.o)(mm, Xm.r.CUSTOMISATION) || (Km = null)
      }(mm)
    }))
  },
  39725: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym,
      g: () => cm
    });
    var am = Qm(54);
    const Xm = 48,
      Om = 2,
      nm = 30,
      gm = CSS.supports("content-visibility", "auto");

    function Ym(mm, xm) {
      return 0 !== xm.seq && mm.includes(xm.tab) ? xm.tab : mm[0]
    }

    function cm(mm, xm, Qm) {
      let cm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Km = (0, am.useRef)(null),
        ym = (0, am.useRef)(null !== cm && void 0 !== cm ? cm : 0),
        em = (0, am.useRef)(cm),
        Fm = (0, am.useRef)(new Map),
        bm = (0, am.useRef)(null),
        Vm = (0, am.useRef)(null),
        [Dm, um] = (0, am.useState)(new Set);

      function Pm() {
        null !== Vm.current && (cancelAnimationFrame(Vm.current), Vm.current = null)
      }

      function tm(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nm;
        const gm = Km.current,
          Ym = gm.scrollTop,
          cm = mm();
        gm.scrollTop = cm, ym.current = xm ? cm : gm.scrollTop;
        const em = gm.scrollTop === Ym ? am + 1 : 0;
        if (Xm <= 1 || em > Om && (!xm || Math.abs(gm.scrollTop - cm) < 1)) return Vm.current = null, void Qm();
        Vm.current = requestAnimationFrame((() => {
          tm(mm, xm, Qm, em, Xm - 1)
        }))
      }

      function Jm() {
        if (null !== Vm.current) return;
        const xm = Km.current;
        ym.current = xm.scrollTop;
        const am = xm.getBoundingClientRect().top,
          Om = xm.scrollTop + xm.clientHeight >= xm.scrollHeight - 2;
        let nm = mm[0];
        for (const Qm of mm) {
          const mm = Fm.current.get(Qm);
          mm && (Om || mm.getBoundingClientRect().top <= am + Xm) && (nm = Qm)
        }
        nm !== bm.current && (bm.current = nm, Qm(nm))
      }
      return (0, am.useEffect)((() => {
        if (gm) return;
        const mm = new Map;
        for (const [Qm, am] of Fm.current) mm.set(am, Qm);
        const xm = new IntersectionObserver((xm => {
          const Qm = xm.filter((mm => mm.isIntersecting));
          Qm.length > 0 && um((xm => {
            const am = new Set(xm);
            for (const Xm of Qm) am.add(mm.get(Xm.target));
            return am
          }))
        }), {
          root: Km.current,
          rootMargin: "100% 0px"
        });
        for (const Qm of mm.keys()) xm.observe(Qm);
        return () => {
          xm.disconnect()
        }
      }), [mm]), (0, am.useLayoutEffect)((() => {
        const am = em.current;
        if (em.current = null, null !== am) return tm((() => am), !0, Jm), Pm;
        const Xm = 0 === xm.seq || mm.includes(xm.tab) || null === bm.current ? Ym(mm, xm) : bm.current;
        bm.current = Xm, Qm(Xm);
        const Om = Fm.current.get(xm.tab);
        if (0 !== xm.seq && Om) {
          const mm = Km.current;
          tm((() => mm.scrollTop + Om.getBoundingClientRect().top - mm.getBoundingClientRect().top), !1, (() => {}))
        }
        return Pm
      }), [xm]), {
        listRef: Km,
        scrollTop: () => ym.current,
        listProps: {
          onScroll: Jm,
          onWheel: Pm,
          onTouchStart: Pm,
          onPointerDown: Pm,
          onKeyDown: Pm
        },
        isSectionDrawn: mm => gm || Dm.has(mm),
        sectionRef: mm => xm => {
          xm ? Fm.current.set(mm, xm) : Fm.current.delete(mm)
        }
      }
    }
  },
  39816: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm,
      i: () => Ym,
      l: () => gm
    });
    var am = Qm(123);
    const Xm = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Om = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      nm = Xm;
    new Map, new Map, new Map;

    function gm(mm) {
      var xm;
      return null !== (xm = (0, am.b)(Om, mm)) && void 0 !== xm ? xm : null
    }

    function Ym(mm) {
      var xm;
      return null !== (xm = (0, am.b)(nm, mm)) && void 0 !== xm ? xm : null
    }

    function cm(mm, xm) {
      const Qm = mm[xm];
      return void 0 === Qm || null === ("pet" === xm ? gm(Qm) : Ym(Qm)) ? null : Qm
    }
  },
  45696: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      f: () => nm
    });
    var am = Qm(123),
      Xm = Qm(39816);

    function Om(mm, xm) {
      return "pet" === mm || "aura" === mm ? (0, Xm.e)(xm, mm) : null
    }

    function nm(mm, xm) {
      var Qm, Om, nm;
      return null !== (Qm = null !== (Om = (0, am.b)(mm, xm)) && void 0 !== Om ? Om : null === (nm = (0, Xm.i)(xm)) || void 0 === nm ? void 0 : nm.ownInFirstPerson) && void 0 !== Qm && Qm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);