export const id = 276;
export const ids = [276];
export const modules = {
  54515: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      CharacterCustomisationUI: () => Xr
    });
    var kt = Bt(69),
      St = Bt(3871),
      Nt = Bt(1366),
      gt = Bt(1375),
      Lt = Bt(1313),
      Yt = Bt.n(Lt),
      Dt = Bt(799),
      dt = Bt(455),
      xt = Bt(446),
      nt = Bt(471),
      Ut = Bt(1452),
      Mt = Bt(3240),
      it = Bt(2018),
      Wt = Bt(4772),
      ft = Bt(7341),
      Kt = Bt(5116),
      Zt = Bt(2625),
      Xt = Bt(1902),
      Qt = Bt(4285),
      wt = Bt(13),
      ht = Bt(54522),
      Ot = Bt(2016),
      jt = Bt(3236),
      Pt = Bt(5065),
      ct = Bt(3188),
      bt = Bt(1815);
    Bt(4675), Bt(39432), Bt(5124);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Bt(5410);
    var mt = Bt(2662),
      yt = Bt(5144),
      Ft = Bt(4343),
      pt = Bt(4833),
      st = Bt(1960),
      Ct = Bt(2153);
    class Vt {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(tt) {
        null !== tt && tt !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = tt)
      }
      isFor(tt) {
        return null === this.accountId || this.accountId === tt
      }
      overlay(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return tt.map(((tt, Bt) => {
          var kt, St;
          return null !== (kt = null !== (St = this.slots.get(Bt)) && void 0 !== St ? St : rt.get(Bt)) && void 0 !== kt ? kt : tt
        }))
      }
    }
    class Tt extends pt.d {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Vt;
        super("saved outfits", (async rt => {
          const Bt = tt.isFor(rt.whamm),
            kt = new Map(tt.slots),
            St = await st.e.getSavedOutfits(rt);
          return Bt ? tt.overlay(St, kt) : St
        })), this.unsaved = tt, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(tt, rt) {
        var Bt, kt;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(tt)) || this.unsaved.before.set(tt, null !== (Bt = null === (kt = this.getState().data) || void 0 === kt ? void 0 : kt[tt]) && void 0 !== Bt ? Bt : {});
        this.unsaved.slots.set(tt, rt), this.update((Bt => Bt.map(((Bt, kt) => kt === tt ? rt : Bt)))), this.sending || this.sendUnsaved()
      }
      clear(tt) {
        this.save(tt, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let tt = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Bt = new Map(this.unsaved.slots);
          let kt = this.getState().accountId;
          try {
            const tt = await gt.userContextManager.getCurrentUserContext();
            if (kt = tt.whamm, this.unsaved.moveTo(tt.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: rt,
              data: St
            } = this.getState();
            let Nt = St;
            rt === tt.whamm && null !== Nt || (Nt = this.unsaved.overlay(await st.e.getSavedOutfits(tt)), this.refresh()), await st.e.setSavedOutfits(tt, Nt), this.unsaved.isFor(tt.whamm) && Nt.forEach(((tt, rt) => {
              const kt = this.unsaved.slots.get(rt);
              void 0 === kt || kt === Bt.get(rt) ? this.unsaved.before.delete(rt) : this.unsaved.before.set(rt, tt)
            }))
          } catch (rt) {
            if (console.error("Failed to save outfits", rt), this.getState().accountId === kt && [...this.unsaved.slots].every((tt => {
                let [rt, kt] = tt;
                return Bt.get(rt) === kt
              }))) {
              const rt = [...Bt.values()].every(ft.l);
              Ct.m.showMessage({
                translationKey: rt ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const kt = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((tt => tt.map(((tt, rt) => {
                var Bt;
                return null !== (Bt = kt.get(rt)) && void 0 !== Bt ? Bt : tt
              })))), tt = !0
            }
          }
          for (const [tt, rt] of Bt) this.unsaved.slots.get(tt) === rt && this.unsaved.slots.delete(tt)
        }
        this.sending = !1, tt && this.refresh()
      }
    }
    const ut = new Tt;
    var Jt = Bt(1781),
      At = Bt(1338);

    function qt(tt) {
      let {
        wornOutfit: rt,
        onApply: Bt
      } = tt;
      const {
        t: St
      } = (0, Ut.B)(), {
        accountId: gt,
        data: Lt
      } = (0, pt.i)(ut, !1), {
        userContext: Dt
      } = (0, Nt.e)();

      function dt(tt) {
        var Bt;
        (0, ft.c)(null !== (Bt = ut.getState().data) && void 0 !== Bt ? Bt : [], rt, tt) ? Ct.m.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): ut.save(tt, rt)
      }
      return (0, kt.useEffect)((() => {
        ut.ensureLoaded()
      }), []), null === Lt || gt !== Dt.whamm ? null : (0, At.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, At.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: St("homePage:myOutfits")
        }), (0, At.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Lt.map(((tt, kt) => {
            const Nt = (0, ft.l)(tt);
            return (0, At.jsxs)("div", {
              className: Yt()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Nt
              }),
              children: [(0, At.jsxs)("div", {
                ...(0, Xt.jb)(),
                role: Nt ? "button" : "link",
                "data-pad-focusable": !0,
                className: Yt()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Nt,
                  CharacterPresetCardActive: !Nt && (0, ft.f)(tt, rt)
                }),
                onClick: () => {
                  Nt ? dt(kt) : Bt(tt)
                },
                children: [Nt && (0, At.jsxs)(At.Fragment, {
                  children: [(0, At.jsx)(bt.b, {
                    name: "plus"
                  }), St("homePage:saveOutfit")]
                }), !Nt && (0, At.jsxs)(At.Fragment, {
                  children: [(0, At.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, At.jsx)(Ft.c, {
                      cosmetics: tt
                    })
                  }), (0, At.jsx)(Xt.X, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, ft.f)(rt, tt) || dt(kt)
                    },
                    children: St("general:save")
                  })]
                })]
              }), !Nt && (0, At.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": St("general:delete"),
                title: St("general:delete"),
                onClick: () => {
                  !async function(tt, rt) {
                    const Bt = await Jt.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: kt,
                        data: St
                      } = ut.getState();
                    !0 === Bt && kt === gt && null !== St && (0, ft.i)(St[tt], rt) && ut.clear(tt)
                  }(kt, tt)
                },
                children: (0, At.jsx)(bt.b, {
                  name: "trash-can"
                })
              })]
            }, kt)
          }))
        })]
      })
    }
    var zt = Bt(155),
      lt = Bt(1784),
      ot = Bt(3180);

    function et() {
      (0, ot.m)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function Ht(tt) {
      let {
        UB: rt,
        iB: Bt,
        missingRanks: kt,
        playerRanks: St,
        canBuy: Nt,
        closePopup: gt
      } = tt;
      const {
        t: Lt
      } = (0, Ut.B)(), Yt = (0, Qt.u)(Date.now()), Dt = xt.l.find((tt => St.includes(tt.rank))), nt = Lt((void 0 === Dt ? Yt : (0, Qt.q)(Dt.id)).nameKey), {
        title: Mt,
        subtitle: it,
        textOpts: Wt,
        soldRankUnlocks: ft
      } = function(tt, rt, Bt, kt) {
        const St = tt.find((tt => !(0, xt.d)(xt.l, tt)));
        if (void 0 === St) return {
          title: Bt.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === St) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: kt
            }
          },
          soldRankUnlocks: !1
        };
        const Nt = {
          rank: dt.i[St].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: rt.some(dt.p) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Nt,
            subtitle: {
              ...Nt,
              tierRank: kt
            }
          },
          soldRankUnlocks: !1
        }
      }(kt, St, Yt, nt), Kt = Nt && ft;
      return (0, At.jsx)(lt.k, {
        className: "RankLockedCosmeticPopup",
        title: Mt,
        subtitle: it,
        textOpts: Wt,
        confirm: Kt ? {
          text: "general:getItNow",
          onClick: () => {
            gt(), et()
          }
        } : {
          text: "general:ok",
          onClick: gt
        },
        cancel: Kt ? {
          text: "general:cancel",
          onClick: gt
        } : void 0,
        children: (0, At.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, At.jsx)(yt.b, {
            UB: rt,
            iB: Bt
          })
        })
      })
    }
    var vt = Bt(39033),
      It = Bt(4747);

    function Gt(tt, rt) {
      const Bt = (0, Mt.j)(tt, rt);
      return void 0 === (null === Bt || void 0 === Bt ? void 0 : Bt.colourGroup) ? null : `${Bt.cosmeticPack}_${tt}_${Bt.colourGroup}`
    }

    function Rt(tt, rt) {
      const Bt = new Set,
        kt = new Set,
        St = new Set;
      for (const Nt of Object.keys(Mt.c[tt])) {
        const gt = Gt(tt, Nt);
        null !== gt && ((0, It.x)(tt, Nt, rt) ? (kt.add(gt), (0, It.F)((0, Mt.j)(tt, Nt).cosmeticPack, rt) || St.add(gt)) : Bt.add(gt))
      }
      for (const Nt of Bt) kt.has(Nt) && St.add(Nt);
      return St
    }

    function Et(tt, rt, Bt) {
      var kt;
      const St = (0, Mt.j)(tt, rt);
      if (void 0 === (null === St || void 0 === St ? void 0 : St.colourGroup)) return null;
      const Nt = null === (kt = Ot.c[St.cosmeticPack].colourGroups) || void 0 === kt ? void 0 : kt[St.colourGroup];
      return !0 !== (null === Nt || void 0 === Nt ? void 0 : Nt.showSwatchSelector) || Bt.has(Gt(tt, rt)) ? null : Nt
    }

    function tr(tt, rt, Bt, kt) {
      return !(0, It.x)(tt, rt, Bt) || kt && null !== (0, It.l)(tt, rt, Bt)
    }

    function rr(tt, rt, Bt, kt) {
      const St = Rt(tt, rt),
        Nt = [],
        gt = Object.keys(Mt.c[tt]).sort(((rt, Bt) => {
          var kt, St, Nt, gt;
          return (null !== (kt = null === (St = (0, Mt.j)(tt, rt)) || void 0 === St ? void 0 : St.clientIdx) && void 0 !== kt ? kt : 0) - (null !== (Nt = null === (gt = (0, Mt.j)(tt, Bt)) || void 0 === gt ? void 0 : gt.clientIdx) && void 0 !== Nt ? Nt : 0)
        }));
      for (const Yt of gt) {
        var Lt;
        if (!tr(tt, Yt, rt, Bt)) continue;
        const gt = Et(tt, Yt, St),
          Dt = (0, Mt.g)(Yt);
        if (null === gt || !Dt) {
          Nt.push({
            iB: Yt,
            hasColours: !1
          });
          continue
        }
        const dt = (0, Ot.g)(gt.colours),
          xt = null !== (Lt = kt[Gt(tt, Yt)]) && void 0 !== Lt ? Lt : dt;
        (null === (0, Mt.j)(tt, `${tt}_${Dt[0]}_${xt}`) ? dt : xt).toString() === Dt[1].toString() && Nt.push({
          iB: Yt,
          hasColours: !0
        })
      }
      return Nt
    }
    const Br = CSS.supports("content-visibility", "auto");
    var kr = Bt(3245),
      Sr = Bt(5139),
      Nr = Bt(1787);

    function gr(tt) {
      let {
        emotes: rt,
        equippedEmoteIds: Bt,
        ownedPacks: kt,
        onUpdateLoadout: St,
        onEmoteSelected: Nt,
        onEquipPreviewSkin: gt
      } = tt;
      const {
        t: Lt
      } = (0, Ut.B)(), dt = new Set(Bt), xt = Bt.length >= Dt.l;
      return (0, At.jsxs)(At.Fragment, {
        children: [!1, (0, At.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, At.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Lt("emotes:equippedCount", {
              count: Bt.length,
              max: Dt.l
            })
          }), (0, At.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Lt("emotes:loadoutHint")
          })]
        }), (0, At.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: rt.map((tt => {
            var rt, gt;
            let {
              iB: Dt
            } = tt;
            const nt = Dt,
              Ut = Bt.indexOf(nt),
              Mt = -1 !== Ut,
              it = (0, It.x)("emote", nt, kt),
              Wt = it || !Mt && xt;
            return (0, At.jsxs)("div", {
              className: Yt()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: Mt
              }),
              onClick: () => {
                Nt(nt)
              },
              children: [(0, At.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, At.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,Sr.f)("emote",nt)})`
                  },
                  "aria-hidden": !0
                }), (0, At.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (rt = null === (gt = (0, kr.m)(nt)) || void 0 === gt ? void 0 : gt.displayName) && void 0 !== rt ? rt : nt
                })]
              }), (0, At.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [Mt && (0, At.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Ut + 1
                }), it && (0, At.jsx)(bt.b, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, At.jsx)(Nr.h, {
                  tooltipInner: (0, At.jsx)(At.Fragment, {
                    children: Lt(Mt ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, At.jsx)("div", {
                    className: Yt()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Wt,
                      EmoteCustomPartToggleEquipped: Mt
                    }),
                    onClick: tt => {
                      tt.stopPropagation(), Wt || function(tt) {
                        dt.has(tt) ? St(Bt.filter((rt => rt !== tt))) : xt || St([...Bt, tt])
                      }(nt)
                    },
                    children: (0, At.jsx)(bt.b, {
                      name: Mt ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, nt)
          }))
        })]
      })
    }
    var Lr = Bt(1540);

    function Yr(tt) {
      var rt;
      let {
        UB: Bt,
        iB: kt,
        colourGroup: St,
        onPickColour: Nt
      } = tt;
      const gt = null === (rt = (0, Mt.g)(kt)) || void 0 === rt ? void 0 : rt[1].toString(),
        Lt = St.colours.map(((tt, rt) => ({
          colour: tt,
          index: rt
        }))).sort(((tt, rt) => tt.colour.order - rt.colour.order));
      return (0, At.jsxs)(Lr.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, At.jsx)(bt.b, {
          className: "CharCustomisationPiecePanelIcon",
          name: nt.K[Bt]
        }), (0, At.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: Lt.map((tt => {
            let {
              colour: rt,
              index: Bt
            } = tt;
            return (0, At.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Bt+1}`,
              className: Yt()("CosmeticColorOption", {
                CosmeticColorOptionSelected: gt === Bt.toString()
              }),
              style: {
                backgroundColor: `rgb(${rt.rbg.join(",")})`
              },
              onClick: () => {
                Nt(Bt)
              }
            }, rt.rbg.join())
          }))
        })]
      })
    }
    var Dr = Bt(45338),
      dr = Bt(6920);

    function xr(tt) {
      let {
        name: rt
      } = tt;
      const {
        t: Bt
      } = (0, Ut.B)(), {
        clientEscMenuOptions: kt
      } = (0, wt.j)(["clientEscMenuOptions"]), St = kt.ownCosmeticsInFirstPerson;
      return (0, At.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [Bt("general:showInFirstPerson"), (0, At.jsx)(dr.e, {
          checked: (0, Dr.d)(St, rt),
          onChange: tt => {
            wt.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...St,
                [rt]: tt.target.checked
              }
            })
          }
        })]
      })
    }
    var nr = Bt(5045),
      Ur = Bt(3929);
    const Mr = {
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

    function ir(tt) {
      let {
        get: {
          kind: rt,
          pack: Bt
        }
      } = tt;
      const {
        t: kt
      } = (0, Ut.B)();
      return (0, At.jsxs)(Xt.O, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, nr.f)(Bt, "triedOnGet")
        },
        children: [(0, At.jsx)(bt.b, {
          name: "store"
        }), "characters" === rt ? kt("homePage:getPack", {
          name: (0, Ur.h)(Bt)
        }) : kt(Mr[rt])]
      })
    }
    var Wr = Bt(4752);

    function fr(tt) {
      let {
        locked: rt,
        children: Bt
      } = tt;
      return rt ? (0, At.jsx)(Kr, {
        children: Bt
      }) : Bt
    }

    function Kr(tt) {
      var rt;
      let {
        children: Bt
      } = tt;
      const {
        t: kt
      } = (0, Ut.B)(), {
        userContext: St
      } = (0, Nt.e)(), gt = null !== (rt = St.dailyDrop) && void 0 !== rt && rt.hidden ? kt("dailyDrop:lockedFromHidden") : kt("dailyDrop:lockedFrom");
      return (0, At.jsx)(Nr.h, {
        tooltipInner: (0, At.jsx)(At.Fragment, {
          children: gt
        }),
        children: Bt
      })
    }
    var Zr = Bt(39334);
    const Xr = (0, kt.memo)((function(tt) {
      var rt, Bt, Lt, pt, st, Ct;
      let {
        sections: Vt,
        jump: Tt,
        onSectionShown: ut
      } = tt;
      const {
        t: lt
      } = (0, Ut.B)(), {
        userContext: ot,
        isUserContextUpdating: tr
      } = (0, Nt.e)(), kr = (0, St.e)(), {
        gameState: Sr
      } = (0, wt.j)(["gameState"]), Nr = (0, Zr.g)(ot), [Lr, dr] = (0, kt.useState)(null !== (rt = null === Nr || void 0 === Nr ? void 0 : Nr.triedOn) && void 0 !== rt ? rt : {}), [nr, Ur] = (0, kt.useState)(null !== (Bt = null === Nr || void 0 === Nr ? void 0 : Nr.colourIdx) && void 0 !== Bt ? Bt : {}), [Mr, Kr] = (0, kt.useState)(null !== (Lt = null === Nr || void 0 === Nr ? void 0 : Nr.clicked) && void 0 !== Lt ? Lt : null), {
        previewEmote: Xr,
        triggerEmote: Qr
      } = (0, Kt.h)(), wr = (0, kt.useRef)(Dt.s.reduce(((tt, rt) => (tt[rt] = (0, Wt.d)(rt), tt)), {})), hr = (0, kt.useRef)(!1), Or = (0, kt.useRef)(null), {
        listRef: jr,
        listProps: Pr,
        isSectionDrawn: cr,
        sectionRef: br,
        scrollTop: mr
      } = function(tt, rt, Bt) {
        let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Nt = (0, kt.useRef)(null),
          gt = (0, kt.useRef)(null !== St && void 0 !== St ? St : 0),
          Lt = (0, kt.useRef)(St),
          Yt = (0, kt.useRef)(new Map),
          Dt = (0, kt.useRef)(null),
          dt = (0, kt.useRef)(null),
          [xt, nt] = (0, kt.useState)(new Set);

        function Ut() {
          null !== dt.current && (cancelAnimationFrame(dt.current), dt.current = null)
        }

        function Mt(tt, rt, Bt) {
          let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const Lt = Nt.current,
            Yt = Lt.scrollTop,
            Dt = tt();
          Lt.scrollTop = Dt, gt.current = rt ? Dt : Lt.scrollTop;
          const xt = Lt.scrollTop === Yt ? kt + 1 : 0;
          if (St <= 1 || xt > 2 && (!rt || Math.abs(Lt.scrollTop - Dt) < 1)) return dt.current = null, void Bt();
          dt.current = requestAnimationFrame((() => {
            Mt(tt, rt, Bt, xt, St - 1)
          }))
        }

        function it() {
          if (null !== dt.current) return;
          const rt = Nt.current;
          gt.current = rt.scrollTop;
          const kt = rt.getBoundingClientRect().top,
            St = rt.scrollTop + rt.clientHeight >= rt.scrollHeight - 2;
          let Lt = tt[0];
          for (const Bt of tt) {
            const tt = Yt.current.get(Bt);
            tt && (St || tt.getBoundingClientRect().top <= kt + 48) && (Lt = Bt)
          }
          Lt !== Dt.current && (Dt.current = Lt, Bt(Lt))
        }
        return (0, kt.useEffect)((() => {
          if (Br) return;
          const tt = new Map;
          for (const [Bt, kt] of Yt.current) tt.set(kt, Bt);
          const rt = new IntersectionObserver((rt => {
            const Bt = rt.filter((tt => tt.isIntersecting));
            Bt.length > 0 && nt((rt => {
              const kt = new Set(rt);
              for (const St of Bt) kt.add(tt.get(St.target));
              return kt
            }))
          }), {
            root: Nt.current,
            rootMargin: "100% 0px"
          });
          for (const Bt of tt.keys()) rt.observe(Bt);
          return () => {
            rt.disconnect()
          }
        }), [tt]), (0, kt.useLayoutEffect)((() => {
          var kt;
          const St = Lt.current;
          if (Lt.current = null, null !== St) return Mt((() => St), !0, it), Ut;
          const gt = 0 === rt.seq ? tt[0] : tt.includes(rt.tab) ? rt.tab : null !== (kt = Dt.current) && void 0 !== kt ? kt : tt[0];
          Dt.current = gt, Bt(gt);
          const dt = Yt.current.get(rt.tab);
          if (0 !== rt.seq && dt) {
            const tt = Nt.current;
            Mt((() => tt.scrollTop + dt.getBoundingClientRect().top - tt.getBoundingClientRect().top), !1, (() => {}))
          }
          return Ut
        }), [rt]), {
          listRef: Nt,
          scrollTop: () => gt.current,
          listProps: {
            onScroll: it,
            onWheel: Ut,
            onTouchStart: Ut,
            onPointerDown: Ut,
            onKeyDown: Ut
          },
          isSectionDrawn: tt => Br || xt.has(tt),
          sectionRef: tt => rt => {
            rt ? Yt.current.set(tt, rt) : Yt.current.delete(tt)
          }
        }
      }(Vt, Tt, ut, null !== (pt = null === Nr || void 0 === Nr ? void 0 : Nr.scrollTop) && void 0 !== pt ? pt : null);
      (0, Zr.k)(ot, {
        triedOn: Lr,
        clicked: Mr,
        colourIdx: nr
      }, mr);
      const [yr, Fr] = (0, kt.useState)(!1), pr = (0, kt.useRef)(null), ar = (0, kt.useRef)(null);

      function sr() {
        null !== pr.current && (clearTimeout(pr.current), pr.current = null);
        const tt = ar.current;
        null !== tt && (ar.current = null, (0, vt.e)(ot, [
          ["emote", tt]
        ]))
      }

      function Cr(tt, rt, Bt) {
        var kt;
        wr.current = {
          ...wr.current,
          [tt]: rt
        }, kr(), Bt && (0, vt.e)(ot, [
          [tt, rt]
        ]);
        const St = (0, Mt.g)(rt),
          Nt = Gt(tt, rt);
        St && null !== Nt && Ur((tt => ({
          ...tt,
          [Nt]: parseInt(St[1])
        }))), null !== (kt = Or.current) && void 0 !== kt && kt.isReady() && Or.current.updateCosmetic(tt, rt)
      }

      function Vr(tt) {
        dr((rt => {
          const Bt = {
            ...rt
          };
          return delete Bt[tt], Bt
        }))
      }

      function Tr(tt) {
        Object.keys(Lr).length > 0 && dr({});
        const rt = (0, It.h)(tt, wr.current, ur, Ar);
        for (const [Bt, kt] of rt) Cr(Bt, kt, !1);
        rt.length > 0 && (0, vt.e)(ot, rt)
      }(0, Zt.c)("cosmeticsUpdated", (tt => {
        let rt = !1;
        for (const {
            local: Bt,
            UB: kt,
            iB: St
          }
          of tt) {
          if (!Bt) return;
          rt = !0, hr.current || Cr(kt, St, !1), kr()
        }
        rt && (hr.current = !0)
      })), (0, kt.useEffect)((() => {
        if (!tr) {
          for (const [tt, rt] of Object.entries(ot.getPlayerCosmetics())) Cr(tt, rt, !1);
          kr()
        }
      }), [tr]), (0, kt.useEffect)((() => () => {
        sr()
      }), []);
      const ur = ot.getOwnedCosmeticPacks(),
        Jr = (0, Wr.c)(ot.dailyDrop, ur),
        Ar = (tt, rt) => (0, Wr.g)(Jr, tt, rt),
        qr = (0, mt.usePurchasesAllowed)(),
        zr = (0, kt.useMemo)((() => {
          const tt = new Map;
          for (const rt of Vt) "characters" !== rt && tt.set(rt, rr(rt, ur, qr, nr));
          return tt
        }), [Vt, ur, qr, nr]),
        lr = ot.getPlayerRanks(),
        or = ot === gt.NULL_USER_CONTEXT ? "" : ot.getPlayerName(),
        er = null !== (st = null !== (Ct = Lr.nameColour) && void 0 !== Ct ? Ct : ot.getPlayerCosmetics().nameColour) && void 0 !== st ? st : dt.c,
        Hr = (0, kt.useMemo)((() => ({
          name: or,
          ranks: lr,
          nameColour: er
        })), [or, lr, er]),
        vr = Object.entries(it.c).filter((tt => {
          let [rt, Bt] = tt;
          const kt = Ot.c[Bt.cosmeticPack],
            St = (0, jt.G)(Bt.cosmetics, ur) || (0, It.J)(Bt.cosmetics, ur),
            Nt = void 0 !== (0, It.e)(rt);
          return !!(kt.clientSelectable || Nt || St) && !((kt.purchasable || Nt) && !St && !qr)
        })),
        Ir = "piece" === (null === Mr || void 0 === Mr ? void 0 : Mr.kind) ? Mr : null,
        Gr = null !== Ir && Lr[Ir.UB] === Ir.iB,
        Rr = null !== Ir && !Gr && wr.current[Ir.UB] === Ir.iB,
        Er = null === Ir ? null : function(tt, rt, Bt) {
          return Et(tt, rt, Rt(tt, Bt))
        }(Ir.UB, Ir.iB, ur),
        tB = (Gr || Rr) && null !== Er ? Ir : null,
        rB = qr && null !== Mr ? (0, It.f)(Mr, ur) : null;

      function BB(tt, rt) {
        let {
          UB: Bt,
          iB: kt
        } = tt;
        const St = `${Bt}_${(0,Mt.g)(kt)[0]}_${rt}`;
        Ur((tt => ({
          ...tt,
          [Gt(Bt, kt)]: rt
        }))), Kr({
          kind: "piece",
          UB: Bt,
          iB: St
        }), ((tt, rt) => (0, It.x)(tt, rt, ur) || Ar(tt, rt))(Bt, St) ? dr((tt => ({
          ...tt,
          [Bt]: St
        }))) : (Lr[Bt] && Vr(Bt), Cr(Bt, St, !0))
      }

      function kB(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kt = rt === wr.current[tt],
          St = Lr[tt] === rt,
          Nt = (0, It.x)(tt, rt, ur),
          gt = !Nt && (0, Wr.g)(Jr, tt, rt),
          Lt = Nt || gt,
          Dt = Lt || kt ? [] : function(tt, rt, Bt) {
            if ("cape" === tt) {
              const {
                needsSuperRankPerks: tt,
                rank: kt
              } = dt.g[rt];
              return [...tt && !(0, xt.b)(Bt) ? [xt.p.rank] : [], ...void 0 === kt || Bt.includes(kt) ? [] : [kt]]
            }
            return "nameColour" !== tt || (0, zt._c)(Bt, rt) ? [] : [xt.p.rank]
          }(tt, rt, lr),
          nt = 0 === Dt.length;
        return (0, At.jsx)(fr, {
          locked: gt,
          children: (0, At.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Yt()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: kt && !St,
              TryingOnCharCustomPartWrapper: St,
              DisabledCharCustomPartWrapper: !nt,
              CharCustomPartWrapperProfileEffect: "profileEffect" === tt
            }),
            onClick: () => {
              if (!nt) return Bt = {
                UB: tt,
                iB: rt,
                missingRanks: Dt,
                playerRanks: lr,
                canBuy: qr
              }, void Jt.NotificationProvider.showCustomPopup({
                body: tt => (0, At.jsx)(Ht, {
                  ...Bt,
                  closePopup: tt
                }),
                disableExitButton: !0
              });
              var Bt;
              if (Kr({
                  kind: "piece",
                  UB: tt,
                  iB: rt
                }), Lt) dr((Bt => {
                if (Bt[tt] === rt) {
                  const rt = {
                    ...Bt
                  };
                  return delete rt[tt], rt
                }
                return {
                  ...Bt,
                  [tt]: rt
                }
              }));
              else {
                var kt;
                if (Lr[tt] && Vr(tt), rt === wr.current[tt]) return;
                (yr || null !== (kt = Or.current) && void 0 !== kt && kt.isReady()) && Cr(tt, rt, !0)
              }
            },
            children: ["profileEffect" === tt && (0, At.jsx)(Pt.d, {
              profileEffect: rt,
              name: ot.getPlayerName(),
              cosmetics: ot.getPlayerCosmetics()
            }), "profileEffect" !== tt && (0, At.jsx)(yt.b, {
              UB: tt,
              iB: rt
            }), Lt && (0, At.jsx)(bt.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Bt && (0, At.jsx)(bt.b, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, rt)
      }

      function SB() {
        return (0, At.jsxs)(At.Fragment, {
          children: [!1, (0, At.jsx)(qt, {
            wornOutfit: (0, ft.n)(wr.current),
            onApply: tt => {
              Tr(tt)
            }
          }), (0, At.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: vr.map((tt => {
              let [rt, Bt] = tt;
              const {
                cosmetics: kt
              } = Bt, St = (0, it.d)(Bt), Nt = (0, It.B)(kt, ur), gt = !Nt && function(tt, rt) {
                return Object.entries(rt).some((rt => {
                  let [Bt, kt] = rt;
                  return (0, Wr.g)(tt, Bt, kt)
                }))
              }(Jr, kt), Lt = Nt || gt, Dt = (0, ft.f)(St, Lr), dt = !Dt && (0, ft.f)(kt, wr.current);
              return (0, At.jsx)(fr, {
                locked: gt,
                children: (0, At.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Yt()("CharacterPresetCard", {
                    CharacterPresetCardActive: dt,
                    CharacterPresetCardTryingOn: Dt
                  }),
                  onClick: () => {
                    Kr({
                      kind: "characters",
                      setName: rt
                    }), Lt && !(0, It.J)(kt, ur) ? function(tt) {
                      (0, ft.f)(tt, Lr) ? dr({}): dr({
                        ...tt
                      })
                    }(St) : Tr(St)
                  },
                  children: [(0, At.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,ct.e)(rt)})`
                    }
                  }), Lt && (0, At.jsx)(bt.b, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, rt)
            }))
          }), vr.map((tt => {
            let [rt, {
              cosmetics: Bt
            }] = tt;
            return (0, It.J)(Bt, ur) && (0, At.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, It.d)(Bt).map((tt => {
                let [rt, Bt] = tt;
                return kB(rt, Bt)
              }))
            }, rt)
          }))]
        })
      }

      function NB(tt) {
        return (0, At.jsxs)(At.Fragment, {
          children: [("cape" === tt || "nameColour" === tt) && !(0, xt.b)(lr) && (0, At.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, At.jsx)(Qt.j, {}), lt((0, Qt.u)(Date.now()).unlockWithKey), qr && (0, At.jsx)(Xt.l, {
              onClick: () => {
                et()
              },
              children: lt("general:getItNow")
            })]
          }), "characters" === tt && SB(), "emote" === tt && (0, At.jsx)(gr, {
            emotes: zr.get("emote"),
            equippedEmoteIds: (0, It.n)(wr.current.emote, ur, Ar),
            ownedPacks: ur,
            onUpdateLoadout: tt => {
              const rt = (0, Wt.l)(tt);
              var Bt;
              wr.current = {
                ...wr.current,
                emote: rt
              }, ot.setPlayerCosmetics("emote", rt), kr(), Bt = rt, ar.current = Bt, null !== pr.current && clearTimeout(pr.current), pr.current = setTimeout(sr, 350)
            },
            onEmoteSelected: tt => {
              Qr(tt), Kr({
                kind: "piece",
                UB: "emote",
                iB: tt
              })
            },
            onEquipPreviewSkin: () => {
              ! function(tt, rt) {
                for (const Bt of Dt.s)(0, it.f)(Bt) && tt(Bt, "skin" === Bt ? "skin_preview" : `${Bt}_none`, !1);
                rt()
              }(Cr, kr)
            }
          }), "characters" !== tt && "emote" !== tt && (rt = tt, (0, At.jsxs)(At.Fragment, {
            children: [!1, (0, At.jsx)("div", {
              className: Yt()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === rt
              }),
              children: zr.get(rt).map((tt => {
                let {
                  iB: Bt,
                  hasColours: kt
                } = tt;
                return kB(rt, Bt, kt)
              }))
            })]
          }))]
        });
        var rt
      }
      return (0, At.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, At.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, At.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [yr && (0, At.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, At.jsx)(Ft.c, {
                cosmetics: {
                  ...wr.current,
                  ...Lr
                }
              })
            }), !yr && (0, At.jsx)(ht.CharacterPreview, {
              ref: Or,
              forcedCosmetics: Lr,
              Gd: Xr.id,
              emotePlaySeq: Xr.seq,
              nametag: Hr,
              KB: !0,
              loadingOutfit: ot.getPlayerCosmetics(),
              onReady: () => {
                for (const tt of Dt.s) Cr(tt, wr.current[tt], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                Fr(!0)
              }
            }), null !== tB && (0, At.jsx)(Yr, {
              UB: tB.UB,
              iB: tB.iB,
              colourGroup: Er,
              onPickColour: tt => {
                BB(tB, tt)
              }
            }), null !== rB && (0, At.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, At.jsx)(ir, {
                get: rB
              })
            })]
          }), (0, At.jsx)("div", {
            ref: jr,
            className: "CharCustomisPartSelectorWrapper",
            ...Pr,
            children: Vt.map((tt => {
              const rt = (0, Dr.c)(tt, wr.current);
              return (0, At.jsxs)("section", {
                ref: br(tt),
                className: Yt()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !cr(tt)
                }),
                children: [(0, At.jsxs)("h3", {
                  className: Yt()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== rt
                  }),
                  children: [(0, At.jsx)(bt.b, {
                    name: nt.K[tt]
                  }), lt(nt.M[tt]), null !== rt && (0, At.jsx)(xr, {
                    name: rt
                  })]
                }), cr(tt) && NB(tt)]
              }, tt)
            }))
          })]
        })
      })
    }))
  },
  39033: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      h: () => gt
    });
    var kt = Bt(2571),
      St = Bt(1960);
    const Nt = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(tt, rt) {
        tt !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = tt;
        for (const [kt, St] of rt) this.pending.set(kt, St);
        if (null !== this.timer) return;
        const Bt = this.lastSentAt + 1100 - Date.now();
        Bt <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Bt), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(tt) {
        const rt = Array.from(this.pending, (tt => {
          let [rt, Bt] = tt;
          return {
            UB: rt,
            iB: Bt
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Bt = ++this.sends;
        for (const {
            UB: St
          }
          of rt) this.latestSend.set(St, Bt);
        const kt = tt => {
            for (const {
                UB: kt
              }
              of rt) this.latestSend.get(kt) === Bt && (tt ? this.unsaved.delete(kt) : this.unsaved.set(kt, Bt))
          },
          Nt = this.heldWaiters;
        this.heldWaiters = [];
        const gt = St.e.updateCosmetics(tt, rt).then((() => (kt(!0), !0)), (tt => (console.error("Failed to update cosmetics", tt), kt(!1), !1))),
          Lt = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Lt, gt]).then((tt => {
          let [rt, Bt] = tt;
          return this.sendsInFlight--, rt && Bt
        })), this.inFlight.then((tt => {
          for (const rt of Nt) rt(tt)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(tt) {
        return [...this.unsaved.values()].some((rt => rt > tt))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((tt => {
          this.heldWaiters.push(tt)
        }))
      }
    };

    function gt() {
      const tt = Nt.sendCount;
      return {
        whenSaved: async () => {
          const rt = await Nt.whenSaved();
          return Nt.failedSince(tt) ? "failed" : rt ? "saved" : "unsaved"
        }
      }
    }

    function Lt(tt, rt) {
      for (const [Bt, kt] of rt) tt.setPlayerCosmetics(Bt, kt);
      if (null === kt.gameBridge.latest("connectedGame").websocketUrl) Nt.save(tt, rt);
      else
        for (const [Bt, St] of rt) kt.gameBridge.send("updateMyCosmetic", {
          UB: Bt,
          iB: St
        })
    }
  },
  39334: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      g: () => it,
      k: () => Wt
    });
    var kt = Bt(69),
      St = Bt(471),
      Nt = Bt(13),
      gt = Bt(1326),
      Lt = Bt(4747),
      Yt = Bt(4752),
      Dt = Bt(19);
    let dt = null;

    function xt() {
      dt = null
    }

    function nt(tt) {
      const rt = tt.getOwnedCosmeticPacks(),
        Bt = (0, Yt.c)(tt.dailyDrop, rt);
      return (tt, kt) => (0, Lt.x)(tt, kt, rt) || (0, Yt.g)(Bt, tt, kt)
    }

    function Ut(tt, rt) {
      const Bt = {};
      for (const kt of Object.keys(tt)) {
        const St = tt[kt];
        void 0 !== St && rt(kt, St) && (Bt[kt] = St)
      }
      return Bt
    }

    function Mt(tt, rt) {
      return null === dt || (0, gt.D)(tt) !== St.j.CUSTOMISATION || dt.account !== rt ? null : dt
    }

    function it(tt) {
      (0, kt.useEffect)((() => {
        xt()
      }), []);
      const [rt] = (0, kt.useState)((() => {
        const rt = Mt(Nt.e.get("menuStack"), tt.whamm);
        if (null === rt) return null;
        const Bt = function(tt, rt, Bt, kt, St) {
          const Nt = {},
            gt = {};
          let Lt = !1,
            Yt = !1;
          for (const dt of Object.keys(tt)) {
            const Dt = tt[dt];
            if (void 0 === Dt || Bt[dt] !== kt[dt]) continue;
            const xt = St(dt, Dt);
            rt[dt] !== Dt || xt ? (Nt[dt] = Dt, gt[dt] = xt, Lt ||= xt) : Yt = !0
          }
          if (!Lt) return {};
          if (!Yt) return Nt;
          const Dt = {};
          for (const dt of Object.keys(Nt)) gt[dt] && (Dt[dt] = Nt[dt]);
          return Dt
        }(rt.triedOn, rt.lockedThen, rt.worn, tt.getPlayerCosmetics(), nt(tt));
        return {
          ...rt,
          triedOn: Bt
        }
      }));
      return rt
    }

    function Wt(tt, rt, Bt) {
      const Lt = (0, kt.useRef)({
        userContext: tt,
        state: rt,
        scrollTop: Bt
      });
      Lt.current = {
        userContext: tt,
        state: rt,
        scrollTop: Bt
      }, (0, kt.useEffect)((() => () => {
        const tt = Lt.current;
        ! function(tt, rt) {
          const Bt = (0, gt.j)(tt, St.j.CUSTOMISATION) && (0, gt.D)(tt) !== St.j.CUSTOMISATION;
          dt = Bt ? rt : null
        }(Nt.e.get("menuStack"), function(tt, rt, Bt, kt) {
          return {
            ...rt,
            account: tt.whamm,
            scrollTop: Bt,
            worn: {
              ...tt.getPlayerCosmetics()
            },
            lockedThen: Ut(rt.triedOn, kt)
          }
        }(tt.userContext, tt.state, tt.scrollTop(), nt(tt.userContext)))
      }), [])
    }
    Dt.g.subscribe("appManagerUpdated|menuStack", (tt => {
      ! function(tt) {
        null === dt || (0, gt.j)(tt, St.j.CUSTOMISATION) || (dt = null)
      }(tt)
    }))
  },
  39409: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      g: () => Yt,
      j: () => Lt
    });
    var kt = Bt(147);
    const St = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Nt = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gt = St;
    new Map, new Map, new Map;

    function Lt(tt) {
      var rt;
      return null !== (rt = (0, kt.c)(Nt, tt)) && void 0 !== rt ? rt : null
    }

    function Yt(tt) {
      var rt;
      return null !== (rt = (0, kt.c)(gt, tt)) && void 0 !== rt ? rt : null
    }

    function Dt(tt, rt) {
      const Bt = tt[rt];
      return void 0 === Bt || null === ("pet" === rt ? Lt(Bt) : Yt(Bt)) ? null : Bt
    }
  },
  45338: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => gt
    });
    var kt = Bt(147),
      St = Bt(39409);

    function Nt(tt, rt) {
      return "pet" === tt || "aura" === tt ? (0, St.e)(rt, tt) : null
    }

    function gt(tt, rt) {
      var Bt, Nt, gt;
      return null !== (Bt = null !== (Nt = (0, kt.c)(tt, rt)) && void 0 !== Nt ? Nt : null === (gt = (0, St.g)(rt)) || void 0 === gt ? void 0 : gt.ownInFirstPerson) && void 0 !== Bt && Bt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);