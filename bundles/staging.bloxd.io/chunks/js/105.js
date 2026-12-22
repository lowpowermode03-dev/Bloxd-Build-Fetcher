export const id = 105;
export const ids = [105, 281, 282];
export const modules = {
  39178: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      h: () => KI,
      l: () => SI,
      m: () => aI
    });
    var AI = eI(441),
      XI = eI(39186);

    function aI(II) {
      return Object.entries(II).sort(((II, LI) => LI[1] - II[1]))
    }

    function KI(II, LI) {
      var eI, AI;
      return null !== (eI = null === LI || void 0 === LI || null === (AI = LI[II]) || void 0 === AI ? void 0 : AI.icon) && void 0 !== eI ? eI : `${II} Enchantment`
    }

    function SI(II, LI) {
      var eI;
      return `${II}\xa0${null!==(eI=(0,AI.G)(LI))&&void 0!==eI?eI:LI}`
    }

    function fI(II, LI, eI) {
      const fI = aI(LI),
        GI = (0, AI.ob)(II);
      GI.push(II ? "\n\n" : "\n");
      for (const [AI, XI] of fI) GI.push({
        icon: KI(AI, eI),
        style: {
          fontSize: "1.5rem"
        }
      }), GI.push({
        str: `${SI(AI,XI)}\n`
      });
      GI.push({
        str: "\n"
      });
      for (const [AI, aI] of fI) {
        var uI, yI;
        const II = KI(AI, eI),
          LI = null !== (uI = null === eI || void 0 === eI || null === (yI = eI[AI]) || void 0 === yI ? void 0 : yI.description) && void 0 !== uI ? uI : (0, XI.d)(AI);
        GI.push({
          icon: II,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), GI.push({
          str: LI,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), GI.push({
          str: "\n"
        })
      }
      return GI
    }
  },
  39241: (II, LI, eI) => {
    eI.d(LI, {
      d: () => cI,
      f: () => yI,
      j: () => TI,
      n: () => uI,
      o: () => BI,
      r: () => vI,
      s: () => HI,
      u: () => JI,
      v: () => hI
    });
    var AI = eI(716),
      XI = eI(757),
      aI = eI(3200),
      KI = eI(4887),
      SI = eI(39243),
      fI = eI(6305);
    const GI = 420,
      uI = 200,
      yI = .146,
      TI = 16;

    function HI(II, LI) {
      const eI = (II - 2 * TI) / fI.c,
        AI = Math.floor(Math.min(LI, GI, eI));
      return AI >= uI ? AI : 0
    }

    function vI(II, LI) {
      const eI = II.slice(-AI.c.length),
        XI = new Uint32Array(AI.c.length);
      for (let KI = 0; KI < AI.c.length; KI++) {
        var aI;
        const II = null !== (aI = eI[KI]) && void 0 !== aI ? aI : null,
          AI = null === II ? void 0 : LI(II.name);
        void 0 !== AI && (XI[KI] = AI | pI(II) << 16)
      }
      return XI
    }
    const cI = 15;

    function JI(II, LI, eI) {
      return eI || !II && !LI ? "still" : II && LI ? "glint_animated" : II ? "glint" : "animated"
    }

    function BI(II) {
      return II.some((II => II >>> 16 > 0))
    }

    function hI(II) {
      const LI = void 0 !== II.pet && null !== (0, SI.h)(II.pet),
        eI = void 0 !== II.aura && null !== (0, SI.f)(II.aura);
      return !(!LI && !eI) || XI.r.some((LI => {
        var eI, AI;
        const XI = II[LI],
          SI = void 0 === XI || null === (eI = (0, aI.j)(LI, XI)) || void 0 === eI ? void 0 : eI.attachments;
        return null !== (AI = null === SI || void 0 === SI ? void 0 : SI.some((II => {
          var LI;
          return void 0 !== II.animation || void 0 !== (0, KI.c)(null !== (LI = II.texture) && void 0 !== LI ? LI : II.modelGlb)
        }))) && void 0 !== AI && AI
      }))
    }

    function pI(II) {
      var LI, eI;
      const AI = null === II || void 0 === II || null === (LI = II.attributes) || void 0 === LI || null === (eI = LI.customAttributes) || void 0 === eI ? void 0 : eI.enchantmentTier,
        XI = "string" === typeof AI ? /^Tier ([1-5])$/.exec(AI) : null;
      return null === XI ? 0 : Number(XI[1])
    }
  },
  39190: (II, LI, eI) => {
    eI.d(LI, {
      A: () => vI,
      e: () => TI,
      h: () => dI,
      i: () => pI,
      j: () => uI,
      n: () => zI,
      r: () => HI,
      t: () => cI,
      u: () => hI,
      y: () => yI
    });
    var AI = eI(716),
      XI = eI(435),
      aI = eI(725),
      KI = eI(441),
      SI = eI(3823),
      fI = eI(39195),
      GI = eI(39178);

    function uI(II, LI) {
      var eI;
      let {
        player: AI,
        chestOrCreative: XI
      } = II;
      var aI;
      return LI < AI.length ? null !== (aI = AI[LI]) && void 0 !== aI ? aI : null : null !== (eI = XI[LI - AI.length]) && void 0 !== eI ? eI : null
    }

    function yI(II, LI) {
      var eI, XI;
      const aI = II.player.length;
      if (LI >= aI || !II.chest) return [0, aI - AI.c.length];
      const [KI, SI] = null !== (eI = null === (XI = (0, fI.c)(II.chest.type)) || void 0 === XI ? void 0 : XI.quickMoveRange) && void 0 !== eI ? eI : [0, II.chest.numSlots];
      return [aI + KI, aI + SI]
    }

    function TI(II) {
      var LI;
      return null !== (LI = II.amount) && void 0 !== LI ? LI : 0
    }

    function HI(II) {
      return 0 === II.button || void 0 === II.button
    }

    function vI(II) {
      return !!II.shiftKey
    }

    function cI(II) {
      return "touches" in II || "touch" === II.pointerType || "pen" === II.pointerType
    }
    const JI = new Set,
      BI = 50;

    function hI(II, LI) {
      var eI;
      const AI = null === (eI = II[LI]) || void 0 === eI ? void 0 : eI.displayName;
      return (0, aI.G)(AI) ? "string" !== typeof LI ? "" : (!JI.has(LI) && JI.size < BI && (JI.add(LI), console.warn(`No item called "${LI}", so its hover shows the name as given`)), LI) : AI
    }

    function pI(II, LI, eI) {
      var AI, fI, uI, yI, TI, HI, vI, cI, JI, BI, pI, zI, dI, CI;
      const wI = II.attributes,
        mI = null !== (AI = null === (fI = LI[II.name]) || void 0 === fI ? void 0 : fI.rootName) && void 0 !== AI ? AI : II.name,
        UI = null !== (uI = null !== (yI = wI.customDisplayName) && void 0 !== yI ? yI : null === (TI = LI[II.name]) || void 0 === TI ? void 0 : TI.displayName) && void 0 !== uI ? uI : hI(LI, mI);
      let sI = UI;
      const WI = null === (HI = wI.customAttributes) || void 0 === HI ? void 0 : HI.enchantmentTier;
      WI && (sI = (0, KI.ob)(UI, {
        colour: KI.gb[WI]
      }));
      const FI = null !== (vI = null !== (cI = null !== (JI = function(II, LI) {
        var eI;
        if (void 0 === II || null !== (eI = LI.customAttributes) && void 0 !== eI && eI.author) return II;
        const AI = (0, XI.Oc)(II);
        return AI.every((II => "string" === typeof II)) ? II : AI.map((II => "string" === typeof II ? II : {
          icon: II.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(wI.customDescription, wI)) && void 0 !== JI ? JI : null === (BI = LI[II.name]) || void 0 === BI ? void 0 : BI.description) && void 0 !== cI ? cI : null === (pI = LI[mI]) || void 0 === pI ? void 0 : pI.description) && void 0 !== vI ? vI : "";
      let lI = FI;
      if (null !== (zI = wI.customAttributes) && void 0 !== zI && zI.enchantments) lI = (0, GI.e)(FI, wI.customAttributes.enchantments, wI.customAttributes.enchantmentData);
      else if (eI[mI]) lI = (0, KI.ob)(FI), lI.push({
        str: "\n"
      }), lI.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (dI = wI.customAttributes) && void 0 !== dI && dI.mobSettings) {
        var nI, DI;
        const II = wI.customAttributes.mobSettings;
        var OI, MI;
        if (lI = [], (0, aI.G)(wI.customAttributes.health) || (lI.push({
            str: "\n"
          }), lI.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), lI.push({
            str: " "
          }), lI.push({
            str: wI.customAttributes.health.toString()
          }), (0, aI.G)(II.maxHealth) || (lI.push({
            str: "/"
          }), lI.push({
            str: II.maxHealth.toString()
          }))), !(0, aI.G)(II.attackDamage) && II.attackDamage > 0 && (lI.push({
            str: "\n"
          }), lI.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), lI.push({
            str: " "
          }), lI.push({
            str: II.attackDamage.toString()
          })), !(0, aI.G)(II.secondaryAttackDamage) && II.secondaryAttackDamage > 0 && (lI.push({
            str: "\n"
          }), lI.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), lI.push({
            str: " "
          }), lI.push({
            str: II.secondaryAttackDamage.toString()
          })), (0, aI.G)(II.baseRunningSpeed) || (lI.push({
            str: "\n"
          }), lI.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), lI.push({
            str: " "
          }), lI.push({
            str: II.baseRunningSpeed.toFixed(2)
          })), "Saddled" === II.metaInfo) lI.push({
          str: "\n"
        }), lI.push({
          str: {
            translationKey: "general:has"
          }
        }), lI.push({
          str: " "
        }), lI.push({
          icon: null !== (OI = null === (MI = II.tameInfo) || void 0 === MI ? void 0 : MI.saddleItemName) && void 0 !== OI ? OI : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (lI.push({
            str: "\n"
          }), lI.push({
            str: "\n"
          }), II.petInfo && null !== (nI = II.tameInfo) && void 0 !== nI && nI.supportsFriendship) {
          const LI = SI.e.getIconsFromFriendshipPoints(II.petInfo.friendshipPoints);
          for (const II of LI) lI.push({
            icon: II,
            style: {
              fontSize: "1.5em"
            }
          });
          lI.push({
            str: "\n"
          });
          const eI = SI.e.getMobHungerLevel(II.petInfo.lastFedAt);
          for (const II of SI.e.hungerLevelIcons[eI]) lI.push({
            icon: II,
            style: {
              fontSize: "1.5em"
            }
          });
          lI.push({
            str: " "
          }), lI.push({
            str: SI.e.hungerLevelTranslations[eI],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (II.tameInfo && null !== (DI = II.tameInfo) && void 0 !== DI && DI.supportsFriendship) {
          var NI, ZI;
          let LI = null !== (NI = II.tameInfo.likedFoods) && void 0 !== NI ? NI : [];
          lI.push({
            str: "\n"
          }), lI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: SI.e.feedTextColours[SI.e.MobFoodType.Superliked]
            }
          }), lI.push({
            str: " "
          }), null !== (ZI = II.petInfo) && void 0 !== ZI && ZI.superlikedFoodKnown ? (lI.push({
            icon: II.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), LI = LI.filter((LI => LI !== II.petInfo.superlikedFood))) : lI.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), lI.push({
            str: "\n"
          }), lI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: SI.e.feedTextColours[SI.e.MobFoodType.Liked]
            }
          }), lI.push({
            str: " "
          });
          for (const II of LI) lI.push({
            icon: II,
            style: {
              fontSize: "1.5em"
            }
          });
          lI.push({
            str: "\n"
          }), lI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: SI.e.feedTextColours[SI.e.MobFoodType.Neutral]
            }
          }), lI.push({
            str: " "
          });
          for (const eI of null !== (jI = II.tameInfo.neutralFoods) && void 0 !== jI ? jI : []) {
            var jI;
            lI.push({
              icon: eI,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          lI.push({
            str: "\n"
          }), lI.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: SI.e.feedTextColours[SI.e.MobFoodType.Disliked]
            }
          }), lI.push({
            str: " "
          });
          for (const eI of null !== (QI = II.tameInfo.dislikedFoods) && void 0 !== QI ? QI : []) {
            var QI;
            lI.push({
              icon: eI,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        lI.length > 0 ? (lI.shift(), lI.unshift(...(0, KI.ob)(FI))) : lI = (0, KI.ob)(FI)
      }
      return {
        name: sI,
        desc: lI,
        fontStyle: null !== (CI = wI.customAttributes) && void 0 !== CI && CI.author ? "italic" : "normal"
      }
    }

    function zI(II, LI, eI, AI) {
      const XI = uI(II, eI),
        aI = uI(II, AI);
      if (!XI) return !1;
      const KI = LI[XI.name].armourReduction,
        SI = LI[aI.name].armourReduction;
      if (SI === KI) {
        var fI, GI, yI, TI;
        const II = null !== (fI = null === (GI = XI.attributes.customAttributes) || void 0 === GI ? void 0 : GI.enchantmentTier) && void 0 !== fI ? fI : "Tier 0",
          LI = null !== (yI = null === (TI = aI.attributes.customAttributes) || void 0 === TI ? void 0 : TI.enchantmentTier) && void 0 !== yI ? yI : "Tier 0";
        return parseInt(II.replace("Tier ", "")) >= parseInt(LI.replace("Tier ", ""))
      }
      return KI > SI
    }

    function dI(II) {
      let LI;
      if ("number" === typeof II) {
        const eI = document.querySelector(`[data-inven-idx="${II}"]`);
        if (!eI) return null;
        LI = eI.getBoundingClientRect()
      } else LI = II.getBoundingClientRect();
      return {
        x: LI.left + LI.width / 2,
        y: LI.top + LI.height / 2
      }
    }
  },
  39065: (II, LI, eI) => {
    eI.d(LI, {
      b: () => HI,
      e: () => vI,
      i: () => cI
    });
    var AI = eI(1533),
      XI = eI(73),
      aI = eI(39069),
      KI = eI(1702),
      SI = eI(6828),
      fI = eI(4075),
      GI = eI(121),
      uI = eI(2593),
      yI = eI(1864),
      TI = eI(1336);

    function HI(II) {
      let {
        show: LI,
        onClose: eI
      } = II;
      const {
        requestedGameNameWithVariation: XI,
        lobbyName: aI,
        shownLobbyName: KI
      } = (0, uI.m)("connectedGame"), HI = (0, fI.e)(XI, aI, !1);
      return GI.featureFlags.canUseInviteLinks && (0, TI.jsx)(SI.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: LI,
        close: eI,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, TI.jsxs)(AI.b, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, TI.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, TI.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, TI.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === HI ? (0, TI.jsx)(yI.e, {}) : HI, (0, TI.jsx)("br", {}), "Lobby Name: ", KI, (0, TI.jsx)("br", {}), (0, TI.jsx)("br", {}), (0, TI.jsx)("br", {}), (0, TI.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, TI.jsx)(vI, {})]
        })
      })
    }

    function vI() {
      var II;
      const LI = null !== (II = cI(GI.featureFlags.canUseInviteLinks)) && void 0 !== II ? II : "Loading Link...";
      return GI.featureFlags.canUseInviteLinks && (0, TI.jsx)(aI.c, {
        text: LI
      })
    }

    function cI(II) {
      const [LI, eI] = (0, XI.useState)(null);
      return (0, XI.useEffect)((() => {
        if (!II) return;
        let LI = !0;
        return (0, KI.C)().then((II => {
          LI && eI(II)
        })).catch((II => {
          console.error("Failed to get invite link:", II)
        })), () => {
          LI = !1
        }
      }), [II]), LI
    }
  },
  39005: (II, LI, eI) => {
    eI.d(LI, {
      e: () => BI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(97),
      SI = eI(39010),
      fI = eI(38995),
      GI = eI(10203),
      uI = eI(5136),
      yI = eI(4953),
      TI = eI(1360),
      HI = eI(39018),
      vI = eI(1114),
      cI = eI(5144),
      JI = eI(1336);

    function BI(II) {
      let {
        tabs: LI,
        value: eI,
        onChange: AI,
        ariaLabel: BI,
        reselectable: hI,
        rowRef: pI,
        swipeable: zI = !1,
        dropdown: dI = !1
      } = II;
      const CI = (0, aI.useRef)(null),
        wI = null !== pI && void 0 !== pI ? pI : CI,
        {
          tabs: mI,
          body: UI,
          pageTabs: sI
        } = (0, aI.useContext)(fI.h);
      (0, GI.d)(UI, zI && null !== mI, (II => {
        const XI = LI.findIndex((II => II.value === eI)),
          aI = LI[XI + II];
        void 0 !== aI && AI(aI.value)
      }));
      const WI = (0, vI.m)(TI.q),
        FI = LI.length > 1 && (WI || dI || sI),
        lI = sI && LI.length < 2;
      if ((0, HI.d)(wI, {
          attached: null !== mI && !lI
        }), (0, aI.useLayoutEffect)((() => {
          const II = wI.current,
            LI = null === II || void 0 === II ? void 0 : II.querySelector(".SegmentedToggleOptionSelected");
          II && LI && (0, cI.e)(II, LI, "x")
        }), [eI, mI, wI, FI]), null === mI || lI) return null;
      const nI = LI.map((II => ({
        value: II.value,
        label: (0, JI.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": II.value,
          children: [(0, JI.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, JI.jsx)(SI.e, {
              icon: II.icon
            })
          }), (0, JI.jsx)("span", {
            className: "MenuBarTabLabel",
            children: II.label
          })]
        }),
        ariaLabel: II.label
      })));
      return (0, KI.createPortal)((0, JI.jsxs)("div", {
        ref: wI,
        className: XI()({
          MenuBarTabsDropdown: FI,
          MenuBarTabs: !FI
        }),
        children: [FI && (0, JI.jsx)(uI.c, {
          options: nI,
          value: eI,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: II => {
            AI(II.value)
          }
        }), !FI && (0, JI.jsx)(yI.b, {
          options: nI,
          value: eI,
          padTabs: "2",
          ariaLabel: BI,
          reselectable: hI,
          onChange: AI
        })]
      }), mI)
    }
  },
  39001: (II, LI, eI) => {
    eI.d(LI, {
      b: () => vI,
      c: () => cI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(38995),
      SI = eI(39005),
      fI = eI(39024),
      GI = eI(39026),
      uI = eI(1360),
      yI = eI(1114),
      TI = eI(5144),
      HI = eI(1336);
    const vI = (0, aI.forwardRef)((function(II, LI) {
      let {
        className: eI,
        bleed: AI = !1,
        clearFoot: aI = !1,
        ...KI
      } = II;
      return (0, HI.jsx)("div", {
        ref: LI,
        className: XI()("FullScreenMenu", {
          FullScreenMenuBleed: AI,
          FullScreenMenuClearFoot: aI
        }, eI),
        ...KI
      })
    }));

    function cI(II) {
      let {
        tabs: LI,
        value: eI,
        onChange: AI,
        ariaLabel: vI,
        reselectable: cI = !1,
        swipeable: JI = !1,
        tabsRef: BI,
        tallTabs: hI = !1,
        children: pI
      } = II;
      const zI = (0, yI.m)(uI.g),
        {
          pageTabs: dI
        } = (0, aI.useContext)(KI.h);
      (0, KI.k)(!zI && !dI);
      const CI = (0, aI.useRef)(null),
        wI = (0, aI.useCallback)((II => {
          CI.current = II, null === BI || void 0 === BI || BI(II)
        }), [BI]);
      return (0, aI.useLayoutEffect)((() => {
        const II = CI.current,
          LI = null === II || void 0 === II ? void 0 : II.querySelector(".ActiveMenuSideBarBodyTab");
        II && LI && (0, TI.e)(II, LI, "y")
      }), [eI, zI]), (0, HI.jsxs)("div", {
        className: XI()("TabbedMenu", {
          TabbedMenuTabsInBar: zI,
          TabbedMenuUnderBar: dI && !zI
        }),
        children: [zI && (0, HI.jsx)(SI.e, {
          tabs: LI,
          value: eI,
          onChange: AI,
          ariaLabel: vI,
          reselectable: cI,
          swipeable: JI,
          dropdown: !0
        }), !zI && (0, HI.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!dI && (0, HI.jsx)(fI.e, {
            place: "tabs"
          }), (0, HI.jsx)("div", {
            ref: wI,
            className: "TabbedMenuTabs",
            children: (0, HI.jsx)(GI.d, {
              items: LI.map((II => ({
                id: II.value,
                title: II.label,
                icon: II.icon,
                redDot: !1
              }))),
              selectedItemId: eI,
              ariaLabel: vI,
              onClick: II => {
                (II !== eI || cI) && AI(II)
              },
              tall: hI
            })
          })]
        }), (0, HI.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: pI
        })]
      })
    }
  },
  39024: (II, LI, eI) => {
    eI.d(LI, {
      d: () => cI,
      e: () => JI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(26),
      SI = eI(12776),
      fI = eI(1315),
      GI = eI(1332),
      uI = eI(1326),
      yI = eI(1438),
      TI = eI(1771),
      HI = eI(1853),
      vI = eI(1336);

    function cI(II) {
      let {
        className: LI,
        labelClassName: eI,
        quiet: AI,
        titled: XI,
        analyticsClick: aI
      } = II;
      const {
        t: KI
      } = (0, yI.C)(), fI = KI("settingsMenu:exitGame");
      return (0, vI.jsx)(HI.N, {
        quiet: AI,
        className: LI,
        analyticsClick: aI,
        title: XI ? fI : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, SI.d)()
        },
        children: (0, vI.jsxs)("span", {
          className: eI,
          children: [(0, vI.jsx)(TI.d, {
            name: "right-from-bracket"
          }), (0, vI.jsx)("span", {
            className: "LeaveLobbyText",
            children: fI
          })]
        })
      })
    }
    const JI = (0, AI.memo)((function(II) {
      let {
        place: LI
      } = II;
      const {
        gameState: eI
      } = (0, KI.n)(["gameState"]), AI = (0, uI.D)((0, GI.d)((0, fI.l)()));
      return "inGame" !== eI || "page" !== (null === AI || void 0 === AI ? void 0 : AI.kind) ? null : (0, vI.jsx)(cI, {
        quiet: !0,
        className: aI()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === LI,
          MenuPageLeaveOnTabs: "tabs" === LI
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === LI,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, uI.q)(AI)
        }
      })
    }))
  },
  39397: (II, LI, eI) => {
    eI.d(LI, {
      e: () => JI,
      h: () => BI,
      l: () => fI,
      m: () => uI,
      n: () => TI,
      o: () => cI
    });
    var AI = eI(73),
      XI = eI(1570),
      aI = eI(26);
    let KI = !1;
    const SI = new XI.d;

    function fI() {
      const [II, LI] = (0, AI.useState)(KI);
      return (0, AI.useEffect)((() => (LI(KI), SI.add(LI))), []), II
    }
    const GI = 800;

    function uI(II) {
      return pI(II + GI)
    }
    const yI = 600;

    function TI(II) {
      return pI(II + yI)
    }
    let HI = 0,
      vI = 0;

    function cI(II) {
      (0, AI.useEffect)((() => {
        if (II) return hI(HI + 1, vI), () => {
          hI(HI - 1, vI)
        }
      }), [II])
    }

    function JI(II) {
      (0, AI.useEffect)((() => {
        if (II) return aI.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          aI.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [II])
    }

    function BI(II) {
      (0, AI.useEffect)((() => {
        if (II) return hI(HI, vI + 1), () => {
          hI(HI, vI - 1)
        }
      }), [II])
    }

    function hI(II, LI) {
      HI = II, vI = LI, aI.e.set({
        isUiHiddenByPostMatch: II > 0
      });
      const eI = II + LI > 0;
      eI !== KI && (KI = eI, SI.forEach((II => {
        II(eI)
      })))
    }

    function pI(II) {
      const [LI, eI] = (0, AI.useState)(null);
      return (0, AI.useEffect)((() => {
        const LI = II - performance.now();
        if (LI <= 0) return void eI(II);
        const AI = window.setTimeout((() => {
          eI(II)
        }), LI);
        return () => {
          window.clearTimeout(AI)
        }
      }), [II]), LI === II || performance.now() >= II
    }
  },
  39158: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(2593),
      SI = eI(1336);

    function fI(II) {
      const LI = Math.floor(II / 3600),
        eI = Math.floor(II % 3600 / 60),
        AI = Math.floor(II % 60),
        XI = `${eI.toString().padStart(2,"0")}:${AI.toString().padStart(2,"0")}`;
      return LI > 0 ? `${LI}:${XI}` : XI
    }
    const GI = (0, AI.memo)((function(II) {
      let {
        className: LI
      } = II;
      const {
        recording: eI,
        seconds: AI
      } = (0, KI.m)("replayRecorder");
      return eI ? (0, SI.jsxs)("div", {
        className: aI()("RecordingIndicator", LI),
        "data-camera-keeper": "",
        children: [(0, SI.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, SI.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, SI.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: fI(AI)
        })]
      }) : null
    }))
  },
  39389: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      c: () => SI,
      f: () => KI
    });
    var AI = eI(1736),
      XI = eI(9938);
    const aI = "Failed to load recording";

    function KI(II, LI, eI) {
      var aI;
      console.error(LI), AI.NotificationProvider.showAlertPopup({
        title: II,
        subtitle: null !== (aI = (0, XI.h)(LI)) && void 0 !== aI ? aI : eI,
        confirmText: "OK"
      })
    }

    function SI(II) {
      KI(aI, II, XI.b.cantOpen.text)
    }
  },
  39386: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI
    });
    var AI = eI(2593),
      XI = eI(6448);

    function aI() {
      const II = (0, XI.j)(),
        LI = (0, AI.i)("replay", (II => null !== II));
      return II || LI
    }
  },
  39362: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1336);
    const KI = 21,
      SI = 2 * Math.PI * KI;

    function fI(II) {
      let {
        tier: LI,
        state: eI,
        progress: AI,
        size: fI = "large"
      } = II;
      const GI = XI()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === fI,
        SeasonPassTierNodeLarge: "large" === fI,
        SeasonPassTierNodeReached: "reached" === eI,
        SeasonPassTierNodeEarning: "earning" === eI
      });
      if ("earning" !== eI || "large" === fI) return (0, aI.jsx)("span", {
        className: GI,
        children: (0, aI.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: LI
        })
      });
      const uI = Math.max(0, Math.min(1, AI));
      return (0, aI.jsxs)("span", {
        className: GI,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * uI),
        children: [(0, aI.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, aI.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, aI.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: KI
          }), (0, aI.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: KI,
            strokeDasharray: `${uI*SI} ${SI}`,
            transform: "rotate(-90 28 28)"
          }), (0, aI.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, aI.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: LI
        })]
      })
    }
  },
  7911: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(7862),
      SI = eI(1864),
      fI = eI(1438),
      GI = eI(5989),
      uI = eI(6135),
      yI = eI(1771),
      TI = eI(5993),
      HI = eI(7917),
      vI = eI(7936),
      cI = eI(1336);

    function JI(II) {
      let {
        folderName: LI,
        onTexturePackUpdated: XI,
        disabled: JI = !1,
        maxFileSizeMb: BI,
        packOwner: hI
      } = II;
      const {
        t: pI
      } = (0, fI.C)(), [zI, dI] = (0, AI.useState)(!1), [CI, wI] = (0, AI.useState)(null), [mI, UI] = (0, AI.useState)(null), sI = (0, AI.useRef)(null);
      async function WI(II) {
        dI(!0);
        try {
          const LI = await (0, GI.j)(II);
          if ("customGame" === hI && (0, uI.i)(LI)) return void wI(pI(uI.c));
          if (void 0 !== BI) {
            const II = JSON.stringify(LI).length / 1048576;
            if (II > BI) return void wI(pI("customTexturePack:packTooBig", {
              size: II.toFixed(1),
              max: BI
            }))
          }
          wI(null), UI(null), XI(LI), sI.current = LI,
            function(II, LI) {
              const AI = II.modelOverrides;
              AI && eI.e(298).then((() => eI(39426))).then((eI => {
                let {
                  packDisplayName: XI,
                  refusedPackModels: aI,
                  packModelSummary: KI
                } = eI;
                const SI = XI(II.metaData);
                LI(KI(SI, aI(SI, AI, !1)))
              })).catch((II => {
                console.error("Checking the texture pack's models failed:", II)
              }))
            }(LI, (II => {
              sI.current === LI && UI(II)
            }))
        } catch (LI) {
          if (LI instanceof TI.d) {
            const II = "customTexturePack:invalidPack" !== LI.translationKey || (0, vI.h)() ? LI.translationKey : "customTexturePack:invalidPackZip";
            wI((0, HI.h)(pI, II, LI.params))
          } else console.error("Couldn't read the texture pack", LI), wI(pI("customTexturePack:errorTitle"))
        } finally {
          dI(!1)
        }
      }
      const {
        getRootProps: FI,
        getInputProps: lI,
        isDragActive: nI,
        open: DI
      } = (0, KI.e)({
        onDrop: WI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: JI
      });
      return (0, cI.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, cI.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [pI("settingsMenu:customTextureWarning"), ".", (0, cI.jsx)("br", {}), pI("settingsMenu:viewDocumentation"), ":", " ", (0, cI.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), CI && (0, cI.jsxs)("div", {
          className: "CustomTextureError",
          children: [pI("general:error"), ": ", CI]
        }), mI && (0, cI.jsx)("div", {
          className: "CustomTextureError",
          children: mI
        }), (0, cI.jsxs)("div", {
          ...FI({
            className: aI()("CustomTextureFolderUpload", {
              ActiveDrag: nI,
              Disabled: JI
            })
          }),
          children: [(0, cI.jsx)("input", {
            ...lI({
              webkitdirectory: "true"
            })
          }), zI && (0, cI.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, cI.jsx)(SI.e, {})
          }), !zI && !nI && LI && (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, cI.jsx)(yI.d, {
                name: "folder-image"
              })
            }), (0, cI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: LI
            })]
          }), !zI && (nI || !LI) && (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, cI.jsx)(yI.d, {
                name: "up-from-bracket"
              })
            }), (0, cI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: pI((0, vI.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !zI && (0, cI.jsx)(vI.e, {
            disabled: JI,
            openFolderPicker: DI,
            onFiles: II => {
              WI(II)
            }
          })]
        })]
      })
    }
  },
  7936: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      h: () => GI
    });
    var AI = eI(73),
      XI = eI(1853),
      aI = eI(1438),
      KI = eI(121),
      SI = eI(5923),
      fI = eI(1336);

    function GI() {
      return !(0, KI.isMobile)()
    }

    function uI(II) {
      let {
        disabled: LI,
        openFolderPicker: eI,
        onFiles: KI
      } = II;
      const {
        t: uI
      } = (0, aI.C)(), yI = (0, AI.useRef)(null);
      return (0, fI.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, fI.jsx)("input", {
          ref: yI,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(II) {
            const LI = Array.from(II.target.files);
            II.target.value = "", KI(LI)
          }
        }), GI() && (0, fI.jsx)(XI.f, {
          disabled: LI,
          onClick: eI,
          children: uI("general:chooseFolder")
        }), (0, fI.jsx)(XI.f, {
          disabled: LI,
          onClick: () => {
            (0, SI.c)(yI.current)
          },
          children: uI("general:chooseZip")
        })]
      })
    }
  },
  7903: (II, LI, eI) => {
    eI.d(LI, {
      b: () => cI,
      d: () => JI
    });
    var AI = eI(5989),
      XI = eI(2973),
      aI = eI(73),
      KI = eI(1309),
      SI = eI.n(KI),
      fI = eI(1533),
      GI = eI(1864),
      uI = eI(5982),
      yI = eI(1736),
      TI = eI(7911),
      HI = eI(7940),
      vI = eI(1336);

    function cI() {
      var II;
      const [, LI] = (0, aI.useReducer)((II => II + 1), 0);

      function eI(II) {
        uI.b.setFromJson(II, "player");
        const eI = uI.b.saveTexturePack(),
          AI = uI.b.toJson();
        eI.then((II => {
          II && (0, HI.d)(AI)
        })), LI()
      }
      async function KI(II) {
        if (uI.b.getId() !== II.metaData.id) {
          if (uI.b.getId() === XI.n.CUSTOM && uI.b.getFromFolderName()) {
            const II = yI.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await II.getResult()) return
          }
          eI(II)
        }
      }
      const SI = AI.b,
        fI = [SI, ...Object.values(XI.n).filter((II => II !== SI))];
      return (0, vI.jsx)(vI.Fragment, {
        children: (0, vI.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, vI.jsx)("div", {
            className: "TexturePackList",
            children: fI.map((II => (0, vI.jsx)(JI, {
              id: II,
              isSelected: II === uI.b.getId(),
              setSelected: KI
            }, II)))
          }), uI.b.getId() === XI.n.CUSTOM && (0, vI.jsx)(TI.d, {
            folderName: null !== (II = uI.b.getFromFolderName()) && void 0 !== II ? II : null,
            onTexturePackUpdated: function(II) {
              eI(II)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function JI(II) {
      let {
        id: LI,
        isSelected: eI,
        setSelected: KI,
        disabled: uI = !1
      } = II;
      const [yI, TI] = (0, aI.useState)(!0), [HI, cI] = (0, aI.useState)(""), [JI, BI] = (0, aI.useState)(""), [hI, pI] = (0, aI.useState)(""), zI = (0, aI.useRef)({});
      return (0, aI.useEffect)((() => {
        (0, AI.f)(LI).then((II => {
          var LI;
          II && (zI.current = II, TI(!1), cI(zI.current.metaData.name), BI(zI.current.metaData.author), pI(null !== (LI = zI.current.metaData.previewImage) && void 0 !== LI ? LI : ""))
        })).catch((II => {
          console.warn(`Failed to fetch texture pack ${LI}`, II)
        }))
      }), [LI]), (0, vI.jsxs)(fI.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": uI || void 0,
        className: SI()("TexturePack", {
          Selected: eI,
          Custom: LI === XI.n.CUSTOM,
          Disabled: uI
        }),
        onClick: () => {
          yI || uI || KI(zI.current)
        },
        children: [(0, vI.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: hI ? `url(${hI})` : void 0
          }
        }), yI && (0, vI.jsx)("div", {
          className: "TexturePackName",
          children: (0, vI.jsx)(GI.e, {})
        }), !yI && HI && (0, vI.jsx)("div", {
          className: "TexturePackName",
          children: HI
        }), !yI && JI && (0, vI.jsx)("div", {
          className: "TexturePackAuthor",
          children: JI
        })]
      })
    }
  },
  7917: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      e: () => KI,
      h: () => aI
    });
    var AI = eI(7926);
    const XI = [II => II.strict ? "strict" : "nonStrict", II => II.program];

    function aI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const AI = {};
      for (const XI in eI) AI[XI] = `\0${XI}\0`;
      return II(LI, AI).replace(/\0(\w+)\0/g, ((II, LI) => eI[LI]))
    }

    function KI(II) {
      return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
    }

    function SI(II) {
      const LI = new Map(II.map((II => [fI(II).join("."), II])));
      if (0 === LI.size) return [];
      const eI = uI([...LI.values()]);
      return 0 === eI[0].length ? [] : eI
    }

    function fI(II) {
      return XI.map((LI => LI(II)))
    }
    const GI = XI.map((II => new Set(AI.f.map(II)).size));

    function uI(II) {
      const LI = XI.map((LI => new Set(II.map(LI)))),
        eI = LI.reduce(((II, LI) => II * LI.size), 1),
        AI = LI.every(((II, LI) => 1 === II.size || II.size === GI[LI]));
      if (eI === II.length && AI) return [XI.filter(((II, eI) => 1 === LI[eI].size)).map((LI => LI(II[0])))];
      let aI = null;
      for (let KI = 0; KI < XI.length; KI++) {
        if (1 === LI[KI].size) continue;
        const eI = yI(II, XI[KI]).flatMap(uI);
        (null === aI || eI.length < aI.length) && (aI = eI)
      }
      return aI
    }

    function yI(II, LI) {
      const eI = new Map;
      for (const XI of II) {
        var AI;
        const II = LI(XI);
        eI.set(II, [...null !== (AI = eI.get(II)) && void 0 !== AI ? AI : [], XI])
      }
      return [...eI.values()]
    }
  },
  39069: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI
    });
    var AI = eI(5282),
      XI = eI(1438),
      aI = eI(5322),
      KI = eI(1853),
      SI = eI(1336);

    function fI(II) {
      let {
        text: LI,
        shareLabel: eI
      } = II;
      const {
        t: fI
      } = (0, XI.C)(), [GI, uI] = (0, aI.i)(), yI = void 0 !== eI && (0, aI.e)();
      return (0, SI.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, SI.jsx)("div", {
          className: "CopyTextRowText",
          children: LI
        }), (0, SI.jsx)(KI.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            yI ? (0, aI.g)(LI, {
              useShareSheet: !0,
              onOutcome: II => {
                "copied" === II && uI()
              }
            }) : ((0, AI.f)(LI).catch((II => {
              console.error("Failed to copy text:", II)
            })), uI())
          },
          disabled: GI,
          children: GI ? fI("general:copied") : yI ? eI : fI("general:copy")
        })]
      })
    }
  },
  39026: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1771),
      KI = eI(2798),
      SI = eI(1853),
      fI = eI(39010),
      GI = eI(1336);

    function uI(II) {
      let {
        items: LI,
        link: eI,
        onClick: AI,
        selectedItemId: uI,
        padStartsOnTab: yI = !0,
        ariaLabel: TI,
        tall: HI = !1
      } = II;
      return (0, GI.jsxs)("div", {
        className: XI()("MenuSideBarBody", {
          MenuSideBarBodyTall: HI
        }),
        "data-pad-tabs": "2",
        children: [(0, GI.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": TI,
          children: LI.map((II => (0, GI.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": II.id,
            "data-pad-selected": uI === II.id ? "true" : void 0,
            "data-pad-default-focus": yI && uI === II.id || void 0,
            "aria-pressed": uI === II.id,
            className: XI()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: uI === II.id
            }),
            onMouseDown: SI.bb,
            onClick: () => {
              AI(II.id)
            },
            children: [void 0 !== II.icon && (0, GI.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, GI.jsx)(fI.e, {
                icon: II.icon
              })
            }), (0, GI.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: II.title
            }), II.redDot && (0, GI.jsx)(KI.e, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, II.id)))
        }), eI && (0, GI.jsxs)("div", {
          ...(0, SI.fb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: eI.onClick,
          children: [(0, GI.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, GI.jsx)(aI.d, {
              name: eI.faIcon
            })
          }), (0, GI.jsx)("div", {
            children: eI.title
          }), (0, GI.jsx)(aI.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39252: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI
    });
    var AI = eI(733),
      XI = eI(2593),
      aI = eI(4126),
      KI = eI(4075);

    function SI() {
      const {
        requestedGameNameWithVariation: II,
        gameNameWithVariation: LI,
        lobbyName: eI
      } = (0, XI.m)("connectedGame"), SI = (0, KI.e)(II, eI, !1), fI = (0, aI.j)("customVariationTitle") || (0, AI.v)(LI || II || "");
      return null !== SI && fI ? `${SI} ${fI}` : SI
    }
  },
  39373: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(73),
      XI = eI(26),
      aI = eI(1840);

    function KI(II) {
      const [LI, eI] = (0, AI.useState)((() => XI.e.get("clientEscMenuOptions")[II]));
      return (0, aI.i)("appManagerUpdated|clientEscMenuOptions", (LI => {
        eI(LI[II])
      })), LI
    }
  },
  10065: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI
    });
    var AI = eI(73),
      XI = eI(42);

    function aI(II, LI) {
      var eI;
      const [aI, KI] = (0, AI.useState)(null !== (eI = XI.g.getItem(II)) && void 0 !== eI ? eI : LI);
      return [aI, LI => {
        XI.g.setItem(II, LI), KI(LI)
      }]
    }
  },
  39258: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI
    });
    var AI = eI(73),
      XI = eI(915);
    const aI = 2e3,
      KI = 1e3;

    function SI(II) {
      let {
        idleOnly: LI = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [eI, SI] = (0, AI.useState)(II);
      return II && !eI && SI(!0), (0, AI.useEffect)((() => {
        if (eI) return;
        if (LI) return (0, XI.c)() ? (0, XI.f)((() => {
          SI(!0)
        })) : void 0;
        let II = !0;
        const AI = () => {
            II && (II = !1, SI(!0))
          },
          fI = "function" === typeof window.requestIdleCallback,
          GI = fI ? window.requestIdleCallback(AI, {
            timeout: aI
          }) : void 0,
          uI = setTimeout(AI, fI ? aI : KI);
        return () => {
          II = !1, clearTimeout(uI), void 0 !== GI && window.cancelIdleCallback(GI)
        }
      }), [eI, LI]), eI
    }
  },
  39380: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(73);

    function XI(II, LI) {
      (0, AI.useLayoutEffect)((() => {
        if (!LI) return;
        const eI = document.documentElement.classList;
        return eI.add(II), () => {
          eI.remove(II)
        }
      }), [II, LI])
    }
  },
  39018: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    var AI = eI(73);

    function XI(II) {
      let {
        attached: LI = !0,
        onWheel: eI
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const XI = (0, AI.useRef)(eI);
      XI.current = eI, (0, AI.useEffect)((() => {
        if (!LI) return;
        const eI = II.current;

        function AI(II) {
          var LI;
          null === (LI = XI.current) || void 0 === LI || LI.call(XI), Math.abs(II.deltaY) <= Math.abs(II.deltaX) || eI.scrollWidth <= eI.clientWidth || (II.preventDefault(), eI.scrollLeft += II.deltaY)
        }
        return eI.addEventListener("wheel", AI, {
          passive: !1
        }), () => {
          eI.removeEventListener("wheel", AI)
        }
      }), [II, LI])
    }
  },
  39224: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      e: () => yI
    });
    var AI = eI(12660),
      XI = eI(29),
      aI = eI(1840),
      KI = eI(39208),
      SI = eI(39213);
    const fI = "bedwarsShopKey";
    let GI = null;

    function uI(II, LI) {
      const eI = (0, SI.L)(II, (II => (0, KI.i)(LI, II, (0, AI.d)(II, null))));
      JSON.stringify(eI) !== JSON.stringify(GI) && (GI = eI, XI.i.zy(fI, eI, !0))
    }

    function yI() {
      return (0, aI.m)(fI, GI)
    }
  },
  39213: (II, LI, eI) => {
    eI.d(LI, {
      $: () => pI,
      A: () => GI,
      E: () => uI,
      H: () => WI,
      I: () => BI,
      L: () => nI,
      P: () => mI,
      T: () => wI,
      X: () => dI,
      d: () => JI,
      g: () => fI,
      k: () => TI,
      o: () => UI,
      p: () => HI,
      t: () => CI,
      w: () => yI
    });
    var AI = eI(39216),
      XI = eI(39208),
      aI = eI(1360);
    const KI = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      SI = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function fI(II, LI) {
      return (0, aI.q)(II, LI) ? "upright" : (0, aI.i)(II, LI) ? "phone" : "wide"
    }

    function GI(II) {
      return null === II || "recycle" === II
    }

    function uI(II) {
      return "done" === II || "lost" === II
    }

    function yI(II) {
      return Object.keys(II).some((LI => !!II[LI].bedwars))
    }

    function TI(II) {
      const LI = [],
        eI = [];
      for (const AI of (0, XI.r)(II)) {
        const XI = II[AI].bedwars;
        XI ? LI.push({
          categoryKey: AI,
          tab: XI.tab
        }) : eI.push({
          categoryKey: AI,
          tab: null
        })
      }
      return [...LI, ...eI]
    }

    function HI(II) {
      return TI(II).map((II => {
        let {
          categoryKey: LI
        } = II;
        return LI
      }))
    }

    function vI(II, LI) {
      var eI, AI;
      return null !== (eI = null === (AI = TI(II).find((II => {
        let {
          tab: eI
        } = II;
        return LI(eI)
      }))) || void 0 === AI ? void 0 : AI.categoryKey) && void 0 !== eI ? eI : null
    }

    function cI(II) {
      for (const eI in II) {
        var LI;
        const AI = null === (LI = II[eI].bedwars) || void 0 === LI ? void 0 : LI.grid;
        if (AI) return AI
      }
      return null
    }

    function JI(II, LI) {
      const eI = cI(II);
      return eI ? "upright" === LI ? {
        ...SI,
        columns: eI.uprightColumns,
        fullTiles: !0
      } : "phone" === LI ? {
        columns: eI.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...KI,
        columns: eI.columns
      } : "upright" === LI ? SI : KI
    }

    function BI(II, LI) {
      return cI(II) ? LI.maxRows : Math.min(LI.maxRows, function(II, LI) {
        let {
          columns: eI
        } = LI, AI = 1;
        for (const {
            categoryKey: XI,
            tab: aI
          }
          of TI(II)) GI(aI) || (AI = Math.max(AI, zI(II[XI].items, eI)));
        return AI
      }(II, LI))
    }

    function hI(II, LI, eI) {
      const AI = new Map;
      for (const {
          categoryKey: XI,
          tab: aI
        }
        of TI(II)) {
        if (GI(aI)) continue;
        const KI = II[XI].items,
          SI = Math.max(1, zI(KI, LI.columns, dI(II, XI, eI))),
          fI = CI(KI) ? SI : 0;
        AI.set(`${SI}:${fI}`, {
          rows: SI,
          chipRows: fI
        })
      }
      return [...AI.values()]
    }

    function pI(II, LI, eI) {
      return `max(${[{rows:BI(II,LI),chipRows:0},...hI(II,LI,eI)].map((II=>{let{rows:LI,chipRows:eI}=II;return`
      $ {
        LI
      }*
      var (--bwTileH) + $ {
        eI
      }*
      var (--bwChipH) + $ {
        LI - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function zI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const AI = null !== eI && void 0 !== eI ? eI : Math.ceil(mI(II).length / LI);
      return UI(II).length > 0 ? AI + 1 : AI
    }

    function dI(II, LI, eI) {
      var AI;
      const XI = cI(II);
      return "upright" === eI && XI && null !== (AI = II[LI].bedwars) && void 0 !== AI && AI.transposeUpright ? XI.columns : null
    }

    function CI(II) {
      return Object.values(II).some((II => {
        var LI;
        return void 0 !== (null === (LI = II.bedwars) || void 0 === LI ? void 0 : LI.chipIn)
      }))
    }

    function wI(II, LI) {
      const eI = II.bedwars;
      return null !== eI && void 0 !== eI && eI.lost ? "lost" : !1 === II.canBuy || null !== eI && void 0 !== eI && eI.tiers && eI.tiers.owned >= eI.tiers.total ? "done" : LI ? "buy" : "short"
    }

    function mI(II) {
      return (0, XI.r)(II).filter((LI => {
        var eI;
        return !(null !== (eI = II[LI].bedwars) && void 0 !== eI && eI.board)
      }))
    }

    function UI(II) {
      const LI = [];
      for (const XI of AI.d)
        for (const AI in II) {
          var eI;
          (null === (eI = II[AI].bedwars) || void 0 === eI ? void 0 : eI.board) === XI && LI.push({
            stat: XI,
            itemKey: AI
          })
        }
      return LI
    }
    const sI = ["quickBuy", "luckyBlocks"];

    function WI(II) {
      return null !== II && sI.includes(II)
    }

    function FI(II) {
      var LI;
      return null !== (LI = vI(II, WI)) && void 0 !== LI ? LI : vI(II, (II => "upgrades" === II))
    }

    function lI(II, LI) {
      const eI = vI(II, WI);
      return null !== eI && Object.values(II[eI].items).some(LI)
    }

    function nI(II, LI) {
      return yI(II) ? {
        opens: FI(II),
        goldDot: lI(II, LI)
      } : null
    }
  },
  39145: (II, LI, eI) => {
    eI.d(LI, {
      e: () => BI
    });
    eI(39147);
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(39136);

    function SI(II, LI) {
      return Math.max(1, Math.round(II * LI))
    }

    function fI(II, LI) {
      const eI = LI * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        AI = function(II, LI) {
          if (II.lines) return SI(II.lineThickness, LI) % 2;
          if (II.dot) return SI(II.dotSize, LI) % 2;
          return GI(II, LI) % 2
        }(II, LI),
        XI = uI(II.lineThickness * eI, AI),
        aI = SI(II.lineLength, eI),
        KI = Math.round(II.gap * eI),
        fI = II.outline > 0 ? SI(II.outline, eI) : 0,
        TI = [];
      if (II.lines && (TI.push({
          x: XI + KI,
          y: 0,
          w: aI,
          h: XI,
          arm: "right"
        }), TI.push({
          x: -KI - aI,
          y: 0,
          w: aI,
          h: XI,
          arm: "left"
        }), TI.push({
          x: 0,
          y: XI + KI,
          w: XI,
          h: aI,
          arm: "down"
        }), II.tStyle || TI.push({
          x: 0,
          y: -KI - aI,
          w: XI,
          h: aI,
          arm: "up"
        }), 0 === KI && TI.push({
          x: 0,
          y: 0,
          w: XI,
          h: XI
        })), II.dot) {
        const LI = uI(II.dotSize * eI, AI),
          aI = II.lines && 0 === KI && II.dotSize > II.lineThickness ? Math.max(LI, XI + 2) : LI,
          SI = (XI - aI) / 2;
        TI.push({
          x: SI,
          y: SI,
          w: aI,
          h: aI
        })
      }
      const HI = TI.map((II => ({
        ...II,
        x: II.x - fI,
        y: II.y - fI,
        w: II.w + 2 * fI,
        h: II.h + 2 * fI
      })));
      let vI = null,
        cI = null;
      if (II.circle) {
        const LI = SI(II.circleThickness, eI),
          aI = function(II, LI) {
            return II + (II % 2 === LI ? 0 : 1)
          }(GI(II, eI), AI),
          KI = (XI - aI) / 2;
        vI = yI(KI, aI, LI), fI > 0 && (cI = yI(KI - fI, aI + 2 * fI, LI + 2 * fI))
      }
      return {
        cell: XI,
        fills: TI,
        outlines: fI > 0 ? HI : [],
        ring: vI,
        ringOutline: cI
      }
    }

    function GI(II, LI) {
      return Math.round(II.circleRadius * LI * 2 + SI(II.circleThickness, LI))
    }

    function uI(II, LI) {
      return Math.max(2 - LI, 2 * Math.round((II - LI) / 2) + LI)
    }

    function yI(II, LI, eI) {
      const AI = 2 * eI >= LI - 1;
      return {
        x: II,
        y: II,
        size: LI,
        border: Math.min(eI, Math.floor(LI / 2)),
        filled: AI
      }
    }
    var TI = eI(1336);
    const HI = 1.4,
      vI = .999,
      cI = .001;

    function JI(II) {
      return String(II ? vI : cI)
    }

    function BI(II) {
      return "classic" === II.settings.style ? (0, TI.jsx)(zI, {
        ...II
      }) : (0, TI.jsx)(WI, {
        ...II
      })
    }
    const hI = .125;

    function pI(II, LI) {
      const eI = {};
      if (II.color !== KI.i.color && (eI.color = (0, KI.o)(II.color)), II.opacity !== KI.i.opacity && (eI.opacity = II.opacity / 100), II.outline !== KI.i.outline || II.outlineColor !== KI.i.outlineColor) {
        const LI = II.outline,
          AI = (0, KI.o)(II.outlineColor);
        eI.textShadow = LI > 0 ? `-${LI}px 0 ${AI}, 0 ${LI}px ${AI}, ${LI}px 0 ${AI}, 0 -${LI}px ${AI}` : "none"
      }
      if (II.size !== KI.i.size) {
        const AI = II.size / 100;
        eI.fontSize = LI ? `calc(max(1.3rem, 18px) * ${AI})` : `calc(1.3rem * ${AI})`, eI.marginTop = `-${hI}em`, eI.transformOrigin = `50% calc(50% + ${hI}em)`
      }
      return eI
    }

    function zI(II) {
      let {
        settings: LI,
        touch: eI,
        inPreview: AI,
        inEditor: KI,
        pressed: SI = !1,
        pressRef: fI
      } = II;
      const GI = (0, aI.useRef)(null),
        uI = (0, aI.useRef)(null),
        yI = void 0 !== fI && LI.growOnClick;
      (0, aI.useLayoutEffect)((() => {
        if (fI && yI) return fI.current = II => {
          GI.current && uI.current && (GI.current.style.opacity = JI(!II), uI.current.style.opacity = JI(II))
        }, () => {
          fI.current = null
        }
      }), [fI, yI]);
      const vI = II => (0, TI.jsx)("div", {
        className: XI()("Crosshair", {
          Touch: eI,
          CrosshairInPreview: AI,
          CrosshairInEditor: KI || AI
        }),
        style: {
          transform: II ? `scale(${HI})` : "scale(1)",
          ...pI(LI, eI)
        },
        children: "+"
      });
      return yI ? (0, TI.jsxs)(TI.Fragment, {
        children: [(0, TI.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: GI,
          style: {
            opacity: JI(!SI)
          },
          children: vI(!1)
        }), (0, TI.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: uI,
          style: {
            opacity: JI(SI)
          },
          children: vI(!0)
        })]
      }) : vI(SI && LI.growOnClick)
    }

    function dI(II, LI) {
      return II / LI + "px"
    }

    function CI(II, LI, eI, AI) {
      return {
        ...UI(II, LI, eI),
        width: dI(II.w, eI),
        height: dI(II.h, eI),
        background: AI
      }
    }

    function wI(II, LI, eI) {
      return {
        left: dI(II.x, LI),
        top: dI(II.y, LI),
        width: dI(II.size, LI),
        height: dI(II.size, LI),
        borderWidth: dI(II.border, LI),
        borderColor: eI,
        background: II.filled ? eI : void 0
      }
    }
    const mI = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function UI(II, LI, eI) {
      const [AI, XI] = II.arm ? mI[II.arm] : [0, 0], aI = Math.round(LI * eI);
      return {
        left: dI(II.x + AI * aI, eI),
        top: dI(II.y + XI * aI, eI)
      }
    }

    function sI(II) {
      return II.arm ? {
        "data-arm": II.arm,
        "data-x": II.x,
        "data-y": II.y
      } : {}
    }

    function WI(II) {
      let {
        settings: LI,
        inPreview: eI,
        inEditor: AI,
        pressed: SI = !1,
        spread: GI,
        spreadRef: uI
      } = II;
      const yI = (0, aI.useRef)(null),
        {
          box: vI,
          dpr: cI
        } = function(II) {
          const [LI, eI] = (0, aI.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, aI.useLayoutEffect)((() => {
            const LI = II.current;
            if (!LI) return;
            const AI = () => {
              const II = LI.getBoundingClientRect(),
                AI = window.devicePixelRatio || 1;
              eI((LI => LI.dpr === AI && LI.box.left === II.left && LI.box.top === II.top && LI.box.width === II.width && LI.box.height === II.height ? LI : {
                box: {
                  left: II.left,
                  top: II.top,
                  width: II.width,
                  height: II.height
                },
                dpr: AI
              }))
            };
            AI();
            const XI = new ResizeObserver(AI);
            return XI.observe(LI), window.addEventListener("resize", AI), window.addEventListener("scroll", AI, !0), () => {
              XI.disconnect(), window.removeEventListener("resize", AI), window.removeEventListener("scroll", AI, !0)
            }
          }), [II]), LI
        }(yI),
        JI = (0, aI.useRef)(cI);
      JI.current = cI;
      const BI = fI(LI, cI, SI && LI.growOnClick ? HI : 1),
        hI = function(II, LI, eI) {
          const AI = Math.round((II.left + II.width / 2) * eI - LI / 2),
            XI = Math.round((II.top + II.height / 2) * eI - LI / 2);
          return {
            x: AI / eI - II.left,
            y: XI / eI - II.top
          }
        }(vI, BI.cell, cI),
        pI = (0, KI.o)(LI.color),
        zI = (0, KI.o)(LI.outlineColor),
        dI = (0, aI.useRef)(0);
      (0, aI.useLayoutEffect)((() => {
        if (uI) return uI.current = II => {
          var LI;
          dI.current = II, null === (LI = yI.current) || void 0 === LI || LI.querySelectorAll("[data-arm]").forEach((LI => {
            Object.assign(LI.style, UI(function(II) {
              return {
                x: Number(II.dataset.x),
                y: Number(II.dataset.y),
                arm: II.dataset.arm
              }
            }(LI), II, JI.current))
          }))
        }, () => {
          uI.current = null
        }
      }), [uI]);
      const mI = null !== GI && void 0 !== GI ? GI : dI.current;
      return (0, TI.jsx)("div", {
        ref: yI,
        className: XI()("CrosshairShapes", {
          CrosshairInPreview: eI,
          CrosshairInEditor: AI || eI,
          CrosshairSpreads: void 0 !== uI
        }),
        children: (0, TI.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: hI.x,
            top: hI.y,
            opacity: LI.opacity / 100
          },
          children: (0, TI.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [BI.ringOutline && (0, TI.jsx)("div", {
              className: "CrosshairRing",
              style: wI(BI.ringOutline, cI, zI)
            }), BI.outlines.map(((II, LI) => (0, TI.jsx)("div", {
              className: "CrosshairPart",
              ...sI(II),
              style: CI(II, mI, cI, zI)
            }, `o${LI}`))), BI.ring && (0, TI.jsx)("div", {
              className: "CrosshairRing",
              style: wI(BI.ring, cI, pI)
            }), BI.fills.map(((II, LI) => (0, TI.jsx)("div", {
              className: "CrosshairPart",
              ...sI(II),
              style: CI(II, mI, cI, pI)
            }, `f${LI}`)))]
          })
        })
      })
    }
  },
  39151: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      i: () => JI,
      m: () => cI
    });
    var AI = eI(39136);
    const XI = "XH1-",
      aI = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      KI = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      SI = ["color", "outlineColor"],
      fI = 1 + 3 * SI.length + KI.length + 1,
      GI = Math.ceil(8 * fI / Math.log2(62)),
      uI = XI.length + GI;

    function yI(II) {
      let LI = 90;
      for (const eI of II) LI = 31 * LI + eI & 255;
      return LI
    }
    const TI = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      HI = BigInt(TI.length);

    function vI(II, LI) {
      let eI = 0n;
      for (const XI of II) {
        const II = TI.indexOf(XI);
        if (II < 0) return null;
        eI = eI * HI + BigInt(II)
      }
      if (eI >> BigInt(8 * LI) !== 0n) return null;
      const AI = [];
      for (let XI = 0; XI < LI; XI++) AI.unshift(Number(0xffn & eI)), eI >>= 8n;
      return AI
    }

    function cI(II) {
      let LI = "shapes" === II.style ? 1 : 0;
      aI.forEach(((eI, AI) => {
        II[eI] && (LI |= 1 << AI + 1)
      }));
      const eI = [LI];
      for (const XI of SI) {
        const LI = (0, AI.k)(XI, II[XI]);
        eI.push(LI >> 16 & 255, LI >> 8 & 255, 255 & LI)
      }
      for (const XI of KI) {
        const {
          min: LI,
          step: aI
        } = AI.e[XI];
        eI.push(Math.round(((0, AI.k)(XI, II[XI]) - LI) / aI))
      }
      return eI.push(yI(eI)), XI + function(II, LI) {
        let eI = 0n;
        for (const XI of II) eI = eI << 8n | BigInt(XI);
        let AI = "";
        for (let XI = 0; XI < LI; XI++) AI = TI[Number(eI % HI)] + AI, eI /= HI;
        return AI
      }(eI, GI)
    }

    function JI(II) {
      for (const LI of II.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${GI}})`, "gi"))) {
        const II = BI(vI(LI[1], fI));
        if (II) return II
      }
      return null
    }

    function BI(II) {
      if (!II || II.length !== fI || yI(II.slice(0, -1)) !== II[II.length - 1]) return null;
      const LI = II[0],
        eI = {
          ...AI.i,
          style: 1 & LI ? "shapes" : "classic"
        };
      aI.forEach(((II, AI) => {
        eI[II] = 0 !== (LI & 1 << AI + 1)
      }));
      let XI = 1;
      for (const AI of SI) eI[AI] = II[XI] << 16 | II[XI + 1] << 8 | II[XI + 2], XI += 3;
      for (const aI of KI) {
        const {
          min: LI,
          step: KI
        } = AI.e[aI];
        eI[aI] = (0, AI.k)(aI, LI + II[XI] * KI), XI++
      }
      return eI
    }
  },
  39136: (II, LI, eI) => {
    eI.d(LI, {
      C: () => KI,
      e: () => AI,
      i: () => XI,
      k: () => aI,
      o: () => GI,
      r: () => fI,
      u: () => uI,
      y: () => SI
    });
    const AI = {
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
      XI = Object.freeze({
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

    function aI(II, LI) {
      var eI;
      const {
        min: aI,
        max: KI,
        step: SI
      } = AI[II];
      if (!Number.isFinite(LI)) return XI[II];
      const fI = (null !== (eI = String(SI).split(".")[1]) && void 0 !== eI ? eI : "").length,
        GI = Number((Math.round(LI / SI) * SI).toFixed(fI));
      return Math.min(KI, Math.max(aI, GI))
    }

    function KI(II, LI, eI) {
      const AI = "number" === typeof eI ? aI(LI, eI) : eI;
      return {
        ...II,
        [LI]: AI
      }
    }

    function SI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(XI).every((AI => eI.includes(AI) || II[AI] === LI[AI]))
    }

    function fI(II) {
      return SI(II, XI)
    }

    function GI(II) {
      return `#${II.toString(16).padStart(6,"0")}`
    }

    function uI(II) {
      const LI = /^#?([0-9a-f]{6})$/i.exec(II.trim());
      return LI ? parseInt(LI[1], 16) : null
    }
  },
  39153: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      h: () => yI,
      i: () => TI,
      j: () => HI
    });
    var AI = eI(73),
      XI = eI(42),
      aI = eI(39151),
      KI = eI(39136);
    const SI = "crosshairCode";
    let fI = null;
    const GI = new Set;

    function uI() {
      if (null === fI) {
        var II;
        const LI = XI.g.getItem(SI);
        fI = null !== (II = "string" === typeof LI ? (0, aI.i)(LI) : null) && void 0 !== II ? II : KI.i
      }
      return fI
    }

    function yI(II) {
      fI = II, (0, KI.r)(II) ? XI.g.removeItem(SI) : XI.g.setItem(SI, (0, aI.m)(II));
      for (const LI of GI) LI()
    }

    function TI(II) {
      return GI.add(II), () => {
        GI.delete(II)
      }
    }

    function HI() {
      const [II, LI] = (0, AI.useState)(uI);
      return (0, AI.useEffect)((() => {
        const II = () => {
          LI(uI())
        };
        return II(), TI(II)
      }), []), II
    }
  },
  39091: (II, LI, eI) => {
    function AI(II, LI) {
      return LI || "hotbar" !== II
    }

    function XI(II, LI) {
      const eI = II.hudInfoPosition;
      return null !== eI && AI(eI, LI) ? eI : LI ? "bottomLeft" : "topLeft"
    }
    eI.d(LI, {
      e: () => AI,
      f: () => XI
    })
  },
  38995: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      f: () => SI,
      h: () => aI,
      k: () => fI
    });
    var AI = eI(73),
      XI = eI(97);
    const aI = (0, AI.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      KI = (0, AI.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function SI(II) {
      let {
        children: LI
      } = II;
      const eI = (0, AI.useContext)(aI).page;
      return null === eI ? null : (0, XI.createPortal)(LI, eI)
    }

    function fI(II) {
      const LI = (0, AI.useContext)(KI);
      (0, AI.useLayoutEffect)((() => {
        if (II) return LI((II => II + 1)), () => {
          LI((II => II - 1))
        }
      }), [II, LI])
    }
  },
  39010: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(1771),
      XI = eI(1336);

    function aI(II) {
      let {
        icon: LI
      } = II;
      return "string" === typeof LI ? (0, XI.jsx)(AI.d, {
        name: LI
      }) : (0, XI.jsx)(LI, {})
    }
  },
  39084: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      g: () => AI
    });
    const AI = "image/jpeg",
      XI = "jpg"
  },
  39088: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      d: () => GI,
      g: () => uI
    });
    var AI = eI(2225),
      XI = eI(6043),
      aI = eI(121),
      KI = eI(2303),
      SI = eI(39084);

    function fI() {
      return !(0, aI.isMobileApp)() || AI.appBridge.supports("photos")
    }
    async function GI(II) {
      var LI, eI;
      if ((0, aI.isMobileApp)()) {
        const {
          saved: LI
        } = await AI.appBridge.request("photos.save", {
          data: await (0, XI.e)(II),
          mimeType: SI.g
        });
        return LI ? "saved" : "denied"
      }
      return (0, aI.isIOS)() && null !== (LI = (eI = navigator).canShare) && void 0 !== LI && LI.call(eI, {
        files: [II]
      }) ? uI(II) : ((0, KI.e)(II, II.name), "saved")
    }
    async function uI(II) {
      try {
        return await navigator.share({
          files: [II]
        }), "shared"
      } catch (LI) {
        if (LI instanceof DOMException && "AbortError" === LI.name) return "VL";
        if (LI instanceof DOMException && "NotAllowedError" === LI.name) return "needsTap";
        throw LI
      }
    }
  },
  39081: (II, LI, eI) => {
    eI.d(LI, {
      e: () => vI,
      h: () => cI,
      l: () => JI,
      m: () => BI
    });
    var AI = eI(26),
      XI = eI(39029),
      aI = eI(2089),
      KI = eI(12736);
    const SI = 64,
      fI = 8;
    async function GI(II) {
      try {
        const LI = await createImageBitmap(II, {
          resizeWidth: SI,
          resizeHeight: SI,
          resizeQuality: "high"
        });
        try {
          const II = document.createElement("canvas");
          II.width = SI, II.height = SI;
          const eI = II.getContext("2d", {
            willReadFrequently: !0
          });
          return eI.drawImage(LI, 0, 0, SI, SI),
            function(II) {
              for (let LI = 0; LI < II.length; LI += 4)
                if (II[LI] > fI || II[LI + 1] > fI || II[LI + 2] > fI) return !1;
              return !0
            }(eI.getImageData(0, 0, SI, SI).data)
        } finally {
          LI.close()
        }
      } catch (LI) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", LI), !1
      }
    }
    var uI = eI(39084);
    const yI = 8294400,
      TI = .92,
      HI = 3;
    class vI extends Error {
      constructor(II) {
        super(`The photo came out blank ${II} times`), this.name = "BlankPhotoError"
      }
    }

    function cI() {
      (0, aI.l)(), AI.e.set({
        screenshotMode: !0
      })
    }

    function JI() {
      AI.e.set({
        screenshotMode: !1
      })
    }
    async function BI() {
      const II = performance.now(),
        LI = await async function(II, LI) {
          let eI = 0;
          for (; eI < HI;) {
            let XI;
            try {
              XI = await II()
            } catch (AI) {
              if (0 === eI) throw AI;
              return {
                outcome: "failed",
                error: AI,
                blanks: eI
              }
            }
            if (!await LI(XI)) return {
              outcome: "saved",
              blob: XI,
              blanks: eI
            };
            eI++
          }
          return {
            outcome: "refused",
            blanks: eI
          }
        }((async () => {
          const {
            width: II,
            height: LI,
            scale: eI
          } = function(II, LI, eI) {
            const AI = Math.max(1, II),
              XI = Math.max(1, LI),
              aI = Math.min(Math.max(1, eI), Math.sqrt(yI / (AI * XI)));
            return {
              width: Math.round(AI * aI),
              height: Math.round(XI * aI),
              scale: aI
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await XI.devTools.capturePhoto(II, LI, {
            scale: eI,
            type: uI.g,
            quality: TI
          })).blob
        }), GI);
      if (LI.blanks > 0) {
        const AI = (0, KI.d)();
        eI.e(352).then((() => eI(44502))).then((eI => {
          let {
            reportBlankPhoto: XI
          } = eI;
          XI(LI.blanks, LI.outcome, II, AI)
        })).catch((II => {
          console.warn("Screenshot mode: couldn't report a blank photo", II)
        }))
      }
      switch (LI.outcome) {
        case "saved":
          return new File([LI.blob], function(II) {
            const LI = II => String(II).padStart(2, "0"),
              eI = `${II.getFullYear()}${LI(II.getMonth()+1)}${LI(II.getDate())}`,
              AI = `${LI(II.getHours())}${LI(II.getMinutes())}${LI(II.getSeconds())}`;
            return `bloxd-${eI}-${AI}.${uI.c}`
          }(new Date), {
            type: uI.g
          });
        case "refused":
          throw new vI(LI.blanks);
        case "failed":
          throw LI.error
      }
    }
  },
  39208: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => aI,
      k: () => XI,
      o: () => fI,
      r: () => KI
    });
    var AI = eI(725);

    function XI(II, LI) {
      return !(0, AI.G)(LI) && !(0, AI.G)(II) && LI in II
    }

    function aI(II, LI, eI) {
      var XI, aI;
      return (isNaN(eI) || (0, AI.G)(LI.currency) || !(0, AI.G)(II) && LI.currency in II && eI <= II[LI.currency].amount) && (null === (XI = LI.canBuy) || void 0 === XI || XI) && !(null !== (aI = LI.hidden) && void 0 !== aI && aI)
    }

    function KI(II) {
      return II ? Object.keys(II).sort(((LI, eI) => {
        var AI, XI, aI, KI;
        const SI = (null !== (AI = null === (XI = II[eI]) || void 0 === XI ? void 0 : XI.sortPriority) && void 0 !== AI ? AI : 0) - (null !== (aI = null === (KI = II[LI]) || void 0 === KI ? void 0 : KI.sortPriority) && void 0 !== aI ? aI : 0);
        return 0 !== SI ? SI : LI.localeCompare(eI)
      })) : []
    }
    const SI = 3e3,
      fI = "openShopOnCategory"
  },
  39076: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      g: () => TI,
      i: () => uI,
      j: () => vI
    });
    var AI = eI(73),
      XI = eI(5506),
      aI = eI(26),
      KI = eI(2532),
      SI = eI(1702),
      fI = eI(1733),
      GI = eI(1840);

    function uI() {
      const [II, LI] = (0, AI.useState)(SI.y);
      return (0, AI.useEffect)((() => {
        const II = () => {
          LI((0, SI.y)())
        };
        return II(), (0, fI.g)(II)
      }), []), II
    }

    function yI() {
      return null === (0, SI.y)() && aI.e.get("clientEscMenuOptions").showChat
    }

    function TI() {
      return (0, aI.n)(["clientEscMenuOptions"]), uI(), yI()
    }

    function HI(II) {
      KI.gameBridge.send("setServerCookie", {
        key: XI.e,
        value: String(II)
      })
    }

    function vI() {
      const II = !TI();
      (0, AI.useEffect)((() => {
        HI(II)
      }), [II]), (0, GI.i)("gameConnectionResumed", (() => {
        HI(II)
      }))
    }
  },
  39378: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      i: () => SI
    });
    var AI = eI(73),
      XI = eI(7500),
      aI = eI(121),
      KI = eI(2593);

    function SI(II, LI, eI, KI) {
      (0, AI.useEffect)((() => {
        var AI;
        const SI = (0, XI.d)();
        if (!LI || null === SI || (0, aI.isMobileApp)()) return;
        const fI = null === (AI = II.current) || void 0 === AI ? void 0 : AI.querySelector(eI);
        return fI ? SI(fI, KI) : void 0
      }), [II, LI, eI, KI])
    }

    function fI(II) {
      const LI = (0, AI.useRef)(null);
      return SI(LI, II, ".InvenBody", (0, KI.i)("inventory", (II => null !== II.chest)) ? "chest" : "inventory"), LI
    }
  },
  7500: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      e: () => XI
    });
    let AI = null;

    function XI(II) {
      AI = II
    }

    function aI() {
      return AI
    }
  },
  39034: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = new Set(["chunkBorders"])
  },
  39029: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      coreDevTools: () => XI,
      devTools: () => aI
    });
    var AI = eI(1576);
    const XI = {
      tools: eI(39034).d,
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
    const aI = new class {
      constructor() {
        this.host = XI
      }
      setHost(II) {
        this.host = null !== II && void 0 !== II ? II : XI
      }
      supports(II) {
        return this.host.tools.has(II)
      }
      downloadScene(II, LI) {
        return this.host.downloadScene(II, LI)
      }
      setAmbientLightIntensity(II) {
        return this.host.setAmbientLightIntensity(II)
      }
      capturePhoto(II, LI, eI) {
        return this.host.capturePhoto(II, LI, eI)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, AI.db)((() => {
      aI.setHost(XI)
    }))
  },
  39276: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      g: () => GI
    });
    var AI = eI(1977),
      XI = eI(4388);

    function aI(II) {
      var LI;
      return {
        ...XI.b.store,
        yaw: XI.b.store.yaw + (null !== (LI = AI.c[II].previewYaw) && void 0 !== LI ? LI : 0)
      }
    }

    function KI(II, LI) {
      II instanceof Promise ? II.then(LI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : LI(II)
    }
    class SI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var LI;
        this.view = II, null === (LI = this.opened) || void 0 === LI || LI.show(II)
      }
      resize(II, LI) {
        var eI;
        this.size = {
          width: II,
          height: LI
        }, null === (eI = this.opened) || void 0 === eI || eI.resize(II, LI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class fI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), KI(II, (II => {
          if (this.closed) II.close();
          else {
            this.opened = II, null !== this.size && II.resize(...this.size);
            for (const [LI, eI] of this.cosmetics) II.setCosmetic(LI, eI);
            null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.sceneShown && II.showScene(!0), this.parked && II.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, LI;
        return null !== (II = null === (LI = this.opened) || void 0 === LI ? void 0 : LI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, LI) {
        var eI;
        this.cosmetics.set(II, LI), null === (eI = this.opened) || void 0 === eI || eI.setCosmetic(II, LI)
      }
      setNametag(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setNametag(II)
      }
      playEmote(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.playEmote(II)
      }
      setArmour(II) {
        var LI;
        this.armour = II, null === (LI = this.opened) || void 0 === LI || LI.setArmour(II)
      }
      showScene(II) {
        var LI;
        this.sceneShown = II, null === (LI = this.opened) || void 0 === LI || LI.showScene(II)
      }
      setParked(II) {
        var LI;
        this.parked = II, null === (LI = this.opened) || void 0 === LI || LI.setParked(II)
      }
      setStill(II) {
        var LI;
        this.still = II, null === (LI = this.opened) || void 0 === LI || LI.setStill(II)
      }
      setOrbit(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      setZoom(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setZoom(II)
      }
      async untilDrawn(II) {
        var LI;
        await this.ready, await (null === (LI = this.opened) || void 0 === LI ? void 0 : LI.untilDrawn(II))
      }
      async untilShown() {
        var II, LI;
        await this.ready, await (null === (II = this.opened) || void 0 === II || null === (LI = II.untilShown) || void 0 === LI ? void 0 : LI.call(II))
      }
      drawWaitState() {
        var II, LI, eI;
        return null === this.opened ? {
          opened: "false"
        } : null !== (II = null === (LI = (eI = this.opened).drawWaitState) || void 0 === LI ? void 0 : LI.call(eI)) && void 0 !== II ? II : {}
      }
      cantDraw() {
        var II, LI, eI;
        return null !== (II = null === (LI = this.opened) || void 0 === LI || null === (eI = LI.cantDraw) || void 0 === eI ? void 0 : eI.call(LI)) && void 0 !== II && II
      }
      resize() {
        for (var II, LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        this.size = eI, null === (II = this.opened) || void 0 === II || II.resize(...eI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const GI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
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
      openMob(II) {
        return new SI(this.current().openMob(II))
      }
      openPet(II) {
        return new SI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new SI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      openCharacter(II, LI) {
        return new fI(this.current().openCharacter(II, LI))
      }
    }
  },
  39272: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI.c,
      e: () => aI,
      h: () => AI.g
    });
    var AI = eI(39276);
    class XI {
      constructor() {
        this.client = "wasm"
      }
      open(II) {
        return eI.e(228).then((() => eI(12922))).then((II => II.loadWasmPreviews())).then((() => {
          const LI = AI.g.hostNow();
          if (LI === this) throw new Error("the wasm client's previews set no host");
          return II(LI)
        }))
      }
      openMob(II) {
        return this.open((LI => LI.openMob(II)))
      }
      openPet(II) {
        return this.open((LI => LI.openPet(II)))
      }
      openMobLineup(II) {
        return this.open((LI => LI.openMobLineup(II)))
      }
      openCharacter(II, LI) {
        return this.open((eI => eI.openCharacter(II, LI)))
      }
    }

    function aI(II) {
      return AI.g.openMobLineup(II)
    }
    AI.g.setDefaultHost((() => new XI))
  },
  39195: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      e: () => aI
    });
    const AI = new Map;

    function XI(II) {
      var LI;
      return null === II ? null : null !== (LI = AI.get(II)) && void 0 !== LI ? LI : null
    }

    function aI(II, LI) {
      return AI.set(II, LI), () => {
        AI.get(II) === LI && AI.delete(II)
      }
    }
  },
  7944: (II, LI, eI) => {
    function AI(II, LI) {
      return KI(II, LI)
    }

    function XI(II, LI) {
      return KI(aI(II), aI(LI))
    }

    function aI(II) {
      var LI, eI, AI, XI, aI;
      return {
        textureOverrides: null !== (LI = II.textureOverrides) && void 0 !== LI ? LI : {},
        modelOverrides: null !== (eI = II.modelOverrides) && void 0 !== eI ? eI : {},
        skyBoxes: null !== (AI = II.skyBoxes) && void 0 !== AI ? AI : {},
        customCss: null !== (XI = II.customCss) && void 0 !== XI ? XI : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (aI = II.animations) && void 0 !== aI ? aI : {}
      }
    }

    function KI(II, LI) {
      if (II === LI) return !0;
      if ("object" !== typeof II || "object" !== typeof LI || null === II || null === LI || Array.isArray(II) !== Array.isArray(LI)) return !1;
      const eI = II,
        AI = LI,
        XI = Object.keys(eI);
      return XI.length === Object.keys(AI).length && XI.every((II => Object.prototype.hasOwnProperty.call(AI, II) && KI(eI[II], AI[II])))
    }
    eI.d(LI, {
      c: () => XI,
      f: () => AI
    })
  },
  7940: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      e: () => SI
    });
    var AI = eI(2973),
      XI = eI(7944);
    let aI = null;

    function KI(II) {
      aI = {
        pack: II.metaData.id === AI.d ? null : II
      }
    }

    function SI(II) {
      return !(null === aI || !(0, XI.f)(aI.pack, II)) && (aI = null, !0)
    }
  },
  39216: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      d: () => XI
    });
    const AI = "bedwarsQuickBuy",
      XI = ["damage", "protection", "generator"]
  },
  39147: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);