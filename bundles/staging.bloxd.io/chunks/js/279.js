export const id = 279;
export const ids = [279];
export const modules = {
  55151: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      CharacterCustomisationUI: () => mb
    });
    var xh = Bh(52),
      Vh = Bh(4627),
      kh = Bh(1388),
      Oh = Bh(1391),
      vh = Bh(1326),
      Zh = Bh.n(vh),
      Rh = Bh(747),
      nh = Bh(391),
      oh = Bh(379),
      Wh = Bh(429),
      Th = Bh(1467),
      Hh = Bh(3643),
      th = Bh(2022),
      fh = Bh(5248),
      Xh = Bh(7659),
      Kh = Bh(5559),
      mh = Bh(2706),
      wh = Bh(1924),
      lh = Bh(4763),
      Ch = Bh(19),
      ih = Bh(55154),
      Yh = Bh(2017),
      Qh = Bh(3977),
      Lh = Bh(5551),
      ph = Bh(3928),
      dh = Bh(1835);
    Bh(3675), Bh(39863), Bh(5561);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Bh(5795);
    var Ih = Bh(2748),
      Jh = Bh(5604),
      Sh = Bh(3636),
      ah = Bh(3286),
      Nh = Bh(1965),
      gh = Bh(2150);
    class Fh {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(hh) {
        null !== hh && hh !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = hh)
      }
      isFor(hh) {
        return null === this.accountId || this.accountId === hh
      }
      overlay(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return hh.map(((hh, Bh) => {
          var xh, Vh;
          return null !== (xh = null !== (Vh = this.slots.get(Bh)) && void 0 !== Vh ? Vh : bh.get(Bh)) && void 0 !== xh ? xh : hh
        }))
      }
    }
    class sh extends ah.b {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Fh;
        super("saved outfits", (async bh => {
          const Bh = hh.isFor(bh.whamm),
            xh = new Map(hh.slots),
            Vh = await Nh.c.getSavedOutfits(bh);
          return Bh ? hh.overlay(Vh, xh) : Vh
        })), this.unsaved = hh, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(hh, bh) {
        var Bh, xh;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(hh)) || this.unsaved.before.set(hh, null !== (Bh = null === (xh = this.getState().data) || void 0 === xh ? void 0 : xh[hh]) && void 0 !== Bh ? Bh : {});
        this.unsaved.slots.set(hh, bh), this.update((Bh => Bh.map(((Bh, xh) => xh === hh ? bh : Bh)))), this.sending || this.sendUnsaved()
      }
      clear(hh) {
        this.save(hh, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let hh = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Bh = new Map(this.unsaved.slots);
          let xh = this.getState().accountId;
          try {
            const hh = await Oh.userContextManager.getCurrentUserContext();
            if (xh = hh.whamm, this.unsaved.moveTo(hh.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: bh,
              data: Vh
            } = this.getState();
            let kh = Vh;
            bh === hh.whamm && null !== kh || (kh = this.unsaved.overlay(await Nh.c.getSavedOutfits(hh)), this.refresh()), await Nh.c.setSavedOutfits(hh, kh), this.unsaved.isFor(hh.whamm) && kh.forEach(((hh, bh) => {
              const xh = this.unsaved.slots.get(bh);
              void 0 === xh || xh === Bh.get(bh) ? this.unsaved.before.delete(bh) : this.unsaved.before.set(bh, hh)
            }))
          } catch (bh) {
            if (console.error("Failed to save outfits", bh), this.getState().accountId === xh && [...this.unsaved.slots].every((hh => {
                let [bh, xh] = hh;
                return Bh.get(bh) === xh
              }))) {
              const bh = [...Bh.values()].every(Xh.j);
              gh.f.showMessage({
                translationKey: bh ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const xh = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((hh => hh.map(((hh, bh) => {
                var Bh;
                return null !== (Bh = xh.get(bh)) && void 0 !== Bh ? Bh : hh
              })))), hh = !0
            }
          }
          for (const [hh, bh] of Bh) this.unsaved.slots.get(hh) === bh && this.unsaved.slots.delete(hh)
        }
        this.sending = !1, hh && this.refresh()
      }
    }
    const qh = new sh;
    var zh = Bh(1804),
      ch = Bh(1364);

    function Dh(hh) {
      let {
        wornOutfit: bh,
        onApply: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Th.D)(), {
        accountId: Oh,
        data: vh
      } = (0, ah.f)(qh, !1), {
        userContext: Rh
      } = (0, kh.e)();

      function nh(hh) {
        var Bh;
        (0, Xh.d)(null !== (Bh = qh.getState().data) && void 0 !== Bh ? Bh : [], bh, hh) ? gh.f.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): qh.save(hh, bh)
      }
      return (0, xh.useEffect)((() => {
        qh.ensureLoaded()
      }), []), null === vh || Oh !== Rh.whamm ? null : (0, ch.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, ch.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: Vh("homePage:myOutfits")
        }), (0, ch.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: vh.map(((hh, xh) => {
            const kh = (0, Xh.j)(hh);
            return (0, ch.jsxs)("div", {
              className: Zh()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !kh
              }),
              children: [(0, ch.jsxs)("div", {
                ...(0, wh.ib)(),
                role: kh ? "button" : "link",
                "data-pad-focusable": !0,
                className: Zh()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: kh,
                  CharacterPresetCardActive: !kh && (0, Xh.f)(hh, bh)
                }),
                onClick: () => {
                  kh ? nh(xh) : Bh(hh)
                },
                children: [kh && (0, ch.jsxs)(ch.Fragment, {
                  children: [(0, ch.jsx)(dh.b, {
                    name: "plus"
                  }), Vh("homePage:saveOutfit")]
                }), !kh && (0, ch.jsxs)(ch.Fragment, {
                  children: [(0, ch.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, ch.jsx)(Sh.e, {
                      cosmetics: hh
                    })
                  }), (0, ch.jsx)(wh._, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, Xh.f)(bh, hh) || nh(xh)
                    },
                    children: Vh("general:save")
                  })]
                })]
              }), !kh && (0, ch.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Vh("general:delete"),
                title: Vh("general:delete"),
                onClick: () => {
                  !async function(hh, bh) {
                    const Bh = await zh.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: xh,
                        data: Vh
                      } = qh.getState();
                    !0 === Bh && xh === Oh && null !== Vh && (0, Xh.g)(Vh[hh], bh) && qh.clear(hh)
                  }(xh, hh)
                },
                children: (0, ch.jsx)(dh.b, {
                  name: "trash-can"
                })
              })]
            }, xh)
          }))
        })]
      })
    }
    var jh = Bh(133),
      eh = Bh(1806),
      Gh = Bh(3920);

    function yh() {
      (0, Gh.s)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function Ph(hh) {
      let {
        RV: bh,
        nV: Bh,
        missingRanks: xh,
        playerRanks: Vh,
        canBuy: kh,
        closePopup: Oh
      } = hh;
      const {
        t: vh
      } = (0, Th.D)(), Zh = (0, lh.r)(Date.now()), Rh = oh.p.find((hh => Vh.includes(hh.rank))), Wh = vh((void 0 === Rh ? Zh : (0, lh.o)(Rh.id)).nameKey), {
        title: Hh,
        subtitle: th,
        textOpts: fh,
        soldRankUnlocks: Xh
      } = function(hh, bh, Bh, xh) {
        const Vh = hh.find((hh => !(0, oh.i)(oh.p, hh)));
        if (void 0 === Vh) return {
          title: Bh.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Vh) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: xh
            }
          },
          soldRankUnlocks: !1
        };
        const kh = {
          rank: nh.f[Vh].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: bh.some(nh.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: kh,
            subtitle: {
              ...kh,
              tierRank: xh
            }
          },
          soldRankUnlocks: !1
        }
      }(xh, Vh, Zh, Wh), Kh = kh && Xh;
      return (0, ch.jsx)(eh.l, {
        className: "RankLockedCosmeticPopup",
        title: Hh,
        subtitle: th,
        textOpts: fh,
        confirm: Kh ? {
          text: "general:getItNow",
          onClick: () => {
            Oh(), yh()
          }
        } : {
          text: "general:ok",
          onClick: Oh
        },
        cancel: Kh ? {
          text: "general:cancel",
          onClick: Oh
        } : void 0,
        children: (0, ch.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, ch.jsx)(Jh.d, {
            RV: bh,
            nV: Bh
          })
        })
      })
    }
    var rh = Bh(39464),
      Uh = Bh(5219);

    function Ah(hh, bh) {
      const Bh = (0, Hh.j)(hh, bh);
      return void 0 === (null === Bh || void 0 === Bh ? void 0 : Bh.colourGroup) ? null : `${Bh.cosmeticPack}_${hh}_${Bh.colourGroup}`
    }

    function Mh(hh, bh) {
      const Bh = new Set,
        xh = new Set,
        Vh = new Set;
      for (const kh of Object.keys(Hh.c[hh])) {
        const Oh = Ah(hh, kh);
        null !== Oh && ((0, Uh.z)(hh, kh, bh) ? (xh.add(Oh), (0, Uh.D)((0, Hh.j)(hh, kh).cosmeticPack, bh) || Vh.add(Oh)) : Bh.add(Oh))
      }
      for (const kh of Bh) xh.has(kh) && Vh.add(kh);
      return Vh
    }

    function Eh(hh, bh, Bh) {
      var xh;
      const Vh = (0, Hh.j)(hh, bh);
      if (void 0 === (null === Vh || void 0 === Vh ? void 0 : Vh.colourGroup)) return null;
      const kh = null === (xh = Yh.c[Vh.cosmeticPack].colourGroups) || void 0 === xh ? void 0 : xh[Vh.colourGroup];
      return !0 !== (null === kh || void 0 === kh ? void 0 : kh.showSwatchSelector) || Bh.has(Ah(hh, bh)) ? null : kh
    }

    function uh(hh, bh, Bh, xh) {
      return !(0, Uh.z)(hh, bh, Bh) || xh && null !== (0, Uh.p)(hh, bh, Bh)
    }

    function hb(hh, bh, Bh, xh) {
      const Vh = Mh(hh, bh),
        kh = [],
        Oh = Object.keys(Hh.c[hh]).sort(((bh, Bh) => {
          var xh, Vh, kh, Oh;
          return (null !== (xh = null === (Vh = (0, Hh.j)(hh, bh)) || void 0 === Vh ? void 0 : Vh.clientIdx) && void 0 !== xh ? xh : 0) - (null !== (kh = null === (Oh = (0, Hh.j)(hh, Bh)) || void 0 === Oh ? void 0 : Oh.clientIdx) && void 0 !== kh ? kh : 0)
        }));
      for (const Zh of Oh) {
        var vh;
        if (!uh(hh, Zh, bh, Bh)) continue;
        const Oh = Eh(hh, Zh, Vh),
          Rh = (0, Hh.f)(Zh);
        if (null === Oh || !Rh) {
          kh.push({
            nV: Zh,
            hasColours: !1
          });
          continue
        }
        const nh = (0, Yh.h)(Oh.colours),
          oh = null !== (vh = xh[Ah(hh, Zh)]) && void 0 !== vh ? vh : nh;
        (null === (0, Hh.j)(hh, `${hh}_${Rh[0]}_${oh}`) ? nh : oh).toString() === Rh[1].toString() && kh.push({
          nV: Zh,
          hasColours: !0
        })
      }
      return kh
    }
    const bb = CSS.supports("content-visibility", "auto");
    var Bb = Bh(3645),
      xb = Bh(5596),
      Vb = Bh(1815);

    function kb(hh) {
      let {
        emotes: bh,
        equippedEmoteIds: Bh,
        ownedPacks: xh,
        onUpdateLoadout: Vh,
        onEmoteSelected: kh,
        onEquipPreviewSkin: Oh
      } = hh;
      const {
        t: vh
      } = (0, Th.D)(), nh = new Set(Bh), oh = Bh.length >= Rh.p;
      return (0, ch.jsxs)(ch.Fragment, {
        children: [!1, (0, ch.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, ch.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: vh("emotes:equippedCount", {
              count: Bh.length,
              max: Rh.p
            })
          }), (0, ch.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: vh("emotes:loadoutHint")
          })]
        }), (0, ch.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: bh.map((hh => {
            var bh, Oh;
            let {
              nV: Rh
            } = hh;
            const Wh = Rh,
              Th = Bh.indexOf(Wh),
              Hh = -1 !== Th,
              th = (0, Uh.z)("emote", Wh, xh),
              fh = th || !Hh && oh;
            return (0, ch.jsxs)("div", {
              className: Zh()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: Hh
              }),
              "data-click-sound": "on",
              onClick: () => {
                kh(Wh)
              },
              children: [(0, ch.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, ch.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,xb.d)("emote",Wh)})`
                  },
                  "aria-hidden": !0
                }), (0, ch.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (bh = null === (Oh = (0, Bb.h)(Wh)) || void 0 === Oh ? void 0 : Oh.displayName) && void 0 !== bh ? bh : Wh
                })]
              }), (0, ch.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [Hh && (0, ch.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Th + 1
                }), th && (0, ch.jsx)(dh.b, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, ch.jsx)(Vb.f, {
                  tooltipInner: (0, ch.jsx)(ch.Fragment, {
                    children: vh(Hh ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, ch.jsx)("div", {
                    className: Zh()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: fh,
                      EmoteCustomPartToggleEquipped: Hh
                    }),
                    "data-click-sound": fh ? "off" : "on",
                    onClick: hh => {
                      hh.stopPropagation(), fh || function(hh) {
                        nh.has(hh) ? Vh(Bh.filter((bh => bh !== hh))) : oh || Vh([...Bh, hh])
                      }(Wh)
                    },
                    children: (0, ch.jsx)(dh.b, {
                      name: Hh ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, Wh)
          }))
        })]
      })
    }
    var Ob = Bh(1546);

    function vb(hh) {
      var bh;
      let {
        RV: Bh,
        nV: xh,
        colourGroup: Vh,
        onPickColour: kh
      } = hh;
      const Oh = null === (bh = (0, Hh.f)(xh)) || void 0 === bh ? void 0 : bh[1].toString(),
        vh = Vh.colours.map(((hh, bh) => ({
          colour: hh,
          index: bh
        }))).sort(((hh, bh) => hh.colour.order - bh.colour.order));
      return (0, ch.jsxs)(Ob.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, ch.jsx)(dh.b, {
          className: "CharCustomisationPiecePanelIcon",
          name: Wh.V[Bh]
        }), (0, ch.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: vh.map((hh => {
            let {
              colour: bh,
              index: Bh
            } = hh;
            return (0, ch.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Bh+1}`,
              className: Zh()("CosmeticColorOption", {
                CosmeticColorOptionSelected: Oh === Bh.toString()
              }),
              style: {
                backgroundColor: `rgb(${bh.rbg.join(",")})`
              },
              onClick: () => {
                kh(Bh)
              }
            }, bh.rbg.join())
          }))
        })]
      })
    }
    var Zb = Bh(45785),
      Rb = Bh(7290);

    function nb(hh) {
      let {
        name: bh
      } = hh;
      const {
        t: Bh
      } = (0, Th.D)(), {
        clientEscMenuOptions: xh
      } = (0, Ch.m)(["clientEscMenuOptions"]), Vh = xh.ownCosmeticsInFirstPerson;
      return (0, ch.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [Bh("general:showInFirstPerson"), (0, ch.jsx)(Rb.c, {
          checked: (0, Zb.f)(Vh, bh),
          onChange: hh => {
            Ch.d.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...Vh,
                [bh]: hh.target.checked
              }
            })
          }
        })]
      })
    }
    var ob = Bh(5532),
      Wb = Bh(4715);
    const Tb = {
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

    function Hb(hh) {
      let {
        get: {
          kind: bh,
          pack: Bh
        }
      } = hh;
      const {
        t: xh
      } = (0, Th.D)();
      return (0, ch.jsxs)(wh.N, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, ob.c)(Bh, "triedOnGet")
        },
        children: [(0, ch.jsx)(dh.b, {
          name: "store"
        }), "characters" === bh ? xh("homePage:getPack", {
          name: (0, Wb.f)(Bh)
        }) : xh(Tb[bh])]
      })
    }
    var tb = Bh(5227);

    function fb(hh) {
      let {
        locked: bh,
        children: Bh
      } = hh;
      return bh ? (0, ch.jsx)(Xb, {
        children: Bh
      }) : Bh
    }

    function Xb(hh) {
      var bh;
      let {
        children: Bh
      } = hh;
      const {
        t: xh
      } = (0, Th.D)(), {
        userContext: Vh
      } = (0, kh.e)(), Oh = null !== (bh = Vh.dailyDrop) && void 0 !== bh && bh.hidden ? xh("dailyDrop:lockedFromHidden") : xh("dailyDrop:lockedFrom");
      return (0, ch.jsx)(Vb.f, {
        tooltipInner: (0, ch.jsx)(ch.Fragment, {
          children: Oh
        }),
        children: Bh
      })
    }
    var Kb = Bh(39747);
    const mb = (0, xh.memo)((function(hh) {
      var bh, Bh, vh, ah, Nh, gh;
      let {
        sections: Fh,
        jump: sh,
        onSectionShown: qh
      } = hh;
      const {
        t: eh
      } = (0, Th.D)(), {
        userContext: Gh,
        isUserContextUpdating: uh
      } = (0, kh.e)(), Bb = (0, Vh.c)(), {
        gameState: xb
      } = (0, Ch.m)(["gameState"]), Vb = (0, Kb.d)(Gh), [Ob, Rb] = (0, xh.useState)(null !== (bh = null === Vb || void 0 === Vb ? void 0 : Vb.triedOn) && void 0 !== bh ? bh : {}), [ob, Wb] = (0, xh.useState)(null !== (Bh = null === Vb || void 0 === Vb ? void 0 : Vb.colourIdx) && void 0 !== Bh ? Bh : {}), [Tb, Xb] = (0, xh.useState)(null !== (vh = null === Vb || void 0 === Vb ? void 0 : Vb.clicked) && void 0 !== vh ? vh : null), {
        previewEmote: mb,
        triggerEmote: wb
      } = (0, Kh.i)(), lb = (0, xh.useRef)(Rh.y.reduce(((hh, bh) => (hh[bh] = (0, fh.c)(bh), hh)), {})), Cb = (0, xh.useRef)(!1), ib = (0, xh.useRef)(null), {
        listRef: Yb,
        listProps: Qb,
        isSectionDrawn: Lb,
        sectionRef: pb,
        scrollTop: db
      } = function(hh, bh, Bh) {
        let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const kh = (0, xh.useRef)(null),
          Oh = (0, xh.useRef)(null !== Vh && void 0 !== Vh ? Vh : 0),
          vh = (0, xh.useRef)(Vh),
          Zh = (0, xh.useRef)(new Map),
          Rh = (0, xh.useRef)(null),
          nh = (0, xh.useRef)(null),
          [oh, Wh] = (0, xh.useState)(new Set);

        function Th() {
          null !== nh.current && (cancelAnimationFrame(nh.current), nh.current = null)
        }

        function Hh(hh, bh, Bh) {
          let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const vh = kh.current,
            Zh = vh.scrollTop,
            Rh = hh();
          vh.scrollTop = Rh, Oh.current = bh ? Rh : vh.scrollTop;
          const oh = vh.scrollTop === Zh ? xh + 1 : 0;
          if (Vh <= 1 || oh > 2 && (!bh || Math.abs(vh.scrollTop - Rh) < 1)) return nh.current = null, void Bh();
          nh.current = requestAnimationFrame((() => {
            Hh(hh, bh, Bh, oh, Vh - 1)
          }))
        }

        function th() {
          if (null !== nh.current) return;
          const bh = kh.current;
          Oh.current = bh.scrollTop;
          const xh = bh.getBoundingClientRect().top,
            Vh = bh.scrollTop + bh.clientHeight >= bh.scrollHeight - 2;
          let vh = hh[0];
          for (const Bh of hh) {
            const hh = Zh.current.get(Bh);
            hh && (Vh || hh.getBoundingClientRect().top <= xh + 48) && (vh = Bh)
          }
          vh !== Rh.current && (Rh.current = vh, Bh(vh))
        }
        return (0, xh.useEffect)((() => {
          if (bb) return;
          const hh = new Map;
          for (const [Bh, xh] of Zh.current) hh.set(xh, Bh);
          const bh = new IntersectionObserver((bh => {
            const Bh = bh.filter((hh => hh.isIntersecting));
            Bh.length > 0 && Wh((bh => {
              const xh = new Set(bh);
              for (const Vh of Bh) xh.add(hh.get(Vh.target));
              return xh
            }))
          }), {
            root: kh.current,
            rootMargin: "100% 0px"
          });
          for (const Bh of hh.keys()) bh.observe(Bh);
          return () => {
            bh.disconnect()
          }
        }), [hh]), (0, xh.useLayoutEffect)((() => {
          var xh;
          const Vh = vh.current;
          if (vh.current = null, null !== Vh) return Hh((() => Vh), !0, th), Th;
          const Oh = 0 === bh.seq ? hh[0] : hh.includes(bh.tab) ? bh.tab : null !== (xh = Rh.current) && void 0 !== xh ? xh : hh[0];
          Rh.current = Oh, Bh(Oh);
          const nh = Zh.current.get(bh.tab);
          if (0 !== bh.seq && nh) {
            const hh = kh.current;
            Hh((() => hh.scrollTop + nh.getBoundingClientRect().top - hh.getBoundingClientRect().top), !1, (() => {}))
          }
          return Th
        }), [bh]), {
          listRef: kh,
          scrollTop: () => Oh.current,
          listProps: {
            onScroll: th,
            onWheel: Th,
            onTouchStart: Th,
            onPointerDown: Th,
            onKeyDown: Th
          },
          isSectionDrawn: hh => bb || oh.has(hh),
          sectionRef: hh => bh => {
            bh ? Zh.current.set(hh, bh) : Zh.current.delete(hh)
          }
        }
      }(Fh, sh, qh, null !== (ah = null === Vb || void 0 === Vb ? void 0 : Vb.scrollTop) && void 0 !== ah ? ah : null);
      (0, Kb.e)(Gh, {
        triedOn: Ob,
        clicked: Tb,
        colourIdx: ob
      }, db);
      const [Ib, Jb] = (0, xh.useState)(!1), Sb = (0, xh.useRef)(null), ab = (0, xh.useRef)(null);

      function Nb() {
        null !== Sb.current && (clearTimeout(Sb.current), Sb.current = null);
        const hh = ab.current;
        null !== hh && (ab.current = null, (0, rh.d)(Gh, [
          ["emote", hh]
        ]))
      }

      function gb(hh, bh, Bh) {
        var xh;
        lb.current = {
          ...lb.current,
          [hh]: bh
        }, Bb(), Bh && (0, rh.d)(Gh, [
          [hh, bh]
        ]);
        const Vh = (0, Hh.f)(bh),
          kh = Ah(hh, bh);
        Vh && null !== kh && Wb((hh => ({
          ...hh,
          [kh]: parseInt(Vh[1])
        }))), null !== (xh = ib.current) && void 0 !== xh && xh.isReady() && ib.current.updateCosmetic(hh, bh)
      }

      function Fb(hh) {
        Rb((bh => {
          const Bh = {
            ...bh
          };
          return delete Bh[hh], Bh
        }))
      }

      function sb(hh) {
        Object.keys(Ob).length > 0 && Rb({});
        const bh = (0, Uh.m)(hh, lb.current, qb, cb);
        for (const [Bh, xh] of bh) gb(Bh, xh, !1);
        bh.length > 0 && (0, rh.d)(Gh, bh)
      }(0, mh.e)("cosmeticsUpdated", (hh => {
        let bh = !1;
        for (const {
            local: Bh,
            RV: xh,
            nV: Vh
          }
          of hh) {
          if (!Bh) return;
          bh = !0, Cb.current || gb(xh, Vh, !1), Bb()
        }
        bh && (Cb.current = !0)
      })), (0, xh.useEffect)((() => {
        if (!uh) {
          for (const [hh, bh] of Object.entries(Gh.getPlayerCosmetics())) gb(hh, bh, !1);
          Bb()
        }
      }), [uh]), (0, xh.useEffect)((() => () => {
        Nb()
      }), []);
      const qb = Gh.getOwnedCosmeticPacks(),
        zb = (0, tb.e)(Gh.dailyDrop, qb),
        cb = (hh, bh) => (0, tb.h)(zb, hh, bh),
        Db = (0, Ih.usePurchasesAllowed)(),
        jb = (0, xh.useMemo)((() => {
          const hh = new Map;
          for (const bh of Fh) "characters" !== bh && hh.set(bh, hb(bh, qb, Db, ob));
          return hh
        }), [Fh, qb, Db, ob]),
        eb = Gh.getPlayerRanks(),
        Gb = Gh === Oh.NULL_USER_CONTEXT ? "" : Gh.getPlayerName(),
        yb = null !== (Nh = null !== (gh = Ob.nameColour) && void 0 !== gh ? gh : Gh.getPlayerCosmetics().nameColour) && void 0 !== Nh ? Nh : nh.b,
        Pb = (0, xh.useMemo)((() => ({
          name: Gb,
          ranks: eb,
          nameColour: yb
        })), [Gb, eb, yb]),
        rb = Object.entries(th.d).filter((hh => {
          let [bh, Bh] = hh;
          const xh = Yh.c[Bh.cosmeticPack],
            Vh = (0, Qh.E)(Bh.cosmetics, qb) || (0, Uh.E)(Bh.cosmetics, qb),
            kh = void 0 !== (0, Uh.f)(bh);
          return !!(xh.clientSelectable || kh || Vh) && !((xh.purchasable || kh) && !Vh && !Db)
        })),
        Ub = "piece" === (null === Tb || void 0 === Tb ? void 0 : Tb.kind) ? Tb : null,
        Ab = null !== Ub && Ob[Ub.RV] === Ub.nV,
        Mb = null !== Ub && !Ab && lb.current[Ub.RV] === Ub.nV,
        Eb = null === Ub ? null : function(hh, bh, Bh) {
          return Eh(hh, bh, Mh(hh, Bh))
        }(Ub.RV, Ub.nV, qb),
        ub = (Ab || Mb) && null !== Eb ? Ub : null,
        hB = Db && null !== Tb ? (0, Uh.i)(Tb, qb) : null;

      function bB(hh, bh) {
        let {
          RV: Bh,
          nV: xh
        } = hh;
        const Vh = `${Bh}_${(0,Hh.f)(xh)[0]}_${bh}`;
        Wb((hh => ({
          ...hh,
          [Ah(Bh, xh)]: bh
        }))), Xb({
          kind: "piece",
          RV: Bh,
          nV: Vh
        }), ((hh, bh) => (0, Uh.z)(hh, bh, qb) || cb(hh, bh))(Bh, Vh) ? Rb((hh => ({
          ...hh,
          [Bh]: Vh
        }))) : (Ob[Bh] && Fb(Bh), gb(Bh, Vh, !0))
      }

      function BB(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const xh = bh === lb.current[hh],
          Vh = Ob[hh] === bh,
          kh = (0, Uh.z)(hh, bh, qb),
          Oh = !kh && (0, tb.h)(zb, hh, bh),
          vh = kh || Oh,
          Rh = vh || xh ? [] : function(hh, bh, Bh) {
            if ("cape" === hh) {
              const {
                needsSuperRankPerks: hh,
                rank: xh
              } = nh.e[bh];
              return [...hh && !(0, oh.e)(Bh) ? [oh.t.rank] : [], ...void 0 === xh || Bh.includes(xh) ? [] : [xh]]
            }
            return "nameColour" !== hh || (0, jh.Pc)(Bh, bh) ? [] : [oh.t.rank]
          }(hh, bh, eb),
          Wh = 0 === Rh.length;
        return (0, ch.jsx)(fb, {
          locked: Oh,
          children: (0, ch.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Zh()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: xh && !Vh,
              TryingOnCharCustomPartWrapper: Vh,
              DisabledCharCustomPartWrapper: !Wh,
              CharCustomPartWrapperProfileEffect: "profileEffect" === hh
            }),
            onClick: () => {
              if (!Wh) return Bh = {
                RV: hh,
                nV: bh,
                missingRanks: Rh,
                playerRanks: eb,
                canBuy: Db
              }, void zh.NotificationProvider.showCustomPopup({
                body: hh => (0, ch.jsx)(Ph, {
                  ...Bh,
                  closePopup: hh
                }),
                disableExitButton: !0
              });
              var Bh;
              if (Xb({
                  kind: "piece",
                  RV: hh,
                  nV: bh
                }), vh) Rb((Bh => {
                if (Bh[hh] === bh) {
                  const bh = {
                    ...Bh
                  };
                  return delete bh[hh], bh
                }
                return {
                  ...Bh,
                  [hh]: bh
                }
              }));
              else {
                var xh;
                if (Ob[hh] && Fb(hh), bh === lb.current[hh]) return;
                (Ib || null !== (xh = ib.current) && void 0 !== xh && xh.isReady()) && gb(hh, bh, !0)
              }
            },
            children: ["profileEffect" === hh && (0, ch.jsx)(Lh.c, {
              profileEffect: bh,
              name: Gh.getPlayerName(),
              cosmetics: Gh.getPlayerCosmetics()
            }), "profileEffect" !== hh && (0, ch.jsx)(Jh.d, {
              RV: hh,
              nV: bh
            }), vh && (0, ch.jsx)(dh.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Bh && (0, ch.jsx)(dh.b, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, bh)
      }

      function xB() {
        return (0, ch.jsxs)(ch.Fragment, {
          children: [!1, (0, ch.jsx)(Dh, {
            wornOutfit: (0, Xh.m)(lb.current),
            onApply: hh => {
              sb(hh)
            }
          }), (0, ch.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: rb.map((hh => {
              let [bh, Bh] = hh;
              const {
                cosmetics: xh
              } = Bh, Vh = (0, th.f)(Bh), kh = (0, Uh.A)(xh, qb), Oh = !kh && function(hh, bh) {
                return Object.entries(bh).some((bh => {
                  let [Bh, xh] = bh;
                  return (0, tb.h)(hh, Bh, xh)
                }))
              }(zb, xh), vh = kh || Oh, Rh = (0, Xh.f)(Vh, Ob), nh = !Rh && (0, Xh.f)(xh, lb.current);
              return (0, ch.jsx)(fb, {
                locked: Oh,
                children: (0, ch.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Zh()("CharacterPresetCard", {
                    CharacterPresetCardActive: nh,
                    CharacterPresetCardTryingOn: Rh
                  }),
                  onClick: () => {
                    Xb({
                      kind: "characters",
                      setName: bh
                    }), vh && !(0, Uh.E)(xh, qb) ? function(hh) {
                      (0, Xh.f)(hh, Ob) ? Rb({}): Rb({
                        ...hh
                      })
                    }(Vh) : sb(Vh)
                  },
                  children: [(0, ch.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,ph.h)(bh)})`
                    }
                  }), vh && (0, ch.jsx)(dh.b, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, bh)
            }))
          }), rb.map((hh => {
            let [bh, {
              cosmetics: Bh
            }] = hh;
            return (0, Uh.E)(Bh, qb) && (0, ch.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Uh.c)(Bh).map((hh => {
                let [bh, Bh] = hh;
                return BB(bh, Bh)
              }))
            }, bh)
          }))]
        })
      }

      function VB(hh) {
        return (0, ch.jsxs)(ch.Fragment, {
          children: [("cape" === hh || "nameColour" === hh) && !(0, oh.e)(eb) && (0, ch.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, ch.jsx)(lh.j, {}), eh((0, lh.r)(Date.now()).unlockWithKey), Db && (0, ch.jsx)(wh.l, {
              onClick: () => {
                yh()
              },
              children: eh("general:getItNow")
            })]
          }), "characters" === hh && xB(), "emote" === hh && (0, ch.jsx)(kb, {
            emotes: jb.get("emote"),
            equippedEmoteIds: (0, Uh.t)(lb.current.emote, qb, cb),
            ownedPacks: qb,
            onUpdateLoadout: hh => {
              const bh = (0, fh.i)(hh);
              var Bh;
              lb.current = {
                ...lb.current,
                emote: bh
              }, Gh.setPlayerCosmetics("emote", bh), Bb(), Bh = bh, ab.current = Bh, null !== Sb.current && clearTimeout(Sb.current), Sb.current = setTimeout(Nb, 350)
            },
            onEmoteSelected: hh => {
              wb(hh), Xb({
                kind: "piece",
                RV: "emote",
                nV: hh
              })
            },
            onEquipPreviewSkin: () => {
              ! function(hh, bh) {
                for (const Bh of Rh.y)(0, th.j)(Bh) && hh(Bh, "skin" === Bh ? "skin_preview" : `${Bh}_none`, !1);
                bh()
              }(gb, Bb)
            }
          }), "characters" !== hh && "emote" !== hh && (bh = hh, (0, ch.jsxs)(ch.Fragment, {
            children: [!1, (0, ch.jsx)("div", {
              className: Zh()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === bh
              }),
              children: jb.get(bh).map((hh => {
                let {
                  nV: Bh,
                  hasColours: xh
                } = hh;
                return BB(bh, Bh, xh)
              }))
            })]
          }))]
        });
        var bh
      }
      return (0, ch.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, ch.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, ch.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [Ib && (0, ch.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, ch.jsx)(Sh.e, {
                cosmetics: {
                  ...lb.current,
                  ...Ob
                }
              })
            }), !Ib && (0, ch.jsx)(ih.CharacterPreview, {
              ref: ib,
              forcedCosmetics: Ob,
              EZ: mb.id,
              emotePlaySeq: mb.seq,
              nametag: Pb,
              KB: !0,
              loadingOutfit: Gh.getPlayerCosmetics(),
              onReady: () => {
                for (const hh of Rh.y) gb(hh, lb.current[hh], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                Jb(!0)
              }
            }), null !== ub && (0, ch.jsx)(vb, {
              RV: ub.RV,
              nV: ub.nV,
              colourGroup: Eb,
              onPickColour: hh => {
                bB(ub, hh)
              }
            }), null !== hB && (0, ch.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, ch.jsx)(Hb, {
                get: hB
              })
            })]
          }), (0, ch.jsx)("div", {
            ref: Yb,
            className: "CharCustomisPartSelectorWrapper",
            ...Qb,
            children: Fh.map((hh => {
              const bh = (0, Zb.d)(hh, lb.current);
              return (0, ch.jsxs)("section", {
                ref: pb(hh),
                className: Zh()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !Lb(hh)
                }),
                children: [(0, ch.jsxs)("h3", {
                  className: Zh()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== bh
                  }),
                  children: [(0, ch.jsx)(dh.b, {
                    name: Wh.V[hh]
                  }), eh(Wh.Z[hh]), null !== bh && (0, ch.jsx)(nb, {
                    name: bh
                  })]
                }), Lb(hh) && VB(hh)]
              }, hh)
            }))
          })]
        })
      })
    }))
  },
  39464: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      h: () => Oh
    });
    var xh = Bh(2639),
      Vh = Bh(1965);
    const kh = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(hh, bh) {
        hh !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = hh;
        for (const [xh, Vh] of bh) this.pending.set(xh, Vh);
        if (null !== this.timer) return;
        const Bh = this.lastSentAt + 1100 - Date.now();
        Bh <= 0 ? this.send(hh) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Bh), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(hh) {
        const bh = Array.from(this.pending, (hh => {
          let [bh, Bh] = hh;
          return {
            RV: bh,
            nV: Bh
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Bh = ++this.sends;
        for (const {
            RV: Vh
          }
          of bh) this.latestSend.set(Vh, Bh);
        const xh = hh => {
            for (const {
                RV: xh
              }
              of bh) this.latestSend.get(xh) === Bh && (hh ? this.unsaved.delete(xh) : this.unsaved.set(xh, Bh))
          },
          kh = this.heldWaiters;
        this.heldWaiters = [];
        const Oh = Vh.c.updateCosmetics(hh, bh).then((() => (xh(!0), !0)), (hh => (console.error("Failed to update cosmetics", hh), xh(!1), !1))),
          vh = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([vh, Oh]).then((hh => {
          let [bh, Bh] = hh;
          return this.sendsInFlight--, bh && Bh
        })), this.inFlight.then((hh => {
          for (const bh of kh) bh(hh)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(hh) {
        return [...this.unsaved.values()].some((bh => bh > hh))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((hh => {
          this.heldWaiters.push(hh)
        }))
      }
    };

    function Oh() {
      const hh = kh.sendCount;
      return {
        whenSaved: async () => {
          const bh = await kh.whenSaved();
          return kh.failedSince(hh) ? "failed" : bh ? "saved" : "unsaved"
        }
      }
    }

    function vh(hh, bh) {
      for (const [Bh, xh] of bh) hh.setPlayerCosmetics(Bh, xh);
      if (null === xh.gameBridge.latest("connectedGame").websocketUrl) kh.save(hh, bh);
      else
        for (const [Bh, Vh] of bh) xh.gameBridge.send("updateMyCosmetic", {
          RV: Bh,
          nV: Vh
        })
    }
  },
  39747: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      d: () => th,
      e: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(429),
      kh = Bh(19),
      Oh = Bh(1342),
      vh = Bh(5219),
      Zh = Bh(5227),
      Rh = Bh(23);
    let nh = null;

    function oh() {
      nh = null
    }

    function Wh(hh) {
      const bh = hh.getOwnedCosmeticPacks(),
        Bh = (0, Zh.e)(hh.dailyDrop, bh);
      return (hh, xh) => (0, vh.z)(hh, xh, bh) || (0, Zh.h)(Bh, hh, xh)
    }

    function Th(hh, bh) {
      const Bh = {};
      for (const xh of Object.keys(hh)) {
        const Vh = hh[xh];
        void 0 !== Vh && bh(xh, Vh) && (Bh[xh] = Vh)
      }
      return Bh
    }

    function Hh(hh, bh) {
      return null === nh || (0, Oh.y)(hh) !== Vh.o.CUSTOMISATION || nh.account !== bh ? null : nh
    }

    function th(hh) {
      (0, xh.useEffect)((() => {
        oh()
      }), []);
      const [bh] = (0, xh.useState)((() => {
        const bh = Hh(kh.d.get("menuStack"), hh.whamm);
        if (null === bh) return null;
        const Bh = function(hh, bh, Bh, xh, Vh) {
          const kh = {},
            Oh = {};
          let vh = !1,
            Zh = !1;
          for (const nh of Object.keys(hh)) {
            const Rh = hh[nh];
            if (void 0 === Rh || Bh[nh] !== xh[nh]) continue;
            const oh = Vh(nh, Rh);
            bh[nh] !== Rh || oh ? (kh[nh] = Rh, Oh[nh] = oh, vh ||= oh) : Zh = !0
          }
          if (!vh) return {};
          if (!Zh) return kh;
          const Rh = {};
          for (const nh of Object.keys(kh)) Oh[nh] && (Rh[nh] = kh[nh]);
          return Rh
        }(bh.triedOn, bh.lockedThen, bh.worn, hh.getPlayerCosmetics(), Wh(hh));
        return {
          ...bh,
          triedOn: Bh
        }
      }));
      return bh
    }

    function fh(hh, bh, Bh) {
      const vh = (0, xh.useRef)({
        userContext: hh,
        state: bh,
        scrollTop: Bh
      });
      vh.current = {
        userContext: hh,
        state: bh,
        scrollTop: Bh
      }, (0, xh.useEffect)((() => () => {
        const hh = vh.current;
        ! function(hh, bh) {
          const Bh = (0, Oh.l)(hh, Vh.o.CUSTOMISATION) && (0, Oh.y)(hh) !== Vh.o.CUSTOMISATION;
          nh = Bh ? bh : null
        }(kh.d.get("menuStack"), function(hh, bh, Bh, xh) {
          return {
            ...bh,
            account: hh.whamm,
            scrollTop: Bh,
            worn: {
              ...hh.getPlayerCosmetics()
            },
            lockedThen: Th(bh.triedOn, xh)
          }
        }(hh.userContext, hh.state, hh.scrollTop(), Wh(hh.userContext)))
      }), [])
    }
    Rh.i.subscribe("appManagerUpdated|menuStack", (hh => {
      ! function(hh) {
        null === nh || (0, Oh.l)(hh, Vh.o.CUSTOMISATION) || (nh = null)
      }(hh)
    }))
  },
  39837: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Rh,
      g: () => Zh,
      h: () => vh
    });
    var xh = Bh(119);
    const Vh = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let kh = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Oh = Vh;
    new Map, new Map, new Map;

    function vh(hh) {
      var bh;
      return null !== (bh = (0, xh.c)(kh, hh)) && void 0 !== bh ? bh : null
    }

    function Zh(hh) {
      var bh;
      return null !== (bh = (0, xh.c)(Oh, hh)) && void 0 !== bh ? bh : null
    }

    function Rh(hh, bh) {
      const Bh = hh[bh];
      return void 0 === Bh || null === ("pet" === bh ? vh(Bh) : Zh(Bh)) ? null : Bh
    }
  },
  45785: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      f: () => Oh
    });
    var xh = Bh(119),
      Vh = Bh(39837);

    function kh(hh, bh) {
      return "pet" === hh || "aura" === hh ? (0, Vh.e)(bh, hh) : null
    }

    function Oh(hh, bh) {
      var Bh, kh, Oh;
      return null !== (Bh = null !== (kh = (0, xh.c)(hh, bh)) && void 0 !== kh ? kh : null === (Oh = (0, Vh.g)(bh)) || void 0 === Oh ? void 0 : Oh.ownInFirstPerson) && void 0 !== Bh && Bh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);