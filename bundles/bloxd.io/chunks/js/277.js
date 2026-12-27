export const id = 277;
export const ids = [277];
export const modules = {
  55017: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      CharacterCustomisationUI: () => of
    });
    var aZ = QZ(74),
      sZ = QZ(4008),
      GZ = QZ(1422),
      pZ = QZ(1428),
      yZ = QZ(1360),
      rZ = QZ.n(yZ),
      NZ = QZ(764),
      gZ = QZ(450),
      IZ = QZ(437),
      CZ = QZ(481),
      KZ = QZ(1509),
      vZ = QZ(3348),
      uZ = QZ(2017),
      qZ = QZ(4940),
      zZ = QZ(7618),
      hZ = QZ(5367),
      oZ = QZ(2696),
      nZ = QZ(1909),
      JZ = QZ(4438),
      cZ = QZ(20),
      bZ = QZ(55023),
      AZ = QZ(2010),
      WZ = QZ(3344),
      SZ = QZ(5328),
      LZ = QZ(3289),
      eZ = QZ(1829);
    QZ(4822), QZ(39895), QZ(5373);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    QZ(5624);
    var MZ = QZ(2737),
      XZ = QZ(5404),
      dZ = QZ(4500),
      EZ = QZ(4997),
      tZ = QZ(1957),
      iZ = QZ(2158);
    class HZ {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(ZZ) {
        null !== ZZ && ZZ !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = ZZ)
      }
      isFor(ZZ) {
        return null === this.accountId || this.accountId === ZZ
      }
      overlay(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ZZ.map(((ZZ, QZ) => {
          var aZ, sZ;
          return null !== (aZ = null !== (sZ = this.slots.get(QZ)) && void 0 !== sZ ? sZ : fZ.get(QZ)) && void 0 !== aZ ? aZ : ZZ
        }))
      }
    }
    class PZ extends EZ.e {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new HZ;
        super("saved outfits", (async fZ => {
          const QZ = ZZ.isFor(fZ.whamm),
            aZ = new Map(ZZ.slots),
            sZ = await tZ.c.getSavedOutfits(fZ);
          return QZ ? ZZ.overlay(sZ, aZ) : sZ
        })), this.unsaved = ZZ, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ZZ, fZ) {
        var QZ, aZ;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ZZ)) || this.unsaved.before.set(ZZ, null !== (QZ = null === (aZ = this.getState().data) || void 0 === aZ ? void 0 : aZ[ZZ]) && void 0 !== QZ ? QZ : {});
        this.unsaved.slots.set(ZZ, fZ), this.update((QZ => QZ.map(((QZ, aZ) => aZ === ZZ ? fZ : QZ)))), this.sending || this.sendUnsaved()
      }
      clear(ZZ) {
        this.save(ZZ, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ZZ = !1;
        for (; this.unsaved.slots.size > 0;) {
          const QZ = new Map(this.unsaved.slots);
          let aZ = this.getState().accountId;
          try {
            const ZZ = await pZ.userContextManager.getCurrentUserContext();
            if (aZ = ZZ.whamm, this.unsaved.moveTo(ZZ.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: fZ,
              data: sZ
            } = this.getState();
            let GZ = sZ;
            fZ === ZZ.whamm && null !== GZ || (GZ = this.unsaved.overlay(await tZ.c.getSavedOutfits(ZZ)), this.refresh()), await tZ.c.setSavedOutfits(ZZ, GZ), this.unsaved.isFor(ZZ.whamm) && GZ.forEach(((ZZ, fZ) => {
              const aZ = this.unsaved.slots.get(fZ);
              void 0 === aZ || aZ === QZ.get(fZ) ? this.unsaved.before.delete(fZ) : this.unsaved.before.set(fZ, ZZ)
            }))
          } catch (fZ) {
            if (console.error("Failed to save outfits", fZ), this.getState().accountId === aZ && [...this.unsaved.slots].every((ZZ => {
                let [fZ, aZ] = ZZ;
                return QZ.get(fZ) === aZ
              }))) {
              const fZ = [...QZ.values()].every(zZ.k);
              iZ.k.showMessage({
                translationKey: fZ ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const aZ = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ZZ => ZZ.map(((ZZ, fZ) => {
                var QZ;
                return null !== (QZ = aZ.get(fZ)) && void 0 !== QZ ? QZ : ZZ
              })))), ZZ = !0
            }
          }
          for (const [ZZ, fZ] of QZ) this.unsaved.slots.get(ZZ) === fZ && this.unsaved.slots.delete(ZZ)
        }
        this.sending = !1, ZZ && this.refresh()
      }
    }
    const UZ = new PZ;
    var kZ = QZ(1782),
      VZ = QZ(1395);

    function DZ(ZZ) {
      let {
        wornOutfit: fZ,
        onApply: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, KZ.J)(), {
        accountId: pZ,
        data: yZ
      } = (0, EZ.i)(UZ, !1), {
        userContext: NZ
      } = (0, GZ.d)();

      function gZ(ZZ) {
        var QZ;
        (0, zZ.c)(null !== (QZ = UZ.getState().data) && void 0 !== QZ ? QZ : [], fZ, ZZ) ? iZ.k.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): UZ.save(ZZ, fZ)
      }
      return (0, aZ.useEffect)((() => {
        UZ.ensureLoaded()
      }), []), null === yZ || pZ !== NZ.whamm ? null : (0, VZ.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, VZ.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: sZ("homePage:myOutfits")
        }), (0, VZ.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: yZ.map(((ZZ, aZ) => {
            const GZ = (0, zZ.k)(ZZ);
            return (0, VZ.jsxs)("div", {
              className: rZ()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !GZ
              }),
              children: [(0, VZ.jsxs)("div", {
                ...(0, nZ.db)(),
                role: GZ ? "button" : "link",
                "data-pad-focusable": !0,
                className: rZ()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: GZ,
                  CharacterPresetCardActive: !GZ && (0, zZ.f)(ZZ, fZ)
                }),
                onClick: () => {
                  GZ ? gZ(aZ) : QZ(ZZ)
                },
                children: [GZ && (0, VZ.jsxs)(VZ.Fragment, {
                  children: [(0, VZ.jsx)(eZ.d, {
                    name: "plus"
                  }), sZ("homePage:saveOutfit")]
                }), !GZ && (0, VZ.jsxs)(VZ.Fragment, {
                  children: [(0, VZ.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, VZ.jsx)(dZ.d, {
                      cosmetics: ZZ
                    })
                  }), (0, VZ.jsx)(nZ.U, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, zZ.f)(fZ, ZZ) || gZ(aZ)
                    },
                    children: sZ("general:save")
                  })]
                })]
              }), !GZ && (0, VZ.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": sZ("general:delete"),
                title: sZ("general:delete"),
                onClick: () => {
                  !async function(ZZ, fZ) {
                    const QZ = await kZ.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: aZ,
                        data: sZ
                      } = UZ.getState();
                    !0 === QZ && aZ === pZ && null !== sZ && (0, zZ.j)(sZ[ZZ], fZ) && UZ.clear(ZZ)
                  }(aZ, ZZ)
                },
                children: (0, VZ.jsx)(eZ.d, {
                  name: "trash-can"
                })
              })]
            }, aZ)
          }))
        })]
      })
    }
    var YZ = QZ(167),
      OZ = QZ(1791),
      FZ = QZ(3283);

    function TZ() {
      (0, FZ.t)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function RZ(ZZ) {
      let {
        JZ: fZ,
        cZ: QZ,
        missingRanks: aZ,
        playerRanks: sZ,
        canBuy: GZ,
        closePopup: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, KZ.J)(), rZ = (0, JZ.t)(Date.now()), NZ = IZ.n.find((ZZ => sZ.includes(ZZ.rank))), CZ = yZ((void 0 === NZ ? rZ : (0, JZ.l)(NZ.id)).nameKey), {
        title: vZ,
        subtitle: uZ,
        textOpts: qZ,
        soldRankUnlocks: zZ
      } = function(ZZ, fZ, QZ, aZ) {
        const sZ = ZZ.find((ZZ => !(0, IZ.f)(IZ.n, ZZ)));
        if (void 0 === sZ) return {
          title: QZ.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === sZ) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: aZ
            }
          },
          soldRankUnlocks: !1
        };
        const GZ = {
          rank: gZ.i[sZ].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: fZ.some(gZ.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: GZ,
            subtitle: {
              ...GZ,
              tierRank: aZ
            }
          },
          soldRankUnlocks: !1
        }
      }(aZ, sZ, rZ, CZ), hZ = GZ && zZ;
      return (0, VZ.jsx)(OZ.i, {
        className: "RankLockedCosmeticPopup",
        title: vZ,
        subtitle: uZ,
        textOpts: qZ,
        confirm: hZ ? {
          text: "general:getItNow",
          onClick: () => {
            pZ(), TZ()
          }
        } : {
          text: "general:ok",
          onClick: pZ
        },
        cancel: hZ ? {
          text: "general:cancel",
          onClick: pZ
        } : void 0,
        children: (0, VZ.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, VZ.jsx)(XZ.b, {
            JZ: fZ,
            cZ: QZ
          })
        })
      })
    }
    var mZ = QZ(39508),
      lZ = QZ(4910);

    function xZ(ZZ, fZ) {
      const QZ = (0, vZ.i)(ZZ, fZ);
      return void 0 === (null === QZ || void 0 === QZ ? void 0 : QZ.colourGroup) ? null : `${QZ.cosmeticPack}_${ZZ}_${QZ.colourGroup}`
    }

    function wZ(ZZ, fZ) {
      const QZ = new Set,
        aZ = new Set,
        sZ = new Set;
      for (const GZ of Object.keys(vZ.b[ZZ])) {
        const pZ = xZ(ZZ, GZ);
        null !== pZ && ((0, lZ.t)(ZZ, GZ, fZ) ? (aZ.add(pZ), (0, lZ.z)((0, vZ.i)(ZZ, GZ).cosmeticPack, fZ) || sZ.add(pZ)) : QZ.add(pZ))
      }
      for (const GZ of QZ) aZ.has(GZ) && sZ.add(GZ);
      return sZ
    }

    function jZ(ZZ, fZ, QZ) {
      var aZ;
      const sZ = (0, vZ.i)(ZZ, fZ);
      if (void 0 === (null === sZ || void 0 === sZ ? void 0 : sZ.colourGroup)) return null;
      const GZ = null === (aZ = AZ.e[sZ.cosmeticPack].colourGroups) || void 0 === aZ ? void 0 : aZ[sZ.colourGroup];
      return !0 !== (null === GZ || void 0 === GZ ? void 0 : GZ.showSwatchSelector) || QZ.has(xZ(ZZ, fZ)) ? null : GZ
    }

    function BZ(ZZ, fZ, QZ, aZ) {
      return !(0, lZ.t)(ZZ, fZ, QZ) || aZ && null !== (0, lZ.n)(ZZ, fZ, QZ)
    }

    function Zf(ZZ, fZ, QZ, aZ) {
      const sZ = wZ(ZZ, fZ),
        GZ = [],
        pZ = Object.keys(vZ.b[ZZ]).sort(((fZ, QZ) => {
          var aZ, sZ, GZ, pZ;
          return (null !== (aZ = null === (sZ = (0, vZ.i)(ZZ, fZ)) || void 0 === sZ ? void 0 : sZ.clientIdx) && void 0 !== aZ ? aZ : 0) - (null !== (GZ = null === (pZ = (0, vZ.i)(ZZ, QZ)) || void 0 === pZ ? void 0 : pZ.clientIdx) && void 0 !== GZ ? GZ : 0)
        }));
      for (const rZ of pZ) {
        var yZ;
        if (!BZ(ZZ, rZ, fZ, QZ)) continue;
        const pZ = jZ(ZZ, rZ, sZ),
          NZ = (0, vZ.e)(rZ);
        if (null === pZ || !NZ) {
          GZ.push({
            cZ: rZ,
            hasColours: !1
          });
          continue
        }
        const gZ = (0, AZ.g)(pZ.colours),
          IZ = null !== (yZ = aZ[xZ(ZZ, rZ)]) && void 0 !== yZ ? yZ : gZ;
        (null === (0, vZ.i)(ZZ, `${ZZ}_${NZ[0]}_${IZ}`) ? gZ : IZ).toString() === NZ[1].toString() && GZ.push({
          cZ: rZ,
          hasColours: !0
        })
      }
      return GZ
    }
    const ff = CSS.supports("content-visibility", "auto");
    var Qf = QZ(3354),
      af = QZ(5396),
      sf = QZ(1794);

    function Gf(ZZ) {
      let {
        emotes: fZ,
        equippedEmoteIds: QZ,
        ownedPacks: aZ,
        onUpdateLoadout: sZ,
        onEmoteSelected: GZ,
        onEquipPreviewSkin: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, KZ.J)(), gZ = new Set(QZ), IZ = QZ.length >= NZ.j;
      return (0, VZ.jsxs)(VZ.Fragment, {
        children: [!1, (0, VZ.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, VZ.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: yZ("emotes:equippedCount", {
              count: QZ.length,
              max: NZ.j
            })
          }), (0, VZ.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: yZ("emotes:loadoutHint")
          })]
        }), (0, VZ.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: fZ.map((ZZ => {
            var fZ, pZ;
            let {
              cZ: NZ
            } = ZZ;
            const CZ = NZ,
              KZ = QZ.indexOf(CZ),
              vZ = -1 !== KZ,
              uZ = (0, lZ.t)("emote", CZ, aZ),
              qZ = uZ || !vZ && IZ;
            return (0, VZ.jsxs)("div", {
              className: rZ()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: vZ
              }),
              onClick: () => {
                GZ(CZ)
              },
              children: [(0, VZ.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, VZ.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,af.e)("emote",CZ)})`
                  },
                  "aria-hidden": !0
                }), (0, VZ.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (fZ = null === (pZ = (0, Qf.i)(CZ)) || void 0 === pZ ? void 0 : pZ.displayName) && void 0 !== fZ ? fZ : CZ
                })]
              }), (0, VZ.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [vZ && (0, VZ.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: KZ + 1
                }), uZ && (0, VZ.jsx)(eZ.d, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, VZ.jsx)(sf.h, {
                  tooltipInner: (0, VZ.jsx)(VZ.Fragment, {
                    children: yZ(vZ ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, VZ.jsx)("div", {
                    className: rZ()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: qZ,
                      EmoteCustomPartToggleEquipped: vZ
                    }),
                    onClick: ZZ => {
                      ZZ.stopPropagation(), qZ || function(ZZ) {
                        gZ.has(ZZ) ? sZ(QZ.filter((fZ => fZ !== ZZ))) : IZ || sZ([...QZ, ZZ])
                      }(CZ)
                    },
                    children: (0, VZ.jsx)(eZ.d, {
                      name: vZ ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, CZ)
          }))
        })]
      })
    }
    var pf = QZ(1581);

    function yf(ZZ) {
      var fZ;
      let {
        JZ: QZ,
        cZ: aZ,
        colourGroup: sZ,
        onPickColour: GZ
      } = ZZ;
      const pZ = null === (fZ = (0, vZ.e)(aZ)) || void 0 === fZ ? void 0 : fZ[1].toString(),
        yZ = sZ.colours.map(((ZZ, fZ) => ({
          colour: ZZ,
          index: fZ
        }))).sort(((ZZ, fZ) => ZZ.colour.order - fZ.colour.order));
      return (0, VZ.jsxs)(pf.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, VZ.jsx)(eZ.d, {
          className: "CharCustomisationPiecePanelIcon",
          name: CZ.Q[QZ]
        }), (0, VZ.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: yZ.map((ZZ => {
            let {
              colour: fZ,
              index: QZ
            } = ZZ;
            return (0, VZ.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${QZ+1}`,
              className: rZ()("CosmeticColorOption", {
                CosmeticColorOptionSelected: pZ === QZ.toString()
              }),
              style: {
                backgroundColor: `rgb(${fZ.rbg.join(",")})`
              },
              onClick: () => {
                GZ(QZ)
              }
            }, fZ.rbg.join())
          }))
        })]
      })
    }
    var rf = QZ(45864),
      Nf = QZ(7242);

    function gf(ZZ) {
      let {
        name: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, KZ.J)(), {
        clientEscMenuOptions: aZ
      } = (0, cZ.p)(["clientEscMenuOptions"]), sZ = aZ.ownCosmeticsInFirstPerson;
      return (0, VZ.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [QZ("general:showInFirstPerson"), (0, VZ.jsx)(Nf.c, {
          checked: (0, rf.f)(sZ, fZ),
          onChange: ZZ => {
            cZ.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...sZ,
                [fZ]: ZZ.target.checked
              }
            })
          }
        })]
      })
    }
    var If = QZ(5293),
      Cf = QZ(4066);
    const Kf = {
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

    function vf(ZZ) {
      let {
        get: {
          kind: fZ,
          pack: QZ
        }
      } = ZZ;
      const {
        t: aZ
      } = (0, KZ.J)();
      return (0, VZ.jsxs)(nZ.J, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, If.f)(QZ, "triedOnGet")
        },
        children: [(0, VZ.jsx)(eZ.d, {
          name: "store"
        }), "characters" === fZ ? aZ("homePage:getPack", {
          name: (0, Cf.i)(QZ)
        }) : aZ(Kf[fZ])]
      })
    }
    var uf = QZ(4913);

    function qf(ZZ) {
      let {
        locked: fZ,
        children: QZ
      } = ZZ;
      return fZ ? (0, VZ.jsx)(zf, {
        children: QZ
      }) : QZ
    }

    function zf(ZZ) {
      var fZ;
      let {
        children: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, KZ.J)(), {
        userContext: sZ
      } = (0, GZ.d)(), pZ = null !== (fZ = sZ.dailyDrop) && void 0 !== fZ && fZ.hidden ? aZ("dailyDrop:lockedFromHidden") : aZ("dailyDrop:lockedFrom");
      return (0, VZ.jsx)(sf.h, {
        tooltipInner: (0, VZ.jsx)(VZ.Fragment, {
          children: pZ
        }),
        children: QZ
      })
    }
    var hf = QZ(39792);
    const of = (0, aZ.memo)((function(ZZ) {
      var fZ, QZ, yZ, EZ, tZ, iZ;
      let {
        sections: HZ,
        jump: PZ,
        onSectionShown: UZ
      } = ZZ;
      const {
        t: OZ
      } = (0, KZ.J)(), {
        userContext: FZ,
        isUserContextUpdating: BZ
      } = (0, GZ.d)(), Qf = (0, sZ.b)(), {
        gameState: af
      } = (0, cZ.p)(["gameState"]), sf = (0, hf.d)(FZ), [pf, Nf] = (0, aZ.useState)(null !== (fZ = null === sf || void 0 === sf ? void 0 : sf.triedOn) && void 0 !== fZ ? fZ : {}), [If, Cf] = (0, aZ.useState)(null !== (QZ = null === sf || void 0 === sf ? void 0 : sf.colourIdx) && void 0 !== QZ ? QZ : {}), [Kf, zf] = (0, aZ.useState)(null !== (yZ = null === sf || void 0 === sf ? void 0 : sf.clicked) && void 0 !== yZ ? yZ : null), {
        previewEmote: of,
        triggerEmote: nf
      } = (0, hZ.f)(), Jf = (0, aZ.useRef)(NZ.p.reduce(((ZZ, fZ) => (ZZ[fZ] = (0, qZ.d)(fZ), ZZ)), {})), bf = (0, aZ.useRef)(!1), Af = (0, aZ.useRef)(null), {
        listRef: Wf,
        listProps: Sf,
        isSectionDrawn: Lf,
        sectionRef: ef,
        scrollTop: Mf
      } = function(ZZ, fZ, QZ) {
        let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const GZ = (0, aZ.useRef)(null),
          pZ = (0, aZ.useRef)(null !== sZ && void 0 !== sZ ? sZ : 0),
          yZ = (0, aZ.useRef)(sZ),
          rZ = (0, aZ.useRef)(new Map),
          NZ = (0, aZ.useRef)(null),
          gZ = (0, aZ.useRef)(null),
          [IZ, CZ] = (0, aZ.useState)(new Set);

        function KZ() {
          null !== gZ.current && (cancelAnimationFrame(gZ.current), gZ.current = null)
        }

        function vZ(ZZ, fZ, QZ) {
          let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const yZ = GZ.current,
            rZ = yZ.scrollTop,
            NZ = ZZ();
          yZ.scrollTop = NZ, pZ.current = fZ ? NZ : yZ.scrollTop;
          const IZ = yZ.scrollTop === rZ ? aZ + 1 : 0;
          if (sZ <= 1 || IZ > 2 && (!fZ || Math.abs(yZ.scrollTop - NZ) < 1)) return gZ.current = null, void QZ();
          gZ.current = requestAnimationFrame((() => {
            vZ(ZZ, fZ, QZ, IZ, sZ - 1)
          }))
        }

        function uZ() {
          if (null !== gZ.current) return;
          const fZ = GZ.current;
          pZ.current = fZ.scrollTop;
          const aZ = fZ.getBoundingClientRect().top,
            sZ = fZ.scrollTop + fZ.clientHeight >= fZ.scrollHeight - 2;
          let yZ = ZZ[0];
          for (const QZ of ZZ) {
            const ZZ = rZ.current.get(QZ);
            ZZ && (sZ || ZZ.getBoundingClientRect().top <= aZ + 48) && (yZ = QZ)
          }
          yZ !== NZ.current && (NZ.current = yZ, QZ(yZ))
        }
        return (0, aZ.useEffect)((() => {
          if (ff) return;
          const ZZ = new Map;
          for (const [QZ, aZ] of rZ.current) ZZ.set(aZ, QZ);
          const fZ = new IntersectionObserver((fZ => {
            const QZ = fZ.filter((ZZ => ZZ.isIntersecting));
            QZ.length > 0 && CZ((fZ => {
              const aZ = new Set(fZ);
              for (const sZ of QZ) aZ.add(ZZ.get(sZ.target));
              return aZ
            }))
          }), {
            root: GZ.current,
            rootMargin: "100% 0px"
          });
          for (const QZ of ZZ.keys()) fZ.observe(QZ);
          return () => {
            fZ.disconnect()
          }
        }), [ZZ]), (0, aZ.useLayoutEffect)((() => {
          var aZ;
          const sZ = yZ.current;
          if (yZ.current = null, null !== sZ) return vZ((() => sZ), !0, uZ), KZ;
          const pZ = 0 === fZ.seq ? ZZ[0] : ZZ.includes(fZ.tab) ? fZ.tab : null !== (aZ = NZ.current) && void 0 !== aZ ? aZ : ZZ[0];
          NZ.current = pZ, QZ(pZ);
          const gZ = rZ.current.get(fZ.tab);
          if (0 !== fZ.seq && gZ) {
            const ZZ = GZ.current;
            vZ((() => ZZ.scrollTop + gZ.getBoundingClientRect().top - ZZ.getBoundingClientRect().top), !1, (() => {}))
          }
          return KZ
        }), [fZ]), {
          listRef: GZ,
          scrollTop: () => pZ.current,
          listProps: {
            onScroll: uZ,
            onWheel: KZ,
            onTouchStart: KZ,
            onPointerDown: KZ,
            onKeyDown: KZ
          },
          isSectionDrawn: ZZ => ff || IZ.has(ZZ),
          sectionRef: ZZ => fZ => {
            fZ ? rZ.current.set(ZZ, fZ) : rZ.current.delete(ZZ)
          }
        }
      }(HZ, PZ, UZ, null !== (EZ = null === sf || void 0 === sf ? void 0 : sf.scrollTop) && void 0 !== EZ ? EZ : null);
      (0, hf.h)(FZ, {
        triedOn: pf,
        clicked: Kf,
        colourIdx: If
      }, Mf);
      const [Xf, df] = (0, aZ.useState)(!1), Ef = (0, aZ.useRef)(null), tf = (0, aZ.useRef)(null);

      function Hf() {
        null !== Ef.current && (clearTimeout(Ef.current), Ef.current = null);
        const ZZ = tf.current;
        null !== ZZ && (tf.current = null, (0, mZ.e)(FZ, [
          ["emote", ZZ]
        ]))
      }

      function Pf(ZZ, fZ, QZ) {
        var aZ;
        Jf.current = {
          ...Jf.current,
          [ZZ]: fZ
        }, Qf(), QZ && (0, mZ.e)(FZ, [
          [ZZ, fZ]
        ]);
        const sZ = (0, vZ.e)(fZ),
          GZ = xZ(ZZ, fZ);
        sZ && null !== GZ && Cf((ZZ => ({
          ...ZZ,
          [GZ]: parseInt(sZ[1])
        }))), null !== (aZ = Af.current) && void 0 !== aZ && aZ.isReady() && Af.current.updateCosmetic(ZZ, fZ)
      }

      function Uf(ZZ) {
        Nf((fZ => {
          const QZ = {
            ...fZ
          };
          return delete QZ[ZZ], QZ
        }))
      }

      function kf(ZZ) {
        Object.keys(pf).length > 0 && Nf({});
        const fZ = (0, lZ.l)(ZZ, Jf.current, Vf, Yf);
        for (const [QZ, aZ] of fZ) Pf(QZ, aZ, !1);
        fZ.length > 0 && (0, mZ.e)(FZ, fZ)
      }(0, oZ.c)("cosmeticsUpdated", (ZZ => {
        let fZ = !1;
        for (const {
            local: QZ,
            JZ: aZ,
            cZ: sZ
          }
          of ZZ) {
          if (!QZ) return;
          fZ = !0, bf.current || Pf(aZ, sZ, !1), Qf()
        }
        fZ && (bf.current = !0)
      })), (0, aZ.useEffect)((() => {
        if (!BZ) {
          for (const [ZZ, fZ] of Object.entries(FZ.getPlayerCosmetics())) Pf(ZZ, fZ, !1);
          Qf()
        }
      }), [BZ]), (0, aZ.useEffect)((() => () => {
        Hf()
      }), []);
      const Vf = FZ.getOwnedCosmeticPacks(),
        Df = (0, uf.b)(FZ.dailyDrop, Vf),
        Yf = (ZZ, fZ) => (0, uf.d)(Df, ZZ, fZ),
        Of = (0, MZ.usePurchasesAllowed)(),
        Ff = (0, aZ.useMemo)((() => {
          const ZZ = new Map;
          for (const fZ of HZ) "characters" !== fZ && ZZ.set(fZ, Zf(fZ, Vf, Of, If));
          return ZZ
        }), [HZ, Vf, Of, If]),
        Tf = FZ.getPlayerRanks(),
        Rf = FZ === pZ.NULL_USER_CONTEXT ? "" : FZ.getPlayerName(),
        mf = null !== (tZ = null !== (iZ = pf.nameColour) && void 0 !== iZ ? iZ : FZ.getPlayerCosmetics().nameColour) && void 0 !== tZ ? tZ : gZ.e,
        lf = (0, aZ.useMemo)((() => ({
          name: Rf,
          ranks: Tf,
          nameColour: mf
        })), [Rf, Tf, mf]),
        xf = Object.entries(uZ.e).filter((ZZ => {
          let [fZ, QZ] = ZZ;
          const aZ = AZ.e[QZ.cosmeticPack],
            sZ = (0, WZ.x)(QZ.cosmetics, Vf) || (0, lZ.D)(QZ.cosmetics, Vf),
            GZ = void 0 !== (0, lZ.c)(fZ);
          return !!(aZ.clientSelectable || GZ || sZ) && !((aZ.purchasable || GZ) && !sZ && !Of)
        })),
        wf = "piece" === (null === Kf || void 0 === Kf ? void 0 : Kf.kind) ? Kf : null,
        jf = null !== wf && pf[wf.JZ] === wf.cZ,
        Bf = null !== wf && !jf && Jf.current[wf.JZ] === wf.cZ,
        ZQ = null === wf ? null : function(ZZ, fZ, QZ) {
          return jZ(ZZ, fZ, wZ(ZZ, QZ))
        }(wf.JZ, wf.cZ, Vf),
        fQ = (jf || Bf) && null !== ZQ ? wf : null,
        QQ = Of && null !== Kf ? (0, lZ.e)(Kf, Vf) : null;

      function aQ(ZZ, fZ) {
        let {
          JZ: QZ,
          cZ: aZ
        } = ZZ;
        const sZ = `${QZ}_${(0,vZ.e)(aZ)[0]}_${fZ}`;
        Cf((ZZ => ({
          ...ZZ,
          [xZ(QZ, aZ)]: fZ
        }))), zf({
          kind: "piece",
          JZ: QZ,
          cZ: sZ
        }), ((ZZ, fZ) => (0, lZ.t)(ZZ, fZ, Vf) || Yf(ZZ, fZ))(QZ, sZ) ? Nf((ZZ => ({
          ...ZZ,
          [QZ]: sZ
        }))) : (pf[QZ] && Uf(QZ), Pf(QZ, sZ, !0))
      }

      function sQ(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const aZ = fZ === Jf.current[ZZ],
          sZ = pf[ZZ] === fZ,
          GZ = (0, lZ.t)(ZZ, fZ, Vf),
          pZ = !GZ && (0, uf.d)(Df, ZZ, fZ),
          yZ = GZ || pZ,
          NZ = yZ || aZ ? [] : function(ZZ, fZ, QZ) {
            if ("cape" === ZZ) {
              const {
                needsSuperRankPerks: ZZ,
                rank: aZ
              } = gZ.g[fZ];
              return [...ZZ && !(0, IZ.b)(QZ) ? [IZ.q.rank] : [], ...void 0 === aZ || QZ.includes(aZ) ? [] : [aZ]]
            }
            return "nameColour" !== ZZ || (0, YZ.cd)(QZ, fZ) ? [] : [IZ.q.rank]
          }(ZZ, fZ, Tf),
          CZ = 0 === NZ.length;
        return (0, VZ.jsx)(qf, {
          locked: pZ,
          children: (0, VZ.jsxs)("div", {
            "data-pad-focusable": !0,
            className: rZ()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: aZ && !sZ,
              TryingOnCharCustomPartWrapper: sZ,
              DisabledCharCustomPartWrapper: !CZ,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ZZ
            }),
            onClick: () => {
              if (!CZ) return QZ = {
                JZ: ZZ,
                cZ: fZ,
                missingRanks: NZ,
                playerRanks: Tf,
                canBuy: Of
              }, void kZ.NotificationProvider.showCustomPopup({
                body: ZZ => (0, VZ.jsx)(RZ, {
                  ...QZ,
                  closePopup: ZZ
                }),
                disableExitButton: !0
              });
              var QZ;
              if (zf({
                  kind: "piece",
                  JZ: ZZ,
                  cZ: fZ
                }), yZ) Nf((QZ => {
                if (QZ[ZZ] === fZ) {
                  const fZ = {
                    ...QZ
                  };
                  return delete fZ[ZZ], fZ
                }
                return {
                  ...QZ,
                  [ZZ]: fZ
                }
              }));
              else {
                var aZ;
                if (pf[ZZ] && Uf(ZZ), fZ === Jf.current[ZZ]) return;
                (Xf || null !== (aZ = Af.current) && void 0 !== aZ && aZ.isReady()) && Pf(ZZ, fZ, !0)
              }
            },
            children: ["profileEffect" === ZZ && (0, VZ.jsx)(SZ.b, {
              profileEffect: fZ,
              name: FZ.getPlayerName(),
              cosmetics: FZ.getPlayerCosmetics()
            }), "profileEffect" !== ZZ && (0, VZ.jsx)(XZ.b, {
              JZ: ZZ,
              cZ: fZ
            }), yZ && (0, VZ.jsx)(eZ.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), QZ && (0, VZ.jsx)(eZ.d, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, fZ)
      }

      function GQ() {
        return (0, VZ.jsxs)(VZ.Fragment, {
          children: [!1, (0, VZ.jsx)(DZ, {
            wornOutfit: (0, zZ.m)(Jf.current),
            onApply: ZZ => {
              kf(ZZ)
            }
          }), (0, VZ.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: xf.map((ZZ => {
              let [fZ, QZ] = ZZ;
              const {
                cosmetics: aZ
              } = QZ, sZ = (0, uZ.h)(QZ), GZ = (0, lZ.w)(aZ, Vf), pZ = !GZ && function(ZZ, fZ) {
                return Object.entries(fZ).some((fZ => {
                  let [QZ, aZ] = fZ;
                  return (0, uf.d)(ZZ, QZ, aZ)
                }))
              }(Df, aZ), yZ = GZ || pZ, NZ = (0, zZ.f)(sZ, pf), gZ = !NZ && (0, zZ.f)(aZ, Jf.current);
              return (0, VZ.jsx)(qf, {
                locked: pZ,
                children: (0, VZ.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: rZ()("CharacterPresetCard", {
                    CharacterPresetCardActive: gZ,
                    CharacterPresetCardTryingOn: NZ
                  }),
                  onClick: () => {
                    zf({
                      kind: "characters",
                      setName: fZ
                    }), yZ && !(0, lZ.D)(aZ, Vf) ? function(ZZ) {
                      (0, zZ.f)(ZZ, pf) ? Nf({}): Nf({
                        ...ZZ
                      })
                    }(sZ) : kf(sZ)
                  },
                  children: [(0, VZ.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,LZ.j)(fZ)})`
                    }
                  }), yZ && (0, VZ.jsx)(eZ.d, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, fZ)
            }))
          }), xf.map((ZZ => {
            let [fZ, {
              cosmetics: QZ
            }] = ZZ;
            return (0, lZ.D)(QZ, Vf) && (0, VZ.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, lZ.b)(QZ).map((ZZ => {
                let [fZ, QZ] = ZZ;
                return sQ(fZ, QZ)
              }))
            }, fZ)
          }))]
        })
      }

      function pQ(ZZ) {
        return (0, VZ.jsxs)(VZ.Fragment, {
          children: [("cape" === ZZ || "nameColour" === ZZ) && !(0, IZ.b)(Tf) && (0, VZ.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, VZ.jsx)(JZ.g, {}), OZ((0, JZ.t)(Date.now()).unlockWithKey), Of && (0, VZ.jsx)(nZ.k, {
              onClick: () => {
                TZ()
              },
              children: OZ("general:getItNow")
            })]
          }), "characters" === ZZ && GQ(), "emote" === ZZ && (0, VZ.jsx)(Gf, {
            emotes: Ff.get("emote"),
            equippedEmoteIds: (0, lZ.o)(Jf.current.emote, Vf, Yf),
            ownedPacks: Vf,
            onUpdateLoadout: ZZ => {
              const fZ = (0, qZ.k)(ZZ);
              var QZ;
              Jf.current = {
                ...Jf.current,
                emote: fZ
              }, FZ.setPlayerCosmetics("emote", fZ), Qf(), QZ = fZ, tf.current = QZ, null !== Ef.current && clearTimeout(Ef.current), Ef.current = setTimeout(Hf, 350)
            },
            onEmoteSelected: ZZ => {
              nf(ZZ), zf({
                kind: "piece",
                JZ: "emote",
                cZ: ZZ
              })
            },
            onEquipPreviewSkin: () => {
              ! function(ZZ, fZ) {
                for (const QZ of NZ.p)(0, uZ.l)(QZ) && ZZ(QZ, "skin" === QZ ? "skin_preview" : `${QZ}_none`, !1);
                fZ()
              }(Pf, Qf)
            }
          }), "characters" !== ZZ && "emote" !== ZZ && (fZ = ZZ, (0, VZ.jsxs)(VZ.Fragment, {
            children: [!1, (0, VZ.jsx)("div", {
              className: rZ()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === fZ
              }),
              children: Ff.get(fZ).map((ZZ => {
                let {
                  cZ: QZ,
                  hasColours: aZ
                } = ZZ;
                return sQ(fZ, QZ, aZ)
              }))
            })]
          }))]
        });
        var fZ
      }
      return (0, VZ.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, VZ.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, VZ.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [Xf && (0, VZ.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, VZ.jsx)(dZ.d, {
                cosmetics: {
                  ...Jf.current,
                  ...pf
                }
              })
            }), !Xf && (0, VZ.jsx)(bZ.CharacterPreview, {
              ref: Af,
              forcedCosmetics: pf,
              Xy: of.id,
              emotePlaySeq: of.seq,
              nametag: lf,
              ip: !0,
              loadingOutfit: FZ.getPlayerCosmetics(),
              onReady: () => {
                for (const ZZ of NZ.p) Pf(ZZ, Jf.current[ZZ], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                df(!0)
              }
            }), null !== fQ && (0, VZ.jsx)(yf, {
              JZ: fQ.JZ,
              cZ: fQ.cZ,
              colourGroup: ZQ,
              onPickColour: ZZ => {
                aQ(fQ, ZZ)
              }
            }), null !== QQ && (0, VZ.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, VZ.jsx)(vf, {
                get: QQ
              })
            })]
          }), (0, VZ.jsx)("div", {
            ref: Wf,
            className: "CharCustomisPartSelectorWrapper",
            ...Sf,
            children: HZ.map((ZZ => {
              const fZ = (0, rf.e)(ZZ, Jf.current);
              return (0, VZ.jsxs)("section", {
                ref: ef(ZZ),
                className: rZ()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !Lf(ZZ)
                }),
                children: [(0, VZ.jsxs)("h3", {
                  className: rZ()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== fZ
                  }),
                  children: [(0, VZ.jsx)(eZ.d, {
                    name: CZ.Q[ZZ]
                  }), OZ(CZ.T[ZZ]), null !== fZ && (0, VZ.jsx)(gf, {
                    name: fZ
                  })]
                }), Lf(ZZ) && pQ(ZZ)]
              }, ZZ)
            }))
          })]
        })
      })
    }))
  },
  39508: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      i: () => pZ
    });
    var aZ = QZ(2637),
      sZ = QZ(1957);
    const GZ = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ZZ, fZ) {
        ZZ !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ZZ;
        for (const [aZ, sZ] of fZ) this.pending.set(aZ, sZ);
        if (null !== this.timer) return;
        const QZ = this.lastSentAt + 1100 - Date.now();
        QZ <= 0 ? this.send(ZZ) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), QZ), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ZZ) {
        const fZ = Array.from(this.pending, (ZZ => {
          let [fZ, QZ] = ZZ;
          return {
            JZ: fZ,
            cZ: QZ
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const QZ = ++this.sends;
        for (const {
            JZ: sZ
          }
          of fZ) this.latestSend.set(sZ, QZ);
        const aZ = ZZ => {
            for (const {
                JZ: aZ
              }
              of fZ) this.latestSend.get(aZ) === QZ && (ZZ ? this.unsaved.delete(aZ) : this.unsaved.set(aZ, QZ))
          },
          GZ = this.heldWaiters;
        this.heldWaiters = [];
        const pZ = sZ.c.updateCosmetics(ZZ, fZ).then((() => (aZ(!0), !0)), (ZZ => (console.error("Failed to update cosmetics", ZZ), aZ(!1), !1))),
          yZ = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([yZ, pZ]).then((ZZ => {
          let [fZ, QZ] = ZZ;
          return this.sendsInFlight--, fZ && QZ
        })), this.inFlight.then((ZZ => {
          for (const fZ of GZ) fZ(ZZ)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ZZ) {
        return [...this.unsaved.values()].some((fZ => fZ > ZZ))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ZZ => {
          this.heldWaiters.push(ZZ)
        }))
      }
    };

    function pZ() {
      const ZZ = GZ.sendCount;
      return {
        whenSaved: async () => {
          const fZ = await GZ.whenSaved();
          return GZ.failedSince(ZZ) ? "failed" : fZ ? "saved" : "unsaved"
        }
      }
    }

    function yZ(ZZ, fZ) {
      for (const [QZ, aZ] of fZ) ZZ.setPlayerCosmetics(QZ, aZ);
      if (null === aZ.gameBridge.latest("connectedGame").websocketUrl) GZ.save(ZZ, fZ);
      else
        for (const [QZ, sZ] of fZ) aZ.gameBridge.send("updateMyCosmetic", {
          JZ: QZ,
          cZ: sZ
        })
    }
  },
  39792: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ,
      d: () => uZ,
      h: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(481),
      GZ = QZ(20),
      pZ = QZ(1381),
      yZ = QZ(4910),
      rZ = QZ(4913),
      NZ = QZ(23);
    let gZ = null;

    function IZ() {
      gZ = null
    }

    function CZ(ZZ) {
      const fZ = ZZ.getOwnedCosmeticPacks(),
        QZ = (0, rZ.b)(ZZ.dailyDrop, fZ);
      return (ZZ, aZ) => (0, yZ.t)(ZZ, aZ, fZ) || (0, rZ.d)(QZ, ZZ, aZ)
    }

    function KZ(ZZ, fZ) {
      const QZ = {};
      for (const aZ of Object.keys(ZZ)) {
        const sZ = ZZ[aZ];
        void 0 !== sZ && fZ(aZ, sZ) && (QZ[aZ] = sZ)
      }
      return QZ
    }

    function vZ(ZZ, fZ) {
      return null === gZ || (0, pZ.y)(ZZ) !== sZ.s.CUSTOMISATION || gZ.account !== fZ ? null : gZ
    }

    function uZ(ZZ) {
      (0, aZ.useEffect)((() => {
        IZ()
      }), []);
      const [fZ] = (0, aZ.useState)((() => {
        const fZ = vZ(GZ.e.get("menuStack"), ZZ.whamm);
        if (null === fZ) return null;
        const QZ = function(ZZ, fZ, QZ, aZ, sZ) {
          const GZ = {},
            pZ = {};
          let yZ = !1,
            rZ = !1;
          for (const gZ of Object.keys(ZZ)) {
            const NZ = ZZ[gZ];
            if (void 0 === NZ || QZ[gZ] !== aZ[gZ]) continue;
            const IZ = sZ(gZ, NZ);
            fZ[gZ] !== NZ || IZ ? (GZ[gZ] = NZ, pZ[gZ] = IZ, yZ ||= IZ) : rZ = !0
          }
          if (!yZ) return {};
          if (!rZ) return GZ;
          const NZ = {};
          for (const gZ of Object.keys(GZ)) pZ[gZ] && (NZ[gZ] = GZ[gZ]);
          return NZ
        }(fZ.triedOn, fZ.lockedThen, fZ.worn, ZZ.getPlayerCosmetics(), CZ(ZZ));
        return {
          ...fZ,
          triedOn: QZ
        }
      }));
      return fZ
    }

    function qZ(ZZ, fZ, QZ) {
      const yZ = (0, aZ.useRef)({
        userContext: ZZ,
        state: fZ,
        scrollTop: QZ
      });
      yZ.current = {
        userContext: ZZ,
        state: fZ,
        scrollTop: QZ
      }, (0, aZ.useEffect)((() => () => {
        const ZZ = yZ.current;
        ! function(ZZ, fZ) {
          const QZ = (0, pZ.m)(ZZ, sZ.s.CUSTOMISATION) && (0, pZ.y)(ZZ) !== sZ.s.CUSTOMISATION;
          gZ = QZ ? fZ : null
        }(GZ.e.get("menuStack"), function(ZZ, fZ, QZ, aZ) {
          return {
            ...fZ,
            account: ZZ.whamm,
            scrollTop: QZ,
            worn: {
              ...ZZ.getPlayerCosmetics()
            },
            lockedThen: KZ(fZ.triedOn, aZ)
          }
        }(ZZ.userContext, ZZ.state, ZZ.scrollTop(), CZ(ZZ.userContext)))
      }), [])
    }
    NZ.l.subscribe("appManagerUpdated|menuStack", (ZZ => {
      ! function(ZZ) {
        null === gZ || (0, pZ.m)(ZZ, sZ.s.CUSTOMISATION) || (gZ = null)
      }(ZZ)
    }))
  },
  39872: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => NZ,
      f: () => rZ,
      i: () => yZ
    });
    var aZ = QZ(155);
    const sZ = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let GZ = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      pZ = sZ;
    new Map, new Map, new Map;

    function yZ(ZZ) {
      var fZ;
      return null !== (fZ = (0, aZ.e)(GZ, ZZ)) && void 0 !== fZ ? fZ : null
    }

    function rZ(ZZ) {
      var fZ;
      return null !== (fZ = (0, aZ.e)(pZ, ZZ)) && void 0 !== fZ ? fZ : null
    }

    function NZ(ZZ, fZ) {
      const QZ = ZZ[fZ];
      return void 0 === QZ || null === ("pet" === fZ ? yZ(QZ) : rZ(QZ)) ? null : QZ
    }
  },
  45864: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      f: () => pZ
    });
    var aZ = QZ(155),
      sZ = QZ(39872);

    function GZ(ZZ, fZ) {
      return "pet" === ZZ || "aura" === ZZ ? (0, sZ.d)(fZ, ZZ) : null
    }

    function pZ(ZZ, fZ) {
      var QZ, GZ, pZ;
      return null !== (QZ = null !== (GZ = (0, aZ.e)(ZZ, fZ)) && void 0 !== GZ ? GZ : null === (pZ = (0, sZ.f)(fZ)) || void 0 === pZ ? void 0 : pZ.ownInFirstPerson) && void 0 !== QZ && QZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);