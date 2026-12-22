export const id = 272;
export const ids = [272];
export const modules = {
  54518: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      CharacterCustomisationUI: () => qm
    });
    var Qk = Gk(68),
      hk = Gk(3940),
      ck = Gk(1355),
      xk = Gk(1362),
      Hk = Gk(1291),
      Jk = Gk.n(Hk),
      dk = Gk(767),
      Zk = Gk(722),
      jk = Gk(711),
      Mk = Gk(439),
      nk = Gk(1424),
      ek = Gk(3305),
      Xk = Gk(2024),
      Uk = Gk(4606),
      gk = Gk(7179),
      lk = Gk(4969),
      pk = Gk(2629),
      qk = Gk(1913),
      Ck = Gk(4134),
      Rk = Gk(19),
      Pk = Gk(54524),
      Lk = Gk(2019),
      ik = Gk(3300),
      Ik = Gk(4922),
      Tk = Gk(3240),
      vk = Gk(1807);
    Gk(4504), Gk(39215), Gk(4973);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Gk(5243);
    var Sk = Gk(2672),
      uk = Gk(5001),
      Dk = Gk(4191),
      ak = Gk(4658),
      wk = Gk(1958),
      Ek = Gk(2132);
    class Yk {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(kk) {
        null !== kk && kk !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = kk)
      }
      isFor(kk) {
        return null === this.accountId || this.accountId === kk
      }
      overlay(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return kk.map(((kk, Gk) => {
          var Qk, hk;
          return null !== (Qk = null !== (hk = this.slots.get(Gk)) && void 0 !== hk ? hk : mk.get(Gk)) && void 0 !== Qk ? Qk : kk
        }))
      }
    }
    class Ok extends ak.b {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Yk;
        super("saved outfits", (async mk => {
          const Gk = kk.isFor(mk.whamm),
            Qk = new Map(kk.slots),
            hk = await wk.b.getSavedOutfits(mk);
          return Gk ? kk.overlay(hk, Qk) : hk
        })), this.unsaved = kk, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(kk, mk) {
        var Gk, Qk;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(kk)) || this.unsaved.before.set(kk, null !== (Gk = null === (Qk = this.getState().data) || void 0 === Qk ? void 0 : Qk[kk]) && void 0 !== Gk ? Gk : {});
        this.unsaved.slots.set(kk, mk), this.update((Gk => Gk.map(((Gk, Qk) => Qk === kk ? mk : Gk)))), this.sending || this.sendUnsaved()
      }
      clear(kk) {
        this.save(kk, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let kk = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Gk = new Map(this.unsaved.slots);
          let Qk = this.getState().accountId;
          try {
            const kk = await xk.userContextManager.getCurrentUserContext();
            if (Qk = kk.whamm, this.unsaved.moveTo(kk.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: mk,
              data: hk
            } = this.getState();
            let ck = hk;
            mk === kk.whamm && null !== ck || (ck = this.unsaved.overlay(await wk.b.getSavedOutfits(kk)), this.refresh()), await wk.b.setSavedOutfits(kk, ck), this.unsaved.isFor(kk.whamm) && ck.forEach(((kk, mk) => {
              const Qk = this.unsaved.slots.get(mk);
              void 0 === Qk || Qk === Gk.get(mk) ? this.unsaved.before.delete(mk) : this.unsaved.before.set(mk, kk)
            }))
          } catch (mk) {
            if (console.error("Failed to save outfits", mk), this.getState().accountId === Qk && [...this.unsaved.slots].every((kk => {
                let [mk, Qk] = kk;
                return Gk.get(mk) === Qk
              }))) {
              const mk = [...Gk.values()].every(gk.n);
              Ek.i.showMessage({
                translationKey: mk ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Qk = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((kk => kk.map(((kk, mk) => {
                var Gk;
                return null !== (Gk = Qk.get(mk)) && void 0 !== Gk ? Gk : kk
              })))), kk = !0
            }
          }
          for (const [kk, mk] of Gk) this.unsaved.slots.get(kk) === mk && this.unsaved.slots.delete(kk)
        }
        this.sending = !1, kk && this.refresh()
      }
    }
    const Kk = new Ok;
    var bk = Gk(1757),
      tk = Gk(1322);

    function Bk(kk) {
      let {
        wornOutfit: mk,
        onApply: Gk
      } = kk;
      const {
        t: hk
      } = (0, nk.F)(), {
        accountId: xk,
        data: Hk
      } = (0, ak.h)(Kk, !1), {
        userContext: dk
      } = (0, ck.b)();

      function Zk(kk) {
        var Gk;
        (0, gk.d)(null !== (Gk = Kk.getState().data) && void 0 !== Gk ? Gk : [], mk, kk) ? Ek.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): Kk.save(kk, mk)
      }
      return (0, Qk.useEffect)((() => {
        Kk.ensureLoaded()
      }), []), null === Hk || xk !== dk.whamm ? null : (0, tk.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, tk.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: hk("homePage:myOutfits")
        }), (0, tk.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Hk.map(((kk, Qk) => {
            const ck = (0, gk.n)(kk);
            return (0, tk.jsxs)("div", {
              className: Jk()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !ck
              }),
              children: [(0, tk.jsxs)("div", {
                ...(0, qk.pb)(),
                role: ck ? "button" : "link",
                "data-pad-focusable": !0,
                className: Jk()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: ck,
                  CharacterPresetCardActive: !ck && (0, gk.f)(kk, mk)
                }),
                onClick: () => {
                  ck ? Zk(Qk) : Gk(kk)
                },
                children: [ck && (0, tk.jsxs)(tk.Fragment, {
                  children: [(0, tk.jsx)(vk.c, {
                    name: "plus"
                  }), hk("homePage:saveOutfit")]
                }), !ck && (0, tk.jsxs)(tk.Fragment, {
                  children: [(0, tk.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, tk.jsx)(Dk.c, {
                      cosmetics: kk
                    })
                  }), (0, tk.jsx)(qk.ab, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, gk.f)(mk, kk) || Zk(Qk)
                    },
                    children: hk("general:save")
                  })]
                })]
              }), !ck && (0, tk.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": hk("general:delete"),
                title: hk("general:delete"),
                onClick: () => {
                  !async function(kk, mk) {
                    const Gk = await bk.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: Qk,
                        data: hk
                      } = Kk.getState();
                    !0 === Gk && Qk === xk && null !== hk && (0, gk.j)(hk[kk], mk) && Kk.clear(kk)
                  }(Qk, kk)
                },
                children: (0, tk.jsx)(vk.c, {
                  name: "trash-can"
                })
              })]
            }, Qk)
          }))
        })]
      })
    }
    var Nk = Gk(450),
      Wk = Gk(1762),
      Vk = Gk(3231);

    function zk() {
      (0, Vk.p)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function Ak(kk) {
      let {
        Vk: mk,
        zk: Gk,
        missingRanks: Qk,
        playerRanks: hk,
        canBuy: ck,
        closePopup: xk
      } = kk;
      const {
        t: Hk
      } = (0, nk.F)(), Jk = (0, Ck.s)(Date.now()), dk = jk.l.find((kk => hk.includes(kk.rank))), Mk = Hk((void 0 === dk ? Jk : (0, Ck.o)(dk.id)).nameKey), {
        title: ek,
        subtitle: Xk,
        textOpts: Uk,
        soldRankUnlocks: gk
      } = function(kk, mk, Gk, Qk) {
        const hk = kk.find((kk => !(0, jk.g)(jk.l, kk)));
        if (void 0 === hk) return {
          title: Gk.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === hk) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Qk
            }
          },
          soldRankUnlocks: !1
        };
        const ck = {
          rank: Zk.l[hk].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: mk.some(Zk.o) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: ck,
            subtitle: {
              ...ck,
              tierRank: Qk
            }
          },
          soldRankUnlocks: !1
        }
      }(Qk, hk, Jk, Mk), lk = ck && gk;
      return (0, tk.jsx)(Wk.k, {
        className: "RankLockedCosmeticPopup",
        title: ek,
        subtitle: Xk,
        textOpts: Uk,
        confirm: lk ? {
          text: "general:getItNow",
          onClick: () => {
            xk(), zk()
          }
        } : {
          text: "general:ok",
          onClick: xk
        },
        cancel: lk ? {
          text: "general:cancel",
          onClick: xk
        } : void 0,
        children: (0, tk.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, tk.jsx)(uk.b, {
            Vk: mk,
            zk: Gk
          })
        })
      })
    }
    var yk = Gk(38809),
      Fk = Gk(4576);

    function fk(kk, mk) {
      const Gk = (0, ek.h)(kk, mk);
      return void 0 === (null === Gk || void 0 === Gk ? void 0 : Gk.colourGroup) ? null : `${Gk.cosmeticPack}_${kk}_${Gk.colourGroup}`
    }

    function rk(kk, mk) {
      const Gk = new Set,
        Qk = new Set,
        hk = new Set;
      for (const ck of Object.keys(ek.c[kk])) {
        const xk = fk(kk, ck);
        null !== xk && ((0, Fk.z)(kk, ck, mk) ? (Qk.add(xk), (0, Fk.B)((0, ek.h)(kk, ck).cosmeticPack, mk) || hk.add(xk)) : Gk.add(xk))
      }
      for (const ck of Gk) Qk.has(ck) && hk.add(ck);
      return hk
    }

    function sk(kk, mk, Gk) {
      var Qk;
      const hk = (0, ek.h)(kk, mk);
      if (void 0 === (null === hk || void 0 === hk ? void 0 : hk.colourGroup)) return null;
      const ck = null === (Qk = Lk.b[hk.cosmeticPack].colourGroups) || void 0 === Qk ? void 0 : Qk[hk.colourGroup];
      return !0 !== (null === ck || void 0 === ck ? void 0 : ck.showSwatchSelector) || Gk.has(fk(kk, mk)) ? null : ck
    }

    function km(kk, mk, Gk, Qk) {
      return !(0, Fk.z)(kk, mk, Gk) || Qk && null !== (0, Fk.r)(kk, mk, Gk)
    }

    function mm(kk, mk, Gk, Qk) {
      const hk = rk(kk, mk),
        ck = [],
        xk = Object.keys(ek.c[kk]).sort(((mk, Gk) => {
          var Qk, hk, ck, xk;
          return (null !== (Qk = null === (hk = (0, ek.h)(kk, mk)) || void 0 === hk ? void 0 : hk.clientIdx) && void 0 !== Qk ? Qk : 0) - (null !== (ck = null === (xk = (0, ek.h)(kk, Gk)) || void 0 === xk ? void 0 : xk.clientIdx) && void 0 !== ck ? ck : 0)
        }));
      for (const Jk of xk) {
        var Hk;
        if (!km(kk, Jk, mk, Gk)) continue;
        const xk = sk(kk, Jk, hk),
          dk = (0, ek.e)(Jk);
        if (null === xk || !dk) {
          ck.push({
            zk: Jk,
            hasColours: !1
          });
          continue
        }
        const Zk = (0, Lk.g)(xk.colours),
          jk = null !== (Hk = Qk[fk(kk, Jk)]) && void 0 !== Hk ? Hk : Zk;
        (null === (0, ek.h)(kk, `${kk}_${dk[0]}_${jk}`) ? Zk : jk).toString() === dk[1].toString() && ck.push({
          zk: Jk,
          hasColours: !0
        })
      }
      return ck
    }
    const Gm = CSS.supports("content-visibility", "auto");
    var Qm = Gk(3307),
      hm = Gk(4999),
      cm = Gk(1770);

    function xm(kk) {
      let {
        emotes: mk,
        equippedEmoteIds: Gk,
        ownedPacks: Qk,
        onUpdateLoadout: hk,
        onEmoteSelected: ck,
        onEquipPreviewSkin: xk
      } = kk;
      const {
        t: Hk
      } = (0, nk.F)(), Zk = new Set(Gk), jk = Gk.length >= dk.l;
      return (0, tk.jsxs)(tk.Fragment, {
        children: [!1, (0, tk.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, tk.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Hk("emotes:equippedCount", {
              count: Gk.length,
              max: dk.l
            })
          }), (0, tk.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Hk("emotes:loadoutHint")
          })]
        }), (0, tk.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: mk.map((kk => {
            var mk, xk;
            let {
              zk: dk
            } = kk;
            const Mk = dk,
              nk = Gk.indexOf(Mk),
              ek = -1 !== nk,
              Xk = (0, Fk.z)("emote", Mk, Qk),
              Uk = Xk || !ek && jk;
            return (0, tk.jsxs)("div", {
              className: Jk()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: ek
              }),
              onClick: () => {
                ck(Mk)
              },
              children: [(0, tk.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, tk.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,hm.d)("emote",Mk)})`
                  },
                  "aria-hidden": !0
                }), (0, tk.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (mk = null === (xk = (0, Qm.j)(Mk)) || void 0 === xk ? void 0 : xk.displayName) && void 0 !== mk ? mk : Mk
                })]
              }), (0, tk.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [ek && (0, tk.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: nk + 1
                }), Xk && (0, tk.jsx)(vk.c, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, tk.jsx)(cm.h, {
                  tooltipInner: (0, tk.jsx)(tk.Fragment, {
                    children: Hk(ek ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, tk.jsx)("div", {
                    className: Jk()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Uk,
                      EmoteCustomPartToggleEquipped: ek
                    }),
                    onClick: kk => {
                      kk.stopPropagation(), Uk || function(kk) {
                        Zk.has(kk) ? hk(Gk.filter((mk => mk !== kk))) : jk || hk([...Gk, kk])
                      }(Mk)
                    },
                    children: (0, tk.jsx)(vk.c, {
                      name: ek ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, Mk)
          }))
        })]
      })
    }
    var Hm = Gk(1500);

    function Jm(kk) {
      var mk;
      let {
        Vk: Gk,
        zk: Qk,
        colourGroup: hk,
        onPickColour: ck
      } = kk;
      const xk = null === (mk = (0, ek.e)(Qk)) || void 0 === mk ? void 0 : mk[1].toString(),
        Hk = hk.colours.map(((kk, mk) => ({
          colour: kk,
          index: mk
        }))).sort(((kk, mk) => kk.colour.order - mk.colour.order));
      return (0, tk.jsxs)(Hm.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, tk.jsx)(vk.c, {
          className: "CharCustomisationPiecePanelIcon",
          name: Mk.O[Gk]
        }), (0, tk.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: Hk.map((kk => {
            let {
              colour: mk,
              index: Gk
            } = kk;
            return (0, tk.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Gk+1}`,
              className: Jk()("CosmeticColorOption", {
                CosmeticColorOptionSelected: xk === Gk.toString()
              }),
              style: {
                backgroundColor: `rgb(${mk.rbg.join(",")})`
              },
              onClick: () => {
                ck(Gk)
              }
            }, mk.rbg.join())
          }))
        })]
      })
    }
    var dm = Gk(45249),
      Zm = Gk(6769);

    function jm(kk) {
      let {
        name: mk
      } = kk;
      const {
        t: Gk
      } = (0, nk.F)(), {
        clientEscMenuOptions: Qk
      } = (0, Rk.o)(["clientEscMenuOptions"]), hk = Qk.ownCosmeticsInFirstPerson;
      return (0, tk.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [Gk("general:showInFirstPerson"), (0, tk.jsx)(Zm.d, {
          checked: (0, dm.c)(hk, mk),
          onChange: kk => {
            Rk.b.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...hk,
                [mk]: kk.target.checked
              }
            })
          }
        })]
      })
    }
    var Mm = Gk(4893),
      nm = Gk(3999);
    const em = {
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

    function Xm(kk) {
      let {
        get: {
          kind: mk,
          pack: Gk
        }
      } = kk;
      const {
        t: Qk
      } = (0, nk.F)();
      return (0, tk.jsxs)(qk.P, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, Mm.h)(Gk, "triedOnGet")
        },
        children: [(0, tk.jsx)(vk.c, {
          name: "store"
        }), "characters" === mk ? Qk("homePage:getPack", {
          name: (0, nm.h)(Gk)
        }) : Qk(em[mk])]
      })
    }
    var Um = Gk(4582);

    function gm(kk) {
      let {
        locked: mk,
        children: Gk
      } = kk;
      return mk ? (0, tk.jsx)(lm, {
        children: Gk
      }) : Gk
    }

    function lm(kk) {
      var mk;
      let {
        children: Gk
      } = kk;
      const {
        t: Qk
      } = (0, nk.F)(), {
        userContext: hk
      } = (0, ck.b)(), xk = null !== (mk = hk.dailyDrop) && void 0 !== mk && mk.hidden ? Qk("dailyDrop:lockedFromHidden") : Qk("dailyDrop:lockedFrom");
      return (0, tk.jsx)(cm.h, {
        tooltipInner: (0, tk.jsx)(tk.Fragment, {
          children: xk
        }),
        children: Gk
      })
    }
    var pm = Gk(39106);
    const qm = (0, Qk.memo)((function(kk) {
      var mk, Gk, Hk, ak, wk, Ek;
      let {
        sections: Yk,
        jump: Ok,
        onSectionShown: Kk
      } = kk;
      const {
        t: Wk
      } = (0, nk.F)(), {
        userContext: Vk,
        isUserContextUpdating: km
      } = (0, ck.b)(), Qm = (0, hk.e)(), {
        gameState: hm
      } = (0, Rk.o)(["gameState"]), cm = (0, pm.e)(Vk), [Hm, Zm] = (0, Qk.useState)(null !== (mk = null === cm || void 0 === cm ? void 0 : cm.triedOn) && void 0 !== mk ? mk : {}), [Mm, nm] = (0, Qk.useState)(null !== (Gk = null === cm || void 0 === cm ? void 0 : cm.colourIdx) && void 0 !== Gk ? Gk : {}), [em, lm] = (0, Qk.useState)(null !== (Hk = null === cm || void 0 === cm ? void 0 : cm.clicked) && void 0 !== Hk ? Hk : null), {
        previewEmote: qm,
        triggerEmote: Cm
      } = (0, lk.h)(), om = (0, Qk.useRef)(dk.s.reduce(((kk, mk) => (kk[mk] = (0, Uk.c)(mk), kk)), {})), Rm = (0, Qk.useRef)(!1), Pm = (0, Qk.useRef)(null), {
        listRef: Lm,
        listProps: im,
        isSectionDrawn: Im,
        sectionRef: Tm,
        scrollTop: Sm
      } = function(kk, mk, Gk) {
        let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ck = (0, Qk.useRef)(null),
          xk = (0, Qk.useRef)(null !== hk && void 0 !== hk ? hk : 0),
          Hk = (0, Qk.useRef)(hk),
          Jk = (0, Qk.useRef)(new Map),
          dk = (0, Qk.useRef)(null),
          Zk = (0, Qk.useRef)(null),
          [jk, Mk] = (0, Qk.useState)(new Set);

        function nk() {
          null !== Zk.current && (cancelAnimationFrame(Zk.current), Zk.current = null)
        }

        function ek(kk, mk, Gk) {
          let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const Hk = ck.current,
            Jk = Hk.scrollTop,
            dk = kk();
          Hk.scrollTop = dk, xk.current = mk ? dk : Hk.scrollTop;
          const jk = Hk.scrollTop === Jk ? Qk + 1 : 0;
          if (hk <= 1 || jk > 2 && (!mk || Math.abs(Hk.scrollTop - dk) < 1)) return Zk.current = null, void Gk();
          Zk.current = requestAnimationFrame((() => {
            ek(kk, mk, Gk, jk, hk - 1)
          }))
        }

        function Xk() {
          if (null !== Zk.current) return;
          const mk = ck.current;
          xk.current = mk.scrollTop;
          const Qk = mk.getBoundingClientRect().top,
            hk = mk.scrollTop + mk.clientHeight >= mk.scrollHeight - 2;
          let Hk = kk[0];
          for (const Gk of kk) {
            const kk = Jk.current.get(Gk);
            kk && (hk || kk.getBoundingClientRect().top <= Qk + 48) && (Hk = Gk)
          }
          Hk !== dk.current && (dk.current = Hk, Gk(Hk))
        }
        return (0, Qk.useEffect)((() => {
          if (Gm) return;
          const kk = new Map;
          for (const [Gk, Qk] of Jk.current) kk.set(Qk, Gk);
          const mk = new IntersectionObserver((mk => {
            const Gk = mk.filter((kk => kk.isIntersecting));
            Gk.length > 0 && Mk((mk => {
              const Qk = new Set(mk);
              for (const hk of Gk) Qk.add(kk.get(hk.target));
              return Qk
            }))
          }), {
            root: ck.current,
            rootMargin: "100% 0px"
          });
          for (const Gk of kk.keys()) mk.observe(Gk);
          return () => {
            mk.disconnect()
          }
        }), [kk]), (0, Qk.useLayoutEffect)((() => {
          var Qk;
          const hk = Hk.current;
          if (Hk.current = null, null !== hk) return ek((() => hk), !0, Xk), nk;
          const xk = 0 === mk.seq ? kk[0] : kk.includes(mk.tab) ? mk.tab : null !== (Qk = dk.current) && void 0 !== Qk ? Qk : kk[0];
          dk.current = xk, Gk(xk);
          const Zk = Jk.current.get(mk.tab);
          if (0 !== mk.seq && Zk) {
            const kk = ck.current;
            ek((() => kk.scrollTop + Zk.getBoundingClientRect().top - kk.getBoundingClientRect().top), !1, (() => {}))
          }
          return nk
        }), [mk]), {
          listRef: ck,
          scrollTop: () => xk.current,
          listProps: {
            onScroll: Xk,
            onWheel: nk,
            onTouchStart: nk,
            onPointerDown: nk,
            onKeyDown: nk
          },
          isSectionDrawn: kk => Gm || jk.has(kk),
          sectionRef: kk => mk => {
            mk ? Jk.current.set(kk, mk) : Jk.current.delete(kk)
          }
        }
      }(Yk, Ok, Kk, null !== (ak = null === cm || void 0 === cm ? void 0 : cm.scrollTop) && void 0 !== ak ? ak : null);
      (0, pm.i)(Vk, {
        triedOn: Hm,
        clicked: em,
        colourIdx: Mm
      }, Sm);
      const [um, Dm] = (0, Qk.useState)(!1), am = (0, Qk.useRef)(null), wm = (0, Qk.useRef)(null);

      function Em() {
        null !== am.current && (clearTimeout(am.current), am.current = null);
        const kk = wm.current;
        null !== kk && (wm.current = null, (0, yk.c)(Vk, [
          ["emote", kk]
        ]))
      }

      function Ym(kk, mk, Gk) {
        var Qk;
        om.current = {
          ...om.current,
          [kk]: mk
        }, Qm(), Gk && (0, yk.c)(Vk, [
          [kk, mk]
        ]);
        const hk = (0, ek.e)(mk),
          ck = fk(kk, mk);
        hk && null !== ck && nm((kk => ({
          ...kk,
          [ck]: parseInt(hk[1])
        }))), null !== (Qk = Pm.current) && void 0 !== Qk && Qk.isReady() && Pm.current.updateCosmetic(kk, mk)
      }

      function Om(kk) {
        Zm((mk => {
          const Gk = {
            ...mk
          };
          return delete Gk[kk], Gk
        }))
      }

      function Km(kk) {
        Object.keys(Hm).length > 0 && Zm({});
        const mk = (0, Fk.o)(kk, om.current, bm, Bm);
        for (const [Gk, Qk] of mk) Ym(Gk, Qk, !1);
        mk.length > 0 && (0, yk.c)(Vk, mk)
      }(0, pk.e)("cosmeticsUpdated", (kk => {
        let mk = !1;
        for (const {
            local: Gk,
            Vk: Qk,
            zk: hk
          }
          of kk) {
          if (!Gk) return;
          mk = !0, Rm.current || Ym(Qk, hk, !1), Qm()
        }
        mk && (Rm.current = !0)
      })), (0, Qk.useEffect)((() => {
        if (!km) {
          for (const [kk, mk] of Object.entries(Vk.getPlayerCosmetics())) Ym(kk, mk, !1);
          Qm()
        }
      }), [km]), (0, Qk.useEffect)((() => () => {
        Em()
      }), []);
      const bm = Vk.getOwnedCosmeticPacks(),
        tm = (0, Um.e)(Vk.dailyDrop, bm),
        Bm = (kk, mk) => (0, Um.f)(tm, kk, mk),
        Nm = (0, Sk.usePurchasesAllowed)(),
        Wm = (0, Qk.useMemo)((() => {
          const kk = new Map;
          for (const mk of Yk) "characters" !== mk && kk.set(mk, mm(mk, bm, Nm, Mm));
          return kk
        }), [Yk, bm, Nm, Mm]),
        Vm = Vk.getPlayerRanks(),
        zm = Vk === xk.NULL_USER_CONTEXT ? "" : Vk.getPlayerName(),
        Am = null !== (wk = null !== (Ek = Hm.nameColour) && void 0 !== Ek ? Ek : Vk.getPlayerCosmetics().nameColour) && void 0 !== wk ? wk : Zk.c,
        ym = (0, Qk.useMemo)((() => ({
          name: zm,
          ranks: Vm,
          nameColour: Am
        })), [zm, Vm, Am]),
        Fm = Object.entries(Xk.c).filter((kk => {
          let [mk, Gk] = kk;
          const Qk = Lk.b[Gk.cosmeticPack],
            hk = (0, ik.A)(Gk.cosmetics, bm) || (0, Fk.E)(Gk.cosmetics, bm),
            ck = void 0 !== (0, Fk.h)(mk);
          return !!(Qk.clientSelectable || ck || hk) && !((Qk.purchasable || ck) && !hk && !Nm)
        })),
        fm = "piece" === (null === em || void 0 === em ? void 0 : em.kind) ? em : null,
        rm = null !== fm && Hm[fm.Vk] === fm.zk,
        sm = null !== fm && !rm && om.current[fm.Vk] === fm.zk,
        kG = null === fm ? null : function(kk, mk, Gk) {
          return sk(kk, mk, rk(kk, Gk))
        }(fm.Vk, fm.zk, bm),
        mG = (rm || sm) && null !== kG ? fm : null,
        GG = Nm && null !== em ? (0, Fk.i)(em, bm) : null;

      function QG(kk, mk) {
        let {
          Vk: Gk,
          zk: Qk
        } = kk;
        const hk = `${Gk}_${(0,ek.e)(Qk)[0]}_${mk}`;
        nm((kk => ({
          ...kk,
          [fk(Gk, Qk)]: mk
        }))), lm({
          kind: "piece",
          Vk: Gk,
          zk: hk
        }), ((kk, mk) => (0, Fk.z)(kk, mk, bm) || Bm(kk, mk))(Gk, hk) ? Zm((kk => ({
          ...kk,
          [Gk]: hk
        }))) : (Hm[Gk] && Om(Gk), Ym(Gk, hk, !0))
      }

      function hG(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Qk = mk === om.current[kk],
          hk = Hm[kk] === mk,
          ck = (0, Fk.z)(kk, mk, bm),
          xk = !ck && (0, Um.f)(tm, kk, mk),
          Hk = ck || xk,
          dk = Hk || Qk ? [] : function(kk, mk, Gk) {
            if ("cape" === kk) {
              const {
                needsSuperRankPerks: kk,
                rank: Qk
              } = Zk.i[mk];
              return [...kk && !(0, jk.c)(Gk) ? [jk.o.rank] : [], ...void 0 === Qk || Gk.includes(Qk) ? [] : [Qk]]
            }
            return "nameColour" !== kk || (0, Nk.Sc)(Gk, mk) ? [] : [jk.o.rank]
          }(kk, mk, Vm),
          Mk = 0 === dk.length;
        return (0, tk.jsx)(gm, {
          locked: xk,
          children: (0, tk.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Jk()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: Qk && !hk,
              TryingOnCharCustomPartWrapper: hk,
              DisabledCharCustomPartWrapper: !Mk,
              CharCustomPartWrapperProfileEffect: "profileEffect" === kk
            }),
            onClick: () => {
              if (!Mk) return Gk = {
                Vk: kk,
                zk: mk,
                missingRanks: dk,
                playerRanks: Vm,
                canBuy: Nm
              }, void bk.NotificationProvider.showCustomPopup({
                body: kk => (0, tk.jsx)(Ak, {
                  ...Gk,
                  closePopup: kk
                }),
                disableExitButton: !0
              });
              var Gk;
              if (lm({
                  kind: "piece",
                  Vk: kk,
                  zk: mk
                }), Hk) Zm((Gk => {
                if (Gk[kk] === mk) {
                  const mk = {
                    ...Gk
                  };
                  return delete mk[kk], mk
                }
                return {
                  ...Gk,
                  [kk]: mk
                }
              }));
              else {
                var Qk;
                if (Hm[kk] && Om(kk), mk === om.current[kk]) return;
                (um || null !== (Qk = Pm.current) && void 0 !== Qk && Qk.isReady()) && Ym(kk, mk, !0)
              }
            },
            children: ["profileEffect" === kk && (0, tk.jsx)(Ik.d, {
              profileEffect: mk,
              name: Vk.getPlayerName(),
              cosmetics: Vk.getPlayerCosmetics()
            }), "profileEffect" !== kk && (0, tk.jsx)(uk.b, {
              Vk: kk,
              zk: mk
            }), Hk && (0, tk.jsx)(vk.c, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Gk && (0, tk.jsx)(vk.c, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, mk)
      }

      function cG() {
        return (0, tk.jsxs)(tk.Fragment, {
          children: [!1, (0, tk.jsx)(Bk, {
            wornOutfit: (0, gk.p)(om.current),
            onApply: kk => {
              Km(kk)
            }
          }), (0, tk.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: Fm.map((kk => {
              let [mk, Gk] = kk;
              const {
                cosmetics: Qk
              } = Gk, hk = (0, Xk.e)(Gk), ck = (0, Fk.A)(Qk, bm), xk = !ck && function(kk, mk) {
                return Object.entries(mk).some((mk => {
                  let [Gk, Qk] = mk;
                  return (0, Um.f)(kk, Gk, Qk)
                }))
              }(tm, Qk), Hk = ck || xk, dk = (0, gk.f)(hk, Hm), Zk = !dk && (0, gk.f)(Qk, om.current);
              return (0, tk.jsx)(gm, {
                locked: xk,
                children: (0, tk.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Jk()("CharacterPresetCard", {
                    CharacterPresetCardActive: Zk,
                    CharacterPresetCardTryingOn: dk
                  }),
                  onClick: () => {
                    lm({
                      kind: "characters",
                      setName: mk
                    }), Hk && !(0, Fk.E)(Qk, bm) ? function(kk) {
                      (0, gk.f)(kk, Hm) ? Zm({}): Zm({
                        ...kk
                      })
                    }(hk) : Km(hk)
                  },
                  children: [(0, tk.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,Tk.i)(mk)})`
                    }
                  }), Hk && (0, tk.jsx)(vk.c, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, mk)
            }))
          }), Fm.map((kk => {
            let [mk, {
              cosmetics: Gk
            }] = kk;
            return (0, Fk.E)(Gk, bm) && (0, tk.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Fk.d)(Gk).map((kk => {
                let [mk, Gk] = kk;
                return hG(mk, Gk)
              }))
            }, mk)
          }))]
        })
      }

      function xG(kk) {
        return (0, tk.jsxs)(tk.Fragment, {
          children: [("cape" === kk || "nameColour" === kk) && !(0, jk.c)(Vm) && (0, tk.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, tk.jsx)(Ck.h, {}), Wk((0, Ck.s)(Date.now()).unlockWithKey), Nm && (0, tk.jsx)(qk.k, {
              onClick: () => {
                zk()
              },
              children: Wk("general:getItNow")
            })]
          }), "characters" === kk && cG(), "emote" === kk && (0, tk.jsx)(xm, {
            emotes: Wm.get("emote"),
            equippedEmoteIds: (0, Fk.t)(om.current.emote, bm, Bm),
            ownedPacks: bm,
            onUpdateLoadout: kk => {
              const mk = (0, Uk.g)(kk);
              var Gk;
              om.current = {
                ...om.current,
                emote: mk
              }, Vk.setPlayerCosmetics("emote", mk), Qm(), Gk = mk, wm.current = Gk, null !== am.current && clearTimeout(am.current), am.current = setTimeout(Em, 350)
            },
            onEmoteSelected: kk => {
              Cm(kk), lm({
                kind: "piece",
                Vk: "emote",
                zk: kk
              })
            },
            onEquipPreviewSkin: () => {
              ! function(kk, mk) {
                for (const Gk of dk.s)(0, Xk.g)(Gk) && kk(Gk, "skin" === Gk ? "skin_preview" : `${Gk}_none`, !1);
                mk()
              }(Ym, Qm)
            }
          }), "characters" !== kk && "emote" !== kk && (mk = kk, (0, tk.jsxs)(tk.Fragment, {
            children: [!1, (0, tk.jsx)("div", {
              className: Jk()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === mk
              }),
              children: Wm.get(mk).map((kk => {
                let {
                  zk: Gk,
                  hasColours: Qk
                } = kk;
                return hG(mk, Gk, Qk)
              }))
            })]
          }))]
        });
        var mk
      }
      return (0, tk.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, tk.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, tk.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [um && (0, tk.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, tk.jsx)(Dk.c, {
                cosmetics: {
                  ...om.current,
                  ...Hm
                }
              })
            }), !um && (0, tk.jsx)(Pk.CharacterPreview, {
              ref: Pm,
              forcedCosmetics: Hm,
              ij: qm.id,
              emotePlaySeq: qm.seq,
              nametag: ym,
              xx: !0,
              loadingOutfit: Vk.getPlayerCosmetics(),
              onReady: () => {
                for (const kk of dk.s) Ym(kk, om.current[kk], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                Dm(!0)
              }
            }), null !== mG && (0, tk.jsx)(Jm, {
              Vk: mG.Vk,
              zk: mG.zk,
              colourGroup: kG,
              onPickColour: kk => {
                QG(mG, kk)
              }
            }), null !== GG && (0, tk.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, tk.jsx)(Xm, {
                get: GG
              })
            })]
          }), (0, tk.jsx)("div", {
            ref: Lm,
            className: "CharCustomisPartSelectorWrapper",
            ...im,
            children: Yk.map((kk => {
              const mk = (0, dm.b)(kk, om.current);
              return (0, tk.jsxs)("section", {
                ref: Tm(kk),
                className: Jk()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !Im(kk)
                }),
                children: [(0, tk.jsxs)("h3", {
                  className: Jk()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== mk
                  }),
                  children: [(0, tk.jsx)(vk.c, {
                    name: Mk.O[kk]
                  }), Wk(Mk.R[kk]), null !== mk && (0, tk.jsx)(jm, {
                    name: mk
                  })]
                }), Im(kk) && xG(kk)]
              }, kk)
            }))
          })]
        })
      })
    }))
  },
  38809: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      d: () => xk
    });
    var Qk = Gk(2579),
      hk = Gk(1958);
    const ck = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(kk, mk) {
        kk !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = kk;
        for (const [Qk, hk] of mk) this.pending.set(Qk, hk);
        if (null !== this.timer) return;
        const Gk = this.lastSentAt + 1100 - Date.now();
        Gk <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Gk), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(kk) {
        const mk = Array.from(this.pending, (kk => {
          let [mk, Gk] = kk;
          return {
            Vk: mk,
            zk: Gk
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Gk = ++this.sends;
        for (const {
            Vk: hk
          }
          of mk) this.latestSend.set(hk, Gk);
        const Qk = kk => {
            for (const {
                Vk: Qk
              }
              of mk) this.latestSend.get(Qk) === Gk && (kk ? this.unsaved.delete(Qk) : this.unsaved.set(Qk, Gk))
          },
          ck = this.heldWaiters;
        this.heldWaiters = [];
        const xk = hk.b.updateCosmetics(kk, mk).then((() => (Qk(!0), !0)), (kk => (console.error("Failed to update cosmetics", kk), Qk(!1), !1))),
          Hk = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Hk, xk]).then((kk => {
          let [mk, Gk] = kk;
          return this.sendsInFlight--, mk && Gk
        })), this.inFlight.then((kk => {
          for (const mk of ck) mk(kk)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(kk) {
        return [...this.unsaved.values()].some((mk => mk > kk))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((kk => {
          this.heldWaiters.push(kk)
        }))
      }
    };

    function xk() {
      const kk = ck.sendCount;
      return {
        whenSaved: async () => {
          const mk = await ck.whenSaved();
          return ck.failedSince(kk) ? "failed" : mk ? "saved" : "unsaved"
        }
      }
    }

    function Hk(kk, mk) {
      for (const [Gk, Qk] of mk) kk.setPlayerCosmetics(Gk, Qk);
      if (null === Qk.gameBridge.latest("connectedGame").websocketUrl) ck.save(kk, mk);
      else
        for (const [Gk, hk] of mk) Qk.gameBridge.send("updateMyCosmetic", {
          Vk: Gk,
          zk: hk
        })
    }
  },
  39106: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => jk,
      e: () => Xk,
      i: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(439),
      ck = Gk(19),
      xk = Gk(1307),
      Hk = Gk(4576),
      Jk = Gk(4582),
      dk = Gk(27);
    let Zk = null;

    function jk() {
      Zk = null
    }

    function Mk(kk) {
      const mk = kk.getOwnedCosmeticPacks(),
        Gk = (0, Jk.e)(kk.dailyDrop, mk);
      return (kk, Qk) => (0, Hk.z)(kk, Qk, mk) || (0, Jk.f)(Gk, kk, Qk)
    }

    function nk(kk, mk) {
      const Gk = {};
      for (const Qk of Object.keys(kk)) {
        const hk = kk[Qk];
        void 0 !== hk && mk(Qk, hk) && (Gk[Qk] = hk)
      }
      return Gk
    }

    function ek(kk, mk) {
      return null === Zk || (0, xk.t)(kk) !== hk.p.CUSTOMISATION || Zk.account !== mk ? null : Zk
    }

    function Xk(kk) {
      (0, Qk.useEffect)((() => {
        jk()
      }), []);
      const [mk] = (0, Qk.useState)((() => {
        const mk = ek(ck.b.get("menuStack"), kk.whamm);
        if (null === mk) return null;
        const Gk = function(kk, mk, Gk, Qk, hk) {
          const ck = {},
            xk = {};
          let Hk = !1,
            Jk = !1;
          for (const Zk of Object.keys(kk)) {
            const dk = kk[Zk];
            if (void 0 === dk || Gk[Zk] !== Qk[Zk]) continue;
            const jk = hk(Zk, dk);
            mk[Zk] !== dk || jk ? (ck[Zk] = dk, xk[Zk] = jk, Hk ||= jk) : Jk = !0
          }
          if (!Hk) return {};
          if (!Jk) return ck;
          const dk = {};
          for (const Zk of Object.keys(ck)) xk[Zk] && (dk[Zk] = ck[Zk]);
          return dk
        }(mk.triedOn, mk.lockedThen, mk.worn, kk.getPlayerCosmetics(), Mk(kk));
        return {
          ...mk,
          triedOn: Gk
        }
      }));
      return mk
    }

    function Uk(kk, mk, Gk) {
      const Hk = (0, Qk.useRef)({
        userContext: kk,
        state: mk,
        scrollTop: Gk
      });
      Hk.current = {
        userContext: kk,
        state: mk,
        scrollTop: Gk
      }, (0, Qk.useEffect)((() => () => {
        const kk = Hk.current;
        ! function(kk, mk) {
          const Gk = (0, xk.g)(kk, hk.p.CUSTOMISATION) && (0, xk.t)(kk) !== hk.p.CUSTOMISATION;
          Zk = Gk ? mk : null
        }(ck.b.get("menuStack"), function(kk, mk, Gk, Qk) {
          return {
            ...mk,
            account: kk.whamm,
            scrollTop: Gk,
            worn: {
              ...kk.getPlayerCosmetics()
            },
            lockedThen: nk(mk.triedOn, Qk)
          }
        }(kk.userContext, kk.state, kk.scrollTop(), Mk(kk.userContext)))
      }), [])
    }
    dk.l.subscribe("appManagerUpdated|menuStack", (kk => {
      ! function(kk) {
        null === Zk || (0, xk.g)(kk, hk.p.CUSTOMISATION) || (Zk = null)
      }(kk)
    }))
  },
  39186: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk,
      d: () => Jk,
      h: () => Hk
    });
    var Qk = Gk(151);
    const hk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let ck = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      xk = hk;
    new Map, new Map, new Map;

    function Hk(kk) {
      var mk;
      return null !== (mk = (0, Qk.e)(ck, kk)) && void 0 !== mk ? mk : null
    }

    function Jk(kk) {
      var mk;
      return null !== (mk = (0, Qk.e)(xk, kk)) && void 0 !== mk ? mk : null
    }

    function dk(kk, mk) {
      const Gk = kk[mk];
      return void 0 === Gk || null === ("pet" === mk ? Hk(Gk) : Jk(Gk)) ? null : Gk
    }
  },
  45249: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      c: () => xk
    });
    var Qk = Gk(151),
      hk = Gk(39186);

    function ck(kk, mk) {
      return "pet" === kk || "aura" === kk ? (0, hk.c)(mk, kk) : null
    }

    function xk(kk, mk) {
      var Gk, ck, xk;
      return null !== (Gk = null !== (ck = (0, Qk.e)(kk, mk)) && void 0 !== ck ? ck : null === (xk = (0, hk.d)(mk)) || void 0 === xk ? void 0 : xk.ownInFirstPerson) && void 0 !== Gk && Gk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);