export const id = 105;
export const ids = [105, 281, 282];
export const modules = {
  39276: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      d: () => ZF,
      f: () => pF,
      j: () => UF
    });
    var EF = yF(439),
      VF = yF(39278);

    function UF(FF) {
      return Object.entries(FF).sort(((FF, LF) => LF[1] - FF[1]))
    }

    function ZF(FF, LF) {
      var yF, EF;
      return null !== (yF = null === LF || void 0 === LF || null === (EF = LF[FF]) || void 0 === EF ? void 0 : EF.icon) && void 0 !== yF ? yF : `${FF} Enchantment`
    }

    function pF(FF, LF) {
      var yF;
      return `${FF}\xa0${null!==(yF=(0,EF.B)(LF))&&void 0!==yF?yF:LF}`
    }

    function uF(FF, LF, yF) {
      const uF = UF(LF),
        HF = (0, EF.kb)(FF);
      HF.push(FF ? "\n\n" : "\n");
      for (const [EF, VF] of uF) HF.push({
        icon: ZF(EF, yF),
        style: {
          fontSize: "1.5rem"
        }
      }), HF.push({
        str: `${pF(EF,VF)}\n`
      });
      HF.push({
        str: "\n"
      });
      for (const [EF, UF] of uF) {
        var NF, rF;
        const FF = ZF(EF, yF),
          LF = null !== (NF = null === yF || void 0 === yF || null === (rF = yF[EF]) || void 0 === rF ? void 0 : rF.description) && void 0 !== NF ? NF : (0, VF.h)(EF);
        HF.push({
          icon: FF,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), HF.push({
          str: LF,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), HF.push({
          str: "\n"
        })
      }
      return HF
    }
  },
  39350: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => vF,
      b: () => GF,
      e: () => rF,
      i: () => AF,
      l: () => NF,
      o: () => bF,
      r: () => JF,
      v: () => CF,
      x: () => eF
    });
    var EF = yF(691),
      VF = yF(727),
      UF = yF(3302),
      ZF = yF(4955),
      pF = yF(39353),
      uF = yF(6440);
    const HF = 420,
      NF = 200,
      rF = .146,
      AF = 16;

    function CF(FF, LF) {
      const yF = (FF - 2 * AF) / uF.b,
        EF = Math.floor(Math.min(LF, HF, yF));
      return EF >= NF ? EF : 0
    }

    function JF(FF, LF) {
      const yF = FF.slice(-EF.b.length),
        VF = new Uint32Array(EF.b.length);
      for (let ZF = 0; ZF < EF.b.length; ZF++) {
        var UF;
        const FF = null !== (UF = yF[ZF]) && void 0 !== UF ? UF : null,
          EF = null === FF ? void 0 : LF(FF.name);
        void 0 !== EF && (VF[ZF] = EF | QF(FF) << 16)
      }
      return VF
    }
    const GF = 15;

    function eF(FF, LF, yF) {
      return yF || !FF && !LF ? "still" : FF && LF ? "glint_animated" : FF ? "glint" : "animated"
    }

    function bF(FF) {
      return FF.some((FF => FF >>> 16 > 0))
    }

    function vF(FF) {
      const LF = void 0 !== FF.pet && null !== (0, pF.i)(FF.pet),
        yF = void 0 !== FF.aura && null !== (0, pF.f)(FF.aura);
      return !(!LF && !yF) || VF.r.some((LF => {
        var yF, EF;
        const VF = FF[LF],
          pF = void 0 === VF || null === (yF = (0, UF.g)(LF, VF)) || void 0 === yF ? void 0 : yF.attachments;
        return null !== (EF = null === pF || void 0 === pF ? void 0 : pF.some((FF => {
          var LF;
          return void 0 !== FF.animation || void 0 !== (0, ZF.b)(null !== (LF = FF.texture) && void 0 !== LF ? LF : FF.modelGlb)
        }))) && void 0 !== EF && EF
      }))
    }

    function QF(FF) {
      var LF, yF;
      const EF = null === FF || void 0 === FF || null === (LF = FF.attributes) || void 0 === LF || null === (yF = LF.customAttributes) || void 0 === yF ? void 0 : yF.enchantmentTier,
        VF = "string" === typeof EF ? /^Tier ([1-5])$/.exec(EF) : null;
      return null === VF ? 0 : Number(VF[1])
    }
  },
  39287: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF,
      e: () => wF,
      f: () => QF,
      j: () => NF,
      k: () => MF,
      n: () => CF,
      q: () => GF,
      u: () => vF,
      v: () => rF,
      y: () => JF
    });
    var EF = yF(691),
      VF = yF(430),
      UF = yF(698),
      ZF = yF(439),
      pF = yF(3877),
      uF = yF(39290),
      HF = yF(39276);

    function NF(FF, LF) {
      var yF;
      let {
        player: EF,
        chestOrCreative: VF
      } = FF;
      var UF;
      return LF < EF.length ? null !== (UF = EF[LF]) && void 0 !== UF ? UF : null : null !== (yF = VF[LF - EF.length]) && void 0 !== yF ? yF : null
    }

    function rF(FF, LF) {
      var yF, VF;
      const UF = FF.player.length;
      if (LF >= UF || !FF.chest) return [0, UF - EF.b.length];
      const [ZF, pF] = null !== (yF = null === (VF = (0, uF.d)(FF.chest.type)) || void 0 === VF ? void 0 : VF.quickMoveRange) && void 0 !== yF ? yF : [0, FF.chest.numSlots];
      return [UF + ZF, UF + pF]
    }

    function AF(FF) {
      var LF;
      return null !== (LF = FF.amount) && void 0 !== LF ? LF : 0
    }

    function CF(FF) {
      return 0 === FF.button || void 0 === FF.button
    }

    function JF(FF) {
      return !!FF.shiftKey
    }

    function GF(FF) {
      return "touches" in FF || "touch" === FF.pointerType || "pen" === FF.pointerType
    }
    const eF = new Set,
      bF = 50;

    function vF(FF, LF) {
      var yF;
      const EF = null === (yF = FF[LF]) || void 0 === yF ? void 0 : yF.displayName;
      return (0, UF.J)(EF) ? "string" !== typeof LF ? "" : (!eF.has(LF) && eF.size < bF && (eF.add(LF), console.warn(`No item called "${LF}", so its hover shows the name as given`)), LF) : EF
    }

    function QF(FF, LF, yF) {
      var EF, uF, NF, rF, AF, CF, JF, GF, eF, bF, QF, MF, wF, aF;
      const RF = FF.attributes,
        qF = null !== (EF = null === (uF = LF[FF.name]) || void 0 === uF ? void 0 : uF.rootName) && void 0 !== EF ? EF : FF.name,
        gF = null !== (NF = null !== (rF = RF.customDisplayName) && void 0 !== rF ? rF : null === (AF = LF[FF.name]) || void 0 === AF ? void 0 : AF.displayName) && void 0 !== NF ? NF : vF(LF, qF);
      let fF = gF;
      const tF = null === (CF = RF.customAttributes) || void 0 === CF ? void 0 : CF.enchantmentTier;
      tF && (fF = (0, ZF.kb)(gF, {
        colour: ZF.fb[tF]
      }));
      const XF = null !== (JF = null !== (GF = null !== (eF = function(FF, LF) {
        var yF;
        if (void 0 === FF || null !== (yF = LF.customAttributes) && void 0 !== yF && yF.author) return FF;
        const EF = (0, VF.Bc)(FF);
        return EF.every((FF => "string" === typeof FF)) ? FF : EF.map((FF => "string" === typeof FF ? FF : {
          icon: FF.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(RF.customDescription, RF)) && void 0 !== eF ? eF : null === (bF = LF[FF.name]) || void 0 === bF ? void 0 : bF.description) && void 0 !== GF ? GF : null === (QF = LF[qF]) || void 0 === QF ? void 0 : QF.description) && void 0 !== JF ? JF : "";
      let kF = XF;
      if (null !== (MF = RF.customAttributes) && void 0 !== MF && MF.enchantments) kF = (0, HF.b)(XF, RF.customAttributes.enchantments, RF.customAttributes.enchantmentData);
      else if (yF[qF]) kF = (0, ZF.kb)(XF), kF.push({
        str: "\n"
      }), kF.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (wF = RF.customAttributes) && void 0 !== wF && wF.mobSettings) {
        var PF, nF;
        const FF = RF.customAttributes.mobSettings;
        var IF, DF;
        if (kF = [], (0, UF.J)(RF.customAttributes.health) || (kF.push({
            str: "\n"
          }), kF.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), kF.push({
            str: " "
          }), kF.push({
            str: RF.customAttributes.health.toString()
          }), (0, UF.J)(FF.maxHealth) || (kF.push({
            str: "/"
          }), kF.push({
            str: FF.maxHealth.toString()
          }))), !(0, UF.J)(FF.attackDamage) && FF.attackDamage > 0 && (kF.push({
            str: "\n"
          }), kF.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), kF.push({
            str: " "
          }), kF.push({
            str: FF.attackDamage.toString()
          })), !(0, UF.J)(FF.secondaryAttackDamage) && FF.secondaryAttackDamage > 0 && (kF.push({
            str: "\n"
          }), kF.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), kF.push({
            str: " "
          }), kF.push({
            str: FF.secondaryAttackDamage.toString()
          })), (0, UF.J)(FF.baseRunningSpeed) || (kF.push({
            str: "\n"
          }), kF.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), kF.push({
            str: " "
          }), kF.push({
            str: FF.baseRunningSpeed.toFixed(2)
          })), "Saddled" === FF.metaInfo) kF.push({
          str: "\n"
        }), kF.push({
          str: {
            translationKey: "general:has"
          }
        }), kF.push({
          str: " "
        }), kF.push({
          icon: null !== (IF = null === (DF = FF.tameInfo) || void 0 === DF ? void 0 : DF.saddleItemName) && void 0 !== IF ? IF : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (kF.push({
            str: "\n"
          }), kF.push({
            str: "\n"
          }), FF.petInfo && null !== (PF = FF.tameInfo) && void 0 !== PF && PF.supportsFriendship) {
          const LF = pF.b.getIconsFromFriendshipPoints(FF.petInfo.friendshipPoints);
          for (const FF of LF) kF.push({
            icon: FF,
            style: {
              fontSize: "1.5em"
            }
          });
          kF.push({
            str: "\n"
          });
          const yF = pF.b.getMobHungerLevel(FF.petInfo.lastFedAt);
          for (const FF of pF.b.hungerLevelIcons[yF]) kF.push({
            icon: FF,
            style: {
              fontSize: "1.5em"
            }
          });
          kF.push({
            str: " "
          }), kF.push({
            str: pF.b.hungerLevelTranslations[yF],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (FF.tameInfo && null !== (nF = FF.tameInfo) && void 0 !== nF && nF.supportsFriendship) {
          var WF, KF;
          let LF = null !== (WF = FF.tameInfo.likedFoods) && void 0 !== WF ? WF : [];
          kF.push({
            str: "\n"
          }), kF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pF.b.feedTextColours[pF.b.MobFoodType.Superliked]
            }
          }), kF.push({
            str: " "
          }), null !== (KF = FF.petInfo) && void 0 !== KF && KF.superlikedFoodKnown ? (kF.push({
            icon: FF.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), LF = LF.filter((LF => LF !== FF.petInfo.superlikedFood))) : kF.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), kF.push({
            str: "\n"
          }), kF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pF.b.feedTextColours[pF.b.MobFoodType.Liked]
            }
          }), kF.push({
            str: " "
          });
          for (const FF of LF) kF.push({
            icon: FF,
            style: {
              fontSize: "1.5em"
            }
          });
          kF.push({
            str: "\n"
          }), kF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pF.b.feedTextColours[pF.b.MobFoodType.Neutral]
            }
          }), kF.push({
            str: " "
          });
          for (const yF of null !== (cF = FF.tameInfo.neutralFoods) && void 0 !== cF ? cF : []) {
            var cF;
            kF.push({
              icon: yF,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          kF.push({
            str: "\n"
          }), kF.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: pF.b.feedTextColours[pF.b.MobFoodType.Disliked]
            }
          }), kF.push({
            str: " "
          });
          for (const yF of null !== (mF = FF.tameInfo.dislikedFoods) && void 0 !== mF ? mF : []) {
            var mF;
            kF.push({
              icon: yF,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        kF.length > 0 ? (kF.shift(), kF.unshift(...(0, ZF.kb)(XF))) : kF = (0, ZF.kb)(XF)
      }
      return {
        name: fF,
        desc: kF,
        fontStyle: null !== (aF = RF.customAttributes) && void 0 !== aF && aF.author ? "italic" : "normal"
      }
    }

    function MF(FF, LF, yF, EF) {
      const VF = NF(FF, yF),
        UF = NF(FF, EF);
      if (!VF) return !1;
      const ZF = LF[VF.name].armourReduction,
        pF = LF[UF.name].armourReduction;
      if (pF === ZF) {
        var uF, HF, rF, AF;
        const FF = null !== (uF = null === (HF = VF.attributes.customAttributes) || void 0 === HF ? void 0 : HF.enchantmentTier) && void 0 !== uF ? uF : "Tier 0",
          LF = null !== (rF = null === (AF = UF.attributes.customAttributes) || void 0 === AF ? void 0 : AF.enchantmentTier) && void 0 !== rF ? rF : "Tier 0";
        return parseInt(FF.replace("Tier ", "")) >= parseInt(LF.replace("Tier ", ""))
      }
      return ZF > pF
    }

    function wF(FF) {
      let LF;
      if ("number" === typeof FF) {
        const yF = document.querySelector(`[data-inven-idx="${FF}"]`);
        if (!yF) return null;
        LF = yF.getBoundingClientRect()
      } else LF = FF.getBoundingClientRect();
      return {
        x: LF.left + LF.width / 2,
        y: LF.top + LF.height / 2
      }
    }
  },
  39152: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => CF,
      f: () => JF,
      g: () => GF
    });
    var EF = yF(1546),
      VF = yF(70),
      UF = yF(39160),
      ZF = yF(1750),
      pF = yF(6983),
      uF = yF(4158),
      HF = yF(104),
      NF = yF(2687),
      rF = yF(1945),
      AF = yF(1343);

    function CF(FF) {
      let {
        show: LF,
        onClose: yF
      } = FF;
      const {
        requestedGameNameWithVariation: VF,
        lobbyName: UF,
        shownLobbyName: ZF
      } = (0, NF.i)("connectedGame"), CF = (0, uF.b)(VF, UF, !1);
      return HF.featureFlags.canUseInviteLinks && (0, AF.jsx)(pF.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: LF,
        close: yF,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, AF.jsxs)(EF.d, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, AF.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, AF.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, AF.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === CF ? (0, AF.jsx)(rF.c, {}) : CF, (0, AF.jsx)("br", {}), "Lobby Name: ", ZF, (0, AF.jsx)("br", {}), (0, AF.jsx)("br", {}), (0, AF.jsx)("br", {}), (0, AF.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, AF.jsx)(JF, {})]
        })
      })
    }

    function JF() {
      var FF;
      const LF = null !== (FF = GF(HF.featureFlags.canUseInviteLinks)) && void 0 !== FF ? FF : "Loading Link...";
      return HF.featureFlags.canUseInviteLinks && (0, AF.jsx)(UF.c, {
        text: LF
      })
    }

    function GF(FF) {
      const [LF, yF] = (0, VF.useState)(null);
      return (0, VF.useEffect)((() => {
        if (!FF) return;
        let LF = !0;
        return (0, ZF.C)().then((FF => {
          LF && yF(FF)
        })).catch((FF => {
          console.error("Failed to get invite link:", FF)
        })), () => {
          LF = !1
        }
      }), [FF]), LF
    }
  },
  39078: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => bF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(87),
      pF = yF(39083),
      uF = yF(39066),
      HF = yF(10395),
      NF = yF(5245),
      rF = yF(5022),
      AF = yF(1368),
      CF = yF(39091),
      JF = yF(1078),
      GF = yF(5255),
      eF = yF(1343);

    function bF(FF) {
      let {
        tabs: LF,
        value: yF,
        onChange: EF,
        ariaLabel: bF,
        reselectable: vF,
        rowRef: QF,
        swipeable: MF = !1,
        dropdown: wF = !1
      } = FF;
      const aF = (0, UF.useRef)(null),
        RF = null !== QF && void 0 !== QF ? QF : aF,
        {
          tabs: qF,
          body: gF,
          pageTabs: fF
        } = (0, UF.useContext)(uF.g);
      (0, HF.f)(gF, MF && null !== qF, (FF => {
        const VF = LF.findIndex((FF => FF.value === yF)),
          UF = LF[VF + FF];
        void 0 !== UF && EF(UF.value)
      }));
      const tF = (0, JF.l)(AF.u),
        XF = LF.length > 1 && (tF || wF || fF),
        kF = fF && LF.length < 2;
      if ((0, CF.d)(RF, {
          attached: null !== qF && !kF
        }), (0, UF.useLayoutEffect)((() => {
          const FF = RF.current,
            LF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".SegmentedToggleOptionSelected");
          FF && LF && (0, GF.d)(FF, LF, "x")
        }), [yF, qF, RF, XF]), null === qF || kF) return null;
      const PF = LF.map((FF => ({
        value: FF.value,
        label: (0, eF.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": FF.value,
          children: [(0, eF.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, eF.jsx)(pF.c, {
              icon: FF.icon
            })
          }), (0, eF.jsx)("span", {
            className: "MenuBarTabLabel",
            children: FF.label
          })]
        }),
        ariaLabel: FF.label
      })));
      return (0, ZF.createPortal)((0, eF.jsxs)("div", {
        ref: RF,
        className: VF()({
          MenuBarTabsDropdown: XF,
          MenuBarTabs: !XF
        }),
        children: [XF && (0, eF.jsx)(NF.b, {
          options: PF,
          value: yF,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: FF => {
            EF(FF.value)
          }
        }), !XF && (0, eF.jsx)(rF.b, {
          options: PF,
          value: yF,
          padTabs: "2",
          ariaLabel: bF,
          reselectable: vF,
          onChange: EF
        })]
      }), qF)
    }
  },
  39073: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => JF,
      g: () => GF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(39066),
      pF = yF(39078),
      uF = yF(39100),
      HF = yF(39102),
      NF = yF(1368),
      rF = yF(1078),
      AF = yF(5255),
      CF = yF(1343);
    const JF = (0, UF.forwardRef)((function(FF, LF) {
      let {
        className: yF,
        bleed: EF = !1,
        clearFoot: UF = !1,
        ...ZF
      } = FF;
      return (0, CF.jsx)("div", {
        ref: LF,
        className: VF()("FullScreenMenu", {
          FullScreenMenuBleed: EF,
          FullScreenMenuClearFoot: UF
        }, yF),
        ...ZF
      })
    }));

    function GF(FF) {
      let {
        tabs: LF,
        value: yF,
        onChange: EF,
        ariaLabel: JF,
        reselectable: GF = !1,
        swipeable: eF = !1,
        tabsRef: bF,
        tallTabs: vF = !1,
        children: QF
      } = FF;
      const MF = (0, rF.l)(NF.k),
        {
          pageTabs: wF
        } = (0, UF.useContext)(ZF.g);
      (0, ZF.i)(!MF && !wF);
      const aF = (0, UF.useRef)(null),
        RF = (0, UF.useCallback)((FF => {
          aF.current = FF, null === bF || void 0 === bF || bF(FF)
        }), [bF]);
      return (0, UF.useLayoutEffect)((() => {
        const FF = aF.current,
          LF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".ActiveMenuSideBarBodyTab");
        FF && LF && (0, AF.d)(FF, LF, "y")
      }), [yF, MF]), (0, CF.jsxs)("div", {
        className: VF()("TabbedMenu", {
          TabbedMenuTabsInBar: MF,
          TabbedMenuUnderBar: wF && !MF
        }),
        children: [MF && (0, CF.jsx)(pF.b, {
          tabs: LF,
          value: yF,
          onChange: EF,
          ariaLabel: JF,
          reselectable: GF,
          swipeable: eF,
          dropdown: !0
        }), !MF && (0, CF.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!wF && (0, CF.jsx)(uF.d, {
            place: "tabs"
          }), (0, CF.jsx)("div", {
            ref: RF,
            className: "TabbedMenuTabs",
            children: (0, CF.jsx)(HF.d, {
              items: LF.map((FF => ({
                id: FF.value,
                title: FF.label,
                icon: FF.icon,
                redDot: !1
              }))),
              selectedItemId: yF,
              ariaLabel: JF,
              onClick: FF => {
                (FF !== yF || GF) && EF(FF)
              },
              tall: vF
            })
          })]
        }), (0, CF.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: QF
        })]
      })
    }
  },
  39100: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => GF,
      d: () => eF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(15),
      pF = yF(12928),
      uF = yF(1309),
      HF = yF(1327),
      NF = yF(1325),
      rF = yF(1469),
      AF = yF(1824),
      CF = yF(1936),
      JF = yF(1343);

    function GF(FF) {
      let {
        className: LF,
        labelClassName: yF,
        quiet: EF,
        titled: VF,
        analyticsClick: UF
      } = FF;
      const {
        t: ZF
      } = (0, rF.H)(), uF = ZF("settingsMenu:exitGame");
      return (0, JF.jsx)(CF.I, {
        quiet: EF,
        className: LF,
        analyticsClick: UF,
        title: VF ? uF : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, pF.d)()
        },
        children: (0, JF.jsxs)("span", {
          className: yF,
          children: [(0, JF.jsx)(AF.b, {
            name: "right-from-bracket"
          }), (0, JF.jsx)("span", {
            className: "LeaveLobbyText",
            children: uF
          })]
        })
      })
    }
    const eF = (0, EF.memo)((function(FF) {
      let {
        place: LF
      } = FF;
      const {
        gameState: yF
      } = (0, ZF.k)(["gameState"]), EF = (0, NF.Q)((0, HF.d)((0, uF.l)()));
      return "inGame" !== yF || "page" !== (null === EF || void 0 === EF ? void 0 : EF.kind) ? null : (0, JF.jsx)(GF, {
        quiet: !0,
        className: UF()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === LF,
          MenuPageLeaveOnTabs: "tabs" === LF
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === LF,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, NF.t)(EF)
        }
      })
    }))
  },
  39525: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => eF,
      e: () => bF,
      g: () => uF,
      i: () => NF,
      l: () => AF,
      n: () => GF
    });
    var EF = yF(70),
      VF = yF(1600),
      UF = yF(15);
    let ZF = !1;
    const pF = new VF.d;

    function uF() {
      const [FF, LF] = (0, EF.useState)(ZF);
      return (0, EF.useEffect)((() => (LF(ZF), pF.add(LF))), []), FF
    }
    const HF = 800;

    function NF(FF) {
      return QF(FF + HF)
    }
    const rF = 600;

    function AF(FF) {
      return QF(FF + rF)
    }
    let CF = 0,
      JF = 0;

    function GF(FF) {
      (0, EF.useEffect)((() => {
        if (FF) return vF(CF + 1, JF), () => {
          vF(CF - 1, JF)
        }
      }), [FF])
    }

    function eF(FF) {
      (0, EF.useEffect)((() => {
        if (FF) return UF.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          UF.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [FF])
    }

    function bF(FF) {
      (0, EF.useEffect)((() => {
        if (FF) return vF(CF, JF + 1), () => {
          vF(CF, JF - 1)
        }
      }), [FF])
    }

    function vF(FF, LF) {
      CF = FF, JF = LF, UF.b.set({
        isUiHiddenByPostMatch: FF > 0
      });
      const yF = FF + LF > 0;
      yF !== ZF && (ZF = yF, pF.forEach((FF => {
        FF(yF)
      })))
    }

    function QF(FF) {
      const [LF, yF] = (0, EF.useState)(null);
      return (0, EF.useEffect)((() => {
        const LF = FF - performance.now();
        if (LF <= 0) return void yF(FF);
        const EF = window.setTimeout((() => {
          yF(FF)
        }), LF);
        return () => {
          window.clearTimeout(EF)
        }
      }), [FF]), LF === FF || performance.now() >= FF
    }
  },
  39249: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(2687),
      pF = yF(1343);

    function uF(FF) {
      const LF = Math.floor(FF / 3600),
        yF = Math.floor(FF % 3600 / 60),
        EF = Math.floor(FF % 60),
        VF = `${yF.toString().padStart(2,"0")}:${EF.toString().padStart(2,"0")}`;
      return LF > 0 ? `${LF}:${VF}` : VF
    }
    const HF = (0, EF.memo)((function(FF) {
      let {
        className: LF
      } = FF;
      const {
        recording: yF,
        seconds: EF
      } = (0, ZF.i)("replayRecorder");
      return yF ? (0, pF.jsxs)("div", {
        className: UF()("RecordingIndicator", LF),
        "data-camera-keeper": "",
        children: [(0, pF.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, pF.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, pF.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: uF(EF)
        })]
      }) : null
    }))
  },
  39521: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      e: () => pF,
      h: () => ZF
    });
    var EF = yF(1789),
      VF = yF(10131);
    const UF = "Failed to load recording";

    function ZF(FF, LF, yF) {
      var UF;
      console.error(LF), EF.NotificationProvider.showAlertPopup({
        title: FF,
        subtitle: null !== (UF = (0, VF.j)(LF)) && void 0 !== UF ? UF : yF,
        confirmText: "OK"
      })
    }

    function pF(FF) {
      ZF(UF, FF, VF.b.cantOpen.text)
    }
  },
  39519: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF
    });
    var EF = yF(2687),
      VF = yF(6571);

    function UF() {
      const FF = (0, VF.j)(),
        LF = (0, EF.f)("replay", (FF => null !== FF));
      return FF || LF
    }
  },
  39470: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1343);
    const ZF = 21,
      pF = 2 * Math.PI * ZF;

    function uF(FF) {
      let {
        tier: LF,
        state: yF,
        progress: EF,
        size: uF = "large"
      } = FF;
      const HF = VF()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === uF,
        SeasonPassTierNodeLarge: "large" === uF,
        SeasonPassTierNodeReached: "reached" === yF,
        SeasonPassTierNodeEarning: "earning" === yF
      });
      if ("earning" !== yF || "large" === uF) return (0, UF.jsx)("span", {
        className: HF,
        children: (0, UF.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: LF
        })
      });
      const NF = Math.max(0, Math.min(1, EF));
      return (0, UF.jsxs)("span", {
        className: HF,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * NF),
        children: [(0, UF.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, UF.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, UF.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: ZF
          }), (0, UF.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: ZF,
            strokeDasharray: `${NF*pF} ${pF}`,
            transform: "rotate(-90 28 28)"
          }), (0, UF.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, UF.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: LF
        })]
      })
    }
  },
  7997: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => eF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(7965),
      pF = yF(1945),
      uF = yF(1469),
      HF = yF(6153),
      NF = yF(6296),
      rF = yF(1824),
      AF = yF(6156),
      CF = yF(8006),
      JF = yF(8028),
      GF = yF(1343);

    function eF(FF) {
      let {
        folderName: LF,
        onTexturePackUpdated: VF,
        disabled: eF = !1,
        maxFileSizeMb: bF,
        packOwner: vF
      } = FF;
      const {
        t: QF
      } = (0, uF.H)(), [MF, wF] = (0, EF.useState)(!1), [aF, RF] = (0, EF.useState)(null), [qF, gF] = (0, EF.useState)(null), fF = (0, EF.useRef)(null);
      async function tF(FF) {
        wF(!0);
        try {
          const LF = await (0, HF.q)(FF);
          if ("customGame" === vF && (0, NF.o)(LF)) return void RF(QF(NF.e));
          if (void 0 !== bF) {
            const FF = JSON.stringify(LF).length / 1048576;
            if (FF > bF) return void RF(QF("customTexturePack:packTooBig", {
              size: FF.toFixed(1),
              max: bF
            }))
          }
          RF(null), gF(null), VF(LF), fF.current = LF,
            function(FF, LF) {
              const EF = FF.modelOverrides;
              EF && yF.e(298).then((() => yF(39548))).then((yF => {
                let {
                  packDisplayName: VF,
                  refusedPackModels: UF,
                  packModelSummary: ZF
                } = yF;
                const pF = VF(FF.metaData);
                LF(ZF(pF, UF(pF, EF, !1)))
              })).catch((FF => {
                console.error("Checking the texture pack's models failed:", FF)
              }))
            }(LF, (FF => {
              fF.current === LF && gF(FF)
            }))
        } catch (LF) {
          if (LF instanceof AF.c) {
            const FF = "customTexturePack:invalidPack" !== LF.translationKey || (0, JF.c)() ? LF.translationKey : "customTexturePack:invalidPackZip";
            RF((0, CF.j)(QF, FF, LF.params))
          } else console.error("Couldn't read the texture pack", LF), RF(QF("customTexturePack:errorTitle"))
        } finally {
          wF(!1)
        }
      }
      const {
        getRootProps: XF,
        getInputProps: kF,
        isDragActive: PF,
        open: nF
      } = (0, ZF.d)({
        onDrop: tF,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eF
      });
      return (0, GF.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, GF.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [QF("settingsMenu:customTextureWarning"), ".", (0, GF.jsx)("br", {}), QF("settingsMenu:viewDocumentation"), ":", " ", (0, GF.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), aF && (0, GF.jsxs)("div", {
          className: "CustomTextureError",
          children: [QF("general:error"), ": ", aF]
        }), qF && (0, GF.jsx)("div", {
          className: "CustomTextureError",
          children: qF
        }), (0, GF.jsxs)("div", {
          ...XF({
            className: UF()("CustomTextureFolderUpload", {
              ActiveDrag: PF,
              Disabled: eF
            })
          }),
          children: [(0, GF.jsx)("input", {
            ...kF({
              webkitdirectory: "true"
            })
          }), MF && (0, GF.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, GF.jsx)(pF.c, {})
          }), !MF && !PF && LF && (0, GF.jsxs)(GF.Fragment, {
            children: [(0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, GF.jsx)(rF.b, {
                name: "folder-image"
              })
            }), (0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: LF
            })]
          }), !MF && (PF || !LF) && (0, GF.jsxs)(GF.Fragment, {
            children: [(0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, GF.jsx)(rF.b, {
                name: "up-from-bracket"
              })
            }), (0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: QF((0, JF.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !MF && (0, GF.jsx)(JF.b, {
            disabled: eF,
            openFolderPicker: nF,
            onFiles: FF => {
              tF(FF)
            }
          })]
        })]
      })
    }
  },
  8028: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      c: () => HF
    });
    var EF = yF(70),
      VF = yF(1936),
      UF = yF(1469),
      ZF = yF(104),
      pF = yF(6084),
      uF = yF(1343);

    function HF() {
      return !(0, ZF.isMobile)()
    }

    function NF(FF) {
      let {
        disabled: LF,
        openFolderPicker: yF,
        onFiles: ZF
      } = FF;
      const {
        t: NF
      } = (0, UF.H)(), rF = (0, EF.useRef)(null);
      return (0, uF.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, uF.jsx)("input", {
          ref: rF,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(FF) {
            const LF = Array.from(FF.target.files);
            FF.target.value = "", ZF(LF)
          }
        }), HF() && (0, uF.jsx)(VF.d, {
          disabled: LF,
          onClick: yF,
          children: NF("general:chooseFolder")
        }), (0, uF.jsx)(VF.d, {
          disabled: LF,
          onClick: () => {
            (0, pF.h)(rF.current)
          },
          children: NF("general:chooseZip")
        })]
      })
    }
  },
  7995: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => GF,
      i: () => eF
    });
    var EF = yF(6153),
      VF = yF(3029),
      UF = yF(70),
      ZF = yF(1302),
      pF = yF.n(ZF),
      uF = yF(1546),
      HF = yF(1945),
      NF = yF(6148),
      rF = yF(1789),
      AF = yF(7997),
      CF = yF(8032),
      JF = yF(1343);

    function GF() {
      var FF;
      const [, LF] = (0, UF.useReducer)((FF => FF + 1), 0);

      function yF(FF) {
        NF.d.setFromJson(FF, "player");
        const yF = NF.d.saveTexturePack(),
          EF = NF.d.toJson();
        yF.then((FF => {
          FF && (0, CF.d)(EF)
        })), LF()
      }
      async function ZF(FF) {
        if (NF.d.getId() !== FF.metaData.id) {
          if (NF.d.getId() === VF.n.CUSTOM && NF.d.getFromFolderName()) {
            const FF = rF.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await FF.getResult()) return
          }
          yF(FF)
        }
      }
      const pF = EF.d,
        uF = [pF, ...Object.values(VF.n).filter((FF => FF !== pF))];
      return (0, JF.jsx)(JF.Fragment, {
        children: (0, JF.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, JF.jsx)("div", {
            className: "TexturePackList",
            children: uF.map((FF => (0, JF.jsx)(eF, {
              id: FF,
              isSelected: FF === NF.d.getId(),
              setSelected: ZF
            }, FF)))
          }), NF.d.getId() === VF.n.CUSTOM && (0, JF.jsx)(AF.d, {
            folderName: null !== (FF = NF.d.getFromFolderName()) && void 0 !== FF ? FF : null,
            onTexturePackUpdated: function(FF) {
              yF(FF)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function eF(FF) {
      let {
        id: LF,
        isSelected: yF,
        setSelected: ZF,
        disabled: NF = !1
      } = FF;
      const [rF, AF] = (0, UF.useState)(!0), [CF, GF] = (0, UF.useState)(""), [eF, bF] = (0, UF.useState)(""), [vF, QF] = (0, UF.useState)(""), MF = (0, UF.useRef)({});
      return (0, UF.useEffect)((() => {
        (0, EF.p)(LF).then((FF => {
          var LF;
          FF && (MF.current = FF, AF(!1), GF(MF.current.metaData.name), bF(MF.current.metaData.author), QF(null !== (LF = MF.current.metaData.previewImage) && void 0 !== LF ? LF : ""))
        })).catch((FF => {
          console.warn(`Failed to fetch texture pack ${LF}`, FF)
        }))
      }), [LF]), (0, JF.jsxs)(uF.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": NF || void 0,
        className: pF()("TexturePack", {
          Selected: yF,
          Custom: LF === VF.n.CUSTOM,
          Disabled: NF
        }),
        onClick: () => {
          rF || NF || ZF(MF.current)
        },
        children: [(0, JF.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: vF ? `url(${vF})` : void 0
          }
        }), rF && (0, JF.jsx)("div", {
          className: "TexturePackName",
          children: (0, JF.jsx)(HF.c, {})
        }), !rF && CF && (0, JF.jsx)("div", {
          className: "TexturePackName",
          children: CF
        }), !rF && eF && (0, JF.jsx)("div", {
          className: "TexturePackAuthor",
          children: eF
        })]
      })
    }
  },
  8006: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => ZF,
      j: () => UF
    });
    var EF = yF(8013);
    const VF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];

    function UF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EF = {};
      for (const VF in yF) EF[VF] = `\0${VF}\0`;
      return FF(LF, EF).replace(/\0(\w+)\0/g, ((FF, LF) => yF[LF]))
    }

    function ZF(FF) {
      return null === FF.file ? null : FF.line > 0 ? `${FF.file}:${FF.line}` : FF.file
    }

    function pF(FF) {
      const LF = new Map(FF.map((FF => [uF(FF).join("."), FF])));
      if (0 === LF.size) return [];
      const yF = NF([...LF.values()]);
      return 0 === yF[0].length ? [] : yF
    }

    function uF(FF) {
      return VF.map((LF => LF(FF)))
    }
    const HF = VF.map((FF => new Set(EF.i.map(FF)).size));

    function NF(FF) {
      const LF = VF.map((LF => new Set(FF.map(LF)))),
        yF = LF.reduce(((FF, LF) => FF * LF.size), 1),
        EF = LF.every(((FF, LF) => 1 === FF.size || FF.size === HF[LF]));
      if (yF === FF.length && EF) return [VF.filter(((FF, yF) => 1 === LF[yF].size)).map((LF => LF(FF[0])))];
      let UF = null;
      for (let ZF = 0; ZF < VF.length; ZF++) {
        if (1 === LF[ZF].size) continue;
        const yF = rF(FF, VF[ZF]).flatMap(NF);
        (null === UF || yF.length < UF.length) && (UF = yF)
      }
      return UF
    }

    function rF(FF, LF) {
      const yF = new Map;
      for (const VF of FF) {
        var EF;
        const FF = LF(VF);
        yF.set(FF, [...null !== (EF = yF.get(FF)) && void 0 !== EF ? EF : [], VF])
      }
      return [...yF.values()]
    }
  },
  39160: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF
    });
    var EF = yF(5405),
      VF = yF(1469),
      UF = yF(5446),
      ZF = yF(1936),
      pF = yF(1343);

    function uF(FF) {
      let {
        text: LF,
        shareLabel: yF
      } = FF;
      const {
        t: uF
      } = (0, VF.H)(), [HF, NF] = (0, UF.n)(), rF = void 0 !== yF && (0, UF.f)();
      return (0, pF.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, pF.jsx)("div", {
          className: "CopyTextRowText",
          children: LF
        }), (0, pF.jsx)(ZF.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            rF ? (0, UF.j)(LF, {
              useShareSheet: !0,
              onOutcome: FF => {
                "copied" === FF && NF()
              }
            }) : ((0, EF.f)(LF).catch((FF => {
              console.error("Failed to copy text:", FF)
            })), NF())
          },
          disabled: HF,
          children: HF ? uF("general:copied") : rF ? yF : uF("general:copy")
        })]
      })
    }
  },
  39102: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1824),
      ZF = yF(2878),
      pF = yF(1936),
      uF = yF(39083),
      HF = yF(1343);

    function NF(FF) {
      let {
        items: LF,
        link: yF,
        onClick: EF,
        selectedItemId: NF,
        padStartsOnTab: rF = !0,
        ariaLabel: AF,
        tall: CF = !1
      } = FF;
      return (0, HF.jsxs)("div", {
        className: VF()("MenuSideBarBody", {
          MenuSideBarBodyTall: CF
        }),
        "data-pad-tabs": "2",
        children: [(0, HF.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": AF,
          children: LF.map((FF => (0, HF.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": FF.id,
            "data-pad-selected": NF === FF.id ? "true" : void 0,
            "data-pad-default-focus": rF && NF === FF.id || void 0,
            "aria-pressed": NF === FF.id,
            className: VF()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: NF === FF.id
            }),
            onMouseDown: pF._,
            onClick: () => {
              EF(FF.id)
            },
            children: [void 0 !== FF.icon && (0, HF.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, HF.jsx)(uF.c, {
                icon: FF.icon
              })
            }), (0, HF.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: FF.title
            }), FF.redDot && (0, HF.jsx)(ZF.d, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, FF.id)))
        }), yF && (0, HF.jsxs)("div", {
          ...(0, pF.cb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: yF.onClick,
          children: [(0, HF.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, HF.jsx)(UF.b, {
              name: yF.faIcon
            })
          }), (0, HF.jsx)("div", {
            children: yF.title
          }), (0, HF.jsx)(UF.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39355: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    var EF = yF(713),
      VF = yF(2687),
      UF = yF(4224),
      ZF = yF(4158);

    function pF() {
      const {
        requestedGameNameWithVariation: FF,
        gameNameWithVariation: LF,
        lobbyName: yF
      } = (0, VF.i)("connectedGame"), pF = (0, ZF.b)(FF, yF, !1), uF = (0, UF.j)("customVariationTitle") || (0, EF.h)(LF || FF || "");
      return null !== pF && uF ? `${pF} ${uF}` : pF
    }
  },
  39492: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF
    });
    var EF = yF(70),
      VF = yF(15),
      UF = yF(1920);

    function ZF(FF) {
      const [LF, yF] = (0, EF.useState)((() => VF.b.get("clientEscMenuOptions")[FF]));
      return (0, UF.f)("appManagerUpdated|clientEscMenuOptions", (LF => {
        yF(LF[FF])
      })), LF
    }
  },
  10250: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF
    });
    var EF = yF(70),
      VF = yF(36);

    function UF(FF, LF) {
      var yF;
      const [UF, ZF] = (0, EF.useState)(null !== (yF = VF.g.getItem(FF)) && void 0 !== yF ? yF : LF);
      return [UF, LF => {
        VF.g.setItem(FF, LF), ZF(LF)
      }]
    }
  },
  39362: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF
    });
    var EF = yF(70),
      VF = yF(894);
    const UF = 2e3,
      ZF = 1e3;

    function pF(FF) {
      let {
        idleOnly: LF = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [yF, pF] = (0, EF.useState)(FF);
      return FF && !yF && pF(!0), (0, EF.useEffect)((() => {
        if (yF) return;
        if (LF) return (0, VF.e)() ? (0, VF.i)((() => {
          pF(!0)
        })) : void 0;
        let FF = !0;
        const EF = () => {
            FF && (FF = !1, pF(!0))
          },
          uF = "function" === typeof window.requestIdleCallback,
          HF = uF ? window.requestIdleCallback(EF, {
            timeout: UF
          }) : void 0,
          NF = setTimeout(EF, uF ? UF : ZF);
        return () => {
          FF = !1, clearTimeout(NF), void 0 !== HF && window.cancelIdleCallback(HF)
        }
      }), [yF, LF]), yF
    }
  },
  39506: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    var EF = yF(70);

    function VF(FF, LF) {
      (0, EF.useLayoutEffect)((() => {
        if (!LF) return;
        const yF = document.documentElement.classList;
        return yF.add(FF), () => {
          yF.remove(FF)
        }
      }), [FF, LF])
    }
  },
  39091: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(70);

    function VF(FF) {
      let {
        attached: LF = !0,
        onWheel: yF
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const VF = (0, EF.useRef)(yF);
      VF.current = yF, (0, EF.useEffect)((() => {
        if (!LF) return;
        const yF = FF.current;

        function EF(FF) {
          var LF;
          null === (LF = VF.current) || void 0 === LF || LF.call(VF), Math.abs(FF.deltaY) <= Math.abs(FF.deltaX) || yF.scrollWidth <= yF.clientWidth || (FF.preventDefault(), yF.scrollLeft += FF.deltaY)
        }
        return yF.addEventListener("wheel", EF, {
          passive: !1
        }), () => {
          yF.removeEventListener("wheel", EF)
        }
      }), [FF, LF])
    }
  },
  39327: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      d: () => rF
    });
    var EF = yF(12816),
      VF = yF(22),
      UF = yF(1920),
      ZF = yF(39304),
      pF = yF(39321);
    const uF = "bedwarsShopKey";
    let HF = null;

    function NF(FF, LF) {
      const yF = (0, pF.D)(FF, (FF => (0, ZF.g)(LF, FF, (0, EF.e)(FF, null))));
      JSON.stringify(yF) !== JSON.stringify(HF) && (HF = yF, VF.j.Hr(uF, yF, !0))
    }

    function rF() {
      return (0, UF.g)(uF, HF)
    }
  },
  39321: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => bF,
      D: () => PF,
      E: () => qF,
      G: () => RF,
      J: () => wF,
      N: () => QF,
      e: () => eF,
      g: () => uF,
      h: () => AF,
      l: () => gF,
      o: () => CF,
      r: () => aF,
      u: () => rF,
      v: () => HF,
      x: () => NF,
      z: () => tF
    });
    var EF = yF(39324),
      VF = yF(39304),
      UF = yF(1368);
    const ZF = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      pF = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function uF(FF, LF) {
      return (0, UF.u)(FF, LF) ? "upright" : (0, UF.l)(FF, LF) ? "phone" : "wide"
    }

    function HF(FF) {
      return null === FF || "recycle" === FF
    }

    function NF(FF) {
      return "done" === FF || "lost" === FF
    }

    function rF(FF) {
      return Object.keys(FF).some((LF => !!FF[LF].bedwars))
    }

    function AF(FF) {
      const LF = [],
        yF = [];
      for (const EF of (0, VF.m)(FF)) {
        const VF = FF[EF].bedwars;
        VF ? LF.push({
          categoryKey: EF,
          tab: VF.tab
        }) : yF.push({
          categoryKey: EF,
          tab: null
        })
      }
      return [...LF, ...yF]
    }

    function CF(FF) {
      return AF(FF).map((FF => {
        let {
          categoryKey: LF
        } = FF;
        return LF
      }))
    }

    function JF(FF, LF) {
      var yF, EF;
      return null !== (yF = null === (EF = AF(FF).find((FF => {
        let {
          tab: yF
        } = FF;
        return LF(yF)
      }))) || void 0 === EF ? void 0 : EF.categoryKey) && void 0 !== yF ? yF : null
    }

    function GF(FF) {
      for (const yF in FF) {
        var LF;
        const EF = null === (LF = FF[yF].bedwars) || void 0 === LF ? void 0 : LF.grid;
        if (EF) return EF
      }
      return null
    }

    function eF(FF, LF) {
      const yF = GF(FF);
      return yF ? "upright" === LF ? {
        ...pF,
        columns: yF.uprightColumns,
        fullTiles: !0
      } : "phone" === LF ? {
        columns: yF.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...ZF,
        columns: yF.columns
      } : "upright" === LF ? pF : ZF
    }

    function bF(FF, LF) {
      return GF(FF) ? LF.maxRows : Math.min(LF.maxRows, function(FF, LF) {
        let {
          columns: yF
        } = LF, EF = 1;
        for (const {
            categoryKey: VF,
            tab: UF
          }
          of AF(FF)) HF(UF) || (EF = Math.max(EF, MF(FF[VF].items, yF)));
        return EF
      }(FF, LF))
    }

    function vF(FF, LF, yF) {
      const EF = new Map;
      for (const {
          categoryKey: VF,
          tab: UF
        }
        of AF(FF)) {
        if (HF(UF)) continue;
        const ZF = FF[VF].items,
          pF = Math.max(1, MF(ZF, LF.columns, wF(FF, VF, yF))),
          uF = aF(ZF) ? pF : 0;
        EF.set(`${pF}:${uF}`, {
          rows: pF,
          chipRows: uF
        })
      }
      return [...EF.values()]
    }

    function QF(FF, LF, yF) {
      return `max(${[{rows:bF(FF,LF),chipRows:0},...vF(FF,LF,yF)].map((FF=>{let{rows:LF,chipRows:yF}=FF;return`
      $ {
        LF
      }*
      var (--bwTileH) + $ {
        yF
      }*
      var (--bwChipH) + $ {
        LF - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function MF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const EF = null !== yF && void 0 !== yF ? yF : Math.ceil(qF(FF).length / LF);
      return gF(FF).length > 0 ? EF + 1 : EF
    }

    function wF(FF, LF, yF) {
      var EF;
      const VF = GF(FF);
      return "upright" === yF && VF && null !== (EF = FF[LF].bedwars) && void 0 !== EF && EF.transposeUpright ? VF.columns : null
    }

    function aF(FF) {
      return Object.values(FF).some((FF => {
        var LF;
        return void 0 !== (null === (LF = FF.bedwars) || void 0 === LF ? void 0 : LF.chipIn)
      }))
    }

    function RF(FF, LF) {
      const yF = FF.bedwars;
      return null !== yF && void 0 !== yF && yF.lost ? "lost" : !1 === FF.canBuy || null !== yF && void 0 !== yF && yF.tiers && yF.tiers.owned >= yF.tiers.total ? "done" : LF ? "buy" : "short"
    }

    function qF(FF) {
      return (0, VF.m)(FF).filter((LF => {
        var yF;
        return !(null !== (yF = FF[LF].bedwars) && void 0 !== yF && yF.board)
      }))
    }

    function gF(FF) {
      const LF = [];
      for (const VF of EF.e)
        for (const EF in FF) {
          var yF;
          (null === (yF = FF[EF].bedwars) || void 0 === yF ? void 0 : yF.board) === VF && LF.push({
            stat: VF,
            itemKey: EF
          })
        }
      return LF
    }
    const fF = ["quickBuy", "luckyBlocks"];

    function tF(FF) {
      return null !== FF && fF.includes(FF)
    }

    function XF(FF) {
      var LF;
      return null !== (LF = JF(FF, tF)) && void 0 !== LF ? LF : JF(FF, (FF => "upgrades" === FF))
    }

    function kF(FF, LF) {
      const yF = JF(FF, tF);
      return null !== yF && Object.values(FF[yF].items).some(LF)
    }

    function PF(FF, LF) {
      return rF(FF) ? {
        opens: XF(FF),
        goldDot: kF(FF, LF)
      } : null
    }
  },
  39230: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => bF
    });
    yF(39238);
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(39226);

    function pF(FF, LF) {
      return Math.max(1, Math.round(FF * LF))
    }

    function uF(FF, LF) {
      const yF = LF * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        EF = function(FF, LF) {
          if (FF.lines) return pF(FF.lineThickness, LF) % 2;
          if (FF.dot) return pF(FF.dotSize, LF) % 2;
          return HF(FF, LF) % 2
        }(FF, LF),
        VF = NF(FF.lineThickness * yF, EF),
        UF = pF(FF.lineLength, yF),
        ZF = Math.round(FF.gap * yF),
        uF = FF.outline > 0 ? pF(FF.outline, yF) : 0,
        AF = [];
      if (FF.lines && (AF.push({
          x: VF + ZF,
          y: 0,
          w: UF,
          h: VF,
          arm: "right"
        }), AF.push({
          x: -ZF - UF,
          y: 0,
          w: UF,
          h: VF,
          arm: "left"
        }), AF.push({
          x: 0,
          y: VF + ZF,
          w: VF,
          h: UF,
          arm: "down"
        }), FF.tStyle || AF.push({
          x: 0,
          y: -ZF - UF,
          w: VF,
          h: UF,
          arm: "up"
        }), 0 === ZF && AF.push({
          x: 0,
          y: 0,
          w: VF,
          h: VF
        })), FF.dot) {
        const LF = NF(FF.dotSize * yF, EF),
          UF = FF.lines && 0 === ZF && FF.dotSize > FF.lineThickness ? Math.max(LF, VF + 2) : LF,
          pF = (VF - UF) / 2;
        AF.push({
          x: pF,
          y: pF,
          w: UF,
          h: UF
        })
      }
      const CF = AF.map((FF => ({
        ...FF,
        x: FF.x - uF,
        y: FF.y - uF,
        w: FF.w + 2 * uF,
        h: FF.h + 2 * uF
      })));
      let JF = null,
        GF = null;
      if (FF.circle) {
        const LF = pF(FF.circleThickness, yF),
          UF = function(FF, LF) {
            return FF + (FF % 2 === LF ? 0 : 1)
          }(HF(FF, yF), EF),
          ZF = (VF - UF) / 2;
        JF = rF(ZF, UF, LF), uF > 0 && (GF = rF(ZF - uF, UF + 2 * uF, LF + 2 * uF))
      }
      return {
        cell: VF,
        fills: AF,
        outlines: uF > 0 ? CF : [],
        ring: JF,
        ringOutline: GF
      }
    }

    function HF(FF, LF) {
      return Math.round(FF.circleRadius * LF * 2 + pF(FF.circleThickness, LF))
    }

    function NF(FF, LF) {
      return Math.max(2 - LF, 2 * Math.round((FF - LF) / 2) + LF)
    }

    function rF(FF, LF, yF) {
      const EF = 2 * yF >= LF - 1;
      return {
        x: FF,
        y: FF,
        size: LF,
        border: Math.min(yF, Math.floor(LF / 2)),
        filled: EF
      }
    }
    var AF = yF(1343);
    const CF = 1.4,
      JF = .999,
      GF = .001;

    function eF(FF) {
      return String(FF ? JF : GF)
    }

    function bF(FF) {
      return "classic" === FF.settings.style ? (0, AF.jsx)(MF, {
        ...FF
      }) : (0, AF.jsx)(tF, {
        ...FF
      })
    }
    const vF = .125;

    function QF(FF, LF) {
      const yF = {};
      if (FF.color !== ZF.e.color && (yF.color = (0, ZF.j)(FF.color)), FF.opacity !== ZF.e.opacity && (yF.opacity = FF.opacity / 100), FF.outline !== ZF.e.outline || FF.outlineColor !== ZF.e.outlineColor) {
        const LF = FF.outline,
          EF = (0, ZF.j)(FF.outlineColor);
        yF.textShadow = LF > 0 ? `-${LF}px 0 ${EF}, 0 ${LF}px ${EF}, ${LF}px 0 ${EF}, 0 -${LF}px ${EF}` : "none"
      }
      if (FF.size !== ZF.e.size) {
        const EF = FF.size / 100;
        yF.fontSize = LF ? `calc(max(1.3rem, 18px) * ${EF})` : `calc(1.3rem * ${EF})`, yF.marginTop = `-${vF}em`, yF.transformOrigin = `50% calc(50% + ${vF}em)`
      }
      return yF
    }

    function MF(FF) {
      let {
        settings: LF,
        touch: yF,
        inPreview: EF,
        inEditor: ZF,
        pressed: pF = !1,
        pressRef: uF
      } = FF;
      const HF = (0, UF.useRef)(null),
        NF = (0, UF.useRef)(null),
        rF = void 0 !== uF && LF.growOnClick;
      (0, UF.useLayoutEffect)((() => {
        if (uF && rF) return uF.current = FF => {
          HF.current && NF.current && (HF.current.style.opacity = eF(!FF), NF.current.style.opacity = eF(FF))
        }, () => {
          uF.current = null
        }
      }), [uF, rF]);
      const JF = FF => (0, AF.jsx)("div", {
        className: VF()("Crosshair", {
          Touch: yF,
          CrosshairInPreview: EF,
          CrosshairInEditor: ZF || EF
        }),
        style: {
          transform: FF ? `scale(${CF})` : "scale(1)",
          ...QF(LF, yF)
        },
        children: "+"
      });
      return rF ? (0, AF.jsxs)(AF.Fragment, {
        children: [(0, AF.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: HF,
          style: {
            opacity: eF(!pF)
          },
          children: JF(!1)
        }), (0, AF.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: NF,
          style: {
            opacity: eF(pF)
          },
          children: JF(!0)
        })]
      }) : JF(pF && LF.growOnClick)
    }

    function wF(FF, LF) {
      return FF / LF + "px"
    }

    function aF(FF, LF, yF, EF) {
      return {
        ...gF(FF, LF, yF),
        width: wF(FF.w, yF),
        height: wF(FF.h, yF),
        background: EF
      }
    }

    function RF(FF, LF, yF) {
      return {
        left: wF(FF.x, LF),
        top: wF(FF.y, LF),
        width: wF(FF.size, LF),
        height: wF(FF.size, LF),
        borderWidth: wF(FF.border, LF),
        borderColor: yF,
        background: FF.filled ? yF : void 0
      }
    }
    const qF = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function gF(FF, LF, yF) {
      const [EF, VF] = FF.arm ? qF[FF.arm] : [0, 0], UF = Math.round(LF * yF);
      return {
        left: wF(FF.x + EF * UF, yF),
        top: wF(FF.y + VF * UF, yF)
      }
    }

    function fF(FF) {
      return FF.arm ? {
        "data-arm": FF.arm,
        "data-x": FF.x,
        "data-y": FF.y
      } : {}
    }

    function tF(FF) {
      let {
        settings: LF,
        inPreview: yF,
        inEditor: EF,
        pressed: pF = !1,
        spread: HF,
        spreadRef: NF
      } = FF;
      const rF = (0, UF.useRef)(null),
        {
          box: JF,
          dpr: GF
        } = function(FF) {
          const [LF, yF] = (0, UF.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, UF.useLayoutEffect)((() => {
            const LF = FF.current;
            if (!LF) return;
            const EF = () => {
              const FF = LF.getBoundingClientRect(),
                EF = window.devicePixelRatio || 1;
              yF((LF => LF.dpr === EF && LF.box.left === FF.left && LF.box.top === FF.top && LF.box.width === FF.width && LF.box.height === FF.height ? LF : {
                box: {
                  left: FF.left,
                  top: FF.top,
                  width: FF.width,
                  height: FF.height
                },
                dpr: EF
              }))
            };
            EF();
            const VF = new ResizeObserver(EF);
            return VF.observe(LF), window.addEventListener("resize", EF), window.addEventListener("scroll", EF, !0), () => {
              VF.disconnect(), window.removeEventListener("resize", EF), window.removeEventListener("scroll", EF, !0)
            }
          }), [FF]), LF
        }(rF),
        eF = (0, UF.useRef)(GF);
      eF.current = GF;
      const bF = uF(LF, GF, pF && LF.growOnClick ? CF : 1),
        vF = function(FF, LF, yF) {
          const EF = Math.round((FF.left + FF.width / 2) * yF - LF / 2),
            VF = Math.round((FF.top + FF.height / 2) * yF - LF / 2);
          return {
            x: EF / yF - FF.left,
            y: VF / yF - FF.top
          }
        }(JF, bF.cell, GF),
        QF = (0, ZF.j)(LF.color),
        MF = (0, ZF.j)(LF.outlineColor),
        wF = (0, UF.useRef)(0);
      (0, UF.useLayoutEffect)((() => {
        if (NF) return NF.current = FF => {
          var LF;
          wF.current = FF, null === (LF = rF.current) || void 0 === LF || LF.querySelectorAll("[data-arm]").forEach((LF => {
            Object.assign(LF.style, gF(function(FF) {
              return {
                x: Number(FF.dataset.x),
                y: Number(FF.dataset.y),
                arm: FF.dataset.arm
              }
            }(LF), FF, eF.current))
          }))
        }, () => {
          NF.current = null
        }
      }), [NF]);
      const qF = null !== HF && void 0 !== HF ? HF : wF.current;
      return (0, AF.jsx)("div", {
        ref: rF,
        className: VF()("CrosshairShapes", {
          CrosshairInPreview: yF,
          CrosshairInEditor: EF || yF,
          CrosshairSpreads: void 0 !== NF
        }),
        children: (0, AF.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: vF.x,
            top: vF.y,
            opacity: LF.opacity / 100
          },
          children: (0, AF.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [bF.ringOutline && (0, AF.jsx)("div", {
              className: "CrosshairRing",
              style: RF(bF.ringOutline, GF, MF)
            }), bF.outlines.map(((FF, LF) => (0, AF.jsx)("div", {
              className: "CrosshairPart",
              ...fF(FF),
              style: aF(FF, qF, GF, MF)
            }, `o${LF}`))), bF.ring && (0, AF.jsx)("div", {
              className: "CrosshairRing",
              style: RF(bF.ring, GF, QF)
            }), bF.fills.map(((FF, LF) => (0, AF.jsx)("div", {
              className: "CrosshairPart",
              ...fF(FF),
              style: aF(FF, qF, GF, QF)
            }, `f${LF}`)))]
          })
        })
      })
    }
  },
  39240: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      d: () => eF,
      h: () => GF
    });
    var EF = yF(39226);
    const VF = "XH1-",
      UF = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      ZF = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      pF = ["color", "outlineColor"],
      uF = 1 + 3 * pF.length + ZF.length + 1,
      HF = Math.ceil(8 * uF / Math.log2(62)),
      NF = VF.length + HF;

    function rF(FF) {
      let LF = 90;
      for (const yF of FF) LF = 31 * LF + yF & 255;
      return LF
    }
    const AF = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      CF = BigInt(AF.length);

    function JF(FF, LF) {
      let yF = 0n;
      for (const VF of FF) {
        const FF = AF.indexOf(VF);
        if (FF < 0) return null;
        yF = yF * CF + BigInt(FF)
      }
      if (yF >> BigInt(8 * LF) !== 0n) return null;
      const EF = [];
      for (let VF = 0; VF < LF; VF++) EF.unshift(Number(0xffn & yF)), yF >>= 8n;
      return EF
    }

    function GF(FF) {
      let LF = "shapes" === FF.style ? 1 : 0;
      UF.forEach(((yF, EF) => {
        FF[yF] && (LF |= 1 << EF + 1)
      }));
      const yF = [LF];
      for (const VF of pF) {
        const LF = (0, EF.g)(VF, FF[VF]);
        yF.push(LF >> 16 & 255, LF >> 8 & 255, 255 & LF)
      }
      for (const VF of ZF) {
        const {
          min: LF,
          step: UF
        } = EF.b[VF];
        yF.push(Math.round(((0, EF.g)(VF, FF[VF]) - LF) / UF))
      }
      return yF.push(rF(yF)), VF + function(FF, LF) {
        let yF = 0n;
        for (const VF of FF) yF = yF << 8n | BigInt(VF);
        let EF = "";
        for (let VF = 0; VF < LF; VF++) EF = AF[Number(yF % CF)] + EF, yF /= CF;
        return EF
      }(yF, HF)
    }

    function eF(FF) {
      for (const LF of FF.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${HF}})`, "gi"))) {
        const FF = bF(JF(LF[1], uF));
        if (FF) return FF
      }
      return null
    }

    function bF(FF) {
      if (!FF || FF.length !== uF || rF(FF.slice(0, -1)) !== FF[FF.length - 1]) return null;
      const LF = FF[0],
        yF = {
          ...EF.e,
          style: 1 & LF ? "shapes" : "classic"
        };
      UF.forEach(((FF, EF) => {
        yF[FF] = 0 !== (LF & 1 << EF + 1)
      }));
      let VF = 1;
      for (const EF of pF) yF[EF] = FF[VF] << 16 | FF[VF + 1] << 8 | FF[VF + 2], VF += 3;
      for (const UF of ZF) {
        const {
          min: LF,
          step: ZF
        } = EF.b[UF];
        yF[UF] = (0, EF.g)(UF, LF + FF[VF] * ZF), VF++
      }
      return yF
    }
  },
  39226: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      e: () => VF,
      g: () => UF,
      j: () => HF,
      m: () => uF,
      o: () => NF,
      q: () => pF,
      s: () => ZF
    });
    const EF = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      VF = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function UF(FF, LF) {
      var yF;
      const {
        min: UF,
        max: ZF,
        step: pF
      } = EF[FF];
      if (!Number.isFinite(LF)) return VF[FF];
      const uF = (null !== (yF = String(pF).split(".")[1]) && void 0 !== yF ? yF : "").length,
        HF = Number((Math.round(LF / pF) * pF).toFixed(uF));
      return Math.min(ZF, Math.max(UF, HF))
    }

    function ZF(FF, LF, yF) {
      const EF = "number" === typeof yF ? UF(LF, yF) : yF;
      return {
        ...FF,
        [LF]: EF
      }
    }

    function pF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(VF).every((EF => yF.includes(EF) || FF[EF] === LF[EF]))
    }

    function uF(FF) {
      return pF(FF, VF)
    }

    function HF(FF) {
      return `#${FF.toString(16).padStart(6,"0")}`
    }

    function NF(FF) {
      const LF = /^#?([0-9a-f]{6})$/i.exec(FF.trim());
      return LF ? parseInt(LF[1], 16) : null
    }
  },
  39246: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      d: () => rF,
      f: () => AF,
      j: () => CF
    });
    var EF = yF(70),
      VF = yF(36),
      UF = yF(39240),
      ZF = yF(39226);
    const pF = "crosshairCode";
    let uF = null;
    const HF = new Set;

    function NF() {
      if (null === uF) {
        var FF;
        const LF = VF.g.getItem(pF);
        uF = null !== (FF = "string" === typeof LF ? (0, UF.d)(LF) : null) && void 0 !== FF ? FF : ZF.e
      }
      return uF
    }

    function rF(FF) {
      uF = FF, (0, ZF.m)(FF) ? VF.g.removeItem(pF) : VF.g.setItem(pF, (0, UF.h)(FF));
      for (const LF of HF) LF()
    }

    function AF(FF) {
      return HF.add(FF), () => {
        HF.delete(FF)
      }
    }

    function CF() {
      const [FF, LF] = (0, EF.useState)(NF);
      return (0, EF.useEffect)((() => {
        const FF = () => {
          LF(NF())
        };
        return FF(), AF(FF)
      }), []), FF
    }
  },
  39191: (FF, LF, yF) => {
    function EF(FF, LF) {
      return LF || "hotbar" !== FF
    }

    function VF(FF, LF) {
      const yF = FF.hudInfoPosition;
      return null !== yF && EF(yF, LF) ? yF : LF ? "bottomLeft" : "topLeft"
    }
    yF.d(LF, {
      c: () => EF,
      d: () => VF
    })
  },
  39066: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      e: () => pF,
      g: () => UF,
      i: () => uF
    });
    var EF = yF(70),
      VF = yF(87);
    const UF = (0, EF.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      ZF = (0, EF.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function pF(FF) {
      let {
        children: LF
      } = FF;
      const yF = (0, EF.useContext)(UF).page;
      return null === yF ? null : (0, VF.createPortal)(LF, yF)
    }

    function uF(FF) {
      const LF = (0, EF.useContext)(ZF);
      (0, EF.useLayoutEffect)((() => {
        if (FF) return LF((FF => FF + 1)), () => {
          LF((FF => FF - 1))
        }
      }), [FF, LF])
    }
  },
  39083: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF
    });
    var EF = yF(1824),
      VF = yF(1343);

    function UF(FF) {
      let {
        icon: LF
      } = FF;
      return "string" === typeof LF ? (0, VF.jsx)(EF.b, {
        name: LF
      }) : (0, VF.jsx)(LF, {})
    }
  },
  39176: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      h: () => EF
    });
    const EF = "image/jpeg",
      VF = "jpg"
  },
  39184: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF,
      h: () => HF,
      k: () => NF
    });
    var EF = yF(2309),
      VF = yF(6214),
      UF = yF(104),
      ZF = yF(2389),
      pF = yF(39176);

    function uF() {
      return !(0, UF.isMobileApp)() || EF.appBridge.supports("photos")
    }
    async function HF(FF) {
      var LF, yF;
      if ((0, UF.isMobileApp)()) {
        const {
          saved: LF
        } = await EF.appBridge.request("photos.save", {
          data: await (0, VF.e)(FF),
          mimeType: pF.h
        });
        return LF ? "saved" : "denied"
      }
      return (0, UF.isIOS)() && null !== (LF = (yF = navigator).canShare) && void 0 !== LF && LF.call(yF, {
        files: [FF]
      }) ? NF(FF) : ((0, ZF.b)(FF, FF.name), "saved")
    }
    async function NF(FF) {
      try {
        return await navigator.share({
          files: [FF]
        }), "shared"
      } catch (LF) {
        if (LF instanceof DOMException && "AbortError" === LF.name) return "hL";
        if (LF instanceof DOMException && "NotAllowedError" === LF.name) return "needsTap";
        throw LF
      }
    }
  },
  39174: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => JF,
      h: () => GF,
      j: () => eF,
      k: () => bF
    });
    var EF = yF(15),
      VF = yF(39109),
      UF = yF(2172),
      ZF = yF(12898);
    const pF = 64,
      uF = 8;
    async function HF(FF) {
      try {
        const LF = await createImageBitmap(FF, {
          resizeWidth: pF,
          resizeHeight: pF,
          resizeQuality: "high"
        });
        try {
          const FF = document.createElement("canvas");
          FF.width = pF, FF.height = pF;
          const yF = FF.getContext("2d", {
            willReadFrequently: !0
          });
          return yF.drawImage(LF, 0, 0, pF, pF),
            function(FF) {
              for (let LF = 0; LF < FF.length; LF += 4)
                if (FF[LF] > uF || FF[LF + 1] > uF || FF[LF + 2] > uF) return !1;
              return !0
            }(yF.getImageData(0, 0, pF, pF).data)
        } finally {
          LF.close()
        }
      } catch (LF) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", LF), !1
      }
    }
    var NF = yF(39176);
    const rF = 8294400,
      AF = .92,
      CF = 3;
    class JF extends Error {
      constructor(FF) {
        super(`The photo came out blank ${FF} times`), this.name = "BlankPhotoError"
      }
    }

    function GF() {
      (0, UF.f)(), EF.b.set({
        screenshotMode: !0
      })
    }

    function eF() {
      EF.b.set({
        screenshotMode: !1
      })
    }
    async function bF() {
      const FF = performance.now(),
        LF = await async function(FF, LF) {
          let yF = 0;
          for (; yF < CF;) {
            let VF;
            try {
              VF = await FF()
            } catch (EF) {
              if (0 === yF) throw EF;
              return {
                outcome: "failed",
                error: EF,
                blanks: yF
              }
            }
            if (!await LF(VF)) return {
              outcome: "saved",
              blob: VF,
              blanks: yF
            };
            yF++
          }
          return {
            outcome: "refused",
            blanks: yF
          }
        }((async () => {
          const {
            width: FF,
            height: LF,
            scale: yF
          } = function(FF, LF, yF) {
            const EF = Math.max(1, FF),
              VF = Math.max(1, LF),
              UF = Math.min(Math.max(1, yF), Math.sqrt(rF / (EF * VF)));
            return {
              width: Math.round(EF * UF),
              height: Math.round(VF * UF),
              scale: UF
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await VF.devTools.capturePhoto(FF, LF, {
            scale: yF,
            type: NF.h,
            quality: AF
          })).blob
        }), HF);
      if (LF.blanks > 0) {
        const EF = (0, ZF.c)();
        yF.e(352).then((() => yF(44655))).then((yF => {
          let {
            reportBlankPhoto: VF
          } = yF;
          VF(LF.blanks, LF.outcome, FF, EF)
        })).catch((FF => {
          console.warn("Screenshot mode: couldn't report a blank photo", FF)
        }))
      }
      switch (LF.outcome) {
        case "saved":
          return new File([LF.blob], function(FF) {
            const LF = FF => String(FF).padStart(2, "0"),
              yF = `${FF.getFullYear()}${LF(FF.getMonth()+1)}${LF(FF.getDate())}`,
              EF = `${LF(FF.getHours())}${LF(FF.getMinutes())}${LF(FF.getSeconds())}`;
            return `bloxd-${yF}-${EF}.${NF.e}`
          }(new Date), {
            type: NF.h
          });
        case "refused":
          throw new JF(LF.blanks);
        case "failed":
          throw LF.error
      }
    }
  },
  39304: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => UF,
      i: () => VF,
      l: () => uF,
      m: () => ZF
    });
    var EF = yF(698);

    function VF(FF, LF) {
      return !(0, EF.J)(LF) && !(0, EF.J)(FF) && LF in FF
    }

    function UF(FF, LF, yF) {
      var VF, UF;
      return (isNaN(yF) || (0, EF.J)(LF.currency) || !(0, EF.J)(FF) && LF.currency in FF && yF <= FF[LF.currency].amount) && (null === (VF = LF.canBuy) || void 0 === VF || VF) && !(null !== (UF = LF.hidden) && void 0 !== UF && UF)
    }

    function ZF(FF) {
      return FF ? Object.keys(FF).sort(((LF, yF) => {
        var EF, VF, UF, ZF;
        const pF = (null !== (EF = null === (VF = FF[yF]) || void 0 === VF ? void 0 : VF.sortPriority) && void 0 !== EF ? EF : 0) - (null !== (UF = null === (ZF = FF[LF]) || void 0 === ZF ? void 0 : ZF.sortPriority) && void 0 !== UF ? UF : 0);
        return 0 !== pF ? pF : LF.localeCompare(yF)
      })) : []
    }
    const pF = 3e3,
      uF = "openShopOnCategory"
  },
  39167: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => rF,
      h: () => AF,
      k: () => NF,
      o: () => JF
    });
    var EF = yF(70),
      VF = yF(5628),
      UF = yF(15),
      ZF = yF(2639),
      pF = yF(1750),
      uF = yF(1780),
      HF = yF(1920);

    function NF() {
      const [FF, LF] = (0, EF.useState)(pF.A);
      return (0, EF.useEffect)((() => {
        const FF = () => {
          LF((0, pF.A)())
        };
        return FF(), (0, uF.h)(FF)
      }), []), FF
    }

    function rF() {
      return null === (0, pF.A)() && UF.b.get("clientEscMenuOptions").showChat
    }

    function AF() {
      return (0, UF.k)(["clientEscMenuOptions"]), NF(), rF()
    }

    function CF(FF) {
      ZF.gameBridge.send("setServerCookie", {
        key: VF.d,
        value: String(FF)
      })
    }

    function JF() {
      const FF = !AF();
      (0, EF.useEffect)((() => {
        CF(FF)
      }), [FF]), (0, HF.f)("gameConnectionResumed", (() => {
        CF(FF)
      }))
    }
  },
  39499: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      d: () => pF
    });
    var EF = yF(70),
      VF = yF(7601),
      UF = yF(104),
      ZF = yF(2687);

    function pF(FF, LF, yF, ZF) {
      (0, EF.useEffect)((() => {
        var EF;
        const pF = (0, VF.e)();
        if (!LF || null === pF || (0, UF.isMobileApp)()) return;
        const uF = null === (EF = FF.current) || void 0 === EF ? void 0 : EF.querySelector(yF);
        return uF ? pF(uF, ZF) : void 0
      }), [FF, LF, yF, ZF])
    }

    function uF(FF) {
      const LF = (0, EF.useRef)(null);
      return pF(LF, FF, ".InvenBody", (0, ZF.f)("inventory", (FF => null !== FF.chest)) ? "chest" : "inventory"), LF
    }
  },
  7601: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      g: () => VF
    });
    let EF = null;

    function VF(FF) {
      EF = FF
    }

    function UF() {
      return EF
    }
  },
  39111: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    const EF = new Set(["chunkBorders"])
  },
  39109: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      coreDevTools: () => VF,
      devTools: () => UF
    });
    var EF = yF(1609);
    const VF = {
      tools: yF(39111).b,
      downloadScene: async () => {
        throw new Error("This client can't download the scene")
      },
      setAmbientLightIntensity: async () => {
        throw new Error("This client can't set the ambient light")
      },
      capturePhoto: async () => {
        throw new Error("No game is drawing yet")
      },
      snapshotNextFrame: async () => {
        throw new Error("No game is drawing yet")
      }
    };
    const UF = new class {
      constructor() {
        this.host = VF
      }
      setHost(FF) {
        this.host = null !== FF && void 0 !== FF ? FF : VF
      }
      supports(FF) {
        return this.host.tools.has(FF)
      }
      downloadScene(FF, LF) {
        return this.host.downloadScene(FF, LF)
      }
      setAmbientLightIntensity(FF) {
        return this.host.setAmbientLightIntensity(FF)
      }
      capturePhoto(FF, LF, yF) {
        return this.host.capturePhoto(FF, LF, yF)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, EF.$)((() => {
      UF.setHost(VF)
    }))
  },
  39380: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      g: () => HF
    });
    var EF = yF(2063),
      VF = yF(4483);

    function UF(FF) {
      var LF;
      return {
        ...VF.c.store,
        yaw: VF.c.store.yaw + (null !== (LF = EF.b[FF].previewYaw) && void 0 !== LF ? LF : 0)
      }
    }

    function ZF(FF, LF) {
      FF instanceof Promise ? FF.then(LF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : LF(FF)
    }
    class pF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, ZF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var LF;
        this.view = FF, null === (LF = this.opened) || void 0 === LF || LF.show(FF)
      }
      resize(FF, LF) {
        var yF;
        this.size = {
          width: FF,
          height: LF
        }, null === (yF = this.opened) || void 0 === yF || yF.resize(FF, LF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class uF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), ZF(FF, (FF => {
          if (this.closed) FF.close();
          else {
            this.opened = FF, null !== this.size && FF.resize(...this.size);
            for (const [LF, yF] of this.cosmetics) FF.setCosmetic(LF, yF);
            null !== this.armour && FF.setArmour(this.armour), this.still && FF.setStill(!0), this.sceneShown && FF.showScene(!0), this.parked && FF.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, LF;
        return null !== (FF = null === (LF = this.opened) || void 0 === LF ? void 0 : LF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, LF) {
        var yF;
        this.cosmetics.set(FF, LF), null === (yF = this.opened) || void 0 === yF || yF.setCosmetic(FF, LF)
      }
      setNametag(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setNametag(FF)
      }
      playEmote(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.playEmote(FF)
      }
      setArmour(FF) {
        var LF;
        this.armour = FF, null === (LF = this.opened) || void 0 === LF || LF.setArmour(FF)
      }
      showScene(FF) {
        var LF;
        this.sceneShown = FF, null === (LF = this.opened) || void 0 === LF || LF.showScene(FF)
      }
      setParked(FF) {
        var LF;
        this.parked = FF, null === (LF = this.opened) || void 0 === LF || LF.setParked(FF)
      }
      setStill(FF) {
        var LF;
        this.still = FF, null === (LF = this.opened) || void 0 === LF || LF.setStill(FF)
      }
      setOrbit(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      setZoom(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setZoom(FF)
      }
      async untilDrawn(FF) {
        var LF;
        await this.ready, await (null === (LF = this.opened) || void 0 === LF ? void 0 : LF.untilDrawn(FF))
      }
      async untilShown() {
        var FF, LF;
        await this.ready, await (null === (FF = this.opened) || void 0 === FF || null === (LF = FF.untilShown) || void 0 === LF ? void 0 : LF.call(FF))
      }
      drawWaitState() {
        var FF, LF, yF;
        return null === this.opened ? {
          opened: "false"
        } : null !== (FF = null === (LF = (yF = this.opened).drawWaitState) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : {}
      }
      cantDraw() {
        var FF, LF, yF;
        return null !== (FF = null === (LF = this.opened) || void 0 === LF || null === (yF = LF.cantDraw) || void 0 === yF ? void 0 : yF.call(LF)) && void 0 !== FF && FF
      }
      resize() {
        for (var FF, LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        this.size = yF, null === (FF = this.opened) || void 0 === FF || FF.resize(...yF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const HF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(FF) {
        return new pF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new pF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new pF(this.current().openMobLineup(FF))
      }
      client() {
        return this.current().client
      }
      openCharacter(FF, LF) {
        return new uF(this.current().openCharacter(FF, LF))
      }
    }
  },
  39377: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF.d,
      f: () => UF,
      g: () => EF.g
    });
    var EF = yF(39380);
    class VF {
      constructor() {
        this.client = "wasm"
      }
      open(FF) {
        return yF.e(228).then((() => yF(13093))).then((FF => FF.loadWasmPreviews())).then((() => {
          const LF = EF.g.hostNow();
          if (LF === this) throw new Error("the wasm client's previews set no host");
          return FF(LF)
        }))
      }
      openMob(FF) {
        return this.open((LF => LF.openMob(FF)))
      }
      openPet(FF) {
        return this.open((LF => LF.openPet(FF)))
      }
      openMobLineup(FF) {
        return this.open((LF => LF.openMobLineup(FF)))
      }
      openCharacter(FF, LF) {
        return this.open((yF => yF.openCharacter(FF, LF)))
      }
    }

    function UF(FF) {
      return EF.g.openMobLineup(FF)
    }
    EF.g.setDefaultHost((() => new VF))
  },
  39290: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF,
      e: () => UF
    });
    const EF = new Map;

    function VF(FF) {
      var LF;
      return null === FF ? null : null !== (LF = EF.get(FF)) && void 0 !== LF ? LF : null
    }

    function UF(FF, LF) {
      return EF.set(FF, LF), () => {
        EF.get(FF) === LF && EF.delete(FF)
      }
    }
  },
  8041: (FF, LF, yF) => {
    function EF(FF, LF) {
      return ZF(FF, LF)
    }

    function VF(FF, LF) {
      return ZF(UF(FF), UF(LF))
    }

    function UF(FF) {
      var LF, yF, EF, VF, UF;
      return {
        textureOverrides: null !== (LF = FF.textureOverrides) && void 0 !== LF ? LF : {},
        modelOverrides: null !== (yF = FF.modelOverrides) && void 0 !== yF ? yF : {},
        skyBoxes: null !== (EF = FF.skyBoxes) && void 0 !== EF ? EF : {},
        customCss: null !== (VF = FF.customCss) && void 0 !== VF ? VF : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (UF = FF.animations) && void 0 !== UF ? UF : {}
      }
    }

    function ZF(FF, LF) {
      if (FF === LF) return !0;
      if ("object" !== typeof FF || "object" !== typeof LF || null === FF || null === LF || Array.isArray(FF) !== Array.isArray(LF)) return !1;
      const yF = FF,
        EF = LF,
        VF = Object.keys(yF);
      return VF.length === Object.keys(EF).length && VF.every((FF => Object.prototype.hasOwnProperty.call(EF, FF) && ZF(yF[FF], EF[FF])))
    }
    yF.d(LF, {
      b: () => VF,
      d: () => EF
    })
  },
  8032: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      f: () => pF
    });
    var EF = yF(3029),
      VF = yF(8041);
    let UF = null;

    function ZF(FF) {
      UF = {
        pack: FF.metaData.id === EF.e ? null : FF
      }
    }

    function pF(FF) {
      return !(null === UF || !(0, VF.d)(UF.pack, FF)) && (UF = null, !0)
    }
  },
  39324: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      e: () => VF
    });
    const EF = "bedwarsQuickBuy",
      VF = ["damage", "protection", "generator"]
  },
  39238: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);