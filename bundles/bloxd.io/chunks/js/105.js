export const id = 105;
export const ids = [105, 281, 282];
export const modules = {
  39251: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      i: () => fV,
      l: () => KV,
      o: () => lV
    });
    var kV = FV(169),
      iV = FV(39253);

    function lV(VV) {
      return Object.entries(VV).sort(((VV, GV) => GV[1] - VV[1]))
    }

    function fV(VV, GV) {
      var FV, kV;
      return null !== (FV = null === GV || void 0 === GV || null === (kV = GV[VV]) || void 0 === kV ? void 0 : kV.icon) && void 0 !== FV ? FV : `${VV} Enchantment`
    }

    function KV(VV, GV) {
      var FV;
      return `${VV}\xa0${null!==(FV=(0,kV.A)(GV))&&void 0!==FV?FV:GV}`
    }

    function yV(VV, GV, FV) {
      const yV = lV(GV),
        IV = (0, kV.lb)(VV);
      IV.push(VV ? "\n\n" : "\n");
      for (const [kV, iV] of yV) IV.push({
        icon: fV(kV, FV),
        style: {
          fontSize: "1.5rem"
        }
      }), IV.push({
        str: `${KV(kV,iV)}\n`
      });
      IV.push({
        str: "\n"
      });
      for (const [kV, lV] of yV) {
        var dV, XV;
        const VV = fV(kV, FV),
          GV = null !== (dV = null === FV || void 0 === FV || null === (XV = FV[kV]) || void 0 === XV ? void 0 : XV.description) && void 0 !== dV ? dV : (0, iV.e)(kV);
        IV.push({
          icon: VV,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), IV.push({
          str: GV,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), IV.push({
          str: "\n"
        })
      }
      return IV
    }
  },
  39322: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => RV,
      e: () => XV,
      i: () => MV,
      l: () => dV,
      n: () => gV,
      q: () => jV,
      s: () => LV,
      u: () => eV,
      w: () => YV
    });
    var kV = FV(460),
      iV = FV(799),
      lV = FV(3315),
      fV = FV(5025),
      KV = FV(39330),
      yV = FV(6476);
    const IV = 420,
      dV = 200,
      XV = .146,
      MV = 16;

    function LV(VV, GV) {
      const FV = (VV - 2 * MV) / yV.e,
        kV = Math.floor(Math.min(GV, IV, FV));
      return kV >= dV ? kV : 0
    }

    function jV(VV, GV) {
      const FV = VV.slice(-kV.e.length),
        iV = new Uint32Array(kV.e.length);
      for (let fV = 0; fV < kV.e.length; fV++) {
        var lV;
        const VV = null !== (lV = FV[fV]) && void 0 !== lV ? lV : null,
          kV = null === VV ? void 0 : GV(VV.name);
        void 0 !== kV && (iV[fV] = kV | wV(VV) << 16)
      }
      return iV
    }
    const RV = 15;

    function eV(VV, GV, FV) {
      return FV || !VV && !GV ? "still" : VV && GV ? "glint_animated" : VV ? "glint" : "animated"
    }

    function gV(VV) {
      return VV.some((VV => VV >>> 16 > 0))
    }

    function YV(VV) {
      const GV = void 0 !== VV.pet && null !== (0, KV.h)(VV.pet),
        FV = void 0 !== VV.aura && null !== (0, KV.g)(VV.aura);
      return !(!GV && !FV) || iV.p.some((GV => {
        var FV, kV;
        const iV = VV[GV],
          KV = void 0 === iV || null === (FV = (0, lV.f)(GV, iV)) || void 0 === FV ? void 0 : FV.attachments;
        return null !== (kV = null === KV || void 0 === KV ? void 0 : KV.some((VV => {
          var GV;
          return void 0 !== VV.animation || void 0 !== (0, fV.b)(null !== (GV = VV.texture) && void 0 !== GV ? GV : VV.modelGlb)
        }))) && void 0 !== kV && kV
      }))
    }

    function wV(VV) {
      var GV, FV;
      const kV = null === VV || void 0 === VV || null === (GV = VV.attributes) || void 0 === GV || null === (FV = GV.customAttributes) || void 0 === FV ? void 0 : FV.enchantmentTier,
        iV = "string" === typeof kV ? /^Tier ([1-5])$/.exec(kV) : null;
      return null === iV ? 0 : Number(iV[1])
    }
  },
  39257: (VV, GV, FV) => {
    FV.d(GV, {
      B: () => eV,
      d: () => jV,
      h: () => qV,
      l: () => OV,
      o: () => XV,
      p: () => MV,
      q: () => tV,
      r: () => RV,
      s: () => gV,
      t: () => oV,
      x: () => LV
    });
    var kV = FV(460),
      iV = FV(481),
      lV = FV(472),
      fV = FV(169),
      KV = FV(3963),
      yV = FV(39259),
      IV = FV(5190),
      dV = FV(39251);

    function XV(VV, GV) {
      var FV;
      let {
        player: kV,
        chestOrCreative: iV
      } = VV;
      var lV;
      return GV < kV.length ? null !== (lV = kV[GV]) && void 0 !== lV ? lV : null : null !== (FV = iV[GV - kV.length]) && void 0 !== FV ? FV : null
    }

    function MV(VV, GV) {
      return VV.creative && !VV.chest && GV >= VV.player.length
    }

    function LV(VV, GV) {
      var FV, iV;
      const lV = VV.player.length;
      if (GV >= lV || !VV.chest) return [0, lV - kV.e.length];
      const [fV, KV] = null !== (FV = null === (iV = (0, yV.e)(VV.chest.type)) || void 0 === iV ? void 0 : iV.quickMoveRange) && void 0 !== FV ? FV : [0, VV.chest.numSlots];
      return [lV + fV, lV + KV]
    }

    function jV(VV) {
      var GV;
      return null !== (GV = VV.amount) && void 0 !== GV ? GV : 0
    }

    function RV(VV) {
      return 0 === VV.button || void 0 === VV.button
    }

    function eV(VV) {
      return !!VV.shiftKey
    }

    function gV(VV) {
      return "touches" in VV || "touch" === VV.pointerType || "pen" === VV.pointerType
    }
    const YV = new Set,
      wV = 50;

    function oV(VV, GV) {
      var FV;
      const kV = null === (FV = VV[GV]) || void 0 === FV ? void 0 : FV.displayName;
      return (0, lV.E)(kV) ? "string" !== typeof GV ? "" : (!YV.has(GV) && YV.size < wV && (YV.add(GV), console.warn(`No item called "${GV}", so its hover shows the name as given`)), GV) : kV
    }

    function OV(VV, GV, FV) {
      var kV, yV, XV, MV, LV, jV, RV, eV, gV, YV, wV, OV, tV, qV;
      const AV = VV.attributes,
        TV = null !== (kV = null === (yV = GV[VV.name]) || void 0 === yV ? void 0 : yV.rootName) && void 0 !== kV ? kV : VV.name,
        cV = null !== (XV = null !== (MV = AV.customDisplayName) && void 0 !== MV ? MV : null === (LV = GV[VV.name]) || void 0 === LV ? void 0 : LV.displayName) && void 0 !== XV ? XV : oV(GV, TV);
      let pV = cV;
      const aV = null === (jV = AV.customAttributes) || void 0 === jV ? void 0 : jV.enchantmentTier;
      aV && (pV = (0, fV.lb)(cV, {
        colour: fV.db[aV]
      }));
      const BV = null !== (RV = null !== (eV = null !== (gV = function(VV, GV) {
        var FV;
        if (void 0 === VV || null !== (FV = GV.customAttributes) && void 0 !== FV && FV.author) return VV;
        const kV = (0, iV.Vc)(VV);
        return kV.every((VV => "string" === typeof VV)) ? VV : kV.map((VV => "string" === typeof VV ? VV : {
          icon: VV.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(AV.customDescription, AV)) && void 0 !== gV ? gV : null === (YV = GV[VV.name]) || void 0 === YV ? void 0 : YV.description) && void 0 !== eV ? eV : null === (wV = GV[TV]) || void 0 === wV ? void 0 : wV.description) && void 0 !== RV ? RV : "";
      let mV = BV;
      if (null !== (OV = AV.customAttributes) && void 0 !== OV && OV.enchantments) mV = (0, dV.e)(BV, AV.customAttributes.enchantments, AV.customAttributes.enchantmentData);
      else if (FV[TV]) mV = (0, fV.lb)(BV), mV.push({
        str: "\n"
      }), mV.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (tV = AV.customAttributes) && void 0 !== tV && tV.mobSettings) {
        var DV, CV;
        const VV = AV.customAttributes.mobSettings;
        var UV, JV;
        if (mV = [], (0, lV.E)(AV.customAttributes.health) || (mV.push({
            str: "\n"
          }), mV.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), mV.push({
            str: " "
          }), mV.push({
            str: AV.customAttributes.health.toString()
          }), (0, lV.E)(VV.maxHealth) || (mV.push({
            str: "/"
          }), mV.push({
            str: VV.maxHealth.toString()
          }))), !(0, lV.E)(VV.attackDamage) && VV.attackDamage > 0 && (mV.push({
            str: "\n"
          }), mV.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), mV.push({
            str: " "
          }), mV.push({
            str: VV.attackDamage.toString()
          })), !(0, lV.E)(VV.secondaryAttackDamage) && VV.secondaryAttackDamage > 0 && (mV.push({
            str: "\n"
          }), mV.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), mV.push({
            str: " "
          }), mV.push({
            str: VV.secondaryAttackDamage.toString()
          })), (0, lV.E)(VV.baseRunningSpeed) || (mV.push({
            str: "\n"
          }), mV.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), mV.push({
            str: " "
          }), mV.push({
            str: VV.baseRunningSpeed.toFixed(2)
          })), "Saddled" === VV.metaInfo) mV.push({
          str: "\n"
        }), mV.push({
          str: {
            translationKey: "general:has"
          }
        }), mV.push({
          str: " "
        }), mV.push({
          icon: null !== (UV = null === (JV = VV.tameInfo) || void 0 === JV ? void 0 : JV.saddleItemName) && void 0 !== UV ? UV : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (mV.push({
            str: "\n"
          }), mV.push({
            str: "\n"
          }), VV.petInfo && null !== (DV = VV.tameInfo) && void 0 !== DV && DV.supportsFriendship) {
          const GV = KV.e.getIconsFromFriendshipPoints(VV.petInfo.friendshipPoints);
          for (const VV of GV) mV.push({
            icon: VV,
            style: {
              fontSize: "1.5em"
            }
          });
          mV.push({
            str: "\n"
          });
          const FV = KV.e.getMobHungerLevel(VV.petInfo.lastFedAt, (0, IV.u)());
          for (const VV of KV.e.hungerLevelIcons[FV]) mV.push({
            icon: VV,
            style: {
              fontSize: "1.5em"
            }
          });
          mV.push({
            str: " "
          }), mV.push({
            str: KV.e.hungerLevelTranslations[FV],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (VV.tameInfo && null !== (CV = VV.tameInfo) && void 0 !== CV && CV.supportsFriendship) {
          var EV, uV;
          let GV = null !== (EV = VV.tameInfo.likedFoods) && void 0 !== EV ? EV : [];
          mV.push({
            str: "\n"
          }), mV.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: KV.e.feedTextColours[KV.e.MobFoodType.Superliked]
            }
          }), mV.push({
            str: " "
          }), null !== (uV = VV.petInfo) && void 0 !== uV && uV.superlikedFoodKnown ? (mV.push({
            icon: VV.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), GV = GV.filter((GV => GV !== VV.petInfo.superlikedFood))) : mV.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), mV.push({
            str: "\n"
          }), mV.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: KV.e.feedTextColours[KV.e.MobFoodType.Liked]
            }
          }), mV.push({
            str: " "
          });
          for (const VV of GV) mV.push({
            icon: VV,
            style: {
              fontSize: "1.5em"
            }
          });
          mV.push({
            str: "\n"
          }), mV.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: KV.e.feedTextColours[KV.e.MobFoodType.Neutral]
            }
          }), mV.push({
            str: " "
          });
          for (const FV of null !== (rV = VV.tameInfo.neutralFoods) && void 0 !== rV ? rV : []) {
            var rV;
            mV.push({
              icon: FV,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          mV.push({
            str: "\n"
          }), mV.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: KV.e.feedTextColours[KV.e.MobFoodType.Disliked]
            }
          }), mV.push({
            str: " "
          });
          for (const FV of null !== (ZV = VV.tameInfo.dislikedFoods) && void 0 !== ZV ? ZV : []) {
            var ZV;
            mV.push({
              icon: FV,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        mV.length > 0 ? (mV.shift(), mV.unshift(...(0, fV.lb)(BV))) : mV = (0, fV.lb)(BV)
      }
      return {
        name: pV,
        desc: mV,
        fontStyle: null !== (qV = AV.customAttributes) && void 0 !== qV && qV.author ? "italic" : "normal"
      }
    }

    function tV(VV, GV, FV, kV) {
      const iV = XV(VV, FV),
        lV = XV(VV, kV);
      if (!iV) return !1;
      const fV = GV[iV.name].armourReduction,
        KV = GV[lV.name].armourReduction;
      if (KV === fV) {
        var yV, IV, dV, MV;
        const VV = null !== (yV = null === (IV = iV.attributes.customAttributes) || void 0 === IV ? void 0 : IV.enchantmentTier) && void 0 !== yV ? yV : "Tier 0",
          GV = null !== (dV = null === (MV = lV.attributes.customAttributes) || void 0 === MV ? void 0 : MV.enchantmentTier) && void 0 !== dV ? dV : "Tier 0";
        return parseInt(VV.replace("Tier ", "")) >= parseInt(GV.replace("Tier ", ""))
      }
      return fV > KV
    }

    function qV(VV) {
      let GV;
      if ("number" === typeof VV) {
        const FV = document.querySelector(`[data-inven-idx="${VV}"]`);
        if (!FV) return null;
        GV = FV.getBoundingClientRect()
      } else GV = VV.getBoundingClientRect();
      return {
        x: GV.left + GV.width / 2,
        y: GV.top + GV.height / 2
      }
    }
  },
  39135: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => LV,
      e: () => jV,
      g: () => RV
    });
    var kV = FV(1649),
      iV = FV(76),
      lV = FV(39138),
      fV = FV(1832),
      KV = FV(7017),
      yV = FV(4248),
      IV = FV(116),
      dV = FV(2696),
      XV = FV(1988),
      MV = FV(1444);

    function LV(VV) {
      let {
        show: GV,
        onClose: FV
      } = VV;
      const {
        requestedGameNameWithVariation: iV,
        lobbyName: lV,
        shownLobbyName: fV
      } = (0, dV.i)("connectedGame"), LV = (0, yV.d)(iV, lV, !1);
      return IV.featureFlags.canUseInviteLinks && (0, MV.jsx)(KV.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: GV,
        close: FV,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, MV.jsxs)(kV.e, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, MV.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, MV.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, MV.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === LV ? (0, MV.jsx)(XV.c, {}) : LV, (0, MV.jsx)("br", {}), "Lobby Name: ", fV, (0, MV.jsx)("br", {}), (0, MV.jsx)("br", {}), (0, MV.jsx)("br", {}), (0, MV.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, MV.jsx)(jV, {})]
        })
      })
    }

    function jV() {
      var VV;
      const GV = null !== (VV = RV(IV.featureFlags.canUseInviteLinks)) && void 0 !== VV ? VV : "Loading Link...";
      return IV.featureFlags.canUseInviteLinks && (0, MV.jsx)(lV.c, {
        text: GV
      })
    }

    function RV(VV) {
      const [GV, FV] = (0, iV.useState)(null);
      return (0, iV.useEffect)((() => {
        if (!VV) return;
        let GV = !0;
        return (0, fV.E)().then((VV => {
          GV && FV(VV)
        })).catch((VV => {
          console.error("Failed to get invite link:", VV)
        })), () => {
          GV = !1
        }
      }), [VV]), GV
    }
  },
  39069: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => gV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(89),
      KV = FV(39073),
      yV = FV(39059),
      IV = FV(10465),
      dV = FV(5288),
      XV = FV(5086),
      MV = FV(1463),
      LV = FV(39077),
      jV = FV(1186),
      RV = FV(5293),
      eV = FV(1444);

    function gV(VV) {
      let {
        tabs: GV,
        value: FV,
        onChange: kV,
        ariaLabel: gV,
        reselectable: YV,
        rowRef: wV,
        swipeable: oV = !1,
        dropdown: OV = !1
      } = VV;
      const tV = (0, lV.useRef)(null),
        qV = null !== wV && void 0 !== wV ? wV : tV,
        {
          tabs: AV,
          body: TV,
          pageTabs: cV
        } = (0, lV.useContext)(yV.h);
      (0, IV.e)(TV, oV && null !== AV, (VV => {
        const iV = GV.findIndex((VV => VV.value === FV)),
          lV = GV[iV + VV];
        void 0 !== lV && kV(lV.value)
      }));
      const pV = (0, jV.g)(MV.v),
        aV = GV.length > 1 && (pV || OV || cV),
        BV = cV && GV.length < 2;
      if ((0, LV.b)(qV, {
          attached: null !== AV && !BV
        }), (0, lV.useLayoutEffect)((() => {
          const VV = qV.current,
            GV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".SegmentedToggleOptionSelected");
          VV && GV && (0, RV.d)(VV, GV, "x")
        }), [FV, AV, qV, aV]), null === AV || BV) return null;
      const mV = GV.map((VV => ({
        value: VV.value,
        label: (0, eV.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": VV.value,
          children: [(0, eV.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, eV.jsx)(KV.d, {
              icon: VV.icon
            })
          }), (0, eV.jsx)("span", {
            className: "MenuBarTabLabel",
            children: VV.label
          })]
        }),
        ariaLabel: VV.label
      })));
      return (0, fV.createPortal)((0, eV.jsxs)("div", {
        ref: qV,
        className: iV()({
          MenuBarTabsDropdown: aV,
          MenuBarTabs: !aV
        }),
        children: [aV && (0, eV.jsx)(dV.b, {
          options: mV,
          value: FV,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: VV => {
            kV(VV.value)
          }
        }), !aV && (0, eV.jsx)(XV.c, {
          options: mV,
          value: FV,
          padTabs: "2",
          ariaLabel: gV,
          reselectable: YV,
          onChange: kV
        })]
      }), AV)
    }
  },
  39062: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => jV,
      e: () => RV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(39059),
      KV = FV(39069),
      yV = FV(39081),
      IV = FV(39087),
      dV = FV(1463),
      XV = FV(1186),
      MV = FV(5293),
      LV = FV(1444);
    const jV = (0, lV.forwardRef)((function(VV, GV) {
      let {
        className: FV,
        bleed: kV = !1,
        clearFoot: lV = !1,
        ...fV
      } = VV;
      return (0, LV.jsx)("div", {
        ref: GV,
        className: iV()("FullScreenMenu", {
          FullScreenMenuBleed: kV,
          FullScreenMenuClearFoot: lV
        }, FV),
        ...fV
      })
    }));

    function RV(VV) {
      let {
        tabs: GV,
        value: FV,
        onChange: kV,
        ariaLabel: jV,
        reselectable: RV = !1,
        swipeable: eV = !1,
        tabsRef: gV,
        tallTabs: YV = !1,
        children: wV
      } = VV;
      const oV = (0, XV.g)(dV.j),
        {
          pageTabs: OV
        } = (0, lV.useContext)(fV.h);
      (0, fV.j)(!oV && !OV);
      const tV = (0, lV.useRef)(null),
        qV = (0, lV.useCallback)((VV => {
          tV.current = VV, null === gV || void 0 === gV || gV(VV)
        }), [gV]);
      return (0, lV.useLayoutEffect)((() => {
        const VV = tV.current,
          GV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".ActiveMenuSideBarBodyTab");
        VV && GV && (0, MV.d)(VV, GV, "y")
      }), [FV, oV]), (0, LV.jsxs)("div", {
        className: iV()("TabbedMenu", {
          TabbedMenuTabsInBar: oV,
          TabbedMenuUnderBar: OV && !oV
        }),
        children: [oV && (0, LV.jsx)(KV.d, {
          tabs: GV,
          value: FV,
          onChange: kV,
          ariaLabel: jV,
          reselectable: RV,
          swipeable: eV,
          dropdown: !0
        }), !oV && (0, LV.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!OV && (0, LV.jsx)(yV.d, {
            place: "tabs"
          }), (0, LV.jsx)("div", {
            ref: qV,
            className: "TabbedMenuTabs",
            children: (0, LV.jsx)(IV.d, {
              items: GV.map((VV => ({
                id: VV.value,
                title: VV.label,
                icon: VV.icon,
                redDot: !1
              }))),
              selectedItemId: FV,
              ariaLabel: jV,
              onClick: VV => {
                (VV !== FV || RV) && kV(VV)
              },
              tall: YV
            })
          })]
        }), (0, LV.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: wV
        })]
      })
    }
  },
  39081: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => RV,
      d: () => eV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(21),
      KV = FV(12985),
      yV = FV(1422),
      IV = FV(1434),
      dV = FV(1428),
      XV = FV(1565),
      MV = FV(1897),
      LV = FV(1979),
      jV = FV(1444);

    function RV(VV) {
      let {
        className: GV,
        labelClassName: FV,
        quiet: kV,
        titled: iV,
        analyticsClick: lV
      } = VV;
      const {
        t: fV
      } = (0, XV.D)(), yV = fV("settingsMenu:exitGame");
      return (0, jV.jsx)(LV.N, {
        quiet: kV,
        className: GV,
        analyticsClick: lV,
        title: iV ? yV : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, KV.c)()
        },
        children: (0, jV.jsxs)("span", {
          className: FV,
          children: [(0, jV.jsx)(MV.e, {
            name: "right-from-bracket"
          }), (0, jV.jsx)("span", {
            className: "LeaveLobbyText",
            children: yV
          })]
        })
      })
    }
    const eV = (0, kV.memo)((function(VV) {
      let {
        place: GV
      } = VV;
      const {
        gameState: FV
      } = (0, fV.l)(["gameState"]), kV = (0, dV.Q)((0, IV.d)((0, yV.k)()));
      return "inGame" !== FV || "page" !== (null === kV || void 0 === kV ? void 0 : kV.kind) ? null : (0, jV.jsx)(RV, {
        quiet: !0,
        className: lV()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === GV,
          MenuPageLeaveOnTabs: "tabs" === GV
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === GV,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, dV.q)(kV)
        }
      })
    }))
  },
  39508: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => eV,
      f: () => gV,
      j: () => yV,
      l: () => dV,
      p: () => MV,
      t: () => RV
    });
    var kV = FV(76),
      iV = FV(1692),
      lV = FV(21);
    let fV = !1;
    const KV = new iV.b;

    function yV() {
      const [VV, GV] = (0, kV.useState)(fV);
      return (0, kV.useEffect)((() => (GV(fV), KV.add(GV))), []), VV
    }
    const IV = 800;

    function dV(VV) {
      return wV(VV + IV)
    }
    const XV = 600;

    function MV(VV) {
      return wV(VV + XV)
    }
    let LV = 0,
      jV = 0;

    function RV(VV) {
      (0, kV.useEffect)((() => {
        if (VV) return YV(LV + 1, jV), () => {
          YV(LV - 1, jV)
        }
      }), [VV])
    }

    function eV(VV) {
      (0, kV.useEffect)((() => {
        if (VV) return lV.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          lV.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [VV])
    }

    function gV(VV) {
      (0, kV.useEffect)((() => {
        if (VV) return YV(LV, jV + 1), () => {
          YV(LV, jV - 1)
        }
      }), [VV])
    }

    function YV(VV, GV) {
      LV = VV, jV = GV, lV.e.set({
        isUiHiddenByPostMatch: VV > 0
      });
      const FV = VV + GV > 0;
      FV !== fV && (fV = FV, KV.forEach((VV => {
        VV(FV)
      })))
    }

    function wV(VV) {
      const [GV, FV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        const GV = VV - performance.now();
        if (GV <= 0) return void FV(VV);
        const kV = window.setTimeout((() => {
          FV(VV)
        }), GV);
        return () => {
          window.clearTimeout(kV)
        }
      }), [VV]), GV === VV || performance.now() >= VV
    }
  },
  39236: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(2696),
      KV = FV(1444);

    function yV(VV) {
      const GV = Math.floor(VV / 3600),
        FV = Math.floor(VV % 3600 / 60),
        kV = Math.floor(VV % 60),
        iV = `${FV.toString().padStart(2,"0")}:${kV.toString().padStart(2,"0")}`;
      return GV > 0 ? `${GV}:${iV}` : iV
    }
    const IV = (0, kV.memo)((function(VV) {
      let {
        className: GV
      } = VV;
      const {
        recording: FV,
        seconds: kV
      } = (0, fV.i)("replayRecorder");
      return FV ? (0, KV.jsxs)("div", {
        className: lV()("RecordingIndicator", GV),
        "data-camera-keeper": "",
        children: [(0, KV.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, KV.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, KV.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: yV(kV)
        })]
      }) : null
    }))
  },
  39504: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => KV,
      i: () => fV
    });
    var kV = FV(1863),
      iV = FV(10210);
    const lV = "Failed to load recording";

    function fV(VV, GV, FV) {
      var lV;
      console.error(GV), kV.NotificationProvider.showAlertPopup({
        title: VV,
        subtitle: null !== (lV = (0, iV.h)(GV)) && void 0 !== lV ? lV : FV,
        confirmText: "OK"
      })
    }

    function KV(VV) {
      fV(lV, VV, iV.b.cantOpen.text)
    }
  },
  39499: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV
    });
    var kV = FV(2696),
      iV = FV(6640);

    function lV() {
      const VV = (0, iV.n)(),
        GV = (0, kV.g)("replay", (VV => null !== VV));
      return VV || GV
    }
  },
  7988: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1897),
      fV = FV(1988),
      KV = FV(5241),
      yV = FV(862),
      IV = FV(5179),
      dV = FV(6555),
      XV = FV(1444);

    function MV(VV) {
      let {
        game: GV
      } = VV;
      const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kV = (0, IV.h)(GV, FV),
        MV = (0, KV.g)(kV),
        LV = void 0 !== MV.blurhash;
      return (0, XV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
          loaderType: "Secondary"
        }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
          className: iV()("SchematicImage", dV.h, {
            SchematicImageFadeIn: MV.fadeIn && !LV
          }),
          style: (0, dV.g)(MV),
          children: (0, XV.jsx)(dV.d, {
            image: MV
          })
        }), MV.failed && (0, XV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, XV.jsx)(lV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39455: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1444);
    const fV = 21,
      KV = 2 * Math.PI * fV;

    function yV(VV) {
      let {
        tier: GV,
        state: FV,
        progress: kV,
        size: yV = "large"
      } = VV;
      const IV = iV()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === yV,
        SeasonPassTierNodeLarge: "large" === yV,
        SeasonPassTierNodeReached: "reached" === FV,
        SeasonPassTierNodeEarning: "earning" === FV
      });
      if ("earning" !== FV || "large" === yV) return (0, lV.jsx)("span", {
        className: IV,
        children: (0, lV.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: GV
        })
      });
      const dV = Math.max(0, Math.min(1, kV));
      return (0, lV.jsxs)("span", {
        className: IV,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * dV),
        children: [(0, lV.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, lV.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, lV.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: fV
          }), (0, lV.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: fV,
            strokeDasharray: `${dV*KV} ${KV}`,
            transform: "rotate(-90 28 28)"
          }), (0, lV.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, lV.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: GV
        })]
      })
    }
  },
  8111: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => eV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(8070),
      KV = FV(1988),
      yV = FV(1565),
      IV = FV(6152),
      dV = FV(6328),
      XV = FV(1897),
      MV = FV(6159),
      LV = FV(8115),
      jV = FV(8133),
      RV = FV(1444);

    function eV(VV) {
      let {
        folderName: GV,
        onTexturePackUpdated: iV,
        disabled: eV = !1,
        maxFileSizeMb: gV,
        packOwner: YV
      } = VV;
      const {
        t: wV
      } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
      async function pV(VV) {
        OV(!0), TV([]), cV.current = null;
        try {
          const {
            texturePackJson: GV,
            warnings: kV
          } = await (0, IV.l)(VV);
          if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
          if (void 0 !== gV) {
            const VV = JSON.stringify(GV).length / 1048576;
            if (VV > gV) return void qV(wV("customTexturePack:packTooBig", {
              size: VV.toFixed(1),
              max: gV
            }))
          }
          qV(null);
          const lV = kV.map((VV => {
            let {
              translationKey: GV,
              params: FV
            } = VV;
            return (0, LV.f)(wV, GV, FV)
          }));
          TV(lV), iV(GV), cV.current = GV,
            function(VV, GV) {
              const kV = VV.modelOverrides;
              kV && FV.e(297).then((() => FV(39537))).then((FV => {
                let {
                  packDisplayName: iV,
                  refusedPackModels: lV,
                  packModelSummary: fV
                } = FV;
                const KV = iV(VV.metaData),
                  yV = fV(KV, lV(KV, kV, !1));
                yV && GV(yV)
              })).catch((VV => {
                console.error("Checking the texture pack's models failed:", VV)
              }))
            }(GV, (VV => {
              cV.current === GV && TV([...lV, VV])
            }))
        } catch (GV) {
          if (GV instanceof MV.b) {
            const VV = "customTexturePack:invalidPack" !== GV.translationKey || (0, jV.c)() ? GV.translationKey : "customTexturePack:invalidPackZip";
            qV((0, LV.f)(wV, VV, GV.params))
          } else console.error("Couldn't read the texture pack", GV), qV(wV("customTexturePack:errorTitle"))
        } finally {
          OV(!1)
        }
      }
      const {
        getRootProps: aV,
        getInputProps: BV,
        isDragActive: mV,
        open: DV
      } = (0, fV.c)({
        onDrop: pV,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eV
      });
      return (0, RV.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, RV.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [wV("settingsMenu:customTextureWarning"), ".", (0, RV.jsx)("br", {}), wV("settingsMenu:viewDocumentation"), ":", " ", (0, RV.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), tV && (0, RV.jsxs)("div", {
          className: "CustomTextureError",
          children: [wV("general:error"), ": ", tV]
        }), AV.length > 0 && (0, RV.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, RV.jsx)("div", {
            children: wV("customTexturePack:loadedWithSkips")
          }), AV.map((VV => (0, RV.jsx)("div", {
            children: VV
          }, VV)))]
        }), (0, RV.jsxs)("div", {
          ...aV({
            className: lV()("CustomTextureFolderUpload", {
              ActiveDrag: mV,
              Disabled: eV
            })
          }),
          children: [(0, RV.jsx)("input", {
            ...BV({
              webkitdirectory: "true"
            })
          }), oV && (0, RV.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, RV.jsx)(KV.c, {})
          }), !oV && !mV && GV && (0, RV.jsxs)(RV.Fragment, {
            children: [(0, RV.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, RV.jsx)(XV.e, {
                name: "folder-image"
              })
            }), (0, RV.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: GV
            })]
          }), !oV && (mV || !GV) && (0, RV.jsxs)(RV.Fragment, {
            children: [(0, RV.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, RV.jsx)(XV.e, {
                name: "up-from-bracket"
              })
            }), (0, RV.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: wV((0, jV.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !oV && (0, RV.jsx)(jV.b, {
            disabled: eV,
            openFolderPicker: DV,
            onFiles: VV => {
              pV(VV)
            }
          })]
        })]
      })
    }
  },
  8133: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      c: () => IV
    });
    var kV = FV(76),
      iV = FV(1979),
      lV = FV(1565),
      fV = FV(116),
      KV = FV(6088),
      yV = FV(1444);

    function IV() {
      return !(0, fV.isMobile)()
    }

    function dV(VV) {
      let {
        disabled: GV,
        openFolderPicker: FV,
        onFiles: fV
      } = VV;
      const {
        t: dV
      } = (0, lV.D)(), XV = (0, kV.useRef)(null);
      return (0, yV.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, yV.jsx)("input", {
          ref: XV,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(VV) {
            const GV = Array.from(VV.target.files);
            VV.target.value = "", fV(GV)
          }
        }), IV() && (0, yV.jsx)(iV.d, {
          disabled: GV,
          onClick: FV,
          children: dV("general:chooseFolder")
        }), (0, yV.jsx)(iV.d, {
          disabled: GV,
          onClick: () => {
            (0, KV.d)(XV.current)
          },
          children: dV("general:chooseZip")
        })]
      })
    }
  },
  8107: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => RV,
      d: () => eV
    });
    var kV = FV(6152),
      iV = FV(3054),
      lV = FV(76),
      fV = FV(1414),
      KV = FV.n(fV),
      yV = FV(1649),
      IV = FV(1988),
      dV = FV(6143),
      XV = FV(1863),
      MV = FV(8111),
      LV = FV(8140),
      jV = FV(1444);

    function RV() {
      var VV;
      const [, GV] = (0, lV.useReducer)((VV => VV + 1), 0);

      function FV(VV) {
        dV.e.setFromJson(VV, "player");
        const FV = dV.e.saveTexturePack(),
          kV = dV.e.toJson();
        FV.then((VV => {
          VV && (0, LV.d)(kV)
        })), GV()
      }
      async function fV(VV) {
        if (dV.e.getId() !== VV.metaData.id) {
          if (dV.e.getId() === iV.r.CUSTOM && dV.e.getFromFolderName()) {
            const VV = XV.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await VV.getResult()) return
          }
          FV(VV)
        }
      }
      const KV = kV.e,
        yV = [KV, ...Object.values(iV.r).filter((VV => VV !== KV))];
      return (0, jV.jsx)(jV.Fragment, {
        children: (0, jV.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, jV.jsx)("div", {
            className: "TexturePackList",
            children: yV.map((VV => (0, jV.jsx)(eV, {
              id: VV,
              isSelected: VV === dV.e.getId(),
              setSelected: fV
            }, VV)))
          }), dV.e.getId() === iV.r.CUSTOM && (0, jV.jsx)(MV.c, {
            folderName: null !== (VV = dV.e.getFromFolderName()) && void 0 !== VV ? VV : null,
            onTexturePackUpdated: function(VV) {
              FV(VV)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function eV(VV) {
      let {
        id: GV,
        isSelected: FV,
        setSelected: fV,
        disabled: dV = !1
      } = VV;
      const [XV, MV] = (0, lV.useState)(!0), [LV, RV] = (0, lV.useState)(""), [eV, gV] = (0, lV.useState)(""), [YV, wV] = (0, lV.useState)(""), oV = (0, lV.useRef)({});
      return (0, lV.useEffect)((() => {
        (0, kV.j)(GV).then((VV => {
          var GV;
          VV && (oV.current = VV, MV(!1), RV(oV.current.metaData.name), gV(oV.current.metaData.author), wV(null !== (GV = oV.current.metaData.previewImage) && void 0 !== GV ? GV : ""))
        })).catch((VV => {
          console.warn(`Failed to fetch texture pack ${GV}`, VV)
        }))
      }), [GV]), (0, jV.jsxs)(yV.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": dV || void 0,
        className: KV()("TexturePack", {
          Selected: FV,
          Custom: GV === iV.r.CUSTOM,
          Disabled: dV
        }),
        onClick: () => {
          XV || dV || fV(oV.current)
        },
        children: [(0, jV.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: YV ? `url(${YV})` : void 0
          }
        }), XV && (0, jV.jsx)("div", {
          className: "TexturePackName",
          children: (0, jV.jsx)(IV.c, {})
        }), !XV && LV && (0, jV.jsx)("div", {
          className: "TexturePackName",
          children: LV
        }), !XV && eV && (0, jV.jsx)("div", {
          className: "TexturePackAuthor",
          children: eV
        })]
      })
    }
  },
  8115: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      d: () => fV,
      f: () => lV
    });
    var kV = FV(8120);
    const iV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];

    function lV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kV = {};
      for (const iV in FV) kV[iV] = `\0${iV}\0`;
      return VV(GV, kV).replace(/\0(\w+)\0/g, ((VV, GV) => FV[GV]))
    }

    function fV(VV) {
      return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
    }

    function KV(VV) {
      const GV = new Map(VV.map((VV => [yV(VV).join("."), VV])));
      if (0 === GV.size) return [];
      const FV = dV([...GV.values()]);
      return 0 === FV[0].length ? [] : FV
    }

    function yV(VV) {
      return iV.map((GV => GV(VV)))
    }
    const IV = iV.map((VV => new Set(kV.f.map(VV)).size));

    function dV(VV) {
      const GV = iV.map((GV => new Set(VV.map(GV)))),
        FV = GV.reduce(((VV, GV) => VV * GV.size), 1),
        kV = GV.every(((VV, GV) => 1 === VV.size || VV.size === IV[GV]));
      if (FV === VV.length && kV) return [iV.filter(((VV, FV) => 1 === GV[FV].size)).map((GV => GV(VV[0])))];
      let lV = null;
      for (let fV = 0; fV < iV.length; fV++) {
        if (1 === GV[fV].size) continue;
        const FV = XV(VV, iV[fV]).flatMap(dV);
        (null === lV || FV.length < lV.length) && (lV = FV)
      }
      return lV
    }

    function XV(VV, GV) {
      const FV = new Map;
      for (const iV of VV) {
        var kV;
        const VV = GV(iV);
        FV.set(VV, [...null !== (kV = FV.get(VV)) && void 0 !== kV ? kV : [], iV])
      }
      return [...FV.values()]
    }
  },
  39138: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(5448),
      iV = FV(1565),
      lV = FV(5488),
      fV = FV(1979),
      KV = FV(1444);

    function yV(VV) {
      let {
        text: GV,
        shareLabel: FV
      } = VV;
      const {
        t: yV
      } = (0, iV.D)(), [IV, dV] = (0, lV.j)(), XV = void 0 !== FV && (0, lV.f)();
      return (0, KV.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, KV.jsx)("div", {
          className: "CopyTextRowText",
          children: GV
        }), (0, KV.jsx)(fV.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            XV ? (0, lV.g)(GV, {
              useShareSheet: !0,
              onOutcome: VV => {
                "copied" === VV && dV()
              }
            }) : ((0, kV.f)(GV).catch((VV => {
              console.error("Failed to copy text:", VV)
            })), dV())
          },
          disabled: IV,
          children: IV ? yV("general:copied") : XV ? FV : yV("general:copy")
        })]
      })
    }
  },
  39246: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV
    });
    var kV = FV(7025),
      iV = FV(7008);

    function lV(VV) {
      let {
        children: GV,
        showing: FV,
        globallyUniqueKey: lV,
        alwaysMountChildren: fV = !1,
        doGameplayStartStopOnShow: KV = !0,
        keepsMovement: yV = !1
      } = VV;
      return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
    }
  },
  39087: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1897),
      fV = FV(2899),
      KV = FV(1979),
      yV = FV(39073),
      IV = FV(1444);

    function dV(VV) {
      let {
        items: GV,
        link: FV,
        onClick: kV,
        selectedItemId: dV,
        padStartsOnTab: XV = !0,
        ariaLabel: MV,
        tall: LV = !1
      } = VV;
      return (0, IV.jsxs)("div", {
        className: iV()("MenuSideBarBody", {
          MenuSideBarBodyTall: LV
        }),
        "data-pad-tabs": "2",
        children: [(0, IV.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": MV,
          children: GV.map((VV => (0, IV.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": VV.id,
            "data-pad-selected": dV === VV.id ? "true" : void 0,
            "data-pad-default-focus": XV && dV === VV.id || void 0,
            "aria-pressed": dV === VV.id,
            className: iV()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: dV === VV.id
            }),
            onMouseDown: KV.gb,
            onClick: () => {
              kV(VV.id)
            },
            children: [void 0 !== VV.icon && (0, IV.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, IV.jsx)(yV.d, {
                icon: VV.icon
              })
            }), (0, IV.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: VV.title
            }), VV.redDot && (0, IV.jsx)(fV.e, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, VV.id)))
        }), FV && (0, IV.jsxs)("div", {
          ...(0, KV.ib)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: FV.onClick,
          children: [(0, IV.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, IV.jsx)(lV.e, {
              name: FV.faIcon
            })
          }), (0, IV.jsx)("div", {
            children: FV.title
          }), (0, IV.jsx)(lV.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39335: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(167),
      iV = FV(2696),
      lV = FV(4304),
      fV = FV(4248);

    function KV() {
      const {
        requestedGameNameWithVariation: VV,
        gameNameWithVariation: GV,
        lobbyName: FV
      } = (0, iV.i)("connectedGame"), KV = (0, fV.d)(VV, FV, !1), yV = (0, lV.l)("customVariationTitle") || (0, kV.r)(GV || VV || "");
      return null !== KV && yV ? `${KV} ${yV}` : KV
    }
  },
  39474: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(76),
      iV = FV(21),
      lV = FV(1966);

    function fV(VV) {
      const [GV, FV] = (0, kV.useState)((() => iV.e.get("clientEscMenuOptions")[VV]));
      return (0, lV.d)("appManagerUpdated|clientEscMenuOptions", (GV => {
        FV(GV[VV])
      })), GV
    }
  },
  10336: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV
    });
    var kV = FV(76),
      iV = FV(36);

    function lV(VV, GV) {
      var FV;
      const [lV, fV] = (0, kV.useState)(null !== (FV = iV.j.getItem(VV)) && void 0 !== FV ? FV : GV);
      return [lV, GV => {
        iV.j.setItem(VV, GV), fV(GV)
      }]
    }
  },
  39343: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(76),
      iV = FV(971);
    const lV = 2e3,
      fV = 1e3;

    function KV(VV) {
      let {
        idleOnly: GV = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [FV, KV] = (0, kV.useState)(VV);
      return VV && !FV && KV(!0), (0, kV.useEffect)((() => {
        if (FV) return;
        if (GV) return (0, iV.c)() ? (0, iV.d)((() => {
          KV(!0)
        })) : void 0;
        let VV = !0;
        const kV = () => {
            VV && (VV = !1, KV(!0))
          },
          yV = "function" === typeof window.requestIdleCallback,
          IV = yV ? window.requestIdleCallback(kV, {
            timeout: lV
          }) : void 0,
          dV = setTimeout(kV, yV ? lV : fV);
        return () => {
          VV = !1, clearTimeout(dV), void 0 !== IV && window.cancelIdleCallback(IV)
        }
      }), [FV, GV]), FV
    }
  },
  39486: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    var kV = FV(76);

    function iV(VV, GV) {
      (0, kV.useLayoutEffect)((() => {
        if (!GV) return;
        const FV = document.documentElement.classList;
        return FV.add(VV), () => {
          FV.remove(VV)
        }
      }), [VV, GV])
    }
  },
  39077: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    var kV = FV(76);

    function iV(VV) {
      let {
        attached: GV = !0,
        onWheel: FV
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const iV = (0, kV.useRef)(FV);
      iV.current = FV, (0, kV.useEffect)((() => {
        if (!GV) return;
        const FV = VV.current;

        function kV(VV) {
          var GV;
          null === (GV = iV.current) || void 0 === GV || GV.call(iV), Math.abs(VV.deltaY) <= Math.abs(VV.deltaX) || FV.scrollWidth <= FV.clientWidth || (VV.preventDefault(), FV.scrollLeft += VV.deltaY)
        }
        return FV.addEventListener("wheel", kV, {
          passive: !1
        }), () => {
          FV.removeEventListener("wheel", kV)
        }
      }), [VV, GV])
    }
  },
  39288: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      d: () => XV
    });
    var kV = FV(12876),
      iV = FV(27),
      lV = FV(1966),
      fV = FV(39265),
      KV = FV(39278);
    const yV = "bedwarsShopKey";
    let IV = null;

    function dV(VV, GV) {
      const FV = (0, KV.J)(VV, (VV => (0, fV.h)(GV, VV, (0, kV.e)(VV, null))));
      JSON.stringify(FV) !== JSON.stringify(IV) && (IV = FV, iV.i.wX(yV, FV, !0))
    }

    function XV() {
      return (0, lV.f)(yV, IV)
    }
  },
  39278: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => dV,
      F: () => pV,
      H: () => gV,
      J: () => mV,
      M: () => AV,
      Q: () => qV,
      S: () => OV,
      W: () => wV,
      e: () => eV,
      i: () => yV,
      k: () => MV,
      o: () => TV,
      s: () => LV,
      t: () => tV,
      v: () => XV,
      z: () => IV
    });
    var kV = FV(39280),
      iV = FV(39265),
      lV = FV(1463);
    const fV = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      KV = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function yV(VV, GV) {
      return (0, lV.v)(VV, GV) ? "upright" : (0, lV.m)(VV, GV) ? "phone" : "wide"
    }

    function IV(VV) {
      return null === VV || "recycle" === VV
    }

    function dV(VV) {
      return "done" === VV || "lost" === VV
    }

    function XV(VV) {
      return Object.keys(VV).some((GV => !!VV[GV].bedwars))
    }

    function MV(VV) {
      const GV = [],
        FV = [];
      for (const kV of (0, iV.q)(VV)) {
        const iV = VV[kV].bedwars;
        iV ? GV.push({
          categoryKey: kV,
          tab: iV.tab
        }) : FV.push({
          categoryKey: kV,
          tab: null
        })
      }
      return [...GV, ...FV]
    }

    function LV(VV) {
      return MV(VV).map((VV => {
        let {
          categoryKey: GV
        } = VV;
        return GV
      }))
    }

    function jV(VV, GV) {
      var FV, kV;
      return null !== (FV = null === (kV = MV(VV).find((VV => {
        let {
          tab: FV
        } = VV;
        return GV(FV)
      }))) || void 0 === kV ? void 0 : kV.categoryKey) && void 0 !== FV ? FV : null
    }

    function RV(VV) {
      for (const FV in VV) {
        var GV;
        const kV = null === (GV = VV[FV].bedwars) || void 0 === GV ? void 0 : GV.grid;
        if (kV) return kV
      }
      return null
    }

    function eV(VV, GV) {
      const FV = RV(VV);
      return FV ? "upright" === GV ? {
        ...KV,
        columns: FV.uprightColumns,
        fullTiles: !0
      } : "phone" === GV ? {
        columns: FV.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...fV,
        columns: FV.columns
      } : "upright" === GV ? KV : fV
    }

    function gV(VV, GV) {
      return RV(VV) ? GV.maxRows : Math.min(GV.maxRows, function(VV, GV) {
        let {
          columns: FV
        } = GV, kV = 1;
        for (const {
            categoryKey: iV,
            tab: lV
          }
          of MV(VV)) IV(lV) || (kV = Math.max(kV, oV(VV[iV].items, FV)));
        return kV
      }(VV, GV))
    }

    function YV(VV, GV, FV) {
      const kV = new Map;
      for (const {
          categoryKey: iV,
          tab: lV
        }
        of MV(VV)) {
        if (IV(lV)) continue;
        const fV = VV[iV].items,
          KV = Math.max(1, oV(fV, GV.columns, OV(VV, iV, FV))),
          yV = tV(fV) ? KV : 0;
        kV.set(`${KV}:${yV}`, {
          rows: KV,
          chipRows: yV
        })
      }
      return [...kV.values()]
    }

    function wV(VV, GV, FV) {
      return `max(${[{rows:gV(VV,GV),chipRows:0},...YV(VV,GV,FV)].map((VV=>{let{rows:GV,chipRows:FV}=VV;return`
      $ {
        GV
      }*
      var (--bwTileH) + $ {
        FV
      }*
      var (--bwChipH) + $ {
        GV - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function oV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kV = null !== FV && void 0 !== FV ? FV : Math.ceil(AV(VV).length / GV);
      return TV(VV).length > 0 ? kV + 1 : kV
    }

    function OV(VV, GV, FV) {
      var kV;
      const iV = RV(VV);
      return "upright" === FV && iV && null !== (kV = VV[GV].bedwars) && void 0 !== kV && kV.transposeUpright ? iV.columns : null
    }

    function tV(VV) {
      return Object.values(VV).some((VV => {
        var GV;
        return void 0 !== (null === (GV = VV.bedwars) || void 0 === GV ? void 0 : GV.chipIn)
      }))
    }

    function qV(VV, GV) {
      const FV = VV.bedwars;
      return null !== FV && void 0 !== FV && FV.lost ? "lost" : !1 === VV.canBuy || null !== FV && void 0 !== FV && FV.tiers && FV.tiers.owned >= FV.tiers.total ? "done" : GV ? "buy" : "short"
    }

    function AV(VV) {
      return (0, iV.q)(VV).filter((GV => {
        var FV;
        return !(null !== (FV = VV[GV].bedwars) && void 0 !== FV && FV.board)
      }))
    }

    function TV(VV) {
      const GV = [];
      for (const iV of kV.f)
        for (const kV in VV) {
          var FV;
          (null === (FV = VV[kV].bedwars) || void 0 === FV ? void 0 : FV.board) === iV && GV.push({
            stat: iV,
            itemKey: kV
          })
        }
      return GV
    }
    const cV = ["quickBuy", "luckyBlocks"];

    function pV(VV) {
      return null !== VV && cV.includes(VV)
    }

    function aV(VV) {
      var GV;
      return null !== (GV = jV(VV, pV)) && void 0 !== GV ? GV : jV(VV, (VV => "upgrades" === VV))
    }

    function BV(VV, GV) {
      const FV = jV(VV, pV);
      return null !== FV && Object.values(VV[FV].items).some(GV)
    }

    function mV(VV, GV) {
      return XV(VV) ? {
        opens: aV(VV),
        goldDot: BV(VV, GV)
      } : null
    }
  },
  39209: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => gV
    });
    FV(39215);
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(39207);

    function KV(VV, GV) {
      return Math.max(1, Math.round(VV * GV))
    }

    function yV(VV, GV) {
      const FV = GV * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        kV = function(VV, GV) {
          if (VV.lines) return KV(VV.lineThickness, GV) % 2;
          if (VV.dot) return KV(VV.dotSize, GV) % 2;
          return IV(VV, GV) % 2
        }(VV, GV),
        iV = dV(VV.lineThickness * FV, kV),
        lV = KV(VV.lineLength, FV),
        fV = Math.round(VV.gap * FV),
        yV = VV.outline > 0 ? KV(VV.outline, FV) : 0,
        MV = [];
      if (VV.lines && (MV.push({
          x: iV + fV,
          y: 0,
          w: lV,
          h: iV,
          arm: "right"
        }), MV.push({
          x: -fV - lV,
          y: 0,
          w: lV,
          h: iV,
          arm: "left"
        }), MV.push({
          x: 0,
          y: iV + fV,
          w: iV,
          h: lV,
          arm: "down"
        }), VV.tStyle || MV.push({
          x: 0,
          y: -fV - lV,
          w: iV,
          h: lV,
          arm: "up"
        }), 0 === fV && MV.push({
          x: 0,
          y: 0,
          w: iV,
          h: iV
        })), VV.dot) {
        const GV = dV(VV.dotSize * FV, kV),
          lV = VV.lines && 0 === fV && VV.dotSize > VV.lineThickness ? Math.max(GV, iV + 2) : GV,
          KV = (iV - lV) / 2;
        MV.push({
          x: KV,
          y: KV,
          w: lV,
          h: lV
        })
      }
      const LV = MV.map((VV => ({
        ...VV,
        x: VV.x - yV,
        y: VV.y - yV,
        w: VV.w + 2 * yV,
        h: VV.h + 2 * yV
      })));
      let jV = null,
        RV = null;
      if (VV.circle) {
        const GV = KV(VV.circleThickness, FV),
          lV = function(VV, GV) {
            return VV + (VV % 2 === GV ? 0 : 1)
          }(IV(VV, FV), kV),
          fV = (iV - lV) / 2;
        jV = XV(fV, lV, GV), yV > 0 && (RV = XV(fV - yV, lV + 2 * yV, GV + 2 * yV))
      }
      return {
        cell: iV,
        fills: MV,
        outlines: yV > 0 ? LV : [],
        ring: jV,
        ringOutline: RV
      }
    }

    function IV(VV, GV) {
      return Math.round(VV.circleRadius * GV * 2 + KV(VV.circleThickness, GV))
    }

    function dV(VV, GV) {
      return Math.max(2 - GV, 2 * Math.round((VV - GV) / 2) + GV)
    }

    function XV(VV, GV, FV) {
      const kV = 2 * FV >= GV - 1;
      return {
        x: VV,
        y: VV,
        size: GV,
        border: Math.min(FV, Math.floor(GV / 2)),
        filled: kV
      }
    }
    var MV = FV(1444);
    const LV = 1.4,
      jV = .999,
      RV = .001;

    function eV(VV) {
      return String(VV ? jV : RV)
    }

    function gV(VV) {
      return "classic" === VV.settings.style ? (0, MV.jsx)(oV, {
        ...VV
      }) : (0, MV.jsx)(pV, {
        ...VV
      })
    }
    const YV = .125;

    function wV(VV, GV) {
      const FV = {};
      if (VV.color !== fV.h.color && (FV.color = (0, fV.m)(VV.color)), VV.opacity !== fV.h.opacity && (FV.opacity = VV.opacity / 100), VV.outline !== fV.h.outline || VV.outlineColor !== fV.h.outlineColor) {
        const GV = VV.outline,
          kV = (0, fV.m)(VV.outlineColor);
        FV.textShadow = GV > 0 ? `-${GV}px 0 ${kV}, 0 ${GV}px ${kV}, ${GV}px 0 ${kV}, 0 -${GV}px ${kV}` : "none"
      }
      if (VV.size !== fV.h.size) {
        const kV = VV.size / 100;
        FV.fontSize = GV ? `calc(max(1.3rem, 18px) * ${kV})` : `calc(1.3rem * ${kV})`, FV.marginTop = `-${YV}em`, FV.transformOrigin = `50% calc(50% + ${YV}em)`
      }
      return FV
    }

    function oV(VV) {
      let {
        settings: GV,
        touch: FV,
        inPreview: kV,
        inEditor: fV,
        pressed: KV = !1,
        pressRef: yV
      } = VV;
      const IV = (0, lV.useRef)(null),
        dV = (0, lV.useRef)(null),
        XV = void 0 !== yV && GV.growOnClick;
      (0, lV.useLayoutEffect)((() => {
        if (yV && XV) return yV.current = VV => {
          IV.current && dV.current && (IV.current.style.opacity = eV(!VV), dV.current.style.opacity = eV(VV))
        }, () => {
          yV.current = null
        }
      }), [yV, XV]);
      const jV = VV => (0, MV.jsx)("div", {
        className: iV()("Crosshair", {
          Touch: FV,
          CrosshairInPreview: kV,
          CrosshairInEditor: fV || kV
        }),
        style: {
          transform: VV ? `scale(${LV})` : "scale(1)",
          ...wV(GV, FV)
        },
        children: "+"
      });
      return XV ? (0, MV.jsxs)(MV.Fragment, {
        children: [(0, MV.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: IV,
          style: {
            opacity: eV(!KV)
          },
          children: jV(!1)
        }), (0, MV.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: dV,
          style: {
            opacity: eV(KV)
          },
          children: jV(!0)
        })]
      }) : jV(KV && GV.growOnClick)
    }

    function OV(VV, GV) {
      return VV / GV + "px"
    }

    function tV(VV, GV, FV, kV) {
      return {
        ...TV(VV, GV, FV),
        width: OV(VV.w, FV),
        height: OV(VV.h, FV),
        background: kV
      }
    }

    function qV(VV, GV, FV) {
      return {
        left: OV(VV.x, GV),
        top: OV(VV.y, GV),
        width: OV(VV.size, GV),
        height: OV(VV.size, GV),
        borderWidth: OV(VV.border, GV),
        borderColor: FV,
        background: VV.filled ? FV : void 0
      }
    }
    const AV = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function TV(VV, GV, FV) {
      const [kV, iV] = VV.arm ? AV[VV.arm] : [0, 0], lV = Math.round(GV * FV);
      return {
        left: OV(VV.x + kV * lV, FV),
        top: OV(VV.y + iV * lV, FV)
      }
    }

    function cV(VV) {
      return VV.arm ? {
        "data-arm": VV.arm,
        "data-x": VV.x,
        "data-y": VV.y
      } : {}
    }

    function pV(VV) {
      let {
        settings: GV,
        inPreview: FV,
        inEditor: kV,
        pressed: KV = !1,
        spread: IV,
        spreadRef: dV
      } = VV;
      const XV = (0, lV.useRef)(null),
        {
          box: jV,
          dpr: RV
        } = function(VV) {
          const [GV, FV] = (0, lV.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, lV.useLayoutEffect)((() => {
            const GV = VV.current;
            if (!GV) return;
            const kV = () => {
              const VV = GV.getBoundingClientRect(),
                kV = window.devicePixelRatio || 1;
              FV((GV => GV.dpr === kV && GV.box.left === VV.left && GV.box.top === VV.top && GV.box.width === VV.width && GV.box.height === VV.height ? GV : {
                box: {
                  left: VV.left,
                  top: VV.top,
                  width: VV.width,
                  height: VV.height
                },
                dpr: kV
              }))
            };
            kV();
            const iV = new ResizeObserver(kV);
            return iV.observe(GV), window.addEventListener("resize", kV), window.addEventListener("scroll", kV, !0), () => {
              iV.disconnect(), window.removeEventListener("resize", kV), window.removeEventListener("scroll", kV, !0)
            }
          }), [VV]), GV
        }(XV),
        eV = (0, lV.useRef)(RV);
      eV.current = RV;
      const gV = yV(GV, RV, KV && GV.growOnClick ? LV : 1),
        YV = function(VV, GV, FV) {
          const kV = Math.round((VV.left + VV.width / 2) * FV - GV / 2),
            iV = Math.round((VV.top + VV.height / 2) * FV - GV / 2);
          return {
            x: kV / FV - VV.left,
            y: iV / FV - VV.top
          }
        }(jV, gV.cell, RV),
        wV = (0, fV.m)(GV.color),
        oV = (0, fV.m)(GV.outlineColor),
        OV = (0, lV.useRef)(0);
      (0, lV.useLayoutEffect)((() => {
        if (dV) return dV.current = VV => {
          var GV;
          OV.current = VV, null === (GV = XV.current) || void 0 === GV || GV.querySelectorAll("[data-arm]").forEach((GV => {
            Object.assign(GV.style, TV(function(VV) {
              return {
                x: Number(VV.dataset.x),
                y: Number(VV.dataset.y),
                arm: VV.dataset.arm
              }
            }(GV), VV, eV.current))
          }))
        }, () => {
          dV.current = null
        }
      }), [dV]);
      const AV = null !== IV && void 0 !== IV ? IV : OV.current;
      return (0, MV.jsx)("div", {
        ref: XV,
        className: iV()("CrosshairShapes", {
          CrosshairInPreview: FV,
          CrosshairInEditor: kV || FV,
          CrosshairSpreads: void 0 !== dV
        }),
        children: (0, MV.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: YV.x,
            top: YV.y,
            opacity: GV.opacity / 100
          },
          children: (0, MV.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [gV.ringOutline && (0, MV.jsx)("div", {
              className: "CrosshairRing",
              style: qV(gV.ringOutline, RV, oV)
            }), gV.outlines.map(((VV, GV) => (0, MV.jsx)("div", {
              className: "CrosshairPart",
              ...cV(VV),
              style: tV(VV, AV, RV, oV)
            }, `o${GV}`))), gV.ring && (0, MV.jsx)("div", {
              className: "CrosshairRing",
              style: qV(gV.ring, RV, wV)
            }), gV.fills.map(((VV, GV) => (0, MV.jsx)("div", {
              className: "CrosshairPart",
              ...cV(VV),
              style: tV(VV, AV, RV, wV)
            }, `f${GV}`)))]
          })
        })
      })
    }
  },
  39222: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV,
      f: () => eV,
      i: () => RV
    });
    var kV = FV(39207);
    const iV = "XH1-",
      lV = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      fV = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      KV = ["color", "outlineColor"],
      yV = 1 + 3 * KV.length + fV.length + 1,
      IV = Math.ceil(8 * yV / Math.log2(62)),
      dV = iV.length + IV;

    function XV(VV) {
      let GV = 90;
      for (const FV of VV) GV = 31 * GV + FV & 255;
      return GV
    }
    const MV = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      LV = BigInt(MV.length);

    function jV(VV, GV) {
      let FV = 0n;
      for (const iV of VV) {
        const VV = MV.indexOf(iV);
        if (VV < 0) return null;
        FV = FV * LV + BigInt(VV)
      }
      if (FV >> BigInt(8 * GV) !== 0n) return null;
      const kV = [];
      for (let iV = 0; iV < GV; iV++) kV.unshift(Number(0xffn & FV)), FV >>= 8n;
      return kV
    }

    function RV(VV) {
      let GV = "shapes" === VV.style ? 1 : 0;
      lV.forEach(((FV, kV) => {
        VV[FV] && (GV |= 1 << kV + 1)
      }));
      const FV = [GV];
      for (const iV of KV) {
        const GV = (0, kV.l)(iV, VV[iV]);
        FV.push(GV >> 16 & 255, GV >> 8 & 255, 255 & GV)
      }
      for (const iV of fV) {
        const {
          min: GV,
          step: lV
        } = kV.e[iV];
        FV.push(Math.round(((0, kV.l)(iV, VV[iV]) - GV) / lV))
      }
      return FV.push(XV(FV)), iV + function(VV, GV) {
        let FV = 0n;
        for (const iV of VV) FV = FV << 8n | BigInt(iV);
        let kV = "";
        for (let iV = 0; iV < GV; iV++) kV = MV[Number(FV % LV)] + kV, FV /= LV;
        return kV
      }(FV, IV)
    }

    function eV(VV) {
      for (const GV of VV.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${IV}})`, "gi"))) {
        const VV = gV(jV(GV[1], yV));
        if (VV) return VV
      }
      return null
    }

    function gV(VV) {
      if (!VV || VV.length !== yV || XV(VV.slice(0, -1)) !== VV[VV.length - 1]) return null;
      const GV = VV[0],
        FV = {
          ...kV.h,
          style: 1 & GV ? "shapes" : "classic"
        };
      lV.forEach(((VV, kV) => {
        FV[VV] = 0 !== (GV & 1 << kV + 1)
      }));
      let iV = 1;
      for (const kV of KV) FV[kV] = VV[iV] << 16 | VV[iV + 1] << 8 | VV[iV + 2], iV += 3;
      for (const lV of fV) {
        const {
          min: GV,
          step: fV
        } = kV.e[lV];
        FV[lV] = (0, kV.l)(lV, GV + VV[iV] * fV), iV++
      }
      return FV
    }
  },
  39207: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      h: () => iV,
      l: () => lV,
      m: () => IV,
      p: () => yV,
      q: () => dV,
      u: () => KV,
      x: () => fV
    });
    const kV = {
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
      iV = Object.freeze({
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

    function lV(VV, GV) {
      var FV;
      const {
        min: lV,
        max: fV,
        step: KV
      } = kV[VV];
      if (!Number.isFinite(GV)) return iV[VV];
      const yV = (null !== (FV = String(KV).split(".")[1]) && void 0 !== FV ? FV : "").length,
        IV = Number((Math.round(GV / KV) * KV).toFixed(yV));
      return Math.min(fV, Math.max(lV, IV))
    }

    function fV(VV, GV, FV) {
      const kV = "number" === typeof FV ? lV(GV, FV) : FV;
      return {
        ...VV,
        [GV]: kV
      }
    }

    function KV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(iV).every((kV => FV.includes(kV) || VV[kV] === GV[kV]))
    }

    function yV(VV) {
      return KV(VV, iV)
    }

    function IV(VV) {
      return `#${VV.toString(16).padStart(6,"0")}`
    }

    function dV(VV) {
      const GV = /^#?([0-9a-f]{6})$/i.exec(VV.trim());
      return GV ? parseInt(GV[1], 16) : null
    }
  },
  39227: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      e: () => XV,
      f: () => MV,
      i: () => LV
    });
    var kV = FV(76),
      iV = FV(36),
      lV = FV(39222),
      fV = FV(39207);
    const KV = "crosshairCode";
    let yV = null;
    const IV = new Set;

    function dV() {
      if (null === yV) {
        var VV;
        const GV = iV.j.getItem(KV);
        yV = null !== (VV = "string" === typeof GV ? (0, lV.f)(GV) : null) && void 0 !== VV ? VV : fV.h
      }
      return yV
    }

    function XV(VV) {
      yV = VV, (0, fV.p)(VV) ? iV.j.removeItem(KV) : iV.j.setItem(KV, (0, lV.i)(VV));
      for (const GV of IV) GV()
    }

    function MV(VV) {
      return IV.add(VV), () => {
        IV.delete(VV)
      }
    }

    function LV() {
      const [VV, GV] = (0, kV.useState)(dV);
      return (0, kV.useEffect)((() => {
        const VV = () => {
          GV(dV())
        };
        return VV(), MV(VV)
      }), []), VV
    }
  },
  39162: (VV, GV, FV) => {
    function kV(VV, GV) {
      return GV || "hotbar" !== VV
    }

    function iV(VV, GV) {
      const FV = VV.hudInfoPosition;
      return null !== FV && kV(FV, GV) ? FV : "bottomLeft"
    }
    FV.d(GV, {
      c: () => kV,
      d: () => iV
    })
  },
  39059: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      e: () => KV,
      h: () => lV,
      j: () => yV
    });
    var kV = FV(76),
      iV = FV(89);
    const lV = (0, kV.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      fV = (0, kV.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function KV(VV) {
      let {
        children: GV
      } = VV;
      const FV = (0, kV.useContext)(lV).page;
      return null === FV ? null : (0, iV.createPortal)(GV, FV)
    }

    function yV(VV) {
      const GV = (0, kV.useContext)(fV);
      (0, kV.useLayoutEffect)((() => {
        if (VV) return GV((VV => VV + 1)), () => {
          GV((VV => VV - 1))
        }
      }), [VV, GV])
    }
  },
  39073: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV
    });
    var kV = FV(1897),
      iV = FV(1444);

    function lV(VV) {
      let {
        icon: GV
      } = VV;
      return "string" === typeof GV ? (0, iV.jsx)(kV.e, {
        name: GV
      }) : (0, iV.jsx)(GV, {})
    }
  },
  39157: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      e: () => kV
    });
    const kV = "image/jpeg",
      iV = "jpg"
  },
  39160: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV,
      e: () => IV,
      f: () => dV
    });
    var kV = FV(2366),
      iV = FV(6223),
      lV = FV(116),
      fV = FV(2435),
      KV = FV(39157);

    function yV() {
      return !(0, lV.isMobileApp)() || kV.appBridge.supports("photos")
    }
    async function IV(VV) {
      var GV, FV;
      if ((0, lV.isMobileApp)()) {
        const {
          saved: GV
        } = await kV.appBridge.request("photos.save", {
          data: await (0, iV.e)(VV),
          mimeType: KV.e
        });
        return GV ? "saved" : "denied"
      }
      return (0, lV.isIOS)() && null !== (GV = (FV = navigator).canShare) && void 0 !== GV && GV.call(FV, {
        files: [VV]
      }) ? dV(VV) : ((0, fV.c)(VV, VV.name), "saved")
    }
    async function dV(VV) {
      try {
        return await navigator.share({
          files: [VV]
        }), "shared"
      } catch (GV) {
        if (GV instanceof DOMException && "AbortError" === GV.name) return "uG";
        if (GV instanceof DOMException && "NotAllowedError" === GV.name) return "needsTap";
        throw GV
      }
    }
  },
  39153: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => jV,
      e: () => RV,
      g: () => eV,
      j: () => gV
    });
    var kV = FV(21),
      iV = FV(39091),
      lV = FV(2208),
      fV = FV(12947);
    const KV = 64,
      yV = 8;
    async function IV(VV) {
      try {
        const GV = await createImageBitmap(VV, {
          resizeWidth: KV,
          resizeHeight: KV,
          resizeQuality: "high"
        });
        try {
          const VV = document.createElement("canvas");
          VV.width = KV, VV.height = KV;
          const FV = VV.getContext("2d", {
            willReadFrequently: !0
          });
          return FV.drawImage(GV, 0, 0, KV, KV),
            function(VV) {
              for (let GV = 0; GV < VV.length; GV += 4)
                if (VV[GV] > yV || VV[GV + 1] > yV || VV[GV + 2] > yV) return !1;
              return !0
            }(FV.getImageData(0, 0, KV, KV).data)
        } finally {
          GV.close()
        }
      } catch (GV) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", GV), !1
      }
    }
    var dV = FV(39157);
    const XV = 8294400,
      MV = .92,
      LV = 3;
    class jV extends Error {
      constructor(VV) {
        super(`The photo came out blank ${VV} times`), this.name = "BlankPhotoError"
      }
    }

    function RV() {
      (0, lV.g)(), kV.e.set({
        screenshotMode: !0
      })
    }

    function eV() {
      kV.e.set({
        screenshotMode: !1
      })
    }
    async function gV() {
      const VV = performance.now(),
        GV = await async function(VV, GV) {
          let FV = 0;
          for (; FV < LV;) {
            let iV;
            try {
              iV = await VV()
            } catch (kV) {
              if (0 === FV) throw kV;
              return {
                outcome: "failed",
                error: kV,
                blanks: FV
              }
            }
            if (!await GV(iV)) return {
              outcome: "saved",
              blob: iV,
              blanks: FV
            };
            FV++
          }
          return {
            outcome: "refused",
            blanks: FV
          }
        }((async () => {
          const {
            width: VV,
            height: GV,
            scale: FV
          } = function(VV, GV, FV) {
            const kV = Math.max(1, VV),
              iV = Math.max(1, GV),
              lV = Math.min(Math.max(1, FV), Math.sqrt(XV / (kV * iV)));
            return {
              width: Math.round(kV * lV),
              height: Math.round(iV * lV),
              scale: lV
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await iV.devTools.capturePhoto(VV, GV, {
            scale: FV,
            type: dV.e,
            quality: MV
          })).blob
        }), IV);
      if (GV.blanks > 0) {
        const kV = (0, fV.b)();
        FV.e(351).then((() => FV(44568))).then((FV => {
          let {
            reportBlankPhoto: iV
          } = FV;
          iV(GV.blanks, GV.outcome, VV, kV)
        })).catch((VV => {
          console.warn("Screenshot mode: couldn't report a blank photo", VV)
        }))
      }
      switch (GV.outcome) {
        case "saved":
          return new File([GV.blob], function(VV) {
            const GV = VV => String(VV).padStart(2, "0"),
              FV = `${VV.getFullYear()}${GV(VV.getMonth()+1)}${GV(VV.getDate())}`,
              kV = `${GV(VV.getHours())}${GV(VV.getMinutes())}${GV(VV.getSeconds())}`;
            return `bloxd-${FV}-${kV}.${dV.b}`
          }(new Date), {
            type: dV.e
          });
        case "refused":
          throw new jV(GV.blanks);
        case "failed":
          throw GV.error
      }
    }
  },
  39265: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      h: () => lV,
      l: () => iV,
      n: () => yV,
      q: () => fV
    });
    var kV = FV(472);

    function iV(VV, GV) {
      return !(0, kV.E)(GV) && !(0, kV.E)(VV) && GV in VV
    }

    function lV(VV, GV, FV) {
      var iV, lV;
      return (isNaN(FV) || (0, kV.E)(GV.currency) || !(0, kV.E)(VV) && GV.currency in VV && FV <= VV[GV.currency].amount) && (null === (iV = GV.canBuy) || void 0 === iV || iV) && !(null !== (lV = GV.hidden) && void 0 !== lV && lV)
    }

    function fV(VV) {
      return VV ? Object.keys(VV).sort(((GV, FV) => {
        var kV, iV, lV, fV;
        const KV = (null !== (kV = null === (iV = VV[FV]) || void 0 === iV ? void 0 : iV.sortPriority) && void 0 !== kV ? kV : 0) - (null !== (lV = null === (fV = VV[GV]) || void 0 === fV ? void 0 : fV.sortPriority) && void 0 !== lV ? lV : 0);
        return 0 !== KV ? KV : GV.localeCompare(FV)
      })) : []
    }
    const KV = 3e3,
      yV = "openShopOnCategory"
  },
  39146: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV,
      e: () => MV,
      f: () => dV,
      h: () => jV
    });
    var kV = FV(76),
      iV = FV(5661),
      lV = FV(21),
      fV = FV(2645),
      KV = FV(1832),
      yV = FV(1858),
      IV = FV(1966);

    function dV() {
      const [VV, GV] = (0, kV.useState)(KV.C);
      return (0, kV.useEffect)((() => {
        const VV = () => {
          GV((0, KV.C)())
        };
        return VV(), (0, yV.e)(VV)
      }), []), VV
    }

    function XV() {
      return null === (0, KV.C)() && lV.e.get("clientEscMenuOptions").showChat
    }

    function MV() {
      return (0, lV.l)(["clientEscMenuOptions"]), dV(), XV()
    }

    function LV(VV) {
      fV.gameBridge.send("setServerCookie", {
        key: iV.d,
        value: String(VV)
      })
    }

    function jV() {
      const VV = !MV();
      (0, kV.useEffect)((() => {
        LV(VV)
      }), [VV]), (0, IV.d)("gameConnectionResumed", (() => {
        LV(VV)
      }))
    }
  },
  39478: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      f: () => KV
    });
    var kV = FV(76),
      iV = FV(7692),
      lV = FV(116),
      fV = FV(2696);

    function KV(VV, GV, FV, fV) {
      (0, kV.useEffect)((() => {
        var kV;
        const KV = (0, iV.c)();
        if (!GV || null === KV || (0, lV.isMobileApp)()) return;
        const yV = null === (kV = VV.current) || void 0 === kV ? void 0 : kV.querySelector(FV);
        return yV ? KV(yV, fV) : void 0
      }), [VV, GV, FV, fV])
    }

    function yV(VV) {
      const GV = (0, kV.useRef)(null);
      return KV(GV, VV, ".InvenBody", (0, fV.g)("inventory", (VV => null !== VV.chest)) ? "chest" : "inventory"), GV
    }
  },
  7692: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      g: () => iV
    });
    let kV = null;

    function iV(VV) {
      kV = VV
    }

    function lV() {
      return kV
    }
  },
  39098: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = new Set(["chunkBorders"])
  },
  39091: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      coreDevTools: () => iV,
      devTools: () => lV
    });
    var kV = FV(1695);
    const iV = {
      tools: FV(39098).e,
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
    const lV = new class {
      constructor() {
        this.host = iV
      }
      setHost(VV) {
        this.host = null !== VV && void 0 !== VV ? VV : iV
      }
      supports(VV) {
        return this.host.tools.has(VV)
      }
      downloadScene(VV, GV) {
        return this.host.downloadScene(VV, GV)
      }
      setAmbientLightIntensity(VV) {
        return this.host.setAmbientLightIntensity(VV)
      }
      capturePhoto(VV, GV, FV) {
        return this.host.capturePhoto(VV, GV, FV)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, kV.gb)((() => {
      lV.setHost(iV)
    }))
  },
  39353: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      c: () => IV
    });
    var kV = FV(2099),
      iV = FV(4554);

    function lV(VV) {
      var GV;
      return {
        ...iV.e.store,
        yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
      }
    }

    function fV(VV, GV) {
      VV instanceof Promise ? VV.then(GV).catch((VV => {
        console.error("Couldn't open the preview", VV)
      })) : GV(VV)
    }
    class KV {
      constructor(VV) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, fV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
        }))
      }
      show(VV) {
        var GV;
        this.view = VV, null === (GV = this.opened) || void 0 === GV || GV.show(VV)
      }
      resize(VV, GV) {
        var FV;
        this.size = {
          width: VV,
          height: GV
        }, null === (FV = this.opened) || void 0 === FV || FV.resize(VV, GV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    class yV {
      constructor(VV) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), fV(VV, (VV => {
          if (this.closed) VV.close();
          else {
            this.opened = VV, null !== this.size && VV.resize(...this.size);
            for (const [GV, FV] of this.cosmetics) VV.setCosmetic(GV, FV);
            null !== this.armour && VV.setArmour(this.armour), this.still && VV.setStill(!0), this.sceneShown && VV.showScene(!0), this.parked && VV.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var VV, GV;
        return null !== (VV = null === (GV = this.opened) || void 0 === GV ? void 0 : GV.isReady()) && void 0 !== VV && VV
      }
      setCosmetic(VV, GV) {
        var FV;
        this.cosmetics.set(VV, GV), null === (FV = this.opened) || void 0 === FV || FV.setCosmetic(VV, GV)
      }
      setNametag(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setNametag(VV)
      }
      playEmote(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.playEmote(VV)
      }
      setArmour(VV) {
        var GV;
        this.armour = VV, null === (GV = this.opened) || void 0 === GV || GV.setArmour(VV)
      }
      showScene(VV) {
        var GV;
        this.sceneShown = VV, null === (GV = this.opened) || void 0 === GV || GV.showScene(VV)
      }
      setParked(VV) {
        var GV;
        this.parked = VV, null === (GV = this.opened) || void 0 === GV || GV.setParked(VV)
      }
      setStill(VV) {
        var GV;
        this.still = VV, null === (GV = this.opened) || void 0 === GV || GV.setStill(VV)
      }
      setOrbit(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setOrbit(VV)
      }
      resetCamera() {
        var VV;
        null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
      }
      setZoom(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setZoom(VV)
      }
      async untilDrawn(VV) {
        var GV;
        await this.ready, await (null === (GV = this.opened) || void 0 === GV ? void 0 : GV.untilDrawn(VV))
      }
      async untilShown() {
        var VV, GV;
        await this.ready, await (null === (VV = this.opened) || void 0 === VV || null === (GV = VV.untilShown) || void 0 === GV ? void 0 : GV.call(VV))
      }
      drawWaitState() {
        var VV, GV, FV;
        return null === this.opened ? {
          opened: "false"
        } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
      }
      cantDraw() {
        var VV, GV, FV;
        return null !== (VV = null === (GV = this.opened) || void 0 === GV || null === (FV = GV.cantDraw) || void 0 === FV ? void 0 : FV.call(GV)) && void 0 !== VV && VV
      }
      resize() {
        for (var VV, GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        this.size = FV, null === (VV = this.opened) || void 0 === VV || VV.resize(...FV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    const IV = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(VV) {
        this.host = VV
      }
      setDefaultHost(VV) {
        this.makeDefault = VV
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
      openMob(VV) {
        return new KV(this.current().openMob(VV))
      }
      openPet(VV) {
        return new KV(this.current().openPet(VV))
      }
      openMobLineup(VV) {
        return new KV(this.current().openMobLineup(VV))
      }
      client() {
        return this.current().client
      }
      openCharacter(VV, GV) {
        return new yV(this.current().openCharacter(VV, GV))
      }
    }
  },
  39350: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV.b,
      e: () => lV,
      f: () => kV.c
    });
    var kV = FV(39353);
    class iV {
      constructor() {
        this.client = "wasm"
      }
      open(VV) {
        return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
          const GV = kV.c.hostNow();
          if (GV === this) throw new Error("the wasm client's previews set no host");
          return VV(GV)
        }))
      }
      openMob(VV) {
        return this.open((GV => GV.openMob(VV)))
      }
      openPet(VV) {
        return this.open((GV => GV.openPet(VV)))
      }
      openMobLineup(VV) {
        return this.open((GV => GV.openMobLineup(VV)))
      }
      openCharacter(VV, GV) {
        return this.open((FV => FV.openCharacter(VV, GV)))
      }
    }

    function lV(VV) {
      return kV.c.openMobLineup(VV)
    }
    kV.c.setDefaultHost((() => new iV))
  },
  39259: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      f: () => lV
    });
    const kV = new Map;

    function iV(VV) {
      var GV;
      return null === VV ? null : null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : null
    }

    function lV(VV, GV) {
      return kV.set(VV, GV), () => {
        kV.get(VV) === GV && kV.delete(VV)
      }
    }
  },
  8143: (VV, GV, FV) => {
    function kV(VV, GV) {
      return fV(VV, GV)
    }

    function iV(VV, GV) {
      return fV(lV(VV), lV(GV))
    }

    function lV(VV) {
      var GV, FV, kV, iV, lV;
      return {
        textureOverrides: null !== (GV = VV.textureOverrides) && void 0 !== GV ? GV : {},
        modelOverrides: null !== (FV = VV.modelOverrides) && void 0 !== FV ? FV : {},
        skyBoxes: null !== (kV = VV.skyBoxes) && void 0 !== kV ? kV : {},
        customCss: null !== (iV = VV.customCss) && void 0 !== iV ? iV : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (lV = VV.animations) && void 0 !== lV ? lV : {}
      }
    }

    function fV(VV, GV) {
      if (VV === GV) return !0;
      if ("object" !== typeof VV || "object" !== typeof GV || null === VV || null === GV || Array.isArray(VV) !== Array.isArray(GV)) return !1;
      const FV = VV,
        kV = GV,
        iV = Object.keys(FV);
      return iV.length === Object.keys(kV).length && iV.every((VV => Object.prototype.hasOwnProperty.call(kV, VV) && fV(FV[VV], kV[VV])))
    }
    FV.d(GV, {
      b: () => iV,
      c: () => kV
    })
  },
  8140: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      h: () => KV
    });
    var kV = FV(3054),
      iV = FV(8143);
    let lV = null;

    function fV(VV) {
      lV = {
        pack: VV.metaData.id === kV.d ? null : VV
      }
    }

    function KV(VV) {
      return !(null === lV || !(0, iV.c)(lV.pack, VV)) && (lV = null, !0)
    }
  },
  39280: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      f: () => iV
    });
    const kV = "bedwarsQuickBuy",
      iV = ["damage", "protection", "generator"]
  },
  39215: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);