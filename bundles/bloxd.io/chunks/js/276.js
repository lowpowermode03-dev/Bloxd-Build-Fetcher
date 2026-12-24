export const id = 276;
export const ids = [276];
export const modules = {
  54659: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      CharacterCustomisationUI: () => Ou
    });
    var ei = Ui(80),
      Ri = Ui(4006),
      Wi = Ui(1397),
      mi = Ui(1399),
      li = Ui(1320),
      Gi = Ui.n(li),
      Ii = Ui(780),
      vi = Ui(424),
      Si = Ui(413),
      Pi = Ui(476),
      Di = Ui(1470),
      Zi = Ui(3307),
      Xi = Ui(2067),
      Qi = Ui(4893),
      zi = Ui(7465),
      Yi = Ui(5226),
      di = Ui(2659),
      si = Ui(1939),
      Oi = Ui(4394),
      ti = Ui(22),
      Ti = Ui(54666),
      qi = Ui(2059),
      gi = Ui(3302),
      ri = Ui(5189),
      ki = Ui(3240),
      ji = Ui(1845);
    Ui(4785), Ui(39387), Ui(5235);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Ui(5535);
    var ni = Ui(2696),
      Vi = Ui(5268),
      Hi = Ui(4460),
      Ei = Ui(4943),
      fi = Ui(1996),
      Ni = Ui(2209);
    class yi {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(ii) {
        null !== ii && ii !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = ii)
      }
      isFor(ii) {
        return null === this.accountId || this.accountId === ii
      }
      overlay(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ii.map(((ii, Ui) => {
          var ei, Ri;
          return null !== (ei = null !== (Ri = this.slots.get(Ui)) && void 0 !== Ri ? Ri : ui.get(Ui)) && void 0 !== ei ? ei : ii
        }))
      }
    }
    class Ki extends Ei.e {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new yi;
        super("saved outfits", (async ui => {
          const Ui = ii.isFor(ui.whamm),
            ei = new Map(ii.slots),
            Ri = await fi.d.getSavedOutfits(ui);
          return Ui ? ii.overlay(Ri, ei) : Ri
        })), this.unsaved = ii, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ii, ui) {
        var Ui, ei;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ii)) || this.unsaved.before.set(ii, null !== (Ui = null === (ei = this.getState().data) || void 0 === ei ? void 0 : ei[ii]) && void 0 !== Ui ? Ui : {});
        this.unsaved.slots.set(ii, ui), this.update((Ui => Ui.map(((Ui, ei) => ei === ii ? ui : Ui)))), this.sending || this.sendUnsaved()
      }
      clear(ii) {
        this.save(ii, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ii = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Ui = new Map(this.unsaved.slots);
          let ei = this.getState().accountId;
          try {
            const ii = await mi.userContextManager.getCurrentUserContext();
            if (ei = ii.whamm, this.unsaved.moveTo(ii.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: ui,
              data: Ri
            } = this.getState();
            let Wi = Ri;
            ui === ii.whamm && null !== Wi || (Wi = this.unsaved.overlay(await fi.d.getSavedOutfits(ii)), this.refresh()), await fi.d.setSavedOutfits(ii, Wi), this.unsaved.isFor(ii.whamm) && Wi.forEach(((ii, ui) => {
              const ei = this.unsaved.slots.get(ui);
              void 0 === ei || ei === Ui.get(ui) ? this.unsaved.before.delete(ui) : this.unsaved.before.set(ui, ii)
            }))
          } catch (ui) {
            if (console.error("Failed to save outfits", ui), this.getState().accountId === ei && [...this.unsaved.slots].every((ii => {
                let [ui, ei] = ii;
                return Ui.get(ui) === ei
              }))) {
              const ui = [...Ui.values()].every(zi.k);
              Ni.h.showMessage({
                translationKey: ui ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const ei = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ii => ii.map(((ii, ui) => {
                var Ui;
                return null !== (Ui = ei.get(ui)) && void 0 !== Ui ? Ui : ii
              })))), ii = !0
            }
          }
          for (const [ii, ui] of Ui) this.unsaved.slots.get(ii) === ui && this.unsaved.slots.delete(ii)
        }
        this.sending = !1, ii && this.refresh()
      }
    }
    const ci = new Ki;
    var oi = Ui(1803),
      Fi = Ui(1366);

    function xi(ii) {
      let {
        wornOutfit: ui,
        onApply: Ui
      } = ii;
      const {
        t: Ri
      } = (0, Di.H)(), {
        accountId: mi,
        data: li
      } = (0, Ei.i)(ci, !1), {
        userContext: Ii
      } = (0, Wi.d)();

      function vi(ii) {
        var Ui;
        (0, zi.e)(null !== (Ui = ci.getState().data) && void 0 !== Ui ? Ui : [], ui, ii) ? Ni.h.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): ci.save(ii, ui)
      }
      return (0, ei.useEffect)((() => {
        ci.ensureLoaded()
      }), []), null === li || mi !== Ii.whamm ? null : (0, Fi.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, Fi.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: Ri("homePage:myOutfits")
        }), (0, Fi.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: li.map(((ii, ei) => {
            const Wi = (0, zi.k)(ii);
            return (0, Fi.jsxs)("div", {
              className: Gi()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Wi
              }),
              children: [(0, Fi.jsxs)("div", {
                ...(0, si.cb)(),
                role: Wi ? "button" : "link",
                "data-pad-focusable": !0,
                className: Gi()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Wi,
                  CharacterPresetCardActive: !Wi && (0, zi.f)(ii, ui)
                }),
                onClick: () => {
                  Wi ? vi(ei) : Ui(ii)
                },
                children: [Wi && (0, Fi.jsxs)(Fi.Fragment, {
                  children: [(0, Fi.jsx)(ji.e, {
                    name: "plus"
                  }), Ri("homePage:saveOutfit")]
                }), !Wi && (0, Fi.jsxs)(Fi.Fragment, {
                  children: [(0, Fi.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Fi.jsx)(Hi.b, {
                      cosmetics: ii
                    })
                  }), (0, Fi.jsx)(si.U, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, zi.f)(ui, ii) || vi(ei)
                    },
                    children: Ri("general:save")
                  })]
                })]
              }), !Wi && (0, Fi.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Ri("general:delete"),
                title: Ri("general:delete"),
                onClick: () => {
                  !async function(ii, ui) {
                    const Ui = await oi.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: ei,
                        data: Ri
                      } = ci.getState();
                    !0 === Ui && ei === mi && null !== Ri && (0, zi.h)(Ri[ii], ui) && ci.clear(ii)
                  }(ei, ii)
                },
                children: (0, Fi.jsx)(ji.e, {
                  name: "trash-can"
                })
              })]
            }, ei)
          }))
        })]
      })
    }
    var ai = Ui(171),
      Ai = Ui(1807),
      Mi = Ui(3235);

    function bi() {
      (0, Mi.s)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function Ji(ii) {
      let {
        lU: ui,
        GU: Ui,
        missingRanks: ei,
        playerRanks: Ri,
        canBuy: Wi,
        closePopup: mi
      } = ii;
      const {
        t: li
      } = (0, Di.H)(), Gi = (0, Oi.m)(Date.now()), Ii = Si.o.find((ii => Ri.includes(ii.rank))), Pi = li((void 0 === Ii ? Gi : (0, Oi.h)(Ii.id)).nameKey), {
        title: Zi,
        subtitle: Xi,
        textOpts: Qi,
        soldRankUnlocks: zi
      } = function(ii, ui, Ui, ei) {
        const Ri = ii.find((ii => !(0, Si.g)(Si.o, ii)));
        if (void 0 === Ri) return {
          title: Ui.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Ri) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: ei
            }
          },
          soldRankUnlocks: !1
        };
        const Wi = {
          rank: vi.m[Ri].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: ui.some(vi.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Wi,
            subtitle: {
              ...Wi,
              tierRank: ei
            }
          },
          soldRankUnlocks: !1
        }
      }(ei, Ri, Gi, Pi), Yi = Wi && zi;
      return (0, Fi.jsx)(Ai.j, {
        className: "RankLockedCosmeticPopup",
        title: Zi,
        subtitle: Xi,
        textOpts: Qi,
        confirm: Yi ? {
          text: "general:getItNow",
          onClick: () => {
            mi(), bi()
          }
        } : {
          text: "general:ok",
          onClick: mi
        },
        cancel: Yi ? {
          text: "general:cancel",
          onClick: mi
        } : void 0,
        children: (0, Fi.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Fi.jsx)(Vi.d, {
            lU: ui,
            GU: Ui
          })
        })
      })
    }
    var wi = Ui(38983),
      Bi = Ui(4864);

    function Li(ii, ui) {
      const Ui = (0, Zi.i)(ii, ui);
      return void 0 === (null === Ui || void 0 === Ui ? void 0 : Ui.colourGroup) ? null : `${Ui.cosmeticPack}_${ii}_${Ui.colourGroup}`
    }

    function Ci(ii, ui) {
      const Ui = new Set,
        ei = new Set,
        Ri = new Set;
      for (const Wi of Object.keys(Zi.d[ii])) {
        const mi = Li(ii, Wi);
        null !== mi && ((0, Bi.z)(ii, Wi, ui) ? (ei.add(mi), (0, Bi.E)((0, Zi.i)(ii, Wi).cosmeticPack, ui) || Ri.add(mi)) : Ui.add(mi))
      }
      for (const Wi of Ui) ei.has(Wi) && Ri.add(Wi);
      return Ri
    }

    function iu(ii, ui, Ui) {
      var ei;
      const Ri = (0, Zi.i)(ii, ui);
      if (void 0 === (null === Ri || void 0 === Ri ? void 0 : Ri.colourGroup)) return null;
      const Wi = null === (ei = qi.d[Ri.cosmeticPack].colourGroups) || void 0 === ei ? void 0 : ei[Ri.colourGroup];
      return !0 !== (null === Wi || void 0 === Wi ? void 0 : Wi.showSwatchSelector) || Ui.has(Li(ii, ui)) ? null : Wi
    }

    function uu(ii, ui, Ui, ei) {
      return !(0, Bi.z)(ii, ui, Ui) || ei && null !== (0, Bi.q)(ii, ui, Ui)
    }

    function Uu(ii, ui, Ui, ei) {
      const Ri = Ci(ii, ui),
        Wi = [],
        mi = Object.keys(Zi.d[ii]).sort(((ui, Ui) => {
          var ei, Ri, Wi, mi;
          return (null !== (ei = null === (Ri = (0, Zi.i)(ii, ui)) || void 0 === Ri ? void 0 : Ri.clientIdx) && void 0 !== ei ? ei : 0) - (null !== (Wi = null === (mi = (0, Zi.i)(ii, Ui)) || void 0 === mi ? void 0 : mi.clientIdx) && void 0 !== Wi ? Wi : 0)
        }));
      for (const Gi of mi) {
        var li;
        if (!uu(ii, Gi, ui, Ui)) continue;
        const mi = iu(ii, Gi, Ri),
          Ii = (0, Zi.g)(Gi);
        if (null === mi || !Ii) {
          Wi.push({
            GU: Gi,
            hasColours: !1
          });
          continue
        }
        const vi = (0, qi.j)(mi.colours),
          Si = null !== (li = ei[Li(ii, Gi)]) && void 0 !== li ? li : vi;
        (null === (0, Zi.i)(ii, `${ii}_${Ii[0]}_${Si}`) ? vi : Si).toString() === Ii[1].toString() && Wi.push({
          GU: Gi,
          hasColours: !0
        })
      }
      return Wi
    }
    const eu = CSS.supports("content-visibility", "auto");
    var Ru = Ui(3314),
      Wu = Ui(5259),
      mu = Ui(1815);

    function lu(ii) {
      let {
        emotes: ui,
        equippedEmoteIds: Ui,
        ownedPacks: ei,
        onUpdateLoadout: Ri,
        onEmoteSelected: Wi,
        onEquipPreviewSkin: mi
      } = ii;
      const {
        t: li
      } = (0, Di.H)(), vi = new Set(Ui), Si = Ui.length >= Ii.m;
      return (0, Fi.jsxs)(Fi.Fragment, {
        children: [!1, (0, Fi.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Fi.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: li("emotes:equippedCount", {
              count: Ui.length,
              max: Ii.m
            })
          }), (0, Fi.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: li("emotes:loadoutHint")
          })]
        }), (0, Fi.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: ui.map((ii => {
            var ui, mi;
            let {
              GU: Ii
            } = ii;
            const Pi = Ii,
              Di = Ui.indexOf(Pi),
              Zi = -1 !== Di,
              Xi = (0, Bi.z)("emote", Pi, ei),
              Qi = Xi || !Zi && Si;
            return (0, Fi.jsxs)("div", {
              className: Gi()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: Zi
              }),
              onClick: () => {
                Wi(Pi)
              },
              children: [(0, Fi.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, Fi.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,Wu.d)("emote",Pi)})`
                  },
                  "aria-hidden": !0
                }), (0, Fi.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (ui = null === (mi = (0, Ru.j)(Pi)) || void 0 === mi ? void 0 : mi.displayName) && void 0 !== ui ? ui : Pi
                })]
              }), (0, Fi.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [Zi && (0, Fi.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Di + 1
                }), Xi && (0, Fi.jsx)(ji.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, Fi.jsx)(mu.i, {
                  tooltipInner: (0, Fi.jsx)(Fi.Fragment, {
                    children: li(Zi ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, Fi.jsx)("div", {
                    className: Gi()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Qi,
                      EmoteCustomPartToggleEquipped: Zi
                    }),
                    onClick: ii => {
                      ii.stopPropagation(), Qi || function(ii) {
                        vi.has(ii) ? Ri(Ui.filter((ui => ui !== ii))) : Si || Ri([...Ui, ii])
                      }(Pi)
                    },
                    children: (0, Fi.jsx)(ji.e, {
                      name: Zi ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, Pi)
          }))
        })]
      })
    }
    var Gu = Ui(1557);

    function Iu(ii) {
      var ui;
      let {
        lU: Ui,
        GU: ei,
        colourGroup: Ri,
        onPickColour: Wi
      } = ii;
      const mi = null === (ui = (0, Zi.g)(ei)) || void 0 === ui ? void 0 : ui[1].toString(),
        li = Ri.colours.map(((ii, ui) => ({
          colour: ii,
          index: ui
        }))).sort(((ii, ui) => ii.colour.order - ui.colour.order));
      return (0, Fi.jsxs)(Gu.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, Fi.jsx)(ji.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: Pi.W[Ui]
        }), (0, Fi.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: li.map((ii => {
            let {
              colour: ui,
              index: Ui
            } = ii;
            return (0, Fi.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Ui+1}`,
              className: Gi()("CosmeticColorOption", {
                CosmeticColorOptionSelected: mi === Ui.toString()
              }),
              style: {
                backgroundColor: `rgb(${ui.rbg.join(",")})`
              },
              onClick: () => {
                Wi(Ui)
              }
            }, ui.rbg.join())
          }))
        })]
      })
    }
    var vu = Ui(45326),
      Su = Ui(7103);

    function Pu(ii) {
      let {
        name: ui
      } = ii;
      const {
        t: Ui
      } = (0, Di.H)(), {
        clientEscMenuOptions: ei
      } = (0, ti.j)(["clientEscMenuOptions"]), Ri = ei.ownCosmeticsInFirstPerson;
      return (0, Fi.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [Ui("general:showInFirstPerson"), (0, Fi.jsx)(Su.d, {
          checked: (0, vu.g)(Ri, ui),
          onChange: ii => {
            ti.c.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...Ri,
                [ui]: ii.target.checked
              }
            })
          }
        })]
      })
    }
    var Du = Ui(5159),
      Zu = Ui(4054);
    const Xu = {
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

    function Qu(ii) {
      let {
        get: {
          kind: ui,
          pack: Ui
        }
      } = ii;
      const {
        t: ei
      } = (0, Di.H)();
      return (0, Fi.jsxs)(si.K, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, Du.h)(Ui, "triedOnGet")
        },
        children: [(0, Fi.jsx)(ji.e, {
          name: "store"
        }), "characters" === ui ? ei("homePage:getPack", {
          name: (0, Zu.k)(Ui)
        }) : ei(Xu[ui])]
      })
    }
    var zu = Ui(4867);

    function Yu(ii) {
      let {
        locked: ui,
        children: Ui
      } = ii;
      return ui ? (0, Fi.jsx)(du, {
        children: Ui
      }) : Ui
    }

    function du(ii) {
      var ui;
      let {
        children: Ui
      } = ii;
      const {
        t: ei
      } = (0, Di.H)(), {
        userContext: Ri
      } = (0, Wi.d)(), mi = null !== (ui = Ri.dailyDrop) && void 0 !== ui && ui.hidden ? ei("dailyDrop:lockedFromHidden") : ei("dailyDrop:lockedFrom");
      return (0, Fi.jsx)(mu.i, {
        tooltipInner: (0, Fi.jsx)(Fi.Fragment, {
          children: mi
        }),
        children: Ui
      })
    }
    var su = Ui(39283);
    const Ou = (0, ei.memo)((function(ii) {
      var ui, Ui, li, Ei, fi, Ni;
      let {
        sections: yi,
        jump: Ki,
        onSectionShown: ci
      } = ii;
      const {
        t: Ai
      } = (0, Di.H)(), {
        userContext: Mi,
        isUserContextUpdating: uu
      } = (0, Wi.d)(), Ru = (0, Ri.b)(), {
        gameState: Wu
      } = (0, ti.j)(["gameState"]), mu = (0, su.e)(Mi), [Gu, Su] = (0, ei.useState)(null !== (ui = null === mu || void 0 === mu ? void 0 : mu.triedOn) && void 0 !== ui ? ui : {}), [Du, Zu] = (0, ei.useState)(null !== (Ui = null === mu || void 0 === mu ? void 0 : mu.colourIdx) && void 0 !== Ui ? Ui : {}), [Xu, du] = (0, ei.useState)(null !== (li = null === mu || void 0 === mu ? void 0 : mu.clicked) && void 0 !== li ? li : null), {
        previewEmote: Ou,
        triggerEmote: tu
      } = (0, Yi.c)(), Tu = (0, ei.useRef)(Ii.x.reduce(((ii, ui) => (ii[ui] = (0, Qi.e)(ui), ii)), {})), qu = (0, ei.useRef)(!1), hu = (0, ei.useRef)(null), {
        listRef: gu,
        listProps: ru,
        isSectionDrawn: ku,
        sectionRef: ju,
        scrollTop: nu
      } = function(ii, ui, Ui) {
        let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Wi = (0, ei.useRef)(null),
          mi = (0, ei.useRef)(null !== Ri && void 0 !== Ri ? Ri : 0),
          li = (0, ei.useRef)(Ri),
          Gi = (0, ei.useRef)(new Map),
          Ii = (0, ei.useRef)(null),
          vi = (0, ei.useRef)(null),
          [Si, Pi] = (0, ei.useState)(new Set);

        function Di() {
          null !== vi.current && (cancelAnimationFrame(vi.current), vi.current = null)
        }

        function Zi(ii, ui, Ui) {
          let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const li = Wi.current,
            Gi = li.scrollTop,
            Ii = ii();
          li.scrollTop = Ii, mi.current = ui ? Ii : li.scrollTop;
          const Si = li.scrollTop === Gi ? ei + 1 : 0;
          if (Ri <= 1 || Si > 2 && (!ui || Math.abs(li.scrollTop - Ii) < 1)) return vi.current = null, void Ui();
          vi.current = requestAnimationFrame((() => {
            Zi(ii, ui, Ui, Si, Ri - 1)
          }))
        }

        function Xi() {
          if (null !== vi.current) return;
          const ui = Wi.current;
          mi.current = ui.scrollTop;
          const ei = ui.getBoundingClientRect().top,
            Ri = ui.scrollTop + ui.clientHeight >= ui.scrollHeight - 2;
          let li = ii[0];
          for (const Ui of ii) {
            const ii = Gi.current.get(Ui);
            ii && (Ri || ii.getBoundingClientRect().top <= ei + 48) && (li = Ui)
          }
          li !== Ii.current && (Ii.current = li, Ui(li))
        }
        return (0, ei.useEffect)((() => {
          if (eu) return;
          const ii = new Map;
          for (const [Ui, ei] of Gi.current) ii.set(ei, Ui);
          const ui = new IntersectionObserver((ui => {
            const Ui = ui.filter((ii => ii.isIntersecting));
            Ui.length > 0 && Pi((ui => {
              const ei = new Set(ui);
              for (const Ri of Ui) ei.add(ii.get(Ri.target));
              return ei
            }))
          }), {
            root: Wi.current,
            rootMargin: "100% 0px"
          });
          for (const Ui of ii.keys()) ui.observe(Ui);
          return () => {
            ui.disconnect()
          }
        }), [ii]), (0, ei.useLayoutEffect)((() => {
          var ei;
          const Ri = li.current;
          if (li.current = null, null !== Ri) return Zi((() => Ri), !0, Xi), Di;
          const mi = 0 === ui.seq ? ii[0] : ii.includes(ui.tab) ? ui.tab : null !== (ei = Ii.current) && void 0 !== ei ? ei : ii[0];
          Ii.current = mi, Ui(mi);
          const vi = Gi.current.get(ui.tab);
          if (0 !== ui.seq && vi) {
            const ii = Wi.current;
            Zi((() => ii.scrollTop + vi.getBoundingClientRect().top - ii.getBoundingClientRect().top), !1, (() => {}))
          }
          return Di
        }), [ui]), {
          listRef: Wi,
          scrollTop: () => mi.current,
          listProps: {
            onScroll: Xi,
            onWheel: Di,
            onTouchStart: Di,
            onPointerDown: Di,
            onKeyDown: Di
          },
          isSectionDrawn: ii => eu || Si.has(ii),
          sectionRef: ii => ui => {
            ui ? Gi.current.set(ii, ui) : Gi.current.delete(ii)
          }
        }
      }(yi, Ki, ci, null !== (Ei = null === mu || void 0 === mu ? void 0 : mu.scrollTop) && void 0 !== Ei ? Ei : null);
      (0, su.g)(Mi, {
        triedOn: Gu,
        clicked: Xu,
        colourIdx: Du
      }, nu);
      const [Vu, Hu] = (0, ei.useState)(!1), Eu = (0, ei.useRef)(null), fu = (0, ei.useRef)(null);

      function Nu() {
        null !== Eu.current && (clearTimeout(Eu.current), Eu.current = null);
        const ii = fu.current;
        null !== ii && (fu.current = null, (0, wi.e)(Mi, [
          ["emote", ii]
        ]))
      }

      function yu(ii, ui, Ui) {
        var ei;
        Tu.current = {
          ...Tu.current,
          [ii]: ui
        }, Ru(), Ui && (0, wi.e)(Mi, [
          [ii, ui]
        ]);
        const Ri = (0, Zi.g)(ui),
          Wi = Li(ii, ui);
        Ri && null !== Wi && Zu((ii => ({
          ...ii,
          [Wi]: parseInt(Ri[1])
        }))), null !== (ei = hu.current) && void 0 !== ei && ei.isReady() && hu.current.updateCosmetic(ii, ui)
      }

      function Ku(ii) {
        Su((ui => {
          const Ui = {
            ...ui
          };
          return delete Ui[ii], Ui
        }))
      }

      function cu(ii) {
        Object.keys(Gu).length > 0 && Su({});
        const ui = (0, Bi.m)(ii, Tu.current, ou, xu);
        for (const [Ui, ei] of ui) yu(Ui, ei, !1);
        ui.length > 0 && (0, wi.e)(Mi, ui)
      }(0, di.c)("cosmeticsUpdated", (ii => {
        let ui = !1;
        for (const {
            local: Ui,
            lU: ei,
            GU: Ri
          }
          of ii) {
          if (!Ui) return;
          ui = !0, qu.current || yu(ei, Ri, !1), Ru()
        }
        ui && (qu.current = !0)
      })), (0, ei.useEffect)((() => {
        if (!uu) {
          for (const [ii, ui] of Object.entries(Mi.getPlayerCosmetics())) yu(ii, ui, !1);
          Ru()
        }
      }), [uu]), (0, ei.useEffect)((() => () => {
        Nu()
      }), []);
      const ou = Mi.getOwnedCosmeticPacks(),
        Fu = (0, zu.c)(Mi.dailyDrop, ou),
        xu = (ii, ui) => (0, zu.g)(Fu, ii, ui),
        au = (0, ni.usePurchasesAllowed)(),
        Au = (0, ei.useMemo)((() => {
          const ii = new Map;
          for (const ui of yi) "characters" !== ui && ii.set(ui, Uu(ui, ou, au, Du));
          return ii
        }), [yi, ou, au, Du]),
        Mu = Mi.getPlayerRanks(),
        bu = Mi === mi.NULL_USER_CONTEXT ? "" : Mi.getPlayerName(),
        Ju = null !== (fi = null !== (Ni = Gu.nameColour) && void 0 !== Ni ? Ni : Mi.getPlayerCosmetics().nameColour) && void 0 !== fi ? fi : vi.d,
        wu = (0, ei.useMemo)((() => ({
          name: bu,
          ranks: Mu,
          nameColour: Ju
        })), [bu, Mu, Ju]),
        Bu = Object.entries(Xi.b).filter((ii => {
          let [ui, Ui] = ii;
          const ei = qi.d[Ui.cosmeticPack],
            Ri = (0, gi.y)(Ui.cosmetics, ou) || (0, Bi.G)(Ui.cosmetics, ou),
            Wi = void 0 !== (0, Bi.e)(ui);
          return !!(ei.clientSelectable || Wi || Ri) && !((ei.purchasable || Wi) && !Ri && !au)
        })),
        pu = "piece" === (null === Xu || void 0 === Xu ? void 0 : Xu.kind) ? Xu : null,
        Lu = null !== pu && Gu[pu.lU] === pu.GU,
        Cu = null !== pu && !Lu && Tu.current[pu.lU] === pu.GU,
        iU = null === pu ? null : function(ii, ui, Ui) {
          return iu(ii, ui, Ci(ii, Ui))
        }(pu.lU, pu.GU, ou),
        uU = (Lu || Cu) && null !== iU ? pu : null,
        UU = au && null !== Xu ? (0, Bi.i)(Xu, ou) : null;

      function eU(ii, ui) {
        let {
          lU: Ui,
          GU: ei
        } = ii;
        const Ri = `${Ui}_${(0,Zi.g)(ei)[0]}_${ui}`;
        Zu((ii => ({
          ...ii,
          [Li(Ui, ei)]: ui
        }))), du({
          kind: "piece",
          lU: Ui,
          GU: Ri
        }), ((ii, ui) => (0, Bi.z)(ii, ui, ou) || xu(ii, ui))(Ui, Ri) ? Su((ii => ({
          ...ii,
          [Ui]: Ri
        }))) : (Gu[Ui] && Ku(Ui), yu(Ui, Ri, !0))
      }

      function RU(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ei = ui === Tu.current[ii],
          Ri = Gu[ii] === ui,
          Wi = (0, Bi.z)(ii, ui, ou),
          mi = !Wi && (0, zu.g)(Fu, ii, ui),
          li = Wi || mi,
          Ii = li || ei ? [] : function(ii, ui, Ui) {
            if ("cape" === ii) {
              const {
                needsSuperRankPerks: ii,
                rank: ei
              } = vi.i[ui];
              return [...ii && !(0, Si.d)(Ui) ? [Si.p.rank] : [], ...void 0 === ei || Ui.includes(ei) ? [] : [ei]]
            }
            return "nameColour" !== ii || (0, ai.id)(Ui, ui) ? [] : [Si.p.rank]
          }(ii, ui, Mu),
          Pi = 0 === Ii.length;
        return (0, Fi.jsx)(Yu, {
          locked: mi,
          children: (0, Fi.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Gi()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: ei && !Ri,
              TryingOnCharCustomPartWrapper: Ri,
              DisabledCharCustomPartWrapper: !Pi,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ii
            }),
            onClick: () => {
              if (!Pi) return Ui = {
                lU: ii,
                GU: ui,
                missingRanks: Ii,
                playerRanks: Mu,
                canBuy: au
              }, void oi.NotificationProvider.showCustomPopup({
                body: ii => (0, Fi.jsx)(Ji, {
                  ...Ui,
                  closePopup: ii
                }),
                disableExitButton: !0
              });
              var Ui;
              if (du({
                  kind: "piece",
                  lU: ii,
                  GU: ui
                }), li) Su((Ui => {
                if (Ui[ii] === ui) {
                  const ui = {
                    ...Ui
                  };
                  return delete ui[ii], ui
                }
                return {
                  ...Ui,
                  [ii]: ui
                }
              }));
              else {
                var ei;
                if (Gu[ii] && Ku(ii), ui === Tu.current[ii]) return;
                (Vu || null !== (ei = hu.current) && void 0 !== ei && ei.isReady()) && yu(ii, ui, !0)
              }
            },
            children: ["profileEffect" === ii && (0, Fi.jsx)(ri.e, {
              profileEffect: ui,
              name: Mi.getPlayerName(),
              cosmetics: Mi.getPlayerCosmetics()
            }), "profileEffect" !== ii && (0, Fi.jsx)(Vi.d, {
              lU: ii,
              GU: ui
            }), li && (0, Fi.jsx)(ji.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Ui && (0, Fi.jsx)(ji.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, ui)
      }

      function WU() {
        return (0, Fi.jsxs)(Fi.Fragment, {
          children: [!1, (0, Fi.jsx)(xi, {
            wornOutfit: (0, zi.l)(Tu.current),
            onApply: ii => {
              cu(ii)
            }
          }), (0, Fi.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: Bu.map((ii => {
              let [ui, Ui] = ii;
              const {
                cosmetics: ei
              } = Ui, Ri = (0, Xi.c)(Ui), Wi = (0, Bi.A)(ei, ou), mi = !Wi && function(ii, ui) {
                return Object.entries(ui).some((ui => {
                  let [Ui, ei] = ui;
                  return (0, zu.g)(ii, Ui, ei)
                }))
              }(Fu, ei), li = Wi || mi, Ii = (0, zi.f)(Ri, Gu), vi = !Ii && (0, zi.f)(ei, Tu.current);
              return (0, Fi.jsx)(Yu, {
                locked: mi,
                children: (0, Fi.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Gi()("CharacterPresetCard", {
                    CharacterPresetCardActive: vi,
                    CharacterPresetCardTryingOn: Ii
                  }),
                  onClick: () => {
                    du({
                      kind: "characters",
                      setName: ui
                    }), li && !(0, Bi.G)(ei, ou) ? function(ii) {
                      (0, zi.f)(ii, Gu) ? Su({}): Su({
                        ...ii
                      })
                    }(Ri) : cu(Ri)
                  },
                  children: [(0, Fi.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,ki.f)(ui)})`
                    }
                  }), li && (0, Fi.jsx)(ji.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, ui)
            }))
          }), Bu.map((ii => {
            let [ui, {
              cosmetics: Ui
            }] = ii;
            return (0, Bi.G)(Ui, ou) && (0, Fi.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Bi.d)(Ui).map((ii => {
                let [ui, Ui] = ii;
                return RU(ui, Ui)
              }))
            }, ui)
          }))]
        })
      }

      function mU(ii) {
        return (0, Fi.jsxs)(Fi.Fragment, {
          children: [("cape" === ii || "nameColour" === ii) && !(0, Si.d)(Mu) && (0, Fi.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, Fi.jsx)(Oi.d, {}), Ai((0, Oi.m)(Date.now()).unlockWithKey), au && (0, Fi.jsx)(si.j, {
              onClick: () => {
                bi()
              },
              children: Ai("general:getItNow")
            })]
          }), "characters" === ii && WU(), "emote" === ii && (0, Fi.jsx)(lu, {
            emotes: Au.get("emote"),
            equippedEmoteIds: (0, Bi.t)(Tu.current.emote, ou, xu),
            ownedPacks: ou,
            onUpdateLoadout: ii => {
              const ui = (0, Qi.n)(ii);
              var Ui;
              Tu.current = {
                ...Tu.current,
                emote: ui
              }, Mi.setPlayerCosmetics("emote", ui), Ru(), Ui = ui, fu.current = Ui, null !== Eu.current && clearTimeout(Eu.current), Eu.current = setTimeout(Nu, 350)
            },
            onEmoteSelected: ii => {
              tu(ii), du({
                kind: "piece",
                lU: "emote",
                GU: ii
              })
            },
            onEquipPreviewSkin: () => {
              ! function(ii, ui) {
                for (const Ui of Ii.x)(0, Xi.d)(Ui) && ii(Ui, "skin" === Ui ? "skin_preview" : `${Ui}_none`, !1);
                ui()
              }(yu, Ru)
            }
          }), "characters" !== ii && "emote" !== ii && (ui = ii, (0, Fi.jsxs)(Fi.Fragment, {
            children: [!1, (0, Fi.jsx)("div", {
              className: Gi()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === ui
              }),
              children: Au.get(ui).map((ii => {
                let {
                  GU: Ui,
                  hasColours: ei
                } = ii;
                return RU(ui, Ui, ei)
              }))
            })]
          }))]
        });
        var ui
      }
      return (0, Fi.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, Fi.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, Fi.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [Vu && (0, Fi.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, Fi.jsx)(Hi.b, {
                cosmetics: {
                  ...Tu.current,
                  ...Gu
                }
              })
            }), !Vu && (0, Fi.jsx)(Ti.CharacterPreview, {
              ref: hu,
              forcedCosmetics: Gu,
              Fv: Ou.id,
              emotePlaySeq: Ou.seq,
              nametag: wu,
              OR: !0,
              loadingOutfit: Mi.getPlayerCosmetics(),
              onReady: () => {
                for (const ii of Ii.x) yu(ii, Tu.current[ii], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                Hu(!0)
              }
            }), null !== uU && (0, Fi.jsx)(Iu, {
              lU: uU.lU,
              GU: uU.GU,
              colourGroup: iU,
              onPickColour: ii => {
                eU(uU, ii)
              }
            }), null !== UU && (0, Fi.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, Fi.jsx)(Qu, {
                get: UU
              })
            })]
          }), (0, Fi.jsx)("div", {
            ref: gu,
            className: "CharCustomisPartSelectorWrapper",
            ...ru,
            children: yi.map((ii => {
              const ui = (0, vu.d)(ii, Tu.current);
              return (0, Fi.jsxs)("section", {
                ref: ju(ii),
                className: Gi()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !ku(ii)
                }),
                children: [(0, Fi.jsxs)("h3", {
                  className: Gi()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== ui
                  }),
                  children: [(0, Fi.jsx)(ji.e, {
                    name: Pi.W[ii]
                  }), Ai(Pi.Z[ii]), null !== ui && (0, Fi.jsx)(Pu, {
                    name: ui
                  })]
                }), ku(ii) && mU(ii)]
              }, ii)
            }))
          })]
        })
      })
    }))
  },
  38983: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      h: () => mi
    });
    var ei = Ui(2616),
      Ri = Ui(1996);
    const Wi = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ii, ui) {
        ii !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ii;
        for (const [ei, Ri] of ui) this.pending.set(ei, Ri);
        if (null !== this.timer) return;
        const Ui = this.lastSentAt + 1100 - Date.now();
        Ui <= 0 ? this.send(ii) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ui), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ii) {
        const ui = Array.from(this.pending, (ii => {
          let [ui, Ui] = ii;
          return {
            lU: ui,
            GU: Ui
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Ui = ++this.sends;
        for (const {
            lU: Ri
          }
          of ui) this.latestSend.set(Ri, Ui);
        const ei = ii => {
            for (const {
                lU: ei
              }
              of ui) this.latestSend.get(ei) === Ui && (ii ? this.unsaved.delete(ei) : this.unsaved.set(ei, Ui))
          },
          Wi = this.heldWaiters;
        this.heldWaiters = [];
        const mi = Ri.d.updateCosmetics(ii, ui).then((() => (ei(!0), !0)), (ii => (console.error("Failed to update cosmetics", ii), ei(!1), !1))),
          li = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([li, mi]).then((ii => {
          let [ui, Ui] = ii;
          return this.sendsInFlight--, ui && Ui
        })), this.inFlight.then((ii => {
          for (const ui of Wi) ui(ii)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ii) {
        return [...this.unsaved.values()].some((ui => ui > ii))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ii => {
          this.heldWaiters.push(ii)
        }))
      }
    };

    function mi() {
      const ii = Wi.sendCount;
      return {
        whenSaved: async () => {
          const ui = await Wi.whenSaved();
          return Wi.failedSince(ii) ? "failed" : ui ? "saved" : "unsaved"
        }
      }
    }

    function li(ii, ui) {
      for (const [Ui, ei] of ui) ii.setPlayerCosmetics(Ui, ei);
      if (null === ei.gameBridge.latest("connectedGame").websocketUrl) Wi.save(ii, ui);
      else
        for (const [Ui, Ri] of ui) ei.gameBridge.send("updateMyCosmetic", {
          lU: Ui,
          GU: Ri
        })
    }
  },
  39283: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      e: () => Xi,
      g: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(476),
      Wi = Ui(22),
      mi = Ui(1347),
      li = Ui(4864),
      Gi = Ui(4867),
      Ii = Ui(31);
    let vi = null;

    function Si() {
      vi = null
    }

    function Pi(ii) {
      const ui = ii.getOwnedCosmeticPacks(),
        Ui = (0, Gi.c)(ii.dailyDrop, ui);
      return (ii, ei) => (0, li.z)(ii, ei, ui) || (0, Gi.g)(Ui, ii, ei)
    }

    function Di(ii, ui) {
      const Ui = {};
      for (const ei of Object.keys(ii)) {
        const Ri = ii[ei];
        void 0 !== Ri && ui(ei, Ri) && (Ui[ei] = Ri)
      }
      return Ui
    }

    function Zi(ii, ui) {
      return null === vi || (0, mi.x)(ii) !== Ri.r.CUSTOMISATION || vi.account !== ui ? null : vi
    }

    function Xi(ii) {
      (0, ei.useEffect)((() => {
        Si()
      }), []);
      const [ui] = (0, ei.useState)((() => {
        const ui = Zi(Wi.c.get("menuStack"), ii.whamm);
        if (null === ui) return null;
        const Ui = function(ii, ui, Ui, ei, Ri) {
          const Wi = {},
            mi = {};
          let li = !1,
            Gi = !1;
          for (const vi of Object.keys(ii)) {
            const Ii = ii[vi];
            if (void 0 === Ii || Ui[vi] !== ei[vi]) continue;
            const Si = Ri(vi, Ii);
            ui[vi] !== Ii || Si ? (Wi[vi] = Ii, mi[vi] = Si, li ||= Si) : Gi = !0
          }
          if (!li) return {};
          if (!Gi) return Wi;
          const Ii = {};
          for (const vi of Object.keys(Wi)) mi[vi] && (Ii[vi] = Wi[vi]);
          return Ii
        }(ui.triedOn, ui.lockedThen, ui.worn, ii.getPlayerCosmetics(), Pi(ii));
        return {
          ...ui,
          triedOn: Ui
        }
      }));
      return ui
    }

    function Qi(ii, ui, Ui) {
      const li = (0, ei.useRef)({
        userContext: ii,
        state: ui,
        scrollTop: Ui
      });
      li.current = {
        userContext: ii,
        state: ui,
        scrollTop: Ui
      }, (0, ei.useEffect)((() => () => {
        const ii = li.current;
        ! function(ii, ui) {
          const Ui = (0, mi.k)(ii, Ri.r.CUSTOMISATION) && (0, mi.x)(ii) !== Ri.r.CUSTOMISATION;
          vi = Ui ? ui : null
        }(Wi.c.get("menuStack"), function(ii, ui, Ui, ei) {
          return {
            ...ui,
            account: ii.whamm,
            scrollTop: Ui,
            worn: {
              ...ii.getPlayerCosmetics()
            },
            lockedThen: Di(ui.triedOn, ei)
          }
        }(ii.userContext, ii.state, ii.scrollTop(), Pi(ii.userContext)))
      }), [])
    }
    Ii.h.subscribe("appManagerUpdated|menuStack", (ii => {
      ! function(ii) {
        null === vi || (0, mi.k)(ii, Ri.r.CUSTOMISATION) || (vi = null)
      }(ii)
    }))
  },
  39371: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii,
      h: () => Gi,
      i: () => li
    });
    var ei = Ui(159);
    const Ri = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Wi = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      mi = Ri;
    new Map, new Map, new Map;

    function li(ii) {
      var ui;
      return null !== (ui = (0, ei.e)(Wi, ii)) && void 0 !== ui ? ui : null
    }

    function Gi(ii) {
      var ui;
      return null !== (ui = (0, ei.e)(mi, ii)) && void 0 !== ui ? ui : null
    }

    function Ii(ii, ui) {
      const Ui = ii[ui];
      return void 0 === Ui || null === ("pet" === ui ? li(Ui) : Gi(Ui)) ? null : Ui
    }
  },
  45326: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      g: () => mi
    });
    var ei = Ui(159),
      Ri = Ui(39371);

    function Wi(ii, ui) {
      return "pet" === ii || "aura" === ii ? (0, Ri.e)(ui, ii) : null
    }

    function mi(ii, ui) {
      var Ui, Wi, mi;
      return null !== (Ui = null !== (Wi = (0, ei.e)(ii, ui)) && void 0 !== Wi ? Wi : null === (mi = (0, Ri.h)(ui)) || void 0 === mi ? void 0 : mi.ownInFirstPerson) && void 0 !== Ui && Ui
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);